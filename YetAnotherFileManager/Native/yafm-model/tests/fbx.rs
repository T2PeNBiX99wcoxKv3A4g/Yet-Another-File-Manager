use std::fs;
use std::path::{Path, PathBuf};

use yafm_model::{parse_file, probe, thumbnail_png};

fn fixture(name: &str) -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests/fixtures")
        .join(name)
}

fn temp_dir(tag: &str) -> PathBuf {
    let directory = std::env::temp_dir().join(format!("yafm-model-fbx-{tag}-{}", std::process::id()));
    fs::create_dir_all(&directory).expect("temp dir");
    directory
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

fn visible_pixels(png: &[u8]) -> (u32, u32, usize, usize) {
    let (width, height, pixels) = decode_png(png);
    let mut opaque = 0;
    let mut transparent = 0;
    for pixel in pixels.chunks_exact(4) {
        if pixel[3] > 0 {
            opaque += 1;
        } else {
            transparent += 1;
        }
    }
    (width, height, opaque, transparent)
}

fn near(left: f32, right: f32, tolerance: f32) -> bool {
    (left - right).abs() <= tolerance
}

// Fixtures real_cube.fbx and real_scene.fbx were exported from Blender 4.5.16 with
// `bpy.ops.export_scene.fbx(...)` (binary FBX 7400). Blender 4.5 only writes binary FBX,
// so real_cube_ascii.fbx and real_scene_ascii.fbx are FBX-ASCII conversions of those
// exports carrying the same node data.
#[test]
fn real_blender_fixtures_probe_and_render() {
    let cases: &[(&str, u32, u64, u64, u32, [f64; 3])] = &[
        ("real_cube.fbx", 1, 8, 12, 1, [200.0, 200.0, 200.0]),
        ("real_cube_ascii.fbx", 1, 8, 12, 1, [200.0, 200.0, 200.0]),
        (
            "real_scene.fbx",
            3,
            114,
            216,
            5,
            [402.228, 208.464, 273.661],
        ),
        (
            "real_scene_ascii.fbx",
            3,
            114,
            216,
            5,
            [402.228, 208.464, 273.661],
        ),
    ];
    for &(name, meshes, vertices, triangles, materials, extents) in cases {
        let path = fixture(name);
        let info = probe(&path).unwrap_or_else(|error| panic!("{name}: {error}"));
        assert_eq!(info.format, "fbx", "{name} format");
        assert_eq!(info.meshes, meshes, "{name} meshes");
        assert_eq!(info.vertices, vertices, "{name} vertices");
        assert_eq!(info.triangles, triangles, "{name} triangles");
        assert_eq!(info.materials, materials, "{name} materials");
        for (axis, actual) in [info.width, info.height, info.depth].into_iter().enumerate() {
            assert!(actual.is_finite() && actual > 0.0, "{name} extent {axis} = {actual}");
            assert!(
                (actual - extents[axis]).abs() < 0.05,
                "{name} extent {axis}: {actual} vs {}",
                extents[axis]
            );
        }
        for size in [64, 128] {
            let png = thumbnail_png(&path, size).unwrap_or_else(|error| panic!("{name}: {error}"));
            let (width, height, opaque, transparent) = visible_pixels(&png);
            assert_eq!((width, height), (size, size), "{name} thumbnail size");
            assert!(opaque > 300, "{name} has visible model pixels ({opaque})");
            assert!(transparent > 100, "{name} keeps a transparent background");
        }
    }
}

#[test]
fn real_scene_transforms_hierarchy_and_materials() {
    let cube = parse_file(&fixture("real_cube.fbx")).unwrap();
    assert_eq!(cube.materials.len(), 1);
    let [r, g, b, a] = cube.materials[0];
    assert!(near(r, 0.85, 0.02) && near(g, 0.2, 0.02) && near(b, 0.15, 0.02) && near(a, 1.0, 0.01));

    // The scene has a parented sphere and cube with non-uniform scale plus a rotated
    // cylinder; the bounds match Blender's FBX importer for the exported Lcl TRS values.
    let scene = parse_file(&fixture("real_scene.fbx")).unwrap();
    let palette = [
        [0.95, 0.8, 0.1],
        [0.1, 0.75, 0.85],
        [0.6, 0.2, 0.8],
        [0.1, 0.8, 0.25],
        [0.15, 0.25, 0.9],
    ];
    assert_eq!(scene.materials.len(), palette.len());
    for expected in palette {
        assert!(
            scene.materials.iter().any(|actual| {
                (0..3).all(|axis| near(actual[axis], expected[axis], 0.02))
            }),
            "missing material color {expected:?}"
        );
    }
    let palette_slot = |target: [f32; 3]| {
        scene
            .materials
            .iter()
            .position(|actual| (0..3).all(|axis| near(actual[axis], target[axis], 0.02)))
            .unwrap()
    };
    let cube_mesh = scene
        .meshes
        .iter()
        .find(|mesh| mesh.positions.len() == 8)
        .expect("cube mesh");
    let mut actual: Vec<(usize, usize)> = cube_mesh
        .primitives
        .iter()
        .map(|primitive| (primitive.material.unwrap(), primitive.indices.len() / 3))
        .collect();
    actual.sort();
    let mut expected = vec![
        (palette_slot([0.1, 0.8, 0.25]), 6),
        (palette_slot([0.15, 0.25, 0.9]), 6),
    ];
    expected.sort();
    assert_eq!(actual, expected, "per-polygon material groups");
}

#[test]
fn binary_and_ascii_fixtures_agree() {
    let pairs = [
        ("real_cube.fbx", "real_cube_ascii.fbx"),
        ("real_scene.fbx", "real_scene_ascii.fbx"),
        ("sample.fbx", "sample_ascii.fbx"),
    ];
    for (binary, ascii) in pairs {
        let left = probe(&fixture(binary)).unwrap();
        let right = probe(&fixture(ascii)).unwrap();
        assert_eq!(left.format, "fbx");
        assert_eq!(left.meshes, right.meshes, "{binary} meshes");
        assert_eq!(left.vertices, right.vertices, "{binary} vertices");
        assert_eq!(left.triangles, right.triangles, "{binary} triangles");
        assert_eq!(left.materials, right.materials, "{binary} materials");
        assert!((left.width - right.width).abs() < 1e-3, "{binary} width");
        assert!((left.height - right.height).abs() < 1e-3, "{binary} height");
        assert!((left.depth - right.depth).abs() < 1e-3, "{binary} depth");
        assert_eq!(
            thumbnail_png(&fixture(binary), 128).unwrap(),
            thumbnail_png(&fixture(ascii), 128).unwrap(),
            "{binary} and {ascii} render identically"
        );
    }
}

fn triangle_fbx(rotation_order: u32, material_properties: &str) -> String {
    format!(
        r#"; FBX 7.4.0 project file
FBXHeaderExtension:  {{
    FBXHeaderVersion: 1003
    FBXVersion: 7400
}}
Objects:  {{
    Geometry: 100, "Tri", "Mesh" {{
        Vertices: *9 {{
            a: 1,0,0,0,1,0,0,0,1
        }}
        PolygonVertexIndex: *3 {{
            a: 0,1,-3
        }}
    }}
    Model: 200, "Tri", "Mesh" {{
        Version: 232
        Properties70:  {{
            P: "Lcl Translation", "Lcl Translation", "", "A",5,6,7
            P: "Lcl Rotation", "Lcl Rotation", "", "A",90,45,30
            P: "Lcl Scaling", "Lcl Scaling", "", "A",1,2,3
            P: "RotationOrder", "enum", "", "",{rotation_order}
        }}
    }}
    Material: 300, "Plain", "" {{
        Version: 102
{material_properties}
    }}
}}
Connections:  {{
    C: "OO",100,200
    C: "OO",300,200
}}
"#
    )
}

#[test]
fn rotation_orders_match_blender_euler_convention() {
    let directory = temp_dir("rotation");
    // Expected bounds come from Blender's mathutils Euler((90, 45, 30) deg, axis_order)
    // applied as Translation * Rotation * Scaling to the three vertices above.
    let cases: &[(u32, &str, [f32; 3], [f32; 3])] = &[
        (0, "XYZ", [5.6124, 3.4019, 6.2929], [6.5, 6.7071, 8.4142]),
        (1, "XZY", [5.6124, 3.4019, 5.9393], [6.4142, 6.5, 8.4142]),
        (2, "YZX", [4.0, 3.8787, 7.3536], [6.8371, 6.7071, 8.7321]),
        (3, "YXZ", [5.0, 5.2235, 7.0], [7.8978, 6.9659, 9.0]),
        (4, "ZXY", [5.0, 3.0, 6.7412], [5.9659, 6.0, 8.9319]),
        (5, "ZYX", [4.2929, 3.8787, 7.0], [7.1213, 6.6124, 8.7321]),
    ];
    for &(order, name, expected_min, expected_max) in cases {
        let path = directory.join(format!("rotation_{name}.fbx"));
        let text = triangle_fbx(order, r#"        Properties70:  {
            P: "DiffuseColor", "Color", "", "A",0.2,0.4,0.6
        }"#);
        fs::write(&path, text).unwrap();
        let scene = parse_file(&path).unwrap_or_else(|error| panic!("{name}: {error}"));
        assert_eq!(scene.meshes.len(), 1, "{name} meshes");
        assert_eq!(scene.materials.len(), 1, "{name} materials");
        let mesh = &scene.meshes[0];
        assert_eq!(mesh.positions.len(), 3, "{name} vertices");
        assert_eq!(scene.triangle_count(), 1, "{name} triangles");
        for axis in 0..3 {
            let min = mesh.positions.iter().map(|p| p[axis]).fold(f32::INFINITY, f32::min);
            let max = mesh.positions.iter().map(|p| p[axis]).fold(f32::NEG_INFINITY, f32::max);
            assert!(
                near(min, expected_min[axis], 0.01),
                "{name} min axis {axis}: {min} vs {}",
                expected_min[axis]
            );
            assert!(
                near(max, expected_max[axis], 0.01),
                "{name} max axis {axis}: {max} vs {}",
                expected_max[axis]
            );
        }
    }
    let _ = fs::remove_dir_all(&directory);
}

#[test]
fn material_without_properties_still_renders() {
    let directory = temp_dir("default-material");
    let path = directory.join("material_defaults.fbx");
    fs::write(&path, triangle_fbx(0, "")).unwrap();
    let scene = parse_file(&path).unwrap();
    assert_eq!(scene.materials.len(), 1);
    let [r, g, b, a] = scene.materials[0];
    assert!(near(r, 0.8, 0.02) && near(g, 0.8, 0.02) && near(b, 0.8, 0.02) && near(a, 1.0, 0.01));
    let info = probe(&path).unwrap();
    assert_eq!((info.meshes, info.vertices, info.triangles, info.materials), (1, 3, 1, 1));
    let png = thumbnail_png(&path, 64).unwrap();
    let (width, height, opaque, _) = visible_pixels(&png);
    assert_eq!((width, height), (64, 64));
    assert!(opaque > 0);
    let _ = fs::remove_dir_all(&directory);
}

#[test]
fn legacy_64bit_node_headers_are_still_supported() {
    // sample.fbx is stored with 64-bit node headers while declaring FBX 7400; the parser
    // falls back to that layout. Changing the version to 7500 selects it directly.
    let legacy = probe(&fixture("sample.fbx")).unwrap();
    assert_eq!((legacy.meshes, legacy.vertices, legacy.triangles, legacy.materials), (1, 8, 12, 1));

    let directory = temp_dir("v7500");
    let mut bytes = fs::read(fixture("sample.fbx")).unwrap();
    bytes[23..27].copy_from_slice(&7500_u32.to_le_bytes());
    let path = directory.join("sample_7500.fbx");
    fs::write(&path, &bytes).unwrap();
    let upgraded = probe(&path).unwrap();
    assert_eq!(
        (upgraded.format.as_str(), upgraded.meshes, upgraded.vertices, upgraded.triangles),
        ("fbx", 1, 8, 12)
    );
    assert_eq!(
        thumbnail_png(&path, 64).unwrap(),
        thumbnail_png(&fixture("sample.fbx"), 64).unwrap()
    );
    let _ = fs::remove_dir_all(&directory);
}

#[test]
fn malformed_and_truncated_fbx_return_clean_errors() {
    let directory = temp_dir("errors");
    let cases: &[(&str, &[u8])] = &[
        ("empty.fbx", b""),
        ("magic_only.fbx", b"Kaydara FBX Binary  \x00\x1a\x00"),
        ("header_only.fbx", b"Kaydara FBX Binary  \x00\x1a\x00\xe8\x1c\x00\x00"),
        ("bad_version.fbx", b"Kaydara FBX Binary  \x00\x1a\x00\xff\xff\xff\xff"),
        ("garbage.fbx", b"not an fbx file at all"),
        ("empty_objects.fbx", b"Objects: {\n}\n"),
        ("comment_only.fbx", b"; nothing here\n"),
    ];
    for (name, bytes) in cases {
        let path = directory.join(name);
        fs::write(&path, bytes).unwrap();
        assert!(probe(&path).is_err(), "{name} should fail probing");
        assert!(thumbnail_png(&path, 32).is_err(), "{name} should fail rendering");
    }
    let fixtures = [
        "real_cube.fbx",
        "real_cube_ascii.fbx",
        "real_scene.fbx",
        "real_scene_ascii.fbx",
        "sample.fbx",
        "sample_ascii.fbx",
    ];
    for name in fixtures {
        let bytes = fs::read(fixture(name)).unwrap();
        for fraction in [1, 3, 7, 9] {
            let path = directory.join(format!("cut_{fraction}_{name}"));
            fs::write(&path, &bytes[..bytes.len() * fraction / 10]).unwrap();
            if fraction == 1 {
                assert!(probe(&path).is_err(), "{name} at 10% should fail probing");
                assert!(thumbnail_png(&path, 32).is_err(), "{name} at 10% should fail");
            } else {
                // Other truncation points must never panic.
                let _ = probe(&path);
                let _ = thumbnail_png(&path, 32);
            }
        }
        let mut corrupted = bytes.clone();
        let middle = corrupted.len() / 2;
        corrupted[middle] ^= 0xff;
        let path = directory.join(format!("corrupt_{name}"));
        fs::write(&path, corrupted).unwrap();
        let _ = probe(&path);
        let _ = thumbnail_png(&path, 32);
    }
    let _ = fs::remove_dir_all(&directory);
}
