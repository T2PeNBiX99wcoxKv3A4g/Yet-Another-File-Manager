//! Hand-built Godot PCK and Ren'Py RPA fixtures.
//!
//! Every archive is assembled byte by byte here so that a reader guessing an offset, length,
//! pickle opcode or XOR key fails instead of agreeing with some generator.

use std::io::Write;
use std::path::{Path, PathBuf};

use flate2::write::ZlibEncoder;
use flate2::Compression;
use tempfile::TempDir;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive
        .entries()
        .iter()
        .map(|entry| entry.name.clone())
        .collect()
}

fn find(archive: &dyn Archive, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("no member named {name} in {:?}", names(archive)))
}

fn zlib(bytes: &[u8]) -> Vec<u8> {
    let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
    encoder.write_all(bytes).expect("zlib input");
    encoder.finish().expect("zlib output")
}

fn read_all(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("a member");
    bytes
}

fn read_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("a range of a member");
    bytes
}

fn assert_godot_damaged(name: &str, bytes: &[u8]) {
    let (_dir, path) = write(name, bytes);
    match yafm_archive::container::godot::open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should not open as Godot PCK"),
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("{name}: expected Damaged, got {other}"),
    }
}

fn assert_godot_unsupported(name: &str, bytes: &[u8]) {
    let (_dir, path) = write(name, bytes);
    match yafm_archive::container::godot::open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should be refused as unsupported"),
        Err(Error::Unsupported(_)) => {}
        Err(other) => panic!("{name}: expected Unsupported, got {other}"),
    }
}

// ---------------------------------------------------------------- Godot PCK fixtures

fn godot_v1(entries: &[(&str, &[u8])]) -> Vec<u8> {
    let dir_len: usize = entries
        .iter()
        .map(|(path, _)| 4 + path.len() + 8 + 8 + 16)
        .sum();
    let mut cursor = (88 + dir_len) as u64;
    let mut dir = Vec::new();
    let mut data = Vec::new();
    for (path, bytes) in entries {
        dir.extend_from_slice(&(path.len() as u32).to_le_bytes());
        dir.extend_from_slice(path.as_bytes());
        dir.extend_from_slice(&cursor.to_le_bytes());
        dir.extend_from_slice(&(bytes.len() as u64).to_le_bytes());
        dir.extend_from_slice(&[0x5Au8; 16]);
        data.extend_from_slice(bytes);
        cursor += bytes.len() as u64;
    }

    let mut out = Vec::new();
    out.extend_from_slice(b"GDPC");
    out.extend_from_slice(&1u32.to_le_bytes());
    out.extend_from_slice(&3u32.to_le_bytes());
    out.extend_from_slice(&5u32.to_le_bytes());
    out.extend_from_slice(&0u32.to_le_bytes());
    out.extend_from_slice(&[0u8; 64]);
    out.extend_from_slice(&(entries.len() as u32).to_le_bytes());
    out.extend_from_slice(&dir);
    out.extend_from_slice(&data);
    out
}

struct V2Entry<'a> {
    path: &'a str,
    data: &'a [u8],
    flags: u32,
}

impl<'a> V2Entry<'a> {
    fn plain(path: &'a str, data: &'a [u8]) -> Self {
        Self {
            path,
            data,
            flags: 0,
        }
    }
}

