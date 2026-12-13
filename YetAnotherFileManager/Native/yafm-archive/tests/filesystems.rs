//! The filesystem readers written in this crate, against images built here by hand.
//!
//! Every byte of every fixture is assembled in this file: a superblock, a metadata block, a
//! directory entry at a time. Nothing is borrowed from an image a tool happened to produce, so a
//! reader that guesses at an offset fails here instead of quietly agreeing with a generator.

use std::io::Write;
use std::path::PathBuf;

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

fn zlib(bytes: &[u8]) -> Vec<u8> {
    let mut encoder =
        flate2::write::ZlibEncoder::new(Vec::new(), flate2::Compression::default());
    encoder.write_all(bytes).expect("compressed bytes");
    encoder.finish().expect("the end of the stream")
}

// ---------------------------------------------------------------- SquashFS

/// The block size the fixture image was built with.
const SQUASH_BLOCK: usize = 4096;
/// A file without a fragment tail.
const NO_FRAGMENT: u32 = 0xFFFF_FFFF;

/// The inode header every kind begins with.
fn squash_inode(kind: u16, mode: u16, mtime: u32, number: u32) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend(kind.to_le_bytes());
    bytes.extend(mode.to_le_bytes());
    bytes.extend(0u16.to_le_bytes());
    bytes.extend(0u16.to_le_bytes());
    bytes.extend(mtime.to_le_bytes());
    bytes.extend(number.to_le_bytes());
    bytes
}

/// The body of a basic file inode: where the blocks are, and how long the file is.
struct SquashBody {
    start: u64,
    fragment: u32,
    offset: u32,
    size: u32,
}

fn squash_file(
    mode: u16,
    mtime: u32,
    number: u32,
    body: SquashBody,
    blocks: &[u32],
) -> Vec<u8> {
    let mut bytes = squash_inode(2, mode, mtime, number);
    bytes.extend((body.start as u32).to_le_bytes());
    bytes.extend(body.fragment.to_le_bytes());
    bytes.extend(body.offset.to_le_bytes());
    bytes.extend(body.size.to_le_bytes());
    for block in blocks {
        bytes.extend(block.to_le_bytes());
    }
    bytes
}

/// The body of a basic directory inode.
struct SquashDir {
    start: u32,
    links: u32,
    size: u16,
    offset: u16,
    parent: u32,
}

fn squash_directory(mode: u16, mtime: u32, number: u32, body: SquashDir) -> Vec<u8> {
    let mut bytes = squash_inode(1, mode, mtime, number);
    bytes.extend(body.start.to_le_bytes());
    bytes.extend(body.links.to_le_bytes());
    bytes.extend(body.size.to_le_bytes());
    bytes.extend(body.offset.to_le_bytes());
    bytes.extend(body.parent.to_le_bytes());
    bytes
}

fn squash_symlink(mode: u16, mtime: u32, number: u32, target: &[u8]) -> Vec<u8> {
    let mut bytes = squash_inode(3, mode, mtime, number);
    bytes.extend(1u32.to_le_bytes());
    bytes.extend((target.len() as u32).to_le_bytes());
    bytes.extend(target);
    bytes
}

/// One directory entry: its inode's offset inside a metadata block, and its name.
fn squash_entry(inode: u16, kind: u16, name: &str) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend(inode.to_le_bytes());
    bytes.extend(1i16.to_le_bytes());
    bytes.extend(kind.to_le_bytes());
    bytes.extend(((name.len() - 1) as u16).to_le_bytes());
    bytes.extend(name.as_bytes());
    bytes
}

/// A directory listing: one header for the whole directory, then its entries.
fn squash_listing(entries: &[(u16, u16, &str)]) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend(((entries.len() - 1) as u32).to_le_bytes());
    bytes.extend(0u32.to_le_bytes());
    bytes.extend(1u32.to_le_bytes());
    for (inode, kind, name) in entries {
        bytes.extend(squash_entry(*inode, *kind, name));
    }
    bytes
}

/// A metadata block: a two-byte header and the bytes, compressed unless `stored`.
fn squash_metadata(bytes: &[u8], stored: bool) -> Vec<u8> {
    let (header, payload) = if stored {
        (0x8000 | bytes.len() as u16, bytes.to_vec())
    } else {
        let payload = zlib(bytes);
        (payload.len() as u16, payload)
    };
    let mut block = header.to_le_bytes().to_vec();
    block.extend(payload);
    block
}

