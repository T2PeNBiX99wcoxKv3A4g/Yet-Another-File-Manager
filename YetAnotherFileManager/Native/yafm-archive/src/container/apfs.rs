//! APFS container/volume images, exposed as their files and folders.
//!
//! An APFS container starts with a checkpointable superblock (`NXSB`) that names the container
//! object map, the checkpoint descriptor area and the virtual OIDs of its volumes. The object
//! maps resolve those virtual OIDs to physical blocks; a volume superblock (`APSB`) then points at
//! the volume's own object map and the root of its file-system B-tree.
//!
//! This reader handles ordinary unencrypted, unsealed volumes: the newest valid superblock in the
//! checkpoint descriptor area is mounted, every volume's B-tree is walked, and inodes, directory
//! records, file extents and embedded symlink attributes are turned into archive entries.
//! Containers with one volume keep their original paths; containers with several volumes prefix
//! each volume's entries with its volume name (or `volume<N>` when unnamed). Unsupported volumes in
//! a multi-volume container are listed as unsupported members instead of being silently omitted.
//! Fusion, encrypted, sealed, compressed and dataless data are refused explicitly so no member ever
//! comes back with the wrong bytes.

use std::cmp::Ordering;
use std::collections::{HashMap, HashSet};
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The little-endian `NXSB` and `APSB` magic values.
const NX_MAGIC: u32 = 0x4253_584E;
const APFS_MAGIC: u32 = 0x4253_5041;

const OBJECT_TYPE_MASK: u32 = 0x0000_FFFF;
const OBJECT_TYPE_NX_SUPERBLOCK: u32 = 0x0000_0001;
const OBJECT_TYPE_BTREE: u32 = 0x0000_0002;
const OBJECT_TYPE_BTREE_NODE: u32 = 0x0000_0003;
const OBJECT_TYPE_OMAP: u32 = 0x0000_000B;
const OBJECT_TYPE_FS: u32 = 0x0000_000D;

const NX_INCOMPAT_VERSION1: u64 = 0x0000_0001;
const NX_INCOMPAT_VERSION2: u64 = 0x0000_0002;
const NX_INCOMPAT_FUSION: u64 = 0x0100;
const NX_SUPPORTED_INCOMPAT: u64 = NX_INCOMPAT_VERSION1 | NX_INCOMPAT_VERSION2;

const APFS_INCOMPAT_CASE_INSENSITIVE: u64 = 0x01;
const APFS_INCOMPAT_NORMALIZATION_INSENSITIVE: u64 = 0x08;
const APFS_INCOMPAT_INCOMPLETE_RESTORE: u64 = 0x10;
const APFS_INCOMPAT_SEALED_VOLUME: u64 = 0x20;
const APFS_SUPPORTED_INCOMPAT: u64 = 0x0F;

const APFS_FS_UNENCRYPTED: u64 = 0x01;

const MIN_BLOCK_SIZE: u64 = 4096;
const MAX_BLOCK_SIZE: u64 = 65536;

const OMAP_ENCRYPTING: u32 = 0x0000_0002;
const OMAP_DECRYPTING: u32 = 0x0000_0004;
const OMAP_KEYROLLING: u32 = 0x0000_0008;
const OMAP_TRANSITION_FLAGS: u32 = OMAP_ENCRYPTING | OMAP_DECRYPTING | OMAP_KEYROLLING;

const OMAP_VAL_DELETED: u32 = 0x0000_0001;
const OMAP_VAL_ENCRYPTED: u32 = 0x0000_0004;
const OMAP_VAL_NOHEADER: u32 = 0x0000_0008;

const BTREE_NODE_HEADER: usize = 56;
const BTREE_INFO_SIZE: usize = 40;
const BTNODE_ROOT: u16 = 0x0001;
const BTNODE_LEAF: u16 = 0x0002;
const BTNODE_FIXED_KV_SIZE: u16 = 0x0004;
const BTNODE_HASHED: u16 = 0x0008;
const BTNODE_NOHEADER: u16 = 0x0010;
const BTOFF_INVALID: u16 = 0xFFFF;

const OBJ_ID_MASK: u64 = 0x0FFF_FFFF_FFFF_FFFF;
const APFS_TYPE_INODE: u8 = 3;
const APFS_TYPE_XATTR: u8 = 4;
const APFS_TYPE_FILE_EXTENT: u8 = 8;
const APFS_TYPE_DIR_REC: u8 = 9;

const J_DREC_LEN_MASK: u32 = 0x0000_03FF;
const J_FILE_EXTENT_LEN_MASK: u64 = 0x00FF_FFFF_FFFF_FFFF;
const INODE_EXT_TYPE_DSTREAM: u8 = 8;

const XATTR_DATA_EMBEDDED: u16 = 0x0002;

const MODE_TYPE_MASK: u16 = 0o170000;
const MODE_FIFO: u16 = 0o010000;
const MODE_CHARACTER: u16 = 0o020000;
const MODE_DIRECTORY: u16 = 0o040000;
const MODE_BLOCK: u16 = 0o060000;
const MODE_REGULAR: u16 = 0o100000;
const MODE_SYMLINK: u16 = 0o120000;
const MODE_SOCKET: u16 = 0o140000;

const APFS_UF_COMPRESSED: u32 = 0x0000_0020;
const APFS_SF_DATALESS: u32 = 0x4000_0000;
const INODE_HAS_UNCOMPRESSED_SIZE: u64 = 0x0004_0000;

const ROOT_DIR_INO_NUM: u64 = 2;
const VOLUME_NAME_OFFSET: usize = 704;
const VOLUME_NAME_LEN: usize = 256;
const DEPTH_LIMIT: usize = 64;
const COPY_CHUNK: usize = 64 * 1024;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    (head.len() >= 36 && &head[32..36] == b"NXSB").then_some(Format::Apfs)
}

fn le16(bytes: &[u8], at: usize) -> u16 {
    bytes
        .get(at..)
        .and_then(|rest| rest.get(..2))
        .map(|b| u16::from_le_bytes([b[0], b[1]]))
        .unwrap_or(0)
}

fn le32(bytes: &[u8], at: usize) -> u32 {
    bytes
        .get(at..)
        .and_then(|rest| rest.get(..4))
        .map(|b| u32::from_le_bytes([b[0], b[1], b[2], b[3]]))
        .unwrap_or(0)
}

fn le64(bytes: &[u8], at: usize) -> u64 {
    bytes
        .get(at..)
        .and_then(|rest| rest.get(..8))
        .map(|b| u64::from_le_bytes([b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7]]))
        .unwrap_or(0)
}

/// APFS's Fletcher-64 checksum over the bytes after the object checksum field.
fn fletcher64(data: &[u8]) -> u64 {
    const MODULUS: u64 = 0xFFFF_FFFF;
    let mut sum1 = 0u64;
    let mut sum2 = 0u64;
    for chunk in data.chunks_exact(4) {
        let word = u64::from(u32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]));
        sum1 = (sum1 + word) % MODULUS;
        sum2 = (sum2 + sum1) % MODULUS;
    }
    let check1 = MODULUS - ((sum1 + sum2) % MODULUS);
    let check2 = MODULUS - ((sum1 + check1) % MODULUS);
    (check2 << 32) | check1
}

