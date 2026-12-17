//! Intel HEX and Base64 text containers.
//!
//! **Intel HEX** is a sequence of checksummed `:LLAAAATT...CC` records. Extended linear (`04`) and
//! extended segment (`02`) records set the high part of the address; data records (`00`) write
//! bytes; start-address records (`03`, `05`) are parsed and ignored; `01` ends the file. The reader
//! produces one binary member covering the written address range from the lowest to the highest
//! address, with gaps zero-filled. Later records overwrite earlier ones when they overlap.
//!
//! **Base64** is the decoded contents of a Base64 text file. Whitespace (space, tab, CR and LF) is
//! ignored, padding is validated strictly, and the decoded bytes become one member named after the
//! file (`name.b64` becomes `name`). The signature only accepts text that is completely valid
//! Base64 and applies a prose heuristic, so ordinary text is not mistaken for an encoded file.

use std::fs;
use std::io::Write;
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The detector's shared head window: a head this long may be a prefix of a larger file whose last
/// line or Base64 group is cut off.
const DETECT_HEAD: usize = 0x8008;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    if looks_ihex(head) {
        Some(Format::IHex)
    } else if looks_base64(head) {
        Some(Format::Base64)
    } else {
        None
    }
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let bytes = fs::read(path)?;
    if bytes.first() == Some(&b':') {
        open_ihex(path, &bytes)
    } else {
        open_base64(path, &bytes)
    }
}

// ---------------------------------------------------------------------------------------------
// Intel HEX
// ---------------------------------------------------------------------------------------------

struct Record {
    addr: u16,
    kind: u8,
    data: Vec<u8>,
}

fn parse_record(line: &[u8]) -> std::result::Result<Record, String> {
    if line.first() != Some(&b':') {
        return Err("the record does not start with ':'".to_string());
    }
    let body = &line[1..];
    if body.len() < 10 || body.len() % 2 != 0 {
        return Err("the record is truncated or has an odd number of hex digits".to_string());
    }
    let mut bytes = Vec::with_capacity(body.len() / 2);
    for pair in body.chunks_exact(2) {
        let high = hex_digit(pair[0])
            .ok_or_else(|| "the record contains a non-hex character".to_string())?;
        let low = hex_digit(pair[1])
            .ok_or_else(|| "the record contains a non-hex character".to_string())?;
        bytes.push((high << 4) | low);
    }
    let count = usize::from(bytes[0]);
    if bytes.len() != count + 5 {
        return Err(format!(
            "the length byte says {count} data bytes but the record carries {}",
            bytes.len().saturating_sub(5)
        ));
    }
    let sum = bytes.iter().map(|byte| u32::from(*byte)).sum::<u32>();
    if sum & 0xFF != 0 {
        return Err(format!(
            "the checksum is wrong (sum ends {:#04x})",
            sum & 0xFF
        ));
    }
    Ok(Record {
        addr: u16::from_be_bytes([bytes[1], bytes[2]]),
        kind: bytes[3],
        data: bytes[4..4 + count].to_vec(),
    })
}

fn validate_record(record: &Record) -> std::result::Result<(), String> {
    match record.kind {
        0 if record.data.is_empty() => Err("a data record has no bytes".to_string()),
        0 => Ok(()),
        1 if !record.data.is_empty() || record.addr != 0 => {
            Err("the EOF record carries data or an address".to_string())
        }
        1 => Ok(()),
        2 | 4 if record.data.len() != 2 || record.addr != 0 => {
            Err("an extended-address record must hold two bytes at address zero".to_string())
        }
        2 | 4 => Ok(()),
        3 | 5 if record.data.len() != 4 || record.addr != 0 => {
            Err("a start-address record must hold four bytes at address zero".to_string())
        }
        3 | 5 => Ok(()),
        other => Err(format!("unknown Intel HEX record type {other}")),
    }
}

