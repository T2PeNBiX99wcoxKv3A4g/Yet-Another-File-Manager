use std::io::{Cursor, Write};
use std::path::{Path, PathBuf};

use serde_json::Value;
use yafm_model::{glb, parse_file, probe};

fn fixture(name: &str) -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests/fixtures")
        .join(name)
}

fn temp_dir(tag: &str) -> PathBuf {
    let directory = std::env::temp_dir().join(format!("yafm-model-{tag}-{}", std::process::id()));
    let _ = std::fs::remove_dir_all(&directory);
    std::fs::create_dir_all(&directory).expect("temp dir");
    directory
}

fn decode_glb(bytes: &[u8]) -> (Value, Vec<u8>) {
    assert!(bytes.len() >= 20, "GLB too small");
    assert_eq!(&bytes[..4], b"glTF");
    assert_eq!(u32::from_le_bytes(bytes[4..8].try_into().unwrap()), 2);
    let total = u32::from_le_bytes(bytes[8..12].try_into().unwrap()) as usize;
    assert_eq!(total, bytes.len(), "GLB length header matches file size");
    let mut offset = 12;
    let mut json_bytes: Option<&[u8]> = None;
    let mut bin: Option<&[u8]> = None;
    while offset < bytes.len() {
        assert!(offset + 8 <= bytes.len(), "truncated GLB chunk header");
        let length = u32::from_le_bytes(bytes[offset..offset + 4].try_into().unwrap()) as usize;
        let kind = u32::from_le_bytes(bytes[offset + 4..offset + 8].try_into().unwrap());
        let start = offset + 8;
        let end = start + length;
        assert!(end <= bytes.len(), "truncated GLB chunk");
        assert_eq!(length % 4, 0, "GLB chunk is 4-byte aligned");
        match kind {
            0x4E4F_534A if json_bytes.is_none() => json_bytes = Some(&bytes[start..end]),
            0x004E_4942 if bin.is_none() => bin = Some(&bytes[start..end]),
            other => panic!("unexpected GLB chunk type {other:#x}"),
        }
        offset = end;
    }
    assert_eq!(offset, bytes.len());
    let json_bytes = json_bytes.expect("JSON chunk");
    let document: Value = serde_json::from_slice(json_bytes).expect("valid JSON chunk");
    (document, bin.expect("BIN chunk").to_vec())
}

fn accessor_floats(doc: &Value, bin: &[u8], accessor_index: usize) -> Vec<f32> {
    let accessor = &doc["accessors"][accessor_index];
    assert_eq!(accessor["componentType"], 5126);
    assert_eq!(accessor["type"], "VEC3");
    let view = &doc["bufferViews"][accessor["bufferView"].as_u64().unwrap() as usize];
    let offset = view["byteOffset"].as_u64().unwrap() as usize;
    let length = view["byteLength"].as_u64().unwrap() as usize;
    let count = accessor["count"].as_u64().unwrap() as usize;
    assert_eq!(length, count * 12);
    let bytes = &bin[offset..offset + length];
    bytes
        .chunks_exact(4)
        .map(|chunk| f32::from_le_bytes(chunk.try_into().unwrap()))
        .collect()
}

fn accessor_indices(doc: &Value, bin: &[u8], accessor_index: usize) -> Vec<u32> {
    let accessor = &doc["accessors"][accessor_index];
    assert_eq!(accessor["componentType"], 5125);
    assert_eq!(accessor["type"], "SCALAR");
    let view = &doc["bufferViews"][accessor["bufferView"].as_u64().unwrap() as usize];
    let offset = view["byteOffset"].as_u64().unwrap() as usize;
    let length = view["byteLength"].as_u64().unwrap() as usize;
    let count = accessor["count"].as_u64().unwrap() as usize;
    assert_eq!(length, count * 4);
    let bytes = &bin[offset..offset + length];
    bytes
        .chunks_exact(4)
        .map(|chunk| u32::from_le_bytes(chunk.try_into().unwrap()))
        .collect()
}