fn squashfs_image() -> Vec<u8> {
    let hello = b"Hello, SquashFS!\n".to_vec();
    let big: Vec<u8> = (0..9000).map(|at| (at % 251) as u8).collect();
    let tail: Vec<u8> = (0..100).map(|at| ((at * 7) % 256) as u8).collect();
    let nested = b"nested file inside a directory\n".to_vec();
    let link = b"hello.txt".to_vec();

    // Data blocks, and the offset each file's first block lands on.
    let hello_block = zlib(&hello);
    let big_blocks: Vec<Vec<u8>> = big.chunks(SQUASH_BLOCK).map(zlib).collect();
    let nested_block = zlib(&nested);
    let fragment_block = zlib(&tail);

    let mut data = Vec::new();
    let mut at = 96u64;
    let hello_at = at;
    data.extend(&hello_block);
    at += hello_block.len() as u64;
    let big_at = at;
    let mut big_sizes = Vec::new();
    for block in &big_blocks {
        data.extend(block);
        big_sizes.push(block.len() as u32);
        at += block.len() as u64;
    }
    let nested_at = at;
    data.extend(&nested_block);
    at += nested_block.len() as u64;
    let fragment_at = at;
    data.extend(&fragment_block);

    // Every inode lives in one metadata block, so a reference is its offset there.
    let root_at = 0u16;
    let hello_at_inode = 32u16;
    let big_at_inode = hello_at_inode + 32 + 4;
    let tail_at_inode = big_at_inode + 32 + 4 * 3;
    let empty_at_inode = tail_at_inode + 32;
    let sparse_at_inode = empty_at_inode + 32;
    let link_at_inode = sparse_at_inode + 32 + 4;
    let sub_at_inode = link_at_inode + 24 + link.len() as u16;
    let nested_at_inode = sub_at_inode + 32;

    let root_listing = squash_listing(&[
        (hello_at_inode, 2, "hello.txt"),
        (big_at_inode, 2, "big.bin"),
        (tail_at_inode, 2, "tail.txt"),
        (empty_at_inode, 2, "empty.txt"),
        (sparse_at_inode, 2, "sparse.bin"),
        (link_at_inode, 3, "link"),
        (sub_at_inode, 1, "sub"),
    ]);
    let sub_listing = squash_listing(&[(nested_at_inode, 2, "nested.txt")]);
    // The inode records a listing's length plus the three bytes the kernel invents for `.` and `..`.
    let root_length = root_listing.len() as u16;
    let sub_length = sub_listing.len() as u16;

    let mut inodes = Vec::new();
    inodes.extend(squash_directory(
        0o755,
        1_700_000_000,
        1,
        SquashDir {
            start: 0,
            links: 2,
            size: root_length + 3,
            offset: 0,
            parent: 0,
        },
    ));
    inodes.extend(squash_file(
        0o644,
        1_700_000_001,
        2,
        SquashBody {
            start: hello_at,
            fragment: NO_FRAGMENT,
            offset: 0,
            size: hello.len() as u32,
        },
        &[hello_block.len() as u32],
    ));
    inodes.extend(squash_file(
        0o644,
        1_700_000_002,
        3,
        SquashBody {
            start: big_at,
            fragment: NO_FRAGMENT,
            offset: 0,
            size: big.len() as u32,
        },
        &big_sizes,
    ));
    // The whole of this file lives in fragment 0, so it has no blocks of its own.
    inodes.extend(squash_file(
        0o644,
        1_700_000_003,
        4,
        SquashBody {
            start: 0,
            fragment: 0,
            offset: 0,
            size: tail.len() as u32,
        },
        &[],
    ));
    inodes.extend(squash_file(
        0o644,
        1_700_000_004,
        5,
        SquashBody {
            start: 0,
            fragment: NO_FRAGMENT,
            offset: 0,
            size: 0,
        },
        &[],
    ));
    // A sparse block: the table stores a zero instead of bytes.
    inodes.extend(squash_file(
        0o644,
        1_700_000_005,
        6,
        SquashBody {
            start: 0,
            fragment: NO_FRAGMENT,
            offset: 0,
            size: SQUASH_BLOCK as u32,
        },
        &[0],
    ));
    inodes.extend(squash_symlink(0o777, 1_700_000_006, 7, &link));
    inodes.extend(squash_directory(
        0o755,
        1_700_000_007,
        8,
        SquashDir {
            start: 0,
            links: 2,
            size: sub_length + 3,
            offset: root_length,
            parent: 1,
        },
    ));
    inodes.extend(squash_file(
        0o600,
        1_700_000_008,
        9,
        SquashBody {
            start: nested_at,
            fragment: NO_FRAGMENT,
            offset: 0,
            size: nested.len() as u32,
        },
        &[nested_block.len() as u32],
    ));
    assert_eq!(inodes.len(), usize::from(nested_at_inode) + 36);

    let mut directories = root_listing.clone();
    directories.extend(&sub_listing);

    // The inode table is compressed and the directory table is stored, so both kinds of metadata
    // block are exercised by one image.
    let inode_block = squash_metadata(&inodes, false);
    let directory_block = squash_metadata(&directories, true);

    let inode_table = 96 + data.len() as u64;
    let directory_table = inode_table + inode_block.len() as u64;
    let fragment_table = directory_table + directory_block.len() as u64;
    let fragment_indexes_at = fragment_table + 8;

    let mut fragment_entry = Vec::new();
    fragment_entry.extend(fragment_at.to_le_bytes());
    fragment_entry.extend((fragment_block.len() as u32).to_le_bytes());
    fragment_entry.extend(0u32.to_le_bytes());

    let mut image = vec![0u8; 96];
    image.extend(&data);
    image.extend(&inode_block);
    image.extend(&directory_block);
    image.extend(fragment_indexes_at.to_le_bytes());
    image.extend(squash_metadata(&fragment_entry, true));

    // The id table every image carries: one pointer to a metadata block of owner ids. This reader
    // does not show owners, but a well-formed image has the table and other readers ask for it.
    let id_table = image.len() as u64;
    image.extend((id_table + 8).to_le_bytes());
    image.extend(squash_metadata(&0u32.to_le_bytes(), true));
    let bytes_used = image.len() as u64;

    let superblock: [(usize, &[u8]); 19] = [
        (0, b"hsqs"),
        (4, &9u32.to_le_bytes()),
        (8, &0u32.to_le_bytes()),
        (12, &(SQUASH_BLOCK as u32).to_le_bytes()),
        (16, &1u32.to_le_bytes()),
        (20, &1u16.to_le_bytes()),
        (22, &12u16.to_le_bytes()),
        (24, &0u16.to_le_bytes()),
        (26, &1u16.to_le_bytes()),
        (28, &4u16.to_le_bytes()),
        (30, &0u16.to_le_bytes()),
        (32, &u64::from(root_at).to_le_bytes()),
        (40, &bytes_used.to_le_bytes()),
        (48, &id_table.to_le_bytes()),
        (56, &u64::MAX.to_le_bytes()),
        (64, &inode_table.to_le_bytes()),
        (72, &directory_table.to_le_bytes()),
        (80, &fragment_table.to_le_bytes()),
        (88, &u64::MAX.to_le_bytes()),
    ];
    for (at, bytes) in superblock {
        image[at..at + bytes.len()].copy_from_slice(bytes);
    }
    image
}

