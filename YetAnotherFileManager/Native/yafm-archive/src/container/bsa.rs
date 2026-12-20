//! Bethesda BSA and BA2 archives.
//!
//! Two generations of Bethesda's archive container live here, both read-only:
//!
//! * BSA (`BSA\0`) versions 103, 104 and 105 (Oblivion, Fallout 3/New Vegas/Skyrim, and Skyrim
//!   Special Edition). The header points at folder records, the folder blocks carry the file
//!   records, a trailing block holds the file names, and each file record's offset is absolute. A
//!   file is compressed when the archive's "compressed by default" flag is XORed with the file
//!   record's bit 30; compressed blocks start with a 32-bit original size followed by a zlib stream
//!   (or an LZ4 frame in version 105, recognised by its magic). Version 105 also widens the folder
//!   offset to 64 bits. Bit 9 of the archive flags prefixes every data block with a bstring name,
//!   which is skipped. Xbox 360 (big-endian) archives and XMem compression are unsupported.
//! * BA2 (`BTDX`) versions 1, 2, 3, 7 and 8 with `GNRL` and `DX10` records. General files are one
//!   36-byte record each with optional zlib data. Texture records describe a DDS image as mip
//!   chunks; the member is exposed as a complete DDS file whose 148-byte header (always the
//!   extended DX10 form) is rebuilt from the record's dimensions, mip count, DXGI format and
//!   cubemap bit, followed by the decoded chunks in record order. Version 2 (Starfield, `GNRL` and
//!   `DX10`) carries an extra 8-byte header extension; version 3 (`GNRL` and `DX10`) adds a
//!   compression method word selecting zlib (0) or raw LZ4 blocks (3). Version 7/8 (Fallout 4
//!   next-gen) use the plain 24-byte header and zlib.
//!
//! All offsets, sizes and record counts are checked against the file length with checked
//! arithmetic before use. Compressed members are decoded as streams and validated against their
//! declared uncompressed size; a range read still consumes the stream but writes only the
//! requested slice.

use std::fs::File;
use std::io::{self, BufReader, Read, Seek, SeekFrom, Write};
use std::path::Path;

use flate2::read::ZlibDecoder;

use super::{Archive, Entry, Method, OpenOptions};
use crate::codec::{lz4, BUFFER};
use crate::error::{Error, Result};
use crate::format::Format;

const BSA_HEADER: usize = 36;
const BSA_FOLDER_V10X: usize = 16;
const BSA_FOLDER_V105: usize = 24;
const BSA_FILE_RECORD: usize = 16;
const BA2_HEADER: usize = 24;
const BA2_GNRL_RECORD: usize = 36;
const BA2_DX10_RECORD: usize = 24;
const DDS_HEADER_LEN: usize = 148;
const COPY_BUFFER: usize = 64 * 1024;
/// A guard against record counts used to ask for absurd allocations.
const MAX_ENTRIES: usize = 2_000_000;
/// A guard against loading a huge name or record table from a malformed header.
const MAX_TABLE_BYTES: u64 = 512 * 1024 * 1024;

const BSA_COMPRESSED_DEFAULT: u32 = 0x0004;
const BSA_XBOX360: u32 = 0x0040;
const BSA_EMBEDDED_NAMES: u32 = 0x0100;
const BSA_XMEM: u32 = 0x0200;
const BSA_SIZE_MASK: u32 = 0x3FFF_FFFF;
const BSA_COMPRESS_TOGGLE: u32 = 0x4000_0000;

const LZ4_FRAME_MAGIC: u32 = 0x184D_2204;

/// The format this path and head name, if any.
pub fn signature(_path: &Path, head: &[u8]) -> Option<Format> {
    if head.len() >= 4 && &head[..4] == b"BSA\0" {
        if head.len() >= 8 && !matches!(le_u32(head, 4), 103 | 104 | 105) {
            return None;
        }
        if head.len() >= 12 && u64::from(le_u32(head, 8)) < BSA_HEADER as u64 {
            return None;
        }
        return Some(Format::Bsa);
    }

    if head.len() >= 4 && &head[..4] == b"BTDX" {
        if head.len() < 8 {
            return Some(Format::Bsa);
        }
        let version = le_u32(head, 4);
        if head.len() < 12 {
            return matches!(version, 1 | 2 | 3 | 7 | 8).then_some(Format::Bsa);
        }
        let kind = &head[8..12];
        ba2_header_size(version, kind)?;
        if version == 3 && head.len() >= 36 && !matches!(le_u32(head, 32), 0 | 3) {
            return None;
        }
        return Some(Format::Bsa);
    }

    None
}

/// The header size for a supported BA2 version/type pair, or `None` for anything else.
fn ba2_header_size(version: u32, kind: &[u8]) -> Option<usize> {
    match (version, kind) {
        (1 | 7 | 8, b"GNRL" | b"DX10") => Some(24),
        (2, b"GNRL" | b"DX10") => Some(32),
        (3, b"GNRL" | b"DX10") => Some(36),
        _ => None,
    }
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    if file_len < 4 {
        return Err(Error::Damaged(
            "the archive is too short for a signature".to_string(),
        ));
    }
    let mut magic = [0u8; 4];
    read_at(&mut file, 0, &mut magic)?;
    match &magic {
        b"BSA\0" => open_bsa(file, file_len),
        b"BTDX" => open_ba2(file, file_len),
        [0x00, 0x01, 0x00, 0x00] => Err(Error::Unsupported(
            "Morrowind BSA archives (format 0x100)".to_string(),
        )),
        _ => Err(Error::Damaged(
            "the file does not start with a BSA or BA2 signature".to_string(),
        )),
    }
}

// ---------------------------------------------------------------- low-level reading

fn le_u16(bytes: &[u8], at: usize) -> u16 {
    u16::from_le_bytes([bytes[at], bytes[at + 1]])
}

fn le_u32(bytes: &[u8], at: usize) -> u32 {
    u32::from_le_bytes([bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]])
}

fn le_u64(bytes: &[u8], at: usize) -> u64 {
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
}

fn read_exact_cur(file: &mut File, buf: &mut [u8]) -> Result<()> {
    file.read_exact(buf).map_err(|error| match error.kind() {
        io::ErrorKind::UnexpectedEof => Error::Damaged("the archive is truncated".to_string()),
        _ => Error::Io(error),
    })
}

