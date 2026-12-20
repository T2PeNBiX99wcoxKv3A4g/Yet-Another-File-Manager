//! Blizzard MPQ archives, built byte by byte here.
//!
//! The fixtures cover 32-byte, 44-byte, 68-byte and 208-byte headers, user data headers,
//! encrypted hash/block tables, uncompressed and single-unit members, zlib/bzip2/PKWARE
//! implode/Huffman/LZMA/sparse compression chains, `(listfile)` naming, fallback names,
//! filename-keyed file encryption with `FIX_KEY`, range reads, HET/BET tables, remaining
//! unsupported compression masks, and damaged or truncated input. No external tools or game
//! files are used.

use std::fs;
use std::path::{Path, PathBuf};

use tempfile::TempDir;
use yafm_archive::container::mpq;
use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

const FLAG_IMPLODE: u32 = 0x0000_0100;
const FLAG_COMPRESS: u32 = 0x0000_0200;
const FLAG_ENCRYPTED: u32 = 0x0001_0000;
const FLAG_FIX_KEY: u32 = 0x0002_0000;
const FLAG_SINGLE_UNIT: u32 = 0x0100_0000;
const FLAG_EXISTS: u32 = 0x8000_0000;

const HASH_ENTRY_FREE: u32 = 0xFFFF_FFFF;

const fn build_crypt_table() -> [u32; 0x500] {
    let mut table = [0u32; 0x500];
    let mut seed = 0x0010_0001u32;
    let mut index1 = 0usize;
    while index1 < 0x100 {
        let mut index2 = index1;
        let mut round = 0;
        while round < 5 {
            seed = (seed.wrapping_mul(125).wrapping_add(3)) % 0x2A_AAAB;
            let temp1 = (seed & 0xFFFF) << 16;
            seed = (seed.wrapping_mul(125).wrapping_add(3)) % 0x2A_AAAB;
            let temp2 = seed & 0xFFFF;
            table[index2] = temp1 | temp2;
            index2 += 0x100;
            round += 1;
        }
        index1 += 1;
    }
    table
}

const CRYPT_TABLE: [u32; 0x500] = build_crypt_table();

fn test_hash_string(name: &[u8], hash_type: u32) -> u32 {
    let mut seed1 = 0x7FED_7FEDu32;
    let mut seed2 = 0xEEEE_EEEEu32;
    for &byte in name {
        if byte == 0 {
            break;
        }
        let ch = match byte {
            b'/' => b'\\',
            b'a'..=b'z' => byte - 0x20,
            other => other,
        } as usize;
        seed1 = CRYPT_TABLE[hash_type as usize + ch] ^ seed1.wrapping_add(seed2);
        seed2 = (ch as u32)
            .wrapping_add(seed1)
            .wrapping_add(seed2)
            .wrapping_add(seed2.wrapping_shl(5))
            .wrapping_add(3);
    }
    seed1
}

fn encrypt_block(data: &mut [u8], key: u32) {
    let mut seed = 0xEEEE_EEEEu32;
    let mut key = key;
    for chunk in data.chunks_exact_mut(4) {
        seed = seed.wrapping_add(CRYPT_TABLE[0x400 + (key & 0xFF) as usize]);
        let plaintext = u32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]);
        let encrypted = plaintext ^ key.wrapping_add(seed);
        chunk.copy_from_slice(&encrypted.to_le_bytes());
        key = (!key).wrapping_shl(0x15).wrapping_add(0x1111_1111) | (key >> 0x0B);
        seed = plaintext
            .wrapping_add(seed)
            .wrapping_add(seed.wrapping_shl(5))
            .wrapping_add(3);
    }
}

fn zlib_compress(data: &[u8]) -> Vec<u8> {
    use std::io::Write;
    let mut encoder = flate2::write::ZlibEncoder::new(Vec::new(), flate2::Compression::default());
    encoder.write_all(data).expect("zlib input writes");
    encoder.finish().expect("zlib finishes")
}

fn bzip2_compress(data: &[u8]) -> Vec<u8> {
    use std::io::Write;
    let mut encoder = bzip2::write::BzEncoder::new(Vec::new(), bzip2::Compression::new(9));
    encoder.write_all(data).expect("bzip2 input writes");
    encoder.finish().expect("bzip2 finishes")
}

#[derive(Clone)]
struct SectorSpec {
    logical_len: usize,
    raw: Vec<u8>,
}

fn stored_sector(content: &[u8]) -> SectorSpec {
    SectorSpec {
        logical_len: content.len(),
        raw: content.to_vec(),
    }
}

fn zlib_sector(content: &[u8]) -> SectorSpec {
    let mut raw = vec![0x02];
    raw.extend_from_slice(&zlib_compress(content));
    assert!(raw.len() < content.len(), "the zlib fixture must shrink");
    SectorSpec {
        logical_len: content.len(),
        raw,
    }
}

fn bzip2_sector(content: &[u8]) -> SectorSpec {
    let mut raw = vec![0x10];
    raw.extend_from_slice(&bzip2_compress(content));
    assert!(raw.len() < content.len(), "the bzip2 fixture must shrink");
    SectorSpec {
        logical_len: content.len(),
        raw,
    }
}

fn sparse_sector(logical_len: usize) -> SectorSpec {
    SectorSpec {
        logical_len,
        raw: Vec::new(),
    }
}

#[derive(Clone)]
enum Content {
    /// Stored bytes: raw sectors for a sectorized file or one blob for a single-unit file.
    Raw(Vec<u8>),
    /// Explicit sectorized compressed layout (raw sector bytes include any compression prefix).
    Sectors(Vec<SectorSpec>),
    /// Single-unit compressed data with a leading compression mask byte.
    SingleCompressed { raw: Vec<u8>, file_size: u32 },
    /// Single-unit `IMPLODE` data: a raw PKWARE stream with no leading mask byte.
    SingleUnmasked { raw: Vec<u8>, file_size: u32 },
}

#[derive(Clone)]
struct FileSpec {
    name: String,
    flags: u32,
    content: Content,
}

fn raw_file(name: &str, flags: u32, content: &[u8]) -> FileSpec {
    FileSpec {
        name: name.to_string(),
        flags,
        content: Content::Raw(content.to_vec()),
    }
}

fn sectors_file(name: &str, flags: u32, sectors: Vec<SectorSpec>) -> FileSpec {
    FileSpec {
        name: name.to_string(),
        flags,
        content: Content::Sectors(sectors),
    }
}

fn single_compressed_file(
    name: &str,
    flags: u32,
    mask: u8,
    compressed: Vec<u8>,
    file_size: usize,
) -> FileSpec {
    let mut raw = vec![mask];
    raw.extend_from_slice(&compressed);
    FileSpec {
        name: name.to_string(),
        flags,
        content: Content::SingleCompressed {
            raw,
            file_size: file_size as u32,
        },
    }
}

struct ArchiveOptions {
    version: u16,
    user_data: bool,
    hi_block_table: bool,
    sector_shift: u16,
    listfile: Option<Vec<u8>>,
    listfile_compressed: bool,
    bad_hash_block_index: bool,
}

impl Default for ArchiveOptions {
    fn default() -> Self {
        Self {
            version: 0,
            user_data: false,
            hi_block_table: false,
            sector_shift: 0,
            listfile: None,
            listfile_compressed: false,
            bad_hash_block_index: false,
        }
    }
}

struct ArchiveImage {
    bytes: Vec<u8>,
    base: u64,
    block_offsets: Vec<u64>,
    hi_block_table_offset: Option<u64>,
}

#[derive(Clone)]
struct BlockPlan {
    name: String,
    flags: u32,
    file_size: u32,
    payload_len: u64,
    content: Content,
}

fn plan_size(content: &Content) -> (u32, u64) {
    match content {
        Content::Raw(data) => (data.len() as u32, data.len() as u64),
        Content::Sectors(sectors) => {
            let file_size: usize = sectors.iter().map(|sector| sector.logical_len).sum();
            let payload: usize = (sectors.len() + 1) * 4
                + sectors.iter().map(|sector| sector.raw.len()).sum::<usize>();
            (file_size as u32, payload as u64)
        }
        Content::SingleCompressed { raw, file_size } => (*file_size, raw.len() as u64),
        Content::SingleUnmasked { raw, file_size } => (*file_size, raw.len() as u64),
    }
}

fn put_u16(out: &mut [u8], at: usize, value: u16) {
    out[at..at + 2].copy_from_slice(&value.to_le_bytes());
}