#[test]
fn probe_reports_real_blend_geometry_across_versions() {
    let cases: &[(&str, f64)] = &[
        ("geom_420.blend", 3.875643),
        ("geom_450.blend", 3.875643),
        ("geom_500.blend", 3.875643),
        ("geom_540.blend", 3.920206),
    ];
    for &(name, depth) in cases {
        let info = probe(&fixture(name)).unwrap_or_else(|error| panic!("{name}: {error}"));
        assert_eq!(info.format, "blend", "{name}");
        assert_eq!(info.meshes, 3, "{name}");
        assert_eq!(info.vertices, 56, "{name}");
        assert_eq!(info.triangles, 100, "{name}");
        assert_eq!(info.materials, 3, "{name}");
        assert_eq!(info.animations, 0, "{name}");
        assert!(
            (info.width - 4.534907).abs() < 0.02,
            "{name}: width={}",
            info.width
        );
        assert!(
            (info.height - 3.0).abs() < 0.001,
            "{name}: height={}",
            info.height
        );
        assert!(
            (info.depth - depth).abs() < 0.01,
            "{name}: depth={}",
            info.depth
        );
    }
}

#[test]
fn glb_contains_transformed_scene_with_materials_and_normals() {
    for name in [
        "geom_420.blend",
        "geom_450.blend",
        "geom_500.blend",
        "geom_540.blend",
    ] {
        let path = fixture(name);
        let info = probe(&path).unwrap();
        let bytes = glb(&path).unwrap_or_else(|error| panic!("{name}: {error}"));
        let (doc, bin) = decode_glb(&bytes);
        assert_eq!(doc["asset"]["version"], "2.0");
        assert_eq!(doc["asset"]["generator"], "yafm-model");
        assert_eq!(doc["scene"], 0);
        let nodes = doc["nodes"].as_array().unwrap();
        let meshes = doc["meshes"].as_array().unwrap();
        let materials = doc["materials"].as_array().unwrap();
        assert_eq!(nodes.len(), 3, "{name} nodes");
        assert_eq!(meshes.len(), 3, "{name} meshes");
        assert_eq!(materials.len(), 3, "{name} materials");
        assert_eq!(doc["scenes"][0]["nodes"], serde_json::json!([0, 1, 2]));

        let material_by_name = |wanted: &str| -> [f32; 4] {
            let material = materials
                .iter()
                .find(|material| material["name"] == wanted)
                .unwrap_or_else(|| panic!("{name}: missing material {wanted}"));
            let factor = material["pbrMetallicRoughness"]["baseColorFactor"]
                .as_array()
                .unwrap();
            assert_eq!(factor.len(), 4);
            [
                factor[0].as_f64().unwrap() as f32,
                factor[1].as_f64().unwrap() as f32,
                factor[2].as_f64().unwrap() as f32,
                factor[3].as_f64().unwrap() as f32,
            ]
        };
        let red = material_by_name("RedPaint");
        let blue = material_by_name("BlueGlass");
        let green = material_by_name("GreenMat");
        let expect_color = |name: &str, actual: [f32; 4], expected: [f32; 4]| {
            for channel in 0..4 {
                assert!(
                    (actual[channel] - expected[channel]).abs() < 1e-4,
                    "{name} channel {channel}: {actual:?} vs {expected:?}"
                );
            }
        };
        expect_color(name, red, [0.8, 0.1, 0.1, 1.0]);
        expect_color(name, blue, [0.1, 0.4, 0.9, 1.0]);
        expect_color(name, green, [0.2, 0.7, 0.2, 1.0]);
        for material in materials {
            assert_eq!(material["pbrMetallicRoughness"]["metallicFactor"], 0.0);
            assert_eq!(material["doubleSided"], true);
        }

        let material_name = |index: u64| -> String {
            materials[index as usize]["name"]
                .as_str()
                .unwrap()
                .to_string()
        };
        let mut total_triangles = 0_usize;
        let mut min = [f32::INFINITY; 3];
        let mut max = [f32::NEG_INFINITY; 3];
        for (node_index, node) in nodes.iter().enumerate() {
            assert_eq!(node["mesh"].as_u64().unwrap() as usize, node_index);
            let node_name = node["name"].as_str().unwrap();
            let mesh = &meshes[node["mesh"].as_u64().unwrap() as usize];
            let primitives = mesh["primitives"].as_array().unwrap();
            let mut primitive_materials = Vec::new();
            for primitive in primitives {
                let positions_accessor =
                    primitive["attributes"]["POSITION"].as_u64().unwrap() as usize;
                let normals_accessor = primitive["attributes"]["NORMAL"].as_u64().unwrap() as usize;
                let indices_accessor = primitive["indices"].as_u64().unwrap() as usize;
                assert_eq!(primitive["mode"], 4);
                let positions = accessor_floats(&doc, &bin, positions_accessor);
                let normals = accessor_floats(&doc, &bin, normals_accessor);
                let indices = accessor_indices(&doc, &bin, indices_accessor);
                assert_eq!(positions.len(), normals.len());
                assert_eq!(indices.len() % 3, 0);
                total_triangles += indices.len() / 3;
                let vertex_count = positions.len() / 3;
                for chunk in positions.chunks_exact(3) {
                    for axis in 0..3 {
                        assert!(chunk[axis].is_finite());
                        min[axis] = min[axis].min(chunk[axis]);
                        max[axis] = max[axis].max(chunk[axis]);
                    }
                }
                for chunk in normals.chunks_exact(3) {
                    let length =
                        (chunk[0] * chunk[0] + chunk[1] * chunk[1] + chunk[2] * chunk[2]).sqrt();
                    assert!((length - 1.0).abs() < 1e-3, "{name} normal length {length}");
                }
                for &index in &indices {
                    assert!(
                        (index as usize) < vertex_count,
                        "{name} index out of bounds"
                    );
                }
                let position_accessor = &doc["accessors"][positions_accessor];
                let position_min = position_accessor["min"].as_array().unwrap();
                let position_max = position_accessor["max"].as_array().unwrap();
                assert_eq!(position_min.len(), 3);
                assert_eq!(position_max.len(), 3);
                if let Some(material) = primitive.get("material").and_then(Value::as_u64) {
                    primitive_materials.push(material_name(material));
                }
            }
            primitive_materials.sort();
            match node_name {
                "BlueSphere" => {
                    assert_eq!(primitives.len(), 1);
                    assert_eq!(primitive_materials, vec!["BlueGlass"]);
                }
                "RedCube" => {
                    assert_eq!(primitives.len(), 1);
                    assert_eq!(primitive_materials, vec!["RedPaint"]);
                }
                "GreenCone" => {
                    assert_eq!(primitives.len(), 2);
                    assert_eq!(primitive_materials, vec!["GreenMat", "RedPaint"]);
                }
                other => panic!("{name}: unexpected node name {other}"),
            }
        }
        assert_eq!(total_triangles, info.triangles as usize, "{name}");
        assert!(
            (max[0] - min[0] - info.width as f32).abs() < 1e-4,
            "{name} width"
        );
        assert!(
            (max[1] - min[1] - info.height as f32).abs() < 1e-4,
            "{name} height"
        );
        assert!(
            (max[2] - min[2] - info.depth as f32).abs() < 1e-4,
            "{name} depth"
        );

        // The exported GLB round-trips through the crate's glTF parser.
        let directory = temp_dir("glb-roundtrip");
        let glb_path = directory.join("out.glb");
        std::fs::write(&glb_path, &bytes).unwrap();
        let scene = parse_file(&glb_path).unwrap();
        assert_eq!(scene.meshes.len(), 3);
        assert_eq!(scene.materials.len(), 3);
        assert_eq!(scene.triangle_count(), 100);
        let parsed = probe(&glb_path).unwrap();
        assert_eq!(parsed.format, "glb");
        assert!((parsed.width - info.width).abs() < 1e-3);
        assert!((parsed.height - info.height).abs() < 1e-3);
        assert!((parsed.depth - info.depth).abs() < 1e-3);
        let doc_materials = doc["materials"].as_array().unwrap();
        assert_eq!(scene.materials.len(), doc_materials.len());
        for (index, material) in doc_materials.iter().enumerate() {
            let expected = match material["name"].as_str().unwrap() {
                "RedPaint" => red,
                "BlueGlass" => blue,
                "GreenMat" => green,
                other => panic!("{name}: unexpected material {other}"),
            };
            for channel in 0..4 {
                assert!((scene.materials[index][channel] - expected[channel]).abs() < 1e-4);
            }
        }
        let _ = std::fs::remove_dir_all(&directory);
    }
}

