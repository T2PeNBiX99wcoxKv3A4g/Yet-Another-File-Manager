//! `.Z`: the LZW stream of `compress(1)`, in its block-flavoured variants.
//!
//! This is the one LZW that no borrowed decoder gets right: `compress` widens its codes to sixteen
//! bits and keeps a single code (256) for CLEAR, while the GIF/TIFF shaped LZW crates stop at twelve
//! bits and reserve two codes. The stream is small, so the decoder lives here: the magic and flags,
//! then MSB-first codes under a table that a CLEAR code resets, with the three-byte block headers
//! that say how wide the codes of the next block are.

use std::io::{self, BufReader, Read};

use super::Reader;
use crate::error::{Error, Result};

/// The two bytes that name the format; the third byte's low five bits name the widest code.
const MAGIC: [u8; 2] = [0x1F, 0x9D];
/// The code that starts a new block in block mode.
const CLEAR: u16 = 256;
/// Codes above the literals are table entries, and a `.Z` table holds at most 2^16 of them.
const ENTRIES: usize = 1 << 16;
/// The widest code `compress` writes.
const WIDEST: u8 = 16;
/// How much of the compressed stream is read at a time.
const WINDOW: usize = 64 * 1024;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    let mut input = BufReader::with_capacity(WINDOW, input);
    let mut flags = [0u8; 3];
    input
        .read_exact(&mut flags)
        .map_err(|_| Error::Damaged("the .Z stream is shorter than its header".to_string()))?;
    if flags[..2] != MAGIC {
        return Err(Error::Damaged(
            "the .Z stream does not start with its magic bytes".to_string(),
        ));
    }
    let maxbits = flags[2] & 0x1F;
    if !(9..=WIDEST).contains(&maxbits) {
        return Err(Error::Damaged(format!(
            "the .Z stream asks for {maxbits}-bit codes"
        )));
    }
    let block = flags[2] & 0x80 != 0;

    Ok(Box::new(Lzw {
        input,
        buffer: 0,
        held: 0,
        width: 9,
        maxbits,
        block,
        border: block,
        next: if block { 257 } else { 256 },
        prev: None,
        prefix: vec![0; ENTRIES],
        suffix: vec![0; ENTRIES],
        first: vec![0; ENTRIES],
        stack: Vec::with_capacity(256),
        out: Vec::with_capacity(WINDOW),
        at: 0,
    }))
}

struct Lzw<R: Read> {
    input: BufReader<R>,
    /// Bits that are not a whole code yet, the oldest in the high end of `buffer`.
    buffer: u32,
    held: u8,
    width: u8,
    maxbits: u8,
    /// Whether the stream marks its blocks, which is the variant `compress -b` writes.
    block: bool,
    /// Whether the next byte starts a three-byte block header.
    border: bool,
    /// The code the next table entry gets.
    next: u32,
    prev: Option<u16>,
    prefix: Vec<u16>,
    suffix: Vec<u8>,
    /// The first byte of each entry's string, so a new entry does not have to walk the chain.
    first: Vec<u8>,
    stack: Vec<u8>,
    out: Vec<u8>,
    at: usize,
}

impl<R: Read> Lzw<R> {
    /// The next code, or `None` when the stream ends on a code boundary.
    fn code(&mut self) -> io::Result<Option<u16>> {
        while self.held < self.width {
            let mut byte = [0u8; 1];
            match self.input.read(&mut byte) {
                Ok(0) => return Ok(None),
                Ok(_) => {}
                Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
                Err(error) => return Err(error),
            }
            self.buffer = (self.buffer << 8) | u32::from(byte[0]);
            self.held += 8;
        }
        let shift = self.held - self.width;
        let code = (self.buffer >> shift) & ((1u32 << self.width) - 1);
        self.held = shift;
        self.buffer &= (1u32 << shift) - 1;
        Ok(Some(code as u16))
    }

    /// Reads one three-byte block header, which restarts the codes at a byte boundary.
    fn block_header(&mut self) -> io::Result<bool> {
        let mut header = [0u8; 3];
        match self.input.read_exact(&mut header) {
            Ok(()) => {}
            Err(error) if error.kind() == io::ErrorKind::UnexpectedEof => return Ok(false),
            Err(error) => return Err(error),
        }
        // The padding of the block that just ended belonged to it, not to the next code.
        self.buffer = 0;
        self.held = 0;
        // A final header carries zero bits; clamping keeps the read below it at end of stream.
        self.width = (header[0] & 0x1F).clamp(9, self.maxbits);
        Ok(true)
    }

    fn insert(&mut self, prefix: u16, first: u8) {
        let slot = self.next as usize;
        if slot >= ENTRIES {
            return;
        }
        self.prefix[slot] = prefix;
        self.suffix[slot] = first;
        self.first[slot] = self.first[usize::from(prefix)];
        self.next += 1;
        if self.next == 1u32 << self.width && self.width < self.maxbits {
            self.width += 1;
        }
    }

    /// Appends the string `code` stands for to the pending output.
    fn expand(&mut self, code: u16) {
        self.stack.clear();
        let mut at = code;
        while at >= CLEAR {
            self.stack.push(self.suffix[usize::from(at)]);
            at = self.prefix[usize::from(at)];
        }
        self.stack.push(at as u8);
        self.out.extend(self.stack.iter().rev());
    }

    /// Decodes one code. `Ok(false)` means the stream ended.
    fn step(&mut self) -> io::Result<bool> {
        loop {
            if self.border {
                if !self.block_header()? {
                    return Ok(false);
                }
                self.border = false;
            }
            let Some(code) = self.code()? else {
                return Ok(false);
            };
            if self.block && code == CLEAR {
                self.next = 257;
                self.width = 9;
                self.prev = None;
                self.border = true;
                continue;
            }
            let Some(prev) = self.prev else {
                if code >= CLEAR {
                    return Err(damaged("the .Z stream starts with a code it has not defined"));
                }
                self.out.push(code as u8);
                self.prev = Some(code);
                return Ok(true);
            };
            if u32::from(code) < self.next {
                self.expand(code);
                let first = self.first[usize::from(code)];
                self.insert(prev, first);
                self.prev = Some(code);
                return Ok(true);
            }
            if u32::from(code) == self.next {
                // The code the table is about to hold, which is the previous string plus its own
                // first byte: the one case a decoder has to invent rather than look up.
                let first = self.first[usize::from(prev)];
                self.expand(prev);
                self.out.push(first);
                self.insert(prev, first);
                self.prev = Some(code);
                return Ok(true);
            }
            return Err(damaged("a .Z code points past the table"));
        }
    }
}

impl<R: Read> Read for Lzw<R> {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        if out.is_empty() {
            return Ok(0);
        }
        while self.at == self.out.len() {
            if !self.step()? {
                return Ok(0);
            }
        }
        let take = (self.out.len() - self.at).min(out.len());
        out[..take].copy_from_slice(&self.out[self.at..self.at + take]);
        self.at += take;
        if self.at == self.out.len() {
            self.out.clear();
            self.at = 0;
        }
        Ok(take)
    }
}

fn damaged(message: &str) -> io::Error {
    io::Error::new(io::ErrorKind::InvalidData, message.to_string())
}
