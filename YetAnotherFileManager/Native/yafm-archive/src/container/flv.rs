//! FLV media containers.
//!
//! An FLV is a 13-byte header followed by tagged audio, video and script payloads. This reader
//! follows the same useful reading of one as 7-Zip: when a file holds both audio and video it
//! exposes one FLV per stream (`name.audio.flv`, `name.video.flv`), each carrying the original
//! header with its flag adjusted and every tag of that kind copied whole. When a file holds only
//! one kind of stream the tags reduce to the raw codec payload, exposed as `name.<codec>` with the
//! first (codec-describing) byte of each tag left out — again the shape 7-Zip extracts.
//!
//! Script/metadata tags are parsed and validated but are not listed. Members are assembled from
//! file ranges on demand, so extracting a byte range only reads the tags it touches.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const HEADER_SIZE: usize = 13;
const TAG_HEADER_SIZE: u64 = 11;
const TAG_AUDIO: u8 = 8;
const TAG_VIDEO: u8 = 9;
const TAG_META: u8 = 18;
const FLAG_AUDIO: u8 = 4;
const FLAG_VIDEO: u8 = 1;
/// How many tags an FLV may have before the file is treated as damaged.
const TAG_LIMIT: usize = 1 << 24;

const AUDIO_CODECS: [&str; 16] = [
    "pcm",
    "adpcm",
    "mp3",
    "pcm_le",
    "nellymoser16",
    "nellymoser8",
    "nellymoser",
    "g711a",
    "g711m",
    "audio9",
    "aac",
    "speex",
    "audio12",
    "audio13",
    "mp3",
    "audio15",
];

