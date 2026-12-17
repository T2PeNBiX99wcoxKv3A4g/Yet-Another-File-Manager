//! HFS and HFS+ (HFSX) filesystem images, exposed as their files and folders.
//!
//! Both formats put their volume header 1024 bytes into the volume: classic HFS has the Master
//! Directory Block with its catalog and extents overflow files described by two forks, while HFS+
//! has a volume header whose fork records point at the allocation bitmap, catalog, extents,
//! attributes and startup files. The catalog and extents files are B-trees; one walk of the
//! catalog gives every folder and file, and the extents overflow tree supplies the extra extents
//! of a fork after its inline extent array runs out.
//!
//! Names are Pascal strings in the MacRoman encoding on classic HFS (or the code page the caller
//! chose) and UTF-16BE on HFS+, where HFSX adds a choice between case-folding and binary key
//! order. A file's data fork keeps its plain path (`dir/file`), while a non-empty resource fork is
//! exposed as an alternate member named with 7-Zip's HFS convention, `dir/file:rsrc`. Extended
//! attributes from the HFS+ attributes B-tree are exposed as `dir/file:xattr:name`; the same
//! B-tree supplies the `com.apple.decmpfs` metadata used to decode compressed files (zlib inline
//! type 3, zlib resource-fork type 4, and stored type 1/3 inline data; other decmpfs types are
//! refused with [`Error::Unsupported`]). HFS+ indirect-node hard links (`hlnk`/`hfs+`) resolve to
//! the content of their `iNodeN` file in the private metadata folder. A hard link or compressed
//! file that cannot be resolved is listed but extraction refuses it with [`Error::Unsupported`].
//! Classic HFS names longer than 31 bytes cannot exist, and HFS+ names of up to 255 UTF-16 code
//! units are kept whole.

use std::cmp::Ordering;
use std::collections::{HashMap, HashSet};
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use encoding_rs::Encoding;
use flate2::read::ZlibDecoder;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The master directory block and the HFS+ volume header both start here.
const VOLUME_HEADER_OFFSET: u64 = 1024;
/// The number of bytes in one volume header block.
const VOLUME_HEADER_SIZE: usize = 512;
/// Seconds between the HFS epoch (1904-01-01) and the Unix epoch (1970-01-01).
const HFS_EPOCH_DELTA: i64 = 2_082_844_800;
/// How deep the folder tree may nest before the image is assumed to loop on itself.
const DEPTH_LIMIT: usize = 64;
/// A cap on the number of catalog entries an image may list.
const ENTRY_LIMIT: usize = 4_000_000;
/// A cap on extents overflow lookups for one fork, so a damaged tree cannot spin.
const EXTENT_LOOKUP_LIMIT: usize = 65_536;
/// How much of a member is read at once while streaming.
const COPY_CHUNK: usize = 64 * 1024;
/// The largest B-tree node either format uses.
const MAX_NODE_SIZE: usize = 32_768;
/// The smallest B-tree node.
const MIN_NODE_SIZE: usize = 512;

const NODE_INDEX: u8 = 0x00;
const NODE_HEADER: u8 = 0x01;
const NODE_MAP: u8 = 0x02;
const NODE_LEAF: u8 = 0xFF;

const TREE_VARIABLE_INDEX_KEYS: u32 = 0x0000_0004;

const CATALOG_MAX_KEY_CLASSIC: u16 = 37;
const EXTENTS_MAX_KEY_CLASSIC: u16 = 7;
const CATALOG_MAX_KEY_HFS_PLUS: u16 = 516;
const EXTENTS_MAX_KEY_HFS_PLUS: u16 = 10;
const ATTRIBUTES_MAX_KEY_HFS_PLUS: u16 = 266;

/// The fork type stored in extents overflow keys for a resource fork.
const RESOURCE_FORK_TYPE: u8 = 0xFF;
/// HFS+ allows at most 127 UTF-16 code units in an attribute name.
const MAX_ATTR_NAME_UNITS: usize = 127;
/// Uncompressed size of each decmpfs resource-fork chunk.
const DECMPFS_CHUNK_SIZE: u64 = 65_536;
/// Largest inline decmpfs payload this reader will load to decode a type 3 file.
const DECMPFS_MAX_INLINE_PAYLOAD: u64 = 16 << 20;
/// Largest uncompressed size this reader accepts for an inline-decoded decmpfs file.
const DECMPFS_MAX_INLINE_SIZE: u64 = 1 << 30;
/// Largest resource-fork decmpfs block table this reader will accept.
const DECMPFS_MAX_BLOCKS: u64 = 1 << 20;

/// Whether the first bytes of a file carry an HFS, HFS+ or HFSX volume signature at offset 1024.
pub fn signature(head: &[u8]) -> Option<Format> {
    let bytes = head.get(VOLUME_HEADER_OFFSET as usize..VOLUME_HEADER_OFFSET as usize + 2)?;
    (bytes == b"BD".as_slice() || bytes == b"H+".as_slice() || bytes == b"HX".as_slice())
        .then_some(Format::Hfs)
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}

/// Returns `len` bytes at `at`, refusing a slice that runs past the given structure.
fn need<'a>(bytes: &'a [u8], at: usize, len: usize) -> Result<&'a [u8]> {
    let end = at
        .checked_add(len)
        .ok_or_else(|| damaged("a structure's offset overflows"))?;
    bytes
        .get(at..end)
        .ok_or_else(|| damaged("the image has a structure shorter than it says"))
}

fn be16(bytes: &[u8], at: usize) -> Result<u16> {
    let bytes = need(bytes, at, 2)?;
    Ok(u16::from_be_bytes([bytes[0], bytes[1]]))
}

fn be32(bytes: &[u8], at: usize) -> Result<u32> {
    let bytes = need(bytes, at, 4)?;
    Ok(u32::from_be_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]))
}

fn be64(bytes: &[u8], at: usize) -> Result<u64> {
    let bytes = need(bytes, at, 8)?;
    Ok(u64::from_be_bytes([
        bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7],
    ]))
}

/// Converts an HFS timestamp (seconds since 1904) to Unix milliseconds.
fn hfs_time(seconds: u32) -> Option<i64> {
    if seconds == 0 {
        return None;
    }
    Some((i64::from(seconds) - HFS_EPOCH_DELTA) * 1000)
}

/// The image file and its strict bounds-checking reader.
struct Image {
    file: File,
    length: u64,
}

impl Image {
    fn read_at(&mut self, offset: u64, bytes: &mut [u8]) -> Result<()> {
        if bytes.is_empty() {
            return Ok(());
        }
        let end = offset
            .checked_add(bytes.len() as u64)
            .ok_or_else(|| damaged("a read offset overflows"))?;
        if end > self.length {
            return Err(damaged("the image ends before the data it describes"));
        }
        self.file.seek(SeekFrom::Start(offset))?;
        self.file.read_exact(bytes).map_err(|error| match error.kind() {
            std::io::ErrorKind::UnexpectedEof => {
                damaged("the image ends before the data it describes")
            }
            _ => Error::Io(error),
        })
    }
}

/// The allocation geometry and parsed volume bitmap of one mounted image.
struct Volume {
    /// Absolute byte offset of allocation block zero.
    alloc_offset: u64,
    block_size: u64,
    block_count: u64,
    /// The volume bitmap bytes, loaded and length-checked when the volume opens.
    #[allow(dead_code)]
    bitmap: Vec<u8>,
}

impl Volume {
    fn block_offset(&self, block: u64) -> Result<u64> {
        if block >= self.block_count {
            return Err(damaged("an extent references a block outside the volume"));
        }
        block
            .checked_mul(self.block_size)
            .and_then(|offset| self.alloc_offset.checked_add(offset))
            .ok_or_else(|| damaged("a block offset overflows"))
    }
}

/// One physical run of a fork, starting at a logical allocation block.
#[derive(Clone, Debug)]
struct Extent {
    logical: u64,
    physical: u64,
    count: u64,
}

/// A fully resolved fork: its logical size and its ordered extents.
#[derive(Clone, Debug)]
struct Fork {
    logical_size: u64,
    extents: Vec<Extent>,
}

impl Fork {
    fn read(
        &self,
        image: &mut Image,
        volume: &Volume,
        offset: u64,
        bytes: &mut [u8],
    ) -> Result<()> {
        if bytes.is_empty() {
            return Ok(());
        }
        let end = offset
            .checked_add(bytes.len() as u64)
            .ok_or_else(|| damaged("a fork read offset overflows"))?;
        if end > self.logical_size {
            return Err(damaged("a fork read runs past the fork's logical size"));
        }
        let mut done = 0usize;
        let mut position = offset;
        let mut index = self.extents.partition_point(|extent| {
            extent
                .logical
                .saturating_add(extent.count)
                .saturating_mul(volume.block_size)
                <= position
        });
        while done < bytes.len() {
            let Some(extent) = self.extents.get(index) else {
                return Err(damaged("a fork has a hole before the data it describes"));
            };
            let extent_start = extent
                .logical
                .checked_mul(volume.block_size)
                .ok_or_else(|| damaged("a fork extent's byte offset overflows"))?;
            let extent_end = extent
                .logical
                .checked_add(extent.count)
                .and_then(|block| block.checked_mul(volume.block_size))
                .ok_or_else(|| damaged("a fork extent's byte size overflows"))?;
            if position < extent_start {
                return Err(damaged("a fork has a hole before the data it describes"));
            }
            if position >= extent_end {
                index += 1;
                continue;
            }
            let take = (extent_end - position).min((bytes.len() - done) as u64) as usize;
            let within = position - extent_start;
            let physical = volume
                .block_offset(extent.physical)?
                .checked_add(within)
                .ok_or_else(|| damaged("a fork byte offset overflows"))?;
            image.read_at(physical, &mut bytes[done..done + take])?;
            done += take;
            position += take as u64;
        }
        Ok(())
    }

    fn copy_range(
        &self,
        image: &mut Image,
        volume: &Volume,
        start: u64,
        end: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        if start >= end {
            return Ok(());
        }
        if end > self.logical_size {
            return Err(damaged("a member read runs past the end of its fork"));
        }
        let mut buffer = vec![0u8; COPY_CHUNK];
        let mut position = start;
        while position < end {
            let take = (end - position).min(buffer.len() as u64) as usize;
            self.read(image, volume, position, &mut buffer[..take])?;
            out.write_all(&buffer[..take])?;
            position += take as u64;
        }
        Ok(())
    }
}

/// The inline fork description from a catalog record or a volume header.
#[derive(Clone, Debug)]
struct ForkSpec {
    logical_size: u64,
    total_blocks: u64,
    initial: Vec<(u64, u64)>,
    cnid: u32,
    fork_type: u8,
}

fn hfsplus_fork_spec(bytes: &[u8], cnid: u32, fork_type: u8) -> Result<ForkSpec> {
    need(bytes, 0, 80)?;
    let logical_size = be64(bytes, 0)?;
    let total_blocks = u64::from(be32(bytes, 12)?);
    let mut initial = Vec::new();
    for index in 0..8 {
        let start = u64::from(be32(bytes, 16 + index * 8)?);
        let count = u64::from(be32(bytes, 20 + index * 8)?);
        if count > 0 {
            initial.push((start, count));
        }
    }
    Ok(ForkSpec {
        logical_size,
        total_blocks,
        initial,
        cnid,
        fork_type,
    })
}

fn parse_classic_extents(bytes: &[u8], at: usize) -> Result<Vec<(u64, u64)>> {
    need(bytes, at, 12)?;
    let mut extents = Vec::new();
    for index in 0..3 {
        let start = u64::from(be16(bytes, at + index * 4)?);
        let count = u64::from(be16(bytes, at + index * 4 + 2)?);
        if count > 0 {
            extents.push((start, count));
        }
    }
    Ok(extents)
}

fn classic_fork_spec(
    extents: &[u8],
    logical_size: u32,
    py_size: u32,
    block_size: u64,
    cnid: u32,
    fork_type: u8,
) -> Result<ForkSpec> {
    Ok(ForkSpec {
        logical_size: u64::from(logical_size),
        total_blocks: u64::from(py_size).div_ceil(block_size),
        initial: parse_classic_extents(extents, 0)?,
        cnid,
        fork_type,
    })
}

