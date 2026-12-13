//! NSIS: an installer whose file table is a command stream inside its own compressed block.
//!
//! An installer is a PE executable with the archive appended, aligned to a 512-byte sector. The
//! archive starts with a 28-byte first header — a flags word, the sixteen-byte marker
//! `DE AD BE EF "NullsoftInst"`, the size of the *uncompressed* header block and the size of
//! everything after the marker — and then one compressed stream. That stream is not a block table:
//! its first four bytes are the header size again, followed by the header block, followed by the
//! member data. The header block in turn opens with a flags word and eight block headers
//! (offset, count): pages, sections, entries, strings, language tables, control colours, fonts and
//! the data block.
//!
//! Members are not listed anywhere. The *entries* block is the script's instruction list, 28 bytes
//! per command (an opcode and six parameters), and a member exists because an `EW_EXTRACTFILE`
//! command copied it into `$INSTDIR`: parameter 1 is an offset into the string block (the name),
//! parameter 2 is the member's offset inside the data region and parameters 3–4 are the file time.
//! That is also why the archive records no sizes: each member is preceded by a four-byte length
//! inside the stream, and that word is the only place the length exists. So the index takes the
//! sizes from the distance to the next member when it can, and this reader decodes the stream once
//! (up to [`PROBE_LIMIT`]) on open to read the real prefixes when the installer is not huge; a
//! member whose size is still unknown reports zero until it is extracted, which is exactly what
//! 7-Zip does with these installers.
//!
//! Three framings exist and all are read here: one solid stream for the whole archive, a separate
//! compressed block per member (the header block then carries a `0x80000000` "compressed" bit in
//! its size word), and a stored header block. The codec is named by the first bytes of the stream
//! (`5D…` LZMA, `31…` bzip2, anything else deflate); LZMA may carry the x86 branch converter, which
//! is why [`crate::codec::filters`] is wired in.
//!
//! Two of those codecs are read in full. The third is named but refused: NSIS's bzip2 is not a
//! bzip2 stream at all — the writer keeps one `0x31` byte per block where the format's six-byte
//! block marker and its two checksums used to be — so the bzip2 library this crate borrows cannot
//! be pointed at it, and the reader says so instead of guessing at the bits. Deflate has a quirk of
//! its own: the writer never sets the final-block bit, so [`Inflater`] treats "input ended on a
//! block boundary" as the end of the stream instead of reporting damage.
//!
//! Names keep their `$` variables: `$INSTDIR\readme.txt` is listed as it was written, because the
//! variable is what the installer's author said and the window has no way to resolve it.

use std::fs::File;
use std::io::{self, Cursor, Read, Seek, SeekFrom, Write};
use std::path::Path;

use ms_compress::zlib::{Inflate, InflateFlush, Status};

use super::{Archive, Entry, Method, OpenOptions};
use crate::codec;
use crate::error::{Error, Result};
use crate::format::Format;

/// The marker that sits four bytes into the first header: the signature and the vendor name.
const MARKER: [u8; 16] = *b"\xEF\xBE\xAD\xDENullsoftInst";
/// Flags, marker, header size, archive size.
const FIRST_HEADER: usize = 28;
/// Installers align the archive start to a 512-byte sector, so only these offsets are searched.
const ALIGN: u64 = 512;
/// How far into the executable the marker search looks. 7-Zip stops after a megabyte per sector
/// step and gives up; an installer stub is a few hundred kilobytes, so this is generous.
const SEARCH_LIMIT: u64 = 4 << 20;
/// One instruction: an opcode and six parameters.
const COMMAND: usize = 28;
/// The header block's table: one entry per block, eight of them.
const BLOCK_HEADERS: usize = 8;
/// Block headers are `offset, count` words; a 64-bit build writes each offset in eight bytes.
const BLOCK_ENTRY_32: usize = 8;
const BLOCK_ENTRY_64: usize = 12;
/// The largest header block this reader will load. A real one is a few hundred kilobytes.
const HEADER_LIMIT: u32 = 64 << 20;
/// The largest entry count a header may claim before it is called damaged.
const COMMAND_LIMIT: u64 = 1 << 20;
/// The largest member count.
const MEMBER_LIMIT: usize = 1 << 20;
/// How much of a solid data stream is decoded while opening to learn member sizes.
const PROBE_LIMIT: u64 = 16 << 20;
/// A member up to this size is kept after it is extracted, so a range read of it is free.
const CACHE_LIMIT: u64 = 8 << 20;
/// The high bit of a block's size word: the block is compressed.
const COMPRESSED: u32 = 0x8000_0000;

/// The instruction ids this reader cares about, in the order NSIS writes them (an installer's
/// opcodes are a fixed ABI: the official build enables every feature these sit behind).
mod opcode {
    pub const SET_FILE_ATTRIBUTES: u32 = 10;
    pub const EXTRACT_FILE: u32 = 20;
    pub const FILE_CLOSE: u32 = 54;
    pub const FILE_OPEN: u32 = 55;
    pub const WRITE_UNINSTALLER: u32 = 62;
}

/// The eight header blocks, by their index in the header's own table.
mod block {
    pub const ENTRIES: usize = 2;
    pub const STRINGS: usize = 3;
    pub const LANGUAGE_TABLES: usize = 4;
}

/// Opens an installer and builds its member index.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();

    let first = find_first_header(&mut file, length)?;
    let plan = plan(&mut file, &first, length)?;
    let header = read_header_block(&mut file, &first, &plan)?;
    let view = HeaderView::parse(&header)?;

    let mut items = read_items(&mut file, &header, &view, &plan, &first, options)?;
    if plan.chain == Chain::Solid {
        probe_solid(&mut file, &first, &plan, &mut items);
    }

    let mut entries = Vec::with_capacity(items.len());
    let mut members = Vec::with_capacity(items.len());
    for (index, item) in items.into_iter().enumerate() {
        entries.push(Entry {
            index,
            is_directory: item.attributes & 0x10 != 0,
            name: item.name,
            size: item.size,
            compressed: item.compressed,
            // An installer records one checksum for the whole archive, never one per member.
            crc32: 0,
            method: plan.codec.method,
            encrypted: false,
            modified: item.modified,
            attributes: item.attributes,
        });
        members.push(Member {
            pos: item.pos,
            empty: item.empty,
        });
    }

    Ok(Box::new(Installer {
        file,
        length,
        entries,
        members,
        plan,
        first,
        cache: None,
    }))
}

