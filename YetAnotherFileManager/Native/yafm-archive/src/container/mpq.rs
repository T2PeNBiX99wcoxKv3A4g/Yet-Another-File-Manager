//! Blizzard MPQ archives.
//!
//! The reader supports the classic 32-byte header and the 44-byte version 2 header with 64-bit
//! table and block offsets, including an optional `MPQ\x1B` user data header pointing at the real
//! header. Hash and block tables are decrypted with the classic MPQ block cipher. Members can be
//! stored as single units or split into sectors; sectorized files may be stored raw, compressed per
//! sector with zlib or bzip2, or have zero-length sparse sectors that expand to zero bytes. File
//! data encryption is supported through the name-derived key (including the `FIX_KEY` adjustment).
//!
//! MPQ has no central directory: file names live in an optional `(listfile)` member. When it is
//! present its lines are matched through the hash table (case-insensitive, with slash and backslash
//! treated alike) and the resulting names are exposed with forward slashes. `(listfile)` itself is
//! always named. Blocks that no listed name points at get deterministic `file_0000` names based on
//! their block index. Encrypted files whose names are unknown cannot derive their key and report
//! [`Error::Unsupported`]. PKWARE implode, Huffman, LZMA, ADPCM, sparse filters and other
//! unsupported compression masks are likewise reported as unsupported. Sector CRCs are ignored.

use std::collections::{HashMap, HashSet};
use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use bzip2::read::BzDecoder;
use flate2::read::ZlibDecoder;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const HEADER_V1_SIZE: usize = 32;
const HEADER_V2_SIZE: usize = 44;
/// A guard against hostile headers turning into huge sector buffers.
const MAX_SECTOR_SHIFT: u16 = 16;
/// A guard against runaway table sizes.
const MAX_ENTRIES: u32 = 2_000_000;
const MAX_TABLE_BYTES: u64 = 128 * 1024 * 1024;
/// A guard against reading an absurdly large `(listfile)` into memory at open.
const MAX_LISTFILE: u64 = 64 * 1024 * 1024;
const COPY_BUFFER: usize = 64 * 1024;

const HASH_TABLE_INDEX: u32 = 0x000;
const HASH_NAME_A: u32 = 0x100;
const HASH_NAME_B: u32 = 0x200;
const HASH_FILE_KEY: u32 = 0x300;
const HASH_KEY2_MIX: usize = 0x400;

const HASH_ENTRY_FREE: u32 = 0xFFFF_FFFF;
const HASH_ENTRY_DELETED: u32 = 0xFFFF_FFFE;

const FILE_IMPLODE: u32 = 0x0000_0100;
const FILE_COMPRESS: u32 = 0x0000_0200;
const FILE_ENCRYPTED: u32 = 0x0001_0000;
const FILE_FIX_KEY: u32 = 0x0002_0000;
const FILE_SINGLE_UNIT: u32 = 0x0100_0000;
const FILE_DELETE_MARKER: u32 = 0x0200_0000;

const COMPRESSION_ZLIB: u8 = 0x02;
const COMPRESSION_PKWARE: u8 = 0x08;
const COMPRESSION_BZIP2: u8 = 0x10;
const COMPRESSION_LZMA: u8 = 0x12;

/// The format whose signature this head carries, if any.
///
/// Only the two standard MPQ header positions are considered: the file itself and the 0x200
/// boundary after a user data header or another wrapper. Both the archive header and the user
/// data header magic name an MPQ archive.
pub fn signature(_path: &Path, head: &[u8]) -> Option<Format> {
    for offset in [0usize, 0x200] {
        let Some(bytes) = head.get(offset..offset + 4) else {
            continue;
        };
        if bytes == b"MPQ\x1A" || bytes == b"MPQ\x1B" {
            return Some(Format::Mpq);
        }
    }
    None
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    let base = locate_header(&mut file, file_len)?;
    let header = read_header(&mut file, file_len, base)?;

    let hash_key = hash_string(b"(hash table)", HASH_FILE_KEY);
    let block_key = hash_string(b"(block table)", HASH_FILE_KEY);
    let hash_table = read_hash_table(&mut file, file_len, base, &header, hash_key)?;
    let block_table = read_block_table(&mut file, file_len, base, &header, block_key)?;

    let mut archive = MpqArchive {
        file,
        file_len,
        base,
        sector_size: header.sector_size,
        entries: Vec::new(),
        members: Vec::new(),
        hash_table,
        block_table,
    };
    archive.load_entries()?;
    Ok(Box::new(archive))
}

struct Header {
    sector_size: u64,
    hash_table_pos: u64,
    block_table_pos: u64,
    hi_block_table_pos: u64,
    hash_table_count: u32,
    block_table_count: u32,
}

#[derive(Clone, Copy)]
struct HashEntry {
    name1: u32,
    name2: u32,
    block_index: u32,
}

#[derive(Clone, Copy)]
struct BlockEntry {
    offset: u64,
    compressed: u32,
    file_size: u32,
    flags: u32,
}

struct Member {
    block_index: u32,
    key_name: Option<Vec<u8>>,
}

struct MpqArchive {
    file: File,
    file_len: u64,
    base: u64,
    sector_size: u64,
    entries: Vec<Entry>,
    members: Vec<Member>,
    hash_table: Vec<HashEntry>,
    block_table: Vec<BlockEntry>,
}

