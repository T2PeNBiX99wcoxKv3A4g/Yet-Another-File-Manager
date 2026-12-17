//! HFS and HFS+ / HFSX readers, against images whose volume headers, allocation maps and
//! B-trees are assembled here byte by byte.

use std::cmp::Ordering;
use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::container::hfs::signature;
use yafm_archive::{detect, open, Archive, Entry, Error, Format, Method, OpenOptions};

const TEST_UNIX_SECS: i64 = 1_710_506_096;
const TEST_HFS_SECS: u32 = (TEST_UNIX_SECS as u32) + 2_082_844_800;
const TEST_MS: i64 = TEST_UNIX_SECS * 1000;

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

fn entry(archive: &dyn Archive, name: &str) -> usize {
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

fn read_named(archive: &mut dyn Archive, name: &str) -> Vec<u8> {
    let index = entry(archive, name);
    read_all(archive, index)
}

fn range_named(archive: &mut dyn Archive, name: &str, offset: u64, len: usize) -> Vec<u8> {
    let index = entry(archive, name);
    read_range(archive, index, offset, len)
}

fn put_u16(bytes: &mut [u8], at: usize, value: u16) {
    bytes[at..at + 2].copy_from_slice(&value.to_be_bytes());
}

fn put_u32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_be_bytes());
}

fn put_u64(bytes: &mut [u8], at: usize, value: u64) {
    bytes[at..at + 8].copy_from_slice(&value.to_be_bytes());
}

fn utf16_units(name: &str) -> Vec<u16> {
    name.encode_utf16().collect()
}

/// Packs records into one B-tree node: descriptor, records, and the offset table at the end.
fn make_node(
    node_size: usize,
    kind: u8,
    height: u8,
    next: u32,
    prev: u32,
    records: &[Vec<u8>],
) -> Vec<u8> {
    let mut node = vec![0u8; node_size];
    put_u32(&mut node, 0, next);
    put_u32(&mut node, 4, prev);
    node[8] = kind;
    node[9] = height;
    put_u16(&mut node, 10, records.len() as u16);
    let table_bytes = 2 * (records.len() + 1);
    let mut offsets = Vec::new();
    let mut at = 14usize;
    for record in records {
        offsets.push(at);
        assert!(
            at + record.len() + table_bytes <= node_size,
            "the fixture's node is too small"
        );
        node[at..at + record.len()].copy_from_slice(record);
        at += record.len();
    }
    offsets.push(at);
    for (index, &offset) in offsets.iter().enumerate() {
        put_u16(&mut node, node_size - 2 * (index + 1), offset as u16);
    }
    node
}

fn node_map(node_count: u32) -> Vec<u8> {
    let mut map = vec![0u8; (node_count as usize).div_ceil(8)];
    for index in 0..node_count as usize {
        map[index / 8] |= 0x80 >> (index % 8);
    }
    map
}

fn btree_header_record(
    depth: u16,
    root: u32,
    leaf_records: u32,
    leaf_head: u32,
    leaf_tail: u32,
    node_size: u16,
    max_key_len: u16,
    node_count: u32,
    key_type: u8,
    attributes: u32,
) -> Vec<u8> {
    let mut record = vec![0u8; 106];
    put_u16(&mut record, 0, depth);
    put_u32(&mut record, 2, root);
    put_u32(&mut record, 6, leaf_records);
    put_u32(&mut record, 10, leaf_head);
    put_u32(&mut record, 14, leaf_tail);
    put_u16(&mut record, 18, node_size);
    put_u16(&mut record, 20, max_key_len);
    put_u32(&mut record, 22, node_count);
    put_u32(&mut record, 26, 0);
    put_u32(&mut record, 32, 0);
    record[36] = 0;
    record[37] = key_type;
    put_u32(&mut record, 38, attributes);
    record
}

#[allow(clippy::too_many_arguments)]
fn header_node(
    depth: u16,
    root: u32,
    leaf_records: u32,
    leaf_head: u32,
    leaf_tail: u32,
    node_size: usize,
    max_key_len: u16,
    node_count: u32,
    key_type: u8,
    attributes: u32,
) -> Vec<u8> {
    let header = btree_header_record(
        depth,
        root,
        leaf_records,
        leaf_head,
        leaf_tail,
        node_size as u16,
        max_key_len,
        node_count,
        key_type,
        attributes,
    );
    let records = vec![header, vec![0u8; 128], node_map(node_count)];
    make_node(node_size, 1, 0, 0, 0, &records)
}

// ---------------------------------------------------------------- HFS+

struct PlusFile {
    id: u32,
    name: String,
    content: Vec<u8>,
    mode: u16,
    extents: Vec<(u32, u32)>,
    total_blocks: u32,
    compressed: bool,
    symlink: bool,
}

struct PlusFixture {
    bytes: Vec<u8>,
    hello: Vec<u8>,
    unicode: Vec<u8>,
    inner: Vec<u8>,
    fragmented: Vec<u8>,
    names: Vec<String>,
}

fn plus_fork_bytes(size: u64, total_blocks: u32, extents: &[(u32, u32)]) -> Vec<u8> {
    let mut fork = vec![0u8; 80];
    put_u64(&mut fork, 0, size);
    put_u32(&mut fork, 12, total_blocks);
    assert!(extents.len() <= 8);
    for (index, &(start, count)) in extents.iter().enumerate() {
        put_u32(&mut fork, 16 + index * 8, start);
        put_u32(&mut fork, 20 + index * 8, count);
    }
    fork
}

fn plus_extent_record(extents: &[(u32, u32)]) -> Vec<u8> {
    let mut record = vec![0u8; 64];
    assert!(extents.len() <= 8);
    for (index, &(start, count)) in extents.iter().enumerate() {
        put_u32(&mut record, index * 8, start);
        put_u32(&mut record, index * 8 + 4, count);
    }
    record
}

fn plus_cat_key_payload(parent: u32, name: &str) -> Vec<u8> {
    let units = utf16_units(name);
    let mut key = vec![0u8; 6];
    put_u32(&mut key, 0, parent);
    put_u16(&mut key, 4, units.len() as u16);
    for unit in units {
        key.extend_from_slice(&unit.to_be_bytes());
    }
    key
}

fn plus_folder_record(id: u32, mode: u16) -> Vec<u8> {
    let mut record = vec![0u8; 88];
    put_u16(&mut record, 0, 1);
    put_u16(&mut record, 2, 2);
    put_u32(&mut record, 8, id);
    for at in [12, 16, 20, 24, 28] {
        put_u32(&mut record, at, TEST_HFS_SECS);
    }
    put_u16(&mut record, 42, mode);
    record
}

fn plus_file_record(id: u32, mode: u16, owner_flags: u8, file: &PlusFile) -> Vec<u8> {
    let mut record = vec![0u8; 248];
    put_u16(&mut record, 0, 2);
    put_u16(&mut record, 2, 2);
    put_u32(&mut record, 8, id);
    for at in [12, 16, 20, 24, 28] {
        put_u32(&mut record, at, TEST_HFS_SECS);
    }
    record[41] = owner_flags;
    put_u16(&mut record, 42, mode);
    if file.symlink {
        record[48..52].copy_from_slice(b"slnk");
        record[52..56].copy_from_slice(b"rhap");
    }
    let fork = plus_fork_bytes(
        file.content.len() as u64,
        file.total_blocks,
        &file.extents,
    );
    record[88..168].copy_from_slice(&fork);
    record
}

fn plus_thread_record(is_file: bool, parent: u32, name: &str) -> Vec<u8> {
    let units = utf16_units(name);
    let mut record = Vec::with_capacity(10 + units.len() * 2);
    record.extend_from_slice(&(if is_file { 4u16 } else { 3u16 }).to_be_bytes());
    record.extend_from_slice(&0u16.to_be_bytes());
    record.extend_from_slice(&parent.to_be_bytes());
    record.extend_from_slice(&(units.len() as u16).to_be_bytes());
    for unit in units {
        record.extend_from_slice(&unit.to_be_bytes());
    }
    record
}

struct PlusRec {
    parent: u32,
    name: String,
    data: Vec<u8>,
}

fn cmp_plus_records(a: &PlusRec, b: &PlusRec, hfsx: bool) -> Ordering {
    if a.parent != b.parent {
        return a.parent.cmp(&b.parent);
    }
    if hfsx {
        utf16_units(&a.name).cmp(&utf16_units(&b.name))
    } else {
        let a_folded: String = a.name.chars().flat_map(char::to_lowercase).collect();
        let b_folded: String = b.name.chars().flat_map(char::to_lowercase).collect();
        a_folded.cmp(&b_folded)
    }
}

fn plus_catalog_btree(mut records: Vec<PlusRec>, node_size: usize, hfsx: bool) -> Vec<u8> {
    records.sort_by(|a, b| cmp_plus_records(a, b, hfsx));
    let encoded: Vec<(Vec<u8>, Vec<u8>)> = records
        .into_iter()
        .map(|record| (plus_cat_key_payload(record.parent, &record.name), record.data))
        .collect();
    let chunks: Vec<&[(Vec<u8>, Vec<u8>)]> = encoded.chunks(3).collect();
    let leaf_count = chunks.len() as u32;
    let node_count = 2 + leaf_count;
    let mut leaves = Vec::new();
    for (index, chunk) in chunks.iter().enumerate() {
        let mut node_records = Vec::new();
        for (key, data) in chunk.iter() {
            let mut record = Vec::new();
            record.extend_from_slice(&(key.len() as u16).to_be_bytes());
            record.extend_from_slice(key);
            record.extend_from_slice(data);
            node_records.push(record);
        }
        let next = if index + 1 < chunks.len() {
            2 + index as u32 + 1
        } else {
            0
        };
        let prev = if index > 0 { 2 + index as u32 - 1 } else { 0 };
        leaves.push(make_node(
            node_size, 0xFF, 1, next, prev, &node_records,
        ));
    }
    let mut index_records = Vec::new();
    for (index, chunk) in chunks.iter().enumerate() {
        let (key, _) = &chunk[0];
        let mut record = Vec::new();
        record.extend_from_slice(&(key.len() as u16).to_be_bytes());
        record.extend_from_slice(key);
        record.extend_from_slice(&(2 + index as u32).to_be_bytes());
        index_records.push(record);
    }
    let root = make_node(node_size, 0, 2, 0, 0, &index_records);
    let header = header_node(
        2,
        1,
        encoded.len() as u32,
        2,
        1 + leaf_count,
        node_size,
        516,
        node_count,
        if hfsx { 0xBC } else { 0xCF },
        0x6,
    );
    let mut bytes = header;
    bytes.extend_from_slice(&root);
    for leaf in leaves {
        bytes.extend_from_slice(&leaf);
    }
    bytes
}