fn read_at(file: &mut File, at: u64, buf: &mut [u8]) -> Result<()> {
    file.seek(SeekFrom::Start(at))?;
    read_exact_cur(file, buf)
}

fn read_vec_at(file: &mut File, at: u64, len: usize) -> Result<Vec<u8>> {
    let mut bytes = vec![0u8; len];
    read_at(file, at, &mut bytes)?;
    Ok(bytes)
}

fn checked_add(a: u64, b: u64, what: &str) -> Result<u64> {
    a.checked_add(b)
        .ok_or_else(|| Error::Damaged(format!("{what} overflows")))
}

fn check_range(offset: u64, length: u64, file_len: u64, what: &str) -> Result<()> {
    let end = checked_add(offset, length, what)?;
    if end > file_len {
        return Err(Error::Damaged(format!(
            "{what} lies outside the archive ({end} > {file_len})"
        )));
    }
    Ok(())
}

fn table_len(bytes: u64, what: &str) -> Result<usize> {
    if bytes > MAX_TABLE_BYTES {
        return Err(Error::Damaged(format!("{what} is too large")));
    }
    usize::try_from(bytes).map_err(|_| Error::Damaged(format!("{what} is too large")))
}

fn normalize_name(bytes: &[u8]) -> String {
    let text = String::from_utf8_lossy(bytes);
    text.replace('\\', "/").trim_matches('/').to_string()
}

fn fixed_extension(bytes: &[u8; 4]) -> String {
    let end = bytes.iter().position(|&byte| byte == 0).unwrap_or(4);
    String::from_utf8_lossy(&bytes[..end]).trim().to_string()
}

fn copy_range(
    file: &mut File,
    data_offset: u64,
    size: u64,
    skip: u64,
    take: Option<u64>,
    out: &mut dyn Write,
) -> Result<()> {
    if take == Some(0) || skip >= size {
        return Ok(());
    }
    let want = match take {
        Some(length) => (size - skip).min(length),
        None => size - skip,
    };
    if want == 0 {
        return Ok(());
    }
    let start = checked_add(data_offset, skip, "a member offset")?;
    file.seek(SeekFrom::Start(start))?;
    let mut left = want;
    let mut buffer = [0u8; COPY_BUFFER];
    while left > 0 {
        let ask = left.min(buffer.len() as u64) as usize;
        let read = file.read(&mut buffer[..ask])?;
        if read == 0 {
            return Err(Error::Damaged(
                "a member ends before its declared size".to_string(),
            ));
        }
        out.write_all(&buffer[..read])?;
        left -= read as u64;
    }
    Ok(())
}

fn map_read_error(error: io::Error) -> Error {
    match error.kind() {
        io::ErrorKind::UnexpectedEof
        | io::ErrorKind::InvalidData
        | io::ErrorKind::InvalidInput => {
            Error::Damaged(format!("a compressed stream is damaged: {error}"))
        }
        io::ErrorKind::Unsupported => Error::Unsupported(error.to_string()),
        _ => Error::Io(error),
    }
}

/// Feeds decompressed bytes into `out`, counting every decoded byte for the size check.
struct SliceSink<'a> {
    out: &'a mut dyn Write,
    skip: u64,
    take: Option<u64>,
    total: u64,
    expected: u64,
}

impl SliceSink<'_> {
    fn push(&mut self, data: &[u8]) -> Result<()> {
        let total = self
            .total
            .checked_add(data.len() as u64)
            .ok_or_else(|| Error::Damaged("a member is too large".to_string()))?;
        if total > self.expected {
            return Err(Error::Damaged(format!(
                "a member decompressed past its expected {} bytes",
                self.expected
            )));
        }
        self.total = total;

        if self.skip >= data.len() as u64 {
            self.skip -= data.len() as u64;
            return Ok(());
        }
        let start = if self.skip > 0 {
            let at = self.skip as usize;
            self.skip = 0;
            at
        } else {
            0
        };
        let slice = &data[start..];
        match self.take.as_mut() {
            Some(left) => {
                if *left == 0 {
                    return Ok(());
                }
                let count = (*left).min(slice.len() as u64) as usize;
                self.out.write_all(&slice[..count])?;
                *left -= count as u64;
            }
            None => self.out.write_all(slice)?,
        }
        Ok(())
    }
}

fn decode_stream(
    reader: &mut dyn Read,
    expected: u64,
    skip: u64,
    take: Option<u64>,
    out: &mut dyn Write,
) -> Result<()> {
    let mut sink = SliceSink {
        out,
        skip,
        take,
        total: 0,
        expected,
    };
    let mut buffer = [0u8; COPY_BUFFER];
    loop {
        let read = match reader.read(&mut buffer) {
            Ok(0) => break,
            Ok(read) => read,
            Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
            Err(error) => return Err(map_read_error(error)),
        };
        sink.push(&buffer[..read])?;
    }
    if sink.total != expected {
        return Err(Error::Damaged(format!(
            "a member decompressed to {} bytes instead of {expected}",
            sink.total
        )));
    }
    Ok(())
}

// ---------------------------------------------------------------- BSA

#[derive(Clone, Copy)]
enum BsaPayload {
    Store {
        offset: u64,
        len: u64,
    },
    Zlib {
        offset: u64,
        packed: u64,
        original: u64,
    },
    Lz4Frame {
        offset: u64,
        packed: u64,
        original: u64,
    },
}

struct BsaArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<BsaPayload>,
}

struct RawBsaFile {
    folder: String,
    hash: u64,
    size: u32,
    offset: u64,
}

