//! FAT12/FAT16/FAT32 filesystem images, exposed as their files and folders.
//!
//! A FAT volume is a boot sector (the BPB) followed by copies of the file allocation table, an
//! optional fixed root directory (FAT12/16) and a heap of clusters. Reading it is a walk of the
//! directory entries: each member is a start cluster and a byte length, and its clusters are found
//! by following the FAT. Long file names (VFAT) ride in front of the 8.3 entry as UTF-16LE chunks;
//! an entry whose long name fails its checksum or ordering is listed under its short name, the way
//! Windows does.
//!
//! Nothing here loads a member or an image whole: directories are walked a cluster at a time and
//! extraction streams cluster by cluster. Cluster chains are bounded by the volume's own cluster
//! count and watched for loops, so a damaged image is refused instead of spinning.

use std::collections::HashSet;
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// How deep the directory tree may nest before the image is assumed to be looping on itself.
const DEPTH_LIMIT: usize = 64;
/// A directory is read cluster by cluster, but it is given a bound it cannot talk its way past.
const DIRECTORY_LIMIT: u64 = 64 << 20;
/// The largest cluster FAT can reasonably use (32 KiB in the original format, 64 KiB in later ones).
const MAX_CLUSTER_BYTES: u64 = 64 << 10;
/// FAT32 cluster numbers are 28 bits; the cluster count keeps room for the two reserved numbers.
const MAX_FAT32_CLUSTERS: u64 = 0x0FFF_FFF5;
/// The last cluster number for which a file's FAT entry still has to exist.
const FAT_HIGH_BITS: u32 = 0x0FFF_FFFF;

const ATTR_VOLUME_ID: u8 = 0x08;
const ATTR_DIRECTORY: u8 = 0x10;
const ATTR_LONG_NAME: u8 = 0x0F;

/// Whether the first bytes of a file look like a FAT boot sector.
pub fn looks_like(head: &[u8]) -> bool {
    parse_boot(head).is_ok()
}

/// Opens a FAT image: parse the BPB, validate its geometry, then walk the directory tree.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < 512 {
        return Err(truncated());
    }

    let head_length = usize::try_from(length.min(4096)).unwrap_or(4096);
    let mut head = vec![0u8; head_length];
    read_at(&mut file, 0, &mut head)?;
    let volume = parse_boot(&head)?;
    if length < volume.total_bytes {
        return Err(Error::Damaged(
            "the image is shorter than the volume its boot sector describes".to_string(),
        ));
    }
    if volume.total_bytes == 0 {
        return Err(Error::Damaged("the volume has no sectors".to_string()));
    }

    let mut indexer = Indexer {
        file: &mut file,
        volume: &volume,
        codepage: options.codepage,
        entries: Vec::new(),
        members: Vec::new(),
        directories: HashSet::new(),
        fat: FatCache::new(),
    };
    if volume.fat_type == FatType::Fat32 {
        indexer.directory(DirStart::Cluster(volume.root_cluster), "", 0)?;
    } else {
        indexer.directory(DirStart::FixedRoot, "", 0)?;
    }
    let Indexer {
        entries,
        members,
        fat,
        ..
    } = indexer;

    Ok(Box::new(Fat {
        file,
        volume,
        entries,
        members,
        fat,
    }))
}

/// How wide one FAT entry is, and which reserved values its table uses.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum FatType {
    Fat12,
    Fat16,
    Fat32,
}

impl FatType {
    /// The value at or above which a chain ends.
    fn eoc(self) -> u32 {
        match self {
            FatType::Fat12 => 0xFF8,
            FatType::Fat16 => 0xFFF8,
            FatType::Fat32 => 0x0FFF_FFF8,
        }
    }

    /// The marker for a cluster that could not be read; distinct from the end of a chain.
    fn bad(self) -> u32 {
        match self {
            FatType::Fat12 => 0xFF7,
            FatType::Fat16 => 0xFFF7,
            FatType::Fat32 => 0x0FFF_FFF7,
        }
    }

    /// The bottom of the reserved run just below the end-of-chain markers.
    fn reserved(self) -> u32 {
        match self {
            FatType::Fat12 => 0xFF0,
            FatType::Fat16 => 0xFFF0,
            FatType::Fat32 => 0x0FFF_FFF0,
        }
    }

}

/// The geometry a BPB describes, after every field has been checked against the others.
struct Volume {
    fat_type: FatType,
    cluster_bytes: u64,
    fat_offset: u64,
    fat_bytes: u64,
    root_offset: u64,
    root_bytes: u64,
    data_offset: u64,
    root_cluster: u32,
    cluster_count: u32,
    total_bytes: u64,
}

impl Volume {
    /// The valid data clusters are `2 ..= cluster_count + 1`.
    fn valid_cluster(&self, cluster: u32) -> bool {
        cluster >= 2 && u64::from(cluster) < u64::from(self.cluster_count) + 2
    }
}

