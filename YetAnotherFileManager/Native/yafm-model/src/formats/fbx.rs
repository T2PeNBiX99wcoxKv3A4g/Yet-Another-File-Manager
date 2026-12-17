//! Autodesk FBX: binary node records and ASCII node trees, mesh geometry, materials,
//! model transforms/hierarchy and connections.

use std::collections::HashMap;
use std::io::Read;

use flate2::read::ZlibDecoder;

use crate::formats::{invalid, triangulate_polygon};
use crate::math::{self, Mat4, Vec3, IDENTITY};
use crate::{Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

const MAGIC: &[u8; 23] = b"Kaydara FBX Binary  \x00\x1a\x00";
const MAX_ARRAY_ELEMENTS: u64 = 64_000_000;
const MAX_ARRAY_BYTES: usize = 256 * 1024 * 1024;

#[derive(Debug, Clone)]
enum FbxProp {
    Int(i64),
    Float(f64),
    Str(String),
    Ints(Vec<i64>),
    Floats(Vec<f64>),
    Raw,
}

#[derive(Debug, Clone)]
struct FbxNode {
    name: String,
    props: Vec<FbxProp>,
    children: Vec<FbxNode>,
}

impl FbxNode {
    fn child(&self, name: &str) -> Option<&FbxNode> {
        self.children.iter().find(|child| child.name == name)
    }

    fn children_named<'a>(&'a self, name: &'a str) -> impl Iterator<Item = &'a FbxNode> + 'a {
        self.children.iter().filter(move |child| child.name == name)
    }

    fn prop_str(&self, index: usize) -> Option<&str> {
        match self.props.get(index)? {
            FbxProp::Str(value) => Some(value),
            _ => None,
        }
    }

    fn prop_i64(&self, index: usize) -> Option<i64> {
        match self.props.get(index)? {
            FbxProp::Int(value) => Some(*value),
            FbxProp::Float(value) => Some(*value as i64),
            FbxProp::Str(value) => value.trim().parse().ok(),
            _ => None,
        }
    }

    fn text(&self) -> Option<String> {
        self.props.iter().find_map(|prop| match prop {
            FbxProp::Str(value) => Some(value.clone()),
            _ => None,
        })
    }

    fn numeric_values(&self) -> Vec<f64> {
        let mut values = Vec::new();
        for prop in &self.props {
            match prop {
                FbxProp::Int(value) => values.push(*value as f64),
                FbxProp::Float(value) => values.push(*value),
                FbxProp::Floats(items) => values.extend_from_slice(items),
                FbxProp::Ints(items) => values.extend(items.iter().map(|&value| value as f64)),
                _ => {}
            }
        }
        if values.is_empty() {
            if let Some(array) = self.child("a") {
                for prop in &array.props {
                    match prop {
                        FbxProp::Int(value) => values.push(*value as f64),
                        FbxProp::Float(value) => values.push(*value),
                        FbxProp::Floats(items) => values.extend_from_slice(items),
                        FbxProp::Ints(items) => {
                            values.extend(items.iter().map(|&value| value as f64))
                        }
                        _ => {}
                    }
                }
            }
        }
        values
    }

    fn int_values(&self) -> Vec<i64> {
        self.numeric_values()
            .into_iter()
            .map(|value| value as i64)
            .collect()
    }
}

