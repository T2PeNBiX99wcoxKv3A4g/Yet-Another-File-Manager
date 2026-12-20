//! ZIP: the container every other tool agrees on.
//!
//! The central directory is the index, so opening a huge archive costs a seek and a read, and a
//! member can be extracted without touching what precedes it. Writing covers the methods the window
//! offers (store, deflate, bzip2, LZMA, XZ, PPMd) and both protection schemes (ZipCrypto and AES),
//! which is why this crate exists: the window used to need a second backend just for the encrypted
//! cases.
//!
//! Reading trusts the central directory first and falls back to walking the local headers when the
//! directory is missing or cut short. That is what lets an archive recovered from a broken download
//! still open: one download that stopped half way has no end record at all, but its members carry
//! their own headers.
//!
//! Writing streams each member through its codec into the file, so a member is never held in memory;
//! sizes and the CRC are patched into the local header once the member is done. The one exception is
//! ZipCrypto, whose twelve-byte header holds a check byte taken from the CRC: those members go out
//! with bit 3 set and a data descriptor behind the member instead.

use std::fs::File;
use std::fs::OpenOptions as FileOptions;
use std::io::{self, BufReader, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex, MutexGuard};
use std::time::{SystemTime, UNIX_EPOCH};

use aes::cipher::{BlockCipherEncrypt, KeyInit};
use encoding_rs::Encoding;
use hmac::{Hmac, Mac};
use sha1::Sha1;
use zeroize::Zeroizing;

use super::inplace::Drain;
use super::{Archive, ArchiveWriter, CreateOptions, Encryption, Entry, Method, OpenOptions};
use crate::codec;
use crate::error::{Error, Result};
use crate::format::Format;

/// Signatures, little endian as they sit in the file.
const LOCAL: u32 = 0x0403_4B50;
const CENTRAL: u32 = 0x0201_4B50;
const DESCRIPTOR: u32 = 0x0807_4B50;
const END: u32 = 0x0605_4B50;
const ZIP64_END: u32 = 0x0606_4B50;
const ZIP64_LOCATOR: u32 = 0x0706_4B50;

/// General purpose flags.
const FLAG_ENCRYPTED: u16 = 0x0001;
/// For an LZMA member, set when its stream ends with an end marker.
const FLAG_LZMA_END: u16 = 0x0002;
const FLAG_DESCRIPTOR: u16 = 0x0008;
const FLAG_UTF8: u16 = 0x0800;

/// The saturations that send a reader to the Zip64 records.
const MAX32: u64 = 0xFFFF_FFFF;
const MAX16: u64 = 0xFFFF;

/// Extra field identifiers.
const EXTRA_ZIP64: u16 = 0x0001;
const EXTRA_NTFS: u16 = 0x000A;
const EXTRA_AES: u16 = 0x9901;
const EXTRA_UNICODE_PATH: u16 = 0x7075;

/// The WinZip AES method number: the real method hides in the extra field.
const AES_METHOD: u16 = 99;
const AES_ROUNDS: u32 = 1000;
const AES_TAG: usize = 10;

/// How much is read or written at a time while streaming a member.
const BLOCK: usize = 128 * 1024;

/// How many parts of a set are followed before the names are taken as a mistake rather than as an
/// archive: a set is numbered from one, three digits at a time.
const MAX_PARTS: u32 = 999;

/// Opens a ZIP and builds its index without decompressing anything.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let bytes = match set_bytes(path)? {
        Some(bytes) => bytes,
        None => Bytes::single(path)?,
    };

    Ok(Box::new(index_of(bytes, options)?))
}

/// Whether the archive has an encrypted member, reading only the central directory flags instead
/// of building the whole index.
pub fn probe_encryption(path: &Path, options: OpenOptions) -> Result<bool> {
    let bytes = match set_bytes(path)? {
        Some(bytes) => bytes,
        None => Bytes::single(path)?,
    };

    let archive = ZipArchive {
        bytes,
        entries: Vec::new(),
        records: Vec::new(),
        comment: None,
        password: None,
        codepage: options.codepage,
        scratch: Vec::new(),
    };

    match archive.directory_encrypted() {
        Ok(Some(found)) => Ok(found),
        // No usable directory: the full open walks the local headers, which still carry the flags.
        _ => Ok(open(path, options)?.entries().iter().any(|entry| entry.encrypted)),
    }
}

/// Opens a ZIP so its members can be taken out of the file itself: the same index as [`open`], over a
/// handle that may also cut the file.
///
/// A set is several files with one index across them, so there is no single file to cut and the call
/// answers [`Error::Unsupported`]: joining the parts first is the caller's move.
pub(crate) fn open_for_drain(path: &Path, options: OpenOptions) -> Result<Box<dyn Drain>> {
    if set_bytes(path)?.is_some() {
        return Err(Error::Unsupported(
            "a ZIP split into several parts cannot be extracted in place".to_string(),
        ));
    }

    Ok(Box::new(index_of(Bytes::single_writable(path)?, options)?))
}

/// The index every reader starts from: the central directory, or the local headers when a broken
/// download left no directory at all.
fn index_of(bytes: Bytes, options: OpenOptions) -> Result<ZipArchive> {
    let mut archive = ZipArchive {
        bytes,
        entries: Vec::new(),
        records: Vec::new(),
        comment: None,
        password: options.password,
        codepage: options.codepage,
        scratch: vec![0u8; BLOCK],
    };

    match archive.read_directory() {
        Ok(()) => {}
        Err(directory_error) => {
            archive.entries.clear();
            archive.records.clear();
            archive.comment = None;

            // A broken download has no directory at all: the headers are still there, and the
            // members can be walked one by one. When even that finds nothing, the directory's own
            // complaint is the one worth reporting.
            if archive.scan_local_headers().is_err() {
                return Err(directory_error);
            }
        }
    }

    Ok(archive)
}

/// One file of a set, with where it sits in the whole.
struct Part {
    path: PathBuf,
    file: File,
    /// The part's own length.
    length: u64,
    /// Where the part's first byte sits in the whole archive.
    start: u64,
}

/// An archive's bytes: one file, or the parts of a spanned set read as one.
///
/// The parts sit end to end, so a byte position is a part and an offset inside it. Nothing above
/// this struct has to know that a member can start in one file and end in the next.
struct Bytes {
    parts: Vec<Part>,
    /// The whole set's length, which is the sum of its parts.
    length: u64,
}

impl Bytes {
    /// The archive at `path`, read as the single file it is.
    fn single(path: &Path) -> Result<Self> {
        let file = File::open(path)?;
        let length = file.metadata()?.len();

        Ok(Self {
            parts: vec![Part {
                path: path.to_path_buf(),
                file,
                length,
                start: 0,
            }],
            length,
        })
    }

    /// The archive at `path`, opened for the cuts an in-place extraction makes: everything here reads
    /// it, and the drain cuts the same handle it reads through.
    fn single_writable(path: &Path) -> Result<Self> {
        let file = FileOptions::new().read(true).write(true).open(path)?;
        let length = file.metadata()?.len();

        Ok(Self {
            parts: vec![Part {
                path: path.to_path_buf(),
                file,
                length,
                start: 0,
            }],
            length,
        })
    }

    /// The parts of a set, in the order they were cut, as one run of bytes.
    fn spanned(paths: Vec<PathBuf>) -> Result<Self> {
        let mut parts = Vec::with_capacity(paths.len());
        let mut length = 0;

        for path in paths {
            let file = File::open(&path)?;
            let size = file.metadata()?.len();

            // A disk with no room on it is not a part of anything: the writer would have put the
            // next member on it.
            if size == 0 {
                return Err(Error::Damaged(format!("{} is an empty part", path.display())));
            }

            parts.push(Part {
                path,
                file,
                length: size,
                start: length,
            });

            length += size;
        }

        Ok(Self { parts, length })
    }

    /// Whether the bytes are more than one file.
    fn spanned_set(&self) -> bool {
        self.parts.len() > 1
    }

    /// The part a byte position falls in.
    fn part_at(&self, offset: u64) -> Option<&Part> {
        // The parts are in order and contiguous, so the last one that starts at or before the
        // position is the one holding it.
        self.parts.iter().rev().find(|part| part.start <= offset)
    }

    /// The four-byte signature at `offset`, when the set is long enough to hold one.
    fn signature(&self, offset: u64) -> Option<u32> {
        let mut bytes = [0u8; 4];
        self.read_at(offset, &mut bytes).ok()?;

        Some(read_u32(&bytes, 0))
    }

    /// Fills `buf` from `offset`, across part boundaries.
    fn read_at(&self, offset: u64, buf: &mut [u8]) -> Result<()> {
        if offset.saturating_add(buf.len() as u64) > self.length {
            return Err(Error::Damaged(format!(
                "a read of {} bytes at {offset} runs past the end of the set ({} bytes)",
                buf.len(),
                self.length
            )));
        }

        let mut at = offset;
        let mut done = 0;

        while done < buf.len() {
            let part = self
                .part_at(at)
                .ok_or_else(|| Error::Damaged(format!("the set holds nothing at {at}")))?;

            let within = at - part.start;
            let want = ((part.length - within) as usize).min(buf.len() - done);

            let mut file = part.file.try_clone()?;
            file.seek(SeekFrom::Start(within))?;

            match file.read_exact(&mut buf[done..done + want]) {
                Ok(()) => {}
                Err(error) if error.kind() == io::ErrorKind::UnexpectedEof => {
                    return Err(Error::Damaged(format!(
                        "{} is shorter than the {} bytes the set was built from",
                        part.path.display(),
                        part.length
                    )))
                }
                Err(error) => return Err(Error::Io(error)),
            }

            at += want as u64;
            done += want;
        }

        Ok(())
    }

    /// Reads as much of `buf` as the set holds from `offset`, across part boundaries.
    fn read_upto(&self, offset: u64, buf: &mut [u8]) -> Result<usize> {
        let mut at = offset;
        let mut done = 0;

        while done < buf.len() && at < self.length {
            let Some(part) = self.part_at(at) else { break };

            let within = at - part.start;
            let want = ((part.length - within) as usize).min(buf.len() - done);

            let mut file = part.file.try_clone()?;
            file.seek(SeekFrom::Start(within))?;

            let read = file.read(&mut buf[done..done + want])?;
            if read == 0 {
                break;
            }

            at += read as u64;
            done += read;
        }

        Ok(done)
    }

    /// A reader that runs from `offset` to the end of the set.
    fn reader(&self, offset: u64) -> Result<codec::Reader> {
        if offset > self.length {
            return Err(Error::Damaged(format!(
                "a member starts at {offset}, past the end of the set ({} bytes)",
                self.length
            )));
        }

        if !self.spanned_set() {
            let part = &self.parts[0];
            let mut file = part.file.try_clone()?;
            file.seek(SeekFrom::Start(offset))?;

            return Ok(Box::new(file.take(self.length - offset)));
        }

        Ok(Box::new(PartsReader::new(self, offset)?))
    }

