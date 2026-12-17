//! GameMaker compiled game data (`data.win`, IFF `FORM` with `GEN8`/`GEN9` chunks).
//!
//! A GameMaker data file is a little-endian variant of an IFF `FORM` container. The first eight
//! bytes are `FORM` followed by a little-endian 32-bit payload length (the file length minus
//! eight); the payload is a sequence of chunks starting at offset eight. Each chunk has a
//! four-character ASCII name and a little-endian 32-bit payload length, with no separate header
//! padding between chunks. Newer GameMaker runtimes align chunks to 16-byte boundaries by adding
//! zero bytes *inside* the previous chunk's declared payload length, so a chunk's payload is
//! exposed verbatim with that padding included. The first chunk is `GEN8` (GMS1 and most GMS2
//! files) or `GEN9`; known following chunks include `OPTN`, `STRG`, `TXTR`, `AUDO`, `SOND`,
//! `CODE`, `VARI`, `FUNC`, `SPRT`, `BGND`, `OBJT` and `ROOM`.
//!
//! Every top-level chunk is exposed raw as `chunks/<NAME>.bin` (a repeated chunk gets
//! `chunks/<NAME>.<n>.bin`). On top of that, a few resource tables that can be decoded safely are
//! exposed as extra read-only members; the raw chunks always stay available when a table uses an
//! encoding this reader does not decode:
//!
//! * `STRG` pointer list -> `strings.txt`: one UTF-8 string per line (raw string bytes followed
//!   by `\n`; line breaks and other control characters inside a string are kept verbatim).
//! * `TXTR` pointer list -> `TXTR/0000.png` (and so on) for texture pages whose embedded image is
//!   a complete PNG stream. Other texture encodings (`QOI`, `BZ2+QOI`, `DDS`, external pages) are
//!   left in `chunks/TXTR.bin`.
//! * `AUDO` pointer list -> `AUDO/0000.wav`, `.ogg`, `.mp3` or `.bin` for each embedded audio
//!   blob, named from its magic bytes.
//!
//! GML bytecode in `CODE` and the pointer-heavy gameplay tables are not decoded or decompiled;
//! they remain available as raw chunks. Resource decoding is conservative: a malformed table is
//! skipped rather than guessed at, while a malformed `FORM` header, chunk header or chunk extent
//! is reported as [`Error::Damaged`].

use std::collections::HashMap;
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const FORM: &[u8; 4] = b"FORM";
const HEADER_LEN: u64 = 8;
const CHUNK_HEADER_LEN: u64 = 8;
const MAX_CHUNKS: usize = 100_000;
const MAX_TABLE_ENTRIES: u64 = 4_000_000;
const MAX_STRG_BYTES: u64 = 64 << 20;
const COPY_BUFFER: usize = 64 * 1024;
const PNG_MAGIC: &[u8; 8] = b"\x89PNG\r\n\x1a\n";

