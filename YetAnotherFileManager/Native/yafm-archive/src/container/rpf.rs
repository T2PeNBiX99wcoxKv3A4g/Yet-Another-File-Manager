//! Rockstar RAGE Package File (RPF) archives.
//!
//! Two documented families are read here, both as a directory tree with full forward-slash paths:
//!
//! * **GTA IV RPF2/RPF3** (and the audio/MCLA RPF3 variant): a 20-byte little-endian header at the
//!   start, the table of contents at offset 0x800 (entries first, then the RPF2 NUL-separated name
//!   table), and 16-byte entries. RPF2 stores names as offsets into the name table; RPF3 stores
//!   only a Jenkins one-at-a-time hash, exposed as eight lowercase hex digits. Binary entries are
//!   stored or raw-DEFLATE compressed. Resource entries expose their stored bytes. The TOC may be
//!   encrypted with GTA IV's AES-256-ECB (16 repeated decrypt passes); it is decrypted only when
//!   [`OpenOptions::password`] holds the 32-byte key as 64 hex digits. Encrypted file data
//!   (the optional sixth header word) is refused rather than misread.
//! * **GTA V RPF7**: a 16-byte little-endian header (magic, entry count, name-table length, cipher),
//!   then 16-byte entries and the name table. Ciphers `NONE`, `OPEN` ("OPEN"), and `AES`
//!   (AES-256-ECB, one pass) are read; AES again needs the 32-byte key as 64 hex digits in
//!   [`OpenOptions::password`]. NG-encrypted TOCs and entries need game-specific key tables and are
//!   refused with [`Error::Unsupported`]. Binary entries are stored or raw-DEFLATE compressed;
//!   resource entries expose their raw stored bytes including the 16-byte prefix, with the size of
//!   0xFFFFFF resolved from the scattered bytes of that prefix as the format specifies.
//!
//! Other RPF magics (RPF0/1/4/5/6/8/9) are recognised by [`signature`] but [`open`] returns a clear
//! [`Error::Unsupported`] instead of guessing a layout. All offsets, sizes, table bounds and
//! directory ranges use checked arithmetic; tables are capped, directory depth is limited to 64,
//! paths to 1024 bytes and names to 255 bytes, and cycles/entries owned by two directories/orphans
//! are rejected as damaged. Signatures accept both byte orders of the `RPFx`/`xFPR` magic words.

use std::fs::File;
use std::io::{Cursor, Read, Seek, SeekFrom, Write};
use std::path::Path;

use aes::cipher::{BlockCipherDecrypt, KeyInit};
use encoding_rs::{Encoding, WINDOWS_1252};
use flate2::read::{DeflateDecoder, ZlibDecoder};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const LEGACY_TOC: u64 = 0x800;
const BLOCK: u64 = 512;
const MAX_ENTRIES: u64 = 1_000_000;
const MAX_TABLE: u64 = 256 << 20;
const MAX_NAME_BYTES: usize = 255;
const MAX_PATH_BYTES: usize = 1024;
const MAX_DEPTH: usize = 64;
/// Deflate's maximum theoretical expansion ratio, used to reject decompression bombs.
const DEFLATE_RATIO: u64 = 1032;
const COPY_BUFFER: usize = 64 * 1024;

/// The format this path and head name, if any.
pub fn signature(_path: &Path, head: &[u8]) -> Option<Format> {
    let magic: [u8; 4] = head.get(..4)?.try_into().ok()?;
    magic_version(&magic).map(|_| Format::Rpf)
}

pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    if file_len < 4 {
        return Err(Error::Damaged(
            "the file is shorter than an RPF magic".to_string(),
        ));
    }
    let mut magic = [0u8; 4];
    read_exact_at(&mut file, 0, &mut magic)?;
    let Some(version) = magic_version(&magic) else {
        return Err(Error::Damaged(
            "the file does not start with an RPF magic".to_string(),
        ));
    };
    let archive = match version {
        2 | 3 => open_legacy(file, file_len, version, &options)?,
        7 => open_v7(file, file_len, &options)?,
        0 | 1 | 4 | 5 | 6 | 8 | 9 => {
            return Err(Error::Unsupported(format!(
                "RPF{version} archives are recognised but not supported"
            )))
        }
        other => {
            return Err(Error::Unsupported(format!(
                "RPF archive version {other} is not supported"
            )))
        }
    };
    Ok(Box::new(archive))
}

