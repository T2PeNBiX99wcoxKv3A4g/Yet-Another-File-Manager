//! Godot Engine PCK packages.
//!
//! A PCK stores a directory of paths, offsets, sizes, MD5 digests and flags followed by the member
//! bytes. Two directory layouts are supported, read-only:
//!
//! * Format version 1 (Godot 3): a `GDPC` header with the engine version, 64 reserved bytes and a
//!   file count, then entries of path, 64-bit offset, 64-bit size and MD5. Godot 3 PCK version 1
//!   has no encryption flags.
//! * Format version 2 (Godot 4): the same header adds pack flags (encrypted directory, relative
//!   file base), a 64-bit file base offset, and each entry adds a 32-bit flags word.
//!
//! A standalone PCK begins with `GDPC`. A PCK embedded at the end of an executable or another
//! container is found through the trailing 12-byte trailer (`u64` pack size followed by `GDPC`).
//! Members are stored uncompressed ([`Method::Store`]).
//!
//! ## Godot 4 encryption
//!
//! Godot 4 (PCK version 2) encrypts the directory and/or individual members with AES-256 in CFB128
//! mode (`FileAccessEncrypted`, `use_magic = false`). The key is always 32 bytes; Godot's packer
//! takes it as 64 hexadecimal characters. A key is supplied through [`OpenOptions::password`] as
//! either 64 hex characters (case-insensitive) or exactly 32 raw bytes (as UTF-8 string bytes).
//! Any other length or malformed hex is refused with [`Error::WrongPassword`].
//!
//! Each encrypted region is stored as:
//!
//! * 16-byte MD5 of the plaintext,
//! * little-endian `u64` plaintext length,
//! * 16-byte IV,
//! * ciphertext padded with zero bytes to a 16-byte boundary, AES-256-CFB128 (full-block CFB).
//!
//! An encrypted directory starts immediately after the file count and replaces the rest of the
//! directory; entries inside it are otherwise identical to plain version 2 entries. An encrypted
//! member's directory size is the plaintext size, while the stored blob starts with the header
//! above. A wrong key (or tampered ciphertext) is reported as [`Error::WrongPassword`] because the
//! MD5 check cannot distinguish the two; truncated structures report [`Error::Damaged`]. A missing
//! key on an encrypted directory or encrypted member extraction/range reports
//! [`Error::PasswordRequired`]. Member ranges are decrypted block-wise using the preceding
//! ciphertext block as the CFB IV; the MD5 is verified once per member (decrypting the whole member
//! on first use) so wrong keys are rejected before returning bytes.
//!
//! Unknown pack or member flags are refused rather than guessed at. Unencrypted MD5 digests are
//! recorded by the format but are not verified.

use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use aes::cipher::{BlockCipherEncrypt, KeyInit};

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// `GDPC` little-endian bytes as they appear on disk.
const MAGIC: [u8; 4] = *b"GDPC";
/// Version 1 header: magic, format, engine version (3 words), 16 reserved words, file count.
const V1_HEADER: u64 = 4 + 4 + 12 + 64 + 4;
/// Version 2 header: version 1's magic/version/engine words plus flags, file base, reserved, count.
const V2_HEADER: u64 = 4 + 4 + 12 + 4 + 8 + 64 + 4;
/// The trailing 12 bytes of a self-contained executable: pack size and a final `GDPC` marker.
const TRAILER: u64 = 12;

const PACK_DIR_ENCRYPTED: u32 = 1 << 0;
const PACK_REL_FILEBASE: u32 = 1 << 1;
const PACK_FLAGS_KNOWN: u32 = PACK_DIR_ENCRYPTED | PACK_REL_FILEBASE;
const FILE_ENCRYPTED: u32 = 1 << 0;

/// Encrypted blob header: MD5 (16), plaintext length (8) and IV (16).
const BLOB_HEADER: u64 = 16 + 8 + 16;
const AES_BLOCK: usize = 16;

/// Limits that keep a damaged header or directory from asking for unbounded memory.
const MAX_FILE_COUNT: u32 = 4_000_000;
const MAX_PATH_LEN: u32 = 1 << 20;
const CHUNK: usize = 64 * 1024;

/// The format this path and head name, if any.
///
/// Detection is deliberately strict: the file must start with `GDPC`, carry format version 1 or 2,
/// and the head must already contain the whole fixed header. Embedded packs are not named here
/// because their header is not at the start of the file; `.pck` still reaches [`open`] through the
/// extension fallback.
pub fn signature(_path: &Path, head: &[u8]) -> Option<Format> {
    if head.get(..4)? != MAGIC {
        return None;
    }
    let version = u32::from_le_bytes(head.get(4..8)?.try_into().ok()?);
    let header_len = match version {
        1 => V1_HEADER,
        2 => V2_HEADER,
        _ => return None,
    };
    (head.len() as u64 >= header_len).then_some(Format::GodotPck)
}

