//! LZ4 frame streams: blocks, checksums, concatenated frames and the tars they carry.

use std::io::{Cursor, Read};

use yafm_archive::{codec, detect, open, Archive, Error, Format, OpenOptions};

const MAGIC: [u8; 4] = [0x04, 0x22, 0x4D, 0x18];
const VERSION: u8 = 0x40;
const INDEPENDENT: u8 = 0x20;
const BLOCK_CHECKSUM: u8 = 0x10;
const CONTENT_SIZE: u8 = 0x08;
const CONTENT_CHECKSUM: u8 = 0x04;
const DICT_ID: u8 = 0x01;

/// How a test frame's descriptor and checksums are set.
#[derive(Clone)]
struct FrameSpec {
    independent: bool,
    block_checksum: bool,
    content_checksum: bool,
    content_size: Option<u64>,
    dict_id: Option<u32>,
    block_max: u8,
}

impl Default for FrameSpec {
    fn default() -> Self {
        Self {
            independent: true,
            block_checksum: false,
            content_checksum: false,
            content_size: None,
            dict_id: None,
            block_max: 4,
        }
    }
}

enum Block {
    Compressed(Vec<u8>),
    Uncompressed(Vec<u8>),
}

/// Builds a complete frame from already-encoded blocks.
fn build_frame(blocks: &[Block], decoded: &[u8], spec: &FrameSpec) -> Vec<u8> {
    let mut flg = VERSION;
    if spec.independent {
        flg |= INDEPENDENT;
    }
    if spec.block_checksum {
        flg |= BLOCK_CHECKSUM;
    }
    if spec.content_checksum {
        flg |= CONTENT_CHECKSUM;
    }
    if spec.content_size.is_some() {
        flg |= CONTENT_SIZE;
    }
    if spec.dict_id.is_some() {
        flg |= DICT_ID;
    }
    let bd = spec.block_max << 4;

    let mut descriptor = vec![flg, bd];
    if let Some(size) = spec.content_size {
        descriptor.extend_from_slice(&size.to_le_bytes());
    }
    if let Some(id) = spec.dict_id {
        descriptor.extend_from_slice(&id.to_le_bytes());
    }

    let mut out = MAGIC.to_vec();
    out.extend_from_slice(&descriptor);
    out.push(((xxh32(&descriptor) >> 8) & 0xFF) as u8);
    for block in blocks {
        let (header, data): (u32, &[u8]) = match block {
            Block::Compressed(data) => (data.len() as u32, data),
            Block::Uncompressed(data) => (0x8000_0000 | data.len() as u32, data),
        };
        out.extend_from_slice(&header.to_le_bytes());
        out.extend_from_slice(data);
        if spec.block_checksum {
            out.extend_from_slice(&xxh32(data).to_le_bytes());
        }
    }
    out.extend_from_slice(&0u32.to_le_bytes()); // EndMark
    if spec.content_checksum {
        out.extend_from_slice(&xxh32(decoded).to_le_bytes());
    }
    out
}

/// A compressed block holding only literals, with the length-extension byte when needed.
fn literal_block(data: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    if data.len() < 15 {
        out.push((data.len() as u8) << 4);
    } else {
        out.push(0xF0);
        let mut left = data.len() - 15;
        while left >= 255 {
            out.push(255);
            left -= 255;
        }
        out.push(left as u8);
    }
    out.extend_from_slice(data);
    out
}

fn decode(bytes: &[u8]) -> Result<Vec<u8>, String> {
    let mut reader = codec::lz4::decoder(Box::new(Cursor::new(bytes.to_vec())), None)
        .map_err(|error| error.to_string())?;
    let mut out = Vec::new();
    reader
        .read_to_end(&mut out)
        .map_err(|error| error.to_string())?;
    Ok(out)
}

fn skippable(magic: u32, payload: &[u8]) -> Vec<u8> {
    let mut out = magic.to_le_bytes().to_vec();
    out.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    out.extend_from_slice(payload);
    out
}

