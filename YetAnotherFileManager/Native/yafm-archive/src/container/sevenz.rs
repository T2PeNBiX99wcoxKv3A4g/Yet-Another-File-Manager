//! 7z: a folder of solid blocks, and a header that is itself compressed.
//!
//! Opening reads the signature header, decodes the next header (which is a small 7z stream of its
//! own), and then knows every folder, coder and member. A member's bytes are found by decoding its
//! folder; the folders are what makes a solid archive pageable only per block, which is a property of
//! the format rather than of this reader.
//!
//! A folder is a small graph: coders with one input and one output each, joined by bind pairs, with
//! the leftover input coming from the archive and the leftover output being the folder's data. That
//! is why the reader walks it recursively instead of assuming "decompress then decrypt": the order a
//! writer picked is in the header, and an encrypted folder happens to list the cipher first.
//!
//! Only the last decoded folder is kept, because consecutive members almost always share one.
//!
//! Writing produces a header with one folder per member, Copy or LZMA2, and the AES-256 coder
//! 7-Zip defines when a password is asked for. The header itself is plain unless header encryption is
//! requested, in which case it lives in an encoded stream behind the same cipher. A folder per member
//! is not as compact as one block for a whole tree, but it is what keeps the writer streaming — a
//! member goes through the compressor into the file as it arrives, instead of being held in memory
//! until a block fills — and every member ends up readable on its own, which is what a file manager
//! pages through.

use std::collections::VecDeque;
use std::fmt;
use std::fs::File;
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::Path;

use aes::cipher::{BlockModeDecrypt, BlockModeEncrypt, KeyIvInit};
use sha2::{Digest, Sha256};

use super::{Archive, ArchiveWriter, CreateOptions, Encryption, Entry, Method, OpenOptions};
use crate::codec;
use crate::error::{Error, Result};
use crate::format::Format;

/// The magic a 7z file starts with.
const SIGNATURE: [u8; 6] = *b"7z\xBC\xAF\x27\x1C";

/// The signature header: magic, versions, a CRC over the rest, then where the next header is.
const SIGNATURE_HEADER: usize = 32;

/// The largest header this reader will load. A real header is a few kilobytes; anything past this is
/// a length field that has to be a lie.
const HEADER_LIMIT: u64 = 1 << 30;

/// How many members, folders or coders a header may claim before the file is called damaged.
const ITEM_LIMIT: u64 = 1 << 24;

/// The most coders one folder may chain, which is also how deep the decode can recurse.
const CODER_LIMIT: u64 = 64;

/// AES-256's block, in bytes.
const AES_BLOCK: usize = 16;

/// The key rounds 7-Zip writes for a fresh archive (2^19) and the most its reader accepts.
const AES_ROUNDS: u8 = 19;
const AES_ROUNDS_LIMIT: u8 = 24;

/// How much a streaming decode reads or writes at a time.
const STREAM_BUFFER: usize = 64 * 1024;

/// How much ciphertext the streaming AES reader decrypts at a time; a whole number of blocks.
const AES_CHUNK: usize = 64 * 1024;

/// The most decoded folder bytes kept for random access, and how many folders share that budget.
const CACHE_MAX_BYTES: usize = 16 << 20;
const CACHE_MAX_FOLDERS: usize = 4;

/// The header section names.
mod nid {
    pub const END: u64 = 0x00;
    pub const HEADER: u64 = 0x01;
    pub const ARCHIVE_PROPERTIES: u64 = 0x02;
    pub const ADDITIONAL_STREAMS: u64 = 0x03;
    pub const MAIN_STREAMS: u64 = 0x04;
    pub const FILES_INFO: u64 = 0x05;
    pub const PACK_INFO: u64 = 0x06;
    pub const UNPACK_INFO: u64 = 0x07;
    pub const SUBSTREAMS_INFO: u64 = 0x08;
    pub const SIZE: u64 = 0x09;
    pub const CRC: u64 = 0x0A;
    pub const FOLDER: u64 = 0x0B;
    pub const CODERS_UNPACK_SIZE: u64 = 0x0C;
    pub const NUM_UNPACK_STREAM: u64 = 0x0D;
    pub const EMPTY_STREAM: u64 = 0x0E;
    pub const EMPTY_FILE: u64 = 0x0F;
    pub const NAME: u64 = 0x11;
    pub const CTIME: u64 = 0x12;
    pub const MTIME: u64 = 0x14;
    pub const ATTRIBUTES: u64 = 0x15;
    pub const ENCODED_HEADER: u64 = 0x17;
}

/// The coder numbers. They are read as one big-endian number and 7-Zip writes the shortest form, so
/// LZMA2 is the single byte `0x21` in its own archives while other writers spell it `0x030301`; both
/// have to name the same coder here.
mod coder_id {
    pub const COPY: u64 = 0x00;
    pub const DELTA: u64 = 0x03;
    pub const LZMA: u64 = 0x030101;
    pub const LZMA2: u64 = 0x21;
    pub const LZMA2_LONG: u64 = 0x030301;
    pub const BCJ_X86: u64 = 0x0303_0103;
    pub const BCJ2: u64 = 0x0303_011B;
    pub const PPMD: u64 = 0x03_0401;
    pub const DEFLATE: u64 = 0x04_0108;
    pub const DEFLATE64: u64 = 0x04_0109;
    pub const AES: u64 = 0x06F1_0701;
}

// ---------------------------------------------------------------------------------------------
// Reading
// ---------------------------------------------------------------------------------------------

/// Which coder a folder entry names.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum CoderKind {
    Copy,
    Lzma,
    Lzma2,
    Ppmd,
    Deflate,
    Deflate64,
    Delta,
    BcjX86,
    Bcj2,
    Aes,
    Other(u64),
}

fn coder_kind(id: u64) -> CoderKind {
    match id {
        coder_id::COPY => CoderKind::Copy,
        coder_id::LZMA => CoderKind::Lzma,
        coder_id::LZMA2 | coder_id::LZMA2_LONG => CoderKind::Lzma2,
        coder_id::PPMD => CoderKind::Ppmd,
        coder_id::DEFLATE => CoderKind::Deflate,
        coder_id::DEFLATE64 => CoderKind::Deflate64,
        coder_id::DELTA => CoderKind::Delta,
        coder_id::BCJ_X86 => CoderKind::BcjX86,
        coder_id::BCJ2 => CoderKind::Bcj2,
        coder_id::AES => CoderKind::Aes,
        other => CoderKind::Other(other),
    }
}

/// One step of a folder: what it does, and the properties the writer stored for it.
#[derive(Clone, Debug)]
struct Coder {
    kind: CoderKind,
    props: Vec<u8>,
}

/// A block of the archive: coders joined into a graph, one packed stream in, one folder's data out.
#[derive(Clone, Debug)]
struct Folder {
    coders: Vec<Coder>,
    /// `(input stream, coder that produces it)`.
    binds: Vec<(usize, usize)>,
    /// The one input stream that comes from the archive.
    packed_in: usize,
    /// One unpack size per coder.
    unpack_sizes: Vec<u64>,
    /// The folder's own CRC over its unpacked data.
    crc: Option<u32>,
    /// The coder whose output is the folder's data.
    main: usize,
    /// Where the packed stream starts, worked out from PackInfo.
    offset: u64,
    packed_size: u64,
    substreams: Vec<Substream>,
}

/// One member's slice of a folder.
#[derive(Clone, Copy, Debug)]
struct Substream {
    size: u64,
    crc: Option<u32>,
}

impl Folder {
    fn unpack_size(&self) -> u64 {
        self.unpack_sizes.get(self.main).copied().unwrap_or(0)
    }

    fn encrypted(&self) -> bool {
        self.coders.iter().any(|coder| coder.kind == CoderKind::Aes)
    }

    /// The coders in the order a linear folder runs them, from the packed stream to the main
    /// output. Every coder here has one input and one output, so a folder that binds them cleanly
    /// is one chain; anything else is left to the materialising walk, which can refuse it.
    fn chain(&self) -> Option<Vec<usize>> {
        let count = self.coders.len();
        if count == 0
            || self.packed_in >= count
            || self.main >= count
            || self.binds.len() != count - 1
        {
            return None;
        }

        let mut next = vec![None; count];
        let mut has_input = vec![false; count];
        for &(input, producer) in &self.binds {
            if input >= count
                || producer >= count
                || has_input[input]
                || next[producer].is_some()
            {
                return None;
            }
            has_input[input] = true;
            next[producer] = Some(input);
        }

        if has_input[self.packed_in] || next[self.main].is_some() {
            return None;
        }

        let mut order = Vec::with_capacity(count);
        let mut seen = vec![false; count];
        let mut current = self.packed_in;
        loop {
            if current >= count || seen[current] {
                return None;
            }
            seen[current] = true;
            order.push(current);
            if current == self.main {
                break;
            }
            current = next[current]?;
        }

        (order.len() == count).then_some(order)
    }

    fn method(&self) -> Method {
        match self.coders.get(self.main).map(|coder| coder.kind) {
            Some(CoderKind::Copy) => Method::Store,
            Some(CoderKind::Lzma) => Method::Lzma,
            Some(CoderKind::Lzma2) => Method::Lzma2,
            Some(CoderKind::Ppmd) => Method::Ppmd,
            Some(CoderKind::Deflate) => Method::Deflate,
            Some(CoderKind::Deflate64) => Method::Deflate64,
            Some(CoderKind::Other(id)) => Method::Unknown(id as u16),
            _ => Method::Store,
        }
    }

    /// Decodes the whole folder, checking its CRC and naming the failure the way a caller can act on.
    fn decode(
        &self,
        packed: Vec<u8>,
        password: Option<&[u8]>,
        keys: &mut AesKeyCache,
    ) -> Result<Vec<u8>> {
        let mut sources: Vec<Option<Vec<u8>>> = (0..self.coders.len()).map(|_| None).collect();
        if let Some(slot) = sources.get_mut(self.packed_in) {
            *slot = Some(packed);
        }

        let mut busy = vec![false; self.coders.len()];
        let data = match self.pull(self.main, &mut sources, &mut busy, password, keys) {
            Ok(data) => data,
            Err(error) => return Err(self.explain(error, password.is_some())),
        };

        if let Some(expected) = self.crc {
            if crc32fast::hash(&data) != expected {
                return Err(self.explain(
                    Error::Damaged("a 7z folder does not match its checksum".to_string()),
                    password.is_some(),
                ));
            }
        }

        Ok(data)
    }

    /// A 7z AES stream carries no password verifier, so a wrong password only shows up as a stream
    /// that does not decode or does not match its checksum. Naming it as such is more useful than
    /// calling the archive of a correct password damaged.
    fn explain(&self, error: Error, password_given: bool) -> Error {
        match error {
            // The coders work on bytes already in hand, so an I/O error inside a folder is a decoder
            // rejecting its input, not the file going away.
            Error::Damaged(_) | Error::Io(_) if password_given && self.encrypted() => {
                Error::WrongPassword
            }
            other => other,
        }
    }

    /// Walks the coder graph and returns the output of `coder`.
    fn pull(
        &self,
        coder: usize,
        sources: &mut [Option<Vec<u8>>],
        busy: &mut [bool],
        password: Option<&[u8]>,
        keys: &mut AesKeyCache,
    ) -> Result<Vec<u8>> {
        if busy.get(coder).copied().unwrap_or(true) {
            return Err(Error::Damaged(
                "a 7z folder binds its coders into a loop".to_string(),
            ));
        }

        if let Some(flag) = busy.get_mut(coder) {
            *flag = true;
        }

        let info = self.coders.get(coder).ok_or_else(|| {
            Error::Damaged("a 7z folder names a coder it does not have".to_string())
        })?;

        let input = match self.binds.iter().find(|(input, _)| *input == coder) {
            Some((_, producer)) => self.pull(*producer, sources, busy, password, keys)?,
            None => sources.get_mut(coder).and_then(Option::take).ok_or_else(|| {
                Error::Damaged("a 7z folder has no packed stream for one of its coders".to_string())
            })?,
        };

        let size = self.unpack_sizes.get(coder).copied().unwrap_or(0);
        run_coder(info, input, size, password, keys)
    }
}

/// Runs one coder over the bytes its input stream holds.
fn run_coder(
    coder: &Coder,
    input: Vec<u8>,
    size: u64,
    password: Option<&[u8]>,
    keys: &mut AesKeyCache,
) -> Result<Vec<u8>> {
    let bytes = match coder.kind {
        CoderKind::Copy => input,
        CoderKind::Lzma => {
            let reader = codec::lzma::decoder_with_props(
                Box::new(io::Cursor::new(input)),
                &coder.props,
                Some(size),
            )?;
            read_all(reader, size)?
        }
        CoderKind::Lzma2 => {
            let reader =
                codec::lzma2::decoder_with_props(Box::new(io::Cursor::new(input)), &coder.props, Some(size))?;
            read_all(reader, size)?
        }
        CoderKind::Delta => {
            let distance = coder.props.first().copied().unwrap_or(0).wrapping_add(1);
            let reader = codec::filters::delta(Box::new(io::Cursor::new(input)), distance)?;
            read_all(reader, size)?
        }
        CoderKind::BcjX86 => {
            let reader = codec::filters::bcj_x86(Box::new(io::Cursor::new(input)))?;
            read_all(reader, size)?
        }
        CoderKind::Aes => decrypt_aes(&coder.props, input, password, keys)?,
        other => {
            return Err(Error::Unsupported(format!(
                "the 7z coder {other:?}, which this reader does not implement"
            )))
        }
    };

    truncate(bytes, size)
}

/// Reads what a coder produced, never past the size the header declared for it.
fn read_all(reader: codec::Reader, size: u64) -> Result<Vec<u8>> {
    let mut buffer = Vec::with_capacity(size.min(1 << 20) as usize);
    reader.take(size).read_to_end(&mut buffer)?;
    Ok(buffer)
}

/// Clips a coder's output to the size the header declared, which is what makes the zero padding of an
/// encrypted stream harmless.
fn truncate(mut bytes: Vec<u8>, size: u64) -> Result<Vec<u8>> {
    let size = usize::try_from(size).map_err(|_| {
        Error::Damaged("a 7z stream claims a size this machine cannot address".to_string())
    })?;

    if bytes.len() < size {
        return Err(Error::Damaged(format!(
            "a 7z coder produced {} bytes where {size} were declared",
            bytes.len()
        )));
    }

    bytes.truncate(size);
    Ok(bytes)
}

