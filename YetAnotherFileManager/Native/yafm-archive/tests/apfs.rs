//! APFS container/volume reader tests, against images assembled here by hand.
//!
//! The fixtures build every APFS object themselves: the container and volume superblocks, their
//! object maps, B-tree nodes with checksums and the data blocks the extents point at. The tests
//! therefore pin down the on-disk layout rather than agreeing with an image some tool produced.

use std::io::Write;
use std::path::PathBuf;

use sha2::{Digest, Sha256};
use tempfile::TempDir;
use yafm_archive::container::apfs;
use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

const BLOCK: usize = 4096;
const BLOCK_COUNT: usize = 32;
const VOLUME_XID: u64 = 12;
const FS_OID: u64 = 100;
const ROOT_TREE_OID: u64 = 200;
const LEAF_A_OID: u64 = 201;
const LEAF_B_OID: u64 = 202;
const BLOCK_SIZE: u64 = 4096;

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive
        .entries()
        .iter()
        .map(|entry| entry.name.clone())
        .collect()
}

fn find(archive: &dyn Archive, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("no member named {name} in {:?}", names(archive)))
}

fn read_all(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("a member");
    bytes
}

fn read_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("a range of a member");
    bytes
}

// ---------------------------------------------------------------- fixture building

fn put_u16(bytes: &mut [u8], at: usize, value: u16) {
    bytes[at..at + 2].copy_from_slice(&value.to_le_bytes());
}

fn put_u32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

fn put_u64(bytes: &mut [u8], at: usize, value: u64) {
    bytes[at..at + 8].copy_from_slice(&value.to_le_bytes());
}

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

fn seal(block: &mut [u8]) {
    let checksum = fletcher64(&block[8..]);
    put_u64(block, 0, checksum);
}

fn object_header(block: &mut [u8], oid: u64, xid: u64, object_type: u32, subtype: u32) {
    put_u64(block, 8, oid);
    put_u64(block, 16, xid);
    put_u32(block, 24, object_type);
    put_u32(block, 28, subtype);
}

#[derive(Clone, Copy, Default)]
struct TreeInfoSpec {
    node_size: u32,
    key_size: u32,
    val_size: u32,
    longest_key: u32,
    longest_val: u32,
    key_count: u64,
    node_count: u64,
}

fn write_tree_info(block: &mut [u8], info: TreeInfoSpec) {
    let block_len = block.len();
    let at = block_len - 40;
    put_u32(block, at, 0);
    put_u32(block, at + 4, info.node_size);
    put_u32(block, at + 8, info.key_size);
    put_u32(block, at + 12, info.val_size);
    put_u32(block, at + 16, info.longest_key);
    put_u32(block, at + 20, info.longest_val);
    put_u64(block, at + 24, info.key_count);
    put_u64(block, at + 32, info.node_count);
}

fn var_node(
    oid: u64,
    xid: u64,
    flags: u16,
    level: u16,
    entries: &[(Vec<u8>, Vec<u8>)],
    info: Option<TreeInfoSpec>,
) -> Vec<u8> {
    let mut block = vec![0u8; BLOCK];
    let root = flags & 0x0001 != 0;
    let object_type = if root { 0x0000_0002 } else { 0x0000_0003 };
    object_header(&mut block, oid, xid, object_type, 0x0000_000E);
    let table_len = entries.len() * 8;
    put_u16(&mut block, 32, flags);
    put_u16(&mut block, 34, level);
    put_u32(&mut block, 36, entries.len() as u32);
    put_u16(&mut block, 40, 0);
    put_u16(&mut block, 42, table_len as u16);
    let keys_start = 56 + table_len;
    let vals_start = if root { BLOCK - 40 } else { BLOCK };
    let mut key_at = keys_start;
    let mut val_at = vals_start;
    for (index, (key, val)) in entries.iter().enumerate() {
        assert!(key_at + key.len() <= vals_start, "keys and values do not overlap");
        assert!(val.len() <= val_at, "values fit the node");
        let key_off = key_at - keys_start;
        block[key_at..key_at + key.len()].copy_from_slice(key);
        key_at += key.len();
        val_at -= val.len();
        block[val_at..val_at + val.len()].copy_from_slice(val);
        let val_off = vals_start - val_at;
        let table = 56 + index * 8;
        put_u16(&mut block, table, key_off as u16);
        put_u16(&mut block, table + 2, key.len() as u16);
        put_u16(&mut block, table + 4, val_off as u16);
        put_u16(&mut block, table + 6, val.len() as u16);
    }
    assert!(key_at <= val_at, "the node has room for its keys and values");
    if let Some(info) = info {
        write_tree_info(&mut block, info);
    }
    seal(&mut block);
    block
}

fn fixed_node(
    oid: u64,
    xid: u64,
    flags: u16,
    level: u16,
    key_size: usize,
    val_size: usize,
    entries: &[(Vec<u8>, Vec<u8>)],
    info: Option<TreeInfoSpec>,
) -> Vec<u8> {
    let mut block = vec![0u8; BLOCK];
    let root = flags & 0x0001 != 0;
    let leaf = flags & 0x0002 != 0;
    let object_type = if root { 0x0000_0002 } else { 0x0000_0003 };
    object_header(&mut block, oid, xid, object_type, 0x0000_000B);
    let table_len = entries.len() * 4;
    put_u16(&mut block, 32, flags);
    put_u16(&mut block, 34, level);
    put_u32(&mut block, 36, entries.len() as u32);
    put_u16(&mut block, 40, 0);
    put_u16(&mut block, 42, table_len as u16);
    let keys_start = 56 + table_len;
    let vals_start = if root { BLOCK - 40 } else { BLOCK };
    let mut key_at = keys_start;
    let mut val_at = vals_start;
    for (index, (key, val)) in entries.iter().enumerate() {
        assert_eq!(key.len(), key_size);
        assert_eq!(val.len(), if leaf { val_size } else { 8 });
        let key_off = key_at - keys_start;
        block[key_at..key_at + key.len()].copy_from_slice(key);
        key_at += key.len();
        val_at -= val.len();
        block[val_at..val_at + val.len()].copy_from_slice(val);
        let val_off = vals_start - val_at;
        let table = 56 + index * 4;
        put_u16(&mut block, table, key_off as u16);
        put_u16(&mut block, table + 2, val_off as u16);
    }
    assert!(key_at <= val_at, "the node has room for its keys and values");
    if let Some(info) = info {
        write_tree_info(&mut block, info);
    }
    seal(&mut block);
    block
}

fn inode_key(id: u64) -> Vec<u8> {
    let mut key = vec![0u8; 8];
    put_u64(&mut key, 0, (3u64 << 60) | id);
    key
}

fn inode_value(
    parent: u64,
    id: u64,
    mode: u16,
    size: u64,
    mtime_ns: u64,
    bsd_flags: u32,
    has_dstream: bool,
) -> Vec<u8> {
    let mut value = vec![0u8; 92];
    put_u64(&mut value, 0, parent);
    put_u64(&mut value, 8, id);
    put_u64(&mut value, 16, mtime_ns);
    put_u64(&mut value, 24, mtime_ns);
    put_u64(&mut value, 32, mtime_ns);
    put_u64(&mut value, 40, mtime_ns);
    put_u32(&mut value, 56, 1);
    put_u32(&mut value, 68, bsd_flags);
    put_u16(&mut value, 80, mode);
    put_u64(&mut value, 84, size);
    if has_dstream {
        let mut xfields = vec![0u8; 4 + 4 + 40];
        put_u16(&mut xfields, 0, 1);
        put_u16(&mut xfields, 2, 40);
        xfields[4] = 8;
        put_u16(&mut xfields, 6, 40);
        put_u64(&mut xfields, 8, size);
        put_u64(&mut xfields, 16, size);
        value.extend_from_slice(&xfields);
    }
    value
}

fn hashed_name_len_and_hash(name: &[u8], hash: u32) -> u32 {
    let name_len = (name.len() + 1) as u32;
    ((hash & 0x3F_FFFF) << 10) | (name_len & 0x3FF)
}

fn drec_key(parent: u64, name: &str, hashed: bool, hash: u32) -> Vec<u8> {
    let bytes = name.as_bytes();
    let mut key = key_header(9, parent);
    if hashed {
        key.extend_from_slice(&[0u8; 4]);
        put_u32(&mut key, 8, hashed_name_len_and_hash(bytes, hash));
    } else {
        key.extend_from_slice(&[0u8; 2]);
        put_u16(&mut key, 8, (bytes.len() + 1) as u16);
    }
    key.extend_from_slice(bytes);
    key.push(0);
    key
}

fn key_header(kind: u8, id: u64) -> Vec<u8> {
    let mut key = vec![0u8; 8];
    put_u64(&mut key, 0, (u64::from(kind) << 60) | id);
    key
}

