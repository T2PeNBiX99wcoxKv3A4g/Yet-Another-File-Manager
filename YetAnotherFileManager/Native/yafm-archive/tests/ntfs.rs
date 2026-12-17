//! NTFS filesystem reader, against images assembled here by hand.
//!
//! Every byte of every fixture is built in this file: the boot sector, the MFT and its fixup
//! arrays, resident and non-resident attributes, mapping pairs, index roots and INDX blocks.

use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::container::ntfs::signature;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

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

// ---------------------------------------------------------------- fixture primitives

const SECTOR: usize = 512;
const CLUSTER: usize = 512;
const RECORD: usize = 1024;
const INDEX_RECORD: usize = 4096;

const ATTR_STANDARD_INFORMATION: u32 = 0x10;
const ATTR_ATTRIBUTE_LIST: u32 = 0x20;
const ATTR_FILE_NAME: u32 = 0x30;
const ATTR_VOLUME_INFORMATION: u32 = 0x70;
const ATTR_DATA: u32 = 0x80;
const ATTR_INDEX_ROOT: u32 = 0x90;
const ATTR_INDEX_ALLOCATION: u32 = 0xA0;
const ATTR_REPARSE_POINT: u32 = 0xC0;
const ATTR_FLAG_COMPRESSED: u16 = 0x0001;
const ATTR_FLAG_SPARSE: u16 = 0x8000;
const RECORD_IN_USE: u16 = 0x0001;
const RECORD_DIRECTORY: u16 = 0x0002;

const EPOCH: u64 = 116_444_736_000_000_000;

fn filetime(unix_ms: i64) -> u64 {
    EPOCH + unix_ms as u64 * 10_000
}

fn put_u16(bytes: &mut [u8], at: usize, value: u16) {
    bytes[at..at + 2].copy_from_slice(&value.to_le_bytes());
}

fn put_u32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

fn put_u64(bytes: &mut [u8], at: usize, value: u64) {
    bytes[at..at + 8].copy_from_slice(&value.to_le_bytes());
}

fn align8(value: usize) -> usize {
    (value + 7) & !7
}

fn utf16le(name: &str) -> Vec<u8> {
    name.encode_utf16()
        .flat_map(u16::to_le_bytes)
        .collect()
}

fn unsigned_bytes(value: u64) -> Vec<u8> {
    let bytes = value.to_le_bytes();
    let last = bytes.iter().rposition(|byte| *byte != 0).unwrap_or(0);
    bytes[..=last].to_vec()
}

fn signed_bytes(value: i64) -> Vec<u8> {
    let bytes = value.to_le_bytes();
    let mut length = 1;
    while length < 8 {
        let sign = if bytes[length - 1] & 0x80 != 0 { 0xFF } else { 0 };
        if bytes[length] == sign && bytes[length..].iter().all(|byte| *byte == sign) {
            break;
        }
        length += 1;
    }
    bytes[..length].to_vec()
}

/// Encodes mapping pairs from absolute LCNs; `None` is a sparse run.
fn mapping_pairs(runs: &[(u64, Option<u64>)]) -> Vec<u8> {
    let mut out = Vec::new();
    let mut previous_lcn = 0i64;
    for (length, lcn) in runs {
        let length_bytes = unsigned_bytes(*length);
        if let Some(lcn) = lcn {
            let delta = *lcn as i64 - previous_lcn;
            let offset_bytes = signed_bytes(delta);
            out.push(((offset_bytes.len() as u8) << 4) | length_bytes.len() as u8);
            out.extend_from_slice(&length_bytes);
            out.extend_from_slice(&offset_bytes);
            previous_lcn = *lcn as i64;
        } else {
            out.push(length_bytes.len() as u8);
            out.extend_from_slice(&length_bytes);
        }
    }
    out.push(0);
    out
}

fn resident_attribute(kind: u32, flags: u16, name: &str, value: &[u8]) -> Vec<u8> {
    let name_bytes = utf16le(name);
    let name_length = name_bytes.len() / 2;
    let name_offset = if name_length > 0 { 24 } else { 0 };
    let value_offset = if name_length > 0 {
        align8(24 + name_bytes.len())
    } else {
        24
    };
    let length = align8(value_offset + value.len()).max(24);
    let mut attr = vec![0u8; length];
    put_u32(&mut attr, 0, kind);
    put_u32(&mut attr, 4, length as u32);
    attr[8] = 0;
    attr[9] = name_length as u8;
    put_u16(&mut attr, 10, name_offset as u16);
    put_u16(&mut attr, 12, flags);
    put_u16(&mut attr, 14, 0);
    put_u32(&mut attr, 16, value.len() as u32);
    put_u16(&mut attr, 20, value_offset as u16);
    if name_length > 0 {
        attr[name_offset..name_offset + name_bytes.len()].copy_from_slice(&name_bytes);
    }
    attr[value_offset..value_offset + value.len()].copy_from_slice(value);
    attr
}

#[allow(clippy::too_many_arguments)]
fn nonresident_attribute(
    kind: u32,
    flags: u16,
    name: &str,
    start_vcn: u64,
    last_vcn: u64,
    compression_unit: u16,
    allocated_size: u64,
    data_size: u64,
    initialized_size: u64,
    runs: &[(u64, Option<u64>)],
    compressed_size: Option<u64>,
) -> Vec<u8> {
    let name_bytes = utf16le(name);
    let name_length = name_bytes.len() / 2;
    let header_end = if compressed_size.is_some() { 72 } else { 64 };
    let name_offset = if name_length > 0 { header_end } else { 0 };
    let run_offset = if name_length > 0 {
        align8(header_end + name_bytes.len())
    } else {
        header_end
    };
    let pairs = mapping_pairs(runs);
    let length = align8(run_offset + pairs.len()).max(header_end);
    let mut attr = vec![0u8; length];
    put_u32(&mut attr, 0, kind);
    put_u32(&mut attr, 4, length as u32);
    attr[8] = 1;
    attr[9] = name_length as u8;
    put_u16(&mut attr, 10, name_offset as u16);
    put_u16(&mut attr, 12, flags);
    put_u16(&mut attr, 14, 0);
    put_u64(&mut attr, 16, start_vcn);
    put_u64(&mut attr, 24, last_vcn);
    put_u16(&mut attr, 32, run_offset as u16);
    put_u16(&mut attr, 34, compression_unit);
    put_u64(&mut attr, 40, allocated_size);
    put_u64(&mut attr, 48, data_size);
    put_u64(&mut attr, 56, initialized_size);
    if let Some(compressed_size) = compressed_size {
        put_u64(&mut attr, 64, compressed_size);
    }
    if name_length > 0 {
        attr[name_offset..name_offset + name_bytes.len()].copy_from_slice(&name_bytes);
    }
    attr[run_offset..run_offset + pairs.len()].copy_from_slice(&pairs);
    attr
}

