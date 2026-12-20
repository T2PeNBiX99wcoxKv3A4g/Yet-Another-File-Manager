//! Rockstar RPF archives (GTA IV RPF2/RPF3 and GTA V RPF7), built here field by field.
//!
//! Every fixture is assembled in this file, so no game installation or external tool is needed.

use std::io::Write;
use std::path::{Path, PathBuf};

use aes::cipher::{BlockCipherEncrypt, KeyInit};
use flate2::write::{DeflateEncoder, ZlibEncoder};
use flate2::Compression;
use tempfile::TempDir;
use yafm_archive::container::rpf;
use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

fn write_into(directory: &Path, name: &str, bytes: &[u8]) -> PathBuf {
    let path = directory.join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    path
}

fn fixture(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = write_into(directory.path(), name, bytes);
    (directory, path)
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive
        .entries()
        .iter()
        .map(|entry| entry.name.clone())
        .collect()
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

fn pattern(len: usize) -> Vec<u8> {
    (0..len).map(|index| (index % 251) as u8).collect()
}

fn raw_deflate(data: &[u8]) -> Vec<u8> {
    let mut encoder = DeflateEncoder::new(Vec::new(), Compression::default());
    encoder.write_all(data).expect("compressing a fixture");
    encoder.finish().expect("a deflate stream")
}

fn zlib_deflate(data: &[u8]) -> Vec<u8> {
    let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
    encoder.write_all(data).expect("compressing a fixture");
    encoder.finish().expect("a zlib stream")
}

fn aes_encrypt_ecb(data: &mut [u8], key: &[u8; 32], rounds: u32) {
    let cipher = aes::Aes256::new_from_slice(key).expect("a 32-byte AES-256 key");
    let aligned = data.len() / 16 * 16;
    for chunk in data[..aligned].chunks_exact_mut(16) {
        let mut block = [0u8; 16];
        block.copy_from_slice(chunk);
        for _ in 0..rounds {
            let reference: &mut aes::Block = (&mut block).into();
            cipher.encrypt_block(reference);
        }
        chunk.copy_from_slice(&block);
    }
}

fn key(seed: u8) -> [u8; 32] {
    std::array::from_fn(|index| seed.wrapping_add(index as u8).wrapping_mul(7))
}

fn key_hex(key: &[u8; 32]) -> String {
    key.iter().map(|byte| format!("{byte:02X}")).collect()
}

fn joaat(name: &str) -> u32 {
    let mut hash = 0u32;
    for byte in name.bytes() {
        hash = hash.wrapping_add(byte.to_ascii_lowercase() as u32);
        hash = hash.wrapping_add(hash << 10);
        hash ^= hash >> 6;
    }
    hash = hash.wrapping_add(hash << 3);
    hash ^= hash >> 11;
    hash.wrapping_add(hash << 15)
}

fn align_up(value: usize, alignment: usize) -> usize {
    (value + alignment - 1) & !(alignment - 1)
}

fn assert_damaged(path: &Path) {
    match open(path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged archive, got {other:?}"),
        Ok(_) => panic!("expected a damaged archive, got a valid one"),
    }
}

fn assert_unsupported(path: &Path) {
    match open(path, OpenOptions::default()) {
        Err(Error::Unsupported(_)) => {}
        Err(other) => panic!("expected an unsupported archive, got {other:?}"),
        Ok(_) => panic!("expected an unsupported archive, got a valid one"),
    }
}

// ---------------------------------------------------------------------- RPF7 fixtures

enum V7Kind {
    Dir { first: u32, count: u32 },
    Stored(Vec<u8>),
    Deflate(Vec<u8>),
    Zlib(Vec<u8>),
    EncryptedStored(Vec<u8>),
    EncryptedDeflate(Vec<u8>),
    Resource(Vec<u8>),
    ResourceSentinel { size: u32, body: Vec<u8> },
}

struct V7Node {
    name: String,
    kind: V7Kind,
}

fn v7_dir(name: &str, first: u32, count: u32) -> V7Node {
    V7Node {
        name: name.to_string(),
        kind: V7Kind::Dir { first, count },
    }
}

fn v7_node(name: &str, kind: V7Kind) -> V7Node {
    V7Node {
        name: name.to_string(),
        kind,
    }
}

enum V7Prepared {
    None,
    Binary {
        payload: Vec<u8>,
        stored_field: u32,
        size: u32,
        encrypted: u32,
    },
    Resource {
        payload: Vec<u8>,
        stored_field: u32,
        system: u32,
        graphics: u32,
    },
}

fn build_v7(nodes: &[V7Node], magic: &[u8; 4], cipher: u32, key: Option<&[u8; 32]>) -> Vec<u8> {
    let mut names = vec![0u8];
    let mut name_offsets = Vec::with_capacity(nodes.len());
    for node in nodes {
        if node.name.is_empty() {
            name_offsets.push(0u32);
        } else {
            name_offsets.push(names.len() as u32);
            names.extend_from_slice(node.name.as_bytes());
            names.push(0);
        }
    }
    while names.len() % 16 != 0 {
        names.push(0);
    }

    let prepared: Vec<V7Prepared> = nodes
        .iter()
        .map(|node| match &node.kind {
            V7Kind::Dir { .. } => V7Prepared::None,
            V7Kind::Stored(data) => V7Prepared::Binary {
                payload: data.clone(),
                stored_field: 0,
                size: data.len() as u32,
                encrypted: 0,
            },
            V7Kind::Deflate(data) => {
                let payload = raw_deflate(data);
                let stored_field = payload.len() as u32;
                V7Prepared::Binary {
                    payload,
                    stored_field,
                    size: data.len() as u32,
                    encrypted: 0,
                }
            }
            V7Kind::Zlib(data) => {
                let payload = zlib_deflate(data);
                let stored_field = payload.len() as u32;
                V7Prepared::Binary {
                    payload,
                    stored_field,
                    size: data.len() as u32,
                    encrypted: 0,
                }
            }
            V7Kind::EncryptedStored(data) => {
                let mut payload = data.clone();
                aes_encrypt_ecb(&mut payload, key.expect("an AES key"), 1);
                V7Prepared::Binary {
                    payload,
                    stored_field: 0,
                    size: data.len() as u32,
                    encrypted: 1,
                }
            }
            V7Kind::EncryptedDeflate(data) => {
                let mut payload = raw_deflate(data);
                let stored_field = payload.len() as u32;
                aes_encrypt_ecb(&mut payload, key.expect("an AES key"), 1);
                V7Prepared::Binary {
                    payload,
                    stored_field,
                    size: data.len() as u32,
                    encrypted: 1,
                }
            }
            V7Kind::Resource(data) => V7Prepared::Resource {
                payload: data.clone(),
                stored_field: data.len() as u32,
                system: 0x1234,
                graphics: 0x5678,
            },
            V7Kind::ResourceSentinel { size, body } => {
                let mut payload = vec![0u8; 16];
                payload[7] = (*size & 0xFF) as u8;
                payload[14] = ((*size >> 8) & 0xFF) as u8;
                payload[5] = ((*size >> 16) & 0xFF) as u8;
                payload[2] = ((*size >> 24) & 0xFF) as u8;
                payload.extend_from_slice(body);
                V7Prepared::Resource {
                    payload,
                    stored_field: 0xFF_FFFF,
                    system: 1,
                    graphics: 2,
                }
            }
        })
        .collect();

    let header_len = 16 + nodes.len() * 16 + names.len();
    let data_start_block = (header_len + 511) / 512;
    let mut current_block = data_start_block as u32;
    let mut blocks = vec![0u32; nodes.len()];
    let mut appended = Vec::new();
    for (index, item) in prepared.iter().enumerate() {
        let payload = match item {
            V7Prepared::None => continue,
            V7Prepared::Binary { payload, .. } | V7Prepared::Resource { payload, .. } => payload,
        };
        blocks[index] = current_block;
        let len = payload.len() as u64;
        appended.extend_from_slice(payload);
        let padded = (len + 511) / 512 * 512;
        appended.resize(appended.len() + (padded - len) as usize, 0);
        current_block += (padded / 512) as u32;
    }

    let mut entries = Vec::with_capacity(nodes.len() * 16);
    for (index, node) in nodes.iter().enumerate() {
        let name_off = name_offsets[index];
        let block = blocks[index];
        match (&node.kind, &prepared[index]) {
            (V7Kind::Dir { first, count }, _) => {
                entries.extend_from_slice(&name_off.to_le_bytes());
                entries.extend_from_slice(&0x7FFF_FF00u32.to_le_bytes());
                entries.extend_from_slice(&first.to_le_bytes());
                entries.extend_from_slice(&count.to_le_bytes());
            }
            (
                _,
                V7Prepared::Binary {
                    stored_field,
                    size,
                    encrypted,
                    ..
                },
            ) => {
                entries.extend_from_slice(&(name_off as u16).to_le_bytes());
                entries.extend_from_slice(&[
                    (*stored_field & 0xFF) as u8,
                    ((*stored_field >> 8) & 0xFF) as u8,
                    ((*stored_field >> 16) & 0xFF) as u8,
                ]);
                entries.extend_from_slice(&[
                    (block & 0xFF) as u8,
                    ((block >> 8) & 0xFF) as u8,
                    ((block >> 16) & 0xFF) as u8,
                ]);
                entries.extend_from_slice(&size.to_le_bytes());
                entries.extend_from_slice(&encrypted.to_le_bytes());
            }
            (
                _,
                V7Prepared::Resource {
                    stored_field,
                    system,
                    graphics,
                    ..
                },
            ) => {
                entries.extend_from_slice(&(name_off as u16).to_le_bytes());
                entries.extend_from_slice(&[
                    (*stored_field & 0xFF) as u8,
                    ((*stored_field >> 8) & 0xFF) as u8,
                    ((*stored_field >> 16) & 0xFF) as u8,
                ]);
                let block_field = block | 0x80_0000;
                entries.extend_from_slice(&[
                    (block_field & 0xFF) as u8,
                    ((block_field >> 8) & 0xFF) as u8,
                    ((block_field >> 16) & 0xFF) as u8,
                ]);
                entries.extend_from_slice(&system.to_le_bytes());
                entries.extend_from_slice(&graphics.to_le_bytes());
            }
            _ => panic!("a file node without prepared data"),
        }
    }

    if cipher == 0x0FFF_FFF9 {
        let key = key.expect("an AES key");
        aes_encrypt_ecb(&mut entries, key, 1);
        aes_encrypt_ecb(&mut names, key, 1);
    }

    let mut out = Vec::new();
    out.extend_from_slice(magic);
    out.extend_from_slice(&(nodes.len() as u32).to_le_bytes());
    out.extend_from_slice(&(names.len() as u32).to_le_bytes());
    out.extend_from_slice(&cipher.to_le_bytes());
    out.extend_from_slice(&entries);
    out.extend_from_slice(&names);
    out.resize(data_start_block * 512, 0);
    out.extend_from_slice(&appended);
    out
}

// ---------------------------------------------------------------------- legacy fixtures

enum LegacyKind {
    Dir { first: u32, count: u32 },
    Stored(Vec<u8>),
    Deflate(Vec<u8>),
    Zlib(Vec<u8>),
    Resource { data: Vec<u8>, rtype: u8 },
}

struct LegacyNode {
    name: String,
    kind: LegacyKind,
}

fn legacy_dir(name: &str, first: u32, count: u32) -> LegacyNode {
    LegacyNode {
        name: name.to_string(),
        kind: LegacyKind::Dir { first, count },
    }
}

fn legacy_node(name: &str, kind: LegacyKind) -> LegacyNode {
    LegacyNode {
        name: name.to_string(),
        kind,
    }
}

enum LegacyPrepared {
    None,
    Binary {
        payload: Vec<u8>,
        plain: u32,
        compressed: bool,
    },
    Resource {
        payload: Vec<u8>,
        rtype: u8,
    },
}

fn align_appended(appended: &mut Vec<u8>, data_start: usize) {
    let current = data_start + appended.len();
    let aligned = align_up(current, 0x100);
    appended.resize(appended.len() + (aligned - current), 0);
}

fn build_legacy(
    version: u8,
    magic: &[u8; 4],
    nodes: &[LegacyNode],
    encrypted: Option<&[u8; 32]>,
) -> Vec<u8> {
    let mut names = vec![0u8];
    let mut name_offsets = Vec::with_capacity(nodes.len());
    for node in nodes {
        if node.name.is_empty() {
            name_offsets.push(0u32);
        } else {
            name_offsets.push(names.len() as u32);
            names.extend_from_slice(node.name.as_bytes());
            names.push(0);
        }
    }

    let prepared: Vec<LegacyPrepared> = nodes
        .iter()
        .map(|node| match &node.kind {
            LegacyKind::Dir { .. } => LegacyPrepared::None,
            LegacyKind::Stored(data) => LegacyPrepared::Binary {
                payload: data.clone(),
                plain: data.len() as u32,
                compressed: false,
            },
            LegacyKind::Deflate(data) => LegacyPrepared::Binary {
                payload: raw_deflate(data),
                plain: data.len() as u32,
                compressed: true,
            },
            LegacyKind::Zlib(data) => LegacyPrepared::Binary {
                payload: zlib_deflate(data),
                plain: data.len() as u32,
                compressed: true,
            },
            LegacyKind::Resource { data, rtype } => LegacyPrepared::Resource {
                payload: data.clone(),
                rtype: *rtype,
            },
        })
        .collect();

    let names_len = if version == 2 { names.len() } else { 0 };
    let mut toc_len = nodes.len() * 16 + names_len;
    while toc_len % 16 != 0 {
        toc_len += 1;
    }
    let data_start = align_up(0x800 + toc_len, 0x100);
    let mut appended = Vec::new();
    let mut entries = Vec::with_capacity(nodes.len() * 16);
    for (index, node) in nodes.iter().enumerate() {
        let name_value = if version == 3 {
            joaat(&node.name.to_lowercase())
        } else if node.name.is_empty() {
            0
        } else {
            name_offsets[index]
        };
        match (&node.kind, &prepared[index]) {
            (LegacyKind::Dir { first, count }, _) => {
                entries.extend_from_slice(&name_value.to_le_bytes());
                entries.extend_from_slice(&0u32.to_le_bytes());
                entries.extend_from_slice(&(0x8000_0000 | first).to_le_bytes());
                entries.extend_from_slice(&count.to_le_bytes());
            }
            (
                _,
                LegacyPrepared::Binary {
                    payload,
                    plain,
                    compressed,
                },
            ) => {
                align_appended(&mut appended, data_start);
                let offset = u32::try_from(data_start + appended.len()).expect("a small fixture");
                appended.extend_from_slice(payload);
                let flags = if *compressed {
                    (payload.len() as u32) | 0x4000_0000
                } else {
                    payload.len() as u32
                };
                entries.extend_from_slice(&name_value.to_le_bytes());
                entries.extend_from_slice(&plain.to_le_bytes());
                entries.extend_from_slice(&offset.to_le_bytes());
                entries.extend_from_slice(&flags.to_le_bytes());
            }
            (_, LegacyPrepared::Resource { payload, rtype }) => {
                align_appended(&mut appended, data_start);
                let offset = u32::try_from(data_start + appended.len()).expect("a small fixture");
                appended.extend_from_slice(payload);
                entries.extend_from_slice(&name_value.to_le_bytes());
                entries.extend_from_slice(&(payload.len() as u32).to_le_bytes());
                entries.extend_from_slice(&(offset | u32::from(*rtype)).to_le_bytes());
                entries.extend_from_slice(&0x8000_0000u32.to_le_bytes());
            }
            _ => panic!("a file node without prepared data"),
        }
    }

    let mut toc = entries;
    if version == 2 {
        toc.extend_from_slice(&names);
    }
    toc.resize(toc_len, 0);
    if let Some(key) = encrypted {
        aes_encrypt_ecb(&mut toc, key, 16);
    }

    let mut out = Vec::new();
    out.extend_from_slice(magic);
    out.extend_from_slice(&(toc_len as u32).to_le_bytes());
    out.extend_from_slice(&(nodes.len() as u32).to_le_bytes());
    out.extend_from_slice(&0u32.to_le_bytes());
    out.extend_from_slice(&u32::from(encrypted.is_some()).to_le_bytes());
    out.resize(0x800, 0);
    out.extend_from_slice(&toc);
    out.resize(data_start, 0);
    out.extend_from_slice(&appended);
    out
}

// ---------------------------------------------------------------------- signature and versions

#[test]
fn signature_recognises_rpf_magics_conservatively() {
    for magic in [
        b"RPF0", b"RPF1", b"RPF2", b"RPF3", b"RPF4", b"RPF6", b"RPF7", b"RPF8", b"7FPR", b"8FPR",
        b"3FPR",
    ] {
        assert_eq!(
            rpf::signature(Path::new("x.rpf"), magic),
            Some(Format::Rpf),
            "magic {magic:?}"
        );
    }
    assert_eq!(rpf::signature(Path::new("x.rpf"), b"RPFZ"), None);
    assert_eq!(rpf::signature(Path::new("x.rpf"), b"PK\x03\x04"), None);
    assert_eq!(rpf::signature(Path::new("x.rpf"), b"RP"), None);

    let (_directory, truncated) = fixture("magic.rpf", b"RPF3");
    assert_eq!(detect(&truncated).expect("a format"), Format::Rpf);
    assert_damaged(&truncated);
}

#[test]
fn unsupported_versions_are_named_but_refused() {
    for magic in [&b"RPF0"[..], b"RPF1", b"RPF4", b"RPF5", b"RPF6", b"RPF8"] {
        let (_directory, path) = fixture("old.rpf", magic);
        assert_eq!(detect(&path).expect("a format"), Format::Rpf);
        assert_unsupported(&path);
    }
}

// ---------------------------------------------------------------------- RPF7

#[test]
fn rpf7_open_archive_lists_extracts_and_reads_ranges() {
    let hello = b"hello rpf7".to_vec();
    let compressed = pattern(1000);
    let zipped = pattern(300);
    let resource = pattern(24);
    let nodes = vec![
        v7_dir("", 1, 5),
        v7_dir("sub", 6, 1),
        v7_node("hello.txt", V7Kind::Stored(hello.clone())),
        v7_node("compressed.bin", V7Kind::Deflate(compressed.clone())),
        v7_node("zipped.bin", V7Kind::Zlib(zipped.clone())),
        v7_node("resource.bin", V7Kind::Resource(resource.clone())),
        v7_node("inner.bin", V7Kind::Stored(b"inner".to_vec())),
    ];
    let bytes = build_v7(&nodes, b"7FPR", 0x4E45_504F, None);
    let (_directory, path) = fixture("open.rpf", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Rpf);

    let mut archive = open(&path, OpenOptions::default()).expect("an RPF7 archive");
    assert_eq!(archive.format(), Format::Rpf);
    assert_eq!(
        names(&*archive),
        [
            "sub",
            "hello.txt",
            "compressed.bin",
            "zipped.bin",
            "resource.bin",
            "sub/inner.bin"
        ]
    );
    for (index, entry) in archive.entries().iter().enumerate() {
        assert_eq!(entry.index, index);
        assert_eq!(entry.crc32, 0);
        assert_eq!(entry.modified, None);
        assert_eq!(entry.attributes, 0);
    }

    let sub = &archive.entries()[0];
    assert!(sub.is_directory);
    assert_eq!(sub.size, 0);
    assert_eq!(sub.compressed, 0);
    assert_eq!(sub.method, Method::Store);
    assert!(!sub.encrypted);
    assert_eq!(read_all(&mut *archive, 0), b"");
    assert_eq!(read_range(&mut *archive, 0, 10, 5), b"");

    let hello_entry = &archive.entries()[1];
    assert!(!hello_entry.is_directory);
    assert_eq!(hello_entry.size, hello.len() as u64);
    assert_eq!(hello_entry.compressed, hello.len() as u64);
    assert_eq!(hello_entry.method, Method::Store);
    assert!(!hello_entry.encrypted);
    assert_eq!(read_all(&mut *archive, 1), hello);
    assert_eq!(read_range(&mut *archive, 1, 6, 4), b"rpf7");
    assert_eq!(read_range(&mut *archive, 1, 9, 100), b"7");
    assert_eq!(read_range(&mut *archive, 1, 10, 4), b"");

    let compressed_entry = &archive.entries()[2];
    assert_eq!(compressed_entry.size, compressed.len() as u64);
    assert_eq!(compressed_entry.method, Method::Deflate);
    assert!(compressed_entry.compressed < compressed_entry.size);
    assert_eq!(read_all(&mut *archive, 2), compressed);
    assert!(matches!(
        archive.extract_range(2, 0, 4, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));

    assert_eq!(read_all(&mut *archive, 3), zipped);
    let resource_entry = &archive.entries()[4];
    assert_eq!(resource_entry.size, resource.len() as u64);
    assert_eq!(resource_entry.compressed, resource.len() as u64);
    assert_eq!(resource_entry.method, Method::Store);
    assert_eq!(read_all(&mut *archive, 4), resource);
    assert_eq!(read_range(&mut *archive, 4, 20, 10), &resource[20..]);

    assert_eq!(read_all(&mut *archive, 5), b"inner");
    for missing in [6usize, 99] {
        assert!(matches!(
            archive.extract(missing, &mut Vec::new()),
            Err(Error::Damaged(_))
        ));
        assert!(matches!(
            archive.extract_range(missing, 0, 1, &mut Vec::new()),
            Err(Error::Damaged(_))
        ));
    }
}

#[test]
fn rpf7_accepts_none_cipher_and_alternate_magic_order() {
    let nodes = vec![
        v7_dir("", 1, 2),
        v7_dir("a", 3, 1),
        v7_node("top.bin", V7Kind::Stored(b"top".to_vec())),
        v7_dir("b", 4, 1),
        v7_node("leaf.txt", V7Kind::Stored(b"leaf".to_vec())),
    ];
    let bytes = build_v7(&nodes, b"RPF7", 0, None);
    let (_directory, path) = fixture("none.rpf", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Rpf);

    let mut archive = open(&path, OpenOptions::default()).expect("an RPF7 archive");
    assert_eq!(names(&*archive), ["a", "top.bin", "a/b", "a/b/leaf.txt"]);
    assert!(archive.entries()[0].is_directory);
    assert!(archive.entries()[2].is_directory);
    assert_eq!(read_all(&mut *archive, 1), b"top");
    assert_eq!(read_all(&mut *archive, 3), b"leaf");
}

#[test]
fn rpf7_sentinel_resource_size_is_resolved_from_the_prefix() {
    let body = pattern(8);
    let size = 16 + body.len() as u32;
    let nodes = vec![
        v7_dir("", 1, 1),
        v7_node(
            "big.ytd",
            V7Kind::ResourceSentinel {
                size,
                body: body.clone(),
            },
        ),
    ];
    let bytes = build_v7(&nodes, b"7FPR", 0, None);
    let (_directory, path) = fixture("sentinel.rpf", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a resource archive");
    assert_eq!(archive.entries()[0].name, "big.ytd");
    assert_eq!(archive.entries()[0].size, u64::from(size));
    let mut stored = vec![0u8; 16];
    stored[7] = (size & 0xFF) as u8;
    stored[14] = ((size >> 8) & 0xFF) as u8;
    stored[5] = ((size >> 16) & 0xFF) as u8;
    stored[2] = ((size >> 24) & 0xFF) as u8;
    stored.extend_from_slice(&body);
    assert_eq!(read_all(&mut *archive, 0), stored);
}

#[test]
fn rpf7_aes_table_and_entries_need_the_key() {
    let aes_key = key(9);
    let hex = key_hex(&aes_key);
    let plain = b"plain text".to_vec();
    let secret = b"secret payload that is not block aligned".to_vec();
    let compressed = pattern(700);
    let nodes = vec![
        v7_dir("", 1, 3),
        v7_node("plain.txt", V7Kind::Stored(plain.clone())),
        v7_node("secret.bin", V7Kind::EncryptedStored(secret.clone())),
        v7_node("packed.bin", V7Kind::EncryptedDeflate(compressed.clone())),
    ];
    let bytes = build_v7(&nodes, b"7FPR", 0x0FFF_FFF9, Some(&aes_key));
    let (_directory, path) = fixture("aes.rpf", &bytes);

    assert_eq!(detect(&path).expect("a format"), Format::Rpf);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("the AES TOC is reported encrypted before any key is needed") == true);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::PasswordRequired)
    ));
    assert!(matches!(
        open(
            &path,
            OpenOptions {
                password: Some("not-a-key".to_string()),
                ..OpenOptions::default()
            }
        ),
        Err(Error::WrongPassword)
    ));
    assert!(open(
        &path,
        OpenOptions {
            password: Some(key_hex(&key(3))),
            ..OpenOptions::default()
        }
    )
    .is_err());

    let mut archive = open(
        &path,
        OpenOptions {
            password: Some(hex),
            ..OpenOptions::default()
        },
    )
    .expect("an AES RPF7 archive");
    assert_eq!(names(&*archive), ["plain.txt", "secret.bin", "packed.bin"]);
    assert!(!archive.entries()[0].encrypted);
    assert!(archive.entries()[1].encrypted);
    assert!(archive.entries()[2].encrypted);
    assert_eq!(archive.entries()[2].method, Method::Deflate);
    assert_eq!(read_all(&mut *archive, 0), plain);
    assert_eq!(read_all(&mut *archive, 1), secret);
    assert_eq!(read_all(&mut *archive, 2), compressed);
    assert_eq!(read_range(&mut *archive, 0, 6, 4), b"text");
    assert!(matches!(
        archive.extract_range(1, 0, 4, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));
}