fn squashfs_archive(name: &str) -> (TempDir, PathBuf) {
    write(name, &squashfs_image())
}

#[test]
fn squashfs_lists_the_whole_tree() {
    let (_dir, path) = squashfs_archive("image.squashfs");
    assert_eq!(detect(&path).expect("a format"), Format::Squashfs);

    let archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(
        names(&*archive),
        [
            "hello.txt",
            "big.bin",
            "tail.txt",
            "empty.txt",
            "sparse.bin",
            "link",
            "sub",
            "sub/nested.txt",
        ]
    );

    let sub = entry(&*archive, "sub");
    assert!(archive.entries()[sub].is_directory);
    assert_eq!(archive.entries()[sub].size, 0);
    assert_eq!(archive.entries()[sub].attributes, 0o040755);

    let hello = entry(&*archive, "hello.txt");
    assert_eq!(archive.entries()[hello].size, 17);
    assert_eq!(archive.entries()[hello].method, Method::Deflate);
    assert_eq!(archive.entries()[hello].attributes, 0o100644);
    assert_eq!(archive.entries()[hello].modified, Some(1_700_000_001_000));
    assert!(archive.entries()[hello].compressed > 0);

    let link = entry(&*archive, "link");
    assert_eq!(archive.entries()[link].method, Method::Store);
    assert_eq!(archive.entries()[link].attributes, 0o120777);
    assert_eq!(archive.entries()[link].size, 9);
}