/// Finds the MPQ header, either at offset 0, at 0x200, or through an `MPQ\x1B` user data header
/// found at one of those two positions.
fn locate_header(file: &mut File, file_len: u64) -> Result<u64> {
    for candidate in [0u64, 0x200] {
        let Some(end) = candidate.checked_add(4) else {
            continue;
        };
        if end > file_len {
            continue;
        }
        let mut magic = [0u8; 4];
        read_exact_at(file, candidate, &mut magic)?;
        if magic == *b"MPQ\x1A" {
            return Ok(candidate);
        }
        if magic != *b"MPQ\x1B" {
            continue;
        }
        if candidate.checked_add(12).is_none_or(|shunt_end| shunt_end > file_len) {
            return Err(Error::Damaged(
                "the MPQ user data header is truncated".to_string(),
            ));
        }
        let mut shunt = [0u8; 12];
        read_exact_at(file, candidate, &mut shunt)?;
        let header_offset = u64::from(le_u32(&shunt[8..12]));
        if header_offset == 0 {
            return Err(Error::Damaged(
                "the MPQ user data header points at itself".to_string(),
            ));
        }
        let base = candidate.checked_add(header_offset).ok_or_else(|| {
            Error::Damaged("the MPQ user data header offset overflows".to_string())
        })?;
        if base.checked_add(4).is_none_or(|end| end > file_len) {
            return Err(Error::Damaged(
                "the MPQ user data header points past the end of the file".to_string(),
            ));
        }
        let mut header_magic = [0u8; 4];
        read_exact_at(file, base, &mut header_magic)?;
        if header_magic != *b"MPQ\x1A" {
            return Err(Error::Damaged(
                "the MPQ user data header does not point at an MPQ header".to_string(),
            ));
        }
        return Ok(base);
    }
    Err(Error::Damaged(
        "the file does not contain an MPQ header".to_string(),
    ))
}

fn read_header(file: &mut File, file_len: u64, base: u64) -> Result<Header> {
    if base
        .checked_add(HEADER_V1_SIZE as u64)
        .is_none_or(|end| end > file_len)
    {
        return Err(Error::Damaged("the MPQ header is truncated".to_string()));
    }
    let mut raw = [0u8; HEADER_V2_SIZE];
    read_exact_at(file, base, &mut raw[..HEADER_V1_SIZE])?;
    if raw[..4] != *b"MPQ\x1A" {
        return Err(Error::Damaged(
            "the file does not start with an MPQ header".to_string(),
        ));
    }

    let header_size = le_u32(&raw[4..8]);
    let archive_size = le_u32(&raw[8..12]);
    let version = le_u16(&raw[12..14]);
    let sector_shift = le_u16(&raw[14..16]);
    if version > 1 {
        return Err(Error::Unsupported(format!("MPQ format version {version}")));
    }
    let expected_size = if version == 0 {
        HEADER_V1_SIZE
    } else {
        HEADER_V2_SIZE
    };
    if header_size as usize != expected_size {
        return Err(Error::Damaged(format!(
            "the MPQ header size {header_size} does not match format version {version}"
        )));
    }
    if version == 1 {
        if base
            .checked_add(HEADER_V2_SIZE as u64)
            .is_none_or(|end| end > file_len)
        {
            return Err(Error::Damaged(
                "the MPQ version 2 header is truncated".to_string(),
            ));
        }
        let rest = base.checked_add(HEADER_V1_SIZE as u64).ok_or_else(|| {
            Error::Damaged("the MPQ header offset overflows".to_string())
        })?;
        read_exact_at(file, rest, &mut raw[HEADER_V1_SIZE..HEADER_V2_SIZE])?;
    }
    if sector_shift > MAX_SECTOR_SHIFT {
        return Err(Error::Damaged(format!(
            "the MPQ sector shift {sector_shift} is invalid"
        )));
    }
    if archive_size != 0 && u64::from(archive_size) > file_len {
        return Err(Error::Damaged(
            "the MPQ archive size extends past the end of the file".to_string(),
        ));
    }

    let mut hash_table_pos = u64::from(le_u32(&raw[16..20]));
    let mut block_table_pos = u64::from(le_u32(&raw[20..24]));
    let hash_table_count = le_u32(&raw[24..28]);
    let block_table_count = le_u32(&raw[28..32]);
    let mut hi_block_table_pos = 0u64;
    if version == 1 {
        hi_block_table_pos = le_u64(&raw[32..40]);
        let hash_hi = le_u16(&raw[40..42]);
        let block_hi = le_u16(&raw[42..44]);
        hash_table_pos |= u64::from(hash_hi) << 32;
        block_table_pos |= u64::from(block_hi) << 32;
    }

    if hash_table_count > MAX_ENTRIES || block_table_count > MAX_ENTRIES {
        return Err(Error::Damaged(
            "the MPQ file tables are too large".to_string(),
        ));
    }
    if hash_table_count != 0 && !hash_table_count.is_power_of_two() {
        return Err(Error::Damaged(
            "the MPQ hash table size is not a power of two".to_string(),
        ));
    }

    Ok(Header {
        sector_size: 512u64 << sector_shift,
        hash_table_pos,
        block_table_pos,
        hi_block_table_pos,
        hash_table_count,
        block_table_count,
    })
}

