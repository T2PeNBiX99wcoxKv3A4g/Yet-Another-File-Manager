//! AR, and the two packages built on it.
//!
//! An `ar` archive is a fixed 60-byte text header, a name and a padded body per member. `deb` is an
//! `ar` whose first member is `debian-binary`, and `rpm` is a 96-byte lead, a signature header, a
//! header, and then a payload that is almost always a compressed cpio.
//!
//! Both packages are read one level down: the payload is decompressed while the index is built (up to
//! `NESTED_COMPRESSED`, so opening a package stays bounded) and its members are listed next to the
//! member that holds them. A `deb` keeps the area a nested name came from, as in `control/control` and
//! `data/usr/bin/xp`; an `rpm` lists the payload's members as its cpio labels them. A payload that
//! cannot be walked — damaged, or compressed in a framing this crate cannot open — leaves the package
//! readable as its outer members, which is the honest answer rather than a failed open.
//!
//! gzip has no [`Method`] to name it — the codec boundary names compressors a container compresses
//! *with*, while a package payload is framed by the stream format itself — so its decoder comes from
//! `flate2`.
//!
//! A damaged header is an error, never a panic: every length is checked against the file before it is
//! believed.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};

use super::cpio::{self, Member};
use super::{Archive, Entry, Method, OpenOptions};
use crate::codec::{self, Reader};
use crate::error::{Error, Result};
use crate::format::Format;

const AR_MAGIC: &[u8] = b"!<arch>\n";
const HEADER: u64 = 60;
const RPM_LEAD: u64 = 96;
const RPM_LEAD_MAGIC: [u8; 4] = [0xED, 0xAB, 0xEE, 0xDB];
const RPM_HEADER_MAGIC: [u8; 4] = [0x8E, 0xAD, 0xE8, 0x01];
/// `PAYLOADCOMPRESSOR`: how the payload was compressed.
const TAG_COMPRESSOR: u32 = 1125;
/// `PAYLOADFORMAT`: almost always `cpio`.
const TAG_FORMAT: u32 = 1124;
/// A payload bigger than this is listed as one member instead of being unpacked during `open`.
const NESTED_COMPRESSED: u64 = 64 << 20;
/// A payload that expands past this is not walked at all, so a compression bomb cannot turn opening a
/// small file into minutes of work.
const NESTED_DECODED: u64 = 256 << 20;
/// The GNU long-name table has to be read whole, so it gets a bound too.
const TABLE_LIMIT: u64 = 16 << 20;
/// How many nested members a package may add to its index.
const NESTED_LIMIT: usize = 500_000;

/// Opens an `ar`, a `deb` or an `rpm`, by what the file holds.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < AR_MAGIC.len() as u64 {
        return Err(Error::Damaged(
            "the file is too short to be an archive".to_string(),
        ));
    }

    let mut magic = [0u8; 8];
    read_at(&mut file, 0, &mut magic)?;
    let archive = if magic == AR_MAGIC {
        ar(path, &options)?
    } else if magic[..4] == RPM_LEAD_MAGIC {
        rpm(path, &options)?
    } else {
        return Err(Error::Damaged(
            "the file starts with neither an ar nor an rpm signature".to_string(),
        ));
    };
    Ok(Box::new(archive))
}

/// The archive itself: the index, and where each member's bytes are.
pub struct Ar {
    path: PathBuf,
    file: File,
    format: Format,
    entries: Vec<Entry>,
    plans: Vec<Plan>,
}

/// How to reach one member's bytes.
#[derive(Clone, Copy)]
enum Plan {
    /// A slice of the file, which makes a range read a seek.
    Direct { offset: u64, size: u64 },
    /// A member of an embedded payload: decompress the holder, then step to `offset`.
    Embedded {
        holder: u64,
        holder_size: u64,
        codec: Codec,
        offset: u64,
        size: u64,
    },
}

