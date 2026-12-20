//! Unreal Engine IoStore containers (`.utoc` + `.ucas`).
//!
//! A container is a pair of files: the `.utoc` table of contents carries the chunk table,
//! compression-block table, compression methods and the optional directory index, while the
//! sibling `.ucas` file is a plain byte stream holding the (optionally compressed) blocks.
//! TOC versions 1 through 9 are read: version 1 has no directory index; version 2 adds it,
//! version 3 adds partition fields, versions 4-5 add the perfect-hash arrays and versions 6-9
//! change later metadata sections that live after the directory index.
//!
//! Read-only support covers unencrypted containers with uncompressed, Zlib, Gzip and Zstd
//! compression blocks, including chunk-level range reads without loading a whole member.
//! Encrypted containers, newer TOC versions (10 and later), Oodle/custom compression and other
//! unknown methods are refused explicitly instead of handing back wrong bytes.

use std::collections::{BTreeMap, BTreeSet, HashSet};
use std::ffi::OsStr;
use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};

use flate2::read::{GzDecoder, ZlibDecoder};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The 16-byte magic at the start of every `.utoc` file.
const MAGIC: &[u8; 16] = b"-==--==--==--==-";
/// The fixed `FIoStoreTocHeader` width.
const HEADER_SIZE: usize = 144;
/// The newest TOC version this reader understands.
const MAX_VERSION: u8 = 9;
/// The fixed size of one packed `FIoStoreTocCompressedBlockEntry`.
const BLOCK_ENTRY_SIZE: u32 = 12;
/// Directory-index names are read whole, so this keeps a crafted string from asking for too much.
const MAX_STRING: usize = 1 << 20;
const MAX_ENTRIES: usize = 4_000_000;
const MAX_BLOCKS: usize = 4_000_000;
const MAX_METHOD_NAMES: usize = 4096;
const MAX_METHOD_TABLE: u64 = 1 << 20;
const MAX_DIRECTORY_INDEX: u64 = 256 << 20;
/// How much is copied at a time while extracting.
const COPY_CHUNK: usize = 64 * 1024;
/// Invalid index in the directory-index linked lists.
const INVALID_INDEX: u32 = u32::MAX;

const FLAG_ENCRYPTED: u8 = 1 << 1;
const FLAG_SIGNED: u8 = 1 << 2;
const FLAG_INDEXED: u8 = 1 << 3;

/// The format this path and head name, if any.
pub fn signature(path: &Path, head: &[u8]) -> Option<Format> {
    if head.len() >= MAGIC.len() && &head[..MAGIC.len()] == MAGIC {
        return Some(Format::IoStore);
    }
    if extension_lower(path) == "ucas" {
        let toc = find_toc_for_ucas(path)?;
        let mut file = File::open(toc).ok()?;
        let mut magic = [0u8; 16];
        file.read_exact(&mut magic).ok()?;
        if &magic == MAGIC {
            return Some(Format::IoStore);
        }
    }
    None
}

/// Whether the fixed TOC header marks the container encrypted, from the first 81 bytes alone.
pub fn probe_encryption(path: &Path, _options: OpenOptions) -> Result<bool> {
    let toc_path = if extension_lower(path) == "ucas" {
        find_toc_for_ucas(path).ok_or_else(|| {
            damaged(format!(
                "the Unreal IoStore TOC for {} is missing",
                path.display()
            ))
        })?
    } else {
        path.to_path_buf()
    };

    let mut file = File::open(&toc_path)?;
    let mut head = [0u8; 0x51];
    file.read_exact(&mut head)?;
    if &head[..MAGIC.len()] != MAGIC {
        return Err(damaged("this is not an Unreal IoStore TOC"));
    }

    Ok(head[0x50] & FLAG_ENCRYPTED != 0)
}

