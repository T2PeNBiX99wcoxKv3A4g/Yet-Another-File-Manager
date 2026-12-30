use std::io::Cursor;
use std::path::Path;

use image::codecs::gif::{GifEncoder, Repeat};
use image::{Delay, DynamicImage, Frame, ImageFormat, ImageReader, Rgba, RgbaImage};
use tempfile::TempDir;
use yafm_media::{image_png, thumbnail_webp};

fn temp_dir() -> TempDir {
    tempfile::tempdir().expect("temp dir")
}

fn decode_png(bytes: &[u8]) -> RgbaImage {
    let image = ImageReader::with_format(Cursor::new(bytes), ImageFormat::Png)
        .decode()
        .expect("decode copied png");
    image.to_rgba8()
}

#[test]
fn png_copy_keeps_full_size_and_alpha() {
    let dir = temp_dir();
    let path = dir.path().join("alpha.png");
    let mut source = RgbaImage::from_pixel(120, 80, Rgba([0, 0, 0, 0]));
    for y in 0..40 {
        for x in 0..60 {
            source.put_pixel(x, y, Rgba([10, 20, 30, 128]));
        }
    }
    DynamicImage::ImageRgba8(source)
        .save(&path)
        .expect("write png");

    let bytes = image_png(&path).expect("copy png");
    assert!(bytes.starts_with(b"\x89PNG\r\n\x1a\n"));

    let image = decode_png(&bytes);
    assert_eq!(image.dimensions(), (120, 80));
    assert_eq!(image.get_pixel(10, 10), &Rgba([10, 20, 30, 128]));
    assert_eq!(image.get_pixel(100, 60)[3], 0);
}

#[test]
fn svg_copy_keeps_native_size_instead_of_enlarging() {
    let dir = temp_dir();
    let path = dir.path().join("sample.svg");
    let svg = r##"<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50">
        <rect x="50" width="50" height="50" fill="#00ff00"/>
    </svg>"##;
    std::fs::write(&path, svg).expect("write svg");

    let bytes = image_png(&path).expect("copy svg");
    let image = decode_png(&bytes);
    assert_eq!(image.dimensions(), (100, 50));
    assert_eq!(image.get_pixel(25, 25)[3], 0);
    assert_eq!(image.get_pixel(75, 25), &Rgba([0, 255, 0, 255]));
}

fn write_animated_gif(path: &Path) {
    let mut cursor = Cursor::new(Vec::new());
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
    std::fs::write(path, cursor.into_inner()).expect("write gif");
}

#[test]
fn gif_copy_uses_the_first_frame_at_full_size() {
    let dir = temp_dir();
    let path = dir.path().join("anim.gif");
    write_animated_gif(&path);

    let bytes = image_png(&path).expect("copy gif");
    let image = decode_png(&bytes);
    assert_eq!(image.dimensions(), (32, 24));
    assert_eq!(image.get_pixel(0, 0)[0], 255);
    assert_eq!(image.get_pixel(0, 0)[2], 0);
}

#[test]
fn animated_webp_copy_uses_the_first_frame_at_full_size() {
    let dir = temp_dir();
    let gif_path = dir.path().join("anim.gif");
    write_animated_gif(&gif_path);
    let webp = thumbnail_webp(&gif_path, 32).expect("animated webp");
    let path = dir.path().join("anim.webp");
    std::fs::write(&path, webp).expect("write webp");

    let bytes = image_png(&path).expect("copy webp");
    let image = decode_png(&bytes);
    assert_eq!(image.dimensions(), (32, 24));
    assert_eq!(image.get_pixel(0, 0)[0], 255);
    assert_eq!(image.get_pixel(0, 0)[2], 0);
}

#[test]
fn copy_reports_missing_and_failed_files() {
    let dir = temp_dir();
    assert!(image_png(&dir.path().join("missing.png")).is_none());

    let broken = dir.path().join("broken.png");
    std::fs::write(&broken, b"not a picture").expect("write broken");
    assert!(image_png(&broken).is_none());
}