fn append_extents(
    volume: &Volume,
    entries: &[(u64, u64)],
    logical: &mut u64,
    extents: &mut Vec<Extent>,
    limit: u64,
) -> Result<()> {
    for &(start, count) in entries {
        if count == 0 {
            continue;
        }
        let end = start
            .checked_add(count)
            .ok_or_else(|| damaged("an extent's block range overflows"))?;
        if end > volume.block_count {
            return Err(damaged("an extent lies outside the volume"));
        }
        let next = logical
            .checked_add(count)
            .ok_or_else(|| damaged("a fork's allocation block count overflows"))?;
        if next > limit {
            return Err(damaged(
                "a fork's extents hold more blocks than the fork describes",
            ));
        }
        extents.push(Extent {
            logical: *logical,
            physical: start,
            count,
        });
        *logical = next;
    }
    Ok(())
}

fn build_extent_key(
    flavor: TreeFlavor,
    cnid: u32,
    fork_type: u8,
    start: u64,
) -> Result<Vec<u8>> {
    match flavor {
        TreeFlavor::ExtClassic => {
            let start = u16::try_from(start).map_err(|_| {
                damaged("a classic HFS allocation block number overflows its 16-bit field")
            })?;
            let mut key = Vec::with_capacity(7);
            key.push(fork_type);
            key.extend_from_slice(&cnid.to_be_bytes());
            key.extend_from_slice(&start.to_be_bytes());
            Ok(key)
        }
        TreeFlavor::ExtHfsPlus => {
            let start = u32::try_from(start).map_err(|_| {
                damaged("an HFS+ allocation block number overflows its 32-bit field")
            })?;
            let mut key = Vec::with_capacity(10);
            key.push(fork_type);
            key.push(0);
            key.extend_from_slice(&cnid.to_be_bytes());
            key.extend_from_slice(&start.to_be_bytes());
            Ok(key)
        }
        _ => Err(damaged("an extents key was built for the wrong B-tree")),
    }
}

fn parse_extent_record(flavor: TreeFlavor, data: &[u8]) -> Result<Vec<(u64, u64)>> {
    let mut extents = Vec::new();
    match flavor {
        TreeFlavor::ExtClassic => {
            if data.len() != 12 {
                return Err(damaged("an HFS extents overflow record has the wrong size"));
            }
            for index in 0..3 {
                let start = u64::from(be16(data, index * 4)?);
                let count = u64::from(be16(data, index * 4 + 2)?);
                if count > 0 {
                    extents.push((start, count));
                }
            }
        }
        TreeFlavor::ExtHfsPlus => {
            if data.len() != 64 {
                return Err(damaged(
                    "an HFS+ extents overflow record has the wrong size",
                ));
            }
            for index in 0..8 {
                let start = u64::from(be32(data, index * 8)?);
                let count = u64::from(be32(data, index * 8 + 4)?);
                if count > 0 {
                    extents.push((start, count));
                }
            }
        }
        _ => return Err(damaged("an extents record was read from the wrong B-tree")),
    }
    Ok(extents)
}

fn resolve_fork(
    image: &mut Image,
    volume: &Volume,
    extents_tree: Option<&BTree>,
    spec: &ForkSpec,
) -> Result<Fork> {
    let mut extents = Vec::new();
    let mut logical = 0u64;
    append_extents(volume, &spec.initial, &mut logical, &mut extents, spec.total_blocks)?;
    let mut lookups = 0usize;
    while logical < spec.total_blocks {
        let Some(tree) = extents_tree else {
            return Err(damaged(
                "a fork needs the extents overflow file, which cannot describe itself",
            ));
        };
        lookups += 1;
        if lookups > EXTENT_LOOKUP_LIMIT {
            return Err(damaged("a fork has too many extents overflow records"));
        }
        let key = build_extent_key(tree.flavor, spec.cnid, spec.fork_type, logical)?;
        let data = tree.find(image, volume, &key)?.ok_or_else(|| {
            damaged(format!(
                "the extents overflow file has no record for file {} at block {logical}",
                spec.cnid
            ))
        })?;
        let entries = parse_extent_record(tree.flavor, &data)?;
        if entries.is_empty() {
            return Err(damaged("an extents overflow record holds no extents"));
        }
        let before = logical;
        append_extents(volume, &entries, &mut logical, &mut extents, spec.total_blocks)?;
        if logical == before {
            return Err(damaged("an extents overflow record makes no progress"));
        }
    }
    if logical != spec.total_blocks {
        return Err(damaged("a fork's extents do not cover its allocation blocks"));
    }
    let covered = logical
        .checked_mul(volume.block_size)
        .ok_or_else(|| damaged("a fork's byte size overflows"))?;
    if spec.logical_size > covered {
        return Err(damaged("a fork's logical size exceeds its extents"));
    }
    Ok(Fork {
        logical_size: spec.logical_size,
        extents,
    })
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum TreeFlavor {
    CatClassic,
    CatHfsPlus,
    ExtClassic,
    ExtHfsPlus,
    AttrHfsPlus,
}

impl TreeFlavor {
    fn big_keys(self) -> bool {
        matches!(
            self,
            TreeFlavor::CatHfsPlus | TreeFlavor::ExtHfsPlus | TreeFlavor::AttrHfsPlus
        )
    }

    fn expected_max_key_len(self) -> u16 {
        match self {
            TreeFlavor::CatClassic => CATALOG_MAX_KEY_CLASSIC,
            TreeFlavor::CatHfsPlus => CATALOG_MAX_KEY_HFS_PLUS,
            TreeFlavor::ExtClassic => EXTENTS_MAX_KEY_CLASSIC,
            TreeFlavor::ExtHfsPlus => EXTENTS_MAX_KEY_HFS_PLUS,
            TreeFlavor::AttrHfsPlus => ATTRIBUTES_MAX_KEY_HFS_PLUS,
        }
    }
}

struct NodeHeader {
    next: u32,
    prev: u32,
    kind: u8,
    height: u8,
    num_records: usize,
    offsets: Vec<usize>,
}

fn parse_node_header(bytes: &[u8]) -> Result<NodeHeader> {
    if bytes.len() < 14 {
        return Err(damaged("a B-tree node is shorter than its descriptor"));
    }
    let next = be32(bytes, 0)?;
    let prev = be32(bytes, 4)?;
    let kind = bytes[8];
    let height = bytes[9];
    let num_records = usize::from(be16(bytes, 10)?);
    let entries = num_records
        .checked_add(1)
        .ok_or_else(|| damaged("a B-tree node's record count overflows"))?;
    let table_bytes = entries
        .checked_mul(2)
        .ok_or_else(|| damaged("a B-tree node's offset table overflows"))?;
    let table_start = bytes
        .len()
        .checked_sub(table_bytes)
        .ok_or_else(|| damaged("a B-tree node's offset table overflows"))?;
    if table_start < 14 {
        return Err(damaged(
            "a B-tree node's offset table overlaps its descriptor",
        ));
    }
    let mut offsets = Vec::with_capacity(entries);
    for index in 0..entries {
        let at = bytes.len() - (index + 1) * 2;
        offsets.push(usize::from(be16(bytes, at)?));
    }
    if offsets[0] < 14 {
        return Err(damaged(
            "a B-tree node's first record overlaps its descriptor",
        ));
    }
    if offsets[num_records] > table_start {
        return Err(damaged(
            "a B-tree node's records overlap its offset table",
        ));
    }
    for index in 0..num_records {
        if offsets[index] >= offsets[index + 1] {
            return Err(damaged(
                "a B-tree node's record offsets are not increasing",
            ));
        }
    }
    Ok(NodeHeader {
        next,
        prev,
        kind,
        height,
        num_records,
        offsets,
    })
}

struct RecordView<'a> {
    key: &'a [u8],
    data: &'a [u8],
    child: Option<u32>,
}

/// A parsed catalog or extents overflow B-tree. Its fork is already resolved, so reading a node
/// only needs the image and the volume geometry.
struct BTree {
    fork: Fork,
    flavor: TreeFlavor,
    node_size: usize,
    node_count: u32,
    root: u32,
    depth: u16,
    leaf_head: u32,
    leaf_tail: u32,
    leaf_records: u32,
    max_key_len: u16,
    attributes: u32,
    casefold: bool,
    map: Vec<u8>,
}

impl BTree {
    fn open(
        image: &mut Image,
        volume: &Volume,
        fork: Fork,
        flavor: TreeFlavor,
        hfsx: bool,
    ) -> Result<BTree> {
        if fork.logical_size < MIN_NODE_SIZE as u64 {
            return Err(damaged("a B-tree fork is shorter than one node"));
        }
        let mut prefix = [0u8; 64];
        fork.read(image, volume, 0, &mut prefix)?;
        let node_size = usize::from(be16(&prefix, 32)?);
        if !(MIN_NODE_SIZE..=MAX_NODE_SIZE).contains(&node_size)
            || !node_size.is_power_of_two()
        {
            return Err(damaged(format!(
                "a B-tree has an invalid node size {node_size}"
            )));
        }
        let mut node = vec![0u8; node_size];
        fork.read(image, volume, 0, &mut node)?;
        let header_node = parse_node_header(&node)?;
        if header_node.kind != NODE_HEADER || header_node.num_records < 3 {
            return Err(damaged("a B-tree has no valid header node"));
        }
        let header_record = &node[header_node.offsets[0]..header_node.offsets[1]];
        need(header_record, 0, 106)?;
        let depth = be16(header_record, 0)?;
        let root = be32(header_record, 2)?;
        let leaf_records = be32(header_record, 6)?;
        let leaf_head = be32(header_record, 10)?;
        let leaf_tail = be32(header_record, 14)?;
        let header_node_size = be16(header_record, 18)?;
        let max_key_len = be16(header_record, 20)?;
        let node_count = be32(header_record, 22)?;
        let free_nodes = be32(header_record, 26)?;
        let key_type = header_record[37];
        let attributes = be32(header_record, 38)?;

        if usize::from(header_node_size) != node_size {
            return Err(damaged(
                "a B-tree's header node size disagrees with its node size field",
            ));
        }
        if max_key_len != flavor.expected_max_key_len() {
            return Err(damaged(format!(
                "a B-tree has an unexpected maximum key length {max_key_len}"
            )));
        }
        if node_count == 0 || free_nodes > node_count || depth > 32 {
            return Err(damaged("a B-tree's header has invalid node counts"));
        }
        let nodes_bytes = u64::from(node_count)
            .checked_mul(node_size as u64)
            .ok_or_else(|| damaged("a B-tree's node table size overflows"))?;
        if nodes_bytes > fork.logical_size {
            return Err(damaged("a B-tree's node table runs past its fork"));
        }
        if depth == 0 {
            if root != 0 || leaf_head != 0 || leaf_tail != 0 || leaf_records != 0 {
                return Err(damaged(
                    "an empty B-tree has non-zero root or leaf pointers",
                ));
            }
        } else {
            if root == 0
                || root >= node_count
                || leaf_head == 0
                || leaf_head >= node_count
                || leaf_tail == 0
                || leaf_tail >= node_count
            {
                return Err(damaged("a B-tree's root or leaf pointer is out of range"));
            }
        }

        let map_record = &node[header_node.offsets[2]..header_node.offsets[3]];
        if map_record.is_empty() {
            return Err(damaged("a B-tree header node has an empty node map"));
        }
        let mut map = map_record.to_vec();
        let needed = usize::try_from(u64::from(node_count).div_ceil(8))
            .map_err(|_| damaged("a B-tree node map is too large"))?;
        let mut next_map = header_node.next;
        let mut visited_maps = HashSet::new();
        while map.len() < needed {
            if next_map == 0 || next_map >= node_count {
                return Err(damaged("a B-tree node map does not cover its node count"));
            }
            if !visited_maps.insert(next_map) {
                return Err(damaged("a B-tree node map loops between map nodes"));
            }
            let mut bytes = vec![0u8; node_size];
            let offset = u64::from(next_map)
                .checked_mul(node_size as u64)
                .ok_or_else(|| damaged("a B-tree map node offset overflows"))?;
            if offset
                .checked_add(node_size as u64)
                .is_none_or(|end| end > fork.logical_size)
            {
                return Err(damaged("a B-tree map node runs past its fork"));
            }
            fork.read(image, volume, offset, &mut bytes)?;
            let header = parse_node_header(&bytes)?;
            if header.kind != NODE_MAP || header.num_records < 1 {
                return Err(damaged("a B-tree map link points at a non-map node"));
            }
            if header.offsets[0] >= header.offsets[1] {
                return Err(damaged("a B-tree map node has an empty map record"));
            }
            map.extend_from_slice(&bytes[header.offsets[0]..header.offsets[1]]);
            next_map = header.next;
        }
        if !map_bit(&map, 0)? {
            return Err(damaged(
                "a B-tree node map does not mark its header node in use",
            ));
        }

        let casefold = match flavor {
            TreeFlavor::CatHfsPlus => !(hfsx && key_type == 0xBC),
            _ => true,
        };
        Ok(BTree {
            fork,
            flavor,
            node_size,
            node_count,
            root,
            depth,
            leaf_head,
            leaf_tail,
            leaf_records,
            max_key_len,
            attributes,
            casefold,
            map,
        })
    }

