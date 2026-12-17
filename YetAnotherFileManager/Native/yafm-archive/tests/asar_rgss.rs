//! Electron ASAR and RPG Maker RGSS archives: hand-built fixtures for every supported layout.

use std::path::{Path, PathBuf};

use yafm_archive::{
    detect, open, Archive, Error, Format, Method, OpenOptions,
};

fn save(dir: &Path, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.join(name);
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent).expect("a folder for the fixture");
    }
    std::fs::write(&path, bytes).expect("the fixture bytes");
    path
}

fn opened(path: &Path) -> Box<dyn Archive> {
    open(path, OpenOptions::default()).expect("an archive")
}

fn open_err(path: &Path) -> Error {
    match open(path, OpenOptions::default()) {
        Ok(_) => panic!("expected {} to fail", path.display()),
        Err(error) => error,
    }
}

fn find(archive: &Box<dyn Archive>, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("no member named {name}"))
}

fn extract(archive: &mut Box<dyn Archive>, index: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("extract");
    out
}

fn range(archive: &mut Box<dyn Archive>, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive
        .extract_range(index, offset, len, &mut out)
        .expect("range");
    out
}

// --- ASAR ---------------------------------------------------------------------------------------

/// Wraps `json` in the two Chromium pickles Electron writes and appends `data`.
fn asar_bytes(json: &str, data: &[u8]) -> Vec<u8> {
    let json_bytes = json.as_bytes();
    let padded = (json_bytes.len() + 3) & !3;
    let payload = (4 + padded) as u32;
    let header_len = 4 + payload;
    let mut out = Vec::new();
    out.extend_from_slice(&4u32.to_le_bytes());
    out.extend_from_slice(&header_len.to_le_bytes());
    out.extend_from_slice(&payload.to_le_bytes());
    out.extend_from_slice(&(json_bytes.len() as u32).to_le_bytes());
    out.extend_from_slice(json_bytes);
    out.resize(8 + header_len as usize, 0);
    out.extend_from_slice(data);
    out
}

#[test]
fn asar_lists_extracts_and_ranges_packed_and_unpacked_members() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let hello = b"hello asar!";
    let inner: Vec<u8> = (0..10).collect();
    let mut data = Vec::new();
    data.extend_from_slice(hello);
    data.extend_from_slice(&inner);
    let total = data.len();

    let json = format!(
        r#"{{"files":{{
            "hello.txt":{{"size":11,"offset":"0","executable":true,"integrity":{{"algorithm":"SHA256","hash":"abc","blockSize":4,"blocks":[]}}}},
            "dir":{{"files":{{"inner.bin":{{"size":10,"offset":"11"}}}}}},
            "empty":{{"size":0,"offset":"{total}"}},
            "unpackedDir":{{"files":{{"deep.bin":{{"size":4,"unpacked":true}}}}}},
            "native.bin":{{"size":5,"unpacked":true}},
            "alias":{{"link":"hello.txt"}}
        }}}}"#
    );
    let bytes = asar_bytes(&json, &data);

    // Content is recognised without the extension and by the extension when it is present.
    let unnamed = save(dir.path(), "bundle.bin", &bytes);
    assert_eq!(detect(&unnamed).expect("a format"), Format::Asar);
    let path = save(dir.path(), "app.asar", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Asar);

    save(dir.path(), "app.asar.unpacked/native.bin", b"pack!");
    save(dir.path(), "app.asar.unpacked/unpackedDir/deep.bin", b"deep");

    let mut archive = opened(&path);
    assert_eq!(archive.format(), Format::Asar);
    let names: Vec<&str> = archive.entries().iter().map(|entry| entry.name.as_str()).collect();
    assert_eq!(
        names,
        [
            "hello.txt",
            "dir",
            "dir/inner.bin",
            "empty",
            "unpackedDir",
            "unpackedDir/deep.bin",
            "native.bin",
        ]
    );

    let dir_index = find(&archive, "dir");
    assert!(archive.entries()[dir_index].is_directory);
    assert_eq!(archive.entries()[dir_index].size, 0);

    let hello_index = find(&archive, "hello.txt");
    assert_eq!(archive.entries()[hello_index].size, 11);
    assert_eq!(archive.entries()[hello_index].method, Method::Store);
    assert!(!archive.entries()[hello_index].encrypted);
    assert_eq!(extract(&mut archive, hello_index), hello);
    assert_eq!(range(&mut archive, hello_index, 2, 4), b"llo ");
    assert_eq!(range(&mut archive, hello_index, 11, 5), b"");

    let inner_index = find(&archive, "dir/inner.bin");
    assert_eq!(extract(&mut archive, inner_index), inner);
    assert_eq!(range(&mut archive, inner_index, 3, 4), &inner[3..7]);
    assert_eq!(range(&mut archive, inner_index, 2, 5), &inner[2..7]);

    let empty_index = find(&archive, "empty");
    assert_eq!(extract(&mut archive, empty_index), b"");

    let native_index = find(&archive, "native.bin");
    assert_eq!(archive.entries()[native_index].size, 5);
    assert_eq!(extract(&mut archive, native_index), b"pack!");
    assert_eq!(range(&mut archive, native_index, 1, 2), b"ac");

    let deep_index = find(&archive, "unpackedDir/deep.bin");
    assert_eq!(extract(&mut archive, deep_index), b"deep");
    assert_eq!(range(&mut archive, deep_index, 1, 2), b"ee");
}

