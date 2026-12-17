//! Autodesk 3DS binary chunk parser: objects, meshes, materials and local matrices.

use std::collections::HashMap;

use crate::formats::invalid;
use crate::math::{self, Mat4, Vec3, IDENTITY};
use crate::{Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

struct MaterialDef {
    name: String,
    color: [f32; 4],
}

struct ObjectDef {
    positions: Vec<Vec3>,
    triangles: Vec<[u32; 3]>,
    face_materials: Vec<Option<String>>,
    transform: Mat4,
}

struct State {
    materials: Vec<MaterialDef>,
    objects: Vec<ObjectDef>,
}

fn cstring(data: &[u8], start: usize) -> Option<(String, usize)> {
    let end = data[start..].iter().position(|&byte| byte == 0)? + start;
    let text = String::from_utf8_lossy(&data[start..end]).to_string();
    Some((text, end + 1))
}

fn read_u16(data: &[u8], offset: usize) -> Option<u16> {
    data.get(offset..offset + 2)
        .map(|bytes| u16::from_le_bytes([bytes[0], bytes[1]]))
}

fn read_u32(data: &[u8], offset: usize) -> Option<u32> {
    data.get(offset..offset + 4)
        .map(|bytes| u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]))
}

fn read_f32(data: &[u8], offset: usize) -> Option<f32> {
    data.get(offset..offset + 4)
        .map(|bytes| f32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]))
}

fn chunks(data: &[u8]) -> impl Iterator<Item = (u16, &[u8])> {
    let mut offset = 0_usize;
    std::iter::from_fn(move || {
        if offset + 6 > data.len() {
            return None;
        }
        let id = read_u16(data, offset)?;
        let length = read_u32(data, offset + 2)? as usize;
        if length < 6 || offset + length > data.len() {
            offset = data.len();
            return None;
        }
        let payload = &data[offset + 6..offset + length];
        offset += length;
        Some((id, payload))
    })
}

pub fn parse(data: &[u8]) -> Result<Scene> {
    if read_u16(data, 0) != Some(0x4D4D) {
        return Err(invalid("not a 3DS file"));
    }
    let mut state = State {
        materials: Vec::new(),
        objects: Vec::new(),
    };
    for (id, payload) in chunks(data) {
        if id == 0x4D4D {
            for (child_id, child) in chunks(payload) {
                if child_id == 0x3D3D {
                    parse_editor(child, &mut state);
                }
            }
        }
    }

    let mut palette: Vec<[f32; 4]> = Vec::new();
    let mut material_names: HashMap<String, usize> = HashMap::new();
    for material in &state.materials {
        if material_names.contains_key(&material.name) {
            continue;
        }
        let index = palette.len();
        palette.push(material.color);
        material_names.insert(material.name.clone(), index);
    }

    let mut scene = Scene::new("3ds");
    for mut object in std::mem::take(&mut state.objects) {
        if object.positions.is_empty() || object.triangles.is_empty() {
            continue;
        }
        let identity = object.transform == IDENTITY;
        if !identity {
            for position in &mut object.positions {
                *position = math::transform_point(&object.transform, *position);
            }
        }
        let mut groups: Vec<(Option<usize>, Vec<u32>)> = Vec::new();
        let mut lookup: HashMap<Option<usize>, usize> = HashMap::new();
        for (face_index, triangle) in object.triangles.iter().enumerate() {
            let material = object
                .face_materials
                .get(face_index)
                .and_then(|name| name.as_ref())
                .and_then(|name| material_names.get(name).copied());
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
                return Err(invalid("3DS has too many triangles"));
            }
            indices.extend_from_slice(triangle);
        }
        let mut mesh = Mesh::new(object.positions);
        mesh.primitives = groups
            .into_iter()
            .filter(|(_, indices)| !indices.is_empty())
            .map(|(material, indices)| Primitive { indices, material })
            .collect();
        if !mesh.primitives.is_empty() {
            scene.meshes.push(mesh);
        }
    }
    scene.materials = palette;
    Ok(scene)
}

fn parse_editor(data: &[u8], state: &mut State) {
    for (id, payload) in chunks(data) {
        match id {
            0x4000 => {
                if let Some(object) = parse_object(payload) {
                    state.objects.push(object);
                }
            }
            0xAFFF => {
                if let Some(material) = parse_material(payload) {
                    state.materials.push(material);
                }
            }
            _ => {}
        }
    }
}

