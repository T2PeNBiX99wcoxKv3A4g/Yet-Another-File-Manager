//! Macromedia/Adobe SWF files.
//!
//! An SWF starts with eight bytes: `FWS` for an uncompressed movie, `CWS` for a zlib-compressed
//! body, or `ZWS` for an LZMA-compressed one, followed by the version byte and the total
//! uncompressed length (header included) as a little-endian 32-bit number. The reader exposes the
//! movie as one member whose bytes are the standard uncompressed `FWS` form: the original header
//! with its first byte changed to `F`, followed by the decompressed body. A compressed member is
//! named after the archive's stem with `~.swf`, which is the name 7-Zip gives its decompressed SWF
//! member; an uncompressed `FWS` keeps the file's own name.
//!
//! A `CWS` body is a zlib stream at offset 8. A `ZWS` body is framed differently from `.lzma`:
//! after the eight-byte header the file stores the compressed byte count (four bytes), the five
//! LZMA property bytes (one property byte and a little-endian dictionary size), and then the raw
//! LZMA stream. The declared total length includes the eight-byte header, so the body must decode
//! to exactly that many bytes minus eight, and a stream that ends early or grows past the declared
//! length is reported as damaged. Nothing is held in memory while decoding: extraction and range
//! reads both stream through the decoder, discarding the part of a range that comes before it.

use std::fs::File;
use std::io::{self, BufReader, Read, Seek, SeekFrom, Write};
use std::path::Path;

use lzma_rust2::LzmaReader;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// How much is read from the file or a decoder at a time.
const WINDOW: usize = 64 * 1024;
/// The largest total length 7-Zip accepts for an SWF.
const SIZE_LIMIT: u32 = 1 << 29;
/// The highest version 7-Zip treats as an SWF header.
const VERSION_LIMIT: u8 = 64;
/// The base header plus the LZMA pack-size and property bytes.
const LZMA_HEADER: usize = 17;
/// The largest compressed or dictionary size 7-Zip accepts in a `ZWS` header.
const LZMA_SIZE_LIMIT: u32 = 1 << 28;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    if head.len() < 8 || head[1] != b'W' || head[2] != b'S' {
        return None;
    }
    if !matches!(head[0], b'F' | b'C' | b'Z') || head[3] >= VERSION_LIMIT {
        return None;
    }
    let size = u32::from_le_bytes(head[4..8].try_into().expect("four size bytes"));
    (size <= SIZE_LIMIT).then_some(Format::Swf)
}

/// How the body of the movie is stored.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Kind {
    Stored,
    Zlib,
    Lzma,
}

