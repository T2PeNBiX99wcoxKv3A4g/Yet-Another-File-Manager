//! Godot Engine PCK packages.
//!
//! A PCK stores a directory of paths, offsets, sizes, MD5 digests and flags followed by the member
//! bytes. Two directory layouts are supported, read-only:
//!
//! * Format version 1 (Godot 3): a `GDPC` header with the engine version, 64 reserved bytes and a
//!   file count, then entries of path, 64-bit offset, 64-bit size and MD5.
//! * Format version 2 (Godot 4): the same header adds pack flags (encrypted directory, relative
//!   file base), a 64-bit file base offset, and each entry adds a 32-bit flags word.
//!
//! A standalone PCK begins with `GDPC`. A PCK embedded at the end of an executable or another
//! container is found through the trailing 12-byte trailer (`u64` pack size followed by `GDPC`).
//! Members are stored uncompressed ([`Method::Store`]). Encrypted directories are refused when
//! opening; encrypted members are listed with `encrypted` set and refused when extracted. Unknown
//! pack or member flags are refused rather than guessed at. MD5 digests are recorded by the format
//! but are not verified.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// `GDPC` little-endian bytes as they appear on disk.
const MAGIC: [u8; 4] = *b"GDPC";
/// Version 1 header: magic, format, engine version (3 words), 16 reserved words, file count.
const V1_HEADER: u64 = 4 + 4 + 12 + 64 + 4;
/// Version 2 header: version 1's magic/version/engine words plus flags, file base, reserved, count.
const V2_HEADER: u64 = 4 + 4 + 12 + 4 + 8 + 64 + 4;
/// The trailing 12 bytes of a self-contained executable: pack size and a final `GDPC` marker.
const TRAILER: u64 = 12;

const PACK_DIR_ENCRYPTED: u32 = 1 << 0;
const PACK_REL_FILEBASE: u32 = 1 << 1;
const PACK_FLAGS_KNOWN: u32 = PACK_DIR_ENCRYPTED | PACK_REL_FILEBASE;
const FILE_ENCRYPTED: u32 = 1 << 0;

/// Limits that keep a damaged header or directory from asking for unbounded memory.
const MAX_FILE_COUNT: u32 = 4_000_000;
const MAX_PATH_LEN: u32 = 1 << 20;
const CHUNK: usize = 64 * 1024;

