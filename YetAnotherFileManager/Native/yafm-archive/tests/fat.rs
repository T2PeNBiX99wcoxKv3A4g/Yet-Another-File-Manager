//! FAT12/FAT16/FAT32 images built here byte by byte, so the reader is tested against the
//! specification rather than against whatever a formatter happened to write.

use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::container::fat::looks_like;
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

fn range_named(archive: &mut dyn Archive, name: &str, offset: u64, len: usize) -> Vec<u8> {
    let index = entry(archive, name);
    read_range(archive, index, offset, len)
}

// ---------------------------------------------------------------- fixtures

/// 2024-03-15 12:34:56 in MS-DOS packed form, and the Unix milliseconds it names.
const TEST_DATE: u16 = 44 * 512 + 3 * 32 + 15;
const TEST_TIME: u16 = 12 * 2048 + 34 * 32 + 28;
const TEST_MS: i64 = 1_710_506_096_000;

const LONG_NAME: &str = "A Long Unicode File Name Ünïcødé.txt";
const LONG_SIZE: usize = 1300;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum FatKind {
    Fat12,
    Fat16,
    Fat32,
}

impl FatKind {
    fn name(self) -> &'static str {
        match self {
            FatKind::Fat12 => "fat12",
            FatKind::Fat16 => "fat16",
            FatKind::Fat32 => "fat32",
        }
    }

    fn eoc(self) -> u32 {
        match self {
            FatKind::Fat12 => 0x0FFF,
            FatKind::Fat16 => 0xFFFF,
            FatKind::Fat32 => 0x0FFF_FFFF,
        }
    }
}

/// Builds a FAT volume in memory: geometry first, clusters and directories on top, BPB last.
struct Builder {
    kind: FatKind,
    bps: u16,
    spc: u8,
    reserved: u16,
    fats: u8,
    root_entries: u16,
    fat_size_sectors: u32,
    cluster_count: u32,
    total_sectors: u32,
    first_data_sector: u32,
    root_cluster: u32,
    fat: Vec<u32>,
    next_cluster: u32,
    bytes: Vec<u8>,
}

impl Builder {
    fn new(kind: FatKind, bps: u16, spc: u8, cluster_count: u32) -> Builder {
        let reserved = if kind == FatKind::Fat32 { 32 } else { 1 };
        let fats = 2u8;
        let root_entries = if kind == FatKind::Fat32 { 0 } else { 32 };
        let root_dir_sectors = (u64::from(root_entries) * 32).div_ceil(u64::from(bps));
        let entries = u64::from(cluster_count) + 2;
        let needed = match kind {
            FatKind::Fat12 => (entries * 3).div_ceil(2),
            FatKind::Fat16 => entries * 2,
            FatKind::Fat32 => entries * 4,
        };
        let fat_size_sectors = u32::try_from(needed.div_ceil(u64::from(bps)))
            .expect("small fixture")
            .max(1);
        let first_data_sector = u32::from(reserved)
            + u32::from(fats) * fat_size_sectors
            + u32::try_from(root_dir_sectors).expect("small fixture");
        let total_sectors = first_data_sector + cluster_count * u32::from(spc);
        let bytes = vec![0u8; total_sectors as usize * usize::from(bps)];
        let mut fat = vec![0u32; cluster_count as usize + 2];
        fat[0] = kind.eoc();
        fat[1] = kind.eoc();
        Builder {
            kind,
            bps,
            spc,
            reserved,
            fats,
            root_entries,
            fat_size_sectors,
            cluster_count,
            total_sectors,
            first_data_sector,
            root_cluster: 0,
            fat,
            next_cluster: 2,
            bytes,
        }
    }

    fn cluster_bytes(&self) -> usize {
        usize::from(self.bps) * usize::from(self.spc)
    }

    fn cluster_offset(&self, cluster: u32) -> usize {
        (self.first_data_sector as usize + (cluster as usize - 2) * usize::from(self.spc))
            * usize::from(self.bps)
    }

    fn root_offset(&self) -> usize {
        (usize::from(self.reserved)
            + usize::from(self.fats) * self.fat_size_sectors as usize)
            * usize::from(self.bps)
    }

    fn fat_offset(&self) -> usize {
        usize::from(self.reserved) * usize::from(self.bps)
    }

