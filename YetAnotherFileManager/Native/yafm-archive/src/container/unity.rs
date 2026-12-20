//! Unity AssetBundle containers: `UnityFS`, legacy `UnityArchive`, and the classic `UnityWeb`/`UnityRaw` bundles.
//!
//! A `UnityFS` bundle is a small big-endian header, a blocks-info table and a run of storage blocks.
//! The blocks-info table describes the storage blocks (their compressed and uncompressed sizes and
//! how each was compressed) and the bundle's nodes: the files the engine sees, each a byte range in
//! the concatenated uncompressed blocks. Either the blocks-info or the data may come first; when the
//! `blocksInfoAtEnd` flag is set it sits at the end of the file. Both the blocks-info and the blocks
//! themselves may be stored, LZMA-compressed or LZ4/LZ4HC-compressed. The blocks are independent, so
//! a range of a node only needs the blocks it overlaps, and decompressed blocks are cached in a
//! bounded LRU while they are reused.
//!
//! Legacy `UnityArchive` bundles use the same archive header and blocks-info layout. Early writers
//! omitted the format-version word entirely; that versionless header is read as version 6, while a
//! header carrying a version is parsed like `UnityFS`.
//!
//! Classic `UnityWeb` and `UnityRaw` bundles from before format version 6 use a different header
//! (a hash and CRC, streaming levels, and a single combined block holding the directory followed by
//! the file data). Version 6 of those signatures already uses the `UnityFS` layout with one extra
//! byte before the optional alignment. `UnityWeb` compresses its block with LZMA behind a 13-byte
//! properties-plus-size header; `UnityRaw` stores it as is.
//!
//! Unity China (`UnityCN`) protected bundles are also read when the caller supplies the 16-byte key
//! as `OpenOptions::password` (either 16 raw UTF-8 bytes or 32 hexadecimal digits), including
//! version-6 `UnityWeb`/`UnityRaw` bundles and bundles whose blocks-info sits at the end of the file.
//! The key is validated and transformed with single-block AES-128-ECB encryption;
//! the 70-byte key header sits immediately after the archive header fields (and the version-6
//! `UnityWeb`/`UnityRaw` extra byte), before any version-7 alignment padding. Only storage blocks
//! whose metadata flags carry `0x100` are obfuscated: the token, match-offset and length-extension
//! bytes of their compressed LZ4 stream are transformed, while literal runs, the blocks-info table
//! and the archive header remain plaintext. Encryption is recognized by the version-dependent
//! archive flag (`0x200` on pre-2020.3.34/2021.3.2/2022.1.1 builds, `0x1400` otherwise). A missing
//! key reports [`Error::PasswordRequired`], a key that fails the header signature check reports
//! [`Error::WrongPassword`], and a malformed key reports [`Error::Unsupported`]. Unknown flags,
//! LZHAM compression, streamed storage blocks and bundle versions outside the known layouts are
//! rejected with [`Error::Unsupported`] rather than guessed at. Standalone `.unitypackage` files are
//! gzip-compressed TAR archives, which the existing gzip/TAR reader already handles.

use std::collections::{HashSet, VecDeque};
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use aes::cipher::{BlockCipherEncrypt, KeyInit};
use lzma_rust2::LzmaReader;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const UNITYFS: &[u8] = b"UnityFS\0";
const UNITYWEB: &[u8] = b"UnityWeb\0";
const UNITYRAW: &[u8] = b"UnityRaw\0";
const UNITYARCHIVE: &[u8] = b"UnityArchive\0";

const COMPRESSION_MASK: u32 = 0x3F;
const BLOCKS_AND_DIRECTORY_INFO_COMBINED: u32 = 0x40;
const BLOCKS_INFO_AT_END: u32 = 0x80;
const OLD_WEB_PLUGIN_COMPATIBILITY: u32 = 0x100;
const BLOCK_INFO_NEED_PADDING_AT_START: u32 = 0x200;
const ENCRYPTION_FLAG_V1: u32 = 0x200;
const ENCRYPTION_FLAGS: u32 = 0x1400;
const KNOWN_FLAGS: u32 = COMPRESSION_MASK
    | BLOCKS_AND_DIRECTORY_INFO_COMBINED
    | BLOCKS_INFO_AT_END
    | OLD_WEB_PLUGIN_COMPATIBILITY
    | BLOCK_INFO_NEED_PADDING_AT_START;
const MODERN_KNOWN_FLAGS: u32 = KNOWN_FLAGS | ENCRYPTION_FLAGS;

const UNITYCN_SIGNATURE: &[u8; 16] = b"#$unity3dchina!@";
const UNITYCN_MANJUU_SIGNATURE: &[u8; 16] = b"#$manjuuunity*!@";
const UNITYCN_ENCRYPTED_BLOCK_FLAG: u16 = 0x100;

const MAX_HEADER_STRING: usize = 1024;
const MAX_PATH: usize = 64 << 10;
const MAX_BLOCKS: usize = 1_000_000;
const MAX_NODES: usize = 1_000_000;
const MAX_LEVELS: usize = 1_000_000;
const MAX_BLOCKS_INFO: u64 = 256 << 20;
const MAX_BLOCK_SIZE: u64 = 512 << 20;
const CACHE_MAX_BYTES: usize = 16 << 20;
const CACHE_MAX_BLOCKS: usize = 16;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    if head.starts_with(UNITYFS)
        || head.starts_with(UNITYWEB)
        || head.starts_with(UNITYRAW)
        || head.starts_with(UNITYARCHIVE)
    {
        Some(Format::UnityBundle)
    } else {
        None
    }
}