    fn var_index_keys(&self) -> bool {
        self.attributes & TREE_VARIABLE_INDEX_KEYS != 0
    }

    fn read_node(
        &self,
        image: &mut Image,
        volume: &Volume,
        index: u32,
    ) -> Result<(Vec<u8>, NodeHeader)> {
        if index >= self.node_count {
            return Err(damaged(format!(
                "a B-tree node index {index} is outside the tree"
            )));
        }
        if !map_bit(&self.map, index)? {
            return Err(damaged(format!(
                "B-tree node {index} is not marked in use"
            )));
        }
        let offset = u64::from(index)
            .checked_mul(self.node_size as u64)
            .ok_or_else(|| damaged("a B-tree node offset overflows"))?;
        if offset
            .checked_add(self.node_size as u64)
            .is_none_or(|end| end > self.fork.logical_size)
        {
            return Err(damaged("a B-tree node runs past its fork"));
        }
        let mut node = vec![0u8; self.node_size];
        self.fork.read(image, volume, offset, &mut node)?;
        let header = parse_node_header(&node)?;
        Ok((node, header))
    }

    fn key_layout(&self, record: &[u8], is_index: bool) -> Result<(usize, usize, usize)> {
        let big = self.flavor.big_keys();
        let fixed_index = is_index && !self.var_index_keys();
        if fixed_index {
            let max = usize::from(self.max_key_len);
            let (offset, storage) = if big {
                (2, max.checked_add(2))
            } else {
                (1, max.checked_add(1))
            };
            let storage = storage.ok_or_else(|| damaged("a B-tree key length overflows"))?;
            if storage > record.len() {
                return Err(damaged("a fixed B-tree index key is shorter than its full length"));
            }
            Ok((offset, max, storage))
        } else if big {
            if record.len() < 2 {
                return Err(damaged("a B-tree record is too short for its key length"));
            }
            let key_len = usize::from(be16(record, 0)?);
            if key_len > usize::from(self.max_key_len) {
                return Err(damaged("a B-tree key is longer than the tree's maximum"));
            }
            let storage = 2usize
                .checked_add(key_len)
                .ok_or_else(|| damaged("a B-tree key length overflows"))?;
            if storage > record.len() {
                return Err(damaged("a B-tree record is shorter than its key"));
            }
            Ok((2, key_len, storage))
        } else {
            if record.is_empty() {
                return Err(damaged("a B-tree record has no key length"));
            }
            let key_len = usize::from(record[0]);
            if key_len > usize::from(self.max_key_len) {
                return Err(damaged("a B-tree key is longer than the tree's maximum"));
            }
            let storage = (key_len | 1) + 1;
            if storage > record.len() {
                return Err(damaged("a B-tree record is shorter than its key"));
            }
            Ok((1, key_len, storage))
        }
    }

    fn validate_key(&self, key: &[u8]) -> Result<()> {
        match self.flavor {
            TreeFlavor::CatClassic => {
                need(key, 0, 6)?;
                let name_len = usize::from(key[5]);
                if name_len > 31 {
                    return Err(damaged("an HFS catalog key name is longer than 31 bytes"));
                }
                need(key, 6, name_len)?;
            }
            TreeFlavor::ExtClassic => {
                if key.len() != 7 {
                    return Err(damaged("an HFS extents key has the wrong length"));
                }
            }
            TreeFlavor::CatHfsPlus => {
                need(key, 0, 6)?;
                let name_len = usize::from(be16(key, 4)?);
                if name_len > 255 {
                    return Err(damaged(
                        "an HFS+ catalog key name is longer than 255 code units",
                    ));
                }
                let needed = 6usize
                    .checked_add(name_len * 2)
                    .ok_or_else(|| damaged("an HFS+ catalog key length overflows"))?;
                need(key, 0, needed)?;
            }
            TreeFlavor::ExtHfsPlus => {
                if key.len() != 10 {
                    return Err(damaged("an HFS+ extents key has the wrong length"));
                }
            }
            TreeFlavor::AttrHfsPlus => {
                need(key, 0, 12)?;
                let name_len = usize::from(be16(key, 10)?);
                if name_len > MAX_ATTR_NAME_UNITS {
                    return Err(damaged(
                        "an HFS+ attribute key name is longer than 127 code units",
                    ));
                }
                let needed = 12usize
                    .checked_add(name_len * 2)
                    .ok_or_else(|| damaged("an HFS+ attribute key length overflows"))?;
                need(key, 0, needed)?;
            }
        }
        Ok(())
    }

    fn record<'a>(
        &self,
        node: &'a [u8],
        header: &NodeHeader,
        rec_index: usize,
        is_index: bool,
    ) -> Result<RecordView<'a>> {
        if rec_index >= header.num_records {
            return Err(damaged("a B-tree record index is out of range"));
        }
        let start = header.offsets[rec_index];
        let end = header.offsets[rec_index + 1];
        let record = need(node, start, end - start)?;
        let (key_offset, key_len, storage) = self.key_layout(record, is_index)?;
        let key = need(record, key_offset, key_len)?;
        self.validate_key(key)?;
        let data = need(record, storage, record.len() - storage)?;
        let child = if is_index {
            if data.len() < 4 {
                return Err(damaged("a B-tree index record has no child pointer"));
            }
            Some(be32(data, 0)?)
        } else {
            None
        };
        Ok(RecordView { key, data, child })
    }

    fn compare(&self, a: &[u8], b: &[u8]) -> Result<Ordering> {
        self.validate_key(a)?;
        self.validate_key(b)?;
        match self.flavor {
            TreeFlavor::CatClassic => {
                let parent_a = be32(a, 1)?;
                let parent_b = be32(b, 1)?;
                if parent_a != parent_b {
                    return Ok(parent_a.cmp(&parent_b));
                }
                let len_a = usize::from(a[5]);
                let len_b = usize::from(b[5]);
                let name_a = need(a, 6, len_a)?;
                let name_b = need(b, 6, len_b)?;
                for (&x, &y) in name_a.iter().zip(name_b.iter()) {
                    let x = fold_mac_byte(x);
                    let y = fold_mac_byte(y);
                    if x != y {
                        return Ok(x.cmp(&y));
                    }
                }
                Ok(len_a.cmp(&len_b))
            }
            TreeFlavor::CatHfsPlus => {
                let parent_a = be32(a, 0)?;
                let parent_b = be32(b, 0)?;
                if parent_a != parent_b {
                    return Ok(parent_a.cmp(&parent_b));
                }
                let units_a = hfsplus_key_units(a)?;
                let units_b = hfsplus_key_units(b)?;
                if self.casefold {
                    Ok(fold_units(&units_a)?.cmp(&fold_units(&units_b)?))
                } else {
                    Ok(units_a.cmp(&units_b))
                }
            }
            TreeFlavor::ExtClassic => {
                let cnid_a = be32(a, 1)?;
                let cnid_b = be32(b, 1)?;
                if cnid_a != cnid_b {
                    return Ok(cnid_a.cmp(&cnid_b));
                }
                if a[0] != b[0] {
                    return Ok(a[0].cmp(&b[0]));
                }
                Ok(be16(a, 5)?.cmp(&be16(b, 5)?))
            }
            TreeFlavor::ExtHfsPlus => {
                let cnid_a = be32(a, 2)?;
                let cnid_b = be32(b, 2)?;
                if cnid_a != cnid_b {
                    return Ok(cnid_a.cmp(&cnid_b));
                }
                if a[0] != b[0] {
                    return Ok(a[0].cmp(&b[0]));
                }
                Ok(be32(a, 6)?.cmp(&be32(b, 6)?))
            }
            TreeFlavor::AttrHfsPlus => {
                let file_a = be32(a, 2)?;
                let file_b = be32(b, 2)?;
                if file_a != file_b {
                    return Ok(file_a.cmp(&file_b));
                }
                let name_a = attribute_key_units(a)?;
                let name_b = attribute_key_units(b)?;
                if name_a != name_b {
                    return Ok(name_a.cmp(&name_b));
                }
                Ok(be32(a, 6)?.cmp(&be32(b, 6)?))
            }
        }
    }

    fn find(&self, image: &mut Image, volume: &Volume, search: &[u8]) -> Result<Option<Vec<u8>>> {
        self.validate_key(search)?;
        if self.depth == 0 {
            return Ok(None);
        }
        let mut index = self.root;
        let mut height = self.depth;
        let mut visited = HashSet::new();
        loop {
            if !visited.insert(index) {
                return Err(damaged("a B-tree search loops back on itself"));
            }
            let (node, header) = self.read_node(image, volume, index)?;
            if u16::from(header.height) != height {
                return Err(damaged("a B-tree node has the wrong height for its level"));
            }
            if height == 1 {
                if header.kind != NODE_LEAF {
                    return Err(damaged("a B-tree's bottom node is not a leaf"));
                }
                let mut low = 0usize;
                let mut high = header.num_records;
                while low < high {
                    let middle = (low + high) / 2;
                    let record = self.record(&node, &header, middle, false)?;
                    match self.compare(record.key, search)? {
                        Ordering::Less => low = middle + 1,
                        Ordering::Equal => return Ok(Some(record.data.to_vec())),
                        Ordering::Greater => high = middle,
                    }
                }
                return Ok(None);
            }
            if header.kind != NODE_INDEX {
                return Err(damaged("a B-tree internal node is not an index"));
            }
            let mut low = 0usize;
            let mut high = header.num_records;
            while low < high {
                let middle = (low + high) / 2;
                let record = self.record(&node, &header, middle, true)?;
                if self.compare(record.key, search)? == Ordering::Greater {
                    high = middle;
                } else {
                    low = middle + 1;
                }
            }
            if low == 0 {
                return Ok(None);
            }
            let record = self.record(&node, &header, low - 1, true)?;
            let child = record
                .child
                .ok_or_else(|| damaged("a B-tree index record has no child pointer"))?;
            if child == 0 || child >= self.node_count {
                return Err(damaged(
                    "a B-tree index record points at an invalid node",
                ));
            }
            index = child;
            height -= 1;
        }
    }

    fn walk_leaves<F>(&self, image: &mut Image, volume: &Volume, visitor: &mut F) -> Result<()>
    where
        F: FnMut(&[u8], &[u8]) -> Result<()>,
    {
        if self.depth == 0 {
            return Ok(());
        }
        let mut state = WalkState {
            image,
            volume,
            visited: HashSet::new(),
            leaves: Vec::new(),
            previous_key: None,
            count: 0,
            visitor,
        };
        state.node(self, self.root, self.depth)?;
        if state.count != self.leaf_records {
            return Err(damaged(
                "the number of leaf records disagrees with the B-tree header",
            ));
        }
        if state.leaves.is_empty() {
            if self.leaf_head != 0 || self.leaf_tail != 0 {
                return Err(damaged("the B-tree header names leaves for an empty tree"));
            }
        } else {
            if state.leaves[0].0 != self.leaf_head
                || state.leaves[state.leaves.len() - 1].0 != self.leaf_tail
            {
                return Err(damaged(
                    "the B-tree's leaf chain disagrees with its header",
                ));
            }
            for (index, &(_, next, prev)) in state.leaves.iter().enumerate() {
                let expected_next = state
                    .leaves
                    .get(index + 1)
                    .map_or(0, |leaf| leaf.0);
                let expected_prev = if index == 0 {
                    0
                } else {
                    state.leaves[index - 1].0
                };
                if next != expected_next || prev != expected_prev {
                    return Err(damaged(
                        "the B-tree's leaf links do not form a chain",
                    ));
                }
            }
        }
        Ok(())
    }
}

