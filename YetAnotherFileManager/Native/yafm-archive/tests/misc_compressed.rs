//! Fixtures for the misc compressed formats: SWF, raw PPMd, Microsoft LZ and Android LP.
//!
//! Every fixture is assembled field by field in this file, from documented layouts and from the
//! 7-Zip readers' behaviour, so the tests exercise bounds, checksums and damaged inputs without
//! depending on an external archive file.

use std::io::Write;
use std::path::PathBuf;

use flate2::write::ZlibEncoder;
use lzma_rust2::{LzmaOptions, LzmaWriter};
use ppmd_rust::{Ppmd7aEncoder, Ppmd8Encoder, RestoreMethod};
use sha2::{Digest, Sha256};
use tempfile::TempDir;
use yafm_archive::container::{lp, mslz, ppmd, swf};
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn read_all(archive: &mut dyn Archive) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(0, &mut bytes).expect("the only member");
    bytes
}

fn read_range(archive: &mut dyn Archive, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(0, offset, len, &mut bytes)
        .expect("a range of the only member");
    bytes
}

fn damaged(result: Result<(), Error>) -> bool {
    matches!(result, Err(Error::Damaged(_)))
}

// ---------------------------------------------------------------- SWF

const SWF_VERSION: u8 = 13;

fn swf_body() -> Vec<u8> {
    // A tiny header body: RECT with nbits=0, frame rate 12.0, one frame, an End tag, and padding
    // so that the compressed bodies are comfortably longer than their headers.
    let mut body = vec![0x00, 0x00, 0x0c, 0x01, 0x00, 0x00, 0x00, 0x40, 0x00];
    for value in 0u8..72 {
        body.push(value.wrapping_mul(37).wrapping_add(11));
    }
    body
}

fn swf_fws(body: &[u8]) -> Vec<u8> {
    let total = (8 + body.len()) as u32;
    let mut bytes = Vec::with_capacity(total as usize);
    bytes.extend_from_slice(b"FWS");
    bytes.push(SWF_VERSION);
    bytes.extend_from_slice(&total.to_le_bytes());
    bytes.extend_from_slice(body);
    bytes
}

fn swf_cws(body: &[u8]) -> Vec<u8> {
    let total = (8 + body.len()) as u32;
    let mut encoder = ZlibEncoder::new(Vec::new(), flate2::Compression::default());
    encoder.write_all(body).expect("zlib body");
    let compressed = encoder.finish().expect("zlib end");

    let mut bytes = Vec::new();
    bytes.extend_from_slice(b"CWS");
    bytes.push(SWF_VERSION);
    bytes.extend_from_slice(&total.to_le_bytes());
    bytes.extend_from_slice(&compressed);
    bytes
}

fn swf_zws(body: &[u8]) -> Vec<u8> {
    let total = (8 + body.len()) as u32;
    let options = LzmaOptions::with_preset(6);
    let mut compressed = Vec::new();
    {
        let mut writer =
            LzmaWriter::new_no_header(&mut compressed, &options, true).expect("an LZMA writer");
        writer.write_all(body).expect("LZMA body");
        writer.finish().expect("LZMA end");
    }
    let mut props = [0u8; 5];
    props[0] = options.get_props();
    props[1..].copy_from_slice(&options.dict_size.to_le_bytes());

    let mut bytes = Vec::new();
    bytes.extend_from_slice(b"ZWS");
    bytes.push(SWF_VERSION);
    bytes.extend_from_slice(&total.to_le_bytes());
    bytes.extend_from_slice(&(compressed.len() as u32).to_le_bytes());
    bytes.extend_from_slice(&props);
    bytes.extend_from_slice(&compressed);
    bytes
}

