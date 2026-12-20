//! NTFS filesystem images, exposed as their files and folders.
//!
//! The boot sector gives the sector and cluster size and where the master file table begins;
//! record 0 of that table holds the `$DATA` runlist describing the table itself, so a fragmented
//! MFT still resolves. Every record carries a fixup array that restores the last two bytes of each
//! sector before its attributes are read: `$STANDARD_INFORMATION`, `$FILE_NAME`, `$DATA`,
//! `$INDEX_ROOT`, `$INDEX_ALLOCATION` and `$ATTRIBUTE_LIST` are all that a directory walk needs.
//!
//! Directories are B-trees: the root of an index lives in `$INDEX_ROOT`, child blocks live in
//! `$INDEX_ALLOCATION`, and a block's child links are the last eight bytes of its entries. File
//! data is described by mapping pairs, whose sparse runs read as zeroes; compressed files are
//! decoded one LZNT1 compression unit at a time, so extracting a range does not touch the units
//! before it. A file's unnamed `$DATA` stream keeps its plain path (`dir/file`), while each named
//! `$DATA` stream is exposed as a separate member named `dir/file:streamname` (the Windows and
//! 7-Zip alternate-stream convention). Named streams can be resident, sparse, fragmented across
//! `$ATTRIBUTE_LIST` extension records or LZNT1-compressed, just like the unnamed stream.
//! Reparse-point files without an unnamed `$DATA` stream are still listed as empty files; their
//! reparse metadata is not decoded. Encrypted files and dirty volumes are refused with
//! [`Error::Unsupported`].

use std::collections::{BTreeSet, HashSet};
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use ms_compress::lznt1::decompress_storage_unit;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// How deep the directory tree may nest before the image is assumed to loop on itself.
const DEPTH_LIMIT: usize = 64;
/// How deep an index tree may nest.
const INDEX_DEPTH_LIMIT: usize = 64;
/// The most index allocation blocks one directory may name.
const INDEX_BLOCK_LIMIT: u64 = 1 << 20;
/// The most entries a single image may list.
const ENTRY_LIMIT: usize = 1 << 20;
/// How much of a file is read at once while streaming.
const COPY_CHUNK: usize = 64 * 1024;
/// The largest compression unit this reader will allocate to decode.
const MAX_COMPRESSION_UNIT_BYTES: u64 = 64 << 20;
/// The largest `$ATTRIBUTE_LIST` this reader will load whole.
const MAX_ATTRIBUTE_LIST_BYTES: u64 = 64 << 20;
/// The most extension records one attribute list may name.
const EXTENSION_RECORD_LIMIT: usize = 4096;

const RECORD_IN_USE: u16 = 0x0001;
const RECORD_DIRECTORY: u16 = 0x0002;
const RECORD_NUMBER_MASK: u64 = 0x0000_FFFF_FFFF_FFFF;

const ATTR_STANDARD_INFORMATION: u32 = 0x10;
const ATTR_ATTRIBUTE_LIST: u32 = 0x20;
const ATTR_FILE_NAME: u32 = 0x30;
const ATTR_VOLUME_INFORMATION: u32 = 0x70;
const ATTR_DATA: u32 = 0x80;
const ATTR_INDEX_ROOT: u32 = 0x90;
const ATTR_INDEX_ALLOCATION: u32 = 0xA0;
const ATTR_REPARSE_POINT: u32 = 0xC0;
const ATTR_END: u32 = 0xFFFF_FFFF;

const ATTR_FLAG_COMPRESSED: u16 = 0x0001;
const ATTR_FLAG_ENCRYPTED: u16 = 0x4000;

const FILE_ATTR_DIRECTORY: u32 = 0x10;
const FILE_ATTR_ENCRYPTED: u32 = 0x4000;

const NAMESPACE_DOS: u8 = 2;

const INDEX_ENTRY_NODE: u16 = 0x0001;
const INDEX_ENTRY_END: u16 = 0x0002;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    boot_geometry(head).ok().map(|_| Format::Ntfs)
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}

fn slice(bytes: &[u8], at: usize, len: usize) -> Result<&[u8]> {
    at.checked_add(len)
        .and_then(|end| bytes.get(at..end))
        .ok_or_else(|| damaged("metadata runs past the end of its buffer"))
}

fn le16(bytes: &[u8], at: usize) -> Result<u16> {
    let source = slice(bytes, at, 2)?;
    let mut raw = [0u8; 2];
    raw.copy_from_slice(source);
    Ok(u16::from_le_bytes(raw))
}

fn le32(bytes: &[u8], at: usize) -> Result<u32> {
    let source = slice(bytes, at, 4)?;
    let mut raw = [0u8; 4];
    raw.copy_from_slice(source);
    Ok(u32::from_le_bytes(raw))
}

fn le64(bytes: &[u8], at: usize) -> Result<u64> {
    let source = slice(bytes, at, 8)?;
    let mut raw = [0u8; 8];
    raw.copy_from_slice(source);
    Ok(u64::from_le_bytes(raw))
}

/// The geometry every read needs, parsed from the boot sector.
#[derive(Clone, Copy)]
struct Geometry {
    sector_size: u64,
    cluster_size: u64,
    volume_bytes: u64,
    total_clusters: u64,
    mft_lcn: u64,
    record_size: u64,
    index_record_size: u64,
}

fn decode_record_size(raw: i8, cluster_size: u64) -> Option<u64> {
    if raw > 0 {
        (raw as u64).checked_mul(cluster_size)
    } else if raw < 0 {
        let shift = u32::try_from(-i16::from(raw)).ok()?;
        if shift > 20 {
            None
        } else {
            1u64.checked_shl(shift)
        }
    } else {
        None
    }
}

fn validate_record_size(size: u64, sector_size: u64, max: u64, what: &str) -> Result<()> {
    if size < sector_size
        || size > max
        || !size.is_power_of_two()
        || !size.is_multiple_of(sector_size)
    {
        return Err(damaged(format!("the NTFS {what} record size {size} is invalid")));
    }
    Ok(())
}

fn boot_geometry(boot: &[u8]) -> Result<Geometry> {
    if boot.len() < 512 {
        return Err(damaged("the NTFS boot sector is truncated"));
    }
    if &boot[3..11] != b"NTFS    " {
        return Err(damaged("the boot sector does not carry the NTFS OEM signature"));
    }
    if boot[510] != 0x55 || boot[511] != 0xAA {
        return Err(damaged("the NTFS boot sector has no 55 AA signature"));
    }
    let sector_size = u64::from(le16(boot, 11)?);
    if !(256..=4096).contains(&sector_size) || !sector_size.is_power_of_two() {
        return Err(damaged(format!("the NTFS sector size {sector_size} is invalid")));
    }
    let sectors_per_cluster = u64::from(boot[13]);
    if sectors_per_cluster == 0 || sectors_per_cluster > 128 || !sectors_per_cluster.is_power_of_two() {
        return Err(damaged(format!(
            "the NTFS sectors per cluster {sectors_per_cluster} is invalid"
        )));
    }
    let cluster_size = sector_size
        .checked_mul(sectors_per_cluster)
        .ok_or_else(|| damaged("the NTFS cluster size overflows"))?;
    let total_sectors = le64(boot, 40)?;
    if total_sectors == 0 {
        return Err(damaged("the NTFS volume has no sectors"));
    }
    let volume_bytes = total_sectors
        .checked_mul(sector_size)
        .ok_or_else(|| damaged("the NTFS volume size overflows"))?;
    let total_clusters = volume_bytes / cluster_size;
    if total_clusters == 0 {
        return Err(damaged("the NTFS volume has no clusters"));
    }
    let mft_lcn = le64(boot, 48)?;
    if mft_lcn == 0 || mft_lcn >= total_clusters {
        return Err(damaged(format!(
            "the MFT cluster {mft_lcn} lies outside the NTFS volume"
        )));
    }
    let record_size = decode_record_size(boot[64] as i8, cluster_size)
        .ok_or_else(|| damaged("the NTFS MFT record size is invalid"))?;
    validate_record_size(record_size, sector_size, 65536, "MFT")?;
    let index_raw = boot[68] as i8;
    let index_record_size = if index_raw == 0 {
        // Some hand-written images leave the index buffer field empty; 4 KiB is the usual block.
        let default = 4096u64;
        if default.is_multiple_of(sector_size) {
            default
        } else {
            cluster_size
        }
    } else {
        decode_record_size(index_raw, cluster_size)
            .ok_or_else(|| damaged("the NTFS index record size is invalid"))?
    };
    validate_record_size(index_record_size, sector_size, 1 << 20, "index")?;

    Ok(Geometry {
        sector_size,
        cluster_size,
        volume_bytes,
        total_clusters,
        mft_lcn,
        record_size,
        index_record_size,
    })
}