/// The format whose signature sits at the start of `head`, if any.
///
/// Detection is deliberately narrow: only `FORM`, a little-endian length that can contain the
/// first chunk, and a first chunk named `GEN8` or `GEN9`. Other IFF forms such as `AIFF` or
/// `ILBM` do not match.
pub fn signature(head: &[u8]) -> Option<Format> {
    if head.len() < 16 || &head[..4] != FORM {
        return None;
    }
    let head_name = &head[8..12];
    if head_name != b"GEN8" && head_name != b"GEN9" {
        return None;
    }
    let form_size = u64::from(u32::from_le_bytes(head[4..8].try_into().ok()?));
    let first_len = u64::from(u32::from_le_bytes(head[12..16].try_into().ok()?));
    let form_end = HEADER_LEN.checked_add(form_size)?;
    let first_end = 16u64.checked_add(first_len)?;
    (first_end <= form_end).then_some(Format::GameMaker)
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    if file_len < 16 {
        return Err(Error::Damaged(format!(
            "the file is {file_len} bytes, too short for a GameMaker data.win header"
        )));
    }

    let mut head = [0u8; 16];
    read_at(&mut file, 0, &mut head, "the GameMaker header")?;
    if &head[..4] != FORM {
        return Err(Error::Damaged(
            "the file does not start with a FORM signature".to_string(),
        ));
    }
    let form_size = u64::from(u32::from_le_bytes(
        head[4..8].try_into().expect("four bytes"),
    ));
    let declared_end = HEADER_LEN
        .checked_add(form_size)
        .ok_or_else(|| Error::Damaged("the FORM length overflows".to_string()))?;
    if declared_end > file_len {
        return Err(Error::Damaged(format!(
            "the FORM header declares {form_size} payload bytes, past the end of the {file_len}-byte file"
        )));
    }
    if declared_end < file_len {
        return Err(Error::Damaged(format!(
            "the FORM header declares {form_size} payload bytes but the file has {} extra trailing bytes",
            file_len - declared_end
        )));
    }

    let mut chunks = Vec::new();
    let mut at = HEADER_LEN;
    while at < declared_end {
        if declared_end - at < CHUNK_HEADER_LEN {
            return Err(Error::Damaged(format!(
                "the chunk header at {at} is cut short by the end of the FORM payload"
            )));
        }
        let mut header = [0u8; 8];
        read_at(&mut file, at, &mut header, "a GameMaker chunk header")?;
        if !header[..4].iter().all(u8::is_ascii_alphanumeric) {
            return Err(Error::Damaged(format!(
                "the chunk at {at} has the invalid name {:?}",
                String::from_utf8_lossy(&header[..4])
            )));
        }
        let name = String::from_utf8_lossy(&header[..4]).into_owned();
        let len = u64::from(u32::from_le_bytes(
            header[4..8].try_into().expect("four bytes"),
        ));
        let data_offset = at
            .checked_add(CHUNK_HEADER_LEN)
            .ok_or_else(|| Error::Damaged(format!("the chunk at {at} overflows")))?;
        let data_end = data_offset.checked_add(len).ok_or_else(|| {
            Error::Damaged(format!(
                "the chunk {name} at {at} overflows the address space"
            ))
        })?;
        if data_end > declared_end {
            return Err(Error::Damaged(format!(
                "the chunk {name} at {at} declares {len} bytes, past the end of the {form_size}-byte FORM payload"
            )));
        }
        if chunks.len() >= MAX_CHUNKS {
            return Err(Error::Damaged(
                "the file has more chunks than this reader will index".to_string(),
            ));
        }
        chunks.push(Chunk {
            name,
            offset: data_offset,
            len,
        });
        at = data_end;
    }
    if at != declared_end {
        return Err(Error::Damaged(
            "the chunk layout does not end at the declared FORM boundary".to_string(),
        ));
    }
    if !matches!(
        chunks.first().map(|chunk| chunk.name.as_str()),
        Some("GEN8" | "GEN9")
    ) {
        return Err(Error::Damaged(
            "the first chunk is not GEN8 or GEN9".to_string(),
        ));
    }

    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut seen: HashMap<String, usize> = HashMap::new();
    for chunk in &chunks {
        let count = seen.entry(chunk.name.clone()).or_insert(0);
        let member_name = if *count == 0 {
            format!("chunks/{}.bin", chunk.name)
        } else {
            format!("chunks/{}.{}.bin", chunk.name, count)
        };
        *count += 1;
        push_entry(
            &mut entries,
            &mut members,
            member_name,
            Source::File(chunk.offset),
            chunk.len,
        );
    }

    if let Some(chunk) = chunks.iter().find(|chunk| chunk.name == "STRG") {
        if let Some(text) = decode_strings(&mut file, chunk) {
            let size = text.len() as u64;
            push_entry(
                &mut entries,
                &mut members,
                "strings.txt".to_string(),
                Source::Bytes(text),
                size,
            );
        }
    }
    if let Some(chunk) = chunks.iter().find(|chunk| chunk.name == "TXTR") {
        decode_textures(&mut file, chunk, &mut entries, &mut members);
    }
    if let Some(chunk) = chunks.iter().find(|chunk| chunk.name == "AUDO") {
        decode_audio(&mut file, chunk, &mut entries, &mut members);
    }

    Ok(Box::new(GameMakerArchive {
        file,
        entries,
        members,
    }))
}

struct Chunk {
    name: String,
    /// Absolute file offset of the chunk payload.
    offset: u64,
    len: u64,
}

impl Chunk {
    fn end(&self) -> u64 {
        self.offset + self.len
    }
}

enum Source {
    File(u64),
    Bytes(Vec<u8>),
}

struct Member {
    source: Source,
    size: u64,
}

/// Adds one file-backed member; `size` is the member's byte length.
fn push_entry(
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
    name: String,
    source: Source,
    size: u64,
) {
    let index = entries.len();
    entries.push(Entry {
        index,
        name,
        is_directory: false,
        size,
        compressed: size,
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: None,
        attributes: 0o100644,
    });
    members.push(Member { source, size });
}

