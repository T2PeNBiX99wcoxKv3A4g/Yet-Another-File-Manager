//! KiriKiri XP3 archives.
//!
//! An XP3 file starts with an eleven-byte signature and a pointer to its index. Version 2
//! archives put a small indirect descriptor at that pointer (`0x80` followed by the real index
//! pointer nine bytes later). The index itself is either a raw or zlib-compressed chunk stream.
//! Every root `File` chunk holds sections: `info` (flags, sizes and a UTF-16LE path), `segm`
//! (28-byte segment records with the compression method, file offset and sizes), `adlr` (the
//! Adler-32 of the unpacked bytes) and optionally `time`.
//!
//! Segments are stored raw, zlib-compressed or, in a few variants, bzip2-compressed; an entry
//! may be split across several segments. Entry-level encryption is marked by a non-zero `info`
//! flags word, but the filter itself lives in the game executable or a plugin, so encrypted
//! entries are listed and rejected with [`Error::Unsupported`] when extracted.
//!
//! Besides the plain index, several common index obfuscations are recognised by validating the
//! decoded chunk stream: a single-byte XOR over the whole index block (including the header),
//! and a payload-only XOR (commonly `0xFF` or the MSB `0x80`) behind a flag whose method bits
//! say raw or zlib.
//!
//! An XP3 archive can also be embedded after the header of an executable or wrapper file. When
//! the signature is not at offset zero, the start of the archive is found by scanning a bounded
//! prefix of the file; every pointer and segment offset in the archive is then relative to that
//! archive base.

use std::collections::HashSet;
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use bzip2::read::BzDecoder;
use flate2::read::ZlibDecoder;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const MAGIC: &[u8; 11] = b"XP3\r\n \n\x1A\x8B\x67\x01";
const HEADER_LEN: u64 = 19;
const MAX_INDEX_SIZE: u64 = 256 << 20;
const MAX_CHUNKS: usize = 1_000_000;
const MAX_ENTRIES: usize = 1_000_000;
const MAX_RANGE_CACHE_BYTES: u64 = 32 << 20;
/// How far into a wrapper file an embedded XP3 signature is searched for.
const MAX_EMBEDDED_SCAN: u64 = 64 << 20;
const SCAN_BLOCK: usize = 1 << 20;

/// The format this path and head name, if any.
pub fn signature(_path: &Path, head: &[u8]) -> Option<Format> {
    head.starts_with(MAGIC).then_some(Format::Xp3)
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let (entries, members) = parse_archive(&mut file, length)?;
    Ok(Box::new(Xp3Archive {
        file,
        entries,
        members,
        cache: None,
    }))
}

/// Whether any decoded member info section carries a non-zero encryption flag.
pub fn probe_encryption(path: &Path, _options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let (entries, _members) = parse_archive(&mut file, length)?;
    Ok(entries.iter().any(|entry| entry.encrypted))
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum SegmentMethod {
    Store,
    Zlib,
    Bzip2,
    Other(u32),
}

#[derive(Clone, Debug)]
struct Segment {
    method: SegmentMethod,
    offset: u64,
    original: u64,
    stored: u64,
}

#[derive(Clone, Debug)]
struct Member {
    segments: Vec<Segment>,
    adler: Option<u32>,
    encrypted: bool,
    size: u64,
}

struct Xp3Archive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
    /// At most one decompressed entry is kept for range reads of compressed members.
    cache: Option<(usize, Vec<u8>)>,
}