/// An opened installer.
struct Installer {
    file: File,
    length: u64,
    entries: Vec<Entry>,
    members: Vec<Member>,
    plan: Plan,
    first: FirstHeader,
    /// The member extracted last, so reading it again — or reading it in pieces — decodes it once.
    cache: Option<Cache>,
}

struct Cache {
    index: usize,
    data: Vec<u8>,
}

/// A member's place in the data region.
#[derive(Clone, Copy)]
struct Member {
    /// Where the member's four-byte size word sits, relative to the data region.
    pos: u64,
    /// An empty file has no block in the stream at all.
    empty: bool,
}

impl Archive for Installer {
    fn format(&self) -> Format {
        Format::Nsis
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        if let Some(cache) = &self.cache {
            if cache.index == index {
                out.write_all(&cache.data)?;
                return Ok(());
            }
        }
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this archive")))?;
        if member.empty {
            return Ok(());
        }
        let (size, mut reader) = self.open_member(&member)?;

        match size {
            Some(size) if size <= CACHE_LIMIT => {
                let mut data = Vec::with_capacity(size as usize);
                copy_bytes(&mut *reader, size, &mut data)?;
                out.write_all(&data)?;
                self.cache = Some(Cache { index, data });
            }
            Some(size) => copy_bytes(&mut *reader, size, out)?,
            // A per-member block carries its length in its codec, not in the archive.
            None => {
                io::copy(&mut *reader, out)?;
            }
        }
        Ok(())
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        if let Some(cache) = &self.cache {
            if cache.index == index {
                let start = usize::try_from(offset).unwrap_or(usize::MAX).min(cache.data.len());
                let end = start.saturating_add(len).min(cache.data.len());
                out.write_all(&cache.data[start..end])?;
                return Ok(());
            }
        }

        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this archive")))?;
        if member.empty {
            return Ok(());
        }
        let (size, mut reader) = self.open_member(&member)?;
        let wanted = len as u64;

        match size {
            Some(size) => {
                if offset >= size {
                    return Ok(());
                }
                skip_bytes(&mut *reader, offset)?;
                copy_bytes(&mut *reader, wanted.min(size - offset), out)?;
            }
            None => {
                // The block is one codec stream, so the range is reached by decoding what comes
                // before it; the bytes after the range are never decompressed.
                skip_bytes(&mut *reader, offset)?;
                copy_bytes(&mut *reader, wanted, out)?;
            }
        }
        Ok(())
    }
}

impl Installer {
    /// Reads the member's length word and hands back its bytes.
    ///
    /// The length is the archive's own: a solid stream repeats it before every member, and a
    /// per-member block stores it in the block's size word when the block is stored. A compressed
    /// per-member block has no length anywhere, which is the `None`.
    fn open_member(&mut self, member: &Member) -> Result<(Option<u64>, Reader)> {
        match self.plan.chain {
            Chain::Solid => {
                let mut reader = solid_reader(&mut self.file, &self.first, &self.plan.codec)?;
                let declared = read_u32_stream(&mut *reader)?;
                if u64::from(declared) != u64::from(self.first.header_size) {
                    return Err(Error::Damaged(format!(
                        "the solid stream starts with a header of {declared} bytes, but the first \
                         header says {}",
                        self.first.header_size
                    )));
                }
                // The size word sits at the member's offset, and its bytes follow it.
                skip_bytes(&mut *reader, u64::from(self.first.header_size) + member.pos)?;
                // The word after the skip is the member's length: skipping the header and the
                // member's own size word lands exactly on its first byte.
                let mut word = [0u8; 4];
                reader.read_exact(&mut word)?;
                let size = u64::from(u32::from_le_bytes(word));
                Ok((Some(size), reader))
            }
            Chain::PerMember => {
                let at = self.first.data_start() + 4 + self.plan.header_payload + member.pos;
                let word = read_u32_at(&mut self.file, at, self.length)?;
                if word & COMPRESSED == 0 {
                    let payload = read_exact_at(&mut self.file, at + 4, word as usize, self.length)?;
                    return Ok((Some(u64::from(word)), Box::new(Cursor::new(payload))));
                }
                let compressed = (word & !COMPRESSED) as usize;
                let payload = read_exact_at(&mut self.file, at + 4, compressed, self.length)?;
                let codec = self.plan.codec.with_payload(&payload);
                let reader = codec.reader(Box::new(Cursor::new(payload)), None)?;
                Ok((None, reader))
            }
        }
    }
}

// ---------------------------------------------------------------------------------------------
// The first header
// ---------------------------------------------------------------------------------------------

/// The 28-byte first header, once its marker has been found.
struct FirstHeader {
    /// Where the header starts in the file, which is also where the archive starts.
    base: u64,
    flags: u32,
    /// The uncompressed size of the header block.
    header_size: u32,
    /// The size of the archive from its start, checksum included.
    archive_size: u32,
}

impl FirstHeader {
    /// Where the compressed stream starts.
    fn data_start(&self) -> u64 {
        self.base + FIRST_HEADER as u64
    }
}

/// Finds the marker, which is the only way to tell an installer from the stub it is glued to.
fn find_first_header(file: &mut File, length: u64) -> Result<FirstHeader> {
    let align = usize::try_from(ALIGN).expect("a sector fits in memory");
    let mut window = vec![0u8; 64 * 1024];
    let mut base = 0u64;

    while base < length.min(SEARCH_LIMIT) {
        let want = usize::try_from((length - base).min(window.len() as u64)).expect("a window fits");
        file.seek(SeekFrom::Start(base))?;
        file.read_exact(&mut window[..want])?;

        let mut at = 0usize;
        while at + FIRST_HEADER <= want {
            if window[at + 4..at + 4 + MARKER.len()] == MARKER {
                return read_first_header(file, length, base + at as u64);
            }
            at += align;
        }
        base += want as u64;
    }

    Err(Error::Damaged(
        "this is not an NSIS installer: its marker is not in the first four megabytes".to_string(),
    ))
}