fn open_bsa(mut file: File, file_len: u64) -> Result<Box<dyn Archive>> {
    if file_len < BSA_HEADER as u64 {
        return Err(Error::Damaged("the BSA header is truncated".to_string()));
    }
    let mut header = [0u8; BSA_HEADER];
    read_at(&mut file, 0, &mut header)?;
    if &header[..4] != b"BSA\0" {
        return Err(Error::Damaged(
            "the file does not start with a BSA signature".to_string(),
        ));
    }

    let version = le_u32(&header, 4);
    if !matches!(version, 103 | 104 | 105) {
        return Err(Error::Unsupported(format!("BSA version {version}")));
    }
    let folder_records_at = u64::from(le_u32(&header, 8));
    let archive_flags = le_u32(&header, 12);
    let folder_count_raw = le_u32(&header, 16);
    let file_count_raw = le_u32(&header, 20);
    let total_folder_name_length = u64::from(le_u32(&header, 24));
    let total_file_name_length = u64::from(le_u32(&header, 28));

    if archive_flags & BSA_XBOX360 != 0 {
        return Err(Error::Unsupported(
            "Xbox 360 BSA archives (big-endian)".to_string(),
        ));
    }
    if archive_flags & BSA_XMEM != 0 {
        return Err(Error::Unsupported("BSA XMem compression".to_string()));
    }
    if folder_records_at < BSA_HEADER as u64 || folder_records_at > file_len {
        return Err(Error::Damaged(
            "the BSA folder record offset lies outside the file".to_string(),
        ));
    }
    if total_folder_name_length > file_len || total_file_name_length > file_len {
        return Err(Error::Damaged(
            "a BSA name block length exceeds the file".to_string(),
        ));
    }

    let folder_count = usize::try_from(folder_count_raw)
        .map_err(|_| Error::Damaged("the BSA folder count is too large".to_string()))?;
    let file_count = usize::try_from(file_count_raw)
        .map_err(|_| Error::Damaged("the BSA file count is too large".to_string()))?;
    if folder_count > MAX_ENTRIES || file_count > MAX_ENTRIES {
        return Err(Error::Damaged(
            "the BSA declares too many records".to_string(),
        ));
    }

    let rec_size = if version == 105 {
        BSA_FOLDER_V105
    } else {
        BSA_FOLDER_V10X
    };
    let folder_table_len = (folder_count as u64)
        .checked_mul(rec_size as u64)
        .ok_or_else(|| Error::Damaged("the BSA folder table size overflows".to_string()))?;
    let table_end = checked_add(folder_records_at, folder_table_len, "the BSA folder table")?;
    if table_end > file_len {
        return Err(Error::Damaged(
            "the BSA folder records run past the end of the file".to_string(),
        ));
    }
    let table = read_vec_at(&mut file, folder_records_at, folder_table_len as usize)?;

    let has_folder_names = archive_flags & 0x1 != 0;
    let has_file_names = archive_flags & 0x2 != 0;
    let embedded_names = version >= 104 && archive_flags & BSA_EMBEDDED_NAMES != 0;
    let default_compressed = archive_flags & BSA_COMPRESSED_DEFAULT != 0;

    let mut raw_files: Vec<RawBsaFile> = Vec::with_capacity(file_count.min(4096));
    let mut total_counts = 0u64;
    let mut file_names_at = table_end;

    for folder_index in 0..folder_count {
        let record = &table[folder_index * rec_size..(folder_index + 1) * rec_size];
        let (folder_hash, count, stored_offset) = if version == 105 {
            (le_u64(record, 0), le_u32(record, 8), le_u64(record, 16))
        } else {
            (
                le_u64(record, 0),
                le_u32(record, 8),
                u64::from(le_u32(record, 12)),
            )
        };
        let count = usize::try_from(count)
            .map_err(|_| Error::Damaged("a BSA folder file count is too large".to_string()))?;

        let block_at = stored_offset
            .checked_sub(total_file_name_length)
            .ok_or_else(|| {
                Error::Damaged(
                    "a BSA folder block offset is smaller than the file name block".to_string(),
                )
            })?;
        if block_at < table_end || block_at >= file_len {
            return Err(Error::Damaged(
                "a BSA folder block offset lies outside the file's record area".to_string(),
            ));
        }

        let mut cursor = block_at;
        let folder_name = if has_folder_names {
            let mut len_byte = [0u8; 1];
            read_at(&mut file, cursor, &mut len_byte)?;
            cursor = checked_add(cursor, 1, "a BSA folder name length")?;
            let name_len = u64::from(len_byte[0]);
            let mut name = String::new();
            if name_len > 0 {
                let end = checked_add(cursor, name_len, "a BSA folder name")?;
                check_range(cursor, name_len, file_len, "a BSA folder name")?;
                let bytes = read_vec_at(&mut file, cursor, name_len as usize)?;
                cursor = end;
                if bytes.last() != Some(&0) {
                    return Err(Error::Damaged(
                        "a BSA folder name is not null-terminated".to_string(),
                    ));
                }
                name = normalize_name(&bytes[..bytes.len() - 1]);
            }
            name
        } else {
            format!("{folder_hash:016x}")
        };

        total_counts = total_counts
            .checked_add(count as u64)
            .filter(|&total| total <= file_count as u64)
            .ok_or_else(|| {
                Error::Damaged(
                    "the BSA folder file counts exceed the header file count".to_string(),
                )
            })?;

        let records_len = (count as u64)
            .checked_mul(BSA_FILE_RECORD as u64)
            .ok_or_else(|| Error::Damaged("a BSA folder record table overflows".to_string()))?;
        check_range(
            cursor,
            records_len,
            file_len,
            "a BSA folder's file records",
        )?;
        let records = read_vec_at(&mut file, cursor, records_len as usize)?;
        cursor = checked_add(cursor, records_len, "a BSA folder block end")?;
        file_names_at = file_names_at.max(cursor);

        for record in records.chunks_exact(BSA_FILE_RECORD) {
            raw_files.push(RawBsaFile {
                folder: folder_name.clone(),
                hash: le_u64(record, 0),
                size: le_u32(record, 8),
                offset: u64::from(le_u32(record, 12)),
            });
        }
    }

    if total_counts != file_count as u64 {
        return Err(Error::Damaged(format!(
            "the BSA folder counts add up to {total_counts}, not the header's {file_count}"
        )));
    }

    let names = if has_file_names {
        let length = table_len(total_file_name_length, "the BSA file name block")?;
        check_range(
            file_names_at,
            total_file_name_length,
            file_len,
            "the BSA file name block",
        )?;
        let bytes = read_vec_at(&mut file, file_names_at, length)?;
        let mut names = Vec::with_capacity(file_count.min(4096));
        let mut at = 0usize;
        for _ in 0..file_count {
            let rel = bytes
                .get(at..)
                .and_then(|rest| rest.iter().position(|&byte| byte == 0))
                .ok_or_else(|| {
                    Error::Damaged(
                        "the BSA file name block ends before its last name".to_string(),
                    )
                })?;
            let name = normalize_name(&bytes[at..at + rel]);
            if name.is_empty() {
                return Err(Error::Damaged(
                    "the BSA file name block contains an empty name".to_string(),
                ));
            }
            names.push(name);
            at += rel + 1;
        }
        if at != bytes.len() {
            return Err(Error::Damaged(
                "the BSA file name block has trailing bytes".to_string(),
            ));
        }
        names
    } else {
        Vec::new()
    };

    let data_area_start = if has_file_names {
        checked_add(
            file_names_at,
            total_file_name_length,
            "the BSA data area",
        )?
    } else {
        file_names_at
    };
    let mut entries = Vec::with_capacity(file_count.min(4096));
    let mut members = Vec::with_capacity(file_count.min(4096));

    for (index, raw) in raw_files.into_iter().enumerate() {
        let stored_size = u64::from(raw.size & BSA_SIZE_MASK);
        let toggled = raw.size & BSA_COMPRESS_TOGGLE != 0;
        let compressed = default_compressed ^ toggled;
        if stored_size > 0 && raw.offset < data_area_start {
            return Err(Error::Damaged(
                "a BSA file's data block points inside the archive tables".to_string(),
            ));
        }
        check_range(
            raw.offset,
            stored_size,
            file_len,
            "a BSA file's data block",
        )?;

        let mut prefix_len = 0u64;
        if embedded_names && stored_size > 0 {
            let mut len_byte = [0u8; 1];
            read_at(&mut file, raw.offset, &mut len_byte)?;
            prefix_len = 1 + u64::from(len_byte[0]);
            if prefix_len > stored_size {
                return Err(Error::Damaged(
                    "a BSA embedded file name is longer than its data block".to_string(),
                ));
            }
        }

        let payload = if compressed {
            let available = stored_size - prefix_len;
            if available < 4 {
                return Err(Error::Damaged(
                    "a compressed BSA file block is too short for its original size".to_string(),
                ));
            }
            let orig_at = checked_add(raw.offset, prefix_len, "a BSA file block")?;
            let mut size_bytes = [0u8; 4];
            read_at(&mut file, orig_at, &mut size_bytes)?;
            let original = u64::from(le_u32(&size_bytes, 0));
            let payload_offset = checked_add(orig_at, 4, "a BSA file payload")?;
            let payload_len = available - 4;
            let lz4_frame = if version == 105 && payload_len >= 4 {
                let mut magic = [0u8; 4];
                read_at(&mut file, payload_offset, &mut magic)?;
                u32::from_le_bytes(magic) == LZ4_FRAME_MAGIC
            } else {
                false
            };
            if lz4_frame {
                BsaPayload::Lz4Frame {
                    offset: payload_offset,
                    packed: payload_len,
                    original,
                }
            } else {
                BsaPayload::Zlib {
                    offset: payload_offset,
                    packed: payload_len,
                    original,
                }
            }
        } else {
            let offset = checked_add(raw.offset, prefix_len, "a BSA file payload")?;
            BsaPayload::Store {
                offset,
                len: stored_size - prefix_len,
            }
        };

        let (size, compressed_size, method) = match payload {
            BsaPayload::Store { len, .. } => (len, len, Method::Store),
            BsaPayload::Zlib {
                original, packed, ..
            } => (original, packed, Method::Deflate),
            BsaPayload::Lz4Frame {
                original, packed, ..
            } => (original, packed, Method::Unknown(0)),
        };

        let file_name = if has_file_names {
            names[index].clone()
        } else {
            format!("{:016x}", raw.hash)
        };
        let name = if raw.folder.is_empty() {
            file_name
        } else {
            format!("{}/{file_name}", raw.folder)
        };

        entries.push(Entry {
            index,
            name,
            is_directory: false,
            size,
            compressed: compressed_size,
            crc32: 0,
            method,
            encrypted: false,
            modified: None,
            attributes: 0,
        });
        members.push(payload);
    }

    Ok(Box::new(BsaArchive {
        file,
        entries,
        members,
    }))
}

