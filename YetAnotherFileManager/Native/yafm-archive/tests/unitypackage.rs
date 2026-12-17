//! Unity packages are gzipped TARs of `32hex/{pathname,asset,asset.meta,preview.png}` groups;
//! opening one has to show the project tree those groups describe.

use std::io::Write;
use std::path::{Path, PathBuf};

use yafm_archive::{open, Archive, Entry, Error, Format, OpenOptions};

const FILE_GUID: &str = "1b5890b15b26a284f934472ca71a60bb";
const FOLDER_GUID: &str = "2c6901c26c37b395a045583db82b71cc";
const CHILD_GUID: &str = "3d7a12d37d48c406b156694ec93c8200";

fn header(name: &str, flag: u8, size: u64, mode: u32) -> [u8; 512] {
    let mut block = [0u8; 512];
    block[..name.len()].copy_from_slice(name.as_bytes());
    block[100..108].copy_from_slice(octal(u64::from(mode), 7).as_bytes());
    block[108..116].copy_from_slice(octal(0, 7).as_bytes());
    block[116..124].copy_from_slice(octal(0, 7).as_bytes());
    block[124..136].copy_from_slice(octal(size, 11).as_bytes());
    block[136..148].copy_from_slice(octal(1_700_000_000, 11).as_bytes());
    block[148..156].fill(b' ');
    block[156] = flag;
    block[257..263].copy_from_slice(b"ustar\0");
    block[263..265].copy_from_slice(b"00");
    let sum: u32 = block.iter().map(|&byte| u32::from(byte)).sum();
    block[148..156].copy_from_slice(format!("{sum:06o}\0 ").as_bytes());
    block
}

fn octal(value: u64, digits: usize) -> String {
    format!("{value:0digits$o}\0")
}

fn append_member(out: &mut Vec<u8>, name: &str, flag: u8, bytes: &[u8]) {
    out.extend(header(
        name,
        flag,
        bytes.len() as u64,
        if flag == b'5' { 0o755 } else { 0o644 },
    ));
    out.extend(bytes);
    out.extend(vec![0u8; (512 - bytes.len() % 512) % 512]);
}

fn raw_tar(members: &[(&str, u8, &[u8])]) -> Vec<u8> {
    let mut out = Vec::new();
    for &(name, flag, bytes) in members {
        append_member(&mut out, name, flag, bytes);
    }
    out.extend(vec![0u8; 1024]);
    out
}

fn pax_record(key: &str, value: &str) -> Vec<u8> {
    let body = format!(" {key}={value}\n");
    let mut length = body.len() + 1;
    loop {
        let total = length.to_string().len() + body.len();
        if total == length {
            break;
        }
        length = total;
    }
    let mut out = length.to_string().into_bytes();
    out.extend_from_slice(body.as_bytes());
    out
}

fn gzip(bytes: &[u8]) -> Vec<u8> {
    let mut encoder =
        flate2::write::GzEncoder::new(Vec::new(), flate2::Compression::default());
    encoder.write_all(bytes).expect("the tar payload");
    encoder.finish().expect("the gzip stream")
}

fn fixture(dir: &tempfile::TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.path().join(name);
    std::fs::write(&path, bytes).expect("the fixture");
    path
}

fn names(entries: &[Entry]) -> Vec<String> {
    entries.iter().map(|entry| entry.name.clone()).collect()
}

fn extract(archive: &mut Box<dyn Archive>, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("the member");
    bytes
}

fn member<'a>(archive: &'a Box<dyn Archive>, name: &str) -> (usize, &'a Entry) {
    let index = archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("{name} is missing from {:?}", names(archive.entries())));
    (index, &archive.entries()[index])
}

fn assert_raw_group(path: &Path, members: &[(&str, u8, &[u8])]) {
    let mut archive = open(path, OpenOptions::default()).expect("the archive");
    let expected: Vec<String> = members.iter().map(|&(name, _, _)| name.to_string()).collect();
    assert_eq!(names(archive.entries()), expected);
    for (index, &(_, flag, bytes)) in members.iter().enumerate() {
        if flag == b'5' {
            assert!(archive.entries()[index].is_directory);
        } else {
            assert_eq!(extract(&mut archive, index), bytes);
        }
    }
}