/// Opens a `.utoc` (or its paired `.ucas`) and builds the member index without decompressing
/// any chunk.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let toc_path = if extension_lower(path) == "ucas" {
        find_toc_for_ucas(path).ok_or_else(|| {
            damaged(format!(
                "the Unreal IoStore TOC for {} is missing",
                path.display()
            ))
        })?
    } else {
        path.to_path_buf()
    };

    let file = File::open(&toc_path)?;
    let length = file.metadata()?.len();
    let mut toc = TocFile {
        file,
        length,
        pos: 0,
    };
    let header_bytes = toc.read_vec(HEADER_SIZE)?;
    let header = parse_header(&header_bytes)?;

    let has_directory_index = header.version >= 2
        && header.flags & FLAG_INDEXED != 0
        && header.directory_index_size > 0;

    // Chunk IDs: not needed for path resolution, which goes through the directory index.
    let chunk_ids_size = (header.entry_count as u64)
        .checked_mul(12)
        .ok_or_else(|| damaged("the Unreal IoStore chunk ID table overflows"))?;
    toc.skip(chunk_ids_size)?;

    // Chunk offsets and lengths: two big-endian 40-bit integers each.
    let offsets_size = (header.entry_count as u64)
        .checked_mul(10)
        .ok_or_else(|| damaged("the Unreal IoStore chunk table overflows"))?;
    let offset_bytes = toc.read_vec(
        usize::try_from(offsets_size)
            .map_err(|_| damaged("the Unreal IoStore chunk table is too large"))?,
    )?;
    let mut chunks = Vec::with_capacity(header.entry_count);
    for record in offset_bytes.chunks_exact(10) {
        let offset = be40(&record[..5]);
        let length = be40(&record[5..10]);
        chunks.push((offset, length));
    }

    // Perfect-hash arrays.
    let seed_count = if header.version >= 4 {
        u64::from(header.perfect_hash_seeds_count)
    } else {
        0
    };
    let overflow_count = if header.version >= 5 {
        u64::from(header.chunks_without_hash_count)
    } else {
        0
    };
    let hash_bytes = seed_count
        .checked_mul(4)
        .and_then(|value| value.checked_add(overflow_count.checked_mul(4)?))
        .ok_or_else(|| damaged("the Unreal IoStore perfect-hash tables overflow"))?;
    toc.skip(hash_bytes)?;

    // Compression blocks.
    let blocks_size = (header.block_count as u64)
        .checked_mul(u64::from(BLOCK_ENTRY_SIZE))
        .ok_or_else(|| damaged("the Unreal IoStore compression block table overflows"))?;
    let block_bytes = toc.read_vec(
        usize::try_from(blocks_size)
            .map_err(|_| damaged("the Unreal IoStore compression block table is too large"))?,
    )?;
    let mut blocks = Vec::with_capacity(header.block_count);
    for record in block_bytes.chunks_exact(BLOCK_ENTRY_SIZE as usize) {
        let absolute = (record[0] as u64)
            | ((record[1] as u64) << 8)
            | ((record[2] as u64) << 16)
            | ((record[3] as u64) << 24)
            | ((record[4] as u64) << 32);
        let compressed_size =
            (record[5] as u32) | ((record[6] as u32) << 8) | ((record[7] as u32) << 16);
        let uncompressed_size =
            (record[8] as u32) | ((record[9] as u32) << 8) | ((record[10] as u32) << 16);
        let method_index = record[11];

        let partition = absolute / header.partition_size;
        if partition >= u64::from(header.partition_count) {
            return Err(damaged(
                "an Unreal IoStore compression block lies outside the container partitions",
            ));
        }
        blocks.push(Block {
            partition: partition as u32,
            offset: absolute % header.partition_size,
            compressed_size,
            uncompressed_size,
            method_index,
        });
    }

    // Compression method names: slot 0 is the implicit uncompressed method.
    let mut methods = Vec::with_capacity(header.method_count + 1);
    methods.push(Codec::Store);
    if header.method_count > 0 {
        let table_bytes = (header.method_count as u64)
            .checked_mul(header.method_name_length as u64)
            .ok_or_else(|| damaged("the Unreal IoStore compression method table overflows"))?;
        let table = toc.read_vec(
            usize::try_from(table_bytes)
                .map_err(|_| damaged("the Unreal IoStore compression method table is too large"))?,
        )?;
        for (index, slot) in table
            .chunks_exact(header.method_name_length)
            .enumerate()
        {
            let end = slot.iter().position(|&byte| byte == 0).unwrap_or(slot.len());
            let original = String::from_utf8_lossy(&slot[..end]);
            let trimmed = original.trim();
            let lower = trimmed.to_ascii_lowercase();
            let codec = match lower.as_str() {
                "" | "none" => Codec::Store,
                "zlib" => Codec::Zlib,
                "gzip" => Codec::Gzip,
                "zstd" => Codec::Zstd,
                _ => Codec::Unsupported(if trimmed.is_empty() {
                    format!("method {}", index + 1)
                } else {
                    trimmed.to_string()
                }),
            };
            methods.push(codec);
        }
    }

    for block in &blocks {
        if block.method_index as usize >= methods.len() {
            return Err(damaged(
                "an Unreal IoStore compression block method index is out of range",
            ));
        }
        if u64::from(block.uncompressed_size) > u64::from(header.block_size) {
            return Err(damaged(
                "an Unreal IoStore compression block is larger than the compression block size",
            ));
        }
        if matches!(methods[block.method_index as usize], Codec::Store)
            && block.compressed_size < block.uncompressed_size
        {
            return Err(damaged(
                "an uncompressed Unreal IoStore block is smaller than its data",
            ));
        }
    }

    if header.flags & FLAG_SIGNED != 0 {
        let size_bytes = toc.read_vec(4)?;
        let hash_size = i32::from_le_bytes([
            size_bytes[0],
            size_bytes[1],
            size_bytes[2],
            size_bytes[3],
        ]);
        if hash_size < 0 {
            return Err(damaged(
                "the Unreal IoStore signature section has a negative size",
            ));
        }
        let hash_size = hash_size as u64;
        let signatures = hash_size
            .checked_mul(2)
            .ok_or_else(|| damaged("the Unreal IoStore signature section overflows"))?;
        let block_signatures = (header.block_count as u64)
            .checked_mul(20)
            .ok_or_else(|| damaged("the Unreal IoStore block signatures overflow"))?;
        let skip = signatures
            .checked_add(block_signatures)
            .ok_or_else(|| damaged("the Unreal IoStore signature section overflows"))?;
        toc.skip(skip)?;
    }

    let directory_bytes = if has_directory_index {
        let size = usize::try_from(header.directory_index_size)
            .map_err(|_| damaged("the Unreal IoStore directory index is too large"))?;
        Some(toc.read_vec(size)?)
    } else {
        None
    };

    // Locate and open every referenced `.ucas` partition, including the base file.
    let mut needed = BTreeSet::new();
    needed.insert(0u32);
    for block in &blocks {
        needed.insert(block.partition);
    }
    let mut partitions = BTreeMap::new();
    for partition_index in needed {
        let path = locate_data_path(&toc_path, partition_index).ok_or_else(|| {
            let expected = expected_data_path(&toc_path, partition_index)
                .map(|path| path.display().to_string())
                .unwrap_or_else(|| format!("partition {partition_index}"));
            damaged(format!(
                "the Unreal IoStore data file {expected} is missing"
            ))
        })?;
        let file = File::open(&path).map_err(|error| match error.kind() {
            io::ErrorKind::NotFound => damaged(format!(
                "the Unreal IoStore data file {} is missing",
                path.display()
            )),
            _ => Error::Io(error),
        })?;
        let length = file.metadata()?.len();
        partitions.insert(partition_index, Partition { file, length });
    }

    for block in &blocks {
        let partition = partitions.get(&block.partition).ok_or_else(|| {
            damaged("an Unreal IoStore compression block refers to a missing partition")
        })?;
        let end = block
            .offset
            .checked_add(u64::from(block.compressed_size))
            .ok_or_else(|| damaged("an Unreal IoStore compression block range overflows"))?;
        if end > partition.length {
            return Err(damaged(
                "an Unreal IoStore compression block lies outside its .ucas file",
            ));
        }
    }

    let files = match directory_bytes {
        Some(bytes) => parse_directory_index(&bytes, chunks.len())?,
        None => chunks
            .iter()
            .enumerate()
            .filter(|(_, (_, length))| *length > 0)
            .map(|(index, _)| DirectoryFile {
                name: format!("Chunk_{index:08}"),
                chunk_index: index,
            })
            .collect(),
    };

    let mut entries = Vec::with_capacity(files.len());
    let mut members = Vec::with_capacity(files.len());
    let block_size = u64::from(header.block_size);
    for file in files {
        let (chunk_offset, chunk_length) = *chunks.get(file.chunk_index).ok_or_else(|| {
            damaged("an Unreal IoStore directory entry refers to a chunk that does not exist")
        })?;
        let mut compressed = 0u64;
        let mut method = Method::Store;
        if chunk_length > 0 {
            let end = chunk_offset.checked_add(chunk_length).ok_or_else(|| {
                damaged(format!("the chunk {} has a range that overflows", file.name))
            })?;
            let first_block = chunk_offset / block_size;
            let last_block = (end - 1) / block_size;
            if last_block >= blocks.len() as u64 {
                return Err(damaged(format!(
                    "the chunk {} refers to a compression block outside the table",
                    file.name
                )));
            }
            for block_index in first_block..=last_block {
                let block = blocks[block_index as usize];
                let block_start = block_index
                    .checked_mul(block_size)
                    .ok_or_else(|| damaged("an Unreal IoStore block offset overflows"))?;
                let block_end = block_start
                    .checked_add(u64::from(block.uncompressed_size))
                    .ok_or_else(|| damaged("an Unreal IoStore block offset overflows"))?;
                let required_start = chunk_offset.max(block_start);
                let required_end = end.min(
                    block_start
                        .checked_add(block_size)
                        .ok_or_else(|| damaged("an Unreal IoStore block offset overflows"))?,
                );
                if required_start >= block_end || required_end > block_end {
                    return Err(damaged(format!(
                        "the chunk {} exceeds its compression block",
                        file.name
                    )));
                }
                compressed = compressed
                    .checked_add(u64::from(block.compressed_size))
                    .ok_or_else(|| damaged("a chunk compressed size overflows"))?;
            }
            let first = blocks[first_block as usize];
            let codec = &methods[first.method_index as usize];
            method = match codec {
                Codec::Store => Method::Store,
                Codec::Zlib | Codec::Gzip => Method::Deflate,
                Codec::Zstd => Method::Zstd,
                Codec::Unsupported(_) => Method::Unknown(u16::from(first.method_index)),
            };
        }
        let index = entries.len();
        entries.push(Entry {
            index,
            name: file.name,
            is_directory: false,
            size: chunk_length,
            compressed,
            crc32: 0,
            method,
            encrypted: false,
            modified: None,
            attributes: 0,
        });
        members.push(Member {
            offset: chunk_offset,
            size: chunk_length,
        });
    }

    Ok(Box::new(IoStoreArchive {
        entries,
        members,
        blocks,
        methods,
        block_size: header.block_size,
        partitions,
    }))
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}

