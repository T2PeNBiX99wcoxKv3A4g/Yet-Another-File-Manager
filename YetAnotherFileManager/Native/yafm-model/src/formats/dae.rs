//! COLLADA 1.4/1.5 XML: geometries, materials, node hierarchy and transforms.

use std::collections::HashMap;

use roxmltree::Node;

use crate::formats::{invalid, triangulate_polygon};
use crate::math::{self, Mat4, Vec3, IDENTITY};
use crate::{Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

fn local<'a>(node: Node<'a, '_>) -> &'a str {
    node.tag_name().name()
}

fn child<'a, 'input>(node: Node<'a, 'input>, name: &str) -> Option<Node<'a, 'input>> {
    node.children()
        .find(|item| item.is_element() && local(*item) == name)
}

struct Source {
    values: Vec<f64>,
    stride: usize,
    offset: usize,
}

impl Source {
    fn vector3(&self, index: usize) -> Option<Vec3> {
        let base = index.checked_mul(self.stride)?.checked_add(self.offset)?;
        if base + 3 > self.values.len() {
            return None;
        }
        Some([
            self.values[base] as f32,
            self.values[base + 1] as f32,
            self.values[base + 2] as f32,
        ])
    }
}

struct GeomPrimitive {
    positions: Vec<Vec3>,
    normals: Option<Vec<Vec3>>,
    indices: Vec<u32>,
    symbol: Option<String>,
}

struct Geometry {
    primitives: Vec<GeomPrimitive>,
}

fn parse_numbers<T: std::str::FromStr>(text: &str) -> Vec<T> {
    text.split_whitespace().filter_map(|token| token.parse().ok()).collect()
}

fn parse_source(node: Node) -> Option<(String, Source)> {
    let id = node.attribute("id")?.to_string();
    let float_array = node
        .descendants()
        .find(|item| item.is_element() && local(*item) == "float_array")?;
    let values: Vec<f64> = parse_numbers(&float_array.text().unwrap_or(""));
    let accessor = node
        .descendants()
        .find(|item| item.is_element() && local(*item) == "accessor");
    let stride = accessor
        .and_then(|item| item.attribute("stride"))
        .and_then(|value| value.parse::<usize>().ok())
        .unwrap_or(1)
        .max(1);
    let offset = accessor
        .and_then(|item| item.attribute("offset"))
        .and_then(|value| value.parse::<usize>().ok())
        .unwrap_or(0);
    Some((
        id,
        Source {
            values,
            stride,
            offset,
        },
    ))
}

fn parse_geometry(node: Node) -> Geometry {
    let mut sources: HashMap<String, Source> = HashMap::new();
    let mut vertex_sources: HashMap<String, String> = HashMap::new();
    for item in node.descendants().filter(|item| item.is_element()) {
        match local(item) {
            "source" => {
                if let Some((id, source)) = parse_source(item) {
                    sources.insert(id, source);
                }
            }
            "vertices" => {
                let Some(id) = item.attribute("id") else {
                    continue;
                };
                if let Some(input) = item.children().find(|child| {
                    child.is_element()
                        && local(*child) == "input"
                        && child
                            .attribute("semantic")
                            .is_some_and(|value| value.eq_ignore_ascii_case("POSITION"))
                }) {
                    if let Some(source) = input.attribute("source").and_then(|url| url.strip_prefix('#')) {
                        vertex_sources.insert(id.to_string(), source.to_string());
                    }
                }
            }
            _ => {}
        }
    }

    let mut primitives = Vec::new();
    for primitive in node.descendants().filter(|item| {
        item.is_element()
            && matches!(local(*item), "triangles" | "polylist" | "polygons")
    }) {
        let kind = local(primitive);
        let input_nodes: Vec<Node> = if kind == "polygons" {
            primitive
                .children()
                .filter(|item| item.is_element() && local(*item) == "input")
                .collect()
        } else {
            primitive
                .children()
                .filter(|item| item.is_element() && local(*item) == "input")
                .collect()
        };
        let mut vertex_input: Option<(String, usize)> = None;
        let mut normal_input: Option<(String, usize)> = None;
        let mut max_offset = 0_usize;
        for input in &input_nodes {
            let offset = input
                .attribute("offset")
                .and_then(|value| value.parse::<usize>().ok())
                .unwrap_or(0);
            max_offset = max_offset.max(offset);
            let Some(semantic) = input.attribute("semantic") else {
                continue;
            };
            let Some(source_url) = input.attribute("source").and_then(|url| url.strip_prefix('#')) else {
                continue;
            };
            if semantic.eq_ignore_ascii_case("VERTEX") || semantic.eq_ignore_ascii_case("POSITION") {
                let resolved = vertex_sources
                    .get(source_url)
                    .cloned()
                    .unwrap_or_else(|| source_url.to_string());
                vertex_input = Some((resolved, offset));
            } else if semantic.eq_ignore_ascii_case("NORMAL") {
                normal_input = Some((source_url.to_string(), offset));
            }
        }
        let Some((position_source_id, vertex_offset)) = vertex_input else {
            continue;
        };
        let Some(position_source) = sources.get(&position_source_id) else {
            continue;
        };
        let normal_source = normal_input
            .as_ref()
            .and_then(|(id, _)| sources.get(id));
        let normal_offset = normal_input.as_ref().map(|(_, offset)| *offset);
        let stride = max_offset + 1;
        let symbol = primitive.attribute("material").map(str::to_string);

        let mut positions: Vec<Vec3> = Vec::new();
        let mut normals: Vec<Vec3> = Vec::new();
        let mut indices: Vec<u32> = Vec::new();
        let mut lookup: HashMap<(usize, Option<usize>), u32> = HashMap::new();

        let add_corner = |vertex_index: usize,
                              normal_index: Option<usize>,
                              positions: &mut Vec<Vec3>,
                              normals: &mut Vec<Vec3>,
                              lookup: &mut HashMap<(usize, Option<usize>), u32>|
         -> Option<u32> {
            let key = (vertex_index, normal_index.filter(|_| normal_source.is_some()));
            if let Some(&index) = lookup.get(&key) {
                return Some(index);
            }
            let position = position_source.vector3(vertex_index)?;
            if positions.len() >= MAX_VERTICES {
                return None;
            }
            let index = positions.len() as u32;
            positions.push(position);
            if normal_source.is_some() || !normals.is_empty() {
                let normal = key
                    .1
                    .and_then(|normal_index| normal_source.and_then(|source| source.vector3(normal_index)))
                    .unwrap_or([0.0; 3]);
                if normals.len() < positions.len() - 1 {
                    normals.resize(positions.len() - 1, [0.0; 3]);
                }
                normals.push(normal);
            }
            lookup.insert(key, index);
            Some(index)
        };

        let parse_polygon = |tokens: &[i64],
                             count: usize,
                             positions: &mut Vec<Vec3>,
                             normals: &mut Vec<Vec3>,
                             indices: &mut Vec<u32>,
                             lookup: &mut HashMap<(usize, Option<usize>), u32>| {
            if count < 3 || count > 100_000 || tokens.len() < count * stride {
                return;
            }
            let mut polygon = Vec::with_capacity(count);
            for corner in 0..count {
                let base = corner * stride;
                let Some(vertex_index) = tokens.get(base + vertex_offset).copied() else {
                    return;
                };
                if vertex_index < 0 {
                    return;
                }
                let normal_index = normal_offset.and_then(|offset| {
                    tokens
                        .get(base + offset)
                        .copied()
                        .filter(|&value| value >= 0)
                        .map(|value| value as usize)
                });
                let Some(index) = add_corner(
                    vertex_index as usize,
                    normal_index,
                    positions,
                    normals,
                    lookup,
                ) else {
                    return;
                };
                polygon.push(index);
            }
            triangulate_polygon(&polygon, indices);
        };

        if kind == "polygons" {
            for p_node in primitive
                .children()
                .filter(|item| item.is_element() && local(*item) == "p")
            {
                let tokens = parse_numbers::<i64>(p_node.text().unwrap_or(""));
                let count = tokens.len() / stride;
                parse_polygon(
                    &tokens,
                    count,
                    &mut positions,
                    &mut normals,
                    &mut indices,
                    &mut lookup,
                );
            }
        } else if kind == "triangles" {
            let Some(p_node) = child(primitive, "p") else {
                continue;
            };
            let tokens = parse_numbers::<i64>(p_node.text().unwrap_or(""));
            for chunk in tokens.chunks_exact(stride * 3) {
                parse_polygon(
                    chunk,
                    3,
                    &mut positions,
                    &mut normals,
                    &mut indices,
                    &mut lookup,
                );
                if indices.len() / 3 > MAX_TRIANGLES {
                    break;
                }
            }
        } else {
            let Some(p_node) = child(primitive, "p") else {
                continue;
            };
            let Some(vcount_node) = child(primitive, "vcount") else {
                continue;
            };
            let counts = parse_numbers::<usize>(vcount_node.text().unwrap_or(""));
            let tokens = parse_numbers::<i64>(p_node.text().unwrap_or(""));
            let mut cursor = 0_usize;
            for count in counts {
                if count > 100_000 || cursor + count > tokens.len() / stride {
                    break;
                }
                parse_polygon(
                    &tokens[cursor * stride..(cursor + count) * stride],
                    count,
                    &mut positions,
                    &mut normals,
                    &mut indices,
                    &mut lookup,
                );
                cursor += count;
            }
        }

        if positions.is_empty() || indices.is_empty() {
            continue;
        }
        let normals = if !normals.is_empty() && normals.len() == positions.len() {
            Some(normals)
        } else {
            None
        };
        primitives.push(GeomPrimitive {
            positions,
            normals,
            indices,
            symbol,
        });
    }
    Geometry { primitives }
}

fn parse_material_color(node: Node) -> [f32; 4] {
    let pick = |names: &[&str]| -> Option<[f32; 4]> {
        for name in names {
            let Some(container) = node
                .descendants()
                .find(|item| item.is_element() && local(*item) == *name)
            else {
                continue;
            };
            let color_node = container
                .descendants()
                .find(|item| item.is_element() && local(*item) == "color")
                .or_else(|| {
                    container
                        .children()
                        .find(|item| item.is_element() && local(*item) == "color")
                });
            if let Some(color) = color_node {
                let values: Vec<f32> = parse_numbers(color.text().unwrap_or(""));
                if values.len() >= 3 {
                    return Some([
                        values[0],
                        values[1],
                        values[2],
                        values.get(3).copied().unwrap_or(1.0),
                    ]);
                }
            }
        }
        None
    };
    pick(&["diffuse", "emission", "ambient"]).unwrap_or([0.8, 0.8, 0.8, 1.0])
}

fn parse_transform_sequence(node: Node) -> Mat4 {
    let mut matrix = IDENTITY;
    for item in node.children().filter(|child| child.is_element()) {
        let transform = match local(item) {
            "matrix" => {
                let values: Vec<f32> = parse_numbers(item.text().unwrap_or(""));
                if values.len() < 16 {
                    continue;
                }
                let mut result = [[0.0_f32; 4]; 4];
                for row in 0..4 {
                    for column in 0..4 {
                        result[row][column] = values[row * 4 + column];
                    }
                }
                result
            }
            "translate" => {
                let values: Vec<f32> = parse_numbers(item.text().unwrap_or(""));
                if values.len() < 3 {
                    continue;
                }
                math::translation(values[0], values[1], values[2])
            }
            "rotate" => {
                let values: Vec<f32> = parse_numbers(item.text().unwrap_or(""));
                if values.len() < 4 {
                    continue;
                }
                math::rotation_axis([values[0], values[1], values[2]], values[3])
            }
            "scale" => {
                let values: Vec<f32> = parse_numbers(item.text().unwrap_or(""));
                if values.len() < 3 {
                    continue;
                }
                math::scaling(values[0], values[1], values[2])
            }
            _ => continue,
        };
        matrix = math::mul(&matrix, &transform);
    }
    matrix
}

fn build_instance(
    geometry: &Geometry,
    world: &Mat4,
    bindings: &HashMap<String, usize>,
    material_count: usize,
) -> Option<Mesh> {
    let identity = *world == IDENTITY;
    let mut positions: Vec<Vec3> = Vec::new();
    let mut normals: Vec<Vec3> = Vec::new();
    let mut has_normals = true;
    let mut groups: Vec<(Option<usize>, Vec<u32>)> = Vec::new();
    let mut group_lookup: HashMap<Option<usize>, usize> = HashMap::new();
    for primitive in &geometry.primitives {
        let base = positions.len() as u32;
        if positions.len() + primitive.positions.len() > MAX_VERTICES {
            return None;
        }
        for position in &primitive.positions {
            positions.push(if identity {
                *position
            } else {
                math::transform_point(world, *position)
            });
        }
        if let Some(primitive_normals) = &primitive.normals {
            for normal in primitive_normals {
                normals.push(if identity {
                    *normal
                } else {
                    math::transform_normal(world, *normal)
                });
            }
        } else {
            has_normals = false;
        }
        let material = primitive
            .symbol
            .as_deref()
            .and_then(|symbol| bindings.get(symbol).copied())
            .filter(|&index| index < material_count);
        let slot = if let Some(&slot) = group_lookup.get(&material) {
            slot
        } else {
            let slot = groups.len();
            groups.push((material, Vec::new()));
            group_lookup.insert(material, slot);
            slot
        };
        let indices = &mut groups[slot].1;
        if indices.len() / 3 + primitive.indices.len() / 3 > MAX_TRIANGLES {
            return None;
        }
        for chunk in primitive.indices.chunks_exact(3) {
            if indices.len() / 3 >= MAX_TRIANGLES {
                break;
            }
            indices.extend_from_slice(&[base + chunk[0], base + chunk[1], base + chunk[2]]);
        }
    }
    if positions.is_empty() || groups.iter().all(|(_, indices)| indices.is_empty()) {
        return None;
    }
    let mut mesh = Mesh::new(positions);
    if has_normals && normals.len() == mesh.positions.len() {
        mesh.normals = Some(normals);
    }
    mesh.primitives = groups
        .into_iter()
        .filter(|(_, indices)| !indices.is_empty())
        .map(|(material, indices)| Primitive { indices, material })
        .collect();
    Some(mesh)
}

fn parse_bindings(node: Node, material_ids: &HashMap<String, usize>) -> HashMap<String, usize> {
    let mut bindings = HashMap::new();
    for item in node
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "instance_material")
    {
        let Some(symbol) = item.attribute("symbol") else {
            continue;
        };
        let Some(target) = item.attribute("target").and_then(|url| url.strip_prefix('#')) else {
            continue;
        };
        if let Some(&index) = material_ids.get(target) {
            bindings.insert(symbol.to_string(), index);
        }
    }
    bindings
}