/// Builds a version 2 pack. Paths are padded with NULs to a 4-byte boundary like Godot 4 does.
/// The stored file base is relative to the pack start when `rel_filebase` is set, otherwise it is
/// absolute; a standalone pack has the same numeric value for both.
fn godot_v2(entries: &[V2Entry<'_>], rel_filebase: bool) -> Vec<u8> {
    let padded_len = |path: &str| (path.len() + 3) & !3;
    let dir_len: usize = entries
        .iter()
        .map(|entry| 4 + padded_len(entry.path) + 8 + 8 + 16 + 4)
        .sum();
    let data_start = 100usize + dir_len;
    let mut dir = Vec::new();
    let mut data = Vec::new();
    let mut stored_offset = 0u64;
    for entry in entries {
        let padded = padded_len(entry.path);
        dir.extend_from_slice(&(padded as u32).to_le_bytes());
        dir.extend_from_slice(entry.path.as_bytes());
        dir.extend(std::iter::repeat(0u8).take(padded - entry.path.len()));
        dir.extend_from_slice(&stored_offset.to_le_bytes());
        dir.extend_from_slice(&(entry.data.len() as u64).to_le_bytes());
        dir.extend_from_slice(&[0x33u8; 16]);
        dir.extend_from_slice(&entry.flags.to_le_bytes());
        data.extend_from_slice(entry.data);
        stored_offset += entry.data.len() as u64;
    }

    let mut out = Vec::new();
    out.extend_from_slice(b"GDPC");
    out.extend_from_slice(&2u32.to_le_bytes());
    out.extend_from_slice(&4u32.to_le_bytes());
    out.extend_from_slice(&0u32.to_le_bytes());
    out.extend_from_slice(&0u32.to_le_bytes());
    let pack_flags = if rel_filebase { 1u32 << 1 } else { 0 };
    out.extend_from_slice(&pack_flags.to_le_bytes());
    out.extend_from_slice(&(data_start as u64).to_le_bytes());
    out.extend_from_slice(&[0u8; 64]);
    out.extend_from_slice(&(entries.len() as u32).to_le_bytes());
    out.extend_from_slice(&dir);
    out.extend_from_slice(&data);
    out
}

fn godot_embed(prefix: &[u8], pack: &[u8]) -> Vec<u8> {
    let mut out = prefix.to_vec();
    out.extend_from_slice(pack);
    out.extend_from_slice(&(pack.len() as u64).to_le_bytes());
    out.extend_from_slice(b"GDPC");
    out
}

#[test]
fn godot_v1_lists_extracts_and_reads_ranges() {
    let v1 = godot_v1(&[
        ("res://project.godot", b"config_version=5\n"),
        ("res://scripts/main.gd", b"extends Node\n"),
        ("res://images/icon.png", b"\x89PNG\r\n\x1a\n"),
    ]);
    let (_dir, path) = write("game.pck", &v1);
    assert_eq!(detect(&path).expect("a format"), Format::GodotPck);

    let mut archive = open(&path, OpenOptions::default()).expect("a v1 PCK");
    assert_eq!(archive.format(), Format::GodotPck);
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "project.godot".to_string(),
            "scripts/main.gd".to_string(),
            "images/icon.png".to_string(),
        ]
    );
    let main = find(archive.as_ref(), "scripts/main.gd");
    let entry = archive.entries()[main].clone();
    assert_eq!(entry.size, 13);
    assert_eq!(entry.compressed, 13);
    assert_eq!(entry.method, Method::Store);
    assert!(!entry.encrypted);
    assert!(!entry.is_directory);
    assert_eq!(read_all(archive.as_mut(), main), b"extends Node\n");
    assert_eq!(read_range(archive.as_mut(), main, 0, 7), b"extends");
    assert_eq!(read_range(archive.as_mut(), main, 8, 4), b"Node");
    assert_eq!(read_range(archive.as_mut(), main, 13, 5), b"");
    assert_eq!(read_range(archive.as_mut(), main, 100, 5), b"");
    assert_eq!(read_range(archive.as_mut(), main, 2, 0), b"");
}

