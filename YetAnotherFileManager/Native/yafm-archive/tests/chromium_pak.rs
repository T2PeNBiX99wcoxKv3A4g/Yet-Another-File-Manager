//! Chromium / NW.js DataPack fixtures built byte by byte.
//!
//! These cover the version 4 and version 5 headers, resource and alias tables, content-based
//! extensions, range reads, capability reporting, and strict detection against damaged or
//! unrelated `.pak` files.

use std::fs;
use std::path::{Path, PathBuf};

use tempfile::TempDir;
use yafm_archive::container::chromium_pak;
use yafm_archive::format::capabilities;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

fn save(root: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = root.path().join(name);
    fs::write(&path, bytes).expect("a fixture file");
    path
}

fn pack_v5(resources: &[(u16, &[u8])], aliases: &[(u16, u16)]) -> Vec<u8> {
    let entry_count = resources.len() + 1;
    let table_len = entry_count * 6;
    let alias_len = aliases.len() * 4;
    let mut data_start = 12 + table_len + alias_len;

    let mut out = Vec::new();
    out.extend_from_slice(&5u32.to_le_bytes());
    out.push(1); // UTF-8 text resources.
    out.extend_from_slice(&[0, 0, 0]);
    out.extend_from_slice(&(resources.len() as u16).to_le_bytes());
    out.extend_from_slice(&(aliases.len() as u16).to_le_bytes());

    let mut palette = Vec::new();
    for &(id, bytes) in resources {
        out.extend_from_slice(&id.to_le_bytes());
        out.extend_from_slice(&(data_start as u32).to_le_bytes());
        palette.extend_from_slice(bytes);
        data_start += bytes.len();
    }
    out.extend_from_slice(&0u16.to_le_bytes());
    out.extend_from_slice(&(data_start as u32).to_le_bytes());

    for &(id, entry_index) in aliases {
        out.extend_from_slice(&id.to_le_bytes());
        out.extend_from_slice(&entry_index.to_le_bytes());
    }

    out.extend_from_slice(&palette);
    out
}

fn pack_v4(resources: &[(u16, &[u8])]) -> Vec<u8> {
    let entry_count = resources.len() + 1;
    let mut data_start = 9 + entry_count * 6;

    let mut out = Vec::new();
    out.extend_from_slice(&4u32.to_le_bytes());
    out.extend_from_slice(&(resources.len() as u32).to_le_bytes());
    out.push(1);

    let mut palette = Vec::new();
    for &(id, bytes) in resources {
        out.extend_from_slice(&id.to_le_bytes());
        out.extend_from_slice(&(data_start as u32).to_le_bytes());
        palette.extend_from_slice(bytes);
        data_start += bytes.len();
    }
    out.extend_from_slice(&0u16.to_le_bytes());
    out.extend_from_slice(&(data_start as u32).to_le_bytes());

    out.extend_from_slice(&palette);
    out
}

fn find(archive: &Box<dyn Archive>, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("no member named {name}"))
}

fn extract(archive: &mut Box<dyn Archive>, index: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("extract");
    out
}

fn range(archive: &mut Box<dyn Archive>, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive
        .extract_range(index, offset, len, &mut out)
        .expect("range");
    out
}

fn head(path: &Path) -> Vec<u8> {
    let bytes = fs::read(path).expect("the fixture bytes");
    bytes[..bytes.len().min(0x8008)].to_vec()
}

fn open_chromium(path: &Path) -> Result<Box<dyn Archive>, Error> {
    chromium_pak::open(path, OpenOptions::default())
}

#[test]
fn chromium_packs_are_detected_by_header_even_without_the_pak_extension() {
    let dir = TempDir::new().expect("a scratch folder");
    let bytes = pack_v5(&[(17, b"hello")], &[]);

    let named = save(&dir, "resources.pak", &bytes);
    assert_eq!(detect(&named).expect("a format"), Format::ChromiumPak);
    assert_eq!(chromium_pak::signature(&named, &head(&named)), Some(Format::ChromiumPak));

    let renamed = save(&dir, "resources.bin", &bytes);
    assert_eq!(detect(&renamed).expect("a format"), Format::ChromiumPak);

    // A plain `.pak` with no DataPack header still falls back to Unreal's extension rule.
    let random = save(&dir, "random.pak", b"not any pak at all");
    assert_eq!(detect(&random).expect("a format"), Format::UnrealPak);
    assert_eq!(chromium_pak::signature(&random, &head(&random)), None);
}

