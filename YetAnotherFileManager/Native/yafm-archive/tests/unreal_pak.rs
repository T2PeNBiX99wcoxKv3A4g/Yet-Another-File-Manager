//! Unreal Engine pak fixtures built field by field.
//!
//! The footer shape, entry headers and modern primary/directory/encoded indexes are assembled here
//! from the format description, so the reader is tested against bytes rather than another tool's
//! output.

use std::collections::BTreeMap;
use std::io::Write;
use std::path::PathBuf;

use aes::cipher::{BlockCipherEncrypt, KeyInit};
use flate2::write::{GzEncoder, ZlibEncoder};
use flate2::Compression;
use tempfile::TempDir;
use yafm_archive::container::unreal_pak::signature;
use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

const MAGIC: u32 = 0x5A6F12E1;

/// 32 ASCII bytes, usable both as a raw 32-byte AES key and through its 64-digit hex form.
const FIXTURE_KEY: &[u8; 32] = b"0123456789abcdef0123456789abcdef";
const FIXTURE_KEY_HEX: &str = "3031323334353637383961626364656630313233343536373839616263646566";
const WRONG_KEY_HEX: &str = "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff";

fn open_with(path: &std::path::Path, password: Option<&str>) -> Result<Box<dyn Archive>, Error> {
    open(
        path,
        OpenOptions {
            password: password.map(str::to_string),
            ..OpenOptions::default()
        },
    )
}

fn aes_encrypt_ecb(key: &[u8; 32], mut data: Vec<u8>) -> Vec<u8> {
    if data.len() % 16 != 0 {
        data.resize(data.len().next_multiple_of(16), 0);
    }
    let cipher = aes::Aes256::new_from_slice(key).expect("an AES-256 key");
    for chunk in data.chunks_exact_mut(16) {
        let mut block = [0u8; 16];
        block.copy_from_slice(chunk);
        let block_ref: &mut aes::Block = (&mut block).into();
        cipher.encrypt_block(block_ref);
        chunk.copy_from_slice(&block);
    }
    data
}

/// Pads to the AES block size when encrypted, hashes the padded plaintext and then encrypts it,
/// matching UnrealPak's index writing order.
fn seal_index(bytes: &[u8], encrypted: bool) -> (Vec<u8>, [u8; 20]) {
    let mut plain = bytes.to_vec();
    if encrypted && plain.len() % 16 != 0 {
        plain.resize(plain.len().next_multiple_of(16), 0);
    }
    let hash = sha1(&plain);
    let stored = if encrypted {
        aes_encrypt_ecb(FIXTURE_KEY, plain)
    } else {
        plain
    };
    (stored, hash)
}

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

fn sha1(bytes: &[u8]) -> [u8; 20] {
    use sha1::{Digest, Sha1};
    let mut hasher = Sha1::new();
    hasher.update(bytes);
    hasher.finalize().into()
}

fn fstring(value: &str, utf16: bool) -> Vec<u8> {
    let mut out = Vec::new();
    if utf16 {
        let units: Vec<u16> = value.encode_utf16().chain(std::iter::once(0)).collect();
        out.extend_from_slice(&(-(units.len() as i32)).to_le_bytes());
        for unit in units {
            out.extend_from_slice(&unit.to_le_bytes());
        }
    } else {
        let bytes = value.as_bytes();
        out.extend_from_slice(&((bytes.len() + 1) as i32).to_le_bytes());
        out.extend_from_slice(bytes);
        out.push(0);
    }
    out
}

fn compress(codec: Comp, data: &[u8]) -> Vec<u8> {
    match codec {
        Comp::Zlib => {
            let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
            encoder.write_all(data).expect("zlib compression");
            encoder.finish().expect("zlib stream")
        }
        Comp::Gzip => {
            let mut encoder = GzEncoder::new(Vec::new(), Compression::default());
            encoder.write_all(data).expect("gzip compression");
            encoder.finish().expect("gzip stream")
        }
        Comp::Lz4 => lz4_block_compress(data),
        Comp::Store | Comp::Oodle => data.to_vec(),
    }
}

fn lz4_emit_length(out: &mut Vec<u8>, mut length: usize) {
    while length >= 255 {
        out.push(255);
        length -= 255;
    }
    out.push(length as u8);
}