#[test]
fn swf_variants_detect_and_extract_as_fws() {
    let body = swf_body();
    let total = (8 + body.len()) as u32;
    let mut expected = Vec::new();
    expected.extend_from_slice(b"FWS");
    expected.push(SWF_VERSION);
    expected.extend_from_slice(&total.to_le_bytes());
    expected.extend_from_slice(&body);

    let cases = [
        ("plain.swf", swf_fws(&body), "plain.swf", Method::Store),
        ("zlib.swf", swf_cws(&body), "zlib~.swf", Method::Deflate),
        ("lzma.swf", swf_zws(&body), "lzma~.swf", Method::Lzma),
    ];

    for (file_name, bytes, member_name, method) in cases {
        let (_dir, path) = write(file_name, &bytes);
        assert_eq!(detect(&path).expect("detect"), Format::Swf);

        let mut archive = open(&path, OpenOptions::default()).expect("an SWF");
        assert_eq!(archive.format(), Format::Swf);
        assert_eq!(archive.entries().len(), 1);
        let entry = &archive.entries()[0];
        assert_eq!(entry.name, member_name);
        assert_eq!(entry.size, expected.len() as u64);
        assert_eq!(entry.compressed, bytes.len() as u64);
        assert_eq!(entry.method, method);
        assert!(!entry.is_directory);

        assert_eq!(read_all(&mut *archive), expected);
        // A range can cross the header/body boundary and is clamped at the end.
        assert_eq!(read_range(&mut *archive, 4, 12), expected[4..16]);
        assert_eq!(read_range(&mut *archive, 8, 10), body[..10]);
        assert_eq!(
            read_range(&mut *archive, expected.len() as u64 - 4, 100),
            expected[expected.len() - 4..]
        );
        assert!(read_range(&mut *archive, expected.len() as u64, 10).is_empty());
    }
}

#[test]
fn swf_signature_checks_version_and_length() {
    let mut head = [b'F', b'W', b'S', 13, 16, 0, 0, 0];
    assert_eq!(swf::signature(&head), Some(Format::Swf));
    assert_eq!(swf::signature(&head[..7]), None);
    head[0] = b'X';
    assert_eq!(swf::signature(&head), None);
    head[0] = b'C';
    head[3] = 64;
    assert_eq!(swf::signature(&head), None);
    head[3] = 13;
    head[4..8].copy_from_slice(&((1u32 << 29) + 1).to_le_bytes());
    assert_eq!(swf::signature(&head), None);
    head[4..8].copy_from_slice(&(1u32 << 29).to_le_bytes());
    assert_eq!(swf::signature(&head), Some(Format::Swf));
}

#[test]
fn damaged_swf_files_are_rejected() {
    let body = swf_body();

    // A truncated FWS: the header's declared length no longer matches the file.
    let mut fws = swf_fws(&body);
    fws.pop();
    let (_dir, path) = write("short.swf", &fws);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A FWS that declares less than the file holds is damaged too.
    let mut fws = swf_fws(&body);
    let wrong = (fws.len() - 1) as u32;
    fws[4..8].copy_from_slice(&wrong.to_le_bytes());
    let (_dir, path) = write("long.swf", &fws);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A version outside the header's range is rejected when opened directly.
    let mut fws = swf_fws(&body);
    fws[3] = 64;
    let (_dir, path) = write("version.swf", &fws);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A CWS with a broken zlib header fails before decoding starts.
    let mut cws = swf_cws(&body);
    cws[8] = 0;
    cws[9] = 0;
    let (_dir, path) = write("badzlib.swf", &cws);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A CWS whose compressed body is cut off fails while extracting.
    let mut cws = swf_cws(&body);
    cws.truncate(cws.len() - 10);
    let (_dir, path) = write("cutzlib.swf", &cws);
    let mut archive = open(&path, OpenOptions::default()).expect("the header is still whole");
    let mut out = Vec::new();
    assert!(damaged(archive.extract(0, &mut out)));

    // A CWS whose declared length is larger than its body is damaged.
    let mut cws = swf_cws(&body);
    let wrong = (cws.len() + 4) as u32;
    cws[4..8].copy_from_slice(&wrong.to_le_bytes());
    let (_dir, path) = write("badlen.swf", &cws);
    let mut archive = open(&path, OpenOptions::default()).expect("the header is still whole");
    let mut out = Vec::new();
    assert!(damaged(archive.extract(0, &mut out)));

    // A ZWS truncated inside its declared compressed payload is rejected at open.
    let mut zws = swf_zws(&body);
    zws.truncate(zws.len() - 5);
    let (_dir, path) = write("cutlzma.swf", &zws);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A ZWS whose compressed byte count is far shorter than the stream needs fails during
    // extraction because the limited payload ends before the declared output does.
    let mut zws = swf_zws(&body);
    let packed = u32::from_le_bytes(zws[8..12].try_into().expect("four bytes"));
    assert!(packed > 5);
    zws[8..12].copy_from_slice(&5u32.to_le_bytes());
    let (_dir, path) = write("cutlzma.swf", &zws);
    let mut archive = open(&path, OpenOptions::default()).expect("the header is still whole");
    let mut out = Vec::new();
    assert!(damaged(archive.extract(0, &mut out)));
}

