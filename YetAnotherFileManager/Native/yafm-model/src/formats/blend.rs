//! Embedded preview extraction from Blender `.blend` files.
//!
//! Blender stores its file-browser thumbnail in a `TEST` block after the `REND` blocks: a pair of
//! signed 32-bit width and height followed by bottom-up raw RGBA8 pixels. The block lives before
//! the scene data, so only the header and the first blocks need reading. Uncompressed files are
//! skipped with seeks; gzip and zstd compressed files are streamed and stop as soon as the `TEST`
//! block is found.

use std::fs::File;
use std::io::{self, BufReader, Read, Seek, SeekFrom};
use std::path::Path;

use flate2::read::GzDecoder;

use crate::formats::blend_geometry;
use crate::formats::invalid;
use crate::render::encode_rgba_png;
use crate::{Probe, Result};

const MAX_PREVIEW_EDGE: i32 = 4096;
const MAX_SKIP_BYTES: u64 = 512 * 1024 * 1024;

#[derive(Clone, Copy)]
enum HeaderKind {
    Legacy { pointer64: bool, big_endian: bool },
    Large,
}

struct Header {
    kind: HeaderKind,
}

impl Header {
    fn big_endian(&self) -> bool {
        matches!(
            self.kind,
            HeaderKind::Legacy {
                big_endian: true,
                ..
            }
        )
    }

    fn block_header_len(&self) -> usize {
        match self.kind {
            HeaderKind::Legacy { pointer64: false, .. } => 20,
            HeaderKind::Legacy { pointer64: true, .. } => 24,
            HeaderKind::Large => 32,
        }
    }
}

enum Source {
    File(File),
    Stream(Box<dyn Read>),
}

impl Read for Source {
    fn read(&mut self, buffer: &mut [u8]) -> io::Result<usize> {
        match self {
            Self::File(file) => file.read(buffer),
            Self::Stream(stream) => stream.read(buffer),
        }
    }
}

impl Source {
    fn skip(&mut self, mut length: u64) -> io::Result<()> {
        if let Self::File(file) = self {
            file.seek(SeekFrom::Current(length as i64))?;
            return Ok(());
        }

        let mut buffer = [0_u8; 8192];
        while length > 0 {
            let count = (length as usize).min(buffer.len());
            let read = self.read(&mut buffer[..count])?;
            if read == 0 {
                return Err(io::Error::new(
                    io::ErrorKind::UnexpectedEof,
                    "the compressed blend file ended before its preview block",
                ));
            }
            length -= read as u64;
        }
        Ok(())
    }
}

fn open_source(path: &Path) -> Result<Source> {
    let mut file = File::open(path)?;
    let mut magic = [0_u8; 4];
    let read = file.read(&mut magic)?;
    file.seek(SeekFrom::Start(0))?;

    if read >= 4 && magic == [0x28, 0xb5, 0x2f, 0xfd] {
        let decoder = zstd::stream::read::Decoder::new(BufReader::new(file))?;
        return Ok(Source::Stream(Box::new(decoder)));
    }
    if read >= 2 && magic[0] == 0x1f && magic[1] == 0x8b {
        return Ok(Source::Stream(Box::new(GzDecoder::new(BufReader::new(file)))));
    }
    if read >= 4 && &magic == b"BLEN" {
        return Ok(Source::File(file));
    }
    Err(invalid("not a Blender .blend file"))
}

fn ascii_digits(bytes: &[u8]) -> bool {
    bytes.iter().all(|byte| byte.is_ascii_digit())
}

fn read_header(source: &mut Source) -> Result<Header> {
    let mut first = [0_u8; 12];
    source
        .read_exact(&mut first)
        .map_err(|_| invalid("not a Blender .blend file"))?;
    if &first[..7] != b"BLENDER" {
        return Err(invalid("not a Blender .blend file"));
    }

    if first[7] == b'-' || first[7] == b'_' {
        let pointer64 = first[7] == b'-';
        let big_endian = match first[8] {
            b'v' => false,
            b'V' => true,
            _ => return Err(invalid("invalid Blender endianness marker")),
        };
        if !ascii_digits(&first[9..12]) {
            return Err(invalid("invalid Blender version marker"));
        }
        return Ok(Header {
            kind: HeaderKind::Legacy {
                pointer64,
                big_endian,
            },
        });
    }

    // Blender file format 1: "BLENDER" + "17-01" + "v" + 4 version digits (17-byte header).
    if &first[7..9] == b"17" && first[9] == b'-' && &first[10..12] == b"01" {
        let mut rest = [0_u8; 5];
        source
            .read_exact(&mut rest)
            .map_err(|_| invalid("truncated Blender file header"))?;
        if rest[0] != b'v' || !ascii_digits(&rest[1..]) {
            return Err(invalid("invalid Blender version marker"));
        }
        return Ok(Header {
            kind: HeaderKind::Large,
        });
    }

    Err(invalid("unsupported Blender file header"))
}