/// A tiny raw LZ4 block compressor for fixtures; matches stay within the 64 KiB offset window and
/// leave at least five trailing literals.
fn lz4_block_compress(input: &[u8]) -> Vec<u8> {
    if input.is_empty() {
        return vec![0];
    }
    let mut out = Vec::new();
    let mut anchor = 0usize;
    let match_limit = input.len().saturating_sub(5);
    let mut pos = 0usize;
    while pos + 4 <= match_limit {
        let search_start = pos.saturating_sub(65535);
        let mut best_start = 0usize;
        let mut best_len = 0usize;
        for candidate in search_start..pos {
            let mut length = 0usize;
            let max_len = match_limit - pos;
            while length < max_len
                && input[candidate + length] == input[pos + length]
            {
                length += 1;
            }
            if length >= 4 && length > best_len {
                best_len = length;
                best_start = candidate;
                if best_len == max_len {
                    break;
                }
            }
        }
        if best_len >= 4 {
            let literals = &input[anchor..pos];
            let match_extra = best_len - 4;
            out.push(
                ((literals.len().min(15) as u8) << 4)
                    | (match_extra.min(15) as u8),
            );
            if literals.len() >= 15 {
                lz4_emit_length(&mut out, literals.len() - 15);
            }
            out.extend_from_slice(literals);
            out.extend_from_slice(&((pos - best_start) as u16).to_le_bytes());
            if match_extra >= 15 {
                lz4_emit_length(&mut out, match_extra - 15);
            }
            pos += best_len;
            anchor = pos;
        } else {
            pos += 1;
        }
    }
    let literals = &input[anchor..];
    out.push((literals.len().min(15) as u8) << 4);
    if literals.len() >= 15 {
        lz4_emit_length(&mut out, literals.len() - 15);
    }
    out.extend_from_slice(literals);
    out
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum Comp {
    Store,
    Zlib,
    Gzip,
    Lz4,
    Oodle,
}

#[derive(Clone)]
struct TestEntry {
    name: String,
    data: Vec<u8>,
    codec: Comp,
    block_size: usize,
    encrypted: bool,
    utf16_name: bool,
    encoded: bool,
    long_fields: bool,
}

impl TestEntry {
    fn store(name: &str, data: &[u8]) -> Self {
        Self {
            name: name.to_string(),
            data: data.to_vec(),
            codec: Comp::Store,
            block_size: 0,
            encrypted: false,
            utf16_name: false,
            encoded: true,
            long_fields: false,
        }
    }

    fn zlib(name: &str, data: &[u8], block_size: usize) -> Self {
        Self {
            codec: Comp::Zlib,
            block_size,
            ..Self::store(name, data)
        }
    }

    fn gzip(name: &str, data: &[u8], block_size: usize) -> Self {
        Self {
            codec: Comp::Gzip,
            block_size,
            ..Self::store(name, data)
        }
    }

    fn lz4(name: &str, data: &[u8], block_size: usize) -> Self {
        Self {
            codec: Comp::Lz4,
            block_size,
            ..Self::store(name, data)
        }
    }

    fn oodle(name: &str, data: &[u8]) -> Self {
        Self {
            codec: Comp::Oodle,
            ..Self::store(name, data)
        }
    }

    fn encrypted(name: &str, data: &[u8]) -> Self {
        Self {
            encrypted: true,
            ..Self::store(name, data)
        }
    }

    fn encrypt(mut self) -> Self {
        self.encrypted = true;
        self
    }

    fn utf16_name(mut self) -> Self {
        self.utf16_name = true;
        self
    }

    fn non_encoded(mut self) -> Self {
        self.encoded = false;
        self
    }

    fn long_fields(mut self) -> Self {
        self.long_fields = true;
        self
    }
}

fn raw_method(codec: Comp, version: u32) -> u32 {
    match codec {
        Comp::Store => 0,
        Comp::Zlib => 1,
        Comp::Gzip => 2,
        Comp::Lz4 => {
            if version >= 8 {
                5
            } else {
                4
            }
        }
        Comp::Oodle => {
            if version >= 8 {
                3
            } else {
                4
            }
        }
    }
}

fn method_name_list(version: u32, v8_four: bool) -> &'static [&'static str] {
    if version < 8 {
        &[]
    } else if version == 8 && v8_four {
        &["Zlib", "Gzip", "Oodle", "Zstd"]
    } else {
        &["Zlib", "Gzip", "Oodle", "Zstd", "LZ4"]
    }
}

fn serialize_entry(
    version: u32,
    v8_four: bool,
    offset: u64,
    compressed_size: u64,
    size: u64,
    raw: u32,
    blocks: &[(u64, u64)],
    flags: u8,
    block_size: u32,
) -> Vec<u8> {
    let mut out = Vec::new();
    out.extend_from_slice(&offset.to_le_bytes());
    out.extend_from_slice(&compressed_size.to_le_bytes());
    out.extend_from_slice(&size.to_le_bytes());
    if version == 8 && v8_four {
        out.push(raw as u8);
    } else {
        out.extend_from_slice(&raw.to_le_bytes());
    }
    if version == 1 {
        out.extend_from_slice(&0u64.to_le_bytes());
    }
    out.extend_from_slice(&[0u8; 20]);
    if version >= 3 {
        if raw != 0 {
            out.extend_from_slice(&(blocks.len() as u32).to_le_bytes());
            for (start, end) in blocks {
                out.extend_from_slice(&start.to_le_bytes());
                out.extend_from_slice(&end.to_le_bytes());
            }
        }
        out.push(flags);
        out.extend_from_slice(&block_size.to_le_bytes());
    }
    out
}

struct Prepared {
    raw: u32,
    chunks: Vec<Vec<u8>>,
    compressed_size: u64,
    prefix: u64,
    block_size_field: u32,
    pairs: Vec<(u64, u64)>,
    stored: Vec<u8>,
    flags: u8,
}

fn prepare(entry: &TestEntry, version: u32, v8_four: bool, offset: u64) -> Prepared {
    let raw = raw_method(entry.codec, version);
    let chunks: Vec<Vec<u8>> = match entry.codec {
        Comp::Store | Comp::Oodle => vec![entry.data.clone()],
        Comp::Zlib | Comp::Gzip | Comp::Lz4 => {
            if entry.block_size > 0 {
                entry
                    .data
                    .chunks(entry.block_size)
                    .map(|chunk| compress(entry.codec, chunk))
                    .collect()
            } else {
                vec![compress(entry.codec, &entry.data)]
            }
        }
    };
    let compressed_size = if entry.codec == Comp::Store {
        entry.data.len() as u64
    } else {
        chunks.iter().map(|chunk| chunk.len() as u64).sum()
    };
    let block_size_field = if raw == 0 {
        0
    } else if chunks.len() > 1 {
        entry.block_size as u32
    } else {
        entry.data.len().max(1) as u32
    };
    let comp_width = if version == 8 && v8_four { 1 } else { 4 };
    let mut prefix = 24 + comp_width;
    if version == 1 {
        prefix += 8;
    }
    prefix += 20;
    if version >= 3 {
        if raw != 0 {
            prefix += 4 + (chunks.len() as u64) * 16;
        }
        prefix += 5;
    }
    let mut pairs = Vec::new();
    let mut cursor = prefix;
    for chunk in &chunks {
        let start = if version >= 5 {
            cursor
        } else {
            offset + cursor
        };
        let end = start + chunk.len() as u64;
        pairs.push((start, end));
        cursor += if entry.encrypted {
            chunk.len().next_multiple_of(16) as u64
        } else {
            chunk.len() as u64
        };
    }
    let stored = if entry.encrypted {
        let mut plain = Vec::new();
        for chunk in &chunks {
            let padded = chunk.len().next_multiple_of(16);
            let start = plain.len();
            plain.extend_from_slice(chunk);
            plain.resize(start + padded, 0);
        }
        aes_encrypt_ecb(FIXTURE_KEY, plain)
    } else {
        chunks.iter().flatten().copied().collect()
    };
    Prepared {
        raw,
        chunks,
        compressed_size,
        prefix,
        block_size_field,
        pairs,
        stored,
        flags: u8::from(entry.encrypted),
    }
}