impl Archive for BsaArchive {
    fn format(&self) -> Format {
        Format::Bsa
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        if index >= self.entries.len() {
            return Err(Error::Other(format!("the archive has no member {index}")));
        }
        let payload = self.members[index];
        stream_bsa(&mut self.file, payload, 0, None, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        length: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let Some(entry) = self.entries.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        let size = entry.size;
        let payload = self.members[index];
        if offset >= size || length == 0 {
            return Ok(());
        }
        let want = (size - offset).min(length as u64);
        stream_bsa(&mut self.file, payload, offset, Some(want), out)
    }
}

fn stream_bsa(
    file: &mut File,
    payload: BsaPayload,
    skip: u64,
    take: Option<u64>,
    out: &mut dyn Write,
) -> Result<()> {
    match payload {
        BsaPayload::Store { offset, len } => copy_range(file, offset, len, skip, take, out),
        BsaPayload::Zlib {
            offset,
            packed,
            original,
        } => {
            if take.is_some() && (skip >= original || take == Some(0)) {
                return Ok(());
            }
            file.seek(SeekFrom::Start(offset))?;
            let mut reader = ZlibDecoder::new((&mut *file).take(packed));
            decode_stream(&mut reader, original, skip, take, out)
        }
        BsaPayload::Lz4Frame {
            offset,
            packed,
            original,
        } => {
            if take.is_some() && (skip >= original || take == Some(0)) {
                return Ok(());
            }
            let mut handle = file.try_clone()?;
            handle.seek(SeekFrom::Start(offset))?;
            let limited = handle.take(packed);
            let mut reader = lz4::decoder(Box::new(limited), Some(original))?;
            decode_stream(&mut *reader, original, skip, take, out)
        }
    }
}

// ---------------------------------------------------------------- BA2

#[derive(Clone, Copy, PartialEq, Eq)]
enum Ba2Codec {
    Zlib,
    Lz4Block,
}

struct DxChunk {
    offset: u64,
    packed: u32,
    unpacked: u32,
}

enum Ba2Raw {
    General {
        name_hash: u32,
        ext: [u8; 4],
        dir_hash: u32,
        offset: u64,
        packed: u32,
        unpacked: u32,
    },
    Texture {
        name_hash: u32,
        ext: [u8; 4],
        dir_hash: u32,
        header: Vec<u8>,
        chunks: Vec<DxChunk>,
        unpacked: u64,
        disk: u64,
        any_packed: bool,
    },
}

enum Ba2Member {
    General {
        offset: u64,
        packed: u32,
        unpacked: u64,
        codec: Ba2Codec,
    },
    Texture {
        header: Vec<u8>,
        chunks: Vec<DxChunk>,
        codec: Ba2Codec,
    },
}

struct Ba2Archive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Ba2Member>,
}