#[test]
fn literal_uncompressed_and_empty_blocks_decode() {
    let stored = b"stored bytes";
    let frame = build_frame(
        &[Block::Uncompressed(stored.to_vec())],
        stored,
        &FrameSpec::default(),
    );
    assert_eq!(decode(&frame).unwrap(), stored);

    let text = b"a literal run that is longer than the fifteen nibble boundary";
    let frame = build_frame(
        &[Block::Compressed(literal_block(text))],
        text,
        &FrameSpec::default(),
    );
    assert_eq!(decode(&frame).unwrap(), text);

    // The length extension has to repeat its 255 bytes for a long literal run.
    let long = vec![b'x'; 300];
    let frame = build_frame(
        &[Block::Compressed(literal_block(&long))],
        &long,
        &FrameSpec::default(),
    );
    assert_eq!(decode(&frame).unwrap(), long);

    // An empty uncompressed block is valid and does not end the frame.
    let after = b"after the empty block";
    let frame = build_frame(
        &[
            Block::Uncompressed(Vec::new()),
            Block::Compressed(literal_block(after)),
        ],
        after,
        &FrameSpec::default(),
    );
    assert_eq!(decode(&frame).unwrap(), after);
}

#[test]
fn compressed_matches_copy_with_overlap() {
    // Literals "abcd", then a 20-byte match at distance 4, then a final literal "!".
    let mut block = vec![(4 << 4) | 15];
    block.extend_from_slice(b"abcd");
    block.extend_from_slice(&[4, 0]);
    block.push(1); // 20 bytes = 4 + 15 + 1
    block.push(0x10);
    block.push(b'!');
    let expected = [b"abcd".repeat(6).as_slice(), b"!"].concat();
    let frame = build_frame(
        &[Block::Compressed(block)],
        &expected,
        &FrameSpec::default(),
    );
    assert_eq!(decode(&frame).unwrap(), expected);

    // A match length long enough to repeat the 255 extension byte.
    let mut block = vec![0x3F];
    block.extend_from_slice(b"abc");
    block.extend_from_slice(&[3, 0]);
    block.extend_from_slice(&[255, 26]); // 300 bytes = 4 + 15 + 255 + 26
    block.push(0x10);
    block.push(b'Z');
    let expected = [b"abc".repeat(101).as_slice(), b"Z"].concat();
    let frame = build_frame(
        &[Block::Compressed(block)],
        &expected,
        &FrameSpec::default(),
    );
    assert_eq!(decode(&frame).unwrap(), expected);
}

#[test]
fn linked_blocks_reach_into_the_previous_window() {
    let first = b"hello world!";
    // Block two has no literals, a six-byte match at distance six, and a final "!".
    let second = [0x02, 6, 0, 0x10, b'!'];
    let expected = b"hello world!world!!".to_vec();
    let frame = build_frame(
        &[
            Block::Compressed(literal_block(first)),
            Block::Compressed(second.to_vec()),
        ],
        &expected,
        &FrameSpec {
            independent: false,
            ..FrameSpec::default()
        },
    );
    assert_eq!(decode(&frame).unwrap(), expected);

    // The same block in an independent frame has no history to point at.
    let block = FrameSpec {
        independent: true,
        ..FrameSpec::default()
    };
    let frame = build_frame(
        &[
            Block::Compressed(literal_block(first)),
            Block::Compressed(second.to_vec()),
        ],
        &expected,
        &block,
    );
    assert!(decode(&frame).is_err());
}