/// Parses and validates a boot sector's BPB. `head` must hold at least the first 512 bytes;
/// larger-sector signatures at the end of the boot sector are only seen when more is supplied.
fn parse_boot(head: &[u8]) -> Result<Volume> {
    if head.len() < 512 {
        return Err(Error::Damaged(
            "the image ends before its boot sector".to_string(),
        ));
    }

    let oem = &head[3..11];
    if oem.eq_ignore_ascii_case(b"EXFAT   ") || head.starts_with(&[0xEB, 0x76, 0x90]) {
        return Err(Error::Unsupported("exFAT".to_string()));
    }
    if oem.eq_ignore_ascii_case(b"NTFS    ") {
        return Err(Error::Unsupported("NTFS".to_string()));
    }

    // A FAT boot sector starts with a near jump over the BPB; an MBR's boot code usually does not.
    let jump_ok = head[0] == 0xE9 || (head[0] == 0xEB && head[2] == 0x90);
    if !jump_ok {
        return Err(Error::Damaged(
            "not a FAT boot sector: there is no boot jump".to_string(),
        ));
    }
    if !oem
        .iter()
        .all(|byte| *byte == 0 || (0x20..=0x7E).contains(byte))
    {
        return Err(Error::Damaged(
            "not a FAT boot sector: the OEM name is not text".to_string(),
        ));
    }

    let bytes_per_sector = u32::from(u16::from_le_bytes([head[11], head[12]]));
    if !matches!(bytes_per_sector, 512 | 1024 | 2048 | 4096) {
        return Err(Error::Damaged(format!(
            "the boot sector has an invalid sector size {bytes_per_sector}"
        )));
    }

    let signature = (head[510] == 0x55 && head[511] == 0xAA)
        || (head.len() >= bytes_per_sector as usize
            && head[bytes_per_sector as usize - 2] == 0x55
            && head[bytes_per_sector as usize - 1] == 0xAA);
    if !signature {
        return Err(Error::Damaged(
            "the boot sector has no 55 AA signature".to_string(),
        ));
    }

    let sectors_per_cluster = u32::from(head[13]);
    if sectors_per_cluster == 0
        || !sectors_per_cluster.is_power_of_two()
        || sectors_per_cluster > 128
    {
        return Err(Error::Damaged(format!(
            "the boot sector has an invalid sectors-per-cluster value {sectors_per_cluster}"
        )));
    }
    let cluster_bytes = u64::from(bytes_per_sector) * u64::from(sectors_per_cluster);
    if cluster_bytes > MAX_CLUSTER_BYTES {
        return Err(Error::Damaged(format!(
            "a cluster of {cluster_bytes} bytes is larger than FAT allows"
        )));
    }

    let reserved_sectors = u32::from(u16::from_le_bytes([head[14], head[15]]));
    if reserved_sectors == 0 {
        return Err(Error::Damaged(
            "the boot sector reserves no sectors".to_string(),
        ));
    }
    let fat_count = u32::from(head[16]);
    if fat_count == 0 || fat_count > 2 {
        return Err(Error::Damaged(format!(
            "the boot sector names {fat_count} FAT copies"
        )));
    }
    let root_entries = u32::from(u16::from_le_bytes([head[17], head[18]]));
    let total16 = u32::from(u16::from_le_bytes([head[19], head[20]]));
    let media = head[21];
    if media != 0xF0 && media < 0xF8 {
        return Err(Error::Damaged(format!(
            "the boot sector has an invalid media descriptor {media:#04x}"
        )));
    }
    let fat16 = u32::from(u16::from_le_bytes([head[22], head[23]]));
    let total32 = u32::from_le_bytes([head[32], head[33], head[34], head[35]]);

    let total_sectors = match (total16, total32) {
        (0, 0) => {
            return Err(Error::Damaged(
                "the boot sector says the volume has no sectors".to_string(),
            ))
        }
        (0, total) | (total, 0) => u64::from(total),
        (a, b) => {
            if a != b {
                return Err(Error::Damaged(
                    "the boot sector's two total-sector fields disagree".to_string(),
                ));
            }
            u64::from(a)
        }
    };

    let fat32_shape = fat16 == 0 && root_entries == 0;
    let (fat_size, root_cluster) = if fat32_shape {
        let fat32 = u32::from_le_bytes([head[36], head[37], head[38], head[39]]);
        if fat32 == 0 {
            return Err(Error::Damaged(
                "the boot sector has no FAT size".to_string(),
            ));
        }
        let root_cluster =
            u32::from_le_bytes([head[44], head[45], head[46], head[47]]) & FAT_HIGH_BITS;
        (u64::from(fat32), root_cluster)
    } else {
        if fat16 == 0 {
            return Err(Error::Damaged(
                "the boot sector has no FAT size".to_string(),
            ));
        }
        if root_entries == 0 {
            return Err(Error::Damaged(
                "the boot sector has no root directory".to_string(),
            ));
        }
        (u64::from(fat16), 0)
    };

    let root_dir_bytes = u64::from(root_entries) * 32;
    let root_dir_sectors = root_dir_bytes.div_ceil(u64::from(bytes_per_sector));
    let first_data_sector = u64::from(reserved_sectors)
        .checked_add(
            u64::from(fat_count)
                .checked_mul(fat_size)
                .ok_or_else(|| Error::Damaged("the FAT layout overflows".to_string()))?,
        )
        .and_then(|at| at.checked_add(root_dir_sectors))
        .ok_or_else(|| Error::Damaged("the FAT layout overflows".to_string()))?;
    if first_data_sector >= total_sectors {
        return Err(Error::Damaged(
            "the metadata leaves no room for data clusters".to_string(),
        ));
    }
    let data_sectors = total_sectors - first_data_sector;
    let cluster_count = data_sectors / u64::from(sectors_per_cluster);
    if cluster_count == 0 {
        return Err(Error::Damaged(
            "the volume has no data clusters".to_string(),
        ));
    }

    let fat_type = if fat32_shape {
        if cluster_count > MAX_FAT32_CLUSTERS {
            return Err(Error::Damaged(
                "the volume has too many clusters for FAT32".to_string(),
            ));
        }
        FatType::Fat32
    } else if cluster_count < 4085 {
        FatType::Fat12
    } else if cluster_count < 65525 {
        FatType::Fat16
    } else {
        return Err(Error::Damaged(
            "the volume has too many clusters for FAT16 and no FAT32 fields".to_string(),
        ));
    };
    let cluster_count = cluster_count as u32;

    let fat_bytes = fat_size
        .checked_mul(u64::from(bytes_per_sector))
        .ok_or_else(|| Error::Damaged("the FAT size overflows".to_string()))?;
    let entries = u64::from(cluster_count) + 2;
    let needed_fat_bytes = match fat_type {
        FatType::Fat12 => entries
            .checked_mul(3)
            .map(|bytes| bytes.div_ceil(2))
            .ok_or_else(|| Error::Damaged("the FAT size overflows".to_string()))?,
        FatType::Fat16 => entries * 2,
        FatType::Fat32 => entries * 4,
    };
    if fat_bytes < needed_fat_bytes {
        return Err(Error::Damaged(format!(
            "the FAT holds fewer entries than the volume's {cluster_count} clusters need"
        )));
    }

    let fat_offset = u64::from(reserved_sectors) * u64::from(bytes_per_sector);
    let root_offset = fat_offset + u64::from(fat_count) * fat_size * u64::from(bytes_per_sector);
    let data_offset = first_data_sector * u64::from(bytes_per_sector);
    let total_bytes = total_sectors
        .checked_mul(u64::from(bytes_per_sector))
        .ok_or_else(|| Error::Damaged("the volume size overflows".to_string()))?;

    let volume = Volume {
        fat_type,
        cluster_bytes,
        fat_offset,
        fat_bytes,
        root_offset,
        root_bytes: root_dir_bytes,
        data_offset,
        root_cluster,
        cluster_count,
        total_bytes,
    };

    if fat_type == FatType::Fat32 && !volume.valid_cluster(root_cluster) {
        return Err(Error::Damaged(format!(
            "the root directory starts at invalid cluster {root_cluster}"
        )));
    }
    Ok(volume)
}