fn standard_information(modified_ms: i64, flags: u32) -> Vec<u8> {
    let mut value = vec![0u8; 48];
    let timestamp = filetime(modified_ms);
    for at in [0, 8, 16, 24] {
        put_u64(&mut value, at, timestamp);
    }
    put_u32(&mut value, 32, flags);
    value
}

#[allow(clippy::too_many_arguments)]
fn file_name_value(
    parent: u64,
    modified_ms: i64,
    allocated: u64,
    real: u64,
    flags: u32,
    name: &str,
    namespace: u8,
) -> Vec<u8> {
    let name_bytes = utf16le(name);
    let mut value = vec![0u8; 66 + name_bytes.len()];
    put_u64(&mut value, 0, parent);
    let timestamp = filetime(modified_ms);
    for at in [8, 16, 24, 32] {
        put_u64(&mut value, at, timestamp);
    }
    put_u64(&mut value, 40, allocated);
    put_u64(&mut value, 48, real);
    put_u32(&mut value, 56, flags);
    value[64] = (name_bytes.len() / 2) as u8;
    value[65] = namespace;
    value[66..].copy_from_slice(&name_bytes);
    value
}

fn index_entry(
    file_ref: u64,
    key: Option<&[u8]>,
    child_vcn: Option<u64>,
    last: bool,
) -> Vec<u8> {
    let key_bytes = key.unwrap_or(&[]);
    let base = align8(16 + key_bytes.len());
    let length = if child_vcn.is_some() { base + 8 } else { base };
    let mut entry = vec![0u8; length];
    put_u64(&mut entry, 0, file_ref);
    put_u16(&mut entry, 8, length as u16);
    put_u16(&mut entry, 10, key_bytes.len() as u16);
    let mut flags = 0u16;
    if child_vcn.is_some() {
        flags |= 0x0001;
    }
    if last {
        flags |= 0x0002;
    }
    put_u16(&mut entry, 12, flags);
    entry[16..16 + key_bytes.len()].copy_from_slice(key_bytes);
    if let Some(vcn) = child_vcn {
        put_u64(&mut entry, length - 8, vcn);
    }
    entry
}

fn index_root_value(entries: &[Vec<u8>], has_children: bool) -> Vec<u8> {
    let entries_length: usize = entries.iter().map(Vec::len).sum();
    let mut value = vec![0u8; 32 + entries_length];
    put_u32(&mut value, 0, ATTR_FILE_NAME);
    put_u32(&mut value, 4, 1);
    put_u32(&mut value, 8, INDEX_RECORD as u32);
    value[12] = (INDEX_RECORD / CLUSTER) as u8;
    put_u32(&mut value, 16, 16);
    put_u32(&mut value, 20, (16 + entries_length) as u32);
    put_u32(&mut value, 24, (16 + entries_length) as u32);
    put_u32(&mut value, 28, u32::from(has_children));
    let mut at = 32;
    for entry in entries {
        value[at..at + entry.len()].copy_from_slice(entry);
        at += entry.len();
    }
    value
}

fn apply_fixup_on_disk(bytes: &mut [u8], usa_offset: usize, usn: u16) {
    let sectors = bytes.len() / SECTOR;
    assert!(usa_offset >= 24);
    assert!(usa_offset + (sectors + 1) * 2 + 2 <= SECTOR);
    put_u16(bytes, usa_offset, usn);
    for sector in 0..sectors {
        let tail = (sector + 1) * SECTOR - 2;
        let original = [bytes[tail], bytes[tail + 1]];
        put_u16(bytes, usa_offset + 2 * (sector + 1), u16::from_le_bytes(original));
        bytes[tail..tail + 2].copy_from_slice(&usn.to_le_bytes());
    }
}

fn index_block(vcn: u64, entries: &[Vec<u8>], has_children: bool, usn: u16) -> Vec<u8> {
    let entries_length: usize = entries.iter().map(Vec::len).sum();
    let mut block = vec![0u8; INDEX_RECORD];
    block[..4].copy_from_slice(b"INDX");
    put_u16(&mut block, 4, 40);
    put_u16(&mut block, 6, (INDEX_RECORD / SECTOR + 1) as u16);
    put_u64(&mut block, 8, 0);
    put_u64(&mut block, 16, vcn);
    put_u32(&mut block, 24, 40);
    put_u32(&mut block, 28, (40 + entries_length) as u32);
    put_u32(&mut block, 32, (INDEX_RECORD - 24) as u32);
    put_u32(&mut block, 36, u32::from(has_children));
    let mut at = 64;
    for entry in entries {
        block[at..at + entry.len()].copy_from_slice(entry);
        at += entry.len();
    }
    apply_fixup_on_disk(&mut block, 40, usn);
    block
}

fn mft_record(
    sequence: u16,
    flags: u16,
    attributes: &[Vec<u8>],
    base_reference: u64,
    usn: u16,
) -> Vec<u8> {
    let mut record = vec![0u8; RECORD];
    record[..4].copy_from_slice(b"FILE");
    put_u16(&mut record, 4, 48);
    put_u16(&mut record, 6, (RECORD / SECTOR + 1) as u16);
    put_u64(&mut record, 8, 0);
    put_u16(&mut record, 16, sequence);
    put_u16(&mut record, 18, 1);
    put_u16(&mut record, 20, 56);
    put_u16(&mut record, 22, flags);
    let mut at = 56usize;
    for attribute in attributes {
        assert!(at + attribute.len() + 4 <= RECORD, "attributes fit a record");
        record[at..at + attribute.len()].copy_from_slice(attribute);
        at += attribute.len();
    }
    put_u32(&mut record, 24, (at + 4) as u32);
    put_u32(&mut record, 28, RECORD as u32);
    put_u64(&mut record, 32, base_reference);
    put_u32(&mut record, at, 0xFFFF_FFFF);
    apply_fixup_on_disk(&mut record, 48, usn);
    record
}

