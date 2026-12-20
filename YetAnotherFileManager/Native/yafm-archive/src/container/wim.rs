//! WIM: a Windows imaging format: a header, a resource table and LZX/XPRESS-compressed streams.
//!
//! A WIM is not a tree of its own: it is a heap of named streams plus a small XML document that says
//! which streams are images. The header points at the resource table, which lists every stream by
//! its SHA-1, at the XML data (UTF-16LE) and at a boot metadata stream; each image's own stream is
//! the table entry flagged as metadata, in image order. That stream is what this reader needs: it
//! holds the security descriptor table followed by the image's directory entries, and the entries
//! name files, carry the Windows attributes, the modification time and the SHA-1 of the file data.
//! A file's size and location come from the resource table entry with the same hash.
//!
//! A compressed stream is a chunk at a time. The chunk table sits at the *start* of the stream and
//! gives the end offset of every chunk but the last; a chunk whose packed size equals its unpacked
//! size is stored, and every other chunk is XPRESS or LZX compressed on its own, with no history
//! carried between chunks. That independence is what lets a range of a member be read without
//! decompressing what comes before it.
//!
//! Only single-part WIMs are read: a split WIM may hold a member's data in a part this reader does
//! not have, and a solid (ESD) WIM folds members together with LZMS, which is not wired in here.

use std::collections::HashMap;
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use quick_xml::events::Event;
use sha1::{Digest, Sha1};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The header signature, which is the format's own name.
const SIGNATURE: &[u8; 8] = b"MSWIM\0\0\0";
/// The fixed header every current WIM starts with.
const HEADER_SIZE: usize = 0xD0;
/// A resource header, as it appears in the header and in the resource table.
const RESOURCE_LEN: usize = 24;
/// A resource table entry: a resource header, the part number, a reference count and the SHA-1.
const TABLE_ENTRY: usize = 50;
/// A directory entry, before its names and alternative streams.
const DIRENT: usize = 102;
/// `FILE_ATTRIBUTE_DIRECTORY`, the one attribute the index has to understand.
const FILE_ATTRIBUTE_DIRECTORY: u32 = 0x10;
/// `dwFlags`: the archive holds compressed streams, and which compressor folded them.
const HEADER_COMPRESSED: u32 = 0x0002;
const HEADER_XPRESS: u32 = 1 << 17;
const HEADER_LZX: u32 = 1 << 18;
const HEADER_LZMS: u32 = 1 << 19;
const HEADER_METHODS: u32 = HEADER_XPRESS | HEADER_LZX | HEADER_LZMS;
/// `resource.flags`: the stream is image metadata, chunk-compressed, or part of a solid block.
const RESOURCE_METADATA: u8 = 0x02;
const RESOURCE_COMPRESSED: u8 = 0x04;
const RESOURCE_SOLID: u8 = 0x10;
/// The two header versions worth telling apart: the one every current WIM uses, and LZMS/ESD.
const VERSION_WINDOWS: u32 = 0x0001_0d00;
const VERSION_SOLID: u32 = 0x0000_0e00;
/// The XML and the metadata are read whole, so both get a bound they cannot talk their way out of.
const XML_LIMIT: u64 = 16 << 20;
const METADATA_LIMIT: u64 = 256 << 20;
/// How deep the directory tree may nest before the image is assumed to be looping on itself.
const DEPTH_LIMIT: usize = 128;
/// Windows FILETIME counts 100 ns ticks from 1601, which is this many milliseconds before 1970.
const FILETIME_EPOCH: i64 = 11_644_473_600_000;

/// How a resource's chunks were folded.
#[derive(Clone, Copy)]
enum Codec {
    Store,
    Xpress,
    Lzx,
}

impl Codec {
    fn method(self) -> Method {
        match self {
            Self::Store => Method::Store,
            // The engine's `Method` names the compressors the other containers use; XPRESS has no
            // variant of its own, so it travels as an unknown method with the WIM's number for it.
            Self::Xpress => Method::Unknown(1),
            Self::Lzx => Method::Lzx,
        }
    }