#[test]
fn compressed_and_uncompressed_blend_geometry_agree() {
    let directory = temp_dir("blend-compression");
    let source = fixture("geom_450.blend");
    let raw = zstd::stream::decode_all(Cursor::new(std::fs::read(&source).unwrap())).unwrap();
    let plain = directory.join("plain.blend");
    std::fs::write(&plain, &raw).unwrap();
    let compressed_info = probe(&source).unwrap();
    let plain_info = probe(&plain).unwrap();
    assert_eq!(compressed_info.vertices, plain_info.vertices);
    assert_eq!(compressed_info.triangles, plain_info.triangles);
    assert_eq!(compressed_info.meshes, plain_info.meshes);
    assert_eq!(compressed_info.materials, plain_info.materials);
    let compressed_glb = glb(&source).unwrap();
    let plain_glb = glb(&plain).unwrap();
    assert_eq!(compressed_glb, plain_glb);

    let gzip_path = directory.join("gzip.blend");
    {
        let mut encoder = flate2::write::GzEncoder::new(Vec::new(), flate2::Compression::default());
        encoder.write_all(&raw).unwrap();
        std::fs::write(&gzip_path, encoder.finish().unwrap()).unwrap();
    }
    assert_eq!(probe(&gzip_path).unwrap().triangles, 100);
    assert_eq!(glb(&gzip_path).unwrap(), plain_glb);

    let sample = fixture("sample.blend");
    let sample_raw = std::fs::read(&sample).unwrap();
    let sample_info = probe(&sample).unwrap();
    let sample_glb = glb(&sample).unwrap();
    for (tag, bytes) in [
        (
            "zstd",
            zstd::stream::encode_all(Cursor::new(&sample_raw), 3).unwrap(),
        ),
        ("gzip", {
            let mut encoder =
                flate2::write::GzEncoder::new(Vec::new(), flate2::Compression::default());
            encoder.write_all(&sample_raw).unwrap();
            encoder.finish().unwrap()
        }),
    ] {
        let path = directory.join(format!("sample_{tag}.blend"));
        std::fs::write(&path, bytes).unwrap();
        let info = probe(&path).unwrap();
        assert_eq!(info.meshes, sample_info.meshes);
        assert_eq!(info.vertices, sample_info.vertices);
        assert_eq!(info.triangles, sample_info.triangles);
        assert_eq!(glb(&path).unwrap(), sample_glb);
    }
    let _ = std::fs::remove_dir_all(&directory);
}