fn looks_ihex(head: &[u8]) -> bool {
    if !head.starts_with(b":") {
        return false;
    }
    let possibly_truncated = head.len() >= DETECT_HEAD;
    let mut at = 0usize;
    let mut data_seen = 0usize;
    while at < head.len() {
        while at < head.len() && matches!(head[at], b'\r' | b'\n') {
            at += 1;
        }
        if at >= head.len() {
            break;
        }
        let start = at;
        while at < head.len() && !matches!(head[at], b'\r' | b'\n') {
            at += 1;
        }
        let terminated = at < head.len();
        let line = &head[start..at];
        match parse_record(line).and_then(|record| validate_record(&record).map(|()| record)) {
            Ok(record) => {
                if record.kind == 1 {
                    if head[at..]
                        .iter()
                        .any(|byte| !matches!(byte, b'\r' | b'\n' | b' ' | b'\t'))
                    {
                        return false;
                    }
                    return data_seen > 0;
                }
                if record.kind == 0 {
                    data_seen += 1;
                }
            }
            Err(_) => {
                if !terminated && possibly_truncated {
                    break;
                }
                return false;
            }
        }
    }
    possibly_truncated && data_seen > 0
}

fn open_ihex(path: &Path, bytes: &[u8]) -> Result<Box<dyn Archive>> {
    let mut segments = Segments::default();
    let mut base = 0u32;
    let mut data_records = 0usize;
    let mut eof = false;
    let mut at = 0usize;
    let mut line_number = 0usize;

    while at < bytes.len() {
        while at < bytes.len() && matches!(bytes[at], b'\r' | b'\n') {
            at += 1;
        }
        if at >= bytes.len() {
            break;
        }
        let start = at;
        while at < bytes.len() && !matches!(bytes[at], b'\r' | b'\n') {
            at += 1;
        }
        let line = &bytes[start..at];
        line_number += 1;
        let record = parse_record(line)
            .map_err(|reason| Error::Damaged(format!("Intel HEX line {line_number}: {reason}")))?;
        validate_record(&record)
            .map_err(|reason| Error::Damaged(format!("Intel HEX line {line_number}: {reason}")))?;

        match record.kind {
            0 => {
                let address = u64::from(base) + u64::from(record.addr);
                let end = address + record.data.len() as u64;
                if end > 1u64 << 32 {
                    return Err(Error::Damaged(format!(
                        "Intel HEX line {line_number} writes past the 32-bit address space"
                    )));
                }
                segments.add(address, record.data);
                data_records += 1;
            }
            1 => {
                eof = true;
                if bytes[at..]
                    .iter()
                    .any(|byte| !matches!(byte, b'\r' | b'\n' | b' ' | b'\t'))
                {
                    return Err(Error::Damaged(
                        "Intel HEX has data after its EOF record".to_string(),
                    ));
                }
                break;
            }
            2 => {
                base = u32::from(u16::from_be_bytes([record.data[0], record.data[1]])) << 4;
            }
            4 => {
                base = u32::from(u16::from_be_bytes([record.data[0], record.data[1]])) << 16;
            }
            3 | 5 => {}
            _ => unreachable!("validated above"),
        }
    }

    if !eof {
        return Err(Error::Damaged(
            "Intel HEX ends without an EOF record".to_string(),
        ));
    }
    if data_records == 0 {
        return Err(Error::Damaged(
            "Intel HEX holds no data records".to_string(),
        ));
    }
    let (base, span) = segments.bounds();
    let stem = path
        .file_stem()
        .and_then(|stem| stem.to_str())
        .filter(|stem| !stem.is_empty())
        .unwrap_or("firmware");
    let entry = Entry {
        index: 0,
        name: format!("{stem}.bin"),
        is_directory: false,
        size: span,
        compressed: bytes.len() as u64,
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: None,
        attributes: 0,
    };
    Ok(Box::new(Text {
        format: Format::IHex,
        entries: vec![entry],
        content: Content::Segments {
            base,
            span,
            segments: segments.segments,
        },
    }))
}