fn put_u32(out: &mut [u8], at: usize, value: u32) {
    out[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

fn put_u64(out: &mut [u8], at: usize, value: u64) {
    out[at..at + 8].copy_from_slice(&value.to_le_bytes());
}

fn build_archive(files: &[FileSpec], options: ArchiveOptions) -> ArchiveImage {
    let header_size = if options.version == 0 { 32u64 } else { 44u64 };
    let sector_size = 512u64 << options.sector_shift;
    let base = if options.user_data { 0x200u64 } else { 0u64 };

    let mut plans: Vec<BlockPlan> = Vec::new();
    for file in files {
        let (file_size, payload_len) = plan_size(&file.content);
        plans.push(BlockPlan {
            name: file.name.clone(),
            flags: file.flags,
            file_size,
            payload_len,
            content: file.content.clone(),
        });
    }
    if let Some(listfile) = &options.listfile {
        let content = if options.listfile_compressed {
            let mut raw = vec![0x02];
            raw.extend_from_slice(&zlib_compress(listfile));
            Content::SingleCompressed {
                raw,
                file_size: listfile.len() as u32,
            }
        } else {
            Content::Raw(listfile.clone())
        };
        let flags = FLAG_EXISTS
            | FLAG_SINGLE_UNIT
            | if options.listfile_compressed {
                FLAG_COMPRESS
            } else {
                0
            };
        let (file_size, payload_len) = plan_size(&content);
        plans.push(BlockPlan {
            name: "(listfile)".to_string(),
            flags,
            file_size,
            payload_len,
            content,
        });
    }

    let mut rel_offsets = Vec::with_capacity(plans.len());
    let mut next = header_size;
    for plan in &plans {
        rel_offsets.push(next);
        next = next
            .checked_add(plan.payload_len)
            .expect("fixture layout does not overflow");
    }
    let data_end = next;
    let mut power = 4usize;
    while power < plans.len() {
        power <<= 1;
    }
    let hash_count = if plans.is_empty() { 4 } else { power };
    let hash_table_offset = data_end;
    let hash_table_size = hash_count as u64 * 16;
    let block_table_offset = hash_table_offset + hash_table_size;
    let block_table_size = plans.len() as u64 * 16;
    let hi_block_table_rel = if options.version == 1 && options.hi_block_table && !plans.is_empty()
    {
        Some(block_table_offset + block_table_size)
    } else {
        None
    };
    let hi_size = hi_block_table_rel.map_or(0, |_| plans.len() as u64 * 2);
    let archive_size = block_table_offset + block_table_size + hi_size;

    let mut payloads = Vec::with_capacity(plans.len());
    for (index, plan) in plans.iter().enumerate() {
        let rel_offset = rel_offsets[index];
        let mut key = test_hash_string(plan.name.as_bytes(), 0x300);
        if plan.flags & FLAG_FIX_KEY != 0 {
            key = key.wrapping_add(rel_offset as u32) ^ plan.file_size;
        }
        let encrypted = plan.flags & FLAG_ENCRYPTED != 0;
        let mut payload = match &plan.content {
            Content::Raw(data) => {
                let mut data = data.clone();
                if plan.flags & FLAG_SINGLE_UNIT != 0 {
                    if encrypted {
                        encrypt_block(&mut data, key);
                    }
                    data
                } else {
                    if encrypted {
                        for (sector_index, chunk) in
                            data.chunks_mut(sector_size as usize).enumerate()
                        {
                            encrypt_block(chunk, key.wrapping_add(sector_index as u32));
                        }
                    }
                    data
                }
            }
            Content::Sectors(sectors) => {
                let table_len = (sectors.len() + 1) * 4;
                let mut table = vec![0u8; table_len];
                let mut offset = table_len as u32;
                put_u32(&mut table, 0, offset);
                for (sector_index, sector) in sectors.iter().enumerate() {
                    offset = offset.checked_add(sector.raw.len() as u32).expect("fits");
                    put_u32(&mut table, (sector_index + 1) * 4, offset);
                }
                if encrypted {
                    encrypt_block(&mut table, key.wrapping_sub(1));
                }
                let mut payload = table;
                for (sector_index, sector) in sectors.iter().enumerate() {
                    let mut raw = sector.raw.clone();
                    if encrypted && !raw.is_empty() {
                        encrypt_block(&mut raw, key.wrapping_add(sector_index as u32));
                    }
                    payload.extend_from_slice(&raw);
                }
                payload
            }
            Content::SingleCompressed { raw, .. } | Content::SingleUnmasked { raw, .. } => {
                let mut raw = raw.clone();
                if encrypted {
                    encrypt_block(&mut raw, key);
                }
                raw
            }
        };
        debug_assert_eq!(payload.len() as u64, plan.payload_len);
        payloads.push(std::mem::take(&mut payload));
    }

    let mut hash_bytes = vec![0u8; hash_count * 16];
    for slot in 0..hash_count {
        put_u32(&mut hash_bytes, slot * 16 + 12, HASH_ENTRY_FREE);
    }
    let mask = hash_count - 1;
    for (block_index, plan) in plans.iter().enumerate() {
        let start = (test_hash_string(plan.name.as_bytes(), 0x000) as usize) & mask;
        let mut slot = start;
        loop {
            if slot * 16 + 12 <= hash_bytes.len()
                && u32::from_le_bytes([
                    hash_bytes[slot * 16 + 12],
                    hash_bytes[slot * 16 + 13],
                    hash_bytes[slot * 16 + 14],
                    hash_bytes[slot * 16 + 15],
                ]) == HASH_ENTRY_FREE
            {
                put_u32(
                    &mut hash_bytes,
                    slot * 16,
                    test_hash_string(plan.name.as_bytes(), 0x100),
                );
                put_u32(
                    &mut hash_bytes,
                    slot * 16 + 4,
                    test_hash_string(plan.name.as_bytes(), 0x200),
                );
                put_u32(&mut hash_bytes, slot * 16 + 8, 0);
                let stored_index = if options.bad_hash_block_index {
                    block_index as u32 + 100
                } else {
                    block_index as u32
                };
                put_u32(&mut hash_bytes, slot * 16 + 12, stored_index);
                break;
            }
            slot = (slot + 1) & mask;
            assert_ne!(slot, start, "the fixture hash table is full");
        }
    }
    encrypt_block(&mut hash_bytes, test_hash_string(b"(hash table)", 0x300));

    let mut block_bytes = vec![0u8; plans.len() * 16];
    for (index, plan) in plans.iter().enumerate() {
        put_u32(&mut block_bytes, index * 16, rel_offsets[index] as u32);
        put_u32(&mut block_bytes, index * 16 + 4, plan.payload_len as u32);
        put_u32(&mut block_bytes, index * 16 + 8, plan.file_size);
        put_u32(&mut block_bytes, index * 16 + 12, plan.flags);
    }
    encrypt_block(&mut block_bytes, test_hash_string(b"(block table)", 0x300));

    let archive_size_usize = usize::try_from(archive_size).expect("fixture fits in memory");
    let mut archive = vec![0u8; archive_size_usize];
    archive[0..4].copy_from_slice(b"MPQ\x1A");
    put_u32(&mut archive, 4, header_size as u32);
    put_u32(&mut archive, 8, archive_size as u32);
    put_u16(&mut archive, 12, options.version);
    put_u16(&mut archive, 14, options.sector_shift);
    put_u32(&mut archive, 16, hash_table_offset as u32);
    put_u32(&mut archive, 20, block_table_offset as u32);
    put_u32(&mut archive, 24, hash_count as u32);
    put_u32(&mut archive, 28, plans.len() as u32);
    if options.version == 1 {
        put_u64(&mut archive, 32, hi_block_table_rel.unwrap_or(0));
        put_u16(&mut archive, 40, 0);
        put_u16(&mut archive, 42, 0);
    }

    for (index, payload) in payloads.iter().enumerate() {
        let at = rel_offsets[index] as usize;
        archive[at..at + payload.len()].copy_from_slice(payload);
    }
    let hash_at = hash_table_offset as usize;
    archive[hash_at..hash_at + hash_bytes.len()].copy_from_slice(&hash_bytes);
    let block_at = block_table_offset as usize;
    archive[block_at..block_at + block_bytes.len()].copy_from_slice(&block_bytes);

    let bytes = if options.user_data {
        let mut file = vec![0u8; 0x200];
        file[0..4].copy_from_slice(b"MPQ\x1B");
        put_u32(&mut file, 4, 0x1F0);
        put_u32(&mut file, 8, 0x200);
        put_u32(&mut file, 12, 16);
        file.extend_from_slice(&archive);
        file
    } else {
        archive
    };

    ArchiveImage {
        bytes,
        base,
        block_offsets: rel_offsets
            .into_iter()
            .map(|offset| base + offset)
            .collect(),
        hi_block_table_offset: hi_block_table_rel.map(|offset| base + offset),
    }
}

fn write(dir: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.path().join(name);
    fs::write(&path, bytes).expect("the fixture is written");
    path
}

fn open_mpq(path: &Path) -> Box<dyn Archive> {
    open(path, OpenOptions::default()).expect("an MPQ archive")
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

fn assert_extract_damaged(path: &Path) {
    let mut archive = open_mpq(path);
    match archive.extract(0, &mut Vec::new()) {
        Err(Error::Damaged(_)) => {}
        Ok(_) => panic!("{} should fail to extract", path.display()),
        Err(other) => panic!("{} should fail as damaged, got {other:?}", path.display()),
    }
}

fn pattern(len: usize, seed: u8) -> Vec<u8> {
    (0..len)
        .map(|index| seed.wrapping_add((index % 23) as u8))
        .collect()
}

#[test]
fn signature_checks_zero_and_512_boundaries() {
    let path = Path::new("whatever.mpq");
    assert_eq!(
        mpq::signature(path, b"MPQ\x1Arest of header"),
        Some(Format::Mpq)
    );
    assert_eq!(mpq::signature(path, b"MPQ\x1Bdata"), Some(Format::Mpq));
    assert_eq!(mpq::signature(path, b"MP"), None);
    assert_eq!(mpq::signature(path, b""), None);
    assert_eq!(mpq::signature(path, b"not an mpq archive"), None);

    let mut head = vec![0u8; 0x200 + 3];
    assert_eq!(mpq::signature(path, &head), None);
    head.push(b'M');
    assert_eq!(mpq::signature(path, &head[..0x200 + 4]), None);
    let mut at_512 = vec![0u8; 0x200];
    at_512.extend_from_slice(b"MPQ\x1A");
    assert_eq!(mpq::signature(path, &at_512), Some(Format::Mpq));
    let mut user_at_512 = vec![0u8; 0x200];
    user_at_512.extend_from_slice(b"MPQ\x1B");
    assert_eq!(mpq::signature(path, &user_at_512), Some(Format::Mpq));
}

#[test]
fn v1_uncompressed_files_listfile_and_ranges() {
    let readme = pattern(1200, 3);
    let note = b"short note bytes".to_vec();
    let unlisted = pattern(37, 91);
    let listfile = b"; a comment\r\n# another\r\n\r\nDIR\\SUB\\NOTE.TXT\r\nreadme.txt\r\n";

    let files = vec![
        raw_file("readme.txt", FLAG_EXISTS, &readme),
        raw_file("dir/sub/note.txt", FLAG_EXISTS | FLAG_SINGLE_UNIT, &note),
        raw_file("unlisted.bin", FLAG_EXISTS | FLAG_SINGLE_UNIT, &unlisted),
    ];
    let image = build_archive(
        &files,
        ArchiveOptions {
            listfile: Some(listfile.to_vec()),
            ..ArchiveOptions::default()
        },
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "v1.mpq", &image.bytes);

    assert_eq!(detect(&path).expect("detected"), Format::Mpq);
    let mut archive = open_mpq(&path);
    assert_eq!(archive.format(), Format::Mpq);

    let found = names(archive.as_ref());
    assert!(found.contains(&"readme.txt".to_string()), "{found:?}");
    assert!(found.contains(&"DIR/SUB/NOTE.TXT".to_string()), "{found:?}");
    assert!(found.contains(&"file_0002".to_string()), "{found:?}");
    assert!(found.contains(&"(listfile)".to_string()), "{found:?}");
    assert_eq!(found.len(), 4);

    let readme_index = find(archive.as_ref(), "readme.txt");
    let entry = &archive.entries()[readme_index];
    assert_eq!(entry.index, readme_index);
    assert!(!entry.is_directory);
    assert_eq!(entry.size, readme.len() as u64);
    assert_eq!(entry.compressed, readme.len() as u64);
    assert_eq!(entry.crc32, 0);
    assert_eq!(entry.method, Method::Store);
    assert!(!entry.encrypted);
    assert_eq!(entry.modified, None);
    assert_eq!(entry.attributes, FLAG_EXISTS);

    let note_index = find(archive.as_ref(), "DIR/SUB/NOTE.TXT");
    assert_eq!(
        archive.entries()[note_index].attributes,
        FLAG_EXISTS | FLAG_SINGLE_UNIT
    );
    assert_eq!(read_all(archive.as_mut(), readme_index), readme);
    assert_eq!(read_all(archive.as_mut(), note_index), note);

    let unlisted_index = find(archive.as_ref(), "file_0002");
    assert_eq!(read_all(archive.as_mut(), unlisted_index), unlisted);
    let listfile_index = find(archive.as_ref(), "(listfile)");
    assert_eq!(read_all(archive.as_mut(), listfile_index), listfile);

    for (offset, len, expected) in [
        (0u64, 5usize, &readme[0..5]),
        (500, 30, &readme[500..530]),
        (511, 2, &readme[511..513]),
        (512, 1, &readme[512..513]),
        (1023, 177, &readme[1023..1200]),
        (1190, 100, &readme[1190..1200]),
        (1200, 5, &readme[1200..1200]),
        (5000, 5, &readme[1200..1200]),
        (7, 0, &readme[7..7]),
        (0, 5000, &readme[..]),
    ] {
        assert_eq!(
            read_range(archive.as_mut(), readme_index, offset, len),
            expected.to_vec(),
            "range {offset}+{len}"
        );
    }
    for (offset, len, expected) in [
        (0u64, 4usize, &note[0..4]),
        (3, 20, &note[3..]),
        (16, 50, &note[16..16]),
        (0, 5000, &note[..]),
    ] {
        assert_eq!(
            read_range(archive.as_mut(), note_index, offset, len),
            expected.to_vec()
        );
    }

    // A range over an unknown member index is an ordinary error.
    assert!(matches!(
        archive.extract_range(99, 0, 1, &mut Vec::new()),
        Err(Error::Other(_))
    ));
}

#[test]
fn user_data_v2_header_and_64_bit_hi_block_table() {
    let payload = b"single unit payload in a user data archive".to_vec();
    let listfile = b"inside.bin\r\n".to_vec();
    let files = vec![raw_file(
        "inside.bin",
        FLAG_EXISTS | FLAG_SINGLE_UNIT,
        &payload,
    )];
    let image = build_archive(
        &files,
        ArchiveOptions {
            user_data: true,
            listfile: Some(listfile.clone()),
            ..ArchiveOptions::default()
        },
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "userdata.mpq", &image.bytes);
    assert_eq!(image.base, 0x200);
    assert_eq!(detect(&path).expect("detected"), Format::Mpq);
    let mut archive = open_mpq(&path);
    let index = find(archive.as_ref(), "inside.bin");
    assert_eq!(read_all(archive.as_mut(), index), payload);
    assert_eq!(
        read_range(archive.as_mut(), index, 5, 12),
        payload[5..17].to_vec()
    );
    let listfile_index = find(archive.as_ref(), "(listfile)");
    assert_eq!(read_all(archive.as_mut(), listfile_index), listfile);

    // The 44-byte version 2 header is accepted, including a zero hi-block table.
    let content = b"version two data".to_vec();
    let files = vec![raw_file("v2.txt", FLAG_EXISTS | FLAG_SINGLE_UNIT, &content)];
    let v2 = build_archive(
        &files,
        ArchiveOptions {
            version: 1,
            hi_block_table: true,
            listfile: Some(b"v2.txt\r\n".to_vec()),
            ..ArchiveOptions::default()
        },
    );
    let path = write(&dir, "v2.mpq", &v2.bytes);
    assert_eq!(v2.bytes[4..8], 44u32.to_le_bytes());
    assert_eq!(v2.bytes[12..14], 1u16.to_le_bytes());
    assert_eq!(detect(&path).expect("detected"), Format::Mpq);
    let mut archive = open_mpq(&path);
    let index = find(archive.as_ref(), "v2.txt");
    assert_eq!(read_all(archive.as_mut(), index), content);

    // A nonzero high offset in the hi-block table points past the file.
    let mut bad = v2.bytes.clone();
    let hi_at = v2.hi_block_table_offset.expect("hi-block table present") as usize;
    bad[hi_at..hi_at + 2].copy_from_slice(&1u16.to_le_bytes());
    let path = write(&dir, "v2-hi.mpq", &bad);
    assert_damaged(&path);
}

#[test]
fn compressed_sectors_single_unit_and_ranges() {
    let s0 = pattern(512, 11);
    let s1 = pattern(512, 29);
    let s2 = pattern(512, 47);
    let s3 = vec![0u8; 512];
    let mut expected_content = Vec::new();
    expected_content.extend_from_slice(&s0);
    expected_content.extend_from_slice(&s1);
    expected_content.extend_from_slice(&s2);
    expected_content.extend_from_slice(&s3);

    let mixed_flags = FLAG_EXISTS | FLAG_COMPRESS;
    let mixed = sectors_file(
        "mixed.dat",
        mixed_flags,
        vec![
            zlib_sector(&s0),
            bzip2_sector(&s1),
            stored_sector(&s2),
            sparse_sector(512),
        ],
    );
    let single_plain = pattern(900, 5);
    let single_bz_plain = pattern(700, 77);
    let files = vec![
        mixed,
        single_compressed_file(
            "single.z",
            FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_COMPRESS,
            0x02,
            zlib_compress(&single_plain),
            single_plain.len(),
        ),
        single_compressed_file(
            "single.bz",
            FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_COMPRESS,
            0x10,
            bzip2_compress(&single_bz_plain),
            single_bz_plain.len(),
        ),
    ];
    let image = build_archive(&files, ArchiveOptions::default());
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "compressed.mpq", &image.bytes);

    let mut archive = open_mpq(&path);
    assert_eq!(
        names(archive.as_ref()),
        vec![
            "file_0000".to_string(),
            "file_0001".to_string(),
            "file_0002".to_string()
        ]
    );
    let mixed_index = find(archive.as_ref(), "file_0000");
    let mixed_entry = &archive.entries()[mixed_index];
    assert_eq!(mixed_entry.size, 2048);
    assert!(mixed_entry.compressed < mixed_entry.size);
    assert_eq!(mixed_entry.method, Method::Store);
    assert!(!mixed_entry.encrypted);
    assert_eq!(mixed_entry.attributes, mixed_flags);
    assert_eq!(read_all(archive.as_mut(), mixed_index), expected_content);

    for (offset, len, from, to) in [
        (0u64, 512usize, 0usize, 512usize),
        (500, 30, 500, 530),
        (512, 512, 512, 1024),
        (1024, 100, 1024, 1124),
        (1500, 600, 1500, 2048),
        (2040, 100, 2040, 2048),
        (2048, 10, 2048, 2048),
        (9999, 10, 2048, 2048),
        (3, 0, 3, 3),
        (0, 5000, 0, 2048),
    ] {
        assert_eq!(
            read_range(archive.as_mut(), mixed_index, offset, len),
            expected_content[from..to].to_vec(),
            "range {offset}+{len}"
        );
    }

    let single_index = find(archive.as_ref(), "file_0001");
    let single_entry = &archive.entries()[single_index];
    assert_eq!(single_entry.size, single_plain.len() as u64);
    assert!(single_entry.compressed < single_entry.size);
    assert_eq!(read_all(archive.as_mut(), single_index), single_plain);
    assert_eq!(
        read_range(archive.as_mut(), single_index, 100, 250),
        single_plain[100..350].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), single_index, 890, 100),
        single_plain[890..].to_vec()
    );

    let bz_index = find(archive.as_ref(), "file_0002");
    assert_eq!(read_all(archive.as_mut(), bz_index), single_bz_plain);
    assert_eq!(
        read_range(archive.as_mut(), bz_index, 600, 500),
        single_bz_plain[600..].to_vec()
    );
}

