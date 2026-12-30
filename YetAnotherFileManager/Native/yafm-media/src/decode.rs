//! Still image formats, PSD/JPEG XL/PCX/DIB decoding, and the format dispatch.
//!
//! The common raster formats go through the `image` crate, PSD uses its embedded preview or merged
//! composite, JPEG XL has its own decoder, AVIF/HEIC/HEIF go through the pure-Rust HEIF decoder,
//! and SVG is rasterized by resvg. Every decoder checks dimensions against the pixel cap before
//! allocating the full picture where the format exposes them.

use std::fs::File;
use std::io::{BufReader, Cursor, Read, Seek, SeekFrom};
use std::path::Path;

use image::metadata::Orientation;
use image::{DynamicImage, ImageDecoder, ImageFormat, ImageReader, RgbaImage};

use crate::{
    animation, svg, webp, Media, MAX_ANIM_FRAMES, MAX_FILE_BYTES, MAX_PIXELS, MAX_RESOURCES,
};

pub(crate) fn decode_media(path: &Path, extension: &str, size: u32) -> Option<Media> {
    Some(match extension {
        // A document's preview sits in its resource section, a few megabytes in, so a 400 MB PSD
        // is not read whole just to draw one tile.
        "psd" | "psb" => Media::Image(psd_preview(path)?),
        "dib" => Media::Image(decode_bytes(&dib_image(&read(path)?)?, ImageFormat::Bmp)?),
        "pcx" => Media::Image(pcx_image(&read(path)?)?),
        "jxl" => Media::Image(jxl_image(&read(path)?)?),
        "svg" | "svgz" => Media::Image(DynamicImage::ImageRgba8(svg::render(
            &read(path)?,
            extension,
            size,
        )?)),
        "png" | "apng" => {
            let bytes = read(path)?;
            animation::decode_apng(&bytes, size)
                .or_else(|| decode_bytes(&bytes, ImageFormat::Png).map(Media::Image))?
        }
        "gif" => {
            let bytes = read(path)?;
            animation::decode_gif(&bytes, size)
                .or_else(|| decode_bytes(&bytes, ImageFormat::Gif).map(Media::Image))?
        }
        "webp" => webp::decode(&read(path)?, size)?,
        "avif" | "avis" | "heic" | "heif" | "heics" => heifer_media(&read(path)?, size)?,
        "ico" | "cur" => {
            let bytes = read(path)?;
            let bytes = if extension == "cur" {
                normalize_cur(&bytes)?
            } else {
                bytes
            };
            Media::Image(decode_bytes(&bytes, ImageFormat::Ico)?)
        }
        other => Media::Image(decode_file(path, format_of(other)?)?),
    })
}

/// Decodes the full picture at `path` for copying to the clipboard. Animations use their first
/// frame and SVG stays at its own size; both are capped at `max_size` pixels on the longest edge.
pub(crate) fn decode_copy_image(
    path: &Path,
    extension: &str,
    max_size: u32,
) -> Option<DynamicImage> {
    Some(match extension {
        "psd" | "psb" => psd_preview(path)?,
        "dib" => decode_bytes(&dib_image(&read(path)?)?, ImageFormat::Bmp)?,
        "pcx" => pcx_image(&read(path)?)?,
        "jxl" => jxl_image(&read(path)?)?,
        "svg" | "svgz" => {
            DynamicImage::ImageRgba8(svg::render_native(&read(path)?, extension, max_size)?)
        }
        "png" | "apng" => {
            let bytes = read(path)?;
            animation::decode_apng_first(&bytes, max_size)
                .or_else(|| decode_bytes(&bytes, ImageFormat::Png))?
        }
        "gif" => {
            let bytes = read(path)?;
            animation::decode_gif_first(&bytes, max_size)
                .or_else(|| decode_bytes(&bytes, ImageFormat::Gif))?
        }
        "webp" => webp::decode_first(&read(path)?, max_size)?,
        "avif" | "avis" | "heic" | "heif" | "heics" => heifer_copy_image(&read(path)?, max_size)?,
        "ico" | "cur" => {
            let bytes = read(path)?;
            let bytes = if extension == "cur" {
                normalize_cur(&bytes)?
            } else {
                bytes
            };
            decode_bytes(&bytes, ImageFormat::Ico)?
        }
        other => decode_file(path, format_of(other)?)?,
    })
}

/// A file read as a whole, for the formats the reader cannot open from a path.
fn read(path: &Path) -> Option<Vec<u8>> {
    std::fs::read(path).ok()
}

