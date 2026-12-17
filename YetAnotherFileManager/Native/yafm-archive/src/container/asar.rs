//! Electron ASAR archives.
//!
//! The file starts with two Chromium pickles: an eight-byte size pickle holding the length of the
//! header pickle, then the header pickle itself, which holds a JSON string. File data starts at
//! `8 + header_length`, and each file entry in the JSON tree stores its offset relative to that
//! point. The header JSON describes a tree under `files`: directories have a nested `files` object,
//! files have `size` and a decimal `offset` string, and entries marked `unpacked` live beside the
//! archive under `<archive>.unpacked`. Links and integrity metadata are ignored.
//!
//! The JSON is parsed by a small strict parser with depth and value limits, so a hostile header
//! cannot exhaust the stack.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The largest header pickle accepted; real Electron headers are a few megabytes at most.
const MAX_HEADER: u64 = 256 * 1024 * 1024;
/// How deep the header JSON may nest before it is treated as hostile.
const MAX_DEPTH: usize = 128;
/// How many JSON values the header may hold before it is treated as hostile.
const MAX_NODES: usize = 2_000_000;
/// How long one archive member name may be.
const MAX_NAME: usize = 1 << 20;

/// The format this path and head name, if any.
pub fn signature(path: &Path, head: &[u8]) -> Option<Format> {
    let named_asar = path
        .extension()
        .and_then(|extension| extension.to_str())
        .is_some_and(|extension| extension.eq_ignore_ascii_case("asar"));
    (looks_like_asar(head) || named_asar).then_some(Format::Asar)
}

/// Whether the start of a file has the shape of an ASAR size pickle and header pickle.
fn looks_like_asar(head: &[u8]) -> bool {
    if head.len() < 17 {
        return false;
    }
    let u32_at = |at: usize| u32::from_le_bytes(head[at..at + 4].try_into().expect("four bytes"));
    if u32_at(0) != 4 {
        return false;
    }
    let header_len = u64::from(u32_at(4));
    if header_len < 12 {
        return false;
    }
    if u64::from(u32_at(8)) + 4 != header_len {
        return false;
    }
    let string_len = u64::from(u32_at(12));
    let padded = (string_len + 3) & !3;
    if padded + 8 != header_len {
        return false;
    }
    head[16] == b'{'
}

/// Whether a member lives in the archive or in the sibling `.asar.unpacked` folder.
enum Place {
    Directory,
    Packed { offset: u64, size: u64 },
    Unpacked { path: String, size: u64 },
}

/// Opens an ASAR archive and reads its file tree from the header pickle.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    if file_len < 8 {
        return Err(damaged("the file ends inside the asar size pickle"));
    }

    let mut size_pickle = [0u8; 8];
    file.read_exact(&mut size_pickle)?;
    let payload_size = u32::from_le_bytes(size_pickle[0..4].try_into().expect("four bytes"));
    if payload_size != 4 {
        return Err(damaged("the asar size pickle has an unexpected payload size"));
    }
    let header_len = u64::from(u32::from_le_bytes(
        size_pickle[4..8].try_into().expect("four bytes"),
    ));
    if header_len < 12 || header_len % 4 != 0 {
        return Err(damaged("the asar header pickle length is invalid"));
    }
    if header_len > MAX_HEADER {
        return Err(damaged("the asar header is too large"));
    }
    if 8u64
        .checked_add(header_len)
        .is_none_or(|end| end > file_len)
    {
        return Err(damaged("the asar header extends past the end of the file"));
    }

    let mut header = vec![0u8; header_len as usize];
    file.read_exact(&mut header)?;
    let pickle_payload = u32::from_le_bytes(header[0..4].try_into().expect("four bytes"));
    if u64::from(pickle_payload) + 4 != header_len {
        return Err(damaged("the asar header pickle length is invalid"));
    }
    let string_len = u64::from(u32::from_le_bytes(
        header[4..8].try_into().expect("four bytes"),
    ));
    let padded = (string_len + 3) & !3;
    if padded + 8 != header_len {
        return Err(damaged("the asar header string length is invalid"));
    }
    let json = &header[8..8 + string_len as usize];
    let root = json::parse(json)?;

    let data_start = 8 + header_len;
    let data_len = file_len - data_start;
    let mut unpacked_root = path.as_os_str().to_os_string();
    unpacked_root.push(".unpacked");
    let unpacked_root = PathBuf::from(unpacked_root);

    let mut entries = Vec::new();
    let mut places = Vec::new();
    let files = match &root {
        Json::Object(_) => get(&root, "files"),
        _ => None,
    };
    let Some(Json::Object(files)) = files else {
        return Err(damaged("the asar header has no root files object"));
    };
    collect(
        files,
        "",
        0,
        data_start,
        data_len,
        &mut entries,
        &mut places,
    )?;

    Ok(Box::new(Asar {
        file,
        entries,
        places,
        unpacked_root,
    }))
}

