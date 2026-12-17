//! Legacy Ren'Py RPA-1.0 (`.rpi` + `.rpa`) and extra header-variant fixtures.

use std::io::Write;
use std::path::{Path, PathBuf};

use flate2::write::ZlibEncoder;
use flate2::Compression;
use tempfile::TempDir;
use yafm_archive::container::renpy;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn write_pair(name: &str, rpi: &[u8], rpa: &[u8]) -> (TempDir, PathBuf, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let rpi_path = dir.path().join(format!("{name}.rpi"));
    let rpa_path = dir.path().join(format!("{name}.rpa"));
    std::fs::write(&rpi_path, rpi).expect("the .rpi fixture");
    std::fs::write(&rpa_path, rpa).expect("the .rpa fixture");
    (dir, rpi_path, rpa_path)
}

fn zlib(bytes: &[u8]) -> Vec<u8> {
    let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
    encoder.write_all(bytes).expect("zlib input");
    encoder.finish().expect("zlib output")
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

fn push_binint(out: &mut Vec<u8>, value: u64) {
    assert!(value <= i32::MAX as u64);
    out.push(b'J');
    out.extend_from_slice(&(value as i32).to_le_bytes());
}

fn pickle_index(files: &[(&str, Vec<(u64, u64)>)]) -> Vec<u8> {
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
        for (offset, length) in parts {
            push_binint(&mut out, *offset);
            push_binint(&mut out, *length);
            out.push(0x86); // TUPLE2
            out.push(b'a'); // APPEND
        }
    }
    out.push(b'u'); // SETITEMS
    out.push(b'.');
    out
}

fn rpa1(files: &[(&str, Vec<Vec<u8>>)]) -> (Vec<u8>, Vec<u8>) {
    let mut data = Vec::new();
    let mut specs: Vec<(&str, Vec<(u64, u64)>)> = Vec::new();
    for (name, parts) in files {
        let mut list = Vec::new();
        for part in parts {
            let offset = data.len() as u64;
            data.extend_from_slice(part);
            list.push((offset, part.len() as u64));
        }
        specs.push((*name, list));
    }
    (zlib(&pickle_index(&specs)), data)
}

fn rpa_textual(
    key: u64,
    files: &[(&str, &[u8])],
    header: impl Fn(u64, u64) -> String,
) -> Vec<u8> {
    let header_len = header(0, key).len() as u64;
    let mut body = Vec::new();
    let mut specs: Vec<(&str, Vec<(u64, u64)>)> = Vec::new();
    let mut cursor = header_len;
    for (name, bytes) in files {
        let offset = cursor;
        let length = bytes.len() as u64;
        body.extend_from_slice(bytes);
        cursor += length;
        specs.push((*name, vec![(offset ^ key, length ^ key)]));
    }
    let index_offset = cursor;
    let mut out = header(index_offset, key).into_bytes();
    assert_eq!(out.len() as u64, header_len);
    out.extend_from_slice(&body);
    out.extend_from_slice(&zlib(&pickle_index(&specs)));
    out
}

fn assert_damaged(name: &str, bytes: &[u8]) {
    let (_dir, path) = write(name, bytes);
    match renpy::open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should not open as Ren'Py RPA"),
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("{name}: expected Damaged, got {other}"),
    }
}

fn assert_unsupported(name: &str, bytes: &[u8]) {
    let (_dir, path) = write(name, bytes);
    match renpy::open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should be refused as unsupported"),
        Err(Error::Unsupported(_)) => {}
        Err(other) => panic!("{name}: expected Unsupported, got {other}"),
    }
}

#[test]
fn rpa1_rpi_index_extracts_from_sibling_rpa_with_ranges_and_fragments() {
    let (rpi, rpa) = rpa1(&[
        ("script.rpyc", vec![b"hello legacy rpa".to_vec()]),
        (
            "images/bg.png",
            vec![b"\x89PNG".to_vec(), b"TAIL-DATA".to_vec()],
        ),
        ("empty.bin", vec![Vec::new()]),
    ]);
    let (_dir, rpi_path, _rpa_path) = write_pair("game", &rpi, &rpa);

    assert_eq!(
        renpy::signature(&rpi_path, &rpi),
        Some(Format::RenpyRpa)
    );
    assert_eq!(detect(&rpi_path).expect("a format"), Format::RenpyRpa);
    let mut archive = open(&rpi_path, OpenOptions::default()).expect("an RPA-1.0 archive");
    assert_eq!(archive.format(), Format::RenpyRpa);
    assert_eq!(
        names(archive.as_ref()),
        ["script.rpyc", "images/bg.png", "empty.bin"]
    );

    let script = find(archive.as_ref(), "script.rpyc");
    assert_eq!(archive.entries()[script].size, 16);
    assert_eq!(archive.entries()[script].compressed, 16);
    assert_eq!(archive.entries()[script].method, Method::Store);
    assert!(!archive.entries()[script].encrypted);
    assert_eq!(read_all(archive.as_mut(), script), b"hello legacy rpa");
    assert_eq!(read_range(archive.as_mut(), script, 6, 6), b"legacy");
    assert_eq!(read_range(archive.as_mut(), script, 16, 4), b"");
    assert_eq!(read_range(archive.as_mut(), script, 2, 0), b"");

    let png = find(archive.as_ref(), "images/bg.png");
    assert_eq!(read_all(archive.as_mut(), png), b"\x89PNGTAIL-DATA");
    assert_eq!(read_range(archive.as_mut(), png, 1, 3), b"PNG");
    assert_eq!(read_range(archive.as_mut(), png, 4, 4), b"TAIL");
    assert_eq!(read_range(archive.as_mut(), png, 6, 20), b"IL-DATA");

    let empty = find(archive.as_ref(), "empty.bin");
    assert_eq!(archive.entries()[empty].size, 0);
    assert_eq!(read_all(archive.as_mut(), empty), b"");
    assert_eq!(read_range(archive.as_mut(), empty, 0, 10), b"");
}

