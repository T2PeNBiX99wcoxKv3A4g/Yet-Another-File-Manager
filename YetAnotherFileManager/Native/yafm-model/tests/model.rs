use std::path::{Path, PathBuf};

use yafm_model::{parse_file, probe, thumbnail_png};

fn fixture(name: &str) -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests/fixtures")
        .join(name)
}

fn decode_png(png: &[u8]) -> (u32, u32, Vec<u8>) {
    assert_eq!(&png[..8], b"\x89PNG\r\n\x1a\n", "PNG signature");
    let decoder = png::Decoder::new(std::io::Cursor::new(png));
    let mut reader = decoder.read_info().expect("PNG header");
    let (width, height) = {
        let info = reader.info();
        (info.width, info.height)
    };
    let mut pixels = vec![0_u8; reader.output_buffer_size().unwrap_or(0)];
    let frame = reader.next_frame(&mut pixels).expect("PNG pixels");
    assert!(matches!(
        frame.color_type,
        png::ColorType::Rgb | png::ColorType::Rgba
    ));
    pixels.truncate(frame.buffer_size());
    (width, height, pixels)
}

fn temp_dir(tag: &str) -> PathBuf {
    let directory = std::env::temp_dir().join(format!("yafm-model-{tag}-{}", std::process::id()));
    std::fs::create_dir_all(&directory).expect("temp dir");
    directory
}

#[test]
fn probes_all_supported_formats() {
    let cases: &[(&str, &str, u32, u64, u64, u32, u32)] = &[
        ("sample.stl", "stl", 1, 18, 6, 0, 0),
        ("sample_ascii.stl", "stl", 1, 12, 4, 0, 0),
        ("sample.obj", "obj", 1, 8, 12, 1, 0),
        ("sample.ply", "ply", 1, 8, 12, 0, 0),
        ("sample_ascii.ply", "ply", 1, 4, 4, 0, 0),
        ("sample_be.ply", "ply", 1, 5, 6, 0, 0),
        ("sample.gltf", "gltf", 1, 8, 12, 1, 0),
        ("sample.glb", "glb", 2, 12, 16, 1, 0),
        ("sample.3mf", "3mf", 1, 16, 24, 1, 0),
        ("sample.off", "off", 1, 6, 8, 0, 0),
        ("sample.fbx", "fbx", 1, 8, 12, 1, 0),
        ("sample_ascii.fbx", "fbx", 1, 8, 12, 1, 0),
        ("sample.dae", "dae", 1, 9, 6, 1, 0),
        ("sample.3ds", "3ds", 1, 5, 6, 1, 0),
        ("sample.amf", "amf", 2, 10, 12, 1, 0),
    ];
    for &(file, format, meshes, vertices, triangles, materials, animations) in cases {
        let path = fixture(file);
        let info = probe(&path).unwrap_or_else(|error| panic!("{file}: {error}"));
        assert_eq!(info.format, format, "{file} format");
        assert_eq!(info.meshes, meshes, "{file} meshes");
        assert_eq!(info.vertices, vertices, "{file} vertices");
        assert_eq!(info.triangles, triangles, "{file} triangles");
        assert_eq!(info.materials, materials, "{file} materials");
        assert_eq!(info.animations, animations, "{file} animations");
        assert!(info.width > 0.0 && info.height > 0.0 && info.depth > 0.0, "{file} extents");
        assert!(info.width.is_finite() && info.height.is_finite() && info.depth.is_finite());
    }
}

#[test]
fn material_colors_are_parsed() {
    let expect = |file: &str, expected: [f32; 4]| {
        let scene = parse_file(&fixture(file)).unwrap();
        assert_eq!(scene.materials.len(), 1, "{file} materials");
        let actual = scene.materials[0];
        for channel in 0..4 {
            assert!(
                (actual[channel] - expected[channel]).abs() < 0.02,
                "{file} channel {channel}: {actual:?} vs {expected:?}"
            );
        }
    };
    expect("sample.obj", [0.85, 0.30, 0.12, 1.0]);
    expect("sample.gltf", [0.1, 0.65, 0.6, 1.0]);
    expect("sample.glb", [0.55, 0.25, 0.85, 1.0]);
    expect("sample.3mf", [0xf2 as f32 / 255.0, 0xc2 as f32 / 255.0, 0x30 as f32 / 255.0, 1.0]);
    expect("sample.dae", [0.92, 0.45, 0.10, 1.0]);
    expect("sample.3ds", [0.22, 0.68, 0.28, 1.0]);
    expect("sample.amf", [0.9, 0.35, 0.3, 1.0]);
    expect("sample.fbx", [0.85, 0.2, 0.55, 1.0]);
    expect("sample_ascii.fbx", [0.85, 0.2, 0.55, 1.0]);
}

#[test]
fn binary_and_ascii_fbx_agree_on_bounds() {
    let binary = probe(&fixture("sample.fbx")).unwrap();
    let ascii = probe(&fixture("sample_ascii.fbx")).unwrap();
    assert_eq!(binary.triangles, ascii.triangles);
    assert_eq!(binary.vertices, ascii.vertices);
    assert!((binary.width - ascii.width).abs() < 1e-3);
    assert!((binary.height - ascii.height).abs() < 1e-3);
    assert!((binary.depth - ascii.depth).abs() < 1e-3);
}

