//! Valve VPK packages (Source 1 and Source 2), built byte by byte here.
//!
//! The fixtures cover version 1 and version 2 headers, embedded file data sections, preload bytes,
//! external chunk files (`name_000.vpk` beside `name_dir.vpk`), duplicate directory groups, ranges
//! crossing the preload/archive boundary, and damaged or truncated input. Nothing depends on a
//! locally installed game.

use std::fs;
use std::path::{Path, PathBuf};

use tempfile::TempDir;
use yafm_archive::container::vpk;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

const EMBEDDED: u16 = 0x7FFF;

struct FileRecord {
    filename: String,
    crc: u32,
    preload: Vec<u8>,
    archive: u16,
    offset: u32,
    length: u32,
}

struct PathGroup {
    path: String,
    files: Vec<FileRecord>,
}

struct ExtGroup {
    ext: String,
    paths: Vec<PathGroup>,
}

impl PathGroup {
    fn new(path: &str, files: Vec<FileRecord>) -> Self {
        Self {
            path: path.to_string(),
            files,
        }
    }
}

impl ExtGroup {
    fn new(ext: &str, paths: Vec<PathGroup>) -> Self {
        Self {
            ext: ext.to_string(),
            paths,
        }
    }
}

/// Splits `content` into its inline preload and its archive part, using `preload` bytes up front.
fn record(filename: &str, content: &[u8], preload: usize, archive: u16, offset: u32) -> FileRecord {
    FileRecord {
        filename: filename.to_string(),
        crc: crc32fast::hash(content),
        preload: content[..preload].to_vec(),
        archive,
        offset,
        length: (content.len() - preload) as u32,
    }
}

fn cstr_bytes(out: &mut Vec<u8>, value: &str) {
    out.extend_from_slice(value.as_bytes());
    out.push(0);
}

fn encode_tree(groups: &[ExtGroup]) -> Vec<u8> {
    let mut out = Vec::new();
    for group in groups {
        cstr_bytes(&mut out, &group.ext);
        for path in &group.paths {
            cstr_bytes(&mut out, &path.path);
            for file in &path.files {
                cstr_bytes(&mut out, &file.filename);
                out.extend_from_slice(&file.crc.to_le_bytes());
                out.extend_from_slice(&(file.preload.len() as u16).to_le_bytes());
                out.extend_from_slice(&file.archive.to_le_bytes());
                out.extend_from_slice(&file.offset.to_le_bytes());
                out.extend_from_slice(&file.length.to_le_bytes());
                out.extend_from_slice(&0xFFFFu16.to_le_bytes());
                out.extend_from_slice(&file.preload);
            }
            cstr_bytes(&mut out, "");
        }
        cstr_bytes(&mut out, "");
    }
    cstr_bytes(&mut out, "");
    out
}

fn vpk_v1(tree: &[u8], data: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    out.extend_from_slice(&[0x34, 0x12, 0xAA, 0x55]);
    out.extend_from_slice(&1u32.to_le_bytes());
    out.extend_from_slice(&(tree.len() as u32).to_le_bytes());
    out.extend_from_slice(tree);
    out.extend_from_slice(data);
    out
}

fn vpk_v2(
    tree: &[u8],
    data: &[u8],
    archive_md5: &[u8],
    other_md5: &[u8],
    signature: &[u8],
) -> Vec<u8> {
    let mut out = Vec::new();
    out.extend_from_slice(&[0x34, 0x12, 0xAA, 0x55]);
    out.extend_from_slice(&2u32.to_le_bytes());
    for size in [
        tree.len(),
        data.len(),
        archive_md5.len(),
        other_md5.len(),
        signature.len(),
    ] {
        out.extend_from_slice(&(size as u32).to_le_bytes());
    }
    out.extend_from_slice(tree);
    out.extend_from_slice(data);
    out.extend_from_slice(archive_md5);
    out.extend_from_slice(other_md5);
    out.extend_from_slice(signature);
    out
}

fn write(dir: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.path().join(name);
    fs::write(&path, bytes).expect("the fixture is written");
    path
}

fn open_vpk(path: &Path) -> Box<dyn Archive> {
    open(path, OpenOptions::default()).expect("a VPK archive")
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
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("the member reads");
    out
}

fn read_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive
        .extract_range(index, offset, len, &mut out)
        .expect("the range reads");
    out
}

