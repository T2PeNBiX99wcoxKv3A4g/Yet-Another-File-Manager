//! Partition-table containers: GPT, MBR and APM.
//!
//! The fixtures are assembled by hand, one per layout, so the tests exercise the parsers without
//! depending on a disk-image writer or an external tool. Each fixture has real partition payloads
//! so extraction and ranged extraction can be checked against the bytes the table points at.

use std::fs;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

fn write(dir: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.path().join(name);
    fs::write(&path, bytes).expect("the fixture is written");
    path
}

fn open_error(path: &std::path::Path) -> Error {
    match open(path, OpenOptions::default()) {
        Ok(_) => panic!("{} should not open", path.display()),
        Err(error) => error,
    }
}

fn extract(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("the member reads");
    out
}

/// The standard CRC-32 (IEEE), written out so the fixtures do not share the reader's checksum
/// implementation.
fn crc32(bytes: &[u8]) -> u32 {
    let mut crc = 0xFFFF_FFFFu32;
    for &byte in bytes {
        crc ^= u32::from(byte);
        for _ in 0..8 {
            crc = if crc & 1 != 0 {
                (crc >> 1) ^ 0xEDB8_8320
            } else {
                crc >> 1
            };
        }
    }
    !crc
}

fn put_le32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

fn put_le64(bytes: &mut [u8], at: usize, value: u64) {
    bytes[at..at + 8].copy_from_slice(&value.to_le_bytes());
}

fn put_be32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_be_bytes());
}

// ---------------------------------------------------------------------------------------------
// GPT
// ---------------------------------------------------------------------------------------------

const SECTOR: usize = 512;
const GPT_ENTRIES_LBA: u64 = 2;
const GPT_ENTRY_COUNT: usize = 8;
const GPT_LAST_SECTOR: usize = 127;

/// `af3dc60f-8384-7247-8e79-3d69d8477de4` (Linux filesystem) in on-disk mixed-endian order.
const GPT_TYPE_LINUX: [u8; 16] = [
    0xAF, 0x3D, 0xC6, 0x0F, 0x83, 0x84, 0x72, 0x47, 0x8E, 0x79, 0x3D, 0x69, 0xD8, 0x47, 0x7D,
    0xE4,
];
/// `a2a0d0eb-e5b9-3344-87c0-68b6b72699c7` (Microsoft basic data).
const GPT_TYPE_BASIC: [u8; 16] = [
    0xA2, 0xA0, 0xD0, 0xEB, 0xE5, 0xB9, 0x33, 0x44, 0x87, 0xC0, 0x68, 0xB6, 0xB7, 0x26, 0x99,
    0xC7,
];

fn gpt_fixture() -> Vec<u8> {
    gpt_with_entry_size(128)
}

fn set_gpt_entry(
    entries: &mut [u8],
    entry_size: usize,
    index: usize,
    kind: [u8; 16],
    first: u64,
    last: u64,
) {
    let at = index * entry_size;
    let entry = &mut entries[at..at + entry_size];
    entry[..16].copy_from_slice(&kind);
    for (offset, byte) in entry[16..32].iter_mut().enumerate() {
        *byte = (index * 16 + offset + 1) as u8;
    }
    put_le64(entry, 32, first);
    put_le64(entry, 40, last);
}

