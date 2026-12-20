//! Ext2/Ext3/Ext4 filesystem images, exposed as their files and folders.
//!
//! Ext keeps one superblock in the second 1 KiB of the image, a table of block-group descriptors
//! right after it, and an inode table per group. Directory data is a chain of records with
//! lengths, so a tree can be walked without an index; a large directory may be an htree, whose
//! root block hides its index after `.` and `..`, while all the real names remain in the leaf
//! blocks that the directory inode lists linearly.
//!
//! File data comes from one of two block maps. Classic ext2 and ext3 inodes hold direct and
//! single/double/triple-indirect 32-bit pointers; ext4 inodes with the extents flag hold a
//! compact tree of logical-to-physical runs, including unwritten runs that read back as zeroes.
//! Both maps resolve to runs of filesystem blocks here, so extraction and random reads skip holes
//! without materialising a whole member.

use std::collections::{HashMap, HashSet};
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// Where the superblock starts, and how much room it takes.
const SUPERBLOCK_OFFSET: u64 = 1024;
const SUPERBLOCK_SIZE: usize = 1024;
/// The little-endian magic at superblock offset 56.
const MAGIC: u16 = 0xEF53;

// Incompatible feature bits: the ones this reader understands, and the ones it refuses by name.
const INCOMPAT_COMPRESSION: u32 = 0x0001;
const INCOMPAT_FILETYPE: u32 = 0x0002;
const INCOMPAT_RECOVER: u32 = 0x0004;
const INCOMPAT_JOURNAL_DEV: u32 = 0x0008;
const INCOMPAT_META_BG: u32 = 0x0010;
const INCOMPAT_EXTENTS: u32 = 0x0040;
const INCOMPAT_64BIT: u32 = 0x0080;
const INCOMPAT_MMP: u32 = 0x0100;
const INCOMPAT_FLEX_BG: u32 = 0x0200;
const INCOMPAT_EA_INODE: u32 = 0x0400;
const INCOMPAT_DIRDATA: u32 = 0x1000;
const INCOMPAT_CSUM_SEED: u32 = 0x2000;
const INCOMPAT_LARGEDIR: u32 = 0x4000;
const INCOMPAT_INLINE_DATA: u32 = 0x8000;
const INCOMPAT_ENCRYPT: u32 = 0x10000;
const INCOMPAT_CASEFOLD: u32 = 0x20000;

const SUPPORTED_INCOMPAT: u32 = INCOMPAT_FILETYPE
    | INCOMPAT_EXTENTS
    | INCOMPAT_64BIT
    | INCOMPAT_MMP
    | INCOMPAT_FLEX_BG
    | INCOMPAT_EA_INODE
    | INCOMPAT_CSUM_SEED
    | INCOMPAT_LARGEDIR
    | INCOMPAT_INLINE_DATA
    | INCOMPAT_CASEFOLD;

/// `RO_COMPAT_BIGALLOC`: clusters replace blocks, so the block map below would be wrong.
const RO_COMPAT_BIGALLOC: u32 = 0x0200;

// Inode mode type bits, and the modes this reader distinguishes.
const MODE_TYPE_MASK: u16 = 0o170000;
const MODE_FIFO: u16 = 0o010000;
const MODE_CHARACTER: u16 = 0o020000;
const MODE_DIRECTORY: u16 = 0o040000;
const MODE_BLOCK: u16 = 0o060000;
const MODE_REGULAR: u16 = 0o100000;
const MODE_SYMLINK: u16 = 0o120000;
const MODE_SOCKET: u16 = 0o140000;

// Inode flags that change how the inode's bytes must be read.
const INODE_FLAG_COMPR: u32 = 0x0000_0004;
const INODE_FLAG_ENCRYPT: u32 = 0x0000_0800;
const INODE_FLAG_EXTENTS: u32 = 0x0008_0000;
const INODE_FLAG_INLINE_DATA: u32 = 0x1000_0000;

/// Extent tree header magic, little-endian.
const EXTENT_MAGIC: u16 = 0xF30A;
/// An extent length at or below this is initialised; above it, the length is stored minus this.
const EXTENT_MAX_LEN: u16 = 32768;
const EXTENT_DEPTH_LIMIT: u16 = 8;

/// How deep the directory tree may nest before the image is assumed to loop on itself.
const DEPTH_LIMIT: usize = 64;
/// The longest directory listing this reader will walk.
const DIRECTORY_LIMIT: u64 = 256 << 20;
/// How much of a file is read at once while streaming.
const COPY_CHUNK: usize = 64 * 1024;
/// A fast symlink's target lives in the 60 bytes of `i_block`.
const FAST_SYMLINK_LIMIT: u64 = 60;

fn le16(bytes: &[u8], at: usize) -> u16 {
    u16::from_le_bytes(bytes[at..at + 2].try_into().expect("two bytes"))
}

fn le32(bytes: &[u8], at: usize) -> u32 {
    u32::from_le_bytes(bytes[at..at + 4].try_into().expect("four bytes"))
}

