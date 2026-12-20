//! Blizzard MPQ archives.
//!
//! The reader supports the 32-byte version 1 header, the 44-byte version 2 header, the 68-byte
//! version 3 header and the 208-byte version 4 header, including 64-bit table positions and
//! optional `MPQ\x1B` user data headers pointing at the real header. Classic hash and block
//! tables are decrypted with the classic MPQ block cipher and may themselves be stored
//! compressed. Version 3/4 archives may carry the extended HET/BET tables, which replace the
//! classic hash and block tables for file lookup and store 64-bit file offsets.
//!
//! Members can be stored as single units or split into sectors; sectorized files may be stored
//! raw, compressed per sector with the MPQ compression mask chains (zlib, bzip2, PKWARE DCL
//! implode/explode, adaptive Huffman, LZMA, sparse and sparse-over-zlib/bzip2), or have
//! zero-length sparse sectors that expand to zero bytes. PKWARE implode (`MPQ_FILE_IMPLODE`)
//! is also decoded directly. IMA ADPCM compression cannot be decoded here and reports
//! [`Error::Unsupported`].
//!
//! MPQ has no central directory: file names live in an optional `(listfile)` member. When it is
//! present its lines are matched through the hash table (or the HET table for version 3/4
//! archives), case-insensitively with slash and backslash treated alike, and the resulting names
//! are exposed with forward slashes. `(listfile)` itself is always named. Blocks that no listed
//! name points at get deterministic `file_0000` names based on their block index. Encrypted files
//! whose names are unknown cannot derive their key and report [`Error::Unsupported`]. Sector CRCs
//! are ignored.

use std::collections::{HashMap, HashSet};
use std::fs::File;
use std::io::{self, Cursor, Read, Seek, SeekFrom, Write};
use std::path::Path;

use bzip2::read::BzDecoder;
use flate2::read::ZlibDecoder;

use super::{Archive, Entry, Method, OpenOptions};
use crate::codec::lzma as lzma_codec;
use crate::error::{Error, Result};
use crate::format::Format;

const HEADER_V1_SIZE: usize = 32;
const HEADER_V2_SIZE: usize = 44;
const HEADER_V3_SIZE: usize = 68;
const HEADER_V4_SIZE: usize = 208;
/// A guard against hostile headers turning into huge sector buffers.
const MAX_SECTOR_SHIFT: u16 = 16;
/// A guard against runaway table sizes.
const MAX_ENTRIES: u32 = 2_000_000;
const MAX_TABLE_BYTES: u64 = 128 * 1024 * 1024;
/// A guard for compressed extended tables in either direction.
const MAX_EXT_TABLE_BYTES: u64 = 16 * 1024 * 1024;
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
const FILE_EXISTS: u32 = 0x8000_0000;

// MPQ compression masks (the leading byte of a compressed sector/table).
const COMPRESSION_HUFFMAN: u8 = 0x01;
const COMPRESSION_ZLIB: u8 = 0x02;
const COMPRESSION_PKWARE: u8 = 0x08;
const COMPRESSION_BZIP2: u8 = 0x10;
const COMPRESSION_LZMA: u8 = 0x12;
const COMPRESSION_SPARSE: u8 = 0x20;
const COMPRESSION_ADPCM_MONO: u8 = 0x40;
const COMPRESSION_ADPCM_STEREO: u8 = 0x80;
const COMPRESSION_KNOWN: u8 = COMPRESSION_HUFFMAN
    | COMPRESSION_ZLIB
    | COMPRESSION_PKWARE
    | COMPRESSION_BZIP2
    | COMPRESSION_SPARSE
    | COMPRESSION_ADPCM_MONO
    | COMPRESSION_ADPCM_STEREO;

const HET_TABLE_SIGNATURE: u32 = 0x1A54_4548; // "HET\x1A"
const BET_TABLE_SIGNATURE: u32 = 0x1A54_4542; // "BET\x1A"
const HET_TABLE_KEY: u32 = 0xC3AF_3770; // HashString("(hash table)", FILE_KEY)
const BET_TABLE_KEY: u32 = 0xEC83_B3A3; // HashString("(block table)", FILE_KEY)
const HET_ENTRY_FREE: u8 = 0x00;
const HET_HEADER_BODY: usize = 32;
const BET_HEADER_BODY: usize = 76;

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
    let hash_table = if header.hash_table_count != 0 {
        read_hash_table(&mut file, file_len, base, &header, hash_key)?
    } else {
        Vec::new()
    };
    let mut block_table = if header.block_table_count != 0 {
        read_block_table(&mut file, file_len, base, &header, block_key)?
    } else {
        Vec::new()
    };

    let (het_table, file_name_hashes, bet_mode) =
        if header.het_table_pos != 0 || header.bet_table_pos != 0 {
            if header.het_table_pos == 0
                || header.het_table_size == 0
                || header.bet_table_pos == 0
                || header.bet_table_size == 0
            {
                return Err(Error::Damaged(
                    "the MPQ HET and BET tables must both be present".to_string(),
                ));
            }
            let het = read_het_table(&mut file, file_len, base, &header)?;
            let bet = read_bet_table(&mut file, file_len, base, &header, &het)?;
            block_table = bet.blocks;
            (Some(het), bet.name_hashes, true)
        } else {
            (None, Vec::new(), false)
        };
    let mut archive = MpqArchive {
        file,
        file_len,
        base,
        sector_size: header.sector_size,
        entries: Vec::new(),
        members: Vec::new(),
        hash_table,
        block_table,
        het_table,
        file_name_hashes,
        bet_mode,
    };
    archive.load_entries()?;
    Ok(Box::new(archive))
}

/// Whether any block table entry marks its data encrypted, without reading names or the listfile.
pub fn probe_encryption(path: &Path, _options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    let base = locate_header(&mut file, file_len)?;
    let header = read_header(&mut file, file_len, base)?;
    let block_key = hash_string(b"(block table)", HASH_FILE_KEY);
    let mut block_table = if header.block_table_count != 0 {
        read_block_table(&mut file, file_len, base, &header, block_key)?
    } else {
        Vec::new()
    };
    if header.het_table_pos != 0 || header.bet_table_pos != 0 {
        if header.het_table_pos == 0
            || header.het_table_size == 0
            || header.bet_table_pos == 0
            || header.bet_table_size == 0
        {
            return Err(Error::Damaged(
                "the MPQ HET and BET tables must both be present".to_string(),
            ));
        }
        let het = read_het_table(&mut file, file_len, base, &header)?;
        let bet = read_bet_table(&mut file, file_len, base, &header, &het)?;
        block_table = bet.blocks;
    }

    Ok(block_table
        .iter()
        .any(|block| block.flags & FILE_ENCRYPTED != 0))
}

struct Header {
    sector_size: u64,
    hash_table_pos: u64,
    block_table_pos: u64,
    hi_block_table_pos: u64,
    hash_table_count: u32,
    block_table_count: u32,
    hash_table_size: u64,
    block_table_size: u64,
    het_table_pos: u64,
    het_table_size: u64,
    bet_table_pos: u64,
    bet_table_size: u64,
}

struct HetTable {
    entry_count: u32,
    total_count: u32,
    name_hash_bits: u32,
    index_size_total: u32,
    index_size: u32,
    and_mask: u64,
    or_mask: u64,
    name_hashes: Vec<u8>,
    indexes: Vec<u8>,
}