/// A failure raised inside a streaming reader, carried across codec `Read` implementations as an
/// `io::Error` so the folder can apply its password and damage rules at the top.
enum StreamFailure {
    Damage(String),
    File(io::Error),
}

impl fmt::Debug for StreamFailure {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::Damage(message) => formatter.debug_tuple("Damage").field(message).finish(),
            Self::File(error) => formatter.debug_tuple("File").field(error).finish(),
        }
    }
}

impl fmt::Display for StreamFailure {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::Damage(message) => formatter.write_str(message),
            Self::File(error) => error.fmt(formatter),
        }
    }
}

impl std::error::Error for StreamFailure {}

fn damage_error(message: impl Into<String>) -> io::Error {
    io::Error::other(StreamFailure::Damage(message.into()))
}

fn file_error(error: io::Error) -> io::Error {
    io::Error::new(error.kind(), StreamFailure::File(error))
}

/// Separates a marked streaming failure from an error a decoder itself produced, and says whether
/// the folder's password explanation still applies to it.
fn classify_io_error(error: io::Error) -> (Error, bool) {
    let marked = error
        .get_ref()
        .is_some_and(|inner| inner.is::<StreamFailure>());
    if !marked {
        return (Error::Io(error), true);
    }

    let Some(inner) = error.into_inner() else {
        return (
            Error::Io(io::Error::other("a streaming error lost its detail")),
            true,
        );
    };
    match inner.downcast::<StreamFailure>() {
        Ok(failure) => match *failure {
            StreamFailure::Damage(message) => (Error::Damaged(message), true),
            StreamFailure::File(error) => (Error::Io(error), false),
        },
        Err(other) => (Error::Io(io::Error::other(other)), true),
    }
}

/// Reads once, retrying a stream that was interrupted.
fn read_some(reader: &mut dyn Read, buffer: &mut [u8]) -> io::Result<usize> {
    loop {
        match reader.read(buffer) {
            Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
            result => return result,
        }
    }
}

/// Reads exactly `remaining` bytes out of the archive, never past them, and reports a stream that
/// ended early the way [`read_packed`] does.
struct PackedReader {
    file: File,
    remaining: u64,
}

impl Read for PackedReader {
    fn read(&mut self, buffer: &mut [u8]) -> io::Result<usize> {
        if self.remaining == 0 || buffer.is_empty() {
            return Ok(0);
        }

        let want = usize::try_from(self.remaining)
            .unwrap_or(usize::MAX)
            .min(buffer.len());
        loop {
            match self.file.read(&mut buffer[..want]) {
                Ok(0) => {
                    return Err(damage_error(
                        "a 7z packed stream runs past the end of the archive",
                    ))
                }
                Ok(read) => {
                    self.remaining -= read as u64;
                    return Ok(read);
                }
                Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
                Err(error) => return Err(file_error(error)),
            }
        }
    }
}

/// Caps a coder's output at its declared size and reports a stream shorter than declared.
struct ExactSizeReader {
    inner: codec::Reader,
    expected: u64,
    produced: u64,
}

impl ExactSizeReader {
    fn new(inner: codec::Reader, expected: u64) -> Self {
        Self {
            inner,
            expected,
            produced: 0,
        }
    }
}

impl Read for ExactSizeReader {
    fn read(&mut self, buffer: &mut [u8]) -> io::Result<usize> {
        if self.produced >= self.expected || buffer.is_empty() {
            return Ok(0);
        }

        let remaining = self.expected - self.produced;
        let want = usize::try_from(remaining)
            .unwrap_or(usize::MAX)
            .min(buffer.len());
        let read = read_some(self.inner.as_mut(), &mut buffer[..want])?;
        if read == 0 {
            return Err(damage_error(format!(
                "a 7z coder produced {} bytes where {} were declared",
                self.produced, self.expected
            )));
        }

        self.produced += read as u64;
        Ok(read)
    }
}

/// Decrypts a 7z AES-CBC stream block by block; [`ExactSizeReader`] around it is what trims the
/// zero padding the writer added to the last block.
struct AesCbcReader {
    inner: codec::Reader,
    cipher: Aes256CbcDecrypt,
    data: Vec<u8>,
    pos: usize,
    tail: Vec<u8>,
    scratch: Vec<u8>,
    ended: bool,
}

impl AesCbcReader {
    fn new(inner: codec::Reader, cipher: Aes256CbcDecrypt) -> Self {
        Self {
            inner,
            cipher,
            data: Vec::with_capacity(AES_CHUNK + AES_BLOCK),
            pos: 0,
            tail: Vec::with_capacity(AES_BLOCK),
            scratch: vec![0u8; AES_CHUNK],
            ended: false,
        }
    }

    fn refill(&mut self) -> io::Result<()> {
        self.data.clear();
        self.pos = 0;

        loop {
            let read = read_some(self.inner.as_mut(), &mut self.scratch)?;
            if read == 0 {
                if !self.tail.is_empty() {
                    return Err(damage_error(
                        "a 7z AES stream is not a whole number of blocks",
                    ));
                }
                self.ended = true;
                return Ok(());
            }

            let tail_len = self.tail.len();
            let total = tail_len + read;
            let whole = total - total % AES_BLOCK;
            if whole == 0 {
                self.tail.extend_from_slice(&self.scratch[..read]);
                continue;
            }

            self.data.clear();
            self.data.extend_from_slice(&self.tail);
            self.tail.clear();
            let from_scratch = whole - tail_len;
            self.data.extend_from_slice(&self.scratch[..from_scratch]);
            if from_scratch < read {
                self.tail.extend_from_slice(&self.scratch[from_scratch..read]);
            }

            let (blocks, _) = self.data.as_chunks_mut::<AES_BLOCK>();
            for block in blocks {
                self.cipher.decrypt_block(block.into());
            }
            return Ok(());
        }
    }
}

impl Read for AesCbcReader {
    fn read(&mut self, buffer: &mut [u8]) -> io::Result<usize> {
        if buffer.is_empty() {
            return Ok(0);
        }

        loop {
            if self.pos < self.data.len() {
                let take = (self.data.len() - self.pos).min(buffer.len());
                buffer[..take].copy_from_slice(&self.data[self.pos..self.pos + take]);
                self.pos += take;
                return Ok(take);
            }
            if self.ended {
                return Ok(0);
            }
            self.refill()?;
        }
    }
}

fn decode_coder_reader(
    coder: &Coder,
    input: codec::Reader,
    size: u64,
    input_size: u64,
    password: Option<&[u8]>,
    keys: &mut AesKeyCache,
) -> Result<codec::Reader> {
    match coder.kind {
        CoderKind::Copy => Ok(input),
        CoderKind::Lzma => codec::lzma::decoder_with_props(input, &coder.props, Some(size)),
        CoderKind::Lzma2 => codec::lzma2::decoder_with_props(input, &coder.props, Some(size)),
        CoderKind::Delta => {
            let distance = coder.props.first().copied().unwrap_or(0).wrapping_add(1);
            codec::filters::delta(input, distance)
        }
        CoderKind::BcjX86 => codec::filters::bcj_x86(input),
        CoderKind::Aes => aes_reader(coder, input, input_size, password, keys),
        other => Err(Error::Unsupported(format!(
            "the 7z coder {other:?}, which this reader does not implement"
        ))),
    }
}

fn aes_reader(
    coder: &Coder,
    input: codec::Reader,
    input_size: u64,
    password: Option<&[u8]>,
    keys: &mut AesKeyCache,
) -> Result<codec::Reader> {
    let password = password.ok_or(Error::PasswordRequired)?;
    let (rounds, salt, iv) = aes_properties(&coder.props)?;
    let key = keys.derive(password, rounds, &salt)?;

    if input_size % AES_BLOCK as u64 != 0 {
        return Err(Error::Damaged(
            "a 7z AES stream is not a whole number of blocks".to_string(),
        ));
    }

    let cipher = Aes256CbcDecrypt::new_from_slices(&key, &iv)
        .map_err(|_| Error::Other("the AES key has the wrong length".to_string()))?;
    Ok(Box::new(AesCbcReader::new(input, cipher)))
}

/// Opens a linear folder's decoder chain without loading either the packed or the decoded bytes.
/// `Ok(None)` leaves a non-linear coder graph to the materialising walk.
fn open_folder_stream(
    folder: &Folder,
    file: &mut File,
    password: Option<&[u8]>,
    keys: &mut AesKeyCache,
) -> Result<Option<codec::Reader>> {
    let Some(chain) = folder.chain() else {
        return Ok(None);
    };

    if usize::try_from(folder.packed_size).is_err() {
        return Err(Error::Damaged(
            "a 7z packed stream is larger than this machine can address".to_string(),
        ));
    }
    if folder.packed_size > 0 {
        let end = folder
            .offset
            .checked_add(folder.packed_size)
            .ok_or_else(|| {
                Error::Damaged("a 7z packed stream runs past the end of the archive".to_string())
            })?;
        if file.metadata()?.len() < end {
            return Err(Error::Damaged(
                "a 7z packed stream runs past the end of the archive".to_string(),
            ));
        }
    }

    let mut handle = file.try_clone()?;
    handle.seek(SeekFrom::Start(folder.offset))?;
    let mut reader: codec::Reader = Box::new(PackedReader {
        file: handle,
        remaining: folder.packed_size,
    });
    let mut input_size = folder.packed_size;

    for index in chain {
        let coder = folder.coders.get(index).ok_or_else(|| {
            Error::Damaged("a 7z folder names a coder it does not have".to_string())
        })?;
        let size = folder.unpack_sizes.get(index).copied().unwrap_or(0);
        let decoded = decode_coder_reader(coder, reader, size, input_size, password, keys)
            .map_err(|error| folder.explain(error, password.is_some()))?;
        reader = Box::new(ExactSizeReader::new(decoded, size));
        input_size = size;
    }

    Ok(Some(reader))
}

/// A cursor over the header bytes: every read is bounded, and running off the end is damage rather
/// than a panic.
struct Bytes<'a> {
    data: &'a [u8],
    position: usize,
}

impl<'a> Bytes<'a> {
    fn new(data: &'a [u8]) -> Self {
        Self { data, position: 0 }
    }

    fn byte(&mut self) -> Result<u8> {
        let byte = *self.data.get(self.position).ok_or_else(|| {
            Error::Damaged("the 7z header ends in the middle of a field".to_string())
        })?;
        self.position += 1;
        Ok(byte)
    }

    fn bytes(&mut self, len: usize) -> Result<&'a [u8]> {
        let end = self
            .position
            .checked_add(len)
            .ok_or_else(|| Error::Damaged("a 7z length field overflows".to_string()))?;
        let slice = self.data.get(self.position..end).ok_or_else(|| {
            Error::Damaged("the 7z header ends in the middle of a field".to_string())
        })?;
        self.position = end;
        Ok(slice)
    }

    fn u16_le(&mut self) -> Result<u16> {
        let bytes = self.bytes(2)?;
        Ok(u16::from_le_bytes([bytes[0], bytes[1]]))
    }

    fn u32_le(&mut self) -> Result<u32> {
        let bytes = self.bytes(4)?;
        Ok(u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]))
    }

    fn u64_le(&mut self) -> Result<u64> {
        let bytes = self.bytes(8)?;
        let mut value = [0u8; 8];
        value.copy_from_slice(bytes);
        Ok(u64::from_le_bytes(value))
    }

    /// The 7z variable-length number: the high bits of the first byte say how many follow.
    fn number(&mut self) -> Result<u64> {
        let first = self.byte()?;
        let mut value = 0u64;
        let mut mask = 0x80u8;

        for index in 0..8 {
            if first & mask == 0 {
                value |= u64::from(first & (mask - 1)) << (index * 8);
                return Ok(value);
            }

            value |= u64::from(self.byte()?) << (index * 8);
            mask >>= 1;
        }

        Ok(value)
    }

    fn skip(&mut self, len: usize) -> Result<()> {
        self.bytes(len).map(|_| ())
    }
}

fn read_bits(field: &mut Bytes, count: usize) -> Result<Vec<bool>> {
    let bytes = field.bytes(count.div_ceil(8))?;
    Ok((0..count)
        .map(|index| bytes[index / 8] >> (7 - index % 8) & 1 == 1)
        .collect())
}

fn read_numbers(field: &mut Bytes, count: usize) -> Result<Vec<u64>> {
    let mut values = Vec::with_capacity(count.min(1 << 16));
    for _ in 0..count {
        values.push(field.number()?);
    }
    Ok(values)
}

/// `AllAreDefined`, an optional bit vector, then a value for every defined item.
fn read_digests(field: &mut Bytes, count: usize) -> Result<Vec<Option<u32>>> {
    let all = field.byte()?;
    let defined = if all != 0 {
        vec![true; count]
    } else {
        read_bits(field, count)?
    };

    let mut values = Vec::with_capacity(count);
    for flag in defined {
        values.push(if flag { Some(field.u32_le()?) } else { None });
    }
    Ok(values)
}

/// A folder's coders, binds and unpack sizes.
fn parse_folder(field: &mut Bytes) -> Result<Folder> {
    let count = field.number()?;
    if count == 0 || count > CODER_LIMIT {
        return Err(Error::Unsupported(format!("a 7z folder with {count} coders")));
    }
    let count = count as usize;

    let mut coders = Vec::with_capacity(count);
    for _ in 0..count {
        let flags = field.byte()?;
        if flags & 0xC0 != 0 {
            return Err(Error::Unsupported(
                "a 7z coder with a flag this reader does not know".to_string(),
            ));
        }

        let id_size = usize::from(flags & 0x0F);
        if id_size == 0 || id_size > 8 {
            return Err(Error::Damaged("a 7z coder has no usable method id".to_string()));
        }

        let mut id = 0u64;
        for byte in field.bytes(id_size)? {
            id = (id << 8) | u64::from(*byte);
        }

        if flags & 0x10 != 0 {
            let inputs = field.number()?;
            let outputs = field.number()?;
            if inputs != 1 || outputs != 1 {
                return Err(Error::Unsupported(
                    "a 7z coder with more than one stream".to_string(),
                ));
            }
        }

        let props = if flags & 0x20 != 0 {
            let len = field.number()?;
            if len > 64 {
                return Err(Error::Damaged(
                    "a 7z coder carries more properties than one can".to_string(),
                ));
            }
            field.bytes(len as usize)?.to_vec()
        } else {
            Vec::new()
        };

        coders.push(Coder {
            kind: coder_kind(id),
            props,
        });
    }

    // Every coder has one input and one output, so a folder of `count` coders has `count` outputs, of
    // which all but one are bound to another coder's input.
    let mut binds = Vec::with_capacity(count.saturating_sub(1));
    for _ in 0..count - 1 {
        let input = field.number()?;
        let producer = field.number()?;
        if input >= count as u64 || producer >= count as u64 {
            return Err(Error::Damaged(
                "a 7z bind pair names a stream the folder does not have".to_string(),
            ));
        }
        binds.push((input as usize, producer as usize));
    }

    let packed_in = (0..count)
        .find(|input| !binds.iter().any(|(bound, _)| bound == input))
        .ok_or_else(|| Error::Damaged("a 7z folder has no packed stream".to_string()))?;

    let main = (0..count)
        .find(|coder| !binds.iter().any(|(_, producer)| producer == coder))
        .ok_or_else(|| Error::Damaged("a 7z folder has no output".to_string()))?;

    Ok(Folder {
        coders,
        binds,
        packed_in,
        unpack_sizes: vec![0; count],
        crc: None,
        main,
        offset: 0,
        packed_size: 0,
        substreams: Vec::new(),
    })
}

