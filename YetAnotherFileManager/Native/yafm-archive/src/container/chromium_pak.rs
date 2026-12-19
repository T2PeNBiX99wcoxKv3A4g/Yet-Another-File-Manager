//! Chromium and NW.js resource packs (`.pak`).
//!
//! Chromium's DataPack is the resource container used by Chrome, Electron and NW.js (which is how
//! RPG Maker MV/MZ ship their runtime). It is unrelated to Unreal Engine's `.pak` archive, which is
//! why the header starts with a version instead of the Unreal footer magic:
//!
//! * Version 4: `u32 version`, `u32 resource_count`, `u8 encoding`, then the resource table.
//! * Version 5: `u32 version`, `u8 encoding`, three padding bytes, `u16 resource_count`,
//!   `u16 alias_count`, then the resource table and alias table.
//!
//! The resource table has one six-byte entry per resource (`u16 resource_id`, `u32 file_offset`)
//! plus a final sentinel entry whose offset is the end of the last resource. The alias table has
//! four-byte entries (`u16 resource_id`, `u16 entry_index`) that point at a resource table entry.
//! Resource bytes are stored uncompressed as the raw bytes following the tables; the encoding byte
//! describes how textual resources are encoded, not the pack layout.
//!
//! DataPack has no member names: only numeric resource ids. Every resource is exposed as
//! `resource-NNNNN.ext`, where the extension comes from a short content signature (`.png`, `.gz`,
//! `.txt`, ...) when one is recognised and `.bin` otherwise. Aliases are validated but not listed
//! twice; Chromium's own iterator exposes only the resource table. Entries are read-only, stored
//! uncompressed and support range reads.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const VERSION_V4: u32 = 4;
const VERSION_V5: u32 = 5;
const HEADER_V4: usize = 9;
const HEADER_V5: usize = 12;
const ENTRY_SIZE: usize = 6;
const ALIAS_SIZE: usize = 4;
/// Enough bytes to identify the common resources stored in a pack.
const SNIFF: usize = 32;

/// Limits that keep a damaged header from asking for unbounded memory.
const MAX_RESOURCES: usize = 1_000_000;
const MAX_ALIASES: usize = 1_000_000;

struct Header {
    resources: usize,
    aliases: usize,
    header_len: usize,
}

/// The DataPack header at the start of `bytes`, when it is valid enough to be worth reading.
fn parse_header(bytes: &[u8]) -> Option<Header> {
    if bytes.len() < 4 {
        return None;
    }

    let version = u32::from_le_bytes(bytes[..4].try_into().ok()?);
    let (header_len, encoding, resources, aliases) = match version {
        VERSION_V4 => {
            if bytes.len() < HEADER_V4 {
                return None;
            }
            (
                HEADER_V4,
                bytes[8],
                u32::from_le_bytes(bytes[4..8].try_into().ok()?) as usize,
                0,
            )
        }
        VERSION_V5 => {
            if bytes.len() < HEADER_V5 {
                return None;
            }
            (
                HEADER_V5,
                bytes[4],
                u16::from_le_bytes(bytes[8..10].try_into().ok()?) as usize,
                u16::from_le_bytes(bytes[10..12].try_into().ok()?) as usize,
            )
        }
        _ => return None,
    };

    // Chromium accepts BINARY, UTF8 and UTF16 (0, 1 and 2).
    if encoding > 2 || resources > MAX_RESOURCES || aliases > MAX_ALIASES {
        return None;
    }

    Some(Header {
        resources,
        aliases,
        header_len,
    })
}

/// Where the resource table, alias table and resource data begin, when they fit in the file.
fn table_end(header: &Header, file_len: u64) -> Option<u64> {
    let entries = (header.resources as u64).checked_add(1)?;
    let table = entries
        .checked_mul(ENTRY_SIZE as u64)?
        .checked_add((header.aliases as u64).checked_mul(ALIAS_SIZE as u64)?)?;
    let end = (header.header_len as u64).checked_add(table)?;
    (end <= file_len).then_some(end)
}