impl Archive for Xp3Archive {
    fn format(&self) -> Format {
        Format::Xp3
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = self.member(index)?;
        reject_unsupported(&member)?;

        let mut adler = Adler32::new();
        for segment in &member.segments {
            self.file.seek(SeekFrom::Start(segment.offset))?;
            let limited = (&mut self.file).take(segment.stored);
            match segment.method {
                SegmentMethod::Store => pump(
                    limited,
                    segment.original,
                    out,
                    Some(&mut adler),
                    "an XP3 segment",
                )?,
                SegmentMethod::Zlib => pump(
                    ZlibDecoder::new(limited),
                    segment.original,
                    out,
                    Some(&mut adler),
                    "a zlib-compressed XP3 segment",
                )?,
                SegmentMethod::Bzip2 => pump(
                    BzDecoder::new(limited),
                    segment.original,
                    out,
                    Some(&mut adler),
                    "a bzip2-compressed XP3 segment",
                )?,
                SegmentMethod::Other(code) => {
                    return Err(Error::Unsupported(format!(
                        "XP3 segment compression method {code:#x} is not supported"
                    )));
                }
            }
        }

        if let Some(expected) = member.adler {
            if adler.finish() != expected {
                return Err(damaged(
                    "the unpacked XP3 entry does not match its adler-32 checksum",
                ));
            }
        }
        Ok(())
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = self.member(index)?;
        reject_unsupported(&member)?;
        if offset >= member.size || len == 0 {
            return Ok(());
        }
        let want = u64::try_from(len)
            .unwrap_or(u64::MAX)
            .min(member.size - offset);

        if member
            .segments
            .iter()
            .any(|segment| !matches!(segment.method, SegmentMethod::Store))
        {
            if member.size > MAX_RANGE_CACHE_BYTES {
                return extract_range_streaming(&mut self.file, &member, offset, want, out);
            }
            if self
                .cache
                .as_ref()
                .is_none_or(|(cached, _)| *cached != index)
            {
                let capacity = usize::try_from(member.size)
                    .map_err(|_| damaged("an XP3 entry is too large for this machine"))?;
                let mut data = Vec::new();
                data.try_reserve_exact(capacity)
                    .map_err(|_| damaged("an XP3 entry is too large to hold in memory"))?;
                self.extract(index, &mut data)?;
                if data.len() as u64 != member.size {
                    return Err(damaged(
                        "a decompressed XP3 entry is shorter than its index declares",
                    ));
                }
                self.cache = Some((index, data));
            }
            let (_, data) = self
                .cache
                .as_ref()
                .ok_or_else(|| damaged("the XP3 range cache is empty"))?;
            let start = usize::try_from(offset)
                .map_err(|_| damaged("an XP3 range starts beyond this machine's address space"))?;
            let count = usize::try_from(want).map_err(|_| damaged("an XP3 range is too large"))?;
            let end = start
                .checked_add(count)
                .ok_or_else(|| damaged("an XP3 range overflows"))?;
            let slice = data
                .get(start..end)
                .ok_or_else(|| damaged("a decompressed XP3 entry is shorter than its index"))?;
            out.write_all(slice)?;
            return Ok(());
        }

        let end = offset
            .checked_add(want)
            .ok_or_else(|| damaged("an XP3 range overflows"))?;
        let mut logical = 0u64;
        let mut buffer = vec![0u8; 64 * 1024];
        for segment in &member.segments {
            let segment_end = logical
                .checked_add(segment.original)
                .ok_or_else(|| damaged("XP3 segment sizes overflow"))?;
            if segment_end > offset && logical < end {
                let from = offset.max(logical) - logical;
                let to = end.min(segment_end) - logical;
                let mut at = segment
                    .offset
                    .checked_add(from)
                    .ok_or_else(|| damaged("an XP3 segment offset overflows"))?;
                let mut left = to - from;
                while left > 0 {
                    let chunk = usize::try_from(left.min(buffer.len() as u64))
                        .map_err(|_| damaged("an XP3 range is too large"))?;
                    read_exact_at(&mut self.file, at, &mut buffer[..chunk])?;
                    out.write_all(&buffer[..chunk])?;
                    at += chunk as u64;
                    left -= chunk as u64;
                }
            }
            logical = segment_end;
            if logical >= end {
                break;
            }
        }
        if logical < end {
            return Err(damaged("an XP3 range runs past the segments of its entry"));
        }
        Ok(())
    }
}

impl Xp3Archive {
    fn member(&self, index: usize) -> Result<Member> {
        self.members
            .get(index)
            .cloned()
            .ok_or_else(|| damaged(format!("there is no XP3 member {index}")))
    }
}

fn reject_unsupported(member: &Member) -> Result<()> {
    if member.encrypted {
        return Err(Error::Unsupported(
            "encrypted XP3 entries are not supported".to_string(),
        ));
    }
    if let Some(code) = member
        .segments
        .iter()
        .find_map(|segment| match segment.method {
            SegmentMethod::Other(code) => Some(code),
            _ => None,
        })
    {
        return Err(Error::Unsupported(format!(
            "XP3 segment compression method {code:#x} is not supported"
        )));
    }
    Ok(())
}