struct Image {
    clusters: Vec<Vec<u8>>,
}

impl Image {
    fn new() -> Self {
        Self {
            clusters: vec![vec![0u8; CLUSTER]],
        }
    }

    fn alloc_cluster(&mut self, bytes: &[u8]) -> u64 {
        assert!(bytes.len() <= CLUSTER);
        let mut cluster = vec![0u8; CLUSTER];
        cluster[..bytes.len()].copy_from_slice(bytes);
        self.clusters.push(cluster);
        (self.clusters.len() - 1) as u64
    }

    fn alloc_clusters(&mut self, bytes: &[u8]) -> u64 {
        let count = bytes.len().div_ceil(CLUSTER).max(1);
        let start = self.clusters.len() as u64;
        for index in 0..count {
            let mut cluster = vec![0u8; CLUSTER];
            let from = index * CLUSTER;
            if from < bytes.len() {
                let to = (from + CLUSTER).min(bytes.len());
                cluster[..to - from].copy_from_slice(&bytes[from..to]);
            }
            self.clusters.push(cluster);
        }
        start
    }

    fn reserve_clusters(&mut self, count: usize) -> u64 {
        let start = self.clusters.len() as u64;
        for _ in 0..count {
            self.clusters.push(vec![0u8; CLUSTER]);
        }
        start
    }

    fn write_at(&mut self, byte_offset: usize, bytes: &[u8]) {
        for (index, byte) in bytes.iter().enumerate() {
            let at = byte_offset + index;
            self.clusters[at / CLUSTER][at % CLUSTER] = *byte;
        }
    }

    fn finish(mut self, mft_lcn: u64) -> Vec<u8> {
        let total_clusters = self.clusters.len();
        let mut boot = vec![0u8; CLUSTER];
        boot[0] = 0xEB;
        boot[1] = 0x52;
        boot[2] = 0x90;
        boot[3..11].copy_from_slice(b"NTFS    ");
        put_u16(&mut boot, 11, SECTOR as u16);
        boot[13] = (CLUSTER / SECTOR) as u8;
        boot[21] = 0xF8;
        put_u64(&mut boot, 40, total_clusters as u64);
        put_u64(&mut boot, 48, mft_lcn);
        put_u64(&mut boot, 56, mft_lcn);
        boot[64] = (-10i8) as u8;
        boot[68] = (-12i8) as u8;
        put_u64(&mut boot, 72, 0x1122_3344_5566_7788);
        put_u16(&mut boot, 510, 0xAA55);
        self.clusters[0] = boot;
        self.clusters.concat()
    }
}

fn write_records(image: &mut Image, mft_lcn: u64, records: &[Option<Vec<u8>>]) {
    for (number, record) in records.iter().enumerate() {
        if let Some(record) = record {
            image.write_at((mft_lcn as usize) * CLUSTER + number * RECORD, record);
        }
    }
}

fn mft_data_attribute(mft_lcn: u64, clusters: usize, records: usize) -> Vec<u8> {
    let data_size = (records * RECORD) as u64;
    let allocated_size = (clusters * CLUSTER) as u64;
    nonresident_attribute(
        ATTR_DATA,
        0,
        "",
        0,
        clusters as u64 - 1,
        0,
        allocated_size,
        data_size,
        data_size,
        &[(clusters as u64, Some(mft_lcn))],
        None,
    )
}

fn volume_information(flags: u16) -> Vec<u8> {
    let mut value = vec![0u8; 12];
    value[8] = 3;
    value[9] = 1;
    put_u16(&mut value, 10, flags);
    value
}

// ---------------------------------------------------------------- main fixture

const LONG_NAME: &str = "café-文件.txt";
const HELLO_DATA: &[u8] = b"Hello, NTFS!\n";
const NESTED_DATA: &[u8] = b"nested file\n";
const LONG_DATA: &[u8] = b"long name\n";
const SPARSE_SIZE: u64 = 5 * CLUSTER as u64;
const MFT_RECORDS: usize = 12;