/// Whether the RPF header or entry table carries an encryption marker, from metadata alone.
pub fn probe_encryption(path: &Path, _options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    if file_len < 4 {
        return Err(Error::Damaged(
            "the file is shorter than an RPF magic".to_string(),
        ));
    }
    let mut magic = [0u8; 4];
    read_exact_at(&mut file, 0, &mut magic)?;
    let Some(version) = magic_version(&magic) else {
        return Err(Error::Damaged(
            "the file does not start with an RPF magic".to_string(),
        ));
    };
    match version {
        2 | 3 => {
            if file_len < 20 {
                return Err(truncated());
            }
            let len = usize::try_from(file_len.min(24)).map_err(|_| overflow())?;
            let mut header = [0u8; 24];
            read_exact_at(&mut file, 0, &mut header[..len])?;
            if len >= 24 && le_u32(&header[20..24]) != 0 {
                return Ok(true);
            }
            Ok(le_u32(&header[16..20]) != 0)
        }
        7 => {
            if file_len < 16 {
                return Err(truncated());
            }
            let mut header = [0u8; 16];
            read_exact_at(&mut file, 0, &mut header)?;
            let cipher = le_u32(&header[12..16]);
            match cipher {
                0 | 0x4E45_504F => {}
                0x0FFF_FFF9 | 0x0FEF_FFFF | 0x0FFF_FFFF | 0x0FFF_FFFE => return Ok(true),
                other => {
                    return Err(Error::Unsupported(format!(
                        "unknown RPF7 table-of-contents cipher {other:#010x}"
                    )))
                }
            }
            let count = u64::from(le_u32(&header[4..8]));
            if count == 0 {
                return Err(Error::Damaged(
                    "the RPF7 header lists no root directory".to_string(),
                ));
            }
            if count > MAX_ENTRIES {
                return Err(Error::Damaged(format!(
                    "the RPF7 lists more than {MAX_ENTRIES} entries"
                )));
            }
            let entries_end = count
                .checked_mul(16)
                .and_then(|len| 16u64.checked_add(len))
                .ok_or_else(overflow)?;
            if entries_end > file_len {
                return Err(Error::Damaged(
                    "the RPF7 table of contents is truncated".to_string(),
                ));
            }
            let mut entry = [0u8; 16];
            for index in 0..count {
                read_exact_at(&mut file, 16 + index * 16, &mut entry)?;
                let second = le_u32(&entry[4..8]);
                if second != 0x7FFF_FF00 && second & 0x8000_0000 == 0 {
                    let flag = le_u32(&entry[12..16]);
                    if flag > 1 {
                        return Err(Error::Damaged(format!(
                            "RPF7 entry {index} has an invalid encryption flag {flag}"
                        )));
                    }
                    if flag == 1 {
                        return Ok(true);
                    }
                }
            }
            Ok(false)
        }
        _ => Ok(false),
    }
}

fn magic_version(magic: &[u8; 4]) -> Option<u8> {
    if magic[0] == b'R' && magic[1] == b'P' && magic[2] == b'F' && magic[3].is_ascii_digit() {
        return Some(magic[3] - b'0');
    }
    if magic[1] == b'F' && magic[2] == b'P' && magic[3] == b'R' && magic[0].is_ascii_digit() {
        return Some(magic[0] - b'0');
    }
    None
}

#[derive(Clone, Copy)]
enum Member {
    Directory,
    /// Bytes stored verbatim (legacy/RPF7 resource entries).
    Raw {
        offset: u64,
        size: u64,
    },
    /// A binary file: stored compressed as raw DEFLATE when `compressed`, and encrypted with the
    /// archive AES key when `encrypted`.
    Binary {
        offset: u64,
        stored: u64,
        size: u64,
        compressed: bool,
        encrypted: bool,
    },
}

struct RpfArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
    aes_key: Option<[u8; 32]>,
}

impl Archive for RpfArchive {
    fn format(&self) -> Format {
        Format::Rpf
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        match member {
            Member::Directory => Ok(()),
            Member::Raw { offset, size } => self.stream_stored(offset, size, out),
            Member::Binary {
                offset,
                stored,
                size,
                compressed,
                encrypted,
            } => match (compressed, encrypted) {
                (false, false) => self.stream_stored(offset, stored, out),
                (false, true) => self.stream_decrypted(offset, stored, out),
                (true, false) => self.inflate_at(offset, stored, size, out),
                (true, true) => self.inflate_decrypted(offset, stored, size, out),
            },
        }
    }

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
        let (data_offset, size, stored, compressed, encrypted) = match member {
            Member::Directory => return Ok(()),
            Member::Raw { offset, size } => (offset, size, size, false, false),
            Member::Binary {
                offset,
                stored,
                size,
                compressed,
                encrypted,
            } => (offset, size, stored, compressed, encrypted),
        };
        if offset >= size {
            return Ok(());
        }
        let remaining = size - offset;
        let want = (len as u64).min(remaining);
        if want == 0 {
            return Ok(());
        }
        if compressed {
            return Err(Error::Unsupported(
                "this RPF member is compressed or encrypted and cannot be read from the middle"
                    .to_string(),
            ));
        }
        if encrypted {
            let reaches_end = offset + want == stored;
            if offset % 16 != 0 || (want % 16 != 0 && !reaches_end) || offset + want > stored {
                return Err(Error::Unsupported(
                    "this RPF member is compressed or encrypted and cannot be read from the middle"
                        .to_string(),
                ));
            }
            return self.stream_decrypted_range(data_offset, offset, want, out);
        }
        let start = data_offset.checked_add(offset).ok_or_else(overflow)?;
        copy_file_range(&mut self.file, start, want, out)
    }
}