impl Archive for Ar {
    fn format(&self) -> Format {
        self.format.clone()
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let plan = *self
            .plans
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;

        match plan {
            Plan::Direct { offset, size } => {
                if size == 0 {
                    return Ok(());
                }
                self.file.seek(SeekFrom::Start(offset))?;
                let mut source = (&mut self.file).take(size);
                let copied = std::io::copy(&mut source, out)?;
                if copied != size {
                    return Err(truncated());
                }
                Ok(())
            }
            Plan::Embedded {
                holder,
                holder_size,
                codec,
                offset,
                size,
            } => {
                let mut file = File::open(&self.path)?;
                file.seek(SeekFrom::Start(holder))?;
                let mut reader = codec.reader(Box::new(file.take(holder_size)))?;
                step(&mut *reader, offset)?;
                let copied = std::io::copy(&mut reader.take(size), out)?;
                if copied != size {
                    return Err(truncated());
                }
                Ok(())
            }
        }
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        match self.plans.get(index).copied() {
            Some(Plan::Direct { offset: at, size }) => {
                if offset >= size {
                    return Ok(());
                }
                let want = len.min((size - offset) as usize);
                self.file.seek(SeekFrom::Start(at + offset))?;
                let mut source = (&mut self.file).take(want as u64);
                let copied = std::io::copy(&mut source, out)?;
                if copied != want as u64 {
                    return Err(truncated());
                }
                Ok(())
            }
            Some(Plan::Embedded { .. }) => Err(Error::Unsupported(
                "a member inside a compressed package payload cannot be read from the middle"
                    .to_string(),
            )),
            None => Err(Error::Damaged(format!("there is no member {index}"))),
        }
    }
}

/// One member found while reading, before it becomes an [`Entry`].
struct Found {
    name: String,
    offset: u64,
    size: u64,
    is_directory: bool,
    mode: u32,
    mtime: Option<i64>,
}

/// Reads an `ar`, and down into the payload of a `deb` when it is one.
fn ar(path: &Path, options: &OpenOptions) -> Result<Ar> {
    let records = records(path)?;
    let package = records
        .first()
        .is_some_and(|record| record.name == "debian-binary");

    let mut entries = Vec::new();
    let mut plans = Vec::new();
    for record in &records {
        push(
            &mut entries,
            &mut plans,
            record.name.clone(),
            record,
            Plan::Direct {
                offset: record.offset,
                size: record.size,
            },
        );
    }

    if package {
        for holder in &records {
            let Some(area) = deb_area(&holder.name) else {
                continue;
            };
            if holder.size > NESTED_COMPRESSED {
                continue;
            }

            let codec = Codec::of_name(&holder.name);
            let Ok(found) = embedded_tar(path, holder, codec, options) else {
                continue;
            };
            for child in &found {
                push(
                    &mut entries,
                    &mut plans,
                    format!("{area}/{}", child.name),
                    child,
                    Plan::Embedded {
                        holder: holder.offset,
                        holder_size: holder.size,
                        codec,
                        offset: child.offset,
                        size: child.size,
                    },
                );
            }
        }
    }

    Ok(Ar {
        path: path.to_path_buf(),
        file: File::open(path)?,
        format: if package { Format::Deb } else { Format::Ar },
        entries,
        plans,
    })
}

/// Reads an `rpm`: past the lead, past the signature header, into the header and then its payload.
fn rpm(path: &Path, options: &OpenOptions) -> Result<Ar> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < RPM_LEAD + 16 {
        return Err(Error::Damaged(
            "the rpm is too short to hold a lead".to_string(),
        ));
    }

    let mut lead = [0u8; RPM_LEAD as usize];
    read_at(&mut file, 0, &mut lead)?;
    if lead[..4] != RPM_LEAD_MAGIC {
        return Err(Error::Damaged("the rpm lead has no magic".to_string()));
    }

    // The signature header is described by its own 16-byte preamble; it is only stepped over here.
    let (signature_entries, signature_size) = rpm_preamble(&mut file, RPM_LEAD)?;
    let after_signature = RPM_LEAD + align8(16 + signature_entries * 16 + signature_size);
    if after_signature >= length {
        return Err(Error::Damaged(
            "the rpm ends inside its signature".to_string(),
        ));
    }

    let (count, data_size) = rpm_preamble(&mut file, after_signature)?;
    let blob = 16 + count * 16 + data_size;
    if blob > 16 << 20 {
        return Err(Error::Damaged(
            "the rpm header is implausibly long".to_string(),
        ));
    }
    if after_signature + align8(blob) > length {
        return Err(Error::Damaged(
            "the rpm ends inside its header".to_string(),
        ));
    }

    let mut header = vec![0u8; blob as usize];
    read_at(&mut file, after_signature, &mut header)?;
    let compressor = header_tag(&header, count, TAG_COMPRESSOR);
    let format = header_tag(&header, count, TAG_FORMAT);

    let payload_at = after_signature + align8(blob);
    let payload_size = length - payload_at;
    let mut head = [0u8; 6];
    let probe = payload_size.min(head.len() as u64) as usize;
    if probe > 0 {
        read_at(&mut file, payload_at, &mut head[..probe])?;
    }
    let codec = codec_of(compressor.as_deref(), &head[..probe]);

    let payload = Found {
        name: format!(
            "payload.{}{}",
            format.as_deref().unwrap_or("cpio"),
            codec.suffix()
        ),
        offset: payload_at,
        size: payload_size,
        is_directory: false,
        mode: 0,
        mtime: None,
    };

    let mut entries = Vec::new();
    let mut plans = Vec::new();
    push(
        &mut entries,
        &mut plans,
        payload.name.clone(),
        &payload,
        Plan::Direct {
            offset: payload_at,
            size: payload_size,
        },
    );

    if payload_size <= NESTED_COMPRESSED {
        if let Ok(found) = embedded_cpio(path, &payload, codec, options) {
            for child in &found {
                push(
                    &mut entries,
                    &mut plans,
                    child.name.clone(),
                    child,
                    Plan::Embedded {
                        holder: payload_at,
                        holder_size: payload_size,
                        codec,
                        offset: child.offset,
                        size: child.size,
                    },
                );
            }
        }
    }

    Ok(Ar {
        path: path.to_path_buf(),
        file,
        format: Format::Rpm,
        entries,
        plans,
    })
}