const VIDEO_CODECS: [&str; 16] = [
    "video0", "jpeg", "h263", "screen", "vp6", "vp6alpha", "screen2", "avc", "video8", "video9",
    "video10", "video11", "video12", "video13", "video14", "video15",
];

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    head.starts_with(b"FLV\x01").then_some(Format::Flv)
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < HEADER_SIZE as u64 {
        return Err(Error::Damaged(format!(
            "the file is {length} bytes, too short for the {HEADER_SIZE}-byte FLV header"
        )));
    }
    let mut header = [0u8; HEADER_SIZE];
    file.seek(SeekFrom::Start(0))?;
    file.read_exact(&mut header)?;
    if &header[..3] != b"FLV" || header[3] != 1 {
        return Err(Error::Damaged(
            "this is not an FLV version 1 file".to_string(),
        ));
    }
    if header[4] & 0xFA != 0 {
        return Err(Error::Damaged(format!(
            "the FLV header carries the reserved flags {:#04x}",
            header[4]
        )));
    }
    if be_u32(&header, 5) != 9 {
        return Err(Error::Damaged(format!(
            "the FLV data offset is {}, not 9",
            be_u32(&header, 5)
        )));
    }
    if be_u32(&header, 9) != 0 {
        return Err(Error::Damaged(
            "the FLV header's previous-tag size is not zero".to_string(),
        ));
    }

    let mut order = Vec::new();
    let mut audio = Vec::new();
    let mut video = Vec::new();
    let mut at = HEADER_SIZE as u64;
    while at < length {
        if length - at < TAG_HEADER_SIZE {
            return Err(Error::Damaged(format!(
                "an FLV tag header at {at} is cut short by the end of the file"
            )));
        }
        let mut tag_header = [0u8; TAG_HEADER_SIZE as usize];
        file.seek(SeekFrom::Start(at))?;
        file.read_exact(&mut tag_header)?;
        let kind = tag_header[0];
        let body_size = u64::from(be_u24(&tag_header, 1));
        if body_size == 0 {
            return Err(Error::Damaged(format!(
                "the FLV tag at {at} has an empty body"
            )));
        }
        if be_u24(&tag_header, 8) != 0 {
            return Err(Error::Damaged(format!(
                "the FLV tag at {at} has a non-zero stream id"
            )));
        }
        let total = TAG_HEADER_SIZE
            .checked_add(body_size)
            .and_then(|value| value.checked_add(4))
            .ok_or_else(|| Error::Damaged(format!("the FLV tag at {at} overflows")))?;
        let end = at
            .checked_add(total)
            .ok_or_else(|| Error::Damaged(format!("the FLV tag at {at} overflows the file")))?;
        if end > length {
            return Err(Error::Damaged(format!(
                "the FLV tag at {at} needs {total} bytes, past the end of the {length}-byte file"
            )));
        }
        file.seek(SeekFrom::Start(at + TAG_HEADER_SIZE + body_size))?;
        let mut previous = [0u8; 4];
        file.read_exact(&mut previous)?;
        let previous = u32::from_be_bytes(previous);
        let expected = u32::try_from(TAG_HEADER_SIZE + body_size)
            .map_err(|_| Error::Damaged(format!("the FLV tag at {at} is too large to measure")))?;
        if previous != expected {
            return Err(Error::Damaged(format!(
                "the FLV tag at {at} says the previous tag was {previous} bytes, not {expected}"
            )));
        }

        match kind {
            TAG_META => {}
            TAG_AUDIO | TAG_VIDEO => {
                if audio.len() + video.len() >= TAG_LIMIT {
                    return Err(Error::Damaged(
                        "the FLV holds more tags than this reader will index".to_string(),
                    ));
                }
                file.seek(SeekFrom::Start(at + TAG_HEADER_SIZE))?;
                let mut first = [0u8; 1];
                file.read_exact(&mut first)?;
                let tag = Tag {
                    offset: at,
                    body_size,
                    total,
                    first: first[0],
                };
                if kind == TAG_AUDIO {
                    audio.push(tag);
                } else {
                    video.push(tag);
                }
                if !order.contains(&kind) {
                    order.push(kind);
                }
            }
            other => {
                return Err(Error::Damaged(format!(
                    "the FLV tag at {at} has the unknown type {other}"
                )));
            }
        }
        at = end;
    }

    if audio.is_empty() && video.is_empty() {
        return Err(Error::Damaged(
            "the FLV holds no audio or video tags".to_string(),
        ));
    }

    let stem = path
        .file_stem()
        .and_then(|stem| stem.to_str())
        .filter(|stem| !stem.is_empty())
        .unwrap_or("stream");

    let mut members = Vec::new();
    if audio.is_empty() || video.is_empty() {
        // One kind of stream: concatenate the raw payloads, skipping the codec byte at the front of
        // each tag.
        let (kind, list) = if video.is_empty() {
            (TAG_AUDIO, &audio)
        } else {
            (TAG_VIDEO, &video)
        };
        let subtype = match kind {
            TAG_AUDIO => list[0].first >> 4,
            _ => list[0].first & 0x0F,
        };
        if list.iter().any(|tag| match kind {
            TAG_AUDIO => tag.first >> 4 != subtype,
            _ => tag.first & 0x0F != subtype,
        }) {
            return Err(Error::Damaged(
                "an FLV with one stream type changes codec between tags".to_string(),
            ));
        }
        let codec = match kind {
            TAG_AUDIO => AUDIO_CODECS[usize::from(subtype)],
            _ => VIDEO_CODECS[usize::from(subtype)],
        };
        let segments: Vec<(u64, u64)> = list
            .iter()
            .map(|tag| (tag.offset + TAG_HEADER_SIZE + 1, tag.body_size - 1))
            .collect();
        let size = segments.iter().map(|(_, len)| *len).sum::<u64>();
        members.push(Member {
            name: format!("{stem}.{codec}"),
            size,
            header: None,
            segments,
        });
    } else {
        // Both kinds: one FLV per stream, preserving the order in which the streams first appear.
        for kind in order {
            let list = if kind == TAG_AUDIO { &audio } else { &video };
            let mut mini_header = header;
            mini_header[4] = if kind == TAG_AUDIO {
                FLAG_AUDIO
            } else {
                FLAG_VIDEO
            };
            let segments: Vec<(u64, u64)> =
                list.iter().map(|tag| (tag.offset, tag.total)).collect();
            let size = HEADER_SIZE as u64 + segments.iter().map(|(_, len)| *len).sum::<u64>();
            let suffix = if kind == TAG_AUDIO { "audio" } else { "video" };
            members.push(Member {
                name: format!("{stem}.{suffix}.flv"),
                size,
                header: Some(mini_header),
                segments,
            });
        }
    }

    let entries = members
        .iter()
        .enumerate()
        .map(|(index, member)| Entry {
            index,
            name: member.name.clone(),
            is_directory: false,
            size: member.size,
            compressed: member.size,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified: None,
            attributes: 0,
        })
        .collect();

    Ok(Box::new(Flv {
        file,
        length,
        entries,
        members,
    }))
}

