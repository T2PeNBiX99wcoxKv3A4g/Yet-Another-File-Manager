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
//! B-tree supplies the `com.apple.decmpfs` metadata used to decode compressed files: stored inline
//! types 1/3/9, inline zlib/LZVN/LZFSE types 3/7/11, and resource-fork chunked types 4/8/10/12
//! (zlib, LZVN, stored raw and LZFSE). The pure-Rust LZVN and LZFSE decoders validate exact sizes,
//! end markers and trailing input; LZBitmap types 13/14 and dataless placeholders remain refused
//! with [`Error::Unsupported`]. HFS+ indirect-node hard links (`hlnk`/`hfs+`) resolve to the
//! content of their `iNodeN` file in the private metadata folder. A hard link or compressed file
//! that cannot be resolved is listed but extraction refuses it with [`Error::Unsupported`].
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
/// Largest compressed input chunk (LZVN/LZFSE) a decmpfs block may hold.
const DECMPFS_MAX_CODEC_INPUT: usize = 69_632;
/// Largest weighted size this reader decodes inline for LZVN/LZFSE.
const DECMPFS_MAX_INLINE_DECODED: u64 = 64 << 20;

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
    InlineLzvn {
        payload: Vec<u8>,
        decoded_size: usize,
    },
    InlineLzfse {
        payload: Vec<u8>,
        decoded_size: usize,
    },
    Resource {
        codec: ResourceCodec,
        fork: Fork,
        blocks: Vec<(u64, u64)>,
    },
}

#[derive(Clone)]
struct DecmpfsContent {
    size: u64,
    storage: DecmpfsStorage,
}

struct ForkSource<'a> {
    fork: &'a Fork,
    image: &'a mut Image,
    volume: &'a Volume,
}

impl DataSource for ForkSource<'_> {
    fn len(&self) -> u64 {
        self.fork.logical_size
    }

    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> Result<()> {
        self.fork.read(self.image, self.volume, offset, buf)
    }
}

fn copy_decoded_window(
    decoded: &[u8],
    start: u64,
    end: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let from = usize::try_from(start).map_err(|_| damaged("a decmpfs offset overflows"))?;
    let to = usize::try_from(end).map_err(|_| damaged("a decmpfs offset overflows"))?;
    let slice = decoded
        .get(from..to)
        .ok_or_else(|| damaged("decoded decmpfs data is shorter than its declared size"))?;
    out.write_all(slice)?;
    Ok(())
}

impl DecmpfsContent {
    fn copy_range(
        &self,
        image: &mut Image,
        volume: &Volume,
        member: usize,
        cache: &mut Option<DecodedChunkCache>,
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
                if let Some(decoded) = inline_cache_get(cache, member) {
                    return copy_decoded_window(decoded, start, end, out);
                }

                if self.size <= INLINE_CACHE_LIMIT as u64 {
                    let expected = usize::try_from(self.size).map_err(|_| {
                        damaged("a decmpfs inline size does not fit this machine")
                    })?;
                    let mut decoded = cache.take().map_or_else(Vec::new, |cached| cached.data);
                    decode_zlib_exact_into(payload, expected, &mut decoded)?;
                    copy_decoded_window(&decoded, start, end, out)?;
                    inline_cache_put(cache, member, decoded);
                    Ok(())
                } else {
                    copy_zlib_window(payload, self.size, start, end, out)
                }
            }
            DecmpfsStorage::InlineLzvn {
                payload,
                decoded_size,
            } => {
                if let Some(decoded) = inline_cache_get(cache, member) {
                    return copy_decoded_window(decoded, start, end, out);
                }

                let mut decoded = cache.take().map_or_else(Vec::new, |cached| cached.data);
                decode_lzvn_exact_into(payload, *decoded_size, &mut decoded)?;
                copy_decoded_window(&decoded, start, end, out)?;
                inline_cache_put(cache, member, decoded);
                Ok(())
            }
            DecmpfsStorage::InlineLzfse {
                payload,
                decoded_size,
            } => {
                if let Some(decoded) = inline_cache_get(cache, member) {
                    return copy_decoded_window(decoded, start, end, out);
                }

                let mut decoded = cache.take().map_or_else(Vec::new, |cached| cached.data);
                decode_lzfse_exact_into(payload, *decoded_size, &mut decoded)?;
                copy_decoded_window(&decoded, start, end, out)?;
                inline_cache_put(cache, member, decoded);
                Ok(())
            }
            DecmpfsStorage::Resource {
                codec,
                fork,
                blocks,
            } => {
                let mut source = ForkSource {
                    fork,
                    image: &mut *image,
                    volume,
                };
                copy_resource_chunks(
                    *codec,
                    &mut source,
                    blocks,
                    self.size,
                    start,
                    end,
                    member,
                    cache,
                    out,
                )
            }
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

pub(crate) fn decode_zlib_exact_into(input: &[u8], expected: usize, decoded: &mut Vec<u8>) -> Result<()> {
    let mut state = flate2::Decompress::new(true);
    decode_zlib_exact_into_with(input, expected, decoded, &mut state)
}

fn decode_zlib_exact_into_with(
    input: &[u8],
    expected: usize,
    decoded: &mut Vec<u8>,
    state: &mut flate2::Decompress,
) -> Result<()> {
    decoded.clear();
    decoded.reserve(expected);
    state.reset(true);
    let mut buffer = [0u8; 32 * 1024];
    let mut consumed = 0usize;
    loop {
        let before_in = state.total_in();
        let before_out = state.total_out();
        let status = state
            .decompress(
                &input[consumed..],
                &mut buffer,
                flate2::FlushDecompress::None,
            )
            .map_err(|error| damaged(format!("decmpfs zlib data is invalid: {error}")))?;
        let used = (state.total_in() - before_in) as usize;
        let produced = (state.total_out() - before_out) as usize;
        consumed = consumed
            .checked_add(used)
            .ok_or_else(|| damaged("decmpfs zlib data is invalid: input overflows"))?;
        if decoded.len().saturating_add(produced) > expected {
            return Err(damaged(
                "decmpfs zlib data does not expand to its declared size",
            ));
        }
        decoded.extend_from_slice(&buffer[..produced]);
        match status {
            flate2::Status::StreamEnd => break,
            flate2::Status::Ok | flate2::Status::BufError => {
                if used == 0 && produced == 0 {
                    return Err(damaged(format!(
                        "decmpfs zlib data is invalid: {}",
                        if consumed >= input.len() {
                            "unexpected end of stream"
                        } else {
                            "stream makes no progress"
                        }
                    )));
                }
            }
        }
    }
    if decoded.len() != expected {
        return Err(damaged(
            "decmpfs zlib data does not expand to its declared size",
        ));
    }
    if state.total_in() != input.len() as u64 {
        return Err(damaged("decmpfs zlib data has trailing bytes"));
    }
    Ok(())
}

/// A random-access byte source for compressed payloads and resource forks.
pub(crate) trait DataSource {
    fn len(&self) -> u64;
    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> Result<()>;
}

/// A borrowed byte slice used as a [`DataSource`].
pub(crate) struct SliceSource<'a>(pub &'a [u8]);