/// Reads one rpm header preamble and checks its magic.
fn rpm_preamble(file: &mut File, at: u64) -> Result<(u64, u64)> {
    let mut preamble = [0u8; 16];
    read_at(file, at, &mut preamble)?;
    if preamble[..4] != RPM_HEADER_MAGIC {
        return Err(Error::Damaged(
            "an rpm header has no magic of its own".to_string(),
        ));
    }
    Ok((
        u64::from(be32(&preamble[8..12])),
        u64::from(be32(&preamble[12..16])),
    ))
}

/// The string a header tag holds, when the tag is there and is a string.
fn header_tag(bytes: &[u8], count: u64, wanted: u32) -> Option<String> {
    let data = 16 + count as usize * 16;
    if bytes.len() < data {
        return None;
    }
    for entry in 0..count as usize {
        let at = 16 + entry * 16;
        if be32(&bytes[at..at + 4]) != wanted {
            continue;
        }
        // Only the string types are read: a payload is named by a string, never by an integer.
        if be32(&bytes[at + 4..at + 8]) != 6 {
            return None;
        }
        let offset = be32(&bytes[at + 8..at + 12]) as usize;
        let length = be32(&bytes[at + 12..at + 16]) as usize;
        let start = data.checked_add(offset)?;
        let end = start.checked_add(length)?;
        return Some(cstr(bytes.get(start..end)?));
    }
    None
}