#[test]
fn squashfs_extracts_every_kind_of_member() {
    let (_dir, path) = squashfs_archive("image.squashfs");
    let mut archive = open(&path, OpenOptions::default()).expect("an image");

    assert_eq!(read_named(&mut *archive, "hello.txt"), b"Hello, SquashFS!\n");

    let big: Vec<u8> = (0..9000).map(|at| (at % 251) as u8).collect();
    assert_eq!(read_named(&mut *archive, "big.bin"), big);

    let tail: Vec<u8> = (0..100).map(|at| ((at * 7) % 256) as u8).collect();
    assert_eq!(read_named(&mut *archive, "tail.txt"), tail);
    assert_eq!(read_named(&mut *archive, "sub/nested.txt"), b"nested file inside a directory\n");

    assert!(read_named(&mut *archive, "empty.txt").is_empty());
    assert_eq!(
        read_named(&mut *archive, "sparse.bin"),
        vec![0u8; SQUASH_BLOCK]
    );
    assert_eq!(read_named(&mut *archive, "link"), b"hello.txt");
    assert!(read_named(&mut *archive, "sub").is_empty());
}

#[test]
fn squashfs_reads_a_range_without_the_blocks_before_it() {
    let (_dir, path) = squashfs_archive("image.squashfs");
    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    let big: Vec<u8> = (0..9000).map(|at| (at % 251) as u8).collect();

    let big_at = entry(&*archive, "big.bin");
    assert_eq!(read_range(&mut *archive, big_at, 4000, 200), big[4000..4200]);
    assert_eq!(read_range(&mut *archive, big_at, 4090, 20), big[4090..4110]);
    assert_eq!(read_range(&mut *archive, big_at, 8000, 2000), big[8000..9000]);
    assert!(read_range(&mut *archive, big_at, 9000, 10).is_empty());

    // The tail of this file is a slice of the shared fragment block.
    let tail: Vec<u8> = (0..100).map(|at| ((at * 7) % 256) as u8).collect();
    let tail_at = entry(&*archive, "tail.txt");
    assert_eq!(read_range(&mut *archive, tail_at, 10, 20), tail[10..30]);
}

#[test]
fn squashfs_refuses_what_it_cannot_decompress() {
    let mut lzo = squashfs_image();
    lzo[20..22].copy_from_slice(&3u16.to_le_bytes());
    let (_dir, path) = write("lzo.squashfs", &lzo);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Unsupported(_)), "{error}");

    let mut big_endian = squashfs_image();
    big_endian[..4].copy_from_slice(b"sqsh");
    let (_dir, path) = write("old.squashfs", &big_endian);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Unsupported(_)), "{error}");
}

/// An image whose inode table is two metadata blocks, with a symlink inode that starts twelve bytes
/// before the end of the first and finishes in the second.
///
/// The inode that fills the first block is one long sparse file: its block list is 2 029 zero words,
/// which is exactly what makes the arithmetic land on the boundary.
fn squashfs_spanning_image() -> Vec<u8> {
    let target = vec![b'a'; 200];
    let blocks = 2029usize;
    let listing = squash_listing(&[(32, 2, "filler"), (8180, 3, "straddler")]);

    let mut inodes = Vec::new();
    inodes.extend(squash_directory(
        0o755,
        1_700_000_000,
        1,
        SquashDir {
            start: 0,
            links: 2,
            size: listing.len() as u16 + 3,
            offset: 0,
            parent: 0,
        },
    ));
    inodes.extend(squash_file(
        0o644,
        1_700_000_001,
        2,
        SquashBody {
            start: 0,
            fragment: NO_FRAGMENT,
            offset: 0,
            size: (blocks * SQUASH_BLOCK) as u32,
        },
        &vec![0u32; blocks],
    ));
    inodes.extend(squash_symlink(0o777, 1_700_000_002, 3, &target));
    assert_eq!(inodes.len(), 8180 + 24 + target.len());

    let first = squash_metadata(&inodes[..8192], true);
    let second = squash_metadata(&inodes[8192..], true);
    let directory_block = squash_metadata(&listing, true);

    let inode_table = 96u64;
    let directory_table = inode_table + (first.len() + second.len()) as u64;
    let fragment_table = directory_table + directory_block.len() as u64;

    let mut image = vec![0u8; 96];
    image.extend(&first);
    image.extend(&second);
    image.extend(&directory_block);
    let bytes_used = image.len() as u64;
    assert_eq!(bytes_used, fragment_table);

    let superblock: [(usize, &[u8]); 19] = [
        (0, b"hsqs"),
        (4, &3u32.to_le_bytes()),
        (8, &0u32.to_le_bytes()),
        (12, &(SQUASH_BLOCK as u32).to_le_bytes()),
        (16, &0u32.to_le_bytes()),
        (20, &1u16.to_le_bytes()),
        (22, &12u16.to_le_bytes()),
        (24, &0u16.to_le_bytes()),
        (26, &0u16.to_le_bytes()),
        (28, &4u16.to_le_bytes()),
        (30, &0u16.to_le_bytes()),
        (32, &0u64.to_le_bytes()),
        (40, &bytes_used.to_le_bytes()),
        (48, &bytes_used.to_le_bytes()),
        (56, &u64::MAX.to_le_bytes()),
        (64, &inode_table.to_le_bytes()),
        (72, &directory_table.to_le_bytes()),
        (80, &fragment_table.to_le_bytes()),
        (88, &u64::MAX.to_le_bytes()),
    ];
    for (at, bytes) in superblock {
        image[at..at + bytes.len()].copy_from_slice(bytes);
    }
    image
}

