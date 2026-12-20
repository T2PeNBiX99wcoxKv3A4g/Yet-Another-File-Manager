//! XAR: a header, a zlib-compressed XML table of contents, and a heap of member payloads.
//!
//! An `.xar` (and the `.pkg` and `.xip` files macOS ships) is a header naming the length of the
//! compressed table of contents, the table itself, and after both a heap that every member's data
//! points into. The table is XML, so the tree, the names, the modes and the encodings are all read
//! from one document, and each member is compressed on its own — a package can mix stored files with
//! gzip, bzip2, LZMA and XZ ones in the same archive.
//!
//! The table is parsed with `quick-xml`; the heap is not read when the archive is opened, so listing
//! a package costs one decompression of the table and nothing else. Extracting seeks to the member's
//! slice of the heap and hands it to the codec, so a member is streamed and a range of it is a seek
//! when it was stored and a decode-and-discard when it was compressed. The `application/x-gzip`
//! encoding is a zlib stream — a two-byte header and an Adler-32 — so it gets flate2's zlib reader
//! rather than the raw deflate stream the codec module speaks.
//!
//! Checksums are verified where the table carries one in a digest this crate has: SHA-1 and
//! SHA-256/512, both for the table itself and for a member's extracted bytes. MD5 is the one style
//! the table can name but this crate cannot compute, so a member that only carries an MD5 checksum
//! is extracted without one. A symbolic link has no heap slice: its target is the `<link>` text, and
//! [`Archive::extract`] hands those bytes back.
//!
//! Two table layouts exist. The modern one puts the offset (relative to the heap), the stored length,
//! the uncompressed size and the encoding in a `<data>` element; the older one writes `<offset>` and
//! `<size>` straight into `<file>`, with the offset absolute in the archive. Both are read, and the
//! older layout is documented where it is turned into a member.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;
use std::sync::Arc;

use quick_xml::events::{BytesStart, BytesText, Event};
use quick_xml::Reader;
use sha2::Digest as _;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// The fixed part of the header: magic, size, version, two lengths and the checksum algorithm.
const HEADER: usize = 28;
/// A header larger than this is a damaged file, not a version with more fields.
const HEADER_LIMIT: u64 = 4096;
/// How long the table of contents may be, compressed or not.
const TOC_LIMIT: u64 = 64 << 20;

/// Opens an archive: header, table, index. The heap is left alone until something is extracted.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let file = Arc::new(File::open(path)?);
    let file_length = file.metadata()?.len();

    let mut head = [0u8; HEADER];
    read_exact_at(&file, 0, &mut head)?;
    if &head[..4] != b"xar!" {
        return Err(Error::Damaged(
            "the file does not start with the XAR magic".to_string(),
        ));
    }

    let header_size = u64::from(u16::from_be_bytes([head[4], head[5]]));
    let version = u16::from_be_bytes([head[6], head[7]]);
    let packed_length = u64::from_be_bytes(head[8..16].try_into().expect("eight bytes"));
    let unpacked_length = u64::from_be_bytes(head[16..24].try_into().expect("eight bytes"));
    // The header names a checksum algorithm, but the table's own `<checksum>` element is what says
    // where the digest is and which one it is, so the number here decides nothing.
    let _algorithm = u32::from_be_bytes(head[24..28].try_into().expect("four bytes"));

    if version != 1 {
        return Err(Error::Unsupported(format!(
            "XAR version {version}; this reader knows 1"
        )));
    }
    if !(HEADER as u64..=HEADER_LIMIT).contains(&header_size) {
        return Err(Error::Damaged(format!(
            "the header claims to be {header_size} bytes"
        )));
    }
    if packed_length > TOC_LIMIT || unpacked_length > TOC_LIMIT {
        return Err(Error::Damaged(
            "the table of contents is far too long".to_string(),
        ));
    }
    if header_size + packed_length > file_length {
        return Err(Error::Damaged(
            "the archive ends inside its table of contents".to_string(),
        ));
    }

    let mut packed = vec![0u8; packed_length as usize];
    read_exact_at(&file, header_size, &mut packed)?;

    let limit = if unpacked_length == 0 {
        TOC_LIMIT
    } else {
        unpacked_length
    };
    let mut xml = Vec::with_capacity(limit.min(1 << 20) as usize);
    flate2::read::ZlibDecoder::new(&packed[..])
        .take(limit + 1)
        .read_to_end(&mut xml)?;
    if xml.len() as u64 > limit {
        return Err(Error::Damaged(
            "the table of contents expands past the length its header gives".to_string(),
        ));
    }
    let xml = String::from_utf8(xml)
        .map_err(|_| Error::Damaged("the table of contents is not UTF-8".to_string()))?;

    let toc = parse_toc(&xml)?;
    let heap = header_size + packed_length;

    // The table's own checksum sits at the start of the heap, so it is checked before anything in
    // the heap is trusted. An algorithm this crate does not have is skipped rather than guessed at.
    if let Some(spec) = &toc.checksum {
        if let Some(style) = spec.style.as_deref() {
            if let Some(mut digest) = Digest::new(style) {
                let size = spec.size.min(TOC_LIMIT) as usize;
                if size > 0 && heap + spec.offset + size as u64 <= file_length {
                    let mut stored = vec![0u8; size];
                    read_exact_at(&file, heap + spec.offset, &mut stored)?;
                    digest.update(&packed);
                    if digest.finish() != stored {
                        return Err(Error::Damaged(
                            "the table of contents checksum does not match".to_string(),
                        ));
                    }
                }
            }
        }
    }

    let mut entries = Vec::new();
    let mut members = Vec::new();
    for node in &toc.files {
        flatten(node, "", heap, file_length, &mut entries, &mut members)?;
    }

    Ok(Box::new(Xar {
        file,
        file_length,
        entries,
        members,
    }))
}

