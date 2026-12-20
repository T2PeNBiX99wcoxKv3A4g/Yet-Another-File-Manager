//! CAB: a cabinet of folders, each folded across several compression blocks.
//!
//! The reader walks the cabinet header, its folders and its data blocks; MSZIP is an ordinary
//! deflate stream per block (carried on across blocks by the previous block's last 32 KiB), while
//! LZX keeps its whole decoder state per folder. Quantum blocks are named but not decoded yet.
//!
//! A folder is one stream: every block of it belongs to the members that overlap it, and a member
//! is a slice of the concatenated output. Extraction therefore walks the folder from its start and
//! drops what comes before the member; a stored folder is the exception, because its blocks can be
//! added up without reading them.
//!
//! Cabinets that are one part of a multi-cabinet set are refused for now: a member may continue
//! into a file this reader never sees. Names are decoded with the same code page fallback the LHA
//! reader uses, because a cabinet does not record which one its writer had.
//!
//! Every data block carries a checksum, and it is checked. The sum is an XOR of the block's four
//! byte words, with a trailing partial word assembled most significant byte first — the odd half of
//! the format, and the reason a block whose length is a multiple of four can hide a wrong reading.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use ms_compress::zlib::{Inflate, InflateFlush, Status};

use super::lzh::{decode_name, dos_time};
use super::{Archive, Entry, Method, OpenOptions};
use crate::codec::lzx;
use crate::error::{Error, Result};
use crate::format::Format;

/// The cabinet signature.
const SIGNATURE: &[u8; 4] = b"MSCF";
/// The fixed part of a cabinet header.
const HEADER_LEN: usize = 36;
/// A fixed folder entry, before the cabinet's own reserved bytes.
const FOLDER_LEN: usize = 8;
/// A fixed file entry, before the name that follows it.
const FILE_LEN: usize = 16;
/// A fixed data block header, before the reserved bytes.
const BLOCK_LEN: usize = 8;
/// `CFHEADER.flags`: the cabinet continues another, or continues in another.
const FLAG_PREVIOUS: u16 = 0x0001;
const FLAG_NEXT: u16 = 0x0002;
/// `CFHEADER.flags`: the header and folder entries carry reserved bytes.
const FLAG_RESERVE: u16 = 0x0004;
/// How much history MSZIP carries from one block to the next.
const MSZIP_HISTORY: usize = 32 * 1024;

/// Opens a cabinet and indexes its folders, blocks and members.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let header = read_exact_at(&mut file, 0, HEADER_LEN, length)?;
    if &header[..4] != SIGNATURE {
        return Err(Error::Damaged(
            "this is not a cabinet: it does not start with MSCF".to_string(),
        ));
    }

    let folder_count = read_u16(&header, 26).unwrap_or(0);
    let file_count = read_u16(&header, 28).unwrap_or(0);
    let flags = read_u16(&header, 30).unwrap_or(0);
    let first_file = u64::from(read_u32(&header, 16).unwrap_or(0));

    // Every cabinet records its own size, which is the cheapest way to tell a real one from a file
    // that merely starts with the signature.
    let cabinet_size = u64::from(read_u32(&header, 8).unwrap_or(0));
    if cabinet_size > length {
        return Err(Error::Damaged(format!(
            "the cabinet says it is {cabinet_size} bytes but the file is only {length}"
        )));
    }

    if flags & (FLAG_PREVIOUS | FLAG_NEXT) != 0 {
        return Err(Error::Unsupported(
            "this cabinet is one part of a multi-cabinet set; a member can continue into a file \
             this reader does not follow"
                .to_string(),
        ));
    }

    // The reserve sizes come before the folders and set how wide their reserved areas are.
    let mut cursor = HEADER_LEN as u64;
    let mut reserve_folder = 0usize;
    let mut reserve_data = 0usize;
    if flags & FLAG_RESERVE != 0 {
        let reserved = read_exact_at(&mut file, cursor, 4, length)?;
        let header_reserve = usize::from(read_u16(&reserved, 0).unwrap_or(0));
        reserve_folder = usize::from(reserved[2]);
        reserve_data = usize::from(reserved[3]);
        cursor += 4 + header_reserve as u64;
    }

    let mut folders = Vec::with_capacity(usize::from(folder_count));
    for _ in 0..folder_count {
        let entry = read_exact_at(&mut file, cursor, FOLDER_LEN + reserve_folder, length)?;
        let start = u64::from(read_u32(&entry, 0).unwrap_or(0));
        let blocks = read_u16(&entry, 4).unwrap_or(0);
        let compression = read_u16(&entry, 6).unwrap_or(0);
        folders.push(Folder {
            compression: Compressor::read(compression)?,
            blocks: index_blocks(&mut file, start, blocks, reserve_data, length)?,
            state: FolderState::new(),
        });
        cursor += (FOLDER_LEN + reserve_folder) as u64;
    }

    let mut entries = Vec::with_capacity(usize::from(file_count));
    let mut members = Vec::with_capacity(usize::from(file_count));
    cursor = first_file;
    for index in 0..file_count {
        let entry = read_exact_at(&mut file, cursor, FILE_LEN, length)?;
        let size = u64::from(read_u32(&entry, 0).unwrap_or(0));
        let offset = u64::from(read_u32(&entry, 4).unwrap_or(0));
        let folder = usize::from(read_u16(&entry, 8).unwrap_or(0));
        let date = read_u16(&entry, 10).unwrap_or(0);
        let time = read_u16(&entry, 12).unwrap_or(0);
        let attributes = u32::from(read_u16(&entry, 14).unwrap_or(0));

        let raw_name = read_string(&mut file, cursor + FILE_LEN as u64, length)?;
        cursor += (FILE_LEN + raw_name.len() + 1) as u64;

        let name = decode_name(&raw_name, options.codepage)
            .replace('\\', "/")
            .trim_start_matches('/')
            .to_string();
        if name.is_empty() {
            return Err(Error::Damaged(format!("cabinet member {index} has no name")));
        }
        if folder >= folders.len() {
            return Err(Error::Damaged(format!(
                "{name} says it lives in folder {folder}, which this cabinet does not have"
            )));
        }

        let is_directory = attributes & 0x10 != 0 || name.ends_with('/');
        let size = if is_directory { 0 } else { size };
        entries.push(Entry {
            index: entries.len(),
            name,
            is_directory,
            size,
            compressed: size,
            crc32: 0,
            method: folders[folder].compression.method(),
            encrypted: false,
            modified: dos_time(time, date),
            attributes,
        });
        members.push(Member {
            folder,
            offset,
            size,
        });
    }

    Ok(Box::new(Cabinet {
        file,
        length,
        entries,
        members,
        folders,
    }))
}