#[test]
fn file_group_exposes_asset_and_meta_and_hides_preview() {
    let dir = tempfile::tempdir().expect("a folder");
    let pathname = "Assets/SangouStudio/Models/TestRoom/Table.fbx";
    let asset = b"FBX payload\0with bytes";
    let meta = b"fileFormatVersion: 2\nguid: abc\n";
    let preview = b"not part of the project";
    let extra = b"unexpected group member";
    let readme = b"ordinary archive member";
    let pathname_bytes = [&[0xEF, 0xBB, 0xBF][..], pathname.as_bytes(), b"\r\n"].concat();
    let asset_name = format!("{FILE_GUID}/asset");
    let meta_name = format!("{FILE_GUID}/asset.meta");
    let pathname_name = format!("{FILE_GUID}/pathname");
    let preview_name = format!("{FILE_GUID}/preview.png");
    let extra_name = format!("{FILE_GUID}/thumbnail.extra");
    let members: Vec<(&str, u8, &[u8])> = vec![
        (preview_name.as_str(), b'0', preview),
        (asset_name.as_str(), b'0', asset),
        (meta_name.as_str(), b'0', meta),
        (pathname_name.as_str(), b'0', &pathname_bytes),
        ("docs/readme.txt", b'0', readme),
        (extra_name.as_str(), b'0', extra),
    ];
    let path = fixture(&dir, "sample.unitypackage", &gzip(&raw_tar(&members)));

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(archive.format(), Format::Gzip);
    assert_eq!(
        names(archive.entries()),
        [
            pathname.to_string(),
            format!("{pathname}.meta"),
            "docs/readme.txt".to_string(),
            format!("{FILE_GUID}/thumbnail.extra"),
        ]
    );
    for (index, entry) in archive.entries().iter().enumerate() {
        assert_eq!(entry.index, index);
        assert!(!entry.is_directory);
    }

    let (asset_index, asset_entry) = member(&archive, pathname);
    assert_eq!(asset_index, 0);
    assert_eq!(asset_entry.size, asset.len() as u64);
    assert_eq!(asset_entry.compressed, asset.len() as u64);
    assert_eq!(asset_entry.modified, Some(1_700_000_000_000));
    assert_eq!(extract(&mut archive, 0), asset);

    let (meta_index, meta_entry) = member(&archive, &format!("{pathname}.meta"));
    assert_eq!(meta_index, 1);
    assert_eq!(meta_entry.size, meta.len() as u64);
    assert_eq!(extract(&mut archive, meta_index), meta);

    assert_eq!(extract(&mut archive, 2), readme);
    assert_eq!(extract(&mut archive, 3), extra);
}

#[test]
fn folder_group_synthesizes_a_directory_and_its_meta() {
    let dir = tempfile::tempdir().expect("a folder");
    let folder = "Assets/SangouStudio/TestRoom/Material";
    let child = "Assets/SangouStudio/TestRoom/Material/Glass.mat";
    let folder_meta = b"folder meta";
    let child_asset = b"material bytes";
    let child_meta = b"material meta";
    let folder_path = format!("{folder}\n");
    let child_path = format!("{child}");
    let guid_dir = format!("{FOLDER_GUID}/");
    let root_meta = format!("{FOLDER_GUID}/asset.meta");
    let root_path = format!("{FOLDER_GUID}/pathname");
    let child_asset_name = format!("{CHILD_GUID}/asset");
    let child_meta_name = format!("{CHILD_GUID}/asset.meta");
    let child_path_name = format!("{CHILD_GUID}/pathname");
    let members: Vec<(&str, u8, &[u8])> = vec![
        (guid_dir.as_str(), b'5', b""),
        (root_path.as_str(), b'0', folder_path.as_bytes()),
        (root_meta.as_str(), b'0', folder_meta),
        (child_path_name.as_str(), b'0', child_path.as_bytes()),
        (child_asset_name.as_str(), b'0', child_asset),
        (child_meta_name.as_str(), b'0', child_meta),
    ];
    let path = fixture(&dir, "folder.unitypackage", &gzip(&raw_tar(&members)));

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(
        names(archive.entries()),
        [
            folder.to_string(),
            format!("{folder}.meta"),
            child.to_string(),
            format!("{child}.meta"),
        ]
    );
    let (folder_index, folder_entry) = member(&archive, folder);
    assert_eq!(folder_index, 0);
    assert!(folder_entry.is_directory);
    assert_eq!(folder_entry.size, 0);
    let mut out = Vec::new();
    archive
        .extract(folder_index, &mut out)
        .expect("a directory extracts as nothing");
    assert!(out.is_empty());
    assert!(archive.extract_range(folder_index, 0, 10, &mut out).is_ok());
    assert!(out.is_empty());

    let (meta_index, _) = member(&archive, &format!("{folder}.meta"));
    assert_eq!(extract(&mut archive, meta_index), folder_meta);
    let (child_index, _) = member(&archive, child);
    assert_eq!(extract(&mut archive, child_index), child_asset);
    let (child_meta_index, _) = member(&archive, &format!("{child}.meta"));
    assert_eq!(extract(&mut archive, child_meta_index), child_meta);
}