/// The format this path and head name, if any.
///
/// Detection is deliberately strict: the file must start with `GDPC`, carry format version 1 or 2,
/// and the head must already contain the whole fixed header. Embedded packs are not named here
/// because their header is not at the start of the file; `.pck` still reaches [`open`] through the
/// extension fallback.
pub fn signature(_path: &Path, head: &[u8]) -> Option<Format> {
    if head.get(..4)? != MAGIC {
        return None;
    }
    let version = u32::from_le_bytes(head.get(4..8)?.try_into().ok()?);
    let header_len = match version {
        1 => V1_HEADER,
        2 => V2_HEADER,
        _ => return None,
    };
    (head.len() as u64 >= header_len).then_some(Format::GodotPck)
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    let (pck_start, pck_end) = locate_pack(&mut file, file_len)?;

    if pck_end.checked_sub(pck_start).unwrap_or(0) < 8 {
        return Err(Error::Damaged(
            "the Godot PCK header is truncated".to_string(),
        ));
    }
    file.seek(SeekFrom::Start(pck_start))?;
    let mut magic = [0u8; 4];
    read_exact_damaged(&mut file, &mut magic, "the Godot PCK header is truncated")?;
    if magic != MAGIC {
        return Err(Error::Damaged(
            "the file does not start with a Godot PCK signature".to_string(),
        ));
    }

    let version = read_u32(&mut file, "the Godot PCK header is truncated")?;
    let (_major, _minor, _patch) = match version {
        1 | 2 => (
            read_u32(&mut file, "the Godot PCK header is truncated")?,
            read_u32(&mut file, "the Godot PCK header is truncated")?,
            read_u32(&mut file, "the Godot PCK header is truncated")?,
        ),
        other => {
            return Err(Error::Unsupported(format!(
                "Godot PCK format version {other}"
            )));
        }
    };

    let expected_header = if version == 1 { V1_HEADER } else { V2_HEADER };
    if pck_start
        .checked_add(expected_header)
        .map_or(true, |end| end > pck_end)
    {
        return Err(Error::Damaged(
            "the Godot PCK header is truncated".to_string(),
        ));
    }

    let (file_base, file_count) = if version == 1 {
        skip_exact(&mut file, 64, "the Godot PCK header is truncated")?;
        (0u64, read_u32(&mut file, "the Godot PCK header is truncated")?)
    } else {
        let pack_flags = read_u32(&mut file, "the Godot PCK header is truncated")?;
        let stored_base = read_u64(&mut file, "the Godot PCK header is truncated")?;
        if pack_flags & PACK_DIR_ENCRYPTED != 0 {
            return Err(Error::Unsupported(
                "encrypted Godot PCK directory".to_string(),
            ));
        }
        if pack_flags & !PACK_FLAGS_KNOWN != 0 {
            return Err(Error::Unsupported(format!(
                "Godot PCK pack flags 0x{pack_flags:08x}"
            )));
        }
        skip_exact(&mut file, 64, "the Godot PCK header is truncated")?;
        let count = read_u32(&mut file, "the Godot PCK header is truncated")?;
        let base = if pack_flags & PACK_REL_FILEBASE != 0 {
            pck_start.checked_add(stored_base).ok_or_else(|| {
                Error::Damaged("the Godot PCK file base offset overflows".to_string())
            })?
        } else {
            stored_base
        };
        (base, count)
    };

    if file_count > MAX_FILE_COUNT {
        return Err(Error::Damaged(format!(
            "the Godot PCK claims {file_count} files, which is too many"
        )));
    }

    let mut entries = Vec::with_capacity(file_count.min(1024) as usize);
    let mut members = Vec::with_capacity(file_count.min(1024) as usize);
    for _ in 0..file_count {
        let path_len = read_u32_within(
            &mut file,
            pck_end,
            "the Godot PCK directory is truncated",
        )?;
        if path_len > MAX_PATH_LEN {
            return Err(Error::Damaged(
                "the Godot PCK member path is too long".to_string(),
            ));
        }
        ensure_within(&mut file, u64::from(path_len), pck_end, "the Godot PCK directory is truncated")?;
        let mut path_bytes = vec![0u8; path_len as usize];
        read_exact_damaged(
            &mut file,
            &mut path_bytes,
            "the Godot PCK directory is truncated",
        )?;
        let name = decode_path(&path_bytes)?;

        let stored_ofs = read_u64_within(
            &mut file,
            pck_end,
            "the Godot PCK directory is truncated",
        )?;
        let size = read_u64_within(
            &mut file,
            pck_end,
            "the Godot PCK directory is truncated",
        )?;
        ensure_within(&mut file, 16, pck_end, "the Godot PCK directory is truncated")?;
        skip_exact(&mut file, 16, "the Godot PCK directory is truncated")?;

        let mut encrypted = false;
        if version >= 2 {
            let flags = read_u32_within(
                &mut file,
                pck_end,
                "the Godot PCK directory is truncated",
            )?;
            encrypted = flags & FILE_ENCRYPTED != 0;
            let known = FILE_ENCRYPTED;
            if flags & !known != 0 {
                return Err(Error::Unsupported(format!(
                    "Godot PCK member {name} uses unsupported flags 0x{:08x}",
                    flags & !known
                )));
            }
        }

        let offset = file_base.checked_add(stored_ofs).ok_or_else(|| {
            Error::Damaged(format!("the Godot PCK member {name} offset overflows"))
        })?;
        validate_member(offset, size, pck_end, &name)?;

        let index = entries.len();
        entries.push(Entry {
            index,
            name,
            is_directory: false,
            size,
            compressed: size,
            crc32: 0,
            method: Method::Store,
            encrypted,
            modified: None,
            attributes: 0,
        });
        members.push(Member {
            offset,
            size,
            encrypted,
        });
    }

    Ok(Box::new(GodotArchive {
        file,
        entries,
        members,
    }))
}

/// Finds the pack's `[start, end)` byte range in `file`: either a standalone pack at offset zero or
/// an embedded pack located through the trailing 12-byte size + `GDPC` trailer.
fn locate_pack(file: &mut File, file_len: u64) -> Result<(u64, u64)> {
    if file_len >= 4 {
        file.seek(SeekFrom::Start(0))?;
        let mut magic = [0u8; 4];
        read_exact_damaged(file, &mut magic, "the Godot PCK header is truncated")?;
        if magic == MAGIC {
            return Ok((0, file_len));
        }
    }

    if file_len >= TRAILER {
        file.seek(SeekFrom::Start(file_len - TRAILER))?;
        let mut tail = [0u8; 12];
        read_exact_damaged(file, &mut tail, "the Godot PCK trailer is truncated")?;
        if tail[8..12] == MAGIC {
            let size = u64::from_le_bytes(tail[..8].try_into().unwrap_or([0; 8]));
            let footer_start = file_len - TRAILER;
            let start = footer_start.checked_sub(size).ok_or_else(|| {
                Error::Damaged("the embedded Godot PCK size exceeds the file".to_string())
            })?;
            if size < 8 || start.checked_add(4).map_or(true, |end| end > footer_start) {
                return Err(Error::Damaged(
                    "the embedded Godot PCK size is invalid".to_string(),
                ));
            }
            file.seek(SeekFrom::Start(start))?;
            let mut magic = [0u8; 4];
            read_exact_damaged(file, &mut magic, "the embedded Godot PCK header is truncated")?;
            if magic != MAGIC {
                return Err(Error::Damaged(
                    "the embedded Godot PCK does not start with a GDPC signature".to_string(),
                ));
            }
            return Ok((start, footer_start));
        }
    }

    Err(Error::Damaged(
        "the file does not start with a Godot PCK signature and has no embedded PCK trailer"
            .to_string(),
    ))
}