impl RpfArchive {
    fn stream_stored(&mut self, offset: u64, size: u64, out: &mut dyn Write) -> Result<()> {
        copy_file_range(&mut self.file, offset, size, out)
    }

    fn stream_decrypted(&mut self, offset: u64, size: u64, out: &mut dyn Write) -> Result<()> {
        if size == 0 {
            return Ok(());
        }
        let key = self.aes_key.ok_or_else(|| {
            Error::Unsupported("this RPF member is encrypted and has no usable key".to_string())
        })?;
        self.file.seek(SeekFrom::Start(offset))?;
        let cipher = aes::Aes256::new_from_slice(&key).expect("a 32-byte AES-256 key");
        let mut buffer = vec![0u8; COPY_BUFFER];
        let mut remaining = size;
        while remaining > 0 {
            let take = remaining.min(buffer.len() as u64) as usize;
            self.file
                .read_exact(&mut buffer[..take])
                .map_err(read_error)?;
            aes_decrypt_ecb_with(&cipher, &mut buffer[..take], 1);
            out.write_all(&buffer[..take])?;
            remaining -= take as u64;
        }
        Ok(())
    }

    fn stream_decrypted_range(
        &mut self,
        data_offset: u64,
        offset: u64,
        want: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        let key = self.aes_key.ok_or_else(|| {
            Error::Unsupported("this RPF member is encrypted and has no usable key".to_string())
        })?;
        let start = data_offset.checked_add(offset).ok_or_else(overflow)?;
        self.file.seek(SeekFrom::Start(start))?;
        let cipher = aes::Aes256::new_from_slice(&key).expect("a 32-byte AES-256 key");
        let mut buffer = vec![0u8; COPY_BUFFER];
        let mut remaining = want;
        while remaining > 0 {
            let take = remaining.min(buffer.len() as u64) as usize;
            self.file
                .read_exact(&mut buffer[..take])
                .map_err(read_error)?;
            aes_decrypt_ecb_with(&cipher, &mut buffer[..take], 1);
            out.write_all(&buffer[..take])?;
            remaining -= take as u64;
        }
        Ok(())
    }

    fn inflate_at(
        &mut self,
        offset: u64,
        stored: u64,
        size: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        self.file.seek(SeekFrom::Start(offset))?;
        let source = (&mut self.file).take(stored);
        inflate_stream(source, stored, size, out)
    }

    fn inflate_decrypted(
        &mut self,
        offset: u64,
        stored: u64,
        size: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        let key = self.aes_key.ok_or_else(|| {
            Error::Unsupported("this RPF member is encrypted and has no usable key".to_string())
        })?;
        let source = EcbDecryptReader::new(&mut self.file, offset, stored, &key)?;
        inflate_stream(source, stored, size, out)
    }
}

/// Streams bytes from an encrypted DEFLATE/ZLIB member, decrypting whole AES-ECB blocks in turn.
struct EcbDecryptReader<'a> {
    source: std::io::Take<&'a mut File>,
    cipher: aes::Aes256,
    buffer: Vec<u8>,
    pos: usize,
    end: usize,
}

impl<'a> EcbDecryptReader<'a> {
    fn new(file: &'a mut File, offset: u64, stored: u64, key: &[u8; 32]) -> Result<Self> {
        file.seek(SeekFrom::Start(offset))?;
        let cipher = aes::Aes256::new_from_slice(key).expect("a 32-byte AES-256 key");
        Ok(Self {
            source: file.take(stored),
            cipher,
            buffer: vec![0u8; COPY_BUFFER],
            pos: 0,
            end: 0,
        })
    }

    fn refill(&mut self) -> std::io::Result<()> {
        let limit = self.source.limit();
        if limit == 0 {
            self.pos = 0;
            self.end = 0;
            return Ok(());
        }
        let want = limit.min(self.buffer.len() as u64) as usize;
        self.source.read_exact(&mut self.buffer[..want])?;
        aes_decrypt_ecb_with(&self.cipher, &mut self.buffer[..want], 1);
        self.pos = 0;
        self.end = want;
        Ok(())
    }
}

impl Read for EcbDecryptReader<'_> {
    fn read(&mut self, out: &mut [u8]) -> std::io::Result<usize> {
        if out.is_empty() {
            return Ok(0);
        }
        if self.pos >= self.end {
            self.refill()?;
            if self.pos >= self.end {
                return Ok(0);
            }
        }
        let take = (self.end - self.pos).min(out.len());
        out[..take].copy_from_slice(&self.buffer[self.pos..self.pos + take]);
        self.pos += take;
        Ok(take)
    }
}