fn assert_damaged(path: &Path) {
    match open(path, OpenOptions::default()) {
        Ok(_) => panic!("{} should not open", path.display()),
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("{} should be damaged, got {other:?}", path.display()),
    }
}

#[test]
fn v1_embedded_preload_ranges_and_duplicate_directories() {
    let readme = b"Hello, VPK!";
    let guide = b"Guide body";
    let notes = b"Notes!";
    let deep = b"deep-data";
    let again = b"again!";
    let license = b"MIT";

    let mut data = Vec::new();
    data.extend_from_slice(&readme[2..]); // offset 0, length 9
    data.extend_from_slice(guide); // offset 9, length 10
    data.extend_from_slice(&notes[3..]); // offset 19, length 3
    data.extend_from_slice(&deep[1..]); // offset 22, length 8
    data.extend_from_slice(again); // offset 30, length 6
    assert_eq!(data.len(), 36);

    let tree = encode_tree(&[
        ExtGroup::new(
            "txt",
            vec![
                PathGroup::new(" ", vec![record("readme", readme, 2, EMBEDDED, 0)]),
                PathGroup::new("docs", vec![record("guide", guide, 0, EMBEDDED, 9)]),
                PathGroup::new("docs", vec![record("notes", notes, 3, EMBEDDED, 19)]),
                PathGroup::new("docs\\more", vec![record("deep", deep, 1, EMBEDDED, 22)]),
            ],
        ),
        ExtGroup::new(
            "txt",
            vec![PathGroup::new(
                "docs",
                vec![record("again", again, 0, EMBEDDED, 30)],
            )],
        ),
        ExtGroup::new(
            "md",
            vec![PathGroup::new(
                " ",
                vec![record("LICENSE", license, 3, EMBEDDED, 0xFFFF_FFFF)],
            )],
        ),
    ]);
    let bytes = vpk_v1(&tree, &data);
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "sample.vpk", &bytes);

    assert_eq!(vpk::signature(&bytes), Some(Format::Vpk));
    assert_eq!(detect(&path).expect("detected"), Format::Vpk);
    let mut archive = open_vpk(&path);
    assert_eq!(archive.format(), Format::Vpk);
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "readme.txt",
            "docs/guide.txt",
            "docs/notes.txt",
            "docs/more/deep.txt",
            "docs/again.txt",
            "LICENSE.md",
        ]
    );

    let index = find(archive.as_ref(), "readme.txt");
    let entry = &archive.entries()[index];
    assert_eq!(entry.index, index);
    assert!(!entry.is_directory);
    assert_eq!(entry.size, readme.len() as u64);
    assert_eq!(entry.compressed, entry.size);
    assert_eq!(entry.crc32, crc32fast::hash(readme));
    assert_eq!(entry.method, Method::Store);
    assert!(!entry.encrypted);
    assert_eq!(entry.modified, None);
    assert_eq!(entry.attributes, 0);

    for (name, content) in [
        ("readme.txt", readme.as_slice()),
        ("docs/guide.txt", guide.as_slice()),
        ("docs/notes.txt", notes.as_slice()),
        ("docs/more/deep.txt", deep.as_slice()),
        ("docs/again.txt", again.as_slice()),
        ("LICENSE.md", license.as_slice()),
    ] {
        let index = find(archive.as_ref(), name);
        assert_eq!(archive.entries()[index].size, content.len() as u64);
        assert_eq!(archive.entries()[index].crc32, crc32fast::hash(content));
        assert_eq!(read_all(archive.as_mut(), index), content);
    }

    let readme_index = find(archive.as_ref(), "readme.txt");
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 0, 2),
        readme[..2].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 1, 5),
        readme[1..6].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 2, 5),
        readme[2..7].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 8, 100),
        readme[8..].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 11, 5),
        Vec::<u8>::new()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 50, 5),
        Vec::<u8>::new()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 3, 0),
        Vec::<u8>::new()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 0, 100),
        readme.to_vec()
    );

    let notes_index = find(archive.as_ref(), "docs/notes.txt");
    assert_eq!(
        read_range(archive.as_mut(), notes_index, 2, 3),
        notes[2..5].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), notes_index, 4, 10),
        notes[4..].to_vec()
    );

    let license_index = find(archive.as_ref(), "LICENSE.md");
    assert_eq!(
        read_range(archive.as_mut(), license_index, 1, 2),
        b"IT".to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), license_index, 3, 5),
        Vec::<u8>::new()
    );
    assert_eq!(
        read_range(archive.as_mut(), license_index, 0, 10),
        license.to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), license_index, 0, 1),
        b"M".to_vec()
    );
}

