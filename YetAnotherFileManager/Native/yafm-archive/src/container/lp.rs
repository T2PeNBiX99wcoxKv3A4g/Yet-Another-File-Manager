//! Android LP (dynamic partition `super`) images.
//!
//! An LP image begins with 4 KiB of reserved space, two 4 KiB copies of a geometry block, and then
//! metadata headers and tables. The geometry carries the maximum metadata size, the number of
//! metadata slots and the logical block size; the primary metadata header carries the sizes and
//! SHA-256 checksums of itself and of the tables. The tables describe partitions, their extents
//! (either a slice of the image's physical sectors or a zero-filled run), partition groups and
//! block devices. A partition is exposed as a member named after it with `.img` appended, and its
//! bytes are the concatenation of its extents in order.
//!
//! Geometry, header and tables are all checked before an entry is listed. Extents are mapped
//! through their physical sector offsets, so extraction streams from the file and a range read
//! seeks straight to the extent holding the requested byte, including across several extents.
//! As 7-Zip's reader does, only the primary metadata header at the start of slot zero is read, and
//! the one non-standard convenience is that a zero-length or empty partition name still receives
//! a usable index-based member name.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use sha2::{Digest, Sha256};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const RESERVED: u64 = 4096;
const GEOMETRY_OFFSET: u64 = 4096;
const GEOMETRY_BLOCK: u64 = 4096;
const METADATA_OFFSET: u64 = RESERVED + GEOMETRY_BLOCK * 2;
const GEOMETRY_SIZE: usize = 52;
const HEADER10_SIZE: usize = 128;
const HEADER12_SIZE: usize = 256;
const SECTOR: u64 = 512;
const HEADER_MAGIC: u32 = 0x414c_5030;
const SIGNATURE: [u8; 8] = [0x67, 0x44, 0x6c, 0x61, 0x34, 0, 0, 0];
const PARTITION_SIZE: usize = 52;
const EXTENT_SIZE: usize = 24;
const GROUP_SIZE: usize = 48;
const DEVICE_SIZE: usize = 64;
const NAME_SIZE: usize = 36;
const ZERO_CHUNK: usize = 64 * 1024;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    if head.len() >= 0x1008 && &head[0x1000..0x1008] == &SIGNATURE {
        Some(Format::Lp)
    } else {
        None
    }
}

/// One extent of a partition: a physical sector range or a zero-filled range.
#[derive(Clone, Copy)]
struct Extent {
    sectors: u64,
    target_type: u32,
    target_data: u64,
    target_source: u32,
}

/// Where a partition's extents start in the shared extent table.
struct Partition {
    first_extent: usize,
    num_extents: usize,
}

struct TableDescriptor {
    offset: usize,
    count: usize,
}