/// Whether the pack header flags the encrypted directory, or a member flag marks encryption.
/// The directory-encryption bit needs only the fixed header; member-only encryption falls back to
/// the normal open because its directory must be read to see the member flags.
pub fn probe_encryption(path: &Path, options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    let (pck_start, pck_end) = locate_pack(&mut file, file_len)?;
    if pck_start
        .checked_add(V2_HEADER)
        .is_none_or(|end| end > pck_end)
    {
        return Err(Error::Damaged(
            "the Godot PCK header is truncated".to_string(),
        ));
    }
    file.seek(SeekFrom::Start(pck_start))?;
    let mut magic = [0u8; 4];
    read_exact_damaged(&mut file, &mut magic, "the Godot PCK header is truncated")?;
    if magic != MAGIC {
        return Err(Error::Damaged(
            "the file does not start with a Godot PCK signature".to_string(),
        ));
    }
    let version = read_u32(&mut file, "the Godot PCK header is truncated")?;
    if version == 1 {
        return Ok(false);
    }
    if version != 2 {
        return Err(Error::Unsupported(format!(
            "Godot PCK format version {version}"
        )));
    }
    let _major = read_u32(&mut file, "the Godot PCK header is truncated")?;
    let _minor = read_u32(&mut file, "the Godot PCK header is truncated")?;
    let _patch = read_u32(&mut file, "the Godot PCK header is truncated")?;
    let pack_flags = read_u32(&mut file, "the Godot PCK header is truncated")?;
    if pack_flags & PACK_DIR_ENCRYPTED != 0 {
        return Ok(true);
    }

    let archive = open(path, options)?;
    Ok(archive.entries().iter().any(|entry| entry.encrypted))
}

pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let file_len = file.metadata()?.len();
    let (pck_start, pck_end) = locate_pack(&mut file, file_len)?;

    if pck_end.checked_sub(pck_start).unwrap_or(0) < 8 {
        return Err(Error::Damaged(
            "the Godot PCK header is truncated".to_string(),
        ));
    }
    file.seek(SeekFrom::Start(pck_start))?;
    let mut magic = [0u8; 4];
    read_exact_damaged(&mut file, &mut magic, "the Godot PCK header is truncated")?;
    if magic != MAGIC {
        return Err(Error::Damaged(
            "the file does not start with a Godot PCK signature".to_string(),
        ));
    }

    let version = read_u32(&mut file, "the Godot PCK header is truncated")?;
    let (_major, _minor, _patch) = match version {
        1 | 2 => (
            read_u32(&mut file, "the Godot PCK header is truncated")?,
            read_u32(&mut file, "the Godot PCK header is truncated")?,
            read_u32(&mut file, "the Godot PCK header is truncated")?,
        ),
        other => {
            return Err(Error::Unsupported(format!(
                "Godot PCK format version {other}"
            )));
        }
    };

    let expected_header = if version == 1 { V1_HEADER } else { V2_HEADER };
    if pck_start
        .checked_add(expected_header)
        .map_or(true, |end| end > pck_end)
    {
        return Err(Error::Damaged(
            "the Godot PCK header is truncated".to_string(),
        ));
    }

    let (file_base, file_count, dir_encrypted) = if version == 1 {
        skip_exact(&mut file, 64, "the Godot PCK header is truncated")?;
        (
            0u64,
            read_u32(&mut file, "the Godot PCK header is truncated")?,
            false,
        )
    } else {
        let pack_flags = read_u32(&mut file, "the Godot PCK header is truncated")?;
        let stored_base = read_u64(&mut file, "the Godot PCK header is truncated")?;
        if pack_flags & !PACK_FLAGS_KNOWN != 0 {
            return Err(Error::Unsupported(format!(
                "Godot PCK pack flags 0x{pack_flags:08x}"
            )));
        }
        skip_exact(&mut file, 64, "the Godot PCK header is truncated")?;
        let count = read_u32(&mut file, "the Godot PCK header is truncated")?;
        let base = if pack_flags & PACK_REL_FILEBASE != 0 {
            pck_start.checked_add(stored_base).ok_or_else(|| {
                Error::Damaged("the Godot PCK file base offset overflows".to_string())
            })?
        } else {
            stored_base
        };
        (base, count, pack_flags & PACK_DIR_ENCRYPTED != 0)
    };

    if file_count > MAX_FILE_COUNT {
        return Err(Error::Damaged(format!(
            "the Godot PCK claims {file_count} files, which is too many"
        )));
    }

    let mut key = None;
    let decrypted_directory = if dir_encrypted {
        let Some(password) = options.password.as_deref() else {
            return Err(Error::PasswordRequired);
        };
        let parsed = parse_key(password)?;
        key = Some(parsed);
        Some(read_encrypted_directory(&mut file, pck_end, &parsed)?)
    } else {
        None
    };

    let (entries, members) = if let Some(directory) = decrypted_directory.as_deref() {
        let mut source = SliceCursor {
            bytes: directory,
            pos: 0,
        };
        parse_directory(&mut source, version, file_base, file_count, pck_end)?
    } else {
        let mut source = BoundedFile {
            file: &mut file,
            limit: pck_end,
        };
        parse_directory(&mut source, version, file_base, file_count, pck_end)?
    };

    let any_encrypted = members.iter().any(|member| member.encrypted);
    if any_encrypted && !dir_encrypted {
        if let Some(password) = options.password.as_deref() {
            key = Some(parse_key(password)?);
        }
    }

    let verified = vec![false; members.len()];
    Ok(Box::new(GodotArchive {
        file,
        entries,
        members,
        pack_end: pck_end,
        key,
        verified,
    }))
}