#[test]
fn v2_embedded_external_chunks_preload_and_ranges() {
    let embedded = b"EmbeddedData!";
    let second = b"Second";
    let external_zero = b"EXTERNAL-ONE-CONTENT";
    let external_two = b"ChunkTwoPreloadAndData";

    let mut embedded_data = Vec::new();
    embedded_data.extend_from_slice(&embedded[3..]); // offset 0, length 10
    embedded_data.extend_from_slice(second); // offset 10, length 6

    let mut chunk_zero = vec![0xAA; 5];
    chunk_zero.extend_from_slice(&external_zero[4..]); // offset 5, length 16
    chunk_zero.extend_from_slice(&[0xBB; 3]);

    let mut chunk_two = vec![1, 2, 3];
    chunk_two.extend_from_slice(&external_two[6..]); // offset 3, length 16
    chunk_two.extend_from_slice(&[4, 5]);

    let tree = encode_tree(&[
        ExtGroup::new(
            "dat",
            vec![
                PathGroup::new("dir", vec![record("embedded", embedded, 3, EMBEDDED, 0)]),
                PathGroup::new(
                    "dir\\nested",
                    vec![record(
                        "second",
                        second,
                        0,
                        EMBEDDED,
                        embedded[3..].len() as u32,
                    )],
                ),
            ],
        ),
        ExtGroup::new(
            "bin",
            vec![PathGroup::new(
                "ext",
                vec![record("first", external_zero, 4, 0, 5)],
            )],
        ),
        ExtGroup::new(
            "md",
            vec![PathGroup::new(
                "ext\\sub",
                vec![record("README", external_two, 6, 2, 3)],
            )],
        ),
    ]);

    let bytes = vpk_v2(&tree, &embedded_data, &[0xAB; 28], &[0xCD; 48], &[0xEF; 12]);
    let dir = tempfile::tempdir().expect("a temporary folder");
    write(&dir, "pak01_000.vpk", &chunk_zero);
    write(&dir, "pak01_002.vpk", &chunk_two);
    let path = write(&dir, "pak01_dir.vpk", &bytes);

    assert_eq!(detect(&path).expect("detected"), Format::Vpk);
    let mut archive = open_vpk(&path);
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "dir/embedded.dat",
            "dir/nested/second.dat",
            "ext/first.bin",
            "ext/sub/README.md",
        ]
    );

    for (name, content) in [
        ("dir/embedded.dat", embedded.as_slice()),
        ("dir/nested/second.dat", second.as_slice()),
        ("ext/first.bin", external_zero.as_slice()),
        ("ext/sub/README.md", external_two.as_slice()),
    ] {
        let index = find(archive.as_ref(), name);
        let entry = &archive.entries()[index];
        assert_eq!(entry.size, content.len() as u64);
        assert_eq!(entry.compressed, entry.size);
        assert_eq!(entry.crc32, crc32fast::hash(content));
        assert_eq!(entry.method, Method::Store);
        assert_eq!(read_all(archive.as_mut(), index), content);
    }

    let embedded_index = find(archive.as_ref(), "dir/embedded.dat");
    assert_eq!(
        read_range(archive.as_mut(), embedded_index, 2, 6),
        embedded[2..8].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), embedded_index, 10, 100),
        embedded[10..].to_vec()
    );

    let first_index = find(archive.as_ref(), "ext/first.bin");
    assert_eq!(
        read_range(archive.as_mut(), first_index, 2, 7),
        external_zero[2..9].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), first_index, 15, 100),
        external_zero[15..].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), first_index, 0, 100),
        external_zero.to_vec()
    );

    let readme_index = find(archive.as_ref(), "ext/sub/README.md");
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 5, 4),
        external_two[5..9].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 6, 5),
        external_two[6..11].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), readme_index, 0, 100),
        external_two.to_vec()
    );
}