fn build_legacy(
    version: u32,
    v8_four: bool,
    mount: &str,
    entries: &[TestEntry],
    encrypted_index: bool,
    frozen: bool,
) -> Vec<u8> {
    let mut data = Vec::new();
    let mut index_entries = Vec::new();

    for entry in entries {
        let offset = data.len() as u64;
        let prepared = prepare(entry, version, v8_four, offset);
        let header = serialize_entry(
            version,
            v8_four,
            0,
            prepared.compressed_size,
            entry.data.len() as u64,
            prepared.raw,
            &prepared.pairs,
            prepared.flags,
            prepared.block_size_field,
        );
        assert_eq!(header.len() as u64, prepared.prefix);
        data.extend_from_slice(&header);
        data.extend_from_slice(&prepared.stored);

        let index_entry = serialize_entry(
            version,
            v8_four,
            offset,
            prepared.compressed_size,
            entry.data.len() as u64,
            prepared.raw,
            &prepared.pairs,
            prepared.flags,
            prepared.block_size_field,
        );
        index_entries.push((entry, index_entry));
    }

    let mut index = fstring(mount, false);
    index.extend_from_slice(&(entries.len() as u32).to_le_bytes());
    for (entry, bytes) in &index_entries {
        index.extend_from_slice(&fstring(&entry.name, entry.utf16_name));
        index.extend_from_slice(bytes);
    }

    let index_offset = data.len() as u64;
    let (stored_index, hash) = seal_index(&index, encrypted_index);
    let index_size = stored_index.len() as u64;
    let mut out = data;
    out.extend_from_slice(&stored_index);

    match version {
        1..=3 => {
            out.extend_from_slice(&MAGIC.to_le_bytes());
            out.extend_from_slice(&version.to_le_bytes());
            out.extend_from_slice(&index_offset.to_le_bytes());
            out.extend_from_slice(&index_size.to_le_bytes());
            out.extend_from_slice(&hash);
        }
        4..=6 => {
            out.push(u8::from(encrypted_index));
            out.extend_from_slice(&MAGIC.to_le_bytes());
            out.extend_from_slice(&version.to_le_bytes());
            out.extend_from_slice(&index_offset.to_le_bytes());
            out.extend_from_slice(&index_size.to_le_bytes());
            out.extend_from_slice(&hash);
        }
        7 => {
            out.extend_from_slice(&[0u8; 16]);
            out.push(u8::from(encrypted_index));
            out.extend_from_slice(&MAGIC.to_le_bytes());
            out.extend_from_slice(&version.to_le_bytes());
            out.extend_from_slice(&index_offset.to_le_bytes());
            out.extend_from_slice(&index_size.to_le_bytes());
            out.extend_from_slice(&hash);
        }
        8 | 9 => {
            out.extend_from_slice(&[0u8; 16]);
            out.push(u8::from(encrypted_index));
            out.extend_from_slice(&MAGIC.to_le_bytes());
            out.extend_from_slice(&version.to_le_bytes());
            out.extend_from_slice(&index_offset.to_le_bytes());
            out.extend_from_slice(&index_size.to_le_bytes());
            out.extend_from_slice(&hash);
            if version == 9 {
                out.push(u8::from(frozen));
            }
            for name in method_name_list(version, v8_four) {
                let mut slot = [0u8; 32];
                slot[..name.len()].copy_from_slice(name.as_bytes());
                out.extend_from_slice(&slot);
            }
        }
        _ => panic!("unsupported legacy fixture version {version}"),
    }
    out
}

fn build_modern(version: u32, mount: &str, entries: &[TestEntry]) -> Vec<u8> {
    build_modern_with(version, mount, entries, false)
}

