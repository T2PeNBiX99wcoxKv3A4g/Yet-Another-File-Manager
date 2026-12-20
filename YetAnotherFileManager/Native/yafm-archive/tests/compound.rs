//! Compound File Binary (MSI/OLE) containers.
//!
//! The fixtures are assembled by hand here, with a small writer that lays out the header, FAT,
//! mini FAT, mini stream and directory sectors. They cover both sector sizes, nested storages,
//! mini and ordinary streams, ranged reads, and damaged chains.

use std::collections::{HashMap, HashSet};
use std::fs;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

const ENDOFCHAIN: u32 = 0xFFFF_FFFE;
const FREESECT: u32 = 0xFFFF_FFFF;
const FATSECT: u32 = 0xFFFF_FFFD;
const NOSTREAM: u32 = 0xFFFF_FFFF;
const MINI_CUTOFF: usize = 4096;
const MINI_SECTOR: usize = 64;

fn write(dir: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.path().join(name);
    fs::write(&path, bytes).expect("the fixture is written");
    path
}

fn open_error(bytes: &[u8]) -> Error {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "broken.msi", bytes);
    match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("the fixture should not open"),
        Err(error) => error,
    }
}

fn compound_open_error(bytes: &[u8]) -> Error {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "broken.msi", bytes);
    match yafm_archive::container::compound::open(&path, OpenOptions::default()) {
        Ok(_) => panic!("the fixture should not open"),
        Err(error) => error,
    }
}

fn extract(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("the member reads");
    out
}

fn extract_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive
        .extract_range(index, offset, len, &mut out)
        .expect("the range reads");
    out
}

fn indices(archive: &dyn Archive) -> HashMap<String, usize> {
    archive
        .entries()
        .iter()
        .map(|entry| (entry.name.clone(), entry.index))
        .collect()
}

// ---------------------------------------------------------------------------------------------
// Fixture writer
// ---------------------------------------------------------------------------------------------

enum Item {
    Stream { name: String, data: Vec<u8>, modified: u64 },
    Storage { name: String, modified: u64, children: Vec<Item> },
}

fn stream(name: &str, data: &[u8]) -> Item {
    Item::Stream {
        name: name.to_string(),
        data: data.to_vec(),
        modified: 0,
    }
}

fn timed_stream(name: &str, data: &[u8], modified: u64) -> Item {
    Item::Stream {
        name: name.to_string(),
        data: data.to_vec(),
        modified,
    }
}

fn storage(name: &str, children: Vec<Item>) -> Item {
    Item::Storage {
        name: name.to_string(),
        modified: 0,
        children,
    }
}

struct FlatEntry {
    name: String,
    object_type: u8,
    modified: u64,
    data: Vec<u8>,
    children: Vec<usize>,
    left: u32,
    right: u32,
    child: u32,
    start_sector: u32,
    size: u64,
}

struct Built {
    bytes: Vec<u8>,
    sector_size: usize,
    entries: HashMap<String, (u32, u64, bool)>,
}

fn assign(items: &[Item], out: &mut Vec<FlatEntry>) -> Vec<usize> {
    let mut ids = Vec::new();
    for item in items {
        let (name, object_type, modified, data) = match item {
            Item::Stream { name, data, modified } => {
                (name.as_str(), 2u8, *modified, data.clone())
            }
            Item::Storage {
                name, modified, ..
            } => (name.as_str(), 1u8, *modified, Vec::new()),
        };
        let id = out.len();
        out.push(FlatEntry {
            name: name.to_string(),
            object_type,
            modified,
            data,
            children: Vec::new(),
            left: NOSTREAM,
            right: NOSTREAM,
            child: NOSTREAM,
            start_sector: 0,
            size: 0,
        });
        ids.push(id);
        if let Item::Storage { children, .. } = item {
            out[id].children = assign(children, out);
        }
    }
    ids
}

fn link_tree(entries: &mut [FlatEntry], ids: &[usize]) -> u32 {
    if ids.is_empty() {
        return NOSTREAM;
    }
    let middle = ids.len() / 2;
    let id = ids[middle];
    let left = link_tree(entries, &ids[..middle]);
    let right = link_tree(entries, &ids[middle + 1..]);
    entries[id].left = left;
    entries[id].right = right;
    id as u32
}

