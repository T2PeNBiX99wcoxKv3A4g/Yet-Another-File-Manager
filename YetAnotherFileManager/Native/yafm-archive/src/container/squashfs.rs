//! SquashFS 4.0: a superblock, metadata blocks that hold the inode tree, and file data in blocks.
//!
//! SquashFS is a read-only filesystem that packs a whole tree into one compressed block device. Its
//! own structure is small: a 96-byte superblock names the four tables, every table is a run of 8 KiB
//! metadata blocks, and an inode reference is a metadata block plus an offset inside it. Metadata
//! blocks and file blocks are compressed one at a time, so a member is a handful of seeks rather than
//! a stream, and the tail of a small file can be shared with other files through the fragment table.
//!
//! Only version 4.0 is read; the 1–3 line stored big-endian tables with a different inode layout and
//! answers [`Error::Unsupported`]. Of the compressor ids the format reserves, four are wired to this
//! crate's codecs: 1 zlib (`gzip`), 2 LZMA, 4 XZ and 6 Zstandard. LZO (3) and LZ4 (5) are named in
//! the refusal instead of being read as something else. The `gzip` id is a zlib stream — a two-byte
//! header and an Adler-32 — so it is not the raw deflate that [`crate::codec::deflate`] decodes, and
//! it is not a gzip-framed file either.
//!
//! Sparse blocks are a block-table entry of zero and read back as zeroes. A symbolic link has no
//! data blocks: its target is the bytes stored in the inode, and [`Archive::extract`] hands those
//! back, which is what a window that shows an entry's content wants. The `attributes` word carries
//! the mode with the inode's file type put back in, because SquashFS keeps the type in the inode
//! header and the permissions in the mode field.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use lzma_rust2::LzmaReader;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// A metadata block is this long before compression; the table layout depends on the number.
const METADATA: usize = 8192;
/// The superblock sits at the start of the image and is 96 bytes long.
const SUPERBLOCK: usize = 96;
/// The high bit of a metadata block's two-byte header means the block was stored, not compressed.
const STORED_METADATA: u16 = 0x8000;
/// The high bit of a file block's size word means the block was stored, not compressed.
const STORED_BLOCK: u32 = 1 << 24;
const BLOCK_MASK: u32 = STORED_BLOCK - 1;
/// A fragment number of all ones means the file's tail is a block of its own.
const NO_FRAGMENT: u32 = 0xFFFF_FFFF;
/// How deep the tree may nest before the image is assumed to loop on itself.
const DEPTH_LIMIT: usize = 64;
/// How many file blocks one member may claim; a 4 GiB file at 4 KiB blocks is a million.
const BLOCK_LIMIT: usize = 1 << 24;
/// The longest directory listing the walk will read whole.
const DIRECTORY_LIMIT: u64 = 16 << 20;
/// The fragment entries one metadata block holds.
const FRAGMENTS_PER_BLOCK: u32 = (METADATA / 16) as u32;
/// One fragment entry is 16 bytes on disk.
const FRAGMENT_ENTRY: u64 = 16;

/// The compressor a filesystem was built with.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Codec {
    /// Compression id 1, a zlib stream.
    Zlib,
    /// Compression id 2, an LZMA-alone stream.
    Lzma,
    /// Compression id 4, an XZ stream.
    Xz,
    /// Compression id 6, a Zstandard frame.
    Zstd,
}

impl Codec {
    fn from_id(id: u16) -> Result<Codec> {
        Ok(match id {
            1 => Codec::Zlib,
            2 => Codec::Lzma,
            4 => Codec::Xz,
            6 => Codec::Zstd,
            3 => {
                return Err(Error::Unsupported(
                    "this SquashFS was built with LZO, which is not wired into this crate".to_string(),
                ))
            }
            5 => {
                return Err(Error::Unsupported(
                    "this SquashFS was built with LZ4, which is not wired into this crate".to_string(),
                ))
            }
            other => {
                return Err(Error::Unsupported(format!(
                    "SquashFS compression id {other}"
                )))
            }
        })
    }

    fn method(self) -> Method {
        match self {
            Codec::Zlib => Method::Deflate,
            Codec::Lzma => Method::Lzma,
            Codec::Xz => Method::Xz,
            Codec::Zstd => Method::Zstd,
        }
    }
}

/// The facts an opened image needs from the superblock.
struct Superblock {
    block_size: u32,
    fragments: u32,
    codec: Codec,
    root_inode: u64,
    bytes_used: u64,
    inode_table: u64,
    directory_table: u64,
    fragment_table: u64,
}