/// Whether the archive header carries a UnityCN encryption flag, or a storage block is marked
/// encrypted; the header flags are read before any key or block data is touched.
pub fn probe_encryption(path: &Path, options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < 8 {
        return Err(damaged(
            "the file is too short to hold a Unity bundle header",
        ));
    }

    let header_encrypted = {
        let mut source = Source {
            file: &mut file,
            length,
            pos: 0,
        };
        let signature = source.cstr(32)?;
        if signature == "UnityArchive" {
            None
        } else if signature != "UnityFS" && signature != "UnityWeb" && signature != "UnityRaw" {
            return Err(damaged(
                "the file does not start with a Unity bundle signature",
            ));
        } else {
            let version = source.u32()?;
            let unity_version = source.cstr(MAX_HEADER_STRING)?;
            let unity_revision = source.cstr(MAX_HEADER_STRING)?;
            let legacy_extra = (signature == "UnityWeb" || signature == "UnityRaw") && version == 6;
            let uses_fs = signature == "UnityFS" || legacy_extra;
            if uses_fs && (6..=9).contains(&version) {
                let _bundle_size = source.i64()?;
                let _compressed_info_size = source.u32()?;
                let _uncompressed_info_size = source.u32()?;
                let flags = source.u32()?;
                let old = bundle_version_is_old(&unity_revision)
                    .or_else(|| bundle_version_is_old(&unity_version))
                    .unwrap_or(false);
                Some(if old {
                    flags & ENCRYPTION_FLAG_V1 != 0
                } else {
                    flags & ENCRYPTION_FLAGS != 0
                })
            } else {
                None
            }
        }
    };

    if header_encrypted == Some(true) {
        return Ok(true);
    }

    let parsed = parse(&mut file, length, options.password.as_deref())?;
    Ok(parsed
        .entries
        .iter()
        .any(|entry| entry.encrypted)
        || parsed.blocks.iter().any(|block| block.encrypted))
}

pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let parsed = parse(&mut file, length, options.password.as_deref())?;

    let mut cache = BlockCache::new();
    if let Some(bytes) = parsed.preload {
        cache.put(0, bytes);
    }

    Ok(Box::new(UnityArchive {
        file,
        entries: parsed.entries,
        members: parsed.members,
        blocks: parsed.blocks,
        cache,
        unity_cn: parsed.unity_cn,
    }))
}

/// One node's range in the concatenated decompressed blocks.
#[derive(Clone, Copy)]
struct Member {
    offset: u64,
    size: u64,
}

#[derive(Clone, Copy)]
enum Compression {
    None,
    Lzma,
    Lz4,
}

impl Compression {
    fn from_code(code: u32) -> Result<Compression> {
        match code {
            0 => Ok(Compression::None),
            1 => Ok(Compression::Lzma),
            2 | 3 => Ok(Compression::Lz4),
            4 => Err(Error::Unsupported(
                "LZHAM-compressed Unity bundles are not supported".to_string(),
            )),
            other => Err(Error::Unsupported(format!(
                "Unity compression type {other} is not supported"
            ))),
        }
    }
}

/// One storage block's location in the file and in the logical decompressed stream.
#[derive(Clone, Copy)]
struct Block {
    file_offset: u64,
    compressed_size: u64,
    uncompressed_size: u64,
    compression: Compression,
    /// A classic `UnityWeb` block has a 13-byte LZMA header (properties plus size).
    legacy_lzma_header: bool,
    /// A UnityCN storage block carries metadata flag `0x100` and is decrypted before decompression.
    encrypted: bool,
    logical_start: u64,
    logical_end: u64,
}

struct Parsed {
    entries: Vec<Entry>,
    members: Vec<Member>,
    blocks: Vec<Block>,
    preload: Option<Vec<u8>>,
    unity_cn: Option<UnityCnDecryptor>,
}

struct UnityArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
    blocks: Vec<Block>,
    cache: BlockCache,
    unity_cn: Option<UnityCnDecryptor>,
}

impl Archive for UnityArchive {
    fn format(&self) -> Format {
        Format::UnityBundle
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        self.extract_span(member, 0, member.size, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        let len = u64::try_from(len).unwrap_or(u64::MAX);
        self.extract_span(member, offset, len, out)
    }
}

impl UnityArchive {
    /// Writes `len` bytes of `member` starting at `start`, reading only the blocks it overlaps.
    fn extract_span(
        &mut self,
        member: Member,
        start: u64,
        len: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        if start >= member.size || len == 0 {
            return Ok(());
        }
        let want = len.min(member.size - start);
        let mut at = member
            .offset
            .checked_add(start)
            .ok_or_else(|| damaged("a node range overflows"))?;
        let end = at
            .checked_add(want)
            .ok_or_else(|| damaged("a node range overflows"))?;

        while at < end {
            let after = self
                .blocks
                .partition_point(|block| block.logical_start <= at);
            let index = after
                .checked_sub(1)
                .ok_or_else(|| damaged("a bundle node points outside the storage blocks"))?;
            let block = self.blocks[index];
            if at >= block.logical_end {
                return Err(damaged("a bundle node points outside the storage blocks"));
            }

            let take = (block.logical_end - at).min(end - at);
            let within = at - block.logical_start;
            let data = self.block_bytes(index)?;
            let begin = usize::try_from(within)
                .map_err(|_| damaged("a storage block offset does not fit in memory"))?;
            let length = usize::try_from(take)
                .map_err(|_| damaged("a storage block slice does not fit in memory"))?;
            let stop = begin
                .checked_add(length)
                .ok_or_else(|| damaged("a storage block slice overflows"))?;
            let slice = data.get(begin..stop).ok_or_else(|| {
                damaged("a storage block did not expand to the size it declared")
            })?;
            out.write_all(slice)?;
            at += take;
        }
        Ok(())
    }

    /// Returns one decompressed block, decompressing and caching it when it is not cached.
    fn block_bytes(&mut self, index: usize) -> Result<&[u8]> {
        let cached = self
            .cache
            .entries
            .iter()
            .position(|(cached, _)| *cached == index);
        if let Some(position) = cached {
            if let Some(entry) = self.cache.entries.remove(position) {
                self.cache.entries.push_back(entry);
            }
        } else {
            let block = *self
                .blocks
                .get(index)
                .ok_or_else(|| damaged(format!("there is no storage block {index}")))?;
            let data = read_block(&mut self.file, &block, index, self.unity_cn.as_ref())?;
            self.cache.put(index, data);
        }

        let position = self
            .cache
            .entries
            .iter()
            .position(|(cached, _)| *cached == index)
            .ok_or_else(|| damaged("the storage block cache is empty"))?;
        self.cache
            .entries
            .get(position)
            .map(|(_, data)| data.as_slice())
            .ok_or_else(|| damaged("the storage block cache is empty"))
    }
}

struct BlockCache {
    entries: VecDeque<(usize, Vec<u8>)>,
    bytes: usize,
}

impl BlockCache {
    fn new() -> BlockCache {
        BlockCache {
            entries: VecDeque::new(),
            bytes: 0,
        }
    }

