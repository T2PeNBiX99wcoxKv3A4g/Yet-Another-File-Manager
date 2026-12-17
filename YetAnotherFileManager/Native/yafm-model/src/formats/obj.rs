//! Wavefront OBJ with optional MTL diffuse colors and vertex normals.

use std::collections::HashMap;
use std::path::Path;

use crate::formats::{invalid, triangulate_polygon};
use crate::{read_limited, Mesh, Primitive, Result, Scene, MAX_VERTICES};

const DEFAULT_COLOR: [f32; 4] = [0.78, 0.8, 0.84, 1.0];

pub fn parse(path: &Path, data: &[u8]) -> Result<Scene> {
    let text = String::from_utf8_lossy(data);
    let mut positions: Vec<[f32; 3]> = Vec::new();
    let mut source_colors: Vec<[f32; 4]> = Vec::new();
    let mut has_source_colors = false;
    let mut source_normals: Vec<[f32; 3]> = Vec::new();
    let mut has_normals = false;

    let mut materials: Vec<[f32; 4]> = Vec::new();
    let mut material_names: HashMap<String, usize> = HashMap::new();
    let mut current_material: Option<usize> = None;

    let mut render_positions: Vec<[f32; 3]> = Vec::new();
    let mut render_normals: Vec<[f32; 3]> = Vec::new();
    let mut render_colors: Vec<[f32; 4]> = Vec::new();
    let mut render_vertices: HashMap<(u32, Option<u32>), u32> = HashMap::new();
    let mut primitives: Vec<(Option<usize>, Vec<u32>)> = Vec::new();
    let mut primitive_lookup: HashMap<Option<usize>, usize> = HashMap::new();

    let register_material = |name: &str,
                             color: Option<[f32; 4]>,
                             materials: &mut Vec<[f32; 4]>,
                             material_names: &mut HashMap<String, usize>|
     -> usize {
        if let Some(&index) = material_names.get(name) {
            if let Some(color) = color {
                materials[index] = color;
            }
            return index;
        }
        let index = materials.len();
        materials.push(color.unwrap_or(DEFAULT_COLOR));
        material_names.insert(name.to_string(), index);
        index
    };

    for raw_line in text.lines() {
        let line = raw_line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let mut parts = line.split_whitespace();
        let Some(keyword) = parts.next() else {
            continue;
        };
        match keyword {
            "v" => {
                let values: Vec<f32> = parts.filter_map(|token| token.parse().ok()).collect();
                if values.len() < 3 {
                    continue;
                }
                if positions.len() >= MAX_VERTICES {
                    return Err(invalid("OBJ has too many vertices"));
                }
                positions.push([values[0], values[1], values[2]]);
                let color = if values.len() >= 6 {
                    has_source_colors = true;
                    [
                        values[3].clamp(0.0, 1.0),
                        values[4].clamp(0.0, 1.0),
                        values[5].clamp(0.0, 1.0),
                        values.get(6).copied().unwrap_or(1.0).clamp(0.0, 1.0),
                    ]
                } else if has_source_colors {
                    [1.0, 1.0, 1.0, 1.0]
                } else {
                    [1.0; 4]
                };
                if has_source_colors {
                    if source_colors.len() < positions.len() - 1 {
                        source_colors.resize(positions.len() - 1, [1.0; 4]);
                    }
                    source_colors.push(color);
                }
            }
            "vn" => {
                let values: Vec<f32> = parts.filter_map(|token| token.parse().ok()).collect();
                if values.len() >= 3 {
                    source_normals.push([values[0], values[1], values[2]]);
                }
            }
            "vt" | "vp" | "s" | "o" | "g" | "l" | "p" => {}
            "mtllib" => {
                let rest = line[6..].trim();
                let parent = path.parent().unwrap_or_else(|| Path::new("."));
                let mut candidates = vec![rest.to_string()];
                candidates.extend(rest.split_whitespace().map(str::to_string));
                for candidate in candidates {
                    if candidate.is_empty() {
                        continue;
                    }
                    let mtl_path = parent.join(&candidate);
                    let Ok(bytes) = read_limited(&mtl_path) else {
                        continue;
                    };
                    parse_mtl(
                        &String::from_utf8_lossy(&bytes),
                        &register_material,
                        &mut materials,
                        &mut material_names,
                    );
                    break;
                }
            }
            "usemtl" => {
                let name = line[6..].trim();
                if name.is_empty() {
                    continue;
                }
                if material_names.contains_key(name) {
                    current_material = material_names.get(name).copied();
                } else {
                    current_material =
                        Some(register_material(name, None, &mut materials, &mut material_names));
                }
            }
            "f" => {
                let mut polygon: Vec<u32> = Vec::new();
                for token in parts {
                    let mut fields = token.split('/');
                    let vertex_field = fields.next().unwrap_or("");
                    let normal_field = fields.nth(1).unwrap_or("");
                    let Some(vertex_index) =
                        resolve_index(vertex_field, positions.len())
                    else {
                        polygon.clear();
                        break;
                    };
                    let normal_index = if normal_field.is_empty() {
                        None
                    } else {
                        resolve_index(normal_field, source_normals.len()).map(|i| i as u32)
                    };
                    let key = (vertex_index as u32, normal_index);
                    let render_index = if let Some(&index) = render_vertices.get(&key) {
                        index
                    } else {
                        let index = render_positions.len() as u32;
                        if render_positions.len() >= MAX_VERTICES {
                            return Err(invalid("OBJ has too many vertices"));
                        }
                        render_positions.push(positions[vertex_index]);
                        if normal_index.is_some() {
                            has_normals = true;
                        }
                        if normal_index.is_some() || !render_normals.is_empty() {
                            render_normals.push(
                                normal_index
                                    .and_then(|i| source_normals.get(i as usize).copied())
                                    .unwrap_or([0.0; 3]),
                            );
                        }
                        if has_source_colors {
                            if render_colors.len() < render_positions.len() - 1 {
                                render_colors.resize(render_positions.len() - 1, [1.0; 4]);
                            }
                            render_colors.push(
                                source_colors
                                    .get(vertex_index)
                                    .copied()
                                    .unwrap_or([1.0; 4]),
                            );
                        }
                        render_vertices.insert(key, index);
                        index
                    };
                    polygon.push(render_index);
                }
                if polygon.len() < 3 {
                    continue;
                }
                let primitive_slot = if let Some(&slot) = primitive_lookup.get(&current_material) {
                    slot
                } else {
                    let slot = primitives.len();
                    primitives.push((current_material, Vec::new()));
                    primitive_lookup.insert(current_material, slot);
                    slot
                };
                let out = &mut primitives[primitive_slot].1;
                if out.len() / 3 >= crate::MAX_TRIANGLES {
                    return Err(invalid("OBJ has too many triangles"));
                }
                triangulate_polygon(&polygon, out);
            }
            _ => {}
        }
    }

    if render_positions.is_empty() || primitives.iter().all(|(_, indices)| indices.is_empty()) {
        return Err(invalid("OBJ contains no valid faces"));
    }
    let mut mesh = Mesh::new(render_positions);
    if has_normals && render_normals.len() == mesh.positions.len() {
        mesh.normals = Some(render_normals);
    }
    if has_source_colors && render_colors.len() == mesh.positions.len() {
        mesh.colors = Some(render_colors);
    }
    mesh.primitives = primitives
        .into_iter()
        .filter(|(_, indices)| !indices.is_empty())
        .map(|(material, indices)| Primitive { indices, material })
        .collect();
    let mut scene = Scene::new("obj");
    scene.meshes.push(mesh);
    scene.materials = materials;
    Ok(scene)
}