/// The image crate's name for a format the reader can open by itself.
fn format_of(extension: &str) -> Option<ImageFormat> {
    Some(match extension {
        "jpg" | "jpeg" | "jpe" | "jfif" => ImageFormat::Jpeg,
        "bmp" => ImageFormat::Bmp,
        "tiff" | "tif" => ImageFormat::Tiff,
        "tga" => ImageFormat::Tga,
        "dds" => ImageFormat::Dds,
        "hdr" => ImageFormat::Hdr,
        "exr" => ImageFormat::OpenExr,
        "qoi" => ImageFormat::Qoi,
        "pnm" | "pbm" | "pgm" | "ppm" | "pam" => ImageFormat::Pnm,
        "ff" => ImageFormat::Farbfeld,
        "ico" | "cur" => ImageFormat::Ico,
        _ => return None,
    })
}

/// Decodes a file, refusing a picture that is too large from its header alone: the whole file is
/// read only once the dimensions say it can be decoded.
fn decode_file(path: &Path, format: ImageFormat) -> Option<DynamicImage> {
    if let Ok((width, height)) =
        ImageReader::with_format(BufReader::new(File::open(path).ok()?), format).into_dimensions()
    {
        if u64::from(width) * u64::from(height) > MAX_PIXELS {
            return None;
        }
    }

    let image = decode_bytes(&read(path)?, format)?;

    Some(
        if matches!(format, ImageFormat::Hdr | ImageFormat::OpenExr) {
            tone_mapped(image)
        } else {
            image
        },
    )
}

fn decode_bytes(bytes: &[u8], format: ImageFormat) -> Option<DynamicImage> {
    // A format whose header the reader cannot measure is not a reason to give up: the file size cap
    // above is what keeps a decode from swallowing the machine.
    if let Ok((width, height)) =
        ImageReader::with_format(Cursor::new(bytes), format).into_dimensions()
    {
        if u64::from(width) * u64::from(height) > MAX_PIXELS {
            return None;
        }
    }

    // The whole buffer is decoded in one go: the reader cannot seek the HDR and EXR streams, so a
    // decoded image is the only thing that works for every format here. The decoder's EXIF/TIFF
    // orientation is applied before resizing so photos come out upright.
    let mut decoder = ImageReader::with_format(Cursor::new(bytes), format)
        .into_decoder()
        .ok()?;
    let orientation = decoder.orientation().unwrap_or(Orientation::NoTransforms);
    let mut image = DynamicImage::from_decoder(decoder).ok()?;
    image.apply_orientation(orientation);
    Some(image)
}

/// AVIF and HEIC/HEIF, through the pure-Rust HEIF decoder. An image sequence becomes animated WebP
/// when it fits the animation limits; a still primary image, or an oversized sequence, becomes a
/// static image.
fn heifer_media(bytes: &[u8], size: u32) -> Option<Media> {
    let options = heifer::Options::new()
        .with_max_pixels(MAX_PIXELS)
        .with_fallback_to_coded_color(true);

    if let Ok(Some(info)) = heifer::read_sequence(bytes) {
        if info.frames.len() > 1 {
            if let Some(media) = heifer_sequence(bytes, &info, size, &options) {
                return Some(media);
            }
            // Too many frames or a failed animation still has a first frame to show as a still.
            if let Some(media) = heifer_first_sequence_frame(bytes, &options) {
                return Some(media);
            }
        }
    }

    let image = heifer::decode_srgb_rgba8(bytes, &options).ok()?;
    let pixels = u64::from(image.width).checked_mul(u64::from(image.height))?;
    if image.width == 0 || image.height == 0 || pixels > MAX_PIXELS {
        return None;
    }
    let rgba = RgbaImage::from_raw(image.width, image.height, image.data)?;
    Some(Media::Image(DynamicImage::ImageRgba8(rgba)))
}

/// The primary still image of an AVIF/HEIC file, using the first frame of a sequence.
fn heifer_copy_image(bytes: &[u8], max_size: u32) -> Option<DynamicImage> {
    let options = heifer::Options::new()
        .with_max_pixels(MAX_PIXELS)
        .with_fallback_to_coded_color(true);

    if let Ok(Some(info)) = heifer::read_sequence(bytes) {
        if info.frames.len() > 1 {
            if let Some(Media::Image(image)) = heifer_first_sequence_frame(bytes, &options) {
                return Some(fit_dynamic(image, max_size));
            }
        }
    }

    let image = heifer::decode_srgb_rgba8(bytes, &options).ok()?;
    let pixels = u64::from(image.width).checked_mul(u64::from(image.height))?;
    if image.width == 0 || image.height == 0 || pixels > MAX_PIXELS {
        return None;
    }
    let rgba = RgbaImage::from_raw(image.width, image.height, image.data)?;
    Some(DynamicImage::ImageRgba8(rgba))
}