/// Everything the StreamsInfo section says: where the packed bytes are, how to decode them, and how
/// they are cut into members.
#[derive(Default)]
struct Streams {
    folders: Vec<Folder>,
}

fn parse_streams(field: &mut Bytes, base: u64) -> Result<Streams> {
    let mut pack_position = 0u64;
    let mut pack_sizes: Vec<u64> = Vec::new();
    let mut folders: Vec<Folder> = Vec::new();
    let mut folder_crcs: Vec<Option<u32>> = Vec::new();
    let mut counts: Option<Vec<usize>> = None;
    let mut sizes: Option<Vec<Vec<u64>>> = None;
    let mut digests: Option<Vec<Option<u32>>> = None;

    loop {
        match field.number()? {
            nid::END => break,
            nid::PACK_INFO => {
                pack_position = field.number()?;
                let count = field.number()?;
                if count > ITEM_LIMIT {
                    return Err(Error::Damaged(
                        "a 7z archive claims too many packed streams".to_string(),
                    ));
                }

                loop {
                    match field.number()? {
                        nid::END => break,
                        nid::SIZE => pack_sizes = read_numbers(field, count as usize)?,
                        // The packed CRCs check bytes this reader checks again after decoding.
                        nid::CRC => {
                            read_digests(field, count as usize)?;
                        }
                        _ => {
                            return Err(Error::Damaged(
                                "unknown field in the 7z pack info".to_string(),
                            ))
                        }
                    }
                }
            }
            nid::UNPACK_INFO => {
                if field.number()? != nid::FOLDER {
                    return Err(Error::Damaged(
                        "the 7z unpack info does not start with a folder".to_string(),
                    ));
                }

                let count = field.number()?;
                if count > ITEM_LIMIT {
                    return Err(Error::Damaged("a 7z archive claims too many folders".to_string()));
                }

                if field.byte()? != 0 {
                    return Err(Error::Unsupported(
                        "a 7z archive whose folders live in another stream".to_string(),
                    ));
                }

                for _ in 0..count {
                    folders.push(parse_folder(field)?);
                }

                if field.number()? != nid::CODERS_UNPACK_SIZE {
                    return Err(Error::Damaged("the 7z unpack info has no unpack sizes".to_string()));
                }

                for folder in &mut folders {
                    folder.unpack_sizes = read_numbers(field, folder.coders.len())?;
                }

                loop {
                    match field.number()? {
                        nid::END => break,
                        nid::CRC => folder_crcs = read_digests(field, folders.len())?,
                        _ => {
                            return Err(Error::Damaged(
                                "unknown field in the 7z unpack info".to_string(),
                            ))
                        }
                    }
                }
            }
            nid::SUBSTREAMS_INFO => loop {
                match field.number()? {
                    nid::END => break,
                    nid::NUM_UNPACK_STREAM => {
                        let numbers = read_numbers(field, folders.len())?;
                        let mut total = 0u64;
                        for number in &numbers {
                            total = total.saturating_add(*number);
                        }
                        if total > ITEM_LIMIT {
                            return Err(Error::Damaged(
                                "a 7z archive claims more members than folders can hold".to_string(),
                            ));
                        }
                        counts = Some(numbers.into_iter().map(|number| number as usize).collect());
                    }
                    nid::SIZE => {
                        sizes = Some(read_substream_sizes(field, &folders, counts.as_deref())?);
                    }
                    nid::CRC => {
                        let needed = digest_count(&folders, counts.as_deref(), &folder_crcs);
                        digests = Some(read_digests(field, needed)?);
                    }
                    _ => {
                        return Err(Error::Damaged(
                            "unknown field in the 7z substream info".to_string(),
                        ))
                    }
                }
            },
            _ => return Err(Error::Damaged("unknown field in the 7z streams info".to_string())),
        }
    }

    if folders.is_empty() {
        return Ok(Streams::default());
    }

    // Each folder has exactly one packed stream, and the folders are laid out in pack order.
    if pack_sizes.len() != folders.len() {
        return Err(Error::Damaged(
            "the 7z pack info does not describe every folder".to_string(),
        ));
    }

    let mut offset = base
        .checked_add(pack_position)
        .ok_or_else(|| Error::Damaged("a 7z pack position overflows".to_string()))?;

    for (index, folder) in folders.iter_mut().enumerate() {
        folder.offset = offset;
        folder.packed_size = pack_sizes[index];
        folder.crc = folder_crcs.get(index).copied().flatten();
        offset = offset
            .checked_add(pack_sizes[index])
            .ok_or_else(|| Error::Damaged("a 7z pack position overflows".to_string()))?;
    }

    let mut assigned = Vec::with_capacity(folders.len());
    for (index, folder) in folders.iter().enumerate() {
        let count = counts.as_deref().and_then(|list| list.get(index)).copied().unwrap_or(1);
        let folder_sizes = match &sizes {
            Some(list) => list.get(index).cloned().unwrap_or_default(),
            None if count <= 1 => vec![folder.unpack_size(); count],
            None => {
                return Err(Error::Damaged(
                    "a 7z folder holds several members but the header does not say how big they are"
                        .to_string(),
                ))
            }
        };

        if folder_sizes.len() != count {
            return Err(Error::Damaged(
                "the 7z substream sizes do not add up".to_string(),
            ));
        }

        // A folder CRC covers its member when that member is the whole folder; the rest come from
        // the substream digests, in folder order.
        let covered = count == 1 && folder.crc.is_some();
        let mut members = Vec::with_capacity(count);
        let mut cursors = Vec::with_capacity(count);
        for size in folder_sizes {
            members.push(Substream { size, crc: None });
            cursors.push(covered);
        }
        assigned.push((members, cursors));
    }

    let values = digests.unwrap_or_default();
    let mut next = 0usize;
    for (index, (members, covered)) in assigned.iter_mut().enumerate() {
        let folder_crc = folders[index].crc;
        for (member, is_covered) in members.iter_mut().zip(covered.iter()) {
            if *is_covered {
                member.crc = folder_crc;
            } else {
                member.crc = values.get(next).copied().flatten();
                next += 1;
            }
        }
        folders[index].substreams = std::mem::take(members);
    }

    Ok(Streams { folders })
}

/// How many substream digests the header stores: one for every member a folder CRC does not cover.
fn digest_count(folders: &[Folder], counts: Option<&[usize]>, folder_crcs: &[Option<u32>]) -> usize {
    (0..folders.len())
        .map(|index| {
            let count = counts.and_then(|list| list.get(index)).copied().unwrap_or(1);
            if count != 1 || folder_crcs.get(index).copied().flatten().is_none() {
                count
            } else {
                0
            }
        })
        .sum()
}

/// Reads the member sizes of every folder: all but the last are stored, the last is the remainder.
fn read_substream_sizes(
    field: &mut Bytes,
    folders: &[Folder],
    counts: Option<&[usize]>,
) -> Result<Vec<Vec<u64>>> {
    let mut all = Vec::with_capacity(folders.len());

    for (index, folder) in folders.iter().enumerate() {
        let count = counts.and_then(|list| list.get(index)).copied().unwrap_or(1);
        if count == 0 {
            all.push(Vec::new());
            continue;
        }

        let mut sizes = Vec::with_capacity(count);
        let mut sum = 0u64;
        for _ in 1..count {
            let size = field.number()?;
            sum = sum
                .checked_add(size)
                .ok_or_else(|| Error::Damaged("the 7z member sizes overflow".to_string()))?;
            sizes.push(size);
        }

        let unpack = folder.unpack_size();
        if unpack < sum {
            return Err(Error::Damaged(
                "the 7z member sizes exceed their folder".to_string(),
            ));
        }
        sizes.push(unpack - sum);
        all.push(sizes);
    }

    Ok(all)
}

/// The FilesInfo section: names, which entries have no data, times and attributes.
#[derive(Default)]
struct FileList {
    names: Vec<String>,
    empty_stream: Vec<bool>,
    empty_file: Vec<bool>,
    modified: Vec<Option<i64>>,
    created: Vec<Option<i64>>,
    attributes: Vec<Option<u32>>,
}

fn parse_files(field: &mut Bytes) -> Result<FileList> {
    let count = field.number()?;
    if count > ITEM_LIMIT {
        return Err(Error::Damaged("a 7z archive claims too many files".to_string()));
    }
    let count = count as usize;

    let mut list = FileList::default();
    let mut empty_count = 0usize;

    loop {
        let id = field.number()?;
        if id == nid::END {
            break;
        }

        let size = field.number()?;
        if size > HEADER_LIMIT {
            return Err(Error::Damaged(
                "a 7z file property claims to be huge".to_string(),
            ));
        }
        let data = field.bytes(size as usize)?;
        let mut property = Bytes::new(data);

        match id {
            nid::NAME => list.names = read_names(&mut property, count)?,
            nid::EMPTY_STREAM => {
                list.empty_stream = read_bits(&mut property, count)?;
                empty_count = list.empty_stream.iter().filter(|flag| **flag).count();
            }
            nid::EMPTY_FILE => list.empty_file = read_bits(&mut property, empty_count)?,
            nid::MTIME => list.modified = read_times(&mut property, count)?,
            nid::CTIME => list.created = read_times(&mut property, count)?,
            nid::ATTRIBUTES => list.attributes = read_attributes(&mut property, count)?,
            // Anti files, creation and access times, start positions and padding change nothing this
            // engine reports, and each property's size is enough to step over it.
            _ => {}
        }
    }

    if list.names.len() != count {
        return Err(Error::Damaged("the 7z header has no names for its files".to_string()));
    }

    Ok(list)
}

fn read_names(field: &mut Bytes, count: usize) -> Result<Vec<String>> {
    if field.byte()? != 0 {
        return Err(Error::Unsupported(
            "a 7z archive whose names live in another stream".to_string(),
        ));
    }

    let mut names = Vec::with_capacity(count.min(1 << 16));
    for _ in 0..count {
        let mut units = Vec::new();
        loop {
            let unit = field.u16_le()?;
            if unit == 0 {
                break;
            }
            units.push(unit);
        }
        names.push(String::from_utf16_lossy(&units));
    }

    Ok(names)
}

fn read_times(field: &mut Bytes, count: usize) -> Result<Vec<Option<i64>>> {
    let all = field.byte()?;
    let defined = if all != 0 {
        vec![true; count]
    } else {
        read_bits(field, count)?
    };

    if field.byte()? != 0 {
        return Err(Error::Unsupported(
            "a 7z archive whose times live in another stream".to_string(),
        ));
    }

    let mut times = Vec::with_capacity(count);
    for flag in defined {
        times.push(if flag { Some(from_filetime(field.u64_le()?)) } else { None });
    }
    Ok(times)
}

fn read_attributes(field: &mut Bytes, count: usize) -> Result<Vec<Option<u32>>> {
    let all = field.byte()?;
    let defined = if all != 0 {
        vec![true; count]
    } else {
        read_bits(field, count)?
    };

    if field.byte()? != 0 {
        return Err(Error::Unsupported(
            "a 7z archive whose attributes live in another stream".to_string(),
        ));
    }

    let mut attributes = Vec::with_capacity(count);
    for flag in defined {
        attributes.push(if flag { Some(field.u32_le()?) } else { None });
    }
    Ok(attributes)
}

/// Skips the archive properties, which are a name and a sized blob each.
fn skip_properties(field: &mut Bytes) -> Result<()> {
    loop {
        if field.number()? == nid::END {
            return Ok(());
        }

        let size = field.number()?;
        if size > HEADER_LIMIT {
            return Err(Error::Damaged(
                "a 7z archive property claims to be huge".to_string(),
            ));
        }
        field.skip(size as usize)?;
    }
}

/// One member's place in the archive: which folder holds it, and where inside that folder it starts.
#[derive(Clone, Copy, Debug)]
struct Member {
    folder: usize,
    offset: u64,
    size: u64,
    crc: Option<u32>,
}

/// Turns the header's file list and folders into the index the window sees, and the place each
/// member's bytes live.
fn assemble(files: &FileList, streams: &Streams) -> Result<(Vec<Entry>, Vec<Option<Member>>)> {
    let empty_stream = files.empty_stream.iter().filter(|flag| **flag).count();
    let with_stream = files.names.len().saturating_sub(empty_stream);
    let described: usize = streams.folders.iter().map(|folder| folder.substreams.len()).sum();

    if with_stream != described {
        return Err(Error::Damaged(format!(
            "the 7z header names {with_stream} members but describes {described}"
        )));
    }

    let mut entries = Vec::with_capacity(files.names.len());
    let mut members = Vec::with_capacity(files.names.len());
    let mut folder_index = 0usize;
    let mut substream_index = 0usize;
    let mut offset_in_folder = 0u64;
    let mut empty_index = 0usize;

    for (index, name) in files.names.iter().enumerate() {
        let empty = files.empty_stream.get(index).copied().unwrap_or(false);

        if empty {
            let is_file = files.empty_file.get(empty_index).copied().unwrap_or(false);
            empty_index += 1;

            entries.push(Entry {
                index,
                name: name.replace('\\', "/"),
                is_directory: !is_file,
                size: 0,
                compressed: 0,
                crc32: 0,
                method: Method::Store,
                encrypted: false,
                modified: time_of(files, index),
                attributes: files.attributes.get(index).copied().flatten().unwrap_or(0),
            });
            members.push(None);
            continue;
        }

        while folder_index < streams.folders.len()
            && substream_index >= streams.folders[folder_index].substreams.len()
        {
            folder_index += 1;
            substream_index = 0;
            offset_in_folder = 0;
        }

        let folder = streams.folders.get(folder_index).ok_or_else(|| {
            Error::Damaged("the 7z header describes more members than folders".to_string())
        })?;
        let substream = folder.substreams.get(substream_index).ok_or_else(|| {
            Error::Damaged("the 7z header describes more members than substreams".to_string())
        })?;

        let single = folder.substreams.len() == 1;
        entries.push(Entry {
            index,
            name: name.replace('\\', "/"),
            is_directory: false,
            size: substream.size,
            compressed: if single { folder.packed_size } else { 0 },
            crc32: substream.crc.unwrap_or(0),
            method: folder.method(),
            encrypted: folder.encrypted(),
            modified: time_of(files, index),
            attributes: files.attributes.get(index).copied().flatten().unwrap_or(0),
        });

        members.push(Some(Member {
            folder: folder_index,
            offset: offset_in_folder,
            size: substream.size,
            crc: substream.crc,
        }));

        offset_in_folder += substream.size;
        substream_index += 1;
    }

    Ok((entries, members))
}