#[test]
fn rpa1_rejects_missing_data_bad_indices_and_keeps_unknown_headers_unsupported() {
    let (rpi, rpa) = rpa1(&[("a.txt", vec![b"payload".to_vec()])]);

    // The .rpi index without its sibling .rpa data file is damaged, not silently empty.
    let (_dir, rpi_path) = write("lonely.rpi", &rpi);
    assert!(matches!(
        open(&rpi_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A .rpi that is not a zlib stream is refused as damaged.
    assert_damaged("notzlib.rpi", b"this is not an rpi index");
    assert_eq!(
        renpy::signature(Path::new("notzlib.rpi"), b"this is not an rpi index"),
        None
    );

    // Truncated and corrupt zlib streams.
    assert_damaged("truncated.rpi", &rpi[..rpi.len() - 3]);
    let mut corrupt = rpi.clone();
    let last = corrupt.len() - 3;
    corrupt[last] ^= 0xFF;
    assert_damaged("corrupt.rpi", &corrupt);

    // Index data that points past the companion .rpa file.
    let bad_index = zlib(&pickle_index(&[("a.txt", vec![(1000, 10)])]));
    let (dir, rpi_path, _) = write_pair("bad", &bad_index, &rpa);
    assert!(dir.path().exists());
    assert!(matches!(
        open(&rpi_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A non-dictionary pickle root is rejected.
    let not_dict = zlib(&[0x80, 0x02, b']', b'.']);
    let (_dir, rpi_path, _) = write_pair("notdict", &not_dict, &rpa);
    assert!(matches!(
        open(&rpi_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Unsupported textual headers stay unsupported.
    assert_unsupported("old.rpa", b"RPA-1.0 0000000000000019 00000000\nrest");
    assert_unsupported("future.rpa", b"RPA-9.9 0000000000000019 00000000\nrest");
}

#[test]
fn rpa_31_alt10_and_rpa32_key_at_token_two_are_read() {
    let key = 0x1357_9bdfu64;
    let rpa31 = rpa_textual(
        key,
        &[("game/script.rpyc", b"rpa31 body")],
        |offset, key| format!("RPA-3.1 {offset:016x} {:08x}\n", key as u32),
    );
    let (_dir, path) = write("v31.rpa", &rpa31);
    assert_eq!(detect(&path).expect("a format"), Format::RenpyRpa);
    let mut archive = open(&path, OpenOptions::default()).expect("an RPA-3.1 archive");
    assert_eq!(names(archive.as_ref()), ["game/script.rpyc"]);
    assert_eq!(read_all(archive.as_mut(), 0), b"rpa31 body");

    let alt = rpa_textual(
        key,
        &[("alt/data.bin", b"alt body")],
        |offset, key| {
            let stored = key ^ 0xDABE_8DF0;
            format!("ALT-1.0 {stored:08x} {offset:016x}\n")
        },
    );
    let (_dir, path) = write("alt.rpa", &alt);
    assert_eq!(detect(&path).expect("a format"), Format::RenpyRpa);
    let mut archive = open(&path, OpenOptions::default()).expect("an ALT-1.0 archive");
    assert_eq!(read_all(archive.as_mut(), 0), b"alt body");

    // RPA-3.2 with the key as token 2 instead of token 3 falls back after validation.
    let token2 = rpa_textual(
        key,
        &[("token2/file.bin", b"token two key")],
        |offset, key| format!("RPA-3.2 {offset:016x} {:08x} 00000000\n", key as u32),
    );
    let (_dir, path) = write("token2.rpa", &token2);
    assert_eq!(detect(&path).expect("a format"), Format::RenpyRpa);
    let mut archive = open(&path, OpenOptions::default()).expect("an alternate RPA-3.2 archive");
    assert_eq!(read_all(archive.as_mut(), 0), b"token two key");
    assert_eq!(read_range(archive.as_mut(), 0, 2, 5), b"ken t");
}
