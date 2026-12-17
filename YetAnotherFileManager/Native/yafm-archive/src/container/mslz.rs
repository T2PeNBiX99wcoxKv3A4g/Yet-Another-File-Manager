//! Microsoft LZ (`MsLZ`, `.mslz`) compressed files.
//!
//! The file is the old Microsoft `SZDD` compressed-file container as 7-Zip reads it: a nine-byte
//! signature (`SZDD 88 F0 27 33 41`), one byte holding the last character of the original file
//! name, the uncompressed length as a little-endian 32-bit number, and then an LZSS stream with a
//! 4096-byte ring window. Each group of eight tokens begins with a control byte; a set bit is a
//! literal and a clear bit is a two-byte match: the low nibble of the second byte plus three is
//! the length, and its high nibble with the first byte forms the 12-bit ring position. Unused
//! bits in the last control byte must be zero, and a match may not run past the declared length.
//!
//! The window begins filled with spaces, except for the sixteen slots just before the first
//! output position, which 7-Zip fills with zeroes to avoid the uninitialised-history bug of the
//! original Windows expander. The name is not stored in full; the member name is derived the way
//! 7-Zip does it: a name ending in `_` gets the header's replacement character appended (or the
//! character inferred from a known three-letter extension when the byte is zero), and any other
//! name becomes the archive's own stem. The decoder streams into a fixed ring and a bounded output
//! buffer, so neither extraction nor a range read loads the member into memory.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const HEADER_SIZE: usize = 14;
const SIGNATURE: [u8; 9] = [0x53, 0x5A, 0x44, 0x44, 0x88, 0xF0, 0x27, 0x33, 0x41];
/// The largest uncompressed length Windows' expander and 7-Zip accept.
const SIZE_LIMIT: u32 = 1 << 31;
const WINDOW_SIZE: usize = 4096;
const START_OFFSET: usize = WINDOW_SIZE - 16;
const INPUT_BUFFER: usize = 32 * 1024;
const OUTPUT_BUFFER: usize = 64 * 1024;

/// Three-letter extensions whose last character can be recovered from a truncated `_` name.
const EXTENSIONS: [&[u8; 3]; 14] = [
    b"bin", b"dll", b"dsp", b"eng", b"exe", b"hlp", b"kmd", b"msg", b"ocx", b"olb", b"pdf", b"sys",
    b"txt", b"vxd",
];

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    head.starts_with(&SIGNATURE).then_some(Format::MsLz)
}

/// Opens an `SZDD` file: validates its header and exposes its one member.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_length = file.metadata()?.len();
    if file_length < HEADER_SIZE as u64 {
        return Err(Error::Damaged(
            "the file ends inside the MsLz header".to_string(),
        ));
    }

    let mut header = [0u8; HEADER_SIZE];
    file.read_exact(&mut header)?;
    if header[0..9] != SIGNATURE {
        return Err(Error::Damaged(
            "the file does not start with the MsLz signature".to_string(),
        ));
    }
    let replace = header[9];
    let size = u32::from_le_bytes(header[10..14].try_into().expect("four size bytes"));
    if size > SIZE_LIMIT {
        return Err(Error::Damaged(format!(
            "the MsLz header declares {size} uncompressed bytes"
        )));
    }

    let entry = Entry {
        index: 0,
        name: member_name(path, replace),
        is_directory: false,
        size: u64::from(size),
        compressed: file_length,
        crc32: 0,
        method: Method::Unknown(0),
        encrypted: false,
        modified: None,
        attributes: 0,
    };

    Ok(Box::new(MsLz {
        file,
        size: u64::from(size),
        entries: vec![entry],
    }))
}

/// Derives the member name from the archive path and the header's replacement byte, following
/// 7-Zip's `SZDD` naming rules.
fn member_name(path: &Path, replace: u8) -> String {
    let file_name = path
        .file_name()
        .and_then(|name| name.to_str())
        .filter(|name| !name.is_empty());
    if let Some(stem) = file_name.and_then(|name| name.strip_suffix('_')) {
        let mut name = stem.to_string();
        let mut replacement = replace;
        if replacement == 0 {
            replacement = infer_replacement(stem);
        }
        if replacement != 0 {
            if safe_replacement(replacement) {
                name.push(char::from(replacement));
            } else {
                name.push('_');
                name.push_str(&replacement.to_string());
            }
        }
        if !name.is_empty() {
            return name;
        }
    }
    path.file_stem()
        .and_then(|stem| stem.to_str())
        .filter(|stem| !stem.is_empty())
        .unwrap_or("data")
        .to_string()
}

fn infer_replacement(stem: &str) -> u8 {
    let bytes = stem.as_bytes();
    if bytes.len() < 3 || bytes[bytes.len() - 3] != b'.' {
        return 0;
    }
    let original = bytes[bytes.len() - 1];
    let first = bytes[bytes.len() - 2].to_ascii_lowercase();
    let second = original.to_ascii_lowercase();
    for extension in EXTENSIONS {
        if extension[0] == first && extension[1] == second {
            return extension[2].wrapping_sub(second.wrapping_sub(original));
        }
    }
    0
}