    /// Adds a block, keeping the most recently used ones within both a count and a byte bound.
    fn put(&mut self, index: usize, data: Vec<u8>) {
        if let Some(position) = self
            .entries
            .iter()
            .position(|(cached, _)| *cached == index)
        {
            if let Some((_, old)) = self.entries.remove(position) {
                self.bytes = self.bytes.saturating_sub(old.len());
            }
        }
        while !self.entries.is_empty()
            && (self.entries.len() >= CACHE_MAX_BLOCKS
                || self.bytes.saturating_add(data.len()) > CACHE_MAX_BYTES)
        {
            if let Some((_, old)) = self.entries.pop_front() {
                self.bytes = self.bytes.saturating_sub(old.len());
            }
        }
        self.bytes = self.bytes.saturating_add(data.len());
        self.entries.push_back((index, data));
    }
}

/// Reads the header far enough to know which Unity bundle layout the file uses.
fn parse(file: &mut File, length: u64, password: Option<&str>) -> Result<Parsed> {
    if length < 8 {
        return Err(damaged("the file is too short to hold a Unity bundle header"));
    }
    let mut source = Source {
        file,
        length,
        pos: 0,
    };

    let signature = source.cstr(32)?;
    if signature == "UnityArchive" {
        return parse_unity_archive(&mut source, password);
    }
    if signature != "UnityFS" && signature != "UnityWeb" && signature != "UnityRaw" {
        return Err(damaged(
            "the file does not start with a Unity bundle signature",
        ));
    }

    let version = source.u32()?;
    let unity_version = source.cstr(MAX_HEADER_STRING)?;
    let unity_revision = source.cstr(MAX_HEADER_STRING)?;

    match signature.as_str() {
        "UnityFS" => parse_fs(
            &mut source,
            version,
            &unity_version,
            &unity_revision,
            false,
            password,
        ),
        "UnityWeb" | "UnityRaw" => {
            if version == 6 {
                parse_fs(
                    &mut source,
                    version,
                    &unity_version,
                    &unity_revision,
                    true,
                    password,
                )
            } else if (1..=5).contains(&version) {
                parse_classic(&mut source, version, &signature)
            } else {
                Err(Error::Unsupported(format!(
                    "a {signature} bundle header version {version} is not supported"
                )))
            }
        }
        _ => Err(damaged("the file does not start with a Unity bundle signature")),
    }
}

/// Parses a legacy `UnityArchive` bundle, whose body shares the `UnityFS` archive layout. A version
/// word follows the signature in newer writers; older writers omitted it and start directly with
/// the two version strings, which is read as an implicit version 6.
fn parse_unity_archive(source: &mut Source, password: Option<&str>) -> Result<Parsed> {
    let start = source.pos;
    let first = source.u32()?;
    if first <= 0xFFFF {
        let unity_version = source.cstr(MAX_HEADER_STRING)?;
        let unity_revision = source.cstr(MAX_HEADER_STRING)?;
        return parse_fs(
            source,
            first,
            &unity_version,
            &unity_revision,
            false,
            password,
        );
    }

    source.pos = start;
    let unity_version = source.cstr(MAX_HEADER_STRING)?;
    let unity_revision = source.cstr(MAX_HEADER_STRING)?;
    parse_fs(source, 6, &unity_version, &unity_revision, false, password)
}

/// Parses the `UnityFS` layout, also used by version-6 `UnityWeb`/`UnityRaw` bundles.
fn parse_fs(
    source: &mut Source,
    version: u32,
    unity_version: &str,
    unity_revision: &str,
    legacy_extra_byte: bool,
    password: Option<&str>,
) -> Result<Parsed> {
    if !(6..=9).contains(&version) {
        return Err(Error::Unsupported(format!(
            "a UnityFS header version {version} is not supported"
        )));
    }

    let bundle_size = source.i64()?;
    if bundle_size < 0 {
        return Err(damaged("the bundle declares a negative size"));
    }
    if (bundle_size as u64) > source.length {
        return Err(damaged("the bundle claims more bytes than the file holds"));
    }
    let compressed_info_size = u64::from(source.u32()?);
    let uncompressed_info_size = u64::from(source.u32()?);
    let flags = source.u32()?;
    if legacy_extra_byte {
        source.skip(1)?;
    }

    let old_flags = bundle_version_is_old(unity_revision)
        .or_else(|| bundle_version_is_old(unity_version))
        .unwrap_or(false);
    // Older Unity versions used 0x200 both for UnityCN encryption and, after the alignment fix,
    // for BlockInfoNeedPaddingAtStart. Newer versions moved UnityCN to 0x400/0x1000.
    let unity_cn = if old_flags {
        flags & ENCRYPTION_FLAG_V1 != 0
    } else {
        flags & ENCRYPTION_FLAGS != 0
    };
    let known_flags = if old_flags {
        KNOWN_FLAGS
    } else {
        MODERN_KNOWN_FLAGS
    };
    let unknown = flags & !known_flags;
    if unknown != 0 {
        return Err(Error::Unsupported(format!(
            "Unity bundle header flags {unknown:#x} are not supported"
        )));
    }
    let info_compression = Compression::from_code(flags & COMPRESSION_MASK)?;
    let padding_at_start = !old_flags && flags & BLOCK_INFO_NEED_PADDING_AT_START != 0;

    let mut unity_cn_decryptor = None;
    if unity_cn {
        let key = parse_unity_cn_key(password)?;
        let header = read_unity_cn_header(source)?;
        unity_cn_decryptor = Some(UnityCnDecryptor::from_header(&header, &key)?);
    }

    if version >= 7 {
        source.align(16)?;
    }
    let header_end = source.pos;

    if compressed_info_size > MAX_BLOCKS_INFO || uncompressed_info_size > MAX_BLOCKS_INFO {
        return Err(Error::Unsupported(format!(
            "a {uncompressed_info_size}-byte Unity blocks-info table is larger than this reader supports"
        )));
    }

    let info_at_end = flags & BLOCKS_INFO_AT_END != 0;
    let info_pos = if info_at_end {
        let pos = source
            .length
            .checked_sub(compressed_info_size)
            .ok_or_else(|| damaged("the blocks-info table is longer than the file"))?;
        if pos < header_end {
            return Err(damaged("the blocks-info table overlaps the header"));
        }
        pos
    } else {
        header_end
    };
    let info_end = info_pos
        .checked_add(compressed_info_size)
        .ok_or_else(|| damaged("the blocks-info table overflows"))?;
    if info_end > source.length {
        return Err(damaged("the blocks-info table runs past the end of the file"));
    }

    let compressed_info = source.read_at(info_pos, compressed_info_size, MAX_BLOCKS_INFO)?;
    let info = decompress(
        &compressed_info,
        info_compression,
        uncompressed_info_size,
        false,
        "blocks-info table",
    )?;

    let mut data_pos = if info_at_end { header_end } else { info_end };
    if padding_at_start {
        data_pos = align_up(data_pos, 16)?;
    }
    if data_pos > source.length {
        return Err(damaged("the bundle's data starts past the end of the file"));
    }
    let data_limit = if info_at_end { info_pos } else { source.length };
    if data_pos > data_limit {
        return Err(damaged("the bundle's data starts past its storage area"));
    }

    let unity_cn_blocks = unity_cn_decryptor.is_some();
    let (block_metas, raw_nodes) = parse_blocks_info(&info, version, unity_cn_blocks)?;
    let mut total = 0u64;
    for block in &block_metas {
        total = total
            .checked_add(block.uncompressed)
            .ok_or_else(|| damaged("the storage blocks' sizes overflow"))?;
    }
    let (entries, members) = build_entries(raw_nodes, total)?;
    let blocks = build_blocks(block_metas, data_pos, data_limit)?;

    Ok(Parsed {
        entries,
        members,
        blocks,
        preload: None,
        unity_cn: unity_cn_decryptor,
    })
}

struct BlockMeta {
    uncompressed: u64,
    compressed: u64,
    compression: Compression,
    encrypted: bool,
    offset: Option<u64>,
}

struct RawNode {
    offset: u64,
    size: u64,
    flags: u32,
    path: String,
}

fn parse_blocks_info(
    info: &[u8],
    version: u32,
    allow_encrypted_blocks: bool,
) -> Result<(Vec<BlockMeta>, Vec<RawNode>)> {
    let mut reader = Bytes::new(info);
    reader.take(16)?; // uncompressed data hash

    let block_count = reader.i32()?;
    if block_count < 0 {
        return Err(damaged("the blocks-info table has a negative block count"));
    }
    let block_count = block_count as usize;
    if block_count > MAX_BLOCKS {
        return Err(damaged("the blocks-info table counts implausibly many blocks"));
    }
    let block_entry_size = if version >= 9 { 18usize } else { 10usize };
    if block_count
        .checked_mul(block_entry_size)
        .is_none_or(|need| need > reader.remaining())
    {
        return Err(damaged("the blocks-info table ends inside its block list"));
    }

    let mut blocks = Vec::with_capacity(block_count);
    for _ in 0..block_count {
        let uncompressed = u64::from(reader.u32()?);
        let compressed = u64::from(reader.u32()?);
        let flags = reader.u16()?;
        let offset = if version >= 9 {
            Some(reader.u64()?)
        } else {
            None
        };

        let encrypted = flags & UNITYCN_ENCRYPTED_BLOCK_FLAG != 0;
        if encrypted && !allow_encrypted_blocks {
            return Err(Error::Unsupported(format!(
                "Unity storage block flags {flags:#x} are not supported"
            )));
        }
        let allowed = (COMPRESSION_MASK as u16)
            | if encrypted {
                UNITYCN_ENCRYPTED_BLOCK_FLAG
            } else {
                0
            };
        if flags & !allowed != 0 {
            return Err(Error::Unsupported(format!(
                "Unity storage block flags {flags:#x} are not supported"
            )));
        }
        let compression = Compression::from_code(u32::from(flags) & COMPRESSION_MASK)?;
        if uncompressed > MAX_BLOCK_SIZE || compressed > MAX_BLOCK_SIZE {
            return Err(Error::Unsupported(format!(
                "a Unity storage block of {uncompressed} bytes is larger than this reader supports"
            )));
        }
        if compressed == 0 && uncompressed != 0 {
            return Err(damaged(
                "an empty storage block declares uncompressed data",
            ));
        }
        if matches!(compression, Compression::None) && compressed != uncompressed {
            return Err(damaged(
                "an uncompressed storage block's sizes do not agree",
            ));
        }
        blocks.push(BlockMeta {
            uncompressed,
            compressed,
            compression,
            encrypted,
            offset,
        });
    }

    let node_count = reader.i32()?;
    if node_count < 0 {
        return Err(damaged("the blocks-info table has a negative node count"));
    }
    let node_count = node_count as usize;
    if node_count > MAX_NODES {
        return Err(damaged("the blocks-info table names implausibly many nodes"));
    }
    // Offset (8), size (8), flags (4) and at least the name's terminating NUL.
    if node_count
        .checked_mul(21)
        .is_none_or(|need| need > reader.remaining())
    {
        return Err(damaged("the blocks-info table ends inside its node list"));
    }

    let mut nodes = Vec::with_capacity(node_count);
    for _ in 0..node_count {
        let offset = reader.i64()?;
        let size = reader.i64()?;
        let flags = reader.u32()?;
        let path = reader.cstr(MAX_PATH)?;
        if offset < 0 || size < 0 {
            return Err(damaged("a bundle node has a negative offset or size"));
        }
        nodes.push(RawNode {
            offset: offset as u64,
            size: size as u64,
            flags,
            path: String::from_utf8_lossy(path).into_owned(),
        });
    }

    Ok((blocks, nodes))
}

fn build_blocks(metas: Vec<BlockMeta>, data_start: u64, data_limit: u64) -> Result<Vec<Block>> {
    let mut blocks = Vec::with_capacity(metas.len());
    let mut sequential = data_start;
    let mut logical = 0u64;
    for meta in metas {
        let file_offset = match meta.offset {
            Some(relative) => data_start
                .checked_add(relative)
                .ok_or_else(|| damaged("a storage block's offset overflows"))?,
            None => sequential,
        };
        let end = file_offset
            .checked_add(meta.compressed)
            .ok_or_else(|| damaged("a storage block's size overflows"))?;
        if file_offset < data_start || end > data_limit {
            return Err(damaged(
                "a storage block lies outside the bundle's data area",
            ));
        }
        let logical_end = logical
            .checked_add(meta.uncompressed)
            .ok_or_else(|| damaged("a storage block's logical range overflows"))?;
        blocks.push(Block {
            file_offset,
            compressed_size: meta.compressed,
            uncompressed_size: meta.uncompressed,
            compression: meta.compression,
            legacy_lzma_header: false,
            encrypted: meta.encrypted,
            logical_start: logical,
            logical_end,
        });
        logical = logical_end;
        sequential = sequential
            .checked_add(meta.compressed)
            .ok_or_else(|| damaged("the storage blocks' compressed sizes overflow"))?;
    }
    Ok(blocks)
}

fn build_entries(nodes: Vec<RawNode>, total: u64) -> Result<(Vec<Entry>, Vec<Member>)> {
    let mut entries = Vec::with_capacity(nodes.len());
    let mut members = Vec::with_capacity(nodes.len());
    let mut used = HashSet::new();
    for node in nodes {
        let end = node
            .offset
            .checked_add(node.size)
            .ok_or_else(|| damaged("a bundle node's range overflows"))?;
        if end > total {
            return Err(damaged(
                "a bundle node lies outside the bundle's decompressed data",
            ));
        }
        let Some(name) = normalize_path(&node.path) else {
            continue;
        };
        let name = unique_name(name, &mut used);
        entries.push(Entry {
            index: entries.len(),
            name,
            is_directory: false,
            size: node.size,
            compressed: node.size,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified: None,
            attributes: node.flags,
        });
        members.push(Member {
            offset: node.offset,
            size: node.size,
        });
    }
    Ok((entries, members))
}

/// Parses a classic `UnityWeb`/`UnityRaw` bundle from before header version 6.
fn parse_classic(source: &mut Source, version: u32, signature: &str) -> Result<Parsed> {
    if version >= 4 {
        source.skip(16)?; // hash
        let _crc = source.u32()?;
    }
    let _minimum_streamed = source.u32()?;
    let header_size = u64::from(source.u32()?);
    let _levels_before_streaming = source.u32()?;
    let level_count = source.i32()?;
    if level_count <= 0 || level_count as usize > MAX_LEVELS {
        return Err(damaged("a classic Unity bundle has an implausible level count"));
    }
    let mut compressed_size = 0u64;
    let mut uncompressed_size = 0u64;
    for _ in 0..level_count {
        compressed_size = u64::from(source.u32()?);
        uncompressed_size = u64::from(source.u32()?);
    }
    if version >= 2 {
        let _complete_file_size = source.u32()?;
    }
    if version >= 3 {
        let _file_info_header_size = source.u32()?;
    }

    let header_end = source.pos;
    if header_size < header_end || header_size > source.length {
        return Err(damaged("a classic Unity bundle's header size is invalid"));
    }
    let data_end = header_size
        .checked_add(compressed_size)
        .ok_or_else(|| damaged("a classic Unity bundle's data overflows"))?;
    if data_end > source.length {
        return Err(damaged(
            "a classic Unity bundle's data runs past the end of the file",
        ));
    }
    if compressed_size > MAX_BLOCK_SIZE || uncompressed_size > MAX_BLOCK_SIZE {
        return Err(Error::Unsupported(
            "a classic Unity bundle's data block is larger than this reader supports".to_string(),
        ));
    }

    let is_web = signature == "UnityWeb";
    let compression = if is_web {
        Compression::Lzma
    } else {
        Compression::None
    };
    let compressed = source.read_at(header_size, compressed_size, MAX_BLOCK_SIZE)?;
    let content = match compression {
        Compression::None => compressed,
        Compression::Lzma => lzma_decompress(&compressed, uncompressed_size, true)?,
        Compression::Lz4 => compressed,
    };
    let content_len = u64::try_from(content.len())
        .map_err(|_| damaged("a classic Unity bundle's data is too large"))?;

    let mut reader = Bytes::new(&content);
    let node_count = reader.i32()?;
    if node_count < 0 {
        return Err(damaged("the classic Unity directory has a negative node count"));
    }
    let node_count = node_count as usize;
    if node_count > MAX_NODES {
        return Err(damaged(
            "the classic Unity directory names implausibly many nodes",
        ));
    }
    if node_count
        .checked_mul(9)
        .is_none_or(|need| need > reader.remaining())
    {
        return Err(damaged(
            "the classic Unity directory ends inside its node list",
        ));
    }
    let mut nodes = Vec::with_capacity(node_count);
    for _ in 0..node_count {
        let path = reader.cstr(MAX_PATH)?;
        let offset = u64::from(reader.u32()?);
        let size = u64::from(reader.u32()?);
        nodes.push(RawNode {
            offset,
            size,
            flags: 0,
            path: String::from_utf8_lossy(path).into_owned(),
        });
    }

    let (entries, members) = build_entries(nodes, content_len)?;
    let blocks = vec![Block {
        file_offset: header_size,
        compressed_size,
        uncompressed_size: content_len,
        compression,
        legacy_lzma_header: is_web,
        encrypted: false,
        logical_start: 0,
        logical_end: content_len,
    }];
    Ok(Parsed {
        entries,
        members,
        blocks,
        preload: Some(content),
        unity_cn: None,
    })
}

fn read_block(
    file: &mut File,
    block: &Block,
    index: usize,
    unity_cn: Option<&UnityCnDecryptor>,
) -> Result<Vec<u8>> {
    let compressed_len = usize::try_from(block.compressed_size)
        .map_err(|_| damaged("a storage block is too large for this machine"))?;
    if compressed_len == 0 && block.uncompressed_size != 0 {
        return Err(damaged("an empty storage block declares uncompressed data"));
    }
    let mut compressed = Vec::new();
    compressed
        .try_reserve_exact(compressed_len)
        .map_err(|_| damaged("a storage block is too large to hold in memory"))?;
    compressed.resize(compressed_len, 0);
    if compressed_len > 0 {
        read_exact_at(file, block.file_offset, &mut compressed)?;
    }
    if block.encrypted {
        let decryptor = unity_cn.ok_or_else(|| {
            Error::Unsupported(
                "a UnityCN-encrypted storage block needs a UnityCN key".to_string(),
            )
        })?;
        decryptor.decrypt_block(&mut compressed, index)?;
    }

    match block.compression {
        Compression::None => {
            let expected = usize::try_from(block.uncompressed_size)
                .map_err(|_| damaged("a storage block is too large for this machine"))?;
            if compressed.len() != expected {
                return Err(damaged(
                    "an uncompressed storage block's sizes do not agree",
                ));
            }
            Ok(compressed)
        }
        Compression::Lz4 => {
            let expected = usize::try_from(block.uncompressed_size)
                .map_err(|_| damaged("a storage block is too large for this machine"))?;
            lz4_decompress(&compressed, expected)
        }
        Compression::Lzma => {
            lzma_decompress(&compressed, block.uncompressed_size, block.legacy_lzma_header)
        }
    }
}

fn decompress(
    data: &[u8],
    compression: Compression,
    expected: u64,
    legacy_lzma_header: bool,
    what: &str,
) -> Result<Vec<u8>> {
    let expected_len = usize::try_from(expected)
        .map_err(|_| Error::Unsupported(format!("a {expected}-byte {what} is too large")))?;
    match compression {
        Compression::None => {
            if data.len() != expected_len {
                return Err(Error::Damaged(format!(
                    "the {what} is {} bytes but declares {expected} uncompressed bytes",
                    data.len()
                )));
            }
            Ok(data.to_vec())
        }
        Compression::Lz4 => lz4_decompress(data, expected_len),
        Compression::Lzma => lzma_decompress(data, expected, legacy_lzma_header),
    }
}

/// Raw LZ4 block decompression (the format encoded by `LZ4_compress` and `LZ4_compress_HC`).
fn lz4_decompress(input: &[u8], expected: usize) -> Result<Vec<u8>> {
    let mut out = Vec::new();
    out.try_reserve_exact(expected)
        .map_err(|_| damaged("an LZ4 block is too large to hold in memory"))?;
    if input.is_empty() {
        return if expected == 0 {
            Ok(out)
        } else {
            Err(damaged("an LZ4 block is empty but declares output"))
        };
    }

    let mut at = 0usize;
    loop {
        if at >= input.len() {
            return Err(damaged("an LZ4 block ends in the middle of a sequence"));
        }
        let token = input[at];
        at += 1;

        let mut literal_len = usize::from(token >> 4);
        if literal_len == 15 {
            loop {
                let extra = *input
                    .get(at)
                    .ok_or_else(|| damaged("an LZ4 literal length is cut short"))?;
                at += 1;
                literal_len = literal_len
                    .checked_add(usize::from(extra))
                    .ok_or_else(|| damaged("an LZ4 literal length overflows"))?;
                if extra != 255 {
                    break;
                }
            }
        }
        let available = input.len() - at;
        if literal_len > available {
            return Err(damaged("an LZ4 literal run is cut short"));
        }
        if out
            .len()
            .checked_add(literal_len)
            .is_none_or(|len| len > expected)
        {
            return Err(damaged("an LZ4 block expands past its declared size"));
        }
        out.extend_from_slice(&input[at..at + literal_len]);
        at += literal_len;

        if at == input.len() {
            break;
        }

        if input.len() - at < 2 {
            return Err(damaged("an LZ4 match has no offset"));
        }
        let offset = usize::from(u16::from_le_bytes([input[at], input[at + 1]]));
        at += 2;
        if offset == 0 || offset > out.len() {
            return Err(damaged("an LZ4 match points before the output"));
        }

        let nibble = token & 0x0F;
        let mut match_len = usize::from(nibble)
            .checked_add(4)
            .ok_or_else(|| damaged("an LZ4 match length overflows"))?;
        if nibble == 15 {
            loop {
                let extra = *input
                    .get(at)
                    .ok_or_else(|| damaged("an LZ4 match length is cut short"))?;
                at += 1;
                match_len = match_len
                    .checked_add(usize::from(extra))
                    .ok_or_else(|| damaged("an LZ4 match length overflows"))?;
                if extra != 255 {
                    break;
                }
            }
        }

        let dst = out.len();
        let end = dst
            .checked_add(match_len)
            .filter(|len| *len <= expected)
            .ok_or_else(|| damaged("an LZ4 block expands past its declared size"))?;
        out.resize(end, 0);
        let match_start = dst - offset;
        let first = offset.min(match_len);
        out.copy_within(match_start..match_start + first, dst);
        let mut written = first;
        while written < match_len {
            let chunk = (match_len - written).min(written);
            out.copy_within(match_start..match_start + chunk, dst + written);
            written += chunk;
        }

        if at == input.len() {
            break;
        }
    }

    if out.len() != expected {
        return Err(Error::Damaged(format!(
            "an LZ4 block expanded to {} bytes, expected {expected}",
            out.len()
        )));
    }
    Ok(out)
}

/// Unity LZMA: five property bytes followed by a raw LZMA1 stream. A classic `UnityWeb` stream
/// carries the thirteen-byte `.lzma`-style header, whose extra eight bytes are the size.
fn lzma_decompress(data: &[u8], expected: u64, legacy_header: bool) -> Result<Vec<u8>> {
    let header_len = if legacy_header { 13 } else { 5 };
    if data.len() < header_len {
        return Err(damaged("an LZMA stream is missing its properties"));
    }
    if expected == 0 {
        return Ok(Vec::new());
    }
    let expected_len = usize::try_from(expected)
        .map_err(|_| damaged("an LZMA block is too large for this machine"))?;
    let dictionary = u32::from_le_bytes([data[1], data[2], data[3], data[4]]);
    let mut reader = LzmaReader::new_with_props(
        std::io::Cursor::new(&data[header_len..]),
        expected,
        data[0],
        dictionary,
        None,
    )
    .map_err(|error| Error::Damaged(format!("an LZMA stream is damaged: {error}")))?;

    let mut out = Vec::new();
    out.try_reserve_exact(expected_len)
        .map_err(|_| damaged("an LZMA block is too large to hold in memory"))?;
    out.resize(expected_len, 0);
    reader
        .read_exact(&mut out)
        .map_err(|error| Error::Damaged(format!("an LZMA stream is damaged: {error}")))?;
    Ok(out)
}

/// Turns a bundle node's stored path into a forward-slash archive name.
fn normalize_path(raw: &str) -> Option<String> {
    let replaced = raw.replace('\\', "/");
    let mut text = replaced.as_str();
    while let Some(rest) = text.strip_prefix("./") {
        text = rest;
    }
    let text = text.trim_matches('/');
    if text.is_empty() || text == "." || text == ".." {
        return None;
    }
    Some(text.to_string())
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

struct Source<'a> {
    file: &'a mut File,
    length: u64,
    pos: u64,
}

impl Source<'_> {
    fn read(&mut self, bytes: &mut [u8]) -> Result<()> {
        let end = self
            .pos
            .checked_add(bytes.len() as u64)
            .ok_or_else(|| damaged("a header field overflows"))?;
        if end > self.length {
            return Err(damaged("the Unity bundle ends inside its header"));
        }
        if !bytes.is_empty() {
            read_exact_at(self.file, self.pos, bytes)?;
        }
        self.pos = end;
        Ok(())
    }