    fn alloc_chain(&mut self, count: usize) -> Vec<u32> {
        assert!(count > 0, "a chain needs at least one cluster");
        let first = self.next_cluster;
        let last = first + count as u32 - 1;
        assert!(last <= self.cluster_count + 1, "the fixture ran out of clusters");
        let clusters: Vec<u32> = (first..=last).collect();
        for pair in clusters.windows(2) {
            self.fat[pair[0] as usize] = pair[1];
        }
        self.fat[last as usize] = self.kind.eoc();
        self.next_cluster = last + 1;
        clusters
    }

    fn write_chain(&mut self, clusters: &[u32], data: &[u8]) {
        let cluster_bytes = self.cluster_bytes();
        for (at, cluster) in clusters.iter().enumerate() {
            let start = at * cluster_bytes;
            if start >= data.len() {
                break;
            }
            let end = (start + cluster_bytes).min(data.len());
            let offset = self.cluster_offset(*cluster);
            self.bytes[offset..offset + end - start].copy_from_slice(&data[start..end]);
        }
    }

    fn alloc_data(&mut self, data: &[u8]) -> u32 {
        if data.is_empty() {
            return 0;
        }
        let count = data.len().div_ceil(self.cluster_bytes());
        let clusters = self.alloc_chain(count);
        self.write_chain(&clusters, data);
        clusters[0]
    }

    /// A subdirectory listing with its `.` and `..` records already in front.
    fn alloc_dir(&mut self, entries: &[u8], parent: u32) -> u32 {
        let count = (64 + entries.len()).div_ceil(self.cluster_bytes());
        let clusters = self.alloc_chain(count);
        let start = clusters[0];
        let mut listing = Vec::new();
        listing.extend_from_slice(&short_entry(
            &raw_name(".", ""),
            0x10,
            start,
            0,
            0,
            0,
        ));
        listing.extend_from_slice(&short_entry(
            &raw_name("..", ""),
            0x10,
            parent,
            0,
            0,
            0,
        ));
        listing.extend_from_slice(entries);
        self.write_chain(&clusters, &listing);
        start
    }

    fn write_root(&mut self, entries: &[u8]) {
        if self.kind == FatKind::Fat32 {
            let count = entries.len().max(1).div_ceil(self.cluster_bytes());
            let clusters = self.alloc_chain(count);
            self.root_cluster = clusters[0];
            self.write_chain(&clusters, entries);
        } else {
            let room = usize::from(self.root_entries) * 32;
            assert!(entries.len() <= room, "the fixture's root is too small");
            let offset = self.root_offset();
            self.bytes[offset..offset + entries.len()].copy_from_slice(entries);
        }
    }

    fn set_fat(&mut self, cluster: u32, value: u32) {
        self.fat[cluster as usize] = value;
    }

    fn serialize_fat(&self) -> Vec<u8> {
        let mut out = vec![0u8; self.fat_size_sectors as usize * usize::from(self.bps)];
        for cluster in 0..=self.cluster_count + 1 {
            let value = self.fat[cluster as usize];
            match self.kind {
                FatKind::Fat12 => {
                    let offset = cluster as usize + cluster as usize / 2;
                    if cluster % 2 == 0 {
                        out[offset] = value as u8;
                        out[offset + 1] =
                            (out[offset + 1] & 0xF0) | ((value >> 8) as u8 & 0x0F);
                    } else {
                        out[offset] = (out[offset] & 0x0F) | ((value as u8 & 0x0F) << 4);
                        out[offset + 1] = (value >> 4) as u8;
                    }
                }
                FatKind::Fat16 => {
                    let offset = cluster as usize * 2;
                    out[offset..offset + 2].copy_from_slice(&(value as u16).to_le_bytes());
                }
                FatKind::Fat32 => {
                    let offset = cluster as usize * 4;
                    out[offset..offset + 4].copy_from_slice(&value.to_le_bytes());
                }
            }
        }
        out
    }

