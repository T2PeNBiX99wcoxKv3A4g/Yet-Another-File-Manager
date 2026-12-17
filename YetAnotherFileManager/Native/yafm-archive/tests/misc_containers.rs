//! The remaining small containers: Android sparse images, FLV, Intel HEX, Base64 and HXS.
//!
//! Every fixture is assembled byte by byte here, so a reader that guesses at an offset or a
//! boundary fails instead of agreeing with some generator.

use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::{detect, open, Archive, Error, Format, OpenOptions};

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

fn assert_damaged(name: &str, bytes: &[u8]) {
    let (dir, path) = write(name, bytes);
    match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should not open"),
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("{name}: expected Damaged, got {other}"),
    }
    drop(dir);
}

fn assert_direct_text_damaged(name: &str, bytes: &[u8]) {
    let (dir, path) = write(name, bytes);
    match yafm_archive::container::text::open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should not open"),
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("{name}: expected Damaged, got {other}"),
    }
    drop(dir);
}

// ---------------------------------------------------------------- Android sparse

const SPARSE_RAW: u32 = 0xCAC1;
const SPARSE_FILL: u32 = 0xCAC2;
const SPARSE_DONT_CARE: u32 = 0xCAC3;
const SPARSE_CRC32: u32 = 0xCAC4;

fn sparse_header(block_size: u32, blocks: u32, chunks: u32, checksum: u32) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend_from_slice(&0xED26_FF3Au32.to_le_bytes());
    bytes.extend_from_slice(&1u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&28u16.to_le_bytes());
    bytes.extend_from_slice(&12u16.to_le_bytes());
    bytes.extend_from_slice(&block_size.to_le_bytes());
    bytes.extend_from_slice(&blocks.to_le_bytes());
    bytes.extend_from_slice(&chunks.to_le_bytes());
    bytes.extend_from_slice(&checksum.to_le_bytes());
    bytes
}

fn sparse_chunk(kind: u32, blocks: u32, data: &[u8]) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend_from_slice(&kind.to_le_bytes());
    bytes.extend_from_slice(&blocks.to_le_bytes());
    bytes.extend_from_slice(&((12 + data.len()) as u32).to_le_bytes());
    bytes.extend_from_slice(data);
    bytes
}

fn sparse_fixture() -> (Vec<u8>, Vec<u8>) {
    let block = 4096usize;
    let raw: Vec<u8> = (0..block).map(|i| (i % 251) as u8).collect();
    let pattern = [0xDEu8, 0xAD, 0xBE, 0xEF];
    let fill: Vec<u8> = (0..block).map(|i| pattern[i % 4]).collect();
    let zero = vec![0u8; block];
    let mut expanded = Vec::new();
    expanded.extend_from_slice(&raw);
    expanded.extend_from_slice(&fill);
    expanded.extend_from_slice(&zero);
    let crc = crc32fast::hash(&expanded);

    let mut image = sparse_header(block as u32, 3, 4, crc);
    image.extend_from_slice(&sparse_chunk(SPARSE_RAW, 1, &raw));
    image.extend_from_slice(&sparse_chunk(SPARSE_FILL, 1, &pattern));
    image.extend_from_slice(&sparse_chunk(SPARSE_DONT_CARE, 1, &[]));
    image.extend_from_slice(&sparse_chunk(SPARSE_CRC32, 0, &crc.to_le_bytes()));
    (image, expanded)
}

#[test]
fn sparse_image_lists_expands_and_reads_ranges() {
    let (image, expected) = sparse_fixture();
    let (_dir, path) = write("disk.bin", &image);
    assert_eq!(detect(&path).expect("a format"), Format::Sparse);

    let mut archive = open(&path, OpenOptions::default()).expect("a sparse image");
    assert_eq!(archive.format(), Format::Sparse);
    assert_eq!(names(archive.as_ref()), vec!["disk.raw".to_string()]);
    let member = archive.entries()[0].clone();
    assert_eq!(member.size, expected.len() as u64);
    assert_eq!(member.compressed, image.len() as u64);
    assert_eq!(read_all(archive.as_mut(), 0), expected);

    let block = 4096u64;
    assert_eq!(
        read_range(archive.as_mut(), 0, block - 6, 12),
        expected[(block - 6) as usize..(block + 6) as usize]
    );
    // Starting one byte into a FILL chunk rotates the four-byte pattern.
    assert_eq!(
        read_range(archive.as_mut(), 0, block + 1, 4),
        vec![0xAD, 0xBE, 0xEF, 0xDE]
    );
    assert_eq!(
        read_range(archive.as_mut(), 0, 2 * block + 17, 6),
        vec![0u8; 6]
    );
    assert_eq!(
        read_range(archive.as_mut(), 0, 2 * block - 2, 5),
        expected[(2 * block - 2) as usize..(2 * block + 3) as usize]
    );
    assert!(read_range(archive.as_mut(), 0, 3 * block, 10).is_empty());
    assert!(read_range(archive.as_mut(), 0, 3 * block + 100, 10).is_empty());
}