fn collect_paths(
    entries: &[FlatEntry],
    id: usize,
    prefix: &str,
    out: &mut HashMap<String, (u32, u64, bool)>,
) {
    let entry = &entries[id];
    let path = if prefix.is_empty() {
        entry.name.clone()
    } else {
        format!("{prefix}/{}", entry.name)
    };
    match entry.object_type {
        2 => {
            out.insert(path, (entry.start_sector, entry.size, entry.size < MINI_CUTOFF as u64));
        }
        1 => {
            for &child in &entry.children {
                collect_paths(entries, child, &path, out);
            }
        }
        _ => {}
    }
}

fn build(major: u16, items: &[Item]) -> Built {
    let sector_size = if major == 4 { 4096 } else { 512 };
    let sector_shift = if major == 4 { 12u16 } else { 9 };

    let mut entries = vec![FlatEntry {
        name: "Root Entry".to_string(),
        object_type: 5,
        modified: 0,
        data: Vec::new(),
        children: Vec::new(),
        left: NOSTREAM,
        right: NOSTREAM,
        child: NOSTREAM,
        start_sector: 0,
        size: 0,
    }];
    let root_children = assign(items, &mut entries);
    entries[0].children = root_children;
    for id in 0..entries.len() {
        if entries[id].object_type == 2 {
            continue;
        }
        let ids = entries[id].children.clone();
        entries[id].child = link_tree(&mut entries, &ids);
    }

    let mut mini_fat: Vec<u32> = Vec::new();
    let mut mini_stream: Vec<u8> = Vec::new();
    let mut chunks: Vec<Vec<u8>> = Vec::new();
    let mut entry_chunk: Vec<Option<usize>> = vec![None; entries.len()];

    for id in 1..entries.len() {
        if entries[id].object_type != 2 {
            entries[id].start_sector = 0;
            entries[id].size = 0;
            continue;
        }
        let size = entries[id].data.len();
        entries[id].size = size as u64;
        if size == 0 {
            entries[id].start_sector = ENDOFCHAIN;
            continue;
        }
        if size < MINI_CUTOFF {
            let count = size.div_ceil(MINI_SECTOR);
            let start_mini = mini_fat.len() as u32;
            entries[id].start_sector = start_mini;
            for step in 0..count {
                let current = start_mini + step as u32;
                mini_fat.push(if step + 1 < count {
                    current + 1
                } else {
                    ENDOFCHAIN
                });
            }
            let base = mini_stream.len();
            mini_stream.extend_from_slice(&entries[id].data);
            mini_stream.resize(base + count * MINI_SECTOR, 0);
        } else {
            let chunk = chunks.len();
            chunks.push(entries[id].data.clone());
            entry_chunk[id] = Some(chunk);
        }
    }

    let root_chunk = if mini_stream.is_empty() {
        None
    } else {
        let chunk = chunks.len();
        chunks.push(mini_stream.clone());
        Some(chunk)
    };

    let minifat_chunk = if mini_fat.is_empty() {
        None
    } else {
        let mut bytes = Vec::with_capacity(mini_fat.len() * 4);
        for value in &mini_fat {
            bytes.extend_from_slice(&value.to_le_bytes());
        }
        let sectors = bytes.len().div_ceil(sector_size);
        bytes.resize(sectors * sector_size, 0);
        let chunk = chunks.len();
        chunks.push(bytes);
        Some(chunk)
    };

    let mut chunk_starts = Vec::new();
    let mut next_sector = 0u32;
    for chunk in &chunks {
        let sectors = chunk.len().div_ceil(sector_size) as u32;
        chunk_starts.push(next_sector);
        next_sector += sectors;
    }

    for id in 1..entries.len() {
        if let Some(chunk) = entry_chunk[id] {
            entries[id].start_sector = chunk_starts[chunk];
        }
    }
    entries[0].start_sector = root_chunk
        .map(|chunk| chunk_starts[chunk])
        .unwrap_or(ENDOFCHAIN);
    entries[0].size = mini_stream.len() as u64;
    let first_minifat_sector = minifat_chunk
        .map(|chunk| chunk_starts[chunk])
        .unwrap_or(ENDOFCHAIN);
    let num_minifat_sectors = minifat_chunk
        .map(|chunk| (chunks[chunk].len() / sector_size) as u32)
        .unwrap_or(0);

    let mut directory_bytes = Vec::with_capacity(entries.len() * 128);
    for entry in &entries {
        directory_bytes.extend_from_slice(&serialize_directory_entry(entry, major));
    }
    let directory_sectors = directory_bytes.len().div_ceil(sector_size);
    let first_directory_sector = next_sector;
    directory_bytes.resize(directory_sectors * sector_size, 0);
    chunks.push(directory_bytes);
    chunk_starts.push(first_directory_sector);
    next_sector += directory_sectors as u32;
    let data_sectors = next_sector;

    let entries_per_sector = sector_size / 4;
    let mut fat_sector_count = 1usize;
    loop {
        let total = data_sectors as usize + fat_sector_count;
        let needed = total.div_ceil(entries_per_sector);
        if needed == fat_sector_count {
            break;
        }
        fat_sector_count = needed;
    }
    assert!(fat_sector_count <= 109, "test fixtures keep the FAT in the header DIFAT");
    let total_sectors = data_sectors as usize + fat_sector_count;
    let mut fat = vec![FREESECT; fat_sector_count * entries_per_sector];

    for (chunk_index, chunk) in chunks.iter().enumerate() {
        let count = chunk.len().div_ceil(sector_size) as u32;
        let start = chunk_starts[chunk_index];
        for step in 0..count {
            let sector = start + step;
            fat[sector as usize] = if step + 1 < count {
                sector + 1
            } else {
                ENDOFCHAIN
            };
        }
    }
    let fat_start = data_sectors;
    for step in 0..fat_sector_count as u32 {
        fat[(fat_start + step) as usize] = FATSECT;
    }
    let mut fat_bytes = Vec::with_capacity(fat_sector_count * sector_size);
    for value in &fat {
        fat_bytes.extend_from_slice(&value.to_le_bytes());
    }
    fat_bytes.resize(fat_sector_count * sector_size, 0);

    let mut bytes = vec![0u8; (total_sectors + 1) * sector_size];
    bytes[..8].copy_from_slice(&[0xD0, 0xCF, 0x11, 0xE0, 0xA1, 0xB1, 0x1A, 0xE1]);
    put_u16(&mut bytes, 24, 0x003E);
    put_u16(&mut bytes, 26, major);
    put_u16(&mut bytes, 28, 0xFFFE);
    put_u16(&mut bytes, 30, sector_shift);
    put_u16(&mut bytes, 32, 6);
    put_u32(
        &mut bytes,
        40,
        if major == 4 {
            directory_sectors as u32
        } else {
            0
        },
    );
    put_u32(&mut bytes, 44, fat_sector_count as u32);
    put_u32(&mut bytes, 48, first_directory_sector);
    put_u32(&mut bytes, 52, 0);
    put_u32(&mut bytes, 56, 0x1000);
    put_u32(&mut bytes, 60, first_minifat_sector);
    put_u32(&mut bytes, 64, num_minifat_sectors);
    put_u32(&mut bytes, 68, ENDOFCHAIN);
    put_u32(&mut bytes, 72, 0);
    for slot in 0..109 {
        let value = if slot < fat_sector_count {
            fat_start + slot as u32
        } else {
            FREESECT
        };
        put_u32(&mut bytes, 76 + slot * 4, value);
    }

    for (chunk_index, chunk) in chunks.iter().enumerate() {
        let at = (chunk_starts[chunk_index] as usize + 1) * sector_size;
        bytes[at..at + chunk.len()].copy_from_slice(chunk);
    }
    let fat_at = (fat_start as usize + 1) * sector_size;
    bytes[fat_at..fat_at + fat_bytes.len()].copy_from_slice(&fat_bytes);

    let mut info = HashMap::new();
    for &child in &entries[0].children {
        collect_paths(&entries, child, "", &mut info);
    }

    Built {
        bytes,
        sector_size,
        entries: info,
    }
}

