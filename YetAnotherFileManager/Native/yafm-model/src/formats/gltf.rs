//! glTF 2.0 (`.gltf` JSON with embedded/external buffers) and binary `.glb`/`.vrm`.

use std::collections::HashSet;
use std::path::Path;

use serde_json::Value;

use crate::formats::invalid;
use crate::math::{self, Mat4, Vec3, IDENTITY};
use crate::{read_limited, Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

const GLB_MAGIC: u32 = 0x4654_6C67;
const CHUNK_JSON: u32 = 0x4E4F_534A;
const CHUNK_BIN: u32 = 0x004E_4942;

pub fn parse_gltf(path: &Path, data: &[u8]) -> Result<Scene> {
    let json: Value = serde_json::from_slice(data).map_err(|error| invalid(&error.to_string()))?;
    parse_json(json, path.parent(), None, "gltf")
}

pub fn parse_glb(data: &[u8]) -> Result<Scene> {
    if data.len() < 12 {
        return Err(invalid("GLB file is truncated"));
    }
    let magic = u32::from_le_bytes([data[0], data[1], data[2], data[3]]);
    if magic != GLB_MAGIC {
        return Err(invalid("not a GLB file"));
    }
    let version = u32::from_le_bytes([data[4], data[5], data[6], data[7]]);
    if version != 2 {
        return Err(invalid("unsupported GLB version"));
    }
    let declared = u32::from_le_bytes([data[8], data[9], data[10], data[11]]) as usize;
    let total = if declared == 0 || declared > data.len() {
        data.len()
    } else {
        declared
    };
    let mut offset = 12_usize;
    let mut json_bytes: Option<&[u8]> = None;
    let mut bin_bytes: Option<&[u8]> = None;
    while offset + 8 <= total {
        let length = u32::from_le_bytes([
            data[offset],
            data[offset + 1],
            data[offset + 2],
            data[offset + 3],
        ]) as usize;
        let kind = u32::from_le_bytes([
            data[offset + 4],
            data[offset + 5],
            data[offset + 6],
            data[offset + 7],
        ]);
        let start = offset + 8;
        let end = start
            .checked_add(length)
            .filter(|&end| end <= total)
            .ok_or_else(|| invalid("GLB chunk is truncated"))?;
        match kind {
            CHUNK_JSON if json_bytes.is_none() => json_bytes = Some(&data[start..end]),
            CHUNK_BIN if bin_bytes.is_none() => bin_bytes = Some(&data[start..end]),
            _ => {}
        }
        offset = end;
    }
    let json_bytes = json_bytes.ok_or_else(|| invalid("GLB has no JSON chunk"))?;
    let json: Value =
        serde_json::from_slice(json_bytes).map_err(|error| invalid(&error.to_string()))?;
    parse_json(json, None, bin_bytes, "glb")
}

fn parse_json(
    json: Value,
    parent: Option<&Path>,
    glb_bin: Option<&[u8]>,
    format: &str,
) -> Result<Scene> {
    let buffers = load_buffers(&json, parent, glb_bin)?;
    let views = json
        .get("bufferViews")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let accessors = json
        .get("accessors")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let doc = Context {
        buffers: &buffers,
        views: &views,
        accessors: &accessors,
    };

    let mut scene = Scene::new(format);
    for material in json
        .get("materials")
        .and_then(Value::as_array)
        .map(Vec::as_slice)
        .unwrap_or_default()
    {
        let mut color = [1.0_f32; 4];
        if let Some(values) = material
            .pointer("/pbrMetallicRoughness/baseColorFactor")
            .and_then(Value::as_array)
        {
            if values.len() >= 3 {
                for axis in 0..3 {
                    color[axis] = values[axis].as_f64().unwrap_or(1.0) as f32;
                }
                color[3] = values.get(3).and_then(Value::as_f64).unwrap_or(1.0) as f32;
            }
        } else if let Some(values) = material
            .pointer("/extensions/KHR_materials_pbrSpecularGlossiness/diffuseFactor")
            .and_then(Value::as_array)
        {
            if values.len() >= 3 {
                for axis in 0..3 {
                    color[axis] = values[axis].as_f64().unwrap_or(1.0) as f32;
                }
                color[3] = values.get(3).and_then(Value::as_f64).unwrap_or(1.0) as f32;
            }
        }
        scene.materials.push(color);
    }
    scene.animations = json
        .get("animations")
        .and_then(Value::as_array)
        .map(|items| items.len() as u32)
        .unwrap_or(0);

    let nodes = json
        .get("nodes")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let nodes = &nodes;
    let mut roots: Vec<usize> = Vec::new();
    let scenes = json
        .get("scenes")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let scene_index = json
        .get("scene")
        .and_then(Value::as_u64)
        .map(|value| value as usize)
        .unwrap_or(0);
    if let Some(selected) = scenes
        .get(scene_index)
        .or_else(|| scenes.first())
        .and_then(|item| item.get("nodes"))
        .and_then(Value::as_array)
    {
        roots.extend(selected.iter().filter_map(|value| value.as_u64().map(|v| v as usize)));
    }
    if roots.is_empty() {
        let mut children = HashSet::new();
        for node in nodes {
            if let Some(list) = node.get("children").and_then(Value::as_array) {
                children.extend(list.iter().filter_map(|value| value.as_u64().map(|v| v as usize)));
            }
        }
        for index in 0..nodes.len() {
            if !children.contains(&index) {
                roots.push(index);
            }
        }
    }

    let mut path = Vec::new();
    for root in roots {
        traverse_node(
            &json,
            &doc,
            nodes,
            root,
            &IDENTITY,
            0,
            &mut path,
            &mut scene,
        )?;
    }

    if scene.meshes.is_empty() {
        // A file without a usable scene graph still renders its meshes at the origin.
        let mesh_array = json
            .get("meshes")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default();
        for mesh in &mesh_array {
            if let Some(built) = build_mesh(&doc, mesh, &IDENTITY, scene.materials.len())? {
                scene.meshes.push(built);
            }
        }
    }

    Ok(scene)
}

fn load_buffers(json: &Value, parent: Option<&Path>, glb_bin: Option<&[u8]>) -> Result<Vec<Vec<u8>>> {
    let mut buffers = Vec::new();
    for (index, buffer) in json
        .get("buffers")
        .and_then(Value::as_array)
        .map(Vec::as_slice)
        .unwrap_or_default()
        .iter()
        .enumerate()
    {
        let byte_length = buffer
            .get("byteLength")
            .and_then(Value::as_u64)
            .unwrap_or(0);
        if byte_length > crate::MAX_FILE_BYTES as u64 {
            return Err(invalid("glTF buffer is too large"));
        }
        let data = if let Some(uri) = buffer.get("uri").and_then(Value::as_str) {
            if let Some(rest) = uri.strip_prefix("data:") {
                let payload = rest
                    .split_once(',')
                    .map(|(_, value)| value)
                    .ok_or_else(|| invalid("invalid glTF data URI"))?;
                decode_base64(payload).ok_or_else(|| invalid("invalid glTF base64 data"))?
            } else {
                let relative = percent_decode(uri);
                let parent = parent.ok_or_else(|| invalid("glTF buffer has no base path"))?;
                let bytes = read_limited(&parent.join(relative))?;
                if bytes.len() < byte_length as usize {
                    return Err(invalid("glTF buffer is shorter than declared"));
                }
                bytes
            }
        } else if index == 0 {
            glb_bin
                .ok_or_else(|| invalid("glTF buffer is missing"))?
                .to_vec()
        } else {
            return Err(invalid("glTF buffer has no URI"));
        };
        if data.len() < byte_length as usize {
            return Err(invalid("glTF buffer is shorter than declared"));
        }
        buffers.push(data);
    }
    Ok(buffers)
}

struct Context<'a> {
    buffers: &'a [Vec<u8>],
    views: &'a [Value],
    accessors: &'a [Value],
}

