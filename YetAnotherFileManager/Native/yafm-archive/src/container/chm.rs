//! CHM: a compiled help file: an ITSF header, an LZX-compressed content section and a directory.
//!
//! A CHM is two halves. The directory half is an `ITSP` header followed by 4 KiB `PMGL` listing
//! chunks, each a run of entries whose name, section number, offset and length are variable-length
//! integers; the quick-reference table at the end of a chunk is written backwards from its end and
//! is not read here, since walking the entries in order reaches all of them. The content half is one
//! uncompressed logical file that the entries address by offset. Section 0 of that file is stored
//! as it is and holds the help file's own bookkeeping, while section 1 is LZX compressed in 32 KiB
//! frames; the frame boundaries are given by a reset table that itself lives in section 0, together
//! with the control data that names the LZX window.
//!
//! LZX keeps its window across frames but re-reads its Huffman trees at each block boundary, so the
//! frames are decoded in order with one cabinet decoder per reset interval, which is what the
//! format's own reset interval means. Only the frames a member touches are decoded, so reading one
//! topic does not decompress the whole help file.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use ms_compress::lzx::CabinetLzxDecoder;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const SIGNATURE_ITSF: &[u8; 4] = b"ITSF";
const SIGNATURE_ITSP: &[u8; 4] = b"ITSP";
const SIGNATURE_PMGL: &[u8; 4] = b"PMGL";
const SIGNATURE_LZXC: &[u8; 4] = b"LZXC";
/// The ITSF header every version 3 help file starts with.
const ITSF_LEN: usize = 0x60;
/// The compression section works in 32 KiB frames, which is also the LZX block size.
const FRAME: usize = 32 * 1024;
/// A directory chunk is 4 KiB in every help file seen, but the header is what says so.
const DIRECTORY_CHUNK_LIMIT: u64 = 1 << 20;
/// The directory section is read whole to find its chunks.
const DIRECTORY_SECTION_LIMIT: u64 = 64 << 20;
/// How many sections the name list may hold before the file is assumed to be broken.
const SECTION_LIMIT: usize = 64;

/// Opens a help file: the header, the directory, then the sections their entries live in.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let mut head = [0u8; ITSF_LEN];
    read_exact_at(&mut file, 0, &mut head, length)?;
    if &head[..4] != SIGNATURE_ITSF {
        return Err(Error::Damaged(
            "this is not a help file: it does not start with ITSF".to_string(),
        ));
    }
    let version = u32_at(&head, 0x04);
    if version != 3 {
        return Err(Error::Unsupported(format!(
            "a help file of version {version}"
        )));
    }
    let header_length = u32_at(&head, 0x08) as usize;
    if header_length != ITSF_LEN {
        return Err(Error::Unsupported(format!(
            "a help file with a {header_length}-byte header"
        )));
    }

    // The language id in the header does not choose a code page here: every name inside a help
    // file is written as UTF-8 whatever the file's language is.
    let _language = u32_at(&head, 0x14);
    let mut chm = Chm {
        file,
        length,
        directory_offset: u64_at(&head, 0x48),
        directory_length: u64_at(&head, 0x50),
        content_offset: u64_at(&head, 0x58),
        entries: Vec::new(),
        members: Vec::new(),
        sections: Vec::new(),
    };
    chm.directory()?;
    chm.sections()?;
    Ok(Box::new(chm))
}

/// One member's place in the content section.
#[derive(Clone, Copy)]
struct Member {
    section: usize,
    offset: u64,
    size: u64,
}

/// How one compressed section decodes.
struct Lzx {
    /// Where the compressed data begins in the file.
    content: u64,
    /// The compressed end offset of each frame, relative to `content`.
    frames: Vec<u64>,
    compressed: u64,
    unpacked: u64,
    /// Frames per reset interval; the window is dropped at each one.
    interval: u64,
    window: u8,
    /// Reusable decode cursor, so sequential members continue through the section.
    state: LzxState,
}

/// Retained LZX decoding state for one section.
struct LzxState {
    /// Decoder positioned at `next_frame` in the reset group starting at `group_start`.
    decoder: Option<CabinetLzxDecoder>,
    group_start: u64,
    next_frame: u64,
    /// Which frame the retained decode buffer holds.
    decoded_index: Option<u64>,
    decoded: Vec<u8>,
    compressed: Vec<u8>,
}

