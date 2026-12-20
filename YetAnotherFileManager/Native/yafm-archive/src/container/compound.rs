//! Microsoft Compound File Binary (MSI/OLE) containers.
//!
//! A compound document is a small filesystem in one file: a header names the FAT and the
//! directory, the FAT strings together ordinary sectors, and a second FAT (the mini FAT) packs
//! streams smaller than 4 KiB into one shared mini stream held by the root entry. Directories are
//! red-black trees of sibling entries, one tree per storage, so a member's path is the chain of
//! storage names above it.
//!
//! The reader parses the header, collects the FAT (through the header's DIFAT and any DIFAT
//! sectors), reads the mini FAT and directory, then walks every storage tree. Every chain it will
//! later follow is validated once while opening: out-of-range sectors, loops and streams shorter
//! than the size recorded in their directory entry are all reported as damaged before any member
//! is extracted. Extraction itself walks the FAT or mini FAT as needed, so a ranged read never
//! loads the whole file.

use std::collections::HashSet;
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The eight magic bytes at the start of every compound document.
const SIGNATURE: [u8; 8] = [0xD0, 0xCF, 0x11, 0xE0, 0xA1, 0xB1, 0x1A, 0xE1];
/// The header is always 512 bytes, even when sectors are 4096 bytes and the header sector is padded.
const HEADER_LEN: usize = 512;
/// The header carries this many DIFAT entries before it starts a DIFAT sector chain.
const DIFAT_ENTRIES: usize = 109;
/// Special sector values in the FAT and mini FAT.
const MAXREGSECT: u32 = 0xFFFF_FFFA;
const ENDOFCHAIN: u32 = 0xFFFF_FFFE;
const FREESECT: u32 = 0xFFFF_FFFF;
/// The "no such directory entry" marker in a sibling or child pointer.
const NOSTREAM: u32 = 0xFFFF_FFFF;
/// Mini streams are packed in 64-byte mini sectors below this size.
const MINI_SHIFT: u16 = 6;
const MINI_SECTOR: usize = 64;
const MINI_CUTOFF: u32 = 4096;
/// FILETIME ticks (100 ns) between 1601-01-01 and 1970-01-01.
const FILETIME_EPOCH: i128 = 116_444_736_000_000_000;

/// The format whose signature sits at the start of `head`, if any.
///
/// The eight-byte signature is unique to compound documents, so a short or truncated file still
/// gets routed to [`open`], where the header is validated and truncation is reported as damaged.
pub fn signature(head: &[u8]) -> Option<Format> {
    head.starts_with(&SIGNATURE).then_some(Format::Compound)
}

/// Opens a compound document and indexes its storages and streams.
///
/// Password-protected Office documents are ordinary compound files whose root storage holds the
/// `EncryptionInfo` and `EncryptedPackage` streams. The index is built from directory metadata only,
/// so stream data is never loaded, and the normal listing still shows the streams unchanged.
pub fn probe_encryption(path: &Path, options: OpenOptions) -> Result<bool> {
    let archive = open(path, options)?;
    Ok(archive.entries().iter().any(|entry| {
        entry.encrypted || is_office_encryption_stream(&entry.name)
    }))
}

fn is_office_encryption_stream(path: &str) -> bool {
    let leaf = path.rsplit('/').next().unwrap_or(path);
    leaf.eq_ignore_ascii_case("EncryptionInfo") || leaf.eq_ignore_ascii_case("EncryptedPackage")
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();

    let mut head = [0u8; HEADER_LEN];
    read_at(&mut file, 0, &mut head)?;
    let header = Header::parse(&head)?;
    let data_sectors = length.saturating_sub(header.sector_size as u64) / header.sector_size as u64;

    let fat = read_fat(&mut file, &header, data_sectors)?;
    let mini_fat = read_minifat(&mut file, &header, &fat, data_sectors)?;
    let directories = read_directory(&mut file, &header, &fat, data_sectors)?;

    let root = &directories[0];
    let (mini_stream_sectors, mini_sector_count) = read_mini_stream(&fat, root, &header, data_sectors)?;
    let (entries, members) = index(
        &directories,
        &header,
        &fat,
        &mini_fat,
        mini_sector_count,
        data_sectors,
    )?;

    Ok(Box::new(Compound {
        file,
        entries,
        members,
        sector_size: header.sector_size,
        data_sectors,
        fat,
        mini_fat,
        mini_stream_sectors,
        mini_sector_count,
    }))
}