#[test]
fn asar_missing_unpacked_sibling_is_a_clear_error() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let bytes = asar_bytes(
        r#"{"files":{"gone.bin":{"size":3,"unpacked":true}}}"#,
        &[],
    );
    let path = save(dir.path(), "missing.asar", &bytes);
    let mut archive = opened(&path);
    let index = find(&archive, "gone.bin");
    let err = archive.extract(index, &mut Vec::new()).expect_err("no sibling");
    assert!(matches!(err, Error::Damaged(message) if message.contains("unpacked")));
}

#[test]
fn asar_rejects_damaged_headers() {
    let dir = tempfile::tempdir().expect("a temporary folder");

    let good = asar_bytes(r#"{"files":{"a.bin":{"size":4,"offset":"0"}}}"#, b"1234");

    let truncated = save(dir.path(), "truncated.asar", &good[..20]);
    assert!(matches!(
        open_err(&truncated),
        Error::Damaged(_)
    ));

    let bad_json = save(dir.path(), "bad-json.asar", &asar_bytes("{not json", &[]));
    assert!(matches!(
        open_err(&bad_json),
        Error::Damaged(_)
    ));

    let no_files = save(dir.path(), "no-files.asar", &asar_bytes("{}", &[]));
    assert!(matches!(
        open_err(&no_files),
        Error::Damaged(_)
    ));

    let traversal = save(
        dir.path(),
        "traversal.asar",
        &asar_bytes(r#"{"files":{"..":{"files":{}}}}"#, &[]),
    );
    assert!(matches!(
        open_err(&traversal),
        Error::Damaged(_)
    ));

    let out_of_bounds = save(
        dir.path(),
        "bounds.asar",
        &asar_bytes(r#"{"files":{"a.bin":{"size":5,"offset":"0"}}}"#, b"1234"),
    );
    assert!(matches!(
        open_err(&out_of_bounds),
        Error::Damaged(_)
    ));

    let bad_offset = save(
        dir.path(),
        "offset.asar",
        &asar_bytes(r#"{"files":{"a.bin":{"size":0,"offset":"-1"}}}"#, &[]),
    );
    assert!(matches!(
        open_err(&bad_offset),
        Error::Damaged(_)
    ));

    let deep = format!("{}{}", "[".repeat(200), "]".repeat(200));
    let too_deep = save(dir.path(), "deep.asar", &asar_bytes(&deep, &[]));
    assert!(matches!(
        open_err(&too_deep),
        Error::Damaged(_)
    ));

    let mut bad_length = good.clone();
    bad_length[12..16].copy_from_slice(&99u32.to_le_bytes());
    let bad_length_path = save(dir.path(), "length.asar", &bad_length);
    assert!(matches!(
        open_err(&bad_length_path),
        Error::Damaged(_)
    ));

    let mut bad_header_len = good.clone();
    let larger = u32::from_le_bytes(good[4..8].try_into().expect("four bytes")) + 4;
    bad_header_len[4..8].copy_from_slice(&larger.to_le_bytes());
    let bad_header_path = save(dir.path(), "header-length.asar", &bad_header_len);
    assert!(matches!(
        open_err(&bad_header_path),
        Error::Damaged(_)
    ));

    let garbage = save(dir.path(), "garbage.asar", b"this is not an asar file at all");
    assert_eq!(detect(&garbage).expect("a format"), Format::Asar);
    assert!(matches!(
        open_err(&garbage),
        Error::Damaged(_)
    ));
}

// --- RGSS ---------------------------------------------------------------------------------------

fn rgss_step(key: u32) -> u32 {
    key.wrapping_mul(7).wrapping_add(3)
}

/// XORs a whole member's bytes from its starting key, the same way the format does.
fn encrypt_data(start_key: u32, plain: &[u8]) -> Vec<u8> {
    let mut out = plain.to_vec();
    let mut key = start_key;
    let mut at = 0;
    while at + 4 <= out.len() {
        let word = u32::from_le_bytes(out[at..at + 4].try_into().expect("four bytes")) ^ key;
        out[at..at + 4].copy_from_slice(&word.to_le_bytes());
        key = rgss_step(key);
        at += 4;
    }
    if at < out.len() {
        let key_bytes = key.to_le_bytes();
        for (index, byte) in out[at..].iter_mut().enumerate() {
            *byte ^= key_bytes[index];
        }
    }
    out
}

/// Builds a version 1 archive (used by both `.rgssad` and `.rgss2a`).
fn build_v1(entries: &[(&str, &[u8])]) -> Vec<u8> {
    let mut out = Vec::new();
    out.extend_from_slice(b"RGSSAD\0\x01");
    let mut key = 0xDEAD_CAFEu32;
    for (name, data) in entries {
        let name = name.as_bytes();
        out.extend_from_slice(&((name.len() as u32) ^ key).to_le_bytes());
        key = rgss_step(key);
        for &byte in name {
            out.push(byte ^ (key as u8));
            key = rgss_step(key);
        }
        out.extend_from_slice(&((data.len() as u32) ^ key).to_le_bytes());
        key = rgss_step(key);
        out.extend_from_slice(&encrypt_data(key, data));
    }
    out
}

/// Builds a version 3 archive from its seed and (name, data, per-file key) entries.
fn build_v3(seed: u32, entries: &[(&str, &[u8], u32)]) -> Vec<u8> {
    let base = seed.wrapping_mul(9).wrapping_add(3);
    let table_start = 12u64;
    let table_len = table_start
        + entries
            .iter()
            .map(|(name, _, _)| 16 + name.len() as u64)
            .sum::<u64>()
        + 4;
    let mut table = Vec::new();
    let mut payloads = Vec::new();
    let mut offset = table_len;
    for (name, data, key) in entries {
        let name = name.as_bytes();
        table.extend_from_slice(&((offset as u32) ^ base).to_le_bytes());
        table.extend_from_slice(&((data.len() as u32) ^ base).to_le_bytes());
        table.extend_from_slice(&(key ^ base).to_le_bytes());
        table.extend_from_slice(&((name.len() as u32) ^ base).to_le_bytes());
        for (index, &byte) in name.iter().enumerate() {
            table.push(byte ^ ((base >> ((index % 4) * 8)) as u8));
        }
        payloads.push(encrypt_data(*key, data));
        offset += data.len() as u64;
    }
    table.extend_from_slice(&(0u32 ^ base).to_le_bytes());
    let mut out = Vec::new();
    out.extend_from_slice(b"RGSSAD\0\x03");
    out.extend_from_slice(&seed.to_le_bytes());
    out.extend_from_slice(&table);
    for payload in payloads {
        out.extend_from_slice(&payload);
    }
    out
}

#[test]
fn rgss_v1_lists_extracts_and_ranges() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let map = b"hello, rgss v1!";
    let theme: Vec<u8> = (0..9).collect();
    let bytes = build_v1(&[
        ("Data\\Map001.rxdata", map),
        ("Audio\\BGM\\theme.ogg", &theme),
        ("empty.bin", b""),
    ]);
    let path = save(dir.path(), "Game.rgssad", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Rgss);

    let mut archive = opened(&path);
    assert_eq!(archive.format(), Format::Rgss);
    let names: Vec<&str> = archive.entries().iter().map(|entry| entry.name.as_str()).collect();
    assert_eq!(
        names,
        ["Data/Map001.rxdata", "Audio/BGM/theme.ogg", "empty.bin"]
    );
    assert_eq!(archive.entries()[0].method, Method::Store);
    assert_eq!(archive.entries()[0].size, map.len() as u64);
    assert!(!archive.entries()[0].encrypted);

    let map_index = find(&archive, "Data/Map001.rxdata");
    assert_eq!(extract(&mut archive, map_index), map);
    assert_eq!(range(&mut archive, map_index, 0, 4), &map[..4]);
    assert_eq!(range(&mut archive, map_index, 3, 5), &map[3..8]);
    assert_eq!(range(&mut archive, map_index, 11, 100), &map[11..]);
    assert_eq!(range(&mut archive, map_index, map.len() as u64, 4), b"");

    let theme_index = find(&archive, "Audio/BGM/theme.ogg");
    assert_eq!(extract(&mut archive, theme_index), theme);
    assert_eq!(range(&mut archive, theme_index, 5, 4), &theme[5..9]);

    let empty_index = find(&archive, "empty.bin");
    assert_eq!(extract(&mut archive, empty_index), b"");
}

#[test]
fn rgss2a_uses_the_version_1_layout() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let plain = b"RPG Maker VX data";
    let bytes = build_v1(&[("Data\\Map002.rvdata", plain)]);
    let path = save(dir.path(), "Game.rgss2a", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Rgss);

    let mut archive = opened(&path);
    assert_eq!(archive.entries().len(), 1);
    assert_eq!(archive.entries()[0].name, "Data/Map002.rvdata");
    let index = find(&archive, "Data/Map002.rvdata");
    assert_eq!(extract(&mut archive, index), plain);
    assert_eq!(range(&mut archive, index, 4, 6), &plain[4..10]);
}

#[test]
fn rgss_v3_lists_extracts_and_ranges() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let picture = b"A somewhat longer payload for RGSS3.";
    let scripts = [0x04, 0x08, 0x5b, 0x00, 0x69, 0x00];
    let plain = b"0123456789abcdef";
    let bytes = build_v3(
        0x1234_5678,
        &[
            ("Graphics\\Pictures\\title.png", picture, 0x0BAD_F00D),
            ("Data\\Scripts.rvdata2", &scripts, 0xDEAD_BEEF),
            ("plain.txt", plain, 0),
        ],
    );
    let path = save(dir.path(), "Game.rgss3a", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Rgss);

    let mut archive = opened(&path);
    assert_eq!(archive.entries().len(), 3);
    assert_eq!(archive.entries()[0].name, "Graphics/Pictures/title.png");
    assert_eq!(archive.entries()[1].name, "Data/Scripts.rvdata2");
    assert_eq!(archive.entries()[0].method, Method::Store);

    let picture_index = find(&archive, "Graphics/Pictures/title.png");
    assert_eq!(extract(&mut archive, picture_index), picture);
    assert_eq!(range(&mut archive, picture_index, 2, 10), &picture[2..12]);
    assert_eq!(range(&mut archive, picture_index, 0, 4), &picture[..4]);
    assert_eq!(range(&mut archive, picture_index, 10, 1000), &picture[10..]);
    assert_eq!(range(&mut archive, picture_index, picture.len() as u64, 4), b"");

    let scripts_index = find(&archive, "Data/Scripts.rvdata2");
    assert_eq!(extract(&mut archive, scripts_index), scripts);
    assert_eq!(range(&mut archive, scripts_index, 3, 2), &scripts[3..5]);
    assert_eq!(range(&mut archive, scripts_index, 1, 1), &scripts[1..2]);

    let plain_index = find(&archive, "plain.txt");
    assert_eq!(extract(&mut archive, plain_index), plain);
    assert_eq!(range(&mut archive, plain_index, 4, 8), &plain[4..12]);
}

#[test]
fn rgss_empty_archives_open_with_no_entries() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = save(dir.path(), "empty.rgssad", b"RGSSAD\0\x01");
    let archive = opened(&path);
    assert!(archive.entries().is_empty());

    let bytes = build_v3(0xAABB_CCDD, &[]);
    let path = save(dir.path(), "empty.rgss3a", &bytes);
    let archive = opened(&path);
    assert!(archive.entries().is_empty());
}