/// Whether the first bytes of a file carry a valid-looking ext superblock at offset 1024.
pub fn looks_like(head: &[u8]) -> bool {
    if head.len() < 1024 + SUPERBLOCK_SIZE {
        return false;
    }
    let sb = &head[1024..1024 + SUPERBLOCK_SIZE];
    if le16(sb, 56) != MAGIC {
        return false;
    }
    let log = le32(sb, 24);
    if log > 6 {
        return false;
    }
    let block_size = 1024u64 << log;
    let revision = le32(sb, 76);
    if revision > 1 {
        return false;
    }
    let inodes_count = le32(sb, 0);
    if inodes_count == 0 {
        return false;
    }

    let incompat = le32(sb, 96);
    let is_64bit = incompat & INCOMPAT_64BIT != 0;
    let blocks_count = if is_64bit {
        u64::from(le32(sb, 4)) | (u64::from(le32(sb, 320)) << 32)
    } else {
        u64::from(le32(sb, 4))
    };
    if blocks_count == 0 {
        return false;
    }
    let first_data = u64::from(le32(sb, 20));
    let expected_first = u64::from(block_size == 1024);
    if first_data != expected_first || first_data >= blocks_count {
        return false;
    }
    let blocks_per_group = le32(sb, 32);
    let inodes_per_group = le32(sb, 40);
    if blocks_per_group == 0 || inodes_per_group == 0 {
        return false;
    }
    let capacity = block_size.saturating_mul(8);
    if u64::from(blocks_per_group) > capacity || u64::from(inodes_per_group) > capacity {
        return false;
    }
    let inode_size = if revision == 0 {
        128
    } else {
        u64::from(le16(sb, 88))
    };
    if inode_size < 128 || !inode_size.is_power_of_two() || inode_size > block_size {
        return false;
    }
    if is_64bit {
        let desc_size = u64::from(le16(sb, 254));
        if desc_size < 64 || !desc_size.is_power_of_two() || desc_size > block_size {
            return false;
        }
    }
    let groups = (blocks_count - first_data).div_ceil(u64::from(blocks_per_group));
    let inode_groups = u64::from(inodes_count).div_ceil(u64::from(inodes_per_group));
    if inode_groups > groups {
        return false;
    }
    true
}

/// The geometry parsed from the superblock.
struct Superblock {
    block_size: u64,
    blocks_count: u64,
    inodes_count: u32,
    inodes_per_group: u32,
    inode_size: usize,
    desc_size: usize,
    group_count: u64,
    gdt_offset: u64,
    is_64bit: bool,
    has_filetype: bool,
    large_dir: bool,
}

impl Superblock {
    fn parse(sb: &[u8], image_length: u64) -> Result<Self> {
        if le16(sb, 56) != MAGIC {
            return Err(Error::Damaged(
                "the superblock does not carry the ext magic".to_string(),
            ));
        }
        let log = le32(sb, 24);
        if log > 6 {
            return Err(Error::Damaged(format!(
                "the ext block size exponent {log} is out of range"
            )));
        }
        let block_size = 1024u64 << log;
        let revision = le32(sb, 76);
        if revision > 1 {
            return Err(Error::Unsupported(format!(
                "ext filesystem revision {revision}"
            )));
        }
        let inode_size = if revision == 0 {
            128
        } else {
            usize::from(le16(sb, 88))
        };
        if inode_size < 128 || !inode_size.is_power_of_two() || inode_size as u64 > block_size {
            return Err(Error::Damaged(format!(
                "the inode size {inode_size} does not fit the ext block size"
            )));
        }

        // Compat features are advisory by definition; an older reader may ignore every one of
        // them. The ones that decide how bytes are stored are in incompat and ro_compat.
        let _compat = le32(sb, 92);
        let incompat = le32(sb, 96);
        for (flag, what) in [
            (INCOMPAT_COMPRESSION, "a compressed ext filesystem"),
            (INCOMPAT_RECOVER, "an ext filesystem that needs journal recovery"),
            (INCOMPAT_JOURNAL_DEV, "an ext journal device"),
            (INCOMPAT_META_BG, "ext meta block groups"),
            (INCOMPAT_DIRDATA, "ext directory data blocks"),
            (INCOMPAT_ENCRYPT, "an encrypted ext4 filesystem"),
        ] {
            if incompat & flag != 0 {
                return Err(Error::Unsupported(what.to_string()));
            }
        }
        let unknown = incompat & !SUPPORTED_INCOMPAT;
        if unknown != 0 {
            return Err(Error::Unsupported(format!(
                "ext incompatible features {unknown:#x}"
            )));
        }
        let ro_compat = le32(sb, 100);
        if ro_compat & RO_COMPAT_BIGALLOC != 0 {
            return Err(Error::Unsupported(
                "an ext filesystem with bigalloc clusters".to_string(),
            ));
        }

        let is_64bit = incompat & INCOMPAT_64BIT != 0;
        let desc_size = if is_64bit {
            let size = usize::from(le16(sb, 254));
            if size < 64 || !size.is_power_of_two() || size as u64 > block_size {
                return Err(Error::Damaged(format!(
                    "the group descriptor size {size} is invalid"
                )));
            }
            size
        } else {
            32
        };

        let inodes_count = le32(sb, 0);
        if inodes_count == 0 {
            return Err(Error::Damaged(
                "the superblock reports no inodes".to_string(),
            ));
        }
        let blocks_count = if is_64bit {
            u64::from(le32(sb, 4)) | (u64::from(le32(sb, 320)) << 32)
        } else {
            u64::from(le32(sb, 4))
        };
        if blocks_count == 0 {
            return Err(Error::Damaged(
                "the superblock reports no blocks".to_string(),
            ));
        }
        let first_data_block = le32(sb, 20);
        let expected_first = u32::from(block_size == 1024);
        if first_data_block != expected_first {
            return Err(Error::Damaged(format!(
                "the first data block {first_data_block} does not match the block size"
            )));
        }
        if u64::from(first_data_block) >= blocks_count {
            return Err(Error::Damaged(
                "the first data block lies outside the filesystem".to_string(),
            ));
        }
        let blocks_per_group = le32(sb, 32);
        let inodes_per_group = le32(sb, 40);
        if blocks_per_group == 0 || inodes_per_group == 0 {
            return Err(Error::Damaged(
                "a block group has no blocks or no inodes".to_string(),
            ));
        }
        let capacity = block_size * 8;
        if u64::from(blocks_per_group) > capacity || u64::from(inodes_per_group) > capacity {
            return Err(Error::Damaged(
                "a block group exceeds what one bitmap block can address".to_string(),
            ));
        }
        let group_count = (blocks_count - u64::from(first_data_block))
            .div_ceil(u64::from(blocks_per_group));
        let inode_groups = u64::from(inodes_count).div_ceil(u64::from(inodes_per_group));
        if inode_groups > group_count {
            return Err(Error::Damaged(
                "the inode count needs more groups than the image has".to_string(),
            ));
        }
        let gdt_offset = u64::from(first_data_block + 1)
            .checked_mul(block_size)
            .ok_or_else(|| Error::Damaged("the descriptor table offset overflows".to_string()))?;
        let gdt_bytes = group_count
            .checked_mul(desc_size as u64)
            .ok_or_else(|| Error::Damaged("the descriptor table size overflows".to_string()))?;
        let gdt_end = gdt_offset
            .checked_add(gdt_bytes)
            .ok_or_else(|| Error::Damaged("the descriptor table offset overflows".to_string()))?;
        if gdt_end > image_length {
            return Err(Error::Damaged(
                "the group descriptor table runs past the image".to_string(),
            ));
        }
        let filesystem_bytes = blocks_count
            .checked_mul(block_size)
            .ok_or_else(|| Error::Damaged("the filesystem size overflows".to_string()))?;
        if filesystem_bytes > image_length {
            return Err(Error::Damaged(
                "the image is shorter than its filesystem".to_string(),
            ));
        }

        Ok(Self {
            block_size,
            blocks_count,
            inodes_count,
            inodes_per_group,
            inode_size,
            desc_size,
            group_count,
            gdt_offset,
            is_64bit,
            has_filetype: incompat & INCOMPAT_FILETYPE != 0,
            large_dir: incompat & INCOMPAT_LARGEDIR != 0,
        })
    }
}