/// Applies a multi-sector header's update sequence array to `bytes` in place.
fn apply_fixup(bytes: &mut [u8], sector_size: usize, what: &str) -> Result<()> {
    if sector_size == 0 || bytes.len() < sector_size || !bytes.len().is_multiple_of(sector_size) {
        return Err(damaged(format!("{what} is not a whole number of sectors")));
    }
    let usa_offset = usize::from(le16(bytes, 4)?);
    let usa_count = usize::from(le16(bytes, 6)?);
    let sectors = bytes.len() / sector_size;
    if usa_count != sectors + 1 {
        return Err(damaged(format!("{what} has an invalid update sequence count")));
    }
    let array_len = usa_count
        .checked_mul(2)
        .ok_or_else(|| damaged(format!("{what} update sequence array overflows")))?;
    let array_end = usa_offset
        .checked_add(array_len)
        .ok_or_else(|| damaged(format!("{what} update sequence array overflows")))?;
    if usa_offset < 24 || array_end + 2 > sector_size {
        return Err(damaged(format!("{what} update sequence array lies out of place")));
    }
    let usn = le16(bytes, usa_offset)?;
    for sector in 0..sectors {
        let tail = (sector + 1) * sector_size - 2;
        if le16(bytes, tail)? != usn {
            return Err(damaged(format!(
                "{what} update sequence number does not match sector {sector}"
            )));
        }
        let replacement = le16(bytes, usa_offset + 2 * (sector + 1))?;
        bytes[tail..tail + 2].copy_from_slice(&replacement.to_le_bytes());
    }
    Ok(())
}

/// A contiguous run of logical clusters, stored (`lcn`) or sparse (`None`).
#[derive(Clone, Copy)]
struct Run {
    vcn: u64,
    len: u64,
    lcn: Option<u64>,
}

enum AttrValue {
    Resident(Vec<u8>),
    NonResident {
        start_vcn: u64,
        last_vcn: u64,
        compression_unit: u16,
        data_size: u64,
        initialized_size: u64,
        runs: Vec<Run>,
    },
}

struct Attribute {
    kind: u32,
    name: String,
    flags: u16,
    value: AttrValue,
}

struct Record {
    flags: u16,
    base_record: u64,
    attributes: Vec<Attribute>,
}

fn decode_utf16(bytes: &[u8]) -> String {
    let units = bytes
        .chunks_exact(2)
        .map(|pair| u16::from_le_bytes([pair[0], pair[1]]));
    char::decode_utf16(units)
        .map(|character| character.unwrap_or('\u{FFFD}'))
        .collect()
}

fn decode_signed(bytes: &[u8]) -> i64 {
    let mut value = 0i64;
    for (index, byte) in bytes.iter().enumerate() {
        value |= i64::from(*byte) << (index * 8);
    }
    let bits = bytes.len() * 8;
    if bits < 64 && (value & (1i64 << (bits - 1))) != 0 {
        value |= !0i64 << bits;
    }
    value
}

fn decode_unsigned(bytes: &[u8]) -> u64 {
    let mut value = 0u64;
    for (index, byte) in bytes.iter().enumerate() {
        value |= u64::from(*byte) << (index * 8);
    }
    value
}

fn parse_runlist(
    attr: &[u8],
    run_offset: usize,
    start_vcn: u64,
    last_vcn: u64,
    data_size: u64,
    total_clusters: u64,
) -> Result<Vec<Run>> {
    if run_offset > attr.len() {
        return Err(damaged("a non-resident attribute's runlist offset lies out of place"));
    }
    let mut runs = Vec::new();
    let mut at = run_offset;
    let mut vcn = start_vcn;
    let mut previous_lcn = 0i64;
    loop {
        if at >= attr.len() {
            return Err(damaged("a non-resident attribute's runlist is not terminated"));
        }
        let head = attr[at];
        at += 1;
        if head == 0 {
            break;
        }
        let length_bytes = usize::from(head & 0x0F);
        let offset_bytes = usize::from(head >> 4);
        if length_bytes == 0 || length_bytes > 8 || offset_bytes > 8 {
            return Err(damaged("a runlist carries an invalid field length"));
        }
        let length = decode_unsigned(slice(attr, at, length_bytes)?);
        at += length_bytes;
        if length == 0 {
            return Err(damaged("a runlist carries a zero-length run"));
        }
        let next_vcn = vcn
            .checked_add(length)
            .ok_or_else(|| damaged("a logical cluster range overflows"))?;
        if offset_bytes == 0 {
            runs.push(Run {
                vcn,
                len: length,
                lcn: None,
            });
        } else {
            let delta = decode_signed(slice(attr, at, offset_bytes)?);
            at += offset_bytes;
            let lcn = previous_lcn
                .checked_add(delta)
                .ok_or_else(|| damaged("a physical cluster number overflows"))?;
            if lcn < 0 {
                return Err(damaged("a runlist points at a negative cluster"));
            }
            let lcn = lcn as u64;
            let end = lcn
                .checked_add(length)
                .ok_or_else(|| damaged("a physical cluster range overflows"))?;
            if end > total_clusters {
                return Err(damaged("a runlist points outside the NTFS volume"));
            }
            if lcn > i64::MAX as u64 {
                return Err(damaged("a runlist points past the addressable clusters"));
            }
            runs.push(Run {
                vcn,
                len: length,
                lcn: Some(lcn),
            });
            previous_lcn = lcn as i64;
        }
        vcn = next_vcn;
    }
    if runs.is_empty() {
        if data_size != 0 {
            return Err(damaged("a non-resident attribute has no runs"));
        }
    } else {
        let expected = last_vcn
            .checked_add(1)
            .ok_or_else(|| damaged("an attribute's VCN range overflows"))?;
        if vcn != expected {
            return Err(damaged("a runlist does not cover its attribute's VCN range"));
        }
    }
    Ok(runs)
}

fn parse_attribute(attr: &[u8], geo: &Geometry) -> Result<Attribute> {
    let length = attr.len();
    if length < 16 {
        return Err(damaged("an attribute is shorter than its header"));
    }
    let kind = le32(attr, 0)?;
    let non_resident = attr[8];
    if non_resident > 1 {
        return Err(damaged("an attribute has an invalid resident flag"));
    }
    let name_length = usize::from(attr[9]);
    let name_offset = usize::from(le16(attr, 10)?);
    let flags = le16(attr, 12)?;
    let name = if name_length == 0 {
        String::new()
    } else {
        if name_offset < 16 {
            return Err(damaged("an attribute's name overlaps its header"));
        }
        let name_bytes = name_length
            .checked_mul(2)
            .ok_or_else(|| damaged("an attribute name length overflows"))?;
        decode_utf16(slice(attr, name_offset, name_bytes)?)
    };
    let value = if non_resident == 0 {
        if length < 24 {
            return Err(damaged("a resident attribute is shorter than its header"));
        }
        let value_length = le32(attr, 16)? as usize;
        let value_offset = usize::from(le16(attr, 20)?);
        if value_length > 0 && value_offset < 24 {
            return Err(damaged("a resident attribute's value overlaps its header"));
        }
        AttrValue::Resident(slice(attr, value_offset, value_length)?.to_vec())
    } else {
        if length < 64 {
            return Err(damaged("a non-resident attribute is shorter than its header"));
        }
        let start_vcn = le64(attr, 16)?;
        let last_vcn = le64(attr, 24)?;
        let run_offset = usize::from(le16(attr, 32)?);
        let compression_unit = le16(attr, 34)?;
        let _allocated_size = le64(attr, 40)?;
        let data_size = le64(attr, 48)?;
        let initialized_size = le64(attr, 56)?;
        if run_offset < 64 {
            return Err(damaged("a non-resident attribute's runlist overlaps its header"));
        }
        if initialized_size > data_size {
            return Err(damaged("an attribute initializes more bytes than it holds"));
        }
        if last_vcn < start_vcn {
            return Err(damaged("a non-resident attribute has a reversed VCN range"));
        }
        let runs = parse_runlist(
            attr,
            run_offset,
            start_vcn,
            last_vcn,
            data_size,
            geo.total_clusters,
        )?;
        AttrValue::NonResident {
            start_vcn,
            last_vcn,
            compression_unit,
            data_size,
            initialized_size,
            runs,
        }
    };
    Ok(Attribute {
        kind,
        name,
        flags,
        value,
    })
}

