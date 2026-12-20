//! KiriKiri XP3 fixtures assembled field by field.

use std::io::Write;
use std::path::PathBuf;

use bzip2::write::BzEncoder;
use flate2::write::ZlibEncoder;
use flate2::Compression;
use tempfile::TempDir;
use yafm_archive::container::xp3;
use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

const MAGIC: &[u8; 11] = b"XP3\r\n \n\x1A\x8B\x67\x01";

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

fn adler32(data: &[u8]) -> u32 {
    let mut a = 1u32;
    let mut b = 0u32;
    for &byte in data {
        a = (a + u32::from(byte)) % 65_521;
        b = (b + a) % 65_521;
    }
    (b << 16) | a
}

fn chunk(tag: &[u8; 4], body: &[u8]) -> Vec<u8> {
    let mut out = Vec::with_capacity(12 + body.len());
    out.extend_from_slice(tag);
    out.extend_from_slice(&(body.len() as u64).to_le_bytes());
    out.extend_from_slice(body);
    out
}

#[derive(Clone)]
struct Item {
    name: String,
    data: Vec<u8>,
    codec: u32,
    info_flags: u32,
    adlr: Option<u32>,
    time: Option<u64>,
    name_nul: bool,
    split: Option<(usize, u32)>,
}

impl Item {
    fn new(name: &str, data: &[u8]) -> Self {
        Self {
            name: name.to_string(),
            data: data.to_vec(),
            codec: 0,
            info_flags: 0,
            adlr: None,
            time: None,
            name_nul: false,
            split: None,
        }
    }

    fn zlib(mut self) -> Self {
        self.codec = 1;
        self
    }

    fn bzip2(mut self) -> Self {
        self.codec = 2;
        self
    }

    fn codec(mut self, codec: u32) -> Self {
        self.codec = codec;
        self
    }

    fn encrypted(mut self) -> Self {
        self.info_flags = 0x8000_0000;
        self
    }

    fn adler(mut self, value: u32) -> Self {
        self.adlr = Some(value);
        self
    }

    fn time(mut self, millis: u64) -> Self {
        self.time = Some(millis);
        self
    }

    fn nul(mut self) -> Self {
        self.name_nul = true;
        self
    }

    fn split(mut self, at: usize, second_codec: u32) -> Self {
        self.split = Some((at, second_codec));
        self
    }
}

#[derive(Clone, Copy)]
enum Obfuscation {
    None,
    Whole(u8),
    Payload { flag: u8, key: u8 },
}

fn encode_segment(codec: u32, data: &[u8]) -> Vec<u8> {
    match codec {
        1 => {
            let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
            encoder.write_all(data).expect("zlib compression");
            encoder.finish().expect("a zlib stream")
        }
        2 => {
            let mut encoder = BzEncoder::new(Vec::new(), bzip2::Compression::default());
            encoder.write_all(data).expect("bzip2 compression");
            encoder.finish().expect("a bzip2 stream")
        }
        _ => data.to_vec(),
    }
}

fn info_body(item: &Item, original: u64, stored: u64) -> Vec<u8> {
    let units: Vec<u16> = item.name.encode_utf16().collect();
    let mut body = Vec::new();
    body.extend_from_slice(&item.info_flags.to_le_bytes());
    body.extend_from_slice(&original.to_le_bytes());
    body.extend_from_slice(&stored.to_le_bytes());
    body.extend_from_slice(&(units.len() as u16).to_le_bytes());
    for unit in units {
        body.extend_from_slice(&unit.to_le_bytes());
    }
    if item.name_nul {
        body.extend_from_slice(&[0, 0]);
    }
    body
}