fn build_modern_with(
    version: u32,
    mount: &str,
    entries: &[TestEntry],
    encrypted_index: bool,
) -> Vec<u8> {
    let mut data = Vec::new();
    let mut encoded = Vec::new();
    let mut non_encoded = Vec::new();
    let mut non_encoded_count = 0u32;
    let mut locations = Vec::new();

    for entry in entries {
        let offset = data.len() as u64;
        let prepared = prepare(entry, version, false, offset);
        let header = serialize_entry(
            version,
            false,
            0,
            prepared.compressed_size,
            entry.data.len() as u64,
            prepared.raw,
            &prepared.pairs,
            prepared.flags,
            prepared.block_size_field,
        );
        assert_eq!(header.len() as u64, prepared.prefix);
        data.extend_from_slice(&header);
        data.extend_from_slice(&prepared.stored);

        if entry.encoded {
            let location = encoded.len() as i32;
            let block_count = if prepared.raw != 0 {
                prepared.chunks.len()
            } else {
                0
            };
            let block_bytes = prepared.block_size_field;
            let code = if block_bytes == 0 {
                0
            } else if block_bytes as usize % 2048 == 0 && (block_bytes >> 11) < 0x3f {
                block_bytes >> 11
            } else {
                0x3f
            };
            let mut bits = code
                | ((block_count as u32) & 0xffff) << 6
                | u32::from(entry.encrypted) << 22
                | prepared.raw << 23;
            if !entry.long_fields {
                bits |= 1 << 31;
                bits |= 1 << 30;
                if prepared.raw != 0 {
                    bits |= 1 << 29;
                }
            }
            encoded.extend_from_slice(&bits.to_le_bytes());
            if code == 0x3f {
                encoded.extend_from_slice(&block_bytes.to_le_bytes());
            }
            if entry.long_fields {
                encoded.extend_from_slice(&offset.to_le_bytes());
                encoded.extend_from_slice(&(entry.data.len() as u64).to_le_bytes());
                if prepared.raw != 0 {
                    encoded.extend_from_slice(&prepared.compressed_size.to_le_bytes());
                }
            } else {
                encoded.extend_from_slice(&(offset as u32).to_le_bytes());
                encoded.extend_from_slice(&(entry.data.len() as u32).to_le_bytes());
                if prepared.raw != 0 {
                    encoded.extend_from_slice(&(prepared.compressed_size as u32).to_le_bytes());
                }
            }
            if prepared.raw != 0 && (block_count > 1 || entry.encrypted) {
                for chunk in &prepared.chunks {
                    encoded.extend_from_slice(&(chunk.len() as u32).to_le_bytes());
                }
            }
            locations.push(location);
        } else {
            let location = -(non_encoded_count as i32) - 1;
            non_encoded_count += 1;
            let bytes = serialize_entry(
                version,
                false,
                offset,
                prepared.compressed_size,
                entry.data.len() as u64,
                prepared.raw,
                &prepared.pairs,
                prepared.flags,
                prepared.block_size_field,
            );
            non_encoded.extend_from_slice(&bytes);
            locations.push(location);
        }
    }

    let mut directories: BTreeMap<String, Vec<(String, i32)>> = BTreeMap::new();
    for (entry, location) in entries.iter().zip(locations) {
        let (directory, file) = match entry.name.rfind('/') {
            Some(at) => (
                entry.name[..=at].to_string(),
                entry.name[at + 1..].to_string(),
            ),
            None => ("/".to_string(), entry.name.clone()),
        };
        directories
            .entry(directory)
            .or_default()
            .push((file, location));
    }

    let mut directory_index = Vec::new();
    directory_index.extend_from_slice(&(directories.len() as u32).to_le_bytes());
    for (directory, files) in &directories {
        directory_index.extend_from_slice(&fstring(directory, false));
        directory_index.extend_from_slice(&(files.len() as u32).to_le_bytes());
        for (file, location) in files {
            directory_index.extend_from_slice(&fstring(file, false));
            directory_index.extend_from_slice(&location.to_le_bytes());
        }
    }

    let path_hash_index = vec![0u8; 8];
    let mount_bytes = fstring(mount, false);
    let (path_hash_blob, phi_hash) = seal_index(&path_hash_index, encrypted_index);
    let (directory_blob, fdi_hash) = seal_index(&directory_index, encrypted_index);
    let path_hash_size = path_hash_blob.len() as u64;
    let directory_size = directory_blob.len() as u64;
    let encoded_size = encoded.len() as u32;

    let primary = |phi_offset: u64, fdi_offset: u64, phi_hash: &[u8; 20], fdi_hash: &[u8; 20]| {
        let mut out = Vec::new();
        out.extend_from_slice(&mount_bytes);
        out.extend_from_slice(&(entries.len() as u32).to_le_bytes());
        out.extend_from_slice(&0u64.to_le_bytes());
        out.extend_from_slice(&1u32.to_le_bytes());
        out.extend_from_slice(&phi_offset.to_le_bytes());
        out.extend_from_slice(&path_hash_size.to_le_bytes());
        out.extend_from_slice(phi_hash);
        out.extend_from_slice(&1u32.to_le_bytes());
        out.extend_from_slice(&fdi_offset.to_le_bytes());
        out.extend_from_slice(&directory_size.to_le_bytes());
        out.extend_from_slice(fdi_hash);
        out.extend_from_slice(&encoded_size.to_le_bytes());
        out.extend_from_slice(&encoded);
        out.extend_from_slice(&non_encoded_count.to_le_bytes());
        out.extend_from_slice(&non_encoded);
        out
    };

    let placeholder = primary(0, 0, &[0u8; 20], &[0u8; 20]);
    let index_offset = data.len() as u64;
    let stored_primary_len = if encrypted_index {
        placeholder.len().next_multiple_of(16)
    } else {
        placeholder.len()
    };
    let phi_offset = index_offset + stored_primary_len as u64;
    let fdi_offset = phi_offset + path_hash_size;
    let primary = primary(phi_offset, fdi_offset, &phi_hash, &fdi_hash);
    assert_eq!(primary.len(), placeholder.len());
    let (primary_blob, index_hash) = seal_index(&primary, encrypted_index);
    let index_size = primary_blob.len() as u64;

    let mut out = data;
    out.extend_from_slice(&primary_blob);
    out.extend_from_slice(&path_hash_blob);
    out.extend_from_slice(&directory_blob);
    out.extend_from_slice(&[0u8; 16]);
    out.push(u8::from(encrypted_index));
    out.extend_from_slice(&MAGIC.to_le_bytes());
    out.extend_from_slice(&version.to_le_bytes());
    out.extend_from_slice(&index_offset.to_le_bytes());
    out.extend_from_slice(&index_size.to_le_bytes());
    out.extend_from_slice(&index_hash);
    for name in method_name_list(version, false) {
        let mut slot = [0u8; 32];
        slot[..name.len()].copy_from_slice(name.as_bytes());
        out.extend_from_slice(&slot);
    }
    out
}

