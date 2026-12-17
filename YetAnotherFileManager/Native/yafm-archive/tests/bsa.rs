//! Bethesda BSA and BA2 archive tests, built byte by byte here.
//!
//! The fixtures write every header, folder/file record, chunk table and data block themselves, so
//! these tests pin down the on-disk layout instead of agreeing with a tool on the machine. They
//! cover BSA versions 103/104/105 (stored, zlib and LZ4 frame, embedded names, per-file compression
//! toggles), BA2 GNRL versions 1/2, BA2 DX10 versions 1/3 with rebuilt DDS headers, range reads,
//! and damaged or unsupported input.

use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};

use flate2::write::ZlibEncoder;
use flate2::Compression;
use tempfile::TempDir;
use yafm_archive::container::bsa;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

const BSA_COMPRESS_DEFAULT: u32 = 0x0004;
const BSA_EMBED_NAMES: u32 = 0x0100;
const BSA_COMPRESS_TOGGLE: u32 = 0x4000_0000;

fn put_u16(out: &mut Vec<u8>, value: u16) {
    out.extend_from_slice(&value.to_le_bytes());
}

fn put_u32(out: &mut Vec<u8>, value: u32) {
    out.extend_from_slice(&value.to_le_bytes());
}

fn put_u64(out: &mut Vec<u8>, value: u64) {
    out.extend_from_slice(&value.to_le_bytes());
}

fn patch_u32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

fn patch_u64(bytes: &mut [u8], at: usize, value: u64) {
    bytes[at..at + 8].copy_from_slice(&value.to_le_bytes());
}

fn le_u32(bytes: &[u8], at: usize) -> u32 {
    u32::from_le_bytes([bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]])
}

fn zlib(data: &[u8]) -> Vec<u8> {
    let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
    encoder.write_all(data).expect("the fixture compresses");
    encoder.finish().expect("the fixture finishes")
}

fn push_lz4_length(out: &mut Vec<u8>, extra: usize) {
    let mut left = extra;
    while left >= 255 {
        out.push(255);
        left -= 255;
    }
    out.push(left as u8);
}

/// Emits one raw LZ4 sequence: literals, then an optional match (offset + length).
fn emit_lz4_sequence(out: &mut Vec<u8>, literals: &[u8], offset: Option<u16>, matched: usize) {
    let literal_nibble = literals.len().min(15) as u8;
    let match_nibble = match offset {
        Some(_) => (matched - 4).min(15) as u8,
        None => 0,
    };
    out.push((literal_nibble << 4) | match_nibble);
    if literals.len() >= 15 {
        push_lz4_length(out, literals.len() - 15);
    }
    out.extend_from_slice(literals);
    if let Some(offset) = offset {
        out.extend_from_slice(&offset.to_le_bytes());
        if matched >= 19 {
            push_lz4_length(out, matched - 19);
        }
    }
}

/// A minimal raw LZ4 block encoder for the fixtures: greedy matches over the preceding 64 KiB,
/// with the last five bytes left as literals like reference encoders.
fn lz4_block(data: &[u8]) -> Vec<u8> {
    if data.is_empty() {
        return vec![0];
    }
    let literal_limit = data.len().saturating_sub(5);
    let mut out = Vec::new();
    let mut anchor = 0usize;
    let mut pos = 0usize;
    while pos + 4 <= literal_limit {
        let mut best_len = 3usize;
        let mut best_offset = 0u16;
        for candidate in (pos.saturating_sub(65_535)..pos).rev() {
            if data[candidate..candidate + 4] != data[pos..pos + 4] {
                continue;
            }
            let mut len = 4;
            while pos + len < literal_limit && data[candidate + len] == data[pos + len] {
                len += 1;
            }
            if len > best_len {
                best_len = len;
                best_offset = (pos - candidate) as u16;
                if pos + len >= literal_limit {
                    break;
                }
            }
        }
        if best_len >= 4 {
            emit_lz4_sequence(
                &mut out,
                &data[anchor..pos],
                Some(best_offset),
                best_len,
            );
            pos += best_len;
            anchor = pos;
        } else {
            pos += 1;
        }
    }
    emit_lz4_sequence(&mut out, &data[anchor..], None, 0);
    out
}

fn fixture_compress(method: u32, data: &[u8]) -> Vec<u8> {
    match method {
        0 => zlib(data),
        3 => lz4_block(data),
        other => panic!("fixture does not support compression method {other}"),
    }
}

fn xxh32(bytes: &[u8]) -> u32 {
    const PRIME1: u32 = 0x9E37_79B1;
    const PRIME2: u32 = 0x85EB_CA77;
    const PRIME3: u32 = 0xC2B2_AE3D;
    const PRIME5: u32 = 0x1656_67B1;
    let mut hash = PRIME5.wrapping_add(bytes.len() as u32);
    for &byte in bytes {
        hash = hash.wrapping_add(u32::from(byte).wrapping_mul(PRIME5));
        hash = hash.rotate_left(11).wrapping_mul(PRIME1);
    }
    hash ^= hash >> 15;
    hash = hash.wrapping_mul(PRIME2);
    hash ^= hash >> 13;
    hash = hash.wrapping_mul(PRIME3);
    hash ^= hash >> 16;
    hash
}

/// An LZ4 frame holding one uncompressed block, enough to exercise the BSA v105 LZ4 path.
fn lz4_frame_uncompressed(data: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    out.extend_from_slice(&0x184D_2204u32.to_le_bytes());
    let flags = 0x60u8; // version 01, independent blocks
    let block_descriptor = 0x40u8; // 64 KiB maximum block
    out.push(flags);
    out.push(block_descriptor);
    out.push(((xxh32(&[flags, block_descriptor]) >> 8) & 0xFF) as u8);
    if !data.is_empty() {
        out.extend_from_slice(&((data.len() as u32) | 0x8000_0000).to_le_bytes());
        out.extend_from_slice(data);
    }
    out.extend_from_slice(&0u32.to_le_bytes());
    out
}

// ---------------------------------------------------------------- fixture builders

struct BsaEntry<'a> {
    folder: &'a str,
    name: &'a str,
    content: &'a [u8],
    compressed: bool,
}