#[test]
fn v5_lists_extracts_and_ranges_resources_without_duplicating_aliases() {
    let dir = TempDir::new().expect("a scratch folder");
    let png = b"\x89PNG\r\n\x1A\nthe png bytes";
    let json = b"  {\n  \"name\": \"value\"\n}";
    let text = b"a plain text resource\n";
    let empty: &[u8] = b"";
    let gzip = b"\x1F\x8B\x08\0gzip payload";
    let resources: &[(u16, &[u8])] = &[
        (163, png),
        (200, json),
        (300, text),
        (400, empty),
        (13270, gzip),
    ];
    let bytes = pack_v5(resources, &[(10305, 0), (10376, 1), (10999, 4)]);
    let path = save(&dir, "nw_100_percent.pak", &bytes);

    assert_eq!(detect(&path).expect("a format"), Format::ChromiumPak);
    let mut archive = open(&path, OpenOptions::default()).expect("a Chromium pack");
    assert_eq!(archive.format(), Format::ChromiumPak);

    let names: Vec<&str> = archive
        .entries()
        .iter()
        .map(|entry| entry.name.as_str())
        .collect();
    assert_eq!(
        names,
        [
            "resource-00163.png",
            "resource-00200.json",
            "resource-00300.txt",
            "resource-00400.bin",
            "resource-13270.gz",
        ]
    );
    assert_eq!(archive.entries().len(), resources.len());

    for (index, &(_, expected)) in resources.iter().enumerate() {
        let entry = &archive.entries()[index];
        assert_eq!(entry.size, expected.len() as u64);
        assert_eq!(entry.compressed, expected.len() as u64);
        assert_eq!(entry.method, Method::Store);
        assert!(!entry.is_directory);
        assert!(!entry.encrypted);
        assert_eq!(entry.modified, None);
        assert_eq!(extract(&mut archive, index), expected);
    }

    let png_index = find(&archive, "resource-00163.png");
    assert_eq!(range(&mut archive, png_index, 1, 4), &png[1..5]);
    assert_eq!(range(&mut archive, png_index, 8, 100), &png[8..]);
    assert_eq!(range(&mut archive, png_index, png.len() as u64, 4), b"");
    assert_eq!(range(&mut archive, png_index, 4, 0), b"");

    let empty_index = find(&archive, "resource-00400.bin");
    assert_eq!(extract(&mut archive, empty_index), b"");
    assert_eq!(range(&mut archive, empty_index, 0, 10), b"");
}

#[test]
fn v4_packs_open_and_report_their_resources() {
    let dir = TempDir::new().expect("a scratch folder");
    let image = b"GIF89a image bytes";
    let bytes = pack_v4(&[(1, image), (2, b"plain")]);
    let path = save(&dir, "legacy.bin", &bytes);

    assert_eq!(detect(&path).expect("a format"), Format::ChromiumPak);
    let mut archive = open(&path, OpenOptions::default()).expect("a v4 pack");
    assert_eq!(archive.format(), Format::ChromiumPak);
    let names: Vec<&str> = archive
        .entries()
        .iter()
        .map(|entry| entry.name.as_str())
        .collect();
    assert_eq!(names, ["resource-00001.gif", "resource-00002.txt"]);
    assert_eq!(extract(&mut archive, 0), image);
    assert_eq!(extract(&mut archive, 1), b"plain");
}