/// How a table of contents entry stores its bytes.
#[derive(Clone, Debug, PartialEq, Eq)]
enum Encoding {
    Store,
    Zlib,
    Bzip2,
    Lzma,
    Xz,
    /// A style this reader does not have a decoder for; the member lists but cannot be extracted.
    Other(String),
}

impl Encoding {
    fn parse(style: Option<&str>) -> Encoding {
        match style.unwrap_or_default().trim() {
            "" | "application/octet-stream" | "application/x-raw" => Encoding::Store,
            "application/x-gzip" | "application/gzip" | "application/zlib" => Encoding::Zlib,
            "application/x-bzip2" | "application/bzip2" => Encoding::Bzip2,
            "application/x-lzma" | "application/lzma" => Encoding::Lzma,
            "application/x-xz" | "application/xz" => Encoding::Xz,
            other => Encoding::Other(other.to_string()),
        }
    }

    fn method(&self) -> Method {
        match self {
            Encoding::Store => Method::Store,
            Encoding::Zlib => Method::Deflate,
            Encoding::Bzip2 => Method::Bzip2,
            Encoding::Lzma => Method::Lzma,
            Encoding::Xz => Method::Xz,
            Encoding::Other(_) => Method::Unknown(0),
        }
    }

    fn decoder(&self) -> Result<Method> {
        match self {
            Encoding::Other(style) => Err(Error::Unsupported(format!(
                "a XAR member encoded as {style}"
            ))),
            other => Ok(other.method()),
        }
    }
}

/// A checksum the table says a member has.
struct Expected {
    style: String,
    value: Vec<u8>,
}

/// One member's place in the heap.
struct Payload {
    offset: u64,
    /// How many stored bytes the member occupies.
    length: u64,
    /// How many bytes it holds once decoded.
    size: u64,
    encoding: Encoding,
    checksum: Option<Expected>,
}

/// What an index entry points at.
enum Member {
    /// A directory or a special file: nothing to extract.
    None,
    /// A symbolic link's target, which is not in the heap.
    Inline(Vec<u8>),
    Heap(Payload),
}

/// One `<file>` of the table, before the tree is turned into an index.
#[derive(Default)]
struct Node {
    name: String,
    kind: String,
    mode: Option<u32>,
    size: Option<u64>,
    offset: Option<u64>,
    mtime: Option<String>,
    link: Option<String>,
    encoding: Option<String>,
    extracted: Option<(String, String)>,
    data: Option<Data>,
    children: Vec<Node>,
}

/// The `<data>` element of a modern table: where the member is and how it is stored.
#[derive(Default)]
struct Data {
    offset: Option<u64>,
    length: Option<u64>,
    size: Option<u64>,
    encoding: Option<String>,
    extracted: Option<(String, String)>,
}