fn build_bsa(
    version: u32,
    default_compressed: bool,
    embedded_names: bool,
    entries: &[BsaEntry<'_>],
) -> Vec<u8> {
    build_bsa_codec(
        version,
        default_compressed,
        embedded_names,
        entries,
        false,
    )
}

fn build_bsa_codec(
    version: u32,
    default_compressed: bool,
    embedded_names: bool,
    entries: &[BsaEntry<'_>],
    lz4_frames: bool,
) -> Vec<u8> {
    let mut folders: Vec<(String, Vec<usize>)> = Vec::new();
    for (index, entry) in entries.iter().enumerate() {
        match folders.iter_mut().find(|(folder, _)| folder == entry.folder) {
            Some((_, indices)) => indices.push(index),
            None => folders.push((entry.folder.to_string(), vec![index])),
        }
    }

    let rec_size = if version == 105 { 24 } else { 16 };
    let folder_count = folders.len();
    let folder_records_len = folder_count * rec_size;
    let blocks_start = 36 + folder_records_len;
    let blocks_len: usize = folders
        .iter()
        .map(|(folder, indices)| folder.len() + 2 + indices.len() * 16)
        .sum();
    let total_folder_name_length: usize =
        folders.iter().map(|(folder, _)| folder.len() + 1).sum();
    let total_file_name_length: usize = entries.iter().map(|entry| entry.name.len() + 1).sum();
    let names_at = blocks_start + blocks_len;
    let data_start = names_at + total_file_name_length;

    let mut folder_records = Vec::with_capacity(folder_records_len);
    let mut blocks = Vec::with_capacity(blocks_len);
    let mut file_names = Vec::with_capacity(total_file_name_length);
    let mut data = Vec::new();

    for (folder_index, (folder, indices)) in folders.iter().enumerate() {
        let block_at = blocks_start + blocks.len();
        let stored_offset = (block_at + total_file_name_length) as u64;
        put_u64(&mut folder_records, 0x1000 + folder_index as u64);
        put_u32(&mut folder_records, indices.len() as u32);
        if version == 105 {
            put_u32(&mut folder_records, 0);
            put_u64(&mut folder_records, stored_offset);
        } else {
            put_u32(&mut folder_records, stored_offset as u32);
        }

        blocks.push((folder.len() + 1) as u8);
        blocks.extend_from_slice(folder.as_bytes());
        blocks.push(0);

        for &entry_index in indices {
            let entry = &entries[entry_index];
            let block_offset = data_start + data.len();
            let mut block = Vec::new();
            if embedded_names {
                let full = format!("{}\\{}", entry.folder, entry.name);
                block.push(full.len() as u8);
                block.extend_from_slice(full.as_bytes());
            }
            if entry.compressed {
                let compressed = if lz4_frames {
                    lz4_frame_uncompressed(entry.content)
                } else {
                    zlib(entry.content)
                };
                put_u32(&mut block, entry.content.len() as u32);
                block.extend_from_slice(&compressed);
            } else {
                block.extend_from_slice(entry.content);
            }
            let toggled = entry.compressed != default_compressed;
            let size_field = block.len() as u32
                | if toggled { BSA_COMPRESS_TOGGLE } else { 0 };
            data.extend_from_slice(&block);

            put_u64(&mut blocks, 0x2000 + entry_index as u64);
            put_u32(&mut blocks, size_field);
            put_u32(&mut blocks, block_offset as u32);

            file_names.extend_from_slice(entry.name.as_bytes());
            file_names.push(0);
        }
    }

    assert_eq!(folder_records.len(), folder_records_len);
    assert_eq!(blocks.len(), blocks_len);
    assert_eq!(file_names.len(), total_file_name_length);

    let mut flags = 0x1 | 0x2;
    if default_compressed {
        flags |= BSA_COMPRESS_DEFAULT;
    }
    if embedded_names {
        flags |= BSA_EMBED_NAMES;
    }

    let mut out = Vec::new();
    out.extend_from_slice(b"BSA\0");
    put_u32(&mut out, version);
    put_u32(&mut out, 36);
    put_u32(&mut out, flags);
    put_u32(&mut out, folder_count as u32);
    put_u32(&mut out, entries.len() as u32);
    put_u32(&mut out, total_folder_name_length as u32);
    put_u32(&mut out, total_file_name_length as u32);
    put_u32(&mut out, 0);
    out.extend_from_slice(&folder_records);
    out.extend_from_slice(&blocks);
    out.extend_from_slice(&file_names);
    out.extend_from_slice(&data);
    out
}

struct Ba2GeneralEntry<'a> {
    name: &'a str,
    content: &'a [u8],
    compressed: bool,
}

fn build_ba2_gnrl(version: u32, entries: &[Ba2GeneralEntry<'_>]) -> Vec<u8> {
    build_ba2_gnrl_codec(version, 0, entries)
}

fn build_ba2_gnrl_codec(
    version: u32,
    compression_method: u32,
    entries: &[Ba2GeneralEntry<'_>],
) -> Vec<u8> {
    assert!(matches!(version, 1 | 2 | 3 | 7 | 8));
    let header_len = match version {
        2 => 32,
        3 => 36,
        _ => 24,
    };
    let data_start = header_len + entries.len() * 36;
    let mut records = Vec::new();
    let mut data = Vec::new();
    let mut names = Vec::new();

    for (index, entry) in entries.iter().enumerate() {
        let packed = if entry.compressed {
            fixture_compress(compression_method, entry.content)
        } else {
            Vec::new()
        };
        let stored = if entry.compressed {
            packed.as_slice()
        } else {
            entry.content
        };
        let block_offset = (data_start + data.len()) as u64;
        data.extend_from_slice(stored);

        put_u32(&mut records, 0x3000 + index as u32);
        let file = entry
            .name
            .rsplit(['\\', '/'])
            .next()
            .unwrap_or(entry.name);
        let extension = file.rsplit_once('.').map(|(_, ext)| ext).unwrap_or("");
        let mut ext = [0u8; 4];
        for (slot, byte) in ext.iter_mut().zip(extension.bytes()) {
            *slot = byte;
        }
        records.extend_from_slice(&ext);
        put_u32(&mut records, 0x4000);
        put_u32(&mut records, 0x0010_0100);
        put_u64(&mut records, block_offset);
        put_u32(
            &mut records,
            if entry.compressed {
                packed.len() as u32
            } else {
                0
            },
        );
        put_u32(&mut records, entry.content.len() as u32);
        put_u32(&mut records, 0xBAAD_F00D);

        put_u16(&mut names, entry.name.len() as u16);
        names.extend_from_slice(entry.name.as_bytes());
    }

    let name_table_offset = (data_start + data.len()) as u64;
    let mut out = Vec::new();
    out.extend_from_slice(b"BTDX");
    put_u32(&mut out, version);
    out.extend_from_slice(b"GNRL");
    put_u32(&mut out, entries.len() as u32);
    put_u64(&mut out, name_table_offset);
    if version == 2 {
        put_u64(&mut out, 1);
    } else if version == 3 {
        put_u64(&mut out, 1);
        put_u32(&mut out, compression_method);
    }
    out.extend_from_slice(&records);
    out.extend_from_slice(&data);
    out.extend_from_slice(&names);
    out
}

struct DxChunkSpec {
    mips: (u16, u16),
    content: Vec<u8>,
    compressed: bool,
}

struct DxTextureSpec {
    name: &'static str,
    height: u16,
    width: u16,
    mips: u8,
    format: u8,
    flags: u16,
    chunks: Vec<DxChunkSpec>,
}

fn build_ba2_dx10(
    version: u32,
    compression_method: u32,
    textures: &[DxTextureSpec],
) -> Vec<u8> {
    assert!(matches!(version, 1 | 2 | 3 | 7 | 8));
    let header_len = match version {
        2 => 32,
        3 => 36,
        _ => 24,
    };
    let records_len: usize = textures
        .iter()
        .map(|texture| 24 + texture.chunks.len() * 24)
        .sum();
    let data_start = header_len + records_len;
    let mut records = Vec::new();
    let mut data = Vec::new();
    let mut names = Vec::new();

    for (index, texture) in textures.iter().enumerate() {
        put_u32(&mut records, 0x5000 + index as u32);
        records.extend_from_slice(b"dds\0");
        put_u32(&mut records, 0x6000);
        records.push(0);
        records.push(texture.chunks.len() as u8);
        put_u16(&mut records, 24);
        put_u16(&mut records, texture.height);
        put_u16(&mut records, texture.width);
        records.push(texture.mips);
        records.push(texture.format);
        put_u16(&mut records, texture.flags);

        for chunk in &texture.chunks {
            let packed = if chunk.compressed {
                fixture_compress(compression_method, &chunk.content)
            } else {
                Vec::new()
            };
            let stored = if chunk.compressed {
                packed.as_slice()
            } else {
                chunk.content.as_slice()
            };
            let block_offset = (data_start + data.len()) as u64;
            data.extend_from_slice(stored);
            put_u64(&mut records, block_offset);
            put_u32(
                &mut records,
                if chunk.compressed {
                    packed.len() as u32
                } else {
                    0
                },
            );
            put_u32(&mut records, chunk.content.len() as u32);
            put_u16(&mut records, chunk.mips.0);
            put_u16(&mut records, chunk.mips.1);
            put_u32(&mut records, 0xBAAD_F00D);
        }

        put_u16(&mut names, texture.name.len() as u16);
        names.extend_from_slice(texture.name.as_bytes());
    }

    let name_table_offset = (data_start + data.len()) as u64;
    let mut out = Vec::new();
    out.extend_from_slice(b"BTDX");
    put_u32(&mut out, version);
    out.extend_from_slice(b"DX10");
    put_u32(&mut out, textures.len() as u32);
    put_u64(&mut out, name_table_offset);
    if version == 2 {
        put_u64(&mut out, 1);
    } else if version == 3 {
        put_u64(&mut out, 1);
        put_u32(&mut out, compression_method);
    }
    out.extend_from_slice(&records);
    out.extend_from_slice(&data);
    out.extend_from_slice(&names);
    out
}

// ---------------------------------------------------------------- test helpers

fn write(dir: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.path().join(name);
    fs::write(&path, bytes).expect("the fixture is written");
    path
}

fn open_archive(path: &Path) -> Box<dyn Archive> {
    open(path, OpenOptions::default()).expect("an archive opens")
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
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("the member reads");
    out
}

fn read_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive
        .extract_range(index, offset, len, &mut out)
        .expect("the range reads");
    out
}

fn assert_damaged(bytes: &[u8], name: &str) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, name, bytes);
    match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should not open"),
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("{name} should be damaged, got {other:?}"),
    }
}