fn extension_lower(path: &Path) -> String {
    path.extension()
        .and_then(|extension| extension.to_str())
        .unwrap_or_default()
        .to_ascii_lowercase()
}

fn parent_dir(path: &Path) -> &Path {
    match path.parent() {
        Some(parent) if !parent.as_os_str().is_empty() => parent,
        _ => Path::new("."),
    }
}

fn find_sibling(directory: &Path, file_name: &OsStr) -> Option<PathBuf> {
    let exact = directory.join(file_name);
    if exact.is_file() {
        return Some(exact);
    }
    let target = file_name.to_string_lossy();
    for entry in std::fs::read_dir(directory).ok()?.flatten() {
        let name = entry.file_name();
        if name.to_string_lossy().eq_ignore_ascii_case(&target) && entry.path().is_file() {
            return Some(entry.path());
        }
    }
    None
}

fn find_toc_for_ucas(path: &Path) -> Option<PathBuf> {
    let stem = path.file_stem()?;
    let mut name = stem.to_os_string();
    name.push(".utoc");
    find_sibling(parent_dir(path), &name)
}

fn expected_data_path(toc_path: &Path, partition: u32) -> Option<PathBuf> {
    let stem = toc_path.file_stem()?;
    let mut name = stem.to_os_string();
    if partition > 0 {
        name.push(format!("_s{partition}"));
    }
    name.push(".ucas");
    Some(parent_dir(toc_path).join(name))
}