fn pump<R: Read>(
    mut reader: R,
    expected: u64,
    out: &mut dyn Write,
    mut adler: Option<&mut Adler32>,
    what: &str,
) -> Result<()> {
    let mut buffer = vec![0u8; 64 * 1024];
    let mut total = 0u64;
    loop {
        let read = match reader.read(&mut buffer) {
            Ok(0) => break,
            Ok(read) => read,
            Err(error) => return Err(damaged(format!("{what} is damaged: {error}"))),
        };
        total = total
            .checked_add(read as u64)
            .ok_or_else(|| damaged(format!("{what} expands past its declared size")))?;
        if total > expected {
            return Err(damaged(format!(
                "{what} expands past its declared {expected} bytes"
            )));
        }
        if let Some(adler) = adler.as_mut() {
            adler.update(&buffer[..read]);
        }
        out.write_all(&buffer[..read])?;
    }
    if total != expected {
        return Err(damaged(format!(
            "{what} ended at {total} bytes, expected {expected}"
        )));
    }
    Ok(())
}

/// Reads a range from a large compressed entry without buffering the whole decompressed member.
///
/// Each compressed segment that overlaps the range is decompressed from its own start while the
/// bytes before the requested part are discarded, so memory stays bounded by the fixed buffers.
fn extract_range_streaming(
    file: &mut File,
    member: &Member,
    offset: u64,
    want: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let end = offset
        .checked_add(want)
        .ok_or_else(|| damaged("an XP3 range overflows"))?;
    let mut logical = 0u64;
    let mut buffer = vec![0u8; 64 * 1024];
    for segment in &member.segments {
        let segment_end = logical
            .checked_add(segment.original)
            .ok_or_else(|| damaged("XP3 segment sizes overflow"))?;
        if segment_end > offset && logical < end {
            let from = offset.max(logical) - logical;
            let to = end.min(segment_end) - logical;
            let take = to - from;
            match segment.method {
                SegmentMethod::Store => {
                    let mut at = segment
                        .offset
                        .checked_add(from)
                        .ok_or_else(|| damaged("an XP3 segment offset overflows"))?;
                    let mut left = take;
                    while left > 0 {
                        let chunk = usize::try_from(left.min(buffer.len() as u64))
                            .map_err(|_| damaged("an XP3 range is too large"))?;
                        read_exact_at(file, at, &mut buffer[..chunk])?;
                        out.write_all(&buffer[..chunk])?;
                        at += chunk as u64;
                        left -= chunk as u64;
                    }
                }
                SegmentMethod::Zlib => {
                    file.seek(SeekFrom::Start(segment.offset))?;
                    let limited = (&mut *file).take(segment.stored);
                    pump_range(
                        ZlibDecoder::new(limited),
                        from,
                        take,
                        segment.original,
                        out,
                        "a zlib-compressed XP3 segment",
                    )?;
                }
                SegmentMethod::Bzip2 => {
                    file.seek(SeekFrom::Start(segment.offset))?;
                    let limited = (&mut *file).take(segment.stored);
                    pump_range(
                        BzDecoder::new(limited),
                        from,
                        take,
                        segment.original,
                        out,
                        "a bzip2-compressed XP3 segment",
                    )?;
                }
                SegmentMethod::Other(code) => {
                    return Err(Error::Unsupported(format!(
                        "XP3 segment compression method {code:#x} is not supported"
                    )));
                }
            }
        }
        logical = segment_end;
        if logical >= end {
            break;
        }
    }
    if logical < end {
        return Err(damaged("an XP3 range runs past the segments of its entry"));
    }
    Ok(())
}