fn plus_extents_btree(record: Option<(&[u8], &[u8])>) -> Vec<u8> {
    let node_size = 1024usize;
    match record {
        None => header_node(
            0, 0, 0, 0, 0, node_size, 10, 1, 0, 0x2,
        ),
        Some((key, data)) => {
            let header = header_node(
                1, 1, 1, 1, 1, node_size, 10, 2, 0, 0x2,
            );
            let mut record = Vec::new();
            record.extend_from_slice(&(key.len() as u16).to_be_bytes());
            record.extend_from_slice(key);
            record.extend_from_slice(data);
            let leaf = make_node(node_size, 0xFF, 1, 0, 0, &[record]);
            let mut bytes = header;
            bytes.extend_from_slice(&leaf);
            bytes
        }
    }
}

fn plus_image(hfsx: bool) -> PlusFixture {
    let block_size = 512usize;
    let total_blocks = 128usize;
    let hello: Vec<u8> = (0..1300).map(|index| ((index * 7 + 3) % 251) as u8).collect();
    let unicode: Vec<u8> = (0..600).map(|index| ((index * 11 + 5) % 251) as u8).collect();
    let inner: Vec<u8> = (0..700).map(|index| ((index * 13 + 1) % 251) as u8).collect();
    let fragmented: Vec<u8> = (0..9 * 512)
        .map(|index| ((index * 17 + 9) % 251) as u8)
        .collect();
    let symlink_target = b"hello.txt".to_vec();
    let unicode_name = "Ünïcødé Løng Nàme.txt";

    let files = vec![
        PlusFile {
            id: 16,
            name: "empty.txt".to_string(),
            content: Vec::new(),
            mode: 0o100644,
            extents: Vec::new(),
            total_blocks: 0,
            compressed: false,
            symlink: false,
        },
        PlusFile {
            id: 17,
            name: "fragmented.bin".to_string(),
            content: fragmented.clone(),
            mode: 0o100644,
            extents: vec![
                (70, 1),
                (72, 1),
                (74, 1),
                (76, 1),
                (78, 1),
                (80, 1),
                (82, 1),
                (84, 1),
            ],
            total_blocks: 9,
            compressed: false,
            symlink: false,
        },
        PlusFile {
            id: 18,
            name: "hello.txt".to_string(),
            content: hello.clone(),
            mode: 0o100644,
            extents: vec![(48, 3)],
            total_blocks: 3,
            compressed: false,
            symlink: false,
        },
        PlusFile {
            id: 19,
            name: unicode_name.to_string(),
            content: unicode.clone(),
            mode: 0o100600,
            extents: vec![(54, 2)],
            total_blocks: 2,
            compressed: false,
            symlink: false,
        },
        PlusFile {
            id: 21,
            name: "inner.bin".to_string(),
            content: inner.clone(),
            mode: 0o100640,
            extents: vec![(60, 1), (62, 1)],
            total_blocks: 2,
            compressed: false,
            symlink: false,
        },
        PlusFile {
            id: 22,
            name: "symlink".to_string(),
            content: symlink_target.clone(),
            mode: 0o120777,
            extents: vec![(66, 1)],
            total_blocks: 1,
            compressed: false,
            symlink: true,
        },
        PlusFile {
            id: 23,
            name: "compressed.bin".to_string(),
            content: Vec::new(),
            mode: 0o100644,
            extents: Vec::new(),
            total_blocks: 0,
            compressed: true,
            symlink: false,
        },
    ];

    let mut records = Vec::new();
    records.push(PlusRec {
        parent: 1,
        name: "TestVol".to_string(),
        data: plus_folder_record(2, 0o040755),
    });
    records.push(PlusRec {
        parent: 2,
        name: String::new(),
        data: plus_thread_record(false, 1, "TestVol"),
    });
    records.push(PlusRec {
        parent: 2,
        name: "nested".to_string(),
        data: plus_folder_record(20, 0o040755),
    });
    records.push(PlusRec {
        parent: 20,
        name: String::new(),
        data: plus_thread_record(false, 2, "nested"),
    });
    for file in &files {
        let parent = if file.id == 21 { 20 } else { 2 };
        records.push(PlusRec {
            parent,
            name: file.name.clone(),
            data: plus_file_record(
                file.id,
                file.mode,
                if file.compressed { 0x20 } else { 0 },
                file,
            ),
        });
        records.push(PlusRec {
            parent: file.id,
            name: String::new(),
            data: plus_thread_record(true, parent, &file.name),
        });
    }

    let catalog = plus_catalog_btree(records, 2048, hfsx);
    assert_eq!(catalog.len(), 8 * 2048);
    let cat_blocks = (catalog.len() / block_size) as u32;
    assert_eq!(cat_blocks, 32);

    let overflow_key = {
        let mut key = vec![0u8; 10];
        key[0] = 0;
        key[1] = 0;
        put_u32(&mut key, 2, 17);
        put_u32(&mut key, 6, 8);
        key
    };
    let overflow_extents = plus_extent_record(&[(86, 1)]);
    let extents = plus_extents_btree(Some((&overflow_key, &overflow_extents)));
    assert_eq!(extents.len(), 2 * 1024);
    let ext_blocks = (extents.len() / block_size) as u32;
    assert_eq!(ext_blocks, 4);

    let mut image = vec![0u8; block_size * total_blocks];
    let header_at = 1024usize;
    image[header_at..header_at + 2].copy_from_slice(if hfsx { b"HX" } else { b"H+" });
    put_u16(&mut image, header_at + 2, if hfsx { 5 } else { 4 });
    put_u32(&mut image, header_at + 4, 0x100);
    put_u32(&mut image, header_at + 16, TEST_HFS_SECS);
    put_u32(&mut image, header_at + 20, TEST_HFS_SECS);
    put_u32(&mut image, header_at + 32, 7);
    put_u32(&mut image, header_at + 36, 2);
    put_u32(&mut image, header_at + 40, block_size as u32);
    put_u32(&mut image, header_at + 44, total_blocks as u32);
    put_u32(&mut image, header_at + 64, 32);
    let alloc_fork = plus_fork_bytes(512, 1, &[(40, 1)]);
    let ext_fork = plus_fork_bytes(extents.len() as u64, ext_blocks, &[(4, ext_blocks)]);
    let cat_fork = plus_fork_bytes(catalog.len() as u64, cat_blocks, &[(8, cat_blocks)]);
    image[header_at + 112..header_at + 192].copy_from_slice(&alloc_fork);
    image[header_at + 192..header_at + 272].copy_from_slice(&ext_fork);
    image[header_at + 272..header_at + 352].copy_from_slice(&cat_fork);

    image[4 * block_size..4 * block_size + extents.len()].copy_from_slice(&extents);
    image[8 * block_size..8 * block_size + catalog.len()].copy_from_slice(&catalog);
    let alloc_at = 40 * block_size;
    image[alloc_at..alloc_at + 16].fill(0xFF);

    let write_at_block = |image: &mut [u8], block: usize, data: &[u8]| {
        image[block * block_size..block * block_size + data.len()].copy_from_slice(data);
    };
    write_at_block(&mut image, 48, &hello);
    write_at_block(&mut image, 54, &unicode);
    write_at_block(&mut image, 60, &inner[..512]);
    write_at_block(&mut image, 62, &inner[512..]);
    write_at_block(&mut image, 66, &symlink_target);
    for index in 0..9 {
        let block = 70 + index * 2;
        write_at_block(&mut image, block, &fragmented[index * 512..(index + 1) * 512]);
    }

    PlusFixture {
        bytes: image,
        hello,
        unicode,
        inner,
        fragmented,
        names: vec![
            "compressed.bin".to_string(),
            "empty.txt".to_string(),
            "fragmented.bin".to_string(),
            "hello.txt".to_string(),
            "nested".to_string(),
            "nested/inner.bin".to_string(),
            "symlink".to_string(),
            unicode_name.to_string(),
        ],
    }
}

// ---------------------------------------------------------------- classic HFS

struct ClassicRec {
    parent: u32,
    name: Vec<u8>,
    data: Vec<u8>,
}

fn classic_leaf_record(record: &ClassicRec) -> Vec<u8> {
    let mut payload = Vec::new();
    payload.push(0);
    payload.extend_from_slice(&record.parent.to_be_bytes());
    payload.push(record.name.len() as u8);
    payload.extend_from_slice(&record.name);
    let key_len = payload.len();
    assert!(key_len <= 37, "classic catalog key is too long");
    let storage = (key_len | 1) + 1;
    let mut out = Vec::new();
    out.push(key_len as u8);
    out.extend_from_slice(&payload);
    while out.len() < storage {
        out.push(0);
    }
    out.extend_from_slice(&record.data);
    out
}

fn classic_index_record(record: &ClassicRec, child: u32) -> Vec<u8> {
    let mut payload = vec![0u8; 37];
    payload[1..5].copy_from_slice(&record.parent.to_be_bytes());
    payload[5] = record.name.len() as u8;
    payload[6..6 + record.name.len()].copy_from_slice(&record.name);
    let mut out = Vec::with_capacity(42);
    out.push(37);
    out.extend_from_slice(&payload);
    out.extend_from_slice(&child.to_be_bytes());
    out
}

fn fold_classic_byte(byte: u8) -> u8 {
    if byte.is_ascii_uppercase() {
        byte + 32
    } else {
        byte
    }
}

fn cmp_classic_records(a: &ClassicRec, b: &ClassicRec) -> Ordering {
    if a.parent != b.parent {
        return a.parent.cmp(&b.parent);
    }
    for (&left, &right) in a.name.iter().zip(b.name.iter()) {
        let left = fold_classic_byte(left);
        let right = fold_classic_byte(right);
        if left != right {
            return left.cmp(&right);
        }
    }
    a.name.len().cmp(&b.name.len())
}

