//! Unreal Engine pak archives (`.pak`).
//!
//! A pak is laid out as data, an index, and a footer whose size depends on the format version (1-11).
//! The footer carries the magic `0x5A6F12E1`, the index offset/size and its SHA-1, and from version 8
//! the compression method slots used by the entries. Versions 1-9 keep a simple index of names and
//! entries; versions 10 and 11 split it into a primary index, a path hash index and a full directory
//! index whose files point into a compact encoded-entry table.
//!
//! Read-only support covers versions 1-11: uncompressed entries and entries compressed with Zlib,
//! Gzip or Zstd, including block-level range reads. Encrypted indexes, frozen indexes, encrypted
//! members and codecs this crate does not borrow (Oodle, LZ4) are refused explicitly instead of
//! handing back wrong bytes. IoStore (`.utoc`/`.ucas`) is not implemented yet.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use flate2::read::{GzDecoder, ZlibDecoder};
use sha1::{Digest, Sha1};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The magic that starts every Unreal pak footer, little endian.
const MAGIC: u32 = 0x5A6F12E1;

/// The largest footer any supported version writes: version 9 with five compression names.
const TAIL: usize = 256;

/// Limits that keep a damaged footer or index from asking for unbounded memory.
const MAX_INDEX_SIZE: u64 = 1 << 30;
const MAX_ENTRIES: usize = 4_000_000;
const MAX_BLOCKS: usize = 4_000_000;
const MAX_STRING: usize = 1 << 20;

/// How much is read or written at a time while extracting a member.
const CHUNK: usize = 64 * 1024;

/// The Unreal archive format this path names, if any.
///
/// Paks have no magic at the start of the file: the signature lives in the footer, whose position
/// depends on the version, so a few candidate footer sizes are checked from the end. The extension
/// is deliberately not consulted here; `format::detect` falls back to `.pak` on its own when this
/// returns `None`.
pub fn signature(path: &Path, _head: &[u8]) -> Option<Format> {
    let mut file = File::open(path).ok()?;
    let length = file.metadata().ok()?.len();
    read_footer(&mut file, length).ok()??;
    Some(Format::UnrealPak)
}

/// Opens a pak and builds its member index without decompressing anything.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let footer = read_footer(&mut file, length)?
        .ok_or_else(|| Error::Damaged("not an Unreal pak file".to_string()))?;

    if footer.encrypted {
        return Err(Error::Unsupported("encrypted Unreal pak index".to_string()));
    }
    if footer.frozen {
        return Err(Error::Unsupported("frozen Unreal pak index".to_string()));
    }

    let index_size = usize::try_from(footer.index_size)
        .map_err(|_| Error::Damaged("the Unreal pak index is too large".to_string()))?;
    let index = read_range(
        &mut file,
        footer.index_offset,
        index_size,
        footer.footer_start,
        "Unreal pak index",
    )?;
    verify_index_hash(&footer, &index)?;

    let drafts = if footer.version >= 10 {
        parse_modern(&footer, &mut file, &index)?
    } else {
        parse_legacy(&footer, &index)?
    };

    let mut entries = Vec::with_capacity(drafts.len());
    let mut members = Vec::with_capacity(drafts.len());
    for (name, draft) in drafts {
        let (mut entry, member) = finish_entry(&footer, name, draft)?;
        entry.index = entries.len();
        entries.push(entry);
        members.push(member);
    }

    Ok(Box::new(PakArchive {
        file,
        entries,
        members,
    }))
}

/// Which footer layout the archive uses. Version 8 exists in two shapes: the early 4-name footer
/// stores the compression slot as a byte, the later 5-name footer (like versions 9-11) as a word.
#[derive(Clone, Copy, PartialEq, Eq)]
enum Layout {
    Classic,
    V8Four,
    V8Five,
}

#[derive(Clone)]
struct Footer {
    version: u32,
    layout: Layout,
    encrypted: bool,
    frozen: bool,
    index_offset: u64,
    index_size: u64,
    index_hash: [u8; 20],
    /// Compression method names for version 8 and later; empty before version 8.
    methods: Vec<String>,
    footer_start: u64,
}

impl Footer {
    /// The fixed width of an entry's compression field in the index and data headers.
    fn compression_width(&self) -> usize {
        if self.layout == Layout::V8Four {
            1
        } else {
            4
        }
    }
}