pub fn parse(data: &[u8]) -> Result<Scene> {
    if data.starts_with(MAGIC) {
        if data.len() < 27 {
            return Err(invalid("FBX binary header is truncated"));
        }
        let version = u32::from_le_bytes([data[23], data[24], data[25], data[26]]);
        // FBX switched to 64-bit node headers in 7500. Some hand-written 7.4 files use
        // 64-bit headers as well, so fall back to the other layout when parsing fails.
        let preferred = version >= 7500;
        let binary = |wide: bool| -> Result<Scene> {
            let roots = parse_binary(data, wide)?;
            if roots.is_empty() {
                return Err(invalid("FBX contains no nodes"));
            }
            let root = FbxNode {
                name: String::new(),
                props: Vec::new(),
                children: roots,
            };
            extract(&root)
        };
        return match binary(preferred) {
            Ok(scene) => Ok(scene),
            Err(first) => binary(!preferred).map_err(|_| first),
        };
    }
    let roots = parse_ascii(data)?;
    if roots.is_empty() {
        return Err(invalid("FBX contains no nodes"));
    }
    let root = FbxNode {
        name: String::new(),
        props: Vec::new(),
        children: roots,
    };
    extract(&root)
}

fn parse_binary(data: &[u8], wide: bool) -> Result<Vec<FbxNode>> {
    let mut position = 27_usize;
    let mut roots = Vec::new();
    let mut node_count = 0_usize;
    while position < data.len() {
        let Some((node, next)) = parse_binary_node(data, position, wide, 0, &mut node_count)? else {
            break;
        };
        roots.push(node);
        if next <= position {
            break;
        }
        position = next;
        if node_count > 2_000_000 {
            return Err(invalid("FBX has too many nodes"));
        }
    }
    Ok(roots)
}