fn classic_catalog_btree(mut records: Vec<ClassicRec>, node_size: usize) -> Vec<u8> {
    records.sort_by(cmp_classic_records);
    let encoded: Vec<(ClassicRec, Vec<u8>)> = records
        .into_iter()
        .map(|record| {
            let leaf = classic_leaf_record(&record);
            (record, leaf)
        })
        .collect();
    let mut chunks: Vec<Vec<usize>> = Vec::new();
    let mut current = Vec::new();
    let mut used = 0usize;
    for (index, (_, leaf)) in encoded.iter().enumerate() {
        let new_count = current.len() + 1;
        let data_end = 14 + used + leaf.len();
        if !current.is_empty() && data_end + 2 * (new_count + 1) > node_size {
            chunks.push(std::mem::take(&mut current));
            used = 0;
        }
        let new_count = current.len() + 1;
        assert!(
            14 + used + leaf.len() + 2 * (new_count + 1) <= node_size,
            "the fixture's classic record is too big for a node"
        );
        used += leaf.len();
        current.push(index);
    }
    if !current.is_empty() {
        chunks.push(current);
    }
    let leaf_count = chunks.len() as u32;
    let node_count = 2 + leaf_count;
    let mut leaves = Vec::new();
    for (chunk_index, chunk) in chunks.iter().enumerate() {
        let node_records: Vec<Vec<u8>> = chunk
            .iter()
            .map(|&record_index| encoded[record_index].1.clone())
            .collect();
        let next = if chunk_index + 1 < chunks.len() {
            2 + chunk_index as u32 + 1
        } else {
            0
        };
        let prev = if chunk_index > 0 {
            2 + chunk_index as u32 - 1
        } else {
            0
        };
        leaves.push(make_node(
            node_size, 0xFF, 1, next, prev, &node_records,
        ));
    }
    let mut index_records = Vec::new();
    for (chunk_index, chunk) in chunks.iter().enumerate() {
        let first = &encoded[chunk[0]].0;
        index_records.push(classic_index_record(first, 2 + chunk_index as u32));
    }
    let root = make_node(node_size, 0, 2, 0, 0, &index_records);
    let header = header_node(
        2,
        1,
        encoded.len() as u32,
        2,
        1 + leaf_count,
        node_size,
        37,
        node_count,
        0,
        0,
    );
    let mut bytes = header;
    bytes.extend_from_slice(&root);
    for leaf in leaves {
        bytes.extend_from_slice(&leaf);
    }
    bytes
}

fn classic_extents(extents: &[(u16, u16)]) -> Vec<u8> {
    let mut bytes = vec![0u8; 12];
    assert!(extents.len() <= 3);
    for (index, &(start, count)) in extents.iter().enumerate() {
        put_u16(&mut bytes, index * 4, start);
        put_u16(&mut bytes, index * 4 + 2, count);
    }
    bytes
}

fn classic_dir_record(id: u32) -> Vec<u8> {
    let mut record = vec![0u8; 70];
    record[0] = 1;
    put_u16(&mut record, 2, 0x0010);
    put_u32(&mut record, 6, id);
    put_u32(&mut record, 10, TEST_HFS_SECS);
    put_u32(&mut record, 14, TEST_HFS_SECS);
    record
}

fn classic_file_record(
    id: u32,
    logical: u32,
    physical: u32,
    extents: &[(u16, u16)],
) -> Vec<u8> {
    let mut record = vec![0u8; 102];
    record[0] = 2;
    put_u32(&mut record, 20, id);
    put_u32(&mut record, 26, logical);
    put_u32(&mut record, 30, physical);
    put_u32(&mut record, 44, TEST_HFS_SECS);
    put_u32(&mut record, 48, TEST_HFS_SECS);
    record[74..86].copy_from_slice(&classic_extents(extents));
    record
}

fn classic_thread_record(is_file: bool, parent: u32, name: &[u8]) -> Vec<u8> {
    assert!(name.len() <= 31);
    let mut record = vec![0u8; 46];
    record[0] = if is_file { 4 } else { 3 };
    put_u32(&mut record, 10, parent);
    record[14] = name.len() as u8;
    record[15..15 + name.len()].copy_from_slice(name);
    record
}

struct ClassicFixture {
    bytes: Vec<u8>,
    hello: Vec<u8>,
    inside: Vec<u8>,
    cafe: Vec<u8>,
}

fn classic_image(cafe_name: &[u8]) -> ClassicFixture {
    let block_size = 512usize;
    let total_blocks = 192usize;
    let alloc_offset = 16 * 512usize;
    let hello: Vec<u8> = (0..700).map(|index| ((index * 5 + 2) % 251) as u8).collect();
    let inside: Vec<u8> = (0..600).map(|index| ((index * 3 + 7) % 251) as u8).collect();
    let cafe = b"classic cafe content".to_vec();
    let long_name = b"Long File Name Classic 1234567".to_vec();
    assert_eq!(long_name.len(), 30);

    let build_records = |data_base: usize| -> Vec<ClassicRec> {
        let cafe_block = data_base as u16;
        let inside_first = (data_base + 1) as u16;
        let inside_second = (data_base + 3) as u16;
        let hello_block = (data_base + 4) as u16;
        let mut records = vec![
            ClassicRec {
                parent: 1,
                name: b"ClassicVol".to_vec(),
                data: classic_dir_record(2),
            },
            ClassicRec {
                parent: 2,
                name: Vec::new(),
                data: classic_thread_record(false, 1, b"ClassicVol"),
            },
            ClassicRec {
                parent: 2,
                name: cafe_name.to_vec(),
                data: classic_file_record(
                    16,
                    cafe.len() as u32,
                    512,
                    &[(cafe_block, 1)],
                ),
            },
            ClassicRec {
                parent: 2,
                name: b"empty".to_vec(),
                data: classic_file_record(17, 0, 0, &[]),
            },
            ClassicRec {
                parent: 2,
                name: b"hello.txt".to_vec(),
                data: classic_file_record(18, hello.len() as u32, 1024, &[(hello_block, 2)]),
            },
            ClassicRec {
                parent: 2,
                name: long_name.clone(),
                data: classic_file_record(19, 0, 0, &[]),
            },
            ClassicRec {
                parent: 2,
                name: b"sub".to_vec(),
                data: classic_dir_record(20),
            },
            ClassicRec {
                parent: 16,
                name: Vec::new(),
                data: classic_thread_record(true, 2, cafe_name),
            },
            ClassicRec {
                parent: 17,
                name: Vec::new(),
                data: classic_thread_record(true, 2, b"empty"),
            },
            ClassicRec {
                parent: 18,
                name: Vec::new(),
                data: classic_thread_record(true, 2, b"hello.txt"),
            },
            ClassicRec {
                parent: 19,
                name: Vec::new(),
                data: classic_thread_record(true, 2, &long_name),
            },
            ClassicRec {
                parent: 20,
                name: Vec::new(),
                data: classic_thread_record(false, 2, b"sub"),
            },
            ClassicRec {
                parent: 20,
                name: b"inside.txt".to_vec(),
                data: classic_file_record(
                    21,
                    inside.len() as u32,
                    1024,
                    &[(inside_first, 1), (inside_second, 1)],
                ),
            },
            ClassicRec {
                parent: 21,
                name: Vec::new(),
                data: classic_thread_record(true, 20, b"inside.txt"),
            },
        ];
        records.sort_by(cmp_classic_records);
        records
    };

    let placeholder = classic_catalog_btree(build_records(0), 512);
    let node_count = placeholder.len() / 512;
    let data_base = 1 + node_count;
    let catalog = classic_catalog_btree(build_records(data_base), 512);
    assert_eq!(catalog.len(), placeholder.len());
    assert!(data_base + 6 < total_blocks, "classic fixture ran out of blocks");

    let extents_tree = header_node(0, 0, 0, 0, 0, 512, 7, 1, 0, 0);
    assert_eq!(extents_tree.len(), 512);

    let mut image = vec![0u8; alloc_offset + block_size * total_blocks];
    let bitmap_at = 4 * 512usize;
    image[bitmap_at..bitmap_at + total_blocks.div_ceil(8)].fill(0xFF);

    let mdb_at = 1024usize;
    image[mdb_at..mdb_at + 2].copy_from_slice(b"BD");
    put_u32(&mut image, mdb_at + 2, TEST_HFS_SECS);
    put_u32(&mut image, mdb_at + 6, TEST_HFS_SECS);
    put_u16(&mut image, mdb_at + 10, 0x0100);
    put_u16(&mut image, mdb_at + 14, 4);
    put_u16(&mut image, mdb_at + 18, total_blocks as u16);
    put_u32(&mut image, mdb_at + 20, block_size as u32);
    put_u32(&mut image, mdb_at + 24, block_size as u32);
    put_u16(&mut image, mdb_at + 28, 16);
    put_u32(&mut image, mdb_at + 30, 32);
    image[mdb_at + 36] = 10;
    image[mdb_at + 37..mdb_at + 47].copy_from_slice(b"ClassicVol");
    put_u32(&mut image, mdb_at + 130, extents_tree.len() as u32);
    image[mdb_at + 134..mdb_at + 146].copy_from_slice(&classic_extents(&[(0, 1)]));
    put_u32(&mut image, mdb_at + 146, catalog.len() as u32);
    image[mdb_at + 150..mdb_at + 162]
        .copy_from_slice(&classic_extents(&[(1, node_count as u16)]));

    let write_block = |image: &mut [u8], block: usize, data: &[u8]| {
        let at = alloc_offset + block * block_size;
        image[at..at + data.len()].copy_from_slice(data);
    };
    write_block(&mut image, 0, &extents_tree);
    write_block(&mut image, 1, &catalog);
    write_block(&mut image, data_base, &cafe);
    write_block(&mut image, data_base + 1, &inside[..512]);
    write_block(&mut image, data_base + 3, &inside[512..]);
    write_block(&mut image, data_base + 4, &hello);

    ClassicFixture {
        bytes: image,
        hello,
        inside,
        cafe,
    }
}

// ---------------------------------------------------------------- tests

#[test]
fn signature_names_hfs_volumes() {
    let mut head = vec![0u8; 1026];
    crutch_signature(&mut head, b"BD");
    assert_eq!(signature(&head), Some(Format::Hfs));
    crutch_signature(&mut head, b"H+");
    assert_eq!(signature(&head), Some(Format::Hfs));
    crutch_signature(&mut head, b"HX");
    assert_eq!(signature(&head), Some(Format::Hfs));
    crutch_signature(&mut head, b"XX");
    assert_eq!(signature(&head), None);
}