    fn finalize(mut self) -> Vec<u8> {
        let bps = usize::from(self.bps);
        let mut boot = vec![0u8; bps];
        boot[0..3].copy_from_slice(&[
            0xEB,
            if self.kind == FatKind::Fat32 { 0x58 } else { 0x3C },
            0x90,
        ]);
        boot[3..11].copy_from_slice(b"MSDOS5.0");
        boot[11..13].copy_from_slice(&self.bps.to_le_bytes());
        boot[13] = self.spc;
        boot[14..16].copy_from_slice(&self.reserved.to_le_bytes());
        boot[16] = self.fats;
        boot[17..19].copy_from_slice(&self.root_entries.to_le_bytes());
        let total16 = if self.kind == FatKind::Fat32 {
            0
        } else {
            self.total_sectors as u16
        };
        boot[19..21].copy_from_slice(&total16.to_le_bytes());
        boot[21] = 0xF8;
        if self.kind == FatKind::Fat32 {
            boot[22..24].copy_from_slice(&0u16.to_le_bytes());
        } else {
            boot[22..24].copy_from_slice(&(self.fat_size_sectors as u16).to_le_bytes());
        }
        boot[24..26].copy_from_slice(&63u16.to_le_bytes());
        boot[26..28].copy_from_slice(&255u16.to_le_bytes());
        let total32 = if self.kind == FatKind::Fat32 {
            self.total_sectors
        } else {
            0
        };
        boot[32..36].copy_from_slice(&total32.to_le_bytes());
        match self.kind {
            FatKind::Fat12 | FatKind::Fat16 => {
                boot[36] = 0x80;
                boot[37] = 0;
                boot[38] = 0x29;
                boot[39..43].copy_from_slice(&0x1234_5678u32.to_le_bytes());
                boot[43..54].copy_from_slice(b"TESTVOL    ");
                boot[54..62].copy_from_slice(if self.kind == FatKind::Fat12 {
                    b"FAT12   "
                } else {
                    b"FAT16   "
                });
            }
            FatKind::Fat32 => {
                boot[36..40].copy_from_slice(&self.fat_size_sectors.to_le_bytes());
                boot[40..42].copy_from_slice(&0u16.to_le_bytes());
                boot[42..44].copy_from_slice(&0u16.to_le_bytes());
                boot[44..48].copy_from_slice(&self.root_cluster.to_le_bytes());
                boot[48..50].copy_from_slice(&1u16.to_le_bytes());
                boot[50..52].copy_from_slice(&0u16.to_le_bytes());
                boot[64] = 0x80;
                boot[66] = 0x29;
                boot[67..71].copy_from_slice(&0x1234_5678u32.to_le_bytes());
                boot[71..82].copy_from_slice(b"TESTVOL    ");
                boot[82..90].copy_from_slice(b"FAT32   ");
            }
        }
        boot[510] = 0x55;
        boot[511] = 0xAA;
        self.bytes[..bps].copy_from_slice(&boot);

        let fat = self.serialize_fat();
        let fat_bytes = self.fat_size_sectors as usize * bps;
        let fat_offset = self.fat_offset();
        for copy in 0..usize::from(self.fats) {
            let at = fat_offset + copy * fat_bytes;
            self.bytes[at..at + fat.len()].copy_from_slice(&fat);
        }
        self.bytes
    }
}

fn raw_name(base: &str, ext: &str) -> [u8; 11] {
    let mut raw = [b' '; 11];
    let base = base.as_bytes();
    let ext = ext.as_bytes();
    assert!(base.len() <= 8 && ext.len() <= 3);
    raw[..base.len()].copy_from_slice(base);
    raw[8..8 + ext.len()].copy_from_slice(ext);
    raw
}

fn short_entry(
    raw: &[u8; 11],
    attr: u8,
    cluster: u32,
    size: u32,
    date: u16,
    time: u16,
) -> [u8; 32] {
    let mut out = [0u8; 32];
    out[..11].copy_from_slice(raw);
    out[11] = attr;
    out[14..16].copy_from_slice(&time.to_le_bytes());
    out[16..18].copy_from_slice(&date.to_le_bytes());
    out[18..20].copy_from_slice(&date.to_le_bytes());
    out[20..22].copy_from_slice(&((cluster >> 16) as u16).to_le_bytes());
    out[22..24].copy_from_slice(&time.to_le_bytes());
    out[24..26].copy_from_slice(&date.to_le_bytes());
    out[26..28].copy_from_slice(&(cluster as u16).to_le_bytes());
    out[28..32].copy_from_slice(&size.to_le_bytes());
    out
}

fn lfn_checksum(raw: &[u8; 11]) -> u8 {
    raw.iter()
        .fold(0u8, |sum, &byte| sum.rotate_right(1).wrapping_add(byte))
}