fn locate_data_path(toc_path: &Path, partition: u32) -> Option<PathBuf> {
    let expected = expected_data_path(toc_path, partition)?;
    let name = expected.file_name()?.to_os_string();
    find_sibling(parent_dir(toc_path), &name)
}

fn be40(bytes: &[u8]) -> u64 {
    ((bytes[0] as u64) << 32)
        | ((bytes[1] as u64) << 24)
        | ((bytes[2] as u64) << 16)
        | ((bytes[3] as u64) << 8)
        | bytes[4] as u64
}

struct Header {
    version: u8,
    entry_count: usize,
    block_count: usize,
    method_count: usize,
    method_name_length: usize,
    block_size: u32,
    directory_index_size: u64,
    partition_count: u32,
    partition_size: u64,
    flags: u8,
    perfect_hash_seeds_count: u32,
    chunks_without_hash_count: u32,
}

fn parse_header(bytes: &[u8]) -> Result<Header> {
    if bytes.len() < HEADER_SIZE || &bytes[..MAGIC.len()] != MAGIC {
        return Err(damaged("not an Unreal IoStore TOC file"));
    }
    let version = bytes[16];
    if version == 0 {
        return Err(damaged("the Unreal IoStore TOC version is invalid"));
    }
    if version > MAX_VERSION {
        return Err(Error::Unsupported(format!(
            "Unreal IoStore TOC version {version}"
        )));
    }
    let u32_at = |at: usize| {
        u32::from_le_bytes([bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]])
    };
    let u64_at = |at: usize| {
        u64::from_le_bytes([
            bytes[at],
            bytes[at + 1],
            bytes[at + 2],
            bytes[at + 3],
            bytes[at + 4],
            bytes[at + 5],
            bytes[at + 6],
            bytes[at + 7],
        ])
    };

    let header_size = u32_at(20);
    if header_size != HEADER_SIZE as u32 {
        return Err(damaged(
            "the Unreal IoStore TOC header size does not match the format",
        ));
    }
    let entry_count = u32_at(24) as usize;
    if entry_count > MAX_ENTRIES {
        return Err(damaged(
            "the Unreal IoStore TOC declares too many chunks",
        ));
    }
    let block_count = u32_at(28) as usize;
    if block_count > MAX_BLOCKS {
        return Err(damaged(
            "the Unreal IoStore TOC declares too many compression blocks",
        ));
    }
    if u32_at(32) != BLOCK_ENTRY_SIZE {
        return Err(damaged(
            "the Unreal IoStore TOC compression block entry size is unsupported",
        ));
    }
    let method_count = u32_at(36) as usize;
    if method_count > MAX_METHOD_NAMES {
        return Err(damaged(
            "the Unreal IoStore TOC declares too many compression methods",
        ));
    }
    let method_name_length = u32_at(0x28) as usize;
    if method_count > 0 && method_name_length == 0 {
        return Err(damaged(
            "the Unreal IoStore TOC compression method name length is zero",
        ));
    }
    let method_table = (method_count as u64)
        .checked_mul(method_name_length as u64)
        .ok_or_else(|| damaged("the Unreal IoStore compression method table overflows"))?;
    if method_table > MAX_METHOD_TABLE {
        return Err(damaged(
            "the Unreal IoStore compression method table is too large",
        ));
    }
    let block_size = u32_at(0x2C);
    if block_size == 0 {
        return Err(damaged(
            "the Unreal IoStore TOC compression block size is zero",
        ));
    }
    let directory_index_size = u64::from(u32_at(0x30));
    if directory_index_size > MAX_DIRECTORY_INDEX {
        return Err(damaged(
            "the Unreal IoStore directory index is too large",
        ));
    }
    let mut partition_count = u32_at(0x34);
    let mut partition_size = u64_at(0x58);
    let flags = bytes[0x50];
    if flags & FLAG_ENCRYPTED != 0 {
        return Err(Error::Unsupported(
            "encrypted Unreal IoStore container".to_string(),
        ));
    }
    let perfect_hash_seeds_count = u32_at(0x54);
    let chunks_without_hash_count = u32_at(0x60);
    if version < 3 {
        partition_count = 1;
        partition_size = u64::MAX;
    } else {
        if partition_size == 0 {
            return Err(damaged(
                "the Unreal IoStore TOC partition size is zero",
            ));
        }
        if partition_count == 0 {
            partition_count = 1;
        }
    }

    Ok(Header {
        version,
        entry_count,
        block_count,
        method_count,
        method_name_length,
        block_size,
        directory_index_size,
        partition_count,
        partition_size,
        flags,
        perfect_hash_seeds_count,
        chunks_without_hash_count,
    })
}

