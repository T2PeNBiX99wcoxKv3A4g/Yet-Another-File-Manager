//! LZH/LHA: a chain of headers, each naming the method that compressed the block that follows.
//!
//! The method names (`-lh0-` … `-lh7-`, `-lzs-`, `-lz4-`) are the whole story: a header, a block, a
//! method id. Reading is walking that chain; the decoders that are not trivial (LH5 and up, LZSS)
//! live in [`crate::codec::lha`].
//!
//! Four header levels exist. Level 0 is the original fixed-width header with a one-byte checksum;
//! level 1 adds a chain of extended headers after it; levels 2 and 3 move the name into an extended
//! header and use Unix timestamps. All four are read here, and the extended headers a reader cares
//! about (name, path, permissions, timestamp, 64-bit sizes, the whole-header CRC) are decoded.
//!
//! [`Entry::crc32`] carries the header's CRC-16 (in the low sixteen bits): LHA checks a 16-bit CRC
//! and the shared entry shape has no field of its own for it.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use encoding_rs::{Encoding, SHIFT_JIS, WINDOWS_1252};

use super::{Archive, Entry, Method, OpenOptions};
use crate::codec;
use crate::error::{Error, Result};
use crate::format::Format;

/// Bytes of the header that every level shares, and so the smallest read that names the level.
const COMMON_HEADER_LEN: usize = 22;
/// A level 0 or 1 header with no name is 22 bytes plus the trailing CRC-16.
const LEVEL_0_MIN_HEADER_LEN: usize = 22;
/// A level 1 base header adds the name length, the CRC-16 and the OS id to the level 0 shape.
const LEVEL_1_MIN_HEADER_LEN: usize = 25;
/// A level 2 header carries its size in two bytes and its name in an extended header.
const LEVEL_2_HEADER_LEN: usize = 26;
/// A level 3 header starts with a word size then its full size in four bytes.
const LEVEL_3_HEADER_LEN: usize = 32;
/// A level 3 header cannot be trusted to declare how much to read, so it is capped.
const LEVEL_3_MAX_HEADER_LEN: u64 = 1024 * 1024;
/// Anything bigger than this is not an LHA header, whatever the bytes claim.
const MAX_HEADER_LEN: u64 = LEVEL_3_MAX_HEADER_LEN + 2;

/// Opens an LHA archive and walks its header chain.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut source = Source::open(path)?;
    let start = source.first_header_offset()?;

    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut offset = start;

    while offset < source.length {
        let head = source.head(offset)?;
        if head.len() < COMMON_HEADER_LEN {
            // Less than a header's worth of bytes left is the archive's own trailing padding.
            break;
        }

        let level = head[20];
        let total = match level {
            0 | 1 => {
                let size = usize::from(head[0]);
                let minimum = if level == 1 {
                    LEVEL_1_MIN_HEADER_LEN
                } else {
                    LEVEL_0_MIN_HEADER_LEN
                };
                if size < minimum {
                    // A zero header size is how an LHA writer ends its chain; anything shorter than
                    // a header is the trailing padding after one.
                    break;
                }
                size as u64 + 2
            }
            2 => match read_u16(&head, 0) {
                Some(size) => {
                    if u64::from(size) < LEVEL_2_HEADER_LEN as u64 {
                        break;
                    }
                    u64::from(size)
                }
                None => break,
            },
            3 => {
                if read_u16(&head, 0) != Some(4) {
                    break;
                }
                match read_u32(&head, 24) {
                    Some(size) if u64::from(size) >= LEVEL_3_HEADER_LEN as u64 => u64::from(size),
                    _ => break,
                }
            }
            other => {
                if entries.is_empty() {
                    return Err(Error::Damaged(format!(
                        "this is not an LHA archive: header level {other} at offset {offset}"
                    )));
                }
                break;
            }
        };

        if total > MAX_HEADER_LEN {
            return Err(Error::Damaged(format!(
                "an LHA header claims {total} bytes"
            )));
        }

        let mut header = source.head_n(offset, total as usize)?;
        if (header.len() as u64) < total {
            // A short read means a truncated member header, which is still worth reporting.
            return Err(Error::Damaged(format!(
                "the LHA header at offset {offset} is cut short"
            )));
        }

        let member = read_header(&mut source, offset, &mut header, level, options.codepage)?;
        offset = (offset + header.len() as u64)
            .checked_add(member.compressed)
            .ok_or_else(|| Error::Damaged("an LHA member runs past the end of the file".to_string()))?;

        entries.push(Entry {
            index: entries.len(),
            name: member.name.clone(),
            is_directory: member.is_directory,
            size: member.original,
            compressed: member.compressed,
            crc32: u32::from(member.crc16),
            method: method_of(&member.method),
            encrypted: false,
            modified: member.modified,
            attributes: member.attributes,
        });
        members.push(member);
    }

    Ok(Box::new(Lzh {
        file: source.file,
        entries,
        members,
        buffer: vec![0u8; 64 * 1024],
    }))
}