impl Superblock {
    fn parse(bytes: &[u8]) -> Result<Superblock> {
        let word = |at: usize| u32::from_le_bytes(bytes[at..at + 4].try_into().expect("four bytes"));
        let half = |at: usize| u16::from_le_bytes(bytes[at..at + 2].try_into().expect("two bytes"));
        let long = |at: usize| u64::from_le_bytes(bytes[at..at + 8].try_into().expect("eight bytes"));

        let major = half(28);
        let minor = half(30);
        if major != 4 || minor != 0 {
            return Err(Error::Unsupported(format!(
                "SquashFS {major}.{minor}; this reader knows 4.0"
            )));
        }

        let block_size = word(12);
        if !block_size.is_power_of_two() || !(4096..=1 << 20).contains(&block_size) {
            return Err(Error::Damaged(format!(
                "the block size {block_size} is not a power of two between 4 KiB and 1 MiB"
            )));
        }

        Ok(Superblock {
            block_size,
            fragments: word(16),
            codec: Codec::from_id(half(20))?,
            root_inode: long(32),
            bytes_used: long(40),
            // The ID table sits at 48 and the xattr table at 56; the three tables this reader walks
            // start at 64.
            inode_table: long(64),
            directory_table: long(72),
            fragment_table: long(80),
        })
    }
}

/// Opens an image: read the superblock, walk the inode tree, keep the file for extracting.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();

    if length < SUPERBLOCK as u64 {
        return Err(Error::Damaged(
            "the image ends before its superblock".to_string(),
        ));
    }
    let mut head = [0u8; SUPERBLOCK];
    read_exact_at(&mut file, 0, &mut head)?;

    // `sqsh` is the big-endian magic the 1–3 releases wrote; reading it as 4.0 would hand back
    // inode numbers as sizes, so it is refused by name.
    if &head[..4] == b"sqsh" {
        return Err(Error::Unsupported(
            "a big-endian SquashFS (version 1 to 3), which this reader does not know".to_string(),
        ));
    }
    if &head[..4] != b"hsqs" {
        return Err(Error::Damaged(
            "the image does not start with the SquashFS magic".to_string(),
        ));
    }

    let superblock = Superblock::parse(&head)?;
    if superblock.bytes_used > length {
        return Err(Error::Damaged(
            "the image ends before the length its superblock claims".to_string(),
        ));
    }
    if superblock.inode_table >= superblock.bytes_used
        || superblock.directory_table > superblock.bytes_used
    {
        return Err(Error::Damaged(
            "the inode or directory table starts past the image".to_string(),
        ));
    }
    if superblock.fragments > 0 && superblock.fragment_table >= superblock.bytes_used {
        return Err(Error::Damaged(
            "the fragment table starts past the image".to_string(),
        ));
    }

    let indexes = fragment_indexes(&mut file, &superblock)?;
    let end = superblock.bytes_used;

    let mut walker = Walker {
        file,
        codepage: options.codepage,
        inodes: Meta::new(end, superblock.codec),
        directories: Meta::new(end, superblock.codec),
        fragments: Meta::new(end, superblock.codec),
        entries: Vec::new(),
        bodies: Vec::new(),
    };
    walker.walk(&superblock, &indexes)?;

    Ok(Box::new(Squashfs {
        file: walker.file,
        superblock,
        indexes,
        entries: walker.entries,
        bodies: walker.bodies,
        fragments: walker.fragments,
        fragment_cache: FragmentCache::new(),
        scratch: Scratch::new(),
    }))
}

/// The fragment table's index: one absolute file offset per metadata block of fragment entries.
fn fragment_indexes(file: &mut File, superblock: &Superblock) -> Result<Vec<u64>> {
    if superblock.fragments == 0 {
        return Ok(Vec::new());
    }
    let blocks = superblock.fragments.div_ceil(FRAGMENTS_PER_BLOCK) as usize;
    let mut bytes = vec![0u8; blocks * 8];
    read_exact_at(file, superblock.fragment_table, &mut bytes)?;

    let (entries, _) = bytes.as_chunks::<8>();
    Ok(entries
        .iter()
        .map(|entry| u64::from_le_bytes(*entry))
        .collect())
}

/// Packs a metadata block and an offset inside it into one address.
fn packed(block: u64, offset: u16) -> u64 {
    (block << 16) | u64::from(offset)
}

/// One inode, as far as listing and extracting need it.
struct Inode {
    /// The basic and extended kinds share a reader: 1/8 directory, 2/9 file, 3/10 symlink.
    kind: u16,
    mode: u16,
    mtime: u32,
    body: Body,
}

enum Body {
    File(FileData),
    Directory(Directory),
    /// A symbolic link's target, which is the whole of its data.
    Symlink(Vec<u8>),
    /// A device node, pipe or socket: it has a mode and nothing else.
    Special,
}

struct FileData {
    start: u64,
    size: u64,
    fragment: u32,
    /// The offset inside the fragment block of the file's tail.
    offset: u32,
    /// One size word per block, in order; zero is a sparse block.
    blocks: Vec<u32>,
    /// The stored-byte offset of each block from `start`, for direct range seeking.
    offsets: Vec<u64>,
}

impl FileData {
    fn new(start: u64, size: u64, fragment: u32, offset: u32, blocks: Vec<u32>) -> FileData {
        let mut offsets = Vec::with_capacity(blocks.len());
        let mut at = 0u64;
        for block in &blocks {
            offsets.push(at);
            at += u64::from(block & BLOCK_MASK);
        }
        FileData {
            start,
            size,
            fragment,
            offset,
            blocks,
            offsets,
        }
    }
}