    fn u8(&mut self) -> Result<u8> {
        let mut byte = [0u8; 1];
        self.read(&mut byte)?;
        Ok(byte[0])
    }

    fn u32(&mut self) -> Result<u32> {
        let mut bytes = [0u8; 4];
        self.read(&mut bytes)?;
        Ok(u32::from_be_bytes(bytes))
    }

    fn bytes16(&mut self) -> Result<[u8; 16]> {
        let mut bytes = [0u8; 16];
        self.read(&mut bytes)?;
        Ok(bytes)
    }

    fn i32(&mut self) -> Result<i32> {
        let mut bytes = [0u8; 4];
        self.read(&mut bytes)?;
        Ok(i32::from_be_bytes(bytes))
    }

    fn i64(&mut self) -> Result<i64> {
        let mut bytes = [0u8; 8];
        self.read(&mut bytes)?;
        Ok(i64::from_be_bytes(bytes))
    }

    fn skip(&mut self, bytes: u64) -> Result<()> {
        let end = self
            .pos
            .checked_add(bytes)
            .ok_or_else(|| damaged("a header field overflows"))?;
        if end > self.length {
            return Err(damaged("the Unity bundle ends inside its header"));
        }
        self.pos = end;
        Ok(())
    }

    fn align(&mut self, alignment: u64) -> Result<()> {
        let aligned = align_up(self.pos, alignment)?;
        self.skip(aligned - self.pos)
    }

