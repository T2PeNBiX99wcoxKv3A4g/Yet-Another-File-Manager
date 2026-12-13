//! The LHA codecs: LZSS variants (LH5, LH6, LH7), the older LH4, and the stored method.
//!
//! LHA never had one encoder; it had a family, and an archive names the one it used. The decoders
//! live here so the container only has to hand over the method name and the block.
//!
//! The "new style" decoder is what LHA v2 introduced (`-lh4-` … `-lh7-`): one bit stream of
//! literal and copy commands, with three canonical Huffman tables rebuilt at the head of each
//! block. The variants differ only in how far a copy reaches back, so one decoder covers them all —
//! `codec::lha::WINDOW` is the only thing that changes.

use std::io::{self, Read};

use super::Reader;
use crate::error::{Error, Result};

/// How far a copy command reaches back into history, and how the offset table says so.
#[derive(Clone, Copy)]
struct Window {
    /// log2 of the history ring the decoder keeps.
    history_bits: u32,
    /// Bits in the offset table's own code count and single-code fields.
    offset_bits: u32,
}

const LH5: Window = Window {
    history_bits: 14,
    offset_bits: 4,
};
const LH6: Window = Window {
    history_bits: 16,
    offset_bits: 5,
};
const LH7: Window = Window {
    history_bits: 17,
    offset_bits: 5,
};

/// Codes 0–255 are literals; a higher code is a copy of three bytes and up.
const NUM_CODES: usize = 510;
/// The temp table's code count lives in five bits.
const MAX_TEMP_CODES: usize = 31;
/// A block begins with its command count, sixteen bits wide.
const BLOCK_COUNT_BITS: u32 = 16;
/// The shortest copy: `code - 256 + COPY_BASE` bytes.
const COPY_BASE: usize = 3;
/// How much decoded output one pass through the command loop produces.
const CHUNK: usize = 64 * 1024;
/// A Huffman code deeper than this is not a code LHA writes.
const MAX_CODE_LENGTH: u8 = 32;

/// Decodes one block compressed with the method named in an LHA header (`-lh5-`).
///
/// `original_size` is the member's uncompressed size from the header; the decoder stops there
/// rather than trusting the compressed stream to end on its own terms.
pub fn decoder(method: &str, input: Reader, original_size: u64) -> Result<Reader> {
    let window = match method {
        "-lh0-" | "-lhd-" => return Ok(input),
        // LHA v2's -lh4- walks the same tables as -lh5-; only the buffer caches differ.
        "-lh4-" | "-lh5-" => LH5,
        "-lh6-" => LH6,
        "-lh7-" => LH7,
        "-lh1-" => {
            return Err(Error::Unsupported(
                "the -lh1- codec (the older LZSS with a 4 KiB window) is not implemented".to_string(),
            ))
        }
        "-lzs-" | "-lz4-" | "-lz5-" => {
            return Err(Error::Unsupported(format!(
                "the {method} codec (LArc's LZSS) is not implemented; only the LHA v2 family is"
            )))
        }
        other => return Err(Error::Unsupported(format!("the LHA method {other}"))),
    };

    Ok(Box::new(LzssReader::new(input, original_size, window)))
}

/// A byte source read most-significant-bit first, the way every LHA method packs its codes.
struct Bits {
    input: Reader,
    buffer: Vec<u8>,
    position: usize,
    length: usize,
    accumulator: u32,
    count: u32,
}

impl Bits {
    fn new(input: Reader) -> Self {
        Self {
            input,
            buffer: vec![0; 8192],
            position: 0,
            length: 0,
            accumulator: 0,
            count: 0,
        }
    }

    /// The next `bits` bits, big-endian within the stream.
    fn take(&mut self, bits: u32) -> Result<u32> {
        if bits == 0 {
            return Ok(0);
        }
        while self.count < bits {
            let byte = self.next_byte()?;
            self.accumulator = (self.accumulator << 8) | u32::from(byte);
            self.count += 8;
        }
        let value = (self.accumulator >> (self.count - bits)) & ((1u32 << bits) - 1);
        self.count -= bits;
        self.accumulator &= (1u32 << self.count) - 1;
        Ok(value)
    }

    fn next_byte(&mut self) -> Result<u8> {
        if self.position == self.length {
            self.length = self.input.read(&mut self.buffer)?;
            self.position = 0;
            if self.length == 0 {
                return Err(Error::Damaged(
                    "the LHA stream ended in the middle of a code".to_string(),
                ));
            }
        }
        let byte = self.buffer[self.position];
        self.position += 1;
        Ok(byte)
    }
}

