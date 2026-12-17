//! Object File Format (OFF), ASCII with optional normals and vertex colors.

use crate::formats::{invalid, triangulate_polygon};
use crate::{Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

fn color_component(value: f32) -> f32 {
    if value > 1.5 {
        (value / 255.0).clamp(0.0, 1.0)
    } else if value > 1.0 {
        value / 255.0
    } else {
        value.clamp(0.0, 1.0)
    }
}

pub fn parse(data: &[u8]) -> Result<Scene> {
    let text = String::from_utf8_lossy(data);
    let lines: Vec<&str> = text
        .lines()
        .map(|line| line.split('#').next().unwrap_or("").trim())
        .filter(|line| !line.is_empty())
        .collect();
    let first = lines.first().ok_or_else(|| invalid("OFF file is empty"))?;
    let mut header_tokens = first.split_whitespace();
    let keyword = header_tokens
        .next()
        .ok_or_else(|| invalid("OFF file is empty"))?
        .to_ascii_uppercase();
    if !keyword.ends_with("OFF") {
        return Err(invalid("missing OFF header"));
    }
    let has_colors = keyword.starts_with('C');
    let has_normals = keyword.starts_with('N');

    let mut line_index = 1_usize;
    let mut count_tokens: Vec<&str> = header_tokens.collect();
    if count_tokens.len() < 3 {
        let line = *lines.get(line_index).ok_or_else(|| invalid("OFF counts missing"))?;
        line_index += 1;
        count_tokens = line.split_whitespace().collect();
    }
    let parse_count = |value: &str| value.parse::<usize>().map_err(|_| invalid("invalid OFF count"));
    let vertex_count = parse_count(
        count_tokens
            .first()
            .copied()
            .ok_or_else(|| invalid("OFF counts missing"))?,
    )?;
    let face_count = parse_count(
        count_tokens
            .get(1)
            .copied()
            .ok_or_else(|| invalid("OFF counts missing"))?,
    )?;
    if vertex_count == 0 || vertex_count > MAX_VERTICES || face_count == 0 || face_count > MAX_TRIANGLES {
        return Err(invalid("OFF element counts are out of range"));
    }

    let mut positions = Vec::with_capacity(vertex_count);
    let mut normals: Vec<[f32; 3]> = Vec::new();
    let mut colors: Vec<[f32; 4]> = Vec::new();
    let mut has_any_color = false;
    for _ in 0..vertex_count {
        let line = *lines
            .get(line_index)
            .ok_or_else(|| invalid("OFF vertices are truncated"))?;
        line_index += 1;
        let values: Vec<f32> = line
            .split_whitespace()
            .map(|token| token.parse::<f32>())
            .collect::<std::result::Result<_, _>>()
            .map_err(|_| invalid("invalid OFF vertex"))?;
        if values.len() < 3 {
            return Err(invalid("OFF vertex has too few coordinates"));
        }
        positions.push([values[0], values[1], values[2]]);
        let mut cursor = 3;
        if has_normals && values.len() >= cursor + 3 {
            normals.push([values[cursor], values[cursor + 1], values[cursor + 2]]);
            cursor += 3;
        }
        let mut color = [0.8, 0.8, 0.8, 1.0];
        if values.len() >= cursor + 3 {
            color = [
                color_component(values[cursor]),
                color_component(values[cursor + 1]),
                color_component(values[cursor + 2]),
                values
                    .get(cursor + 3)
                    .map(|&value| color_component(value))
                    .unwrap_or(1.0),
            ];
            has_any_color = true;
        }
        if has_colors || has_any_color {
            colors.push(color);
        }
    }

    let mut indices = Vec::new();
    for _ in 0..face_count {
        let line = *lines
            .get(line_index)
            .ok_or_else(|| invalid("OFF faces are truncated"))?;
        line_index += 1;
        let mut tokens = line.split_whitespace();
        let Some(count) = tokens.next().and_then(|token| token.parse::<usize>().ok()) else {
            continue;
        };
        if count < 3 || count > 1024 {
            continue;
        }
        let polygon: Vec<u32> = tokens
            .take(count)
            .filter_map(|token| token.parse::<usize>().ok())
            .filter(|&index| index < vertex_count)
            .map(|index| index as u32)
            .collect();
        if polygon.len() == count {
            triangulate_polygon(&polygon, &mut indices);
        }
    }
    if indices.is_empty() {
        return Err(invalid("OFF contains no valid faces"));
    }

    let mut mesh = Mesh::new(positions);
    if normals.len() == vertex_count && normals.iter().all(|n| n.iter().all(|v| v.is_finite())) {
        mesh.normals = Some(normals);
    }
    if (has_colors || has_any_color) && colors.len() == vertex_count {
        mesh.colors = Some(colors);
    }
    mesh.primitives.push(Primitive {
        indices,
        material: None,
    });
    let mut scene = Scene::new("off");
    scene.meshes.push(mesh);
    Ok(scene)
}