/// The image file and the geometry every read needs.
struct Fs {
    file: File,
    length: u64,
    sb: Superblock,
    inode_tables: HashMap<u32, u64>,
}

impl Fs {
    fn read_at(&mut self, offset: u64, bytes: &mut [u8]) -> Result<()> {
        read_exact_at(&mut self.file, self.length, offset, bytes)
    }

    fn read_block(&mut self, block: u64, bytes: &mut [u8]) -> Result<()> {
        if block >= self.sb.blocks_count {
            return Err(Error::Damaged(format!(
                "block {block} lies outside the filesystem"
            )));
        }
        let offset = block
            .checked_mul(self.sb.block_size)
            .ok_or_else(|| Error::Damaged("a block offset overflows".to_string()))?;
        self.read_at(offset, bytes)
    }

    /// The inode table's first block in `group`, read from its group descriptor and cached.
    fn inode_table(&mut self, group: u32) -> Result<u64> {
        if let Some(&table) = self.inode_tables.get(&group) {
            return Ok(table);
        }
        if u64::from(group) >= self.sb.group_count {
            return Err(Error::Damaged(format!(
                "inode block group {group} does not exist"
            )));
        }
        let descriptor_offset = self
            .sb
            .gdt_offset
            .checked_add(
                u64::from(group)
                    .checked_mul(self.sb.desc_size as u64)
                    .ok_or_else(|| {
                        Error::Damaged("a descriptor offset overflows".to_string())
                    })?,
            )
            .ok_or_else(|| Error::Damaged("a descriptor offset overflows".to_string()))?;
        let mut descriptor = vec![0u8; self.sb.desc_size];
        self.read_at(descriptor_offset, &mut descriptor)?;
        let low = u64::from(le32(&descriptor, 8));
        let high = if self.sb.is_64bit && self.sb.desc_size >= 64 {
            u64::from(le32(&descriptor, 40))
        } else {
            0
        };
        let table = low | (high << 32);
        if table == 0 || table >= self.sb.blocks_count {
            return Err(Error::Damaged(format!(
                "the inode table of block group {group} lies outside the filesystem"
            )));
        }
        self.inode_tables.insert(group, table);
        Ok(table)
    }