#[test]
fn squashfs_reads_an_inode_that_straddles_a_metadata_block() {
    let (_dir, path) = write("spanning.squashfs", &squashfs_spanning_image());
    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(names(&*archive), ["filler", "straddler"]);

    let straddler = entry(&*archive, "straddler");
    assert_eq!(archive.entries()[straddler].size, 200);
    assert_eq!(read_all(&mut *archive, straddler), vec![b'a'; 200]);
    assert_eq!(read_range(&mut *archive, straddler, 195, 100), vec![b'a'; 5]);

    let filler = entry(&*archive, "filler");
    assert_eq!(archive.entries()[filler].size, 2029 * SQUASH_BLOCK as u64);
    assert_eq!(archive.entries()[filler].compressed, 0);
    assert_eq!(
        read_range(&mut *archive, filler, 8_310_000, 16),
        vec![0u8; 16]
    );
}

// ---------------------------------------------------------------- CramFS

const CRAM_PAGE: usize = 4096;

/// The inode layout: mode/uid, size/gid, then the name length packed above the offset.
fn cram_inode(mode: u16, size: u32, offset: u32, name_words: u8) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend(mode.to_le_bytes());
    bytes.extend(0u16.to_le_bytes());
    bytes.extend((size & 0x00FF_FFFF).to_le_bytes());
    bytes.extend(((offset << 6) | u32::from(name_words)).to_le_bytes());
    bytes
}

fn cram_words(name: &str) -> u8 {
    ((name.len() + 1).div_ceil(4)) as u8
}

fn cram_entry(name: &str, inode: &[u8]) -> Vec<u8> {
    let mut bytes = inode.to_vec();
    bytes.extend(name.as_bytes());
    bytes.resize(12 + usize::from(cram_words(name)) * 4, 0);
    bytes
}

fn cram_entry_len(name: &str) -> usize {
    12 + usize::from(cram_words(name)) * 4
}

/// One file's page pointer table and its zlib pages. Returns the offset in words.
fn cram_data(image: &mut Vec<u8>, content: &[u8]) -> u32 {
    while !image.len().is_multiple_of(4) {
        image.push(0);
    }
    let table = image.len() as u32;
    let blocks: Vec<Vec<u8>> = content.chunks(CRAM_PAGE).map(zlib).collect();
    let mut ends = Vec::new();
    let mut at = table as usize + blocks.len() * 4;
    for block in &blocks {
        at += block.len();
        ends.push(at as u32);
    }
    for end in &ends {
        image.extend(end.to_le_bytes());
    }
    for block in &blocks {
        image.extend(block);
    }
    while !image.len().is_multiple_of(4) {
        image.push(0);
    }
    table / 4
}