#[test]
fn thumbnails_are_transparent_pngs_with_visible_pixels() {
    let names = [
        "sample.stl",
        "sample_ascii.stl",
        "sample.obj",
        "sample.ply",
        "sample_ascii.ply",
        "sample_be.ply",
        "sample.gltf",
        "sample.glb",
        "sample.3mf",
        "sample.off",
        "sample.fbx",
        "sample.dae",
        "sample.3ds",
        "sample.amf",
    ];
    let mut seen_hashes = Vec::new();
    for name in names {
        let png = thumbnail_png(&fixture(name), 128)
            .unwrap_or_else(|error| panic!("{name}: {error}"));
        let (width, height, pixels) = decode_png(&png);
        assert_eq!((width, height), (128, 128), "{name} size");
        let channels = pixels.len() / (width * height) as usize;
        assert!(channels == 4, "{name} RGBA output");
        let mut opaque = 0_usize;
        let mut transparent = 0_usize;
        for pixel in pixels.chunks_exact(4) {
            if pixel[3] > 0 {
                opaque += 1;
            } else {
                transparent += 1;
            }
        }
        assert!(opaque > 300, "{name} has visible model pixels ({opaque})");
        assert!(transparent > 100, "{name} has transparent background ({transparent})");
        // A simple checksum distinguishes models with different silhouettes/colors.
        let checksum: u64 = pixels
            .iter()
            .enumerate()
            .map(|(index, &value)| (index as u64).wrapping_mul(value as u64 + 1))
            .sum();
        seen_hashes.push((name, checksum));
    }
    for (index, (left, left_hash)) in seen_hashes.iter().enumerate() {
        for (right, right_hash) in seen_hashes.iter().skip(index + 1) {
            assert_ne!(left_hash, right_hash, "{left} and {right} thumbnails are identical");
        }
    }
    // The ASCII and binary FBX fixtures describe the same scene, so they render identically.
    assert_eq!(
        thumbnail_png(&fixture("sample.fbx"), 128).unwrap(),
        thumbnail_png(&fixture("sample_ascii.fbx"), 128).unwrap()
    );
}

#[test]
fn size_is_clamped_and_aspect_kept_square() {
    let small = thumbnail_png(&fixture("sample.obj"), 0).unwrap();
    let (width, height, _) = decode_png(&small);
    assert_eq!((width, height), (16, 16));
    for size in [32, 64, 96, 160] {
        let png = thumbnail_png(&fixture("sample.glb"), size).unwrap();
        let (width, height, _) = decode_png(&png);
        assert_eq!((width, height), (size, size));
    }
}

#[test]
fn blend_extracts_embedded_preview_and_compressed_variants() {
    let path = fixture("sample.blend");
    let info = probe(&path).unwrap();
    assert_eq!(info.format, "blend");
    assert_eq!((info.meshes, info.vertices, info.triangles), (2, 490, 972));
    assert_eq!(info.materials, 2);
    assert_eq!(info.animations, 0);
    assert!((info.width - 2.0).abs() < 1e-3);
    assert!((info.height - 2.0).abs() < 1e-3);
    assert!((info.depth - 2.0).abs() < 1e-3);

    let png = thumbnail_png(&path, 64).unwrap();
    let (width, height, pixels) = decode_png(&png);
    assert_eq!((width, height), (64, 64));
    let pixel = |x: usize, y: usize| -> [u8; 4] {
        let offset = (y * width as usize + x) * 4;
        [
            pixels[offset],
            pixels[offset + 1],
            pixels[offset + 2],
            pixels[offset + 3],
        ]
    };
    assert_eq!(pixel(8, 8), [255, 0, 0, 255]);
    assert_eq!(pixel(56, 8), [0, 255, 0, 255]);
    assert_eq!(pixel(8, 56), [0, 0, 255, 255]);
    assert_eq!(pixel(56, 56), [255, 255, 0, 128]);

    let scaled = thumbnail_png(&path, 128).unwrap();
    let (scaled_width, scaled_height, scaled_pixels) = decode_png(&scaled);
    assert_eq!((scaled_width, scaled_height), (128, 128));
    assert_eq!(&scaled_pixels[(96 * 128 + 96) * 4..][..4], &[255, 255, 0, 128]);

    let directory = temp_dir("blend-compressed");
    let original = std::fs::read(&path).unwrap();

    let gzip_path = directory.join("gzip.blend");
    {
        use std::io::Write;
        let mut encoder = flate2::write::GzEncoder::new(Vec::new(), flate2::Compression::default());
        encoder.write_all(&original).unwrap();
        std::fs::write(&gzip_path, encoder.finish().unwrap()).unwrap();
    }
    assert_eq!(probe(&gzip_path).unwrap().format, "blend");
    assert_eq!(thumbnail_png(&gzip_path, 64).unwrap(), png);

    let zstd_path = directory.join("zstd.blend");
    let compressed = zstd::stream::encode_all(std::io::Cursor::new(&original), 3).unwrap();
    std::fs::write(&zstd_path, compressed).unwrap();
    assert_eq!(probe(&zstd_path).unwrap().format, "blend");
    assert_eq!(thumbnail_png(&zstd_path, 64).unwrap(), png);

    let no_preview = directory.join("no-preview.blend");
    let mut minimal = b"BLENDER-v405".to_vec();
    minimal.extend_from_slice(b"ENDB");
    minimal.extend_from_slice(&0_u32.to_le_bytes());
    minimal.extend_from_slice(&[0_u8; 16]);
    std::fs::write(&no_preview, minimal).unwrap();
    assert!(probe(&no_preview).is_err());
    assert!(thumbnail_png(&no_preview, 64).is_err());

    let _ = std::fs::remove_dir_all(&directory);
}

