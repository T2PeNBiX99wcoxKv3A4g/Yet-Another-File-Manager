//! TAR, and the single-stream compressors it is usually wrapped in.
//!
//! TAR has no index, but it does have one fixed-size header per member, so opening scans the headers
//! (no decompression) and builds the index once. A member can then be read by seeking to its data
//! block, which is what makes a large uncompressed TAR cheap to page through. The `.tar.gz`,
//! `.tar.bz2`, `.tar.xz`, `.tar.zst` and `.tar.lz4` names are the same container behind a codec.
//!
//! A stream that does not hold a TAR is still one member: a `.gz` of a text file opens with that
//! file inside, named after the archive with the compressor's extension removed, which is what the
//! window shows when a `.gz` is opened rather than unpacked.

use std::collections::HashMap;
use std::fs::File;
use std::fs::OpenOptions as FileOptions;
use std::io::{self, BufRead, BufReader, BufWriter, Cursor, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};

use crc32fast::Hasher;
use flate2::bufread::DeflateDecoder;
use flate2::write::DeflateEncoder;
use flate2::Compression;

use super::inplace::Drain;
use super::{Archive, ArchiveWriter, CreateOptions, Encryption, Entry, Method, OpenOptions};
use crate::codec::{self, Reader};
use crate::error::{Error, Result};
use crate::format::Format;

/// The tar block: every header and every member is padded to this.
const BLOCK: usize = 512;
/// How much of a stream is read at a time.
const WINDOW: usize = 64 * 1024;
/// The largest metadata payload (a PAX header or a GNU long name) this reader accepts.
const META: u64 = 1 << 20;
/// The largest `pathname` payload collected into memory for a Unity package.
const PATHNAME_LIMIT: u64 = 64 * 1024;

/// Opens a TAR, or one of the streams it travels in.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = BufReader::with_capacity(WINDOW, File::open(path)?);
    let mut head = vec![0u8; BLOCK];
    let read = read_up_to(&mut file, &mut head)?;
    head.truncate(read);

    let Some(kind) = Kind::sniff(&head, path) else {
        // A plain TAR: the headers are walked once with seeks, so a member costs a seek, not a read.
        let mut source = file.into_inner();
        source.seek(SeekFrom::Start(0))?;
        let (entries, members) = mapped(index(&mut source, true)?);
        return Ok(Box::new(TarArchive {
            format: Format::Tar,
            entries,
            members,
            source: Source::Plain(source),
            scratch: vec![0u8; WINDOW],
            stream: None,
        }));
    };

    let rest = BufReader::with_capacity(WINDOW, Cursor::new(head).chain(file));
    let mut decoder = kind.decoder(rest)?;
    let mut peel = vec![0u8; BLOCK];
    let read = read_up_to(&mut decoder, &mut peel).map_err(io_error)?;
    peel.truncate(read);

    if is_tar(&peel) {
        let mut source: Box<dyn Read + Send> = Box::new(Cursor::new(peel).chain(decoder));
        let (entries, members) = mapped(index(&mut source, true)?);
        return Ok(Box::new(TarArchive {
            format: kind.format(),
            entries,
            members,
            source: Source::Stream {
                kind,
                path: path.to_path_buf(),
            },
            scratch: vec![0u8; WINDOW],
            stream: None,
        }));
    }

    // Not a TAR, so the payload is a single member. Its size is only known once the stream has been
    // walked to the end, which is the one full pass a compressed member costs when it is opened.
    let mut size = peel.len() as u64;
    size += io::copy(&mut decoder, &mut io::sink()).map_err(io_error)?;
    let entry = Entry {
        index: 0,
        name: without_compressor(path),
        is_directory: false,
        size,
        compressed: std::fs::metadata(path).map(|data| data.len()).unwrap_or(size),
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: modified_ms(path),
        attributes: 0o100000 | 0o644,
    };

    Ok(Box::new(TarArchive {
        format: kind.format(),
        entries: vec![entry],
        members: vec![Spot {
            data: 0,
            header: 0,
            unsupported: None,
        }],
        source: Source::Stream {
            kind,
            path: path.to_path_buf(),
        },
        scratch: vec![0u8; WINDOW],
        stream: None,
    }))
}

/// Opens a plain TAR so its members can be taken out of the file itself: the same index as [`open`],
/// over a handle that may also cut the file.
///
/// A TAR inside a compressor has no headers in the file at all — the offsets belong to the
/// decompressed stream — so there is nothing to cut and the call answers [`Error::Unsupported`].
pub(crate) fn open_for_drain(path: &Path, _options: OpenOptions) -> Result<Box<dyn Drain>> {
    let mut source = FileOptions::new().read(true).write(true).open(path)?;

    let mut head = vec![0u8; BLOCK];
    let read = read_up_to(&mut source, &mut head)?;
    head.truncate(read);

    if let Some(kind) = Kind::sniff(&head, path) {
        return Err(Error::Unsupported(format!(
            "a {:?} archive cannot be extracted in place",
            kind.format()
        )));
    }

    source.seek(SeekFrom::Start(0))?;
    let (entries, members) = split(index(&mut source, false)?);

    Ok(Box::new(TarArchive {
        format: Format::Tar,
        entries,
        members,
        source: Source::Plain(source),
        scratch: vec![0u8; WINDOW],
        stream: None,
    }))
}