fn fit_dynamic(image: DynamicImage, max_size: u32) -> DynamicImage {
    if image.width() <= max_size && image.height() <= max_size {
        return image;
    }
    let (resized, _) = crate::fit_frame(&image.to_rgba8(), max_size);
    DynamicImage::ImageRgba8(resized)
}

fn heifer_sequence(
    bytes: &[u8],
    info: &heifer::SequenceInfo,
    size: u32,
    options: &heifer::Options,
) -> Option<Media> {
    if info.frames.len() < 2 || info.frames.len() > MAX_ANIM_FRAMES {
        return None;
    }
    let pixels = u64::from(info.width).checked_mul(u64::from(info.height))?;
    if info.width == 0 || info.height == 0 || pixels > MAX_PIXELS {
        return None;
    }

    let loop_count = if info.repeats_forever { 0 } else { 1 };
    let mut build = animation::AnimationBuild::new();
    let frames = heifer::decode_sequence_with_options(bytes, options).ok()?;

    for (index, frame) in frames.enumerate() {
        let frame = match frame {
            Ok(frame) => frame,
            Err(_) => {
                build.degrade();
                break;
            }
        };
        let (width, height) = (frame.width, frame.height);
        if width == 0
            || height == 0
            || u64::from(width)
                .checked_mul(u64::from(height))
                .is_none_or(|pixels| pixels > MAX_PIXELS)
        {
            build.degrade();
            break;
        }
        let delay = info.frames.get(index).map_or(100, |frame| {
            (frame.duration * 1000.0)
                .round()
                .clamp(0.0, f64::from(u32::MAX)) as u32
        });
        let Some(image) = RgbaImage::from_raw(width, height, frame.to_rgba8()) else {
            build.degrade();
            break;
        };
        if !build.push(&image, delay, size) {
            break;
        }
    }

    build.into_media(loop_count)
}

/// The first frame of an image sequence, for a sequence too large to animate.
fn heifer_first_sequence_frame(bytes: &[u8], options: &heifer::Options) -> Option<Media> {
    let frame = heifer::decode_sequence_frame_with_options(bytes, 0, options).ok()?;
    let (width, height) = (frame.width, frame.height);
    let pixels = u64::from(width).checked_mul(u64::from(height))?;
    if width == 0 || height == 0 || pixels > MAX_PIXELS {
        return None;
    }
    let rgba = RgbaImage::from_raw(width, height, frame.to_rgba8())?;
    Some(Media::Image(DynamicImage::ImageRgba8(rgba)))
}

/// A CUR is an ICO whose type is 2 and whose directory planes/bit-count fields hold the hotspot.
/// The image crate's ICO reader ignores the type but rejects hotspot values over 256, so the header
/// is rewritten as an ICO and the hotspot fields are cleared.
fn normalize_cur(bytes: &[u8]) -> Option<Vec<u8>> {
    if bytes.len() < 6 {
        return None;
    }
    let reserved = u16::from_le_bytes([bytes[0], bytes[1]]);
    let kind = u16::from_le_bytes([bytes[2], bytes[3]]);
    if reserved != 0 {
        return None;
    }
    if kind == 1 {
        // An icon under a `.cur` name is already an ICO; the reader handles it as it is.
        return Some(bytes.to_vec());
    }
    if kind != 2 {
        return None;
    }

    let count = u16::from_le_bytes([bytes[4], bytes[5]]) as usize;
    if count == 0 {
        return None;
    }
    let directory_end = 6usize.checked_add(count.checked_mul(16)?)?;
    if bytes.len() < directory_end {
        return None;
    }

    let mut out = bytes.to_vec();
    out[2] = 1;
    out[3] = 0;
    for index in 0..count {
        let base = 6 + index * 16;
        // The hotspot pair occupies the ICO entry's planes and bit-count fields.
        out[base + 4..base + 8].fill(0);
    }
    Some(out)
}