fn hex_digit(byte: u8) -> Option<u8> {
    match byte {
        b'0'..=b'9' => Some(byte - b'0'),
        b'a'..=b'f' => Some(byte - b'a' + 10),
        b'A'..=b'F' => Some(byte - b'A' + 10),
        _ => None,
    }
}

struct Segment {
    start: u64,
    data: Vec<u8>,
}

#[derive(Default)]
struct Segments {
    segments: Vec<Segment>,
}

impl Segments {
    fn add(&mut self, start: u64, data: Vec<u8>) {
        if data.is_empty() {
            return;
        }
        let end = start + data.len() as u64;
        if let Some(last) = self.segments.last() {
            let last_end = last.start + last.data.len() as u64;
            if start == last_end {
                if let Some(last) = self.segments.last_mut() {
                    last.data.extend_from_slice(&data);
                }
                return;
            }
            if start > last_end {
                self.segments.push(Segment { start, data });
                return;
            }
        } else {
            self.segments.push(Segment { start, data });
            return;
        }

        // Out-of-order or overlapping record: clip existing segments around it and let the new
        // record win, as a later write to the same address does.
        let mut rebuilt = Vec::with_capacity(self.segments.len() + 1);
        for segment in self.segments.drain(..) {
            let segment_start = segment.start;
            let segment_end = segment_start + segment.data.len() as u64;
            if segment_end <= start || segment_start >= end {
                rebuilt.push(segment);
                continue;
            }
            if segment_start < start {
                let keep = (start - segment_start) as usize;
                rebuilt.push(Segment {
                    start: segment_start,
                    data: segment.data[..keep].to_vec(),
                });
            }
            if segment_end > end {
                let cut = (end - segment_start) as usize;
                rebuilt.push(Segment {
                    start: end,
                    data: segment.data[cut..].to_vec(),
                });
            }
        }
        rebuilt.push(Segment { start, data });
        rebuilt.sort_by_key(|segment| segment.start);
        self.segments = rebuilt;
    }

    fn bounds(&self) -> (u64, u64) {
        let first = self
            .segments
            .first()
            .map(|segment| segment.start)
            .unwrap_or(0);
        let last = self
            .segments
            .iter()
            .map(|segment| segment.start + segment.data.len() as u64)
            .max()
            .unwrap_or(first);
        (first, last.saturating_sub(first))
    }
}

// ---------------------------------------------------------------------------------------------
// Base64
// ---------------------------------------------------------------------------------------------

fn b64_value(byte: u8) -> Option<u8> {
    match byte {
        b'A'..=b'Z' => Some(byte - b'A'),
        b'a'..=b'z' => Some(byte - b'a' + 26),
        b'0'..=b'9' => Some(byte - b'0' + 52),
        b'+' => Some(62),
        b'/' => Some(63),
        _ => None,
    }
}

fn b64_tail_canonical(data: &[u8]) -> bool {
    match data.len() % 4 {
        0 => true,
        1 => false,
        2 => b64_value(data[data.len() - 1]).is_some_and(|value| value & 0x0F == 0),
        3 => b64_value(data[data.len() - 1]).is_some_and(|value| value & 0x03 == 0),
        _ => unreachable!(),
    }
}