/// Decodes a Godot 4 encryption key: 64 hex characters or exactly 32 raw bytes.
fn parse_key(password: &str) -> Result<[u8; 32]> {
    let bytes = password.as_bytes();
    if bytes.len() == 64 {
        let mut key = [0u8; 32];
        for (index, slot) in key.iter_mut().enumerate() {
            let high = hex_digit(bytes[index * 2])?;
            let low = hex_digit(bytes[index * 2 + 1])?;
            *slot = (high << 4) | low;
        }
        return Ok(key);
    }
    if bytes.len() == 32 {
        let mut key = [0u8; 32];
        key.copy_from_slice(bytes);
        return Ok(key);
    }
    Err(Error::WrongPassword)
}

fn hex_digit(byte: u8) -> Result<u8> {
    match byte {
        b'0'..=b'9' => Ok(byte - b'0'),
        b'a'..=b'f' => Ok(byte - b'a' + 10),
        b'A'..=b'F' => Ok(byte - b'A' + 10),
        _ => Err(Error::WrongPassword),
    }
}

/// Reads and decrypts the directory blob that follows the file count.
fn read_encrypted_directory(file: &mut File, pck_end: u64, key: &[u8; 32]) -> Result<Vec<u8>> {
    let what = "the encrypted Godot PCK directory is truncated";
    ensure_within(file, BLOB_HEADER, pck_end, what)?;
    let mut expected_md5 = [0u8; 16];
    read_exact_damaged(file, &mut expected_md5, what)?;
    let length = read_u64(file, what)?;
    let mut iv = [0u8; 16];
    read_exact_damaged(file, &mut iv, what)?;

    let padded = padded_length(length)
        .ok_or_else(|| Error::Damaged("the encrypted Godot PCK directory length overflows".to_string()))?;
    ensure_within(file, padded, pck_end, what)?;
    let size = usize::try_from(padded)
        .map_err(|_| Error::Damaged("the encrypted Godot PCK directory is too large".to_string()))?;
    let mut data = Vec::new();
    data.try_reserve_exact(size)
        .map_err(|_| Error::Damaged("the encrypted Godot PCK directory is too large".to_string()))?;
    data.resize(size, 0);
    read_exact_damaged(file, &mut data, what)?;

    let cipher = aes::Aes256::new_from_slice(key).map_err(|_| Error::WrongPassword)?;
    cfb_decrypt_in_place(&cipher, &iv, &mut data);
    let plain_len = usize::try_from(length)
        .map_err(|_| Error::Damaged("the encrypted Godot PCK directory is too large".to_string()))?;
    data.truncate(plain_len);

    let mut md5 = Md5::new();
    md5.update(&data);
    if md5.finish() != expected_md5 {
        return Err(Error::WrongPassword);
    }
    Ok(data)
}

fn padded_length(length: u64) -> Option<u64> {
    let rest = length % AES_BLOCK as u64;
    if rest == 0 {
        Some(length)
    } else {
        length.checked_add(AES_BLOCK as u64 - rest)
    }
}

/// Reads entries from either the file stream or a decrypted directory buffer.
trait DirSource {
    fn ensure(&mut self, len: u64, what: &str) -> Result<()>;
    fn read_bytes(&mut self, buf: &mut [u8], what: &str) -> Result<()>;
}

impl DirSource for BoundedFile<'_> {
    fn ensure(&mut self, len: u64, what: &str) -> Result<()> {
        ensure_within(self.file, len, self.limit, what)
    }

    fn read_bytes(&mut self, buf: &mut [u8], what: &str) -> Result<()> {
        ensure_within(self.file, buf.len() as u64, self.limit, what)?;
        read_exact_damaged(self.file, buf, what)
    }
}