    fn inode(&mut self, number: u32) -> Result<Inode> {
        if number == 0 || number > self.sb.inodes_count {
            return Err(Error::Damaged(format!(
                "inode number {number} lies outside the filesystem"
            )));
        }
        let zero_based = u64::from(number - 1);
        let per_group = u64::from(self.sb.inodes_per_group);
        let group = u32::try_from(zero_based / per_group)
            .map_err(|_| Error::Damaged(format!("inode {number} has no block group")))?;
        let index = zero_based % per_group;
        let table = self.inode_table(group)?;
        let table_offset = table
            .checked_mul(self.sb.block_size)
            .ok_or_else(|| Error::Damaged("the inode table offset overflows".to_string()))?;
        let within = index
            .checked_mul(self.sb.inode_size as u64)
            .ok_or_else(|| Error::Damaged("an inode offset overflows".to_string()))?;
        let offset = table_offset
            .checked_add(within)
            .ok_or_else(|| Error::Damaged("an inode offset overflows".to_string()))?;
        let mut raw = [0u8; 128];
        self.read_at(offset, &mut raw)?;
        Inode::parse(number, &raw, self.sb.large_dir)
    }
}

/// One inode: the metadata the index needs, plus the block-map bytes kept for extraction.
#[derive(Clone)]
struct Inode {
    mode: u16,
    size: u64,
    mtime: u32,
    ctime: u32,
    flags: u32,
    /// Allocated blocks, in 512-byte sectors in the image style; zero marks a fast symlink.
    blocks: u64,
    raw: [u8; 60],
}

impl Inode {
    fn parse(number: u32, raw: &[u8; 128], large_dir: bool) -> Result<Self> {
        let mode = le16(raw, 0);
        let kind = mode & MODE_TYPE_MASK;
        if !matches!(
            kind,
            MODE_FIFO | MODE_CHARACTER | MODE_DIRECTORY | MODE_BLOCK | MODE_REGULAR | MODE_SYMLINK | MODE_SOCKET
        ) {
            return Err(Error::Damaged(format!(
                "inode {number} has no recognised file type"
            )));
        }
        let size_lo = le32(raw, 4);
        let ctime = le32(raw, 12);
        let mtime = le32(raw, 16);
        let blocks_lo = le32(raw, 28);
        let flags = le32(raw, 32);
        let blocks_hi = le16(raw, 116);
        let blocks = u64::from(blocks_lo) | (u64::from(blocks_hi) << 32);
        let size_hi = le32(raw, 108);
        let size = if kind == MODE_REGULAR || (kind == MODE_DIRECTORY && large_dir) {
            u64::from(size_lo) | (u64::from(size_hi) << 32)
        } else {
            u64::from(size_lo)
        };
        let mut block = [0u8; 60];
        block.copy_from_slice(&raw[40..100]);
        Ok(Self {
            mode,
            size,
            mtime,
            ctime,
            flags,
            blocks,
            raw: block,
        })
    }

    fn kind(&self) -> u16 {
        self.mode & MODE_TYPE_MASK
    }

    fn is_directory(&self) -> bool {
        self.kind() == MODE_DIRECTORY
    }

    /// The modification time in Unix milliseconds, falling back to the change time when a
    /// tool left the modification time at the epoch.
    fn modified(&self) -> Option<i64> {
        let seconds = if self.mtime != 0 { self.mtime } else { self.ctime };
        (seconds != 0).then(|| i64::from(seconds) * 1000)
    }

    fn unsupported_storage(&self) -> Option<&'static str> {
        if self.flags & INODE_FLAG_INLINE_DATA != 0 {
            Some("ext4 inline data")
        } else if self.flags & INODE_FLAG_ENCRYPT != 0 {
            Some("ext4 encryption")
        } else if self.flags & INODE_FLAG_COMPR != 0 {
            Some("ext compression")
        } else {
            None
        }
    }
}

/// A contiguous run of logical blocks stored at a contiguous physical location.
#[derive(Clone, Copy)]
struct Run {
    logical: u64,
    len: u64,
    physical: u64,
    unwritten: bool,
}

/// Collects runs in logical order, rejecting overlaps and merging adjacent stored runs.
struct RunList {
    runs: Vec<Run>,
}

impl RunList {
    fn new() -> Self {
        Self { runs: Vec::new() }
    }

    fn push(&mut self, logical: u64, len: u64, physical: u64, unwritten: bool) -> Result<()> {
        if len == 0 {
            return Err(Error::Damaged(
                "a block map carries a zero-length run".to_string(),
            ));
        }
        let end = logical
            .checked_add(len)
            .ok_or_else(|| Error::Damaged("a logical block range overflows".to_string()))?;
        if let Some(last) = self.runs.last_mut() {
            let last_end = last.logical + last.len;
            if logical < last_end {
                return Err(Error::Damaged(
                    "a block map's runs overlap or run backwards".to_string(),
                ));
            }
            if logical == last_end
                && !unwritten
                && !last.unwritten
                && last.physical.checked_add(last.len) == Some(physical)
            {
                last.len = end - last.logical;
                return Ok(());
            }
        }
        self.runs.push(Run {
            logical,
            len,
            physical,
            unwritten,
        });
        Ok(())
    }
}

