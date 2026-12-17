//! Ren'Py RPA archives.
//!
//! Supported header variants are `RPA-2.0` (offset only), `RPA-3.0`/`RPA-3.1` (offset and XOR
//! key), `RPA-3.2` (offset and one or more subkeys, with an extra header field before them),
//! `RPA-4.0` (the 3.0 layout under another marker), and `ALT-1.0` (the swapped key/offset header
//! from an early Ren'Py alternative). The header points at a zlib stream at the end of the
//! archive; decompressing it yields a Python pickle dictionary mapping member paths to lists
//! of `(offset, length)` or `(offset, length, prefix)` tuples. For versions with a key, offsets and
//! lengths in the index are XORed with that key (all listed subkeys XORed together).
//!
//! Legacy `RPA-1.0` archives have no header: the index lives in a `.rpi` file as a direct zlib
//! stream containing the same pickled dictionary, and the member bytes live in the sibling `.rpa`
//! file with offsets relative to that data file's start. Opening the `.rpi` exposes the archive
//! backed by its companion `.rpa`.
//!
//! Pickles are decoded in-process by a restricted parser that only builds primitive values
//! (dictionaries, lists, tuples, integers, strings and bytes). The single global it accepts is
//! `_codecs.encode`/`codecs.encode`, which Python 2-style protocol 2 pickles use to represent
//! `bytes`; everything else and all persistent/extension machinery are refused. Prefix bytes in a
//! triple are literal inline bytes prepended to the member's file data, matching Ren'Py's loader.
//! Members are uncompressed ([`Method::Store`]) and can be extracted or read by range directly
//! from the archive file.

use std::collections::HashMap;
use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};

use flate2::read::ZlibDecoder;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The largest header line accepted before giving up on finding its newline.
const MAX_HEADER_LINE: usize = 4096;
/// Limits that keep a damaged or hostile index from asking for unbounded memory.
const MAX_COMPRESSED_INDEX: u64 = 256 * 1024 * 1024;
const MAX_INDEX: u64 = 256 * 1024 * 1024;
const MAX_ENTRIES: usize = 2_000_000;
const MAX_SEGMENTS: usize = 8_000_000;
const MAX_PATH: usize = 1 << 20;
const MAX_PREFIX: usize = 16 * 1024 * 1024;
const CHUNK: usize = 64 * 1024;

struct Header {
    offset: u64,
    key: Option<u64>,
    alternate_key: Option<u64>,
}

/// The format this path and head name, if any.
///
/// Detection requires a complete, parseable header line with the hexadecimal offset and key
/// fields intact, so ordinary text that merely starts with `RPA-3.0 ` is not claimed. A legacy
/// `RPA-1.0` index is named by its `.rpi` extension and its leading zlib stream.
pub fn signature(path: &Path, head: &[u8]) -> Option<Format> {
    if is_rpi_path(path) && looks_like_zlib(head) {
        return Some(Format::RenpyRpa);
    }
    let line = header_line(head)?;
    parse_header_line(line).ok().map(|_| Format::RenpyRpa)
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();

    let mut head = vec![0u8; MAX_HEADER_LINE];
    let got = file.read(&mut head)?;
    head.truncate(got);

    let textual_header = head.starts_with(b"RPA-") || head.starts_with(b"ALT-");
    if !textual_header && (is_rpi_path(path) || looks_like_zlib(&head)) {
        return open_rpa1(path, &mut file, file_len);
    }

    let Some(newline) = head.iter().position(|byte| *byte == b'\n') else {
        return Err(Error::Damaged(
            "the Ren'Py RPA header line is truncated".to_string(),
        ));
    };
    let header = parse_header_line(&head[..newline])?;

    if header.offset >= file_len {
        return Err(Error::Damaged(format!(
            "the Ren'Py RPA index offset {} lies outside the file",
            header.offset
        )));
    }
    let compressed_len = file_len - header.offset;
    if compressed_len > MAX_COMPRESSED_INDEX {
        return Err(Error::Damaged(
            "the Ren'Py RPA compressed index is too large".to_string(),
        ));
    }
    file.seek(SeekFrom::Start(header.offset))?;
    let mut compressed = vec![0u8; compressed_len as usize];
    read_exact_damaged(
        &mut file,
        &mut compressed,
        "the Ren'Py RPA index is truncated",
    )?;
    let index = decompress_index(&compressed)?;
    let root = parse_pickle(&index)?;
    let (entries, members) = match build_entries(
        root.clone(),
        Header {
            offset: header.offset,
            key: header.key,
            alternate_key: None,
        },
        file_len,
    ) {
        Ok(parsed) => parsed,
        Err(primary_error) => {
            let Some(alternate) = header.alternate_key else {
                return Err(primary_error);
            };
            match build_entries(
                root,
                Header {
                    offset: header.offset,
                    key: Some(alternate),
                    alternate_key: None,
                },
                file_len,
            ) {
                Ok(parsed) => parsed,
                Err(_) => return Err(primary_error),
            }
        }
    };

    Ok(Box::new(RenpyArchive {
        file,
        entries,
        members,
    }))
}

fn open_rpa1(path: &Path, file: &mut File, file_len: u64) -> Result<Box<dyn Archive>> {
    if file_len > MAX_COMPRESSED_INDEX {
        return Err(Error::Damaged(
            "the Ren'Py RPA-1.0 index is too large".to_string(),
        ));
    }
    let compressed_len = usize::try_from(file_len)
        .map_err(|_| Error::Damaged("the Ren'Py RPA-1.0 index is too large".to_string()))?;
    let mut compressed = vec![0u8; compressed_len];
    file.seek(SeekFrom::Start(0))?;
    read_exact_damaged(file, &mut compressed, "the Ren'Py RPA-1.0 index is truncated")?;
    let index = decompress_index(&compressed)?;
    let root = parse_pickle(&index)?;

    let data_file = open_rpa1_data(path)?;
    let data_len = data_file.metadata()?.len();
    let header = Header {
        offset: 0,
        key: None,
        alternate_key: None,
    };
    let (entries, members) = build_entries(root, header, data_len)?;
    Ok(Box::new(RenpyArchive {
        file: data_file,
        entries,
        members,
    }))
}