/// Opens an LP image after validating its geometry, metadata header, tables and references.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_length = file.metadata()?.len();
    if file_length < METADATA_OFFSET + HEADER10_SIZE as u64 {
        return Err(Error::Damaged(
            "the image ends inside the LP metadata header".to_string(),
        ));
    }

    file.seek(SeekFrom::Start(GEOMETRY_OFFSET))?;
    let mut geometry = [0u8; GEOMETRY_SIZE];
    file.read_exact(&mut geometry)?;
    if geometry[0..8] != SIGNATURE {
        return Err(Error::Damaged(
            "the image does not start with the LP geometry signature".to_string(),
        ));
    }
    if !checksum_matches(&geometry, 8, 8) {
        return Err(Error::Damaged(
            "the LP geometry checksum does not match".to_string(),
        ));
    }
    let metadata_max_size = u32::from_le_bytes(geometry[40..44].try_into().expect("four bytes"));
    let slot_count = u32::from_le_bytes(geometry[44..48].try_into().expect("four bytes"));
    if metadata_max_size == 0
        || metadata_max_size & (SECTOR as u32 - 1) != 0
        || slot_count == 0
        || slot_count >= 1 << 20
    {
        return Err(Error::Damaged(
            "the LP geometry has unusable metadata sizes".to_string(),
        ));
    }
    let total_metadata = RESERVED
        .checked_add(GEOMETRY_BLOCK * 2)
        .and_then(|base| {
            u64::from(metadata_max_size)
                .checked_mul(u64::from(slot_count))
                .and_then(|slots| slots.checked_mul(2))
                .and_then(|slots| base.checked_add(slots))
        })
        .ok_or_else(|| Error::Damaged("the LP geometry sizes overflow".to_string()))?;

    file.seek(SeekFrom::Start(METADATA_OFFSET))?;
    let mut header = [0u8; HEADER12_SIZE];
    file.read_exact(&mut header[..HEADER10_SIZE])?;
    if u32::from_le_bytes(header[0..4].try_into().expect("four bytes")) != HEADER_MAGIC {
        return Err(Error::Damaged(
            "the LP metadata header has no magic".to_string(),
        ));
    }
    let major = u16::from_le_bytes(header[4..6].try_into().expect("two bytes"));
    let minor = u16::from_le_bytes(header[6..8].try_into().expect("two bytes"));
    let header_size = u32::from_le_bytes(header[8..12].try_into().expect("four bytes")) as usize;
    if header_size < HEADER10_SIZE || (header_size > HEADER10_SIZE && header_size != HEADER12_SIZE)
    {
        return Err(Error::Damaged(format!(
            "the LP metadata header claims {header_size} bytes"
        )));
    }
    if major != 10 {
        return Err(Error::Unsupported(format!(
            "LP metadata version {major}.{minor}"
        )));
    }
    if header_size == HEADER12_SIZE {
        if file_length < METADATA_OFFSET + HEADER12_SIZE as u64 {
            return Err(Error::Damaged(
                "the image ends inside the LP metadata header".to_string(),
            ));
        }
        file.read_exact(&mut header[HEADER10_SIZE..])?;
    }
    if !checksum_matches(&header[..header_size], 12, 12) {
        return Err(Error::Damaged(
            "the LP metadata header checksum does not match".to_string(),
        ));
    }

    let tables_size = u32::from_le_bytes(header[44..48].try_into().expect("four bytes")) as usize;
    let tables_checksum = &header[48..80];
    if u64::from(metadata_max_size)
        < (header_size as u64)
            .checked_add(tables_size as u64)
            .ok_or_else(|| Error::Damaged("the LP metadata table size overflows".to_string()))?
    {
        return Err(Error::Damaged(
            "the LP metadata tables do not fit in the metadata slot".to_string(),
        ));
    }
    let tables_at = METADATA_OFFSET
        .checked_add(header_size as u64)
        .ok_or_else(|| Error::Damaged("the LP metadata offset overflows".to_string()))?;
    let tables_end = tables_at
        .checked_add(tables_size as u64)
        .ok_or_else(|| Error::Damaged("the LP metadata table size overflows".to_string()))?;
    if tables_end > file_length {
        return Err(Error::Damaged(
            "the image ends inside the LP metadata tables".to_string(),
        ));
    }
    file.seek(SeekFrom::Start(tables_at))?;
    let mut tables = vec![0u8; tables_size];
    file.read_exact(&mut tables)?;
    if Sha256::digest(&tables).as_slice() != tables_checksum {
        return Err(Error::Damaged(
            "the LP metadata tables checksum does not match".to_string(),
        ));
    }

    let partitions_desc = descriptor(&header, 80, tables_size, PARTITION_SIZE, "partition")?;
    let extents_desc = descriptor(&header, 92, tables_size, EXTENT_SIZE, "extent")?;
    let groups_desc = descriptor(&header, 104, tables_size, GROUP_SIZE, "group")?;
    let devices_desc = descriptor(&header, 116, tables_size, DEVICE_SIZE, "block device")?;

    let mut extents = Vec::with_capacity(extents_desc.count);
    for index in 0..extents_desc.count {
        let at = extents_desc.offset + index * EXTENT_SIZE;
        let raw = slice_at(&tables, at, EXTENT_SIZE)?;
        let extent = Extent {
            sectors: u64::from_le_bytes(raw[0..8].try_into().expect("eight bytes")),
            target_type: u32::from_le_bytes(raw[8..12].try_into().expect("four bytes")),
            target_data: u64::from_le_bytes(raw[12..20].try_into().expect("eight bytes")),
            target_source: u32::from_le_bytes(raw[20..24].try_into().expect("four bytes")),
        };
        if extent.target_type == 0 && u64::from(extent.target_source) >= devices_desc.count as u64 {
            return Err(Error::Damaged(
                "an LP extent references a block device that is not in the table".to_string(),
            ));
        }
        extents.push(extent);
    }

    for index in 0..devices_desc.count {
        let at = devices_desc.offset + index * DEVICE_SIZE;
        let raw = slice_at(&tables, at, DEVICE_SIZE)?;
        let first_sector = u64::from_le_bytes(raw[0..8].try_into().expect("eight bytes"));
        let first_byte = first_sector
            .checked_mul(SECTOR)
            .ok_or_else(|| Error::Damaged("an LP block device offset overflows".to_string()))?;
        if total_metadata > first_byte {
            return Err(Error::Damaged(
                "an LP block device starts before the metadata ends".to_string(),
            ));
        }
    }

    let mut partitions = Vec::with_capacity(partitions_desc.count);
    let mut entries = Vec::with_capacity(partitions_desc.count);
    for index in 0..partitions_desc.count {
        let at = partitions_desc.offset + index * PARTITION_SIZE;
        let raw = slice_at(&tables, at, PARTITION_SIZE)?;
        let name = partition_name(&raw[..NAME_SIZE]);
        let attributes = u32::from_le_bytes(raw[36..40].try_into().expect("four bytes"));
        let first_extent = u32::from_le_bytes(raw[40..44].try_into().expect("four bytes"));
        let num_extents = u32::from_le_bytes(raw[44..48].try_into().expect("four bytes"));
        let group_index = u32::from_le_bytes(raw[48..52].try_into().expect("four bytes"));

        let end_extent = u64::from(first_extent)
            .checked_add(u64::from(num_extents))
            .ok_or_else(|| {
                Error::Damaged("an LP partition's extent range overflows".to_string())
            })?;
        if end_extent > extents.len() as u64 {
            return Err(Error::Damaged(
                "an LP partition names extents that are not in the table".to_string(),
            ));
        }
        if u64::from(group_index) >= groups_desc.count as u64 {
            return Err(Error::Damaged(
                "an LP partition references a group that is not in the table".to_string(),
            ));
        }

        let first_extent = first_extent as usize;
        let num_extents = num_extents as usize;
        let mut sectors = 0u64;
        let mut packed_sectors = 0u64;
        for extent in &extents[first_extent..first_extent + num_extents] {
            sectors = sectors
                .checked_add(extent.sectors)
                .ok_or_else(|| Error::Damaged("an LP partition is too long".to_string()))?;
            if extent.target_type == 0 {
                packed_sectors = packed_sectors
                    .checked_add(extent.sectors)
                    .ok_or_else(|| Error::Damaged("an LP partition is too long".to_string()))?;
            }
        }
        let size = sectors
            .checked_mul(SECTOR)
            .ok_or_else(|| Error::Damaged("an LP partition is too long".to_string()))?;
        let compressed = packed_sectors
            .checked_mul(SECTOR)
            .ok_or_else(|| Error::Damaged("an LP partition is too long".to_string()))?;

        let mut member = if name.is_empty() {
            index.to_string()
        } else {
            name
        };
        if num_extents != 0 {
            member.push_str(".img");
        }
        entries.push(Entry {
            index,
            name: member,
            is_directory: false,
            size,
            compressed,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified: None,
            attributes,
        });
        partitions.push(Partition {
            first_extent,
            num_extents,
        });
    }

    Ok(Box::new(Lp {
        file,
        file_length,
        extents,
        partitions,
        entries,
    }))
}