fn open_ba2(mut file: File, file_len: u64) -> Result<Box<dyn Archive>> {
    if file_len < BA2_HEADER as u64 {
        return Err(Error::Damaged("the BA2 header is truncated".to_string()));
    }
    let mut base = [0u8; BA2_HEADER];
    read_at(&mut file, 0, &mut base)?;
    if &base[..4] != b"BTDX" {
        return Err(Error::Damaged(
            "the file does not start with a BA2 signature".to_string(),
        ));
    }

    let version = le_u32(&base, 4);
    let kind = [base[8], base[9], base[10], base[11]];
    if &kind != b"GNRL" && &kind != b"DX10" {
        return Err(Error::Unsupported(format!(
            "BA2 archive type {}",
            String::from_utf8_lossy(&kind)
        )));
    }
    let header_len = ba2_header_size(version, &kind).ok_or_else(|| {
        Error::Unsupported(format!(
            "BA2 version {version} with type {}",
            String::from_utf8_lossy(&kind)
        ))
    })?;
    if file_len < header_len as u64 {
        return Err(Error::Damaged("the BA2 header is truncated".to_string()));
    }
    let file_count_raw = le_u32(&base, 12);
    let name_table_offset = le_u64(&base, 16);
    let file_count = usize::try_from(file_count_raw)
        .map_err(|_| Error::Damaged("the BA2 file count is too large".to_string()))?;
    if file_count > MAX_ENTRIES {
        return Err(Error::Damaged(
            "the BA2 declares too many file records".to_string(),
        ));
    }

    let codec = if version == 3 {
        let mut extra = [0u8; 12];
        read_at(&mut file, 24, &mut extra)?;
        match le_u32(&extra, 8) {
            0 => Ba2Codec::Zlib,
            3 => Ba2Codec::Lz4Block,
            other => {
                return Err(Error::Unsupported(format!(
                    "BA2 compression method {other}"
                )))
            }
        }
    } else {
        Ba2Codec::Zlib
    };

    let min_record = if &kind == b"GNRL" {
        BA2_GNRL_RECORD as u64
    } else {
        BA2_DX10_RECORD as u64
    };
    let _records_min_end = (file_count as u64)
        .checked_mul(min_record)
        .and_then(|bytes| bytes.checked_add(header_len as u64))
        .filter(|&end| end <= file_len)
        .ok_or_else(|| {
            Error::Damaged("the BA2 file records run past the end of the file".to_string())
        })?;

    file.seek(SeekFrom::Start(header_len as u64))?;
    let mut raw: Vec<Ba2Raw> = Vec::with_capacity(file_count.min(4096));

    if &kind == b"GNRL" {
        for index in 0..file_count {
            let mut record = [0u8; BA2_GNRL_RECORD];
            read_exact_cur(&mut file, &mut record)?;
            let name_hash = le_u32(&record, 0);
            let mut ext = [0u8; 4];
            ext.copy_from_slice(&record[4..8]);
            let dir_hash = le_u32(&record, 8);
            let offset = le_u64(&record, 16);
            let packed = le_u32(&record, 24);
            let unpacked = le_u32(&record, 28);
            let stored_len = if packed != 0 {
                u64::from(packed)
            } else {
                u64::from(unpacked)
            };
            check_range(offset, stored_len, file_len, "a BA2 GNRL file's data").map_err(
                |error| match error {
                    Error::Damaged(message) => {
                        Error::Damaged(format!("BA2 GNRL record {index}: {message}"))
                    }
                    other => other,
                },
            )?;
            raw.push(Ba2Raw::General {
                name_hash,
                ext,
                dir_hash,
                offset,
                packed,
                unpacked,
            });
        }
    } else {
        for index in 0..file_count {
            let mut record = [0u8; BA2_DX10_RECORD];
            read_exact_cur(&mut file, &mut record)?;
            let name_hash = le_u32(&record, 0);
            let mut ext = [0u8; 4];
            ext.copy_from_slice(&record[4..8]);
            let dir_hash = le_u32(&record, 8);
            let num_chunks = usize::from(record[13]);
            let chunk_header_size = usize::from(le_u16(&record, 14));
            if chunk_header_size != 24 {
                return Err(Error::Damaged(format!(
                    "BA2 DX10 record {index} has a {chunk_header_size}-byte chunk header instead of 24"
                )));
            }
            let height = le_u16(&record, 16);
            let width = le_u16(&record, 18);
            let num_mips = record[20];
            let dxgi_format = record[21];
            let flags = le_u16(&record, 22);

            let mut chunks = Vec::with_capacity(num_chunks);
            let mut unpacked_total = 0u64;
            let mut disk_total = 0u64;
            let mut any_packed = false;
            for _ in 0..num_chunks {
                let mut chunk_record = [0u8; BA2_DX10_RECORD];
                read_exact_cur(&mut file, &mut chunk_record)?;
                let offset = le_u64(&chunk_record, 0);
                let packed = le_u32(&chunk_record, 8);
                let unpacked = le_u32(&chunk_record, 12);
                let stored_len = if packed != 0 {
                    u64::from(packed)
                } else {
                    u64::from(unpacked)
                };
                check_range(offset, stored_len, file_len, "a BA2 DX10 chunk's data")
                    .map_err(|error| match error {
                        Error::Damaged(message) => {
                            Error::Damaged(format!("BA2 DX10 record {index}: {message}"))
                        }
                        other => other,
                    })?;
                unpacked_total = unpacked_total
                    .checked_add(u64::from(unpacked))
                    .ok_or_else(|| {
                        Error::Damaged("a BA2 DX10 texture's size overflows".to_string())
                    })?;
                disk_total = disk_total.checked_add(stored_len).ok_or_else(|| {
                    Error::Damaged("a BA2 DX10 texture's disk size overflows".to_string())
                })?;
                if packed != 0 {
                    any_packed = true;
                }
                chunks.push(DxChunk {
                    offset,
                    packed,
                    unpacked,
                });
            }

            let header = dds_header(
                height,
                width,
                num_mips,
                dxgi_format,
                flags & 1 != 0,
            );
            raw.push(Ba2Raw::Texture {
                name_hash,
                ext,
                dir_hash,
                header,
                chunks,
                unpacked: unpacked_total,
                disk: disk_total,
                any_packed,
            });
        }
    }

    let records_end = file.stream_position()?;
    for item in &raw {
        match item {
            Ba2Raw::General {
                offset,
                packed,
                unpacked,
                ..
            } => {
                let stored = if *packed != 0 {
                    u64::from(*packed)
                } else {
                    u64::from(*unpacked)
                };
                if stored > 0 && *offset < records_end {
                    return Err(Error::Damaged(
                        "a BA2 GNRL file's data points inside the record table".to_string(),
                    ));
                }
            }
            Ba2Raw::Texture { chunks, .. } => {
                for chunk in chunks {
                    let stored = if chunk.packed != 0 {
                        u64::from(chunk.packed)
                    } else {
                        u64::from(chunk.unpacked)
                    };
                    if stored > 0 && chunk.offset < records_end {
                        return Err(Error::Damaged(
                            "a BA2 DX10 chunk's data points inside the record table".to_string(),
                        ));
                    }
                }
            }
        }
    }
    if name_table_offset != 0 {
        if name_table_offset < records_end || name_table_offset > file_len {
            return Err(Error::Damaged(
                "the BA2 name table offset lies outside the file's table area".to_string(),
            ));
        }
        file.seek(SeekFrom::Start(name_table_offset))?;
        let mut names = Vec::with_capacity(file_count.min(4096));
        for _ in 0..file_count {
            let mut length_bytes = [0u8; 2];
            read_exact_cur(&mut file, &mut length_bytes)?;
            let length = usize::from(u16::from_le_bytes(length_bytes));
            let mut bytes = vec![0u8; length];
            read_exact_cur(&mut file, &mut bytes)?;
            if bytes.last() == Some(&0) {
                bytes.pop();
            }
            names.push(normalize_name(&bytes));
        }
        build_ba2(file, raw, names, codec)
    } else {
        build_ba2(file, raw, Vec::new(), codec)
    }
}

