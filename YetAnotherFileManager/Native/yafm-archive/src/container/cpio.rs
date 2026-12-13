//! CPIO: header, name, data, repeat — in the three header dialects (`070701`, `070702`, `070707`).
//!
//! An archive is a chain rather than an index: every header carries its name length and its data
//! length, so the walk steps from one header to the next without decoding anything, and a member's
//! bytes are a slice of the file. That is what makes opening an initramfs cheap and reading one range
//! of it a seek.
//!
//! Three dialects are read. `newc` and `crc` (`070701`/`070702`) write every field as eight
//! hexadecimal digits and pad names and data to four bytes. `odc` (`070707`) writes six- and
//! eleven-digit octal fields and pads nothing. The original binary headers use the same octal number
//! as a 16-bit magic, so a header beginning `0x71 0xC7` is the big-endian one and `0xC7 0x71` the
//! little-endian one; they pad to two bytes.
//!
//! Names are bytes, not text: `OpenOptions::codepage` decides how they are turned into one, and UTF-8
//! with a lossy fallback is the default.

use std::fs::File;
use std::io::{ErrorKind, Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The name a header carries when the archive is over.
const TRAILER: &[u8] = b"TRAILER!!!";
/// A name longer than this is a broken header rather than a long path.
const NAME_LIMIT: u32 = 1 << 16;
/// How many members a walk will believe in.
const ENTRY_LIMIT: usize = 1_000_000;

/// One member of a cpio stream, as the walk found it.
///
/// `offset` is the position of its data in the stream the walk read, which is the file itself for a
/// `.cpio` and the decoded bytes for the payload of a package.
pub(crate) struct Member {
    pub(crate) name: String,
    pub(crate) size: u64,
    pub(crate) offset: u64,
    pub(crate) mode: u32,
    pub(crate) mtime: Option<i64>,
    pub(crate) is_directory: bool,
}

/// Opens an archive: one sequential pass builds the index, then every read is a seek.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut source = FileSource {
        file: File::open(path)?,
        position: 0,
    };
    let members = walk(&mut source, &options)?;
    let file = source.file;

    let mut entries = Vec::with_capacity(members.len());
    let mut extents = Vec::with_capacity(members.len());
    for (index, member) in members.into_iter().enumerate() {
        let size = if member.is_directory { 0 } else { member.size };
        entries.push(Entry {
            index,
            name: member.name,
            is_directory: member.is_directory,
            size,
            compressed: size,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified: member.mtime,
            attributes: member.mode,
        });
        extents.push(Extent {
            offset: member.offset,
            size: member.size,
        });
    }

    Ok(Box::new(Cpio {
        file,
        entries,
        extents,
    }))
}

/// Lists the members of a cpio stream that is not a file of its own, such as the payload of an
/// `rpm`. The offsets are positions in `reader`, which is what a package reader needs to read one
/// member back through the same decoder.
pub(crate) fn walk_stream(reader: &mut dyn Read, options: &OpenOptions) -> Result<Vec<Member>> {
    let mut source = StreamSource {
        inner: reader,
        position: 0,
    };
    walk(&mut source, options)
}

/// Turns a stream's raw name bytes into a path, or refuses the entry when it is `.` or `..`.
pub(crate) fn decode(bytes: &[u8], codepage: Option<&'static encoding_rs::Encoding>) -> String {
    match codepage {
        Some(encoding) => encoding.decode(bytes).0.into_owned(),
        None => String::from_utf8_lossy(bytes).into_owned(),
    }
}

/// Drops the `./` a writer may put in front of every name and the trailing slash of a directory.
pub(crate) fn normalize(name: &str) -> Option<String> {
    let mut text = name;
    while let Some(rest) = text.strip_prefix("./") {
        text = rest;
    }
    let text = text.trim_end_matches('/');
    if text.is_empty() || text == "." || text == ".." {
        return None;
    }
    Some(text.to_string())
}

/// Where a member's bytes are, and how many there are.
#[derive(Clone, Copy)]
struct Extent {
    offset: u64,
    size: u64,
}

/// One header's fields, whichever dialect wrote it.
struct Header {
    alignment: u64,
    mode: u32,
    size: u64,
    namesize: u32,
    mtime: Option<i64>,
}