// ---------------------------------------------------------------- PPMd

const PPMD_SIGNATURE: [u8; 4] = [0x8F, 0xAF, 0xAC, 0x84];

fn dos_stamp(year: u16, month: u16, day: u16, hour: u16, minute: u16, second: u16) -> u32 {
    let date = ((year - 1980) << 9) | (month << 5) | day;
    let time = (hour << 11) | (minute << 5) | (second / 2);
    (u32::from(date) << 16) | u32::from(time)
}

fn pmd_fixture(
    version: u8,
    order: u32,
    memory_mb: u32,
    restore: u16,
    name: &[u8],
    plain: &[u8],
) -> Vec<u8> {
    let memory = memory_mb << 20;
    let compressed = match version {
        7 => {
            let mut encoder =
                Ppmd7aEncoder::new(Vec::new(), order, memory).expect("a PPMd7a encoder");
            encoder.write_all(plain).expect("PPMd7a data");
            encoder.finish(true).expect("PPMd7a end")
        }
        8 => {
            let method = match restore {
                0 => RestoreMethod::Restart,
                1 => RestoreMethod::CutOff,
                _ => RestoreMethod::Unsupported,
            };
            let mut encoder =
                Ppmd8Encoder::new(Vec::new(), order, memory, method).expect("a PPMd8 encoder");
            encoder.write_all(plain).expect("PPMd8 data");
            encoder.finish(true).expect("PPMd8 end")
        }
        other => panic!("no encoder for PPMd version {other}"),
    };

    let info = (u16::from(version) << 12)
        | (((memory_mb - 1) as u16 & 0xff) << 4)
        | ((order - 1) as u16 & 0x0f);
    let name_field = (restore << 14) | name.len() as u16;

    let mut bytes = Vec::new();
    bytes.extend_from_slice(&PPMD_SIGNATURE);
    bytes.extend_from_slice(&0x20u32.to_le_bytes());
    bytes.extend_from_slice(&info.to_le_bytes());
    bytes.extend_from_slice(&name_field.to_le_bytes());
    bytes.extend_from_slice(&dos_stamp(2024, 1, 2, 3, 4, 6).to_le_bytes());
    bytes.extend_from_slice(name);
    bytes.extend_from_slice(&compressed);
    bytes
}

fn text_sample() -> Vec<u8> {
    b"the quick brown fox jumps over the lazy dog\n".repeat(2000)
}

#[test]
fn pmd_versions_decode_and_extract_ranges() {
    let plain = text_sample();
    let cases = [
        (7u8, 4u32, 2u32, 0u16, "notes-v7.txt"),
        (8u8, 6u32, 2u32, 0u16, "notes-v8.txt"),
        (8u8, 4u32, 1u32, 1u16, "cutoff.txt"),
    ];

    for (version, order, memory_mb, restore, file_name) in cases {
        let name = b"doc.txt";
        let bytes = pmd_fixture(version, order, memory_mb, restore, name, &plain);
        let data_offset = 16 + name.len();
        let (_dir, path) = write(file_name, &bytes);
        assert_eq!(detect(&path).expect("detect"), Format::Ppmd);

        let mut archive = open(&path, OpenOptions::default()).expect("a PPMd file");
        assert_eq!(archive.format(), Format::Ppmd);
        let entries = archive.entries();
        assert_eq!(entries.len(), 1);
        assert_eq!(entries[0].name, "doc.txt");
        assert_eq!(entries[0].size, plain.len() as u64);
        assert_eq!(entries[0].compressed, (bytes.len() - data_offset) as u64);
        assert_eq!(entries[0].method, Method::Ppmd);
        assert!(entries[0].modified.is_some());

        assert_eq!(read_all(&mut *archive), plain);
        assert_eq!(read_range(&mut *archive, 100, 64), plain[100..164]);
        assert_eq!(
            read_range(&mut *archive, plain.len() as u64 - 20, 100),
            plain[plain.len() - 20..]
        );
        assert!(read_range(&mut *archive, plain.len() as u64, 10).is_empty());
    }
}