struct BetTable {
    blocks: Vec<BlockEntry>,
    name_hashes: Vec<u64>,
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
    het_table: Option<HetTable>,
    file_name_hashes: Vec<u64>,
    bet_mode: bool,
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
        if candidate
            .checked_add(12)
            .is_none_or(|shunt_end| shunt_end > file_len)
        {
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
    let mut raw = [0u8; HEADER_V4_SIZE];
    read_exact_at(file, base, &mut raw[..HEADER_V1_SIZE])?;
    if raw[..4] != *b"MPQ\x1A" {
        return Err(Error::Damaged(
            "the file does not start with an MPQ header".to_string(),
        ));
    }

    let header_size = le_u32(&raw[4..8]);
    let archive_size32 = le_u32(&raw[8..12]);
    let version = le_u16(&raw[12..14]);
    let sector_shift = le_u16(&raw[14..16]);
    if version > 3 {
        return Err(Error::Unsupported(format!("MPQ format version {version}")));
    }
    let size_matches = match version {
        0 => header_size as usize == HEADER_V1_SIZE,
        1 => header_size as usize == HEADER_V2_SIZE,
        2 => header_size as usize == HEADER_V2_SIZE || header_size as usize == HEADER_V3_SIZE,
        3 => header_size as usize == HEADER_V4_SIZE,
        _ => false,
    };
    if !size_matches {
        return Err(Error::Damaged(format!(
            "the MPQ header size {header_size} does not match format version {version}"
        )));
    }
    let header_size = header_size as usize;
    if base
        .checked_add(header_size as u64)
        .is_none_or(|end| end > file_len)
    {
        return Err(Error::Damaged(format!(
            "the MPQ version {} header is truncated",
            version + 1
        )));
    }
    if header_size > HEADER_V1_SIZE {
        read_exact_at(
            file,
            base + HEADER_V1_SIZE as u64,
            &mut raw[HEADER_V1_SIZE..header_size],
        )?;
    }
    if sector_shift > MAX_SECTOR_SHIFT {
        return Err(Error::Damaged(format!(
            "the MPQ sector shift {sector_shift} is invalid"
        )));
    }

    let mut archive_size = u64::from(archive_size32);
    if version >= 2 && header_size >= HEADER_V3_SIZE {
        let archive_size64 = le_u64(&raw[44..52]);
        if archive_size64 != 0 {
            archive_size = archive_size64;
        }
    }
    if archive_size != 0 {
        let end = base
            .checked_add(archive_size)
            .ok_or_else(|| Error::Damaged("the MPQ archive size overflows".to_string()))?;
        if end > file_len {
            return Err(Error::Damaged(
                "the MPQ archive size extends past the end of the file".to_string(),
            ));
        }
    }

    let mut hash_table_pos = u64::from(le_u32(&raw[16..20]));
    let mut block_table_pos = u64::from(le_u32(&raw[20..24]));
    let hash_table_count = le_u32(&raw[24..28]);
    let block_table_count = le_u32(&raw[28..32]);
    let mut hi_block_table_pos = 0u64;
    if version >= 1 {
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

    let mut hash_table_size = 0u64;
    let mut block_table_size = 0u64;
    let mut het_table_pos = 0u64;
    let mut het_table_size = 0u64;
    let mut bet_table_pos = 0u64;
    let mut bet_table_size = 0u64;
    if version >= 2 && header_size >= HEADER_V3_SIZE {
        bet_table_pos = le_u64(&raw[52..60]);
        het_table_pos = le_u64(&raw[60..68]);
        if version == 3 {
            hash_table_size = le_u64(&raw[68..76]);
            block_table_size = le_u64(&raw[76..84]);
            het_table_size = le_u64(&raw[92..100]);
            bet_table_size = le_u64(&raw[100..108]);
            validate_table_range(
                base,
                file_len,
                hash_table_pos,
                hash_table_size,
                "hash table",
            )?;
            validate_table_range(
                base,
                file_len,
                block_table_pos,
                block_table_size,
                "block table",
            )?;
            validate_ext_table_range(base, file_len, het_table_pos, het_table_size, "HET")?;
            validate_ext_table_range(base, file_len, bet_table_pos, bet_table_size, "BET")?;
        } else {
            // Format version 3 stores table positions in order HET, BET, hash, block, hi-block,
            // archive end, without explicit stored sizes. Infer each size from the next position.
            let mut max_offset = if archive_size != 0 {
                archive_size
            } else {
                file_len.checked_sub(base).ok_or_else(|| {
                    Error::Damaged("the MPQ header lies past the file".to_string())
                })?
            };
            let file_span = file_len
                .checked_sub(base)
                .ok_or_else(|| Error::Damaged("the MPQ header lies past the file".to_string()))?;
            if hi_block_table_pos != 0 {
                let _ = derive_table_size(
                    hi_block_table_pos,
                    &mut max_offset,
                    file_span,
                    "hi-block table",
                )?;
            }
            if block_table_pos != 0 {
                block_table_size =
                    derive_table_size(block_table_pos, &mut max_offset, file_span, "block table")?;
            }
            if hash_table_pos != 0 {
                hash_table_size =
                    derive_table_size(hash_table_pos, &mut max_offset, file_span, "hash table")?;
            }
            if bet_table_pos != 0 {
                bet_table_size =
                    derive_table_size(bet_table_pos, &mut max_offset, file_span, "BET table")?;
            }
            if het_table_pos != 0 {
                het_table_size =
                    derive_table_size(het_table_pos, &mut max_offset, file_span, "HET table")?;
            }
        }
    }

    Ok(Header {
        sector_size: 512u64 << sector_shift,
        hash_table_pos,
        block_table_pos,
        hi_block_table_pos,
        hash_table_count,
        block_table_count,
        hash_table_size,
        block_table_size,
        het_table_pos,
        het_table_size,
        bet_table_pos,
        bet_table_size,
    })
}

fn validate_table_range(
    base: u64,
    file_len: u64,
    position: u64,
    size: u64,
    label: &str,
) -> Result<()> {
    if position == 0 && size == 0 {
        return Ok(());
    }
    let start = base
        .checked_add(position)
        .ok_or_else(|| Error::Damaged(format!("the MPQ {label} offset overflows")))?;
    let end = start
        .checked_add(size)
        .ok_or_else(|| Error::Damaged(format!("the MPQ {label} size overflows")))?;
    if start > file_len || end > file_len {
        return Err(Error::Damaged(format!(
            "the MPQ {label} extends past the end of the file"
        )));
    }
    Ok(())
}

fn validate_ext_table_range(
    base: u64,
    file_len: u64,
    position: u64,
    size: u64,
    label: &str,
) -> Result<()> {
    if position == 0 && size == 0 {
        return Ok(());
    }
    if position == 0 || size == 0 {
        return Err(Error::Damaged(format!(
            "the MPQ {label} table is incomplete"
        )));
    }
    if size > MAX_EXT_TABLE_BYTES {
        return Err(Error::Damaged(format!(
            "the MPQ {label} table is too large"
        )));
    }
    validate_table_range(base, file_len, position, size, label)
}

fn derive_table_size(
    position: u64,
    max_offset: &mut u64,
    file_span: u64,
    label: &str,
) -> Result<u64> {
    if position > file_span || position >= *max_offset {
        return Err(Error::Damaged(format!(
            "the MPQ {label} position is invalid"
        )));
    }
    let size = *max_offset - position;
    *max_offset = position;
    Ok(size)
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
    let len = usize::try_from(bytes_len)
        .map_err(|_| Error::Damaged("the MPQ hash table is too large".to_string()))?;
    let stored_len = if header.hash_table_size != 0 && header.hash_table_size < bytes_len {
        usize::try_from(header.hash_table_size)
            .map_err(|_| Error::Damaged("the MPQ hash table is too large".to_string()))?
    } else {
        len
    };
    let start = base
        .checked_add(header.hash_table_pos)
        .ok_or_else(|| Error::Damaged("the MPQ hash table offset overflows".to_string()))?;
    let end = start
        .checked_add(stored_len as u64)
        .ok_or_else(|| Error::Damaged("the MPQ hash table size overflows".to_string()))?;
    if end > file_len {
        return Err(Error::Damaged(
            "the MPQ hash table extends past the end of the file".to_string(),
        ));
    }
    let mut bytes = vec![0u8; stored_len];
    read_exact_at(file, start, &mut bytes)?;
    decrypt_block(&mut bytes, key);
    let bytes = if stored_len < len {
        decompress_mpq_data(&bytes, len, "hash table")?
    } else {
        bytes
    };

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
    let len = usize::try_from(bytes_len)
        .map_err(|_| Error::Damaged("the MPQ block table is too large".to_string()))?;
    let stored_len = if header.block_table_size != 0 && header.block_table_size < bytes_len {
        usize::try_from(header.block_table_size)
            .map_err(|_| Error::Damaged("the MPQ block table is too large".to_string()))?
    } else {
        len
    };
    let start = base
        .checked_add(header.block_table_pos)
        .ok_or_else(|| Error::Damaged("the MPQ block table offset overflows".to_string()))?;
    let end = start
        .checked_add(stored_len as u64)
        .ok_or_else(|| Error::Damaged("the MPQ block table size overflows".to_string()))?;
    if end > file_len {
        return Err(Error::Damaged(
            "the MPQ block table extends past the end of the file".to_string(),
        ));
    }
    let mut bytes = vec![0u8; stored_len];
    read_exact_at(file, start, &mut bytes)?;
    decrypt_block(&mut bytes, key);
    let bytes = if stored_len < len {
        decompress_mpq_data(&bytes, len, "block table")?
    } else {
        bytes
    };
    let mut high_offsets = Vec::new();
    if header.hi_block_table_pos != 0 {
        let hi_len = u64::from(count)
            .checked_mul(2)
            .ok_or_else(|| Error::Damaged("the MPQ hi-block table size overflows".to_string()))?;
        let hi_start = base
            .checked_add(header.hi_block_table_pos)
            .ok_or_else(|| Error::Damaged("the MPQ hi-block table offset overflows".to_string()))?;
        let hi_end = hi_start
            .checked_add(hi_len)
            .ok_or_else(|| Error::Damaged("the MPQ hi-block table size overflows".to_string()))?;
        if hi_end > file_len {
            return Err(Error::Damaged(
                "the MPQ hi-block table extends past the end of the file".to_string(),
            ));
        }
        let hi_len = usize::try_from(hi_len)
            .map_err(|_| Error::Damaged("the MPQ hi-block table is too large".to_string()))?;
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

fn read_ext_table_body(
    file: &mut File,
    file_len: u64,
    base: u64,
    position: u64,
    size: u64,
    signature: u32,
    key: u32,
    label: &str,
) -> Result<Vec<u8>> {
    if size < 12 || size > MAX_EXT_TABLE_BYTES {
        return Err(Error::Damaged(format!(
            "the MPQ {label} table has an invalid size"
        )));
    }
    let start = base
        .checked_add(position)
        .ok_or_else(|| Error::Damaged(format!("the MPQ {label} table offset overflows")))?;
    let end = start
        .checked_add(size)
        .ok_or_else(|| Error::Damaged(format!("the MPQ {label} table size overflows")))?;
    if end > file_len {
        return Err(Error::Damaged(format!(
            "the MPQ {label} table extends past the end of the file"
        )));
    }
    let size_usize = usize::try_from(size)
        .map_err(|_| Error::Damaged(format!("the MPQ {label} table is too large")))?;
    let mut bytes = vec![0u8; size_usize];
    read_exact_at(file, start, &mut bytes)?;

    let got_signature = le_u32(&bytes[0..4]);
    let version = le_u32(&bytes[4..8]);
    let data_size = u64::from(le_u32(&bytes[8..12]));
    if got_signature != signature {
        return Err(Error::Damaged(format!(
            "the MPQ {label} table has an invalid signature"
        )));
    }
    if version != 1 {
        return Err(Error::Unsupported(format!(
            "MPQ {label} table version {version}"
        )));
    }
    if data_size > MAX_EXT_TABLE_BYTES {
        return Err(Error::Damaged(format!(
            "the MPQ {label} table uncompressed size is too large"
        )));
    }
    let data_size = usize::try_from(data_size)
        .map_err(|_| Error::Damaged(format!("the MPQ {label} table is too large")))?;
    decrypt_block(&mut bytes[12..], key);
    if (data_size as u64).saturating_add(12) > size {
        decompress_mpq_data(&bytes[12..], data_size, label)
    } else {
        if data_size > size_usize - 12 {
            return Err(Error::Damaged(format!(
                "the MPQ {label} table is truncated"
            )));
        }
        Ok(bytes[12..12 + data_size].to_vec())
    }
}

fn read_het_table(file: &mut File, file_len: u64, base: u64, header: &Header) -> Result<HetTable> {
    let body = read_ext_table_body(
        file,
        file_len,
        base,
        header.het_table_pos,
        header.het_table_size,
        HET_TABLE_SIGNATURE,
        HET_TABLE_KEY,
        "HET",
    )?;
    if body.len() < HET_HEADER_BODY {
        return Err(Error::Damaged("the MPQ HET table is truncated".to_string()));
    }
    let table_size = u64::from(le_u32(&body[0..4]));
    let entry_count = le_u32(&body[4..8]);
    let total_count = le_u32(&body[8..12]);
    let name_hash_bits = le_u32(&body[12..16]);
    let index_size_total = le_u32(&body[16..20]);
    let _index_size_extra = le_u32(&body[20..24]);
    let index_size = le_u32(&body[24..28]);
    let index_table_size = u64::from(le_u32(&body[28..32]));

    if entry_count > MAX_ENTRIES
        || total_count == 0
        || total_count > MAX_ENTRIES.saturating_mul(4)
        || entry_count > total_count
    {
        return Err(Error::Damaged(
            "the MPQ HET table entry counts are invalid".to_string(),
        ));
    }
    if !(8..=64).contains(&name_hash_bits) {
        return Err(Error::Damaged(
            "the MPQ HET table name hash size is invalid".to_string(),
        ));
    }
    if index_size_total == 0
        || index_size_total > 32
        || index_size == 0
        || index_size > 32
        || index_size > index_size_total
    {
        return Err(Error::Damaged(
            "the MPQ HET table index size is invalid".to_string(),
        ));
    }
    let expected_index_bytes = (u64::from(total_count) * u64::from(index_size_total) + 7) / 8;
    if index_table_size != expected_index_bytes {
        return Err(Error::Damaged(
            "the MPQ HET table index size does not match its counts".to_string(),
        ));
    }
    let expected_table_size = HET_HEADER_BODY as u64 + u64::from(total_count) + index_table_size;
    if table_size != expected_table_size || table_size > body.len() as u64 {
        return Err(Error::Damaged(
            "the MPQ HET table size is invalid".to_string(),
        ));
    }
    let total_usize = total_count as usize;
    let index_usize = usize::try_from(index_table_size)
        .map_err(|_| Error::Damaged("the MPQ HET table is too large".to_string()))?;
    let hashes_start = HET_HEADER_BODY;
    let indexes_start = hashes_start + total_usize;
    let name_hashes = body[hashes_start..indexes_start].to_vec();
    let indexes = body[indexes_start..indexes_start + index_usize].to_vec();
    let and_mask = if name_hash_bits == 64 {
        u64::MAX
    } else {
        (1u64 << name_hash_bits) - 1
    };
    let or_mask = 1u64 << (name_hash_bits - 1);
    Ok(HetTable {
        entry_count,
        total_count,
        name_hash_bits,
        index_size_total,
        index_size,
        and_mask,
        or_mask,
        name_hashes,
        indexes,
    })
}

fn read_bet_table(
    file: &mut File,
    file_len: u64,
    base: u64,
    header: &Header,
    het: &HetTable,
) -> Result<BetTable> {
    let body = read_ext_table_body(
        file,
        file_len,
        base,
        header.bet_table_pos,
        header.bet_table_size,
        BET_TABLE_SIGNATURE,
        BET_TABLE_KEY,
        "BET",
    )?;
    if body.len() < BET_HEADER_BODY {
        return Err(Error::Damaged("the MPQ BET table is truncated".to_string()));
    }
    let table_size = u64::from(le_u32(&body[0..4]));
    let entry_count = le_u32(&body[4..8]);
    let _unknown08 = le_u32(&body[8..12]);
    let table_entry_size = le_u32(&body[12..16]);
    let bit_index_file_pos = le_u32(&body[16..20]);
    let bit_index_file_size = le_u32(&body[20..24]);
    let bit_index_cmp_size = le_u32(&body[24..28]);
    let bit_index_flag_index = le_u32(&body[28..32]);
    let bit_index_unknown = le_u32(&body[32..36]);
    let bit_count_file_pos = le_u32(&body[36..40]);
    let bit_count_file_size = le_u32(&body[40..44]);
    let bit_count_cmp_size = le_u32(&body[44..48]);
    let bit_count_flag_index = le_u32(&body[48..52]);
    let bit_count_unknown = le_u32(&body[52..56]);
    let bit_total_name_hash2 = le_u32(&body[56..60]);
    let _bit_extra_name_hash2 = le_u32(&body[60..64]);
    let bit_count_name_hash2 = le_u32(&body[64..68]);
    let name_hash_array_size = u64::from(le_u32(&body[68..72]));
    let flag_count = le_u32(&body[72..76]);

    if entry_count > MAX_ENTRIES || table_entry_size == 0 || table_entry_size > 1024 {
        return Err(Error::Damaged(
            "the MPQ BET table entry layout is invalid".to_string(),
        ));
    }
    if flag_count > 0x1_0000 {
        return Err(Error::Damaged(
            "the MPQ BET table flag count is invalid".to_string(),
        ));
    }
    if bit_count_unknown != 0 {
        return Err(Error::Unsupported(
            "MPQ BET table entries carry an unknown field".to_string(),
        ));
    }
    let bit_fields = [
        (bit_index_file_pos, bit_count_file_pos, 64, "file position"),
        (bit_index_file_size, bit_count_file_size, 32, "file size"),
        (
            bit_index_cmp_size,
            bit_count_cmp_size,
            32,
            "compressed size",
        ),
        (bit_index_flag_index, bit_count_flag_index, 32, "flag index"),
        (bit_index_unknown, bit_count_unknown, 64, "unknown field"),
    ];
    for (index, count, max_count, label) in bit_fields {
        if count > max_count {
            return Err(Error::Damaged(format!(
                "the MPQ BET table {label} width is invalid"
            )));
        }
        if index
            .checked_add(count)
            .is_none_or(|end| end > table_entry_size)
        {
            return Err(Error::Damaged(format!(
                "the MPQ BET table {label} lies past its entry"
            )));
        }
    }
    if bit_total_name_hash2 > 64
        || bit_count_name_hash2 > bit_total_name_hash2
        || bit_count_name_hash2.saturating_add(8) != het.name_hash_bits
    {
        return Err(Error::Damaged(
            "the MPQ BET table name hash layout is invalid".to_string(),
        ));
    }
    let flags_bytes = u64::from(flag_count)
        .checked_mul(4)
        .ok_or_else(|| Error::Damaged("the MPQ BET table flags overflow".to_string()))?;
    let file_bits_total = u64::from(table_entry_size)
        .checked_mul(u64::from(entry_count))
        .ok_or_else(|| Error::Damaged("the MPQ BET table size overflows".to_string()))?;
    let file_table_bytes = (file_bits_total + 7) / 8;
    let name_hash_bits_total = u64::from(bit_total_name_hash2)
        .checked_mul(u64::from(entry_count))
        .ok_or_else(|| Error::Damaged("the MPQ BET table name hashes overflow".to_string()))?;
    let expected_hash_bytes = (name_hash_bits_total + 7) / 8;
    if name_hash_array_size != expected_hash_bytes {
        return Err(Error::Damaged(
            "the MPQ BET table name hash size is invalid".to_string(),
        ));
    }
    let expected_table_size = (BET_HEADER_BODY as u64)
        .checked_add(flags_bytes)
        .and_then(|value| value.checked_add(file_table_bytes))
        .and_then(|value| value.checked_add(expected_hash_bytes))
        .ok_or_else(|| Error::Damaged("the MPQ BET table size overflows".to_string()))?;
    if table_size != expected_table_size || table_size > body.len() as u64 {
        return Err(Error::Damaged(
            "the MPQ BET table size is invalid".to_string(),
        ));
    }
    if entry_count != 0 && flag_count == 0 {
        return Err(Error::Damaged(
            "the MPQ BET table has no flags for its entries".to_string(),
        ));
    }

    let flags_start = BET_HEADER_BODY;
    let flags_end = flags_start + flags_bytes as usize;
    let file_bits_start = flags_end;
    let file_bits_end = file_bits_start + file_table_bytes as usize;
    let hash_bits_end = file_bits_end + expected_hash_bytes as usize;
    if hash_bits_end > body.len() {
        return Err(Error::Damaged("the MPQ BET table is truncated".to_string()));
    }
    let mut flags = Vec::with_capacity(flag_count as usize);
    for chunk in body[flags_start..flags_end].chunks_exact(4) {
        flags.push(le_u32(chunk));
    }
    let file_bits = &body[file_bits_start..file_bits_end];
    let hash_bits = &body[file_bits_end..hash_bits_end];

    let mut blocks = Vec::with_capacity(entry_count as usize);
    for index in 0..entry_count {
        let base_bit = u64::from(index) * u64::from(table_entry_size);
        let offset = read_bits_le(
            file_bits,
            base_bit + u64::from(bit_index_file_pos),
            bit_count_file_pos,
        )
        .ok_or_else(|| Error::Damaged("the MPQ BET table is truncated".to_string()))?;
        let file_size = read_bits_le(
            file_bits,
            base_bit + u64::from(bit_index_file_size),
            bit_count_file_size,
        )
        .ok_or_else(|| Error::Damaged("the MPQ BET table is truncated".to_string()))?;
        let compressed = read_bits_le(
            file_bits,
            base_bit + u64::from(bit_index_cmp_size),
            bit_count_cmp_size,
        )
        .ok_or_else(|| Error::Damaged("the MPQ BET table is truncated".to_string()))?;
        let flags_value = if flag_count != 0 {
            let flag_index = read_bits_le(
                file_bits,
                base_bit + u64::from(bit_index_flag_index),
                bit_count_flag_index,
            )
            .ok_or_else(|| Error::Damaged("the MPQ BET table is truncated".to_string()))?;
            let flag_index = usize::try_from(flag_index).map_err(|_| {
                Error::Damaged("the MPQ BET table flag index is too large".to_string())
            })?;
            *flags.get(flag_index).ok_or_else(|| {
                Error::Damaged("the MPQ BET table flag index is out of range".to_string())
            })?
        } else {
            0
        };
        blocks.push(BlockEntry {
            offset,
            compressed: u32::try_from(compressed).map_err(|_| {
                Error::Damaged("the MPQ BET table compressed size is too large".to_string())
            })?,
            file_size: u32::try_from(file_size).map_err(|_| {
                Error::Damaged("the MPQ BET table file size is too large".to_string())
            })?,
            flags: flags_value,
        });
    }
    let mut name_hashes = Vec::with_capacity(entry_count as usize);
    for index in 0..entry_count {
        let bit_pos = u64::from(index) * u64::from(bit_total_name_hash2);
        let value = read_bits_le(hash_bits, bit_pos, bit_count_name_hash2)
            .ok_or_else(|| Error::Damaged("the MPQ BET table is truncated".to_string()))?;
        name_hashes.push(value);
    }
    if blocks.len() != het.entry_count as usize {
        return Err(Error::Damaged(
            "the MPQ BET table entry count does not match the HET table".to_string(),
        ));
    }
    // StormLib combines the HET NameHash1 byte with the BET NameHash2 bits per file index.
    let mut full_name_hashes = vec![0u64; entry_count as usize];
    for slot in 0..het.total_count as usize {
        let name_hash1 = het
            .name_hashes
            .get(slot)
            .copied()
            .ok_or_else(|| Error::Damaged("the MPQ HET table is truncated".to_string()))?;
        if name_hash1 == HET_ENTRY_FREE {
            continue;
        }
        let bit_pos = u64::from(het.index_size_total) * slot as u64;
        let file_index = read_bits_le(&het.indexes, bit_pos, het.index_size)
            .ok_or_else(|| Error::Damaged("the MPQ HET table is truncated".to_string()))?;
        let file_index = usize::try_from(file_index)
            .map_err(|_| Error::Damaged("the MPQ HET file index is too large".to_string()))?;
        let Some(name_hash2) = name_hashes.get(file_index).copied() else {
            return Err(Error::Damaged(
                "the MPQ HET file index points past the BET table".to_string(),
            ));
        };
        full_name_hashes[file_index] = (u64::from(name_hash1) << bit_count_name_hash2) | name_hash2;
    }
    Ok(BetTable {
        blocks,
        name_hashes: full_name_hashes,
    })
}

fn read_bits_le(bytes: &[u8], bit_pos: u64, bit_len: u32) -> Option<u64> {
    if bit_len == 0 {
        return Some(0);
    }
    if bit_len > 64 {
        return None;
    }
    let end = bit_pos.checked_add(u64::from(bit_len))?;
    if end > (bytes.len() as u64).checked_mul(8)? {
        return None;
    }
    let mut value = 0u64;
    for index in 0..bit_len {
        let at = bit_pos + u64::from(index);
        let byte = bytes[(at / 8) as usize];
        value |= u64::from((byte >> (at & 7)) & 1) << index;
    }
    Some(value)
}

fn hash_string_jenkins(name: &[u8]) -> u64 {
    let mut normalized = Vec::with_capacity(name.len().min(0x108));
    for &byte in name.iter().take(0x108) {
        if byte == 0 {
            break;
        }
        normalized.push(match byte {
            b'A'..=b'Z' => byte + 0x20,
            b'/' => b'\\',
            other => other,
        });
    }
    let bytes = &normalized[..];
    let pc = 2u32;
    let pb = 1u32;
    let mut a = 0xDEAD_BEEFu32
        .wrapping_add(bytes.len() as u32)
        .wrapping_add(pc);
    let mut b = a;
    let mut c = a.wrapping_add(pb);
    let mut rest = bytes;
    while rest.len() > 12 {
        a = a.wrapping_add(le_u32(&rest[0..4]));
        b = b.wrapping_add(le_u32(&rest[4..8]));
        c = c.wrapping_add(le_u32(&rest[8..12]));
        jenkins_mix(&mut a, &mut b, &mut c);
        rest = &rest[12..];
    }
    if rest.is_empty() {
        return (u64::from(b) << 32) | u64::from(c);
    }
    for (index, &byte) in rest.iter().enumerate() {
        let value = u32::from(byte) << ((index % 4) * 8);
        match index / 4 {
            0 => a = a.wrapping_add(value),
            1 => b = b.wrapping_add(value),
            2 => c = c.wrapping_add(value),
            _ => {}
        }
    }
    jenkins_final(&mut a, &mut b, &mut c);
    (u64::from(b) << 32) | u64::from(c)
}

fn jenkins_mix(a: &mut u32, b: &mut u32, c: &mut u32) {
    *a = a.wrapping_sub(*c);
    *a ^= c.rotate_left(4);
    *c = c.wrapping_add(*b);
    *b = b.wrapping_sub(*a);
    *b ^= a.rotate_left(6);
    *a = a.wrapping_add(*c);
    *c = c.wrapping_sub(*b);
    *c ^= b.rotate_left(8);
    *b = b.wrapping_add(*a);
    *a = a.wrapping_sub(*c);
    *a ^= c.rotate_left(16);
    *c = c.wrapping_add(*b);
    *b = b.wrapping_sub(*a);
    *b ^= a.rotate_left(19);
    *a = a.wrapping_add(*c);
    *c = c.wrapping_sub(*b);
    *c ^= b.rotate_left(4);
    *b = b.wrapping_add(*a);
}

fn jenkins_final(a: &mut u32, b: &mut u32, c: &mut u32) {
    *c ^= *b;
    *c = c.wrapping_sub(b.rotate_left(14));
    *a ^= *c;
    *a = a.wrapping_sub(c.rotate_left(11));
    *b ^= *a;
    *b = b.wrapping_sub(a.rotate_left(25));
    *c ^= *b;
    *c = c.wrapping_sub(b.rotate_left(16));
    *a ^= *c;
    *a = a.wrapping_sub(c.rotate_left(4));
    *b ^= *a;
    *b = b.wrapping_sub(a.rotate_left(14));
    *c ^= *b;
    *c = c.wrapping_sub(b.rotate_left(24));
}

impl MpqArchive {
    fn is_file_block(&self, block_index: u32) -> bool {
        self.block_table
            .get(block_index as usize)
            .is_some_and(|block| block.flags & FILE_DELETE_MARKER == 0)
    }

    fn lookup_block(&self, name: &[u8]) -> Option<u32> {
        if let Some(block_index) = self.lookup_classic_block(name) {
            return Some(block_index);
        }
        self.lookup_het_block(name)
    }

    fn lookup_classic_block(&self, name: &[u8]) -> Option<u32> {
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

    fn lookup_het_block(&self, name: &[u8]) -> Option<u32> {
        let het = self.het_table.as_ref()?;
        if het.entry_count == 0 || het.total_count == 0 {
            return None;
        }
        let hash = (hash_string_jenkins(name) & het.and_mask) | het.or_mask;
        let name_hash1 = (hash >> (het.name_hash_bits - 8)) as u8;
        let start = (hash % u64::from(het.total_count)) as usize;
        let total = het.total_count as usize;
        let mut index = start;
        for _ in 0..total {
            match het.name_hashes.get(index).copied() {
                Some(HET_ENTRY_FREE) | None => return None,
                Some(value) if value == name_hash1 => {
                    let bit_pos = u64::from(het.index_size_total) * index as u64;
                    if let Some(file_index) = read_bits_le(&het.indexes, bit_pos, het.index_size) {
                        if let Ok(file_index) = usize::try_from(file_index) {
                            if file_index < self.block_table.len()
                                && self.file_name_hashes.get(file_index).copied() == Some(hash)
                                && self.is_file_block(file_index as u32)
                                && (self.block_table[file_index].flags & FILE_EXISTS != 0)
                            {
                                return Some(file_index as u32);
                            }
                        }
                    }
                }
                _ => {}
            }
            index += 1;
            if index == total {
                index = 0;
            }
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
        if self.bet_mode {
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
            }
            for (index, block) in self.block_table.iter().enumerate() {
                if block.flags & FILE_EXISTS == 0 || block.flags & FILE_DELETE_MARKER != 0 {
                    continue;
                }
                let block_index = u32::try_from(index)
                    .map_err(|_| Error::Damaged("the MPQ block index is too large".to_string()))?;
                let block = *block;
                let start = self
                    .base
                    .checked_add(block.offset)
                    .ok_or_else(|| Error::Damaged("the MPQ member offset overflows".to_string()))?;
                let end = start
                    .checked_add(u64::from(block.compressed))
                    .ok_or_else(|| Error::Damaged("the MPQ member size overflows".to_string()))?;
                if end > self.file_len {
                    return Err(Error::Damaged(format!(
                        "the MPQ member in block {block_index} extends past the end of the file"
                    )));
                }
                let (name, key_name) = match names.remove(&block_index) {
                    Some((name, key)) => (name, Some(key)),
                    None => (format!("file_{block_index:04}"), None),
                };
                let entry_index = entries.len();
                entries.push(Entry {
                    index: entry_index,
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
        } else {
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
                let start = self
                    .base
                    .checked_add(block.offset)
                    .ok_or_else(|| Error::Damaged("the MPQ member offset overflows".to_string()))?;
                let end = start
                    .checked_add(u64::from(block.compressed))
                    .ok_or_else(|| Error::Damaged("the MPQ member size overflows".to_string()))?;
                if end > self.file_len {
                    return Err(Error::Damaged(format!(
                        "the MPQ member in block {block_index} extends past the end of the file"
                    )));
                }
                let (name, key_name) = match names.remove(&block_index) {
                    Some((name, key)) => (name, Some(key)),
                    None => (format!("file_{block_index:04}"), None),
                };
                let entry_index = entries.len();
                entries.push(Entry {
                    index: entry_index,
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
        }
        self.entries = entries;
        self.members = members;
        Ok(())
    }

    fn register_listfile_names(&self, data: &[u8], names: &mut HashMap<u32, (String, Vec<u8>)>) {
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
    let key = encrypted.then(|| file_key(block, key_name)).transpose()?;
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
        return extract_single_unit(
            file,
            block,
            block_start,
            encrypted,
            key,
            0,
            u64::from(block.file_size),
            out,
        );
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

    let mut raw = Vec::new();
    let mut decoded = Vec::new();
    for sector_index in 0..sector_count {
        let is_decoded = read_sector_into(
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
            &mut raw,
            &mut decoded,
        )?;
        let sector: &[u8] = if is_decoded { &decoded } else { &raw };
        out.write_all(sector)?;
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
    let key = encrypted.then(|| file_key(block, key_name)).transpose()?;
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
        return extract_single_unit(
            file,
            block,
            block_start,
            encrypted,
            key,
            offset,
            want,
            out,
        );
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
    let mut raw = Vec::new();
    let mut decoded = Vec::new();
    for sector_index in first..=last {
        let is_decoded = read_sector_into(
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
            &mut raw,
            &mut decoded,
        )?;
        let sector: &[u8] = if is_decoded { &decoded } else { &raw };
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

/// Buffers output bytes in `[skip, skip + take)` while discarding everything outside that range.
struct RangeSink<'a> {
    out: &'a mut dyn Write,
    skip: u64,
    end: u64,
    buffer: Vec<u8>,
    position: u64,
}

impl<'a> RangeSink<'a> {
    fn new(out: &'a mut dyn Write, skip: u64, take: u64) -> Self {
        Self {
            out,
            skip,
            end: skip.saturating_add(take),
            buffer: Vec::with_capacity(COPY_BUFFER),
            position: 0,
        }
    }

    fn position(&self) -> u64 {
        self.position
    }

    fn flush(&mut self) -> Result<()> {
        if !self.buffer.is_empty() {
            self.out.write_all(&self.buffer)?;
            self.buffer.clear();
        }
        Ok(())
    }

    fn write_slice(&mut self, mut bytes: &[u8]) -> Result<()> {
        if bytes.is_empty() {
            return Ok(());
        }
        if self.buffer.is_empty() && bytes.len() >= COPY_BUFFER {
            self.out.write_all(bytes)?;
            return Ok(());
        }
        while !bytes.is_empty() {
            let space = COPY_BUFFER - self.buffer.len();
            let take = bytes.len().min(space);
            self.buffer.extend_from_slice(&bytes[..take]);
            bytes = &bytes[take..];
            if self.buffer.len() >= COPY_BUFFER {
                self.flush()?;
            }
        }
        Ok(())
    }

    fn push_byte(&mut self, byte: u8) -> Result<()> {
        let position = self.position;
        self.position += 1;
        if position >= self.skip && position < self.end {
            if self.buffer.len() >= COPY_BUFFER {
                self.flush()?;
            }
            self.buffer.push(byte);
        }
        Ok(())
    }

    fn push_slice(&mut self, bytes: &[u8]) -> Result<()> {
        let start = self.position;
        let end = start.saturating_add(bytes.len() as u64);
        self.position = end;
        let from = start.max(self.skip);
        let to = end.min(self.end);
        if from < to {
            self.write_slice(&bytes[(from - start) as usize..(to - start) as usize])?;
        }
        Ok(())
    }

    fn push_zeros(&mut self, count: u64) -> Result<()> {
        let start = self.position;
        let end = start.saturating_add(count);
        self.position = end;
        let from = start.max(self.skip);
        let to = end.min(self.end);
        if from < to {
            self.flush()?;
            const ZEROS: [u8; 4096] = [0u8; 4096];
            let mut remaining = to - from;
            while remaining > 0 {
                let take = remaining.min(ZEROS.len() as u64) as usize;
                self.out.write_all(&ZEROS[..take])?;
                remaining -= take as u64;
            }
        }
        Ok(())
    }

    fn finish(mut self) -> Result<()> {
        self.flush()
    }
}

/// Streams a decrypted MPQ single-unit block through the stateful MPQ block cipher.
struct MpqDecryptReader<R: Read> {
    inner: R,
    key: u32,
    seed: u32,
    remaining: u64,
    buffer: Vec<u8>,
    pos: usize,
    end: usize,
}

impl<R: Read> MpqDecryptReader<R> {
    fn new(inner: R, key: u32, length: u64) -> Self {
        Self {
            inner,
            key,
            seed: 0xEEEE_EEEE,
            remaining: length,
            buffer: vec![0u8; COPY_BUFFER],
            pos: 0,
            end: 0,
        }
    }

    fn refill(&mut self) -> std::io::Result<()> {
        if self.remaining == 0 {
            self.pos = 0;
            self.end = 0;
            return Ok(());
        }
        let want = self.remaining.min(self.buffer.len() as u64) as usize;
        self.inner.read_exact(&mut self.buffer[..want])?;
        decrypt_words(&mut self.buffer[..want], &mut self.key, &mut self.seed);
        self.remaining -= want as u64;
        self.pos = 0;
        self.end = want;
        Ok(())
    }
}

impl<R: Read> Read for MpqDecryptReader<R> {
    fn read(&mut self, out: &mut [u8]) -> std::io::Result<usize> {
        if out.is_empty() {
            return Ok(0);
        }
        if self.pos >= self.end {
            self.refill()?;
            if self.pos >= self.end {
                return Ok(0);
            }
        }
        let take = (self.end - self.pos).min(out.len());
        out[..take].copy_from_slice(&self.buffer[self.pos..self.pos + take]);
        self.pos += take;
        Ok(take)
    }
}

fn decrypt_words(data: &mut [u8], key: &mut u32, seed: &mut u32) {
    let aligned = data.len() / 4 * 4;
    for chunk in data[..aligned].chunks_exact_mut(4) {
        *seed = seed.wrapping_add(CRYPT_TABLE[HASH_KEY2_MIX + (*key & 0xFF) as usize]);
        let encrypted = u32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]);
        let plaintext = encrypted ^ key.wrapping_add(*seed);
        chunk.copy_from_slice(&plaintext.to_le_bytes());
        *key = (!*key).wrapping_shl(0x15).wrapping_add(0x1111_1111) | (*key >> 0x0B);
        *seed = plaintext
            .wrapping_add(*seed)
            .wrapping_add(seed.wrapping_shl(5))
            .wrapping_add(3);
    }
}

#[allow(clippy::too_many_arguments)]
fn extract_single_unit(
    file: &mut File,
    block: &BlockEntry,
    block_start: u64,
    encrypted: bool,
    key: Option<u32>,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let key = if encrypted {
        Some(key.ok_or_else(|| {
            Error::Unsupported(
                "the encrypted MPQ member has no known file name to derive its key".to_string(),
            )
        })?)
    } else {
        None
    };
    let compressed_len = u64::from(block.compressed);
    file.seek(SeekFrom::Start(block_start))?;
    let source = file.take(compressed_len);
    match key {
        Some(key) => {
            let mut decrypt = MpqDecryptReader::new(source, key, compressed_len);
            extract_single_unit_source(&mut decrypt, block, skip, take, out)
        }
        None => {
            let mut source = source;
            extract_single_unit_source(&mut source, block, skip, take, out)
        }
    }
}

fn extract_single_unit_source<R: Read>(
    source: &mut R,
    block: &BlockEntry,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let expected = usize::try_from(block.file_size)
        .map_err(|_| Error::Damaged("the MPQ member is too large".to_string()))?;
    if block.flags & FILE_COMPRESS != 0 {
        let Some(mask) = read_source_byte(source)? else {
            return Err(Error::Damaged(
                "the MPQ compressed single-unit is empty".to_string(),
            ));
        };
        if mask == COMPRESSION_LZMA {
            let payload = read_source_all(source)?;
            return decode_lzma_to(&payload, expected, skip, take, out);
        }
        validate_mask(mask)?;
        if mask == COMPRESSION_ZLIB {
            let mut decoder = ZlibDecoder::new(source);
            return decode_stream_to(&mut decoder, expected, skip, take, out, "zlib");
        }
        if mask == COMPRESSION_BZIP2 {
            let mut decoder = BzDecoder::new(source);
            return decode_stream_to(&mut decoder, expected, skip, take, out, "bzip2");
        }
        let payload = read_source_all(source)?;
        decode_mpq_filter_to(
            mask,
            &payload,
            expected,
            skip,
            take,
            "single-unit",
            out,
        )
    } else if block.flags & FILE_IMPLODE != 0 {
        let payload = read_source_all(source)?;
        explode_pkware_to(&payload, expected, skip, take, out)
    } else {
        copy_plain_source(source, expected, skip, take, out)
    }
}

fn read_source_byte(source: &mut impl Read) -> Result<Option<u8>> {
    let mut byte = [0u8; 1];
    loop {
        match source.read(&mut byte) {
            Ok(0) => return Ok(None),
            Ok(_) => return Ok(Some(byte[0])),
            Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
            Err(error) => {
                return Err(match error.kind() {
                    io::ErrorKind::UnexpectedEof => Error::Damaged(
                        "the MPQ compressed single-unit is truncated".to_string(),
                    ),
                    _ => Error::Io(error),
                })
            }
        }
    }
}

fn read_source_all(source: &mut impl Read) -> Result<Vec<u8>> {
    let mut bytes = Vec::new();
    source.read_to_end(&mut bytes).map_err(|error| match error.kind() {
        io::ErrorKind::UnexpectedEof => {
            Error::Damaged("the MPQ compressed single-unit is truncated".to_string())
        }
        _ => Error::Io(error),
    })?;
    Ok(bytes)
}

fn copy_plain_source(
    source: &mut impl Read,
    expected: usize,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let mut sink = RangeSink::new(out, skip, take);
    let mut buffer = [0u8; COPY_BUFFER];
    let mut total = 0usize;
    while total < expected {
        let want = (expected - total).min(buffer.len());
        let read = source.read(&mut buffer[..want]).map_err(|error| match error.kind() {
            io::ErrorKind::UnexpectedEof => {
                Error::Damaged("the MPQ single-unit file is truncated".to_string())
            }
            _ => Error::Io(error),
        })?;
        if read == 0 {
            return Err(Error::Damaged(
                "the MPQ single-unit file is truncated".to_string(),
            ));
        }
        sink.push_slice(&buffer[..read])?;
        total += read;
    }
    sink.finish()
}

fn validate_mask(mask: u8) -> Result<()> {
    if mask == 0 || mask & !COMPRESSION_KNOWN != 0 {
        return Err(Error::Unsupported(format!(
            "MPQ compression mask 0x{mask:02x}"
        )));
    }
    if mask & (COMPRESSION_ADPCM_MONO | COMPRESSION_ADPCM_STEREO) != 0 {
        return Err(Error::Unsupported("MPQ ADPCM compression".to_string()));
    }
    Ok(())
}

fn decode_stream_to<R: Read>(
    mut reader: R,
    expected: usize,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
    label: &str,
) -> Result<()> {
    let mut sink = RangeSink::new(out, skip, take);
    let mut buffer = [0u8; COPY_BUFFER];
    loop {
        let read = reader.read(&mut buffer).map_err(|error| {
            Error::Damaged(format!("MPQ {label} decompression failed: {error}"))
        })?;
        if read == 0 {
            break;
        }
        if sink.position().saturating_add(read as u64) > expected as u64 {
            return Err(Error::Damaged(format!(
                "the MPQ {label} is larger than expected"
            )));
        }
        sink.push_slice(&buffer[..read])?;
    }
    if sink.position() != expected as u64 {
        return Err(Error::Damaged(format!(
            "the MPQ {label} decompressed to {} bytes, expected {expected}",
            sink.position()
        )));
    }
    sink.finish()
}

fn decode_mpq_filter_to(
    mask: u8,
    payload: &[u8],
    expected: usize,
    skip: u64,
    take: u64,
    _container_label: &str,
    out: &mut dyn Write,
) -> Result<()> {
    let steps: [(u8, &str); 5] = [
        (COMPRESSION_BZIP2, "bzip2"),
        (COMPRESSION_PKWARE, "PKWARE"),
        (COMPRESSION_ZLIB, "zlib"),
        (COMPRESSION_HUFFMAN, "Huffman"),
        (COMPRESSION_SPARSE, "sparse"),
    ];
    let active: Vec<(u8, &str)> = steps
        .iter()
        .filter(|&&(bit, _)| mask & bit != 0)
        .copied()
        .collect();
    if active.is_empty() {
        return Err(Error::Unsupported(format!(
            "MPQ compression mask 0x{mask:02x}"
        )));
    }
    let mut intermediate = Vec::new();
    let mut have_intermediate = false;
    for (index, &(bit, label)) in active.iter().enumerate() {
        let source: &[u8] = if have_intermediate {
            intermediate.as_slice()
        } else {
            payload
        };
        if index + 1 == active.len() {
            return match bit {
                COMPRESSION_BZIP2 => {
                    let mut decoder = BzDecoder::new(source);
                    decode_stream_to(&mut decoder, expected, skip, take, out, label)
                }
                COMPRESSION_ZLIB => {
                    let mut decoder = ZlibDecoder::new(source);
                    decode_stream_to(&mut decoder, expected, skip, take, out, label)
                }
                COMPRESSION_PKWARE => explode_pkware_to(source, expected, skip, take, out),
                COMPRESSION_HUFFMAN => huffman_decode_to(source, expected, skip, take, out),
                COMPRESSION_SPARSE => sparse_decode_to(source, expected, skip, take, out),
                _ => unreachable!(),
            };
        }
        let next = match bit {
            COMPRESSION_BZIP2 => read_stream_limited(BzDecoder::new(source), expected, label)?,
            COMPRESSION_ZLIB => read_stream_limited(ZlibDecoder::new(source), expected, label)?,
            COMPRESSION_PKWARE => explode_pkware(source, expected)?,
            COMPRESSION_HUFFMAN => huffman_decompress(source, expected)?,
            COMPRESSION_SPARSE => sparse_decompress(source, expected)?,
            _ => unreachable!(),
        };
        if next.len() > expected {
            return Err(Error::Damaged(format!(
                "the MPQ {label} is larger than expected"
            )));
        }
        intermediate = next;
        have_intermediate = true;
    }
    unreachable!()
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
fn read_sector_into(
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
    raw: &mut Vec<u8>,
    decoded: &mut Vec<u8>,
) -> Result<bool> {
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
        let length = next
            .checked_sub(first)
            .ok_or_else(|| Error::Damaged("the MPQ sector offsets are not ordered".to_string()))?;
        (u64::from(first), u64::from(length))
    } else {
        (logical_start, uncompressed_len as u64)
    };

    if raw_len == 0 {
        decoded.clear();
        decoded.resize(uncompressed_len, 0);
        return Ok(true);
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
    raw.clear();
    raw.resize(raw_len, 0);
    let data_start = block_start
        .checked_add(raw_rel)
        .ok_or_else(|| Error::Damaged("the MPQ sector offset overflows".to_string()))?;
    read_exact_at(file, data_start, raw)?;
    if encrypted {
        let key = key.ok_or_else(|| {
            Error::Unsupported(
                "the encrypted MPQ member has no known file name to derive its key".to_string(),
            )
        })?;
        let sector_key = key.wrapping_add(
            u32::try_from(sector_index)
                .map_err(|_| Error::Damaged("the MPQ sector index is too large".to_string()))?,
        );
        decrypt_block(raw, sector_key);
    }

    if raw_len == uncompressed_len {
        return Ok(false);
    }
    if raw_len < uncompressed_len {
        if block.flags & FILE_COMPRESS != 0 {
            decompress_sector_into(raw, uncompressed_len, decoded)?;
            return Ok(true);
        }
        if block.flags & FILE_IMPLODE != 0 {
            decoded.clear();
            explode_pkware_to(raw, uncompressed_len, 0, uncompressed_len as u64, decoded)?;
            return Ok(true);
        }
        return Err(Error::Damaged(
            "the MPQ uncompressed sector is shorter than its logical size".to_string(),
        ));
    }
    Err(Error::Damaged(
        "the MPQ sector is larger than its logical size".to_string(),
    ))
}

fn decompress_sector_into(data: &[u8], expected: usize, out: &mut Vec<u8>) -> Result<()> {
    decompress_mpq_data_into(data, expected, "sector", out)
}

fn decompress_mpq_data_into(
    data: &[u8],
    expected: usize,
    container_label: &str,
    out: &mut Vec<u8>,
) -> Result<()> {
    out.clear();
    let Some((&mask, payload)) = data.split_first() else {
        return Err(Error::Damaged(format!(
            "the MPQ compressed {container_label} is empty"
        )));
    };
    if mask == COMPRESSION_LZMA {
        return decode_lzma_to(payload, expected, 0, expected as u64, out);
    }
    validate_mask(mask)?;
    // Decompression runs in the reverse of the order the Blizzard compression masks are
    // applied. The mask byte can name more than one filter (for example sparse over zlib is
    // 0x22); the chain runs bzip2, PKWARE, zlib, Huffman, sparse.
    decode_mpq_filter_to(
        mask,
        payload,
        expected,
        0,
        expected as u64,
        container_label,
        out,
    )
}

fn decompress_mpq_data(data: &[u8], expected: usize, container_label: &str) -> Result<Vec<u8>> {
    let mut out = Vec::new();
    decompress_mpq_data_into(data, expected, container_label, &mut out)?;
    Ok(out)
}

fn read_stream_limited<R: Read>(reader: R, limit: usize, label: &str) -> Result<Vec<u8>> {
    let mut out = Vec::new();
    let max = (limit as u64).saturating_add(1);
    reader
        .take(max)
        .read_to_end(&mut out)
        .map_err(|error| Error::Damaged(format!("MPQ {label} decompression failed: {error}")))?;
    if out.len() > limit {
        return Err(Error::Damaged(format!(
            "the MPQ {label} decompressed past the expected size"
        )));
    }
    Ok(out)
}

fn decode_lzma_to(
    payload: &[u8],
    expected: usize,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
) -> Result<()> {
    const LZMA_HEADER_SIZE: usize = 14;
    if payload.len() <= LZMA_HEADER_SIZE {
        return Err(Error::Damaged(
            "the MPQ LZMA sector is truncated".to_string(),
        ));
    }
    if payload[0] != 0 {
        return Err(Error::Damaged(
            "the MPQ LZMA sector uses an unsupported filter".to_string(),
        ));
    }
    let declared = le_u64(&payload[6..14]);
    if declared != expected as u64 && declared != u64::MAX {
        return Err(Error::Damaged(format!(
            "the MPQ LZMA sector header size {declared} does not match {expected}"
        )));
    }
    let props = &payload[1..6];
    let compressed = payload[LZMA_HEADER_SIZE..].to_vec();
    let reader = lzma_codec::decoder_with_props(
        Box::new(Cursor::new(compressed)),
        props,
        Some(expected as u64),
    )?;
    decode_stream_to(reader, expected, skip, take, out, "LZMA")
}

fn sparse_decompress(data: &[u8], expected: usize) -> Result<Vec<u8>> {
    let mut out = Vec::new();
    sparse_decode_to(data, expected, 0, expected as u64, &mut out)?;
    Ok(out)
}

fn sparse_decode_to(
    data: &[u8],
    expected: usize,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
) -> Result<()> {
    if data.len() < 4 {
        return Err(Error::Damaged(
            "the MPQ sparse sector is truncated".to_string(),
        ));
    }
    let declared = u32::from_be_bytes([data[0], data[1], data[2], data[3]]) as usize;
    if declared != expected {
        return Err(Error::Damaged(format!(
            "the MPQ sparse sector declares {declared} bytes, expected {expected}"
        )));
    }
    let mut sink = RangeSink::new(out, skip, take);
    let mut pos = 4usize;
    while pos < data.len() {
        let marker = data[pos];
        pos += 1;
        if marker & 0x80 != 0 {
            let count = (marker & 0x7F) as usize + 1;
            let end = pos.checked_add(count).ok_or_else(|| {
                Error::Damaged("the MPQ sparse sector length overflows".to_string())
            })?;
            if end > data.len() {
                return Err(Error::Damaged(
                    "the MPQ sparse sector chunk is truncated".to_string(),
                ));
            }
            let new_len = sink.position().checked_add(count as u64).ok_or_else(|| {
                Error::Damaged("the MPQ sparse sector output overflows".to_string())
            })?;
            if new_len > expected as u64 {
                return Err(Error::Damaged(
                    "the MPQ sparse sector is larger than expected".to_string(),
                ));
            }
            sink.push_slice(&data[pos..end])?;
            pos = end;
        } else {
            let count = (marker & 0x7F) as usize + 3;
            let new_len = sink.position().checked_add(count as u64).ok_or_else(|| {
                Error::Damaged("the MPQ sparse sector output overflows".to_string())
            })?;
            if new_len > expected as u64 {
                return Err(Error::Damaged(
                    "the MPQ sparse sector is larger than expected".to_string(),
                ));
            }
            sink.push_zeros(count as u64)?;
        }
    }
    if sink.position() != expected as u64 {
        return Err(Error::Damaged(format!(
            "the MPQ sparse sector decompressed to {} bytes, expected {expected}",
            sink.position()
        )));
    }
    sink.finish()
}

const PKW_NONE: usize = usize::MAX;

struct PkwareBits<'a> {
    data: &'a [u8],
    pos: usize,
    bit_buff: u32,
    extra_bits: u32,
}

impl<'a> PkwareBits<'a> {
    fn waste_bits(&mut self, bits: u32) -> bool {
        if bits <= self.extra_bits {
            self.extra_bits -= bits;
            self.bit_buff >>= bits;
            return false;
        }
        self.bit_buff >>= self.extra_bits;
        if self.pos == self.data.len() {
            return true;
        }
        self.bit_buff |= u32::from(self.data[self.pos]) << 8;
        self.pos += 1;
        let extra = bits - self.extra_bits;
        self.bit_buff >>= extra;
        self.extra_bits = 8 - extra;
        false
    }
}

struct PkwareDecoder<'a> {
    bits: PkwareBits<'a>,
    ctype: u8,
    dsize_bits: u32,
    dsize_mask: u32,
    length_codes: [u8; 256],
    dist_codes: [u8; 256],
    ch_bits_asc: [u8; 256],
    offs2c34: [u8; 256],
    offs2d34: [u8; 256],
    offs2e34: [u8; 128],
    offs2eb4: [u8; 256],
}

impl<'a> PkwareDecoder<'a> {
    fn new(data: &'a [u8]) -> Result<Self> {
        if data.len() <= 4 {
            return Err(Error::Damaged(
                "the MPQ PKWARE stream is truncated".to_string(),
            ));
        }
        let ctype = data[0];
        if ctype > 1 {
            return Err(Error::Damaged(
                "the MPQ PKWARE compression mode is invalid".to_string(),
            ));
        }
        let dsize_bits = u32::from(data[1]);
        if !(4..=6).contains(&dsize_bits) {
            return Err(Error::Damaged(
                "the MPQ PKWARE dictionary size is invalid".to_string(),
            ));
        }
        let mut length_codes = [0u8; 256];
        gen_pkware_decode_tabs(&mut length_codes, &PKWARE_LENCODE, &PKWARE_LENBITS);
        let mut dist_codes = [0u8; 256];
        gen_pkware_decode_tabs(&mut dist_codes, &PKWARE_DISTCODE, &PKWARE_DISTBITS);
        let mut decoder = Self {
            bits: PkwareBits {
                data,
                pos: 3,
                bit_buff: u32::from(data[2]),
                extra_bits: 0,
            },
            ctype,
            dsize_bits,
            dsize_mask: 0xFFFFu32 >> (16 - dsize_bits),
            length_codes,
            dist_codes,
            ch_bits_asc: PKWARE_CHBITSASC,
            offs2c34: [0u8; 256],
            offs2d34: [0u8; 256],
            offs2e34: [0u8; 128],
            offs2eb4: [0u8; 256],
        };
        if ctype != 0 {
            gen_pkware_asc_tabs(&mut decoder);
        }
        Ok(decoder)
    }

    fn decode_literal(&mut self) -> Option<u32> {
        if self.bits.bit_buff & 1 != 0 {
            if self.bits.waste_bits(1) {
                return None;
            }
            let mut length_code =
                usize::from(self.length_codes[(self.bits.bit_buff & 0xFF) as usize]);
            if self.bits.waste_bits(u32::from(PKWARE_LENBITS[length_code])) {
                return None;
            }
            let extra_bits = u32::from(PKWARE_EXLENBITS[length_code]);
            if extra_bits != 0 {
                let extra_length = self.bits.bit_buff & ((1u32 << extra_bits) - 1);
                if self.bits.waste_bits(extra_bits) && (length_code as u32 + extra_length != 0x10E)
                {
                    return None;
                }
                length_code = usize::from(PKWARE_LENBASE[length_code]) + extra_length as usize;
            }
            return Some(length_code as u32 + 0x100);
        }
        if self.bits.waste_bits(1) {
            return None;
        }
        if self.ctype == 0 {
            let value = self.bits.bit_buff & 0xFF;
            if self.bits.waste_bits(8) {
                return None;
            }
            return Some(value);
        }
        let value = if self.bits.bit_buff & 0xFF != 0 {
            let mut value = u32::from(self.offs2c34[(self.bits.bit_buff & 0xFF) as usize]);
            if value == 0xFF {
                if self.bits.bit_buff & 0x3F != 0 {
                    if self.bits.waste_bits(4) {
                        return None;
                    }
                    value = u32::from(self.offs2d34[(self.bits.bit_buff & 0xFF) as usize]);
                } else {
                    if self.bits.waste_bits(6) {
                        return None;
                    }
                    value = u32::from(self.offs2e34[(self.bits.bit_buff & 0x7F) as usize]);
                }
            }
            value
        } else {
            if self.bits.waste_bits(8) {
                return None;
            }
            u32::from(self.offs2eb4[(self.bits.bit_buff & 0xFF) as usize])
        };
        let value_index = value as usize;
        let bits = self.ch_bits_asc.get(value_index).copied()?;
        if self.bits.waste_bits(u32::from(bits)) {
            return None;
        }
        Some(value)
    }

    fn decode_distance(&mut self, rep_length: u32) -> Option<u32> {
        let dist_pos_code = usize::from(self.dist_codes[(self.bits.bit_buff & 0xFF) as usize]);
        let dist_pos_bits = u32::from(PKWARE_DISTBITS[dist_pos_code]);
        if self.bits.waste_bits(dist_pos_bits) {
            return None;
        }
        let distance = if rep_length == 2 {
            let distance = ((dist_pos_code as u32) << 2) | (self.bits.bit_buff & 0x03);
            if self.bits.waste_bits(2) {
                return None;
            }
            distance
        } else {
            let distance = ((dist_pos_code as u32) << self.dsize_bits)
                | (self.bits.bit_buff & self.dsize_mask);
            if self.bits.waste_bits(self.dsize_bits) {
                return None;
            }
            distance
        };
        Some(distance + 1)
    }
}

fn gen_pkware_decode_tabs(positions: &mut [u8; 256], starts: &[u8], lengths: &[u8]) {
    for index in 0..starts.len() {
        let step = 1usize << lengths[index];
        let mut at = starts[index] as usize;
        while at < 0x100 {
            positions[at] = index as u8;
            at += step;
        }
    }
}

fn gen_pkware_asc_tabs(decoder: &mut PkwareDecoder<'_>) {
    decoder.ch_bits_asc = PKWARE_CHBITSASC;
    decoder.offs2c34 = [0u8; 256];
    decoder.offs2d34 = [0u8; 256];
    decoder.offs2e34 = [0u8; 128];
    decoder.offs2eb4 = [0u8; 256];
    let mut count = 0xFFusize;
    let mut code_index = 0xFFusize;
    loop {
        let mut bits_asc = decoder.ch_bits_asc[count];
        let code = u32::from(PKWARE_CHCODEASC[code_index]);
        if bits_asc <= 8 {
            let add = 1u32 << bits_asc;
            let mut acc = code;
            while acc < 0x100 {
                decoder.offs2c34[acc as usize] = count as u8;
                acc += add;
            }
        } else if code & 0xFF != 0 {
            decoder.offs2c34[(code & 0xFF) as usize] = 0xFF;
            if code & 0x3F != 0 {
                bits_asc -= 4;
                decoder.ch_bits_asc[count] = bits_asc;
                let add = 1u32 << bits_asc;
                let mut acc = code >> 4;
                while acc < 0x100 {
                    decoder.offs2d34[acc as usize] = count as u8;
                    acc += add;
                }
            } else {
                bits_asc -= 6;
                decoder.ch_bits_asc[count] = bits_asc;
                let add = 1u32 << bits_asc;
                let mut acc = code >> 6;
                while acc < 0x80 {
                    decoder.offs2e34[acc as usize] = count as u8;
                    acc += add;
                }
            }
        } else {
            bits_asc -= 8;
            decoder.ch_bits_asc[count] = bits_asc;
            let add = 1u32 << bits_asc;
            let mut acc = code >> 8;
            while acc < 0x100 {
                decoder.offs2eb4[acc as usize] = count as u8;
                acc += add;
            }
        }
        if count == 0 {
            break;
        }
        count -= 1;
        code_index -= 1;
    }
}

fn explode_pkware(data: &[u8], expected: usize) -> Result<Vec<u8>> {
    let mut out = Vec::new();
    explode_pkware_to(data, expected, 0, expected as u64, &mut out)?;
    Ok(out)
}

fn explode_pkware_to(
    data: &[u8],
    expected: usize,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let mut decoder = PkwareDecoder::new(data)?;
    let mut sink = RangeSink::new(out, skip, take);
    let mut ring = vec![0u8; 1 << 16];
    const RING_MASK: usize = (1 << 16) - 1;
    loop {
        let literal = decoder.decode_literal().ok_or_else(|| {
            Error::Damaged("the MPQ PKWARE stream is corrupt or truncated".to_string())
        })?;
        if literal == 0x305 {
            break;
        }
        if literal >= 0x306 {
            return Err(Error::Damaged(
                "the MPQ PKWARE stream is corrupt".to_string(),
            ));
        }
        if literal >= 0x100 {
            let rep_length = literal - 0xFE;
            let distance = decoder.decode_distance(rep_length).ok_or_else(|| {
                Error::Damaged("the MPQ PKWARE stream is corrupt or truncated".to_string())
            })? as usize;
            let produced = sink.position();
            if distance == 0 || distance as u64 > produced {
                return Err(Error::Damaged(
                    "the MPQ PKWARE repetition distance is invalid".to_string(),
                ));
            }
            let rep_length_usize = rep_length as usize;
            let new_len = produced.checked_add(rep_length_usize as u64).ok_or_else(|| {
                Error::Damaged("the MPQ PKWARE output size overflows".to_string())
            })?;
            if new_len > expected as u64 {
                return Err(Error::Damaged(
                    "the MPQ PKWARE sector is larger than expected".to_string(),
                ));
            }
            for _ in 0..rep_length_usize {
                let position = sink.position();
                let source = ((position - distance as u64) as usize) & RING_MASK;
                let byte = ring[source];
                ring[(position as usize) & RING_MASK] = byte;
                sink.push_byte(byte)?;
            }
        } else {
            let position = sink.position();
            if position >= expected as u64 {
                return Err(Error::Damaged(
                    "the MPQ PKWARE sector is larger than expected".to_string(),
                ));
            }
            let byte = literal as u8;
            ring[(position as usize) & RING_MASK] = byte;
            sink.push_byte(byte)?;
        }
    }
    if sink.position() != expected as u64 {
        return Err(Error::Damaged(format!(
            "the MPQ PKWARE sector decompressed to {} bytes, expected {expected}",
            sink.position()
        )));
    }
    sink.finish()
}

const HUFF_ITEM_COUNT: usize = 515;
const HUFF_BYTE_ITEM_COUNT: usize = 258;

const HUFF_DISTRIBUTIONS: [&[u8; 256]; 9] = [
    &HUFF_DIST_SPARSE,
    &HUFF_DIST_BINARY,
    &HUFF_DIST_TEXT,
    &HUFF_DIST_GENERAL,
    &HUFF_DIST_ADPCM_4,
    &HUFF_DIST_ADPCM_6,
    &HUFF_DIST_STEREO_3,
    &HUFF_DIST_STEREO_4,
    &HUFF_DIST_STEREO_5,
];

#[derive(Clone, Copy)]
struct HuffNode {
    next: usize,
    prev: usize,
    value: u32,
    weight: u32,
    parent: usize,
    child_lo: usize,
}

struct HuffTree {
    nodes: Vec<HuffNode>,
    items_by_byte: [usize; HUFF_BYTE_ITEM_COUNT],
    items_used: usize,
}

impl HuffTree {
    fn new() -> Self {
        Self {
            nodes: vec![HuffNode {
                next: 0,
                prev: 0,
                value: 0,
                weight: 0,
                parent: PKW_NONE,
                child_lo: PKW_NONE,
            }],
            items_by_byte: [PKW_NONE; HUFF_BYTE_ITEM_COUNT],
            items_used: 0,
        }
    }

    fn link_two(&mut self, item1: usize, item2: usize) {
        let next = self.nodes[item1].next;
        self.nodes[item2].next = next;
        self.nodes[item2].prev = self.nodes[next].prev;
        self.nodes[next].prev = item2;
        self.nodes[item1].next = item2;
    }

    fn remove_item(&mut self, item: usize) {
        if self.nodes[item].next != PKW_NONE {
            let prev = self.nodes[item].prev;
            let next = self.nodes[item].next;
            if prev != PKW_NONE {
                self.nodes[prev].next = next;
            }
            if next != PKW_NONE {
                self.nodes[next].prev = prev;
            }
            self.nodes[item].next = PKW_NONE;
            self.nodes[item].prev = PKW_NONE;
        }
    }

    fn insert_item(&mut self, item: usize, after: bool, point: Option<usize>) {
        self.remove_item(item);
        let point = point.unwrap_or(0);
        if after {
            self.link_two(point, item);
        } else {
            let prev = self.nodes[point].prev;
            self.link_two(prev, item);
        }
    }

    fn create_item(&mut self, value: u32, weight: u32, after: bool) -> Option<usize> {
        if self.items_used >= HUFF_ITEM_COUNT {
            return None;
        }
        let index = self.nodes.len();
        self.nodes.push(HuffNode {
            next: PKW_NONE,
            prev: PKW_NONE,
            value,
            weight,
            parent: PKW_NONE,
            child_lo: PKW_NONE,
        });
        self.items_used += 1;
        self.insert_item(index, after, None);
        Some(index)
    }

    fn find_higher_or_equal(&self, mut item: usize, weight: u32) -> usize {
        while item != 0 && item != PKW_NONE {
            if self.nodes[item].weight >= weight {
                return item;
            }
            item = self.nodes[item].prev;
        }
        0
    }

    fn fixup_item(&mut self, item: usize, mut max_weight: u32) -> u32 {
        if self.nodes[item].weight < max_weight {
            let higher = self.find_higher_or_equal(self.nodes[0].prev, self.nodes[item].weight);
            self.remove_item(item);
            self.link_two(higher, item);
        } else {
            max_weight = self.nodes[item].weight;
        }
        max_weight
    }

    fn build_tree(&mut self, data_type: u32) -> bool {
        self.nodes.truncate(1);
        self.nodes[0] = HuffNode {
            next: 0,
            prev: 0,
            value: 0,
            weight: 0,
            parent: PKW_NONE,
            child_lo: PKW_NONE,
        };
        self.items_by_byte = [PKW_NONE; HUFF_BYTE_ITEM_COUNT];
        self.items_used = 0;
        let index = (data_type & 0x0F) as usize;
        if index >= HUFF_DISTRIBUTIONS.len() {
            return false;
        }
        let distribution = HUFF_DISTRIBUTIONS[index];
        let mut max_weight = 0u32;
        for byte in 0..256usize {
            let weight = u32::from(distribution[byte]);
            if weight == 0 {
                continue;
            }
            let Some(item) = self.create_item(byte as u32, weight, true) else {
                return false;
            };
            self.items_by_byte[byte] = item;
            max_weight = self.fixup_item(item, max_weight);
        }
        let Some(item100) = self.create_item(0x100, 1, false) else {
            return false;
        };
        self.items_by_byte[0x100] = item100;
        let Some(item101) = self.create_item(0x101, 1, false) else {
            return false;
        };
        self.items_by_byte[0x101] = item101;

        let mut child_lo = self.nodes[0].prev;
        while child_lo != 0 {
            let child_hi = self.nodes[child_lo].prev;
            if child_hi == 0 {
                break;
            }
            let weight = self.nodes[child_hi]
                .weight
                .wrapping_add(self.nodes[child_lo].weight);
            let Some(parent) = self.create_item(0, weight, true) else {
                return false;
            };
            self.nodes[child_lo].parent = parent;
            self.nodes[child_hi].parent = parent;
            self.nodes[parent].child_lo = child_lo;
            max_weight = self.fixup_item(parent, max_weight);
            child_lo = self.nodes[child_hi].prev;
        }
        true
    }

    fn inc_weights_and_rebalance(&mut self, start: usize) {
        let mut item = start;
        let mut guard = 0usize;
        while item != PKW_NONE && item != 0 {
            guard += 1;
            if guard > HUFF_ITEM_COUNT * 2 {
                break;
            }
            self.nodes[item].weight = self.nodes[item].weight.wrapping_add(1);
            let weight = self.nodes[item].weight;
            let item_prev = self.nodes[item].prev;
            let higher = self.find_higher_or_equal(item_prev, weight);
            let child_hi = self.nodes[higher].next;
            if child_hi != item {
                self.remove_item(child_hi);
                self.link_two(item, child_hi);
                self.remove_item(item);
                self.link_two(higher, item);
                let parent_hi = self.nodes[child_hi].parent;
                if parent_hi != PKW_NONE {
                    let child_lo = self.nodes[parent_hi].child_lo;
                    let parent_item = self.nodes[item].parent;
                    if parent_item != PKW_NONE && self.nodes[parent_item].child_lo == item {
                        self.nodes[parent_item].child_lo = child_hi;
                    }
                    if child_lo == child_hi {
                        self.nodes[parent_hi].child_lo = item;
                    }
                    self.nodes[item].parent = parent_hi;
                    self.nodes[child_hi].parent = parent_item;
                }
            }
            item = self.nodes[item].parent;
        }
    }

    fn insert_new_branch(&mut self, value1: u32, value2: u32) -> bool {
        let last = self.nodes[0].prev;
        if last == 0 {
            return false;
        }
        let last_weight = self.nodes[last].weight;
        let Some(child_hi) = self.create_item(value1, last_weight, false) else {
            return false;
        };
        self.nodes[child_hi].parent = last;
        if value1 >= HUFF_BYTE_ITEM_COUNT as u32 {
            return false;
        }
        self.items_by_byte[value1 as usize] = child_hi;
        let Some(child_lo) = self.create_item(value2, 0, false) else {
            return false;
        };
        self.nodes[child_lo].parent = last;
        self.nodes[last].child_lo = child_lo;
        if value2 >= HUFF_BYTE_ITEM_COUNT as u32 {
            return false;
        }
        self.items_by_byte[value2 as usize] = child_lo;
        self.inc_weights_and_rebalance(child_lo);
        true
    }

    fn decode_one_byte(&self, reader: &mut HuffBitReader<'_>) -> Option<u32> {
        if self.nodes[0].next == 0 {
            return None;
        }
        let mut item = self.nodes[0].next;
        let mut depth = 0usize;
        while self.nodes[item].child_lo != PKW_NONE {
            let bit = reader.get1()?;
            let child_lo = self.nodes[item].child_lo;
            let next = if bit == 1 {
                self.nodes[child_lo].prev
            } else {
                child_lo
            };
            if next == PKW_NONE || next == 0 {
                return None;
            }
            item = next;
            depth += 1;
            if depth > HUFF_ITEM_COUNT {
                return None;
            }
        }
        Some(self.nodes[item].value)
    }
}

struct HuffBitReader<'a> {
    data: &'a [u8],
    pos: usize,
    bit_buff: u32,
    bit_count: u32,
}

impl<'a> HuffBitReader<'a> {
    fn new(data: &'a [u8]) -> Self {
        Self {
            data,
            pos: 0,
            bit_buff: 0,
            bit_count: 0,
        }
    }

    fn get1(&mut self) -> Option<u32> {
        if self.bit_count == 0 {
            if self.pos >= self.data.len() {
                return None;
            }
            self.bit_buff = u32::from(self.data[self.pos]);
            self.pos += 1;
            self.bit_count = 8;
        }
        let value = self.bit_buff & 1;
        self.bit_buff >>= 1;
        self.bit_count -= 1;
        Some(value)
    }

    fn get8(&mut self) -> Option<u32> {
        if self.bit_count < 8 {
            if self.pos >= self.data.len() {
                return None;
            }
            self.bit_buff |= u32::from(self.data[self.pos]) << self.bit_count;
            self.pos += 1;
            self.bit_count += 8;
        }
        let value = self.bit_buff & 0xFF;
        self.bit_buff >>= 8;
        self.bit_count -= 8;
        Some(value)
    }
}

fn huffman_decompress(data: &[u8], expected: usize) -> Result<Vec<u8>> {
    let mut out = Vec::new();
    huffman_decode_to(data, expected, 0, expected as u64, &mut out)?;
    Ok(out)
}

fn huffman_decode_to(
    data: &[u8],
    expected: usize,
    skip: u64,
    take: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let mut reader = HuffBitReader::new(data);
    let data_type = reader
        .get8()
        .ok_or_else(|| Error::Damaged("the MPQ Huffman stream is truncated".to_string()))?;
    let sparse = data_type == 0;
    let table_index = (data_type & 0x0F) as usize;
    if table_index >= HUFF_DISTRIBUTIONS.len() {
        return Err(Error::Unsupported(format!(
            "MPQ Huffman data type 0x{data_type:02x}"
        )));
    }
    let mut tree = HuffTree::new();
    if !tree.build_tree(data_type) {
        return Err(Error::Damaged(
            "the MPQ Huffman tree could not be built".to_string(),
        ));
    }
    let mut sink = RangeSink::new(out, skip, take);
    loop {
        let value = tree.decode_one_byte(&mut reader).ok_or_else(|| {
            Error::Damaged("the MPQ Huffman stream is corrupt or truncated".to_string())
        })?;
        if value == 0x100 {
            break;
        }
        if value == 0x101 {
            let new_byte = reader
                .get8()
                .ok_or_else(|| Error::Damaged("the MPQ Huffman stream is truncated".to_string()))?;
            let last = tree.nodes[0].prev;
            if last == 0 {
                return Err(Error::Damaged(
                    "the MPQ Huffman tree is corrupt".to_string(),
                ));
            }
            let value1 = tree.nodes[last].value;
            if !tree.insert_new_branch(value1, new_byte) {
                return Err(Error::Damaged(
                    "the MPQ Huffman tree overflowed".to_string(),
                ));
            }
            if !sparse {
                let item = tree
                    .items_by_byte
                    .get(new_byte as usize)
                    .copied()
                    .ok_or_else(|| Error::Damaged("the MPQ Huffman byte is invalid".to_string()))?;
                if item == PKW_NONE {
                    return Err(Error::Damaged(
                        "the MPQ Huffman branch is missing".to_string(),
                    ));
                }
                tree.inc_weights_and_rebalance(item);
            }
            if sink.position() >= expected as u64 {
                return Err(Error::Damaged(
                    "the MPQ Huffman sector is larger than expected".to_string(),
                ));
            }
            sink.push_byte(new_byte as u8)?;
            if sparse {
                let item = tree
                    .items_by_byte
                    .get(new_byte as usize)
                    .copied()
                    .ok_or_else(|| Error::Damaged("the MPQ Huffman byte is invalid".to_string()))?;
                if item == PKW_NONE {
                    return Err(Error::Damaged(
                        "the MPQ Huffman branch is missing".to_string(),
                    ));
                }
                tree.inc_weights_and_rebalance(item);
            }
            continue;
        }
        if value > 0xFF {
            return Err(Error::Damaged(
                "the MPQ Huffman stream contains an invalid symbol".to_string(),
            ));
        }
        if sink.position() >= expected as u64 {
            return Err(Error::Damaged(
                "the MPQ Huffman sector is larger than expected".to_string(),
            ));
        }
        sink.push_byte(value as u8)?;
        if sparse {
            let item = tree
                .items_by_byte
                .get(value as usize)
                .copied()
                .ok_or_else(|| Error::Damaged("the MPQ Huffman byte is invalid".to_string()))?;
            if item == PKW_NONE {
                return Err(Error::Damaged(
                    "the MPQ Huffman branch is missing".to_string(),
                ));
            }
            tree.inc_weights_and_rebalance(item);
        }
    }
    if sink.position() != expected as u64 {
        return Err(Error::Damaged(format!(
            "the MPQ Huffman sector decompressed to {} bytes, expected {expected}",
            sink.position()
        )));
    }
    sink.finish()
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
        key = (!key).wrapping_shl(0x15).wrapping_add(0x1111_1111) | (key >> 0x0B);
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

const PKWARE_DISTBITS: [u8; 64] = [
    0x02, 0x04, 0x04, 0x05, 0x05, 0x05, 0x05, 0x06, 0x06, 0x06, 0x06, 0x06, 0x06, 0x06, 0x06, 0x06,
    0x06, 0x06, 0x06, 0x06, 0x06, 0x06, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07,
    0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07, 0x07,
    0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08, 0x08,
];
const PKWARE_DISTCODE: [u8; 64] = [
    0x03, 0x0d, 0x05, 0x19, 0x09, 0x11, 0x01, 0x3e, 0x1e, 0x2e, 0x0e, 0x36, 0x16, 0x26, 0x06, 0x3a,
    0x1a, 0x2a, 0x0a, 0x32, 0x12, 0x22, 0x42, 0x02, 0x7c, 0x3c, 0x5c, 0x1c, 0x6c, 0x2c, 0x4c, 0x0c,
    0x74, 0x34, 0x54, 0x14, 0x64, 0x24, 0x44, 0x04, 0x78, 0x38, 0x58, 0x18, 0x68, 0x28, 0x48, 0x08,
    0xf0, 0x70, 0xb0, 0x30, 0xd0, 0x50, 0x90, 0x10, 0xe0, 0x60, 0xa0, 0x20, 0xc0, 0x40, 0x80, 0x00,
];
const PKWARE_EXLENBITS: [u8; 16] = [
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08,
];
const PKWARE_LENBASE: [u16; 16] = [
    0x0000, 0x0001, 0x0002, 0x0003, 0x0004, 0x0005, 0x0006, 0x0007, 0x0008, 0x000a, 0x000e, 0x0016,
    0x0026, 0x0046, 0x0086, 0x0106,
];
const PKWARE_LENBITS: [u8; 16] = [
    0x03, 0x02, 0x03, 0x03, 0x04, 0x04, 0x04, 0x05, 0x05, 0x05, 0x05, 0x06, 0x06, 0x06, 0x07, 0x07,
];
const PKWARE_LENCODE: [u8; 16] = [
    0x05, 0x03, 0x01, 0x06, 0x0a, 0x02, 0x0c, 0x14, 0x04, 0x18, 0x08, 0x30, 0x10, 0x20, 0x40, 0x00,
];
const PKWARE_CHBITSASC: [u8; 256] = [
    0x0b, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x08, 0x07, 0x0c, 0x0c, 0x07, 0x0c, 0x0c,
    0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0d, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c,
    0x04, 0x0a, 0x08, 0x0c, 0x0a, 0x0c, 0x0a, 0x08, 0x07, 0x07, 0x08, 0x09, 0x07, 0x06, 0x07, 0x08,
    0x07, 0x06, 0x07, 0x07, 0x07, 0x07, 0x08, 0x07, 0x07, 0x08, 0x08, 0x0c, 0x0b, 0x07, 0x09, 0x0b,
    0x0c, 0x06, 0x07, 0x06, 0x06, 0x05, 0x07, 0x08, 0x08, 0x06, 0x0b, 0x09, 0x06, 0x07, 0x06, 0x06,
    0x07, 0x0b, 0x06, 0x06, 0x06, 0x07, 0x09, 0x08, 0x09, 0x09, 0x0b, 0x08, 0x0b, 0x09, 0x0c, 0x08,
    0x0c, 0x05, 0x06, 0x06, 0x06, 0x05, 0x06, 0x06, 0x06, 0x05, 0x0b, 0x07, 0x05, 0x06, 0x05, 0x05,
    0x06, 0x0a, 0x05, 0x05, 0x05, 0x05, 0x08, 0x07, 0x08, 0x08, 0x0a, 0x0b, 0x0b, 0x0c, 0x0c, 0x0c,
    0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d,
    0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d,
    0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d,
    0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c,
    0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c,
    0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c, 0x0c,
    0x0d, 0x0c, 0x0d, 0x0d, 0x0d, 0x0c, 0x0d, 0x0d, 0x0d, 0x0c, 0x0d, 0x0d, 0x0d, 0x0d, 0x0c, 0x0d,
    0x0d, 0x0d, 0x0c, 0x0c, 0x0c, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d, 0x0d,
];
const PKWARE_CHCODEASC: [u16; 256] = [
    0x0490, 0x0fe0, 0x07e0, 0x0be0, 0x03e0, 0x0de0, 0x05e0, 0x09e0, 0x01e0, 0x00b8, 0x0062, 0x0ee0,
    0x06e0, 0x0022, 0x0ae0, 0x02e0, 0x0ce0, 0x04e0, 0x08e0, 0x00e0, 0x0f60, 0x0760, 0x0b60, 0x0360,
    0x0d60, 0x0560, 0x1240, 0x0960, 0x0160, 0x0e60, 0x0660, 0x0a60, 0x000f, 0x0250, 0x0038, 0x0260,
    0x0050, 0x0c60, 0x0390, 0x00d8, 0x0042, 0x0002, 0x0058, 0x01b0, 0x007c, 0x0029, 0x003c, 0x0098,
    0x005c, 0x0009, 0x001c, 0x006c, 0x002c, 0x004c, 0x0018, 0x000c, 0x0074, 0x00e8, 0x0068, 0x0460,
    0x0090, 0x0034, 0x00b0, 0x0710, 0x0860, 0x0031, 0x0054, 0x0011, 0x0021, 0x0017, 0x0014, 0x00a8,
    0x0028, 0x0001, 0x0310, 0x0130, 0x003e, 0x0064, 0x001e, 0x002e, 0x0024, 0x0510, 0x000e, 0x0036,
    0x0016, 0x0044, 0x0030, 0x00c8, 0x01d0, 0x00d0, 0x0110, 0x0048, 0x0610, 0x0150, 0x0060, 0x0088,
    0x0fa0, 0x0007, 0x0026, 0x0006, 0x003a, 0x001b, 0x001a, 0x002a, 0x000a, 0x000b, 0x0210, 0x0004,
    0x0013, 0x0032, 0x0003, 0x001d, 0x0012, 0x0190, 0x000d, 0x0015, 0x0005, 0x0019, 0x0008, 0x0078,
    0x00f0, 0x0070, 0x0290, 0x0410, 0x0010, 0x07a0, 0x0ba0, 0x03a0, 0x0240, 0x1c40, 0x0c40, 0x1440,
    0x0440, 0x1840, 0x0840, 0x1040, 0x0040, 0x1f80, 0x0f80, 0x1780, 0x0780, 0x1b80, 0x0b80, 0x1380,
    0x0380, 0x1d80, 0x0d80, 0x1580, 0x0580, 0x1980, 0x0980, 0x1180, 0x0180, 0x1e80, 0x0e80, 0x1680,
    0x0680, 0x1a80, 0x0a80, 0x1280, 0x0280, 0x1c80, 0x0c80, 0x1480, 0x0480, 0x1880, 0x0880, 0x1080,
    0x0080, 0x1f00, 0x0f00, 0x1700, 0x0700, 0x1b00, 0x0b00, 0x1300, 0x0da0, 0x05a0, 0x09a0, 0x01a0,
    0x0ea0, 0x06a0, 0x0aa0, 0x02a0, 0x0ca0, 0x04a0, 0x08a0, 0x00a0, 0x0f20, 0x0720, 0x0b20, 0x0320,
    0x0d20, 0x0520, 0x0920, 0x0120, 0x0e20, 0x0620, 0x0a20, 0x0220, 0x0c20, 0x0420, 0x0820, 0x0020,
    0x0fc0, 0x07c0, 0x0bc0, 0x03c0, 0x0dc0, 0x05c0, 0x09c0, 0x01c0, 0x0ec0, 0x06c0, 0x0ac0, 0x02c0,
    0x0cc0, 0x04c0, 0x08c0, 0x00c0, 0x0f40, 0x0740, 0x0b40, 0x0340, 0x0300, 0x0d40, 0x1d00, 0x0d00,
    0x1500, 0x0540, 0x0500, 0x1900, 0x0900, 0x0940, 0x1100, 0x0100, 0x1e00, 0x0e00, 0x0140, 0x1600,
    0x0600, 0x1a00, 0x0e40, 0x0640, 0x0a40, 0x0a00, 0x1200, 0x0200, 0x1c00, 0x0c00, 0x1400, 0x0400,
    0x1800, 0x0800, 0x1000, 0x0000,
];

const HUFF_DIST_SPARSE: [u8; 256] = [
    0x0a, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02,
];
const HUFF_DIST_BINARY: [u8; 256] = [
    0x54, 0x16, 0x16, 0x0d, 0x0c, 0x08, 0x06, 0x05, 0x06, 0x05, 0x06, 0x03, 0x04, 0x04, 0x03, 0x05,
    0x0e, 0x0b, 0x14, 0x13, 0x13, 0x09, 0x0b, 0x06, 0x05, 0x04, 0x03, 0x02, 0x03, 0x02, 0x02, 0x02,
    0x0d, 0x07, 0x09, 0x06, 0x06, 0x04, 0x03, 0x02, 0x04, 0x03, 0x03, 0x03, 0x03, 0x03, 0x02, 0x02,
    0x09, 0x06, 0x04, 0x04, 0x04, 0x04, 0x03, 0x02, 0x03, 0x02, 0x02, 0x02, 0x02, 0x03, 0x02, 0x04,
    0x08, 0x03, 0x04, 0x07, 0x09, 0x05, 0x03, 0x03, 0x03, 0x03, 0x02, 0x02, 0x02, 0x03, 0x02, 0x02,
    0x03, 0x02, 0x02, 0x02, 0x02, 0x02, 0x02, 0x02, 0x02, 0x01, 0x01, 0x01, 0x02, 0x01, 0x02, 0x02,
    0x06, 0x0a, 0x08, 0x08, 0x06, 0x07, 0x04, 0x03, 0x04, 0x04, 0x02, 0x02, 0x04, 0x02, 0x03, 0x03,
    0x04, 0x03, 0x07, 0x07, 0x09, 0x06, 0x04, 0x03, 0x03, 0x02, 0x01, 0x02, 0x02, 0x02, 0x02, 0x02,
    0x0a, 0x02, 0x02, 0x03, 0x02, 0x02, 0x01, 0x01, 0x02, 0x02, 0x02, 0x06, 0x03, 0x05, 0x02, 0x03,
    0x02, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x03, 0x01, 0x01, 0x01,
    0x02, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x04, 0x04, 0x04, 0x07, 0x09, 0x08, 0x0c, 0x02,
    0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x01, 0x01, 0x03,
    0x04, 0x01, 0x02, 0x04, 0x05, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01,
    0x04, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01,
    0x02, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x03, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01,
    0x02, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x02, 0x01, 0x01, 0x02, 0x02, 0x02, 0x06, 0x4b,
];
const HUFF_DIST_TEXT: [u8; 256] = [
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x03, 0x27, 0x00, 0x00, 0x23, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xff, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x02, 0x01, 0x01, 0x06, 0x0e, 0x10, 0x04,
    0x06, 0x08, 0x05, 0x04, 0x04, 0x03, 0x03, 0x02, 0x02, 0x03, 0x03, 0x01, 0x01, 0x02, 0x01, 0x01,
    0x01, 0x04, 0x02, 0x04, 0x02, 0x02, 0x02, 0x01, 0x01, 0x04, 0x01, 0x01, 0x02, 0x03, 0x03, 0x02,
    0x03, 0x01, 0x03, 0x06, 0x04, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x01, 0x02, 0x01, 0x01,
    0x01, 0x29, 0x07, 0x16, 0x12, 0x40, 0x0a, 0x0a, 0x11, 0x25, 0x01, 0x03, 0x17, 0x10, 0x26, 0x2a,
    0x10, 0x01, 0x23, 0x23, 0x2f, 0x10, 0x06, 0x07, 0x02, 0x09, 0x01, 0x01, 0x01, 0x01, 0x01, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
];
const HUFF_DIST_GENERAL: [u8; 256] = [
    0xff, 0x0b, 0x07, 0x05, 0x0b, 0x02, 0x02, 0x02, 0x06, 0x02, 0x02, 0x01, 0x04, 0x02, 0x01, 0x03,
    0x09, 0x01, 0x01, 0x01, 0x03, 0x04, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01,
    0x05, 0x01, 0x01, 0x01, 0x0d, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01,
    0x02, 0x01, 0x01, 0x03, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01, 0x01,
    0x0a, 0x04, 0x02, 0x01, 0x06, 0x03, 0x02, 0x01, 0x01, 0x01, 0x01, 0x01, 0x03, 0x01, 0x01, 0x01,
    0x05, 0x02, 0x03, 0x04, 0x03, 0x03, 0x03, 0x02, 0x01, 0x01, 0x01, 0x02, 0x01, 0x02, 0x03, 0x03,
    0x01, 0x03, 0x01, 0x01, 0x02, 0x05, 0x01, 0x01, 0x04, 0x03, 0x05, 0x01, 0x03, 0x01, 0x03, 0x03,
    0x02, 0x01, 0x04, 0x03, 0x0a, 0x06, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01,
    0x02, 0x02, 0x01, 0x0a, 0x02, 0x05, 0x01, 0x01, 0x02, 0x07, 0x02, 0x17, 0x01, 0x05, 0x01, 0x01,
    0x0e, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01,
    0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01,
    0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01,
    0x06, 0x02, 0x01, 0x04, 0x05, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01,
    0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01,
    0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x07, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01, 0x01,
    0x02, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x02, 0x01, 0x01, 0x01, 0x01, 0x01, 0x01, 0x11,
];
const HUFF_DIST_ADPCM_4: [u8; 256] = [
    0xff, 0xfb, 0x98, 0x9a, 0x84, 0x85, 0x63, 0x64, 0x3e, 0x3e, 0x22, 0x22, 0x13, 0x13, 0x18, 0x17,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
];
const HUFF_DIST_ADPCM_6: [u8; 256] = [
    0xff, 0xf1, 0x9d, 0x9e, 0x9a, 0x9b, 0x9a, 0x97, 0x93, 0x93, 0x8c, 0x8e, 0x86, 0x88, 0x80, 0x82,
    0x7c, 0x7c, 0x72, 0x73, 0x69, 0x6b, 0x5f, 0x60, 0x55, 0x56, 0x4a, 0x4b, 0x40, 0x41, 0x37, 0x37,
    0x2f, 0x2f, 0x27, 0x27, 0x21, 0x21, 0x1b, 0x1c, 0x17, 0x17, 0x13, 0x13, 0x10, 0x10, 0x0d, 0x0d,
    0x0b, 0x0b, 0x09, 0x09, 0x08, 0x08, 0x07, 0x07, 0x06, 0x05, 0x05, 0x04, 0x04, 0x04, 0x19, 0x18,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
];
const HUFF_DIST_STEREO_3: [u8; 256] = [
    0xc3, 0xcb, 0xf5, 0x41, 0xff, 0x7b, 0xf7, 0x21, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xbf, 0xcc, 0xf2, 0x40, 0xfd, 0x7c, 0xf7, 0x22, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x7a, 0x46, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
];
const HUFF_DIST_STEREO_4: [u8; 256] = [
    0xc3, 0xd9, 0xef, 0x3d, 0xf9, 0x7c, 0xe9, 0x1e, 0xfd, 0xab, 0xf1, 0x2c, 0xfc, 0x5b, 0xfe, 0x17,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xbd, 0xd9, 0xec, 0x3d, 0xf5, 0x7d, 0xe8, 0x1d, 0xfb, 0xae, 0xf0, 0x2c, 0xfb, 0x5c, 0xff, 0x18,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x70, 0x6c, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
];
const HUFF_DIST_STEREO_5: [u8; 256] = [
    0xba, 0xc5, 0xda, 0x33, 0xe3, 0x6d, 0xd8, 0x18, 0xe5, 0x94, 0xda, 0x23, 0xdf, 0x4a, 0xd1, 0x10,
    0xee, 0xaf, 0xe4, 0x2c, 0xea, 0x5a, 0xde, 0x15, 0xf4, 0x87, 0xe9, 0x21, 0xf6, 0x43, 0xfc, 0x12,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xb0, 0xc7, 0xd8, 0x33, 0xe3, 0x6b, 0xd6, 0x18, 0xe7, 0x95, 0xd8, 0x23, 0xdb, 0x49, 0xd0, 0x11,
    0xe9, 0xb2, 0xe2, 0x2b, 0xe8, 0x5c, 0xdd, 0x15, 0xf1, 0x87, 0xe7, 0x20, 0xf7, 0x44, 0xff, 0x13,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x5f, 0x9e, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
];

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
        assert_eq!(
            hash_string(b"path\\to\\FILE", HASH_TABLE_INDEX),
            0x534C_C8EE
        );
        assert_eq!(hash_string_jenkins(b"(listfile)"), 0x3BC4_3BB0_B2F3_866A);
        assert_eq!(hash_string_jenkins(b"test.txt"), 0x5D0B_6FBC_10A5_8BA6);
        assert_eq!(hash_string_jenkins(b"dir/file.bin"), 0x1B6B_317B_A6EA_D78A);
        assert_eq!(hash_string_jenkins(b"HELLO.TXT"), 0x2B69_1352_5345_03AF);
        assert_eq!(hash_string_jenkins(b"a/b"), 0xD318_EB2D_F9F5_6F23);
        assert_eq!(
            hash_string_jenkins(b"dir\\File.BIN"),
            hash_string_jenkins(b"dir/file.bin")
        );
    }

    #[test]
    fn streaming_decrypt_words_matches_block_decrypt() {
        for length in [1000usize, 1003] {
            let original: Vec<u8> = (0..length).map(|i| (i * 37 + 11) as u8).collect();
            let key = 0x1234_5678u32;
            let mut expected = original.clone();
            decrypt_block(&mut expected, key);
            let mut actual = original;
            let mut stream_key = key;
            let mut seed = 0xEEEE_EEEEu32;
            for chunk in actual.chunks_mut(64) {
                decrypt_words(chunk, &mut stream_key, &mut seed);
            }
            assert_eq!(actual, expected, "length {length}");
        }
    }
}