/// Inflates a stored member stream, checking the first two bytes for a zlib header.
fn inflate_stream(
    mut source: impl Read,
    stored: u64,
    size: u64,
    out: &mut dyn Write,
) -> Result<()> {
    let mut first = [0u8; 2];
    let prefix = if stored >= 2 {
        source.read_exact(&mut first).map_err(read_error)?;
        2
    } else {
        0
    };
    let source = Cursor::new(first[..prefix].to_vec()).chain(source);
    if stored >= 2 && looks_like_zlib(&first) {
        copy_inflated(&mut ZlibDecoder::new(source), size, out)
    } else {
        copy_inflated(&mut DeflateDecoder::new(source), size, out)
    }
}

/// Copies `len` bytes starting at `offset` from the file in large chunks.
fn copy_file_range(file: &mut File, offset: u64, len: u64, out: &mut dyn Write) -> Result<()> {
    if len == 0 {
        return Ok(());
    }
    file.seek(SeekFrom::Start(offset))?;
    let mut buffer = vec![0u8; COPY_BUFFER];
    let mut remaining = len;
    while remaining > 0 {
        let take = remaining.min(buffer.len() as u64) as usize;
        let read = file.read(&mut buffer[..take])?;
        if read == 0 {
            return Err(truncated());
        }
        out.write_all(&buffer[..read])?;
        remaining -= read as u64;
    }
    Ok(())
}

fn read_error(error: std::io::Error) -> Error {
    match error.kind() {
        std::io::ErrorKind::UnexpectedEof => truncated(),
        _ => Error::Io(error),
    }
}

/// Reads the 20-byte (optionally 24-byte) RPF2/RPF3 header and the TOC at 0x800.
fn open_legacy(
    mut file: File,
    file_len: u64,
    version: u8,
    options: &OpenOptions,
) -> Result<RpfArchive> {
    if file_len < 20 {
        return Err(Error::Damaged("the RPF header is truncated".to_string()));
    }
    let mut header = [0u8; 24];
    let head_len = file_len.min(24) as usize;
    read_exact_at(&mut file, 0, &mut header[..head_len])?;

    let toc_size = u64::from(le_u32(&header[4..8]));
    let count = u64::from(le_u32(&header[8..12]));
    if count == 0 {
        return Err(Error::Damaged(
            "the RPF header lists no root directory".to_string(),
        ));
    }
    if count > MAX_ENTRIES {
        return Err(Error::Damaged(format!(
            "the RPF lists more than {MAX_ENTRIES} entries"
        )));
    }
    if toc_size > MAX_TABLE {
        return Err(Error::Damaged(
            "the RPF table of contents is implausibly large".to_string(),
        ));
    }
    let entries_len = count.checked_mul(16).ok_or_else(overflow)?;
    if toc_size < entries_len {
        return Err(Error::Damaged(
            "the RPF table of contents is smaller than its entries".to_string(),
        ));
    }
    let toc_end = LEGACY_TOC.checked_add(toc_size).ok_or_else(overflow)?;
    if toc_end > file_len {
        return Err(Error::Damaged(
            "the RPF table of contents is truncated".to_string(),
        ));
    }
    if head_len >= 24 && le_u32(&header[20..24]) != 0 {
        return Err(Error::Unsupported(
            "GTA IV RPF archives with encrypted file data are not supported".to_string(),
        ));
    }
    let encrypted = le_u32(&header[16..20]) != 0;

    let toc_len = usize::try_from(toc_size).map_err(|_| overflow())?;
    let mut toc = vec![0u8; toc_len];
    read_exact_at(&mut file, LEGACY_TOC, &mut toc)?;
    if encrypted {
        let key = required_key(options.password.as_deref())?;
        aes_decrypt_ecb(&mut toc, &key, 16);
    }

    let entries_len = usize::try_from(entries_len).map_err(|_| overflow())?;
    let names = &toc[entries_len..];
    let count = count as usize;
    let mut raw = Vec::with_capacity(count.min(4096));

    for index in 0..count {
        let chunk = &toc[index * 16..index * 16 + 16];
        let w0 = le_u32(&chunk[0..4]);
        let w4 = le_u32(&chunk[4..8]);
        let w8 = le_u32(&chunk[8..12]);
        let wc = le_u32(&chunk[12..16]);
        let is_dir = w8 & 0x8000_0000 != 0;
        let name = if index == 0 {
            String::new()
        } else if version == 3 {
            format!("{w0:08x}")
        } else {
            read_legacy_name(names, w0, index, options.codepage)?
        };

        let kind = if is_dir {
            RawKind::Directory {
                first: w8 & 0x7FFF_FFFF,
                count: wc & 0x3FFF_FFFF,
            }
        } else if wc & 0x8000_0000 != 0 {
            let size = u64::from(w4);
            let offset = u64::from(w8 & 0x7FFF_FF00);
            let end = offset.checked_add(size).ok_or_else(overflow)?;
            if end > file_len {
                return Err(Error::Damaged(format!(
                    "RPF entry {index} extends past the end of the archive"
                )));
            }
            RawKind::File(Member::Raw { offset, size })
        } else {
            let compressed = wc & 0x4000_0000 != 0;
            let on_disk = u64::from(wc & 0x3FFF_FFFF);
            let size = u64::from(w4);
            let offset = u64::from(w8 & 0x7FFF_FFFF);
            if !compressed && on_disk != size {
                return Err(Error::Damaged(format!(
                    "RPF entry {index} stores {on_disk} bytes but declares {size}"
                )));
            }
            if compressed && size > on_disk.saturating_mul(DEFLATE_RATIO) {
                return Err(Error::Damaged(format!(
                    "RPF entry {index} claims an implausible decompressed size"
                )));
            }
            let end = offset.checked_add(on_disk).ok_or_else(overflow)?;
            if end > file_len {
                return Err(Error::Damaged(format!(
                    "RPF entry {index} extends past the end of the archive"
                )));
            }
            RawKind::File(Member::Binary {
                offset,
                stored: on_disk,
                size,
                compressed,
                encrypted: false,
            })
        };
        validate_name(&name, index, index == 0)?;
        raw.push(RawNode { name, kind });
    }

    let (entries, members) = build_archive(raw)?;
    Ok(RpfArchive {
        file,
        entries,
        members,
        aes_key: None,
    })
}