struct Tag {
    offset: u64,
    body_size: u64,
    total: u64,
    first: u8,
}

struct Member {
    name: String,
    size: u64,
    header: Option<[u8; HEADER_SIZE]>,
    segments: Vec<(u64, u64)>,
}

struct Flv {
    file: File,
    length: u64,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for Flv {
    fn format(&self) -> Format {
        Format::Flv
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let size = self
            .members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this FLV")))?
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

impl Flv {
    fn copy(&mut self, index: usize, offset: u64, len: u64, out: &mut dyn Write) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no entry {index} in this FLV")))?;
        if offset >= member.size || len == 0 {
            return Ok(());
        }
        let stop = offset.saturating_add(len).min(member.size);
        let mut position = 0u64;
        let mut buffer = vec![0u8; 64 * 1024];

        if let Some(header) = &member.header {
            let header_end = HEADER_SIZE as u64;
            if offset < header_end && position == 0 {
                let from = usize::try_from(offset.min(header_end)).expect("bounded");
                let to = usize::try_from(stop.min(header_end)).expect("bounded");
                if from < to {
                    out.write_all(&header[from..to])?;
                }
            }
            position = header_end;
        }

        for &(file_offset, segment_len) in &member.segments {
            let segment_start = position;
            let segment_end = position.saturating_add(segment_len);
            position = segment_end;
            if segment_len == 0 || segment_end <= offset {
                continue;
            }
            if segment_start >= stop {
                break;
            }
            let from = offset.saturating_sub(segment_start);
            let to = (stop.min(segment_end)) - segment_start;
            let length = to - from;
            let file_at = file_offset.checked_add(from).ok_or_else(|| {
                Error::Damaged("an FLV member segment offset overflows".to_string())
            })?;
            if file_at
                .checked_add(length)
                .is_none_or(|end| end > self.length)
            {
                return Err(Error::Damaged(
                    "an FLV member segment runs past the end of the file".to_string(),
                ));
            }
            let mut remaining = length;
            let mut read_at = file_at;
            while remaining > 0 {
                let want = usize::try_from(remaining.min(buffer.len() as u64)).expect("bounded");
                self.file.seek(SeekFrom::Start(read_at))?;
                self.file.read_exact(&mut buffer[..want]).map_err(|error| {
                    Error::Damaged(format!("an FLV tag could not be read: {error}"))
                })?;
                out.write_all(&buffer[..want])?;
                read_at += want as u64;
                remaining -= want as u64;
            }
        }
        Ok(())
    }
}

fn be_u24(bytes: &[u8], offset: usize) -> u32 {
    (u32::from(bytes[offset]) << 16)
        | (u32::from(bytes[offset + 1]) << 8)
        | u32::from(bytes[offset + 2])
}

fn be_u32(bytes: &[u8], offset: usize) -> u32 {
    u32::from_be_bytes([
        bytes[offset],
        bytes[offset + 1],
        bytes[offset + 2],
        bytes[offset + 3],
    ])
}