struct GameMakerArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for GameMakerArchive {
    fn format(&self) -> Format {
        Format::GameMaker
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let size = self
            .members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this data file")))?
            .size;
        self.copy(index, 0, size, out)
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

impl GameMakerArchive {
    fn copy(&mut self, index: usize, offset: u64, len: u64, out: &mut dyn Write) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this data file")))?;
        if offset >= member.size || len == 0 {
            return Ok(());
        }
        let want = len.min(member.size - offset);
        match &member.source {
            Source::Bytes(bytes) => {
                let start = usize::try_from(offset).expect("bounded by member size");
                let end = start + usize::try_from(want).expect("bounded by member size");
                out.write_all(&bytes[start..end])?;
            }
            Source::File(base) => {
                let from = base
                    .checked_add(offset)
                    .ok_or_else(|| Error::Damaged("a member offset overflows".to_string()))?;
                copy_file(&mut self.file, from, want, out)?;
            }
        }
        Ok(())
    }
}

fn copy_file(file: &mut File, offset: u64, len: u64, out: &mut dyn Write) -> Result<()> {
    file.seek(SeekFrom::Start(offset))?;
    let mut remaining = len;
    let mut buffer = vec![0u8; COPY_BUFFER];
    let mut at = offset;
    while remaining > 0 {
        let want = usize::try_from(remaining.min(COPY_BUFFER as u64)).expect("bounded");
        let read = file.read(&mut buffer[..want])?;
        if read == 0 {
            return Err(Error::Damaged(format!(
                "the file ends inside data at offset {at}"
            )));
        }
        out.write_all(&buffer[..read])?;
        remaining -= read as u64;
        at += read as u64;
    }
    Ok(())
}

fn read_at(file: &mut File, offset: u64, buffer: &mut [u8], what: &str) -> Result<()> {
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(buffer).map_err(|error| {
        if error.kind() == std::io::ErrorKind::UnexpectedEof {
            Error::Damaged(format!("{what} is truncated"))
        } else {
            Error::Io(error)
        }
    })
}

fn le_u32(bytes: &[u8], at: usize) -> Option<u32> {
    Some(u32::from_le_bytes(bytes.get(at..at + 4)?.try_into().ok()?))
}

fn read_pointer_table(file: &mut File, chunk: &Chunk) -> Option<(u32, Vec<u32>)> {
    if chunk.len < 4 {
        return None;
    }
    let mut head = [0u8; 4];
    read_at(file, chunk.offset, &mut head, "a resource table").ok()?;
    let count = u32::from_le_bytes(head);
    let table_len = u64::from(count).checked_mul(4)?;
    if u64::from(count) > MAX_TABLE_ENTRIES || 4u64.checked_add(table_len)? > chunk.len {
        return None;
    }
    let table_len = usize::try_from(table_len).ok()?;
    let mut raw = vec![0u8; table_len];
    read_at(file, chunk.offset + 4, &mut raw, "a resource pointer table").ok()?;
    let pointers = raw
        .as_chunks::<4>()
        .0
        .iter()
        .map(|bytes| u32::from_le_bytes(*bytes))
        .collect();
    Some((count, pointers))
}

/// Decodes a `STRG` pointer list into newline-separated string bytes. Returns `None` if the
/// table is malformed or unusually large, leaving only the raw `STRG` chunk visible.
fn decode_strings(file: &mut File, chunk: &Chunk) -> Option<Vec<u8>> {
    if chunk.len > MAX_STRG_BYTES {
        return None;
    }
    let len = usize::try_from(chunk.len).ok()?;
    let mut data = vec![0u8; len];
    read_at(file, chunk.offset, &mut data, "the STRG chunk").ok()?;
    let (_, pointers) = read_pointer_table_from_slice(&data)?;
    let mut text = Vec::new();
    for pointer in pointers {
        if pointer == 0 {
            continue;
        }
        let pointer = u64::from(pointer);
        let rel = usize::try_from(pointer.checked_sub(chunk.offset)?).ok()?;
        let n = le_u32(&data, rel)? as usize;
        let start = rel.checked_add(4)?;
        let end = start.checked_add(n)?;
        if data.get(end)? != &0 {
            return None;
        }
        text.extend_from_slice(&data[start..end]);
        text.push(b'\n');
    }
    Some(text)
}

fn read_pointer_table_from_slice(data: &[u8]) -> Option<(u32, Vec<u32>)> {
    let count = le_u32(data, 0)?;
    let bytes = u64::from(count).checked_mul(4)?;
    if u64::from(count) > MAX_TABLE_ENTRIES || 4u64.checked_add(bytes)? > data.len() as u64 {
        return None;
    }
    let table = data.get(4..4 + usize::try_from(bytes).ok()?)?;
    let pointers = table
        .as_chunks::<4>()
        .0
        .iter()
        .map(|chunk| u32::from_le_bytes(*chunk))
        .collect();
    Some((count, pointers))
}

/// Decodes embedded PNG texture pages from a `TXTR` pointer list. Other image encodings are
/// left untouched in the raw chunk.
fn decode_textures(
    file: &mut File,
    chunk: &Chunk,
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
) {
    let Some((_, pointers)) = read_pointer_table(file, chunk) else {
        return;
    };
    for (index, pointer) in pointers.into_iter().enumerate() {
        if pointer == 0 {
            continue;
        }
        let pointer = u64::from(pointer);
        if pointer < chunk.offset || pointer >= chunk.end() {
            continue;
        }
        // EmbeddedTexture records have one of four layouts: the texture data pointer is the
        // last field, at offset 4 (pre-2.0.6), 8, 12 or 24 (2022.9+ added width/height/index).
        // Validate the pointer against the chunk and the image magic rather than guessing the
        // runtime version from GEN8 alone.
        let record_len = usize::try_from((chunk.end() - pointer).min(28)).unwrap_or(0);
        let mut record = vec![0u8; record_len];
        if read_at(file, pointer, &mut record, "a TXTR record").is_err() {
            continue;
        }
        let mut png_offset = None;
        for field in [24usize, 12, 8, 4] {
            let Some(bytes) = record.get(field..field + 4) else {
                continue;
            };
            let texture = u64::from(u32::from_le_bytes(bytes.try_into().expect("four bytes")));
            if texture < chunk.offset || texture >= chunk.end() {
                continue;
            }
            let remaining = chunk.end() - texture;
            if remaining < PNG_MAGIC.len() as u64 {
                continue;
            }
            let mut magic = [0u8; 8];
            if read_at(file, texture, &mut magic, "a TXTR image").is_err() {
                continue;
            }
            if &magic == PNG_MAGIC {
                png_offset = Some(texture);
                break;
            }
        }
        let Some(texture) = png_offset else {
            continue;
        };
        let Some(size) = png_stream_len(file, texture, chunk.end()) else {
            continue;
        };
        let name = format!("TXTR/{index:04}.png");
        push_entry(entries, members, name, Source::File(texture), size);
    }
}

/// Returns the exact length of a PNG stream starting at `offset`, bounded by `end`, or `None`
/// if its chunk framing is damaged or runs past the texture chunk.
fn png_stream_len(file: &mut File, offset: u64, end: u64) -> Option<u64> {
    let mut at = offset;
    let mut header = [0u8; 8];
    if end.checked_sub(at)? < 8 {
        return None;
    }
    read_at(file, at, &mut header, "a PNG header").ok()?;
    if &header != PNG_MAGIC {
        return None;
    }
    at += 8;
    for _ in 0..1_000_000u32 {
        if end.checked_sub(at)? < 8 {
            return None;
        }
        read_at(file, at, &mut header, "a PNG chunk header").ok()?;
        let len = u64::from(u32::from_be_bytes(
            header[..4].try_into().expect("four bytes"),
        ));
        let kind = &header[4..8];
        let next = at.checked_add(8)?.checked_add(len)?.checked_add(4)?;
        if next > end {
            return None;
        }
        if kind == b"IEND" {
            return Some(next - offset);
        }
        at = next;
    }
    None
}

/// Decodes embedded audio blobs from an `AUDO` pointer list.
fn decode_audio(
    file: &mut File,
    chunk: &Chunk,
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
) {
    let Some((_, pointers)) = read_pointer_table(file, chunk) else {
        return;
    };
    for (index, pointer) in pointers.into_iter().enumerate() {
        if pointer == 0 {
            continue;
        }
        let pointer = u64::from(pointer);
        if pointer < chunk.offset || pointer.checked_add(4).is_none_or(|end| end > chunk.end()) {
            continue;
        }
        let mut len_bytes = [0u8; 4];
        if read_at(file, pointer, &mut len_bytes, "an AUDO entry").is_err() {
            continue;
        }
        let len = u64::from(u32::from_le_bytes(len_bytes));
        let data_offset = pointer + 4;
        let Some(data_end) = data_offset.checked_add(len) else {
            continue;
        };
        if data_end > chunk.end() {
            continue;
        }
        let mut magic = [0u8; 12];
        let probe = usize::try_from(len.min(magic.len() as u64)).unwrap_or(0);
        if probe > 0 && read_at(file, data_offset, &mut magic[..probe], "an AUDO blob").is_err() {
            continue;
        }
        let suffix = if probe >= 12 && &magic[..4] == b"RIFF" && &magic[8..12] == b"WAVE" {
            "wav"
        } else if probe >= 4 && &magic[..4] == b"OggS" {
            "ogg"
        } else if probe >= 3 && &magic[..3] == b"ID3" {
            "mp3"
        } else {
            "bin"
        };
        push_entry(
            entries,
            members,
            format!("AUDO/{index:04}.{suffix}"),
            Source::File(data_offset),
            len,
        );
    }
}
