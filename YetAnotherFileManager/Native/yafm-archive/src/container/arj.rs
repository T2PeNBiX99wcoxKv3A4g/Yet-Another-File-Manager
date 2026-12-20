//! ARJ: a chain of headers, each followed by its block of data.
//!
//! An ARJ archive is a main header block, then one local header block per member, then the member's
//! data, and a final block whose size is zero. Every block has the same shape: the `60 EA`
//! signature, a sixteen-bit size, that many bytes of header, and a CRC-32 over those header bytes.
//! The main header ends with its own extended-header chain (which is at least the one sixteen-bit
//! zero that terminates it), and each local header has such a chain before its data starts.
//!
//! The header itself begins with the size of its fixed part — 30 bytes, or 34 when a member is
//! continued from another volume — so the name and the comment are NUL-terminated strings after it.
//! The fixed part holds the method, the sizes, the CRC-32 of the original data, the DOS attribute
//! word and the DOS timestamp, which is why an ARJ member's size and checksum are known before
//! anything is decompressed.
//!
//! Four codecs are read here:
//!
//! * 0 — stored, and 8/9 — no data at all (an empty file).
//! * 1–3 — the LHA v2 coder: ARJ reused LHA's block-structured Huffman/LZSS stream with a 26 KiB
//!   window, which is the shape [`crate::codec::lha`] decodes. That window is the one whose offset
//!   table is five bits wide, so `-lh6-` is the closest name the codec has for it; a name is only
//!   read for that width and for the dictionary limit, and every distance a 26 KiB writer names is
//!   inside the larger ring, so the decode is the same one that writer produced.
//! * 4 — ARJ's own LZSS, a fixed command encoding rather than a Huffman table, decoded here. Its
//!   distances are counted from zero, so the byte one place back is distance zero; a match can
//!   never reach in front of the member's first byte.
//!
//! Garbled (encrypted) members are refused: ARJ's encryption, like its checksum, is its own, and
//! guessing at it would be worse than saying so.
//!
//! Names are decoded with the code page the visitor chose, and CP437 — the DOS code page ARJ was
//! written on — when none was chosen. ARJ never records the code page, and encoding_rs does not
//! carry CP437, so its upper half is spelled out below.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::Archive;
use super::{Entry, Method, OpenOptions};
use crate::codec;
use crate::error::{Error, Result};
use crate::format::Format;

/// The two bytes every block starts with.
const SIGNATURE: [u8; 2] = [0x60, 0xEA];
/// The fixed part of a header, which is also where its name begins.
const FIXED_HEADER: u8 = 30;
/// A header block larger than this is a length field that has to be a lie.
const BLOCK_LIMIT: u16 = 2600;
/// How many members an archive may hold before the index is called damaged.
const MEMBER_LIMIT: usize = 1 << 20;
/// How much one member's four-byte bit reader holds at a time.
const LZSS_WINDOW: usize = 1 << 15;

/// `flags` bits this reader acts on.
mod flags {
    /// The data is garbled (ARJ's own encryption).
    pub const GARBLED: u8 = 1 << 0;
    /// The member continues into the next volume.
    pub const VOLUME: u8 = 1 << 2;
    /// The member is continued from an earlier volume.
    pub const EXTENDED: u8 = 1 << 3;
}

/// `file_type` values.
mod file_type {
    pub const DIRECTORY: u8 = 3;
}

/// `method` values, which is ARJ's own numbering.
mod method {
    pub const STORED: u8 = 0;
    pub const COMPRESSED_1: u8 = 1;
    pub const COMPRESSED_2: u8 = 2;
    pub const COMPRESSED_3: u8 = 3;
    pub const COMPRESSED_4: u8 = 4;
    pub const NO_DATA_NO_CRC: u8 = 8;
    pub const NO_DATA: u8 = 9;
}