#[test]
fn godot_v2_supports_nul_padded_paths_relative_base_and_embedded_packs() {
    let pack = godot_v2(
        &[
            V2Entry::plain("res://scenes/main.tscn", b"[gd_scene]\n"),
            V2Entry::plain("res://data/values.bin", b"\x00\x01\x02\x03\x04"),
        ],
        true,
    );
    let (_dir, path) = write("game4.pck", &pack);
    assert_eq!(detect(&path).expect("a format"), Format::GodotPck);
    let mut archive = open(&path, OpenOptions::default()).expect("a v2 PCK");
    assert_eq!(archive.format(), Format::GodotPck);
    assert_eq!(
        names(archive.as_ref()),
        vec!["scenes/main.tscn".to_string(), "data/values.bin".to_string()]
    );
    let scene = find(archive.as_ref(), "scenes/main.tscn");
    let values = find(archive.as_ref(), "data/values.bin");
    assert_eq!(read_all(archive.as_mut(), scene), b"[gd_scene]\n");
    assert_eq!(read_all(archive.as_mut(), values), b"\x00\x01\x02\x03\x04");
    assert_eq!(read_range(archive.as_mut(), values, 1, 3), b"\x01\x02\x03");
    assert_eq!(read_range(archive.as_mut(), values, 4, 10), b"\x04");

    // The same relative pack embedded after an executable body is found through its trailer.
    let embedded = godot_embed(b"MZ\x90\x00fake executable bytes", &pack);
    let (_dir, path) = write("game.exe", &embedded);
    let mut archive = yafm_archive::container::godot::open(&path, OpenOptions::default())
        .expect("an embedded PCK");
    let scene = find(archive.as_ref(), "scenes/main.tscn");
    assert_eq!(read_all(archive.as_mut(), scene), b"[gd_scene]\n");

    // Absolute file base (no relative flag) also works for a standalone PCK.
    let absolute = godot_v2(
        &[V2Entry::plain("plain.txt", b"absolute base")],
        false,
    );
    let (_dir, path) = write("absolute.pck", &absolute);
    let mut archive = open(&path, OpenOptions::default()).expect("an absolute-base PCK");
    assert_eq!(read_all(archive.as_mut(), 0), b"absolute base");
}

#[test]
fn godot_rejects_damaged_truncated_and_unsupported_packs() {
    let v2 = godot_v2(&[V2Entry::plain("a.bin", b"hello")], false);
    assert_godot_damaged("empty.pck", b"");
    assert_godot_damaged("short.pck", b"GDPC\x02\x00\x00\x00");
    assert_godot_damaged("magic.pck", b"NOPE\x02\x00\x00\x00");
    assert_godot_damaged("header.pck", &v2[..60]);
    assert_godot_damaged("directory.pck", &v2[..103]);

    // Unsupported format version (the magic is valid, so open reports Unsupported).
    let mut version3 = v2.clone();
    version3[4..8].copy_from_slice(&3u32.to_le_bytes());
    assert_godot_unsupported("v3.pck", &version3);

    // Path length larger than the rest of the pack.
    let mut huge_path = v2.clone();
    huge_path[100..104].copy_from_slice(&u32::MAX.to_le_bytes());
    assert_godot_damaged("pathlen.pck", &huge_path);

    // High 64-bit offset bits are honoured and rejected when they leave the file.
    let mut high_offset = v2.clone();
    let stored_at = 100 + 4 + 8; // padded path "a.bin" -> 8 bytes, then the u64 stored offset
    high_offset[stored_at..stored_at + 8].copy_from_slice(&(1u64 << 40).to_le_bytes());
    assert_godot_damaged("highoffset.pck", &high_offset);

    // Size that overflows or extends past the end.
    let mut huge_size = v2.clone();
    let size_at = stored_at + 8;
    huge_size[size_at..size_at + 8].copy_from_slice(&u64::MAX.to_le_bytes());
    assert_godot_damaged("size.pck", &huge_size);

    // Encrypted directory flag without a key asks for the key.
    let mut encrypted_dir = v2.clone();
    encrypted_dir[20..24].copy_from_slice(&1u32.to_le_bytes());
    let (_dir, path) = write("encdir.pck", &encrypted_dir);
    match open(&path, OpenOptions::default()) {
        Err(Error::PasswordRequired) => {}
        Ok(_) => panic!("encdir.pck should ask for its key"),
        Err(other) => panic!("encdir.pck: expected PasswordRequired, got {other}"),
    }

    // Unknown pack flags.
    let mut unknown_flags = v2.clone();
    unknown_flags[20..24].copy_from_slice(&0x80u32.to_le_bytes());
    assert_godot_unsupported("flags.pck", &unknown_flags);

    // Encrypted member is listed and asks for its key when extracted without one.
    let encrypted_entry = godot_v2(
        &[V2Entry {
            path: "secret.bin",
            data: b"ciphertext",
            flags: 1,
        }],
        false,
    );
    let (_dir, path) = write("encrypted.pck", &encrypted_entry);
    let mut archive = open(&path, OpenOptions::default()).expect("directory still parses");
    assert!(archive.entries()[0].encrypted);
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::PasswordRequired) => {}
        other => panic!("expected PasswordRequired, got {other:?}"),
    }
    match archive.extract_range(0, 0, 1, &mut Vec::new()) {
        Err(Error::PasswordRequired) => {}
        other => panic!("expected PasswordRequired, got {other:?}"),
    }

    // Unknown member flags are refused while opening.
    let unknown_member = godot_v2(
        &[V2Entry {
            path: "strange.bin",
            data: b"x",
            flags: 2,
        }],
        false,
    );
    assert_godot_unsupported("memberflags.pck", &unknown_member);

    // Embedded trailer with an impossible size or missing leading header.
    let mut bad_embedded = b"prefix".to_vec();
    bad_embedded.extend_from_slice(&1000u64.to_le_bytes());
    bad_embedded.extend_from_slice(b"GDPC");
    assert_godot_damaged("badtrailer.bin", &bad_embedded);

    let mut no_header = b"prefix".to_vec();
    no_header.extend_from_slice(b"not-a-pck");
    no_header.extend_from_slice(&8u64.to_le_bytes());
    no_header.extend_from_slice(b"GDPC");
    assert_godot_damaged("noheader.bin", &no_header);

    // Conservative signature: magic alone or a future version is not claimed.
    assert_eq!(
        yafm_archive::container::godot::signature(Path::new("x.bin"), b"GDPC\x01\x00\x00\x00"),
        None
    );
    assert_eq!(
        yafm_archive::container::godot::signature(Path::new("x.bin"), &version3),
        None
    );
    let v1 = godot_v1(&[("a.txt", b"a")]);
    assert_eq!(
        yafm_archive::container::godot::signature(Path::new("x.bin"), &v1),
        Some(Format::GodotPck)
    );
}

