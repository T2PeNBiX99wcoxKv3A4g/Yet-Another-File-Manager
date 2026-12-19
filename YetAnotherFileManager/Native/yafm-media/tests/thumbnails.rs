use std::io::Write;
use std::mem::MaybeUninit;
use std::path::Path;

use flate2::write::GzEncoder;
use flate2::Compression;
use image::codecs::gif::{GifEncoder, Repeat};
use image::{Delay, DynamicImage, Frame, Rgba, RgbaImage};
use libwebp_sys::{
    VP8StatusCode, WebPAnimDecoderDelete, WebPAnimDecoderGetInfo, WebPAnimDecoderNewInternal,
    WebPAnimDecoderOptions, WebPAnimDecoderOptionsInitInternal, WebPAnimInfo, WebPData,
    WebPDecodeRGBA, WebPFree, WebPGetFeatures, WEBP_DEMUX_ABI_VERSION,
};
use tempfile::TempDir;
use yafm_media::thumbnail_webp;

struct WebpInfo {
    width: u32,
    height: u32,
    has_animation: bool,
    frames: u32,
    loop_count: u32,
}

fn webp_info(bytes: &[u8]) -> WebpInfo {
    assert!(bytes.len() >= 12);
    assert_eq!(&bytes[0..4], b"RIFF");
    assert_eq!(&bytes[8..12], b"WEBP");

    let mut features = MaybeUninit::zeroed();
    let status = unsafe { WebPGetFeatures(bytes.as_ptr(), bytes.len(), features.as_mut_ptr()) };
    assert_eq!(status, VP8StatusCode::VP8_STATUS_OK);
    let features = unsafe { features.assume_init() };
    let has_animation = features.has_animation == 1;

    let mut frames = 1;
    let mut loop_count = 0;
    if has_animation {
        unsafe {
            let mut options = MaybeUninit::<WebPAnimDecoderOptions>::zeroed();
            assert_ne!(
                WebPAnimDecoderOptionsInitInternal(
                    options.as_mut_ptr(),
                    WEBP_DEMUX_ABI_VERSION as i32
                ),
                0
            );
            let options = options.assume_init();
            let data = WebPData {
                bytes: bytes.as_ptr(),
                size: bytes.len(),
            };
            let decoder =
                WebPAnimDecoderNewInternal(&data, &options, WEBP_DEMUX_ABI_VERSION as i32);
            assert!(!decoder.is_null());
            let mut info = WebPAnimInfo::default();
            assert_ne!(WebPAnimDecoderGetInfo(decoder, &mut info), 0);
            frames = info.frame_count;
            loop_count = info.loop_count;
            WebPAnimDecoderDelete(decoder);
        }
    }

    WebpInfo {
        width: features.width as u32,
        height: features.height as u32,
        has_animation,
        frames,
        loop_count,
    }
}

fn decode_rgba(bytes: &[u8]) -> (u32, u32, Vec<u8>) {
    let mut width = 0_i32;
    let mut height = 0_i32;
    let pointer = unsafe { WebPDecodeRGBA(bytes.as_ptr(), bytes.len(), &mut width, &mut height) };
    assert!(!pointer.is_null());
    let length = width as usize * height as usize * 4;
    let data = unsafe { std::slice::from_raw_parts(pointer, length) }.to_vec();
    unsafe { WebPFree(pointer as *mut _) };
    (width as u32, height as u32, data)
}

fn alpha_at(data: &[u8], width: u32, x: u32, y: u32) -> u8 {
    data[((y * width + x) * 4 + 3) as usize]
}

fn temp_dir() -> TempDir {
    tempfile::tempdir().expect("temp dir")
}

#[test]
fn png_thumbnail_is_static_webp_with_transparency() {
    let dir = temp_dir();
    let path = dir.path().join("alpha.png");

    let mut image = RgbaImage::from_pixel(80, 40, Rgba([0, 0, 0, 0]));
    for y in 0..40 {
        for x in 40..80 {
            image.put_pixel(x, y, Rgba([255, 0, 0, 128]));
        }
    }
    DynamicImage::ImageRgba8(image)
        .save(&path)
        .expect("write png");

    let bytes = thumbnail_webp(&path, 40).expect("png thumbnail");
    let info = webp_info(&bytes);
    assert!(!info.has_animation);
    assert_eq!((info.width, info.height), (40, 20));

    let (width, height, pixels) = decode_rgba(&bytes);
    assert_eq!((width, height), (40, 20));
    assert_eq!(alpha_at(&pixels, width, 0, 10), 0);
    assert_eq!(alpha_at(&pixels, width, width - 1, height / 2), 128);

    // The static WebP decoder round-trips the same bytes.
    let webp_path = dir.path().join("alpha.webp");
    std::fs::write(&webp_path, &bytes).expect("write webp");
    let again = thumbnail_webp(&webp_path, 64).expect("static webp thumbnail");
    let info = webp_info(&again);
    assert!(!info.has_animation);
    assert!(info.width <= 64 && info.height <= 64);
}