fn ntfs_image() -> Vec<u8> {
    let mut image = Image::new();

    // `sparse.bin`: cluster 0, two sparse clusters, then clusters 3 and 4. A filler cluster sits
    // between the two physical runs so the second run's delta is more than the run length.
    let sparse0 = image.alloc_cluster(b"SPARSE-0");
    let _filler = image.alloc_cluster(&[0xA5; CLUSTER]);
    let mut sparse_tail = vec![0u8; 2 * CLUSTER];
    sparse_tail[..8].copy_from_slice(b"SPARSE-3");
    sparse_tail[CLUSTER..CLUSTER + 8].copy_from_slice(b"SPARSE-4");
    let sparse34 = image.alloc_clusters(&sparse_tail);

    let leaf_entries = vec![
        index_entry(
            10,
            Some(&file_name_value(
                5,
                1_700_000_010_000,
                LONG_DATA.len() as u64,
                LONG_DATA.len() as u64,
                0x20,
                LONG_NAME,
                3,
            )),
            None,
            false,
        ),
        index_entry(
            10,
            Some(&file_name_value(
                5,
                1_700_000_010_000,
                LONG_DATA.len() as u64,
                LONG_DATA.len() as u64,
                0x20,
                "CAFE~1.TXT",
                2,
            )),
            None,
            false,
        ),
        index_entry(
            6,
            Some(&file_name_value(
                5,
                1_700_000_001_000,
                HELLO_DATA.len() as u64,
                HELLO_DATA.len() as u64,
                0x20,
                "hello-link.txt",
                1,
            )),
            None,
            false,
        ),
        index_entry(
            6,
            Some(&file_name_value(
                5,
                1_700_000_001_000,
                HELLO_DATA.len() as u64,
                HELLO_DATA.len() as u64,
                0x20,
                "hello.txt",
                1,
            )),
            None,
            false,
        ),
        // A directory link back to the root must not recurse.
        index_entry(
            5,
            Some(&file_name_value(5, 1_700_000_000_000, 0, 0, 0x10, "loop", 1)),
            None,
            false,
        ),
        index_entry(0, None, None, true),
    ];
    let leaf_block = index_block(0, &leaf_entries, false, 0x5100);
    let index_lcn = image.alloc_clusters(&leaf_block);

    let root_entries = vec![
        index_entry(
            9,
            Some(&file_name_value(
                5,
                1_700_000_009_000,
                SPARSE_SIZE,
                SPARSE_SIZE,
                0x20,
                "sparse.bin",
                3,
            )),
            Some(0),
            false,
        ),
        index_entry(
            8,
            Some(&file_name_value(
                5,
                1_700_000_004_000,
                0,
                0,
                0x10,
                "sub",
                1,
            )),
            None,
            false,
        ),
        index_entry(
            11,
            Some(&file_name_value(
                5,
                1_700_000_020_000,
                0,
                0,
                0x20,
                "z-empty.txt",
                1,
            )),
            None,
            false,
        ),
        index_entry(0, None, None, true),
    ];
    let root_index = index_root_value(&root_entries, true);
    let index_allocation = nonresident_attribute(
        ATTR_INDEX_ALLOCATION,
        0,
        "",
        0,
        7,
        0,
        INDEX_RECORD as u64,
        INDEX_RECORD as u64,
        INDEX_RECORD as u64,
        &[(8, Some(index_lcn))],
        None,
    );

    let sub_entries = vec![
        index_entry(
            7,
            Some(&file_name_value(
                8,
                1_700_000_005_000,
                NESTED_DATA.len() as u64,
                NESTED_DATA.len() as u64,
                0x20,
                "nested.txt",
                1,
            )),
            None,
            false,
        ),
        index_entry(0, None, None, true),
    ];
    let sub_index = index_root_value(&sub_entries, false);

    let mft_clusters = MFT_RECORDS * RECORD / CLUSTER;
    let mft_lcn = image.reserve_clusters(mft_clusters);

    let mut records: Vec<Option<Vec<u8>>> = vec![None; MFT_RECORDS];
    records[0] = Some(mft_record(
        1,
        RECORD_IN_USE,
        &[mft_data_attribute(mft_lcn, mft_clusters, MFT_RECORDS)],
        0,
        0x0100,
    ));
    records[5] = Some(mft_record(
        1,
        RECORD_IN_USE | RECORD_DIRECTORY,
        &[
            resident_attribute(ATTR_INDEX_ROOT, 0, "", &root_index),
            index_allocation,
        ],
        0,
        0x0500,
    ));
    records[6] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_001_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_001_000,
                    HELLO_DATA.len() as u64,
                    HELLO_DATA.len() as u64,
                    0x20,
                    "hello.txt",
                    1,
                ),
            ),
            resident_attribute(ATTR_DATA, 0, "", HELLO_DATA),
        ],
        0,
        0x0600,
    ));
    records[7] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_005_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    8,
                    1_700_000_005_000,
                    NESTED_DATA.len() as u64,
                    NESTED_DATA.len() as u64,
                    0x20,
                    "nested.txt",
                    1,
                ),
            ),
            resident_attribute(ATTR_DATA, 0, "", NESTED_DATA),
        ],
        0,
        0x0700,
    ));
    records[8] = Some(mft_record(
        2,
        RECORD_IN_USE | RECORD_DIRECTORY,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_004_000, 0x10),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(5, 1_700_000_004_000, 0, 0, 0x10, "sub", 1),
            ),
            resident_attribute(ATTR_INDEX_ROOT, 0, "", &sub_index),
        ],
        0,
        0x0800,
    ));
    records[9] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_009_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_009_000,
                    SPARSE_SIZE,
                    SPARSE_SIZE,
                    0x20,
                    "sparse.bin",
                    3,
                ),
            ),
            nonresident_attribute(
                ATTR_DATA,
                ATTR_FLAG_SPARSE,
                "",
                0,
                4,
                0,
                3 * CLUSTER as u64,
                SPARSE_SIZE,
                SPARSE_SIZE,
                &[
                    (1, Some(sparse0)),
                    (2, None),
                    (2, Some(sparse34)),
                ],
                None,
            ),
        ],
        0,
        0x0900,
    ));
    records[10] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_010_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_010_000,
                    LONG_DATA.len() as u64,
                    LONG_DATA.len() as u64,
                    0x20,
                    LONG_NAME,
                    3,
                ),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_010_000,
                    LONG_DATA.len() as u64,
                    LONG_DATA.len() as u64,
                    0x20,
                    "CAFE~1.TXT",
                    2,
                ),
            ),
            resident_attribute(ATTR_DATA, 0, "", LONG_DATA),
        ],
        0,
        0x0A00,
    ));
    records[11] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_020_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(5, 1_700_000_020_000, 0, 0, 0x20, "z-empty.txt", 1),
            ),
            resident_attribute(ATTR_DATA, 0, "", &[]),
        ],
        0,
        0x0B00,
    ));

    write_records(&mut image, mft_lcn, &records);
    image.finish(mft_lcn)
}

// ---------------------------------------------------------------- basic tree

#[test]
fn ntfs_detection_validates_the_boot_sector() {
    let image = ntfs_image();
    assert_eq!(signature(&image), Some(Format::Ntfs));
    assert_eq!(signature(&image[..511]), None);
    assert_eq!(signature(&image[..512]), Some(Format::Ntfs));

    let mut broken = image.clone();
    broken[7] = b'X';
    assert_eq!(signature(&broken), None);

    let mut broken = image.clone();
    put_u16(&mut broken, 11, 0);
    assert_eq!(signature(&broken), None);

    let mut broken = image.clone();
    broken[13] = 3;
    assert_eq!(signature(&broken), None);

    let mut broken = image.clone();
    broken[510] = 0;
    assert_eq!(signature(&broken), None);

    let mut broken = image;
    put_u64(&mut broken, 40, 0);
    assert_eq!(signature(&broken), None);
}