fn build_ba2(
    file: File,
    raw: Vec<Ba2Raw>,
    names: Vec<String>,
    codec: Ba2Codec,
) -> Result<Box<dyn Archive>> {
    let archive_method = match codec {
        Ba2Codec::Zlib => Method::Deflate,
        Ba2Codec::Lz4Block => Method::Unknown(3),
    };
    let mut entries = Vec::with_capacity(raw.len().min(4096));
    let mut members = Vec::with_capacity(raw.len().min(4096));

    for (index, item) in raw.into_iter().enumerate() {
        match item {
            Ba2Raw::General {
                name_hash,
                ext,
                dir_hash,
                offset,
                packed,
                unpacked,
            } => {
                let name = names
                    .get(index)
                    .filter(|name| !name.is_empty())
                    .cloned()
                    .unwrap_or_else(|| fallback_ba2_name(dir_hash, name_hash, &ext));
                let (method, compressed) = if packed != 0 {
                    (archive_method, u64::from(packed))
                } else {
                    (Method::Store, u64::from(unpacked))
                };
                entries.push(Entry {
                    index,
                    name,
                    is_directory: false,
                    size: u64::from(unpacked),
                    compressed,
                    crc32: 0,
                    method,
                    encrypted: false,
                    modified: None,
                    attributes: 0,
                });
                members.push(Ba2Member::General {
                    offset,
                    packed,
                    unpacked: u64::from(unpacked),
                    codec,
                });
            }
            Ba2Raw::Texture {
                name_hash,
                ext,
                dir_hash,
                header,
                chunks,
                unpacked,
                disk,
                any_packed,
            } => {
                let name = names
                    .get(index)
                    .filter(|name| !name.is_empty())
                    .cloned()
                    .unwrap_or_else(|| fallback_ba2_name(dir_hash, name_hash, &ext));
                let method = if any_packed {
                    archive_method
                } else {
                    Method::Store
                };
                let size = checked_add(header.len() as u64, unpacked, "a BA2 DX10 texture size")?;
                entries.push(Entry {
                    index,
                    name,
                    is_directory: false,
                    size,
                    compressed: disk,
                    crc32: 0,
                    method,
                    encrypted: false,
                    modified: None,
                    attributes: 0,
                });
                members.push(Ba2Member::Texture {
                    header,
                    chunks,
                    codec,
                });
            }
        }
    }

    Ok(Box::new(Ba2Archive {
        file,
        entries,
        members,
    }))
}

fn fallback_ba2_name(dir_hash: u32, name_hash: u32, ext: &[u8; 4]) -> String {
    let extension = fixed_extension(ext);
    let stem = format!("{name_hash:08x}");
    let file = if extension.is_empty() {
        stem
    } else {
        format!("{stem}.{extension}")
    };
    if dir_hash == 0 {
        file
    } else {
        format!("{dir_hash:08x}/{file}")
    }
}

fn push_u32(out: &mut Vec<u8>, value: u32) {
    out.extend_from_slice(&value.to_le_bytes());
}