    /// Where a record that stores its position per disk sits in the whole set. `signature` is the
    /// record that has to be at the answer, and `what` names the record in a failure.
    fn global_offset(&self, disk: u32, offset: u64, signature: u32, what: &str) -> Result<u64> {
        if !self.spanned_set() {
            return Ok(offset);
        }

        let part = usize::try_from(disk)
            .ok()
            .and_then(|disk| self.parts.get(disk))
            .ok_or_else(|| {
                Error::Damaged(format!(
                    "{what} sits on disk {disk}, but the set has {} parts",
                    self.parts.len()
                ))
            })?;

        let global = part.start + offset;

        if offset < part.length && self.signature(global) == Some(signature) {
            return Ok(global);
        }

        // A writer that stored the offset from the start of the whole set instead of from the disk
        // still names the same record, which is what a reader of a joined set would have found.
        if self.signature(offset) == Some(signature) {
            return Ok(offset);
        }

        if offset >= part.length {
            return Err(Error::Damaged(format!(
                "{what} starts {offset} bytes into disk {disk}, which holds {} bytes",
                part.length
            )));
        }

        // Inside its part, so the read that follows is the one that says what is wrong there.
        Ok(global)
    }
}

/// Reads a spanned set from the middle of one part to the end of the last, so a member whose bytes
/// sit in two parts is still one stream.
struct PartsReader {
    /// The parts still to read, each with the bytes still to come from it.
    parts: Vec<(File, u64)>,
    index: usize,
}

impl PartsReader {
    fn new(bytes: &Bytes, offset: u64) -> Result<Self> {
        let mut parts = Vec::new();

        for part in &bytes.parts {
            if part.start + part.length <= offset {
                continue;
            }

            let within = offset.saturating_sub(part.start);
            let mut file = part.file.try_clone()?;
            file.seek(SeekFrom::Start(within))?;

            parts.push((file, part.length - within));
        }

        Ok(Self { parts, index: 0 })
    }
}

impl Read for PartsReader {
    fn read(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        while let Some((file, remaining)) = self.parts.get_mut(self.index) {
            if *remaining == 0 {
                self.index += 1;
                continue;
            }

            let want = buf.len().min(*remaining as usize);
            let read = file.read(&mut buf[..want])?;

            // A part the set was built from that no longer holds its bytes: the read stops here,
            // and the size or CRC check above turns that into the damaged member it is.
            if read == 0 {
                return Ok(0);
            }

            *remaining -= read as u64;
            return Ok(read);
        }

        Ok(0)
    }
}

/// What the central directory says about a member beyond the [`Entry`] the window sees.
#[derive(Clone)]
struct Record {
    local_offset: u64,
    flags: u16,
    /// The real compression method: for AES this is the one the extra field names, not 99.
    method: u16,
    /// The host and version that wrote the member, which a rebuilt directory repeats.
    made_by: u16,
    dos_time: u16,
    dos_date: u16,
    crc32: u32,
    /// Bytes on disk, including an encryption header and its authentication code.
    compressed: u64,
    size: u64,
    /// The attribute word as the directory stores it, which a rebuilt directory repeats.
    external: u32,
    encryption: Encryption,
    /// The strength of an AES member, which decides the salt length.
    aes: Option<u8>,
    /// The member's first byte, resolved from the local header the first time it is needed.
    data_offset: Option<u64>,
}

impl Record {
    /// A wrong password makes an encrypted member fail as garbage rather than at one of the two
    /// check bytes, so any failure after the payload was opened is reported as the password being
    /// wrong. That is the answer the user can act on, and the one every other ZIP tool gives.
    fn blame(&self, error: Error) -> Error {
        match error {
            Error::WrongPassword | Error::PasswordRequired => error,
            _ if self.encryption != Encryption::None => Error::WrongPassword,
            other => other,
        }
    }
}

struct ZipArchive {
    bytes: Bytes,
    entries: Vec<Entry>,
    records: Vec<Record>,
    comment: Option<String>,
    password: Option<String>,
    codepage: Option<&'static Encoding>,
    /// The streaming buffer, kept across members so a many-file archive does not allocate and
    /// zero one per member.
    scratch: Vec<u8>,
}

impl Archive for ZipArchive {
    fn format(&self) -> Format {
        Format::Zip
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let record = self.record(index)?;
        let name = self.entries[index].name.clone();
        let data_offset = self.data_offset(index)?;

        let (payload, auth) = self.payload(&record, data_offset)?;
        let mut decoder = member_decoder(&record, payload)?;

        let mut hasher = crc32fast::Hasher::new();
        let buffer = &mut self.scratch;
        let mut written = 0u64;

        loop {
            let read = match decoder.read(&mut buffer[..]) {
                Ok(read) => read,
                Err(error) => return Err(record.blame(Error::Io(error))),
            };
            if read == 0 {
                break;
            }
            hasher.update(&buffer[..read]);
            out.write_all(&buffer[..read])?;
            written += read as u64;
        }

        let crc = hasher.finalize();

        if record.size != 0 && record.size != written {
            return Err(record.blame(Error::Damaged(format!(
                "{name} holds {written} bytes, the index says {}",
                record.size
            ))));
        }

        // A container that stores a CRC means it: a mismatch is a damaged member, not a warning.
        if record.crc32 != 0 && record.crc32 != crc {
            return Err(record.blame(Error::Damaged(format!(
                "{name} fails its CRC check (stored {:08x}, read {crc:08x})",
                record.crc32
            ))));
        }

        // AES carries its own authentication code over the ciphertext; the stream hashes every
        // ciphertext byte as it is read, and drains any the decompressor left behind.
        if let Some(auth) = auth {
            auth.finish(&name).map_err(|error| record.blame(error))?;
        }

        Ok(())
    }

    /// Reads a slice of one member: a stored member is a seek and a copy, a compressed one is
    /// decoded from its first byte and the skipped part is thrown away. The whole-member CRC and the
    /// AES authentication code are not checked here, because a slice is not the whole member.
    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let record = self.record(index)?;

        // A member whose size the index does not know can only be bounded by the bytes on disk,
        // which is always at or above what it holds.
        let size = if record.size != 0 {
            record.size
        } else {
            record.compressed
        };

        if offset >= size {
            return Ok(());
        }

        let wanted = (size - offset).min(len as u64);
        if wanted == 0 {
            return Ok(());
        }

        let data_offset = self.data_offset(index)?;

        // A stored member is its own bytes, so the slice is a seek and a copy.
        if record.method == 0 && record.encryption == Encryption::None {
            let reader = self.bytes.reader(data_offset + offset)?;
            io::copy(&mut reader.take(wanted), out)?;
            return Ok(());
        }

        // A compressed member has to be decoded from its first byte; the skipped part is thrown
        // away, which still beats decompressing the whole member into memory.
        let (payload, _auth) = self.payload(&record, data_offset)?;
        let mut decoder = member_decoder(&record, payload)?;
        let buffer = &mut self.scratch;

        let mut skipped = offset;
        while skipped > 0 {
            let want = buffer.len().min(skipped as usize);
            let read = decoder.read(&mut buffer[..want])?;
            if read == 0 {
                return Err(Error::Damaged(format!(
                    "the member ended while {skipped} bytes were still to be skipped"
                )));
            }
            skipped -= read as u64;
        }

        let mut left = wanted;
        while left > 0 {
            let want = buffer.len().min(left as usize);
            let read = decoder.read(&mut buffer[..want])?;
            if read == 0 {
                break;
            }
            out.write_all(&buffer[..read])?;
            left -= read as u64;
        }

        Ok(())
    }

    fn comment(&self) -> Option<&str> {
        self.comment.as_deref()
    }
}

/// In-place extraction: the members come out from the back, and each cut takes the local header with
/// it.
impl Drain for ZipArchive {
    fn offsets(&self) -> Vec<u64> {
        self.records
            .iter()
            .map(|record| record.local_offset)
            .collect()
    }

    fn cut(&mut self, at: u64) -> Result<()> {
        let part = &mut self.bytes.parts[0];
        part.file.set_len(at)?;
        part.length = at;
        self.bytes.length = at;

        Ok(())
    }

    /// Writes a fresh central directory and end record for the members that are still below the cut.
    ///
    /// The directory that came with the archive went with the members it described, so the index this
    /// reader holds is the only copy of what is left. Offsets stay 64-bit: a member past the 4 GiB
    /// mark keeps its Zip64 record instead of being written with a saturated 32-bit one.
    fn seal(&mut self, length: u64) -> Result<()> {
        let mut directory = Vec::new();
        let mut count = 0u64;

        for (entry, record) in self.entries.iter().zip(&self.records) {
            if record.local_offset >= length {
                continue;
            }

            directory.extend_from_slice(&rebuilt_central(entry, record));
            count += 1;
        }

        let size = directory.len() as u64;
        let end = end_records(count, length, size);
        let whole = length + size + end.len() as u64;

        let part = &mut self.bytes.parts[0];
        part.file.seek(SeekFrom::Start(length))?;
        part.file.write_all(&directory)?;
        part.file.write_all(&end)?;
        part.file.flush()?;

        part.length = whole;
        self.bytes.length = whole;

        Ok(())
    }
}

impl ZipArchive {
    fn record(&self, index: usize) -> Result<Record> {
        self.records
            .get(index)
            .cloned()
            .ok_or_else(|| Error::Other(format!("there is no member number {index}")))
    }

    /// The first byte of a member's data, read from its local header once and remembered.
    fn data_offset(&mut self, index: usize) -> Result<u64> {
        if let Some(offset) = self.records[index].data_offset {
            return Ok(offset);
        }

        let local_offset = self.records[index].local_offset;
        let mut header = [0u8; 30];

        self.bytes.read_at(local_offset, &mut header)?;

        if read_u32(&header, 0) != LOCAL {
            return Err(Error::Damaged(format!(
                "member {index} does not start with a local header"
            )));
        }

        let name = u64::from(read_u16(&header, 26));
        let extra = u64::from(read_u16(&header, 28));
        let offset = local_offset + 30 + name + extra;

        self.records[index].data_offset = Some(offset);
        Ok(offset)
    }

    /// The member's bytes on disk, already decrypted when the member is protected. An AES member
    /// also carries the handle that finishes its authentication over the ciphertext as it streams.
    fn payload(
        &self,
        record: &Record,
        data_offset: u64,
    ) -> Result<(codec::Reader, Option<AesAuth>)> {
        let mut file = self.bytes.reader(data_offset)?;

        match record.encryption {
            Encryption::None => Ok((Box::new(file.take(record.compressed)), None)),

            Encryption::ZipCrypto => {
                if record.compressed < 12 {
                    return Err(Error::Damaged(
                        "a ZipCrypto member is shorter than its header".to_string(),
                    ));
                }

                let password = self.password()?;
                let mut keys = codec::crypt::ZipCrypto::new(password.as_bytes());

                let mut header = [0u8; 12];
                file.read_exact(&mut header)?;

                let mut plain = [0u8; 12];
                for (index, byte) in header.iter().enumerate() {
                    plain[index] = keys.decrypt(*byte);
                }

                // The check byte is the top of the CRC, unless the sizes were unknown while the
                // member was written — then it is the top of the DOS time. Both conventions are in
                // the wild, so either is accepted; a wrong password still fails the CRC or the
                // decompressor after this.
                let check = if record.flags & FLAG_DESCRIPTOR != 0 {
                    (record.dos_time >> 8) as u8
                } else {
                    (record.crc32 >> 24) as u8
                };
                let alternate = (record.crc32 != 0).then_some((record.crc32 >> 24) as u8);

                if plain[11] != check && alternate != Some(plain[11]) {
                    return Err(Error::WrongPassword);
                }

                Ok((
                    Box::new(ZipCryptoReader {
                        inner: file.take(record.compressed - 12),
                        keys,
                    }),
                    None,
                ))
            }

            Encryption::Aes128 | Encryption::Aes192 | Encryption::Aes256 => {
                let strength = record.aes.ok_or_else(|| {
                    Error::Damaged("an AES member without its extra field".to_string())
                })?;

                let salt_length = salt_length(strength)?;
                let overhead = salt_length + 2 + AES_TAG;
                if record.compressed < overhead as u64 {
                    return Err(Error::Damaged(
                        "an AES member is shorter than its header".to_string(),
                    ));
                }

                let mut salt = vec![0u8; salt_length];
                file.read_exact(&mut salt)?;
                let mut verifier = [0u8; 2];
                file.read_exact(&mut verifier)?;

                let keys = derive(self.password()?, &salt, strength)?;
                if keys.verifier != verifier {
                    return Err(Error::WrongPassword);
                }

                let mac = Hmac::<Sha1>::new_from_slice(&keys.mac)
                    .map_err(|_| Error::Other("the HMAC key was refused".to_string()))?;
                let stream = Arc::new(Mutex::new(AesStream {
                    inner: file,
                    remaining: record.compressed - overhead as u64,
                    mac: Some(mac),
                    ctr: Ctr::new(strength, &keys.key)?,
                }));

                Ok((
                    Box::new(AesReader {
                        stream: Arc::clone(&stream),
                    }),
                    Some(AesAuth { stream }),
                ))
            }
        }
    }