/// Parsed fixed fields of the compound document header.
struct Header {
    major: u16,
    sector_size: usize,
    num_fat_sectors: u32,
    first_directory_sector: u32,
    first_minifat_sector: u32,
    num_minifat_sectors: u32,
    first_difat_sector: u32,
    num_difat_sectors: u32,
    difat: [u32; DIFAT_ENTRIES],
}

impl Header {
    fn parse(bytes: &[u8]) -> Result<Self> {
        if bytes.len() < HEADER_LEN {
            return Err(damaged("the compound document is shorter than its header"));
        }
        if bytes[..8] != SIGNATURE {
            return Err(damaged("this is not a compound document: its signature is wrong"));
        }
        let major = le16(bytes, 26);
        let byte_order = le16(bytes, 28);
        let sector_shift = le16(bytes, 30);
        let mini_shift = le16(bytes, 32);
        if byte_order != 0xFFFE {
            return Err(damaged(format!(
                "the compound document has byte order {byte_order:#06x}, not little-endian"
            )));
        }
        let sector_size = match (major, sector_shift) {
            (3, 9) => 512usize,
            (4, 12) => 4096,
            (3 | 4, shift) => {
                return Err(damaged(format!(
                    "a version {major} compound document uses sector shift {shift}, which does not match its version"
                )))
            }
            (_, _) => {
                return Err(Error::Unsupported(format!(
                    "compound document version {major} is not supported"
                )))
            }
        };
        if mini_shift != MINI_SHIFT {
            return Err(Error::Unsupported(format!(
                "compound documents with mini sector shift {mini_shift} are not supported"
            )));
        }
        let cutoff = u64::from(le32(bytes, 56));
        if cutoff != u64::from(MINI_CUTOFF) {
            return Err(Error::Unsupported(format!(
                "compound documents with a mini stream cutoff of {cutoff} bytes are not supported"
            )));
        }

        let mut difat = [0u32; DIFAT_ENTRIES];
        for (slot, entry) in difat.iter_mut().enumerate() {
            *entry = le32(bytes, 76 + slot * 4);
        }
        Ok(Self {
            major,
            sector_size,
            num_fat_sectors: le32(bytes, 44),
            first_directory_sector: le32(bytes, 48),
            first_minifat_sector: le32(bytes, 60),
            num_minifat_sectors: le32(bytes, 64),
            first_difat_sector: le32(bytes, 68),
            num_difat_sectors: le32(bytes, 72),
            difat,
        })
    }
}

/// Where a member lives: its directory fields, copied out so extraction can seek without borrowing
/// the directory tree.
#[derive(Clone, Copy)]
struct Member {
    start_sector: u32,
    size: u64,
    mini: bool,
    is_directory: bool,
}

/// The opened document: the index, and the metadata extraction follows.
struct Compound {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
    sector_size: usize,
    data_sectors: u64,
    fat: Vec<u32>,
    mini_fat: Vec<u32>,
    mini_stream_sectors: Vec<u32>,
    mini_sector_count: u64,
}

impl Archive for Compound {
    fn format(&self) -> Format {
        Format::Compound
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = self.member(index)?;
        if member.is_directory || member.size == 0 {
            return Ok(());
        }
        if member.mini {
            self.read_mini_range(member.start_sector, 0, member.size, out)
        } else {
            self.read_normal_range(member.start_sector, 0, member.size, out)
        }
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = self.member(index)?;
        if member.is_directory || member.size == 0 || offset >= member.size || len == 0 {
            return Ok(());
        }
        let want = u64::try_from(len).unwrap_or(u64::MAX).min(member.size - offset);
        if member.mini {
            self.read_mini_range(member.start_sector, offset, want, out)
        } else {
            self.read_normal_range(member.start_sector, offset, want, out)
        }
    }
}

impl Compound {
    fn member(&self, index: usize) -> Result<Member> {
        self.members
            .get(index)
            .copied()
            .ok_or_else(|| damaged(format!("there is no member {index}")))
    }