/// Reads the footer from the tail of `file`. Returns `Ok(None)` when no supported footer shape
/// matches.
fn read_footer(file: &mut File, length: u64) -> Result<Option<Footer>> {
    if length < 44 {
        return Ok(None);
    }

    let tail_len = length.min(TAIL as u64) as usize;
    let mut tail = vec![0u8; tail_len];
    file.seek(SeekFrom::End(-(tail_len as i64)))?;
    if let Err(error) = file.read_exact(&mut tail) {
        return match error.kind() {
            io::ErrorKind::UnexpectedEof => Ok(None),
            _ => Err(Error::Io(error)),
        };
    }

    // Distances from the end of the file to the magic, for every supported footer shape.
    for magic_from_end in [204usize, 205, 172, 44] {
        if let Some(footer) = parse_footer(&tail, length, magic_from_end) {
            return Ok(Some(footer));
        }
    }
    Ok(None)
}

/// Parses the footer whose magic sits `magic_from_end` bytes before the end of `tail`.
fn parse_footer(tail: &[u8], length: u64, magic_from_end: usize) -> Option<Footer> {
    let magic_at = tail.len().checked_sub(magic_from_end)?;
    if magic_at.checked_add(8)? > tail.len() {
        return None;
    }
    if le_u32(tail, magic_at)? != MAGIC {
        return None;
    }
    let version = le_u32(tail, magic_at.checked_add(4)?)?;

    let (footer_size, method_count, layout) = match magic_from_end {
        44 => match version {
            1..=3 => (44usize, 0usize, Layout::Classic),
            4..=6 => (45, 0, Layout::Classic),
            7 => (61, 0, Layout::Classic),
            _ => return None,
        },
        172 => {
            if version != 8 {
                return None;
            }
            (189, 4, Layout::V8Four)
        }
        204 => {
            if !matches!(version, 8 | 10 | 11) {
                return None;
            }
            (221, 5, Layout::V8Five)
        }
        205 => {
            if version != 9 {
                return None;
            }
            (222, 5, Layout::V8Five)
        }
        _ => return None,
    };

    if tail.len() < footer_size {
        return None;
    }
    let bytes = &tail[tail.len() - footer_size..];
    let footer_start = length.checked_sub(footer_size as u64)?;

    let mut pos = 0usize;
    if version >= 7 {
        pos = pos.checked_add(16)?;
    }
    let encrypted = if version >= 4 {
        let flag = *bytes.get(pos)?;
        pos = pos.checked_add(1)?;
        if flag > 1 {
            return None;
        }
        flag != 0
    } else {
        false
    };

    if le_u32(bytes, pos)? != MAGIC {
        return None;
    }
    pos = pos.checked_add(4)?;
    if le_u32(bytes, pos)? != version {
        return None;
    }
    pos = pos.checked_add(4)?;
    let index_offset = le_u64(bytes, pos)?;
    pos = pos.checked_add(8)?;
    let index_size = le_u64(bytes, pos)?;
    pos = pos.checked_add(8)?;
    let mut index_hash = [0u8; 20];
    index_hash.copy_from_slice(bytes.get(pos..pos.checked_add(20)?)?);
    pos = pos.checked_add(20)?;

    let frozen = if version == 9 {
        let flag = *bytes.get(pos)?;
        pos = pos.checked_add(1)?;
        if flag > 1 {
            return None;
        }
        flag != 0
    } else {
        false
    };

    let mut methods = Vec::with_capacity(method_count);
    if version >= 8 {
        for _ in 0..method_count {
            let slot = bytes.get(pos..pos.checked_add(32)?)?;
            pos = pos.checked_add(32)?;
            let end = slot.iter().position(|&byte| byte == 0).unwrap_or(32);
            if slot[..end]
                .iter()
                .any(|&byte| !(0x20..=0x7e).contains(&byte))
            {
                return None;
            }
            methods.push(String::from_utf8_lossy(&slot[..end]).trim().to_string());
        }
    }
    if pos != bytes.len() {
        return None;
    }

    if index_size == 0 || index_size > MAX_INDEX_SIZE {
        return None;
    }
    if index_offset.checked_add(index_size)? > footer_start {
        return None;
    }

    Some(Footer {
        version,
        layout,
        encrypted,
        frozen,
        index_offset,
        index_size,
        index_hash,
        methods,
        footer_start,
    })
}

fn le_u32(bytes: &[u8], at: usize) -> Option<u32> {
    let b = bytes.get(at..at.checked_add(4)?)?;
    Some(u32::from_le_bytes([b[0], b[1], b[2], b[3]]))
}