/// A DIB is a BMP without its fourteen-byte file header, so the header is rebuilt and the image
/// crate does the rest. An eight-bit DIB may be run-length packed, which the BMP reader does not
/// take, so those are unpacked first and handed over as plain rows.
fn dib_image(bytes: &[u8]) -> Option<Vec<u8>> {
    let header_size = read_le_u32(bytes, 0)? as usize;
    let bit_count = u16::from_le_bytes([*bytes.get(14)?, *bytes.get(15)?]);
    let compression = read_le_u32(bytes, 16).unwrap_or(0);

    // The palette sits between the info header and the pixels; 24- and 32-bit images have none.
    let palette = match bit_count {
        0..=8 => {
            let used = read_le_u32(bytes, 32).unwrap_or(0) as usize;
            if used > 0 {
                used
            } else {
                1usize << bit_count
            }
        }
        _ => 0,
    };

    let offset = 14usize
        .checked_add(header_size)?
        .checked_add(palette.checked_mul(4)?)?;

    // RLE8: pairs of count and palette index, with escapes for line ends and deltas. The rows keep
    // the order the file stores them in, which is the order the rebuilt header describes.
    if compression == 1 && bit_count == 8 {
        let width = i32::from_le_bytes([
            *bytes.get(4)?,
            *bytes.get(5)?,
            *bytes.get(6)?,
            *bytes.get(7)?,
        ]);
        let height = i32::from_le_bytes([
            *bytes.get(8)?,
            *bytes.get(9)?,
            *bytes.get(10)?,
            *bytes.get(11)?,
        ]);
        if height <= 0 || width <= 0 {
            return None;
        }

        let (width, height) = (width as usize, height as usize);
        if u64::try_from(width)
            .ok()?
            .checked_mul(u64::try_from(height).ok()?)?
            > MAX_PIXELS
        {
            return None;
        }
        let stride = width.checked_add(3)? & !3;

        let mut rows = vec![0u8; stride.checked_mul(height)?];
        let mut x = 0usize;
        let mut y = 0usize;

        // The pixels follow the info header and its palette; a DIB has no file header in front.
        let dib_end = header_size.checked_add(palette.checked_mul(4)?)?;
        let mut at = dib_end;

        while at + 1 < bytes.len() && y < height {
            let count = bytes[at] as usize;
            let value = bytes[at + 1];
            at += 2;

            if count > 0 {
                for _ in 0..count {
                    if x < width {
                        rows[y * stride + x] = value;
                    }
                    x += 1;
                }
                continue;
            }

            match value {
                0 => {
                    x = 0;
                    y += 1;
                }
                1 => break,
                2 => {
                    if at + 1 >= bytes.len() {
                        break;
                    }
                    x += bytes[at] as usize;
                    y += bytes[at + 1] as usize;
                    at += 2;
                }
                _ => {
                    let literal = value as usize;
                    for index in 0..literal {
                        if x < width {
                            rows[y * stride + x] = *bytes.get(at + index)?;
                        }
                        x += 1;
                    }
                    at += literal + (literal & 1);
                }
            }
        }

        // Rebuild the DIB as plain rows: the same header, the same palette, uncompressed pixels.
        let mut plain = Vec::with_capacity(dib_end.checked_add(rows.len())?);
        plain.extend_from_slice(bytes.get(..dib_end)?);
        if let Some(field) = plain.get_mut(16..20) {
            field.copy_from_slice(&0u32.to_le_bytes());
        }
        plain.extend_from_slice(&rows);

        let total = 14usize.checked_add(plain.len())?;
        let mut bmp = Vec::with_capacity(total);
        bmp.extend_from_slice(b"BM");
        bmp.extend_from_slice(&(total as u32).to_le_bytes());
        bmp.extend_from_slice(&[0, 0, 0, 0]);
        bmp.extend_from_slice(&((14 + dib_end) as u32).to_le_bytes());
        bmp.extend_from_slice(&plain);

        return Some(bmp);
    }

    let total = 14usize.checked_add(bytes.len())?;

    let mut bmp = Vec::with_capacity(total);
    bmp.extend_from_slice(b"BM");
    bmp.extend_from_slice(&(total as u32).to_le_bytes());
    bmp.extend_from_slice(&[0, 0, 0, 0]);
    bmp.extend_from_slice(&(offset as u32).to_le_bytes());
    bmp.extend_from_slice(bytes);

    Some(bmp)
}

/// JPEG XL, through the format's own decoder: it renders a frame into the pixel buffer the image
/// crate hands back, alpha included.
fn jxl_image(bytes: &[u8]) -> Option<DynamicImage> {
    let decoder = jxl_oxide::integration::JxlDecoder::new(Cursor::new(bytes)).ok()?;
    DynamicImage::from_decoder(decoder).ok()
}