#[test]
fn multiple_blocks_and_concatenated_frames_decode_in_order() {
    let first = b"first ";
    let second = b"second";
    let decoded = b"first second";
    let frame = build_frame(
        &[
            Block::Compressed(literal_block(first)),
            Block::Compressed(literal_block(second)),
        ],
        decoded,
        &FrameSpec::default(),
    );
    assert_eq!(decode(&frame).unwrap(), decoded);

    let one = b"one ";
    let two = b"two";
    let mut joined = build_frame(
        &[Block::Compressed(literal_block(one))],
        one,
        &FrameSpec::default(),
    );
    joined.extend_from_slice(&skippable(0x184D_2A50, b"skip"));
    joined.extend_from_slice(&build_frame(
        &[Block::Uncompressed(two.to_vec())],
        two,
        &FrameSpec::default(),
    ));
    assert_eq!(decode(&joined).unwrap(), b"one two");

    // A skippable frame in front of the first frame is skipped just the same.
    let mut leading = skippable(0x184D_2A5F, b"metadata");
    leading.extend_from_slice(&build_frame(
        &[Block::Uncompressed(two.to_vec())],
        two,
        &FrameSpec::default(),
    ));
    assert_eq!(decode(&leading).unwrap(), two);
}

#[test]
fn checksums_and_content_size_are_validated() {
    let decoded = b"checksum me";
    let block = literal_block(decoded);
    let spec = FrameSpec {
        block_checksum: true,
        content_checksum: true,
        content_size: Some(decoded.len() as u64),
        ..FrameSpec::default()
    };
    let good = build_frame(&[Block::Compressed(block.clone())], decoded, &spec);
    assert_eq!(decode(&good).unwrap(), decoded);

    // Header: 4 magic + 2 flags + 8 content size + 1 checksum; then 4 block header.
    let data_at = 4 + 2 + 8 + 1 + 4;
    let mut bad_block = good.clone();
    bad_block[data_at + block.len()] ^= 0x01;
    assert!(decode(&bad_block).is_err());

    let mut bad_content = good.clone();
    let last = bad_content.len() - 1;
    bad_content[last] ^= 0x01;
    assert!(decode(&bad_content).is_err());

    let wrong = FrameSpec {
        content_size: Some(decoded.len() as u64 + 1),
        ..FrameSpec::default()
    };
    let frame = build_frame(&[Block::Compressed(block)], decoded, &wrong);
    assert!(decode(&frame).is_err());

    // A dictionary id of zero has nothing to look up, so the frame still decodes.
    let zero_dict = FrameSpec {
        dict_id: Some(0),
        ..FrameSpec::default()
    };
    let frame = build_frame(
        &[Block::Uncompressed(decoded.to_vec())],
        decoded,
        &zero_dict,
    );
    assert_eq!(decode(&frame).unwrap(), decoded);
}

#[test]
fn bad_magic_and_descriptors_are_rejected() {
    assert!(decode(b"").is_err());
    assert!(decode(b"not lz4 at all").is_err());
    assert!(decode(&[0x04, 0x22]).is_err());
    assert!(decode(&0x184C_2102u32.to_le_bytes()).is_err());

    let decoded = b"payload";
    let good = build_frame(
        &[Block::Uncompressed(decoded.to_vec())],
        decoded,
        &FrameSpec::default(),
    );

    let mut bad_header = good.clone();
    bad_header[6] ^= 0xFF;
    assert!(decode(&bad_header).is_err());

    let mut reserved_flag = good.clone();
    reserved_flag[4] |= 0x02;
    assert!(decode(&reserved_flag).is_err());

    let mut unknown_version = good.clone();
    unknown_version[4] = (unknown_version[4] & 0x3F) | 0x80;
    assert!(decode(&unknown_version).is_err());

    let mut reserved_bd = good.clone();
    reserved_bd[5] |= 0x01;
    assert!(decode(&reserved_bd).is_err());

    let mut bad_max = good.clone();
    bad_max[5] = 3 << 4;
    assert!(decode(&bad_max).is_err());

    let dictionary = build_frame(
        &[Block::Uncompressed(decoded.to_vec())],
        decoded,
        &FrameSpec {
            dict_id: Some(7),
            ..FrameSpec::default()
        },
    );
    assert!(matches!(
        codec::lz4::decoder(Box::new(Cursor::new(dictionary)), None),
        Err(Error::Unsupported(_))
    ));
}