/// Opens an ARJ archive and walks its header chain.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();

    let mut entries = Vec::new();
    let mut members = Vec::new();

    // The main header, then its extended chain, then the member header chain.
    let mut at = 0u64;
    let main = read_block(&mut file, at, length)?;
    if main.bytes[6] != 2 {
        return Err(Error::Damaged(
            "this is not an ARJ archive: its first header is not an archive header".to_string(),
        ));
    }
    at = skip_extended(&mut file, main.end, length)?;

    while at + 4 <= length {
        let block = read_block(&mut file, at, length)?;
        if block.bytes.is_empty() {
            // A zero-sized block is how ARJ ends its chain.
            break;
        }
        if block.bytes.len() < usize::from(FIXED_HEADER) {
            return Err(Error::Damaged(format!(
                "the ARJ header at {at} is {} bytes, shorter than the {FIXED_HEADER} its format \
                 needs",
                block.bytes.len()
            )));
        }
        if entries.len() >= MEMBER_LIMIT {
            return Err(Error::Damaged(format!(
                "this ARJ archive claims more than {MEMBER_LIMIT} members"
            )));
        }

        let header = &block.bytes;
        let fixed = usize::from(header[0]);
        if fixed < usize::from(FIXED_HEADER) || fixed > header.len() {
            return Err(Error::Damaged(format!(
                "the ARJ header at {at} says its fixed part is {fixed} bytes"
            )));
        }

        let name_bytes = read_string(header, fixed).ok_or_else(|| {
            Error::Damaged(format!("the name of the ARJ member at {at} never ends"))
        })?;
        let name = decode_name(name_bytes, options.codepage);
        if name.is_empty() {
            return Err(Error::Damaged(format!(
                "the ARJ member at {at} has no name"
            )));
        }

        let member_flags = header[4];
        let member_method = header[5];
        let kind = header[6];
        let stamp = read_u32(header, 8).unwrap_or(0);
        let packed = u64::from(read_u32(header, 12).unwrap_or(0));
        let size = u64::from(read_u32(header, 16).unwrap_or(0));
        let crc = read_u32(header, 20).unwrap_or(0);
        let attributes = read_u16(header, 26).unwrap_or(0);

        let data = skip_extended(&mut file, block.end, length)?;
        let is_directory = kind == file_type::DIRECTORY || name.ends_with('/');
        let encrypted = member_flags & flags::GARBLED != 0;

        if member_flags & (flags::VOLUME | flags::EXTENDED) != 0 {
            return Err(Error::Unsupported(format!(
                "{name} is one part of a split ARJ member; the other parts are in volumes this \
                 reader does not follow"
            )));
        }
        if data.saturating_add(packed) > length {
            return Err(Error::Damaged(format!(
                "{name} says its {packed} bytes start at {data}, but the archive ends at {length}"
            )));
        }

        let codec = match member_method {
            method::STORED => Codec::Stored,
            method::COMPRESSED_1 | method::COMPRESSED_2 | method::COMPRESSED_3 => Codec::Lha,
            method::COMPRESSED_4 => Codec::Lzss,
            method::NO_DATA | method::NO_DATA_NO_CRC => Codec::None,
            other => {
                return Err(Error::Unsupported(format!(
                    "{name} uses the ARJ compression method {other}, which this reader does not have"
                )))
            }
        };

        // DOS attribute bits are the only ones ARJ records; a Unix host puts its own mode there.
        entries.push(Entry {
            index: entries.len(),
            name: if is_directory && !name.ends_with('/') {
                format!("{name}/")
            } else {
                name
            },
            is_directory,
            size: if is_directory { 0 } else { size },
            compressed: packed,
            // A stored member records no checksum; every other method does.
            crc32: crc,
            method: match codec {
                Codec::Stored | Codec::None => Method::Store,
                // The shared method list has no name for ARJ's own codecs, so the archive's own
                // number is what a visitor sees.
                _ => Method::Unknown(u16::from(member_method)),
            },
            encrypted,
            modified: dos_time(stamp),
            attributes: u32::from(attributes),
        });
        members.push(Member {
            data,
            packed,
            size,
            crc,
            codec,
            encrypted,
        });

        at = data + packed;
    }

    Ok(Box::new(Arj {
        file,
        entries,
        members,
        buffer: vec![0u8; 32 * 1024],
    }))
}

