//! Rockstar IMG archives: GTA III/Vice City v1, San Andreas v2 and GTA IV v3.
//!
//! All three versions are flat, stored archives built from 2 048-byte sectors, so a member is just
//! an offset and a length into the image file and a range read is a seek.
//!
//! * **v1** is a pair: the `.dir` file is a raw array of 32-byte entries (sector offset, sector
//!   count and a 24-byte NUL-padded name) and the `.img` file holds their sectors.
//! * **v2** puts the directory at the front of the single `.img`: the 8-byte `VER2` header (magic
//!   and entry count), then the same 32-byte entries, with the fourth and fifth bytes holding the
//!   streaming sector count and the last two the fallback size. Data offsets count from the start
//!   of the file, so the first data sector sits after the table.
//! * **v3** (GTA IV) has a 20-byte header (`0xA94E2A52`, version 3, entry count, table byte size,
//!   16-byte entry size and an unused halfword), then 16-byte entries and a NUL-separated name
//!   table of `table size - entries * 16` bytes. Normal entries store a real byte size; RAGE
//!   resource entries (top two bits of the first word set) derive their byte size from the used
//!   sector count minus the low 11 bits of the flags word. Resource bytes are returned raw, as
//!   the container stores them.
//!   Encrypted GTA IV headers are not decrypted: without the key there is no reliable magic to
//!   detect them from, so a file that reaches [`open`] as an `.img` with no v1 `.dir` or known
//!   magic gets a clear [`Error::Unsupported`] instead of a guess. The key-bearing encrypted
//!   header is refused rather than handed back as bytes that are not what they claim to be.
//!
//! v1 and v2 members expose the full sector-aligned byte length (sector count times 2 048, padding
//! included), since the format itself stores only the sector count. A v3 normal entry stores its
//! exact byte length; a v3 resource entry exposes its raw stored length including the resource
//! header, without decoding the resource.
//!
//! The sector counts are converted to 64-bit byte offsets with checked arithmetic, and every
//! entry range is checked against the file length before the archive is returned. Names are plain
//! bytes in the archive (ASCII in practice); valid UTF-8 is kept, otherwise Windows-1252 is used,
//! backslashes become forward slashes and a leading slash is dropped so the names are archive
//! paths.

use std::fs::{self, File};
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};

use encoding_rs::{Encoding, WINDOWS_1252};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const SECTOR: u64 = 2048;
const V1_ENTRY: u64 = 32;
const V2_HEADER: u64 = 8;
const V2_ENTRY: u64 = 32;
const V3_HEADER: u64 = 20;
const V3_ENTRY: u64 = 16;
const V3_MAGIC: [u8; 4] = [0x52, 0x2A, 0x4E, 0xA9]; // 0xA94E2A52, little endian
const VER2: &[u8; 4] = b"VER2";
/// A sanity bound so a crafted count cannot ask for an enormous index before the file length is
/// even considered; real archives list tens of thousands of members.
const MAX_ENTRIES: u64 = 1_000_000;
/// How many leading entries the signature check reads from a `.dir` file.
const SIGNATURE_SAMPLE: usize = 64;
/// Names in a v3 table are read whole, so the table is bounded too.
const NAME_TABLE_LIMIT: u64 = 64 << 20;

/// The Rockstar IMG format this path and head name, if any.
pub fn signature(path: &Path, head: &[u8]) -> Option<Format> {
    if head.starts_with(VER2) || head.starts_with(&V3_MAGIC) {
        return Some(Format::RockstarImg);
    }
    if !is_img(path) {
        return None;
    }
    let dir = sibling_dir(path)?;
    plausible_dir(&dir).then_some(Format::RockstarImg)
}

pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();

    let mut head = [0u8; V3_HEADER as usize];
    let read = read_prefix(&mut file, &mut head)?;
    let head = &head[..read];

    if head.starts_with(VER2) {
        return Ok(Box::new(read_v2(file, length, &options)?));
    }
    if head.starts_with(&V3_MAGIC) {
        return Ok(Box::new(read_v3(file, length, &options)?));
    }
    if let Some(dir) = sibling_dir(path) {
        return Ok(Box::new(read_v1(file, &dir, length, &options)?));
    }
    if is_img(path) {
        if head.len() >= 4 && head.starts_with(b"VERF") {
            return Err(Error::Unsupported("fastman92 IMG format".to_string()));
        }
        if head.len() >= V3_HEADER as usize {
            return Err(Error::Unsupported(
                "encrypted GTA IV IMG header".to_string(),
            ));
        }
        return Err(Error::Damaged(
            "the IMG is too short to hold a format header".to_string(),
        ));
    }
    Err(Error::Damaged(
        "the file is not a Rockstar IMG archive".to_string(),
    ))
}

/// One member's stored bytes: where they start in the image and how many bytes they occupy.
#[derive(Clone, Copy)]
struct Extent {
    offset: u64,
    size: u64,
}

/// The opened archive: the index plus the file the extents point into.
struct Image {
    file: File,
    entries: Vec<Entry>,
    extents: Vec<Extent>,
}