fn cramfs_image() -> Vec<u8> {
    let hello = b"Hello, CramFS!\n".to_vec();
    let nested: Vec<u8> = (0..5000).map(|at| ((at * 13) % 256) as u8).collect();
    let link = b"hello.txt".to_vec();

    let root_names = ["empty.txt", "hello.txt", "link", "sub"];
    let root_length: usize = root_names.iter().map(|name| cram_entry_len(name)).sum();
    let sub_length = cram_entry_len("nested.bin");
    let data_at = 76 + root_length + sub_length;
    assert!(data_at.is_multiple_of(4));

    // The data area, so that the directory entries can point into it.
    let mut data = vec![0u8; data_at];
    let hello_at = cram_data(&mut data, &hello);
    let link_at = cram_data(&mut data, &link);
    let nested_at = cram_data(&mut data, &nested);

    let empty = cram_inode(0o100644, 0, 0, cram_words("empty.txt"));
    let hello_inode = cram_inode(0o100644, hello.len() as u32, hello_at, cram_words("hello.txt"));
    let link_inode = cram_inode(0o120777, link.len() as u32, link_at, cram_words("link"));
    // A directory's offset points at its listing and its size is the listing's length.
    let sub_inode = cram_inode(
        0o040755,
        sub_length as u32,
        (data_at - sub_length) as u32 / 4,
        cram_words("sub"),
    );
    let nested_inode = cram_inode(0o100600, nested.len() as u32, nested_at, cram_words("nested.bin"));

    let mut root = Vec::new();
    root.extend(cram_entry("empty.txt", &empty));
    root.extend(cram_entry("hello.txt", &hello_inode));
    root.extend(cram_entry("link", &link_inode));
    root.extend(cram_entry("sub", &sub_inode));
    assert_eq!(root.len(), root_length);

    let mut sub = Vec::new();
    sub.extend(cram_entry("nested.bin", &nested_inode));
    assert_eq!(sub.len(), sub_length);

    let mut image = vec![0u8; 76];
    image.extend(&root);
    image.extend(&sub);
    assert_eq!(image.len(), data_at);
    image.extend(&data[data_at..]);

    let size = image.len() as u32;
    let superblock: [(usize, &[u8]); 8] = [
        (0, &0x28CD_3D45u32.to_le_bytes()),
        (4, &size.to_le_bytes()),
        (8, &3u32.to_le_bytes()),
        (12, &0u32.to_le_bytes()),
        (16, b"Compressed ROMFS"),
        (36, &0u32.to_le_bytes()),
        (48, b"filesystems"),
        (64, &cram_inode(0o040755, root_length as u32, 76 / 4, 0)),
    ];
    for (at, bytes) in superblock {
        image[at..at + bytes.len()].copy_from_slice(bytes);
    }
    image
}

#[test]
fn cramfs_lists_and_extracts() {
    let (_dir, path) = write("image.cramfs", &cramfs_image());
    assert_eq!(detect(&path).expect("a format"), Format::Cramfs);

    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(
        names(&*archive),
        ["empty.txt", "hello.txt", "link", "sub", "sub/nested.bin"]
    );

    let hello = entry(&*archive, "hello.txt");
    assert_eq!(archive.entries()[hello].size, 15);
    assert_eq!(archive.entries()[hello].method, Method::Deflate);
    assert!(archive.entries()[hello].compressed > 0);
    assert_eq!(archive.entries()[hello].attributes, 0o100644);

    assert_eq!(read_all(&mut *archive, hello), b"Hello, CramFS!\n");
    assert_eq!(read_named(&mut *archive, "link"), b"hello.txt");
    assert!(read_named(&mut *archive, "empty.txt").is_empty());
    assert!(archive.entries()[entry(&*archive, "sub")].is_directory);

    let nested: Vec<u8> = (0..5000).map(|at| ((at * 13) % 256) as u8).collect();
    assert_eq!(read_named(&mut *archive, "sub/nested.bin"), nested);

    // A page boundary in the middle of the range, and the last, short page.
    let nested_at = entry(&*archive, "sub/nested.bin");
    assert_eq!(read_range(&mut *archive, nested_at, 4090, 20), nested[4090..4110]);
    assert_eq!(read_range(&mut *archive, nested_at, 4990, 100), nested[4990..5000]);
}

#[test]
fn cramfs_refuses_a_broken_magic() {
    let mut broken = cramfs_image();
    broken[..4].copy_from_slice(b"nope");
    let (_dir, path) = write("broken.cramfs", &broken);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Damaged(_)), "{error}");
}

