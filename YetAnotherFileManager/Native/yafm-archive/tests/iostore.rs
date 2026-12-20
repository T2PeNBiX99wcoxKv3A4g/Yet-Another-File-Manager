//! Unreal Engine IoStore fixtures built field by field.
//!
//! The TOC header, section tables, directory index and `.ucas` blocks are assembled here from
//! the format description, so the reader is tested against bytes rather than another tool's
//! output.

use std::collections::HashMap;
use std::fs;
use std::io::Write;
use std::path::PathBuf;

use flate2::write::{GzEncoder, ZlibEncoder};
use flate2::Compression;
use tempfile::TempDir;
use yafm_archive::container::iostore::signature;
use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

const INVALID: u32 = u32::MAX;

fn write_pair(stem: &str, toc: &[u8], ucas: &[u8]) -> (TempDir, PathBuf, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let toc_path = dir.path().join(format!("{stem}.utoc"));
    let ucas_path = dir.path().join(format!("{stem}.ucas"));
    fs::write(&toc_path, toc).expect("the fixture toc");
    fs::write(&ucas_path, ucas).expect("the fixture ucas");
    (dir, toc_path, ucas_path)
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive
        .entries()
        .iter()
        .map(|entry| entry.name.clone())
        .collect()
}

fn entry_index(archive: &dyn Archive, name: &str) -> usize {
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

fn fstring(value: &str, utf16: bool) -> Vec<u8> {
    let mut out = Vec::new();
    if utf16 {
        let units: Vec<u16> = value.encode_utf16().chain(std::iter::once(0)).collect();
        out.extend_from_slice(&(-(units.len() as i32)).to_le_bytes());
        for unit in units {
            out.extend_from_slice(&unit.to_le_bytes());
        }
    } else {
        let bytes = value.as_bytes();
        out.extend_from_slice(&((bytes.len() + 1) as i32).to_le_bytes());
        out.extend_from_slice(bytes);
        out.push(0);
    }
    out
}

fn push_be40(out: &mut Vec<u8>, value: u64) {
    out.push((value >> 32) as u8);
    out.push((value >> 24) as u8);
    out.push((value >> 16) as u8);
    out.push((value >> 8) as u8);
    out.push(value as u8);
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
enum Codec {
    Store,
    Zlib,
    Gzip,
    Zstd,
    Oodle,
}

#[derive(Clone)]
struct FileSpec {
    path: String,
    data: Vec<u8>,
    codec: Codec,
}

fn file(path: &str, data: &[u8], codec: Codec) -> FileSpec {
    FileSpec {
        path: path.to_string(),
        data: data.to_vec(),
        codec,
    }
}

struct Config {
    version: u8,
    block_size: usize,
    methods: Vec<String>,
    signed: bool,
    encrypted: bool,
    omit_directory: bool,
    seeds: u32,
    without_hash: u32,
    mount: String,
    utf16_names: bool,
    partition_count: u32,
    partition_size: u64,
    directory_override: Option<Vec<u8>>,
}

impl Config {
    fn new(version: u8) -> Self {
        Self {
            version,
            block_size: 8,
            methods: vec![
                "Zlib".to_string(),
                "Gzip".to_string(),
                "Zstd".to_string(),
                "Oodle".to_string(),
            ],
            signed: false,
            encrypted: false,
            omit_directory: false,
            seeds: if version >= 4 { 2 } else { 0 },
            without_hash: if version >= 5 { 1 } else { 0 },
            mount: "../../../Demo/Content/".to_string(),
            utf16_names: false,
            partition_count: 1,
            partition_size: u64::MAX,
            directory_override: None,
        }
    }
}

struct Node {
    name: String,
    dirs: Vec<Node>,
    files: Vec<(String, u32)>,
}

impl Node {
    fn new(name: &str) -> Self {
        Self {
            name: name.to_string(),
            dirs: Vec::new(),
            files: Vec::new(),
        }
    }
}

fn insert_path(node: &mut Node, parts: &[&str], chunk: u32) {
    if parts.len() == 1 {
        node.files.push((parts[0].to_string(), chunk));
        return;
    }
    let position = match node.dirs.iter().position(|dir| dir.name == parts[0]) {
        Some(position) => position,
        None => {
            node.dirs.push(Node::new(parts[0]));
            node.dirs.len() - 1
        }
    };
    insert_path(&mut node.dirs[position], &parts[1..], chunk);
}

struct DirRecord {
    name: u32,
    first_child: u32,
    next_sibling: u32,
    first_file: u32,
}

struct FileRecord {
    name: u32,
    next_file: u32,
    user_data: u32,
}

struct DirBuilder {
    dirs: Vec<DirRecord>,
    files: Vec<FileRecord>,
    strings: Vec<String>,
    interned: HashMap<String, u32>,
}

impl DirBuilder {
    fn new() -> Self {
        Self {
            dirs: Vec::new(),
            files: Vec::new(),
            strings: Vec::new(),
            interned: HashMap::new(),
        }
    }

    fn intern(&mut self, value: &str) -> u32 {
        if let Some(index) = self.interned.get(value) {
            return *index;
        }
        let index = self.strings.len() as u32;
        self.strings.push(value.to_string());
        self.interned.insert(value.to_string(), index);
        index
    }

    fn add_node(&mut self, node: &Node, root: bool) -> u32 {
        let name = if root {
            INVALID
        } else {
            self.intern(&node.name)
        };
        let index = self.dirs.len() as u32;
        self.dirs.push(DirRecord {
            name,
            first_child: INVALID,
            next_sibling: INVALID,
            first_file: INVALID,
        });

        if !node.files.is_empty() {
            let first = self.files.len() as u32;
            for (position, (file_name, chunk)) in node.files.iter().enumerate() {
                let name = self.intern(file_name);
                let file_index = self.files.len();
                self.files.push(FileRecord {
                    name,
                    next_file: INVALID,
                    user_data: *chunk,
                });
                if position + 1 < node.files.len() {
                    self.files[file_index].next_file = (file_index + 1) as u32;
                }
            }
            self.dirs[index as usize].first_file = first;
        }

        let mut previous: Option<u32> = None;
        for child in &node.dirs {
            let child_index = self.add_node(child, false);
            if let Some(previous_index) = previous {
                self.dirs[previous_index as usize].next_sibling = child_index;
            } else {
                self.dirs[index as usize].first_child = child_index;
            }
            previous = Some(child_index);
        }
        index
    }
}

fn build_directory_index(entries: &[(String, u32)], mount: &str, utf16: bool) -> Vec<u8> {
    let mut root = Node::new("");
    for (path, chunk) in entries {
        let parts: Vec<&str> = path
            .trim_matches('/')
            .split('/')
            .filter(|part| !part.is_empty())
            .collect();
        assert!(!parts.is_empty(), "a fixture path cannot be empty");
        insert_path(&mut root, &parts, *chunk);
    }
    let mut builder = DirBuilder::new();
    builder.add_node(&root, true);

    let mut out = fstring(mount, utf16);
    out.extend_from_slice(&(builder.dirs.len() as i32).to_le_bytes());
    for dir in &builder.dirs {
        out.extend_from_slice(&dir.name.to_le_bytes());
        out.extend_from_slice(&dir.first_child.to_le_bytes());
        out.extend_from_slice(&dir.next_sibling.to_le_bytes());
        out.extend_from_slice(&dir.first_file.to_le_bytes());
    }
    out.extend_from_slice(&(builder.files.len() as i32).to_le_bytes());
    for file in &builder.files {
        out.extend_from_slice(&file.name.to_le_bytes());
        out.extend_from_slice(&file.next_file.to_le_bytes());
        out.extend_from_slice(&file.user_data.to_le_bytes());
    }
    out.extend_from_slice(&(builder.strings.len() as i32).to_le_bytes());
    for value in &builder.strings {
        out.extend_from_slice(&fstring(value, utf16));
    }
    out
}

fn compress_block(codec: Codec, data: &[u8]) -> Vec<u8> {
    match codec {
        Codec::Store | Codec::Oodle => data.to_vec(),
        Codec::Zlib => {
            let mut encoder = ZlibEncoder::new(Vec::new(), Compression::default());
            encoder.write_all(data).expect("zlib compression");
            encoder.finish().expect("zlib stream")
        }
        Codec::Gzip => {
            let mut encoder = GzEncoder::new(Vec::new(), Compression::default());
            encoder.write_all(data).expect("gzip compression");
            encoder.finish().expect("gzip stream")
        }
        Codec::Zstd => zstd::stream::encode_all(data, 0).expect("zstd compression"),
    }
}

struct BlockSpec {
    offset: u64,
    compressed_size: u32,
    uncompressed_size: u32,
    method_index: u8,
}

fn build_fixture(files: &[FileSpec], config: &Config) -> (Vec<u8>, Vec<u8>) {
    assert!(config.block_size > 0);
    let block_size = config.block_size;
    let mut ucas = Vec::new();
    let mut blocks: Vec<BlockSpec> = Vec::new();
    let mut chunks: Vec<(u64, u64)> = Vec::with_capacity(files.len());
    let mut next_block = 0u64;

    for spec in files {
        let chunk_offset = next_block * block_size as u64;
        let mut block_count = 0u64;
        for chunk in spec.data.chunks(block_size) {
            while ucas.len() % 16 != 0 {
                ucas.push(0);
            }
            let stored = compress_block(spec.codec, chunk);
            assert!(stored.len() <= 0xFF_FFFF && chunk.len() <= 0xFF_FFFF);
            let method_index = match spec.codec {
                Codec::Store => 0,
                other => {
                    let name = match other {
                        Codec::Zlib => "Zlib",
                        Codec::Gzip => "Gzip",
                        Codec::Zstd => "Zstd",
                        Codec::Oodle => "Oodle",
                        Codec::Store => unreachable!(),
                    };
                    (config
                        .methods
                        .iter()
                        .position(|method| method == name)
                        .expect("fixture compression method listed")
                        + 1) as u8
                }
            };
            let offset = ucas.len() as u64;
            ucas.extend_from_slice(&stored);
            blocks.push(BlockSpec {
                offset,
                compressed_size: stored.len() as u32,
                uncompressed_size: chunk.len() as u32,
                method_index,
            });
            block_count += 1;
        }
        chunks.push((chunk_offset, spec.data.len() as u64));
        next_block += block_count;
    }

    let entries: Vec<(String, u32)> = files
        .iter()
        .enumerate()
        .map(|(index, spec)| (spec.path.clone(), index as u32))
        .collect();
    let directory = match &config.directory_override {
        Some(bytes) => Some(bytes.clone()),
        None if config.version >= 2 && !config.omit_directory => Some(build_directory_index(
            &entries,
            &config.mount,
            config.utf16_names,
        )),
        None => None,
    };

    let mut flags = 0u8;
    if files.iter().any(|spec| spec.codec != Codec::Store) {
        flags |= 1;
    }
    if config.encrypted {
        flags |= 2;
    }
    if config.signed {
        flags |= 4;
    }
    if directory.is_some() {
        flags |= 8;
    }

    let mut toc = Vec::new();
    toc.extend_from_slice(b"-==--==--==--==-");
    toc.push(config.version);
    toc.push(0);
    toc.extend_from_slice(&0u16.to_le_bytes());
    toc.extend_from_slice(&144u32.to_le_bytes());
    toc.extend_from_slice(&(files.len() as u32).to_le_bytes());
    toc.extend_from_slice(&(blocks.len() as u32).to_le_bytes());
    toc.extend_from_slice(&12u32.to_le_bytes());
    toc.extend_from_slice(&(config.methods.len() as u32).to_le_bytes());
    toc.extend_from_slice(&32u32.to_le_bytes());
    toc.extend_from_slice(&(block_size as u32).to_le_bytes());
    toc.extend_from_slice(
        &(directory
            .as_ref()
            .map(|bytes| bytes.len() as u32)
            .unwrap_or(0))
        .to_le_bytes(),
    );
    toc.extend_from_slice(&config.partition_count.to_le_bytes());
    toc.extend_from_slice(&0x1122334455667788u64.to_le_bytes());
    toc.extend_from_slice(&[0u8; 16]);
    toc.push(flags);
    toc.push(0);
    toc.extend_from_slice(&0u16.to_le_bytes());
    toc.extend_from_slice(&config.seeds.to_le_bytes());
    toc.extend_from_slice(&config.partition_size.to_le_bytes());
    toc.extend_from_slice(&config.without_hash.to_le_bytes());
    toc.extend_from_slice(&0u32.to_le_bytes());
    toc.extend_from_slice(&[0u8; 40]);
    assert_eq!(toc.len(), 144);

    for index in 0..files.len() {
        toc.extend_from_slice(&(index as u64 + 1).to_le_bytes());
        toc.extend_from_slice(&0u16.to_be_bytes());
        toc.push(0);
        toc.push(2);
    }
    for (offset, length) in &chunks {
        push_be40(&mut toc, *offset);
        push_be40(&mut toc, *length);
    }
    if config.version >= 4 {
        for index in 0..config.seeds {
            toc.extend_from_slice(&(index as i32).to_le_bytes());
        }
    }
    if config.version >= 5 {
        for index in 0..config.without_hash {
            toc.extend_from_slice(&(index as i32).to_le_bytes());
        }
    }
    for block in &blocks {
        let offset = block.offset.to_le_bytes();
        toc.extend_from_slice(&offset[..5]);
        let compressed = block.compressed_size.to_le_bytes();
        toc.extend_from_slice(&compressed[..3]);
        let uncompressed = block.uncompressed_size.to_le_bytes();
        toc.extend_from_slice(&uncompressed[..3]);
        toc.push(block.method_index);
    }
    for method in &config.methods {
        let mut slot = [0u8; 32];
        let bytes = method.as_bytes();
        assert!(bytes.len() <= slot.len());
        slot[..bytes.len()].copy_from_slice(bytes);
        toc.extend_from_slice(&slot);
    }
    if config.signed {
        toc.extend_from_slice(&20i32.to_le_bytes());
        toc.extend_from_slice(&[0u8; 20]);
        toc.extend_from_slice(&[0u8; 20]);
        toc.extend_from_slice(&vec![0u8; 20 * blocks.len()]);
    }
    if let Some(directory) = &directory {
        toc.extend_from_slice(directory);
    }
    (toc, ucas)
}

#[test]
fn detects_lists_and_extracts_chunks() {
    let files = vec![
        file("Game/Foo.uasset", b"Hello IoSt!", Codec::Store),
        file(
            "Game/Bar.uexp",
            b"multi block zlib payload with enough bytes 0123456789",
            Codec::Zlib,
        ),
        file(
            "Config/Engine.ini",
            b"[/Script/Engine.Engine]\n",
            Codec::Gzip,
        ),
        file("Game/Zeta.bin", b"zstd block payload", Codec::Zstd),
    ];
    let mut config = Config::new(8);
    config.block_size = 8;
    let (toc, ucas) = build_fixture(&files, &config);
    let (_dir, path, ucas_path) = write_pair("Game", &toc, &ucas);

    assert_eq!(detect(&path).expect("a detected format"), Format::IoStore);
    assert_eq!(signature(&path, &toc[..16]), Some(Format::IoStore));
    assert_eq!(signature(&path, b"not a toc"), None);
    assert_eq!(signature(&ucas_path, b"ucas head"), Some(Format::IoStore));

    let mut archive = open(&path, OpenOptions::default()).expect("an opened container");
    assert_eq!(archive.format(), Format::IoStore);
    let mut listed = names(archive.as_ref());
    listed.sort();
    assert_eq!(
        listed,
        vec![
            "Demo/Content/Config/Engine.ini",
            "Demo/Content/Game/Bar.uexp",
            "Demo/Content/Game/Foo.uasset",
            "Demo/Content/Game/Zeta.bin",
        ]
    );

    for spec in &files {
        let expected_name = format!("Demo/Content/{}", spec.path);
        let index = entry_index(archive.as_ref(), &expected_name);
        let (size, compressed, method, encrypted, crc32) = {
            let entry = &archive.entries()[index];
            (
                entry.size,
                entry.compressed,
                entry.method,
                entry.encrypted,
                entry.crc32,
            )
        };
        assert_eq!(size, spec.data.len() as u64);
        assert!(compressed > 0);
        assert!(!encrypted);
        assert_eq!(crc32, 0);
        let expected_method = match spec.codec {
            Codec::Store => Method::Store,
            Codec::Zlib | Codec::Gzip => Method::Deflate,
            Codec::Zstd => Method::Zstd,
            Codec::Oodle => Method::Unknown(4),
        };
        assert_eq!(method, expected_method);
        if spec.codec == Codec::Store {
            assert_eq!(compressed, spec.data.len() as u64);
        }

        assert_eq!(read_all(archive.as_mut(), index), spec.data);

        // A range that crosses a block boundary, an exact tail read and empty/out-of-range reads.
        let start = 3usize;
        let end = (start + 14).min(spec.data.len());
        assert_eq!(
            read_range(archive.as_mut(), index, start as u64, 14),
            &spec.data[start..end]
        );
        let tail_start = spec.data.len() - 2;
        assert_eq!(
            read_range(archive.as_mut(), index, tail_start as u64, 100),
            &spec.data[tail_start..]
        );
        assert!(read_range(archive.as_mut(), index, spec.data.len() as u64, 5).is_empty());
        assert!(read_range(archive.as_mut(), index, 0, 0).is_empty());
    }

    let mut from_ucas = open(&ucas_path, OpenOptions::default()).expect("paired .ucas open");
    assert_eq!(from_ucas.entries().len(), archive.entries().len());
    let foo_index = entry_index(from_ucas.as_ref(), "Demo/Content/Game/Foo.uasset");
    assert_eq!(read_all(from_ucas.as_mut(), foo_index), files[0].data);
}

#[test]
fn supports_toc_versions_one_through_nine() {
    for version in 1u8..=9 {
        let mut config = Config::new(version);
        config.block_size = 4;
        config.signed = version == 9;
        let spec = file("Game/Data.bin", b"versioned payload with blocks", Codec::Zlib);
        let (toc, ucas) = build_fixture(std::slice::from_ref(&spec), &config);
        let (_dir, path, _) = write_pair(&format!("V{version}"), &toc, &ucas);
        assert_eq!(detect(&path).expect("a detected format"), Format::IoStore);
        let mut archive = open(&path, OpenOptions::default())
            .unwrap_or_else(|error| panic!("version {version}: {error}"));
        assert_eq!(archive.entries().len(), 1);
        if version >= 2 {
            assert_eq!(archive.entries()[0].name, "Demo/Content/Game/Data.bin");
        } else {
            assert_eq!(archive.entries()[0].name, "Chunk_00000000");
        }
        assert_eq!(read_all(archive.as_mut(), 0), spec.data);
    }
}

#[test]
fn rejects_missing_truncated_and_damaged_data() {
    let files = vec![file("Game/A.bin", b"abcdefgh", Codec::Store)];
    let config = Config::new(8);
    let (toc, ucas) = build_fixture(&files, &config);

    {
        let (_dir, path, ucas_path) = write_pair("Missing", &toc, &ucas);
        fs::remove_file(&ucas_path).expect("remove the .ucas");
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Damaged(_))
        ));
    }

    {
        let (_dir, path, ucas_path) = write_pair("Short", &toc, &ucas);
        fs::write(&ucas_path, &ucas[..ucas.len() - 1]).expect("a truncated .ucas");
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Damaged(_))
        ));
    }

    {
        let (_dir, path, _) = write_pair("Head", &toc[..100], &ucas);
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Damaged(_))
        ));
    }

    {
        let (_dir, path, _) = write_pair("Tail", &toc[..toc.len() - 1], &ucas);
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Damaged(_))
        ));
    }

    {
        let mut bad = toc.clone();
        bad[0] = b'X';
        let (_dir, path, _) = write_pair("Magic", &bad, &ucas);
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Damaged(_))
        ));
    }

    {
        // Directory index whose file points at a chunk index that does not exist.
        let mut dir = Vec::new();
        dir.extend_from_slice(&fstring("../../../Demo/Content/", false));
        dir.extend_from_slice(&1i32.to_le_bytes());
        dir.extend_from_slice(&INVALID.to_le_bytes());
        dir.extend_from_slice(&INVALID.to_le_bytes());
        dir.extend_from_slice(&INVALID.to_le_bytes());
        dir.extend_from_slice(&0u32.to_le_bytes());
        dir.extend_from_slice(&1i32.to_le_bytes());
        dir.extend_from_slice(&0u32.to_le_bytes());
        dir.extend_from_slice(&INVALID.to_le_bytes());
        dir.extend_from_slice(&5u32.to_le_bytes());
        dir.extend_from_slice(&1i32.to_le_bytes());
        dir.extend_from_slice(&fstring("Bad.bin", false));

        let mut config = Config::new(8);
        config.directory_override = Some(dir);
        let (toc, ucas) = build_fixture(&files, &config);
        let (_dir, path, _) = write_pair("BadUser", &toc, &ucas);
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Damaged(_))
        ));
    }
}