/// Where a directory's records live: the fixed FAT12/16 root, or the first cluster of a chain.
#[derive(Clone, Copy)]
enum DirStart {
    FixedRoot,
    Cluster(u32),
}

/// Bytes of the FAT table kept in one cache page.
const FAT_PAGE_BYTES: u64 = 64 << 10;
/// How many FAT pages stay cached while walking chains.
const FAT_CACHE_PAGES: usize = 8;
/// The most bytes read at once when a member's clusters are contiguous on disk.
const MAX_CLUSTER_RUN_BYTES: u64 = 256 << 10;

/// A small bounded page cache over the FAT so walking a chain does not seek and read once per
/// cluster. Each page is clipped to the FAT's declared length, preserving the table bounds.
struct FatCache {
    pages: Vec<(u64, Vec<u8>)>,
}

impl FatCache {
    fn new() -> Self {
        Self { pages: Vec::new() }
    }

    fn page(&mut self, file: &mut File, volume: &Volume, index: u64) -> Result<usize> {
        if let Some(at) = self.pages.iter().position(|(cached, _)| *cached == index) {
            return Ok(at);
        }
        let fat_end = volume
            .fat_offset
            .checked_add(volume.fat_bytes)
            .ok_or_else(|| Error::Damaged("the FAT offset overflows".to_string()))?;
        let start = index
            .checked_mul(FAT_PAGE_BYTES)
            .ok_or_else(|| Error::Damaged("the FAT offset overflows".to_string()))?;
        let len = usize::try_from(fat_end.saturating_sub(start).min(FAT_PAGE_BYTES))
            .expect("page size is bounded");
        let mut page = vec![0u8; len];
        read_at(file, start, &mut page)?;
        if self.pages.len() >= FAT_CACHE_PAGES {
            self.pages.remove(0);
        }
        self.pages.push((index, page));
        Ok(self.pages.len() - 1)
    }

