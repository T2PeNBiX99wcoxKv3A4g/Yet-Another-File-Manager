pub mod amf;
pub mod blend;
pub mod blend_geometry;
pub mod dae;
pub mod fbx;
pub mod gltf;
pub mod obj;
pub mod off;
pub mod ply;
pub mod stl;
pub mod threeds;
pub mod threemf;

use crate::ModelError;

pub(crate) fn triangulate_polygon(polygon: &[u32], out: &mut Vec<u32>) {
    if polygon.len() < 3 {
        return;
    }
    for index in 1..polygon.len() - 1 {
        out.extend_from_slice(&[polygon[0], polygon[index], polygon[index + 1]]);
    }
}

pub(crate) fn parse_hex_color(text: &str) -> Option<[f32; 4]> {
    let hex = text.trim().strip_prefix('#').unwrap_or(text.trim());
    let parse = |value: &str| u8::from_str_radix(value, 16).ok();
    let (r, g, b, a) = match hex.len() {
        6 => (
            parse(&hex[0..2])?,
            parse(&hex[2..4])?,
            parse(&hex[4..6])?,
            255,
        ),
        8 => (
            parse(&hex[0..2])?,
            parse(&hex[2..4])?,
            parse(&hex[4..6])?,
            parse(&hex[6..8])?,
        ),
        3 => {
            let expand = |c: char| u8::from_str_radix(&format!("{c}{c}"), 16).ok();
            let mut chars = hex.chars();
            (
                expand(chars.next()?)?,
                expand(chars.next()?)?,
                expand(chars.next()?)?,
                255,
            )
        }
        _ => return None,
    };
    Some([
        r as f32 / 255.0,
        g as f32 / 255.0,
        b as f32 / 255.0,
        a as f32 / 255.0,
    ])
}

pub(crate) fn invalid(message: &str) -> ModelError {
    ModelError::Invalid(message.to_string())
}