    fn password(&self) -> Result<&str> {
        self.password.as_deref().ok_or(Error::PasswordRequired)
    }

    /// Whether any central directory record marks its member as encrypted, without building the
    /// entries the index normally keeps.
    fn directory_encrypted(&self) -> Result<Option<bool>> {
        let end = self.find_end()?;
        let start = self.bytes.global_offset(
            end.directory_disk,
            end.directory_offset,
            CENTRAL,
            "the central directory",
        )?;

        let mut file = BufReader::new(self.bytes.reader(start)?);
        let mut extra = Vec::new();
        let mut read = 0u64;

        while read < end.count {
            let mut header = [0u8; 46];
            match file.read_exact(&mut header) {
                Ok(()) => {}
                Err(error) if error.kind() == io::ErrorKind::UnexpectedEof => return Ok(None),
                Err(error) => return Err(Error::Io(error)),
            }

            if read_u32(&header, 0) != CENTRAL {
                return Ok(None);
            }

            let flags = read_u16(&header, 8);
            if flags & FLAG_ENCRYPTED != 0 {
                return Ok(Some(true));
            }

            let name_length = usize::from(read_u16(&header, 28));
            let extra_length = usize::from(read_u16(&header, 30));
            let comment_length = usize::from(read_u16(&header, 32));

            skip_exact(&mut file, name_length)?;
            extra.clear();
            extra.resize(extra_length, 0);
            file.read_exact(&mut extra)?;
            skip_exact(&mut file, comment_length)?;

            if extra_has_aes(&extra) {
                return Ok(Some(true));
            }

            read += 1;
        }

        Ok(Some(false))
    }

    /// Reads the central directory, which is the whole index.
    fn read_directory(&mut self) -> Result<()> {
        let end = self.find_end()?;
        let start = self.bytes.global_offset(
            end.directory_disk,
            end.directory_offset,
            CENTRAL,
            "the central directory",
        )?;

        let mut file = BufReader::new(self.bytes.reader(start)?);

        let mut entries = Vec::new();
        let mut records = Vec::new();

        while (entries.len() as u64) < end.count {
            let mut header = [0u8; 46];
            match file.read_exact(&mut header) {
                Ok(()) => {}
                Err(error) if error.kind() == io::ErrorKind::UnexpectedEof => break,
                Err(error) => return Err(Error::Io(error)),
            }

            if read_u32(&header, 0) != CENTRAL {
                break;
            }

            let made_by = read_u16(&header, 4);
            let flags = read_u16(&header, 8);
            let method = read_u16(&header, 10);
            let time = read_u16(&header, 12);
            let date = read_u16(&header, 14);
            let crc = read_u32(&header, 16);
            let compressed = u64::from(read_u32(&header, 20));
            let size = u64::from(read_u32(&header, 24));
            let name_length = usize::from(read_u16(&header, 28));
            let extra_length = usize::from(read_u16(&header, 30));
            let comment_length = usize::from(read_u16(&header, 32));
            let disk = u32::from(read_u16(&header, 34));
            let external = read_u32(&header, 38);
            let offset = u64::from(read_u32(&header, 42));

            let mut name = vec![0u8; name_length];
            let mut extra = vec![0u8; extra_length];
            let mut comment = vec![0u8; comment_length];
            file.read_exact(&mut name)?;
            file.read_exact(&mut extra)?;
            file.read_exact(&mut comment)?;

            let parsed = parse_extra(&extra, &name, size, compressed, offset, disk);

            // The directory stores a member's local header offset relative to the disk the member
            // starts on, so the part table turns it into one position in the whole set.
            let local = self.bytes.global_offset(
                parsed.disk,
                parsed.offset,
                LOCAL,
                "a member's local header",
            )?;
            let name = decode_name(&name, flags, self.codepage, parsed.unicode_name.as_deref());

            let (encryption, method, aes) = match parsed.aes {
                Some(extra) => (extra.encryption(), extra.method, Some(extra.strength)),
                None if flags & FLAG_ENCRYPTED != 0 => (Encryption::ZipCrypto, method, None),
                None => (Encryption::None, method, None),
            };

            let unix_mode = external >> 16;
            let dos_attributes = external & 0xFF;
            let unix_host = made_by >> 8 == 3;

            let attributes = if unix_host && unix_mode != 0 {
                unix_mode
            } else {
                dos_attributes
            };

            let is_directory = name.ends_with('/')
                || (unix_host && unix_mode & 0o170000 == 0o040000)
                || (unix_host && dos_attributes & 0x10 != 0);

            entries.push(Entry {
                index: entries.len(),
                name,
                is_directory,
                size: parsed.size,
                compressed: parsed.compressed,
                crc32: crc,
                method: method_from_id(method),
                encrypted: encryption != Encryption::None,
                modified: parsed
                    .ntfs_time
                    .or_else(|| dos_to_unix_millis(date, time)),
                attributes,
            });

            records.push(Record {
                local_offset: local,
                flags,
                method,
                made_by,
                dos_time: time,
                dos_date: date,
                crc32: crc,
                compressed: parsed.compressed,
                size: parsed.size,
                external,
                encryption,
                aes,
                data_offset: None,
            });
        }

        if end.count > 0 && (entries.len() as u64) < end.count {
            return Err(Error::Damaged(format!(
                "the directory lists {} members but only {} are readable",
                end.count,
                entries.len()
            )));
        }

        let comment = decode_name(&end.comment, 0, self.codepage, None);

        self.comment = if comment.is_empty() { None } else { Some(comment) };
        self.entries = entries;
        self.records = records;

        Ok(())
    }

    /// Finds the end of central directory record by scanning back from the end, then takes the
    /// Zip64 record when the fields are saturated.
    fn find_end(&self) -> Result<End> {
        let raw = find_raw_end(&self.bytes)?
            .ok_or_else(|| Error::Damaged("there is no end of central directory record".to_string()))?;

        // A ZIP split over several volumes that this reader has no part table for keeps only part
        // of its members here, so it must not be mistaken for a complete archive.
        if !self.bytes.spanned_set()
            && ((raw.disk != 0 && raw.disk != u32::from(MAX16 as u16))
                || (raw.directory_disk != 0 && raw.directory_disk != u32::from(MAX16 as u16)))
        {
            return Err(Error::Unsupported(
                "a ZIP split over several volumes whose other parts are missing".to_string(),
            ));
        }

        let mut end = End {
            count: raw.count,
            directory_disk: raw.directory_disk,
            directory_offset: raw.directory_offset,
            comment: raw.comment,
        };

        let saturated = raw.entries_on_disk == u64::from(MAX16 as u16)
            || raw.count == u64::from(MAX16 as u16)
            || raw.directory_size == MAX32
            || raw.directory_offset == MAX32;

        if saturated && raw.offset >= 20 {
            let mut locator = [0u8; 20];
            self.bytes.read_at(raw.offset - 20, &mut locator)?;

            if read_u32(&locator, 0) == ZIP64_LOCATOR {
                let at = self.zip64_offset(read_u32(&locator, 4), read_u64(&locator, 8))?;

                let mut record = [0u8; 56];
                self.bytes.read_at(at, &mut record)?;

                if read_u32(&record, 0) == ZIP64_END {
                    if !self.bytes.spanned_set()
                        && (read_u32(&record, 16) != 0 || read_u32(&record, 20) != 0)
                    {
                        return Err(Error::Unsupported(
                            "a ZIP split over several volumes whose other parts are missing"
                                .to_string(),
                        ));
                    }

                    let with_directory = read_u32(&record, 20);

                    end.count = read_u64(&record, 32);

                    if with_directory != MAX32 as u32 {
                        end.directory_disk = with_directory;
                    }

                    end.directory_offset = read_u64(&record, 48);
                }
            }
        }

        Ok(end)
    }

    /// Where the Zip64 end record sits. Its locator stores an offset relative to the disk it names,
    /// exactly like the directory stores one per disk.
    fn zip64_offset(&self, disk: u32, offset: u64) -> Result<u64> {
        if !self.bytes.spanned_set() {
            return Ok(offset);
        }

        if let Some(part) = usize::try_from(disk)
            .ok()
            .and_then(|disk| self.bytes.parts.get(disk))
        {
            let global = part.start + offset;

            if self.bytes.signature(global) == Some(ZIP64_END) {
                return Ok(global);
            }
        }

        // A writer that stored the offset from the start of the whole set still names the record.
        if self.bytes.signature(offset) == Some(ZIP64_END) {
            return Ok(offset);
        }

        Err(Error::Damaged(format!(
            "the Zip64 end record is not {offset} bytes into disk {disk}, where its locator says"
        )))
    }

