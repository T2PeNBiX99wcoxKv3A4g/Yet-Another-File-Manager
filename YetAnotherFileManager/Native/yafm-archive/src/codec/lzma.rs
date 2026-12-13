//! Raw LZMA (method 14 in ZIP, the `.lzma` format, and 7z's LZMA coder).
//!
//! The bitstream is not self-describing: the caller passes the five property bytes the container
//! stored, and the decoder starts from those. The `.lzma` format is the exception, because its
//! header carries the same five bytes plus the uncompressed size, which is why [`decoder`] reads
//! them itself.
//!
//! The writer here is the bare LZMA1 stream with an end marker and no header at all: ZIP (method
//! 14) and 7z both frame it their own way, and [`properties`] gives the five bytes a container has
//! to store next to it.

use std::io::{Read, Write};

use lzma_rust2::{LzmaOptions, LzmaReader, LzmaWriter};

use super::{Reader, Writer};
use crate::error::{Error, Result};

/// The five property bytes (lc/lp/pb and the dictionary size) that go with the stream a given
/// level produces. [`encoder`] is built from the same options, so the pair always agrees.
pub fn properties(level: u8) -> [u8; 5] {
    let options = LzmaOptions::with_preset(u32::from(level.min(9)));

    let mut properties = [0u8; 5];
    properties[0] = options.get_props();
    properties[1..].copy_from_slice(&options.dict_size.to_le_bytes());
    properties
}

/// Decodes a `.lzma` stream: the properties, the dictionary size and the uncompressed size sit in
/// the thirteen-byte header in front of the data.
pub fn decoder(mut input: Reader, _size: Option<u64>) -> Result<Reader> {
    let mut header = [0u8; 13];
    input.read_exact(&mut header)?;

    let uncompressed = u64::from_le_bytes(header[5..13].try_into().expect("eight size bytes"));

    decoder_with_props(
        input,
        &header[..5],
        if uncompressed == u64::MAX { None } else { Some(uncompressed) },
    )
}

/// Decodes a raw LZMA1 stream with the five property bytes the container stored, which is what both
/// ZIP's method 14 and a 7z folder carry.
pub fn decoder_with_props(input: Reader, props: &[u8], size: Option<u64>) -> Result<Reader> {
    if props.len() < 5 {
        return Err(Error::Damaged(format!(
            "LZMA properties are {} bytes, five are needed",
            props.len()
        )));
    }

    let dictionary = u32::from_le_bytes(props[1..5].try_into().expect("four dictionary bytes"));

    // An unknown size means "until the end marker", which is what a stream without a size in front
    // of it must carry.
    let reader = LzmaReader::new_with_props(
        input,
        size.unwrap_or(u64::MAX),
        props[0],
        dictionary,
        None,
    )
    .map_err(Error::Io)?;

    Ok(Box::new(reader))
}

/// Compresses into a bare LZMA1 stream: no header, and an end marker so a reader that was not told
/// the size can still stop at the right byte.
pub fn encoder(level: u8, out: Writer) -> Result<Writer> {
    let options = LzmaOptions::with_preset(u32::from(level.min(9)));
    let writer = LzmaWriter::new_no_header(out, &options, true).map_err(Error::Io)?;

    Ok(Box::new(Finisher { writer: Some(writer) }))
}

/// The stream only ends once the encoder wrote its end marker, which is what the drop does. A
/// failure can only come from the container's own writer, which keeps it for the container to
/// report, so it is dropped here rather than lost silently.
struct Finisher {
    writer: Option<LzmaWriter<Writer>>,
}

impl Write for Finisher {
    fn write(&mut self, buf: &[u8]) -> std::io::Result<usize> {
        match self.writer.as_mut() {
            Some(writer) => writer.write(buf),
            None => Err(std::io::Error::other("the LZMA stream is already finished")),
        }
    }

    fn flush(&mut self) -> std::io::Result<()> {
        match self.writer.as_mut() {
            Some(writer) => writer.flush(),
            None => Ok(()),
        }
    }
}

impl Drop for Finisher {
    fn drop(&mut self) {
        if let Some(writer) = self.writer.take() {
            let _ = writer.finish();
        }
    }
}