#[test]
fn rejects_unsupported_versions_and_encryption() {
    let files = vec![file("Game/A.bin", b"data", Codec::Store)];

    for version in [10u8, 42, 255] {
        let config = Config::new(version);
        let (toc, ucas) = build_fixture(&files, &config);
        let (_dir, path, _) = write_pair(&format!("V{version}"), &toc, &ucas);
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Unsupported(_))
        ));
    }

    let mut config = Config::new(8);
    config.encrypted = true;
    let (toc, ucas) = build_fixture(&files, &config);
    let (_dir, path, ucas_path) = write_pair("Encrypted", &toc, &ucas);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);
    assert!(probe_encryption(&ucas_path, OpenOptions::default()).expect("probe") == true);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    let plain_files = vec![file("Game/B.bin", b"plain payload", Codec::Store)];
    let plain_config = Config::new(8);
    let (plain_toc, plain_ucas) = build_fixture(&plain_files, &plain_config);
    let (_dir, plain_path, _) = write_pair("Plain", &plain_toc, &plain_ucas);
    assert!(probe_encryption(&plain_path, OpenOptions::default()).expect("probe") == false);
}

#[test]
fn rejects_unsupported_compression() {
    let files = vec![file("Game/A.bin", b"oodle payload", Codec::Oodle)];
    let config = Config::new(8);
    let (toc, ucas) = build_fixture(&files, &config);
    let (_dir, path, _) = write_pair("Oodle", &toc, &ucas);
    let mut archive = open(&path, OpenOptions::default()).expect("an opened container");
    assert_eq!(archive.entries()[0].method, Method::Unknown(4));
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(0, &mut out),
        Err(Error::Unsupported(_))
    ));
    assert!(out.is_empty());
}

#[test]
fn normalizes_mount_and_uniquifies_duplicates() {
    let files = vec![
        file("Game/Alpha.bin", b"one", Codec::Store),
        file("Game/Alpha.bin", b"two", Codec::Store),
    ];
    let mut config = Config::new(8);
    config.mount = "/Game/Content/".to_string();
    config.utf16_names = true;
    let (toc, ucas) = build_fixture(&files, &config);
    let (_dir, path, _) = write_pair("Dup", &toc, &ucas);
    let mut archive = open(&path, OpenOptions::default()).expect("an opened container");
    let mut listed = names(archive.as_ref());
    listed.sort();
    assert_eq!(
        listed,
        vec![
            "Game/Content/Game/Alpha.bin",
            "Game/Content/Game/Alpha.bin (2)",
        ]
    );
    let first = entry_index(archive.as_ref(), "Game/Content/Game/Alpha.bin");
    let second = entry_index(archive.as_ref(), "Game/Content/Game/Alpha.bin (2)");
    assert_eq!(read_all(archive.as_mut(), first), b"one");
    assert_eq!(read_all(archive.as_mut(), second), b"two");
}