fn drec_value(child: u64, is_directory: bool) -> Vec<u8> {
    let mut value = vec![0u8; 18];
    put_u64(&mut value, 0, child);
    put_u16(&mut value, 16, if is_directory { 4 } else { 8 });
    value
}

fn extent_key(id: u64, logical: u64) -> Vec<u8> {
    let mut key = key_header(8, id);
    key.extend_from_slice(&logical.to_le_bytes());
    key
}

fn extent_value(len: u64, physical: u64) -> Vec<u8> {
    let mut value = vec![0u8; 24];
    put_u64(&mut value, 0, len);
    put_u64(&mut value, 8, physical);
    value
}

fn xattr_key(id: u64, name: &str) -> Vec<u8> {
    let bytes = name.as_bytes();
    let mut key = key_header(4, id);
    key.extend_from_slice(&((bytes.len() + 1) as u16).to_le_bytes());
    key.extend_from_slice(bytes);
    key.push(0);
    key
}

fn xattr_embedded_value(data: &[u8]) -> Vec<u8> {
    let mut value = vec![0u8; 4 + data.len()];
    put_u16(&mut value, 0, 0x0002);
    put_u16(&mut value, 2, data.len() as u16);
    value[4..].copy_from_slice(data);
    value
}

fn xattr_stream_value(id: u64, size: u64) -> Vec<u8> {
    let mut value = vec![0u8; 4 + 48];
    put_u16(&mut value, 0, 0x0001);
    put_u16(&mut value, 2, 48);
    put_u64(&mut value, 4, id);
    put_u64(&mut value, 12, size);
    value
}

fn omap_value_flags(paddr: u64, flags: u32) -> Vec<u8> {
    let mut value = vec![0u8; 16];
    put_u32(&mut value, 0, flags);
    put_u32(&mut value, 4, BLOCK_SIZE as u32);
    put_u64(&mut value, 8, paddr);
    value
}

fn decmpfs_value(compression_type: u32, size: u64, payload: &[u8]) -> Vec<u8> {
    let mut value = Vec::with_capacity(16 + payload.len());
    value.extend_from_slice(b"fpmc");
    value.extend_from_slice(&compression_type.to_le_bytes());
    value.extend_from_slice(&size.to_le_bytes());
    value.extend_from_slice(payload);
    value
}

fn zlib_compress(bytes: &[u8]) -> Vec<u8> {
    let mut encoder =
        flate2::write::ZlibEncoder::new(Vec::new(), flate2::Compression::default());
    encoder.write_all(bytes).expect("zlib input");
    encoder.finish().expect("zlib stream")
}

fn decmpfs_zlib_resource(content: &[u8]) -> Vec<u8> {
    let chunks: Vec<Vec<u8>> = content.chunks(65_536).map(zlib_compress).collect();
    let table_size = 4 + chunks.len() * 8;
    let blocks_len: usize = chunks.iter().map(Vec::len).sum();
    let data_size2 = table_size + blocks_len;
    let data_size = 4 + data_size2;
    let data_offset = 0x100usize;
    let map_offset = data_offset + data_size;
    let mut fork = vec![0u8; map_offset];
    fork[0..4].copy_from_slice(&(data_offset as u32).to_be_bytes());
    fork[4..8].copy_from_slice(&(map_offset as u32).to_be_bytes());
    fork[8..12].copy_from_slice(&(data_size as u32).to_be_bytes());
    fork[12..16].copy_from_slice(&0u32.to_be_bytes());
    fork[data_offset..data_offset + 4].copy_from_slice(&(data_size2 as u32).to_be_bytes());
    put_u32(&mut fork, data_offset + 4, chunks.len() as u32);
    let mut cursor = table_size;
    for (index, chunk) in chunks.iter().enumerate() {
        let entry_at = data_offset + 8 + index * 8;
        put_u32(&mut fork, entry_at, cursor as u32);
        put_u32(&mut fork, entry_at + 4, chunk.len() as u32);
        cursor += chunk.len();
    }
    let mut at = data_offset + 4 + table_size;
    for chunk in &chunks {
        fork[at..at + chunk.len()].copy_from_slice(chunk);
        at += chunk.len();
    }
    assert_eq!(at, map_offset);
    fork
}

fn absolute_resource(chunks: &[Vec<u8>]) -> Vec<u8> {
    let table_len = 4 * (chunks.len() + 1);
    let total: usize = table_len + chunks.iter().map(Vec::len).sum::<usize>();
    let mut out = vec![0u8; total];
    let mut offset = table_len;
    for (index, chunk) in chunks.iter().enumerate() {
        put_u32(&mut out, index * 4, offset as u32);
        out[offset..offset + chunk.len()].copy_from_slice(chunk);
        offset += chunk.len();
    }
    put_u32(&mut out, chunks.len() * 4, offset as u32);
    out
}

fn lzvn_match_stream() -> Vec<u8> {
    vec![
        0xE3, b'a', b'b', b'c', 0x00, 0x03, 0xF6, 0x06, 0, 0, 0, 0, 0, 0, 0,
    ]
}

fn lzfse_stream_uncompressed(content: &[u8]) -> Vec<u8> {
    let mut out = Vec::with_capacity(12 + content.len());
    out.extend_from_slice(b"bvx-");
    out.extend_from_slice(&(content.len() as u32).to_le_bytes());
    out.extend_from_slice(content);
    out.extend_from_slice(b"bvx$");
    out
}

fn lzfse_freq_bits(value: u16) -> (u32, u32) {
    match value {
        0 => (0, 2),
        1 => (2, 2),
        2 => (1, 3),
        3 => (5, 3),
        4 => (3, 5),
        5 => (11, 5),
        6 => (19, 5),
        7 => (27, 5),
        8..=23 => (7 + ((u32::from(value) - 8) << 4), 8),
        24..=1047 => (((u32::from(value) - 24) << 4) + 15, 14),
        _ => panic!("frequency value {value} is outside the LZFSE code"),
    }
}

fn lzfse_compressed_stream_v2() -> Vec<u8> {
    let mut l_freq = [0u16; 20];
    l_freq[4] = 64;
    let mut m_freq = [0u16; 20];
    m_freq[4] = 64;
    let mut d_freq = [0u16; 64];
    d_freq[2] = 256;
    let mut literal_freq = [0u16; 256];
    literal_freq[b'A' as usize] = 1024;
    let mut bytes = Vec::new();
    let mut accum = 0u32;
    let mut nbits = 0u32;
    for &value in l_freq
        .iter()
        .chain(m_freq.iter())
        .chain(d_freq.iter())
        .chain(literal_freq.iter())
    {
        let (bits, count) = lzfse_freq_bits(value);
        accum |= bits << nbits;
        nbits += count;
        while nbits >= 8 {
            bytes.push((accum & 0xFF) as u8);
            accum >>= 8;
            nbits -= 8;
        }
    }
    if nbits > 0 {
        bytes.push((accum & 0xFF) as u8);
    }
    let header_size = 32 + bytes.len();
    let mut v0 = 0u64;
    v0 |= 4u64;
    v0 |= 7u64 << 20;
    v0 |= 1u64 << 40;
    v0 |= 7u64 << 60;
    let mut v1 = 0u64;
    v1 |= 7u64 << 40;
    v1 |= 7u64 << 60;
    let v2 = header_size as u64;
    let mut out = Vec::new();
    out.extend_from_slice(b"bvx2");
    out.extend_from_slice(&8u32.to_le_bytes());
    out.extend_from_slice(&v0.to_le_bytes());
    out.extend_from_slice(&v1.to_le_bytes());
    out.extend_from_slice(&v2.to_le_bytes());
    out.extend_from_slice(&bytes);
    out.extend_from_slice(&[0u8; 7]);
    out.extend_from_slice(&[0u8; 7]);
    out.extend_from_slice(b"bvx$");
    out
}

fn key_order(key: &[u8], hashed: bool) -> (u64, u8, Vec<u8>) {
    let header = u64::from_le_bytes(key[..8].try_into().unwrap());
    let id = header & 0x0FFF_FFFF_FFFF_FFFF;
    let kind = (header >> 60) as u8;
    let sub = match kind {
        9 => {
            if hashed {
                let raw = u32::from_le_bytes(key[8..12].try_into().unwrap());
                raw.to_be_bytes().to_vec()
            } else {
                let len = u16::from_le_bytes(key[8..10].try_into().unwrap()) as usize;
                key[10..10 + len].to_vec()
            }
        }
        8 => key[8..16].to_vec(),
        4 => {
            let len = u16::from_le_bytes(key[8..10].try_into().unwrap()) as usize;
            key[10..10 + len].to_vec()
        }
        _ => Vec::new(),
    };
    (id, kind, sub)
}