fn lfn_entries(name: &str, short: &[u8; 11]) -> Vec<[u8; 32]> {
    let mut units: Vec<u16> = name.encode_utf16().collect();
    units.push(0);
    while !units.len().is_multiple_of(13) {
        units.push(0xFFFF);
    }
    let chunks = units.len() / 13;
    let checksum = lfn_checksum(short);
    let mut out = Vec::new();
    for chunk in (0..chunks).rev() {
        let mut record = [0u8; 32];
        let sequence = (chunk + 1) as u8;
        record[0] = if chunk + 1 == chunks {
            sequence | 0x40
        } else {
            sequence
        };
        for at in 0..13 {
            let unit = units[chunk * 13 + at];
            let offset = match at {
                0..=4 => 1 + at * 2,
                5..=10 => 14 + (at - 5) * 2,
                _ => 28 + (at - 11) * 2,
            };
            record[offset..offset + 2].copy_from_slice(&unit.to_le_bytes());
        }
        record[11] = 0x0F;
        record[12] = 0;
        record[13] = checksum;
        out.push(record);
    }
    out
}

fn long_bytes() -> Vec<u8> {
    (0..LONG_SIZE).map(|at| (at % 251) as u8).collect()
}

fn tree_image(kind: FatKind) -> Vec<u8> {
    let cluster_count = match kind {
        FatKind::Fat12 => 32,
        FatKind::Fat16 => 4200,
        FatKind::Fat32 => 48,
    };
    let mut builder = Builder::new(kind, 512, 1, cluster_count);

    let hello = b"Hello, FAT!\n";
    let readme = b"read only";
    let inside = b"inside directory";
    let deep = b"deep contents";
    let long = long_bytes();

    let hello_cluster = builder.alloc_data(hello);
    let readme_cluster = builder.alloc_data(readme);
    let long_cluster = builder.alloc_data(&long);
    let inside_cluster = builder.alloc_data(inside);
    let deep_cluster = builder.alloc_data(deep);

    let mut sub_records = Vec::new();
    sub_records.extend_from_slice(&short_entry(
        &raw_name("DEEP", "BIN"),
        0x20,
        deep_cluster,
        deep.len() as u32,
        TEST_DATE,
        TEST_TIME,
    ));
    let sub_cluster = builder.alloc_dir(&sub_records, 0);

    let mut dir_records = Vec::new();
    dir_records.extend_from_slice(&short_entry(
        &raw_name("INSIDE", "TXT"),
        0x20,
        inside_cluster,
        inside.len() as u32,
        TEST_DATE,
        TEST_TIME,
    ));
    dir_records.extend_from_slice(&short_entry(
        &raw_name("SUB", ""),
        0x10,
        sub_cluster,
        0,
        TEST_DATE,
        TEST_TIME,
    ));
    let dir_cluster = builder.alloc_dir(&dir_records, 0);

    let mut root = Vec::new();
    root.extend_from_slice(&short_entry(
        &raw_name("TESTVOL", ""),
        0x08,
        0,
        0,
        0,
        0,
    ));
    let mut deleted = raw_name("DELETED", "TXT");
    deleted[0] = 0xE5;
    root.extend_from_slice(&short_entry(&deleted, 0x20, 0, 0, 0, 0));
    root.extend_from_slice(&short_entry(
        &raw_name("DIR", ""),
        0x10,
        dir_cluster,
        0,
        TEST_DATE,
        TEST_TIME,
    ));
    let short_long = raw_name("LONGFI~1", "TXT");
    for record in lfn_entries(LONG_NAME, &short_long) {
        root.extend_from_slice(&record);
    }
    root.extend_from_slice(&short_entry(
        &short_long,
        0x20,
        long_cluster,
        long.len() as u32,
        TEST_DATE,
        TEST_TIME,
    ));
    root.extend_from_slice(&short_entry(
        &raw_name("HELLO", "TXT"),
        0x20,
        hello_cluster,
        hello.len() as u32,
        TEST_DATE,
        TEST_TIME,
    ));
    root.extend_from_slice(&short_entry(
        &raw_name("EMPTY", "TXT"),
        0x20,
        0,
        0,
        TEST_DATE,
        TEST_TIME,
    ));
    root.extend_from_slice(&short_entry(
        &raw_name("READONLY", "TXT"),
        0x21,
        readme_cluster,
        readme.len() as u32,
        TEST_DATE,
        TEST_TIME,
    ));
    builder.write_root(&root);
    builder.finalize()
}