/// The time the window should show: the modification time, and the creation time for an archive that
/// stores only that. Access times are read past, because an index has nowhere to put them.
fn time_of(files: &FileList, index: usize) -> Option<i64> {
    files
        .modified
        .get(index)
        .copied()
        .flatten()
        .or_else(|| files.created.get(index).copied().flatten())
}

/// A Windows file time (100 ns steps from 1601) as Unix milliseconds.
fn from_filetime(value: u64) -> i64 {
    (value / 10_000) as i64 - 11_644_473_600_000
}

/// Unix milliseconds as a Windows file time.
fn to_filetime(value: i64) -> u64 {
    let milliseconds = i128::from(value) + 11_644_473_600_000i128;
    if milliseconds < 0 {
        return 0;
    }
    (milliseconds * 10_000).min(i128::from(u64::MAX)) as u64
}

/// An opened 7z archive.
pub struct SevenZipArchive {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Option<Member>>,
    folders: Vec<Folder>,
    password: Option<String>,
    /// Recently decoded folders, bounded by count and bytes, so solid members and ranges reuse them.
    cache: FolderCache,
    /// A large solid folder decoded from its start and left part-way through, so members read in
    /// order do not decode the bytes before them again.
    cursor: Option<FolderCursor>,
    /// Reused read buffer for streaming extraction.
    scratch: Vec<u8>,
    /// The last AES key derived for a salt and round count, since 7z folders usually share it.
    keys: AesKeyCache,
}

struct CachedFolder {
    index: usize,
    data: Vec<u8>,
}

#[derive(Default)]
struct FolderCache {
    entries: VecDeque<CachedFolder>,
    bytes: usize,
}

impl FolderCache {
    fn contains(&self, index: usize) -> bool {
        self.entries.iter().any(|entry| entry.index == index)
    }

    /// Hands back a cached folder and marks it most recently used.
    fn get(&mut self, index: usize) -> Option<&[u8]> {
        let position = self.entries.iter().position(|entry| entry.index == index)?;
        if position + 1 != self.entries.len() {
            let entry = self.entries.remove(position)?;
            self.entries.push_back(entry);
        }
        self.entries.back().map(|entry| entry.data.as_slice())
    }

    /// Adds a folder, dropping the least recently used ones until both bounds are respected.
    fn insert(&mut self, index: usize, data: Vec<u8>) {
        if data.len() > CACHE_MAX_BYTES {
            return;
        }

        if let Some(position) = self.entries.iter().position(|entry| entry.index == index) {
            if let Some(old) = self.entries.remove(position) {
                self.bytes = self.bytes.saturating_sub(old.data.len());
            }
        }

        while !self.entries.is_empty()
            && (self.entries.len() >= CACHE_MAX_FOLDERS
                || self.bytes.saturating_add(data.len()) > CACHE_MAX_BYTES)
        {
            if let Some(old) = self.entries.pop_front() {
                self.bytes = self.bytes.saturating_sub(old.data.len());
            }
        }

        self.bytes = self.bytes.saturating_add(data.len());
        self.entries.push_back(CachedFolder { index, data });
    }
}

struct FolderCursor {
    folder: usize,
    reader: codec::Reader,
    position: u64,
    /// Running folder checksum for the bytes the cursor has consumed, when the folder has one.
    folder_hasher: Option<crc32fast::Hasher>,
}

/// A streaming failure, kept distinct from an output write failure and from a decoder's own error
/// so the folder's damage and wrong-password rules still apply to exactly the right cases.
enum StreamStop {
    Read(io::Error),
    Write(io::Error),
    Failed(Error),
}

fn stop_error(folder: &Folder, stop: StreamStop, password_given: bool) -> Error {
    match stop {
        StreamStop::Read(error) => {
            let (error, explain) = classify_io_error(error);
            if explain {
                folder.explain(error, password_given)
            } else {
                error
            }
        }
        StreamStop::Write(error) => Error::Io(error),
        StreamStop::Failed(error) => error,
    }
}

fn member_crc_error(name: &str, encrypted: bool, password_given: bool) -> Error {
    if encrypted && password_given {
        Error::WrongPassword
    } else {
        Error::Damaged(format!(
            "{name} in this 7z archive does not match its checksum"
        ))
    }
}

fn member_bounds(member: Member, len: u64) -> Result<(usize, usize)> {
    let start = usize::try_from(member.offset).map_err(|_| {
        Error::Damaged("a 7z member starts past the end of its folder".to_string())
    })?;
    let length = usize::try_from(member.size).map_err(|_| {
        Error::Damaged("a 7z member is larger than this machine can address".to_string())
    })?;
    let end = start.checked_add(length).ok_or_else(|| {
        Error::Damaged("a 7z member runs past the end of its folder".to_string())
    })?;
    let available = usize::try_from(len).map_err(|_| {
        Error::Damaged("a 7z folder is larger than this machine can address".to_string())
    })?;
    if end > available {
        return Err(Error::Damaged(
            "a 7z member runs past the end of its folder".to_string(),
        ));
    }
    Ok((start, end))
}

fn member_slice<'a>(data: &'a [u8], member: &Member) -> Result<&'a [u8]> {
    let (start, end) = member_bounds(*member, data.len() as u64)?;
    data.get(start..end).ok_or_else(|| {
        Error::Damaged("a 7z member runs past the end of its folder".to_string())
    })
}

/// Hands over bytes already in hand in streaming-sized pieces so a progress reporter still sees
/// a large cached member advance before it is finished.
fn write_chunked(out: &mut dyn Write, data: &[u8]) -> Result<()> {
    for chunk in data.chunks(STREAM_BUFFER) {
        out.write_all(chunk)?;
    }
    Ok(())
}

struct FolderWindow {
    folder_crc: Option<u32>,
    window_crc: Option<u32>,
}

/// Streams a whole folder output, handing `[window_start, window_end)` to `out` as it arrives and
/// hashing only what the caller needs: the folder checksum covers the whole stream, and the member
/// checksum covers the member's slice, never both passes over the same whole substream.
fn stream_folder_window(
    reader: &mut codec::Reader,
    window_start: u64,
    window_end: u64,
    folder_size: u64,
    track_folder_crc: bool,
    track_window_crc: bool,
    mut collect: Option<&mut Vec<u8>>,
    scratch: &mut [u8],
    out: &mut dyn Write,
) -> std::result::Result<FolderWindow, StreamStop> {
    let mut folder_hasher = crc32fast::Hasher::new();
    let mut window_hasher = crc32fast::Hasher::new();
    let mut position = 0u64;

    loop {
        let read = read_some(reader.as_mut(), scratch).map_err(StreamStop::Read)?;
        if read == 0 {
            break;
        }
        let chunk = &scratch[..read];
        if track_folder_crc {
            folder_hasher.update(chunk);
        }
        if let Some(buffer) = collect.as_mut() {
            buffer.extend_from_slice(chunk);
        }

        let chunk_start = position;
        let chunk_end = position.saturating_add(read as u64);
        let from = chunk_start.max(window_start);
        let to = chunk_end.min(window_end);
        if from < to {
            let start = (from - chunk_start) as usize;
            let end = (to - chunk_start) as usize;
            let slice = &chunk[start..end];
            if track_window_crc {
                window_hasher.update(slice);
            }
            out.write_all(slice).map_err(StreamStop::Write)?;
        }
        position = chunk_end;
    }

    if position != folder_size {
        return Err(StreamStop::Read(damage_error(format!(
            "a 7z coder produced {} bytes where {folder_size} were declared",
            position
        ))));
    }

    Ok(FolderWindow {
        folder_crc: track_folder_crc.then(|| folder_hasher.finalize()),
        window_crc: track_window_crc.then(|| window_hasher.finalize()),
    })
}

/// Consumes one member from a cursor part-way through a folder, stopping at the member's end so a
/// large solid folder does not have to be decoded into memory or all the way through for an early
/// member. Returns the member's checksum and advances the cursor.
fn stream_member_cursor(
    reader: &mut codec::Reader,
    position: &mut u64,
    member: Member,
    track_crc: bool,
    mut folder_hasher: Option<&mut crc32fast::Hasher>,
    scratch: &mut [u8],
    out: &mut dyn Write,
) -> std::result::Result<u32, StreamStop> {
    let mut current = *position;
    let mut skip = member.offset.checked_sub(current).ok_or_else(|| {
        StreamStop::Failed(Error::Damaged(
            "a 7z member starts before its folder cursor".to_string(),
        ))
    })?;

    while skip > 0 {
        let want = scratch
            .len()
            .min(usize::try_from(skip).unwrap_or(usize::MAX));
        let read = read_some(reader.as_mut(), &mut scratch[..want]).map_err(StreamStop::Read)?;
        if read == 0 {
            return Err(StreamStop::Failed(Error::Damaged(
                "a 7z member runs past the end of its folder".to_string(),
            )));
        }
        if let Some(hasher) = folder_hasher.as_deref_mut() {
            hasher.update(&scratch[..read]);
        }
        skip -= read as u64;
        current += read as u64;
    }

    let mut remaining = member.size;
    let mut hasher = crc32fast::Hasher::new();
    while remaining > 0 {
        let want = scratch
            .len()
            .min(usize::try_from(remaining).unwrap_or(usize::MAX));
        let read = read_some(reader.as_mut(), &mut scratch[..want]).map_err(StreamStop::Read)?;
        if read == 0 {
            return Err(StreamStop::Failed(Error::Damaged(
                "a 7z member runs past the end of its folder".to_string(),
            )));
        }
        let chunk = &scratch[..read];
        if let Some(hasher) = folder_hasher.as_deref_mut() {
            hasher.update(chunk);
        }
        if track_crc {
            hasher.update(chunk);
        }
        out.write_all(chunk).map_err(StreamStop::Write)?;
        remaining -= read as u64;
        current += read as u64;
    }

    *position = current;
    Ok(hasher.finalize())
}

/// Streams just one range out of a large folder that carries no folder checksum, stopping once the
/// last requested byte has been handed over.
fn stream_range_prefix(
    reader: &mut codec::Reader,
    skip: u64,
    take: u64,
    scratch: &mut [u8],
    out: &mut dyn Write,
) -> std::result::Result<(), StreamStop> {
    let mut skipping = skip;
    while skipping > 0 {
        let want = scratch
            .len()
            .min(usize::try_from(skipping).unwrap_or(usize::MAX));
        let read = read_some(reader.as_mut(), &mut scratch[..want]).map_err(StreamStop::Read)?;
        if read == 0 {
            return Err(StreamStop::Failed(Error::Damaged(
                "a 7z member runs past the end of its folder".to_string(),
            )));
        }
        skipping -= read as u64;
    }

    let mut remaining = take;
    while remaining > 0 {
        let want = scratch
            .len()
            .min(usize::try_from(remaining).unwrap_or(usize::MAX));
        let read = read_some(reader.as_mut(), &mut scratch[..want]).map_err(StreamStop::Read)?;
        if read == 0 {
            return Err(StreamStop::Failed(Error::Damaged(
                "a 7z member runs past the end of its folder".to_string(),
            )));
        }
        out.write_all(&scratch[..read]).map_err(StreamStop::Write)?;
        remaining -= read as u64;
    }
    Ok(())
}

impl SevenZipArchive {
    fn folder_ref(&self, index: usize) -> Result<&Folder> {
        self.folders.get(index).ok_or_else(|| {
            Error::Damaged("a 7z member names a folder that is not there".to_string())
        })
    }

    /// Opens the folder's decoder chain without materialising it, or answers `None` for a folder
    /// whose coder graph is not a simple chain, which keeps the old walk as its fallback.
    fn open_stream(&mut self, index: usize) -> Result<Option<codec::Reader>> {
        let secret = self.password.as_deref().map(password_bytes);
        let folder = self.folders.get(index).ok_or_else(|| {
            Error::Damaged("a 7z member names a folder that is not there".to_string())
        })?;
        open_folder_stream(folder, &mut self.file, secret.as_deref(), &mut self.keys)
    }

    fn extract_cached(
        &mut self,
        member: Member,
        covered: bool,
        encrypted: bool,
        password_given: bool,
        name: &str,
        out: &mut dyn Write,
    ) -> Result<()> {
        let data = self.cache.get(member.folder).ok_or_else(|| {
            Error::Damaged("a 7z member names a folder that is not there".to_string())
        })?;
        let slice = member_slice(data, &member)?;
        if let Some(expected) = member.crc {
            if !covered && crc32fast::hash(slice) != expected {
                return Err(member_crc_error(name, encrypted, password_given));
            }
        }
        write_chunked(out, slice)
    }

    fn extract_fallback(
        &mut self,
        member: Member,
        covered: bool,
        encrypted: bool,
        password_given: bool,
        name: &str,
        out: &mut dyn Write,
    ) -> Result<()> {
        let folder = self.folder_ref(member.folder)?.clone();
        let packed = read_packed(&mut self.file, &folder)?;
        let secret = self.password.as_deref().map(password_bytes);
        let data = folder.decode(packed, secret.as_deref(), &mut self.keys)?;
        let slice = member_slice(&data, &member)?;
        if let Some(expected) = member.crc {
            if !covered && crc32fast::hash(slice) != expected {
                return Err(member_crc_error(name, encrypted, password_given));
            }
        }
        write_chunked(out, slice)?;
        if data.len() <= CACHE_MAX_BYTES {
            self.cache.insert(member.folder, data);
        }
        Ok(())
    }