fn nx_superblock(xid: u64, omap_oid: u64, fusion: bool) -> Vec<u8> {
    nx_superblock_with(xid, omap_oid, fusion, &[FS_OID], BLOCK_COUNT as u64)
}

fn nx_superblock_with(
    xid: u64,
    omap_oid: u64,
    fusion: bool,
    volumes: &[u64],
    block_count: u64,
) -> Vec<u8> {
    assert!(volumes.len() <= 100);
    let mut block = vec![0u8; BLOCK];
    object_header(&mut block, 1, xid, 0x4000_0001, 0);
    put_u32(&mut block, 32, 0x4253_584E);
    put_u32(&mut block, 36, BLOCK_SIZE as u32);
    put_u64(&mut block, 40, block_count);
    put_u64(&mut block, 48, 0);
    put_u64(&mut block, 56, 0);
    put_u64(&mut block, 64, if fusion { 0x100 } else { 0 });
    put_u64(&mut block, 96, xid + 1);
    put_u32(&mut block, 104, 1);
    put_u32(&mut block, 108, 0);
    put_u64(&mut block, 112, 1);
    put_u64(&mut block, 120, 0);
    put_u64(&mut block, 160, omap_oid);
    put_u32(&mut block, 180, 100);
    for (index, &oid) in volumes.iter().enumerate() {
        put_u64(&mut block, 184 + index * 8, oid);
    }
    seal(&mut block);
    block
}

fn omap_object(oid: u64, xid: u64, tree_oid: u64) -> Vec<u8> {
    let mut block = vec![0u8; BLOCK];
    object_header(&mut block, oid, xid, 0x4000_000B, 0);
    put_u32(&mut block, 32, 0);
    put_u32(&mut block, 36, 0);
    put_u32(&mut block, 40, 0x0000_0002);
    put_u32(&mut block, 44, 0);
    put_u64(&mut block, 48, tree_oid);
    seal(&mut block);
    block
}

#[allow(clippy::too_many_arguments)]
fn volume_superblock(
    o_oid: u64,
    xid: u64,
    omap_oid: u64,
    root_tree_oid: u64,
    encrypted: bool,
    sealed: bool,
    hashed: bool,
) -> Vec<u8> {
    volume_superblock_named(
        o_oid,
        xid,
        omap_oid,
        root_tree_oid,
        encrypted,
        sealed,
        hashed,
        "TestVol",
    )
}

#[allow(clippy::too_many_arguments)]
fn volume_superblock_named(
    o_oid: u64,
    xid: u64,
    omap_oid: u64,
    root_tree_oid: u64,
    encrypted: bool,
    sealed: bool,
    hashed: bool,
    name: &str,
) -> Vec<u8> {
    let mut block = vec![0u8; BLOCK];
    object_header(&mut block, o_oid, xid, 0x0000_000D, 0);
    put_u32(&mut block, 32, 0x4253_5041);
    put_u32(&mut block, 36, 0);
    put_u64(&mut block, 56, if sealed { 0x20 } else if hashed { 0x01 } else { 0 });
    put_u32(&mut block, 116, 0x0000_000E);
    put_u64(&mut block, 128, omap_oid);
    put_u64(&mut block, 136, root_tree_oid);
    put_u64(&mut block, 264, if encrypted { 0 } else { 0x01 });
    let bytes = name.as_bytes();
    assert!(bytes.len() < 256, "a volume name fits the APFS field");
    block[704..704 + bytes.len()].copy_from_slice(bytes);
    seal(&mut block);
    block
}

fn omap_key(oid: u64, xid: u64) -> Vec<u8> {
    let mut key = vec![0u8; 16];
    put_u64(&mut key, 0, oid);
    put_u64(&mut key, 8, xid);
    key
}

fn omap_value(paddr: u64) -> Vec<u8> {
    let mut value = vec![0u8; 16];
    put_u32(&mut value, 0, 0);
    put_u32(&mut value, 4, BLOCK_SIZE as u32);
    put_u64(&mut value, 8, paddr);
    value
}

fn pattern_a() -> Vec<u8> {
    (0..BLOCK).map(|i| ((i % 251) ^ 0x5A) as u8).collect()
}

fn pattern_sparse_first() -> Vec<u8> {
    (0..BLOCK).map(|i| ((i % 17) + 1) as u8).collect()
}

fn pattern_sparse_last() -> Vec<u8> {
    (0..BLOCK).map(|i| ((i * 3 + 7) % 256) as u8).collect()
}

fn expected_nested() -> Vec<u8> {
    let mut bytes = pattern_a();
    bytes.extend_from_slice(b"TAIL!");
    bytes
}

fn expected_sparse() -> Vec<u8> {
    let mut bytes = pattern_sparse_first();
    bytes.resize(bytes.len() + 4096, 0);
    bytes.resize(bytes.len() + 4096, 0);
    bytes.extend_from_slice(&pattern_sparse_last());
    bytes.resize(bytes.len() + 4096, 0);
    bytes
}

#[derive(Clone, Copy, Default)]
struct BuildOptions {
    encrypted: bool,
    sealed: bool,
    fusion: bool,
    compressed: bool,
    bad_extent: bool,
    hashed: bool,
    snapshots: bool,
}