fn open_rpa1_data(path: &Path) -> Result<File> {
    let mut candidates: Vec<PathBuf> = vec![path.with_extension("rpa")];
    let upper = path.with_extension("RPA");
    if upper != candidates[0] {
        candidates.push(upper);
    }
    let mut missing = candidates
        .first()
        .cloned()
        .unwrap_or_else(|| path.to_path_buf());
    for candidate in candidates {
        match File::open(&candidate) {
            Ok(file) => return Ok(file),
            Err(error) if error.kind() == io::ErrorKind::NotFound => missing = candidate,
            Err(error) => return Err(Error::Io(error)),
        }
    }
    Err(damaged(format!(
        "the Ren'Py RPA-1.0 data file {} is missing",
        missing.display()
    )))
}

fn is_rpi_path(path: &Path) -> bool {
    path.extension()
        .and_then(|extension| extension.to_str())
        .is_some_and(|extension| extension.eq_ignore_ascii_case("rpi"))
}

fn looks_like_zlib(head: &[u8]) -> bool {
    if head.len() < 2 {
        return false;
    }
    let cmf = head[0];
    let flg = head[1];
    (cmf & 0x0f) == 8 && (cmf >> 4) <= 7 && (u16::from(cmf) << 8 | u16::from(flg)) % 31 == 0
}

fn header_line(head: &[u8]) -> Option<&[u8]> {
    let newline = head.iter().position(|byte| *byte == b'\n')?;
    Some(&head[..newline])
}

fn parse_header_line(line: &[u8]) -> Result<Header> {
    let line = line.strip_suffix(b"\r").unwrap_or(line);
    let tokens: Vec<&[u8]> = line
        .split(|byte| byte.is_ascii_whitespace())
        .filter(|token| !token.is_empty())
        .collect();
    let Some(first) = tokens.first().copied() else {
        return Err(Error::Damaged(
            "the Ren'Py RPA header line is empty".to_string(),
        ));
    };

    let key_start = match first {
        b"RPA-2.0" => {
            if tokens.len() < 2 {
                return Err(damaged("the RPA-2.0 header is missing its index offset"));
            }
            let offset = parse_hex_u64(tokens[1])
                .ok_or_else(|| damaged("the RPA-2.0 index offset is not valid hex"))?;
            return Ok(Header {
                offset,
                key: None,
                alternate_key: None,
            });
        }
        b"ALT-1.0" => {
            if tokens.len() < 3 {
                return Err(damaged("the ALT-1.0 header is missing its fields"));
            }
            let raw_key = parse_hex_u64(tokens[1])
                .ok_or_else(|| damaged("the ALT-1.0 key is not valid hex"))?;
            let offset = parse_hex_u64(tokens[2])
                .ok_or_else(|| damaged("the ALT-1.0 index offset is not valid hex"))?;
            return Ok(Header {
                offset,
                key: Some(raw_key ^ 0xDABE_8DF0),
                alternate_key: None,
            });
        }
        b"RPA-3.2" => {
            if tokens.len() < 3 {
                return Err(damaged("the RPA-3.2 header is missing its key"));
            }
            let offset = parse_hex_u64(tokens[1])
                .ok_or_else(|| damaged("the RPA-3.2 index offset is not valid hex"))?;
            let (key_tokens, alternate) = if tokens.len() >= 4 {
                (&tokens[3..], parse_hex_u64(tokens[2]))
            } else {
                (&tokens[2..], None)
            };
            let key = xor_hex_tokens(key_tokens)
                .ok_or_else(|| damaged("the RPA-3.2 key is not valid hex"))?;
            return Ok(Header {
                offset,
                key: Some(key),
                alternate_key: alternate,
            });
        }
        b"RPA-3.0" | b"RPA-3.1" | b"RPA-4.0" => 2usize,
        other if other.starts_with(b"RPA-") => {
            return Err(Error::Unsupported(format!(
                "Ren'Py RPA version {}",
                String::from_utf8_lossy(other)
            )));
        }
        _ => {
            return Err(damaged("the file does not start with a Ren'Py RPA header"));
        }
    };

    if tokens.len() <= key_start {
        return Err(damaged("the Ren'Py RPA header is missing its key"));
    }
    let offset = parse_hex_u64(tokens[1])
        .ok_or_else(|| damaged("the Ren'Py RPA index offset is not valid hex"))?;
    let key = xor_hex_tokens(&tokens[key_start..])
        .ok_or_else(|| damaged("the Ren'Py RPA key is not valid hex"))?;
    Ok(Header {
        offset,
        key: Some(key),
        alternate_key: None,
    })
}

fn parse_hex_u64(token: &[u8]) -> Option<u64> {
    let text = std::str::from_utf8(token).ok()?;
    let text = text
        .strip_prefix("0x")
        .or_else(|| text.strip_prefix("0X"))
        .unwrap_or(text);
    if text.is_empty() || !text.bytes().all(|byte| byte.is_ascii_hexdigit()) {
        return None;
    }
    u64::from_str_radix(text, 16).ok()
}

fn xor_hex_tokens(tokens: &[&[u8]]) -> Option<u64> {
    if tokens.is_empty() {
        return None;
    }
    let mut key = 0u64;
    for token in tokens {
        key ^= parse_hex_u64(token)?;
    }
    Some(key)
}

fn decompress_index(compressed: &[u8]) -> Result<Vec<u8>> {
    let mut decoder = ZlibDecoder::new(compressed);
    let mut out = Vec::new();
    (&mut decoder)
        .take(MAX_INDEX + 1)
        .read_to_end(&mut out)
        .map_err(|error| {
            Error::Damaged(format!(
                "the Ren'Py RPA index is not a valid zlib stream: {error}"
            ))
        })?;
    if out.len() as u64 > MAX_INDEX {
        return Err(Error::Damaged(
            "the Ren'Py RPA index decompresses to too many bytes".to_string(),
        ));
    }
    Ok(out)
}

// ---------------------------------------------------------------- index model

enum Segment {
    Inline(Vec<u8>),
    File { offset: u64, length: u64 },
}