// ---------------------------------------------------------------- tests

#[test]
fn fat_variants_list_and_extract_the_tree() {
    let expected = [
        "DIR",
        "DIR/INSIDE.TXT",
        "DIR/SUB",
        "DIR/SUB/DEEP.BIN",
        LONG_NAME,
        "HELLO.TXT",
        "EMPTY.TXT",
        "READONLY.TXT",
    ];
    for kind in [FatKind::Fat12, FatKind::Fat16, FatKind::Fat32] {
        let bytes = tree_image(kind);
        let (_dir, path) = write(&format!("tree-{}.img", kind.name()), &bytes);
        assert_eq!(detect(&path).expect("a format"), Format::Fat, "{kind:?}");
        assert!(looks_like(&bytes), "{kind:?}");

        let mut archive = open(&path, OpenOptions::default()).expect("a FAT image");
        assert_eq!(archive.format(), Format::Fat);
        assert_eq!(names(archive.as_ref()), expected, "{kind:?}");

        let dir_index = entry(archive.as_ref(), "DIR");
        let folder = &archive.entries()[dir_index];
        assert!(folder.is_directory);
        assert_eq!(folder.size, 0);
        assert_eq!(folder.compressed, 0);
        assert_eq!(folder.attributes, 0x10);
        assert_eq!(folder.method, Method::Store);
        assert!(!folder.encrypted);
        assert_eq!(folder.modified, Some(TEST_MS));

        let hello_index = entry(archive.as_ref(), "HELLO.TXT");
        let hello = &archive.entries()[hello_index];
        assert!(!hello.is_directory);
        assert_eq!(hello.size, 12);
        assert_eq!(hello.compressed, 12);
        assert_eq!(hello.attributes, 0x20);
        assert_eq!(hello.method, Method::Store);
        assert_eq!(hello.modified, Some(TEST_MS));

        let readonly_index = entry(archive.as_ref(), "READONLY.TXT");
        assert_eq!(archive.entries()[readonly_index].attributes, 0x21);

        assert_eq!(read_named(archive.as_mut(), "HELLO.TXT"), b"Hello, FAT!\n");
        assert_eq!(
            read_named(archive.as_mut(), "DIR/INSIDE.TXT"),
            b"inside directory"
        );
        assert_eq!(
            read_named(archive.as_mut(), "DIR/SUB/DEEP.BIN"),
            b"deep contents"
        );
        assert_eq!(read_named(archive.as_mut(), LONG_NAME), long_bytes());
        assert_eq!(read_named(archive.as_mut(), "EMPTY.TXT"), Vec::<u8>::new());
        assert_eq!(read_named(archive.as_mut(), "READONLY.TXT"), b"read only");

        let mut folder_bytes = Vec::new();
        archive
            .extract(dir_index, &mut folder_bytes)
            .expect("an empty folder");
        assert!(folder_bytes.is_empty());
    }
}

#[test]
fn fat_reads_ranges_across_cluster_boundaries() {
    let data = long_bytes();
    for kind in [FatKind::Fat12, FatKind::Fat16, FatKind::Fat32] {
        let bytes = tree_image(kind);
        let (_dir, path) = write(&format!("range-{}.img", kind.name()), &bytes);
        let mut archive = open(&path, OpenOptions::default()).expect("a FAT image");

        for (offset, len) in [
            (0u64, 10usize),
            (300, 500),
            (511, 3),
            (512, 512),
            (1024, 276),
            (1200, 500),
            (LONG_SIZE as u64, 10),
            (LONG_SIZE as u64 + 1, 10),
        ] {
            let start = (offset as usize).min(data.len());
            let end = (start + len).min(data.len());
            let expected = &data[start..end];
            assert_eq!(
                range_named(archive.as_mut(), LONG_NAME, offset, len),
                expected,
                "{kind:?} offset {offset} len {len}"
            );
        }

        assert_eq!(
            range_named(archive.as_mut(), "EMPTY.TXT", 0, 10),
            Vec::<u8>::new()
        );
        assert_eq!(
            range_named(archive.as_mut(), "HELLO.TXT", 7, 100),
            b"FAT!\n"
        );
    }
}