#[test]
fn encrypted_files_fix_key_and_unknown_name() {
    let single = pattern(300, 13);
    let sector0 = pattern(512, 21);
    let sector1 = pattern(400, 61);
    let mut sector_expected = Vec::new();
    sector_expected.extend_from_slice(&sector0);
    sector_expected.extend_from_slice(&sector1);

    let files = vec![
        raw_file(
            "secret.dat",
            FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_ENCRYPTED,
            &single,
        ),
        sectors_file(
            "sector/dir/enc.bin",
            FLAG_EXISTS | FLAG_COMPRESS | FLAG_ENCRYPTED | FLAG_FIX_KEY,
            vec![zlib_sector(&sector0), stored_sector(&sector1)],
        ),
    ];
    let listfile = b"SECRET.DAT\r\nSECTOR\\DIR\\ENC.BIN\r\n".to_vec();
    let image = build_archive(
        &files,
        ArchiveOptions {
            listfile: Some(listfile),
            ..ArchiveOptions::default()
        },
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "encrypted.mpq", &image.bytes);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);

    // The classic MPQ encryption key is derived from the file name, not from a password.
    let mut archive = open(
        &path,
        OpenOptions {
            password: Some("unused password".to_string()),
            ..OpenOptions::default()
        },
    )
    .expect("an encrypted MPQ opens");
    for name in ["SECRET.DAT", "SECTOR/DIR/ENC.BIN"] {
        let index = find(archive.as_ref(), name);
        let entry = &archive.entries()[index];
        assert!(entry.encrypted, "{name} should be flagged encrypted");
    }
    let secret_index = find(archive.as_ref(), "SECRET.DAT");
    assert_eq!(
        archive.entries()[secret_index].attributes,
        FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_ENCRYPTED
    );
    assert_eq!(read_all(archive.as_mut(), secret_index), single);
    assert_eq!(
        read_range(archive.as_mut(), secret_index, 280, 50),
        single[280..].to_vec()
    );

    let enc_index = find(archive.as_ref(), "SECTOR/DIR/ENC.BIN");
    assert_eq!(read_all(archive.as_mut(), enc_index), sector_expected);
    assert_eq!(
        read_range(archive.as_mut(), enc_index, 500, 30),
        sector_expected[500..530].to_vec()
    );
    assert_eq!(
        read_range(archive.as_mut(), enc_index, 900, 100),
        sector_expected[900..].to_vec()
    );

    // Without a listfile the name is unknown, so an encrypted member cannot derive its key.
    let hidden = pattern(64, 8);
    let files = vec![raw_file(
        "hidden.bin",
        FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_ENCRYPTED,
        &hidden,
    )];
    let image = build_archive(&files, ArchiveOptions::default());
    let path = write(&dir, "unnamed-encrypted.mpq", &image.bytes);
    let mut archive = open_mpq(&path);
    assert_eq!(names(archive.as_ref()), vec!["file_0000".to_string()]);
    assert!(matches!(
        archive.extract(0, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));
    assert!(matches!(
        archive.extract_range(0, 0, 1, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));
}

#[test]
fn compressed_listfile_and_unsupported_compression() {
    let content = pattern(200, 2);
    let files = vec![raw_file(
        "dir/file.bin",
        FLAG_EXISTS | FLAG_SINGLE_UNIT,
        &content,
    )];
    let image = build_archive(
        &files,
        ArchiveOptions {
            listfile: Some(b"; compressed index\r\ndir\\file.bin\r\n".to_vec()),
            listfile_compressed: true,
            ..ArchiveOptions::default()
        },
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "compressed-listfile.mpq", &image.bytes);
    let mut archive = open_mpq(&path);
    let index = find(archive.as_ref(), "dir/file.bin");
    assert_eq!(read_all(archive.as_mut(), index), content);
    assert!(names(archive.as_ref()).contains(&"(listfile)".to_string()));

    for (mask, expected_text) in [
        (0x40u8, "ADPCM"),
        (0x80, "ADPCM"),
        (0x41, "ADPCM"),
        (0x81, "ADPCM"),
        (0x37, "compression mask"),
        (0x04, "compression mask"),
    ] {
        let files = vec![sectors_file(
            "unsupported.bin",
            FLAG_EXISTS | FLAG_COMPRESS,
            vec![SectorSpec {
                logical_len: 100,
                raw: vec![mask, 0x00, 0x01, 0x02],
            }],
        )];
        let image = build_archive(&files, ArchiveOptions::default());
        let path = write(&dir, &format!("mask-{mask:02x}.mpq"), &image.bytes);
        let mut archive = open_mpq(&path);
        match archive.extract(0, &mut Vec::new()) {
            Err(Error::Unsupported(message)) => {
                assert!(
                    message
                        .to_lowercase()
                        .contains(&expected_text.to_lowercase()),
                    "mask {mask:02x}: {message}"
                );
            }
            other => panic!("mask {mask:02x} should be unsupported, got {other:?}"),
        }
    }

    // A truncated/invalid PKWARE implode payload is damaged, not unsupported.
    let files = vec![sectors_file(
        "implode.bin",
        FLAG_EXISTS | FLAG_IMPLODE,
        vec![SectorSpec {
            logical_len: 100,
            raw: vec![0x11; 12],
        }],
    )];
    let image = build_archive(&files, ArchiveOptions::default());
    let path = write(&dir, "implode.mpq", &image.bytes);
    assert_extract_damaged(&path);
}

#[test]
fn damaged_truncated_and_corrupt_archives_are_rejected() {
    let content = pattern(64, 4);
    let listfile = b"file.bin\r\n".to_vec();
    let files = vec![raw_file(
        "file.bin",
        FLAG_EXISTS | FLAG_SINGLE_UNIT,
        &content,
    )];
    let valid = build_archive(
        &files,
        ArchiveOptions {
            listfile: Some(listfile),
            ..ArchiveOptions::default()
        },
    );
    let dir = tempfile::tempdir().expect("a temporary folder");

    let path = write(&dir, "empty.mpq", &[]);
    assert_damaged(&path);
    let path = write(&dir, "short.mpq", &valid.bytes[..10]);
    assert_damaged(&path);
    let path = write(&dir, "zeros.mpq", &vec![0u8; 700]);
    assert_damaged(&path);

    let mut truncated = valid.bytes.clone();
    truncated.pop();
    let path = write(&dir, "truncated.mpq", &truncated);
    assert_damaged(&path);

    let mut bad_header_size = valid.bytes.clone();
    put_u32(&mut bad_header_size, 4, 44);
    let path = write(&dir, "header-size.mpq", &bad_header_size);
    assert_damaged(&path);

    let mut bad_hash_count = valid.bytes.clone();
    put_u32(&mut bad_hash_count, 24, 3);
    let path = write(&dir, "hash-count.mpq", &bad_hash_count);
    assert_damaged(&path);

    let mut bad_hash_offset = valid.bytes.clone();
    put_u32(&mut bad_hash_offset, 16, 0xFFFF_FF00);
    let path = write(&dir, "hash-offset.mpq", &bad_hash_offset);
    assert_damaged(&path);

    let mut bad_block_offset = valid.bytes.clone();
    put_u32(&mut bad_block_offset, 20, 0xFFFF_FF00);
    let path = write(&dir, "block-offset.mpq", &bad_block_offset);
    assert_damaged(&path);

    let mut bad_sector_shift = valid.bytes.clone();
    put_u16(&mut bad_sector_shift, 14, 0xFFFF);
    let path = write(&dir, "sector-shift.mpq", &bad_sector_shift);
    assert_damaged(&path);

    let mut unsupported_version = valid.bytes.clone();
    put_u16(&mut unsupported_version, 12, 4);
    let path = write(&dir, "version.mpq", &unsupported_version);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));

    // A truncated user data header or a pointer outside the file is damaged.
    let user = build_archive(
        &files,
        ArchiveOptions {
            user_data: true,
            ..ArchiveOptions::default()
        },
    );
    let mut bad_user_pointer = user.bytes.clone();
    put_u32(&mut bad_user_pointer, 8, 0xFFFF_FF00);
    let path = write(&dir, "user-pointer.mpq", &bad_user_pointer);
    assert_damaged(&path);
    let mut bad_user_target = user.bytes.clone();
    bad_user_target[0x200..0x204].copy_from_slice(b"XXXX");
    let path = write(&dir, "user-target.mpq", &bad_user_target);
    assert_damaged(&path);
    let path = write(&dir, "user-truncated.mpq", &user.bytes[..8]);
    assert_damaged(&path);

    // Bad sector offset tables are rejected when the member is read.
    let sector_files = vec![sectors_file(
        "sectors.bin",
        FLAG_EXISTS | FLAG_COMPRESS,
        vec![
            stored_sector(&pattern(512, 1)),
            stored_sector(&pattern(512, 2)),
        ],
    )];
    let sector_image = build_archive(&sector_files, ArchiveOptions::default());
    let block_at = sector_image.block_offsets[0] as usize;
    for (label, edit) in [
        ("inside-table", vec![(0usize, 0u32)]),
        ("decreasing", vec![(4, 0u32)]),
        ("past-block", vec![(8, 0xFFFF_FFFFu32)]),
    ] {
        let mut bad = sector_image.bytes.clone();
        for (offset, value) in edit {
            bad[block_at + offset..block_at + offset + 4].copy_from_slice(&value.to_le_bytes());
        }
        let path = write(&dir, &format!("sector-{label}.mpq"), &bad);
        assert_extract_damaged(&path);
    }

    // Corrupt compressed streams are damaged, not panics.
    let bad_zlib = vec![sectors_file(
        "bad.bin",
        FLAG_EXISTS | FLAG_COMPRESS,
        vec![SectorSpec {
            logical_len: 100,
            raw: vec![0x02, 0x00, 0x01],
        }],
    )];
    let image = build_archive(&bad_zlib, ArchiveOptions::default());
    let path = write(&dir, "bad-zlib.mpq", &image.bytes);
    assert_extract_damaged(&path);
}