fn map_bit(map: &[u8], index: u32) -> Result<bool> {
    let byte_index = usize::try_from(u64::from(index) / 8)
        .map_err(|_| damaged("a B-tree node index overflows"))?;
    let byte = *map
        .get(byte_index)
        .ok_or_else(|| damaged("a B-tree node map is shorter than its node count"))?;
    Ok(byte & (0x80 >> (index % 8)) != 0)
}

/// The MacRoman lexical order with case folding, as classic HFS sorts catalog keys.
const MAC_CASEORDER: [u8; 256] = [
    0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0A, 0x0B, 0x0C, 0x0D, 0x0E,
    0x0F, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19, 0x1A, 0x1B, 0x1C, 0x1D,
    0x1E, 0x1F, 0x20, 0x22, 0x23, 0x28, 0x29, 0x2A, 0x2B, 0x2C, 0x2F, 0x30, 0x31, 0x32, 0x33,
    0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3A, 0x3B, 0x3C, 0x3D, 0x3E, 0x3F, 0x40, 0x41, 0x42,
    0x43, 0x44, 0x45, 0x46, 0x47, 0x48, 0x57, 0x59, 0x5D, 0x5F, 0x66, 0x68, 0x6A, 0x6C, 0x72,
    0x74, 0x76, 0x78, 0x7A, 0x7E, 0x8C, 0x8E, 0x90, 0x92, 0x95, 0x97, 0x9E, 0xA0, 0xA2, 0xA4,
    0xA7, 0xA9, 0xAA, 0xAB, 0xAC, 0xAD, 0x4E, 0x48, 0x57, 0x59, 0x5D, 0x5F, 0x66, 0x68, 0x6A,
    0x6C, 0x72, 0x74, 0x76, 0x78, 0x7A, 0x7E, 0x8C, 0x8E, 0x90, 0x92, 0x95, 0x97, 0x9E, 0xA0,
    0xA2, 0xA4, 0xA7, 0xAF, 0xB0, 0xB1, 0xB2, 0xB3, 0x4A, 0x4C, 0x5A, 0x60, 0x7B, 0x7F, 0x98,
    0x4F, 0x49, 0x51, 0x4A, 0x4B, 0x4C, 0x5A, 0x60, 0x63, 0x64, 0x65, 0x6E, 0x6F, 0x70, 0x71,
    0x7B, 0x84, 0x85, 0x86, 0x7F, 0x80, 0x9A, 0x9B, 0x9C, 0x98, 0xB4, 0xB5, 0xB6, 0xB7, 0xB8,
    0xB9, 0xBA, 0x94, 0xBB, 0xBC, 0xBD, 0xBE, 0xBF, 0xC0, 0x4D, 0x81, 0xC1, 0xC2, 0xC3, 0xC4,
    0xC5, 0xC6, 0xC7, 0xC8, 0xC9, 0xCA, 0xCB, 0x55, 0x8A, 0xCC, 0x4D, 0x81, 0xCD, 0xCE, 0xCF,
    0xD0, 0xD1, 0xD2, 0xD3, 0x26, 0x27, 0xD4, 0x20, 0x49, 0x4B, 0x80, 0x82, 0x82, 0xD5, 0xD6,
    0x24, 0x25, 0x2D, 0x2E, 0xD7, 0xD8, 0xA6, 0xD9, 0xDA, 0xDB, 0xDC, 0xDD, 0xDE, 0xDF, 0xE0,
    0xE1, 0xE2, 0xE3, 0xE4, 0xE5, 0xE6, 0xE7, 0xE8, 0xE9, 0xEA, 0xEB, 0xEC, 0xED, 0xEE, 0xEF,
    0xF0, 0xF1, 0xF2, 0xF3, 0xF4, 0xF5, 0xF6, 0xF7, 0xF8, 0xF9, 0xFA, 0xFB, 0xFC, 0xFD, 0xFE,
    0xFF,
];

fn fold_mac_byte(byte: u8) -> u8 {
    MAC_CASEORDER[usize::from(byte)]
}

fn hfsplus_key_units(key: &[u8]) -> Result<Vec<u16>> {
    let len = usize::from(be16(key, 4)?);
    let bytes = need(key, 6, len * 2)?;
    let mut units = Vec::with_capacity(len);
    for pair in bytes.chunks_exact(2) {
        units.push(u16::from_be_bytes([pair[0], pair[1]]));
    }
    Ok(units)
}

fn fold_units(units: &[u16]) -> Result<String> {
    let name = String::from_utf16(units)
        .map_err(|_| damaged("an HFS+ name contains an unpaired surrogate"))?;
    Ok(name.chars().flat_map(char::to_lowercase).collect())
}

fn attribute_key_units(key: &[u8]) -> Result<Vec<u16>> {
    let len = usize::from(be16(key, 10)?);
    if len > MAX_ATTR_NAME_UNITS {
        return Err(damaged(
            "an HFS+ attribute key name is longer than 127 code units",
        ));
    }
    let bytes = need(key, 12, len * 2)?;
    let mut units = Vec::with_capacity(len);
    for pair in bytes.chunks_exact(2) {
        units.push(u16::from_be_bytes([pair[0], pair[1]]));
    }
    Ok(units)
}

struct WalkState<'a, F> {
    image: &'a mut Image,
    volume: &'a Volume,
    visited: HashSet<u32>,
    leaves: Vec<(u32, u32, u32)>,
    previous_key: Option<Vec<u8>>,
    count: u32,
    visitor: &'a mut F,
}

impl<F> WalkState<'_, F>
where
    F: FnMut(&[u8], &[u8]) -> Result<()>,
{
    fn node(&mut self, tree: &BTree, index: u32, expected_height: u16) -> Result<()> {
        if !self.visited.insert(index) {
            return Err(damaged("a B-tree node is visited twice or loops"));
        }
        let (node, header) = tree.read_node(self.image, self.volume, index)?;
        if u16::from(header.height) != expected_height {
            return Err(damaged("a B-tree node has the wrong height for its level"));
        }
        if expected_height > 1 {
            if header.kind != NODE_INDEX {
                return Err(damaged("a B-tree internal node is not an index"));
            }
            let mut previous: Option<Vec<u8>> = None;
            for rec_index in 0..header.num_records {
                let record = tree.record(&node, &header, rec_index, true)?;
                if let Some(previous) = &previous {
                    if tree.compare(previous, record.key)? != Ordering::Less {
                        return Err(damaged("B-tree index keys are out of order"));
                    }
                }
                previous = Some(record.key.to_vec());
                let child = record
                    .child
                    .ok_or_else(|| damaged("a B-tree index record has no child pointer"))?;
                if child == 0 || child >= tree.node_count {
                    return Err(damaged(
                        "a B-tree index record points at an invalid node",
                    ));
                }
                self.node(tree, child, expected_height - 1)?;
            }
        } else {
            if header.kind != NODE_LEAF {
                return Err(damaged("a B-tree leaf node has the wrong node kind"));
            }
            self.leaves.push((index, header.next, header.prev));
            for rec_index in 0..header.num_records {
                let record = tree.record(&node, &header, rec_index, false)?;
                if let Some(previous) = &self.previous_key {
                    if tree.compare(previous, record.key)? != Ordering::Less {
                        return Err(damaged("B-tree leaf keys are out of order"));
                    }
                }
                self.previous_key = Some(record.key.to_vec());
                self.count = self
                    .count
                    .checked_add(1)
                    .ok_or_else(|| damaged("a B-tree holds too many leaf records"))?;
                (self.visitor)(record.key, record.data)?;
            }
        }
        Ok(())
    }
}

/// Decodes a UTF-16BE HFS+ string whose length field sits at `at`.
fn decode_hfsplus_raw(bytes: &[u8], at: usize) -> Result<String> {
    let len = usize::from(be16(bytes, at)?);
    if len > 255 {
        return Err(damaged(
            "an HFS+ catalog name is longer than 255 code units",
        ));
    }
    let data = need(bytes, at + 2, len * 2)?;
    let mut units = Vec::with_capacity(len);
    for pair in data.chunks_exact(2) {
        units.push(u16::from_be_bytes([pair[0], pair[1]]));
    }
    String::from_utf16(&units)
        .map_err(|_| damaged("an HFS+ name contains an unpaired surrogate"))
}

fn sanitize_name(raw: &str, hfs_plus: bool) -> Result<String> {
    let mut name = String::with_capacity(raw.len());
    for character in raw.chars() {
        match character {
            '/' => name.push(':'),
            '\0' if hfs_plus => name.push('\u{2400}'),
            '\0' => return Err(damaged("an HFS catalog name contains a nul character")),
            _ => name.push(character),
        }
    }
    if name.is_empty() || name == "." || name == ".." {
        return Err(damaged("a catalog record has an unusable name"));
    }
    Ok(name)
}

fn decode_mac_raw(bytes: &[u8], codepage: Option<&'static Encoding>) -> String {
    match codepage {
        Some(encoding) => encoding.decode(bytes).0.into_owned(),
        None => encoding_rs::MACINTOSH.decode(bytes).0.into_owned(),
    }
}

fn join_path(prefix: &str, name: &str) -> String {
    if prefix.is_empty() {
        name.to_string()
    } else {
        format!("{prefix}/{name}")
    }
}

#[derive(Clone)]
enum AttributeData {
    Inline(Vec<u8>),
    Fork(Fork),
}

impl AttributeData {
    fn len(&self) -> u64 {
        match self {
            AttributeData::Inline(bytes) => bytes.len() as u64,
            AttributeData::Fork(fork) => fork.logical_size,
        }
    }

    fn copy_range(
        &self,
        image: &mut Image,
        volume: &Volume,
        start: u64,
        end: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        if start >= end {
            return Ok(());
        }
        if end > self.len() {
            return Err(damaged("an attribute read runs past the end of its data"));
        }
        match self {
            AttributeData::Inline(bytes) => {
                let from = usize::try_from(start)
                    .map_err(|_| damaged("an attribute offset overflows"))?;
                let to =
                    usize::try_from(end).map_err(|_| damaged("an attribute offset overflows"))?;
                let data = bytes
                    .get(from..to)
                    .ok_or_else(|| damaged("an inline attribute is shorter than its size"))?;
                out.write_all(data)?;
                Ok(())
            }
            AttributeData::Fork(fork) => fork.copy_range(image, volume, start, end, out),
        }
    }
}

#[derive(Clone)]
struct Attribute {
    name: String,
    data: AttributeData,
}

fn read_attribute_prefix(
    data: &AttributeData,
    image: &mut Image,
    volume: &Volume,
    offset: u64,
    len: usize,
) -> Result<Vec<u8>> {
    let end = offset
        .checked_add(len as u64)
        .ok_or_else(|| damaged("an attribute offset overflows"))?;
    if end > data.len() {
        return Err(damaged("an attribute is shorter than its header"));
    }
    let mut bytes = vec![0u8; len];
    match data {
        AttributeData::Inline(source) => {
            let from = usize::try_from(offset)
                .map_err(|_| damaged("an attribute offset overflows"))?;
            let to = from
                .checked_add(len)
                .ok_or_else(|| damaged("an attribute offset overflows"))?;
            let slice = source
                .get(from..to)
                .ok_or_else(|| damaged("an inline attribute is shorter than its size"))?;
            bytes.copy_from_slice(slice);
        }
        AttributeData::Fork(fork) => fork.read(image, volume, offset, &mut bytes)?,
    }
    Ok(bytes)
}

