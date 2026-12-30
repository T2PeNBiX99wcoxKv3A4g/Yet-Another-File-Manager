//! SVG and SVGZ rasterization through resvg/usvg.
//!
//! External image resources are disabled: the resolver refuses every `xlink:href` string, so
//! image elements can only use embedded data URLs. Text uses the system font database without
//! scripts. SVGZ is gunzipped here with a decompressed-size cap.

use std::io::Read;
use std::sync::LazyLock;

use flate2::read::GzDecoder;
use image::RgbaImage;

/// The most decompressed XML a thumbnail will parse.
const MAX_SVG_BYTES: usize = 64 * 1024 * 1024;

/// One shared font database, loaded only when an SVG actually contains text.
static FONTS: LazyLock<usvg::FontdbResolver> = LazyLock::new(usvg::FontdbResolver::system);

/// Rasterizes an SVG/SVGZ to fit `size` pixels, preserving aspect ratio and alpha.
pub(crate) fn render(bytes: &[u8], extension: &str, size: u32) -> Option<RgbaImage> {
    render_inner(bytes, extension, size, true)
}

/// Rasterizes an SVG/SVGZ at its own size, shrinking to fit `max_size` but never enlarging it.
pub(crate) fn render_native(bytes: &[u8], extension: &str, max_size: u32) -> Option<RgbaImage> {
    render_inner(bytes, extension, max_size, false)
}

fn render_inner(bytes: &[u8], extension: &str, size: u32, upscale: bool) -> Option<RgbaImage> {
    let data = if extension == "svgz" || bytes.starts_with(&[0x1f, 0x8b]) {
        gunzip(bytes)?
    } else {
        if bytes.len() > MAX_SVG_BYTES {
            return None;
        }
        bytes.to_vec()
    };

    let options = usvg::Options::default();
    let resolvers = usvg::Resolvers {
        image_href: usvg::ImageHrefResolver {
            resolve_data: usvg::ImageHrefResolver::default_data_resolver(),
            // Never read a local file (or anything else) referenced by the document.
            resolve_string: Box::new(|_, _, _| None),
        },
        font: &*FONTS,
    };
    let tree = usvg::Tree::from_data(&data, &options, &resolvers).ok()?;

    let tree_size = tree.size();
    let (source_width, source_height) = (tree_size.width(), tree_size.height());
    if !source_width.is_finite()
        || !source_height.is_finite()
        || source_width <= 0.0
        || source_height <= 0.0
    {
        return None;
    }

    let max = size as f32;
    let scale = (max / source_width).min(max / source_height);
    let scale = if upscale { scale } else { scale.min(1.0) };
    if !scale.is_finite() || scale <= 0.0 {
        return None;
    }

    let width = ((source_width * scale).round() as u32).clamp(1, size);
    let height = ((source_height * scale).round() as u32).clamp(1, size);
    let mut pixmap = resvg::tiny_skia::Pixmap::new(width, height)?;
    let transform = resvg::tiny_skia::Transform::from_scale(
        width as f32 / source_width,
        height as f32 / source_height,
    );
    resvg::render(&tree, transform, &mut pixmap.as_mut());

    let rgba = unpremultiply(pixmap.data());
    RgbaImage::from_raw(width, height, rgba)
}

/// SVGZ is gzip; refuse a stream that expands past the XML cap.
fn gunzip(bytes: &[u8]) -> Option<Vec<u8>> {
    let mut decoder = GzDecoder::new(bytes).take(MAX_SVG_BYTES as u64 + 1);
    let mut xml = Vec::new();
    decoder.read_to_end(&mut xml).ok()?;
    (xml.len() <= MAX_SVG_BYTES).then_some(xml)
}

/// tiny-skia stores premultiplied alpha; WebP and RGBA buffers expect straight alpha.
fn unpremultiply(pixels: &[u8]) -> Vec<u8> {
    let mut out = Vec::with_capacity(pixels.len());
    for pixel in pixels.chunks_exact(4) {
        let alpha = pixel[3];
        if alpha == 0 {
            out.extend_from_slice(&[0, 0, 0, 0]);
        } else if alpha == 255 {
            out.extend_from_slice(pixel);
        } else {
            let alpha = u32::from(alpha);
            for channel in &pixel[..3] {
                let straight = (u32::from(*channel) * 255 + alpha / 2) / alpha;
                out.push(straight.min(255) as u8);
            }
            out.push(alpha as u8);
        }
    }
    out
}