    /// The window the compressor worked in, which for both codecs is the chunk size.
    fn chunk_ok(self, chunk: u64) -> bool {
        match self {
            Self::Store => true,
            // XPRESS Huffman never works on more than 64 KiB at a time.
            Self::Xpress => matches!(chunk, 0x1000..=0x1_0000),
            // LZX needs a 32 KiB window, and ms-compress accepts up to 2 MiB.
            Self::Lzx => matches!(chunk, 0x8000..=0x20_0000),
        }
    }
}

/// One resource header: where a stream is, how big it is, and how it is stored.
#[derive(Clone, Copy)]
struct Resource {
    /// Packed size, chunk table included.
    pack: u64,
    offset: u64,
    unpack: u64,
    flags: u8,
}

impl Resource {
    /// Parses six little-endian numbers; the flag byte rides in the top of the size field.
    fn parse(bytes: &[u8]) -> Resource {
        Resource {
            pack: u64_at(bytes, 0) & ((1 << 56) - 1),
            offset: u64_at(bytes, 8),
            unpack: u64_at(bytes, 16),
            flags: bytes[7],
        }
    }

    fn is_metadata(&self) -> bool {
        self.flags & RESOURCE_METADATA != 0
    }

    fn is_compressed(&self) -> bool {
        self.flags & RESOURCE_COMPRESSED != 0
    }

    fn is_solid(&self) -> bool {
        self.flags & RESOURCE_SOLID != 0
    }
}

/// What the header says about the archive as a whole.
struct Header {
    version: u32,
    flags: u32,
    chunk: u64,
    part: u16,
    parts: u16,
    images: u32,
    table: Resource,
    xml: Resource,
}

impl Header {
    fn parse(bytes: &[u8]) -> Result<Header> {
        if &bytes[..SIGNATURE.len()] != SIGNATURE {
            return Err(Error::Damaged(
                "this is not a WIM: it does not start with MSWIM".to_string(),
            ));
        }
        let size = u32_at(bytes, 8) as usize;
        if size < HEADER_SIZE {
            return Err(Error::Unsupported(format!(
                "a WIM with a {size}-byte header (version 1.12 and older) is not read"
            )));
        }
        Ok(Header {
            version: u32_at(bytes, 0x0c),
            flags: u32_at(bytes, 0x10),
            chunk: u64::from(u32_at(bytes, 0x14)),
            part: u16_at(bytes, 0x28),
            parts: u16_at(bytes, 0x2a),
            images: u32_at(bytes, 0x2c),
            table: Resource::parse(&bytes[0x30..0x30 + RESOURCE_LEN]),
            xml: Resource::parse(&bytes[0x48..0x48 + RESOURCE_LEN]),
        })
    }

    fn codec(&self) -> Result<Codec> {
        if self.version == VERSION_SOLID || self.flags & HEADER_LZMS != 0 {
            return Err(Error::Unsupported(
                "this is a solid (ESD) WIM, whose members are folded together with LZMS"
                    .to_string(),
            ));
        }
        if self.version != VERSION_WINDOWS {
            return Err(Error::Unsupported(format!(
                "a WIM of version {:#x}",
                self.version
            )));
        }
        if self.flags & HEADER_COMPRESSED == 0 {
            return Ok(Codec::Store);
        }
        let codec = match self.flags & HEADER_METHODS {
            HEADER_XPRESS => Codec::Xpress,
            HEADER_LZX => Codec::Lzx,
            HEADER_LZMS => {
                return Err(Error::Unsupported(
                    "this WIM's streams are LZMS compressed".to_string(),
                ))
            }
            other => {
                return Err(Error::Unsupported(format!(
                    "WIM header flags {other:#x} do not name a compressor"
                )))
            }
        };
        if !codec.chunk_ok(self.chunk) || !self.chunk.is_power_of_two() {
            return Err(Error::Unsupported(format!("a {} chunk size", self.chunk)));
        }
        Ok(codec)
    }
}

/// One entry of the index, and the stream its bytes live in.
struct Member {
    hash: [u8; 20],
    /// Set when the member's bytes are known to be absent, so extraction can say why.
    missing: Option<String>,
}