// ---------------------------------------------------------------- Ren'Py RPA fixtures

#[derive(Clone)]
struct RpaPart {
    data: Vec<u8>,
    prefix: Option<Vec<u8>>,
}

fn rpa_part(data: &[u8]) -> RpaPart {
    RpaPart {
        data: data.to_vec(),
        prefix: None,
    }
}

fn format_rpa_header(version: u8, offset: u64, key: u64) -> Vec<u8> {
    let text = match version {
        2 => format!("RPA-2.0 {offset:016x}\n"),
        3 => format!("RPA-3.0 {offset:016x} {:08x}\n", key as u32),
        32 => format!("RPA-3.2 {offset:016x} 00000000 {:08x}\n", key as u32),
        4 => format!("RPA-4.0 {offset:016x} {:08x}\n", key as u32),
        _ => unreachable!(),
    };
    text.into_bytes()
}

fn push_binint(out: &mut Vec<u8>, value: u64) {
    assert!(value <= i32::MAX as u64);
    out.push(b'J');
    out.extend_from_slice(&(value as i32).to_le_bytes());
}

fn pickle_index(files: &[(&str, Vec<(u64, u64, Option<Vec<u8>>)>)]) -> Vec<u8> {
    let mut out = vec![0x80, 0x02, b'}', b'q', 0];
    let mut next_memo = 1u8;
    out.push(b'(');
    for (name, parts) in files {
        out.push(b'X');
        out.extend_from_slice(&(name.len() as u32).to_le_bytes());
        out.extend_from_slice(name.as_bytes());
        out.push(b'q');
        out.push(next_memo);
        next_memo += 1;
        out.push(b']');
        out.push(b'q');
        out.push(next_memo);
        next_memo += 1;
        for (offset, length, prefix) in parts {
            push_binint(&mut out, *offset);
            push_binint(&mut out, *length);
            if let Some(prefix) = prefix {
                assert!(prefix.len() <= 255);
                out.push(b'C');
                out.push(prefix.len() as u8);
                out.extend_from_slice(prefix);
                out.push(0x87); // TUPLE3
            } else {
                out.push(0x86); // TUPLE2
            }
            out.push(b'a'); // APPEND
        }
    }
    out.push(b'u'); // SETITEMS
    out.push(b'.');
    out
}