/// The methods this reader names in the shared [`Method`] vocabulary.
///
/// LHA methods have no numeric ids, so an LZSS variant reports its own number (`Unknown(5)` for
/// `-lh5-`) and anything without one reports `Unknown(0)`.
fn method_of(method: &str) -> Method {
    match method {
        "-lh0-" | "-lhd-" => Method::Store,
        "-lh4-" => Method::Unknown(4),
        "-lh5-" => Method::Unknown(5),
        "-lh6-" => Method::Unknown(6),
        "-lh7-" => Method::Unknown(7),
        _ => Method::Unknown(0),
    }
}

/// One member as the header chain described it.
struct Member {
    name: String,
    method: String,
    /// Where the member's compressed bytes start.
    data_offset: u64,
    compressed: u64,
    original: u64,
    crc16: u16,
    modified: Option<i64>,
    attributes: u32,
    is_directory: bool,
}

/// An opened LHA archive.
struct Lzh {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
    /// Scratch buffer reused for every member's extraction.
    buffer: Vec<u8>,
}

impl Archive for Lzh {
    fn format(&self) -> Format {
        Format::Lzh
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let Lzh {
            file,
            members,
            buffer,
            ..
        } = self;
        let member = members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this archive")))?;

        let mut decoder = Lzh::decoder(file, member)?;
        let mut crc = Crc16::new();
        let mut written = 0u64;

        loop {
            let read = decoder.read(buffer).map_err(as_damage)?;
            if read == 0 {
                break;
            }
            crc.update(&buffer[..read]);
            out.write_all(&buffer[..read])?;
            written += read as u64;
        }

        if written != member.original {
            return Err(Error::Damaged(format!(
                "{} holds {written} bytes but its header says {}",
                member.name, member.original
            )));
        }
        if member.crc16 != 0 && crc.value() != member.crc16 {
            return Err(Error::Damaged(format!(
                "{} fails its CRC-16 check",
                member.name
            )));
        }
        Ok(())
    }

    /// LZSS is one sequential stream, so a slice is found by decoding and dropping what precedes it.
    /// Nothing after the requested range is decompressed.
    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let Lzh {
            file,
            members,
            buffer,
            ..
        } = self;
        let member = members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this archive")))?;

        if offset >= member.original {
            return Ok(());
        }
        let mut remaining = (len as u64).min(member.original - offset);

        let mut decoder = Lzh::decoder(file, member)?;
        let mut skip = offset;

        while remaining > 0 {
            let read = decoder.read(buffer).map_err(as_damage)?;
            if read == 0 {
                return Err(Error::Damaged(format!(
                    "{} ends before byte {} of the requested range",
                    member.name,
                    offset + len as u64 - remaining
                )));
            }
            let mut chunk = &buffer[..read];
            if skip > 0 {
                let drop = skip.min(read as u64) as usize;
                chunk = &chunk[drop..];
                skip -= drop as u64;
            }
            if chunk.is_empty() {
                continue;
            }
            let take = (remaining.min(chunk.len() as u64)) as usize;
            out.write_all(&chunk[..take])?;
            remaining -= take as u64;
        }
        Ok(())
    }
}

impl Lzh {
    /// A decoder for one member, cloned from the archive's open handle.
    fn decoder(file: &File, member: &Member) -> Result<codec::Reader> {
        let mut handle = file.try_clone()?;
        handle.seek(SeekFrom::Start(member.data_offset))?;
        let input: codec::Reader = Box::new(handle.take(member.compressed));
        codec::lha::decoder(&member.method, input, member.original)
    }
}

