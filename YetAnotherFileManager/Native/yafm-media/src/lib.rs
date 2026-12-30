//! The image decoding and WebP thumbnail engine behind Yet Another File Manager.
//!
//! Every picture format the window asks the native helper for is decoded here and handed back as
//! WebP bytes (static or animated): PNG, JPEG, GIF, WebP, BMP, TIFF, ICO/CUR, TGA, DDS, HDR, EXR,
//! QOI, PNM, Farbfeld, PCX, DIB, PSD/PSB, JPEG XL, SVG/SVGZ, AVIF and HEIC/HEIF. Decoding is pure
//! Rust apart from the statically linked libwebp C sources; no OS codecs, shell extension or system
//! image API is used.
//!
//! The public surface has two calls: [`thumbnail_webp`] for tiles and [`image_png`] for copying a
//! picture to the clipboard. Safety limits apply to every decoder: a source file above 512 MB is
//! refused (PSD/PSB stream only their embedded preview), a decoded image above 120 million pixels
//! is refused, and an animation is capped at 300 frames, 120 seconds and 120 million decoded
//! pixels. A corrupt or oversized animation degrades to its first frame as a static WebP instead
//! of failing the whole thumbnail.

mod animation;
mod decode;
mod svg;
mod webp;

use std::path::Path;

use image::codecs::png::PngEncoder;
use image::{DynamicImage, ExtendedColorType, ImageEncoder, RgbaImage};

/// The smallest thumbnail edge accepted from callers.
pub const MIN_SIZE: u32 = 16;

/// The largest thumbnail edge accepted from callers.
pub const MAX_SIZE: u32 = 1024;

/// The largest edge a copied animation frame or rasterized SVG is scaled down to.
const MAX_COPY_SIZE: u32 = 4096;

/// How many pixels a decode may produce before it is refused; a game texture atlas or a 16-bit EXR
/// can be far larger than a tile ever needs.
pub(crate) const MAX_PIXELS: u64 = 120_000_000;

/// A file larger than this is not worth reading into memory for a thumbnail.
pub(crate) const MAX_FILE_BYTES: u64 = 512 * 1024 * 1024;

/// The image resources of a PSD are a few megabytes; a header that claims more is broken.
pub(crate) const MAX_RESOURCES: usize = 64 * 1024 * 1024;

/// The most frames an animation may have.
pub(crate) const MAX_ANIM_FRAMES: usize = 300;

/// The longest animation duration kept, in milliseconds.
pub(crate) const MAX_ANIM_DURATION_MS: u64 = 120_000;

/// The most source pixels the frames of one animation may add up to.
pub(crate) const MAX_ANIM_TOTAL_PIXELS: u64 = 120_000_000;

/// A decoded still or animation ready to be encoded as WebP.
pub(crate) enum Media {
    Image(DynamicImage),
    Animation(Vec<AnimFrame>, i32),
}

/// One already resized animation frame.
pub(crate) struct AnimFrame {
    pub(crate) image: RgbaImage,
    pub(crate) delay_ms: u32,
    pub(crate) has_alpha: bool,
}

/// Renders a WebP thumbnail of `path` that fits inside `size` pixels, preserving aspect ratio.
///
/// Returns encoded WebP bytes (static for pictures, animated WebP when the source is an animation
/// that fits the limits) or `None` when the file is unsupported, corrupt, too large or unreadable.
/// The size is clamped to [`MIN_SIZE`]..=[`MAX_SIZE`].
pub fn thumbnail_webp(path: &Path, size: u32) -> Option<Vec<u8>> {
    let size = size.clamp(MIN_SIZE, MAX_SIZE);
    let extension = path.extension()?.to_str()?.to_ascii_lowercase();
    let metadata = std::fs::metadata(path).ok()?;
    if !metadata.is_file() {
        return None;
    }

    // A document is only read up to its resource block, so the whole-file cap does not apply to it.
    let document = matches!(extension.as_str(), "psd" | "psb");
    if !document && metadata.len() > MAX_FILE_BYTES {
        return None;
    }

    let media = decode::decode_media(path, &extension, size)?;
    encode_media(media, size, synthetic(&extension))
}

/// Encodes the picture at `path` as PNG bytes for the system clipboard.
///
/// Still pictures keep their full resolution; animated pictures use their first frame and SVG is
/// rasterized at its own size, both capped at [`MAX_COPY_SIZE`] pixels on the longest edge.
pub fn image_png(path: &Path) -> Option<Vec<u8>> {
    let extension = path.extension()?.to_str()?.to_ascii_lowercase();
    let metadata = std::fs::metadata(path).ok()?;
    if !metadata.is_file() {
        return None;
    }

    let document = matches!(extension.as_str(), "psd" | "psb");
    if !document && metadata.len() > MAX_FILE_BYTES {
        return None;
    }

    let image = decode::decode_copy_image(path, &extension, MAX_COPY_SIZE)?.to_rgba8();
    let mut bytes = Vec::new();
    PngEncoder::new(&mut bytes)
        .write_image(
            image.as_raw(),
            image.width(),
            image.height(),
            ExtendedColorType::Rgba8,
        )
        .ok()?;
    Some(bytes)
}

/// Formats whose pixels are synthetic or text-like, or already lossless, and therefore stay
/// lossless. Photo-like inputs (JPEG, JPEG XL, WebP, AVIF/HEIC, HDR/EXR) use lossy WebP unless
/// they carry transparency.
fn synthetic(extension: &str) -> bool {
    matches!(
        extension,
        "svg"
            | "svgz"
            | "png"
            | "apng"
            | "gif"
            | "bmp"
            | "dib"
            | "ico"
            | "cur"
            | "tga"
            | "pcx"
            | "psd"
            | "psb"
            | "qoi"
            | "pnm"
            | "pbm"
            | "pgm"
            | "ppm"
            | "pam"
            | "ff"
            | "dds"
            | "tif"
            | "tiff"
    )
}

fn encode_media(media: Media, size: u32, synthetic: bool) -> Option<Vec<u8>> {
    match media {
        Media::Image(image) => {
            let thumbnail = image.thumbnail(size, size).to_rgba8();
            let lossless = synthetic || has_transparency(&thumbnail);
            webp::encode_still(&thumbnail, lossless)
        }
        Media::Animation(frames, loop_count) => {
            if frames.len() >= 2 {
                let lossless = synthetic || frames.iter().any(|frame| frame.has_alpha);
                if let Some(bytes) = webp::encode_animation(&frames, loop_count, lossless) {
                    return Some(bytes);
                }
            }

            // An animation that cannot be encoded degrades to its first frame, never to a failure.
            let first = frames.first()?;
            let lossless = synthetic || first.has_alpha;
            webp::encode_still(&first.image, lossless)
        }
    }
}

/// Whether any pixel is not fully opaque.
fn has_transparency(image: &RgbaImage) -> bool {
    image.as_raw().chunks_exact(4).any(|pixel| pixel[3] != 255)
}

/// Resizes a frame to fit `size` pixels, preserving aspect ratio, and reports whether it has alpha.
pub(crate) fn fit_frame(image: &RgbaImage, size: u32) -> (RgbaImage, bool) {
    let resized = if image.width() <= size && image.height() <= size {
        image.clone()
    } else {
        image::imageops::thumbnail(image, size, size)
    };
    let has_alpha = has_transparency(&resized);
    (resized, has_alpha)
}
