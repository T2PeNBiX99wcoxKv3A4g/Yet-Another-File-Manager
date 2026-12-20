//! CramFS: a superblock, a width-first inode listing, and zlib blocks addressed by offset.
//!
//! CramFS packs a whole read-only filesystem into one mostly-compressed image. The tables are not
//! compressed at all — they are written in the terse inode the format is named for — and only file
//! data is, one 4 KiB page at a time. Every file's data starts with a table of 32-bit pointers, one
//! per page, each holding the byte offset where its page ends, so a member is addressable without
//! touching anything before it.
//!
//! A page pointer's top two bits are flags when the image advertises extended pointers: bit 31 says
//! the page was stored rather than compressed, and bit 30 says the pointer is an absolute start
//! offset (shifted right by two) and the page carries its own compressed length in its first two
//! bytes. Images built by the common `mkcramfs`/`mkfs.cramfs` set neither, but a page taken straight
//! from flash memory that is executable in place uses both.
//!
//! The image is host-endian by design; little-endian is what every tool writes and what this reader
//! expects, and the big-endian magic is refused by name. The block size is not recorded anywhere in
//! the image: the kernel compresses against its own page size, which is 4 KiB on every Linux target
//! and what `mkcramfs` and `mkfs.cramfs` write, so 4 KiB is what this reader assumes. There are no
//! timestamps in the format, so `modified` is `None`. A symbolic link's target is stored in pages
//! like any other data, and [`Archive::extract`] hands back those bytes. Directories carry no `.` or
//! `..` entries.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The magic every image starts with, little-endian.
const MAGIC: u32 = 0x28CD_3D45;
/// The same magic read on a big-endian machine.
const MAGIC_SWAPPED: u32 = 0x453D_CD28;
/// The superblock is 64 bytes plus the root inode's 12.
const SUPERBLOCK: usize = 76;
/// A few tools leave the first 512 bytes for a boot loader and put the superblock after it.
const BOOT_OFFSET: u64 = 512;
/// Data is compressed a page at a time, and the page is always 4 KiB.
const PAGE: u64 = 4096;
/// An inode is 12 bytes: two mode/uid halves and a name length packed with an offset.
const INODE: usize = 12;
/// The block pointer flags an image with extended pointers may set.
const UNCOMPRESSED: u32 = 1 << 31;
const DIRECT: u32 = 1 << 30;
const FLAGS: u32 = UNCOMPRESSED | DIRECT;
/// `CRAMFS_FLAG_EXT_BLOCK_POINTERS`: the top bits of a page pointer are flags.
const EXTENDED_POINTERS: u32 = 0x0000_0040;
/// How deep the tree may nest before the image is assumed to loop on itself.
const DEPTH_LIMIT: usize = 64;
/// The longest directory listing the walk will read whole.
const DIRECTORY_LIMIT: u64 = 16 << 20;
/// A compressed page can be a little larger than the page it holds, but not much.
const PAGE_LIMIT: u64 = 2 * PAGE;

/// The file type bits of the mode word.
const TYPE_MASK: u16 = 0o170000;
const TYPE_DIRECTORY: u16 = 0o040000;

/// One inode: what the entry is and where its bytes start.
#[derive(Clone, Copy)]
struct Inode {
    mode: u16,
    size: u32,
    /// An offset in 32-bit words from the start of the image.
    offset: u32,
}

impl Inode {
    fn parse(bytes: &[u8]) -> Inode {
        let word = |at: usize| u32::from_le_bytes(bytes[at..at + 4].try_into().expect("four bytes"));
        let packed = word(8);
        Inode {
            mode: (word(0) & 0xFFFF) as u16,
            size: word(4) & 0x00FF_FFFF,
            // The name length counts whole words, padding and the terminator included.
            offset: packed >> 6,
        }
    }

    fn kind(&self) -> u16 {
        self.mode & TYPE_MASK
    }

    fn is_directory(&self) -> bool {
        self.kind() == TYPE_DIRECTORY
    }

    /// How many bytes of the member this inode really holds. An inode with a zero offset names no
    /// data at all; some tools leave the size of a device node there, and the kernel ignores it too.
    fn data_size(&self) -> u32 {
        if self.offset == 0 {
            0
        } else {
            self.size
        }
    }