/// How a folder's blocks were folded.
#[derive(Clone, Copy)]
enum Compressor {
    None,
    Mszip,
    Lzx(u8),
    Quantum(u8),
}

impl Compressor {
    /// Reads the low four bits of `CFOLDER.typeCompress`; the window, for LZX, is in the next five.
    fn read(compression: u16) -> Result<Self> {
        Ok(match compression & 0x000f {
            0 => Self::None,
            1 => Self::Mszip,
            2 => Self::Quantum(((compression >> 4) & 0x000f) as u8),
            3 => Self::Lzx(((compression >> 8) & 0x001f) as u8),
            other => return Err(Error::Unsupported(format!("cabinet compression type {other}"))),
        })
    }

    fn method(self) -> Method {
        match self {
            Self::None => Method::Store,
            // MSZIP is deflate, one stream per block.
            Self::Mszip => Method::Deflate,
            Self::Lzx(_) => Method::Lzx,
            Self::Quantum(_) => Method::Unknown(2),
        }
    }
}

/// One data block, as the folder's block chain describes it.
#[derive(Clone, Copy)]
struct Block {
    /// Where the block starts, at its checksum field.
    header: u64,
    /// Width of the block's reserved area, which the checksum covers.
    reserve: usize,
    compressed: usize,
    unpacked: usize,
    checksum: u32,
}

struct Folder {
    compression: Compressor,
    blocks: Vec<Block>,
    state: FolderState,
}

/// A folder's retained decode cursor, so sequential members continue instead of restarting.
struct FolderState {
    decoder: Option<Decoder>,
    /// The next block the cursor has not decoded yet.
    next_block: usize,
    /// Bytes of the folder stream consumed before the next output byte.
    position: u64,
    /// Folder-stream position at which `buffer` begins.
    buffer_start: u64,
    /// How much of `buffer` has already been consumed.
    buffer_at: usize,
    /// The currently decoded block, retained across calls.
    buffer: Vec<u8>,
    /// Scratch for the compressed block's checksummed payload.
    raw: Vec<u8>,
}

impl FolderState {
    fn new() -> Self {
        Self {
            decoder: None,
            next_block: 0,
            position: 0,
            buffer_start: 0,
            buffer_at: 0,
            buffer: Vec::new(),
            raw: Vec::new(),
        }
    }

    /// Drops decoder state so the next read restarts at the folder's first block.
    fn invalidate(&mut self) {
        self.decoder = None;
        self.next_block = 0;
        self.position = 0;
        self.buffer_start = 0;
        self.buffer_at = 0;
        self.buffer.clear();
    }
}