/// Starts a TAR, or one of the streams it travels in.
pub fn create(format: Format, path: &Path, options: CreateOptions) -> Result<Box<dyn ArchiveWriter>> {
    if options.encrypt_header {
        return Err(Error::Unsupported(format!(
            "{} archives cannot encrypt their header",
            format.id()
        )));
    }

    if options.encryption != Encryption::None || options.password.is_some() {
        return Err(Error::Unsupported(format!(
            "{} archives cannot be encrypted",
            format.id()
        )));
    }

    let file = BufWriter::with_capacity(WINDOW, File::create(path)?);
    let out = match format {
        Format::Tar => Sink::Plain(file),
        Format::Gzip => Sink::Gzip(GzipWriter::new(file, options.level)?),
        Format::Bzip2 => Sink::Coded(codec::encoder(Method::Bzip2, options.level, Box::new(file))?),
        Format::Xz => Sink::Coded(codec::encoder(Method::Xz, options.level, Box::new(file))?),
        Format::Zstd => Sink::Coded(codec::encoder(Method::Zstd, options.level, Box::new(file))?),
        other => return Err(Error::Unsupported(format!("writing {other:?} as a tar"))),
    };
    Ok(Box::new(TarWriter { out }))
}

struct TarArchive {
    format: Format,
    entries: Vec<Entry>,
    /// One per entry, in the same order: where the bytes are and whether they can be handed back.
    members: Vec<Spot>,
    source: Source,
    /// The streaming buffer, kept across members so a many-file archive does not allocate and
    /// zero one per member.
    scratch: Vec<u8>,
    /// The open compressed stream and how far it has been read, so sequential members of a
    /// compressed TAR share one decompression pass instead of reopening from the start.
    stream: Option<StreamCursor>,
}

/// One compressed source stream, read forward from its start.
struct StreamCursor {
    input: Reader,
    position: u64,
}

/// Where one member's bytes start, and why this reader refuses them when it does.
#[derive(Clone, Copy)]
struct Spot {
    /// The offset of the member's first byte in the uncompressed stream.
    data: u64,
    /// The offset of the member's own header, or of the PAX or GNU long-name header in front of it:
    /// in-place extraction cuts there, because the metadata belongs to the member it describes.
    header: u64,
    unsupported: Option<&'static str>,
}

/// What the archive is read through.
enum Source {
    /// An uncompressed TAR, seekable, so a member and a range of it are random reads.
    Plain(File),
    /// Cancel a TAR inside a stream; the offsets are into the decompressed bytes.
    Stream { kind: Kind, path: PathBuf },
}

impl Archive for TarArchive {
    fn format(&self) -> Format {
        self.format.clone()
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let Some(entry) = self.entries.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        let (size, is_directory) = (entry.size, entry.is_directory);
        let spot = self.members[index];
        if is_directory {
            return Ok(());
        }
        if let Some(reason) = spot.unsupported {
            return Err(Error::Unsupported(reason.to_string()));
        }

        match (&mut self.source, &mut self.stream, &mut self.scratch) {
            (Source::Plain(file), _, window) => {
                file.seek(SeekFrom::Start(spot.data))?;
                stream_exact(file, size, out, window)
            }
            (Source::Stream { kind, path }, cursor, window) => {
                let result = extract_stream(*kind, path, cursor, spot.data, size, out, window);

                if result.is_err() {
                    *cursor = None;
                }

                result
            }
        }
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
        let spot = self.members[index];
        if entry.is_directory || offset >= size {
            return Ok(());
        }
        let want = (size - offset).min(length as u64);

        match &mut self.source {
            Source::Plain(file) => {
                file.seek(SeekFrom::Start(spot.data + offset))?;
                stream_exact(file, want, out, &mut self.scratch)
            }
            Source::Stream { .. } => Err(Error::Unsupported(
                "a compressed tar cannot read a member from the middle".to_string(),
            )),
        }
    }
}

/// In-place extraction: a TAR needs no closing records, so a cut is the whole of it, and the two zero
/// blocks only come back when a cancellation leaves a prefix behind.
impl Drain for TarArchive {
    fn offsets(&self) -> Vec<u64> {
        self.members.iter().map(|spot| spot.header).collect()
    }

    fn cut(&mut self, at: u64) -> Result<()> {
        self.file_mut()?.set_len(at)?;
        Ok(())
    }

    fn seal(&mut self, length: u64) -> Result<()> {
        let file = self.file_mut()?;
        file.seek(SeekFrom::Start(length))?;
        file.write_all(&[0u8; BLOCK * 2])?;
        file.flush()?;

        Ok(())
    }
}

impl TarArchive {
    /// The archive's own file, which only a plain TAR has: a stream's offsets are into its
    /// decompressed bytes, and there is no file to cut.
    fn file_mut(&mut self) -> Result<&mut File> {
        match &mut self.source {
            Source::Plain(file) => Ok(file),
            Source::Stream { .. } => Err(Error::Unsupported(
                "a compressed tar cannot be extracted in place".to_string(),
            )),
        }
    }
}

/// The compressor a stream is wrapped in, named the way [`open`] has to pick it.
#[derive(Clone, Copy)]
enum Kind {
    Gzip,
    Bzip2,
    Xz,
    Zstd,
    Lzma,
    Lz4,
    Z,
}

impl Kind {
    /// The compressor the head's bytes name, or `None` when the file is the TAR itself.
    fn sniff(head: &[u8], path: &Path) -> Option<Self> {
        if head.starts_with(&[0x1F, 0x8B]) {
            return Some(Kind::Gzip);
        }
        if head.starts_with(b"BZh") {
            return Some(Kind::Bzip2);
        }
        if head.starts_with(&[0xFD, 0x37, 0x7A, 0x58, 0x5A, 0x00]) {
            return Some(Kind::Xz);
        }
        if head.starts_with(&[0x28, 0xB5, 0x2F, 0xFD]) {
            return Some(Kind::Zstd);
        }
        if head.starts_with(&[0x04, 0x22, 0x4D, 0x18]) {
            return Some(Kind::Lz4);
        }
        if head.starts_with(&[0x1F, 0x9D]) {
            return Some(Kind::Z);
        }

        // Neither `.lzma` nor `.Z` has a signature of its own, so the name has to say. `.gz` ends
        // with `.z` as well, which is why it is spelled out.
        let name = file_name(path).to_ascii_lowercase();
        if name.ends_with(".lzma") || name.ends_with(".lzma86") {
            return Some(Kind::Lzma);
        }
        if name.ends_with(".lz4") {
            return Some(Kind::Lz4);
        }
        if name.ends_with(".z") && !name.ends_with(".gz") {
            return Some(Kind::Z);
        }
        None
    }

