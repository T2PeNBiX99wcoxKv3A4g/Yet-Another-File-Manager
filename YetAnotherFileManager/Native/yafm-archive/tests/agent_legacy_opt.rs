//! Focused regression tests for the legacy-container optimizations: CAB cursor reuse, CHM
//! control parsing, LZH CRC/scratch reuse, and ARJ stored streaming/reusable buffers.

use std::io::Write;
use std::path::PathBuf;

use yafm_archive::{open, Archive, Error, Format, OpenOptions};

// ---------------------------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------------------------

fn write_fixture(directory: &tempfile::TempDir, name: &str, bytes: &[u8]) -> std::path::PathBuf {
    let path = directory.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    path
}

fn open_bytes(name: &str, bytes: &[u8]) -> (tempfile::TempDir, Box<dyn Archive>) {
    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = write_fixture(&directory, name, bytes);
    let archive = open(&path, OpenOptions::default()).expect("an archive");
    (directory, archive)
}

fn extract(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("the member");
    bytes
}

fn extract_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("the range");
    bytes
}

fn decode_base64(text: &str) -> Vec<u8> {
    let mut bytes = Vec::new();
    let mut accumulator = 0u32;
    let mut bits = 0u32;
    for byte in text.bytes() {
        let value = match byte {
            b'A'..=b'Z' => u32::from(byte - b'A'),
            b'a'..=b'z' => u32::from(byte - b'a') + 26,
            b'0'..=b'9' => u32::from(byte - b'0') + 52,
            b'+' => 62,
            b'/' => 63,
            _ => continue,
        };
        accumulator = (accumulator << 6) | value;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            bytes.push((accumulator >> bits) as u8);
            accumulator &= (1 << bits) - 1;
        }
    }
    bytes
}

fn push_u16(out: &mut Vec<u8>, value: u16) {
    out.extend_from_slice(&value.to_le_bytes());
}

fn push_u32(out: &mut Vec<u8>, value: u32) {
    out.extend_from_slice(&value.to_le_bytes());
}

// ---------------------------------------------------------------------------------------------
// CAB
// ---------------------------------------------------------------------------------------------

/// One MSZIP folder holding `first.txt` and `second.txt`.
const CAB_MSZIP: &str = "\
TVNDRgAAAADAAQAAAAAAACwAAAAAAAAAAwEBAAIAAADABwAAYQAAAAIAAQAoAAAAAAAAAAAAjl0QGSAAZmlyc3QudHh0AJaf\
AAAoAAAAAACOXRAZIABzZWNvbmQudHh0AIF2oL4gAQCAQ0vt3DFOxDAQQNF+TzEHQHsSSgpEl806irVJjGKjhdvjDQUHoOSV\
Y735mhN4ynttsab1kvYoU7Q5xThc8pbaqaaxbNdY+nB6+X2P+55b11NZrrUv5HqQyFsrcVnKeKtnnud5nud5nud5nud5nud5\
nud5nud5nud5nud5nud5nud5nud5nud5nud5nud5nud5nud5nud5nv+TH7br42+sLWpZU6xlT9HSZ+vj8WXWMtT2Y6Ovb6XF\
9LEsp+e317il9F4jt57eU6oxjHupNaZ9WFN9ivucx/mxdJ+/YjiO6Lf0ufQTal8Z1rOOjo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6O\
jo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojs6/7HwDsgWLLi8Avh9DS+3QIQEAAACAoP+vnWHhAAE/HA6Hw+FwOBwOh8Ph\
cDgcDofD4XA4HA6Hw+HcTg==";

/// One LZX folder holding `second.txt` only.
const CAB_LZX: &str = "\
TVNDRgAAAABVAQAAAAAAACwAAAAAAAAAAwEBAAEAAAAKBAAARwAAAAIAAxWWnwAAAAAAAAAAjl0QGSAAc2Vjb25kLnR4dABS\
Z4sF9AAAgFuAgI0JIGr5idUAsgAAIwAAM0QAUg4NeCTMD/SAEAmPmmWSlpPbimr//7D+AIAAANQIAQABSf+E0SyEGRnRHGAg\
wG0gmgD0AT1i//6/f+TfAAQAAAAABgBEiN0XMzV1Mu/72Z9hbFpdxq5DOXfGGWXJwq5fypC22+Lva0NDKfJVZa/oNAD8AAAA\
AAAAAAAAAAAAAAAAAAEAjlUsvoVxhyUSpt+e8iXay8581U++TB32jAn2t194jn7uvmzYe4w5+NOdvWdV3OVczU2rkx4Oz+rF\
2fN2X2/iz43/+xn+kjkNrJ/60wBAAAAAAAAAAAAAABoAAADKAJcfCgCWHwAAAAAAAAEAAMA=";