/// The format this path and head name, if any.
///
/// Detection is deliberately strict: the header must parse, the tables must fit in the file, and
/// every table entry visible in `head` must point at resource data in order with strictly
/// increasing resource ids. That keeps arbitrary files and Unreal's footer-based `.pak` archives
/// from being mistaken for a DataPack.
pub fn signature(path: &Path, head: &[u8]) -> Option<Format> {
    let header = parse_header(head)?;
    if header.resources == 0 {
        return None;
    }

    let file_len = std::fs::metadata(path).ok()?.len();
    let table_end = table_end(&header, file_len)?;
    let data_start = header.header_len;

    let visible_resources = (head.len().saturating_sub(data_start) / ENTRY_SIZE)
        .min(header.resources + 1);
    if visible_resources == 0 {
        return None;
    }

    let mut previous_id = None;
    let mut previous_offset = None;
    for index in 0..visible_resources {
        let at = data_start + index * ENTRY_SIZE;
        let id = u16::from_le_bytes(head[at..at + 2].try_into().ok()?);
        let offset = u32::from_le_bytes(head[at + 2..at + 6].try_into().ok()?) as u64;

        if offset < table_end || offset > file_len {
            return None;
        }
        if previous_offset.is_some_and(|previous| offset < previous) {
            return None;
        }
        previous_offset = Some(offset);

        if index < header.resources {
            if previous_id.is_some_and(|previous| id <= previous) {
                return None;
            }
            previous_id = Some(id);
        }
    }

    let alias_start = data_start + (header.resources + 1) * ENTRY_SIZE;
    let visible_aliases = (head.len().saturating_sub(alias_start) / ALIAS_SIZE).min(header.aliases);
    for index in 0..visible_aliases {
        let at = alias_start + index * ALIAS_SIZE;
        let entry_index = u16::from_le_bytes(head[at + 2..at + 4].try_into().ok()?) as usize;
        if entry_index >= header.resources {
            return None;
        }
    }

    Some(Format::ChromiumPak)
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();

    let mut prefix = Vec::with_capacity(HEADER_V5);
    (&file).take(HEADER_V5 as u64).read_to_end(&mut prefix)?;
    let header = parse_header(&prefix)
        .ok_or_else(|| damaged("the file does not start with a Chromium data pack header"))?;
    let table_end = table_end(&header, file_len).ok_or_else(|| {
        damaged("the Chromium data pack tables extend past the end of the file")
    })?;

    let entry_count = header.resources + 1;
    let resource_table_len = entry_count * ENTRY_SIZE;
    let mut table = vec![0u8; resource_table_len];
    file.seek(SeekFrom::Start(header.header_len as u64))?;
    read_exact_damaged(
        &mut file,
        &mut table,
        "the Chromium data pack resource table is truncated",
    )?;

    let mut ids = Vec::with_capacity(header.resources);
    let mut offsets = Vec::with_capacity(entry_count);
    for index in 0..entry_count {
        let at = index * ENTRY_SIZE;
        let id = u16::from_le_bytes(table[at..at + 2].try_into().expect("two bytes"));
        let offset = u32::from_le_bytes(table[at + 2..at + 6].try_into().expect("four bytes")) as u64;

        if offset < table_end || offset > file_len {
            return Err(damaged(format!(
                "the Chromium data pack entry {index} offset {offset} is outside the resource data"
            )));
        }
        if offsets.last().is_some_and(|&previous| offset < previous) {
            return Err(damaged(format!(
                "the Chromium data pack entry {index} is out of order"
            )));
        }
        if index < header.resources {
            if ids.last().is_some_and(|&previous| id <= previous) {
                return Err(damaged(
                    "the Chromium data pack resource ids are not strictly increasing",
                ));
            }
            ids.push(id);
        }
        offsets.push(offset);
    }

    if header.aliases > 0 {
        let alias_len = header.aliases * ALIAS_SIZE;
        let mut aliases = vec![0u8; alias_len];
        file.seek(SeekFrom::Start(header.header_len as u64 + resource_table_len as u64))?;
        read_exact_damaged(
            &mut file,
            &mut aliases,
            "the Chromium data pack alias table is truncated",
        )?;
        for index in 0..header.aliases {
            let at = index * ALIAS_SIZE;
            let entry_index =
                u16::from_le_bytes(aliases[at + 2..at + 4].try_into().expect("two bytes")) as usize;
            if entry_index >= header.resources {
                return Err(damaged(format!(
                    "the Chromium data pack alias {index} points past the resource table"
                )));
            }
        }
    }

    let mut entries = Vec::with_capacity(header.resources);
    let mut members = Vec::with_capacity(header.resources);
    for index in 0..header.resources {
        let offset = offsets[index];
        let size = offsets[index + 1] - offset;
        let extension = sniff(&mut file, offset, size)?;
        let name = format!("resource-{:05}{extension}", ids[index]);
        entries.push(Entry {
            index,
            name,
            is_directory: false,
            size,
            compressed: size,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified: None,
            attributes: 0,
        });
        members.push(Member { offset, size });
    }

    Ok(Box::new(ChromiumPak {
        file,
        entries,
        members,
    }))
}