    fn read(
        &mut self,
        file: &mut File,
        volume: &Volume,
        offset: u64,
        out: &mut [u8],
    ) -> Result<()> {
        let mut done = 0usize;
        while done < out.len() {
            let at = offset
                .checked_add(done as u64)
                .ok_or_else(|| Error::Damaged("the FAT offset overflows".to_string()))?;
            let index = at / FAT_PAGE_BYTES;
            let within = (at % FAT_PAGE_BYTES) as usize;
            let at_page = self.page(file, volume, index)?;
            let page = &self.pages[at_page].1;
            let take = (page.len() - within).min(out.len() - done);
            out[done..done + take].copy_from_slice(&page[within..within + take]);
            done += take;
        }
        Ok(())
    }
}

/// One member's location, kept apart from the display entry so listing stays cheap.
#[derive(Clone, Copy)]
struct Member {
    first_cluster: u32,
    size: u64,
    is_directory: bool,
}

/// One VFAT long-name slot as read from a directory: the raw pieces needed for checksum and order.
struct LfnSlot {
    order: u8,
    checksum: u8,
    type_byte: u8,
    cluster_low: u16,
    units: [u16; 13],
}

/// Walks the tree while the file stays open, collecting entries and where their bytes are.
struct Indexer<'a> {
    file: &'a mut File,
    volume: &'a Volume,
    codepage: Option<&'static encoding_rs::Encoding>,
    entries: Vec<Entry>,
    members: Vec<Member>,
    /// Cluster numbers already opened as directories, so two branches cannot share or loop one.
    directories: HashSet<u32>,
    fat: FatCache,
}

impl Indexer<'_> {
    fn directory(&mut self, start: DirStart, prefix: &str, depth: usize) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(Error::Damaged(
                "the directory tree nests too deeply".to_string(),
            ));
        }
        match start {
            DirStart::FixedRoot => {
                let length = usize::try_from(self.volume.root_bytes)
                    .map_err(|_| Error::Damaged("the root directory is too long".to_string()))?;
                let mut bytes = vec![0u8; length];
                read_at(self.file, self.volume.root_offset, &mut bytes)?;
                let mut pending = Vec::new();
                self.records(&bytes, &mut pending, prefix, depth)?;
            }
            DirStart::Cluster(mut cluster) => {
                if !self.directories.insert(cluster) {
                    return Err(Error::Damaged(format!(
                        "the directory at cluster {cluster} is used twice or loops"
                    )));
                }
                let mut pending = Vec::new();
                let mut read_bytes = 0u64;
                let mut bytes = vec![0u8; self.volume.cluster_bytes as usize];
                loop {
                    read_cluster(self.file, self.volume, cluster, &mut bytes)?;
                    if self.records(&bytes, &mut pending, prefix, depth)? {
                        return Ok(());
                    }
                    read_bytes += self.volume.cluster_bytes;
                    if read_bytes > DIRECTORY_LIMIT {
                        return Err(Error::Damaged(
                            "a directory listing is far too long".to_string(),
                        ));
                    }
                    match next_cluster(&mut self.fat, self.file, self.volume, cluster)? {
                        Some(next) => {
                            cluster = next;
                            if !self.directories.insert(cluster) {
                                return Err(Error::Damaged(format!(
                                    "the directory at cluster {cluster} loops or is shared"
                                )));
                            }
                        }
                        None => return Ok(()),
                    }
                }
            }
        }
        Ok(())
    }

    /// Reads 32-byte records out of one directory chunk; `true` means the end marker was found.
    fn records(
        &mut self,
        bytes: &[u8],
        pending: &mut Vec<LfnSlot>,
        prefix: &str,
        depth: usize,
    ) -> Result<bool> {
        for record in bytes.as_chunks::<32>().0 {
            let first = record[0];
            if first == 0x00 {
                return Ok(true);
            }
            if first == 0xE5 {
                // Deleted entries leave nothing behind that should be listed.
                pending.clear();
                continue;
            }
            let attr = record[11];
            if attr & 0x3F == ATTR_LONG_NAME {
                push_lfn(record, pending);
                continue;
            }
            if attr & ATTR_VOLUME_ID != 0 {
                pending.clear();
                continue;
            }

            let raw: [u8; 11] = record[0..11].try_into().expect("eleven name bytes");
            if is_dot_entry(&raw) {
                pending.clear();
                continue;
            }

            let long = if pending.is_empty() {
                None
            } else {
                decode_lfn(pending, &raw)?
            };
            pending.clear();
            let name = match long {
                Some(name) => name,
                None => short_name(&raw, record[12], self.codepage)?,
            };

            let low = u32::from(u16::from_le_bytes([record[26], record[27]]));
            let high = u32::from(u16::from_le_bytes([record[20], record[21]]));
            let cluster = match self.volume.fat_type {
                FatType::Fat32 => ((high << 16) | low) & FAT_HIGH_BITS,
                FatType::Fat12 | FatType::Fat16 => low,
            };
            let is_directory = attr & ATTR_DIRECTORY != 0;
            let size = if is_directory {
                0
            } else {
                u64::from(u32::from_le_bytes([
                    record[28], record[29], record[30], record[31],
                ]))
            };
            let time = u16::from_le_bytes([record[22], record[23]]);
            let date = u16::from_le_bytes([record[24], record[25]]);
            let modified = super::lzh::dos_time(time, date);

            let path = if prefix.is_empty() {
                name
            } else {
                format!("{prefix}/{name}")
            };

            if is_directory {
                if !self.volume.valid_cluster(cluster) {
                    return Err(Error::Damaged(format!(
                        "the folder {path:?} starts at invalid cluster {cluster}"
                    )));
                }
            } else if size > 0 {
                if !self.volume.valid_cluster(cluster) {
                    return Err(Error::Damaged(format!(
                        "the file {path:?} starts at invalid cluster {cluster}"
                    )));
                }
                let needed = size.div_ceil(self.volume.cluster_bytes);
                if needed > u64::from(self.volume.cluster_count) {
                    return Err(Error::Damaged(format!(
                        "the file {path:?} claims more clusters than the volume holds"
                    )));
                }
            }

            self.entries.push(Entry {
                index: self.entries.len(),
                name: path.clone(),
                is_directory,
                size,
                compressed: size,
                crc32: 0,
                method: Method::Store,
                encrypted: false,
                modified,
                attributes: u32::from(attr),
            });
            self.members.push(Member {
                first_cluster: cluster,
                size,
                is_directory,
            });

            if is_directory {
                self.directory(DirStart::Cluster(cluster), &path, depth + 1)?;
            }
        }
        Ok(false)
    }
}

