//! Blizzard MPQ archives, built byte by byte here.
//!
//! The fixtures cover 32-byte and 44-byte headers, user data headers, encrypted hash/block tables,
//! uncompressed and single-unit members, zlib/bzip2/stored/sparse sectors, `(listfile)` naming and
//! fallback names, filename-keyed file encryption with `FIX_KEY`, range reads, unsupported
//! compression masks, and damaged or truncated input. No external tools or game files are used.

use std::fs;
use std::path::{Path, PathBuf};

use tempfile::TempDir;
use yafm_archive::container::mpq;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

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
        key = (!key)
            .wrapping_shl(0x15)
            .wrapping_add(0x1111_1111)
            | (key >> 0x0B);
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
            Content::SingleCompressed { raw, .. } => {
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
    encrypt_block(
        &mut hash_bytes,
        test_hash_string(b"(hash table)", 0x300),
    );

    let mut block_bytes = vec![0u8; plans.len() * 16];
    for (index, plan) in plans.iter().enumerate() {
        put_u32(&mut block_bytes, index * 16, rel_offsets[index] as u32);
        put_u32(&mut block_bytes, index * 16 + 4, plan.payload_len as u32);
        put_u32(&mut block_bytes, index * 16 + 8, plan.file_size);
        put_u32(&mut block_bytes, index * 16 + 12, plan.flags);
    }
    encrypt_block(
        &mut block_bytes,
        test_hash_string(b"(block table)", 0x300),
    );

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
        block_offsets: rel_offsets.into_iter().map(|offset| base + offset).collect(),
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
    assert!(
        found.contains(&"DIR/SUB/NOTE.TXT".to_string()),
        "{found:?}"
    );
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
    assert_eq!(archive.entries()[note_index].attributes, FLAG_EXISTS | FLAG_SINGLE_UNIT);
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
    let files = vec![raw_file(
        "v2.txt",
        FLAG_EXISTS | FLAG_SINGLE_UNIT,
        &content,
    )];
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
        (0x12u8, "LZMA"),
        (0x20, "sparse"),
        (0x08, "PKWARE"),
        (0x01, "Huffman"),
        (0x40, "ADPCM"),
        (0x37, "compression mask"),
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
                    message.to_lowercase().contains(&expected_text.to_lowercase()),
                    "mask {mask:02x}: {message}"
                );
            }
            other => panic!("mask {mask:02x} should be unsupported, got {other:?}"),
        }
    }

    // PKWARE implode flag on a compressed-sized sector is reported clearly as unsupported.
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
    let mut archive = open_mpq(&path);
    assert!(matches!(
        archive.extract(0, &mut Vec::new()),
        Err(Error::Unsupported(_))
    ));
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
    put_u16(&mut unsupported_version, 12, 2);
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
        vec![stored_sector(&pattern(512, 1)), stored_sector(&pattern(512, 2))],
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
    let files = vec![raw_file(
        "a.txt",
        FLAG_EXISTS | FLAG_SINGLE_UNIT,
        &content,
    )];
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