fn le_u64(bytes: &[u8], at: usize) -> Option<u64> {
    let b = bytes.get(at..at.checked_add(8)?)?;
    Some(u64::from_le_bytes([
        b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7],
    ]))
}

fn verify_index_hash(footer: &Footer, index: &[u8]) -> Result<()> {
    // A zero hash is what some older tools leave when they did not compute one; checking it would
    // reject those archives for no gain.
    if footer.index_hash.iter().all(|&byte| byte == 0) {
        return Ok(());
    }
    let mut hasher = Sha1::new();
    hasher.update(index);
    let digest: [u8; 20] = hasher.finalize().into();
    if digest != footer.index_hash {
        return Err(Error::Damaged(
            "the Unreal pak index checksum does not match".to_string(),
        ));
    }
    Ok(())
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}

/// A byte reader over the index that never panics on a truncated or impossible field.
struct Cursor<'a> {
    data: &'a [u8],
    pos: usize,
}

impl<'a> Cursor<'a> {
    fn new(data: &'a [u8]) -> Self {
        Self { data, pos: 0 }
    }

    fn at(data: &'a [u8], pos: usize) -> Result<Self> {
        if pos > data.len() {
            return Err(damaged(
                "an encoded Unreal pak entry lies outside the encoded table",
            ));
        }
        Ok(Self { data, pos })
    }

    fn remaining(&self) -> usize {
        self.data.len().saturating_sub(self.pos)
    }

    fn take(&mut self, len: usize) -> Result<&'a [u8]> {
        let end = self
            .pos
            .checked_add(len)
            .ok_or_else(|| damaged("an Unreal pak field length overflows"))?;
        let slice = self
            .data
            .get(self.pos..end)
            .ok_or_else(|| damaged("the Unreal pak index ends before the data it describes"))?;
        self.pos = end;
        Ok(slice)
    }

    fn u8(&mut self) -> Result<u8> {
        Ok(self.take(1)?[0])
    }

    fn u32(&mut self) -> Result<u32> {
        let b = self.take(4)?;
        Ok(u32::from_le_bytes([b[0], b[1], b[2], b[3]]))
    }

    fn i32(&mut self) -> Result<i32> {
        Ok(self.u32()? as i32)
    }

    fn u64(&mut self) -> Result<u64> {
        let b = self.take(8)?;
        Ok(u64::from_le_bytes([
            b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7],
        ]))
    }

    /// Reads an Unreal FString: a length-prefixed string, ANSI/UTF-8 when positive and UTF-16LE
    /// when negative. Both carry a trailing NUL that is not part of the value.
    fn fstring(&mut self) -> Result<String> {
        let length = self.i32()?;
        if length == 0 {
            return Ok(String::new());
        }
        if length == i32::MIN {
            return Err(damaged("an Unreal pak string has an invalid length"));
        }

        if length > 0 {
            let len = length as usize;
            if len > MAX_STRING {
                return Err(damaged("an Unreal pak string is too long"));
            }
            let bytes = self.take(len)?;
            if bytes.last() != Some(&0) {
                return Err(damaged("an Unreal pak string is not NUL terminated"));
            }
            let end = bytes.iter().position(|&byte| byte == 0).unwrap_or(len);
            Ok(String::from_utf8_lossy(&bytes[..end]).into_owned())
        } else {
            let units = (-(length as i64)) as usize;
            if units > MAX_STRING / 2 {
                return Err(damaged("an Unreal pak string is too long"));
            }
            let bytes = self.take(
                units
                    .checked_mul(2)
                    .ok_or_else(|| damaged("an Unreal pak string length overflows"))?,
            )?;
            let units: Vec<u16> = bytes
                .chunks_exact(2)
                .map(|pair| u16::from_le_bytes([pair[0], pair[1]]))
                .collect();
            if units.last() != Some(&0) {
                return Err(damaged("an Unreal pak string is not NUL terminated"));
            }
            let end = units
                .iter()
                .position(|&unit| unit == 0)
                .unwrap_or(units.len());
            Ok(String::from_utf16_lossy(&units[..end]))
        }
    }
}

#[derive(Clone, Copy)]
struct Block {
    start: u64,
    end: u64,
}

#[derive(Clone, Debug, PartialEq, Eq)]
enum Codec {
    Store,
    Zlib,
    Gzip,
    Zstd,
    Unsupported(String),
}

