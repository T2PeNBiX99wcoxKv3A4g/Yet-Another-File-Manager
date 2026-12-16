//! Partition tables (GPT, MBR and APM), exposing each partition as a raw image member.
//!
//! A partition table does not hold files of its own: it says where on the disk its partitions sit.
//! Every partition that carries a type and a non-zero extent is exposed here as a raw member named
//! after its place in the listing (`0.img`, `1.img`, ...), which streams straight from the
//! partition's first sector. Unused table slots are skipped. A partition whose bytes run past the
//! end of the file is damage, not a shorter member.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The largest and smallest partition entry sizes this reader accepts in a GPT.
const GPT_MIN_ENTRY: u32 = 128;
const GPT_MAX_ENTRY: u32 = 4096;
/// How many entries a GPT or APM may hold before the table is called damaged.
const GPT_MAX_ENTRIES: u32 = 4096;
const APM_MAX_ENTRIES: u64 = 4096;
/// An MBR counts every sector in the classic 512-byte units.
const MBR_SECTOR: u64 = 512;

/// One partition's byte range in the file.
#[derive(Clone, Copy, Debug)]
struct Partition {
    start: u64,
    len: u64,
}

/// The partition-table format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    if head.len() >= 512 + 8 && &head[512..520] == b"EFI PART" {
        return Some(Format::Gpt);
    }
    if looks_like_apm(head) {
        return Some(Format::Apm);
    }
    if looks_like_mbr(head) {
        return Some(Format::Mbr);
    }
    None
}

/// Whether the head carries a driver descriptor map followed by a `PM` partition map entry.
fn looks_like_apm(head: &[u8]) -> bool {
    if head.len() < 512 || &head[..2] != b"ER" {
        return false;
    }
    let block = usize::from(u16::from_be_bytes([head[2], head[3]]));
    if !(512..=65_536).contains(&block) || !block.is_power_of_two() {
        return false;
    }
    let blocks = u32::from_be_bytes([head[4], head[5], head[6], head[7]]);
    if blocks < 2 {
        return false;
    }
    let Some(end) = block.checked_add(8) else {
        return false;
    };
    if head.len() < end || &head[block..block + 2] != b"PM" {
        return false;
    }
    let count = u32::from_be_bytes([
        head[block + 4],
        head[block + 5],
        head[block + 6],
        head[block + 7],
    ]);
    count > 0 && u64::from(count) < u64::from(blocks)
}

/// Whether the head carries a classic MBR with at least one plausible non-protective partition.
fn looks_like_mbr(head: &[u8]) -> bool {
    if head.len() < 512 || head[510..512] != [0x55, 0xAA] {
        return false;
    }
    let mut found = false;
    for slot in 0..4 {
        let entry = &head[446 + slot * 16..462 + slot * 16];
        let boot = entry[0];
        if boot != 0 && boot != 0x80 {
            return false;
        }
        let kind = entry[4];
        let start = u32::from_le_bytes([entry[8], entry[9], entry[10], entry[11]]);
        let count = u32::from_le_bytes([entry[12], entry[13], entry[14], entry[15]]);
        if kind == 0 {
            if start != 0 || count != 0 {
                return false;
            }
            continue;
        }
        if start == 0 || count == 0 {
            return false;
        }
        // A protective MBR entry is the shell around a GPT, not a partition table of its own.
        if kind != 0xEE {
            found = true;
        }
    }
    found
}

/// Opens a partition table and exposes each non-empty partition as a raw member.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let format = crate::format::detect(path)?;
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let parts = match format {
        Format::Gpt => parse_gpt(&mut file, length)?,
        Format::Mbr => parse_mbr(&mut file, length)?,
        Format::Apm => parse_apm(&mut file, length)?,
        other => return Err(Error::Unsupported(format!("{other:?}"))),
    };

    let entries = parts
        .iter()
        .enumerate()
        .map(|(index, part)| Entry {
            index,
            name: format!("{index}.img"),
            is_directory: false,
            size: part.len,
            compressed: part.len,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified: None,
            attributes: 0,
        })
        .collect();

    Ok(Box::new(PartitionTable {
        file,
        length,
        format,
        entries,
        parts,
    }))
}