fn read_block_header(source: &mut Source, header: &Header) -> Result<Option<([u8; 4], u64)>> {
    let mut buffer = [0_u8; 32];
    let length = header.block_header_len();
    match source.read_exact(&mut buffer[..length]) {
        Ok(()) => {}
        Err(error) if error.kind() == io::ErrorKind::UnexpectedEof => return Ok(None),
        Err(error) => return Err(error.into()),
    }

    let code = [buffer[0], buffer[1], buffer[2], buffer[3]];
    let big_endian = header.big_endian();
    let block_length = match header.kind {
        HeaderKind::Legacy { .. } => {
            let raw = [buffer[4], buffer[5], buffer[6], buffer[7]];
            let signed = if big_endian {
                i32::from_be_bytes(raw)
            } else {
                i32::from_le_bytes(raw)
            };
            if signed < 0 {
                return Err(invalid("negative Blender block length"));
            }
            signed as u64
        }
        HeaderKind::Large => {
            let raw: [u8; 8] = buffer[16..24].try_into().expect("fixed slice");
            let value = u64::from_le_bytes(raw);
            if value > i64::MAX as u64 {
                return Err(invalid("Blender block length is out of range"));
            }
            value
        }
    };

    Ok(Some((code, block_length)))
}

fn read_preview(source: &mut Source, big_endian: bool, length: u64) -> Result<(u32, u32, Vec<u8>)> {
    if !(8..=(8 + (MAX_PREVIEW_EDGE as u64) * (MAX_PREVIEW_EDGE as u64) * 4)).contains(&length) {
        return Err(invalid("the Blender preview block has an invalid size"));
    }

    let mut dimensions = [0_u8; 8];
    source
        .read_exact(&mut dimensions)
        .map_err(|_| invalid("the Blender preview dimensions are truncated"))?;
    let width_bytes: [u8; 4] = dimensions[0..4].try_into().expect("fixed slice");
    let height_bytes: [u8; 4] = dimensions[4..8].try_into().expect("fixed slice");
    let (width, height) = if big_endian {
        (i32::from_be_bytes(width_bytes), i32::from_be_bytes(height_bytes))
    } else {
        (i32::from_le_bytes(width_bytes), i32::from_le_bytes(height_bytes))
    };
    if width <= 0 || height <= 0 || width > MAX_PREVIEW_EDGE || height > MAX_PREVIEW_EDGE {
        return Err(invalid("the Blender preview dimensions are invalid"));
    }

    let pixel_bytes = width as u64 * height as u64 * 4;
    if length - 8 != pixel_bytes {
        return Err(invalid("the Blender preview pixel data has the wrong size"));
    }

    let width = width as usize;
    let height = height as usize;
    let mut pixels = vec![0_u8; pixel_bytes as usize];
    source
        .read_exact(&mut pixels)
        .map_err(|_| invalid("the Blender preview pixels are truncated"))?;

    // Blender writes the rows bottom-up; flip them so callers get a top-down image.
    let mut flipped = vec![0_u8; pixels.len()];
    let row_bytes = width * 4;
    for row in 0..height {
        let source_start = (height - 1 - row) * row_bytes;
        let target_start = row * row_bytes;
        flipped[target_start..target_start + row_bytes]
            .copy_from_slice(&pixels[source_start..source_start + row_bytes]);
    }

    Ok((width as u32, height as u32, flipped))
}

fn extract_preview(path: &Path) -> Result<(u32, u32, Vec<u8>)> {
    let mut source = open_source(path)?;
    let header = read_header(&mut source)?;
    let mut skipped: u64 = 0;

    loop {
        let Some((code, length)) = read_block_header(&mut source, &header)? else {
            return Err(invalid("the Blender file has no embedded preview"));
        };

        match &code {
            b"TEST" => return read_preview(&mut source, header.big_endian(), length),
            b"ENDB" => return Err(invalid("the Blender file has no embedded preview")),
            _ => {
                skipped = skipped.saturating_add(length);
                if skipped > MAX_SKIP_BYTES {
                    return Err(invalid("the Blender file has no preview near its start"));
                }
                source.skip(length)?;
            }
        }
    }
}