fn read_accessor(doc: &Context, index: usize) -> Result<Option<Vec<f64>>> {
    let accessor = doc
        .accessors
        .get(index)
        .ok_or_else(|| invalid("glTF accessor index is out of range"))?;
    let Some(view_index) = accessor.get("bufferView").and_then(Value::as_u64) else {
        return Ok(None);
    };
    let view = doc
        .views
        .get(view_index as usize)
        .ok_or_else(|| invalid("glTF bufferView index is out of range"))?;
    if view
        .get("extensions")
        .and_then(|value| value.get("EXT_meshopt_compression"))
        .is_some()
    {
        return Ok(None);
    }
    let buffer_index = view
        .get("buffer")
        .and_then(Value::as_u64)
        .ok_or_else(|| invalid("glTF bufferView lacks a buffer"))? as usize;
    let buffer = doc
        .buffers
        .get(buffer_index)
        .ok_or_else(|| invalid("glTF buffer index is out of range"))?;
    let view_offset = view.get("byteOffset").and_then(Value::as_u64).unwrap_or(0);
    let view_length = view
        .get("byteLength")
        .and_then(Value::as_u64)
        .ok_or_else(|| invalid("glTF bufferView lacks a byteLength"))?;
    let view_end = view_offset
        .checked_add(view_length)
        .filter(|&end| end <= buffer.len() as u64)
        .ok_or_else(|| invalid("glTF bufferView is out of bounds"))?;
    let component_type = accessor
        .get("componentType")
        .and_then(Value::as_u64)
        .ok_or_else(|| invalid("glTF accessor lacks componentType"))? as u32;
    let normalized = accessor
        .get("normalized")
        .and_then(Value::as_bool)
        .unwrap_or(false);
    let components = match accessor.get("type").and_then(Value::as_str).unwrap_or("") {
        "SCALAR" => 1,
        "VEC2" => 2,
        "VEC3" => 3,
        "VEC4" => 4,
        "MAT2" => 4,
        "MAT3" => 9,
        "MAT4" => 16,
        _ => return Err(invalid("glTF accessor has an unknown type")),
    };
    let count = accessor
        .get("count")
        .and_then(Value::as_u64)
        .ok_or_else(|| invalid("glTF accessor lacks count"))?;
    if count > 8_000_000 {
        return Err(invalid("glTF accessor count is out of range"));
    }
    let component_size: u64 = match component_type {
        5120 | 5121 => 1,
        5122 | 5123 => 2,
        5125 | 5126 => 4,
        _ => return Err(invalid("glTF accessor has an unknown componentType")),
    };
    let element_size = component_size * components as u64;
    let stride = view
        .get("byteStride")
        .and_then(Value::as_u64)
        .unwrap_or(element_size);
    if stride < element_size {
        return Err(invalid("glTF bufferView stride is too small"));
    }
    let acc_offset = accessor.get("byteOffset").and_then(Value::as_u64).unwrap_or(0);
    let start = view_offset
        .checked_add(acc_offset)
        .ok_or_else(|| invalid("glTF accessor offset overflow"))?;
    let required = if count == 0 {
        element_size
    } else {
        stride
            .checked_mul(count - 1)
            .and_then(|value| value.checked_add(element_size))
            .ok_or_else(|| invalid("glTF accessor size overflow"))?
    };
    if start
        .checked_add(required)
        .is_none_or(|end| end > view_end)
    {
        return Err(invalid("glTF accessor is out of bounds"));
    }
    let total_components = count
        .checked_mul(components as u64)
        .filter(|&value| value <= 16_000_000)
        .ok_or_else(|| invalid("glTF accessor is too large"))? as usize;
    let mut out = Vec::with_capacity(total_components);
    let base = &buffer[start as usize..];
    for element in 0..count as usize {
        let element_start = element * stride as usize;
        for component in 0..components {
            let offset = element_start + component * component_size as usize;
            let value = read_component(&base[offset..offset + component_size as usize], component_type, normalized);
            out.push(value);
        }
    }
    Ok(Some(out))
}