#[derive(Clone)]
enum DecmpfsStorage {
    InlineRaw {
        data: AttributeData,
        offset: u64,
    },
    InlineZlib {
        payload: Vec<u8>,
    },
    ResourceZlib {
        fork: Fork,
        blocks: Vec<(u64, u64)>,
    },
}

#[derive(Clone)]
struct DecmpfsContent {
    size: u64,
    storage: DecmpfsStorage,
}

impl DecmpfsContent {
    fn copy_range(
        &self,
        image: &mut Image,
        volume: &Volume,
        start: u64,
        end: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        if start >= end {
            return Ok(());
        }
        if end > self.size {
            return Err(damaged("a decmpfs read runs past the file's size"));
        }
        match &self.storage {
            DecmpfsStorage::InlineRaw { data, offset } => {
                let from = offset
                    .checked_add(start)
                    .ok_or_else(|| damaged("a decmpfs offset overflows"))?;
                let to = offset
                    .checked_add(end)
                    .ok_or_else(|| damaged("a decmpfs offset overflows"))?;
                data.copy_range(image, volume, from, to, out)
            }
            DecmpfsStorage::InlineZlib { payload } => {
                copy_zlib_window(payload, self.size, start, end, out)
            }
            DecmpfsStorage::ResourceZlib { fork, blocks } => copy_resource_zlib(
                fork, blocks, self.size, start, end, image, volume, out,
            ),
        }
    }
}

fn copy_zlib_window(
    payload: &[u8],
    expected: u64,
    start: u64,
    end: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let mut decoder = ZlibDecoder::new(payload);
    let mut buffer = [0u8; COPY_CHUNK];
    let mut produced = 0u64;
    loop {
        let read = decoder
            .read(&mut buffer)
            .map_err(|error| damaged(format!("decmpfs zlib data is invalid: {error}")))?;
        if read == 0 {
            break;
        }
        produced = produced
            .checked_add(read as u64)
            .ok_or_else(|| damaged("decmpfs data expands past its declared size"))?;
        if produced > expected {
            return Err(damaged(
                "decmpfs zlib data expands past its declared size",
            ));
        }
        let chunk_start = produced - read as u64;
        let overlap_start = chunk_start.max(start);
        let overlap_end = produced.min(end);
        if overlap_start < overlap_end {
            let from = (overlap_start - chunk_start) as usize;
            let to = (overlap_end - chunk_start) as usize;
            out.write_all(&buffer[from..to])?;
        }
    }
    if produced != expected {
        return Err(damaged(
            "decmpfs zlib data is shorter than its declared size",
        ));
    }
    if decoder.total_in() != payload.len() as u64 {
        return Err(damaged("decmpfs zlib data has trailing bytes"));
    }
    Ok(())
}

fn decode_zlib_exact(input: &[u8], expected: usize) -> Result<Vec<u8>> {
    let mut decoder = ZlibDecoder::new(input);
    let mut decoded = Vec::with_capacity(expected);
    {
        let mut limited = (&mut decoder).take(expected as u64 + 1);
        limited
            .read_to_end(&mut decoded)
            .map_err(|error| damaged(format!("decmpfs zlib data is invalid: {error}")))?;
    }
    if decoded.len() != expected {
        return Err(damaged(
            "decmpfs zlib data does not expand to its declared size",
        ));
    }
    if decoder.total_in() != input.len() as u64 {
        return Err(damaged("decmpfs zlib data has trailing bytes"));
    }
    Ok(decoded)
}

#[allow(clippy::too_many_arguments)]
fn copy_resource_zlib(
    fork: &Fork,
    blocks: &[(u64, u64)],
    size: u64,
    start: u64,
    end: u64,
    image: &mut Image,
    volume: &Volume,
    out: &mut dyn Write,
) -> Result<()> {
    let mut position = start;
    while position < end {
        let chunk_index = position / DECMPFS_CHUNK_SIZE;
        let chunk_start = chunk_index
            .checked_mul(DECMPFS_CHUNK_SIZE)
            .ok_or_else(|| damaged("a decmpfs chunk offset overflows"))?;
        let chunk_len = usize::try_from((size - chunk_start).min(DECMPFS_CHUNK_SIZE))
            .map_err(|_| damaged("a decmpfs chunk is too large"))?;
        let chunk_end = chunk_start
            .checked_add(chunk_len as u64)
            .ok_or_else(|| damaged("a decmpfs chunk offset overflows"))?;
        let intersection_end = end.min(chunk_end);
        let &(offset, length) = blocks
            .get(usize::try_from(chunk_index).map_err(|_| damaged("a decmpfs chunk index overflows"))?)
            .ok_or_else(|| damaged("a decmpfs resource fork is missing a chunk"))?;
        let length_usize =
            usize::try_from(length).map_err(|_| damaged("a decmpfs block is too large"))?;
        if length_usize == 0 || length_usize > DECMPFS_CHUNK_SIZE as usize + 1 {
            return Err(damaged("a decmpfs resource block has an invalid length"));
        }
        let mut compressed = vec![0u8; length_usize];
        fork.read(image, volume, offset, &mut compressed)?;
        let decoded = if compressed[0] & 0x0F == 0x0F {
            if length_usize != 1 + chunk_len {
                return Err(damaged(
                    "a decmpfs stored block does not match its chunk size",
                ));
            }
            compressed[1..].to_vec()
        } else {
            decode_zlib_exact(&compressed, chunk_len)?
        };
        let from = usize::try_from(position - chunk_start)
            .map_err(|_| damaged("a decmpfs chunk offset overflows"))?;
        let to = usize::try_from(intersection_end - chunk_start)
            .map_err(|_| damaged("a decmpfs chunk offset overflows"))?;
        let slice = decoded
            .get(from..to)
            .ok_or_else(|| damaged("a decmpfs block is shorter than its chunk"))?;
        out.write_all(slice)?;
        position = intersection_end;
    }
    Ok(())
}

fn parse_zlib_resource_blocks(
    fork: &Fork,
    size: u64,
    image: &mut Image,
    volume: &Volume,
) -> std::result::Result<Vec<(u64, u64)>, String> {
    if fork.logical_size < 16 {
        return Err("its resource header is truncated".to_string());
    }
    let mut header = [0u8; 16];
    fork.read(image, volume, 0, &mut header)
        .map_err(|error| error.to_string())?;
    let data_offset = u64::from(be32(&header, 0).map_err(|error| error.to_string())?);
    let data_size = u64::from(be32(&header, 8).map_err(|error| error.to_string())?);
    if data_offset < 16 {
        return Err("its resource data offset lies inside its header".to_string());
    }
    if data_offset
        .checked_add(data_size)
        .is_none_or(|end| end > fork.logical_size)
    {
        return Err("its resource data lies outside the fork".to_string());
    }
    if data_size < 8 {
        return Err("its resource data section is too short".to_string());
    }
    let mut head = [0u8; 8];
    fork.read(image, volume, data_offset, &mut head)
        .map_err(|error| error.to_string())?;
    let _section_len = be32(&head, 0).map_err(|error| error.to_string())?;
    let num_blocks = u64::from(u32::from_le_bytes([head[4], head[5], head[6], head[7]]));
    if num_blocks > DECMPFS_MAX_BLOCKS {
        return Err("its block table is too large".to_string());
    }
    let table_end = 4u64
        .checked_add(
            num_blocks
                .checked_mul(8)
                .ok_or_else(|| "its block table size overflows".to_string())?,
        )
        .ok_or_else(|| "its block table size overflows".to_string())?;
    let relative_len = data_size
        .checked_sub(4)
        .ok_or_else(|| "its data section is too short".to_string())?;
    if table_end > relative_len {
        return Err("its block table runs past the data section".to_string());
    }
    if size == 0 {
        if num_blocks != 0 {
            return Err("its block count does not match its size".to_string());
        }
    } else if num_blocks != size.div_ceil(DECMPFS_CHUNK_SIZE) {
        return Err("its block count does not match its size".to_string());
    }
    let mut blocks = Vec::with_capacity(
        usize::try_from(num_blocks).map_err(|_| "its block table is too large".to_string())?,
    );
    let mut entry = [0u8; 8];
    for index in 0..num_blocks {
        let at = data_offset
            .checked_add(8)
            .and_then(|base| {
                index
                    .checked_mul(8)
                    .and_then(|delta| base.checked_add(delta))
            })
            .ok_or_else(|| "its block table offset overflows".to_string())?;
        fork.read(image, volume, at, &mut entry)
            .map_err(|error| error.to_string())?;
        let offset = u64::from(u32::from_le_bytes([
            entry[0], entry[1], entry[2], entry[3],
        ]));
        let length = u64::from(u32::from_le_bytes([
            entry[4], entry[5], entry[6], entry[7],
        ]));
        if offset < table_end {
            return Err("a resource block overlaps its block table".to_string());
        }
        if length == 0 || length > DECMPFS_CHUNK_SIZE + 1 {
            return Err("a resource block has an invalid length".to_string());
        }
        if offset
            .checked_add(length)
            .is_none_or(|end| end > relative_len)
        {
            return Err("a resource block runs past its data section".to_string());
        }
        let physical = data_offset
            .checked_add(4)
            .and_then(|base| base.checked_add(offset))
            .ok_or_else(|| "a resource block offset overflows".to_string())?;
        blocks.push((physical, length));
    }
    Ok(blocks)
}

fn decmpfs_content(
    path: &str,
    attr: Option<&Attribute>,
    resource: Option<&Fork>,
    fallback_size: u64,
    image: &mut Image,
    volume: &Volume,
) -> Result<(u64, Content)> {
    let Some(attr) = attr else {
        return Ok((
            fallback_size,
            Content::Unsupported(format!(
                "the HFS+ file {path:?} is compressed with decmpfs but has no com.apple.decmpfs attribute"
            )),
        ));
    };
    if attr.data.len() < 16 {
        return Ok((
            fallback_size,
            Content::Unsupported(format!(
                "the HFS+ file {path:?} has a decmpfs attribute shorter than its header"
            )),
        ));
    }
    let Ok(header) = read_attribute_prefix(&attr.data, image, volume, 0, 16) else {
        return Ok((
            fallback_size,
            Content::Unsupported(format!(
                "the HFS+ file {path:?} has an unreadable decmpfs attribute"
            )),
        ));
    };
    if &header[0..4] != b"fpmc" {
        return Ok((
            fallback_size,
            Content::Unsupported(format!(
                "the HFS+ file {path:?} has an invalid decmpfs magic"
            )),
        ));
    }
    let compression_type = u32::from_le_bytes([header[4], header[5], header[6], header[7]]);
    let size = u64::from_le_bytes([
        header[8], header[9], header[10], header[11], header[12], header[13], header[14],
        header[15],
    ]);
    let unsupported = |reason: String| -> Result<(u64, Content)> {
        Ok((size, Content::Unsupported(reason)))
    };
    match compression_type {
        1 => {
            let available = attr.data.len() - 16;
            if available < size {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} is shorter than its declared size"
                ));
            }
            if size == 0 {
                return Ok((0, Content::Empty));
            }
            Ok((
                size,
                Content::Decmpfs(DecmpfsContent {
                    size,
                    storage: DecmpfsStorage::InlineRaw {
                        data: attr.data.clone(),
                        offset: 16,
                    },
                }),
            ))
        }
        3 => {
            let available = attr.data.len() - 16;
            if available == 0 {
                if size == 0 {
                    return Ok((0, Content::Empty));
                }
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has no decmpfs payload"
                ));
            }
            if size > DECMPFS_MAX_INLINE_SIZE {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} is too large to decode inline"
                ));
            }
            let Ok(marker) = read_attribute_prefix(&attr.data, image, volume, 16, 1) else {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has an unreadable decmpfs payload"
                ));
            };
            if marker[0] & 0x0F == 0x0F {
                let raw_len = available - 1;
                if raw_len < size {
                    return unsupported(format!(
                        "the HFS+ compressed file {path:?} is shorter than its declared size"
                    ));
                }
                if size == 0 {
                    return Ok((0, Content::Empty));
                }
                Ok((
                    size,
                    Content::Decmpfs(DecmpfsContent {
                        size,
                        storage: DecmpfsStorage::InlineRaw {
                            data: attr.data.clone(),
                            offset: 17,
                        },
                    }),
                ))
            } else {
                if available > DECMPFS_MAX_INLINE_PAYLOAD {
                    return unsupported(format!(
                        "the HFS+ compressed file {path:?} has an oversized decmpfs payload"
                    ));
                }
                let Ok(payload_len) = usize::try_from(available) else {
                    return unsupported(format!(
                        "the HFS+ compressed file {path:?} has an oversized decmpfs payload"
                    ));
                };
                let Ok(payload) =
                    read_attribute_prefix(&attr.data, image, volume, 16, payload_len)
                else {
                    return unsupported(format!(
                        "the HFS+ compressed file {path:?} has an unreadable decmpfs payload"
                    ));
                };
                Ok((
                    size,
                    Content::Decmpfs(DecmpfsContent {
                        size,
                        storage: DecmpfsStorage::InlineZlib { payload },
                    }),
                ))
            }
        }
        4 => {
            let Some(fork) = resource else {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has no resource fork for its decmpfs data"
                ));
            };
            match parse_zlib_resource_blocks(fork, size, image, volume) {
                Ok(blocks) => Ok((
                    size,
                    Content::Decmpfs(DecmpfsContent {
                        size,
                        storage: DecmpfsStorage::ResourceZlib {
                            fork: fork.clone(),
                            blocks,
                        },
                    }),
                )),
                Err(reason) => unsupported(format!(
                    "the HFS+ compressed file {path:?} has an invalid decmpfs resource fork: {reason}"
                )),
            }
        }
        _ => unsupported(format!(
            "the HFS+ file {path:?} uses unsupported decmpfs compression type {compression_type}"
        )),
    }
}