fn verify_object(block: &[u8]) -> Result<()> {
    if block.len() < 32 || block.len() % 4 != 0 {
        return Err(Error::Damaged(
            "an APFS object block is shorter than its header".to_string(),
        ));
    }
    let stored = le64(block, 0);
    if stored != fletcher64(&block[8..]) {
        return Err(Error::Damaged(
            "an APFS object block has a bad checksum".to_string(),
        ));
    }
    Ok(())
}

/// The image file plus the block geometry every physical read needs.
struct Disk {
    file: File,
    length: u64,
    block_size: u64,
    block_count: u64,
}

impl Disk {
    fn read_at(&mut self, offset: u64, bytes: &mut [u8]) -> Result<()> {
        read_exact_at(&mut self.file, self.length, offset, bytes)
    }

    fn read_block(&mut self, paddr: u64) -> Result<Vec<u8>> {
        if paddr >= self.block_count {
            return Err(Error::Damaged(format!(
                "APFS block {paddr} lies outside the container"
            )));
        }
        let offset = paddr
            .checked_mul(self.block_size)
            .ok_or_else(|| Error::Damaged("an APFS block offset overflows".to_string()))?;
        let mut block = vec![0u8; self.block_size as usize];
        self.read_at(offset, &mut block)?;
        Ok(block)
    }

    fn read_object(&mut self, paddr: u64) -> Result<Vec<u8>> {
        let block = self.read_block(paddr)?;
        verify_object(&block)?;
        Ok(block)
    }
}

/// One parsed container superblock.
#[derive(Clone)]
struct NxSuperblock {
    xid: u64,
    block_size: u64,
    block_count: u64,
    incompat: u64,
    xp_desc_base: u64,
    xp_desc_blocks: u32,
    omap_oid: u64,
    fs_oids: Vec<u64>,
}

impl NxSuperblock {
    fn parse(block: &[u8]) -> Result<Self> {
        if le32(block, 32) != NX_MAGIC {
            return Err(Error::Damaged(
                "an APFS container superblock has the wrong magic".to_string(),
            ));
        }
        if le32(block, 24) & OBJECT_TYPE_MASK != OBJECT_TYPE_NX_SUPERBLOCK {
            return Err(Error::Damaged(
                "an APFS container superblock has the wrong object type".to_string(),
            ));
        }
        let block_size = u64::from(le32(block, 36));
        if !(MIN_BLOCK_SIZE..=MAX_BLOCK_SIZE).contains(&block_size)
            || !block_size.is_power_of_two()
        {
            return Err(Error::Damaged(format!(
                "the APFS block size {block_size} is invalid"
            )));
        }
        if block.len() as u64 != block_size {
            return Err(Error::Damaged(
                "the APFS container superblock does not fill one block".to_string(),
            ));
        }
        let block_count = le64(block, 40);
        if block_count == 0 {
            return Err(Error::Damaged(
                "the APFS container reports no blocks".to_string(),
            ));
        }
        let omap_oid = le64(block, 160);
        if omap_oid == 0 {
            return Err(Error::Damaged(
                "the APFS container has no object map".to_string(),
            ));
        }
        let mut fs_oids = Vec::new();
        for index in 0..100 {
            let oid = le64(block, 184 + index * 8);
            if oid != 0 {
                fs_oids.push(oid);
            }
        }
        Ok(Self {
            xid: le64(block, 16),
            block_size,
            block_count,
            incompat: le64(block, 64),
            xp_desc_base: le64(block, 112),
            xp_desc_blocks: le32(block, 104),
            omap_oid,
            fs_oids,
        })
    }
}

#[derive(Clone, Copy)]
struct TreeInfo {
    key_size: usize,
    val_size: usize,
}

impl TreeInfo {
    fn from_root(block: &[u8]) -> Result<Self> {
        if block.len() < BTREE_NODE_HEADER + BTREE_INFO_SIZE {
            return Err(Error::Damaged(
                "an APFS B-tree root is shorter than its header".to_string(),
            ));
        }
        let info = &block[block.len() - BTREE_INFO_SIZE..];
        let node_size = le32(info, 4) as usize;
        if node_size != block.len() {
            return Err(Error::Damaged(format!(
                "the APFS B-tree node size {node_size} does not match the block size {}",
                block.len()
            )));
        }
        let key_size = le32(info, 8) as usize;
        let val_size = le32(info, 12) as usize;
        if key_size > block.len() || val_size > block.len() {
            return Err(Error::Damaged(
                "an APFS B-tree key or value size is too large".to_string(),
            ));
        }
        Ok(Self {
            key_size,
            val_size,
        })
    }
}

#[derive(Clone, Copy)]
struct BTreeEntry<'a> {
    key: &'a [u8],
    val: Option<&'a [u8]>,
}

/// A parsed node header and its table, borrowing the block it was read into.
struct BTreeNode<'a> {
    block: &'a [u8],
    level: u16,
    nkeys: usize,
    keys_start: usize,
    vals_start: usize,
    fixed: bool,
    leaf: bool,
    info: TreeInfo,
}