fn assert_unsupported(bytes: &[u8], name: &str) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, name, bytes);
    match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("{name} should not open"),
        Err(Error::Unsupported(_)) => {}
        Err(other) => panic!("{name} should be unsupported, got {other:?}"),
    }
}

#[test]
fn signature_checks_magics_and_available_header_fields() {
    let path = Path::new("ignored");
    assert_eq!(bsa::signature(path, b"BSA\0"), Some(Format::Bsa));
    assert_eq!(bsa::signature(path, b"BTDX"), Some(Format::Bsa));
    assert_eq!(
        bsa::signature(path, b"BSA\0\x68\x00\x00\x00"),
        Some(Format::Bsa)
    );
    assert_eq!(bsa::signature(path, b"BSA\0\xe7\x03\x00\x00"), None);
    assert_eq!(
        bsa::signature(path, b"BSA\0\x68\x00\x00\x00\x04\x00\x00\x00"),
        None
    );
    assert_eq!(
        bsa::signature(path, b"BTDX\x01\x00\x00\x00XXXX"),
        None
    );
    assert_eq!(bsa::signature(path, b"not an archive"), None);
}

// ---------------------------------------------------------------- BSA tests

#[test]
fn bsa_v104_uncompressed_lists_extracts_and_reads_ranges() {
    let iron = b"iron sword mesh bytes".repeat(8);
    let stone = b"stone texture bytes".repeat(7);
    let bytes = build_bsa(
        104,
        false,
        false,
        &[
            BsaEntry {
                folder: "meshes\\armor",
                name: "iron.nif",
                content: &iron,
                compressed: false,
            },
            BsaEntry {
                folder: "textures",
                name: "stone.dds",
                content: &stone,
                compressed: false,
            },
        ],
    );

    assert_eq!(
        bsa::signature(Path::new("ignored"), &bytes),
        Some(Format::Bsa)
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "sample.bin", &bytes);
    assert_eq!(detect(&path).expect("detected"), Format::Bsa);
    let mut archive = open_archive(&path);
    assert_eq!(archive.format(), Format::Bsa);
    assert_eq!(
        names(archive.as_ref()),
        vec!["meshes/armor/iron.nif", "textures/stone.dds"]
    );

    for (name, content) in [
        ("meshes/armor/iron.nif", iron.as_slice()),
        ("textures/stone.dds", stone.as_slice()),
    ] {
        let index = find(archive.as_ref(), name);
        let entry = &archive.entries()[index];
        assert_eq!(entry.index, index);
        assert!(!entry.is_directory);
        assert_eq!(entry.size, content.len() as u64);
        assert_eq!(entry.compressed, content.len() as u64);
        assert_eq!(entry.crc32, 0);
        assert_eq!(entry.method, Method::Store);
        assert!(!entry.encrypted);
        assert_eq!(entry.modified, None);
        assert_eq!(entry.attributes, 0);
        assert_eq!(read_all(archive.as_mut(), index), content);
    }

    let index = find(archive.as_ref(), "meshes/armor/iron.nif");
    assert_eq!(read_range(archive.as_mut(), index, 0, 4), iron[..4].to_vec());
    assert_eq!(read_range(archive.as_mut(), index, 5, 11), iron[5..16].to_vec());
    assert_eq!(
        read_range(archive.as_mut(), index, 7, 10_000),
        iron[7..].to_vec()
    );
    assert_eq!(read_range(archive.as_mut(), index, 3, 0), Vec::<u8>::new());
    assert_eq!(
        read_range(archive.as_mut(), index, iron.len() as u64, 4),
        Vec::<u8>::new()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, iron.len() as u64 + 40, 4),
        Vec::<u8>::new()
    );
}