fn serialize_directory_entry(entry: &FlatEntry, major: u16) -> [u8; 128] {
    let mut out = [0u8; 128];
    let mut units: Vec<u16> = entry.name.encode_utf16().collect();
    units.push(0);
    assert!(units.len() <= 32, "a directory name fits in 64 bytes");
    for (slot, unit) in units.iter().enumerate() {
        out[slot * 2..slot * 2 + 2].copy_from_slice(&unit.to_le_bytes());
    }
    put_u16(&mut out, 64, (units.len() * 2) as u16);
    out[66] = entry.object_type;
    out[67] = 1;
    put_u32(&mut out, 68, entry.left);
    put_u32(&mut out, 72, entry.right);
    put_u32(&mut out, 76, entry.child);
    put_u64(&mut out, 100, entry.modified);
    put_u64(&mut out, 108, entry.modified);
    put_u32(&mut out, 116, entry.start_sector);
    let size = if major == 3 {
        entry.size & 0xFFFF_FFFF
    } else {
        entry.size
    };
    put_u64(&mut out, 120, size);
    out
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

fn get_u32(bytes: &[u8], at: usize) -> u32 {
    u32::from_le_bytes([bytes[at], bytes[at + 1], bytes[at + 2], bytes[at + 3]])
}

fn filetime_from_unix_ms(milliseconds: i64) -> u64 {
    ((milliseconds + 11_644_473_600_000) * 10_000) as u64
}

// ---------------------------------------------------------------------------------------------
// Fixtures and tests
// ---------------------------------------------------------------------------------------------

fn pattern(length: usize, seed: u8) -> Vec<u8> {
    (0..length)
        .map(|index| (index as u8).wrapping_mul(37).wrapping_add(seed))
        .collect()
}

fn v3_fixture() -> (Built, Vec<u8>, Vec<u8>, i64) {
    let modified_ms = 1_704_164_645_000i64;
    let modified = filetime_from_unix_ms(modified_ms);
    let big = pattern(5000, 11);
    let items = vec![
        timed_stream("readme.txt", b"hello root", modified),
        stream("empty.txt", b""),
        storage(
            "Docs",
            vec![
                timed_stream("note.txt", b"nested note", modified),
                stream("big.bin", &big),
                storage("Inner", vec![stream("tiny.bin", b"tiny deep payload")]),
            ],
        ),
    ];
    (build(3, &items), big, b"nested note".to_vec(), modified_ms)
}

#[test]
fn v3_archive_lists_and_extracts_nested_streams() {
    let (built, big, note, modified_ms) = v3_fixture();
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "sample.msi", &built.bytes);

    assert_eq!(detect(&path).expect("a format"), Format::Compound);
    let mut archive = open(&path, OpenOptions::default()).expect("the fixture opens");
    assert_eq!(archive.format(), Format::Compound);
    let index = indices(archive.as_ref());

    let names: Vec<String> = archive.entries().iter().map(|entry| entry.name.clone()).collect();
    for expected in [
        "readme.txt",
        "empty.txt",
        "Docs",
        "Docs/note.txt",
        "Docs/big.bin",
        "Docs/Inner",
        "Docs/Inner/tiny.bin",
    ] {
        assert!(names.iter().any(|name| name == expected), "missing {expected} in {names:?}");
    }
    assert_eq!(names.len(), 7);
    assert_eq!(names.iter().collect::<HashSet<_>>().len(), names.len());

    let docs = index["Docs"];
    assert!(archive.entries()[docs].is_directory);
    let inner = index["Docs/Inner"];
    assert!(archive.entries()[inner].is_directory);

    let readme = index["readme.txt"];
    let entry = &archive.entries()[readme];
    assert!(!entry.is_directory);
    assert_eq!(entry.method, Method::Store);
    assert_eq!(entry.size, 10);
    assert_eq!(entry.compressed, 10);
    assert_eq!(entry.modified, Some(modified_ms));

    let big_index = index["Docs/big.bin"];
    assert_eq!(archive.entries()[big_index].size, big.len() as u64);
    assert_eq!(extract(archive.as_mut(), readme), b"hello root");
    assert_eq!(extract(archive.as_mut(), big_index), big);
    assert_eq!(
        extract(archive.as_mut(), index["Docs/note.txt"]),
        note
    );
    assert_eq!(
        extract(archive.as_mut(), index["Docs/Inner/tiny.bin"]),
        b"tiny deep payload"
    );
    let empty = index["empty.txt"];
    assert_eq!(extract(archive.as_mut(), empty), Vec::<u8>::new());
}