impl Codec {
    fn method(&self, raw: u32) -> Method {
        match self {
            Codec::Store => Method::Store,
            Codec::Zlib | Codec::Gzip => Method::Deflate,
            Codec::Zstd => Method::Zstd,
            Codec::Unsupported(_) => Method::Unknown(raw.min(u32::from(u16::MAX)) as u16),
        }
    }
}

#[derive(Clone)]
struct DraftEntry {
    offset: u64,
    compressed_size: u64,
    size: u64,
    compression_raw: u32,
    codec: Codec,
    blocks: Vec<Block>,
    encrypted: bool,
    deleted: bool,
    block_size: u32,
}

/// Where a member's bytes are and how to decode them.
struct Member {
    data_offset: u64,
    size: u64,
    codec: Codec,
    encrypted: bool,
    block_size: u32,
    /// Absolute file ranges of the compressed blocks; one synthetic range when the format does not
    /// list blocks separately.
    blocks: Vec<Block>,
}

/// Builds the public entry and internal member description, validating every file range up front.
fn finish_entry(footer: &Footer, name: String, draft: DraftEntry) -> Result<(Entry, Member)> {
    let struct_size = entry_struct_size(footer, &draft)?;
    let data_offset = draft
        .offset
        .checked_add(struct_size)
        .ok_or_else(|| damaged(format!("the entry {name} has an offset that overflows")))?;
    let stored_size = if draft.encrypted {
        align16(draft.compressed_size)?
    } else {
        draft.compressed_size
    };
    let data_end = data_offset
        .checked_add(stored_size)
        .ok_or_else(|| damaged(format!("the entry {name} has a size that overflows")))?;
    if data_end > footer.footer_start {
        return Err(damaged(format!(
            "the entry {name} lies outside the Unreal pak file"
        )));
    }
    if matches!(draft.codec, Codec::Store) {
        let plain_end = data_offset
            .checked_add(draft.size)
            .ok_or_else(|| damaged(format!("the entry {name} has a size that overflows")))?;
        if plain_end > footer.footer_start {
            return Err(damaged(format!(
                "the entry {name} lies outside the Unreal pak file"
            )));
        }
    }

    let mut blocks = Vec::with_capacity(draft.blocks.len());
    for block in &draft.blocks {
        let (start, end) = if footer.version >= 5 {
            if block.start < struct_size || block.end < block.start {
                return Err(damaged(format!(
                    "the entry {name} has an invalid compression block"
                )));
            }
            (
                draft
                    .offset
                    .checked_add(block.start)
                    .ok_or_else(|| damaged(format!("the entry {name} block overflows")))?,
                draft
                    .offset
                    .checked_add(block.end)
                    .ok_or_else(|| damaged(format!("the entry {name} block overflows")))?,
            )
        } else {
            (block.start, block.end)
        };
        if end < start || end > footer.footer_start || start < data_offset {
            return Err(damaged(format!(
                "the entry {name} has a compression block outside the file"
            )));
        }
        blocks.push(Block { start, end });
    }

    if draft.codec != Codec::Store && blocks.is_empty() {
        let end = data_offset
            .checked_add(draft.compressed_size)
            .ok_or_else(|| damaged(format!("the entry {name} has a size that overflows")))?;
        if end > footer.footer_start {
            return Err(damaged(format!(
                "the entry {name} lies outside the Unreal pak file"
            )));
        }
        blocks.push(Block {
            start: data_offset,
            end,
        });
    }
    if draft.codec != Codec::Store && !draft.encrypted && blocks.len() > 1 && draft.block_size == 0
    {
        return Err(damaged(format!(
            "the compressed entry {name} has no compression block size"
        )));
    }

    let method = draft.codec.method(draft.compression_raw);
    let entry = Entry {
        index: 0,
        name,
        is_directory: false,
        size: draft.size,
        compressed: draft.compressed_size,
        crc32: 0,
        method,
        encrypted: draft.encrypted,
        modified: None,
        attributes: 0,
    };
    let member = Member {
        data_offset,
        size: draft.size,
        codec: draft.codec,
        encrypted: draft.encrypted,
        block_size: draft.block_size,
        blocks,
    };
    Ok((entry, member))
}