/// Resolves an inode's block map into logical runs.
fn resolve_runs(fs: &mut Fs, inode: &Inode) -> Result<Vec<Run>> {
    let mut runs = RunList::new();
    if inode.flags & INODE_FLAG_EXTENTS != 0 {
        let mut visited = HashSet::new();
        parse_extent_node(fs, &inode.raw, None, &mut visited, &mut runs)?;
    } else {
        resolve_indirect(fs, inode, &mut runs)?;
    }
    Ok(runs.runs)
}

/// Reads an extent tree node: a leaf adds runs, an index descends into its children.
fn parse_extent_node(
    fs: &mut Fs,
    node: &[u8],
    expected_depth: Option<u16>,
    visited: &mut HashSet<u64>,
    runs: &mut RunList,
) -> Result<()> {
    if node.len() < 12 {
        return Err(Error::Damaged(
            "an extent node is shorter than its header".to_string(),
        ));
    }
    if le16(node, 0) != EXTENT_MAGIC {
        return Err(Error::Damaged(
            "an extent tree carries the wrong magic".to_string(),
        ));
    }
    let entries = usize::from(le16(node, 2));
    let max = usize::from(le16(node, 4));
    let depth = le16(node, 6);
    if max > (node.len() - 12) / 12 || entries > max {
        return Err(Error::Damaged(
            "an extent header's entry count is out of range".to_string(),
        ));
    }
    if depth > EXTENT_DEPTH_LIMIT {
        return Err(Error::Damaged(
            "an extent tree nests too deeply".to_string(),
        ));
    }
    if let Some(expected) = expected_depth {
        if depth != expected {
            return Err(Error::Damaged(
                "an extent index points at a node of the wrong depth".to_string(),
            ));
        }
    }
    if depth == 0 {
        for index in 0..entries {
            let entry = &node[12 + index * 12..12 + (index + 1) * 12];
            let logical = u64::from(le32(entry, 0));
            let raw_len = le16(entry, 4);
            if raw_len == 0 {
                return Err(Error::Damaged("an extent has zero length".to_string()));
            }
            let (len, unwritten) = if raw_len <= EXTENT_MAX_LEN {
                (u64::from(raw_len), false)
            } else {
                (u64::from(raw_len - EXTENT_MAX_LEN), true)
            };
            let physical = (u64::from(le16(entry, 6)) << 32) | u64::from(le32(entry, 8));
            let end = physical
                .checked_add(len)
                .ok_or_else(|| Error::Damaged("an extent's block range overflows".to_string()))?;
            if physical == 0 || end > fs.sb.blocks_count {
                return Err(Error::Damaged(
                    "an extent points outside the filesystem".to_string(),
                ));
            }
            runs.push(logical, len, physical, unwritten)?;
        }
    } else {
        for index in 0..entries {
            let entry = &node[12 + index * 12..12 + (index + 1) * 12];
            let child = (u64::from(le16(entry, 8)) << 32) | u64::from(le32(entry, 4));
            if child == 0 || child >= fs.sb.blocks_count {
                return Err(Error::Damaged(
                    "an extent index points outside the filesystem".to_string(),
                ));
            }
            if !visited.insert(child) {
                return Err(Error::Damaged(
                    "an extent tree loops back on itself".to_string(),
                ));
            }
            let mut block = vec![0u8; fs.sb.block_size as usize];
            fs.read_block(child, &mut block)?;
            parse_extent_node(fs, &block, Some(depth - 1), visited, runs)?;
        }
    }
    Ok(())
}

/// Bounds how many metadata and data block pointers an indirect tree may expand, so a small
/// image that repeats a pointer block cannot make the walk explode.
struct BlockBudget {
    reads: u64,
    leaves: u64,
    limit: u64,
}

fn resolve_indirect(fs: &mut Fs, inode: &Inode, runs: &mut RunList) -> Result<()> {
    let pointer_count = fs.sb.block_size / 4;
    let mut budget = BlockBudget {
        reads: 0,
        leaves: 0,
        limit: fs.sb.blocks_count,
    };
    let raw = &inode.raw;
    for slot in 0..12 {
        let pointer = u64::from(le32(raw, slot * 4));
        if pointer != 0 {
            push_indirect_leaf(fs.sb.blocks_count, pointer, slot as u64, &mut budget, runs)?;
        }
    }
    let single = u64::from(le32(raw, 12 * 4));
    if single != 0 {
        walk_indirect(
            fs,
            single,
            12,
            1,
            pointer_count,
            &mut budget,
            runs,
        )?;
    }
    let double = u64::from(le32(raw, 13 * 4));
    if double != 0 {
        let base = 12u64
            .checked_add(pointer_count)
            .ok_or_else(|| Error::Damaged("an indirect block range overflows".to_string()))?;
        walk_indirect(fs, double, base, 2, pointer_count, &mut budget, runs)?;
    }
    let triple = u64::from(le32(raw, 14 * 4));
    if triple != 0 {
        let base = pointer_count
            .checked_mul(pointer_count)
            .and_then(|square| square.checked_add(12 + pointer_count))
            .ok_or_else(|| Error::Damaged("an indirect block range overflows".to_string()))?;
        walk_indirect(fs, triple, base, 3, pointer_count, &mut budget, runs)?;
    }
    Ok(())
}