#[test]
fn malformed_hash_entry_block_index_is_damaged() {
    let content = b"abc".to_vec();
    let files = vec![raw_file("a.txt", FLAG_EXISTS | FLAG_SINGLE_UNIT, &content)];
    let image = build_archive(
        &files,
        ArchiveOptions {
            bad_hash_block_index: true,
            ..ArchiveOptions::default()
        },
    );
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "bad-hash-block.mpq", &image.bytes);
    assert_damaged(&path);
}

// ---------------------------------------------------------------------------------------------
// Helpers for the compression and modern-table fixtures
// ---------------------------------------------------------------------------------------------

fn decrypt_block(data: &mut [u8], key: u32) {
    let mut seed = 0xEEEE_EEEEu32;
    let mut key = key;
    for chunk in data.chunks_exact_mut(4) {
        seed = seed.wrapping_add(CRYPT_TABLE[0x400 + (key & 0xFF) as usize]);
        let encrypted = u32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]);
        let plaintext = encrypted ^ key.wrapping_add(seed);
        chunk.copy_from_slice(&plaintext.to_le_bytes());
        key = (!key).wrapping_shl(0x15).wrapping_add(0x1111_1111) | (key >> 0x0B);
        seed = plaintext
            .wrapping_add(seed)
            .wrapping_add(seed.wrapping_shl(5))
            .wrapping_add(3);
    }
}