/// Walks the members of an `ar` header chain.
fn records(path: &Path) -> Result<Vec<Found>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < AR_MAGIC.len() as u64 {
        return Err(Error::Damaged(
            "the file is too short to be an ar".to_string(),
        ));
    }

    let mut records = Vec::new();
    let mut table: Option<Vec<u8>> = None;
    let mut at = AR_MAGIC.len() as u64;
    while at < length {
        if at + HEADER > length {
            return Err(Error::Damaged(
                "an ar member header is cut short".to_string(),
            ));
        }

        let mut header = [0u8; HEADER as usize];
        read_at(&mut file, at, &mut header)?;
        if &header[58..60] != b"`\n" {
            return Err(Error::Damaged(
                "an ar member header has no terminator".to_string(),
            ));
        }

        let frame = decimal(&header[48..58])
            .filter(|size| *size >= 0)
            .ok_or_else(|| Error::Damaged("an ar member has no size".to_string()))? as u64;
        let mut offset = at + HEADER;
        if offset + frame > length {
            return Err(Error::Damaged(
                "an ar member runs past the end of the file".to_string(),
            ));
        }
        let mut size = frame;
        let field = String::from_utf8_lossy(trim(&header[0..16])).into_owned();

        // The next header always follows the member as it was framed, whatever the name does to it.
        let next = offset + frame + (frame & 1);

        if field == "//" {
            if frame > TABLE_LIMIT {
                return Err(Error::Damaged(
                    "the ar long-name table is implausibly long".to_string(),
                ));
            }
            table = Some(read_vec(&mut file, offset, frame)?);
            at = next;
            continue;
        }
        // The symbol tables the two ar flavours write are indexes, not members.
        if field == "/" || field == "/SYM64/" || field.starts_with("__.SYMDEF") {
            at = next;
            continue;
        }

        let name = if let Some(length) = field.strip_prefix("#1/") {
            // BSD: the name is the first bytes of the body, and the body starts after it.
            let length = decimal(length.as_bytes())
                .filter(|length| *length >= 0)
                .ok_or_else(|| Error::Damaged("a BSD ar name has no length".to_string()))?
                as u64;
            if length > size || length > 4096 {
                return Err(Error::Damaged(
                    "a BSD ar name is longer than its member".to_string(),
                ));
            }
            let name = read_vec(&mut file, offset, length)?;
            offset += length;
            size -= length;
            cstr(&name)
        } else if let Some(reference) = field
            .strip_prefix('/')
            .filter(|rest| !rest.is_empty() && rest.bytes().all(|byte| byte.is_ascii_digit()))
        {
            // GNU: the name is a line of the `//` table, at that byte offset.
            let reference: usize = reference
                .parse()
                .map_err(|_| Error::Damaged("an ar long name has no offset".to_string()))?;
            let table = table.as_ref().ok_or_else(|| {
                Error::Damaged("an ar long name refers to a table that is not there".to_string())
            })?;
            let rest = table.get(reference..).ok_or_else(|| {
                Error::Damaged("an ar long name starts past its table".to_string())
            })?;
            let end = rest
                .iter()
                .position(|byte| *byte == b'\n')
                .unwrap_or(rest.len());
            String::from_utf8_lossy(rest[..end].trim_ascii_end()).into_owned()
        } else {
            field
        };

        let name = name.trim_end_matches('/').to_string();
        if !name.is_empty() {
            let modified = decimal(&header[16..28]).filter(|seconds| *seconds != 0);
            records.push(Found {
                name,
                offset,
                size,
                is_directory: false,
                mode: octal(&header[40..48]) as u32,
                mtime: modified.map(|seconds| seconds * 1000),
            });
        }
        at = next;
    }
    Ok(records)
}

/// Turns one found member into an entry and its plan.
fn push(entries: &mut Vec<Entry>, plans: &mut Vec<Plan>, name: String, found: &Found, plan: Plan) {
    let size = if found.is_directory { 0 } else { found.size };
    entries.push(Entry {
        index: entries.len(),
        name,
        is_directory: found.is_directory,
        size,
        compressed: size,
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: found.mtime,
        attributes: found.mode,
    });
    plans.push(plan);
}

/// The `control` or `data` area of a `deb`, when `name` is one of its payload tarballs.
fn deb_area(name: &str) -> Option<&str> {
    let stem = [".gz", ".bz2", ".xz", ".zst"]
        .into_iter()
        .find_map(|suffix| name.strip_suffix(suffix))
        .unwrap_or(name);
    stem.strip_suffix(".tar")
        .filter(|area| *area == "control" || *area == "data")
}

/// Lists a `deb`'s payload tarball: decompress the member, then read the 512-byte headers.
fn embedded_tar(
    path: &Path,
    holder: &Found,
    codec: Codec,
    options: &OpenOptions,
) -> Result<Vec<Found>> {
    let mut file = File::open(path)?;
    file.seek(SeekFrom::Start(holder.offset))?;
    let mut reader = codec.reader(Box::new(file.take(holder.size)))?;
    let mut source = Counted {
        inner: &mut *reader,
        position: 0,
    };
    tar_walk(&mut source, options)
}

/// Lists an `rpm` payload: decompress it, then walk the cpio inside.
fn embedded_cpio(
    path: &Path,
    holder: &Found,
    codec: Codec,
    options: &OpenOptions,
) -> Result<Vec<Found>> {
    let mut file = File::open(path)?;
    file.seek(SeekFrom::Start(holder.offset))?;
    let mut reader = codec.reader(Box::new(file.take(holder.size)))?;
    let mut source = Counted {
        inner: &mut *reader,
        position: 0,
    };
    let members: Vec<Member> = cpio::walk_stream(&mut source, options)?;
    Ok(members
        .into_iter()
        .map(|member| Found {
            name: member.name,
            offset: member.offset,
            size: member.size,
            is_directory: member.is_directory,
            mode: member.mode,
            mtime: member.mtime,
        })
        .collect())
}

/// A decoded stream, with the position the nested member offsets are counted from.
struct Counted<'a> {
    inner: &'a mut dyn Read,
    position: u64,
}

