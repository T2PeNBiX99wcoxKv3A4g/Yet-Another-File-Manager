//! ISO 9660: sectors, a primary volume descriptor and a directory tree.
//!
//! The format is small enough that the whole reader is a walk of the directory records, and every
//! member's extent is a block number and a length, so a member is a seek away.
//!
//! Two trees can live on one disc: the primary one, whose identifiers are the format's own
//! d-characters, and a supplementary one for Joliet (escape sequences `%/@`, `%/C` or `%/E`), whose
//! identifiers are UCS-2. The Joliet tree is preferred when the disc carries one, because the names a
//! person sees on the disc are the Joliet ones and the primary tree would hand back `LONGNA~1.TXT`
//! instead. Rock Ridge, the POSIX extension that rides in the system-use area of each record, is not
//! read yet: a disc that relies on it lists its ISO names, and the POSIX modes and symbolic links it
//! carries are left for a later pass.
//!
//! A member spread over several records (a multi-extent file) or interleaved across the disc is
//! refused with [`Error::Unsupported`] rather than half read, since either would hand back bytes that
//! do not belong together without saying so.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// Volume descriptors always sit on 2 048-byte sectors, whatever block size the volume itself uses.
const SECTOR: u64 = 2048;
/// The first descriptor sector; everything before it is the system area.
const FIRST_DESCRIPTOR: u64 = 16;
/// A directory's extent is read whole, so it is given a bound the disc cannot talk its way out of.
const DIRECTORY_LIMIT: u64 = 64 << 20;
/// How deep the walk may nest before the disc is assumed to be looping on itself.
const DEPTH_LIMIT: usize = 64;

const FLAG_DIRECTORY: u8 = 0x02;
const FLAG_MULTI_EXTENT: u8 = 0x80;

/// Opens an image: read the descriptors, pick a tree, walk it.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();

    let mut primary = None;
    let mut joliet = None;
    let mut sector = FIRST_DESCRIPTOR;
    while (sector + 1) * SECTOR <= length {
        let mut descriptor = vec![0u8; SECTOR as usize];
        read_at(&mut file, sector * SECTOR, &mut descriptor)?;
        sector += 1;

        // The terminator is the last descriptor; anything that is not a `CD001` descriptor ends the
        // list just as firmly, and a boot record (type 0) is skipped by the match below.
        if descriptor[0] == 255 || &descriptor[1..6] != b"CD001" {
            break;
        }
        match descriptor[0] {
            1 => primary = Some(Descriptor::parse(&descriptor)?),
            2 if is_joliet(&descriptor[88..91]) => joliet = Some(Descriptor::parse(&descriptor)?),
            _ => {}
        }
    }

    let (descriptor, joliet) = match (joliet, primary) {
        (Some(tree), _) => (tree, true),
        (None, Some(tree)) => (tree, false),
        (None, None) => {
            return Err(Error::Damaged(
                "the image has no volume descriptor".to_string(),
            ))
        }
    };

    let (entries, extents) = index(&mut file, &descriptor, joliet, &options)?;
    Ok(Box::new(Iso {
        file,
        entries,
        extents,
    }))
}

/// A volume descriptor's two facts: the block size and the root directory record.
struct Descriptor {
    block: u64,
    root: Record,
}

impl Descriptor {
    fn parse(bytes: &[u8]) -> Result<Descriptor> {
        if bytes.len() < 190 {
            return Err(Error::Damaged(
                "a volume descriptor is shorter than it says".to_string(),
            ));
        }
        // The logical block size is a both-endian 16-bit number; every reader uses the little end.
        let block = u16::from_le_bytes([bytes[128], bytes[129]]);
        Ok(Descriptor {
            block: if block == 0 { SECTOR } else { u64::from(block) },
            root: Record::parse(&bytes[156..190])?,
        })
    }
}