#[test]
fn bsa_v103_and_v105_uncompressed_and_lz4_frame() {
    let text = b"v105 lz4 frame payload ".repeat(12);
    let plain = b"plain v103 data".repeat(4);

    let v103 = build_bsa(
        103,
        false,
        false,
        &[BsaEntry {
            folder: "scripts",
            name: "hello.txt",
            content: &plain,
            compressed: false,
        }],
    );
    let v104 = build_bsa(
        104,
        false,
        false,
        &[BsaEntry {
            folder: "scripts",
            name: "hello.txt",
            content: &plain,
            compressed: false,
        }],
    );
    let v105_lz4 = build_bsa_codec(
        105,
        false,
        false,
        &[
            BsaEntry {
                folder: "meshes\\clutter",
                name: "cup.nif",
                content: &text,
                compressed: true,
            },
            BsaEntry {
                folder: "meshes\\clutter",
                name: "readme.txt",
                content: b"stored",
                compressed: false,
            },
        ],
        true,
    );

    let dir = tempfile::tempdir().expect("a temporary folder");
    for (name, bytes, expected) in [
        ("v103.bsa", &v103, plain.as_slice()),
        ("v104.bsa", &v104, plain.as_slice()),
    ] {
        let path = write(&dir, name, bytes);
        let mut archive = open_archive(&path);
        assert_eq!(
            names(archive.as_ref()),
            vec!["scripts/hello.txt"]
        );
        let index = 0;
        assert_eq!(archive.entries()[index].method, Method::Store);
        assert_eq!(read_all(archive.as_mut(), index), expected);
    }

    let path = write(&dir, "v105_lz4.bsa", &v105_lz4);
    let mut archive = open_archive(&path);
    assert_eq!(
        names(archive.as_ref()),
        vec!["meshes/clutter/cup.nif", "meshes/clutter/readme.txt"]
    );
    let index = find(archive.as_ref(), "meshes/clutter/cup.nif");
    let entry = &archive.entries()[index];
    assert_eq!(entry.size, text.len() as u64);
    assert_eq!(entry.method, Method::Unknown(0));
    assert_eq!(read_all(archive.as_mut(), index), text);
    assert_eq!(
        read_range(archive.as_mut(), index, 10, 17),
        text[10..27].to_vec()
    );
    let stored = find(archive.as_ref(), "meshes/clutter/readme.txt");
    assert_eq!(read_all(archive.as_mut(), stored), b"stored");
}

#[test]
fn bsa_embedded_names_are_skipped_for_compressed_and_stored() {
    let packed = b"embedded name compressed body ".repeat(10);
    let stored = b"embedded name stored body";
    let bytes = build_bsa(
        104,
        true,
        true,
        &[
            BsaEntry {
                folder: "sound\\fx",
                name: "shout.wav",
                content: &packed,
                compressed: true,
            },
            BsaEntry {
                folder: "sound\\fx",
                name: "note.txt",
                content: stored,
                compressed: false,
            },
        ],
    );

    assert_eq!(
        bsa::signature(Path::new("ignored"), &bytes),
        Some(Format::Bsa)
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "embedded.bsa", &bytes);
    let mut archive = open_archive(&path);
    assert_eq!(
        names(archive.as_ref()),
        vec!["sound/fx/shout.wav", "sound/fx/note.txt"]
    );
    let packed_index = find(archive.as_ref(), "sound/fx/shout.wav");
    assert_eq!(archive.entries()[packed_index].method, Method::Deflate);
    assert_eq!(archive.entries()[packed_index].size, packed.len() as u64);
    assert_eq!(read_all(archive.as_mut(), packed_index), packed);

    let stored_index = find(archive.as_ref(), "sound/fx/note.txt");
    assert_eq!(archive.entries()[stored_index].method, Method::Store);
    assert_eq!(archive.entries()[stored_index].size, stored.len() as u64);
    assert_eq!(read_all(archive.as_mut(), stored_index), stored);
}

#[test]
fn bsa_compression_toggle_and_zlib_ranges() {
    let compressed_body = b"the quick brown fox jumps over the lazy dog ".repeat(20);
    let stored_body = b"stored with default compression on".repeat(3);
    let compressed_payload = zlib(&compressed_body);

    let bytes = build_bsa(
        104,
        true,
        false,
        &[
            BsaEntry {
                folder: "misc",
                name: "default.bin",
                content: &compressed_body,
                compressed: true,
            },
            BsaEntry {
                folder: "misc",
                name: "toggled.bin",
                content: &stored_body,
                compressed: false,
            },
        ],
    );

    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "compressed.bsa", &bytes);
    let mut archive = open_archive(&path);
    assert_eq!(
        names(archive.as_ref()),
        vec!["misc/default.bin", "misc/toggled.bin"]
    );

    let default_index = find(archive.as_ref(), "misc/default.bin");
    let entry = &archive.entries()[default_index];
    assert_eq!(entry.method, Method::Deflate);
    assert_eq!(entry.size, compressed_body.len() as u64);
    assert_eq!(entry.compressed, compressed_payload.len() as u64);
    assert_eq!(read_all(archive.as_mut(), default_index), compressed_body);
    assert_eq!(
        read_range(archive.as_mut(), default_index, 0, 8),
        compressed_body[..8].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), default_index, 100, 37),
        compressed_body[100..137].to_vec()
    );
    let tail = compressed_body.len() - 20;
    assert_eq!(
        read_range(archive.as_mut(), default_index, tail as u64, 10),
        compressed_body[tail..tail + 10].to_vec()
    );
    assert_eq!(
        read_range(
            archive.as_mut(),
            default_index,
            compressed_body.len() as u64,
            10
        ),
        Vec::<u8>::new()
    );

    let toggled_index = find(archive.as_ref(), "misc/toggled.bin");
    let entry = &archive.entries()[toggled_index];
    assert_eq!(entry.method, Method::Store);
    assert_eq!(entry.size, stored_body.len() as u64);
    assert_eq!(entry.compressed, stored_body.len() as u64);
    assert_eq!(read_all(archive.as_mut(), toggled_index), stored_body);

    // Default not compressed, with one member opting into zlib through the toggle bit.
    let bytes = build_bsa(
        104,
        false,
        false,
        &[
            BsaEntry {
                folder: "misc",
                name: "optin.bin",
                content: &compressed_body,
                compressed: true,
            },
            BsaEntry {
                folder: "misc",
                name: "plain.bin",
                content: &stored_body,
                compressed: false,
            },
        ],
    );
    let path = write(&dir, "optin.bsa", &bytes);
    let mut archive = open_archive(&path);
    let index = find(archive.as_ref(), "misc/optin.bin");
    assert_eq!(archive.entries()[index].method, Method::Deflate);
    assert_eq!(read_all(archive.as_mut(), index), compressed_body);
    let index = find(archive.as_ref(), "misc/plain.bin");
    assert_eq!(archive.entries()[index].method, Method::Store);
    assert_eq!(read_all(archive.as_mut(), index), stored_body);
}