#[test]
fn sparse_image_checks_crc_on_full_extraction() {
    let (mut image, _) = sparse_fixture();
    let end = image.len();
    image[end - 4..].copy_from_slice(&0u32.to_le_bytes());
    let (_dir, path) = write("badcrc.simg", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("header still parses");
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(message)) => assert!(message.contains("CRC32")),
        other => panic!("expected a CRC error, got {other:?}"),
    }

    // The header checksum is checked the same way when no CRC32 chunk is present.
    let block = 512u32;
    let data = vec![0x5Au8; block as usize];
    let checksum = crc32fast::hash(&data) ^ 1;
    let mut image = sparse_header(block, 1, 1, checksum);
    image.extend_from_slice(&sparse_chunk(SPARSE_RAW, 1, &data));
    let (_dir, path) = write("badheader.simg", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("header parses");
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(0, &mut out),
        Err(Error::Damaged(_))
    ));
}

#[test]
fn sparse_image_rejects_damaged_headers_and_chunks() {
    assert_damaged("short.simg", b"\x3A\xFF\x26");

    let mut wrong_magic = sparse_header(4096, 0, 0, 0);
    wrong_magic[0] = 0;
    assert_damaged("magic.simg", &wrong_magic);

    let mut wrong_major = sparse_header(4096, 0, 0, 0);
    wrong_major[4] = 2;
    assert_damaged("major.simg", &wrong_major);

    let mut wrong_file_header = sparse_header(4096, 0, 0, 0);
    wrong_file_header[8] = 29;
    assert_damaged("filehdr.simg", &wrong_file_header);

    let mut wrong_chunk_header = sparse_header(4096, 0, 0, 0);
    wrong_chunk_header[10] = 13;
    assert_damaged("chunkhdr.simg", &wrong_chunk_header);

    assert_damaged("blocksize.simg", &sparse_header(3, 0, 0, 0));
    assert_damaged("toolarge.simg", &sparse_header(1 << 31, 0, 0, 0));

    // Header promises a chunk that the file does not contain.
    assert_damaged("missing.simg", &sparse_header(4096, 0, 1, 0));

    // Raw chunk whose length is not one block.
    let mut bad_raw = sparse_header(4096, 1, 1, 0);
    bad_raw.extend_from_slice(&sparse_chunk(SPARSE_RAW, 1, &[0u8; 100]));
    assert_damaged("rawsize.simg", &bad_raw);

    // Raw chunk whose data is cut off.
    let mut cut_raw = sparse_header(4096, 1, 1, 0);
    cut_raw.extend_from_slice(&[0xC1, 0xCA, 0, 0, 1, 0, 0, 0, 0x00, 0x10, 0, 0]);
    cut_raw.extend_from_slice(&[0u8; 50]);
    assert_damaged("rawcut.simg", &cut_raw);

    // Unknown chunk type.
    let mut unknown = sparse_header(4096, 1, 1, 0);
    unknown.extend_from_slice(&sparse_chunk(0xCAFF, 1, &[0u8; 4096]));
    assert_damaged("unknown.simg", &unknown);

    // Chunks cover fewer blocks than the header claims.
    let mut short_cover = sparse_header(4096, 2, 1, 0);
    short_cover.extend_from_slice(&sparse_chunk(SPARSE_RAW, 1, &[0u8; 4096]));
    assert_damaged("cover.simg", &short_cover);

    // CRC32 chunk that is not the last chunk.
    let mut crc_not_last = sparse_header(4096, 2, 3, 0);
    crc_not_last.extend_from_slice(&sparse_chunk(SPARSE_RAW, 1, &[0u8; 4096]));
    crc_not_last.extend_from_slice(&sparse_chunk(SPARSE_CRC32, 0, &[0u8; 4]));
    crc_not_last.extend_from_slice(&sparse_chunk(SPARSE_DONT_CARE, 1, &[]));
    assert_damaged("crclast.simg", &crc_not_last);

    // FILL chunk with the wrong payload size.
    let mut bad_fill = sparse_header(4096, 1, 1, 0);
    bad_fill.extend_from_slice(&sparse_chunk(SPARSE_FILL, 1, &[0u8; 3]));
    assert_damaged("fill.simg", &bad_fill);

    // DONT_CARE chunk that smuggles data.
    let mut bad_sparse = sparse_header(4096, 1, 1, 0);
    bad_sparse.extend_from_slice(&sparse_chunk(SPARSE_DONT_CARE, 1, &[0u8; 4]));
    assert_damaged("dontcare.simg", &bad_sparse);
}