/// A seekable view of the archive, so a header can be read where it says it is.
struct Source {
    file: File,
    length: u64,
}

impl Source {
    fn open(path: &Path) -> Result<Self> {
        let file = File::open(path)?;
        let length = file.metadata()?.len();
        Ok(Self { file, length })
    }

    /// Reads up to `buffer.len()` bytes at `offset`, returning how many landed.
    fn read_at(&mut self, offset: u64, buffer: &mut [u8]) -> Result<usize> {
        if offset >= self.length {
            return Ok(0);
        }
        self.file.seek(SeekFrom::Start(offset))?;
        let want = buffer.len().min((self.length - offset) as usize);
        let mut filled = 0;
        while filled < want {
            let read = self.file.read(&mut buffer[filled..want])?;
            if read == 0 {
                break;
            }
            filled += read;
        }
        Ok(filled)
    }

    /// The first bytes of a header, enough to learn which level it is and how long it claims.
    fn head(&mut self, offset: u64) -> Result<Vec<u8>> {
        self.head_n(offset, LEVEL_3_HEADER_LEN)
    }

    fn head_n(&mut self, offset: u64, len: usize) -> Result<Vec<u8>> {
        let mut buffer = vec![0u8; len];
        let read = self.read_at(offset, &mut buffer)?;
        buffer.truncate(read);
        Ok(buffer)
    }

    /// A self-extractor keeps its archive behind the program, and says where with its first two
    /// bytes. Reading from a plain offset is tried first, so this only runs when that is not a
    /// header.
    fn first_header_offset(&mut self) -> Result<u64> {
        if self.looks_like_header(0)? {
            return Ok(0);
        }
        let head = self.head_n(0, 2)?;
        let start = match head.as_slice() {
            [low, high] => u64::from(u16::from_le_bytes([*low, *high])),
            _ => return Ok(0),
        };
        if start != 0 && self.looks_like_header(start)? {
            return Ok(start);
        }
        Ok(0)
    }

    fn looks_like_header(&mut self, offset: u64) -> Result<bool> {
        let head = self.head_n(offset, LEVEL_1_MIN_HEADER_LEN)?;
        if head.len() < COMMON_HEADER_LEN {
            return Ok(false);
        }
        // A method id is always dashed on both sides, and the level byte sits at twenty.
        Ok(matches!(head[20], 0..=3) && head[2] == b'-' && head[6] == b'-')
    }
}