    /// Where the inode's own bytes begin: a directory listing, or the page pointer table of a file.
    fn start(&self) -> u64 {
        u64::from(self.offset) * 4
    }
}

/// The length of a directory entry's name field, in whole words with the padding included.
fn name_length(bytes: &[u8]) -> usize {
    usize::from(bytes[8] & 0x3F) * 4
}

/// One page of a member's data, resolved from the pointer table.
struct Block {
    /// Where the stored bytes begin; for a compressed absolute pointer, after the length prefix.
    start: u64,
    /// How many bytes are stored there; zero is a hole and reads back as zeroes.
    stored: u64,
    /// Whether the page was stored rather than compressed.
    stored_raw: bool,
}

/// Opens an image: read the superblock, walk the tree, keep the file for extracting.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();

    let at = superblock_at(&mut file, length)?;
    let mut head = vec![0u8; SUPERBLOCK];
    read_exact_at(&mut file, at, &mut head)?;
    let flags = u32::from_le_bytes(head[8..12].try_into().expect("four bytes"));

    let root = Inode::parse(&head[64..76]);
    if !root.is_directory() {
        return Err(Error::Damaged(
            "the root inode is not a directory".to_string(),
        ));
    }

    let mut walker = Walker {
        file,
        extended: flags & EXTENDED_POINTERS != 0,
        codepage: options.codepage,
        entries: Vec::new(),
        members: Vec::new(),
    };
    walker.directory(&root, "", 0)?;

    Ok(Box::new(Cramfs {
        file: walker.file,
        entries: walker.entries,
        members: walker.members,
        raw: Vec::new(),
        page: Vec::new(),
        inflate: flate2::Decompress::new(true),
    }))
}

/// Where the superblock sits: at the start, or after a 512-byte boot block.
fn superblock_at(file: &mut File, length: u64) -> Result<u64> {
    let mut magic = [0u8; 4];
    if length >= 4 {
        read_exact_at(file, 0, &mut magic)?;
        if u32::from_le_bytes(magic) == MAGIC {
            return Ok(0);
        }
        if u32::from_le_bytes(magic) == MAGIC_SWAPPED {
            return Err(Error::Unsupported(
                "a big-endian CramFS image, which this reader cannot swap".to_string(),
            ));
        }
    }
    if length >= BOOT_OFFSET + 4 {
        read_exact_at(file, BOOT_OFFSET, &mut magic)?;
        if u32::from_le_bytes(magic) == MAGIC {
            return Ok(BOOT_OFFSET);
        }
        if u32::from_le_bytes(magic) == MAGIC_SWAPPED {
            return Err(Error::Unsupported(
                "a big-endian CramFS image, which this reader cannot swap".to_string(),
            ));
        }
    }
    Err(Error::Damaged(
        "the image does not start with the CramFS magic".to_string(),
    ))
}

/// One member of the index: what to list and where its data is.
struct Member {
    size: u32,
    blocks: Vec<Block>,
}