    fn read_normal_range(
        &mut self,
        start: u32,
        offset: u64,
        want: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        if want == 0 {
            return Ok(());
        }
        let sector_size = self.sector_size;
        let sector_size_u64 = sector_size as u64;
        let fat_len = self.fat.len() as u64;
        let mut sector = start;
        let mut skip = offset / sector_size_u64;
        let mut traversed = 0u64;
        if skip > fat_len {
            return Err(damaged("a FAT chain loops"));
        }
        while skip > 0 {
            let next = self
                .fat
                .get(sector as usize)
                .copied()
                .ok_or_else(|| damaged("a stream points outside the FAT"))?;
            if next >= MAXREGSECT {
                return Err(damaged("a stream's FAT chain ends before the requested range"));
            }
            sector = next;
            skip -= 1;
            traversed += 1;
            if traversed > fat_len {
                return Err(damaged("a FAT chain loops"));
            }
        }

        let run_sectors = (128 * 1024 / sector_size).max(1);
        let mut buffer = vec![0u8; run_sectors * sector_size];
        let mut within = (offset % sector_size_u64) as usize;
        let mut remaining = want;
        while remaining > 0 {
            if sector >= MAXREGSECT
                || u64::from(sector) >= self.data_sectors
                || sector as usize >= self.fat.len()
            {
                return Err(damaged(format!(
                    "a stream points at sector {sector:#x}, which is outside the file"
                )));
            }
            let needed = ((within as u64 + remaining).div_ceil(sector_size_u64)) as usize;
            let target = needed.min(run_sectors).max(1);
            let mut run = 1usize;
            let mut cursor = sector;
            let mut next_after = None;
            while run < target {
                let next = self
                    .fat
                    .get(cursor as usize)
                    .copied()
                    .ok_or_else(|| damaged("a stream points outside the FAT"))?;
                if next >= MAXREGSECT {
                    return Err(damaged("a stream's FAT chain ends before its recorded size"));
                }
                if next == cursor + 1
                    && u64::from(next) < self.data_sectors
                    && (next as usize) < self.fat.len()
                {
                    cursor = next;
                    run += 1;
                } else {
                    next_after = Some(next);
                    break;
                }
            }
            let span = run * sector_size - within;
            let take = remaining.min(span as u64) as usize;
            let at = (u64::from(sector) + 1) * sector_size_u64 + within as u64;
            read_at(&mut self.file, at, &mut buffer[..take])?;
            out.write_all(&buffer[..take])?;
            traversed += run as u64;
            if traversed > fat_len {
                return Err(damaged("a FAT chain loops"));
            }
            remaining -= take as u64;
            within = 0;
            if remaining > 0 {
                let next = match next_after {
                    Some(next) => next,
                    None => self
                        .fat
                        .get(cursor as usize)
                        .copied()
                        .ok_or_else(|| damaged("a stream points outside the FAT"))?,
                };
                if next >= MAXREGSECT {
                    return Err(damaged("a stream's FAT chain ends before its recorded size"));
                }
                sector = next;
            }
        }
        Ok(())
    }