/// What the walk needs from its input: bytes, and a cheap way past a member's data.
trait Source: Read {
    fn skip(&mut self, bytes: u64) -> Result<()>;
    fn position(&self) -> u64;
}

/// A file: skipping is a seek.
struct FileSource {
    file: File,
    position: u64,
}

impl Read for FileSource {
    fn read(&mut self, bytes: &mut [u8]) -> std::io::Result<usize> {
        let read = self.file.read(bytes)?;
        self.position += read as u64;
        Ok(read)
    }
}

impl Source for FileSource {
    fn skip(&mut self, bytes: u64) -> Result<()> {
        if bytes == 0 {
            return Ok(());
        }
        self.file.seek(SeekFrom::Current(bytes as i64))?;
        self.position += bytes;
        Ok(())
    }

    fn position(&self) -> u64 {
        self.position
    }
}

/// A decoded stream: skipping is reading into a sink, because it cannot seek.
struct StreamSource<'a> {
    inner: &'a mut dyn Read,
    position: u64,
}

impl Read for StreamSource<'_> {
    fn read(&mut self, bytes: &mut [u8]) -> std::io::Result<usize> {
        let read = self.inner.read(bytes)?;
        self.position += read as u64;
        Ok(read)
    }
}

impl Source for StreamSource<'_> {
    fn skip(&mut self, bytes: u64) -> Result<()> {
        if bytes == 0 {
            return Ok(());
        }
        let mut source = (&mut self.inner).take(bytes);
        let copied = std::io::copy(&mut source, &mut std::io::sink())?;
        self.position += copied;
        if copied != bytes {
            return Err(truncated());
        }
        Ok(())
    }

    fn position(&self) -> u64 {
        self.position
    }
}

/// Reads the headers until the trailer, the end of the input, or something that is not a header.
fn walk(source: &mut dyn Source, options: &OpenOptions) -> Result<Vec<Member>> {
    let mut members = Vec::new();
    loop {
        if members.len() >= ENTRY_LIMIT {
            return Err(Error::Damaged(
                "the archive holds more members than any archive should".to_string(),
            ));
        }

        // The binary dialect has a two-byte magic, the newer ones six; the first two bytes decide.
        let mut magic = [0u8; 6];
        let read = fill(source, &mut magic[..2])?;
        if read == 0 {
            break;
        }
        if read < 2 {
            return Err(truncated());
        }

        let header = if matches!(magic[..2], [0x71, 0xC7] | [0xC7, 0x71]) {
            let mut rest = [0u8; 24];
            fill_exact(source, &mut rest)?;
            binary(&rest, magic[0] == 0x71)
        } else {
            if fill(source, &mut magic[2..])? < 4 {
                return Err(truncated());
            }
            match &magic[..] {
                b"070701" | b"070702" => {
                    let mut rest = [0u8; 104];
                    fill_exact(source, &mut rest)?;
                    newc(&rest)?
                }
                b"070707" => {
                    let mut rest = [0u8; 70];
                    fill_exact(source, &mut rest)?;
                    odc(&rest)?
                }
                _ => {
                    return Err(Error::Damaged(
                        "the archive holds something that is not a cpio header".to_string(),
                    ))
                }
            }
        };

        if header.namesize == 0 || header.namesize > NAME_LIMIT {
            return Err(Error::Damaged(
                "a cpio header has an impossible name length".to_string(),
            ));
        }
        let mut raw = vec![0u8; header.namesize as usize];
        fill_exact(source, &mut raw)?;
        if raw.last() == Some(&0) {
            raw.pop();
        }
        align(source, header.alignment)?;

        let offset = source.position();
        source.skip(header.size)?;
        align(source, header.alignment)?;

        if raw == TRAILER {
            break;
        }
        let Some(name) = normalize(&decode(&raw, options.codepage)) else {
            continue;
        };
        members.push(Member {
            name,
            size: header.size,
            offset,
            mode: header.mode,
            mtime: header.mtime,
            is_directory: header.mode & 0o170_000 == 0o040_000,
        });
    }
    Ok(members)
}