    /// Walks the local headers when there is no usable central directory. The sizes and the CRC come
    /// from the header when it has them, and otherwise from the data descriptor behind the member.
    fn scan_local_headers(&mut self) -> Result<()> {
        let mut entries = Vec::new();
        let mut records = Vec::new();
        let mut offset = 0u64;

        while let Some(header) = self.find_signature(offset, LOCAL)? {
            let mut fixed = [0u8; 30];
            if self.bytes.read_at(header, &mut fixed).is_err() {
                break;
            }

            if read_u32(&fixed, 0) != LOCAL {
                break;
            }

            let flags = read_u16(&fixed, 6);
            let method = read_u16(&fixed, 8);
            let time = read_u16(&fixed, 10);
            let date = read_u16(&fixed, 12);
            let crc = read_u32(&fixed, 14);
            let mut compressed = u64::from(read_u32(&fixed, 18));
            let mut size = u64::from(read_u32(&fixed, 22));
            let name_length = u64::from(read_u16(&fixed, 26));
            let extra_length = u64::from(read_u16(&fixed, 28));

            let mut name = vec![0u8; name_length as usize];
            let mut extra = vec![0u8; extra_length as usize];
            let fields = header + 30;
            if self.bytes.read_at(fields, &mut name).is_err()
                || self.bytes.read_at(fields + name_length, &mut extra).is_err()
            {
                break;
            }

            let data = header + 30 + name_length + extra_length;

            // The local header carries the same extra fields the directory would, which is how a
            // recovered member can still be Zip64 or AES.
            let parsed = parse_extra(&extra, &name, size, compressed, 0, 0);
            size = parsed.size;
            compressed = parsed.compressed;

            let (encryption, method, aes) = match parsed.aes {
                Some(extra) => (extra.encryption(), extra.method, Some(extra.strength)),
                None if flags & FLAG_ENCRYPTED != 0 => (Encryption::ZipCrypto, method, None),
                None => (Encryption::None, method, None),
            };

            if flags & FLAG_DESCRIPTOR != 0 && compressed == 0 && size == 0 {
                match self.find_signature(data, DESCRIPTOR)? {
                    Some(at) => {
                        let mut descriptor = [0u8; 16];
                        self.bytes.read_at(at, &mut descriptor)?;
                        compressed = u64::from(read_u32(&descriptor, 8));
                        size = u64::from(read_u32(&descriptor, 12));
                    }
                    None => {
                        // No descriptor either: the next header at least says where this member
                        // stops, which is enough for a stored member and for any decompressor that
                        // stops at its own end marker.
                        let next = self.next_header(data)?;
                        compressed = next.saturating_sub(data);
                        size = if method == 0 { compressed } else { 0 };
                    }
                }
            }

            let name = decode_name(&name, flags, self.codepage, parsed.unicode_name.as_deref());
            let is_directory = name.ends_with('/');

            entries.push(Entry {
                index: entries.len(),
                name,
                is_directory,
                size,
                compressed,
                crc32: crc,
                method: method_from_id(method),
                encrypted: encryption != Encryption::None,
                modified: parsed
                    .ntfs_time
                    .or_else(|| dos_to_unix_millis(date, time)),
                attributes: if is_directory { 0x10 } else { 0 },
            });

            records.push(Record {
                local_offset: header,
                flags,
                method,
                // A header walked from the file names no host, so the attribute word below is the
                // one this crate's own writer puts in a directory record.
                made_by: 30 | (3 << 8),
                dos_time: time,
                dos_date: date,
                crc32: crc,
                compressed,
                size,
                external: if is_directory {
                    (0o040755 << 16) | 0x10
                } else {
                    (0o100644 << 16) | 0x20
                },
                encryption,
                aes,
                data_offset: None,
            });

            let next = data.saturating_add(compressed);
            if next <= offset {
                break;
            }
            offset = next;
        }

        if entries.is_empty() {
            return Err(Error::Damaged(
                "neither a central directory nor a local header was found".to_string(),
            ));
        }

        self.entries = entries;
        self.records = records;

        Ok(())
    }

    /// The position of `signature` at or after `from`, read in blocks so a big file is never held in
    /// memory.
    fn find_signature(&self, from: u64, signature: u32) -> Result<Option<u64>> {
        let wanted = signature.to_le_bytes();
        let mut offset = from;
        let mut buffer = vec![0u8; 64 * 1024 + 3];

        while offset + 4 <= self.bytes.length {
            let read = self.bytes.read_upto(offset, &mut buffer)?;
            if read < 4 {
                return Ok(None);
            }

            if let Some(at) = buffer[..read].windows(4).position(|window| window == wanted) {
                return Ok(Some(offset + at as u64));
            }

            // Keep three bytes so a signature that straddles two reads is still found.
            offset += (read - 3) as u64;
        }

        Ok(None)
    }

    /// Where the next member — or the directory, or the end record — starts. Used only while walking
    /// local headers that have no sizes.
    fn next_header(&self, from: u64) -> Result<u64> {
        let mut next = self.bytes.length;

        for signature in [LOCAL, CENTRAL, END] {
            if let Some(at) = self.find_signature(from, signature)? {
                next = next.min(at);
            }
        }

        Ok(next)
    }
}

/// The end of central directory record, after Zip64 lifted the saturated fields.
struct End {
    count: u64,
    /// The disk the directory starts on, and where it starts on that disk.
    directory_disk: u32,
    directory_offset: u64,
    comment: Vec<u8>,
}

/// The end of central directory record as it sits in the file, before Zip64 lifts anything.
struct RawEnd {
    /// Where the record itself starts.
    offset: u64,
    /// The disk this record was written on.
    disk: u32,
    /// The disk the directory starts on.
    directory_disk: u32,
    entries_on_disk: u64,
    count: u64,
    directory_size: u64,
    directory_offset: u64,
    comment: Vec<u8>,
}

impl RawEnd {
    /// Whether the record says the archive was cut over several disks, which only a part table can
    /// read. A plain cut of a finished archive leaves every one of these at zero.
    fn spanned(&self) -> bool {
        self.disk != 0
            || self.directory_disk != 0
            || self.entries_on_disk != self.count
            || self.entries_on_disk == u64::from(MAX16 as u16)
    }
}

/// The end of central directory record that closes `bytes`, if there is one.
fn find_raw_end(bytes: &Bytes) -> Result<Option<RawEnd>> {
    if bytes.length < 22 {
        return Ok(None);
    }

    let tail_length = bytes.length.min(22 + 0xFFFF);
    let mut tail = vec![0u8; tail_length as usize];
    bytes.read_at(bytes.length - tail_length, &mut tail)?;

    let mut index = tail.len() - 22;
    loop {
        if read_u32(&tail, index) == END {
            let comment = usize::from(read_u16(&tail, index + 20));

            // A record whose comment runs past the end of the file is not this archive's: it is
            // inside a member that happens to hold the signature.
            if index + 22 + comment <= tail.len() {
                return Ok(Some(RawEnd {
                    offset: bytes.length - tail_length + index as u64,
                    disk: u32::from(read_u16(&tail, index + 4)),
                    directory_disk: u32::from(read_u16(&tail, index + 6)),
                    entries_on_disk: u64::from(read_u16(&tail, index + 8)),
                    count: u64::from(read_u16(&tail, index + 10)),
                    directory_size: u64::from(read_u32(&tail, index + 12)),
                    directory_offset: u64::from(read_u32(&tail, index + 16)),
                    comment: tail[index + 22..index + 22 + comment].to_vec(),
                }));
            }
        }

        if index == 0 {
            return Ok(None);
        }

        index -= 1;
    }
}

/// The bytes of a spanned set when `path` is one of its parts, or `None` when it is a file of its
/// own.
///
/// A set is recognised by its names: `name.001`, `name.002`, … the way this app and 7-Zip number
/// parts, or `name.z01`, `name.z02`, … closed by `name.zip`, the way WinZip does. The names alone do
/// not make a spanned archive, though — the first part's spanning marker or the disk numbers in the
/// last part's end record do. Without either, the parts are a plain cut of one finished archive that
/// only joining can rebuild, which is what the caller is told to do.
fn set_bytes(path: &Path) -> Result<Option<Bytes>> {
    let Some(names) = part_names(path)? else {
        return Ok(None);
    };

    if names.len() < 2 {
        return Ok(None);
    }

    let bytes = Bytes::spanned(names)?;

    let Some(raw) = find_raw_end(&bytes)? else {
        return Err(Error::Unsupported(format!(
            "{} is one part of a set that is not spanned: join the parts in order and open the joined file",
            path.display()
        )));
    };

    if raw.spanned() || bytes.signature(0) == Some(DESCRIPTOR) {
        return Ok(Some(bytes));
    }

    Err(Error::Unsupported(format!(
        "{} is one part of a ZIP that was cut by bytes, not a spanned archive: join the parts in order and open the joined file",
        path.display()
    )))
}

/// The parts of the set `path` belongs to, in order, when its name numbers it as one.
fn part_names(path: &Path) -> Result<Option<Vec<PathBuf>>> {
    let Some(name) = path.file_name().and_then(|name| name.to_str()) else {
        return Ok(None);
    };
    let directory = path.parent().unwrap_or_else(|| Path::new(""));

    let Some((stem, suffix)) = name.rsplit_once('.') else {
        return Ok(None);
    };

    // `name.NNN`: the numbering this app and 7-Zip give a set's parts.
    if suffix.len() == 3 && suffix.bytes().all(|byte| byte.is_ascii_digit()) {
        return numbered(directory, stem).map(Some);
    }

    // `name.zNN`: WinZip's numbering, closed by `name.zip`.
    if suffix.len() == 3
        && suffix.starts_with(['z', 'Z'])
        && suffix[1..].bytes().all(|byte| byte.is_ascii_digit())
    {
        return zipped(directory, stem).map(Some);
    }

    // `name.zip`, which is the last part of a `name.z01` set and otherwise a file of its own.
    if name.len() > 4 && name.to_ascii_lowercase().ends_with(".zip") {
        let stem = &name[..name.len() - 4];

        if !directory.join(format!("{stem}.z01")).is_file()
            && !directory.join(format!("{stem}.Z01")).is_file()
        {
            return Ok(None);
        }

        return zipped(directory, stem).map(Some);
    }

    Ok(None)
}

/// The `stem.001`, `stem.002`, … parts, up to the first number that is not on the disk.
fn numbered(directory: &Path, stem: &str) -> Result<Vec<PathBuf>> {
    let mut parts = Vec::new();
    let mut number = 1;

    while number <= MAX_PARTS {
        let part = directory.join(format!("{stem}.{number:03}"));

        if !part.is_file() {
            break;
        }

        parts.push(part);
        number += 1;
    }

    // A number past the hole says the set is there but one of its parts is not: reading what is
    // left as the whole set would hide every member behind the hole.
    for later in (number + 1)..=MAX_PARTS {
        if directory.join(format!("{stem}.{later:03}")).is_file() {
            return Err(Error::Damaged(format!(
                "{} is missing from the set, so its parts cannot be read as one archive",
                directory.join(format!("{stem}.{number:03}")).display()
            )));
        }
    }

    Ok(parts)
}

/// The `stem.z01`, `stem.z02`, … parts and the final `stem.zip`.
fn zipped(directory: &Path, stem: &str) -> Result<Vec<PathBuf>> {
    let mut parts = Vec::new();
    let mut number = 1;

    while number < 100 {
        let part = directory.join(format!("{stem}.z{number:02}"));

        if !part.is_file() {
            break;
        }

        parts.push(part);
        number += 1;
    }

    // The same hole the numbered parts can have.
    for later in (number + 1)..100 {
        if directory.join(format!("{stem}.z{later:02}")).is_file() {
            return Err(Error::Damaged(format!(
                "{} is missing from the set, so its parts cannot be read as one archive",
                directory.join(format!("{stem}.z{number:02}")).display()
            )));
        }
    }

    let last = directory.join(format!("{stem}.zip"));

    if !parts.is_empty() {
        if !last.is_file() {
            return Err(Error::Damaged(format!(
                "the set has no final {} part",
                last.display()
            )));
        }

        parts.push(last);
    }

    Ok(parts)
}

/// The extra fields a member's records can carry.
struct Extras {
    size: u64,
    compressed: u64,
    offset: u64,
    /// The disk the member starts on, which a Zip64 extra can lift from its own field.
    disk: u32,
    unicode_name: Option<String>,
    ntfs_time: Option<i64>,
    aes: Option<AesExtra>,
}

/// WinZip's 0x9901 extra field.
struct AesExtra {
    strength: u8,
    method: u16,
}