#[derive(Clone, Copy)]
struct Directory {
    /// A block offset relative to the start of the directory table.
    start: u32,
    size: u32,
    offset: u16,
}

/// A directory entry before its inode was read: where the inode sits, not what is in it.
struct Pending {
    name: Vec<u8>,
    reference: u64,
}

/// The walk that turns the inode tree into a flat index.
struct Walker {
    file: File,
    /// A code page the visitor chose for the names; UTF-8 when nothing is set.
    codepage: Option<&'static encoding_rs::Encoding>,
    /// A cursor each for the inode table, the directory table and the fragment table, so a walk
    /// inside one directory does not lose the position of another.
    inodes: Meta,
    directories: Meta,
    fragments: Meta,
    entries: Vec<Entry>,
    bodies: Vec<Body>,
}

impl Walker {
    fn walk(&mut self, superblock: &Superblock, indexes: &[u64]) -> Result<()> {
        let root = parse_inode(&mut self.file, &mut self.inodes, superblock, superblock.root_inode)?;
        match root.body {
            Body::Directory(directory) => self.list(superblock, indexes, "", directory, 0),
            _ => Err(Error::Damaged(
                "the root inode is not a directory".to_string(),
            )),
        }
    }

    fn list(
        &mut self,
        superblock: &Superblock,
        indexes: &[u64],
        prefix: &str,
        directory: Directory,
        depth: usize,
    ) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(Error::Damaged(
                "the directory tree nests too deeply".to_string(),
            ));
        }
        if u64::from(directory.size) > DIRECTORY_LIMIT {
            return Err(Error::Damaged(
                "a directory listing is far too long".to_string(),
            ));
        }
        // The recorded length counts the two entries the kernel invents — `.` and `..` — which are
        // three bytes it never stores, so a listing is exactly three bytes shorter.
        if directory.size < 3 {
            return Ok(());
        }
        let listing_start = packed(
            superblock.directory_table + u64::from(directory.start),
            directory.offset,
        );
        let listing_length = directory.size - 3;

        self.directories.seek(listing_start)?;
        let mut listing = vec![0u8; listing_length as usize];
        self.directories.read(&mut self.file, &mut listing)?;

        for pending in parse_listing(&listing)? {
            let name = self.name(&pending.name);
            if name.is_empty() || name == "." || name == ".." {
                continue;
            }
            let path = if prefix.is_empty() {
                name
            } else {
                format!("{prefix}/{name}")
            };

            let inode = parse_inode(
                &mut self.file,
                &mut self.inodes,
                superblock,
                pending.reference,
            )?;
            let child = match &inode.body {
                Body::Directory(child) => Some(*child),
                _ => None,
            };
            self.add(superblock, indexes, path.clone(), inode)?;

            if let Some(child) = child {
                self.list(superblock, indexes, &path, child, depth + 1)?;
            }
        }
        Ok(())
    }

    /// Turns a directory entry's name bytes into the name the window shows. SquashFS says names are
    /// UTF-8; a code page the visitor picked wins, and a name that is not valid in either is shown
    /// with replacement characters rather than dropped.
    fn name(&self, bytes: &[u8]) -> String {
        match self.codepage {
            Some(encoding) => encoding.decode(bytes).0.into_owned(),
            None => String::from_utf8_lossy(bytes).into_owned(),
        }
    }

    /// Turns one inode into the index's view of a member.
    fn add(
        &mut self,
        superblock: &Superblock,
        indexes: &[u64],
        name: String,
        inode: Inode,
    ) -> Result<()> {
        let index = self.entries.len();
        let modified = Some(i64::from(inode.mtime) * 1000);
        let attributes = mode_bits(inode.kind, inode.mode);

        let (size, compressed, method, is_directory) = match &inode.body {
            Body::File(data) => (
                data.size,
                self.compressed(superblock, indexes, data)?,
                superblock.codec.method(),
                false,
            ),
            Body::Directory(_) => (0, 0, Method::Store, true),
            Body::Symlink(target) => {
                (target.len() as u64, target.len() as u64, Method::Store, false)
            }
            Body::Special => (0, 0, Method::Store, false),
        };

        self.entries.push(Entry {
            index,
            name,
            is_directory,
            size,
            compressed,
            crc32: 0,
            method,
            encrypted: false,
            modified,
            attributes,
        });
        self.bodies.push(inode.body);
        Ok(())
    }

    /// How many bytes this member occupies: its own blocks plus the fragment block its tail lives
    /// in, which is the only part of the fragment that belongs to this member.
    fn compressed(
        &mut self,
        superblock: &Superblock,
        indexes: &[u64],
        data: &FileData,
    ) -> Result<u64> {
        let mut total: u64 = data
            .blocks
            .iter()
            .map(|block| u64::from(block & BLOCK_MASK))
            .sum();

        let covered = u64::from(superblock.block_size) * data.blocks.len() as u64;
        if data.fragment != NO_FRAGMENT && data.size > covered {
            let (_, size) = fragment_entry(
                &mut self.file,
                superblock,
                indexes,
                &mut self.fragments,
                data.fragment,
            )?;
            total += u64::from(size & BLOCK_MASK);
        }
        Ok(total)
    }
}