    fn cstr(&mut self, limit: usize) -> Result<String> {
        let mut bytes = Vec::new();
        loop {
            let byte = self.u8()?;
            if byte == 0 {
                break;
            }
            if bytes.len() >= limit {
                return Err(damaged("a Unity header string is too long"));
            }
            bytes.push(byte);
        }
        String::from_utf8(bytes)
            .map_err(|_| damaged("a Unity header string is not valid UTF-8"))
    }

    fn read_at(&mut self, offset: u64, length: u64, limit: u64) -> Result<Vec<u8>> {
        if length > limit {
            return Err(Error::Unsupported(format!(
                "a {length}-byte Unity field is larger than this reader supports"
            )));
        }
        let end = offset
            .checked_add(length)
            .ok_or_else(|| damaged("a Unity field's range overflows"))?;
        if end > self.length {
            return Err(damaged("a Unity field runs past the end of the file"));
        }
        let size = usize::try_from(length)
            .map_err(|_| damaged("a Unity field is too large for this machine"))?;
        let mut bytes = Vec::new();
        bytes
            .try_reserve_exact(size)
            .map_err(|_| damaged("a Unity field is too large to hold in memory"))?;
        bytes.resize(size, 0);
        if size > 0 {
            read_exact_at(self.file, offset, &mut bytes)?;
        }
        Ok(bytes)
    }
}

