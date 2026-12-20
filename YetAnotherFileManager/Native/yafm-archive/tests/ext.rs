//! Ext2/Ext3/Ext4 filesystem readers, against images assembled here by hand.
//!
//! Every byte of every fixture is built in this file: a superblock, a group descriptor, an inode
//! table and directory entries, so the tests pin down the layout rather than agreeing with an
//! image a tool happened to write.

use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::container::ext::looks_like;
use yafm_archive::{detect, open, probe_encryption, Archive, Entry, Error, Format, Method, OpenOptions};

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

// ---------------------------------------------------------------- fixtures

const INCOMPAT_FILETYPE: u32 = 0x0002;
const INCOMPAT_EXTENTS: u32 = 0x0040;
const INCOMPAT_64BIT: u32 = 0x0080;
const INCOMPAT_INLINE_DATA: u32 = 0x8000;
const INODE_FLAG_EXTENTS: u32 = 0x0008_0000;
const INODE_FLAG_INLINE_DATA: u32 = 0x1000_0000;

const FT_REGULAR: u8 = 1;
const FT_DIRECTORY: u8 = 2;
const FT_FIFO: u8 = 5;
const FT_SYMLINK: u8 = 7;

fn put_u16(bytes: &mut [u8], at: usize, value: u16) {
    bytes[at..at + 2].copy_from_slice(&value.to_le_bytes());
}

fn put_u32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

/// A hand-built ext image. Data blocks are appended after the metadata area as they are
/// allocated; `finish` fills in the superblock, group descriptor and inode table.
struct Image {
    block_size: usize,
    inode_size: usize,
    desc_size: usize,
    inodes_per_group: u32,
    incompat: u32,
    ro_compat: u32,
    gdt_block: usize,
    inode_table_block: usize,
    blocks: Vec<Vec<u8>>,
    inodes: Vec<Option<Vec<u8>>>,
}

impl Image {
    fn new(
        block_size: usize,
        inode_size: usize,
        desc_size: usize,
        incompat: u32,
        ro_compat: u32,
        inodes_per_group: u32,
    ) -> Self {
        let first_data = usize::from(block_size == 1024);
        let gdt_block = first_data + 1;
        let inode_table_block = gdt_block + 1;
        let inode_table_blocks =
            (inodes_per_group as usize * inode_size).div_ceil(block_size).max(1);
        let blocks = vec![vec![0u8; block_size]; inode_table_block + inode_table_blocks];
        Self {
            block_size,
            inode_size,
            desc_size,
            inodes_per_group,
            incompat,
            ro_compat,
            gdt_block,
            inode_table_block,
            blocks,
            inodes: vec![None; inodes_per_group as usize + 1],
        }
    }

    fn alloc_block(&mut self, data: &[u8]) -> u32 {
        assert!(data.len() <= self.block_size, "one block of data");
        let mut block = vec![0u8; self.block_size];
        block[..data.len()].copy_from_slice(data);
        self.blocks.push(block);
        (self.blocks.len() - 1) as u32
    }

    fn set_inode(&mut self, number: u32, bytes: Vec<u8>) {
        assert!(
            number >= 1 && number <= self.inodes_per_group,
            "inode number inside the fixture's table"
        );
        assert_eq!(bytes.len(), self.inode_size);
        self.inodes[number as usize] = Some(bytes);
    }

    fn finish(mut self) -> Vec<u8> {
        let first_data = if self.block_size == 1024 { 1u32 } else { 0 };
        let blocks_count = self.blocks.len() as u64;
        let blocks_per_group = (self.block_size * 8) as u32;
        let group_count =
            (blocks_count - u64::from(first_data)).div_ceil(u64::from(blocks_per_group));
        assert_eq!(group_count, 1, "the fixtures stay inside one block group");

        // Group descriptor 0: only the inode table location matters to this reader, but the
        // 64-bit descriptor is laid out in full with its high fields at offset 40.
        let descriptor = &mut self.blocks[self.gdt_block];
        put_u32(descriptor, 8, self.inode_table_block as u32);
        if self.incompat & INCOMPAT_64BIT != 0 {
            put_u32(descriptor, 40, 0);
        }

        for number in 1..=self.inodes_per_group as usize {
            let Some(bytes) = self.inodes[number].as_ref() else {
                continue;
            };
            let offset = (number - 1) * self.inode_size;
            let block = self.inode_table_block + offset / self.block_size;
            let within = offset % self.block_size;
            self.blocks[block][within..within + bytes.len()].copy_from_slice(bytes);
        }

        let log = self.block_size.trailing_zeros() - 10;
        let sb_block = 1024 / self.block_size;
        let sb_offset = 1024 % self.block_size;
        let sb = &mut self.blocks[sb_block][sb_offset..sb_offset + 1024];
        put_u32(sb, 0, self.inodes_per_group);
        put_u32(sb, 4, blocks_count as u32);
        put_u32(sb, 12, 0);
        put_u32(sb, 16, 0);
        put_u32(sb, 20, first_data);
        put_u32(sb, 24, log);
        put_u32(sb, 28, log);
        put_u32(sb, 32, blocks_per_group);
        put_u32(sb, 36, blocks_per_group);
        put_u32(sb, 40, self.inodes_per_group);
        put_u16(sb, 54, u16::MAX);
        put_u16(sb, 56, 0xEF53);
        put_u16(sb, 58, 1);
        put_u16(sb, 60, 1);
        put_u32(sb, 72, 0);
        put_u32(sb, 76, 1);
        put_u32(sb, 84, 11);
        put_u16(sb, 88, self.inode_size as u16);
        put_u32(sb, 92, 0);
        put_u32(sb, 96, self.incompat);
        put_u32(sb, 100, self.ro_compat);
        sb[120..129].copy_from_slice(b"yafm test");
        put_u16(
            sb,
            254,
            if self.incompat & INCOMPAT_64BIT != 0 {
                self.desc_size as u16
            } else {
                0
            },
        );
        put_u32(sb, 320, 0);

        self.blocks.concat()
    }
}