#[test]
fn svg_and_svgz_render_to_size_with_alpha() {
    let dir = temp_dir();
    let svg = r##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 100 50">
        <rect x="50" width="50" height="50" fill="#00ff00"/>
    </svg>"##;

    let path = dir.path().join("sample.svg");
    std::fs::write(&path, svg).expect("write svg");
    let bytes = thumbnail_webp(&path, 64).expect("svg thumbnail");
    let info = webp_info(&bytes);
    assert!(!info.has_animation);
    assert_eq!((info.width, info.height), (64, 32));

    let (width, height, pixels) = decode_rgba(&bytes);
    assert_eq!(alpha_at(&pixels, width, 0, 0), 0);
    assert_eq!(alpha_at(&pixels, width, width - 1, height / 2), 255);

    let svgz_path = dir.path().join("sample.svgz");
    let mut encoder = GzEncoder::new(Vec::new(), Compression::default());
    encoder.write_all(svg.as_bytes()).expect("gzip svg");
    std::fs::write(&svgz_path, encoder.finish().expect("gzip finish")).expect("write svgz");

    let bytes = thumbnail_webp(&svgz_path, 32).expect("svgz thumbnail");
    let info = webp_info(&bytes);
    assert!(!info.has_animation);
    assert_eq!((info.width, info.height), (32, 16));
}

fn write_animated_gif(path: &Path) {
    let mut cursor = std::io::Cursor::new(Vec::new());
    let mut encoder = GifEncoder::new_with_speed(&mut cursor, 10);
    encoder.set_repeat(Repeat::Infinite).expect("set repeat");
    let red = RgbaImage::from_pixel(32, 24, Rgba([255, 0, 0, 255]));
    let blue = RgbaImage::from_pixel(32, 24, Rgba([0, 0, 255, 255]));
    let delay = Delay::from_numer_denom_ms(120, 1);
    encoder
        .encode_frames([
            Frame::from_parts(red, 0, 0, delay),
            Frame::from_parts(blue, 0, 0, delay),
        ])
        .expect("encode gif");
    drop(encoder);
    let bytes = cursor.into_inner();
    std::fs::write(path, bytes).expect("write gif");
}

#[test]
fn animated_gif_and_webp_stay_animated() {
    let dir = temp_dir();
    let gif_path = dir.path().join("anim.gif");
    write_animated_gif(&gif_path);

    let bytes = thumbnail_webp(&gif_path, 16).expect("gif thumbnail");
    let info = webp_info(&bytes);
    assert!(info.has_animation);
    assert_eq!(info.frames, 2);
    assert_eq!(info.loop_count, 0);
    assert!(info.width <= 16 && info.height <= 16);

    // Feed the animated WebP back through the animated WebP decoder.
    let webp_path = dir.path().join("anim.webp");
    std::fs::write(&webp_path, &bytes).expect("write webp");
    let again = thumbnail_webp(&webp_path, 20).expect("webp thumbnail");
    let info = webp_info(&again);
    assert!(info.has_animation);
    assert_eq!(info.frames, 2);
    assert!(info.width <= 20 && info.height <= 20);
}

fn crc32(data: &[u8]) -> u32 {
    let mut crc = 0xFFFF_FFFF_u32;
    for byte in data {
        crc ^= u32::from(*byte);
        for _ in 0..8 {
            crc = if crc & 1 != 0 {
                (crc >> 1) ^ 0xEDB8_8320
            } else {
                crc >> 1
            };
        }
    }
    !crc
}

fn png_chunk(out: &mut Vec<u8>, kind: &[u8; 4], data: &[u8]) {
    out.extend_from_slice(&(data.len() as u32).to_be_bytes());
    out.extend_from_slice(kind);
    out.extend_from_slice(data);
    let mut crc_input = kind.to_vec();
    crc_input.extend_from_slice(data);
    out.extend_from_slice(&crc32(&crc_input).to_be_bytes());
}

fn apng_frame(color: [u8; 4]) -> Vec<u8> {
    let mut raw = Vec::new();
    for _ in 0..2 {
        raw.push(0);
        raw.extend_from_slice(&color);
        raw.extend_from_slice(&color);
    }
    let mut encoder = flate2::write::ZlibEncoder::new(Vec::new(), Compression::default());
    encoder.write_all(&raw).expect("deflate apng frame");
    encoder.finish().expect("finish apng frame")
}