fn gpt_with_entry_size(entry_size: usize) -> Vec<u8> {
    let mut disk = vec![0u8; (GPT_LAST_SECTOR + 1) * SECTOR];

    // Protective MBR: its 0xEE entry and boot signature make the MBR check fail here only because
    // the GPT signature is checked first.
    disk[446 + 4] = 0xEE;
    put_le32(&mut disk, 446 + 8, 1);
    put_le32(&mut disk, 446 + 12, GPT_LAST_SECTOR as u32);
    disk[510] = 0x55;
    disk[511] = 0xAA;

    let mut entries = vec![0u8; GPT_ENTRY_COUNT * entry_size];
    set_gpt_entry(&mut entries, entry_size, 0, GPT_TYPE_LINUX, 20, 29);
    set_gpt_entry(&mut entries, entry_size, 3, GPT_TYPE_BASIC, 40, 44);

    let mut header = vec![0u8; 92];
    header[..8].copy_from_slice(b"EFI PART");
    put_le32(&mut header, 8, 0x0001_0000);
    put_le32(&mut header, 12, 92);
    put_le64(&mut header, 24, 1);
    put_le64(&mut header, 32, GPT_LAST_SECTOR as u64);
    put_le64(&mut header, 40, 8);
    put_le64(&mut header, 48, (GPT_LAST_SECTOR - 8) as u64);
    header[56..72].copy_from_slice(&[0xA5; 16]);
    put_le64(&mut header, 72, GPT_ENTRIES_LBA);
    put_le32(&mut header, 80, GPT_ENTRY_COUNT as u32);
    put_le32(&mut header, 84, entry_size as u32);
    put_le32(&mut header, 88, crc32(&entries));
    let header_crc = crc32(&header);
    put_le32(&mut header, 16, header_crc);

    let entries_at = GPT_ENTRIES_LBA as usize * SECTOR;
    disk[512..512 + 92].copy_from_slice(&header);
    disk[entries_at..entries_at + entries.len()].copy_from_slice(&entries);
    // The backup header's own contents are not parsed, but its sector has to exist in the file.
    disk[GPT_LAST_SECTOR * SECTOR..GPT_LAST_SECTOR * SECTOR + 92].copy_from_slice(&header);

    disk[20 * SECTOR..30 * SECTOR].fill(0x11);
    disk[40 * SECTOR..45 * SECTOR].fill(0x22);
    disk
}

/// Recomputes the entry-array and header checksums after a test has edited a GPT fixture.
fn rechecksum_gpt(disk: &mut [u8], entry_size: usize) {
    let entries_at = GPT_ENTRIES_LBA as usize * SECTOR;
    let len = GPT_ENTRY_COUNT * entry_size;
    let entries_crc = crc32(&disk[entries_at..entries_at + len]);
    put_le32(disk, 512 + 88, entries_crc);
    put_le32(disk, 512 + 16, 0);
    let header_crc = crc32(&disk[512..512 + 92]);
    put_le32(disk, 512 + 16, header_crc);
}

#[test]
fn a_gpt_lists_extractable_raw_partitions() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "disk.bin", &gpt_fixture());
    assert_eq!(detect(&path).expect("a format"), Format::Gpt);

    let mut archive = open(&path, OpenOptions::default()).expect("the GPT opens");
    assert_eq!(archive.format(), Format::Gpt);
    let entries = archive.entries();
    assert_eq!(entries.len(), 2);
    for (index, (name, size)) in [("0.img", 5120u64), ("1.img", 2560u64)]
        .iter()
        .enumerate()
    {
        let entry = &entries[index];
        assert_eq!(entry.index, index);
        assert_eq!(entry.name, *name);
        assert_eq!(entry.size, *size);
        assert_eq!(entry.compressed, *size);
        assert_eq!(entry.crc32, 0);
        assert_eq!(entry.method, Method::Store);
        assert!(!entry.is_directory);
        assert!(!entry.encrypted);
    }

    assert_eq!(extract(&mut *archive, 0), vec![0x11; 5120]);
    assert_eq!(extract(&mut *archive, 1), vec![0x22; 2560]);

    let mut slice = Vec::new();
    archive
        .extract_range(0, 100, 200, &mut slice)
        .expect("a range reads");
    assert_eq!(slice, vec![0x11; 200]);

    let mut tail = Vec::new();
    archive
        .extract_range(0, 5000, 1000, &mut tail)
        .expect("a range clamps at the end");
    assert_eq!(tail, vec![0x11; 120]);

    let mut empty = Vec::new();
    archive
        .extract_range(0, 5120, 10, &mut empty)
        .expect("a range past the end is empty");
    assert!(empty.is_empty());

    let mut bad = Vec::new();
    assert!(archive.extract(2, &mut bad).is_err());
}