fn resolve_index(token: &str, count: usize) -> Option<usize> {
    let raw = token.parse::<i64>().ok()?;
    let index = if raw > 0 {
        raw - 1
    } else if raw < 0 {
        count as i64 + raw
    } else {
        return None;
    };
    (index >= 0 && (index as usize) < count).then_some(index as usize)
}

fn parse_mtl(
    text: &str,
    register: &impl Fn(&str, Option<[f32; 4]>, &mut Vec<[f32; 4]>, &mut HashMap<String, usize>) -> usize,
    materials: &mut Vec<[f32; 4]>,
    names: &mut HashMap<String, usize>,
) {
    let mut current: Option<(usize, [f32; 4])> = None;
    let flush = |current: &mut Option<(usize, [f32; 4])>,
                 materials: &mut Vec<[f32; 4]>| {
        if let Some((index, color)) = current.take() {
            if index < materials.len() {
                materials[index] = color;
            }
        }
    };
    for raw_line in text.lines() {
        let line = raw_line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let mut parts = line.split_whitespace();
        let Some(keyword) = parts.next() else {
            continue;
        };
        match keyword {
            "newmtl" => {
                flush(&mut current, materials);
                let name = line[6..].trim();
                if name.is_empty() {
                    continue;
                }
                let index = register(name, None, materials, names);
                let color = materials.get(index).copied().unwrap_or(DEFAULT_COLOR);
                current = Some((index, color));
            }
            "Kd" => {
                if let Some((_, color)) = current.as_mut() {
                    let values: Vec<f32> = parts.take(3).filter_map(|token| token.parse().ok()).collect();
                    if values.len() == 3 {
                        color[0] = values[0].clamp(0.0, 1.0);
                        color[1] = values[1].clamp(0.0, 1.0);
                        color[2] = values[2].clamp(0.0, 1.0);
                    }
                }
            }
            "d" => {
                if let Some((_, color)) = current.as_mut() {
                    if let Some(alpha) = parts.next().and_then(|token| token.parse::<f32>().ok()) {
                        color[3] = alpha.clamp(0.0, 1.0);
                    }
                }
            }
            "Tr" => {
                if let Some((_, color)) = current.as_mut() {
                    if let Some(transparency) =
                        parts.next().and_then(|token| token.parse::<f32>().ok())
                    {
                        color[3] = (1.0 - transparency).clamp(0.0, 1.0);
                    }
                }
            }
            _ => {}
        }
    }
    flush(&mut current, materials);
}