/// Reads one member's header, including whichever extended headers follow it.
///
/// `header` arrives holding the base header and is extended with the level 1 chain, because those
/// extended headers sit between the base header and the data.
fn read_header(
    source: &mut Source,
    offset: u64,
    header: &mut Vec<u8>,
    level: u8,
    codepage: Option<&'static Encoding>,
) -> Result<Member> {
    if level <= 1 {
        // Level 0 and 1 headers carry a one-byte sum of everything after the first two bytes.
        let sum = header.iter().skip(2).fold(0u8, |sum, byte| sum.wrapping_add(*byte));
        if sum != header[1] {
            return Err(Error::Damaged(format!(
                "the LHA header at offset {offset} fails its checksum"
            )));
        }
    }

    let method = String::from_utf8_lossy(&header[2..7]).into_owned();
    let mut compressed = u64::from(read_u32(header, 7).unwrap_or(0));
    let mut original = u64::from(read_u32(header, 11).unwrap_or(0));

    let mut modified = match level {
        0 | 1 => dos_time(read_u16(header, 15).unwrap_or(0), read_u16(header, 17).unwrap_or(0)),
        _ => read_u32(header, 15).map(|seconds| i64::from(seconds) * 1000),
    };

    // Level 0 and 1 keep the name in the base header; levels 2 and 3 only in an extended one.
    let mut name_bytes: Vec<u8> = Vec::new();
    let mut path_bytes: Option<Vec<u8>> = None;
    let mut attributes = 0u32;

    let crc16 = if level <= 1 {
        let name_len = usize::from(header[21]);
        let name_end = COMMON_HEADER_LEN + name_len;
        name_bytes = header
            .get(COMMON_HEADER_LEN..name_end)
            .ok_or_else(|| Error::Damaged(format!("the LHA header at offset {offset} has no name slot")))?
            .to_vec();
        read_u16(header, name_end).unwrap_or(0)
    } else {
        read_u16(header, 21).unwrap_or(0)
    };

    // Where the extended headers start, and how wide their length fields are.
    let base = header.len();
    let (mut cursor, field_size) = match level {
        1 => (base - 2, 2usize),
        2 => (24, 2),
        3 => (28, 4),
        _ => (base, 2),
    };

    if level == 1 {
        // Each extended header follows the one before it in the file, so the chain is read on.
        // This walks a copy of the cursor: the walk below starts over from the base header.
        let mut chain = cursor;
        loop {
            let size = match read_u16(header, chain) {
                Some(0) => break,
                Some(size) if size >= 3 => usize::from(size),
                _ => {
                    return Err(Error::Damaged(format!(
                        "the LHA extended header at offset {offset} has a bad length"
                    )))
                }
            };
            if header.len() < chain + 2 + size {
                let want = chain + 2 + size - header.len();
                let mut more = source.head_n(offset + header.len() as u64, want)?;
                if more.len() < want {
                    return Err(Error::Damaged(format!(
                        "the LHA extended header at offset {offset} is cut short"
                    )));
                }
                header.append(&mut more);
            }
            chain += size;
        }
    }

    // Walk the chain the base header announced.
    let mut extended: Vec<(u8, Vec<u8>, usize)> = Vec::new();
    loop {
        if cursor + field_size > header.len() {
            break;
        }
        let size = match field_size {
            4 => read_u32(header, cursor).map(|size| size as usize),
            _ => read_u16(header, cursor).map(usize::from),
        };
        let size = match size {
            Some(0) | None => break,
            Some(size) if size < field_size + 1 => {
                return Err(Error::Damaged(format!(
                    "the LHA extended header at offset {offset} has a bad length"
                )))
            }
            Some(size) => size,
        };
        let end = cursor + size;
        if end > header.len() {
            return Err(Error::Damaged(format!(
                "the LHA extended header at offset {offset} runs past its header"
            )));
        }
        let kind = header[cursor + field_size];
        let payload = header[cursor + field_size + 1..end].to_vec();
        extended.push((kind, payload, cursor + field_size + 1));
        cursor = end;
    }

    // Level 1 counts the extended headers inside the compressed length, for readers that predate
    // them: give the data its own length back. A 64-bit size header, if there is one, replaces the
    // answer below anyway.
    if level == 1 {
        compressed = compressed.saturating_sub((header.len() - base) as u64);
    }

    let mut header_crc: Option<(u16, usize)> = None;
    for (kind, payload, payload_offset) in &extended {
        match kind {
            0x00 => {
                if let Some(crc) = read_u16(payload, 0) {
                    header_crc = Some((crc, *payload_offset));
                }
            }
            0x01 => name_bytes = payload.clone(),
            0x02 => path_bytes = Some(payload.clone()),
            0x41 => {
                // Windows timestamps: creation first, then modification, both FILETIME.
                if let Some(modified_time) = read_u64(payload, 8) {
                    modified = filetime_to_unix_ms(modified_time);
                }
            }
            0x42 => {
                if let (Some(packed), Some(unpacked)) = (read_u64(payload, 0), read_u64(payload, 8)) {
                    compressed = packed;
                    original = unpacked;
                }
            }
            0x50 => {
                attributes = u32::from(read_u16(payload, 0).unwrap_or(0));
            }
            0x54 => {
                if let Some(seconds) = read_u32(payload, 0) {
                    modified = Some(i64::from(seconds) * 1000);
                }
            }
            _ => {}
        }
    }

    if let Some((expected, at)) = header_crc {
        // The CRC covers the whole header with its own two bytes taken as zero.
        let mut crc = Crc16::new();
        crc.update(&header[..at]);
        crc.update(&[0, 0]);
        crc.update(&header[(at + 2).min(header.len())..]);
        if crc.value() != expected {
            return Err(Error::Damaged(format!(
                "the LHA header at offset {offset} fails its own CRC-16"
            )));
        }
    }

    // Level 1 counts the extended headers inside the compressed length, for readers that predate
    // them: give the data its own length back.
    let mut name = member_name(path_bytes.as_deref(), &name_bytes, codepage);
    if name.is_empty() {
        // A level 0 entry with no name is how some writers spell a directory; a nameless file is
        // not something LHA writes, so it is named after the fact.
        if !is_directory_method(&method) {
            name = "__unknown".to_string();
        }
    }
    let is_directory = is_directory_method(&method) || name.ends_with('/');

    Ok(Member {
        name,
        method,
        data_offset: offset + header.len() as u64,
        compressed,
        original,
        crc16,
        modified,
        attributes,
        is_directory,
    })
}