impl DirSource for SliceCursor<'_> {
    fn ensure(&mut self, len: u64, what: &str) -> Result<()> {
        let end = u64::try_from(self.pos)
            .ok()
            .and_then(|pos| pos.checked_add(len))
            .ok_or_else(|| Error::Damaged(what.to_string()))?;
        if end > self.bytes.len() as u64 {
            return Err(Error::Damaged(what.to_string()));
        }
        Ok(())
    }

    fn read_bytes(&mut self, buf: &mut [u8], what: &str) -> Result<()> {
        self.ensure(buf.len() as u64, what)?;
        let end = self.pos + buf.len();
        buf.copy_from_slice(&self.bytes[self.pos..end]);
        self.pos = end;
        Ok(())
    }
}

struct BoundedFile<'a> {
    file: &'a mut File,
    limit: u64,
}

struct SliceCursor<'a> {
    bytes: &'a [u8],
    pos: usize,
}

fn read_u32_from(source: &mut impl DirSource, what: &str) -> Result<u32> {
    let mut buf = [0u8; 4];
    source.read_bytes(&mut buf, what)?;
    Ok(u32::from_le_bytes(buf))
}

fn read_u64_from(source: &mut impl DirSource, what: &str) -> Result<u64> {
    let mut buf = [0u8; 8];
    source.read_bytes(&mut buf, what)?;
    Ok(u64::from_le_bytes(buf))
}

fn skip_from(source: &mut impl DirSource, mut len: usize, what: &str) -> Result<()> {
    let mut buffer = [0u8; 64];
    while len > 0 {
        let take = len.min(buffer.len());
        source.read_bytes(&mut buffer[..take], what)?;
        len -= take;
    }
    Ok(())
}

fn parse_directory(
    source: &mut impl DirSource,
    version: u32,
    file_base: u64,
    file_count: u32,
    pck_end: u64,
) -> Result<(Vec<Entry>, Vec<Member>)> {
    let what = "the Godot PCK directory is truncated";
    let mut entries = Vec::with_capacity(file_count.min(1024) as usize);
    let mut members = Vec::with_capacity(file_count.min(1024) as usize);
    for _ in 0..file_count {
        let path_len = read_u32_from(source, what)?;
        if path_len > MAX_PATH_LEN {
            return Err(Error::Damaged(
                "the Godot PCK member path is too long".to_string(),
            ));
        }
        source.ensure(u64::from(path_len), what)?;
        let mut path_bytes = vec![0u8; path_len as usize];
        source.read_bytes(&mut path_bytes, what)?;
        let name = decode_path(&path_bytes)?;

        let stored_ofs = read_u64_from(source, what)?;
        let size = read_u64_from(source, what)?;
        source.ensure(16, what)?;
        skip_from(source, 16, what)?;

        let mut encrypted = false;
        if version >= 2 {
            let flags = read_u32_from(source, what)?;
            encrypted = flags & FILE_ENCRYPTED != 0;
            let known = FILE_ENCRYPTED;
            if flags & !known != 0 {
                return Err(Error::Unsupported(format!(
                    "Godot PCK member {name} uses unsupported flags 0x{:08x}",
                    flags & !known
                )));
            }
        }

        let offset = file_base.checked_add(stored_ofs).ok_or_else(|| {
            Error::Damaged(format!("the Godot PCK member {name} offset overflows"))
        })?;
        validate_member(offset, size, pck_end, &name)?;

        let index = entries.len();
        entries.push(Entry {
            index,
            name,
            is_directory: false,
            size,
            compressed: size,
            crc32: 0,
            method: Method::Store,
            encrypted,
            modified: None,
            attributes: 0,
        });
        members.push(Member {
            offset,
            size,
            encrypted,
        });
    }
    Ok((entries, members))
}