impl Read for Counted<'_> {
    fn read(&mut self, bytes: &mut [u8]) -> std::io::Result<usize> {
        let read = self.inner.read(bytes)?;
        self.position += read as u64;
        Ok(read)
    }
}

impl Counted<'_> {
    fn skip(&mut self, bytes: u64) -> Result<()> {
        let copied = std::io::copy(&mut (&mut self.inner).take(bytes), &mut std::io::sink())?;
        self.position += copied;
        if copied != bytes {
            return Err(truncated());
        }
        Ok(())
    }
}

/// Reads the tar headers of a decoded stream far enough to name every member.
///
/// This is deliberately not the TAR reader: a package payload has to be walked through a decoder and
/// then read back through the same decoder, so only the header fields are taken here, and the offsets
/// are kept for [`Plan::Embedded`].
fn tar_walk(source: &mut Counted<'_>, options: &OpenOptions) -> Result<Vec<Found>> {
    let mut found = Vec::new();
    let mut long_name: Option<String> = None;
    loop {
        if source.position > NESTED_DECODED || found.len() >= NESTED_LIMIT {
            return Err(Error::Other(
                "the payload expands further than a listing will unpack".to_string(),
            ));
        }

        let mut header = [0u8; 512];
        if !fill(source, &mut header)? || header.iter().all(|byte| *byte == 0) {
            break;
        }

        let size = octal(&header[124..136]);
        let offset = source.position;
        let kind = header[156];

        // A GNU long name is a member of its own whose body is the next member's name.
        if kind == b'L' {
            let mut raw = vec![0u8; size.min(8192) as usize];
            fill(source, &mut raw)?;
            skip_blocks(source, size)?;
            long_name = Some(cpio::decode(terminated(&raw), options.codepage));
            continue;
        }
        // pax and global headers describe the members around them; neither is a member.
        if kind == b'x' || kind == b'g' {
            skip_blocks(source, size)?;
            continue;
        }

        let name = match long_name.take() {
            Some(name) => name,
            None => cpio::decode(&tar_name(&header), options.codepage),
        };
        let directory = kind == b'5';
        let modified = octal(&header[136..148]);

        // The trailing slash is how a tar marks a directory, not part of its name.
        let display = if directory {
            format!("{name}/")
        } else {
            name
        };
        if let Some(name) = cpio::normalize(&display) {
            found.push(Found {
                name,
                offset,
                size: if directory { 0 } else { size },
                is_directory: directory,
                mode: octal(&header[100..108]) as u32,
                mtime: if modified == 0 {
                    None
                } else {
                    Some(modified as i64 * 1000)
                },
            });
        }
        skip_blocks(source, size)?;
    }
    Ok(found)
}

/// A tar header's name, joined with its `ustar` prefix when the header has one.
fn tar_name(header: &[u8]) -> Vec<u8> {
    let base = terminated(&header[0..100]);
    // POSIX writes `ustar\0` and GNU writes `ustar ` here; the five letters are what both agree on.
    if &header[257..262] != b"ustar" {
        return base.to_vec();
    }
    let prefix = terminated(&header[345..500]);
    if prefix.is_empty() {
        return base.to_vec();
    }
    let mut name = prefix.to_vec();
    name.push(b'/');
    name.extend_from_slice(base);
    name
}

/// A header field up to its first NUL.
fn terminated(bytes: &[u8]) -> &[u8] {
    let end = bytes
        .iter()
        .position(|byte| *byte == 0)
        .unwrap_or(bytes.len());
    &bytes[..end]
}

/// Skips a member's data and the padding that rounds it up to a 512-byte block.
fn skip_blocks(source: &mut Counted<'_>, size: u64) -> Result<()> {
    source.skip(size)?;
    source.skip((512 - size % 512) % 512)
}

/// The decoders a package payload can be framed with.
#[derive(Clone, Copy)]
enum Codec {
    Store,
    Gzip,
    Bzip2,
    Xz,
    Zstd,
}

impl Codec {
    /// The framing a member's own name announces.
    fn of_name(name: &str) -> Codec {
        let name = name.to_ascii_lowercase();
        if name.ends_with(".gz") {
            Codec::Gzip
        } else if name.ends_with(".bz2") {
            Codec::Bzip2
        } else if name.ends_with(".xz") {
            Codec::Xz
        } else if name.ends_with(".zst") {
            Codec::Zstd
        } else {
            Codec::Store
        }
    }