#[test]
fn gpt_entries_are_read_at_their_declared_stride() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "disk.bin", &gpt_with_entry_size(256));
    let mut archive = open(&path, OpenOptions::default()).expect("the GPT opens");
    assert_eq!(archive.entries().len(), 2);
    assert_eq!(archive.entries()[0].size, 5120);
    assert_eq!(archive.entries()[1].size, 2560);
    assert_eq!(extract(&mut *archive, 1), vec![0x22; 2560]);
}

#[test]
fn a_damaged_gpt_is_refused() {
    let dir = tempfile::tempdir().expect("a temporary folder");

    // A bad header checksum.
    let mut bytes = gpt_fixture();
    bytes[512 + 20] ^= 0x01;
    let path = write(&dir, "header-crc.bin", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    // A bad entry-array checksum.
    let mut bytes = gpt_fixture();
    bytes[GPT_ENTRIES_LBA as usize * SECTOR + 16] ^= 0x01;
    let path = write(&dir, "entries-crc.bin", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    // A partition whose last LBA lies past the end of the file.
    let mut bytes = gpt_fixture();
    let first_entry = GPT_ENTRIES_LBA as usize * SECTOR;
    put_le64(&mut bytes, first_entry + 40, 999);
    rechecksum_gpt(&mut bytes, 128);
    let path = write(&dir, "past-end.bin", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    // A truncated image whose backup header is gone.
    let bytes = gpt_fixture();
    let path = write(&dir, "truncated.bin", &bytes[..30 * SECTOR]);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    // Too short to hold the header at all, but named as a GPT.
    let path = write(&dir, "tiny.gpt", &bytes[..512]);
    assert!(matches!(open_error(&path), Error::Damaged(_)));
}

// ---------------------------------------------------------------------------------------------
// MBR
// ---------------------------------------------------------------------------------------------

fn set_mbr_entry(disk: &mut [u8], slot: usize, boot: u8, kind: u8, start: u32, count: u32) {
    let at = 446 + slot * 16;
    disk[at] = boot;
    disk[at + 4] = kind;
    put_le32(disk, at + 8, start);
    put_le32(disk, at + 12, count);
}

fn mbr_fixture() -> Vec<u8> {
    let mut disk = vec![0u8; 30 * SECTOR];
    set_mbr_entry(&mut disk, 0, 0x80, 0x83, 1, 4);
    set_mbr_entry(&mut disk, 2, 0x00, 0x0C, 5, 3);
    disk[510] = 0x55;
    disk[511] = 0xAA;
    disk[SECTOR..5 * SECTOR].fill(0xA1);
    disk[5 * SECTOR..8 * SECTOR].fill(0xB2);
    disk
}

#[test]
fn an_mbr_lists_extractable_raw_partitions() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "disk.bin", &mbr_fixture());
    assert_eq!(detect(&path).expect("a format"), Format::Mbr);

    let mut archive = open(&path, OpenOptions::default()).expect("the MBR opens");
    assert_eq!(archive.format(), Format::Mbr);
    let entries = archive.entries();
    assert_eq!(entries.len(), 2);
    assert_eq!(entries[0].name, "0.img");
    assert_eq!(entries[0].size, 2048);
    assert_eq!(entries[0].compressed, 2048);
    assert_eq!(entries[0].method, Method::Store);
    assert!(!entries[0].is_directory);
    assert_eq!(entries[1].name, "1.img");
    assert_eq!(entries[1].size, 1536);
    assert_eq!(entries[1].compressed, 1536);

    assert_eq!(extract(&mut *archive, 0), vec![0xA1; 2048]);
    assert_eq!(extract(&mut *archive, 1), vec![0xB2; 1536]);

    let mut slice = Vec::new();
    archive
        .extract_range(1, 100, 20, &mut slice)
        .expect("a range reads");
    assert_eq!(slice, vec![0xB2; 20]);

    let mut tail = Vec::new();
    archive
        .extract_range(1, 1500, 100, &mut tail)
        .expect("a range clamps at the end");
    assert_eq!(tail, vec![0xB2; 36]);
}

#[test]
fn an_mbr_partition_past_the_file_end_is_refused() {
    let dir = tempfile::tempdir().expect("a temporary folder");

    let mut bytes = mbr_fixture();
    set_mbr_entry(&mut bytes, 0, 0x80, 0x83, 1, 40);
    let path = write(&dir, "past-end.bin", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Mbr);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let bytes = mbr_fixture();
    let path = write(&dir, "truncated.bin", &bytes[..SECTOR]);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let path = write(&dir, "tiny.mbr", &bytes[..100]);
    assert!(matches!(open_error(&path), Error::Damaged(_)));
}

#[test]
fn a_boot_signature_alone_is_not_an_mbr() {
    let dir = tempfile::tempdir().expect("a temporary folder");

    let mut boot = vec![0u8; 1024];
    boot[510] = 0x55;
    boot[511] = 0xAA;
    let path = write(&dir, "boot.bin", &boot);
    assert_eq!(detect(&path).expect("a format"), Format::Unknown("boot.bin".into()));

    // Plausible geometry, but a boot flag that is neither 0x00 nor 0x80.
    let mut bad_flag = boot.clone();
    set_mbr_entry(&mut bad_flag, 0, 0x7F, 0x83, 1, 1);
    let path = write(&dir, "bad-flag.bin", &bad_flag);
    assert_eq!(
        detect(&path).expect("a format"),
        Format::Unknown("bad-flag.bin".into())
    );

    // A typed entry with a zero extent is not a partition table either.
    let mut empty_extent = boot.clone();
    set_mbr_entry(&mut empty_extent, 0, 0x00, 0x83, 0, 0);
    let path = write(&dir, "empty-extent.bin", &empty_extent);
    assert_eq!(
        detect(&path).expect("a format"),
        Format::Unknown("empty-extent.bin".into())
    );
}

// ---------------------------------------------------------------------------------------------
// APM
// ---------------------------------------------------------------------------------------------

fn apm_entry(count: u32, start: u32, blocks: u32, name: &str, kind: &str) -> [u8; 512] {
    let mut entry = [0u8; 512];
    entry[..2].copy_from_slice(b"PM");
    put_be32(&mut entry, 4, count);
    put_be32(&mut entry, 8, start);
    put_be32(&mut entry, 12, blocks);
    entry[16..16 + name.len()].copy_from_slice(name.as_bytes());
    entry[48..48 + kind.len()].copy_from_slice(kind.as_bytes());
    put_be32(&mut entry, 84, blocks);
    put_be32(&mut entry, 88, 0x33);
    entry
}

fn apm_fixture(block: usize) -> Vec<u8> {
    const BLOCKS: usize = 30;
    let mut disk = vec![0u8; BLOCKS * block];
    disk[..2].copy_from_slice(b"ER");
    disk[2..4].copy_from_slice(&(block as u16).to_be_bytes());
    put_be32(&mut disk, 4, BLOCKS as u32);

    let entries = [
        apm_entry(5, 1, 5, "Apple", "Apple_partition_map"),
        apm_entry(5, 6, 4, "first", "Apple_HFS"),
        // An entry whose type is all zeros is unused and skipped.
        apm_entry(5, 10, 4, "unused", ""),
        apm_entry(5, 14, 4, "second", "Apple_Unspecified"),
        // An entry whose map count is zero is unused and skipped too.
        apm_entry(0, 18, 4, "free", "Apple_Free"),
    ];
    for (index, entry) in entries.iter().enumerate() {
        let at = (index + 1) * block;
        disk[at..at + 512].copy_from_slice(entry);
    }

    for (start, count, fill) in [(6, 4, 0x30u8), (14, 4, 0x40)] {
        disk[start * block..(start + count) * block].fill(fill);
    }
    disk
}

fn assert_apm_open(block: usize, expected: [(u64, u8); 3]) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "disk.bin", &apm_fixture(block));
    assert_eq!(detect(&path).expect("a format"), Format::Apm);

    let mut archive = open(&path, OpenOptions::default()).expect("the APM opens");
    assert_eq!(archive.format(), Format::Apm);
    let entries = archive.entries();
    assert_eq!(entries.len(), 3);
    for (index, (size, _)) in expected.iter().enumerate() {
        let entry = &entries[index];
        assert_eq!(entry.index, index);
        assert_eq!(entry.name, format!("{index}.img"));
        assert_eq!(entry.size, *size);
        assert_eq!(entry.compressed, *size);
        assert_eq!(entry.method, Method::Store);
        assert!(!entry.is_directory);
        assert!(!entry.encrypted);
    }

    // The first member is the partition map itself, starting at block 1.
    let map = extract(&mut *archive, 0);
    assert_eq!(map.len() as u64, expected[0].0);
    assert_eq!(&map[..2], b"PM");

    for (index, (_, fill)) in expected.iter().enumerate().skip(1) {
        let bytes = extract(&mut *archive, index);
        assert_eq!(bytes.len() as u64, expected[index].0);
        assert!(bytes.iter().all(|&byte| byte == *fill));
    }

    let mut slice = Vec::new();
    archive
        .extract_range(1, 100, 50, &mut slice)
        .expect("a range reads");
    assert_eq!(slice, vec![expected[1].1; 50]);

    let mut tail = Vec::new();
    let end = expected[1].0;
    archive
        .extract_range(1, end - 10, 100, &mut tail)
        .expect("a range clamps at the end");
    assert_eq!(tail, vec![expected[1].1; 10]);
}