/// Finds the pack's `[start, end)` byte range in `file`: either a standalone pack at offset zero or
/// an embedded pack located through the trailing 12-byte size + `GDPC` trailer.
fn locate_pack(file: &mut File, file_len: u64) -> Result<(u64, u64)> {
    if file_len >= 4 {
        file.seek(SeekFrom::Start(0))?;
        let mut magic = [0u8; 4];
        read_exact_damaged(file, &mut magic, "the Godot PCK header is truncated")?;
        if magic == MAGIC {
            return Ok((0, file_len));
        }
    }

    if file_len >= TRAILER {
        file.seek(SeekFrom::Start(file_len - TRAILER))?;
        let mut tail = [0u8; 12];
        read_exact_damaged(file, &mut tail, "the Godot PCK trailer is truncated")?;
        if tail[8..12] == MAGIC {
            let size = u64::from_le_bytes(tail[..8].try_into().unwrap_or([0; 8]));
            let footer_start = file_len - TRAILER;
            let start = footer_start.checked_sub(size).ok_or_else(|| {
                Error::Damaged("the embedded Godot PCK size exceeds the file".to_string())
            })?;
            if size < 8 || start.checked_add(4).map_or(true, |end| end > footer_start) {
                return Err(Error::Damaged(
                    "the embedded Godot PCK size is invalid".to_string(),
                ));
            }
            file.seek(SeekFrom::Start(start))?;
            let mut magic = [0u8; 4];
            read_exact_damaged(file, &mut magic, "the embedded Godot PCK header is truncated")?;
            if magic != MAGIC {
                return Err(Error::Damaged(
                    "the embedded Godot PCK does not start with a GDPC signature".to_string(),
                ));
            }
            return Ok((start, footer_start));
        }
    }

    Err(Error::Damaged(
        "the file does not start with a Godot PCK signature and has no embedded PCK trailer"
            .to_string(),
    ))
}

fn validate_member(offset: u64, size: u64, limit: u64, name: &str) -> Result<()> {
    if offset > limit || size > limit - offset {
        return Err(Error::Damaged(format!(
            "the Godot PCK member {name} lies outside the package"
        )));
    }
    Ok(())
}

fn decode_path(bytes: &[u8]) -> Result<String> {
    let end = bytes.iter().position(|byte| *byte == 0).unwrap_or(bytes.len());
    let text = String::from_utf8_lossy(&bytes[..end]);
    let mut path = text.replace('\\', "/");
    if let Some(rest) = path.strip_prefix("res://") {
        path = rest.to_string();
    }
    let path = path.trim_start_matches('/');
    if path.is_empty() {
        return Err(Error::Damaged(
            "the Godot PCK directory contains an empty path".to_string(),
        ));
    }
    Ok(path.to_string())
}

fn read_exact_damaged(file: &mut File, buf: &mut [u8], what: &str) -> Result<()> {
    file.read_exact(buf).map_err(|error| match error.kind() {
        io::ErrorKind::UnexpectedEof => Error::Damaged(what.to_string()),
        _ => Error::Io(error),
    })
}

fn read_u32(file: &mut File, what: &str) -> Result<u32> {
    let mut buf = [0u8; 4];
    read_exact_damaged(file, &mut buf, what)?;
    Ok(u32::from_le_bytes(buf))
}

fn read_u64(file: &mut File, what: &str) -> Result<u64> {
    let mut buf = [0u8; 8];
    read_exact_damaged(file, &mut buf, what)?;
    Ok(u64::from_le_bytes(buf))
}

fn skip_exact(file: &mut File, len: usize, what: &str) -> Result<()> {
    let mut remaining = len;
    let mut buffer = [0u8; 64];
    while remaining > 0 {
        let take = remaining.min(buffer.len());
        read_exact_damaged(file, &mut buffer[..take], what)?;
        remaining -= take;
    }
    Ok(())
}

fn ensure_within(file: &mut File, len: u64, limit: u64, what: &str) -> Result<()> {
    let pos = file.stream_position()?;
    let end = pos
        .checked_add(len)
        .ok_or_else(|| Error::Damaged(what.to_string()))?;
    if end > limit {
        return Err(Error::Damaged(what.to_string()));
    }
    Ok(())
}

/// AES-256-CFB128 decryption of one full 16-byte block; `state` is the IV or previous ciphertext.
fn cfb_decrypt_block(cipher: &aes::Aes256, state: &mut [u8; 16], block: &mut [u8; 16]) {
    let mut keystream = *state;
    let reference: &mut aes::Block = (&mut keystream).into();
    cipher.encrypt_block(reference);
    let ciphertext = *block;
    for (byte, mask) in block.iter_mut().zip(keystream.iter()) {
        *byte ^= *mask;
    }
    *state = ciphertext;
}

fn cfb_decrypt_in_place(cipher: &aes::Aes256, iv: &[u8; 16], data: &mut [u8]) {
    let mut state = *iv;
    for chunk in data.chunks_exact_mut(AES_BLOCK) {
        let block: &mut [u8; 16] = chunk.try_into().expect("a 16-byte AES block");
        cfb_decrypt_block(cipher, &mut state, block);
    }
}

/// Minimal MD5 (RFC 1321) used by Godot's encrypted directory and member headers.
struct Md5 {
    state: [u32; 4],
    length: u64,
    buffer: [u8; 64],
    buffered: usize,
}