/// An image with one empty file whose name is the bytes given, which need not be UTF-8.
fn cramfs_name_image(name: &[u8]) -> Vec<u8> {
    let words = (name.len() + 1).div_ceil(4);
    let listing_length = 12 + words * 4;

    let mut image = vec![0u8; 76];
    let mut entry = cram_inode(0o100644, 0, 0, words as u8);
    entry.extend(name);
    entry.resize(listing_length, 0);
    image.extend(&entry);

    let superblock: [(usize, &[u8]); 6] = [
        (0, &0x28CD_3D45u32.to_le_bytes()),
        (4, &(listing_length as u32).to_le_bytes()),
        (8, &1u32.to_le_bytes()),
        (12, &0u32.to_le_bytes()),
        (16, b"Compressed ROMFS"),
        (64, &cram_inode(0o040755, listing_length as u32, 76 / 4, 0)),
    ];
    for (at, bytes) in superblock {
        image[at..at + bytes.len()].copy_from_slice(bytes);
    }
    // The size field names the whole image.
    let size = image.len() as u32;
    image[4..8].copy_from_slice(&size.to_le_bytes());
    image
}

#[test]
fn cramfs_decodes_a_name_with_the_chosen_codepage() {
    // `caf\xe9.txt` as Latin-1; the byte is not valid UTF-8.
    let (_dir, path) = write("latin.cramfs", &cramfs_name_image(b"caf\xe9.txt"));

    let archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(names(&*archive), ["caf\u{fffd}.txt"]);

    let options = OpenOptions {
        codepage: Some(encoding_rs::WINDOWS_1252),
        ..Default::default()
    };
    let archive = open(&path, options).expect("an image");
    assert_eq!(names(&*archive), ["café.txt"]);
}

// ---------------------------------------------------------------- XAR

fn sha1(bytes: &[u8]) -> Vec<u8> {
    use sha1::Digest as _;
    let mut digest = sha1::Sha1::new();
    digest.update(bytes);
    digest.finalize().to_vec()
}

fn hex(bytes: &[u8]) -> String {
    bytes.iter().map(|byte| format!("{byte:02x}")).collect()
}

fn bzip2(bytes: &[u8]) -> Vec<u8> {
    let mut encoder = bzip2::write::BzEncoder::new(Vec::new(), bzip2::Compression::best());
    encoder.write_all(bytes).expect("compressed bytes");
    encoder.finish().expect("the end of the stream")
}

fn xz(bytes: &[u8]) -> Vec<u8> {
    let mut encoder = xz2::write::XzEncoder::new(Vec::new(), 6);
    encoder.write_all(bytes).expect("compressed bytes");
    encoder.finish().expect("the end of the stream")
}

fn xar_image() -> Vec<u8> {
    let hello = b"the quick brown fox\n";
    let inner = b"inner";
    let busy = b"a bzip2 member\n";
    let packed_hello = zlib(hello);
    let packed_busy = bzip2(busy);
    let packed_xz = xz(b"an xz member\n");

    // Heap-relative offsets. The table's own SHA-1 takes the first twenty bytes.
    let hello_at = 20u64;
    let inner_at = hello_at + packed_hello.len() as u64;
    let busy_at = inner_at + inner.len() as u64;
    let xz_at = busy_at + packed_busy.len() as u64;

    let toc = format!(
        r#"<?xml version="1.0" encoding="UTF-8"?>
<xar><toc>
 <checksum style="sha1"><offset>0</offset><size>20</size></checksum>
 <file id="1">
  <name>hello.txt</name>
  <type>file</type>
  <mode>0644</mode>
  <mtime>2024-05-06T07:08:09Z</mtime>
  <size>{hello_size}</size>
  <data>
   <length>{hello_length}</length>
   <offset>{hello_at}</offset>
   <size>{hello_size}</size>
   <encoding style="application/x-gzip"/>
   <extracted-checksum style="sha1">{hello_checksum}</extracted-checksum>
  </data>
 </file>
 <file id="2">
  <name>dir</name>
  <type>directory</type>
  <mode>0755</mode>
  <file id="3">
   <name>inner.bin</name>
   <type>file</type>
   <mode>0600</mode>
   <size>{inner_size}</size>
   <data>
    <length>{inner_size}</length>
    <offset>{inner_at}</offset>
    <size>{inner_size}</size>
    <encoding style="application/octet-stream"/>
    <extracted-checksum style="sha1">{inner_checksum}</extracted-checksum>
   </data>
  </file>
 </file>
 <file id="4"><name>link</name><type>symlink</type><mode>0777</mode><link>hello.txt</link></file>
 <file id="5">
  <name>bzip2.txt</name>
  <type>file</type>
  <mode>0644</mode>
  <size>{busy_size}</size>
  <data>
   <length>{busy_length}</length>
   <offset>{busy_at}</offset>
   <size>{busy_size}</size>
   <encoding style="application/x-bzip2"/>
   <extracted-checksum style="sha1">{busy_checksum}</extracted-checksum>
  </data>
 </file>
 <file id="6">
  <name>xz.txt</name>
  <type>file</type>
  <mode>0644</mode>
  <data>
   <length>{xz_length}</length>
   <offset>{xz_at}</offset>
   <size>13</size>
   <encoding style="application/x-xz"/>
  </data>
 </file>
</toc></xar>
"#,
        hello_size = hello.len(),
        hello_length = packed_hello.len(),
        hello_checksum = hex(&sha1(hello)),
        inner_size = inner.len(),
        inner_checksum = hex(&sha1(inner)),
        busy_size = busy.len(),
        busy_length = packed_busy.len(),
        busy_checksum = hex(&sha1(busy)),
        xz_length = packed_xz.len(),
    );

    let packed_toc = zlib(toc.as_bytes());
    let checksum = sha1(&packed_toc);

    let mut heap = Vec::new();
    heap.extend(&checksum);
    heap.extend(&packed_hello);
    heap.extend(inner);
    heap.extend(&packed_busy);
    heap.extend(&packed_xz);

    let mut image = Vec::new();
    image.extend(b"xar!");
    image.extend(28u16.to_be_bytes());
    image.extend(1u16.to_be_bytes());
    image.extend((packed_toc.len() as u64).to_be_bytes());
    image.extend((toc.len() as u64).to_be_bytes());
    image.extend(1u32.to_be_bytes());
    image.extend(&packed_toc);
    image.extend(&heap);
    image
}