struct TocFile {
    file: File,
    length: u64,
    pos: u64,
}

impl TocFile {
    fn read_vec(&mut self, len: usize) -> Result<Vec<u8>> {
        let len = len as u64;
        let end = self
            .pos
            .checked_add(len)
            .ok_or_else(|| damaged("an Unreal IoStore TOC section range overflows"))?;
        if end > self.length {
            return Err(damaged("the Unreal IoStore TOC is truncated"));
        }
        let len = usize::try_from(len)
            .map_err(|_| damaged("an Unreal IoStore TOC section is too large"))?;
        let mut bytes = vec![0u8; len];
        if len > 0 {
            self.file.seek(SeekFrom::Start(self.pos))?;
            self.file.read_exact(&mut bytes).map_err(|error| match error.kind() {
                io::ErrorKind::UnexpectedEof => damaged("the Unreal IoStore TOC is truncated"),
                _ => Error::Io(error),
            })?;
        }
        self.pos = end;
        Ok(bytes)
    }

    fn skip(&mut self, count: u64) -> Result<()> {
        let end = self
            .pos
            .checked_add(count)
            .ok_or_else(|| damaged("an Unreal IoStore TOC section range overflows"))?;
        if end > self.length {
            return Err(damaged("the Unreal IoStore TOC is truncated"));
        }
        self.pos = end;
        Ok(())
    }
}

#[derive(Clone, Debug, PartialEq, Eq)]
enum Codec {
    Store,
    Zlib,
    Gzip,
    Zstd,
    Unsupported(String),
}

#[derive(Clone, Copy)]
struct Block {
    partition: u32,
    offset: u64,
    compressed_size: u32,
    uncompressed_size: u32,
    method_index: u8,
}

struct Partition {
    file: File,
    length: u64,
}

#[derive(Clone, Copy)]
struct Member {
    offset: u64,
    size: u64,
}

struct DirectoryFile {
    name: String,
    chunk_index: usize,
}

#[derive(Clone, Copy)]
struct DirEntry {
    name: u32,
    first_child: u32,
    next_sibling: u32,
    first_file: u32,
}

#[derive(Clone, Copy)]
struct FileEntry {
    name: u32,
    next_file: u32,
    user_data: u32,
}

struct ByteCursor<'a> {
    data: &'a [u8],
    pos: usize,
}

impl<'a> ByteCursor<'a> {
    fn new(data: &'a [u8]) -> Self {
        Self { data, pos: 0 }
    }

    fn take(&mut self, len: usize) -> Result<&'a [u8]> {
        let end = self
            .pos
            .checked_add(len)
            .ok_or_else(|| damaged("an Unreal IoStore directory index field overflows"))?;
        let slice = self.data.get(self.pos..end).ok_or_else(|| {
            damaged("the Unreal IoStore directory index ends before the data it describes")
        })?;
        self.pos = end;
        Ok(slice)
    }

    fn u32(&mut self) -> Result<u32> {
        let bytes = self.take(4)?;
        Ok(u32::from_le_bytes([
            bytes[0], bytes[1], bytes[2], bytes[3],
        ]))
    }

    fn i32(&mut self) -> Result<i32> {
        Ok(self.u32()? as i32)
    }

    fn fstring(&mut self) -> Result<String> {
        let length = self.i32()?;
        if length == 0 {
            return Ok(String::new());
        }
        if length == i32::MIN {
            return Err(damaged("an Unreal IoStore directory string has an invalid length"));
        }
        if length > 0 {
            let len = length as usize;
            if len > MAX_STRING {
                return Err(damaged("an Unreal IoStore directory string is too long"));
            }
            let bytes = self.take(len)?;
            if bytes.last() != Some(&0) {
                return Err(damaged(
                    "an Unreal IoStore directory string is not NUL terminated",
                ));
            }
            let end = bytes.iter().position(|&byte| byte == 0).unwrap_or(len);
            Ok(String::from_utf8_lossy(&bytes[..end]).into_owned())
        } else {
            let units = (-(length as i64)) as usize;
            if units > MAX_STRING / 2 {
                return Err(damaged("an Unreal IoStore directory string is too long"));
            }
            let bytes = self.take(
                units
                    .checked_mul(2)
                    .ok_or_else(|| damaged("an Unreal IoStore directory string overflows"))?,
            )?;
            let units: Vec<u16> = bytes
                .chunks_exact(2)
                .map(|pair| u16::from_le_bytes([pair[0], pair[1]]))
                .collect();
            if units.last() != Some(&0) {
                return Err(damaged(
                    "an Unreal IoStore directory string is not NUL terminated",
                ));
            }
            let end = units.iter().position(|&unit| unit == 0).unwrap_or(units.len());
            Ok(String::from_utf16_lossy(&units[..end]))
        }
    }
}