fn read_hash_table(
    file: &mut File,
    file_len: u64,
    base: u64,
    header: &Header,
    key: u32,
) -> Result<Vec<HashEntry>> {
    let count = header.hash_table_count;
    if count == 0 {
        return Ok(Vec::new());
    }
    let bytes_len = u64::from(count)
        .checked_mul(16)
        .ok_or_else(|| Error::Damaged("the MPQ hash table size overflows".to_string()))?;
    if bytes_len > MAX_TABLE_BYTES {
        return Err(Error::Damaged(
            "the MPQ hash table is too large".to_string(),
        ));
    }
    let start = base
        .checked_add(header.hash_table_pos)
        .ok_or_else(|| Error::Damaged("the MPQ hash table offset overflows".to_string()))?;
    let end = start
        .checked_add(bytes_len)
        .ok_or_else(|| Error::Damaged("the MPQ hash table size overflows".to_string()))?;
    if end > file_len {
        return Err(Error::Damaged(
            "the MPQ hash table extends past the end of the file".to_string(),
        ));
    }
    let len = usize::try_from(bytes_len)
        .map_err(|_| Error::Damaged("the MPQ hash table is too large".to_string()))?;
    let mut bytes = vec![0u8; len];
    read_exact_at(file, start, &mut bytes)?;
    decrypt_block(&mut bytes, key);

    let mut entries = Vec::with_capacity(count as usize);
    for entry in bytes.chunks_exact(16) {
        entries.push(HashEntry {
            name1: le_u32(&entry[0..4]),
            name2: le_u32(&entry[4..8]),
            block_index: le_u32(&entry[12..16]),
        });
    }
    Ok(entries)
}

fn read_block_table(
    file: &mut File,
    file_len: u64,
    base: u64,
    header: &Header,
    key: u32,
) -> Result<Vec<BlockEntry>> {
    let count = header.block_table_count;
    if count == 0 {
        return Ok(Vec::new());
    }
    let bytes_len = u64::from(count)
        .checked_mul(16)
        .ok_or_else(|| Error::Damaged("the MPQ block table size overflows".to_string()))?;
    if bytes_len > MAX_TABLE_BYTES {
        return Err(Error::Damaged(
            "the MPQ block table is too large".to_string(),
        ));
    }
    let start = base
        .checked_add(header.block_table_pos)
        .ok_or_else(|| Error::Damaged("the MPQ block table offset overflows".to_string()))?;
    let end = start
        .checked_add(bytes_len)
        .ok_or_else(|| Error::Damaged("the MPQ block table size overflows".to_string()))?;
    if end > file_len {
        return Err(Error::Damaged(
            "the MPQ block table extends past the end of the file".to_string(),
        ));
    }
    let len = usize::try_from(bytes_len)
        .map_err(|_| Error::Damaged("the MPQ block table is too large".to_string()))?;
    let mut bytes = vec![0u8; len];
    read_exact_at(file, start, &mut bytes)?;
    decrypt_block(&mut bytes, key);

    let mut high_offsets = Vec::new();
    if header.hi_block_table_pos != 0 {
        let hi_len = u64::from(count)
            .checked_mul(2)
            .ok_or_else(|| Error::Damaged("the MPQ hi-block table size overflows".to_string()))?;
        let hi_start = base.checked_add(header.hi_block_table_pos).ok_or_else(|| {
            Error::Damaged("the MPQ hi-block table offset overflows".to_string())
        })?;
        let hi_end = hi_start
            .checked_add(hi_len)
            .ok_or_else(|| Error::Damaged("the MPQ hi-block table size overflows".to_string()))?;
        if hi_end > file_len {
            return Err(Error::Damaged(
                "the MPQ hi-block table extends past the end of the file".to_string(),
            ));
        }
        let hi_len = usize::try_from(hi_len).map_err(|_| {
            Error::Damaged("the MPQ hi-block table is too large".to_string())
        })?;
        let mut raw_hi = vec![0u8; hi_len];
        read_exact_at(file, hi_start, &mut raw_hi)?;
        high_offsets.reserve(count as usize);
        for chunk in raw_hi.chunks_exact(2) {
            high_offsets.push(le_u16(chunk));
        }
    }

    let mut entries = Vec::with_capacity(count as usize);
    for (index, entry) in bytes.chunks_exact(16).enumerate() {
        let low = u64::from(le_u32(&entry[0..4]));
        let high = high_offsets
            .get(index)
            .copied()
            .map_or(0u64, |value| u64::from(value) << 32);
        entries.push(BlockEntry {
            offset: high | low,
            compressed: le_u32(&entry[4..8]),
            file_size: le_u32(&entry[8..12]),
            flags: le_u32(&entry[12..16]),
        });
    }
    Ok(entries)
}

impl MpqArchive {
    fn is_file_block(&self, block_index: u32) -> bool {
        self.block_table
            .get(block_index as usize)
            .is_some_and(|block| block.flags & FILE_DELETE_MARKER == 0)
    }