/// Whether any member header carries ARJ's garbled (encrypted) flag, walking only header blocks.
pub fn probe_encryption(path: &Path, _options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let main = read_block(&mut file, 0, length)?;
    if main.bytes[6] != 2 {
        return Err(Error::Damaged(
            "this is not an ARJ archive: its first header is not an archive header".to_string(),
        ));
    }
    let mut at = skip_extended(&mut file, main.end, length)?;
    while at + 4 <= length {
        let block = read_block(&mut file, at, length)?;
        if block.bytes.is_empty() {
            break;
        }
        if block.bytes.len() < usize::from(FIXED_HEADER) {
            return Err(Error::Damaged(format!(
                "the ARJ header at {at} is shorter than the {FIXED_HEADER} its format needs"
            )));
        }
        if block.bytes[4] & flags::GARBLED != 0 {
            return Ok(true);
        }
        let packed = u64::from(read_u32(&block.bytes, 12).unwrap_or(0));
        let data = skip_extended(&mut file, block.end, length)?;
        if data.saturating_add(packed) > length {
            return Err(Error::Damaged(format!(
                "an ARJ member says its {packed} bytes start at {data}, but the archive ends at {length}"
            )));
        }
        at = data + packed;
    }
    Ok(false)
}

/// How a member's bytes were folded.
#[derive(Clone, Copy, PartialEq, Eq)]
enum Codec {
    /// Stored as they are.
    Stored,
    /// Nothing at all, which is how ARJ writes an empty file.
    None,
    /// LHA's block-structured Huffman/LZSS stream.
    Lha,
    /// ARJ's own LZSS.
    Lzss,
}

struct Member {
    /// Where the member's bytes start.
    data: u64,
    packed: u64,
    size: u64,
    crc: u32,
    codec: Codec,
    /// ARJ's garbled flag: the data needs a password this reader cannot apply.
    encrypted: bool,
}

/// An opened ARJ archive.
struct Arj {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
    /// Scratch buffer reused for stored member reads.
    buffer: Vec<u8>,
}