/// Walks one directory's `files` object, adding an entry for every child and recursing into folders.
fn collect(
    files: &[(String, Json)],
    prefix: &str,
    depth: usize,
    data_start: u64,
    data_len: u64,
    entries: &mut Vec<Entry>,
    places: &mut Vec<Place>,
) -> Result<()> {
    if depth > MAX_DEPTH {
        return Err(damaged("the asar header tree is nested too deeply"));
    }
    for (name, node) in files {
        if name.is_empty()
            || name == "."
            || name == ".."
            || name.len() > MAX_NAME
            || name.contains(['/', '\\', '\0'])
        {
            return Err(damaged(format!("invalid asar entry name {name:?}")));
        }
        let Json::Object(_) = node else {
            return Err(damaged(format!("asar entry {name:?} is not an object")));
        };
        let path = if prefix.is_empty() {
            name.clone()
        } else {
            format!("{prefix}/{name}")
        };

        // Symbolic links and unknown metadata are ignored rather than exposed as files.
        if get(node, "link").is_some() {
            continue;
        }

        if let Some(children) = get(node, "files") {
            let Json::Object(children) = children else {
                return Err(damaged(format!(
                    "asar directory {path:?} has a non-object files field"
                )));
            };
            let index = entries.len();
            entries.push(entry(index, path.clone(), true, 0));
            places.push(Place::Directory);
            collect(
                children,
                &path,
                depth + 1,
                data_start,
                data_len,
                entries,
                places,
            )?;
            continue;
        }

        let unpacked = match get(node, "unpacked") {
            Some(Json::Bool(value)) => *value,
            Some(_) => {
                return Err(damaged(format!(
                    "asar entry {path:?} has a non-boolean unpacked field"
                )));
            }
            None => false,
        };
        let size = match get(node, "size") {
            Some(Json::Number(number)) => to_u64(*number).ok_or_else(|| {
                damaged(format!("asar entry {path:?} has an invalid size"))
            })?,
            _ => {
                return Err(damaged(format!(
                    "asar entry {path:?} has no numeric size"
                )));
            }
        };
        let index = entries.len();
        if unpacked {
            entries.push(entry(index, path.clone(), false, size));
            places.push(Place::Unpacked { path, size });
        } else {
            let offset = match get(node, "offset") {
                Some(Json::String(offset)) => parse_offset(offset).ok_or_else(|| {
                    damaged(format!("asar entry {path:?} has an invalid offset"))
                })?,
                _ => {
                    return Err(damaged(format!("asar entry {path:?} has no offset")));
                }
            };
            let end = offset.checked_add(size).ok_or_else(|| {
                damaged(format!("asar entry {path:?} has an overflowing extent"))
            })?;
            if end > data_len {
                return Err(damaged(format!(
                    "asar entry {path:?} extends past the end of the archive"
                )));
            }
            entries.push(entry(index, path, false, size));
            places.push(Place::Packed {
                offset: data_start + offset,
                size,
            });
        }
    }
    Ok(())
}

fn entry(index: usize, name: String, is_directory: bool, size: u64) -> Entry {
    Entry {
        index,
        name,
        is_directory,
        size,
        compressed: if is_directory { 0 } else { size },
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: None,
        attributes: 0,
    }
}