fn is_directory_method(method: &str) -> bool {
    method == "-lhd-"
}

/// Joins the path and name a header carries into one member path with forward slashes.
///
/// The path and name are separate because a level 2 or 3 header keeps the directory in its own
/// extended header; a level 0 or 1 header glues both into the name with backslashes.
fn member_name(path: Option<&[u8]>, name: &[u8], codepage: Option<&'static Encoding>) -> String {
    let mut full = String::new();
    if let Some(path) = path {
        full.push_str(&clean_path(path, codepage));
        if !full.is_empty() && !full.ends_with('/') {
            full.push('/');
        }
    }
    full.push_str(&clean_path(name, codepage));
    full.trim_start_matches('/').to_string()
}

/// Turns a header's bytes into a member path: the separators LHA uses become forward slashes.
///
/// Backslash is the DOS separator in a level 0 name, and 0xff is what a level 2 path header puts
/// between directories. Neither can be a Shift-JIS trail byte, so replacing them as bytes first is
/// safe even before the code page is known.
fn clean_path(bytes: &[u8], codepage: Option<&'static Encoding>) -> String {
    let normalized: Vec<u8> = bytes
        .iter()
        .map(|byte| match byte {
            0xff | b'\\' => b'/',
            other => *other,
        })
        .collect();
    decode_name(&normalized, codepage)
}

/// Decodes a member name from the code page its writer used.
///
/// With no code page chosen, the common aesthetics are tried in order: an archive that is valid
/// Shift-JIS (which is what most LHA archives hold) wins, and anything else falls to Windows-1252,
/// which maps every byte without ever failing.
pub(crate) fn decode_name(bytes: &[u8], codepage: Option<&'static Encoding>) -> String {
    if let Some(codepage) = codepage {
        return codepage.decode(bytes).0.into_owned();
    }
    let (shift_jis, _, failed) = SHIFT_JIS.decode(bytes);
    if !failed {
        return shift_jis.into_owned();
    }
    WINDOWS_1252.decode(bytes).0.into_owned()
}

/// MS-DOS date and time words as Unix milliseconds.
pub(crate) fn dos_time(time: u16, date: u16) -> Option<i64> {
    if date == 0 {
        return None;
    }
    let day = i64::from(date & 0x1f);
    let month = i64::from((date >> 5) & 0x0f);
    let year = 1980 + i64::from((date >> 9) & 0x7f);
    let second = i64::from(time & 0x1f) * 2;
    let minute = i64::from((time >> 5) & 0x3f);
    let hour = i64::from((time >> 11) & 0x1f);
    if month == 0 || day == 0 || month > 12 || hour > 23 || minute > 59 || second > 59 {
        return None;
    }
    Some((days_from_civil(year, month, day) * 86_400 + hour * 3_600 + minute * 60 + second) * 1_000)
}

/// A Windows FILETIME (100 ns ticks since 1601) as Unix milliseconds.
fn filetime_to_unix_ms(filetime: u64) -> Option<i64> {
    const EPOCH_DIFFERENCE: u64 = 11_644_473_600;
    let seconds = filetime / 10_000_000;
    if seconds < EPOCH_DIFFERENCE {
        return None;
    }
    Some((seconds - EPOCH_DIFFERENCE) as i64 * 1_000 + (filetime / 10_000 % 1_000) as i64)
}

/// Days since 1970-01-01 for a proleptic Gregorian date (Howard Hinnant's algorithm).
fn days_from_civil(year: i64, month: i64, day: i64) -> i64 {
    let year = if month <= 2 { year - 1 } else { year };
    let era = if year >= 0 { year } else { year - 399 } / 400;
    let year_of_era = year - era * 400;
    let month_index = (month + 9) % 12;
    let day_of_year = (153 * month_index + 2) / 5 + day - 1;
    let day_of_era = year_of_era * 365 + year_of_era / 4 - year_of_era / 100 + day_of_year;
    era * 146_097 + day_of_era - 719_468
}