/// Parses one inode, seeking the cursor to its reference first.
fn parse_inode(
    file: &mut File,
    meta: &mut Meta,
    superblock: &Superblock,
    reference: u64,
) -> Result<Inode> {
    meta.seek(packed(
        superblock.inode_table + (reference >> 16),
        reference as u16,
    ))?;

    let kind = meta.u16(file)?;
    let mode = meta.u16(file)?;
    let _uid = meta.u16(file)?;
    let _guid = meta.u16(file)?;
    let mtime = meta.u32(file)?;
    let _number = meta.u32(file)?;

    let body = match kind {
        // Basic directory.
        1 => {
            let start = meta.u32(file)?;
            let _links = meta.u32(file)?;
            let size = meta.u16(file)?;
            let offset = meta.u16(file)?;
            let _parent = meta.u32(file)?;
            Body::Directory(Directory {
                start,
                size: u32::from(size),
                offset,
            })
        }
        // Extended directory: the same start, a longer listing, and an index that listing does not
        // need because the whole listing is read from its beginning.
        8 => {
            let _links = meta.u32(file)?;
            let size = meta.u32(file)?;
            let start = meta.u32(file)?;
            let _parent = meta.u32(file)?;
            let _indexed = meta.u16(file)?;
            let offset = meta.u16(file)?;
            let _xattr = meta.u32(file)?;
            Body::Directory(Directory { start, size, offset })
        }
        // Basic file.
        2 => {
            let start = u64::from(meta.u32(file)?);
            let fragment = meta.u32(file)?;
            let offset = meta.u32(file)?;
            let size = u64::from(meta.u32(file)?);
            let blocks = block_list(file, meta, size, fragment, superblock.block_size)?;
            Body::File(FileData::new(start, size, fragment, offset, blocks))
        }
        // Extended file.
        9 => {
            let start = meta.u64(file)?;
            let size = meta.u64(file)?;
            let _sparse = meta.u64(file)?;
            let _links = meta.u32(file)?;
            let fragment = meta.u32(file)?;
            let offset = meta.u32(file)?;
            let _xattr = meta.u32(file)?;
            let blocks = block_list(file, meta, size, fragment, superblock.block_size)?;
            Body::File(FileData::new(start, size, fragment, offset, blocks))
        }
        // Basic and extended symbolic link: the target sits in the inode, and the extended form adds
        // an xattr number after it that listing does not need.
        3 | 10 => {
            let _links = meta.u32(file)?;
            let size = meta.u32(file)?;
            if size as usize > METADATA {
                return Err(Error::Damaged(
                    "a symbolic link target is longer than a metadata block".to_string(),
                ));
            }
            Body::Symlink(meta.bytes(file, size as usize)?)
        }
        // Device nodes, pipes and sockets, basic and extended: a mode, no data.
        4..=7 | 11..=14 => Body::Special,
        other => {
            return Err(Error::Damaged(format!(
                "an inode of unknown type {other}"
            )))
        }
    };

    Ok(Inode {
        kind,
        mode,
        mtime,
        body,
    })
}

/// Reads the size word of every block a file's own data occupies.
fn block_list(
    file: &mut File,
    meta: &mut Meta,
    size: u64,
    fragment: u32,
    block_size: u32,
) -> Result<Vec<u32>> {
    let block_size = u64::from(block_size);
    let count = if fragment == NO_FRAGMENT {
        size.div_ceil(block_size)
    } else {
        // The tail is in a fragment block, so only the whole blocks are listed here.
        size / block_size
    };
    let count = usize::try_from(count)
        .map_err(|_| Error::Damaged("a file claims more blocks than fit in memory".to_string()))?;
    if count > BLOCK_LIMIT {
        return Err(Error::Damaged(
            "a file claims more blocks than an image of this size can hold".to_string(),
        ));
    }

    let mut blocks = Vec::with_capacity(count.min(4096));
    for _ in 0..count {
        blocks.push(meta.u32(file)?);
    }
    Ok(blocks)
}