fn read_first_header(file: &mut File, length: u64, base: u64) -> Result<FirstHeader> {
    let head = read_exact_at(file, base, FIRST_HEADER, length)?;
    if head[4..4 + MARKER.len()] != MARKER {
        return Err(Error::Damaged(
            "this is not an NSIS installer: it is missing its marker".to_string(),
        ));
    }

    let head4 = |offset: usize| -> u32 {
        let bytes = &head[offset..offset + 4];
        u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]])
    };
    let first = FirstHeader {
        base,
        flags: head4(0),
        header_size: head4(20),
        archive_size: head4(24),
    };

    // Only the four low flag bits are plain NSIS: the rest are the NSISBI fork's own layouts.
    if first.flags & !0x000f != 0 {
        return Err(Error::Unsupported(format!(
            "an NSIS installer with the fork flags {:08x}, whose layout differs from the format \
             this reader knows",
            first.flags
        )));
    }
    if first.header_size == 0 || first.header_size > HEADER_LIMIT {
        return Err(Error::Damaged(format!(
            "the installer claims a {}-byte header block",
            first.header_size
        )));
    }
    if first.archive_size <= FIRST_HEADER as u32 {
        return Err(Error::Damaged(format!(
            "the installer claims an archive of {} bytes, which cannot hold its own header",
            first.archive_size
        )));
    }
    if base + u64::from(first.archive_size) > length {
        return Err(Error::Damaged(format!(
            "the installer starts at {base} and says the archive is {} bytes, but the file is only \
             {length}",
            first.archive_size
        )));
    }

    Ok(first)
}

// ---------------------------------------------------------------------------------------------
// How the stream is folded
// ---------------------------------------------------------------------------------------------

/// Whether the members share one stream or get a block each.
#[derive(Clone, Copy, PartialEq, Eq)]
enum Chain {
    Solid,
    PerMember,
}

/// How the archive's blocks are compressed.
#[derive(Clone, Copy)]
struct Codec {
    method: Method,
    /// The five LZMA property bytes, when the method is LZMA.
    props: [u8; 5],
    /// Whether the x86 branch converter runs between the compressor and the archive.
    filter: bool,
}

impl Codec {
    fn stored() -> Self {
        Self {
            method: Method::Store,
            props: [0; 5],
            filter: false,
        }
    }

    /// A reader over one compressed block, positioned at its first output byte.
    ///
    /// The block starts with the codec's own header — the filter flag and the LZMA properties —
    /// which is what the container stored instead of the codec's usual frame.
    fn reader(&self, mut input: Reader, size: Option<u64>) -> Result<Reader> {
        match self.method {
            Method::Lzma => {
                let mut skip = [0u8; 6];
                let header = if self.filter { 6 } else { 5 };
                input.read_exact(&mut skip[..header])?;
                codec::lzma::decoder_with_props(input, &self.props, size).and_then(|decoded| {
                    if self.filter {
                        codec::filters::bcj_x86(decoded)
                    } else {
                        Ok(decoded)
                    }
                })
            }
            Method::Store => Ok(input),
            Method::Deflate => Ok(Box::new(Inflater::new(input))),
            // NSIS's bzip2 is not a bzip2 stream: it drops the `BZh9` header *and* the six-byte
            // block marker and the block checksums, so a block begins with a single `0x31` byte
            // (which is why the format is recognised, and why 7-Zip needs a decoder of its own for
            // it). The bzip2 library here cannot be pointed at that, and guessing at the bits would
            // produce a wrong file rather than an error.
            Method::Bzip2 => Err(Error::Unsupported(
                "an NSIS bzip2 block: NSIS strips the bzip2 stream header, its block markers and \
                 its checksums, so the bzip2 library this crate borrows cannot read it"
                    .to_string(),
            )),
            other => Err(Error::Unsupported(format!(
                "an NSIS block compressed with {other:?}"
            ))),
        }
    }

    /// The same codec, but reading its properties from the block in front of it.
    ///
    /// Every block repeats the property bytes, and an installer written by another tool may use
    /// other ones than its header block did, so the block's own copy wins.
    fn with_payload(&self, payload: &[u8]) -> Self {
        if let Method::Lzma = self.method {
            if let Some((props, filter)) = lzma_signature(payload) {
                return Self {
                    method: self.method,
                    props,
                    filter,
                };
            }
        }
        *self
    }
}

/// What the first bytes of the stream say about it.
struct Plan {
    codec: Codec,
    chain: Chain,
    /// For a per-member chain: the header block's payload size, which is where the blocks start.
    header_payload: u64,
}

fn plan(file: &mut File, first: &FirstHeader, length: u64) -> Result<Plan> {
    let data = first.data_start();
    let available = (first.base + u64::from(first.archive_size) - data).min(length - data);
    let want = usize::try_from(available.min(16)).expect("bounded");
    if want < 9 {
        return Err(Error::Damaged(
            "the installer's stream is too short to name its own compression".to_string(),
        ));
    }
    let head = read_exact_at(file, data, want, length)?;
    let word = u32::from_le_bytes([head[0], head[1], head[2], head[3]]);

    // A stored header block repeats its size in front of itself, which is how it is told apart.
    if word == first.header_size {
        return Ok(Plan {
            codec: Codec::stored(),
            chain: Chain::PerMember,
            header_payload: u64::from(first.header_size),
        });
    }

    if let Some((props, filter)) = lzma_signature(&head) {
        return Ok(Plan {
            codec: Codec {
                method: Method::Lzma,
                props,
                filter,
            },
            chain: Chain::Solid,
            header_payload: 0,
        });
    }

    // A set high byte in the size word marks a header block of its own, with a block per member.
    if head[3] == 0x80 {
        let payload = u64::from(word & !COMPRESSED);
        let inner = &head[4..];
        let codec = if let Some((props, filter)) = lzma_signature(inner) {
            Codec {
                method: Method::Lzma,
                props,
                filter,
            }
        } else if is_bzip2(inner) {
            Codec {
                method: Method::Bzip2,
                props: [0; 5],
                filter: false,
            }
        } else {
            Codec {
                method: Method::Deflate,
                props: [0; 5],
                filter: false,
            }
        };
        return Ok(Plan {
            codec,
            chain: Chain::PerMember,
            header_payload: payload,
        });
    }

    let method = if is_bzip2(&head) {
        Method::Bzip2
    } else {
        Method::Deflate
    };
    Ok(Plan {
        codec: Codec {
            method,
            props: [0; 5],
            filter: false,
        },
        chain: Chain::Solid,
        header_payload: 0,
    })
}