fn build_file(
    entries: &[Item],
    v2: bool,
    compress_index: bool,
    obfuscation: Obfuscation,
) -> Vec<u8> {
    let header_len = if v2 { 40usize } else { 19usize };
    let mut out = vec![0u8; header_len];
    out[..11].copy_from_slice(MAGIC);
    if v2 {
        out[11..19].copy_from_slice(&0x17u64.to_le_bytes());
        out[19..23].copy_from_slice(&1u32.to_le_bytes());
        out[23] = 0x80;
        // Bytes 24..32 stay zero, the real pointer lives at 0x20.
    }

    let mut index_payload = Vec::new();
    for item in entries {
        let pieces: Vec<(u32, &[u8])> = match item.split {
            Some((at, second_codec)) => {
                let at = at.min(item.data.len());
                vec![
                    (item.codec, &item.data[..at]),
                    (second_codec, &item.data[at..]),
                ]
            }
            None => vec![(item.codec, &item.data[..])],
        };

        let mut segm_body = Vec::new();
        let mut total_original = 0u64;
        let mut total_stored = 0u64;
        for (codec, piece) in pieces {
            let offset = out.len() as u64;
            let stored = encode_segment(codec, piece);
            out.extend_from_slice(&stored);
            total_original += piece.len() as u64;
            total_stored += stored.len() as u64;
            segm_body.extend_from_slice(&codec.to_le_bytes());
            segm_body.extend_from_slice(&offset.to_le_bytes());
            segm_body.extend_from_slice(&(piece.len() as u64).to_le_bytes());
            segm_body.extend_from_slice(&(stored.len() as u64).to_le_bytes());
        }

        let mut file_body = Vec::new();
        file_body.extend_from_slice(&chunk(
            b"info",
            &info_body(item, total_original, total_stored),
        ));
        file_body.extend_from_slice(&chunk(b"segm", &segm_body));
        let adler = item.adlr.unwrap_or_else(|| adler32(&item.data));
        file_body.extend_from_slice(&chunk(b"adlr", &adler.to_le_bytes()));
        if let Some(millis) = item.time {
            file_body.extend_from_slice(&chunk(b"time", &millis.to_le_bytes()));
        }
        index_payload.extend_from_slice(&chunk(b"File", &file_body));
    }

    let mut index = Vec::new();
    let payload_start;
    if compress_index {
        let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
        encoder
            .write_all(&index_payload)
            .expect("index compression");
        let compressed = encoder.finish().expect("a compressed index");
        index.push(1);
        index.extend_from_slice(&(compressed.len() as u64).to_le_bytes());
        index.extend_from_slice(&(index_payload.len() as u64).to_le_bytes());
        index.extend_from_slice(&compressed);
        payload_start = 17;
    } else {
        index.push(0);
        index.extend_from_slice(&(index_payload.len() as u64).to_le_bytes());
        index.extend_from_slice(&index_payload);
        payload_start = 9;
    }

    match obfuscation {
        Obfuscation::None => {}
        Obfuscation::Whole(key) => {
            for byte in &mut index {
                *byte ^= key;
            }
        }
        Obfuscation::Payload { flag, key } => {
            index[0] = flag;
            for byte in &mut index[payload_start..] {
                *byte ^= key;
            }
        }
    }

    let index_offset = out.len() as u64;
    out.extend_from_slice(&index);
    if v2 {
        out[32..40].copy_from_slice(&index_offset.to_le_bytes());
    } else {
        out[11..19].copy_from_slice(&index_offset.to_le_bytes());
    }
    out
}

/// Wraps an arbitrary raw index payload directly after a version 1 header.
fn wrap_raw_index(payload: &[u8]) -> Vec<u8> {
    let mut out = vec![0u8; 19];
    out[..11].copy_from_slice(MAGIC);
    let index_offset = out.len() as u64;
    out[11..19].copy_from_slice(&index_offset.to_le_bytes());
    out.push(0);
    out.extend_from_slice(&(payload.len() as u64).to_le_bytes());
    out.extend_from_slice(payload);
    out
}

fn v1_index_offset(bytes: &[u8]) -> usize {
    u64::from_le_bytes(bytes[11..19].try_into().unwrap()) as usize
}