struct InodeSpec {
    mode: u16,
    size: u64,
    ctime: u32,
    mtime: u32,
    blocks: u32,
    flags: u32,
    block: [u8; 60],
}

fn inode_bytes(inode_size: usize, spec: &InodeSpec) -> Vec<u8> {
    let mut bytes = vec![0u8; inode_size];
    put_u16(&mut bytes, 0, spec.mode);
    put_u32(&mut bytes, 4, spec.size as u32);
    put_u32(&mut bytes, 12, spec.ctime);
    put_u32(&mut bytes, 16, spec.mtime);
    put_u16(&mut bytes, 26, 1);
    put_u32(&mut bytes, 28, spec.blocks);
    put_u32(&mut bytes, 32, spec.flags);
    bytes[40..100].copy_from_slice(&spec.block);
    put_u32(&mut bytes, 108, (spec.size >> 32) as u32);
    if inode_size > 128 {
        put_u16(&mut bytes, 128, (inode_size - 128).min(32) as u16);
    }
    bytes
}

#[derive(Clone, Copy)]
struct DirEntry<'a> {
    inode: u32,
    name: &'a [u8],
    file_type: u8,
}

fn write_dirent(
    block: &mut [u8],
    at: usize,
    inode: u32,
    rec_len: u16,
    name: &[u8],
    file_type: u8,
    has_filetype: bool,
) {
    put_u32(block, at, inode);
    put_u16(block, at + 4, rec_len);
    if has_filetype {
        block[at + 6] = name.len() as u8;
        block[at + 7] = file_type;
    } else {
        put_u16(block, at + 6, name.len() as u16);
    }
    block[at + 8..at + 8 + name.len()].copy_from_slice(name);
}

fn directory_with_dots<'a>(
    self_inode: u32,
    parent: u32,
    items: &[(&'a str, u32, u8)],
) -> Vec<DirEntry<'a>> {
    let mut entries = vec![
        DirEntry {
            inode: self_inode,
            name: b".",
            file_type: FT_DIRECTORY,
        },
        DirEntry {
            inode: parent,
            name: b"..",
            file_type: FT_DIRECTORY,
        },
    ];
    for (name, inode, file_type) in items {
        entries.push(DirEntry {
            inode: *inode,
            name: name.as_bytes(),
            file_type: *file_type,
        });
    }
    entries
}

/// Packs records into whole filesystem blocks; the last record of each block is stretched to
/// fill it, exactly as a real ext directory does.
fn pack_directory(
    entries: &[DirEntry],
    block_size: usize,
    has_filetype: bool,
) -> Vec<Vec<u8>> {
    let mut blocks = Vec::new();
    let mut block = vec![0u8; block_size];
    let mut at = 0usize;
    let mut last_at = 0usize;
    for entry in entries {
        let min_len = (8 + entry.name.len() + 3) & !3;
        assert!(min_len <= block_size, "a name fits one block");
        if at + min_len > block_size {
            put_u16(&mut block, last_at + 4, (block_size - last_at) as u16);
            blocks.push(block);
            block = vec![0u8; block_size];
            at = 0;
        }
        write_dirent(
            &mut block,
            at,
            entry.inode,
            min_len as u16,
            entry.name,
            entry.file_type,
            has_filetype,
        );
        last_at = at;
        at += min_len;
    }
    put_u16(&mut block, last_at + 4, (block_size - last_at) as u16);
    blocks.push(block);
    blocks
}

/// The root block of an htree directory: `.` and `..` span the rest of the block, hiding the
/// index; the real names live in the leaf blocks.
fn htree_root_block(
    block_size: usize,
    has_filetype: bool,
    self_inode: u32,
    parent: u32,
) -> Vec<u8> {
    let mut block = vec![0u8; block_size];
    write_dirent(
        &mut block,
        0,
        0,
        12,
        b".",
        FT_DIRECTORY,
        has_filetype,
    );
    block[..4].copy_from_slice(&self_inode.to_le_bytes());
    write_dirent(
        &mut block,
        12,
        parent,
        (block_size - 12) as u16,
        b"..",
        FT_DIRECTORY,
        has_filetype,
    );
    block
}

fn extent_header(entries: u16, max: u16, depth: u16) -> [u8; 12] {
    let mut bytes = [0u8; 12];
    put_u16(&mut bytes, 0, 0xF30A);
    put_u16(&mut bytes, 2, entries);
    put_u16(&mut bytes, 4, max);
    put_u16(&mut bytes, 6, depth);
    bytes
}

fn extent_leaf(logical: u32, len: u16, unwritten: bool, start: u64) -> [u8; 12] {
    let mut bytes = [0u8; 12];
    put_u32(&mut bytes, 0, logical);
    let raw_len = if unwritten { len + 32768 } else { len };
    put_u16(&mut bytes, 4, raw_len);
    put_u16(&mut bytes, 6, (start >> 32) as u16);
    put_u32(&mut bytes, 8, start as u32);
    bytes
}