fn parse_binary_node(
    data: &[u8],
    start: usize,
    wide: bool,
    depth: usize,
    node_count: &mut usize,
) -> Result<Option<(FbxNode, usize)>> {
    if depth > 64 {
        return Err(invalid("FBX node nesting is too deep"));
    }
    let header_size = if wide { 25 } else { 13 };
    if start + header_size > data.len() {
        return Ok(None);
    }
    let read_u64 = |offset: usize| -> Result<u64> {
        if wide {
            data.get(offset..offset + 8)
                .map(|bytes| {
                    u64::from_le_bytes([
                        bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6],
                        bytes[7],
                    ])
                })
                .ok_or_else(|| invalid("FBX node is truncated"))
        } else {
            data.get(offset..offset + 4)
                .map(|bytes| u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as u64)
                .ok_or_else(|| invalid("FBX node is truncated"))
        }
    };
    let field = if wide { 8 } else { 4 };
    let end_offset = read_u64(start)? as usize;
    if end_offset == 0 {
        return Ok(None);
    }
    let num_props = read_u64(start + field)?;
    let prop_length = read_u64(start + field * 2)? as usize;
    let name_length = data[start + field * 3] as usize;
    let name_start = start + field * 3 + 1;
    let name_end = name_start
        .checked_add(name_length)
        .filter(|&end| end <= data.len())
        .ok_or_else(|| invalid("FBX node name is truncated"))?;
    let name = String::from_utf8_lossy(&data[name_start..name_end]).to_string();
    let mut cursor = name_end;
    let prop_end = cursor
        .checked_add(prop_length)
        .filter(|&end| end <= end_offset && end <= data.len())
        .ok_or_else(|| invalid("FBX property block is truncated"))?;
    if end_offset > data.len() || end_offset < prop_end {
        return Err(invalid("FBX node is malformed"));
    }
    if num_props > 10_000_000 {
        return Err(invalid("FBX node has too many properties"));
    }
    let mut props = Vec::with_capacity(num_props as usize);
    for _ in 0..num_props {
        let Some(&kind) = data.get(cursor) else {
            return Err(invalid("FBX property is truncated"));
        };
        cursor += 1;
        let prop = match kind {
            b'Y' => {
                let bytes = take(data, &mut cursor, 2)?;
                FbxProp::Int(i16::from_le_bytes([bytes[0], bytes[1]]) as i64)
            }
            b'Z' => {
                let bytes = take(data, &mut cursor, 1)?;
                FbxProp::Int(bytes[0] as i8 as i64)
            }
            b'B' => {
                let bytes = take(data, &mut cursor, 1)?;
                FbxProp::Int((bytes[0] != 0) as i64)
            }
            b'C' => {
                let bytes = take(data, &mut cursor, 1)?;
                FbxProp::Int((bytes[0] != 0) as i64)
            }
            b'I' => {
                let bytes = take(data, &mut cursor, 4)?;
                FbxProp::Int(i32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as i64)
            }
            b'F' => {
                let bytes = take(data, &mut cursor, 4)?;
                FbxProp::Float(
                    f32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as f64,
                )
            }
            b'D' => {
                let bytes = take(data, &mut cursor, 8)?;
                FbxProp::Float(f64::from_le_bytes([
                    bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7],
                ]))
            }
            b'L' => {
                let bytes = take(data, &mut cursor, 8)?;
                FbxProp::Int(i64::from_le_bytes([
                    bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7],
                ]))
            }
            b'S' => {
                let bytes = take(data, &mut cursor, 4)?;
                let length = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as usize;
                let text = take(data, &mut cursor, length)?;
                FbxProp::Str(String::from_utf8_lossy(text).to_string())
            }
            b'R' => {
                let bytes = take(data, &mut cursor, 4)?;
                let length = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as usize;
                take(data, &mut cursor, length)?;
                FbxProp::Raw
            }
            b'f' | b'd' | b'i' | b'l' | b'b' | b'c' => {
                let bytes = take(data, &mut cursor, 4)?;
                let length = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as u64;
                let bytes = take(data, &mut cursor, 4)?;
                let encoding = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]);
                let bytes = take(data, &mut cursor, 4)?;
                let compressed_length =
                    u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) as usize;
                let element_size = match kind {
                    b'f' | b'i' => 4,
                    b'b' | b'c' => 1,
                    b'd' | b'l' => 8,
                    _ => unreachable!(),
                };
                if length > MAX_ARRAY_ELEMENTS {
                    return Err(invalid("FBX array is too large"));
                }
                let raw_length = (length as usize)
                    .checked_mul(element_size)
                    .filter(|&size| size <= MAX_ARRAY_BYTES)
                    .ok_or_else(|| invalid("FBX array is too large"))?;
                let raw = if encoding == 1 {
                    let compressed = take(data, &mut cursor, compressed_length)?;
                    let mut decoder = ZlibDecoder::new(compressed).take(raw_length as u64 + 1);
                    let mut output = Vec::with_capacity(raw_length.min(16 * 1024 * 1024));
                    decoder
                        .read_to_end(&mut output)
                        .map_err(|error| invalid(&error.to_string()))?;
                    if output.len() < raw_length {
                        return Err(invalid("FBX compressed array is truncated"));
                    }
                    output.truncate(raw_length);
                    output
                } else if encoding == 0 || compressed_length == raw_length {
                    take(data, &mut cursor, raw_length)?.to_vec()
                } else {
                    return Err(invalid("FBX array has an unknown encoding"));
                };
                match kind {
                    b'f' => {
                        let mut values = Vec::with_capacity(length as usize);
                        for chunk in raw.chunks_exact(4) {
                            values.push(f32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]) as f64);
                        }
                        FbxProp::Floats(values)
                    }
                    b'd' => {
                        let mut values = Vec::with_capacity(length as usize);
                        for chunk in raw.chunks_exact(8) {
                            values.push(f64::from_le_bytes([
                                chunk[0], chunk[1], chunk[2], chunk[3], chunk[4], chunk[5],
                                chunk[6], chunk[7],
                            ]));
                        }
                        FbxProp::Floats(values)
                    }
                    b'i' => {
                        let mut values = Vec::with_capacity(length as usize);
                        for chunk in raw.chunks_exact(4) {
                            values.push(i32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]) as i64);
                        }
                        FbxProp::Ints(values)
                    }
                    b'b' => {
                        let mut values = Vec::with_capacity(length as usize);
                        for chunk in raw.chunks_exact(1) {
                            values.push((chunk[0] != 0) as i64);
                        }
                        FbxProp::Ints(values)
                    }
                    b'c' => {
                        let mut values = Vec::with_capacity(length as usize);
                        for chunk in raw.chunks_exact(1) {
                            values.push(chunk[0] as i64);
                        }
                        FbxProp::Ints(values)
                    }
                    _ => {
                        let mut values = Vec::with_capacity(length as usize);
                        for chunk in raw.chunks_exact(8) {
                            values.push(i64::from_le_bytes([
                                chunk[0], chunk[1], chunk[2], chunk[3], chunk[4], chunk[5],
                                chunk[6], chunk[7],
                            ]));
                        }
                        FbxProp::Ints(values)
                    }
                }
            }
            _ => return Err(invalid("FBX property has an unknown type")),
        };
        if cursor > prop_end {
            return Err(invalid("FBX property block overflow"));
        }
        props.push(prop);
    }
    cursor = prop_end;
    *node_count += 1;
    let mut children = Vec::new();
    while cursor < end_offset {
        let Some((child, next)) = parse_binary_node(data, cursor, wide, depth + 1, node_count)? else {
            break;
        };
        children.push(child);
        cursor = next;
    }
    Ok(Some((
        FbxNode {
            name,
            props,
            children,
        },
        end_offset,
    )))
}