#[test]
fn v3_ranged_reads_cross_fat_and_mini_fat_chains() {
    let (built, big, note, _) = v3_fixture();
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "ranges.msi", &built.bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("the fixture opens");
    let index = indices(archive.as_ref());

    let big_index = index["Docs/big.bin"];
    let start = 400usize;
    let length = 1200usize;
    assert_eq!(
        extract_range(archive.as_mut(), big_index, start as u64, length),
        big[start..start + length]
    );
    let tail = big.len() - 17;
    assert_eq!(
        extract_range(archive.as_mut(), big_index, tail as u64, 100),
        big[tail..]
    );
    assert_eq!(
        extract_range(archive.as_mut(), big_index, big.len() as u64, 10),
        Vec::<u8>::new()
    );

    let note_index = index["Docs/note.txt"];
    assert_eq!(
        extract_range(archive.as_mut(), note_index, 2, 6),
        note[2..8]
    );
    assert_eq!(
        extract_range(archive.as_mut(), note_index, 5, 1000),
        note[5..]
    );
}

#[test]
fn v4_archive_uses_4096_byte_sectors() {
    let small = b"v4 mini data".to_vec();
    let large = pattern(10_000, 23);
    let inner = pattern(5_000, 41);
    let items = vec![
        stream("small.txt", &small),
        stream("large.bin", &large),
        storage(
            "Folder",
            vec![stream("inside.bin", &inner), stream("mini.txt", b"inside mini")],
        ),
    ];
    let built = build(4, &items);
    assert_eq!(built.sector_size, 4096);
    assert!(!built.entries["large.bin"].2);
    assert!(built.entries["small.txt"].2);

    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "v4.msi", &built.bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Compound);
    let mut archive = open(&path, OpenOptions::default()).expect("the fixture opens");
    let index = indices(archive.as_ref());

    let names: HashSet<String> = archive.entries().iter().map(|entry| entry.name.clone()).collect();
    for expected in [
        "small.txt",
        "large.bin",
        "Folder",
        "Folder/inside.bin",
        "Folder/mini.txt",
    ] {
        assert!(names.contains(expected), "missing {expected} in {names:?}");
    }

    let large_index = index["large.bin"];
    assert_eq!(extract(archive.as_mut(), large_index), large);
    assert_eq!(
        extract_range(archive.as_mut(), large_index, 4000, 500),
        large[4000..4500]
    );
    assert_eq!(extract(archive.as_mut(), index["small.txt"]), small);
    assert_eq!(extract(archive.as_mut(), index["Folder/inside.bin"]), inner);
    assert_eq!(
        extract(archive.as_mut(), index["Folder/mini.txt"]),
        b"inside mini"
    );
}

