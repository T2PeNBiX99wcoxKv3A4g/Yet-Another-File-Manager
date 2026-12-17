//! Rockstar IMG archives (GTA III/Vice City v1, San Andreas v2, GTA IV v3), built here by hand.
//!
//! Every fixture is assembled field by field in this file, so no game installation or external tool
//! is needed. The v3 layout follows the 20-byte header, 16-byte entry and NUL-separated name table
//! documented by the IMG archives and used by SparkIV; resource entries differ only in how their
//! stored byte length is derived.

use std::io::Write;
use std::path::{Path, PathBuf};

use tempfile::TempDir;
use yafm_archive::container::rockstar_img;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

const SECTOR: usize = 2048;

fn write_into(directory: &Path, name: &str, bytes: &[u8]) -> PathBuf {
    let path = directory.join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    path
}

fn fixture(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = write_into(directory.path(), name, bytes);
    (directory, path)
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive.entries().iter().map(|entry| entry.name.clone()).collect()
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

fn pattern(len: usize) -> Vec<u8> {
    (0..len).map(|index| (index % 251) as u8).collect()
}

fn sector_with(payload: &[u8]) -> Vec<u8> {
    assert!(payload.len() <= SECTOR);
    let mut sector = vec![0u8; SECTOR];
    sector[..payload.len()].copy_from_slice(payload);
    sector
}

fn entry_v1(offset: u32, sectors: u32, name: &[u8]) -> [u8; 32] {
    assert!(name.len() <= 24);
    let mut entry = [0u8; 32];
    entry[0..4].copy_from_slice(&offset.to_le_bytes());
    entry[4..8].copy_from_slice(&sectors.to_le_bytes());
    entry[8..8 + name.len()].copy_from_slice(name);
    entry
}

fn entry_v2(offset: u32, streaming: u16, in_archive: u16, name: &[u8]) -> [u8; 32] {
    assert!(name.len() <= 24);
    let mut entry = [0u8; 32];
    entry[0..4].copy_from_slice(&offset.to_le_bytes());
    entry[4..6].copy_from_slice(&streaming.to_le_bytes());
    entry[6..8].copy_from_slice(&in_archive.to_le_bytes());
    entry[8..8 + name.len()].copy_from_slice(name);
    entry
}

fn entry_v3(first: u32, resource_type: u32, sector: u32, used_blocks: u16, flags: u16) -> [u8; 16] {
    let mut entry = [0u8; 16];
    entry[0..4].copy_from_slice(&first.to_le_bytes());
    entry[4..8].copy_from_slice(&resource_type.to_le_bytes());
    entry[8..12].copy_from_slice(&sector.to_le_bytes());
    entry[12..14].copy_from_slice(&used_blocks.to_le_bytes());
    entry[14..16].copy_from_slice(&flags.to_le_bytes());
    entry
}

fn v3_header(count: u32, table_size: u32, entry_size: u16) -> Vec<u8> {
    let mut header = Vec::with_capacity(20);
    header.extend_from_slice(&[0x52, 0x2A, 0x4E, 0xA9]);
    header.extend_from_slice(&3u32.to_le_bytes());
    header.extend_from_slice(&count.to_le_bytes());
    header.extend_from_slice(&table_size.to_le_bytes());
    header.extend_from_slice(&entry_size.to_le_bytes());
    header.extend_from_slice(&0u16.to_le_bytes());
    header
}

fn not_rockstar_img(format: &Format) -> bool {
    *format != Format::RockstarImg
}

// ---------------------------------------------------------------- v1

#[test]
fn v1_archive_lists_extracts_and_reads_ranges() {
    let mut image = Vec::new();
    image.extend(sector_with(b"hello v1"));
    image.extend(pattern(SECTOR * 2));
    assert_eq!(image.len(), SECTOR * 3);

    let mut dir = Vec::new();
    dir.extend(entry_v1(0, 1, b"alpha.txt"));
    dir.extend(entry_v1(1, 2, b"big.bin"));
    dir.extend(entry_v1(3, 0, b"empty.dat"));
    // A duplicate name is kept as its own member rather than merged with the first.
    dir.extend(entry_v1(1, 1, b"alpha.txt"));

    let directory = tempfile::tempdir().expect("a temporary folder");
    let img = write_into(directory.path(), "style.img", &image);
    write_into(directory.path(), "style.dir", &dir);

    assert_eq!(detect(&img).expect("a format"), Format::RockstarImg);

    let mut archive = open(&img, OpenOptions::default()).expect("an img");
    assert_eq!(archive.format(), Format::RockstarImg);
    assert_eq!(
        names(&*archive),
        ["alpha.txt", "big.bin", "empty.dat", "alpha.txt"]
    );

    let first = (&archive.entries()[0]).clone();
    assert_eq!(first.index, 0);
    assert!(!first.is_directory);
    assert_eq!(first.size, SECTOR as u64);
    assert_eq!(first.compressed, SECTOR as u64);
    assert_eq!(first.crc32, 0);
    assert_eq!(first.method, Method::Store);
    assert!(!first.encrypted);
    assert_eq!(first.modified, None);
    assert_eq!(first.attributes, 0);

    let alpha = sector_with(b"hello v1");
    assert_eq!(read_all(&mut *archive, 0), alpha);
    assert_eq!(read_range(&mut *archive, 0, 6, 2), b"v1");
    assert_eq!(read_range(&mut *archive, 0, 2044, 100), [0u8; 4]);
    assert_eq!(read_range(&mut *archive, 0, 2048, 10), b"");

    let big = pattern(SECTOR * 2);
    assert_eq!(read_all(&mut *archive, 1), big);
    assert_eq!(read_range(&mut *archive, 1, 2046, 10), &big[2046..2056]);

    assert_eq!(archive.entries()[2].size, 0);
    assert_eq!(read_all(&mut *archive, 2), b"");
    assert_eq!(read_range(&mut *archive, 2, 0, 16), b"");

    // The duplicate points at the second sector, not the first.
    assert_eq!(read_all(&mut *archive, 3), pattern(SECTOR));

    for index in [4usize, 99] {
        let mut bytes = Vec::new();
        match archive.extract(index, &mut bytes) {
            Err(Error::Damaged(_)) => {}
            other => panic!("expected a damaged member lookup, got {other:?}"),
        }
        match archive.extract_range(index, 0, 4, &mut bytes) {
            Err(Error::Damaged(_)) => {}
            other => panic!("expected a damaged range lookup, got {other:?}"),
        }
    }
}

#[test]
fn v1_names_are_decoded_and_uppercase_extensions_pair_up() {
    let data = sector_with(b"names");
    let directory = tempfile::tempdir().expect("a temporary folder");
    let img = write_into(directory.path(), "UPPER.IMG", &data);

    let mut dir = Vec::new();
    // Backslash and a Windows-1252 e-acute.
    dir.extend(entry_v1(0, 1, b"sub\\caf\xe9.txt"));
    // A full 24-byte name without a NUL terminator.
    dir.extend(entry_v1(0, 1, b"ABCDEFGHIJKLMNOPQRSTUVWX"));
    write_into(directory.path(), "UPPER.DIR", &dir);

    assert_eq!(detect(&img).expect("a format"), Format::RockstarImg);
    let mut archive = open(&img, OpenOptions::default()).expect("an img");
    assert_eq!(
        names(&*archive),
        ["sub/café.txt", "ABCDEFGHIJKLMNOPQRSTUVWX"]
    );
    assert_eq!(read_all(&mut *archive, 0), data);
}

#[test]
fn v1_missing_or_invalid_parts_are_rejected() {
    // An `.img` with no `.dir` is not claimed as a Rockstar archive by the signature.
    let (_directory, lonely) = fixture("lonely.img", &vec![0u8; SECTOR]);
    assert!(not_rockstar_img(&detect(&lonely).expect("a format")));
    assert!(open(&lonely, OpenOptions::default()).is_err());

    // A random-looking sibling `.dir` does not turn an `.img` into a Rockstar archive.
    let directory = tempfile::tempdir().expect("a temporary folder");
    let img = write_into(directory.path(), "random.img", &vec![0u8; SECTOR]);
    write_into(directory.path(), "random.dir", &[0u8; 32]);
    assert!(not_rockstar_img(&detect(&img).expect("a format")));

    // A `.dir` whose length is not a multiple of 32 is rejected when opening it directly.
    let directory = tempfile::tempdir().expect("a temporary folder");
    let img = write_into(directory.path(), "odd.img", &vec![0u8; SECTOR]);
    let mut odd_dir = entry_v1(0, 1, b"ok.txt").to_vec();
    odd_dir.push(0);
    write_into(directory.path(), "odd.dir", &odd_dir);
    assert!(not_rockstar_img(&detect(&img).expect("a format")));
    match rockstar_img::open(&img, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged dir, got {other:?}", other = other.err()),
    }

    // A valid `.dir` describing more sectors than the `.img` has is detected, then rejected.
    let directory = tempfile::tempdir().expect("a temporary folder");
    let img = write_into(directory.path(), "cut.img", &vec![0u8; SECTOR]);
    write_into(
        directory.path(),
        "cut.dir",
        &entry_v1(0, 2, b"needs-two-sectors.bin"),
    );
    assert_eq!(detect(&img).expect("a format"), Format::RockstarImg);
    match open(&img, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged img, got {other:?}", other = other.err()),
    }

    // A `.dir` with an empty name is malformed and not detected by the signature.
    let directory = tempfile::tempdir().expect("a temporary folder");
    let img = write_into(directory.path(), "blank.img", &vec![0u8; SECTOR]);
    write_into(directory.path(), "blank.dir", &entry_v1(0, 1, b""));
    assert!(not_rockstar_img(&detect(&img).expect("a format")));
    match rockstar_img::open(&img, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged name, got {other:?}", other = other.err()),
    }

    // Only `.img` files pair with a `.dir`.
    let directory = tempfile::tempdir().expect("a temporary folder");
    let other = write_into(directory.path(), "other.bin", &vec![0u8; SECTOR]);
    write_into(directory.path(), "other.dir", &entry_v1(0, 1, b"x.bin"));
    assert!(not_rockstar_img(&detect(&other).expect("a format")));

    // A `.dir` claiming a sector range that overflows the image is damaged.
    let directory = tempfile::tempdir().expect("a temporary folder");
    let img = write_into(directory.path(), "huge.img", &vec![0u8; SECTOR]);
    write_into(
        directory.path(),
        "huge.dir",
        &entry_v1(u32::MAX, u32::MAX, b"huge.bin"),
    );
    match rockstar_img::open(&img, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged range, got {other:?}", other = other.err()),
    }
}

// ---------------------------------------------------------------- v2

#[test]
fn v2_archive_lists_extracts_and_reads_ranges() {
    // Header + four 32-byte entries is 136 bytes, so sector 1 is the first safe data sector.
    let mut image = vec![0u8; SECTOR];
    let one = sector_with(b"v2 one");
    image.extend(&one);
    let two = pattern(SECTOR * 2);
    image.extend(&two);
    let fallback = sector_with(b"fallback");
    image.extend(&fallback);
    assert_eq!(image.len(), SECTOR * 5);

    let mut bytes = b"VER2".to_vec();
    bytes.extend_from_slice(&4u32.to_le_bytes());
    bytes.extend_from_slice(&entry_v2(1, 1, 0, b"one.txt"));
    bytes.extend_from_slice(&entry_v2(2, 2, 0, b"two.bin"));
    // Streaming size zero falls back to the second size word.
    bytes.extend_from_slice(&entry_v2(4, 0, 1, b"fallback.dat"));
    bytes.extend_from_slice(&entry_v2(5, 0, 0, b"empty.dat"));
    bytes.resize(SECTOR, 0);
    bytes.extend_from_slice(&image[SECTOR..]);

    let (_directory, path) = fixture("v2.img", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::RockstarImg);

    let mut archive = open(&path, OpenOptions::default()).expect("a v2 img");
    assert_eq!(archive.format(), Format::RockstarImg);
    assert_eq!(
        names(&*archive),
        ["one.txt", "two.bin", "fallback.dat", "empty.dat"]
    );
    assert_eq!(archive.entries()[0].size, SECTOR as u64);
    assert_eq!(archive.entries()[1].size, (SECTOR * 2) as u64);
    assert_eq!(archive.entries()[2].size, SECTOR as u64);
    assert_eq!(archive.entries()[3].size, 0);
    assert_eq!(archive.entries()[1].method, Method::Store);

    assert_eq!(read_all(&mut *archive, 0), one);
    assert_eq!(read_range(&mut *archive, 0, 3, 3), b"one");
    assert_eq!(read_all(&mut *archive, 1), two);
    assert_eq!(read_range(&mut *archive, 1, 2046, 10), &two[2046..2056]);
    assert_eq!(read_range(&mut *archive, 1, 4096, 10), b"");
    assert_eq!(read_all(&mut *archive, 2), fallback);
    assert_eq!(read_all(&mut *archive, 3), b"");
    assert_eq!(read_range(&mut *archive, 3, 0, 10), b"");
}

#[test]
fn v2_damaged_headers_and_ranges_are_rejected() {
    // A VER2 magic with only a partial count is not enough to open; the signature still names it.
    let (_directory, short) = fixture("short.img", b"VER2\x02\x00");
    assert_eq!(detect(&short).expect("a format"), Format::RockstarImg);
    match open(&short, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged header, got {other:?}", other = other.err()),
    }
    // The raw signature helper only needs the magic prefix.
    assert_eq!(
        rockstar_img::signature(Path::new("short.img"), b"VER2"),
        Some(Format::RockstarImg)
    );

    // The directory is cut short of the entry count.
    let mut truncated = b"VER2".to_vec();
    truncated.extend_from_slice(&2u32.to_le_bytes());
    truncated.extend_from_slice(&entry_v2(1, 1, 0, b"one.txt"));
    let (_directory, path) = fixture("truncated.img", &truncated);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged directory, got {other:?}", other = other.err()),
    }

    // An absurd entry count is refused before it is allocated or read.
    let mut huge = b"VER2".to_vec();
    huge.extend_from_slice(&u32::MAX.to_le_bytes());
    let (_directory, path) = fixture("huge.img", &huge);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected too many entries, got {other:?}", other = other.err()),
    }

    // An entry that points back into the header/table is malformed.
    let mut overlap = b"VER2".to_vec();
    overlap.extend_from_slice(&1u32.to_le_bytes());
    overlap.extend_from_slice(&entry_v2(0, 1, 0, b"overlap.bin"));
    overlap.resize(SECTOR * 2, 0);
    let (_directory, path) = fixture("overlap.img", &overlap);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected an overlapping entry, got {other:?}", other = other.err()),
    }

    // An entry past the end of the file is malformed.
    let mut past = b"VER2".to_vec();
    past.extend_from_slice(&1u32.to_le_bytes());
    past.extend_from_slice(&entry_v2(1, 5, 0, b"past.bin"));
    past.resize(SECTOR * 2, 0);
    let (_directory, path) = fixture("past.img", &past);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected an out-of-range entry, got {other:?}", other = other.err()),
    }

    // Offset * 2048 overflows any plausible file.
    let mut far = b"VER2".to_vec();
    far.extend_from_slice(&1u32.to_le_bytes());
    far.extend_from_slice(&entry_v2(u32::MAX, 1, 0, b"far.bin"));
    far.resize(SECTOR * 2, 0);
    let (_directory, path) = fixture("far.img", &far);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected an out-of-range offset, got {other:?}", other = other.err()),
    }
}