impl<'a> BTreeNode<'a> {
    fn parse(
        block: &'a [u8],
        info: TreeInfo,
        is_root: bool,
        expected_level: Option<u16>,
    ) -> Result<Self> {
        if block.len() < BTREE_NODE_HEADER + BTREE_INFO_SIZE {
            return Err(Error::Damaged(
                "an APFS B-tree node is shorter than its header".to_string(),
            ));
        }
        let object_type = le32(block, 24) & OBJECT_TYPE_MASK;
        if object_type != OBJECT_TYPE_BTREE && object_type != OBJECT_TYPE_BTREE_NODE {
            return Err(Error::Damaged(
                "an APFS B-tree node has the wrong object type".to_string(),
            ));
        }
        let flags = le16(block, 32);
        if flags & BTNODE_HASHED != 0 {
            return Err(Error::Unsupported(
                "hashed APFS B-tree nodes".to_string(),
            ));
        }
        if flags & BTNODE_NOHEADER != 0 {
            return Err(Error::Unsupported(
                "headerless APFS B-tree nodes".to_string(),
            ));
        }
        if ((flags & BTNODE_ROOT) != 0) != is_root {
            return Err(Error::Damaged(
                "an APFS B-tree node's root flag is wrong".to_string(),
            ));
        }
        let level = le16(block, 34);
        let leaf = flags & BTNODE_LEAF != 0;
        if leaf != (level == 0) {
            return Err(Error::Damaged(
                "an APFS B-tree node's leaf flag disagrees with its level".to_string(),
            ));
        }
        if level > DEPTH_LIMIT as u16 {
            return Err(Error::Damaged(
                "an APFS B-tree nests too deeply".to_string(),
            ));
        }
        if let Some(expected) = expected_level {
            if level != expected {
                return Err(Error::Damaged(
                    "an APFS B-tree child has the wrong level".to_string(),
                ));
            }
        }
        let nkeys = le32(block, 36) as usize;
        let table_off = usize::from(le16(block, 40));
        let table_len = usize::from(le16(block, 42));
        if table_off != 0 {
            return Err(Error::Damaged(
                "an APFS B-tree node's table does not start at zero".to_string(),
            ));
        }
        let fixed = flags & BTNODE_FIXED_KV_SIZE != 0;
        let entry_size = if fixed { 4 } else { 8 };
        let needed = nkeys
            .checked_mul(entry_size)
            .ok_or_else(|| Error::Damaged("an APFS B-tree entry table overflows".to_string()))?;
        if table_len < needed {
            return Err(Error::Damaged(
                "an APFS B-tree node's entry table is too small".to_string(),
            ));
        }
        let keys_start = BTREE_NODE_HEADER
            .checked_add(table_len)
            .ok_or_else(|| Error::Damaged("an APFS B-tree table length overflows".to_string()))?;
        let vals_start = if is_root {
            block
                .len()
                .checked_sub(BTREE_INFO_SIZE)
                .ok_or_else(|| Error::Damaged("an APFS B-tree root is too short".to_string()))?
        } else {
            block.len()
        };
        if keys_start > vals_start {
            return Err(Error::Damaged(
                "an APFS B-tree node's entry table overlaps its values".to_string(),
            ));
        }
        if fixed && (info.key_size == 0 || info.val_size == 0) {
            return Err(Error::Damaged(
                "an APFS B-tree node uses fixed keys without fixed sizes".to_string(),
            ));
        }
        Ok(Self {
            block,
            level,
            nkeys,
            keys_start,
            vals_start,
            fixed,
            leaf,
            info,
        })
    }

    fn entry(&self, index: usize) -> Result<BTreeEntry<'a>> {
        if index >= self.nkeys {
            return Err(Error::Damaged(
                "an APFS B-tree entry index is out of range".to_string(),
            ));
        }
        let entry_size = if self.fixed { 4 } else { 8 };
        let at = BTREE_NODE_HEADER
            .checked_add(
                index
                    .checked_mul(entry_size)
                    .ok_or_else(|| Error::Damaged("an APFS B-tree entry overflows".to_string()))?,
            )
            .ok_or_else(|| Error::Damaged("an APFS B-tree entry overflows".to_string()))?;
        if at + entry_size > self.keys_start || at + entry_size > self.block.len() {
            return Err(Error::Damaged(
                "an APFS B-tree entry lies outside its table".to_string(),
            ));
        }
        let (k_off, k_len, v_off, v_len) = if self.fixed {
            let k = usize::from(le16(self.block, at));
            let v = usize::from(le16(self.block, at + 2));
            let k_len = self.info.key_size;
            let v_len = if self.leaf { self.info.val_size } else { 8 };
            (k, k_len, v, v_len)
        } else {
            (
                usize::from(le16(self.block, at)),
                usize::from(le16(self.block, at + 2)),
                usize::from(le16(self.block, at + 4)),
                usize::from(le16(self.block, at + 6)),
            )
        };
        let key_start = self
            .keys_start
            .checked_add(k_off)
            .ok_or_else(|| Error::Damaged("an APFS B-tree key offset overflows".to_string()))?;
        let key_end = key_start
            .checked_add(k_len)
            .ok_or_else(|| Error::Damaged("an APFS B-tree key length overflows".to_string()))?;
        if key_end > self.vals_start {
            return Err(Error::Damaged(
                "an APFS B-tree key lies outside its node".to_string(),
            ));
        }
        let val = if v_off == usize::from(BTOFF_INVALID) {
            None
        } else {
            let val_start = self
                .vals_start
                .checked_sub(v_off)
                .ok_or_else(|| Error::Damaged("an APFS B-tree value offset overflows".to_string()))?;
            let val_end = val_start
                .checked_add(v_len)
                .ok_or_else(|| Error::Damaged("an APFS B-tree value length overflows".to_string()))?;
            if val_start < self.keys_start || val_end > self.vals_start {
                return Err(Error::Damaged(
                    "an APFS B-tree value lies outside its node".to_string(),
                ));
            }
            Some(&self.block[val_start..val_end])
        };
        Ok(BTreeEntry {
            key: &self.block[key_start..key_end],
            val,
        })
    }

    /// The last entry whose key is at or below `target`, in object-map key order.
    fn find_le_omap(&self, target: &[u8]) -> Result<Option<usize>> {
        let mut low = 0usize;
        let mut high = self.nkeys;
        let mut found = None;
        while low < high {
            let mid = low + (high - low) / 2;
            let entry = self.entry(mid)?;
            if entry.key.len() != 16 {
                return Err(Error::Damaged(
                    "an APFS object map key has the wrong length".to_string(),
                ));
            }
            let ordering = (le64(entry.key, 0), le64(entry.key, 8))
                .cmp(&(le64(target, 0), le64(target, 8)));
            match ordering {
                Ordering::Greater => high = mid,
                Ordering::Equal | Ordering::Less => {
                    found = Some(mid);
                    low = mid + 1;
                }
            }
        }
        Ok(found)
    }
}

#[derive(Clone, Copy)]
struct Omap {
    root: u64,
    xid: u64,
    info: TreeInfo,
}

#[derive(Clone, Copy)]
struct OmapValue {
    paddr: u64,
}

fn open_omap(disk: &mut Disk, paddr: u64, xid: u64, what: &str) -> Result<Omap> {
    let block = disk.read_object(paddr)?;
    if le32(&block, 24) & OBJECT_TYPE_MASK != OBJECT_TYPE_OMAP {
        return Err(Error::Damaged(format!(
            "the APFS {what} object map has the wrong object type"
        )));
    }
    let flags = le32(&block, 32);
    if flags & OMAP_TRANSITION_FLAGS != 0 {
        return Err(Error::Unsupported(format!(
            "a transitioning APFS {what} object map"
        )));
    }
    let root = le64(&block, 48);
    if root == 0 || root >= disk.block_count {
        return Err(Error::Damaged(format!(
            "the APFS {what} object map tree lies outside the container"
        )));
    }
    let root_block = disk.read_object(root)?;
    let info = TreeInfo::from_root(&root_block)?;
    let root_node = BTreeNode::parse(&root_block, info, true, None)?;
    if root_node.fixed && (info.key_size != 16 || info.val_size != 16) {
        return Err(Error::Damaged(format!(
            "the APFS {what} object map tree has fixed sizes {} and {}",
            info.key_size, info.val_size
        )));
    }
    Ok(Omap { root, xid, info })
}