/// Reads the RPF7 header, TOC and name table, then indexes the directory tree.
fn open_v7(mut file: File, file_len: u64, options: &OpenOptions) -> Result<RpfArchive> {
    if file_len < 16 {
        return Err(Error::Damaged("the RPF7 header is truncated".to_string()));
    }
    let mut header = [0u8; 16];
    read_exact_at(&mut file, 0, &mut header)?;

    let count = u64::from(le_u32(&header[4..8]));
    if count == 0 {
        return Err(Error::Damaged(
            "the RPF7 header lists no root directory".to_string(),
        ));
    }
    if count > MAX_ENTRIES {
        return Err(Error::Damaged(format!(
            "the RPF7 lists more than {MAX_ENTRIES} entries"
        )));
    }
    let names_raw = le_u32(&header[8..12]);
    let names_len = u64::from(names_raw & 0x0FFF_FFFF);
    if names_len > MAX_TABLE {
        return Err(Error::Damaged(
            "the RPF7 name table is implausibly large".to_string(),
        ));
    }
    let entries_len = count.checked_mul(16).ok_or_else(overflow)?;
    let entries_end = 16u64.checked_add(entries_len).ok_or_else(overflow)?;
    let names_end = entries_end.checked_add(names_len).ok_or_else(overflow)?;
    if names_end > file_len {
        return Err(Error::Damaged(
            "the RPF7 table of contents is truncated".to_string(),
        ));
    }

    let mut entries_data = vec![0u8; usize::try_from(entries_len).map_err(|_| overflow())?];
    let mut names_data = vec![0u8; usize::try_from(names_len).map_err(|_| overflow())?];
    read_exact_at(&mut file, 16, &mut entries_data)?;
    read_exact_at(&mut file, entries_end, &mut names_data)?;

    let cipher = le_u32(&header[12..16]);
    let aes_key = match cipher {
        0 | 0x4E45_504F => None,
        0x0FFF_FFF9 => {
            let key = required_key(options.password.as_deref())?;
            aes_decrypt_ecb(&mut entries_data, &key, 1);
            aes_decrypt_ecb(&mut names_data, &key, 1);
            Some(key)
        }
        0x0FEF_FFFF | 0x0FFF_FFFF | 0x0FFF_FFFE => {
            return Err(Error::Unsupported(
                "NG-encrypted RPF7 archives need game-specific key tables and are not supported"
                    .to_string(),
            ))
        }
        other => {
            return Err(Error::Unsupported(format!(
                "unknown RPF7 table-of-contents cipher {other:#010x}"
            )))
        }
    };

    let count = count as usize;
    let mut raw = Vec::with_capacity(count.min(4096));
    for index in 0..count {
        let chunk = &entries_data[index * 16..index * 16 + 16];
        let w0 = le_u32(&chunk[0..4]);
        let second = le_u32(&chunk[4..8]);
        let w8 = le_u32(&chunk[8..12]);
        let w12 = le_u32(&chunk[12..16]);

        let (name, kind) = if second == 0x7FFF_FF00 {
            let name = read_v7_name(&names_data, w0, index)?;
            (
                name,
                RawKind::Directory {
                    first: w8,
                    count: w12,
                },
            )
        } else if second & 0x8000_0000 == 0 {
            let name_off = u32::from(u16::from_le_bytes([chunk[0], chunk[1]]));
            let compressed_len = u32::from_le_bytes([chunk[2], chunk[3], chunk[4], 0]);
            let block = u32::from_le_bytes([chunk[5], chunk[6], chunk[7], 0]);
            let size = w8;
            let encrypted_flag = w12;
            if encrypted_flag > 1 {
                return Err(Error::Damaged(format!(
                    "RPF7 entry {index} has an invalid encryption flag {encrypted_flag}"
                )));
            }
            let encrypted = encrypted_flag == 1;
            if encrypted && aes_key.is_none() {
                return Err(Error::Unsupported(format!(
                    "RPF7 entry {index} is NG-encrypted and cannot be read without the game's key tables"
                )));
            }
            let on_disk = if compressed_len == 0 {
                u64::from(size)
            } else {
                u64::from(compressed_len)
            };
            let offset = u64::from(block).checked_mul(BLOCK).ok_or_else(overflow)?;
            let end = offset.checked_add(on_disk).ok_or_else(overflow)?;
            if end > file_len {
                return Err(Error::Damaged(format!(
                    "RPF7 entry {index} extends past the end of the archive"
                )));
            }
            if compressed_len != 0 && u64::from(size) > on_disk.saturating_mul(DEFLATE_RATIO) {
                return Err(Error::Damaged(format!(
                    "RPF7 entry {index} claims an implausible decompressed size"
                )));
            }
            let name = read_v7_name(&names_data, name_off, index)?;
            (
                name,
                RawKind::File(Member::Binary {
                    offset,
                    stored: on_disk,
                    size: u64::from(size),
                    compressed: compressed_len != 0,
                    encrypted,
                }),
            )
        } else {
            let name_off = u32::from(u16::from_le_bytes([chunk[0], chunk[1]]));
            let stored_field = u32::from_le_bytes([chunk[2], chunk[3], chunk[4], 0]);
            let block = u32::from_le_bytes([chunk[5], chunk[6], chunk[7], 0]) & 0x7F_FFFF;
            let offset = u64::from(block).checked_mul(BLOCK).ok_or_else(overflow)?;
            let stored = if stored_field == 0xFF_FFFF {
                if offset.checked_add(16).is_none_or(|end| end > file_len) {
                    return Err(Error::Damaged(format!(
                        "RPF7 resource entry {index} has no room for its 16-byte prefix"
                    )));
                }
                let mut prefix = [0u8; 16];
                read_exact_at(&mut file, offset, &mut prefix)?;
                u32::from_le_bytes([prefix[7], prefix[14], prefix[5], prefix[2]])
            } else {
                stored_field
            };
            let size = u64::from(stored);
            if size < 16 {
                return Err(Error::Damaged(format!(
                    "RPF7 resource entry {index} is shorter than its 16-byte prefix"
                )));
            }
            let end = offset.checked_add(size).ok_or_else(overflow)?;
            if end > file_len {
                return Err(Error::Damaged(format!(
                    "RPF7 resource entry {index} extends past the end of the archive"
                )));
            }
            let name = read_v7_name(&names_data, name_off, index)?;
            (name, RawKind::File(Member::Raw { offset, size }))
        };
        validate_name(&name, index, index == 0)?;
        raw.push(RawNode { name, kind });
    }

    let (entries, members) = build_archive(raw)?;
    Ok(RpfArchive {
        file,
        entries,
        members,
        aes_key,
    })
}

