//! Extra regression tests for the CramFS and SquashFS optimizations: extended CramFS pages with
//! holes, raw pages and ranges, and SquashFS across every wired codec with fragments, sparse and
//! stored blocks, fragment-cache pressure and offset ranges.

use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::{open, Archive, Error, Method, OpenOptions};

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn entry(archive: &dyn Archive, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("no member named {name}"))
}

fn read_named(archive: &mut dyn Archive, name: &str) -> Vec<u8> {
    let index = entry(archive, name);
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("a member");
    bytes
}

fn read_range(archive: &mut dyn Archive, name: &str, offset: u64, len: usize) -> Vec<u8> {
    let index = entry(archive, name);
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("a range of a member");
    bytes
}

fn zlib(bytes: &[u8]) -> Vec<u8> {
    let mut encoder = flate2::write::ZlibEncoder::new(Vec::new(), flate2::Compression::default());
    encoder.write_all(bytes).expect("compressed bytes");
    encoder.finish().expect("the end of the stream")
}

// ---------------------------------------------------------------- CramFS

const CRAM_PAGE: usize = 4096;
const CRAM_EXTENDED: u32 = 0x40;
const CRAM_UNCOMPRESSED: u32 = 1 << 31;

fn cram_words(name: &str) -> u8 {
    ((name.len() + 1).div_ceil(4)) as u8
}

fn cram_entry(name: &str, inode: &[u8]) -> Vec<u8> {
    let mut bytes = inode.to_vec();
    bytes.extend(name.as_bytes());
    bytes.resize(12 + usize::from(cram_words(name)) * 4, 0);
    bytes
}

fn cram_inode(mode: u16, size: u32, offset: u32, name_words: u8) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend(mode.to_le_bytes());
    bytes.extend(0u16.to_le_bytes());
    bytes.extend((size & 0x00FF_FFFF).to_le_bytes());
    bytes.extend(((offset << 6) | u32::from(name_words)).to_le_bytes());
    bytes
}

fn cram_content() -> Vec<u8> {
    let mut content: Vec<u8> = (0..3 * CRAM_PAGE + 1234)
        .map(|at| ((at * 17 + 9) % 251) as u8)
        .collect();
    // The second page is a hole in the pointer table and reads back as zeroes.
    for byte in &mut content[CRAM_PAGE..2 * CRAM_PAGE] {
        *byte = 0;
    }
    content
}

/// An image with extended pointers: one raw page, one hole, one compressed page and a raw tail.
/// Returns the image and the offset of the compressed page's first byte.
fn cram_extended_image() -> (Vec<u8>, usize) {
    let content = cram_content();
    let chunks: Vec<&[u8]> = content.chunks(CRAM_PAGE).collect();
    assert_eq!(chunks.len(), 4);

    let root_len = 12 + usize::from(cram_words("data.bin")) * 4;
    let table_at = 76 + root_len;
    let count = chunks.len();
    let mut cursor = table_at + count * 4;
    let mut pointers = Vec::new();
    let mut payload = Vec::new();
    let mut compressed_at = 0usize;

    for (index, chunk) in chunks.iter().enumerate() {
        if index == 1 {
            // A hole: the pointer equals the cursor, so zero bytes were stored.
            pointers.extend((cursor as u32).to_le_bytes());
        } else if index == 2 {
            compressed_at = cursor;
            let packed = zlib(chunk);
            cursor += packed.len();
            pointers.extend((cursor as u32).to_le_bytes());
            payload.extend(packed);
        } else {
            payload.extend(*chunk);
            cursor += chunk.len();
            pointers.extend(((cursor as u32) | CRAM_UNCOMPRESSED).to_le_bytes());
        }
    }

    let file_inode = cram_inode(
        0o100644,
        content.len() as u32,
        (table_at / 4) as u32,
        cram_words("data.bin"),
    );
    let root = cram_entry("data.bin", &file_inode);
    assert_eq!(root.len(), root_len);

    let mut image = vec![0u8; 76];
    image.extend(&root);
    image.extend(&pointers);
    image.extend(&payload);

    let size = image.len() as u32;
    let root_inode = cram_inode(0o040755, root_len as u32, 76 / 4, 0);
    let fields: [(usize, &[u8]); 5] = [
        (0, &0x28CD_3D45u32.to_le_bytes()),
        (4, &size.to_le_bytes()),
        (8, &CRAM_EXTENDED.to_le_bytes()),
        (16, b"Compressed ROMFS"),
        (64, &root_inode),
    ];
    for (at, bytes) in fields {
        image[at..at + bytes.len()].copy_from_slice(bytes);
    }
    (image, compressed_at)
}