/// A parsed table descriptor, checked against the metadata table length.
fn descriptor(
    header: &[u8],
    at: usize,
    tables_size: usize,
    expected_entry: usize,
    what: &str,
) -> Result<TableDescriptor> {
    let raw = slice_at(header, at, 12)?;
    let offset = u32::from_le_bytes(raw[0..4].try_into().expect("four bytes")) as usize;
    let count = u32::from_le_bytes(raw[4..8].try_into().expect("four bytes")) as usize;
    let entry = u32::from_le_bytes(raw[8..12].try_into().expect("four bytes")) as usize;
    if entry != expected_entry {
        return Err(Error::Damaged(format!(
            "the LP {what} table has entries of {entry} bytes, not {expected_entry}"
        )));
    }
    let end = offset
        .checked_add(
            count
                .checked_mul(entry)
                .ok_or_else(|| Error::Damaged(format!("the LP {what} table overflows")))?,
        )
        .ok_or_else(|| Error::Damaged(format!("the LP {what} table overflows")))?;
    if offset > tables_size || end > tables_size {
        return Err(Error::Damaged(format!(
            "the LP {what} table runs past the metadata tables"
        )));
    }
    Ok(TableDescriptor { offset, count })
}

fn slice_at(bytes: &[u8], at: usize, len: usize) -> Result<&[u8]> {
    at.checked_add(len)
        .and_then(|end| bytes.get(at..end))
        .ok_or_else(|| Error::Damaged("an LP metadata table runs past its end".to_string()))
}