#[test]
fn pmd_empty_name_becomes_data() {
    let plain = b"a short member".to_vec();
    let bytes = pmd_fixture(7, 4, 1, 0, b"", &plain);
    let (_dir, path) = write("anon.pmd", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a PPMd file");
    assert_eq!(archive.entries()[0].name, "data");
    assert_eq!(read_all(&mut *archive), plain);
}

#[test]
fn damaged_and_unsupported_pmd_files_are_rejected() {
    let plain = text_sample();

    // Truncated header.
    let bytes = pmd_fixture(7, 4, 1, 0, b"doc.txt", &plain);
    let (_dir, path) = write("short-header.pmd", &bytes[..10]);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Wrong signature in a file opened directly.
    let mut bytes = pmd_fixture(7, 4, 1, 0, b"doc.txt", &plain);
    bytes[0] = 0;
    let (_dir, path) = write("bad-sig.pmd", &bytes);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Truncated name: the header points past the end of the file.
    let mut bytes = pmd_fixture(7, 4, 1, 0, b"doc.txt", &plain);
    bytes.truncate(16 + 3);
    let (_dir, path) = write("short-name.pmd", &bytes);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A name length over the 512-byte limit.
    let mut bytes = pmd_fixture(7, 4, 1, 0, b"doc.txt", &plain);
    bytes[10..12].copy_from_slice(&513u16.to_le_bytes());
    let (_dir, path) = write("long-name.pmd", &bytes);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Version 9 is a known header range but has no decoder 7-Zip supports.
    let mut bytes = pmd_fixture(8, 4, 1, 0, b"doc.txt", &plain);
    let info = u16::from_le_bytes([bytes[8], bytes[9]]);
    let info = (info & 0x0fff) | (9 << 12);
    bytes[8..10].copy_from_slice(&info.to_le_bytes());
    let (_dir, path) = write("version9.pmd", &bytes);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    // Order one is below PPMd7's minimum order.
    let mut bytes = pmd_fixture(7, 4, 1, 0, b"doc.txt", &plain);
    let info = u16::from_le_bytes([bytes[8], bytes[9]]);
    bytes[8..10].copy_from_slice(&((info & 0xfff0) | 0).to_le_bytes());
    let (_dir, path) = write("order1.pmd", &bytes);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    // A compressed stream missing its tail must not decode to a shorter member.
    let mut bytes = pmd_fixture(7, 4, 1, 0, b"doc.txt", &plain);
    bytes.truncate(bytes.len() - 6);
    let (_dir, path) = write("cut.pmd", &bytes);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));
}

// ---------------------------------------------------------------- MsLz

const MSLZ_SIGNATURE: [u8; 9] = [0x53, 0x5A, 0x44, 0x44, 0x88, 0xF0, 0x27, 0x33, 0x41];

fn mslz_literals(replace: u8, data: &[u8]) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend_from_slice(&MSLZ_SIGNATURE);
    bytes.push(replace);
    bytes.extend_from_slice(&(data.len() as u32).to_le_bytes());
    for chunk in data.chunks(8) {
        let bits = if chunk.len() == 8 {
            0xff
        } else {
            (1u8 << chunk.len()) - 1
        };
        bytes.push(bits);
        bytes.extend_from_slice(chunk);
    }
    bytes
}

#[test]
fn mslz_literals_extract_and_read_ranges() {
    let data = b"hello world";
    let bytes = mslz_literals(b'!', data);
    let (_dir, path) = write("hello.bin", &bytes);
    assert_eq!(detect(&path).expect("detect"), Format::MsLz);

    let mut archive = open(&path, OpenOptions::default()).expect("an MsLz file");
    assert_eq!(archive.format(), Format::MsLz);
    let entry = &archive.entries()[0];
    assert_eq!(entry.name, "hello");
    assert_eq!(entry.size, 11);
    assert_eq!(entry.compressed, bytes.len() as u64);
    assert!(matches!(entry.method, Method::Unknown(_)));

    assert_eq!(read_all(&mut *archive), data);
    assert_eq!(read_range(&mut *archive, 6, 5), b"world");
    assert_eq!(read_range(&mut *archive, 9, 64), b"ld");
    assert!(read_range(&mut *archive, 11, 4).is_empty());
}