fn parse_record(mut raw: Vec<u8>, geo: &Geometry, number: u64) -> Result<Record> {
    if raw.len() != usize::try_from(geo.record_size).unwrap_or(usize::MAX) {
        return Err(damaged(format!("MFT record {number} has the wrong size")));
    }
    if raw.len() < 4 || &raw[..4] != b"FILE" {
        return Err(damaged(format!("MFT record {number} does not carry the FILE magic")));
    }
    apply_fixup(
        &mut raw,
        usize::try_from(geo.sector_size).unwrap_or(0),
        &format!("MFT record {number}"),
    )?;

    let flags = le16(&raw, 22)?;
    let first_attribute = usize::from(le16(&raw, 20)?);
    let bytes_in_use = le32(&raw, 24)? as usize;
    let base_record = le64(&raw, 32)?;
    if flags & RECORD_IN_USE == 0 {
        return Err(damaged(format!("MFT record {number} is not in use")));
    }
    if bytes_in_use < 48 || bytes_in_use > raw.len() {
        return Err(damaged(format!("MFT record {number} has an invalid used size")));
    }
    if first_attribute < 48 || first_attribute > bytes_in_use {
        return Err(damaged(format!(
            "MFT record {number} has an invalid attribute offset"
        )));
    }

    let mut at = first_attribute;
    let mut attributes = Vec::new();
    loop {
        if at.checked_add(4).is_none_or(|end| end > bytes_in_use) {
            return Err(damaged(format!(
                "MFT record {number} has no attribute end marker"
            )));
        }
        let kind = le32(&raw, at)?;
        if kind == ATTR_END {
            break;
        }
        if at.checked_add(16).is_none_or(|end| end > bytes_in_use) {
            return Err(damaged(format!(
                "MFT record {number} has a truncated attribute header"
            )));
        }
        let length = le32(&raw, at + 4)? as usize;
        if length < 16 || at.checked_add(length).is_none_or(|end| end > bytes_in_use) {
            return Err(damaged(format!(
                "MFT record {number} has an attribute that runs out of the record"
            )));
        }
        attributes.push(parse_attribute(&raw[at..at + length], geo)?);
        at += length;
    }

    Ok(Record {
        flags,
        base_record,
        attributes,
    })
}

/// A non-resident or resident stream gathered from one or more attribute extents.
struct DataStream {
    resident: Option<Vec<u8>>,
    runs: Vec<Run>,
    data_size: u64,
    initialized_size: u64,
    flags: u16,
    compression_unit: u16,
}

fn gather_stream(
    attrs: &[Attribute],
    kind: u32,
    name: &str,
    number: u64,
    geo: &Geometry,
) -> Result<Option<DataStream>> {
    let matching: Vec<&Attribute> = attrs
        .iter()
        .filter(|attr| attr.kind == kind && attr.name == name)
        .collect();
    if matching.is_empty() {
        return Ok(None);
    }

    if matching
        .iter()
        .any(|attr| matches!(attr.value, AttrValue::Resident(_)))
    {
        if matching.len() != 1 {
            return Err(damaged(format!(
                "MFT record {number} has duplicate resident attributes"
            )));
        }
        let attr = matching[0];
        let AttrValue::Resident(value) = &attr.value else {
            return Err(damaged("a resident attribute changed kind"));
        };
        let size = value.len() as u64;
        return Ok(Some(DataStream {
            resident: Some(value.clone()),
            runs: Vec::new(),
            data_size: size,
            initialized_size: size,
            flags: attr.flags,
            compression_unit: 0,
        }));
    }

    let mut extents: Vec<&Attribute> = matching;
    extents.sort_by_key(|attr| match &attr.value {
        AttrValue::NonResident { start_vcn, .. } => *start_vcn,
        AttrValue::Resident(_) => 0,
    });
    let mut runs = Vec::new();
    let mut expected_vcn = 0u64;
    let mut flags = 0u16;
    let mut base: Option<(u64, u64, u16)> = None;
    for attr in extents {
        let AttrValue::NonResident {
            start_vcn,
            last_vcn,
            compression_unit,
            data_size,
            initialized_size,
            runs: extent_runs,
        } = &attr.value
        else {
            return Err(damaged("an attribute changed residency kind"));
        };
        if *start_vcn != expected_vcn {
            return Err(damaged(format!(
                "MFT record {number} has attribute extents that overlap or leave a gap"
            )));
        }
        if base.is_none() {
            base = Some((*data_size, *initialized_size, *compression_unit));
        }
        if *initialized_size > *data_size {
            return Err(damaged("an attribute initializes more bytes than it holds"));
        }
        runs.extend(extent_runs.iter().copied());
        expected_vcn = last_vcn
            .checked_add(1)
            .ok_or_else(|| damaged("an attribute extent's VCN range overflows"))?;
        flags |= attr.flags;
    }
    let (data_size, initialized_size, compression_unit) =
        base.ok_or_else(|| damaged("an attribute has no extents"))?;
    if data_size > 0 {
        let capacity = expected_vcn
            .checked_mul(geo.cluster_size)
            .ok_or_else(|| damaged("an attribute's cluster capacity overflows"))?;
        if data_size > capacity {
            return Err(damaged(format!(
                "MFT record {number} has an attribute smaller than its data size"
            )));
        }
    }

    Ok(Some(DataStream {
        resident: None,
        runs,
        data_size,
        initialized_size,
        flags,
        compression_unit,
    }))
}

/// The values a member needs from `$STANDARD_INFORMATION` and `$FILE_NAME`.
#[derive(Clone, Copy)]
struct Meta {
    modified: Option<i64>,
    attributes: u32,
}

struct FileName {
    modified: u64,
    flags: u32,
    namespace: u8,
    name: String,
}

fn parse_file_name(bytes: &[u8]) -> Result<FileName> {
    if bytes.len() < 66 {
        return Err(damaged("a $FILE_NAME key is shorter than its header"));
    }
    let name_length = usize::from(bytes[64]);
    let name_bytes = name_length
        .checked_mul(2)
        .ok_or_else(|| damaged("a $FILE_NAME key length overflows"))?;
    let raw_name = slice(bytes, 66, name_bytes)?;
    Ok(FileName {
        modified: le64(bytes, 16)?,
        flags: le32(bytes, 56)?,
        namespace: bytes[65],
        name: decode_utf16(raw_name),
    })
}

fn namespace_rank(namespace: u8) -> u8 {
    match namespace {
        3 => 0,
        1 => 1,
        0 => 2,
        2 => 3,
        _ => 4,
    }
}

fn filetime_to_unix_millis(filetime: u64) -> Option<i64> {
    const EPOCH: u64 = 116_444_736_000_000_000;

    if filetime < EPOCH {
        return None;
    }
    i64::try_from((filetime - EPOCH) / 10_000).ok()
}

fn metadata(attrs: &[Attribute], key: Option<&IndexKey>, is_directory: bool) -> Result<Meta> {
    let mut standard_time = None;
    let mut standard_flags = None;
    let mut best_name: Option<(u8, FileName)> = None;
    for attr in attrs {
        match attr.kind {
            ATTR_STANDARD_INFORMATION if attr.name.is_empty() => {
                if let AttrValue::Resident(value) = &attr.value {
                    if value.len() < 36 {
                        return Err(damaged("a $STANDARD_INFORMATION attribute is truncated"));
                    }
                    let modified = le64(value, 8)?;
                    if modified != 0 {
                        standard_time = Some(modified);
                    }
                    standard_flags = Some(le32(value, 32)?);
                }
            }
            ATTR_FILE_NAME if attr.name.is_empty() => {
                if let AttrValue::Resident(value) = &attr.value {
                    let name = parse_file_name(value)?;
                    let replace = best_name
                        .as_ref()
                        .is_none_or(|(namespace, _)| namespace_rank(name.namespace) < namespace_rank(*namespace));
                    if replace {
                        best_name = Some((name.namespace, name));
                    }
                }
            }
            _ => {}
        }
    }
    let name_time = best_name
        .as_ref()
        .map(|(_, name)| name.modified)
        .filter(|time| *time != 0);
    let filetime = standard_time
        .or(name_time)
        .or_else(|| key.map(|key| key.modified).filter(|time| *time != 0));
    let mut flags = standard_flags
        .or_else(|| best_name.as_ref().map(|(_, name)| name.flags))
        .or_else(|| key.map(|key| key.flags))
        .unwrap_or(0);
    if is_directory {
        flags |= FILE_ATTR_DIRECTORY;
    }
    Ok(Meta {
        modified: filetime.and_then(filetime_to_unix_millis),
        attributes: flags,
    })
}