// ---------------------------------------------------------------- BA2 GNRL tests

#[test]
fn ba2_gnrl_v1_and_v2_compressed_and_stored_ranges() {
    let body = b"general file content, compressed with zlib ".repeat(24);
    let small = b"readme text";
    let packed_len = zlib(&body).len() as u64;

    for version in [1u32, 2u32] {
        let bytes = build_ba2_gnrl(
            version,
            &[
                Ba2GeneralEntry {
                    name: "meshes\\test.nif",
                    content: &body,
                    compressed: true,
                },
                Ba2GeneralEntry {
                    name: "readme.txt",
                    content: small,
                    compressed: false,
                },
            ],
        );
        assert_eq!(
            bsa::signature(Path::new("ignored"), &bytes),
            Some(Format::Bsa)
        );
        let dir = tempfile::tempdir().expect("a temporary folder");
        let path = write(&dir, &format!("v{version}.bin"), &bytes);
        assert_eq!(detect(&path).expect("detected"), Format::Bsa);
        let mut archive = open_archive(&path);
        assert_eq!(archive.format(), Format::Bsa);
        assert_eq!(names(archive.as_ref()), vec!["meshes/test.nif", "readme.txt"]);

        let index = find(archive.as_ref(), "meshes/test.nif");
        let entry = &archive.entries()[index];
        assert_eq!(entry.index, index);
        assert!(!entry.is_directory);
        assert_eq!(entry.size, body.len() as u64);
        assert_eq!(entry.compressed, packed_len);
        assert_eq!(entry.method, Method::Deflate);
        assert_eq!(entry.crc32, 0);
        assert_eq!(entry.modified, None);
        assert_eq!(entry.attributes, 0);
        assert_eq!(read_all(archive.as_mut(), index), body);
        assert_eq!(
            read_range(archive.as_mut(), index, 0, 5),
            body[..5].to_vec()
        );
        assert_eq!(
            read_range(archive.as_mut(), index, 19, 33),
            body[19..52].to_vec()
        );
        assert_eq!(
            read_range(archive.as_mut(), index, body.len() as u64 - 3, 100),
            body[body.len() - 3..].to_vec()
        );
        assert_eq!(
            read_range(archive.as_mut(), index, body.len() as u64, 10),
            Vec::<u8>::new()
        );
        assert_eq!(
            read_range(archive.as_mut(), index, 7, 0),
            Vec::<u8>::new()
        );

        let index = find(archive.as_ref(), "readme.txt");
        let entry = &archive.entries()[index];
        assert_eq!(entry.method, Method::Store);
        assert_eq!(entry.size, small.len() as u64);
        assert_eq!(entry.compressed, small.len() as u64);
        assert_eq!(read_all(archive.as_mut(), index), small);
        assert_eq!(
            read_range(archive.as_mut(), index, 2, 4),
            small[2..6].to_vec()
        );
    }
}

// ---------------------------------------------------------------- BA2 DX10 tests

fn expected_dds_header(height: u16, width: u16, mips: u8, format: u8, cubemap: bool) -> Vec<u8> {
    let mut out = Vec::new();
    out.extend_from_slice(b"DDS ");
    put_u32(&mut out, 124);
    put_u32(&mut out, 0x1 | 0x2 | 0x4 | 0x1000 | 0x20000);
    put_u32(&mut out, u32::from(height));
    put_u32(&mut out, u32::from(width));
    put_u32(&mut out, 0);
    put_u32(&mut out, 0);
    let mip_count = u32::from(mips.max(1));
    put_u32(&mut out, mip_count);
    for _ in 0..11 {
        put_u32(&mut out, 0);
    }
    put_u32(&mut out, 32);
    put_u32(&mut out, 0x4);
    out.extend_from_slice(b"DX10");
    for _ in 0..5 {
        put_u32(&mut out, 0);
    }
    let mut caps = 0x1000u32;
    if mip_count > 1 {
        caps |= 0x8 | 0x40_0000;
    }
    if cubemap {
        caps |= 0x8;
    }
    put_u32(&mut out, caps);
    put_u32(&mut out, if cubemap { 0xFE00 } else { 0 });
    put_u32(&mut out, 0);
    put_u32(&mut out, 0);
    put_u32(&mut out, 0);
    put_u32(&mut out, u32::from(format));
    put_u32(&mut out, 3);
    put_u32(&mut out, if cubemap { 4 } else { 0 });
    put_u32(&mut out, 1);
    put_u32(&mut out, 0);
    out
}