/// Keeps one VFAT slot; a slot carrying the last-sequence bit starts a fresh chain.
fn push_lfn(record: &[u8], pending: &mut Vec<LfnSlot>) {
    let order = record[0];
    if order & 0x40 != 0 {
        pending.clear();
    }
    if pending.len() >= 20 {
        // No real name needs more than twenty slots; drop what cannot be a valid chain.
        pending.clear();
    }
    let mut units = [0u16; 13];
    let mut next = 0usize;
    for range in [1..11, 14..26, 28..32] {
        for pair in record[range].as_chunks::<2>().0 {
            units[next] = u16::from_le_bytes(*pair);
            next += 1;
        }
    }
    pending.push(LfnSlot {
        order,
        checksum: record[13],
        type_byte: record[12],
        cluster_low: u16::from_le_bytes([record[26], record[27]]),
        units,
    });
}

/// Turns the collected long-name slots into a name, or `None` when the chain is stale and the
/// short name should be used instead (checksum or ordering mismatch).
fn decode_lfn(pending: &[LfnSlot], short: &[u8; 11]) -> Result<Option<String>> {
    let len = pending.len();
    if len == 0 || len > 20 {
        return Ok(None);
    }
    let checksum = lfn_checksum(short);
    for (at, slot) in pending.iter().enumerate() {
        let sequence = (len - at) as u8;
        let expected = if at == 0 {
            sequence | 0x40
        } else {
            sequence
        };
        if slot.order != expected
            || slot.checksum != checksum
            || slot.type_byte != 0
            || slot.cluster_low != 0
        {
            return Ok(None);
        }
    }

    let mut units = Vec::with_capacity(len * 13);
    // Slots are stored last-chunk-first, so walking them backwards gives the name its order.
    for slot in pending.iter().rev() {
        units.extend_from_slice(&slot.units);
    }
    let end = units
        .iter()
        .position(|&unit| unit == 0x0000 || unit == 0xFFFF)
        .unwrap_or(units.len());
    let name = String::from_utf16_lossy(&units[..end]);
    if name.is_empty() {
        return Ok(None);
    }
    if name == "."
        || name == ".."
        || name.contains('/')
        || name.contains('\\')
        || name.contains('\0')
        || name.chars().any(char::is_control)
    {
        return Err(Error::Damaged(format!(
            "the long file name {name:?} is malformed"
        )));
    }
    Ok(Some(name))
}