fn read_component(bytes: &[u8], component_type: u32, normalized: bool) -> f64 {
    match component_type {
        5120 => {
            let value = bytes[0] as i8 as f64;
            if normalized { (value / 127.0).max(-1.0) } else { value }
        }
        5121 => {
            let value = bytes[0] as f64;
            if normalized { value / 255.0 } else { value }
        }
        5122 => {
            let value = i16::from_le_bytes([bytes[0], bytes[1]]) as f64;
            if normalized { (value / 32767.0).max(-1.0) } else { value }
        }
        5123 => {
            let value = u16::from_le_bytes([bytes[0], bytes[1]]) as f64;
            if normalized { value / 65535.0 } else { value }
        }
        5125 => {
            let value = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as f64;
            if normalized { value / 4_294_967_295.0 } else { value }
        }
        _ => {
            let value = f32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as f64;
            if value.is_finite() { value } else { 0.0 }
        }
    }
}

fn node_matrix(node: &Value) -> Mat4 {
    if let Some(values) = node.get("matrix").and_then(Value::as_array) {
        if values.len() == 16 {
            let mut matrix = [[0.0_f32; 4]; 4];
            for column in 0..4 {
                for row in 0..4 {
                    matrix[row][column] = values[column * 4 + row]
                        .as_f64()
                        .unwrap_or(if row == column { 1.0 } else { 0.0 })
                        as f32;
                }
            }
            return matrix;
        }
    }
    let translation = node
        .get("translation")
        .and_then(Value::as_array)
        .filter(|values| values.len() >= 3)
        .map(|values| {
            [
                values[0].as_f64().unwrap_or(0.0) as f32,
                values[1].as_f64().unwrap_or(0.0) as f32,
                values[2].as_f64().unwrap_or(0.0) as f32,
            ]
        })
        .unwrap_or([0.0; 3]);
    let rotation = node
        .get("rotation")
        .and_then(Value::as_array)
        .filter(|values| values.len() >= 4)
        .map(|values| {
            [
                values[0].as_f64().unwrap_or(0.0) as f32,
                values[1].as_f64().unwrap_or(0.0) as f32,
                values[2].as_f64().unwrap_or(0.0) as f32,
                values[3].as_f64().unwrap_or(1.0) as f32,
            ]
        })
        .unwrap_or([0.0, 0.0, 0.0, 1.0]);
    let scale = node
        .get("scale")
        .and_then(Value::as_array)
        .filter(|values| values.len() >= 3)
        .map(|values| {
            [
                values[0].as_f64().unwrap_or(1.0) as f32,
                values[1].as_f64().unwrap_or(1.0) as f32,
                values[2].as_f64().unwrap_or(1.0) as f32,
            ]
        })
        .unwrap_or([1.0; 3]);
    let t = math::translation(translation[0], translation[1], translation[2]);
    let r = math::from_quaternion(rotation);
    let s = math::scaling(scale[0], scale[1], scale[2]);
    math::mul(&t, &math::mul(&r, &s))
}