fn normalize_mount(raw: &str) -> String {
    let mut components = Vec::new();
    for component in raw.split(['/', '\\']) {
        match component {
            "" | "." => {}
            ".." => {
                components.pop();
            }
            other => components.push(other),
        }
    }
    components.join("/")
}

fn validate_leaf(name: &str) -> Result<()> {
    if name.is_empty()
        || name == "."
        || name == ".."
        || name.contains('/')
        || name.contains('\\')
        || name.contains('\0')
    {
        return Err(damaged(format!(
            "the Unreal IoStore directory index contains an invalid name {name:?}"
        )));
    }
    Ok(())
}

fn join_path(prefix: &str, leaf: &str) -> String {
    if prefix.is_empty() {
        leaf.to_string()
    } else {
        format!("{prefix}/{leaf}")
    }
}

fn unique_name(name: String, used: &mut HashSet<String>) -> String {
    if used.insert(name.clone()) {
        return name;
    }
    let mut number = 2u64;
    loop {
        let candidate = format!("{name} ({number})");
        if used.insert(candidate.clone()) {
            return candidate;
        }
        number += 1;
    }
}

fn parse_directory_index(data: &[u8], chunk_count: usize) -> Result<Vec<DirectoryFile>> {
    let mut cursor = ByteCursor::new(data);
    let mount = normalize_mount(&cursor.fstring()?);

    let dir_count = cursor.i32()?;
    if dir_count < 0 || dir_count as usize > MAX_ENTRIES {
        return Err(damaged(
            "the Unreal IoStore directory index declares an invalid directory count",
        ));
    }
    let dir_count = dir_count as usize;
    if dir_count == 0 {
        return Err(damaged(
            "the Unreal IoStore directory index has no root directory",
        ));
    }
    let dir_bytes = cursor.take(
        dir_count
            .checked_mul(16)
            .ok_or_else(|| damaged("the Unreal IoStore directory table overflows"))?,
    )?;
    let mut dirs = Vec::with_capacity(dir_count);
    for record in dir_bytes.chunks_exact(16) {
        dirs.push(DirEntry {
            name: u32::from_le_bytes([record[0], record[1], record[2], record[3]]),
            first_child: u32::from_le_bytes([record[4], record[5], record[6], record[7]]),
            next_sibling: u32::from_le_bytes([record[8], record[9], record[10], record[11]]),
            first_file: u32::from_le_bytes([record[12], record[13], record[14], record[15]]),
        });
    }

    let file_count = cursor.i32()?;
    if file_count < 0 || file_count as usize > MAX_ENTRIES {
        return Err(damaged(
            "the Unreal IoStore directory index declares an invalid file count",
        ));
    }
    let file_count = file_count as usize;
    let file_bytes = cursor.take(
        file_count
            .checked_mul(12)
            .ok_or_else(|| damaged("the Unreal IoStore file table overflows"))?,
    )?;
    let mut files = Vec::with_capacity(file_count);
    for record in file_bytes.chunks_exact(12) {
        files.push(FileEntry {
            name: u32::from_le_bytes([record[0], record[1], record[2], record[3]]),
            next_file: u32::from_le_bytes([record[4], record[5], record[6], record[7]]),
            user_data: u32::from_le_bytes([record[8], record[9], record[10], record[11]]),
        });
    }

    let string_count = cursor.i32()?;
    if string_count < 0 || string_count as usize > MAX_ENTRIES {
        return Err(damaged(
            "the Unreal IoStore directory index declares an invalid string count",
        ));
    }
    let mut strings = Vec::with_capacity(string_count as usize);
    for _ in 0..string_count {
        strings.push(cursor.fstring()?);
    }

    // Validate every index before walking any linked list.
    for dir in &dirs {
        if dir.name != INVALID_INDEX {
            let name = strings.get(dir.name as usize).ok_or_else(|| {
                damaged("an Unreal IoStore directory name index is out of range")
            })?;
            validate_leaf(name)?;
        }
        if dir.first_child != INVALID_INDEX && dir.first_child as usize >= dirs.len() {
            return Err(damaged(
                "an Unreal IoStore directory child index is out of range",
            ));
        }
        if dir.next_sibling != INVALID_INDEX && dir.next_sibling as usize >= dirs.len() {
            return Err(damaged(
                "an Unreal IoStore directory sibling index is out of range",
            ));
        }
        if dir.first_file != INVALID_INDEX && dir.first_file as usize >= files.len() {
            return Err(damaged(
                "an Unreal IoStore directory file index is out of range",
            ));
        }
    }
    for file in &files {
        if file.name == INVALID_INDEX {
            return Err(damaged("an Unreal IoStore file entry has no name"));
        }
        if strings.get(file.name as usize).is_none() {
            return Err(damaged(
                "an Unreal IoStore file name index is out of range",
            ));
        }
        if file.next_file != INVALID_INDEX && file.next_file as usize >= files.len() {
            return Err(damaged(
                "an Unreal IoStore file sibling index is out of range",
            ));
        }
        if file.user_data as usize >= chunk_count {
            return Err(damaged(
                "an Unreal IoStore file refers to a chunk that does not exist",
            ));
        }
    }
    for file in &files {
        validate_leaf(&strings[file.name as usize])?;
    }

    let mut used = HashSet::new();
    let mut result = Vec::new();
    let mut seen_dirs = vec![false; dirs.len()];
    let mut seen_files = vec![false; files.len()];
    seen_dirs[0] = true;
    let mut stack: Vec<(u32, String)> = vec![(0, mount)];

    while let Some((dir_index, parent_path)) = stack.pop() {
        let dir = dirs[dir_index as usize];
        let path = if dir.name != INVALID_INDEX {
            let leaf = &strings[dir.name as usize];
            join_path(&parent_path, leaf)
        } else {
            parent_path.clone()
        };

        let mut file_index = dir.first_file;
        while file_index != INVALID_INDEX {
            let index = file_index as usize;
            if seen_files[index] {
                return Err(damaged(
                    "the Unreal IoStore directory index contains a file cycle",
                ));
            }
            seen_files[index] = true;
            let file = files[index];
            let leaf = &strings[file.name as usize];
            let full = join_path(&path, leaf);
            result.push(DirectoryFile {
                name: unique_name(full, &mut used),
                chunk_index: file.user_data as usize,
            });
            file_index = file.next_file;
        }

        let mut child = dir.first_child;
        while child != INVALID_INDEX {
            let index = child as usize;
            if seen_dirs[index] {
                return Err(damaged(
                    "the Unreal IoStore directory index contains a directory cycle",
                ));
            }
            seen_dirs[index] = true;
            stack.push((child, path.clone()));
            child = dirs[index].next_sibling;
        }
    }

    Ok(result)
}

