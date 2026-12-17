//! Stereolithography: ASCII and binary STL triangle soups.

use crate::formats::{invalid, triangulate_polygon};
use crate::{Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

pub fn parse(data: &[u8]) -> Result<Scene> {
    if data.len() >= 84 {
        let count = u32::from_le_bytes([data[80], data[81], data[82], data[83]]) as u64;
        let expected = 84_u64.saturating_add(count.saturating_mul(50));
        if expected == data.len() as u64 {
            return parse_binary(data, count as usize);
        }
    }
    let head = &data[..data.len().min(1024)];
    let looks_ascii = std::str::from_utf8(head).is_ok()
        && std::str::from_utf8(head)
            .map(|text| text.contains("facet") || text.contains("solid"))
            .unwrap_or(false);
    if looks_ascii || data.len() < 84 {
        return parse_ascii(data);
    }
    if data.len() >= 84 {
        let count = u32::from_le_bytes([data[80], data[81], data[82], data[83]]) as usize;
        return parse_binary(data, count);
    }
    Err(invalid("not a valid STL file"))
}

fn parse_binary(data: &[u8], count: usize) -> Result<Scene> {
    if count == 0 || count > MAX_TRIANGLES || count.saturating_mul(3) > MAX_VERTICES {
        return Err(invalid("STL triangle count is out of range"));
    }
    let needed = 84_u64
        .checked_add(count as u64 * 50)
        .ok_or_else(|| invalid("STL is truncated"))?;
    if needed > data.len() as u64 {
        return Err(invalid("STL is truncated"));
    }
    let mut positions = Vec::with_capacity(count * 3);
    let mut normals = Vec::with_capacity(count * 3);
    let mut indices = Vec::with_capacity(count * 3);
    let read_f32 = |offset: usize| -> f32 {
        f32::from_le_bytes([
            data[offset],
            data[offset + 1],
            data[offset + 2],
            data[offset + 3],
        ])
    };
    for triangle in 0..count {
        let base = 84 + triangle * 50;
        let mut normal = [read_f32(base), read_f32(base + 4), read_f32(base + 8)];
        if !normal.iter().all(|value| value.is_finite()) {
            normal = [0.0; 3];
        }
        let start = positions.len() as u32;
        for vertex in 0..3 {
            let offset = base + 12 + vertex * 12;
            positions.push([read_f32(offset), read_f32(offset + 4), read_f32(offset + 8)]);
            normals.push(normal);
            indices.push(start + vertex as u32);
        }
    }
    let mut mesh = Mesh::new(positions);
    mesh.normals = Some(normals);
    mesh.primitives.push(Primitive {
        indices,
        material: None,
    });
    let mut scene = Scene::new("stl");
    scene.meshes.push(mesh);
    Ok(scene)
}

fn parse_ascii(data: &[u8]) -> Result<Scene> {
    let text = String::from_utf8_lossy(data);
    let mut positions: Vec<[f32; 3]> = Vec::new();
    let mut normals: Vec<[f32; 3]> = Vec::new();
    let mut indices: Vec<u32> = Vec::new();
    let mut normal = [0.0_f32; 3];
    let mut polygon: Vec<[f32; 3]> = Vec::new();

    for line in text.lines() {
        let line = line.trim();
        if line.is_empty() {
            continue;
        }
        let mut tokens = line.split_whitespace();
        let Some(first) = tokens.next() else {
            continue;
        };
        match first.to_ascii_lowercase().as_str() {
            "facet" => {
                flush_polygon(
                    &mut polygon,
                    normal,
                    &mut positions,
                    &mut normals,
                    &mut indices,
                );
                normal = [0.0; 3];
                if let Some(kind) = tokens.next() {
                    if kind.eq_ignore_ascii_case("normal") {
                        let values: Vec<f32> = tokens.take(3).filter_map(|t| t.parse().ok()).collect();
                        if values.len() == 3 && values.iter().all(|v| v.is_finite()) {
                            normal = [values[0], values[1], values[2]];
                        }
                    }
                }
            }
            "vertex" => {
                let values: Vec<f32> = tokens.take(3).filter_map(|t| t.parse().ok()).collect();
                if values.len() == 3 && values.iter().all(|v| v.is_finite()) {
                    polygon.push([values[0], values[1], values[2]]);
                }
            }
            "endfacet" | "endsolid" => {
                flush_polygon(
                    &mut polygon,
                    normal,
                    &mut positions,
                    &mut normals,
                    &mut indices,
                );
            }
            _ => {}
        }
    }
    flush_polygon(
        &mut polygon,
        normal,
        &mut positions,
        &mut normals,
        &mut indices,
    );

    if indices.is_empty() {
        return Err(invalid("STL contains no triangles"));
    }
    let mut mesh = Mesh::new(positions);
    mesh.normals = Some(normals);
    mesh.primitives.push(Primitive {
        indices,
        material: None,
    });
    let mut scene = Scene::new("stl");
    scene.meshes.push(mesh);
    Ok(scene)
}

fn flush_polygon(
    polygon: &mut Vec<[f32; 3]>,
    normal: [f32; 3],
    positions: &mut Vec<[f32; 3]>,
    normals: &mut Vec<[f32; 3]>,
    indices: &mut Vec<u32>,
) {
    if polygon.len() < 3 {
        polygon.clear();
        return;
    }
    if positions.len() + polygon.len() > MAX_VERTICES {
        polygon.clear();
        return;
    }
    let base = positions.len() as u32;
    for position in polygon.drain(..) {
        positions.push(position);
        normals.push(normal);
    }
    let local: Vec<u32> = (0..(positions.len() as u32 - base))
        .map(|offset| base + offset)
        .collect();
    triangulate_polygon(&local, indices);
}