/// The five LZMA properties and the branch-converter flag in front of a stream, if they are there.
///
/// The props are `5D 00 00 dd dd` (a 16-bit-zero dictionary low half, which every NSIS writer
/// produces) and the first code byte has its top bit clear. Some writers prefix the whole thing
/// with the filter flag, so both shapes are recognised.
fn lzma_signature(bytes: &[u8]) -> Option<([u8; 5], bool)> {
    fn props_at(bytes: &[u8]) -> Option<[u8; 5]> {
        if bytes.len() >= 7
            && bytes[0] == 0x5D
            && bytes[1] == 0
            && bytes[2] == 0
            && bytes[5] == 0
            && bytes[6] & 0x80 == 0
        {
            return Some([bytes[0], bytes[1], bytes[2], bytes[3], bytes[4]]);
        }
        None
    }

    if let Some(props) = props_at(bytes) {
        return Some((props, false));
    }
    if bytes.len() >= 2 && bytes[0] <= 1 {
        if let Some(props) = props_at(&bytes[1..]) {
            return Some((props, bytes[0] == 1));
        }
    }
    None
}

/// Whether a stream starts with a bzip2 block, which is how NSIS's headerless bzip2 is spotted.
fn is_bzip2(bytes: &[u8]) -> bool {
    bytes.len() >= 2 && bytes[0] == 0x31 && bytes[1] < 14
}

// ---------------------------------------------------------------------------------------------
// The header block
// ---------------------------------------------------------------------------------------------

/// Decodes the header block, which is the archive's real index.
fn read_header_block(file: &mut File, first: &FirstHeader, plan: &Plan) -> Result<Vec<u8>> {
    let size = usize::try_from(first.header_size).expect("the header is bounded");

    let mut reader = match plan.chain {
        Chain::Solid => {
            let mut reader = solid_reader(file, first, &plan.codec)?;
            let declared = read_u32_stream(&mut *reader)?;
            if declared != first.header_size {
                return Err(Error::Damaged(format!(
                    "the stream starts with a {declared}-byte header, but the first header says {}",
                    first.header_size
                )));
            }
            reader
        }
        Chain::PerMember => {
            let payload = usize::try_from(plan.header_payload).map_err(|_| {
                Error::Damaged("the header block is larger than this machine can address".to_string())
            })?;
            if payload == 0 {
                return Err(Error::Damaged(
                    "the header block has no bytes".to_string(),
                ));
            }
            let bytes = read_exact_at(file, first.data_start() + 4, payload, first.base + u64::from(first.archive_size))?;
            plan.codec.with_payload(&bytes).reader(Box::new(Cursor::new(bytes)), None)?
        }
    };

    let mut header = vec![0u8; size];
    reader.read_exact(&mut header).map_err(|error| {
        Error::Damaged(format!(
            "the header block ends before its {size} bytes do: {error}"
        ))
    })?;
    Ok(header)
}

/// A reader over the archive's single stream.
fn solid_reader(file: &mut File, first: &FirstHeader, codec: &Codec) -> Result<Reader> {
    let start = first.data_start();
    let end = first.base + u64::from(first.archive_size);
    file.seek(SeekFrom::Start(start))?;
    // A handle of its own, so a decoder can be dropped without moving the index's own cursor.
    let handle = file.try_clone()?;
    codec.reader(Box::new(handle.take(end - start)), None)
}

/// The parts of the header block the member index needs.
struct HeaderView {
    /// The uncompressed entry area and how many instructions it holds.
    entries_at: usize,
    commands: usize,
    /// The string block, decoded on demand.
    strings: Strings,
}

impl HeaderView {
    fn parse(header: &[u8]) -> Result<Self> {
        let limit = header.len();
        if limit < 4 + BLOCK_ENTRY_32 * BLOCK_HEADERS {
            return Err(Error::Damaged(format!(
                "the header block is {limit} bytes, which cannot hold the eight block headers"
            )));
        }

        // A 64-bit build writes eight-byte offsets; their high words are zero in every 32-bit one.
        let wide = limit >= 4 + BLOCK_ENTRY_64 * BLOCK_HEADERS
            && (0..BLOCK_HEADERS).all(|index| {
                let at = 4 + BLOCK_ENTRY_64 * index + 4;
                header[at..at + 4] == [0, 0, 0, 0]
            });
        let width = if wide { BLOCK_ENTRY_64 } else { BLOCK_ENTRY_32 };

        let header_at = |index: usize| -> (u64, u64) {
            let at = 4 + width * index;
            let offset = if wide {
                u64::from_le_bytes(header[at..at + 8].try_into().expect("eight bytes"))
            } else {
                u64::from(u32::from_le_bytes(
                    header[at..at + 4].try_into().expect("four bytes"),
                ))
            };
            let count_at = at + width - 4;
            let count = u64::from(u32::from_le_bytes(
                header[count_at..count_at + 4].try_into().expect("four bytes"),
            ));
            (offset, count)
        };

        let (entries_at, commands) = header_at(block::ENTRIES);
        let (strings_at, _) = header_at(block::STRINGS);
        let (tables_at, _) = header_at(block::LANGUAGE_TABLES);

        let entries_at = usize::try_from(entries_at).ok().filter(|at| *at <= limit);
        let strings_at = usize::try_from(strings_at).ok().filter(|at| *at <= limit);
        let tables_at = usize::try_from(tables_at).ok().filter(|at| *at <= limit);
        let (entries_at, strings_at, tables_at) = match (entries_at, strings_at, tables_at) {
            (Some(entries_at), Some(strings_at), Some(tables_at)) => {
                (entries_at, strings_at, tables_at)
            }
            _ => {
                return Err(Error::Damaged(
                    "the header block points outside itself".to_string(),
                ))
            }
        };

        if commands > COMMAND_LIMIT {
            return Err(Error::Damaged(format!(
                "the header block claims {commands} instructions"
            )));
        }
        let commands = usize::try_from(commands).expect("bounded above");
        if commands.saturating_mul(COMMAND) > limit - entries_at {
            return Err(Error::Damaged(
                "the instruction list runs past the header block".to_string(),
            ));
        }
        if tables_at < strings_at || tables_at - strings_at < 2 {
            return Err(Error::Damaged(
                "the string block runs backwards into the language tables".to_string(),
            ));
        }

        let table = &header[strings_at..tables_at];
        let strings = Strings::new(table)?;
        Ok(Self {
            entries_at,
            commands,
            strings,
        })
    }
}