impl Archive for Arj {
    fn format(&self) -> Format {
        Format::Arj
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let Arj {
            file,
            entries,
            members,
            buffer,
        } = self;
        let member = match members.get(index) {
            Some(member) => member,
            None => {
                return Err(Error::Other(format!(
                    "there is no entry {index} in this archive"
                )))
            }
        };
        if entries[index].is_directory {
            return Ok(());
        }
        if member.encrypted {
            return Err(Error::Unsupported(
                "encrypted ARJ members are not supported".to_string(),
            ));
        }

        let (data, packed, size, crc, codec) =
            (member.data, member.packed, member.size, member.crc, member.codec);
        if codec == Codec::None {
            return Ok(());
        }

        // The checksum covers the decompressed bytes, so it is only computed when the archive has
        // one: a stored member's header leaves the field at zero.
        let mut check = (crc != 0).then(crc32fast::Hasher::new);
        match codec {
            Codec::Stored => {
                if packed != size {
                    return Err(Error::Damaged(format!(
                        "a stored ARJ member is {packed} bytes on disk but claims {size}"
                    )));
                }
                file.seek(SeekFrom::Start(data))?;
                let mut left = size;
                while left > 0 {
                    let want = usize::try_from(left.min(buffer.len() as u64)).expect("bounded");
                    let read = file.read(&mut buffer[..want])?;
                    if read == 0 {
                        return Err(Error::Damaged(
                            "a stored ARJ member ends before its size does".to_string(),
                        ));
                    }
                    if let Some(check) = check.as_mut() {
                        check.update(&buffer[..read]);
                    }
                    out.write_all(&buffer[..read])?;
                    left -= read as u64;
                }
            }
            Codec::Lha => {
                // ARJ's own variant of the LHA coder keeps a 26 KiB window, which is the size whose
                // offset codes are five bits wide — the shape `-lh6-` names.
                file.seek(SeekFrom::Start(data))?;
                let payload = Limited {
                    file: file.try_clone()?,
                    left: packed,
                };
                let mut reader = codec::lha::decoder("-lh6-", Box::new(payload), size)?;
                copy_and_hash(&mut *reader, size, out, &mut check)?;
            }
            Codec::Lzss => {
                file.seek(SeekFrom::Start(data))?;
                let payload = Limited {
                    file: file.try_clone()?,
                    left: packed,
                };
                let mut reader = LzssReader::new(payload, size)?;
                copy_and_hash(&mut reader, size, out, &mut check)?;
            }
            Codec::None => {}
        }

        if let Some(check) = check {
            let computed = check.finalize();
            if computed != crc {
                return Err(Error::Damaged(format!(
                    "{} in this ARJ archive is checksummed {computed:08x} but claims {crc:08x}",
                    entries[index].name
                )));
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
        let Arj {
            file,
            entries,
            members,
            buffer,
        } = self;
        let member = match members.get(index) {
            Some(member) => member,
            None => {
                return Err(Error::Other(format!(
                    "there is no entry {index} in this archive"
                )))
            }
        };
        let (data, packed, size, codec) = (member.data, member.packed, member.size, member.codec);
        if offset >= size || entries[index].is_directory {
            return Ok(());
        }
        if member.encrypted {
            return Err(Error::Unsupported(
                "encrypted ARJ members are not supported".to_string(),
            ));
        }
        let wanted = (len as u64).min(size - offset);

        if codec == Codec::Stored {
            // Stored bytes are where the header says they are, so the range is a plain read,
            // streamed in bounded chunks through the archive's scratch buffer.
            let at = data.checked_add(offset).ok_or_else(|| {
                Error::Damaged("the requested range starts past the end of the file".to_string())
            })?;
            file.seek(SeekFrom::Start(at))?;
            let mut left = wanted;
            while left > 0 {
                let want = usize::try_from(left.min(buffer.len() as u64)).expect("bounded");
                file.read_exact(&mut buffer[..want])?;
                out.write_all(&buffer[..want])?;
                left -= want as u64;
            }
            return Ok(());
        }
        if codec == Codec::None {
            return Ok(());
        }

        // The other codecs are one stream, so the range is reached by decoding what precedes it.
        file.seek(SeekFrom::Start(data))?;
        let payload = Limited {
            file: file.try_clone()?,
            left: packed,
        };
        let mut reader: Box<dyn Read + Send> = match codec {
            Codec::Lha => codec::lha::decoder("-lh6-", Box::new(payload), size)?,
            _ => Box::new(LzssReader::new(payload, size)?),
        };

        let mut skip = offset;
        let mut scratch = [0u8; 32 * 1024];
        while skip > 0 {
            let want = usize::try_from(skip.min(scratch.len() as u64)).expect("bounded");
            let read = reader.read(&mut scratch[..want])?;
            if read == 0 {
                return Ok(());
            }
            skip -= read as u64;
        }
        let mut left = wanted;
        while left > 0 {
            let want = usize::try_from(left.min(scratch.len() as u64)).expect("bounded");
            let read = reader.read(&mut scratch[..want])?;
            if read == 0 {
                break;
            }
            out.write_all(&scratch[..read])?;
            left -= read as u64;
        }
        Ok(())
    }
}

/// Copies exactly `size` bytes out of a decoder, hashing them only when a checksum is present.
fn copy_and_hash(
    reader: &mut dyn Read,
    size: u64,
    out: &mut dyn Write,
    check: &mut Option<crc32fast::Hasher>,
) -> Result<()> {
    let mut left = size;
    let mut buffer = [0u8; 32 * 1024];
    while left > 0 {
        let want = usize::try_from(left.min(buffer.len() as u64)).expect("bounded");
        let read = reader.read(&mut buffer[..want])?;
        if read == 0 {
            return Err(Error::Damaged(
                "the ARJ member ends before its size does".to_string(),
            ));
        }
        if let Some(check) = check.as_mut() {
            check.update(&buffer[..read]);
        }
        out.write_all(&buffer[..read])?;
        left -= read as u64;
    }
    Ok(())
}

// ---------------------------------------------------------------------------------------------
// Blocks and headers
// ---------------------------------------------------------------------------------------------

/// One header block, already read.
struct Block {
    /// The header's bytes, without the signature, size or checksum.
    bytes: Vec<u8>,
    /// Where the next block starts.
    end: u64,
}

/// Reads the block at `at`, checking its signature and its checksum.
fn read_block(file: &mut File, at: u64, length: u64) -> Result<Block> {
    if at + 4 > length {
        return Err(Error::Damaged(format!(
            "the ARJ header at {at} runs past the end of the file"
        )));
    }
    let mut head = [0u8; 4];
    file.seek(SeekFrom::Start(at))?;
    file.read_exact(&mut head)?;
    if head[..2] != SIGNATURE {
        return Err(Error::Damaged(format!(
            "the ARJ header at {at} does not start with its signature"
        )));
    }

    let size = u16::from_le_bytes([head[2], head[3]]);
    if size == 0 {
        // The end of the chain; there is no checksum behind it.
        return Ok(Block {
            bytes: Vec::new(),
            end: at + 4,
        });
    }
    if size > BLOCK_LIMIT {
        return Err(Error::Damaged(format!(
            "the ARJ header at {at} claims {size} bytes, more than any header has"
        )));
    }

    let size = usize::from(size);
    let end = at + 4 + size as u64 + 4;
    if end > length {
        return Err(Error::Damaged(format!(
            "the ARJ header at {at} runs past the end of the file"
        )));
    }
    let mut bytes = vec![0u8; size + 4];
    file.read_exact(&mut bytes)?;

    let claimed = u32::from_le_bytes(bytes[size..].try_into().expect("four bytes"));
    let computed = crc32fast::hash(&bytes[..size]);
    if claimed != computed {
        return Err(Error::Damaged(format!(
            "the ARJ header at {at} is checksummed {computed:08x} but claims {claimed:08x}"
        )));
    }
    bytes.truncate(size);

    Ok(Block { bytes, end })
}

/// Walks the extended-header chain that follows a header block, and says where the data starts.
fn skip_extended(file: &mut File, at: u64, length: u64) -> Result<u64> {
    let mut cursor = at;
    loop {
        if cursor + 2 > length {
            return Err(Error::Damaged(
                "an ARJ extended-header chain runs past the end of the file".to_string(),
            ));
        }
        let mut size = [0u8; 2];
        file.seek(SeekFrom::Start(cursor))?;
        file.read_exact(&mut size)?;
        let size = u16::from_le_bytes(size);
        if size == 0 {
            // The terminator: a bare zero word, which is where the data begins.
            return Ok(cursor + 2);
        }

        let end = cursor + 2 + u64::from(size) + 4;
        if end > length {
            return Err(Error::Damaged(format!(
                "an ARJ extended header at {cursor} claims {size} bytes, past the end of the file"
            )));
        }
        let mut bytes = vec![0u8; usize::from(size) + 4];
        file.read_exact(&mut bytes)?;
        let claimed = u32::from_le_bytes(
            bytes[usize::from(size)..].try_into().expect("four bytes"),
        );
        let computed = crc32fast::hash(&bytes[..usize::from(size)]);
        if claimed != computed {
            return Err(Error::Damaged(format!(
                "the ARJ extended header at {cursor} is checksummed {computed:08x} but claims \
                 {claimed:08x}"
            )));
        }
        cursor = end;
    }
}

/// A NUL-terminated string, and how many bytes it took.
fn read_string(bytes: &[u8], at: usize) -> Option<&[u8]> {
    let rest = bytes.get(at..)?;
    let end = rest.iter().position(|byte| *byte == 0)?;
    Some(&rest[..end])
}

/// MS-DOS packed date and time words as Unix milliseconds.
fn dos_time(stamp: u32) -> Option<i64> {
    if stamp == 0 {
        return None;
    }
    // ARJ stores the DOS date in the high half and the time in the low half.
    let time = (stamp >> 16) as u16;
    let date = (stamp & 0xffff) as u16;
    let day = i64::from(date & 0x1f);
    let month = i64::from((date >> 5) & 0x0f);
    let year = 1980 + i64::from((date >> 9) & 0x7f);
    let second = i64::from(time & 0x1f) * 2;
    let minute = i64::from((time >> 5) & 0x3f);
    let hour = i64::from((time >> 11) & 0x1f);
    if month == 0 || day == 0 || month > 12 || hour > 23 || minute > 59 || second > 59 {
        return None;
    }
    Some((days_from_civil(year, month, day) * 86_400 + hour * 3_600 + minute * 60 + second) * 1_000)
}

/// Days since 1970-01-01 for a proleptic Gregorian date (Howard Hinnant's algorithm).
fn days_from_civil(year: i64, month: i64, day: i64) -> i64 {
    let year = if month <= 2 { year - 1 } else { year };
    let era = if year >= 0 { year } else { year - 399 } / 400;
    let year_of_era = year - era * 400;
    let month_index = (month + 9) % 12;
    let day_of_year = (153 * month_index + 2) / 5 + day - 1;
    let day_of_era = year_of_era * 365 + year_of_era / 4 - year_of_era / 100 + day_of_year;
    era * 146_097 + day_of_era - 719_468
}

/// A member name: separators become forward slashes, and the bytes are read as CP437 unless the
/// visitor named another code page.
fn decode_name(bytes: &[u8], codepage: Option<&'static encoding_rs::Encoding>) -> String {
    let normalized: Vec<u8> = bytes
        .iter()
        .map(|byte| if *byte == b'\\' { b'/' } else { *byte })
        .collect();

    let name = match codepage {
        Some(codepage) => codepage.decode(&normalized).0.into_owned(),
        None => cp437(&normalized),
    };
    name.trim_start_matches('/').trim_end_matches('/').to_string()
}

/// CP437's upper half. encoding_rs carries the code pages Windows kept, and CP437 — the DOS one
/// ARJ was written on, with its box-drawing characters — is not among them.
fn cp437(bytes: &[u8]) -> String {
    const HIGH: [char; 128] = [
        'Ç', 'ü', 'é', 'â', 'ä', 'à', 'å', 'ç', 'ê', 'ë', 'è', 'ï', 'î', 'ì', 'Ä', 'Å', 'É', 'æ',
        'Æ', 'ô', 'ö', 'ò', 'û', 'ù', 'ÿ', 'Ö', 'Ü', '¢', '£', '¥', '₧', 'ƒ', 'á', 'í', 'ó', 'ú',
        'ñ', 'Ñ', 'ª', 'º', '¿', '⌐', '¬', '½', '¼', '¡', '«', '»', '░', '▒', '▓', '│', '┤', '╡',
        '╢', '╖', '╕', '╣', '║', '╗', '╝', '╜', '╛', '┐', '└', '┴', '┬', '├', '─', '┼', '╞', '╟',
        '╚', '╔', '╩', '╦', '╠', '═', '╬', '╧', '╨', '╤', '╥', '╙', '╘', '╒', '╓', '╫', '╪', '┘',
        '┌', '█', '▄', '▌', '▐', '▀', 'α', 'ß', 'Γ', 'π', 'Σ', 'σ', 'µ', 'τ', 'Φ', 'Θ', 'Ω', 'δ',
        '∞', 'φ', 'ε', '∩', '≡', '±', '≥', '≤', '⌠', '⌡', '÷', '≈', '°', '∙', '·', '√', 'ⁿ', '²',
        '■', '\u{a0}',
    ];

    bytes
        .iter()
        .map(|byte| {
            if *byte < 0x80 {
                char::from(*byte)
            } else {
                HIGH[usize::from(*byte) - 0x80]
            }
        })
        .collect()
}

/// The member's bytes, limited to the length its header declared.
struct Limited {
    file: File,
    left: u64,
}

impl Read for Limited {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        if self.left == 0 {
            return Ok(0);
        }
        let want = usize::try_from(self.left.min(out.len() as u64)).unwrap_or(out.len());
        let read = self.file.read(&mut out[..want])?;
        self.left -= read as u64;
        Ok(read)
    }
}

// ---------------------------------------------------------------------------------------------
// ARJ's own LZSS (method 4)
// ---------------------------------------------------------------------------------------------

/// A bit reader that takes the most significant bit first, which is how ARJ packs its commands.
struct Bits<R> {
    input: R,
    buffer: [u8; 4096],
    at: usize,
    len: usize,
    accumulator: u32,
    bits: u32,
}

impl<R: Read> Bits<R> {
    fn new(input: R) -> Self {
        Self {
            input,
            buffer: [0; 4096],
            at: 0,
            len: 0,
            accumulator: 0,
            bits: 0,
        }
    }