#[test]
fn pathname_only_group_becomes_an_empty_folder() {
    let dir = tempfile::tempdir().expect("a folder");
    let guid = "7b1e56b7b18cf84ae59aad82fd70c644";
    let pathname = "Assets/TestPack/Empty";
    let pathname_name = format!("{guid}/pathname");
    let pathname_bytes = [&[0xEF, 0xBB, 0xBF][..], pathname.as_bytes(), b"\n"].concat();
    let members: Vec<(&str, u8, &[u8])> =
        vec![(pathname_name.as_str(), b'0', &pathname_bytes)];
    let path = fixture(&dir, "empty-folder.unitypackage", &gzip(&raw_tar(&members)));

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), [pathname]);
    let entry = &archive.entries()[0];
    assert_eq!(entry.index, 0);
    assert!(entry.is_directory);
    assert_eq!(entry.size, 0);
    let mut out = Vec::new();
    archive
        .extract(0, &mut out)
        .expect("an empty folder extracts as nothing");
    assert!(out.is_empty());
}

#[test]
fn pax_bare_guid_directory_is_hidden_beside_mapped_entries() {
    let dir = tempfile::tempdir().expect("a folder");
    let pathname = "Assets/TestPack/Tree/File.fbx";
    let asset = b"pax asset";
    let meta = b"pax meta";
    let record = pax_record("path", FILE_GUID);
    let asset_name = format!("{FILE_GUID}/asset");
    let meta_name = format!("{FILE_GUID}/asset.meta");
    let pathname_name = format!("{FILE_GUID}/pathname");

    let mut tar = Vec::new();
    tar.extend(header("PaxHeaders/x", b'x', record.len() as u64, 0o644));
    tar.extend(&record);
    tar.extend(vec![0u8; (512 - record.len() % 512) % 512]);
    // A PAX directory entry whose path is the bare GUID, without a trailing slash.
    tar.extend(header("placeholder", b'5', 0, 0o755));
    append_member(&mut tar, &asset_name, b'0', asset);
    append_member(&mut tar, &meta_name, b'0', meta);
    append_member(&mut tar, &pathname_name, b'0', pathname.as_bytes());
    // A bare GUID file is not a directory and stays raw.
    append_member(&mut tar, FILE_GUID, b'0', b"bare guid file");
    tar.extend(vec![0u8; 1024]);
    let path = fixture(&dir, "pax-bare-guid.unitypackage", &gzip(&tar));

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(
        names(archive.entries()),
        [
            pathname.to_string(),
            format!("{pathname}.meta"),
            FILE_GUID.to_string(),
        ]
    );
    assert!(archive
        .entries()
        .iter()
        .all(|entry| !(entry.name == FILE_GUID && entry.is_directory)));
    assert_eq!(extract(&mut archive, 0), asset);
    assert_eq!(extract(&mut archive, 1), meta);
    assert_eq!(extract(&mut archive, 2), b"bare guid file");
}

#[test]
fn unicode_and_space_pathnames_round_trip() {
    let dir = tempfile::tempdir().expect("a folder");
    let pathname = "Assets/日本語 フォルダ/模型 file.fbx";
    let asset = b"unicode asset";
    let meta = b"unicode meta";
    let guid = "4e8b23e48e59d517c2677a5fda4d9311";
    let pathname_bytes = format!("{pathname}\0").into_bytes();
    let asset_name = format!("{guid}/asset");
    let meta_name = format!("{guid}/asset.meta");
    let pathname_name = format!("{guid}/pathname");
    let members: Vec<(&str, u8, &[u8])> = vec![
        (asset_name.as_str(), b'0', asset),
        (meta_name.as_str(), b'0', meta),
        (pathname_name.as_str(), b'0', &pathname_bytes),
    ];
    let path = fixture(&dir, "unicode.unitypackage", &gzip(&raw_tar(&members)));

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(
        names(archive.entries()),
        [pathname.to_string(), format!("{pathname}.meta")]
    );
    assert_eq!(extract(&mut archive, 0), asset);
    assert_eq!(extract(&mut archive, 1), meta);
}