#[derive(Clone, Copy)]
enum RawKind {
    Directory { first: u32, count: u32 },
    File(Member),
}

struct RawNode {
    name: String,
    kind: RawKind,
}

/// Validates the directory tree and turns flat entries into exposed paths in table order.
fn build_archive(raw: Vec<RawNode>) -> Result<(Vec<Entry>, Vec<Member>)> {
    if raw.is_empty() {
        return Err(Error::Damaged("the RPF has no root directory".to_string()));
    }
    if !matches!(raw[0].kind, RawKind::Directory { .. }) {
        return Err(Error::Damaged(
            "the RPF root entry is not a directory".to_string(),
        ));
    }
    let count = raw.len();
    let mut paths = vec![String::new(); count];
    let mut depths = vec![0usize; count];
    let mut parents: Vec<Option<usize>> = vec![None; count];
    parents[0] = Some(0);
    let mut queue = Vec::with_capacity(count);
    let mut head = 0usize;
    queue.push(0);

    while let Some(&directory) = queue.get(head) {
        head += 1;
        let RawKind::Directory {
            first,
            count: child_count,
        } = raw[directory].kind
        else {
            continue;
        };
        if child_count == 0 {
            continue;
        }
        if first == 0 {
            return Err(Error::Damaged(format!(
                "RPF directory {directory} lists the root as its own child"
            )));
        }
        let first = first as usize;
        let end = first
            .checked_add(child_count as usize)
            .ok_or_else(overflow)?;
        if end > count {
            return Err(Error::Damaged(format!(
                "RPF directory {directory} lists children outside the entry table"
            )));
        }
        for child in first..end {
            if parents[child].is_some() {
                return Err(Error::Damaged(format!(
                    "RPF entry {child} is a child of more than one directory or forms a cycle"
                )));
            }
            parents[child] = Some(directory);
            let depth = depths[directory].checked_add(1).ok_or_else(overflow)?;
            if depth > MAX_DEPTH {
                return Err(Error::Damaged(format!(
                    "RPF directory nesting exceeds {MAX_DEPTH} levels"
                )));
            }
            let name = &raw[child].name;
            if name.is_empty() {
                return Err(Error::Damaged(format!(
                    "RPF entry {child} has an empty name"
                )));
            }
            let path = if paths[directory].is_empty() {
                name.clone()
            } else {
                format!("{}/{}", paths[directory], name)
            };
            if path.len() > MAX_PATH_BYTES {
                return Err(Error::Damaged(format!(
                    "an RPF entry path is longer than {MAX_PATH_BYTES} bytes"
                )));
            }
            paths[child] = path;
            depths[child] = depth;
            queue.push(child);
        }
    }

    for index in 1..count {
        if parents[index].is_none() {
            return Err(Error::Damaged(format!(
                "RPF entry {index} is not in any directory"
            )));
        }
    }

    let mut entries = Vec::with_capacity(count.saturating_sub(1));
    let mut members = Vec::with_capacity(count.saturating_sub(1));
    for index in 1..count {
        let (is_directory, member) = match raw[index].kind {
            RawKind::Directory { .. } => (true, Member::Directory),
            RawKind::File(member) => (false, member),
        };
        let (size, compressed, method, encrypted) = match member {
            Member::Directory => (0, 0, Method::Store, false),
            Member::Raw { size, .. } => (size, size, Method::Store, false),
            Member::Binary {
                stored,
                size,
                compressed,
                encrypted,
                ..
            } => (
                size,
                stored,
                if compressed {
                    Method::Deflate
                } else {
                    Method::Store
                },
                encrypted,
            ),
        };
        entries.push(Entry {
            index: entries.len(),
            name: paths[index].clone(),
            is_directory,
            size,
            compressed,
            crc32: 0,
            method,
            encrypted,
            modified: None,
            attributes: 0,
        });
        members.push(member);
    }
    Ok((entries, members))
}

