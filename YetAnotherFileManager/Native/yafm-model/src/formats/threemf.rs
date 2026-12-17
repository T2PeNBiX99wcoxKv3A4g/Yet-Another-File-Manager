//! 3D Manufacturing Format (3MF): ZIP container with a core XML model part.

use std::collections::HashMap;
use std::io::{Cursor, Read};

use roxmltree::Node;

use crate::formats::{invalid, parse_hex_color};
use crate::math::{self, Mat4, Vec3, IDENTITY};
use crate::{Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

struct ObjectDef {
    positions: Vec<Vec3>,
    triangles: Vec<(u32, u32, u32, Option<usize>)>,
    components: Vec<(u64, Mat4)>,
}

pub fn parse(data: &[u8]) -> Result<Scene> {
    let mut archive = zip::ZipArchive::new(Cursor::new(data))
        .map_err(|error| invalid(&format!("invalid 3MF archive: {error}")))?;
    let mut chosen: Option<usize> = None;
    let mut fallback: Option<usize> = None;
    for index in 0..archive.len() {
        let Ok(file) = archive.by_index(index) else {
            continue;
        };
        let name = file
            .name()
            .map(|name| name.replace('\\', "/").to_ascii_lowercase())
            .unwrap_or_default();
        if name.ends_with("3d/3dmodel.model") {
            chosen = Some(index);
            break;
        }
        if fallback.is_none() && name.ends_with(".model") {
            fallback = Some(index);
        }
    }
    let index = chosen
        .or(fallback)
        .ok_or_else(|| invalid("3MF archive has no model part"))?;
    let file = archive
        .by_index(index)
        .map_err(|error| invalid(&error.to_string()))?;
    let mut xml = Vec::new();
    file.take(crate::MAX_FILE_BYTES as u64 + 1)
        .read_to_end(&mut xml)
        .map_err(|error| invalid(&error.to_string()))?;
    if xml.len() > crate::MAX_FILE_BYTES {
        return Err(invalid("3MF model part is too large"));
    }
    let text = std::str::from_utf8(&xml).map_err(|_| invalid("3MF model part is not UTF-8"))?;
    let document = roxmltree::Document::parse(text).map_err(|error| invalid(&error.to_string()))?;
    parse_model(document.root_element())
}

fn local_tag<'a, 'input>(node: Node<'a, 'input>) -> &'a str {
    node.tag_name().name()
}

fn find_child<'a, 'input>(node: Node<'a, 'input>, name: &str) -> Option<Node<'a, 'input>> {
    node.children()
        .find(|child| child.is_element() && local_tag(*child) == name)
}

fn parse_model(root: Node) -> Result<Scene> {
    let mut scene = Scene::new("3mf");
    let mut material_groups: HashMap<u64, usize> = HashMap::new();

    // Property resources first: triangles and objects reference them by id.
    for node in root.descendants().filter(|node| node.is_element()) {
        if local_tag(node) == "basematerials" {
            let Some(id) = node.attribute("id").and_then(|value| value.parse::<u64>().ok()) else {
                continue;
            };
            let start = scene.materials.len();
            material_groups.insert(id, start);
            for base in node
                .children()
                .filter(|child| child.is_element() && local_tag(*child) == "base")
            {
                let color = base
                    .attribute("displaycolor")
                    .and_then(parse_hex_color)
                    .unwrap_or([0.8, 0.8, 0.8, 1.0]);
                if scene.materials.len() < 100_000 {
                    scene.materials.push(color);
                }
            }
        }
    }

    let mut objects: HashMap<u64, ObjectDef> = HashMap::new();
    let mut object_order: Vec<u64> = Vec::new();
    for node in root.descendants().filter(|node| node.is_element()) {
        if local_tag(node) != "object" {
            continue;
        }
        let Some(id) = node.attribute("id").and_then(|value| value.parse::<u64>().ok()) else {
            continue;
        };
        let object = parse_object(node, &material_groups)?;
        if objects.insert(id, object).is_none() {
            object_order.push(id);
        }
    }
    if objects.is_empty() {
        return Err(invalid("3MF contains no objects"));
    }

    let mut build: Vec<(u64, Mat4)> = Vec::new();
    if let Some(build_node) = root.descendants().find(|node| node.is_element() && local_tag(*node) == "build") {
        for item in build_node
            .children()
            .filter(|child| child.is_element() && local_tag(*child) == "item")
        {
            let Some(id) = item.attribute("objectid").and_then(|value| value.parse::<u64>().ok()) else {
                continue;
            };
            let transform = parse_transform(item.attribute("transform"));
            build.push((id, transform));
        }
    }
    if build.is_empty() {
        for id in object_order {
            if objects.get(&id).is_some_and(|object| {
                !object.positions.is_empty() || !object.components.is_empty()
            }) {
                build.push((id, IDENTITY));
            }
        }
    }

    for (id, transform) in build {
        let mut positions: Vec<Vec3> = Vec::new();
        let mut groups: Vec<(Option<usize>, Vec<u32>)> = Vec::new();
        let mut group_lookup: HashMap<Option<usize>, usize> = HashMap::new();
        let mut stack = Vec::new();
        append_object(
            id,
            &transform,
            0,
            &mut stack,
            &objects,
            &mut positions,
            &mut groups,
            &mut group_lookup,
        )?;
        if positions.is_empty() || groups.iter().all(|(_, indices)| indices.is_empty()) {
            continue;
        }
        let mut mesh = Mesh::new(positions);
        mesh.primitives = groups
            .into_iter()
            .filter(|(_, indices)| !indices.is_empty())
            .map(|(material, indices)| Primitive { indices, material })
            .collect();
        if !mesh.primitives.is_empty() {
            scene.meshes.push(mesh);
        }
    }
    Ok(scene)
}