impl AesExtra {
    fn encryption(&self) -> Encryption {
        match self.strength {
            1 => Encryption::Aes128,
            2 => Encryption::Aes192,
            _ => Encryption::Aes256,
        }
    }
}

/// Skips a fixed number of bytes on a reader that cannot seek.
fn skip_exact(reader: &mut impl Read, mut count: usize) -> Result<()> {
    let mut buffer = [0u8; 1024];
    while count > 0 {
        let want = count.min(buffer.len());
        reader.read_exact(&mut buffer[..want])?;
        count -= want;
    }
    Ok(())
}

/// Reads WinZip's 0x9901 AES extra field, when `field` is one.
fn parse_aes_extra(field: &[u8]) -> Option<AesExtra> {
    if field.len() >= 7 && &field[2..4] == b"AE" {
        let version = read_u16(field, 0);
        if version == 1 || version == 2 {
            return Some(AesExtra {
                strength: field[4],
                method: read_u16(field, 5),
            });
        }
    }
    None
}

/// Whether an extra-field block holds a WinZip AES record.
fn extra_has_aes(extra: &[u8]) -> bool {
    let mut at = 0;
    while at + 4 <= extra.len() {
        let id = read_u16(extra, at);
        let length = usize::from(read_u16(extra, at + 2));
        let start = at + 4;
        let Some(end) = start.checked_add(length) else {
            break;
        };
        if end > extra.len() {
            break;
        }
        if id == EXTRA_AES && parse_aes_extra(&extra[start..end]).is_some() {
            return true;
        }
        at = end;
    }
    false
}

fn parse_extra(extra: &[u8], name: &[u8], size: u64, compressed: u64, offset: u64, disk: u32) -> Extras {
    let mut extras = Extras {
        size,
        compressed,
        offset,
        disk,
        unicode_name: None,
        ntfs_time: None,
        aes: None,
    };

    let mut at = 0;
    while at + 4 <= extra.len() {
        let id = read_u16(extra, at);
        let length = usize::from(read_u16(extra, at + 2));
        let start = at + 4;
        let end = start + length;

        if end > extra.len() {
            break;
        }

        let field = &extra[start..end];

        match id {
            // Zip64 lifts only the fields the record had to saturate, in the order they appear.
            EXTRA_ZIP64 => {
                let mut cursor = 0;
                for value in [
                    &mut extras.size,
                    &mut extras.compressed,
                    &mut extras.offset,
                ] {
                    if *value == MAX32 {
                        if cursor + 8 > field.len() {
                            break;
                        }
                        *value = read_u64(field, cursor);
                        cursor += 8;
                    }
                }

                // The disk a member starts on is the last field, lifted only when its own field
                // saturated: four bytes, after the three eight-byte ones.
                if extras.disk == u32::from(MAX16 as u16) && cursor + 4 <= field.len() {
                    extras.disk = read_u32(field, cursor);
                }
            }

            EXTRA_AES => {
                extras.aes = parse_aes_extra(field);
            }

            // A UTF-8 name for a member whose own name field is in some code page. The CRC guards
            // against an extra field left over from a different member.
            EXTRA_UNICODE_PATH
                if field.len() > 5
                    && field[0] == 1
                    && read_u32(field, 1) == crc32fast::hash(name) =>
            {
                if let Ok(unicode) = std::str::from_utf8(&field[5..]) {
                    extras.unicode_name = Some(unicode.to_string());
                }
            }

            EXTRA_NTFS if field.len() >= 4 => {
                let mut cursor = 4;
                while cursor + 4 <= field.len() {
                    let tag = read_u16(field, cursor);
                    let length = usize::from(read_u16(field, cursor + 2));
                    let start = cursor + 4;
                    let end = start + length;

                    if end > field.len() {
                        break;
                    }

                    if tag == 1 && end - start >= 8 {
                        extras.ntfs_time = filetime_to_unix_millis(read_u64(field, start));
                    }

                    // The attributes of a tag follow each other without padding.
                    cursor = end;
                }
            }

            _ => {}
        }

        at = end;
    }

    extras
}

fn member_decoder(record: &Record, mut input: codec::Reader) -> Result<codec::Reader> {
    let hint = if record.size == 0 {
        None
    } else {
        Some(record.size)
    };

    match method_from_id(record.method) {
        // ZIP's LZMA member starts with its own header: the coder version, the size of the
        // properties, then the five property bytes themselves.
        Method::Lzma => {
            let mut header = [0u8; 4];
            input.read_exact(&mut header)?;

            let properties = usize::from(read_u16(&header, 2));
            if properties < 5 {
                return Err(Error::Damaged(format!(
                    "the LZMA header declares {properties} property bytes"
                )));
            }

            let mut fields = vec![0u8; properties];
            input.read_exact(&mut fields)?;

            codec::lzma::decoder_with_props(input, &fields[..5], hint)
        }

        // PPMd hides its order and memory in two bytes in front of the stream.
        Method::Ppmd => {
            let mut properties = [0u8; 2];
            input.read_exact(&mut properties)?;
            codec::ppmd::decoder_with_props(input, properties, hint)
        }

        method => codec::decoder(method, input, hint),
    }
}

fn method_from_id(id: u16) -> Method {
    match id {
        0 => Method::Store,
        8 => Method::Deflate,
        9 => Method::Deflate64,
        12 => Method::Bzip2,
        14 => Method::Lzma,
        33 => Method::Lzma2,
        93 => Method::Zstd,
        95 => Method::Xz,
        98 => Method::Ppmd,
        other => Method::Unknown(other),
    }
}

fn method_id(method: Method) -> Option<u16> {
    Some(match method {
        Method::Store => 0,
        Method::Deflate => 8,
        Method::Deflate64 => 9,
        Method::Bzip2 => 12,
        Method::Lzma => 14,
        Method::Lzma2 => 33,
        Method::Zstd => 93,
        Method::Xz => 95,
        Method::Ppmd => 98,
        Method::Lzx | Method::Unknown(_) => return None,
    })
}

/// A member's name: the UTF-8 flag first, then an explicit Unicode extra field, then the code page
/// the visitor chose, and finally CP437 — the code page ZIP itself says a legacy name uses — with
/// `chardetng` consulted only for the cases where CP437 is clearly wrong.
fn decode_name(
    raw: &[u8],
    flags: u16,
    codepage: Option<&'static Encoding>,
    unicode: Option<&str>,
) -> String {
    if flags & FLAG_UTF8 != 0 {
        return String::from_utf8_lossy(raw).into_owned();
    }

    if let Some(unicode) = unicode {
        return unicode.to_string();
    }

    if let Some(codepage) = codepage {
        return codepage.decode(raw).0.into_owned();
    }

    if let Ok(name) = std::str::from_utf8(raw) {
        return name.to_string();
    }

    let mut detector = chardetng::EncodingDetector::new(chardetng::Iso2022JpDetection::Allow);
    detector.feed(raw, true);
    let guess = detector.guess(None, chardetng::Utf8Detection::Allow);

    // A short name with a few high bytes is guessed as windows-1252 by almost every detector, and
    // that is exactly the case where the format's own default is the better answer.
    if guess == encoding_rs::WINDOWS_1252 {
        cp437(raw)
    } else {
        guess.decode(raw).0.into_owned()
    }
}

/// The top half of CP437, the code page a ZIP name without a UTF-8 flag is defined to use.
const CP437_HIGH: &str = "ÇüéâäàåçêëèïîìÄÅ\
ÉæÆôöòûùÿÖÜ¢£¥₧ƒ\
áíóúñÑªº¿⌐¬½¼¡«»\
░▒▓│┤╡╢╖╕╣║╗╝╜╛┐\
└┴┬├─┼╞╟╚╔╩╦╠═╬╧\
╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀\
αßΓπΣσµτΦΘΩδ∞φε∩\
≡±≥≤⌠⌡÷≈°∙·√ⁿ²■\u{a0}";

fn cp437(raw: &[u8]) -> String {
    let high: Vec<char> = CP437_HIGH.chars().collect();

    raw.iter()
        .map(|byte| {
            if *byte < 0x80 {
                char::from(*byte)
            } else {
                high[usize::from(*byte) - 0x80]
            }
        })
        .collect()
}

/// A DOS date and time as Unix milliseconds. The format has no timezone, so the value is read as
/// UTC: a timestamp off by the writer's offset is still the right wall clock on the machine that
/// wrote it, and no reader can do better without a timezone database.
fn dos_to_unix_millis(date: u16, time: u16) -> Option<i64> {
    if date == 0 && time == 0 {
        return None;
    }

    let day = i64::from(date & 0x1F);
    let month = i64::from((date >> 5) & 0x0F);
    let year = 1980 + i64::from(date >> 9);

    if !(1..=12).contains(&month) || !(1..=31).contains(&day) {
        return None;
    }

    let seconds = i64::from(time & 0x1F) * 2;
    let minutes = i64::from((time >> 5) & 0x3F);
    let hours = i64::from((time >> 11) & 0x1F);

    let days = days_from_civil(year, month, day);
    Some((days * 86_400 + hours * 3600 + minutes * 60 + seconds) * 1000)
}

fn unix_millis_to_dos(millis: i64) -> (u16, u16) {
    let seconds = millis.div_euclid(1000);
    let days = seconds.div_euclid(86_400);
    let of_day = seconds.rem_euclid(86_400);

    let (year, month, day) = civil_from_days(days);
    let year = year.clamp(1980, 2107);

    let date = (((year - 1980) as u16) << 9) | ((month as u16) << 5) | day as u16;
    let time = (((of_day / 3600) as u16) << 11)
        | ((((of_day % 3600) / 60) as u16) << 5)
        | (((of_day % 60) / 2) as u16);

    (date, time)
}

/// Days since 1970-01-01 for a Gregorian date, by Howard Hinnant's civil-days algorithm.
fn days_from_civil(year: i64, month: i64, day: i64) -> i64 {
    let year = if month <= 2 { year - 1 } else { year };
    let era = if year >= 0 { year } else { year - 399 } / 400;
    let of_era = year - era * 400;
    let of_year = (153 * (if month > 2 { month - 3 } else { month + 9 }) + 2) / 5 + day - 1;
    let of_era = of_era * 365 + of_era / 4 - of_era / 100 + of_year;

    era * 146_097 + of_era - 719_468
}

fn civil_from_days(days: i64) -> (i64, i64, i64) {
    let days = days + 719_468;
    let era = if days >= 0 { days } else { days - 146_096 } / 146_097;
    let of_era = days - era * 146_097;
    let of_year = (of_era - of_era / 1460 + of_era / 36_524 - of_era / 146_096) / 365;
    let of_day = of_era - (365 * of_year + of_year / 4 - of_year / 100);
    let month = (5 * of_day + 2) / 153;

    let day = of_day - (153 * month + 2) / 5 + 1;
    let month = if month < 10 { month + 3 } else { month - 9 };
    let year = of_year + era * 400 + i64::from(month <= 2);

    (year, month, day)
}

/// A Windows FILETIME — 100 ns ticks since 1601 — as Unix milliseconds.
fn filetime_to_unix_millis(filetime: u64) -> Option<i64> {
    const EPOCH: u64 = 116_444_736_000_000_000;

    if filetime < EPOCH {
        return None;
    }

    Some(((filetime - EPOCH) / 10_000) as i64)
}

fn read_u16(bytes: &[u8], at: usize) -> u16 {
    u16::from_le_bytes(bytes[at..at + 2].try_into().expect("two bytes"))
}