/// The VFAT checksum of an 11-byte short name: a rotating sum over its bytes.
fn lfn_checksum(short: &[u8; 11]) -> u8 {
    short.iter().fold(0u8, |sum, &byte| {
        sum.rotate_right(1).wrapping_add(byte)
    })
}

/// The `.` and `..` entries a subdirectory carries to name itself and its parent.
fn is_dot_entry(raw: &[u8; 11]) -> bool {
    let base = &raw[..8];
    (raw[0] == b'.' && base[1..].iter().all(|byte| *byte == b' '))
        || (raw[0] == b'.' && raw[1] == b'.' && base[2..].iter().all(|byte| *byte == b' '))
}

/// Turns an 8.3 name into the name the window shows, a code page or CP437 deciding the high bytes.
fn short_name(
    raw: &[u8; 11],
    ntres: u8,
    codepage: Option<&'static encoding_rs::Encoding>,
) -> Result<String> {
    let mut base: [u8; 8] = raw[0..8].try_into().expect("eight base bytes");
    let ext: [u8; 3] = raw[8..11].try_into().expect("three extension bytes");
    if base[0] == 0x05 {
        // The first byte of a CP437 name may not be 0xE5 in the directory record, so 0x05 stands in.
        base[0] = 0xE5;
    }
    for byte in base.iter().chain(ext.iter()) {
        if *byte == 0 || *byte == b'/' || *byte == b'\\' || *byte < 0x20 || *byte == 0x7F {
            return Err(Error::Damaged(format!(
                "a directory entry has an unusable name byte {byte:#04x}"
            )));
        }
    }
    let trim = |bytes: &[u8]| {
        let end = bytes
            .iter()
            .rposition(|byte| *byte != b' ')
            .map_or(0, |at| at + 1);
        bytes[..end].to_vec()
    };
    let mut base = trim(&base);
    let mut ext = trim(&ext);
    if base.is_empty() {
        return Err(Error::Damaged(
            "a directory entry has an empty name".to_string(),
        ));
    }
    if ntres & 0x08 != 0 {
        base.make_ascii_lowercase();
    }
    if ntres & 0x10 != 0 {
        ext.make_ascii_lowercase();
    }
    let decode = |bytes: &[u8]| match codepage {
        Some(encoding) => encoding.decode(bytes).0.into_owned(),
        None => cp437(bytes),
    };
    let mut name = decode(&base);
    if !ext.is_empty() {
        name.push('.');
        name.push_str(&decode(&ext));
    }
    Ok(name)
}

/// CP437's upper half. FAT short names are OEM bytes, and CP437 is the code page DOS wrote;
/// `encoding_rs` carries the Windows code pages but not this one.
fn cp437(bytes: &[u8]) -> String {
    const HIGH: [char; 128] = [
        'Ç', 'ü', 'é', 'â', 'ä', 'à', 'å', 'ç', 'ê', 'ë', 'è', 'ï', 'î', 'ì', 'Ä', 'Å', 'É', 'æ',
        'Æ', 'ô', 'ö', 'ò', 'û', 'ù', 'ÿ', 'Ö', 'Ü', '¢', '£', '¥', '₧', 'ƒ', 'á', 'í', 'ó', 'ú',
        'ñ', 'Ñ', 'ª', 'º', '¿', '⌐', '¬', '½', '¼', '¡', '«', '»', '░', '▒', '▓', '│', '┤', '╡',
        '╢', '╖', '╕', '╣', '║', '╗', '╝', '╜', '╛', '┐', '└', '┴', '┬', '├', '─', '┼', '╞', '╟',
        '╚', '╔', '╩', '╦', '╠', '═', '╬', '╧', '╨', '╤', '╥', '╙', '╘', '╒', '╓', '╫', '╪', '┘',
        '┌', '█', '▄', '▌', '▐', '▀', 'α', 'ß', 'Γ', 'π', 'Σ', 'σ', 'µ', 'τ', 'Φ', 'Θ', 'Ω', 'δ',
        '∞', 'φ', 'ε', '∩', '≡', '±', '≥', '≤', '⌠', '⌡', '÷', '≈', '°', '∙', '·', '√', 'ⁿ', '²',
        '■', '\u{a0}',
    ];

    bytes
        .iter()
        .map(|byte| {
            if *byte < 0x80 {
                char::from(*byte)
            } else {
                HIGH[usize::from(*byte) - 0x80]
            }
        })
        .collect()
}