    fn read_mini_range(
        &mut self,
        start: u32,
        offset: u64,
        want: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        if want == 0 {
            return Ok(());
        }
        let mini_size = MINI_SECTOR as u64;
        let sector_size = self.sector_size;
        let sector_size_u64 = sector_size as u64;
        let mini_fat_len = self.mini_fat.len() as u64;
        let mut sector = start;
        let mut skip = offset / mini_size;
        let mut traversed = 0u64;
        if skip > mini_fat_len {
            return Err(damaged("a mini FAT chain loops"));
        }
        while skip > 0 {
            let next = self
                .mini_fat
                .get(sector as usize)
                .copied()
                .ok_or_else(|| damaged("a mini stream points outside the mini FAT"))?;
            if next >= MAXREGSECT {
                return Err(damaged("a mini stream's chain ends before the requested range"));
            }
            sector = next;
            skip -= 1;
            traversed += 1;
            if traversed > mini_fat_len {
                return Err(damaged("a mini FAT chain loops"));
            }
        }

        let mut buffer = vec![0u8; 128 * 1024];
        let mut within = (offset % mini_size) as usize;
        let mut remaining = want;
        while remaining > 0 {
            let mut file_at = None;
            let mut filled = 0usize;
            loop {
                if remaining == 0 || filled == buffer.len() {
                    break;
                }
                if sector >= MAXREGSECT
                    || u64::from(sector) >= self.mini_sector_count
                    || sector as usize >= self.mini_fat.len()
                {
                    return Err(damaged(format!(
                        "a mini stream points at mini sector {sector:#x}, which is outside the mini stream"
                    )));
                }
                let available = (MINI_SECTOR - within) as u64;
                let take = remaining.min(available) as usize;
                if filled + take > buffer.len() {
                    break;
                }
                let at = u64::from(sector) * mini_size + within as u64;
                let normal_index = at / sector_size_u64;
                let normal_offset = (at % sector_size_u64) as usize;
                if normal_offset + take > self.sector_size {
                    return Err(damaged("a mini sector crosses a normal sector boundary"));
                }
                let normal = *self
                    .mini_stream_sectors
                    .get(normal_index as usize)
                    .ok_or_else(|| damaged("a mini sector lies outside the root mini stream"))?;
                let this_at = (u64::from(normal) + 1) * sector_size_u64 + normal_offset as u64;
                if let Some(start) = file_at {
                    if this_at != start + filled as u64 {
                        break;
                    }
                } else {
                    file_at = Some(this_at);
                }
                filled += take;
                remaining -= take as u64;
                within = 0;
                if remaining == 0 || filled == buffer.len() {
                    break;
                }
                let next = self
                    .mini_fat
                    .get(sector as usize)
                    .copied()
                    .ok_or_else(|| damaged("a mini stream points outside the mini FAT"))?;
                if next >= MAXREGSECT {
                    return Err(damaged("a mini stream's chain ends before its recorded size"));
                }
                sector = next;
                traversed += 1;
                if traversed > mini_fat_len {
                    return Err(damaged("a mini FAT chain loops"));
                }
            }
            let start = file_at.ok_or_else(|| damaged("a mini sector lies outside the root mini stream"))?;
            read_at(&mut self.file, start, &mut buffer[..filled])?;
            out.write_all(&buffer[..filled])?;
        }
        Ok(())
    }
}

/// One directory entry, with unused slots kept as placeholders so indices stay valid.
#[derive(Clone)]
struct DirectoryEntry {
    object_type: u8,
    name: String,
    left: u32,
    right: u32,
    child: u32,
    start_sector: u32,
    size: u64,
    modified: Option<i64>,
}

impl DirectoryEntry {
    fn unused() -> Self {
        Self {
            object_type: 0,
            name: String::new(),
            left: NOSTREAM,
            right: NOSTREAM,
            child: NOSTREAM,
            start_sector: 0,
            size: 0,
            modified: None,
        }
    }
}