impl Segment {
    fn len(&self) -> u64 {
        match self {
            Segment::Inline(bytes) => bytes.len() as u64,
            Segment::File { length, .. } => *length,
        }
    }
}

struct Member {
    segments: Vec<Segment>,
}

fn build_entries(
    root: Value,
    header: Header,
    file_len: u64,
) -> Result<(Vec<Entry>, Vec<Member>)> {
    let Value::Dict(pairs) = root else {
        return Err(damaged("the Ren'Py RPA index root is not a dictionary"));
    };
    if pairs.len() > MAX_ENTRIES {
        return Err(damaged("the Ren'Py RPA index has too many entries"));
    }

    let mut entries = Vec::with_capacity(pairs.len().min(1024));
    let mut members = Vec::with_capacity(pairs.len().min(1024));
    let mut segment_count = 0usize;
    for (path_value, parts_value) in pairs {
        let raw_path = value_to_path(&path_value)?;
        let name = normalize_path(&raw_path)?;
        let mut segments = Vec::new();
        parse_entry_value(
            &parts_value,
            &header,
            file_len,
            &name,
            &mut segments,
            &mut segment_count,
        )?;
        if segments.is_empty() {
            return Err(damaged(format!(
                "the Ren'Py RPA entry {name} has no data parts"
            )));
        }
        let mut size = 0u64;
        for segment in &segments {
            size = size
                .checked_add(segment.len())
                .ok_or_else(|| damaged(format!("the RPA entry {name} size overflows")))?;
        }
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
            attributes: 0,
        });
        members.push(Member { segments });
    }
    Ok((entries, members))
}

fn value_to_path(value: &Value) -> Result<String> {
    match value {
        Value::Str(text) => Ok(text.clone()),
        Value::Bytes(bytes) => match std::str::from_utf8(bytes) {
            Ok(text) => Ok(text.to_string()),
            Err(_) => Ok(bytes.iter().map(|byte| *byte as char).collect()),
        },
        _ => Err(damaged("an RPA index path is not a string or bytes")),
    }
}

fn normalize_path(raw: &str) -> Result<String> {
    let mut path = raw.replace('\\', "/");
    path = path.trim_start_matches('/').to_string();
    if path.is_empty() {
        return Err(damaged("the Ren'Py RPA index contains an empty path"));
    }
    if path.len() > MAX_PATH || path.contains('\0') {
        return Err(damaged("an RPA index path is invalid or too long"));
    }
    Ok(path)
}

fn parse_entry_value(
    value: &Value,
    header: &Header,
    file_len: u64,
    name: &str,
    segments: &mut Vec<Segment>,
    segment_count: &mut usize,
) -> Result<()> {
    let items = match value {
        Value::List(items) | Value::Tuple(items) => items,
        _ => {
            return Err(damaged(format!(
                "the RPA entry {name} does not contain a list of parts"
            )));
        }
    };
    if items.is_empty() {
        return Err(damaged(format!(
            "the RPA entry {name} does not contain any parts"
        )));
    }

    if is_single_part(items) {
        return append_part(
            items,
            header,
            file_len,
            name,
            segments,
            segment_count,
        );
    }

    for item in items {
        match item {
            Value::List(inner) | Value::Tuple(inner) => {
                if inner.is_empty() {
                    return Err(damaged(format!(
                        "the RPA entry {name} contains an empty part"
                    )));
                }
                append_part(inner, header, file_len, name, segments, segment_count)?;
            }
            Value::Bytes(_) | Value::Str(_) => {
                append_inline(item, name, segments, segment_count)?;
            }
            _ => {
                return Err(damaged(format!(
                    "the RPA entry {name} contains an invalid part"
                )));
            }
        }
    }
    Ok(())
}

fn is_single_part(items: &[Value]) -> bool {
    matches!(
        items,
        [Value::Int(_), Value::Int(_)]
            | [Value::Int(_), Value::Int(_), _]
            | [Value::Bytes(_)]
            | [Value::Str(_)]
    )
}

fn append_part(
    part: &[Value],
    header: &Header,
    file_len: u64,
    name: &str,
    segments: &mut Vec<Segment>,
    segment_count: &mut usize,
) -> Result<()> {
    match part {
        [only] => append_inline(only, name, segments, segment_count),
        [offset, length] => {
            let segment = file_segment(offset, length, header, file_len, name)?;
            push_segment(segments, segment, segment_count)
        }
        [offset, length, prefix] => {
            let segment = file_segment(offset, length, header, file_len, name)?;
            let prefix = prefix_bytes(prefix, name)?;
            if !prefix.is_empty() {
                push_segment(segments, Segment::Inline(prefix), segment_count)?;
            }
            push_segment(segments, segment, segment_count)
        }
        _ => Err(damaged(format!(
            "the RPA entry {name} contains an invalid part"
        ))),
    }
}

fn append_inline(
    value: &Value,
    name: &str,
    segments: &mut Vec<Segment>,
    segment_count: &mut usize,
) -> Result<()> {
    match value {
        Value::Bytes(bytes) => {
            if bytes.len() > MAX_PREFIX {
                return Err(damaged(format!(
                    "the RPA entry {name} has an oversized inline prefix"
                )));
            }
            push_segment(segments, Segment::Inline(bytes.clone()), segment_count)
        }
        Value::Str(text) => {
            let bytes = latin1_bytes(text, name)?;
            push_segment(segments, Segment::Inline(bytes), segment_count)
        }
        _ => Err(damaged(format!(
            "the RPA entry {name} has an invalid inline part"
        ))),
    }
}

fn prefix_bytes(value: &Value, name: &str) -> Result<Vec<u8>> {
    match value {
        Value::None | Value::Bool(false) => Ok(Vec::new()),
        Value::Bytes(bytes) => {
            if bytes.len() > MAX_PREFIX {
                return Err(damaged(format!(
                    "the RPA entry {name} has an oversized prefix"
                )));
            }
            Ok(bytes.clone())
        }
        Value::Str(text) => {
            if text.is_empty() {
                Ok(Vec::new())
            } else {
                latin1_bytes(text, name)
            }
        }
        _ => Err(damaged(format!(
            "the RPA entry {name} has an invalid prefix"
        ))),
    }
}