#[test]
fn missing_corrupt_and_unsupported_files_return_errors() {
    assert!(probe(Path::new("this-file-does-not-exist.stl")).is_err());
    assert!(thumbnail_png(Path::new("this-file-does-not-exist.glb"), 64).is_err());

    let directory = temp_dir("errors");
    let cases: &[(&str, &[u8])] = &[
        ("empty.stl", b""),
        ("garbage.stl", b"not a valid stl file at all, just some random bytes"),
        ("broken.gltf", b"{ definitely not json"),
        ("empty.gltf", b"{}"),
        ("broken.glb", b"glTF\x02\x00\x00\x00\xff\xff\xff\xff"),
        ("not_a_zip.3mf", b"this is not a zip archive"),
        ("bad.xml.dae", b"<COLLADA><broken>"),
        ("bad_3ds.3ds", b"\x4d\x4d\xff\xff\xff\xff"),
        ("bad.fbx", b"Kaydara FBX Binary  \x00\x1a\x00\xff\xff\xff\xff"),
        ("bad.amf", b"<amf><object id='1'>"),
        ("bad.off", b"PLY\n"),
        ("bad.ply", b"ply\nformat unknown 1.0\nend_header\n"),
        ("bad.blend", b"BLENDER-v405garbage"),
        ("audio.m4a", b"\x00\x00\x00\x1cftypM4A "),
        ("image.png", b"\x89PNG\r\n\x1a\n"),
    ];
    for (name, bytes) in cases {
        let path = directory.join(name);
        std::fs::write(&path, bytes).unwrap();
        assert!(probe(&path).is_err(), "{name} should fail probing");
        assert!(thumbnail_png(&path, 64).is_err(), "{name} should fail rendering");
    }
    let _ = std::fs::remove_dir_all(&directory);
}

#[test]
fn truncated_fixtures_never_panic() {
    let directory = temp_dir("truncated");
    let fixtures = [
        "sample.stl",
        "sample.obj",
        "sample.ply",
        "sample.gltf",
        "sample.glb",
        "sample.3mf",
        "sample.off",
        "sample.fbx",
        "sample.dae",
        "sample.3ds",
        "sample.amf",
        "sample.blend",
    ];
    for name in fixtures {
        let bytes = std::fs::read(fixture(name)).unwrap();
        for fraction in [1_usize, 3, 7] {
            let length = bytes.len() * fraction / 10;
            let path = directory.join(format!("cut_{fraction}_{name}"));
            std::fs::write(&path, &bytes[..length]).unwrap();
            let _ = probe(&path);
            if fraction == 1 {
                let _ = thumbnail_png(&path, 32);
            }
        }
    }
    let _ = std::fs::remove_dir_all(&directory);
}

#[test]
fn obj_without_mtl_still_renders() {
    let directory = temp_dir("no-mtl");
    let path = directory.join("plain.obj");
    std::fs::write(
        &path,
        "v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n",
    )
    .unwrap();
    let info = probe(&path).unwrap();
    assert_eq!(info.format, "obj");
    assert_eq!(info.triangles, 1);
    assert_eq!(info.vertices, 3);
    let png = thumbnail_png(&path, 48).unwrap();
    let (width, height, pixels) = decode_png(&png);
    assert_eq!((width, height), (48, 48));
    assert!(pixels.chunks_exact(4).any(|pixel| pixel[3] > 0));
    let _ = std::fs::remove_dir_all(&directory);
}

#[test]
fn gltf_animation_count_is_reported() {
    let directory = temp_dir("animation");
    let path = directory.join("animated.gltf");
    let mut document: serde_json::Value = serde_json::from_slice(
        &std::fs::read(fixture("sample.gltf")).unwrap(),
    )
    .unwrap();
    document["animations"] = serde_json::json!([{
        "channels": [],
        "samplers": []
    }]);
    std::fs::write(&path, serde_json::to_vec(&document).unwrap()).unwrap();
    let parsed = parse_file(&path).unwrap();
    assert_eq!(parsed.animations, 1);
    assert_eq!(probe(&path).unwrap().animations, 1);
    let _ = std::fs::remove_dir_all(&directory);
}