impl Md5 {
    fn new() -> Self {
        Self {
            state: [0x6745_2301, 0xEFCD_AB89, 0x98BA_DCFE, 0x1032_5476],
            length: 0,
            buffer: [0; 64],
            buffered: 0,
        }
    }

    fn update(&mut self, mut data: &[u8]) {
        self.length = self.length.wrapping_add(data.len() as u64);
        if self.buffered > 0 {
            let take = (64 - self.buffered).min(data.len());
            self.buffer[self.buffered..self.buffered + take].copy_from_slice(&data[..take]);
            self.buffered += take;
            data = &data[take..];
            if self.buffered == 64 {
                let block = self.buffer;
                self.compress(&block);
                self.buffered = 0;
            }
        }
        while data.len() >= 64 {
            let block: [u8; 64] = data[..64].try_into().expect("a 64-byte MD5 block");
            self.compress(&block);
            data = &data[64..];
        }
        if !data.is_empty() {
            self.buffer[..data.len()].copy_from_slice(data);
            self.buffered = data.len();
        }
    }

    fn finish(mut self) -> [u8; 16] {
        let bit_len = self.length.wrapping_mul(8);
        let mut padding = [0u8; 72];
        padding[0] = 0x80;
        let pad_len = if self.buffered < 56 {
            56 - self.buffered
        } else {
            120 - self.buffered
        };
        self.update(&padding[..pad_len]);
        self.buffer[56..64].copy_from_slice(&bit_len.to_le_bytes());
        let block = self.buffer;
        self.compress(&block);

        let mut out = [0u8; 16];
        for (chunk, word) in out.chunks_exact_mut(4).zip(self.state) {
            chunk.copy_from_slice(&word.to_le_bytes());
        }
        out
    }

    fn compress(&mut self, block: &[u8; 64]) {
        let mut words = [0u32; 16];
        for (index, chunk) in block.chunks_exact(4).enumerate() {
            words[index] = u32::from_le_bytes(chunk.try_into().expect("4 bytes"));
        }
        let [mut a, mut b, mut c, mut d] = self.state;
        for i in 0..64 {
            let (f, g) = match i / 16 {
                0 => ((b & c) | (!b & d), i),
                1 => ((d & b) | (!d & c), (5 * i + 1) % 16),
                2 => (b ^ c ^ d, (3 * i + 5) % 16),
                _ => (c ^ (b | !d), (7 * i) % 16),
            };
            let value = f
                .wrapping_add(a)
                .wrapping_add(MD5_K[i])
                .wrapping_add(words[g]);
            a = d;
            d = c;
            c = b;
            b = b.wrapping_add(value.rotate_left(MD5_S[i]));
        }
        self.state[0] = self.state[0].wrapping_add(a);
        self.state[1] = self.state[1].wrapping_add(b);
        self.state[2] = self.state[2].wrapping_add(c);
        self.state[3] = self.state[3].wrapping_add(d);
    }
}

const MD5_S: [u32; 64] = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9,
    14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10,
    15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
];

const MD5_K: [u32; 64] = [
    0xD76A_A478, 0xE8C7_B756, 0x2420_70DB, 0xC1BD_CEEE, 0xF57C_0FAF, 0x4787_C62A, 0xA830_4613,
    0xFD46_9501, 0x6980_98D8, 0x8B44_F7AF, 0xFFFF_5BB1, 0x895C_D7BE, 0x6B90_1122, 0xFD98_7193,
    0xA679_438E, 0x49B4_0821, 0xF61E_2562, 0xC040_B340, 0x265E_5A51, 0xE9B6_C7AA, 0xD62F_105D,
    0x0244_1453, 0xD8A1_E681, 0xE7D3_FBC8, 0x21E1_CDE6, 0xC337_07D6, 0xF4D5_0D87, 0x455A_14ED,
    0xA9E3_E905, 0xFCEF_A3F8, 0x676F_02D9, 0x8D2A_4C8A, 0xFFFA_3942, 0x8771_F681, 0x6D9D_6122,
    0xFDE5_380C, 0xA4BE_EA44, 0x4BDE_CFA9, 0xF6BB_4B60, 0xBEBF_BC70, 0x289B_7EC6, 0xEAA1_27FA,
    0xD4EF_3085, 0x0488_1D05, 0xD9D4_D039, 0xE6DB_99E5, 0x1FA2_7CF8, 0xC4AC_5665, 0xF429_2244,
    0x432A_FF97, 0xAB94_23A7, 0xFC93_A039, 0x655B_59C3, 0x8F0C_CC92, 0xFFEF_F47D, 0x8584_5DD1,
    0x6FA8_7E4F, 0xFE2C_E6E0, 0xA301_4314, 0x4E08_11A1, 0xF753_7E82, 0xBD3A_F235, 0x2AD7_D2BB,
    0xEB86_D391,
];