fn build_image(options: BuildOptions) -> Vec<u8> {
    let hashed = options.hashed;
    let mut blocks = vec![vec![0u8; BLOCK]; BLOCK_COUNT];

    blocks[0] = nx_superblock(VOLUME_XID - 1, 2, options.fusion);
    blocks[1] = nx_superblock(VOLUME_XID, 2, options.fusion);

    let omap_spec = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 16,
        val_size: 16,
        longest_key: 16,
        longest_val: 16,
        key_count: 1,
        node_count: 1,
    };
    blocks[2] = omap_object(2, VOLUME_XID, 3);
    blocks[3] = fixed_node(
        3,
        VOLUME_XID,
        0x0007,
        0,
        16,
        16,
        &[(omap_key(FS_OID, VOLUME_XID), omap_value(4))],
        Some(omap_spec),
    );

    let mut volume_block = volume_superblock(
        4,
        VOLUME_XID,
        5,
        ROOT_TREE_OID,
        options.encrypted,
        options.sealed,
        options.hashed,
    );
    if options.snapshots {
        put_u64(&mut volume_block, 152, 15);
        put_u32(&mut volume_block, 124, 0x4000_0002);
        seal(&mut volume_block);
    }
    blocks[4] = volume_block;
    let mut volume_omap_entries = Vec::new();
    if options.snapshots {
        volume_omap_entries.push((omap_key(ROOT_TREE_OID, 10), omap_value(17)));
    }
    volume_omap_entries.push((omap_key(ROOT_TREE_OID, VOLUME_XID), omap_value(7)));
    volume_omap_entries.push((omap_key(LEAF_A_OID, VOLUME_XID), omap_value(8)));
    volume_omap_entries.push((omap_key(LEAF_B_OID, VOLUME_XID), omap_value(9)));
    let volume_omap_spec = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 16,
        val_size: 16,
        longest_key: 16,
        longest_val: 16,
        key_count: volume_omap_entries.len() as u64,
        node_count: 1,
    };
    blocks[5] = omap_object(5, VOLUME_XID, 6);
    blocks[6] = fixed_node(
        6,
        VOLUME_XID,
        0x0007,
        0,
        16,
        16,
        &volume_omap_entries,
        Some(volume_omap_spec),
    );

    let hello = b"Hello, APFS!\n";
    let mtime = 1_700_000_000_123_456_789u64;
    let mut items: Vec<(Vec<u8>, Vec<u8>)> = Vec::new();
    items.push((
        inode_key(2),
        inode_value(1, 2, 0o040755, 0, mtime, 0, false),
    ));
    let hello_flags = if options.compressed { 0x20 } else { 0 };
    items.push((
        inode_key(16),
        inode_value(2, 16, 0o100644, hello.len() as u64, mtime, hello_flags, true),
    ));
    items.push((
        inode_key(17),
        inode_value(18, 17, 0o100644, 4101, mtime, 0, true),
    ));
    items.push((
        inode_key(18),
        inode_value(2, 18, 0o040755, 0, mtime, 0, false),
    ));
    items.push((
        inode_key(19),
        inode_value(2, 19, 0o100600, 20480, mtime, 0, true),
    ));
    items.push((
        inode_key(20),
        inode_value(2, 20, 0o100644, 0, mtime, 0, false),
    ));
    items.push((
        inode_key(21),
        inode_value(2, 21, 0o120777, 0, mtime, 0, false),
    ));

    let root_children = [
        ("dir", 18u64, true),
        ("empty.txt", 20, false),
        ("hello.txt", 16, false),
        ("link", 21, false),
        ("sparse.bin", 19, false),
    ];
    for (index, (name, child, is_dir)) in root_children.iter().enumerate() {
        let hash = 0x1000 + index as u32;
        items.push((
            drec_key(2, name, hashed, hash),
            drec_value(*child, *is_dir),
        ));
    }
    items.push((
        drec_key(18, "nested.bin", hashed, 0x2000),
        drec_value(17, false),
    ));

    let hello_phys = if options.bad_extent { 1000 } else { 10 };
    items.push((extent_key(16, 0), extent_value(4096, hello_phys)));
    items.push((extent_key(17, 0), extent_value(4096, 11)));
    items.push((extent_key(17, 4096), extent_value(4096, 12)));
    items.push((extent_key(19, 0), extent_value(4096, 13)));
    items.push((extent_key(19, 8192), extent_value(4096, 0)));
    items.push((extent_key(19, 12288), extent_value(4096, 14)));
    items.push((
        xattr_key(21, "com.apple.fs.symlink"),
        xattr_embedded_value(b"dir/nested.bin"),
    ));

    items.sort_by(|a, b| key_order(&a.0, hashed).cmp(&key_order(&b.0, hashed)));
    let split = items.len() / 2;
    let (leaf_a_items, leaf_b_items) = items.split_at(split);
    assert!(!leaf_a_items.is_empty() && !leaf_b_items.is_empty());
    let leaf_a_key = leaf_a_items[0].0.clone();
    let leaf_b_key = leaf_b_items[0].0.clone();
    let max_key = items.iter().map(|(key, _)| key.len()).max().unwrap_or(0) as u32;
    let max_val = items.iter().map(|(_, val)| val.len()).max().unwrap_or(0) as u32;
    let total_entries = items.len() as u64;

    let root_info = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 0,
        val_size: 0,
        longest_key: max_key,
        longest_val: max_val,
        key_count: total_entries,
        node_count: 3,
    };
    blocks[7] = var_node(
        ROOT_TREE_OID,
        VOLUME_XID,
        0x0001,
        1,
        &[
            (leaf_a_key, LEAF_A_OID.to_le_bytes().to_vec()),
            (leaf_b_key, LEAF_B_OID.to_le_bytes().to_vec()),
        ],
        Some(root_info),
    );
    blocks[8] = var_node(
        LEAF_A_OID,
        VOLUME_XID,
        0x0002,
        0,
        leaf_a_items,
        None,
    );
    blocks[9] = var_node(
        LEAF_B_OID,
        VOLUME_XID,
        0x0002,
        0,
        leaf_b_items,
        None,
    );

    blocks[10][..hello.len()].copy_from_slice(hello);
    blocks[11] = pattern_a();
    blocks[12][..5].copy_from_slice(b"TAIL!");
    blocks[13] = pattern_sparse_first();
    blocks[14] = pattern_sparse_last();

    if options.snapshots {
        let snap_xid = 10u64;
        let old_content = b"old snapshot data\n";
        let mut snap_items: Vec<(Vec<u8>, Vec<u8>)> = vec![
            (
                inode_key(2),
                inode_value(1, 2, 0o040755, 0, mtime, 0, false),
            ),
            (
                inode_key(16),
                inode_value(
                    2,
                    16,
                    0o100644,
                    old_content.len() as u64,
                    mtime,
                    0,
                    true,
                ),
            ),
            (
                drec_key(2, "old.txt", hashed, 0x3000),
                drec_value(16, false),
            ),
            (
                extent_key(16, 0),
                extent_value(BLOCK as u64, 18),
            ),
        ];
        snap_items.sort_by(|a, b| key_order(&a.0, hashed).cmp(&key_order(&b.0, hashed)));
        let max_key = snap_items
            .iter()
            .map(|(key, _)| key.len())
            .max()
            .unwrap_or(0) as u32;
        let max_val = snap_items
            .iter()
            .map(|(_, val)| val.len())
            .max()
            .unwrap_or(0) as u32;
        let snap_info = TreeInfoSpec {
            node_size: BLOCK_SIZE as u32,
            key_size: 0,
            val_size: 0,
            longest_key: max_key,
            longest_val: max_val,
            key_count: snap_items.len() as u64,
            node_count: 1,
        };
        blocks[17] = var_node(
            ROOT_TREE_OID,
            snap_xid,
            0x0003,
            0,
            &snap_items,
            Some(snap_info),
        );
        blocks[18][..old_content.len()].copy_from_slice(old_content);

        let mut frozen = volume_superblock_named(
            16,
            snap_xid,
            0,
            ROOT_TREE_OID,
            false,
            false,
            hashed,
            "TestVol",
        );
        put_u32(&mut frozen, 24, 0x4000_000D);
        put_u64(&mut frozen, 152, 0);
        seal(&mut frozen);
        blocks[16] = frozen;

        let snap_key = key_header(1, snap_xid);
        let name = b"Snap One\0";
        let mut snap_val = vec![0u8; 50 + name.len()];
        put_u64(&mut snap_val, 8, 16);
        put_u64(&mut snap_val, 16, mtime);
        put_u64(&mut snap_val, 24, mtime);
        put_u32(&mut snap_val, 44, 0);
        put_u16(&mut snap_val, 48, name.len() as u16);
        snap_val[50..].copy_from_slice(name);
        let meta_info = TreeInfoSpec {
            node_size: BLOCK_SIZE as u32,
            key_size: 0,
            val_size: 0,
            longest_key: snap_key.len() as u32,
            longest_val: snap_val.len() as u32,
            key_count: 1,
            node_count: 1,
        };
        blocks[15] = var_node(
            15,
            VOLUME_XID,
            0x0003,
            0,
            &[(snap_key, snap_val)],
            Some(meta_info),
        );
    }
    blocks.concat()
}

// ---------------------------------------------------------------- tests

#[test]
fn detects_apfs_and_lists_basic_volume() {
    let mut head = vec![0u8; 64];
    head[32..36].copy_from_slice(b"NXSB");
    assert_eq!(apfs::signature(&head), Some(Format::Apfs));
    assert_eq!(apfs::signature(&head[..35]), None);

    let image = build_image(BuildOptions::default());
    assert_eq!(&image[32..36], b"NXSB");
    let (_dir, path) = write("basic.apfs", &image);
    assert_eq!(detect(&path).expect("a detected format"), Format::Apfs);

    let mut archive = open(&path, OpenOptions::default()).expect("an APFS archive");
    assert_eq!(archive.format(), Format::Apfs);
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "dir".to_string(),
            "dir/nested.bin".to_string(),
            "empty.txt".to_string(),
            "hello.txt".to_string(),
            "link".to_string(),
            "sparse.bin".to_string(),
        ]
    );

    let hello_index = find(archive.as_ref(), "hello.txt");
    {
        let hello = &archive.entries()[hello_index];
        assert!(!hello.is_directory);
        assert_eq!(hello.size, 13);
        assert_eq!(hello.compressed, 13);
        assert_eq!(hello.method, Method::Store);
        assert!(!hello.encrypted);
        assert_eq!(hello.modified, Some(1_700_000_000_123));
        assert_eq!(hello.attributes, u32::from(0o100644u16));
    }
    assert_eq!(read_all(archive.as_mut(), hello_index), b"Hello, APFS!\n");
    assert_eq!(read_range(archive.as_mut(), hello_index, 7, 5), b"APFS!");
    assert_eq!(read_range(archive.as_mut(), hello_index, 10, 100), b"S!\n");
    assert!(read_range(archive.as_mut(), hello_index, 13, 4).is_empty());

    let dir_index = find(archive.as_ref(), "dir");
    {
        let dir = &archive.entries()[dir_index];
        assert!(dir.is_directory);
        assert_eq!(dir.size, 0);
        assert_eq!(dir.attributes, u32::from(0o040755u16));
    }
    assert!(read_all(archive.as_mut(), dir_index).is_empty());

    let nested_index = find(archive.as_ref(), "dir/nested.bin");
    assert_eq!(archive.entries()[nested_index].size, 4101);
    let nested = read_all(archive.as_mut(), nested_index);
    assert_eq!(nested, expected_nested());
    assert_eq!(
        read_range(archive.as_mut(), nested_index, 4090, 16),
        expected_nested()[4090..4101]
    );

    let empty_index = find(archive.as_ref(), "empty.txt");
    assert_eq!(archive.entries()[empty_index].size, 0);
    assert!(read_all(archive.as_mut(), empty_index).is_empty());
    assert!(read_range(archive.as_mut(), empty_index, 0, 10).is_empty());

    let link_index = find(archive.as_ref(), "link");
    assert_eq!(archive.entries()[link_index].size, 14);
    assert_eq!(
        read_all(archive.as_mut(), link_index),
        b"dir/nested.bin"
    );
}