/// Collects the FAT sector list from the header DIFAT and any DIFAT chain, then reads the FAT.
fn read_fat(file: &mut File, header: &Header, data_sectors: u64) -> Result<Vec<u32>> {
    let wanted = usize::try_from(header.num_fat_sectors)
        .map_err(|_| damaged("the header names too many FAT sectors"))?;
    if wanted == 0 {
        return Err(damaged("the compound document has no FAT sectors"));
    }
    if header.num_fat_sectors as u64 > data_sectors {
        return Err(damaged(format!(
            "the header names {} FAT sectors but the file has only {data_sectors} data sectors",
            header.num_fat_sectors
        )));
    }

    let mut fat_sectors = Vec::with_capacity(wanted);
    let mut seen_fat = HashSet::new();
    for &sector in &header.difat {
        if fat_sectors.len() >= wanted {
            break;
        }
        if sector == FREESECT || sector == ENDOFCHAIN {
            continue;
        }
        check_regular(sector, data_sectors, "a FAT sector")?;
        if !seen_fat.insert(sector) {
            return Err(damaged(format!("the DIFAT names FAT sector {sector:#x} twice")));
        }
        fat_sectors.push(sector);
    }

    if header.num_difat_sectors as u64 > data_sectors {
        return Err(damaged(format!(
            "the header names {} DIFAT sectors but the file has only {data_sectors} data sectors",
            header.num_difat_sectors
        )));
    }
    let mut difat_sector = header.first_difat_sector;
    let mut seen_difat = HashSet::new();
    let entries_per_sector = header.sector_size / 4;
    let mut sector_bytes = vec![0u8; header.sector_size];
    for _ in 0..header.num_difat_sectors {
        check_regular(difat_sector, data_sectors, "a DIFAT sector")?;
        if !seen_difat.insert(difat_sector) {
            return Err(damaged("the DIFAT chain loops"));
        }
        read_sector(file, difat_sector, header.sector_size, &mut sector_bytes)?;
        for entry in 0..entries_per_sector - 1 {
            if fat_sectors.len() >= wanted {
                break;
            }
            let sector = le32(&sector_bytes, entry * 4);
            if sector == FREESECT || sector == ENDOFCHAIN {
                continue;
            }
            check_regular(sector, data_sectors, "a FAT sector listed by a DIFAT sector")?;
            if !seen_fat.insert(sector) {
                return Err(damaged(format!("the DIFAT names FAT sector {sector:#x} twice")));
            }
            fat_sectors.push(sector);
        }
        difat_sector = le32(&sector_bytes, (entries_per_sector - 1) * 4);
    }

    if fat_sectors.len() != wanted {
        return Err(damaged(format!(
            "the DIFAT names {} FAT sectors but the header says {wanted}",
            fat_sectors.len()
        )));
    }

    let capacity = wanted
        .checked_mul(entries_per_sector)
        .ok_or_else(|| damaged("the FAT is far too large"))?;
    let mut fat = Vec::with_capacity(capacity);
    let mut sector_bytes = Vec::new();
    read_chain_runs(
        file,
        &fat_sectors,
        header.sector_size,
        &mut sector_bytes,
        |bytes| {
            for chunk in bytes.chunks_exact(4) {
                fat.push(le32(chunk, 0));
            }
            Ok(())
        },
    )?;
    Ok(fat)
}

/// Reads the mini FAT, which is itself stored in ordinary sectors.
fn read_minifat(file: &mut File, header: &Header, fat: &[u32], data_sectors: u64) -> Result<Vec<u32>> {
    let sectors = usize::try_from(header.num_minifat_sectors)
        .map_err(|_| damaged("the header names too many mini FAT sectors"))?;
    if sectors == 0 {
        return Ok(Vec::new());
    }
    if header.num_minifat_sectors as u64 > data_sectors {
        return Err(damaged(format!(
            "the header names {} mini FAT sectors but the file has only {data_sectors} data sectors",
            header.num_minifat_sectors
        )));
    }
    let chain = chain_sectors(fat, header.first_minifat_sector, data_sectors)?;
    if chain.len() < sectors {
        return Err(damaged(format!(
            "the mini FAT chain has {} sectors but the header says {sectors}",
            chain.len()
        )));
    }

    let entries_per_sector = header.sector_size / 4;
    let capacity = sectors
        .checked_mul(entries_per_sector)
        .ok_or_else(|| damaged("the mini FAT is far too large"))?;
    let mut mini_fat = Vec::with_capacity(capacity);
    let mut sector_bytes = Vec::new();
    read_chain_runs(
        file,
        &chain[..sectors],
        header.sector_size,
        &mut sector_bytes,
        |bytes| {
            for chunk in bytes.chunks_exact(4) {
                mini_fat.push(le32(chunk, 0));
            }
            Ok(())
        },
    )?;
    Ok(mini_fat)
}

/// Walks the directory sector chain and parses every 128-byte entry.
fn read_directory(
    file: &mut File,
    header: &Header,
    fat: &[u32],
    data_sectors: u64,
) -> Result<Vec<DirectoryEntry>> {
    let chain = chain_sectors(fat, header.first_directory_sector, data_sectors)?;
    let mut entries = Vec::new();
    let mut sector_bytes = Vec::new();
    read_chain_runs(
        file,
        &chain,
        header.sector_size,
        &mut sector_bytes,
        |bytes| {
            for chunk in bytes.chunks_exact(128) {
                entries.push(parse_directory_entry(chunk, header.major)?);
            }
            Ok(())
        },
    )?;
    let root = entries
        .first()
        .ok_or_else(|| damaged("the compound document has an empty directory"))?;
    if root.object_type != 5 {
        return Err(damaged(format!(
            "directory entry 0 is type {}, not the root storage",
            root.object_type
        )));
    }
    Ok(entries)
}