fn validate_member(offset: u64, size: u64, limit: u64, name: &str) -> Result<()> {
    if offset > limit || size > limit - offset {
        return Err(Error::Damaged(format!(
            "the Godot PCK member {name} lies outside the package"
        )));
    }
    Ok(())
}

fn decode_path(bytes: &[u8]) -> Result<String> {
    let end = bytes.iter().position(|byte| *byte == 0).unwrap_or(bytes.len());
    let text = String::from_utf8_lossy(&bytes[..end]);
    let mut path = text.replace('\\', "/");
    if let Some(rest) = path.strip_prefix("res://") {
        path = rest.to_string();
    }
    let path = path.trim_start_matches('/');
    if path.is_empty() {
        return Err(Error::Damaged(
            "the Godot PCK directory contains an empty path".to_string(),
        ));
    }
    Ok(path.to_string())
}

fn read_exact_damaged(file: &mut File, buf: &mut [u8], what: &str) -> Result<()> {
    file.read_exact(buf).map_err(|error| match error.kind() {
        io::ErrorKind::UnexpectedEof => Error::Damaged(what.to_string()),
        _ => Error::Io(error),
    })
}

fn read_u32(file: &mut File, what: &str) -> Result<u32> {
    let mut buf = [0u8; 4];
    read_exact_damaged(file, &mut buf, what)?;
    Ok(u32::from_le_bytes(buf))
}

fn read_u64(file: &mut File, what: &str) -> Result<u64> {
    let mut buf = [0u8; 8];
    read_exact_damaged(file, &mut buf, what)?;
    Ok(u64::from_le_bytes(buf))
}

fn skip_exact(file: &mut File, len: usize, what: &str) -> Result<()> {
    let mut remaining = len;
    let mut buffer = [0u8; 64];
    while remaining > 0 {
        let take = remaining.min(buffer.len());
        read_exact_damaged(file, &mut buffer[..take], what)?;
        remaining -= take;
    }
    Ok(())
}

fn ensure_within(file: &mut File, len: u64, limit: u64, what: &str) -> Result<()> {
    let pos = file.stream_position()?;
    let end = pos
        .checked_add(len)
        .ok_or_else(|| Error::Damaged(what.to_string()))?;
    if end > limit {
        return Err(Error::Damaged(what.to_string()));
    }
    Ok(())
}

fn read_u32_within(file: &mut File, limit: u64, what: &str) -> Result<u32> {
    ensure_within(file, 4, limit, what)?;
    read_u32(file, what)
}

fn read_u64_within(file: &mut File, limit: u64, what: &str) -> Result<u64> {
    ensure_within(file, 8, limit, what)?;
    read_u64(file, what)
}

struct Member {
    offset: u64,
    size: u64,
    encrypted: bool,
}

struct GodotArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl GodotArchive {
    fn copy(&mut self, start: u64, mut length: u64, out: &mut dyn Write) -> Result<()> {
        if length == 0 {
            return Ok(());
        }
        self.file.seek(SeekFrom::Start(start))?;
        let mut buffer = [0u8; CHUNK];
        while length > 0 {
            let want = length.min(buffer.len() as u64) as usize;
            let read = self.file.read(&mut buffer[..want])?;
            if read == 0 {
                return Err(Error::Damaged(
                    "the Godot PCK data ended before the member was complete".to_string(),
                ));
            }
            out.write_all(&buffer[..read])?;
            length -= read as u64;
        }
        Ok(())
    }
}

impl Archive for GodotArchive {
    fn format(&self) -> Format {
        Format::GodotPck
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let Some(member) = self.members.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        if member.encrypted {
            return Err(Error::Unsupported(
                "encrypted Godot PCK member".to_string(),
            ));
        }
        let (offset, size) = (member.offset, member.size);
        self.copy(offset, size, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let Some(entry) = self.entries.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        if self.members[index].encrypted {
            return Err(Error::Unsupported(
                "encrypted Godot PCK member".to_string(),
            ));
        }
        let size = entry.size;
        if offset >= size || len == 0 {
            return Ok(());
        }
        let want = (size - offset).min(len as u64);
        let start = self.members[index]
            .offset
            .checked_add(offset)
            .ok_or_else(|| Error::Damaged("the Godot PCK member range overflows".to_string()))?;
        self.copy(start, want, out)
    }
}