#[test]
fn extracts_sparse_extents_and_holes() {
    let image = build_image(BuildOptions::default());
    let (_dir, path) = write("sparse.apfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("an APFS archive");
    let index = find(archive.as_ref(), "sparse.bin");
    assert_eq!(archive.entries()[index].size, 20480);
    let expected = expected_sparse();
    assert_eq!(expected.len(), 20480);
    assert_eq!(read_all(archive.as_mut(), index), expected);

    // Across the end of the first stored extent and into the gap.
    assert_eq!(
        read_range(archive.as_mut(), index, 4088, 16),
        expected[4088..4104]
    );
    // In the gap between extents.
    assert_eq!(
        read_range(archive.as_mut(), index, 4096, 32),
        vec![0u8; 32]
    );
    // Inside the extent whose physical block number is zero.
    assert_eq!(
        read_range(archive.as_mut(), index, 8192, 32),
        vec![0u8; 32]
    );
    // Across the sparse extent into the last stored extent.
    assert_eq!(
        read_range(archive.as_mut(), index, 12280, 16),
        expected[12280..12296]
    );
    // Into the trailing hole at the end of the file.
    assert_eq!(
        read_range(archive.as_mut(), index, 20470, 32),
        vec![0u8; 10]
    );
}

#[test]
fn reads_case_insensitive_hashed_directory_keys() {
    let image = build_image(BuildOptions {
        hashed: true,
        ..BuildOptions::default()
    });
    let (_dir, path) = write("hashed.apfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("an APFS archive");
    assert!(names(archive.as_ref()).contains(&"dir/nested.bin".to_string()));
    let hello = find(archive.as_ref(), "hello.txt");
    assert_eq!(read_all(archive.as_mut(), hello), b"Hello, APFS!\n");
}

#[test]
fn rejects_encrypted_unsupported_truncated_and_damaged_images() {
    let encrypted = build_image(BuildOptions {
        encrypted: true,
        ..BuildOptions::default()
    });
    let (_dir, path) = write("encrypted.apfs", &encrypted);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);
    match open(&path, OpenOptions::default()) {
        Err(Error::Unsupported(message)) => assert!(message.contains("encrypt")),
        Err(other) => panic!("expected an unsupported error, got {other:?}"),
        Ok(_) => panic!("expected an unsupported error, got an archive"),
    }

    let fusion = build_image(BuildOptions {
        fusion: true,
        ..BuildOptions::default()
    });
    let (_dir, path) = write("fusion.apfs", &fusion);
    match open(&path, OpenOptions::default()) {
        Err(Error::Unsupported(message)) => assert!(message.contains("Fusion")),
        Err(other) => panic!("expected an unsupported error, got {other:?}"),
        Ok(_) => panic!("expected an unsupported error, got an archive"),
    }

    let sealed = build_image(BuildOptions {
        sealed: true,
        ..BuildOptions::default()
    });
    let (_dir, path) = write("sealed.apfs", &sealed);
    match open(&path, OpenOptions::default()) {
        Err(Error::Unsupported(message)) => assert!(message.contains("sealed")),
        Err(other) => panic!("expected an unsupported error, got {other:?}"),
        Ok(_) => panic!("expected an unsupported error, got an archive"),
    }

    let compressed = build_image(BuildOptions {
        compressed: true,
        ..BuildOptions::default()
    });
    let (_dir, path) = write("compressed.apfs", &compressed);
    let mut archive = open(&path, OpenOptions::default()).expect("an APFS archive");
    let hello = find(archive.as_ref(), "hello.txt");
    match read_all_result(archive.as_mut(), hello) {
        Err(Error::Unsupported(message)) => assert!(message.contains("compress")),
        other => panic!("expected compressed extraction to be unsupported, got {other:?}"),
    }

    let basic = build_image(BuildOptions::default());
    let (_dir, path) = write("truncated.apfs", &basic[..basic.len() - 4096]);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged error, got {other:?}"),
        Ok(_) => panic!("expected a damaged error, got an archive"),
    }
    let (_dir, path) = write("tiny.apfs", &basic[..100]);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged error, got {other:?}"),
        Ok(_) => panic!("expected a damaged error, got an archive"),
    }

    let mut damaged = basic.clone();
    damaged[4 * BLOCK + 500] ^= 0xFF;
    let (_dir, path) = write("damaged.apfs", &damaged);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged error, got {other:?}"),
        Ok(_) => panic!("expected a damaged error, got an archive"),
    }

    let bad_extent = build_image(BuildOptions {
        bad_extent: true,
        ..BuildOptions::default()
    });
    let (_dir, path) = write("bad-extent.apfs", &bad_extent);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged error, got {other:?}"),
        Ok(_) => panic!("expected a damaged error, got an archive"),
    }
}

struct VolumeSpec<'a> {
    oid: u64,
    name: &'a str,
    encrypted: bool,
    sealed: bool,
    hashed: bool,
    file_name: &'a str,
    content: &'a [u8],
}

impl<'a> VolumeSpec<'a> {
    fn plain(oid: u64, name: &'a str, file_name: &'a str, content: &'a [u8]) -> Self {
        Self {
            oid,
            name,
            encrypted: false,
            sealed: false,
            hashed: false,
            file_name,
            content,
        }
    }
}

fn build_multi_volume_image(specs: &[VolumeSpec<'_>]) -> Vec<u8> {
    const MULTI_BLOCKS: usize = 64;
    const MULTI_XID: u64 = 12;
    assert!(!specs.is_empty());
    let block_count = MULTI_BLOCKS as u64;
    let mut blocks = vec![vec![0u8; BLOCK]; MULTI_BLOCKS];
    let oids: Vec<u64> = specs.iter().map(|spec| spec.oid).collect();
    blocks[0] = nx_superblock_with(MULTI_XID - 1, 2, false, &oids, block_count);
    blocks[1] = nx_superblock_with(MULTI_XID, 2, false, &oids, block_count);
    blocks[2] = omap_object(2, MULTI_XID, 3);

    let mut container_entries = Vec::new();
    for (index, spec) in specs.iter().enumerate() {
        let base = 4 + index * 5;
        assert!(base + 4 < MULTI_BLOCKS);
        let super_paddr = base;
        let volume_omap_paddr = base + 1;
        let volume_omap_tree_paddr = base + 2;
        let root_tree_paddr = base + 3;
        let data_paddr = base + 4;
        assert!(spec.content.len() <= BLOCK);
        container_entries.push((spec.oid, super_paddr as u64));
        blocks[super_paddr] = volume_superblock_named(
            spec.oid,
            MULTI_XID,
            volume_omap_paddr as u64,
            ROOT_TREE_OID,
            spec.encrypted,
            spec.sealed,
            spec.hashed,
            spec.name,
        );
        let volume_omap_spec = TreeInfoSpec {
            node_size: BLOCK_SIZE as u32,
            key_size: 16,
            val_size: 16,
            longest_key: 16,
            longest_val: 16,
            key_count: 1,
            node_count: 1,
        };
        blocks[volume_omap_paddr] = omap_object(
            volume_omap_paddr as u64,
            MULTI_XID,
            volume_omap_tree_paddr as u64,
        );
        blocks[volume_omap_tree_paddr] = fixed_node(
            volume_omap_tree_paddr as u64,
            MULTI_XID,
            0x0007,
            0,
            16,
            16,
            &[(
                omap_key(ROOT_TREE_OID, MULTI_XID),
                omap_value(root_tree_paddr as u64),
            )],
            Some(volume_omap_spec),
        );
        let mtime = 1_700_000_000_123_456_789u64;
        let mut items: Vec<(Vec<u8>, Vec<u8>)> = vec![
            (
                inode_key(2),
                inode_value(1, 2, 0o040755, 0, mtime, 0, false),
            ),
            (
                inode_key(16),
                inode_value(
                    2,
                    16,
                    0o100644,
                    spec.content.len() as u64,
                    mtime,
                    0,
                    true,
                ),
            ),
            (
                drec_key(2, spec.file_name, spec.hashed, 0x1001),
                drec_value(16, false),
            ),
            (
                extent_key(16, 0),
                extent_value(BLOCK as u64, data_paddr as u64),
            ),
        ];
        items.sort_by(|a, b| {
            key_order(&a.0, spec.hashed).cmp(&key_order(&b.0, spec.hashed))
        });
        let max_key = items.iter().map(|(key, _)| key.len()).max().unwrap_or(0) as u32;
        let max_val = items.iter().map(|(_, val)| val.len()).max().unwrap_or(0) as u32;
        let info = TreeInfoSpec {
            node_size: BLOCK_SIZE as u32,
            key_size: 0,
            val_size: 0,
            longest_key: max_key,
            longest_val: max_val,
            key_count: items.len() as u64,
            node_count: 1,
        };
        blocks[root_tree_paddr] =
            var_node(ROOT_TREE_OID, MULTI_XID, 0x0003, 0, &items, Some(info));
        blocks[data_paddr][..spec.content.len()].copy_from_slice(spec.content);
    }
    container_entries.sort_by_key(|entry| entry.0);
    let container_tree_entries: Vec<(Vec<u8>, Vec<u8>)> = container_entries
        .into_iter()
        .map(|(oid, paddr)| (omap_key(oid, MULTI_XID), omap_value(paddr)))
        .collect();
    let container_spec = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 16,
        val_size: 16,
        longest_key: 16,
        longest_val: 16,
        key_count: container_tree_entries.len() as u64,
        node_count: 1,
    };
    blocks[3] = fixed_node(
        3,
        MULTI_XID,
        0x0007,
        0,
        16,
        16,
        &container_tree_entries,
        Some(container_spec),
    );
    blocks.concat()
}