/// Opens a WIM: read the header, the resource table, the XML image list and the first image.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let mut head = [0u8; HEADER_SIZE];
    read_exact_at(&mut file, 0, &mut head, length)?;
    let header = Header::parse(&head)?;

    if header.parts != 1 || header.part != 1 {
        return Err(Error::Unsupported(format!(
            "this is part {} of a {}-part WIM, and a member's data may continue into another part",
            header.part, header.parts
        )));
    }

    let codec = header.codec()?;
    let mut wim = Wim {
        file,
        length,
        codec,
        chunk: if header.chunk == 0 {
            // An uncompressed WIM still records a chunk size; nothing reads it, but keep the
            // arithmetic well-defined for a resource that turns out to be compressed anyway.
            0x8000
        } else {
            header.chunk
        },
        entries: Vec::new(),
        members: Vec::new(),
        resources: HashMap::new(),
        compressed_scratch: Vec::new(),
        decoded_scratch: Vec::new(),
        raw_scratch: Vec::new(),
    };

    let table = wim.unpack(&header.table, METADATA_LIMIT)?;
    let (entries, remainder) = table.as_chunks::<TABLE_ENTRY>();
    if !remainder.is_empty() {
        return Err(Error::Damaged(
            "the resource table is not a whole number of entries".to_string(),
        ));
    }
    let mut metadata = None;
    for entry in entries {
        let resource = Resource::parse(entry);
        let mut hash = [0u8; 20];
        hash.copy_from_slice(&entry[30..50]);
        if resource.is_metadata() && resource.is_solid() {
            return Err(Error::Unsupported(
                "an image's metadata is stored in a solid block".to_string(),
            ));
        }
        if resource.is_metadata() && metadata.is_none() {
            metadata = Some(resource);
        }
        wim.resources.insert(hash, resource);
    }

    let xml = wim.unpack(&header.xml, XML_LIMIT)?;
    let images = image_names(&xml);
    if !images.is_empty() && images.len() != header.images as usize {
        return Err(Error::Damaged(format!(
            "the header counts {} images but the XML names {}",
            header.images,
            images.len()
        )));
    }

    // A WIM with no images holds no metadata stream either; it is a valid, empty archive.
    if header.images == 0 {
        return Ok(Box::new(wim));
    }
    let metadata = metadata.ok_or_else(|| {
        Error::Damaged(format!(
            "the WIM has {} images but no metadata stream to list",
            header.images
        ))
    })?;
    let blob = wim.unpack(&metadata, METADATA_LIMIT)?;
    wim.image(&blob)?;

    Ok(Box::new(wim))
}

/// An opened WIM.
struct Wim {
    file: File,
    length: u64,
    codec: Codec,
    chunk: u64,
    entries: Vec<Entry>,
    members: Vec<Member>,
    resources: HashMap<[u8; 20], Resource>,
    compressed_scratch: Vec<u8>,
    decoded_scratch: Vec<u8>,
    raw_scratch: Vec<u8>,
}

impl Archive for Wim {
    fn format(&self) -> Format {
        Format::Wim
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if let Some(reason) = &member.missing {
            return Err(Error::Unsupported(reason.clone()));
        }
        let hash = member.hash;
        if hash == [0u8; 20] {
            return Ok(());
        }
        let resource = *self.resources.get(&hash).ok_or_else(|| {
            Error::Damaged(format!(
                "{} has no stream in the resource table",
                self.entries[index].name
            ))
        })?;

        // The hash is the only integrity check a WIM carries, and it is cheap to keep one while
        // the stream is decoded.
        let mut digest = Sha1::new();
        self.stream(&resource, 0, resource.unpack, Some(&mut digest), out)?;
        if digest.finalize()[..] != hash {
            return Err(Error::Damaged(format!(
                "{} does not match the SHA-1 the WIM records for it",
                self.entries[index].name
            )));
        }
        Ok(())
    }

    /// Chunks are compressed on their own, so a range only needs the chunks it touches.
    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if let Some(reason) = &member.missing {
            return Err(Error::Unsupported(reason.clone()));
        }
        let hash = member.hash;
        if hash == [0u8; 20] || offset >= self.entries[index].size {
            return Ok(());
        }
        let resource = *self.resources.get(&hash).ok_or_else(|| {
            Error::Damaged(format!(
                "{} has no stream in the resource table",
                self.entries[index].name
            ))
        })?;
        let want = (len as u64).min(resource.unpack - offset);
        self.stream(&resource, offset, want, None, out)
    }
}