/// Splits one directory listing into its entries.
fn parse_listing(mut bytes: &[u8]) -> Result<Vec<Pending>> {
    let mut entries = Vec::new();
    while bytes.len() >= 12 {
        let count = u32::from_le_bytes(bytes[0..4].try_into().expect("four bytes")) as usize + 1;
        let start = u32::from_le_bytes(bytes[4..8].try_into().expect("four bytes"));
        let _base_inode = u32::from_le_bytes(bytes[8..12].try_into().expect("four bytes"));
        bytes = &bytes[12..];

        if count > 256 {
            return Err(Error::Damaged(
                "a directory header claims more entries than one header holds".to_string(),
            ));
        }
        for _ in 0..count {
            if bytes.len() < 8 {
                return Err(Error::Damaged(
                    "a directory entry is shorter than its header".to_string(),
                ));
            }
            let offset = u16::from_le_bytes(bytes[0..2].try_into().expect("two bytes"));
            let _inode = i16::from_le_bytes(bytes[2..4].try_into().expect("two bytes"));
            let _kind = u16::from_le_bytes(bytes[4..6].try_into().expect("two bytes"));
            let name = usize::from(u16::from_le_bytes(bytes[6..8].try_into().expect("two bytes"))) + 1;
            bytes = &bytes[8..];

            if name > 256 || bytes.len() < name {
                return Err(Error::Damaged(
                    "a directory entry's name runs past the listing".to_string(),
                ));
            }
            let (name_bytes, rest) = bytes.split_at(name);
            entries.push(Pending {
                name: name_bytes.to_vec(),
                reference: packed(u64::from(start), offset),
            });
            bytes = rest;
        }
    }
    Ok(entries)
}

/// The mode a member reports: the inode's permissions with its file type put back in.
fn mode_bits(kind: u16, mode: u16) -> u32 {
    let file_type = match kind {
        1 | 8 => 0o040000,
        2 | 9 => 0o100000,
        3 | 10 => 0o120000,
        4 | 11 => 0o060000,
        5 | 12 => 0o020000,
        6 | 13 => 0o010000,
        7 | 14 => 0o140000,
        _ => 0,
    };
    u32::from(mode & 0o7777) | file_type
}

/// A cursor over one metadata table. Blocks are self-describing, so a cursor is a position and the
/// block it last decoded; seeking inside that block costs nothing.
struct Meta {
    /// The used length of the image, which no block header may point past.
    end: u64,
    codec: Codec,
    loaded: Option<u64>,
    block: u64,
    next: u64,
    data: Vec<u8>,
    offset: usize,
    /// Reused buffer for the compressed bytes of one metadata block.
    raw: Vec<u8>,
    /// Reused zlib state for metadata blocks.
    inflate: flate2::Decompress,
}

impl Meta {
    fn new(end: u64, codec: Codec) -> Meta {
        Meta {
            end,
            codec,
            loaded: None,
            block: 0,
            next: 0,
            data: Vec::new(),
            offset: 0,
            raw: Vec::new(),
            inflate: flate2::Decompress::new(true),
        }
    }

    /// Points the cursor at a packed reference, keeping the decoded block when it is the same one.
    fn seek(&mut self, reference: u64) -> Result<()> {
        let block = reference >> 16;
        let offset = usize::from(reference as u16);
        if self.loaded != Some(block) {
            self.loaded = None;
            self.data.clear();
        }
        self.block = block;
        self.offset = offset;
        Ok(())
    }

    /// Decodes the current block, if it is not already in hand.
    fn ensure(&mut self, file: &mut File) -> Result<()> {
        if self.loaded == Some(self.block) {
            return Ok(());
        }
        if self.block >= self.end {
            return Err(Error::Damaged(
                "a metadata block starts past the image".to_string(),
            ));
        }

        let mut header = [0u8; 2];
        read_exact_at(file, self.block, &mut header)?;
        let word = u16::from_le_bytes(header);
        let size = usize::from(word & !STORED_METADATA);
        if size == 0 || size > METADATA {
            return Err(Error::Damaged(format!(
                "a metadata block claims {size} bytes"
            )));
        }
        if self.block + 2 + size as u64 > self.end {
            return Err(Error::Damaged(
                "a metadata block ends past the image".to_string(),
            ));
        }

        self.raw.clear();
        self.raw.resize(size, 0);
        read_exact_at(file, self.block + 2, &mut self.raw)?;
        if word & STORED_METADATA != 0 {
            // Move the stored bytes into `data` and keep the previous buffer as scratch.
            std::mem::swap(&mut self.data, &mut self.raw);
            self.raw.clear();
        } else {
            decompress(
                self.codec,
                &mut self.raw,
                METADATA,
                &mut self.data,
                &mut self.inflate,
            )?;
        }
        self.next = self.block + 2 + size as u64;
        self.loaded = Some(self.block);
        Ok(())
    }

    fn read(&mut self, file: &mut File, out: &mut [u8]) -> Result<()> {
        let mut done = 0usize;
        while done < out.len() {
            self.ensure(file)?;
            if self.offset > self.data.len() {
                return Err(Error::Damaged(
                    "a structure starts past the metadata block it names".to_string(),
                ));
            }
            if self.offset == self.data.len() {
                // The end of one block is the start of the next, which is how a structure longer
                // than a block continues; a block shorter than 8 KiB simply ends its table here.
                self.block = self.next;
                self.loaded = None;
                self.offset = 0;
                continue;
            }

            let take = (self.data.len() - self.offset).min(out.len() - done);
            out[done..done + take].copy_from_slice(&self.data[self.offset..self.offset + take]);
            self.offset += take;
            done += take;
        }
        Ok(())
    }