impl DataSource for SliceSource<'_> {
    fn len(&self) -> u64 {
        self.0.len() as u64
    }

    fn read_at(&mut self, offset: u64, buf: &mut [u8]) -> Result<()> {
        if buf.is_empty() {
            return Ok(());
        }
        let end = offset
            .checked_add(buf.len() as u64)
            .ok_or_else(|| damaged("a source read offset overflows"))?;
        if end > self.0.len() as u64 {
            return Err(damaged("a source read runs past its data"));
        }
        let from =
            usize::try_from(offset).map_err(|_| damaged("a source read offset overflows"))?;
        let to = usize::try_from(end).map_err(|_| damaged("a source read offset overflows"))?;
        buf.copy_from_slice(&self.0[from..to]);
        Ok(())
    }
}

fn little_u16(bytes: &[u8], at: usize) -> Result<u16> {
    let bytes = need(bytes, at, 2)?;
    Ok(u16::from_le_bytes([bytes[0], bytes[1]]))
}

fn little_u32(bytes: &[u8], at: usize) -> Result<u32> {
    let bytes = need(bytes, at, 4)?;
    Ok(u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]))
}

fn little_u64(bytes: &[u8], at: usize) -> Result<u64> {
    let bytes = need(bytes, at, 8)?;
    Ok(u64::from_le_bytes([
        bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7],
    ]))
}

#[derive(Clone, Copy)]
enum LzvnKind {
    SmallDistance,
    MediumDistance,
    LargeDistance,
    PreviousDistance,
    SmallMatch,
    LargeMatch,
    SmallLiteral,
    LargeLiteral,
    Nop,
    End,
}

fn lzvn_kind(opc: u8) -> Option<LzvnKind> {
    let kind = match opc {
        6 => LzvnKind::End,
        14 | 22 => LzvnKind::Nop,
        224 => LzvnKind::LargeLiteral,
        225..=239 => LzvnKind::SmallLiteral,
        240 => LzvnKind::LargeMatch,
        241..=255 => LzvnKind::SmallMatch,
        160..=191 => LzvnKind::MediumDistance,
        7 | 15 | 23 | 31 | 39 | 47 | 55 | 63 | 71 | 79 | 87 | 95 | 103 | 111 | 135 | 143
        | 151 | 159 | 199 | 207 => LzvnKind::LargeDistance,
        70 | 78 | 86 | 94 | 102 | 110 | 134 | 142 | 150 | 158 | 198 | 206 => {
            LzvnKind::PreviousDistance
        }
        _ if (opc & 7) <= 5
            && (opc <= 0x6D
                || (0x80..=0x9D).contains(&opc)
                || (0xC0..=0xCD).contains(&opc)) =>
        {
            LzvnKind::SmallDistance
        }
        _ => return None,
    };
    Some(kind)
}

/// Decodes one raw LZVN stream, requiring `expected` output bytes, an end marker and no trailing
/// input bytes.
pub(crate) fn decode_lzvn_exact(input: &[u8], expected: usize) -> Result<Vec<u8>> {
    let mut dst = Vec::new();
    decode_lzvn_exact_into(input, expected, &mut dst)?;
    Ok(dst)
}

pub(crate) fn decode_lzvn_exact_into(input: &[u8], expected: usize, dst: &mut Vec<u8>) -> Result<()> {
    let mut src = 0usize;
    dst.clear();
    dst.reserve(expected);
    let mut distance = 0usize;
    let mut ended = false;
    while !ended {
        if src >= input.len() {
            return Err(damaged("an LZVN stream ends without its end marker"));
        }
        let opc = input[src];
        let kind = lzvn_kind(opc).ok_or_else(|| damaged("an LZVN stream has an invalid opcode"))?;
        if matches!(kind, LzvnKind::End) {
            if input.len() - src < 8 {
                return Err(damaged("an LZVN stream's end marker is truncated"));
            }
            src += 8;
            ended = true;
            continue;
        }
        if matches!(kind, LzvnKind::Nop) {
            if input.len() - src <= 1 {
                return Err(damaged("an LZVN stream is truncated"));
            }
            src += 1;
            continue;
        }

        let mut opc_len = 1usize;
        let mut literal_len = 0usize;
        let mut match_len = 0usize;
        let mut new_distance = None;
        let mut has_match = true;

        match kind {
            LzvnKind::SmallLiteral => literal_len = usize::from(opc & 0x0F),
            LzvnKind::LargeLiteral => {
                if input.len() - src <= 2 {
                    return Err(damaged("an LZVN stream is truncated"));
                }
                opc_len = 2;
                literal_len = usize::from(input[src + 1]) + 16;
                has_match = false;
            }
            LzvnKind::SmallMatch => {
                match_len = usize::from(opc & 0x0F);
            }
            LzvnKind::LargeMatch => {
                if input.len() - src <= 2 {
                    return Err(damaged("an LZVN stream is truncated"));
                }
                opc_len = 2;
                match_len = usize::from(input[src + 1]) + 16;
            }
            LzvnKind::SmallDistance => {
                opc_len = 2;
                literal_len = usize::from((opc >> 6) & 0x03);
                match_len = usize::from((opc >> 3) & 0x07) + 3;
                if input.len() - src <= opc_len + literal_len {
                    return Err(damaged("an LZVN stream is truncated"));
                }
                new_distance =
                    Some((usize::from(opc & 0x07) << 8) | usize::from(input[src + 1]));
            }
            LzvnKind::MediumDistance => {
                opc_len = 3;
                literal_len = usize::from((opc >> 3) & 0x03);
                if input.len() - src <= opc_len + literal_len {
                    return Err(damaged("an LZVN stream is truncated"));
                }
                let opc23 = usize::from(u16::from_le_bytes([input[src + 1], input[src + 2]]));
                match_len = (((usize::from(opc & 0x07) << 2) | (opc23 & 0x03)) + 3) as usize;
                new_distance = Some((opc23 >> 2) & 0x3FFF);
            }
            LzvnKind::LargeDistance => {
                opc_len = 3;
                literal_len = usize::from((opc >> 6) & 0x03);
                match_len = usize::from((opc >> 3) & 0x07) + 3;
                if input.len() - src <= opc_len + literal_len {
                    return Err(damaged("an LZVN stream is truncated"));
                }
                new_distance = Some(usize::from(u16::from_le_bytes([
                    input[src + 1],
                    input[src + 2],
                ])));
            }
            LzvnKind::PreviousDistance => {
                literal_len = usize::from((opc >> 6) & 0x03);
                match_len = usize::from((opc >> 3) & 0x07) + 3;
                if input.len() - src <= opc_len + literal_len {
                    return Err(damaged("an LZVN stream is truncated"));
                }
            }
            LzvnKind::Nop | LzvnKind::End => unreachable!(),
        }
        if !has_match
            && !matches!(kind, LzvnKind::SmallLiteral | LzvnKind::LargeLiteral)
        {
            return Err(damaged("an LZVN stream has an invalid literal opcode"));
        }
        if matches!(kind, LzvnKind::SmallLiteral | LzvnKind::LargeLiteral) {
            has_match = false;
            if input.len() - src <= opc_len + literal_len {
                return Err(damaged("an LZVN stream is truncated"));
            }
        } else if !matches!(
            kind,
            LzvnKind::SmallDistance | LzvnKind::MediumDistance | LzvnKind::LargeDistance
        ) && !matches!(kind, LzvnKind::PreviousDistance)
            && input.len() - src <= opc_len
        {
            return Err(damaged("an LZVN stream is truncated"));
        }
        let literal_start = src + opc_len;
        if literal_len > 0 {
            if literal_len > expected.saturating_sub(dst.len()) {
                return Err(damaged("an LZVN stream expands past its declared size"));
            }
            dst.extend_from_slice(&input[literal_start..literal_start + literal_len]);
        }
        src = literal_start + literal_len;
        if !has_match {
            continue;
        }
        if let Some(value) = new_distance {
            distance = value;
        }
        if distance == 0 || distance > dst.len() {
            return Err(damaged("an LZVN match references before the output"));
        }
        if match_len > expected.saturating_sub(dst.len()) {
            return Err(damaged("an LZVN stream expands past its declared size"));
        }
        for _ in 0..match_len {
            let byte = dst[dst.len() - distance];
            dst.push(byte);
        }
    }
    if !ended {
        return Err(damaged("an LZVN stream ends without its end marker"));
    }
    if dst.len() != expected {
        return Err(damaged(
            "an LZVN stream does not expand to its declared size",
        ));
    }
    if src != input.len() {
        return Err(damaged("an LZVN stream has trailing bytes"));
    }
    Ok(())
}