fn write_apng(path: &Path) {
    let mut png = b"\x89PNG\r\n\x1a\n".to_vec();

    let mut ihdr = Vec::new();
    ihdr.extend_from_slice(&2_u32.to_be_bytes());
    ihdr.extend_from_slice(&2_u32.to_be_bytes());
    ihdr.extend_from_slice(&[8, 6, 0, 0, 0]);
    png_chunk(&mut png, b"IHDR", &ihdr);
    png_chunk(&mut png, b"acTL", &[0, 0, 0, 2, 0, 0, 0, 0]);

    let frame_control = |sequence: u32| {
        let mut data = Vec::new();
        data.extend_from_slice(&sequence.to_be_bytes());
        data.extend_from_slice(&2_u32.to_be_bytes());
        data.extend_from_slice(&2_u32.to_be_bytes());
        data.extend_from_slice(&0_u32.to_be_bytes());
        data.extend_from_slice(&0_u32.to_be_bytes());
        data.extend_from_slice(&10_u16.to_be_bytes());
        data.extend_from_slice(&100_u16.to_be_bytes());
        data.extend_from_slice(&[0, 0]);
        data
    };

    png_chunk(&mut png, b"fcTL", &frame_control(0));
    png_chunk(&mut png, b"IDAT", &apng_frame([255, 0, 0, 255]));

    png_chunk(&mut png, b"fcTL", &frame_control(1));
    let mut fdat = Vec::new();
    fdat.extend_from_slice(&2_u32.to_be_bytes());
    fdat.extend_from_slice(&apng_frame([0, 0, 255, 255]));
    png_chunk(&mut png, b"fdAT", &fdat);
    png_chunk(&mut png, b"IEND", &[]);

    std::fs::write(path, png).expect("write apng");
}

#[test]
fn animated_apng_becomes_animated_webp() {
    let dir = temp_dir();
    let path = dir.path().join("anim.png");
    write_apng(&path);

    let bytes = thumbnail_webp(&path, 16).expect("apng thumbnail");
    let info = webp_info(&bytes);
    assert!(info.has_animation);
    assert_eq!(info.frames, 2);
    assert_eq!((info.width, info.height), (2, 2));
}

#[test]
fn decodes_avif_through_the_pure_rust_heif_decoder() {
    let path = Path::new(env!("CARGO_MANIFEST_DIR")).join("tests/fixtures/white_1x1.avif");
    let bytes = thumbnail_webp(&path, 64).expect("avif thumbnail");
    let info = webp_info(&bytes);
    assert!(!info.has_animation);
    assert!(info.width <= 64 && info.height <= 64);
    let (width, height, pixels) = decode_rgba(&bytes);
    assert_eq!((width, height), (info.width, info.height));
    assert!(pixels
        .chunks_exact(4)
        .all(|pixel| pixel[3] == 255 && pixel[0] >= 250 && pixel[1] >= 250 && pixel[2] >= 250));
}

#[test]
fn cur_cursor_thumbnail_decodes_a_png_cursor_with_large_hotspots() {
    let dir = temp_dir();
    let path = dir.path().join("pointer.cur");

    let image = RgbaImage::from_pixel(32, 16, Rgba([255, 0, 0, 255]));
    let mut png = Vec::new();
    DynamicImage::ImageRgba8(image)
        .write_to(&mut std::io::Cursor::new(&mut png), image::ImageFormat::Png)
        .expect("encode cursor png");

    let mut cur = Vec::new();
    cur.extend_from_slice(&0u16.to_le_bytes());
    cur.extend_from_slice(&2u16.to_le_bytes());
    cur.extend_from_slice(&1u16.to_le_bytes());
    cur.extend_from_slice(&[32, 16, 0, 0]);
    cur.extend_from_slice(&300u16.to_le_bytes());
    cur.extend_from_slice(&400u16.to_le_bytes());
    cur.extend_from_slice(&(png.len() as u32).to_le_bytes());
    cur.extend_from_slice(&22u32.to_le_bytes());
    cur.extend_from_slice(&png);
    std::fs::write(&path, cur).expect("write cursor");

    let bytes = thumbnail_webp(&path, 16).expect("cur thumbnail");
    let info = webp_info(&bytes);
    assert!(!info.has_animation);
    assert_eq!((info.width, info.height), (16, 8));

    let (width, height, pixels) = decode_rgba(&bytes);
    assert_eq!((width, height), (16, 8));
    assert!(pixels.chunks_exact(4).all(|pixel| pixel == [255, 0, 0, 255]));
}

#[test]
fn corrupt_and_missing_inputs_return_none() {
    let dir = temp_dir();
    for extension in [
        "png", "jpg", "gif", "webp", "svg", "svgz", "avif", "heic", "psd", "pcx", "ico", "cur",
    ] {
        let path = dir.path().join(format!("broken.{extension}"));
        std::fs::write(&path, b"not an image").expect("write broken fixture");
        assert!(thumbnail_webp(&path, 64).is_none(), "broken .{extension}");
    }
    assert!(thumbnail_webp(&dir.path().join("missing.png"), 64).is_none());
}

#[test]
fn clamps_requested_size() {
    let dir = temp_dir();
    let path = dir.path().join("tiny.svg");
    std::fs::write(
        &path,
        r#"<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"><rect width="4" height="4" fill="red"/></svg>"#,
    )
    .expect("write svg");

    let bytes = thumbnail_webp(&path, 0).expect("small clamp");
    let info = webp_info(&bytes);
    assert_eq!((info.width, info.height), (16, 16));

    let bytes = thumbnail_webp(&path, 4096).expect("large clamp");
    let info = webp_info(&bytes);
    assert_eq!((info.width, info.height), (1024, 1024));
}