    fn format(self) -> Format {
        match self {
            Kind::Gzip => Format::Gzip,
            Kind::Bzip2 => Format::Bzip2,
            Kind::Xz => Format::Xz,
            Kind::Zstd => Format::Zstd,
            Kind::Lzma => Format::Lzma,
            Kind::Lz4 => Format::Lz4,
            Kind::Z => Format::Compress,
        }
    }

    fn method(self) -> Method {
        match self {
            Kind::Bzip2 => Method::Bzip2,
            Kind::Xz => Method::Xz,
            Kind::Zstd => Method::Zstd,
            Kind::Lzma => Method::Lzma,
            _ => Method::Store,
        }
    }

    /// Wraps a stream in the decoder this kind names.
    fn decoder<I: BufRead + Send + 'static>(self, input: I) -> Result<Reader> {
        Ok(match self {
            Kind::Gzip => Box::new(Gzip::new(input)?),
            Kind::Lz4 => codec::lz4::decoder(Box::new(input), None)?,
            Kind::Z => codec::z::decoder(Box::new(input), None)?,
            // bzip2, xz, zstd and the `.lzma` header are the codecs' own business.
            other => codec::decoder(other.method(), Box::new(input), None)?,
        })
    }

    /// Wraps the archive's own file in the decoder.
    fn open(self, path: &Path) -> Result<Reader> {
        self.decoder(BufReader::with_capacity(WINDOW, File::open(path)?))
    }
}

/// A stream a walk can move through: seeking when the bytes are on disk, reading when they are not.
trait Skippable: Read {
    fn skip(&mut self, bytes: u64) -> Result<()>;
}

impl Skippable for File {
    fn skip(&mut self, bytes: u64) -> Result<()> {
        self.seek(SeekFrom::Current(bytes as i64))?;
        Ok(())
    }
}

impl Skippable for Box<dyn Read + Send> {
    fn skip(&mut self, bytes: u64) -> Result<()> {
        skip(self, bytes)
    }
}

/// The name a header carries in its own fields, and the order a PAX header leaves behind.
#[derive(Clone, Default)]
struct Pax {
    path: Option<String>,
    size: Option<u64>,
    mtime: Option<i64>,
    /// Whether the member is a sparse file, whose stored bytes are not its logical contents.
    sparse: bool,
}

impl Pax {
    /// `other` wins where it says anything, which is how a per-entry record beats a global one.
    fn merge(&mut self, other: &Pax) {
        if other.path.is_some() {
            self.path.clone_from(&other.path);
        }
        if other.size.is_some() {
            self.size = other.size;
        }
        if other.mtime.is_some() {
            self.mtime = other.mtime;
        }
        self.sparse |= other.sparse;
    }
}

/// What the headers just before a member asked it to be renamed or resized to.
#[derive(Default)]
struct Pending {
    pax: Pax,
    name: Option<String>,
}

/// One raw member found by the header walk, plus the small `pathname` payload a Unity package
/// candidate carries.
struct RawMember {
    entry: Entry,
    spot: Spot,
    pathname: Option<Vec<u8>>,
}

/// Walks the headers and builds the index. Only candidate `32hex/pathname` payloads are read,
/// and only when `collect_pathnames` is set; no other member data is touched.
fn index<S: Skippable>(input: &mut S, collect_pathnames: bool) -> Result<Vec<RawMember>> {
    let mut found: Vec<RawMember> = Vec::new();
    let mut pos = 0u64;
    let mut global = Pax::default();
    let mut pending = Pending::default();
    // Where the metadata headers of the member being described started, when it has any.
    let mut meta_start: Option<u64> = None;

    loop {
        let mut block = [0u8; BLOCK];
        let read = read_up_to(input, &mut block).map_err(io_error)?;
        if read == 0 {
            break;
        }
        if read < BLOCK {
            if block[..read].iter().all(|&byte| byte == 0) {
                break;
            }
            return Err(Error::Damaged(
                "the archive ends inside a header".to_string(),
            ));
        }
        if block.iter().all(|&byte| byte == 0) {
            break;
        }
        checksum(&block)?;

        let size = number(&block[124..136])?;
        if size < 0 {
            return Err(Error::Damaged("a member has a negative size".to_string()));
        }
        let size = size as u64;
        let flag = block[156];
        let mut advance = BLOCK as u64 + padded(size)?;

        match flag {
            // A PAX header describes the member after it; a global one describes all of them, so it
            // is not part of any single member and cutting at it would take the rest with it.
            b'x' | b'g' => {
                if flag == b'x' {
                    meta_start.get_or_insert(pos);
                }
                let payload = metadata(input, size)?;
                let records = pax(&payload)?;
                if flag == b'g' {
                    global.merge(&records);
                } else {
                    pending.pax.merge(&records);
                }
                input.skip(padded(size)? - size)?;
            }
            // A GNU long name sits in its own member, NUL-terminated.
            b'L' => {
                meta_start.get_or_insert(pos);
                pending.name = Some(text(&metadata(input, size)?));
                input.skip(padded(size)? - size)?;
            }
            b'K' => {
                meta_start.get_or_insert(pos);
                metadata(input, size)?;
                input.skip(padded(size)? - size)?;
            }
            // A volume label is not a member.
            b'V' => input.skip(padded(size)?)?,
            _ => {
                let mut name = text(&block[..100]);
                let prefix = if &block[257..263] == b"ustar\0" {
                    text(&block[345..500])
                } else {
                    String::new()
                };
                if !prefix.is_empty() && !name.is_empty() {
                    name = format!("{prefix}/{name}");
                }
                if let Some(long) = pending.name.take() {
                    name = long;
                }

                let mut records = global.clone();
                records.merge(&pending.pax);
                pending.pax = Pax::default();
                if let Some(path) = records.path {
                    name = path;
                }

                // A sparse member's stored bytes are not its contents, and its PAX size describes
                // the file rather than the block on disk, so the header's size is what to skip.
                let data = if records.sparse {
                    size
                } else {
                    records.size.unwrap_or(size)
                };
                let stored = padded(data)?;
                let mode = number(&block[100..108]).unwrap_or(0o644) as u32;
                let modified = records.mtime.or_else(|| {
                    number(&block[136..148])
                        .ok()
                        .filter(|&seconds| seconds > 0)
                        .map(|seconds| seconds.saturating_mul(1000))
                });
                let sparse = records.sparse || flag == b'S';
                let entry = Entry {
                    index: found.len(),
                    name: forward_slashes(&name),
                    is_directory: matches!(flag, b'5' | b'D') || name.ends_with('/'),
                    size: data,
                    compressed: data,
                    crc32: 0,
                    method: Method::Store,
                    encrypted: false,
                    modified,
                    attributes: attributes(flag, mode),
                };
                let wants_pathname = collect_pathnames
                    && !sparse
                    && !entry.is_directory
                    && data <= PATHNAME_LIMIT
                    && guid_member(&entry.name).is_some_and(|(_, rest)| rest == "pathname");
                let pathname = if wants_pathname {
                    let mut bytes = vec![0u8; data as usize];
                    input.read_exact(&mut bytes).map_err(io_error)?;
                    input.skip(stored - data)?;
                    Some(bytes)
                } else {
                    input.skip(stored)?;
                    None
                };
                found.push(RawMember {
                    entry,
                    spot: Spot {
                        data: pos + BLOCK as u64,
                        header: meta_start.take().unwrap_or(pos),
                        unsupported: sparse.then_some("GNU sparse members"),
                    },
                    pathname,
                });
                advance = BLOCK as u64 + stored;
            }
        }
        pos += advance;
    }

    Ok(found)
}