    /// The next `count` bits, without consuming them.
    ///
    /// The last command of a member is shorter than the widest peek the decoder makes, and ARJ
    /// writers do not pad the stream, so a peek past the end reads zeros. Only what a command
    /// really consumes has to be there.
    fn peek(&mut self, count: u32) -> Result<u32> {
        while self.bits < count {
            if self.at == self.len {
                self.len = self.input.read(&mut self.buffer)?;
                self.at = 0;
                if self.len == 0 {
                    // Zero-pad: the bits past the end of the member are not part of any command.
                    self.accumulator <<= 8;
                    self.bits += 8;
                    continue;
                }
            }
            self.accumulator = (self.accumulator << 8) | u32::from(self.buffer[self.at]);
            self.at += 1;
            self.bits += 8;
        }
        Ok((self.accumulator >> (self.bits - count)) & ((1u32 << count) - 1))
    }

    /// Throws away `count` bits that were peeked.
    fn consume(&mut self, count: u32) {
        self.bits -= count;
        self.accumulator &= (1u32 << self.bits) - 1;
    }
}

/// The decoder for compression method 4, which is ARJ's own LZSS.
///
/// The command encoding is fixed rather than Huffman-coded: a command opens with fourteen bits; if
/// the top one is clear the next eight are a literal byte, otherwise the position of the first
/// clear bit says how many bits the match length uses, and a second thirteen-bit field, prefixed
/// by the four bits that say how wide it is, holds the distance.
struct LzssReader<R> {
    bits: Bits<R>,
    /// The LZSS ring: fixed size, written round robin, with `filled` bytes valid behind the cursor.
    history: Vec<u8>,
    at: usize,
    filled: usize,
    output: Vec<u8>,
    out_at: usize,
    produced: u64,
    limit: u64,
    ended: bool,
}

impl<R: Read> LzssReader<R> {
    fn new(input: R, size: u64) -> Result<Self> {
        Ok(Self {
            bits: Bits::new(input),
            history: vec![0; LZSS_WINDOW],
            at: 0,
            filled: 0,
            output: Vec::with_capacity(LZSS_WINDOW),
            out_at: 0,
            produced: 0,
            limit: size,
            ended: false,
        })
    }

