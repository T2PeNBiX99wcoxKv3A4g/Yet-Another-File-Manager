//! VHDX disk images, built byte by byte in this file.
//!
//! A VHDX is a header section with two CRC-32C headers and region tables, a metadata region
//! carrying the block and sector sizes, and an interleaved block allocation table pointing at
//! payload and sector bitmap blocks. Every fixture here is assembled from those pieces, so the
//! tests need no tool that may be missing on the machine.

use std::io::Write;
use std::path::PathBuf;

use yafm_archive::{open, Archive, Error, Format, Method, OpenOptions};

const MIB: u64 = 1 << 20;
const METADATA_AT: u64 = 2 * MIB;
const BAT_AT: u64 = 3 * MIB;

const GUID_BAT: [u8; 16] = [
    0x66, 0x77, 0xC2, 0x2D, 0x23, 0xF6, 0x00, 0x42, 0x9D, 0x64, 0x11, 0x5E, 0x9B, 0xFD, 0x4A,
    0x08,
];
const GUID_METADATA: [u8; 16] = [
    0x06, 0xA2, 0x7C, 0x8B, 0x90, 0x47, 0x9A, 0x4B, 0xB8, 0xFE, 0x57, 0x5F, 0x05, 0x0F, 0x88,
    0x6E,
];
const GUID_FILE_PARAMETERS: [u8; 16] = [
    0x37, 0x67, 0xA1, 0xCA, 0x36, 0xFA, 0x43, 0x4D, 0xB3, 0xB6, 0x33, 0xF0, 0xAA, 0x44, 0xE7,
    0x6B,
];
const GUID_VIRTUAL_SIZE: [u8; 16] = [
    0x24, 0x42, 0xA5, 0x2F, 0x1B, 0xCD, 0x76, 0x48, 0xB2, 0x11, 0x5D, 0xBE, 0xD8, 0x3B, 0xF4,
    0xB8,
];
const GUID_PAGE83: [u8; 16] = [
    0xAB, 0x12, 0xCA, 0xBE, 0xE6, 0xB2, 0x23, 0x45, 0x93, 0xEF, 0xC3, 0x09, 0xE0, 0x00, 0xC7,
    0x46,
];
const GUID_LOGICAL_SECTOR: [u8; 16] = [
    0x1D, 0xBF, 0x41, 0x81, 0x6F, 0xA9, 0x09, 0x47, 0xBA, 0x47, 0xF2, 0x33, 0xA8, 0xFA, 0xAB,
    0x5F,
];
const GUID_PHYSICAL_SECTOR: [u8; 16] = [
    0xC7, 0x48, 0xA3, 0xCD, 0x5D, 0x44, 0x71, 0x44, 0x9C, 0xC9, 0xE9, 0x88, 0x52, 0x51, 0xC5,
    0x56,
];
const GUID_PARENT_LOCATOR: [u8; 16] = [
    0x2D, 0x5F, 0xD3, 0xA8, 0x0B, 0xB3, 0x4D, 0x45, 0xAB, 0xF7, 0xD3, 0xD8, 0x48, 0x34, 0xAB,
    0x0C,
];

// ---------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------

fn fixture(name: &str, bytes: &[u8]) -> (tempfile::TempDir, PathBuf) {
    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = directory.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (directory, path)
}

fn open_archive(name: &str, bytes: &[u8]) -> (tempfile::TempDir, Box<dyn Archive>) {
    let (directory, path) = fixture(name, bytes);
    let archive = open(&path, OpenOptions::default()).expect("an archive");
    (directory, archive)
}

fn extract(archive: &mut Box<dyn Archive>, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("the member");
    bytes
}

fn extract_range(archive: &mut Box<dyn Archive>, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("the range");
    bytes
}

fn push_u32(out: &mut Vec<u8>, value: u32) {
    out.extend_from_slice(&value.to_le_bytes());
}

fn push_u64(out: &mut Vec<u8>, value: u64) {
    out.extend_from_slice(&value.to_le_bytes());
}

fn pattern(tag: u8, size: usize) -> Vec<u8> {
    let mut bytes = vec![0u8; size];
    for (index, byte) in bytes.iter_mut().enumerate() {
        *byte = (index as u32).wrapping_mul(31).wrapping_add(u32::from(tag)) as u8;
    }
    bytes
}