impl LzxState {
    fn new() -> Self {
        Self {
            decoder: None,
            group_start: 0,
            next_frame: 0,
            decoded_index: None,
            decoded: Vec::new(),
            compressed: Vec::new(),
        }
    }
}

/// An opened help file.
struct Chm {
    file: File,
    length: u64,
    directory_offset: u64,
    directory_length: u64,
    content_offset: u64,
    entries: Vec<Entry>,
    members: Vec<Member>,
    /// One optional decoder per section, indexed by the section number entries carry.
    sections: Vec<Option<Lzx>>,
}

impl Archive for Chm {
    fn format(&self) -> Format {
        Format::Chm
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        self.copy(member.section, member.offset, member.size, out)
    }

    /// Frames are independent enough to be decoded one at a time, so a range starts at its frame.
    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if offset >= member.size {
            return Ok(());
        }
        let want = (len as u64).min(member.size - offset);
        self.copy(member.section, member.offset + offset, want, out)
    }
}

impl Chm {
    /// Walks the directory section's chunks and records every entry they list.
    fn directory(&mut self) -> Result<()> {
        if self.directory_length < 0x54 {
            return Err(Error::Damaged(
                "the directory section is shorter than its header".to_string(),
            ));
        }

        let header = read_vec(&mut self.file, self.directory_offset, 0x54, self.length)?;
        if &header[..4] != SIGNATURE_ITSP {
            return Err(Error::Damaged(
                "the directory section does not start with ITSP".to_string(),
            ));
        }
        let header_length = u32_at(&header, 0x08) as u64;
        let chunk_size = u64::from(u32_at(&header, 0x10));
        let chunks = u32_at(&header, 0x2c) as u64;
        if !(0x100..=DIRECTORY_CHUNK_LIMIT).contains(&chunk_size) {
            return Err(Error::Damaged(format!(
                "the directory uses {chunk_size}-byte chunks"
            )));
        }
        if chunks == 0
            || chunks
                .checked_mul(chunk_size)
                .is_none_or(|size| size > DIRECTORY_SECTION_LIMIT)
        {
            return Err(Error::Damaged(
                "the directory section claims more chunks than it can hold".to_string(),
            ));
        }

        for index in 0..chunks {
            let at = self.directory_offset + header_length + index * chunk_size;
            let chunk = read_vec(&mut self.file, at, chunk_size as usize, self.length)?;
            if &chunk[..4] != SIGNATURE_PMGL {
                // An index chunk is a `PMGI` block or padding; the listings are read in order.
                continue;
            }
            self.list(&chunk)?;
        }
        Ok(())
    }

    /// Reads the entries of one `PMGL` chunk.
    fn list(&mut self, chunk: &[u8]) -> Result<()> {
        let quickref = u32_at(chunk, 0x04) as usize;
        let end = chunk.len().checked_sub(quickref).ok_or_else(|| {
            Error::Damaged("a directory chunk's quick references are longer than it".to_string())
        })?;

        let mut at = 0x14;
        while at < end {
            let (name_length, next) = integer(chunk, at)?;
            at = next;
            let name_end = at
                .checked_add(name_length as usize)
                .filter(|end| *end <= chunk.len())
                .ok_or_else(|| {
                    Error::Damaged("an entry name runs past its directory chunk".to_string())
                })?;
            let raw_name = &chunk[at..name_end];
            at = name_end;

            let (section, next) = integer(chunk, at)?;
            at = next;
            let (offset, next) = integer(chunk, at)?;
            at = next;
            let (size, next) = integer(chunk, at)?;
            at = next;

            self.push(raw_name, section as usize, offset, size)?;
        }
        Ok(())
    }

    /// Adds one directory entry, dropping the leading slash the format uses for its root.
    fn push(&mut self, raw_name: &[u8], section: usize, offset: u64, size: u64) -> Result<()> {
        let text = String::from_utf8_lossy(raw_name);
        let trimmed = text.trim_start_matches('/');
        let is_directory = trimmed.is_empty() || trimmed.ends_with('/');
        let name = trimmed.trim_end_matches('/');
        if name.is_empty() {
            // The root directory is not an entry of its own.
            return Ok(());
        }
        if section != 0 && section >= SECTION_LIMIT {
            return Err(Error::Damaged(format!(
                "{name} says it lives in section {section}, which is too many"
            )));
        }
        let size = if is_directory { 0 } else { size };
        self.entries.push(Entry {
            index: self.entries.len(),
            name: name.to_string(),
            is_directory,
            size,
            compressed: size,
            crc32: 0,
            method: if section == 0 {
                Method::Store
            } else {
                Method::Lzx
            },
            encrypted: false,
            // A CHM's directory records no timestamps; the help file's own header carries one.
            modified: None,
            attributes: 0,
        });
        self.members.push(Member {
            section,
            offset,
            size,
        });
        Ok(())
    }