fn rpa_archive(version: u8, key: u64, files: &[(&str, Vec<RpaPart>)]) -> Vec<u8> {
    let header_len = format_rpa_header(version, 0, key).len() as u64;
    let xor_key = if version == 2 { 0 } else { key };
    let mut body = Vec::new();
    let mut specs: Vec<(&str, Vec<(u64, u64, Option<Vec<u8>>)>)> = Vec::new();
    let mut cursor = header_len;
    for (name, parts) in files {
        let mut list = Vec::new();
        for part in parts {
            let offset = cursor;
            let length = part.data.len() as u64;
            body.extend_from_slice(&part.data);
            cursor += length;
            list.push((offset ^ xor_key, length ^ xor_key, part.prefix.clone()));
        }
        specs.push((*name, list));
    }
    let index_offset = cursor;
    let header = format_rpa_header(version, index_offset, key);
    assert_eq!(header.len() as u64, header_len);
    let mut out = header;
    out.extend_from_slice(&body);
    out.extend_from_slice(&zlib(&pickle_index(&specs)));
    out
}

fn rpa_from_pickle(version: u8, key: u64, body: &[u8], pickle: &[u8]) -> Vec<u8> {
    let header_len = format_rpa_header(version, 0, key).len() as u64;
    let index_offset = header_len + body.len() as u64;
    let mut out = format_rpa_header(version, index_offset, key);
    out.extend_from_slice(body);
    out.extend_from_slice(&zlib(pickle));
    out
}

fn assert_renpy_damaged(name: &str, bytes: &[u8]) {
    let (_dir, path) = write(name, bytes);
    match yafm_archive::container::renpy::open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should not open as Ren'Py RPA"),
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("{name}: expected Damaged, got {other}"),
    }
}

fn assert_renpy_unsupported(name: &str, bytes: &[u8]) {
    let (_dir, path) = write(name, bytes);
    match yafm_archive::container::renpy::open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should be refused as unsupported"),
        Err(Error::Unsupported(_)) => {}
        Err(other) => panic!("{name}: expected Unsupported, got {other}"),
    }
}

#[test]
fn renpy_rpa3_extracts_prefix_fragments_and_ranges() {
    let key = 0x4242_4242u64;
    let archive_bytes = rpa_archive(
        3,
        key,
        &[
            ("script.rpyc", vec![rpa_part(b"hello world")]),
            (
                "images/bg.png",
                vec![RpaPart {
                    data: b"TAIL-DATA".to_vec(),
                    prefix: Some(b"\x89PNG".to_vec()),
                }],
            ),
            (
                "fragmented.bin",
                vec![
                    RpaPart {
                        data: b"abc".to_vec(),
                        prefix: Some(b"X".to_vec()),
                    },
                    rpa_part(b"def"),
                ],
            ),
        ],
    );
    let (_dir, path) = write("game.rpa", &archive_bytes);
    assert_eq!(detect(&path).expect("a format"), Format::RenpyRpa);
    let mut archive = open(&path, OpenOptions::default()).expect("an RPA-3.0 archive");
    assert_eq!(archive.format(), Format::RenpyRpa);
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "script.rpyc".to_string(),
            "images/bg.png".to_string(),
            "fragmented.bin".to_string(),
        ]
    );

    let script = find(archive.as_ref(), "script.rpyc");
    assert_eq!(archive.entries()[script].size, 11);
    assert_eq!(archive.entries()[script].compressed, 11);
    assert_eq!(archive.entries()[script].method, Method::Store);
    assert!(!archive.entries()[script].encrypted);
    assert_eq!(read_all(archive.as_mut(), script), b"hello world");
    assert_eq!(read_range(archive.as_mut(), script, 6, 5), b"world");
    assert_eq!(read_range(archive.as_mut(), script, 11, 4), b"");
    assert_eq!(read_range(archive.as_mut(), script, 2, 0), b"");

    let png = find(archive.as_ref(), "images/bg.png");
    let expected_png = b"\x89PNGTAIL-DATA";
    assert_eq!(archive.entries()[png].size, expected_png.len() as u64);
    assert_eq!(read_all(archive.as_mut(), png), expected_png);
    assert_eq!(read_range(archive.as_mut(), png, 1, 3), b"PNG");
    assert_eq!(read_range(archive.as_mut(), png, 4, 4), b"TAIL");
    assert_eq!(read_range(archive.as_mut(), png, 8, 100), b"-DATA");
    assert_eq!(read_range(archive.as_mut(), png, 9, 100), b"DATA");
    assert_eq!(read_range(archive.as_mut(), png, 11, 100), b"TA");

    let frag = find(archive.as_ref(), "fragmented.bin");
    assert_eq!(read_all(archive.as_mut(), frag), b"Xabcdef");
    assert_eq!(read_range(archive.as_mut(), frag, 0, 4), b"Xabc");
    assert_eq!(read_range(archive.as_mut(), frag, 2, 5), b"bcdef");
    assert_eq!(read_range(archive.as_mut(), frag, 3, 5), b"cdef");
    assert_eq!(read_range(archive.as_mut(), frag, 6, 10), b"f");
    assert_eq!(read_range(archive.as_mut(), frag, 7, 10), b"");
}