fn build_pak(version: u32, v8_four: bool, mount: &str, entries: &[TestEntry]) -> Vec<u8> {
    if version >= 10 {
        build_modern(version, mount, entries)
    } else {
        build_legacy(version, v8_four, mount, entries, false, false)
    }
}

#[test]
fn version_1_reads_nested_paths_and_ranges() {
    let entries = [
        TestEntry::store("Content/Maps/Level.map", b"hello world"),
        TestEntry::store("Config/Default.ini", b"[Core]\nValue=42"),
        TestEntry::store("../../../Engine/Content/Engine.uasset", b"engine bytes"),
    ];
    let bytes = build_pak(1, false, "../../../Project/", &entries);
    let (_dir, path) = write("v1.pak", &bytes);

    assert_eq!(
        signature(&path, &bytes[..64.min(bytes.len())]),
        Some(Format::UnrealPak)
    );
    assert_eq!(detect(&path).expect("format"), Format::UnrealPak);
    let mut archive = open(&path, OpenOptions::default()).expect("a v1 pak");
    assert_eq!(archive.format(), Format::UnrealPak);
    assert_eq!(
        names(&*archive),
        [
            "Project/Content/Maps/Level.map",
            "Project/Config/Default.ini",
            "Engine/Content/Engine.uasset",
        ]
    );

    let level = entry(&*archive, "Project/Content/Maps/Level.map");
    assert_eq!(archive.entries()[level].size, 11);
    assert_eq!(archive.entries()[level].compressed, 11);
    assert_eq!(archive.entries()[level].method, Method::Store);
    assert!(!archive.entries()[level].encrypted);
    assert_eq!(read_all(&mut *archive, level), b"hello world");
    assert_eq!(read_range(&mut *archive, level, 6, 5), b"world");
    assert_eq!(read_range(&mut *archive, level, 9, 64), b"ld");
    assert_eq!(read_range(&mut *archive, level, 11, 4), b"");
    assert_eq!(read_range(&mut *archive, level, 0, 5), b"hello");

    let config = entry(&*archive, "Project/Config/Default.ini");
    assert_eq!(read_all(&mut *archive, config), b"[Core]\nValue=42");
}

#[test]
fn version_8a_supports_utf16_names_and_byte_compression_slots() {
    let entries = [
        TestEntry::store("Content/Unicode/plain.bin", b"abc"),
        TestEntry::store("Content/Unicode/naïve.txt", "héllo wörld".as_bytes()).utf16_name(),
        TestEntry::zlib("Content/Packed/data.bin", b"compressed payload for v8a", 8),
    ];
    let bytes = build_legacy(8, true, "../../../Game/", &entries, false, false);
    let (_dir, path) = write("v8a.pak", &bytes);

    assert_eq!(detect(&path).expect("format"), Format::UnrealPak);
    let mut archive = open(&path, OpenOptions::default()).expect("a v8a pak");
    assert_eq!(
        names(&*archive),
        [
            "Game/Content/Unicode/plain.bin",
            "Game/Content/Unicode/naïve.txt",
            "Game/Content/Packed/data.bin",
        ]
    );
    assert_eq!(read_all(&mut *archive, 1), "héllo wörld".as_bytes());

    let packed = entry(&*archive, "Game/Content/Packed/data.bin");
    assert_eq!(archive.entries()[packed].method, Method::Deflate);
    assert_eq!(archive.entries()[packed].size, 26);
    assert_eq!(
        read_all(&mut *archive, packed),
        b"compressed payload for v8a"
    );
    assert_eq!(read_range(&mut *archive, packed, 11, 7), b"payload");
}

#[test]
fn version_8b_and_9_read_zlib_and_gzip_blocks() {
    let payload = b"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (version, name) in [(8, "v8b.pak"), (9, "v9.pak")] {
        let entries = [
            TestEntry::store("Files/plain.txt", b"plain"),
            TestEntry::zlib("Files/zlib.bin", payload, 16),
            TestEntry::gzip("Files/gzip.bin", payload, 0),
        ];
        let bytes = build_pak(version, false, "../../../", &entries);
        let (_dir, path) = write(name, &bytes);
        assert_eq!(detect(&path).expect("format"), Format::UnrealPak);
        let mut archive = open(&path, OpenOptions::default()).expect("a compressed pak");
        assert_eq!(
            names(&*archive),
            ["Files/plain.txt", "Files/zlib.bin", "Files/gzip.bin"]
        );

        let zlib = entry(&*archive, "Files/zlib.bin");
        assert_eq!(archive.entries()[zlib].method, Method::Deflate);
        assert_eq!(archive.entries()[zlib].size, payload.len() as u64);
        assert_eq!(read_all(&mut *archive, zlib), payload);
        assert_eq!(read_range(&mut *archive, zlib, 10, 20), &payload[10..30]);
        assert_eq!(read_range(&mut *archive, zlib, 30, 100), &payload[30..]);
        assert_eq!(read_range(&mut *archive, zlib, 62, 4), b"");

        let gzip = entry(&*archive, "Files/gzip.bin");
        assert_eq!(read_all(&mut *archive, gzip), payload);
        assert_eq!(read_range(&mut *archive, gzip, 50, 12), &payload[50..62]);
    }
}

#[test]
fn version_9_frozen_index_is_refused_explicitly() {
    let entries = [TestEntry::store("Files/a.txt", b"a")];
    let bytes = build_legacy(9, false, "../../../", &entries, false, true);
    let (_dir, path) = write("frozen.pak", &bytes);
    assert_eq!(detect(&path).expect("format"), Format::UnrealPak);
    match open(&path, OpenOptions::default()) {
        Err(Error::Unsupported(message)) => assert!(message.contains("frozen")),
        _ => panic!("expected Unsupported for a frozen index"),
    }
}

