//! The readers written in this crate, against fixtures built here by hand.
//!
//! Nothing here borrows a fixture from a real disc, package or archive: the bytes are assembled field
//! by field, so a reader that guesses at an offset fails loudly instead of quietly agreeing with
//! whatever a generator happened to write.

use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::{detect, open, Archive, Error, Format, OpenOptions};

const SECTOR: usize = 2048;

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive.entries().iter().map(|entry| entry.name.clone()).collect()
}

fn entry(archive: &dyn Archive, name: &str) -> usize {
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

// ---------------------------------------------------------------- ISO 9660

struct Image {
    bytes: Vec<u8>,
}

impl Image {
    fn new(sectors: usize) -> Image {
        Image {
            bytes: vec![0u8; sectors * SECTOR],
        }
    }

    fn sector(&mut self, index: usize, bytes: &[u8]) {
        let at = index * SECTOR;
        self.bytes[at..at + bytes.len()].copy_from_slice(bytes);
    }
}

fn both16(at: &mut [u8], value: u16) {
    at[..2].copy_from_slice(&value.to_le_bytes());
    at[2..4].copy_from_slice(&value.to_be_bytes());
}

fn both32(at: &mut [u8], value: u32) {
    at[..4].copy_from_slice(&value.to_le_bytes());
    at[4..8].copy_from_slice(&value.to_be_bytes());
}

/// One directory record: its own length, the both-endian extent and size, and its identifier.
fn record(extent: u32, size: u32, flags: u8, name: &[u8]) -> Vec<u8> {
    let mut bytes = vec![0u8; 33 + name.len() + usize::from(name.len().is_multiple_of(2))];
    bytes[0] = bytes.len() as u8;
    both32(&mut bytes[2..10], extent);
    both32(&mut bytes[10..18], size);
    bytes[18..25].copy_from_slice(&[124, 1, 1, 0, 0, 0, 0]);
    bytes[25] = flags;
    both16(&mut bytes[28..32], 1);
    bytes[32] = name.len() as u8;
    bytes[33..33 + name.len()].copy_from_slice(name);
    bytes
}

/// A volume descriptor, primary (type 1) or Joliet (type 2), carrying one root record.
fn descriptor(kind: u8, root: &[u8], joliet: bool) -> Vec<u8> {
    let mut sector = vec![0u8; SECTOR];
    sector[0] = kind;
    sector[1..6].copy_from_slice(b"CD001");
    sector[6] = 1;
    if joliet {
        sector[88..91].copy_from_slice(b"%/E");
    }
    both32(&mut sector[80..88], 24);
    both16(&mut sector[120..124], 1);
    both16(&mut sector[124..128], 1);
    both16(&mut sector[128..132], 2048);
    sector[156..156 + root.len()].copy_from_slice(root);
    sector
}

fn terminator() -> Vec<u8> {
    let mut sector = vec![0u8; SECTOR];
    sector[0] = 255;
    sector[1..6].copy_from_slice(b"CD001");
    sector[6] = 1;
    sector
}

fn ucs2(text: &str) -> Vec<u8> {
    text.encode_utf16().flat_map(|unit| unit.to_be_bytes()).collect()
}

#[test]
fn an_iso_lists_and_extracts_its_files() {
    let mut image = Image::new(21);
    image.sector(16, &descriptor(1, &record(18, SECTOR as u32, 0x02, &[0]), false));
    image.sector(17, &terminator());

    let mut root = Vec::new();
    root.extend(record(18, SECTOR as u32, 0x02, &[0]));
    root.extend(record(18, SECTOR as u32, 0x02, &[1]));
    root.extend(record(19, 11, 0, b"HELLO.TXT;1"));
    image.sector(18, &root);
    image.sector(19, b"hello world");

    let (_dir, path) = write("disc.iso", &image.bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Iso);

    let mut archive = open(&path, OpenOptions::default()).expect("an iso");
    assert_eq!(archive.format(), Format::Iso);
    // `;1` is the record's version, not part of the name, and `.` and `..` are not members.
    assert_eq!(names(&*archive), ["HELLO.TXT"]);

    let index = entry(&*archive, "HELLO.TXT");
    assert_eq!(archive.entries()[index].size, 11);
    assert!(!archive.entries()[index].is_directory);
    assert_eq!(read_all(&mut *archive, index), b"hello world");

    // A range is a seek into the extent, clamped to the member's own length.
    assert_eq!(read_range(&mut *archive, index, 6, 5), b"world");
    assert_eq!(read_range(&mut *archive, index, 9, 64), b"ld");
    assert_eq!(read_range(&mut *archive, index, 11, 4), b"");
}

#[test]
fn an_iso_prefers_the_joliet_names_and_walks_into_directories() {
    let mut image = Image::new(26);
    // Primary tree: an 8.3 name and a `SUB` directory, both of which Joliet renames.
    image.sector(16, &descriptor(1, &record(19, SECTOR as u32, 0x02, &[0]), false));
    image.sector(17, &descriptor(2, &record(24, SECTOR as u32, 0x02, &[0]), true));
    image.sector(18, &terminator());

    let mut root = Vec::new();
    root.extend(record(19, SECTOR as u32, 0x02, &[0]));
    root.extend(record(19, SECTOR as u32, 0x02, &[1]));
    root.extend(record(20, SECTOR as u32, 0x02, b"SUB"));
    root.extend(record(22, 19, 0, b"LONGNA~1.TXT;1"));
    image.sector(19, &root);

    let mut sub = Vec::new();
    sub.extend(record(20, SECTOR as u32, 0x02, &[0]));
    sub.extend(record(20, SECTOR as u32, 0x02, &[1]));
    sub.extend(record(23, 5, 0, b"INNER.TXT;1"));
    image.sector(20, &sub);
    image.sector(22, b"long name contents");
    image.sector(23, b"inner");

    // Joliet tree: the same members, with the names a person would see.
    let mut joliet_root = Vec::new();
    joliet_root.extend(record(24, SECTOR as u32, 0x02, &[0]));
    joliet_root.extend(record(24, SECTOR as u32, 0x02, &[1]));
    joliet_root.extend(record(25, SECTOR as u32, 0x02, &ucs2("Sub Folder")));
    joliet_root.extend(record(22, 19, 0, &ucs2("Long Name.txt")));
    image.sector(24, &joliet_root);

    let mut joliet_sub = Vec::new();
    joliet_sub.extend(record(25, SECTOR as u32, 0x02, &[0]));
    joliet_sub.extend(record(25, SECTOR as u32, 0x02, &[1]));
    joliet_sub.extend(record(23, 5, 0, &ucs2("inner file.txt")));
    image.sector(25, &joliet_sub);

    let (_dir, path) = write("joliet.iso", &image.bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("an iso");

    // The walk is depth first, so a directory's own children come before its siblings.
    assert_eq!(
        names(&*archive),
        ["Sub Folder", "Sub Folder/inner file.txt", "Long Name.txt"]
    );
    assert!(archive.entries()[entry(&*archive, "Sub Folder")].is_directory);

    let index = entry(&*archive, "Sub Folder/inner file.txt");
    assert_eq!(read_all(&mut *archive, index), b"inner");
    let index = entry(&*archive, "Long Name.txt");
    assert_eq!(read_range(&mut *archive, index, 5, 4), b"name");
}

// ---------------------------------------------------------------- CPIO

fn pad(bytes: &mut Vec<u8>, boundary: usize) {
    while !bytes.len().is_multiple_of(boundary) {
        bytes.push(0);
    }
}

fn newc(name: &str, mode: u32, data: &[u8]) -> Vec<u8> {
    let mut bytes = b"070701".to_vec();
    for field in [
        1,
        mode,
        0,
        0,
        1,
        1_700_000_000,
        data.len() as u32,
        0,
        0,
        0,
        0,
        name.len() as u32 + 1,
        0,
    ] {
        bytes.extend_from_slice(format!("{field:08x}").as_bytes());
    }
    bytes.extend_from_slice(name.as_bytes());
    bytes.push(0);
    pad(&mut bytes, 4);
    bytes.extend_from_slice(data);
    pad(&mut bytes, 4);
    bytes
}

fn odc(name: &str, mode: u32, data: &[u8]) -> Vec<u8> {
    let mut bytes = b"070707".to_vec();
    for field in [1, 1, mode, 0, 0, 1, 0] {
        bytes.extend_from_slice(format!("{field:06o}").as_bytes());
    }
    bytes.extend_from_slice(format!("{:011o}", 1_700_000_000u64).as_bytes());
    bytes.extend_from_slice(format!("{:06o}", name.len() + 1).as_bytes());
    bytes.extend_from_slice(format!("{:011o}", data.len()).as_bytes());
    bytes.extend_from_slice(name.as_bytes());
    bytes.push(0);
    bytes.extend_from_slice(data);
    bytes
}

fn binary(name: &str, mode: u16, data: &[u8]) -> Vec<u8> {
    let mut bytes = Vec::new();
    for word in [
        0x71C7,
        0,
        1,
        mode,
        0,
        0,
        1,
        0,
        0,
        0,
        name.len() as u16 + 1,
        (data.len() >> 16) as u16,
        (data.len() & 0xFFFF) as u16,
    ] {
        bytes.extend_from_slice(&word.to_be_bytes());
    }
    bytes.extend_from_slice(name.as_bytes());
    bytes.push(0);
    pad(&mut bytes, 2);
    bytes.extend_from_slice(data);
    pad(&mut bytes, 2);
    bytes
}

fn with_trailer(mut bytes: Vec<u8>, trailer: Vec<u8>) -> Vec<u8> {
    bytes.extend(trailer);
    bytes
}

fn cpio_tree(dialect: &str) -> Vec<u8> {
    match dialect {
        "newc" => [
            newc("dir/", 0o040_755, &[]),
            newc("dir/a.txt", 0o100_644, b"alpha"),
            newc("./b.txt", 0o100_644, b"beta"),
            newc("TRAILER!!!", 0, &[]),
        ]
        .concat(),
        "odc" => [
            odc("dir/", 0o040_755, &[]),
            odc("dir/a.txt", 0o100_644, b"alpha"),
            odc("./b.txt", 0o100_644, b"beta"),
            odc("TRAILER!!!", 0, &[]),
        ]
        .concat(),
        _ => with_trailer(
            [
                binary("dir/", 0o040_755, &[]),
                binary("dir/a.txt", 0o100_644, b"alpha"),
                binary("./b.txt", 0o100_644, b"beta"),
            ]
            .concat(),
            binary("TRAILER!!!", 0, &[]),
        ),
    }
}

#[test]
fn cpio_archives_of_every_dialect_list_and_extract() {
    let bytes = cpio_tree("newc");
    let (_dir, path) = write("stream.bin", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Cpio);

    for (dialect, name) in [
        ("newc", "stream.bin"),
        ("odc", "archive.cpio"),
        ("binary", "old.cpio"),
    ] {
        let bytes = cpio_tree(dialect);
        let (_dir, path) = write(name, &bytes);
        let mut archive = open(&path, OpenOptions::default()).expect("a cpio");

        assert_eq!(archive.format(), Format::Cpio, "{dialect}");
        assert_eq!(names(&*archive), ["dir", "dir/a.txt", "b.txt"], "{dialect}");

        let index = entry(&*archive, "dir");
        assert!(archive.entries()[index].is_directory, "{dialect}");
        assert_eq!(archive.entries()[index].size, 0, "{dialect}");

        let index = entry(&*archive, "dir/a.txt");
        assert_eq!(archive.entries()[index].size, 5, "{dialect}");
        assert_eq!(read_all(&mut *archive, index), b"alpha", "{dialect}");
        assert_eq!(read_range(&mut *archive, index, 1, 3), b"lph", "{dialect}");

        let index = entry(&*archive, "b.txt");
        assert_eq!(read_all(&mut *archive, index), b"beta", "{dialect}");
    }
}

// ---------------------------------------------------------------- AR

fn ar_member(name: &str, data: &[u8]) -> Vec<u8> {
    let mut bytes = format!(
        "{name:<16}{:<12}{:<6}{:<6}{:<8}{:<10}`\n",
        1_700_000_000u64,
        0,
        0,
        "100644",
        data.len()
    )
    .into_bytes();
    bytes.extend_from_slice(data);
    if data.len() % 2 == 1 {
        bytes.push(b'\n');
    }
    bytes
}

const LONG_NAME: &str = "a-very-long-member-name-that-does-not-fit.txt";

#[test]
fn an_ar_lists_short_names_and_the_gnu_long_name_table() {
    let mut bytes = b"!<arch>\n".to_vec();
    bytes.extend(ar_member("short.txt/", b"short"));
    bytes.extend(ar_member(
        "//",
        format!("{LONG_NAME}/\n").as_bytes(),
    ));
    bytes.extend(ar_member("/0", b"a long body"));

    let (_dir, path) = write("library.a", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Ar);

    let mut archive = open(&path, OpenOptions::default()).expect("an ar");
    assert_eq!(archive.format(), Format::Ar);
    assert_eq!(names(&*archive), ["short.txt", LONG_NAME]);

    assert_eq!(read_all(&mut *archive, 0), b"short");
    // A range of an ar member is a seek into the member's slice of the file.
    assert_eq!(read_range(&mut *archive, 0, 1, 3), b"hor");
    assert_eq!(read_all(&mut *archive, 1), b"a long body");
    assert_eq!(read_range(&mut *archive, 1, 2, 4), b"long");
}

#[test]
fn an_ar_reads_bsd_names_from_the_members_body() {
    // BSD keeps the name in the body, and the size counts the name's own bytes.
    let mut body = b"bsd-name.txt\0".to_vec();
    body.extend_from_slice(b"bsd body");
    let mut bytes = b"!<arch>\n".to_vec();
    bytes.extend_from_slice(
        format!(
            "{:<16}{:<12}{:<6}{:<6}{:<8}{:<10}`\n",
            "#1/13",
            1_700_000_000u64,
            0,
            0,
            "100644",
            body.len()
        )
        .as_bytes(),
    );
    bytes.extend_from_slice(&body);
    if !body.len().is_multiple_of(2) {
        bytes.push(b'\n');
    }

    let (_dir, path) = write("bsd.a", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("an ar");
    assert_eq!(names(&*archive), ["bsd-name.txt"]);
    assert_eq!(read_all(&mut *archive, 0), b"bsd body");
}

#[test]
fn a_truncated_ar_is_damaged_rather_than_a_panic() {
    let mut cut_header = b"!<arch>\n".to_vec();
    cut_header.extend_from_slice(&ar_member("short.txt/", b"short")[..30]);
    let (_dir, path) = write("cut.a", &cut_header);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged ar, got {other:?}"),
        Ok(_) => panic!("expected a damaged ar, got a readable one"),
    }

    let mut cut_body = b"!<arch>\n".to_vec();
    cut_body.extend_from_slice(&ar_member("short.txt/", b"short")[..62]);
    let (_dir, path) = write("cut-body.a", &cut_body);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged ar, got {other:?}"),
        Ok(_) => panic!("expected a damaged ar, got a readable one"),
    }
}

// ---------------------------------------------------------------- DEB

fn crc32(bytes: &[u8]) -> u32 {
    let mut crc = 0xFFFF_FFFFu32;
    for byte in bytes {
        crc ^= u32::from(*byte);
        for _ in 0..8 {
            crc = if crc & 1 == 1 { (crc >> 1) ^ 0xEDB8_8320 } else { crc >> 1 };
        }
    }
    !crc
}

/// The shortest gzip there is: one stored deflate block inside the gzip framing.
fn gzip(bytes: &[u8]) -> Vec<u8> {
    assert!(bytes.len() < 0xFFFF);
    let mut out = vec![0x1F, 0x8B, 0x08, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xFF, 0x01];
    out.extend_from_slice(&(bytes.len() as u16).to_le_bytes());
    out.extend_from_slice(&(!(bytes.len() as u16)).to_le_bytes());
    out.extend_from_slice(bytes);
    out.extend_from_slice(&crc32(bytes).to_le_bytes());
    out.extend_from_slice(&(bytes.len() as u32).to_le_bytes());
    out
}

fn tar_header(name: &str, size: usize, directory: bool) -> Vec<u8> {
    let mut header = [0u8; 512];
    header[..name.len()].copy_from_slice(name.as_bytes());
    header[100..108].copy_from_slice(b"0000644\0");
    header[108..116].copy_from_slice(b"0000000\0");
    header[116..124].copy_from_slice(b"0000000\0");
    header[124..136].copy_from_slice(format!("{size:011o}\0").as_bytes());
    header[136..148].copy_from_slice(format!("{:011o}\0", 1_700_000_000u64).as_bytes());
    header[156] = if directory { b'5' } else { b'0' };
    header[257..263].copy_from_slice(b"ustar\0");
    header[263..265].copy_from_slice(b"00");
    header[148..156].copy_from_slice(b"        ");
    let sum: u32 = header.iter().map(|byte| u32::from(*byte)).sum();
    header[148..156].copy_from_slice(format!("{sum:06o}\0 ").as_bytes());
    header.to_vec()
}

fn tar(name: &str, data: &[u8]) -> Vec<u8> {
    let mut bytes = tar_header(name, data.len(), false);
    bytes.extend_from_slice(data);
    let padded = (512 - data.len() % 512) % 512;
    bytes.extend(std::iter::repeat_n(0u8, padded));
    bytes
}

fn tar_directory(name: &str) -> Vec<u8> {
    tar_header(name, 0, true)
}

fn tar_end() -> Vec<u8> {
    vec![0u8; 1024]
}

#[test]
fn a_deb_lists_its_members_and_the_files_inside_them() {
    let control = [tar("control", b"Package: demo\n"), tar_end()].concat();
    let data = [
        tar_directory("./etc/"),
        tar("./etc/hostname", b"demo-host\n"),
        tar_end(),
    ]
    .concat();

    let mut bytes = b"!<arch>\n".to_vec();
    bytes.extend(ar_member("debian-binary/", b"2.0\n"));
    bytes.extend(ar_member("control.tar.gz/", &gzip(&control)));
    bytes.extend(ar_member("data.tar.gz/", &gzip(&data)));

    let (_dir, path) = write("demo.deb", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Deb);

    let mut archive = open(&path, OpenOptions::default()).expect("a deb");
    assert_eq!(archive.format(), Format::Deb);

    let listed = names(&*archive);
    for wanted in [
        "debian-binary",
        "control.tar.gz",
        "data.tar.gz",
        "control/control",
        "data/etc/hostname",
    ] {
        assert!(
            listed.iter().any(|name| name == wanted),
            "the listing is missing {wanted}: {listed:?}"
        );
    }

    // A nested member is read by decompressing its holder and stepping to the member's offset.
    let index = entry(&*archive, "data/etc/hostname");
    assert_eq!(read_all(&mut *archive, index), b"demo-host\n");
    let index = entry(&*archive, "control/control");
    assert_eq!(read_all(&mut *archive, index), b"Package: demo\n");

    // The member itself is still the raw gzip, byte for byte.
    let index = entry(&*archive, "data.tar.gz");
    assert_eq!(read_all(&mut *archive, index), gzip(&data));

    // A range inside a compressed payload cannot be a seek, and says so.
    let index = entry(&*archive, "data/etc/hostname");
    let mut out = Vec::new();
    match archive.extract_range(index, 2, 4, &mut out) {
        Err(Error::Unsupported(_)) => {}
        other => panic!("expected Unsupported, got {other:?}", other = other.err()),
    }
}

// ---------------------------------------------------------------- RPM

fn rpm_bytes(payload: &[u8]) -> Vec<u8> {
    let mut bytes = vec![0u8; 96];
    bytes[..4].copy_from_slice(&[0xED, 0xAB, 0xEE, 0xDB]);
    bytes[10..19].copy_from_slice(b"demo-1.0\0");
    // An empty signature header.
    bytes.extend_from_slice(&[0x8E, 0xAD, 0xE8, 0x01, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

    // One tag in the main header: PAYLOADFORMAT, a string, "cpio".
    let data = b"cpio\0";
    bytes.extend_from_slice(&[0x8E, 0xAD, 0xE8, 0x01, 0, 0, 0, 0]);
    bytes.extend_from_slice(&1u32.to_be_bytes());
    bytes.extend_from_slice(&(data.len() as u32).to_be_bytes());
    bytes.extend_from_slice(&1124u32.to_be_bytes());
    bytes.extend_from_slice(&6u32.to_be_bytes());
    bytes.extend_from_slice(&0u32.to_be_bytes());
    bytes.extend_from_slice(&(data.len() as u32).to_be_bytes());
    bytes.extend_from_slice(data);
    while !bytes.len().is_multiple_of(8) {
        bytes.push(0);
    }

    bytes.extend_from_slice(payload);
    bytes
}

#[test]
fn an_rpm_reads_past_its_headers_and_lists_the_payload() {
    let cpio = [
        newc("./etc/hello", 0o100_644, b"hi there\n"),
        newc("TRAILER!!!", 0, &[]),
    ]
    .concat();
    let (_dir, path) = write("demo.rpm", &rpm_bytes(&gzip(&cpio)));

    assert_eq!(detect(&path).expect("a format"), Format::Rpm);
    let mut archive = open(&path, OpenOptions::default()).expect("an rpm");
    assert_eq!(archive.format(), Format::Rpm);

    assert_eq!(names(&*archive), ["payload.cpio.gz", "etc/hello"]);
    let index = entry(&*archive, "etc/hello");
    assert_eq!(read_all(&mut *archive, index), b"hi there\n");
}