    fn extract_range_fallback(
        &mut self,
        member: Member,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let folder = self.folder_ref(member.folder)?.clone();
        let packed = read_packed(&mut self.file, &folder)?;
        let secret = self.password.as_deref().map(password_bytes);
        let data = folder.decode(packed, secret.as_deref(), &mut self.keys)?;
        let slice = member_slice(&data, &member)?;
        let start = usize::try_from(offset).unwrap_or(usize::MAX).min(slice.len());
        let stop = start.saturating_add(len).min(slice.len());
        write_chunked(out, &slice[start..stop])?;
        if data.len() <= CACHE_MAX_BYTES {
            self.cache.insert(member.folder, data);
        }
        Ok(())
    }
}

/// Reads a folder's packed stream out of the file.
fn read_packed(file: &mut File, folder: &Folder) -> Result<Vec<u8>> {
    file.seek(SeekFrom::Start(folder.offset))?;

    let size = usize::try_from(folder.packed_size).map_err(|_| {
        Error::Damaged("a 7z packed stream is larger than this machine can address".to_string())
    })?;

    let mut buffer = Vec::with_capacity(size.min(1 << 24));
    let read = (&mut *file).take(folder.packed_size).read_to_end(&mut buffer)?;

    if read != size {
        return Err(Error::Damaged(
            "a 7z packed stream runs past the end of the archive".to_string(),
        ));
    }

    Ok(buffer)
}