impl Wim {
    /// Reads a whole resource into memory, for the table, the XML and the metadata.
    fn unpack(&mut self, resource: &Resource, limit: u64) -> Result<Vec<u8>> {
        if resource.unpack > limit {
            return Err(Error::Damaged(format!(
                "a stream of {} bytes is larger than this reader holds",
                resource.unpack
            )));
        }
        let mut bytes = Vec::with_capacity(resource.unpack as usize);
        self.stream(resource, 0, resource.unpack, None, &mut bytes)?;
        Ok(bytes)
    }

    /// Decodes `len` bytes of a stream, starting `start` bytes in, and writes them to `out`.
    fn stream(
        &mut self,
        resource: &Resource,
        start: u64,
        len: u64,
        mut digest: Option<&mut Sha1>,
        out: &mut dyn Write,
    ) -> Result<()> {
        if resource.is_solid() {
            return Err(Error::Unsupported(
                "this stream is stored in a solid block".to_string(),
            ));
        }
        if start
            .checked_add(len)
            .filter(|end| *end <= resource.unpack)
            .is_none()
        {
            return Err(Error::Damaged(
                "a stream is shorter than the member that points at it".to_string(),
            ));
        }
        if len == 0 {
            return Ok(());
        }

        if !resource.is_compressed() {
            if resource.pack < start + len {
                return Err(Error::Damaged(
                    "an uncompressed stream is shorter than it says".to_string(),
                ));
            }
            return self.copy_raw(resource.offset + start, len, &mut digest, out);
        }

        let chunk = self.chunk;
        let chunks = resource.unpack.div_ceil(chunk);
        // The table has one entry per chunk but the last: each entry is the end offset of its
        // chunk inside the stream's packed area, counted from the start of the chunk data.
        let entries = chunks - 1;
        let entry_size = if resource.unpack < 1 << 32 { 4 } else { 8 };
        let table = entries * entry_size;
        if table > resource.pack {
            return Err(Error::Damaged(
                "a stream's chunk table is larger than the stream".to_string(),
            ));
        }
        let packed = resource.pack - table;

        let first = start / chunk;
        let last = (start + len - 1) / chunk;
        // The entry before the first wanted chunk holds that chunk's start offset, so one extra
        // entry is read; the table starts at the stream's own offset.
        let from = first.saturating_sub(1);
        let count = (last.min(entries) - from) as usize;
        let mut offsets = vec![0u8; count * entry_size as usize];
        if !offsets.is_empty() {
            read_exact_at(
                &mut self.file,
                resource.offset + from * entry_size,
                &mut offsets,
                self.length,
            )?;
        }
        let end_of = |index: u64| -> Result<u64> {
            if index >= entries {
                return Ok(packed);
            }
            let at = ((index - from) as usize) * entry_size as usize;
            let value = if entry_size == 4 {
                u64::from(u32_at(&offsets, at))
            } else {
                u64_at(&offsets, at)
            };
            if value > packed {
                return Err(Error::Damaged(
                    "a stream's chunk table points past the stream".to_string(),
                ));
            }
            Ok(value)
        };

        let mut cursor = None;
        let file = &mut self.file;
        let length = self.length;
        let compressed = &mut self.compressed_scratch;
        let decoded = &mut self.decoded_scratch;
        let codec = self.codec;
        for index in first..=last {
            let begin = if index == 0 { 0 } else { end_of(index - 1)? };
            let end = end_of(index)?;
            if end < begin {
                return Err(Error::Damaged(
                    "a stream's chunk table does not climb".to_string(),
                ));
            }
            let packed_size = (end - begin) as usize;
            let unpacked = chunk.min(resource.unpack - index * chunk) as usize;

            // Which part of this chunk the caller asked for.
            let chunk_start = index * chunk;
            let from_chunk = (chunk_start.max(start) - chunk_start) as usize;
            let to_chunk =
                ((chunk_start + unpacked as u64).min(start + len) - chunk_start) as usize;
            if from_chunk >= to_chunk {
                continue;
            }

            compressed.resize(packed_size, 0);
            read_exact_at_cached(
                file,
                resource.offset + table + begin,
                &mut compressed[..packed_size],
                length,
                &mut cursor,
            )?;

            let piece: &[u8] = if packed_size == unpacked {
                // A chunk that did not shrink is stored rather than compressed.
                &compressed[from_chunk..to_chunk]
            } else {
                if decoded.len() < chunk as usize {
                    decoded.resize(chunk as usize, 0);
                }
                decode(codec, compressed.as_slice(), &mut decoded[..unpacked], chunk as usize)?;
                &decoded[from_chunk..to_chunk]
            };
            if let Some(digest) = digest.as_mut() {
                digest.update(piece);
            }
            out.write_all(piece)?;
        }
        Ok(())
    }