#[derive(Clone)]
enum Content {
    Empty,
    Fork(Fork),
    Blob(AttributeData),
    Decmpfs(DecmpfsContent),
    Unsupported(String),
}

struct Member {
    content: Content,
}

#[derive(Clone)]
struct FolderRecord {
    parent: u32,
    name: String,
    modified: Option<i64>,
    attributes: u32,
}

#[derive(Clone)]
struct FileRecord {
    id: u32,
    parent: u32,
    name: String,
    modified: Option<i64>,
    attributes: u32,
    data: ForkSpec,
    resource: ForkSpec,
    compressed: bool,
    hardlink_ref: Option<u32>,
}

#[derive(Clone)]
struct ThreadRecord {
    parent: u32,
    name: String,
    is_file: bool,
}

#[derive(Clone)]
enum Child {
    Folder(u32),
    File(usize),
}

struct CatalogBuilder {
    hfs_plus: bool,
    block_size: u64,
    codepage: Option<&'static Encoding>,
    attributes: HashMap<u32, Vec<Attribute>>,
    folders: HashMap<u32, FolderRecord>,
    files: Vec<FileRecord>,
    files_by_id: HashMap<u32, usize>,
    children: HashMap<u32, Vec<Child>>,
    threads: HashMap<u32, ThreadRecord>,
    seen_ids: HashSet<u32>,
    root: Option<FolderRecord>,
    entries: Vec<Entry>,
    members: Vec<Member>,
    visited_dirs: HashSet<u32>,
    base_entries: usize,
}

impl CatalogBuilder {
    fn new(hfs_plus: bool, block_size: u64, codepage: Option<&'static Encoding>) -> Self {
        Self {
            hfs_plus,
            block_size,
            codepage,
            attributes: HashMap::new(),
            folders: HashMap::new(),
            files: Vec::new(),
            files_by_id: HashMap::new(),
            children: HashMap::new(),
            threads: HashMap::new(),
            seen_ids: HashSet::new(),
            root: None,
            entries: Vec::new(),
            members: Vec::new(),
            visited_dirs: HashSet::new(),
            base_entries: 0,
        }
    }

    fn record(&mut self, key: &[u8], data: &[u8]) -> Result<()> {
        if self.hfs_plus {
            self.record_hfsplus(key, data)
        } else {
            self.record_classic(key, data)
        }
    }

    fn record_hfsplus(&mut self, key: &[u8], data: &[u8]) -> Result<()> {
        need(key, 0, 6)?;
        let parent = be32(key, 0)?;
        let name_len = usize::from(be16(key, 4)?);
        let expected = 6usize
            .checked_add(name_len * 2)
            .ok_or_else(|| damaged("an HFS+ catalog key length overflows"))?;
        if key.len() != expected {
            return Err(damaged("an HFS+ catalog key has the wrong length"));
        }
        let raw_key_name = decode_hfsplus_raw(key, 4)?;
        let kind = be16(data, 0)?;
        match kind {
            1 => {
                if data.len() != 88 {
                    return Err(damaged(
                        "an HFS+ folder record has the wrong size",
                    ));
                }
                if raw_key_name.is_empty() {
                    return Err(damaged("an HFS+ folder key has an empty name"));
                }
                let name = sanitize_name(&raw_key_name, true)?;
                let id = be32(data, 8)?;
                let modified = hfs_time(be32(data, 16)?);
                let mode = be16(data, 42)?;
                let attributes = if mode == 0 { 0 } else { u32::from(mode) };
                self.add_folder(parent, name, id, modified, attributes)
            }
            2 => {
                if data.len() != 248 {
                    return Err(damaged("an HFS+ file record has the wrong size"));
                }
                if raw_key_name.is_empty() {
                    return Err(damaged("an HFS+ file key has an empty name"));
                }
                let name = sanitize_name(&raw_key_name, true)?;
                let id = be32(data, 8)?;
                let modified = hfs_time(be32(data, 16)?);
                let owner_flags = data[41];
                let mode = be16(data, 42)?;
                let attributes = if mode == 0 { 0 } else { u32::from(mode) };
                let file_type = need(data, 48, 4)?;
                let creator = need(data, 52, 4)?;
                let linked = file_type == b"hlnk".as_slice() && creator == b"hfs+".as_slice();
                let hardlink_ref = linked.then(|| be32(data, 44)).transpose()?;
                let compressed = owner_flags & 0x20 != 0;
                let fork = hfsplus_fork_spec(&data[88..168], id, 0)?;
                let resource = hfsplus_fork_spec(&data[168..248], id, RESOURCE_FORK_TYPE)?;
                self.add_file(
                    parent,
                    name,
                    id,
                    modified,
                    attributes,
                    fork,
                    resource,
                    compressed,
                    hardlink_ref,
                )
            }
            3 | 4 => {
                if !raw_key_name.is_empty() {
                    return Err(damaged("an HFS+ thread key names a record"));
                }
                need(data, 0, 10)?;
                let name_len = usize::from(be16(data, 8)?);
                if data.len() != 10 + name_len * 2 {
                    return Err(damaged(
                        "an HFS+ thread record has the wrong size",
                    ));
                }
                let thread_parent = be32(data, 4)?;
                let raw_name = decode_hfsplus_raw(data, 8)?;
                let name = sanitize_name(&raw_name, true)?;
                self.add_thread(parent, thread_parent, name, kind == 4)
            }
            _ => Err(damaged("an HFS+ catalog record has an unknown type")),
        }
    }

    fn record_classic(&mut self, key: &[u8], data: &[u8]) -> Result<()> {
        need(key, 0, 6)?;
        let parent = be32(key, 1)?;
        let name_len = usize::from(key[5]);
        if name_len > 31 || key.len() != 6 + name_len {
            return Err(damaged("an HFS catalog key has the wrong length"));
        }
        let raw_key_name = decode_mac_raw(need(key, 6, name_len)?, self.codepage);
        let kind = *data
            .first()
            .ok_or_else(|| damaged("an HFS catalog record has no type"))?;
        match kind {
            1 => {
                if data.len() != 70 {
                    return Err(damaged("an HFS folder record has the wrong size"));
                }
                if raw_key_name.is_empty() {
                    return Err(damaged("an HFS folder key has an empty name"));
                }
                let name = sanitize_name(&raw_key_name, false)?;
                let id = be32(data, 6)?;
                let modified = hfs_time(be32(data, 14)?);
                self.add_folder(parent, name, id, modified, 0)
            }
            2 => {
                if data.len() != 102 {
                    return Err(damaged("an HFS file record has the wrong size"));
                }
                if raw_key_name.is_empty() {
                    return Err(damaged("an HFS file key has an empty name"));
                }
                let name = sanitize_name(&raw_key_name, false)?;
                let id = be32(data, 20)?;
                let modified = hfs_time(be32(data, 48)?);
                let logical = be32(data, 26)?;
                let physical = be32(data, 30)?;
                let fork = classic_fork_spec(
                    need(data, 74, 12)?,
                    logical,
                    physical,
                    self.block_size,
                    id,
                    0,
                )?;
                let resource_logical = be32(data, 36)?;
                let resource_physical = be32(data, 40)?;
                let resource = classic_fork_spec(
                    need(data, 86, 12)?,
                    resource_logical,
                    resource_physical,
                    self.block_size,
                    id,
                    RESOURCE_FORK_TYPE,
                )?;
                self.add_file(
                    parent,
                    name,
                    id,
                    modified,
                    0,
                    fork,
                    resource,
                    false,
                    None,
                )
            }
            3 | 4 => {
                if name_len != 0 {
                    return Err(damaged("an HFS thread key names a record"));
                }
                if data.len() != 46 {
                    return Err(damaged("an HFS thread record has the wrong size"));
                }
                let thread_parent = be32(data, 10)?;
                let thread_len = usize::from(data[14]);
                if thread_len > 31 {
                    return Err(damaged("an HFS thread name is longer than 31 bytes"));
                }
                let raw_name = decode_mac_raw(
                    need(data, 15, thread_len)?,
                    self.codepage,
                );
                let name = sanitize_name(&raw_name, false)?;
                self.add_thread(parent, thread_parent, name, kind == 4)
            }
            _ => Err(damaged("an HFS catalog record has an unknown type")),
        }
    }

    fn add_folder(
        &mut self,
        parent: u32,
        name: String,
        id: u32,
        modified: Option<i64>,
        attributes: u32,
    ) -> Result<()> {
        if id == 0 || parent == 0 {
            return Err(damaged("a catalog folder has a zero identifier"));
        }
        if !self.seen_ids.insert(id) {
            return Err(damaged(format!(
                "catalog identifier {id} appears more than once"
            )));
        }
        let folder = FolderRecord {
            parent,
            name,
            modified,
            attributes,
        };
        if id == 2 {
            if parent != 1 {
                return Err(damaged("the root folder's parent is not identifier 1"));
            }
            self.root = Some(folder.clone());
        } else {
            self.children
                .entry(parent)
                .or_default()
                .push(Child::Folder(id));
        }
        self.folders.insert(id, folder);
        Ok(())
    }

    #[allow(clippy::too_many_arguments)]
    fn add_file(
        &mut self,
        parent: u32,
        name: String,
        id: u32,
        modified: Option<i64>,
        attributes: u32,
        data: ForkSpec,
        resource: ForkSpec,
        compressed: bool,
        hardlink_ref: Option<u32>,
    ) -> Result<()> {
        if id == 0 || parent == 0 || id == 2 {
            return Err(damaged("a catalog file has an invalid identifier"));
        }
        if !self.seen_ids.insert(id) {
            return Err(damaged(format!(
                "catalog identifier {id} appears more than once"
            )));
        }
        let index = self.files.len();
        self.files.push(FileRecord {
            id,
            parent,
            name,
            modified,
            attributes,
            data,
            resource,
            compressed,
            hardlink_ref,
        });
        self.files_by_id.insert(id, index);
        self.children
            .entry(parent)
            .or_default()
            .push(Child::File(index));
        Ok(())
    }

    fn add_thread(
        &mut self,
        key_parent: u32,
        parent: u32,
        name: String,
        is_file: bool,
    ) -> Result<()> {
        if key_parent == 0 || parent == 0 {
            return Err(damaged("a catalog thread has a zero identifier"));
        }
        if self
            .threads
            .insert(
                key_parent,
                ThreadRecord {
                    parent,
                    name,
                    is_file,
                },
            )
            .is_some()
        {
            return Err(damaged("a catalog thread appears more than once"));
        }
        Ok(())
    }