fn push_indirect_leaf(
    blocks_count: u64,
    physical: u64,
    logical: u64,
    budget: &mut BlockBudget,
    runs: &mut RunList,
) -> Result<()> {
    if physical == 0 || physical >= blocks_count {
        return Err(Error::Damaged(
            "an indirect block pointer lies outside the filesystem".to_string(),
        ));
    }
    budget.leaves = budget
        .leaves
        .checked_add(1)
        .ok_or_else(|| Error::Damaged("an indirect block tree is too large".to_string()))?;
    if budget.leaves > budget.limit {
        return Err(Error::Damaged(
            "an indirect block tree points at too many data blocks".to_string(),
        ));
    }
    runs.push(logical, 1, physical, false)
}

#[allow(clippy::too_many_arguments)]
fn walk_indirect(
    fs: &mut Fs,
    block: u64,
    base_logical: u64,
    level: u32,
    pointer_count: u64,
    budget: &mut BlockBudget,
    runs: &mut RunList,
) -> Result<()> {
    if block == 0 || block >= fs.sb.blocks_count {
        return Err(Error::Damaged(
            "an indirect block lies outside the filesystem".to_string(),
        ));
    }
    budget.reads = budget
        .reads
        .checked_add(1)
        .ok_or_else(|| Error::Damaged("an indirect block tree is too large".to_string()))?;
    if budget.reads > budget.limit {
        return Err(Error::Damaged(
            "an indirect block tree repeats too many metadata blocks".to_string(),
        ));
    }
    let mut table = vec![0u8; fs.sb.block_size as usize];
    fs.read_block(block, &mut table)?;
    if level == 1 {
        for index in 0..pointer_count {
            let pointer = u64::from(le32(&table, (index * 4) as usize));
            if pointer == 0 {
                continue;
            }
            let logical = base_logical
                .checked_add(index)
                .ok_or_else(|| Error::Damaged("a logical block overflows".to_string()))?;
            push_indirect_leaf(fs.sb.blocks_count, pointer, logical, budget, runs)?;
        }
    } else {
        let child_span = pointer_count
            .checked_pow(level - 1)
            .ok_or_else(|| Error::Damaged("an indirect block range overflows".to_string()))?;
        for index in 0..pointer_count {
            let pointer = u64::from(le32(&table, (index * 4) as usize));
            if pointer == 0 {
                continue;
            }
            let offset = index
                .checked_mul(child_span)
                .ok_or_else(|| Error::Damaged("a logical block overflows".to_string()))?;
            let child_base = base_logical
                .checked_add(offset)
                .ok_or_else(|| Error::Damaged("a logical block overflows".to_string()))?;
            walk_indirect(
                fs,
                pointer,
                child_base,
                level - 1,
                pointer_count,
                budget,
                runs,
            )?;
        }
    }
    Ok(())
}

/// Finds the run covering `logical`, if any.
fn run_at(runs: &[Run], logical: u64) -> Option<&Run> {
    let index = runs.partition_point(|run| run.logical + run.len <= logical);
    let run = runs.get(index)?;
    (logical >= run.logical && logical < run.logical + run.len).then_some(run)
}

fn decode_name(bytes: &[u8], codepage: Option<&'static encoding_rs::Encoding>) -> String {
    match codepage {
        Some(encoding) => encoding.decode(bytes).0.into_owned(),
        None => String::from_utf8_lossy(bytes).into_owned(),
    }
}

/// Parses every directory record in one filesystem block.
fn parse_directory_block(
    block: &[u8],
    directory: u32,
    has_filetype: bool,
    codepage: Option<&'static encoding_rs::Encoding>,
    children: &mut Vec<(u32, String)>,
) -> Result<()> {
    let mut at = 0usize;
    while at < block.len() {
        if at + 8 > block.len() {
            return Err(Error::Damaged(format!(
                "directory inode {directory} has a truncated entry"
            )));
        }
        let inode = le32(block, at);
        let rec_len = usize::from(le16(block, at + 4));
        if rec_len < 8 || rec_len % 4 != 0 || at + rec_len > block.len() {
            return Err(Error::Damaged(format!(
                "directory inode {directory} has an invalid entry length"
            )));
        }
        if inode == 0 {
            at += rec_len;
            continue;
        }
        let (name_len, file_type) = if has_filetype {
            (usize::from(block[at + 6]), block[at + 7])
        } else {
            (usize::from(le16(block, at + 6)), 0)
        };
        if has_filetype && file_type > 7 {
            return Err(Error::Damaged(format!(
                "directory inode {directory} has an invalid file type"
            )));
        }
        if name_len == 0 || 8 + name_len > rec_len {
            return Err(Error::Damaged(format!(
                "directory inode {directory} has an invalid name length"
            )));
        }
        let name = &block[at + 8..at + 8 + name_len];
        at += rec_len;
        if name == b"." || name == b".." {
            continue;
        }
        if name.contains(&b'/') || name.contains(&0) {
            return Err(Error::Damaged(format!(
                "directory inode {directory} has an invalid name"
            )));
        }
        children.push((inode, decode_name(name, codepage)));
    }
    Ok(())
}

/// Walks an image's tree before handing back the archive.
struct Walker {
    fs: Fs,
    codepage: Option<&'static encoding_rs::Encoding>,
    entries: Vec<Entry>,
    members: Vec<Member>,
    visited_dirs: HashSet<u32>,
}