fn parse_object(node: Node, material_groups: &HashMap<u64, usize>) -> Result<ObjectDef> {
    let default_pid = node.attribute("pid").and_then(|value| value.parse::<u64>().ok());
    let default_pindex = node
        .attribute("pindex")
        .and_then(|value| value.parse::<usize>().ok());
    let mut positions = Vec::new();
    let mut triangles = Vec::new();
    let mut components = Vec::new();
    if let Some(mesh_node) = find_child(node, "mesh") {
        if let Some(vertices_node) = find_child(mesh_node, "vertices") {
            for vertex in vertices_node
                .children()
                .filter(|child| child.is_element() && local_tag(*child) == "vertex")
            {
                if positions.len() >= MAX_VERTICES {
                    return Err(invalid("3MF has too many vertices"));
                }
                let parse = |name: &str| {
                    vertex
                        .attribute(name)
                        .and_then(|value| value.parse::<f32>().ok())
                        .unwrap_or(0.0)
                };
                positions.push([parse("x"), parse("y"), parse("z")]);
            }
        }
        if let Some(triangles_node) = find_child(mesh_node, "triangles") {
            for triangle in triangles_node
                .children()
                .filter(|child| child.is_element() && local_tag(*child) == "triangle")
            {
                if triangles.len() >= MAX_TRIANGLES {
                    return Err(invalid("3MF has too many triangles"));
                }
                let index = |name: &str| {
                    triangle
                        .attribute(name)
                        .and_then(|value| value.parse::<usize>().ok())
                };
                let (Some(v1), Some(v2), Some(v3)) = (index("v1"), index("v2"), index("v3")) else {
                    continue;
                };
                if v1 >= positions.len() || v2 >= positions.len() || v3 >= positions.len() {
                    continue;
                }
                let pid = triangle
                    .attribute("pid")
                    .and_then(|value| value.parse::<u64>().ok())
                    .or(default_pid);
                let pindex = triangle
                    .attribute("p1")
                    .and_then(|value| value.parse::<usize>().ok())
                    .or(default_pindex);
                let material = pid
                    .and_then(|pid| material_groups.get(&pid).copied().map(|start| start + pindex.unwrap_or(0)));
                triangles.push((v1 as u32, v2 as u32, v3 as u32, material));
            }
        }
    }
    if let Some(components_node) = find_child(node, "components") {
        for component in components_node
            .children()
            .filter(|child| child.is_element() && local_tag(*child) == "component")
        {
            let Some(id) = component
                .attribute("objectid")
                .and_then(|value| value.parse::<u64>().ok())
            else {
                continue;
            };
            let transform = parse_transform(component.attribute("transform"));
            components.push((id, transform));
        }
    }
    Ok(ObjectDef {
        positions,
        triangles,
        components,
    })
}

#[allow(clippy::too_many_arguments)]
fn append_object(
    id: u64,
    transform: &Mat4,
    depth: usize,
    stack: &mut Vec<u64>,
    objects: &HashMap<u64, ObjectDef>,
    positions: &mut Vec<Vec3>,
    groups: &mut Vec<(Option<usize>, Vec<u32>)>,
    group_lookup: &mut HashMap<Option<usize>, usize>,
) -> Result<()> {
    if depth > 32 || stack.contains(&id) {
        return Ok(());
    }
    let Some(object) = objects.get(&id) else {
        return Ok(());
    };
    if positions.len() + object.positions.len() > MAX_VERTICES {
        return Err(invalid("3MF has too many vertices"));
    }
    stack.push(id);
    let base = positions.len() as u32;
    for position in &object.positions {
        let transformed = if *transform == IDENTITY {
            *position
        } else {
            math::transform_point(transform, *position)
        };
        positions.push(transformed);
    }
    for &(a, b, c, material) in &object.triangles {
        let slot = if let Some(&slot) = group_lookup.get(&material) {
            slot
        } else {
            let slot = groups.len();
            groups.push((material, Vec::new()));
            group_lookup.insert(material, slot);
            slot
        };
        let indices = &mut groups[slot].1;
        if indices.len() / 3 >= MAX_TRIANGLES as usize {
            return Err(invalid("3MF has too many triangles"));
        }
        indices.extend_from_slice(&[base + a, base + b, base + c]);
    }
    for (component_id, component_transform) in &object.components {
        let world = if *transform == IDENTITY {
            *component_transform
        } else {
            math::mul(transform, component_transform)
        };
        append_object(
            *component_id,
            &world,
            depth + 1,
            stack,
            objects,
            positions,
            groups,
            group_lookup,
        )?;
    }
    stack.pop();
    Ok(())
}

fn parse_transform(text: Option<&str>) -> Mat4 {
    let Some(text) = text else {
        return IDENTITY;
    };
    let values: Vec<f32> = text
        .split_whitespace()
        .filter_map(|token| token.parse().ok())
        .collect();
    if values.len() < 12 {
        return IDENTITY;
    }
    let array = [
        values[0], values[1], values[2], values[3], values[4], values[5], values[6], values[7],
        values[8], values[9], values[10], values[11],
    ];
    math::from_row_affine_12(&array)
}