/// Splits the pairs the walk returns into the two lists the archive keeps.
fn split(found: Vec<RawMember>) -> (Vec<Entry>, Vec<Spot>) {
    found
        .into_iter()
        .map(|raw| (raw.entry, raw.spot))
        .unzip()
}

/// The two lists the archive keeps after rewriting complete Unity package GUID groups into their
/// project paths. Archives with no recognized groups come back exactly as the walk found them.
fn mapped(found: Vec<RawMember>) -> (Vec<Entry>, Vec<Spot>) {
    rewrite_unitypackage(found).into_iter().unzip()
}

/// Whether a name is exactly a 32-hex GUID.
fn is_guid(name: &str) -> bool {
    name.len() == 32 && name.bytes().all(|byte| byte.is_ascii_hexdigit())
}

/// The top-level 32-hex GUID directory and the rest of a member name after it.
fn guid_member(name: &str) -> Option<(&str, &str)> {
    let (guid, rest) = name.split_once('/')?;
    is_guid(guid).then_some((guid, rest))
}

/// A `pathname` payload as a safe relative path, or `None` when the group must stay raw.
fn parse_pathname(bytes: &[u8]) -> Option<String> {
    let bytes = bytes.strip_prefix(&[0xEF, 0xBB, 0xBF]).unwrap_or(bytes);
    let mut end = bytes.len();
    while end > 0 && matches!(bytes[end - 1], b'\r' | b'\n' | 0) {
        end -= 1;
    }
    let text = std::str::from_utf8(&bytes[..end]).ok()?;
    if text.is_empty() {
        return None;
    }
    let text = text.replace('\\', "/");
    if text.starts_with('/') {
        return None;
    }
    for segment in text.split('/') {
        if segment.is_empty() || segment == "." || segment == ".." {
            return None;
        }
        if segment
            .chars()
            .any(|ch| ch == ':' || ch.is_control())
        {
            return None;
        }
    }
    Some(text)
}

struct GuidGroup {
    pathname: Option<String>,
    pathname_index: usize,
    pathname_modified: Option<i64>,
    has_asset: bool,
    dir_emitted: bool,
    asset_used: bool,
    meta_used: bool,
}

impl GuidGroup {
    fn recognized(&self) -> bool {
        self.pathname.is_some()
    }
}