fn test_hash_string_jenkins(name: &[u8]) -> u64 {
    let mut normalized = Vec::new();
    for &byte in name.iter().take(0x108) {
        if byte == 0 {
            break;
        }
        normalized.push(match byte {
            b'A'..=b'Z' => byte + 0x20,
            b'/' => b'\\',
            other => other,
        });
    }
    let bytes = &normalized[..];
    let mut a = 0xDEAD_BEEFu32
        .wrapping_add(bytes.len() as u32)
        .wrapping_add(2);
    let mut b = a;
    let mut c = a.wrapping_add(1);
    let mut rest = bytes;
    while rest.len() > 12 {
        a = a.wrapping_add(u32::from_le_bytes(rest[0..4].try_into().unwrap()));
        b = b.wrapping_add(u32::from_le_bytes(rest[4..8].try_into().unwrap()));
        c = c.wrapping_add(u32::from_le_bytes(rest[8..12].try_into().unwrap()));
        test_jenkins_mix(&mut a, &mut b, &mut c);
        rest = &rest[12..];
    }
    if rest.is_empty() {
        return (u64::from(b) << 32) | u64::from(c);
    }
    for (index, &byte) in rest.iter().enumerate() {
        let value = u32::from(byte) << ((index % 4) * 8);
        match index / 4 {
            0 => a = a.wrapping_add(value),
            1 => b = b.wrapping_add(value),
            2 => c = c.wrapping_add(value),
            _ => {}
        }
    }
    test_jenkins_final(&mut a, &mut b, &mut c);
    (u64::from(b) << 32) | u64::from(c)
}

fn test_jenkins_mix(a: &mut u32, b: &mut u32, c: &mut u32) {
    *a = a.wrapping_sub(*c);
    *a ^= c.rotate_left(4);
    *c = c.wrapping_add(*b);
    *b = b.wrapping_sub(*a);
    *b ^= a.rotate_left(6);
    *a = a.wrapping_add(*c);
    *c = c.wrapping_sub(*b);
    *c ^= b.rotate_left(8);
    *b = b.wrapping_add(*a);
    *a = a.wrapping_sub(*c);
    *a ^= c.rotate_left(16);
    *c = c.wrapping_add(*b);
    *b = b.wrapping_sub(*a);
    *b ^= a.rotate_left(19);
    *a = a.wrapping_add(*c);
    *c = c.wrapping_sub(*b);
    *c ^= b.rotate_left(4);
    *b = b.wrapping_add(*a);
}

fn test_jenkins_final(a: &mut u32, b: &mut u32, c: &mut u32) {
    *c ^= *b;
    *c = c.wrapping_sub(b.rotate_left(14));
    *a ^= *c;
    *a = a.wrapping_sub(c.rotate_left(11));
    *b ^= *a;
    *b = b.wrapping_sub(a.rotate_left(25));
    *c ^= *b;
    *c = c.wrapping_sub(b.rotate_left(16));
    *a ^= *c;
    *a = a.wrapping_sub(c.rotate_left(4));
    *b ^= *a;
    *b = b.wrapping_sub(a.rotate_left(14));
    *c ^= *b;
    *c = c.wrapping_sub(b.rotate_left(24));
}

struct TestBitWriter {
    bytes: Vec<u8>,
    buffer: u32,
    count: u32,
}

impl TestBitWriter {
    fn new() -> Self {
        Self {
            bytes: Vec::new(),
            buffer: 0,
            count: 0,
        }
    }

    fn put(&mut self, value: u32, bits: u32) {
        if bits == 0 {
            return;
        }
        let mask = if bits >= 32 {
            u32::MAX
        } else {
            (1u32 << bits) - 1
        };
        self.buffer |= (value & mask) << self.count;
        self.count += bits;
        while self.count >= 8 {
            self.bytes.push((self.buffer & 0xFF) as u8);
            self.buffer >>= 8;
            self.count -= 8;
        }
    }

    fn finish(mut self) -> Vec<u8> {
        while self.count > 0 {
            self.bytes.push((self.buffer & 0xFF) as u8);
            self.buffer >>= 8;
            self.count = self.count.saturating_sub(8);
        }
        self.bytes
    }
}