#[test]
fn an_apm_lists_extractable_raw_partitions() {
    assert_apm_open(
        512,
        [(5 * 512, 0x00), (4 * 512, 0x30), (4 * 512, 0x40)],
    );
}

#[test]
fn an_apm_with_2048_byte_blocks_is_read_in_its_own_blocks() {
    assert_apm_open(
        2048,
        [(5 * 2048, 0x00), (4 * 2048, 0x30), (4 * 2048, 0x40)],
    );
}

#[test]
fn a_damaged_apm_is_refused() {
    let dir = tempfile::tempdir().expect("a temporary folder");

    // A map entry without its PM signature.
    let mut bytes = apm_fixture(512);
    bytes[2 * 512..2 * 512 + 2].copy_from_slice(b"XX");
    let path = write(&dir, "map-signature.bin", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Apm);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    // A partition that runs past the declared number of blocks.
    let mut bytes = apm_fixture(512);
    put_be32(&mut bytes, 2 * 512 + 12, 100);
    let path = write(&dir, "past-blocks.bin", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Apm);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    // The driver descriptor map claims more blocks than the file holds.
    let bytes = apm_fixture(512);
    let path = write(&dir, "truncated.bin", &bytes[..20 * 512 + 100]);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    // The driver descriptor map signature is missing, so only the extension names it as an APM.
    let mut bytes = apm_fixture(512);
    bytes[..2].copy_from_slice(b"XX");
    let path = write(&dir, "bad.apm", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));
}

#[test]
fn driver_descriptor_bytes_alone_are_not_an_apm() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let mut bytes = vec![0u8; 2048];
    bytes[..2].copy_from_slice(b"ER");
    bytes[2..4].copy_from_slice(&512u16.to_be_bytes());
    put_be32(&mut bytes, 4, 4);
    // Block 1 is not a partition map entry.
    let path = write(&dir, "not-apm.bin", &bytes);
    assert_eq!(
        detect(&path).expect("a format"),
        Format::Unknown("not-apm.bin".into())
    );
}