/// Decodes a PCX: run-length rows, one plane per channel, and the palette the header or the tail
/// carries. Only the three layouts files actually use are read - 1-bit, 8-bit and 8-bit RGB.
fn pcx_image(bytes: &[u8]) -> Option<DynamicImage> {
    if bytes.len() < 128 || bytes[0] != 0x0A {
        return None;
    }

    let encoding = bytes[2];
    let bits = bytes[3] as usize;
    let planes = bytes[65] as usize;
    let bytes_per_line = u16::from_le_bytes([bytes[66], bytes[67]]) as usize;
    let (x_min, y_min) = (
        u16::from_le_bytes([bytes[4], bytes[5]]) as usize,
        u16::from_le_bytes([bytes[6], bytes[7]]) as usize,
    );
    let x_max = u16::from_le_bytes([bytes[8], bytes[9]]) as usize;
    let y_max = u16::from_le_bytes([bytes[10], bytes[11]]) as usize;

    let width = x_max.checked_sub(x_min)?.checked_add(1)?;
    let height = y_max.checked_sub(y_min)?.checked_add(1)?;

    if !matches!(bits, 1 | 8) || planes == 0 || planes > 4 || width == 0 || height == 0 {
        return None;
    }

    if u64::try_from(width)
        .ok()?
        .checked_mul(u64::try_from(height).ok()?)?
        > MAX_PIXELS
    {
        return None;
    }

    // Reject a header whose line stride disagrees with its width instead of panicking on the short
    // rows a corrupt file would leave behind.
    let needed_per_line = if bits == 1 {
        width.checked_add(7)? / 8
    } else {
        width
    };
    let max_per_line = needed_per_line.checked_add(4)?;
    if bytes_per_line < needed_per_line || bytes_per_line > max_per_line {
        return None;
    }

    // The rows are stored packed, each as long as the header says, and run-length compressed when
    // the file says so.
    let row_bytes = bytes_per_line.checked_mul(planes)?;
    let expected = row_bytes.checked_mul(height)?;
    if u64::try_from(expected).ok()? > MAX_PIXELS.checked_mul(4)? {
        return None;
    }
    let mut packed = Vec::with_capacity(expected);
    let mut offset = 128usize;

    while packed.len() < expected {
        let value = *bytes.get(offset)?;
        offset += 1;

        if encoding == 1 && value >= 0xC0 {
            let count = (value & 0x3F) as usize;
            let repeated = *bytes.get(offset)?;
            offset += 1;

            for _ in 0..count {
                packed.push(repeated);
            }
        } else {
            packed.push(value);
        }
    }

    // The palette of an 8-bit single-plane file sits in the last 769 bytes when the version is 5.
    let palette_at = bytes.len().checked_sub(769);
    let palette = palette_at
        .filter(|at| bytes.get(*at) == Some(&0x0C))
        .map(|at| &bytes[at + 1..at + 769]);

    let mut rgba = image::RgbaImage::new(width as u32, height as u32);

    for y in 0..height {
        for x in 0..width {
            let pixel = match (bits, planes) {
                (8, 3) => {
                    let row = &packed[y * row_bytes..(y + 1) * row_bytes];
                    image::Rgba([
                        row[x],
                        row[bytes_per_line + x],
                        row[2 * bytes_per_line + x],
                        255,
                    ])
                }
                (8, 4) => {
                    let row = &packed[y * row_bytes..(y + 1) * row_bytes];
                    image::Rgba([
                        row[x],
                        row[bytes_per_line + x],
                        row[2 * bytes_per_line + x],
                        row[3 * bytes_per_line + x],
                    ])
                }
                (8, 1) => {
                    let entry = packed[y * row_bytes + x] as usize;
                    match palette {
                        Some(table) => {
                            let at = entry * 3;
                            image::Rgba([table[at], table[at + 1], table[at + 2], 255])
                        }
                        None => image::Rgba([entry as u8, entry as u8, entry as u8, 255]),
                    }
                }
                (1, _) => {
                    let row = &packed[y * row_bytes..(y + 1) * row_bytes];
                    let bit = (row[x / 8] >> (7 - x % 8)) & 1;
                    let value = match bit {
                        1 => 255,
                        _ => 0,
                    };
                    image::Rgba([value, value, value, 255])
                }
                _ => return None,
            };

            rgba.put_pixel(x as u32, y as u32, pixel);
        }
    }

    Some(DynamicImage::ImageRgba8(rgba))
}

/// HDR and EXR hold values far above white; a Reinhard curve brings them into a picture a tile can
/// show instead of a white blob.
fn tone_mapped(image: DynamicImage) -> DynamicImage {
    let mut rgb = image.to_rgb32f();

    for pixel in rgb.pixels_mut() {
        for channel in &mut pixel.0 {
            let value = channel.max(0.0);
            *channel = value / (1.0 + value);
        }
    }

    // WebP holds eight-bit channels, so the curve is applied before the conversion.
    DynamicImage::ImageRgb32F(rgb).to_rgb8().into()
}

