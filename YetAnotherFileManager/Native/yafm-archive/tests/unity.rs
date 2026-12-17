//! Unity AssetBundle fixtures assembled field by field.

use std::io::Write;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};

use tempfile::TempDir;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive.entries().iter().map(|entry| entry.name.clone()).collect()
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

struct Sink(Arc<Mutex<Vec<u8>>>);

impl Write for Sink {
    fn write(&mut self, buf: &[u8]) -> std::io::Result<usize> {
        self.0.lock().unwrap().extend_from_slice(buf);
        Ok(buf.len())
    }

    fn flush(&mut self) -> std::io::Result<()> {
        Ok(())
    }
}

/// A Unity LZMA stream: the five properties followed by a bare LZMA1 stream.
fn lzma_raw(data: &[u8]) -> Vec<u8> {
    let sink = Arc::new(Mutex::new(Vec::new()));
    {
        let mut writer = yafm_archive::codec::lzma::encoder(6, Box::new(Sink(sink.clone())))
            .expect("an LZMA encoder");
        writer.write_all(data).expect("the LZMA input");
        writer.flush().expect("the LZMA flush");
    }
    let compressed = sink.lock().unwrap().clone();
    let mut out = yafm_archive::codec::lzma::properties(6).to_vec();
    out.extend_from_slice(&compressed);
    out
}

/// A classic `UnityWeb` LZMA stream: properties, uncompressed size, bare LZMA1 stream.
fn lzma_web(data: &[u8]) -> Vec<u8> {
    let raw = lzma_raw(data);
    let mut out = raw[..5].to_vec();
    out.extend_from_slice(&(data.len() as u64).to_le_bytes());
    out.extend_from_slice(&raw[5..]);
    out
}

/// A valid raw LZ4 block made only of literals.
fn lz4_literals(data: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    if data.len() < 15 {
        out.push((data.len() as u8) << 4);
    } else {
        out.push(0xF0);
        let mut rest = data.len() - 15;
        while rest >= 255 {
            out.push(255);
            rest -= 255;
        }
        out.push(rest as u8);
    }
    out.extend_from_slice(data);
    out
}

fn compress_unity(data: &[u8], compression: u32) -> Vec<u8> {
    match compression {
        0 => data.to_vec(),
        1 => lzma_raw(data),
        2 | 3 => lz4_literals(data),
        other => panic!("fixture compression {other} is not available"),
    }
}

#[derive(Clone)]
struct FsBlock {
    uncompressed_size: u32,
    flags: u16,
    compressed: Vec<u8>,
}

fn block(data: &[u8], compression: u32) -> FsBlock {
    FsBlock {
        uncompressed_size: data.len() as u32,
        flags: compression as u16,
        compressed: compress_unity(data, compression),
    }
}

fn align16(bytes: &mut Vec<u8>) {
    while !bytes.len().is_multiple_of(16) {
        bytes.push(0);
    }
}