struct Member {
    offset: u64,
    size: u64,
    encrypted: bool,
}

struct BlobLayout {
    expected_md5: [u8; 16],
    length: u64,
    iv: [u8; 16],
    data_offset: u64,
    padded_len: u64,
}

struct GodotArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
    pack_end: u64,
    key: Option<[u8; 32]>,
    verified: Vec<bool>,
}

impl GodotArchive {
    fn copy(&mut self, start: u64, mut length: u64, out: &mut dyn Write) -> Result<()> {
        if length == 0 {
            return Ok(());
        }
        self.file.seek(SeekFrom::Start(start))?;
        let mut buffer = [0u8; CHUNK];
        while length > 0 {
            let want = length.min(buffer.len() as u64) as usize;
            let read = self.file.read(&mut buffer[..want])?;
            if read == 0 {
                return Err(Error::Damaged(
                    "the Godot PCK data ended before the member was complete".to_string(),
                ));
            }
            out.write_all(&buffer[..read])?;
            length -= read as u64;
        }
        Ok(())
    }

    fn blob_layout(&mut self, index: usize) -> Result<BlobLayout> {
        let member = &self.members[index];
        let offset = member.offset;
        let size = member.size;
        let name = self.entries[index].name.clone();
        let what = "an encrypted Godot PCK member is truncated";
        let header_end = offset
            .checked_add(BLOB_HEADER)
            .ok_or_else(|| Error::Damaged(what.to_string()))?;
        if header_end > self.pack_end {
            return Err(Error::Damaged(format!(
                "the encrypted Godot PCK member {name} header is truncated"
            )));
        }
        self.file.seek(SeekFrom::Start(offset))?;
        let mut expected_md5 = [0u8; 16];
        read_exact_damaged(&mut self.file, &mut expected_md5, what)?;
        let length = read_u64(&mut self.file, what)?;
        let mut iv = [0u8; 16];
        read_exact_damaged(&mut self.file, &mut iv, what)?;

        if length != size {
            return Err(Error::Damaged(format!(
                "the encrypted Godot PCK member {name} has a size mismatch"
            )));
        }
        let padded_len = padded_length(length).ok_or_else(|| {
            Error::Damaged(format!(
                "the encrypted Godot PCK member {name} length overflows"
            ))
        })?;
        let data_end = header_end
            .checked_add(padded_len)
            .ok_or_else(|| Error::Damaged(format!("the encrypted Godot PCK member {name} overflows")))?;
        if data_end > self.pack_end {
            return Err(Error::Damaged(format!(
                "the encrypted Godot PCK member {name} is truncated"
            )));
        }
        Ok(BlobLayout {
            expected_md5,
            length,
            iv,
            data_offset: header_end,
            padded_len,
        })
    }

    fn require_key(&self) -> Result<[u8; 32]> {
        self.key.ok_or(Error::PasswordRequired)
    }

    fn verify_member(&mut self, index: usize, layout: &BlobLayout, key: &[u8; 32]) -> Result<()> {
        if self.verified[index] {
            return Ok(());
        }
        let mut md5 = Md5::new();
        decrypt_blob_stream(&mut self.file, key, layout, |bytes| {
            md5.update(bytes);
            Ok(())
        })?;
        if md5.finish() != layout.expected_md5 {
            return Err(Error::WrongPassword);
        }
        self.verified[index] = true;
        Ok(())
    }