#[test]
fn renpy_supports_rpa2_rpa32_and_rpa4_headers() {
    // RPA-2.0 has no XOR key.
    let rpa2 = rpa_archive(2, 0, &[("legacy.txt", vec![rpa_part(b"rpa2")])]);
    let (_dir, path) = write("legacy.rpa", &rpa2);
    assert_eq!(detect(&path).expect("a format"), Format::RenpyRpa);
    let mut archive = open(&path, OpenOptions::default()).expect("an RPA-2.0 archive");
    assert_eq!(names(archive.as_ref()), vec!["legacy.txt".to_string()]);
    assert_eq!(read_all(archive.as_mut(), 0), b"rpa2");

    // RPA-3.2 has an extra header field before its subkey.
    let rpa32 = rpa_archive(
        32,
        0x1357_9bdf,
        &[("game/data.bin", vec![rpa_part(b"rpa32")])],
    );
    let (_dir, path) = write("custom.rpa", &rpa32);
    assert_eq!(detect(&path).expect("a format"), Format::RenpyRpa);
    let mut archive = open(&path, OpenOptions::default()).expect("an RPA-3.2 archive");
    assert_eq!(read_all(archive.as_mut(), 0), b"rpa32");

    // RPA-4.0 uses the 3.0 header layout under its own marker.
    let rpa4 = rpa_archive(
        4,
        0x0000_002a,
        &[("game/script.rpyc", vec![rpa_part(b"rpa40")])],
    );
    let (_dir, path) = write("custom4.rpa", &rpa4);
    assert_eq!(detect(&path).expect("a format"), Format::RenpyRpa);
    let mut archive = open(&path, OpenOptions::default()).expect("an RPA-4.0 archive");
    assert_eq!(read_all(archive.as_mut(), 0), b"rpa40");

    // A valid header line is claimed; prose that only starts with the marker is not.
    assert_eq!(
        yafm_archive::container::renpy::signature(
            Path::new("notes.bin"),
            b"RPA-3.0 this is not an archive\n"
        ),
        None
    );
    assert_eq!(
        yafm_archive::container::renpy::signature(Path::new("game.rpa"), &rpa2),
        Some(Format::RenpyRpa)
    );
}