#[test]
fn cramfs_extended_pages_ranges_and_holes() {
    let (image, _) = cram_extended_image();
    let content = cram_content();
    let (_dir, path) = write("extended.cramfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("an image");

    assert_eq!(archive.entries().len(), 1);
    let file = entry(&*archive, "data.bin");
    assert_eq!(archive.entries()[file].size, content.len() as u64);
    assert_eq!(archive.entries()[file].method, Method::Deflate);
    assert!(archive.entries()[file].compressed > 0);

    assert_eq!(read_named(&mut *archive, "data.bin"), content);
    assert_eq!(read_range(&mut *archive, "data.bin", 10, 100), content[10..110]);
    assert_eq!(
        read_range(&mut *archive, "data.bin", CRAM_PAGE as u64 + 10, 100),
        vec![0u8; 100]
    );
    assert_eq!(
        read_range(&mut *archive, "data.bin", 2 * CRAM_PAGE as u64 + 100, 300),
        content[2 * CRAM_PAGE + 100..2 * CRAM_PAGE + 400]
    );
    // Ranges crossing each page boundary, including the compressed-to-raw one.
    for start in [CRAM_PAGE - 10, 2 * CRAM_PAGE - 10, 3 * CRAM_PAGE - 10] {
        assert_eq!(
            read_range(&mut *archive, "data.bin", start as u64, 40),
            content[start..start + 40]
        );
    }
    assert_eq!(
        read_range(&mut *archive, "data.bin", (3 * CRAM_PAGE + 1200) as u64, 100),
        content[3 * CRAM_PAGE + 1200..]
    );
    assert!(read_range(&mut *archive, "data.bin", content.len() as u64, 10).is_empty());
    // A repeated full read still uses the reusable decoder and page buffer correctly.
    assert_eq!(read_named(&mut *archive, "data.bin"), content);
}

#[test]
fn cramfs_detects_a_damaged_compressed_page() {
    let (mut image, compressed_at) = cram_extended_image();
    image[compressed_at] = 0;
    let (_dir, path) = write("damaged.cramfs", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    let file = entry(&*archive, "data.bin");
    let error = archive
        .extract(file, &mut Vec::new())
        .expect_err("a damaged page");
    assert!(matches!(error, Error::Io(_) | Error::Damaged(_)), "{error}");
}

// ---------------------------------------------------------------- SquashFS

const BLOCK: usize = 4096;
const NO_FRAGMENT: u32 = 0xFFFF_FFFF;
const STORED_BLOCK: u32 = 1 << 24;
const STORED_METADATA: u16 = 0x8000;

fn compress(codec: u16, bytes: &[u8]) -> Vec<u8> {
    match codec {
        1 => zlib(bytes),
        2 => {
            let options = lzma_rust2::LzmaOptions::with_preset(6);
            let mut writer = lzma_rust2::LzmaWriter::new_use_header(
                Vec::new(),
                &options,
                Some(bytes.len() as u64),
            )
            .expect("an lzma writer");
            writer.write_all(bytes).expect("compressed bytes");
            writer.finish().expect("the end of the lzma stream")
        }
        4 => {
            let mut encoder = xz2::write::XzEncoder::new(Vec::new(), 6);
            encoder.write_all(bytes).expect("compressed bytes");
            encoder.finish().expect("the end of the xz stream")
        }
        6 => zstd::stream::encode_all(bytes, 3).expect("compressed bytes"),
        other => panic!("unsupported test codec {other}"),
    }
}

fn method(codec: u16) -> Method {
    match codec {
        1 => Method::Deflate,
        2 => Method::Lzma,
        4 => Method::Xz,
        6 => Method::Zstd,
        other => panic!("unsupported test codec {other}"),
    }
}

fn metadata_block(bytes: &[u8], codec: u16) -> Vec<u8> {
    let packed = compress(codec, bytes);
    let header = u16::try_from(packed.len()).expect("a metadata block header size");
    assert!(header & STORED_METADATA == 0);
    let mut block = header.to_le_bytes().to_vec();
    block.extend(packed);
    block
}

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

fn squash_dir(size: u16, offset: u16, number: u32) -> Vec<u8> {
    let mut bytes = squash_inode(1, 0o755, 1_700_000_000, number);
    bytes.extend(0u32.to_le_bytes()); // start
    bytes.extend(2u32.to_le_bytes()); // links
    bytes.extend(size.to_le_bytes());
    bytes.extend(offset.to_le_bytes());
    bytes.extend(1u32.to_le_bytes()); // parent
    bytes
}

fn squash_file(
    start: u64,
    fragment: u32,
    offset: u32,
    size: u32,
    blocks: &[u32],
    number: u32,
) -> Vec<u8> {
    let mut bytes = squash_inode(2, 0o644, 1_700_000_000 + number, number);
    bytes.extend((start as u32).to_le_bytes());
    bytes.extend(fragment.to_le_bytes());
    bytes.extend(offset.to_le_bytes());
    bytes.extend(size.to_le_bytes());
    for block in blocks {
        bytes.extend(block.to_le_bytes());
    }
    bytes
}

fn squash_listing(entries: &[(u16, &str)]) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend(((entries.len() - 1) as u32).to_le_bytes());
    bytes.extend(0u32.to_le_bytes());
    bytes.extend(1u32.to_le_bytes());
    for (inode, name) in entries {
        bytes.extend(inode.to_le_bytes());
        bytes.extend(1i16.to_le_bytes());
        bytes.extend(2u16.to_le_bytes());
        bytes.extend(((name.len() - 1) as u16).to_le_bytes());
        bytes.extend(name.as_bytes());
    }
    bytes
}

fn fragment0() -> Vec<u8> {
    (0..1024).map(|at| ((at * 13 + 5) % 251) as u8).collect()
}

fn extra_fragment(index: usize) -> Vec<u8> {
    (0..80)
        .map(|at| ((at * 7 + index * 31 + 3) % 251) as u8)
        .collect()
}

fn multi_blocks() -> Vec<Vec<u8>> {
    (0..5)
        .map(|block| {
            (0..BLOCK)
                .map(|at| ((at * 29 + block * 47 + 7) % 251) as u8)
                .collect()
        })
        .collect()
}

fn multi_content() -> Vec<u8> {
    let mut content = Vec::new();
    for block in multi_blocks() {
        content.extend(block);
    }
    content.extend(&fragment0()[400..700]);
    content
}

fn raw_content() -> Vec<u8> {
    (0..BLOCK).map(|at| ((at * 11 + 4) % 251) as u8).collect()
}

fn squashfs_image(codec: u16) -> Vec<u8> {
    let frag0 = fragment0();
    let extras: Vec<Vec<u8>> = (0..6).map(extra_fragment).collect();
    let multi_blocks = multi_blocks();
    let raw = raw_content();

    // Data area: multi.bin's five compressed blocks, then raw.bin's stored block, then fragments.
    let mut data = Vec::new();
    let multi_start = 96 + data.len() as u64;
    let mut multi_words = Vec::new();
    for block in &multi_blocks {
        let packed = compress(codec, block);
        multi_words.push(packed.len() as u32);
        data.extend(packed);
    }
    let raw_start = 96 + data.len() as u64;
    data.extend(&raw);
    let raw_word = raw.len() as u32 | STORED_BLOCK;

    let mut fragment_entries: Vec<(u64, u32)> = Vec::new();
    let fragment_blocks: Vec<&[u8]> = std::iter::once(frag0.as_slice())
        .chain(extras.iter().map(|bytes| bytes.as_slice()))
        .collect();
    for (index, bytes) in fragment_blocks.into_iter().enumerate() {
        let start = 96 + data.len() as u64;
        if index == 1 {
            data.extend(bytes);
            fragment_entries.push((start, bytes.len() as u32 | STORED_BLOCK));
        } else {
            let packed = compress(codec, bytes);
            let word = packed.len() as u32;
            data.extend(packed);
            fragment_entries.push((start, word));
        }
    }

    let names = [
        "frag_a.bin",
        "frag_b.bin",
        "frag_c.bin",
        "multi.bin",
        "raw.bin",
        "sparse.bin",
        "extra0.bin",
        "extra1.bin",
        "extra2.bin",
        "extra3.bin",
        "extra4.bin",
        "extra5.bin",
    ];
    let listing_len: usize = 12 + names.iter().map(|name| 8 + name.len()).sum::<usize>();

    let mut inodes = Vec::new();
    inodes.extend(squash_dir((listing_len + 3) as u16, 0, 1));
    let root = 0u16;
    assert_eq!(root, 0);
    let mut offsets = Vec::new();
    let mut push = |bytes: Vec<u8>| {
        let offset = inodes.len() as u16;
        inodes.extend(bytes);
        offset
    };
    offsets.push(push(squash_file(0, 0, 0, 100, &[], 2)));
    offsets.push(push(squash_file(0, 0, 100, 120, &[], 3)));
    offsets.push(push(squash_file(0, 0, 220, 180, &[], 4)));
    offsets.push(push(squash_file(
        multi_start,
        0,
        400,
        (5 * BLOCK + 300) as u32,
        &multi_words,
        5,
    )));
    offsets.push(push(squash_file(
        raw_start,
        NO_FRAGMENT,
        0,
        raw.len() as u32,
        &[raw_word],
        6,
    )));
    offsets.push(push(squash_file(0, NO_FRAGMENT, 0, BLOCK as u32, &[0], 7)));
    for index in 0..6 {
        offsets.push(push(squash_file(
            0,
            (index + 1) as u32,
            0,
            80,
            &[],
            8 + index as u32,
        )));
    }
    assert!(inodes.len() < 8192);

    let entries: Vec<(u16, &str)> = offsets.iter().copied().zip(names).collect();
    let listing = squash_listing(&entries);
    assert_eq!(listing.len(), listing_len);

    let inode_block = metadata_block(&inodes, codec);
    let directory_block = metadata_block(&listing, codec);
    let inode_table = 96 + data.len() as u64;
    let directory_table = inode_table + inode_block.len() as u64;
    let fragment_table = directory_table + directory_block.len() as u64;

    let mut fragment_metadata = Vec::new();
    for (at, word) in &fragment_entries {
        fragment_metadata.extend(at.to_le_bytes());
        fragment_metadata.extend(word.to_le_bytes());
        fragment_metadata.extend(0u32.to_le_bytes());
    }
    let fragment_meta_at = fragment_table + 8;
    let fragment_meta_block = metadata_block(&fragment_metadata, codec);

    let mut image = vec![0u8; 96];
    image.extend(&data);
    image.extend(&inode_block);
    image.extend(&directory_block);
    image.extend(fragment_meta_at.to_le_bytes());
    image.extend(&fragment_meta_block);

    let id_table = image.len() as u64;
    image.extend((id_table + 8).to_le_bytes());
    image.extend(metadata_block(&0u32.to_le_bytes(), codec));
    let bytes_used = image.len() as u64;

    let fields: [(usize, &[u8]); 19] = [
        (0, b"hsqs"),
        (4, &(offsets.len() as u32 + 1).to_le_bytes()),
        (8, &0u32.to_le_bytes()),
        (12, &(BLOCK as u32).to_le_bytes()),
        (16, &(fragment_entries.len() as u32).to_le_bytes()),
        (20, &codec.to_le_bytes()),
        (22, &12u16.to_le_bytes()),
        (24, &0u16.to_le_bytes()),
        (26, &1u16.to_le_bytes()),
        (28, &4u16.to_le_bytes()),
        (30, &0u16.to_le_bytes()),
        (32, &u64::from(root).to_le_bytes()),
        (40, &bytes_used.to_le_bytes()),
        (48, &id_table.to_le_bytes()),
        (56, &u64::MAX.to_le_bytes()),
        (64, &inode_table.to_le_bytes()),
        (72, &directory_table.to_le_bytes()),
        (80, &fragment_table.to_le_bytes()),
        (88, &u64::MAX.to_le_bytes()),
    ];
    for (at, bytes) in fields {
        image[at..at + bytes.len()].copy_from_slice(bytes);
    }
    image
}

fn check_squashfs_codec(codec: u16) {
    let (_dir, path) = write("codec.squashfs", &squashfs_image(codec));
    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    let expected_method = method(codec);

    let frag0 = fragment0();
    assert_eq!(read_named(&mut *archive, "frag_a.bin"), frag0[0..100]);
    assert_eq!(read_named(&mut *archive, "frag_b.bin"), frag0[100..220]);
    assert_eq!(read_named(&mut *archive, "frag_c.bin"), frag0[220..400]);
    assert_eq!(archive.entries()[entry(&*archive, "multi.bin")].method, expected_method);
    assert_eq!(read_named(&mut *archive, "multi.bin"), multi_content());
    assert_eq!(read_named(&mut *archive, "raw.bin"), raw_content());
    assert_eq!(read_named(&mut *archive, "sparse.bin"), vec![0u8; BLOCK]);

    // More fragments than the cache keeps, then revisit an evicted one.
    for index in 0..6 {
        let expected = extra_fragment(index);
        assert_eq!(read_named(&mut *archive, &format!("extra{index}.bin")), expected);
    }
    assert_eq!(read_named(&mut *archive, "frag_a.bin"), frag0[0..100]);
    assert_eq!(read_named(&mut *archive, "extra1.bin"), extra_fragment(1));

    let multi = multi_content();
    assert_eq!(
        read_range(&mut *archive, "multi.bin", 8, 40),
        multi[8..48]
    );
    assert_eq!(
        read_range(&mut *archive, "multi.bin", 2 * BLOCK as u64 - 10, 40),
        multi[2 * BLOCK - 10..2 * BLOCK + 30]
    );
    assert_eq!(
        read_range(&mut *archive, "multi.bin", 4 * BLOCK as u64 + 100, 200),
        multi[4 * BLOCK + 100..4 * BLOCK + 300]
    );
    assert_eq!(
        read_range(&mut *archive, "multi.bin", 5 * BLOCK as u64 + 10, 50),
        multi[5 * BLOCK + 10..5 * BLOCK + 60]
    );
    assert_eq!(
        read_range(&mut *archive, "frag_b.bin", 10, 20),
        frag0[110..130]
    );
    assert_eq!(
        read_range(&mut *archive, "raw.bin", 4000, 200),
        raw_content()[4000..4096]
    );
    assert!(read_range(&mut *archive, "multi.bin", multi.len() as u64, 10).is_empty());
    assert!(read_range(&mut *archive, "multi.bin", 2 * BLOCK as u64, 0).is_empty());
}

#[test]
fn squashfs_all_codecs_with_fragments_and_ranges() {
    for codec in [1u16, 2, 4, 6] {
        check_squashfs_codec(codec);
    }
}
