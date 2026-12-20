//! PPMd: ZIP method 98 and one of 7z's optional coders.
//!
//! The two formats picked different PPMd revisions and frame their properties differently. ZIP
//! stores PPMdI rev.1 (PPMd8) and puts the parameters in two bytes ahead of the stream: the order
//! minus one in the low nibble, the memory size in MiB minus one in the next byte, and the restore
//! method in the high nibble. 7z stores PPMdH (PPMd7) and keeps the order and the memory size in the
//! coder definition instead, so it calls [`decoder7`]/[`encoder7`] and never touches a property
//! byte.
//!
//! ZIP's framing is inside [`decoder`]/[`encoder`] because that is the one the method number
//! implies; a container that keeps its own properties calls [`decoder_with_props`] or the PPMd7
//! pair.

use std::io::{self, BufReader, Read, Write};

use ppmd_rust::{
    Ppmd7Decoder, Ppmd7Encoder, Ppmd8Decoder, Ppmd8Encoder, RestoreMethod, PPMD8_MAX_ORDER,
    PPMD8_MIN_ORDER,
};

use super::{Reader, Writer, BUFFER};
use crate::error::{Error, Result};

/// The order each compression level asks for, the way 7-Zip's ZIP writer picks it. Level 0 is store
/// and never reaches this codec.
const ORDERS: [u32; 10] = [0, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/// The order and the memory (in bytes) a level asks for.
fn parameters(level: u8) -> (u32, u32) {
    let level = level.clamp(1, 9) as usize;
    (ORDERS[level], 1 << (level + 19))
}

/// The two property bytes ZIP method 98 stores in front of a stream compressed at `level`.
pub fn props(level: u8) -> [u8; 2] {
    let (order, memory) = parameters(level);
    encode_props(order, memory)
}

fn encode_props(order: u32, memory: u32) -> [u8; 2] {
    let order = order.clamp(PPMD8_MIN_ORDER, PPMD8_MAX_ORDER);
    let megabytes = (memory / (1024 * 1024)).clamp(1, 256);

    let parameter = (order as u16 - 1) | ((megabytes as u16 - 1) << 4);
    parameter.to_le_bytes()
}

fn decode_props(props: [u8; 2]) -> (u32, u32, RestoreMethod) {
    let parameter = u16::from_le_bytes(props);

    let order = u32::from(parameter & 0x0F) + 1;
    let memory = (u32::from((parameter >> 4) & 0xFF) + 1) * 1024 * 1024;
    let restore = RestoreMethod::from((parameter >> 12) & 0x0F);

    (order, memory, restore)
}

/// Decodes a ZIP method 98 stream, whose parameters are the first two bytes.
pub fn decoder(input: Reader, size: Option<u64>) -> Result<Reader> {
    let mut input: Reader = Box::new(BufReader::with_capacity(BUFFER, input));
    let mut props = [0u8; 2];
    input.read_exact(&mut props)?;
    build_decoder(input, props, size)
}

/// Decodes a PPMd8 stream whose two property bytes the container already read.
pub fn decoder_with_props(input: Reader, props: [u8; 2], size: Option<u64>) -> Result<Reader> {
    let input: Reader = Box::new(BufReader::with_capacity(BUFFER, input));
    build_decoder(input, props, size)
}

/// Builds the PPMd8 decoder over an input already buffered for its single-byte range coder reads.
fn build_decoder(input: Reader, props: [u8; 2], _size: Option<u64>) -> Result<Reader> {
    let (order, memory, restore) = decode_props(props);

    let decoder = Ppmd8Decoder::new(input, order, memory, restore).map_err(ppmd_error)?;
    Ok(Box::new(decoder))
}

/// Compresses into a ZIP method 98 stream: the two property bytes, then the PPMd8 data.
pub fn encoder(level: u8, mut out: Writer) -> Result<Writer> {
    let (order, memory) = parameters(level);
    out.write_all(&encode_props(order, memory))?;

    let encoder = Ppmd8Encoder::new(out, order, memory, RestoreMethod::Restart).map_err(ppmd_error)?;
    Ok(Box::new(Finisher { encoder: Some(encoder) }))
}

/// Decodes a PPMd7 stream whose order and memory 7z carried in the coder definition.
pub fn decoder7(input: Reader, order: u32, memory: u32, _size: Option<u64>) -> Result<Reader> {
    let input: Reader = Box::new(BufReader::with_capacity(BUFFER, input));
    let decoder = Ppmd7Decoder::new(input, order, memory).map_err(ppmd_error)?;
    Ok(Box::new(decoder))
}

/// Compresses into a PPMd7 stream, which is what a 7z folder holds.
pub fn encoder7(order: u32, memory: u32, out: Writer) -> Result<Writer> {
    let encoder = Ppmd7Encoder::new(out, order, memory).map_err(ppmd_error)?;
    Ok(Box::new(Finisher7 { encoder: Some(encoder) }))
}

fn ppmd_error(error: ppmd_rust::Error) -> Error {
    match error {
        ppmd_rust::Error::IoError(error) => Error::Io(error),
        ppmd_rust::Error::MemoryAllocation => {
            Error::Other("PPMd could not allocate its model".to_string())
        }
        ppmd_rust::Error::InvalidParameter => {
            Error::Damaged("the PPMd parameters are out of range".to_string())
        }
        ppmd_rust::Error::RangeDecoderInitialization => {
            Error::Damaged("the PPMd stream does not start with a range coder".to_string())
        }
    }
}

/// PPMd only completes its range coder when the end marker is written, so the drop has to do it. A
/// failure can only come from the container's own writer, which keeps it for the container to
/// report.
struct Finisher {
    encoder: Option<Ppmd8Encoder<Writer>>,
}

impl Write for Finisher {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        match self.encoder.as_mut() {
            Some(encoder) => encoder.write(buf),
            None => Err(io::Error::other("the PPMd stream is already finished")),
        }
    }

    fn flush(&mut self) -> io::Result<()> {
        match self.encoder.as_mut() {
            Some(encoder) => encoder.flush(),
            None => Ok(()),
        }
    }
}

impl Drop for Finisher {
    fn drop(&mut self) {
        if let Some(encoder) = self.encoder.take() {
            let _ = encoder.finish(true);
        }
    }
}

/// The same for PPMd7, which 7z writes without an end marker because its folder carries the size.
struct Finisher7 {
    encoder: Option<Ppmd7Encoder<Writer>>,
}

impl Write for Finisher7 {
    fn write(&mut self, buf: &[u8]) -> io::Result<usize> {
        match self.encoder.as_mut() {
            Some(encoder) => encoder.write(buf),
            None => Err(io::Error::other("the PPMd stream is already finished")),
        }
    }

    fn flush(&mut self) -> io::Result<()> {
        match self.encoder.as_mut() {
            Some(encoder) => encoder.flush(),
            None => Ok(()),
        }
    }
}

impl Drop for Finisher7 {
    fn drop(&mut self) {
        if let Some(encoder) = self.encoder.take() {
            // 7z stores the uncompressed size, so an end marker would only add bytes.
            let _ = encoder.finish(false);
        }
    }
}
