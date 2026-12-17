//! Android sparse disk images.
//!
//! An Android sparse image (`simg`) is a block device whose blocks are stored as chunks: a `RAW`
//! chunk holds literal blocks, a `FILL` chunk repeats a four-byte pattern over its blocks and a
//! `DONT_CARE` chunk expands to zeros. A `CRC32` chunk, when present, carries the checksum of the
//! expanded image.
//!
//! Like the other disk images in this crate, the honest reading of an `.simg` is its virtual disk:
//! one member called [`MEMBER`] whose bytes are what the block device would see. The chunk table
//! is kept in memory, so extraction resolves only the chunks under the requested range.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The one member a sparse image is exposed as.
pub const MEMBER: &str = "disk.raw";

/// `0xED26FF3A` stored little-endian.
const MAGIC: u32 = 0xED26_FF3A;
const HEADER_SIZE: u64 = 28;
const CHUNK_HEADER_SIZE: u64 = 12;

const CHUNK_RAW: u32 = 0xCAC1;
const CHUNK_FILL: u32 = 0xCAC2;
const CHUNK_DONT_CARE: u32 = 0xCAC3;
const CHUNK_CRC32: u32 = 0xCAC4;

/// A block size above this is far beyond any Android image and keeps the geometry arithmetic sane.
const BLOCK_LIMIT: u32 = 1 << 30;
/// How many chunks a header may promise before the file is called damaged.
const CHUNK_LIMIT: u64 = 1 << 26;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    head.starts_with(&MAGIC.to_le_bytes())
        .then_some(Format::Sparse)
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < HEADER_SIZE {
        return Err(Error::Damaged(format!(
            "the file is {length} bytes, too short for the {HEADER_SIZE}-byte Android sparse header"
        )));
    }

    let mut header = [0u8; HEADER_SIZE as usize];
    file.seek(SeekFrom::Start(0))?;
    file.read_exact(&mut header)?;

    let magic = read_u32(&header, 0);
    if magic != MAGIC {
        return Err(Error::Damaged(format!(
            "the Android sparse magic is {magic:#010x}, not {MAGIC:#010x}"
        )));
    }
    let major = read_u16(&header, 4);
    let minor = read_u16(&header, 6);
    if major != 1 {
        return Err(Error::Damaged(format!(
            "the Android sparse version is {major}.{minor}; only 1.x is readable"
        )));
    }
    let file_header = u64::from(read_u16(&header, 8));
    let chunk_header = u64::from(read_u16(&header, 10));
    if file_header != HEADER_SIZE {
        return Err(Error::Damaged(format!(
            "the Android sparse file header says it is {file_header} bytes, not {HEADER_SIZE}"
        )));
    }
    if chunk_header != CHUNK_HEADER_SIZE {
        return Err(Error::Damaged(format!(
            "the Android sparse chunk header says it is {chunk_header} bytes, not \
             {CHUNK_HEADER_SIZE}"
        )));
    }

    let block_size = read_u32(&header, 12);
    if block_size < 4 || block_size % 4 != 0 || block_size > BLOCK_LIMIT {
        return Err(Error::Damaged(format!(
            "the Android sparse block size is {block_size} bytes, not a sane multiple of 4"
        )));
    }
    let total_blocks = u64::from(read_u32(&header, 16));
    let total_chunks = u64::from(read_u32(&header, 20));
    let header_checksum = read_u32(&header, 24);

    let size = total_blocks
        .checked_mul(u64::from(block_size))
        .ok_or_else(|| Error::Damaged("the Android sparse disk size overflows".to_string()))?;
    if total_chunks > CHUNK_LIMIT {
        return Err(Error::Damaged(format!(
            "the Android sparse header claims {total_chunks} chunks"
        )));
    }
    let minimum = total_chunks
        .checked_mul(CHUNK_HEADER_SIZE)
        .and_then(|bytes| HEADER_SIZE.checked_add(bytes))
        .ok_or_else(|| {
            Error::Damaged("the Android sparse chunk table size overflows".to_string())
        })?;
    if minimum > length {
        return Err(Error::Damaged(format!(
            "the Android sparse header claims {total_chunks} chunks, which need {minimum} bytes, \
             past the end of the {length}-byte file"
        )));
    }

    let mut chunks = Vec::new();
    let mut at = HEADER_SIZE;
    let mut virtual_block = 0u64;
    let mut chunk_checksum = None;

    for index in 0..total_chunks {
        if length - at < CHUNK_HEADER_SIZE {
            return Err(Error::Damaged(format!(
                "the Android sparse chunk {index} header runs past the end of the file"
            )));
        }
        let mut chunk_header_bytes = [0u8; CHUNK_HEADER_SIZE as usize];
        file.seek(SeekFrom::Start(at))?;
        file.read_exact(&mut chunk_header_bytes)?;

        let kind = read_u32(&chunk_header_bytes, 0);
        let blocks = u64::from(read_u32(&chunk_header_bytes, 4));
        let total_size = u64::from(read_u32(&chunk_header_bytes, 8));
        let end = at.checked_add(total_size).ok_or_else(|| {
            Error::Damaged(format!("the Android sparse chunk {index} size overflows"))
        })?;
        if total_size < CHUNK_HEADER_SIZE || end > length {
            return Err(Error::Damaged(format!(
                "the Android sparse chunk {index} runs from {at} to {end}, outside the \
                 {length}-byte file"
            )));
        }

        match kind {
            CHUNK_RAW => {
                if blocks == 0 {
                    return Err(Error::Damaged(format!(
                        "the Android sparse raw chunk {index} holds no blocks"
                    )));
                }
                let data_size = blocks.checked_mul(u64::from(block_size)).ok_or_else(|| {
                    Error::Damaged(format!("the Android sparse raw chunk {index} overflows"))
                })?;
                if total_size != CHUNK_HEADER_SIZE + data_size {
                    return Err(Error::Damaged(format!(
                        "the Android sparse raw chunk {index} is {total_size} bytes, not \
                         {data_size} bytes of data plus its header"
                    )));
                }
                let start = virtual_block * u64::from(block_size);
                virtual_block = advance_blocks(virtual_block, blocks, total_blocks, index)?;
                chunks.push(Chunk {
                    virtual_start: start,
                    virtual_size: data_size,
                    kind: ChunkKind::Raw {
                        file_offset: at + CHUNK_HEADER_SIZE,
                    },
                });
            }
            CHUNK_FILL => {
                if blocks == 0 {
                    return Err(Error::Damaged(format!(
                        "the Android sparse fill chunk {index} holds no blocks"
                    )));
                }
                if total_size != CHUNK_HEADER_SIZE + 4 {
                    return Err(Error::Damaged(format!(
                        "the Android sparse fill chunk {index} is {total_size} bytes instead of 16"
                    )));
                }
                file.seek(SeekFrom::Start(at + CHUNK_HEADER_SIZE))?;
                let mut fill = [0u8; 4];
                file.read_exact(&mut fill)?;
                let start = virtual_block * u64::from(block_size);
                let virtual_size = blocks.checked_mul(u64::from(block_size)).ok_or_else(|| {
                    Error::Damaged(format!("the Android sparse fill chunk {index} overflows"))
                })?;
                virtual_block = advance_blocks(virtual_block, blocks, total_blocks, index)?;
                chunks.push(Chunk {
                    virtual_start: start,
                    virtual_size,
                    kind: ChunkKind::Fill(fill),
                });
            }
            CHUNK_DONT_CARE => {
                if blocks == 0 {
                    return Err(Error::Damaged(format!(
                        "the Android sparse don't-care chunk {index} holds no blocks"
                    )));
                }
                if total_size != CHUNK_HEADER_SIZE {
                    return Err(Error::Damaged(format!(
                        "the Android sparse don't-care chunk {index} carries data"
                    )));
                }
                let start = virtual_block * u64::from(block_size);
                let virtual_size = blocks.checked_mul(u64::from(block_size)).ok_or_else(|| {
                    Error::Damaged(format!(
                        "the Android sparse don't-care chunk {index} overflows"
                    ))
                })?;
                virtual_block = advance_blocks(virtual_block, blocks, total_blocks, index)?;
                chunks.push(Chunk {
                    virtual_start: start,
                    virtual_size,
                    kind: ChunkKind::Zero,
                });
            }
            CHUNK_CRC32 => {
                if blocks != 0 || total_size != CHUNK_HEADER_SIZE + 4 {
                    return Err(Error::Damaged(format!(
                        "the Android sparse CRC32 chunk {index} is malformed"
                    )));
                }
                if index + 1 != total_chunks {
                    return Err(Error::Damaged(format!(
                        "the Android sparse CRC32 chunk {index} is not the last chunk"
                    )));
                }
                if chunk_checksum.is_some() {
                    return Err(Error::Damaged(
                        "the Android sparse image carries two CRC32 chunks".to_string(),
                    ));
                }
                file.seek(SeekFrom::Start(at + CHUNK_HEADER_SIZE))?;
                let mut value = [0u8; 4];
                file.read_exact(&mut value)?;
                chunk_checksum = Some(u32::from_le_bytes(value));
            }
            other => {
                return Err(Error::Damaged(format!(
                    "the Android sparse chunk {index} has the unknown type {other:#010x}"
                )));
            }
        }
        at = end;
    }

    if virtual_block != total_blocks {
        return Err(Error::Damaged(format!(
            "the Android sparse chunks cover {virtual_block} blocks, but the header says \
             {total_blocks}"
        )));
    }

    let entry = Entry {
        index: 0,
        name: MEMBER.to_string(),
        is_directory: false,
        size,
        compressed: length,
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: None,
        attributes: 0,
    };

    Ok(Box::new(Sparse {
        file,
        length,
        entries: vec![entry],
        size,
        chunks,
        header_checksum,
        chunk_checksum,
    }))
}

