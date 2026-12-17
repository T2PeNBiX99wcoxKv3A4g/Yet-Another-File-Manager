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
