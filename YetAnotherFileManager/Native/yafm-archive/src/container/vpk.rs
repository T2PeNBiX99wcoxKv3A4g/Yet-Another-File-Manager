//! Valve VPK packages: Source 1 and Source 2.
//!
//! The files are read-only and store their members uncompressed. A VPK is either a single file with
//! its data embedded after the directory tree, or a directory file (`name_dir.vpk`) whose members
//! live in raw chunk files (`name_000.vpk`, `name_001.vpk`, ...). Valve's Source 1 and Source 2
//! games both use this container:
//!
//! * Version 1 has a 12-byte header (signature, version, tree size), then the directory tree and
//!   any embedded data. The common Source 1 and Source 2 single-file packages (`maps/error.vpk` in
//!   Half-Life: Alyx, for example) are version 1 with embedded data.
//! * Version 2 has a 28-byte header (signature, version, tree size, file data section size, archive
//!   MD5 section size, other MD5 section size, signature section size), then the directory tree, the
//!   embedded file data section, and the MD5 and signature sections. Source 1 directory packages and
//!   Source 2 directory packages (Half-Life: Alyx's `pak01_dir.vpk`) are version 2 with this exact
//!   layout.
//!
//! Both versions share the directory tree and the 18-byte entry format. Entries with archive index
//! `0x7FFF` read their data from the embedded file data section immediately after the tree; any
//! other index names an external chunk beside the opened file. Preload bytes are stored inline in
//! the tree and precede the archive bytes in every member.
//!
//! Version 3 headers are not defined by the versions observed here and are rejected as unsupported.
//! The archive MD5, other MD5 and signature sections of version 2 files are validated for bounds
//! but are not checked cryptographically, and member CRC32 values are reported without verifying
//! them on extraction.

use std::collections::HashMap;
use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// `0x55AA1234` little-endian.
const SIGNATURE: [u8; 4] = [0x34, 0x12, 0xAA, 0x55];
const HEADER_V1: usize = 12;
const HEADER_V2: usize = 28;
/// CRC32, preload byte count, archive index, archive offset, archive length, 0xFFFF terminator.
const ENTRY_SIZE: usize = 18;
/// Archive index meaning the member's archive bytes live in the embedded file data section.
const EMBEDDED: u16 = 0x7FFF;
const TERMINATOR: u16 = 0xFFFF;
/// A guard against allocating a directory tree from a malformed header.
const MAX_TREE: u64 = 512 * 1024 * 1024;
/// A guard against runaway or hostile directory trees.
const MAX_ENTRIES: usize = 2_000_000;
const COPY_BUFFER: usize = 64 * 1024;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    let magic = head.get(..4)?;
    let version_bytes: [u8; 4] = head.get(4..8)?.try_into().ok()?;
    let version = u32::from_le_bytes(version_bytes);
    (magic == SIGNATURE && matches!(version, 1 | 2)).then_some(Format::Vpk)
}

/// One member's private location, parallel to the public [`Entry`] list.
struct Member {
    preload: Vec<u8>,
    archive: u16,
    offset: u32,
    length: u32,
}

struct VpkArchive {
    file: File,
    file_len: u64,
    data_start: u64,
    embedded_end: u64,
    entries: Vec<Entry>,
    members: Vec<Member>,
    directory: PathBuf,
    chunk_base: Option<String>,
    chunks: HashMap<u16, File>,
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    if file_len < HEADER_V1 as u64 {
        return Err(Error::Damaged("the VPK header is truncated".to_string()));
    }

    let mut head = [0u8; HEADER_V2];
    file.read_exact(&mut head[..HEADER_V1])
        .map_err(|error| match error.kind() {
            io::ErrorKind::UnexpectedEof => {
                Error::Damaged("the VPK header is truncated".to_string())
            }
            _ => Error::Io(error),
        })?;
    if head[..4] != SIGNATURE {
        return Err(Error::Damaged(
            "the file does not start with a VPK signature".to_string(),
        ));
    }
    let version = u32::from_le_bytes([head[4], head[5], head[6], head[7]]);
    if !matches!(version, 1 | 2) {
        return Err(Error::Unsupported(format!("VPK version {version}")));
    }
    let tree_size = u64::from(u32::from_le_bytes([head[8], head[9], head[10], head[11]]));