/// One directory record: where the data is, how long it is, and what it is called.
#[derive(Clone)]
struct Record {
    extent: u64,
    size: u64,
    flags: u8,
    /// File unit size and interleave gap: both zero unless the member is spread over the disc.
    unit: u8,
    gap: u8,
    date: [u8; 7],
    name: Vec<u8>,
}

impl Record {
    fn parse(bytes: &[u8]) -> Result<Record> {
        let length = usize::from(bytes.first().copied().unwrap_or(0));
        if length < 34 || bytes.len() < length {
            return Err(Error::Damaged(
                "a directory record is shorter than it says".to_string(),
            ));
        }
        let record = &bytes[..length];
        let names = usize::from(record[32]);
        if 33 + names > length {
            return Err(Error::Damaged(
                "a directory record's name runs past it".to_string(),
            ));
        }
        Ok(Record {
            // Extents and sizes are written twice, little end first; the two ends agree on every
            // image that was not damaged on purpose.
            extent: u64::from(u32::from_le_bytes([
                record[2], record[3], record[4], record[5],
            ])),
            size: u64::from(u32::from_le_bytes([
                record[10], record[11], record[12], record[13],
            ])),
            flags: record[25],
            unit: record[26],
            gap: record[27],
            date: [
                record[18], record[19], record[20], record[21], record[22], record[23], record[24],
            ],
            name: record[33..33 + names].to_vec(),
        })
    }

    fn is_directory(&self) -> bool {
        self.flags & FLAG_DIRECTORY != 0
    }

    /// The recording date as Unix milliseconds. A zero field means the disc does not say.
    fn modified(&self) -> Option<i64> {
        let [year, month, day, hour, minute, second, offset] = self.date;
        if month == 0 || day == 0 {
            return None;
        }
        let days = days_from_civil(i64::from(year) + 1900, i64::from(month), i64::from(day));
        let seconds = days * 86_400
            + i64::from(hour) * 3600
            + i64::from(minute) * 60
            + i64::from(second)
            - i64::from(offset as i8) * 15 * 60;
        Some(seconds * 1000)
    }
}

/// Where a member's bytes are, and how many there are.
#[derive(Clone, Copy)]
struct Extent {
    offset: u64,
    size: u64,
}

/// The walk: entries in the order the tree lists them, and one extent each.
struct Walker<'a> {
    file: &'a mut File,
    block: u64,
    joliet: bool,
    codepage: Option<&'static encoding_rs::Encoding>,
    entries: Vec<Entry>,
    extents: Vec<Extent>,
}

fn index(
    file: &mut File,
    descriptor: &Descriptor,
    joliet: bool,
    options: &OpenOptions,
) -> Result<(Vec<Entry>, Vec<Extent>)> {
    let mut walker = Walker {
        file,
        block: descriptor.block,
        joliet,
        codepage: options.codepage,
        entries: Vec::new(),
        extents: Vec::new(),
    };
    walker.directory("", &descriptor.root, 0)?;
    Ok((walker.entries, walker.extents))
}