fn validate_name(name: &str, index: usize, root: bool) -> Result<()> {
    if name.len() > MAX_NAME_BYTES {
        return Err(Error::Damaged(format!(
            "RPF entry {index} has a name longer than {MAX_NAME_BYTES} bytes"
        )));
    }
    if root {
        return Ok(());
    }
    if name.is_empty() {
        return Err(Error::Damaged(format!(
            "RPF entry {index} has an empty name"
        )));
    }
    if name == "."
        || name == ".."
        || name.contains('/')
        || name.contains('\\')
        || name.chars().any(char::is_control)
    {
        return Err(Error::Damaged(format!(
            "RPF entry {index} has an invalid name {name:?}"
        )));
    }
    Ok(())
}

fn read_v7_name(names: &[u8], offset: u32, index: usize) -> Result<String> {
    let rest = names.get(offset as usize..).ok_or_else(|| {
        Error::Damaged(format!(
            "RPF7 entry {index} name offset is past the name table"
        ))
    })?;
    let end = rest
        .iter()
        .position(|&byte| byte == 0)
        .ok_or_else(|| Error::Damaged(format!("RPF7 entry {index} name is not NUL-terminated")))?;
    let raw = &rest[..end];
    if raw.len() > MAX_NAME_BYTES {
        return Err(Error::Damaged(format!(
            "RPF7 entry {index} has a name longer than {MAX_NAME_BYTES} bytes"
        )));
    }
    let text = std::str::from_utf8(raw)
        .map_err(|_| Error::Damaged(format!("RPF7 entry {index} name is not UTF-8")))?;
    Ok(text.to_string())
}

fn read_legacy_name(
    names: &[u8],
    offset: u32,
    index: usize,
    codepage: Option<&'static Encoding>,
) -> Result<String> {
    let rest = names.get(offset as usize..).ok_or_else(|| {
        Error::Damaged(format!(
            "RPF entry {index} name offset is past the name table"
        ))
    })?;
    let end = rest
        .iter()
        .position(|&byte| byte == 0)
        .ok_or_else(|| Error::Damaged(format!("RPF entry {index} name is not NUL-terminated")))?;
    let raw = &rest[..end];
    if raw.len() > MAX_NAME_BYTES {
        return Err(Error::Damaged(format!(
            "RPF entry {index} has a name longer than {MAX_NAME_BYTES} bytes"
        )));
    }
    let decoded = match codepage {
        Some(encoding) => encoding.decode(raw).0.into_owned(),
        None => match std::str::from_utf8(raw) {
            Ok(text) => text.to_string(),
            Err(_) => WINDOWS_1252.decode(raw).0.into_owned(),
        },
    };
    Ok(decoded)
}

/// The 32-byte key a password must carry, separating a missing password from a malformed one.
fn required_key(password: Option<&str>) -> Result<[u8; 32]> {
    let Some(password) = password else {
        return Err(Error::PasswordRequired);
    };
    parse_key(Some(password)).ok_or_else(|| Error::WrongPassword)
}

fn parse_key(password: Option<&str>) -> Option<[u8; 32]> {    let text = password?.trim();
    if text.len() != 64 {
        return None;
    }
    let bytes = text.as_bytes();
    let mut key = [0u8; 32];
    for (index, slot) in key.iter_mut().enumerate() {
        let high = char::from(bytes[index * 2]).to_digit(16)?;
        let low = char::from(bytes[index * 2 + 1]).to_digit(16)?;
        *slot = ((high << 4) | low) as u8;
    }
    Some(key)
}