    /// Reads the name list and, for each compressed section, the facts needed to decode it.
    fn sections(&mut self) -> Result<()> {
        self.sections = (0..SECTION_LIMIT).map(|_| None).collect();
        let Some(index) = self.find("::DataSpace/NameList") else {
            // Without a name list there is no compressed section to decode, but the stored entries
            // are still readable, which is what a help file with no content section looks like.
            return Ok(());
        };
        let names = self.item(index)?;
        if names.len() < 4 {
            return Err(Error::Damaged(
                "the name list is shorter than its header".to_string(),
            ));
        }
        let sections = u16_at(&names, 2) as usize;
        if sections > SECTION_LIMIT {
            return Err(Error::Damaged(
                "the name list counts more sections than a help file can have".to_string(),
            ));
        }
        let mut at = 4usize;
        let mut labels = Vec::with_capacity(sections);
        for _ in 0..sections {
            if at + 2 > names.len() {
                return Err(Error::Damaged(
                    "the name list ends inside a section name".to_string(),
                ));
            }
            let length = usize::from(u16_at(&names, at)) * 2;
            at += 2;
            if at + length + 2 > names.len() {
                return Err(Error::Damaged(
                    "a section name runs past the name list".to_string(),
                ));
            }
            labels.push(utf16(&names[at..at + length]));
            at += length + 2;
        }

        for (number, label) in labels.iter().enumerate().skip(1) {
            // A section this reader cannot decode still has its entries listed; refusing to open
            // the whole help file because one section is packed differently would hide them.
            match self.lzx(label) {
                Ok(section) => self.sections[number] = Some(section),
                Err(Error::Unsupported(_)) => {}
                Err(error) => return Err(error),
            }
        }
        Ok(())
    }

    /// Collects the content, control data, span and reset table of one compressed section.
    fn lzx(&mut self, label: &str) -> Result<Lzx> {
        let prefix = format!("::DataSpace/Storage/{label}/");
        let content = self
            .find(&format!("{prefix}Content"))
            .ok_or_else(|| Error::Damaged(format!("section {label} has no content stream")))?;
        let control = self
            .find(&format!("{prefix}ControlData"))
            .ok_or_else(|| Error::Damaged(format!("section {label} has no control data")))?;
        let span = self
            .find(&format!("{prefix}SpanInfo"))
            .ok_or_else(|| Error::Damaged(format!("section {label} has no span information")))?;
        let table = self.find(&format!(
            "{prefix}Transform/{{7FC28940-9D31-11D0-9B27-00A0C91E9C7C}}/InstanceData/ResetTable"
        ));

        let stream_offset = self.members[content].offset;
        let control = self.item(control)?;
        let (window, interval) = lzx_control(&control, label)?;

        let span = self.item(span)?;
        let unpacked = u64_at(&span, 0);

        let table = table.ok_or_else(|| {
            Error::Unsupported(format!(
                "section {label} has no reset table, so its frames cannot be found"
            ))
        })?;
        let table = self.item(table)?;
        if table.len() < 0x28 {
            return Err(Error::Damaged(format!(
                "section {label}'s reset table is shorter than its header"
            )));
        }
        let entries = u32_at(&table, 4) as usize;
        let header = u32_at(&table, 12) as usize;
        if u32_at(&table, 8) != 8 || header != 0x28 {
            return Err(Error::Unsupported(format!(
                "section {label}'s reset table has a layout this reader does not know"
            )));
        }
        let compressed = u64_at(&table, 24);
        let frame = u64_at(&table, 32);
        if frame != FRAME as u64 {
            return Err(Error::Unsupported(format!(
                "section {label} compresses {frame}-byte frames instead of 32 KiB ones"
            )));
        }
        let frames_count = unpacked.div_ceil(FRAME as u64);
        if entries as u64 != frames_count && entries as u64 != frames_count + 1 {
            return Err(Error::Damaged(format!(
                "section {label}'s reset table lists {entries} frames for {frames_count}"
            )));
        }
        if header + entries * 8 > table.len() {
            return Err(Error::Damaged(
                "a reset table's offsets run past it".to_string(),
            ));
        }
        let mut frames = Vec::with_capacity(entries);
        let mut previous = 0u64;
        for index in 0..entries {
            let value = u64_at(&table, header + index * 8);
            if value < previous || (index == 0 && value != 0) {
                return Err(Error::Damaged(
                    "a reset table's offsets do not climb".to_string(),
                ));
            }
            previous = value;
            frames.push(value);
        }

        Ok(Lzx {
            content: self.content_offset + stream_offset,
            frames,
            compressed,
            unpacked,
            interval,
            window,
            state: LzxState::new(),
        })
    }