    fn validate_threads(&self) -> Result<()> {
        for (&id, thread) in &self.threads {
            if let Some(folder) = self.folders.get(&id) {
                if thread.is_file
                    || thread.parent != folder.parent
                    || thread.name != folder.name
                {
                    return Err(damaged(format!(
                        "the thread record for folder {id} disagrees with its folder record"
                    )));
                }
            } else if let Some(&index) = self.files_by_id.get(&id) {
                let file = &self.files[index];
                if !thread.is_file
                    || thread.parent != file.parent
                    || thread.name != file.name
                {
                    return Err(damaged(format!(
                        "the thread record for file {id} disagrees with its file record"
                    )));
                }
            } else {
                return Err(damaged(format!(
                    "a catalog thread references missing identifier {id}"
                )));
            }
        }
        Ok(())
    }

    fn push_entry(
        &mut self,
        name: String,
        is_directory: bool,
        size: u64,
        modified: Option<i64>,
        attributes: u32,
        member: Member,
    ) -> Result<()> {
        if self.entries.len() >= ENTRY_LIMIT {
            return Err(damaged("the volume holds too many entries to list"));
        }
        let index = self.entries.len();
        self.entries.push(Entry {
            index,
            name,
            is_directory,
            size,
            compressed: size,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified,
            attributes,
        });
        self.members.push(member);
        Ok(())
    }

    fn finish(
        mut self,
        image: &mut Image,
        volume: &Volume,
        extents_tree: &BTree,
    ) -> Result<(Vec<Entry>, Vec<Member>)> {
        if self.root.is_none() {
            return Err(damaged("the catalog has no root folder"));
        }
        self.validate_threads()?;
        let hardlinks = self.hardlink_targets();
        self.visited_dirs.insert(2);
        self.walk_folder(2, "", 0, &hardlinks, image, volume, extents_tree)?;
        let total = self.folders.len().saturating_sub(1) + self.files.len();
        if self.base_entries != total {
            return Err(damaged(format!(
                "{} catalog records are unreachable from the root folder",
                total.saturating_sub(self.base_entries)
            )));
        }
        Ok((self.entries, self.members))
    }

    fn hardlink_targets(&self) -> HashMap<u32, usize> {
        let Some(metadata_id) = self
            .folders
            .iter()
            .find(|(_, folder)| folder.parent == 2 && is_private_data_folder(&folder.name))
            .map(|(&id, _)| id)
        else {
            return HashMap::new();
        };
        let mut targets = HashMap::new();
        for (index, file) in self.files.iter().enumerate() {
            if file.parent != metadata_id {
                continue;
            }
            let Some(rest) = file.name.strip_prefix("iNode") else {
                continue;
            };
            if rest.is_empty() || !rest.bytes().all(|byte| byte.is_ascii_digit()) {
                continue;
            }
            if let Ok(reference) = rest.parse::<u32>() {
                targets.entry(reference).or_insert(index);
            }
        }
        targets
    }

    fn push_attributes(
        &mut self,
        path: &str,
        id: u32,
        modified: Option<i64>,
        attributes: u32,
    ) -> Result<()> {
        let Some(attrs) = self.attributes.get(&id).cloned() else {
            return Ok(());
        };
        for attr in attrs {
            let name = sanitize_attr_name(&attr.name)?;
            let size = attr.data.len();
            self.push_entry(
                format!("{path}:xattr:{name}"),
                false,
                size,
                modified,
                attributes,
                Member {
                    content: Content::Blob(attr.data),
                },
            )?;
        }
        Ok(())
    }

    fn push_resource(
        &mut self,
        path: &str,
        fork: &Fork,
        modified: Option<i64>,
        attributes: u32,
    ) -> Result<()> {
        if fork.logical_size == 0 {
            return Ok(());
        }
        self.push_entry(
            format!("{path}:rsrc"),
            false,
            fork.logical_size,
            modified,
            attributes,
            Member {
                content: Content::Fork(fork.clone()),
            },
        )
    }

    fn walk_folder(
        &mut self,
        id: u32,
        prefix: &str,
        depth: usize,
        hardlinks: &HashMap<u32, usize>,
        image: &mut Image,
        volume: &Volume,
        extents_tree: &BTree,
    ) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(damaged("the folder tree nests too deeply"));
        }
        let Some(children) = self.children.remove(&id) else {
            return Ok(());
        };
        for child in children {
            match child {
                Child::Folder(folder_id) => {
                    let folder = self
                        .folders
                        .get(&folder_id)
                        .cloned()
                        .ok_or_else(|| damaged("a catalog folder record is missing"))?;
                    let path = join_path(prefix, &folder.name);
                    if !self.visited_dirs.insert(folder_id) {
                        return Err(damaged(format!(
                            "the folder {path:?} appears twice or loops"
                        )));
                    }
                    self.push_entry(
                        path.clone(),
                        true,
                        0,
                        folder.modified,
                        folder.attributes,
                        Member {
                            content: Content::Empty,
                        },
                    )?;
                    self.base_entries += 1;
                    self.push_attributes(&path, folder_id, folder.modified, folder.attributes)?;
                    self.walk_folder(
                        folder_id,
                        &path,
                        depth + 1,
                        hardlinks,
                        image,
                        volume,
                        extents_tree,
                    )?;
                }
                Child::File(index) => {
                    let file = self
                        .files
                        .get(index)
                        .cloned()
                        .ok_or_else(|| damaged("a catalog file record is missing"))?;
                    let path = join_path(prefix, &file.name);
                    let mut broken_link = None;
                    let (source_id, source_file) = match file.hardlink_ref {
                        Some(reference) => {
                            if reference == 0 {
                                broken_link = Some(format!(
                                    "the HFS+ hard link {path:?} has an invalid link reference"
                                ));
                                (file.id, file.clone())
                            } else if let Some(&target_index) = hardlinks.get(&reference) {
                                let target = self
                                    .files
                                    .get(target_index)
                                    .cloned()
                                    .ok_or_else(|| {
                                        damaged("a catalog file record is missing")
                                    })?;
                                if target.hardlink_ref.is_some() || target.id == file.id {
                                    broken_link = Some(format!(
                                        "the HFS+ hard link {path:?} forms a loop"
                                    ));
                                    (file.id, file.clone())
                                } else {
                                    (target.id, target)
                                }
                            } else {
                                broken_link = Some(format!(
                                    "the HFS+ hard link {path:?} has no indirect node iNode{reference}"
                                ));
                                (file.id, file.clone())
                            }
                        }
                        None => (file.id, file.clone()),
                    };
                    let modified = source_file.modified;
                    let attributes = source_file.attributes;
                    let resource_fork = if source_file.resource.logical_size > 0
                        || source_file.resource.total_blocks > 0
                    {
                        Some(resolve_fork(
                            image,
                            volume,
                            Some(extents_tree),
                            &source_file.resource,
                        )?)
                    } else {
                        None
                    };
                    let (size, content) = if let Some(reason) = broken_link {
                        (0, Content::Unsupported(reason))
                    } else if source_file.compressed {
                        let attr = self.attributes.get(&source_id).and_then(|attrs| {
                            attrs
                                .iter()
                                .find(|attr| attr.name == "com.apple.decmpfs")
                        });
                        decmpfs_content(
                            &path,
                            attr,
                            resource_fork.as_ref(),
                            source_file.data.logical_size,
                            image,
                            volume,
                        )?
                    } else {
                        let fork = resolve_fork(
                            image,
                            volume,
                            Some(extents_tree),
                            &source_file.data,
                        )?;
                        (fork.logical_size, Content::Fork(fork))
                    };
                    self.push_entry(
                        path.clone(),
                        false,
                        size,
                        modified,
                        attributes,
                        Member { content },
                    )?;
                    self.base_entries += 1;
                    if let Some(fork) = &resource_fork {
                        self.push_resource(&path, fork, modified, attributes)?;
                    }
                    self.push_attributes(&path, source_id, modified, attributes)?;
                }
            }
        }
        Ok(())
    }
}

fn is_private_data_folder(name: &str) -> bool {
    name.starts_with("\0\0\0\0HFS+ Private Data")
        || name.starts_with("\u{2400}\u{2400}\u{2400}\u{2400}HFS+ Private Data")
}

fn sanitize_attr_name(raw: &str) -> Result<String> {
    let mut name = String::with_capacity(raw.len());
    for character in raw.chars() {
        match character {
            '/' => name.push(':'),
            '\0' => name.push('\u{2400}'),
            _ => name.push(character),
        }
    }
    if name.is_empty() {
        return Err(damaged("an HFS+ attribute has an empty name"));
    }
    Ok(name)
}

struct RawAttrRecord {
    file_id: u32,
    start_block: u32,
    name: String,
    data: Vec<u8>,
}

fn parse_attribute_key(key: &[u8]) -> Result<(u32, u32, String)> {
    need(key, 0, 12)?;
    let file_id = be32(key, 2)?;
    let start_block = be32(key, 6)?;
    let name_len = usize::from(be16(key, 10)?);
    if name_len > MAX_ATTR_NAME_UNITS {
        return Err(damaged(
            "an HFS+ attribute key name is longer than 127 code units",
        ));
    }
    let expected = 12usize
        .checked_add(name_len * 2)
        .ok_or_else(|| damaged("an HFS+ attribute key length overflows"))?;
    if key.len() != expected {
        return Err(damaged("an HFS+ attribute key has the wrong length"));
    }
    let units = attribute_key_units(key)?;
    let name = String::from_utf16(&units)
        .map_err(|_| damaged("an HFS+ attribute name contains an unpaired surrogate"))?;
    Ok((file_id, start_block, name))
}

fn build_attributes(
    records: Vec<RawAttrRecord>,
    volume: &Volume,
) -> Result<HashMap<u32, Vec<Attribute>>> {
    let mut map: HashMap<u32, Vec<Attribute>> = HashMap::new();
    let mut index = 0usize;
    while index < records.len() {
        let file_id = records[index].file_id;
        let name = records[index].name.clone();
        let start = index;
        while index < records.len()
            && records[index].file_id == file_id
            && records[index].name == name
        {
            index += 1;
        }
        let group = &records[start..index];
        let first = &group[0];
        if first.data.len() < 4 {
            return Err(damaged(
                "an HFS+ attribute record is shorter than its type",
            ));
        }
        match be32(&first.data, 0)? {
            0x10 => {
                if first.data.len() < 16 {
                    return Err(damaged("an HFS+ inline attribute record is truncated"));
                }
                let size = be32(&first.data, 12)? as usize;
                let value = need(&first.data, 16, size)?.to_vec();
                map.entry(file_id).or_default().push(Attribute {
                    name,
                    data: AttributeData::Inline(value),
                });
            }
            0x20 => {
                if first.data.len() < 88 {
                    return Err(damaged("an HFS+ fork attribute record is truncated"));
                }
                let spec = hfsplus_fork_spec(&first.data[8..88], 0, 0)?;
                let mut extents = Vec::new();
                let mut logical = 0u64;
                append_extents(
                    volume,
                    &spec.initial,
                    &mut logical,
                    &mut extents,
                    spec.total_blocks,
                )?;
                for record in &group[1..] {
                    if record.data.len() < 4 {
                        return Err(damaged(
                            "an HFS+ attribute record is shorter than its type",
                        ));
                    }
                    if be32(&record.data, 0)? != 0x30 {
                        continue;
                    }
                    if record.data.len() < 72 {
                        return Err(damaged("an HFS+ attribute extents record is truncated"));
                    }
                    if logical >= spec.total_blocks {
                        break;
                    }
                    if u64::from(record.start_block) != logical {
                        return Err(damaged(
                            "an HFS+ attribute extents record has the wrong start block",
                        ));
                    }
                    let bytes = &record.data[8..72];
                    let mut entries = Vec::new();
                    for extent in 0..8 {
                        let start = u64::from(be32(bytes, extent * 8)?);
                        let count = u64::from(be32(bytes, extent * 8 + 4)?);
                        if count > 0 {
                            entries.push((start, count));
                        }
                    }
                    append_extents(
                        volume,
                        &entries,
                        &mut logical,
                        &mut extents,
                        spec.total_blocks,
                    )?;
                }
                if logical != spec.total_blocks {
                    return Err(damaged(
                        "an HFS+ attribute's extents do not cover its blocks",
                    ));
                }
                let covered = logical
                    .checked_mul(volume.block_size)
                    .ok_or_else(|| damaged("an HFS+ attribute's byte size overflows"))?;
                if spec.logical_size > covered {
                    return Err(damaged(
                        "an HFS+ attribute's logical size exceeds its extents",
                    ));
                }
                map.entry(file_id).or_default().push(Attribute {
                    name,
                    data: AttributeData::Fork(Fork {
                        logical_size: spec.logical_size,
                        extents,
                    }),
                });
            }
            0x30 => {}
            _ => {}
        }
    }
    Ok(map)
}