// ---------------------------------------------------------------- FLV

fn flv_header(flags: u8) -> Vec<u8> {
    vec![b'F', b'L', b'V', 1, flags, 0, 0, 0, 9, 0, 0, 0, 0]
}

fn flv_tag(kind: u8, timestamp: u32, body: &[u8]) -> Vec<u8> {
    let size = body.len() as u32;
    let mut bytes = vec![
        kind,
        (size >> 16) as u8,
        (size >> 8) as u8,
        size as u8,
        (timestamp >> 16) as u8,
        (timestamp >> 8) as u8,
        timestamp as u8,
        (timestamp >> 24) as u8,
        0,
        0,
        0,
    ];
    bytes.extend_from_slice(body);
    bytes.extend_from_slice(&(11 + size).to_be_bytes());
    bytes
}

#[test]
fn flv_splits_audio_and_video_streams_like_seven_zip() {
    let meta = flv_tag(18, 0, &[2, 0, 10, b'o', b'n']);
    let audio_tag = flv_tag(8, 10, &[0x2F, 0x11, 0x22, 0x33]);
    let video_tag = flv_tag(9, 20, &[0x17, 0, 0, 0, 0, 0x44, 0x55, 0x66]);
    let audio_tag2 = flv_tag(8, 30, &[0x2F, 0x99]);

    let mut file = flv_header(5);
    file.extend_from_slice(&meta);
    file.extend_from_slice(&audio_tag);
    file.extend_from_slice(&video_tag);
    file.extend_from_slice(&audio_tag2);

    let (_dir, path) = write("clip.flv", &file);
    assert_eq!(detect(&path).expect("a format"), Format::Flv);
    let mut archive = open(&path, OpenOptions::default()).expect("an FLV");
    assert_eq!(archive.format(), Format::Flv);
    assert_eq!(
        names(archive.as_ref()),
        vec!["clip.audio.flv".to_string(), "clip.video.flv".to_string()]
    );

    let mut expected_audio = flv_header(4);
    expected_audio.extend_from_slice(&audio_tag);
    expected_audio.extend_from_slice(&audio_tag2);
    let mut expected_video = flv_header(1);
    expected_video.extend_from_slice(&video_tag);

    let audio_index = entry(archive.as_ref(), "clip.audio.flv");
    let video_index = entry(archive.as_ref(), "clip.video.flv");
    assert_eq!(
        archive.entries()[audio_index].size,
        expected_audio.len() as u64
    );
    assert_eq!(
        archive.entries()[video_index].size,
        expected_video.len() as u64
    );
    assert_eq!(read_all(archive.as_mut(), audio_index), expected_audio);
    assert_eq!(read_all(archive.as_mut(), video_index), expected_video);

    // A range crossing the header/tag boundary reads only the pieces it needs.
    assert_eq!(
        read_range(archive.as_mut(), audio_index, 10, 15),
        expected_audio[10..25]
    );
    assert_eq!(
        read_range(archive.as_mut(), video_index, 18, 6),
        expected_video[18..24]
    );
    assert!(read_range(
        archive.as_mut(),
        audio_index,
        expected_audio.len() as u64,
        4
    )
    .is_empty());
}