impl Walker {
    fn new(fs: Fs, options: OpenOptions) -> Self {
        Self {
            fs,
            codepage: options.codepage,
            entries: Vec::new(),
            members: Vec::new(),
            visited_dirs: HashSet::new(),
        }
    }

    fn walk(&mut self) -> Result<()> {
        self.visited_dirs.insert(2);
        self.directory(2, "", 0)
    }

    fn directory(&mut self, number: u32, prefix: &str, depth: usize) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(Error::Damaged(
                "the directory tree nests too deeply".to_string(),
            ));
        }
        let inode = self.fs.inode(number)?;
        if !inode.is_directory() {
            return Err(Error::Damaged(format!(
                "inode {number} is not a directory"
            )));
        }
        if let Some(what) = inode.unsupported_storage() {
            return Err(Error::Unsupported(format!(
                "{what} in a directory is not supported"
            )));
        }
        let size = inode.size;
        if size == 0 {
            return Err(Error::Damaged(format!(
                "directory inode {number} has no data"
            )));
        }
        if size > DIRECTORY_LIMIT {
            return Err(Error::Damaged(format!(
                "directory inode {number} is too large to list"
            )));
        }
        let runs = resolve_runs(&mut self.fs, &inode)?;
        let block_size = self.fs.sb.block_size;
        let has_filetype = self.fs.sb.has_filetype;
        let blocks = size.div_ceil(block_size);
        let mut children = Vec::new();
        let mut buffer = vec![0u8; block_size as usize];
        for logical in 0..blocks {
            // A hole in a directory holds no records; skip it rather than reading zeroes as one.
            let Some(run) = run_at(&runs, logical) else {
                continue;
            };
            if run.unwritten {
                continue;
            }
            let remaining = size - logical * block_size;
            let length = remaining.min(block_size) as usize;
            let offset = run
                .physical
                .checked_add(logical - run.logical)
                .and_then(|block| block.checked_mul(block_size))
                .ok_or_else(|| Error::Damaged("a directory block offset overflows".to_string()))?;
            self.fs.read_at(offset, &mut buffer[..length])?;
            parse_directory_block(
                &buffer[..length],
                number,
                has_filetype,
                self.codepage,
                &mut children,
            )?;
        }
        for (child, name) in children {
            self.add_child(child, &name, prefix, depth)?;
        }
        Ok(())
    }

    fn add_child(&mut self, number: u32, name: &str, prefix: &str, depth: usize) -> Result<()> {
        let inode = self.fs.inode(number)?;
        let path = if prefix.is_empty() {
            name.to_string()
        } else {
            format!("{prefix}/{name}")
        };
        match inode.kind() {
            MODE_DIRECTORY => {
                // A directory inode reachable twice (a hard-linked directory or a loop) is only
                // listed once; its children are not walked a second time.
                if !self.visited_dirs.insert(number) {
                    return Ok(());
                }
                self.push_entry(&path, &inode, true, 0, Member::empty());
                self.directory(number, &path, depth + 1)
            }
            MODE_REGULAR => {
                let content = match inode.unsupported_storage() {
                    Some(what) => Content::Unsupported(format!(
                        "{what} in a file is not supported"
                    )),
                    None => Content::Blocks(inode.clone()),
                };
                let size = inode.size;
                self.push_entry(&path, &inode, false, size, Member { content, runs: None });
                Ok(())
            }
            MODE_SYMLINK => {
                let content = match inode.unsupported_storage() {
                    Some(what) => Content::Unsupported(format!(
                        "{what} in a symlink is not supported"
                    )),
                    None if inode.blocks == 0 && inode.size <= FAST_SYMLINK_LIMIT => {
                        let length = inode.size as usize;
                        Content::Inline(inode.raw[..length].to_vec())
                    }
                    None => Content::Blocks(inode.clone()),
                };
                let size = inode.size;
                self.push_entry(&path, &inode, false, size, Member { content, runs: None });
                Ok(())
            }
            MODE_FIFO | MODE_CHARACTER | MODE_BLOCK | MODE_SOCKET => {
                // Device nodes and sockets carry no bytes; list them as empty entries.
                self.push_entry(&path, &inode, false, 0, Member::empty());
                Ok(())
            }
            _ => Err(Error::Damaged(format!(
                "inode {number} has an unknown file type"
            ))),
        }
    }

    fn push_entry(
        &mut self,
        name: &str,
        inode: &Inode,
        is_directory: bool,
        size: u64,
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
            encrypted: false,
            modified: inode.modified(),
            attributes: u32::from(inode.mode),
        });
        self.members.push(member);
    }
}

/// Where a member's bytes come from.
enum Content {
    Empty,
    Inline(Vec<u8>),
    Blocks(Inode),
    Unsupported(String),
}

struct Member {
    content: Content,
    /// The resolved block runs, filled on first access.
    runs: Option<Vec<Run>>,
}

impl Member {
    fn empty() -> Self {
        Self {
            content: Content::Empty,
            runs: None,
        }
    }
}