#[test]
fn blend_with_preview_only_falls_back_to_zero_probe() {
    let directory = temp_dir("blend-preview-only");
    let path = directory.join("preview_only.blend");
    let mut bytes = b"BLENDER-v405".to_vec();
    bytes.extend_from_slice(b"TEST");
    bytes.extend_from_slice(&12_u32.to_le_bytes());
    bytes.extend_from_slice(&0_u64.to_le_bytes());
    bytes.extend_from_slice(&0_u32.to_le_bytes());
    bytes.extend_from_slice(&1_u32.to_le_bytes());
    bytes.extend_from_slice(&1_i32.to_le_bytes());
    bytes.extend_from_slice(&1_i32.to_le_bytes());
    bytes.extend_from_slice(&[255, 0, 0, 255]);
    bytes.extend_from_slice(b"ENDB");
    bytes.extend_from_slice(&[0_u8; 20]);
    std::fs::write(&path, &bytes).unwrap();
    let info = probe(&path).unwrap();
    assert_eq!(info.format, "blend");
    assert_eq!((info.meshes, info.vertices, info.triangles), (0, 0, 0));
    assert!(glb(&path).is_err());
    let _ = std::fs::remove_dir_all(&directory);
}

#[test]
fn malformed_and_truncated_blend_glb_returns_errors_without_panicking() {
    let directory = temp_dir("blend-errors");
    let fixtures = [
        "geom_420.blend",
        "geom_450.blend",
        "geom_500.blend",
        "geom_540.blend",
        "sample.blend",
    ];
    for name in fixtures {
        let bytes = std::fs::read(fixture(name)).unwrap();
        for fraction in [1_usize, 3, 7, 9] {
            let length = bytes.len() * fraction / 10;
            let path = directory.join(format!("cut_{fraction}_{name}"));
            std::fs::write(&path, &bytes[..length]).unwrap();
            let _ = probe(&path);
            assert!(
                glb(&path).is_err(),
                "{name} truncated to {fraction}/10 should not export GLB"
            );
        }
    }
    let bad_cases: &[(&str, &[u8])] = &[
        ("empty.blend", b""),
        ("header.blend", b"BLENDER-v405garbage"),
        ("not_blend.blend", b"hello world"),
        (
            "zstd_garbage.blend",
            &[0x28, 0xb5, 0x2f, 0xfd, 1, 2, 3, 4, 5, 6, 7, 8],
        ),
        ("gzip_garbage.blend", &[0x1f, 0x8b, 8, 0, 1, 2, 3, 4, 5, 6]),
    ];
    for (name, bytes) in bad_cases {
        let path = directory.join(name);
        std::fs::write(&path, bytes).unwrap();
        assert!(glb(&path).is_err(), "{name}");
        let _ = probe(&path);
    }
    assert!(glb(Path::new("does-not-exist.blend")).is_err());
    assert!(glb(&fixture("sample.glb")).is_err());
    let _ = std::fs::remove_dir_all(&directory);
}