#[test]
fn versions_10_and_11_read_encoded_and_non_encoded_entries() {
    let payload = b"modern unreal pak payload with repeating repeating words";
    for version in [10, 11] {
        let entries = [
            TestEntry::store("Content/root.txt", b"root file"),
            TestEntry::store("Content/Sub/nested.bin", b"nested bytes"),
            TestEntry::zlib("Content/Sub/compressed.bin", payload, 12),
            TestEntry::store("NonEncoded/file.dat", b"stored without encoding").non_encoded(),
            TestEntry::store("LongFields/file.dat", b"long field path").long_fields(),
        ];
        let bytes = build_modern(version, "../../../Game/", &entries);
        let (_dir, path) = write(&format!("v{version}.pak"), &bytes);
        assert_eq!(detect(&path).expect("format"), Format::UnrealPak);
        let mut archive = open(&path, OpenOptions::default()).expect("a modern pak");
        assert_eq!(
            names(&*archive),
            [
                "Game/Content/root.txt",
                "Game/Content/Sub/nested.bin",
                "Game/Content/Sub/compressed.bin",
                "Game/LongFields/file.dat",
                "Game/NonEncoded/file.dat",
            ]
        );
        let root = entry(&*archive, "Game/Content/root.txt");
        assert_eq!(read_all(&mut *archive, root), b"root file");
        let nested = entry(&*archive, "Game/Content/Sub/nested.bin");
        assert_eq!(read_all(&mut *archive, nested), b"nested bytes");
        let plain = entry(&*archive, "Game/NonEncoded/file.dat");
        assert_eq!(read_all(&mut *archive, plain), b"stored without encoding");
        let long = entry(&*archive, "Game/LongFields/file.dat");
        assert_eq!(read_all(&mut *archive, long), b"long field path");
        let compressed = entry(&*archive, "Game/Content/Sub/compressed.bin");
        assert_eq!(archive.entries()[compressed].method, Method::Deflate);
        assert_eq!(read_all(&mut *archive, compressed), payload);
        assert_eq!(
            read_range(&mut *archive, compressed, 20, 17),
            &payload[20..37]
        );
    }
}

#[test]
fn encrypted_index_requires_key_and_decrypts_members() {
    let payload = b"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ repeated repeated repeated";
    let secret_bytes = b"hidden payload crossing aes block boundaries";
    let entries = [
        TestEntry::store("plain.txt", b"plain"),
        TestEntry::encrypted("secret.bin", secret_bytes),
        TestEntry::zlib("packed.zlib", payload, 16).encrypt(),
        TestEntry::lz4("packed.lz4", payload, 16).encrypt(),
    ];
    let bytes = build_legacy(8, false, "../../../", &entries, true, false);
    let (_dir, path) = write("encrypted-index.pak", &bytes);
    assert_eq!(detect(&path).expect("format"), Format::UnrealPak);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);

    assert!(matches!(
        open_with(&path, None),
        Err(Error::PasswordRequired)
    ));
    assert!(matches!(
        open_with(&path, Some(WRONG_KEY_HEX)),
        Err(Error::WrongPassword)
    ));
    assert!(matches!(
        open_with(&path, Some("not a 32-byte key or 64-hex key")),
        Err(Error::WrongPassword)
    ));

    let mut archive = open_with(&path, Some(FIXTURE_KEY_HEX)).expect("encrypted index with key");
    assert_eq!(
        names(&*archive),
        [
            "plain.txt",
            "secret.bin",
            "packed.zlib",
            "packed.lz4"
        ]
    );
    let plain = entry(&*archive, "plain.txt");
    assert!(!archive.entries()[plain].encrypted);
    assert_eq!(read_all(&mut *archive, plain), b"plain");

    let secret = entry(&*archive, "secret.bin");
    assert!(archive.entries()[secret].encrypted);
    assert_eq!(read_all(&mut *archive, secret), secret_bytes);
    assert_eq!(read_range(&mut *archive, secret, 5, 20), &secret_bytes[5..25]);
    assert_eq!(read_range(&mut *archive, secret, 30, 100), &secret_bytes[30..]);

    let zlib = entry(&*archive, "packed.zlib");
    assert!(archive.entries()[zlib].encrypted);
    assert_eq!(read_all(&mut *archive, zlib), payload);
    assert_eq!(read_range(&mut *archive, zlib, 20, 33), &payload[20..53]);

    let lz4 = entry(&*archive, "packed.lz4");
    assert!(archive.entries()[lz4].encrypted);
    assert_eq!(read_all(&mut *archive, lz4), payload);
    assert_eq!(read_range(&mut *archive, lz4, 40, 31), &payload[40..71]);

    let raw_key = std::str::from_utf8(FIXTURE_KEY).expect("ASCII fixture key");
    let mut raw_archive = open_with(&path, Some(raw_key)).expect("raw 32-byte key");
    let raw_secret = entry(&*raw_archive, "secret.bin");
    assert_eq!(read_all(&mut *raw_archive, raw_secret), secret_bytes);
}