const LZFSE_ENDOFSTREAM: u32 = 0x2478_7662;
const LZFSE_UNCOMPRESSED: u32 = 0x2D78_7662;
const LZFSE_COMPRESSED_V1: u32 = 0x3178_7662;
const LZFSE_COMPRESSED_V2: u32 = 0x3278_7662;
const LZFSE_COMPRESSED_LZVN: u32 = 0x6E78_7662;

const LZFSE_L_EXTRA_BITS: [u8; 20] = [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 5, 8,
];
const LZFSE_L_BASE_VALUE: [i32; 20] = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20, 28, 60,
];
const LZFSE_M_EXTRA_BITS: [u8; 20] = [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 8, 11,
];
const LZFSE_M_BASE_VALUE: [i32; 20] = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 24, 56, 312,
];
const LZFSE_D_EXTRA_BITS: [u8; 64] = [
    0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 7, 7,
    7, 7, 8, 8, 8, 8, 9, 9, 9, 9, 10, 10, 10, 10, 11, 11, 11, 11, 12, 12, 12, 12, 13, 13, 13, 13,
    14, 14, 14, 14, 15, 15, 15, 15,
];
const LZFSE_D_BASE_VALUE: [i32; 64] = [
    0, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 28, 36, 44, 52, 60, 76, 92, 108, 124, 156, 188, 220,
    252, 316, 380, 444, 508, 636, 764, 892, 1020, 1276, 1532, 1788, 2044, 2556, 3068, 3580, 4092,
    5116, 6140, 7164, 8188, 10236, 12284, 14332, 16380, 20476, 24572, 28668, 32764, 40956, 49148,
    57340, 65532, 81916, 98300, 114684, 131068, 163836, 196604, 229372,
];
const LZFSE_FREQ_NBITS: [u8; 32] = [
    2, 3, 2, 5, 2, 3, 2, 8, 2, 3, 2, 5, 2, 3, 2, 14, 2, 3, 2, 5, 2, 3, 2, 8, 2, 3, 2, 5, 2, 3,
    2, 14,
];
const LZFSE_FREQ_VALUE: [i16; 32] = [
    0, 2, 1, 4, 0, 3, 1, -1, 0, 2, 1, 5, 0, 3, 1, -1, 0, 2, 1, 6, 0, 3, 1, -1, 0, 2, 1, 7, 0,
    3, 1, -1,
];

fn fse_mask(bits: u32) -> u64 {
    if bits == 0 {
        0
    } else if bits >= 64 {
        u64::MAX
    } else {
        (1u64 << bits) - 1
    }
}

#[derive(Clone, Copy, Default)]
struct FseDecodeEntry {
    k: u8,
    symbol: u8,
    delta: i32,
}

#[derive(Clone, Copy, Default)]
struct FseValueEntry {
    total_bits: u8,
    value_bits: u8,
    delta: i32,
    vbase: i32,
}

struct FseInStream {
    accum: u64,
    nbits: i32,
}

impl FseInStream {
    fn init(input: &[u8], n: i32, pos: &mut usize) -> Result<Self> {
        if !(-7..=0).contains(&n) {
            return Err(damaged("an LZFSE block has an invalid bit alignment"));
        }
        let (accum, nbits) = if n != 0 {
            if *pos < 8 {
                return Err(damaged("an LZFSE payload is truncated"));
            }
            *pos -= 8;
            let mut bytes = [0u8; 8];
            bytes.copy_from_slice(&input[*pos..*pos + 8]);
            (u64::from_le_bytes(bytes), n + 64)
        } else {
            if *pos < 7 {
                return Err(damaged("an LZFSE payload is truncated"));
            }
            *pos -= 7;
            let mut bytes = [0u8; 8];
            bytes[..7].copy_from_slice(&input[*pos..*pos + 7]);
            (u64::from_le_bytes(bytes), n + 56)
        };
        if !(56..=63).contains(&nbits) || (accum >> nbits) != 0 {
            return Err(damaged("an LZFSE payload has invalid leading bits"));
        }
        Ok(Self { accum, nbits })
    }

    fn flush(&mut self, input: &[u8], pos: &mut usize) -> Result<()> {
        let nbits = (63 - self.nbits) & !7;
        if nbits > 0 {
            let bytes = usize::try_from(nbits / 8)
                .map_err(|_| damaged("an LZFSE bit count overflows"))?;
            if *pos < bytes {
                return Err(damaged("an LZFSE payload is truncated"));
            }
            *pos -= bytes;
            let mut incoming = 0u64;
            for index in 0..bytes {
                incoming |= u64::from(input[*pos + index]) << (8 * index);
            }
            self.accum = (self.accum << nbits) | incoming;
            self.nbits += nbits;
        }
        if !(56..=63).contains(&self.nbits) || self.accum >> self.nbits != 0 {
            return Err(damaged("an LZFSE payload has invalid leading bits"));
        }
        Ok(())
    }

    fn pull(&mut self, n: i32) -> Result<u64> {
        if n < 0 || n > self.nbits {
            return Err(damaged("an LZFSE payload is truncated"));
        }
        self.nbits -= n;
        let result = self.accum >> self.nbits;
        self.accum &= fse_mask(self.nbits as u32);
        Ok(result)
    }
}