/// One name key from a directory index entry.
struct IndexKey {
    file_ref: u64,
    modified: u64,
    flags: u32,
    namespace: u8,
    name: String,
}

impl IndexKey {
    fn record_number(&self) -> u64 {
        self.file_ref & RECORD_NUMBER_MASK
    }
}

struct IndexNodeEntry {
    key: Option<IndexKey>,
    child_vcn: Option<u64>,
}

struct IndexNode {
    entries: Vec<IndexNodeEntry>,
}

fn parse_index_entry_key(file_ref: u64, bytes: &[u8]) -> Result<IndexKey> {
    let name = parse_file_name(bytes)?;
    Ok(IndexKey {
        file_ref,
        modified: name.modified,
        flags: name.flags,
        namespace: name.namespace,
        name: name.name,
    })
}

fn parse_index_node(bytes: &[u8], node_offset: usize, label: &str) -> Result<IndexNode> {
    let entries_offset = le32(bytes, node_offset)? as usize;
    let index_length = le32(bytes, node_offset + 4)? as usize;
    if entries_offset < 16 {
        return Err(damaged(format!("{label} has an entries offset inside its header")));
    }
    if index_length < entries_offset {
        return Err(damaged(format!("{label} has an index length inside its header")));
    }
    let entries_start = node_offset
        .checked_add(entries_offset)
        .ok_or_else(|| damaged(format!("{label} entry offset overflows")))?;
    let entries_end = node_offset
        .checked_add(index_length)
        .ok_or_else(|| damaged(format!("{label} index length overflows")))?;
    if entries_end > bytes.len() {
        return Err(damaged(format!("{label} index entries run past its buffer")));
    }

    let mut at = entries_start;
    let mut entries = Vec::new();
    let mut saw_last = false;
    while at < entries_end {
        if at.checked_add(16).is_none_or(|end| end > entries_end) {
            return Err(damaged(format!("{label} has a truncated index entry")));
        }
        let file_ref = le64(bytes, at)?;
        let length = usize::from(le16(bytes, at + 8)?);
        let key_length = usize::from(le16(bytes, at + 10)?);
        let flags = le16(bytes, at + 12)?;
        let entry_end = at
            .checked_add(length)
            .ok_or_else(|| damaged(format!("{label} index entry length overflows")))?;
        if length < 16 || entry_end > entries_end {
            return Err(damaged(format!("{label} has an index entry of invalid length")));
        }
        let has_child = flags & INDEX_ENTRY_NODE != 0;
        let is_last = flags & INDEX_ENTRY_END != 0;
        let reserved = if has_child { 8 } else { 0 };
        if has_child && length < 24 {
            return Err(damaged(format!(
                "{label} has a child link in an entry that is too short"
            )));
        }
        if key_length > length - 16 - reserved {
            return Err(damaged(format!(
                "{label} has an index entry whose key overflows it"
            )));
        }
        let child_vcn = if has_child {
            Some(le64(bytes, entry_end - 8)?)
        } else {
            None
        };
        let key = if is_last {
            None
        } else {
            if key_length == 0 {
                return Err(damaged(format!("{label} has an index entry with no key")));
            }
            Some(parse_index_entry_key(
                file_ref,
                slice(bytes, at + 16, key_length)?,
            )?)
        };
        entries.push(IndexNodeEntry { key, child_vcn });
        at = entry_end;
        if is_last {
            saw_last = true;
            break;
        }
    }
    if !saw_last {
        return Err(damaged(format!("{label} has no last index entry")));
    }
    Ok(IndexNode { entries })
}

fn validate_entry_name(name: &str) -> Result<()> {
    if name.is_empty()
        || name == "."
        || name == ".."
        || name.contains('/')
        || name.contains('\\')
        || name.contains('\0')
    {
        return Err(damaged(format!("a directory entry has an invalid name {name:?}")));
    }
    Ok(())
}

fn validate_stream_name(name: &str) -> Result<()> {
    if name.is_empty()
        || name == "."
        || name == ".."
        || name.contains('/')
        || name.contains('\\')
        || name.contains('\0')
    {
        return Err(damaged(format!(
            "a data stream has an invalid name {name:?}"
        )));
    }
    Ok(())
}

fn stream_read(
    stream: &DataStream,
    fs: &mut Fs,
    offset: u64,
    bytes: &mut [u8],
    zero_holes: bool,
) -> Result<()> {
    let end = offset
        .checked_add(bytes.len() as u64)
        .ok_or_else(|| damaged("a stream read offset overflows"))?;
    if end > stream.data_size {
        return Err(damaged("a metadata read runs past the end of its stream"));
    }
    if let Some(value) = &stream.resident {
        let from = usize::try_from(offset)
            .map_err(|_| damaged("a resident stream offset overflows"))?;
        let to = usize::try_from(end).map_err(|_| damaged("a resident stream offset overflows"))?;
        let source = value
            .get(from..to)
            .ok_or_else(|| damaged("a resident stream is shorter than its size"))?;
        bytes.copy_from_slice(source);
        return Ok(());
    }
    let Fs {
        file,
        length,
        geo,
        ..
    } = fs;
    read_runs_range(
        file,
        *length,
        geo.volume_bytes,
        &stream.runs,
        geo.cluster_size,
        offset,
        bytes,
        zero_holes,
    )
}

struct Fs {
    file: File,
    length: u64,
    geo: Geometry,
    mft_runs: Vec<Run>,
    record_count: u64,
}

impl Fs {
    fn read_record_raw(&mut self, number: u64) -> Result<Vec<u8>> {
        if number >= self.record_count {
            return Err(damaged(format!("MFT record {number} lies outside the MFT")));
        }
        let offset = number
            .checked_mul(self.geo.record_size)
            .ok_or_else(|| damaged("an MFT record offset overflows"))?;
        let size = usize::try_from(self.geo.record_size)
            .map_err(|_| damaged("the MFT record size overflows"))?;
        let mut raw = vec![0u8; size];
        let Fs {
            file,
            length,
            geo,
            mft_runs,
            ..
        } = self;
        read_runs_range(
            file,
            *length,
            geo.volume_bytes,
            mft_runs,
            geo.cluster_size,
            offset,
            &mut raw,
            false,
        )?;
        Ok(raw)
    }

    fn read_record(&mut self, number: u64) -> Result<Record> {
        let raw = self.read_record_raw(number)?;
        let geo = self.geo;
        parse_record(raw, &geo, number)
    }

    fn attribute_bytes(&mut self, attr: &Attribute) -> Result<Vec<u8>> {
        match &attr.value {
            AttrValue::Resident(value) => Ok(value.clone()),
            AttrValue::NonResident {
                runs, data_size, ..
            } => {
                if attr.flags & (ATTR_FLAG_COMPRESSED | ATTR_FLAG_ENCRYPTED) != 0 {
                    return Err(Error::Unsupported(
                        "a compressed or encrypted attribute list is not supported".to_string(),
                    ));
                }
                if *data_size > MAX_ATTRIBUTE_LIST_BYTES {
                    return Err(Error::Unsupported("an attribute list is too large".to_string()));
                }
                let size = usize::try_from(*data_size)
                    .map_err(|_| damaged("an attribute list size overflows"))?;
                let mut bytes = vec![0u8; size];
                let Fs {
                    file, length, geo, ..
                } = self;
                read_runs_range(
                    file,
                    *length,
                    geo.volume_bytes,
                    runs,
                    geo.cluster_size,
                    0,
                    &mut bytes,
                    true,
                )?;
                Ok(bytes)
            }
        }
    }

    fn effective_attributes(&mut self, number: u64, record: Record) -> Result<Vec<Attribute>> {
        let Record {
            base_record,
            attributes,
            ..
        } = record;
        if base_record & RECORD_NUMBER_MASK != 0 {
            return Err(damaged(format!("MFT record {number} is an extension record")));
        }
        let mut attrs = Vec::new();
        let mut lists = Vec::new();
        for attr in attributes {
            if attr.kind == ATTR_ATTRIBUTE_LIST {
                lists.push(attr);
            } else {
                attrs.push(attr);
            }
        }
        if lists.is_empty() {
            return Ok(attrs);
        }

        let mut extension_records = Vec::new();
        for list in &lists {
            let bytes = self.attribute_bytes(list)?;
            parse_attribute_list(&bytes, number, &mut extension_records)?;
        }
        let mut seen = HashSet::new();
        for extension_number in extension_records {
            if extension_number == number || !seen.insert(extension_number) {
                continue;
            }
            if seen.len() > EXTENSION_RECORD_LIMIT {
                return Err(damaged("an attribute list names too many extension records"));
            }
            let raw = self.read_record_raw(extension_number)?;
            if raw.len() < 4 || &raw[..4] != b"FILE" {
                return Err(damaged(format!(
                    "extension record {extension_number} does not carry the FILE magic"
                )));
            }
            let geo = self.geo;
            let extension = parse_record(raw, &geo, extension_number)?;
            if extension.base_record & RECORD_NUMBER_MASK != number {
                return Err(damaged(format!(
                    "extension record {extension_number} belongs to another base record"
                )));
            }
            for attr in extension.attributes {
                if attr.kind != ATTR_ATTRIBUTE_LIST {
                    attrs.push(attr);
                }
            }
        }
        Ok(attrs)
    }