fn parse_color(payload: &[u8]) -> Option<[f32; 4]> {
    for (id, data) in chunks(payload) {
        match id {
            0x0010 if data.len() >= 12 => {
                let r = read_f32(data, 0)?;
                let g = read_f32(data, 4)?;
                let b = read_f32(data, 8)?;
                return Some([r.clamp(0.0, 1.0), g.clamp(0.0, 1.0), b.clamp(0.0, 1.0), 1.0]);
            }
            0x0011 if data.len() >= 3 => {
                return Some([
                    data[0] as f32 / 255.0,
                    data[1] as f32 / 255.0,
                    data[2] as f32 / 255.0,
                    1.0,
                ]);
            }
            _ => {}
        }
    }
    None
}

fn parse_material(payload: &[u8]) -> Option<MaterialDef> {
    let mut name = String::new();
    let mut color = [0.8, 0.8, 0.8, 1.0];
    for (id, data) in chunks(payload) {
        match id {
            0xA000 => {
                if let Some((text, _)) = cstring(data, 0) {
                    name = text;
                }
            }
            0xA020 => {
                if let Some(value) = parse_color(data) {
                    color = value;
                }
            }
            _ => {}
        }
    }
    if name.is_empty() {
        return None;
    }
    Some(MaterialDef { name, color })
}

fn parse_object(payload: &[u8]) -> Option<ObjectDef> {
    let (name, rest) = cstring(payload, 0).unwrap_or_else(|| (String::new(), payload.len()));
    let mut positions: Vec<Vec3> = Vec::new();
    let mut triangles: Vec<[u32; 3]> = Vec::new();
    let mut face_materials: Vec<Option<String>> = Vec::new();
    let mut transform = IDENTITY;
    if !name.is_empty() {
        for (id, data) in chunks(&payload[rest..]) {
            if id == 0x4100 {
                parse_trimesh(data, &mut positions, &mut triangles, &mut face_materials, &mut transform);
            }
        }
    }
    if positions.is_empty() || triangles.is_empty() {
        return None;
    }
    face_materials.resize(triangles.len(), None);
    Some(ObjectDef {
        positions,
        triangles,
        face_materials,
        transform,
    })
}

fn parse_trimesh(
    data: &[u8],
    positions: &mut Vec<Vec3>,
    triangles: &mut Vec<[u32; 3]>,
    face_materials: &mut Vec<Option<String>>,
    transform: &mut Mat4,
) {
    for (id, payload) in chunks(data) {
        match id {
            0x4110 => {
                let Some(count) = read_u16(payload, 0).map(|value| value as usize) else {
                    continue;
                };
                if count > MAX_VERTICES || payload.len() < 2 + count * 12 {
                    continue;
                }
                positions.clear();
                for index in 0..count {
                    let offset = 2 + index * 12;
                    positions.push([
                        read_f32(payload, offset).unwrap_or(0.0),
                        read_f32(payload, offset + 4).unwrap_or(0.0),
                        read_f32(payload, offset + 8).unwrap_or(0.0),
                    ]);
                }
            }
            0x4120 => {
                let Some(count) = read_u16(payload, 0).map(|value| value as usize) else {
                    continue;
                };
                if payload.len() < 2 + count * 8 {
                    continue;
                }
                triangles.clear();
                face_materials.clear();
                for index in 0..count {
                    let offset = 2 + index * 8;
                    let a = read_u16(payload, offset).unwrap_or(0) as u32;
                    let b = read_u16(payload, offset + 2).unwrap_or(0) as u32;
                    let c = read_u16(payload, offset + 4).unwrap_or(0) as u32;
                    triangles.push([a, b, c]);
                }
                face_materials.resize(triangles.len(), None);
                let mut sub_offset = 2 + count * 8;
                while sub_offset + 6 <= payload.len() {
                    let sub_id = read_u16(payload, sub_offset).unwrap_or(0);
                    let sub_len = read_u32(payload, sub_offset + 2).unwrap_or(0) as usize;
                    if sub_len < 6 || sub_offset + sub_len > payload.len() {
                        break;
                    }
                    let sub_payload = &payload[sub_offset + 6..sub_offset + sub_len];
                    if sub_id == 0x4130 {
                        if let Some((mat_name, after)) = cstring(sub_payload, 0) {
                            if let Some(n) = read_u16(sub_payload, after) {
                                let n = n as usize;
                                for i in 0..n {
                                    let Some(face) = read_u16(sub_payload, after + 2 + i * 2)
                                        .map(|value| value as usize)
                                    else {
                                        break;
                                    };
                                    if face < face_materials.len() {
                                        face_materials[face] = Some(mat_name.clone());
                                    }
                                }
                            }
                        }
                    }
                    sub_offset += sub_len;
                }
            }
            0x4160 if payload.len() >= 48 => {
                let mut values = [0.0_f32; 12];
                for (index, value) in values.iter_mut().enumerate() {
                    *value = read_f32(payload, index * 4).unwrap_or(0.0);
                }
                *transform = math::from_row_affine_12(&values);
            }
            _ => {}
        }
    }
}