    fn push(&mut self, byte: u8) {
        self.history[self.at] = byte;
        self.at = (self.at + 1) % LZSS_WINDOW;
        if self.filled < LZSS_WINDOW {
            self.filled += 1;
        }
        self.output.push(byte);
        self.produced += 1;
    }

    /// Copies `count` bytes from `distance` back, which may overlap what it writes.
    ///
    /// The distance is counted from zero — the byte one place back is distance zero — which is what
    /// the encoder's own window does, so a match can never reach in front of the member's first
    /// byte.
    fn copy(&mut self, distance: usize, count: usize) -> Result<()> {
        if distance >= self.filled {
            return Err(Error::Damaged(format!(
                "an ARJ match reaches {distance} entries back, further than the member goes"
            )));
        }
        let mut index = (self.at + LZSS_WINDOW - distance - 1) % LZSS_WINDOW;
        for _ in 0..count {
            let byte = self.history[index];
            self.push(byte);
            index = (index + 1) % LZSS_WINDOW;
        }
        Ok(())
    }

    /// Decodes the next stretch of commands into `output`.
    fn fill(&mut self) -> Result<()> {
        self.output.clear();
        self.out_at = 0;

        while self.produced < self.limit && self.output.len() < 32 * 1024 {
            let value = self.bits.peek(14)?;
            if value & (1 << 13) == 0 {
                // A literal: the bit that said so, then eight bits of byte.
                self.bits.consume(1 + 8);
                let byte = (value >> 5) as u8;
                self.push(byte);
                continue;
            }

            let mut width = 1;
            let mut flag = 1u32 << 12;
            while width < 7 {
                if value & flag == 0 {
                    break;
                }
                flag >>= 1;
                width += 1;
            }
            let read = (if width != 7 { 1 } else { 0 }) + width * 2;
            let mask = (1u32 << width) - 1;
            let low = (value >> (14 - read)) & mask;
            let length = (mask + 3 - 1 + low) as usize;
            self.bits.consume(read);

            let value = self.bits.peek(17)?;
            let (width, mut read) = if value & (1 << 16) == 0 {
                (9u32, 1u32)
            } else if value & (1 << 15) == 0 {
                (10, 1)
            } else if value & (1 << 14) == 0 {
                (11, 1)
            } else if value & (1 << 13) == 0 {
                (12, 1)
            } else {
                (13, 0)
            };
            read += width + width - 9;
            let mask = (1u32 << width) - 1;
            let distance = ((1u32 << width) - (1 << 9) + ((value >> (17 - read)) & mask)) as usize;
            self.bits.consume(read);

            if self.produced + length as u64 > self.limit {
                return Err(Error::Damaged(
                    "an ARJ match writes past the end of its member".to_string(),
                ));
            }
            self.copy(distance, length)?;
        }

        if self.produced >= self.limit {
            self.ended = true;
        }
        Ok(())
    }
}

impl<R: Read> Read for LzssReader<R> {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        loop {
            if self.out_at < self.output.len() {
                let take = (self.output.len() - self.out_at).min(out.len());
                out[..take].copy_from_slice(&self.output[self.out_at..self.out_at + take]);
                self.out_at += take;
                return Ok(take);
            }
            if self.ended {
                return Ok(0);
            }
            self.fill()
                .map_err(|error| io::Error::new(io::ErrorKind::InvalidData, error))?;
            if self.output.is_empty() && !self.ended {
                return Ok(0);
            }
        }
    }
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
    fn the_dos_stamp_is_read_as_a_local_time() {
        // 2024-05-17 10:30:12 in ARJ's half-swapped order: date in the low half, time in the high.
        let date: u32 = ((2024 - 1980) << 9) | (5 << 5) | 17;
        let time: u32 = (10 << 11) | (30 << 5) | (12 / 2);
        let stamp = (time << 16) | date;
        assert_eq!(dos_time(stamp), Some(1_715_941_812_000));
        assert_eq!(dos_time(0), None);
    }

    #[test]
    fn cp437_names_keep_their_box_drawing() {
        assert_eq!(cp437(b"FILE.TXT"), "FILE.TXT");
        assert_eq!(cp437(&[0x82, 0xB0]), "é░");
    }
}