/// The walk: it owns the image while it reads the tree, and hands it back to the archive after.
struct Walker {
    file: File,
    /// Whether page pointer bits 31 and 30 are flags rather than part of an offset.
    extended: bool,
    /// A code page the visitor chose for the names; UTF-8 when nothing is set.
    codepage: Option<&'static encoding_rs::Encoding>,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Walker {
    /// Walks one directory, resolving every entry's data as it goes.
    fn directory(&mut self, directory: &Inode, prefix: &str, depth: usize) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(Error::Damaged(
                "the directory tree nests too deeply".to_string(),
            ));
        }
        if u64::from(directory.data_size()) > DIRECTORY_LIMIT {
            return Err(Error::Damaged(
                "a directory listing is far too long".to_string(),
            ));
        }

        let mut listing = vec![0u8; directory.data_size() as usize];
        read_exact_at(&mut self.file, directory.start(), &mut listing)?;

        let mut at = 0usize;
        while at + INODE <= listing.len() {
            let inode = Inode::parse(&listing[at..at + INODE]);
            let name_length = name_length(&listing[at..at + INODE]);
            at += INODE;
            if name_length == 0 || at + name_length > listing.len() {
                return Err(Error::Damaged(
                    "a directory entry's name runs past the listing".to_string(),
                ));
            }

            let field = &listing[at..at + name_length];
            at += name_length;
            let name = self.name(trim_nul(field));
            if name.is_empty() || name == "." || name == ".." {
                continue;
            }

            let path = if prefix.is_empty() {
                name
            } else {
                format!("{prefix}/{name}")
            };

            let is_directory = inode.is_directory();
            let size = inode.data_size();
            let blocks = if is_directory || size == 0 {
                Vec::new()
            } else {
                resolve_blocks(&mut self.file, &inode, self.extended)?
            };
            let compressed = blocks.iter().map(|block| block.stored).sum();
            let method = if blocks
                .iter()
                .any(|block| block.stored > 0 && !block.stored_raw)
            {
                Method::Deflate
            } else {
                Method::Store
            };

            self.entries.push(Entry {
                index: self.entries.len(),
                name: path.clone(),
                is_directory,
                size: if is_directory { 0 } else { u64::from(size) },
                compressed,
                crc32: 0,
                // CramFS stores no timestamps at all; the epoch is all the kernel can report either.
                modified: None,
                method,
                encrypted: false,
                attributes: u32::from(inode.mode),
            });
            self.members.push(Member { size, blocks });

            if is_directory {
                self.directory(&inode, &path, depth + 1)?;
            }
        }
        Ok(())
    }

    /// Turns an entry's name bytes into the name the window shows: CramFS stores bytes, not text,
    /// so the visitor's code page decides and UTF-8 with a lossy fallback is the default.
    fn name(&self, bytes: &[u8]) -> String {
        match self.codepage {
            Some(encoding) => encoding.decode(bytes).0.into_owned(),
            None => String::from_utf8_lossy(bytes).into_owned(),
        }
    }
}

/// Reads a member's page pointer table and turns it into addresses and lengths.
fn resolve_blocks(file: &mut File, inode: &Inode, extended: bool) -> Result<Vec<Block>> {
    let size = u64::from(inode.size);
    let count = size.div_ceil(PAGE);
    let count = usize::try_from(count)
        .map_err(|_| Error::Damaged("a member claims more pages than fit in memory".to_string()))?;
    // A 24-bit size cannot ask for more than 4096 pages, but the bound keeps a damaged inode from
    // making the reader allocate for it.
    if count > 1 << 16 {
        return Err(Error::Damaged(
            "a member claims more pages than an image of this size can hold".to_string(),
        ));
    }

    let table = inode.start();
    let mut bytes = vec![0u8; count * 4];
    read_exact_at(file, table, &mut bytes)?;
    let (words, _) = bytes.as_chunks::<4>();
    let pointers: Vec<u32> = words.iter().map(|word| u32::from_le_bytes(*word)).collect();

    // The first page starts right after the pointer table; every later one right after the page
    // before it, which is why the walk carries a cursor instead of looking backwards.
    let mut cursor = table + count as u64 * 4;
    let mut blocks = Vec::with_capacity(count);

    for (index, pointer) in pointers.iter().enumerate() {
        let length = (size - index as u64 * PAGE).min(PAGE);
        let direct = extended && pointer & DIRECT != 0;
        let raw = extended && pointer & UNCOMPRESSED != 0;
        let value = u64::from(pointer & !FLAGS);

        let (start, stored) = if direct {
            let start = value << 2;
            if raw {
                (start, length)
            } else {
                let mut prefix = [0u8; 2];
                read_exact_at(file, start, &mut prefix)?;
                (start + 2, u64::from(u16::from_le_bytes(prefix)))
            }
        } else {
            if value < cursor {
                return Err(Error::Damaged(
                    "a page pointer runs backwards".to_string(),
                ));
            }
            (cursor, value - cursor)
        };

        if stored > 0 {
            let limit = if raw { PAGE } else { PAGE_LIMIT };
            if stored > limit {
                return Err(Error::Damaged(format!(
                    "a page claims {stored} stored bytes, more than a page can hold"
                )));
            }
        }

        cursor = if direct { start + stored } else { value };
        blocks.push(Block {
            start,
            stored,
            stored_raw: raw,
        });
    }
    Ok(blocks)
}

