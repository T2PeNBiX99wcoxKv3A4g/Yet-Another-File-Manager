//! Additive Manufacturing File Format (AMF): XML meshes, volumes, materials and instances.

use std::collections::HashMap;

use roxmltree::Node;

use crate::formats::invalid;
use crate::math::{self, Mat4, Vec3, IDENTITY};
use crate::{Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

struct ObjectDef {
    positions: Vec<Vec3>,
    triangles: Vec<(u32, u32, u32, Option<usize>)>,
}

fn local<'a>(node: Node<'a, '_>) -> &'a str {
    node.tag_name().name()
}

fn child<'a, 'input>(node: Node<'a, 'input>, name: &str) -> Option<Node<'a, 'input>> {
    node.children()
        .find(|item| item.is_element() && local(*item) == name)
}

fn parse_text_f32(node: Node, name: &str) -> Option<f32> {
    child(node, name)?.text()?.trim().parse().ok()
}

pub fn parse(data: &[u8]) -> Result<Scene> {
    let text = std::str::from_utf8(data).map_err(|_| invalid("AMF is not UTF-8"))?;
    let document = roxmltree::Document::parse(text).map_err(|error| invalid(&error.to_string()))?;
    let root = document.root_element();
    if local(root) != "amf" {
        return Err(invalid("not an AMF document"));
    }
    let mut scene = Scene::new("amf");
    let mut material_ids: HashMap<String, usize> = HashMap::new();
    for material in root
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "material")
    {
        let Some(id) = material.attribute("id") else {
            continue;
        };
        let color = child(material, "color");
        let color = match color {
            Some(color) => [
                parse_text_f32(color, "r").unwrap_or(0.8).clamp(0.0, 1.0),
                parse_text_f32(color, "g").unwrap_or(0.8).clamp(0.0, 1.0),
                parse_text_f32(color, "b").unwrap_or(0.8).clamp(0.0, 1.0),
                parse_text_f32(color, "a").unwrap_or(1.0).clamp(0.0, 1.0),
            ],
            None => [0.8, 0.8, 0.8, 1.0],
        };
        let index = scene.materials.len();
        scene.materials.push(color);
        material_ids.insert(id.to_string(), index);
    }

    let mut objects: HashMap<String, ObjectDef> = HashMap::new();
    let mut object_order: Vec<String> = Vec::new();
    for object in root
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "object")
    {
        let Some(id) = object.attribute("id") else {
            continue;
        };
        if objects.contains_key(id) {
            continue;
        }
        let mut positions: Vec<Vec3> = Vec::new();
        let mut triangles: Vec<(u32, u32, u32, Option<usize>)> = Vec::new();
        for mesh in object
            .children()
            .filter(|item| item.is_element() && local(*item) == "mesh")
        {
            if let Some(vertices) = child(mesh, "vertices") {
                for vertex in vertices
                    .children()
                    .filter(|item| item.is_element() && local(*item) == "vertex")
                {
                    let Some(coordinates) = child(vertex, "coordinates") else {
                        continue;
                    };
                    if positions.len() >= MAX_VERTICES {
                        return Err(invalid("AMF has too many vertices"));
                    }
                    positions.push([
                        parse_text_f32(coordinates, "x").unwrap_or(0.0),
                        parse_text_f32(coordinates, "y").unwrap_or(0.0),
                        parse_text_f32(coordinates, "z").unwrap_or(0.0),
                    ]);
                }
            }
            for volume in mesh
                .children()
                .filter(|item| item.is_element() && local(*item) == "volume")
            {
                let material = volume
                    .attribute("materialid")
                    .and_then(|id| material_ids.get(id).copied());
                for triangle in volume
                    .descendants()
                    .filter(|item| item.is_element() && local(*item) == "triangle")
                {
                    if triangles.len() >= MAX_TRIANGLES {
                        return Err(invalid("AMF has too many triangles"));
                    }
                    let index = |name: &str| -> Option<usize> {
                        child(triangle, name)?
                            .text()?
                            .trim()
                            .parse::<usize>()
                            .ok()
                    };
                    let (Some(a), Some(b), Some(c)) = (index("v1"), index("v2"), index("v3")) else {
                        continue;
                    };
                    if a >= positions.len() || b >= positions.len() || c >= positions.len() {
                        continue;
                    }
                    triangles.push((a as u32, b as u32, c as u32, material));
                }
            }
        }
        objects.insert(id.to_string(), ObjectDef {
            positions,
            triangles,
        });
        object_order.push(id.to_string());
    }
    if objects.is_empty() {
        return Err(invalid("AMF contains no objects"));
    }

    let mut instances: Vec<(String, Mat4)> = Vec::new();
    for instance in root
        .descendants()
        .filter(|item| item.is_element() && local(*item) == "instance")
    {
        let Some(object_id) = instance.attribute("objectid") else {
            continue;
        };
        let mut transform = parse_transform(instance.attribute("transform"));
        if let Some(delta) = child(instance, "delta") {
            let dx = parse_text_f32(delta, "x").unwrap_or(0.0);
            let dy = parse_text_f32(delta, "y").unwrap_or(0.0);
            let dz = parse_text_f32(delta, "z").unwrap_or(0.0);
            transform = math::mul(&math::translation(dx, dy, dz), &transform);
        }
        instances.push((object_id.to_string(), transform));
    }
    if instances.is_empty() {
        for id in object_order {
            instances.push((id, IDENTITY));
        }
    }

    for (id, transform) in instances {
        let Some(object) = objects.get(&id) else {
            continue;
        };
        if object.positions.is_empty() || object.triangles.is_empty() {
            continue;
        }
        let identity = transform == IDENTITY;
        let mut positions = Vec::with_capacity(object.positions.len());
        for position in &object.positions {
            positions.push(if identity {
                *position
            } else {
                math::transform_point(&transform, *position)
            });
        }
        let mut groups: Vec<(Option<usize>, Vec<u32>)> = Vec::new();
        let mut lookup: HashMap<Option<usize>, usize> = HashMap::new();
        for &(a, b, c, material) in &object.triangles {
            let slot = if let Some(&slot) = lookup.get(&material) {
                slot
            } else {
                let slot = groups.len();
                groups.push((material, Vec::new()));
                lookup.insert(material, slot);
                slot
            };
            let indices = &mut groups[slot].1;
            if indices.len() / 3 >= MAX_TRIANGLES {
                return Err(invalid("AMF has too many triangles"));
            }
            indices.extend_from_slice(&[a, b, c]);
        }
        let mut mesh = Mesh::new(positions);
        mesh.primitives = groups
            .into_iter()
            .filter(|(_, indices)| !indices.is_empty())
            .map(|(material, indices)| Primitive { indices, material })
            .collect();
        scene.meshes.push(mesh);
    }
    Ok(scene)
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