#[test]
fn mslz_match_tokens_copy_from_the_window() {
    // Two equal-distance match cases: ABC + match length 3 = ABCABC, and an overlapping run of
    // eleven 'a's made from one literal and a match of length ten at distance one.
    let abc_payload = [0x07, b'A', b'B', b'C', 0xF0, 0xF0];
    let abc = {
        let mut bytes = Vec::new();
        bytes.extend_from_slice(&MSLZ_SIGNATURE);
        bytes.push(0);
        bytes.extend_from_slice(&6u32.to_le_bytes());
        bytes.extend_from_slice(&abc_payload);
        bytes
    };
    let (_dir, path) = write("abc.bin", &abc);
    let mut archive = open(&path, OpenOptions::default()).expect("an MsLz file");
    assert_eq!(read_all(&mut *archive), b"ABCABC");

    let run_payload = [0x01, b'a', 0xF0, 0xF7];
    let run = {
        let mut bytes = Vec::new();
        bytes.extend_from_slice(&MSLZ_SIGNATURE);
        bytes.push(0);
        bytes.extend_from_slice(&11u32.to_le_bytes());
        bytes.extend_from_slice(&run_payload);
        bytes
    };
    let (_dir, path) = write("run.bin", &run);
    let mut archive = open(&path, OpenOptions::default()).expect("an MsLz file");
    assert_eq!(read_all(&mut *archive), vec![b'a'; 11]);
}

#[test]
fn mslz_names_follow_the_szdd_rules() {
    let bytes = mslz_literals(b'd', b"hello world");

    let (_dir, path) = write("hello.ex_", &bytes);
    let archive = open(&path, OpenOptions::default()).expect("an MsLz file");
    assert_eq!(archive.entries()[0].name, "hello.exd");

    // With no replacement byte the character comes from the extension table.
    let bytes_zero = mslz_literals(0, b"hello world");
    let (_dir, path) = write("HELLO.EX_", &bytes_zero);
    let archive = open(&path, OpenOptions::default()).expect("an MsLz file");
    assert_eq!(archive.entries()[0].name, "HELLO.EXE");

    // An unsafe replacement byte is spelled out numerically.
    let bytes_slash = mslz_literals(b'/', b"hello world");
    let (_dir, path) = write("hello.ex_", &bytes_slash);
    let archive = open(&path, OpenOptions::default()).expect("an MsLz file");
    assert_eq!(archive.entries()[0].name, "hello.ex_47");
}