fn take<'a>(data: &'a [u8], cursor: &mut usize, length: usize) -> Result<&'a [u8]> {
    let end = cursor
        .checked_add(length)
        .filter(|&end| end <= data.len())
        .ok_or_else(|| invalid("FBX data is truncated"))?;
    let slice = &data[*cursor..end];
    *cursor = end;
    Ok(slice)
}

#[derive(Debug)]
enum AsciiToken {
    Str(String),
    Number(String),
}

fn parse_ascii_values(text: &str) -> Vec<FbxProp> {
    let chars: Vec<char> = text.chars().collect();
    let mut index = 0_usize;
    let mut tokens = Vec::new();
    while index < chars.len() {
        let c = chars[index];
        if c.is_whitespace() || c == ',' {
            index += 1;
            continue;
        }
        if c == '{' || c == '}' {
            index += 1;
            continue;
        }
        if c == '"' {
            index += 1;
            let mut value = String::new();
            while index < chars.len() {
                let ch = chars[index];
                if ch == '"' {
                    index += 1;
                    break;
                }
                value.push(ch);
                index += 1;
            }
            tokens.push(AsciiToken::Str(value));
        } else {
            let start = index;
            while index < chars.len()
                && !chars[index].is_whitespace()
                && chars[index] != ','
                && chars[index] != '{'
                && chars[index] != '}'
            {
                index += 1;
            }
            let value: String = chars[start..index].iter().collect();
            if !value.is_empty() {
                tokens.push(AsciiToken::Number(value));
            }
        }
    }
    tokens
        .into_iter()
        .filter_map(|token| match token {
            AsciiToken::Str(value) => Some(FbxProp::Str(value)),
            AsciiToken::Number(value) => {
                if value.starts_with('*') {
                    return None;
                }
                if let Ok(parsed) = value.parse::<i64>() {
                    Some(FbxProp::Int(parsed))
                } else if let Ok(parsed) = value.parse::<f64>() {
                    Some(FbxProp::Float(parsed))
                } else {
                    Some(FbxProp::Str(value))
                }
            }
        })
        .collect()
}

fn find_brace(text: &str) -> Option<usize> {
    let mut in_quotes = false;
    for (index, ch) in text.char_indices() {
        match ch {
            '"' => in_quotes = !in_quotes,
            '{' if !in_quotes => return Some(index),
            _ => {}
        }
    }
    None
}

fn find_colon(text: &str) -> Option<usize> {
    let mut in_quotes = false;
    for (index, ch) in text.char_indices() {
        match ch {
            '"' => in_quotes = !in_quotes,
            ':' if !in_quotes => return Some(index),
            _ => {}
        }
    }
    None
}