/// The table of contents: its roots and the checksum it names for itself.
struct Toc {
    files: Vec<Node>,
    checksum: Option<StoredChecksum>,
}

/// The `<checksum>` element of the table, which says where its digest is in the heap.
struct StoredChecksum {
    style: Option<String>,
    offset: u64,
    size: u64,
}

/// Turns the TOC document into nodes. Elements are matched by their local name, and every value is
/// read from the text between its tags or from its `style` attribute, whichever the element carries.
fn parse_toc(xml: &str) -> Result<Toc> {
    let mut reader = Reader::from_str(xml);
    reader.config_mut().trim_text(true);

    let mut state = TocReader::default();
    loop {
        match reader.read_event() {
            Ok(Event::Start(start)) => state.start(&start)?,
            Ok(Event::Empty(start)) => {
                // A self-closing element is a start and an end with no text, which is how the
                // encodings are written.
                let name = element_name(&start);
                state.start(&start)?;
                state.end(&name)?;
            }
            Ok(Event::Text(text)) => state.text(&text),
            Ok(Event::End(end)) => state.end(&element_name_from(end.local_name().as_ref()))?,
            Ok(Event::Eof) => break,
            Ok(_) => {}
            Err(error) => {
                return Err(Error::Damaged(format!(
                    "the table of contents is not XML: {error}"
                )))
            }
        }
    }

    Ok(Toc {
        files: state.roots,
        checksum: state.checksum,
    })
}

/// The state the TOC walk carries between events.
#[derive(Default)]
struct TocReader {
    stack: Vec<Node>,
    roots: Vec<Node>,
    checksum: Option<StoredChecksum>,
    checking: Option<StoredChecksum>,
    inside_data: bool,
    /// The leaf element whose text is being collected.
    pending: Option<String>,
    style: Option<String>,
    text: String,
}

impl TocReader {
    fn start(&mut self, start: &BytesStart) -> Result<()> {
        let name = element_name(start);
        self.pending = None;
        self.style = None;
        self.text.clear();

        match name.as_str() {
            "file" => self.stack.push(Node::default()),
            "data" if !self.stack.is_empty() => self.inside_data = true,
            "checksum" if self.stack.is_empty() => {
                self.checking = Some(StoredChecksum {
                    style: attribute(start, "style"),
                    offset: 0,
                    size: 0,
                });
            }
            // A leaf outside those: its text is the value, its style attribute the encoding name.
            _ => {
                self.style = attribute(start, "style");
                self.pending = Some(name);
            }
        }
        Ok(())
    }

    fn text(&mut self, text: &BytesText) {
        if self.pending.is_some() {
            self.text.push_str(&decode(text.as_ref()));
        }
    }

    fn end(&mut self, name: &str) -> Result<()> {
        match name {
            "file" => {
                let node = self.stack.pop().ok_or_else(|| {
                    Error::Damaged("a file element closes without opening".to_string())
                })?;
                match self.stack.last_mut() {
                    Some(parent) => parent.children.push(node),
                    None => self.roots.push(node),
                }
            }
            "data" => self.inside_data = false,
            "checksum" => {
                if let Some(checksum) = self.checking.take() {
                    self.checksum = Some(checksum);
                }
            }
            other => {
                if self.pending.as_deref() != Some(other) {
                    return Ok(());
                }
                self.pending = None;
                let value = std::mem::take(&mut self.text);
                let style = self.style.take();

                if let Some(checksum) = self.checking.as_mut() {
                    match other {
                        "offset" => checksum.offset = value.trim().parse().unwrap_or(0),
                        "size" => checksum.size = value.trim().parse().unwrap_or(0),
                        _ => {}
                    }
                    return Ok(());
                }

                let Some(node) = self.stack.last_mut() else {
                    return Ok(());
                };
                if self.inside_data {
                    let data = node.data.get_or_insert_with(Data::default);
                    match other {
                        "offset" => data.offset = value.trim().parse().ok(),
                        "length" => data.length = value.trim().parse().ok(),
                        "size" => data.size = value.trim().parse().ok(),
                        "encoding" => data.encoding = style.or(non_empty(value)),
                        "extracted-checksum" => data.extracted = checksum(style, value),
                        "archived-checksum" => {}
                        _ => {}
                    }
                } else {
                    match other {
                        "name" => node.name = value,
                        "type" => node.kind = value,
                        "mode" => node.mode = parse_mode(&value),
                        "size" => node.size = value.trim().parse().ok(),
                        "offset" => node.offset = value.trim().parse().ok(),
                        "mtime" | "ctime" | "atime" if other == "mtime" => node.mtime = Some(value),
                        "link" => node.link = Some(value),
                        "encoding" => node.encoding = style.or(non_empty(value)),
                        "extracted-checksum" => node.extracted = checksum(style, value),
                        "archived-checksum" => {}
                        _ => {}
                    }
                }
            }
        }
        Ok(())
    }
}