/// The size of the FPakEntry header duplicated before a member's bytes.
fn entry_struct_size(footer: &Footer, draft: &DraftEntry) -> Result<u64> {
    let mut size = 8u64 + 8 + 8 + footer.compression_width() as u64;
    if footer.version == 1 {
        size = size
            .checked_add(8)
            .ok_or_else(|| damaged("an Unreal pak entry header overflows"))?;
    }
    size = size
        .checked_add(20)
        .ok_or_else(|| damaged("an Unreal pak entry header overflows"))?;
    if footer.version >= 3 {
        if draft.compression_raw != 0 {
            let block_bytes = (draft.blocks.len() as u64)
                .checked_mul(16)
                .ok_or_else(|| damaged("an Unreal pak entry block table overflows"))?;
            size = size
                .checked_add(4)
                .and_then(|value| value.checked_add(block_bytes))
                .ok_or_else(|| damaged("an Unreal pak entry header overflows"))?;
        }
        size = size
            .checked_add(5)
            .ok_or_else(|| damaged("an Unreal pak entry header overflows"))?;
    }
    Ok(size)
}

fn min_entry_size(footer: &Footer) -> usize {
    let mut size = 8 + 8 + 8 + footer.compression_width() + 20;
    if footer.version == 1 {
        size += 8;
    }
    if footer.version >= 3 {
        size += 5;
    }
    size
}

/// The anchor that removes the `../../..` cooked paths carry before the project or engine folder.
fn normalize_pak_path(parts: &[&str]) -> String {
    let mut components = Vec::new();
    for part in parts {
        for component in part.split(['/', '\\']) {
            match component {
                "" | "." => {}
                ".." => {
                    components.pop();
                }
                other => components.push(other),
            }
        }
    }
    components.join("/")
}

fn parse_legacy(footer: &Footer, index: &[u8]) -> Result<Vec<(String, DraftEntry)>> {
    let mut cursor = Cursor::new(index);
    let mount = cursor.fstring()?;
    let count = cursor.u32()? as usize;
    if count > MAX_ENTRIES {
        return Err(damaged("the Unreal pak declares too many entries"));
    }
    let minimum = 4 + min_entry_size(footer);
    if count > cursor.remaining() / minimum {
        return Err(damaged("the Unreal pak entry count exceeds its index"));
    }

    let mut entries = Vec::with_capacity(count);
    for _ in 0..count {
        let name = cursor.fstring()?;
        let draft = parse_entry(&mut cursor, footer)?;
        if draft.deleted && draft.size == 0 {
            continue;
        }
        let name = normalize_pak_path(&[&mount, &name]);
        entries.push((name, draft));
    }
    Ok(entries)
}

fn parse_entry(cursor: &mut Cursor, footer: &Footer) -> Result<DraftEntry> {
    let offset = cursor.u64()?;
    let compressed_size = cursor.u64()?;
    let size = cursor.u64()?;
    let compression_raw = if footer.layout == Layout::V8Four {
        u32::from(cursor.u8()?)
    } else {
        cursor.u32()?
    };
    if footer.version == 1 {
        cursor.take(8)?;
    }
    cursor.take(20)?;

    let mut blocks = Vec::new();
    let mut encrypted = false;
    let mut deleted = false;
    let mut block_size = 0u32;
    if footer.version >= 3 {
        if compression_raw != 0 {
            let block_count = cursor.u32()? as usize;
            if block_count > MAX_BLOCKS || block_count > cursor.remaining() / 16 {
                return Err(damaged(
                    "the Unreal pak entry declares too many compression blocks",
                ));
            }
            blocks.reserve(block_count);
            for _ in 0..block_count {
                let start = cursor.u64()?;
                let end = cursor.u64()?;
                blocks.push(Block { start, end });
            }
        }
        let flags = cursor.u8()?;
        encrypted = flags & 1 != 0;
        deleted = flags & 2 != 0;
        block_size = cursor.u32()?;
    }

    let codec = resolve_codec(footer, compression_raw);
    Ok(DraftEntry {
        offset,
        compressed_size,
        size,
        compression_raw,
        codec,
        blocks,
        encrypted,
        deleted,
        block_size,
    })
}

fn resolve_codec(footer: &Footer, raw: u32) -> Codec {
    if raw == 0 {
        return Codec::Store;
    }
    if footer.version < 8 {
        // Before version 8 the field is ECompressionFlags: 1 Zlib, 2 Gzip, 4 custom (Oodle).
        // Some tools also number the custom codec as slot 3, so anything else is refused rather
        // than guessed at.
        match raw {
            1 => Codec::Zlib,
            2 => Codec::Gzip,
            _ => Codec::Unsupported(format!("method {raw}")),
        }
    } else {
        let slot = raw as usize - 1;
        match footer.methods.get(slot) {
            Some(name) => match name.to_ascii_lowercase().as_str() {
                "zlib" => Codec::Zlib,
                "gzip" => Codec::Gzip,
                "zstd" => Codec::Zstd,
                other => Codec::Unsupported(if other.is_empty() {
                    format!("method {raw}")
                } else {
                    name.clone()
                }),
            },
            None => Codec::Unsupported(format!("method {raw}")),
        }
    }
}