fn fse_init_decoder_table(
    nstates: usize,
    nsymbols: usize,
    freq: &[u16],
) -> Result<Vec<FseDecodeEntry>> {
    if freq.len() < nsymbols {
        return Err(damaged("an LZFSE frequency table is too short"));
    }
    let total: usize = freq[..nsymbols]
        .iter()
        .try_fold(0usize, |sum, &value| sum.checked_add(usize::from(value)))
        .ok_or_else(|| damaged("an LZFSE frequency table overflows"))?;
    if total != nstates {
        return Err(damaged("an LZFSE frequency table has the wrong total"));
    }
    let n_clz = (nstates as u32).leading_zeros() as i32;
    let nstates_i = i32::try_from(nstates)
        .map_err(|_| damaged("an LZFSE frequency table is too large"))?;
    let mut table = Vec::with_capacity(nstates);
    for (symbol, &value) in freq[..nsymbols].iter().enumerate() {
        let f = i32::from(value);
        if f == 0 {
            continue;
        }
        let k = (f as u32).leading_zeros() as i32 - n_clz;
        let j0 = ((2 * nstates_i) >> k) - f;
        for j in 0..f {
            let (bits, delta) = if j < j0 {
                (k, ((f + j) << k) - nstates_i)
            } else {
                (k - 1, (j - j0) << (k - 1))
            };
            table.push(FseDecodeEntry {
                k: bits as u8,
                symbol: symbol as u8,
                delta,
            });
        }
    }
    if table.len() != nstates {
        return Err(damaged("an LZFSE frequency table has the wrong total"));
    }
    Ok(table)
}

fn fse_init_value_decoder_table(
    nstates: usize,
    nsymbols: usize,
    freq: &[u16],
    extra_bits: &[u8],
    base_values: &[i32],
) -> Result<Vec<FseValueEntry>> {
    if freq.len() < nsymbols || extra_bits.len() < nsymbols || base_values.len() < nsymbols {
        return Err(damaged("an LZFSE value table is too short"));
    }
    let total: usize = freq[..nsymbols]
        .iter()
        .try_fold(0usize, |sum, &value| sum.checked_add(usize::from(value)))
        .ok_or_else(|| damaged("an LZFSE frequency table overflows"))?;
    if total != nstates {
        return Err(damaged("an LZFSE frequency table has the wrong total"));
    }
    let n_clz = (nstates as u32).leading_zeros() as i32;
    let nstates_i = i32::try_from(nstates)
        .map_err(|_| damaged("an LZFSE frequency table is too large"))?;
    let mut table = Vec::with_capacity(nstates);
    for symbol in 0..nsymbols {
        let f = i32::from(freq[symbol]);
        if f == 0 {
            continue;
        }
        let k = (f as u32).leading_zeros() as i32 - n_clz;
        let j0 = ((2 * nstates_i) >> k) - f;
        let value_bits = extra_bits[symbol];
        let vbase = base_values[symbol];
        for j in 0..f {
            let (total_bits, delta) = if j < j0 {
                (k + i32::from(value_bits), ((f + j) << k) - nstates_i)
            } else {
                (
                    (k - 1) + i32::from(value_bits),
                    (j - j0) << (k - 1),
                )
            };
            table.push(FseValueEntry {
                total_bits: total_bits as u8,
                value_bits,
                delta,
                vbase,
            });
        }
    }
    if table.len() != nstates {
        return Err(damaged("an LZFSE frequency table has the wrong total"));
    }
    Ok(table)
}

fn fse_decode_symbol(
    table: &[FseDecodeEntry],
    state: &mut usize,
    stream: &mut FseInStream,
) -> Result<u8> {
    let entry = *table
        .get(*state)
        .ok_or_else(|| damaged("an LZFSE FSE state is out of range"))?;
    let bits = stream.pull(i32::from(entry.k))? as i32;
    let next = entry.delta + bits;
    if next < 0 || next as usize >= table.len() {
        return Err(damaged("an LZFSE FSE state is out of range"));
    }
    *state = next as usize;
    Ok(entry.symbol)
}

fn fse_decode_value(
    table: &[FseValueEntry],
    state: &mut usize,
    stream: &mut FseInStream,
) -> Result<i32> {
    let entry = *table
        .get(*state)
        .ok_or_else(|| damaged("an LZFSE FSE state is out of range"))?;
    let bits = stream.pull(i32::from(entry.total_bits))?;
    let value_bits = u32::from(entry.value_bits);
    let next = entry.delta + (bits >> value_bits) as i32;
    if next < 0 || next as usize >= table.len() {
        return Err(damaged("an LZFSE FSE state is out of range"));
    }
    *state = next as usize;
    let value = entry.vbase + (bits & fse_mask(value_bits)) as i32;
    Ok(value)
}

struct LzfseHeader {
    n_raw_bytes: usize,
    n_literals: usize,
    n_matches: usize,
    literal_payload_bytes: usize,
    lmd_payload_bytes: usize,
    literal_bits: i32,
    literal_states: [usize; 4],
    lmd_bits: i32,
    l_state: usize,
    m_state: usize,
    d_state: usize,
    l_freq: [u16; 20],
    m_freq: [u16; 20],
    d_freq: [u16; 64],
    literal_freq: [u16; 256],
}

fn lzfse_get_field(value: u64, offset: u32, bits: u32) -> u64 {
    if bits == 0 {
        0
    } else if bits >= 64 {
        value >> offset
    } else {
        (value >> offset) & ((1u64 << bits) - 1)
    }
}

fn lzfse_peek_bits_le(bytes: &[u8], bit_pos: usize, nbits: usize) -> Result<u64> {
    if nbits == 0 {
        return Ok(0);
    }
    let end_bit = bit_pos
        .checked_add(nbits)
        .ok_or_else(|| damaged("an LZFSE frequency table overflows"))?;
    if end_bit > bytes.len().saturating_mul(8) {
        return Err(damaged("an LZFSE frequency table is truncated"));
    }
    let first_byte = bit_pos / 8;
    let shift = bit_pos % 8;
    let needed = (shift + nbits + 7) / 8;
    let mut accum = 0u64;
    for index in 0..needed {
        accum |= u64::from(bytes[first_byte + index]) << (8 * index);
    }
    Ok((accum >> shift) & fse_mask(nbits as u32))
}

fn parse_lzfse_v1_header(input: &[u8]) -> Result<(LzfseHeader, usize)> {
    // The C structure is 770 bytes of fields plus two bytes of tail padding.
    const HEADER_SIZE: usize = 772;
    if input.len() < HEADER_SIZE {
        return Err(damaged("an LZFSE V1 block header is truncated"));
    }
    if little_u32(input, 0)? != LZFSE_COMPRESSED_V1 {
        return Err(damaged("an LZFSE V1 block has the wrong magic"));
    }
    let n_raw_bytes = little_u32(input, 4)? as usize;
    let _n_payload_bytes = little_u32(input, 8)? as usize;
    let n_literals = little_u32(input, 12)? as usize;
    let n_matches = little_u32(input, 16)? as usize;
    let literal_payload_bytes = little_u32(input, 20)? as usize;
    let lmd_payload_bytes = little_u32(input, 24)? as usize;
    let literal_bits = little_u32(input, 28)? as i32;
    let mut literal_states = [0usize; 4];
    for (index, state) in literal_states.iter_mut().enumerate() {
        *state = usize::from(little_u16(input, 32 + index * 2)?);
    }
    let lmd_bits = little_u32(input, 40)? as i32;
    let l_state = usize::from(little_u16(input, 44)?);
    let m_state = usize::from(little_u16(input, 46)?);
    let d_state = usize::from(little_u16(input, 48)?);
    let mut l_freq = [0u16; 20];
    for (index, slot) in l_freq.iter_mut().enumerate() {
        *slot = little_u16(input, 50 + index * 2)?;
    }
    let mut m_freq = [0u16; 20];
    for (index, slot) in m_freq.iter_mut().enumerate() {
        *slot = little_u16(input, 90 + index * 2)?;
    }
    let mut d_freq = [0u16; 64];
    for (index, slot) in d_freq.iter_mut().enumerate() {
        *slot = little_u16(input, 130 + index * 2)?;
    }
    let mut literal_freq = [0u16; 256];
    for (index, slot) in literal_freq.iter_mut().enumerate() {
        *slot = little_u16(input, 258 + index * 2)?;
    }
    Ok((
        LzfseHeader {
            n_raw_bytes,
            n_literals,
            n_matches,
            literal_payload_bytes,
            lmd_payload_bytes,
            literal_bits,
            literal_states,
            lmd_bits,
            l_state,
            m_state,
            d_state,
            l_freq,
            m_freq,
            d_freq,
            literal_freq,
        },
        HEADER_SIZE,
    ))
}