#[test]
fn ba2_dx10_rebuilds_dds_headers_and_streams_chunks_and_ranges() {
    let mip0 = b"first mip chunk bytes ".repeat(30);
    let mip1 = b"second mip chunk".repeat(5);
    let cube = b"cubemap face data".repeat(4);
    let bytes = build_ba2_dx10(
        1,
        0,
        &[
            DxTextureSpec {
                name: "textures\\armor\\iron.dds",
                height: 64,
                width: 128,
                mips: 2,
                format: 71, // BC1_UNORM
                flags: 0x0800,
                chunks: vec![
                    DxChunkSpec {
                        mips: (0, 0),
                        content: mip0.clone(),
                        compressed: true,
                    },
                    DxChunkSpec {
                        mips: (1, 1),
                        content: mip1.clone(),
                        compressed: false,
                    },
                ],
            },
            DxTextureSpec {
                name: "textures\\sky\\cube.dds",
                height: 16,
                width: 16,
                mips: 1,
                format: 28, // R8G8B8A8_UNORM
                flags: 0x0801,
                chunks: vec![DxChunkSpec {
                    mips: (0, 0),
                    content: cube.clone(),
                    compressed: false,
                }],
            },
        ],
    );

    assert_eq!(
        bsa::signature(Path::new("ignored"), &bytes),
        Some(Format::Bsa)
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "textures.bin", &bytes);
    assert_eq!(detect(&path).expect("detected"), Format::Bsa);
    let mut archive = open_archive(&path);
    assert_eq!(
        names(archive.as_ref()),
        vec!["textures/armor/iron.dds", "textures/sky/cube.dds"]
    );

    let index = find(archive.as_ref(), "textures/armor/iron.dds");
    let entry = &archive.entries()[index];
    let header = expected_dds_header(64, 128, 2, 71, false);
    assert_eq!(header.len(), 148);
    let mut expected = header.clone();
    expected.extend_from_slice(&mip0);
    expected.extend_from_slice(&mip1);
    assert_eq!(entry.size, expected.len() as u64);
    assert_eq!(entry.method, Method::Deflate);
    let disk = zlib(&mip0).len() as u64 + mip1.len() as u64;
    assert_eq!(entry.compressed, disk);

    let extracted = read_all(archive.as_mut(), index);
    assert_eq!(extracted.len(), expected.len());
    assert_eq!(extracted, expected);
    assert_eq!(&extracted[..4], b"DDS ");
    assert_eq!(le_u32(&extracted, 4), 124);
    assert_eq!(le_u32(&extracted, 12), 64);
    assert_eq!(le_u32(&extracted, 16), 128);
    assert_eq!(le_u32(&extracted, 28), 2);
    assert_eq!(&extracted[84..88], b"DX10");
    assert_eq!(le_u32(&extracted, 128), 71);
    assert_eq!(le_u32(&extracted, 132), 3);
    assert_eq!(le_u32(&extracted, 136), 0);
    assert_eq!(le_u32(&extracted, 140), 1);

    assert_eq!(read_range(archive.as_mut(), index, 0, 4), b"DDS ".to_vec());
    assert_eq!(
        read_range(archive.as_mut(), index, 12, 8),
        extracted[12..20].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, 140, 25),
        extracted[140..165].to_vec()
    );
    let second_chunk_at = 148 + mip0.len() as u64;
    assert_eq!(
        read_range(archive.as_mut(), index, second_chunk_at, 9),
        extracted[second_chunk_at as usize..second_chunk_at as usize + 9].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, 148 + 7, 11),
        extracted[155..166].to_vec()
    );
    assert_eq!(
        read_range(
            archive.as_mut(),
            index,
            expected.len() as u64 - 4,
            100
        ),
        expected[expected.len() - 4..].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, expected.len() as u64, 10),
        Vec::<u8>::new()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, 3, 0),
        Vec::<u8>::new()
    );

    let cube_index = find(archive.as_ref(), "textures/sky/cube.dds");
    let cube_entry = &archive.entries()[cube_index];
    assert_eq!(cube_entry.method, Method::Store);
    let mut expected_cube = expected_dds_header(16, 16, 1, 28, true);
    expected_cube.extend_from_slice(&cube);
    assert_eq!(cube_entry.size, expected_cube.len() as u64);
    assert_eq!(cube_entry.compressed, cube.len() as u64);
    let extracted_cube = read_all(archive.as_mut(), cube_index);
    assert_eq!(extracted_cube, expected_cube);
    assert_eq!(le_u32(&extracted_cube, 136), 4);
}

#[test]
fn ba2_dx10_version_3_headers_and_compression_methods() {
    let data = b"starfield texture chunk ".repeat(20);
    let zlib_archive = build_ba2_dx10(
        3,
        0,
        &[DxTextureSpec {
            name: "textures\\star.dds",
            height: 8,
            width: 8,
            mips: 1,
            format: 71,
            flags: 0x0800,
            chunks: vec![DxChunkSpec {
                mips: (0, 0),
                content: data.clone(),
                compressed: true,
            }],
        }],
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "star.zlib.ba2", &zlib_archive);
    assert_eq!(detect(&path).expect("detected"), Format::Bsa);
    let mut archive = open_archive(&path);
    assert_eq!(names(archive.as_ref()), vec!["textures/star.dds"]);
    let index = 0;
    let extracted = read_all(archive.as_mut(), index);
    assert_eq!(&extracted[..4], b"DDS ");
    assert_eq!(le_u32(&extracted, 12), 8);
    assert_eq!(le_u32(&extracted, 16), 8);
    assert_eq!(le_u32(&extracted, 128), 71);
    assert_eq!(&extracted[148..], data.as_slice());

    // Unknown archive compression methods are rejected when opening.
    for method in [1u32, 2, 99] {
        let mut unknown_archive = zlib_archive.clone();
        patch_u32(&mut unknown_archive, 32, method);
        assert_unsupported(&unknown_archive, &format!("star.unknown-{method}.ba2"));
    }
}

#[test]
fn ba2_v3_gnrl_lz4_and_zlib_extract_with_ranges() {
    // Repetitive content exercises LZ4 match copies (overlapping back-references and length
    // extension chains), while the second member checks the stored-payload path.
    let body = b"the quick brown fox jumps over the lazy dog ".repeat(24);
    let run_body = vec![b'x'; 400];
    let small = b"stored v3 general";
    let dir = tempfile::tempdir().expect("a temporary folder");

    for (method, expected_method) in [(0u32, Method::Deflate), (3u32, Method::Unknown(3))] {
        let bytes = build_ba2_gnrl_codec(
            3,
            method,
            &[
                Ba2GeneralEntry {
                    name: "meshes\\star.nif",
                    content: &body,
                    compressed: true,
                },
                Ba2GeneralEntry {
                    name: "misc\\run.bin",
                    content: &run_body,
                    compressed: true,
                },
                Ba2GeneralEntry {
                    name: "readme.txt",
                    content: small,
                    compressed: false,
                },
            ],
        );
        assert_eq!(
            bsa::signature(Path::new("ignored"), &bytes),
            Some(Format::Bsa)
        );
        let path = write(&dir, &format!("star-v3-{method}.ba2"), &bytes);
        assert_eq!(detect(&path).expect("detected"), Format::Bsa);
        let mut archive = open_archive(&path);
        assert_eq!(
            names(archive.as_ref()),
            vec!["meshes/star.nif", "misc/run.bin", "readme.txt"]
        );

        let index = find(archive.as_ref(), "meshes/star.nif");
        let entry = &archive.entries()[index];
        let packed_len = fixture_compress(method, &body).len() as u64;
        assert_eq!(entry.method, expected_method);
        assert_eq!(entry.size, body.len() as u64);
        assert_eq!(entry.compressed, packed_len);
        assert_eq!(read_all(archive.as_mut(), index), body);
        assert_eq!(
            read_range(archive.as_mut(), index, 0, 13),
            body[..13].to_vec()
        );
        assert_eq!(
            read_range(archive.as_mut(), index, 111, 250),
            body[111..361].to_vec()
        );
        assert_eq!(
            read_range(archive.as_mut(), index, body.len() as u64 - 9, 100),
            body[body.len() - 9..].to_vec()
        );
        assert_eq!(
            read_range(archive.as_mut(), index, body.len() as u64, 10),
            Vec::<u8>::new()
        );

        let run = find(archive.as_ref(), "misc/run.bin");
        let run_entry = &archive.entries()[run];
        assert_eq!(run_entry.method, expected_method);
        assert_eq!(run_entry.size, run_body.len() as u64);
        assert_eq!(run_entry.compressed, fixture_compress(method, &run_body).len() as u64);
        assert_eq!(read_all(archive.as_mut(), run), run_body);
        assert_eq!(
            read_range(archive.as_mut(), run, 3, 200),
            run_body[3..203].to_vec()
        );

        let stored = find(archive.as_ref(), "readme.txt");
        assert_eq!(archive.entries()[stored].method, Method::Store);
        assert_eq!(read_all(archive.as_mut(), stored), small);
        assert_eq!(
            read_range(archive.as_mut(), stored, 7, 4),
            small[7..11].to_vec()
        );
    }
}