/// Turns one node and its children into index entries.
fn flatten(
    node: &Node,
    prefix: &str,
    heap: u64,
    file_length: u64,
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
) -> Result<()> {
    let name = node.name.trim();
    let kind = node.kind.trim().to_ascii_lowercase();
    let path = match (prefix.is_empty(), name.is_empty()) {
        (_, true) => prefix.to_string(),
        (true, false) => name.to_string(),
        (false, false) => format!("{prefix}/{name}"),
    };

    // The root of a table is sometimes a nameless `<file>` that only holds the tree.
    if !path.is_empty() {
        let is_directory = kind == "directory";
        let (size, compressed, method, member) = if is_directory {
            (0, 0, Method::Store, Member::None)
        } else if kind == "symlink" {
            let target = node.link.clone().unwrap_or_default().into_bytes();
            let length = target.len() as u64;
            (length, length, Method::Store, Member::Inline(target))
        } else if matches!(
            kind.as_str(),
            "fifo" | "socket" | "character special" | "block special"
        ) {
            (0, 0, Method::Store, Member::None)
        } else {
            let payload = payload(node, heap, file_length);
            (payload.size, payload.length, payload.encoding.method(), Member::Heap(payload))
        };

        entries.push(Entry {
            index: entries.len(),
            name: path.clone(),
            is_directory,
            size,
            compressed,
            crc32: 0,
            method,
            encrypted: false,
            modified: node.mtime.as_deref().and_then(timestamp),
            attributes: mode_bits(&kind, node.mode),
        });
        members.push(member);
    }

    for child in &node.children {
        flatten(child, &path, heap, file_length, entries, members)?;
    }
    Ok(())
}

/// The heap slice and encoding of one member.
fn payload(node: &Node, heap: u64, file_length: u64) -> Payload {
    let encoding = Encoding::parse(
        node.data
            .as_ref()
            .and_then(|data| data.encoding.as_deref())
            .or(node.encoding.as_deref()),
    );
    let checksum = node
        .data
        .as_ref()
        .and_then(|data| data.extracted.clone())
        .or_else(|| node.extracted.clone())
        .and_then(|(style, value)| {
            hex(&value).map(|value| Expected {
                style,
                value,
            })
        });

    match &node.data {
        Some(data) => {
            // The modern layout: the offset counts from the heap and both lengths are recorded.
            let length = data.length.unwrap_or(0);
            let size = data.size.unwrap_or(if encoding == Encoding::Store {
                length
            } else {
                0
            });
            Payload {
                offset: heap + data.offset.unwrap_or(0),
                length,
                size,
                encoding,
                checksum,
            }
        }
        None => {
            // The older layout: `<file>` names an absolute offset and the member's size, with no
            // separate stored length. A compressed stream ends on its own marker, so the slice runs
            // to the end of the archive; a stored one is exactly as long as its size.
            let offset = node.offset.unwrap_or(0);
            let size = node.size.unwrap_or(0);
            let length = if encoding == Encoding::Store {
                size
            } else {
                file_length.saturating_sub(offset)
            };
            Payload {
                offset,
                length,
                size,
                encoding,
                checksum,
            }
        }
    }
}

/// The mode a member reports: the table's octal mode, with a file type when it carries none.
fn mode_bits(kind: &str, mode: Option<u32>) -> u32 {
    let default = match kind {
        "directory" => 0o040755,
        "symlink" => 0o120777,
        "fifo" => 0o010644,
        "socket" => 0o140644,
        "character special" => 0o020644,
        "block special" => 0o060644,
        _ => 0o100644,
    };
    match mode {
        Some(mode) if mode & 0o170000 != 0 => mode,
        Some(mode) => (mode & 0o7777) | (default & 0o170000),
        None => default,
    }
}