fn parse_directory_entry(bytes: &[u8], major: u16) -> Result<DirectoryEntry> {
    let object_type = bytes[66];
    if object_type == 0 {
        return Ok(DirectoryEntry::unused());
    }
    if !matches!(object_type, 1 | 2 | 5) {
        return Err(damaged(format!(
            "a directory entry has unknown object type {object_type}"
        )));
    }
    let name_len = usize::from(le16(bytes, 64));
    if name_len < 2 || name_len > 64 || name_len % 2 != 0 {
        return Err(damaged(format!(
            "a directory entry has an invalid name length of {name_len} bytes"
        )));
    }
    if bytes[name_len - 2] != 0 || bytes[name_len - 1] != 0 {
        return Err(damaged("a directory entry's name is not null-terminated"));
    }
    let units: Vec<u16> = bytes[..name_len - 2]
        .chunks_exact(2)
        .map(|pair| u16::from_le_bytes([pair[0], pair[1]]))
        .collect();
    let name = String::from_utf16_lossy(&units);
    if name.is_empty() {
        return Err(damaged("a directory entry has an empty name"));
    }
    let size = if major == 3 {
        u64::from(le32(bytes, 120))
    } else {
        le64(bytes, 120)
    };
    Ok(DirectoryEntry {
        object_type,
        name,
        left: le32(bytes, 68),
        right: le32(bytes, 72),
        child: le32(bytes, 76),
        start_sector: le32(bytes, 116),
        size,
        modified: filetime(le64(bytes, 108)),
    })
}

/// Reads the root entry's mini stream chain so mini sectors can be located without walking the FAT
/// again for each one.
fn read_mini_stream(
    fat: &[u32],
    root: &DirectoryEntry,
    header: &Header,
    data_sectors: u64,
) -> Result<(Vec<u32>, u64)> {
    if root.start_sector >= MAXREGSECT && root.size == 0 {
        return Ok((Vec::new(), 0));
    }
    if root.size == 0 {
        return Ok((Vec::new(), 0));
    }
    let chain = chain_sectors(fat, root.start_sector, data_sectors)?;
    let needed = root.size.div_ceil(header.sector_size as u64);
    if (chain.len() as u64) < needed {
        return Err(damaged(format!(
            "the root mini stream needs {needed} sectors but its chain has only {}",
            chain.len()
        )));
    }
    let needed = usize::try_from(needed).map_err(|_| damaged("the root mini stream is too large"))?;
    let mini_sector_count = root.size.div_ceil(MINI_SECTOR as u64);
    Ok((chain[..needed].to_vec(), mini_sector_count))
}