    fn volume_is_dirty(&mut self) -> Result<bool> {
        if self.record_count <= 3 {
            return Ok(false);
        }
        let raw = self.read_record_raw(3)?;
        if raw.len() < 4 || &raw[..4] != b"FILE" {
            return Ok(false);
        }
        let geo = self.geo;
        let record = parse_record(raw, &geo, 3)?;
        let attrs = self.effective_attributes(3, record)?;
        for attr in &attrs {
            if attr.kind == ATTR_VOLUME_INFORMATION {
                if let AttrValue::Resident(value) = &attr.value {
                    if value.len() >= 12 && le16(value, 10)? & 0x0001 != 0 {
                        return Ok(true);
                    }
                }
            }
        }
        Ok(false)
    }
}

fn parse_attribute_list(bytes: &[u8], base_number: u64, out: &mut Vec<u64>) -> Result<()> {
    let mut at = 0usize;
    while at < bytes.len() {
        if at.checked_add(26).is_none_or(|end| end > bytes.len()) {
            return Err(damaged("an attribute list has a truncated entry"));
        }
        let length = usize::from(le16(bytes, at + 4)?);
        let name_length = usize::from(bytes[at + 6]);
        let name_offset = usize::from(bytes[at + 7]);
        let reference = le64(bytes, at + 16)?;
        let entry_end = at
            .checked_add(length)
            .ok_or_else(|| damaged("an attribute list entry length overflows"))?;
        if length < 26 || entry_end > bytes.len() {
            return Err(damaged("an attribute list has an entry of invalid length"));
        }
        if name_length > 0 {
            let name_bytes = name_length
                .checked_mul(2)
                .ok_or_else(|| damaged("an attribute list entry name overflows"))?;
            let name_end = name_offset
                .checked_add(name_bytes)
                .ok_or_else(|| damaged("an attribute list entry name overflows"))?;
            if name_offset < 26 || name_end > length {
                return Err(damaged("an attribute list entry has an invalid name"));
            }
        }
        let record_number = reference & RECORD_NUMBER_MASK;
        if record_number != base_number {
            out.push(record_number);
        }
        at = entry_end;
    }
    Ok(())
}

enum Content {
    Empty,
    Resident(Vec<u8>),
    NonResident {
        runs: Vec<Run>,
        initialized_size: u64,
        compression_unit: u16,
        compressed: bool,
    },
    Unsupported(String),
}

struct Member {
    content: Content,
}

impl Member {
    fn empty() -> Self {
        Self {
            content: Content::Empty,
        }
    }
}

struct Walker {
    fs: Fs,
    entries: Vec<Entry>,
    members: Vec<Member>,
    visited_dirs: HashSet<u64>,
}

impl Walker {
    fn new(fs: Fs) -> Self {
        Self {
            fs,
            entries: Vec::new(),
            members: Vec::new(),
            visited_dirs: HashSet::new(),
        }
    }

    fn walk(&mut self) -> Result<()> {
        self.visited_dirs.insert(5);
        self.directory(5, "", 0)
    }

    fn directory(&mut self, number: u64, prefix: &str, depth: usize) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(damaged("the NTFS directory tree nests too deeply"));
        }
        let record = self.fs.read_record(number)?;
        if record.flags & RECORD_DIRECTORY == 0 {
            return Err(damaged(format!("MFT record {number} is not a directory")));
        }
        let attrs = self.fs.effective_attributes(number, record)?;
        let keys = self.directory_entries(number, &attrs)?;

        for key in keys {
            let child_number = key.record_number();
            if child_number == 0 || child_number >= self.fs.record_count {
                return Err(damaged(format!(
                    "directory entry {:?} points outside the MFT",
                    key.name
                )));
            }
            let record = self.fs.read_record(child_number)?;
            let is_directory = record.flags & RECORD_DIRECTORY != 0;
            let attrs = self.fs.effective_attributes(child_number, record)?;
            let meta = metadata(&attrs, Some(&key), is_directory)?;
            let path = if prefix.is_empty() {
                key.name.clone()
            } else {
                format!("{prefix}/{}", key.name)
            };
            if self.entries.len() >= ENTRY_LIMIT {
                return Err(damaged("the NTFS image has too many entries"));
            }
            if is_directory {
                // A directory reachable twice (a hard link or a loop) is listed once.
                if !self.visited_dirs.insert(child_number) {
                    continue;
                }
                self.push_entry(&path, true, 0, meta, false, Member::empty());
                self.push_named_streams(child_number, &attrs, &path, meta)?;
                self.directory(child_number, &path, depth + 1)?;
            } else {
                let (size, content, encrypted) = build_file_content(child_number, &attrs, &self.fs.geo)?;
                self.push_entry(
                    &path,
                    false,
                    size,
                    meta,
                    encrypted,
                    Member { content },
                );
                self.push_named_streams(child_number, &attrs, &path, meta)?;
            }
        }
        Ok(())
    }

    fn push_named_streams(
        &mut self,
        number: u64,
        attrs: &[Attribute],
        path: &str,
        meta: Meta,
    ) -> Result<()> {
        let names: BTreeSet<&str> = attrs
            .iter()
            .filter(|attr| attr.kind == ATTR_DATA && !attr.name.is_empty())
            .map(|attr| attr.name.as_str())
            .collect();
        let geo = self.fs.geo;
        for name in names {
            validate_stream_name(name)?;
            let (size, content, encrypted) =
                build_named_stream_content(number, attrs, name, &geo)?;
            if self.entries.len() >= ENTRY_LIMIT {
                return Err(damaged("the NTFS image has too many entries"));
            }
            self.push_entry(
                &format!("{path}:{name}"),
                false,
                size,
                meta,
                encrypted,
                Member { content },
            );
        }
        Ok(())
    }

    fn directory_entries(&mut self, number: u64, attrs: &[Attribute]) -> Result<Vec<IndexKey>> {
        let root_attr = attrs
            .iter()
            .find(|attr| attr.kind == ATTR_INDEX_ROOT && attr.name.is_empty())
            .ok_or_else(|| damaged(format!("directory record {number} has no $INDEX_ROOT")))?;
        let root_value = match &root_attr.value {
            AttrValue::Resident(value) => value,
            AttrValue::NonResident { .. } => {
                return Err(damaged(format!(
                    "directory record {number} has a non-resident $INDEX_ROOT"
                )))
            }
        };
        if root_value.len() < 32 {
            return Err(damaged(format!(
                "directory record {number} has a truncated $INDEX_ROOT"
            )));
        }
        let index_type = le32(root_value, 0)?;
        if index_type != ATTR_FILE_NAME {
            return Err(Error::Unsupported(format!(
                "directory record {number} has an index of type {index_type:#x}"
            )));
        }
        let geo = self.fs.geo;
        let block_size = u64::from(le32(root_value, 8)?);
        let index_record_size = if block_size == 0 {
            geo.index_record_size
        } else {
            validate_record_size(block_size, geo.sector_size, 1 << 20, "index").map_err(
                |_| damaged(format!(
                    "directory record {number} has an invalid index block size"
                )),
            )?;
            block_size
        };

        let root_node = parse_index_node(root_value, 16, "a directory index root")?;
        let allocation = gather_stream(
            attrs,
            ATTR_INDEX_ALLOCATION,
            "",
            number,
            &self.fs.geo,
        )?;
        if let Some(stream) = &allocation {
            if stream.flags & (ATTR_FLAG_COMPRESSED | ATTR_FLAG_ENCRYPTED) != 0 {
                return Err(Error::Unsupported(format!(
                    "directory record {number} has a compressed or encrypted index"
                )));
            }
        }

        let mut keys = Vec::new();
        let mut visited = HashSet::new();
        let mut blocks = 0u64;
        collect_index_node(
            &mut self.fs,
            allocation.as_ref(),
            &geo,
            index_record_size,
            root_node,
            &mut visited,
            &mut blocks,
            0,
            &mut keys,
            number,
        )?;

        // A file with both a long and an 8.3 name carries a DOS-only entry too; list only the
        // long one, the way Windows shows it.
        let long_records: HashSet<u64> = keys
            .iter()
            .filter(|key| key.namespace != NAMESPACE_DOS)
            .map(IndexKey::record_number)
            .collect();
        keys.retain(|key| {
            !(key.namespace == NAMESPACE_DOS && long_records.contains(&key.record_number()))
        });
        for key in &keys {
            validate_entry_name(&key.name)?;
        }
        Ok(keys)
    }

    fn push_entry(
        &mut self,
        name: &str,
        is_directory: bool,
        size: u64,
        meta: Meta,
        encrypted: bool,
        member: Member,
    ) {
        let index = self.entries.len();
        self.entries.push(Entry {
            index,
            name: name.to_string(),
            is_directory,
            size,
            compressed: size,
            crc32: 0,
            method: Method::Store,
            encrypted,
            modified: meta.modified,
            attributes: meta.attributes,
        });
        self.members.push(member);
    }
}