#[test]
fn v1_plain_index_lists_and_extracts_nested_store_and_zlib_entries() {
    let payload = b"the quick brown fox jumps over the lazy dog, again and again and again";
    let entries = [
        Item::new(r"\dir\nested\hello.txt", b"hello world").nul(),
        Item::new("/leading\\slash.bin", b"leading slash"),
        Item::new("compressed/data.bin", payload)
            .zlib()
            .time(1_700_000_000_123),
        Item::new("empty.txt", b""),
    ];
    let bytes = build_file(&entries, false, false, Obfuscation::None);
    let (_dir, path) = write("plain.xp3", &bytes);

    assert_eq!(
        xp3::signature(&path, &bytes[..MAGIC.len()]),
        Some(Format::Xp3)
    );
    assert_eq!(xp3::signature(&path, &bytes[..MAGIC.len() - 1]), None);
    let mut wrong = MAGIC.to_vec();
    wrong[10] ^= 1;
    assert!(xp3::signature(&path, &wrong).is_none());
    assert_eq!(detect(&path).expect("a format"), Format::Xp3);

    let mut archive = open(&path, OpenOptions::default()).expect("an XP3 archive");
    assert_eq!(archive.format(), Format::Xp3);
    assert_eq!(
        names(&*archive),
        [
            "dir/nested/hello.txt",
            "leading/slash.bin",
            "compressed/data.bin",
            "empty.txt",
        ]
    );

    let hello = entry(&*archive, "dir/nested/hello.txt");
    let hello_entry = &archive.entries()[hello];
    assert_eq!(hello_entry.index, hello);
    assert_eq!(hello_entry.size, 11);
    assert_eq!(hello_entry.compressed, 11);
    assert_eq!(hello_entry.method, Method::Store);
    assert_eq!(hello_entry.crc32, adler32(b"hello world"));
    assert!(!hello_entry.encrypted);
    assert_eq!(hello_entry.modified, None);
    assert_eq!(read_all(&mut *archive, hello), b"hello world");
    assert_eq!(read_range(&mut *archive, hello, 6, 100), b"world");
    assert_eq!(read_range(&mut *archive, hello, 0, 5), b"hello");
    assert_eq!(read_range(&mut *archive, hello, 11, 4), b"");
    assert_eq!(read_range(&mut *archive, hello, 50, 4), b"");
    assert_eq!(read_range(&mut *archive, hello, 4, 0), b"");

    let leading = entry(&*archive, "leading/slash.bin");
    assert_eq!(read_all(&mut *archive, leading), b"leading slash");

    let compressed = entry(&*archive, "compressed/data.bin");
    let compressed_entry = &archive.entries()[compressed];
    assert_eq!(compressed_entry.size, payload.len() as u64);
    assert!(
        compressed_entry.compressed < compressed_entry.size,
        "the fixture should really compress"
    );
    assert_eq!(compressed_entry.method, Method::Deflate);
    assert_eq!(compressed_entry.crc32, adler32(payload));
    assert_eq!(compressed_entry.modified, Some(1_700_000_000_123));
    assert_eq!(read_all(&mut *archive, compressed), payload);
    assert_eq!(
        read_range(&mut *archive, compressed, 10, 25),
        payload[10..35]
    );
    assert_eq!(
        read_range(&mut *archive, compressed, 55, 100),
        payload[55..]
    );
    assert_eq!(read_range(&mut *archive, compressed, 0, 100), payload);
    assert_eq!(
        read_range(&mut *archive, compressed, 1000, 10),
        Vec::<u8>::new()
    );
    // A second full extraction still works after the range cache was filled.
    assert_eq!(read_all(&mut *archive, compressed), payload);

    let empty = entry(&*archive, "empty.txt");
    assert_eq!(archive.entries()[empty].size, 0);
    assert_eq!(archive.entries()[empty].compressed, 0);
    assert_eq!(archive.entries()[empty].method, Method::Store);
    assert_eq!(read_all(&mut *archive, empty), b"");
    assert_eq!(read_range(&mut *archive, empty, 0, 10), b"");
}