/// Rewrites `32hex/{pathname,asset,asset.meta,preview.png}` groups into the project tree.
///
/// A recognized group exposes `asset` at its pathname and `asset.meta` at `<pathname>.meta`, hides
/// `preview.png` and the pathname carrier, and synthesizes a directory at the pathname when `asset`
/// is absent, including for a pathname-only group. Unexpected members of a recognized group stay
/// under their original GUID name; invalid or missing-pathname groups stay entirely raw.
fn rewrite_unitypackage(found: Vec<RawMember>) -> Vec<(Entry, Spot)> {
    let mut groups: HashMap<String, GuidGroup> = HashMap::new();
    for (index, raw) in found.iter().enumerate() {
        let Some((guid, rest)) = guid_member(&raw.entry.name) else {
            continue;
        };
        let group = groups
            .entry(guid.to_string())
            .or_insert_with(|| GuidGroup {
                pathname: None,
                pathname_index: usize::MAX,
                pathname_modified: None,
                has_asset: false,
                dir_emitted: false,
                asset_used: false,
                meta_used: false,
            });
        match rest {
            "pathname" if !raw.entry.is_directory && group.pathname_index == usize::MAX => {
                group.pathname_index = index;
                group.pathname_modified = raw.entry.modified;
                group.pathname = raw.pathname.as_deref().and_then(parse_pathname);
            }
            "asset" if !raw.entry.is_directory => group.has_asset = true,
            _ => {}
        }
    }

    let mut out: Vec<(Entry, Spot)> = Vec::with_capacity(found.len());
    for (raw_index, raw) in found.into_iter().enumerate() {
        // Some TAR writers name a directory as the bare GUID without a trailing slash.
        if raw.entry.is_directory && is_guid(&raw.entry.name) {
            if groups.get(&raw.entry.name).is_some_and(GuidGroup::recognized) {
                continue;
            }
            push_raw(&mut out, raw);
            continue;
        }
        let Some((guid, rest)) = guid_member(&raw.entry.name) else {
            push_raw(&mut out, raw);
            continue;
        };
        let guid = guid.to_string();
        let rest = rest.to_string();
        if !groups.get(&guid).is_some_and(GuidGroup::recognized) {
            push_raw(&mut out, raw);
            continue;
        }
        let group = groups.get_mut(&guid).expect("the group was just checked");
        let pathname = group.pathname.clone().expect("a recognized group has a pathname");
        if !group.has_asset && !group.dir_emitted {
            group.dir_emitted = true;
            out.push((
                Entry {
                    index: out.len(),
                    name: pathname.clone(),
                    is_directory: true,
                    size: 0,
                    compressed: 0,
                    crc32: 0,
                    method: Method::Store,
                    encrypted: false,
                    modified: group.pathname_modified,
                    attributes: 0o040000 | 0o755,
                },
                Spot {
                    data: 0,
                    header: 0,
                    unsupported: None,
                },
            ));
        }
        match rest.as_str() {
            "" if raw.entry.is_directory => {}
            "pathname" if raw_index == group.pathname_index => {}
            "preview.png" => {}
            "asset" if !raw.entry.is_directory && !group.asset_used => {
                group.asset_used = true;
                let mut entry = raw.entry;
                entry.index = out.len();
                entry.name = pathname;
                entry.is_directory = false;
                out.push((entry, raw.spot));
            }
            "asset.meta" if !raw.entry.is_directory && !group.meta_used => {
                group.meta_used = true;
                let mut entry = raw.entry;
                entry.index = out.len();
                entry.name = format!("{pathname}.meta");
                entry.is_directory = false;
                out.push((entry, raw.spot));
            }
            _ => push_raw(&mut out, raw),
        }
    }
    out
}

fn push_raw(out: &mut Vec<(Entry, Spot)>, mut raw: RawMember) {
    raw.entry.index = out.len();
    out.push((raw.entry, raw.spot));
}

/// The size of a member rounded up to whole blocks, the way the format pads it.
fn padded(size: u64) -> Result<u64> {
    size.checked_next_multiple_of(BLOCK as u64)
        .ok_or_else(|| Error::Damaged("a member size is out of range".to_string()))
}

/// Rejects a header whose checksum does not agree with its own bytes.
fn checksum(block: &[u8; BLOCK]) -> Result<()> {
    let stored = number(&block[148..156])?;
    let mut unsigned = 0u32;
    let mut signed = 0i32;
    for (at, &byte) in block.iter().enumerate() {
        // The checksum field counts as spaces while the checksum is computed.
        let byte = if (148..156).contains(&at) { b' ' } else { byte };
        unsigned += u32::from(byte);
        signed += i32::from(byte as i8);
    }
    if stored != i64::from(unsigned) && stored != i64::from(signed) {
        return Err(Error::Damaged(format!(
            "a tar header's checksum is {stored}, its bytes say {unsigned}"
        )));
    }
    Ok(())
}

/// An octal field, or the base-256 field a size beyond eleven octal digits needs.
fn number(field: &[u8]) -> Result<i64> {
    if field.first().is_some_and(|first| first & 0x80 != 0) {
        let mut value = i128::from(field[0] & 0x7F);
        for &byte in &field[1..] {
            value = (value << 8) | i128::from(byte);
        }
        if field[0] & 0x40 != 0 {
            value -= 1i128 << (field.len() * 8 - 1);
        }
        return i64::try_from(value)
            .map_err(|_| Error::Damaged("a tar number does not fit in 64 bits".to_string()));
    }

    let mut value = 0i64;
    let mut digits = false;
    for &byte in field {
        match byte {
            b'0'..=b'7' => {
                value = value.saturating_mul(8).saturating_add(i64::from(byte - b'0'));
                digits = true;
            }
            b' ' | 0 if !digits => {}
            _ => break,
        }
    }
    Ok(value)
}

/// Reads a member's whole payload, for the metadata members that are small by definition.
fn metadata<S: Read>(input: &mut S, size: u64) -> Result<Vec<u8>> {
    if size > META {
        return Err(Error::Damaged(
            "a tar metadata record is larger than any real one".to_string(),
        ));
    }
    let mut bytes = vec![0u8; size as usize];
    input.read_exact(&mut bytes).map_err(io_error)?;
    Ok(bytes)
}

/// Reads the `key=value` records of a PAX header.
fn pax(bytes: &[u8]) -> Result<Pax> {
    let mut records = Pax::default();
    let mut rest = bytes;

    while !rest.is_empty() {
        let Some(space) = rest.iter().position(|&byte| byte == b' ') else {
            break;
        };
        let length = std::str::from_utf8(&rest[..space])
            .ok()
            .and_then(|text| text.parse::<usize>().ok());
        let Some(length) = length else { break };
        if length <= space + 1 || length > rest.len() {
            return Err(Error::Damaged(
                "a PAX record does not match its own length".to_string(),
            ));
        }
        let record = &rest[space + 1..length];
        let record = record.strip_suffix(b"\n").unwrap_or(record);
        let at = record.iter().position(|&byte| byte == b'=');
        let (key, value) = match at {
            Some(at) => (&record[..at], &record[at + 1..]),
            None => (record, &record[record.len()..]),
        };

        if key == b"path".as_slice() {
            records.path = Some(String::from_utf8_lossy(value).into_owned());
        } else if key == b"size".as_slice() {
            records.size = std::str::from_utf8(value)
                .ok()
                .and_then(|text| text.parse().ok());
        } else if key == b"mtime".as_slice() {
            records.mtime = std::str::from_utf8(value).ok().and_then(seconds_ms);
        } else if key.starts_with(b"GNU.sparse") {
            // The map of a sparse file, which this reader does not reassemble.
            records.sparse = true;
        }
        rest = &rest[length..];
    }

    Ok(records)
}