#[test]
fn flv_single_stream_extracts_raw_codec_payload() {
    let mut audio_file = flv_header(4);
    audio_file.extend_from_slice(&flv_tag(8, 0, &[0x2F, 0xAA, 0xBB]));
    let (_dir, path) = write("tone.flv", &audio_file);
    assert_eq!(detect(&path).expect("a format"), Format::Flv);
    let mut archive = open(&path, OpenOptions::default()).expect("an FLV");
    assert_eq!(names(archive.as_ref()), vec!["tone.mp3".to_string()]);
    assert_eq!(archive.entries()[0].size, 2);
    assert_eq!(read_all(archive.as_mut(), 0), vec![0xAA, 0xBB]);
    assert_eq!(read_range(archive.as_mut(), 0, 1, 1), vec![0xBB]);

    let mut video_file = flv_header(1);
    video_file.extend_from_slice(&flv_tag(9, 0, &[0x17, 0x01, 0x02, 0x03]));
    let (_dir, path) = write("silent.bin", &video_file);
    assert_eq!(detect(&path).expect("a format"), Format::Flv);
    let mut archive = open(&path, OpenOptions::default()).expect("an FLV");
    assert_eq!(names(archive.as_ref()), vec!["silent.avc".to_string()]);
    assert_eq!(read_all(archive.as_mut(), 0), vec![0x01, 0x02, 0x03]);
}

#[test]
fn flv_rejects_damaged_and_truncated_files() {
    assert_damaged("short.flv", b"FLV\x01");

    let mut bad_flags = flv_header(0x02);
    bad_flags.extend_from_slice(&flv_tag(8, 0, &[0x2F, 1]));
    assert_damaged("flags.flv", &bad_flags);

    let mut bad_offset = flv_header(4);
    bad_offset[8] = 8;
    bad_offset.extend_from_slice(&flv_tag(8, 0, &[0x2F, 1]));
    assert_damaged("offset.flv", &bad_offset);

    let mut bad_previous = flv_header(4);
    bad_previous[12] = 1;
    bad_previous.extend_from_slice(&flv_tag(8, 0, &[0x2F, 1]));
    assert_damaged("previous.flv", &bad_previous);

    let mut cut_header = flv_header(4);
    cut_header.extend_from_slice(b"\x08\x00\x00");
    assert_damaged("tagheader.flv", &cut_header);

    let mut cut_body = flv_header(4);
    let tag = flv_tag(8, 0, &[0x2F, 0x11, 0x22]);
    cut_body.extend_from_slice(&tag[..tag.len() - 2]);
    assert_damaged("tagbody.flv", &cut_body);

    let mut bad_tag_previous = flv_header(4);
    let mut tag = flv_tag(8, 0, &[0x2F, 0x11]);
    let len = tag.len();
    tag[len - 1] ^= 1;
    bad_tag_previous.extend_from_slice(&tag);
    assert_damaged("tagprevious.flv", &bad_tag_previous);

    let mut unknown_tag = flv_header(4);
    unknown_tag.extend_from_slice(&flv_tag(7, 0, &[0x2F, 0x11]));
    assert_damaged("tagtype.flv", &unknown_tag);

    let mut empty_tag = flv_header(4);
    empty_tag.extend_from_slice(&flv_tag(8, 0, &[]));
    assert_damaged("empty.flv", &empty_tag);

    let mut nonzero_stream = flv_header(4);
    let mut tag = flv_tag(9, 0, &[0x17, 0x11]);
    tag[10] = 1;
    nonzero_stream.extend_from_slice(&tag);
    assert_damaged("streamid.flv", &nonzero_stream);

    let mut metadata_only = flv_header(4);
    metadata_only.extend_from_slice(&flv_tag(18, 0, &[2, 0, 1]));
    assert_damaged("meta.flv", &metadata_only);

    let mut mixed_codec = flv_header(4);
    mixed_codec.extend_from_slice(&flv_tag(8, 0, &[0x2F, 0x11]));
    mixed_codec.extend_from_slice(&flv_tag(8, 10, &[0xAF, 0x22]));
    assert_damaged("codec.flv", &mixed_codec);
}

// ---------------------------------------------------------------- Intel HEX

fn ihex_line(addr: u16, kind: u8, data: &[u8]) -> String {
    let mut record = vec![data.len() as u8, (addr >> 8) as u8, addr as u8, kind];
    record.extend_from_slice(data);
    let sum = record.iter().fold(0u8, |sum, byte| sum.wrapping_add(*byte));
    record.push(0u8.wrapping_sub(sum));
    let mut line = String::from(":");
    for byte in record {
        line.push_str(&format!("{byte:02X}"));
    }
    line
}

