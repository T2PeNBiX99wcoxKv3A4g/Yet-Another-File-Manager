//! RPG Maker RGSSAD/RGSS2A/RGSS3A archives.
//!
//! Every archive starts with the eight-byte header `RGSSAD\0` and a version byte: `1` for RPG
//! Maker XP (`.rgssad`) and VX (`.rgss2a`), `3` for VX Ace (`.rgss3a`). Version 1 stores entries
//! sequentially, each as an obfuscated name length, name bytes, data size and encrypted data until
//! the end of the file; the running key starts at `0xDEADCAFE` and advances with `key * 7 + 3` for
//! every field, name byte and data word. Version 3 stores a seed, then an entry table of obfuscated
//! offset, size, per-file key and name length followed by the name bytes, ending with a zero
//! offset; its table key is `seed * 9 + 3` and is used unchanged for every table field and name
//! byte, while each file's data is decrypted with its own key under the same `* 7 + 3` schedule.
//!
//! Data bytes are XORed in little-endian 32-bit words (the last partial word uses the matching
//! bytes of the current key). Extraction and range reads seek directly into the archive and
//! rebuild the key at any word position by composing the affine key step.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const MAGIC: &[u8; 7] = b"RGSSAD\0";
const INITIAL_KEY: u32 = 0xDEAD_CAFE;
const MAX_ENTRIES: usize = 1 << 20;
const MAX_NAME: u32 = 1 << 20;
const BUFFER_SIZE: usize = 64 * 1024;

/// The format this path and head name, if any.
pub fn signature(_path: &Path, head: &[u8]) -> Option<Format> {
    head.starts_with(MAGIC).then_some(Format::Rgss)
}

/// Opens an RGSS archive and reads its entry table.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    if file_len < 8 {
        return Err(damaged("the file ends inside the RGSS header"));
    }
    let mut header = [0u8; 8];
    file.read_exact(&mut header)?;
    if &header[..7] != MAGIC {
        return Err(damaged("the file does not start with the RGSSAD signature"));
    }

    let mut entries = Vec::new();
    let mut members = Vec::new();
    match header[7] {
        1 => read_older(
            &mut file,
            file_len,
            options,
            &mut entries,
            &mut members,
        )?,
        3 => read_vxace(
            &mut file,
            file_len,
            options,
            &mut entries,
            &mut members,
        )?,
        version => return Err(Error::Unsupported(format!("rgss archive version {version}"))),
    }

    Ok(Box::new(Rgss {
        file,
        entries,
        members,
    }))
}

/// Reads an XP/VX (version 1) archive: entries are laid out one after another until the file ends.
fn read_older(
    file: &mut File,
    file_len: u64,
    options: OpenOptions,
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
) -> Result<()> {
    let mut key = INITIAL_KEY;
    let mut pos = 8u64;
    while pos < file_len {
        if entries.len() >= MAX_ENTRIES {
            return Err(damaged("the archive has too many entries"));
        }
        if file_len - pos < 4 {
            return Err(damaged("the archive ends inside an entry header"));
        }
        let name_len = read_u32(file)? ^ key;
        key = step(key);
        pos += 4;

        if name_len == 0 || name_len > MAX_NAME {
            return Err(damaged("an entry has an invalid name length"));
        }
        if u64::from(name_len) + 4 > file_len - pos {
            return Err(damaged("the archive ends inside an entry name"));
        }
        let mut name = vec![0u8; name_len as usize];
        read_exact(file, &mut name)?;
        pos += u64::from(name_len);
        for byte in &mut name {
            *byte ^= key as u8;
            key = step(key);
        }

        let size = read_u32(file)? ^ key;
        key = step(key);
        pos += 4;

        let data_offset = pos;
        let end = data_offset
            .checked_add(u64::from(size))
            .filter(|end| *end <= file_len)
            .ok_or_else(|| damaged("an entry's data extends past the end of the archive"))?;

        let name = decode_name(&name, options.codepage);
        push_entry(entries, members, name, data_offset, u64::from(size), key);
        pos = end;
        file.seek(SeekFrom::Start(pos))?;
    }
    Ok(())
}

/// One decoded VX Ace table record, before its bounds are checked against the table end.
struct RawEntry {
    offset: u64,
    size: u64,
    key: u32,
    name: String,
}

/// Reads a VX Ace (version 3) archive: a table of entries followed by the file data.
fn read_vxace(
    file: &mut File,
    file_len: u64,
    options: OpenOptions,
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
) -> Result<()> {
    if file_len < 12 {
        return Err(damaged("the archive ends inside the RGSS3 base key"));
    }
    let base = read_u32(file)?
        .wrapping_mul(9)
        .wrapping_add(3);
    let mut pos = 12u64;
    let mut table = Vec::new();
    loop {
        if file_len - pos < 4 {
            return Err(damaged("the entry table ends without a terminator"));
        }
        let offset = read_u32(file)? ^ base;
        pos += 4;
        if offset == 0 {
            break;
        }
        if table.len() >= MAX_ENTRIES {
            return Err(damaged("the archive has too many entries"));
        }
        if file_len - pos < 12 {
            return Err(damaged("the archive ends inside an entry record"));
        }
        let size = read_u32(file)? ^ base;
        let key = read_u32(file)? ^ base;
        let name_len = read_u32(file)? ^ base;
        pos += 12;

        if name_len == 0 || name_len > MAX_NAME {
            return Err(damaged("an entry has an invalid name length"));
        }
        if u64::from(name_len) > file_len - pos {
            return Err(damaged("the archive ends inside an entry name"));
        }
        let mut name = vec![0u8; name_len as usize];
        read_exact(file, &mut name)?;
        pos += u64::from(name_len);
        for (index, byte) in name.iter_mut().enumerate() {
            *byte ^= (base >> ((index % 4) * 8)) as u8;
        }
        table.push(RawEntry {
            offset: u64::from(offset),
            size: u64::from(size),
            key,
            name: decode_name(&name, options.codepage),
        });
    }

    let table_end = pos;
    for raw in table {
        if raw.offset < table_end {
            return Err(damaged("an entry overlaps the RGSS3 entry table"));
        }
        if raw
            .offset
            .checked_add(raw.size)
            .is_none_or(|end| end > file_len)
        {
            return Err(damaged("an entry's data extends past the end of the archive"));
        }
        push_entry(
            entries,
            members,
            raw.name,
            raw.offset,
            raw.size,
            raw.key,
        );
    }
    Ok(())
}