// ---------------------------------------------------------------- v3

fn build_v3(entries: &[[u8; 16]], names: &[u8], extra_table_padding: usize) -> Vec<u8> {
    let table_size = entries.len() * 16 + names.len() + extra_table_padding;
    let mut bytes = v3_header(entries.len() as u32, table_size as u32, 16);
    for entry in entries {
        bytes.extend_from_slice(entry);
    }
    bytes.extend_from_slice(names);
    bytes.resize(bytes.len() + extra_table_padding, 0);
    bytes
}

#[test]
fn v3_archive_lists_extracts_and_reads_ranges() {
    let name_table = b"readme.txt\0model.wft\0empty.bin\0";
    let entries = [
        entry_v3(11, 0x01, 1, 1, 0),
        // Top two bits mark a RAGE resource; low 11 bits of flags hold 17 bytes of padding.
        entry_v3(0x8000_0000, 0x6E, 2, 2, 0x2011),
        entry_v3(0, 0x01, 4, 0, 0),
    ];
    let mut bytes = build_v3(&entries, name_table, 0);
    bytes.resize(SECTOR, 0);
    let mut readme = vec![0u8; SECTOR];
    readme[..11].copy_from_slice(b"hello v3!!\n");
    bytes.extend(readme);
    let mut resource = pattern(SECTOR * 2);
    // The final 17 bytes are padding and must not be part of the resource.
    for byte in &mut resource[SECTOR * 2 - 17..] {
        *byte = 0xEE;
    }
    bytes.extend(resource);
    let total_sectors = bytes.len() / SECTOR;
    assert_eq!(total_sectors, 4);

    let (_directory, path) = fixture("gta4.img", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::RockstarImg);

    let mut archive = open(&path, OpenOptions::default()).expect("a v3 img");
    assert_eq!(archive.format(), Format::RockstarImg);
    assert_eq!(names(&*archive), ["readme.txt", "model.wft", "empty.bin"]);
    assert_eq!(archive.entries()[0].size, 11);
    assert_eq!(archive.entries()[1].size, (SECTOR * 2 - 17) as u64);
    assert_eq!(archive.entries()[2].size, 0);
    assert_eq!(archive.entries()[1].method, Method::Store);

    assert_eq!(read_all(&mut *archive, 0), b"hello v3!!\n");
    assert_eq!(read_range(&mut *archive, 0, 6, 3), b"v3!");
    assert_eq!(read_range(&mut *archive, 0, 9, 100), b"!\n");
    assert_eq!(read_range(&mut *archive, 0, 11, 4), b"");

    let raw_resource = pattern(SECTOR * 2 - 17);
    assert_eq!(read_all(&mut *archive, 1), raw_resource);
    assert_eq!(
        read_range(&mut *archive, 1, (SECTOR * 2 - 20) as u64, 100),
        &raw_resource[SECTOR * 2 - 20..]
    );
    assert_eq!(read_range(&mut *archive, 1, (SECTOR * 2 - 17) as u64, 4), b"");

    assert_eq!(read_all(&mut *archive, 2), b"");
}