    fn decrypt_member_range(
        &mut self,
        index: usize,
        offset: u64,
        want: u64,
        out: &mut dyn Write,
    ) -> Result<()> {
        let layout = self.blob_layout(index)?;
        let key = self.require_key()?;
        self.verify_member(index, &layout, &key)?;
        let cipher = aes::Aes256::new_from_slice(&key).map_err(|_| Error::WrongPassword)?;
        let block_index = offset / AES_BLOCK as u64;
        let block_offset = block_index
            .checked_mul(AES_BLOCK as u64)
            .ok_or_else(|| Error::Damaged("the Godot PCK member range overflows".to_string()))?;
        let cipher_start = layout
            .data_offset
            .checked_add(block_offset)
            .ok_or_else(|| Error::Damaged("the Godot PCK member range overflows".to_string()))?;
        let mut state;
        if block_index == 0 {
            state = layout.iv;
            self.file.seek(SeekFrom::Start(cipher_start))?;
        } else {
            self.file.seek(SeekFrom::Start(cipher_start - AES_BLOCK as u64))?;
            let mut previous = [0u8; 16];
            read_exact_damaged(
                &mut self.file,
                &mut previous,
                "the encrypted Godot PCK member data is truncated",
            )?;
            state = previous;
        }

        let mut cipher_left = layout
            .padded_len
            .checked_sub(block_offset)
            .ok_or_else(|| Error::Damaged("the Godot PCK member range overflows".to_string()))?;
        let mut remaining = want;
        let mut skip = (offset % AES_BLOCK as u64) as usize;
        let mut buffer = [0u8; CHUNK];
        while remaining > 0 {
            let take = cipher_left.min(buffer.len() as u64) as usize;
            if take == 0 {
                return Err(Error::Damaged(
                    "the encrypted Godot PCK member ended before the range was complete".to_string(),
                ));
            }
            read_exact_damaged(
                &mut self.file,
                &mut buffer[..take],
                "the encrypted Godot PCK member data is truncated",
            )?;
            for chunk in buffer[..take].chunks_exact_mut(AES_BLOCK) {
                let block: &mut [u8; 16] = chunk.try_into().expect("a 16-byte AES block");
                cfb_decrypt_block(&cipher, &mut state, block);
            }
            if skip >= take {
                skip -= take;
            } else {
                let available = take - skip;
                let emit = remaining.min(available as u64) as usize;
                out.write_all(&buffer[skip..skip + emit])?;
                remaining -= emit as u64;
                skip = 0;
            }
            cipher_left -= take as u64;
        }
        Ok(())
    }
}

/// Decrypts an encrypted member from its start, streaming plaintext to `emit`.
fn decrypt_blob_stream(
    file: &mut File,
    key: &[u8; 32],
    layout: &BlobLayout,
    mut emit: impl FnMut(&[u8]) -> Result<()>,
) -> Result<()> {
    if layout.padded_len == 0 {
        return Ok(());
    }
    file.seek(SeekFrom::Start(layout.data_offset))?;
    let cipher = aes::Aes256::new_from_slice(key).map_err(|_| Error::WrongPassword)?;
    let mut state = layout.iv;
    let mut buffer = [0u8; CHUNK];
    let mut cipher_left = layout.padded_len;
    let mut plain_left = layout.length;
    while cipher_left > 0 {
        let take = cipher_left.min(buffer.len() as u64) as usize;
        read_exact_damaged(
            file,
            &mut buffer[..take],
            "the encrypted Godot PCK member data is truncated",
        )?;
        for chunk in buffer[..take].chunks_exact_mut(AES_BLOCK) {
            let block: &mut [u8; 16] = chunk.try_into().expect("a 16-byte AES block");
            cfb_decrypt_block(&cipher, &mut state, block);
        }
        let plain_take = plain_left.min(take as u64) as usize;
        if plain_take > 0 {
            emit(&buffer[..plain_take])?;
            plain_left -= plain_take as u64;
        }
        cipher_left -= take as u64;
    }
    Ok(())
}

impl Archive for GodotArchive {
    fn format(&self) -> Format {
        Format::GodotPck
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let Some(member) = self.members.get(index) else {
            return Err(Error::Other(format!("the archive has no member {index}")));
        };
        let (offset, size, encrypted) = (member.offset, member.size, member.encrypted);
        if encrypted {
            let key = self.require_key()?;
            let layout = self.blob_layout(index)?;
            if self.verified[index] {
                return decrypt_blob_stream(&mut self.file, &key, &layout, |bytes| {
                    out.write_all(bytes).map_err(Error::Io)
                });
            }
            let length = usize::try_from(layout.length).map_err(|_| {
                Error::Damaged("the encrypted Godot PCK member is too large".to_string())
            })?;
            let mut data = Vec::new();
            data.try_reserve_exact(length).map_err(|_| {
                Error::Damaged("the encrypted Godot PCK member is too large".to_string())
            })?;
            let mut md5 = Md5::new();
            decrypt_blob_stream(&mut self.file, &key, &layout, |bytes| {
                md5.update(bytes);
                data.extend_from_slice(bytes);
                Ok(())
            })?;
            if md5.finish() != layout.expected_md5 {
                return Err(Error::WrongPassword);
            }
            out.write_all(&data)?;
            self.verified[index] = true;
            return Ok(());
        }
        self.copy(offset, size, out)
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
        if self.members[index].encrypted {
            self.require_key()?;
            if offset >= size || len == 0 {
                return Ok(());
            }
            let want = (size - offset).min(len as u64);
            return self.decrypt_member_range(index, offset, want, out);
        }
        if offset >= size || len == 0 {
            return Ok(());
        }
        let want = (size - offset).min(len as u64);
        let start = self.members[index]
            .offset
            .checked_add(offset)
            .ok_or_else(|| Error::Damaged("the Godot PCK member range overflows".to_string()))?;
        self.copy(start, want, out)
    }
}