fn ihex_file(records: &[String]) -> Vec<u8> {
    let mut text = String::new();
    for record in records {
        text.push_str(record);
        text.push_str("\r\n");
    }
    text.into_bytes()
}

#[test]
fn ihex_builds_address_space_with_zero_gaps() {
    let records = [
        ihex_line(0, 4, &[0x00, 0x01]),
        ihex_line(0x0010, 0, &[0xDE, 0xAD, 0xBE, 0xEF]),
        ihex_line(0x0020, 0, &[0x01, 0x02, 0x03]),
        ihex_line(0, 1, &[]),
    ];
    let (_dir, path) = write("firmware.hex", &ihex_file(&records));
    assert_eq!(detect(&path).expect("a format"), Format::IHex);
    let mut archive = open(&path, OpenOptions::default()).expect("an Intel HEX file");
    assert_eq!(archive.format(), Format::IHex);
    assert_eq!(names(archive.as_ref()), vec!["firmware.bin".to_string()]);

    let mut expected = vec![0xDE, 0xAD, 0xBE, 0xEF];
    expected.extend_from_slice(&[0u8; 12]);
    expected.extend_from_slice(&[0x01, 0x02, 0x03]);
    assert_eq!(archive.entries()[0].size, expected.len() as u64);
    assert_eq!(read_all(archive.as_mut(), 0), expected);
    assert_eq!(read_range(archive.as_mut(), 0, 2, 15), expected[2..17]);
    assert!(read_range(archive.as_mut(), 0, expected.len() as u64, 4).is_empty());
}

#[test]
fn ihex_extended_segment_ignores_start_records_and_overwrites_later_records() {
    let records = [
        ihex_line(0, 2, &[0x10, 0x00]),
        ihex_line(0x0005, 0, &[0xAA]),
        ihex_line(0, 3, &[0, 0, 0, 0]),
        ihex_line(0, 5, &[0, 0, 0, 0]),
        ihex_line(0, 1, &[]),
    ];
    let (_dir, path) = write("segment.ihex", &ihex_file(&records));
    let mut archive = open(&path, OpenOptions::default()).expect("an Intel HEX file");
    assert_eq!(names(archive.as_ref()), vec!["segment.bin".to_string()]);
    assert_eq!(archive.entries()[0].size, 1);
    assert_eq!(read_all(archive.as_mut(), 0), vec![0xAA]);

    let records = [
        ihex_line(0x0010, 0, &[1, 2, 3, 4]),
        ihex_line(0x0012, 0, &[9, 9]),
        ihex_line(0, 1, &[]),
    ];
    let (_dir, path) = write("overlap.bin", &ihex_file(&records));
    assert_eq!(detect(&path).expect("a format"), Format::IHex);
    let mut archive = open(&path, OpenOptions::default()).expect("an Intel HEX file");
    assert_eq!(read_all(archive.as_mut(), 0), vec![1, 2, 9, 9]);

    let records = [
        ihex_line(0x0020, 0, &[0xCC]),
        ihex_line(0x0010, 0, &[0xBB]),
        ihex_line(0, 1, &[]),
    ];
    let (_dir, path) = write("reverse.ihex", &ihex_file(&records));
    let mut archive = open(&path, OpenOptions::default()).expect("an Intel HEX file");
    let mut expected = vec![0xBB];
    expected.extend_from_slice(&[0u8; 15]);
    expected.push(0xCC);
    assert_eq!(read_all(archive.as_mut(), 0), expected);
}

#[test]
fn ihex_rejects_malformed_records() {
    let good = ihex_line(0, 0, &[1, 2, 3, 4]);
    let mut bad_checksum = good.clone().into_bytes();
    let last = bad_checksum.len() - 1;
    bad_checksum[last] = if bad_checksum[last] == b'0' {
        b'1'
    } else {
        b'0'
    };
    let mut bytes = bad_checksum;
    bytes.extend_from_slice(b"\r\n");
    bytes.extend_from_slice(ihex_line(0, 1, &[]).as_bytes());
    assert_damaged("checksum.hex", &bytes);

    assert_damaged("hexchar.hex", b":04000000GGGGGGGG00\r\n:00000001FF\r\n");

    // Length byte says 2 but the line carries four data bytes.
    assert_damaged("length.hex", b":0200000001020304F2\r\n:00000001FF\r\n");

    // Missing EOF record.
    assert_damaged("noeof.hex", ihex_file(&[good.clone()]).as_slice());

    // EOF record only, no data.
    assert_damaged("onlyeof.hex", b":00000001FF\r\n");

    // Unknown record type.
    let records = [ihex_line(0, 6, &[]), ihex_line(0, 1, &[])];
    assert_damaged("type.hex", &ihex_file(&records));

    // A zero-length data record.
    let records = [ihex_line(0, 0, &[]), ihex_line(0, 1, &[])];
    assert_damaged("emptydata.hex", &ihex_file(&records));

    // Extended linear address record with the wrong length.
    let records = [ihex_line(0, 4, &[0]), ihex_line(0, 1, &[])];
    assert_damaged("extlen.hex", &ihex_file(&records));

    // Truncated record in the middle of a line.
    assert_damaged("truncated.hex", b":040000000102");

    // Non-whitespace after the EOF record.
    let mut trailing = ihex_file(&[good, ihex_line(0, 1, &[])]);
    trailing.extend_from_slice(b"junk\r\n");
    assert_damaged("trailing.hex", &trailing);
}