/// An opened partition table.
struct PartitionTable {
    file: File,
    length: u64,
    format: Format,
    entries: Vec<Entry>,
    parts: Vec<Partition>,
}

impl Archive for PartitionTable {
    fn format(&self) -> Format {
        self.format.clone()
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let part = self.part(index)?;
        self.copy(part.start, part.len, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let part = self.part(index)?;
        if offset >= part.len || len == 0 {
            return Ok(());
        }
        let want = u64::try_from(len)
            .unwrap_or(u64::MAX)
            .min(part.len - offset);
        let Some(at) = part.start.checked_add(offset) else {
            return Err(Error::Damaged(
                "the partition offset overflows the file".to_string(),
            ));
        };
        self.copy(at, want, out)
    }
}

impl PartitionTable {
    fn part(&self, index: usize) -> Result<Partition> {
        self.parts.get(index).copied().ok_or_else(|| {
            Error::Other(format!("there is no entry {index} in this partition table"))
        })
    }

    /// Streams `len` bytes from the file at `at` into `out`.
    fn copy(&mut self, at: u64, len: u64, out: &mut dyn Write) -> Result<()> {
        if len == 0 {
            return Ok(());
        }
        let Some(end) = at.checked_add(len) else {
            return Err(Error::Damaged(
                "a partition's range overflows the file".to_string(),
            ));
        };
        if end > self.length {
            return Err(Error::Damaged(format!(
                "the image ends at {} bytes, before the partition's {end} bytes",
                self.length
            )));
        }
        self.file.seek(SeekFrom::Start(at))?;
        let mut source = (&mut self.file).take(len);
        let copied = std::io::copy(&mut source, out)?;
        if copied != len {
            return Err(Error::Damaged(format!(
                "the image ends before all {len} bytes of a partition"
            )));
        }
        Ok(())
    }
}

// ---------------------------------------------------------------------------------------------
// GPT
// ---------------------------------------------------------------------------------------------

fn parse_gpt(file: &mut File, length: u64) -> Result<Vec<Partition>> {
    // The header sits at LBA 1: byte 512 on a 512-byte-sector disk, or byte 4096 when the disk
    // uses 4096-byte sectors and the name asked for GPT explicitly.
    let sector = if length >= 512 + 8 && read_at(file, 512, 8, length)? == b"EFI PART" {
        512u64
    } else if length >= 4096 + 8 && read_at(file, 4096, 8, length)? == b"EFI PART" {
        4096u64
    } else {
        return Err(Error::Damaged(
            "this is not a GPT: its EFI PART header is missing from sector 1".to_string(),
        ));
    };
    if length < sector + 92 {
        return Err(Error::Damaged(
            "the file ends inside the GPT header".to_string(),
        ));
    }

    let head = read_at(file, sector, 92, length)?;
    if &head[..8] != b"EFI PART" {
        return Err(Error::Damaged(
            "this is not a GPT: its EFI PART header is missing from sector 1".to_string(),
        ));
    }
    let revision = u32_le(&head, 8);
    if revision >> 16 != 1 {
        return Err(Error::Damaged(format!(
            "the GPT revision is {revision:#010x}"
        )));
    }
    let header_size = u64::from(u32_le(&head, 12));
    if header_size < 92 || header_size > sector {
        return Err(Error::Damaged(format!(
            "the GPT header claims to be {header_size} bytes"
        )));
    }
    let header = read_at(
        file,
        sector,
        usize::try_from(header_size).expect("bounded by the sector size"),
        length,
    )?;
    let claimed = u32_le(&header, 16);
    let mut hasher = crc32fast::Hasher::new();
    hasher.update(&header[..16]);
    hasher.update(&[0u8; 4]);
    hasher.update(&header[20..]);
    let computed = hasher.finalize();
    if computed != claimed {
        return Err(Error::Damaged(format!(
            "the GPT header is checksummed {computed:08x} but claims {claimed:08x}"
        )));
    }

    let current_lba = u64_le(&header, 24);
    let backup_lba = u64_le(&header, 32);
    let first_usable = u64_le(&header, 40);
    let last_usable = u64_le(&header, 48);
    let entries_lba = u64_le(&header, 72);
    let count = u32_le(&header, 80);
    let entry_size = u32_le(&header, 84);
    let entries_crc = u32_le(&header, 88);

    if current_lba != 1 {
        return Err(Error::Damaged(format!(
            "the GPT header says it sits at LBA {current_lba}, not 1"
        )));
    }
    if backup_lba <= current_lba {
        return Err(Error::Damaged(format!(
            "the GPT backup header LBA {backup_lba} is not after the primary"
        )));
    }
    let Some(backup_end) = backup_lba
        .checked_add(1)
        .and_then(|lba| lba.checked_mul(sector))
    else {
        return Err(Error::Damaged(
            "the GPT backup header LBA overflows the file".to_string(),
        ));
    };
    if backup_end > length {
        return Err(Error::Damaged(format!(
            "the GPT backup header at LBA {backup_lba} runs past the {length}-byte file"
        )));
    }
    if first_usable > last_usable {
        return Err(Error::Damaged(format!(
            "the GPT usable range is LBA {first_usable} through {last_usable}"
        )));
    }
    if count == 0 || count > GPT_MAX_ENTRIES {
        return Err(Error::Damaged(format!(
            "the GPT claims {count} partition entries"
        )));
    }
    if !(GPT_MIN_ENTRY..=GPT_MAX_ENTRY).contains(&entry_size) || !entry_size.is_multiple_of(8) {
        return Err(Error::Damaged(format!(
            "the GPT partition entry size is {entry_size} bytes"
        )));
    }
    if entries_lba <= current_lba {
        return Err(Error::Damaged(format!(
            "the GPT partition entry array sits at LBA {entries_lba}"
        )));
    }

    let entries_at = entries_lba.checked_mul(sector).ok_or_else(|| {
        Error::Damaged("the GPT partition entry array offset overflows the file".to_string())
    })?;
    let array_len = u64::from(count)
        .checked_mul(u64::from(entry_size))
        .ok_or_else(|| {
            Error::Damaged("the GPT partition entry array overflows the file".to_string())
        })?;
    let entries_end = entries_at.checked_add(array_len).ok_or_else(|| {
        Error::Damaged("the GPT partition entry array overflows the file".to_string())
    })?;
    if entries_end > length {
        return Err(Error::Damaged(format!(
            "the GPT partition entry array runs past the {length}-byte file"
        )));
    }

    let array = read_at(
        file,
        entries_at,
        usize::try_from(array_len).map_err(|_| {
            Error::Damaged("the GPT partition entry array is too large".to_string())
        })?,
        length,
    )?;
    let computed = crc32fast::hash(&array);
    if computed != entries_crc {
        return Err(Error::Damaged(format!(
            "the GPT partition entry array is checksummed {computed:08x} but claims {entries_crc:08x}"
        )));
    }

    let stride = usize::try_from(entry_size).expect("bounded by the entry size limit");
    let mut parts = Vec::new();
    for index in 0..count as usize {
        let entry = &array[index * stride..(index + 1) * stride];
        if entry[..16].iter().all(|&byte| byte == 0) {
            continue;
        }
        let first = u64_le(entry, 32);
        let last = u64_le(entry, 40);
        if first == 0 || first > last {
            return Err(Error::Damaged(format!(
                "GPT partition entry {index} covers LBA {first} through {last}"
            )));
        }
        let start = first.checked_mul(sector).ok_or_else(|| {
            Error::Damaged(format!(
                "GPT partition entry {index} overflows the file offset"
            ))
        })?;
        let end = last
            .checked_add(1)
            .and_then(|lba| lba.checked_mul(sector))
            .ok_or_else(|| {
                Error::Damaged(format!(
                    "GPT partition entry {index} overflows the file offset"
                ))
            })?;
        if end > length {
            return Err(Error::Damaged(format!(
                "GPT partition entry {index} ends at byte {end}, past the {length}-byte file"
            )));
        }
        parts.push(Partition {
            start,
            len: end - start,
        });
    }
    Ok(parts)
}

// ---------------------------------------------------------------------------------------------
// MBR
// ---------------------------------------------------------------------------------------------

fn parse_mbr(file: &mut File, length: u64) -> Result<Vec<Partition>> {
    if length < 512 {
        return Err(Error::Damaged(format!(
            "the file is {length} bytes, too short to hold an MBR"
        )));
    }
    let head = read_at(file, 0, 512, length)?;
    if head[510..512] != [0x55, 0xAA] {
        return Err(Error::Damaged(
            "this is not an MBR: its boot signature is missing".to_string(),
        ));
    }

    let mut parts = Vec::new();
    for slot in 0..4 {
        let entry = &head[446 + slot * 16..462 + slot * 16];
        let boot = entry[0];
        if boot != 0 && boot != 0x80 {
            return Err(Error::Damaged(format!(
                "MBR partition slot {slot} has boot flag {boot:#04x}"
            )));
        }
        let kind = entry[4];
        let first = u64::from(u32_le(entry, 8));
        let count = u64::from(u32_le(entry, 12));
        if kind == 0 {
            if first != 0 || count != 0 {
                return Err(Error::Damaged(format!(
                    "MBR partition slot {slot} has no type but claims an extent"
                )));
            }
            continue;
        }
        if first == 0 || count == 0 {
            return Err(Error::Damaged(format!(
                "MBR partition slot {slot} has an empty extent"
            )));
        }
        let start = first.checked_mul(MBR_SECTOR).ok_or_else(|| {
            Error::Damaged(format!(
                "MBR partition slot {slot} overflows the file offset"
            ))
        })?;
        let end = first
            .checked_add(count)
            .and_then(|sector| sector.checked_mul(MBR_SECTOR))
            .ok_or_else(|| {
                Error::Damaged(format!(
                    "MBR partition slot {slot} overflows the file offset"
                ))
            })?;
        if end > length {
            return Err(Error::Damaged(format!(
                "MBR partition slot {slot} ends at byte {end}, past the {length}-byte file"
            )));
        }
        parts.push(Partition {
            start,
            len: end - start,
        });
    }
    Ok(parts)
}

// ---------------------------------------------------------------------------------------------
// APM
// ---------------------------------------------------------------------------------------------

fn parse_apm(file: &mut File, length: u64) -> Result<Vec<Partition>> {
    if length < 512 {
        return Err(Error::Damaged(format!(
            "the file is {length} bytes, too short to hold an APM"
        )));
    }
    let descriptor = read_at(file, 0, 512, length)?;
    if &descriptor[..2] != b"ER" {
        return Err(Error::Damaged(
            "this is not an APM: its driver descriptor map signature is missing".to_string(),
        ));
    }
    let block = u64::from(u16::from_be_bytes([descriptor[2], descriptor[3]]));
    let blocks = u64::from(u32::from_be_bytes([
        descriptor[4],
        descriptor[5],
        descriptor[6],
        descriptor[7],
    ]));
    if !(512..=65_536).contains(&block) || !block.is_power_of_two() {
        return Err(Error::Damaged(format!(
            "the APM block size is {block} bytes"
        )));
    }
    if blocks < 2 {
        return Err(Error::Damaged(format!(
            "the APM says the disk has {blocks} blocks"
        )));
    }
    let total = blocks.checked_mul(block).ok_or_else(|| {
        Error::Damaged("the APM disk size overflows the file".to_string())
    })?;
    if total > length {
        return Err(Error::Damaged(format!(
            "the APM says the disk is {total} bytes, past the {length}-byte file"
        )));
    }

    let first = read_at(file, block, 512, length)?;
    if &first[..2] != b"PM" {
        return Err(Error::Damaged(
            "the APM has no partition map entry in block 1".to_string(),
        ));
    }
    let count = u64::from(u32::from_be_bytes([first[4], first[5], first[6], first[7]]));
    if count == 0 || count > APM_MAX_ENTRIES || count >= blocks {
        return Err(Error::Damaged(format!(
            "the APM claims {count} map entries for a {blocks}-block disk"
        )));
    }

    let mut parts = Vec::new();
    for index in 0..count {
        let at = (index + 1).checked_mul(block).ok_or_else(|| {
            Error::Damaged("an APM map entry overflows the file offset".to_string())
        })?;
        let entry = read_at(file, at, 512, length)?;
        if &entry[..2] != b"PM" {
            return Err(Error::Damaged(format!(
                "APM map entry {index} has no PM signature"
            )));
        }
        let entry_count = u64::from(u32::from_be_bytes([entry[4], entry[5], entry[6], entry[7]]));
        let start_block = u64::from(u32::from_be_bytes([entry[8], entry[9], entry[10], entry[11]]));
        let block_count =
            u64::from(u32::from_be_bytes([entry[12], entry[13], entry[14], entry[15]]));
        let type_zero = entry[48..80].iter().all(|&byte| byte == 0);
        if entry_count == 0 || block_count == 0 || type_zero {
            continue;
        }
        if entry_count != count {
            return Err(Error::Damaged(format!(
                "APM map entry {index} claims {entry_count} map entries instead of {count}"
            )));
        }
        if start_block == 0 {
            return Err(Error::Damaged(format!(
                "APM partition entry {index} starts at block 0"
            )));
        }
        let last_block = start_block.checked_add(block_count).ok_or_else(|| {
            Error::Damaged(format!(
                "APM partition entry {index} overflows the block count"
            ))
        })?;
        if last_block > blocks {
            return Err(Error::Damaged(format!(
                "APM partition entry {index} ends at block {last_block}, past the {blocks}-block disk"
            )));
        }
        let start = start_block.checked_mul(block).ok_or_else(|| {
            Error::Damaged(format!(
                "APM partition entry {index} overflows the file offset"
            ))
        })?;
        let end = last_block.checked_mul(block).ok_or_else(|| {
            Error::Damaged(format!(
                "APM partition entry {index} overflows the file offset"
            ))
        })?;
        if end > length {
            return Err(Error::Damaged(format!(
                "APM partition entry {index} ends at byte {end}, past the {length}-byte file"
            )));
        }
        parts.push(Partition {
            start,
            len: end - start,
        });
    }
    Ok(parts)
}

// ---------------------------------------------------------------------------------------------
// Small readers
// ---------------------------------------------------------------------------------------------

/// Reads exactly `len` bytes at `offset`, or says where the file ran out.
fn read_at(file: &mut File, offset: u64, len: usize, length: u64) -> Result<Vec<u8>> {
    let end = offset.checked_add(len as u64).ok_or_else(|| {
        Error::Damaged("a read offset overflows the file".to_string())
    })?;
    if end > length {
        return Err(Error::Damaged(format!(
            "the image ends at {length} bytes, before the {len} bytes it points at ({offset})"
        )));
    }
    let mut buffer = vec![0u8; len];
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(&mut buffer)?;
    Ok(buffer)
}

fn u32_le(bytes: &[u8], at: usize) -> u32 {
    let slice = &bytes[at..at + 4];
    u32::from_le_bytes([slice[0], slice[1], slice[2], slice[3]])
}

fn u64_le(bytes: &[u8], at: usize) -> u64 {
    let slice = &bytes[at..at + 8];
    u64::from_le_bytes(slice.try_into().expect("eight bytes"))
}