#[test]
fn rpf7_ng_ciphers_unknown_ciphers_and_ng_entries_are_refused() {
    let base_nodes = vec![
        v7_dir("", 1, 1),
        v7_node("file.bin", V7Kind::Stored(b"data".to_vec())),
    ];
    for cipher in [0x0FEF_FFFFu32, 0x0FFF_FFFF, 0x0FFF_FFFE, 0x1234_5678] {
        let bytes = build_v7(&base_nodes, b"7FPR", cipher, None);
        let (_directory, path) = fixture("cipher.rpf", &bytes);
        assert_unsupported(&path);
        if cipher != 0x1234_5678 {
            assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);
        }
    }

    // A clear archive whose binary entry is marked NG-encrypted cannot be read.
    let mut bytes = build_v7(&base_nodes, b"7FPR", 0, None);
    let entry_offset = 16 + 16;
    bytes[entry_offset + 12..entry_offset + 16].copy_from_slice(&1u32.to_le_bytes());
    let (_directory, path) = fixture("ng_entry.rpf", &bytes);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);
    assert_unsupported(&path);
}

#[test]
fn rpf7_damaged_tables_trees_and_ranges_are_rejected() {
    // Short or truncated headers.
    for bad in [&b"7FPR"[..], b"7FPR\x01\x00"] {
        let (_directory, path) = fixture("short.rpf", bad);
        assert_damaged(&path);
    }

    // Too many entries.
    let mut header = b"7FPR".to_vec();
    header.extend_from_slice(&1_000_001u32.to_le_bytes());
    header.extend_from_slice(&0u32.to_le_bytes());
    header.extend_from_slice(&0u32.to_le_bytes());
    let (_directory, path) = fixture("many.rpf", &header);
    assert_damaged(&path);

    // Name table runs past the file.
    let mut bad_names = b"7FPR".to_vec();
    bad_names.extend_from_slice(&1u32.to_le_bytes());
    bad_names.extend_from_slice(&1000u32.to_le_bytes());
    bad_names.extend_from_slice(&0u32.to_le_bytes());
    bad_names.resize(32, 0);
    let (_directory, path) = fixture("names.rpf", &bad_names);
    assert_damaged(&path);

    // A valid archive is the base for field mutations and truncations.
    let base_nodes = || {
        vec![
            v7_dir("", 1, 1),
            v7_node("file.bin", V7Kind::Deflate(pattern(1000))),
        ]
    };
    let base = build_v7(&base_nodes(), b"7FPR", 0, None);

    // Truncated after the header and tables, before the data block.
    let mut truncated = base.clone();
    truncated.truncate(512);
    let (_directory, path) = fixture("truncated.rpf", &truncated);
    assert_damaged(&path);

    // Missing root directory.
    let mut no_root = base.clone();
    no_root[16..20].copy_from_slice(&0u32.to_le_bytes());
    no_root[20..24].copy_from_slice(&0u32.to_le_bytes());
    no_root[28..32].copy_from_slice(&0u32.to_le_bytes());
    let (_directory, path) = fixture("noroot.rpf", &no_root);
    assert_damaged(&path);

    // Directory range outside the table.
    let bad_range = build_v7(
        &[
            v7_dir("", 1, 5),
            v7_node("x", V7Kind::Stored(b"x".to_vec())),
        ],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("range.rpf", &bad_range);
    assert_damaged(&path);

    // Self-cycle.
    let cycle = build_v7(
        &[
            v7_dir("", 1, 1),
            v7_dir("loop", 1, 1),
            v7_node("file", V7Kind::Stored(b"x".to_vec())),
        ],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("cycle.rpf", &cycle);
    assert_damaged(&path);

    // An entry that belongs to no directory.
    let orphan = build_v7(
        &[
            v7_dir("", 1, 0),
            v7_node("lost.bin", V7Kind::Stored(b"x".to_vec())),
        ],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("orphan.rpf", &orphan);
    assert_damaged(&path);

    // An entry owned by two directories.
    let duplicate = build_v7(
        &[
            v7_dir("", 1, 2),
            v7_dir("a", 2, 1),
            v7_node("x.bin", V7Kind::Stored(b"x".to_vec())),
        ],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("duplicate.rpf", &duplicate);
    assert_damaged(&path);

    // Index zero is the root; directories cannot list it as a child.
    let root_child = build_v7(
        &[
            v7_dir("", 0, 1),
            v7_node("x.bin", V7Kind::Stored(b"x".to_vec())),
        ],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("rootchild.rpf", &root_child);
    assert_damaged(&path);

    // Invalid names and name offsets.
    let slash_name = build_v7(
        &[
            v7_dir("", 1, 1),
            v7_node("a/b", V7Kind::Stored(b"x".to_vec())),
        ],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("slash.rpf", &slash_name);
    assert_damaged(&path);

    let empty_name = build_v7(
        &[v7_dir("", 1, 1), v7_node("", V7Kind::Stored(b"x".to_vec()))],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("empty.rpf", &empty_name);
    assert_damaged(&path);

    let mut bad_offset = base.clone();
    let file_entry = 16 + 16;
    bad_offset[file_entry..file_entry + 2].copy_from_slice(&0xFFFEu16.to_le_bytes());
    let (_directory, path) = fixture("nameoffset.rpf", &bad_offset);
    assert_damaged(&path);

    // A name table without a terminator and one with invalid UTF-8.
    let mut unterminated_entries = Vec::new();
    unterminated_entries.extend_from_slice(&0u32.to_le_bytes());
    unterminated_entries.extend_from_slice(&0x7FFF_FF00u32.to_le_bytes());
    unterminated_entries.extend_from_slice(&1u32.to_le_bytes());
    unterminated_entries.extend_from_slice(&1u32.to_le_bytes());
    unterminated_entries.extend_from_slice(&0u16.to_le_bytes());
    unterminated_entries.extend_from_slice(&0u32.to_le_bytes()); // stored=0 size=0 block=0
    unterminated_entries.extend_from_slice(&0u32.to_le_bytes());
    let mut raw = b"7FPR".to_vec();
    raw.extend_from_slice(&2u32.to_le_bytes());
    raw.extend_from_slice(&2u32.to_le_bytes()); // names length
    raw.extend_from_slice(&0u32.to_le_bytes());
    raw.extend_from_slice(&unterminated_entries);
    raw.extend_from_slice(b"ab"); // no NUL terminator
    raw.resize(512, 0);
    let (_directory, path) = fixture("nonul.rpf", &raw);
    assert_damaged(&path);

    let mut invalid_utf8 = raw.clone();
    let names_start = 16 + unterminated_entries.len();
    invalid_utf8[names_start] = 0xFF;
    invalid_utf8[names_start + 1] = 0x00;
    let (_directory, path) = fixture("utf8.rpf", &invalid_utf8);
    assert_damaged(&path);

    // Bad encryption flag on a clear archive, and a decompression bomb.
    let mut bad_flag = base.clone();
    bad_flag[file_entry + 12..file_entry + 16].copy_from_slice(&2u32.to_le_bytes());
    let (_directory, path) = fixture("badflag.rpf", &bad_flag);
    assert_damaged(&path);

    let mut bomb = base.clone();
    bomb[file_entry + 8..file_entry + 12].copy_from_slice(&u32::MAX.to_le_bytes());
    let (_directory, path) = fixture("bomb.rpf", &bomb);
    assert_damaged(&path);

    // Resources shorter than their 16-byte prefix, and a sentinel size past the file.
    let short_resource = build_v7(
        &[
            v7_dir("", 1, 1),
            v7_node("res", V7Kind::Resource(vec![0u8; 8])),
        ],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("shortres.rpf", &short_resource);
    assert_damaged(&path);

    let far_sentinel = build_v7(
        &[
            v7_dir("", 1, 1),
            v7_node(
                "res",
                V7Kind::ResourceSentinel {
                    size: 0x0100_0000,
                    body: vec![0u8; 8],
                },
            ),
        ],
        b"7FPR",
        0,
        None,
    );
    let (_directory, path) = fixture("farres.rpf", &far_sentinel);
    assert_damaged(&path);
}

// ---------------------------------------------------------------------- legacy RPF2/RPF3

#[test]
fn rpf3_hashed_names_lists_extracts_and_reads_ranges() {
    let hello = b"hello rpf3".to_vec();
    let data = pattern(2048);
    let nodes = vec![
        legacy_dir("", 1, 3),
        legacy_dir("sound", 4, 1),
        legacy_node("hello.txt", LegacyKind::Stored(hello.clone())),
        legacy_node("data.bin", LegacyKind::Deflate(data.clone())),
        legacy_node("tone.ivaud", LegacyKind::Stored(b"tone".to_vec())),
    ];
    let bytes = build_legacy(3, b"RPF3", &nodes, None);
    let (_directory, path) = fixture("gta4.rpf", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Rpf);

    let mut archive = open(&path, OpenOptions::default()).expect("an RPF3 archive");
    assert_eq!(archive.format(), Format::Rpf);
    let sound = format!("{:08x}", joaat("sound"));
    assert_eq!(
        names(&*archive),
        [
            sound.clone(),
            format!("{:08x}", joaat("hello.txt")),
            format!("{:08x}", joaat("data.bin")),
            format!("{sound}/{:08x}", joaat("tone.ivaud")),
        ]
    );
    assert!(archive.entries()[0].is_directory);
    assert_eq!(archive.entries()[0].size, 0);
    assert_eq!(read_all(&mut *archive, 0), b"");

    assert_eq!(archive.entries()[1].size, hello.len() as u64);
    assert_eq!(archive.entries()[1].compressed, hello.len() as u64);
    assert_eq!(archive.entries()[1].method, Method::Store);
    assert_eq!(read_all(&mut *archive, 1), hello);
    assert_eq!(read_range(&mut *archive, 1, 6, 4), b"rpf3");
    assert_eq!(read_range(&mut *archive, 1, 100, 4), b"");

    let data_entry = &archive.entries()[2];
    assert_eq!(data_entry.size, data.len() as u64);
    assert_eq!(data_entry.method, Method::Deflate);
    assert!(data_entry.compressed < data_entry.size);
    assert_eq!(read_all(&mut *archive, 2), data);
    assert!(matches!(
        archive.extract_range(2, 0, 4, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));
    assert_eq!(read_all(&mut *archive, 3), b"tone");
    assert!(matches!(
        archive.extract(4, &mut Vec::new()),
        Err(Error::Damaged(_))
    ));
}

#[test]
fn rpf2_named_entries_resources_and_zlib_are_read() {
    let alpha = b"alpha".to_vec();
    let beta = pattern(1200);
    let resource = pattern(20);
    let nodes = vec![
        legacy_dir("", 1, 4),
        legacy_dir("folder", 5, 1),
        legacy_node("alpha.txt", LegacyKind::Stored(alpha.clone())),
        legacy_node("beta.bin", LegacyKind::Zlib(beta.clone())),
        legacy_node(
            "res.wtd",
            LegacyKind::Resource {
                data: resource.clone(),
                rtype: 0x6E,
            },
        ),
        legacy_node("inner.dat", LegacyKind::Stored(b"inner".to_vec())),
    ];
    let bytes = build_legacy(2, b"RPF2", &nodes, None);
    let (_directory, path) = fixture("named.rpf", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Rpf);

    let mut archive = open(&path, OpenOptions::default()).expect("an RPF2 archive");
    assert_eq!(
        names(&*archive),
        [
            "folder",
            "alpha.txt",
            "beta.bin",
            "res.wtd",
            "folder/inner.dat"
        ]
    );
    assert!(archive.entries()[0].is_directory);
    assert_eq!(read_all(&mut *archive, 0), b"");
    assert_eq!(read_all(&mut *archive, 1), alpha);
    assert_eq!(read_range(&mut *archive, 1, 1, 3), b"lph");
    assert_eq!(archive.entries()[2].method, Method::Deflate);
    assert_eq!(read_all(&mut *archive, 2), beta);
    assert_eq!(archive.entries()[3].method, Method::Store);
    assert_eq!(archive.entries()[3].size, resource.len() as u64);
    assert_eq!(read_all(&mut *archive, 3), resource);
    assert_eq!(read_range(&mut *archive, 3, 5, 4), &resource[5..9]);
    assert_eq!(read_all(&mut *archive, 4), b"inner");
}

#[test]
fn legacy_encrypted_toc_needs_the_key_and_rejects_the_wrong_one() {
    let aes_key = key(0x31);
    let nodes = vec![
        legacy_dir("", 1, 1),
        legacy_node("secret.txt", LegacyKind::Stored(b"iv toc secret".to_vec())),
    ];
    let bytes = build_legacy(3, b"RPF3", &nodes, Some(&aes_key));
    let (_directory, path) = fixture("encrypted.rpf", &bytes);

    assert_eq!(detect(&path).expect("a format"), Format::Rpf);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("the encrypted legacy TOC is reported without a key") == true);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::PasswordRequired)
    ));
    assert!(matches!(
        open(
            &path,
            OpenOptions {
                password: Some("short".to_string()),
                ..OpenOptions::default()
            }
        ),
        Err(Error::WrongPassword)
    ));
    assert!(open(
        &path,
        OpenOptions {
            password: Some(key_hex(&key(2))),
            ..OpenOptions::default()
        }
    )
    .is_err());

    let mut archive = open(
        &path,
        OpenOptions {
            password: Some(key_hex(&aes_key)),
            ..OpenOptions::default()
        },
    )
    .expect("an encrypted RPF3 archive");
    assert_eq!(names(&*archive).len(), 1);
    assert_eq!(read_all(&mut *archive, 0), b"iv toc secret");
}

#[test]
fn legacy_damaged_headers_tables_trees_and_ranges_are_rejected() {
    // Truncated header and truncated TOC.
    let (_directory, short) = fixture("short.rpf", b"RPF3");
    assert_damaged(&short);
    let mut header = b"RPF3".to_vec();
    header.extend_from_slice(&32u32.to_le_bytes());
    header.extend_from_slice(&1u32.to_le_bytes());
    let (_directory, path) = fixture("shorthdr.rpf", &header);
    assert_damaged(&path);

    // TOC smaller than its entries.
    let mut small_toc = header.clone();
    small_toc.resize(20, 0);
    small_toc[4..8].copy_from_slice(&8u32.to_le_bytes());
    small_toc[8..12].copy_from_slice(&1u32.to_le_bytes());
    small_toc[12..20].fill(0);
    let (_directory, path) = fixture("smalltoc.rpf", &small_toc);
    assert_damaged(&path);

    // Absurd entry count and missing password for an encrypted TOC.
    let mut many = b"RPF3".to_vec();
    many.extend_from_slice(&16u32.to_le_bytes());
    many.extend_from_slice(&1_000_001u32.to_le_bytes());
    let (_directory, path) = fixture("many.rpf", &many);
    assert_damaged(&path);

    let base_nodes = || {
        vec![
            legacy_dir("", 1, 2),
            legacy_dir("dir", 3, 1),
            legacy_node("file.bin", LegacyKind::Deflate(pattern(500))),
            legacy_node("inner.txt", LegacyKind::Stored(b"inner".to_vec())),
        ]
    };
    let base = build_legacy(3, b"RPF3", &base_nodes(), None);

    // Encrypted file-data tag (sixth header word) is refused rather than misread.
    let mut file_tag = base.clone();
    file_tag[20..24].copy_from_slice(&1u32.to_le_bytes());
    let (_directory, path) = fixture("filetag.rpf", &file_tag);
    assert_unsupported(&path);

    // Missing root directory.
    let no_root = build_legacy(
        3,
        b"RPF3",
        &[
            legacy_node("root.bin", LegacyKind::Stored(b"x".to_vec())),
            legacy_node("other.bin", LegacyKind::Stored(b"y".to_vec())),
        ],
        None,
    );
    let (_directory, path) = fixture("noroot.rpf", &no_root);
    assert_damaged(&path);

    // Directory range outside the table, a self-cycle, and an orphan.
    let bad_range = build_legacy(
        3,
        b"RPF3",
        &[
            legacy_dir("", 1, 4),
            legacy_node("x.bin", LegacyKind::Stored(b"x".to_vec())),
        ],
        None,
    );
    let (_directory, path) = fixture("range.rpf", &bad_range);
    assert_damaged(&path);

    let cycle = build_legacy(
        3,
        b"RPF3",
        &[
            legacy_dir("", 1, 1),
            legacy_dir("loop", 1, 1),
            legacy_node("x.bin", LegacyKind::Stored(b"x".to_vec())),
        ],
        None,
    );
    let (_directory, path) = fixture("cycle.rpf", &cycle);
    assert_damaged(&path);

    let orphan = build_legacy(
        3,
        b"RPF3",
        &[
            legacy_dir("", 1, 0),
            legacy_node("lost.bin", LegacyKind::Stored(b"x".to_vec())),
        ],
        None,
    );
    let (_directory, path) = fixture("orphan.rpf", &orphan);
    assert_damaged(&path);

    // Bad names on RPF2: offset out of bounds, and an unterminated name table.
    let v2 = build_legacy(
        2,
        b"RPF2",
        &[
            legacy_dir("", 1, 1),
            legacy_node("file.txt", LegacyKind::Stored(b"data".to_vec())),
        ],
        None,
    );
    let mut bad_name_offset = v2.clone();
    bad_name_offset[0x800 + 16..0x800 + 20].copy_from_slice(&0xFFFFu32.to_le_bytes());
    let (_directory, path) = fixture("nameoffset.rpf", &bad_name_offset);
    assert_damaged(&path);

    let mut no_terminator = v2.clone();
    let toc_size = u32::from_le_bytes(v2[4..8].try_into().expect("four bytes")) as usize;
    let names_start = 0x800 + 32;
    let names_end = 0x800 + toc_size;
    for byte in &mut no_terminator[names_start..names_end] {
        *byte = b'A';
    }
    let (_directory, path) = fixture("nonul.rpf", &no_terminator);
    assert_damaged(&path);

    // Stored size mismatch, out-of-range offset, and a deflation bomb.
    let mut mismatch = base.clone();
    mismatch[0x800 + 32 + 12..0x800 + 32 + 16].copy_from_slice(&3u32.to_le_bytes());
    let (_directory, path) = fixture("mismatch.rpf", &mismatch);
    assert_damaged(&path);

    let mut past = base.clone();
    past[0x800 + 32 + 8..0x800 + 32 + 12].copy_from_slice(&0x7FFF_FFF0u32.to_le_bytes());
    let (_directory, path) = fixture("past.rpf", &past);
    assert_damaged(&path);

    let mut bomb = base.clone();
    bomb[0x800 + 32 + 4..0x800 + 32 + 8].copy_from_slice(&u32::MAX.to_le_bytes());
    let (_directory, path) = fixture("bomb.rpf", &bomb);
    assert_damaged(&path);

    // Resource bounds.
    let resource = build_legacy(
        3,
        b"RPF3",
        &[
            legacy_dir("", 1, 1),
            legacy_node(
                "res.wtd",
                LegacyKind::Resource {
                    data: pattern(32),
                    rtype: 1,
                },
            ),
        ],
        None,
    );
    let mut bad_resource = resource;
    bad_resource[0x800 + 16 + 8..0x800 + 16 + 12].copy_from_slice(&0x7FFF_FF01u32.to_le_bytes());
    let (_directory, path) = fixture("badres.rpf", &bad_resource);
    assert_damaged(&path);
}