struct IoStoreArchive {
    entries: Vec<Entry>,
    members: Vec<Member>,
    blocks: Vec<Block>,
    methods: Vec<Codec>,
    block_size: u32,
    partitions: BTreeMap<u32, Partition>,
}

impl IoStoreArchive {
    fn read_member(
        &mut self,
        member: Member,
        offset: u64,
        want: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        if member.size == 0 || want == 0 || offset >= member.size {
            return Ok(());
        }
        let want = want.min(member.size - offset);
        let start = member
            .offset
            .checked_add(offset)
            .ok_or_else(|| damaged("an Unreal IoStore member offset overflows"))?;
        let end = start
            .checked_add(want)
            .ok_or_else(|| damaged("an Unreal IoStore member range overflows"))?;
        let block_size = u64::from(self.block_size);
        if block_size == 0 {
            return Err(damaged(
                "the Unreal IoStore compression block size is zero",
            ));
        }
        let first_block = start / block_size;
        let last_block = (end - 1) / block_size;
        let mut remaining = want;
        let mut target = start;

        for block_index in first_block..=last_block {
            let block_start = block_index
                .checked_mul(block_size)
                .ok_or_else(|| damaged("an Unreal IoStore block offset overflows"))?;
            let block = *self.blocks.get(block_index as usize).ok_or_else(|| {
                damaged("an Unreal IoStore chunk refers to a compression block outside the table")
            })?;
            let skip = if target > block_start {
                target - block_start
            } else {
                0
            };
            let available = u64::from(block.uncompressed_size)
                .checked_sub(skip)
                .ok_or_else(|| damaged("an Unreal IoStore chunk starts after its compression block"))?;
            if available == 0 {
                return Err(damaged(
                    "an Unreal IoStore chunk mapping has a gap in its compression blocks",
                ));
            }
            let take = remaining.min(available);
            let codec = self
                .methods
                .get(block.method_index as usize)
                .cloned()
                .ok_or_else(|| {
                    damaged("an Unreal IoStore compression block method index is out of range")
                })?;
            let partition = self.partitions.get_mut(&block.partition).ok_or_else(|| {
                damaged("an Unreal IoStore compression block refers to a missing partition")
            })?;
            let verify_end = skip == 0 && take == u64::from(block.uncompressed_size);
            decode_block(&mut partition.file, &block, &codec, skip, take, out, verify_end)?;
            remaining -= take;
            target = target
                .checked_add(take)
                .ok_or_else(|| damaged("an Unreal IoStore member offset overflows"))?;
            if remaining == 0 {
                break;
            }
        }
        if remaining != 0 {
            return Err(damaged(
                "an Unreal IoStore chunk's compression blocks ended before its data",
            ));
        }
        Ok(())
    }
}