fn sample(pixels: &[u8], width: usize, height: usize, x: usize, y: usize) -> [f32; 4] {
    let offset = (y.min(height - 1) * width + x.min(width - 1)) * 4;
    let alpha = pixels[offset + 3] as f32 / 255.0;
    [
        pixels[offset] as f32 / 255.0 * alpha,
        pixels[offset + 1] as f32 / 255.0 * alpha,
        pixels[offset + 2] as f32 / 255.0 * alpha,
        alpha,
    ]
}

/// Bilinear resize with premultiplied alpha, keeping straight RGBA in the output.
fn resize_rgba(pixels: &[u8], source_width: u32, source_height: u32, width: u32, height: u32) -> Vec<u8> {
    let sw = source_width as usize;
    let sh = source_height as usize;
    let dw = width as usize;
    let dh = height as usize;
    let mut output = vec![0_u8; dw * dh * 4];

    for y in 0..dh {
        let source_y = ((y as f32 + 0.5) * sh as f32 / dh as f32 - 0.5)
            .clamp(0.0, (sh - 1) as f32);
        let y0 = source_y.floor() as usize;
        let y1 = (y0 + 1).min(sh - 1);
        let ty = source_y - y0 as f32;

        for x in 0..dw {
            let source_x = ((x as f32 + 0.5) * sw as f32 / dw as f32 - 0.5)
                .clamp(0.0, (sw - 1) as f32);
            let x0 = source_x.floor() as usize;
            let x1 = (x0 + 1).min(sw - 1);
            let tx = source_x - x0 as f32;

            let top_left = sample(pixels, sw, sh, x0, y0);
            let top_right = sample(pixels, sw, sh, x1, y0);
            let bottom_left = sample(pixels, sw, sh, x0, y1);
            let bottom_right = sample(pixels, sw, sh, x1, y1);

            let mut result = [0.0_f32; 4];
            for channel in 0..4 {
                let top = top_left[channel] * (1.0 - tx) + top_right[channel] * tx;
                let bottom = bottom_left[channel] * (1.0 - tx) + bottom_right[channel] * tx;
                result[channel] = top * (1.0 - ty) + bottom * ty;
            }

            let alpha = result[3].clamp(0.0, 1.0);
            let offset = (y * dw + x) * 4;
            if alpha > 1e-6 {
                output[offset] = ((result[0] / alpha).clamp(0.0, 1.0) * 255.0 + 0.5) as u8;
                output[offset + 1] = ((result[1] / alpha).clamp(0.0, 1.0) * 255.0 + 0.5) as u8;
                output[offset + 2] = ((result[2] / alpha).clamp(0.0, 1.0) * 255.0 + 0.5) as u8;
                output[offset + 3] = (alpha * 255.0 + 0.5) as u8;
            }
        }
    }

    output
}

pub(crate) fn probe(path: &Path) -> Result<Probe> {
    if let Ok(info) = blend_geometry::probe(path) {
        return Ok(info);
    }
    let _ = extract_preview(path)?;
    Ok(Probe {
        format: "blend".to_string(),
        meshes: 0,
        vertices: 0,
        triangles: 0,
        materials: 0,
        animations: 0,
        width: 0.0,
        height: 0.0,
        depth: 0.0,
    })
}

pub(crate) fn glb(path: &Path) -> Result<Vec<u8>> {
    blend_geometry::glb(path)
}

pub(crate) fn thumbnail_png(path: &Path, size: u32) -> Result<Vec<u8>> {
    let size = size.clamp(16, 1024);
    let (source_width, source_height, pixels) = extract_preview(path)?;
    let scale = (size as f64 / source_width as f64).min(size as f64 / source_height as f64);
    let width = ((source_width as f64 * scale).round() as u32).clamp(1, size);
    let height = ((source_height as f64 * scale).round() as u32).clamp(1, size);
    let resized = if width == source_width && height == source_height {
        pixels
    } else {
        resize_rgba(&pixels, source_width, source_height, width, height)
    };

    let mut canvas = vec![0_u8; (size * size * 4) as usize];
    let left = ((size - width) / 2) as usize;
    let top = ((size - height) / 2) as usize;
    let target_stride = size as usize * 4;
    let source_stride = width as usize * 4;
    for row in 0..height as usize {
        let target = (top + row) * target_stride + left * 4;
        let source = row * source_stride;
        canvas[target..target + source_stride]
            .copy_from_slice(&resized[source..source + source_stride]);
    }

    encode_rgba_png(&canvas, size, size)
}