fn omap_lookup(disk: &mut Disk, omap: &Omap, oid: u64) -> Result<Option<OmapValue>> {
    let mut target = [0u8; 16];
    target[..8].copy_from_slice(&oid.to_le_bytes());
    target[8..].copy_from_slice(&omap.xid.to_le_bytes());

    let mut paddr = omap.root;
    let mut expected_level = None;
    let mut visited = HashSet::new();
    loop {
        if !visited.insert(paddr) {
            return Err(Error::Damaged(
                "the APFS object map tree loops back on itself".to_string(),
            ));
        }
        let block = disk.read_object(paddr)?;
        let node = BTreeNode::parse(&block, omap.info, paddr == omap.root, expected_level)?;
        let Some(index) = node.find_le_omap(&target)? else {
            return Ok(None);
        };
        let entry = node.entry(index)?;
        if node.level == 0 {
            if le64(entry.key, 0) != oid {
                return Ok(None);
            }
            let Some(val) = entry.val else {
                return Ok(None);
            };
            if val.len() < 16 {
                return Err(Error::Damaged(
                    "an APFS object map value is too short".to_string(),
                ));
            }
            let flags = le32(val, 0);
            let target_paddr = le64(val, 8);
            if flags & OMAP_VAL_DELETED != 0 {
                return Ok(None);
            }
            if flags & OMAP_VAL_ENCRYPTED != 0 {
                return Err(Error::Unsupported(
                    "encrypted APFS metadata".to_string(),
                ));
            }
            if flags & OMAP_VAL_NOHEADER != 0 {
                return Err(Error::Unsupported(
                    "an APFS object without an object header".to_string(),
                ));
            }
            if target_paddr == 0 || target_paddr >= disk.block_count {
                return Err(Error::Damaged(
                    "an APFS object map entry points outside the container".to_string(),
                ));
            }
            return Ok(Some(OmapValue {
                paddr: target_paddr,
            }));
        }
        let Some(val) = entry.val else {
            return Err(Error::Damaged(
                "an APFS object map index entry has no child".to_string(),
            ));
        };
        if val.len() != 8 {
            return Err(Error::Damaged(
                "an APFS object map child pointer has the wrong length".to_string(),
            ));
        }
        let child = le64(val, 0);
        if child == 0 || child >= disk.block_count {
            return Err(Error::Damaged(
                "an APFS object map child lies outside the container".to_string(),
            ));
        }
        expected_level = Some(node.level - 1);
        paddr = child;
    }
}

#[derive(Clone)]
struct Inode {
    mode: u16,
    modified_ns: u64,
    size: u64,
    has_dstream: bool,
    uncompressed_size: u64,
    internal_flags: u64,
    bsd_flags: u32,
}

#[derive(Clone, Copy)]
struct Run {
    logical: u64,
    len: u64,
    physical: u64,
}

enum Symlink {
    Embedded(Vec<u8>),
    Stream,
}

#[derive(Default)]
struct TreeData {
    inodes: HashMap<u64, Inode>,
    children: HashMap<u64, Vec<(String, u64)>>,
    extents: HashMap<u64, Vec<Run>>,
    symlinks: HashMap<u64, Symlink>,
    compressed: HashSet<u64>,
}

struct ParseContext {
    block_size: u64,
    block_count: u64,
    container_bytes: u64,
    hashed_drec: bool,
}

impl TreeData {
    fn push(&mut self, key: &[u8], val: &[u8], ctx: &ParseContext) -> Result<()> {
        if key.len() < 8 {
            return Err(Error::Damaged(
                "an APFS file-system tree key is too short".to_string(),
            ));
        }
        let header = le64(key, 0);
        let id = header & OBJ_ID_MASK;
        let kind = (header >> 60) as u8;
        match kind {
            APFS_TYPE_INODE => self.push_inode(id, val),
            APFS_TYPE_DIR_REC => self.push_drec(id, key, val, ctx),
            APFS_TYPE_FILE_EXTENT => self.push_extent(id, key, val, ctx),
            APFS_TYPE_XATTR => self.push_xattr(id, key, val),
            _ => Ok(()),
        }
    }

    fn push_inode(&mut self, id: u64, val: &[u8]) -> Result<()> {
        if val.len() < 92 {
            return Err(Error::Damaged(
                "an APFS inode value is too short".to_string(),
            ));
        }
        let create = le64(val, 16);
        let modify = le64(val, 24);
        let change = le64(val, 32);
        let internal_flags = le64(val, 48);
        let bsd_flags = le32(val, 68);
        let mode = le16(val, 80);
        let uncompressed_size = le64(val, 84);
        let mut size = 0u64;
        let mut has_dstream = false;

        if val.len() > 92 {
            let xfields = &val[92..];
            if xfields.len() < 4 {
                return Err(Error::Damaged(
                    "an APFS inode's extended fields are truncated".to_string(),
                ));
            }
            let count = usize::from(le16(xfields, 0));
            let table_len = count
                .checked_mul(4)
                .and_then(|bytes| bytes.checked_add(4))
                .ok_or_else(|| {
                    Error::Damaged("an APFS inode's extended field table overflows".to_string())
                })?;
            if table_len > xfields.len() {
                return Err(Error::Damaged(
                    "an APFS inode's extended field table is truncated".to_string(),
                ));
            }
            let mut at = table_len;
            for index in 0..count {
                let field_at = 4 + index * 4;
                let kind = xfields[field_at];
                let field_len = usize::from(le16(xfields, field_at + 2));
                if at > xfields.len() {
                    return Err(Error::Damaged(
                        "an APFS inode's extended fields are truncated".to_string(),
                    ));
                }
                let end = at.checked_add(field_len).ok_or_else(|| {
                    Error::Damaged("an APFS inode's extended field overflows".to_string())
                })?;
                if end > xfields.len() {
                    return Err(Error::Damaged(
                        "an APFS inode's extended field data is truncated".to_string(),
                    ));
                }
                let field = &xfields[at..end];
                if kind == INODE_EXT_TYPE_DSTREAM {
                    if field_len < 40 {
                        return Err(Error::Damaged(
                            "an APFS inode's data stream field is too short".to_string(),
                        ));
                    }
                    size = le64(field, 0);
                    has_dstream = true;
                }
                at = at
                    .checked_add((field_len + 7) & !7)
                    .ok_or_else(|| {
                        Error::Damaged("an APFS inode's extended field overflows".to_string())
                    })?;
            }
        }

        if self.inodes.contains_key(&id) {
            return Err(Error::Damaged(format!(
                "the APFS file-system tree repeats inode {id}"
            )));
        }
        let modified_ns = [modify, change, create]
            .into_iter()
            .find(|&time| time != 0)
            .unwrap_or(0);
        self.inodes.insert(
            id,
            Inode {
                mode,
                modified_ns,
                size,
                has_dstream,
                uncompressed_size,
                internal_flags,
                bsd_flags,
            },
        );
        Ok(())
    }