#[test]
fn v2_compressed_index_bzip2_and_multi_segment_entries_are_read() {
    let long = b"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ repeated repeated repeated";
    let unicode_name = "データ\\日本語のファイル.txt";
    let entries = [
        Item::new("plain/one.txt", b"one"),
        Item::new("packed/two.txt", long).zlib(),
        Item::new("bzip/three.bin", long).bzip2(),
        Item::new(unicode_name, b"unicode body").nul(),
        Item::new("multi/mixed.bin", long).split(20, 1),
        Item::new("multi/store.bin", b"abcdefghij").split(4, 0),
    ];
    let bytes = build_file(&entries, true, true, Obfuscation::None);
    let (_dir, path) = write("packed.xp3", &bytes);

    assert_eq!(
        xp3::signature(&path, &bytes[..MAGIC.len()]),
        Some(Format::Xp3)
    );
    assert_eq!(detect(&path).expect("a format"), Format::Xp3);
    let mut archive = open(&path, OpenOptions::default()).expect("a v2 archive");
    assert_eq!(
        names(&*archive),
        [
            "plain/one.txt",
            "packed/two.txt",
            "bzip/three.bin",
            "データ/日本語のファイル.txt",
            "multi/mixed.bin",
            "multi/store.bin",
        ]
    );
    assert_eq!(read_all(&mut *archive, 0), b"one");
    assert_eq!(read_all(&mut *archive, 1), long);
    assert_eq!(archive.entries()[1].method, Method::Deflate);
    assert_eq!(read_range(&mut *archive, 1, 5, 12), long[5..17]);

    assert_eq!(archive.entries()[2].method, Method::Bzip2);
    assert_eq!(read_all(&mut *archive, 2), long);
    assert_eq!(read_range(&mut *archive, 2, 30, 17), long[30..47]);

    let unicode = entry(&*archive, "データ/日本語のファイル.txt");
    assert_eq!(read_all(&mut *archive, unicode), b"unicode body");

    let mixed = entry(&*archive, "multi/mixed.bin");
    assert_eq!(archive.entries()[mixed].method, Method::Deflate);
    assert_eq!(archive.entries()[mixed].size, long.len() as u64);
    assert_eq!(read_all(&mut *archive, mixed), long);
    assert_eq!(read_range(&mut *archive, mixed, 12, 30), long[12..42]);
    assert_eq!(read_range(&mut *archive, mixed, 50, 100), long[50..]);

    let store = entry(&*archive, "multi/store.bin");
    assert_eq!(archive.entries()[store].method, Method::Store);
    assert_eq!(read_all(&mut *archive, store), b"abcdefghij");
    assert_eq!(read_range(&mut *archive, store, 2, 5), b"cdefg");
    assert_eq!(read_range(&mut *archive, store, 8, 10), b"ij");
}

#[test]
fn obfuscated_indices_decode_with_xor_variants() {
    let payload = b"obfuscated index payload obfuscated index payload";
    let entries = [
        Item::new(r"secret\stored.txt", b"stored body"),
        Item::new("secret/compressed.txt", payload).zlib(),
    ];
    let cases = [
        ("whole-ff-raw.xp3", false, false, Obfuscation::Whole(0xFF)),
        ("whole-80-raw.xp3", false, false, Obfuscation::Whole(0x80)),
        (
            "payload-ff-raw.xp3",
            false,
            false,
            Obfuscation::Payload {
                flag: 0x80,
                key: 0xFF,
            },
        ),
        (
            "payload-80-raw.xp3",
            false,
            false,
            Obfuscation::Payload {
                flag: 0x80,
                key: 0x80,
            },
        ),
        ("whole-ff-zlib.xp3", false, true, Obfuscation::Whole(0xFF)),
        (
            "payload-ff-zlib.xp3",
            true,
            true,
            Obfuscation::Payload {
                flag: 0x81,
                key: 0xFF,
            },
        ),
        (
            "payload-80-zlib.xp3",
            false,
            true,
            Obfuscation::Payload {
                flag: 0x81,
                key: 0x80,
            },
        ),
    ];

    for (name, v2, compress_index, obfuscation) in cases {
        let bytes = build_file(&entries, v2, compress_index, obfuscation);
        let (_dir, path) = write(name, &bytes);
        assert_eq!(detect(&path).expect("a format"), Format::Xp3, "{name}");
        let mut archive =
            open(&path, OpenOptions::default()).unwrap_or_else(|error| panic!("{name}: {error}"));
        assert_eq!(
            names(&*archive),
            ["secret/stored.txt", "secret/compressed.txt"],
            "{name}"
        );
        assert_eq!(read_all(&mut *archive, 0), b"stored body", "{name}");
        assert_eq!(read_all(&mut *archive, 1), payload, "{name}");
        assert_eq!(
            read_range(&mut *archive, 1, 11, 8),
            payload[11..19],
            "{name}"
        );
    }
}