fn aes_decrypt_ecb(data: &mut [u8], key: &[u8; 32], rounds: u32) {
    let cipher = aes::Aes256::new_from_slice(key).expect("a 32-byte AES-256 key");
    aes_decrypt_ecb_with(&cipher, data, rounds);
}

fn aes_decrypt_ecb_with(cipher: &aes::Aes256, data: &mut [u8], rounds: u32) {
    let aligned = data.len() / 16 * 16;
    for chunk in data[..aligned].chunks_exact_mut(16) {
        let mut block = [0u8; 16];
        block.copy_from_slice(chunk);
        for _ in 0..rounds {
            let reference: &mut aes::Block = (&mut block).into();
            cipher.decrypt_block(reference);
        }
        chunk.copy_from_slice(&block);
    }
}

fn copy_inflated(decoder: &mut impl Read, expected: u64, out: &mut dyn Write) -> Result<()> {
    let mut limited = decoder.take(expected.saturating_add(1));
    let mut buffer = [0u8; COPY_BUFFER];
    let mut total = 0u64;
    loop {
        let read = limited.read(&mut buffer).map_err(|error| {
            Error::Damaged(format!(
                "an RPF member's deflate stream is corrupt: {error}"
            ))
        })?;
        if read == 0 {
            break;
        }
        out.write_all(&buffer[..read])?;
        total += read as u64;
        if total > expected {
            return Err(Error::Damaged(format!(
                "an RPF member inflates past its recorded {expected} bytes"
            )));
        }
    }
    if total != expected {
        return Err(Error::Damaged(format!(
            "an RPF member inflates to {total} bytes instead of {expected}"
        )));
    }
    Ok(())
}

fn looks_like_zlib(first: &[u8]) -> bool {
    first.len() >= 2
        && first[0] & 0x0F == 8
        && first[0] >> 4 <= 7
        && (u16::from(first[0]) * 256 + u16::from(first[1])) % 31 == 0
}

fn read_exact_at(file: &mut File, offset: u64, buffer: &mut [u8]) -> Result<()> {
    file.seek(SeekFrom::Start(offset))?;
    match file.read_exact(buffer) {
        Ok(()) => Ok(()),
        Err(error) if error.kind() == std::io::ErrorKind::UnexpectedEof => Err(truncated()),
        Err(error) => Err(Error::Io(error)),
    }
}

fn le_u32(bytes: &[u8]) -> u32 {
    u32::from_le_bytes(bytes.try_into().expect("four bytes"))
}

fn overflow() -> Error {
    Error::Damaged("the RPF offset arithmetic overflowed".to_string())
}

fn truncated() -> Error {
    Error::Damaged("the RPF ends before the data it describes".to_string())
}

#[cfg(test)]
mod range_tests {
    use super::*;
    use aes::cipher::BlockCipherEncrypt;

    #[test]
    fn encrypted_stored_aligned_range_streams() {
        let key = [0x5Au8; 32];
        let plain: Vec<u8> = (0..50u8).map(|byte| byte.wrapping_mul(7)).collect();
        let mut encrypted = plain.clone();
        let cipher = aes::Aes256::new_from_slice(&key).expect("key");
        for chunk in encrypted.chunks_exact_mut(16) {
            let mut block = [0u8; 16];
            block.copy_from_slice(chunk);
            let reference: &mut aes::Block = (&mut block).into();
            cipher.encrypt_block(reference);
            chunk.copy_from_slice(&block);
        }
        let directory = tempfile::tempdir().expect("temp");
        let path = directory.path().join("encrypted.bin");
        std::fs::write(&path, &encrypted).expect("write");
        let file = File::open(&path).expect("open");
        let size = plain.len() as u64;
        let mut archive = RpfArchive {
            file,
            entries: vec![Entry {
                index: 0,
                name: "secret.bin".to_string(),
                is_directory: false,
                size,
                compressed: size,
                crc32: 0,
                method: Method::Store,
                encrypted: true,
                modified: None,
                attributes: 0,
            }],
            members: vec![Member::Binary {
                offset: 0,
                stored: size,
                size,
                compressed: false,
                encrypted: true,
            }],
            aes_key: Some(key),
        };
        let mut full = Vec::new();
        archive.extract(0, &mut full).expect("full");
        assert_eq!(full, plain);
        let mut range = Vec::new();
        archive.extract_range(0, 16, 32, &mut range).expect("range");
        assert_eq!(range, plain[16..48]);
        let mut tail = Vec::new();
        archive.extract_range(0, 16, 34, &mut tail).expect("tail range");
        assert_eq!(tail, plain[16..]);
        assert!(matches!(
            archive.extract_range(0, 0, 4, &mut Vec::new()),
            Err(Error::Unsupported(_))
        ));
    }
}