/// A PAX time: seconds since the epoch, with an optional fraction.
fn seconds_ms(text: &str) -> Option<i64> {
    let seconds = text.parse::<f64>().ok()?;
    Some((seconds * 1000.0).round() as i64)
}

/// The text of a NUL-padded header field.
fn text(field: &[u8]) -> String {
    let end = field
        .iter()
        .position(|&byte| byte == 0)
        .unwrap_or(field.len());
    String::from_utf8_lossy(&field[..end]).into_owned()
}

/// A member name as the rest of the engine wants it: forward slashes and nothing before them.
fn forward_slashes(name: &str) -> String {
    name.replace('\\', "/").trim_start_matches('/').to_string()
}

/// The attribute word: the mode, plus the file type a POSIX world stores beside it.
fn attributes(flag: u8, mode: u32) -> u32 {
    let kind = match flag {
        b'2' => 0o120000,
        b'5' | b'D' => 0o040000,
        b'3' => 0o020000,
        b'4' => 0o060000,
        b'6' => 0o010000,
        _ => 0o100000,
    };
    kind | (mode & 0o7777)
}

fn is_tar(head: &[u8]) -> bool {
    head.len() > 262 && &head[257..262] == b"ustar"
}

fn file_name(path: &Path) -> String {
    path.file_name()
        .and_then(|name| name.to_str())
        .unwrap_or_default()
        .to_string()
}

/// The name a single compressed member gets: the file's, without the compressor's extension.
fn without_compressor(path: &Path) -> String {
    let name = file_name(path);
    let lower = name.to_ascii_lowercase();
    for suffix in [".gz", ".bz2", ".xz", ".zst", ".lzma", ".lz4", ".z"] {
        if lower.ends_with(suffix) && name.len() > suffix.len() {
            return name[..name.len() - suffix.len()].to_string();
        }
    }
    name
}

fn modified_ms(path: &Path) -> Option<i64> {
    let modified = std::fs::metadata(path).ok()?.modified().ok()?;
    let since = modified.duration_since(std::time::UNIX_EPOCH).ok()?;
    Some(since.as_millis() as i64)
}

/// Moves an input past `bytes`, failing when the stream ends first.
fn skip(input: &mut dyn Read, bytes: u64) -> Result<()> {
    let moved = io::copy(&mut input.take(bytes), &mut io::sink()).map_err(io_error)?;
    if moved < bytes {
        return Err(Error::Damaged(
            "the archive ends inside a member".to_string(),
        ));
    }
    Ok(())
}

/// Extracts one member from the shared compressed stream, reopening it only when a caller asks
/// for an offset before the current position.
fn extract_stream(
    kind: Kind,
    path: &Path,
    cursor: &mut Option<StreamCursor>,
    offset: u64,
    size: u64,
    out: &mut dyn Write,
    window: &mut [u8],
) -> Result<()> {
    if cursor.as_ref().is_none_or(|state| state.position > offset) {
        *cursor = Some(StreamCursor {
            input: kind.open(path)?,
            position: 0,
        });
    }

    let current = cursor.as_mut().expect("the stream cursor was just opened");
    let gap = offset - current.position;

    if gap > 0 {
        skip_exact(&mut *current.input, gap, window)?;
    }

    stream_exact(&mut *current.input, size, out, window)?;
    current.position = offset
        .checked_add(size)
        .ok_or_else(|| Error::Other("a TAR member offset overflows".to_string()))?;
    Ok(())
}

/// Moves a stream past exactly `bytes`, using the archive's reusable window.
fn skip_exact(input: &mut dyn Read, bytes: u64, window: &mut [u8]) -> Result<()> {
    let mut left = bytes;

    while left > 0 {
        let ask = window.len().min(left as usize);
        let read = input.read(&mut window[..ask]).map_err(io_error)?;

        if read == 0 {
            return Err(Error::Damaged(
                "the archive ends inside a member".to_string(),
            ));
        }

        left -= read as u64;
    }

    Ok(())
}

/// Copies exactly `want` bytes of a member into `out`, reusing the archive's streaming window.
fn stream_exact(
    input: &mut dyn Read,
    want: u64,
    out: &mut dyn Write,
    window: &mut [u8],
) -> Result<()> {
    let mut left = want;
    while left > 0 {
        let ask = window.len().min(left as usize);
        let read = input.read(&mut window[..ask]).map_err(io_error)?;
        if read == 0 {
            return Err(Error::Damaged(
                "the member ends before its size says".to_string(),
            ));
        }
        out.write_all(&window[..read])?;
        left -= read as u64;
    }
    Ok(())
}

/// Reads until the buffer is full or the input ends, which a single `read` may not do.
fn read_up_to(input: &mut impl Read, out: &mut [u8]) -> io::Result<usize> {
    let mut at = 0;
    while at < out.len() {
        match input.read(&mut out[at..]) {
            Ok(0) => break,
            Ok(read) => at += read,
            Err(error) if error.kind() == io::ErrorKind::Interrupted => {}
            Err(error) => return Err(error),
        }
    }
    Ok(at)
}

/// A decoder that says "damaged" keeps that meaning; everything else is an i/o error.
fn io_error(error: io::Error) -> Error {
    match error.kind() {
        io::ErrorKind::InvalidData | io::ErrorKind::UnexpectedEof => {
            Error::Damaged(error.to_string())
        }
        _ => Error::Io(error),
    }
}