fn extent_index(logical: u32, child: u64) -> [u8; 12] {
    let mut bytes = [0u8; 12];
    put_u32(&mut bytes, 0, logical);
    put_u32(&mut bytes, 4, child as u32);
    put_u16(&mut bytes, 8, (child >> 32) as u16);
    bytes
}

fn extent_inline(entries: &[[u8; 12]], depth: u16) -> [u8; 60] {
    let mut root = [0u8; 60];
    root[..12].copy_from_slice(&extent_header(entries.len() as u16, 4, depth));
    for (index, entry) in entries.iter().enumerate() {
        root[12 + index * 12..24 + index * 12].copy_from_slice(entry);
    }
    root
}

fn extent_node_block(block_size: usize, entries: &[[u8; 12]], depth: u16) -> Vec<u8> {
    let mut node = vec![0u8; block_size];
    let max = ((block_size - 12) / 12) as u16;
    node[..12].copy_from_slice(&extent_header(entries.len() as u16, max, depth));
    for (index, entry) in entries.iter().enumerate() {
        node[12 + index * 12..24 + index * 12].copy_from_slice(entry);
    }
    node
}

fn pointer_table(block_size: usize, entries: &[(usize, u32)]) -> Vec<u8> {
    let mut table = vec![0u8; block_size];
    for (index, block) in entries {
        put_u32(&mut table, index * 4, *block);
    }
    table
}

// ---------------------------------------------------------------- ext2

fn ext2_image() -> Vec<u8> {
    const BLOCK: usize = 1024;
    let mut image = Image::new(BLOCK, 128, 32, 0, 0, 16);

    let hello = b"Hello, Ext2!\n";
    let nested = b"nested file\n";
    let slow_target =
        b"a/very/long/target/path/that/does/not/fit/in/the/inode/block/because/it/is/longer/than/sixty/bytes";
    assert!(slow_target.len() > 60);

    // Regular and slow-symlink data blocks.
    let hello_block = image.alloc_block(hello);
    let nested_block = image.alloc_block(nested);
    let slow_block = image.alloc_block(slow_target);

    // `indirect.bin`: direct block 0, single-indirect blocks 12 and 13, and double-indirect
    // blocks 268 and 270 (logical block numbers), leaving holes everywhere else.
    let indirect_direct = image.alloc_block(b"DIRECT-BLOCK");
    let indirect_single0 = image.alloc_block(b"SINGLE-0");
    let indirect_single1 = image.alloc_block(b"SINGLE-1");
    let single_table =
        pointer_table(BLOCK, &[(0, indirect_single0), (1, indirect_single1)]);
    let single_block = image.alloc_block(&single_table);
    let indirect_double0 = image.alloc_block(b"DOUBLE-0");
    let indirect_double2 = image.alloc_block(b"DOUBLE-2");
    let double_low = pointer_table(BLOCK, &[(0, indirect_double0), (2, indirect_double2)]);
    let double_low_block = image.alloc_block(&double_low);
    let double_top = pointer_table(BLOCK, &[(0, double_low_block)]);
    let double_top_block = image.alloc_block(&double_top);

    // `triple.bin`: one data block at logical block 65804, reached through three pointer levels.
    let triple_data = image.alloc_block(b"TRIPLE-DATA");
    let triple_low = pointer_table(BLOCK, &[(0, triple_data)]);
    let triple_low_block = image.alloc_block(&triple_low);
    let triple_middle = pointer_table(BLOCK, &[(0, triple_low_block)]);
    let triple_middle_block = image.alloc_block(&triple_middle);
    let triple_top = pointer_table(BLOCK, &[(0, triple_middle_block)]);
    let triple_top_block = image.alloc_block(&triple_top);

    // Directories: root, and sub/ with one file.
    let sub_entries = directory_with_dots(5, 2, &[("nested.txt", 11, FT_REGULAR)]);
    let sub_blocks = pack_directory(&sub_entries, BLOCK, false);
    let sub_block = image.alloc_block(&sub_blocks[0]);
    let root_entries = directory_with_dots(
        2,
        2,
        &[
            ("hello.txt", 3, FT_REGULAR),
            ("hard.txt", 3, FT_REGULAR),
            ("empty.txt", 4, FT_REGULAR),
            ("sub", 5, FT_DIRECTORY),
            ("link", 6, FT_SYMLINK),
            ("slowlink", 7, FT_SYMLINK),
            ("indirect.bin", 8, FT_REGULAR),
            ("triple.bin", 9, FT_REGULAR),
            ("fifo", 10, FT_FIFO),
            // A directory entry looping back to the root must not make the walk recurse.
            ("loop", 2, FT_DIRECTORY),
        ],
    );
    let root_blocks = pack_directory(&root_entries, BLOCK, false);
    let root_block = image.alloc_block(&root_blocks[0]);

    let mut direct = [0u8; 60];
    put_u32(&mut direct, 0, root_block);
    image.set_inode(
        2,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o040755,
                size: BLOCK as u64,
                ctime: 1_699_999_999,
                mtime: 1_700_000_000,
                blocks: 2,
                flags: 0,
                block: direct,
            },
        ),
    );
    let mut hello_inode_block = [0u8; 60];
    put_u32(&mut hello_inode_block, 0, hello_block);
    image.set_inode(
        3,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o100644,
                size: hello.len() as u64,
                ctime: 1_600_000_000,
                mtime: 1_700_000_001,
                blocks: 2,
                flags: 0,
                block: hello_inode_block,
            },
        ),
    );
    image.set_inode(
        4,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o100600,
                size: 0,
                ctime: 1_650_000_000,
                mtime: 0,
                blocks: 0,
                flags: 0,
                block: [0u8; 60],
            },
        ),
    );
    let mut sub_inode_block = [0u8; 60];
    put_u32(&mut sub_inode_block, 0, sub_block);
    image.set_inode(
        5,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o040755,
                size: BLOCK as u64,
                ctime: 1_700_000_002,
                mtime: 1_700_000_004,
                blocks: 2,
                flags: 0,
                block: sub_inode_block,
            },
        ),
    );
    let mut link_block = [0u8; 60];
    link_block[..hello.len()].copy_from_slice(hello);
    image.set_inode(
        6,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o120777,
                size: hello.len() as u64,
                ctime: 1_700_000_005,
                mtime: 1_700_000_006,
                blocks: 0,
                flags: 0,
                block: link_block,
            },
        ),
    );
    let mut slow_inode_block = [0u8; 60];
    put_u32(&mut slow_inode_block, 0, slow_block);
    image.set_inode(
        7,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o120777,
                size: slow_target.len() as u64,
                ctime: 1_700_000_007,
                mtime: 1_700_000_008,
                blocks: 2,
                flags: 0,
                block: slow_inode_block,
            },
        ),
    );
    let mut indirect_block = [0u8; 60];
    put_u32(&mut indirect_block, 0, indirect_direct);
    put_u32(&mut indirect_block, 12 * 4, single_block);
    put_u32(&mut indirect_block, 13 * 4, double_top_block);
    image.set_inode(
        8,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o100644,
                size: 271 * BLOCK as u64,
                ctime: 1_700_000_010,
                mtime: 1_700_000_011,
                blocks: 16,
                flags: 0,
                block: indirect_block,
            },
        ),
    );
    let mut triple_inode_block = [0u8; 60];
    put_u32(&mut triple_inode_block, 14 * 4, triple_top_block);
    image.set_inode(
        9,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o100644,
                size: 65_805 * BLOCK as u64,
                ctime: 1_700_000_012,
                mtime: 1_700_000_013,
                blocks: 8,
                flags: 0,
                block: triple_inode_block,
            },
        ),
    );
    image.set_inode(
        10,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o010644,
                size: 0,
                ctime: 1_700_000_014,
                mtime: 1_700_000_015,
                blocks: 0,
                flags: 0,
                block: [0u8; 60],
            },
        ),
    );
    let mut nested_inode_block = [0u8; 60];
    put_u32(&mut nested_inode_block, 0, nested_block);
    image.set_inode(
        11,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o100600,
                size: nested.len() as u64,
                ctime: 1_700_000_016,
                mtime: 1_700_000_017,
                blocks: 2,
                flags: 0,
                block: nested_inode_block,
            },
        ),
    );

    image.finish()
}