    fn bytes(&mut self, file: &mut File, len: usize) -> Result<Vec<u8>> {
        let mut bytes = vec![0u8; len];
        self.read(file, &mut bytes)?;
        Ok(bytes)
    }

    fn u16(&mut self, file: &mut File) -> Result<u16> {
        let mut bytes = [0u8; 2];
        self.read(file, &mut bytes)?;
        Ok(u16::from_le_bytes(bytes))
    }

    fn u32(&mut self, file: &mut File) -> Result<u32> {
        let mut bytes = [0u8; 4];
        self.read(file, &mut bytes)?;
        Ok(u32::from_le_bytes(bytes))
    }

    fn u64(&mut self, file: &mut File) -> Result<u64> {
        let mut bytes = [0u8; 8];
        self.read(file, &mut bytes)?;
        Ok(u64::from_le_bytes(bytes))
    }
}

/// The fragment table entry for `index`: where the fragment block is and its size word.
fn fragment_entry(
    file: &mut File,
    superblock: &Superblock,
    indexes: &[u64],
    meta: &mut Meta,
    index: u32,
) -> Result<(u64, u32)> {
    if index >= superblock.fragments {
        return Err(Error::Damaged(format!(
            "a file points at fragment {index} of {}",
            superblock.fragments
        )));
    }
    let block = index / FRAGMENTS_PER_BLOCK;
    let start = *indexes.get(block as usize).ok_or_else(|| {
        Error::Damaged("the fragment table is shorter than the fragment count".to_string())
    })?;

    meta.seek(packed(
        start,
        (u64::from(index % FRAGMENTS_PER_BLOCK) * FRAGMENT_ENTRY) as u16,
    ))?;
    let at = meta.u64(file)?;
    let size = meta.u32(file)?;
    let _unused = meta.u32(file)?;
    Ok((at, size))
}

/// Delegates a block to the codec that built it, with a hard bound on how much it may expand to.
/// The output and input buffers are reused: zlib keeps a flate2 state and the other codecs decode
/// straight from the stored slice, so the raw buffer is not consumed per block.
fn decompress(
    codec: Codec,
    stored: &mut Vec<u8>,
    limit: usize,
    out: &mut Vec<u8>,
    inflate: &mut flate2::Decompress,
) -> Result<()> {
    match codec {
        // The `gzip` id is a zlib stream, so it is inflated with flate2's zlib state rather than
        // the raw deflate decoder the codec module exposes.
        Codec::Zlib => {
            inflate.reset(true);
            let capacity = limit + 1;
            out.clear();
            out.resize(capacity, 0);
            let input = stored.as_slice();
            let mut consumed = 0usize;
            let mut written = 0usize;

            loop {
                let before_in = inflate.total_in();
                let before_out = inflate.total_out();
                let status = inflate
                    .decompress(
                        &input[consumed..],
                        &mut out[written..capacity],
                        flate2::FlushDecompress::None,
                    )
                    .map_err(|error| {
                        Error::Io(std::io::Error::other(format!(
                            "invalid zlib block: {error}"
                        )))
                    })?;
                let used = (inflate.total_in() - before_in) as usize;
                let produced = (inflate.total_out() - before_out) as usize;
                consumed += used;
                written += produced;

                if written > limit {
                    return Err(Error::Damaged(
                        "a compressed block expands past the size it was bounded to".to_string(),
                    ));
                }
                match status {
                    flate2::Status::StreamEnd => {
                        out.truncate(written);
                        return Ok(());
                    }
                    flate2::Status::Ok | flate2::Status::BufError => {
                        if used == 0 && produced == 0 {
                            let message = if consumed >= input.len() {
                                "a compressed block ends before its stream is complete"
                            } else {
                                "a compressed block makes no progress"
                            };
                            return Err(Error::Io(std::io::Error::new(
                                std::io::ErrorKind::UnexpectedEof,
                                message,
                            )));
                        }
                    }
                }
            }
        }
        other => {
            out.clear();
            out.reserve(limit.min(METADATA));
            let limited = limit as u64 + 1;

            match other {
                Codec::Lzma => {
                    let mut input = stored.as_slice();
                    let mut header = [0u8; 13];
                    input.read_exact(&mut header)?;
                    let uncompressed =
                        u64::from_le_bytes(header[5..13].try_into().expect("eight size bytes"));
                    let dictionary =
                        u32::from_le_bytes(header[1..5].try_into().expect("four dictionary bytes"));
                    let reader =
                        LzmaReader::new_with_props(input, uncompressed, header[0], dictionary, None)
                            .map_err(Error::Io)?;
                    reader.take(limited).read_to_end(out)?;
                }
                Codec::Xz => {
                    let reader = xz2::read::XzDecoder::new(stored.as_slice());
                    reader.take(limited).read_to_end(out)?;
                }
                Codec::Zstd => {
                    let reader = zstd::stream::read::Decoder::new(stored.as_slice())?;
                    reader.take(limited).read_to_end(out)?;
                }
                Codec::Zlib => unreachable!(),
            }
        }
    }

    if out.len() > limit {
        return Err(Error::Damaged(
            "a compressed block expands past the size it was bounded to".to_string(),
        ));
    }
    Ok(())
}