/// The string block: a run of NUL-terminated strings, ASCII or UTF-16, with escape codes.
struct Strings {
    /// The block, decoded into chars when it is UTF-16 and kept as bytes when it is not.
    chars: Option<Vec<char>>,
    bytes: Vec<u8>,
}

impl Strings {
    fn new(table: &[u8]) -> Result<Self> {
        // A UTF-16 table starts with an empty string, which is a `00 00` pair; its ANSI twin
        // starts with a single zero byte, so the pair is what tells them apart.
        let wide = table.len().is_multiple_of(2) && table[0] == 0 && table[1] == 0;
        if wide && (table[table.len() - 2] != 0 || *table.last().expect("a table") != 0) {
            return Err(Error::Damaged(
                "the UTF-16 string block does not end in a whole terminator".to_string(),
            ));
        }
        if !wide && *table.last().expect("a table") != 0 {
            return Err(Error::Damaged(
                "the string block does not end with a terminator".to_string(),
            ));
        }

        if wide {
            let chars = table
                .as_chunks::<2>()
                .0
                .iter()
                .map(|pair| u16::from_le_bytes(*pair))
                .collect::<Vec<_>>()
                .into_iter()
                .map(|unit| char::from_u32(u32::from(unit)).unwrap_or(char::REPLACEMENT_CHARACTER))
                .collect();
            Ok(Self {
                chars: Some(chars),
                bytes: Vec::new(),
            })
        } else {
            Ok(Self {
                chars: None,
                bytes: table.to_vec(),
            })
        }
    }

    /// The string at `pos`: a byte offset for an ANSI table, a unit offset for a UTF-16 one.
    fn at(&self, pos: u32, codepage: Option<&'static encoding_rs::Encoding>) -> Option<String> {
        match &self.chars {
            Some(chars) => {
                let start = usize::try_from(pos).ok()?;
                let rest = chars.get(start..)?;
                Some(render_chars(rest))
            }
            None => {
                let start = usize::try_from(pos).ok()?;
                let rest = self.bytes.get(start..)?;
                Some(render_bytes(rest, codepage))
            }
        }
    }
}

/// Renders a UTF-16 string, resolving the escape codes NSIS stores in place of `$` text.
fn render_chars(chars: &[char]) -> String {
    let mut out = String::new();
    let mut index = 0usize;

    while index < chars.len() {
        let code = chars[index] as u32;
        index += 1;
        if code == 0 {
            break;
        }
        if code > 4 {
            out.push(char::from_u32(code).unwrap_or(char::REPLACEMENT_CHARACTER));
            continue;
        }

        // A code is followed by one sixteen-bit number whose halves are seven bits each; the skip
        // code is the exception, because there the number *is* the character to write.
        if code == 4 {
            let Some(&value) = chars.get(index) else { break };
            index += 1;
            let value = value as u32;
            if value == 0 {
                break;
            }
            out.push(char::from_u32(value).unwrap_or(char::REPLACEMENT_CHARACTER));
            continue;
        }

        let Some(&low) = chars.get(index) else { break };
        let Some(&high) = chars.get(index + 1) else { break };
        index += 2;
        let low = low as u32;
        let high = high as u32;
        if low == 0 && high == 0 {
            break;
        }
        let number = (low & 0x7F) | ((high & 0x7F) << 7);

        match code {
            3 => push_variable(&mut out, number),
            2 => push_shell_folder(&mut out, number),
            _ => push_language(&mut out, number),
        }
    }

    out
}

/// Renders an ANSI string, the same way.
fn render_bytes(bytes: &[u8], codepage: Option<&'static encoding_rs::Encoding>) -> String {
    let mut out = String::new();
    let mut index = 0usize;

    while index < bytes.len() {
        let byte = bytes[index];
        index += 1;
        if byte == 0 {
            break;
        }

        // NSIS 2 marks its codes with 252 and up; NSIS 3's ANSI writer keeps them at 1–4, where a
        // printable name never puts a byte. Both are read, because both are on disk somewhere.
        // The older codes count down from 256, so a `skip` is 252 and a `langstring` is 255.
        let code = match byte {
            252..=255 => Some(256 - u32::from(byte)),
            1..=4 => Some(u32::from(byte)),
            _ => None,
        };

        let Some(code) = code else {
            // A plain byte belongs to the code page the string was written in. The chunk runs to
            // the next terminator, which is where the scan has to resume.
            let start = index - 1;
            let end = bytes[start..]
                .iter()
                .position(|value| *value == 0)
                .unwrap_or(bytes.len() - start);
            out.push_str(&decode_run(&bytes[start..start + end], codepage));
            index = start + end;
            continue;
        };

        // The skip code escapes exactly one byte, which is a character and nothing more.
        if code == 4 {
            let Some(&value) = bytes.get(index) else { break };
            index += 1;
            if value == 0 {
                break;
            }
            out.push_str(&decode_run(&[value], codepage));
            continue;
        }

        let Some(&first) = bytes.get(index) else { break };
        let Some(&second) = bytes.get(index + 1) else { break };
        index += 2;
        if first == 0 && second == 0 {
            break;
        }
        let number = (u32::from(first) & 0x7F) | ((u32::from(second) & 0x7F) << 7);

        match code {
            3 => push_variable(&mut out, number),
            2 => push_shell_folder(&mut out, number),
            _ => push_language(&mut out, number),
        }
    }

    out
}