#[test]
fn chromium_pack_capabilities_are_read_only_and_extractable() {
    let dir = TempDir::new().expect("a scratch folder");
    let bytes = pack_v5(&[(10, b"hello")], &[]);
    let path = save(&dir, "resources.pak", &bytes);

    let answer = capabilities(&path);
    assert!(answer.is_archive);
    assert_eq!("chromium-pak", answer.format);
    assert_eq!(Format::ChromiumPak.id(), "chromium-pak");
    assert_eq!(Format::ChromiumPak.id(), answer.format);
    assert!(!answer.writable);
    assert!(!answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(!answer.supports_in_place);
    assert!(!Format::ChromiumPak.supports_encoding());
    assert!(Format::ChromiumPak.readable());
}

#[test]
fn damaged_or_ambiguous_headers_are_rejected() {
    let dir = TempDir::new().expect("a scratch folder");

    // A bare header with no resource table must not be detected or opened.
    let mut bare = vec![0u8; 12];
    bare[..4].copy_from_slice(&5u32.to_le_bytes());
    bare[4] = 1;
    bare[8..10].copy_from_slice(&2u16.to_le_bytes());
    let bare_path = save(&dir, "bare.pak", &bare);
    assert_eq!(chromium_pak::signature(&bare_path, &head(&bare_path)), None);
    assert_ne!(
        detect(&bare_path).expect("a format"),
        Format::ChromiumPak
    );
    assert!(matches!(
        open_chromium(&bare_path),
        Err(Error::Damaged(_))
    ));

    // Truncated header, unsupported version and bad encoding are all refused.
    let mut truncated = pack_v5(&[(1, b"a")], &[]);
    truncated.truncate(11);
    let truncated_path = save(&dir, "truncated.pak", &truncated);
    assert_eq!(chromium_pak::signature(&truncated_path, &head(&truncated_path)), None);
    assert!(matches!(
        open_chromium(&truncated_path),
        Err(Error::Damaged(_))
    ));

    let mut bad_version = pack_v5(&[(1, b"a")], &[]);
    bad_version[..4].copy_from_slice(&6u32.to_le_bytes());
    let bad_version_path = save(&dir, "v6.pak", &bad_version);
    assert_eq!(chromium_pak::signature(&bad_version_path, &head(&bad_version_path)), None);
    assert!(matches!(
        open_chromium(&bad_version_path),
        Err(Error::Damaged(_))
    ));

    let mut bad_encoding = pack_v5(&[(1, b"a")], &[]);
    bad_encoding[4] = 3;
    let bad_encoding_path = save(&dir, "encoding.pak", &bad_encoding);
    assert_eq!(
        chromium_pak::signature(&bad_encoding_path, &head(&bad_encoding_path)),
        None
    );
    assert!(matches!(
        open_chromium(&bad_encoding_path),
        Err(Error::Damaged(_))
    ));

    // The table extending past EOF is not a pack.
    let mut past_end = pack_v5(&[(1, b"a")], &[]);
    past_end[8..10].copy_from_slice(&3u16.to_le_bytes());
    let past_end_path = save(&dir, "past-end.pak", &past_end);
    assert_eq!(
        chromium_pak::signature(&past_end_path, &head(&past_end_path)),
        None
    );
    assert!(matches!(
        open_chromium(&past_end_path),
        Err(Error::Damaged(_))
    ));

    // A resource offset pointing into the header or before the previous resource is damaged.
    let valid = pack_v5(&[(1, b"a"), (2, b"b")], &[(9, 0)]);
    let mut inside_header = valid.clone();
    inside_header[14..18].copy_from_slice(&0u32.to_le_bytes());
    let inside_header_path = save(&dir, "inside-header.pak", &inside_header);
    assert_eq!(
        chromium_pak::signature(&inside_header_path, &head(&inside_header_path)),
        None
    );
    assert!(matches!(
        open_chromium(&inside_header_path),
        Err(Error::Damaged(_))
    ));

    let mut decreasing = valid.clone();
    decreasing[20..24].copy_from_slice(&12u32.to_le_bytes());
    let decreasing_path = save(&dir, "decreasing.pak", &decreasing);
    assert_eq!(
        chromium_pak::signature(&decreasing_path, &head(&decreasing_path)),
        None
    );
    assert!(matches!(
        open_chromium(&decreasing_path),
        Err(Error::Damaged(_))
    ));

    // Resource ids must be strictly increasing, and aliases must point at a real entry.
    let mut unsorted = valid.clone();
    unsorted[12..14].copy_from_slice(&2u16.to_le_bytes());
    let unsorted_path = save(&dir, "unsorted.pak", &unsorted);
    assert_eq!(
        chromium_pak::signature(&unsorted_path, &head(&unsorted_path)),
        None
    );
    assert!(matches!(
        open_chromium(&unsorted_path),
        Err(Error::Damaged(_))
    ));

    let mut bad_alias = valid;
    let alias_at = 12 + 3 * 6;
    bad_alias[alias_at + 2..alias_at + 4].copy_from_slice(&2u16.to_le_bytes());
    let bad_alias_path = save(&dir, "bad-alias.pak", &bad_alias);
    assert_eq!(
        chromium_pak::signature(&bad_alias_path, &head(&bad_alias_path)),
        None
    );
    assert!(matches!(
        open_chromium(&bad_alias_path),
        Err(Error::Damaged(_))
    ));
}