#[test]
fn damaged_mslz_files_are_rejected() {
    let data = b"hello world";
    let bytes = mslz_literals(0, data);

    // Header too short.
    let (_dir, path) = write("short.bin", &bytes[..10]);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Bad signature, opened through the module since format detection only routes matching
    // signatures and there is no `.mslz` extension fallback.
    let mut bad = bytes.clone();
    bad[0] = 0;
    let (_dir, path) = write("bad.bin", &bad);
    assert!(matches!(
        mslz::open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Uncompressed length above the Windows/7-Zip limit.
    let mut bad = bytes.clone();
    bad[10..14].copy_from_slice(&((1u32 << 31) + 1).to_le_bytes());
    let (_dir, path) = write("huge.bin", &bad);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Unused bits in the last control byte must be zero. The first eight literals use the first
    // control byte at offset 14; the second control byte is after those eight data bytes.
    let mut bad = bytes.clone();
    let second_control = 14 + 1 + 8;
    assert_eq!(bad[second_control], 0x07);
    bad[second_control] = 0xff;
    let (_dir, path) = write("padding.bin", &bad);
    let mut archive = open(&path, OpenOptions::default()).expect("the header is valid");
    assert!(damaged(archive.extract(0, &mut Vec::new())));

    // A match that would produce more than the declared length is damaged.
    let mut over = Vec::new();
    over.extend_from_slice(&MSLZ_SIGNATURE);
    over.push(0);
    over.extend_from_slice(&4u32.to_le_bytes());
    over.extend_from_slice(&[0x03, b'A', b'B', 0xF0, 0xF0]);
    let (_dir, path) = write("over.bin", &over);
    let mut archive = open(&path, OpenOptions::default()).expect("the header is valid");
    assert!(damaged(archive.extract(0, &mut Vec::new())));

    // Truncating the compressed stream is rejected by extraction.
    let mut cut = bytes.clone();
    cut.truncate(cut.len() - 2);
    let (_dir, path) = write("cut.bin", &cut);
    let mut archive = open(&path, OpenOptions::default()).expect("the header is valid");
    assert!(damaged(archive.extract(0, &mut Vec::new())));
}

#[test]
fn mslz_signature_is_the_full_szdd_magic() {
    assert_eq!(mslz::signature(&MSLZ_SIGNATURE), Some(Format::MsLz));
    assert_eq!(mslz::signature(&MSLZ_SIGNATURE[..8]), None);
    let mut bad = MSLZ_SIGNATURE;
    bad[7] = 0;
    assert_eq!(mslz::signature(&bad), None);
}

// ---------------------------------------------------------------- LP

const LP_SIGNATURE: [u8; 8] = [0x67, 0x44, 0x6c, 0x61, 0x34, 0, 0, 0];
const LP_GEOMETRY_OFFSET: usize = 4096;
const LP_METADATA_OFFSET: usize = 12288;

fn lp_geometry() -> [u8; 52] {
    let mut geometry = [0u8; 52];
    geometry[0..8].copy_from_slice(&LP_SIGNATURE);
    geometry[40..44].copy_from_slice(&4096u32.to_le_bytes()); // metadata_max_size
    geometry[44..48].copy_from_slice(&1u32.to_le_bytes()); // metadata_slot_count
    geometry[48..52].copy_from_slice(&4096u32.to_le_bytes()); // logical_block_size
    let mut hash = geometry;
    hash[8..40].fill(0);
    let digest = Sha256::digest(&hash);
    geometry[8..40].copy_from_slice(&digest);
    geometry
}

fn put_name(slot: &mut [u8], name: &str) {
    slot[..name.len()].copy_from_slice(name.as_bytes());
}

struct LpFixture {
    bytes: Vec<u8>,
    first: Vec<u8>,
    second: Vec<u8>,
}

fn lp_fixture() -> LpFixture {
    let first: Vec<u8> = (0..512).map(|value| (value as u8) ^ 0x5a).collect();
    let second: Vec<u8> = (0..1024)
        .map(|value| (value as u8).wrapping_mul(13).wrapping_add(7))
        .collect();

    let mut image = vec![0u8; 68 * 512];
    let geometry = lp_geometry();
    image[LP_GEOMETRY_OFFSET..LP_GEOMETRY_OFFSET + 52].copy_from_slice(&geometry);
    image[LP_GEOMETRY_OFFSET + 4096..LP_GEOMETRY_OFFSET + 4096 + 52].copy_from_slice(&geometry);

    // Tables: 2 partitions, 3 extents, 1 group, 1 block device.
    let mut tables = Vec::new();
    // Partition 0: "system", attributes READONLY, extents 0..2, group 0.
    let mut partition = [0u8; 52];
    put_name(&mut partition, "system");
    partition[36..40].copy_from_slice(&1u32.to_le_bytes());
    partition[40..44].copy_from_slice(&0u32.to_le_bytes());
    partition[44..48].copy_from_slice(&2u32.to_le_bytes());
    partition[48..52].copy_from_slice(&0u32.to_le_bytes());
    tables.extend_from_slice(&partition);
    // Partition 1: "vendor", extent 2..3, group 0.
    let mut partition = [0u8; 52];
    put_name(&mut partition, "vendor");
    partition[40..44].copy_from_slice(&2u32.to_le_bytes());
    partition[44..48].copy_from_slice(&1u32.to_le_bytes());
    tables.extend_from_slice(&partition);

    let extents_offset = tables.len();
    // Extent 0: one physical sector at sector 64.
    tables.extend_from_slice(&1u64.to_le_bytes());
    tables.extend_from_slice(&0u32.to_le_bytes());
    tables.extend_from_slice(&64u64.to_le_bytes());
    tables.extend_from_slice(&0u32.to_le_bytes());
    // Extent 1: one zero-filled sector.
    tables.extend_from_slice(&1u64.to_le_bytes());
    tables.extend_from_slice(&1u32.to_le_bytes());
    tables.extend_from_slice(&0u64.to_le_bytes());
    tables.extend_from_slice(&0u32.to_le_bytes());
    // Extent 2: two physical sectors starting at sector 65.
    tables.extend_from_slice(&2u64.to_le_bytes());
    tables.extend_from_slice(&0u32.to_le_bytes());
    tables.extend_from_slice(&65u64.to_le_bytes());
    tables.extend_from_slice(&0u32.to_le_bytes());

    let groups_offset = tables.len();
    let mut group = [0u8; 48];
    put_name(&mut group, "default");
    tables.extend_from_slice(&group);

    let devices_offset = tables.len();
    let mut device = [0u8; 64];
    device[0..8].copy_from_slice(&40u64.to_le_bytes()); // first_logical_sector
    device[8..12].copy_from_slice(&(1u32 << 20).to_le_bytes());
    device[16..24].copy_from_slice(&(68u64 * 512).to_le_bytes());
    put_name(&mut device[24..], "super");
    tables.extend_from_slice(&device);

    let tables_size = tables.len();
    assert_eq!(extents_offset, 104);
    assert_eq!(groups_offset, 176);
    assert_eq!(devices_offset, 224);
    assert_eq!(tables_size, 288);

    let mut header = [0u8; 128];
    header[0..4].copy_from_slice(&0x414c_5030u32.to_le_bytes());
    header[4..6].copy_from_slice(&10u16.to_le_bytes());
    header[6..8].copy_from_slice(&0u16.to_le_bytes());
    header[8..12].copy_from_slice(&128u32.to_le_bytes());
    header[44..48].copy_from_slice(&(tables_size as u32).to_le_bytes());
    let descriptor = |offset: u32, count: u32, entry: u32| -> [u8; 12] {
        let mut bytes = [0u8; 12];
        bytes[0..4].copy_from_slice(&offset.to_le_bytes());
        bytes[4..8].copy_from_slice(&count.to_le_bytes());
        bytes[8..12].copy_from_slice(&entry.to_le_bytes());
        bytes
    };
    header[80..92].copy_from_slice(&descriptor(0, 2, 52));
    header[92..104].copy_from_slice(&descriptor(extents_offset as u32, 3, 24));
    header[104..116].copy_from_slice(&descriptor(groups_offset as u32, 1, 48));
    header[116..128].copy_from_slice(&descriptor(devices_offset as u32, 1, 64));

    let tables_digest = Sha256::digest(&tables);
    header[48..80].copy_from_slice(&tables_digest);
    let mut header_hash = header;
    header_hash[12..44].fill(0);
    let header_digest = Sha256::digest(&header_hash);
    header[12..44].copy_from_slice(&header_digest);

    image[LP_METADATA_OFFSET..LP_METADATA_OFFSET + 128].copy_from_slice(&header);
    image[LP_METADATA_OFFSET + 128..LP_METADATA_OFFSET + 128 + tables_size]
        .copy_from_slice(&tables);
    image[64 * 512..64 * 512 + 512].copy_from_slice(&first);
    image[65 * 512..65 * 512 + 1024].copy_from_slice(&second);

    LpFixture {
        bytes: image,
        first,
        second,
    }
}

fn refresh_lp_header_checksum(bytes: &mut [u8]) {
    let start = LP_METADATA_OFFSET;
    let mut header = bytes[start..start + 128].to_vec();
    header[12..44].fill(0);
    let digest = Sha256::digest(&header);
    bytes[start + 12..start + 44].copy_from_slice(&digest);
}

#[test]
fn lp_lists_partitions_and_maps_extents() {
    let fixture = lp_fixture();
    let (_dir, path) = write("super.lpimg", &fixture.bytes);
    assert_eq!(detect(&path).expect("detect"), Format::Lp);

    let mut archive = open(&path, OpenOptions::default()).expect("an LP image");
    assert_eq!(archive.format(), Format::Lp);
    let entries = archive.entries();
    assert_eq!(entries.len(), 2);
    assert_eq!(entries[0].name, "system.img");
    assert_eq!(entries[0].size, 1024);
    assert_eq!(entries[0].compressed, 512);
    assert_eq!(entries[0].attributes, 1);
    assert_eq!(entries[1].name, "vendor.img");
    assert_eq!(entries[1].size, 1024);
    assert_eq!(entries[1].compressed, 1024);

    let mut expected_first = fixture.first.clone();
    expected_first.extend_from_slice(&[0u8; 512]);
    assert_eq!(archive.entries()[0].method, Method::Store);
    let mut out = Vec::new();
    archive.extract(0, &mut out).expect("the first partition");
    assert_eq!(out, expected_first);

    let mut out = Vec::new();
    archive.extract(1, &mut out).expect("the second partition");
    assert_eq!(out, fixture.second);

    // A range across the physical/zero extent boundary.
    let mut out = Vec::new();
    archive
        .extract_range(0, 500, 100, &mut out)
        .expect("a range");
    assert_eq!(out[..12], fixture.first[500..512]);
    assert_eq!(out[12..], [0u8; 88]);

    let mut out = Vec::new();
    archive
        .extract_range(0, 1000, 100, &mut out)
        .expect("a tail range");
    assert_eq!(out, [0u8; 24]);

    let mut out = Vec::new();
    archive
        .extract_range(1, 500, 600, &mut out)
        .expect("a clamped range");
    assert_eq!(out, fixture.second[500..]);

    assert!(read_range(&mut *archive, 1024, 10).is_empty());
    let mut out = Vec::new();
    archive
        .extract_range(1, 1024, 10, &mut out)
        .expect("a zero length range");
    assert!(out.is_empty());
}

#[test]
fn damaged_lp_metadata_is_rejected() {
    let fixture = lp_fixture();

    // Geometry byte changed without updating its checksum.
    let mut bad = fixture.bytes.clone();
    bad[LP_GEOMETRY_OFFSET + 40] ^= 1;
    let (_dir, path) = write("geometry.lpimg", &bad);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Header changed without updating its checksum.
    let mut bad = fixture.bytes.clone();
    bad[LP_METADATA_OFFSET + 6] ^= 1;
    let (_dir, path) = write("header.lpimg", &bad);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Table byte changed without updating its checksum.
    let mut bad = fixture.bytes.clone();
    bad[LP_METADATA_OFFSET + 128] ^= 1;
    let (_dir, path) = write("tables.lpimg", &bad);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A truncated image that still has the geometry signature.
    let (_dir, path) = write("truncated.lpimg", &fixture.bytes[..5000]);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Wrong metadata magic survives the geometry signature but fails the header check.
    let mut bad = fixture.bytes.clone();
    bad[LP_METADATA_OFFSET] ^= 1;
    let (_dir, path) = write("magic.lpimg", &bad);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A future metadata version is reported as unsupported once the checksum is valid.
    let mut future = fixture.bytes.clone();
    future[LP_METADATA_OFFSET + 4..LP_METADATA_OFFSET + 6].copy_from_slice(&11u16.to_le_bytes());
    refresh_lp_header_checksum(&mut future);
    let (_dir, path) = write("future.lpimg", &future);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    // A partition whose extent range points past the extent table is damaged even with a valid
    // tables checksum; rewrite the checksum so the reference check is what catches it.
    let mut broken = fixture.bytes.clone();
    let table = LP_METADATA_OFFSET + 128;
    broken[table + 44..table + 48].copy_from_slice(&9u32.to_le_bytes());
    let start = LP_METADATA_OFFSET + 128;
    let tables = &broken[start..start + 288];
    let digest = Sha256::digest(tables);
    broken[LP_METADATA_OFFSET + 48..LP_METADATA_OFFSET + 80].copy_from_slice(&digest);
    refresh_lp_header_checksum(&mut broken);
    let (_dir, path) = write("extents.lpimg", &broken);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A truncated data region is reported when its extent is read.
    let mut cut = fixture.bytes.clone();
    cut.truncate(64 * 512 + 100);
    let (_dir, path) = write("cut.lpimg", &cut);
    let mut archive = open(&path, OpenOptions::default()).expect("the metadata is intact");
    let mut out = Vec::new();
    assert!(damaged(archive.extract(0, &mut out)));

    assert_eq!(
        lp::signature(&fixture.bytes[..LP_GEOMETRY_OFFSET + 8]),
        Some(Format::Lp)
    );
    assert_eq!(
        lp::signature(&fixture.bytes[..LP_GEOMETRY_OFFSET + 7]),
        None
    );
}

#[test]
fn ppmd_and_lp_signatures_are_conservative() {
    assert_eq!(ppmd::signature(&PPMD_SIGNATURE), Some(Format::Ppmd));
    assert_eq!(ppmd::signature(&PPMD_SIGNATURE[..3]), None);
    let mut bad = PPMD_SIGNATURE;
    bad[3] = 0;
    assert_eq!(ppmd::signature(&bad), None);

    let fixture = lp_fixture();
    assert_eq!(
        lp::signature(&fixture.bytes[..LP_GEOMETRY_OFFSET + 8]),
        Some(Format::Lp)
    );
    let mut bad = fixture.bytes.clone();
    bad[LP_GEOMETRY_OFFSET + 7] = 1;
    assert_eq!(lp::signature(&bad[..LP_GEOMETRY_OFFSET + 8]), None);
}