fn read_u32(bytes: &[u8], at: usize) -> u32 {
    u32::from_le_bytes(bytes[at..at + 4].try_into().expect("four bytes"))
}

fn read_u64(bytes: &[u8], at: usize) -> u64 {
    u64::from_le_bytes(bytes[at..at + 8].try_into().expect("eight bytes"))
}

/// The member's bytes on disk with ZipCrypto undone, one byte at a time because every byte rolls the
/// keys.
struct ZipCryptoReader {
    inner: io::Take<codec::Reader>,
    keys: codec::crypt::ZipCrypto,
}

impl Read for ZipCryptoReader {
    fn read(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        let read = self.inner.read(buf)?;
        for byte in &mut buf[..read] {
            *byte = self.keys.decrypt(*byte);
        }
        Ok(read)
    }
}

/// WinZip's AES-CTR: no nonce, and a little-endian block counter that starts at one.
struct Ctr {
    cipher: Cipher,
    counter: u128,
    keystream: [u8; 16],
    used: usize,
}

enum Cipher {
    Aes128(aes::Aes128),
    Aes192(aes::Aes192),
    Aes256(aes::Aes256),
}

impl Ctr {
    fn new(strength: u8, key: &[u8]) -> Result<Self> {
        let cipher = match strength {
            1 if key.len() == 16 => Cipher::Aes128(
                aes::Aes128::new_from_slice(key).map_err(|_| Error::WrongPassword)?,
            ),
            2 if key.len() == 24 => Cipher::Aes192(
                aes::Aes192::new_from_slice(key).map_err(|_| Error::WrongPassword)?,
            ),
            3 if key.len() == 32 => Cipher::Aes256(
                aes::Aes256::new_from_slice(key).map_err(|_| Error::WrongPassword)?,
            ),
            other => {
                return Err(Error::Damaged(format!(
                    "an AES strength of {other} is not one of 1, 2 or 3"
                )))
            }
        };

        Ok(Self {
            cipher,
            counter: 1,
            keystream: [0u8; 16],
            used: 16,
        })
    }

    fn apply(&mut self, mut bytes: &mut [u8]) {
        while !bytes.is_empty() {
            if self.used == 16 {
                let mut block = self.counter.to_le_bytes();
                let block_ref: &mut aes::Block = (&mut block).into();
                match &self.cipher {
                    Cipher::Aes128(cipher) => cipher.encrypt_block(block_ref),
                    Cipher::Aes192(cipher) => cipher.encrypt_block(block_ref),
                    Cipher::Aes256(cipher) => cipher.encrypt_block(block_ref),
                }
                self.keystream = block;
                self.counter += 1;
                self.used = 0;
            }

            let take = (16 - self.used).min(bytes.len());
            for (byte, key) in bytes[..take]
                .iter_mut()
                .zip(&self.keystream[self.used..self.used + take])
            {
                *byte ^= key;
            }

            bytes = &mut bytes[take..];
            self.used += take;
        }
    }
}

/// The shared AES-CTR ciphertext stream: the decryption and the HMAC run over each ciphertext
/// chunk once, and the final check drains any bytes the decompressor did not pull in.
struct AesStream {
    inner: codec::Reader,
    remaining: u64,
    mac: Option<Hmac<Sha1>>,
    ctr: Ctr,
}

impl AesStream {
    fn read_cipher(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        if self.remaining == 0 {
            return Ok(0);
        }

        let want = buf
            .len()
            .min(usize::try_from(self.remaining).unwrap_or(usize::MAX));
        let read = self.inner.read(&mut buf[..want])?;
        if read == 0 {
            return Ok(0);
        }

        if let Some(mac) = self.mac.as_mut() {
            mac.update(&buf[..read]);
        }
        self.ctr.apply(&mut buf[..read]);
        self.remaining -= read as u64;
        Ok(read)
    }
}

struct AesReader {
    stream: Arc<Mutex<AesStream>>,
}

impl Read for AesReader {
    fn read(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        let mut stream = self
            .stream
            .lock()
            .map_err(|_| io::Error::other("the AES stream lock was poisoned"))?;
        stream.read_cipher(buf)
    }
}

/// The handle that finishes one AES member's authentication after its stream has ended.
struct AesAuth {
    stream: Arc<Mutex<AesStream>>,
}

impl AesAuth {
    fn finish(&self, name: &str) -> Result<()> {
        let mut stream = self
            .stream
            .lock()
            .map_err(|_| Error::Other("the AES stream lock was poisoned".to_string()))?;
        let mut buffer = vec![0u8; BLOCK];

        while stream.remaining > 0 {
            let want = buffer
                .len()
                .min(usize::try_from(stream.remaining).unwrap_or(usize::MAX));
            let read = stream.inner.read(&mut buffer[..want])?;
            if read == 0 {
                return Err(Error::Damaged(format!(
                    "{name} is shorter than its index says"
                )));
            }
            if let Some(mac) = stream.mac.as_mut() {
                mac.update(&buffer[..read]);
            }
            stream.remaining -= read as u64;
        }

        let mac = stream
            .mac
            .take()
            .ok_or_else(|| Error::Other("the AES authentication code was checked twice".to_string()))?;
        let computed = mac.finalize().into_bytes();
        let mut stored = [0u8; AES_TAG];
        stream.inner.read_exact(&mut stored)?;

        if computed[..AES_TAG] != stored {
            return Err(Error::Damaged(format!(
                "{name} fails its authentication code"
            )));
        }

        Ok(())
    }
}

fn salt_length(strength: u8) -> Result<usize> {
    match strength {
        1 => Ok(8),
        2 => Ok(12),
        3 => Ok(16),
        other => Err(Error::Damaged(format!(
            "an AES strength of {other} is not one of 1, 2 or 3"
        ))),
    }
}

fn key_length(strength: u8) -> Result<usize> {
    match strength {
        1 => Ok(16),
        2 => Ok(24),
        3 => Ok(32),
        other => Err(Error::Damaged(format!(
            "an AES strength of {other} is not one of 1, 2 or 3"
        ))),
    }
}

/// The PBKDF2 result split the way WinZip uses it: the cipher key, the MAC key, and the two bytes
/// that stand in for a password check.
struct Keys {
    key: Zeroizing<Vec<u8>>,
    mac: Zeroizing<Vec<u8>>,
    verifier: [u8; 2],
}

fn derive(password: &str, salt: &[u8], strength: u8) -> Result<Keys> {
    let key_length = key_length(strength)?;
    let derived = Zeroizing::new(codec::crypt::aes_keys(
        password.as_bytes(),
        salt,
        AES_ROUNDS,
        strength,
    )?);

    if derived.len() < 2 * key_length + 2 {
        return Err(Error::Damaged(
            "the AES key schedule is the wrong length".to_string(),
        ));
    }

    Ok(Keys {
        key: Zeroizing::new(derived[..key_length].to_vec()),
        mac: Zeroizing::new(derived[key_length..2 * key_length].to_vec()),
        verifier: [derived[2 * key_length], derived[2 * key_length + 1]],
    })
}

/// The methods a ZIP written by this crate can hold: the set the window offers, which is also the
/// set this engine can compress.
const WRITABLE: [Method; 6] = [
    Method::Store,
    Method::Deflate,
    Method::Bzip2,
    Method::Lzma,
    Method::Xz,
    Method::Ppmd,
];

/// Starts a ZIP for writing.
pub fn create(path: &Path, options: CreateOptions) -> Result<Box<dyn ArchiveWriter>> {
    if options.encrypt_header {
        return Err(Error::Unsupported(
            "ZIP archives cannot encrypt their header".to_string(),
        ));
    }

    if !WRITABLE.contains(&options.method) {
        return Err(Error::Unsupported(format!(
            "writing ZIP members with {:?}",
            options.method
        )));
    }

    if options.encryption != Encryption::None && options.password.is_none() {
        return Err(Error::Other(
            "an encrypted archive needs a password".to_string(),
        ));
    }

    let file = FileOptions::new()
        .write(true)
        .create(true)
        .truncate(true)
        .open(path)?;

    let file = Arc::new(Mutex::new(file));

    Ok(Box::new(ZipWriter {
        file,
        fault: Fault::default(),
        options,
        written: Vec::new(),
        finished: false,
    }))
}

/// One member as the local header and the central directory will describe it.
struct Written {
    name: Vec<u8>,
    flags: u16,
    /// The real compression method; an AES member's records name 99 instead.
    method: u16,
    /// The AES strength, when the member is protected with AES.
    aes: Option<u8>,
    time: u16,
    date: u16,
    crc32: u32,
    compressed: u64,
    size: u64,
    offset: u64,
    external: u32,
}

struct ZipWriter {
    file: Arc<Mutex<File>>,
    fault: Fault,
    options: CreateOptions,
    written: Vec<Written>,
    finished: bool,
}

impl ArchiveWriter for ZipWriter {
    fn add_file(
        &mut self,
        name: &str,
        source: &mut dyn Read,
        size: u64,
        modified: Option<i64>,
    ) -> Result<()> {
        let name = clean_name(name)?;
        let (date, time) = unix_millis_to_dos(modified.unwrap_or_else(current_millis));

        self.write_member(&name, source, size, date, time, false)
    }

    fn add_directory(&mut self, name: &str) -> Result<()> {
        let mut name = clean_name(name)?;
        if !name.ends_with('/') {
            name.push('/');
        }

        let (date, time) = unix_millis_to_dos(current_millis());
        let mut empty = io::empty();

        self.write_member(&name, &mut empty, 0, date, time, true)
    }

    fn finish(mut self: Box<Self>) -> Result<()> {
        if self.finished {
            return Ok(());
        }

        let count = self.written.len() as u64;
        let directory_offset = self.position()?;

        for record in std::mem::take(&mut self.written) {
            let header = central_header(&record);
            self.write_all(&header)?;
        }

        let directory_size = self.position()? - directory_offset;
        self.write_all(&end_records(count, directory_offset, directory_size))?;

        self.flush()?;
        self.finished = true;
        self.fault.take()
    }
}