    /// Copies bytes straight out of the file, hashing and writing as it goes.
    fn copy_raw(
        &mut self,
        offset: u64,
        len: u64,
        digest: &mut Option<&mut Sha1>,
        out: &mut dyn Write,
    ) -> Result<()> {
        let file = &mut self.file;
        let buffer = &mut self.raw_scratch;
        if buffer.len() < 64 << 10 {
            buffer.resize(64 << 10, 0);
        }
        file.seek(SeekFrom::Start(offset))?;
        let mut remaining = len;
        while remaining > 0 {
            let take = remaining.min(buffer.len() as u64) as usize;
            let read = file.read(&mut buffer[..take])?;
            if read == 0 {
                return Err(Error::Damaged(
                    "the WIM ends before the stream it describes".to_string(),
                ));
            }
            if let Some(digest) = digest.as_mut() {
                digest.update(&buffer[..read]);
            }
            out.write_all(&buffer[..read])?;
            remaining -= read as u64;
        }
        Ok(())
    }

    /// Walks the directory entries of the first image, which follow the security descriptors.
    fn image(&mut self, blob: &[u8]) -> Result<()> {
        let start = metadata_start(blob)?;
        let root = dirent(blob, start)?;
        let offset = usize::try_from(root.subdir)
            .map_err(|_| Error::Damaged("a directory offset is not addressable".to_string()))?;
        if offset == 0 {
            return Ok(());
        }
        self.list(blob, offset, "", 0)
    }

    /// Lists one directory of the image, descending into its subdirectories.
    fn list(&mut self, blob: &[u8], offset: usize, prefix: &str, depth: usize) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(Error::Damaged(
                "the image's directory tree nests too deeply".to_string(),
            ));
        }
        let mut at = offset;
        loop {
            if at + 8 > blob.len() {
                return Err(Error::Damaged(
                    "a directory list runs past the metadata stream".to_string(),
                ));
            }
            let length = u64_at(blob, at);
            if length == 0 {
                return Ok(());
            }
            let record = dirent(blob, at)?;
            let next = at + length as usize;
            if next > blob.len() || next <= at {
                return Err(Error::Damaged(
                    "a directory entry runs past the metadata stream".to_string(),
                ));
            }

            // Alternative streams follow their directory entry in the same list.
            let mut after = next;
            let mut streams = Vec::with_capacity(record.streams as usize);
            for _ in 0..record.streams {
                if after + 0x26 > blob.len() {
                    return Err(Error::Damaged(
                        "an alternative stream entry runs past the metadata stream".to_string(),
                    ));
                }
                let length = u64_at(blob, after);
                if length < 0x26 || after + length as usize > blob.len() {
                    return Err(Error::Damaged(
                        "an alternative stream entry is shorter than it says".to_string(),
                    ));
                }
                let mut hash = [0u8; 20];
                hash.copy_from_slice(&blob[after + 0x10..after + 0x24]);
                let name = utf16(
                    &blob[after + 0x26..after + 0x26 + usize::from(u16_at(blob, after + 0x24))],
                );
                streams.push((name, hash));
                after += length as usize;
            }
            at = after;

            // The root of a 1.12-and-later image is an unnamed directory holding the real items, so
            // an empty name is a layer to step through rather than an entry to show.
            let is_directory = record.attributes & FILE_ATTRIBUTE_DIRECTORY != 0;
            if record.name.is_empty() {
                if is_directory && record.subdir != 0 {
                    let child = usize::try_from(record.subdir).map_err(|_| {
                        Error::Damaged("a directory offset is not addressable".to_string())
                    })?;
                    self.list(blob, child, prefix, depth + 1)?;
                }
                continue;
            }
            let path = if prefix.is_empty() {
                record.name
            } else {
                format!("{prefix}/{}", record.name)
            };

            let main = streams
                .iter()
                .find(|(name, _)| name.is_empty())
                .map(|(_, hash)| *hash)
                .unwrap_or(record.hash);
            self.push(
                &path,
                is_directory,
                main,
                record.attributes,
                record.modified,
            );

            for (name, hash) in streams.iter().filter(|(name, _)| !name.is_empty()) {
                self.push(
                    &format!("{path}:{name}"),
                    false,
                    *hash,
                    record.attributes,
                    record.modified,
                );
            }

            if is_directory && record.subdir != 0 {
                let child = usize::try_from(record.subdir).map_err(|_| {
                    Error::Damaged("a directory offset is not addressable".to_string())
                })?;
                self.list(blob, child, &path, depth + 1)?;
            }
        }
    }

    /// Adds one row, taking its size and method from the stream the hash names.
    fn push(
        &mut self,
        name: &str,
        is_directory: bool,
        hash: [u8; 20],
        attributes: u32,
        modified: Option<i64>,
    ) {
        let stream = self.resources.get(&hash).copied();
        let size = if is_directory {
            0
        } else {
            stream.map(|resource| resource.unpack).unwrap_or(0)
        };
        let compressed = stream.map(|resource| resource.pack).unwrap_or(0);
        let method = match stream {
            Some(resource) if resource.is_compressed() => self.codec.method(),
            _ => Method::Store,
        };
        let missing = if is_directory || hash == [0u8; 20] || stream.is_some() {
            None
        } else {
            Some(format!("{name} has no stream in the resource table"))
        };
        self.entries.push(Entry {
            index: self.entries.len(),
            name: name.to_string(),
            is_directory,
            size,
            compressed,
            crc32: 0,
            method,
            encrypted: false,
            modified,
            attributes,
        });
        self.members.push(Member { hash, missing });
    }
}