fn pkware_repeat_stream(literal: u8, total_len: usize) -> Vec<u8> {
    assert!((264..=517).contains(&total_len));
    let extra = total_len - 1 - 264;
    assert!(extra <= 253);
    let mut writer = TestBitWriter::new();
    writer.put(0, 1);
    writer.put(u32::from(literal), 8);
    writer.put(1, 1);
    writer.put(0, 7);
    writer.put(extra as u32, 8);
    writer.put(3, 2);
    writer.put(0, 4);
    writer.put(1, 1);
    writer.put(0, 7);
    writer.put(0xFF, 8);
    let mut out = vec![0u8, 4u8];
    out.extend_from_slice(&writer.finish());
    assert!(out.len() <= total_len);
    out
}

fn sparse_encode(content: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    out.extend_from_slice(&(content.len() as u32).to_be_bytes());
    let mut index = 0usize;
    while index < content.len() {
        if content[index] == 0 {
            let mut run = 1usize;
            while index + run < content.len() && content[index + run] == 0 {
                run += 1;
            }
            if run >= 3 {
                let mut remaining = run;
                while remaining > 130 {
                    out.push(127);
                    remaining -= 130;
                    index += 130;
                }
                if remaining >= 3 {
                    out.push((remaining - 3) as u8);
                    index += remaining;
                    continue;
                }
            }
        }
        let start = index;
        while index < content.len() && index - start < 128 {
            if content[index] == 0 {
                let mut zeros = 1usize;
                while index + zeros < content.len() && content[index + zeros] == 0 {
                    zeros += 1;
                }
                if zeros >= 3 {
                    break;
                }
            }
            index += 1;
        }
        let count = index - start;
        assert!(count > 0);
        out.push(0x80 | ((count - 1) as u8));
        out.extend_from_slice(&content[start..index]);
    }
    assert!(out.len() < content.len());
    out
}

fn lzma_payload(content: &[u8]) -> Vec<u8> {
    use std::io::Write;
    let level = 6u8;
    let props = yafm_archive::codec::lzma::properties(level);
    let options = lzma_rust2::LzmaOptions::with_preset(u32::from(level));
    let mut compressed = Vec::new();
    {
        let mut writer = lzma_rust2::LzmaWriter::new_no_header(&mut compressed, &options, false)
            .expect("lzma writer");
        writer.write_all(content).expect("lzma input writes");
        writer.finish().expect("lzma finishes");
    }
    let mut out = Vec::with_capacity(14 + compressed.len());
    out.push(0);
    out.extend_from_slice(&props);
    out.extend_from_slice(&(content.len() as u64).to_le_bytes());
    out.extend_from_slice(&compressed);
    out
}

fn huffman_plain() -> Vec<u8> {
    let mut out = Vec::new();
    while out.len() < 128 {
        out.extend_from_slice(b"Hello Huffman MPQ! ");
    }
    out.truncate(128);
    out
}

const HUFFMAN_TEXT_COMPRESSED: [u8; 100] = [
    0x02, 0x91, 0x25, 0x84, 0xdf, 0xc8, 0xc2, 0xd7, 0x8b, 0xbf, 0x5b, 0x52, 0xf2, 0x88, 0x63, 0x34,
    0xb2, 0x84, 0xf0, 0x1b, 0x59, 0xf8, 0x7a, 0xf1, 0x77, 0x4b, 0x4a, 0x1e, 0x71, 0x8c, 0x46, 0x96,
    0x10, 0x7e, 0x23, 0x0b, 0x5f, 0x2f, 0xfe, 0x6e, 0x49, 0xc9, 0x23, 0x8e, 0xd1, 0xc8, 0x12, 0xc2,
    0x6f, 0x64, 0xe1, 0xeb, 0xc5, 0xdf, 0x2d, 0x29, 0x79, 0xc4, 0x31, 0x1a, 0x59, 0x42, 0xf8, 0x8d,
    0x2c, 0x7c, 0xbd, 0xf8, 0xbb, 0x25, 0x25, 0x8f, 0x38, 0x46, 0x23, 0x4b, 0x08, 0xbf, 0x91, 0x85,
    0xaf, 0x17, 0x7f, 0xb7, 0xa4, 0xe4, 0x11, 0xc7, 0x68, 0x64, 0x09, 0xe1, 0x37, 0xb2, 0xf0, 0xf5,
    0xe2, 0xef, 0xb6, 0x5c,
];

fn sparse_plain() -> Vec<u8> {
    let mut content = vec![0u8; 512];
    content[0..5].copy_from_slice(b"HELLO");
    content[300..305].copy_from_slice(b"WORLD");
    content
}

fn write_bits_le(bytes: &mut [u8], bit_pos: u64, bit_len: u32, value: u64) {
    for index in 0..bit_len {
        if (value >> index) & 1 != 0 {
            let at = bit_pos + u64::from(index);
            bytes[(at / 8) as usize] |= 1 << (at % 8);
        }
    }
}

fn necessary_bit_count(value: u32) -> u32 {
    let mut value = value;
    let mut bits = 0;
    while value > 0 {
        value >>= 1;
        bits += 1;
    }
    bits
}

const HET_SIGNATURE: u32 = 0x1A54_4548;
const BET_SIGNATURE: u32 = 0x1A54_4542;
const HET_TABLE_KEY: u32 = 0xC3AF_3770;
const BET_TABLE_KEY: u32 = 0xEC83_B3A3;

const HET_ALPHA: &[u8] = b"alpha content bytes";
const HET_BETA: &[u8] = b"beta content bytes with more data";
const HET_LISTFILE: &[u8] = b"alpha.txt\r\ndir\\beta.bin\r\n";

fn build_het_body(entries: &[(&str, usize)]) -> Vec<u8> {
    let entry_count = entries.len() as u32;
    let total_count = 8u32;
    let name_hash_bits = 64u32;
    let index_size_total = necessary_bit_count(entry_count);
    let index_table_size = ((u64::from(total_count) * u64::from(index_size_total) + 7) / 8) as u32;
    let table_size = 32 + total_count + index_table_size;
    let mut name_hashes = vec![0u8; total_count as usize];
    let mut indexes = vec![0u8; index_table_size as usize];
    for (name, file_index) in entries {
        let hash = test_hash_string_jenkins(name.as_bytes()) | (1u64 << 63);
        let name_hash1 = (hash >> 56) as u8;
        let start = (hash % u64::from(total_count)) as usize;
        let mut slot = start;
        while name_hashes[slot] != 0 {
            slot = (slot + 1) % total_count as usize;
        }
        name_hashes[slot] = name_hash1;
        write_bits_le(
            &mut indexes,
            u64::from(slot as u32) * u64::from(index_size_total),
            index_size_total,
            *file_index as u64,
        );
    }
    let mut body = Vec::with_capacity(table_size as usize);
    for value in [
        table_size,
        entry_count,
        total_count,
        name_hash_bits,
        index_size_total,
        0,
        index_size_total,
        index_table_size,
    ] {
        body.extend_from_slice(&value.to_le_bytes());
    }
    body.extend_from_slice(&name_hashes);
    body.extend_from_slice(&indexes);
    assert_eq!(body.len(), table_size as usize);
    body
}

fn build_bet_body(files: &[(&str, Vec<u8>)], offsets: &[u64]) -> Vec<u8> {
    let entry_count = files.len() as u32;
    let table_entry_size = 97u32;
    let bit_index_file_pos = 0u32;
    let bit_index_file_size = 32u32;
    let bit_index_cmp_size = 64u32;
    let bit_index_flag_index = 96u32;
    let bit_index_unknown = 97u32;
    let bit_count_file_pos = 32u32;
    let bit_count_file_size = 32u32;
    let bit_count_cmp_size = 32u32;
    let bit_count_flag_index = 1u32;
    let bit_total_name_hash2 = 56u32;
    let bit_count_name_hash2 = 56u32;
    let bit_count_unknown = 0u32;
    let flag_count = 1u32;
    let flags = [FLAG_EXISTS | FLAG_SINGLE_UNIT];
    let file_bits_total = u64::from(table_entry_size) * u64::from(entry_count);
    let file_table_bytes = ((file_bits_total + 7) / 8) as usize;
    let name_hash_bytes =
        ((u64::from(bit_total_name_hash2) * u64::from(entry_count) + 7) / 8) as usize;
    let table_size = 76 + 4 + file_table_bytes + name_hash_bytes;
    let mut body = Vec::with_capacity(table_size);
    for value in [
        table_size as u32,
        entry_count,
        0x10,
        table_entry_size,
        bit_index_file_pos,
        bit_index_file_size,
        bit_index_cmp_size,
        bit_index_flag_index,
        bit_index_unknown,
        bit_count_file_pos,
        bit_count_file_size,
        bit_count_cmp_size,
        bit_count_flag_index,
        bit_count_unknown,
        bit_total_name_hash2,
        0,
        bit_count_name_hash2,
        name_hash_bytes as u32,
        flag_count,
    ] {
        body.extend_from_slice(&value.to_le_bytes());
    }
    for flag in flags {
        body.extend_from_slice(&flag.to_le_bytes());
    }
    let mut file_bits = vec![0u8; file_table_bytes];
    for index in 0..entry_count as usize {
        let base = index as u64 * u64::from(table_entry_size);
        write_bits_le(&mut file_bits, base, 32, offsets[index]);
        write_bits_le(&mut file_bits, base + 32, 32, files[index].1.len() as u64);
        write_bits_le(&mut file_bits, base + 64, 32, files[index].1.len() as u64);
        write_bits_le(&mut file_bits, base + 96, 1, 0);
    }
    body.extend_from_slice(&file_bits);
    let mut name_bits = vec![0u8; name_hash_bytes];
    for index in 0..entry_count as usize {
        let hash = test_hash_string_jenkins(files[index].0.as_bytes()) & ((1u64 << 56) - 1);
        write_bits_le(&mut name_bits, index as u64 * 56, 56, hash);
    }
    body.extend_from_slice(&name_bits);
    assert_eq!(body.len(), table_size);
    body
}