#[allow(clippy::too_many_arguments)]
fn traverse_node(
    json: &Value,
    doc: &Context,
    nodes: &[Value],
    index: usize,
    parent: &Mat4,
    depth: usize,
    path: &mut Vec<usize>,
    scene: &mut Scene,
) -> Result<()> {
    if depth > 64 || path.contains(&index) {
        return Ok(());
    }
    let Some(node) = nodes.get(index) else {
        return Ok(());
    };
    let world = math::mul(parent, &node_matrix(node));
    if let Some(mesh_index) = node.get("mesh").and_then(Value::as_u64) {
        if let Some(mesh) = json
            .get("meshes")
            .and_then(Value::as_array)
            .and_then(|meshes| meshes.get(mesh_index as usize))
        {
            if let Some(built) = build_mesh(doc, mesh, &world, scene.materials.len())? {
                scene.meshes.push(built);
            }
        }
    }
    path.push(index);
    if let Some(children) = node.get("children").and_then(Value::as_array) {
        for child in children {
            if let Some(child_index) = child.as_u64() {
                traverse_node(
                    json,
                    doc,
                    nodes,
                    child_index as usize,
                    &world,
                    depth + 1,
                    path,
                    scene,
                )?;
            }
        }
    }
    path.pop();
    Ok(())
}