#[test]
fn xar_lists_and_extracts() {
    let (_dir, path) = write("image.xar", &xar_image());
    assert_eq!(detect(&path).expect("a format"), Format::Xar);

    let mut archive = open(&path, OpenOptions::default()).expect("an archive");
    assert_eq!(
        names(&*archive),
        ["hello.txt", "dir", "dir/inner.bin", "link", "bzip2.txt", "xz.txt"]
    );

    let hello = entry(&*archive, "hello.txt");
    assert_eq!(archive.entries()[hello].size, 20);
    assert_eq!(archive.entries()[hello].method, Method::Deflate);
    assert_eq!(archive.entries()[hello].attributes, 0o100644);
    assert_eq!(archive.entries()[hello].modified, Some(1_714_979_289_000));
    assert!(read_all(&mut *archive, hello).starts_with(b"the quick brown fox"));

    let dir = entry(&*archive, "dir");
    assert!(archive.entries()[dir].is_directory);
    assert_eq!(archive.entries()[dir].attributes, 0o040755);

    let inner = entry(&*archive, "dir/inner.bin");
    assert_eq!(archive.entries()[inner].method, Method::Store);
    assert_eq!(archive.entries()[inner].attributes, 0o100600);
    assert_eq!(read_all(&mut *archive, inner), b"inner");

    let link = entry(&*archive, "link");
    assert_eq!(archive.entries()[link].size, 9);
    assert_eq!(read_all(&mut *archive, link), b"hello.txt");

    assert_eq!(read_named(&mut *archive, "bzip2.txt"), b"a bzip2 member\n");
    assert_eq!(read_named(&mut *archive, "xz.txt"), b"an xz member\n");

    // A range of a compressed member is decoded from its start and skipped.
    assert_eq!(read_range(&mut *archive, hello, 4, 5), b"quick");
    // A range of a stored member is a seek.
    assert_eq!(
        range_named(&mut *archive, "dir/inner.bin", 1, 3),
        b"nne"
    );
}

#[test]
fn xar_verifies_the_checksum_a_member_carries() {
    let mut image = xar_image();
    // The stored member sits right after the table and the first member's compressed bytes; find
    // its bytes by the text they hold and change one.
    let at = image
        .windows(5)
        .position(|window| window == b"inner".as_slice())
        .expect("the stored member");
    image[at] = b'I';

    let (_dir, path) = write("tampered.xar", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("an archive");
    let inner = entry(&*archive, "dir/inner.bin");
    let error = archive
        .extract(inner, &mut Vec::new())
        .expect_err("a checksum failure");
    assert!(matches!(error, Error::Damaged(_)), "{error}");
    assert!(error.to_string().contains("checksum"), "{error}");
}