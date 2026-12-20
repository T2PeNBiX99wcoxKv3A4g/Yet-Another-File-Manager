//! LZ4 frame streams: `.lz4` and the `.tar.lz4` container.
//!
//! The frame wrapper is written here, over a small LZ4 block decoder and xxHash-32, because no
//! borrowed crate is needed for a stream this compact and the reader has to stay inside the
//! no-new-dependencies rule. Blocks are decoded one at a time into a bounded buffer, so a large
//! stream never has to fit in memory.

use std::io::{self, BufReader, Read};

use super::{Reader, BUFFER};
use crate::error::{Error, Result};

/// The standard frame magic, little endian: `04 22 4D 18`.
const MAGIC: u32 = 0x184D_2204;
/// The legacy frame magic, which has no frame descriptor and is not supported.
const LEGACY_MAGIC: u32 = 0x184C_2102;
/// Skippable frames are `0x184D2A50` through `0x184D2A5F`; masking the low nibble names the set.
const SKIPPABLE_BASE: u32 = 0x184D_2A50;
/// The largest block a frame may ask for, and the size of the dictionary window in linked mode.
const MAX_BLOCK: usize = 4 * 1024 * 1024;
const WINDOW: usize = 64 * 1024;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    let input: Reader = Box::new(BufReader::with_capacity(BUFFER, input));
    let mut reader = FrameReader::new(input);
    // A missing or malformed first frame should be a container error, not a surprise mid-read.
    reader.begin().map_err(stream_error)?;
    Ok(Box::new(reader))
}