fn decode_lzfse_freq_tables(bytes: &[u8]) -> Result<([u16; 20], [u16; 20], [u16; 64], [u16; 256])> {
    let mut freqs = [0u16; 20 + 20 + 64 + 256];
    let mut bit_pos = 0usize;
    let total_bits = bytes.len().saturating_mul(8);
    for slot in freqs.iter_mut() {
        if bit_pos >= total_bits {
            return Err(damaged("an LZFSE frequency table is truncated"));
        }
        let available = total_bits - bit_pos;
        let low = lzfse_peek_bits_le(bytes, bit_pos, available.min(5))? as usize;
        let nbits = usize::from(LZFSE_FREQ_NBITS[low]);
        if nbits > 14 || bit_pos + nbits > total_bits {
            return Err(damaged("an LZFSE frequency table is truncated"));
        }
        let bits = lzfse_peek_bits_le(bytes, bit_pos, nbits)? as u32;
        let value = match nbits {
            8 => 8 + ((bits >> 4) & 0xF),
            14 => 24 + ((bits >> 4) & 0x3FF),
            _ => {
                let value = LZFSE_FREQ_VALUE[low];
                if value < 0 {
                    return Err(damaged("an LZFSE frequency table is invalid"));
                }
                value as u32
            }
        };
        if value > 1047 {
            return Err(damaged("an LZFSE frequency table value is too large"));
        }
        *slot = value as u16;
        bit_pos += nbits;
    }
    let used = (bit_pos + 7) / 8;
    if used != bytes.len() || bytes.len().saturating_mul(8) - bit_pos >= 8 {
        return Err(damaged("an LZFSE frequency table has trailing bits"));
    }
    let mut l_freq = [0u16; 20];
    let mut m_freq = [0u16; 20];
    let mut d_freq = [0u16; 64];
    let mut literal_freq = [0u16; 256];
    let mut at = 0usize;
    l_freq.copy_from_slice(&freqs[at..at + 20]);
    at += 20;
    m_freq.copy_from_slice(&freqs[at..at + 20]);
    at += 20;
    d_freq.copy_from_slice(&freqs[at..at + 64]);
    at += 64;
    literal_freq.copy_from_slice(&freqs[at..at + 256]);
    Ok((l_freq, m_freq, d_freq, literal_freq))
}

fn parse_lzfse_v2_header(input: &[u8]) -> Result<(LzfseHeader, usize)> {
    if input.len() < 32 {
        return Err(damaged("an LZFSE V2 block header is truncated"));
    }
    if little_u32(input, 0)? != LZFSE_COMPRESSED_V2 {
        return Err(damaged("an LZFSE V2 block has the wrong magic"));
    }
    let n_raw_bytes = little_u32(input, 4)? as usize;
    let v0 = little_u64(input, 8)?;
    let v1 = little_u64(input, 16)?;
    let v2 = little_u64(input, 24)?;
    let header_size = usize::try_from(v2 & 0xFFFF_FFFF)
        .map_err(|_| damaged("an LZFSE V2 header size overflows"))?;
    if !(32..=input.len()).contains(&header_size) {
        return Err(damaged("an LZFSE V2 block header is truncated"));
    }
    let n_literals = lzfse_get_field(v0, 0, 20) as usize;
    let literal_payload_bytes = lzfse_get_field(v0, 20, 20) as usize;
    let n_matches = lzfse_get_field(v0, 40, 20) as usize;
    let literal_bits = lzfse_get_field(v0, 60, 3) as i32 - 7;
    let mut literal_states = [0usize; 4];
    for (index, state) in literal_states.iter_mut().enumerate() {
        *state = lzfse_get_field(v1, index as u32 * 10, 10) as usize;
    }
    let lmd_payload_bytes = lzfse_get_field(v1, 40, 20) as usize;
    let lmd_bits = lzfse_get_field(v1, 60, 3) as i32 - 7;
    let l_state = lzfse_get_field(v2, 32, 10) as usize;
    let m_state = lzfse_get_field(v2, 42, 10) as usize;
    let d_state = lzfse_get_field(v2, 52, 10) as usize;
    let (l_freq, m_freq, d_freq, literal_freq) =
        decode_lzfse_freq_tables(&input[32..header_size])?;
    Ok((
        LzfseHeader {
            n_raw_bytes,
            n_literals,
            n_matches,
            literal_payload_bytes,
            lmd_payload_bytes,
            literal_bits,
            literal_states,
            lmd_bits,
            l_state,
            m_state,
            d_state,
            l_freq,
            m_freq,
            d_freq,
            literal_freq,
        },
        header_size,
    ))
}