impl Archive for SevenZipArchive {
    fn format(&self) -> Format {
        Format::SevenZip
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        // An entry with no data of its own — a folder, or a file of zero length — is written as
        // nothing at all, which is what it is.
        let member = match self.members.get(index) {
            Some(Some(member)) => *member,
            Some(None) => return Ok(()),
            None => {
                return Err(Error::Damaged(format!(
                    "there is no member {index} in this archive"
                )))
            }
        };

        let folder = self.folder_ref(member.folder)?;
        let folder_size = folder.unpack_size();
        let folder_crc = folder.crc;
        let covered = folder_crc.is_some() && folder.substreams.len() == 1;
        let encrypted = folder.encrypted();
        let password_given = self.password.is_some();
        let name = self
            .entries
            .get(index)
            .map(|entry| entry.name.clone())
            .unwrap_or_default();

        if self.cache.contains(member.folder) {
            return self.extract_cached(member, covered, encrypted, password_given, &name, out);
        }

        let cacheable = folder_size <= CACHE_MAX_BYTES as u64;

        // A large solid folder is decoded through a resumable cursor, so members read in order
        // share one pass and memory stays bounded by the decoder state. An explicit folder
        // checksum is folded across the cursor's bytes and checked when the folder ends.
        if !cacheable {
            let resume = matches!(
                &self.cursor,
                Some(cursor) if cursor.folder == member.folder && cursor.position <= member.offset
            );
            let (mut reader, mut position, mut folder_hasher) = if resume {
                let cursor = self
                    .cursor
                    .take()
                    .expect("the matched folder cursor is still there");
                (cursor.reader, cursor.position, cursor.folder_hasher)
            } else {
                self.cursor = None;
                let Some(reader) = self.open_stream(member.folder)? else {
                    return self.extract_fallback(
                        member,
                        covered,
                        encrypted,
                        password_given,
                        &name,
                        out,
                    );
                };
                (reader, 0, folder_crc.map(|_| crc32fast::Hasher::new()))
            };

            let mut scratch = std::mem::take(&mut self.scratch);
            if scratch.len() < STREAM_BUFFER {
                scratch.resize(STREAM_BUFFER, 0);
            }
            let outcome = stream_member_cursor(
                &mut reader,
                &mut position,
                member,
                member.crc.is_some() && !covered,
                folder_hasher.as_mut(),
                &mut scratch,
                out,
            );
            self.scratch = scratch;

            let crc = match outcome {
                Ok(crc) => crc,
                Err(stop) => {
                    let folder = self.folder_ref(member.folder)?;
                    return Err(stop_error(folder, stop, password_given));
                }
            };

            if !covered {
                if let Some(expected) = member.crc {
                    if crc != expected {
                        return Err(member_crc_error(&name, encrypted, password_given));
                    }
                }
            }

            if position >= folder_size {
                if let (Some(expected), Some(hasher)) = (folder_crc, folder_hasher) {
                    if hasher.finalize() != expected {
                        let folder = self.folder_ref(member.folder)?;
                        return Err(folder.explain(
                            Error::Damaged("a 7z folder does not match its checksum".to_string()),
                            password_given,
                        ));
                    }
                }
                self.cursor = None;
            } else {
                self.cursor = Some(FolderCursor {
                    folder: member.folder,
                    reader,
                    position,
                    folder_hasher,
                });
            }
            return Ok(());
        }

        // Folders that fit the cache, and every folder that carries its own checksum, are decoded
        // in one pass: the member window is written as it arrives and the folder is cached when it
        // fits, while the output still streams to the caller instead of waiting for the whole block.
        let Some(mut reader) = self.open_stream(member.folder)? else {
            return self.extract_fallback(member, covered, encrypted, password_given, &name, out);
        };

        let track_member_crc = member.crc.is_some() && !covered;
        let mut collected = if cacheable {
            Vec::with_capacity(folder_size as usize)
        } else {
            Vec::new()
        };
        let window_end = member.offset.saturating_add(member.size);
        let mut scratch = std::mem::take(&mut self.scratch);
        if scratch.len() < STREAM_BUFFER {
            scratch.resize(STREAM_BUFFER, 0);
        }
        let outcome = stream_folder_window(
            &mut reader,
            member.offset,
            window_end,
            folder_size,
            folder_crc.is_some(),
            track_member_crc,
            cacheable.then_some(&mut collected),
            &mut scratch,
            out,
        );
        self.scratch = scratch;

        let window = match outcome {
            Ok(window) => window,
            Err(stop) => {
                let folder = self.folder_ref(member.folder)?;
                return Err(stop_error(folder, stop, password_given));
            }
        };

        if let Some(expected) = folder_crc {
            if window.folder_crc != Some(expected) {
                let folder = self.folder_ref(member.folder)?;
                return Err(folder.explain(
                    Error::Damaged("a 7z folder does not match its checksum".to_string()),
                    password_given,
                ));
            }
        }

        if cacheable {
            self.cache.insert(member.folder, collected);
        }

        member_bounds(member, folder_size)?;

        if !covered {
            if let Some(expected) = member.crc {
                if window.window_crc != Some(expected) {
                    return Err(member_crc_error(&name, encrypted, password_given));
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
        let member = match self.members.get(index) {
            Some(Some(member)) => *member,
            Some(None) => return Ok(()),
            None => {
                return Err(Error::Damaged(format!(
                    "there is no member {index} in this archive"
                )))
            }
        };

        let folder = self.folder_ref(member.folder)?;
        let folder_size = folder.unpack_size();
        let folder_crc = folder.crc;
        let password_given = self.password.is_some();

        // A solid block can only be entered at its start; a member that begins at the start of its
        // folder can then be read from any offset, because the folder is decoded in full either way.
        let cached = self.cache.contains(member.folder);
        if !cached && member.offset > 0 {
            return Err(Error::Unsupported(
                "this 7z member starts in the middle of a solid block".to_string(),
            ));
        }

        if cached {
            let data = self.cache.get(member.folder).ok_or_else(|| {
                Error::Damaged("a 7z member names a folder that is not there".to_string())
            })?;
            let slice = member_slice(data, &member)?;
            let start = usize::try_from(offset).unwrap_or(usize::MAX).min(slice.len());
            let stop = start.saturating_add(len).min(slice.len());
            return write_chunked(out, &slice[start..stop]);
        }

        let cacheable = folder_size <= CACHE_MAX_BYTES as u64;

        // A large folder without a folder checksum only has to decode as far as the range's end.
        if folder_crc.is_none() && !cacheable {
            let Some(mut reader) = self.open_stream(member.folder)? else {
                return self.extract_range_fallback(member, offset, len, out);
            };
            member_bounds(member, folder_size)?;
            let member_len = usize::try_from(member.size).unwrap_or(usize::MAX);
            let start = usize::try_from(offset)
                .unwrap_or(usize::MAX)
                .min(member_len);
            let stop = start.saturating_add(len).min(member_len);
            let abs_start = member.offset.saturating_add(start as u64);
            let take = stop.saturating_sub(start) as u64;

            let mut scratch = std::mem::take(&mut self.scratch);
            if scratch.len() < STREAM_BUFFER {
                scratch.resize(STREAM_BUFFER, 0);
            }
            let outcome = stream_range_prefix(&mut reader, abs_start, take, &mut scratch, out);
            self.scratch = scratch;
            return match outcome {
                Ok(()) => Ok(()),
                Err(stop) => {
                    let folder = self.folder_ref(member.folder)?;
                    Err(stop_error(folder, stop, password_given))
                }
            };
        }

        let Some(mut reader) = self.open_stream(member.folder)? else {
            return self.extract_range_fallback(member, offset, len, out);
        };

        let member_len = usize::try_from(member.size).unwrap_or(usize::MAX);
        let start = usize::try_from(offset)
            .unwrap_or(usize::MAX)
            .min(member_len);
        let stop = start.saturating_add(len).min(member_len);
        let abs_start = member.offset.saturating_add(start as u64);
        let abs_end = member.offset.saturating_add(stop as u64);
        let mut collected = if cacheable {
            Vec::with_capacity(folder_size as usize)
        } else {
            Vec::new()
        };
        let mut scratch = std::mem::take(&mut self.scratch);
        if scratch.len() < STREAM_BUFFER {
            scratch.resize(STREAM_BUFFER, 0);
        }
        let outcome = stream_folder_window(
            &mut reader,
            abs_start,
            abs_end,
            folder_size,
            folder_crc.is_some(),
            false,
            cacheable.then_some(&mut collected),
            &mut scratch,
            out,
        );
        self.scratch = scratch;

        let window = match outcome {
            Ok(window) => window,
            Err(stop) => {
                let folder = self.folder_ref(member.folder)?;
                return Err(stop_error(folder, stop, password_given));
            }
        };

        if let Some(expected) = folder_crc {
            if window.folder_crc != Some(expected) {
                let folder = self.folder_ref(member.folder)?;
                return Err(folder.explain(
                    Error::Damaged("a 7z folder does not match its checksum".to_string()),
                    password_given,
                ));
            }
        }

        if cacheable {
            self.cache.insert(member.folder, collected);
        }

        member_bounds(member, folder_size)?;

        Ok(())
    }
}

/// Reads the signature header: where the next header is, how big it is, and its checksum.
fn read_signature(file: &mut File) -> Result<(u64, u64, u32)> {
    let mut header = [0u8; SIGNATURE_HEADER];
    file.read_exact(&mut header)
        .map_err(|_| Error::Damaged("the file is too short to be a 7z archive".to_string()))?;

    if header[..6] != SIGNATURE {
        return Err(Error::Damaged("the file is not a 7z archive".to_string()));
    }

    if header[6] != 0 {
        return Err(Error::Unsupported(format!(
            "a 7z archive of version {}.{}",
            header[6], header[7]
        )));
    }

    let start = u32::from_le_bytes([header[8], header[9], header[10], header[11]]);
    if crc32fast::hash(&header[12..32]) != start {
        return Err(Error::Damaged(
            "the 7z signature header does not match its checksum".to_string(),
        ));
    }

    let offset = u64::from_le_bytes(header[12..20].try_into().expect("eight bytes"));
    let size = u64::from_le_bytes(header[20..28].try_into().expect("eight bytes"));
    let crc = u32::from_le_bytes(header[28..32].try_into().expect("four bytes"));

    if size > HEADER_LIMIT {
        return Err(Error::Damaged("the 7z header claims to be huge".to_string()));
    }

    Ok((offset, size, crc))
}

/// Reads the next header, which sits after the packed data.
fn read_next_header(file: &mut File, offset: u64, size: u64) -> Result<Vec<u8>> {
    file.seek(SeekFrom::Start(SIGNATURE_HEADER as u64 + offset))?;

    let mut header = Vec::with_capacity(size.min(1 << 20) as usize);
    let read = (&mut *file).take(size).read_to_end(&mut header)?;
    if read as u64 != size {
        return Err(Error::Damaged(
            "the 7z header runs past the end of the archive".to_string(),
        ));
    }

    Ok(header)
}

/// Parses a header, decoding it first when the writer stored it compressed.
fn parse_header(
    file: &mut File,
    data: &[u8],
    password: Option<&[u8]>,
    keys: &mut AesKeyCache,
    depth: usize,
) -> Result<(FileList, Streams)> {
    if depth > 2 {
        return Err(Error::Damaged("the 7z headers are nested too deeply".to_string()));
    }

    let mut field = Bytes::new(data);
    match field.number()? {
        nid::HEADER => parse_body(&mut field),
        nid::ENCODED_HEADER => {
            let streams = parse_streams(&mut field, SIGNATURE_HEADER as u64)?;
            let folder = streams
                .folders
                .first()
                .ok_or_else(|| {
                    Error::Damaged("the 7z header stream has no folder".to_string())
                })?
                .clone();

            let packed = read_packed(file, &folder)?;
            let decoded = folder.decode(packed, password, keys)?;
            parse_header(file, &decoded, password, keys, depth + 1)
        }
        _ => Err(Error::Damaged(
            "the 7z header does not start with a header marker".to_string(),
        )),
    }
}

fn parse_body(field: &mut Bytes) -> Result<(FileList, Streams)> {
    let mut files = FileList::default();
    let mut streams = Streams::default();

    loop {
        match field.number()? {
            nid::END => break,
            nid::ARCHIVE_PROPERTIES => skip_properties(field)?,
            nid::ADDITIONAL_STREAMS => {
                return Err(Error::Unsupported("a 7z archive with additional streams".to_string()))
            }
            nid::MAIN_STREAMS => streams = parse_streams(field, SIGNATURE_HEADER as u64)?,
            nid::FILES_INFO => files = parse_files(field)?,
            _ => return Err(Error::Damaged("unknown section in the 7z header".to_string())),
        }
    }

    Ok((files, streams))
}

/// Skips the FilesInfo section without decoding names, times or attributes: whether a member is
/// encrypted is decided by the streams' coders.
fn skip_files(field: &mut Bytes) -> Result<()> {
    let count = field.number()?;
    if count > ITEM_LIMIT {
        return Err(Error::Damaged(
            "a 7z archive claims too many files".to_string(),
        ));
    }

    loop {
        let id = field.number()?;
        if id == nid::END {
            break;
        }

        let size = field.number()?;
        if size > HEADER_LIMIT {
            return Err(Error::Damaged(
                "a 7z file property claims to be huge".to_string(),
            ));
        }
        field.skip(size as usize)?;
    }

    Ok(())
}

/// Whether a header stores any stream through the AES coder, decoding an encoded header first.
fn header_encrypted(
    file: &mut File,
    data: &[u8],
    password: Option<&[u8]>,
    keys: &mut AesKeyCache,
    depth: usize,
) -> Result<bool> {
    if depth > 2 {
        return Err(Error::Damaged(
            "the 7z headers are nested too deeply".to_string(),
        ));
    }

    let mut field = Bytes::new(data);
    match field.number()? {
        nid::HEADER => loop {
            match field.number()? {
                nid::END => return Ok(false),
                nid::ARCHIVE_PROPERTIES => skip_properties(&mut field)?,
                nid::ADDITIONAL_STREAMS => {
                    return Err(Error::Unsupported(
                        "a 7z archive with additional streams".to_string(),
                    ))
                }
                nid::MAIN_STREAMS => {
                    let streams = parse_streams(&mut field, SIGNATURE_HEADER as u64)?;
                    if streams.folders.iter().any(Folder::encrypted) {
                        return Ok(true);
                    }
                }
                nid::FILES_INFO => skip_files(&mut field)?,
                _ => {
                    return Err(Error::Damaged(
                        "unknown section in the 7z header".to_string(),
                    ))
                }
            }
        },
        nid::ENCODED_HEADER => {
            let streams = parse_streams(&mut field, SIGNATURE_HEADER as u64)?;
            let folder = streams
                .folders
                .first()
                .ok_or_else(|| {
                    Error::Damaged("the 7z header stream has no folder".to_string())
                })?
                .clone();

            // An encrypted header is protected wherever its AES coder sits in the chain.
            if folder.encrypted() {
                return Ok(true);
            }

            let packed = read_packed(file, &folder)?;
            let decoded = folder.decode(packed, password, keys)?;
            header_encrypted(file, &decoded, password, keys, depth + 1)
        }
        _ => Err(Error::Damaged(
            "the 7z header does not start with a header marker".to_string(),
        )),
    }
}

/// Whether the archive needs a password, from its header alone without building the file index.
pub fn probe_encryption(path: &Path, options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let (offset, size, crc) = read_signature(&mut file)?;

    if size == 0 {
        if offset != 0 || crc != 0 {
            return Err(Error::Damaged(
                "the 7z signature header points at a header that is not there".to_string(),
            ));
        }
        return Ok(false);
    }

    let header = read_next_header(&mut file, offset, size)?;
    if crc32fast::hash(&header) != crc {
        return Err(Error::Damaged(
            "the 7z header does not match its checksum".to_string(),
        ));
    }

    let password = options.password;
    let secret = password.as_deref().map(password_bytes);
    let mut keys = AesKeyCache::default();
    header_encrypted(&mut file, &header, secret.as_deref(), &mut keys, 0)
}

/// Opens a 7z archive.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let (offset, size, crc) = read_signature(&mut file)?;
    let password = options.password;

    let mut keys = AesKeyCache::default();

    let (files, streams) = if size == 0 {
        if offset != 0 || crc != 0 {
            return Err(Error::Damaged(
                "the 7z signature header points at a header that is not there".to_string(),
            ));
        }
        (FileList::default(), Streams::default())
    } else {
        let header = read_next_header(&mut file, offset, size)?;
        if crc32fast::hash(&header) != crc {
            return Err(Error::Damaged(
                "the 7z header does not match its checksum".to_string(),
            ));
        }

        let secret = password.as_deref().map(password_bytes);
        parse_header(&mut file, &header, secret.as_deref(), &mut keys, 0)?
    };

    let (entries, members) = assemble(&files, &streams)?;

    Ok(Box::new(SevenZipArchive {
        file,
        entries,
        members,
        folders: streams.folders,
        password,
        cache: FolderCache::default(),
        cursor: None,
        scratch: vec![0u8; STREAM_BUFFER],
        keys,
    }))
}

// ---------------------------------------------------------------------------------------------
// AES-256, as 7-Zip defines it
// ---------------------------------------------------------------------------------------------

type Aes256CbcDecrypt = cbc::Decryptor<aes::Aes256>;
type Aes256CbcEncrypt = cbc::Encryptor<aes::Aes256>;

/// The bytes 7-Zip hashes for a password: the wide string, not its UTF-8 form, which is why an
/// ASCII password is twice as long on the way into the key.
fn password_bytes(password: &str) -> Vec<u8> {
    password.encode_utf16().flat_map(u16::to_le_bytes).collect()
}

/// Splits the AES coder's properties into the key rounds, the salt and the initialisation vector.
fn aes_properties(props: &[u8]) -> Result<(u8, Vec<u8>, [u8; AES_BLOCK])> {
    let first = *props
        .first()
        .ok_or_else(|| Error::Damaged("a 7z AES coder has no properties".to_string()))?;
    let rounds = first & 0x3F;

    let mut salt = Vec::new();
    let mut iv = [0u8; AES_BLOCK];

    if first & 0xC0 == 0 {
        if props.len() != 1 {
            return Err(Error::Damaged(
                "a 7z AES coder has properties this reader cannot read".to_string(),
            ));
        }
        return Ok((rounds, salt, iv));
    }

    let second = *props
        .get(1)
        .ok_or_else(|| Error::Damaged("a 7z AES coder has half its properties".to_string()))?;

    let salt_size = usize::from(first >> 7 & 1) + usize::from(second >> 4);
    let iv_size = usize::from(first >> 6 & 1) + usize::from(second & 0x0F);

    if salt_size > AES_BLOCK || iv_size > AES_BLOCK || props.len() != 2 + salt_size + iv_size {
        return Err(Error::Damaged(
            "a 7z AES coder has properties this reader cannot read".to_string(),
        ));
    }

    salt.extend_from_slice(&props[2..2 + salt_size]);
    iv[..iv_size].copy_from_slice(&props[2 + salt_size..]);

    Ok((rounds, salt, iv))
}

/// The last derived 7z AES key, kept while the salt and round count stay the same. Default
/// archives carry no salt, so every folder would otherwise run the full SHA-256 chain again.
#[derive(Default)]
struct AesKeyCache {
    rounds: u8,
    salt: Vec<u8>,
    key: Option<[u8; 32]>,
}

impl AesKeyCache {
    fn derive(&mut self, password: &[u8], rounds: u8, salt: &[u8]) -> Result<[u8; 32]> {
        if let Some(key) = self.key {
            if self.rounds == rounds && self.salt == salt {
                return Ok(key);
            }
        }

        let key = aes_key(password, salt, rounds)?;
        self.rounds = rounds;
        self.salt = salt.to_vec();
        self.key = Some(key);
        Ok(key)
    }
}

/// The properties 7-Zip's writer produces: 2^19 rounds, no salt, a random initialisation vector.
fn aes_write_properties(iv: &[u8; AES_BLOCK]) -> Vec<u8> {
    let mut props = Vec::with_capacity(2 + AES_BLOCK);
    props.push(AES_ROUNDS | 0x40);
    props.push((AES_BLOCK - 1) as u8);
    props.extend_from_slice(iv);
    props
}

/// 7-Zip's key derivation: a SHA-256 chain over the salt, the password and a counter, one round per
/// key cycle. It is not PBKDF2 — the counter rides in the tail of the hashed block — so it has to be
/// spelled out rather than borrowed from a crate.
fn aes_key(password: &[u8], salt: &[u8], rounds: u8) -> Result<[u8; 32]> {
    let mut key = [0u8; 32];

    if rounds == 0x3F {
        // The "no rounds" form is the salt and password laid straight into the key.
        for (slot, byte) in key.iter_mut().zip(salt.iter().chain(password)) {
            *slot = *byte;
        }
        return Ok(key);
    }

    if rounds > AES_ROUNDS_LIMIT {
        return Err(Error::Unsupported(format!(
            "a 7z AES coder with 2^{rounds} key rounds"
        )));
    }

    let mut buffer = Vec::with_capacity(8 + salt.len() + password.len());
    buffer.extend_from_slice(salt);
    buffer.extend_from_slice(password);
    buffer.extend_from_slice(&[0u8; 8]);
    let counter = buffer.len() - 8;

    let mut hasher = Sha256::new();
    for round in 0..1u64 << rounds {
        hasher.update(&buffer);
        buffer[counter..].copy_from_slice(&round.wrapping_add(1).to_le_bytes());
    }

    Ok(hasher.finalize().into())
}

fn decrypt_aes(
    props: &[u8],
    input: Vec<u8>,
    password: Option<&[u8]>,
    keys: &mut AesKeyCache,
) -> Result<Vec<u8>> {
    let password = password.ok_or(Error::PasswordRequired)?;
    let (rounds, salt, iv) = aes_properties(props)?;
    let key = keys.derive(password, rounds, &salt)?;

    if !input.len().is_multiple_of(AES_BLOCK) {
        return Err(Error::Damaged(
            "a 7z AES stream is not a whole number of blocks".to_string(),
        ));
    }

    let mut cipher = Aes256CbcDecrypt::new_from_slices(&key, &iv)
        .map_err(|_| Error::Other("the AES key has the wrong length".to_string()))?;

    let mut output = input;
    let (blocks, _) = output.as_chunks_mut::<AES_BLOCK>();
    for block in blocks {
        cipher.decrypt_block(block.into());
    }

    Ok(output)
}

// ---------------------------------------------------------------------------------------------
// Writing
// ---------------------------------------------------------------------------------------------

/// One member as the writer remembers it.
struct WrittenFile {
    name: String,
    is_directory: bool,
    modified: Option<i64>,
    /// Absent for a directory or a file of zero length, which the format stores without a stream.
    folder: Option<usize>,
}

/// One folder as the writer remembers it: how big its parts are, and how to describe it.
struct WrittenFolder {
    pack_size: u64,
    /// The size of the stream the cipher encoded, which is what the folder unpacks to.
    inner_size: u64,
    unpack_size: u64,
    /// The members inside the block, as `(size, checksum)` in the order they were written.
    members: Vec<(u64, u32)>,
    iv: Option<[u8; AES_BLOCK]>,
}

impl WrittenFolder {
    /// The unpack size of each coder, in the order the folder lists them.
    fn coder_sizes(&self) -> Vec<u64> {
        match self.iv {
            Some(_) => vec![self.inner_size, self.unpack_size],
            None => vec![self.unpack_size],
        }
    }
}

/// A folder that is still receiving members. Its compressor stays open until the block ends, which is
/// the whole point: the members share one dictionary, so a second copy of a file costs almost nothing.
struct OpenFolder {
    /// The top-level entry this block belongs to.
    group: String,
    /// The index the folder takes once it is closed, fixed when it opened.
    index: usize,
    /// Where its bytes start, so the next folder can be placed after them.
    start: u64,
    stream: FolderStream,
    members: Vec<(u64, u32)>,
    unpack_size: u64,
    iv: Option<[u8; AES_BLOCK]>,
}

/// An archive being written.
pub struct SevenZipWriter {
    file: File,
    /// The AES key for the whole archive: 7-Zip's key derivation needs no salt, so only the vector
    /// differs per folder.
    key: Option<[u8; 32]>,
    level: u8,
    store: bool,
    /// Whether the header is written as an encrypted encoded stream rather than in plain text.
    encrypt_header: bool,
    /// Where the next folder's bytes go, counted from the start of the file.
    position: u64,
    files: Vec<WrittenFile>,
    folders: Vec<WrittenFolder>,
    /// The block being filled, if a group's members are still arriving.
    open: Option<OpenFolder>,
    /// Set when a member failed half way through: the bytes are already in the file, so the header
    /// could no longer describe them, and finishing would hand back a broken archive.
    half_written: bool,
}

/// Starts a 7z archive, leaving room for the signature header the writer fills in at the end.
pub fn create(path: &Path, options: CreateOptions) -> Result<Box<dyn ArchiveWriter>> {
    let key = match (&options.password, options.encryption) {
        (_, Encryption::None) => None,
        (Some(password), Encryption::Aes256) if !password.is_empty() => {
            Some(aes_key(&password_bytes(password), &[], AES_ROUNDS)?)
        }
        (_, Encryption::Aes256) => {
            return Err(Error::Other(
                "an encrypted 7z archive needs a password".to_string(),
            ))
        }
        _ => {
            return Err(Error::Unsupported(
                "7z archives can only be encrypted with AES-256".to_string(),
            ))
        }
    };

    if options.encrypt_header && key.is_none() {
        return Err(Error::Unsupported(
            "an encrypted 7z header needs AES-256 with a password".to_string(),
        ));
    }

    let mut file = File::create(path)?;
    file.write_all(&[0u8; SIGNATURE_HEADER])?;

    Ok(Box::new(SevenZipWriter {
        file,
        key,
        level: options.level.min(9),
        store: options.method == Method::Store,
        encrypt_header: options.encrypt_header,
        position: SIGNATURE_HEADER as u64,
        files: Vec::new(),
        folders: Vec::new(),
        open: None,
        half_written: false,
    }))
}

impl SevenZipWriter {
    /// Writes one member into the block of `group`, opening a new block when the top-level entry
    /// changes, and returns the folder the member ended up in.
    fn write_member(&mut self, group: &str, source: &mut dyn Read, size: u64) -> Result<usize> {
        if !self.open.as_ref().is_some_and(|open| open.group == group) {
            self.close_folder()?;
            self.open_folder(group)?;
        }

        let mut reader = CrcReader::new(source.take(size));
        let copied = {
            let open = self
                .open
                .as_mut()
                .ok_or_else(|| Error::Other("a 7z folder was not opened".to_string()))?;
            io::copy(&mut reader, &mut open.stream)
        };

        let read = reader.count();
        let crc = reader.finish();

        if let Err(error) = copied {
            self.half_written = true;
            return Err(Error::Io(error));
        }

        if read != size {
            self.half_written = true;
            return Err(Error::Other(format!(
                "{read} of the {size} bytes of a member were readable"
            )));
        }

        let open = self
            .open
            .as_mut()
            .ok_or_else(|| Error::Other("a 7z folder was not opened".to_string()))?;
        open.members.push((size, crc));
        open.unpack_size += size;

        Ok(open.index)
    }

    /// Starts a block for `group`. The compressor writes through its own handle on the archive, so it
    /// can outlive this call; the writer only has to remember where the block began.
    fn open_folder(&mut self, group: &str) -> Result<()> {
        let iv = self.key.map(|_| random_iv());
        let secret = match (self.key, iv) {
            (Some(key), Some(iv)) => Some((key, iv)),
            _ => None,
        };

        let mut handle = self.file.try_clone()?;
        handle.seek(SeekFrom::Start(self.position))?;
        let sink = FolderSink::new(handle, secret)?;

        let stream = if self.store {
            FolderStream::Stored(Box::new(sink))
        } else {
            FolderStream::Lzma2(Box::new(codec::lzma2::Stream::new(self.level, sink)))
        };

        self.open = Some(OpenFolder {
            group: group.to_string(),
            index: self.folders.len(),
            start: self.position,
            stream,
            members: Vec::new(),
            unpack_size: 0,
            iv,
        });

        Ok(())
    }

    /// Ends the open block: the compressor writes its end marker, the cipher pads its last block, and
    /// the folder is recorded with the sizes and checksums its members need.
    fn close_folder(&mut self) -> Result<()> {
        let Some(open) = self.open.take() else {
            return Ok(());
        };

        let (packed, inner) = match open.stream.finish() {
            Ok(counts) => counts,
            Err(error) => {
                self.half_written = true;
                return Err(error);
            }
        };

        self.position = open.start + packed;
        self.folders.push(WrittenFolder {
            pack_size: packed,
            inner_size: inner,
            unpack_size: open.unpack_size,
            members: open.members,
            iv: open.iv,
        });

        Ok(())
    }

    /// The archive's header: where every folder is, how to decode it, and what the members are.
    fn header(&self) -> Vec<u8> {
        let mut header = Builder::default();
        header.number(nid::HEADER);

        if !self.folders.is_empty() {
            header.number(nid::MAIN_STREAMS);

            header.number(nid::PACK_INFO);
            header.number(0);
            header.number(self.folders.len() as u64);
            header.number(nid::SIZE);
            for folder in &self.folders {
                header.number(folder.pack_size);
            }
            header.number(nid::END);

            header.number(nid::UNPACK_INFO);
            header.number(nid::FOLDER);
            header.number(self.folders.len() as u64);
            header.byte(0);
            for folder in &self.folders {
                self.define_folder(folder, &mut header);
            }
            header.number(nid::CODERS_UNPACK_SIZE);
            for folder in &self.folders {
                for size in folder.coder_sizes() {
                    header.number(size);
                }
            }
            header.number(nid::END);

            // The members of a block are its substreams, and 7-Zip stores their digests here rather
            // than a CRC per folder: one block can hold several members, each with its own checksum.
            header.number(nid::SUBSTREAMS_INFO);

            if self.folders.iter().any(|folder| folder.members.len() != 1) {
                header.number(nid::NUM_UNPACK_STREAM);
                for folder in &self.folders {
                    header.number(folder.members.len() as u64);
                }
            }

            if self.folders.iter().any(|folder| folder.members.len() > 1) {
                header.number(nid::SIZE);
                for folder in &self.folders {
                    // Every member but the last is stored; the last is what is left of the folder.
                    for (size, _) in folder.members.iter().take(folder.members.len().saturating_sub(1)) {
                        header.number(*size);
                    }
                }
            }

            header.number(nid::CRC);
            header.byte(1);
            for folder in &self.folders {
                for (_, crc) in &folder.members {
                    header.bytes(&crc.to_le_bytes());
                }
            }

            header.number(nid::END);
            header.number(nid::END);
        }

        header.number(nid::FILES_INFO);
        header.number(self.files.len() as u64);

        let empty_stream = self
            .files
            .iter()
            .map(|file| file.folder.is_none())
            .collect::<Vec<_>>();

        if empty_stream.iter().any(|flag| *flag) {
            header.number(nid::EMPTY_STREAM);
            let bits = pack_bits(&empty_stream);
            header.number(bits.len() as u64);
            header.bytes(&bits);

            let empty_file = self
                .files
                .iter()
                .filter(|file| file.folder.is_none())
                .map(|file| !file.is_directory)
                .collect::<Vec<_>>();

            if empty_file.iter().any(|flag| *flag) {
                header.number(nid::EMPTY_FILE);
                let bits = pack_bits(&empty_file);
                header.number(bits.len() as u64);
                header.bytes(&bits);
            }
        }

        header.number(nid::NAME);
        let mut names = vec![0u8];
        for file in &self.files {
            for unit in file.name.encode_utf16() {
                names.extend_from_slice(&unit.to_le_bytes());
            }
            names.extend_from_slice(&[0, 0]);
        }
        header.number(names.len() as u64);
        header.bytes(&names);

        if self.files.iter().any(|file| file.modified.is_some()) {
            let all = self.files.iter().all(|file| file.modified.is_some());
            let mut times = vec![u8::from(all)];

            if !all {
                let bits = pack_bits(
                    &self
                        .files
                        .iter()
                        .map(|file| file.modified.is_some())
                        .collect::<Vec<_>>(),
                );
                times.extend_from_slice(&bits);
            }

            times.push(0);
            for file in &self.files {
                if let Some(modified) = file.modified {
                    times.extend_from_slice(&to_filetime(modified).to_le_bytes());
                }
            }

            header.number(nid::MTIME);
            header.number(times.len() as u64);
            header.bytes(&times);
        }

        let mut attributes = vec![1u8, 0];
        for file in &self.files {
            attributes.extend_from_slice(&attributes_of(file).to_le_bytes());
        }
        header.number(nid::ATTRIBUTES);
        header.number(attributes.len() as u64);
        header.bytes(&attributes);

        header.number(nid::END);
        header.number(nid::END);

        header.into_bytes()
    }

    /// Encodes the header through the archive's own cipher and compressor, writing the packed stream
    /// at the current position. Returns the encoded-header descriptor and where it starts.
    fn encode_header(&mut self, plain: &[u8]) -> Result<(Vec<u8>, u64)> {
        let key = self
            .key
            .ok_or_else(|| Error::Other("an encrypted 7z header needs a password".to_string()))?;
        let iv = random_iv();
        let packed_start = self.position;

        let mut handle = self.file.try_clone()?;
        handle.seek(SeekFrom::Start(packed_start))?;
        let sink = FolderSink::new(handle, Some((key, iv)))?;
        let mut stream = if self.store {
            FolderStream::Stored(Box::new(sink))
        } else {
            FolderStream::Lzma2(Box::new(codec::lzma2::Stream::new(self.level, sink)))
        };
        stream.write_all(plain)?;
        let (packed, inner) = stream.finish()?;

        self.position = packed_start + packed;
        let folder = WrittenFolder {
            pack_size: packed,
            inner_size: inner,
            unpack_size: plain.len() as u64,
            members: vec![(plain.len() as u64, crc32fast::hash(plain))],
            iv: Some(iv),
        };
        let descriptor = self.encoded_header(&folder, packed_start - SIGNATURE_HEADER as u64);
        Ok((descriptor, self.position))
    }

    /// The StreamsInfo describing the sealed header stream, marked as an encoded header.
    fn encoded_header(&self, folder: &WrittenFolder, pack_pos: u64) -> Vec<u8> {
        let mut header = Builder::default();
        header.number(nid::ENCODED_HEADER);

        header.number(nid::PACK_INFO);
        header.number(pack_pos);
        header.number(1);
        header.number(nid::SIZE);
        header.number(folder.pack_size);
        header.number(nid::END);

        header.number(nid::UNPACK_INFO);
        header.number(nid::FOLDER);
        header.number(1);
        header.byte(0);
        self.define_folder(folder, &mut header);
        header.number(nid::CODERS_UNPACK_SIZE);
        for size in folder.coder_sizes() {
            header.number(size);
        }
        if let Some((_, crc)) = folder.members.first() {
            header.number(nid::CRC);
            header.byte(1);
            header.bytes(&crc.to_le_bytes());
        }
        header.number(nid::END);

        header.number(nid::END);
        header.into_bytes()
    }

    /// One folder definition: its coders, in the order the reader has to run them backwards.
    fn define_folder(&self, folder: &WrittenFolder, header: &mut Builder) {
        match folder.iv {
            Some(iv) => {
                // The cipher comes first because the compression coder's input is what it produces.
                header.number(2);
                header.byte(0x04 | 0x20);
                header.bytes(&[0x06, 0xF1, 0x07, 0x01]);
                let props = aes_write_properties(&iv);
                header.number(props.len() as u64);
                header.bytes(&props);

                self.write_compressor(header);
                header.number(1);
                header.number(0);
            }
            None => {
                header.number(1);
                self.write_compressor(header);
            }
        }
    }

    fn write_compressor(&self, header: &mut Builder) {
        if self.store {
            header.byte(0x01);
            header.byte(coder_id::COPY as u8);
            return;
        }

        let props = codec::lzma2::properties(self.level);
        header.byte(0x01 | 0x20);
        header.byte(coder_id::LZMA2 as u8);
        header.number(1);
        header.byte(props);
    }
}

impl ArchiveWriter for SevenZipWriter {
    fn add_file(
        &mut self,
        name: &str,
        source: &mut dyn Read,
        size: u64,
        modified: Option<i64>,
    ) -> Result<()> {
        let name = archive_name(name)?;

        // A file of zero length has no bytes to store, so it lives in the empty-stream list and does
        // not interrupt the block a group is filling.
        if size == 0 {
            self.files.push(WrittenFile {
                name,
                is_directory: false,
                modified,
                folder: None,
            });
            return Ok(());
        }

        let group = top_level(&name);
        let folder = self.write_member(group, source, size)?;
        self.files.push(WrittenFile {
            name,
            is_directory: false,
            modified,
            folder: Some(folder),
        });
        Ok(())
    }

    fn add_directory(&mut self, name: &str) -> Result<()> {
        self.files.push(WrittenFile {
            name: archive_name(name)?,
            is_directory: true,
            modified: None,
            folder: None,
        });
        Ok(())
    }

    fn finish(mut self: Box<Self>) -> Result<()> {
        if self.half_written {
            return Err(Error::Other(
                "a member was only partly written, so this 7z archive cannot be finished".to_string(),
            ));
        }

        // The last block of the archive ends here.
        self.close_folder()?;

        let plain = self.header();
        let (header, offset) = if self.encrypt_header {
            let (descriptor, position) = self.encode_header(&plain)?;
            (descriptor, position - SIGNATURE_HEADER as u64)
        } else {
            (plain, self.position - SIGNATURE_HEADER as u64)
        };

        // The blocks were written through their own handle on the file, so the header starts where
        // the writer says it does rather than wherever that handle left the cursor.
        self.file.seek(SeekFrom::Start(SIGNATURE_HEADER as u64 + offset))?;
        self.file.write_all(&header)?;

        let mut signature = [0u8; SIGNATURE_HEADER];
        signature[..6].copy_from_slice(&SIGNATURE);
        signature[6] = 0;
        signature[7] = 4;
        signature[12..20].copy_from_slice(&offset.to_le_bytes());
        signature[20..28].copy_from_slice(&(header.len() as u64).to_le_bytes());
        signature[28..32].copy_from_slice(&crc32fast::hash(&header).to_le_bytes());

        let start = crc32fast::hash(&signature[12..32]);
        signature[8..12].copy_from_slice(&start.to_le_bytes());

        self.file.seek(SeekFrom::Start(0))?;
        self.file.write_all(&signature)?;
        self.file.flush()?;
        Ok(())
    }
}

/// The attribute word 7-Zip writes: DOS attributes in the low half, the Unix mode above them.
fn attributes_of(file: &WrittenFile) -> u32 {
    const UNIX_EXTENSION: u32 = 0x8000;
    const DIRECTORY: u32 = 0x10;
    const ARCHIVE: u32 = 0x20;

    let (dos, mode) = if file.is_directory {
        (DIRECTORY, 0o040755)
    } else {
        (ARCHIVE, 0o100644)
    };

    UNIX_EXTENSION | dos | (mode << 16)
}

/// A name as the archive stores it: forward slashes, relative, and no way out of its own tree.
fn archive_name(name: &str) -> Result<String> {
    if name.is_empty() || name.contains('\0') || name.starts_with('/') || name.starts_with('\\') {
        return Err(Error::InvalidName(name.to_string()));
    }

    let name = name.replace('\\', "/");
    for part in name.split('/') {
        if part.is_empty() || part == "." || part == ".." {
            return Err(Error::InvalidName(name));
        }
    }

    Ok(name)
}

/// The top-level entry a name belongs to, which is what a solid block is built from: 7-Zip packs a
/// selected folder into one block, so `Dir/a` and `Dir/b` share a dictionary while `notes.txt`, being
/// its own selection, gets a block of its own.
fn top_level(name: &str) -> &str {
    name.split('/').next().unwrap_or(name)
}

/// Packs booleans the way 7z stores them: most significant bit first.
fn pack_bits(flags: &[bool]) -> Vec<u8> {
    let mut bytes = vec![0u8; flags.len().div_ceil(8)];
    for (index, flag) in flags.iter().enumerate() {
        if *flag {
            bytes[index / 8] |= 0x80 >> (index % 8);
        }
    }
    bytes
}

/// The header bytes being built.
#[derive(Default)]
struct Builder {
    bytes: Vec<u8>,
}

impl Builder {
    fn byte(&mut self, value: u8) {
        self.bytes.push(value);
    }

    fn bytes(&mut self, values: &[u8]) {
        self.bytes.extend_from_slice(values);
    }

    /// The 7z variable-length number, in the shortest form the reader understands.
    fn number(&mut self, value: u64) {
        let mut first = 0u8;
        let mut mask = 0x80u8;
        let mut extra = 0;

        while extra < 8 {
            if value < 1u64 << (7 * (extra + 1)) {
                first |= (value >> (8 * extra)) as u8;
                break;
            }

            first |= mask;
            mask >>= 1;
            extra += 1;
        }

        let mut rest = value;
        self.bytes.push(first);
        for _ in 0..extra {
            self.bytes.push(rest as u8);
            rest >>= 8;
        }
    }

    fn into_bytes(self) -> Vec<u8> {
        self.bytes
    }
}

/// Where a folder's bytes go while its members arrive: the archive file, through the cipher when there
/// is one, counting what passes so the header can describe the block.
///
/// The handle is a clone of the archive's, which is what lets the compressor own it and outlive the
/// call that opened the block. The writer places the header itself, so the cursor this handle leaves
/// behind never matters.
struct FolderSink {
    file: File,
    cipher: Option<Aes256CbcEncrypt>,
    /// The tail of a block that is not a whole cipher block yet.
    pending: Vec<u8>,
    /// Bytes the compressor wrote, which is what the cipher encodes.
    inner: u64,
    /// Bytes that reached the file, which is the packed size.
    packed: u64,
}

impl FolderSink {
    fn new(file: File, secret: Option<([u8; 32], [u8; AES_BLOCK])>) -> Result<Self> {
        let cipher = match secret {
            Some((key, iv)) => Some(Aes256CbcEncrypt::new_from_slices(&key, &iv).map_err(|_| {
                Error::Other("the AES key has the wrong length".to_string())
            })?),
            None => None,
        };

        Ok(Self {
            file,
            cipher,
            pending: Vec::with_capacity(AES_BLOCK),
            inner: 0,
            packed: 0,
        })
    }

    /// Fills the last block with zeroes, flushes, and reports `(packed, inner)`.
    fn finish(mut self) -> Result<(u64, u64)> {
        if let Some(cipher) = &mut self.cipher {
            if !self.pending.is_empty() {
                let mut block = std::mem::take(&mut self.pending);
                block.resize(AES_BLOCK, 0);
                encrypt_blocks(cipher, &mut block);
                self.file.write_all(&block)?;
                self.packed += block.len() as u64;
            }
        }

        self.file.flush()?;
        Ok((self.packed, self.inner))
    }
}

impl Write for FolderSink {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        self.inner += buf.len() as u64;

        match &mut self.cipher {
            None => {
                self.file.write_all(buf)?;
                self.packed += buf.len() as u64;
            }
            Some(cipher) => {
                self.pending.extend_from_slice(buf);

                let whole = self.pending.len() - self.pending.len() % AES_BLOCK;
                if whole > 0 {
                    encrypt_blocks(cipher, &mut self.pending[..whole]);
                    self.file.write_all(&self.pending[..whole])?;
                    self.packed += whole as u64;
                    self.pending.drain(..whole);
                }
            }
        }

        Ok(buf.len())
    }

    fn flush(&mut self) -> io::Result<()> {
        self.file.flush()
    }
}

/// The compressor of a block that is still filling: the coder itself, or the bytes as they are. Both
/// sides are boxed because they carry a cipher and a dictionary, and only one is ever alive.
enum FolderStream {
    Stored(Box<FolderSink>),
    Lzma2(Box<codec::lzma2::Stream<FolderSink>>),
}

impl FolderStream {
    fn finish(self) -> Result<(u64, u64)> {
        match self {
            Self::Stored(sink) => sink.finish(),
            Self::Lzma2(stream) => stream.finish()?.finish(),
        }
    }
}

impl Write for FolderStream {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        match self {
            Self::Stored(sink) => sink.write(buf),
            Self::Lzma2(stream) => stream.write(buf),
        }
    }