#[test]
fn renpy_decodes_protocol2_bytes_prefix_through_safe_codec_global() {
    let key = 0x1234_5678u64;
    let header_len = format_rpa_header(3, 0, key).len() as u64;
    let body = b"TAIL";
    let encoded_offset = (header_len ^ key) as i32;
    let encoded_length = ((body.len() as u64) ^ key) as i32;

    let mut pickle = vec![0x80, 0x02, b'}', b'q', 0, b'('];
    let push_unicode = |out: &mut Vec<u8>, text: &str| {
        out.push(b'X');
        out.extend_from_slice(&(text.len() as u32).to_le_bytes());
        out.extend_from_slice(text.as_bytes());
    };
    push_unicode(&mut pickle, "a.bin");
    pickle.extend_from_slice(&[b'q', 1, b']', b'q', 2]);
    pickle.push(b'J');
    pickle.extend_from_slice(&encoded_offset.to_le_bytes());
    pickle.push(b'J');
    pickle.extend_from_slice(&encoded_length.to_le_bytes());
    pickle.extend_from_slice(b"c_codecs\nencode\n");
    push_unicode(&mut pickle, "HEAD");
    push_unicode(&mut pickle, "latin1");
    pickle.extend_from_slice(&[0x86, b'R', 0x87, b'a', b'u', b'.']);

    let bytes = rpa_from_pickle(3, key, body, &pickle);
    let (_dir, path) = write("codec.rpa", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a codec-encoded prefix");
    assert_eq!(read_all(archive.as_mut(), 0), b"HEADTAIL");
    assert_eq!(read_range(archive.as_mut(), 0, 2, 5), b"ADTAI");
}

#[test]
fn renpy_rejects_damaged_truncated_and_unsupported_archives() {
    assert_renpy_damaged("nonewline.rpa", b"RPA-3.0 0000000000000034 00000000");
    assert_renpy_damaged("empty.rpa", b"");
    assert_renpy_damaged(
        "badhex.rpa",
        b"RPA-3.0 zzzzzzzzzzzzzzzz 00000000\n",
    );
    assert_renpy_unsupported(
        "old.rpa",
        b"RPA-1.0 0000000000000019 00000000\nrest",
    );
    assert_renpy_unsupported(
        "future.rpa",
        b"RPA-9.9 0000000000000019 00000000\nrest",
    );
    assert_renpy_damaged(
        "outside.rpa",
        b"RPA-2.0 ffffffffffffffff\nrest",
    );

    let key = 0x4242_4242u64;
    let good = rpa_archive(
        3,
        key,
        &[("a.txt", vec![rpa_part(b"payload")])],
    );

    // Corrupted zlib stream.
    let mut corrupt = good.clone();
    let last = corrupt.len() - 3;
    corrupt[last] ^= 0xff;
    assert_renpy_damaged("corrupt.rpa", &corrupt);

    // Truncated zlib stream.
    assert_renpy_damaged("truncatedzlib.rpa", &good[..good.len() - 4]);

    // Changing the header key makes the decoded offsets point outside the file.
    let mut wrong_key = good.clone();
    wrong_key[25..33].copy_from_slice(b"00000000");
    assert_renpy_damaged("wrongkey.rpa", &wrong_key);

    // Malformed pickle documents compressed behind an otherwise valid header.
    assert_renpy_damaged(
        "truncatedpickle.rpa",
        &rpa_from_pickle(3, key, &[], &[0x80, 0x02, b'}']),
    );
    assert_renpy_damaged(
        "notdict.rpa",
        &rpa_from_pickle(3, key, &[], &[0x80, 0x02, b']', b'.']),
    );
    assert_renpy_damaged(
        "unknownop.rpa",
        &rpa_from_pickle(3, key, &[], &[0x80, 0x02, 0xff]),
    );
    assert_renpy_damaged(
        "trailing.rpa",
        &rpa_from_pickle(3, key, &[], &[0x80, 0x02, b'}', b'.', b'X']),
    );
    assert_renpy_unsupported(
        "unsafeglobal.rpa",
        &rpa_from_pickle(3, key, &[], b"\x80\x02cos\nsystem\n."),
    );
    assert_renpy_unsupported(
        "unsupportedop.rpa",
        &rpa_from_pickle(3, key, &[], &[0x80, 0x02, 0x8f, b'.']),
    );
}