fn parse_modern(
    footer: &Footer,
    file: &mut File,
    primary: &[u8],
) -> Result<Vec<(String, DraftEntry)>> {
    let mut cursor = Cursor::new(primary);
    let mount = cursor.fstring()?;
    let file_count = cursor.u32()? as usize;
    if file_count > MAX_ENTRIES {
        return Err(damaged("the Unreal pak declares too many entries"));
    }
    cursor.take(8)?; // PathHashSeed

    let has_path_hash = cursor.u32()? != 0;
    if has_path_hash {
        let offset = cursor.u64()?;
        let size = cursor.u64()?;
        cursor.take(20)?;
        check_extent(offset, size, footer.footer_start, "path hash index")?;
    }

    let has_directory = cursor.u32()? != 0;
    if !has_directory {
        return Err(Error::Unsupported(
            "Unreal pak has no full directory index".to_string(),
        ));
    }
    let directory_offset = cursor.u64()?;
    let directory_size = cursor.u64()?;
    cursor.take(20)?;
    check_extent(
        directory_offset,
        directory_size,
        footer.footer_start,
        "full directory index",
    )?;

    let encoded_size = cursor.u32()? as usize;
    let encoded = cursor.take(encoded_size)?;
    let non_encoded_count = cursor.u32()? as usize;
    if non_encoded_count > MAX_ENTRIES {
        return Err(damaged(
            "the Unreal pak declares too many non-encoded entries",
        ));
    }
    if non_encoded_count > cursor.remaining() / min_entry_size(footer) {
        return Err(damaged(
            "the non-encoded Unreal pak entries exceed the primary index",
        ));
    }
    let mut non_encoded = Vec::with_capacity(non_encoded_count);
    for _ in 0..non_encoded_count {
        non_encoded.push(parse_entry(&mut cursor, footer)?);
    }

    let directory_len = usize::try_from(directory_size)
        .map_err(|_| damaged("the Unreal pak directory index is too large"))?;
    let directory = read_range(
        file,
        directory_offset,
        directory_len,
        footer.footer_start,
        "full directory index",
    )?;
    let mut directory_cursor = Cursor::new(&directory);
    let directory_count = directory_cursor.u32()? as usize;
    if directory_count > MAX_ENTRIES || directory_count > directory_cursor.remaining() / 8 {
        return Err(damaged(
            "the Unreal pak declares too many directory entries",
        ));
    }

    let mut entries = Vec::with_capacity(file_count.min(MAX_ENTRIES));
    for _ in 0..directory_count {
        let directory_name = directory_cursor.fstring()?;
        let files = directory_cursor.u32()? as usize;
        if files > MAX_ENTRIES || files > directory_cursor.remaining() / 8 {
            return Err(damaged(
                "the Unreal pak declares too many files in a directory",
            ));
        }
        for _ in 0..files {
            let file_name = directory_cursor.fstring()?;
            let location = directory_cursor.i32()?;
            if location == i32::MIN {
                continue;
            }
            let draft = if location >= 0 {
                let mut encoded_cursor = Cursor::at(encoded, location as usize)?;
                parse_encoded_entry(&mut encoded_cursor, footer)?
            } else {
                let index = (-(location as i64) - 1) as usize;
                non_encoded.get(index).cloned().ok_or_else(|| {
                    damaged("a non-encoded Unreal pak entry index is out of range")
                })?
            };
            if draft.deleted && draft.size == 0 {
                continue;
            }
            let name = normalize_pak_path(&[&mount, &directory_name, &file_name]);
            entries.push((name, draft));
        }
    }
    Ok(entries)
}