/// Enough for the LZH fixture below.
const LHA_LEVEL_1: &str = "\
IcotbGg1LUEAAABFAAAAAFOxWAABCHRleHQudHh0glJVAAAAFkEAACUeAAAAAIAAAAAgIQEBAVQQUAgAAAAAAAAAAAAAAAAA\
AAAAAgAYAAfuSSSSSSRnjxjIQNUQNq5zQ+v55AA=";

fn cabinet_first() -> &'static [u8] {
    b"first member of the cabinet\nsecond line\n"
}

fn cabinet_second() -> Vec<u8> {
    let mut text = Vec::new();
    for _ in 0..400 {
        text.extend_from_slice(b"The cabinet writer folds this line into blocks.\n");
    }
    text.extend_from_slice(b"and then some more text so the last block is not full\n");
    for _ in 0..300 {
        text.extend_from_slice(b"LZX keeps its trees across frames, which is why a folder is one stream.\n");
    }
    text
}

fn lzh_text() -> Vec<u8> {
    let mut text = Vec::new();
    text.extend_from_slice(b"abcabcabcabcabcabc");
    for _ in 0..3 {
        text.extend_from_slice(b"LHA LZSS window ");
    }
    text.extend_from_slice(b"abc");
    text
}

#[test]
fn a_cached_mszip_cabinet_serves_forward_backward_and_range_reads() {
    let bytes = decode_base64(CAB_MSZIP);
    let (_directory, mut archive) = open_bytes("multi.cab", &bytes);
    assert_eq!(archive.format(), Format::Cab);
    let first = cabinet_first();
    let second = cabinet_second();

    assert_eq!(extract(&mut *archive, 0), first);
    assert_eq!(extract(&mut *archive, 1), second);
    // Same folder, same cursor: the second member is served after the first without losing state.
    assert_eq!(extract(&mut *archive, 1), second);
    // Ranges inside the retained last block and a request that must rewind to block zero.
    assert_eq!(extract_range(&mut *archive, 1, 1000, 32), second[1000..1032]);
    assert_eq!(extract_range(&mut *archive, 0, 4, 9), first[4..13]);
    assert_eq!(extract_range(&mut *archive, 0, 0, first.len()), first);
    assert_eq!(extract(&mut *archive, 0), first);
    assert_eq!(extract(&mut *archive, 1), second);
    assert!(extract_range(&mut *archive, 1, second.len() as u64 + 10, 8).is_empty());
}

#[test]
fn a_cached_lzx_cabinet_reuses_and_rewinds_its_folder() {
    let bytes = decode_base64(CAB_LZX);
    let (_directory, mut archive) = open_bytes("lzx.cab", &bytes);
    let expected = cabinet_second();

    assert_eq!(extract(&mut *archive, 0), expected);
    assert_eq!(extract(&mut *archive, 0), expected);
    assert_eq!(extract_range(&mut *archive, 0, 1000, 32), expected[1000..1032]);
    // Cross a 32 KiB block edge.
    let cross = extract_range(&mut *archive, 0, 32_000, 2_000);
    assert_eq!(cross, expected[32_000..34_000]);
    assert_eq!(extract_range(&mut *archive, 0, 0, 64), expected[..64]);
    assert_eq!(extract(&mut *archive, 0), expected);
}

fn cabinet_checksum(bytes: &[u8]) -> u32 {
    let mut sum = 0u32;
    let (words, rest) = bytes.as_chunks::<4>();
    for word in words {
        sum ^= u32::from_le_bytes(*word);
    }
    if !rest.is_empty() {
        let mut tail = 0u32;
        for byte in rest {
            tail = (tail << 8) | u32::from(*byte);
        }
        sum ^= tail;
    }
    sum
}