/// One folder's streaming decoder state.
enum Decoder {
    Mszip(Mszip),
    Lzx(lzx::Frames),
}

struct Member {
    folder: usize,
    offset: u64,
    size: u64,
}

/// An opened cabinet.
struct Cabinet {
    file: File,
    length: u64,
    entries: Vec<Entry>,
    members: Vec<Member>,
    folders: Vec<Folder>,
}

impl Archive for Cabinet {
    fn format(&self) -> Format {
        Format::Cab
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let (folder, offset, size) = self.span(index)?;
        self.copy(folder, offset, size, out)
    }

    /// A folder is one stream, so the range is reached by decoding what precedes it; the bytes
    /// after the range are never decompressed.
    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let (folder, start, size) = self.span(index)?;
        if offset >= size {
            return Ok(());
        }
        self.copy(folder, start + offset, (len as u64).min(size - offset), out)
    }
}

impl Cabinet {
    /// The folder, offset and size of one member, copied out so the file can be borrowed next.
    fn span(&self, index: usize) -> Result<(usize, u64, u64)> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this archive")))?;
        Ok((member.folder, member.offset, member.size))
    }

    /// Writes `len` bytes of a folder, starting `start` bytes into its decompressed stream.
    fn copy(&mut self, folder: usize, start: u64, len: u64, out: &mut dyn Write) -> Result<()> {
        if len == 0 {
            return Ok(());
        }
        // The folders and the file handle are separate fields, so a folder can be read while the
        // handle stays borrowed.
        let file = &mut self.file;
        let length = self.length;
        let entry = self.folders.get_mut(folder).ok_or_else(|| {
            Error::Damaged(format!(
                "a member points at folder {folder}, which is missing"
            ))
        })?;

        if let Compressor::None = entry.compression {
            // Stored folders need no decoding, so the block holding the range is found by adding
            // up the sizes in front of it.
            let mut skip = start;
            let mut remaining = len;
            for index in 0..entry.blocks.len() {
                let block = entry.blocks[index];
                let size = block.unpacked as u64;
                if skip >= size {
                    skip -= size;
                    continue;
                }
                if remaining == 0 {
                    break;
                }
                let payload_start = read_block_into(file, &block, length, &mut entry.state.raw)?;
                let data = &entry.state.raw[payload_start..];
                let from = skip as usize;
                skip = 0;
                if from >= data.len() {
                    continue;
                }
                let take = (remaining.min(size - from as u64) as usize).min(data.len() - from);
                out.write_all(&data[from..from + take])?;
                remaining -= take as u64;
            }
            if remaining != 0 {
                return Err(Error::Damaged(format!(
                    "folder {folder} ends {remaining} bytes before the member does"
                )));
            }
            return Ok(());
        }

        if let Compressor::Quantum(level) = entry.compression {
            return Err(Error::Unsupported(format!(
                "the Quantum compressor (level {level}) is not implemented, so this cabinet \
                 folder cannot be read"
            )));
        }

        // Reuse the folder's decoded cursor when the request moves forward. A request inside the
        // retained block can rewind to its start; anything earlier restarts at block zero.
        let buffer_end = entry.state.buffer_start + entry.state.buffer.len() as u64;
        let within_buffer = !entry.state.buffer.is_empty()
            && start >= entry.state.buffer_start
            && start <= buffer_end;
        if within_buffer {
            entry.state.buffer_at = (start - entry.state.buffer_start) as usize;
            entry.state.position = start;
        } else if start < entry.state.position {
            entry.state.invalidate();
        }

        let mut skip = start.saturating_sub(entry.state.position);
        let mut remaining = len;
        while skip > 0 || remaining > 0 {
            if entry.state.buffer_at >= entry.state.buffer.len() {
                if entry.state.next_block >= entry.blocks.len() {
                    return Err(Error::Damaged(format!(
                        "folder {folder} ends {remaining} bytes before the member does"
                    )));
                }
                entry.decode_next(file, length)?;
                continue;
            }
            let available = (entry.state.buffer.len() - entry.state.buffer_at) as u64;
            if skip > 0 {
                let drop = skip.min(available) as usize;
                entry.state.buffer_at += drop;
                entry.state.position += drop as u64;
                skip -= drop as u64;
                continue;
            }
            let take = remaining.min(available) as usize;
            out.write_all(&entry.state.buffer[entry.state.buffer_at..entry.state.buffer_at + take])?;
            entry.state.buffer_at += take;
            entry.state.position += take as u64;
            remaining -= take as u64;
        }
        Ok(())
    }
}