#[test]
fn reads_multiple_unencrypted_volumes_with_prefixed_paths() {
    let image = build_multi_volume_image(&[
        VolumeSpec::plain(100, "System", "hello.txt", b"system-hello"),
        VolumeSpec::plain(101, "Data", "hello.txt", b"data-hello"),
    ]);
    let (_dir, path) = write("multi.apfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("a multi-volume APFS archive");
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "System".to_string(),
            "System/hello.txt".to_string(),
            "Data".to_string(),
            "Data/hello.txt".to_string(),
        ]
    );
    let system_dir = find(archive.as_ref(), "System");
    assert!(archive.entries()[system_dir].is_directory);
    assert_eq!(archive.entries()[system_dir].attributes, u32::from(0o040755u16));
    let system_hello = find(archive.as_ref(), "System/hello.txt");
    assert_eq!(read_all(archive.as_mut(), system_hello), b"system-hello");
    let data_hello = find(archive.as_ref(), "Data/hello.txt");
    assert_eq!(read_all(archive.as_mut(), data_hello), b"data-hello");
}

#[test]
fn multi_volume_fallbacks_deduplicate_and_sanitize_names() {
    let image = build_multi_volume_image(&[
        VolumeSpec::plain(100, "", "f.txt", b"one"),
        VolumeSpec::plain(101, "Same", "f.txt", b"two"),
        VolumeSpec::plain(102, "Same", "f.txt", b"three"),
        VolumeSpec::plain(103, "My/Vol", "f.txt", b"four"),
    ]);
    let (_dir, path) = write("names.apfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("a multi-volume APFS archive");
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "volume1".to_string(),
            "volume1/f.txt".to_string(),
            "Same".to_string(),
            "Same/f.txt".to_string(),
            "Same_2".to_string(),
            "Same_2/f.txt".to_string(),
            "My_Vol".to_string(),
            "My_Vol/f.txt".to_string(),
        ]
    );
    for (path, expected) in [
        ("volume1/f.txt", b"one".as_slice()),
        ("Same/f.txt", b"two".as_slice()),
        ("Same_2/f.txt", b"three".as_slice()),
        ("My_Vol/f.txt", b"four".as_slice()),
    ] {
        let index = find(archive.as_ref(), path);
        assert_eq!(read_all(archive.as_mut(), index), expected);
    }
}

#[test]
fn mixed_supported_and_unsupported_volumes_keep_clear_placeholders() {
    let image = build_multi_volume_image(&[
        VolumeSpec::plain(100, "Plain", "plain.txt", b"plain-data"),
        VolumeSpec {
            oid: 101,
            name: "Secret",
            encrypted: true,
            sealed: false,
            hashed: false,
            file_name: "secret.txt",
            content: b"secret-data",
        },
    ]);
    let (_dir, path) = write("mixed.apfs", &image);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);
    let mut archive = open(&path, OpenOptions::default()).expect("a mixed APFS archive");
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "Plain".to_string(),
            "Plain/plain.txt".to_string(),
            "Secret".to_string(),
        ]
    );
    let plain = find(archive.as_ref(), "Plain/plain.txt");
    assert_eq!(read_all(archive.as_mut(), plain), b"plain-data");
    let secret = find(archive.as_ref(), "Secret");
    assert!(!archive.entries()[secret].is_directory);
    assert!(archive.entries()[secret].encrypted);
    assert_eq!(archive.entries()[secret].method, Method::Unknown(0));
    match read_all_result(archive.as_mut(), secret) {
        Err(Error::Unsupported(reason)) => assert!(reason.contains("encrypt")),
        other => panic!("expected an unsupported volume error, got {other:?}"),
    }
}

#[test]
fn rejects_multi_volume_container_when_every_volume_is_unsupported() {
    let image = build_multi_volume_image(&[
        VolumeSpec {
            oid: 100,
            name: "One",
            encrypted: true,
            sealed: false,
            hashed: false,
            file_name: "a.txt",
            content: b"a",
        },
        VolumeSpec {
            oid: 101,
            name: "Two",
            encrypted: false,
            sealed: true,
            hashed: false,
            file_name: "b.txt",
            content: b"b",
        },
    ]);
    let (_dir, path) = write("unsupported-multi.apfs", &image);
    match open(&path, OpenOptions::default()) {
        Err(Error::Unsupported(message)) => {
            assert!(message.contains("unsupported"));
            assert!(message.contains("encrypt"));
            assert!(message.contains("sealed"));
        }
        Err(other) => panic!("expected an unsupported error, got {other:?}"),
        Ok(_) => panic!("expected an unsupported error, got an archive"),
    }
}

fn read_all_result(archive: &mut dyn Archive, index: usize) -> Result<Vec<u8>, Error> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes)?;
    Ok(bytes)
}

// ---------------------------------------------------------------- compressed files

#[allow(clippy::too_many_arguments)]
fn add_compressed_file(
    items: &mut Vec<(Vec<u8>, Vec<u8>)>,
    blocks: &mut Vec<Vec<u8>>,
    cursor: &mut u64,
    id: u64,
    name: &str,
    content: &[u8],
    decmpfs_attr: &[u8],
    resource: Option<&[u8]>,
    stream_decmpfs: bool,
    mtime: u64,
) {
    items.push((
        inode_key(id),
        inode_value(
            2,
            id,
            0o100644,
            content.len() as u64,
            mtime,
            0x20,
            false,
        ),
    ));
    items.push((drec_key(2, name, false, 0), drec_value(id, false)));
    if stream_decmpfs {
        let stream_id = id + 1000;
        let paddr = *cursor;
        *cursor += 1;
        assert!(decmpfs_attr.len() <= BLOCK);
        blocks[paddr as usize][..decmpfs_attr.len()].copy_from_slice(decmpfs_attr);
        items.push((
            xattr_key(id, "com.apple.decmpfs"),
            xattr_stream_value(stream_id, decmpfs_attr.len() as u64),
        ));
        items.push((
            extent_key(stream_id, 0),
            extent_value(BLOCK as u64, paddr),
        ));
    } else {
        items.push((
            xattr_key(id, "com.apple.decmpfs"),
            xattr_embedded_value(decmpfs_attr),
        ));
    }
    if let Some(resource) = resource {
        let stream_id = id + 2000;
        let paddr = *cursor;
        *cursor += 1;
        assert!(resource.len() <= BLOCK);
        blocks[paddr as usize][..resource.len()].copy_from_slice(resource);
        items.push((
            xattr_key(id, "com.apple.ResourceFork"),
            xattr_stream_value(stream_id, resource.len() as u64),
        ));
        items.push((
            extent_key(stream_id, 0),
            extent_value(BLOCK as u64, paddr),
        ));
    }
}