struct Bytes<'a> {
    data: &'a [u8],
    pos: usize,
}

impl<'a> Bytes<'a> {
    fn new(data: &'a [u8]) -> Bytes<'a> {
        Bytes { data, pos: 0 }
    }

    fn remaining(&self) -> usize {
        self.data.len() - self.pos
    }

    fn take(&mut self, length: usize) -> Result<&'a [u8]> {
        let end = self
            .pos
            .checked_add(length)
            .ok_or_else(|| damaged("a Unity table length overflows"))?;
        if end > self.data.len() {
            return Err(damaged("a Unity table ends earlier than it declares"));
        }
        let bytes = &self.data[self.pos..end];
        self.pos = end;
        Ok(bytes)
    }

    fn u16(&mut self) -> Result<u16> {
        let bytes = self.take(2)?;
        Ok(u16::from_be_bytes([bytes[0], bytes[1]]))
    }

    fn u32(&mut self) -> Result<u32> {
        let bytes = self.take(4)?;
        Ok(u32::from_be_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]))
    }

    fn i32(&mut self) -> Result<i32> {
        let bytes = self.take(4)?;
        Ok(i32::from_be_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]))
    }

    fn u64(&mut self) -> Result<u64> {
        let bytes = self.take(8)?;
        Ok(u64::from_be_bytes([
            bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7],
        ]))
    }

    fn i64(&mut self) -> Result<i64> {
        let bytes = self.take(8)?;
        Ok(i64::from_be_bytes([
            bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7],
        ]))
    }

    fn cstr(&mut self, limit: usize) -> Result<&'a [u8]> {
        let rest = &self.data[self.pos..];
        let end = rest
            .iter()
            .position(|byte| *byte == 0)
            .ok_or_else(|| damaged("a Unity node name is not terminated"))?;
        if end > limit {
            return Err(damaged("a Unity node name is too long"));
        }
        self.pos += end + 1;
        Ok(&rest[..end])
    }
}