fn pack_ext_table(signature: u32, key: u32, body: &[u8], compress: bool) -> Vec<u8> {
    let payload = if compress {
        let compressed = zlib_compress(body);
        assert!(compressed.len() < body.len());
        let mut payload = vec![0x02];
        payload.extend_from_slice(&compressed);
        payload
    } else {
        body.to_vec()
    };
    let mut encrypted = payload;
    encrypt_block(&mut encrypted, key);
    let mut out = Vec::with_capacity(12 + encrypted.len());
    out.extend_from_slice(&signature.to_le_bytes());
    out.extend_from_slice(&1u32.to_le_bytes());
    out.extend_from_slice(&(body.len() as u32).to_le_bytes());
    out.extend_from_slice(&encrypted);
    out
}

struct V4Image {
    bytes: Vec<u8>,
    het_offset: usize,
    bet_offset: usize,
    het_body_len: usize,
    bet_body_len: usize,
}

fn build_het_bet_archive(format_version: u16, compress_tables: bool) -> V4Image {
    assert!(format_version == 2 || format_version == 3);
    let header_len = if format_version == 2 {
        68usize
    } else {
        208usize
    };
    let files: Vec<(&str, Vec<u8>)> = vec![
        ("alpha.txt", HET_ALPHA.to_vec()),
        ("dir/beta.bin", HET_BETA.to_vec()),
        ("(listfile)", HET_LISTFILE.to_vec()),
    ];
    let mut offsets = vec![0u64; files.len()];
    let mut cursor = header_len as u64;
    for (index, (_, content)) in files.iter().enumerate() {
        offsets[index] = cursor;
        cursor += content.len() as u64;
    }
    let het_position = cursor;
    let het_entries: Vec<(&str, usize)> = files
        .iter()
        .enumerate()
        .map(|(index, (name, _))| (*name, index))
        .collect();
    let het_body = build_het_body(&het_entries);
    let het_ext = pack_ext_table(HET_SIGNATURE, HET_TABLE_KEY, &het_body, compress_tables);
    let het_body_len = het_body.len();
    cursor += het_ext.len() as u64;
    let bet_position = cursor;
    let bet_body = build_bet_body(&files, &offsets);
    let bet_ext = pack_ext_table(BET_SIGNATURE, BET_TABLE_KEY, &bet_body, compress_tables);
    let bet_body_len = bet_body.len();
    cursor += bet_ext.len() as u64;
    let archive_size = cursor;

    let mut archive = vec![0u8; archive_size as usize];
    archive[0..4].copy_from_slice(b"MPQ\x1A");
    put_u32(&mut archive, 4, header_len as u32);
    put_u32(&mut archive, 8, archive_size as u32);
    put_u16(&mut archive, 12, format_version);
    put_u16(&mut archive, 14, 0);
    put_u32(&mut archive, 16, 0);
    put_u32(&mut archive, 20, 0);
    put_u32(&mut archive, 24, 0);
    put_u32(&mut archive, 28, 0);
    put_u64(&mut archive, 32, 0);
    put_u16(&mut archive, 40, 0);
    put_u16(&mut archive, 42, 0);
    put_u64(&mut archive, 44, archive_size);
    put_u64(&mut archive, 52, bet_position);
    put_u64(&mut archive, 60, het_position);
    if format_version == 3 {
        put_u64(&mut archive, 92, het_ext.len() as u64);
        put_u64(&mut archive, 100, bet_ext.len() as u64);
    }
    for (index, (_, content)) in files.iter().enumerate() {
        let at = offsets[index] as usize;
        archive[at..at + content.len()].copy_from_slice(content);
    }
    let at = het_position as usize;
    archive[at..at + het_ext.len()].copy_from_slice(&het_ext);
    let at = bet_position as usize;
    archive[at..at + bet_ext.len()].copy_from_slice(&bet_ext);
    V4Image {
        bytes: archive,
        het_offset: het_position as usize,
        bet_offset: bet_position as usize,
        het_body_len,
        bet_body_len,
    }
}

#[test]
fn pkware_huffman_lzma_sparse_filters_and_ranges() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let pkware_stream = pkware_repeat_stream(b'A', 512);
    let mut pkware_sector = vec![0x08];
    pkware_sector.extend_from_slice(&pkware_stream);
    assert!(pkware_sector.len() < 512);

    let huffman_plain = huffman_plain();
    let mut huffman_sector = vec![0x01];
    huffman_sector.extend_from_slice(&HUFFMAN_TEXT_COMPRESSED);
    assert!(huffman_sector.len() < huffman_plain.len());

    let mut lzma_plain = Vec::new();
    while lzma_plain.len() < 512 {
        lzma_plain.extend_from_slice(b"LZMA MPQ repeated block ");
    }
    lzma_plain.truncate(512);
    let lzma = lzma_payload(&lzma_plain);
    let mut lzma_sector = vec![0x12];
    lzma_sector.extend_from_slice(&lzma);
    assert!(lzma_sector.len() < lzma_plain.len());

    let sparse_plain = sparse_plain();
    let sparse = sparse_encode(&sparse_plain);
    let mut sparse_sector = vec![0x20];
    sparse_sector.extend_from_slice(&sparse);
    assert!(sparse_sector.len() < sparse_plain.len());

    let mut sparse_zlib_sector = vec![0x22];
    sparse_zlib_sector.extend_from_slice(&zlib_compress(&sparse));
    assert!(sparse_zlib_sector.len() < sparse_plain.len());
    let mut sparse_bzip2_sector = vec![0x30];
    sparse_bzip2_sector.extend_from_slice(&bzip2_compress(&sparse));
    assert!(sparse_bzip2_sector.len() < sparse_plain.len());

    let names = [
        "pkware.dat",
        "implode.dat",
        "huffman.dat",
        "lzma.dat",
        "sparse.dat",
        "sparse-zlib.dat",
        "sparse-bzip2.dat",
        "single-lzma.bin",
        "single-pkware.bin",
        "single-huffman.bin",
        "single-sparse.bin",
        "single-sparse-zlib.bin",
        "single-implode.bin",
    ];
    let listfile = names.join("\r\n") + "\r\n";
    let files = vec![
        sectors_file(
            "pkware.dat",
            FLAG_EXISTS | FLAG_COMPRESS,
            vec![SectorSpec {
                logical_len: 512,
                raw: pkware_sector,
            }],
        ),
        sectors_file(
            "implode.dat",
            FLAG_EXISTS | FLAG_IMPLODE,
            vec![SectorSpec {
                logical_len: 512,
                raw: pkware_stream.clone(),
            }],
        ),
        sectors_file(
            "huffman.dat",
            FLAG_EXISTS | FLAG_COMPRESS,
            vec![SectorSpec {
                logical_len: huffman_plain.len(),
                raw: huffman_sector,
            }],
        ),
        sectors_file(
            "lzma.dat",
            FLAG_EXISTS | FLAG_COMPRESS,
            vec![SectorSpec {
                logical_len: 512,
                raw: lzma_sector,
            }],
        ),
        sectors_file(
            "sparse.dat",
            FLAG_EXISTS | FLAG_COMPRESS,
            vec![SectorSpec {
                logical_len: 512,
                raw: sparse_sector,
            }],
        ),
        sectors_file(
            "sparse-zlib.dat",
            FLAG_EXISTS | FLAG_COMPRESS,
            vec![SectorSpec {
                logical_len: 512,
                raw: sparse_zlib_sector,
            }],
        ),
        sectors_file(
            "sparse-bzip2.dat",
            FLAG_EXISTS | FLAG_COMPRESS,
            vec![SectorSpec {
                logical_len: 512,
                raw: sparse_bzip2_sector,
            }],
        ),
        single_compressed_file(
            "single-lzma.bin",
            FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_COMPRESS,
            0x12,
            lzma,
            lzma_plain.len(),
        ),
        single_compressed_file(
            "single-pkware.bin",
            FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_COMPRESS,
            0x08,
            pkware_stream.clone(),
            512,
        ),
        single_compressed_file(
            "single-huffman.bin",
            FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_COMPRESS,
            0x01,
            HUFFMAN_TEXT_COMPRESSED.to_vec(),
            huffman_plain.len(),
        ),
        single_compressed_file(
            "single-sparse.bin",
            FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_COMPRESS,
            0x20,
            sparse.clone(),
            512,
        ),
        single_compressed_file(
            "single-sparse-zlib.bin",
            FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_COMPRESS,
            0x22,
            zlib_compress(&sparse),
            512,
        ),
        FileSpec {
            name: "single-implode.bin".to_string(),
            flags: FLAG_EXISTS | FLAG_SINGLE_UNIT | FLAG_IMPLODE,
            content: Content::SingleUnmasked {
                raw: pkware_stream,
                file_size: 512,
            },
        },
    ];
    let image = build_archive(
        &files,
        ArchiveOptions {
            listfile: Some(listfile.into_bytes()),
            ..ArchiveOptions::default()
        },
    );
    let path = write(&dir, "new-filters.mpq", &image.bytes);
    let mut archive = open_mpq(&path);

    let expected_pkware = vec![b'A'; 512];
    let expected_sparse = sparse_plain;
    let cases: Vec<(&str, Vec<u8>)> = vec![
        ("pkware.dat", expected_pkware.clone()),
        ("implode.dat", expected_pkware.clone()),
        ("huffman.dat", huffman_plain.clone()),
        ("lzma.dat", lzma_plain.clone()),
        ("sparse.dat", expected_sparse.clone()),
        ("sparse-zlib.dat", expected_sparse.clone()),
        ("sparse-bzip2.dat", expected_sparse.clone()),
        ("single-lzma.bin", lzma_plain.clone()),
        ("single-pkware.bin", expected_pkware),
        ("single-huffman.bin", huffman_plain.clone()),
        ("single-sparse.bin", expected_sparse.clone()),
        ("single-sparse-zlib.bin", expected_sparse.clone()),
        ("single-implode.bin", vec![b'A'; 512]),
    ];
    for (name, expected) in cases {
        let index = find(archive.as_ref(), name);
        assert_eq!(
            read_all(archive.as_mut(), index),
            expected,
            "{name} extract"
        );
        let from = 77usize.min(expected.len() / 2);
        let to = (from + 90).min(expected.len());
        assert_eq!(
            read_range(archive.as_mut(), index, from as u64, to - from),
            expected[from..to].to_vec(),
            "{name} range"
        );
    }
}