/// A gzip stream: the members' framing is written here, the deflate body is `flate2`'s.
///
/// The framing cannot go through [`codec::deflate`] because a container that wraps a tar has to know
/// exactly where a member's body ends, to read the trailer and to find the next member; a boxed
/// reader does not say how much of it the decompressor consumed.
struct Gzip<R: BufRead> {
    body: Option<DeflateDecoder<R>>,
    crc: Hasher,
    isize: u32,
}

impl<R: BufRead> Gzip<R> {
    fn new(mut input: R) -> Result<Self> {
        header(&mut input).map_err(io_error)?;
        Ok(Self {
            body: Some(DeflateDecoder::new(input)),
            crc: Hasher::new(),
            isize: 0,
        })
    }
}

impl<R: BufRead> Read for Gzip<R> {
    fn read(&mut self, out: &mut [u8]) -> io::Result<usize> {
        loop {
            let Some(body) = self.body.as_mut() else {
                return Ok(0);
            };
            let read = body.read(out)?;
            if read > 0 {
                self.crc.update(&out[..read]);
                self.isize = self.isize.wrapping_add(read as u32);
                return Ok(read);
            }

            // The member's body ended: the trailer says what it should have been.
            let mut input = self.body.take().expect("the body just ended").into_inner();
            let mut trailer = [0u8; 8];
            input.read_exact(&mut trailer)?;
            let crc = u32::from_le_bytes(trailer[..4].try_into().expect("four bytes"));
            let isize = u32::from_le_bytes(trailer[4..].try_into().expect("four bytes"));
            if crc != self.crc.clone().finalize() {
                return Err(damaged("gzip: a member's CRC does not match its bytes"));
            }
            if isize != self.isize {
                return Err(damaged("gzip: a member's length does not match its header"));
            }
            self.crc = Hasher::new();
            self.isize = 0;

            // Members follow each other directly; anything else is trailing rubbish.
            if !input.fill_buf()?.starts_with(&[0x1F, 0x8B]) {
                return Ok(0);
            }
            header(&mut input)?;
            self.body = Some(DeflateDecoder::new(input));
        }
    }
}

/// Reads one gzip member header, including the optional fields it announces.
fn header<R: BufRead>(input: &mut R) -> io::Result<()> {
    let mut head = [0u8; 10];
    input.read_exact(&mut head)?;
    if head[0] != 0x1F || head[1] != 0x8B {
        return Err(damaged("gzip: the magic bytes are missing"));
    }
    if head[2] != 8 {
        return Err(damaged("gzip: the body is not deflate"));
    }
    let flags = head[3];
    if flags & 0xE0 != 0 {
        return Err(damaged("gzip: a reserved header flag is set"));
    }

    let mut crc = Hasher::new();
    crc.update(&head);

    if flags & 0x04 != 0 {
        let mut length = [0u8; 2];
        input.read_exact(&mut length)?;
        crc.update(&length);
        let mut extra = vec![0u8; usize::from(u16::from_le_bytes(length))];
        input.read_exact(&mut extra)?;
        crc.update(&extra);
    }
    for flag in [0x08, 0x10] {
        if flags & flag == 0 {
            continue;
        }
        let mut field = Vec::new();
        input.read_until(0, &mut field)?;
        if field.last() != Some(&0) {
            return Err(damaged("gzip: a header text field runs past the file"));
        }
        crc.update(&field);
    }
    if flags & 0x02 != 0 {
        let mut check = [0u8; 2];
        input.read_exact(&mut check)?;
        if u16::from_le_bytes(check) != (crc.finalize() & 0xFFFF) as u16 {
            return Err(damaged("gzip: the header checksum does not match"));
        }
    }
    Ok(())
}

/// Writes a gzip stream: the header, the deflate body, and the CRC and length it ends with.
struct GzipWriter<W: Write> {
    body: DeflateEncoder<W>,
    crc: Hasher,
    isize: u32,
}

impl<W: Write> GzipWriter<W> {
    fn new(mut out: W, level: u8) -> io::Result<Self> {
        // Magic, deflate, no flags, no timestamp, no extra flags, an unknown system.
        out.write_all(&[0x1F, 0x8B, 8, 0, 0, 0, 0, 0, 0, 0xFF])?;
        Ok(Self {
            body: DeflateEncoder::new(out, Compression::new(level.min(9) as u32)),
            crc: Hasher::new(),
            isize: 0,
        })
    }

    fn finish(self) -> io::Result<W> {
        let mut out = self.body.finish()?;
        out.write_all(&self.crc.finalize().to_le_bytes())?;
        out.write_all(&self.isize.to_le_bytes())?;
        out.flush()?;
        Ok(out)
    }
}

impl<W: Write> Write for GzipWriter<W> {
    fn write(&mut self, bytes: &[u8]) -> io::Result<usize> {
        let written = self.body.write(bytes)?;
        self.crc.update(&bytes[..written]);
        self.isize = self.isize.wrapping_add(written as u32);
        Ok(written)
    }

    fn flush(&mut self) -> io::Result<()> {
        self.body.flush()
    }
}

/// Everything a tar writer writes into, so the stream formats are one variant each.
enum Sink {
    Plain(BufWriter<File>),
    Gzip(GzipWriter<BufWriter<File>>),
    /// bzip2, xz and zstd, whose writer finishes its stream when it is dropped.
    Coded(Box<dyn Write + Send>),
}

impl Sink {
    fn finish(self) -> Result<()> {
        match self {
            Sink::Plain(mut out) => {
                out.flush()?;
                out.into_inner()
                    .map_err(|error| Error::Io(error.into_error()))?
                    .sync_all()?;
                Ok(())
            }
            Sink::Gzip(out) => {
                let mut out = out.finish()?;
                out.flush()?;
                out.into_inner()
                    .map_err(|error| Error::Io(error.into_error()))?
                    .sync_all()?;
                Ok(())
            }
            Sink::Coded(mut out) => {
                out.flush()?;
                drop(out);
                Ok(())
            }
        }
    }
}