fn latin1_bytes(text: &str, name: &str) -> Result<Vec<u8>> {
    if text.chars().count() > MAX_PREFIX {
        return Err(damaged(format!(
            "the RPA entry {name} has an oversized prefix"
        )));
    }
    let mut out = Vec::with_capacity(text.len());
    for ch in text.chars() {
        let code = ch as u32;
        if code > 0xff {
            return Err(damaged(format!(
                "the RPA entry {name} prefix is not Latin-1 text"
            )));
        }
        out.push(code as u8);
    }
    Ok(out)
}

fn file_segment(
    raw_offset: &Value,
    raw_length: &Value,
    header: &Header,
    file_len: u64,
    name: &str,
) -> Result<Segment> {
    let mut offset = int_to_u64(raw_offset, name)?;
    let mut length = int_to_u64(raw_length, name)?;
    if let Some(key) = header.key {
        offset ^= key;
        length ^= key;
    }
    if offset > file_len || length > file_len - offset {
        return Err(damaged(format!(
            "the RPA entry {name} lies outside the archive"
        )));
    }
    Ok(Segment::File { offset, length })
}

fn int_to_u64(value: &Value, name: &str) -> Result<u64> {
    match value {
        Value::Int(number)
            if *number >= 0 && *number <= i128::from(u64::MAX) =>
        {
            Ok(*number as u64)
        }
        _ => Err(damaged(format!(
            "the RPA entry {name} has an invalid offset or length"
        ))),
    }
}

fn push_segment(
    segments: &mut Vec<Segment>,
    segment: Segment,
    segment_count: &mut usize,
) -> Result<()> {
    *segment_count = segment_count
        .checked_add(1)
        .ok_or_else(|| damaged("the Ren'Py RPA index has too many segments"))?;
    if *segment_count > MAX_SEGMENTS {
        return Err(damaged("the Ren'Py RPA index has too many segments"));
    }
    segments.push(segment);
    Ok(())
}

// ---------------------------------------------------------------- restricted pickle parser

#[derive(Clone, Debug, PartialEq)]
enum Value {
    None,
    Bool(bool),
    Int(i128),
    Bytes(Vec<u8>),
    Str(String),
    List(Vec<Value>),
    Tuple(Vec<Value>),
    Dict(Vec<(Value, Value)>),
    Global(String, String),
}

enum StackItem {
    Value(Value),
    Mark,
}