    fn push_drec(&mut self, parent: u64, key: &[u8], val: &[u8], ctx: &ParseContext) -> Result<()> {
        if val.len() < 18 {
            return Err(Error::Damaged(
                "an APFS directory record value is too short".to_string(),
            ));
        }
        let child = le64(val, 0);
        let (name_len, name_at) = if ctx.hashed_drec {
            if key.len() < 12 {
                return Err(Error::Damaged(
                    "an APFS hashed directory record key is too short".to_string(),
                ));
            }
            (
                (le32(key, 8) & J_DREC_LEN_MASK) as usize,
                12usize,
            )
        } else {
            if key.len() < 10 {
                return Err(Error::Damaged(
                    "an APFS directory record key is too short".to_string(),
                ));
            }
            (usize::from(le16(key, 8)), 10usize)
        };
        if name_len == 0 {
            return Err(Error::Damaged(
                "an APFS directory record has an empty name".to_string(),
            ));
        }
        let end = name_at.checked_add(name_len).ok_or_else(|| {
            Error::Damaged("an APFS directory record name length overflows".to_string())
        })?;
        if end > key.len() {
            return Err(Error::Damaged(
                "an APFS directory record name is truncated".to_string(),
            ));
        }
        let mut name = &key[name_at..end];
        if name.last() == Some(&0) {
            name = &name[..name.len() - 1];
        }
        if name.is_empty() || name.contains(&0) || name.contains(&b'/') {
            return Err(Error::Damaged(
                "an APFS directory record has an invalid name".to_string(),
            ));
        }
        let name = String::from_utf8_lossy(name).into_owned();
        if name == "." || name == ".." {
            return Err(Error::Damaged(
                "an APFS directory record has a dot name".to_string(),
            ));
        }
        self.children
            .entry(parent)
            .or_default()
            .push((name, child));
        Ok(())
    }

    fn push_extent(
        &mut self,
        inode: u64,
        key: &[u8],
        val: &[u8],
        ctx: &ParseContext,
    ) -> Result<()> {
        if key.len() < 16 || val.len() < 24 {
            return Err(Error::Damaged(
                "an APFS file extent record is too short".to_string(),
            ));
        }
        let logical = le64(key, 8);
        let len_flags = le64(val, 0);
        let len = len_flags & J_FILE_EXTENT_LEN_MASK;
        if len == 0 {
            return Err(Error::Damaged(
                "an APFS file extent has zero length".to_string(),
            ));
        }
        logical.checked_add(len).ok_or_else(|| {
            Error::Damaged("an APFS file extent's logical range overflows".to_string())
        })?;
        let physical = le64(val, 8);
        if physical != 0 {
            let offset = physical.checked_mul(ctx.block_size).ok_or_else(|| {
                Error::Damaged("an APFS file extent's physical offset overflows".to_string())
            })?;
            let physical_end = offset.checked_add(len).ok_or_else(|| {
                Error::Damaged("an APFS file extent's physical range overflows".to_string())
            })?;
            if physical >= ctx.block_count || physical_end > ctx.container_bytes {
                return Err(Error::Damaged(
                    "an APFS file extent points outside the container".to_string(),
                ));
            }
        }
        let runs = self.extents.entry(inode).or_default();
        if let Some(last) = runs.last() {
            let last_end = last.logical.checked_add(last.len).ok_or_else(|| {
                Error::Damaged("an APFS file extent's logical range overflows".to_string())
            })?;
            if logical < last_end {
                return Err(Error::Damaged(
                    "APFS file extents overlap or run backwards".to_string(),
                ));
            }
        }
        runs.push(Run {
            logical,
            len,
            physical,
        });
        Ok(())
    }

    fn push_xattr(&mut self, inode: u64, key: &[u8], val: &[u8]) -> Result<()> {
        if key.len() < 10 || val.len() < 4 {
            return Err(Error::Damaged(
                "an APFS extended attribute record is too short".to_string(),
            ));
        }
        let name_len = usize::from(le16(key, 8));
        let name_end = 10usize.checked_add(name_len).ok_or_else(|| {
            Error::Damaged("an APFS extended attribute name length overflows".to_string())
        })?;
        if name_len == 0 || name_end > key.len() {
            return Err(Error::Damaged(
                "an APFS extended attribute name is invalid".to_string(),
            ));
        }
        let mut name = &key[10..name_end];
        if name.last() == Some(&0) {
            name = &name[..name.len() - 1];
        }
        if name.is_empty() || name.contains(&0) {
            return Err(Error::Damaged(
                "an APFS extended attribute name is invalid".to_string(),
            ));
        }
        let flags = le16(val, 0);
        let data_len = usize::from(le16(val, 2));
        let data_end = 4usize.checked_add(data_len).ok_or_else(|| {
            Error::Damaged("an APFS extended attribute value length overflows".to_string())
        })?;
        if data_end > val.len() {
            return Err(Error::Damaged(
                "an APFS extended attribute value is truncated".to_string(),
            ));
        }
        let data = &val[4..data_end];
        if name == b"com.apple.decmpfs" {
            self.compressed.insert(inode);
        } else if name == b"com.apple.fs.symlink" {
            if flags & XATTR_DATA_EMBEDDED != 0 {
                self.symlinks
                    .insert(inode, Symlink::Embedded(data.to_vec()));
            } else {
                self.symlinks.insert(inode, Symlink::Stream);
            }
        }
        Ok(())
    }
}

fn walk_fs_tree(
    disk: &mut Disk,
    omap: &Omap,
    root_oid: u64,
    ctx: &ParseContext,
    data: &mut TreeData,
) -> Result<()> {
    let root_entry = omap_lookup(disk, omap, root_oid)?.ok_or_else(|| {
        Error::Damaged("the APFS file-system tree root is missing".to_string())
    })?;
    let root_block = disk.read_object(root_entry.paddr)?;
    let info = TreeInfo::from_root(&root_block)?;
    let mut visited = HashSet::new();
    walk_fs_node(
        disk,
        omap,
        info,
        root_entry.paddr,
        true,
        None,
        &mut visited,
        ctx,
        data,
    )
}

#[allow(clippy::too_many_arguments)]
fn walk_fs_node(
    disk: &mut Disk,
    omap: &Omap,
    info: TreeInfo,
    paddr: u64,
    is_root: bool,
    expected_level: Option<u16>,
    visited: &mut HashSet<u64>,
    ctx: &ParseContext,
    data: &mut TreeData,
) -> Result<()> {
    if !visited.insert(paddr) {
        return Err(Error::Damaged(
            "an APFS B-tree points at a node twice".to_string(),
        ));
    }
    let block = disk.read_object(paddr)?;
    let node = BTreeNode::parse(&block, info, is_root, expected_level)?;
    if node.level == 0 {
        for index in 0..node.nkeys {
            let entry = node.entry(index)?;
            if let Some(val) = entry.val {
                data.push(entry.key, val, ctx)?;
            }
        }
        return Ok(());
    }
    let child_level = node.level - 1;
    for index in 0..node.nkeys {
        let entry = node.entry(index)?;
        let val = entry.val.ok_or_else(|| {
            Error::Damaged("an APFS B-tree index entry has no child".to_string())
        })?;
        if val.len() != 8 {
            return Err(Error::Damaged(
                "an APFS B-tree child pointer has the wrong length".to_string(),
            ));
        }
        let child_oid = le64(val, 0);
        let child = omap_lookup(disk, omap, child_oid)?.ok_or_else(|| {
            Error::Damaged("an APFS B-tree child node is missing".to_string())
        })?;
        walk_fs_node(
            disk,
            omap,
            info,
            child.paddr,
            false,
            Some(child_level),
            visited,
            ctx,
            data,
        )?;
    }
    Ok(())
}