fn push_entry(
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
    name: String,
    offset: u64,
    size: u64,
    key: u32,
) {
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
    members.push(Member {
        offset,
        size,
        key,
    });
}

/// Decodes a member name, turning the stored backslashes into forward slashes.
fn decode_name(raw: &[u8], codepage: Option<&'static encoding_rs::Encoding>) -> String {
    let normalized: Vec<u8> = raw
        .iter()
        .map(|&byte| if byte == b'\\' { b'/' } else { byte })
        .collect();
    match std::str::from_utf8(&normalized) {
        Ok(name) => name.to_string(),
        Err(_) => match codepage {
            Some(encoding) => encoding.decode(&normalized).0.into_owned(),
            None => String::from_utf8_lossy(&normalized).into_owned(),
        },
    }
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}

fn read_u32(file: &mut File) -> Result<u32> {
    let mut bytes = [0u8; 4];
    read_exact(file, &mut bytes)?;
    Ok(u32::from_le_bytes(bytes))
}

fn read_exact(file: &mut File, bytes: &mut [u8]) -> Result<()> {
    file.read_exact(bytes).map_err(|error| {
        if error.kind() == io::ErrorKind::UnexpectedEof {
            damaged("the archive ends inside an entry")
        } else {
            Error::Io(error)
        }
    })
}

/// One key step of the data and version 1 schedule.
fn step(key: u32) -> u32 {
    key.wrapping_mul(7).wrapping_add(3)
}

/// Advances `key` by `steps` applications of [`step`] using the affine composition of the LCG.
fn advance(key: u32, mut steps: u64) -> u32 {
    let mut multiplier = 1u32;
    let mut addend = 0u32;
    let mut step_multiplier = 7u32;
    let mut step_addend = 3u32;
    while steps != 0 {
        if steps & 1 != 0 {
            multiplier = multiplier.wrapping_mul(step_multiplier);
            addend = addend.wrapping_mul(step_multiplier).wrapping_add(step_addend);
        }
        let next_multiplier = step_multiplier.wrapping_mul(step_multiplier);
        let next_addend = step_addend
            .wrapping_mul(step_multiplier)
            .wrapping_add(step_addend);
        step_multiplier = next_multiplier;
        step_addend = next_addend;
        steps >>= 1;
    }
    key.wrapping_mul(multiplier).wrapping_add(addend)
}

/// Decrypts `data`, which sits at member-relative byte position `position`, in place.
fn decrypt_chunk(start_key: u32, position: u64, data: &mut [u8]) {
    let mut key = advance(start_key, position / 4);
    let mut pos = position;
    let mut at = 0usize;
    while at < data.len() {
        let offset = (pos % 4) as usize;
        if offset == 0 && at + 4 <= data.len() {
            let word = u32::from_le_bytes(data[at..at + 4].try_into().expect("four bytes")) ^ key;
            data[at..at + 4].copy_from_slice(&word.to_le_bytes());
            key = step(key);
            pos += 4;
            at += 4;
        } else {
            let key_bytes = key.to_le_bytes();
            let take = (4 - offset).min(data.len() - at);
            for index in 0..take {
                data[at + index] ^= key_bytes[offset + index];
            }
            pos += take as u64;
            at += take;
            if pos % 4 == 0 {
                key = step(key);
            }
        }
    }
}

#[derive(Clone, Copy)]
struct Member {
    offset: u64,
    size: u64,
    key: u32,
}

/// The opened archive: its index and each member's location and starting key.
struct Rgss {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for Rgss {
    fn format(&self) -> Format {
        Format::Rgss
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        self.copy(index, 0, None, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        self.copy(index, offset, Some(len as u64), out)
    }
}

impl Rgss {
    fn copy(
        &mut self,
        index: usize,
        offset: u64,
        limit: Option<u64>,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        if offset >= member.size {
            return Ok(());
        }
        let available = member.size - offset;
        let want = limit.map_or(available, |limit| limit.min(available));
        if want == 0 {
            return Ok(());
        }

        self.file.seek(SeekFrom::Start(member.offset + offset))?;
        let mut buffer = vec![0u8; BUFFER_SIZE.min(want as usize).max(1)];
        let mut done = 0u64;
        while done < want {
            let take = (want - done).min(buffer.len() as u64) as usize;
            read_exact(&mut self.file, &mut buffer[..take])?;
            decrypt_chunk(member.key, offset + done, &mut buffer[..take]);
            out.write_all(&buffer[..take])?;
            done += take as u64;
        }
        Ok(())
    }
}