#[allow(clippy::too_many_arguments)]
fn collect_index_node(
    fs: &mut Fs,
    allocation: Option<&DataStream>,
    geo: &Geometry,
    index_record_size: u64,
    node: IndexNode,
    visited: &mut HashSet<u64>,
    blocks: &mut u64,
    depth: usize,
    out: &mut Vec<IndexKey>,
    directory: u64,
) -> Result<()> {
    if depth > INDEX_DEPTH_LIMIT {
        return Err(damaged(format!(
            "directory record {directory} has an index tree that nests too deeply"
        )));
    }
    for entry in node.entries {
        if let Some(vcn) = entry.child_vcn {
            let stream = allocation.ok_or_else(|| {
                damaged(format!(
                    "directory record {directory} has index children but no $INDEX_ALLOCATION"
                ))
            })?;
            if !visited.insert(vcn) {
                return Err(damaged(format!(
                    "directory record {directory} has an index tree that loops"
                )));
            }
            *blocks = blocks
                .checked_add(1)
                .ok_or_else(|| damaged("a directory index block count overflows"))?;
            if *blocks > INDEX_BLOCK_LIMIT {
                return Err(damaged(format!(
                    "directory record {directory} has too many index blocks"
                )));
            }
            let offset = vcn
                .checked_mul(geo.cluster_size)
                .ok_or_else(|| damaged("a directory index block offset overflows"))?;
            let end = offset
                .checked_add(index_record_size)
                .ok_or_else(|| damaged("a directory index block offset overflows"))?;
            if end > stream.data_size {
                return Err(damaged(format!(
                    "directory record {directory} has an index block outside $INDEX_ALLOCATION"
                )));
            }
            let size = usize::try_from(index_record_size)
                .map_err(|_| damaged("the index record size overflows"))?;
            let mut block = vec![0u8; size];
            stream_read(stream, fs, offset, &mut block, false)?;
            if &block[..4] != b"INDX" {
                return Err(damaged(format!(
                    "directory record {directory} has an index block without the INDX magic"
                )));
            }
            apply_fixup(
                &mut block,
                usize::try_from(geo.sector_size).unwrap_or(0),
                "a directory index block",
            )?;
            let child = parse_index_node(&block, 24, "a directory index block")?;
            collect_index_node(
                fs,
                Some(stream),
                geo,
                index_record_size,
                child,
                visited,
                blocks,
                depth + 1,
                out,
                directory,
            )?;
        }
        if let Some(key) = entry.key {
            out.push(key);
        }
    }
    Ok(())
}

fn is_encrypted(attrs: &[Attribute], stream: &DataStream) -> bool {
    if stream.flags & ATTR_FLAG_ENCRYPTED != 0 {
        return true;
    }
    attrs.iter().any(|attr| {
        attr.kind == ATTR_STANDARD_INFORMATION
            && attr.name.is_empty()
            && matches!(
                &attr.value,
                AttrValue::Resident(value)
                    if value.len() >= 36
                        && le32(value, 32).is_ok_and(|flags| flags & FILE_ATTR_ENCRYPTED != 0)
            )
    })
}

fn build_file_content(
    number: u64,
    attrs: &[Attribute],
    geo: &Geometry,
) -> Result<(u64, Content, bool)> {
    let Some(stream) = gather_stream(attrs, ATTR_DATA, "", number, geo)? else {
        let has_other = attrs.iter().any(|attr| {
            attr.kind == ATTR_REPARSE_POINT
                || (attr.kind == ATTR_DATA && !attr.name.is_empty())
        });
        if has_other {
            return Ok((0, Content::Empty, false));
        }
        return Err(damaged(format!(
            "file record {number} has no unnamed $DATA attribute"
        )));
    };
    build_stream_content(attrs, stream, geo)
}

fn build_named_stream_content(
    number: u64,
    attrs: &[Attribute],
    name: &str,
    geo: &Geometry,
) -> Result<(u64, Content, bool)> {
    let stream = gather_stream(attrs, ATTR_DATA, name, number, geo)?.ok_or_else(|| {
        damaged(format!(
            "file record {number} has no named $DATA stream {name:?}"
        ))
    })?;
    build_stream_content(attrs, stream, geo)
}

fn build_stream_content(
    attrs: &[Attribute],
    stream: DataStream,
    geo: &Geometry,
) -> Result<(u64, Content, bool)> {
    let size = stream.data_size;
    if is_encrypted(attrs, &stream) {
        return Ok((
            size,
            Content::Unsupported("encrypted NTFS files are not supported".to_string()),
            true,
        ));
    }
    if stream.resident.is_some() {
        if stream.flags & ATTR_FLAG_COMPRESSED != 0 {
            return Ok((
                size,
                Content::Unsupported("compressed resident NTFS data is not supported".to_string()),
                false,
            ));
        }
        let value = stream.resident.unwrap_or_default();
        return Ok((size, Content::Resident(value), false));
    }
    let compressed = stream.flags & ATTR_FLAG_COMPRESSED != 0;
    if compressed {
        if stream.compression_unit == 0 || stream.compression_unit > 30 {
            return Ok((
                size,
                Content::Unsupported("compressed NTFS file has an invalid compression unit".to_string()),
                false,
            ));
        }
        let unit_clusters = 1u64 << stream.compression_unit;
        let unit_bytes = geo.cluster_size.checked_mul(unit_clusters);
        if unit_bytes.is_none_or(|bytes| bytes > MAX_COMPRESSION_UNIT_BYTES) {
            return Ok((
                size,
                Content::Unsupported("the NTFS compression unit is too large".to_string()),
                false,
            ));
        }
    }
    Ok((
        size,
        Content::NonResident {
            runs: stream.runs,
            initialized_size: stream.initialized_size,
            compression_unit: stream.compression_unit,
            compressed,
        },
        false,
    ))
}

/// The last compressed NTFS unit decoded for a member, reused by repeated range reads.
struct CompressedUnitCache {
    member: usize,
    unit_start: u64,
    written: usize,
    data: Vec<u8>,
}

/// An opened NTFS image: its index and the file its clusters live in.
struct Ntfs {
    fs: Fs,
    entries: Vec<Entry>,
    members: Vec<Member>,
    unit_cache: Option<CompressedUnitCache>,
}