#[test]
fn probe_encryption_reads_the_ext_superblock_feature() {
    let plain = ext2_image();
    let (_dir, path) = write("plain.ext2", &plain);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == false);

    let mut encrypted = plain.clone();
    put_u32(&mut encrypted, 1024 + 96, 0x10000);
    let (_dir, path) = write("encrypted.ext4", &encrypted);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("probe") == true);
}

#[test]
fn ext2_lists_the_tree_and_metadata() {
    let (_dir, path) = write("image.ext2", &ext2_image());
    assert_eq!(detect(&path).expect("a format"), Format::Ext);

    let archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(
        names(&*archive),
        [
            "hello.txt",
            "hard.txt",
            "empty.txt",
            "sub",
            "sub/nested.txt",
            "link",
            "slowlink",
            "indirect.bin",
            "triple.bin",
            "fifo",
        ]
    );

    let inspect = |index: usize| -> &Entry { &archive.entries()[index] };
    let hello = entry(&*archive, "hello.txt");
    assert_eq!(inspect(hello).size, 13);
    assert_eq!(inspect(hello).compressed, 13);
    assert_eq!(inspect(hello).method, Method::Store);
    assert!(!inspect(hello).is_directory);
    assert!(!inspect(hello).encrypted);
    assert_eq!(inspect(hello).attributes, 0o100644);
    assert_eq!(inspect(hello).modified, Some(1_700_000_001_000));

    // A second name for the same inode is listed as its own member.
    assert_eq!(inspect(entry(&*archive, "hard.txt")).size, 13);

    // A zero modification time falls back to the change time.
    let empty = entry(&*archive, "empty.txt");
    assert_eq!(inspect(empty).size, 0);
    assert_eq!(inspect(empty).attributes, 0o100600);
    assert_eq!(inspect(empty).modified, Some(1_650_000_000_000));

    let sub = entry(&*archive, "sub");
    assert!(inspect(sub).is_directory);
    assert_eq!(inspect(sub).size, 0);
    assert_eq!(inspect(sub).attributes, 0o040755);
    assert_eq!(inspect(entry(&*archive, "sub/nested.txt")).attributes, 0o100600);

    assert_eq!(inspect(entry(&*archive, "link")).attributes, 0o120777);
    assert_eq!(inspect(entry(&*archive, "link")).size, 13);
    assert_eq!(inspect(entry(&*archive, "slowlink")).size, 98);
    assert_eq!(inspect(entry(&*archive, "fifo")).size, 0);
    assert_eq!(inspect(entry(&*archive, "fifo")).attributes, 0o010644);
}