/// Streams one compressed segment, discarding `skip` bytes and writing the next `take` bytes.
fn pump_range<R: Read>(
    mut reader: R,
    skip: u64,
    take: u64,
    expected: u64,
    out: &mut dyn Write,
    what: &str,
) -> Result<()> {
    let needed = skip
        .checked_add(take)
        .ok_or_else(|| damaged(format!("{what} range overflows")))?;
    if needed > expected {
        return Err(damaged(format!(
            "{what} range lies past its declared {expected} bytes"
        )));
    }
    let mut buffer = vec![0u8; 64 * 1024];
    let mut skip_left = skip;
    let mut take_left = take;
    let mut total = 0u64;
    while take_left > 0 {
        let read = match reader.read(&mut buffer) {
            Ok(0) => {
                return Err(damaged(format!(
                    "{what} ended before the requested range was reached"
                )))
            }
            Ok(read) => read,
            Err(error) => return Err(damaged(format!("{what} is damaged: {error}"))),
        };
        total = total
            .checked_add(read as u64)
            .ok_or_else(|| damaged(format!("{what} expands past its declared size")))?;
        if total > expected {
            return Err(damaged(format!(
                "{what} expands past its declared {expected} bytes"
            )));
        }
        let mut chunk = &buffer[..read];
        if skip_left > 0 {
            let dropped = skip_left.min(chunk.len() as u64) as usize;
            skip_left -= dropped as u64;
            chunk = &chunk[dropped..];
        }
        if take_left > 0 && !chunk.is_empty() {
            let count = (chunk.len() as u64).min(take_left) as usize;
            out.write_all(&chunk[..count])?;
            take_left -= count as u64;
        }
    }
    Ok(())
}

/// Parses the archive header and resolves the index, trying the plain and obfuscated layouts.
///
/// When the signature is not at offset zero, the file is scanned for the first valid embedded
/// XP3 archive within a bounded prefix; archive-relative pointers are resolved against its base.
fn parse_archive(file: &mut File, length: u64) -> Result<(Vec<Entry>, Vec<Member>)> {
    if length < HEADER_LEN {
        return Err(damaged("the file is too short to hold an XP3 header"));
    }
    let mut header = [0u8; HEADER_LEN as usize];
    read_exact_at(file, 0, &mut header)?;
    if &header[..11] == MAGIC.as_slice() {
        return parse_archive_at(file, length, 0, &header);
    }

    let max_start = length.saturating_sub(HEADER_LEN).min(MAX_EMBEDDED_SCAN);
    let overlap = MAGIC.len() - 1;
    let mut block = vec![0u8; SCAN_BLOCK + overlap];
    let mut first_error = None;
    let mut pos = 1u64;
    while pos <= max_start {
        let remaining = length.saturating_sub(pos);
        let want = usize::try_from(remaining.min((SCAN_BLOCK + overlap) as u64))
            .map_err(|_| damaged("the embedded XP3 scan window is too large"))?;
        read_exact_at(file, pos, &mut block[..want])?;
        let mut search = 0usize;
        while search < SCAN_BLOCK && search + MAGIC.len() <= want {
            let Some(found) = block[search..want]
                .windows(MAGIC.len())
                .position(|window| window == MAGIC.as_slice())
            else {
                break;
            };
            let in_block = search + found;
            if in_block >= SCAN_BLOCK {
                break;
            }
            let candidate = pos
                .checked_add(in_block as u64)
                .ok_or_else(|| damaged("an embedded XP3 offset overflows"))?;
            if candidate > max_start {
                break;
            }
            let mut embedded_header = [0u8; HEADER_LEN as usize];
            read_exact_at(file, candidate, &mut embedded_header)?;
            match parse_archive_at(file, length, candidate, &embedded_header) {
                Ok(parsed) => return Ok(parsed),
                Err(error) => {
                    if matches!(error, Error::Unsupported(_)) {
                        return Err(error);
                    }
                    if first_error.is_none() {
                        first_error = Some(error);
                    }
                }
            }
            search = in_block + 1;
            // The slice we read is still available after the candidate parse, but the file position
            // moved; read_exact_at seeks on every call and reuses the block below.
            read_exact_at(file, pos, &mut block[..want])?;
        }
        pos += SCAN_BLOCK as u64;
    }

    if let Some(error) = first_error {
        return Err(error);
    }
    Err(damaged("the file does not start with an XP3 signature"))
}