impl Walker<'_> {
    fn directory(&mut self, prefix: &str, directory: &Record, depth: usize) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(Error::Damaged(
                "the directory tree nests too deeply".to_string(),
            ));
        }
        if directory.size > DIRECTORY_LIMIT {
            return Err(Error::Damaged(
                "a directory extent is far too long".to_string(),
            ));
        }

        let mut bytes = vec![0u8; directory.size as usize];
        read_at(self.file, directory.extent * self.block, &mut bytes)?;

        let mut at = 0usize;
        while at + 34 <= bytes.len() {
            let length = usize::from(bytes[at]);
            if length == 0 {
                // A record never crosses a sector boundary: the rest of this sector is padding.
                at = (at / SECTOR as usize + 1) * SECTOR as usize;
                continue;
            }
            if at + length > bytes.len() {
                // A record never leaves its extent, so what is left is not a record at all.
                break;
            }
            let record = Record::parse(&bytes[at..])?;
            at += length;

            // `.` and `..` are the record's way of naming itself and its parent.
            if record.name == [0u8] || record.name == [1u8] {
                continue;
            }
            if record.flags & FLAG_MULTI_EXTENT != 0 {
                return Err(Error::Unsupported(
                    "a multi-extent file cannot be read yet".to_string(),
                ));
            }
            if record.unit != 0 || record.gap != 0 {
                return Err(Error::Unsupported(
                    "an interleaved file cannot be read yet".to_string(),
                ));
            }

            let name = self.name(&record.name);
            if name.is_empty() {
                continue;
            }
            let path = if prefix.is_empty() {
                name
            } else {
                format!("{prefix}/{name}")
            };
            let directory = record.is_directory();
            let size = if directory { 0 } else { record.size };

            self.entries.push(Entry {
                index: self.entries.len(),
                name: path.clone(),
                is_directory: directory,
                size,
                compressed: size,
                crc32: 0,
                method: Method::Store,
                encrypted: false,
                modified: record.modified(),
                attributes: u32::from(record.flags),
            });
            self.extents.push(Extent {
                offset: record.extent * self.block,
                size,
            });

            if directory {
                self.directory(&path, &record, depth + 1)?;
            }
        }
        Ok(())
    }

    /// Turns a record's identifier into the name the window shows.
    fn name(&self, bytes: &[u8]) -> String {
        let text = if self.joliet {
            ucs2(bytes)
        } else {
            match self.codepage {
                Some(encoding) => encoding.decode(bytes).0.into_owned(),
                None => String::from_utf8_lossy(bytes).into_owned(),
            }
        };
        without_version(&text).to_string()
    }
}

/// The image itself: an index and the file the extents point into.
struct Iso {
    file: File,
    entries: Vec<Entry>,
    extents: Vec<Extent>,
}

impl Archive for Iso {
    fn format(&self) -> Format {
        Format::Iso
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
        self.file
            .seek(SeekFrom::Start(extent.offset + offset))?;
        let mut source = (&mut self.file).take(want as u64);
        let copied = std::io::copy(&mut source, out)?;
        if copied != want as u64 {
            return Err(truncated());
        }
        Ok(())
    }
}

/// Whether a supplementary descriptor's escape sequences name a Joliet tree.
fn is_joliet(escape: &[u8]) -> bool {
    matches!(escape, [b'%', b'/', b'@'] | [b'%', b'/', b'C'] | [b'%', b'/', b'E'])
}

/// Joliet identifiers are UCS-2, big-end first.
fn ucs2(bytes: &[u8]) -> String {
    let (pairs, _) = bytes.as_chunks::<2>();
    let units: Vec<u16> = pairs
        .iter()
        .map(|pair| u16::from_be_bytes(*pair))
        .collect();
    String::from_utf16_lossy(&units)
}

/// Drops the `;1` version suffix a primary or Joliet identifier ends with.
fn without_version(name: &str) -> &str {
    match name.rsplit_once(';') {
        Some((stem, version)) if !version.is_empty() && version.bytes().all(|b| b.is_ascii_digit()) => {
            stem
        }
        _ => name,
    }
}

/// Reads `bytes.len()` bytes at `offset`, calling an image that ends early damaged.
fn read_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => truncated(),
        _ => Error::Io(error),
    })
}

fn truncated() -> Error {
    Error::Damaged("the image ends before the data it describes".to_string())
}

/// Days since 1970-01-01 for a proleptic Gregorian date, without a calendar library.
fn days_from_civil(year: i64, month: i64, day: i64) -> i64 {
    let year = year - i64::from(month <= 2);
    let era = if year >= 0 { year } else { year - 399 } / 400;
    let year_of_era = year - era * 400;
    let month_prime = (month + 9) % 12;
    let day_of_year = (153 * month_prime + 2) / 5 + day - 1;
    let day_of_era = year_of_era * 365 + year_of_era / 4 - year_of_era / 100 + day_of_year;
    era * 146_097 + day_of_era - 719_468
}