#[test]
fn ext2_extracts_files_directories_symlinks_and_specials() {
    let (_dir, path) = write("image.ext2", &ext2_image());
    let mut archive = open(&path, OpenOptions::default()).expect("an image");

    assert_eq!(read_named(&mut *archive, "hello.txt"), b"Hello, Ext2!\n");
    assert_eq!(read_named(&mut *archive, "hard.txt"), b"Hello, Ext2!\n");
    assert_eq!(read_named(&mut *archive, "sub/nested.txt"), b"nested file\n");
    assert!(read_named(&mut *archive, "empty.txt").is_empty());
    assert!(read_named(&mut *archive, "sub").is_empty());
    assert!(read_named(&mut *archive, "fifo").is_empty());

    // A fast symlink keeps its target in the inode; a slow one reads it from a data block.
    assert_eq!(read_named(&mut *archive, "link"), b"Hello, Ext2!\n");
    let slow_target =
        b"a/very/long/target/path/that/does/not/fit/in/the/inode/block/because/it/is/longer/than/sixty/bytes";
    assert_eq!(read_named(&mut *archive, "slowlink"), slow_target);

    // The hard-linked directory entry pointing back at the root was skipped, not recursed into.
    assert!(!names(&*archive).iter().any(|name| name == "loop"));
}

#[test]
fn ext2_reads_direct_single_double_and_triple_indirect_blocks() {
    let (_dir, path) = write("image.ext2", &ext2_image());
    let mut archive = open(&path, OpenOptions::default()).expect("an image");

    // Whole-file extraction walks every direct and indirect pointer and fills holes with zeroes.
    let mut expected = vec![0u8; 271 * 1024];
    expected[0..12].copy_from_slice(b"DIRECT-BLOCK");
    expected[12 * 1024..12 * 1024 + 8].copy_from_slice(b"SINGLE-0");
    expected[13 * 1024..13 * 1024 + 8].copy_from_slice(b"SINGLE-1");
    expected[268 * 1024..268 * 1024 + 8].copy_from_slice(b"DOUBLE-0");
    expected[270 * 1024..270 * 1024 + 8].copy_from_slice(b"DOUBLE-2");
    assert_eq!(read_named(&mut *archive, "indirect.bin"), expected);

    // Random reads touch only the blocks the slice covers.
    assert_eq!(
        range_named(&mut *archive, "indirect.bin", 0, 12),
        b"DIRECT-BLOCK"
    );
    assert_eq!(
        range_named(&mut *archive, "indirect.bin", 12 * 1024, 8),
        b"SINGLE-0"
    );
    assert_eq!(
        range_named(&mut *archive, "indirect.bin", 13 * 1024 + 3, 5),
        b"GLE-1"
    );
    assert_eq!(
        range_named(&mut *archive, "indirect.bin", 14 * 1024, 16),
        vec![0u8; 16]
    );
    assert_eq!(
        range_named(&mut *archive, "indirect.bin", 268 * 1024 - 4, 12),
        [vec![0u8; 4], b"DOUBLE-0".to_vec()].concat()
    );
    assert_eq!(
        range_named(&mut *archive, "indirect.bin", 270 * 1024, 8),
        b"DOUBLE-2"
    );
    assert!(range_named(&mut *archive, "indirect.bin", 271 * 1024, 16).is_empty());

    // The triple-indirect file is huge and sparse; reading its far block is cheap.
    let triple_at = 65_804 * 1024;
    assert_eq!(
        range_named(&mut *archive, "triple.bin", triple_at as u64, 11),
        b"TRIPLE-DATA"
    );
    assert_eq!(
        range_named(&mut *archive, "triple.bin", triple_at as u64 - 4, 15),
        [vec![0u8; 4], b"TRIPLE-DATA".to_vec()].concat()
    );
    assert_eq!(
        range_named(&mut *archive, "triple.bin", triple_at as u64 - 1024, 16),
        vec![0u8; 16]
    );
    assert!(range_named(&mut *archive, "triple.bin", 65_805 * 1024, 4).is_empty());
}

// ---------------------------------------------------------------- ext4