/// Maps a header failure into the archive error the rest of the engine expects.
fn stream_error(error: io::Error) -> Error {
    match error.kind() {
        io::ErrorKind::InvalidData | io::ErrorKind::UnexpectedEof => {
            Error::Damaged(error.to_string())
        }
        io::ErrorKind::Unsupported => Error::Unsupported(error.to_string()),
        _ => Error::Io(error),
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum State {
    /// Between frames: the next four bytes are a magic number, or the stream is over.
    Frame,
    /// Inside a frame: block headers and data until the zero end mark.
    Blocks,
}

struct FrameReader {
    input: Reader,
    state: State,
    finished: bool,
    block_max: usize,
    independent: bool,
    block_checksum: bool,
    content_checksum: bool,
    content_size: Option<u64>,
    frame_hash: Xxh32,
    decoded_total: u64,
    /// The last 64 KiB of decoded bytes, kept only for frames with linked blocks.
    history: Vec<u8>,
    /// Raw bytes of the block currently being read.
    raw: Vec<u8>,
    /// Decoded bytes of the block currently being handed out.
    out: Vec<u8>,
    out_at: usize,
}

impl FrameReader {
    fn new(input: Reader) -> Self {
        Self {
            input,
            state: State::Frame,
            finished: false,
            block_max: 0,
            independent: true,
            block_checksum: false,
            content_checksum: false,
            content_size: None,
            frame_hash: Xxh32::new(0),
            decoded_total: 0,
            history: Vec::new(),
            raw: Vec::new(),
            out: Vec::new(),
            out_at: 0,
        }
    }

    /// Reads the first frame header (skipping any leading skippable frames) so it can be validated.
    fn begin(&mut self) -> io::Result<()> {
        loop {
            let Some(magic) = self.magic()? else {
                return Err(damaged("lz4: the stream is empty"));
            };
            if magic == MAGIC {
                return self.read_descriptor();
            }
            if skippable(magic) {
                self.skip_skippable()?;
                continue;
            }
            if magic == LEGACY_MAGIC {
                return Err(io::Error::new(
                    io::ErrorKind::Unsupported,
                    "lz4: legacy frames are not supported",
                ));
            }
            return Err(damaged("lz4: the frame magic is missing"));
        }
    }

    /// Reads the next four magic bytes, or `None` at a clean end between frames.
    fn magic(&mut self) -> io::Result<Option<u32>> {
        let mut bytes = [0u8; 4];
        let got = fill(&mut *self.input, &mut bytes)?;
        if got == 0 {
            return Ok(None);
        }
        if got < bytes.len() {
            return Err(damaged("lz4: the stream ends inside a frame magic"));
        }
        Ok(Some(u32::from_le_bytes(bytes)))
    }

    fn read_descriptor(&mut self) -> io::Result<()> {
        let mut flags = [0u8; 2];
        exact(&mut *self.input, &mut flags, "a frame descriptor")?;
        let (flg, bd) = (flags[0], flags[1]);
        if flg >> 6 != 1 {
            return Err(damaged("lz4: the frame descriptor has an unknown version"));
        }
        if flg & 0x02 != 0 {
            return Err(damaged("lz4: a reserved descriptor bit is set"));
        }
        if bd & 0x8F != 0 {
            return Err(damaged("lz4: a reserved block descriptor bit is set"));
        }
        let block_max = match (bd >> 4) & 0x07 {
            4 => 64 * 1024,
            5 => 256 * 1024,
            6 => 1024 * 1024,
            7 => 4 * 1024 * 1024,
            other => {
                return Err(damaged(&format!(
                    "lz4: the block maximum code {other} is not defined"
                )))
            }
        };

        self.block_max = block_max;
        self.independent = flg & 0x20 != 0;
        self.block_checksum = flg & 0x10 != 0;
        let has_size = flg & 0x08 != 0;
        self.content_checksum = flg & 0x04 != 0;
        let has_dict = flg & 0x01 != 0;

        // The descriptor bytes are what the header checksum covers, optional fields included.
        let mut descriptor = Vec::with_capacity(14);
        descriptor.extend_from_slice(&flags);
        self.content_size = if has_size {
            let mut bytes = [0u8; 8];
            exact(&mut *self.input, &mut bytes, "a content size")?;
            descriptor.extend_from_slice(&bytes);
            Some(u64::from_le_bytes(bytes))
        } else {
            None
        };
        let mut dictionary = 0u32;
        if has_dict {
            let mut bytes = [0u8; 4];
            exact(&mut *self.input, &mut bytes, "a dictionary id")?;
            descriptor.extend_from_slice(&bytes);
            dictionary = u32::from_le_bytes(bytes);
        }

        let mut hc = [0u8; 1];
        exact(&mut *self.input, &mut hc, "a frame header checksum")?;
        let expected = ((hash32(&descriptor) >> 8) & 0xFF) as u8;
        if hc[0] != expected {
            return Err(damaged("lz4: the frame header checksum does not match"));
        }
        if has_dict && dictionary != 0 {
            return Err(io::Error::new(
                io::ErrorKind::Unsupported,
                "lz4: frames using a dictionary are not supported",
            ));
        }

        self.frame_hash = Xxh32::new(0);
        self.decoded_total = 0;
        self.history.clear();
        self.raw.clear();
        self.out.clear();
        self.out_at = 0;
        self.state = State::Blocks;
        Ok(())
    }

    fn skip_skippable(&mut self) -> io::Result<()> {
        let mut size = [0u8; 4];
        exact(&mut *self.input, &mut size, "a skippable frame's size")?;
        let mut left = u64::from(u32::from_le_bytes(size));
        let mut scratch = [0u8; 8192];
        while left > 0 {
            let want = left.min(scratch.len() as u64) as usize;
            exact(
                &mut *self.input,
                &mut scratch[..want],
                "a skippable frame's data",
            )?;
            left -= want as u64;
        }
        Ok(())
    }

    /// Advances until the next non-empty decoded block is ready, or the stream ends cleanly.
    fn advance(&mut self) -> io::Result<bool> {
        loop {
            if self.finished {
                return Ok(false);
            }
            match self.state {
                State::Frame => {
                    let Some(magic) = self.magic()? else {
                        self.finished = true;
                        return Ok(false);
                    };
                    if magic == MAGIC {
                        self.read_descriptor()?;
                    } else if skippable(magic) {
                        self.skip_skippable()?;
                    } else if magic == LEGACY_MAGIC {
                        return Err(io::Error::new(
                            io::ErrorKind::Unsupported,
                            "lz4: legacy frames are not supported",
                        ));
                    } else {
                        return Err(damaged("lz4: the frame magic is missing"));
                    }
                }
                State::Blocks => {
                    let mut header = [0u8; 4];
                    exact(&mut *self.input, &mut header, "a block header")?;
                    let header = u32::from_le_bytes(header);
                    if header == 0 {
                        self.finish_frame()?;
                        self.state = State::Frame;
                        continue;
                    }

                    let uncompressed = header & 0x8000_0000 != 0;
                    let size = (header & 0x7FFF_FFFF) as usize;
                    if size > self.block_max || size > MAX_BLOCK {
                        return Err(damaged("lz4: a block is larger than the frame's maximum"));
                    }
                    if self.raw.len() < size {
                        self.raw.resize(size, 0);
                    } else {
                        self.raw.truncate(size);
                    }
                    if size > 0 {
                        exact(&mut *self.input, &mut self.raw, "a data block")?;
                    }

                    if self.block_checksum {
                        let mut found = [0u8; 4];
                        exact(&mut *self.input, &mut found, "a block checksum")?;
                        let expected = hash32(&self.raw);
                        if u32::from_le_bytes(found) != expected {
                            return Err(damaged("lz4: a block checksum does not match"));
                        }
                    }

                    if uncompressed {
                        self.out.clear();
                        std::mem::swap(&mut self.out, &mut self.raw);
                    } else {
                        let history: &[u8] = if self.independent { &[] } else { &self.history };
                        decode_block(&self.raw, history, self.block_max, &mut self.out)?;
                    }

                    self.frame_hash.update(&self.out);
                    self.decoded_total = self
                        .decoded_total
                        .checked_add(self.out.len() as u64)
                        .ok_or_else(|| damaged("lz4: the frame is too long to count"))?;
                    if let Some(size) = self.content_size {
                        if self.decoded_total > size {
                            return Err(damaged("lz4: the frame is longer than its content size"));
                        }
                    }
                    if !self.independent {
                        self.remember();
                    }

                    self.out_at = 0;
                    if !self.out.is_empty() {
                        return Ok(true);
                    }
                }
            }
        }
    }

    /// Keeps the trailing window of decoded bytes for a linked frame's next block.
    fn remember(&mut self) {
        let out = &self.out;
        if out.len() >= WINDOW {
            self.history.clear();
            self.history.extend_from_slice(&out[out.len() - WINDOW..]);
        } else {
            let keep = WINDOW - out.len();
            if self.history.len() > keep {
                let drop = self.history.len() - keep;
                self.history.drain(..drop);
            }
            self.history.extend_from_slice(out);
        }
    }

    fn finish_frame(&mut self) -> io::Result<()> {
        if let Some(expected) = self.content_size {
            if self.decoded_total != expected {
                return Err(damaged("lz4: the frame content size does not match"));
            }
        }
        if self.content_checksum {
            let mut found = [0u8; 4];
            exact(&mut *self.input, &mut found, "the content checksum")?;
            let expected = std::mem::replace(&mut self.frame_hash, Xxh32::new(0)).finalize();
            if u32::from_le_bytes(found) != expected {
                return Err(damaged("lz4: the content checksum does not match"));
            }
        }
        self.history.clear();
        self.raw.clear();
        self.out.clear();
        self.out_at = 0;
        Ok(())
    }
}

impl Read for FrameReader {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        if out.is_empty() {
            return Ok(0);
        }
        if self.out_at >= self.out.len() && !self.advance()? {
            return Ok(0);
        }
        let available = &self.out[self.out_at..];
        let take = available.len().min(out.len());
        out[..take].copy_from_slice(&available[..take]);
        self.out_at += take;
        Ok(take)
    }
}

/// Decodes one LZ4 block into `out`, referring to `history` as the preceding bytes when linked.
fn decode_block(
    compressed: &[u8],
    history: &[u8],
    max_block: usize,
    out: &mut Vec<u8>,
) -> io::Result<()> {
    out.clear();
    let mut at = 0usize;
    let limit = compressed.len();

    while at < limit {
        let token = compressed[at];
        at += 1;

        let mut literals = usize::from(token >> 4);
        if literals == 15 {
            loop {
                let byte = *compressed
                    .get(at)
                    .ok_or_else(|| damaged("lz4: a block ends inside its literal length"))?;
                at += 1;
                literals = literals
                    .checked_add(usize::from(byte))
                    .ok_or_else(|| damaged("lz4: a literal length overflows"))?;
                if byte != 255 {
                    break;
                }
            }
        }
        if literals > limit - at {
            return Err(damaged("lz4: a block ends inside its literals"));
        }
        let grown = out
            .len()
            .checked_add(literals)
            .filter(|&size| size <= max_block)
            .ok_or_else(|| damaged("lz4: a block decodes past its maximum size"))?;
        out.reserve(grown - out.len());
        out.extend_from_slice(&compressed[at..at + literals]);
        at += literals;

        if at == limit {
            break;
        }
        if limit - at < 2 {
            return Err(damaged("lz4: a block ends inside a match offset"));
        }
        let offset = usize::from(u16::from_le_bytes([compressed[at], compressed[at + 1]]));
        at += 2;
        if offset == 0 {
            return Err(damaged("lz4: a match offset is zero"));
        }

        let mut matched = usize::from(token & 0x0F) + 4;
        if token & 0x0F == 15 {
            loop {
                let byte = *compressed
                    .get(at)
                    .ok_or_else(|| damaged("lz4: a block ends inside its match length"))?;
                at += 1;
                matched = matched
                    .checked_add(usize::from(byte))
                    .ok_or_else(|| damaged("lz4: a match length overflows"))?;
                if byte != 255 {
                    break;
                }
            }
        }
        if at == limit {
            return Err(damaged("lz4: a block ends with a match"));
        }

        let available = out
            .len()
            .checked_add(history.len())
            .ok_or_else(|| damaged("lz4: a block offset overflows"))?;
        if offset > available {
            return Err(damaged("lz4: a match offset points before the data"));
        }
        let grown = out
            .len()
            .checked_add(matched)
            .filter(|&size| size <= max_block)
            .ok_or_else(|| damaged("lz4: a block decodes past its maximum size"))?;
        out.reserve(grown - out.len());

        // A match may start in the previous block's window, and may overlap its own output.
        let mut left = matched;

        if offset > out.len() {
            let back = offset - out.len();
            if back > history.len() {
                return Err(damaged("lz4: a match offset points before the data"));
            }

            let from_history = left.min(back);
            let start = history.len() - back;
            out.extend_from_slice(&history[start..start + from_history]);
            left -= from_history;
        }

        if left > 0 {
            let start = out.len() - offset;
            let initial = left.min(offset);
            out.extend_from_within(start..start + initial);

            // Once one copy is in place, the appended pattern can double itself, so a long match
            // with a small offset copies logarithmically instead of byte by byte.
            let mut written = initial;
            let mut pending = left - initial;

            while pending > 0 {
                let chunk = pending.min(written);
                let from = out.len() - written;
                out.extend_from_within(from..from + chunk);
                written += chunk;
                pending -= chunk;
            }
        }
    }

    Ok(())
}

fn skippable(magic: u32) -> bool {
    magic & 0xFFFF_FFF0 == SKIPPABLE_BASE
}

fn damaged(message: &str) -> io::Error {
    io::Error::new(io::ErrorKind::InvalidData, message.to_string())
}

/// Fills `buf` as far as the stream allows, returning the bytes actually read.
fn fill<R: Read + ?Sized>(input: &mut R, buf: &mut [u8]) -> io::Result<usize> {
    let mut at = 0;
    while at < buf.len() {
        match input.read(&mut buf[at..]) {
            Ok(0) => break,
            Ok(read) => at += read,
            Err(error) if error.kind() == io::ErrorKind::Interrupted => {}
            Err(error) => return Err(error),
        }
    }
    Ok(at)
}

fn exact<R: Read + ?Sized>(input: &mut R, buf: &mut [u8], what: &str) -> io::Result<()> {
    let got = fill(input, buf)?;
    if got < buf.len() {
        return Err(io::Error::new(
            io::ErrorKind::UnexpectedEof,
            format!("lz4: the stream ends inside {what}"),
        ));
    }
    Ok(())
}

const PRIME32_1: u32 = 0x9E37_79B1;
const PRIME32_2: u32 = 0x85EB_CA77;
const PRIME32_3: u32 = 0xC2B2_AE3D;
const PRIME32_4: u32 = 0x27D4_EB2F;
const PRIME32_5: u32 = 0x1656_67B1;

fn hash32(bytes: &[u8]) -> u32 {
    let mut hasher = Xxh32::new(0);
    hasher.update(bytes);
    hasher.finalize()
}

/// xxHash-32, the checksum LZ4 frames use for their header, blocks and content.
struct Xxh32 {
    seed: u32,
    lanes: [u32; 4],
    total: u64,
    buffer: [u8; 16],
    buffered: usize,
}

impl Xxh32 {
    fn new(seed: u32) -> Self {
        Self {
            seed,
            lanes: [
                seed.wrapping_add(PRIME32_1).wrapping_add(PRIME32_2),
                seed.wrapping_add(PRIME32_2),
                seed,
                seed.wrapping_sub(PRIME32_1),
            ],
            total: 0,
            buffer: [0u8; 16],
            buffered: 0,
        }
    }

    fn update(&mut self, mut bytes: &[u8]) {
        if bytes.is_empty() {
            return;
        }
        self.total = self.total.wrapping_add(bytes.len() as u64);

        if self.buffered > 0 {
            let take = (16 - self.buffered).min(bytes.len());
            self.buffer[self.buffered..self.buffered + take].copy_from_slice(&bytes[..take]);
            self.buffered += take;
            bytes = &bytes[take..];
            if self.buffered == 16 {
                let stripe = self.buffer;
                self.lanes = round_lanes(self.lanes, &stripe);
                self.buffered = 0;
            }
        }

        while bytes.len() >= 16 {
            self.lanes = round_lanes(self.lanes, &bytes[..16]);
            bytes = &bytes[16..];
        }
        if !bytes.is_empty() {
            self.buffer[..bytes.len()].copy_from_slice(bytes);
            self.buffered = bytes.len();
        }
    }

    fn finalize(self) -> u32 {
        let mut hash = if self.total >= 16 {
            self.lanes[0]
                .rotate_left(1)
                .wrapping_add(self.lanes[1].rotate_left(7))
                .wrapping_add(self.lanes[2].rotate_left(12))
                .wrapping_add(self.lanes[3].rotate_left(18))
        } else {
            self.seed.wrapping_add(PRIME32_5)
        };
        hash = hash.wrapping_add(self.total as u32);

        let mut rest = &self.buffer[..self.buffered];
        while rest.len() >= 4 {
            let word = u32::from_le_bytes([rest[0], rest[1], rest[2], rest[3]]);
            hash = hash.wrapping_add(word.wrapping_mul(PRIME32_3));
            hash = hash.rotate_left(17).wrapping_mul(PRIME32_4);
            rest = &rest[4..];
        }
        for &byte in rest {
            hash = hash.wrapping_add(u32::from(byte).wrapping_mul(PRIME32_5));
            hash = hash.rotate_left(11).wrapping_mul(PRIME32_1);
        }

        hash ^= hash >> 15;
        hash = hash.wrapping_mul(PRIME32_2);
        hash ^= hash >> 13;
        hash = hash.wrapping_mul(PRIME32_3);
        hash ^= hash >> 16;
        hash
    }
}

fn round_lanes(mut lanes: [u32; 4], stripe: &[u8]) -> [u32; 4] {
    for (lane, bytes) in lanes.iter_mut().zip(stripe.chunks_exact(4)) {
        let word = u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]);
        *lane = lane
            .wrapping_add(word.wrapping_mul(PRIME32_2))
            .rotate_left(13)
            .wrapping_mul(PRIME32_1);
    }
    lanes
}