/// A directory entry, decoded from the image's metadata stream.
struct Dirent {
    attributes: u32,
    subdir: u64,
    modified: Option<i64>,
    hash: [u8; 20],
    name: String,
    streams: u16,
}

fn dirent(blob: &[u8], at: usize) -> Result<Dirent> {
    if at + DIRENT > blob.len() {
        return Err(Error::Damaged(
            "a directory entry runs past the metadata stream".to_string(),
        ));
    }
    let length = u64_at(blob, at);
    if length < DIRENT as u64 || at + length as usize > blob.len() {
        return Err(Error::Damaged(
            "a directory entry is shorter than it says".to_string(),
        ));
    }
    let name_length = usize::from(u16_at(blob, at + 0x64));
    let name_end = at + DIRENT + name_length;
    if name_length % 2 != 0 || name_end > blob.len() {
        return Err(Error::Damaged(
            "a directory entry's name runs past it".to_string(),
        ));
    }
    let mut hash = [0u8; 20];
    hash.copy_from_slice(&blob[at + 0x40..at + 0x54]);
    Ok(Dirent {
        attributes: u32_at(blob, at + 8),
        subdir: u64_at(blob, at + 0x10),
        modified: filetime(u64_at(blob, at + 0x38)),
        hash,
        name: utf16(&blob[at + DIRENT..name_end]),
        streams: u16_at(blob, at + 0x60),
    })
}

/// Where the directory entries start: after the security descriptor table.
fn metadata_start(blob: &[u8]) -> Result<usize> {
    if blob.len() < 8 {
        return Err(Error::Damaged(
            "the image metadata is too short to hold a table".to_string(),
        ));
    }
    let total = u64::from(u32_at(blob, 0));
    if total == 0 {
        return Ok(8);
    }
    if total > blob.len() as u64 {
        return Err(Error::Damaged(
            "the security descriptor table is longer than the metadata".to_string(),
        ));
    }
    Ok(((total as usize) + 7) & !7)
}