fn ext4_image() -> Vec<u8> {
    const BLOCK: usize = 4096;
    let incompat = INCOMPAT_FILETYPE
        | INCOMPAT_EXTENTS
        | INCOMPAT_64BIT
        | INCOMPAT_INLINE_DATA;
    let ro_compat = 0x0002 | 0x0040; // LARGE_FILE | EXTRA_ISIZE
    let mut image = Image::new(BLOCK, 256, 64, incompat, ro_compat, 32);

    let hello = b"Hello, Ext4!\n";
    let nested = b"nested file\n";
    let leaf = b"indexed leaf\n";
    let slow_target =
        b"a/very/long/target/path/that/does/not/fit/in/the/inode/block/because/it/is/longer/than/sixty/bytes";
    assert!(slow_target.len() > 60);

    let hello_block = image.alloc_block(hello);
    let sparse0 = image.alloc_block(b"SPARSE-0");
    let sparse3 = image.alloc_block(b"SPARSE-3");
    let live = image.alloc_block(b"LIVE-DATA");
    let unwritten_start = image.alloc_block(&vec![0xFFu8; BLOCK]);
    let unwritten_second = image.alloc_block(&vec![0xFFu8; BLOCK]);
    assert_eq!(unwritten_second, unwritten_start + 1);
    let tree_a = image.alloc_block(b"TREE-A");
    let tree_c = image.alloc_block(b"TREE-C");
    let tree_node = extent_node_block(
        BLOCK,
        &[
            extent_leaf(0, 1, false, u64::from(tree_a)),
            extent_leaf(2, 1, false, u64::from(tree_c)),
        ],
        0,
    );
    let tree_node_block = image.alloc_block(&tree_node);
    let slow_block = image.alloc_block(slow_target);

    let nested_block = image.alloc_block(nested);
    let sub_entries = directory_with_dots(10, 2, &[("nested.txt", 11, FT_REGULAR)]);
    let sub_blocks = pack_directory(&sub_entries, BLOCK, true);
    let sub_block = image.alloc_block(&sub_blocks[0]);

    let indexed_root = htree_root_block(BLOCK, true, 12, 2);
    let indexed_root_block = image.alloc_block(&indexed_root);
    let leaf_entries = [DirEntry {
        inode: 13,
        name: b"leaf.txt",
        file_type: FT_REGULAR,
    }];
    let leaf_blocks = pack_directory(&leaf_entries, BLOCK, true);
    let indexed_leaf_block = image.alloc_block(&leaf_blocks[0]);
    let leaf_data = image.alloc_block(leaf);

    let root_entries = directory_with_dots(
        2,
        2,
        &[
            ("hello.txt", 3, FT_REGULAR),
            ("empty", 4, FT_REGULAR),
            ("sparse.bin", 5, FT_REGULAR),
            ("unwritten.bin", 6, FT_REGULAR),
            ("tree.bin", 7, FT_REGULAR),
            ("fastlink", 8, FT_SYMLINK),
            ("slowlink", 9, FT_SYMLINK),
            ("sub", 10, FT_DIRECTORY),
            ("indexed", 12, FT_DIRECTORY),
            ("inline.bin", 14, FT_REGULAR),
            ("pipe", 15, FT_FIFO),
        ],
    );
    let root_blocks = pack_directory(&root_entries, BLOCK, true);
    let root_block = image.alloc_block(&root_blocks[0]);

    let extent = |start: u32| extent_inline(&[extent_leaf(0, 1, false, u64::from(start))], 0);
    let mtime = |number: u32| 1_700_000_000 + number;

    image.set_inode(
        2,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o040755,
                size: BLOCK as u64,
                ctime: 1_699_999_999,
                mtime: mtime(2),
                blocks: 8,
                flags: INODE_FLAG_EXTENTS,
                block: extent(root_block),
            },
        ),
    );
    image.set_inode(
        3,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o100644,
                size: hello.len() as u64,
                ctime: mtime(3),
                mtime: mtime(3),
                blocks: 8,
                flags: INODE_FLAG_EXTENTS,
                block: extent(hello_block),
            },
        ),
    );
    image.set_inode(
        4,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o100600,
                size: 0,
                ctime: mtime(4),
                mtime: mtime(4),
                blocks: 0,
                flags: 0,
                block: [0u8; 60],
            },
        ),
    );
    image.set_inode(
        5,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o100644,
                size: 5 * BLOCK as u64,
                ctime: mtime(5),
                mtime: mtime(5),
                blocks: 16,
                flags: INODE_FLAG_EXTENTS,
                block: extent_inline(
                    &[
                        extent_leaf(0, 1, false, u64::from(sparse0)),
                        extent_leaf(3, 1, false, u64::from(sparse3)),
                    ],
                    0,
                ),
            },
        ),
    );
    image.set_inode(
        6,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o100640,
                size: 3 * BLOCK as u64,
                ctime: mtime(6),
                mtime: mtime(6),
                blocks: 24,
                flags: INODE_FLAG_EXTENTS,
                block: extent_inline(
                    &[
                        extent_leaf(0, 1, false, u64::from(live)),
                        extent_leaf(1, 2, true, u64::from(unwritten_start)),
                    ],
                    0,
                ),
            },
        ),
    );
    image.set_inode(
        7,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o100600,
                size: 3 * BLOCK as u64,
                ctime: mtime(7),
                mtime: mtime(7),
                blocks: 24,
                flags: INODE_FLAG_EXTENTS,
                block: extent_inline(&[extent_index(0, u64::from(tree_node_block))], 1),
            },
        ),
    );
    let mut fast_target = [0u8; 60];
    fast_target[..hello.len()].copy_from_slice(hello);
    image.set_inode(
        8,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o120777,
                size: hello.len() as u64,
                ctime: mtime(8),
                mtime: mtime(8),
                blocks: 0,
                flags: 0,
                block: fast_target,
            },
        ),
    );
    image.set_inode(
        9,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o120777,
                size: slow_target.len() as u64,
                ctime: mtime(9),
                mtime: mtime(9),
                blocks: 8,
                flags: INODE_FLAG_EXTENTS,
                block: extent(slow_block),
            },
        ),
    );
    image.set_inode(
        10,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o040755,
                size: BLOCK as u64,
                ctime: mtime(10),
                mtime: mtime(10),
                blocks: 8,
                flags: INODE_FLAG_EXTENTS,
                block: extent(sub_block),
            },
        ),
    );
    image.set_inode(
        11,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o100600,
                size: nested.len() as u64,
                ctime: mtime(11),
                mtime: mtime(11),
                blocks: 8,
                flags: INODE_FLAG_EXTENTS,
                block: extent(nested_block),
            },
        ),
    );
    image.set_inode(
        12,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o040755,
                size: 2 * BLOCK as u64,
                ctime: mtime(12),
                mtime: mtime(12),
                blocks: 16,
                flags: INODE_FLAG_EXTENTS,
                block: extent_inline(
                    &[
                        extent_leaf(0, 1, false, u64::from(indexed_root_block)),
                        extent_leaf(1, 1, false, u64::from(indexed_leaf_block)),
                    ],
                    0,
                ),
            },
        ),
    );
    image.set_inode(
        13,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o100644,
                size: leaf.len() as u64,
                ctime: mtime(13),
                mtime: mtime(13),
                blocks: 8,
                flags: INODE_FLAG_EXTENTS,
                block: extent(leaf_data),
            },
        ),
    );
    image.set_inode(
        14,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o100644,
                size: 10,
                ctime: mtime(14),
                mtime: mtime(14),
                blocks: 0,
                flags: INODE_FLAG_INLINE_DATA,
                block: [0u8; 60],
            },
        ),
    );
    image.set_inode(
        15,
        inode_bytes(
            256,
            &InodeSpec {
                mode: 0o010644,
                size: 0,
                ctime: mtime(15),
                mtime: mtime(15),
                blocks: 0,
                flags: 0,
                block: [0u8; 60],
            },
        ),
    );

    image.finish()
}