#[test]
fn encrypted_modern_index_decrypts_primary_and_directory() {
    let payload = b"modern encrypted pak payload with repeated repeated words";
    let entries = [
        TestEntry::store("Content/plain.txt", b"plain"),
        TestEntry::zlib("Content/secret.bin", payload, 16).encrypt(),
        TestEntry::lz4("Content/secret.lz4", payload, 16).encrypt(),
    ];
    let bytes = build_modern_with(11, "../../../Game/", &entries, true);
    let (_dir, path) = write("modern-encrypted.pak", &bytes);
    assert_eq!(detect(&path).expect("format"), Format::UnrealPak);
    assert!(matches!(
        open_with(&path, None),
        Err(Error::PasswordRequired)
    ));
    assert!(matches!(
        open_with(&path, Some(WRONG_KEY_HEX)),
        Err(Error::WrongPassword)
    ));

    let mut archive = open_with(&path, Some(FIXTURE_KEY_HEX)).expect("a modern encrypted pak");
    assert_eq!(
        names(&*archive),
        [
            "Game/Content/plain.txt",
            "Game/Content/secret.bin",
            "Game/Content/secret.lz4"
        ]
    );
    let plain = entry(&*archive, "Game/Content/plain.txt");
    assert_eq!(read_all(&mut *archive, plain), b"plain");
    let secret = entry(&*archive, "Game/Content/secret.bin");
    assert!(archive.entries()[secret].encrypted);
    assert_eq!(read_all(&mut *archive, secret), payload);
    assert_eq!(read_range(&mut *archive, secret, 10, 25), &payload[10..35]);
    let lz4 = entry(&*archive, "Game/Content/secret.lz4");
    assert_eq!(read_all(&mut *archive, lz4), payload);
}

#[test]
fn encrypted_members_without_encrypted_index_use_the_same_key() {
    let payload = b"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ repeated repeated repeated";
    let entries = [
        TestEntry::encrypted(
            "secret.txt",
            b"hidden payload crossing aes block boundaries",
        ),
        TestEntry::zlib("packed.zlib", payload, 16).encrypt(),
        TestEntry::lz4("packed.lz4", payload, 16).encrypt(),
    ];
    let bytes = build_pak(8, false, "../../../", &entries);
    let (_dir, path) = write("encrypted-members.pak", &bytes);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);

    let mut archive = open_with(&path, None).expect("listed encrypted members");
    let secret = entry(&*archive, "secret.txt");
    assert!(archive.entries()[secret].encrypted);
    let zlib = entry(&*archive, "packed.zlib");
    let lz4 = entry(&*archive, "packed.lz4");
    for index in [secret, zlib, lz4] {
        let mut out = Vec::new();
        assert!(matches!(
            archive.extract(index, &mut out),
            Err(Error::PasswordRequired)
        ));
        let mut out = Vec::new();
        assert!(matches!(
            archive.extract_range(index, 0, 4, &mut out),
            Err(Error::PasswordRequired)
        ));
    }

    let mut malformed_key = open_with(&path, Some("bad key")).expect("listed encrypted members");
    let mut out = Vec::new();
    assert!(matches!(
        malformed_key.extract(secret, &mut out),
        Err(Error::WrongPassword)
    ));

    let mut wrong = open_with(&path, Some(WRONG_KEY_HEX)).expect("listed encrypted members");
    let mut out = Vec::new();
    assert!(matches!(
        wrong.extract(zlib, &mut out),
        Err(Error::WrongPassword)
    ));
    let mut out = Vec::new();
    assert!(matches!(
        wrong.extract(lz4, &mut out),
        Err(Error::WrongPassword)
    ));

    let mut archive = open_with(&path, Some(FIXTURE_KEY_HEX)).expect("encrypted members with key");
    let secret = entry(&*archive, "secret.txt");
    assert_eq!(
        read_all(&mut *archive, secret),
        b"hidden payload crossing aes block boundaries"
    );
    assert_eq!(read_range(&mut *archive, secret, 3, 17), b"den payload cross");
    let zlib = entry(&*archive, "packed.zlib");
    assert_eq!(read_all(&mut *archive, zlib), payload);
    assert_eq!(read_range(&mut *archive, zlib, 15, 30), &payload[15..45]);
    let lz4 = entry(&*archive, "packed.lz4");
    assert_eq!(read_all(&mut *archive, lz4), payload);
    assert_eq!(read_range(&mut *archive, lz4, 50, 100), &payload[50..]);
}

#[test]
fn lz4_compressed_entries_decode_blocks_and_ranges() {
    let payload = b"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ repeated repeated repeated words words words";
    for (version, name) in [(8, "lz4-v8.pak"), (11, "lz4-v11.pak")] {
        let entries = [
            TestEntry::store("plain.txt", b"plain"),
            TestEntry::lz4("multi.lz4", payload, 24),
            TestEntry::lz4("single.lz4", payload, 0),
        ];
        let bytes = build_pak(version, false, "../../../", &entries);
        let (_dir, path) = write(name, &bytes);
        assert_eq!(detect(&path).expect("format"), Format::UnrealPak);
        let mut archive = open_with(&path, None).expect("an LZ4 pak");
        assert_eq!(names(&*archive), ["plain.txt", "multi.lz4", "single.lz4"]);

        let multi = entry(&*archive, "multi.lz4");
        assert_eq!(archive.entries()[multi].method, Method::Unknown(5));
        assert_eq!(archive.entries()[multi].size, payload.len() as u64);
        assert_eq!(read_all(&mut *archive, multi), payload);
        assert_eq!(read_range(&mut *archive, multi, 0, 10), &payload[0..10]);
        assert_eq!(read_range(&mut *archive, multi, 20, 50), &payload[20..70]);
        assert_eq!(
            read_range(&mut *archive, multi, (payload.len() - 5) as u64, 100),
            &payload[payload.len() - 5..]
        );

        let single = entry(&*archive, "single.lz4");
        assert_eq!(read_all(&mut *archive, single), payload);
        assert_eq!(read_range(&mut *archive, single, 40, 35), &payload[40..75]);
    }
}

#[test]
fn malformed_lz4_block_is_damaged_at_extract() {
    let payload = b"repeated repeated repeated repeated bytes for lz4 fixture";
    let bytes = build_pak(8, false, "../../../", &[TestEntry::lz4("broken.bin", payload, 0)]);
    let mut broken = bytes;
    // Version 8 header of a single compressed block: 24 + 4 + 20 + 4 + 16 + 5 bytes.
    let block_at = 73;
    broken[block_at] = 0xF0;
    broken[block_at + 1] = 0xFF;
    broken[block_at + 2] = 0xFF;
    let (_dir, path) = write("broken-lz4.pak", &broken);
    let mut archive = open_with(&path, None).expect("listed a malformed LZ4 member");
    let index = entry(&*archive, "broken.bin");
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(index, &mut out),
        Err(Error::Damaged(_))
    ));
}