/// The names of the images the XML data describes, in order.
fn image_names(xml: &[u8]) -> Vec<String> {
    let text = utf16(xml);
    let text = text.trim_start_matches('\u{feff}');
    if text.is_empty() {
        return Vec::new();
    }

    let mut reader = quick_xml::Reader::from_str(text);
    let mut names = Vec::new();
    let mut current: Option<String> = None;
    let mut in_image = false;
    let mut in_name = false;
    loop {
        match reader.read_event() {
            Ok(Event::Start(element)) => match element.name().as_ref() {
                "IMAGE" => {
                    in_image = true;
                    current = Some(String::new());
                }
                "NAME" if in_image => in_name = true,
                _ => {}
            },
            Ok(Event::Text(text)) if in_name => {
                let raw = text.into_inner().into_owned();
                let decoded = quick_xml::escape::unescape(&raw)
                    .ok()
                    .map(|decoded| decoded.into_owned())
                    .unwrap_or_else(|| raw.clone());
                if let Some(name) = current.as_mut() {
                    name.push_str(&decoded);
                }
            }
            Ok(Event::End(element)) => match element.name().as_ref() {
                "NAME" => in_name = false,
                "IMAGE" => {
                    in_image = false;
                    in_name = false;
                    names.push(current.take().unwrap_or_default());
                }
                _ => {}
            },
            Ok(Event::Eof) | Err(_) => break,
            _ => {}
        }
    }
    names
}

/// Decodes one chunk with the archive's codec into `out`.
fn decode(codec: Codec, compressed: &[u8], out: &mut [u8], chunk: usize) -> Result<()> {
    match codec {
        Codec::Store => Err(Error::Damaged(
            "a stored stream holds a compressed chunk".to_string(),
        )),
        Codec::Xpress => ms_compress::decompress_xpress(compressed, out)
            .map_err(|error| Error::Damaged(format!("XPRESS: {error}"))),
        Codec::Lzx => ms_compress::lzx::decompress_lzx(compressed, out, chunk)
            .map_err(|error| Error::Damaged(format!("LZX: {error}"))),
    }
}

/// Windows FILETIME as Unix milliseconds.
fn filetime(value: u64) -> Option<i64> {
    if value == 0 {
        return None;
    }
    Some((value / 10_000) as i64 - FILETIME_EPOCH)
}

/// UTF-16LE, as every string inside a WIM is written.
fn utf16(bytes: &[u8]) -> String {
    let (pairs, _) = bytes.as_chunks::<2>();
    let units: Vec<u16> = pairs.iter().map(|pair| u16::from_le_bytes(*pair)).collect();
    String::from_utf16_lossy(&units)
        .trim_end_matches('\0')
        .to_string()
}

fn u16_at(bytes: &[u8], offset: usize) -> u16 {
    bytes
        .get(offset..offset + 2)
        .map(|slice| u16::from_le_bytes([slice[0], slice[1]]))
        .unwrap_or(0)
}

fn u32_at(bytes: &[u8], offset: usize) -> u32 {
    bytes
        .get(offset..offset + 4)
        .map(|slice| u32::from_le_bytes([slice[0], slice[1], slice[2], slice[3]]))
        .unwrap_or(0)
}

fn u64_at(bytes: &[u8], offset: usize) -> u64 {
    bytes
        .get(offset..offset + 8)
        .map(|slice| {
            let mut value = [0u8; 8];
            value.copy_from_slice(slice);
            u64::from_le_bytes(value)
        })
        .unwrap_or(0)
}

/// Reads `bytes.len()` bytes at `offset`, calling a file that ends early damaged.
fn read_exact_at(file: &mut File, offset: u64, bytes: &mut [u8], length: u64) -> Result<()> {
    let mut cursor = None;
    read_exact_at_cached(file, offset, bytes, length, &mut cursor)
}

/// Reads `bytes.len()` bytes at `offset`, keeping the file cursor across contiguous reads.
fn read_exact_at_cached(
    file: &mut File,
    offset: u64,
    bytes: &mut [u8],
    length: u64,
    cursor: &mut Option<u64>,
) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    if offset
        .checked_add(bytes.len() as u64)
        .filter(|end| *end <= length)
        .is_none()
    {
        return Err(Error::Damaged(
            "the WIM ends before the stream it describes".to_string(),
        ));
    }
    if *cursor != Some(offset) {
        file.seek(SeekFrom::Start(offset))?;
        *cursor = None;
    }
    let result = file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            Error::Damaged("the WIM ends before the stream it describes".to_string())
        }
        _ => Error::Io(error),
    });
    match result {
        Ok(()) => {
            *cursor = Some(offset + bytes.len() as u64);
            Ok(())
        }
        Err(error) => Err(error),
    }
}