    fn lookup_block(&self, name: &[u8]) -> Option<u32> {
        let count = self.hash_table.len();
        if count == 0 {
            return None;
        }
        let mask = count - 1;
        let start = (hash_string(name, HASH_TABLE_INDEX) as usize) & mask;
        let want_a = hash_string(name, HASH_NAME_A);
        let want_b = hash_string(name, HASH_NAME_B);
        let mut index = start;
        for _ in 0..count {
            let entry = self.hash_table[index];
            if entry.block_index == HASH_ENTRY_FREE {
                return None;
            }
            if entry.block_index != HASH_ENTRY_DELETED
                && entry.name1 == want_a
                && entry.name2 == want_b
                && (entry.block_index as usize) < self.block_table.len()
                && self.is_file_block(entry.block_index)
            {
                return Some(entry.block_index);
            }
            index = (index + 1) & mask;
            if index == start {
                break;
            }
        }
        None
    }

    fn extract_block_to(
        &mut self,
        block_index: u32,
        key_name: Option<&[u8]>,
        out: &mut dyn Write,
    ) -> Result<()> {
        let block = *self
            .block_table
            .get(block_index as usize)
            .ok_or_else(|| Error::Damaged(format!("the MPQ block {block_index} is missing")))?;
        extract_block(
            &mut self.file,
            self.base,
            self.file_len,
            self.sector_size,
            &block,
            key_name,
            out,
        )
    }

    fn load_entries(&mut self) -> Result<()> {
        let mut names: HashMap<u32, (String, Vec<u8>)> = HashMap::new();

        if let Some(block_index) = self.lookup_block(b"(listfile)") {
            names.insert(
                block_index,
                ("(listfile)".to_string(), b"(listfile)".to_vec()),
            );
            let listfile_size = u64::from(self.block_table[block_index as usize].file_size);
            if listfile_size <= MAX_LISTFILE {
                let mut data = Vec::new();
                self.extract_block_to(block_index, Some(b"(listfile)"), &mut data)?;
                self.register_listfile_names(&data, &mut names);
            }
        }

        let mut seen = HashSet::new();
        let mut entries = Vec::new();
        let mut members = Vec::new();
        for entry in &self.hash_table {
            let block_index = entry.block_index;
            if block_index == HASH_ENTRY_FREE || block_index == HASH_ENTRY_DELETED {
                continue;
            }
            if block_index as usize >= self.block_table.len() {
                return Err(Error::Damaged(format!(
                    "the MPQ hash table references block {block_index}, which does not exist"
                )));
            }
            if !self.is_file_block(block_index) || !seen.insert(block_index) {
                continue;
            }
            let block = self.block_table[block_index as usize];
            let start = self.base.checked_add(block.offset).ok_or_else(|| {
                Error::Damaged("the MPQ member offset overflows".to_string())
            })?;
            let end = start.checked_add(u64::from(block.compressed)).ok_or_else(|| {
                Error::Damaged("the MPQ member size overflows".to_string())
            })?;
            if end > self.file_len {
                return Err(Error::Damaged(format!(
                    "the MPQ member in block {block_index} extends past the end of the file"
                )));
            }
            let (name, key_name) = match names.remove(&block_index) {
                Some((name, key)) => (name, Some(key)),
                None => (format!("file_{block_index:04}"), None),
            };
            let index = entries.len();
            entries.push(Entry {
                index,
                name,
                is_directory: false,
                size: u64::from(block.file_size),
                compressed: u64::from(block.compressed),
                crc32: 0,
                method: Method::Store,
                encrypted: block.flags & FILE_ENCRYPTED != 0,
                modified: None,
                attributes: block.flags,
            });
            members.push(Member {
                block_index,
                key_name,
            });
        }
        self.entries = entries;
        self.members = members;
        Ok(())
    }

    fn register_listfile_names(
        &self,
        data: &[u8],
        names: &mut HashMap<u32, (String, Vec<u8>)>,
    ) {
        for (line_number, raw_line) in data.split(|&byte| byte == b'\n').enumerate() {
            let mut line = raw_line;
            if line_number == 0 {
                if let Some(rest) = line.strip_prefix(&[0xEF, 0xBB, 0xBF]) {
                    line = rest;
                }
            }
            if let Some(rest) = line.strip_suffix(b"\r") {
                line = rest;
            }
            let line = trim_ascii_whitespace(line);
            if line.is_empty() || matches!(line.first(), Some(b';' | b'#')) {
                continue;
            }
            let Some(block_index) = self.lookup_block(line) else {
                continue;
            };
            if !names.contains_key(&block_index) {
                let display = String::from_utf8_lossy(line).replace('\\', "/");
                let display = display.trim_start_matches('/').to_string();
                if !display.is_empty() {
                    names.insert(block_index, (display, line.to_vec()));
                }
            }
        }
    }
}