struct UnityCnHeader {
    info_data: [u8; 16],
    info_key: [u8; 16],
    signature_data: [u8; 16],
    signature_key: [u8; 16],
}

struct UnityCnDecryptor {
    index: [u8; 16],
    substitute: [u8; 16],
}

impl UnityCnDecryptor {
    fn from_header(header: &UnityCnHeader, key: &[u8; 16]) -> Result<Self> {
        let cipher = aes::Aes128::new_from_slice(key)
            .map_err(|_| damaged("a UnityCN key of 16 bytes could not be loaded"))?;
        let signature = mask_with_aes(&cipher, &header.signature_key, &header.signature_data);
        if &signature != UNITYCN_SIGNATURE && &signature != UNITYCN_MANJUU_SIGNATURE {
            return Err(Error::WrongPassword);
        }

        let material = mask_with_aes(&cipher, &header.info_key, &header.info_data);
        let mut nibbles = [0u8; 32];
        for (i, byte) in material.iter().enumerate() {
            nibbles[i * 2] = byte >> 4;
            nibbles[i * 2 + 1] = byte & 0x0F;
        }
        let mut index = [0u8; 16];
        index.copy_from_slice(&nibbles[..16]);
        let mut substitute = [0u8; 16];
        for i in 0..16 {
            substitute[(i % 4) * 4 + i / 4] = nibbles[16 + i];
        }
        Ok(Self { index, substitute })
    }