#[test]
fn ext4_lists_the_tree_with_64bit_descriptors_and_256_byte_inodes() {
    let (_dir, path) = write("image.ext4", &ext4_image());
    assert_eq!(detect(&path).expect("a format"), Format::Ext);

    let archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(
        names(&*archive),
        [
            "hello.txt",
            "empty",
            "sparse.bin",
            "unwritten.bin",
            "tree.bin",
            "fastlink",
            "slowlink",
            "sub",
            "sub/nested.txt",
            "indexed",
            "indexed/leaf.txt",
            "inline.bin",
            "pipe",
        ]
    );

    let hello = entry(&*archive, "hello.txt");
    assert_eq!(archive.entries()[hello].size, 13);
    assert_eq!(archive.entries()[hello].attributes, 0o100644);
    assert_eq!(archive.entries()[hello].modified, Some(1_700_000_003_000));
    assert_eq!(archive.entries()[hello].method, Method::Store);

    let indexed = entry(&*archive, "indexed");
    assert!(archive.entries()[indexed].is_directory);
    assert_eq!(archive.entries()[indexed].attributes, 0o040755);
    assert_eq!(archive.entries()[indexed].size, 0);

    let sparse = entry(&*archive, "sparse.bin");
    assert_eq!(archive.entries()[sparse].size, 5 * 4096);
    assert_eq!(archive.entries()[sparse].compressed, 5 * 4096);

    assert_eq!(entry(&*archive, "inline.bin"), 11);
    assert_eq!(archive.entries()[entry(&*archive, "pipe")].attributes, 0o010644);
}

#[test]
fn ext4_extracts_extents_sparse_unwritten_and_nested_trees() {
    let (_dir, path) = write("image.ext4", &ext4_image());
    let mut archive = open(&path, OpenOptions::default()).expect("an image");

    assert_eq!(read_named(&mut *archive, "hello.txt"), b"Hello, Ext4!\n");
    assert!(read_named(&mut *archive, "empty").is_empty());
    assert_eq!(read_named(&mut *archive, "sub/nested.txt"), b"nested file\n");
    assert_eq!(read_named(&mut *archive, "indexed/leaf.txt"), b"indexed leaf\n");
    assert!(read_named(&mut *archive, "pipe").is_empty());

    // Fast and block-backed symlinks.
    assert_eq!(read_named(&mut *archive, "fastlink"), b"Hello, Ext4!\n");
    let slow_target =
        b"a/very/long/target/path/that/does/not/fit/in/the/inode/block/because/it/is/longer/than/sixty/bytes";
    assert_eq!(read_named(&mut *archive, "slowlink"), slow_target);

    // Sparse file: extents cover blocks 0 and 3; 1, 2 and 4 are holes.
    let sparse = entry(&*archive, "sparse.bin");
    let mut expected = vec![0u8; 5 * 4096];
    expected[0..8].copy_from_slice(b"SPARSE-0");
    expected[3 * 4096..3 * 4096 + 8].copy_from_slice(b"SPARSE-3");
    assert_eq!(read_all(&mut *archive, sparse), expected);
    assert_eq!(read_range(&mut *archive, sparse, 0, 8), b"SPARSE-0");
    assert_eq!(read_range(&mut *archive, sparse, 4096, 16), vec![0u8; 16]);
    assert_eq!(
        read_range(&mut *archive, sparse, 3 * 4096 - 4, 12),
        [vec![0u8; 4], b"SPARSE-3".to_vec()].concat()
    );
    assert_eq!(read_range(&mut *archive, sparse, 4 * 4096, 8), vec![0u8; 8]);
    assert!(read_range(&mut *archive, sparse, 5 * 4096, 8).is_empty());

    // Unwritten extents read back as zeroes even though their blocks hold 0xFF bytes.
    let unwritten = entry(&*archive, "unwritten.bin");
    let mut expected = vec![0u8; 3 * 4096];
    expected[..9].copy_from_slice(b"LIVE-DATA");
    assert_eq!(read_all(&mut *archive, unwritten), expected);
    assert_eq!(read_range(&mut *archive, unwritten, 4096, 32), vec![0u8; 32]);
    assert_eq!(
        read_range(&mut *archive, unwritten, 3 * 4096 - 4, 12),
        vec![0u8; 4]
    );

    // A depth-1 extent tree points at a leaf block holding the file's extents.
    let tree = entry(&*archive, "tree.bin");
    let mut expected = vec![0u8; 3 * 4096];
    expected[0..6].copy_from_slice(b"TREE-A");
    expected[2 * 4096..2 * 4096 + 6].copy_from_slice(b"TREE-C");
    assert_eq!(read_all(&mut *archive, tree), expected);
    assert_eq!(read_range(&mut *archive, tree, 4096, 16), vec![0u8; 16]);
    assert_eq!(
        read_range(&mut *archive, tree, 2 * 4096 - 4, 10),
        [vec![0u8; 4], b"TREE-C".to_vec()].concat()
    );
}

