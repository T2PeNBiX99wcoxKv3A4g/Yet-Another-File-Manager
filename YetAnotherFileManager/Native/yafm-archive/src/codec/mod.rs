//! The compressors, behind one boundary.
//!
//! A container decides *what* is compressed and how the stream is framed; a codec only turns bytes
//! into bytes. Keeping the two apart is what lets ZIP, 7z and TAR borrow the same deflate without
//! any of them owning it. Each codec lives in its own file so a new one never touches the others.

pub mod bzip2;
pub mod crypt;
pub mod deflate;
pub mod deflate64;
pub mod filters;
pub mod lha;
pub mod lz4;
pub mod lzma;
pub mod lzma2;
pub mod lzx;
pub mod ppmd;
pub mod xz;
pub mod z;
pub mod zstd;

use std::io::{Read, Write};

use crate::container::Method;
use crate::error::{Error, Result};

/// What a decompressor hands back: a stream the container reads from.
pub type Reader = Box<dyn Read + Send>;

/// What a compressor takes: a stream the container writes into.
pub type Writer = Box<dyn Write + Send>;

/// Input buffer for streaming decoders, so small codec reads do not become syscalls per byte.
pub(crate) const BUFFER: usize = 64 * 1024;

/// Wraps `input` in the decoder for `method`. `size` is the member's uncompressed size when the
/// container knows it, which some codecs need to set up their state.
pub fn decoder(method: Method, input: Reader, size: Option<u64>) -> Result<Reader> {
    match method {
        Method::Store => Ok(input),
        Method::Deflate => deflate::decoder(input, size),
        Method::Bzip2 => bzip2::decoder(input, size),
        Method::Xz => xz::decoder(input, size),
        Method::Zstd => zstd::decoder(input, size),
        Method::Lzma => lzma::decoder(input, size),
        Method::Lzma2 => lzma2::decoder(input, size),
        Method::Ppmd => ppmd::decoder(input, size),
        Method::Deflate64 => deflate64::decoder(input, size),
        Method::Lzx => lzx::decoder(input, size),
        Method::Unknown(id) => Err(Error::Unsupported(format!("compression method {id}"))),
    }
}

/// Wraps `out` in the encoder for `method`, at `level` (0–9 where the codec uses it).
pub fn encoder(method: Method, level: u8, out: Writer) -> Result<Writer> {
    match method {
        Method::Store => Ok(out),
        Method::Deflate => deflate::encoder(level, out),
        Method::Bzip2 => bzip2::encoder(level, out),
        Method::Xz => xz::encoder(level, out),
        Method::Zstd => zstd::encoder(level, out),
        Method::Lzma => lzma::encoder(level, out),
        Method::Lzma2 => lzma2::encoder(level, out),
        Method::Ppmd => ppmd::encoder(level, out),
        other => Err(Error::Unsupported(format!("writing {other:?}"))),
    }
}