/// Builds a standard 148-byte DDS header: the 4-byte magic, a 124-byte DDS_HEADER whose pixel
/// format is `DX10`, and the 20-byte DDS_HEADER_DXT10 naming the record's DXGI format.
fn dds_header(
    height: u16,
    width: u16,
    num_mips: u8,
    dxgi_format: u8,
    cubemap: bool,
) -> Vec<u8> {
    const DDSD_CAPS: u32 = 0x0000_0001;
    const DDSD_HEIGHT: u32 = 0x0000_0002;
    const DDSD_WIDTH: u32 = 0x0000_0004;
    const DDSD_PIXELFORMAT: u32 = 0x0000_1000;
    const DDSD_MIPMAPCOUNT: u32 = 0x0002_0000;
    const DDSCAPS_COMPLEX: u32 = 0x0000_0008;
    const DDSCAPS_TEXTURE: u32 = 0x0000_1000;
    const DDSCAPS_MIPMAP: u32 = 0x0040_0000;
    const DDPF_FOURCC: u32 = 0x0000_0004;
    const DDS_DIMENSION_TEXTURE2D: u32 = 3;
    const DDS_RESOURCE_MISC_TEXTURECUBE: u32 = 4;
    const DDSCAPS2_CUBEMAP_ALL_FACES: u32 = 0xFE00;

    let mips = u32::from(num_mips.max(1));
    let flags =
        DDSD_CAPS | DDSD_HEIGHT | DDSD_WIDTH | DDSD_PIXELFORMAT | DDSD_MIPMAPCOUNT;
    let mut caps = DDSCAPS_TEXTURE;
    if mips > 1 {
        caps |= DDSCAPS_COMPLEX | DDSCAPS_MIPMAP;
    }
    let mut caps2 = 0u32;
    if cubemap {
        caps |= DDSCAPS_COMPLEX;
        caps2 = DDSCAPS2_CUBEMAP_ALL_FACES;
    }

    let mut out = Vec::with_capacity(DDS_HEADER_LEN);
    out.extend_from_slice(b"DDS ");
    push_u32(&mut out, 124);
    push_u32(&mut out, flags);
    push_u32(&mut out, u32::from(height));
    push_u32(&mut out, u32::from(width));
    push_u32(&mut out, 0);
    push_u32(&mut out, 0);
    push_u32(&mut out, mips);
    for _ in 0..11 {
        push_u32(&mut out, 0);
    }
    push_u32(&mut out, 32);
    push_u32(&mut out, DDPF_FOURCC);
    out.extend_from_slice(b"DX10");
    push_u32(&mut out, 0);
    push_u32(&mut out, 0);
    push_u32(&mut out, 0);
    push_u32(&mut out, 0);
    push_u32(&mut out, 0);
    push_u32(&mut out, caps);
    push_u32(&mut out, caps2);
    push_u32(&mut out, 0);
    push_u32(&mut out, 0);
    push_u32(&mut out, 0);
    push_u32(&mut out, u32::from(dxgi_format));
    push_u32(&mut out, DDS_DIMENSION_TEXTURE2D);
    push_u32(
        &mut out,
        if cubemap {
            DDS_RESOURCE_MISC_TEXTURECUBE
        } else {
            0
        },
    );
    push_u32(&mut out, 1);
    push_u32(&mut out, 0);
    out
}

impl Archive for Ba2Archive {
    fn format(&self) -> Format {
        Format::Bsa
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        if index >= self.entries.len() {
            return Err(Error::Other(format!("the archive has no member {index}")));
        }
        let file = &mut self.file;
        match &self.members[index] {
            Ba2Member::General {
                offset,
                packed,
                unpacked,
                codec,
            } => stream_ba2_general(
                file, *offset, *packed, *unpacked, *codec, 0, None, out,
            ),
            Ba2Member::Texture {
                header,
                chunks,
                codec,
            } => stream_dx10(file, header, chunks, *codec, 0, None, out),
        }
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        length: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let Some(entry) = self.entries.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        let size = entry.size;
        if offset >= size || length == 0 {
            return Ok(());
        }
        let want = (size - offset).min(length as u64);
        let file = &mut self.file;
        match &self.members[index] {
            Ba2Member::General {
                offset: data_offset,
                packed,
                unpacked,
                codec,
            } => stream_ba2_general(
                file,
                *data_offset,
                *packed,
                *unpacked,
                *codec,
                offset,
                Some(want),
                out,
            ),
            Ba2Member::Texture {
                header,
                chunks,
                codec,
            } => stream_dx10(file, header, chunks, *codec, offset, Some(want), out),
        }
    }
}

fn stream_ba2_general(
    file: &mut File,
    offset: u64,
    packed: u32,
    unpacked: u64,
    codec: Ba2Codec,
    skip: u64,
    take: Option<u64>,
    out: &mut dyn Write,
) -> Result<()> {
    if packed == 0 {
        return copy_range(file, offset, unpacked, skip, take, out);
    }
    if take.is_some() && (skip >= unpacked || take == Some(0)) {
        return Ok(());
    }
    match codec {
        Ba2Codec::Zlib => {
            file.seek(SeekFrom::Start(offset))?;
            let mut reader = ZlibDecoder::new((&mut *file).take(u64::from(packed)));
            decode_stream(&mut reader, unpacked, skip, take, out)
        }
        Ba2Codec::Lz4Block => {
            decode_lz4_block(file, offset, u64::from(packed), unpacked, skip, take, out)
        }
    }
}

fn stream_ba2_chunk(
    file: &mut File,
    chunk: &DxChunk,
    codec: Ba2Codec,
    skip: u64,
    take: Option<u64>,
    out: &mut dyn Write,
) -> Result<()> {
    let unpacked = u64::from(chunk.unpacked);
    if chunk.packed == 0 {
        return copy_range(file, chunk.offset, unpacked, skip, take, out);
    }
    if take.is_some() && (skip >= unpacked || take == Some(0)) {
        return Ok(());
    }
    match codec {
        Ba2Codec::Zlib => {
            file.seek(SeekFrom::Start(chunk.offset))?;
            let mut reader =
                ZlibDecoder::new((&mut *file).take(u64::from(chunk.packed)));
            decode_stream(&mut reader, unpacked, skip, take, out)
        }
        Ba2Codec::Lz4Block => decode_lz4_block(
            file,
            chunk.offset,
            u64::from(chunk.packed),
            unpacked,
            skip,
            take,
            out,
        ),
    }
}

const LZ4_WINDOW: usize = 64 * 1024;
const LZ4_WINDOW_MASK: usize = LZ4_WINDOW - 1;

/// Streams the uncompressed bytes of a raw LZ4 block (the BA2 v3 method 3 payload).
///
/// The block has no frame header, size prefix or checksum: its end is implied by the packed
/// length. Decoding keeps only a 64 KiB ring of recent output for back-references, so arbitrarily
/// large members and range reads do not need the whole block in memory. Declared output sizes are
/// checked by the caller's [`decode_stream`] sink.
struct Lz4BlockReader<R: Read> {
    input: R,
    state: Lz4State,
    token_match: u8,
    window: Vec<u8>,
    window_pos: usize,
    window_filled: usize,
}

#[derive(Clone, Copy)]
enum Lz4State {
    Token,
    Literals(usize),
    OffsetLow,
    OffsetHigh(u8),
    Match { offset: usize, left: usize },
    Done,
}

impl<R: Read> Lz4BlockReader<R> {
    fn new(input: R) -> Self {
        Self {
            input,
            state: Lz4State::Token,
            token_match: 0,
            window: vec![0u8; LZ4_WINDOW],
            window_pos: 0,
            window_filled: 0,
        }
    }