#[test]
fn ba2_lz4_damaged_and_truncated_payloads_are_rejected() {
    let body = b"ABCD".repeat(40);
    let good = build_ba2_gnrl_codec(
        3,
        3,
        &[Ba2GeneralEntry {
            name: "meshes\\bad.nif",
            content: &body,
            compressed: true,
        }],
    );
    let packed = lz4_block(&body);
    let at = good
        .windows(packed.len())
        .position(|window| window == packed.as_slice())
        .expect("the fixture contains its LZ4 block");
    let dir = tempfile::tempdir().expect("a temporary folder");

    // Declared output smaller than the block decodes to.
    let mut too_small = good.clone();
    patch_u32(&mut too_small, 36 + 28, body.len() as u32 - 1);
    let path = write(&dir, "small.ba2", &too_small);
    let mut archive = open_archive(&path);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged LZ4 size, got {other:?}"),
    }

    // Declared output larger than the block decodes to.
    let mut too_large = good.clone();
    patch_u32(&mut too_large, 36 + 28, body.len() as u32 + 1);
    let path = write(&dir, "large.ba2", &too_large);
    let mut archive = open_archive(&path);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged LZ4 size, got {other:?}"),
    }

    // Packed size cut to one byte: the token's literal run runs past the payload.
    let mut short_block = good.clone();
    patch_u32(&mut short_block, 36 + 24, 1);
    let path = write(&dir, "short-block.ba2", &short_block);
    let mut archive = open_archive(&path);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged truncated LZ4 block, got {other:?}"),
    }

    // A zero match offset is invalid.
    assert_eq!(&packed[5..7], &[4, 0], "fixture match offset is four");
    let mut zero_offset = good.clone();
    zero_offset[at + 5..at + 7].copy_from_slice(&[0, 0]);
    let path = write(&dir, "zero-offset.ba2", &zero_offset);
    let mut archive = open_archive(&path);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged LZ4 offset, got {other:?}"),
    }

    // A DX10 LZ4 chunk whose packed size is truncated is rejected on extraction.
    let dx10 = build_ba2_dx10(
        3,
        3,
        &[DxTextureSpec {
            name: "textures\\bad.dds",
            height: 8,
            width: 8,
            mips: 1,
            format: 71,
            flags: 0x0800,
            chunks: vec![DxChunkSpec {
                mips: (0, 0),
                content: body.clone(),
                compressed: true,
            }],
        }],
    );
    let mut short_chunk = dx10;
    patch_u32(&mut short_chunk, 36 + 24 + 8, 1);
    let path = write(&dir, "short-chunk.dx10.ba2", &short_chunk);
    let mut archive = open_archive(&path);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged DX10 LZ4 chunk, got {other:?}"),
    }
}

#[test]
fn ba2_v3_dx10_lz4_block_chunks_and_v2_dx10_are_supported() {
    let mip0 = b"starfield texture chunk ".repeat(30);
    let mip1 = b"second mip lz4 block ".repeat(8);
    let stored = b"plain tail".to_vec();
    let bytes = build_ba2_dx10(
        3,
        3,
        &[
            DxTextureSpec {
                name: "textures\\star\\surface.dds",
                height: 16,
                width: 32,
                mips: 3,
                format: 77, // BC3_UNORM
                flags: 0x0800,
                chunks: vec![
                    DxChunkSpec {
                        mips: (0, 0),
                        content: mip0.clone(),
                        compressed: true,
                    },
                    DxChunkSpec {
                        mips: (1, 1),
                        content: mip1.clone(),
                        compressed: true,
                    },
                    DxChunkSpec {
                        mips: (2, 2),
                        content: stored.clone(),
                        compressed: false,
                    },
                ],
            },
        ],
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "star-v3-lz4.dx10.ba2", &bytes);
    let mut archive = open_archive(&path);
    assert_eq!(names(archive.as_ref()), vec!["textures/star/surface.dds"]);
    let index = 0;
    let entry = &archive.entries()[index];
    let mut expected = expected_dds_header(16, 32, 3, 77, false);
    expected.extend_from_slice(&mip0);
    expected.extend_from_slice(&mip1);
    expected.extend_from_slice(&stored);
    assert_eq!(entry.method, Method::Unknown(3));
    assert_eq!(entry.size, expected.len() as u64);
    let disk = lz4_block(&mip0).len() as u64
        + lz4_block(&mip1).len() as u64
        + stored.len() as u64;
    assert_eq!(entry.compressed, disk);
    assert_eq!(read_all(archive.as_mut(), index), expected);
    assert_eq!(
        read_range(archive.as_mut(), index, 0, 12),
        expected[..12].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, 140, 30),
        expected[140..170].to_vec()
    );
    let second_chunk_at = 148 + mip0.len() as u64;
    assert_eq!(
        read_range(archive.as_mut(), index, second_chunk_at + 5, 64),
        expected[second_chunk_at as usize + 5..second_chunk_at as usize + 69].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, expected.len() as u64 - 4, 99),
        expected[expected.len() - 4..].to_vec()
    );

    // A v2 DX10 archive shares the 32-byte Starfield header extension and uses zlib.
    let v2_bytes = build_ba2_dx10(
        2,
        0,
        &[DxTextureSpec {
            name: "textures\\star\\v2.dds",
            height: 8,
            width: 8,
            mips: 1,
            format: 71,
            flags: 0x0800,
            chunks: vec![DxChunkSpec {
                mips: (0, 0),
                content: mip1.clone(),
                compressed: true,
            }],
        }],
    );
    assert_eq!(
        bsa::signature(Path::new("ignored"), &v2_bytes),
        Some(Format::Bsa)
    );
    let path = write(&dir, "star-v2.zlib.dx10.ba2", &v2_bytes);
    let mut archive = open_archive(&path);
    assert_eq!(names(archive.as_ref()), vec!["textures/star/v2.dds"]);
    let entry = &archive.entries()[0];
    assert_eq!(entry.method, Method::Deflate);
    let mut expected_v2 = expected_dds_header(8, 8, 1, 71, false);
    expected_v2.extend_from_slice(&mip1);
    assert_eq!(read_all(archive.as_mut(), 0), expected_v2);
    assert_eq!(
        read_range(archive.as_mut(), 0, 150, 33),
        expected_v2[150..183].to_vec()
    );
}