fn parse_offset(text: &str) -> Option<u64> {
    if text.is_empty() || !text.bytes().all(|byte| byte.is_ascii_digit()) {
        return None;
    }
    text.parse().ok()
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}

/// The opened archive: its index and where each member's bytes live.
struct Asar {
    file: File,
    entries: Vec<Entry>,
    places: Vec<Place>,
    unpacked_root: PathBuf,
}

impl Archive for Asar {
    fn format(&self) -> Format {
        Format::Asar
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

impl Asar {
    fn copy(
        &mut self,
        index: usize,
        offset: u64,
        limit: Option<u64>,
        out: &mut dyn Write,
    ) -> Result<()> {
        let place = self
            .places
            .get(index)
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        match place {
            Place::Directory => Ok(()),
            Place::Packed {
                offset: at,
                size,
            } => {
                let (start, want) = slice(*size, offset, limit);
                if want == 0 {
                    return Ok(());
                }
                self.file.seek(SeekFrom::Start(at + start))?;
                copy_exact(&mut self.file, want, out)
            }
            Place::Unpacked { path, size } => {
                let (start, want) = slice(*size, offset, limit);
                if want == 0 {
                    return Ok(());
                }
                let wanted = self.unpacked_root.join(path);
                let mut unpacked = File::open(&wanted).map_err(|error| {
                    damaged(format!(
                        "unpacked member {path:?} cannot be read at {}: {error}",
                        wanted.display()
                    ))
                })?;
                unpacked.seek(SeekFrom::Start(start))?;
                copy_exact(&mut unpacked, want, out)
            }
        }
    }
}

/// Works out the start and length of a requested slice within a member.
fn slice(size: u64, offset: u64, limit: Option<u64>) -> (u64, u64) {
    if offset >= size {
        return (0, 0);
    }
    let available = size - offset;
    (offset, limit.map_or(available, |limit| limit.min(available)))
}

/// Copies exactly `want` bytes from the current position, calling a short source damaged.
fn copy_exact(source: &mut File, want: u64, out: &mut dyn Write) -> Result<()> {
    let mut limited = source.take(want);
    let copied = io::copy(&mut limited, out)?;
    if copied != want {
        return Err(damaged("the archive ends inside a member"));
    }
    Ok(())
}

/// A parsed JSON value from an ASAR header.
#[derive(Debug)]
enum Json {
    Null,
    Bool(bool),
    Number(f64),
    String(String),
    Array,
    Object(Vec<(String, Json)>),
}

/// Returns the first field named `key` on an object value.
fn get<'a>(value: &'a Json, key: &str) -> Option<&'a Json> {
    match value {
        Json::Object(fields) => fields
            .iter()
            .find(|(field, _)| field == key)
            .map(|(_, value)| value),
        _ => None,
    }
}

/// Converts a JSON number to a non-negative integer when it is one.
fn to_u64(number: f64) -> Option<u64> {
    if number.is_finite() && number >= 0.0 && number.fract() == 0.0 && number <= u64::MAX as f64 {
        Some(number as u64)
    } else {
        None
    }
}

/// The small JSON parser used for ASAR headers; the crate has no JSON dependency.
mod json {
    use super::{damaged, Json, Result, MAX_DEPTH, MAX_NODES};

    /// Parses one complete JSON document from `input`.
    pub(super) fn parse(input: &[u8]) -> Result<Json> {
        let text = std::str::from_utf8(input)
            .map_err(|_| damaged("the asar header JSON is not valid UTF-8"))?;
        let mut parser = Parser {
            bytes: text.as_bytes(),
            at: 0,
            depth: 0,
            nodes: 0,
        };
        parser.skip_whitespace();
        let value = parser.value()?;
        parser.skip_whitespace();
        if parser.at != parser.bytes.len() {
            return Err(damaged("trailing bytes after the asar header JSON"));
        }
        Ok(value)
    }