#[test]
fn ordinary_archives_are_unchanged() {
    let dir = tempfile::tempdir().expect("a folder");
    let preview_name = format!("{FILE_GUID}/preview.png");
    let other_name = "0123456789abcdef0123456789abcdef/asset";
    let notes_name = format!("{FILE_GUID}/notes.txt");
    let members = [
        ("docs/readme.txt", b'0', b"hello".as_slice()),
        (notes_name.as_str(), b'0', b"not a pathname".as_slice()),
        (preview_name.as_str(), b'0', b"preview".as_slice()),
        (other_name, b'0', b"not a pathname".as_slice()),
        ("docs/", b'5', b"".as_slice()),
    ];
    let path = fixture(&dir, "ordinary.tar.gz", &gzip(&raw_tar(&members)));
    assert_raw_group(&path, &members);
}

#[test]
fn incomplete_groups_beside_a_complete_one_stay_raw() {
    let dir = tempfile::tempdir().expect("a folder");
    let complete_path = "Assets/Complete/file.txt";
    let incomplete_guid = "5f9c34f59f6ae628d3788b60eb5ea422";
    let complete_asset_name = format!("{FILE_GUID}/asset");
    let complete_path_name = format!("{FILE_GUID}/pathname");
    let incomplete_asset_name = format!("{incomplete_guid}/asset");
    let incomplete_meta_name = format!("{incomplete_guid}/asset.meta");
    let members: Vec<(&str, u8, &[u8])> = vec![
        (complete_asset_name.as_str(), b'0', b"complete bytes"),
        (complete_path_name.as_str(), b'0', complete_path.as_bytes()),
        (incomplete_asset_name.as_str(), b'0', b"incomplete bytes"),
        (incomplete_meta_name.as_str(), b'0', b"incomplete meta"),
    ];
    let path = fixture(&dir, "mixed.unitypackage", &gzip(&raw_tar(&members)));

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(
        names(archive.entries()),
        [
            complete_path.to_string(),
            incomplete_asset_name.clone(),
            incomplete_meta_name.clone(),
        ]
    );
    assert_eq!(extract(&mut archive, 0), b"complete bytes");
    assert_eq!(extract(&mut archive, 1), b"incomplete bytes");
    assert_eq!(extract(&mut archive, 2), b"incomplete meta");
}

#[test]
fn malformed_and_unsafe_pathnames_fall_back_to_raw() {
    let dir = tempfile::tempdir().expect("a folder");
    let cases: Vec<(&str, Vec<u8>)> = vec![
        ("empty", b"".to_vec()),
        ("dotdot", b"../escape.txt".to_vec()),
        ("nested-dotdot", b"Assets/../escape.txt".to_vec()),
        ("backslash-dotdot", b"Assets\\..\\escape.txt".to_vec()),
        ("absolute", b"/Assets/absolute.txt".to_vec()),
        ("drive-slash", b"C:/Assets/drive.txt".to_vec()),
        ("drive-relative", b"C:Assets/drive.txt".to_vec()),
        ("dot", b"Assets/./dot.txt".to_vec()),
        ("double-slash", b"Assets//double.txt".to_vec()),
        ("too-long", vec![b'a'; 70_000]),
    ];
    for (label, pathname_bytes) in cases {
        let asset_name = format!("{FILE_GUID}/asset");
        let meta_name = format!("{FILE_GUID}/asset.meta");
        let pathname_name = format!("{FILE_GUID}/pathname");
        let members: Vec<(&str, u8, &[u8])> = vec![
            (asset_name.as_str(), b'0', b"asset bytes"),
            (meta_name.as_str(), b'0', b"meta bytes"),
            (pathname_name.as_str(), b'0', &pathname_bytes),
        ];
        let path = fixture(&dir, &format!("{label}.unitypackage"), &gzip(&raw_tar(&members)));
        assert_raw_group(&path, &members);
    }

    // A group without any pathname carrier stays raw too.
    let asset_name = format!("{FILE_GUID}/asset");
    let meta_name = format!("{FILE_GUID}/asset.meta");
    let members: Vec<(&str, u8, &[u8])> = vec![
        (asset_name.as_str(), b'0', b"asset bytes"),
        (meta_name.as_str(), b'0', b"meta bytes"),
    ];
    let path = fixture(&dir, "missing.unitypackage", &gzip(&raw_tar(&members)));
    assert_raw_group(&path, &members);

    // A pathname-only group with an unsafe path stays raw as well.
    let pathname_name = format!("{FILE_GUID}/pathname");
    let members: Vec<(&str, u8, &[u8])> =
        vec![(pathname_name.as_str(), b'0', b"../escape".as_slice())];
    let path = fixture(&dir, "unsafe-only.unitypackage", &gzip(&raw_tar(&members)));
    assert_raw_group(&path, &members);
}