    let (header_len, data_size, archive_md5_size, other_md5_size, signature_size) = if version == 1
    {
        (HEADER_V1 as u64, 0u64, 0u64, 0u64, 0u64)
    } else {
        if file_len < HEADER_V2 as u64 {
            return Err(Error::Damaged(
                "the VPK version 2 header is truncated".to_string(),
            ));
        }
        file.read_exact(&mut head[HEADER_V1..HEADER_V2])
            .map_err(|error| match error.kind() {
                io::ErrorKind::UnexpectedEof => {
                    Error::Damaged("the VPK version 2 header is truncated".to_string())
                }
                _ => Error::Io(error),
            })?;
        let field = |at: usize| {
            u64::from(u32::from_le_bytes([
                head[at],
                head[at + 1],
                head[at + 2],
                head[at + 3],
            ]))
        };
        (HEADER_V2 as u64, field(12), field(16), field(20), field(24))
    };

    if tree_size > MAX_TREE {
        return Err(Error::Damaged(
            "the VPK directory tree is too large".to_string(),
        ));
    }
    let data_start = header_len
        .checked_add(tree_size)
        .ok_or_else(|| Error::Damaged("the VPK directory tree offset overflows".to_string()))?;
    let data_end = data_start
        .checked_add(data_size)
        .ok_or_else(|| Error::Damaged("the VPK file data section size overflows".to_string()))?;
    let mut end = data_end;
    for section in [archive_md5_size, other_md5_size, signature_size] {
        end = end
            .checked_add(section)
            .ok_or_else(|| Error::Damaged("the VPK section sizes overflow".to_string()))?;
    }
    if end > file_len {
        return Err(Error::Damaged(format!(
            "the VPK sections extend past the end of the file ({end} > {file_len})"
        )));
    }

    let tree_len = usize::try_from(tree_size)
        .map_err(|_| Error::Damaged("the VPK directory tree is too large".to_string()))?;
    let mut tree = vec![0u8; tree_len];
    file.seek(SeekFrom::Start(header_len))?;
    file.read_exact(&mut tree)
        .map_err(|error| match error.kind() {
            io::ErrorKind::UnexpectedEof => {
                Error::Damaged("the VPK directory tree is truncated".to_string())
            }
            _ => Error::Io(error),
        })?;

    // Version 1 has no file data section size, so embedded members may reach the end of the file.
    let embedded_end = if version == 1 { file_len } else { data_end };
    let (entries, members) = parse_tree(&tree, data_start, embedded_end)?;
    let directory = path.parent().unwrap_or_else(|| Path::new("")).to_path_buf();

    Ok(Box::new(VpkArchive {
        file,
        file_len,
        data_start,
        embedded_end,
        entries,
        members,
        directory,
        chunk_base: chunk_base(path),
        chunks: HashMap::new(),
    }))
}

/// The chunk name stem: `name_dir.vpk` names chunks `name_000.vpk`, and any other `name.vpk` names
/// them `name_000.vpk` as well.
fn chunk_base(path: &Path) -> Option<String> {
    let stem = path.file_stem()?.to_str()?;
    let base = match stem.len().checked_sub(4).and_then(|at| stem.get(at..)) {
        Some(tail) if tail.eq_ignore_ascii_case("_dir") => {
            stem.get(..stem.len() - 4).unwrap_or(stem)
        }
        _ => stem,
    };
    (!base.is_empty()).then(|| base.to_string())
}