/// The picture a PSD shows in a tile: the flattened preview the writer embedded when there is
/// one, and otherwise the merged image data every PSD carries at its end.
fn psd_preview(path: &Path) -> Option<DynamicImage> {
    if let Some(jpeg) = psd_thumbnail(path).and_then(|jpeg| decode_bytes(&jpeg, ImageFormat::Jpeg))
    {
        return Some(jpeg);
    }

    // Only a document without a preview is read whole, which is what the merged image needs.
    if std::fs::metadata(path).ok()?.len() > MAX_FILE_BYTES {
        return None;
    }

    psd_composite(&read(path)?)
}

/// The merged image of a PSD: every channel is a plane of the picture, stored as is or packed.
///
/// The compression method covers the whole section. An RLE image starts with one row length per
/// scan line of every channel - "rows times channels" entries - and the packed rows follow, channel
/// after channel.
fn psd_composite(bytes: &[u8]) -> Option<DynamicImage> {
    if bytes.len() < 26 || &bytes[0..4] != b"8BPS" {
        return None;
    }

    let version = u16::from_be_bytes([bytes[4], bytes[5]]);
    let channels = u16::from_be_bytes([bytes[12], bytes[13]]) as usize;
    let height = read_u32(bytes, 14)? as usize;
    let width = read_u32(bytes, 18)? as usize;
    let depth = u16::from_be_bytes([bytes[22], bytes[23]]);
    let mode = u16::from_be_bytes([bytes[24], bytes[25]]);

    // The everyday cases: eight or sixteen bits per channel, RGB or grayscale.
    if version > 2
        || !matches!(depth, 8 | 16)
        || channels == 0
        || width == 0
        || height == 0
        || mode != 1 && mode != 3
    {
        return None;
    }

    // A sixteen-bit channel is two bytes per sample; only the high byte reaches the picture.
    let sample_bytes = if depth == 16 { 2 } else { 1 };

    if u64::try_from(width)
        .ok()?
        .checked_mul(u64::try_from(height).ok()?)?
        > MAX_PIXELS
    {
        return None;
    }

    let mut offset = 26_usize;

    // Colour mode data, then image resources; neither is needed.
    let color_length = read_u32(bytes, offset)? as usize;
    offset = offset.checked_add(4)?.checked_add(color_length)?;

    let resource_length = read_u32(bytes, offset)? as usize;
    offset = offset.checked_add(4)?.checked_add(resource_length)?;

    // A large document stores the layer section length as eight bytes.
    let section = if version == 2 {
        let value = read_u64(bytes, offset)?;
        offset = offset.checked_add(8)?;
        usize::try_from(value).ok()?
    } else {
        let value = read_u32(bytes, offset)? as usize;
        offset = offset.checked_add(4)?;
        value
    };
    offset = offset.checked_add(section)?;

    let compression = u16::from_be_bytes([*bytes.get(offset)?, *bytes.get(offset + 1)?]);
    offset = offset.checked_add(2)?;

    let pixels = width.checked_mul(height)?;
    let row_bytes = width.checked_mul(sample_bytes)?;
    let wanted = channels.min(4);
    let mut planes: Vec<Vec<u8>> = Vec::with_capacity(wanted);
    let mut raw_planes: Vec<Vec<u8>> = Vec::with_capacity(wanted);

    match compression {
        0 => {
            for channel in 0..channels {
                let length = pixels.checked_mul(sample_bytes)?;
                let plane = bytes.get(offset..offset.checked_add(length)?)?;
                offset = offset.checked_add(length)?;

                if channel < wanted {
                    raw_planes.push(plane.to_vec());
                }
            }
        }
        1 => {
            let entries = height.checked_mul(channels)?;
            let entry_bytes = if version == 2 { 4 } else { 2 };
            let table_length = entries.checked_mul(entry_bytes)?;
            let table = bytes.get(offset..offset.checked_add(table_length)?)?;
            offset = offset.checked_add(table_length)?;

            let mut counts = Vec::with_capacity(entries);
            let mut total = 0_usize;

            for entry in 0..entries {
                let start = entry * entry_bytes;
                let count = if version == 2 {
                    u32::from_be_bytes([
                        table[start],
                        table[start + 1],
                        table[start + 2],
                        table[start + 3],
                    ]) as usize
                } else {
                    u16::from_be_bytes([table[start], table[start + 1]]) as usize
                };

                total = total.checked_add(count)?;
                counts.push(count);
            }

            let packed = bytes.get(offset..offset.checked_add(total)?)?;
            let mut consumed = 0_usize;

            for channel in 0..channels {
                let rows =
                    counts.get(channel.checked_mul(height)?..(channel + 1).checked_mul(height)?)?;
                let (plane, used) = unpack_rows(packed.get(consumed..)?, rows, row_bytes)?;
                consumed = consumed.checked_add(used)?;

                if channel < wanted {
                    raw_planes.push(plane);
                }
            }
        }
        _ => return None,
    }

    for plane in raw_planes {
        planes.push(if sample_bytes == 2 {
            plane.chunks_exact(2).map(|sample| sample[0]).collect()
        } else {
            plane
        });
    }

    if planes.len() < if mode == 3 { 3 } else { 1 } {
        return None;
    }

    // RGB keeps its fourth plane as the alpha channel; grayscale keeps its second.
    let alpha_plane = planes.get(if mode == 3 { 3 } else { 1 });

    let mut image = image::RgbaImage::new(width as u32, height as u32);
    for index in 0..pixels {
        let alpha = alpha_plane.map_or(255, |plane| plane[index]);
        let pixel = if mode == 3 {
            image::Rgba([planes[0][index], planes[1][index], planes[2][index], alpha])
        } else {
            image::Rgba([planes[0][index], planes[0][index], planes[0][index], alpha])
        };

        image.put_pixel((index % width) as u32, (index / width) as u32, pixel);
    }

    Some(DynamicImage::ImageRgba8(image))
}