/// Walks every storage tree, returning archive entries and their extraction metadata.
fn index(
    directories: &[DirectoryEntry],
    header: &Header,
    fat: &[u32],
    mini_fat: &[u32],
    mini_sector_count: u64,
    data_sectors: u64,
) -> Result<(Vec<Entry>, Vec<Member>)> {
    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut visited = vec![false; directories.len()];
    // Entry 0 is the root storage, not one of its own children.
    visited[0] = true;

    let mut pending = vec![(directories[0].child, String::new())];
    while let Some((child, prefix)) = pending.pop() {
        if child == NOSTREAM {
            continue;
        }
        let mut tree = vec![child];
        let mut children = Vec::new();
        while let Some(id) = tree.pop() {
            if id == NOSTREAM {
                continue;
            }
            let idx = id as usize;
            if idx >= directories.len() {
                return Err(damaged(format!(
                    "a directory sibling points at entry {id}, which does not exist"
                )));
            }
            if visited[idx] {
                // A duplicate link or a cycle; skipping it keeps the walk finite.
                continue;
            }
            visited[idx] = true;
            let entry = &directories[idx];
            match entry.object_type {
                0 => continue,
                1 | 2 => {}
                other => {
                    return Err(damaged(format!(
                        "directory entry {idx} is a second root or unknown type {other}"
                    )))
                }
            }
            if entry.right != NOSTREAM {
                tree.push(entry.right);
            }
            if entry.left != NOSTREAM {
                tree.push(entry.left);
            }
            children.push(idx);
        }

        let mut used = HashSet::new();
        let mut storages = Vec::new();
        for idx in children {
            let entry = &directories[idx];
            let base = clean_name(&entry.name);
            if base.is_empty() {
                return Err(damaged("a directory entry has no usable name"));
            }
            let name = unique_name(&mut used, base);
            let path = if prefix.is_empty() {
                name
            } else {
                format!("{prefix}/{name}")
            };
            if entry.object_type == 1 {
                entries.push(Entry {
                    index: entries.len(),
                    name: path.clone(),
                    is_directory: true,
                    size: 0,
                    compressed: 0,
                    crc32: 0,
                    method: Method::Store,
                    encrypted: false,
                    modified: entry.modified,
                    attributes: 0,
                });
                members.push(Member {
                    start_sector: entry.start_sector,
                    size: 0,
                    mini: false,
                    is_directory: true,
                });
                if entry.child != NOSTREAM {
                    storages.push((entry.child, path));
                }
            } else {
                let size = entry.size;
                let mini = size < u64::from(MINI_CUTOFF);
                if size > 0 {
                    if mini {
                        validate_mini_chain(mini_fat, entry.start_sector, size, mini_sector_count)?;
                    } else {
                        validate_normal_chain(
                            fat,
                            entry.start_sector,
                            size,
                            header.sector_size,
                            data_sectors,
                        )?;
                    }
                }
                entries.push(Entry {
                    index: entries.len(),
                    name: path,
                    is_directory: false,
                    size,
                    compressed: size,
                    crc32: 0,
                    method: Method::Store,
                    encrypted: false,
                    modified: entry.modified,
                    attributes: 0,
                });
                members.push(Member {
                    start_sector: entry.start_sector,
                    size,
                    mini,
                    is_directory: false,
                });
            }
        }
        pending.extend(storages);
    }
    Ok((entries, members))
}

/// Validates a chain in the ordinary FAT, following it all the way to its terminator.
fn validate_normal_chain(
    fat: &[u32],
    start: u32,
    size: u64,
    sector_size: usize,
    data_sectors: u64,
) -> Result<()> {
    if size == 0 {
        return Ok(());
    }
    let needed = size.div_ceil(sector_size as u64);
    let mut sector = start;
    let mut seen = HashSet::new();
    let mut count = 0u64;
    loop {
        if sector >= MAXREGSECT || u64::from(sector) >= data_sectors || sector as usize >= fat.len() {
            return Err(damaged(format!(
                "a FAT chain points at sector {sector:#x}, which is outside the file"
            )));
        }
        if !seen.insert(sector) {
            return Err(damaged("a FAT chain loops"));
        }
        count += 1;
        let next = fat[sector as usize];
        if next == ENDOFCHAIN {
            break;
        }
        if next >= MAXREGSECT {
            return Err(damaged(format!(
                "a FAT chain contains the marker {next:#010x}"
            )));
        }
        sector = next;
    }
    if count < needed {
        return Err(damaged(format!(
            "a stream needs {needed} sectors but its FAT chain has only {count}"
        )));
    }
    Ok(())
}

/// Validates a chain in the mini FAT, including that each mini sector fits in the root mini stream.
fn validate_mini_chain(
    mini_fat: &[u32],
    start: u32,
    size: u64,
    mini_sector_count: u64,
) -> Result<()> {
    if size == 0 {
        return Ok(());
    }
    let needed = size.div_ceil(MINI_SECTOR as u64);
    let mut sector = start;
    let mut seen = HashSet::new();
    let mut count = 0u64;
    loop {
        if sector >= MAXREGSECT
            || u64::from(sector) >= mini_sector_count
            || sector as usize >= mini_fat.len()
        {
            return Err(damaged(format!(
                "a mini FAT chain points at mini sector {sector:#x}, which is outside the mini stream"
            )));
        }
        if !seen.insert(sector) {
            return Err(damaged("a mini FAT chain loops"));
        }
        count += 1;
        let next = mini_fat[sector as usize];
        if next == ENDOFCHAIN {
            break;
        }
        if next >= MAXREGSECT {
            return Err(damaged(format!(
                "a mini FAT chain contains the marker {next:#010x}"
            )));
        }
        sector = next;
    }
    if count < needed {
        return Err(damaged(format!(
            "a mini stream needs {needed} mini sectors but its chain has only {count}"
        )));
    }
    Ok(())
}