fn parse_encoded_entry(cursor: &mut Cursor, footer: &Footer) -> Result<DraftEntry> {
    let bits = cursor.u32()?;
    let compression_raw = (bits >> 23) & 0x3f;
    let encrypted = bits & (1 << 22) != 0;
    let block_count = ((bits >> 6) & 0xffff) as usize;
    if block_count > MAX_BLOCKS {
        return Err(damaged(
            "a compressed Unreal pak entry declares too many blocks",
        ));
    }
    let mut block_size = bits & 0x3f;
    if block_size == 0x3f {
        block_size = cursor.u32()?;
    } else {
        block_size <<= 11;
    }

    let offset = if bits & (1 << 31) != 0 {
        u64::from(cursor.u32()?)
    } else {
        cursor.u64()?
    };
    let size = if bits & (1 << 30) != 0 {
        u64::from(cursor.u32()?)
    } else {
        cursor.u64()?
    };
    let compressed_size = if compression_raw != 0 {
        if bits & (1 << 29) != 0 {
            u64::from(cursor.u32()?)
        } else {
            cursor.u64()?
        }
    } else {
        size
    };

    let mut struct_size = 8u64 + 8 + 8 + 4 + 20;
    if compression_raw != 0 {
        let block_bytes = (block_count as u64)
            .checked_mul(16)
            .ok_or_else(|| damaged("an encoded entry block table overflows"))?;
        struct_size = struct_size
            .checked_add(4)
            .and_then(|value| value.checked_add(block_bytes))
            .ok_or_else(|| damaged("an encoded entry header overflows"))?;
    }
    struct_size = struct_size
        .checked_add(5)
        .ok_or_else(|| damaged("an encoded entry header overflows"))?;

    let mut blocks = Vec::new();
    if compression_raw != 0 {
        if block_count == 1 && !encrypted {
            let end = struct_size
                .checked_add(compressed_size)
                .ok_or_else(|| damaged("an encoded entry block overflows"))?;
            blocks.push(Block {
                start: struct_size,
                end,
            });
        } else if block_count > 0 {
            if block_count > cursor.remaining() / 4 {
                return Err(damaged(
                    "an encoded entry's block table runs past the encoded index",
                ));
            }
            blocks.reserve(block_count);
            let mut position = struct_size;
            for _ in 0..block_count {
                let length = u64::from(cursor.u32()?);
                let end = position
                    .checked_add(length)
                    .ok_or_else(|| damaged("an encoded entry block overflows"))?;
                blocks.push(Block {
                    start: position,
                    end,
                });
                let advance = if encrypted { align16(length)? } else { length };
                position = position
                    .checked_add(advance)
                    .ok_or_else(|| damaged("an encoded entry block overflows"))?;
            }
        }
    }

    let codec = resolve_codec(footer, compression_raw);
    Ok(DraftEntry {
        offset,
        compressed_size,
        size,
        compression_raw,
        codec,
        blocks,
        encrypted,
        deleted: false,
        block_size,
    })
}

fn check_extent(offset: u64, size: u64, limit: u64, what: &str) -> Result<()> {
    let end = offset
        .checked_add(size)
        .ok_or_else(|| damaged(format!("the Unreal pak {what} range overflows")))?;
    if end > limit {
        return Err(damaged(format!(
            "the Unreal pak {what} lies outside the file"
        )));
    }
    Ok(())
}