fn safe_replacement(byte: u8) -> bool {
    byte > 0x20
        && byte < 0x80
        && !matches!(
            byte,
            b'/' | b'\\' | b':' | b'*' | b'?' | b'<' | b'>' | b'|' | b'"' | b'.'
        )
}

/// The opened file: its declared length and the source stream after the header.
struct MsLz {
    file: File,
    size: u64,
    entries: Vec<Entry>,
}

impl Archive for MsLz {
    fn format(&self) -> Format {
        Format::MsLz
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

impl MsLz {
    fn copy(&mut self, index: usize, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        if index != 0 {
            return Err(Error::Other(format!("the archive has no member {index}")));
        }
        if limit == 0 || skip >= self.size {
            return Ok(());
        }
        let mut sink = Slice::new(out, skip, limit);
        decode(&mut self.file, self.size, &mut sink)?;
        sink.flush()?;
        Ok(())
    }
}

/// Decodes the whole stream after the header, discarding the prefix outside the requested slice.
fn decode(file: &mut File, size: u64, sink: &mut dyn Write) -> Result<()> {
    file.seek(SeekFrom::Start(HEADER_SIZE as u64))?;
    let mut source = Source {
        file,
        buffer: [0u8; INPUT_BUFFER],
        at: 0,
        len: 0,
    };

    let mut ring = [b' '; WINDOW_SIZE];
    ring[START_OFFSET..].fill(0);
    let mut ring_pos = START_OFFSET;
    let mut mask: u32 = 0;
    let mut remaining = size;
    let mut pending = Vec::with_capacity(OUTPUT_BUFFER);

    while remaining > 0 {
        if mask <= 1 {
            mask = u32::from(source.next()?) | 0x100;
        }
        let control = source.next()?;
        if mask & 1 != 0 {
            mask >>= 1;
            ring[ring_pos] = control;
            ring_pos = (ring_pos + 1) & (WINDOW_SIZE - 1);
            pending.push(control);
            remaining -= 1;
            if pending.len() >= OUTPUT_BUFFER {
                sink.write_all(&pending)?;
                pending.clear();
            }
        } else {
            mask >>= 1;
            let next = source.next()?;
            let len = usize::from(next & 0x0f) + 3;
            if len as u64 > remaining {
                return Err(Error::Damaged(
                    "an MsLz match runs past the declared uncompressed length".to_string(),
                ));
            }
            let mut from = (((next & 0xf0) as usize) << 4) | usize::from(control);
            for _ in 0..len {
                let byte = ring[from & (WINDOW_SIZE - 1)];
                ring[ring_pos] = byte;
                ring_pos = (ring_pos + 1) & (WINDOW_SIZE - 1);
                from = from.wrapping_add(1);
                pending.push(byte);
            }
            remaining -= len as u64;
            if pending.len() >= OUTPUT_BUFFER {
                sink.write_all(&pending)?;
                pending.clear();
            }
        }
    }

    if mask & mask.wrapping_sub(1) != 0 {
        return Err(Error::Damaged(
            "the last MsLz control byte has non-zero padding bits".to_string(),
        ));
    }
    if !pending.is_empty() {
        sink.write_all(&pending)?;
    }
    Ok(())
}

/// A buffered byte reader over the file after the header.
struct Source<'a> {
    file: &'a mut File,
    buffer: [u8; INPUT_BUFFER],
    at: usize,
    len: usize,
}

impl Source<'_> {
    fn next(&mut self) -> Result<u8> {
        if self.at == self.len {
            self.len = self.file.read(&mut self.buffer)?;
            self.at = 0;
            if self.len == 0 {
                return Err(Error::Damaged(
                    "the MsLz stream ends before its declared length".to_string(),
                ));
            }
        }
        let byte = self.buffer[self.at];
        self.at += 1;
        Ok(byte)
    }
}

/// A writer that throws away `skip` bytes and writes at most `left`, while letting the decoder
/// continue to the end.
struct Slice<'a> {
    out: &'a mut dyn Write,
    skip: u64,
    left: u64,
}

impl<'a> Slice<'a> {
    fn new(out: &'a mut dyn Write, skip: u64, limit: u64) -> Slice<'a> {
        Slice {
            out,
            skip,
            left: limit,
        }
    }
}

impl Write for Slice<'_> {
    fn write(&mut self, mut bytes: &[u8]) -> io::Result<usize> {
        let total = bytes.len();
        if self.skip >= total as u64 {
            self.skip -= total as u64;
            return Ok(total);
        }
        if self.skip > 0 {
            let discarded = self.skip as usize;
            bytes = &bytes[discarded..];
            self.skip = 0;
        }
        if self.left > 0 && !bytes.is_empty() {
            let take = bytes
                .len()
                .min(usize::try_from(self.left).unwrap_or(usize::MAX));
            self.out.write_all(&bytes[..take])?;
            self.left -= take as u64;
        }
        Ok(total)
    }

    fn flush(&mut self) -> io::Result<()> {
        self.out.flush()
    }
}