#[test]
fn ntfs_lists_the_tree_and_metadata() {
    let (_dir, path) = write("image.ntfs", &ntfs_image());
    assert_eq!(detect(&path).expect("a format"), Format::Ntfs);

    let archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(
        names(&*archive),
        [
            LONG_NAME,
            "hello-link.txt",
            "hello.txt",
            "sparse.bin",
            "sub",
            "sub/nested.txt",
            "z-empty.txt",
        ]
    );

    let hello = entry(&*archive, "hello.txt");
    assert_eq!(archive.entries()[hello].size, HELLO_DATA.len() as u64);
    assert_eq!(archive.entries()[hello].compressed, HELLO_DATA.len() as u64);
    assert_eq!(archive.entries()[hello].method, Method::Store);
    assert!(!archive.entries()[hello].is_directory);
    assert!(!archive.entries()[hello].encrypted);
    assert_eq!(archive.entries()[hello].attributes, 0x20);
    assert_eq!(
        archive.entries()[hello].modified,
        Some(1_700_000_001_000)
    );

    let sub = entry(&*archive, "sub");
    assert!(archive.entries()[sub].is_directory);
    assert_eq!(archive.entries()[sub].size, 0);
    assert_eq!(archive.entries()[sub].attributes, 0x10);
    assert_eq!(archive.entries()[sub].modified, Some(1_700_000_004_000));

    let sparse = entry(&*archive, "sparse.bin");
    assert_eq!(archive.entries()[sparse].size, SPARSE_SIZE);
    assert_eq!(archive.entries()[sparse].compressed, SPARSE_SIZE);
    assert_eq!(
        archive.entries()[sparse].modified,
        Some(1_700_000_009_000)
    );

    // The DOS-only 8.3 entry for `café-文件.txt` was not listed.
    assert!(!names(&*archive).iter().any(|name| name == "CAFE~1.TXT"));
    let long = entry(&*archive, LONG_NAME);
    assert_eq!(archive.entries()[long].size, LONG_DATA.len() as u64);
    assert_eq!(archive.entries()[long].modified, Some(1_700_000_010_000));
    assert_eq!(archive.entries()[entry(&*archive, "z-empty.txt")].size, 0);
}

#[test]
fn ntfs_extracts_resident_sparse_and_nested_files() {
    let (_dir, path) = write("image.ntfs", &ntfs_image());
    let mut archive = open(&path, OpenOptions::default()).expect("an image");

    assert_eq!(read_named(&mut *archive, "hello.txt"), HELLO_DATA);
    assert_eq!(read_named(&mut *archive, "hello-link.txt"), HELLO_DATA);
    assert_eq!(read_named(&mut *archive, "sub/nested.txt"), NESTED_DATA);
    assert_eq!(read_named(&mut *archive, LONG_NAME), LONG_DATA);
    assert!(read_named(&mut *archive, "z-empty.txt").is_empty());
    assert!(read_named(&mut *archive, "sub").is_empty());

    let sparse = entry(&*archive, "sparse.bin");
    let mut expected = vec![0u8; SPARSE_SIZE as usize];
    expected[..8].copy_from_slice(b"SPARSE-0");
    expected[3 * CLUSTER..3 * CLUSTER + 8].copy_from_slice(b"SPARSE-3");
    expected[4 * CLUSTER..4 * CLUSTER + 8].copy_from_slice(b"SPARSE-4");
    assert_eq!(read_all(&mut *archive, sparse), expected);

    assert_eq!(read_range(&mut *archive, sparse, 0, 8), b"SPARSE-0");
    assert_eq!(read_range(&mut *archive, sparse, 4, 12), {
        let mut value = vec![0u8; 12];
        value[..4].copy_from_slice(b"SE-0");
        value
    });
    assert_eq!(
        read_range(&mut *archive, sparse, CLUSTER as u64, 16),
        vec![0u8; 16]
    );
    assert_eq!(
        read_range(&mut *archive, sparse, (3 * CLUSTER - 4) as u64, 12),
        [vec![0u8; 4], b"SPARSE-3".to_vec()].concat()
    );
    assert_eq!(
        read_range(&mut *archive, sparse, 4 * CLUSTER as u64, 8),
        b"SPARSE-4"
    );
    assert!(read_range(&mut *archive, sparse, SPARSE_SIZE, 8).is_empty());

    let hello = entry(&*archive, "hello.txt");
    assert_eq!(read_range(&mut *archive, hello, 7, 5), b"NTFS!");
    assert!(read_range(&mut *archive, hello, HELLO_DATA.len() as u64, 4).is_empty());
}

#[test]
fn ntfs_refuses_damaged_and_truncated_images() {
    let image = ntfs_image();

    let mut truncated = image.clone();
    truncated.truncate(truncated.len() - CLUSTER);
    let (_dir, path) = write("truncated.ntfs", &truncated);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Damaged(_)), "{error}");

    // Break the update sequence number of the first MFT record.
    let mft_lcn = {
        let mut raw = [0u8; 8];
        raw.copy_from_slice(&image[48..56]);
        u64::from_le_bytes(raw)
    };
    let mut bad_fixup = image.clone();
    let tail = (mft_lcn as usize) * CLUSTER + SECTOR - 2;
    bad_fixup[tail] ^= 0xFF;
    let (_dir, path) = write("bad-fixup.ntfs", &bad_fixup);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Damaged(_)), "{error}");

    let mut bad_magic = image.clone();
    bad_magic[(mft_lcn as usize) * CLUSTER] = b'X';
    let (_dir, path) = write("bad-magic.ntfs", &bad_magic);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Damaged(_)), "{error}");

    let mut truncated_record = image;
    truncated_record.truncate(600);
    let (_dir, path) = write("short.ntfs", &truncated_record);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Damaged(_)), "{error}");
}