/// Reads one FAT entry, with the tight layout of the 12-bit table and the wide fields of 32-bit.
fn fat_value(fat: &mut FatCache, file: &mut File, volume: &Volume, cluster: u32) -> Result<u32> {
    let end = volume
        .fat_offset
        .checked_add(volume.fat_bytes)
        .ok_or_else(|| Error::Damaged("the FAT offset overflows".to_string()))?;
    match volume.fat_type {
        FatType::Fat12 => {
            let offset = volume
                .fat_offset
                .checked_add(u64::from(cluster) + u64::from(cluster) / 2)
                .ok_or_else(|| Error::Damaged("the FAT offset overflows".to_string()))?;
            if offset.checked_add(2).is_none_or(|at| at > end) {
                return Err(Error::Damaged(format!(
                    "the FAT has no entry for cluster {cluster}"
                )));
            }
            let mut bytes = [0u8; 2];
            fat.read(file, volume, offset, &mut bytes)?;
            let word = u16::from_le_bytes(bytes);
            Ok(if cluster & 1 == 0 {
                u32::from(word & 0x0FFF)
            } else {
                u32::from(word >> 4)
            })
        }
        FatType::Fat16 => {
            let offset = volume
                .fat_offset
                .checked_add(u64::from(cluster) * 2)
                .ok_or_else(|| Error::Damaged("the FAT offset overflows".to_string()))?;
            if offset.checked_add(2).is_none_or(|at| at > end) {
                return Err(Error::Damaged(format!(
                    "the FAT has no entry for cluster {cluster}"
                )));
            }
            let mut bytes = [0u8; 2];
            fat.read(file, volume, offset, &mut bytes)?;
            Ok(u32::from(u16::from_le_bytes(bytes)))
        }
        FatType::Fat32 => {
            let offset = volume
                .fat_offset
                .checked_add(u64::from(cluster) * 4)
                .ok_or_else(|| Error::Damaged("the FAT offset overflows".to_string()))?;
            if offset.checked_add(4).is_none_or(|at| at > end) {
                return Err(Error::Damaged(format!(
                    "the FAT has no entry for cluster {cluster}"
                )));
            }
            let mut bytes = [0u8; 4];
            fat.read(file, volume, offset, &mut bytes)?;
            Ok(u32::from_le_bytes(bytes) & FAT_HIGH_BITS)
        }
    }
}

/// The next cluster in a chain, `None` at its end, or an error when the entry is not a valid link.
fn next_cluster(
    fat: &mut FatCache,
    file: &mut File,
    volume: &Volume,
    cluster: u32,
) -> Result<Option<u32>> {
    let value = fat_value(fat, file, volume, cluster)?;
    let kind = volume.fat_type;
    if value == kind.bad()
        || (value >= kind.reserved() && value < kind.eoc())
        || value == 0
        || value == 1
    {
        return Err(Error::Damaged(format!(
            "cluster {cluster} points at the invalid FAT value {value:#x}"
        )));
    }
    if value >= kind.eoc() {
        return Ok(None);
    }
    let next = value;
    if !volume.valid_cluster(next) {
        return Err(Error::Damaged(format!(
            "cluster {cluster} points outside the volume at cluster {next}"
        )));
    }
    Ok(Some(next))
}

/// The byte offset of a data cluster, checking it is inside the volume's data area.
fn cluster_offset(volume: &Volume, cluster: u32) -> Result<u64> {
    if !volume.valid_cluster(cluster) {
        return Err(Error::Damaged(format!(
            "cluster {cluster} is outside the volume"
        )));
    }
    let index = u64::from(cluster - 2);
    volume
        .data_offset
        .checked_add(
            index
                .checked_mul(volume.cluster_bytes)
                .ok_or_else(|| Error::Damaged("the cluster offset overflows".to_string()))?,
        )
        .filter(|offset| {
            offset
                .checked_add(volume.cluster_bytes)
                .is_some_and(|end| end <= volume.total_bytes)
        })
        .ok_or_else(|| Error::Damaged(format!("cluster {cluster} lies past the volume")))
}

fn read_cluster(file: &mut File, volume: &Volume, cluster: u32, bytes: &mut [u8]) -> Result<()> {
    let offset = cluster_offset(volume, cluster)?;
    read_at(file, offset, bytes)
}

/// Reads `bytes.len()` bytes at `offset`, calling an image that ends early damaged.
fn read_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => truncated(),
        _ => Error::Io(error),
    })
}

fn truncated() -> Error {
    Error::Damaged("the image ends before the data it describes".to_string())
}

/// The opened image: the index plus the file its members' clusters point into.
struct Fat {
    file: File,
    volume: Volume,
    entries: Vec<Entry>,
    members: Vec<Member>,
    fat: FatCache,
}

impl Fat {
    fn member(&self, index: usize) -> Result<Member> {
        self.members
            .get(index)
            .copied()
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))
    }
}