/// An opened ext image: its index and the file its blocks live in.
struct Ext {
    fs: Fs,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for Ext {
    fn format(&self) -> Format {
        Format::Ext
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

impl Ext {
    fn copy(&mut self, index: usize, start: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let Ext {
            fs,
            entries,
            members,
        } = self;
        let entry = entries
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        let size = entry.size;
        if start >= size {
            return Ok(());
        }
        let end = start.saturating_add(limit).min(size);
        let member = members
            .get_mut(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        let Member { content, runs } = member;
        match content {
            Content::Empty => Ok(()),
            Content::Inline(bytes) => {
                let from = usize::try_from(start)
                    .map_err(|_| Error::Damaged("an inline member offset overflows".to_string()))?;
                let to = usize::try_from(end)
                    .map_err(|_| Error::Damaged("an inline member offset overflows".to_string()))?;
                let slice = bytes.get(from..to).ok_or_else(|| {
                    Error::Damaged("an inline symlink is shorter than its size".to_string())
                })?;
                out.write_all(slice)?;
                Ok(())
            }
            Content::Unsupported(reason) => Err(Error::Unsupported(reason.clone())),
            Content::Blocks(inode) => {
                let runs = match runs {
                    Some(runs) => runs,
                    None => runs.insert(resolve_runs(fs, inode)?),
                };
                copy_runs(fs, runs, start, end, out)
            }
        }
    }
}

/// Streams the bytes in `[start, end)` from a resolved block map, filling holes with zeroes.
fn copy_runs(
    fs: &mut Fs,
    runs: &[Run],
    start: u64,
    end: u64,
    out: &mut dyn Write,
) -> Result<()> {
    if start >= end {
        return Ok(());
    }
    let block_size = fs.sb.block_size;
    let mut buffer = vec![0u8; COPY_CHUNK];
    let mut position = start;
    let mut index = runs.partition_point(|run| {
        run.logical
            .saturating_add(run.len)
            .saturating_mul(block_size)
            <= start
    });
    while position < end {
        let Some(run) = runs.get(index) else {
            write_zeros(out, end - position)?;
            break;
        };
        let run_start = run
            .logical
            .checked_mul(block_size)
            .ok_or_else(|| Error::Damaged("a run's byte offset overflows".to_string()))?;
        let run_end = run
            .logical
            .checked_add(run.len)
            .and_then(|block| block.checked_mul(block_size))
            .ok_or_else(|| Error::Damaged("a run's byte offset overflows".to_string()))?;
        if run_start >= end {
            write_zeros(out, end - position)?;
            break;
        }
        if run_start > position {
            let gap_end = run_start.min(end);
            write_zeros(out, gap_end - position)?;
            position = gap_end;
            if position >= end {
                break;
            }
        }
        if run_end > position {
            let take_end = run_end.min(end);
            let amount = take_end - position;
            if run.unwritten {
                write_zeros(out, amount)?;
            } else {
                let offset = run
                    .physical
                    .checked_mul(block_size)
                    .and_then(|base| base.checked_add(position - run_start))
                    .ok_or_else(|| Error::Damaged("a file block offset overflows".to_string()))?;
                copy_file_range(fs, offset, amount, &mut buffer, out)?;
            }
            position = take_end;
        }
        if position >= run_end {
            index += 1;
        }
    }
    Ok(())
}

fn copy_file_range(
    fs: &mut Fs,
    mut offset: u64,
    mut amount: u64,
    buffer: &mut [u8],
    out: &mut dyn Write,
) -> Result<()> {
    while amount > 0 {
        let take = amount.min(buffer.len() as u64) as usize;
        fs.read_at(offset, &mut buffer[..take])?;
        out.write_all(&buffer[..take])?;
        offset = offset
            .checked_add(take as u64)
            .ok_or_else(|| Error::Damaged("a file block offset overflows".to_string()))?;
        amount -= take as u64;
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

/// Reads exactly `bytes.len()` bytes at `offset`, calling an image that ends early damaged.
fn read_exact_at(file: &mut File, length: u64, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    let end = offset
        .checked_add(bytes.len() as u64)
        .ok_or_else(|| Error::Damaged("an offset runs past the address space".to_string()))?;
    if end > length {
        return Err(Error::Damaged(
            "the image ends before the data it describes".to_string(),
        ));
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            Error::Damaged("the image ends before the data it describes".to_string())
        }
        _ => Error::Io(error),
    })
}

/// Whether the superblock marks the filesystem encrypted without walking any directories.
pub fn probe_encryption(path: &Path, _options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let mut superblock = [0u8; SUPERBLOCK_SIZE];
    read_exact_at(&mut file, length, SUPERBLOCK_OFFSET, &mut superblock)?;
    if le16(&superblock, 56) != MAGIC {
        return Err(Error::Damaged(
            "an ext filesystem superblock has the wrong magic".to_string(),
        ));
    }

    Ok(le32(&superblock, 96) & INCOMPAT_ENCRYPT != 0)
}

/// Opens an ext image: read the superblock, walk the tree, keep the file for extracting.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let mut superblock = [0u8; SUPERBLOCK_SIZE];
    read_exact_at(&mut file, length, SUPERBLOCK_OFFSET, &mut superblock)?;
    let sb = Superblock::parse(&superblock, length)?;
    let fs = Fs {
        file,
        length,
        sb,
        inode_tables: HashMap::new(),
    };
    let mut walker = Walker::new(fs, options);
    walker.walk()?;
    Ok(Box::new(Ext {
        fs: walker.fs,
        entries: walker.entries,
        members: walker.members,
    }))
}
