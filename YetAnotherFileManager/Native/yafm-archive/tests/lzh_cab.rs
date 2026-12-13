//! The read-only containers: LHA with its LZSS codec, and CAB with MSZIP and LZX.
//!
//! The fixtures are inlined so these tests need nothing beyond this repository. Each was built
//! outside the crate and read by an independent extractor before it was embedded here:
//!
//! * The four LHA archives came from a small Python writer written from the header and `-lh5-`
//!   block descriptions (three canonical Huffman tables per block, most significant bit first,
//!   literals below 256 and copies above). 7-Zip extracts all four, and the same decoder also
//!   reads a real `-lh5-` archive from the lhasa test corpus, which is what pins the reading down.
//!   Between them they cover header levels 0, 1 (with and without an extended-header chain) and 2.
//! * The two cabinets came from `makecab.exe` with `CompressionMemory=21`, so each holds one
//!   folder of several 32 KiB blocks and the codec state has to cross a block edge.
//!   `expand.exe` reads the MSZIP one and 7-Zip reads the LZX one.

use std::io::Write;

use yafm_archive::{open, Archive, Error, Format, Method, OpenOptions};

/// A level 0 header holding one stored member, `hello.txt`.
const LHA_LEVEL_0: &str = "\
HxktbGgwLQwAAAAMAAAAAFOxWAAACWhlbGxvLnR4dFNJSGVsbG8sIExIQSEKAA==";

/// A level 1 header holding one `-lh5-` member, `text.txt`.
const LHA_LEVEL_1: &str = "\
IcotbGg1LUEAAABFAAAAAFOxWAABCHRleHQudHh0glJVAAAAFkEAACUeAAAAAIAAAAAgIQEBAVQQUAgAAAAAAAAAAAAAAAAA\
AAAAAgAYAAfuSSSSSSRnjxjIQNUQNq5zQ+v55AA=";

/// A level 2 header holding one stored member, `notes.txt`, whose name lives in an extended header.
const LHA_LEVEL_2: &str = "\
KwAtbGgwLREAAAARAAAAQDBHZgAClW9VDAABbm90ZXMudHh0BQAAurAAAGxldmVsIHR3byBoZWFkZXIKAA==";

/// A level 1 header whose extended-header chain carries permissions and a whole-header CRC.
const LHA_LEVEL_1_EXT: &str = "\
IaMtbGgwLScAAAAdAAAAAFOxWAABCHBlcm0udHh09AxVBQBQpAEFAADUjwAAcGVybWlzc2lvbnMgYW5kIGEgaGVhZGVyIGNy\
YwoA";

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

/// The bytes the level 0 fixture holds.
fn hello() -> &'static [u8] {
    b"Hello, LHA!\n"
}

/// The bytes the `-lh5-` fixture holds: a run, then three copies of one phrase.
fn lzss_text() -> Vec<u8> {
    let mut text = Vec::new();
    text.extend_from_slice(b"abcabcabcabcabcabc");
    for _ in 0..3 {
        text.extend_from_slice(b"LHA LZSS window ");
    }
    text.extend_from_slice(b"abc");
    text
}

/// The bytes `second.txt` holds in both cabinets, reproduced instead of embedded.
fn second() -> Vec<u8> {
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

fn first() -> &'static [u8] {
    b"first member of the cabinet\nsecond line\n"
}

/// Writes an inlined fixture into a temporary folder and opens it.
fn open_fixture(
    name: &str,
    base64: &str,
    options: OpenOptions,
) -> (tempfile::TempDir, Box<dyn Archive>) {
    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = directory.path().join(name);
    let mut handle = std::fs::File::create(&path).expect("a fixture file");
    handle.write_all(&decode_base64(base64)).expect("the fixture bytes");
    let archive = open(&path, options).expect("an archive");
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

/// Enough base64 to keep the fixtures inline without another dependency.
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

#[test]
fn a_level_zero_stored_member_round_trips() {
    let (_directory, mut archive) = open_fixture("level0.lzh", LHA_LEVEL_0, OpenOptions::default());

    assert_eq!(archive.format(), Format::Lzh);
    let entries = archive.entries();
    assert_eq!(entries.len(), 1);
    assert_eq!(entries[0].name, "hello.txt");
    assert_eq!(entries[0].size, hello().len() as u64);
    assert_eq!(entries[0].compressed, hello().len() as u64);
    assert_eq!(entries[0].method, Method::Store);
    assert!(!entries[0].is_directory);
    // The header's MS-DOS stamp is 2024-05-17 10:24:00.
    assert_eq!(entries[0].modified, Some(1_715_941_440_000));
    // The member's CRC-16 sits in the low half of the shared CRC field.
    assert_ne!(entries[0].crc32, 0);

    assert_eq!(extract(&mut *archive, 0), hello());
}

#[test]
fn a_member_that_fails_its_crc_is_damaged() {
    let mut damaged = decode_base64(LHA_LEVEL_0);
    // The stored bytes start after the 33-byte header; one flip breaks the member's CRC.
    damaged[34] ^= 0x20;

    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = directory.path().join("damaged.lzh");
    let mut handle = std::fs::File::create(&path).expect("a fixture file");
    handle.write_all(&damaged).expect("the bytes");

    let mut archive = open(&path, OpenOptions::default()).expect("an archive");
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::Damaged(message)) => assert!(message.contains("hello.txt"), "{message}"),
        Err(other) => panic!("expected a damaged member, got {other}"),
        Ok(()) => panic!("a flipped byte must not extract cleanly"),
    }
}