#[test]
fn ntfs_refuses_a_dirty_volume() {
    let mut image = ntfs_image();
    let mft_lcn = {
        let mut raw = [0u8; 8];
        raw.copy_from_slice(&image[48..56]);
        u64::from_le_bytes(raw)
    };
    let record = mft_record(
        1,
        RECORD_IN_USE,
        &[resident_attribute(
            ATTR_VOLUME_INFORMATION,
            0,
            "",
            &volume_information(0x0001),
        )],
        0,
        0x0300,
    );
    let at = (mft_lcn as usize) * CLUSTER + 3 * RECORD;
    image[at..at + record.len()].copy_from_slice(&record);
    let (_dir, path) = write("dirty.ntfs", &image);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Unsupported(_)), "{error}");
    assert!(error.to_string().contains("dirty"), "{error}");
}

// ---------------------------------------------------------------- compressed fixture

const COMPRESSED_SIZE: usize = 8192;

fn compressed_image() -> (Vec<u8>, Vec<u8>) {
    let content: Vec<u8> = (0..COMPRESSED_SIZE)
        .map(|at| b'a' + (at % 16) as u8)
        .collect();
    let compressed = ms_compress::lznt1::compress(&content).expect("LZNT1 bytes");
    assert!(compressed.len() <= CLUSTER, "the fixture compressed into one cluster");

    let mut image = Image::new();
    let data_lcn = image.alloc_cluster(&compressed);

    let records_count = 8usize;
    let mft_clusters = records_count * RECORD / CLUSTER;
    let mft_lcn = image.reserve_clusters(mft_clusters);

    let root_entries = vec![
        index_entry(
            6,
            Some(&file_name_value(
                5,
                1_700_000_030_000,
                COMPRESSED_SIZE as u64,
                COMPRESSED_SIZE as u64,
                0x20,
                "compressed.bin",
                1,
            )),
            None,
            false,
        ),
        index_entry(0, None, None, true),
    ];
    let root_index = index_root_value(&root_entries, false);

    let mut records: Vec<Option<Vec<u8>>> = vec![None; records_count];
    records[0] = Some(mft_record(
        1,
        RECORD_IN_USE,
        &[mft_data_attribute(mft_lcn, mft_clusters, records_count)],
        0,
        0x0100,
    ));
    records[5] = Some(mft_record(
        1,
        RECORD_IN_USE | RECORD_DIRECTORY,
        &[resident_attribute(ATTR_INDEX_ROOT, 0, "", &root_index)],
        0,
        0x0500,
    ));
    records[6] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_030_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_030_000,
                    COMPRESSED_SIZE as u64,
                    COMPRESSED_SIZE as u64,
                    0x20,
                    "compressed.bin",
                    1,
                ),
            ),
            nonresident_attribute(
                ATTR_DATA,
                ATTR_FLAG_COMPRESSED,
                "",
                0,
                15,
                4,
                CLUSTER as u64,
                COMPRESSED_SIZE as u64,
                COMPRESSED_SIZE as u64,
                &[(1, Some(data_lcn)), (15, None)],
                Some(compressed.len() as u64),
            ),
        ],
        0,
        0x0600,
    ));

    write_records(&mut image, mft_lcn, &records);
    (image.finish(mft_lcn), content)
}

#[test]
fn ntfs_extracts_lznt1_compressed_file_and_ranges() {
    let (bytes, content) = compressed_image();
    let (_dir, path) = write("compressed.ntfs", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(names(&*archive), ["compressed.bin"]);
    let index = entry(&*archive, "compressed.bin");
    assert_eq!(archive.entries()[index].size, COMPRESSED_SIZE as u64);
    assert_eq!(read_all(&mut *archive, index), content);
    assert_eq!(read_range(&mut *archive, index, 4090, 30), content[4090..4120]);
    assert_eq!(
        read_range(&mut *archive, index, 8100, 1000),
        content[8100..COMPRESSED_SIZE]
    );
    assert!(read_range(&mut *archive, index, COMPRESSED_SIZE as u64, 16).is_empty());
}

// ---------------------------------------------------------------- attribute list fixture

fn attribute_list_image() -> Vec<u8> {
    let mut image = Image::new();
    let part0 = image.alloc_cluster(b"PART-0");
    let _filler = image.alloc_cluster(&[0x5A; CLUSTER]);
    let part1 = image.alloc_cluster(b"PART-1");
    let total_size = 2 * CLUSTER as u64;

    let mft_records = 8usize;
    let mft_clusters = mft_records * RECORD / CLUSTER;
    let mft_lcn = image.reserve_clusters(mft_clusters);

    let mut list = vec![0u8; 64];
    // First entry names the base record's own extent, the second the extension record's.
    put_u32(&mut list, 0, ATTR_DATA);
    put_u16(&mut list, 4, 32);
    put_u64(&mut list, 8, 0);
    put_u64(&mut list, 16, 6);
    put_u32(&mut list, 32, ATTR_DATA);
    put_u16(&mut list, 36, 32);
    put_u64(&mut list, 40, 1);
    put_u64(&mut list, 48, 7);

    let root_entries = vec![
        index_entry(
            6,
            Some(&file_name_value(
                5,
                1_700_000_040_000,
                total_size,
                total_size,
                0x20,
                "split.bin",
                1,
            )),
            None,
            false,
        ),
        index_entry(0, None, None, true),
    ];
    let root_index = index_root_value(&root_entries, false);

    let mut records: Vec<Option<Vec<u8>>> = vec![None; mft_records];
    records[0] = Some(mft_record(
        1,
        RECORD_IN_USE,
        &[mft_data_attribute(mft_lcn, mft_clusters, mft_records)],
        0,
        0x0100,
    ));
    records[5] = Some(mft_record(
        1,
        RECORD_IN_USE | RECORD_DIRECTORY,
        &[resident_attribute(ATTR_INDEX_ROOT, 0, "", &root_index)],
        0,
        0x0500,
    ));
    records[6] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_040_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_040_000,
                    total_size,
                    total_size,
                    0x20,
                    "split.bin",
                    1,
                ),
            ),
            resident_attribute(ATTR_ATTRIBUTE_LIST, 0, "", &list),
            nonresident_attribute(
                ATTR_DATA,
                0,
                "",
                0,
                0,
                0,
                CLUSTER as u64,
                total_size,
                total_size,
                &[(1, Some(part0))],
                None,
            ),
        ],
        0,
        0x0600,
    ));
    records[7] = Some(mft_record(
        1,
        RECORD_IN_USE,
        &[nonresident_attribute(
            ATTR_DATA,
            0,
            "",
            1,
            1,
            0,
            CLUSTER as u64,
            total_size,
            total_size,
            &[(1, Some(part1))],
            None,
        )],
        6,
        0x0700,
    ));

    write_records(&mut image, mft_lcn, &records);
    image.finish(mft_lcn)
}