#[test]
fn v1_external_chunk_missing_and_short_chunk_errors() {
    let content = b"EXTERNAL V1 PAYLOAD";
    let mut chunk = vec![0x99; 7];
    chunk.extend_from_slice(&content[4..]);
    chunk.extend_from_slice(&[0x77; 2]);

    let tree = encode_tree(&[ExtGroup::new(
        "bin",
        vec![PathGroup::new(
            "data",
            vec![record("blob", content, 4, 0, 7)],
        )],
    )]);
    let bytes = vpk_v1(&tree, &[]);

    // A working version 1 external chunk named from `mod_dir.vpk` as `mod_000.vpk`.
    let dir = tempfile::tempdir().expect("a temporary folder");
    write(&dir, "mod_000.vpk", &chunk);
    let path = write(&dir, "mod_dir.vpk", &bytes);
    let mut archive = open_vpk(&path);
    let index = find(archive.as_ref(), "data/blob.bin");
    assert_eq!(archive.entries()[index].size, content.len() as u64);
    assert_eq!(read_all(archive.as_mut(), index), content);
    assert_eq!(
        read_range(archive.as_mut(), index, 2, 7),
        content[2..9].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, 4, 5),
        content[4..9].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), index, 18, 100),
        content[18..].to_vec()
    );

    // The directory file still lists the member and its size when the chunk is missing.
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "lost_dir.vpk", &bytes);
    let mut archive = open_vpk(&path);
    assert_eq!(names(archive.as_ref()), vec!["data/blob.bin"]);
    assert_eq!(archive.entries()[0].size, content.len() as u64);
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::Damaged(message)) => assert!(message.contains("missing"), "{message}"),
        other => panic!("a missing chunk should be damaged, got {other:?}"),
    }
    assert!(matches!(
        archive.extract_range(0, 2, 5, &mut Vec::new()),
        Err(Error::Damaged(_))
    ));
    // A range wholly inside the preload does not need the missing chunk.
    let mut preload = Vec::new();
    archive
        .extract_range(0, 0, 2, &mut preload)
        .expect("the preload range");
    assert_eq!(preload, b"EX".to_vec());

    // A chunk too short for the recorded offset and length is damaged, but still lists its size.
    let dir = tempfile::tempdir().expect("a temporary folder");
    write(&dir, "short_000.vpk", &[0u8; 4]);
    let path = write(&dir, "short_dir.vpk", &bytes);
    let mut archive = open_vpk(&path);
    assert_eq!(archive.entries()[0].size, content.len() as u64);
    assert!(matches!(
        archive.extract(0, &mut Vec::new()),
        Err(Error::Damaged(_))
    ));
    assert!(matches!(
        archive.extract_range(0, 4, 5, &mut Vec::new()),
        Err(Error::Damaged(_))
    ));
}