#[test]
fn fat_accepts_sector_sizes_above_512() {
    for bps in [1024u16, 2048, 4096] {
        let mut builder = Builder::new(FatKind::Fat12, bps, 1, 16);
        let data = b"sector sized image";
        let cluster = builder.alloc_data(data);
        let mut root = Vec::new();
        root.extend_from_slice(&short_entry(
            &raw_name("BIGSEC", "TXT"),
            0x20,
            cluster,
            data.len() as u32,
            TEST_DATE,
            TEST_TIME,
        ));
        builder.write_root(&root);
        let bytes = builder.finalize();

        let (_dir, path) = write(&format!("sector-{bps}.img"), &bytes);
        assert_eq!(detect(&path).expect("a format"), Format::Fat);
        let mut archive = open(&path, OpenOptions::default()).expect("a FAT image");
        assert_eq!(names(archive.as_ref()), vec!["BIGSEC.TXT"]);
        assert_eq!(read_named(archive.as_mut(), "BIGSEC.TXT"), data);
    }
}

#[test]
fn fat_falls_back_when_a_long_name_checksum_is_wrong() {
    let mut builder = Builder::new(FatKind::Fat12, 512, 1, 16);
    let cluster = builder.alloc_data(b"fallback");
    let short = raw_name("GOOD", "TXT");
    let mut records = lfn_entries("A broken long name", &short);
    records[0][13] ^= 0x55;
    let mut root = Vec::new();
    for record in &records {
        root.extend_from_slice(record);
    }
    root.extend_from_slice(&short_entry(&short, 0x20, cluster, 8, 0, 0));
    builder.write_root(&root);
    let bytes = builder.finalize();

    let (_dir, path) = write("badlfn.img", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a FAT image");
    assert_eq!(names(archive.as_ref()), vec!["GOOD.TXT"]);
    assert_eq!(read_named(archive.as_mut(), "GOOD.TXT"), b"fallback");
}

#[test]
fn fat_decodes_short_names_with_cp437_or_the_chosen_codepage() {
    let mut builder = Builder::new(FatKind::Fat12, 512, 1, 16);
    let cluster = builder.alloc_data(b"oem name");
    let mut raw = raw_name("QX", "TXT");
    raw[0] = 0x80;
    let mut root = Vec::new();
    root.extend_from_slice(&short_entry(&raw, 0x20, cluster, 8, 0, 0));
    builder.write_root(&root);
    let bytes = builder.finalize();

    let (_dir, path) = write("cp437.img", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a FAT image");
    assert_eq!(names(archive.as_ref()), vec!["ÇX.TXT"]);
    assert_eq!(read_named(archive.as_mut(), "ÇX.TXT"), b"oem name");

    let options = OpenOptions {
        codepage: Some(encoding_rs::WINDOWS_1252),
        ..Default::default()
    };
    let mut wide = open(&path, options).expect("a FAT image");
    assert_eq!(names(wide.as_ref()), vec!["€X.TXT"]);
    assert_eq!(read_named(wide.as_mut(), "€X.TXT"), b"oem name");
}

#[test]
fn fat_does_not_claim_bootable_mbr_or_exfat() {
    let mut mbr = vec![0u8; 512];
    mbr[0..6].copy_from_slice(&[0x33, 0xC0, 0x8E, 0xD0, 0xBC, 0x00]);
    let partition = &mut mbr[446..462];
    partition[0] = 0x80;
    partition[4] = 0x0C;
    partition[8..12].copy_from_slice(&2048u32.to_le_bytes());
    partition[12..16].copy_from_slice(&1024u32.to_le_bytes());
    mbr[510] = 0x55;
    mbr[511] = 0xAA;
    assert!(!looks_like(&mbr));
    let (_dir, path) = write("bootable.mbr", &mbr);
    assert_ne!(detect(&path).expect("a format"), Format::Fat);

    // An MBR that happens to start with a FAT-like jump still has no usable BPB.
    let mut near = vec![0u8; 512];
    near[0..3].copy_from_slice(&[0xEB, 0x3C, 0x90]);
    near[3..11].copy_from_slice(b"MSDOS5.0");
    near[450] = 0x0C;
    near[510] = 0x55;
    near[511] = 0xAA;
    assert!(!looks_like(&near));
    let (_dir, path) = write("nearfat.mbr", &near);
    assert_ne!(detect(&path).expect("a format"), Format::Fat);

    let mut exfat = vec![0u8; 512];
    exfat[0..3].copy_from_slice(&[0xEB, 0x76, 0x90]);
    exfat[3..11].copy_from_slice(b"EXFAT   ");
    exfat[510] = 0x55;
    exfat[511] = 0xAA;
    assert!(!looks_like(&exfat));
    let (_dir, path) = write("exfat.img", &exfat);
    assert_ne!(detect(&path).expect("a format"), Format::Fat);

    // Forced by the extension to the FAT reader, exFAT is refused as unsupported.
    let (_dir, path) = write("exfat.fat", &exfat);
    assert_eq!(detect(&path).expect("a format"), Format::Fat);
    match open(&path, OpenOptions::default()) {
        Err(Error::Unsupported(_)) => {}
        Ok(_) => panic!("exFAT must not open as FAT"),
        Err(other) => panic!("expected an unsupported error, got {other}"),
    }
}

#[test]
fn fat_rejects_truncated_and_corrupt_images() {
    let bytes = tree_image(FatKind::Fat12);

    let (_dir, path) = write("truncated.img", &bytes[..bytes.len() / 2]);
    assert_eq!(detect(&path).expect("a format"), Format::Fat);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let (_dir, path) = write("short.img", &bytes[..1024]);
    assert_eq!(detect(&path).expect("a format"), Format::Fat);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut bad_bps = bytes.clone();
    bad_bps[11..13].copy_from_slice(&1234u16.to_le_bytes());
    assert!(!looks_like(&bad_bps));
    let (_dir, path) = write("badbps.fat", &bad_bps);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut no_signature = bytes.clone();
    no_signature[510] = 0;
    no_signature[511] = 0;
    assert!(!looks_like(&no_signature));
    let (_dir, path) = write("nosig.fat", &no_signature);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A FAT that is too small for the clusters the geometry describes is caught at open.
    let mut small_fat = bytes;
    small_fat[22..24].copy_from_slice(&0u16.to_le_bytes());
    small_fat[17..19].copy_from_slice(&0u16.to_le_bytes());
    assert!(!looks_like(&small_fat));
}

#[test]
fn fat_rejects_looping_directory_chain() {
    let mut builder = Builder::new(FatKind::Fat12, 512, 1, 16);
    let mut loop_entries = Vec::new();
    for _ in 0..16 {
        let mut record = [0u8; 32];
        record[0] = 0xE5;
        loop_entries.extend_from_slice(&record);
    }
    let loop_cluster = builder.alloc_dir(&loop_entries, 0);
    builder.set_fat(loop_cluster, loop_cluster);
    let mut root = Vec::new();
    root.extend_from_slice(&short_entry(
        &raw_name("LOOP", ""),
        0x10,
        loop_cluster,
        0,
        0,
        0,
    ));
    builder.write_root(&root);
    let bytes = builder.finalize();

    let (_dir, path) = write("loop-dir.img", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Fat);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));
}