fn crutch_signature(head: &mut [u8], magic: &[u8; 2]) {
    head[1024..1026].copy_from_slice(magic);
}

#[test]
fn hfs_plus_lists_and_extracts() {
    let fixture = plus_image(false);
    let (dir, path) = write("plus.hfs", &fixture.bytes);
    assert_eq!(detect(&path).expect("detected"), Format::Hfs);
    let mut archive = open(&path, OpenOptions::default()).expect("the HFS+ image opens");
    assert_eq!(archive.format(), Format::Hfs);
    assert_eq!(names(archive.as_ref()), fixture.names);

    let hello_index = entry(archive.as_ref(), "hello.txt");
    let hello = &archive.entries()[hello_index];
    assert_eq!(hello.size, fixture.hello.len() as u64);
    assert_eq!(hello.compressed, hello.size);
    assert_eq!(hello.method, Method::Store);
    assert_eq!(hello.modified, Some(TEST_MS));
    assert_eq!(hello.attributes, 0o100644);
    assert!(!hello.is_directory);
    assert_eq!(read_named(archive.as_mut(), "hello.txt"), fixture.hello);
    assert_eq!(
        range_named(archive.as_mut(), "hello.txt", 100, 50),
        fixture.hello[100..150]
    );
    assert_eq!(
        range_named(archive.as_mut(), "hello.txt", 1200, 500),
        fixture.hello[1200..]
    );
    assert!(range_named(archive.as_mut(), "hello.txt", 2000, 20).is_empty());
    assert!(range_named(archive.as_mut(), "hello.txt", 10, 0).is_empty());

    let empty = entry(archive.as_ref(), "empty.txt");
    assert_eq!(archive.entries()[empty].size, 0);
    assert!(read_all(archive.as_mut(), empty).is_empty());

    let unicode_index = entry(archive.as_ref(), "Ünïcødé Løng Nàme.txt");
    assert_eq!(
        read_all(archive.as_mut(), unicode_index),
        fixture.unicode
    );

    let nested = entry(archive.as_ref(), "nested");
    assert!(archive.entries()[nested].is_directory);
    assert_eq!(archive.entries()[nested].attributes, 0o040755);
    assert_eq!(archive.entries()[nested].size, 0);
    assert_eq!(
        read_named(archive.as_mut(), "nested/inner.bin"),
        fixture.inner
    );
    assert_eq!(
        range_named(archive.as_mut(), "nested/inner.bin", 500, 30),
        fixture.inner[500..530]
    );

    let link_index = entry(archive.as_ref(), "symlink");
    assert_eq!(archive.entries()[link_index].attributes, 0o120777);
    assert_eq!(read_all(archive.as_mut(), link_index), b"hello.txt");

    assert_eq!(
        read_named(archive.as_mut(), "fragmented.bin"),
        fixture.fragmented
    );
    assert_eq!(
        range_named(archive.as_mut(), "fragmented.bin", 8 * 512 - 20, 40),
        fixture.fragmented[8 * 512 - 20..8 * 512 + 20]
    );

    let compressed = entry(archive.as_ref(), "compressed.bin");
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(compressed, &mut out),
        Err(Error::Unsupported(_))
    ));
    drop(dir);
}

#[test]
fn hfsx_lists_and_extracts_with_binary_order() {
    let fixture = plus_image(true);
    let (dir, path) = write("hfsx.hfs", &fixture.bytes);
    assert_eq!(detect(&path).expect("detected"), Format::Hfs);
    let mut archive = open(&path, OpenOptions::default()).expect("the HFSX image opens");
    assert_eq!(names(archive.as_ref()), fixture.names);
    assert_eq!(read_named(archive.as_mut(), "hello.txt"), fixture.hello);
    assert_eq!(
        read_named(archive.as_mut(), "nested/inner.bin"),
        fixture.inner
    );
    drop(dir);
}

#[test]
fn hfs_plus_rejects_truncation_and_damage() {
    let fixture = plus_image(false);
    let mut truncated = fixture.bytes.clone();
    truncated.truncate(truncated.len() - 100);
    let (dir, path) = write("truncated.hfs", &truncated);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);

    let mut bad_version = fixture.bytes.clone();
    put_u16(&mut bad_version, 1024 + 2, 99);
    let (dir, path) = write("version.hfs", &bad_version);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);

    let mut bad_catalog_extent = fixture.bytes.clone();
    put_u32(&mut bad_catalog_extent, 1024 + 272 + 16, 0xFFFF);
    let (dir, path) = write("extent.hfs", &bad_catalog_extent);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);

    let mut bad_node = fixture.bytes.clone();
    let leaf_node_at = 8 * 512 + 2 * 2048;
    bad_node[leaf_node_at + 8] = 0x00;
    let (dir, path) = write("node.hfs", &bad_node);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);

    let mut bad_map = fixture.bytes.clone();
    let catalog_header_at = 8 * 512;
    bad_map[catalog_header_at + 248] = 0;
    let (dir, path) = write("map.hfs", &bad_map);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);

    let mut bad_overflow = fixture.bytes.clone();
    let extents_leaf_at = 4 * 512 + 1024;
    put_u32(&mut bad_overflow, extents_leaf_at + 14 + 4, 99);
    let (dir, path) = write("overflow.hfs", &bad_overflow);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);
}

#[test]
fn classic_hfs_lists_extracts_and_ranges() {
    let fixture = classic_image(b"caf\x8E.txt");
    let (dir, path) = write("classic.hfs", &fixture.bytes);
    assert_eq!(detect(&path).expect("detected"), Format::Hfs);
    let mut archive = open(&path, OpenOptions::default()).expect("the HFS image opens");
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "café.txt".to_string(),
            "empty".to_string(),
            "hello.txt".to_string(),
            "Long File Name Classic 1234567".to_string(),
            "sub".to_string(),
            "sub/inside.txt".to_string(),
        ]
    );
    let hello_index = entry(archive.as_ref(), "hello.txt");
    let hello_entry: &Entry = &archive.entries()[hello_index];
    assert_eq!(hello_entry.size, fixture.hello.len() as u64);
    assert_eq!(hello_entry.compressed, hello_entry.size);
    assert_eq!(hello_entry.method, Method::Store);
    assert_eq!(hello_entry.modified, Some(TEST_MS));
    assert!(!hello_entry.is_directory);
    assert_eq!(read_named(archive.as_mut(), "hello.txt"), fixture.hello);
    assert_eq!(
        range_named(archive.as_mut(), "hello.txt", 30, 80),
        fixture.hello[30..110]
    );
    assert_eq!(
        read_named(archive.as_mut(), "café.txt"),
        fixture.cafe
    );
    assert!(read_named(archive.as_mut(), "empty").is_empty());
    assert!(read_named(archive.as_mut(), "Long File Name Classic 1234567").is_empty());
    assert!(archive.entries()[entry(archive.as_ref(), "sub")].is_directory);
    assert_eq!(
        read_named(archive.as_mut(), "sub/inside.txt"),
        fixture.inside
    );
    assert_eq!(
        range_named(archive.as_mut(), "sub/inside.txt", 512 - 10, 30),
        fixture.inside[502..532]
    );
    drop(dir);
}

#[test]
fn classic_hfs_uses_selected_codepage_for_names() {
    let fixture = classic_image(b"caf\xC3\xA9.txt");
    let (dir, path) = write("codepage.hfs", &fixture.bytes);
    let options = OpenOptions {
        codepage: Some(encoding_rs::UTF_8),
        ..OpenOptions::default()
    };
    let archive = open(&path, options).expect("the HFS image opens");
    assert!(names(archive.as_ref()).iter().any(|name| name == "café.txt"));
    drop(dir);
}

#[test]
fn classic_hfs_rejects_truncation_and_damage() {
    let fixture = classic_image(b"caf\x8E.txt");
    let mut truncated = fixture.bytes.clone();
    truncated.truncate(truncated.len() - 200);
    let (dir, path) = write("truncated.hfs", &truncated);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);

    let mut bad_block_size = fixture.bytes.clone();
    put_u32(&mut bad_block_size, 1024 + 20, 0);
    let (dir, path) = write("block.hfs", &bad_block_size);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);

    let mut bad_catalog_extent = fixture.bytes.clone();
    put_u16(&mut bad_catalog_extent, 1024 + 150, 0xFFFF);
    let (dir, path) = write("cextent.hfs", &bad_catalog_extent);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);

    let mut bad_map = fixture.bytes.clone();
    let catalog_at = 16 * 512 + 512;
    bad_map[catalog_at + 248] = 0;
    let (dir, path) = write("cmap.hfs", &bad_map);
    assert!(matches!(open(&path, OpenOptions::default()), Err(Error::Damaged(_))));
    drop(dir);
}

// ---------------------------------------------------------------- forks, attributes and decmpfs fixtures