/// The CRC-16 LHA checks members with: the reflected 0x8005 polynomial, seeded with zero.
struct Crc16(u16);

/// Reflected 0x8005 table, computed at compile time from the same bitwise step.
const CRC16_TABLE: [u16; 256] = {
    let mut table = [0u16; 256];
    let mut index = 0usize;
    while index < 256 {
        let mut crc = index as u16;
        let mut bit = 0;
        while bit < 8 {
            if crc & 1 != 0 {
                crc = (crc >> 1) ^ 0xa001;
            } else {
                crc >>= 1;
            }
            bit += 1;
        }
        table[index] = crc;
        index += 1;
    }
    table
};

impl Crc16 {
    fn new() -> Self {
        Self(0)
    }

    fn update(&mut self, bytes: &[u8]) {
        let mut crc = self.0;
        for byte in bytes {
            let index = usize::from((crc ^ u16::from(*byte)) & 0x00ff);
            crc = (crc >> 8) ^ CRC16_TABLE[index];
        }
        self.0 = crc;
    }

    fn value(&self) -> u16 {
        self.0
    }
}

/// A decode failure inside a member is a damaged member: the stream said something no LHA writer
/// would have written.
fn as_damage(error: io::Error) -> Error {
    match error.kind() {
        io::ErrorKind::InvalidData | io::ErrorKind::UnexpectedEof => {
            Error::Damaged(error.to_string())
        }
        _ => Error::Io(error),
    }
}

fn read_u16(bytes: &[u8], offset: usize) -> Option<u16> {
    let slice = bytes.get(offset..offset + 2)?;
    Some(u16::from_le_bytes([slice[0], slice[1]]))
}

fn read_u32(bytes: &[u8], offset: usize) -> Option<u32> {
    let slice = bytes.get(offset..offset + 4)?;
    Some(u32::from_le_bytes([slice[0], slice[1], slice[2], slice[3]]))
}

fn read_u64(bytes: &[u8], offset: usize) -> Option<u64> {
    let slice = bytes.get(offset..offset + 8)?;
    let mut value = [0u8; 8];
    value.copy_from_slice(slice);
    Some(u64::from_le_bytes(value))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_member_crc_matches_the_reference_value() {
        let mut crc = Crc16::new();
        crc.update(b"123456789");
        assert_eq!(crc.value(), 0xbb3d);
    }

    #[test]
    fn the_table_crc_matches_the_bitwise_step() {
        fn reference(bytes: &[u8]) -> u16 {
            let mut crc = 0u16;
            for byte in bytes {
                crc ^= u16::from(*byte);
                for _ in 0..8 {
                    let carry = crc & 1 != 0;
                    crc >>= 1;
                    if carry {
                        crc ^= 0xa001;
                    }
                }
            }
            crc
        }

        for sample in [
            &b""[..],
            b"a",
            b"123456789",
            b"the quick brown fox jumps over the lazy dog",
            &[0xff, 0x00, 0x80, 0x7f],
        ] {
            let mut crc = Crc16::new();
            crc.update(sample);
            assert_eq!(crc.value(), reference(sample));
        }

        let mut split = Crc16::new();
        split.update(b"the quick ");
        split.update(b"brown fox jumps over the lazy dog");
        assert_eq!(split.value(), reference(b"the quick brown fox jumps over the lazy dog"));
    }

    #[test]
    fn a_dos_stamp_lands_on_the_right_unix_millisecond() {
        // 2024-05-17 10:24:00, the way MS-DOS packs it.
        let date = ((2024 - 1980) << 9) | (5 << 5) | 17;
        let time = (10 << 11) | (24 << 5);
        assert_eq!(dos_time(time, date), Some(1_715_941_440_000));
    }

    #[test]
    fn names_that_are_not_shift_jis_still_decode() {
        assert_eq!(decode_name(b"readme.txt", None), "readme.txt");
    }

    #[test]
    fn days_count_from_the_epoch() {
        assert_eq!(days_from_civil(1970, 1, 1), 0);
        assert_eq!(days_from_civil(2024, 5, 17), 19_860);
    }
}