/// Opens an SWF: a fixed header, its length, and one streaming member.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_length = file.metadata()?.len();
    if file_length < 8 {
        return Err(Error::Damaged(
            "the file ends inside the SWF header".to_string(),
        ));
    }

    let mut header = [0u8; 8];
    file.read_exact(&mut header)?;
    let kind = match header[0] {
        b'F' => Kind::Stored,
        b'C' => Kind::Zlib,
        b'Z' => Kind::Lzma,
        _ => {
            return Err(Error::Damaged(
                "the file does not start with an SWF signature".to_string(),
            ))
        }
    };
    if header[1] != b'W' || header[2] != b'S' {
        return Err(Error::Damaged(
            "the file does not start with an SWF signature".to_string(),
        ));
    }
    if header[3] >= VERSION_LIMIT {
        return Err(Error::Damaged(format!(
            "SWF version {} is outside the header's range",
            header[3]
        )));
    }

    let size = u64::from(u32::from_le_bytes(
        header[4..8].try_into().expect("four size bytes"),
    ));
    if size > u64::from(SIZE_LIMIT) || size < 8 {
        return Err(Error::Damaged(format!(
            "the SWF header declares {size} bytes"
        )));
    }

    let mut fws_header = header;
    fws_header[0] = b'F';
    let mut pack_size = file_length;
    let mut prop = 0u8;
    let mut dict_size = 0u32;

    match kind {
        Kind::Stored => {
            if file_length != size {
                return Err(Error::Damaged(format!(
                    "the SWF header declares {size} bytes but the file has {file_length}"
                )));
            }
        }
        Kind::Zlib => {
            // The shortest possible zlib stream is eight bytes: two header bytes, an empty
            // final block, and its four-byte Adler-32.
            if file_length < 16 {
                return Err(Error::Damaged(
                    "the file ends inside the compressed SWF body".to_string(),
                ));
            }
            file.seek(SeekFrom::Start(8))?;
            let mut zlib = [0u8; 2];
            file.read_exact(&mut zlib)?;
            if !zlib_header_ok(zlib) {
                return Err(Error::Damaged(
                    "the SWF body does not start with a zlib header".to_string(),
                ));
            }
        }
        Kind::Lzma => {
            if file_length < LZMA_HEADER as u64 {
                return Err(Error::Damaged(
                    "the file ends inside the SWF LZMA header".to_string(),
                ));
            }
            let mut lzma = [0u8; LZMA_HEADER - 8];
            file.read_exact(&mut lzma)?;
            pack_size = u64::from(u32::from_le_bytes(
                lzma[0..4].try_into().expect("four pack size bytes"),
            ));
            prop = lzma[4];
            dict_size = u32::from_le_bytes(lzma[5..9].try_into().expect("four dictionary bytes"));

            if !(5..=u64::from(LZMA_SIZE_LIMIT)).contains(&pack_size) {
                return Err(Error::Damaged(format!(
                    "the SWF LZMA header claims {pack_size} compressed bytes"
                )));
            }
            if u32::from(prop) > 5 * 5 * 9 || dict_size > LZMA_SIZE_LIMIT {
                return Err(Error::Damaged(
                    "the SWF LZMA properties are out of range".to_string(),
                ));
            }
            if LZMA_HEADER as u64 + pack_size > file_length {
                return Err(Error::Damaged(
                    "the file ends inside the SWF LZMA body".to_string(),
                ));
            }
        }
    }

    let name = member_name(path, kind != Kind::Stored);
    let entry = Entry {
        index: 0,
        name,
        is_directory: false,
        size,
        compressed: file_length,
        crc32: 0,
        method: match kind {
            Kind::Stored => Method::Store,
            Kind::Zlib => Method::Deflate,
            Kind::Lzma => Method::Lzma,
        },
        encrypted: false,
        modified: None,
        attributes: 0o100644,
    };

    Ok(Box::new(Swf {
        file,
        kind,
        size,
        pack_size,
        prop,
        dict_size,
        fws_header,
        entries: vec![entry],
    }))
}

fn zlib_header_ok(header: [u8; 2]) -> bool {
    let [cmf, flg] = header;
    let method = cmf & 0x0f;
    let info = cmf >> 4;
    let check = (u16::from(cmf) << 8) | u16::from(flg);
    method == 8 && info <= 7 && check % 31 == 0 && flg & 0x20 == 0
}

fn member_name(path: &Path, compressed: bool) -> String {
    if compressed {
        let stem = path
            .file_stem()
            .and_then(|stem| stem.to_str())
            .filter(|stem| !stem.is_empty())
            .unwrap_or("movie");
        return format!("{stem}~.swf");
    }
    path.file_name()
        .and_then(|name| name.to_str())
        .filter(|name| !name.is_empty())
        .unwrap_or("movie.swf")
        .to_string()
}

/// The opened movie: its header, declared length and the file the body is read from.
struct Swf {
    file: File,
    kind: Kind,
    /// The declared uncompressed total length, header included.
    size: u64,
    /// How many compressed bytes a `ZWS` body has.
    pack_size: u64,
    prop: u8,
    dict_size: u32,
    /// The eight-byte `FWS` header the member begins with.
    fws_header: [u8; 8],
    entries: Vec<Entry>,
}