impl Archive for MpqArchive {
    fn format(&self) -> Format {
        Format::Mpq
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let Some(member) = self.members.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        let block_index = member.block_index;
        let key_name = member.key_name.clone();
        self.extract_block_to(block_index, key_name.as_deref(), out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        length: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let Some(member) = self.members.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        let block_index = member.block_index;
        let key_name = member.key_name.clone();
        let block = *self
            .block_table
            .get(block_index as usize)
            .ok_or_else(|| Error::Damaged(format!("the MPQ block {block_index} is missing")))?;
        extract_block_range(
            &mut self.file,
            self.base,
            self.file_len,
            self.sector_size,
            &block,
            key_name.as_deref(),
            offset,
            length,
            out,
        )
    }
}

fn extract_block(
    file: &mut File,
    base: u64,
    file_len: u64,
    sector_size: u64,
    block: &BlockEntry,
    key_name: Option<&[u8]>,
    out: &mut dyn Write,
) -> Result<()> {
    if block.file_size == 0 {
        return Ok(());
    }
    let encrypted = block.flags & FILE_ENCRYPTED != 0;
    let key = encrypted
        .then(|| file_key(block, key_name))
        .transpose()?;
    let block_start = block_data_start(base, file_len, block)?;

    if block.flags & FILE_SINGLE_UNIT != 0 {
        let compressed_flags = block.flags & (FILE_COMPRESS | FILE_IMPLODE) != 0;
        if !compressed_flags && !encrypted {
            if u64::from(block.compressed) < u64::from(block.file_size) {
                return Err(Error::Damaged(
                    "the MPQ single-unit file is truncated".to_string(),
                ));
            }
            return copy_exact(file, block_start, u64::from(block.file_size), out);
        }
        return extract_single_unit(file, block, block_start, encrypted, key, out);
    }

    let file_size = u64::from(block.file_size);
    let sector_count = file_size
        .checked_add(sector_size - 1)
        .ok_or_else(|| Error::Damaged("the MPQ sector count overflows".to_string()))?
        / sector_size;
    let compressed = block.flags & (FILE_COMPRESS | FILE_IMPLODE) != 0;
    let offsets = if compressed {
        Some(load_sector_offsets(
            file,
            block_start,
            block,
            sector_count,
            encrypted,
            key,
        )?)
    } else {
        None
    };

    for sector_index in 0..sector_count {
        let sector = read_sector(
            file,
            block_start,
            block,
            sector_size,
            sector_index,
            sector_count,
            file_size,
            encrypted,
            key,
            offsets.as_deref(),
        )?;
        out.write_all(&sector)?;
    }
    Ok(())
}

fn extract_block_range(
    file: &mut File,
    base: u64,
    file_len: u64,
    sector_size: u64,
    block: &BlockEntry,
    key_name: Option<&[u8]>,
    offset: u64,
    length: usize,
    out: &mut dyn Write,
) -> Result<()> {
    let size = u64::from(block.file_size);
    if offset >= size || length == 0 {
        return Ok(());
    }
    let want = (size - offset).min(length as u64);
    let encrypted = block.flags & FILE_ENCRYPTED != 0;
    let key = encrypted
        .then(|| file_key(block, key_name))
        .transpose()?;
    let block_start = block_data_start(base, file_len, block)?;
    let compressed = block.flags & (FILE_COMPRESS | FILE_IMPLODE) != 0;

    if block.flags & FILE_SINGLE_UNIT != 0 {
        if !compressed && !encrypted {
            if offset
                .checked_add(want)
                .is_none_or(|end| end > u64::from(block.compressed))
            {
                return Err(Error::Damaged(
                    "the MPQ single-unit range lies past its block".to_string(),
                ));
            }
            return copy_exact(file, block_start + offset, want, out);
        }
        let mut all = Vec::new();
        extract_single_unit(file, block, block_start, encrypted, key, &mut all)?;
        let from = usize::try_from(offset)
            .map_err(|_| Error::Damaged("the MPQ range offset is too large".to_string()))?;
        let to = usize::try_from(offset + want)
            .map_err(|_| Error::Damaged("the MPQ range end is too large".to_string()))?;
        if to > all.len() || from > to {
            return Err(Error::Damaged(
                "the MPQ single-unit range lies past the member".to_string(),
            ));
        }
        out.write_all(&all[from..to])?;
        return Ok(());
    }

    let file_size = size;
    let sector_count = file_size
        .checked_add(sector_size - 1)
        .ok_or_else(|| Error::Damaged("the MPQ sector count overflows".to_string()))?
        / sector_size;

    if !compressed && !encrypted {
        if offset
            .checked_add(want)
            .is_none_or(|end| end > u64::from(block.compressed))
        {
            return Err(Error::Damaged(
                "the MPQ sector range lies past its block".to_string(),
            ));
        }
        return copy_exact(file, block_start + offset, want, out);
    }

    let offsets = if compressed {
        Some(load_sector_offsets(
            file,
            block_start,
            block,
            sector_count,
            encrypted,
            key,
        )?)
    } else {
        None
    };
    let end = offset
        .checked_add(want)
        .ok_or_else(|| Error::Damaged("the MPQ range end overflows".to_string()))?;
    let first = offset / sector_size;
    let last = (end - 1) / sector_size;
    for sector_index in first..=last {
        let sector = read_sector(
            file,
            block_start,
            block,
            sector_size,
            sector_index,
            sector_count,
            file_size,
            encrypted,
            key,
            offsets.as_deref(),
        )?;
        let sector_start = sector_index
            .checked_mul(sector_size)
            .ok_or_else(|| Error::Damaged("the MPQ sector offset overflows".to_string()))?;
        let take_start = offset.max(sector_start) - sector_start;
        let sector_end = sector_start
            .checked_add(sector.len() as u64)
            .ok_or_else(|| Error::Damaged("the MPQ sector end overflows".to_string()))?;
        let take_end = end.min(sector_end) - sector_start;
        let from = usize::try_from(take_start)
            .map_err(|_| Error::Damaged("the MPQ range offset is too large".to_string()))?;
        let to = usize::try_from(take_end)
            .map_err(|_| Error::Damaged("the MPQ range end is too large".to_string()))?;
        if from > to || to > sector.len() {
            return Err(Error::Damaged(
                "the MPQ sector range lies past the sector".to_string(),
            ));
        }
        out.write_all(&sector[from..to])?;
    }
    Ok(())
}

fn block_data_start(base: u64, file_len: u64, block: &BlockEntry) -> Result<u64> {
    let start = base
        .checked_add(block.offset)
        .ok_or_else(|| Error::Damaged("the MPQ block offset overflows".to_string()))?;
    let end = start
        .checked_add(u64::from(block.compressed))
        .ok_or_else(|| Error::Damaged("the MPQ block size overflows".to_string()))?;
    if end > file_len {
        return Err(Error::Damaged(
            "the MPQ block extends past the end of the file".to_string(),
        ));
    }
    Ok(start)
}

fn file_key(block: &BlockEntry, key_name: Option<&[u8]>) -> Result<u32> {
    let name = key_name.ok_or_else(|| {
        Error::Unsupported(
            "the encrypted MPQ member has no known file name to derive its key".to_string(),
        )
    })?;
    let mut key = hash_string(name, HASH_FILE_KEY);
    if block.flags & FILE_FIX_KEY != 0 {
        key = key.wrapping_add(block.offset as u32) ^ block.file_size;
    }
    Ok(key)
}

fn extract_single_unit(
    file: &mut File,
    block: &BlockEntry,
    block_start: u64,
    encrypted: bool,
    key: Option<u32>,
    out: &mut dyn Write,
) -> Result<()> {
    let compressed_len = usize::try_from(block.compressed)
        .map_err(|_| Error::Damaged("the MPQ single-unit block is too large".to_string()))?;
    let mut raw = vec![0u8; compressed_len];
    read_exact_at(file, block_start, &mut raw)?;
    if encrypted {
        let key = key.ok_or_else(|| {
            Error::Unsupported(
                "the encrypted MPQ member has no known file name to derive its key".to_string(),
            )
        })?;
        decrypt_block(&mut raw, key);
    }

    let file_size = usize::try_from(block.file_size)
        .map_err(|_| Error::Damaged("the MPQ member is too large".to_string()))?;
    if block.flags & FILE_COMPRESS != 0 {
        let decoded = decompress_sector(&raw, file_size)?;
        out.write_all(&decoded)?;
        return Ok(());
    }
    if block.flags & FILE_IMPLODE != 0 {
        return Err(Error::Unsupported(
            "MPQ PKWARE implode compression".to_string(),
        ));
    }
    if raw.len() < file_size {
        return Err(Error::Damaged(
            "the MPQ single-unit file is truncated".to_string(),
        ));
    }
    out.write_all(&raw[..file_size])?;
    Ok(())
}

fn load_sector_offsets(
    file: &mut File,
    block_start: u64,
    block: &BlockEntry,
    sector_count: u64,
    encrypted: bool,
    key: Option<u32>,
) -> Result<Vec<u32>> {
    let entries = sector_count
        .checked_add(1)
        .ok_or_else(|| Error::Damaged("the MPQ sector offset count overflows".to_string()))?;
    let table_len = entries
        .checked_mul(4)
        .ok_or_else(|| Error::Damaged("the MPQ sector offset table size overflows".to_string()))?;
    if table_len > u64::from(block.compressed) {
        return Err(Error::Damaged(
            "the MPQ sector offset table is larger than its block".to_string(),
        ));
    }
    if table_len > MAX_TABLE_BYTES {
        return Err(Error::Damaged(
            "the MPQ sector offset table is too large".to_string(),
        ));
    }
    let len = usize::try_from(table_len)
        .map_err(|_| Error::Damaged("the MPQ sector offset table is too large".to_string()))?;
    let mut bytes = vec![0u8; len];
    read_exact_at(file, block_start, &mut bytes)?;
    if encrypted {
        let key = key.ok_or_else(|| {
            Error::Unsupported(
                "the encrypted MPQ member has no known file name to derive its key".to_string(),
            )
        })?;
        decrypt_block(&mut bytes, key.wrapping_sub(1));
    }

    let mut offsets = Vec::with_capacity(entries as usize);
    for chunk in bytes.chunks_exact(4) {
        offsets.push(le_u32(chunk));
    }
    let first = *offsets
        .first()
        .ok_or_else(|| Error::Damaged("the MPQ sector offset table is empty".to_string()))?;
    let last = *offsets
        .last()
        .ok_or_else(|| Error::Damaged("the MPQ sector offset table is empty".to_string()))?;
    let table_len = u32::try_from(table_len)
        .map_err(|_| Error::Damaged("the MPQ sector offset table is too large".to_string()))?;
    if first < table_len {
        return Err(Error::Damaged(
            "the MPQ sector offset table overlaps the sector data".to_string(),
        ));
    }
    if last > block.compressed {
        return Err(Error::Damaged(
            "the MPQ sector offsets extend past the block".to_string(),
        ));
    }
    for pair in offsets.windows(2) {
        if pair[1] < pair[0] {
            return Err(Error::Damaged(
                "the MPQ sector offsets are not ordered".to_string(),
            ));
        }
    }
    Ok(offsets)
}

#[allow(clippy::too_many_arguments)]
fn read_sector(
    file: &mut File,
    block_start: u64,
    block: &BlockEntry,
    sector_size: u64,
    sector_index: u64,
    _sector_count: u64,
    file_size: u64,
    encrypted: bool,
    key: Option<u32>,
    offsets: Option<&[u32]>,
) -> Result<Vec<u8>> {
    let logical_start = sector_index
        .checked_mul(sector_size)
        .ok_or_else(|| Error::Damaged("the MPQ sector offset overflows".to_string()))?;
    let remaining = file_size
        .checked_sub(logical_start)
        .ok_or_else(|| Error::Damaged("the MPQ sector lies past the member".to_string()))?;
    let uncompressed_len = remaining.min(sector_size);
    let uncompressed_len = usize::try_from(uncompressed_len)
        .map_err(|_| Error::Damaged("the MPQ sector is too large".to_string()))?;

    let (raw_rel, raw_len) = if let Some(offsets) = offsets {
        let index = usize::try_from(sector_index)
            .map_err(|_| Error::Damaged("the MPQ sector index is too large".to_string()))?;
        let first = *offsets
            .get(index)
            .ok_or_else(|| Error::Damaged("the MPQ sector offset is missing".to_string()))?;
        let next = *offsets
            .get(index + 1)
            .ok_or_else(|| Error::Damaged("the MPQ sector offset is missing".to_string()))?;
        let length = next.checked_sub(first).ok_or_else(|| {
            Error::Damaged("the MPQ sector offsets are not ordered".to_string())
        })?;
        (u64::from(first), u64::from(length))
    } else {
        (logical_start, uncompressed_len as u64)
    };

    if raw_len == 0 {
        return Ok(vec![0u8; uncompressed_len]);
    }
    if raw_len > sector_size {
        return Err(Error::Damaged(
            "the MPQ sector is larger than the sector size".to_string(),
        ));
    }
    let raw_end = raw_rel
        .checked_add(raw_len)
        .ok_or_else(|| Error::Damaged("the MPQ sector size overflows".to_string()))?;
    if raw_end > u64::from(block.compressed) {
        return Err(Error::Damaged(
            "the MPQ sector lies outside its block".to_string(),
        ));
    }
    let raw_len = usize::try_from(raw_len)
        .map_err(|_| Error::Damaged("the MPQ sector is too large".to_string()))?;
    let mut data = vec![0u8; raw_len];
    let data_start = block_start
        .checked_add(raw_rel)
        .ok_or_else(|| Error::Damaged("the MPQ sector offset overflows".to_string()))?;
    read_exact_at(file, data_start, &mut data)?;
    if encrypted {
        let key = key.ok_or_else(|| {
            Error::Unsupported(
                "the encrypted MPQ member has no known file name to derive its key".to_string(),
            )
        })?;
        let sector_key = key.wrapping_add(u32::try_from(sector_index).map_err(|_| {
            Error::Damaged("the MPQ sector index is too large".to_string())
        })?);
        decrypt_block(&mut data, sector_key);
    }

    if raw_len == uncompressed_len {
        return Ok(data);
    }
    if raw_len < uncompressed_len {
        if block.flags & FILE_COMPRESS != 0 {
            return decompress_sector(&data, uncompressed_len);
        }
        if block.flags & FILE_IMPLODE != 0 {
            return Err(Error::Unsupported(
                "MPQ PKWARE implode compression".to_string(),
            ));
        }
        return Err(Error::Damaged(
            "the MPQ uncompressed sector is shorter than its logical size".to_string(),
        ));
    }
    Err(Error::Damaged(
        "the MPQ sector is larger than its logical size".to_string(),
    ))
}

fn decompress_sector(data: &[u8], expected: usize) -> Result<Vec<u8>> {
    let Some((&mask, payload)) = data.split_first() else {
        return Err(Error::Damaged(
            "the MPQ compressed sector is empty".to_string(),
        ));
    };
    if mask == COMPRESSION_ZLIB {
        return decode_limited(ZlibDecoder::new(payload), expected, "zlib");
    }
    if mask == COMPRESSION_BZIP2 {
        return decode_limited(BzDecoder::new(payload), expected, "bzip2");
    }
    if mask == COMPRESSION_LZMA {
        return Err(Error::Unsupported(
            "MPQ LZMA compression".to_string(),
        ));
    }
    if mask == COMPRESSION_PKWARE {
        return Err(Error::Unsupported(
            "MPQ PKWARE compression".to_string(),
        ));
    }
    if mask == 0x01 {
        return Err(Error::Unsupported(
            "MPQ Huffman compression".to_string(),
        ));
    }
    if mask == 0x20 {
        return Err(Error::Unsupported(
            "MPQ sparse compression".to_string(),
        ));
    }
    if mask & 0xC0 != 0 {
        return Err(Error::Unsupported(
            "MPQ ADPCM compression".to_string(),
        ));
    }
    Err(Error::Unsupported(format!(
        "MPQ compression mask 0x{mask:02x}"
    )))
}

fn decode_limited<R: Read>(reader: R, expected: usize, label: &str) -> Result<Vec<u8>> {
    let mut out = Vec::new();
    let limit = (expected as u64).saturating_add(1);
    reader
        .take(limit)
        .read_to_end(&mut out)
        .map_err(|error| Error::Damaged(format!("MPQ {label} decompression failed: {error}")))?;
    if out.len() != expected {
        return Err(Error::Damaged(format!(
            "the MPQ {label} sector decompressed to {} bytes, expected {expected}",
            out.len()
        )));
    }
    Ok(out)
}

fn copy_exact(file: &mut File, start: u64, mut length: u64, out: &mut dyn Write) -> Result<()> {
    file.seek(SeekFrom::Start(start))?;
    let mut buffer = [0u8; COPY_BUFFER];
    while length > 0 {
        let want = length.min(buffer.len() as u64) as usize;
        let read = file.read(&mut buffer[..want])?;
        if read == 0 {
            return Err(Error::Damaged(
                "the MPQ data ended before the member was complete".to_string(),
            ));
        }
        out.write_all(&buffer[..read])?;
        length -= read as u64;
    }
    Ok(())
}

fn read_exact_at(file: &mut File, position: u64, buffer: &mut [u8]) -> Result<()> {
    file.seek(SeekFrom::Start(position))?;
    file.read_exact(buffer).map_err(|error| match error.kind() {
        io::ErrorKind::UnexpectedEof => {
            Error::Damaged("the MPQ data ended unexpectedly".to_string())
        }
        _ => Error::Io(error),
    })
}

fn trim_ascii_whitespace(mut bytes: &[u8]) -> &[u8] {
    while let Some((first, rest)) = bytes.split_first() {
        if first.is_ascii_whitespace() {
            bytes = rest;
        } else {
            break;
        }
    }
    while let Some((last, rest)) = bytes.split_last() {
        if last.is_ascii_whitespace() {
            bytes = rest;
        } else {
            break;
        }
    }
    bytes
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

fn hash_string(name: &[u8], hash_type: u32) -> u32 {
    let mut seed1 = 0x7FED_7FEDu32;
    let mut seed2 = 0xEEEE_EEEEu32;
    for &byte in name {
        if byte == 0 {
            break;
        }
        let ch = match byte {
            b'/' => b'\\',
            b'a'..=b'z' => byte - 0x20,
            other => other,
        } as usize;
        seed1 = CRYPT_TABLE[hash_type as usize + ch] ^ seed1.wrapping_add(seed2);
        seed2 = (ch as u32)
            .wrapping_add(seed1)
            .wrapping_add(seed2)
            .wrapping_add(seed2.wrapping_shl(5))
            .wrapping_add(3);
    }
    seed1
}

/// Decrypts a byte slice in place. Every full 32-bit little-endian word takes part in the cipher;
/// trailing 1–3 bytes, if any, are left untouched, matching StormLib's `DecryptMpqBlock`.
fn decrypt_block(data: &mut [u8], key: u32) {
    let mut seed = 0xEEEE_EEEEu32;
    let mut key = key;
    for chunk in data.chunks_exact_mut(4) {
        seed = seed.wrapping_add(CRYPT_TABLE[HASH_KEY2_MIX + (key & 0xFF) as usize]);
        let encrypted = u32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]);
        let plaintext = encrypted ^ key.wrapping_add(seed);
        chunk.copy_from_slice(&plaintext.to_le_bytes());
        key = (!key)
            .wrapping_shl(0x15)
            .wrapping_add(0x1111_1111)
            | (key >> 0x0B);
        seed = plaintext
            .wrapping_add(seed)
            .wrapping_add(seed.wrapping_shl(5))
            .wrapping_add(3);
    }
}