#[test]
fn ihex_signature_is_conservative() {
    let (_dir, path) = write("notes.txt", b"Hello: this is not Intel HEX\r\n");
    assert!(matches!(
        detect(&path).expect("a format"),
        Format::Unknown(_)
    ));

    let (_dir, path) = write("colon.bin", b":040000000102030400\r\n");
    assert!(matches!(
        detect(&path).expect("a format"),
        Format::Unknown(_)
    ));
}

// ---------------------------------------------------------------- Base64

fn base64_encode(bytes: &[u8]) -> String {
    const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::new();
    for chunk in bytes.chunks(3) {
        let b0 = u32::from(chunk[0]);
        let b1 = u32::from(*chunk.get(1).unwrap_or(&0));
        let b2 = u32::from(*chunk.get(2).unwrap_or(&0));
        out.push(ALPHABET[(b0 >> 2) as usize] as char);
        out.push(ALPHABET[(((b0 & 3) << 4) | (b1 >> 4)) as usize] as char);
        if chunk.len() > 1 {
            out.push(ALPHABET[(((b1 & 0x0F) << 2) | (b2 >> 6)) as usize] as char);
        } else {
            out.push('=');
        }
        if chunk.len() > 2 {
            out.push(ALPHABET[(b2 & 0x3F) as usize] as char);
        } else {
            out.push('=');
        }
    }
    out
}

#[test]
fn base64_decodes_wrapped_text_and_ranges() {
    let mut payload = Vec::new();
    for round in 0..4u8 {
        payload.extend_from_slice(b"hello Base64 world");
        payload.extend_from_slice(&[0, 0xFF, 0x10, round]);
    }
    let encoded = base64_encode(&payload);
    let wrapped: String = encoded
        .as_bytes()
        .chunks(24)
        .map(|chunk| format!("{}\r\n", std::str::from_utf8(chunk).expect("ASCII")))
        .collect();

    let (_dir, path) = write("payload.b64", wrapped.as_bytes());
    assert_eq!(detect(&path).expect("a format"), Format::Base64);
    let mut archive = open(&path, OpenOptions::default()).expect("a Base64 file");
    assert_eq!(archive.format(), Format::Base64);
    assert_eq!(names(archive.as_ref()), vec!["payload".to_string()]);
    assert_eq!(archive.entries()[0].size, payload.len() as u64);
    assert_eq!(read_all(archive.as_mut(), 0), payload);
    assert_eq!(read_range(archive.as_mut(), 0, 5, 17), payload[5..22]);
    assert!(read_range(archive.as_mut(), 0, payload.len() as u64, 4).is_empty());

    // The signature, not the extension, decides; non-.b64 names keep their full name.
    let (_dir, path) = write("data.bin", encoded.as_bytes());
    assert_eq!(detect(&path).expect("a format"), Format::Base64);
    let mut archive = open(&path, OpenOptions::default()).expect("a Base64 file");
    assert_eq!(names(archive.as_ref()), vec!["data.bin".to_string()]);
    assert_eq!(read_all(archive.as_mut(), 0), payload);

    // Unpadded full groups work too, and ".base64" is stripped.
    let (_dir, path) = write("man.base64", b"TWFu");
    assert_eq!(detect(&path).expect("a format"), Format::Base64);
    let mut archive = open(&path, OpenOptions::default()).expect("a Base64 file");
    assert_eq!(names(archive.as_ref()), vec!["man".to_string()]);
    assert_eq!(read_all(archive.as_mut(), 0), b"Man");
}