// ---------------------------------------------------------------- damaged and unsupported

#[test]
fn bsa_damaged_and_truncated_inputs_are_rejected() {
    let body = b"damage test body ".repeat(30);
    let good = build_bsa(
        104,
        false,
        false,
        &[BsaEntry {
            folder: "misc",
            name: "data.bin",
            content: &body,
            compressed: true,
        }],
    );

    assert_damaged(&good[..20], "short-header.bsa");
    assert_damaged(&good[..40], "short-folders.bsa");

    // Folder record offset now points into the header.
    let mut bad_offset = good.clone();
    patch_u32(&mut bad_offset, 36 + 12, 4);
    assert_damaged(&bad_offset, "bad-folder-offset.bsa");

    // Folder file count that no longer adds up to the header.
    let mut bad_count = good.clone();
    patch_u32(&mut bad_count, 36 + 8, 2);
    assert_damaged(&bad_count, "bad-folder-count.bsa");

    // Truncated data block: its declared size now runs past the end of the file.
    let mut truncated = good.clone();
    truncated.truncate(good.len() - 3);
    assert_damaged(&truncated, "truncated-data.bsa");

    // Corrupt compressed stream: opening still works, extraction reports damage.
    let compressed = zlib(&body);
    let at = good
        .windows(compressed.len())
        .position(|window| window == compressed)
        .expect("the fixture contains its zlib stream");
    let dir = tempfile::tempdir().expect("a temporary folder");
    let mut corrupt = good.clone();
    corrupt[at] ^= 0xFF;
    let path = write(&dir, "corrupt-zlib.bsa", &corrupt);
    let mut archive = open_archive(&path);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged zlib stream, got {other:?}"),
    }

    // A declared original size smaller than the real decoded bytes is rejected on extraction.
    let mut wrong_size = good.clone();
    let original_at = at - 4;
    patch_u32(&mut wrong_size, original_at, body.len() as u32 - 1);
    let path = write(&dir, "wrong-size.bsa", &wrong_size);
    let mut archive = open_archive(&path);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged size, got {other:?}"),
    }

    // Unknown BSA version and an Xbox 360 archive are unsupported.
    let mut unknown_version = good.clone();
    patch_u32(&mut unknown_version, 4, 999);
    assert_unsupported(&unknown_version, "unknown-version.bsa");

    let mut xbox = good.clone();
    patch_u32(&mut xbox, 12, 0x1 | 0x2 | 0x40);
    assert_unsupported(&xbox, "xbox.bsa");
}

#[test]
fn ba2_damaged_and_truncated_inputs_are_rejected() {
    let body = b"ba2 damage test body ".repeat(30);
    let good = build_ba2_gnrl(
        1,
        &[Ba2GeneralEntry {
            name: "meshes\\data.nif",
            content: &body,
            compressed: true,
        }],
    );

    assert_damaged(&good[..12], "short-header.ba2");
    assert_damaged(&good[..30], "short-record.ba2");

    // File data offset outside the archive.
    let mut bad_offset = good.clone();
    patch_u64(&mut bad_offset, 24 + 16, 0xFFFF_FFFF_FFFF_0u64);
    assert_damaged(&bad_offset, "bad-data-offset.ba2");

    // Truncated archive, so the data range runs past the end.
    let mut truncated = good.clone();
    truncated.truncate(good.len() - 5);
    assert_damaged(&truncated, "truncated-data.ba2");

    // Corrupt zlib stream: extraction reports damage.
    let compressed = zlib(&body);
    let at = good
        .windows(compressed.len())
        .position(|window| window == compressed)
        .expect("the fixture contains its zlib stream");
    let dir = tempfile::tempdir().expect("a temporary folder");
    let mut corrupt = good.clone();
    corrupt[at] ^= 0xFF;
    let path = write(&dir, "corrupt.ba2", &corrupt);
    let mut archive = open_archive(&path);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged zlib stream, got {other:?}"),
    }

    // Name table offset pointing back inside the header is rejected.
    let mut bad_names = good.clone();
    patch_u64(&mut bad_names, 16, 8);
    assert_damaged(&bad_names, "bad-name-table.ba2");

    // Unsupported archive type and version.
    let mut gnmf = good.clone();
    gnmf[8..12].copy_from_slice(b"GNMF");
    assert_unsupported(&gnmf, "gnmf.ba2");

    let mut unknown_version = good.clone();
    patch_u32(&mut unknown_version, 4, 99);
    assert_unsupported(&unknown_version, "unknown-version.ba2");

    // DX10 chunk header size must be 24, and chunk data offsets must stay in the archive.
    let dx10 = build_ba2_dx10(
        1,
        0,
        &[DxTextureSpec {
            name: "textures\\test.dds",
            height: 8,
            width: 8,
            mips: 1,
            format: 71,
            flags: 0x0800,
            chunks: vec![DxChunkSpec {
                mips: (0, 0),
                content: b"chunk".to_vec(),
                compressed: false,
            }],
        }],
    );
    let mut bad_chunk_header = dx10.clone();
    bad_chunk_header[24 + 14..24 + 16].copy_from_slice(&23u16.to_le_bytes());
    assert_damaged(&bad_chunk_header, "bad-chunk-header.dx10.ba2");

    let mut bad_chunk_offset = dx10.clone();
    let chunk_data_offset = 24 + 24;
    patch_u64(&mut bad_chunk_offset, chunk_data_offset, 0xFFFF_FFFFu64);
    assert_damaged(&bad_chunk_offset, "bad-chunk-offset.dx10.ba2");

    let mut truncated_dx10 = dx10;
    truncated_dx10.truncate(truncated_dx10.len() - 2);
    assert_damaged(&truncated_dx10, "truncated.dx10.ba2");
}