fn parse_ascii(data: &[u8]) -> Result<Vec<FbxNode>> {
    let text = String::from_utf8_lossy(data);
    let mut roots: Vec<FbxNode> = Vec::new();
    let mut stack: Vec<FbxNode> = Vec::new();
    let mut line_count = 0_usize;
    for raw_line in text.lines() {
        line_count += 1;
        if line_count > 5_000_000 {
            return Err(invalid("FBX ASCII file has too many lines"));
        }
        let mut line = String::new();
        let mut in_quotes = false;
        for ch in raw_line.chars() {
            match ch {
                '"' => {
                    in_quotes = !in_quotes;
                    line.push(ch);
                }
                ';' if !in_quotes => break,
                _ => line.push(ch),
            }
        }
        let mut trimmed = line.trim();
        // Closing braces may share a line with nothing else.
        while trimmed.starts_with('}') {
            trimmed = trimmed[1..].trim_start();
            if let Some(node) = stack.pop() {
                if let Some(parent) = stack.last_mut() {
                    parent.children.push(node);
                } else {
                    roots.push(node);
                }
            }
        }
        if trimmed.is_empty() {
            continue;
        }
        if let Some(brace) = find_brace(trimmed) {
            let header = trimmed[..brace].trim();
            let Some(colon) = find_colon(header) else {
                continue;
            };
            let name = header[..colon].trim().to_string();
            let props = parse_ascii_values(&header[colon + 1..]);
            if name.is_empty() {
                continue;
            }
            stack.push(FbxNode {
                name,
                props,
                children: Vec::new(),
            });
            continue;
        }
        if let Some(colon) = find_colon(trimmed) {
            let name = trimmed[..colon].trim().to_string();
            if name.is_empty() {
                continue;
            }
            let props = parse_ascii_values(&trimmed[colon + 1..]);
            let node = FbxNode {
                name,
                props,
                children: Vec::new(),
            };
            if let Some(parent) = stack.last_mut() {
                parent.children.push(node);
            } else {
                roots.push(node);
            }
        } else if let Some(parent) = stack.last_mut() {
            // Wrapped array values continue the previous child.
            let values = parse_ascii_values(trimmed);
            if let Some(last) = parent.children.last_mut() {
                last.props.extend(values);
            }
        }
    }
    while let Some(node) = stack.pop() {
        if let Some(parent) = stack.last_mut() {
            parent.children.push(node);
        } else {
            roots.push(node);
        }
    }
    Ok(roots)
}

struct GeometryDef {
    positions: Vec<Vec3>,
    triangles: Vec<[u32; 3]>,
    materials: Vec<Option<usize>>,
}

struct ModelDef {
    id: i64,
    translation: Vec3,
    rotation: Vec3,
    scale: Vec3,
    rotation_order: i32,
    parent: Option<i64>,
    geometries: Vec<i64>,
    materials: Vec<i64>,
}