#[test]
fn truncated_streams_and_bad_blocks_are_rejected() {
    let decoded = b"truncated somewhere";
    let block = literal_block(decoded);
    let good = build_frame(
        &[Block::Compressed(block.clone())],
        decoded,
        &FrameSpec::default(),
    );
    for cut in [0, 1, 3, 6, 7, 8, 11, 12, good.len() - 1] {
        assert!(decode(&good[..cut]).is_err(), "cut at {cut}");
    }

    let bad_matches = [
        vec![0x00, 0, 0, 0x10, b'x'],       // zero offset
        vec![0x01, 5, 0, 0x10, b'x'],       // offset past the data
        vec![0x02, 3, 0],                   // block ends with a match
        vec![0xF0, 100, b'a'],              // literals run past the block
        vec![0x3F, b'a', b'b', b'c', 3, 0], // match extension is missing
    ];
    for block in bad_matches {
        let frame = build_frame(&[Block::Compressed(block)], b"", &FrameSpec::default());
        assert!(decode(&frame).is_err());
    }

    // A block size beyond the frame's declared maximum is refused before reading it.
    let mut oversized = build_frame(
        &[Block::Uncompressed(b"x".to_vec())],
        b"x",
        &FrameSpec::default(),
    );
    oversized[7..11].copy_from_slice(&(100_000u32 | 0x8000_0000).to_le_bytes());
    assert!(decode(&oversized).is_err());
}

#[test]
fn an_lz4_tar_parses_and_extracts_its_members() {
    let tar = tar_with(&[("one.txt", b"first"), ("dir/two.bin", &[0, 1, 2, 3])]);
    let frame = build_frame(
        &[Block::Compressed(literal_block(&tar))],
        &tar,
        &FrameSpec::default(),
    );
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("bundle.tar.lz4");
    std::fs::write(&path, &frame).expect("the fixture");

    assert_eq!(detect(&path).expect("the format"), Format::Lz4);
    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(archive.format(), Format::Lz4);
    assert_eq!(names(archive.entries()), ["one.txt", "dir/two.bin"]);
    assert_eq!(archive.entries()[0].size, 5);
    assert_eq!(archive.entries()[1].size, 4);
    assert_eq!(contents(&mut archive, "one.txt"), b"first");
    assert_eq!(contents(&mut archive, "dir/two.bin"), [0, 1, 2, 3]);

    let mut range = Vec::new();
    assert!(matches!(
        archive.extract_range(0, 0, 2, &mut range),
        Err(Error::Unsupported(_))
    ));
}

#[test]
fn an_lz4_of_plain_text_opens_as_one_member_across_frames() {
    let first = b"first half ";
    let second = b"second half";
    let mut bytes = build_frame(
        &[Block::Compressed(literal_block(first))],
        first,
        &FrameSpec::default(),
    );
    bytes.extend_from_slice(&build_frame(
        &[Block::Uncompressed(second.to_vec())],
        second,
        &FrameSpec::default(),
    ));

    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("notes.txt.lz4");
    std::fs::write(&path, &bytes).expect("the fixture");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(archive.format(), Format::Lz4);
    assert_eq!(names(archive.entries()), ["notes.txt"]);
    assert_eq!(
        archive.entries()[0].size,
        (first.len() + second.len()) as u64
    );
    assert_eq!(
        contents(&mut archive, "notes.txt"),
        b"first half second half"
    );
}

#[test]
fn detect_falls_back_to_the_lz4_extension_and_reads_magic_without_one() {
    let folder = tempfile::tempdir().expect("a folder");
    let fallback = folder.path().join("mystery.lz4");
    std::fs::write(&fallback, [0x00, 0x01, 0x02, 0x03, 0x04, 0x05]).expect("the fixture");
    assert_eq!(detect(&fallback).expect("the format"), Format::Lz4);

    let magic = folder.path().join("mystery.bin");
    let frame = build_frame(
        &[Block::Uncompressed(b"ok".to_vec())],
        b"ok",
        &FrameSpec::default(),
    );
    std::fs::write(&magic, &frame).expect("the fixture");
    assert_eq!(detect(&magic).expect("the format"), Format::Lz4);
}

fn names(entries: &[yafm_archive::Entry]) -> Vec<String> {
    entries.iter().map(|entry| entry.name.clone()).collect()
}