fn parse_tree(
    tree: &[u8],
    data_start: u64,
    embedded_end: u64,
) -> Result<(Vec<Entry>, Vec<Member>)> {
    let mut entries = Vec::new();
    let mut members = Vec::new();
    if tree.is_empty() {
        return Ok((entries, members));
    }

    let mut cursor = 0usize;
    loop {
        let extension = cstr(tree, &mut cursor)?;
        if extension.is_empty() {
            break;
        }
        loop {
            let path = cstr(tree, &mut cursor)?;
            if path.is_empty() {
                break;
            }
            loop {
                let filename = cstr(tree, &mut cursor)?;
                if filename.is_empty() {
                    break;
                }
                if entries.len() >= MAX_ENTRIES {
                    return Err(Error::Damaged("the VPK has too many entries".to_string()));
                }
                if tree.len() - cursor < ENTRY_SIZE {
                    return Err(Error::Damaged(
                        "the VPK directory entry is truncated".to_string(),
                    ));
                }

                let field = &tree[cursor..cursor + ENTRY_SIZE];
                cursor += ENTRY_SIZE;
                let crc32 = u32::from_le_bytes([field[0], field[1], field[2], field[3]]);
                let preload_len = u16::from_le_bytes([field[4], field[5]]) as usize;
                let archive = u16::from_le_bytes([field[6], field[7]]);
                let offset = u32::from_le_bytes([field[8], field[9], field[10], field[11]]);
                let length = u32::from_le_bytes([field[12], field[13], field[14], field[15]]);
                let terminator = u16::from_le_bytes([field[16], field[17]]);
                if terminator != TERMINATOR {
                    return Err(Error::Damaged(format!(
                        "the VPK entry has an invalid terminator 0x{terminator:04x}"
                    )));
                }

                let preload_end = cursor
                    .checked_add(preload_len)
                    .filter(|end| *end <= tree.len());
                let Some(preload_end) = preload_end else {
                    return Err(Error::Damaged(
                        "the VPK preload data is truncated".to_string(),
                    ));
                };
                let preload = tree[cursor..preload_end].to_vec();
                cursor = preload_end;

                let name = full_name(path, filename, extension);
                let size = (preload.len() as u64)
                    .checked_add(u64::from(length))
                    .ok_or_else(|| Error::Damaged("the VPK member size overflows".to_string()))?;

                if archive == EMBEDDED && length > 0 {
                    let start = data_start.checked_add(u64::from(offset)).ok_or_else(|| {
                        Error::Damaged("the VPK member offset overflows".to_string())
                    })?;
                    let end = start.checked_add(u64::from(length)).ok_or_else(|| {
                        Error::Damaged("the VPK member length overflows".to_string())
                    })?;
                    if end > embedded_end {
                        return Err(Error::Damaged(format!(
                            "the VPK member {name} lies outside the embedded data section"
                        )));
                    }
                }

                let index = entries.len();
                entries.push(Entry {
                    index,
                    name,
                    is_directory: false,
                    size,
                    compressed: size,
                    crc32,
                    method: Method::Store,
                    encrypted: false,
                    modified: None,
                    attributes: 0,
                });
                members.push(Member {
                    preload,
                    archive,
                    offset,
                    length,
                });
            }
        }
    }

    if tree[cursor..].iter().any(|byte| *byte != 0) {
        return Err(Error::Damaged(
            "the VPK directory tree has trailing bytes".to_string(),
        ));
    }
    Ok((entries, members))
}

/// Reads one NUL-terminated string from the directory tree, consuming its terminator.
fn cstr<'a>(tree: &'a [u8], cursor: &mut usize) -> Result<&'a [u8]> {
    let rest = tree
        .get(*cursor..)
        .ok_or_else(|| Error::Damaged("the VPK directory tree is truncated".to_string()))?;
    let Some(length) = rest.iter().position(|byte| *byte == 0) else {
        return Err(Error::Damaged(
            "the VPK directory tree has an unterminated string".to_string(),
        ));
    };
    *cursor += length + 1;
    Ok(&rest[..length])
}

fn full_name(path: &[u8], filename: &[u8], extension: &[u8]) -> String {
    let path = String::from_utf8_lossy(path).replace('\\', "/");
    let path = path.trim_matches('/');
    // Valve writes a single space for the root directory, since an empty path ends the tree group.
    let path = if path == " " { "" } else { path };
    let filename = String::from_utf8_lossy(filename);
    let mut name = String::new();
    if !path.is_empty() {
        name.push_str(path);
        name.push('/');
    }
    name.push_str(&filename);
    if !extension.is_empty() {
        name.push('.');
        name.push_str(&String::from_utf8_lossy(extension));
    }
    name
}

impl VpkArchive {
    fn chunk_path(&self, archive: u16) -> Result<PathBuf> {
        let Some(base) = &self.chunk_base else {
            return Err(Error::Damaged(
                "the VPK file name cannot name its external chunks".to_string(),
            ));
        };
        Ok(self.directory.join(format!("{base}_{archive:03}.vpk")))
    }