impl Archive for Fat {
    fn format(&self) -> Format {
        Format::Fat
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = self.member(index)?;
        if member.is_directory || member.size == 0 {
            return Ok(());
        }

        let cluster_bytes = self.volume.cluster_bytes;
        let mut visited = HashSet::new();
        let mut cluster = member.first_cluster;
        let mut remaining = member.size;
        let mut buffer = Vec::new();

        while remaining > 0 {
            if !visited.insert(cluster) {
                return Err(Error::Damaged(
                    "a member's cluster chain loops".to_string(),
                ));
            }
            let clusters = chain_run(
                &mut self.fat,
                &mut self.file,
                &self.volume,
                cluster,
                0,
                remaining,
                &mut visited,
            )?;
            let offset = cluster_offset(&self.volume, cluster)?;
            let take = usize::try_from(remaining.min(clusters * cluster_bytes))
                .expect("a bounded run fits memory");
            if buffer.len() < take {
                buffer.resize(take, 0);
            }
            read_at(&mut self.file, offset, &mut buffer[..take])?;
            out.write_all(&buffer[..take])?;
            remaining -= take as u64;
            if remaining > 0 {
                let last = (u64::from(cluster) + clusters - 1) as u32;
                cluster = next_cluster(&mut self.fat, &mut self.file, &self.volume, last)?
                    .ok_or_else(|| {
                        Error::Damaged(
                            "a member's cluster chain ends before its size".to_string(),
                        )
                    })?;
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
        if member.is_directory || member.size == 0 || offset >= member.size || len == 0 {
            return Ok(());
        }
        let len = u64::try_from(len).unwrap_or(u64::MAX);
        let mut left = len.min(member.size - offset);
        let cluster_bytes = self.volume.cluster_bytes;
        let skip = offset / cluster_bytes;
        let mut within = offset % cluster_bytes;
        let mut cluster = member.first_cluster;
        let mut visited = HashSet::new();

        // Walk to the cluster holding the range's first byte; a cycle or short chain is refused.
        for _ in 0..skip {
            if !visited.insert(cluster) {
                return Err(Error::Damaged(
                    "a member's cluster chain loops".to_string(),
                ));
            }
            cluster = next_cluster(&mut self.fat, &mut self.file, &self.volume, cluster)?
                .ok_or_else(|| {
                    Error::Damaged("a member's cluster chain ends before its size".to_string())
                })?;
        }
        if !visited.insert(cluster) {
            return Err(Error::Damaged(
                "a member's cluster chain loops".to_string(),
            ));
        }

        let mut buffer = Vec::new();
        while left > 0 {
            let clusters = chain_run(
                &mut self.fat,
                &mut self.file,
                &self.volume,
                cluster,
                within,
                left,
                &mut visited,
            )?;
            let start = cluster_offset(&self.volume, cluster)?;
            let available = clusters * cluster_bytes - within;
            let take = usize::try_from(left.min(available)).expect("a bounded run fits memory");
            if buffer.len() < take {
                buffer.resize(take, 0);
            }
            read_at(&mut self.file, start + within, &mut buffer[..take])?;
            out.write_all(&buffer[..take])?;
            left -= take as u64;
            within = 0;
            if left > 0 {
                let last = (u64::from(cluster) + clusters - 1) as u32;
                cluster = next_cluster(&mut self.fat, &mut self.file, &self.volume, last)?
                    .ok_or_else(|| {
                        Error::Damaged(
                            "a member's cluster chain ends before its size".to_string(),
                        )
                    })?;
                if !visited.insert(cluster) {
                    return Err(Error::Damaged(
                        "a member's cluster chain loops".to_string(),
                    ));
                }
            }
        }
        Ok(())
    }
}

/// Extends a contiguous physical run of clusters from `start` as far as the chain stays
/// consecutive and `needed` bytes (after skipping `within` bytes of the first cluster) require,
/// inserting each added cluster in `visited` and stopping before the run buffer cap.
fn chain_run(
    fat: &mut FatCache,
    file: &mut File,
    volume: &Volume,
    start: u32,
    within: u64,
    needed: u64,
    visited: &mut HashSet<u32>,
) -> Result<u64> {
    let cluster_bytes = volume.cluster_bytes;
    let cap = (MAX_CLUSTER_RUN_BYTES / cluster_bytes).max(1);
    let mut clusters = 1u64;
    while clusters * cluster_bytes - within < needed && clusters < cap {
        let last = (u64::from(start) + clusters - 1) as u32;
        match next_cluster(fat, file, volume, last)? {
            Some(next) => {
                if u64::from(next) == u64::from(start) + clusters {
                    if !visited.insert(next) {
                        return Err(Error::Damaged(
                            "a member's cluster chain loops".to_string(),
                        ));
                    }
                    clusters += 1;
                } else {
                    break;
                }
            }
            None => {
                return Err(Error::Damaged(
                    "a member's cluster chain ends before its size".to_string(),
                ));
            }
        }
    }
    Ok(clusters)
}