#[test]
fn a_level_one_member_decodes_with_its_lzss_codec() {
    let (_directory, mut archive) = open_fixture("level1.lzh", LHA_LEVEL_1, OpenOptions::default());
    let expected = lzss_text();

    let entries = archive.entries();
    assert_eq!(entries.len(), 1);
    assert_eq!(entries[0].name, "text.txt");
    assert_eq!(entries[0].size, expected.len() as u64);
    assert_eq!(entries[0].method, Method::Unknown(5));

    assert_eq!(extract(&mut *archive, 0), expected);
}

#[test]
fn a_member_can_be_read_from_the_middle() {
    let (_directory, mut archive) = open_fixture("level1.lzh", LHA_LEVEL_1, OpenOptions::default());
    let expected = lzss_text();

    // LZSS is one stream, so this decodes what precedes the range and drops it.
    assert_eq!(extract_range(&mut *archive, 0, 18, 16), expected[18..34]);
    assert_eq!(extract_range(&mut *archive, 0, 4, 3), expected[4..7]);
    // A range that starts past the end is empty rather than an error.
    assert!(extract_range(&mut *archive, 0, expected.len() as u64 + 10, 4).is_empty());
}

#[test]
fn a_level_two_member_takes_its_name_from_an_extended_header() {
    let (_directory, mut archive) = open_fixture("level2.lzh", LHA_LEVEL_2, OpenOptions::default());

    let entries = archive.entries();
    assert_eq!(entries.len(), 1);
    assert_eq!(entries[0].name, "notes.txt");
    assert_eq!(entries[0].method, Method::Store);
    // Level 2 timestamps are Unix seconds, not the MS-DOS date and time words.
    assert_eq!(entries[0].modified, Some(1_715_941_440_000));

    // Opening this fixture at all means the whole-header CRC in its common extended header checked
    // out; the member's own CRC is verified here.
    assert_eq!(extract(&mut *archive, 0), b"level two header\n");
}

#[test]
fn a_level_one_chain_is_read_for_its_extended_headers() {
    let (_directory, mut archive) =
        open_fixture("level1ext.lzh", LHA_LEVEL_1_EXT, OpenOptions::default());
    let stored = b"permissions and a header crc\n";

    let entries = archive.entries();
    assert_eq!(entries.len(), 1);
    assert_eq!(entries[0].name, "perm.txt");
    // The Unix permission bits came from a 0x50 extended header.
    assert_eq!(entries[0].attributes, 0o644);
    // A level 1 writer counts the extended headers inside the compressed size; the reader has to
    // take them back out.
    assert_eq!(entries[0].compressed, stored.len() as u64);
    assert_eq!(entries[0].size, stored.len() as u64);

    // Opening this fixture means the whole-header CRC in its common extended header checked out.
    assert_eq!(extract(&mut *archive, 0), stored);
}

#[test]
fn a_mszip_cabinet_lists_and_extracts_its_members() {
    let (_directory, mut archive) = open_fixture("multi.cab", CAB_MSZIP, OpenOptions::default());

    assert_eq!(archive.format(), Format::Cab);
    let entries = archive.entries();
    assert_eq!(entries.len(), 2);
    assert_eq!(entries[0].name, "first.txt");
    assert_eq!(entries[0].size, first().len() as u64);
    assert_eq!(entries[0].method, Method::Deflate);
    assert_eq!(entries[1].name, "second.txt");
    assert_eq!(entries[1].size, second().len() as u64);
    assert_eq!(entries[1].method, Method::Deflate);

    assert_eq!(extract(&mut *archive, 0), first());
    // The second member lives further into the same folder, behind a full 32 KiB block: reading
    // it means carrying the MSZIP dictionary across that block edge.
    assert_eq!(extract(&mut *archive, 1), second());
}

#[test]
fn an_lzx_cabinet_decodes_a_folder_split_into_frames() {
    let (_directory, mut archive) = open_fixture("lzx.cab", CAB_LZX, OpenOptions::default());
    let expected = second();

    let entries = archive.entries();
    assert_eq!(entries.len(), 1);
    assert_eq!(entries[0].name, "second.txt");
    assert_eq!(entries[0].size, expected.len() as u64);
    assert_eq!(entries[0].method, Method::Lzx);

    assert_eq!(extract(&mut *archive, 0), expected);
}

#[test]
fn a_cabinet_range_reads_from_the_middle_of_a_member() {
    let (_directory, mut archive) = open_fixture("multi.cab", CAB_MSZIP, OpenOptions::default());
    let expected = second();

    assert_eq!(extract_range(&mut *archive, 1, 1000, 32), expected[1000..1032]);
    assert!(extract_range(&mut *archive, 1, expected.len() as u64 + 10, 8).is_empty());
}

#[test]
fn something_that_is_not_a_cabinet_is_refused() {
    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = directory.path().join("not.cab");
    let mut handle = std::fs::File::create(&path).expect("a file");
    handle.write_all(b"MSCF and then nothing that makes sense").expect("the bytes");

    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged cabinet, got {other}"),
        Ok(_) => panic!("a stub of a cabinet must not open"),
    }
}

#[test]
fn a_cabinet_name_and_attributes_survive_the_index() {
    let (_directory, archive) = open_fixture("multi.cab", CAB_MSZIP, OpenOptions::default());
    let entries = archive.entries();
    // makecab stamps the members with the local clock, so only the shape is asserted.
    assert!(entries.iter().all(|entry| entry.modified.is_some()));
    // 0x20 is the DOS archive attribute every makecab member carries.
    assert!(entries.iter().all(|entry| entry.attributes & 0x20 != 0));
}