fn extract(root: &FbxNode) -> Result<Scene> {
    let objects = root
        .child("Objects")
        .ok_or_else(|| invalid("FBX has no Objects node"))?;
    let mut geometries: HashMap<i64, GeometryDef> = HashMap::new();
    let mut geometry_order: Vec<i64> = Vec::new();
    let mut materials: HashMap<i64, [f32; 4]> = HashMap::new();
    let mut material_order: Vec<i64> = Vec::new();
    let mut models: Vec<ModelDef> = Vec::new();
    let mut model_index: HashMap<i64, usize> = HashMap::new();
    let mut animations = 0_u32;

    for object in &objects.children {
        match object.name.as_str() {
            "Geometry" => {
                let Some(id) = object.prop_i64(0) else {
                    continue;
                };
                if let Some(geometry) = parse_geometry(object)? {
                    if geometries.insert(id, geometry).is_none() {
                        geometry_order.push(id);
                    }
                }
            }
            "Material" => {
                let Some(id) = object.prop_i64(0) else {
                    continue;
                };
                let color = parse_properties(object)
                    .into_iter()
                    .find_map(|(name, values)| {
                        if name == "DiffuseColor" || name == "Diffuse" {
                            if values.len() >= 3 {
                                return Some([
                                    values[0] as f32,
                                    values[1] as f32,
                                    values[2] as f32,
                                    1.0,
                                ]);
                            }
                        }
                        None
                    })
                    .unwrap_or([0.8, 0.8, 0.8, 1.0]);
                if materials.insert(id, color).is_none() {
                    material_order.push(id);
                }
            }
            "Model" => {
                let Some(id) = object.prop_i64(0) else {
                    continue;
                };
                let mut translation = [0.0_f32; 3];
                let mut rotation = [0.0_f32; 3];
                let mut scale = [1.0_f32; 3];
                let mut rotation_order = 0_i32;
                for (name, values) in parse_properties(object) {
                    match name.as_str() {
                        "Lcl Translation" if values.len() >= 3 => {
                            translation = [values[0] as f32, values[1] as f32, values[2] as f32];
                        }
                        "Lcl Rotation" if values.len() >= 3 => {
                            rotation = [values[0] as f32, values[1] as f32, values[2] as f32];
                        }
                        "Lcl Scaling" if values.len() >= 3 => {
                            scale = [values[0] as f32, values[1] as f32, values[2] as f32];
                        }
                        "RotationOrder" if !values.is_empty() => {
                            rotation_order = values[0] as i32;
                        }
                        _ => {}
                    }
                }
                model_index.insert(id, models.len());
                models.push(ModelDef {
                    id,
                    translation,
                    rotation,
                    scale,
                    rotation_order,
                    parent: None,
                    geometries: Vec::new(),
                    materials: Vec::new(),
                });
            }
            "AnimationStack" => animations = animations.saturating_add(1),
            _ => {}
        }
    }

    if let Some(connections) = root.child("Connections") {
        for connection in connections.children_named("C") {
            let Some(source) = connection.prop_i64(1) else {
                continue;
            };
            let Some(target) = connection.prop_i64(2) else {
                continue;
            };
            if let Some(&model_slot) = model_index.get(&target) {
                if geometries.contains_key(&source) {
                    models[model_slot].geometries.push(source);
                } else if materials.contains_key(&source) {
                    models[model_slot].materials.push(source);
                }
            }
            if let Some(&source_slot) = model_index.get(&source) {
                if let Some(&target_slot) = model_index.get(&target) {
                    if source_slot != target_slot {
                        models[source_slot].parent = Some(target);
                    }
                }
            }
        }
    }

    let mut palette: Vec<[f32; 4]> = Vec::new();
    let mut palette_index: HashMap<i64, usize> = HashMap::new();
    for id in material_order {
        if let Some(&color) = materials.get(&id) {
            let index = palette.len();
            palette.push(color);
            palette_index.insert(id, index);
        }
    }

    let mut world_memo: HashMap<i64, Mat4> = HashMap::new();
    let mut scene = Scene::new("fbx");
    scene.materials = palette;
    scene.animations = animations;

    let parents: HashMap<i64, Option<i64>> = models
        .iter()
        .map(|model| (model.id, model.parent))
        .collect();
    let local_matrices: HashMap<i64, Mat4> = models
        .iter()
        .map(|model| {
            // FBX applies Euler axes in the listed order (X first for XYZ), while
            // from_trs_order multiplies them in sequence, so hand it the reversed order.
            let reversed = match model.rotation_order {
                1 => 2,
                2 => 1,
                3 => 4,
                4 => 3,
                5 => 0,
                _ => 5,
            };
            (
                model.id,
                math::from_trs_order(
                    model.translation,
                    model.rotation,
                    model.scale,
                    reversed,
                ),
            )
        })
        .collect();

    for model in &models {
        if model.geometries.is_empty() {
            continue;
        }
        let world = model_world(
            model.id,
            &parents,
            &local_matrices,
            &mut world_memo,
            &mut Vec::new(),
        );
        let model_materials: Vec<usize> = model
            .materials
            .iter()
            .filter_map(|id| palette_index.get(id).copied())
            .collect();
        for geometry_id in &model.geometries {
            let Some(geometry) = geometries.get(geometry_id) else {
                continue;
            };
            if geometry.positions.is_empty() || geometry.triangles.is_empty() {
                continue;
            }
            let identity = world == IDENTITY;
            let mut positions = Vec::with_capacity(geometry.positions.len());
            for position in &geometry.positions {
                positions.push(if identity {
                    *position
                } else {
                    math::transform_point(&world, *position)
                });
            }
            let mut groups: Vec<(Option<usize>, Vec<u32>)> = Vec::new();
            let mut lookup: HashMap<Option<usize>, usize> = HashMap::new();
            for (face, triangle) in geometry.triangles.iter().enumerate() {
                let material = geometry
                    .materials
                    .get(face)
                    .copied()
                    .flatten()
                    .and_then(|slot| model_materials.get(slot).copied());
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
                    return Err(invalid("FBX has too many triangles"));
                }
                indices.extend_from_slice(triangle);
            }
            let mut mesh = Mesh::new(positions);
            mesh.primitives = groups
                .into_iter()
                .filter(|(_, indices)| !indices.is_empty())
                .map(|(material, indices)| Primitive { material, indices })
                .collect();
            if !mesh.primitives.is_empty() {
                scene.meshes.push(mesh);
            }
        }
    }

    if scene.meshes.is_empty() {
        for id in geometry_order {
            let Some(geometry) = geometries.get(&id) else {
                continue;
            };
            if geometry.positions.is_empty() || geometry.triangles.is_empty() {
                continue;
            }
            let mut groups: Vec<(Option<usize>, Vec<u32>)> = Vec::new();
            let mut lookup: HashMap<Option<usize>, usize> = HashMap::new();
            for (face, triangle) in geometry.triangles.iter().enumerate() {
                let material = geometry
                    .materials
                    .get(face)
                    .copied()
                    .flatten()
                    .filter(|&slot| slot < scene.materials.len());
                let slot = if let Some(&slot) = lookup.get(&material) {
                    slot
                } else {
                    let slot = groups.len();
                    groups.push((material, Vec::new()));
                    lookup.insert(material, slot);
                    slot
                };
                groups[slot].1.extend_from_slice(triangle);
            }
            let mut mesh = Mesh::new(geometry.positions.clone());
            mesh.primitives = groups
                .into_iter()
                .filter(|(_, indices)| !indices.is_empty())
                .map(|(material, indices)| Primitive { material, indices })
                .collect();
            if !mesh.primitives.is_empty() {
                scene.meshes.push(mesh);
            }
        }
    }

    Ok(scene)
}