impl Folder {
    /// Decodes the folder's next block into its retained buffer.
    fn decode_next(&mut self, file: &mut File, length: u64) -> Result<()> {
        let block = self.blocks[self.state.next_block];
        let compression = self.compression;
        let state = &mut self.state;
        let payload_start = match read_block_into(file, &block, length, &mut state.raw) {
            Ok(start) => start,
            Err(error) => {
                state.invalidate();
                return Err(error);
            }
        };

        let FolderState {
            decoder,
            buffer,
            raw,
            next_block,
            ..
        } = state;
        if decoder.is_none() {
            *decoder = Some(match compression {
                Compressor::Mszip => Decoder::Mszip(Mszip::new()),
                Compressor::Lzx(window) => Decoder::Lzx(lzx::Frames::new(window)?),
                Compressor::Quantum(level) => {
                    return Err(Error::Unsupported(format!(
                        "the Quantum compressor (level {level}) is not implemented, so this \
                         cabinet folder cannot be read"
                    )))
                }
                Compressor::None => unreachable!("stored folders do not decode blocks"),
            });
        }

        let payload = &raw[payload_start..];
        let result = match decoder.as_mut().expect("a decoder was installed") {
            Decoder::Mszip(mszip) => mszip.block(payload, block.unpacked, buffer),
            Decoder::Lzx(lzx) => {
                buffer.resize(block.unpacked, 0);
                lzx.frame(payload, buffer)
            }
        };
        if let Err(error) = result {
            state.invalidate();
            return Err(error);
        }
        state.buffer_start = state.position;
        state.buffer_at = 0;
        state.next_block = *next_block + 1;
        Ok(())
    }
}

/// MSZIP: deflate, one stream per block, primed with the previous block's last 32 KiB.
struct Mszip {
    inflate: Inflate,
    history: Vec<u8>,
}

impl Mszip {
    fn new() -> Self {
        Self {
            inflate: Inflate::new(false, 15),
            history: Vec::new(),
        }
    }

    /// Decodes one block, which must start with the `CK` signature MSZIP gives it.
    fn block(&mut self, data: &[u8], unpacked: usize, out: &mut Vec<u8>) -> Result<()> {
        if data.len() < 2 || &data[..2] != b"CK" {
            return Err(Error::Damaged(
                "an MSZIP block does not start with its CK signature".to_string(),
            ));
        }
        let payload = &data[2..];

        self.inflate.reset(false);
        if !self.history.is_empty() {
            self.inflate
                .set_dictionary(&self.history)
                .map_err(|error| Error::Damaged(format!("MSZIP dictionary: {error:?}")))?;
        }

        out.resize(unpacked, 0);
        let mut written = 0usize;
        let mut consumed = 0usize;
        loop {
            let before_in = self.inflate.total_in();
            let before_out = self.inflate.total_out();
            let status = self
                .inflate
                .decompress(
                    &payload[consumed..],
                    &mut out[written..],
                    InflateFlush::Finish,
                )
                .map_err(|error| Error::Damaged(format!("MSZIP: {error:?}")))?;
            let read = (self.inflate.total_in() - before_in) as usize;
            written += (self.inflate.total_out() - before_out) as usize;
            consumed += read;

            if let Status::StreamEnd = status {
                break;
            }
            if read == 0 && (self.inflate.total_out() - before_out) == 0 {
                return Err(Error::Damaged(
                    "an MSZIP block stops before its stream does".to_string(),
                ));
            }
        }

        if written != unpacked {
            return Err(Error::Damaged(format!(
                "an MSZIP block expands to {written} bytes, not {unpacked}"
            )));
        }

        // The next block may point back into this one.
        if out.len() >= MSZIP_HISTORY {
            self.history.clear();
            self.history
                .extend_from_slice(&out[out.len() - MSZIP_HISTORY..]);
        } else {
            let keep = MSZIP_HISTORY - out.len();
            if self.history.len() > keep {
                let drop = self.history.len() - keep;
                self.history.copy_within(drop.., 0);
                self.history.truncate(keep);
            }
            self.history.extend_from_slice(out);
        }
        Ok(())
    }
}