/// Builds a `UnityFS` bundle with the given header version, flags, storage blocks and nodes.
fn build_fs(
    version: u32,
    flags: u32,
    blocks: &[FsBlock],
    nodes: &[(&str, i64, i64, u32)],
) -> Vec<u8> {
    let mut info = Vec::new();
    info.extend_from_slice(&[0u8; 16]);
    info.extend_from_slice(&(blocks.len() as i32).to_be_bytes());
    let mut block_offset = 0u64;
    for block in blocks {
        info.extend_from_slice(&block.uncompressed_size.to_be_bytes());
        info.extend_from_slice(&(block.compressed.len() as u32).to_be_bytes());
        info.extend_from_slice(&block.flags.to_be_bytes());
        if version >= 9 {
            info.extend_from_slice(&block_offset.to_be_bytes());
            block_offset += block.compressed.len() as u64;
        }
    }
    info.extend_from_slice(&(nodes.len() as i32).to_be_bytes());
    for (path, offset, size, flags) in nodes {
        info.extend_from_slice(&offset.to_be_bytes());
        info.extend_from_slice(&size.to_be_bytes());
        info.extend_from_slice(&flags.to_be_bytes());
        info.extend_from_slice(path.as_bytes());
        info.push(0);
    }
    let info_compression = flags & 0x3F;
    let compressed_info = compress_unity(&info, info_compression);

    let mut out = Vec::new();
    out.extend_from_slice(b"UnityFS\0");
    out.extend_from_slice(&version.to_be_bytes());
    out.extend_from_slice(b"2022.3.0f1\0");
    out.extend_from_slice(b"2022.3.0f1\0");
    let size_pos = out.len();
    out.extend_from_slice(&0i64.to_be_bytes());
    out.extend_from_slice(&(compressed_info.len() as u32).to_be_bytes());
    out.extend_from_slice(&(info.len() as u32).to_be_bytes());
    out.extend_from_slice(&flags.to_be_bytes());
    if version >= 7 {
        align16(&mut out);
    }

    if flags & 0x80 != 0 {
        if flags & 0x200 != 0 {
            align16(&mut out);
        }
        for block in blocks {
            out.extend_from_slice(&block.compressed);
        }
        out.extend_from_slice(&compressed_info);
    } else {
        out.extend_from_slice(&compressed_info);
        if flags & 0x200 != 0 {
            align16(&mut out);
        }
        for block in blocks {
            out.extend_from_slice(&block.compressed);
        }
    }

    let total = out.len() as i64;
    out[size_pos..size_pos + 8].copy_from_slice(&total.to_be_bytes());
    out
}

/// Builds a classic pre-version-6 `UnityRaw` or `UnityWeb` bundle.
fn build_classic(signature: &str, version: u32, nodes: &[(&str, &[u8])]) -> Vec<u8> {
    let unpadded = 4 + nodes
        .iter()
        .map(|(path, _)| path.len() + 1 + 8)
        .sum::<usize>();
    let padding = (4 - unpadded % 4) % 4;
    let file_base = unpadded + padding;
    let mut directory = Vec::new();
    directory.extend_from_slice(&(nodes.len() as i32).to_be_bytes());
    let mut data = Vec::new();
    for (path, bytes) in nodes {
        directory.extend_from_slice(path.as_bytes());
        directory.push(0);
        directory.extend_from_slice(&((file_base + data.len()) as u32).to_be_bytes());
        directory.extend_from_slice(&(bytes.len() as u32).to_be_bytes());
        data.extend_from_slice(bytes);
    }
    directory.extend(std::iter::repeat_n(0u8, padding));
    let mut content = directory;
    content.extend_from_slice(&data);
    let payload = if signature == "UnityWeb" {
        lzma_web(&content)
    } else {
        content.clone()
    };

    let mut out = Vec::new();
    out.extend_from_slice(signature.as_bytes());
    out.push(0);
    out.extend_from_slice(&version.to_be_bytes());
    out.extend_from_slice(b"4.5.0f1\0");
    out.extend_from_slice(b"4.5.0f1\0");
    if version >= 4 {
        out.extend_from_slice(&[0u8; 16]);
        out.extend_from_slice(&0u32.to_be_bytes());
    }
    let minimum_pos = out.len();
    out.extend_from_slice(&0u32.to_be_bytes());
    let header_pos = out.len();
    out.extend_from_slice(&0u32.to_be_bytes());
    out.extend_from_slice(&1u32.to_be_bytes());
    out.extend_from_slice(&1i32.to_be_bytes());
    out.extend_from_slice(&(payload.len() as u32).to_be_bytes());
    out.extend_from_slice(&(content.len() as u32).to_be_bytes());
    let complete_pos = if version >= 2 {
        let pos = out.len();
        out.extend_from_slice(&0u32.to_be_bytes());
        Some(pos)
    } else {
        None
    };
    if version >= 3 {
        out.extend_from_slice(&(file_base as u32).to_be_bytes());
    }
    while !out.len().is_multiple_of(4) {
        out.push(0);
    }
    let header_size = out.len() as u32;
    out.extend_from_slice(&payload);
    let total = out.len() as u32;
    out[minimum_pos..minimum_pos + 4].copy_from_slice(&total.to_be_bytes());
    out[header_pos..header_pos + 4].copy_from_slice(&header_size.to_be_bytes());
    if let Some(pos) = complete_pos {
        out[pos..pos + 4].copy_from_slice(&total.to_be_bytes());
    }
    out
}