#[test]
fn encrypted_entries_unknown_codecs_and_index_methods_are_unsupported() {
    let entries = [
        Item::new("secret.txt", b"hidden").encrypted(),
        Item::new("mystery.bin", b"mystery bytes").codec(5),
    ];
    let bytes = build_file(&entries, false, false, Obfuscation::None);
    let (_dir, path) = write("unsupported.xp3", &bytes);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);
    let mut archive = open(&path, OpenOptions::default()).expect("unsupported members still list");
    assert_eq!(names(&*archive), ["secret.txt", "mystery.bin"]);

    let secret = entry(&*archive, "secret.txt");
    assert!(archive.entries()[secret].encrypted);
    assert!(matches!(
        archive.extract(secret, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));
    assert!(matches!(
        archive.extract_range(secret, 0, 2, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));

    let mystery = entry(&*archive, "mystery.bin");
    assert!(matches!(
        archive.entries()[mystery].method,
        Method::Unknown(_)
    ));
    assert!(matches!(
        archive.extract(mystery, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));
    assert!(matches!(
        archive.extract_range(mystery, 0, 2, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));

    // An unknown plain index compression method is reported as unsupported, not damaged.
    let mut method_bytes = build_file(&[Item::new("a.txt", b"a")], false, false, Obfuscation::None);
    let offset = v1_index_offset(&method_bytes);
    method_bytes[offset] = 2;
    let (_dir, method_path) = write("method.xp3", &method_bytes);
    assert!(matches!(
        open(&method_path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    // The same method behind the payload-obfuscation flag is also reported as unsupported.
    let mut obfuscated_method = build_file(&[Item::new("a.txt", b"a")], false, false, Obfuscation::None);
    let offset = v1_index_offset(&obfuscated_method);
    obfuscated_method[offset] = 0x82;
    let (_dir, method_path) = write("obf-method.xp3", &obfuscated_method);
    assert!(matches!(
        open(&method_path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    // An empty archive with a valid empty index still opens.
    let empty = build_file(&[], false, false, Obfuscation::None);
    let (_dir, empty_path) = write("empty.xp3", &empty);
    let archive = open(&empty_path, OpenOptions::default()).expect("an empty archive");
    assert!(archive.entries().is_empty());
}

#[test]
fn damaged_truncated_and_corrupt_xp3_files_are_rejected() {
    let entries = [
        Item::new("stored.txt", b"stored body"),
        Item::new(
            "packed.txt",
            b"compressed body compressed body compressed body",
        )
        .zlib(),
    ];
    let good = build_file(&entries, false, false, Obfuscation::None);
    let index_offset = v1_index_offset(&good);

    // Too short, wrong magic despite the `.xp3` extension, and a bad index pointer.
    let (_dir, path) = write("short.xp3", &good[..10]);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut wrong_magic = good.clone();
    wrong_magic[0] = b'Q';
    let (_dir, path) = write("wrong.xp3", &wrong_magic);
    assert_eq!(xp3::signature(&path, &wrong_magic[..11]), None);
    assert_eq!(detect(&path).expect("extension fallback"), Format::Xp3);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut bad_pointer = good.clone();
    bad_pointer[11..19].copy_from_slice(&u64::MAX.to_le_bytes());
    let (_dir, path) = write("pointer.xp3", &bad_pointer);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut pointer_in_file = good.clone();
    pointer_in_file[11..19].copy_from_slice(&((good.len() + 10) as u64).to_le_bytes());
    let (_dir, path) = write("pointer2.xp3", &pointer_in_file);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Truncated index header and truncated payload.
    for cut in [index_offset + 4, good.len() - 3] {
        let (_dir, path) = write("truncated.xp3", &good[..cut]);
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Damaged(_))
        ));
    }

    // A raw index that claims more bytes than the file holds.
    let mut huge_size = good.clone();
    huge_size[index_offset + 1..index_offset + 9].copy_from_slice(&u64::MAX.to_le_bytes());
    let (_dir, path) = write("huge-size.xp3", &huge_size);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut huge_payload = good.clone();
    huge_payload[index_offset + 1..index_offset + 9].copy_from_slice(&(300u64 << 20).to_le_bytes());
    let (_dir, path) = write("huge-payload.xp3", &huge_payload);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Corrupt compressed index bytes.
    let compressed_index = build_file(&entries, false, true, Obfuscation::None);
    let compressed_offset = v1_index_offset(&compressed_index);
    let mut bad_index = compressed_index.clone();
    bad_index[compressed_offset + 18] ^= 0xFF;
    let (_dir, path) = write("bad-index.xp3", &bad_index);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Malformed chunk framing inside the decoded index.
    let (_dir, path) = write("tiny-index.xp3", &wrap_raw_index(b"File"));
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut short_section = Vec::new();
    short_section.extend_from_slice(b"info");
    short_section.extend_from_slice(&100u64.to_le_bytes());
    short_section.extend_from_slice(&[0u8; 4]);
    let payload = chunk(b"File", &short_section);
    let (_dir, path) = write("short-section.xp3", &wrap_raw_index(&payload));
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // An info name that runs past its section.
    let mut name_body = Vec::new();
    name_body.extend_from_slice(&0u32.to_le_bytes());
    name_body.extend_from_slice(&0u64.to_le_bytes());
    name_body.extend_from_slice(&0u64.to_le_bytes());
    name_body.extend_from_slice(&10u16.to_le_bytes());
    let segm_record_zero = {
        let mut record = Vec::new();
        record.extend_from_slice(&0u32.to_le_bytes());
        record.extend_from_slice(&0u64.to_le_bytes());
        record.extend_from_slice(&0u64.to_le_bytes());
        record.extend_from_slice(&0u64.to_le_bytes());
        record
    };
    let mut file_body = chunk(b"info", &name_body);
    file_body.extend_from_slice(&chunk(b"segm", &segm_record_zero));
    let payload = chunk(b"File", &file_body);
    let (_dir, path) = write("name-past-section.xp3", &wrap_raw_index(&payload));
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // An unpaired UTF-16 surrogate in a name.
    let mut surrogate_body = Vec::new();
    surrogate_body.extend_from_slice(&0u32.to_le_bytes());
    surrogate_body.extend_from_slice(&0u64.to_le_bytes());
    surrogate_body.extend_from_slice(&0u64.to_le_bytes());
    surrogate_body.extend_from_slice(&1u16.to_le_bytes());
    surrogate_body.extend_from_slice(&0xD800u16.to_le_bytes());
    let mut file_body = chunk(b"info", &surrogate_body);
    file_body.extend_from_slice(&chunk(b"segm", &segm_record_zero));
    let payload = chunk(b"File", &file_body);
    let (_dir, path) = write("surrogate.xp3", &wrap_raw_index(&payload));
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A segment pointing outside the file.
    let mut bad_segment = Vec::new();
    bad_segment.extend_from_slice(&0u32.to_le_bytes());
    bad_segment.extend_from_slice(&1_000_000u64.to_le_bytes());
    bad_segment.extend_from_slice(&0u64.to_le_bytes());
    bad_segment.extend_from_slice(&0u64.to_le_bytes());
    let mut info_body = Vec::new();
    info_body.extend_from_slice(&0u32.to_le_bytes());
    info_body.extend_from_slice(&0u64.to_le_bytes());
    info_body.extend_from_slice(&0u64.to_le_bytes());
    info_body.extend_from_slice(&1u16.to_le_bytes());
    info_body.extend_from_slice(&(b'a' as u16).to_le_bytes());
    let mut file_body = chunk(b"info", &info_body);
    file_body.extend_from_slice(&chunk(b"segm", &bad_segment));
    let payload = chunk(b"File", &file_body);
    let (_dir, path) = write("segment-outside.xp3", &wrap_raw_index(&payload));
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Segment sizes that disagree with the info section and with Store's own rule.
    let mut mismatch_segment = Vec::new();
    mismatch_segment.extend_from_slice(&0u32.to_le_bytes());
    mismatch_segment.extend_from_slice(&0u64.to_le_bytes());
    mismatch_segment.extend_from_slice(&1u64.to_le_bytes());
    mismatch_segment.extend_from_slice(&1u64.to_le_bytes());
    let mut info_body = Vec::new();
    info_body.extend_from_slice(&0u32.to_le_bytes());
    info_body.extend_from_slice(&5u64.to_le_bytes());
    info_body.extend_from_slice(&5u64.to_le_bytes());
    info_body.extend_from_slice(&1u16.to_le_bytes());
    info_body.extend_from_slice(&(b'a' as u16).to_le_bytes());
    let mut file_body = chunk(b"info", &info_body);
    file_body.extend_from_slice(&chunk(b"segm", &mismatch_segment));
    let payload = chunk(b"File", &file_body);
    let (_dir, path) = write("size-mismatch.xp3", &wrap_raw_index(&payload));
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Corrupt compressed entry data is detected during extraction.
    let mut bad_entry = build_file(
        &[Item::new(
            "packed.txt",
            b"some compressible payload some compressible payload",
        )
        .zlib()],
        false,
        false,
        Obfuscation::None,
    );
    bad_entry[19 + 4] ^= 0xFF;
    let (_dir, path) = write("bad-entry.xp3", &bad_entry);
    let mut archive = open(&path, OpenOptions::default()).expect("the index still opens");
    assert!(matches!(
        archive.extract(0, &mut Vec::new()),
        Err(Error::Damaged(_))
    ));
    assert!(matches!(
        archive.extract_range(0, 2, 5, &mut Vec::new()),
        Err(Error::Damaged(_))
    ));

    // A mismatched adler hash is caught on a full extraction.
    let checksum = build_file(
        &[Item::new("hello.txt", b"hello").adler(0x1234_5678)],
        false,
        false,
        Obfuscation::None,
    );
    let (_dir, path) = write("checksum.xp3", &checksum);
    let mut archive = open(&path, OpenOptions::default()).expect("the index still opens");
    assert!(matches!(
        archive.extract(0, &mut Vec::new()),
        Err(Error::Damaged(_))
    ));
}

#[test]
fn embedded_xp3_archives_resolve_offsets_from_the_header_base() {
    let payload = b"compressed embedded payload compressed embedded payload";
    let entries = [
        Item::new("dir/embedded.txt", b"embedded store body"),
        Item::new("packed/embedded.bin", payload).zlib(),
    ];
    let archive = build_file(&entries, false, false, Obfuscation::None);
    // Start the signature across the 1 MiB scan-block boundary to exercise the overlap window.
    let prefix_len = (1usize << 20) - 5;
    let mut wrapped = vec![0xCCu8; prefix_len];
    wrapped.extend_from_slice(&archive);
    let (_dir, path) = write("wrapper.bin", &wrapped);
    assert_eq!(xp3::signature(&path, &wrapped[..MAGIC.len()]), None);

    let mut opened = xp3::open(&path, OpenOptions::default()).expect("an embedded XP3 archive");
    assert_eq!(
        names(&*opened),
        ["dir/embedded.txt", "packed/embedded.bin"]
    );
    assert_eq!(read_all(&mut *opened, 0), b"embedded store body");
    assert_eq!(read_all(&mut *opened, 1), payload);
    assert_eq!(read_range(&mut *opened, 1, 11, 8), payload[11..19]);
    assert_eq!(read_range(&mut *opened, 0, 9, 6), b"store ");

    // A compressed, obfuscated version 2 index embedded in an executable-style wrapper.
    let v2_entries = [Item::new("v2/data.txt", b"v2 embedded body").zlib()];
    let v2 = build_file(
        &v2_entries,
        true,
        true,
        Obfuscation::Payload {
            flag: 0x81,
            key: 0xFF,
        },
    );
    let mut executable = b"MZ\x90\x00fake executable bytes".to_vec();
    executable.extend_from_slice(&v2);
    let (_dir2, path2) = write("game.exe", &executable);
    let mut opened2 =
        xp3::open(&path2, OpenOptions::default()).expect("an embedded v2 XP3 archive");
    assert_eq!(names(&*opened2), ["v2/data.txt"]);
    assert_eq!(read_all(&mut *opened2, 0), b"v2 embedded body");
    assert_eq!(read_range(&mut *opened2, 0, 3, 8), b"embedded");
}

#[test]
fn large_compressed_entries_stream_range_reads_across_segments() {
    let total = (32usize << 20) + 4096;
    let split = total - 16;
    let data: Vec<u8> = (0..total).map(|index| (index % 251) as u8).collect();
    let entries = [Item::new("large/mixed.bin", &data)
        .zlib()
        .split(split, 2)];
    let bytes = build_file(&entries, false, false, Obfuscation::None);
    let (_dir, path) = write("large.xp3", &bytes);

    let mut archive = xp3::open(&path, OpenOptions::default()).expect("a large XP3 archive");
    assert_eq!(archive.entries()[0].size, total as u64);
    assert!(archive.entries()[0].compressed < (1u64 << 20));
    assert_eq!(read_range(&mut *archive, 0, 0, 32), data[..32]);
    assert_eq!(
        read_range(&mut *archive, 0, (split - 20) as u64, 64),
        data[split - 20..total]
    );
    assert_eq!(
        read_range(&mut *archive, 0, (total - 5) as u64, 100),
        data[total - 5..]
    );
    assert_eq!(read_range(&mut *archive, 0, total as u64, 10), b"");
    assert_eq!(read_range(&mut *archive, 0, 100, 0), b"");
}