impl Write for Sink {
    fn write(&mut self, bytes: &[u8]) -> io::Result<usize> {
        match self {
            Sink::Plain(out) => out.write(bytes),
            Sink::Gzip(out) => out.write(bytes),
            Sink::Coded(out) => out.write(bytes),
        }
    }

    fn flush(&mut self) -> io::Result<()> {
        match self {
            Sink::Plain(out) => out.flush(),
            Sink::Gzip(out) => out.flush(),
            Sink::Coded(out) => out.flush(),
        }
    }
}

struct TarWriter {
    out: Sink,
}

impl ArchiveWriter for TarWriter {
    fn add_file(
        &mut self,
        name: &str,
        source: &mut dyn Read,
        size: u64,
        modified: Option<i64>,
    ) -> Result<()> {
        self.member(name, size, b'0', 0o644, modified)?;
        // The header has already promised `size`, so a short source is filled in, not reneged on.
        let copied = io::copy(&mut source.take(size), &mut self.out)?;
        if copied < size {
            self.zeros(size - copied)?;
        }
        self.pad(size)
    }

    fn add_directory(&mut self, name: &str) -> Result<()> {
        let name = if name.ends_with('/') {
            name.to_string()
        } else {
            format!("{name}/")
        };
        self.member(&name, 0, b'5', 0o755, None)
    }

    fn finish(self: Box<Self>) -> Result<()> {
        let Self { mut out } = *self;
        out.write_all(&[0u8; BLOCK * 2])?;
        out.finish()
    }
}

impl TarWriter {
    /// Writes the name — as a PAX record when it does not fit a ustar header — and the header.
    fn member(&mut self, name: &str, size: u64, flag: u8, mode: u32, modified: Option<i64>) -> Result<()> {
        let name = forward_slashes(name);
        let seconds = modified.unwrap_or(0) / 1000;
        if let Some((prefix, short)) = split_name(&name) {
            return self.header(short, prefix, size, flag, mode, seconds);
        }

        // The name needs a PAX record, then a header whose own name is only a short stand-in.
        let record = pax_record("path", &name);
        let stand_in = short_name(&name);
        self.header(&stand_in, "", record.len() as u64, b'x', 0o644, seconds)?;
        self.out.write_all(&record)?;
        self.pad(record.len() as u64)?;
        self.header(&stand_in, "", size, flag, mode, seconds)
    }

    fn header(
        &mut self,
        name: &str,
        prefix: &str,
        size: u64,
        flag: u8,
        mode: u32,
        seconds: i64,
    ) -> Result<()> {
        let mut block = [0u8; BLOCK];
        block[..name.len()].copy_from_slice(name.as_bytes());
        put_number(&mut block[100..108], u64::from(mode));
        put_number(&mut block[124..136], size);
        put_number(&mut block[136..148], seconds.max(0) as u64);
        block[148..156].fill(b' ');
        block[156] = flag;
        block[257..263].copy_from_slice(b"ustar\0");
        block[263..265].copy_from_slice(b"00");
        if !prefix.is_empty() {
            block[345..345 + prefix.len()].copy_from_slice(prefix.as_bytes());
        }

        let sum: u32 = block.iter().map(|&byte| u32::from(byte)).sum();
        block[148..156].copy_from_slice(format!("{sum:06o}\0 ").as_bytes());
        self.out.write_all(&block)?;
        Ok(())
    }

    /// Fills the rest of the block the last write started.
    fn pad(&mut self, size: u64) -> Result<()> {
        let leftover = (BLOCK as u64 - size % BLOCK as u64) % BLOCK as u64;
        self.zeros(leftover)
    }

    fn zeros(&mut self, mut bytes: u64) -> Result<()> {
        let zeros = [0u8; BLOCK];
        while bytes > 0 {
            let write = bytes.min(BLOCK as u64) as usize;
            self.out.write_all(&zeros[..write])?;
            bytes -= write as u64;
        }
        Ok(())
    }
}

/// The ustar split of a name into its prefix and name fields, when both fit.
fn split_name(name: &str) -> Option<(&str, &str)> {
    if name.len() <= 100 {
        return Some(("", name));
    }
    for (at, _) in name.match_indices('/').rev() {
        let (prefix, rest) = name.split_at(at);
        let rest = &rest[1..];
        if !prefix.is_empty() && prefix.len() <= 155 && !rest.is_empty() && rest.len() <= 100 {
            return Some((prefix, rest));
        }
    }
    None
}

/// The stand-in a PAX override leaves in the header's own name field.
fn short_name(name: &str) -> String {
    let trimmed = name.trim_end_matches('/');
    let base = trimmed.rsplit('/').next().unwrap_or(trimmed);
    let base = if base.is_empty() { trimmed } else { base };
    let mut end = base.len().min(100);
    while end > 0 && !base.is_char_boundary(end) {
        end -= 1;
    }
    base[..end].to_string()
}

/// One PAX record: its own length, then `key=value`, then a newline.
fn pax_record(key: &str, value: &str) -> Vec<u8> {
    let body = format!(" {key}={value}\n");
    let mut length = body.len() + 1;
    loop {
        let total = length.to_string().len() + body.len();
        if total == length {
            break;
        }
        length = total;
    }
    let mut record = length.to_string().into_bytes();
    record.extend_from_slice(body.as_bytes());
    record
}

/// Writes an octal field, and a base-256 one when the value outgrows the field's digits.
fn put_number(field: &mut [u8], value: u64) {
    let digits = field.len() - 1;
    if value < 1u64 << (3 * digits) {
        let text = format!("{value:0digits$o}\0");
        field.copy_from_slice(text.as_bytes());
        return;
    }
    field[0] = 0x80;
    let mut rest = value;
    for byte in field[1..].iter_mut().rev() {
        *byte = (rest & 0xFF) as u8;
        rest >>= 8;
    }
}

fn damaged(message: &str) -> io::Error {
    io::Error::new(io::ErrorKind::InvalidData, message.to_string())
}