fn parse_pickle(data: &[u8]) -> Result<Value> {
    let mut cursor = 0usize;
    let mut stack: Vec<StackItem> = Vec::new();
    let mut memo: HashMap<u64, Value> = HashMap::new();
    let mut stopped = false;

    while !stopped {
        let op = read_u8(data, &mut cursor)?;
        match op {
            0x80 => {
                let protocol = read_u8(data, &mut cursor)?;
                if protocol > 5 {
                    return Err(Error::Unsupported(format!(
                        "pickle protocol {protocol}"
                    )));
                }
            }
            0x95 => {
                let frame = read_len(data, &mut cursor)?;
                if frame > (data.len() - cursor) as u64 {
                    return Err(damaged("the Ren'Py RPA pickle frame is truncated"));
                }
            }
            b'.' => {
                stopped = true;
            }
            b'(' => stack.push(StackItem::Mark),
            b'0' => {
                if stack.pop().is_none() {
                    return Err(damaged("the Ren'Py RPA pickle stack is empty"));
                }
            }
            b'1' => {
                pop_mark(&mut stack)?;
            }
            b'2' => match stack.last() {
                Some(StackItem::Value(value)) => {
                    let copy = value.clone();
                    stack.push(StackItem::Value(copy));
                }
                _ => return Err(damaged("the Ren'Py RPA pickle stack is invalid")),
            },
            b'N' => push_value(&mut stack, Value::None),
            0x88 => push_value(&mut stack, Value::Bool(true)),
            0x89 => push_value(&mut stack, Value::Bool(false)),
            b'I' => {
                let line = read_line(data, &mut cursor)?;
                let text = ascii(line, "the Ren'Py RPA pickle integer is invalid")?;
                let value = match text {
                    "00" => Value::Bool(false),
                    "01" => Value::Bool(true),
                    _ => Value::Int(parse_decimal_i128(text)?),
                };
                push_value(&mut stack, value);
            }
            b'J' => {
                let bytes = read_slice(data, &mut cursor, 4)?;
                let value = i32::from_le_bytes(bytes.try_into().unwrap_or([0; 4]));
                push_value(&mut stack, Value::Int(i128::from(value)));
            }
            b'K' => push_value(&mut stack, Value::Int(i128::from(read_u8(data, &mut cursor)?))),
            b'M' => {
                let bytes = read_slice(data, &mut cursor, 2)?;
                let value = u16::from_le_bytes(bytes.try_into().unwrap_or([0; 2]));
                push_value(&mut stack, Value::Int(i128::from(value)));
            }
            b'L' => {
                let line = read_line(data, &mut cursor)?;
                let text = ascii(line, "the Ren'Py RPA pickle long is invalid")?;
                let text = text
                    .strip_suffix('L')
                    .or_else(|| text.strip_suffix('l'))
                    .unwrap_or(text);
                push_value(&mut stack, Value::Int(parse_decimal_i128(text)?));
            }
            0x8a => {
                let length = read_u8(data, &mut cursor)? as usize;
                let bytes = read_slice(data, &mut cursor, length)?;
                push_value(&mut stack, parse_long_bytes(bytes)?);
            }
            0x8b => {
                let bytes = read_slice(data, &mut cursor, 4)?;
                let length = u32::from_le_bytes(bytes.try_into().unwrap_or([0; 4])) as usize;
                let bytes = read_slice(data, &mut cursor, length)?;
                push_value(&mut stack, parse_long_bytes(bytes)?);
            }
            b'S' => {
                let line = read_line(data, &mut cursor)?;
                push_value(&mut stack, Value::Bytes(parse_string_repr(line)?));
            }
            b'V' => {
                let line = read_line(data, &mut cursor)?;
                push_value(&mut stack, Value::Str(decode_raw_unicode_escape(line)?));
            }
            b'U' => {
                let length = read_u8(data, &mut cursor)? as usize;
                let bytes = read_slice(data, &mut cursor, length)?;
                push_value(&mut stack, Value::Bytes(bytes.to_vec()));
            }
            b'T' => {
                let length = read_i32(data, &mut cursor)?;
                if length < 0 {
                    return Err(damaged("the Ren'Py RPA pickle string length is negative"));
                }
                let bytes = read_slice(data, &mut cursor, length as usize)?;
                push_value(&mut stack, Value::Bytes(bytes.to_vec()));
            }
            b'X' => {
                let length = read_u32(data, &mut cursor)? as usize;
                let bytes = read_slice(data, &mut cursor, length)?;
                push_value(&mut stack, Value::Str(utf8(bytes)?));
            }
            b'B' => {
                let length = read_u32(data, &mut cursor)? as usize;
                let bytes = read_slice(data, &mut cursor, length)?;
                push_value(&mut stack, Value::Bytes(bytes.to_vec()));
            }
            b'C' => {
                let length = read_u8(data, &mut cursor)? as usize;
                let bytes = read_slice(data, &mut cursor, length)?;
                push_value(&mut stack, Value::Bytes(bytes.to_vec()));
            }
            0x8c => {
                let length = read_u8(data, &mut cursor)? as usize;
                let bytes = read_slice(data, &mut cursor, length)?;
                push_value(&mut stack, Value::Str(utf8(bytes)?));
            }
            0x8d => {
                let length = read_u64(data, &mut cursor)?;
                let bytes = read_bounded(data, &mut cursor, length)?;
                push_value(&mut stack, Value::Str(utf8(bytes)?));
            }
            0x8e => {
                let length = read_u64(data, &mut cursor)?;
                let bytes = read_bounded(data, &mut cursor, length)?;
                push_value(&mut stack, Value::Bytes(bytes.to_vec()));
            }
            0x96 => {
                let length = read_u64(data, &mut cursor)?;
                let bytes = read_bounded(data, &mut cursor, length)?;
                push_value(&mut stack, Value::Bytes(bytes.to_vec()));
            }
            b']' => push_value(&mut stack, Value::List(Vec::new())),
            b'}' => push_value(&mut stack, Value::Dict(Vec::new())),
            b')' => push_value(&mut stack, Value::Tuple(Vec::new())),
            b'l' => {
                let items = pop_mark(&mut stack)?;
                push_value(&mut stack, Value::List(items));
            }
            b'd' => {
                let items = pop_mark(&mut stack)?;
                push_value(&mut stack, Value::Dict(dict_pairs(items)?));
            }
            b't' => {
                let items = pop_mark(&mut stack)?;
                push_value(&mut stack, Value::Tuple(items));
            }
            0x85 => {
                let a = pop_value(&mut stack)?;
                push_value(&mut stack, Value::Tuple(vec![a]));
            }
            0x86 => {
                let b = pop_value(&mut stack)?;
                let a = pop_value(&mut stack)?;
                push_value(&mut stack, Value::Tuple(vec![a, b]));
            }
            0x87 => {
                let c = pop_value(&mut stack)?;
                let b = pop_value(&mut stack)?;
                let a = pop_value(&mut stack)?;
                push_value(&mut stack, Value::Tuple(vec![a, b, c]));
            }
            b'a' => {
                let value = pop_value(&mut stack)?;
                match stack.last_mut() {
                    Some(StackItem::Value(Value::List(items))) => items.push(value),
                    _ => return Err(damaged("the Ren'Py RPA pickle append target is not a list")),
                }
            }
            b'e' => {
                let items = pop_mark(&mut stack)?;
                match stack.last_mut() {
                    Some(StackItem::Value(Value::List(target))) => target.extend(items),
                    _ => return Err(damaged("the Ren'Py RPA pickle append target is not a list")),
                }
            }
            b's' => {
                let value = pop_value(&mut stack)?;
                let key = pop_value(&mut stack)?;
                match stack.last_mut() {
                    Some(StackItem::Value(Value::Dict(target))) => dict_set(target, key, value),
                    _ => return Err(damaged("the Ren'Py RPA pickle set target is not a dict")),
                }
            }
            b'u' => {
                let items = pop_mark(&mut stack)?;
                let pairs = dict_pairs(items)?;
                match stack.last_mut() {
                    Some(StackItem::Value(Value::Dict(target))) => {
                        for (key, value) in pairs {
                            dict_set(target, key, value);
                        }
                    }
                    _ => return Err(damaged("the Ren'Py RPA pickle set target is not a dict")),
                }
            }
            b'p' => {
                let line = read_line(data, &mut cursor)?;
                let text = ascii(line, "the Ren'Py RPA pickle memo index is invalid")?;
                let index = text
                    .parse::<u64>()
                    .map_err(|_| damaged("the Ren'Py RPA pickle memo index is invalid"))?;
                let value = top_value(&stack)?;
                memo.insert(index, value);
            }
            b'q' => {
                let index = u64::from(read_u8(data, &mut cursor)?);
                let value = top_value(&stack)?;
                memo.insert(index, value);
            }
            b'r' => {
                let index = u64::from(read_u32(data, &mut cursor)?);
                let value = top_value(&stack)?;
                memo.insert(index, value);
            }
            0x94 => {
                let index = memo.len() as u64;
                let value = top_value(&stack)?;
                memo.insert(index, value);
            }
            b'g' => {
                let line = read_line(data, &mut cursor)?;
                let text = ascii(line, "the Ren'Py RPA pickle memo index is invalid")?;
                let index = text
                    .parse::<u64>()
                    .map_err(|_| damaged("the Ren'Py RPA pickle memo index is invalid"))?;
                push_memo(&mut stack, &memo, index)?;
            }
            b'h' => {
                let index = u64::from(read_u8(data, &mut cursor)?);
                push_memo(&mut stack, &memo, index)?;
            }
            b'j' => {
                let index = u64::from(read_u32(data, &mut cursor)?);
                push_memo(&mut stack, &memo, index)?;
            }
            b'R' => {
                let args = pop_value(&mut stack)?;
                let callable = pop_value(&mut stack)?;
                let Value::Global(module, name) = callable else {
                    return Err(damaged("the Ren'Py RPA pickle REDUCE callable is not a global"));
                };
                let args = match args {
                    Value::Tuple(items) | Value::List(items) => items,
                    _ => {
                        return Err(damaged(
                            "the Ren'Py RPA pickle REDUCE arguments are not a tuple",
                        ));
                    }
                };
                let reduced = reduce_global(&module, &name, &args)?;
                push_value(&mut stack, reduced);
            }
            b'c' => {
                let module_line = read_line(data, &mut cursor)?;
                let name_line = read_line(data, &mut cursor)?;
                let module = ascii(module_line, "the Ren'Py RPA pickle global is invalid")?;
                let name = ascii(name_line, "the Ren'Py RPA pickle global is invalid")?;
                push_allowed_global(&mut stack, module, name)?;
            }
            0x93 => {
                let name = pop_value(&mut stack)?;
                let module = pop_value(&mut stack)?;
                let text = |value: Value, what: &str| match value {
                    Value::Str(text) => Ok(text),
                    Value::Bytes(bytes) => Ok(String::from_utf8_lossy(&bytes).into_owned()),
                    _ => Err(damaged(what)),
                };
                let module = text(module, "the Ren'Py RPA pickle global module is invalid")?;
                let name = text(name, "the Ren'Py RPA pickle global name is invalid")?;
                push_allowed_global(&mut stack, &module, &name)?;
            }
            0x81 | 0x82 | 0x83 | 0x84 | 0x8f | 0x90 | 0x91 | 0x92 | 0x97 | 0x98 | b'b'
            | b'i' | b'o' => {
                return Err(Error::Unsupported(format!("pickle opcode 0x{op:02x}")));
            }
            b'P' | b'Q' => {
                return Err(Error::Unsupported(
                    "pickle persistent or extension references".to_string(),
                ));
            }
            _ => {
                return Err(damaged(format!(
                    "the Ren'Py RPA pickle contains an unknown opcode 0x{op:02x}"
                )));
            }
        }
        if stack.len() > MAX_ENTRIES.saturating_mul(4) {
            return Err(damaged("the Ren'Py RPA pickle stack is too large"));
        }
    }

    if cursor != data.len() {
        return Err(damaged(
            "the Ren'Py RPA pickle has trailing bytes after STOP",
        ));
    }
    let mut values: Vec<Value> = Vec::with_capacity(stack.len());
    for item in stack {
        match item {
            StackItem::Value(value) => values.push(value),
            StackItem::Mark => return Err(damaged("the Ren'Py RPA pickle has an unmatched mark")),
        }
    }
    if values.len() != 1 {
        return Err(damaged(
            "the Ren'Py RPA pickle did not leave exactly one value",
        ));
    }
    Ok(values.pop().unwrap_or(Value::None))
}