impl Archive for IoStoreArchive {
    fn format(&self) -> Format {
        Format::IoStore
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = self
            .members
            .get(index)
            .copied()
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        self.read_member(member, 0, member.size, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = self
            .members
            .get(index)
            .copied()
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        if offset >= member.size || len == 0 {
            return Ok(());
        }
        let want = (member.size - offset).min(len as u64);
        self.read_member(member, offset, want, out)
    }
}

fn decode_block(
    file: &mut File,
    block: &Block,
    codec: &Codec,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
    verify_end: bool,
) -> Result<()> {
    if take == 0 {
        return Ok(());
    }
    match codec {
        Codec::Store => {
            let position = block
                .offset
                .checked_add(skip)
                .ok_or_else(|| damaged("an Unreal IoStore block offset overflows"))?;
            let end = position
                .checked_add(take)
                .ok_or_else(|| damaged("an Unreal IoStore block range overflows"))?;
            let block_end = block
                .offset
                .checked_add(u64::from(block.compressed_size))
                .ok_or_else(|| damaged("an Unreal IoStore block range overflows"))?;
            if end > block_end {
                return Err(damaged(
                    "an Unreal IoStore uncompressed block is smaller than its data",
                ));
            }
            file.seek(SeekFrom::Start(position))?;
            copy_exact(file, take, out)
        }
        Codec::Zlib | Codec::Gzip | Codec::Zstd => {
            file.seek(SeekFrom::Start(block.offset))?;
            let source = (&mut *file).take(u64::from(block.compressed_size));
            match codec {
                Codec::Zlib => pump(&mut ZlibDecoder::new(source), skip, take, out, verify_end),
                Codec::Gzip => pump(&mut GzDecoder::new(source), skip, take, out, verify_end),
                Codec::Zstd => {
                    let mut decoder = zstd::stream::read::Decoder::new(source)
                        .map_err(decode_error)?;
                    pump(&mut decoder, skip, take, out, verify_end)
                }
                _ => unreachable!(),
            }
        }
        Codec::Unsupported(name) => Err(Error::Unsupported(format!(
            "Unreal IoStore compression {name}"
        ))),
    }
}

fn copy_exact(file: &mut File, mut remaining: u64, out: &mut dyn Write) -> Result<()> {
    let mut buffer = vec![0u8; COPY_CHUNK];
    while remaining > 0 {
        let take = remaining.min(buffer.len() as u64) as usize;
        file.read_exact(&mut buffer[..take]).map_err(|error| match error.kind() {
            io::ErrorKind::UnexpectedEof => damaged("an Unreal IoStore data file is truncated"),
            _ => Error::Io(error),
        })?;
        out.write_all(&buffer[..take])?;
        remaining -= take as u64;
    }
    Ok(())
}

fn pump<R: Read>(
    reader: &mut R,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
    verify_end: bool,
) -> Result<()> {
    let mut buffer = vec![0u8; COPY_CHUNK];
    let mut skipped = 0u64;
    while skipped < skip {
        let want = (skip - skipped).min(buffer.len() as u64) as usize;
        let read = reader.read(&mut buffer[..want]).map_err(decode_error)?;
        if read == 0 {
            return Err(damaged(
                "an Unreal IoStore compressed block ended before its data",
            ));
        }
        skipped += read as u64;
    }

    let mut remaining = take;
    while remaining > 0 {
        let want = remaining.min(buffer.len() as u64) as usize;
        let read = reader.read(&mut buffer[..want]).map_err(decode_error)?;
        if read == 0 {
            return Err(damaged(
                "an Unreal IoStore compressed block ended before its data",
            ));
        }
        out.write_all(&buffer[..read])?;
        remaining -= read as u64;
    }

    if verify_end {
        let mut extra = [0u8; 1];
        match reader.read(&mut extra) {
            Ok(0) => {}
            Ok(_) => {
                return Err(damaged(
                    "an Unreal IoStore compressed block is larger than declared",
                ))
            }
            Err(error) => return Err(decode_error(error)),
        }
    }
    Ok(())
}

fn decode_error(error: io::Error) -> Error {
    match error.kind() {
        io::ErrorKind::UnexpectedEof | io::ErrorKind::InvalidData | io::ErrorKind::InvalidInput => {
            damaged(format!("Unreal IoStore decompression failed: {error}"))
        }
        _ => Error::Io(error),
    }
}