fn contents(archive: &mut Box<dyn Archive>, name: &str) -> Vec<u8> {
    let index = archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("{name} is missing from {:?}", names(archive.entries())));
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("the member");
    bytes
}

/// A plain ustar archive with the given regular files.
fn tar_with(files: &[(&str, &[u8])]) -> Vec<u8> {
    let mut bytes = Vec::new();
    for (name, data) in files {
        bytes.extend(header(name, data.len() as u64));
        bytes.extend_from_slice(data);
        bytes.extend(std::iter::repeat(0).take(pad(data.len())));
    }
    bytes.extend(vec![0u8; 1024]);
    bytes
}

fn header(name: &str, size: u64) -> [u8; 512] {
    let mut block = [0u8; 512];
    block[..name.len()].copy_from_slice(name.as_bytes());
    block[100..108].copy_from_slice(octal(0o644, 7).as_bytes());
    block[108..116].copy_from_slice(octal(0, 7).as_bytes());
    block[116..124].copy_from_slice(octal(0, 7).as_bytes());
    block[124..136].copy_from_slice(octal(size, 11).as_bytes());
    block[136..148].copy_from_slice(octal(1_700_000_000, 11).as_bytes());
    block[148..156].fill(b' ');
    block[156] = b'0';
    block[257..263].copy_from_slice(b"ustar\0");
    block[263..265].copy_from_slice(b"00");
    let sum: u32 = block.iter().map(|&byte| u32::from(byte)).sum();
    block[148..156].copy_from_slice(format!("{sum:06o}\0 ").as_bytes());
    block
}

fn octal(value: u64, digits: usize) -> String {
    format!("{value:0digits$o}\0")
}

fn pad(size: usize) -> usize {
    (512 - size % 512) % 512
}

const PRIME32_1: u32 = 0x9E37_79B1;
const PRIME32_2: u32 = 0x85EB_CA77;
const PRIME32_3: u32 = 0xC2B2_AE3D;
const PRIME32_4: u32 = 0x27D4_EB2F;
const PRIME32_5: u32 = 0x1656_67B1;

/// One-shot xxHash-32, so fixtures can carry real LZ4 checksums.
fn xxh32(bytes: &[u8]) -> u32 {
    let mut at = 0usize;
    let mut hash;
    if bytes.len() >= 16 {
        let mut lanes = [
            PRIME32_1.wrapping_add(PRIME32_2),
            PRIME32_2,
            0,
            0u32.wrapping_sub(PRIME32_1),
        ];
        while at + 16 <= bytes.len() {
            for (lane, chunk) in lanes.iter_mut().zip(bytes[at..at + 16].chunks_exact(4)) {
                let word = u32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]);
                *lane = lane
                    .wrapping_add(word.wrapping_mul(PRIME32_2))
                    .rotate_left(13)
                    .wrapping_mul(PRIME32_1);
            }
            at += 16;
        }
        hash = lanes[0]
            .rotate_left(1)
            .wrapping_add(lanes[1].rotate_left(7))
            .wrapping_add(lanes[2].rotate_left(12))
            .wrapping_add(lanes[3].rotate_left(18));
    } else {
        hash = PRIME32_5;
    }
    hash = hash.wrapping_add(bytes.len() as u32);
    while at + 4 <= bytes.len() {
        let word = u32::from_le_bytes([bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]]);
        hash = hash.wrapping_add(word.wrapping_mul(PRIME32_3));
        hash = hash.rotate_left(17).wrapping_mul(PRIME32_4);
        at += 4;
    }
    while at < bytes.len() {
        hash = hash.wrapping_add(u32::from(bytes[at]).wrapping_mul(PRIME32_5));
        hash = hash.rotate_left(11).wrapping_mul(PRIME32_1);
        at += 1;
    }
    hash ^= hash >> 15;
    hash = hash.wrapping_mul(PRIME32_2);
    hash ^= hash >> 13;
    hash = hash.wrapping_mul(PRIME32_3);
    hash ^= hash >> 16;
    hash
}