#[test]
fn corrupt_new_compression_streams_are_rejected() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let lzma_cases = vec![
        ("lzma-truncated", vec![0x00, 0x00, 0x00]),
        ("lzma-filter", {
            let mut payload = lzma_payload(&[b'x'; 100]);
            payload[0] = 1;
            payload
        }),
        ("lzma-size", {
            let mut payload = lzma_payload(&[b'x'; 100]);
            payload[6..14].copy_from_slice(&7u64.to_le_bytes());
            payload
        }),
    ];
    let mut cases: Vec<(String, u8, Vec<u8>)> = lzma_cases
        .into_iter()
        .map(|(name, payload)| (name.to_string(), 0x12u8, payload))
        .collect();
    cases.push(("huffman-short".to_string(), 0x01, vec![0x02]));
    cases.push(("pkware-short".to_string(), 0x08, vec![0x00, 0x04, 0x00]));
    cases.push(("sparse-size".to_string(), 0x20, {
        let mut payload = 100u32.to_be_bytes().to_vec();
        payload.extend_from_slice(&[0x80]);
        payload
    }));
    cases.push(("sparse-truncated".to_string(), 0x20, {
        let mut payload = 100u32.to_be_bytes().to_vec();
        payload.push(0x85);
        payload.extend_from_slice(&[0x41, 0x42]);
        payload
    }));
    for (name, mask, payload) in cases {
        let mut raw = vec![mask];
        raw.extend_from_slice(&payload);
        let files = vec![sectors_file(
            "bad.bin",
            FLAG_EXISTS | FLAG_COMPRESS,
            vec![SectorSpec {
                logical_len: 100,
                raw,
            }],
        )];
        let image = build_archive(&files, ArchiveOptions::default());
        let path = write(&dir, &format!("{name}.mpq"), &image.bytes);
        assert_extract_damaged(&path);
    }

    // A Huffman data type outside the documented table is clearly unsupported.
    let files = vec![sectors_file(
        "bad-huff-type.bin",
        FLAG_EXISTS | FLAG_COMPRESS,
        vec![SectorSpec {
            logical_len: 100,
            raw: vec![0x01, 0x0F, 0x00, 0x01, 0x02],
        }],
    )];
    let image = build_archive(&files, ArchiveOptions::default());
    let path = write(&dir, "bad-huff-type.mpq", &image.bytes);
    let mut archive = open_mpq(&path);
    assert!(matches!(
        archive.extract(0, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));
}

#[test]
fn het_bet_v3_v4_and_compressed_tables() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    assert_eq!(
        test_hash_string_jenkins(b"(listfile)"),
        0x3BC4_3BB0_B2F3_866A
    );
    assert_eq!(
        test_hash_string_jenkins(b"HELLO.TXT"),
        0x2B69_1352_5345_03AF
    );

    for (format_version, compress_tables, label) in [
        (2u16, false, "v3"),
        (3, false, "v4"),
        (3, true, "v4-compressed"),
    ] {
        let image = build_het_bet_archive(format_version, compress_tables);
        let path = write(&dir, &format!("hetbet-{label}.mpq"), &image.bytes);
        assert_eq!(detect(&path).expect("detected"), Format::Mpq);
        let mut archive = open_mpq(&path);
        assert_eq!(
            names(archive.as_ref()),
            vec![
                "alpha.txt".to_string(),
                "dir/beta.bin".to_string(),
                "(listfile)".to_string()
            ]
        );
        let alpha = find(archive.as_ref(), "alpha.txt");
        let beta = find(archive.as_ref(), "dir/beta.bin");
        let listfile = find(archive.as_ref(), "(listfile)");
        assert_eq!(read_all(archive.as_mut(), alpha), HET_ALPHA);
        assert_eq!(read_all(archive.as_mut(), beta), HET_BETA);
        assert_eq!(read_all(archive.as_mut(), listfile), HET_LISTFILE);
        assert_eq!(
            read_range(archive.as_mut(), alpha, 3, 8),
            HET_ALPHA[3..11].to_vec()
        );
        assert_eq!(
            read_range(archive.as_mut(), beta, 5, 17),
            HET_BETA[5..22].to_vec()
        );
    }
}

#[test]
fn damaged_het_bet_archives_are_rejected() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let good = build_het_bet_archive(3, false);

    let path = write(&dir, "truncated-header.mpq", &good.bytes[..100]);
    assert_damaged(&path);
    let path = write(
        &dir,
        "truncated-tail.mpq",
        &good.bytes[..good.bytes.len() - 1],
    );
    assert_damaged(&path);

    let mut wrong_size = good.bytes.clone();
    put_u32(&mut wrong_size, 4, 2088);
    let path = write(&dir, "wrong-header-size.mpq", &wrong_size);
    assert_damaged(&path);

    let mut bad_version = good.bytes.clone();
    put_u16(&mut bad_version, 12, 2);
    let path = write(&dir, "wrong-version.mpq", &bad_version);
    assert_damaged(&path);

    let mut bad_het_signature = good.bytes.clone();
    bad_het_signature[good.het_offset..good.het_offset + 4].copy_from_slice(b"BAD!");
    let path = write(&dir, "bad-het-signature.mpq", &bad_het_signature);
    assert_damaged(&path);

    let mut bad_bet_signature = good.bytes.clone();
    bad_bet_signature[good.bet_offset..good.bet_offset + 4].copy_from_slice(b"BAD!");
    let path = write(&dir, "bad-bet-signature.mpq", &bad_bet_signature);
    assert_damaged(&path);

    let mut missing_bet = good.bytes.clone();
    put_u64(&mut missing_bet, 52, 0);
    put_u64(&mut missing_bet, 100, 0);
    let path = write(&dir, "missing-bet.mpq", &missing_bet);
    assert_damaged(&path);

    let mut bad_het_body = good.bytes.clone();
    let het_start = good.het_offset + 12;
    let het_range = het_start..het_start + good.het_body_len;
    decrypt_block(&mut bad_het_body[het_range.clone()], HET_TABLE_KEY);
    put_u32(&mut bad_het_body, het_start + 8, 0);
    encrypt_block(&mut bad_het_body[het_range], HET_TABLE_KEY);
    let path = write(&dir, "bad-het-body.mpq", &bad_het_body);
    assert_damaged(&path);

    let mut bad_bet_body = good.bytes.clone();
    let bet_start = good.bet_offset + 12;
    let bet_range = bet_start..bet_start + good.bet_body_len;
    decrypt_block(&mut bad_bet_body[bet_range.clone()], BET_TABLE_KEY);
    put_u32(&mut bad_bet_body, bet_start, 123_456);
    encrypt_block(&mut bad_bet_body[bet_range], BET_TABLE_KEY);
    let path = write(&dir, "bad-bet-body.mpq", &bad_bet_body);
    assert_damaged(&path);
}