/// Collects every sector in a FAT chain up to `ENDOFCHAIN`, rejecting loops and out-of-range links.
fn chain_sectors(fat: &[u32], start: u32, data_sectors: u64) -> Result<Vec<u32>> {
    let mut sector = start;
    let mut seen = HashSet::new();
    let mut sectors = Vec::new();
    loop {
        if sector >= MAXREGSECT || u64::from(sector) >= data_sectors || sector as usize >= fat.len() {
            return Err(damaged(format!(
                "a FAT chain points at sector {sector:#x}, which is outside the file"
            )));
        }
        if !seen.insert(sector) {
            return Err(damaged("a FAT chain loops"));
        }
        sectors.push(sector);
        let next = fat[sector as usize];
        if next == ENDOFCHAIN {
            break;
        }
        if next >= MAXREGSECT {
            return Err(damaged(format!(
                "a FAT chain contains the marker {next:#010x}"
            )));
        }
        sector = next;
    }
    Ok(sectors)
}

fn check_regular(sector: u32, data_sectors: u64, what: &str) -> Result<()> {
    if sector >= MAXREGSECT || u64::from(sector) >= data_sectors {
        return Err(damaged(format!(
            "{what} points at sector {sector:#x}, which is outside the file"
        )));
    }
    Ok(())
}

/// Makes a directory entry name safe to use as one path component.
fn clean_name(name: &str) -> String {
    name.chars()
        .map(|c| match c {
            '/' | '\\' | '\0' => '_',
            other => other,
        })
        .collect()
}

/// Keeps member names unique within one storage, ignoring case as compound documents do.
fn unique_name(used: &mut HashSet<String>, name: String) -> String {
    let key = name.to_lowercase();
    if used.insert(key) {
        return name;
    }
    let mut number = 2u32;
    loop {
        let candidate = format!("{name} ({number})");
        if used.insert(candidate.to_lowercase()) {
            return candidate;
        }
        number += 1;
    }
}

/// Converts a Windows FILETIME to Unix milliseconds; zero means the entry has no timestamp.
fn filetime(value: u64) -> Option<i64> {
    if value == 0 {
        return None;
    }
    let milliseconds = (i128::from(value) - FILETIME_EPOCH) / 10_000;
    i64::try_from(milliseconds).ok()
}

fn read_sector(file: &mut File, sector: u32, sector_size: usize, buffer: &mut [u8]) -> Result<()> {
    let at = (u64::from(sector) + 1) * sector_size as u64;
    read_at(file, at, buffer)
}

/// Reads sectors from a chain, coalescing physically contiguous ones into one seek and one read.
fn read_chain_runs(
    file: &mut File,
    sectors: &[u32],
    sector_size: usize,
    scratch: &mut Vec<u8>,
    mut visit: impl FnMut(&[u8]) -> Result<()>,
) -> Result<()> {
    if sectors.is_empty() {
        return Ok(());
    }
    let run_sectors = (128 * 1024 / sector_size).max(1);
    let capacity = run_sectors * sector_size;
    if scratch.len() < capacity {
        scratch.resize(capacity, 0);
    }
    let mut index = 0usize;
    while index < sectors.len() {
        let first = sectors[index];
        let start = index;
        index += 1;
        while index < sectors.len()
            && index - start < run_sectors
            && sectors[index] == sectors[index - 1].wrapping_add(1)
        {
            index += 1;
        }
        let count = index - start;
        let bytes = count * sector_size;
        let at = (u64::from(first) + 1) * sector_size as u64;
        read_at(file, at, &mut scratch[..bytes])?;
        visit(&scratch[..bytes])?;
    }
    Ok(())
}

/// Reads exactly `bytes.len()` bytes at `offset`, calling a file that ends early damaged.
fn read_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => damaged("the compound document ends before the data it describes"),
        _ => Error::Io(error),
    })
}

fn le16(bytes: &[u8], at: usize) -> u16 {
    u16::from_le_bytes([bytes[at], bytes[at + 1]])
}

fn le32(bytes: &[u8], at: usize) -> u32 {
    u32::from_le_bytes([bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]])
}

fn le64(bytes: &[u8], at: usize) -> u64 {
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

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}