#[test]
fn ntfs_reads_data_extents_named_by_attribute_list() {
    let (_dir, path) = write("list.ntfs", &attribute_list_image());
    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(names(&*archive), ["split.bin"]);
    let index = entry(&*archive, "split.bin");
    assert_eq!(archive.entries()[index].size, 2 * CLUSTER as u64);

    let mut expected = vec![0u8; 2 * CLUSTER];
    expected[..6].copy_from_slice(b"PART-0");
    expected[CLUSTER..CLUSTER + 6].copy_from_slice(b"PART-1");
    assert_eq!(read_all(&mut *archive, index), expected);
    assert_eq!(
        read_range(&mut *archive, index, CLUSTER as u64 - 4, 12),
        [vec![0u8; 4], b"PART-1".to_vec(), vec![0u8; 2]].concat()
    );
}

// ---------------------------------------------------------------- alternate data streams fixture

const STREAM_MAIN: &[u8] = b"main-data\n";
const ZONE_STREAM: &[u8] = b"[ZoneTransfer]\r\nZoneId=3\r\n";
const META_STREAM: &[u8] = b"meta-value";
const SPLIT_MAIN: &[u8] = b"split-main";
const SPLIT_NOTE: &[u8] = b"from-extension";
const COMP_MAIN: &[u8] = b"comp-main";
const COMP_STREAM_SIZE: usize = 8192;
const DIR_STREAM: &[u8] = b"dir-stream";
const INNER_DATA: &[u8] = b"inner\n";

fn streams_image() -> Vec<u8> {
    let mut image = Image::new();

    let mut split_payload = vec![0u8; 2 * CLUSTER];
    split_payload[..8].copy_from_slice(b"STREAM-0");
    split_payload[CLUSTER..CLUSTER + 8].copy_from_slice(b"STREAM-1");
    let split_base = image.alloc_clusters(&split_payload);
    let split_size = (2 * CLUSTER) as u64;

    let comp_content: Vec<u8> = (0..COMP_STREAM_SIZE)
        .map(|at| b'a' + (at % 16) as u8)
        .collect();
    let comp_packed = ms_compress::lznt1::compress(&comp_content).expect("LZNT1 bytes");
    assert!(comp_packed.len() <= CLUSTER);
    let comp_lcn = image.alloc_cluster(&comp_packed);

    let mft_records = 13usize;
    let mft_clusters = mft_records * RECORD / CLUSTER;
    let mft_lcn = image.reserve_clusters(mft_clusters);

    let root_entries = vec![
        index_entry(
            6,
            Some(&file_name_value(
                5,
                1_700_000_100_000,
                STREAM_MAIN.len() as u64,
                STREAM_MAIN.len() as u64,
                0x20,
                "document.bin",
                1,
            )),
            None,
            false,
        ),
        index_entry(
            7,
            Some(&file_name_value(
                5,
                1_700_000_110_000,
                SPLIT_MAIN.len() as u64,
                SPLIT_MAIN.len() as u64,
                0x20,
                "split.bin",
                1,
            )),
            None,
            false,
        ),
        index_entry(
            9,
            Some(&file_name_value(
                5,
                1_700_000_120_000,
                0,
                0,
                0x20,
                "reparse-link",
                1,
            )),
            None,
            false,
        ),
        index_entry(
            10,
            Some(&file_name_value(
                5,
                1_700_000_130_000,
                COMP_MAIN.len() as u64,
                COMP_MAIN.len() as u64,
                0x20,
                "compressed-stream.bin",
                1,
            )),
            None,
            false,
        ),
        index_entry(
            11,
            Some(&file_name_value(5, 1_700_000_140_000, 0, 0, 0x10, "folder", 1)),
            None,
            false,
        ),
        index_entry(0, None, None, true),
    ];
    let root_index = index_root_value(&root_entries, false);
    let folder_entries = vec![
        index_entry(
            12,
            Some(&file_name_value(
                11,
                1_700_000_150_000,
                INNER_DATA.len() as u64,
                INNER_DATA.len() as u64,
                0x20,
                "inner.txt",
                1,
            )),
            None,
            false,
        ),
        index_entry(0, None, None, true),
    ];
    let folder_index = index_root_value(&folder_entries, false);

    let mut list = vec![0u8; 64];
    put_u32(&mut list, 0, ATTR_DATA);
    put_u16(&mut list, 4, 32);
    put_u64(&mut list, 16, 7);
    put_u32(&mut list, 32, ATTR_DATA);
    put_u16(&mut list, 36, 32);
    put_u64(&mut list, 48, 8);

    let mut records: Vec<Option<Vec<u8>>> = vec![None; mft_records];
    records[0] = Some(mft_record(
        1,
        RECORD_IN_USE,
        &[mft_data_attribute(mft_lcn, mft_clusters, mft_records)],
        0,
        0x0100,
    ));
    records[5] = Some(mft_record(
        1,
        RECORD_IN_USE | RECORD_DIRECTORY,
        &[resident_attribute(ATTR_INDEX_ROOT, 0, "", &root_index)],
        0,
        0x0500,
    ));
    records[6] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_100_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_100_000,
                    STREAM_MAIN.len() as u64,
                    STREAM_MAIN.len() as u64,
                    0x20,
                    "document.bin",
                    1,
                ),
            ),
            resident_attribute(ATTR_DATA, 0, "", STREAM_MAIN),
            resident_attribute(ATTR_DATA, 0, "Zone.Identifier", ZONE_STREAM),
            resident_attribute(ATTR_DATA, 0, "meta", META_STREAM),
        ],
        0,
        0x0600,
    ));
    records[7] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_110_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_110_000,
                    SPLIT_MAIN.len() as u64,
                    SPLIT_MAIN.len() as u64,
                    0x20,
                    "split.bin",
                    1,
                ),
            ),
            resident_attribute(ATTR_ATTRIBUTE_LIST, 0, "", &list),
            resident_attribute(ATTR_DATA, 0, "", SPLIT_MAIN),
            nonresident_attribute(
                ATTR_DATA,
                0,
                "payload",
                0,
                0,
                0,
                CLUSTER as u64,
                split_size,
                split_size,
                &[(1, Some(split_base))],
                None,
            ),
        ],
        0,
        0x0700,
    ));
    records[8] = Some(mft_record(
        1,
        RECORD_IN_USE,
        &[
            nonresident_attribute(
                ATTR_DATA,
                0,
                "payload",
                1,
                1,
                0,
                CLUSTER as u64,
                split_size,
                split_size,
                &[(1, Some(split_base + 1))],
                None,
            ),
            resident_attribute(ATTR_DATA, 0, "note", SPLIT_NOTE),
        ],
        7,
        0x0800,
    ));
    records[9] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_120_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(5, 1_700_000_120_000, 0, 0, 0x20, "reparse-link", 1),
            ),
            resident_attribute(ATTR_REPARSE_POINT, 0, "", &[0u8; 16]),
        ],
        0,
        0x0900,
    ));
    records[10] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_130_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    5,
                    1_700_000_130_000,
                    COMP_MAIN.len() as u64,
                    COMP_MAIN.len() as u64,
                    0x20,
                    "compressed-stream.bin",
                    1,
                ),
            ),
            resident_attribute(ATTR_DATA, 0, "", COMP_MAIN),
            nonresident_attribute(
                ATTR_DATA,
                ATTR_FLAG_COMPRESSED,
                "packed",
                0,
                15,
                4,
                CLUSTER as u64,
                COMP_STREAM_SIZE as u64,
                COMP_STREAM_SIZE as u64,
                &[(1, Some(comp_lcn)), (15, None)],
                Some(comp_packed.len() as u64),
            ),
        ],
        0,
        0x0A00,
    ));
    records[11] = Some(mft_record(
        2,
        RECORD_IN_USE | RECORD_DIRECTORY,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_140_000, 0x10),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(5, 1_700_000_140_000, 0, 0, 0x10, "folder", 1),
            ),
            resident_attribute(ATTR_DATA, 0, "dirinfo", DIR_STREAM),
            resident_attribute(ATTR_INDEX_ROOT, 0, "", &folder_index),
        ],
        0,
        0x0B00,
    ));
    records[12] = Some(mft_record(
        2,
        RECORD_IN_USE,
        &[
            resident_attribute(
                ATTR_STANDARD_INFORMATION,
                0,
                "",
                &standard_information(1_700_000_150_000, 0x20),
            ),
            resident_attribute(
                ATTR_FILE_NAME,
                0,
                "",
                &file_name_value(
                    11,
                    1_700_000_150_000,
                    INNER_DATA.len() as u64,
                    INNER_DATA.len() as u64,
                    0x20,
                    "inner.txt",
                    1,
                ),
            ),
            resident_attribute(ATTR_DATA, 0, "", INNER_DATA),
        ],
        0,
        0x0C00,
    ));

    write_records(&mut image, mft_lcn, &records);
    image.finish(mft_lcn)
}