/// How many decoded fragment blocks the reader keeps at once.
const FRAGMENT_CACHE_LIMIT: usize = 4;

/// A small LRU of decoded fragment blocks, so sibling files sharing a fragment do not decompress
/// the same block over and over.
struct FragmentCache {
    entries: Vec<(u32, Vec<u8>)>,
}

impl FragmentCache {
    fn new() -> FragmentCache {
        FragmentCache {
            entries: Vec::new(),
        }
    }

    /// Looks up a fragment, making it the most recently used one.
    fn touch(&mut self, index: u32) -> bool {
        match self.entries.iter().position(|(entry, _)| *entry == index) {
            Some(at) => {
                if at + 1 != self.entries.len() {
                    let entry = self.entries.remove(at);
                    self.entries.push(entry);
                }
                true
            }
            None => false,
        }
    }

    fn get(&self, index: u32) -> Option<&[u8]> {
        self.entries
            .iter()
            .find(|(entry, _)| *entry == index)
            .map(|(_, bytes)| bytes.as_slice())
    }

    /// Takes a buffer for a new fragment, reusing the least recently used one once full.
    fn take_slot(&mut self) -> Vec<u8> {
        if self.entries.len() >= FRAGMENT_CACHE_LIMIT {
            let (_, mut bytes) = self.entries.remove(0);
            bytes.clear();
            bytes
        } else {
            Vec::new()
        }
    }

    fn push(&mut self, index: u32, bytes: Vec<u8>) {
        if self.entries.len() >= FRAGMENT_CACHE_LIMIT {
            self.entries.remove(0);
        }
        self.entries.push((index, bytes));
    }
}

/// Reused scratch buffers for file-block and fragment decompression.
struct Scratch {
    raw: Vec<u8>,
    block: Vec<u8>,
    inflate: flate2::Decompress,
}

impl Scratch {
    fn new() -> Scratch {
        Scratch {
            raw: Vec::new(),
            block: Vec::new(),
            inflate: flate2::Decompress::new(true),
        }
    }
}

/// The opened image: an index, the file it points into, and the fragment table.
struct Squashfs {
    file: File,
    superblock: Superblock,
    indexes: Vec<u64>,
    entries: Vec<Entry>,
    bodies: Vec<Body>,
    /// A persistent cursor over the fragment table, also used while extracting tails.
    fragments: Meta,
    /// A bounded cache of decoded fragment blocks.
    fragment_cache: FragmentCache,
    /// Reused buffers and decoder state for file blocks.
    scratch: Scratch,
}

impl Archive for Squashfs {
    fn format(&self) -> Format {
        Format::Squashfs
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        self.copy(index, 0, u64::MAX, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        self.copy(index, offset, len as u64, out)
    }
}

impl Squashfs {
    /// Streams a slice of one member. Blocks are addressed one at a time, so a range costs only the
    /// blocks it touches — except the fragment tail, which is decompressed as a whole and cached.
    fn copy(&mut self, index: usize, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let Squashfs {
            file,
            superblock,
            indexes,
            bodies,
            fragments,
            fragment_cache,
            scratch,
            ..
        } = self;
        let body = bodies
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;

        match body {
            Body::Symlink(target) => {
                let size = target.len() as u64;
                if skip >= size {
                    return Ok(());
                }
                let start = skip as usize;
                let end = skip.saturating_add(limit).min(size) as usize;
                out.write_all(&target[start..end])?;
                Ok(())
            }
            Body::File(data) => {
                let mut unpack = Unpack {
                    file,
                    superblock: &*superblock,
                    indexes: indexes.as_slice(),
                    fragments,
                    cache: fragment_cache,
                    scratch,
                };
                unpack.copy_file(data, skip, limit, out)
            }
            Body::Directory(_) | Body::Special => Ok(()),
        }
    }
}

/// The state extracting a file needs, without borrowing the entry bodies.
struct Unpack<'a> {
    file: &'a mut File,
    superblock: &'a Superblock,
    indexes: &'a [u64],
    fragments: &'a mut Meta,
    cache: &'a mut FragmentCache,
    scratch: &'a mut Scratch,
}