#[test]
fn malformed_truncated_and_unsupported_vpks_are_rejected() {
    assert_eq!(
        vpk::signature(&[0x34, 0x12, 0xAA, 0x55, 1, 0, 0, 0]),
        Some(Format::Vpk)
    );
    assert_eq!(
        vpk::signature(&[0x34, 0x12, 0xAA, 0x55, 2, 0, 0, 0]),
        Some(Format::Vpk)
    );
    assert_eq!(vpk::signature(&[0x34, 0x12, 0xAA, 0x55, 0, 0, 0, 0]), None);
    assert_eq!(vpk::signature(&[0x34, 0x12, 0xAA, 0x55, 3, 0, 0, 0]), None);
    assert_eq!(vpk::signature(&[0x34, 0x12, 0xAA, 0x55, 1, 0, 0]), None);
    assert_eq!(vpk::signature(b"not a vpk at all"), None);

    let dir = tempfile::tempdir().expect("a temporary folder");

    // An empty tree (just the terminator) opens with no members.
    let empty_tree = encode_tree(&[]);
    assert_eq!(empty_tree, vec![0]);
    let path = write(&dir, "empty.vpk", &vpk_v1(&empty_tree, &[]));
    assert!(open_vpk(&path).entries().is_empty());

    // Truncated headers.
    let short_v1 = &vpk_v1(&[0], &[])[..11];
    let path = write(&dir, "short-header.vpk", short_v1);
    assert_damaged(&path);
    let path = write(&dir, "two-byte.vpk", &[0x34, 0x12]);
    assert_damaged(&path);
    let mut short_v2 = vpk_v2(&[0], &[], &[], &[], &[]);
    short_v2.truncate(20);
    let path = write(&dir, "short-v2.vpk", &short_v2);
    assert_damaged(&path);

    // A directory tree that extends past the end of the file.
    let mut bad_tree_size = vec![0x34, 0x12, 0xAA, 0x55];
    bad_tree_size.extend_from_slice(&1u32.to_le_bytes());
    bad_tree_size.extend_from_slice(&100u32.to_le_bytes());
    let path = write(&dir, "tree-past-eof.vpk", &bad_tree_size);
    assert_damaged(&path);

    // Version 2 sections that extend past the end of the file.
    let simple_tree = encode_tree(&[ExtGroup::new(
        "txt",
        vec![PathGroup::new(" ", vec![record("a", b"a", 0, EMBEDDED, 0)])],
    )]);
    let mut sections_past_end = vpk_v2(&simple_tree, b"a", &[], &[], &[]);
    sections_past_end[20..24].copy_from_slice(&1000u32.to_le_bytes());
    let path = write(&dir, "sections-past-eof.vpk", &sections_past_end);
    assert_damaged(&path);

    // Unterminated string, truncated entry fields and truncated preload.
    let path = write(&dir, "unterminated.vpk", &vpk_v1(b"txt", &[]));
    assert_damaged(&path);

    let mut truncated_entry = Vec::new();
    cstr_bytes(&mut truncated_entry, "txt");
    cstr_bytes(&mut truncated_entry, " ");
    cstr_bytes(&mut truncated_entry, "file");
    truncated_entry.extend_from_slice(&[0u8; 10]);
    let path = write(&dir, "truncated-entry.vpk", &vpk_v1(&truncated_entry, &[]));
    assert_damaged(&path);

    let mut truncated_preload = Vec::new();
    cstr_bytes(&mut truncated_preload, "txt");
    cstr_bytes(&mut truncated_preload, " ");
    cstr_bytes(&mut truncated_preload, "file");
    truncated_preload.extend_from_slice(&0u32.to_le_bytes());
    truncated_preload.extend_from_slice(&5u16.to_le_bytes());
    truncated_preload.extend_from_slice(&EMBEDDED.to_le_bytes());
    truncated_preload.extend_from_slice(&0u32.to_le_bytes());
    truncated_preload.extend_from_slice(&0u32.to_le_bytes());
    truncated_preload.extend_from_slice(&0xFFFFu16.to_le_bytes());
    let path = write(
        &dir,
        "preload-past-end.vpk",
        &vpk_v1(&truncated_preload, &[]),
    );
    assert_damaged(&path);

    // An entry terminator other than 0xFFFF.
    let mut bad_terminator = Vec::new();
    cstr_bytes(&mut bad_terminator, "txt");
    cstr_bytes(&mut bad_terminator, " ");
    cstr_bytes(&mut bad_terminator, "file");
    bad_terminator.extend_from_slice(&0u32.to_le_bytes());
    bad_terminator.extend_from_slice(&0u16.to_le_bytes());
    bad_terminator.extend_from_slice(&EMBEDDED.to_le_bytes());
    bad_terminator.extend_from_slice(&0u32.to_le_bytes());
    bad_terminator.extend_from_slice(&1u32.to_le_bytes());
    bad_terminator.extend_from_slice(&0x0000u16.to_le_bytes());
    cstr_bytes(&mut bad_terminator, "");
    cstr_bytes(&mut bad_terminator, "");
    cstr_bytes(&mut bad_terminator, "");
    let path = write(&dir, "bad-terminator.vpk", &vpk_v1(&bad_terminator, b"x"));
    assert_damaged(&path);

    // Embedded data that reaches past the end of the version 1 file.
    let path = write(&dir, "embedded-past-eof.vpk", &vpk_v1(&simple_tree, b""));
    assert_damaged(&path);

    // Non-zero bytes left after the directory tree terminator.
    let mut trailing = encode_tree(&[]);
    trailing.push(b'x');
    let path = write(&dir, "trailing.vpk", &vpk_v1(&trailing, &[]));
    assert_damaged(&path);

    // Version 3 is not defined here and is reported as unsupported, not damaged.
    let mut version3 = vec![0x34, 0x12, 0xAA, 0x55];
    version3.extend_from_slice(&3u32.to_le_bytes());
    version3.extend_from_slice(&1u32.to_le_bytes());
    version3.push(0);
    let path = write(&dir, "version3.vpk", &version3);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));
}