impl Archive for Swf {
    fn format(&self) -> Format {
        Format::Swf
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

impl Swf {
    /// Writes the slice of the uncompressed `FWS` bytes that starts at `skip` and is at most
    /// `limit` bytes long. Compressed movies decode from the start and throw the rest away, which
    /// also checks that the whole body has the length the header declared.
    fn copy(&mut self, index: usize, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        if index != 0 {
            return Err(Error::Other(format!("the archive has no member {index}")));
        }
        if limit == 0 || skip >= self.size {
            return Ok(());
        }
        match self.kind {
            Kind::Stored => self.copy_stored(skip, limit, out),
            Kind::Zlib => self.copy_zlib(skip, limit, out),
            Kind::Lzma => self.copy_lzma(skip, limit, out),
        }
    }

    fn copy_stored(&mut self, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let take = (self.size - skip).min(limit);
        self.file.seek(SeekFrom::Start(skip))?;
        let mut source = (&mut self.file).take(take);
        let copied = io::copy(&mut source, out)?;
        if copied != take {
            return Err(Error::Damaged(
                "the file ends inside the SWF movie".to_string(),
            ));
        }
        Ok(())
    }

    fn copy_zlib(&mut self, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let expected = self.size - 8;
        let header = self.fws_header;
        self.file.seek(SeekFrom::Start(8))?;
        let source = BufReader::with_capacity(WINDOW, &mut self.file);
        let mut decoder = flate2::read::ZlibDecoder::new(source);
        let mut sink = Slice::new(out, skip, limit);
        sink.write_all(&header)?;
        copy_body(&mut decoder, expected, &mut sink, "SWF body")?;
        sink.flush()?;
        Ok(())
    }

    fn copy_lzma(&mut self, skip: u64, limit: u64, out: &mut dyn Write) -> Result<()> {
        let expected = self.size - 8;
        let header = self.fws_header;
        let prop = self.prop;
        let mut dict_size = self.dict_size;
        if u64::from(dict_size) > expected && expected > 0 {
            dict_size = expected as u32;
        }

        self.file.seek(SeekFrom::Start(LZMA_HEADER as u64))?;
        let limited = (&mut self.file).take(self.pack_size);
        let source = BufReader::with_capacity(WINDOW, limited);
        let mut decoder = LzmaReader::new_with_props(source, expected, prop, dict_size, None)
            .map_err(|error| {
                Error::Damaged(format!("the SWF LZMA stream cannot start: {error}"))
            })?;
        let mut sink = Slice::new(out, skip, limit);
        sink.write_all(&header)?;
        copy_body(&mut decoder, expected, &mut sink, "SWF LZMA body")?;
        sink.flush()?;
        Ok(())
    }
}

/// Decodes exactly `expected` bytes into `sink`; a decoder that stops early or produces more is a
/// damaged movie.
fn copy_body(
    decoder: &mut dyn Read,
    expected: u64,
    sink: &mut dyn Write,
    what: &str,
) -> Result<()> {
    let mut buffer = [0u8; WINDOW];
    let mut written = 0u64;
    loop {
        let read = decoder
            .read(&mut buffer)
            .map_err(|error| decode_error(error, what))?;
        if read == 0 {
            break;
        }
        written += read as u64;
        if written > expected {
            return Err(Error::Damaged(format!(
                "the {what} is longer than the SWF header declares"
            )));
        }
        sink.write_all(&buffer[..read])?;
    }
    if written != expected {
        return Err(Error::Damaged(format!(
            "the {what} holds {written} bytes but the SWF header declares {expected}"
        )));
    }
    Ok(())
}

/// Maps a decompressor's I/O failure: a short or invalid stream is damage, anything else is I/O.
fn decode_error(error: io::Error, what: &str) -> Error {
    match error.kind() {
        io::ErrorKind::UnexpectedEof
        | io::ErrorKind::InvalidData
        | io::ErrorKind::InvalidInput
        | io::ErrorKind::WriteZero => Error::Damaged(format!("the {what} is damaged: {error}")),
        _ => Error::Io(error),
    }
}

/// A writer that throws away `skip` bytes and then writes at most `left`, while still accepting
/// the rest of the stream so the decoder reaches its end and checks its checksum.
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