fn push_value(stack: &mut Vec<StackItem>, value: Value) {
    stack.push(StackItem::Value(value));
}

fn pop_value(stack: &mut Vec<StackItem>) -> Result<Value> {
    match stack.pop() {
        Some(StackItem::Value(value)) => Ok(value),
        _ => Err(damaged("the Ren'Py RPA pickle stack is empty or malformed")),
    }
}

fn top_value(stack: &[StackItem]) -> Result<Value> {
    match stack.last() {
        Some(StackItem::Value(value)) => Ok(value.clone()),
        _ => Err(damaged("the Ren'Py RPA pickle stack has no value")),
    }
}

fn pop_mark(stack: &mut Vec<StackItem>) -> Result<Vec<Value>> {
    let Some(index) = stack.iter().rposition(|item| matches!(item, StackItem::Mark)) else {
        return Err(damaged("the Ren'Py RPA pickle has no mark for this operation"));
    };
    let items = stack.split_off(index + 1);
    stack.pop();
    let mut values = Vec::with_capacity(items.len());
    for item in items {
        match item {
            StackItem::Value(value) => values.push(value),
            StackItem::Mark => {
                return Err(damaged("the Ren'Py RPA pickle has an unexpected mark"));
            }
        }
    }
    Ok(values)
}

fn dict_pairs(items: Vec<Value>) -> Result<Vec<(Value, Value)>> {
    if items.len() % 2 != 0 {
        return Err(damaged("the Ren'Py RPA pickle dictionary has an odd number of items"));
    }
    let mut pairs = Vec::with_capacity(items.len() / 2);
    let mut iter = items.into_iter();
    while let (Some(key), Some(value)) = (iter.next(), iter.next()) {
        pairs.push((key, value));
    }
    Ok(pairs)
}

fn dict_set(dict: &mut Vec<(Value, Value)>, key: Value, value: Value) {
    if let Some(existing) = dict.iter_mut().find(|(old, _)| *old == key) {
        existing.1 = value;
    } else {
        dict.push((key, value));
    }
}

fn push_memo(stack: &mut Vec<StackItem>, memo: &HashMap<u64, Value>, index: u64) -> Result<()> {
    let value = memo
        .get(&index)
        .cloned()
        .ok_or_else(|| damaged("the Ren'Py RPA pickle references a missing memo entry"))?;
    push_value(stack, value);
    Ok(())
}

fn push_allowed_global(stack: &mut Vec<StackItem>, module: &str, name: &str) -> Result<()> {
    if matches!(module, "_codecs" | "codecs") && name == "encode" {
        push_value(stack, Value::Global(module.to_string(), name.to_string()));
        Ok(())
    } else {
        Err(Error::Unsupported(format!(
            "pickle global {module}.{name}"
        )))
    }
}