#[allow(clippy::too_many_arguments)]
fn traverse_node(
    node: Node,
    parent: &Mat4,
    depth: usize,
    stack: &mut Vec<String>,
    geometries: &HashMap<String, Geometry>,
    material_ids: &HashMap<String, usize>,
    material_count: usize,
    nodes_by_id: &HashMap<String, Node>,
    scene: &mut Scene,
) -> Result<()> {
    if depth > 64 {
        return Ok(());
    }
    let id = node.attribute("id").unwrap_or("");
    if !id.is_empty() && stack.iter().any(|item| item == id) {
        return Ok(());
    }
    let world = math::mul(parent, &parse_transform_sequence(node));
    if !id.is_empty() {
        stack.push(id.to_string());
    }
    for item in node.children().filter(|child| child.is_element()) {
        match local(item) {
            "instance_geometry" => {
                let Some(geometry_id) = item.attribute("url").and_then(|url| url.strip_prefix('#')) else {
                    continue;
                };
                let Some(geometry) = geometries.get(geometry_id) else {
                    continue;
                };
                let bindings = parse_bindings(item, material_ids);
                if let Some(mesh) = build_instance(geometry, &world, &bindings, material_count) {
                    scene.meshes.push(mesh);
                }
            }
            "instance_node" => {
                let Some(target) = item.attribute("url").and_then(|url| url.strip_prefix('#')) else {
                    continue;
                };
                if let Some(target_node) = nodes_by_id.get(target) {
                    traverse_node(
                        *target_node,
                        &world,
                        depth + 1,
                        stack,
                        geometries,
                        material_ids,
                        material_count,
                        nodes_by_id,
                        scene,
                    )?;
                }
            }
            "node" => {
                traverse_node(
                    item,
                    &world,
                    depth + 1,
                    stack,
                    geometries,
                    material_ids,
                    material_count,
                    nodes_by_id,
                    scene,
                )?;
            }
            _ => {}
        }
    }
    if !id.is_empty() {
        stack.pop();
    }
    Ok(())
}