/// Parses a mode the table wrote as octal, with or without a leading `0o`.
fn parse_mode(text: &str) -> Option<u32> {
    let text = text.trim();
    if text.is_empty() {
        return None;
    }
    u32::from_str_radix(text.trim_start_matches("0o"), 8).ok()
}

/// A timestamp the table wrote as ISO 8601, in Unix milliseconds.
fn timestamp(text: &str) -> Option<i64> {
    let text = text.trim();
    if text.len() < 19 {
        return None;
    }
    let year: i64 = text.get(0..4)?.parse().ok()?;
    let month: i64 = text.get(5..7)?.parse().ok()?;
    let day: i64 = text.get(8..10)?.parse().ok()?;
    let hour: i64 = text.get(11..13)?.parse().ok()?;
    let minute: i64 = text.get(14..16)?.parse().ok()?;
    let second: i64 = text.get(17..19)?.parse().ok()?;
    if !(1..=12).contains(&month) || !(1..=31).contains(&day) {
        return None;
    }

    // An optional zone: `Z` is UTC, and `+HH:MM`/`-HH:MM` is the writer's offset from it.
    let mut offset = 0i64;
    let rest = text.get(19..).unwrap_or_default();
    if let Some(zone) = rest.strip_prefix('+').or_else(|| rest.strip_prefix('-')) {
        let sign = if rest.starts_with('-') { -1 } else { 1 };
        let hours: i64 = zone.get(0..2).and_then(|part| part.parse().ok()).unwrap_or(0);
        let minutes: i64 = zone
            .get(3..5)
            .and_then(|part| part.parse().ok())
            .unwrap_or(0);
        offset = sign * (hours * 3600 + minutes * 60);
    }

    let days = days_from_civil(year, month, day);
    let seconds = days * 86_400 + hour * 3600 + minute * 60 + second - offset;
    Some(seconds * 1000)
}

/// Days since 1970-01-01 for a proleptic Gregorian date, without a calendar library.
fn days_from_civil(year: i64, month: i64, day: i64) -> i64 {
    let year = year - i64::from(month <= 2);
    let era = if year >= 0 { year } else { year - 399 } / 400;
    let year_of_era = year - era * 400;
    let month_prime = (month + 9) % 12;
    let day_of_year = (153 * month_prime + 2) / 5 + day - 1;
    let day_of_era = year_of_era * 365 + year_of_era / 4 - year_of_era / 100 + day_of_year;
    era * 146_097 + day_of_era - 719_468
}

/// The digest styles this crate can compute.
enum Digest {
    Sha1(sha1::Sha1),
    Sha256(sha2::Sha256),
    Sha512(sha2::Sha512),
}

impl Digest {
    fn new(style: &str) -> Option<Digest> {
        match style.trim().to_ascii_lowercase().as_str() {
            "sha1" => Some(Digest::Sha1(sha1::Sha1::new())),
            "sha256" => Some(Digest::Sha256(sha2::Sha256::new())),
            "sha512" => Some(Digest::Sha512(sha2::Sha512::new())),
            _ => None,
        }
    }

    fn update(&mut self, bytes: &[u8]) {
        match self {
            Digest::Sha1(digest) => digest.update(bytes),
            Digest::Sha256(digest) => digest.update(bytes),
            Digest::Sha512(digest) => digest.update(bytes),
        }
    }

    fn finish(self) -> Vec<u8> {
        match self {
            Digest::Sha1(digest) => digest.finalize().to_vec(),
            Digest::Sha256(digest) => digest.finalize().to_vec(),
            Digest::Sha512(digest) => digest.finalize().to_vec(),
        }
    }
}

/// A writer that forwards bytes and, when asked, digests them on the way through.
struct Hashed<'a> {
    out: &'a mut dyn Write,
    digest: Option<Digest>,
}

impl Write for Hashed<'_> {
    fn write(&mut self, bytes: &[u8]) -> std::io::Result<usize> {
        let written = self.out.write(bytes)?;
        if let Some(digest) = self.digest.as_mut() {
            digest.update(&bytes[..written]);
        }
        Ok(written)
    }

    fn flush(&mut self) -> std::io::Result<()> {
        self.out.flush()
    }
}