const CRYPT_TABLE: [u32; 0x500] = build_crypt_table();

const fn build_crypt_table() -> [u32; 0x500] {
    let mut table = [0u32; 0x500];
    let mut seed = 0x0010_0001u32;
    let mut index1 = 0usize;
    while index1 < 0x100 {
        let mut index2 = index1;
        let mut round = 0;
        while round < 5 {
            seed = (seed.wrapping_mul(125).wrapping_add(3)) % 0x2A_AAAB;
            let temp1 = (seed & 0xFFFF) << 16;
            seed = (seed.wrapping_mul(125).wrapping_add(3)) % 0x2A_AAAB;
            let temp2 = seed & 0xFFFF;
            table[index2] = temp1 | temp2;
            index2 += 0x100;
            round += 1;
        }
        index1 += 1;
    }
    table
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn classic_table_and_hashes_are_stable() {
        assert_eq!(CRYPT_TABLE[0x000], 0x55C6_36E2);
        assert_eq!(CRYPT_TABLE[0x100], 0x76F8_C1B1);
        assert_eq!(CRYPT_TABLE[0x200], 0x3DF6_965D);
        assert_eq!(CRYPT_TABLE[0x300], 0x15F2_61D3);
        assert_eq!(CRYPT_TABLE[0x400], 0x193A_A698);
        assert_eq!(hash_string(b"(listfile)", HASH_TABLE_INDEX), 0x5F3D_E859);
        assert_eq!(hash_string(b"(hash table)", HASH_FILE_KEY), 0xC3AF_3770);
        assert_eq!(hash_string(b"(block table)", HASH_FILE_KEY), 0xEC83_B3A3);
        assert_eq!(hash_string(b"file.txt", HASH_TABLE_INDEX), 0x3EA9_8D7A);
        assert_eq!(hash_string(b"path/to/file", HASH_TABLE_INDEX), 0x534C_C8EE);
        assert_eq!(hash_string(b"path\\to\\FILE", HASH_TABLE_INDEX), 0x534C_C8EE);
    }
}