    /// The framing the first bytes of a payload announce.
    fn of_signature(head: &[u8]) -> Codec {
        match head {
            [0x1F, 0x8B, ..] => Codec::Gzip,
            [b'B', b'Z', b'h', ..] => Codec::Bzip2,
            [0xFD, b'7', b'z', b'X', b'Z', 0x00, ..] => Codec::Xz,
            [0x28, 0xB5, 0x2F, 0xFD, ..] => Codec::Zstd,
            _ => Codec::Store,
        }
    }

    fn of_compressor(name: &str) -> Option<Codec> {
        Some(match name.to_ascii_lowercase().as_str() {
            "gzip" | "gz" => Codec::Gzip,
            "bzip2" | "bz2" => Codec::Bzip2,
            "xz" | "lzma" => Codec::Xz,
            "zstd" | "zst" => Codec::Zstd,
            "none" | "" => Codec::Store,
            _ => return None,
        })
    }

    fn reader(self, input: Reader) -> Result<Reader> {
        match self {
            Codec::Store => Ok(input),
            Codec::Gzip => Ok(Box::new(flate2::read::MultiGzDecoder::new(input))),
            Codec::Bzip2 => codec::bzip2::decoder(input, None),
            Codec::Xz => codec::xz::decoder(input, None),
            Codec::Zstd => codec::zstd::decoder(input, None),
        }
    }

    fn suffix(self) -> &'static str {
        match self {
            Codec::Store => "",
            Codec::Gzip => ".gz",
            Codec::Bzip2 => ".bz2",
            Codec::Xz => ".xz",
            Codec::Zstd => ".zst",
        }
    }
}

/// Picks the framing an `rpm` names in its header, falling back to the payload's own signature.
fn codec_of(compressor: Option<&str>, head: &[u8]) -> Codec {
    compressor
        .and_then(Codec::of_compressor)
        .unwrap_or_else(|| Codec::of_signature(head))
}

/// Reads `bytes.len()` bytes at `offset`, calling a file that ends early damaged.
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

fn read_vec(file: &mut File, offset: u64, length: u64) -> Result<Vec<u8>> {
    let mut bytes = vec![0u8; length as usize];
    read_at(file, offset, &mut bytes)?;
    Ok(bytes)
}

/// Steps a decoder past `bytes` bytes, which is the only way into a stream that cannot seek.
fn step(reader: &mut dyn Read, bytes: u64) -> Result<()> {
    let copied = std::io::copy(&mut reader.take(bytes), &mut std::io::sink())?;
    if copied != bytes {
        return Err(truncated());
    }
    Ok(())
}

/// Reads until `bytes` is full; `false` means the input ended first.
fn fill(reader: &mut dyn Read, bytes: &mut [u8]) -> Result<bool> {
    let mut at = 0;
    while at < bytes.len() {
        match reader.read(&mut bytes[at..]) {
            Ok(0) => break,
            Ok(read) => at += read,
            Err(error) if error.kind() == std::io::ErrorKind::Interrupted => {}
            Err(error) => return Err(Error::Io(error)),
        }
    }
    Ok(at == bytes.len())
}

fn be32(bytes: &[u8]) -> u32 {
    u32::from_be_bytes([bytes[0], bytes[1], bytes[2], bytes[3]])
}

fn align8(value: u64) -> u64 {
    (value + 7) & !7
}

/// A 16-byte ar field, which is padded with spaces and may be ended with a NUL.
fn trim(bytes: &[u8]) -> &[u8] {
    let end = bytes
        .iter()
        .position(|byte| *byte == 0)
        .unwrap_or(bytes.len());
    bytes[..end].trim_ascii_end()
}

/// A NUL-terminated name field, as the text a member is called.
fn cstr(bytes: &[u8]) -> String {
    String::from_utf8_lossy(trim(bytes)).trim_end().to_string()
}

/// An octal field, which the tar headers pad with spaces or a NUL and sometimes with both.
fn octal(bytes: &[u8]) -> u64 {
    let text: String = bytes
        .iter()
        .filter(|byte| **byte != 0 && **byte != b' ')
        .map(|byte| char::from(*byte))
        .collect();
    u64::from_str_radix(text.trim(), 8).unwrap_or(0)
}

fn decimal(bytes: &[u8]) -> Option<i64> {
    let text = std::str::from_utf8(trim(bytes)).ok()?;
    text.trim().parse().ok()
}

fn truncated() -> Error {
    Error::Damaged("the archive ends before the data it describes".to_string())
}