fn build_compressed_image() -> Vec<u8> {
    let mut blocks = vec![vec![0u8; BLOCK]; BLOCK_COUNT];
    blocks[0] = nx_superblock(VOLUME_XID - 1, 2, false);
    blocks[1] = nx_superblock(VOLUME_XID, 2, false);
    let omap_spec = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 16,
        val_size: 16,
        longest_key: 16,
        longest_val: 16,
        key_count: 1,
        node_count: 1,
    };
    blocks[2] = omap_object(2, VOLUME_XID, 3);
    blocks[3] = fixed_node(
        3,
        VOLUME_XID,
        0x0007,
        0,
        16,
        16,
        &[(omap_key(FS_OID, VOLUME_XID), omap_value(4))],
        Some(omap_spec),
    );
    blocks[4] = volume_superblock(
        4,
        VOLUME_XID,
        5,
        ROOT_TREE_OID,
        false,
        false,
        false,
    );
    let volume_omap_spec = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 16,
        val_size: 16,
        longest_key: 16,
        longest_val: 16,
        key_count: 3,
        node_count: 1,
    };
    blocks[5] = omap_object(5, VOLUME_XID, 6);
    blocks[6] = fixed_node(
        6,
        VOLUME_XID,
        0x0007,
        0,
        16,
        16,
        &[
            (omap_key(ROOT_TREE_OID, VOLUME_XID), omap_value(7)),
            (omap_key(LEAF_A_OID, VOLUME_XID), omap_value(8)),
            (omap_key(LEAF_B_OID, VOLUME_XID), omap_value(9)),
        ],
        Some(volume_omap_spec),
    );

    let mtime = 1_700_000_000_123_456_789u64;
    let mut items: Vec<(Vec<u8>, Vec<u8>)> = Vec::new();
    items.push((
        inode_key(2),
        inode_value(1, 2, 0o040755, 0, mtime, 0, false),
    ));
    let mut cursor = 10u64;

    let raw1 = b"plain type1".to_vec();
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        16,
        "type1.bin",
        &raw1,
        &decmpfs_value(1, raw1.len() as u64, &raw1),
        None,
        false,
        mtime,
    );
    let zlib_inline = b"zlib inline APFS payload".to_vec();
    let zlib_inline_payload = zlib_compress(&zlib_inline);
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        17,
        "type3.bin",
        &zlib_inline,
        &decmpfs_value(3, zlib_inline.len() as u64, &zlib_inline_payload),
        None,
        false,
        mtime,
    );
    let streamed = b"streamed decmpfs attribute payload".to_vec();
    let streamed_payload = zlib_compress(&streamed);
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        18,
        "streamed.bin",
        &streamed,
        &decmpfs_value(3, streamed.len() as u64, &streamed_payload),
        None,
        true,
        mtime,
    );
    let zlib_resource_content = b"zlib resource APFS payload".to_vec();
    let zlib_resource = decmpfs_zlib_resource(&zlib_resource_content);
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        19,
        "type4.bin",
        &zlib_resource_content,
        &decmpfs_value(4, zlib_resource_content.len() as u64, &[]),
        Some(&zlib_resource),
        false,
        mtime,
    );
    let lzvn_content = b"abcabcabcabc".to_vec();
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        20,
        "type7.bin",
        &lzvn_content,
        &decmpfs_value(7, lzvn_content.len() as u64, &lzvn_match_stream()),
        None,
        false,
        mtime,
    );
    let lzvn_resource = absolute_resource(&[lzvn_match_stream()]);
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        21,
        "type8.bin",
        &lzvn_content,
        &decmpfs_value(8, lzvn_content.len() as u64, &[]),
        Some(&lzvn_resource),
        false,
        mtime,
    );
    let raw_inline = b"raw inline type9 APFS".to_vec();
    let mut raw_inline_payload = vec![0xCC];
    raw_inline_payload.extend_from_slice(&raw_inline);
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        22,
        "type9.bin",
        &raw_inline,
        &decmpfs_value(9, raw_inline.len() as u64, &raw_inline_payload),
        None,
        false,
        mtime,
    );
    let raw_resource_content = b"raw resource type10 APFS".to_vec();
    let mut raw_resource_chunk = vec![0xCC];
    raw_resource_chunk.extend_from_slice(&raw_resource_content);
    let raw_resource = absolute_resource(&[raw_resource_chunk]);
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        23,
        "type10.bin",
        &raw_resource_content,
        &decmpfs_value(10, raw_resource_content.len() as u64, &[]),
        Some(&raw_resource),
        false,
        mtime,
    );
    let lzfse_inline = vec![b'A'; 8];
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        24,
        "type11.bin",
        &lzfse_inline,
        &decmpfs_value(11, lzfse_inline.len() as u64, &lzfse_compressed_stream_v2()),
        None,
        false,
        mtime,
    );
    let lzfse_resource_content = b"lzfse resource APFS payload".to_vec();
    let lzfse_resource = absolute_resource(&[lzfse_stream_uncompressed(&lzfse_resource_content)]);
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        25,
        "type12.bin",
        &lzfse_resource_content,
        &decmpfs_value(12, lzfse_resource_content.len() as u64, &[]),
        Some(&lzfse_resource),
        false,
        mtime,
    );
    let type13 = b"lzbitmap".to_vec();
    add_compressed_file(
        &mut items,
        &mut blocks,
        &mut cursor,
        26,
        "type13.bin",
        &type13,
        &decmpfs_value(13, type13.len() as u64, &[]),
        None,
        false,
        mtime,
    );
    assert!(cursor < BLOCK_COUNT as u64);

    items.sort_by(|a, b| key_order(&a.0, false).cmp(&key_order(&b.0, false)));
    let split = items.len() / 2;
    let (leaf_a_items, leaf_b_items) = items.split_at(split);
    assert!(!leaf_a_items.is_empty() && !leaf_b_items.is_empty());
    let leaf_a_key = leaf_a_items[0].0.clone();
    let leaf_b_key = leaf_b_items[0].0.clone();
    let max_key = items.iter().map(|(key, _)| key.len()).max().unwrap_or(0) as u32;
    let max_val = items.iter().map(|(_, val)| val.len()).max().unwrap_or(0) as u32;
    let total_entries = items.len() as u64;
    let root_info = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 0,
        val_size: 0,
        longest_key: max_key,
        longest_val: max_val,
        key_count: total_entries,
        node_count: 3,
    };
    blocks[7] = var_node(
        ROOT_TREE_OID,
        VOLUME_XID,
        0x0001,
        1,
        &[
            (leaf_a_key, LEAF_A_OID.to_le_bytes().to_vec()),
            (leaf_b_key, LEAF_B_OID.to_le_bytes().to_vec()),
        ],
        Some(root_info),
    );
    blocks[8] = var_node(
        LEAF_A_OID,
        VOLUME_XID,
        0x0002,
        0,
        leaf_a_items,
        None,
    );
    blocks[9] = var_node(
        LEAF_B_OID,
        VOLUME_XID,
        0x0002,
        0,
        leaf_b_items,
        None,
    );
    blocks.concat()
}