/// Walks a folder's block chain, recording where each block's bytes are.
fn index_blocks(
    file: &mut File,
    start: u64,
    count: u16,
    reserve: usize,
    length: u64,
) -> Result<Vec<Block>> {
    let mut blocks = Vec::with_capacity(usize::from(count));
    let mut cursor = start;
    for _ in 0..count {
        let header = read_exact_at(file, cursor, BLOCK_LEN + reserve, length)?;
        let checksum = read_u32(&header, 0).unwrap_or(0);
        let compressed = usize::from(read_u16(&header, 4).unwrap_or(0));
        let unpacked = usize::from(read_u16(&header, 6).unwrap_or(0));
        blocks.push(Block {
            header: cursor,
            reserve,
            compressed,
            unpacked,
            checksum,
        });
        cursor += (BLOCK_LEN + reserve + compressed) as u64;
    }
    Ok(blocks)
}

/// Reads one block's compressed bytes into `buffer`, checking the XOR checksum it carries, and
/// returns where the payload begins inside the buffer.
fn read_block_into(
    file: &mut File,
    block: &Block,
    length: u64,
    buffer: &mut Vec<u8>,
) -> Result<usize> {
    // The checksum covers everything after its own field: the two size words, the reserved bytes
    // and the compressed data.
    let payload_start = 4 + block.reserve;
    let total = payload_start + block.compressed;
    buffer.resize(total, 0);
    read_exact_at_into(file, block.header + 4, buffer, length)?;
    let computed = checksum(buffer);
    if computed != block.checksum {
        return Err(Error::Damaged(format!(
            "the cabinet block at {} is checksummed {computed:08x} but claims {:08x}",
            block.header, block.checksum
        )));
    }
    Ok(payload_start)
}

/// The cabinet's checksum: every four bytes XORed together, with the tail handled the way cabinet
/// writers do — whole words little endian, then a trailing partial word assembled most significant
/// byte first.
fn checksum(bytes: &[u8]) -> u32 {
    let mut sum = 0u32;
    let (words, rest) = bytes.as_chunks::<4>();
    for word in words {
        sum ^= u32::from_le_bytes(*word);
    }
    if !rest.is_empty() {
        let mut tail = 0u32;
        for byte in rest {
            tail = (tail << 8) | u32::from(*byte);
        }
        sum ^= tail;
    }
    sum
}

/// Reads exactly `len` bytes at `offset`, or says where the file ran out.
fn read_exact_at(file: &mut File, offset: u64, len: usize, length: u64) -> Result<Vec<u8>> {
    let mut buffer = vec![0u8; len];
    read_exact_at_into(file, offset, &mut buffer, length)?;
    Ok(buffer)
}

/// Reads into an existing buffer at `offset`, or says where the file ran out.
fn read_exact_at_into(
    file: &mut File,
    offset: u64,
    buffer: &mut [u8],
    length: u64,
) -> Result<()> {
    if offset.saturating_add(buffer.len() as u64) > length {
        return Err(Error::Damaged(format!(
            "the cabinet ends at {length} bytes, before the {} bytes it points at ({offset})",
            buffer.len()
        )));
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(buffer)?;
    Ok(())
}

/// Reads a NUL-terminated string, which is how every cabinet name is stored.
fn read_string(file: &mut File, offset: u64, length: u64) -> Result<Vec<u8>> {
    let mut bytes = Vec::new();
    let mut at = offset;
    let mut chunk = [0u8; 256];
    file.seek(SeekFrom::Start(offset))?;
    while at < length {
        let want = (length - at).min(chunk.len() as u64) as usize;
        let read = file.read(&mut chunk[..want])?;
        if read == 0 {
            break;
        }
        if let Some(end) = chunk[..read].iter().position(|byte| *byte == 0) {
            bytes.extend_from_slice(&chunk[..end]);
            return Ok(bytes);
        }
        bytes.extend_from_slice(&chunk[..read]);
        at += read as u64;
    }
    Err(Error::Damaged(
        "a cabinet member's name runs to the end of the file".to_string(),
    ))
}

fn read_u16(bytes: &[u8], offset: usize) -> Option<u16> {
    let slice = bytes.get(offset..offset + 2)?;
    Some(u16::from_le_bytes([slice[0], slice[1]]))
}

fn read_u32(bytes: &[u8], offset: usize) -> Option<u32> {
    let slice = bytes.get(offset..offset + 4)?;
    Some(u32::from_le_bytes([slice[0], slice[1], slice[2], slice[3]]))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_block_checksum_xors_four_byte_words() {
        assert_eq!(checksum(&[1, 0, 0, 0, 2, 0, 0, 0]), 3);
        assert_eq!(checksum(&[0, 1, 0, 0]), 0x100);
        // A trailing partial word comes out most significant byte first.
        assert_eq!(checksum(&[1, 2, 3]), 0x010203);
        assert_eq!(checksum(&[0, 0, 0, 0, 0xe1, 0xdc, 0x4e]), 0xe1dc4e);
    }
}