impl Archive for Ntfs {
    fn format(&self) -> Format {
        Format::Ntfs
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

impl Ntfs {
    fn copy(&mut self, index: usize, start: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let Ntfs {
            fs,
            entries,
            members,
            unit_cache,
        } = self;
        let entry = entries
            .get(index)
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        let size = entry.size;
        if start >= size {
            return Ok(());
        }
        let end = start.saturating_add(limit).min(size);
        let member = members
            .get_mut(index)
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        match &member.content {
            Content::Empty => Ok(()),
            Content::Resident(bytes) => {
                let from = usize::try_from(start)
                    .map_err(|_| damaged("a resident member offset overflows"))?;
                let to = usize::try_from(end)
                    .map_err(|_| damaged("a resident member offset overflows"))?;
                let source = bytes.get(from..to).ok_or_else(|| {
                    damaged("a resident member is shorter than its size")
                })?;
                out.write_all(source)?;
                Ok(())
            }
            Content::Unsupported(reason) => Err(Error::Unsupported(reason.clone())),
            Content::NonResident {
                runs,
                initialized_size,
                compression_unit,
                compressed,
            } => {
                let Fs {
                    file,
                    length,
                    geo,
                    ..
                } = fs;
                if *compressed {
                    copy_compressed(
                        file,
                        *length,
                        *geo,
                        runs,
                        geo.cluster_size,
                        *compression_unit,
                        *initialized_size,
                        index,
                        start,
                        end,
                        unit_cache,
                        out,
                    )
                } else {
                    copy_plain(
                        file,
                        *length,
                        geo.volume_bytes,
                        runs,
                        geo.cluster_size,
                        *initialized_size,
                        start,
                        end,
                        out,
                    )
                }
            }
        }
    }
}

#[allow(clippy::too_many_arguments)]
fn copy_plain(
    file: &mut File,
    image_length: u64,
    volume_bytes: u64,
    runs: &[Run],
    cluster_size: u64,
    initialized_size: u64,
    start: u64,
    end: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let copy_end = end.min(initialized_size);
    if copy_end > start {
        copy_runs_into(
            file,
            image_length,
            volume_bytes,
            runs,
            cluster_size,
            start,
            copy_end,
            out,
        )?;
    }
    let zero_start = start.max(copy_end);
    if zero_start < end {
        write_zeros(out, end - zero_start)?;
    }
    Ok(())
}

#[allow(clippy::too_many_arguments)]
fn copy_runs_into(
    file: &mut File,
    image_length: u64,
    volume_bytes: u64,
    runs: &[Run],
    cluster_size: u64,
    start: u64,
    end: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let mut position = start;
    let mut buffer = vec![0u8; COPY_CHUNK];
    while position < end {
        let take = (end - position).min(buffer.len() as u64) as usize;
        read_runs_range(
            file,
            image_length,
            volume_bytes,
            runs,
            cluster_size,
            position,
            &mut buffer[..take],
            true,
        )?;
        out.write_all(&buffer[..take])?;
        position = position
            .checked_add(take as u64)
            .ok_or_else(|| damaged("a member offset overflows"))?;
    }
    Ok(())
}

/// Returns the allocated cluster count and starting LCN of one compression unit. The allocated
/// clusters must form a contiguous prefix of the unit; a missing tail is the unit's sparse part.
fn compression_unit_layout(
    runs: &[Run],
    unit_vcn: u64,
    unit_clusters: u64,
) -> Result<(u64, Option<u64>)> {
    let unit_end = unit_vcn
        .checked_add(unit_clusters)
        .ok_or_else(|| damaged("a compression unit's cluster range overflows"))?;
    let mut allocated = 0u64;
    let mut base_lcn = None;
    let mut next_lcn = None;
    let mut sparse_seen = false;
    let mut index = runs.partition_point(|run| run.vcn.saturating_add(run.len) <= unit_vcn);
    while let Some(run) = runs.get(index) {
        if run.vcn >= unit_end {
            break;
        }
        let run_end_vcn = run
            .vcn
            .checked_add(run.len)
            .ok_or_else(|| damaged("a run's VCN range overflows"))?;
        let start = run.vcn.max(unit_vcn);
        let end = run_end_vcn.min(unit_end);
        if end > start {
            let len = end - start;
            let relative = start - unit_vcn;
            match run.lcn {
                Some(lcn) => {
                    if sparse_seen {
                        return Err(damaged(
                            "a compressed unit allocates clusters after a sparse run",
                        ));
                    }
                    if relative != allocated {
                        return Err(damaged(
                            "a compressed unit does not allocate clusters from its start",
                        ));
                    }
                    let physical = lcn
                        .checked_add(start - run.vcn)
                        .ok_or_else(|| damaged("a compression unit's LCN overflows"))?;
                    if let Some(expected) = next_lcn {
                        if physical != expected {
                            return Err(damaged(
                                "a compressed unit's clusters are not physically contiguous",
                            ));
                        }
                    } else {
                        base_lcn = Some(physical);
                    }
                    next_lcn = Some(
                        physical
                            .checked_add(len)
                            .ok_or_else(|| damaged("a compression unit's LCN overflows"))?,
                    );
                    allocated = allocated
                        .checked_add(len)
                        .ok_or_else(|| damaged("a compression unit's allocation overflows"))?;
                    if allocated > unit_clusters {
                        return Err(damaged(
                            "a compressed unit allocates more clusters than its unit",
                        ));
                    }
                }
                None => sparse_seen = true,
            }
        }
        index += 1;
    }
    Ok((allocated, base_lcn))
}

#[allow(clippy::too_many_arguments)]
fn copy_compressed(
    file: &mut File,
    image_length: u64,
    geo: Geometry,
    runs: &[Run],
    cluster_size: u64,
    compression_unit: u16,
    initialized_size: u64,
    member_index: usize,
    start: u64,
    end: u64,
    cache: &mut Option<CompressedUnitCache>,
    out: &mut dyn Write,
) -> Result<()> {
    let unit_clusters = 1u64
        .checked_shl(u32::from(compression_unit))
        .ok_or_else(|| damaged("a compression unit size overflows"))?;
    let unit_bytes = unit_clusters
        .checked_mul(cluster_size)
        .ok_or_else(|| damaged("a compression unit's byte size overflows"))?;
    if unit_bytes == 0 || unit_bytes > MAX_COMPRESSION_UNIT_BYTES {
        return Err(Error::Unsupported(
            "the NTFS compression unit is too large".to_string(),
        ));
    }
    let unit_bytes_usize =
        usize::try_from(unit_bytes).map_err(|_| damaged("a compression unit is too large"))?;

    let mut position = start;
    let mut unit_index = start / unit_bytes;
    let mut input = Vec::new();
    while position < end {
        let unit_start = unit_index
            .checked_mul(unit_bytes)
            .ok_or_else(|| damaged("a compression unit offset overflows"))?;
        let unit_end = unit_start
            .checked_add(unit_bytes)
            .ok_or_else(|| damaged("a compression unit offset overflows"))?;
        let intersection_start = position.max(unit_start);
        let intersection_end = end.min(unit_end);
        if intersection_start >= intersection_end {
            position = intersection_end;
            unit_index = unit_index
                .checked_add(1)
                .ok_or_else(|| damaged("a compression unit index overflows"))?;
            continue;
        }
        let len = intersection_end - intersection_start;
        if unit_start >= initialized_size {
            write_zeros(out, len)?;
        } else {
            let copy_end = intersection_end.min(initialized_size);
            let copy_len = copy_end.saturating_sub(intersection_start);
            if copy_len > 0 {
                let unit_vcn = unit_start / cluster_size;
                let (allocated, base_lcn) =
                    compression_unit_layout(runs, unit_vcn, unit_clusters)?;
                match (allocated, base_lcn) {
                    (0, _) => write_zeros(out, copy_len)?,
                    (count, Some(lcn)) if count == unit_clusters => {
                        let offset = lcn
                            .checked_mul(cluster_size)
                            .and_then(|base| {
                                base.checked_add(intersection_start - unit_start)
                            })
                            .ok_or_else(|| damaged("a compressed unit offset overflows"))?;
                        copy_physical(
                            file,
                            image_length,
                            geo.volume_bytes,
                            offset,
                            copy_len,
                            out,
                        )?;
                    }
                    (count, Some(lcn)) if count > 0 => {
                        let compressed_len = count
                            .checked_mul(cluster_size)
                            .ok_or_else(|| damaged("a compressed unit length overflows"))?;
                        let compressed_len = usize::try_from(compressed_len)
                            .map_err(|_| damaged("a compressed unit length overflows"))?;
                        let physical = lcn
                            .checked_mul(cluster_size)
                            .ok_or_else(|| damaged("a compressed unit offset overflows"))?;
                        let required = initialized_size.saturating_sub(unit_start).min(unit_bytes);
                        let from = usize::try_from(intersection_start - unit_start)
                            .map_err(|_| damaged("a compression unit offset overflows"))?;
                        let to = from
                            .checked_add(usize::try_from(copy_len).map_err(|_| {
                                damaged("a compression unit slice overflows")
                            })?)
                            .ok_or_else(|| damaged("a compression unit slice overflows"))?;
                        let hit = cache.as_ref().filter(|cached| {
                            cached.member == member_index
                                && cached.unit_start == unit_start
                                && cached.written as u64 >= required
                        });
                        if let Some(cached) = hit {
                            let source = cached.data.get(from..to).ok_or_else(|| {
                                damaged("compressed NTFS data is shorter than its size")
                            })?;
                            out.write_all(source)?;
                        } else {
                            if input.len() != compressed_len {
                                input.resize(compressed_len, 0);
                            }
                            read_physical(
                                file,
                                image_length,
                                geo.volume_bytes,
                                physical,
                                &mut input,
                            )?;
                            let mut decoded = cache.take().map_or_else(Vec::new, |cached| {
                                cached.data
                            });
                            decoded.clear();
                            decoded.resize(unit_bytes_usize, 0);
                            let (written, _) = decompress_storage_unit(&input, &mut decoded)
                                .map_err(|error| {
                                    damaged(format!(
                                        "compressed NTFS data is invalid: {error:?}"
                                    ))
                                })?;
                            if (written as u64) < required {
                                return Err(damaged(
                                    "compressed NTFS data is shorter than its size",
                                ));
                            }
                            let source = decoded.get(from..to).ok_or_else(|| {
                                damaged("compressed NTFS data is shorter than its size")
                            })?;
                            out.write_all(source)?;
                            *cache = Some(CompressedUnitCache {
                                member: member_index,
                                unit_start,
                                written,
                                data: decoded,
                            });
                        }
                    }
                    _ => write_zeros(out, copy_len)?,
                }
            }
            if copy_len < len {
                write_zeros(out, len - copy_len)?;
            }
        }
        position = intersection_end;
        unit_index = unit_index
            .checked_add(1)
            .ok_or_else(|| damaged("a compression unit index overflows"))?;
    }
    Ok(())
}

/// Reads exactly `bytes.len()` bytes at `offset`, calling an image that ends early damaged.
fn read_exact_at(file: &mut File, image_length: u64, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    let end = offset
        .checked_add(bytes.len() as u64)
        .ok_or_else(|| damaged("an offset runs past the address space"))?;
    if end > image_length {
        return Err(damaged("the image ends before the data it describes"));
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            damaged("the image ends before the data it describes")
        }
        _ => Error::Io(error),
    })
}

