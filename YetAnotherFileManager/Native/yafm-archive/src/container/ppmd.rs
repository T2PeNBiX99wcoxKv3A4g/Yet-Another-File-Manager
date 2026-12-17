//! Raw PPMd-compressed files (`.pmd`).
//!
//! The `.pmd` format is 7-Zip's framing around one PPMd stream. A sixteen-byte fixed header
//! carries the signature `8F AF AC 84`, a DOS attribute word, a packed info word (order, memory in
//! MiB and PPMd version), the name length with the PPMd8 restore method in its top two bits, and a
//! DOS timestamp. The member name follows the fixed header and the compressed stream follows the
//! name. There is no uncompressed length in the header: the stream ends with PPMd's end marker,
//! so opening the file decodes it once to learn the member's size and to reject a truncated or
//! corrupt stream; extraction streams it again.
//!
//! Version 7 is PPMdH with the carryless range coder (`PPMd7a`), and version 8 is PPMdI rev.1
//! (`PPMd8`); 7-Zip accepts no other version for decoding. An empty member name is exposed as
//! `data` so the index always has a usable name. The member's compressed size is everything after
//! the name, and its size is the number of bytes the stream produced.

use std::fs::File;
use std::io::{self, BufReader, Read, Seek, SeekFrom, Write};
use std::path::Path;

use ppmd_rust::{
    Ppmd7aDecoder, Ppmd8Decoder, RestoreMethod, PPMD7_MAX_MEM_SIZE, PPMD7_MAX_ORDER,
    PPMD7_MIN_MEM_SIZE, PPMD7_MIN_ORDER, PPMD8_MAX_MEM_SIZE, PPMD8_MAX_ORDER, PPMD8_MIN_MEM_SIZE,
    PPMD8_MIN_ORDER,
};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const WINDOW: usize = 64 * 1024;
const HEADER_SIZE: usize = 16;
const SIGNATURE: [u8; 4] = [0x8F, 0xAF, 0xAC, 0x84];
const NAME_LIMIT: u16 = 1 << 9;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    head.starts_with(&SIGNATURE).then_some(Format::Ppmd)
}

/// What the decoder needs to turn the stream after the name back into bytes.
#[derive(Clone, Copy)]
struct Params {
    version: u8,
    order: u32,
    memory: u32,
    restore: RestoreMethod,
}

/// Opens a `.pmd`: reads its header and name, then decodes once to size and verify the stream.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_length = file.metadata()?.len();
    if file_length < HEADER_SIZE as u64 {
        return Err(Error::Damaged(
            "the file ends inside the PPMd header".to_string(),
        ));
    }

    let mut head = [0u8; HEADER_SIZE];
    file.read_exact(&mut head)?;
    if head[0..4] != SIGNATURE {
        return Err(Error::Damaged(
            "the file does not start with the PPMd signature".to_string(),
        ));
    }

    let attributes = u32::from_le_bytes(head[4..8].try_into().expect("four attribute bytes"));
    let info = u16::from_le_bytes(head[8..10].try_into().expect("two info bytes"));
    let name_field = u16::from_le_bytes(head[10..12].try_into().expect("two name bytes"));
    let time = u32::from_le_bytes(head[12..16].try_into().expect("four time bytes"));

    let order = u32::from(info & 0x0f) + 1;
    let memory_mb = u32::from((info >> 4) & 0xff) + 1;
    let version = (info >> 12) as u8;
    let restore_code = name_field >> 14;
    if !(6..=11).contains(&version) {
        return Err(Error::Damaged(format!(
            "PPMd header version {version} is not in the range the format defines"
        )));
    }
    if restore_code > 2 {
        return Err(Error::Damaged(
            "the PPMd restore method is out of range".to_string(),
        ));
    }
    let name_len = if version >= 8 {
        name_field & 0x3fff
    } else {
        name_field
    };
    if name_len > NAME_LIMIT {
        return Err(Error::Damaged(format!(
            "the PPMd member name is {name_len} bytes"
        )));
    }

    let data_offset = HEADER_SIZE as u64 + u64::from(name_len);
    if file_length <= data_offset {
        return Err(Error::Damaged(
            "the file ends before the PPMd stream starts".to_string(),
        ));
    }

    let mut raw_name = vec![0u8; usize::from(name_len)];
    if !raw_name.is_empty() {
        file.seek(SeekFrom::Start(HEADER_SIZE as u64))?;
        file.read_exact(&mut raw_name)?;
    }
    let end = raw_name
        .iter()
        .position(|&byte| byte == 0)
        .unwrap_or(raw_name.len());
    let decoded_name = super::cpio::decode(&raw_name[..end], options.codepage);
    let name = if decoded_name.is_empty() {
        "data".to_string()
    } else {
        decoded_name
    };

    let memory = memory_mb << 20;
    let params = match version {
        7 => {
            if !(PPMD7_MIN_ORDER..=PPMD7_MAX_ORDER).contains(&order)
                || !(PPMD7_MIN_MEM_SIZE..=PPMD7_MAX_MEM_SIZE).contains(&memory)
            {
                return Err(Error::Unsupported(format!(
                    "PPMd7 order {order} and memory {memory_mb} MiB"
                )));
            }
            Params {
                version,
                order,
                memory,
                restore: RestoreMethod::Restart,
            }
        }
        8 => {
            if !(PPMD8_MIN_ORDER..=PPMD8_MAX_ORDER).contains(&order)
                || !(PPMD8_MIN_MEM_SIZE..=PPMD8_MAX_MEM_SIZE).contains(&memory)
            {
                return Err(Error::Unsupported(format!(
                    "PPMd8 order {order} and memory {memory_mb} MiB"
                )));
            }
            let restore = match restore_code {
                0 => RestoreMethod::Restart,
                1 => RestoreMethod::CutOff,
                _ => {
                    return Err(Error::Unsupported(
                        "the PPMd8 restore method is not supported".to_string(),
                    ))
                }
            };
            Params {
                version,
                order,
                memory,
                restore,
            }
        }
        other => return Err(Error::Unsupported(format!("PPMd version {other}"))),
    };

    // The stream is the only place the uncompressed length exists, so one pass gives the entry
    // its size and proves that the end marker is present.
    let mut sink = io::sink();
    let size = decode(&mut file, data_offset, params, &mut sink)?;

    let entry = Entry {
        index: 0,
        name,
        is_directory: false,
        size,
        compressed: file_length - data_offset,
        crc32: 0,
        method: Method::Ppmd,
        encrypted: false,
        modified: super::lzh::dos_time((time & 0xffff) as u16, (time >> 16) as u16),
        attributes,
    };

    Ok(Box::new(Ppmd {
        file,
        data_offset,
        params,
        entries: vec![entry],
    }))
}