fn reduce_global(module: &str, name: &str, args: &[Value]) -> Result<Value> {
    if matches!(module, "_codecs" | "codecs") && name == "encode" {
        let Some(first) = args.first() else {
            return Err(damaged("the Ren'Py RPA pickle codec call has no arguments"));
        };
        let encoding = match args.get(1) {
            None => "utf-8".to_string(),
            Some(Value::Str(text)) => text.clone(),
            Some(Value::Bytes(bytes)) => String::from_utf8_lossy(bytes).into_owned(),
            Some(_) => return Err(damaged("the Ren'Py RPA pickle codec name is invalid")),
        };
        let normalized = encoding.to_ascii_lowercase().replace('_', "-");
        if !matches!(
            normalized.as_str(),
            "latin1" | "latin-1" | "iso-8859-1" | "utf-8" | "utf8" | "ascii"
        ) {
            return Err(Error::Unsupported(format!("pickle codec {encoding}")));
        }
        return match first {
            Value::Str(text) => match normalized.as_str() {
                "latin1" | "latin-1" | "iso-8859-1" => {
                    let mut bytes = Vec::with_capacity(text.len());
                    for ch in text.chars() {
                        if (ch as u32) > 0xff {
                            return Err(damaged(
                                "the Ren'Py RPA pickle Latin-1 text contains an invalid character",
                            ));
                        }
                        bytes.push(ch as u32 as u8);
                    }
                    Ok(Value::Bytes(bytes))
                }
                "utf-8" | "utf8" => Ok(Value::Bytes(text.as_bytes().to_vec())),
                "ascii" => {
                    if !text.is_ascii() {
                        return Err(damaged("the Ren'Py RPA pickle ASCII text is invalid"));
                    }
                    Ok(Value::Bytes(text.as_bytes().to_vec()))
                }
                _ => Err(Error::Unsupported(format!(
                    "pickle codec {encoding}"
                ))),
            },
            Value::Bytes(bytes) => Ok(Value::Bytes(bytes.clone())),
            _ => Err(damaged("the Ren'Py RPA pickle codec argument is invalid")),
        };
    }
    Err(Error::Unsupported(format!(
        "pickle global {module}.{name}"
    )))
}

fn parse_long_bytes(bytes: &[u8]) -> Result<Value> {
    if bytes.len() > 16 {
        return Err(Error::Unsupported("pickle integer is too large".to_string()));
    }
    if bytes.is_empty() {
        return Ok(Value::Int(0));
    }
    let negative = bytes[bytes.len() - 1] & 0x80 != 0;
    let mut unsigned = 0u128;
    for (index, byte) in bytes.iter().enumerate() {
        unsigned |= u128::from(*byte) << (index * 8);
    }
    if bytes.len() < 16 && negative {
        unsigned |= (!0u128) << (bytes.len() * 8);
    }
    Ok(Value::Int(unsigned as i128))
}

fn parse_decimal_i128(text: &str) -> Result<i128> {
    if text.is_empty() {
        return Err(damaged("the Ren'Py RPA pickle integer is empty"));
    }
    text.parse::<i128>()
        .map_err(|_| damaged("the Ren'Py RPA pickle integer is invalid or too large"))
}

fn parse_string_repr(line: &[u8]) -> Result<Vec<u8>> {
    if line.len() < 2 {
        return Err(damaged("the Ren'Py RPA pickle string is truncated"));
    }
    let quote = line[0];
    if (quote != b'\'' && quote != b'"') || line[line.len() - 1] != quote {
        return Err(damaged("the Ren'Py RPA pickle string is not quoted"));
    }
    let inner = &line[1..line.len() - 1];
    let mut out = Vec::with_capacity(inner.len());
    let mut index = 0usize;
    while index < inner.len() {
        let byte = inner[index];
        if byte != b'\\' {
            out.push(byte);
            index += 1;
            continue;
        }
        index += 1;
        if index >= inner.len() {
            return Err(damaged("the Ren'Py RPA pickle string escape is truncated"));
        }
        let escape = inner[index];
        index += 1;
        match escape {
            b'n' => out.push(b'\n'),
            b'r' => out.push(b'\r'),
            b't' => out.push(b'\t'),
            b'\\' => out.push(b'\\'),
            b'\'' => out.push(b'\''),
            b'"' => out.push(b'"'),
            b'x' => {
                if index + 2 > inner.len() {
                    return Err(damaged("the Ren'Py RPA pickle hex escape is truncated"));
                }
                let high = hex_nibble(inner[index]).ok_or_else(|| damaged("invalid hex escape"))?;
                let low = hex_nibble(inner[index + 1]).ok_or_else(|| damaged("invalid hex escape"))?;
                index += 2;
                out.push((high << 4) | low);
            }
            b'0'..=b'7' => {
                let mut value = escape - b'0';
                let mut count = 1;
                while count < 3 && index < inner.len() && (b'0'..=b'7').contains(&inner[index]) {
                    value = value * 8 + (inner[index] - b'0');
                    index += 1;
                    count += 1;
                }
                out.push(value);
            }
            other => out.push(other),
        }
    }
    Ok(out)
}

fn decode_raw_unicode_escape(line: &[u8]) -> Result<String> {
    let mut out = String::new();
    let mut index = 0usize;
    while index < line.len() {
        if line[index] != b'\\' {
            let start = index;
            while index < line.len() && line[index] != b'\\' {
                index += 1;
            }
            out.push_str(&String::from_utf8_lossy(&line[start..index]));
            continue;
        }
        index += 1;
        if index >= line.len() {
            return Err(damaged("the Ren'Py RPA pickle unicode escape is truncated"));
        }
        match line[index] {
            b'u' => {
                index += 1;
                if index + 4 > line.len() {
                    return Err(damaged("the Ren'Py RPA pickle unicode escape is truncated"));
                }
                let code = parse_hex_digits(&line[index..index + 4])?;
                index += 4;
                out.push(char::from_u32(code).ok_or_else(|| damaged("invalid unicode escape"))?);
            }
            b'U' => {
                index += 1;
                if index + 8 > line.len() {
                    return Err(damaged("the Ren'Py RPA pickle unicode escape is truncated"));
                }
                let code = parse_hex_digits(&line[index..index + 8])?;
                index += 8;
                out.push(char::from_u32(code).ok_or_else(|| damaged("invalid unicode escape"))?);
            }
            b'\\' => {
                out.push('\\');
                index += 1;
            }
            other => {
                out.push(other as char);
                index += 1;
            }
        }
    }
    Ok(out)
}