#[test]
fn reads_apfs_compressed_files_and_ranges() {
    let image = build_compressed_image();
    let (_dir, path) = write("compressed-types.apfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("compressed APFS archive");
    let expected: &[(&str, &[u8])] = &[
        ("type1.bin", b"plain type1"),
        ("type3.bin", b"zlib inline APFS payload"),
        ("streamed.bin", b"streamed decmpfs attribute payload"),
        ("type4.bin", b"zlib resource APFS payload"),
        ("type7.bin", b"abcabcabcabc"),
        ("type8.bin", b"abcabcabcabc"),
        ("type9.bin", b"raw inline type9 APFS"),
        ("type10.bin", b"raw resource type10 APFS"),
        ("type11.bin", b"AAAAAAAA"),
        ("type12.bin", b"lzfse resource APFS payload"),
    ];
    for &(name, content) in expected {
        let index = find(archive.as_ref(), name);
        assert_eq!(archive.entries()[index].size, content.len() as u64, "{name}");
        assert_eq!(read_all(archive.as_mut(), index), content, "{name}");
        if content.len() > 5 {
            assert_eq!(
                read_range(archive.as_mut(), index, 2, 4),
                content[2..(2 + 4).min(content.len())],
                "{name} range"
            );
        }
    }
    let unsupported = find(archive.as_ref(), "type13.bin");
    match read_all_result(archive.as_mut(), unsupported) {
        Err(Error::Unsupported(reason)) => {
            assert!(reason.contains("compression type 13"), "{reason}")
        }
        other => panic!("expected type 13 to be unsupported, got {other:?}"),
    }
}

// ---------------------------------------------------------------- snapshots

#[test]
fn reads_apfs_snapshot_roots_and_metadata() {
    let image = build_image(BuildOptions {
        snapshots: true,
        ..BuildOptions::default()
    });
    let (_dir, path) = write("snapshots.apfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("snapshot APFS archive");
    let names = names(archive.as_ref());
    assert!(names.contains(&".apfs-snapshots".to_string()), "{names:?}");
    assert!(names.contains(&".apfs-snapshots/Snap One".to_string()), "{names:?}");
    assert!(
        names.contains(&".apfs-snapshots/Snap One/old.txt".to_string()),
        "{names:?}"
    );
    let snap_dir = find(archive.as_ref(), ".apfs-snapshots/Snap One");
    assert!(archive.entries()[snap_dir].is_directory);
    assert_eq!(
        archive.entries()[snap_dir].modified,
        Some(1_700_000_000_123)
    );
    let old = find(archive.as_ref(), ".apfs-snapshots/Snap One/old.txt");
    assert_eq!(archive.entries()[old].size, 18);
    assert_eq!(read_all(archive.as_mut(), old), b"old snapshot data\n");
    assert_eq!(read_range(archive.as_mut(), old, 4, 8), b"snapshot");
    let live = find(archive.as_ref(), "hello.txt");
    assert_eq!(read_all(archive.as_mut(), live), b"Hello, APFS!\n");
}

// ---------------------------------------------------------------- sealed volumes

fn headerless_node(
    flags: u16,
    level: u16,
    entries: &[(Vec<u8>, Vec<u8>)],
    info: Option<TreeInfoSpec>,
) -> Vec<u8> {
    let mut block = vec![0u8; BLOCK];
    put_u16(&mut block, 32, flags);
    put_u16(&mut block, 34, level);
    put_u32(&mut block, 36, entries.len() as u32);
    put_u16(&mut block, 40, 0);
    put_u16(&mut block, 42, (entries.len() * 8) as u16);
    let keys_start = 56 + entries.len() * 8;
    let vals_start = if info.is_some() { BLOCK - 40 } else { BLOCK };
    let mut key_at = keys_start;
    let mut val_at = vals_start;
    for (index, (key, val)) in entries.iter().enumerate() {
        assert!(key_at + key.len() <= vals_start, "keys and values do not overlap");
        assert!(val.len() <= val_at, "values fit the node");
        let key_off = key_at - keys_start;
        block[key_at..key_at + key.len()].copy_from_slice(key);
        key_at += key.len();
        val_at -= val.len();
        block[val_at..val_at + val.len()].copy_from_slice(val);
        let val_off = vals_start - val_at;
        let table = 56 + index * 8;
        put_u16(&mut block, table, key_off as u16);
        put_u16(&mut block, table + 2, key.len() as u16);
        put_u16(&mut block, table + 4, val_off as u16);
        put_u16(&mut block, table + 6, val.len() as u16);
    }
    assert!(key_at <= val_at, "the node has room for its keys and values");
    if let Some(info) = info {
        write_tree_info(&mut block, info);
        put_u32(&mut block, BLOCK - 40, 0x1C2);
    }
    block
}

fn build_sealed_image() -> Vec<u8> {
    const INTEGRITY_OID: u64 = 300;
    const SEALED_ROOT_PADDR: u64 = 7;
    const SEALED_LEAF_PADDR: u64 = 8;
    const FEXT_ROOT_PADDR: u64 = 9;
    const DATA_PADDR: u64 = 10;
    const INTEGRITY_PADDR: u64 = 11;
    let mut blocks = vec![vec![0u8; BLOCK]; BLOCK_COUNT];
    blocks[0] = nx_superblock(VOLUME_XID - 1, 2, false);
    blocks[1] = nx_superblock(VOLUME_XID, 2, false);
    let omap_spec = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 16,
        val_size: 16,
        longest_key: 16,
        longest_val: 16,
        key_count: 1,
        node_count: 1,
    };
    blocks[2] = omap_object(2, VOLUME_XID, 3);
    blocks[3] = fixed_node(
        3,
        VOLUME_XID,
        0x0007,
        0,
        16,
        16,
        &[(omap_key(FS_OID, VOLUME_XID), omap_value(4))],
        Some(omap_spec),
    );

    let mut volume = volume_superblock_named(
        4,
        VOLUME_XID,
        5,
        ROOT_TREE_OID,
        false,
        true,
        false,
        "Sealed",
    );
    put_u64(&mut volume, 1024, INTEGRITY_OID);
    put_u64(&mut volume, 1032, FEXT_ROOT_PADDR);
    put_u32(&mut volume, 1040, 0x4000_0002);
    seal(&mut volume);
    blocks[4] = volume;

    let volume_omap_spec = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 16,
        val_size: 16,
        longest_key: 16,
        longest_val: 16,
        key_count: 3,
        node_count: 1,
    };
    blocks[5] = omap_object(5, VOLUME_XID, 6);
    blocks[6] = fixed_node(
        6,
        VOLUME_XID,
        0x0007,
        0,
        16,
        16,
        &[
            (
                omap_key(ROOT_TREE_OID, VOLUME_XID),
                omap_value_flags(SEALED_ROOT_PADDR, 0x0000_0008),
            ),
            (
                omap_key(LEAF_A_OID, VOLUME_XID),
                omap_value_flags(SEALED_LEAF_PADDR, 0x0000_0008),
            ),
            (
                omap_key(INTEGRITY_OID, VOLUME_XID),
                omap_value(INTEGRITY_PADDR),
            ),
        ],
        Some(volume_omap_spec),
    );

    let hello = b"sealed content\n";
    let mtime = 1_700_000_000_123_456_789u64;
    let mut leaf_items: Vec<(Vec<u8>, Vec<u8>)> = vec![
        (
            inode_key(2),
            inode_value(1, 2, 0o040755, 0, mtime, 0, false),
        ),
        (
            inode_key(16),
            inode_value(2, 16, 0o100644, hello.len() as u64, mtime, 0, true),
        ),
        (
            drec_key(2, "hello.txt", false, 0),
            drec_value(16, false),
        ),
    ];
    leaf_items.sort_by(|a, b| key_order(&a.0, false).cmp(&key_order(&b.0, false)));
    let max_key = leaf_items
        .iter()
        .map(|(key, _)| key.len())
        .max()
        .unwrap_or(0) as u32;
    let max_val = leaf_items
        .iter()
        .map(|(_, val)| val.len())
        .max()
        .unwrap_or(0) as u32;
    blocks[SEALED_LEAF_PADDR as usize] = headerless_node(
        0x0002 | 0x0008 | 0x0010,
        0,
        &leaf_items,
        None,
    );
    let leaf_hash = Sha256::digest(&blocks[SEALED_LEAF_PADDR as usize]).to_vec();
    let mut index_value = (LEAF_A_OID - ROOT_TREE_OID).to_le_bytes().to_vec();
    index_value.extend_from_slice(&leaf_hash);
    let root_info = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 0,
        val_size: 0,
        longest_key: max_key,
        longest_val: max_val,
        key_count: leaf_items.len() as u64,
        node_count: 2,
    };
    blocks[SEALED_ROOT_PADDR as usize] = headerless_node(
        0x0001 | 0x0008 | 0x0010,
        1,
        &[(inode_key(2), index_value)],
        Some(root_info),
    );
    let root_hash = Sha256::digest(&blocks[SEALED_ROOT_PADDR as usize]).to_vec();

    let mut fext_key = vec![0u8; 16];
    put_u64(&mut fext_key, 0, 16);
    put_u64(&mut fext_key, 8, 0);
    let mut fext_val = vec![0u8; 16];
    put_u64(&mut fext_val, 0, BLOCK as u64);
    put_u64(&mut fext_val, 8, DATA_PADDR);
    let fext_spec = TreeInfoSpec {
        node_size: BLOCK_SIZE as u32,
        key_size: 16,
        val_size: 16,
        longest_key: 16,
        longest_val: 16,
        key_count: 1,
        node_count: 1,
    };
    blocks[FEXT_ROOT_PADDR as usize] = fixed_node(
        FEXT_ROOT_PADDR,
        VOLUME_XID,
        0x0007,
        0,
        16,
        16,
        &[(fext_key, fext_val)],
        Some(fext_spec),
    );
    blocks[DATA_PADDR as usize][..hello.len()].copy_from_slice(hello);

    let mut integrity = vec![0u8; BLOCK];
    object_header(
        &mut integrity,
        INTEGRITY_OID,
        VOLUME_XID,
        0x0000_001E,
        0,
    );
    put_u32(&mut integrity, 32, 2);
    put_u32(&mut integrity, 36, 0);
    put_u32(&mut integrity, 40, 1);
    put_u32(&mut integrity, 44, 128);
    integrity[128..160].copy_from_slice(&root_hash);
    seal(&mut integrity);
    blocks[INTEGRITY_PADDR as usize] = integrity;
    blocks.concat()
}

#[test]
fn reads_sealed_apfs_volume_with_hashed_tree_and_fext() {
    let image = build_sealed_image();
    let (_dir, path) = write("sealed-real.apfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("sealed APFS archive");
    assert_eq!(names(archive.as_ref()), vec!["hello.txt".to_string()]);
    let hello = find(archive.as_ref(), "hello.txt");
    assert_eq!(archive.entries()[hello].size, 15);
    assert_eq!(read_all(archive.as_mut(), hello), b"sealed content\n");
    assert_eq!(read_range(archive.as_mut(), hello, 7, 7), b"content");

    let mut tampered = image.clone();
    tampered[8 * BLOCK + 2048] ^= 0xFF;
    let (_dir, path) = write("sealed-tampered.apfs", &tampered);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged error, got {other:?}"),
        Ok(_) => panic!("expected a tampered sealed tree to be rejected"),
    }
}