    fn find(&self, name: &str) -> Option<usize> {
        self.entries
            .iter()
            .position(|entry| !entry.is_directory && entry.name == name)
    }

    /// Reads one entry's bytes out of the content section.
    fn item(&mut self, index: usize) -> Result<Vec<u8>> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        let mut bytes = Vec::with_capacity(member.size as usize);
        self.copy(member.section, member.offset, member.size, &mut bytes)?;
        Ok(bytes)
    }

    /// Writes `len` bytes of a section, starting at `offset` in its uncompressed data.
    fn copy(&mut self, section: usize, offset: u64, len: u64, out: &mut dyn Write) -> Result<()> {
        if len == 0 {
            return Ok(());
        }
        if section == 0 {
            // Section 0 is stored, so stream it through a small buffer instead of holding the
            // whole member in memory.
            let at = self.content_offset.checked_add(offset).ok_or_else(|| {
                Error::Damaged("a stored member starts past the end of the file".to_string())
            })?;
            let file = &mut self.file;
            let length = self.length;
            let mut buffer = [0u8; 32 * 1024];
            let mut position = at;
            let mut remaining = len;
            while remaining > 0 {
                let chunk = remaining.min(buffer.len() as u64) as usize;
                read_exact_at(file, position, &mut buffer[..chunk], length)?;
                out.write_all(&buffer[..chunk])?;
                position += chunk as u64;
                remaining -= chunk as u64;
            }
            return Ok(());
        }

        let file = &mut self.file;
        let length = self.length;
        let lzx = self
            .sections
            .get_mut(section)
            .and_then(|section| section.as_mut())
            .ok_or_else(|| {
                Error::Unsupported(format!(
                    "section {section} is not LZX compressed, or its decoder could not be built"
                ))
            })?;
        if offset
            .checked_add(len)
            .is_none_or(|end| end > lzx.unpacked)
        {
            return Err(Error::Damaged(
                "a member runs past the end of its section".to_string(),
            ));
        }
        lzx.copy(file, length, offset, len, out)
    }
}

impl Lzx {
    /// Positions the section's decoder so it can decode `first` without losing an earlier group.
    fn prepare(&mut self, first: u64) -> Result<()> {
        let group_start = (first / self.interval) * self.interval;
        let resume = self.state.decoder.is_some()
            && self.state.group_start == group_start
            && self.state.next_frame <= first;
        if !resume {
            let decoder = CabinetLzxDecoder::new(self.window)
                .map_err(|error| Error::Unsupported(format!("LZX window {}: {error}", self.window)))?;
            self.state.decoder = Some(decoder);
            self.state.group_start = group_start;
            self.state.next_frame = group_start;
        }
        Ok(())
    }

    /// Decodes one frame into the retained buffer and advances the decoder cursor.
    fn decode_frame(&mut self, file: &mut File, length: u64, index: u64) -> Result<()> {
        let frame = usize::try_from(index)
            .map_err(|_| Error::Damaged("a reset table frame index is too large".to_string()))?;
        let begin = *self.frames.get(frame).ok_or_else(|| {
            Error::Damaged("a reset table is missing a frame offset".to_string())
        })?;
        let end = self
            .frames
            .get(frame + 1)
            .copied()
            .unwrap_or(self.compressed);
        if end < begin || end > self.compressed {
            return Err(Error::Damaged(
                "a reset table's offsets do not climb".to_string(),
            ));
        }
        let compressed_len = usize::try_from(end - begin).map_err(|_| {
            Error::Damaged("a compressed frame is too large to address".to_string())
        })?;
        let at = self.content.checked_add(begin).ok_or_else(|| {
            Error::Damaged("a compressed frame starts past the end of the file".to_string())
        })?;

        let LzxState {
            decoder,
            decoded,
            compressed,
            next_frame,
            decoded_index,
            ..
        } = &mut self.state;
        compressed.resize(compressed_len, 0);
        read_exact_at(file, at, compressed, length)?;
        decoded.resize(FRAME, 0);
        let result = match decoder.as_mut() {
            Some(decoder) => decoder.decompress_frame(compressed, decoded),
            None => {
                return Err(Error::Damaged(
                    "the LZX decoder was not prepared for this frame".to_string(),
                ))
            }
        };
        if let Err(error) = result {
            *decoder = None;
            *decoded_index = None;
            return Err(Error::Damaged(format!("LZX: {error}")));
        }
        *decoded_index = Some(index);
        *next_frame = index + 1;
        Ok(())
    }