fn decode_lzfse_compressed_block(
    block: &[u8],
    out: &mut Vec<u8>,
    expected: usize,
) -> Result<usize> {
    let magic = little_u32(block, 0)?;
    let (header, header_size) = if magic == LZFSE_COMPRESSED_V1 {
        parse_lzfse_v1_header(block)?
    } else if magic == LZFSE_COMPRESSED_V2 {
        parse_lzfse_v2_header(block)?
    } else {
        return Err(damaged("an LZFSE block has the wrong magic"));
    };
    if header.n_literals > 40_000
        || header.n_matches > 10_000
        || header.n_literals % 4 != 0
        || header.literal_states.iter().any(|&state| state >= 1024)
        || header.l_state >= 64
        || header.m_state >= 64
        || header.d_state >= 256
    {
        return Err(damaged("an LZFSE block header is invalid"));
    }
    let payload_bytes = header
        .literal_payload_bytes
        .checked_add(header.lmd_payload_bytes)
        .ok_or_else(|| damaged("an LZFSE block payload size overflows"))?;
    let end = header_size
        .checked_add(payload_bytes)
        .ok_or_else(|| damaged("an LZFSE block size overflows"))?;
    if end > block.len() {
        return Err(damaged("an LZFSE block payload is truncated"));
    }
    let literal_payload = &block[header_size..header_size + header.literal_payload_bytes];
    let lmd_payload =
        &block[header_size + header.literal_payload_bytes..end];

    let literal_table =
        fse_init_decoder_table(1024, 256, &header.literal_freq)?;
    let l_table = fse_init_value_decoder_table(
        64,
        20,
        &header.l_freq,
        &LZFSE_L_EXTRA_BITS,
        &LZFSE_L_BASE_VALUE,
    )?;
    let m_table = fse_init_value_decoder_table(
        64,
        20,
        &header.m_freq,
        &LZFSE_M_EXTRA_BITS,
        &LZFSE_M_BASE_VALUE,
    )?;
    let d_table = fse_init_value_decoder_table(
        256,
        64,
        &header.d_freq,
        &LZFSE_D_EXTRA_BITS,
        &LZFSE_D_BASE_VALUE,
    )?;

    let mut literals = vec![0u8; header.n_literals];
    let mut lit_pos = literal_payload.len();
    let mut lit_stream = FseInStream::init(literal_payload, header.literal_bits, &mut lit_pos)?;
    let mut lit_states = header.literal_states;
    let mut index = 0usize;
    while index < literals.len() {
        lit_stream.flush(literal_payload, &mut lit_pos)?;
        for offset in 0..4 {
            let symbol = fse_decode_symbol(&literal_table, &mut lit_states[offset], &mut lit_stream)?;
            literals[index + offset] = symbol;
        }
        index += 4;
    }

    let block_start = out.len();
    let mut lmd_pos = lmd_payload.len();
    let mut lmd_stream = FseInStream::init(lmd_payload, header.lmd_bits, &mut lmd_pos)?;
    let mut l_state = header.l_state;
    let mut m_state = header.m_state;
    let mut d_state = header.d_state;
    let mut lit_index = 0usize;
    let mut distance = -1i32;
    for _ in 0..header.n_matches {
        lmd_stream.flush(lmd_payload, &mut lmd_pos)?;
        let literal_len = fse_decode_value(&l_table, &mut l_state, &mut lmd_stream)?;
        let match_len = fse_decode_value(&m_table, &mut m_state, &mut lmd_stream)?;
        let new_distance = fse_decode_value(&d_table, &mut d_state, &mut lmd_stream)?;
        if literal_len < 0
            || literal_len > 315
            || match_len < 0
            || match_len > 2359
            || new_distance < 0
            || new_distance > 262_139
        {
            return Err(damaged("an LZFSE match triplet is out of range"));
        }
        if new_distance != 0 {
            distance = new_distance;
        }
        let literal_len = literal_len as usize;
        let match_len = match_len as usize;
        if lit_index
            .checked_add(literal_len)
            .is_none_or(|end| end > literals.len())
        {
            return Err(damaged("an LZFSE block reads past its literals"));
        }
        if distance <= 0 {
            return Err(damaged("an LZFSE block has an invalid match distance"));
        }
        let distance_usize = distance as usize;
        if distance_usize > out.len().saturating_add(literal_len) {
            return Err(damaged("an LZFSE match references before the output"));
        }
        let produced = out
            .len()
            .checked_sub(block_start)
            .and_then(|done| done.checked_add(literal_len))
            .and_then(|done| done.checked_add(match_len))
            .ok_or_else(|| damaged("an LZFSE block output size overflows"))?;
        if produced > header.n_raw_bytes || out.len().saturating_add(literal_len + match_len) > expected {
            return Err(damaged("an LZFSE block expands past its declared size"));
        }
        out.extend_from_slice(&literals[lit_index..lit_index + literal_len]);
        lit_index += literal_len;
        for _ in 0..match_len {
            let byte = out[out.len() - distance_usize];
            out.push(byte);
        }
    }
    if out.len() - block_start != header.n_raw_bytes {
        return Err(damaged(
            "an LZFSE block does not expand to its declared size",
        ));
    }
    Ok(end)
}

/// Decodes one LZFSE stream, requiring `expected` output bytes, an end marker and no trailing
/// input bytes.
pub(crate) fn decode_lzfse_exact_into(input: &[u8], expected: usize, mut out: &mut Vec<u8>) -> Result<()> {
    out.clear();
    out.reserve(expected);
    let mut pos = 0usize;
    let mut ended = false;
    while pos < input.len() {
        let magic = little_u32(input, pos)?;
        match magic {
            LZFSE_ENDOFSTREAM => {
                pos += 4;
                ended = true;
                break;
            }
            LZFSE_UNCOMPRESSED => {
                let n_raw = little_u32(input, pos + 4)? as usize;
                pos += 8;
                if n_raw > input.len() - pos {
                    return Err(damaged("an LZFSE raw block is truncated"));
                }
                if out.len().saturating_add(n_raw) > expected {
                    return Err(damaged("an LZFSE stream expands past its declared size"));
                }
                out.extend_from_slice(&input[pos..pos + n_raw]);
                pos += n_raw;
            }
            LZFSE_COMPRESSED_LZVN => {
                let n_raw = little_u32(input, pos + 4)? as usize;
                let n_payload = little_u32(input, pos + 8)? as usize;
                pos += 12;
                if n_payload > input.len() - pos {
                    return Err(damaged("an LZFSE LZVN block is truncated"));
                }
                let decoded = decode_lzvn_exact(&input[pos..pos + n_payload], n_raw)?;
                if out.len().saturating_add(decoded.len()) > expected {
                    return Err(damaged("an LZFSE stream expands past its declared size"));
                }
                out.extend_from_slice(&decoded);
                pos += n_payload;
            }
            LZFSE_COMPRESSED_V1 | LZFSE_COMPRESSED_V2 => {
                let consumed = decode_lzfse_compressed_block(&input[pos..], &mut out, expected)?;
                pos += consumed;
            }
            _ => return Err(damaged("an LZFSE stream has an unknown block magic")),
        }
    }
    if !ended {
        return Err(damaged("an LZFSE stream ends without its end marker"));
    }
    if pos != input.len() {
        return Err(damaged("an LZFSE stream has trailing bytes"));
    }
    if out.len() != expected {
        return Err(damaged(
            "an LZFSE stream does not expand to its declared size",
        ));
    }
    Ok(())
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) enum ResourceCodec {
    Zlib,
    Lzvn,
    Lzfse,
    RawMarked,
}

fn source_read_checked(
    source: &mut dyn DataSource,
    offset: u64,
    bytes: &mut [u8],
) -> std::result::Result<(), String> {
    let end = offset
        .checked_add(bytes.len() as u64)
        .ok_or_else(|| "a source read offset overflows".to_string())?;
    if end > source.len() {
        return Err("a source read runs past its data".to_string());
    }
    source.read_at(offset, bytes).map_err(|error| error.to_string())
}