fn parse_properties(object: &FbxNode) -> Vec<(String, Vec<f64>)> {
    let mut result = Vec::new();
    let Some(properties) = object.child("Properties70") else {
        return result;
    };
    for property in properties.children_named("P") {
        let Some(name) = property.prop_str(0) else {
            continue;
        };
        let mut values = Vec::new();
        for prop in property.props.iter().skip(4) {
            match prop {
                FbxProp::Int(value) => values.push(*value as f64),
                FbxProp::Float(value) => values.push(*value),
                FbxProp::Floats(items) => values.extend_from_slice(items),
                FbxProp::Ints(items) => values.extend(items.iter().map(|&value| value as f64)),
                _ => {}
            }
        }
        result.push((name.to_string(), values));
    }
    result
}

fn parse_geometry(object: &FbxNode) -> Result<Option<GeometryDef>> {
    let Some(vertices_node) = object.child("Vertices") else {
        return Ok(None);
    };
    let raw_vertices = vertices_node.numeric_values();
    if raw_vertices.len() < 3 {
        return Ok(None);
    }
    if raw_vertices.len() / 3 > MAX_VERTICES {
        return Err(invalid("FBX has too many vertices"));
    }
    let positions: Vec<Vec3> = raw_vertices
        .chunks_exact(3)
        .map(|chunk| [chunk[0] as f32, chunk[1] as f32, chunk[2] as f32])
        .collect();
    let Some(index_node) = object.child("PolygonVertexIndex") else {
        return Ok(None);
    };
    let polygon_indices = index_node.int_values();
    let material_values: Option<Vec<i64>> = object
        .child("LayerElementMaterial")
        .and_then(|layer| {
            let values = layer.child("Materials")?.int_values();
            if values.is_empty() { None } else { Some(values) }
        });
    let material_mapping = object
        .child("LayerElementMaterial")
        .and_then(|layer| layer.child("MappingInformationType"))
        .and_then(|node| node.text())
        .unwrap_or_default();
    let has_material_layer = object.child("LayerElementMaterial").is_some();

    let mut triangles: Vec<[u32; 3]> = Vec::new();
    let mut materials: Vec<Option<usize>> = Vec::new();
    let mut polygon: Vec<u32> = Vec::new();
    let mut valid_polygon = true;
    let mut polygon_number = 0_usize;
    let mut corner_start = 0_usize;
    let mut corner = 0_usize;
    for value in polygon_indices {
        let closed = value < 0;
        let raw_index = if closed { !value } else { value };
        if raw_index < 0 || (raw_index as usize) >= positions.len() {
            valid_polygon = false;
        } else if valid_polygon {
            polygon.push(raw_index as u32);
        }
        corner += 1;
        if closed {
            if valid_polygon && polygon.len() >= 3 && positions.len() > 0 {
                if triangles.len() + polygon.len() - 2 > MAX_TRIANGLES {
                    return Err(invalid("FBX has too many triangles"));
                }
                let material = if has_material_layer {
                    match material_mapping.as_str() {
                        "ByPolygon" => material_values
                            .as_ref()
                            .and_then(|values| values.get(polygon_number).copied())
                            .and_then(|value| usize::try_from(value).ok()),
                        "ByPolygonVertex" => material_values
                            .as_ref()
                            .and_then(|values| values.get(corner_start).copied())
                            .and_then(|value| usize::try_from(value).ok()),
                        "AllSame" => Some(0),
                        _ => None,
                    }
                } else {
                    None
                };
                let mut local = Vec::with_capacity((polygon.len() - 2) * 3);
                triangulate_polygon(&polygon, &mut local);
                for triangle in local.chunks_exact(3) {
                    triangles.push([triangle[0], triangle[1], triangle[2]]);
                    materials.push(material);
                }
            }
            polygon.clear();
            valid_polygon = true;
            polygon_number += 1;
            corner_start = corner;
        }
    }
    Ok(Some(GeometryDef {
        positions,
        triangles,
        materials,
    }))
}

fn model_world(
    id: i64,
    parents: &HashMap<i64, Option<i64>>,
    locals: &HashMap<i64, Mat4>,
    memo: &mut HashMap<i64, Mat4>,
    visiting: &mut Vec<i64>,
) -> Mat4 {
    if let Some(&matrix) = memo.get(&id) {
        return matrix;
    }
    if visiting.contains(&id) {
        return IDENTITY;
    }
    let local = locals.get(&id).copied().unwrap_or(IDENTITY);
    let matrix = match parents.get(&id).copied().flatten() {
        Some(parent) => {
            visiting.push(id);
            let parent_world = model_world(parent, parents, locals, memo, visiting);
            visiting.pop();
            math::mul(&parent_world, &local)
        }
        None => local,
    };
    memo.insert(id, matrix);
    matrix
}