/// CRC-32C (Castagnoli), the checksum VHDX headers and region tables carry.
fn crc32c(bytes: &[u8]) -> u32 {
    const POLY: u32 = 0x82F6_3B78;
    let mut crc = 0xFFFF_FFFFu32;
    for &byte in bytes {
        crc ^= u32::from(byte);
        for _ in 0..8 {
            crc = if crc & 1 != 0 {
                (crc >> 1) ^ POLY
            } else {
                crc >> 1
            };
        }
    }
    !crc
}

fn set_checksum(block: &mut [u8], at: usize) {
    block[at..at + 4].fill(0);
    let value = crc32c(block);
    block[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

enum BlockSpec {
    /// A BAT entry carrying only a block state, with no file offset.
    State(u64),
    /// A fully present payload block whose bytes fill a whole block.
    Present(Vec<u8>),
    /// A partially present payload block and the logical sectors its bitmap marks present.
    Partial { data: Vec<u8>, present: Vec<u64> },
}

struct VhdxSpec {
    disk_size: u64,
    block_size: u32,
    logical_sector: u32,
    physical_sector: u32,
    flags: u32,
    blocks: Vec<BlockSpec>,
}

fn write_header(file: &mut [u8], at: usize, sequence: u64) {
    let block = &mut file[at..at + 0x1000];
    block[..4].copy_from_slice(b"head");
    block[8..16].copy_from_slice(&sequence.to_le_bytes());
    block[16..32].fill(0x11);
    block[32..48].fill(0x22);
    // log_guid stays zero: the reserved log region exists but holds no unreplayed entries.
    block[64..66].copy_from_slice(&0u16.to_le_bytes()); // log version
    block[66..68].copy_from_slice(&1u16.to_le_bytes()); // format version
    block[68..72].copy_from_slice(&(MIB as u32).to_le_bytes()); // log length
    block[72..80].copy_from_slice(&MIB.to_le_bytes()); // log offset
    set_checksum(block, 4);
}

fn write_region_tables(file: &mut [u8], bat_at: u64, bat_len: u64, metadata_at: u64, metadata_len: u64) {
    let mut table = vec![0u8; 64 * 1024];
    table[..4].copy_from_slice(b"regi");
    table[8..12].copy_from_slice(&2u32.to_le_bytes());
    let entries = [
        (GUID_BAT, bat_at, bat_len as u32),
        (GUID_METADATA, metadata_at, metadata_len as u32),
    ];
    for (index, (guid, offset, len)) in entries.iter().enumerate() {
        let at = 16 + index * 32;
        table[at..at + 16].copy_from_slice(guid);
        table[at + 16..at + 24].copy_from_slice(&offset.to_le_bytes());
        table[at + 24..at + 28].copy_from_slice(&len.to_le_bytes());
        table[at + 28..at + 32].copy_from_slice(&1u32.to_le_bytes());
    }
    set_checksum(&mut table, 4);
    file[0x30000..0x30000 + table.len()].copy_from_slice(&table);
    file[0x40000..0x40000 + table.len()].copy_from_slice(&table);
}

fn write_metadata(file: &mut [u8], spec: &VhdxSpec) {
    let mut items: Vec<([u8; 16], Vec<u8>)> = Vec::new();

    let mut parameters = Vec::new();
    push_u32(&mut parameters, spec.block_size);
    push_u32(&mut parameters, spec.flags);
    items.push((GUID_FILE_PARAMETERS, parameters));

    let mut size = Vec::new();
    push_u64(&mut size, spec.disk_size);
    items.push((GUID_VIRTUAL_SIZE, size));

    items.push((GUID_PAGE83, vec![0x33u8; 16]));

    let mut logical = Vec::new();
    push_u32(&mut logical, spec.logical_sector);
    items.push((GUID_LOGICAL_SECTOR, logical));

    let mut physical = Vec::new();
    push_u32(&mut physical, spec.physical_sector);
    items.push((GUID_PHYSICAL_SECTOR, physical));

    if spec.flags & 0x02 != 0 {
        items.push((GUID_PARENT_LOCATOR, vec![0u8; 32]));
    }

    let mut metadata = vec![0u8; MIB as usize];
    metadata[..8].copy_from_slice(b"metadata");
    metadata[10..12].copy_from_slice(&(items.len() as u16).to_le_bytes());
    let mut data_at = 0x10000u32;
    for (index, (guid, data)) in items.iter().enumerate() {
        let at = 32 + index * 32;
        metadata[at..at + 16].copy_from_slice(guid);
        metadata[at + 16..at + 20].copy_from_slice(&data_at.to_le_bytes());
        metadata[at + 20..at + 24].copy_from_slice(&(data.len() as u32).to_le_bytes());
        metadata[at + 24..at + 28].copy_from_slice(&0x6u32.to_le_bytes());
        let start = data_at as usize;
        metadata[start..start + data.len()].copy_from_slice(data);
        data_at = (data_at + data.len() as u32 + 7) & !7;
    }
    file[METADATA_AT as usize..METADATA_AT as usize + metadata.len()]
        .copy_from_slice(&metadata);
}

fn build_vhdx(spec: &VhdxSpec) -> Vec<u8> {
    let block_size = u64::from(spec.block_size);
    let sector = u64::from(spec.logical_sector);
    let chunk_ratio = ((1u64 << 23) * sector) / block_size;
    let data_blocks = spec.disk_size.div_ceil(block_size);
    let payload_entries = data_blocks + (data_blocks - 1) / chunk_ratio;
    let mut max_entry = payload_entries;
    for (index, block) in spec.blocks.iter().enumerate() {
        if matches!(block, BlockSpec::Partial { .. }) {
            let index = index as u64;
            let bitmap_index =
                (index / chunk_ratio) * (chunk_ratio + 1) + chunk_ratio;
            max_entry = max_entry.max(bitmap_index + 1);
        }
    }
    let bat_len = ((max_entry * 8).div_ceil(MIB)).max(1) * MIB;
    let bat_at = METADATA_AT + MIB;
    let data_start = bat_at + bat_len;
    let mut bat = vec![0u64; (bat_len / 8) as usize];
    let mut file = vec![0u8; data_start as usize];
    let mut cursor = data_start;

    for (index, block) in spec.blocks.iter().enumerate() {
        let index = index as u64;
        let bat_index = (index + index / chunk_ratio) as usize;
        match block {
            BlockSpec::State(state) => {
                assert!(*state <= 7);
                bat[bat_index] = *state;
            }
            BlockSpec::Present(data) => {
                assert_eq!(data.len() as u64, block_size);
                let offset = cursor;
                cursor += block_size;
                file.extend_from_slice(data);
                bat[bat_index] = ((offset >> 20) << 20) | 6;
            }
            BlockSpec::Partial { data, present } => {
                assert_eq!(data.len() as u64, block_size);
                let offset = cursor;
                cursor += block_size;
                file.extend_from_slice(data);
                bat[bat_index] = ((offset >> 20) << 20) | 7;

                let bitmap_at = cursor;
                cursor += MIB;
                let chunk = index / chunk_ratio;
                let bitmap_index =
                    (chunk * (chunk_ratio + 1) + chunk_ratio) as usize;
                bat[bitmap_index] = ((bitmap_at >> 20) << 20) | 6;

                let in_chunk = index % chunk_ratio;
                let bitmap_size = block_size / (8 * sector);
                let mut bitmap = vec![0u8; MIB as usize];
                let slice_start = (in_chunk * bitmap_size) as usize;
                for &present_sector in present {
                    let sector_index = present_sector as usize;
                    assert!(sector_index < (block_size / sector) as usize);
                    bitmap[slice_start + sector_index / 8] |= 1 << (sector_index % 8);
                }
                file.extend_from_slice(&bitmap);
            }
        }
    }
    assert_eq!(file.len() as u64, cursor);

    file[..8].copy_from_slice(b"vhdxfile");
    write_header(&mut file, 0x10000, 1);
    write_header(&mut file, 0x20000, 2);
    write_region_tables(&mut file, bat_at, bat_len, METADATA_AT, MIB);
    write_metadata(&mut file, spec);

    let bat_start = bat_at as usize;
    for (index, entry) in bat.iter().enumerate() {
        let at = bat_start + index * 8;
        file[at..at + 8].copy_from_slice(&entry.to_le_bytes());
    }
    file
}

fn fixed_spec(data: Vec<u8>) -> VhdxSpec {
    VhdxSpec {
        disk_size: MIB,
        block_size: 1 << 20,
        logical_sector: 512,
        physical_sector: 512,
        flags: 1,
        blocks: vec![BlockSpec::Present(data)],
    }
}

fn expect_damaged(name: &str, bytes: &[u8]) -> Error {
    let (_directory, path) = fixture(name, bytes);
    let error = open(&path, OpenOptions::default())
        .err()
        .unwrap_or_else(|| panic!("{name} should be damaged"));
    assert!(
        matches!(error, Error::Damaged(_)),
        "{name}: expected damage, got {error:?}"
    );
    error
}

// ---------------------------------------------------------------------------------------------
// VHDX
// ---------------------------------------------------------------------------------------------

#[test]
fn a_fixed_vhdx_streams_its_disk_and_ranges() {
    let data = pattern(0x11, MIB as usize);
    let bytes = build_vhdx(&fixed_spec(data.clone()));
    let (_directory, path) = fixture("fixed.vhdx", &bytes);
    assert_eq!(yafm_archive::detect(&path).expect("a format"), Format::Vhdx);
    let mut archive = open(&path, OpenOptions::default()).expect("an archive");

    assert_eq!(archive.format(), Format::Vhdx);
    let entries = archive.entries().to_vec();
    assert_eq!(entries.len(), 1);
    assert_eq!(entries[0].name, "disk.raw");
    assert_eq!(entries[0].size, MIB);
    assert_eq!(entries[0].method, Method::Store);

    assert_eq!(extract(&mut archive, 0), data);
    assert_eq!(extract_range(&mut archive, 0, 1000, 32), &data[1000..1032]);
    assert_eq!(
        extract_range(&mut archive, 0, MIB - 8, 64),
        &data[MIB as usize - 8..]
    );
    assert!(extract_range(&mut archive, 0, MIB, 10).is_empty());
}

#[test]
fn a_dynamic_vhdx_resolves_its_bat_states_and_cross_block_range() {
    let disk_size = 6 * MIB;
    let first = pattern(0x20, MIB as usize);
    let last = pattern(0x60, MIB as usize);
    let bytes = build_vhdx(&VhdxSpec {
        disk_size,
        block_size: 1 << 20,
        logical_sector: 512,
        physical_sector: 4096,
        flags: 0,
        blocks: vec![
            BlockSpec::Present(first.clone()),
            BlockSpec::State(0), // NOT_PRESENT
            BlockSpec::State(1), // UNDEFINED
            BlockSpec::State(2), // ZERO
            BlockSpec::State(3), // UNMAPPED
            BlockSpec::Present(last.clone()),
        ],
    });
    let (_directory, mut archive) = open_archive("dynamic.vhdx", &bytes);
    assert_eq!(archive.entries()[0].size, disk_size);

    let mut expected = vec![0u8; disk_size as usize];
    expected[..MIB as usize].copy_from_slice(&first);
    let last_at = (5 * MIB) as usize;
    expected[last_at..last_at + MIB as usize].copy_from_slice(&last);
    assert_eq!(extract(&mut archive, 0), expected);

    // A range crossing from the allocated first block into the unallocated second one.
    let mut crossing = first[MIB as usize - 4..].to_vec();
    crossing.extend_from_slice(&[0u8; 4]);
    assert_eq!(extract_range(&mut archive, 0, MIB - 4, 8), crossing);

    // A range crossing from an unmapped block into the allocated last one.
    let mut crossing = vec![0u8; 4];
    crossing.extend_from_slice(&last[..4]);
    assert_eq!(extract_range(&mut archive, 0, 5 * MIB - 4, 8), crossing);
}

#[test]
fn a_vhdx_with_4096_byte_sectors_reads_its_blocks() {
    let data = pattern(0x44, MIB as usize);
    let bytes = build_vhdx(&VhdxSpec {
        disk_size: 2 * MIB,
        block_size: 1 << 20,
        logical_sector: 4096,
        physical_sector: 4096,
        flags: 0,
        blocks: vec![BlockSpec::Present(data.clone()), BlockSpec::State(2)],
    });
    let (_directory, mut archive) = open_archive("sectors.vhdx", &bytes);
    assert_eq!(archive.entries()[0].size, 2 * MIB);

    let image = extract(&mut archive, 0);
    assert_eq!(&image[..MIB as usize], &data);
    assert!(image[MIB as usize..].iter().all(|byte| *byte == 0));
    assert_eq!(extract_range(&mut archive, 0, MIB - 512, 1024), {
        let mut bytes = data[MIB as usize - 512..].to_vec();
        bytes.extend_from_slice(&[0u8; 512]);
        bytes
    });
}

#[test]
fn a_partially_present_vhdx_block_honours_its_sector_bitmap() {
    let data = pattern(0x77, MIB as usize);
    let present = vec![0u64, 5, 8, 2047];
    let bytes = build_vhdx(&VhdxSpec {
        disk_size: MIB,
        block_size: 1 << 20,
        logical_sector: 512,
        physical_sector: 512,
        flags: 0,
        blocks: vec![BlockSpec::Partial {
            data: data.clone(),
            present: present.clone(),
        }],
    });
    let (_directory, mut archive) = open_archive("partial.vhdx", &bytes);
    assert_eq!(archive.entries()[0].size, MIB);

    let mut expected = vec![0u8; MIB as usize];
    for sector in &present {
        let start = (*sector * 512) as usize;
        expected[start..start + 512].copy_from_slice(&data[start..start + 512]);
    }
    assert_eq!(extract(&mut archive, 0), expected);

    assert_eq!(extract_range(&mut archive, 0, 5 * 512, 512), &expected[5 * 512..6 * 512]);
    // Sector 8 sits at bit 0 of the second bitmap byte, the rest of the byte being sector 9..15.
    assert_eq!(extract_range(&mut archive, 0, 8 * 512, 512), &expected[8 * 512..9 * 512]);
    assert!(extract_range(&mut archive, 0, 1 * 512, 512)
        .iter()
        .all(|byte| *byte == 0));
    // A range crossing a present sector into an absent one.
    let mut crossing = data[5 * 512 + 256..6 * 512].to_vec();
    crossing.extend_from_slice(&[0u8; 256]);
    assert_eq!(extract_range(&mut archive, 0, 5 * 512 + 256, 512), crossing);
}

#[test]
fn a_differencing_vhdx_is_refused_with_a_reason() {
    let bytes = build_vhdx(&VhdxSpec {
        disk_size: MIB,
        block_size: 1 << 20,
        logical_sector: 512,
        physical_sector: 512,
        flags: 2,
        blocks: vec![BlockSpec::State(0)],
    });
    let (_directory, path) = fixture("diff.vhdx", &bytes);
    let error = open(&path, OpenOptions::default())
        .err()
        .expect("a differencing image is refused");
    match error {
        Error::Unsupported(reason) => assert!(reason.contains("differencing"), "{reason}"),
        other => panic!("a differencing VHDX is unsupported, got {other:?}"),
    }
}

#[test]
fn a_dirty_log_vhdx_is_refused_with_a_reason() {
    let data = pattern(0x12, MIB as usize);
    let mut bytes = build_vhdx(&fixed_spec(data));
    for at in [0x10000usize, 0x20000usize] {
        let block = &mut bytes[at..at + 0x1000];
        block[48] = 1; // a non-zero log GUID
        set_checksum(block, 4);
    }
    let (_directory, path) = fixture("dirty.vhdx", &bytes);
    let error = open(&path, OpenOptions::default())
        .err()
        .expect("a dirty log is refused");
    match error {
        Error::Unsupported(reason) => assert!(reason.contains("log"), "{reason}"),
        other => panic!("a dirty-log VHDX is unsupported, got {other:?}"),
    }
}

#[test]
fn a_vhdx_falls_back_to_its_second_header_and_region_table() {
    let data = pattern(0x33, MIB as usize);
    let mut bytes = build_vhdx(&fixed_spec(data.clone()));
    // Damage header 2 (header 1 valid) and region table 1 (the backup valid).
    bytes[0x20004] ^= 0xFF;
    bytes[0x30004] ^= 0xFF;
    let (_directory, mut archive) = open_archive("backup.vhdx", &bytes);
    assert_eq!(extract(&mut archive, 0), data);
}

#[test]
fn damaged_vhdx_metadata_bat_and_headers_are_reported() {
    let good = build_vhdx(&fixed_spec(pattern(0x55, MIB as usize)));

    expect_damaged("short.vhdx", b"vhdxfile\0\0\0\0");

    let mut truncated = good.clone();
    truncated.truncate((METADATA_AT + 1024) as usize);
    expect_damaged("truncated.vhdx", &truncated);

    let mut bad_metadata = good.clone();
    bad_metadata[METADATA_AT as usize] ^= 0xFF;
    expect_damaged("bad-metadata.vhdx", &bad_metadata);

    // The first metadata item's offset now points past the end of the metadata region.
    let mut bad_item_offset = good.clone();
    let offset_at = (METADATA_AT + 32 + 16) as usize;
    bad_item_offset[offset_at..offset_at + 4]
        .copy_from_slice(&(2 * MIB as u32).to_le_bytes());
    expect_damaged("bad-item-offset.vhdx", &bad_item_offset);

    // The file parameters item claims to be four bytes long instead of eight.
    let mut bad_item_len = good.clone();
    let len_at = (METADATA_AT + 32 + 20) as usize;
    bad_item_len[len_at..len_at + 4].copy_from_slice(&4u32.to_le_bytes());
    expect_damaged("bad-item-length.vhdx", &bad_item_len);

    let mut bad_headers = good.clone();
    bad_headers[0x10004] ^= 0xFF;
    bad_headers[0x20004] ^= 0xFF;
    expect_damaged("bad-headers.vhdx", &bad_headers);

    let mut bad_regions = good.clone();
    bad_regions[0x30004] ^= 0xFF;
    bad_regions[0x40004] ^= 0xFF;
    expect_damaged("bad-regions.vhdx", &bad_regions);

    // A BAT entry that points its fully present block past the end of the file.
    let mut bad_bat = good.clone();
    let entry = (1000u64 << 20) | 6;
    bad_bat[BAT_AT as usize..BAT_AT as usize + 8].copy_from_slice(&entry.to_le_bytes());
    let (_directory, path) = fixture("bad-bat.vhdx", &bad_bat);
    let mut archive = open(&path, OpenOptions::default()).expect("opens before reading the block");
    let error = archive
        .extract(0, &mut Vec::new())
        .expect_err("a BAT entry past the end of the file is damaged");
    assert!(matches!(error, Error::Damaged(_)), "{error:?}");

    // A BAT entry with an unknown block state.
    let mut bad_state = good.clone();
    bad_state[BAT_AT as usize..BAT_AT as usize + 8].copy_from_slice(&4u64.to_le_bytes());
    let (_directory, path) = fixture("bad-state.vhdx", &bad_state);
    let mut archive = open(&path, OpenOptions::default()).expect("opens before reading the block");
    let error = archive
        .extract_range(0, 0, 16, &mut Vec::new())
        .expect_err("an unknown block state is damaged");
    assert!(matches!(error, Error::Damaged(_)), "{error:?}");

    // A BAT entry whose fully present block points into the metadata region.
    let mut bad_overlap = good.clone();
    let entry = ((METADATA_AT >> 20) << 20) | 6;
    bad_overlap[BAT_AT as usize..BAT_AT as usize + 8].copy_from_slice(&entry.to_le_bytes());
    let (_directory, path) = fixture("bad-overlap.vhdx", &bad_overlap);
    let mut archive = open(&path, OpenOptions::default()).expect("opens before reading the block");
    let error = archive
        .extract_range(0, 0, 16, &mut Vec::new())
        .expect_err("a block overlapping metadata is damaged");
    assert!(matches!(error, Error::Damaged(_)), "{error:?}");
}

#[test]
fn the_vhdx_checksum_matches_a_known_crc32c_vector() {
    assert_eq!(crc32c(b"123456789"), 0xE306_9283);
}