    /// Decrypts one LZ4-compressed storage block in place. `block_index` is the storage block's
    /// position in the blocks-info table; only its low eight bits influence the byte masks.
    fn decrypt_block(&self, data: &mut [u8], block_index: usize) -> Result<()> {
        let mut sequence = block_index;
        let mut offset = 0usize;
        while offset < data.len() {
            let used = self.decrypt_sequence(data, offset, sequence)?;
            if used == 0 {
                return Err(damaged("a UnityCN-encrypted stream made no progress"));
            }
            offset = offset
                .checked_add(used)
                .ok_or_else(|| damaged("a UnityCN-encrypted stream offset overflows"))?;
            sequence = sequence.wrapping_add(1);
        }
        Ok(())
    }

    fn decrypt_sequence(
        &self,
        data: &mut [u8],
        base: usize,
        mut counter_index: usize,
    ) -> Result<usize> {
        let remaining = data.len() - base;
        let mut local = 0usize;
        let token = self.decrypt_byte(data, base, &mut local, &mut counter_index)?;
        let mut byte_high = usize::from(token >> 4);
        let byte_low = token & 0x0F;

        if byte_high == 0x0F {
            loop {
                let b = self.decrypt_byte(data, base, &mut local, &mut counter_index)?;
                byte_high = byte_high
                    .checked_add(usize::from(b))
                    .ok_or_else(|| damaged("a UnityCN literal length overflows"))?;
                if b != 0xFF {
                    break;
                }
            }
        }

        local = local
            .checked_add(byte_high)
            .ok_or_else(|| damaged("a UnityCN literal length overflows"))?;
        if local < remaining {
            self.decrypt_byte(data, base, &mut local, &mut counter_index)?;
            self.decrypt_byte(data, base, &mut local, &mut counter_index)?;
            if byte_low == 0x0F {
                loop {
                    let b = self.decrypt_byte(data, base, &mut local, &mut counter_index)?;
                    if b != 0xFF {
                        break;
                    }
                }
            }
        }
        Ok(local)
    }

    fn decrypt_byte(
        &self,
        data: &mut [u8],
        base: usize,
        local: &mut usize,
        counter_index: &mut usize,
    ) -> Result<u8> {
        let position = base
            .checked_add(*local)
            .ok_or_else(|| damaged("a UnityCN byte offset overflows"))?;
        let slot = data.get_mut(position).ok_or_else(|| {
            damaged("a UnityCN-encrypted stream ends inside a token or match")
        })?;
        let counter = *counter_index as u8;
        let mask = self.substitute[usize::from((counter >> 2) & 3) + 4]
            .wrapping_add(self.substitute[usize::from(counter & 3)])
            .wrapping_add(self.substitute[usize::from((counter >> 4) & 3) + 8])
            .wrapping_add(self.substitute[usize::from(counter >> 6) + 12]);
        let value = *slot;
        let low = self.index[usize::from(value & 0x0F)].wrapping_sub(mask) & 0x0F;
        let high = self.index[usize::from(value >> 4)].wrapping_sub(mask);
        let decrypted = ((high & 0x0F) << 4) | low;
        *slot = decrypted;
        *local += 1;
        *counter_index = counter_index.wrapping_add(1);
        Ok(decrypted)
    }
}

fn read_unity_cn_header(source: &mut Source) -> Result<UnityCnHeader> {
    let _unknown = source.u32()?;
    let info_data = source.bytes16()?;
    let info_key = source.bytes16()?;
    source.skip(1)?;
    let signature_data = source.bytes16()?;
    let signature_key = source.bytes16()?;
    source.skip(1)?;
    Ok(UnityCnHeader {
        info_data,
        info_key,
        signature_data,
        signature_key,
    })
}

fn parse_unity_cn_key(password: Option<&str>) -> Result<[u8; 16]> {
    let Some(password) = password.filter(|text| !text.is_empty()) else {
        return Err(Error::PasswordRequired);
    };
    let bytes = password.as_bytes();
    if bytes.len() == 32 && bytes.iter().all(u8::is_ascii_hexdigit) {
        let mut key = [0u8; 16];
        for (i, slot) in key.iter_mut().enumerate() {
            let high = (bytes[i * 2] as char)
                .to_digit(16)
                .ok_or_else(invalid_unity_cn_key)?;
            let low = (bytes[i * 2 + 1] as char)
                .to_digit(16)
                .ok_or_else(invalid_unity_cn_key)?;
            *slot = ((high << 4) | low) as u8;
        }
        return Ok(key);
    }
    if bytes.len() == 16 {
        let mut key = [0u8; 16];
        key.copy_from_slice(bytes);
        return Ok(key);
    }
    Err(invalid_unity_cn_key())
}

fn invalid_unity_cn_key() -> Error {
    Error::Unsupported(
        "the UnityCN key must be 16 bytes of UTF-8 text or 32 hexadecimal digits".to_string(),
    )
}

fn mask_with_aes(cipher: &aes::Aes128, source: &[u8; 16], data: &[u8; 16]) -> [u8; 16] {
    let mut block = *source;
    let block_ref: &mut aes::Block = (&mut block).into();
    cipher.encrypt_block(block_ref);
    let mut output = [0u8; 16];
    for (slot, (left, right)) in output.iter_mut().zip(data.iter().zip(block.iter())) {
        *slot = left ^ right;
    }
    output
}

/// Unity builds before the 2020.3/2021.3/2022.1 fixes shared flag bit `0x200` with the legacy
/// AssetBundle encryption flag, so those versions encrypt bundles marked with it.
fn bundle_version_is_old(version: &str) -> Option<bool> {
    let mut parts = version.split('.');
    let major: u32 = parts.next()?.parse().ok()?;
    let minor: u32 = parts.next()?.parse().ok()?;
    let patch_text: String = parts
        .next()?
        .chars()
        .take_while(|character| character.is_ascii_digit())
        .collect();
    let patch: u32 = patch_text.parse().ok()?;
    let parsed = (major, minor, patch);
    Some(
        parsed < (2020, 0, 0)
            || (major == 2020 && parsed < (2020, 3, 34))
            || (major == 2021 && parsed < (2021, 3, 2))
            || (major == 2022 && parsed < (2022, 1, 1)),
    )
}

fn align_up(value: u64, alignment: u64) -> Result<u64> {
    let remainder = value % alignment;
    if remainder == 0 {
        Ok(value)
    } else {
        value
            .checked_add(alignment - remainder)
            .ok_or_else(|| damaged("a Unity alignment overflows"))
    }
}

fn read_exact_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            damaged("the Unity bundle ends before the data it describes")
        }
        _ => Error::Io(error),
    })
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}