#[test]
fn a_unityfs_bundle_lists_and_extracts_nodes() {
    let blocks = vec![
        FsBlock {
            uncompressed_size: 8,
            flags: 0,
            compressed: b"01234567".to_vec(),
        },
        FsBlock {
            uncompressed_size: 8,
            flags: 0,
            compressed: b"89abcdef".to_vec(),
        },
    ];
    let nodes = [
        ("assets\\a.bin", 2i64, 12i64, 7u32),
        ("dup.txt", 0, 0, 0),
        ("dup.txt", 1, 3, 0),
        ("", 0, 4, 0),
        ("/leading/slash.txt", 0, 4, 0),
    ];
    let bytes = build_fs(7, 0x40, &blocks, &nodes);
    let (_dir, path) = write("bundle.unity3d", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::UnityBundle);

    let mut archive = open(&path, OpenOptions::default()).expect("a bundle");
    assert_eq!(archive.format(), Format::UnityBundle);
    assert_eq!(
        names(&*archive),
        ["assets/a.bin", "dup.txt", "dup.txt (2)", "leading/slash.txt"]
    );

    let index = entry(&*archive, "assets/a.bin");
    assert_eq!(archive.entries()[index].size, 12);
    assert_eq!(archive.entries()[index].compressed, 12);
    assert_eq!(archive.entries()[index].method, Method::Store);
    assert_eq!(archive.entries()[index].attributes, 7);
    assert!(!archive.entries()[index].is_directory);
    assert_eq!(archive.entries()[index].modified, None);
    assert_eq!(read_all(&mut *archive, index), b"23456789abcd");
    assert_eq!(read_range(&mut *archive, index, 4, 6), b"6789ab");
    assert_eq!(read_range(&mut *archive, index, 10, 100), b"cd");
    assert_eq!(read_range(&mut *archive, index, 12, 5), b"");

    let empty = entry(&*archive, "dup.txt");
    assert_eq!(read_all(&mut *archive, empty), b"");
    let second = entry(&*archive, "dup.txt (2)");
    assert_eq!(read_all(&mut *archive, second), b"123");
    let leading = entry(&*archive, "leading/slash.txt");
    assert_eq!(read_all(&mut *archive, leading), b"0123");
}

#[test]
fn blocks_info_at_end_and_padding_flags_are_read() {
    let data = b"alpha beta gamma";
    let blocks = vec![block(data, 0)];
    let nodes = [("file.txt", 0i64, data.len() as i64, 0u32)];

    for version in [6u32, 7u32] {
        for flags in [0x40 | 0x80, 0x40 | 0x80 | 0x100 | 0x200, 0x40 | 0x200] {
            let bytes = build_fs(version, flags, &blocks, &nodes);
            let (_dir, path) = write("at-end.unity3d", &bytes);
            let mut archive = open(&path, OpenOptions::default()).expect("a bundle");
            assert_eq!(names(&*archive), ["file.txt"]);
            let index = entry(&*archive, "file.txt");
            assert_eq!(read_all(&mut *archive, index), data);
            assert_eq!(read_range(&mut *archive, index, 6, 4), b"beta");
        }
    }
}