fn parse_archive_at(
    file: &mut File,
    length: u64,
    base: u64,
    header: &[u8; HEADER_LEN as usize],
) -> Result<(Vec<Entry>, Vec<Member>)> {
    let pointer = le_u64(&header[11..19]);
    if pointer < HEADER_LEN {
        return Err(damaged("the XP3 index offset lies outside the file"));
    }
    let pointer_abs = base
        .checked_add(pointer)
        .ok_or_else(|| damaged("the XP3 index offset overflows"))?;
    if pointer_abs >= length {
        return Err(damaged("the XP3 index offset lies outside the file"));
    }
    let index_offset = resolve_index_offset(file, length, base, pointer_abs)?;

    let available = usize::try_from((length - index_offset).min(17))
        .map_err(|_| damaged("the XP3 index header is too large"))?;
    let mut raw_header = vec![0u8; available];
    read_exact_at(file, index_offset, &mut raw_header)?;
    let raw_flag = raw_header[0];

    let mut direct_error = None;
    let mut other_error = None;
    for attempt in build_attempts(raw_flag) {
        let result = decode_attempt(file, length, index_offset, &raw_header, attempt)
            .and_then(|decoded| parse_index(&decoded, length, base));
        match result {
            Ok(parsed) => return Ok(parsed),
            Err(error) => {
                if attempt.direct {
                    direct_error = Some(error);
                } else if other_error.is_none() {
                    other_error = Some(error);
                }
            }
        }
    }

    if let Some(error) = direct_error {
        return Err(error);
    }
    if raw_flag != 0 && raw_flag != 1 && raw_flag != 0x80 && raw_flag != 0x81 {
        let method = raw_flag & 0x07;
        if raw_flag & !0x87 == 0 && method > 1 {
            return Err(Error::Unsupported(format!(
                "XP3 index compression method {method} is not supported"
            )));
        }
    }
    Err(other_error.unwrap_or_else(|| damaged("the XP3 index is damaged")))
}

/// Follows the version 2 `0x80` descriptor to the real index when present.
fn resolve_index_offset(file: &mut File, length: u64, base: u64, pointer: u64) -> Result<u64> {
    let Some(probe_end) = pointer.checked_add(17) else {
        return Ok(pointer);
    };
    if probe_end > length {
        return Ok(pointer);
    }
    let mut probe = [0u8; 17];
    read_exact_at(file, pointer, &mut probe)?;
    if probe[0..4] != [0x80, 0, 0, 0] {
        return Ok(pointer);
    }
    let real = le_u64(&probe[9..17]);
    if real < HEADER_LEN {
        return Err(damaged(
            "the XP3 version 2 index pointer lies outside the file",
        ));
    }
    let real_abs = base
        .checked_add(real)
        .ok_or_else(|| damaged("the XP3 version 2 index pointer overflows"))?;
    if real_abs >= length {
        return Err(damaged(
            "the XP3 version 2 index pointer lies outside the file",
        ));
    }
    Ok(real_abs)
}

#[derive(Clone, Copy)]
struct Attempt {
    whole_xor: Option<u8>,
    payload_xor: Option<u8>,
    method: Option<u8>,
    direct: bool,
}

fn build_attempts(raw_flag: u8) -> Vec<Attempt> {
    let mut attempts = Vec::new();
    if raw_flag == 0 || raw_flag == 1 {
        attempts.push(Attempt {
            whole_xor: None,
            payload_xor: None,
            method: Some(raw_flag),
            direct: true,
        });
        for key in [0xFFu8, 0x80u8] {
            attempts.push(Attempt {
                whole_xor: None,
                payload_xor: Some(key),
                method: Some(raw_flag),
                direct: false,
            });
        }
    } else {
        for key in [raw_flag, raw_flag ^ 1] {
            if !attempts
                .iter()
                .any(|attempt| attempt.whole_xor == Some(key))
            {
                attempts.push(Attempt {
                    whole_xor: Some(key),
                    payload_xor: None,
                    method: None,
                    direct: false,
                });
            }
        }
        let low = raw_flag & 0x07;
        if low <= 1 {
            for key in [0xFFu8, 0x80u8] {
                attempts.push(Attempt {
                    whole_xor: None,
                    payload_xor: Some(key),
                    method: Some(low),
                    direct: false,
                });
            }
        }
    }
    attempts
}