pub(crate) fn parse_zlib_resource_blocks_source(
    source: &mut dyn DataSource,
    size: u64,
) -> std::result::Result<Vec<(u64, u64)>, String> {
    if source.len() < 16 {
        return Err("its resource header is truncated".to_string());
    }
    let mut header = [0u8; 16];
    source_read_checked(source, 0, &mut header)?;
    let data_offset = u64::from(u32::from_be_bytes([header[0], header[1], header[2], header[3]]));
    let data_size = u64::from(u32::from_be_bytes([header[8], header[9], header[10], header[11]]));
    if data_offset < 16 {
        return Err("its resource data offset lies inside its header".to_string());
    }
    if data_offset
        .checked_add(data_size)
        .is_none_or(|end| end > source.len())
    {
        return Err("its resource data lies outside the fork".to_string());
    }
    if data_size < 8 {
        return Err("its resource data section is too short".to_string());
    }
    let mut head = [0u8; 8];
    source_read_checked(source, data_offset, &mut head)?;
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
        source_read_checked(source, at, &mut entry)?;
        let offset = u64::from(u32::from_le_bytes([entry[0], entry[1], entry[2], entry[3]]));
        let length = u64::from(u32::from_le_bytes([entry[4], entry[5], entry[6], entry[7]]));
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

pub(crate) fn parse_absolute_resource_blocks_source(
    source: &mut dyn DataSource,
    size: u64,
) -> std::result::Result<Vec<(u64, u64)>, String> {
    if size == 0 && source.len() == 0 {
        return Ok(Vec::new());
    }
    let count = if size == 0 {
        0
    } else {
        size.div_ceil(DECMPFS_CHUNK_SIZE)
    };
    if count > DECMPFS_MAX_BLOCKS {
        return Err("its block count is too large".to_string());
    }
    let table_len = count
        .checked_add(1)
        .and_then(|entries| entries.checked_mul(4))
        .ok_or_else(|| "its offset table size overflows".to_string())?;
    if source.len() < table_len {
        return Err("its offset table is truncated".to_string());
    }
    let count_usize =
        usize::try_from(count).map_err(|_| "its block count is too large".to_string())?;
    let mut offsets = Vec::with_capacity(count_usize + 1);
    for index in 0..=count {
        let mut word = [0u8; 4];
        source_read_checked(source, index * 4, &mut word)?;
        offsets.push(u64::from(u32::from_le_bytes(word)));
    }
    if offsets[0] < table_len {
        return Err("its first chunk overlaps its offset table".to_string());
    }
    if offsets[count_usize] > source.len() {
        return Err("its last chunk runs past the fork".to_string());
    }
    let mut blocks = Vec::with_capacity(count_usize);
    for index in 0..count_usize {
        let start = offsets[index];
        let end = offsets[index + 1];
        if end < start || start < table_len {
            return Err("its chunk offsets run backwards".to_string());
        }
        if end == start {
            return Err("a resource chunk has zero length".to_string());
        }
        if end > source.len() {
            return Err("a resource chunk runs past the fork".to_string());
        }
        blocks.push((start, end - start));
    }
    Ok(blocks)
}

/// The last decoded resource-fork chunk for one member, reused by repeated range reads.
pub(crate) struct DecodedChunkCache {
    pub(crate) member: usize,
    pub(crate) chunk_index: u64,
    pub(crate) data: Vec<u8>,
}

/// Largest decoded inline payload kept in the one-entry cache.
pub(crate) const INLINE_CACHE_LIMIT: usize = 16 << 20;
/// Chunk key reserved for an inline payload, away from resource-fork chunk indices.
const INLINE_CACHE_KEY: u64 = u64::MAX;

/// Returns the cached inline payload for a member, when one was small enough to keep.
pub(crate) fn inline_cache_get<'a>(
    cache: &'a Option<DecodedChunkCache>,
    member: usize,
) -> Option<&'a [u8]> {
    cache
        .as_ref()
        .filter(|cached| cached.member == member && cached.chunk_index == INLINE_CACHE_KEY)
        .map(|cached| cached.data.as_slice())
}