#[test]
fn rgss_rejects_unsupported_versions_and_damaged_files() {
    let dir = tempfile::tempdir().expect("a temporary folder");

    let version2 = save(dir.path(), "v2.rgss2a", b"RGSSAD\0\x02rest");
    assert_eq!(detect(&version2).expect("a format"), Format::Rgss);
    let err = open_err(&version2);
    assert!(matches!(err, Error::Unsupported(message) if message.contains("version 2")));

    let bad_magic = save(dir.path(), "bad.rgssad", b"NOTRGSS!");
    assert!(matches!(
        open_err(&bad_magic),
        Error::Damaged(_)
    ));

    let short = save(dir.path(), "short.rgssad", b"RGSSAD\0");
    assert!(matches!(
        open_err(&short),
        Error::Damaged(_)
    ));

    let valid_v1 = build_v1(&[("Data\\Map001.rxdata", b"0123456789")]);
    let truncated_name = save(
        dir.path(),
        "name.rgssad",
        &valid_v1[..8 + 4 + 2],
    );
    assert!(matches!(
        open_err(&truncated_name),
        Error::Damaged(_)
    ));

    let truncated_data = save(
        dir.path(),
        "data.rgssad",
        &valid_v1[..valid_v1.len() - 3],
    );
    assert!(matches!(
        open_err(&truncated_data),
        Error::Damaged(_)
    ));

    let mut trailing = valid_v1.clone();
    trailing.extend_from_slice(&[0, 0]);
    let trailing_path = save(dir.path(), "trailing.rgssad", &trailing);
    assert!(matches!(
        open_err(&trailing_path),
        Error::Damaged(_)
    ));

    let no_table = save(dir.path(), "table.rgss3a", b"RGSSAD\0\x03\x01\x02\x03\x04");
    assert!(matches!(
        open_err(&no_table),
        Error::Damaged(_)
    ));

    let seed = 0x1122_3344u32;
    let base = seed.wrapping_mul(9).wrapping_add(3);
    let valid_v3 = build_v3(seed, &[("a.txt", b"abc", 0xCAFE_BABE)]);

    let truncated_table = save(dir.path(), "short-table.rgss3a", &valid_v3[..12 + 8]);
    assert!(matches!(
        open_err(&truncated_table),
        Error::Damaged(_)
    ));

    let truncated_v3_name = save(
        dir.path(),
        "short-name.rgss3a",
        &valid_v3[..12 + 16 + 2],
    );
    assert!(matches!(
        open_err(&truncated_v3_name),
        Error::Damaged(_)
    ));

    let truncated_v3_data = save(
        dir.path(),
        "short-data.rgss3a",
        &valid_v3[..valid_v3.len() - 1],
    );
    assert!(matches!(
        open_err(&truncated_v3_data),
        Error::Damaged(_)
    ));

    let mut overlaps_table = valid_v3.clone();
    overlaps_table[12..16].copy_from_slice(&(12u32 ^ base).to_le_bytes());
    let overlaps_path = save(dir.path(), "overlap.rgss3a", &overlaps_table);
    assert!(matches!(
        open_err(&overlaps_path),
        Error::Damaged(_)
    ));

    let mut past_end = valid_v3.clone();
    let offset = (valid_v3.len() as u32) - 2;
    past_end[12..16].copy_from_slice(&(offset ^ base).to_le_bytes());
    let past_end_path = save(dir.path(), "past-end.rgss3a", &past_end);
    assert!(matches!(
        open_err(&past_end_path),
        Error::Damaged(_)
    ));

    let mut bad_name_len = valid_v3.clone();
    bad_name_len[24..28].copy_from_slice(&(1_000_000u32 ^ base).to_le_bytes());
    let bad_name_path = save(dir.path(), "bad-name.rgss3a", &bad_name_len);
    assert!(matches!(
        open_err(&bad_name_path),
        Error::Damaged(_)
    ));

    let garbage = save(dir.path(), "garbage.rgss3a", b"not an rgss archive");
    assert_eq!(detect(&garbage).expect("a format"), Format::Rgss);
    assert!(matches!(
        open_err(&garbage),
        Error::Damaged(_)
    ));
}