impl ZipWriter {
    fn write_member(
        &mut self,
        name: &str,
        source: &mut dyn Read,
        declared: u64,
        date: u16,
        time: u16,
        directory: bool,
    ) -> Result<()> {
        // A directory is a stored, empty member; the codec and the protection apply to files only.
        let encryption = if directory {
            Encryption::None
        } else {
            self.options.encryption
        };

        let strength = match encryption {
            Encryption::Aes128 => Some(1),
            Encryption::Aes192 => Some(2),
            Encryption::Aes256 => Some(3),
            _ => None,
        };

        // An empty member is stored: a codec would otherwise wrap nothing in a frame, and some
        // readers (7-Zip among them) refuse a member whose stream does not decode to the declared
        // zero bytes. Peeking one byte is enough to know whether the source is really empty.
        let mut peeked = None;
        if !directory && declared == 0 {
            let mut first = [0u8; 1];
            if source.read(&mut first)? == 1 {
                peeked = Some(first[0]);
            }
        }

        let effective = if directory || (declared == 0 && peeked.is_none()) {
            Method::Store
        } else {
            self.options.method
        };

        let method = method_id(effective)
            .ok_or_else(|| Error::Unsupported(format!("writing ZIP members with {effective:?}")))?;

        let mut flags = FLAG_UTF8;
        // LZMA in ZIP is flagged when the stream carries its end marker, which this crate's
        // encoder always writes.
        if effective == Method::Lzma {
            flags |= FLAG_LZMA_END;
        }
        if encryption != Encryption::None {
            flags |= FLAG_ENCRYPTED;
        }
        // The ZipCrypto header carries a check byte taken from the CRC, and the CRC is only known
        // once the member has been read, so those members go out with a data descriptor.
        if encryption == Encryption::ZipCrypto {
            flags |= FLAG_DESCRIPTOR;
        }

        // Zip64 has to be decided before the header is written; a percent of slack covers a method
        // that cannot compress, which is the only way the stored size can outgrow the declared one.
        let zip64 = declared.saturating_add(declared / 100 + 4096) >= MAX32;

        let offset = self.position()?;
        let external = if directory {
            (0o040755 << 16) | 0x10
        } else {
            (0o100644 << 16) | 0x20
        };

        let mut record = Written {
            name: name.as_bytes().to_vec(),
            flags,
            method,
            aes: strength,
            time,
            date,
            crc32: 0,
            compressed: 0,
            size: 0,
            offset,
            external,
        };

        let header = local_header(&record, zip64);
        self.write_all(&header)?;

        let data_offset = self.position()?;

        // The protection header sits between the local header and the compressed bytes, inside the
        // member's compressed size.
        let mut keys = None;
        let mut mac = None;
        let mut ctr = None;

        match encryption {
            Encryption::None => {}

            Encryption::ZipCrypto => {
                let password = self.password()?;
                let mut crypto = codec::crypt::ZipCrypto::new(password.as_bytes());

                let mut header = [0u8; 12];
                random_bytes(&mut header[..11]);
                header[11] = (time >> 8) as u8;

                let mut sealed = [0u8; 12];
                for (index, byte) in header.iter().enumerate() {
                    sealed[index] = crypto.encrypt(*byte);
                }

                self.write_all(&sealed)?;
                keys = Some(crypto);
            }

            Encryption::Aes128 | Encryption::Aes192 | Encryption::Aes256 => {
                let strength = strength.expect("an AES strength");
                let password = self.password()?;

                let salt_length = salt_length(strength)?;
                let mut salt = vec![0u8; salt_length];
                random_bytes(&mut salt);

                let derived = derive(password, &salt, strength)?;

                let mut header = Vec::with_capacity(salt_length + 2);
                header.extend_from_slice(&salt);
                header.extend_from_slice(&derived.verifier);
                self.write_all(&header)?;

                ctr = Some(Ctr::new(strength, &derived.key)?);
                mac = Some(
                    Hmac::<Sha1>::new_from_slice(&derived.mac)
                        .map_err(|_| Error::Other("the HMAC key was refused".to_string()))?,
                );
            }
        }

        // The codec writes into the protection layer, so what is compressed is exactly the member's
        // plaintext and what is sealed is exactly the compressed bytes.
        let sink: codec::Writer = Box::new(Sink {
            file: Arc::clone(&self.file),
            fault: self.fault.clone(),
            buffer: Vec::with_capacity(BLOCK),
        });

        let mut target: codec::Writer = match (keys, ctr, mac) {
            (None, None, None) => sink,
            (Some(keys), _, _) => Box::new(ZipCryptoWriter {
                inner: sink,
                keys,
                buffer: Vec::with_capacity(BLOCK),
            }),
            (None, Some(ctr), Some(mac)) => Box::new(AesWriter {
                inner: sink,
                ctr,
                mac: Some(mac),
                buffer: Vec::with_capacity(BLOCK),
                fault: self.fault.clone(),
            }),
            _ => unreachable!("a CTR without its MAC cannot happen"),
        };

        // LZMA's own header is part of the member and sits inside the protection, so it is written
        // before the stream is wrapped.
        if effective == Method::Lzma {
            let mut header = Vec::with_capacity(9);
            header.extend_from_slice(&9u16.to_le_bytes());
            header.extend_from_slice(&5u16.to_le_bytes());
            header.extend_from_slice(&codec::lzma::properties(self.options.level));
            target.write_all(&header)?;
        }

        let mut encoder = codec::encoder(effective, self.options.level, target)?;

        let mut reader: Box<dyn Read + '_> = match peeked {
            Some(byte) => Box::new(io::Cursor::new(vec![byte]).chain(source)),
            None => Box::new(source),
        };

        let mut hasher = crc32fast::Hasher::new();
        let mut buffer = vec![0u8; BLOCK];
        let mut size = 0u64;

        loop {
            let read = reader.read(&mut buffer)?;
            if read == 0 {
                break;
            }
            hasher.update(&buffer[..read]);
            encoder.write_all(&buffer[..read])?;
            size += read as u64;
        }

        // Dropping finishes the codec, the protection layer and the buffered sink, in that order.
        drop(encoder);
        self.fault.take()?;

        let crc32 = hasher.finalize();
        let compressed = self.position()? - data_offset;

        if compressed >= MAX32 && !zip64 {
            return Err(Error::Other(format!(
                "{name} compressed to {compressed} bytes, which needs the Zip64 layout"
            )));
        }

        // AE-2 does not use the CRC, so its bytes are left at zero.
        record.crc32 = if record.aes.is_some() { 0 } else { crc32 };
        record.size = size;
        record.compressed = compressed;

        if flags & FLAG_DESCRIPTOR != 0 {
            self.write_descriptor(&record, zip64)?;
        } else {
            // The sizes and the CRC were unknown when the header went out; the file can seek, so
            // they are simply written again in the same place.
            self.patch_local_header(&record, zip64, header.len())?;
        }

        self.written.push(record);
        Ok(())
    }

    fn password(&self) -> Result<&str> {
        self.options.password.as_deref().ok_or_else(|| {
            Error::Other("an encrypted archive needs a password".to_string())
        })
    }

    fn write_descriptor(&mut self, record: &Written, zip64: bool) -> Result<()> {
        let mut descriptor = Vec::with_capacity(24);
        descriptor.extend_from_slice(&DESCRIPTOR.to_le_bytes());
        descriptor.extend_from_slice(&record.crc32.to_le_bytes());

        if zip64 {
            descriptor.extend_from_slice(&record.compressed.to_le_bytes());
            descriptor.extend_from_slice(&record.size.to_le_bytes());
        } else {
            descriptor.extend_from_slice(&saturate32(record.compressed).to_le_bytes());
            descriptor.extend_from_slice(&saturate32(record.size).to_le_bytes());
        }

        self.write_all(&descriptor)
    }

    fn patch_local_header(&mut self, record: &Written, zip64: bool, length: usize) -> Result<()> {
        let header = local_header(record, zip64);
        debug_assert_eq!(header.len(), length);

        let end = self.position()?;
        let mut file = self.lock()?;
        file.seek(SeekFrom::Start(record.offset))?;
        file.write_all(&header)?;
        file.seek(SeekFrom::Start(end))?;

        Ok(())
    }

    fn lock(&self) -> Result<MutexGuard<'_, File>> {
        self.file
            .lock()
            .map_err(|_| Error::Io(io::Error::other("the archive file lock was poisoned")))
    }

    fn position(&self) -> Result<u64> {
        Ok(self.lock()?.stream_position()?)
    }

    fn write_all(&self, bytes: &[u8]) -> Result<()> {
        Ok(self.lock()?.write_all(bytes)?)
    }

    fn flush(&self) -> Result<()> {
        Ok(self.lock()?.flush()?)
    }
}

/// The Zip64 end record and its locator when the archive needs them, then the end of central
/// directory record itself. `directory_offset` and `directory_size` are where the directory starts in
/// the file and how long it is.
fn end_records(count: u64, directory_offset: u64, directory_size: u64) -> Vec<u8> {
    let zip64 = count > u64::from(MAX16 as u16)
        || directory_offset >= MAX32
        || directory_size >= MAX32;

    let mut end = Vec::with_capacity(if zip64 { 98 } else { 22 });

    if zip64 {
        // The Zip64 record names where it sits through the locator that follows it.
        end.extend_from_slice(&ZIP64_END.to_le_bytes());
        end.extend_from_slice(&44u64.to_le_bytes());
        end.extend_from_slice(&(30u16 | (3 << 8)).to_le_bytes());
        end.extend_from_slice(&45u16.to_le_bytes());
        end.extend_from_slice(&0u32.to_le_bytes());
        end.extend_from_slice(&0u32.to_le_bytes());
        end.extend_from_slice(&count.to_le_bytes());
        end.extend_from_slice(&count.to_le_bytes());
        end.extend_from_slice(&directory_size.to_le_bytes());
        end.extend_from_slice(&directory_offset.to_le_bytes());

        end.extend_from_slice(&ZIP64_LOCATOR.to_le_bytes());
        end.extend_from_slice(&0u32.to_le_bytes());
        end.extend_from_slice(&(directory_offset + directory_size).to_le_bytes());
        end.extend_from_slice(&1u32.to_le_bytes());
    }

    end.extend_from_slice(&END.to_le_bytes());
    end.extend_from_slice(&0u16.to_le_bytes());
    end.extend_from_slice(&0u16.to_le_bytes());
    end.extend_from_slice(&saturate16(count).to_le_bytes());
    end.extend_from_slice(&saturate16(count).to_le_bytes());
    end.extend_from_slice(&saturate32(directory_size).to_le_bytes());
    end.extend_from_slice(&saturate32(directory_offset).to_le_bytes());
    end.extend_from_slice(&0u16.to_le_bytes());

    end
}

/// One member's central directory record, rebuilt from the index of an archive being emptied in
/// place instead of from the writer that put it there.
///
/// The name goes out as UTF-8 with the flag that says so, because the index holds decoded text and
/// the bytes the local header carries may be in the code page the archive was read with.
fn rebuilt_central(entry: &Entry, record: &Record) -> Vec<u8> {
    let mut fields = Vec::new();
    let mut size = record.size;
    let mut compressed = record.compressed;
    let mut offset = record.local_offset;

    let mut lifted = Vec::new();
    if size >= MAX32 {
        lifted.extend_from_slice(&size.to_le_bytes());
        size = MAX32;
    }
    if compressed >= MAX32 {
        lifted.extend_from_slice(&compressed.to_le_bytes());
        compressed = MAX32;
    }
    if offset >= MAX32 {
        lifted.extend_from_slice(&offset.to_le_bytes());
        offset = MAX32;
    }

    if !lifted.is_empty() {
        fields.extend_from_slice(&EXTRA_ZIP64.to_le_bytes());
        fields.extend_from_slice(&(lifted.len() as u16).to_le_bytes());
        fields.extend_from_slice(&lifted);
    }

    if let Some(strength) = record.aes {
        fields.extend_from_slice(&aes_extra(strength, record.method));
    }

    let zip64 = !lifted.is_empty();
    let name = entry.name.as_bytes();

    let mut header = Vec::with_capacity(46 + name.len() + fields.len());
    header.extend_from_slice(&CENTRAL.to_le_bytes());
    header.extend_from_slice(&record.made_by.to_le_bytes());
    header.extend_from_slice(&version_for(record.method, record.aes.is_some(), zip64).to_le_bytes());
    header.extend_from_slice(&(record.flags | FLAG_UTF8).to_le_bytes());
    header.extend_from_slice(&record_method_id(record).to_le_bytes());
    header.extend_from_slice(&record.dos_time.to_le_bytes());
    header.extend_from_slice(&record.dos_date.to_le_bytes());
    header.extend_from_slice(&record.crc32.to_le_bytes());
    header.extend_from_slice(&(compressed as u32).to_le_bytes());
    header.extend_from_slice(&(size as u32).to_le_bytes());
    header.extend_from_slice(&(name.len() as u16).to_le_bytes());
    header.extend_from_slice(&(fields.len() as u16).to_le_bytes());
    header.extend_from_slice(&0u16.to_le_bytes());
    header.extend_from_slice(&0u16.to_le_bytes());
    header.extend_from_slice(&0u16.to_le_bytes());
    header.extend_from_slice(&record.external.to_le_bytes());
    header.extend_from_slice(&(offset as u32).to_le_bytes());
    header.extend_from_slice(name);
    header.extend_from_slice(&fields);

    header
}

