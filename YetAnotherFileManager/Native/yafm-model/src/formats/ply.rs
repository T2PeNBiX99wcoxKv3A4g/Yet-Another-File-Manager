//! Polygon File Format (PLY): ASCII and binary little/big endian.

use crate::formats::{invalid, triangulate_polygon};
use crate::{Mesh, Primitive, Result, Scene, MAX_TRIANGLES, MAX_VERTICES};

#[derive(Clone, Copy, PartialEq)]
enum Scalar {
    I8,
    U8,
    I16,
    U16,
    I32,
    U32,
    F32,
    F64,
}

impl Scalar {
    fn parse(name: &str) -> Option<Self> {
        Some(match name {
            "char" | "int8" => Self::I8,
            "uchar" | "uint8" => Self::U8,
            "short" | "int16" => Self::I16,
            "ushort" | "uint16" => Self::U16,
            "int" | "int32" => Self::I32,
            "uint" | "uint32" => Self::U32,
            "float" | "float32" => Self::F32,
            "double" | "float64" => Self::F64,
            _ => return None,
        })
    }

    fn is_integer(self) -> bool {
        !matches!(self, Self::F32 | Self::F64)
    }

    fn max_value(self) -> f64 {
        match self {
            Self::I8 => 127.0,
            Self::U8 => 255.0,
            Self::I16 => 32767.0,
            Self::U16 => 65535.0,
            Self::I32 => i32::MAX as f64,
            Self::U32 => u32::MAX as f64,
            Self::F32 | Self::F64 => 1.0,
        }
    }
}

enum PropKind {
    Scalar(Scalar),
    List { count: Scalar, item: Scalar },
}

struct Property {
    name: String,
    kind: PropKind,
}

struct Element {
    name: String,
    count: usize,
    props: Vec<Property>,
}