#[test]
fn oodle_and_legacy_custom_codecs_are_unsupported() {
    let entries = [TestEntry::oodle("oodle.bin", b"oodle bytes")];
    let bytes = build_pak(8, false, "../../../", &entries);
    let (_dir, path) = write("oodle.pak", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("listed an Oodle member");
    let oodle = entry(&*archive, "oodle.bin");
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(oodle, &mut out),
        Err(Error::Unsupported(_))
    ));
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract_range(oodle, 0, 4, &mut out),
        Err(Error::Unsupported(_))
    ));

    let entries = [TestEntry::oodle("legacy-oodle.bin", b"custom codec")];
    let bytes = build_legacy(4, false, "../../../", &entries, false, false);
    let (_dir, path) = write("legacy-oodle.pak", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a legacy custom codec");
    let custom = entry(&*archive, "legacy-oodle.bin");
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(custom, &mut out),
        Err(Error::Unsupported(_))
    ));
}

#[test]
fn damaged_and_truncated_paks_are_rejected() {
    let entries = [TestEntry::store("file.txt", b"some payload bytes")];
    let bytes = build_pak(9, false, "../../../", &entries);

    // Truncating the footer loses the magic: open must report damage rather than read garbage.
    let (_dir, truncated_path) = write("truncated.pak", &bytes[..bytes.len() - 10]);
    assert!(matches!(
        open(&truncated_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A bad index checksum is damage.
    let mut bad_hash = bytes.clone();
    let footer_start = bad_hash.len() - 222;
    let hash_at = footer_start + 17 + 4 + 4 + 8 + 8;
    bad_hash[hash_at] ^= 0x55;
    let (_dir, bad_hash_path) = write("bad-hash.pak", &bad_hash);
    assert!(matches!(
        open(&bad_hash_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // An entry whose data lies past the end of the file is damage at open.
    let mut bad_offset = bytes.clone();
    let index_offset = u64::from_le_bytes(
        bad_offset[footer_start + 17 + 8..footer_start + 17 + 16]
            .try_into()
            .unwrap(),
    ) as usize;
    let mount_len = 4 + "../../../".len() + 1;
    let first_name_len = 4 + "file.txt".len() + 1;
    let first_entry_at = index_offset + mount_len + 4 + first_name_len;
    let huge = u64::MAX / 2;
    bad_offset[first_entry_at..first_entry_at + 8].copy_from_slice(&huge.to_le_bytes());
    let new_hash = sha1(&bad_offset[index_offset..footer_start]);
    bad_offset[hash_at..hash_at + 20].copy_from_slice(&new_hash);
    let (_dir, bad_offset_path) = write("bad-offset.pak", &bad_offset);
    assert!(matches!(
        open(&bad_offset_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A huge entry count or string length must not allocate or panic.
    let mut huge_count = bytes.clone();
    let count_at = index_offset + mount_len;
    huge_count[count_at..count_at + 4].copy_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
    let new_hash = sha1(&huge_count[index_offset..footer_start]);
    huge_count[hash_at..hash_at + 20].copy_from_slice(&new_hash);
    let (_dir, huge_count_path) = write("huge-count.pak", &huge_count);
    assert!(matches!(
        open(&huge_count_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut huge_string = bytes.clone();
    let first_name_len_at = index_offset + 4 + "../../../".len() + 1 + 4;
    huge_string[first_name_len_at..first_name_len_at + 4]
        .copy_from_slice(&0x7FFF_FFFFi32.to_le_bytes());
    let new_hash = sha1(&huge_string[index_offset..footer_start]);
    huge_string[hash_at..hash_at + 20].copy_from_slice(&new_hash);
    let (_dir, huge_string_path) = write("huge-string.pak", &huge_string);
    assert!(matches!(
        open(&huge_string_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));
}

#[test]
fn signature_ignores_files_that_only_look_like_paks() {
    let (_dir, random_path) = write("random.pak", b"not an unreal pak at all, just bytes");
    assert_eq!(signature(&random_path, &[]), None);
    // The extension fallback still names it a pak, but opening rejects it cleanly.
    assert_eq!(detect(&random_path).expect("format"), Format::UnrealPak);
    assert!(matches!(
        open(&random_path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut fake = vec![0u8; 128];
    fake[128 - 44..128 - 40].copy_from_slice(&MAGIC.to_le_bytes());
    fake[128 - 40..128 - 36].copy_from_slice(&1u32.to_le_bytes());
    let (_dir, fake_path) = write("fake.bin", &fake);
    assert_eq!(signature(&fake_path, &[]), None);
    assert_ne!(detect(&fake_path).expect("format"), Format::UnrealPak);

    // Wrong version and an out-of-bounds index in an otherwise shaped footer are rejected.
    let entries = [TestEntry::store("a.txt", b"a")];
    let valid = build_pak(1, false, "../../../", &entries);
    let mut wrong_version = valid.clone();
    let version_at = valid.len() - 44 + 4;
    wrong_version[version_at..version_at + 4].copy_from_slice(&99u32.to_le_bytes());
    let (_dir, wrong_path) = write("wrong.bin", &wrong_version);
    assert_eq!(signature(&wrong_path, &[]), None);

    let mut wrong_size = valid.clone();
    let size_at = valid.len() - 44 + 8 + 8;
    wrong_size[size_at..size_at + 8].copy_from_slice(&u64::MAX.to_le_bytes());
    let (_dir, size_path) = write("size.bin", &wrong_size);
    assert_eq!(signature(&size_path, &[]), None);
}