/// Decodes a run of plain name bytes.
///
/// The visitor's code page wins when it was given. Otherwise the run is read as UTF-8 when it is
/// valid multi-byte UTF-8 — which is what NSIS 3's ANSI build stores — and as Windows-1252 when it
/// is not, which is the code page an NSIS 2 installer's names were written in and which maps every
/// byte without ever failing. A pure ASCII name is the same under both, so the order never matters
/// there.
fn decode_run(bytes: &[u8], codepage: Option<&'static encoding_rs::Encoding>) -> String {
    if let Some(codepage) = codepage {
        return codepage.decode(bytes).0.into_owned();
    }
    if bytes.iter().any(|byte| *byte >= 0x80) {
        if let Ok(text) = std::str::from_utf8(bytes) {
            return text.to_string();
        }
    }
    encoding_rs::WINDOWS_1252.decode(bytes).0.into_owned()
}

/// The names of the variables NSIS numbers, so a member reads `$INSTDIR\app.exe` and not `$21\app.exe`.
fn push_variable(out: &mut String, number: u32) {
    const NAMES: [&str; 12] = [
        "CMDLINE",
        "INSTDIR",
        "OUTDIR",
        "EXEDIR",
        "LANGUAGE",
        "TEMP",
        "PLUGINSDIR",
        "EXEPATH",
        "EXEFILE",
        "HWNDPARENT",
        "_CLICK",
        "_OUTDIR",
    ];

    out.push('$');
    match number {
        0..=9 => out.push(char::from(b'0' + number as u8)),
        10..=19 => {
            out.push('R');
            out.push(char::from(b'0' + (number - 10) as u8));
        }
        _ => match NAMES.get((number - 20) as usize) {
            Some(name) => out.push_str(name),
            None => {
                out.push('_');
                out.push_str(&(number - 20 - NAMES.len() as u32).to_string());
                out.push('_');
            }
        },
    }
}

/// The shell folder constants, which the writer stores as a number.
fn push_shell_folder(out: &mut String, number: u32) {
    const NAMES: [&str; 66] = [
        "DESKTOP",
        "INTERNET",
        "SMPROGRAMS",
        "CONTROLS",
        "PRINTERS",
        "DOCUMENTS",
        "FAVORITES",
        "SMSTARTUP",
        "RECENT",
        "SENDTO",
        "BITBUCKET",
        "STARTMENU",
        "STARTMENU",
        "MUSIC",
        "VIDEOS",
        "MUSIC",
        "DESKTOP",
        "DRIVES",
        "NETWORK",
        "NETHOOD",
        "FONTS",
        "TEMPLATES",
        "STARTMENU",
        "SMPROGRAMS",
        "SMSTARTUP",
        "DESKTOP",
        "APPDATA",
        "PRINTHOOD",
        "LOCALAPPDATA",
        "ALTSTARTUP",
        "ALTSTARTUP",
        "FAVORITES",
        "INTERNET_CACHE",
        "COOKIES",
        "HISTORY",
        "APPDATA",
        "WINDIR",
        "SYSDIR",
        "PROGRAMFILES",
        "PICTURES",
        "PROFILE",
        "SYSTEMX86",
        "PROGRAMFILESX86",
        "COMMONFILES",
        "COMMONFILESX86",
        "TEMPLATES",
        "DOCUMENTS",
        "ADMINTOOLS",
        "ADMINTOOLS",
        "CONNECTIONS",
        "CONNECTIONS",
        "CONNECTIONS",
        "CONNECTIONS",
        "MUSIC",
        "PICTURES",
        "VIDEOS",
        "RESOURCES",
        "RESOURCES_LOCALIZED",
        "COMMON_OEM_LINKS",
        "CDBURN_AREA",
        "CDBURN_AREA",
        "COMPUTERSNEARME",
        "DESKTOP",
        "APPDATA",
        "PROGRAMFILES",
        "TEMP",
    ];

    out.push('$');
    match NAMES.get(number as usize) {
        Some(name) => out.push_str(name),
        None => out.push_str(&format!("SHELL{number}")),
    }
}

/// A language string is a reference into the installer's language tables; it is kept as such.
fn push_language(out: &mut String, number: u32) {
    out.push_str(&format!("$({number})"));
}

// ---------------------------------------------------------------------------------------------
// The member list
// ---------------------------------------------------------------------------------------------

/// One member, as the command stream describes it.
struct Item {
    name: String,
    /// The string-block offset the name came from, which is how a following attribute command finds
    /// the member it belongs to.
    name_at: u32,
    /// Where the member's four-byte length word sits inside the data region.
    pos: u64,
    /// What the index could work out: the gap to the next member, or zero.
    size: u64,
    compressed: u64,
    modified: Option<i64>,
    attributes: u32,
    /// An empty file has no data block at all, so its position means nothing.
    empty: bool,
}