fn decode_attempt(
    file: &mut File,
    length: u64,
    offset: u64,
    raw_header: &[u8],
    attempt: Attempt,
) -> Result<Vec<u8>> {
    let flag = match attempt.whole_xor {
        Some(key) => raw_header[0] ^ key,
        None => raw_header[0],
    };
    let method = if attempt.whole_xor.is_some() {
        match flag {
            0 => 0u8,
            1 => 1u8,
            _ => {
                return Err(damaged(
                    "an obfuscated XP3 index does not decode to a known flag",
                ))
            }
        }
    } else {
        attempt
            .method
            .ok_or_else(|| damaged("the XP3 index method is not known"))?
    };
    let header_len = if method == 0 { 9usize } else { 17usize };
    if raw_header.len() < header_len {
        return Err(damaged("the XP3 index header is truncated"));
    }
    let key = attempt.whole_xor;
    let dec_u64 = |start: usize| -> u64 {
        let mut bytes = [0u8; 8];
        for (index, byte) in bytes.iter_mut().enumerate() {
            *byte = raw_header[start + index] ^ key.unwrap_or(0);
        }
        u64::from_le_bytes(bytes)
    };
    let stored = dec_u64(1);
    let (original, payload_offset) = if method == 0 {
        (stored, offset.checked_add(9))
    } else {
        (dec_u64(9), offset.checked_add(17))
    };
    let payload_offset =
        payload_offset.ok_or_else(|| damaged("the XP3 index payload offset overflows"))?;
    let payload_end = payload_offset
        .checked_add(stored)
        .ok_or_else(|| damaged("the XP3 index payload overflows"))?;
    if payload_end > length {
        return Err(damaged(
            "the XP3 index payload runs past the end of the file",
        ));
    }
    if stored > MAX_INDEX_SIZE || original > MAX_INDEX_SIZE {
        return Err(Error::Unsupported(format!(
            "a {}-byte XP3 index is larger than this reader supports",
            stored.max(original)
        )));
    }
    let stored_len = usize::try_from(stored)
        .map_err(|_| damaged("the XP3 index is too large for this machine"))?;
    let mut payload = Vec::new();
    payload
        .try_reserve_exact(stored_len)
        .map_err(|_| damaged("the XP3 index is too large to hold in memory"))?;
    payload.resize(stored_len, 0);
    if stored_len > 0 {
        read_exact_at(file, payload_offset, &mut payload)?;
    }

    if method == 0 {
        if let Some(key) = attempt.payload_xor.or(attempt.whole_xor) {
            for byte in &mut payload {
                *byte ^= key;
            }
        }
        return Ok(payload);
    }

    let expected = usize::try_from(original)
        .map_err(|_| damaged("the compressed XP3 index is too large for this machine"))?;
    if let Some(key) = attempt.payload_xor {
        match decode_zlib_exact(&payload, expected) {
            Ok(mut decoded) => {
                for byte in &mut decoded {
                    *byte ^= key;
                }
                return Ok(decoded);
            }
            Err(first_error) => {
                for byte in &mut payload {
                    *byte ^= key;
                }
                return decode_zlib_exact(&payload, expected).map_err(|_| first_error);
            }
        }
    }
    if let Some(key) = attempt.whole_xor {
        for byte in &mut payload {
            *byte ^= key;
        }
    }
    decode_zlib_exact(&payload, expected)
}

fn decode_zlib_exact(data: &[u8], expected: usize) -> Result<Vec<u8>> {
    let mut decoder = ZlibDecoder::new(data);
    let mut out = Vec::new();
    out.try_reserve_exact(expected)
        .map_err(|_| damaged("the compressed XP3 index is too large to hold in memory"))?;
    let mut buffer = [0u8; 16 * 1024];
    loop {
        let read = decoder
            .read(&mut buffer)
            .map_err(|error| damaged(format!("the compressed XP3 index is damaged: {error}")))?;
        if read == 0 {
            break;
        }
        if out
            .len()
            .checked_add(read)
            .is_none_or(|length| length > expected)
        {
            return Err(damaged(format!(
                "the compressed XP3 index expands past its declared {expected} bytes"
            )));
        }
        out.extend_from_slice(&buffer[..read]);
    }
    if out.len() != expected {
        return Err(damaged(format!(
            "the compressed XP3 index decompressed to {} bytes, expected {expected}",
            out.len()
        )));
    }
    Ok(out)
}

fn parse_index(decoded: &[u8], length: u64, base: u64) -> Result<(Vec<Entry>, Vec<Member>)> {
    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut used = HashSet::new();
    let mut pos = 0usize;
    let mut chunks = 0usize;
    while pos < decoded.len() {
        chunks += 1;
        if chunks > MAX_CHUNKS {
            return Err(damaged("the XP3 index holds implausibly many chunks"));
        }
        let (tag, body) = take_chunk(decoded, &mut pos, "index")?;
        if tag == b"File" {
            parse_file(body, length, base, &mut entries, &mut members, &mut used)?;
        }
        // Alternate-name chunks (`eliF`, `hnfn`) and vendor roots are skipped after framing.
    }
    Ok((entries, members))
}