fn modified_ms(inode: &Inode) -> Option<i64> {
    if inode.modified_ns == 0 {
        return None;
    }
    i64::try_from(inode.modified_ns / 1_000_000).ok()
}

fn file_kind(mode: u16) -> u16 {
    mode & MODE_TYPE_MASK
}

struct EntryBuilder {
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl EntryBuilder {
    fn new() -> Self {
        Self {
            entries: Vec::new(),
            members: Vec::new(),
        }
    }

    fn push(
        &mut self,
        path: &str,
        inode: &Inode,
        is_directory: bool,
        size: u64,
        content: Content,
    ) {
        let index = self.entries.len();
        self.entries.push(Entry {
            index,
            name: path.to_string(),
            is_directory,
            size,
            compressed: size,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified: modified_ms(inode),
            attributes: u32::from(inode.mode),
        });
        self.members.push(Member { content });
    }
}

fn build_entries(data: &TreeData) -> Result<(Vec<Entry>, Vec<Member>, Inode)> {
    let root = data
        .inodes
        .get(&ROOT_DIR_INO_NUM)
        .ok_or_else(|| Error::Damaged("the APFS root directory is missing".to_string()))?;
    if file_kind(root.mode) != MODE_DIRECTORY {
        return Err(Error::Damaged(
            "the APFS root inode is not a directory".to_string(),
        ));
    }
    let root = root.clone();
    let mut builder = EntryBuilder::new();
    let mut visited = HashSet::new();
    visited.insert(ROOT_DIR_INO_NUM);
    add_directory(
        data,
        ROOT_DIR_INO_NUM,
        "",
        0,
        &mut visited,
        &mut builder,
    )?;
    Ok((builder.entries, builder.members, root))
}

fn add_directory(
    data: &TreeData,
    directory: u64,
    prefix: &str,
    depth: usize,
    visited: &mut HashSet<u64>,
    builder: &mut EntryBuilder,
) -> Result<()> {
    if depth > DEPTH_LIMIT {
        return Err(Error::Damaged(
            "the APFS directory tree nests too deeply".to_string(),
        ));
    }
    let Some(children) = data.children.get(&directory) else {
        return Ok(());
    };
    let mut children: Vec<(&str, u64)> = children
        .iter()
        .map(|(name, child)| (name.as_str(), *child))
        .collect();
    children.sort_by(|a, b| a.0.cmp(b.0));

    for (name, child) in children {
        let path = if prefix.is_empty() {
            name.to_string()
        } else {
            format!("{prefix}/{name}")
        };
        let inode = data.inodes.get(&child).ok_or_else(|| {
            Error::Damaged(format!(
                "APFS directory {directory} references missing inode {child}"
            ))
        })?;
        let compressed = inode.bsd_flags & APFS_UF_COMPRESSED != 0 || data.compressed.contains(&child);
        let dataless = inode.bsd_flags & APFS_SF_DATALESS != 0;
        match file_kind(inode.mode) {
            MODE_DIRECTORY => {
                if !visited.insert(child) {
                    continue;
                }
                builder.push(&path, inode, true, 0, Content::Empty);
                add_directory(data, child, &path, depth + 1, visited, builder)?;
            }
            MODE_REGULAR => {
                if compressed {
                    let size = if inode.internal_flags & INODE_HAS_UNCOMPRESSED_SIZE != 0
                        && inode.uncompressed_size != 0
                    {
                        inode.uncompressed_size
                    } else {
                        inode.size
                    };
                    builder.push(
                        &path,
                        inode,
                        false,
                        size,
                        Content::Unsupported("a compressed APFS file".to_string()),
                    );
                    continue;
                }
                if dataless {
                    builder.push(
                        &path,
                        inode,
                        false,
                        inode.size,
                        Content::Unsupported("a dataless APFS file".to_string()),
                    );
                    continue;
                }
                let runs = data.extents.get(&child).cloned().unwrap_or_default();
                if !runs.is_empty() {
                    if !inode.has_dstream {
                        return Err(Error::Damaged(format!(
                            "APFS file inode {child} has extents but no data stream"
                        )));
                    }
                    if inode.size == 0 {
                        return Err(Error::Damaged(format!(
                            "APFS file inode {child} has extents but no size"
                        )));
                    }
                }
                if inode.size > 0 && !inode.has_dstream {
                    return Err(Error::Damaged(format!(
                        "APFS file inode {child} has a size but no data stream"
                    )));
                }
                let mut previous_end = 0u64;
                for run in &runs {
                    if run.logical < previous_end {
                        return Err(Error::Damaged(format!(
                            "APFS file inode {child} has overlapping extents"
                        )));
                    }
                    previous_end = run.logical.checked_add(run.len).ok_or_else(|| {
                        Error::Damaged("an APFS file extent overflows".to_string())
                    })?;
                }
                builder.push(&path, inode, false, inode.size, Content::Extents(runs));
            }
            MODE_SYMLINK => {
                if compressed || dataless {
                    let reason = if compressed {
                        "a compressed APFS symlink"
                    } else {
                        "a dataless APFS symlink"
                    };
                    builder.push(
                        &path,
                        inode,
                        false,
                        inode.size,
                        Content::Unsupported(reason.to_string()),
                    );
                    continue;
                }
                match data.symlinks.get(&child) {
                    Some(Symlink::Embedded(target)) => {
                        let size = target.len() as u64;
                        builder.push(
                            &path,
                            inode,
                            false,
                            size,
                            Content::Inline(target.clone()),
                        );
                    }
                    Some(Symlink::Stream) => {
                        builder.push(
                            &path,
                            inode,
                            false,
                            inode.size,
                            Content::Unsupported(
                                "an APFS symlink stored as a data stream".to_string(),
                            ),
                        );
                    }
                    None => {
                        return Err(Error::Damaged(format!(
                            "APFS symlink inode {child} has no target"
                        )));
                    }
                }
            }
            MODE_FIFO | MODE_CHARACTER | MODE_BLOCK | MODE_SOCKET => {
                builder.push(&path, inode, false, 0, Content::Empty);
            }
            _ => {
                return Err(Error::Damaged(format!(
                    "APFS inode {child} has an unknown file type"
                )));
            }
        }
    }
    Ok(())
}

enum Content {
    Empty,
    Inline(Vec<u8>),
    Extents(Vec<Run>),
    Unsupported(String),
}

struct Member {
    content: Content,
}

/// An opened APFS volume: its index and the image its extents live in.
struct Apfs {
    disk: Disk,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for Apfs {
    fn format(&self) -> Format {
        Format::Apfs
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

impl Apfs {
    fn copy(&mut self, index: usize, start: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let Apfs {
            disk,
            entries,
            members,
        } = self;
        let entry = entries
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        let member = members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if let Content::Unsupported(reason) = &member.content {
            return Err(Error::Unsupported(reason.clone()));
        }
        let size = entry.size;
        if start >= size {
            return Ok(());
        }
        let end = start.saturating_add(limit).min(size);
        match &member.content {
            Content::Empty => Ok(()),
            Content::Inline(bytes) => {
                let from = usize::try_from(start).map_err(|_| {
                    Error::Damaged("an inline APFS member offset overflows".to_string())
                })?;
                let to = usize::try_from(end).map_err(|_| {
                    Error::Damaged("an inline APFS member offset overflows".to_string())
                })?;
                let slice = bytes.get(from..to).ok_or_else(|| {
                    Error::Damaged("an inline APFS symlink is shorter than its size".to_string())
                })?;
                out.write_all(slice)?;
                Ok(())
            }
            Content::Extents(runs) => copy_runs(disk, runs, start, end, out),
            Content::Unsupported(reason) => Err(Error::Unsupported(reason.clone())),
        }
    }
}

fn copy_runs(
    disk: &mut Disk,
    runs: &[Run],
    start: u64,
    end: u64,
    out: &mut dyn Write,
) -> Result<()> {
    if start >= end {
        return Ok(());
    }
    let block_size = disk.block_size;
    let mut buffer = vec![0u8; COPY_CHUNK];
    let mut position = start;
    let mut index = runs.partition_point(|run| {
        run.logical
            .saturating_add(run.len)
            <= start
    });
    while position < end {
        let Some(run) = runs.get(index) else {
            write_zeros(out, end - position)?;
            break;
        };
        let run_end = run.logical.checked_add(run.len).ok_or_else(|| {
            Error::Damaged("an APFS extent range overflows".to_string())
        })?;
        if run.logical >= end {
            write_zeros(out, end - position)?;
            break;
        }
        if run.logical > position {
            let gap_end = run.logical.min(end);
            write_zeros(out, gap_end - position)?;
            position = gap_end;
            if position >= end {
                break;
            }
        }
        if run_end > position {
            let take_end = run_end.min(end);
            let amount = take_end - position;
            if run.physical == 0 {
                write_zeros(out, amount)?;
            } else {
                let offset = run
                    .physical
                    .checked_mul(block_size)
                    .and_then(|base| base.checked_add(position - run.logical))
                    .ok_or_else(|| {
                        Error::Damaged("an APFS extent byte offset overflows".to_string())
                    })?;
                copy_file_range(disk, offset, amount, &mut buffer, out)?;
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
    disk: &mut Disk,
    mut offset: u64,
    mut amount: u64,
    buffer: &mut [u8],
    out: &mut dyn Write,
) -> Result<()> {
    while amount > 0 {
        let take = amount.min(buffer.len() as u64) as usize;
        disk.read_at(offset, &mut buffer[..take])?;
        out.write_all(&buffer[..take])?;
        offset = offset
            .checked_add(take as u64)
            .ok_or_else(|| Error::Damaged("an APFS file offset overflows".to_string()))?;
        amount -= take as u64;
    }
    Ok(())
}

fn write_zeros(out: &mut dyn Write, mut len: u64) -> Result<()> {
    const ZEROS: [u8; 4096] = [0u8; 4096];
    while len > 0 {
        let take = len.min(ZEROS.len() as u64) as usize;
        out.write_all(&ZEROS[..take])?;
        len -= take as u64;
    }
    Ok(())
}

fn read_exact_at(file: &mut File, length: u64, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    let end = offset
        .checked_add(bytes.len() as u64)
        .ok_or_else(|| Error::Damaged("an offset runs past the address space".to_string()))?;
    if end > length {
        return Err(Error::Damaged(
            "the APFS image ends before the data it describes".to_string(),
        ));
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            Error::Damaged("the APFS image ends before the data it describes".to_string())
        }
        _ => Error::Io(error),
    })
}

enum VolumeMount {
    Mounted {
        entries: Vec<Entry>,
        members: Vec<Member>,
        root: Inode,
    },
    Unsupported {
        reason: String,
    },
}

fn read_volume_superblock(
    disk: &mut Disk,
    container_omap: &Omap,
    volume_oid: u64,
) -> Result<Vec<u8>> {
    let volume_entry = omap_lookup(disk, container_omap, volume_oid)?.ok_or_else(|| {
        Error::Damaged(format!(
            "the APFS volume superblock for OID {volume_oid} is missing"
        ))
    })?;
    let volume_block = disk.read_object(volume_entry.paddr)?;
    if le32(&volume_block, 32) != APFS_MAGIC {
        return Err(Error::Damaged(
            "the APFS volume superblock has the wrong magic".to_string(),
        ));
    }
    if le32(&volume_block, 24) & OBJECT_TYPE_MASK != OBJECT_TYPE_FS {
        return Err(Error::Damaged(
            "the APFS volume superblock has the wrong object type".to_string(),
        ));
    }
    Ok(volume_block)
}

fn volume_name(block: &[u8]) -> Option<String> {
    let field = block.get(VOLUME_NAME_OFFSET..VOLUME_NAME_OFFSET + VOLUME_NAME_LEN)?;
    let end = field
        .iter()
        .position(|&byte| byte == 0)
        .unwrap_or(field.len());
    if end == 0 {
        return None;
    }
    let name = String::from_utf8_lossy(&field[..end]);
    let trimmed = name.trim();
    (!trimmed.is_empty()).then(|| trimmed.to_string())
}

fn volume_prefix(name: Option<&str>, index: usize, used: &mut HashSet<String>) -> String {
    let cleaned = name
        .unwrap_or("")
        .chars()
        .map(|c| {
            if c.is_control() || c == '/' || c == '\\' {
                '_'
            } else {
                c
            }
        })
        .collect::<String>();
    let cleaned = cleaned.trim();
    let base = if cleaned.is_empty() || cleaned == "." || cleaned == ".." {
        format!("volume{}", index + 1)
    } else {
        cleaned.to_string()
    };
    if used.insert(base.clone()) {
        return base;
    }
    let mut number = 2u32;
    loop {
        let candidate = format!("{base}_{number}");
        if used.insert(candidate.clone()) {
            return candidate;
        }
        number += 1;
    }
}

fn mount_volume(
    disk: &mut Disk,
    volume_block: &[u8],
    block_size: u64,
    block_count: u64,
    container_bytes: u64,
) -> Result<VolumeMount> {
    let fs_flags = le64(volume_block, 264);
    let incompat = le64(volume_block, 56);
    let unsupported = if fs_flags & 0x03 != APFS_FS_UNENCRYPTED {
        Some("an encrypted APFS volume".to_string())
    } else if incompat & APFS_INCOMPAT_SEALED_VOLUME != 0 {
        Some("a sealed APFS volume".to_string())
    } else if incompat & APFS_INCOMPAT_INCOMPLETE_RESTORE != 0 {
        Some("an APFS volume with an incomplete restore".to_string())
    } else {
        let unknown = incompat & !APFS_SUPPORTED_INCOMPAT;
        (unknown != 0).then(|| format!("APFS volume incompatible features {unknown:#x}"))
    };
    if let Some(reason) = unsupported {
        return Ok(VolumeMount::Unsupported { reason });
    }
    let volume_omap_oid = le64(volume_block, 128);
    let root_tree_oid = le64(volume_block, 136);
    if volume_omap_oid == 0 || root_tree_oid == 0 {
        return Err(Error::Damaged(
            "the APFS volume superblock has no object map or root tree".to_string(),
        ));
    }
    let volume_xid = le64(volume_block, 16);
    let volume_omap = open_omap(disk, volume_omap_oid, volume_xid, "volume")?;
    let ctx = ParseContext {
        block_size,
        block_count,
        container_bytes,
        hashed_drec: incompat
            & (APFS_INCOMPAT_CASE_INSENSITIVE | APFS_INCOMPAT_NORMALIZATION_INSENSITIVE)
            != 0,
    };
    let mut data = TreeData::default();
    walk_fs_tree(disk, &volume_omap, root_tree_oid, &ctx, &mut data)?;
    let (entries, members, root) = build_entries(&data)?;
    Ok(VolumeMount::Mounted {
        entries,
        members,
        root,
    })
}

/// Opens an APFS container image and walks its volumes' file-system trees.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < MIN_BLOCK_SIZE {
        return Err(Error::Damaged(
            "the APFS image is shorter than one block".to_string(),
        ));
    }
    let mut head = vec![0u8; MIN_BLOCK_SIZE as usize];
    read_exact_at(&mut file, length, 0, &mut head)?;
    let block_size = u64::from(le32(&head, 36));
    if !(MIN_BLOCK_SIZE..=MAX_BLOCK_SIZE).contains(&block_size)
        || !block_size.is_power_of_two()
    {
        return Err(Error::Damaged(format!(
            "the APFS block size {block_size} is invalid"
        )));
    }
    let mut block0 = vec![0u8; block_size as usize];
    if block_size as usize == head.len() {
        block0 = head;
    } else {
        read_exact_at(&mut file, length, 0, &mut block0)?;
    }
    verify_object(&block0)?;
    let first = NxSuperblock::parse(&block0)?;
    let container_bytes = first
        .block_count
        .checked_mul(block_size)
        .ok_or_else(|| Error::Damaged("the APFS container size overflows".to_string()))?;
    if container_bytes > length {
        return Err(Error::Damaged(
            "the image is shorter than its APFS container".to_string(),
        ));
    }
    let mut disk = Disk {
        file,
        length,
        block_size,
        block_count: first.block_count,
    };

    // The superblock at block zero can be a transaction or two behind the newest checkpoint.
    let mut latest = first.clone();
    if latest.xp_desc_blocks > 0 {
        let count = u64::from(latest.xp_desc_blocks);
        let end = latest.xp_desc_base.checked_add(count).ok_or_else(|| {
            Error::Damaged("the APFS checkpoint descriptor area overflows".to_string())
        })?;
        if end > latest.block_count {
            return Err(Error::Damaged(
                "the APFS checkpoint descriptor area lies outside the container".to_string(),
            ));
        }
        for paddr in latest.xp_desc_base..end {
            let block = disk.read_block(paddr)?;
            if verify_object(&block).is_err() {
                continue;
            }
            if le32(&block, 32) != NX_MAGIC {
                continue;
            }
            let Ok(parsed) = NxSuperblock::parse(&block) else {
                continue;
            };
            if parsed.block_size != latest.block_size || parsed.block_count != latest.block_count
            {
                continue;
            }
            if parsed.xid > latest.xid {
                latest = parsed;
            }
        }
    }

    if latest.incompat & NX_INCOMPAT_FUSION != 0 {
        return Err(Error::Unsupported(
            "a Fusion Drive APFS container".to_string(),
        ));
    }
    let unknown = latest.incompat & !NX_SUPPORTED_INCOMPAT;
    if unknown != 0 {
        return Err(Error::Unsupported(format!(
            "APFS container incompatible features {unknown:#x}"
        )));
    }
    if latest.fs_oids.is_empty() {
        return Err(Error::Unsupported(
            "an APFS container with no volumes".to_string(),
        ));
    }
    let container_omap = open_omap(&mut disk, latest.omap_oid, latest.xid, "container")?;
    let mut used_prefixes = HashSet::new();
    let mut volumes = Vec::with_capacity(latest.fs_oids.len());
    for (index, &volume_oid) in latest.fs_oids.iter().enumerate() {
        let volume_block = read_volume_superblock(&mut disk, &container_omap, volume_oid)?;
        let name = volume_name(&volume_block);
        let prefix = volume_prefix(name.as_deref(), index, &mut used_prefixes);
        let mount = mount_volume(
            &mut disk,
            &volume_block,
            block_size,
            latest.block_count,
            container_bytes,
        )?;
        volumes.push((prefix, mount));
    }

    if volumes.len() == 1 {
        let (_, mount) = volumes.pop().expect("one volume");
        return match mount {
            VolumeMount::Mounted {
                entries,
                members,
                ..
            } => Ok(Box::new(Apfs {
                disk,
                entries,
                members,
            })),
            VolumeMount::Unsupported { reason } => Err(Error::Unsupported(reason)),
        };
    }

    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut unsupported_reasons = Vec::new();
    let mut supported = 0usize;
    for (prefix, mount) in volumes {
        match mount {
            VolumeMount::Mounted {
                entries: local_entries,
                members: local_members,
                root,
            } => {
                supported += 1;
                let index = entries.len();
                entries.push(Entry {
                    index,
                    name: prefix.clone(),
                    is_directory: true,
                    size: 0,
                    compressed: 0,
                    crc32: 0,
                    method: Method::Store,
                    encrypted: false,
                    modified: modified_ms(&root),
                    attributes: u32::from(root.mode),
                });
                members.push(Member {
                    content: Content::Empty,
                });
                for (mut entry, member) in local_entries.into_iter().zip(local_members) {
                    entry.index = entries.len();
                    entry.name = format!("{prefix}/{}", entry.name);
                    entries.push(entry);
                    members.push(member);
                }
            }
            VolumeMount::Unsupported { reason } => {
                unsupported_reasons.push(format!("{prefix}: {reason}"));
                let index = entries.len();
                entries.push(Entry {
                    index,
                    name: prefix,
                    is_directory: false,
                    size: 0,
                    compressed: 0,
                    crc32: 0,
                    method: Method::Unknown(0),
                    encrypted: false,
                    modified: None,
                    attributes: 0,
                });
                members.push(Member {
                    content: Content::Unsupported(reason),
                });
            }
        }
    }
    if supported == 0 {
        return Err(Error::Unsupported(format!(
            "an APFS container whose volumes are all unsupported ({})",
            unsupported_reasons.join("; ")
        )));
    }
    Ok(Box::new(Apfs {
        disk,
        entries,
        members,
    }))
}