/// A canonical Huffman table, kept as the binary tree LHA itself defines: a node points at its two
/// children, a leaf names the code it decodes to.
struct Tree {
    nodes: Vec<u16>,
}

/// Marks a node value as a code rather than an index.
const LEAF: u16 = 0x8000;

impl Tree {
    /// A table that decodes every bit pattern to `code`, consuming no bits at all.
    fn single(code: u16) -> Self {
        Self {
            nodes: vec![code | LEAF],
        }
    }

    /// Assigns codes in index order at each depth, which is the canonical scheme LHA writes.
    fn build(lengths: &[u8]) -> Result<Self> {
        let limit = lengths.len() * 2 + 2;
        let mut nodes = vec![0u16; 1];
        let mut allocated = 1usize;
        let mut next = 0usize;
        let mut depth = 0u8;

        loop {
            // Two children for every slot still waiting at this level.
            let end = allocated;
            let extra = allocated.saturating_sub(next) * 2;
            if allocated + extra > limit {
                return Err(Error::Damaged(
                    "the LHA Huffman table overflows its own code count".to_string(),
                ));
            }
            nodes.resize(allocated + extra, 0);
            while next < end {
                nodes[next] = allocated as u16;
                allocated += 2;
                next += 1;
            }

            depth += 1;
            if depth > MAX_CODE_LENGTH {
                return Err(Error::Damaged(
                    "the LHA Huffman table is deeper than any code LHA writes".to_string(),
                ));
            }

            let mut deeper = false;
            for (index, &length) in lengths.iter().enumerate() {
                if length == depth {
                    if next >= allocated {
                        return Err(Error::Damaged(
                            "the LHA Huffman table has more codes than slots".to_string(),
                        ));
                    }
                    nodes[next] = (index as u16) | LEAF;
                    next += 1;
                } else if length > depth {
                    deeper = true;
                }
            }
            if !deeper {
                break;
            }
        }

        Ok(Self { nodes })
    }

    fn read(&self, bits: &mut Bits) -> Result<u16> {
        let mut node = 0usize;
        for _ in 0..=MAX_CODE_LENGTH {
            let value = match self.nodes.get(node) {
                Some(&value) => value,
                None => {
                    return Err(Error::Damaged(
                        "the LHA Huffman table points outside itself".to_string(),
                    ))
                }
            };
            if value & LEAF != 0 {
                return Ok(value & !LEAF);
            }
            let bit = bits.take(1)? as usize;
            node = value as usize + bit;
        }
        Err(Error::Damaged(
            "the LHA Huffman table has no leaf to reach".to_string(),
        ))
    }
}

/// The LHA v2 LZSS decoder, behind [`Read`] so the container can stream a member out of it.
struct LzssReader {
    window: Window,
    mask: usize,
    history: Vec<u8>,
    history_position: usize,
    bits: Bits,
    block_remaining: usize,
    temp: Tree,
    codes: Tree,
    offsets: Tree,
    output: Vec<u8>,
    output_position: usize,
    produced: u64,
    limit: u64,
}

impl LzssReader {
    fn new(input: Reader, original_size: u64, window: Window) -> Self {
        let size = 1usize << window.history_bits;
        Self {
            mask: size - 1,
            // LHA starts history as spaces, and so does an archive written with nothing before it.
            history: vec![b' '; size],
            history_position: 0,
            bits: Bits::new(input),
            block_remaining: 0,
            temp: Tree::single(0),
            codes: Tree::single(0),
            offsets: Tree::single(0),
            output: Vec::with_capacity(CHUNK),
            output_position: 0,
            produced: 0,
            limit: original_size,
            window,
        }
    }

    fn push(&mut self, byte: u8) {
        self.output.push(byte);
        self.history[self.history_position] = byte;
        self.history_position = (self.history_position + 1) & self.mask;
        self.produced += 1;
    }

    /// Reads a code length: three bits, extended by one bit per step while they stay set.
    fn read_length(&mut self) -> Result<u8> {
        let mut length = self.bits.take(3)?;
        if length == 7 {
            loop {
                if self.bits.take(1)? == 0 {
                    break;
                }
                length += 1;
                if length > u32::from(MAX_CODE_LENGTH) {
                    return Err(Error::Damaged(
                        "the LHA stream asks for a code longer than any LHA writes".to_string(),
                    ));
                }
            }
        }
        Ok(length as u8)
    }