/// `newc`/`crc`: thirteen 8-digit hexadecimal fields after the magic.
fn newc(rest: &[u8]) -> Result<Header> {
    let field = |index: usize| -> Result<u64> {
        let at = index * 8;
        let text = std::str::from_utf8(&rest[at..at + 8]).map_err(|_| malformed())?;
        u64::from_str_radix(text.trim(), 16).map_err(|_| malformed())
    };
    // ino, mode, uid, gid, nlink, mtime, filesize, devmajor, devminor, rdevmajor, rdevminor,
    // namesize, check.
    Ok(Header {
        alignment: 4,
        mode: field(1)? as u32,
        mtime: seconds(field(5)?),
        size: field(6)?,
        namesize: field(11)? as u32,
    })
}

/// `odc`: six-digit octal fields, an eleven-digit time and size, and no padding.
fn odc(rest: &[u8]) -> Result<Header> {
    let field = |at: usize, width: usize| -> Result<u64> {
        let text = std::str::from_utf8(&rest[at..at + width]).map_err(|_| malformed())?;
        u64::from_str_radix(text.trim(), 8).map_err(|_| malformed())
    };
    // dev, ino, mode, uid, gid, nlink, rdev, mtime, namesize, filesize.
    Ok(Header {
        alignment: 1,
        mode: field(12, 6)? as u32,
        mtime: seconds(field(42, 11)?),
        namesize: field(53, 6)? as u32,
        size: field(59, 11)?,
    })
}

/// The original binary header: twelve 16-bit words after the magic, time and size in two halves.
fn binary(rest: &[u8], big_endian: bool) -> Header {
    let word = |index: usize| -> u32 {
        let pair = [rest[index * 2], rest[index * 2 + 1]];
        u32::from(if big_endian {
            u16::from_be_bytes(pair)
        } else {
            u16::from_le_bytes(pair)
        })
    };
    Header {
        alignment: 2,
        mode: word(2),
        mtime: seconds(u64::from(word(7) << 16 | word(8))),
        namesize: word(9),
        size: u64::from(word(10) << 16 | word(11)),
    }
}

fn seconds(seconds: u64) -> Option<i64> {
    if seconds == 0 {
        None
    } else {
        Some(seconds as i64 * 1000)
    }
}

/// Moves to the next multiple of `alignment` from the start of the stream.
fn align(source: &mut dyn Source, alignment: u64) -> Result<()> {
    if alignment <= 1 {
        return Ok(());
    }
    let pad = (alignment - source.position() % alignment) % alignment;
    source.skip(pad)
}

/// Reads until `bytes` is full or the input ends, and says how much it got.
fn fill(reader: &mut dyn Read, bytes: &mut [u8]) -> Result<usize> {
    let mut at = 0;
    while at < bytes.len() {
        match reader.read(&mut bytes[at..]) {
            Ok(0) => break,
            Ok(read) => at += read,
            Err(error) if error.kind() == ErrorKind::Interrupted => {}
            Err(error) => return Err(Error::Io(error)),
        }
    }
    Ok(at)
}

fn fill_exact(reader: &mut dyn Read, bytes: &mut [u8]) -> Result<()> {
    if fill(reader, bytes)? == bytes.len() {
        Ok(())
    } else {
        Err(truncated())
    }
}

fn malformed() -> Error {
    Error::Damaged("a cpio header holds a field that is not a number".to_string())
}

fn truncated() -> Error {
    Error::Damaged("the archive ends inside a member".to_string())
}

/// The archive itself: an index and the file its members point into.
struct Cpio {
    file: File,
    entries: Vec<Entry>,
    extents: Vec<Extent>,
}

impl Archive for Cpio {
    fn format(&self) -> Format {
        Format::Cpio
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let extent = *self
            .extents
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if extent.size == 0 {
            return Ok(());
        }

        self.file.seek(SeekFrom::Start(extent.offset))?;
        let mut source = (&mut self.file).take(extent.size);
        let copied = std::io::copy(&mut source, out)?;
        if copied != extent.size {
            return Err(truncated());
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
        let extent = *self
            .extents
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if offset >= extent.size {
            return Ok(());
        }

        let want = len.min((extent.size - offset) as usize);
        self.file.seek(SeekFrom::Start(extent.offset + offset))?;
        let mut source = (&mut self.file).take(want as u64);
        let copied = std::io::copy(&mut source, out)?;
        if copied != want as u64 {
            return Err(truncated());
        }
        Ok(())
    }
}