/// Keeps the decoded inline payload for the next range read, reusing its buffer.
pub(crate) fn inline_cache_put(
    cache: &mut Option<DecodedChunkCache>,
    member: usize,
    data: Vec<u8>,
) {
    if data.len() <= INLINE_CACHE_LIMIT {
        *cache = Some(DecodedChunkCache {
            member,
            chunk_index: INLINE_CACHE_KEY,
            data,
        });
    }
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn copy_resource_chunks(
    codec: ResourceCodec,
    source: &mut dyn DataSource,
    blocks: &[(u64, u64)],
    size: u64,
    start: u64,
    end: u64,
    member: usize,
    cache: &mut Option<DecodedChunkCache>,
    out: &mut dyn Write,
) -> Result<()> {
    if start >= end {
        return Ok(());
    }
    if end > size {
        return Err(damaged("a decmpfs read runs past the file's size"));
    }
    let max_input = match codec {
        ResourceCodec::Zlib | ResourceCodec::RawMarked => DECMPFS_CHUNK_SIZE as usize + 1,
        ResourceCodec::Lzvn | ResourceCodec::Lzfse => DECMPFS_MAX_CODEC_INPUT,
    };
    let mut position = start;
    let mut compressed = Vec::new();
    let mut zlib_state = None;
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
        let chunk_index_usize = usize::try_from(chunk_index)
            .map_err(|_| damaged("a decmpfs chunk index overflows"))?;
        let &(offset, length) = blocks
            .get(chunk_index_usize)
            .ok_or_else(|| damaged("a decmpfs resource fork is missing a chunk"))?;
        let length_usize =
            usize::try_from(length).map_err(|_| damaged("a decmpfs block is too large"))?;
        if length_usize == 0 || length_usize > max_input {
            return Err(damaged("a decmpfs resource block has an invalid length"));
        }
        let from = usize::try_from(position - chunk_start)
            .map_err(|_| damaged("a decmpfs chunk offset overflows"))?;
        let to = usize::try_from(intersection_end - chunk_start)
            .map_err(|_| damaged("a decmpfs chunk offset overflows"))?;

        if cache.as_ref().is_some_and(|cached| {
            cached.member == member && cached.chunk_index == chunk_index
        }) {
            let decoded = &cache.as_ref().expect("the chunk cache was just checked").data;
            let slice = decoded
                .get(from..to)
                .ok_or_else(|| damaged("a decmpfs block is shorter than its chunk"))?;
            out.write_all(slice)?;
            position = intersection_end;
            continue;
        }

        if compressed.len() != length_usize {
            compressed.resize(length_usize, 0);
        }
        source.read_at(offset, &mut compressed)?;
        let stored = match codec {
            ResourceCodec::Zlib => compressed[0] & 0x0F == 0x0F,
            ResourceCodec::Lzvn => compressed[0] == 0x06,
            ResourceCodec::Lzfse => compressed[0] == 0xFF,
            ResourceCodec::RawMarked => {
                if compressed[0] != 0xCC {
                    return Err(damaged(
                        "a decmpfs raw resource chunk is missing its marker",
                    ));
                }
                true
            }
        };
        if stored {
            if length_usize != 1 + chunk_len {
                return Err(damaged(
                    "a decmpfs stored block does not match its chunk size",
                ));
            }
            let slice = compressed[1..]
                .get(from..to)
                .ok_or_else(|| damaged("a decmpfs block is shorter than its chunk"))?;
            out.write_all(slice)?;
        } else {
            let mut decoded = cache.take().map_or_else(Vec::new, |cached| cached.data);
            match codec {
                ResourceCodec::Zlib => {
                    let state = zlib_state
                        .get_or_insert_with(|| flate2::Decompress::new(true));
                    decode_zlib_exact_into_with(&compressed, chunk_len, &mut decoded, state)?
                }
                ResourceCodec::Lzvn => {
                    decode_lzvn_exact_into(&compressed, chunk_len, &mut decoded)?
                }
                ResourceCodec::Lzfse => {
                    decode_lzfse_exact_into(&compressed, chunk_len, &mut decoded)?
                }
                ResourceCodec::RawMarked => {
                    return Err(damaged(
                        "a decmpfs raw resource chunk is missing its marker",
                    ))
                }
            }
            let slice = decoded
                .get(from..to)
                .ok_or_else(|| damaged("a decmpfs block is shorter than its chunk"))?;
            out.write_all(slice)?;
            *cache = Some(DecodedChunkCache {
                member,
                chunk_index,
                data: decoded,
            });
        }
        position = intersection_end;
    }
    Ok(())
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
        7 | 11 => {
            let available = attr.data.len() - 16;
            if available == 0 {
                if size == 0 {
                    return Ok((0, Content::Empty));
                }
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has no decmpfs payload"
                ));
            }
            if size > DECMPFS_MAX_INLINE_DECODED {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} is too large to decode inline"
                ));
            }
            let Ok(marker) = read_attribute_prefix(&attr.data, image, volume, 16, 1) else {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has an unreadable decmpfs payload"
                ));
            };
            let raw_marker = if compression_type == 7 { 0x06 } else { 0xFF };
            if marker[0] == raw_marker {
                let raw_len = available - 1;
                if raw_len != size {
                    return unsupported(format!(
                        "the HFS+ compressed file {path:?} does not match its declared size"
                    ));
                }
                if size == 0 {
                    return Ok((0, Content::Empty));
                }
                return Ok((
                    size,
                    Content::Decmpfs(DecmpfsContent {
                        size,
                        storage: DecmpfsStorage::InlineRaw {
                            data: attr.data.clone(),
                            offset: 17,
                        },
                    }),
                ));
            }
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
            let Ok(payload) = read_attribute_prefix(&attr.data, image, volume, 16, payload_len)
            else {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has an unreadable decmpfs payload"
                ));
            };
            let Ok(decoded_size) = usize::try_from(size) else {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} is too large to decode inline"
                ));
            };
            let storage = if compression_type == 7 {
                DecmpfsStorage::InlineLzvn {
                    payload,
                    decoded_size,
                }
            } else {
                DecmpfsStorage::InlineLzfse {
                    payload,
                    decoded_size,
                }
            };
            Ok((size, Content::Decmpfs(DecmpfsContent { size, storage })))
        }
        9 => {
            let available = attr.data.len() - 16;
            if available == 0 {
                if size == 0 {
                    return Ok((0, Content::Empty));
                }
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has no decmpfs payload"
                ));
            }
            let Ok(marker) = read_attribute_prefix(&attr.data, image, volume, 16, 1) else {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has an unreadable decmpfs payload"
                ));
            };
            if marker[0] != 0xCC {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} has an invalid raw decmpfs marker"
                ));
            }
            let raw_len = available - 1;
            if raw_len != size {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} does not match its declared size"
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
        }
        4 | 8 | 10 | 12 | 14 => {
            if compression_type == 14 {
                return unsupported(format!(
                    "the HFS+ file {path:?} uses unsupported decmpfs compression type 14 (LZBITMAP)"
                ));
            }
            let Some(fork) = resource else {
                return unsupported(format!(
                    "the HFS+ compressed file {path:?} uses decmpfs compression type {compression_type} but has no resource fork for its data"
                ));
            };
            let (codec, parsed) = if compression_type == 4 {
                let mut source = ForkSource {
                    fork,
                    image: &mut *image,
                    volume,
                };
                (
                    ResourceCodec::Zlib,
                    parse_zlib_resource_blocks_source(&mut source, size),
                )
            } else {
                let codec = match compression_type {
                    8 => ResourceCodec::Lzvn,
                    10 => ResourceCodec::RawMarked,
                    _ => ResourceCodec::Lzfse,
                };
                let mut source = ForkSource {
                    fork,
                    image: &mut *image,
                    volume,
                };
                (
                    codec,
                    parse_absolute_resource_blocks_source(&mut source, size),
                )
            };
            match parsed {
                Ok(blocks) => Ok((
                    size,
                    Content::Decmpfs(DecmpfsContent {
                        size,
                        storage: DecmpfsStorage::Resource {
                            codec,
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
            decmpfs_cache: None,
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
            decmpfs_cache: None,
        }));
    }

    let (volume, entries, members) = open_hfs(&mut image, options.codepage)?;
    Ok(Box::new(Hfs {
        image,
        volume,
        entries,
        members,
        decmpfs_cache: None,
    }))
}

/// An opened image: its index, the allocation geometry and the file its forks point into.
struct Hfs {
    image: Image,
    volume: Volume,
    entries: Vec<Entry>,
    members: Vec<Member>,
    decmpfs_cache: Option<DecodedChunkCache>,
}

impl Hfs {
    fn copy(&mut self, index: usize, start: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let Hfs {
            image,
            volume,
            entries,
            members,
            decmpfs_cache,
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
                decmpfs.copy_range(image, volume, index, decmpfs_cache, start, end, out)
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

#[cfg(test)]
mod tests {
    use super::*;
    use flate2::write::ZlibEncoder;
    use flate2::Compression;

    fn zlib(data: &[u8]) -> Vec<u8> {
        let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
        encoder.write_all(data).unwrap();
        encoder.finish().unwrap()
    }

    #[test]
    fn reusable_zlib_state_decodes_and_validates_sizes() {
        let input = zlib(b"hello reusable zlib state");
        let mut decoded = Vec::new();
        let mut state = flate2::Decompress::new(true);
        decode_zlib_exact_into_with(&input, 25, &mut decoded, &mut state).unwrap();
        assert_eq!(decoded.as_slice(), b"hello reusable zlib state");

        assert!(decode_zlib_exact_into_with(&input, 24, &mut decoded, &mut state).is_err());
        assert!(decode_zlib_exact_into_with(&input, 26, &mut decoded, &mut state).is_err());

        let mut trailing = input.clone();
        trailing.push(0);
        assert!(decode_zlib_exact_into_with(&trailing, 25, &mut decoded, &mut state).is_err());

        let truncated = &input[..input.len() - 1];
        assert!(decode_zlib_exact_into_with(truncated, 25, &mut decoded, &mut state).is_err());
    }

    #[test]
    fn inline_cache_reuses_payloads_only_within_its_bound() {
        let mut cache = None;
        inline_cache_put(&mut cache, 1, b"inline".to_vec());
        assert_eq!(inline_cache_get(&cache, 1), Some(b"inline".as_slice()));
        assert_eq!(inline_cache_get(&cache, 2), None);

        let huge = vec![0u8; INLINE_CACHE_LIMIT + 1];
        inline_cache_put(&mut cache, 2, huge);
        assert_eq!(inline_cache_get(&cache, 2), None);
        assert_eq!(inline_cache_get(&cache, 1), Some(b"inline".as_slice()));
    }
}