impl Archive for Image {
    fn format(&self) -> Format {
        Format::RockstarImg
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
        let remaining = extent.size - offset;
        let want = (len as u64).min(remaining) as usize;
        if want == 0 {
            return Ok(());
        }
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

/// Reads the v1 directory and pairs each entry with a slice of the image file.
fn read_v1(
    file: File,
    dir_path: &Path,
    image_len: u64,
    options: &OpenOptions,
) -> Result<Image> {
    let metadata = fs::metadata(dir_path)?;
    let dir_len = metadata.len();
    if dir_len % V1_ENTRY != 0 {
        return Err(Error::Damaged(format!(
            "the .dir file is not a whole number of {V1_ENTRY}-byte entries"
        )));
    }
    let count = dir_len / V1_ENTRY;
    if count > MAX_ENTRIES {
        return Err(Error::Damaged(
            "the .dir file lists too many entries".to_string(),
        ));
    }
    let count = count as usize;

    let mut dir = File::open(dir_path)?;
    let (mut entries, mut extents) = index_capacity(count);
    let mut raw = [0u8; V1_ENTRY as usize];
    for index in 0..count {
        read_exact(
            &mut dir,
            &mut raw,
            "the .dir file ends before the entries it declares",
        )?;

        let sector = u32::from_le_bytes(raw[0..4].try_into().expect("four bytes")) as u64;
        let sectors = u32::from_le_bytes(raw[4..8].try_into().expect("four bytes")) as u64;
        let offset = sector.checked_mul(SECTOR).ok_or_else(overflow)?;
        let size = sectors.checked_mul(SECTOR).ok_or_else(overflow)?;
        let end = offset.checked_add(size).ok_or_else(overflow)?;
        if end > image_len {
            return Err(Error::Damaged(format!(
                "member {index} extends past the end of the .img file"
            )));
        }
        let name = decode_name(&raw[8..32], options.codepage);
        if name.is_empty() {
            return Err(Error::Damaged(format!("member {index} has no name")));
        }
        push_file(&mut entries, &mut extents, name, offset, size);
    }

    Ok(Image {
        file,
        entries,
        extents,
    })
}

/// Reads the v2 header and directory from the front of a single `.img` file.
fn read_v2(mut file: File, image_len: u64, options: &OpenOptions) -> Result<Image> {
    if image_len < V2_HEADER {
        return Err(Error::Damaged(
            "the IMG is shorter than its v2 header".to_string(),
        ));
    }
    let mut header = [0u8; V2_HEADER as usize];
    file.seek(SeekFrom::Start(0))?;
    read_exact(&mut file, &mut header, "the IMG v2 header is truncated")?;
    if &header[0..4] != VER2 {
        return Err(Error::Damaged(
            "the IMG does not start with VER2".to_string(),
        ));
    }

    let count = u32::from_le_bytes(header[4..8].try_into().expect("four bytes")) as u64;
    if count > MAX_ENTRIES {
        return Err(Error::Damaged(
            "the IMG lists too many entries".to_string(),
        ));
    }
    let table_len = count.checked_mul(V2_ENTRY).ok_or_else(overflow)?;
    let table_end = V2_HEADER.checked_add(table_len).ok_or_else(overflow)?;
    if table_end > image_len {
        return Err(Error::Damaged(
            "the IMG v2 directory is truncated".to_string(),
        ));
    }
    let count = count as usize;

    let (mut entries, mut extents) = index_capacity(count);
    let mut raw = [0u8; V2_ENTRY as usize];
    for index in 0..count {
        read_exact(&mut file, &mut raw, "the IMG v2 directory is truncated")?;

        let sector = u32::from_le_bytes(raw[0..4].try_into().expect("four bytes")) as u64;
        let streaming = u16::from_le_bytes(raw[4..6].try_into().expect("two bytes")) as u64;
        let in_archive = u16::from_le_bytes(raw[6..8].try_into().expect("two bytes")) as u64;
        // Stock SA archives fill streaming size and leave the second word zero; accepting the
        // second word as a fallback also reads archives that store the size there instead.
        let sectors = if streaming != 0 { streaming } else { in_archive };

        let offset = sector.checked_mul(SECTOR).ok_or_else(overflow)?;
        let size = sectors.checked_mul(SECTOR).ok_or_else(overflow)?;
        let end = offset.checked_add(size).ok_or_else(overflow)?;
        if size > 0 && offset < table_end {
            return Err(Error::Damaged(format!(
                "member {index} overlaps the IMG v2 directory"
            )));
        }
        if end > image_len {
            return Err(Error::Damaged(format!(
                "member {index} extends past the end of the IMG file"
            )));
        }
        let name = decode_name(&raw[8..32], options.codepage);
        if name.is_empty() {
            return Err(Error::Damaged(format!("member {index} has no name")));
        }
        push_file(&mut entries, &mut extents, name, offset, size);
    }

    Ok(Image {
        file,
        entries,
        extents,
    })
}

/// Reads the unencrypted v3 header, its 16-byte entries and the names that follow them.
fn read_v3(mut file: File, image_len: u64, options: &OpenOptions) -> Result<Image> {
    if image_len < V3_HEADER {
        return Err(Error::Damaged(
            "the IMG is shorter than its v3 header".to_string(),
        ));
    }
    let mut header = [0u8; V3_HEADER as usize];
    file.seek(SeekFrom::Start(0))?;
    read_exact(&mut file, &mut header, "the IMG v3 header is truncated")?;
    if header[0..4] != V3_MAGIC {
        return Err(Error::Damaged(
            "the IMG does not start with the v3 identifier".to_string(),
        ));
    }

    let version = u32::from_le_bytes(header[4..8].try_into().expect("four bytes"));
    if version != 3 {
        return Err(Error::Unsupported(format!(
            "rockstar img version {version} is not supported"
        )));
    }
    let count = u32::from_le_bytes(header[8..12].try_into().expect("four bytes")) as u64;
    if count > MAX_ENTRIES {
        return Err(Error::Damaged(
            "the IMG lists too many entries".to_string(),
        ));
    }
    let table_size = u32::from_le_bytes(header[12..16].try_into().expect("four bytes")) as u64;
    let entry_size = u16::from_le_bytes(header[16..18].try_into().expect("two bytes"));
    if u64::from(entry_size) != V3_ENTRY {
        return Err(Error::Damaged(format!(
            "the IMG v3 table has {entry_size}-byte entries instead of {V3_ENTRY}"
        )));
    }
    let count = count as usize;

    let entries_len = (count as u64).checked_mul(V3_ENTRY).ok_or_else(overflow)?;
    let names_len = table_size.checked_sub(entries_len).ok_or_else(|| {
        Error::Damaged("the IMG v3 table is smaller than its entries".to_string())
    })?;
    if names_len > NAME_TABLE_LIMIT {
        return Err(Error::Damaged(
            "the IMG v3 name table is implausibly large".to_string(),
        ));
    }
    let table_end = V3_HEADER.checked_add(table_size).ok_or_else(overflow)?;
    if table_end > image_len {
        return Err(Error::Damaged(
            "the IMG v3 table is truncated".to_string(),
        ));
    }

    // Read the entries first; the names sit immediately after them in the same table.
    let mut spans = Vec::with_capacity(count.min(4096));
    let mut raw = [0u8; V3_ENTRY as usize];
    for index in 0..count {
        read_exact(&mut file, &mut raw, "the IMG v3 table is truncated")?;

        let first = u32::from_le_bytes(raw[0..4].try_into().expect("four bytes"));
        let sector = u32::from_le_bytes(raw[8..12].try_into().expect("four bytes")) as u64;
        let used_blocks = u16::from_le_bytes(raw[12..14].try_into().expect("two bytes")) as u64;
        let flags = u16::from_le_bytes(raw[14..16].try_into().expect("two bytes"));

        let offset = sector.checked_mul(SECTOR).ok_or_else(overflow)?;
        let size = if first & 0xC000_0000 != 0 {
            // A RAGE resource entry carries flags in the first word; its stored size is the
            // sector span minus the padding recorded in the low 11 bits of the flags word.
            let stored = used_blocks.checked_mul(SECTOR).ok_or_else(overflow)?;
            let padding = u64::from(flags & 0x07FF);
            stored.checked_sub(padding).ok_or_else(|| {
                Error::Damaged(format!("member {index} has more padding than blocks"))
            })?
        } else {
            u64::from(first)
        };
        let end = offset.checked_add(size).ok_or_else(overflow)?;
        if size > 0 && offset < table_end {
            return Err(Error::Damaged(format!(
                "member {index} overlaps the IMG v3 table"
            )));
        }
        if end > image_len {
            return Err(Error::Damaged(format!(
                "member {index} extends past the end of the IMG file"
            )));
        }
        spans.push((offset, size));
    }

    let mut names = vec![0u8; names_len as usize];
    read_exact(&mut file, &mut names, "the IMG v3 name table is truncated")?;

    let (mut entries, mut extents) = index_capacity(count);
    let mut names_at = 0usize;
    for (index, &(offset, size)) in spans.iter().enumerate() {
        if names_at >= names.len() {
            return Err(Error::Damaged(
                "the IMG v3 name table ends before its entries".to_string(),
            ));
        }
        let rest = &names[names_at..];
        let end = rest.iter().position(|&byte| byte == 0).unwrap_or(rest.len());
        let name = decode_name(&rest[..end], options.codepage);
        if name.is_empty() {
            return Err(Error::Damaged(format!("member {index} has no name")));
        }
        names_at += end + usize::from(end < rest.len());
        push_file(&mut entries, &mut extents, name, offset, size);
    }

    Ok(Image {
        file,
        entries,
        extents,
    })
}

/// Whether a path has the `.img` extension, in either case.
fn is_img(path: &Path) -> bool {
    path.extension()
        .and_then(|extension| extension.to_str())
        .is_some_and(|extension| extension.eq_ignore_ascii_case("img"))
}

/// The `.dir` beside an `.img`, matching the exact stem and the extension case-insensitively.
fn sibling_dir(path: &Path) -> Option<PathBuf> {
    let direct = path.with_extension("dir");
    if direct.is_file() {
        return Some(direct);
    }
    let stem = path.file_stem()?.to_str()?;
    let parent = path
        .parent()
        .filter(|parent| !parent.as_os_str().is_empty())
        .unwrap_or_else(|| Path::new("."));
    for entry in fs::read_dir(parent).ok()?.flatten() {
        let candidate = entry.path();
        if !candidate.is_file() {
            continue;
        }
        let candidate_stem = candidate.file_stem().and_then(|stem| stem.to_str());
        let extension = candidate.extension().and_then(|extension| extension.to_str());
        if candidate_stem.is_some_and(|candidate| candidate.eq_ignore_ascii_case(stem))
            && extension.is_some_and(|extension| extension.eq_ignore_ascii_case("dir"))
        {
            return Some(candidate);
        }
    }
    None
}

/// Conservatively decides whether a file beside an `.img` looks like a v1 `.dir` table.
fn plausible_dir(dir: &Path) -> bool {
    let Ok(metadata) = fs::metadata(dir) else {
        return false;
    };
    let length = metadata.len();
    if !metadata.is_file() || length == 0 || length % V1_ENTRY != 0 {
        return false;
    }
    let count = length / V1_ENTRY;
    if count > MAX_ENTRIES {
        return false;
    }
    let Ok(mut file) = File::open(dir) else {
        return false;
    };
    let sample = count.min(SIGNATURE_SAMPLE as u64) as usize;
    let mut raw = [0u8; V1_ENTRY as usize];
    for _ in 0..sample {
        if file.read_exact(&mut raw).is_err() {
            return false;
        }
        let sector = u32::from_le_bytes(raw[0..4].try_into().expect("four bytes")) as u64;
        let sectors = u32::from_le_bytes(raw[4..8].try_into().expect("four bytes")) as u64;
        // Real archives stay far below this; it keeps random 32-byte records from passing.
        if sector > 1 << 28 || sectors > 1 << 28 {
            return false;
        }
        let name_bytes = &raw[8..32];
        let end = name_bytes
            .iter()
            .position(|&byte| byte == 0)
            .unwrap_or(name_bytes.len());
        if end == 0 || !name_bytes[..end]
            .iter()
            .all(|&byte| byte >= 0x20 && byte != 0x7F)
        {
            return false;
        }
    }
    true
}

fn index_capacity(count: usize) -> (Vec<Entry>, Vec<Extent>) {
    let capacity = count.min(4096);
    (
        Vec::with_capacity(capacity),
        Vec::with_capacity(capacity),
    )
}

fn push_file(entries: &mut Vec<Entry>, extents: &mut Vec<Extent>, name: String, offset: u64, size: u64) {
    entries.push(Entry {
        index: entries.len(),
        name,
        is_directory: false,
        size,
        compressed: size,
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: None,
        attributes: 0,
    });
    extents.push(Extent { offset, size });
}

/// Decodes a fixed or NUL-terminated name, normalising it into an archive path.
fn decode_name(bytes: &[u8], codepage: Option<&'static Encoding>) -> String {
    let end = bytes
        .iter()
        .position(|&byte| byte == 0)
        .unwrap_or(bytes.len());
    let raw = &bytes[..end];
    let decoded = match codepage {
        Some(codepage) => codepage.decode(raw).0.into_owned(),
        None => match std::str::from_utf8(raw) {
            Ok(text) => text.to_string(),
            Err(_) => WINDOWS_1252.decode(raw).0.into_owned(),
        },
    };
    decoded
        .replace('\\', "/")
        .trim_start_matches('/')
        .to_string()
}

/// Reads the first bytes of a file, tolerating a short file.
fn read_prefix(file: &mut File, buffer: &mut [u8]) -> Result<usize> {
    let mut read = 0usize;
    while read < buffer.len() {
        match file.read(&mut buffer[read..])? {
            0 => break,
            count => read += count,
        }
    }
    Ok(read)
}

/// `read_exact`, calling a short file damaged rather than an I/O fault.
fn read_exact(file: &mut File, buffer: &mut [u8], message: &str) -> Result<()> {
    match file.read_exact(buffer) {
        Ok(()) => Ok(()),
        Err(error) if error.kind() == std::io::ErrorKind::UnexpectedEof => {
            Err(Error::Damaged(message.to_string()))
        }
        Err(error) => Err(Error::Io(error)),
    }
}

fn overflow() -> Error {
    Error::Damaged("the archive's offset arithmetic overflowed".to_string())
}

fn truncated() -> Error {
    Error::Damaged("the archive ends before the data it describes".to_string())
}