fn build_stored_cabinet(blocks: &[&[u8]], files: &[(&str, u32, u32)]) -> Vec<u8> {
    let mut bytes = vec![0u8; 36];
    bytes.extend_from_slice(&[0u8; 8]); // one folder entry
    let first_block = bytes.len() as u32;
    for block in blocks {
        let mut payload = Vec::new();
        payload.extend_from_slice(&(block.len() as u16).to_le_bytes());
        payload.extend_from_slice(&(block.len() as u16).to_le_bytes());
        payload.extend_from_slice(block);
        let checksum = cabinet_checksum(&payload);
        bytes.extend_from_slice(&checksum.to_le_bytes());
        bytes.extend_from_slice(&payload);
    }
    let first_file = bytes.len() as u32;
    for (name, size, offset) in files {
        let start = bytes.len();
        bytes.extend_from_slice(&[0u8; 16]);
        bytes[start..start + 4].copy_from_slice(&size.to_le_bytes());
        bytes[start + 4..start + 8].copy_from_slice(&offset.to_le_bytes());
        bytes[start + 8..start + 10].copy_from_slice(&0u16.to_le_bytes()); // folder 0
        bytes.extend_from_slice(name.as_bytes());
        bytes.push(0);
    }
    let cabinet_size = bytes.len() as u32;
    bytes[0..4].copy_from_slice(b"MSCF");
    bytes[8..12].copy_from_slice(&cabinet_size.to_le_bytes());
    bytes[16..20].copy_from_slice(&first_file.to_le_bytes());
    bytes[26..28].copy_from_slice(&1u16.to_le_bytes());
    bytes[28..30].copy_from_slice(&(files.len() as u16).to_le_bytes());
    bytes[30..32].copy_from_slice(&0u16.to_le_bytes());
    bytes[36..40].copy_from_slice(&first_block.to_le_bytes());
    bytes[40..42].copy_from_slice(&(blocks.len() as u16).to_le_bytes());
    bytes[42..44].copy_from_slice(&0u16.to_le_bytes()); // stored
    bytes
}

#[test]
fn a_stored_cabinet_reads_blocks_with_reused_scratch_buffers() {
    let bytes = build_stored_cabinet(
        &[b"hello", b" world"],
        &[("all.txt", 11, 0), ("tail.txt", 6, 5)],
    );
    let (_directory, mut archive) = open_bytes("stored.cab", &bytes);
    assert_eq!(extract(&mut *archive, 0), b"hello world");
    assert_eq!(extract(&mut *archive, 1), b" world");
    assert_eq!(extract(&mut *archive, 0), b"hello world");
    assert_eq!(extract_range(&mut *archive, 0, 3, 5), b"lo wo");
    assert_eq!(extract_range(&mut *archive, 1, 1, 4), b"worl");

    // Flipping a block payload byte breaks the block checksum.
    let mut damaged = bytes;
    damaged[52] ^= 0x01; // first block's payload starts after the 36-byte header, folder and block header
    let (_directory, mut archive) = open_bytes("bad.cab", &damaged);
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::Damaged(message)) => assert!(message.contains("checksummed"), "{message}"),
        other => panic!("expected a damaged block, got {other:?}"),
    }
}

// ---------------------------------------------------------------------------------------------
// LZH
// ---------------------------------------------------------------------------------------------

#[test]
fn an_lha_member_extracts_repeatedly_through_the_shared_handle_and_buffer() {
    let bytes = decode_base64(LHA_LEVEL_1);
    let (_directory, mut archive) = open_bytes("level1.lzh", &bytes);
    let expected = lzh_text();
    assert_eq!(archive.entries()[0].name, "text.txt");
    assert_eq!(extract(&mut *archive, 0), expected);
    assert_eq!(extract(&mut *archive, 0), expected);
    assert_eq!(extract_range(&mut *archive, 0, 18, 16), expected[18..34]);
    assert_eq!(extract_range(&mut *archive, 0, 4, 3), expected[4..7]);
    assert_eq!(extract(&mut *archive, 0), expected);
}

// ---------------------------------------------------------------------------------------------
// ARJ
// ---------------------------------------------------------------------------------------------

