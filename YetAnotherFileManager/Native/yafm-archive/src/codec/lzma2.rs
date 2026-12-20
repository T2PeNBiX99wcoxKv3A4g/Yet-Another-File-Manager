//! LZMA2: the coder 7z and XZ carry. Properties are one byte, so the container supplies it.
//!
//! LZMA2 is LZMA1 with the framing moved into the stream: every chunk carries its own lengths, and
//! the chunks that start a fresh range repeat the coder properties, so the stream describes itself.
//! What it cannot say is how much history a match may reach back into, and that decides how much
//! memory the decoder has to hold: too small a dictionary decodes wrong. 7z stores it as one byte,
//! in the reduced form XZ uses for the same purpose; a container that stores nothing gets the
//! folder's unpack size, which is the tightest bound a solid block offers.

use std::io::{self, BufReader, Read, Write};

use lzma_rust2::{Lzma2Options, Lzma2Reader, Lzma2Writer};

use super::{Reader, Writer, BUFFER};
use crate::error::{Error, Result};

/// The smallest dictionary LZMA2 allows.
const DICT_MIN: u32 = 4096;

/// The largest dictionary this engine will allocate when the container gives no better hint. A
/// folder's unpack size is the tightest bound a 7z archive offers (no match can reach further back
/// than the bytes it produces), and this cap keeps a lying header from asking for gigabytes.
const DICT_MAX: u32 = 1 << 27;

/// The largest dictionary-size code an LZMA2 stream may carry; 7-Zip rejects anything past it.
const DICT_CODE_LIMIT: u8 = 40;

/// Wraps `input` in an LZMA2 decoder whose dictionary follows the stream's unpack size.
pub fn decoder(input: Reader, size: Option<u64>) -> Result<Reader> {
    let dictionary = dictionary(size);
    let input: Reader = Box::new(BufReader::with_capacity(BUFFER, input));
    Ok(Box::new(Lzma2Reader::new(input, dictionary, None)))
}

/// Wraps `input` in an LZMA2 decoder for the dictionary the container stored, which is more precise
/// than the unpack size and matters for a solid block of a large archive.
pub fn decoder_with_props(input: Reader, props: &[u8], size: Option<u64>) -> Result<Reader> {
    let dictionary = match props.first() {
        // 7z stores the dictionary size in the reduced form XZ defines, as one byte.
        Some(code) if *code <= DICT_CODE_LIMIT => dictionary_of(*code).clamp(DICT_MIN, DICT_MAX),
        _ => dictionary(size),
    };

    let input: Reader = Box::new(BufReader::with_capacity(BUFFER, input));
    Ok(Box::new(Lzma2Reader::new(input, dictionary, None)))
}

/// Wraps `out` in an LZMA2 encoder at `level`, ending the stream when the wrapper is dropped.
pub fn encoder(level: u8, out: Writer) -> Result<Writer> {
    Ok(Box::new(Encoder {
        inner: Some(Lzma2Writer::new(out, options(level))),
    }))
}

/// Compresses `input` into `out` and ends the stream, so the caller learns where the coder's bytes
/// stop before the next stream starts. A container uses this instead of [`encoder`] because a
/// stream it has to describe in a header cannot rely on a destructor having run.
pub fn compress(level: u8, input: &mut dyn Read, out: &mut dyn Write) -> Result<()> {
    let mut writer = Lzma2Writer::new(out, options(level));
    io::copy(input, &mut writer)?;
    writer.finish()?;
    Ok(())
}

/// A compression stream a container can keep open across several members and end when their block
/// does, which is what makes a solid folder possible: the members share one dictionary, so the second
/// copy of a file is nearly free, and the container only has to stop when the block stops.
pub struct Stream<W: Write> {
    inner: Option<Lzma2Writer<W>>,
}

impl<W: Write> Stream<W> {
    pub fn new(level: u8, sink: W) -> Self {
        Self {
            inner: Some(Lzma2Writer::new(sink, options(level))),
        }
    }

    /// Ends the stream and hands the sink back, so the container can learn how much was written.
    pub fn finish(mut self) -> Result<W> {
        let writer = self
            .inner
            .take()
            .ok_or_else(|| Error::Other("the LZMA2 stream was already finished".to_string()))?;

        writer.finish().map_err(Error::Io)
    }
}

impl<W: Write> Write for Stream<W> {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        match self.inner.as_mut() {
            Some(writer) => writer.write(buf),
            None => Err(io::Error::other("the LZMA2 stream is already finished")),
        }
    }

    fn flush(&mut self) -> io::Result<()> {
        match self.inner.as_mut() {
            Some(writer) => writer.flush(),
            None => Ok(()),
        }
    }
}

impl<W: Write> Drop for Stream<W> {
    fn drop(&mut self) {
        if let Some(writer) = self.inner.take() {
            let _ = writer.finish();
        }
    }
}

/// The one property byte a 7z folder stores for an LZMA2 coder: the dictionary size in the reduced
/// form XZ defines, not the literal and position bits (those ride in the stream's first chunk).
pub fn properties(level: u8) -> u8 {
    let dictionary = options(level).lzma_options.dict_size;
    (0..=DICT_CODE_LIMIT)
        .find(|code| dictionary_of(*code) >= dictionary)
        .unwrap_or(DICT_CODE_LIMIT)
}

/// The dictionary size an LZMA2 property code asks for.
fn dictionary_of(code: u8) -> u32 {
    if code >= DICT_CODE_LIMIT {
        return u32::MAX;
    }

    (2 | u32::from(code & 1)).wrapping_shl(u32::from(code) / 2 + 11)
}

fn options(level: u8) -> Lzma2Options {
    Lzma2Options::with_preset(u32::from(level.min(9)))
}

fn dictionary(size: Option<u64>) -> u32 {
    match size {
        Some(size) => size.clamp(u64::from(DICT_MIN), u64::from(DICT_MAX)) as u32,
        None => DICT_MAX,
    }
}

/// The writer the generic [`crate::codec::encoder`] hands out: a stream with no finish call, so the
/// end marker is written when the box goes away.
struct Encoder {
    inner: Option<Lzma2Writer<Writer>>,
}

impl Write for Encoder {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        match self.inner.as_mut() {
            Some(writer) => writer.write(buf),
            None => Err(io::Error::other("the LZMA2 stream is already finished")),
        }
    }

    fn flush(&mut self) -> io::Result<()> {
        match self.inner.as_mut() {
            Some(writer) => writer.flush(),
            None => Ok(()),
        }
    }
}

impl Drop for Encoder {
    fn drop(&mut self) {
        if let Some(writer) = self.inner.take() {
            let _ = writer.finish();
        }
    }
}