#[test]
fn v3_names_are_separated_by_nul_and_sanitised() {
    let name_table = b"first.bin\0sub\\second.bin\0";
    let entries = [
        entry_v3(4, 1, 1, 1, 0),
        entry_v3(4, 1, 1, 1, 0),
    ];
    let mut bytes = build_v3(&entries, name_table, 0);
    bytes.resize(SECTOR, 0);
    bytes.extend_from_slice(b"data");
    bytes.resize(bytes.len() + SECTOR - 4, 0);
    let (_directory, path) = fixture("names.img", &bytes);

    let mut archive = open(&path, OpenOptions::default()).expect("a v3 img");
    assert_eq!(names(&*archive), ["first.bin", "sub/second.bin"]);
    assert_eq!(read_all(&mut *archive, 0), b"data");
    assert_eq!(read_all(&mut *archive, 1), b"data");
}

#[test]
fn v3_encrypted_or_damaged_headers_are_rejected() {
    // An encrypted header has no visible magic; opening it as a v3 image says so clearly rather
    // than returning bytes from a guessed layout.
    let (_directory, encrypted) = fixture("encrypted.img", &[0xABu8; SECTOR]);
    assert!(not_rockstar_img(&detect(&encrypted).expect("a format")));
    match rockstar_img::open(&encrypted, OpenOptions::default()) {
        Err(Error::Unsupported(message)) => {
            assert_eq!(message, "encrypted GTA IV IMG header");
        }
        other => panic!("expected an unsupported encrypted header, got {other:?}", other = other.err()),
    }

    // A truncated header is still named by its magic, then rejected on open.
    let (_directory, cut) = fixture("cut.img", &[0x52, 0x2A, 0x4E, 0xA9]);
    assert_eq!(detect(&cut).expect("a format"), Format::RockstarImg);
    match open(&cut, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged header, got {other:?}", other = other.err()),
    }

    // An unknown version with the v3 magic is refused as unsupported.
    let mut wrong_version = v3_header(0, 0, 16);
    wrong_version[4..8].copy_from_slice(&2u32.to_le_bytes());
    let (_directory, path) = fixture("version.img", &wrong_version);
    match open(&path, OpenOptions::default()) {
        Err(Error::Unsupported(_)) => {}
        other => panic!("expected an unsupported version, got {other:?}", other = other.err()),
    }

    // A table entry size other than 16 is malformed.
    let (_directory, path) = fixture("entrysize.img", &v3_header(0, 0, 20));
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged entry size, got {other:?}", other = other.err()),
    }

    // A table size smaller than its entries is malformed.
    let (_directory, path) = fixture("smalltable.img", &v3_header(1, 8, 16));
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged table, got {other:?}", other = other.err()),
    }

    // A table cut off by the file is malformed.
    let (_directory, path) = fixture("cuttable.img", &v3_header(1, 4096, 16));
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged table, got {other:?}", other = other.err()),
    }

    // Too many entries are refused before allocation.
    let (_directory, path) = fixture("many.img", &v3_header(1_000_001, 0, 16));
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected too many entries, got {other:?}", other = other.err()),
    }

    // An entry without a name in the name table is malformed.
    let entries = [entry_v3(0, 1, 1, 0, 0)];
    let mut bytes = build_v3(&entries, b"", 0);
    bytes.resize(SECTOR, 0);
    let (_directory, path) = fixture("noname.img", &bytes);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected a damaged name table, got {other:?}", other = other.err()),
    }

    // An entry that overlaps the table is malformed.
    let entries = [entry_v3(4, 1, 0, 1, 0)];
    let mut bytes = build_v3(&entries, b"over.bin\0", 0);
    bytes.resize(SECTOR * 2, 0);
    let (_directory, path) = fixture("overlap.img", &bytes);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected an overlapping entry, got {other:?}", other = other.err()),
    }

    // Resource padding larger than the used blocks is malformed.
    let entries = [entry_v3(0x8000_0000, 0, 1, 0, 1)];
    let mut bytes = build_v3(&entries, b"pad.bin\0", 0);
    bytes.resize(SECTOR * 2, 0);
    let (_directory, path) = fixture("padding.img", &bytes);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected damaged padding, got {other:?}", other = other.err()),
    }

    // An entry extending past the end of the file is malformed.
    let entries = [entry_v3(4096, 1, 1, 2, 0)];
    let mut bytes = build_v3(&entries, b"past.bin\0", 0);
    bytes.resize(SECTOR * 2, 0);
    let (_directory, path) = fixture("past.img", &bytes);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected an out-of-range entry, got {other:?}", other = other.err()),
    }
}