fn take_chunk<'a>(data: &'a [u8], pos: &mut usize, what: &str) -> Result<(&'a [u8; 4], &'a [u8])> {
    if data.len() - *pos < 12 {
        return Err(damaged(format!(
            "the XP3 {what} ends inside a chunk header"
        )));
    }
    let tag: &[u8; 4] = data[*pos..*pos + 4]
        .try_into()
        .map_err(|_| damaged("an XP3 chunk tag is truncated"))?;
    let size = le_u64(&data[*pos + 4..*pos + 12]);
    let size = usize::try_from(size).map_err(|_| damaged("an XP3 chunk size is too large"))?;
    *pos += 12;
    let end = pos
        .checked_add(size)
        .ok_or_else(|| damaged("an XP3 chunk size overflows"))?;
    if end > data.len() {
        return Err(damaged(format!(
            "an XP3 {what} chunk runs past the end of its container"
        )));
    }
    let body = &data[*pos..end];
    *pos = end;
    Ok((tag, body))
}

struct InfoSection {
    flags: u32,
    original: u64,
    stored: u64,
    name: String,
}

fn parse_file(
    body: &[u8],
    length: u64,
    base: u64,
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
    used: &mut HashSet<String>,
) -> Result<()> {
    let mut info: Option<InfoSection> = None;
    let mut segments: Option<Vec<Segment>> = None;
    let mut adler: Option<u32> = None;
    let mut modified: Option<i64> = None;
    let mut pos = 0usize;
    while pos < body.len() {
        let (tag, section) = take_chunk(body, &mut pos, "File")?;
        match tag {
            b"info" => {
                if info.is_some() {
                    return Err(damaged("an XP3 File chunk has more than one info section"));
                }
                info = Some(parse_info(section)?);
            }
            b"segm" => {
                if segments.is_some() {
                    return Err(damaged("an XP3 File chunk has more than one segm section"));
                }
                segments = Some(parse_segments(section, length, base)?);
            }
            b"adlr" => {
                if section.len() != 4 {
                    return Err(damaged("an XP3 adlr section is not four bytes"));
                }
                adler = Some(le_u32(section));
            }
            b"time" => {
                if section.len() != 8 {
                    return Err(damaged("an XP3 time section is not eight bytes"));
                }
                let value = le_u64(section);
                modified = i64::try_from(value).ok();
            }
            _ => {}
        }
    }

    let info = info.ok_or_else(|| damaged("an XP3 File chunk has no info section"))?;
    let segments = segments.ok_or_else(|| damaged("an XP3 File chunk has no segm section"))?;
    if segments.is_empty() {
        return Err(damaged("an XP3 File entry has no segments"));
    }
    if entries.len() >= MAX_ENTRIES {
        return Err(damaged("the XP3 index lists implausibly many entries"));
    }

    let mut total_original = 0u64;
    let mut total_stored = 0u64;
    for segment in &segments {
        total_original = total_original
            .checked_add(segment.original)
            .ok_or_else(|| damaged("XP3 segment sizes overflow"))?;
        total_stored = total_stored
            .checked_add(segment.stored)
            .ok_or_else(|| damaged("XP3 segment sizes overflow"))?;
    }
    if total_original != info.original || total_stored != info.stored {
        return Err(damaged(format!(
            "the XP3 entry {:?} declares sizes that do not match its segments",
            info.name
        )));
    }

    let name = unique_name(info.name, used);
    let method = entry_method(&segments);
    let encrypted = info.flags != 0;
    entries.push(Entry {
        index: entries.len(),
        name,
        is_directory: false,
        size: info.original,
        compressed: info.stored,
        crc32: adler.unwrap_or(0),
        method,
        encrypted,
        modified,
        attributes: 0,
    });
    members.push(Member {
        segments,
        adler,
        encrypted,
        size: info.original,
    });
    Ok(())
}