impl Hashed<'_> {
    /// Compares the digest with the one the table recorded, when both are known.
    fn verify(self, expected: Option<&Expected>) -> Result<()> {
        if let (Some(digest), Some(expected)) = (self.digest, expected) {
            if digest.finish() != expected.value {
                return Err(Error::Damaged(format!(
                    "a member's {} checksum does not match",
                    expected.style
                )));
            }
        }
        Ok(())
    }
}

/// A bounded view of the heap, so a decoder can read a member without the whole archive in memory.
struct HeapReader {
    file: Arc<File>,
    at: u64,
    remaining: u64,
    positioned: bool,
}

impl HeapReader {
    fn new(file: &Arc<File>, at: u64, remaining: u64) -> HeapReader {
        HeapReader {
            file: Arc::clone(file),
            at,
            remaining,
            positioned: false,
        }
    }

    /// Moves forward inside the slice without reading, which a stored member can do for free.
    fn advance(&mut self, len: u64) {
        let step = len.min(self.remaining);
        if step > 0 {
            self.at += step;
            self.remaining -= step;
            self.positioned = false;
        }
    }
}

impl Read for HeapReader {
    fn read(&mut self, bytes: &mut [u8]) -> std::io::Result<usize> {
        if self.remaining == 0 || bytes.is_empty() {
            return Ok(0);
        }
        let want = bytes.len().min(self.remaining as usize);
        let mut handle = &*self.file;
        if !self.positioned {
            handle.seek(SeekFrom::Start(self.at))?;
            self.positioned = true;
        }
        let read = handle.read(&mut bytes[..want])?;
        if read == 0 {
            return Err(std::io::Error::new(
                std::io::ErrorKind::UnexpectedEof,
                "the heap ends inside a member",
            ));
        }
        self.at += read as u64;
        self.remaining -= read as u64;
        Ok(read)
    }
}

/// The opened archive: an index and the heap it points into.
struct Xar {
    file: Arc<File>,
    file_length: u64,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for Xar {
    fn format(&self) -> Format {
        Format::Xar
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        self.copy(index, 0, u64::MAX, out, true)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        self.copy(index, offset, len as u64, out, false)
    }
}

impl Xar {
    /// Streams a slice of one member. The slice is decoded from the start, because a compressed
    /// stream has no way in from the middle, but only the slice that is wanted is written out.
    fn copy(
        &mut self,
        index: usize,
        skip: u64,
        limit: u64,
        out: &mut dyn Write,
        verify: bool,
    ) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;

        match member {
            Member::None => Ok(()),
            Member::Inline(bytes) => {
                let size = bytes.len() as u64;
                if skip >= size {
                    return Ok(());
                }
                let start = skip as usize;
                let end = skip.saturating_add(limit).min(size) as usize;
                out.write_all(&bytes[start..end])?;
                Ok(())
            }
            Member::Heap(payload) => {
                let expected = if verify {
                    payload.checksum.as_ref()
                } else {
                    None
                };
                let mut hashed = Hashed {
                    digest: expected.and_then(|expected| Digest::new(&expected.style)),
                    out,
                };
                copy_heap(
                    &self.file,
                    self.file_length,
                    payload,
                    skip,
                    limit,
                    &mut hashed,
                )?;
                hashed.verify(expected)
            }
        }
    }
}

/// Writes the part of a heap slice that falls in `[skip, skip + limit)`.
fn copy_heap(
    file: &Arc<File>,
    file_length: u64,
    payload: &Payload,
    skip: u64,
    limit: u64,
    out: &mut dyn Write,
) -> Result<()> {
    if payload.length == 0 || payload.offset >= file_length {
        return Ok(());
    }
    let length = payload.length.min(file_length - payload.offset);
    if skip >= length {
        return Ok(());
    }

    match payload.encoding {
        Encoding::Store => {
            let mut reader = HeapReader::new(file, payload.offset, length);
            reader.advance(skip);
            let take = (length - skip).min(limit);
            copy_exact(&mut reader, take, out)
        }
        // `application/x-gzip` is a zlib stream — a two-byte header and an Adler-32 — so it is not
        // the raw deflate stream the codec module speaks.
        Encoding::Zlib => {
            let source = HeapReader::new(file, payload.offset, length);
            copy_decoded(
                &mut flate2::read::ZlibDecoder::new(source),
                skip,
                limit,
                out,
            )
        }
        ref other => {
            let method = other.decoder()?;
            let source = HeapReader::new(file, payload.offset, length);
            copy_decoded(
                &mut crate::codec::decoder(method, Box::new(source), Some(payload.size))?,
                skip,
                limit,
                out,
            )
        }
    }
}

