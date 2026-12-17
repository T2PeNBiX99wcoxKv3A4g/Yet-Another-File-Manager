//! Software rasterizer: perspective z-buffer, directional lighting, supersampled transparent PNG.

use std::f32::consts::PI;

use crate::math::{add, cross, dot, length, normalize, scale, sub, Vec3};
use crate::{ModelError, Result, Scene};

const MAX_RENDER_TRIANGLES: u64 = 400_000;
const DEFAULT_COLOR: [f32; 4] = [0.78, 0.8, 0.84, 1.0];
const AMBIENT: f32 = 0.36;
const DIFFUSE: f32 = 0.64;
const SPECULAR: f32 = 0.1;

#[derive(Clone, Copy)]
struct ScreenVertex {
    x: f32,
    y: f32,
    inv_z: f32,
}

fn edge(a: ScreenVertex, b: ScreenVertex, x: f32, y: f32) -> f32 {
    (b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x)
}

pub fn render_png(scene: &Scene, size: u32) -> Result<Vec<u8>> {
    let size = size.clamp(16, 1024) as usize;
    let (min, max) = scene
        .bounds()
        .ok_or_else(|| ModelError::Invalid("model has no valid vertices".into()))?;
    let center = [
        (min[0] + max[0]) * 0.5,
        (min[1] + max[1]) * 0.5,
        (min[2] + max[2]) * 0.5,
    ];
    let diagonal = length(sub(max, min));
    let radius = if diagonal > 1e-9 { diagonal * 0.5 } else { 0.5 };
    let inv_radius = 1.0 / radius;

    let fov = 30.0_f32 * PI / 180.0;
    let tan_half = (fov * 0.5).tan();
    let sin_half = (fov * 0.5).sin();
    let distance = 1.08 / sin_half;
    let view_dir = normalize([0.62, 0.42, 0.83]);
    let eye = scale(view_dir, distance);
    let forward = scale(view_dir, -1.0);
    let right = normalize(cross(forward, [0.0, 1.0, 0.0]));
    let up = cross(right, forward);

    let light = normalize([0.45, 0.8, 0.55]);
    let half_vector = normalize(add(light, view_dir));

    let supersample = if size <= 256 { 3 } else { 2 };
    let width = size * supersample;
    let height = size * supersample;
    let pixel_count = width * height;
    let mut color = vec![[0.0_f32; 4]; pixel_count];
    let mut depth = vec![f32::INFINITY; pixel_count];

    let total_triangles = scene.triangle_count();
    let step = total_triangles
        .div_ceil(MAX_RENDER_TRIANGLES)
        .max(1) as usize;
    let mut triangle_index = 0_usize;

    let project = |position: Vec3| -> Option<ScreenVertex> {
        let q = [
            (position[0] - center[0]) * inv_radius,
            (position[1] - center[1]) * inv_radius,
            (position[2] - center[2]) * inv_radius,
        ];
        let rel = sub(q, eye);
        let zv = dot(rel, forward);
        if zv <= 1e-4 {
            return None;
        }
        let ndc_x = dot(rel, right) / (zv * tan_half);
        let ndc_y = dot(rel, up) / (zv * tan_half);
        Some(ScreenVertex {
            x: (ndc_x * 0.5 + 0.5) * width as f32,
            y: (0.5 - ndc_y * 0.5) * height as f32,
            inv_z: 1.0 / zv,
        })
    };

    for mesh in &scene.meshes {
        let positions = &mesh.positions;
        let positions_unit: Vec<Vec3> = positions
            .iter()
            .map(|p| {
                [
                    (p[0] - center[0]) * inv_radius,
                    (p[1] - center[1]) * inv_radius,
                    (p[2] - center[2]) * inv_radius,
                ]
            })
            .collect();
        let normals = mesh.normals.as_deref();
        let colors = mesh.colors.as_deref();
        for primitive in &mesh.primitives {
            let base_color = primitive
                .material
                .and_then(|index| scene.materials.get(index))
                .copied()
                .unwrap_or(DEFAULT_COLOR);
            for chunk in primitive.indices.chunks_exact(3) {
                let current = triangle_index;
                triangle_index += 1;
                if current % step != 0 {
                    continue;
                }
                let (i0, i1, i2) = (chunk[0] as usize, chunk[1] as usize, chunk[2] as usize);
                let (Some(p0), Some(p1), Some(p2)) =
                    (positions.get(i0), positions.get(i1), positions.get(i2))
                else {
                    continue;
                };
                let (Some(v0), Some(v1), Some(v2)) =
                    (project(*p0), project(*p1), project(*p2))
                else {
                    continue;
                };
                let area = edge(v0, v1, v2.x, v2.y);
                if area.abs() < 1e-7 {
                    continue;
                }
                let inv_area = 1.0 / area;
                let min_x = v0.x.min(v1.x).min(v2.x).floor().max(0.0) as i32;
                let max_x = v0
                    .x
                    .max(v1.x)
                    .max(v2.x)
                    .ceil()
                    .min((width - 1) as f32) as i32;
                let min_y = v0.y.min(v1.y).min(v2.y).floor().max(0.0) as i32;
                let max_y = v0
                    .y
                    .max(v1.y)
                    .max(v2.y)
                    .ceil()
                    .min((height - 1) as f32) as i32;
                if min_x > max_x || min_y > max_y {
                    continue;
                }

                let q0 = positions_unit[i0];
                let q1 = positions_unit[i1];
                let q2 = positions_unit[i2];
                let geometric = cross(sub(q1, q0), sub(q2, q0));
                let centroid = scale(add(add(q0, q1), q2), 1.0 / 3.0);
                let toward_eye = sub(eye, centroid);
                let backside = dot(geometric, toward_eye) < 0.0;
                let mut flat_normal = normalize(geometric);
                if backside {
                    flat_normal = scale(flat_normal, -1.0);
                }

                let vertex_normal = |index: usize| -> Option<Vec3> {
                    let normal = *normals?.get(index)?;
                    if normal.iter().all(|value| value.is_finite()) && length(normal) > 1e-8 {
                        Some(normalize(normal))
                    } else {
                        None
                    }
                };
                let smooth = match (vertex_normal(i0), vertex_normal(i1), vertex_normal(i2)) {
                    (Some(n0), Some(n1), Some(n2)) => {
                        let flip = if backside { -1.0 } else { 1.0 };
                        Some((scale(n0, flip), scale(n1, flip), scale(n2, flip)))
                    }
                    _ => None,
                };
                let vertex_color = |index: usize| -> Option<[f32; 4]> {
                    let value = *colors?.get(index)?;
                    value.iter().all(|c| c.is_finite()).then_some(value)
                };
                let vertex_colors = match (vertex_color(i0), vertex_color(i1), vertex_color(i2)) {
                    (Some(c0), Some(c1), Some(c2)) => Some((c0, c1, c2)),
                    _ => None,
                };

                let shade = |normal: Vec3, base: [f32; 4]| -> [f32; 4] {
                    let diffuse = dot(normal, light).max(0.0);
                    let specular = if diffuse > 0.0 {
                        dot(normal, half_vector).max(0.0).powf(24.0) * SPECULAR
                    } else {
                        0.0
                    };
                    let factor = AMBIENT + DIFFUSE * diffuse;
                    let highlight = specular * base[3];
                    [
                        (base[0] * factor + highlight).clamp(0.0, 1.0),
                        (base[1] * factor + highlight).clamp(0.0, 1.0),
                        (base[2] * factor + highlight).clamp(0.0, 1.0),
                        base[3].clamp(0.0, 1.0),
                    ]
                };

                let constant = if smooth.is_none() && vertex_colors.is_none() {
                    Some(shade(flat_normal, base_color))
                } else {
                    None
                };

                for py in min_y..=max_y {
                    let fy = py as f32 + 0.5;
                    let row = py as usize * width;
                    for px in min_x..=max_x {
                        let fx = px as f32 + 0.5;
                        let w0 = edge(v1, v2, fx, fy) * inv_area;
                        let w1 = edge(v2, v0, fx, fy) * inv_area;
                        let w2 = edge(v0, v1, fx, fy) * inv_area;
                        if w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4 {
                            continue;
                        }
                        let inv_z = w0 * v0.inv_z + w1 * v1.inv_z + w2 * v2.inv_z;
                        if inv_z <= 0.0 {
                            continue;
                        }
                        let z = 1.0 / inv_z;
                        let index = row + px as usize;
                        if z >= depth[index] {
                            continue;
                        }
                        let rgba = if let Some(value) = constant {
                            value
                        } else {
                            let k0 = w0 * v0.inv_z * z;
                            let k1 = w1 * v1.inv_z * z;
                            let k2 = w2 * v2.inv_z * z;
                            let mut base = base_color;
                            if let Some((c0, c1, c2)) = vertex_colors {
                                base = [
                                    base[0] * (k0 * c0[0] + k1 * c1[0] + k2 * c2[0]),
                                    base[1] * (k0 * c0[1] + k1 * c1[1] + k2 * c2[1]),
                                    base[2] * (k0 * c0[2] + k1 * c1[2] + k2 * c2[2]),
                                    base[3] * (k0 * c0[3] + k1 * c1[3] + k2 * c2[3]),
                                ];
                            }
                            let normal = match smooth {
                                Some((n0, n1, n2)) => {
                                    let n = add(
                                        add(scale(n0, k0), scale(n1, k1)),
                                        scale(n2, k2),
                                    );
                                    let normalized = normalize(n);
                                    if length(normalized) > 0.5 {
                                        normalized
                                    } else {
                                        flat_normal
                                    }
                                }
                                None => flat_normal,
                            };
                            shade(normal, base)
                        };
                        if rgba[3] <= 0.0 {
                            continue;
                        }
                        depth[index] = z;
                        color[index] = rgba;
                    }
                }
            }
        }
    }

    let mut pixels = vec![0_u8; size * size * 4];
    let inv_samples = 1.0 / (supersample * supersample) as f32;
    for y in 0..size {
        for x in 0..size {
            let mut sum = [0.0_f32; 4];
            for sy in 0..supersample {
                let row = (y * supersample + sy) * width + x * supersample;
                for sx in 0..supersample {
                    let c = color[row + sx];
                    let alpha = c[3].max(0.0);
                    sum[0] += c[0] * alpha;
                    sum[1] += c[1] * alpha;
                    sum[2] += c[2] * alpha;
                    sum[3] += alpha;
                }
            }
            let alpha = sum[3] * inv_samples;
            let out = (y * size + x) * 4;
            if alpha > 1e-6 {
                pixels[out] = ((sum[0] / sum[3]).clamp(0.0, 1.0) * 255.0 + 0.5) as u8;
                pixels[out + 1] = ((sum[1] / sum[3]).clamp(0.0, 1.0) * 255.0 + 0.5) as u8;
                pixels[out + 2] = ((sum[2] / sum[3]).clamp(0.0, 1.0) * 255.0 + 0.5) as u8;
                pixels[out + 3] = (alpha.clamp(0.0, 1.0) * 255.0 + 0.5) as u8;
            }
        }
    }

    encode_rgba_png(&pixels, size as u32, size as u32)
}

/// Encodes a top-down RGBA8 pixel buffer as a PNG.
pub(crate) fn encode_rgba_png(pixels: &[u8], width: u32, height: u32) -> Result<Vec<u8>> {
    let mut output = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut output, width, height);
        encoder.set_color(png::ColorType::Rgba);
        encoder.set_depth(png::BitDepth::Eight);
        let mut writer = encoder
            .write_header()
            .map_err(|error| ModelError::Invalid(error.to_string()))?;
        writer
            .write_image_data(pixels)
            .map_err(|error| ModelError::Invalid(error.to_string()))?;
    }
    Ok(output)
}