fn build_mesh(
    doc: &Context,
    mesh: &Value,
    world: &Mat4,
    material_count: usize,
) -> Result<Option<Mesh>> {
    let Some(primitives) = mesh.get("primitives").and_then(Value::as_array) else {
        return Ok(None);
    };
    let identity = *world == IDENTITY;
    let mut positions: Vec<Vec3> = Vec::new();
    let mut normals_all: Option<Vec<Vec3>> = Some(Vec::new());
    let mut colors_all: Option<Vec<[f32; 4]>> = Some(Vec::new());
    let mut out_primitives: Vec<Primitive> = Vec::new();

    for primitive in primitives {
        let extensions = primitive.get("extensions");
        if extensions.is_some_and(|value| {
            value.get("KHR_draco_mesh_compression").is_some()
                || value.get("EXT_meshopt_compression").is_some()
        }) {
            continue;
        }
        let Some(attributes) = primitive.get("attributes") else {
            continue;
        };
        let Some(position_accessor) = attributes.get("POSITION").and_then(Value::as_u64) else {
            continue;
        };
        let position_values = match read_accessor(doc, position_accessor as usize)? {
            Some(values) => values,
            None => continue,
        };
        if position_values.len() % 3 != 0 {
            return Err(invalid("glTF POSITION accessor is not VEC3"));
        }
        let vertex_count = position_values.len() / 3;
        if vertex_count == 0 {
            continue;
        }
        if positions.len() + vertex_count > MAX_VERTICES {
            return Err(invalid("glTF has too many vertices"));
        }
        let base = positions.len() as u32;
        for chunk in position_values.chunks_exact(3) {
            positions.push(apply_point(world, [chunk[0] as f32, chunk[1] as f32, chunk[2] as f32], identity));
        }

        let normal_values = match attributes.get("NORMAL").and_then(Value::as_u64) {
            Some(index) => match read_accessor(doc, index as usize)? {
                Some(values) if values.len() == vertex_count * 3 => Some(values),
                _ => None,
            },
            None => None,
        };
        match (&mut normals_all, normal_values) {
            (Some(list), Some(values)) => {
                for chunk in values.chunks_exact(3) {
                    let n = [chunk[0] as f32, chunk[1] as f32, chunk[2] as f32];
                    let transformed = if identity {
                        n
                    } else {
                        math::transform_normal(world, n)
                    };
                    list.push(transformed);
                }
            }
            (Some(_), None) => normals_all = None,
            _ => {}
        }

        let color_values = match attributes.get("COLOR_0").and_then(Value::as_u64) {
            Some(index) => match read_accessor(doc, index as usize)? {
                Some(values) => {
                    let components = if values.len() == vertex_count * 4 {
                        4
                    } else if values.len() == vertex_count * 3 {
                        3
                    } else {
                        0
                    };
                    if components > 0 {
                        let mut colors = Vec::with_capacity(vertex_count);
                        for chunk in values.chunks_exact(components) {
                            colors.push([
                                chunk[0] as f32,
                                chunk[1] as f32,
                                chunk[2] as f32,
                                if components == 4 { chunk[3] as f32 } else { 1.0 },
                            ]);
                        }
                        Some(colors)
                    } else {
                        None
                    }
                }
                None => None,
            },
            None => None,
        };
        match (&mut colors_all, color_values) {
            (Some(list), Some(values)) => list.extend(values),
            (Some(_), None) => colors_all = None,
            _ => {}
        }

        let raw_indices: Vec<u32> = if let Some(index_accessor) =
            primitive.get("indices").and_then(Value::as_u64)
        {
            let values = match read_accessor(doc, index_accessor as usize)? {
                Some(values) => values,
                None => continue,
            };
            if values.len() > 12_000_000 {
                return Err(invalid("glTF index accessor is too large"));
            }
            values
                .into_iter()
                .map(|value| {
                    if value >= 0.0 && value <= u32::MAX as f64 {
                        value as u32
                    } else {
                        u32::MAX
                    }
                })
                .collect()
        } else {
            (0..vertex_count as u32).collect()
        };
        for &index in &raw_indices {
            if index >= vertex_count as u32 {
                return Err(invalid("glTF index is out of bounds"));
            }
        }
        let mode = primitive.get("mode").and_then(Value::as_u64).unwrap_or(4);
        let mut indices: Vec<u32> = Vec::new();
        match mode {
            4 => {
                for chunk in raw_indices.chunks_exact(3) {
                    indices.extend_from_slice(&[base + chunk[0], base + chunk[1], base + chunk[2]]);
                }
            }
            5 => {
                for i in 0..raw_indices.len().saturating_sub(2) {
                    let (a, b, c) = if i % 2 == 0 {
                        (raw_indices[i], raw_indices[i + 1], raw_indices[i + 2])
                    } else {
                        (raw_indices[i + 1], raw_indices[i], raw_indices[i + 2])
                    };
                    indices.extend_from_slice(&[base + a, base + b, base + c]);
                }
            }
            6 => {
                for i in 1..raw_indices.len().saturating_sub(1) {
                    indices.extend_from_slice(&[
                        base + raw_indices[0],
                        base + raw_indices[i],
                        base + raw_indices[i + 1],
                    ]);
                }
            }
            _ => continue,
        }
        if indices.is_empty() {
            continue;
        }
        if indices.len() / 3 > MAX_TRIANGLES {
            return Err(invalid("glTF has too many triangles"));
        }
        let material = primitive
            .get("material")
            .and_then(Value::as_u64)
            .map(|value| value as usize)
            .filter(|&value| value < material_count);
        out_primitives.push(Primitive { indices, material });
    }

    if positions.is_empty() || out_primitives.is_empty() {
        return Ok(None);
    }
    let mut result = Mesh::new(positions);
    if let Some(normals) = normals_all {
        if normals.len() == result.positions.len() {
            result.normals = Some(normals);
        }
    }
    if let Some(colors) = colors_all {
        if colors.len() == result.positions.len() {
            result.colors = Some(colors);
        }
    }
    result.primitives = out_primitives;
    Ok(Some(result))
}