/// One member's position, parallel to the public [`Entry`] list.
struct Member {
    offset: u64,
    size: u64,
}

struct ChromiumPak {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for ChromiumPak {
    fn format(&self) -> Format {
        Format::ChromiumPak
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        let (offset, size) = (member.offset, member.size);
        if size == 0 {
            return Ok(());
        }
        self.file.seek(SeekFrom::Start(offset))?;
        copy_exact(&mut self.file, size, out)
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
        let at = member
            .offset
            .checked_add(offset)
            .ok_or_else(|| damaged("the Chromium data pack member range overflows"))?;
        self.file.seek(SeekFrom::Start(at))?;
        copy_exact(&mut self.file, want, out)
    }
}

/// Infers a useful extension from the first bytes of a resource, or `.bin` when no signature fits.
fn sniff(file: &mut File, offset: u64, size: u64) -> Result<&'static str> {
    let take = size.min(SNIFF as u64) as usize;
    if take == 0 {
        return Ok(".bin");
    }

    let mut bytes = [0u8; SNIFF];
    file.seek(SeekFrom::Start(offset))?;
    read_exact_damaged(
        file,
        &mut bytes[..take],
        "a Chromium data pack resource ends before its recorded length",
    )?;
    Ok(extension_of(&bytes[..take]))
}

fn extension_of(bytes: &[u8]) -> &'static str {
    if bytes.starts_with(b"\x89PNG\r\n\x1a\n") {
        return ".png";
    }
    if bytes.starts_with(&[0xFF, 0xD8, 0xFF]) {
        return ".jpg";
    }
    if bytes.starts_with(b"GIF87a") || bytes.starts_with(b"GIF89a") {
        return ".gif";
    }
    if bytes.len() >= 12 && &bytes[..4] == b"RIFF" && &bytes[8..12] == b"WEBP" {
        return ".webp";
    }
    if bytes.len() >= 14
        && &bytes[..2] == b"BM"
        && bytes[6..10].iter().all(|&byte| byte == 0)
    {
        return ".bmp";
    }
    if bytes.starts_with(&[0, 0, 1, 0]) {
        return ".ico";
    }
    if bytes.starts_with(&[0x1F, 0x8B]) {
        return ".gz";
    }
    if bytes.starts_with(b"%PDF-") {
        return ".pdf";
    }
    if bytes.starts_with(b"PK\x03\x04") {
        return ".zip";
    }

    let trimmed = trim_ascii_start(bytes);
    if trimmed.first().is_some_and(|&byte| byte == b'{' || byte == b'[')
        && trimmed.iter().all(|&byte| is_text_byte(byte))
    {
        return ".json";
    }
    if starts_with_ignore_ascii_case(trimmed, b"<!doctype html")
        || starts_with_ignore_ascii_case(trimmed, b"<html")
        || starts_with_ignore_ascii_case(trimmed, b"<?xml")
    {
        return ".html";
    }
    if !bytes.is_empty() && bytes.iter().all(|&byte| is_text_byte(byte)) {
        return ".txt";
    }
    ".bin"
}

fn trim_ascii_start(bytes: &[u8]) -> &[u8] {
    let start = bytes
        .iter()
        .position(|&byte| !matches!(byte, b' ' | b'\t' | b'\r' | b'\n'))
        .unwrap_or(bytes.len());
    &bytes[start..]
}

fn starts_with_ignore_ascii_case(bytes: &[u8], prefix: &[u8]) -> bool {
    bytes
        .get(..prefix.len())
        .is_some_and(|start| start.eq_ignore_ascii_case(prefix))
}

fn is_text_byte(byte: u8) -> bool {
    matches!(byte, b'\t' | b'\n' | b'\r') || (0x20..=0x7E).contains(&byte)
}

fn copy_exact(source: &mut File, want: u64, out: &mut dyn Write) -> Result<()> {
    let mut limited = source.take(want);
    let copied = io::copy(&mut limited, out)?;
    if copied != want {
        return Err(damaged("the Chromium data pack ends inside a resource"));
    }
    Ok(())
}

fn read_exact_damaged(file: &mut File, buffer: &mut [u8], what: &'static str) -> Result<()> {
    file.read_exact(buffer).map_err(|error| match error.kind() {
        io::ErrorKind::UnexpectedEof => damaged(what),
        _ => Error::Io(error),
    })
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}