    /// Streams `length` bytes from the member's archive bytes, starting at `offset` relative to the
    /// start of the archive data (the embedded data section or the raw external chunk file).
    fn read_data(
        &mut self,
        archive: u16,
        offset: u64,
        length: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        if length == 0 {
            return Ok(());
        }

        if archive == EMBEDDED {
            let start = self
                .data_start
                .checked_add(offset)
                .ok_or_else(|| Error::Damaged("the VPK member offset overflows".to_string()))?;
            let end = start
                .checked_add(length)
                .ok_or_else(|| Error::Damaged("the VPK member length overflows".to_string()))?;
            if end > self.embedded_end || end > self.file_len {
                return Err(Error::Damaged(
                    "the VPK member data lies outside the embedded data section".to_string(),
                ));
            }
            return copy_exact(&mut self.file, start, length, out);
        }

        let path = self.chunk_path(archive)?;
        if !self.chunks.contains_key(&archive) {
            let file = match File::open(&path) {
                Ok(file) => file,
                Err(error) if error.kind() == io::ErrorKind::NotFound => {
                    return Err(Error::Damaged(format!(
                        "the VPK archive chunk {} is missing",
                        path.display()
                    )));
                }
                Err(error) => return Err(Error::Io(error)),
            };
            self.chunks.insert(archive, file);
        }
        let Some(file) = self.chunks.get_mut(&archive) else {
            return Err(Error::Damaged(format!(
                "the VPK archive chunk {archive} could not be opened"
            )));
        };
        let chunk_len = file.metadata()?.len();
        let end = offset
            .checked_add(length)
            .ok_or_else(|| Error::Damaged("the VPK member length overflows".to_string()))?;
        if end > chunk_len {
            return Err(Error::Damaged(format!(
                "the VPK member data lies outside the archive chunk {} ({end} > {chunk_len})",
                path.display()
            )));
        }
        copy_exact(file, offset, length, out)
    }
}

fn copy_exact(file: &mut File, start: u64, mut length: u64, out: &mut dyn Write) -> Result<()> {
    file.seek(SeekFrom::Start(start))?;
    let mut buffer = [0u8; COPY_BUFFER];
    while length > 0 {
        let want = length.min(buffer.len() as u64) as usize;
        let read = file.read(&mut buffer[..want])?;
        if read == 0 {
            return Err(Error::Damaged(
                "the VPK data ended before the member was complete".to_string(),
            ));
        }
        out.write_all(&buffer[..read])?;
        length -= read as u64;
    }
    Ok(())
}

impl Archive for VpkArchive {
    fn format(&self) -> Format {
        Format::Vpk
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        if index >= self.entries.len() {
            return Err(Error::Other(format!("the archive has no member {index}")));
        }
        if !self.members[index].preload.is_empty() {
            out.write_all(&self.members[index].preload)?;
        }
        let member = &self.members[index];
        let (archive, offset, length) = (
            member.archive,
            u64::from(member.offset),
            u64::from(member.length),
        );
        self.read_data(archive, offset, length, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        length: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let Some(entry) = self.entries.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        let size = entry.size;
        if offset >= size || length == 0 {
            return Ok(());
        }
        let want = (size - offset).min(length as u64);
        let preload_len = self.members[index].preload.len() as u64;
        let mut done = 0u64;

        if offset < preload_len {
            let skip = offset as usize;
            let take = (preload_len - offset).min(want) as usize;
            out.write_all(&self.members[index].preload[skip..skip + take])?;
            done = take as u64;
        }
        if done < want {
            let member = &self.members[index];
            let (archive, base_offset, base_length) = (
                member.archive,
                u64::from(member.offset),
                u64::from(member.length),
            );
            let end = offset + done;
            let archive_pos = end.checked_sub(preload_len).ok_or_else(|| {
                Error::Damaged("the VPK range crosses the preload boundary incorrectly".to_string())
            })?;
            let remaining = want - done;
            if archive_pos > base_length || remaining > base_length - archive_pos {
                return Err(Error::Damaged(format!(
                    "the range of VPK member {index} lies outside its archive data"
                )));
            }
            let start = base_offset
                .checked_add(archive_pos)
                .ok_or_else(|| Error::Damaged("the VPK member offset overflows".to_string()))?;
            self.read_data(archive, start, remaining, out)?;
        }
        Ok(())
    }
}