fn looks_base64(head: &[u8]) -> bool {
    if head.is_empty() || head[0].is_ascii_whitespace() {
        return false;
    }
    let possibly_truncated = head.len() >= DETECT_HEAD;
    let mut chars = Vec::with_capacity(head.len());
    let mut count = 0usize;
    let mut first_space = None;
    let mut pad_seen = false;
    let mut pad = 0usize;

    for &byte in head {
        match byte {
            b' ' | b'\t' | b'\r' | b'\n' => {
                if byte == b' ' && first_space.is_none() {
                    first_space = Some(count);
                }
            }
            b'=' => {
                pad_seen = true;
                pad += 1;
                if pad > 2 {
                    return false;
                }
                chars.push(byte);
                count += 1;
            }
            _ => {
                if pad_seen || b64_value(byte).is_none() {
                    return false;
                }
                chars.push(byte);
                count += 1;
            }
        }
    }

    // Prose normally has a short first word and then a space; real Base64 lines do not.
    if let Some(space_at) = first_space {
        if space_at > 0 && space_at < 20 {
            return false;
        }
    }
    if chars.len() < 4 {
        return false;
    }
    let data_len = chars.len() - pad;
    if data_len == 0 {
        return false;
    }
    let data = &chars[..data_len];
    let has_mixed_case = data.iter().any(|byte| byte.is_ascii_lowercase())
        && data.iter().any(|byte| byte.is_ascii_uppercase());
    let has_special = data
        .iter()
        .any(|byte| byte.is_ascii_digit() || *byte == b'+' || *byte == b'/');
    if pad == 0 && !has_mixed_case && !has_special {
        return false;
    }

    if pad > 0 {
        if chars.len() % 4 != 0 {
            return false;
        }
        let remainder = data_len % 4;
        if (pad == 1 && remainder != 3) || (pad == 2 && remainder != 2) {
            return false;
        }
        return b64_tail_canonical(data);
    }
    if possibly_truncated {
        return true;
    }
    b64_tail_canonical(data)
}

fn decode_base64(bytes: &[u8]) -> std::result::Result<Vec<u8>, String> {
    let mut chars = Vec::with_capacity(bytes.len());
    for &byte in bytes {
        match byte {
            b' ' | b'\t' | b'\r' | b'\n' => {}
            _ => chars.push(byte),
        }
    }
    if chars.is_empty() {
        return Err("the file is empty".to_string());
    }
    let first_pad = chars.iter().position(|byte| *byte == b'=');
    let data_len = first_pad.unwrap_or(chars.len());
    if data_len == 0 {
        return Err("there is no Base64 data before the padding".to_string());
    }
    for (index, &byte) in chars[..data_len].iter().enumerate() {
        if b64_value(byte).is_none() {
            return Err(format!(
                "the character {:#04x} at position {index} is not Base64",
                byte
            ));
        }
    }
    let pad = chars.len() - data_len;
    if pad > 2 {
        return Err("there are more than two '=' padding characters".to_string());
    }
    if chars[data_len..].iter().any(|byte| *byte != b'=') {
        return Err("a character follows the Base64 padding".to_string());
    }
    if pad > 0 {
        if chars.len() % 4 != 0 {
            return Err("the padded Base64 length is not a multiple of 4".to_string());
        }
        let remainder = data_len % 4;
        if (pad == 1 && remainder != 3) || (pad == 2 && remainder != 2) {
            return Err("the Base64 padding does not fit its final group".to_string());
        }
    } else if data_len % 4 == 1 {
        return Err("the Base64 data ends with an incomplete group".to_string());
    }
    if !b64_tail_canonical(&chars[..data_len]) {
        return Err("the Base64 data ends with non-zero unused bits".to_string());
    }

    let mut values = Vec::with_capacity(data_len);
    for &byte in &chars[..data_len] {
        values.push(b64_value(byte).unwrap_or(0));
    }
    let mut out = Vec::with_capacity(data_len / 4 * 3 + 2);
    let mut index = 0usize;
    while index + 4 <= values.len() {
        let value = (u32::from(values[index]) << 18)
            | (u32::from(values[index + 1]) << 12)
            | (u32::from(values[index + 2]) << 6)
            | u32::from(values[index + 3]);
        out.push((value >> 16) as u8);
        out.push((value >> 8) as u8);
        out.push((value & 0xFF) as u8);
        index += 4;
    }
    match values.len() - index {
        0 => {}
        2 => {
            let value = (u32::from(values[index]) << 18) | (u32::from(values[index + 1]) << 12);
            out.push((value >> 16) as u8);
        }
        3 => {
            let value = (u32::from(values[index]) << 18)
                | (u32::from(values[index + 1]) << 12)
                | (u32::from(values[index + 2]) << 6);
            out.push((value >> 16) as u8);
            out.push((value >> 8) as u8);
        }
        _ => return Err("the Base64 data ends with an incomplete group".to_string()),
    }
    Ok(out)
}