#[test]
fn base64_rejects_malformed_text() {
    for (name, bytes) in [
        ("empty.b64", b"".as_slice()),
        ("invalid.b64", b"!!!!".as_slice()),
        ("short.b64", b"ABC".as_slice()),
        ("padlen.b64", b"YQ=".as_slice()),
        ("toomuchpad.b64", b"YQ===".as_slice()),
        ("afterpad.b64", b"YQ=A".as_slice()),
        ("trailingbits.b64", b"YR==".as_slice()),
        ("nonascii.b64", b"\xFF\xFF\xFF\xFF".as_slice()),
        ("spaceword.b64", b"hello world".as_slice()),
    ] {
        assert_direct_text_damaged(name, bytes);
    }
}

#[test]
fn base64_signature_is_conservative_for_normal_text() {
    for (name, text) in [
        (
            "plain.txt",
            &b"The quick brown fox jumps over the lazy dog.\n"[..],
        ),
        ("words.txt", &b"hello world this is ordinary prose\n"[..]),
        (
            "sentence.txt",
            &b"This is just some ordinary text without punctuation\n"[..],
        ),
        ("short.txt", &b"test\n"[..]),
    ] {
        let (_dir, path) = write(name, text);
        assert!(
            matches!(detect(&path).expect("a format"), Format::Unknown(_)),
            "{name} should not be detected as Base64"
        );
    }
}

#[test]
fn base64_large_file_detection_and_tail_damage() {
    let payload: Vec<u8> = (0..40_000).map(|i| ((i * 37) % 256) as u8).collect();
    let encoded = base64_encode(&payload);
    assert!(encoded.len() > 0x8008);

    let (_dir, path) = write("big.b64", encoded.as_bytes());
    assert_eq!(detect(&path).expect("a format"), Format::Base64);
    let mut archive = open(&path, OpenOptions::default()).expect("a large Base64 file");
    assert_eq!(read_all(archive.as_mut(), 0), payload);

    let mut corrupted = encoded.into_bytes();
    let last = corrupted.len() - 10;
    corrupted[last] = b'!';
    // The detector only sees the valid head, so it still names Base64; opening the whole file
    // finds the damaged tail and reports it as damage.
    let (_dir, path) = write("broken.b64", &corrupted);
    assert_eq!(detect(&path).expect("a format"), Format::Base64);
    match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a corrupted Base64 file should not open"),
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected Damaged, got {other}"),
    }
}

// ---------------------------------------------------------------- HXS / ITOLITLS

fn hxs_header(version: u32, header_size: u32) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend_from_slice(b"ITOLITLS");
    bytes.extend_from_slice(&version.to_le_bytes());
    bytes.extend_from_slice(&header_size.to_le_bytes());
    bytes
}

#[test]
fn hxs_signature_detects_itol_itls_and_open_reports_unsupported() {
    let mut header = hxs_header(1, 0x28);
    header.extend_from_slice(&[0u8; 24]);
    let (_dir, path) = write("help.bin", &header);
    assert_eq!(detect(&path).expect("a format"), Format::Hxs);
    match open(&path, OpenOptions::default()) {
        Err(Error::Unsupported(message)) => assert!(message.contains("ITOLITLS")),
        Ok(_) => panic!("HXS extraction is not implemented"),
        Err(other) => panic!("expected Unsupported, got {other}"),
    }

    // A header that does not match the ITOLITLS primary header is neither detected as HXS nor
    // opened as one.
    let (_dir, path) = write("wrong.bin", &hxs_header(2, 0x28));
    assert!(matches!(
        detect(&path).expect("a format"),
        Format::Unknown(_)
    ));

    let (_dir, path) = write("short.bin", b"ITOLITLS\x01\x00");
    assert!(matches!(
        detect(&path).expect("a format"),
        Format::Unknown(_)
    ));

    let (_dir, path) = write("truncated.hxs", b"ITOLITLS\x01\x00");
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Ok(_) => panic!("a truncated HXS header should not open"),
        Err(other) => panic!("expected Damaged, got {other}"),
    }

    let (_dir, path) = write("bad.hxs", &hxs_header(2, 0x28));
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Ok(_) => panic!("a bad HXS version should not open"),
        Err(other) => panic!("expected Damaged, got {other}"),
    }
}