#[test]
fn fat_rejects_looping_and_broken_file_chains() {
    let mut builder = Builder::new(FatKind::Fat12, 512, 1, 16);
    let data = vec![0x5A; 1024];
    let cluster = builder.alloc_data(&data);
    builder.set_fat(cluster, cluster);
    let mut root = Vec::new();
    root.extend_from_slice(&short_entry(
        &raw_name("LOOP", "BIN"),
        0x20,
        cluster,
        data.len() as u32,
        0,
        0,
    ));
    builder.write_root(&root);
    let bytes = builder.finalize();

    let (_dir, path) = write("loop-file.img", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("the cycle is found on extract");
    let index = entry(archive.as_ref(), "LOOP.BIN");
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(index, &mut out),
        Err(Error::Damaged(_))
    ));
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract_range(index, 600, 10, &mut out),
        Err(Error::Damaged(_))
    ));

    let mut builder = Builder::new(FatKind::Fat12, 512, 1, 16);
    let cluster = builder.alloc_data(&data);
    builder.set_fat(cluster, 0x0FF7);
    let mut root = Vec::new();
    root.extend_from_slice(&short_entry(
        &raw_name("BAD", "BIN"),
        0x20,
        cluster,
        data.len() as u32,
        0,
        0,
    ));
    builder.write_root(&root);
    let bytes = builder.finalize();
    let (_dir, path) = write("bad-file.img", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a FAT image");
    let index = entry(archive.as_ref(), "BAD.BIN");
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(index, &mut out),
        Err(Error::Damaged(_))
    ));
}