    struct Parser<'a> {
        bytes: &'a [u8],
        at: usize,
        depth: usize,
        nodes: usize,
    }

    impl Parser<'_> {
        fn peek(&self) -> Option<u8> {
            self.bytes.get(self.at).copied()
        }

        fn skip_whitespace(&mut self) {
            while matches!(self.peek(), Some(b' ' | b'\n' | b'\r' | b'\t')) {
                self.at += 1;
            }
        }

        fn enter(&mut self) -> Result<()> {
            if self.depth >= MAX_DEPTH {
                return Err(damaged("the asar header JSON is nested too deeply"));
            }
            self.depth += 1;
            Ok(())
        }

        fn value(&mut self) -> Result<Json> {
            self.nodes += 1;
            if self.nodes > MAX_NODES {
                return Err(damaged("the asar header JSON has too many values"));
            }
            match self.peek() {
                Some(b'{') => self.object(),
                Some(b'[') => self.array(),
                Some(b'"') => Ok(Json::String(self.string()?)),
                Some(b't') => self.literal(b"true", Json::Bool(true)),
                Some(b'f') => self.literal(b"false", Json::Bool(false)),
                Some(b'n') => self.literal(b"null", Json::Null),
                Some(b'-' | b'0'..=b'9') => self.number(),
                _ => Err(damaged("unexpected token in the asar header JSON")),
            }
        }

        fn literal(&mut self, word: &[u8], value: Json) -> Result<Json> {
            if self.bytes[self.at..].starts_with(word) {
                self.at += word.len();
                Ok(value)
            } else {
                Err(damaged("invalid literal in the asar header JSON"))
            }
        }

        fn object(&mut self) -> Result<Json> {
            self.enter()?;
            self.at += 1;
            let mut fields = Vec::new();
            self.skip_whitespace();
            if self.peek() == Some(b'}') {
                self.at += 1;
                self.depth -= 1;
                return Ok(Json::Object(fields));
            }
            loop {
                self.skip_whitespace();
                if self.peek() != Some(b'"') {
                    return Err(damaged("expected a string key in the asar header JSON"));
                }
                let key = self.string()?;
                self.skip_whitespace();
                if self.peek() != Some(b':') {
                    return Err(damaged("expected ':' in the asar header JSON"));
                }
                self.at += 1;
                self.skip_whitespace();
                let value = self.value()?;
                fields.push((key, value));
                self.skip_whitespace();
                match self.peek() {
                    Some(b',') => self.at += 1,
                    Some(b'}') => {
                        self.at += 1;
                        break;
                    }
                    _ => return Err(damaged("expected ',' or '}' in the asar header JSON")),
                }
            }
            self.depth -= 1;
            Ok(Json::Object(fields))
        }

        fn array(&mut self) -> Result<Json> {
            self.enter()?;
            self.at += 1;
            self.skip_whitespace();
            if self.peek() == Some(b']') {
                self.at += 1;
                self.depth -= 1;
                return Ok(Json::Array);
            }
            loop {
                self.skip_whitespace();
                self.value()?;
                self.skip_whitespace();
                match self.peek() {
                    Some(b',') => self.at += 1,
                    Some(b']') => {
                        self.at += 1;
                        break;
                    }
                    _ => return Err(damaged("expected ',' or ']' in the asar header JSON")),
                }
            }
            self.depth -= 1;
            Ok(Json::Array)
        }

        fn string(&mut self) -> Result<String> {
            self.at += 1;
            let mut out = Vec::new();
            loop {
                let byte = self
                    .peek()
                    .ok_or_else(|| damaged("the asar header JSON has an unterminated string"))?;
                self.at += 1;
                match byte {
                    b'"' => break,
                    b'\\' => {
                        let escaped = self.peek().ok_or_else(|| {
                            damaged("the asar header JSON has an unterminated escape")
                        })?;
                        self.at += 1;
                        match escaped {
                            b'"' => out.push(b'"'),
                            b'\\' => out.push(b'\\'),
                            b'/' => out.push(b'/'),
                            b'b' => out.push(0x08),
                            b'f' => out.push(0x0c),
                            b'n' => out.push(b'\n'),
                            b'r' => out.push(b'\r'),
                            b't' => out.push(b'\t'),
                            b'u' => {
                                let first = self.hex4()?;
                                let code = if (0xD800..=0xDBFF).contains(&first) {
                                    if !self.bytes[self.at..].starts_with(b"\\u") {
                                        return Err(damaged(
                                            "unpaired high surrogate in the asar header JSON",
                                        ));
                                    }
                                    self.at += 2;
                                    let second = self.hex4()?;
                                    if !(0xDC00..=0xDFFF).contains(&second) {
                                        return Err(damaged(
                                            "unpaired high surrogate in the asar header JSON",
                                        ));
                                    }
                                    0x10000
                                        + (((u32::from(first) - 0xD800) << 10)
                                            | (u32::from(second) - 0xDC00))
                                } else if (0xDC00..=0xDFFF).contains(&first) {
                                    return Err(damaged(
                                        "unpaired low surrogate in the asar header JSON",
                                    ));
                                } else {
                                    u32::from(first)
                                };
                                let ch = char::from_u32(code).ok_or_else(|| {
                                    damaged("invalid unicode escape in the asar header JSON")
                                })?;
                                let mut buffer = [0u8; 4];
                                out.extend_from_slice(ch.encode_utf8(&mut buffer).as_bytes());
                            }
                            _ => {
                                return Err(damaged(format!(
                                    "invalid escape in the asar header JSON: \\{escaped}"
                                )));
                            }
                        }
                    }
                    0x00..=0x1F => {
                        return Err(damaged("control character in the asar header JSON string"));
                    }
                    _ => out.push(byte),
                }
            }
            String::from_utf8(out)
                .map_err(|_| damaged("the asar header JSON string is not valid UTF-8"))
        }

        fn hex4(&mut self) -> Result<u16> {
            let mut value = 0u16;
            for _ in 0..4 {
                let byte = self.peek().ok_or_else(|| {
                    damaged("truncated unicode escape in the asar header JSON")
                })?;
                self.at += 1;
                let digit = match byte {
                    b'0'..=b'9' => byte - b'0',
                    b'a'..=b'f' => byte - b'a' + 10,
                    b'A'..=b'F' => byte - b'A' + 10,
                    _ => {
                        return Err(damaged(
                            "invalid unicode escape in the asar header JSON",
                        ));
                    }
                };
                value = (value << 4) | u16::from(digit);
            }
            Ok(value)
        }

        fn number(&mut self) -> Result<Json> {
            let start = self.at;
            if self.peek() == Some(b'-') {
                self.at += 1;
            }
            match self.peek() {
                Some(b'0') => self.at += 1,
                Some(b'1'..=b'9') => {
                    while matches!(self.peek(), Some(b'0'..=b'9')) {
                        self.at += 1;
                    }
                }
                _ => return Err(damaged("invalid number in the asar header JSON")),
            }
            if self.peek() == Some(b'.') {
                self.at += 1;
                if !matches!(self.peek(), Some(b'0'..=b'9')) {
                    return Err(damaged("invalid number in the asar header JSON"));
                }
                while matches!(self.peek(), Some(b'0'..=b'9')) {
                    self.at += 1;
                }
            }
            if matches!(self.peek(), Some(b'e' | b'E')) {
                self.at += 1;
                if matches!(self.peek(), Some(b'+' | b'-')) {
                    self.at += 1;
                }
                if !matches!(self.peek(), Some(b'0'..=b'9')) {
                    return Err(damaged("invalid number in the asar header JSON"));
                }
                while matches!(self.peek(), Some(b'0'..=b'9')) {
                    self.at += 1;
                }
            }
            let text = std::str::from_utf8(&self.bytes[start..self.at])
                .map_err(|_| damaged("invalid number in the asar header JSON"))?;
            let number = text
                .parse::<f64>()
                .map_err(|_| damaged("invalid number in the asar header JSON"))?;
            if !number.is_finite() {
                return Err(damaged("out-of-range number in the asar header JSON"));
            }
            Ok(Json::Number(number))
        }
    }
}