    fn flush(&mut self) -> io::Result<()> {
        match self {
            Self::Stored(sink) => sink.flush(),
            Self::Lzma2(stream) => stream.flush(),
        }
    }
}

/// Checksums the bytes on their way into the compressor, so a member's CRC costs one pass.
struct CrcReader<R> {
    inner: R,
    hasher: crc32fast::Hasher,
    count: u64,
}

impl<R> CrcReader<R> {
    fn new(inner: R) -> Self {
        Self {
            inner,
            hasher: crc32fast::Hasher::new(),
            count: 0,
        }
    }

    fn count(&self) -> u64 {
        self.count
    }

    fn finish(self) -> u32 {
        self.hasher.finalize()
    }
}

impl<R: Read> Read for CrcReader<R> {
    fn read(&mut self, buf: &mut [u8]) -> io::Result<usize> {
        let read = self.inner.read(buf)?;
        self.hasher.update(&buf[..read]);
        self.count += read as u64;
        Ok(read)
    }
}

fn encrypt_blocks(cipher: &mut Aes256CbcEncrypt, data: &mut [u8]) {
    let (blocks, _) = data.as_chunks_mut::<AES_BLOCK>();
    for block in blocks {
        cipher.encrypt_block(block.into());
    }
}

/// Sixteen bytes that no other folder of this archive gets.
///
/// An initialisation vector only has to be unique, and a 7z AES stream carries no salt by default, so
/// the key is the same for every folder; a repeated vector would make two identical members encrypt
/// to identical bytes. The process's own randomly keyed hasher stands in for an entropy source the
/// crate does not otherwise carry.
fn random_iv() -> [u8; AES_BLOCK] {
    use std::collections::hash_map::RandomState;
    use std::hash::{BuildHasher, Hasher};
    use std::sync::atomic::{AtomicU64, Ordering};
    use std::time::{SystemTime, UNIX_EPOCH};

    static COUNTER: AtomicU64 = AtomicU64::new(0);

    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|elapsed| elapsed.as_nanos() as u64)
        .unwrap_or(0);
    let counter = COUNTER.fetch_add(1, Ordering::Relaxed);

    let mut out = [0u8; AES_BLOCK];
    for (index, chunk) in out.chunks_mut(8).enumerate() {
        let mut hasher = RandomState::new().build_hasher();
        hasher.write_u64(nanos);
        hasher.write_u64(counter);
        hasher.write_usize(index);
        chunk.copy_from_slice(&hasher.finish().to_le_bytes()[..chunk.len()]);
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn numbers_round_trip_through_the_shortest_form() {
        for value in [
            0u64,
            1,
            0x7F,
            0x80,
            0x3FFF,
            0x4000,
            0x1F_FFFF,
            0x20_0000,
            0x0FFF_FFFF,
            0x1_0000_0000,
            0xFFFF_FFFF_FFFF_FFFF,
        ] {
            let mut builder = Builder::default();
            builder.number(value);
            let bytes = builder.into_bytes();

            let mut field = Bytes::new(&bytes);
            assert_eq!(field.number().expect("a number"), value);
        }
    }

    #[test]
    fn one_byte_numbers_stay_one_byte() {
        let mut builder = Builder::default();
        builder.number(0x21);
        assert_eq!(builder.into_bytes(), vec![0x21]);
    }

    #[test]
    fn bit_vectors_are_most_significant_bit_first() {
        assert_eq!(pack_bits(&[true, false, false]), vec![0x80]);

        // 7-Zip stores the three empty entries of a six-member archive as 0xE0.
        let flags = [true, true, true, false, false, false];
        assert_eq!(pack_bits(&flags), vec![0xE0]);

        let packed = pack_bits(&flags);
        let mut field = Bytes::new(&packed);
        assert_eq!(read_bits(&mut field, 6).expect("bits"), flags.to_vec());
    }

    #[test]
    fn a_number_cut_short_is_damage_not_a_panic() {
        let mut field = Bytes::new(&[0x80]);
        assert!(field.number().is_err());
    }

    #[test]
    fn file_times_survive_the_round_trip() {
        let stamp = 1_700_000_000_123i64;
        assert_eq!(from_filetime(to_filetime(stamp)), stamp);
    }

    #[test]
    fn a_folder_checksum_is_checked_once_and_still_serves_cached_reads() {
        let body = b"folder crc covers this member".repeat(20);
        let crc = crc32fast::hash(&body);
        let mut header = Builder::default();
        header.number(nid::HEADER);
        header.number(nid::MAIN_STREAMS);
        header.number(nid::PACK_INFO);
        header.number(0);
        header.number(1);
        header.number(nid::SIZE);
        header.number(body.len() as u64);
        header.number(nid::END);
        header.number(nid::UNPACK_INFO);
        header.number(nid::FOLDER);
        header.number(1);
        header.byte(0);
        header.number(1);
        header.byte(0x01);
        header.byte(coder_id::COPY as u8);
        header.number(nid::CODERS_UNPACK_SIZE);
        header.number(body.len() as u64);
        header.number(nid::CRC);
        header.byte(1);
        header.bytes(&crc.to_le_bytes());
        header.number(nid::END);
        header.number(nid::SUBSTREAMS_INFO);
        header.number(nid::END);
        header.number(nid::END);
        header.number(nid::FILES_INFO);
        header.number(1);
        header.number(nid::NAME);
        let mut names = vec![0u8];
        for unit in "data".encode_utf16() {
            names.extend_from_slice(&unit.to_le_bytes());
        }
        names.extend_from_slice(&[0, 0]);
        header.number(names.len() as u64);
        header.bytes(&names);
        header.number(nid::END);
        header.number(nid::END);
        let header = header.into_bytes();

        let mut signature = [0u8; SIGNATURE_HEADER];
        signature[..6].copy_from_slice(&SIGNATURE);
        signature[7] = 4;
        signature[12..20].copy_from_slice(&(body.len() as u64).to_le_bytes());
        signature[20..28].copy_from_slice(&(header.len() as u64).to_le_bytes());
        signature[28..32].copy_from_slice(&crc32fast::hash(&header).to_le_bytes());
        let start = crc32fast::hash(&signature[12..32]);
        signature[8..12].copy_from_slice(&start.to_le_bytes());

        let dir = tempfile::tempdir().expect("a temporary folder");
        let path = dir.path().join("folder-crc.7z");
        let mut bytes = Vec::new();
        bytes.extend_from_slice(&signature);
        bytes.extend_from_slice(&body);
        bytes.extend_from_slice(&header);
        std::fs::write(&path, &bytes).expect("the archive");

        let options = OpenOptions {
            password: None,
            codepage: None,
        };
        let mut archive = open(&path, options.clone()).expect("the folder-crc archive opens");
        let index = archive
            .entries()
            .iter()
            .find(|entry| entry.name == "data")
            .expect("the member")
            .index;
        let mut out = Vec::new();
        archive.extract(index, &mut out).expect("the member");
        assert_eq!(out, body);
        let mut again = Vec::new();
        archive.extract(index, &mut again).expect("the cached member");
        assert_eq!(again, body, "the cached read still matches");

        let mut slice = Vec::new();
        archive
            .extract_range(index, 10, 12, &mut slice)
            .expect("a cached range");
        assert_eq!(slice, &body[10..22]);

        let damaged = dir.path().join("damaged.7z");
        bytes[40] ^= 0xFF;
        std::fs::write(&damaged, &bytes).expect("the damaged archive");
        let mut archive = open(&damaged, options).expect("the header still parses");
        let index = archive
            .entries()
            .iter()
            .find(|entry| entry.name == "data")
            .expect("the member")
            .index;
        match archive.extract(index, &mut Vec::new()) {
            Err(Error::Damaged(message)) if message.contains("folder") => {}
            other => panic!("expected a folder checksum failure, got {other:?}"),
        }
    }

    #[test]
    fn a_large_folder_crc_resumes_between_members_and_checks_at_the_end() {
        const A_LEN: usize = 8_500_000;
        const B_LEN: usize = 8_500_000;
        let mut a = vec![0x5Au8; A_LEN];
        let mut b = vec![0xA5u8; B_LEN];
        a[1_000_000] = 7;
        b[2_000_000] = 11;

        let mut body = Vec::with_capacity(A_LEN + B_LEN);
        body.extend_from_slice(&a);
        body.extend_from_slice(&b);
        let crc = crc32fast::hash(&body);

        let mut header = Builder::default();
        header.number(nid::HEADER);
        header.number(nid::MAIN_STREAMS);
        header.number(nid::PACK_INFO);
        header.number(0);
        header.number(1);
        header.number(nid::SIZE);
        header.number(body.len() as u64);
        header.number(nid::END);
        header.number(nid::UNPACK_INFO);
        header.number(nid::FOLDER);
        header.number(1);
        header.byte(0);
        header.number(1);
        header.byte(0x01);
        header.byte(coder_id::COPY as u8);
        header.number(nid::CODERS_UNPACK_SIZE);
        header.number(body.len() as u64);
        header.number(nid::CRC);
        header.byte(1);
        header.bytes(&crc.to_le_bytes());
        header.number(nid::END);
        header.number(nid::SUBSTREAMS_INFO);
        header.number(nid::NUM_UNPACK_STREAM);
        header.number(2);
        header.number(nid::SIZE);
        header.number(A_LEN as u64);
        header.number(nid::END);
        header.number(nid::END);
        header.number(nid::FILES_INFO);
        header.number(2);
        header.number(nid::NAME);
        let mut names = vec![0u8];
        for name in ["a", "b"] {
            for unit in name.encode_utf16() {
                names.extend_from_slice(&unit.to_le_bytes());
            }
            names.extend_from_slice(&[0, 0]);
        }
        header.number(names.len() as u64);
        header.bytes(&names);
        header.number(nid::END);
        header.number(nid::END);
        let header = header.into_bytes();

        let mut signature = [0u8; SIGNATURE_HEADER];
        signature[..6].copy_from_slice(&SIGNATURE);
        signature[7] = 4;
        signature[12..20].copy_from_slice(&(body.len() as u64).to_le_bytes());
        signature[20..28].copy_from_slice(&(header.len() as u64).to_le_bytes());
        signature[28..32].copy_from_slice(&crc32fast::hash(&header).to_le_bytes());
        let start = crc32fast::hash(&signature[12..32]);
        signature[8..12].copy_from_slice(&start.to_le_bytes());

        let dir = tempfile::tempdir().expect("a temporary folder");
        let path = dir.path().join("large-folder-crc.7z");
        let mut bytes = Vec::new();
        bytes.extend_from_slice(&signature);
        bytes.extend_from_slice(&body);
        bytes.extend_from_slice(&header);
        std::fs::write(&path, &bytes).expect("the archive");

        let options = OpenOptions {
            password: None,
            codepage: None,
        };
        let mut archive = open(&path, options.clone()).expect("the folder-crc archive opens");
        assert_eq!(archive.entries().len(), 2);
        let mut first = Vec::new();
        archive.extract(0, &mut first).expect("the first member");
        assert_eq!(first, a);
        let mut second = Vec::new();
        archive.extract(1, &mut second).expect("the second member");
        assert_eq!(second, b);

        // Damage one byte in the folder body: the last member reaches the end and rejects it.
        bytes[200] ^= 0xFF;
        let damaged = dir.path().join("damaged-large.7z");
        std::fs::write(&damaged, &bytes).expect("the damaged archive");
        let mut archive = open(&damaged, options).expect("the header still parses");
        archive.extract(0, &mut Vec::new()).expect("the first member streams");
        match archive.extract(1, &mut Vec::new()) {
            Err(Error::Damaged(message)) if message.contains("folder") => {}
            other => panic!("expected a folder checksum failure, got {other:?}"),
        }
    }
}