    /// Writes a member range, continuing the retained decoder for sequential members.
    fn copy(
        &mut self,
        file: &mut File,
        length: u64,
        offset: u64,
        len: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        let end = offset + len;
        let first = offset / FRAME as u64;
        let last = (end - 1) / FRAME as u64;
        let mut written = 0u64;
        let mut next = first;

        // The retained buffer can serve the first frame even when the request starts inside it or
        // slightly after the last call stopped.
        if self.state.decoded_index == Some(first) && self.state.decoded.len() == FRAME {
            written += write_frame_overlap(&self.state.decoded, first, offset, end, out)?;
            next = first + 1;
        }

        if next <= last {
            self.prepare(next)?;
            while self.state.next_frame <= last {
                let index = self.state.next_frame;
                self.decode_frame(file, length, index)?;
                if index >= next {
                    written +=
                        write_frame_overlap(&self.state.decoded, index, offset, end, out)?;
                }
            }
        }
        if written != len {
            return Err(Error::Damaged(
                "the last frame ends before the member does".to_string(),
            ));
        }
        Ok(())
    }
}

/// Writes the part of one decoded frame that overlaps the requested range.
fn write_frame_overlap(
    decoded: &[u8],
    frame: u64,
    offset: u64,
    end: u64,
    out: &mut dyn Write,
) -> Result<u64> {
    let frame_start = frame * FRAME as u64;
    let frame_end = frame_start + FRAME as u64;
    let from = offset.max(frame_start);
    let to = end.min(frame_end);
    if from >= to {
        return Ok(0);
    }
    let start = (from - frame_start) as usize;
    let stop = (to - frame_start) as usize;
    out.write_all(&decoded[start..stop])?;
    Ok((stop - start) as u64)
}

/// Reads the LZX control data: the window order and how many frames share one reset group.
fn lzx_control(control: &[u8], label: &str) -> Result<(u8, u64)> {
    let words = u32_at(control, 0) as usize;
    if control.len() < 20 || words < 5 || &control[4..8] != SIGNATURE_LZXC {
        return Err(Error::Unsupported(format!(
            "section {label} is compressed with something other than LZX"
        )));
    }
    let version = u32_at(control, 8);
    let (reset_bytes, window_bytes) = match version {
        1 => (u32_at(control, 12), u32_at(control, 16)),
        2 => {
            // Version 2 records both fields in 32 KiB blocks.
            let reset = u32_at(control, 12)
                .checked_mul(FRAME as u32)
                .ok_or_else(|| {
                    Error::Damaged(format!("section {label} has an odd reset interval"))
                })?;
            let window = u32_at(control, 16)
                .checked_mul(FRAME as u32)
                .ok_or_else(|| Error::Damaged(format!("section {label} has an odd window size")))?;
            (reset, window)
        }
        other => {
            return Err(Error::Unsupported(format!(
                "section {label} uses LZX control version {other}"
            )))
        }
    };
    if reset_bytes == 0 {
        return Err(Error::Damaged(format!(
            "section {label} has an odd reset interval"
        )));
    }
    let interval = u64::from(reset_bytes / FRAME as u32).max(1);
    let window_order = log2(window_bytes)
        .ok_or_else(|| Error::Damaged(format!("section {label} has an odd window size")))?;
    let window = window_order.clamp(15, 21) as u8;
    Ok((window, interval))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn control(version: u32, reset: u32, window: u32) -> Vec<u8> {
        let mut bytes = Vec::new();
        bytes.extend_from_slice(&6u32.to_le_bytes());
        bytes.extend_from_slice(b"LZXC");
        bytes.extend_from_slice(&version.to_le_bytes());
        bytes.extend_from_slice(&reset.to_le_bytes());
        bytes.extend_from_slice(&window.to_le_bytes());
        bytes.extend_from_slice(&1u32.to_le_bytes());
        bytes.extend_from_slice(&0u32.to_le_bytes());
        bytes
    }

    #[test]
    fn lzx_control_converts_version_two_block_counts_to_frames() {
        // Version 2 counts 32 KiB blocks, and the reset interval need not be a power of two.
        let (window, interval) = lzx_control(&control(2, 3, 2), "MSCompressed").expect("control");
        assert_eq!(window, 16);
        assert_eq!(interval, 3);
    }

    #[test]
    fn lzx_control_reads_version_one_fields_in_bytes() {
        let (window, interval) =
            lzx_control(&control(1, 0x10000, 0x8000), "MSCompressed").expect("control");
        assert_eq!(window, 15);
        assert_eq!(interval, 2);

        // An interval shorter than a frame still decodes every frame from its start.
        let (_, interval) =
            lzx_control(&control(1, 1000, 0x8000), "MSCompressed").expect("control");
        assert_eq!(interval, 1);
    }

    #[test]
    fn lzx_control_rejects_bad_reset_and_window_values() {
        assert!(matches!(
            lzx_control(&control(2, 0, 2), "MSCompressed"),
            Err(Error::Damaged(_))
        ));
        assert!(matches!(
            lzx_control(&control(1, 0x10000, 0x9000), "MSCompressed"),
            Err(Error::Damaged(_))
        ));
        assert!(matches!(
            lzx_control(&control(3, 2, 2), "MSCompressed"),
            Err(Error::Unsupported(_))
        ));
    }
}