/// The opened image: an index and the file its pages live in.
struct Cramfs {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
    /// Reused input buffer for one compressed page.
    raw: Vec<u8>,
    /// Reused decoded output buffer for one page.
    page: Vec<u8>,
    /// Reused zlib state, reset for every page.
    inflate: flate2::Decompress,
}

impl Archive for Cramfs {
    fn format(&self) -> Format {
        Format::Cramfs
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

impl Cramfs {
    /// Streams a slice of one member. Only the pages the slice touches are read and inflated.
    fn copy(&mut self, index: usize, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let Cramfs {
            file,
            members,
            raw,
            page,
            inflate,
            ..
        } = self;
        let member = members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        let size = u64::from(member.size);
        if skip >= size {
            return Ok(());
        }
        let end = skip.saturating_add(limit).min(size);

        // Pages are a fixed size, so the first page a range touches is known without scanning
        // every pointer before it.
        let first = (skip / PAGE) as usize;
        for (offset, block) in member.blocks.get(first..).unwrap_or(&[]).iter().enumerate() {
            let number = first + offset;
            let base = number as u64 * PAGE;
            let length = (size - base).min(PAGE);
            if base >= end {
                break;
            }
            if base + length <= skip {
                continue;
            }

            let below = skip.saturating_sub(base);
            let above = (end - base).min(length);

            if block.stored == 0 {
                write_zeros(out, above - below)?;
                continue;
            }

            raw.clear();
            raw.resize(block.stored as usize, 0);
            read_exact_at(file, block.start, raw)?;

            let page = if block.stored_raw {
                raw.as_slice()
            } else {
                inflate_page(inflate, raw, PAGE as usize, page)?;
                page.as_slice()
            };

            let start = below as usize;
            let stop = (above as usize).min(page.len());
            if start >= stop {
                return Err(Error::Damaged(
                    "a page decompresses to less than the file needs".to_string(),
                ));
            }
            out.write_all(&page[start..stop])?;
        }
        Ok(())
    }
}

/// Inflates one page into `out`, reusing the decoder state and buffers, with a bound so a corrupt
/// stream cannot expand without end.
fn inflate_page(
    state: &mut flate2::Decompress,
    stored: &[u8],
    limit: usize,
    out: &mut Vec<u8>,
) -> Result<()> {
    state.reset(true);
    let capacity = limit + 1;
    out.clear();
    out.resize(capacity, 0);
    let mut consumed = 0usize;
    let mut written = 0usize;

    loop {
        let before_in = state.total_in();
        let before_out = state.total_out();
        let status = state
            .decompress(
                &stored[consumed..],
                &mut out[written..capacity],
                flate2::FlushDecompress::None,
            )
            .map_err(|error| {
                Error::Io(std::io::Error::other(format!(
                    "invalid zlib page: {error}"
                )))
            })?;
        let used = (state.total_in() - before_in) as usize;
        let produced = (state.total_out() - before_out) as usize;
        consumed += used;
        written += produced;

        if written > limit {
            return Err(Error::Damaged(
                "a compressed page expands past the page it belongs to".to_string(),
            ));
        }
        match status {
            flate2::Status::StreamEnd => {
                out.truncate(written);
                return Ok(());
            }
            flate2::Status::Ok | flate2::Status::BufError => {
                if used == 0 && produced == 0 {
                    let message = if consumed >= stored.len() {
                        "a compressed page ends before its stream is complete"
                    } else {
                        "a compressed page makes no progress"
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

/// The name up to its first zero byte; the rest of the word is padding.
fn trim_nul(bytes: &[u8]) -> &[u8] {
    match bytes.iter().position(|byte| *byte == 0) {
        Some(end) => &bytes[..end],
        None => bytes,
    }
}

/// Writes `len` zero bytes without allocating them all.
fn write_zeros(out: &mut dyn Write, mut len: u64) -> Result<()> {
    const ZEROS: [u8; 4096] = [0u8; 4096];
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