fn parse_hex_digits(bytes: &[u8]) -> Result<u32> {
    let mut value = 0u32;
    for byte in bytes {
        let digit = hex_nibble(*byte).ok_or_else(|| damaged("invalid hex escape"))?;
        value = (value << 4) | u32::from(digit);
    }
    Ok(value)
}

fn hex_nibble(byte: u8) -> Option<u8> {
    match byte {
        b'0'..=b'9' => Some(byte - b'0'),
        b'a'..=b'f' => Some(byte - b'a' + 10),
        b'A'..=b'F' => Some(byte - b'A' + 10),
        _ => None,
    }
}

fn ascii<'a>(bytes: &'a [u8], what: &str) -> Result<&'a str> {
    std::str::from_utf8(bytes).map_err(|_| damaged(what))
}

fn utf8(bytes: &[u8]) -> Result<String> {
    String::from_utf8(bytes.to_vec()).map_err(|_| damaged("the Ren'Py RPA pickle text is not UTF-8"))
}

fn read_u8(data: &[u8], cursor: &mut usize) -> Result<u8> {
    Ok(read_slice(data, cursor, 1)?[0])
}

fn read_u32(data: &[u8], cursor: &mut usize) -> Result<u32> {
    let bytes = read_slice(data, cursor, 4)?;
    Ok(u32::from_le_bytes(bytes.try_into().unwrap_or([0; 4])))
}

fn read_i32(data: &[u8], cursor: &mut usize) -> Result<i32> {
    let bytes = read_slice(data, cursor, 4)?;
    Ok(i32::from_le_bytes(bytes.try_into().unwrap_or([0; 4])))
}

fn read_u64(data: &[u8], cursor: &mut usize) -> Result<u64> {
    let bytes = read_slice(data, cursor, 8)?;
    Ok(u64::from_le_bytes(bytes.try_into().unwrap_or([0; 8])))
}

fn read_len(data: &[u8], cursor: &mut usize) -> Result<u64> {
    let length = read_u64(data, cursor)?;
    if length > (data.len().saturating_sub(*cursor)) as u64 {
        return Err(damaged("the Ren'Py RPA pickle length is out of bounds"));
    }
    Ok(length)
}

fn read_slice<'a>(data: &'a [u8], cursor: &mut usize, len: usize) -> Result<&'a [u8]> {
    let end = cursor
        .checked_add(len)
        .ok_or_else(|| damaged("the Ren'Py RPA pickle offset overflows"))?;
    if end > data.len() {
        return Err(damaged("the Ren'Py RPA pickle is truncated"));
    }
    let slice = &data[*cursor..end];
    *cursor = end;
    Ok(slice)
}

fn read_bounded<'a>(data: &'a [u8], cursor: &mut usize, length: u64) -> Result<&'a [u8]> {
    let remaining = data.len().saturating_sub(*cursor);
    if length > remaining as u64 {
        return Err(damaged("the Ren'Py RPA pickle is truncated"));
    }
    read_slice(data, cursor, length as usize)
}

fn read_line<'a>(data: &'a [u8], cursor: &mut usize) -> Result<&'a [u8]> {
    let rest = data
        .get(*cursor..)
        .ok_or_else(|| damaged("the Ren'Py RPA pickle is truncated"))?;
    let Some(position) = rest.iter().position(|byte| *byte == b'\n') else {
        return Err(damaged("the Ren'Py RPA pickle line is truncated"));
    };
    let line = &rest[..position];
    *cursor += position + 1;
    Ok(line.strip_suffix(b"\r").unwrap_or(line))
}

fn read_exact_damaged(file: &mut File, buf: &mut [u8], what: &str) -> Result<()> {
    file.read_exact(buf).map_err(|error| match error.kind() {
        io::ErrorKind::UnexpectedEof => Error::Damaged(what.to_string()),
        _ => Error::Io(error),
    })
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}

// ---------------------------------------------------------------- archive extraction

struct RenpyArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

fn copy_file(file: &mut File, start: u64, mut length: u64, out: &mut dyn Write) -> Result<()> {
    if length == 0 {
        return Ok(());
    }
    file.seek(SeekFrom::Start(start))?;
    let mut buffer = [0u8; CHUNK];
    while length > 0 {
        let want = length.min(buffer.len() as u64) as usize;
        let read = file.read(&mut buffer[..want])?;
        if read == 0 {
            return Err(damaged("the Ren'Py RPA member data ended early"));
        }
        out.write_all(&buffer[..read])?;
        length -= read as u64;
    }
    Ok(())
}

impl Archive for RenpyArchive {
    fn format(&self) -> Format {
        Format::RenpyRpa
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let Some(member) = self.members.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        for segment in &member.segments {
            match segment {
                Segment::Inline(bytes) => out.write_all(bytes)?,
                Segment::File { offset, length } => {
                    copy_file(&mut self.file, *offset, *length, out)?;
                }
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
        let Some(entry) = self.entries.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        let size = entry.size;
        if offset >= size || len == 0 {
            return Ok(());
        }
        let want = (size - offset).min(len as u64);
        let segments = &self.members[index].segments;
        let file = &mut self.file;
        let mut skip = offset;
        let mut remaining = want;
        for segment in segments {
            let segment_len = segment.len();
            if skip >= segment_len {
                skip -= segment_len;
                continue;
            }
            let take = (segment_len - skip).min(remaining);
            match segment {
                Segment::Inline(bytes) => {
                    let start = skip as usize;
                    let end = start
                        .checked_add(take as usize)
                        .ok_or_else(|| damaged("the RPA range overflows"))?;
                    let slice = bytes
                        .get(start..end)
                        .ok_or_else(|| damaged("the RPA inline range lies outside its part"))?;
                    out.write_all(slice)?;
                }
                Segment::File {
                    offset: file_offset,
                    ..
                } => {
                    let start = file_offset
                        .checked_add(skip)
                        .ok_or_else(|| damaged("the RPA file range overflows"))?;
                    copy_file(file, start, take, out)?;
                }
            }
            remaining -= take;
            if remaining == 0 {
                break;
            }
            skip = 0;
        }
        if remaining != 0 {
            return Err(damaged("the RPA range extends past the member's parts"));
        }
        Ok(())
    }
}