#[test]
fn mini_stream_and_multiple_fat_sectors_are_supported() {
    let mut items = Vec::new();
    let mut small = Vec::new();
    for index in 0..10u8 {
        let name = format!("small-{index}.bin");
        let data = pattern(300 + usize::from(index) * 20, index);
        items.push(stream(&name, &data));
        small.push((name, data));
    }
    let big = pattern(70_000, 99);
    items.push(stream("big.bin", &big));

    let built = build(3, &items);
    assert!(get_u32(&built.bytes, 44) >= 2, "the fixture uses several FAT sectors");
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "multi.msi", &built.bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("the fixture opens");
    let index = indices(archive.as_ref());

    for (name, data) in &small {
        assert_eq!(extract(archive.as_mut(), index[name]), *data, "{name}");
    }
    let alpha = &small[0].1;
    assert_eq!(
        extract_range(archive.as_mut(), index[&small[0].0], 50, 120),
        alpha[50..170]
    );
    assert_eq!(extract(archive.as_mut(), index["big.bin"]), big);
    assert_eq!(
        extract_range(archive.as_mut(), index["big.bin"], 65_000, 1000),
        big[65_000..66_000]
    );
}

#[test]
fn duplicate_sibling_names_are_made_unique() {
    let built = build(
        3,
        &[
            stream("dup.txt", b"one"),
            stream("dup.txt", b"two"),
            stream("Dup.txt", b"three"),
        ],
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "duplicates.msi", &built.bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("the fixture opens");

    let names: Vec<String> = archive.entries().iter().map(|entry| entry.name.clone()).collect();
    assert_eq!(names.len(), 3);
    let unique: HashSet<_> = names.iter().map(|name| name.to_lowercase()).collect();
    assert_eq!(unique.len(), 3, "names are unique: {names:?}");
    let mut contents: HashSet<Vec<u8>> = HashSet::new();
    for index in 0..names.len() {
        contents.insert(extract(archive.as_mut(), index));
    }
    assert_eq!(contents.len(), 3, "every duplicate stream is still readable");
}

#[test]
fn truncated_and_misidentified_files_are_damaged() {
    let (built, _, _, _) = v3_fixture();

    let mut wrong_signature = built.bytes.clone();
    wrong_signature[0] = 0;
    assert!(matches!(compound_open_error(&wrong_signature), Error::Damaged(_)));

    assert!(matches!(
        open_error(&built.bytes[..100]),
        Error::Damaged(_)
    ));
    assert!(matches!(
        open_error(&built.bytes[..built.bytes.len() - 100]),
        Error::Damaged(_)
    ));
    assert!(matches!(
        open_error(&built.bytes[..built.bytes.len() / 2]),
        Error::Damaged(_)
    ));
}

#[test]
fn fat_minifat_and_directory_loops_are_rejected() {
    let (built, _, _, _) = v3_fixture();
    let sector_size = built.sector_size;
    let fat_sector = get_u32(&built.bytes, 76) as usize;
    let fat_at = (fat_sector + 1) * sector_size;

    // A loop in the directory chain.
    let mut directory_loop = built.bytes.clone();
    let directory_sector = get_u32(&directory_loop, 48) as usize;
    put_u32(
        &mut directory_loop,
        fat_at + directory_sector * 4,
        directory_sector as u32,
    );
    assert!(matches!(
        open_error(&directory_loop),
        Error::Damaged(_)
    ));

    // A loop in a normal stream's FAT chain.
    let mut stream_loop = built.bytes.clone();
    let big_start = built.entries["Docs/big.bin"].0 as usize;
    put_u32(&mut stream_loop, fat_at + big_start * 4, big_start as u32);
    assert!(matches!(open_error(&stream_loop), Error::Damaged(_)));

    // A loop in the mini FAT chain.
    let mut mini_loop = built.bytes.clone();
    let first_minifat = get_u32(&mini_loop, 60) as usize;
    let minifat_at = (first_minifat + 1) * sector_size;
    let readme_start = built.entries["readme.txt"].0 as usize;
    put_u32(
        &mut mini_loop,
        minifat_at + readme_start * 4,
        readme_start as u32,
    );
    assert!(matches!(open_error(&mini_loop), Error::Damaged(_)));
}

#[test]
fn difat_chain_is_followed_and_difat_loops_are_rejected() {
    let (built, _, _, _) = v3_fixture();
    let sector_size = built.sector_size;
    let fat_sector = get_u32(&built.bytes, 76);
    let difat_sector = (built.bytes.len() / sector_size - 1) as u32;

    let mut chained = built.bytes.clone();
    for slot in 0..109 {
        put_u32(&mut chained, 76 + slot * 4, FREESECT);
    }
    put_u32(&mut chained, 68, difat_sector);
    put_u32(&mut chained, 72, 1);
    let mut sector = vec![0u8; sector_size];
    let entries_per_sector = sector_size / 4;
    for entry in 0..entries_per_sector - 1 {
        put_u32(&mut sector, entry * 4, if entry == 0 { fat_sector } else { FREESECT });
    }
    put_u32(&mut sector, (entries_per_sector - 1) * 4, ENDOFCHAIN);
    chained.extend_from_slice(&sector);

    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "difat.msi", &chained);
    let mut archive = open(&path, OpenOptions::default()).expect("the DIFAT chain is followed");
    let index = indices(archive.as_ref());
    assert_eq!(extract(archive.as_mut(), index["readme.txt"]), b"hello root");

    // Two DIFAT sectors whose second link points back at the first must be rejected.
    let mut looped = chained.clone();
    put_u32(&mut looped, 72, 2);
    let last = (entries_per_sector - 1) * 4;
    let difat_at = (difat_sector as usize + 1) * sector_size;
    put_u32(&mut looped, difat_at + last, difat_sector);
    assert!(matches!(open_error(&looped), Error::Damaged(_)));
}