/// Walks the instruction list, which is the only place members are recorded.
fn read_items(
    file: &mut File,
    header: &[u8],
    view: &HeaderView,
    plan: &Plan,
    first: &FirstHeader,
    options: OpenOptions,
) -> Result<Vec<Item>> {
    let mut items: Vec<Item> = Vec::new();
    let mut index = 0usize;

    while index < view.commands {
        let at = view.entries_at + index * COMMAND;
        let word = |offset: usize| -> u32 {
            u32::from_le_bytes(
                header[at + offset..at + offset + 4]
                    .try_into()
                    .expect("four bytes"),
            )
        };
        let opcode = word(0);
        let parameter = |slot: usize| word(4 + 4 * slot);

        match opcode {
            opcode::EXTRACT_FILE => {
                if items.len() >= MEMBER_LIMIT {
                    return Err(Error::Damaged(format!(
                        "the installer claims more than {MEMBER_LIMIT} members"
                    )));
                }
                items.push(Item {
                    name: item_name(view, parameter(1), options.codepage),
                    name_at: parameter(1),
                    pos: u64::from(parameter(2)),
                    size: 0,
                    compressed: 0,
                    modified: filetime(parameter(3), parameter(4)),
                    attributes: 0,
                    empty: false,
                });
            }
            opcode::SET_FILE_ATTRIBUTES => {
                // The compiler writes this immediately after the `File` it belongs to, naming the
                // same string, which is what ties the two together.
                if let Some(last) = items.last_mut() {
                    if last.name_at == parameter(0) {
                        last.attributes = parameter(1);
                    }
                }
            }
            opcode::FILE_OPEN => {
                // `FileOpen … "w"` followed by `FileClose` on the same handle is how an empty file
                // is written; there is no data block for it at all.
                let next_opcode = next_opcode(header, view, index + 1);
                let next_handle = next_parameter(header, view, index + 1, 0);
                if next_opcode == Some(opcode::FILE_CLOSE) && next_handle == Some(parameter(0)) {
                    items.push(Item {
                        name: item_name(view, parameter(3), options.codepage),
                        name_at: parameter(3),
                        pos: 0,
                        size: 0,
                        compressed: 0,
                        modified: None,
                        attributes: 0,
                        empty: true,
                    });
                }
            }
            opcode::WRITE_UNINSTALLER => {
                // The uninstaller is a whole installer of its own, but it is a member here.
                let mut name = item_name(view, parameter(0), options.codepage);
                if name.is_empty() {
                    name = "uninstaller.exe".to_string();
                }
                items.push(Item {
                    name,
                    name_at: parameter(0),
                    pos: u64::from(parameter(1)),
                    size: 0,
                    compressed: 0,
                    modified: None,
                    attributes: 0,
                    empty: false,
                });
            }
            _ => {}
        }

        index += 1;
    }

    items.retain(|item| !item.name.is_empty());
    // The commands are in script order; the members are in the order their bytes sit in the data
    // region, and the sizes are the gaps between those positions.
    items.sort_by_key(|item| if item.empty { u64::MAX } else { item.pos });

    for index in 0..items.len() {
        let start = items[index].pos;
        items[index].size = match items.get(index + 1) {
            Some(next) if !items[index].empty && next.pos >= start + 4 => next.pos - start - 4,
            _ if items[index].empty => 0,
            _ => items[index].size,
        };
    }

    if plan.chain == Chain::PerMember {
        // A per-member block states its own length when it is stored; that beats any estimate.
        for item in &mut items {
            if item.empty {
                continue;
            }
            let at = first.data_start() + 4 + plan.header_payload + item.pos;
            let Ok(word) = read_u32_at(file, at, first.base + u64::from(first.archive_size)) else {
                continue;
            };
            item.compressed = u64::from(word & !COMPRESSED);
            if word & COMPRESSED == 0 {
                item.size = u64::from(word);
            }
        }
    }

    Ok(items)
}

/// The opcode of one instruction, if the index is inside the list.
fn next_opcode(header: &[u8], view: &HeaderView, index: usize) -> Option<u32> {
    if index >= view.commands {
        return None;
    }
    let at = view.entries_at + index * COMMAND;
    Some(u32::from_le_bytes(
        header[at..at + 4].try_into().expect("four bytes"),
    ))
}

/// One parameter of one instruction, if the index is inside the list.
fn next_parameter(header: &[u8], view: &HeaderView, index: usize, slot: usize) -> Option<u32> {
    if index >= view.commands {
        return None;
    }
    let at = view.entries_at + index * COMMAND + 4 + 4 * slot;
    Some(u32::from_le_bytes(
        header[at..at + 4].try_into().expect("four bytes"),
    ))
}

/// The name of a member, from its string-block offset.
fn item_name(view: &HeaderView, position: u32, codepage: Option<&'static encoding_rs::Encoding>) -> String {
    // A negative parameter is a language string reference, not an offset.
    if (position as i32) < 0 {
        let language = (position as i32).wrapping_neg() as u32 - 1;
        return format!("$({language})");
    }
    match view.strings.at(position, codepage) {
        Some(name) => clean_name(&name),
        None => String::new(),
    }
}

/// A member path: separators become forward slashes, and nothing is resolved or dropped. The `$`
/// variables stay exactly as the installer wrote them.
fn clean_name(name: &str) -> String {
    name.replace('\\', "/").trim_start_matches('/').to_string()
}

/// The two halves of an NSIS `FILETIME` as Unix milliseconds.
fn filetime(low: u32, high: u32) -> Option<i64> {
    const EPOCH_DIFFERENCE: u64 = 11_644_473_600;
    let ticks = (u64::from(high) << 32) | u64::from(low);
    if ticks == 0 {
        return None;
    }
    let seconds = ticks / 10_000_000;
    if seconds < EPOCH_DIFFERENCE {
        return None;
    }
    Some((seconds - EPOCH_DIFFERENCE) as i64 * 1_000)
}

/// Reads the length words out of a solid data stream, so the index can show real sizes.
///
/// Reading them costs a full decode of the data region, so this gives up at [`PROBE_LIMIT`] and
/// leaves the gap estimates for whatever is left: a large installer would otherwise be decoded in
/// full just to list it.
fn probe_solid(file: &mut File, first: &FirstHeader, plan: &Plan, items: &mut [Item]) {
    let mut budget = PROBE_LIMIT;
    let Ok(mut reader) = solid_reader(file, first, &plan.codec) else {
        return;
    };
    if skip_bytes(&mut *reader, 4 + u64::from(first.header_size)).is_err() {
        return;
    }
    let mut at = 0u64;

    for item in items.iter_mut() {
        if item.empty {
            continue;
        }
        if item.pos < at {
            // Two members at one position are the same member; the gap has already been sized.
            continue;
        }
        let advance = item.pos - at;
        if advance > budget {
            return;
        }
        if skip_bytes(&mut *reader, advance).is_err() {
            return;
        }
        let mut word = [0u8; 4];
        if reader.read_exact(&mut word).is_err() {
            return;
        }
        let size = u64::from(u32::from_le_bytes(word));
        item.size = size;
        at = item.pos + 4 + size;
        if at > PROBE_LIMIT {
            return;
        }
        budget = PROBE_LIMIT - at;
        // The word was the member's length, so its bytes come next; the reader has to walk them to
        // reach the following member's word. They are decoded and dropped, never kept.
        if skip_bytes(&mut *reader, size).is_err() {
            return;
        }
    }
}

// ---------------------------------------------------------------------------------------------
// Small readers and writers
// ---------------------------------------------------------------------------------------------