    fn read_byte(&mut self) -> io::Result<Option<u8>> {
        let mut byte = [0u8; 1];
        loop {
            match self.input.read(&mut byte) {
                Ok(0) => return Ok(None),
                Ok(_) => return Ok(Some(byte[0])),
                Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
                Err(error) => return Err(error),
            }
        }
    }

    fn read_length(&mut self, base: usize) -> io::Result<usize> {
        let mut length = base;
        loop {
            let Some(byte) = self.read_byte()? else {
                return Err(io::Error::new(
                    io::ErrorKind::UnexpectedEof,
                    "lz4: a block ends inside a length extension",
                ));
            };
            length = length.checked_add(usize::from(byte)).ok_or_else(|| {
                io::Error::new(io::ErrorKind::InvalidData, "lz4: a length overflows")
            })?;
            if byte != 255 {
                return Ok(length);
            }
        }
    }

    fn push_window(&mut self, byte: u8) {
        self.window[self.window_pos] = byte;
        self.window_pos = (self.window_pos + 1) & LZ4_WINDOW_MASK;
        if self.window_filled < LZ4_WINDOW {
            self.window_filled += 1;
        }
    }
}

impl<R: Read> Read for Lz4BlockReader<R> {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        if out.is_empty() {
            return Ok(0);
        }
        let mut written = 0usize;
        loop {
            if written == out.len() {
                return Ok(written);
            }
            match self.state {
                Lz4State::Done => return Ok(written),
                Lz4State::Token => match self.read_byte()? {
                    Some(token) => {
                        let mut literals = usize::from(token >> 4);
                        if literals == 15 {
                            literals = self.read_length(15)?;
                        }
                        self.token_match = token & 0x0F;
                        self.state = if literals == 0 {
                            Lz4State::OffsetLow
                        } else {
                            Lz4State::Literals(literals)
                        };
                    }
                    None => {
                        return Err(io::Error::new(
                            io::ErrorKind::UnexpectedEof,
                            "lz4: a block ends with a match instead of final literals",
                        ))
                    }
                },
                Lz4State::Literals(left) => {
                    let want = left.min(out.len() - written);
                    let slice = &mut out[written..written + want];
                    let read = loop {
                        match self.input.read(slice) {
                            Ok(0) => {
                                return Err(io::Error::new(
                                    io::ErrorKind::UnexpectedEof,
                                    "lz4: a block ends inside its literals",
                                ))
                            }
                            Ok(read) => break read,
                            Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
                            Err(error) => return Err(error),
                        }
                    };
                    for &byte in &slice[..read] {
                        self.push_window(byte);
                    }
                    written += read;
                    let left = left - read;
                    self.state = if left == 0 {
                        Lz4State::OffsetLow
                    } else {
                        Lz4State::Literals(left)
                    };
                }
                Lz4State::OffsetLow => match self.read_byte()? {
                    Some(low) => self.state = Lz4State::OffsetHigh(low),
                    None => self.state = Lz4State::Done,
                },
                Lz4State::OffsetHigh(low) => {
                    let Some(high) = self.read_byte()? else {
                        return Err(io::Error::new(
                            io::ErrorKind::UnexpectedEof,
                            "lz4: a block ends inside a match offset",
                        ));
                    };
                    let offset = usize::from(u16::from_le_bytes([low, high]));
                    if offset == 0 {
                        return Err(io::Error::new(
                            io::ErrorKind::InvalidData,
                            "lz4: a match offset is zero",
                        ));
                    }
                    if offset > self.window_filled {
                        return Err(io::Error::new(
                            io::ErrorKind::InvalidData,
                            "lz4: a match offset points before the data",
                        ));
                    }
                    let matched = if self.token_match == 15 {
                        self.read_length(19)?
                    } else {
                        usize::from(self.token_match) + 4
                    };
                    self.state = Lz4State::Match {
                        offset,
                        left: matched,
                    };
                }
                Lz4State::Match { offset, left } => {
                    let want = left.min(out.len() - written);
                    for _ in 0..want {
                        let at = (self.window_pos + LZ4_WINDOW - offset) & LZ4_WINDOW_MASK;
                        let byte = self.window[at];
                        out[written] = byte;
                        written += 1;
                        self.push_window(byte);
                    }
                    let left = left - want;
                    self.state = if left == 0 {
                        Lz4State::Token
                    } else {
                        Lz4State::Match { offset, left }
                    };
                }
            }
        }
    }
}

fn decode_lz4_block(
    file: &mut File,
    offset: u64,
    packed: u64,
    unpacked: u64,
    skip: u64,
    take: Option<u64>,
    out: &mut dyn Write,
) -> Result<()> {
    file.seek(SeekFrom::Start(offset))?;
    let limited = BufReader::with_capacity(BUFFER, (&mut *file).take(packed));
    let mut reader = Lz4BlockReader::new(limited);
    decode_stream(&mut reader, unpacked, skip, take, out)
}

fn stream_dx10(
    file: &mut File,
    header: &[u8],
    chunks: &[DxChunk],
    codec: Ba2Codec,
    skip: u64,
    take: Option<u64>,
    out: &mut dyn Write,
) -> Result<()> {
    let header_len = header.len() as u64;
    let mut total = header_len;
    for chunk in chunks {
        total = checked_add(total, u64::from(chunk.unpacked), "a BA2 DX10 texture")?;
    }
    if take == Some(0) || (take.is_some() && skip >= total) {
        return Ok(());
    }
    let want_end = match take {
        Some(length) => checked_add(skip, length, "a BA2 DX10 range")?,
        None => u64::MAX,
    };

    if skip < header_len {
        let start = skip as usize;
        let end = header_len.min(want_end) as usize;
        if start < end {
            out.write_all(&header[start..end])?;
        }
    }

    let mut logical = header_len;
    for chunk in chunks {
        let chunk_len = u64::from(chunk.unpacked);
        let chunk_end = checked_add(logical, chunk_len, "a BA2 DX10 chunk")?;
        if chunk_len > 0 && skip < chunk_end && want_end > logical {
            let local_start = skip.saturating_sub(logical);
            let local_end = want_end.min(chunk_end).saturating_sub(logical);
            let local_len = local_end.saturating_sub(local_start);
            if local_len > 0 {
                stream_ba2_chunk(
                    file,
                    chunk,
                    codec,
                    local_start,
                    Some(local_len),
                    out,
                )?;
            }
        }
        logical = chunk_end;
    }
    Ok(())
}