#[test]
fn ntfs_exposes_named_data_streams_and_reparse_files() {
    let (_dir, path) = write("streams.ntfs", &streams_image());
    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(
        names(&*archive),
        vec![
            "document.bin".to_string(),
            "document.bin:Zone.Identifier".to_string(),
            "document.bin:meta".to_string(),
            "split.bin".to_string(),
            "split.bin:note".to_string(),
            "split.bin:payload".to_string(),
            "reparse-link".to_string(),
            "compressed-stream.bin".to_string(),
            "compressed-stream.bin:packed".to_string(),
            "folder".to_string(),
            "folder:dirinfo".to_string(),
            "folder/inner.txt".to_string(),
        ]
    );

    assert_eq!(read_named(&mut *archive, "document.bin"), STREAM_MAIN);
    assert_eq!(
        read_named(&mut *archive, "document.bin:Zone.Identifier"),
        ZONE_STREAM
    );
    assert_eq!(
        read_named(&mut *archive, "document.bin:meta"),
        META_STREAM
    );

    let payload = entry(&*archive, "split.bin:payload");
    assert_eq!(archive.entries()[payload].size, 2 * CLUSTER as u64);
    let mut expected = vec![0u8; 2 * CLUSTER];
    expected[..8].copy_from_slice(b"STREAM-0");
    expected[CLUSTER..CLUSTER + 8].copy_from_slice(b"STREAM-1");
    assert_eq!(read_all(&mut *archive, payload), expected);
    assert_eq!(
        read_range(&mut *archive, payload, CLUSTER as u64 - 4, 12),
        [vec![0u8; 4], b"STREAM-1".to_vec()].concat()
    );
    assert_eq!(read_named(&mut *archive, "split.bin"), SPLIT_MAIN);
    assert_eq!(read_named(&mut *archive, "split.bin:note"), SPLIT_NOTE);

    let link = entry(&*archive, "reparse-link");
    assert!(!archive.entries()[link].is_directory);
    assert_eq!(archive.entries()[link].size, 0);
    assert!(read_all(&mut *archive, link).is_empty());

    assert_eq!(
        read_named(&mut *archive, "compressed-stream.bin"),
        COMP_MAIN
    );
    let packed = entry(&*archive, "compressed-stream.bin:packed");
    assert_eq!(archive.entries()[packed].size, COMP_STREAM_SIZE as u64);
    let comp_content: Vec<u8> = (0..COMP_STREAM_SIZE)
        .map(|at| b'a' + (at % 16) as u8)
        .collect();
    assert_eq!(read_all(&mut *archive, packed), comp_content);
    assert_eq!(
        read_range(&mut *archive, packed, 4090, 30),
        comp_content[4090..4120]
    );

    assert_eq!(read_named(&mut *archive, "folder:dirinfo"), DIR_STREAM);
    assert_eq!(read_named(&mut *archive, "folder/inner.txt"), INNER_DATA);
}