/// Compares the SHA-256 of `bytes` (with the checksum field zeroed) against the stored digest.
fn checksum_matches(bytes: &[u8], checksum_at: usize, stored_at: usize) -> bool {
    let Some(stored) = bytes.get(stored_at..stored_at + 32) else {
        return false;
    };
    let mut data = bytes.to_vec();
    let Some(field) = data.get_mut(checksum_at..checksum_at + 32) else {
        return false;
    };
    field.fill(0);
    Sha256::digest(&data).as_slice() == stored
}

fn partition_name(raw: &[u8]) -> String {
    let end = raw.iter().position(|&byte| byte == 0).unwrap_or(raw.len());
    raw[..end]
        .iter()
        .map(|&byte| {
            if byte < 0x20 || byte == 0x7f {
                '_'
            } else {
                char::from(byte)
            }
        })
        .collect()
}

/// The opened image and the tables its members point into.
struct Lp {
    file: File,
    file_length: u64,
    extents: Vec<Extent>,
    partitions: Vec<Partition>,
    entries: Vec<Entry>,
}

impl Archive for Lp {
    fn format(&self) -> Format {
        Format::Lp
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        self.copy(index, 0, u64::MAX, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        self.copy(index, offset, len as u64, out)
    }
}

impl Lp {
    /// Streams the slice of one partition that starts at `skip` and is at most `limit` bytes long,
    /// walking its extents and seeking into the image for each physical one.
    fn copy(&mut self, index: usize, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let partition = self
            .partitions
            .get(index)
            .ok_or_else(|| Error::Other(format!("the archive has no member {index}")))?;
        let first_extent = partition.first_extent;
        let num_extents = partition.num_extents;
        if limit == 0 {
            return Ok(());
        }
        let mut skip = skip;
        let mut left = limit;

        for extent_index in first_extent..first_extent + num_extents {
            let extent = *self.extents.get(extent_index).ok_or_else(|| {
                Error::Damaged("an LP partition has a missing extent".to_string())
            })?;
            let extent_len = extent
                .sectors
                .checked_mul(SECTOR)
                .ok_or_else(|| Error::Damaged("an LP extent overflows".to_string()))?;
            if skip >= extent_len {
                skip -= extent_len;
                continue;
            }
            let local = skip;
            skip = 0;
            let available = extent_len - local;
            let take = available.min(left);
            if take == 0 {
                break;
            }

            match extent.target_type {
                0 => {
                    let base = extent.target_data.checked_mul(SECTOR).ok_or_else(|| {
                        Error::Damaged("an LP extent offset overflows".to_string())
                    })?;
                    let start = base.checked_add(local).ok_or_else(|| {
                        Error::Damaged("an LP extent offset overflows".to_string())
                    })?;
                    let end = start.checked_add(take).ok_or_else(|| {
                        Error::Damaged("an LP extent length overflows".to_string())
                    })?;
                    if end > self.file_length {
                        return Err(Error::Damaged(
                            "the LP image ends inside a partition extent".to_string(),
                        ));
                    }
                    self.file.seek(SeekFrom::Start(start))?;
                    let copied = io::copy(&mut (&mut self.file).take(take), out)?;
                    if copied != take {
                        return Err(Error::Damaged(
                            "the LP image ends inside a partition extent".to_string(),
                        ));
                    }
                }
                1 => {
                    if extent.target_data != 0 {
                        return Err(Error::Damaged(
                            "a zero-filled LP extent has a physical offset".to_string(),
                        ));
                    }
                    write_zeroes(out, take)?;
                }
                other => return Err(Error::Unsupported(format!("LP extent target type {other}"))),
            }

            left -= take;
            if left == 0 {
                return Ok(());
            }
        }
        Ok(())
    }
}

fn write_zeroes(out: &mut dyn Write, mut remaining: u64) -> Result<()> {
    const ZEROES: [u8; ZERO_CHUNK] = [0u8; ZERO_CHUNK];
    while remaining > 0 {
        let take = remaining.min(ZERO_CHUNK as u64) as usize;
        out.write_all(&ZEROES[..take])?;
        remaining -= take as u64;
    }
    Ok(())
}