/// Undoes the run-length packing of one channel: a count, then either literal bytes or one byte to
/// repeat. Each row is decoded on its own, because the packer starts over at every row boundary.
/// Returns the plane and how many packed bytes it used.
fn unpack_rows(packed: &[u8], rows: &[usize], width: usize) -> Option<(Vec<u8>, usize)> {
    let mut output = Vec::with_capacity(rows.len().checked_mul(width)?);
    let mut offset = 0_usize;

    for row in rows {
        let end = offset.checked_add(*row)?;
        if end > packed.len() {
            return None;
        }

        let row_start = output.len();
        let mut produced = 0_usize;

        while offset < end && produced < width {
            let control = *packed.get(offset)? as i8;
            offset += 1;

            if control >= 0 {
                let count = control as usize + 1;
                let literal = packed.get(offset..offset.checked_add(count)?)?;
                output.extend_from_slice(literal);

                offset += count;
                produced += count;
            } else if control != -128 {
                let count = 1 - control as isize;
                let value = *packed.get(offset)?;
                offset += 1;

                output.extend(std::iter::repeat(value).take(count as usize));
                produced += count as usize;
            }
        }

        // Every row is exactly as long as the picture is wide: a short row is padded with black and
        // an overlong one is cut, and the next row starts where this one's packed data ends.
        output.resize(row_start + width, 0);
        offset = end;
    }

    Some((output, offset))
}

/// The embedded preview of a PSD: image resource 1036 (Photoshop 5 and later) or 1033 (older).
///
/// Only the image resources are read. They sit behind the colour mode data, a few megabytes in at
/// most, so a 400 MB document is not loaded to draw one tile.
fn psd_thumbnail(path: &Path) -> Option<Vec<u8>> {
    let resources = psd_resources(path)?;

    let mut offset = 0_usize;
    let end = resources.len();

    while offset + 12 <= end {
        if &resources[offset..offset + 4] != b"8BIM" {
            return None;
        }

        let id = u16::from_be_bytes([resources[offset + 4], resources[offset + 5]]);
        offset += 6;

        // A Pascal string padded to an even length, including its own length byte.
        let name_length = *resources.get(offset)? as usize;
        let name_total = 1 + name_length;
        offset = offset.checked_add(name_total + (name_total % 2))?;

        let size = read_u32(&resources, offset)? as usize;
        offset = offset.checked_add(4)?;

        let data = resources.get(offset..offset.checked_add(size)?)?;
        if id == 1036 || id == 1033 {
            return Some(data.to_vec());
        }

        offset = offset.checked_add(size + (size % 2))?;
    }

    None
}

/// The image resources of a PSD, read from their own offset: the colour mode data in front of them
/// is skipped, never loaded.
fn psd_resources(path: &Path) -> Option<Vec<u8>> {
    let mut file = File::open(path).ok()?;

    // "8BPS", version, six reserved bytes, channels, height, width, depth, colour mode.
    let mut header = [0_u8; 26];
    file.read_exact(&mut header).ok()?;

    if &header[0..4] != b"8BPS" {
        return None;
    }

    let mut field = [0_u8; 4];
    file.read_exact(&mut field).ok()?;
    file.seek(SeekFrom::Current(i64::from(u32::from_be_bytes(field))))
        .ok()?;

    file.read_exact(&mut field).ok()?;
    let length = u32::from_be_bytes(field) as usize;

    if length == 0 || length > MAX_RESOURCES {
        return None;
    }

    let mut resources = vec![0_u8; length];
    file.read_exact(&mut resources).ok()?;
    Some(resources)
}