fn put_u32_le(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

fn zlib_compress(bytes: &[u8]) -> Vec<u8> {
    let mut encoder =
        flate2::write::ZlibEncoder::new(Vec::new(), flate2::Compression::default());
    encoder.write_all(bytes).expect("zlib input");
    encoder.finish().expect("zlib stream")
}

fn decmpfs_value(compression_type: u32, size: u64, payload: &[u8]) -> Vec<u8> {
    let mut value = Vec::with_capacity(16 + payload.len());
    value.extend_from_slice(b"fpmc");
    value.extend_from_slice(&compression_type.to_le_bytes());
    value.extend_from_slice(&size.to_le_bytes());
    value.extend_from_slice(payload);
    value
}

fn decmpfs_zlib_resource(content: &[u8]) -> Vec<u8> {
    let chunks: Vec<Vec<u8>> = content.chunks(65536).map(zlib_compress).collect();
    let table_size = 4 + chunks.len() * 8;
    let blocks_len: usize = chunks.iter().map(Vec::len).sum();
    let data_size2 = table_size + blocks_len;
    let data_size = 4 + data_size2;
    let data_offset = 0x100usize;
    let map_offset = data_offset + data_size;
    let mut fork = vec![0u8; map_offset];
    put_u32(&mut fork, 0, data_offset as u32);
    put_u32(&mut fork, 4, map_offset as u32);
    put_u32(&mut fork, 8, data_size as u32);
    put_u32(&mut fork, 12, 0);
    put_u32(&mut fork, data_offset, data_size2 as u32);
    put_u32_le(&mut fork, data_offset + 4, chunks.len() as u32);
    let mut cursor = table_size;
    for (index, chunk) in chunks.iter().enumerate() {
        let entry_at = data_offset + 8 + index * 8;
        put_u32_le(&mut fork, entry_at, cursor as u32);
        put_u32_le(&mut fork, entry_at + 4, chunk.len() as u32);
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

fn lzvn_literal_stream(content: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    let mut at = 0usize;
    while at < content.len() {
        let remaining = content.len() - at;
        let take = remaining.min(271);
        if take <= 15 {
            out.push(0xE0 | take as u8);
        } else {
            out.push(0xE0);
            out.push((take - 16) as u8);
        }
        out.extend_from_slice(&content[at..at + take]);
        at += take;
    }
    out.extend_from_slice(&[0x06, 0, 0, 0, 0, 0, 0, 0]);
    out
}

fn lzvn_match_stream() -> Vec<u8> {
    // "abc" followed by a three-byte match at distance 3 and a six-byte repeat.
    vec![
        0xE3, b'a', b'b', b'c', 0x00, 0x03, 0xF6, 0x06, 0, 0, 0, 0, 0, 0, 0,
    ]
}

fn absolute_resource(chunks: &[Vec<u8>]) -> Vec<u8> {
    let table_len = 4 * (chunks.len() + 1);
    let total: usize = table_len + chunks.iter().map(Vec::len).sum::<usize>();
    let mut out = vec![0u8; total];
    let mut offset = table_len;
    for (index, chunk) in chunks.iter().enumerate() {
        put_u32_le(&mut out, index * 4, offset as u32);
        out[offset..offset + chunk.len()].copy_from_slice(chunk);
        offset += chunk.len();
    }
    put_u32_le(&mut out, chunks.len() * 4, offset as u32);
    out
}

fn lzfse_stream_uncompressed(content: &[u8]) -> Vec<u8> {
    let mut out = Vec::with_capacity(12 + content.len());
    out.extend_from_slice(b"bvx-");
    out.extend_from_slice(&(content.len() as u32).to_le_bytes());
    out.extend_from_slice(content);
    out.extend_from_slice(b"bvx$");
    out
}

fn lzfse_stream_with_lzvn(content: &[u8]) -> Vec<u8> {
    let payload = lzvn_literal_stream(content);
    let mut out = Vec::with_capacity(16 + payload.len());
    out.extend_from_slice(b"bvxn");
    out.extend_from_slice(&(content.len() as u32).to_le_bytes());
    out.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    out.extend_from_slice(&payload);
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

fn lzfse_freq_bytes(
    l_freq: &[u16; 20],
    m_freq: &[u16; 20],
    d_freq: &[u16; 64],
    literal_freq: &[u16; 256],
) -> Vec<u8> {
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
    bytes
}

/// A single FSE-coded LZFSE block producing eight `A` bytes: four literals and a four-byte match
/// at distance two.
fn lzfse_compressed_stream(v1: bool) -> Vec<u8> {
    let mut l_freq = [0u16; 20];
    l_freq[4] = 64;
    let mut m_freq = [0u16; 20];
    m_freq[4] = 64;
    let mut d_freq = [0u16; 64];
    d_freq[2] = 256;
    let mut literal_freq = [0u16; 256];
    literal_freq[b'A' as usize] = 1024;
    let literal_payload = vec![0u8; 7];
    let lmd_payload = vec![0u8; 7];
    if v1 {
        let mut header = vec![0u8; 772];
        header[0..4].copy_from_slice(b"bvx1");
        put_u32_le(&mut header, 4, 8);
        put_u32_le(&mut header, 8, 14);
        put_u32_le(&mut header, 12, 4);
        put_u32_le(&mut header, 16, 1);
        put_u32_le(&mut header, 20, 7);
        put_u32_le(&mut header, 24, 7);
        put_u32_le(&mut header, 28, 0);
        for index in 0..4 {
            put_u16_le(&mut header, 32 + index * 2, 0);
        }
        put_u32_le(&mut header, 40, 0);
        for index in 0..20 {
            put_u16_le(&mut header, 50 + index * 2, l_freq[index]);
            put_u16_le(&mut header, 90 + index * 2, m_freq[index]);
        }
        for index in 0..64 {
            put_u16_le(&mut header, 130 + index * 2, d_freq[index]);
        }
        for index in 0..256 {
            put_u16_le(&mut header, 258 + index * 2, literal_freq[index]);
        }
        let mut out = header;
        out.extend_from_slice(&literal_payload);
        out.extend_from_slice(&lmd_payload);
        out.extend_from_slice(b"bvx$");
        out
    } else {
        let freq = lzfse_freq_bytes(&l_freq, &m_freq, &d_freq, &literal_freq);
        let header_size = 32 + freq.len();
        let mut v0 = 0u64;
        v0 |= 4u64; // n_literals
        v0 |= 7u64 << 20; // literal payload bytes
        v0 |= 1u64 << 40; // n_matches
        v0 |= 7u64 << 60; // literal_bits = 7 + 0
        let mut v1v = 0u64;
        v1v |= 7u64 << 40; // lmd payload bytes
        v1v |= 7u64 << 60; // lmd_bits = 7 + 0
        let v2 = header_size as u64;
        let mut out = Vec::new();
        out.extend_from_slice(b"bvx2");
        out.extend_from_slice(&8u32.to_le_bytes());
        out.extend_from_slice(&v0.to_le_bytes());
        out.extend_from_slice(&v1v.to_le_bytes());
        out.extend_from_slice(&v2.to_le_bytes());
        out.extend_from_slice(&freq);
        out.extend_from_slice(&literal_payload);
        out.extend_from_slice(&lmd_payload);
        out.extend_from_slice(b"bvx$");
        out
    }
}

fn put_u16_le(bytes: &mut [u8], at: usize, value: u16) {
    bytes[at..at + 2].copy_from_slice(&value.to_le_bytes());
}

fn attr_inline_record(value: &[u8]) -> Vec<u8> {
    let mut data = vec![0u8; 16];
    put_u32(&mut data, 0, 0x10);
    put_u32(&mut data, 12, value.len() as u32);
    data.extend_from_slice(value);
    data
}

struct PlusAttrRec {
    file_id: u32,
    start_block: u32,
    name: String,
    data: Vec<u8>,
}

fn plus_attr_btree(mut records: Vec<PlusAttrRec>) -> Vec<u8> {
    records.sort_by(|a, b| {
        a.file_id
            .cmp(&b.file_id)
            .then_with(|| utf16_units(&a.name).cmp(&utf16_units(&b.name)))
            .then_with(|| a.start_block.cmp(&b.start_block))
    });
    let node_size = 4096usize;
    let encoded: Vec<Vec<u8>> = records
        .iter()
        .map(|record| {
            let units = utf16_units(&record.name);
            let mut key = vec![0u8; 2];
            key.extend_from_slice(&record.file_id.to_be_bytes());
            key.extend_from_slice(&record.start_block.to_be_bytes());
            key.extend_from_slice(&(units.len() as u16).to_be_bytes());
            for unit in units {
                key.extend_from_slice(&unit.to_be_bytes());
            }
            let mut out = Vec::new();
            out.extend_from_slice(&(key.len() as u16).to_be_bytes());
            out.extend_from_slice(&key);
            out.extend_from_slice(&record.data);
            out
        })
        .collect();
    let leaf = make_node(node_size, 0xFF, 1, 0, 0, &encoded);
    let header = header_node(
        1,
        1,
        records.len() as u32,
        1,
        1,
        node_size,
        266,
        2,
        0,
        0x6,
    );
    let mut bytes = header;
    bytes.extend_from_slice(&leaf);
    bytes
}

#[derive(Clone, Default)]
struct ForkLayout {
    logical_size: u64,
    total_blocks: u32,
    extents: Vec<(u32, u32)>,
}

fn alloc_fork_layout(cursor: &mut u32, content: &[u8]) -> ForkLayout {
    let blocks = content.len().div_ceil(512) as u32;
    if blocks == 0 {
        return ForkLayout::default();
    }
    let start = *cursor;
    *cursor += blocks;
    ForkLayout {
        logical_size: content.len() as u64,
        total_blocks: blocks,
        extents: vec![(start, blocks)],
    }
}

#[derive(Clone, Default)]
struct FeatureLayout {
    data_rsrc_data: ForkLayout,
    data_rsrc_rsrc: ForkLayout,
    nested_data: ForkLayout,
    nested_rsrc: ForkLayout,
    fork_zlib_rsrc: ForkLayout,
    linked_data: ForkLayout,
    linked_rsrc: ForkLayout,
    xattr_data: ForkLayout,
    lzvn_fork_rsrc: ForkLayout,
    lzfse_fork_rsrc: ForkLayout,
    raw_fork_rsrc: ForkLayout,
}

fn plus_feature_file_record(
    id: u32,
    mode: u16,
    owner_flags: u8,
    link: Option<([u8; 4], [u8; 4], u32)>,
    data: &ForkLayout,
    resource: &ForkLayout,
) -> Vec<u8> {
    let mut record = vec![0u8; 248];
    put_u16(&mut record, 0, 2);
    put_u16(&mut record, 2, 2);
    put_u32(&mut record, 8, id);
    for at in [12, 16, 20, 24, 28] {
        put_u32(&mut record, at, TEST_HFS_SECS);
    }
    record[41] = owner_flags;
    put_u16(&mut record, 42, mode);
    if let Some((file_type, creator, reference)) = link {
        record[48..52].copy_from_slice(&file_type);
        record[52..56].copy_from_slice(&creator);
        put_u32(&mut record, 44, reference);
    }
    let data_fork = plus_fork_bytes(data.logical_size, data.total_blocks, &data.extents);
    record[88..168].copy_from_slice(&data_fork);
    let resource_fork =
        plus_fork_bytes(resource.logical_size, resource.total_blocks, &resource.extents);
    record[168..248].copy_from_slice(&resource_fork);
    record
}

struct FeatureFixture {
    bytes: Vec<u8>,
    data_rsrc_data: Vec<u8>,
    data_rsrc_resource: Vec<u8>,
    nested_data: Vec<u8>,
    nested_resource: Vec<u8>,
    inline_zlib: Vec<u8>,
    inline_zlib_attr: Vec<u8>,
    inline_raw: Vec<u8>,
    fork_zlib: Vec<u8>,
    fork_zlib_resource: Vec<u8>,
    linked_data: Vec<u8>,
    linked_resource: Vec<u8>,
    xattr_data: Vec<u8>,
    lzvn_inline: Vec<u8>,
    lzvn_raw: Vec<u8>,
    lzvn_fork: Vec<u8>,
    lzvn_fork_resource: Vec<u8>,
    lzfse_v1: Vec<u8>,
    lzfse_v2: Vec<u8>,
    lzfse_raw: Vec<u8>,
    lzfse_fork: Vec<u8>,
    lzfse_fork_resource: Vec<u8>,
    raw_inline: Vec<u8>,
    raw_fork: Vec<u8>,
    raw_fork_resource: Vec<u8>,
}

fn plus_features_image() -> FeatureFixture {
    let block_size = 512usize;
    let total_blocks = 2048usize;

    let data_rsrc_data: Vec<u8> = (0..700).map(|at| ((at * 7 + 1) % 251) as u8).collect();
    let data_rsrc_resource: Vec<u8> = (0..850).map(|at| ((at * 13 + 5) % 251) as u8).collect();
    let nested_data: Vec<u8> = (0..600).map(|at| ((at * 11 + 9) % 251) as u8).collect();
    let nested_resource: Vec<u8> = (0..120).map(|at| ((at * 5 + 3) % 251) as u8).collect();
    let inline_zlib: Vec<u8> = (0..5000).map(|at| ((at * 3 + 2) % 251) as u8).collect();
    let inline_zlib_payload = zlib_compress(&inline_zlib);
    let inline_raw = b"inline raw decmpfs data".to_vec();
    let mut inline_raw_payload = vec![0xFF];
    inline_raw_payload.extend_from_slice(&inline_raw);
    let fork_zlib: Vec<u8> = (0..70_000)
        .map(|at| b'a' + (at % 16) as u8)
        .collect();
    let fork_zlib_resource = decmpfs_zlib_resource(&fork_zlib);
    let linked_data: Vec<u8> = (0..600).map(|at| ((at * 17 + 7) % 251) as u8).collect();
    let linked_resource: Vec<u8> = (0..200).map(|at| ((at * 19 + 3) % 251) as u8).collect();
    let xattr_data = b"xattr data content".to_vec();
    let lzvn_inline = b"abcabcabcabc".to_vec();
    let lzvn_inline_payload = lzvn_match_stream();
    let lzvn_raw = b"lzvn stored raw inline payload".to_vec();
    let mut lzvn_raw_payload = vec![0x06];
    lzvn_raw_payload.extend_from_slice(&lzvn_raw);
    let lzvn_fork = lzvn_inline.clone();
    let lzvn_fork_resource = absolute_resource(&[lzvn_inline_payload.clone()]);
    let lzfse_v1 = vec![b'A'; 8];
    let lzfse_v1_payload = lzfse_compressed_stream(true);
    let lzfse_v2 = vec![b'A'; 8];
    let lzfse_v2_payload = lzfse_compressed_stream(false);
    let lzfse_raw = b"lzfse stored raw inline payload".to_vec();
    let mut lzfse_raw_payload = vec![0xFF];
    lzfse_raw_payload.extend_from_slice(&lzfse_raw);
    let lzfse_fork: Vec<u8> = (0..70_000)
        .map(|at| ((at * 23 + 11) % 251) as u8)
        .collect();
    let lzfse_fork_resource = absolute_resource(
        &lzfse_fork
            .chunks(65_536)
            .enumerate()
            .map(|(index, chunk)| {
                if index == 0 {
                    lzfse_stream_with_lzvn(chunk)
                } else {
                    lzfse_stream_uncompressed(chunk)
                }
            })
            .collect::<Vec<_>>(),
    );
    let raw_inline = b"raw inline type9 payload".to_vec();
    let mut raw_inline_payload = vec![0xCC];
    raw_inline_payload.extend_from_slice(&raw_inline);
    let raw_fork: Vec<u8> = (0..70_000)
        .map(|at| ((at * 29 + 13) % 251) as u8)
        .collect();
    let raw_fork_resource = absolute_resource(
        &raw_fork
            .chunks(65_536)
            .map(|chunk| {
                let mut block = vec![0xCC];
                block.extend_from_slice(chunk);
                block
            })
            .collect::<Vec<_>>(),
    );

    let build_records = |layout: &FeatureLayout| -> Vec<PlusRec> {
        vec![
            PlusRec {
                parent: 1,
                name: "TestVol".to_string(),
                data: plus_folder_record(2, 0o040755),
            },
            PlusRec {
                parent: 2,
                name: "nested".to_string(),
                data: plus_folder_record(20, 0o040755),
            },
            PlusRec {
                parent: 2,
                name: "\0\0\0\0HFS+ Private Data".to_string(),
                data: plus_folder_record(30, 0o040755),
            },
            PlusRec {
                parent: 20,
                name: "withrsrc.bin".to_string(),
                data: plus_feature_file_record(
                    21,
                    0o100644,
                    0,
                    None,
                    &layout.nested_data,
                    &layout.nested_rsrc,
                ),
            },
            PlusRec {
                parent: 2,
                name: "data_rsrc.bin".to_string(),
                data: plus_feature_file_record(
                    16,
                    0o100644,
                    0,
                    None,
                    &layout.data_rsrc_data,
                    &layout.data_rsrc_rsrc,
                ),
            },
            PlusRec {
                parent: 2,
                name: "fork_zlib.bin".to_string(),
                data: plus_feature_file_record(
                    19,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &layout.fork_zlib_rsrc,
                ),
            },
            PlusRec {
                parent: 2,
                name: "inline_raw.txt".to_string(),
                data: plus_feature_file_record(
                    18,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "inline_zlib.txt".to_string(),
                data: plus_feature_file_record(
                    17,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "linked.bin".to_string(),
                data: plus_feature_file_record(
                    23,
                    0o100644,
                    0,
                    Some((*b"hlnk", *b"hfs+", 123)),
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 30,
                name: "iNode123".to_string(),
                data: plus_feature_file_record(
                    31,
                    0o100640,
                    0,
                    None,
                    &layout.linked_data,
                    &layout.linked_rsrc,
                ),
            },
            PlusRec {
                parent: 2,
                name: "unsupported.bin".to_string(),
                data: plus_feature_file_record(
                    22,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "xattr.bin".to_string(),
                data: plus_feature_file_record(
                    24,
                    0o100644,
                    0,
                    None,
                    &layout.xattr_data,
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "lzvn_inline.bin".to_string(),
                data: plus_feature_file_record(
                    40,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "lzvn_raw.bin".to_string(),
                data: plus_feature_file_record(
                    41,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "lzvn_fork.bin".to_string(),
                data: plus_feature_file_record(
                    42,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &layout.lzvn_fork_rsrc,
                ),
            },
            PlusRec {
                parent: 2,
                name: "lzfse_v1.bin".to_string(),
                data: plus_feature_file_record(
                    43,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "lzfse_v2.bin".to_string(),
                data: plus_feature_file_record(
                    44,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "lzfse_raw.bin".to_string(),
                data: plus_feature_file_record(
                    45,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "lzfse_fork.bin".to_string(),
                data: plus_feature_file_record(
                    46,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &layout.lzfse_fork_rsrc,
                ),
            },
            PlusRec {
                parent: 2,
                name: "raw_inline.bin".to_string(),
                data: plus_feature_file_record(
                    47,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &ForkLayout::default(),
                ),
            },
            PlusRec {
                parent: 2,
                name: "raw_fork.bin".to_string(),
                data: plus_feature_file_record(
                    48,
                    0o100644,
                    0x20,
                    None,
                    &ForkLayout::default(),
                    &layout.raw_fork_rsrc,
                ),
            },
        ]
    };

    let placeholder_catalog =
        plus_catalog_btree(build_records(&FeatureLayout::default()), 2048, false);
    let cat_blocks = (placeholder_catalog.len() / block_size) as u32;
    let catalog_start = 16u32;
    let attr_start = catalog_start + cat_blocks;

    let attr_records = vec![
        PlusAttrRec {
            file_id: 17,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(3, inline_zlib.len() as u64, &inline_zlib_payload)),
        },
        PlusAttrRec {
            file_id: 18,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(3, inline_raw.len() as u64, &inline_raw_payload)),
        },
        PlusAttrRec {
            file_id: 19,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(4, fork_zlib.len() as u64, &[])),
        },
        PlusAttrRec {
            file_id: 20,
            start_block: 0,
            name: "user.folder".to_string(),
            data: attr_inline_record(b"folder-attr"),
        },
        PlusAttrRec {
            file_id: 22,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(8, 123, &[])),
        },
        PlusAttrRec {
            file_id: 24,
            start_block: 0,
            name: "user.test".to_string(),
            data: attr_inline_record(b"value-1"),
        },
        PlusAttrRec {
            file_id: 40,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(
                7,
                lzvn_inline.len() as u64,
                &lzvn_inline_payload,
            )),
        },
        PlusAttrRec {
            file_id: 41,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(
                7,
                lzvn_raw.len() as u64,
                &lzvn_raw_payload,
            )),
        },
        PlusAttrRec {
            file_id: 42,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(8, lzvn_fork.len() as u64, &[])),
        },
        PlusAttrRec {
            file_id: 43,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(
                11,
                lzfse_v1.len() as u64,
                &lzfse_v1_payload,
            )),
        },
        PlusAttrRec {
            file_id: 44,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(
                11,
                lzfse_v2.len() as u64,
                &lzfse_v2_payload,
            )),
        },
        PlusAttrRec {
            file_id: 45,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(
                11,
                lzfse_raw.len() as u64,
                &lzfse_raw_payload,
            )),
        },
        PlusAttrRec {
            file_id: 46,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(12, lzfse_fork.len() as u64, &[])),
        },
        PlusAttrRec {
            file_id: 47,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(
                9,
                raw_inline.len() as u64,
                &raw_inline_payload,
            )),
        },
        PlusAttrRec {
            file_id: 48,
            start_block: 0,
            name: "com.apple.decmpfs".to_string(),
            data: attr_inline_record(&decmpfs_value(10, raw_fork.len() as u64, &[])),
        },
    ];
    let attrs = plus_attr_btree(attr_records);
    let attr_blocks = (attrs.len() / block_size) as u32;

    let data_start = attr_start + attr_blocks;
    let mut cursor = data_start;
    let layout = FeatureLayout {
        data_rsrc_data: alloc_fork_layout(&mut cursor, &data_rsrc_data),
        data_rsrc_rsrc: alloc_fork_layout(&mut cursor, &data_rsrc_resource),
        nested_data: alloc_fork_layout(&mut cursor, &nested_data),
        nested_rsrc: alloc_fork_layout(&mut cursor, &nested_resource),
        fork_zlib_rsrc: alloc_fork_layout(&mut cursor, &fork_zlib_resource),
        linked_data: alloc_fork_layout(&mut cursor, &linked_data),
        linked_rsrc: alloc_fork_layout(&mut cursor, &linked_resource),
        xattr_data: alloc_fork_layout(&mut cursor, &xattr_data),
        lzvn_fork_rsrc: alloc_fork_layout(&mut cursor, &lzvn_fork_resource),
        lzfse_fork_rsrc: alloc_fork_layout(&mut cursor, &lzfse_fork_resource),
        raw_fork_rsrc: alloc_fork_layout(&mut cursor, &raw_fork_resource),
    };
    assert!(
        (cursor as usize) < total_blocks,
        "feature fixture ran out of blocks"
    );

    let catalog = plus_catalog_btree(build_records(&layout), 2048, false);
    assert_eq!(catalog.len(), placeholder_catalog.len());
    assert_eq!((catalog.len() / block_size) as u32, cat_blocks);
    let extents = plus_extents_btree(None);
    assert_eq!(extents.len(), 2 * block_size);

    let mut image = vec![0u8; block_size * total_blocks];
    let header_at = 1024usize;
    image[header_at..header_at + 2].copy_from_slice(b"H+");
    put_u16(&mut image, header_at + 2, 4);
    put_u32(&mut image, header_at + 4, 0x100);
    put_u32(&mut image, header_at + 16, TEST_HFS_SECS);
    put_u32(&mut image, header_at + 20, TEST_HFS_SECS);
    put_u32(&mut image, header_at + 32, 9);
    put_u32(&mut image, header_at + 36, 3);
    put_u32(&mut image, header_at + 40, block_size as u32);
    put_u32(&mut image, header_at + 44, total_blocks as u32);
    put_u32(&mut image, header_at + 64, 32);
    let alloc_fork = plus_fork_bytes(512, 1, &[(8, 1)]);
    let ext_fork = plus_fork_bytes(extents.len() as u64, 2, &[(4, 2)]);
    let cat_fork =
        plus_fork_bytes(catalog.len() as u64, cat_blocks, &[(catalog_start, cat_blocks)]);
    let attr_fork =
        plus_fork_bytes(attrs.len() as u64, attr_blocks, &[(attr_start, attr_blocks)]);
    image[header_at + 112..header_at + 192].copy_from_slice(&alloc_fork);
    image[header_at + 192..header_at + 272].copy_from_slice(&ext_fork);
    image[header_at + 272..header_at + 352].copy_from_slice(&cat_fork);
    image[header_at + 352..header_at + 432].copy_from_slice(&attr_fork);

    image[4 * block_size..4 * block_size + extents.len()].copy_from_slice(&extents);
    image[catalog_start as usize * block_size
        ..catalog_start as usize * block_size + catalog.len()]
        .copy_from_slice(&catalog);
    image[attr_start as usize * block_size
        ..attr_start as usize * block_size + attrs.len()]
        .copy_from_slice(&attrs);
    let alloc_at = 8 * block_size;
    image[alloc_at..alloc_at + total_blocks.div_ceil(8)].fill(0xFF);

    let write_fork = |image: &mut [u8], layout: &ForkLayout, data: &[u8]| {
        if data.is_empty() {
            assert_eq!(layout.total_blocks, 0);
            return;
        }
        let (start, count) = layout.extents[0];
        assert_eq!(count, layout.total_blocks);
        let at = start as usize * block_size;
        image[at..at + data.len()].copy_from_slice(data);
    };
    write_fork(&mut image, &layout.data_rsrc_data, &data_rsrc_data);
    write_fork(&mut image, &layout.data_rsrc_rsrc, &data_rsrc_resource);
    write_fork(&mut image, &layout.nested_data, &nested_data);
    write_fork(&mut image, &layout.nested_rsrc, &nested_resource);
    write_fork(&mut image, &layout.fork_zlib_rsrc, &fork_zlib_resource);
    write_fork(&mut image, &layout.linked_data, &linked_data);
    write_fork(&mut image, &layout.linked_rsrc, &linked_resource);
    write_fork(&mut image, &layout.xattr_data, &xattr_data);
    write_fork(&mut image, &layout.lzvn_fork_rsrc, &lzvn_fork_resource);
    write_fork(&mut image, &layout.lzfse_fork_rsrc, &lzfse_fork_resource);
    write_fork(&mut image, &layout.raw_fork_rsrc, &raw_fork_resource);

    let inline_zlib_attr =
        decmpfs_value(3, inline_zlib.len() as u64, &inline_zlib_payload);
    FeatureFixture {
        bytes: image,
        data_rsrc_data,
        data_rsrc_resource,
        nested_data,
        nested_resource,
        inline_zlib,
        inline_zlib_attr,
        inline_raw,
        fork_zlib,
        fork_zlib_resource,
        linked_data,
        linked_resource,
        xattr_data,
        lzvn_inline,
        lzvn_raw,
        lzvn_fork,
        lzvn_fork_resource,
        lzfse_v1,
        lzfse_v2,
        lzfse_raw,
        lzfse_fork,
        lzfse_fork_resource,
        raw_inline,
        raw_fork,
        raw_fork_resource,
    }
}

#[test]
fn hfs_plus_exposes_forks_decmpfs_xattrs_and_hardlinks() {
    let fixture = plus_features_image();
    let (dir, path) = write("features.hfs", &fixture.bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("the HFS+ image opens");
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "␀␀␀␀HFS+ Private Data".to_string(),
            "␀␀␀␀HFS+ Private Data/iNode123".to_string(),
            "␀␀␀␀HFS+ Private Data/iNode123:rsrc".to_string(),
            "data_rsrc.bin".to_string(),
            "data_rsrc.bin:rsrc".to_string(),
            "fork_zlib.bin".to_string(),
            "fork_zlib.bin:rsrc".to_string(),
            "fork_zlib.bin:xattr:com.apple.decmpfs".to_string(),
            "inline_raw.txt".to_string(),
            "inline_raw.txt:xattr:com.apple.decmpfs".to_string(),
            "inline_zlib.txt".to_string(),
            "inline_zlib.txt:xattr:com.apple.decmpfs".to_string(),
            "linked.bin".to_string(),
            "linked.bin:rsrc".to_string(),
            "lzfse_fork.bin".to_string(),
            "lzfse_fork.bin:rsrc".to_string(),
            "lzfse_fork.bin:xattr:com.apple.decmpfs".to_string(),
            "lzfse_raw.bin".to_string(),
            "lzfse_raw.bin:xattr:com.apple.decmpfs".to_string(),
            "lzfse_v1.bin".to_string(),
            "lzfse_v1.bin:xattr:com.apple.decmpfs".to_string(),
            "lzfse_v2.bin".to_string(),
            "lzfse_v2.bin:xattr:com.apple.decmpfs".to_string(),
            "lzvn_fork.bin".to_string(),
            "lzvn_fork.bin:rsrc".to_string(),
            "lzvn_fork.bin:xattr:com.apple.decmpfs".to_string(),
            "lzvn_inline.bin".to_string(),
            "lzvn_inline.bin:xattr:com.apple.decmpfs".to_string(),
            "lzvn_raw.bin".to_string(),
            "lzvn_raw.bin:xattr:com.apple.decmpfs".to_string(),
            "nested".to_string(),
            "nested:xattr:user.folder".to_string(),
            "nested/withrsrc.bin".to_string(),
            "nested/withrsrc.bin:rsrc".to_string(),
            "raw_fork.bin".to_string(),
            "raw_fork.bin:rsrc".to_string(),
            "raw_fork.bin:xattr:com.apple.decmpfs".to_string(),
            "raw_inline.bin".to_string(),
            "raw_inline.bin:xattr:com.apple.decmpfs".to_string(),
            "unsupported.bin".to_string(),
            "unsupported.bin:xattr:com.apple.decmpfs".to_string(),
            "xattr.bin".to_string(),
            "xattr.bin:xattr:user.test".to_string(),
        ]
    );

    assert_eq!(
        read_named(archive.as_mut(), "data_rsrc.bin"),
        fixture.data_rsrc_data
    );
    assert_eq!(
        range_named(archive.as_mut(), "data_rsrc.bin", 500, 80),
        fixture.data_rsrc_data[500..580]
    );
    assert_eq!(
        read_named(archive.as_mut(), "data_rsrc.bin:rsrc"),
        fixture.data_rsrc_resource
    );
    assert_eq!(
        range_named(archive.as_mut(), "data_rsrc.bin:rsrc", 500, 100),
        fixture.data_rsrc_resource[500..600]
    );
    let rsrc_entry = entry(archive.as_ref(), "data_rsrc.bin:rsrc");
    assert_eq!(
        archive.entries()[rsrc_entry].size,
        fixture.data_rsrc_resource.len() as u64
    );
    assert!(!archive.entries()[rsrc_entry].is_directory);

    assert_eq!(
        read_named(archive.as_mut(), "nested/withrsrc.bin"),
        fixture.nested_data
    );
    assert_eq!(
        read_named(archive.as_mut(), "nested/withrsrc.bin:rsrc"),
        fixture.nested_resource
    );
    assert_eq!(
        read_named(archive.as_mut(), "nested:xattr:user.folder"),
        b"folder-attr"
    );
    assert!(archive.entries()[entry(archive.as_ref(), "nested")].is_directory);

    let inline_zlib = entry(archive.as_ref(), "inline_zlib.txt");
    assert_eq!(archive.entries()[inline_zlib].size, 5000);
    assert_eq!(read_all(archive.as_mut(), inline_zlib), fixture.inline_zlib);
    assert_eq!(
        read_range(archive.as_mut(), inline_zlib, 250, 40),
        fixture.inline_zlib[250..290]
    );
    assert_eq!(
        read_named(archive.as_mut(), "inline_zlib.txt:xattr:com.apple.decmpfs"),
        fixture.inline_zlib_attr
    );

    let inline_raw = entry(archive.as_ref(), "inline_raw.txt");
    assert_eq!(read_all(archive.as_mut(), inline_raw), fixture.inline_raw);
    assert_eq!(
        read_range(archive.as_mut(), inline_raw, 7, 9),
        fixture.inline_raw[7..16]
    );

    let fork_zlib = entry(archive.as_ref(), "fork_zlib.bin");
    assert_eq!(
        archive.entries()[fork_zlib].size,
        fixture.fork_zlib.len() as u64
    );
    assert_eq!(read_all(archive.as_mut(), fork_zlib), fixture.fork_zlib);
    assert_eq!(
        read_range(archive.as_mut(), fork_zlib, 65_530, 40),
        fixture.fork_zlib[65_530..65_570]
    );
    assert_eq!(
        read_range(archive.as_mut(), fork_zlib, 70_000, 10),
        Vec::<u8>::new()
    );
    assert_eq!(
        read_named(archive.as_mut(), "fork_zlib.bin:rsrc"),
        fixture.fork_zlib_resource
    );

    let linked = entry(archive.as_ref(), "linked.bin");
    assert_eq!(archive.entries()[linked].size, fixture.linked_data.len() as u64);
    assert_eq!(archive.entries()[linked].attributes, 0o100640);
    assert_eq!(read_all(archive.as_mut(), linked), fixture.linked_data);
    assert_eq!(
        read_named(archive.as_mut(), "linked.bin:rsrc"),
        fixture.linked_resource
    );
    assert_eq!(
        read_named(archive.as_mut(), "␀␀␀␀HFS+ Private Data/iNode123"),
        fixture.linked_data
    );

    let unsupported = entry(archive.as_ref(), "unsupported.bin");
    assert_eq!(archive.entries()[unsupported].size, 123);
    let mut out = Vec::new();
    match archive.extract(unsupported, &mut out) {
        Err(Error::Unsupported(reason)) => assert!(
            reason.contains("compression type 8"),
            "{reason}"
        ),
        other => panic!("expected Unsupported, got {other:?}"),
    }
    assert_eq!(
        read_named(archive.as_mut(), "unsupported.bin:xattr:com.apple.decmpfs").len(),
        16
    );

    assert_eq!(read_named(archive.as_mut(), "xattr.bin"), fixture.xattr_data);
    assert_eq!(
        read_named(archive.as_mut(), "xattr.bin:xattr:user.test"),
        b"value-1"
    );
    let attr_entry = entry(archive.as_ref(), "xattr.bin:xattr:user.test");
    assert_eq!(archive.entries()[attr_entry].size, 7);
    // Reading the decmpfs metadata member still returns its original bytes.
    let decmpfs_meta =
        read_named(archive.as_mut(), "inline_zlib.txt:xattr:com.apple.decmpfs");
    assert_eq!(&decmpfs_meta[..4], b"fpmc");

    for (name, expected) in [
        ("lzvn_inline.bin", &fixture.lzvn_inline),
        ("lzvn_raw.bin", &fixture.lzvn_raw),
        ("lzvn_fork.bin", &fixture.lzvn_fork),
        ("lzfse_v1.bin", &fixture.lzfse_v1),
        ("lzfse_v2.bin", &fixture.lzfse_v2),
        ("lzfse_raw.bin", &fixture.lzfse_raw),
        ("lzfse_fork.bin", &fixture.lzfse_fork),
        ("raw_inline.bin", &fixture.raw_inline),
        ("raw_fork.bin", &fixture.raw_fork),
    ] {
        let index = entry(archive.as_ref(), name);
        assert_eq!(archive.entries()[index].size, expected.len() as u64);
        assert_eq!(read_all(archive.as_mut(), index), *expected, "{name}");
        if expected.len() > 12 {
            assert_eq!(
                read_range(archive.as_mut(), index, 5, 7),
                expected[5..12],
                "{name} range"
            );
        }
    }
    assert_eq!(
        range_named(archive.as_mut(), "lzvn_inline.bin", 4, 5),
        fixture.lzvn_inline[4..9]
    );
    assert_eq!(
        range_named(archive.as_mut(), "lzfse_fork.bin", 65_530, 40),
        fixture.lzfse_fork[65_530..65_570]
    );
    assert_eq!(
        range_named(archive.as_mut(), "raw_fork.bin", 65_530, 40),
        fixture.raw_fork[65_530..65_570]
    );
    assert_eq!(
        read_named(archive.as_mut(), "lzvn_fork.bin:rsrc"),
        fixture.lzvn_fork_resource
    );
    assert_eq!(
        read_named(archive.as_mut(), "lzfse_fork.bin:rsrc"),
        fixture.lzfse_fork_resource
    );
    assert_eq!(
        read_named(archive.as_mut(), "raw_fork.bin:rsrc"),
        fixture.raw_fork_resource
    );
    drop(dir);
}

fn classic_file_record_both(
    id: u32,
    data_logical: u32,
    data_physical: u32,
    data_extents: &[(u16, u16)],
    resource_logical: u32,
    resource_physical: u32,
    resource_extents: &[(u16, u16)],
) -> Vec<u8> {
    let mut record = vec![0u8; 102];
    record[0] = 2;
    put_u32(&mut record, 20, id);
    put_u32(&mut record, 26, data_logical);
    put_u32(&mut record, 30, data_physical);
    put_u32(&mut record, 36, resource_logical);
    put_u32(&mut record, 40, resource_physical);
    put_u32(&mut record, 44, TEST_HFS_SECS);
    put_u32(&mut record, 48, TEST_HFS_SECS);
    record[74..86].copy_from_slice(&classic_extents(data_extents));
    record[86..98].copy_from_slice(&classic_extents(resource_extents));
    record
}

fn classic_resource_image() -> (Vec<u8>, Vec<u8>, Vec<u8>) {
    let block_size = 512usize;
    let total_blocks = 64usize;
    let alloc_offset = 16 * 512usize;
    let data = b"classic data fork content".to_vec();
    let resource = b"classic resource payload".to_vec();

    let build_records = |data_base: usize| -> Vec<ClassicRec> {
        vec![
            ClassicRec {
                parent: 1,
                name: b"ClassicVol".to_vec(),
                data: classic_dir_record(2),
            },
            ClassicRec {
                parent: 2,
                name: b"both.txt".to_vec(),
                data: classic_file_record_both(
                    16,
                    data.len() as u32,
                    512,
                    &[(data_base as u16, 1)],
                    resource.len() as u32,
                    512,
                    &[(data_base as u16 + 1, 1)],
                ),
            },
        ]
    };
    let placeholder = classic_catalog_btree(build_records(0), 512);
    let node_count = placeholder.len() / 512;
    let data_base = 1 + node_count;
    let catalog = classic_catalog_btree(build_records(data_base), 512);
    assert_eq!(catalog.len(), placeholder.len());
    let extents_tree = header_node(0, 0, 0, 0, 0, 512, 7, 1, 0, 0);

    let mut image = vec![0u8; alloc_offset + block_size * total_blocks];
    let bitmap_at = 4 * 512usize;
    image[bitmap_at..bitmap_at + total_blocks.div_ceil(8)].fill(0xFF);

    let mdb_at = 1024usize;
    image[mdb_at..mdb_at + 2].copy_from_slice(b"BD");
    put_u32(&mut image, mdb_at + 2, TEST_HFS_SECS);
    put_u32(&mut image, mdb_at + 6, TEST_HFS_SECS);
    put_u16(&mut image, mdb_at + 10, 0x0100);
    put_u16(&mut image, mdb_at + 14, 4);
    put_u16(&mut image, mdb_at + 18, total_blocks as u16);
    put_u32(&mut image, mdb_at + 20, block_size as u32);
    put_u32(&mut image, mdb_at + 24, block_size as u32);
    put_u16(&mut image, mdb_at + 28, 16);
    put_u32(&mut image, mdb_at + 30, 32);
    image[mdb_at + 36] = 10;
    image[mdb_at + 37..mdb_at + 47].copy_from_slice(b"ClassicVol");
    put_u32(&mut image, mdb_at + 130, extents_tree.len() as u32);
    image[mdb_at + 134..mdb_at + 146].copy_from_slice(&classic_extents(&[(0, 1)]));
    put_u32(&mut image, mdb_at + 146, catalog.len() as u32);
    image[mdb_at + 150..mdb_at + 162]
        .copy_from_slice(&classic_extents(&[(1, node_count as u16)]));

    let write_block = |image: &mut [u8], block: usize, bytes: &[u8]| {
        let at = alloc_offset + block * block_size;
        image[at..at + bytes.len()].copy_from_slice(bytes);
    };
    write_block(&mut image, 0, &extents_tree);
    write_block(&mut image, 1, &catalog);
    write_block(&mut image, data_base, &data);
    write_block(&mut image, data_base + 1, &resource);
    (image, data, resource)
}

#[test]
fn classic_hfs_resource_fork_is_listed_and_extracted() {
    let (bytes, data, resource) = classic_resource_image();
    let (dir, path) = write("classic-rsrc.hfs", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("the HFS image opens");
    assert_eq!(
        names(archive.as_ref()),
        vec!["both.txt".to_string(), "both.txt:rsrc".to_string()]
    );
    assert_eq!(read_named(archive.as_mut(), "both.txt"), data);
    assert_eq!(
        range_named(archive.as_mut(), "both.txt", 8, 6),
        data[8..14]
    );
    assert_eq!(
        read_named(archive.as_mut(), "both.txt:rsrc"),
        resource
    );
    assert_eq!(
        range_named(archive.as_mut(), "both.txt:rsrc", 10, 8),
        resource[10..18]
    );
    assert_eq!(
        archive.entries()[entry(archive.as_ref(), "both.txt:rsrc")].size,
        resource.len() as u64
    );
    drop(dir);
}