/// The method a record's headers name: AES members say 99 and keep the real method in the extra.
fn record_method_id(record: &Record) -> u16 {
    if record.aes.is_some() {
        AES_METHOD
    } else {
        record.method
    }
}

fn local_header(record: &Written, zip64: bool) -> Vec<u8> {
    let mut extra = Vec::new();

    if zip64 {
        extra.extend_from_slice(&EXTRA_ZIP64.to_le_bytes());
        extra.extend_from_slice(&16u16.to_le_bytes());
        extra.extend_from_slice(&record.size.to_le_bytes());
        extra.extend_from_slice(&record.compressed.to_le_bytes());
    }

    if let Some(strength) = record.aes {
        extra.extend_from_slice(&aes_extra(strength, record.method));
    }

    let (compressed, size) = if zip64 {
        (MAX32 as u32, MAX32 as u32)
    } else {
        (saturate32(record.compressed), saturate32(record.size))
    };

    let mut header = Vec::with_capacity(30 + record.name.len() + extra.len());
    header.extend_from_slice(&LOCAL.to_le_bytes());
    header.extend_from_slice(&version_needed(record, zip64).to_le_bytes());
    header.extend_from_slice(&record.flags.to_le_bytes());
    header.extend_from_slice(&record_method(record).to_le_bytes());
    header.extend_from_slice(&record.time.to_le_bytes());
    header.extend_from_slice(&record.date.to_le_bytes());
    header.extend_from_slice(&record.crc32.to_le_bytes());
    header.extend_from_slice(&compressed.to_le_bytes());
    header.extend_from_slice(&size.to_le_bytes());
    header.extend_from_slice(&(record.name.len() as u16).to_le_bytes());
    header.extend_from_slice(&(extra.len() as u16).to_le_bytes());
    header.extend_from_slice(&record.name);
    header.extend_from_slice(&extra);

    header
}

fn central_header(record: &Written) -> Vec<u8> {
    let mut fields = Vec::new();
    let mut size = record.size;
    let mut compressed = record.compressed;
    let mut offset = record.offset;

    let mut lifted = Vec::new();
    if size >= MAX32 {
        lifted.extend_from_slice(&size.to_le_bytes());
        size = MAX32;
    }
    if compressed >= MAX32 {
        lifted.extend_from_slice(&compressed.to_le_bytes());
        compressed = MAX32;
    }
    if offset >= MAX32 {
        lifted.extend_from_slice(&offset.to_le_bytes());
        offset = MAX32;
    }

    if !lifted.is_empty() {
        fields.extend_from_slice(&EXTRA_ZIP64.to_le_bytes());
        fields.extend_from_slice(&(lifted.len() as u16).to_le_bytes());
        fields.extend_from_slice(&lifted);
    }

    if let Some(strength) = record.aes {
        fields.extend_from_slice(&aes_extra(strength, record.method));
    }

    let zip64 = !lifted.is_empty();

    let mut header = Vec::with_capacity(46 + record.name.len() + fields.len());
    header.extend_from_slice(&CENTRAL.to_le_bytes());
    header.extend_from_slice(&(30u16 | (3 << 8)).to_le_bytes());
    header.extend_from_slice(&version_needed(record, zip64).to_le_bytes());
    header.extend_from_slice(&record.flags.to_le_bytes());
    header.extend_from_slice(&record_method(record).to_le_bytes());
    header.extend_from_slice(&record.time.to_le_bytes());
    header.extend_from_slice(&record.date.to_le_bytes());
    header.extend_from_slice(&record.crc32.to_le_bytes());
    header.extend_from_slice(&(compressed as u32).to_le_bytes());
    header.extend_from_slice(&(size as u32).to_le_bytes());
    header.extend_from_slice(&(record.name.len() as u16).to_le_bytes());
    header.extend_from_slice(&(fields.len() as u16).to_le_bytes());
    header.extend_from_slice(&0u16.to_le_bytes());
    header.extend_from_slice(&0u16.to_le_bytes());
    header.extend_from_slice(&0u16.to_le_bytes());
    header.extend_from_slice(&record.external.to_le_bytes());
    header.extend_from_slice(&(offset as u32).to_le_bytes());
    header.extend_from_slice(&record.name);
    header.extend_from_slice(&fields);

    header
}

/// The method a record's headers name: AES members say 99 and keep the real method in the extra.
fn record_method(record: &Written) -> u16 {
    if record.aes.is_some() {
        AES_METHOD
    } else {
        record.method
    }
}

fn aes_extra(strength: u8, method: u16) -> Vec<u8> {
    let mut extra = Vec::with_capacity(11);
    extra.extend_from_slice(&EXTRA_AES.to_le_bytes());
    extra.extend_from_slice(&7u16.to_le_bytes());
    // AE-2: the CRC is not used, and zero is what its writers put in the field.
    extra.extend_from_slice(&2u16.to_le_bytes());
    extra.extend_from_slice(b"AE");
    extra.push(strength);
    extra.extend_from_slice(&method.to_le_bytes());

    extra
}

fn version_needed(record: &Written, zip64: bool) -> u16 {
    version_for(record.method, record.aes.is_some(), zip64)
}

/// The version a reader needs to hold a member with this method and protection.
fn version_for(method: u16, aes: bool, zip64: bool) -> u16 {
    let mut version = match method {
        9 => 21,
        12 => 46,
        14 | 33 | 93 | 95 | 98 => 63,
        _ => 20,
    };

    if aes {
        version = version.max(51);
    }

    if zip64 {
        version = version.max(45);
    }

    version
}

fn saturate32(value: u64) -> u32 {
    if value >= MAX32 {
        MAX32 as u32
    } else {
        value as u32
    }
}

fn saturate16(value: u64) -> u16 {
    if value >= MAX16 {
        MAX16 as u16
    } else {
        value as u16
    }
}

fn clean_name(name: &str) -> Result<String> {
    let name = name.replace('\\', "/");
    let name = name.trim_start_matches('/');

    if name.is_empty() {
        return Err(Error::InvalidName(
            "a member needs a name that is not empty".to_string(),
        ));
    }

    Ok(name.to_string())
}

fn current_millis() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|elapsed| elapsed.as_millis() as i64)
        .unwrap_or(0)
}

/// A few unpredictable bytes for a salt or a ZipCrypto header, from the clock and a counter: this is
/// not a key, and a container without a random source still writes a different header every time.
fn random_bytes(out: &mut [u8]) {
    static COUNTER: AtomicU64 = AtomicU64::new(0);

    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|elapsed| elapsed.as_nanos() as u64)
        .unwrap_or(0);
    let mut state = (nanos ^ COUNTER.fetch_add(0x9E37_79B9_7F4A_7C15, Ordering::Relaxed)) | 1;

    for byte in out {
        state ^= state << 13;
        state ^= state >> 7;
        state ^= state << 17;
        *byte = (state >> 32) as u8;
    }
}

/// A failure inside a writer that the encoder owns: the encoder is gone by the time the member is
/// finished, so somebody has to keep the error for the container to report.
#[derive(Clone, Default)]
struct Fault(Arc<Mutex<Option<String>>>);

impl Fault {
    fn raise(&self, error: &io::Error) {
        let mut slot = self
            .0
            .lock()
            .unwrap_or_else(|poisoned| poisoned.into_inner());

        if slot.is_none() {
            *slot = Some(error.to_string());
        }
    }

    fn take(&self) -> Result<()> {
        let mut slot = self
            .0
            .lock()
            .unwrap_or_else(|poisoned| poisoned.into_inner());

        match slot.take() {
            Some(message) => Err(Error::Io(io::Error::other(message))),
            None => Ok(()),
        }
    }
}

/// The file, buffered, with every write going through one lock so the encoders that own it stay
/// `Send`. The flush on drop is what makes the member's compressed size readable afterwards.
struct Sink {
    file: Arc<Mutex<File>>,
    fault: Fault,
    buffer: Vec<u8>,
}

impl Sink {
    fn drain(&mut self) -> io::Result<()> {
        if self.buffer.is_empty() {
            return Ok(());
        }

        let mut file = self
            .file
            .lock()
            .map_err(|_| io::Error::other("the archive file lock was poisoned"))?;
        file.write_all(&self.buffer)?;
        self.buffer.clear();

        Ok(())
    }
}

impl Write for Sink {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        if buf.len() >= BLOCK {
            self.drain()?;
            let mut file = self
                .file
                .lock()
                .map_err(|_| io::Error::other("the archive file lock was poisoned"))?;
            file.write_all(buf)?;
        } else {
            self.buffer.extend_from_slice(buf);
            if self.buffer.len() >= BLOCK {
                self.drain()?;
            }
        }

        Ok(buf.len())
    }

    fn flush(&mut self) -> io::Result<()> {
        self.drain()?;
        let mut file = self
            .file
            .lock()
            .map_err(|_| io::Error::other("the archive file lock was poisoned"))?;
        file.flush()
    }
}

impl Drop for Sink {
    fn drop(&mut self) {
        let result = self.drain();
        if let Err(error) = result {
            self.fault.raise(&error);
        }
    }
}

struct ZipCryptoWriter {
    inner: codec::Writer,
    keys: codec::crypt::ZipCrypto,
    buffer: Vec<u8>,
}

impl Write for ZipCryptoWriter {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.buffer.clear();

        for byte in buf {
            let sealed = self.keys.encrypt(*byte);
            self.buffer.push(sealed);
        }

        self.inner.write_all(&self.buffer)?;
        Ok(buf.len())
    }

    fn flush(&mut self) -> io::Result<()> {
        self.inner.flush()
    }
}

struct AesWriter {
    inner: codec::Writer,
    ctr: Ctr,
    mac: Option<Hmac<Sha1>>,
    buffer: Vec<u8>,
    fault: Fault,
}

impl Write for AesWriter {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.buffer.clear();
        self.buffer.extend_from_slice(buf);
        self.ctr.apply(&mut self.buffer);

        if let Some(mac) = self.mac.as_mut() {
            mac.update(&self.buffer);
        }

        self.inner.write_all(&self.buffer)?;
        Ok(buf.len())
    }

    fn flush(&mut self) -> io::Result<()> {
        self.inner.flush()
    }
}

impl Drop for AesWriter {
    fn drop(&mut self) {
        // The authentication code trails the ciphertext, so it can only be written once the last
        // byte has gone through.
        let Some(mac) = self.mac.take() else {
            return;
        };

        let computed = mac.finalize().into_bytes();
        if let Err(error) = self.inner.write_all(&computed[..AES_TAG]) {
            self.fault.raise(&error);
        }
    }
}