pub fn parse(data: &[u8]) -> Result<Scene> {
    let text = std::str::from_utf8(data).map_err(|_| invalid("COLLADA is not UTF-8"))?;
    let document = roxmltree::Document::parse(text).map_err(|error| invalid(&error.to_string()))?;
    let root = document.root_element();
    if local(root) != "COLLADA" {
        return Err(invalid("not a COLLADA document"));
    }

    let mut effects: HashMap<String, [f32; 4]> = HashMap::new();
    for effect in root
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "effect")
    {
        if let Some(id) = effect.attribute("id") {
            effects.insert(id.to_string(), parse_material_color(effect));
        }
    }

    let mut scene = Scene::new("dae");
    let mut material_ids: HashMap<String, usize> = HashMap::new();
    for material in root
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "material")
    {
        let Some(id) = material.attribute("id") else {
            continue;
        };
        let target = material
            .descendants()
            .find(|item| item.is_element() && local(*item) == "instance_effect")
            .and_then(|item| item.attribute("url"))
            .and_then(|url| url.strip_prefix('#'));
        let color = target
            .and_then(|target| effects.get(target).copied())
            .unwrap_or([0.8, 0.8, 0.8, 1.0]);
        let index = scene.materials.len();
        scene.materials.push(color);
        material_ids.insert(id.to_string(), index);
    }

    let mut geometries: HashMap<String, Geometry> = HashMap::new();
    for geometry in root
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "geometry")
    {
        let Some(id) = geometry.attribute("id") else {
            continue;
        };
        let parsed = parse_geometry(geometry);
        if !parsed.primitives.is_empty() {
            geometries.insert(id.to_string(), parsed);
        }
    }

    let mut nodes_by_id: HashMap<String, Node> = HashMap::new();
    for node in root
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "node")
    {
        if let Some(id) = node.attribute("id") {
            nodes_by_id.entry(id.to_string()).or_insert(node);
        }
    }

    let mut visual_scenes: Vec<Node> = root
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "visual_scene")
        .collect();
    let requested_scene = root
        .descendants()
        .find(|item| item.is_element() && local(*item) == "instance_visual_scene")
        .and_then(|item| item.attribute("url"))
        .and_then(|url| url.strip_prefix('#'));
    if let Some(requested) = requested_scene {
        if let Some(position) = visual_scenes
            .iter()
            .position(|scene| scene.attribute("id") == Some(requested))
        {
            let selected = visual_scenes.remove(position);
            visual_scenes.insert(0, selected);
        }
    }
    if let Some(visual_scene) = visual_scenes.first() {
        let mut stack = Vec::new();
        for node in visual_scene
            .children()
            .filter(|child| child.is_element() && local(*child) == "node")
        {
            traverse_node(
                node,
                &IDENTITY,
                0,
                &mut stack,
                &geometries,
                &material_ids,
                scene.materials.len(),
                &nodes_by_id,
                &mut scene,
            )?;
        }
    }

    if scene.meshes.is_empty() {
        let bindings = HashMap::new();
        for geometry in geometries.values() {
            if let Some(mesh) = build_instance(geometry, &IDENTITY, &bindings, scene.materials.len()) {
                scene.meshes.push(mesh);
            }
        }
    }

    scene.animations = root
        .children()
        .filter(|item| item.is_element() && local(*item) == "library_animations")
        .map(|library| {
            library
                .children()
                .filter(|item| item.is_element() && local(*item) == "animation")
                .count() as u32
        })
        .sum();

    Ok(scene)
}