#[test]
fn ext4_refuses_inline_file_data() {
    let (_dir, path) = write("inline.ext4", &ext4_image());
    let mut archive = open(&path, OpenOptions::default()).expect("an image");
    let inline = entry(&*archive, "inline.bin");
    let error = archive
        .extract(inline, &mut Vec::new())
        .expect_err("inline data is not supported");
    assert!(matches!(error, Error::Unsupported(_)), "{error}");
    assert!(error.to_string().contains("inline"), "{error}");
}

// ---------------------------------------------------------------- detection and damage

#[test]
fn ext_detection_checks_the_superblock() {
    let image = ext2_image();
    assert!(!looks_like(&[]));
    assert!(!looks_like(&image[..2047]));
    assert!(looks_like(&image[..2048]));
    assert!(looks_like(&image));

    let mut broken = image.clone();
    broken[1024 + 56] ^= 0xFF;
    assert!(!looks_like(&broken));

    let mut bad_log = image.clone();
    put_u32(&mut bad_log, 1024 + 24, 7);
    assert!(!looks_like(&bad_log));

    // A short file named with an ext extension still fails to open, as damaged.
    let (_dir, path) = write("short.ext2", &[0u8; 100]);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Damaged(_)), "{error}");
}

#[test]
fn ext_refuses_a_truncated_image() {
    let mut truncated = ext2_image();
    truncated.truncate(truncated.len() - 1024);
    let (_dir, path) = write("truncated.ext2", &truncated);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Damaged(_)), "{error}");
}

#[test]
fn ext_refuses_an_invalid_directory_entry() {
    let mut damaged = ext2_image();
    let at = (0..damaged.len() - 9)
        .find(|&at| {
            &damaged[at..at + 9] == b"hello.txt"
                && damaged[at - 8..at - 4] == 3u32.to_le_bytes()
        })
        .expect("the hello.txt directory entry");
    // Wipe the record length of one live entry.
    put_u16(&mut damaged, at - 4, 0);
    let (_dir, path) = write("bad-dir.ext2", &damaged);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Damaged(_)), "{error}");
}

#[test]
fn ext_refuses_an_unsupported_incompatible_feature() {
    let mut compressed = ext2_image();
    put_u32(&mut compressed, 1024 + 96, 0x0001);
    let (_dir, path) = write("compressed.ext2", &compressed);
    let error = match open(&path, OpenOptions::default()) {
        Ok(_) => panic!("a refusal"),
        Err(error) => error,
    };
    assert!(matches!(error, Error::Unsupported(_)), "{error}");
    assert!(error.to_string().contains("compressed"), "{error}");
}

#[test]
fn ext_decodes_a_name_with_the_chosen_codepage() {
    // Rebuild the ext2 root with one additional non-UTF-8 name pointing at the hello inode.
    let mut image = Image::new(1024, 128, 32, 0, 0, 16);
    let hello = b"Hello!\n";
    let hello_block = image.alloc_block(hello);
    let raw_name: &[u8] = b"caf\xe9.txt";
    let mut entries = directory_with_dots(2, 2, &[("hello.txt", 3, FT_REGULAR)]);
    entries.push(DirEntry {
        inode: 3,
        name: raw_name,
        file_type: FT_REGULAR,
    });
    let root_blocks = pack_directory(&entries, 1024, false);
    let root_block = image.alloc_block(&root_blocks[0]);
    let mut root_inode_block = [0u8; 60];
    put_u32(&mut root_inode_block, 0, root_block);
    image.set_inode(
        2,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o040755,
                size: 1024,
                ctime: 1,
                mtime: 1,
                blocks: 2,
                flags: 0,
                block: root_inode_block,
            },
        ),
    );
    let mut hello_inode_block = [0u8; 60];
    put_u32(&mut hello_inode_block, 0, hello_block);
    image.set_inode(
        3,
        inode_bytes(
            128,
            &InodeSpec {
                mode: 0o100644,
                size: hello.len() as u64,
                ctime: 1,
                mtime: 1,
                blocks: 2,
                flags: 0,
                block: hello_inode_block,
            },
        ),
    );
    let bytes = image.finish();
    let (_dir, path) = write("latin.ext2", &bytes);

    let archive = open(&path, OpenOptions::default()).expect("an image");
    assert_eq!(
        names(&*archive).iter().map(String::as_str).collect::<Vec<_>>(),
        ["hello.txt", "caf\u{fffd}.txt"]
    );

    let options = OpenOptions {
        codepage: Some(encoding_rs::WINDOWS_1252),
        ..Default::default()
    };
    let archive = open(&path, options).expect("an image");
    assert_eq!(
        names(&*archive).iter().map(String::as_str).collect::<Vec<_>>(),
        ["hello.txt", "café.txt"]
    );
}