fn parse_info(section: &[u8]) -> Result<InfoSection> {
    if section.len() < 22 {
        return Err(damaged("an XP3 info section is too short"));
    }
    let flags = le_u32(&section[0..4]);
    let original = le_u64(&section[4..12]);
    let stored = le_u64(&section[12..20]);
    let chars = usize::from(le_u16(&section[20..22]));
    let name_bytes = chars
        .checked_mul(2)
        .ok_or_else(|| damaged("an XP3 info name length overflows"))?;
    let name_end = 22usize
        .checked_add(name_bytes)
        .ok_or_else(|| damaged("an XP3 info name length overflows"))?;
    if name_end > section.len() {
        return Err(damaged("an XP3 info name runs past its section"));
    }
    let units: Vec<u16> = section[22..name_end]
        .chunks_exact(2)
        .map(|pair| u16::from_le_bytes([pair[0], pair[1]]))
        .collect();
    let text = String::from_utf16(&units)
        .map_err(|_| damaged("an XP3 entry name is not valid UTF-16LE"))?;
    let text = text.trim_end_matches('\0');
    let name = normalize_path(text).ok_or_else(|| damaged("an XP3 entry has an empty name"))?;
    Ok(InfoSection {
        flags,
        original,
        stored,
        name,
    })
}

fn parse_segments(section: &[u8], length: u64, base: u64) -> Result<Vec<Segment>> {
    if section.len() % 28 != 0 {
        return Err(damaged(
            "an XP3 segm section is not a whole number of segment records",
        ));
    }
    let mut segments = Vec::with_capacity(section.len() / 28);
    for record in section.chunks_exact(28) {
        let flags = le_u32(&record[0..4]);
        let offset = le_u64(&record[4..12]);
        let original = le_u64(&record[12..20]);
        let stored = le_u64(&record[20..28]);
        let method = if (flags & !0x07) != 0 {
            SegmentMethod::Other(flags)
        } else {
            match flags & 0x07 {
                0 => SegmentMethod::Store,
                1 => SegmentMethod::Zlib,
                2 => SegmentMethod::Bzip2,
                other => SegmentMethod::Other(other),
            }
        };
        let absolute = base
            .checked_add(offset)
            .ok_or_else(|| damaged("an XP3 segment offset overflows"))?;
        let end = absolute
            .checked_add(stored)
            .ok_or_else(|| damaged("an XP3 segment range overflows"))?;
        if end > length {
            return Err(damaged("an XP3 segment lies outside the file"));
        }
        if matches!(method, SegmentMethod::Store) && stored != original {
            return Err(damaged("an uncompressed XP3 segment's sizes do not agree"));
        }
        segments.push(Segment {
            method,
            offset: absolute,
            original,
            stored,
        });
    }
    Ok(segments)
}

fn entry_method(segments: &[Segment]) -> Method {
    let mut method = Method::Store;
    for segment in segments {
        let current = match segment.method {
            SegmentMethod::Store => Method::Store,
            SegmentMethod::Zlib => Method::Deflate,
            SegmentMethod::Bzip2 => Method::Bzip2,
            SegmentMethod::Other(code) => Method::Unknown(u16::try_from(code).unwrap_or(u16::MAX)),
        };
        if current == Method::Store {
            continue;
        }
        if method == Method::Store {
            method = current;
        } else if method != current {
            method = Method::Unknown(u16::MAX);
        }
    }
    method
}

/// Turns a stored path into a forward-slash relative archive name.
fn normalize_path(raw: &str) -> Option<String> {
    let replaced = raw.replace('\\', "/");
    let mut text = replaced.as_str();
    loop {
        if let Some(rest) = text.strip_prefix("./") {
            text = rest;
        } else if let Some(rest) = text.strip_prefix('/') {
            text = rest;
        } else {
            break;
        }
    }
    let text = text.trim_end_matches('/');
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

struct Adler32 {
    a: u32,
    b: u32,
}

impl Adler32 {
    fn new() -> Self {
        Self { a: 1, b: 0 }
    }

    fn update(&mut self, data: &[u8]) {
        const MOD_ADLER: u32 = 65_521;
        for chunk in data.chunks(4096) {
            for &byte in chunk {
                self.a += u32::from(byte);
                self.b += self.a;
            }
            self.a %= MOD_ADLER;
            self.b %= MOD_ADLER;
        }
    }

    fn finish(&self) -> u32 {
        (self.b << 16) | self.a
    }
}

fn le_u16(bytes: &[u8]) -> u16 {
    u16::from_le_bytes([bytes[0], bytes[1]])
}

fn le_u32(bytes: &[u8]) -> u32 {
    u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]])
}

fn le_u64(bytes: &[u8]) -> u64 {
    u64::from_le_bytes([
        bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7],
    ])
}

fn read_exact_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            damaged("the XP3 file ends before the data it describes")
        }
        _ => Error::Io(error),
    })
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}