// ---------------------------------------------------------------- real archives (manual)

/// Manual check against archives on this machine; ignored because it needs `K:` and a game install.
#[test]
#[ignore = "reads real GTA archives from K: when present"]
fn manual_real_archives() {
    let cases: &[(&str, &Path)] = &[
        ("v1 reVC gta3.img", Path::new(r"K:\reVC\models\gta3.img")),
        (
            "v1 reVC game_vc.img",
            Path::new(r"K:\reVC\SOL\CDImages\VC\game_vc.img"),
        ),
        ("v2 SA gta3.img", Path::new(r"K:\SA\models\gta3.img")),
        ("v2 SA player.img", Path::new(r"K:\SA\models\player.img")),
        ("v2 Left 4 Theft zombie.img", Path::new(r"K:\Left 4 Theft\models\zombie.img")),
    ];

    for (label, path) in cases {
        if !path.exists() {
            println!("skipping {label}: {} is not present", path.display());
            continue;
        }
        assert_eq!(detect(path).expect("a format"), Format::RockstarImg, "{label}");
        let mut archive = open(path, OpenOptions::default()).expect("a real archive");
        assert!(!archive.entries().is_empty(), "{label}");
        let first = archive.entries()[0].clone();
        assert_eq!(first.size % SECTOR as u64, 0, "{label}");
        let all = read_all(&mut *archive, 0);
        assert_eq!(all.len() as u64, first.size, "{label}");
        let mut head = Vec::new();
        archive.extract_range(0, 0, 16, &mut head).expect("a range");
        assert_eq!(head.len(), 16.min(all.len()), "{label}");
        println!(
            "{label}: {} entries, first {} ({} bytes)",
            archive.entries().len(),
            first.name,
            first.size
        );
    }
}