fn open_base64(path: &Path, bytes: &[u8]) -> Result<Box<dyn Archive>> {
    let decoded =
        decode_base64(bytes).map_err(|reason| Error::Damaged(format!("Base64: {reason}")))?;
    let name = path
        .file_name()
        .and_then(|name| name.to_str())
        .unwrap_or("data");
    let lower = name.to_ascii_lowercase();
    let name = if lower.ends_with(".base64") {
        &name[..name.len() - 7]
    } else if lower.ends_with(".b64") {
        &name[..name.len() - 4]
    } else {
        name
    };
    let name = if name.is_empty() { "data" } else { name };
    let size = decoded.len() as u64;
    let entry = Entry {
        index: 0,
        name: name.to_string(),
        is_directory: false,
        size,
        compressed: bytes.len() as u64,
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: None,
        attributes: 0,
    };
    Ok(Box::new(Text {
        format: Format::Base64,
        entries: vec![entry],
        content: Content::Bytes(decoded),
    }))
}

// ---------------------------------------------------------------------------------------------
// The opened archive
// ---------------------------------------------------------------------------------------------

enum Content {
    Segments {
        base: u64,
        span: u64,
        segments: Vec<Segment>,
    },
    Bytes(Vec<u8>),
}

impl Content {
    fn size(&self) -> u64 {
        match self {
            Self::Segments { span, .. } => *span,
            Self::Bytes(bytes) => bytes.len() as u64,
        }
    }
}

struct Text {
    format: Format,
    entries: Vec<Entry>,
    content: Content,
}

impl Archive for Text {
    fn format(&self) -> Format {
        self.format.clone()
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let size = self.content.size();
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

impl Text {
    fn copy(&mut self, index: usize, offset: u64, len: u64, out: &mut dyn Write) -> Result<()> {
        if index != 0 {
            return Err(Error::Other(format!(
                "there is no entry {index} in this archive"
            )));
        }
        let size = self.content.size();
        if offset >= size || len == 0 {
            return Ok(());
        }
        let stop = offset.saturating_add(len).min(size);
        match &self.content {
            Content::Bytes(bytes) => {
                let from = usize::try_from(offset).map_err(|_| {
                    Error::Damaged("the Base64 member is too large to address".to_string())
                })?;
                let to = usize::try_from(stop).map_err(|_| {
                    Error::Damaged("the Base64 member is too large to address".to_string())
                })?;
                out.write_all(&bytes[from..to])?;
            }
            Content::Segments { base, segments, .. } => {
                let zero = vec![0u8; 64 * 1024];
                let mut at = offset;
                for segment in segments {
                    if at >= stop {
                        break;
                    }
                    let segment_start = segment.start - base;
                    let segment_end = segment_start + segment.data.len() as u64;
                    if segment_end <= at {
                        continue;
                    }
                    if at < segment_start {
                        let gap_end = segment_start.min(stop);
                        write_zeros(out, gap_end - at, &zero)?;
                        at = gap_end;
                        if at >= stop {
                            break;
                        }
                    }
                    if at < segment_end {
                        let from = (at - segment_start) as usize;
                        let to = (stop.min(segment_end) - segment_start) as usize;
                        out.write_all(&segment.data[from..to])?;
                        at = stop.min(segment_end);
                    }
                }
                if at < stop {
                    write_zeros(out, stop - at, &zero)?;
                }
            }
        }
        Ok(())
    }
}

fn write_zeros(out: &mut dyn Write, mut count: u64, zero: &[u8]) -> Result<()> {
    while count > 0 {
        let take = usize::try_from(count.min(zero.len() as u64)).expect("bounded");
        out.write_all(&zero[..take])?;
        count -= take as u64;
    }
    Ok(())
}