/// Copies exactly `take` bytes from `reader`, using a large chunk and treating an early end as damaged.
fn copy_exact(reader: &mut impl Read, mut take: u64, out: &mut dyn Write) -> Result<()> {
    let mut buffer = [0u8; 64 * 1024];
    while take > 0 {
        let want = take.min(buffer.len() as u64) as usize;
        let read = reader.read(&mut buffer[..want])?;
        if read == 0 {
            return Err(Error::Damaged(
                "the heap ends inside a member".to_string(),
            ));
        }
        out.write_all(&buffer[..read])?;
        take -= read as u64;
    }
    Ok(())
}

/// Reads a decoded member, throwing away `skip` bytes and writing at most `limit`.
fn copy_decoded(
    decoder: &mut dyn Read,
    skip: u64,
    limit: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let mut buffer = [0u8; 64 * 1024];
    let mut discarding = skip;
    while discarding > 0 {
        let want = buffer
            .len()
            .min(usize::try_from(discarding).unwrap_or(usize::MAX));
        let read = decoder.read(&mut buffer[..want])?;
        if read == 0 {
            return Ok(());
        }
        discarding -= read as u64;
    }

    let mut writing = limit;
    while writing > 0 {
        let want = buffer
            .len()
            .min(usize::try_from(writing).unwrap_or(usize::MAX));
        let read = decoder.read(&mut buffer[..want])?;
        if read == 0 {
            break;
        }
        out.write_all(&buffer[..read])?;
        writing -= read as u64;
    }
    Ok(())
}

/// The local name of a start tag, folded to ASCII lower case so the match is stable.
fn element_name(start: &BytesStart) -> String {
    element_name_from(start.local_name().as_ref())
}

fn element_name_from(name: &str) -> String {
    name.to_ascii_lowercase()
}

/// One attribute of a start tag, decoded.
fn attribute(start: &BytesStart, key: &str) -> Option<String> {
    start
        .attributes()
        .flatten()
        .find(|attribute| attribute.key.local_name().as_ref().eq_ignore_ascii_case(key))
        .map(|attribute| decode(&attribute.value))
}

/// Element text with its entities resolved; an entity this reader cannot resolve is left as it is.
fn decode(text: &str) -> String {
    match quick_xml::escape::unescape(text) {
        Ok(value) => value.into_owned(),
        Err(_) => text.to_string(),
    }
}

fn non_empty(text: String) -> Option<String> {
    if text.is_empty() {
        None
    } else {
        Some(text)
    }
}

/// A `style` attribute and a hex digest, when the element carried both.
fn checksum(style: Option<String>, value: String) -> Option<(String, String)> {
    let style = style?;
    if value.trim().is_empty() {
        return None;
    }
    Some((style, value.trim().to_string()))
}

/// Decodes a hexadecimal digest.
fn hex(text: &str) -> Option<Vec<u8>> {
    let text = text.trim();
    if !text.len().is_multiple_of(2) {
        return None;
    }
    let bytes = text.as_bytes();
    let mut out = Vec::with_capacity(text.len() / 2);
    let mut at = 0;
    while at < bytes.len() {
        let high = (bytes[at] as char).to_digit(16)?;
        let low = (bytes[at + 1] as char).to_digit(16)?;
        out.push((high * 16 + low) as u8);
        at += 2;
    }
    Some(out)
}

/// Reads exactly `bytes.len()` bytes at `offset`, calling an archive that ends early damaged.
fn read_exact_at(file: &File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    let mut handle = file;
    handle.seek(SeekFrom::Start(offset))?;
    handle.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => {
            Error::Damaged("the archive ends before the data it describes".to_string())
        }
        _ => Error::Io(error),
    })
}