fn build_stored_arj(files: &[(&str, &[u8], u32)]) -> Vec<u8> {
    let date = ((2024u32 - 1980) << 9) | (5 << 5) | 17;
    let time = (10 << 11) | (30 << 5) | (12 / 2);
    let stamp = (time << 16) | date;

    let mut archive = Vec::new();
    let mut header = vec![0u8; 30];
    header[0] = 30;
    header[1] = 11;
    header[2] = 1;
    header[3] = 0;
    header[6] = 2;
    header[8..12].copy_from_slice(&stamp.to_le_bytes());
    header[12..16].copy_from_slice(&stamp.to_le_bytes());
    header.extend_from_slice(b"\0\0");
    archive.extend_from_slice(&[0x60, 0xEA]);
    push_u16(&mut archive, header.len() as u16);
    archive.extend_from_slice(&header);
    push_u32(&mut archive, crc32fast::hash(&header));
    push_u16(&mut archive, 0);

    for (name, data, crc) in files {
        let mut header = vec![0u8; 30];
        header[0] = 30;
        header[1] = 11;
        header[2] = 1;
        header[3] = 0;
        header[5] = 0; // stored
        header[8..12].copy_from_slice(&stamp.to_le_bytes());
        header[12..16].copy_from_slice(&(data.len() as u32).to_le_bytes());
        header[16..20].copy_from_slice(&(data.len() as u32).to_le_bytes());
        header[20..24].copy_from_slice(&crc.to_le_bytes());
        header[26..28].copy_from_slice(&0x20u16.to_le_bytes());
        header.extend_from_slice(name.as_bytes());
        header.push(0);
        header.push(0); // comment terminator
        archive.extend_from_slice(&[0x60, 0xEA]);
        push_u16(&mut archive, header.len() as u16);
        archive.extend_from_slice(&header);
        push_u32(&mut archive, crc32fast::hash(&header));
        push_u16(&mut archive, 0);
        archive.extend_from_slice(data);
    }
    archive.extend_from_slice(&[0x60, 0xEA]);
    push_u16(&mut archive, 0);
    archive
}

#[test]
fn stored_arj_members_stream_ranges_and_check_crc_only_when_present() {
    let large: Vec<u8> = (0..100_000).map(|index| (index * 31 % 251) as u8).collect();
    let small = b"second stored member\n";
    let bytes = build_stored_arj(&[
        ("large.bin", &large, 0),
        ("small.txt", small, crc32fast::hash(small)),
    ]);
    let (_directory, mut archive) = open_bytes("stored.arj", &bytes);
    assert_eq!(extract(&mut *archive, 0), large);
    assert_eq!(extract_range(&mut *archive, 0, 40_000, 50_000), large[40_000..90_000]);
    assert_eq!(extract(&mut *archive, 1), small);
    assert_eq!(extract_range(&mut *archive, 1, 7, 6), &small[7..13]);
    assert_eq!(extract_range(&mut *archive, 0, 0, 10), &large[..10]);

    // A stored member can carry a checksum, and a wrong one is still reported as damage.
    let wrong = crc32fast::hash(small) ^ 1;
    let bad = build_stored_arj(&[("small.txt", small, wrong)]);
    let (_directory, mut archive) = open_bytes("bad-crc.arj", &bad);
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::Damaged(message)) => assert!(message.contains("checksummed"), "{message}"),
        other => panic!("expected a damaged member, got {other:?}"),
    }
}

// ---------------------------------------------------------------------------------------------
// CHM (real system help file when the platform has one)
// ---------------------------------------------------------------------------------------------

fn system_help_file() -> Option<PathBuf> {
    if !cfg!(windows) {
        return None;
    }
    let root = std::env::var_os("SystemRoot").or_else(|| std::env::var_os("windir"))?;
    let help = PathBuf::from(root).join("Help").join("mui");
    ["0409", "0404", "0411"]
        .iter()
        .map(|language| help.join(language).join("mmc.CHM"))
        .find(|candidate| candidate.is_file())
}

#[test]
fn a_real_help_file_serves_forward_backward_and_range_reads_from_its_cache() {
    let Some(path) = system_help_file() else {
        eprintln!("skipped: this platform has no installed help file to read");
        return;
    };
    let mut archive = open(&path, OpenOptions::default()).expect("the system help file opens");
    assert_eq!(archive.format(), Format::Chm);
    let topics: Vec<usize> = archive
        .entries()
        .iter()
        .enumerate()
        .filter(|(_, entry)| !entry.is_directory && entry.name.ends_with(".htm"))
        .map(|(index, _)| index)
        .collect();
    assert!(!topics.is_empty(), "the help file lists topics");

    let mut expected = Vec::new();
    for &index in &topics {
        expected.push((index, extract(&mut *archive, index)));
    }
    for (index, bytes) in expected.iter().rev() {
        assert_eq!(&extract(&mut *archive, *index), bytes, "backward replay");
    }
    for (index, bytes) in &expected {
        if bytes.len() > 40 {
            let from = bytes.len() / 2;
            let range = extract_range(&mut *archive, *index, from as u64, 200);
            let to = (from + 200).min(bytes.len());
            assert_eq!(range, &bytes[from..to], "range inside topic {index}");
        }
    }
    for (index, bytes) in &expected {
        assert_eq!(&extract(&mut *archive, *index), bytes, "forward replay");
    }
}