#[test]
fn truncated_archives_return_clean_errors() {
    let dir = tempfile::tempdir().expect("a folder");
    let asset_name = format!("{FILE_GUID}/asset");
    let pathname_name = format!("{FILE_GUID}/pathname");
    let members: Vec<(&str, u8, &[u8])> = vec![
        (asset_name.as_str(), b'0', b"asset bytes"),
        (pathname_name.as_str(), b'0', b"Assets/Thing/file.bin"),
    ];
    let tar = raw_tar(&members);
    let gz = gzip(&tar);
    let truncated_gz = fixture(&dir, "truncated.unitypackage", &gz[..gz.len() / 2]);
    assert!(matches!(
        open(&truncated_gz, OpenOptions::default()),
        Err(Error::Damaged(_) | Error::Io(_))
    ));
    let truncated_tar = fixture(&dir, "truncated.tar", &tar[..300]);
    assert!(matches!(
        open(&truncated_tar, OpenOptions::default()),
        Err(Error::Damaged(_) | Error::Io(_))
    ));
}

#[test]
fn duplicate_virtual_paths_are_kept_with_their_own_bytes() {
    let dir = tempfile::tempdir().expect("a folder");
    let second_guid = "6a0d45a6a07bf739e4899c71fc6fb533";
    let pathname = "Assets/Shared/duplicate.txt";
    let first_asset_name = format!("{FILE_GUID}/asset");
    let first_meta_name = format!("{FILE_GUID}/asset.meta");
    let first_path_name = format!("{FILE_GUID}/pathname");
    let second_asset_name = format!("{second_guid}/asset");
    let second_meta_name = format!("{second_guid}/asset.meta");
    let second_path_name = format!("{second_guid}/pathname");
    let members: Vec<(&str, u8, &[u8])> = vec![
        (first_asset_name.as_str(), b'0', b"first asset"),
        (first_meta_name.as_str(), b'0', b"first meta"),
        (first_path_name.as_str(), b'0', pathname.as_bytes()),
        (second_asset_name.as_str(), b'0', b"second asset"),
        (second_meta_name.as_str(), b'0', b"second meta"),
        (second_path_name.as_str(), b'0', pathname.as_bytes()),
    ];
    let path = fixture(&dir, "duplicate.unitypackage", &gzip(&raw_tar(&members)));

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(
        names(archive.entries()),
        [
            pathname.to_string(),
            format!("{pathname}.meta"),
            pathname.to_string(),
            format!("{pathname}.meta"),
        ]
    );
    for (index, entry) in archive.entries().iter().enumerate() {
        assert_eq!(entry.index, index);
    }
    let expected: [&[u8]; 4] = [b"first asset", b"first meta", b"second asset", b"second meta"];
    for (index, want) in expected.iter().enumerate() {
        assert_eq!(extract(&mut archive, index), *want);
    }
}

#[test]
fn plain_tar_packages_map_and_extract_ranges() {
    let dir = tempfile::tempdir().expect("a folder");
    let pathname = "Assets/Plain/data.bin";
    let asset = b"0123456789abcdef";
    let asset_name = format!("{FILE_GUID}/asset");
    let pathname_name = format!("{FILE_GUID}/pathname");
    let members: Vec<(&str, u8, &[u8])> = vec![
        (asset_name.as_str(), b'0', asset),
        (pathname_name.as_str(), b'0', pathname.as_bytes()),
    ];
    let path = fixture(&dir, "plain.tar", &raw_tar(&members));
    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(archive.format(), Format::Tar);
    assert_eq!(names(archive.entries()), [pathname]);
    assert_eq!(extract(&mut archive, 0), asset);

    let mut slice = Vec::new();
    archive
        .extract_range(0, 4, 6, &mut slice)
        .expect("a range of the mapped asset");
    assert_eq!(slice, b"456789");
}