/// Raw inflate, with NSIS's missing final block treated as the end of the stream.
///
/// The writer flushes its last block and stops; a strict inflate waits for the final-block bit that
/// never comes. Nothing is lost — every byte was written — so the end of the input is the end of
/// the stream.
struct Inflater {
    input: Reader,
    inflate: Inflate,
    chunk: Vec<u8>,
    chunk_at: usize,
    chunk_len: usize,
    block: Vec<u8>,
    block_at: usize,
    block_len: usize,
    ended: bool,
}

impl Inflater {
    fn new(input: Reader) -> Self {
        Self {
            input,
            inflate: Inflate::new(false, 15),
            chunk: vec![0; 64 * 1024],
            chunk_at: 0,
            chunk_len: 0,
            block: vec![0; 64 * 1024],
            block_at: 0,
            block_len: 0,
            ended: false,
        }
    }
}

impl Read for Inflater {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        loop {
            if self.block_at < self.block_len {
                let take = (self.block_len - self.block_at).min(out.len());
                out[..take].copy_from_slice(&self.block[self.block_at..self.block_at + take]);
                self.block_at += take;
                return Ok(take);
            }
            if self.ended || out.is_empty() {
                return Ok(0);
            }

            if self.chunk_at == self.chunk_len {
                self.chunk_len = self.input.read(&mut self.chunk)?;
                self.chunk_at = 0;
            }
            let exhausted = self.chunk_len == 0;

            let before_in = self.inflate.total_in();
            let before_out = self.inflate.total_out();
            let status = self
                .inflate
                .decompress(
                    &self.chunk[self.chunk_at..self.chunk_len],
                    &mut self.block,
                    InflateFlush::Finish,
                )
                .map_err(|error| {
                    io::Error::new(
                        io::ErrorKind::InvalidData,
                        format!("an NSIS deflate block: {}", error.as_str()),
                    )
                })?;
            let used = (self.inflate.total_in() - before_in) as usize;
            self.chunk_at += used;
            self.block_len = (self.inflate.total_out() - before_out) as usize;
            self.block_at = 0;

            if let Status::StreamEnd = status {
                self.ended = true;
            } else if exhausted && used == 0 && self.block_len == 0 {
                // No input left and nothing to make of it: the writer stopped without a final
                // block, which is how NSIS ends a deflate stream.
                self.ended = true;
            }
        }
    }
}

/// Skips `count` bytes of a stream, which for a solid archive means decoding them.
fn skip_bytes(reader: &mut dyn Read, count: u64) -> Result<()> {
    let mut left = count;
    let mut buffer = [0u8; 32 * 1024];
    while left > 0 {
        let want = usize::try_from(left.min(buffer.len() as u64)).expect("bounded");
        let read = reader.read(&mut buffer[..want])?;
        if read == 0 {
            return Err(Error::Damaged(
                "the stream ends before the member does".to_string(),
            ));
        }
        left -= read as u64;
    }
    Ok(())
}

/// Copies exactly `count` bytes, or says the stream was short.
fn copy_bytes(reader: &mut dyn Read, count: u64, out: &mut dyn Write) -> Result<()> {
    let mut left = count;
    let mut buffer = [0u8; 32 * 1024];
    while left > 0 {
        let want = usize::try_from(left.min(buffer.len() as u64)).expect("bounded");
        let read = reader.read(&mut buffer[..want])?;
        if read == 0 {
            return Err(Error::Damaged(
                "the stream ends before the member does".to_string(),
            ));
        }
        out.write_all(&buffer[..read])?;
        left -= read as u64;
    }
    Ok(())
}

/// A four-byte word read from a stream.
fn read_u32_stream(reader: &mut dyn Read) -> Result<u32> {
    let mut word = [0u8; 4];
    reader.read_exact(&mut word)?;
    Ok(u32::from_le_bytes(word))
}

/// Reads exactly `len` bytes at `offset`, or says where the file ran out.
fn read_exact_at(file: &mut File, offset: u64, len: usize, length: u64) -> Result<Vec<u8>> {
    if offset.saturating_add(len as u64) > length {
        return Err(Error::Damaged(format!(
            "the installer ends at {length} bytes, before the {len} bytes it points at ({offset})"
        )));
    }
    let mut buffer = vec![0u8; len];
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(&mut buffer)?;
    Ok(buffer)
}

fn read_u32_at(file: &mut File, offset: u64, length: u64) -> Result<u32> {
    let bytes = read_exact_at(file, offset, 4, length)?;
    Ok(u32::from_le_bytes(
        bytes.try_into().expect("four bytes"),
    ))
}

/// What a decoder hands back: a stream the container reads from.
type Reader = Box<dyn Read + Send>;

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_lzma_signature_is_recognised_in_both_shapes() {
        let plain = [0x5D, 0x00, 0x00, 0x80, 0x00, 0x00, 0x40];
        assert_eq!(lzma_signature(&plain), Some(([0x5D, 0, 0, 0x80, 0], false)));

        let mut flagged = vec![0x01];
        flagged.extend_from_slice(&plain);
        assert_eq!(lzma_signature(&flagged), Some(([0x5D, 0, 0, 0x80, 0], true)));

        assert_eq!(lzma_signature(&[0x31, 0x41, 0x59]), None);
    }

    #[test]
    fn variables_and_shell_folders_keep_their_dollar_names() {
        let mut out = String::new();
        push_variable(&mut out, 21);
        assert_eq!(out, "$INSTDIR");

        out.clear();
        push_variable(&mut out, 10);
        assert_eq!(out, "$R0");

        out.clear();
        push_shell_folder(&mut out, 26);
        assert_eq!(out, "$APPDATA");
    }

    #[test]
    fn an_ansi_name_with_shell_codes_reads_back_as_text() {
        // "$INSTDIR\a.txt", with the variable written as the code the compiler stores.
        let mut bytes = Vec::new();
        bytes.extend_from_slice(&[253, 21 & 0x7F, 21 >> 7]);
        bytes.extend_from_slice(b"\\a.txt");
        bytes.push(0);

        assert_eq!(render_bytes(&bytes, None), "$INSTDIR\\a.txt");
        // The path itself is only turned into forward slashes, never resolved.
        assert_eq!(clean_name(&render_bytes(&bytes, None)), "$INSTDIR/a.txt");
    }
}