/// Reads one of the format's variable-length integers: seven bits a byte, most significant first.
fn integer(bytes: &[u8], at: usize) -> Result<(u64, usize)> {
    let mut value = 0u64;
    let mut at = at;
    for _ in 0..9 {
        let byte = *bytes
            .get(at)
            .ok_or_else(|| Error::Damaged("a directory chunk ends inside a number".to_string()))?;
        at += 1;
        value |= u64::from(byte & 0x7f);
        if byte < 0x80 {
            return Ok((value, at));
        }
        value <<= 7;
    }
    Err(Error::Damaged(
        "a directory chunk holds an over-long number".to_string(),
    ))
}

/// The base-two logarithm of `value`, when it is a power of two.
fn log2(value: u32) -> Option<u32> {
    if value == 0 || !value.is_power_of_two() {
        return None;
    }
    Some(value.trailing_zeros())
}

fn u16_at(bytes: &[u8], offset: usize) -> u16 {
    bytes
        .get(offset..offset + 2)
        .map(|slice| u16::from_le_bytes([slice[0], slice[1]]))
        .unwrap_or(0)
}

fn u32_at(bytes: &[u8], offset: usize) -> u32 {
    bytes
        .get(offset..offset + 4)
        .map(|slice| u32::from_le_bytes([slice[0], slice[1], slice[2], slice[3]]))
        .unwrap_or(0)
}

fn u64_at(bytes: &[u8], offset: usize) -> u64 {
    bytes
        .get(offset..offset + 8)
        .map(|slice| {
            let mut value = [0u8; 8];
            value.copy_from_slice(slice);
            u64::from_le_bytes(value)
        })
        .unwrap_or(0)
}

/// UTF-16LE, as the name list writes section labels.
fn utf16(bytes: &[u8]) -> String {
    let (pairs, _) = bytes.as_chunks::<2>();
    let units: Vec<u16> = pairs.iter().map(|pair| u16::from_le_bytes(*pair)).collect();
    String::from_utf16_lossy(&units)
}

fn read_vec(file: &mut File, offset: u64, len: usize, length: u64) -> Result<Vec<u8>> {
    let mut bytes = vec![0u8; len];
    read_exact_at(file, offset, &mut bytes, length)?;
    Ok(bytes)
}

/// Reads `bytes.len()` bytes at `offset`, calling a file that ends early damaged.
fn read_exact_at(file: &mut File, offset: u64, bytes: &mut [u8], length: u64) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    if offset
        .checked_add(bytes.len() as u64)
        .filter(|end| *end <= length)
        .is_none()
    {
        return Err(Error::Damaged(
            "the help file ends before the data it describes".to_string(),
        ));
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            Error::Damaged("the help file ends before the data it describes".to_string())
        }
        _ => Error::Io(error),
    })
}