fn read_physical(
    file: &mut File,
    image_length: u64,
    volume_bytes: u64,
    offset: u64,
    bytes: &mut [u8],
) -> Result<()> {
    let end = offset
        .checked_add(bytes.len() as u64)
        .ok_or_else(|| damaged("a physical read offset overflows"))?;
    if end > volume_bytes {
        return Err(damaged("a physical read runs past the volume"));
    }
    read_exact_at(file, image_length, offset, bytes)
}

#[allow(clippy::too_many_arguments)]
fn copy_physical(
    file: &mut File,
    image_length: u64,
    volume_bytes: u64,
    mut offset: u64,
    mut amount: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let mut buffer = vec![0u8; COPY_CHUNK];
    while amount > 0 {
        let take = amount.min(buffer.len() as u64) as usize;
        read_physical(
            file,
            image_length,
            volume_bytes,
            offset,
            &mut buffer[..take],
        )?;
        out.write_all(&buffer[..take])?;
        offset = offset
            .checked_add(take as u64)
            .ok_or_else(|| damaged("a physical read offset overflows"))?;
        amount -= take as u64;
    }
    Ok(())
}

#[allow(clippy::too_many_arguments)]
fn read_runs_range(
    file: &mut File,
    image_length: u64,
    volume_bytes: u64,
    runs: &[Run],
    cluster_size: u64,
    offset: u64,
    bytes: &mut [u8],
    zero_holes: bool,
) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    let end = offset
        .checked_add(bytes.len() as u64)
        .ok_or_else(|| damaged("a stream read offset overflows"))?;
    let mut position = offset;
    let mut done = 0usize;
    while done < bytes.len() {
        let cluster = position / cluster_size;
        let within = position % cluster_size;
        let index = runs.partition_point(|run| run.vcn.saturating_add(run.len) <= cluster);
        let run = runs.get(index);
        if let Some(run) = run {
            if cluster >= run.vcn && cluster < run.vcn.saturating_add(run.len) {
                let run_end_vcn = run
                    .vcn
                    .checked_add(run.len)
                    .ok_or_else(|| damaged("a run's VCN range overflows"))?;
                let run_end_byte = run_end_vcn
                    .checked_mul(cluster_size)
                    .ok_or_else(|| damaged("a run's byte offset overflows"))?;
                let available = run_end_byte
                    .checked_sub(position)
                    .ok_or_else(|| damaged("a run's byte offset overflows"))?;
                let take = available
                    .min((bytes.len() - done) as u64)
                    .min(end - position) as usize;
                if let Some(lcn) = run.lcn {
                    let physical_cluster = lcn
                        .checked_add(cluster - run.vcn)
                        .ok_or_else(|| damaged("a physical cluster number overflows"))?;
                    let physical = physical_cluster
                        .checked_mul(cluster_size)
                        .and_then(|base| base.checked_add(within))
                        .ok_or_else(|| damaged("a physical byte offset overflows"))?;
                    read_physical(
                        file,
                        image_length,
                        volume_bytes,
                        physical,
                        &mut bytes[done..done + take],
                    )?;
                } else {
                    if !zero_holes {
                        return Err(damaged("a sparse run has no data"));
                    }
                    bytes[done..done + take].fill(0);
                }
                done += take;
                position = position
                    .checked_add(take as u64)
                    .ok_or_else(|| damaged("a stream read offset overflows"))?;
                continue;
            }
        }
        if !zero_holes {
            return Err(damaged("a stream is not fully allocated"));
        }
        let next_start = runs.get(index).map(|run| run.vcn);
        let gap_end = next_start
            .and_then(|vcn| vcn.checked_mul(cluster_size))
            .unwrap_or(end);
        let take = if gap_end > position {
            (gap_end - position).min((bytes.len() - done) as u64).min(end - position) as usize
        } else {
            bytes.len() - done
        };
        let take = take.max(1).min(bytes.len() - done);
        bytes[done..done + take].fill(0);
        done += take;
        position = position
            .checked_add(take as u64)
            .ok_or_else(|| damaged("a stream read offset overflows"))?;
    }
    Ok(())
}

/// Writes `len` zero bytes without allocating them all.
fn write_zeros(out: &mut dyn Write, mut len: u64) -> Result<()> {
    const ZEROS: [u8; 4096] = [0u8; 4096];
    while len > 0 {
        let take = len.min(ZEROS.len() as u64) as usize;
        out.write_all(&ZEROS[..take])?;
        len -= take as u64;
    }
    Ok(())
}

/// Opens an NTFS image: parse the boot sector and MFT, walk the tree, keep the file for extracting.
pub fn probe_encryption(path: &Path, options: OpenOptions) -> Result<bool> {
    let archive = open(path, options)?;
    Ok(archive.entries().iter().any(|entry| entry.encrypted))
}

pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let mut boot = [0u8; 512];
    read_exact_at(&mut file, length, 0, &mut boot)?;
    let geo = boot_geometry(&boot)?;
    if geo.volume_bytes > length {
        return Err(damaged("the image is shorter than the NTFS volume it describes"));
    }

    let mft_offset = geo
        .mft_lcn
        .checked_mul(geo.cluster_size)
        .ok_or_else(|| damaged("the MFT offset overflows"))?;
    let record_size = usize::try_from(geo.record_size)
        .map_err(|_| damaged("the MFT record size overflows"))?;
    let mut raw_zero = vec![0u8; record_size];
    read_exact_at(&mut file, length, mft_offset, &mut raw_zero)?;
    let record_zero = parse_record(raw_zero, &geo, 0)?;
    let stream = gather_stream(&record_zero.attributes, ATTR_DATA, "", 0, &geo)?
        .ok_or_else(|| damaged("the MFT record has no $DATA attribute"))?;
    if stream.resident.is_some() {
        return Err(damaged("the MFT is resident"));
    }
    if stream.flags & (ATTR_FLAG_COMPRESSED | ATTR_FLAG_ENCRYPTED) != 0 {
        return Err(Error::Unsupported(
            "a compressed or encrypted MFT is not supported".to_string(),
        ));
    }
    if stream.data_size == 0 || !stream.data_size.is_multiple_of(geo.record_size) {
        return Err(damaged("the MFT size is invalid"));
    }
    if stream.runs.iter().any(|run| run.lcn.is_none()) {
        return Err(damaged("the MFT has sparse runs"));
    }
    let record_count = stream.data_size / geo.record_size;
    if record_count <= 5 {
        return Err(damaged("the MFT has no root directory record"));
    }

    let mut fs = Fs {
        file,
        length,
        geo,
        mft_runs: stream.runs,
        record_count,
    };
    if fs.volume_is_dirty()? {
        return Err(Error::Unsupported(
            "a dirty NTFS volume needs log replay".to_string(),
        ));
    }
    let mut walker = Walker::new(fs);
    walker.walk()?;
    let Walker {
        fs,
        entries,
        members,
        ..
    } = walker;
    let _ = options;
    Ok(Box::new(Ntfs {
        fs,
        entries,
        members,
        unit_cache: None,
    }))
}