#[test]
fn unityfs_version_nine_uses_block_offsets() {
    let blocks = vec![block(b"abcd", 0), block(b"1234", 0)];
    let nodes = [("middle.txt", 2i64, 4i64, 0u32)];
    let bytes = build_fs(9, 0x40, &blocks, &nodes);
    let (_dir, path) = write("v9.unity3d", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a bundle");
    let index = entry(&*archive, "middle.txt");
    assert_eq!(read_all(&mut *archive, index), b"cd12");
    assert_eq!(read_range(&mut *archive, index, 1, 2), b"d1");
}

#[test]
fn lz4_compressed_blocks_info_and_blocks_decompress() {
    let data = b"hello world hello world!";
    let blocks = vec![block(data, 2)];
    let nodes = [("greeting.txt", 0i64, data.len() as i64, 0u32)];
    let bytes = build_fs(7, 0x40 | 2, &blocks, &nodes);
    let (_dir, path) = write("lz4.unity3d", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a bundle");
    let index = entry(&*archive, "greeting.txt");
    assert_eq!(read_all(&mut *archive, index), data);
    assert_eq!(read_range(&mut *archive, index, 6, 5), b"world");

    // A hand-written LZ4 block: a 12-byte literal run, an 11-byte match at offset 12, and a final
    // one-byte literal.
    let matched = b"hello world hello world!";
    let compressed = vec![
        0xC7, b'h', b'e', b'l', b'l', b'o', b' ', b'w', b'o', b'r', b'l', b'd', b' ', 0x0C,
        0x00, 0x10, b'!',
    ];
    let bytes = build_fs(
        7,
        0x40,
        &[FsBlock {
            uncompressed_size: matched.len() as u32,
            flags: 3, // LZ4HC uses the same block format
            compressed,
        }],
        &[("matched.txt", 0, matched.len() as i64, 0)],
    );
    let (_dir, path) = write("lz4-match.unity3d", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a bundle");
    let index = entry(&*archive, "matched.txt");
    assert_eq!(read_all(&mut *archive, index), matched);

    // Overlapping match: literal "abc", then a 9-byte match at offset 3, then an empty literal run.
    let overlap = b"abcabcabcabc";
    let compressed = vec![0x35, b'a', b'b', b'c', 0x03, 0x00, 0x00];
    let bytes = build_fs(
        7,
        0x40,
        &[FsBlock {
            uncompressed_size: overlap.len() as u32,
            flags: 2,
            compressed,
        }],
        &[("overlap.txt", 0, overlap.len() as i64, 0)],
    );
    let (_dir, path) = write("lz4-overlap.unity3d", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a bundle");
    let index = entry(&*archive, "overlap.txt");
    assert_eq!(read_all(&mut *archive, index), overlap);
}

#[test]
fn lzma_compressed_blocks_info_and_blocks_decompress() {
    let data = b"the quick brown fox jumps over the lazy dog";
    let blocks = vec![block(data, 1)];
    let nodes = [("fox.txt", 0i64, data.len() as i64, 0u32)];
    let bytes = build_fs(7, 0x40 | 1 | 0x80, &blocks, &nodes);
    let (_dir, path) = write("lzma.unity3d", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::UnityBundle);

    let mut archive = open(&path, OpenOptions::default()).expect("a bundle");
    let index = entry(&*archive, "fox.txt");
    assert_eq!(read_all(&mut *archive, index), data);
    assert_eq!(read_range(&mut *archive, index, 4, 5), b"quick");

    let repeated = b"repeated repeated repeated";
    let bytes = build_fs(
        7,
        0x40,
        &[block(repeated, 1), block(b"", 0)],
        &[("repeated.txt", 0, repeated.len() as i64, 0), ("empty", 0, 0, 0)],
    );
    let (_dir, path) = write("lzma-block.unity3d", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a bundle");
    let index = entry(&*archive, "repeated.txt");
    assert_eq!(read_all(&mut *archive, index), repeated);
    let empty = entry(&*archive, "empty");
    assert_eq!(read_all(&mut *archive, empty), b"");
}

#[test]
fn classic_unity_raw_and_unity_web_bundles_are_read() {
    let nodes: [(&str, &[u8]); 2] = [("first.txt", b"first"), ("dir\\second.bin", b"second body")];
    for (signature, name) in [("UnityRaw", "old.unity3d"), ("UnityWeb", "web.unity3d")] {
        let bytes = build_classic(signature, 3, &nodes);
        let (_dir, path) = write(name, &bytes);
        assert_eq!(detect(&path).expect("a format"), Format::UnityBundle);
        let mut archive = open(&path, OpenOptions::default()).expect("a classic bundle");
        assert_eq!(archive.format(), Format::UnityBundle);
        assert_eq!(names(&*archive), ["first.txt", "dir/second.bin"]);

        let index = entry(&*archive, "first.txt");
        assert_eq!(read_all(&mut *archive, index), b"first");
        let index = entry(&*archive, "dir/second.bin");
        assert_eq!(read_all(&mut *archive, index), b"second body");
        assert_eq!(read_range(&mut *archive, index, 1, 4), b"econ");
    }

    let bytes = build_classic("UnityRaw", 4, &[("v4.txt", b"version four")]);
    let (_dir, path) = write("v4.unity3d", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a v4 bundle");
    let index = entry(&*archive, "v4.txt");
    assert_eq!(read_all(&mut *archive, index), b"version four");
}

#[test]
fn damaged_truncated_and_unsupported_unity_bundles_are_rejected() {
    let data = b"01234567";
    let good = build_fs(7, 0x40, &[block(data, 0)], &[("a.bin", 0, 8, 0)]);

    let (_dir, path) = write("short.unity3d", &good[..10]);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let (_dir, path) = write("cut-info.unity3d", &good[..50]);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let (_dir, path) = write("cut-data.unity3d", &good[..good.len() - 3]);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let mut bad_version = good.clone();
    bad_version[8..12].copy_from_slice(&5u32.to_be_bytes());
    let (_dir, path) = write("v5.unity3d", &bad_version);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    let encrypted = build_fs(7, 0x440, &[block(data, 0)], &[("a.bin", 0, 8, 0)]);
    let (_dir, path) = write("encrypted.unity3d", &encrypted);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    let mut legacy_encrypted = build_fs(7, 0x240, &[block(data, 0)], &[("a.bin", 0, 8, 0)]);
    legacy_encrypted[12..23].copy_from_slice(b"2019.4.0f1\0");
    legacy_encrypted[23..34].copy_from_slice(b"2019.4.0f1\0");
    let (_dir, path) = write("legacy-encrypted.unity3d", &legacy_encrypted);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    let unknown_flag = build_fs(7, 0x840, &[block(data, 0)], &[("a.bin", 0, 8, 0)]);
    let (_dir, path) = write("flag.unity3d", &unknown_flag);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    let lzham = build_fs(
        7,
        0x40,
        &[FsBlock {
            uncompressed_size: 8,
            flags: 4,
            compressed: data.to_vec(),
        }],
        &[("a.bin", 0, 8, 0)],
    );
    let (_dir, path) = write("lzham.unity3d", &lzham);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    let streamed = build_fs(
        7,
        0x40,
        &[FsBlock {
            uncompressed_size: 8,
            flags: 0x40,
            compressed: data.to_vec(),
        }],
        &[("a.bin", 0, 8, 0)],
    );
    let (_dir, path) = write("streamed.unity3d", &streamed);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    let bad_node = build_fs(7, 0x40, &[block(data, 0)], &[("a.bin", 4, 8, 0)]);
    let (_dir, path) = write("node.unity3d", &bad_node);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let bad_lz4 = build_fs(
        7,
        0x40,
        &[FsBlock {
            uncompressed_size: 8,
            flags: 2,
            compressed: vec![0xFF],
        }],
        &[("a.bin", 0, 8, 0)],
    );
    let (_dir, path) = write("bad-lz4.unity3d", &bad_lz4);
    let mut archive = open(&path, OpenOptions::default()).expect("the index opens");
    let mut out = Vec::new();
    assert!(matches!(
        archive.extract(0, &mut out),
        Err(Error::Damaged(_))
    ));
}