enum Reader<'a> {
    Ascii { tokens: Vec<&'a str>, index: usize },
    Binary { data: &'a [u8], pos: usize, little: bool },
}

impl<'a> Reader<'a> {
    fn scalar(&mut self, kind: Scalar) -> Option<f64> {
        match self {
            Self::Ascii { tokens, index } => {
                let token = *tokens.get(*index)?;
                *index += 1;
                token.parse::<f64>().ok()
            }
            Self::Binary { data, pos, little } => {
                let size = match kind {
                    Scalar::I8 | Scalar::U8 => 1,
                    Scalar::I16 | Scalar::U16 => 2,
                    Scalar::I32 | Scalar::U32 | Scalar::F32 => 4,
                    Scalar::F64 => 8,
                };
                let slice = data.get(*pos..*pos + size)?;
                *pos += size;
                let little = *little;
                let pair = || [slice[0], slice[1]];
                let quad = || [slice[0], slice[1], slice[2], slice[3]];
                let octet = || {
                    let mut bytes = [0_u8; 8];
                    bytes.copy_from_slice(slice);
                    bytes
                };
                Some(match kind {
                    Scalar::I8 => slice[0] as i8 as f64,
                    Scalar::U8 => slice[0] as f64,
                    Scalar::I16 => {
                        let value = if little { i16::from_le_bytes(pair()) } else { i16::from_be_bytes(pair()) };
                        value as f64
                    }
                    Scalar::U16 => {
                        let value = if little { u16::from_le_bytes(pair()) } else { u16::from_be_bytes(pair()) };
                        value as f64
                    }
                    Scalar::I32 => {
                        let value = if little { i32::from_le_bytes(quad()) } else { i32::from_be_bytes(quad()) };
                        value as f64
                    }
                    Scalar::U32 => {
                        let value = if little { u32::from_le_bytes(quad()) } else { u32::from_be_bytes(quad()) };
                        value as f64
                    }
                    Scalar::F32 => {
                        let value = if little { f32::from_le_bytes(quad()) } else { f32::from_be_bytes(quad()) };
                        value as f64
                    }
                    Scalar::F64 => {
                        if little { f64::from_le_bytes(octet()) } else { f64::from_be_bytes(octet()) }
                    }
                })
            }
        }
    }

    fn integer(&mut self, kind: Scalar) -> Option<i64> {
        match self {
            Self::Ascii { tokens, index } => {
                let token = *tokens.get(*index)?;
                *index += 1;
                token
                    .parse::<i64>()
                    .ok()
                    .or_else(|| token.parse::<f64>().ok().map(|value| value as i64))
            }
            _ => self.scalar(kind).map(|value| value as i64),
        }
    }
}

pub fn parse(data: &[u8]) -> Result<Scene> {
    let mut offset = 0_usize;
    let mut format = String::new();
    let mut elements: Vec<Element> = Vec::new();
    let mut current_element: Option<usize> = None;
    let mut saw_header = false;
    while offset < data.len() {
        let end = data[offset..]
            .iter()
            .position(|&byte| byte == b'\n')
            .map(|relative| offset + relative)
            .unwrap_or(data.len());
        let line = String::from_utf8_lossy(&data[offset..end]);
        offset = (end + 1).min(data.len());
        let line = line.trim_end_matches('\r').trim();
        if !saw_header {
            if line != "ply" {
                return Err(invalid("not a PLY file"));
            }
            saw_header = true;
            continue;
        }
        let mut parts = line.split_whitespace();
        match parts.next().unwrap_or("") {
            "format" => {
                format = parts.next().unwrap_or("").to_string();
            }
            "comment" | "obj_info" | "" => {}
            "element" => {
                let name = parts.next().unwrap_or("").to_string();
                let count = parts
                    .next()
                    .and_then(|token| token.parse::<usize>().ok())
                    .ok_or_else(|| invalid("invalid PLY element"))?;
                if name == "vertex" && (count == 0 || count > MAX_VERTICES) {
                    return Err(invalid("PLY vertex count is out of range"));
                }
                if name == "face" && count > MAX_TRIANGLES {
                    return Err(invalid("PLY face count is out of range"));
                }
                elements.push(Element {
                    name,
                    count,
                    props: Vec::new(),
                });
                current_element = Some(elements.len() - 1);
            }
            "property" => {
                let element = current_element
                    .and_then(|index| elements.get_mut(index))
                    .ok_or_else(|| invalid("PLY property before element"))?;
                let kind = parts.next().unwrap_or("");
                if kind == "list" {
                    let count_type = parts
                        .next()
                        .and_then(Scalar::parse)
                        .ok_or_else(|| invalid("invalid PLY list type"))?;
                    let item_type = parts
                        .next()
                        .and_then(Scalar::parse)
                        .ok_or_else(|| invalid("invalid PLY list type"))?;
                    let name = parts.next().unwrap_or("").to_string();
                    element.props.push(Property {
                        name,
                        kind: PropKind::List {
                            count: count_type,
                            item: item_type,
                        },
                    });
                } else {
                    let scalar = Scalar::parse(kind)
                        .ok_or_else(|| invalid("invalid PLY property type"))?;
                    let name = parts.next().unwrap_or("").to_string();
                    element.props.push(Property {
                        name,
                        kind: PropKind::Scalar(scalar),
                    });
                }
            }
            "end_header" => break,
            _ => {}
        }
    }
    if !saw_header || format.is_empty() {
        return Err(invalid("incomplete PLY header"));
    }

    let ascii_text = (format == "ascii")
        .then(|| String::from_utf8_lossy(&data[offset..]).into_owned());
    let mut reader = match format.as_str() {
        "ascii" => Reader::Ascii {
            tokens: ascii_text
                .as_deref()
                .unwrap_or_default()
                .split_whitespace()
                .collect(),
            index: 0,
        },
        "binary_little_endian" => Reader::Binary {
            data,
            pos: offset,
            little: true,
        },
        "binary_big_endian" => Reader::Binary {
            data,
            pos: offset,
            little: false,
        },
        _ => return Err(invalid("unsupported PLY format")),
    };

    let mut positions: Vec<[f32; 3]> = Vec::new();
    let mut normals: Vec<[f32; 3]> = Vec::new();
    let mut colors: Vec<[f32; 4]> = Vec::new();
    let mut indices: Vec<u32> = Vec::new();
    let mut has_normals = false;
    let mut has_colors = false;

    for element in &elements {
        let is_vertex = element.name == "vertex";
        let is_face = element.name == "face";
        if is_vertex {
            has_normals = element
                .props
                .iter()
                .any(|prop| matches!(prop.name.as_str(), "nx" | "ny" | "nz"));
            has_colors = element.props.iter().any(|prop| {
                matches!(
                    prop.name.as_str(),
                    "red" | "green" | "blue" | "alpha" | "r" | "g" | "b"
                )
            });
            if element.props.iter().all(|prop| !matches!(
                prop.name.as_str(),
                "x" | "y" | "z"
            )) {
                return Err(invalid("PLY vertex element lacks coordinates"));
            }
        }
        for _ in 0..element.count {
            let mut x = None;
            let mut y = None;
            let mut z = None;
            let mut nx = None;
            let mut ny = None;
            let mut nz = None;
            let mut red: Option<(f64, Scalar)> = None;
            let mut green: Option<(f64, Scalar)> = None;
            let mut blue: Option<(f64, Scalar)> = None;
            let mut alpha: Option<(f64, Scalar)> = None;
            let mut polygon: Vec<u32> = Vec::new();
            for prop in &element.props {
                match prop.kind {
                    PropKind::Scalar(kind) => {
                        let value = reader
                            .scalar(kind)
                            .ok_or_else(|| invalid("PLY data is truncated"))?;
                        if is_vertex {
                            match prop.name.as_str() {
                                "x" => x = Some(value as f32),
                                "y" => y = Some(value as f32),
                                "z" => z = Some(value as f32),
                                "nx" => nx = Some(value as f32),
                                "ny" => ny = Some(value as f32),
                                "nz" => nz = Some(value as f32),
                                "red" | "r" => red = Some((value, kind)),
                                "green" | "g" => green = Some((value, kind)),
                                "blue" | "b" => blue = Some((value, kind)),
                                "alpha" | "a" => alpha = Some((value, kind)),
                                _ => {}
                            }
                        }
                    }
                    PropKind::List { count, item } => {
                        let length = reader
                            .integer(count)
                            .filter(|&value| (0..=1_000_000).contains(&value))
                            .ok_or_else(|| invalid("invalid PLY list length"))?;
                        if is_face
                            && length >= 3
                            && matches!(
                                prop.name.as_str(),
                                "vertex_indices" | "vertex_index" | "vertex_ids"
                            )
                        {
                            let mut valid = true;
                            for _ in 0..length {
                                let value = reader
                                    .integer(item)
                                    .ok_or_else(|| invalid("PLY data is truncated"))?;
                                if valid && value >= 0 && (value as usize) < positions.len() {
                                    polygon.push(value as u32);
                                } else {
                                    valid = false;
                                    polygon.clear();
                                }
                            }
                        } else {
                            for _ in 0..length {
                                if reader.scalar(item).is_none() {
                                    return Err(invalid("PLY data is truncated"));
                                }
                            }
                        }
                    }
                }
            }
            if is_vertex {
                let (Some(x), Some(y), Some(z)) = (x, y, z) else {
                    return Err(invalid("PLY vertex lacks coordinates"));
                };
                positions.push([x, y, z]);
                if has_normals {
                    normals.push([nx.unwrap_or(0.0), ny.unwrap_or(0.0), nz.unwrap_or(0.0)]);
                }
                if has_colors {
                    let component = |value: Option<(f64, Scalar)>, default: f64| -> f32 {
                        let Some((raw, kind)) = value else {
                            return default as f32;
                        };
                        let unit = if kind.is_integer() {
                            raw / kind.max_value()
                        } else if raw > 1.0 {
                            raw / 255.0
                        } else {
                            raw
                        };
                        unit.clamp(0.0, 1.0) as f32
                    };
                    colors.push([
                        component(red, 0.8),
                        component(green, 0.8),
                        component(blue, 0.8),
                        component(alpha, 1.0),
                    ]);
                }
            }
            if is_face && polygon.len() >= 3 {
                triangulate_polygon(&polygon, &mut indices);
                if indices.len() / 3 > MAX_TRIANGLES {
                    return Err(invalid("PLY has too many triangles"));
                }
            }
        }
    }

    if positions.is_empty() || indices.is_empty() {
        return Err(invalid("PLY contains no valid geometry"));
    }
    let mut mesh = Mesh::new(positions);
    if has_normals && normals.len() == mesh.positions.len() {
        mesh.normals = Some(normals);
    }
    if has_colors && colors.len() == mesh.positions.len() {
        mesh.colors = Some(colors);
    }
    mesh.primitives.push(Primitive {
        indices,
        material: None,
    });
    let mut scene = Scene::new("ply");
    scene.meshes.push(mesh);
    Ok(scene)
}