/// An opened `.pmd`: its stream parameters and the file holding the stream.
struct Ppmd {
    file: File,
    data_offset: u64,
    params: Params,
    entries: Vec<Entry>,
}

impl Archive for Ppmd {
    fn format(&self) -> Format {
        Format::Ppmd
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

impl Ppmd {
    /// Writes the slice at `skip` of at most `limit` bytes. PPMd is one stream from the start, so
    /// the stream is decoded in full and the bytes outside the slice are discarded.
    fn copy(&mut self, index: usize, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        if index != 0 {
            return Err(Error::Other(format!("the archive has no member {index}")));
        }
        if limit == 0 {
            return Ok(());
        }
        let mut sink = Slice::new(out, skip, limit);
        decode(&mut self.file, self.data_offset, self.params, &mut sink)?;
        sink.flush()?;
        Ok(())
    }
}

/// Decodes the stream at `data_offset` into `out` and returns how many bytes it produced.
fn decode(file: &mut File, data_offset: u64, params: Params, out: &mut dyn Write) -> Result<u64> {
    file.seek(SeekFrom::Start(data_offset))?;
    let reader = BufReader::with_capacity(WINDOW, &mut *file);
    match params.version {
        7 => {
            let mut decoder =
                Ppmd7aDecoder::new(reader, params.order, params.memory).map_err(ppmd_error)?;
            let total = pump(&mut decoder, out)?;
            if !decoder.is_finished_ok() {
                return Err(Error::Damaged(
                    "the PPMd stream ended before its end marker".to_string(),
                ));
            }
            Ok(total)
        }
        8 => {
            let mut decoder =
                Ppmd8Decoder::new(reader, params.order, params.memory, params.restore)
                    .map_err(ppmd_error)?;
            let total = pump(&mut decoder, out)?;
            if !decoder.is_finished_ok() {
                return Err(Error::Damaged(
                    "the PPMd stream ended before its end marker".to_string(),
                ));
            }
            Ok(total)
        }
        other => Err(Error::Unsupported(format!("PPMd version {other}"))),
    }
}

/// Copies a decoder to `out`, turning decoder errors into damage and returning the byte count.
fn pump(decoder: &mut dyn Read, out: &mut dyn Write) -> Result<u64> {
    let mut buffer = [0u8; WINDOW];
    let mut total = 0u64;
    loop {
        let read = decoder.read(&mut buffer).map_err(decode_error)?;
        if read == 0 {
            break;
        }
        out.write_all(&buffer[..read])?;
        total += read as u64;
    }
    Ok(total)
}

fn ppmd_error(error: ppmd_rust::Error) -> Error {
    match error {
        ppmd_rust::Error::IoError(error) => decode_error(error),
        ppmd_rust::Error::InvalidParameter => {
            Error::Unsupported("the PPMd parameters are outside the decoder's range".to_string())
        }
        ppmd_rust::Error::RangeDecoderInitialization => {
            Error::Damaged("the PPMd stream does not start with a range coder".to_string())
        }
        ppmd_rust::Error::MemoryAllocation => {
            Error::Other("PPMd could not allocate its model".to_string())
        }
    }
}

fn decode_error(error: io::Error) -> Error {
    match error.kind() {
        io::ErrorKind::UnexpectedEof
        | io::ErrorKind::InvalidData
        | io::ErrorKind::InvalidInput
        | io::ErrorKind::WriteZero => {
            Error::Damaged(format!("the PPMd stream is damaged: {error}"))
        }
        _ => Error::Io(error),
    }
}

/// A writer that throws away `skip` bytes and writes at most `left`, while letting the decoder
/// continue to its end marker.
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