#[test]
fn unsupported_versions_are_named() {
    let (built, _, _, _) = v3_fixture();
    let mut future = built.bytes.clone();
    put_u16(&mut future, 26, 5);
    match compound_open_error(&future) {
        Error::Unsupported(message) => assert!(message.contains("version"), "{message}"),
        other => panic!("expected Unsupported, got {other:?}"),
    }
}

#[test]
fn encrypted_office_streams_are_detected_without_changing_the_listing() {
    let dir = tempfile::tempdir().expect("a temporary folder");

    let plain = build(
        3,
        &[stream("WordDocument", b"plain"), stream("1Table", b"table")],
    );
    let path = write(&dir, "plain.doc", &plain.bytes);
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let encrypted = build(
        3,
        &[
            stream("EncryptionInfo", b"info"),
            stream("EncryptedPackage", b"ciphertext"),
            stream("readme.txt", b"still listed"),
        ],
    );
    let path = write(&dir, "secret.docx", &encrypted.bytes);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));
    let archive = open(&path, OpenOptions::default()).expect("the compound opens");
    let names: HashSet<String> = archive.entries().iter().map(|entry| entry.name.clone()).collect();
    assert!(names.contains("EncryptionInfo"));
    assert!(names.contains("EncryptedPackage"));
    assert!(names.contains("readme.txt"));
    assert!(archive.entries().iter().all(|entry| !entry.encrypted));

    let mixed = build(
        3,
        &[storage(
            "Encrypted",
            vec![stream("ENCRYPTIONINFO", b"x")],
        )],
    );
    let path = write(&dir, "mixed.docx", &mixed.bytes);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let package_only = build(3, &[stream("encryptedpackage", b"x")]);
    let path = write(&dir, "package-only.docx", &package_only.bytes);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let info_only = build(3, &[stream("encryptioninfo", b"")]);
    let path = write(&dir, "info-only.docx", &info_only.bytes);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));
}

#[test]
fn duplicate_siblings_do_not_loop_and_invalid_ones_are_rejected() {
    let (built, _, _, _) = v3_fixture();
    let sector_size = built.sector_size;
    let directory_sector = get_u32(&built.bytes, 48) as usize;
    let directory_at = (directory_sector + 1) * sector_size;
    let root_child = get_u32(&built.bytes, directory_at + 76);
    assert_ne!(root_child, NOSTREAM);
    let child_at = directory_at + root_child as usize * 128;

    // Point a node's left sibling at itself: the walk must skip the repeat instead of looping.
    let mut cycle = built.bytes.clone();
    put_u32(&mut cycle, child_at + 68, root_child);
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "cycle.msi", &cycle);
    let archive = open(&path, OpenOptions::default()).expect("a repeated sibling is skipped");
    assert!(!archive.entries().is_empty());

    // A sibling id beyond the directory is damage.
    let mut invalid = built.bytes.clone();
    put_u32(&mut invalid, child_at + 68, 9999);
    assert!(matches!(open_error(&invalid), Error::Damaged(_)));
}