fn apply_point(matrix: &Mat4, point: Vec3, identity: bool) -> Vec3 {
    if identity {
        point
    } else {
        math::transform_point(matrix, point)
    }
}

fn decode_base64(input: &str) -> Option<Vec<u8>> {
    let mut output = Vec::with_capacity(input.len() * 3 / 4);
    let mut buffer = 0_u64;
    let mut bits = 0_u32;
    for byte in input.bytes() {
        let value = match byte {
            b'A'..=b'Z' => byte - b'A',
            b'a'..=b'z' => byte - b'a' + 26,
            b'0'..=b'9' => byte - b'0' + 52,
            b'+' | b'-' => 62,
            b'/' | b'_' => 63,
            b'=' => break,
            b' ' | b'\n' | b'\r' | b'\t' => continue,
            _ => return None,
        };
        buffer = (buffer << 6) | value as u64;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            output.push((buffer >> bits) as u8);
            buffer &= (1_u64 << bits) - 1;
        }
    }
    Some(output)
}

fn percent_decode(input: &str) -> String {
    let bytes = input.as_bytes();
    let mut output = Vec::with_capacity(bytes.len());
    let mut index = 0;
    while index < bytes.len() {
        if bytes[index] == b'%' && index + 2 < bytes.len() {
            let hex = std::str::from_utf8(&bytes[index + 1..index + 3]).ok();
            if let Some(value) = hex.and_then(|text| u8::from_str_radix(text, 16).ok()) {
                output.push(value);
                index += 3;
                continue;
            }
        }
        output.push(bytes[index]);
        index += 1;
    }
    String::from_utf8(output).unwrap_or_else(|_| input.to_string())
}