    /// The temp table encodes the code table, and is itself written out in full each block.
    fn read_temp_table(&mut self) -> Result<()> {
        let count = self.bits.take(5)? as usize;
        if count == 0 {
            let code = self.bits.take(5)? as u16;
            self.temp = Tree::single(code);
            return Ok(());
        }

        let mut lengths = [0u8; MAX_TEMP_CODES];
        let mut index = 0;
        while index < count {
            lengths[index] = self.read_length()?;
            // After the first three lengths come two bits saying up to three were skipped.
            if index == 2 {
                let skip = self.bits.take(2)? as usize;
                for _ in 0..skip {
                    index += 1;
                    if index < count {
                        lengths[index] = 0;
                    }
                }
            }
            index += 1;
        }
        self.temp = Tree::build(&lengths[..count])?;
        Ok(())
    }

    /// How many unused codes a temp-table code of 0, 1 or 2 stands for.
    fn read_skip_count(&mut self, range: u16) -> Result<usize> {
        Ok(match range {
            0 => 1,
            1 => self.bits.take(4)? as usize + 3,
            _ => self.bits.take(9)? as usize + 20,
        })
    }

    fn read_code_table(&mut self) -> Result<()> {
        let count = self.bits.take(9)? as usize;
        if count == 0 {
            let code = self.bits.take(9)? as u16;
            self.codes = Tree::single(code);
            return Ok(());
        }
        let count = count.min(NUM_CODES);

        let mut lengths = vec![0u8; count];
        let mut index = 0;
        while index < count {
            let code = self.temp.read(&mut self.bits)?;
            if code <= 2 {
                let mut skip = self.read_skip_count(code)?;
                while skip > 0 && index < count {
                    lengths[index] = 0;
                    index += 1;
                    skip -= 1;
                }
            } else {
                lengths[index] = (code - 2) as u8;
                index += 1;
            }
        }
        self.codes = Tree::build(&lengths)?;
        Ok(())
    }

    fn read_offset_table(&mut self) -> Result<()> {
        let bits = self.window.offset_bits;
        let count = self.bits.take(bits)? as usize;
        if count == 0 {
            let code = self.bits.take(bits)? as u16;
            self.offsets = Tree::single(code);
            return Ok(());
        }
        let count = count.min((1usize << bits) - 1);

        let mut lengths = vec![0u8; count];
        for length in &mut lengths {
            *length = self.read_length()?;
        }
        self.offsets = Tree::build(&lengths)?;
        Ok(())
    }

    /// A block is a command count and the three tables those commands are read with.
    fn read_block(&mut self) -> Result<()> {
        self.block_remaining = self.bits.take(BLOCK_COUNT_BITS)? as usize;
        self.read_temp_table()?;
        self.read_code_table()?;
        self.read_offset_table()
    }

    /// The distance a copy starts before the write position.
    fn read_offset(&mut self) -> Result<usize> {
        let bits = self.offsets.read(&mut self.bits)?;
        Ok(match bits {
            0 => 0,
            1 => 1,
            other => {
                let bits = u32::from(other);
                let low = self.bits.take(bits - 1)? as usize;
                low + (1usize << (bits - 1))
            }
        })
    }

    /// Fills the output buffer from the next stretch of commands.
    fn fill(&mut self) -> Result<()> {
        self.output.clear();
        self.output_position = 0;

        while self.output.len() < CHUNK && self.produced < self.limit {
            if self.block_remaining == 0 {
                self.read_block()?;
            }
            self.block_remaining -= 1;

            let code = self.codes.read(&mut self.bits)?;
            if code < 256 {
                self.push(code as u8);
                continue;
            }

            let count = usize::from(code - 256) + COPY_BASE;
            let distance = self.read_offset()?;
            let start = self
                .history_position
                .wrapping_add(self.history.len())
                .wrapping_sub(distance)
                .wrapping_sub(1)
                & self.mask;
            for step in 0..count {
                if self.produced >= self.limit {
                    break;
                }
                let byte = self.history[(start + step) & self.mask];
                self.push(byte);
            }
        }

        Ok(())
    }
}

impl Read for LzssReader {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        if self.output_position == self.output.len() {
            self.fill()
                .map_err(|error| io::Error::new(io::ErrorKind::InvalidData, error))?;
            if self.output_position == self.output.len() {
                return Ok(0);
            }
        }
        let count = (self.output.len() - self.output_position).min(out.len());
        out[..count]
            .copy_from_slice(&self.output[self.output_position..self.output_position + count]);
        self.output_position += count;
        Ok(count)
    }
}