fn parse_attribute_tree(
    image: &mut Image,
    volume: &Volume,
    fork: Fork,
) -> Result<HashMap<u32, Vec<Attribute>>> {
    let tree = BTree::open(image, volume, fork, TreeFlavor::AttrHfsPlus, false)?;
    let mut raw = Vec::new();
    tree.walk_leaves(image, volume, &mut |key, data| {
        let (file_id, start_block, name) = parse_attribute_key(key)?;
        raw.push(RawAttrRecord {
            file_id,
            start_block,
            name,
            data: data.to_vec(),
        });
        Ok(())
    })?;
    build_attributes(raw, volume)
}

fn open_hfsplus(
    image: &mut Image,
    base: u64,
    codepage: Option<&'static Encoding>,
) -> Result<(Volume, Vec<Entry>, Vec<Member>)> {
    let header_at = base
        .checked_add(VOLUME_HEADER_OFFSET)
        .ok_or_else(|| damaged("the HFS+ volume header offset overflows"))?;
    let mut header = [0u8; VOLUME_HEADER_SIZE];
    image.read_at(header_at, &mut header)?;
    if &header[0..2] != b"H+" && &header[0..2] != b"HX" {
        return Err(damaged("the HFS+ volume header has the wrong signature"));
    }
    let hfsx = &header[0..2] == b"HX";
    let version = be16(&header, 2)?;
    if version < 4 || version > 5 {
        return Err(damaged(format!(
            "the HFS+ volume version {version} is not 4 or 5"
        )));
    }
    let block_size = u64::from(be32(&header, 40)?);
    let block_count = u64::from(be32(&header, 44)?);
    if block_size < 512 || !block_size.is_power_of_two() {
        return Err(damaged(format!(
            "the HFS+ allocation block size {block_size} is invalid"
        )));
    }
    if block_count == 0 {
        return Err(damaged("the HFS+ volume has no allocation blocks"));
    }
    let volume_bytes = block_count
        .checked_mul(block_size)
        .ok_or_else(|| damaged("the HFS+ volume size overflows"))?;
    let volume_end = base
        .checked_add(volume_bytes)
        .ok_or_else(|| damaged("the HFS+ volume offset overflows"))?;
    if volume_end > image.length {
        return Err(damaged(
            "the image is shorter than the HFS+ volume its header describes",
        ));
    }
    if volume_bytes < 2048 {
        return Err(damaged("the HFS+ volume is too small for its headers"));
    }

    let mut volume = Volume {
        alloc_offset: base,
        block_size,
        block_count,
        bitmap: Vec::new(),
    };

    let alloc_spec = hfsplus_fork_spec(need(&header, 112, 80)?, 6, 0)?;
    let ext_spec = hfsplus_fork_spec(need(&header, 192, 80)?, 3, 0)?;
    let cat_spec = hfsplus_fork_spec(need(&header, 272, 80)?, 4, 0)?;
    let attr_spec = hfsplus_fork_spec(need(&header, 352, 80)?, 8, 0)?;

    let ext_fork = resolve_fork(image, &volume, None, &ext_spec)?;
    let ext_tree = BTree::open(image, &volume, ext_fork, TreeFlavor::ExtHfsPlus, hfsx)?;
    let cat_fork = resolve_fork(image, &volume, Some(&ext_tree), &cat_spec)?;
    let cat_tree = BTree::open(image, &volume, cat_fork, TreeFlavor::CatHfsPlus, hfsx)?;
    let alloc_fork = resolve_fork(image, &volume, Some(&ext_tree), &alloc_spec)?;
    let bitmap_len = usize::try_from(block_count.div_ceil(8))
        .map_err(|_| damaged("the HFS+ allocation bitmap is too large"))?;
    if alloc_fork.logical_size < bitmap_len as u64 {
        return Err(damaged(
            "the HFS+ allocation file is shorter than the volume bitmap",
        ));
    }
    let mut bitmap = vec![0u8; bitmap_len];
    alloc_fork.read(image, &volume, 0, &mut bitmap)?;
    volume.bitmap = bitmap;

    let attributes = if attr_spec.total_blocks != 0 || attr_spec.logical_size != 0 {
        let attr_fork = resolve_fork(image, &volume, Some(&ext_tree), &attr_spec)?;
        parse_attribute_tree(image, &volume, attr_fork)?
    } else {
        HashMap::new()
    };

    let mut builder = CatalogBuilder::new(true, block_size, codepage);
    builder.attributes = attributes;
    cat_tree.walk_leaves(image, &volume, &mut |key, data| builder.record(key, data))?;
    let (entries, members) = builder.finish(image, &volume, &ext_tree)?;
    Ok((volume, entries, members))
}

fn open_hfs(
    image: &mut Image,
    codepage: Option<&'static Encoding>,
) -> Result<(Volume, Vec<Entry>, Vec<Member>)> {
    let mut mdb = [0u8; VOLUME_HEADER_SIZE];
    image.read_at(VOLUME_HEADER_OFFSET, &mut mdb)?;
    if &mdb[0..2] != b"BD" {
        return Err(damaged(
            "the HFS master directory block has the wrong signature",
        ));
    }
    let block_size = u64::from(be32(&mdb, 20)?);
    let block_count = u64::from(be16(&mdb, 18)?);
    let bitmap_start = u64::from(be16(&mdb, 14)?);
    let data_start = u64::from(be16(&mdb, 28)?);
    if block_size < 512 || block_size % 512 != 0 {
        return Err(damaged(format!(
            "the HFS allocation block size {block_size} is invalid"
        )));
    }
    if block_count == 0 {
        return Err(damaged("the HFS volume has no allocation blocks"));
    }
    let alloc_offset = data_start
        .checked_mul(512)
        .ok_or_else(|| damaged("the HFS allocation area offset overflows"))?;
    let volume_bytes = block_count
        .checked_mul(block_size)
        .ok_or_else(|| damaged("the HFS volume size overflows"))?;
    let volume_end = alloc_offset
        .checked_add(volume_bytes)
        .ok_or_else(|| damaged("the HFS volume end overflows"))?;
    if volume_end > image.length {
        return Err(damaged(
            "the image is shorter than the HFS volume its master directory block describes",
        ));
    }
    let bitmap_offset = bitmap_start
        .checked_mul(512)
        .ok_or_else(|| damaged("the HFS volume bitmap offset overflows"))?;
    let bitmap_len = usize::try_from(block_count.div_ceil(8))
        .map_err(|_| damaged("the HFS volume bitmap is too large"))?;
    let bitmap_end = bitmap_offset
        .checked_add(bitmap_len as u64)
        .ok_or_else(|| damaged("the HFS volume bitmap end overflows"))?;
    if bitmap_end > image.length {
        return Err(damaged("the HFS volume bitmap runs past the image"));
    }
    let mut bitmap = vec![0u8; bitmap_len];
    image.read_at(bitmap_offset, &mut bitmap)?;

    let volume = Volume {
        alloc_offset,
        block_size,
        block_count,
        bitmap,
    };

    let ext_size = be32(&mdb, 130)?;
    let ext_spec = classic_fork_spec(
        need(&mdb, 134, 12)?,
        ext_size,
        ext_size,
        block_size,
        3,
        0,
    )?;
    let ext_fork = resolve_fork(image, &volume, None, &ext_spec)?;
    let ext_tree = BTree::open(image, &volume, ext_fork, TreeFlavor::ExtClassic, false)?;

    let cat_size = be32(&mdb, 146)?;
    let cat_spec = classic_fork_spec(
        need(&mdb, 150, 12)?,
        cat_size,
        cat_size,
        block_size,
        4,
        0,
    )?;
    let cat_fork = resolve_fork(image, &volume, Some(&ext_tree), &cat_spec)?;
    let cat_tree = BTree::open(image, &volume, cat_fork, TreeFlavor::CatClassic, false)?;

    let mut builder = CatalogBuilder::new(false, block_size, codepage);
    cat_tree.walk_leaves(image, &volume, &mut |key, data| builder.record(key, data))?;
    let (entries, members) = builder.finish(image, &volume, &ext_tree)?;
    Ok((volume, entries, members))
}

/// Opens an HFS or HFS+ image: parse the volume header, open the B-trees, and walk the catalog.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let file = File::open(path)?;
    let length = file.metadata()?.len();
    let mut image = Image { file, length };
    let mut header = [0u8; VOLUME_HEADER_SIZE];
    image.read_at(VOLUME_HEADER_OFFSET, &mut header)?;

    if &header[0..2] == b"H+" || &header[0..2] == b"HX" {
        let (volume, entries, members) = open_hfsplus(&mut image, 0, options.codepage)?;
        return Ok(Box::new(Hfs {
            image,
            volume,
            entries,
            members,
        }));
    }
    if &header[0..2] != b"BD" {
        return Err(damaged("the image has no HFS or HFS+ volume header"));
    }

    // A classic HFS volume can be a wrapper around an embedded HFS+ volume.
    if &header[124..126] == b"H+" || &header[124..126] == b"HX" {
        let wrapper_block = u64::from(be32(&header, 20)?);
        let wrapper_start = u64::from(be16(&header, 28)?);
        let embedded = be32(&header, 126)?;
        let embedded_start = u64::from(embedded >> 16);
        let embedded_count = u64::from(embedded & 0xFFFF);
        if wrapper_block < 512 || wrapper_block % 512 != 0 || embedded_count == 0 {
            return Err(damaged(
                "the HFS wrapper's embedded volume fields are invalid",
            ));
        }
        let base = wrapper_start
            .checked_mul(512)
            .and_then(|start| {
                embedded_start
                    .checked_mul(wrapper_block)
                    .and_then(|offset| start.checked_add(offset))
            })
            .ok_or_else(|| damaged("the embedded HFS+ volume offset overflows"))?;
        let (volume, entries, members) = open_hfsplus(&mut image, base, options.codepage)?;
        return Ok(Box::new(Hfs {
            image,
            volume,
            entries,
            members,
        }));
    }

    let (volume, entries, members) = open_hfs(&mut image, options.codepage)?;
    Ok(Box::new(Hfs {
        image,
        volume,
        entries,
        members,
    }))
}

/// An opened image: its index, the allocation geometry and the file its forks point into.
struct Hfs {
    image: Image,
    volume: Volume,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Hfs {
    fn copy(&mut self, index: usize, start: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let Hfs {
            image,
            volume,
            entries,
            members,
        } = self;
        let entry = entries
            .get(index)
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        let member = members
            .get(index)
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        if let Content::Unsupported(reason) = &member.content {
            return Err(Error::Unsupported(reason.clone()));
        }
        if entry.is_directory || start >= entry.size {
            return Ok(());
        }
        let end = start.saturating_add(limit).min(entry.size);
        if start >= end {
            return Ok(());
        }
        match &member.content {
            Content::Empty => Ok(()),
            Content::Unsupported(reason) => Err(Error::Unsupported(reason.clone())),
            Content::Fork(fork) => fork.copy_range(image, volume, start, end, out),
            Content::Blob(data) => data.copy_range(image, volume, start, end, out),
            Content::Decmpfs(decmpfs) => {
                decmpfs.copy_range(image, volume, start, end, out)
            }
        }
    }
}

impl Archive for Hfs {
    fn format(&self) -> Format {
        Format::Hfs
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