/// A little-endian field, as the Windows picture formats store their headers.
fn read_le_u32(bytes: &[u8], offset: usize) -> Option<u32> {
    let slice = bytes.get(offset..offset.checked_add(4)?)?;
    Some(u32::from_le_bytes([slice[0], slice[1], slice[2], slice[3]]))
}

fn read_u32(bytes: &[u8], offset: usize) -> Option<u32> {
    let slice = bytes.get(offset..offset.checked_add(4)?)?;
    Some(u32::from_be_bytes([slice[0], slice[1], slice[2], slice[3]]))
}

fn read_u64(bytes: &[u8], offset: usize) -> Option<u64> {
    let slice = bytes.get(offset..offset.checked_add(8)?)?;
    Some(u64::from_be_bytes([
        slice[0], slice[1], slice[2], slice[3], slice[4], slice[5], slice[6], slice[7],
    ]))
}

#[cfg(test)]
mod tests {
    use super::*;

    /// An eight-bit DIB whose rows are run-length packed, as Windows writes one: the pixels have to
    /// come back through the BMP the decoder rebuilds, not as the file's icon.
    #[test]
    fn decodes_a_run_length_dib() {
        let width = 4u32;
        let height = 2u32;
        let mut dib = Vec::new();

        dib.extend_from_slice(&40u32.to_le_bytes());
        dib.extend_from_slice(&width.to_le_bytes());
        dib.extend_from_slice(&height.to_le_bytes());
        dib.extend_from_slice(&1u16.to_le_bytes());
        dib.extend_from_slice(&8u16.to_le_bytes());
        dib.extend_from_slice(&1u32.to_le_bytes());
        dib.extend_from_slice(&0u32.to_le_bytes());
        dib.extend_from_slice(&[0; 8]);
        dib.extend_from_slice(&2u32.to_le_bytes());
        dib.extend_from_slice(&0u32.to_le_bytes());

        // Two entries: black, then red.
        dib.extend_from_slice(&[0, 0, 0, 0, 255, 0, 0, 0]);

        // The bottom row is four red pixels; the top row is a literal run of black and red.
        dib.extend_from_slice(&[4, 1, 0, 0]);
        dib.extend_from_slice(&[0, 2, 0, 1, 0, 0]);

        let bmp = dib_image(&dib).expect("the DIB becomes a BMP");
        let image = decode_bytes(&bmp, ImageFormat::Bmp).expect("the BMP decodes");

        assert_eq!((image.width(), image.height()), (width, height));
        assert_eq!(image.to_rgba8().get_pixel(0, 0).0, [0, 0, 0, 255]);
    }

    #[test]
    fn decodes_a_paletted_pcx() {
        let mut pcx = vec![0_u8; 128];
        pcx[0] = 0x0A;
        pcx[2] = 0;
        pcx[3] = 8;
        pcx[8] = 1;
        pcx[10] = 1;
        pcx[65] = 1;
        pcx[66] = 2;
        pcx.extend_from_slice(&[0, 1, 1, 0]);

        let mut tail = vec![0_u8; 769];
        tail[0] = 0x0C;
        tail[1 + 3..1 + 6].copy_from_slice(&[255, 0, 0]);
        pcx.extend_from_slice(&tail);

        let image = pcx_image(&pcx).expect("the PCX decodes").to_rgba8();
        assert_eq!((image.width(), image.height()), (2, 2));
        assert_eq!(image.get_pixel(0, 0).0, [0, 0, 0, 255]);
        assert_eq!(image.get_pixel(1, 0).0, [255, 0, 0, 255]);
    }

    #[test]
    fn unpacks_literal_and_repeated_runs() {
        // Row one: a literal run of three bytes, then one byte repeated three times.
        // Row two: a single literal byte, padded to the row width.
        let packed = [0x02, 10, 20, 30, 0xfe, 40, 0x00, 50];
        let (plane, used) = unpack_rows(&packed, &[6, 2], 5).expect("the rows decode");

        assert_eq!(used, packed.len());
        assert_eq!(plane, vec![10, 20, 30, 40, 40, 50, 0, 0, 0, 0]);
    }
}