fn advance_blocks(current: u64, blocks: u64, total: u64, index: u64) -> Result<u64> {
    let next = current.checked_add(blocks).ok_or_else(|| {
        Error::Damaged(format!(
            "the Android sparse chunk {index} block count overflows"
        ))
    })?;
    if next > total {
        return Err(Error::Damaged(format!(
            "the Android sparse chunk {index} reaches block {next}, past the {total} the header \
             declares"
        )));
    }
    Ok(next)
}

struct Chunk {
    virtual_start: u64,
    virtual_size: u64,
    kind: ChunkKind,
}

enum ChunkKind {
    Raw { file_offset: u64 },
    Fill([u8; 4]),
    Zero,
}

struct Sparse {
    file: File,
    length: u64,
    entries: Vec<Entry>,
    size: u64,
    chunks: Vec<Chunk>,
    header_checksum: u32,
    chunk_checksum: Option<u32>,
}

impl Archive for Sparse {
    fn format(&self) -> Format {
        Format::Sparse
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let mut hasher = (self.header_checksum != 0 || self.chunk_checksum.is_some())
            .then(crc32fast::Hasher::new);
        let size = self.size;
        self.copy(index, 0, size, out, hasher.as_mut())?;
        if let Some(hasher) = hasher {
            let computed = hasher.finalize();
            if self.header_checksum != 0 && computed != self.header_checksum {
                return Err(Error::Damaged(format!(
                    "the Android sparse header checksum is {:08x}, but the image is {computed:08x}",
                    self.header_checksum
                )));
            }
            if let Some(expected) = self.chunk_checksum {
                if computed != expected {
                    return Err(Error::Damaged(format!(
                        "the Android sparse CRC32 chunk says {expected:08x}, but the image is \
                         {computed:08x}"
                    )));
                }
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
        self.copy(index, offset, len as u64, out, None)
    }
}

impl Sparse {
    fn copy(
        &mut self,
        index: usize,
        offset: u64,
        len: u64,
        out: &mut dyn Write,
        mut hasher: Option<&mut crc32fast::Hasher>,
    ) -> Result<()> {
        if index != 0 {
            return Err(Error::Other(format!(
                "there is no entry {index} in this image"
            )));
        }
        if offset >= self.size || len == 0 {
            return Ok(());
        }
        let stop = offset.saturating_add(len).min(self.size);
        let mut buffer = vec![0u8; 64 * 1024];
        let mut at = offset;
        while at < stop {
            // Chunks partition the virtual image in order, so the last one starting at or before
            // `at` is the one that owns it.
            let position = self
                .chunks
                .partition_point(|chunk| chunk.virtual_start <= at);
            let Some(chunk) = position.checked_sub(1).and_then(|i| self.chunks.get(i)) else {
                return Err(Error::Damaged(format!(
                    "the Android sparse image has no chunk covering offset {at}"
                )));
            };
            let within = at - chunk.virtual_start;
            if within >= chunk.virtual_size {
                return Err(Error::Damaged(format!(
                    "the Android sparse chunk at {} does not cover offset {at}",
                    chunk.virtual_start
                )));
            }
            let room = (chunk.virtual_size - within)
                .min(stop - at)
                .min(buffer.len() as u64);
            let want = usize::try_from(room).expect("bounded");

            match &chunk.kind {
                ChunkKind::Raw { file_offset } => {
                    let file_at = file_offset.checked_add(within).ok_or_else(|| {
                        Error::Damaged("the Android sparse raw chunk offset overflows".to_string())
                    })?;
                    if file_at
                        .checked_add(room)
                        .is_none_or(|end| end > self.length)
                    {
                        return Err(Error::Damaged(format!(
                            "the Android sparse raw chunk at {file_at} runs past the end of the \
                             file"
                        )));
                    }
                    self.file.seek(SeekFrom::Start(file_at))?;
                    self.file.read_exact(&mut buffer[..want]).map_err(|error| {
                        Error::Damaged(format!(
                            "the Android sparse raw chunk could not be read: {error}"
                        ))
                    })?;
                }
                ChunkKind::Fill(pattern) => {
                    for (i, byte) in buffer[..want].iter_mut().enumerate() {
                        let phase = ((within + i as u64) % 4) as usize;
                        *byte = pattern[phase];
                    }
                }
                ChunkKind::Zero => buffer[..want].fill(0),
            }

            out.write_all(&buffer[..want])?;
            if let Some(hasher) = hasher.as_deref_mut() {
                hasher.update(&buffer[..want]);
            }
            at += want as u64;
        }
        Ok(())
    }
}

fn read_u16(bytes: &[u8], offset: usize) -> u16 {
    u16::from_le_bytes([bytes[offset], bytes[offset + 1]])
}

fn read_u32(bytes: &[u8], offset: usize) -> u32 {
    u32::from_le_bytes([
        bytes[offset],
        bytes[offset + 1],
        bytes[offset + 2],
        bytes[offset + 3],
    ])
}