impl Unpack<'_> {
    /// Copies the part of a file that falls in `[skip, skip + limit)`.
    fn copy_file(
        &mut self,
        data: &FileData,
        skip: u64,
        limit: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        let size = data.size;
        if skip >= size {
            return Ok(());
        }
        let end = skip.saturating_add(limit).min(size);
        let block_size = u64::from(self.superblock.block_size);

        // Whole blocks are fixed-size, so the first block a range touches is known from the offset.
        let first = skip / block_size;
        let block_count = data.blocks.len();
        let (mut position, mut at, start_index) = if first < block_count as u64 {
            let start_index = first as usize;
            (
                first * block_size,
                data.start + data.offsets[start_index],
                start_index,
            )
        } else {
            (
                (block_count as u64).saturating_mul(block_size).min(size),
                data.start,
                block_count,
            )
        };

        for block in &data.blocks[start_index..] {
            if position >= size {
                break;
            }
            let length = block_size.min(size - position);

            if position + length > skip && position < end {
                let chunk = Chunk {
                    at,
                    stored: block & BLOCK_MASK,
                    uncompressed: block & STORED_BLOCK != 0,
                    length,
                    below: skip.saturating_sub(position),
                    above: (end - position).min(length),
                };
                self.copy_chunk(chunk, out)?;
            }

            at += u64::from(block & BLOCK_MASK);
            position += length;
            if position >= end {
                return Ok(());
            }
        }

        // Whatever is left over is the tail that lives in a shared fragment block.
        let tail = size - position;
        if tail == 0 || position >= end {
            return Ok(());
        }
        if data.fragment == NO_FRAGMENT {
            return Err(Error::Damaged(
                "a file ends before its block table says it does".to_string(),
            ));
        }

        let fragment = self.fragment(data.fragment)?;
        let from = u64::from(data.offset);
        if from + tail > fragment.len() as u64 {
            return Err(Error::Damaged(
                "a fragment block is shorter than the file tail it holds".to_string(),
            ));
        }
        let below = skip.saturating_sub(position);
        let above = (end - position).min(tail);
        let start = (from + below) as usize;
        let stop = (from + above) as usize;
        out.write_all(&fragment[start..stop])?;
        Ok(())
    }

    /// Returns a fragment block's decoded bytes, decompressing it into the cache on a miss.
    fn fragment(&mut self, index: u32) -> Result<&[u8]> {
        if !self.cache.touch(index) {
            self.load_fragment(index)?;
        }
        self.cache.get(index).ok_or_else(|| {
            Error::Damaged("a fragment block was not kept in the cache".to_string())
        })
    }

    fn load_fragment(&mut self, index: u32) -> Result<()> {
        let file = &mut *self.file;
        let superblock = self.superblock;
        let indexes = self.indexes;
        let fragments = &mut *self.fragments;
        let cache = &mut *self.cache;
        let scratch = &mut *self.scratch;

        let (start, word) = fragment_entry(file, superblock, indexes, fragments, index)?;
        scratch.raw.clear();
        scratch.raw.resize((word & BLOCK_MASK) as usize, 0);
        read_exact_at(file, start, &mut scratch.raw)?;

        let mut decoded = cache.take_slot();
        if word & STORED_BLOCK != 0 {
            std::mem::swap(&mut decoded, &mut scratch.raw);
        } else {
            decompress(
                superblock.codec,
                &mut scratch.raw,
                superblock.block_size as usize,
                &mut decoded,
                &mut scratch.inflate,
            )?;
        }
        cache.push(index, decoded);
        Ok(())
    }

    /// Writes the wanted slice of one file block.
    fn copy_chunk(&mut self, chunk: Chunk, out: &mut dyn Write) -> Result<()> {
        if chunk.stored == 0 {
            // A sparse block: the table has no bytes for it and the file reads back as zeroes.
            return write_zeros(out, chunk.above - chunk.below);
        }

        let file = &mut *self.file;
        let superblock = self.superblock;
        let scratch = &mut *self.scratch;
        scratch.raw.clear();
        scratch.raw.resize(chunk.stored as usize, 0);
        read_exact_at(file, chunk.at, &mut scratch.raw)?;
        let block = if chunk.uncompressed {
            scratch.raw.as_slice()
        } else {
            decompress(
                superblock.codec,
                &mut scratch.raw,
                chunk.length as usize,
                &mut scratch.block,
                &mut scratch.inflate,
            )?;
            scratch.block.as_slice()
        };

        let start = chunk.below as usize;
        let stop = (chunk.above as usize).min(block.len());
        if start >= stop {
            return Err(Error::Damaged(
                "a block decompresses to less than the file needs".to_string(),
            ));
        }
        out.write_all(&block[start..stop])?;
        Ok(())
    }
}

/// One file block and the slice of it a range wants.
struct Chunk {
    at: u64,
    stored: u32,
    uncompressed: bool,
    /// How many uncompressed bytes the block holds in the file.
    length: u64,
    /// Where the wanted slice starts inside the block.
    below: u64,
    /// Where it ends.
    above: u64,
}

/// Writes `len` zero bytes without allocating them all.
fn write_zeros(out: &mut dyn Write, mut len: u64) -> Result<()> {
    const ZEROS: [u8; 8192] = [0u8; 8192];
    while len > 0 {
        let take = len.min(ZEROS.len() as u64) as usize;
        out.write_all(&ZEROS[..take])?;
        len -= take as u64;
    }
    Ok(())
}

/// Reads exactly `bytes.len()` bytes at `offset`, calling an image that ends early damaged.
fn read_exact_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            Error::Damaged("the image ends before the data it describes".to_string())
        }
        _ => Error::Io(error),
    })
}