fn read_range(file: &mut File, offset: u64, len: usize, limit: u64, what: &str) -> Result<Vec<u8>> {
    check_extent(offset, len as u64, limit, what)?;
    let mut bytes = vec![0u8; len];
    if len == 0 {
        return Ok(bytes);
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(&mut bytes)
        .map_err(|error| match error.kind() {
            io::ErrorKind::UnexpectedEof => damaged(format!("the Unreal pak {what} is truncated")),
            _ => Error::Io(error),
        })?;
    Ok(bytes)
}

fn align16(value: u64) -> Result<u64> {
    let remainder = value % 16;
    if remainder == 0 {
        Ok(value)
    } else {
        value
            .checked_add(16 - remainder)
            .ok_or_else(|| damaged("an Unreal pak block size overflows"))
    }
}

struct PakArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for PakArchive {
    fn format(&self) -> Format {
        Format::UnrealPak
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        let size = member.size;
        read_member(&mut self.file, member, 0, size, out)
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
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        if offset >= member.size || len == 0 {
            return Ok(());
        }
        let want = (member.size - offset).min(len as u64);
        read_member(&mut self.file, member, offset, want, out)
    }
}

fn read_member(
    file: &mut File,
    member: &Member,
    offset: u64,
    want: u64,
    out: &mut dyn Write,
) -> Result<()> {
    if member.encrypted {
        return Err(Error::Unsupported(
            "encrypted Unreal pak member".to_string(),
        ));
    }
    if let Codec::Unsupported(name) = &member.codec {
        return Err(Error::Unsupported(format!("Unreal pak compression {name}")));
    }
    if offset >= member.size || want == 0 {
        return Ok(());
    }
    let want = want.min(member.size - offset);
    if want == 0 {
        return Ok(());
    }

    if member.codec == Codec::Store {
        let start = member
            .data_offset
            .checked_add(offset)
            .ok_or_else(|| damaged("a member offset overflows"))?;
        file.seek(SeekFrom::Start(start))?;
        return copy_exact(file, want, out);
    }

    let single_block = member.blocks.len() <= 1;
    let unit = if single_block {
        member.size
    } else {
        u64::from(member.block_size)
    };
    if unit == 0 {
        return Err(damaged("a compressed member has no compression block size"));
    }
    let end = offset
        .checked_add(want)
        .ok_or_else(|| damaged("a member range overflows"))?;
    let first_block = offset / unit;
    let last_block = (end - 1) / unit;
    if last_block >= member.blocks.len() as u64 {
        return Err(damaged(
            "a compressed member refers to a block that does not exist",
        ));
    }

    for block_index in first_block..=last_block {
        let block_start_uncompressed = block_index
            .checked_mul(unit)
            .ok_or_else(|| damaged("a member block offset overflows"))?;
        let block_end_uncompressed = if single_block {
            member.size
        } else {
            block_start_uncompressed
                .saturating_add(unit)
                .min(member.size)
        };
        let overlap_start = offset.max(block_start_uncompressed);
        let overlap_end = end.min(block_end_uncompressed);
        let skip = overlap_start - block_start_uncompressed;
        let take = overlap_end - overlap_start;
        let block_full = block_end_uncompressed - block_start_uncompressed;

        let block = member
            .blocks
            .get(block_index as usize)
            .ok_or_else(|| damaged("a compressed member block is missing"))?;
        let compressed_len = block
            .end
            .checked_sub(block.start)
            .ok_or_else(|| damaged("a compressed member block has an invalid range"))?;
        file.seek(SeekFrom::Start(block.start))?;
        let source = (&mut *file).take(compressed_len);
        let verify_end = skip == 0 && take == block_full;
        decode_block(&member.codec, source, skip, take, out, verify_end)?;
    }
    Ok(())
}

fn copy_exact(file: &mut File, mut remaining: u64, out: &mut dyn Write) -> Result<()> {
    let mut buffer = vec![0u8; CHUNK];
    while remaining > 0 {
        let take = remaining.min(buffer.len() as u64) as usize;
        file.read_exact(&mut buffer[..take])
            .map_err(|error| match error.kind() {
                io::ErrorKind::UnexpectedEof => damaged("an Unreal pak member is truncated"),
                _ => Error::Io(error),
            })?;
        out.write_all(&buffer[..take])?;
        remaining -= take as u64;
    }
    Ok(())
}

fn decode_block<R: Read>(
    codec: &Codec,
    source: R,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
    verify_end: bool,
) -> Result<()> {
    match codec {
        Codec::Zlib => pump(&mut ZlibDecoder::new(source), skip, take, out, verify_end),
        Codec::Gzip => pump(&mut GzDecoder::new(source), skip, take, out, verify_end),
        Codec::Zstd => {
            let mut decoder = zstd::stream::read::Decoder::new(source)?;
            pump(&mut decoder, skip, take, out, verify_end)
        }
        Codec::Store => Err(Error::Other(
            "internal error: store is not a compressed block codec".to_string(),
        )),
        Codec::Unsupported(name) => {
            Err(Error::Unsupported(format!("Unreal pak compression {name}")))
        }
    }
}

fn pump<R: Read>(
    reader: &mut R,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
    verify_end: bool,
) -> Result<()> {
    let mut buffer = vec![0u8; CHUNK];
    let mut skipped = 0u64;
    while skipped < skip {
        let want = (skip - skipped).min(buffer.len() as u64) as usize;
        let read = reader.read(&mut buffer[..want]).map_err(decode_error)?;
        if read == 0 {
            return Err(damaged(
                "an Unreal pak compressed block ended before its data",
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
                "an Unreal pak compressed block ended before its data",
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
                    "an Unreal pak compressed block is larger than declared",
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
            damaged(format!("Unreal pak decompression failed: {error}"))
        }
        _ => Error::Io(error),
    }
}
