//! LZX, the codec CAB, CHM and WIM share.
//!
//! LZX is a sliding-window codec whose canonical Huffman tables survive from frame to frame, which
//! is why a cabinet folder cannot be decoded frame by frame in isolation: the trees, the three
//! recent offsets and the history all carry over. [`ms_compress::lzx::CabinetLzxDecoder`] holds
//! exactly that state for the cabinet framing, and [`Frames`] is the handle a container drives it
//! with.
//!
//! [`decoder`] is the generic [`crate::codec::decoder`] hook, for a container that hands over one
//! whole stream instead of frames. That path has to know how much output there will be and holds it
//! in memory, so the cabinet reader uses [`Frames`] instead.

use std::io::Read;

use ms_compress::lzx::{decompress_lzx, CabinetLzxDecoder};

use super::Reader;
use crate::error::{Error, Result};

/// Cabinets are defined over windows of 32 KiB up to 2 MiB.
const MIN_WINDOW_ORDER: u8 = 15;
const MAX_WINDOW_ORDER: u8 = 21;
/// The largest frame LZX produces, and the unit one cabinet block holds.
pub const FRAME: usize = 32 * 1024;

/// Decodes a whole LZX stream, given the size it will expand to.
pub fn decoder(input: Reader, size: Option<u64>) -> Result<Reader> {
    let size = size.ok_or_else(|| {
        Error::Unsupported(
            "the LZX decoder needs the member's uncompressed size before it can start".to_string(),
        )
    })?;
    let length = usize::try_from(size)
        .map_err(|_| Error::Unsupported(format!("an LZX member of {size} bytes")))?;

    let mut input = input;
    let mut compressed = Vec::new();
    input.read_to_end(&mut compressed)?;

    // The library picks the window order from the largest block it is told to expect, so that
    // number has to cover the whole stream.
    let block = length
        .max(FRAME)
        .checked_next_power_of_two()
        .filter(|block| *block <= 1 << MAX_WINDOW_ORDER)
        .ok_or_else(|| {
            Error::Unsupported(format!(
                "an LZX stream of {length} bytes is larger than LZX allows"
            ))
        })?;

    let mut output = vec![0u8; length];
    decompress_lzx(&compressed, &mut output, block)
        .map_err(|error| Error::Damaged(format!("LZX: {error}")))?;

    Ok(Box::new(std::io::Cursor::new(output)))
}

/// One cabinet folder's LZX stream, fed a frame at a time.
pub struct Frames {
    decoder: CabinetLzxDecoder,
}

impl Frames {
    /// Starts a folder whose window order comes from the folder's compression word.
    ///
    /// A cabinet says the order in five bits; anything outside the range LZX defines is clamped,
    /// because a folder's frames cannot be decoded at all otherwise.
    pub fn new(window_order: u8) -> Result<Self> {
        let order = window_order.clamp(MIN_WINDOW_ORDER, MAX_WINDOW_ORDER);
        let decoder = CabinetLzxDecoder::new(order).map_err(|error| {
            Error::Unsupported(format!("LZX window order {window_order}: {error}"))
        })?;
        Ok(Self { decoder })
    }

    /// Decodes one block into exactly `output`, carrying the folder's history forward.
    pub fn frame(&mut self, compressed: &[u8], output: &mut [u8]) -> Result<()> {
        self.decoder
            .decompress_frame(compressed, output)
            .map_err(|error| Error::Damaged(format!("LZX: {error}")))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::Cursor;

    #[test]
    fn a_wim_style_lzx_stream_decodes() {
        // The generic hook wraps the library's whole-stream decoder, so the library's own encoder
        // is the honest thing to feed it.
        let source = b"lzx keeps its tables across a block boundary ".repeat(40);
        let compressed = ms_compress::lzx_encode::compress_lzx(&source, source.len() * 2, FRAME)
            .expect("an encoder")
            .expect("a compressed stream");

        let mut reader = decoder(Box::new(Cursor::new(compressed)), Some(source.len() as u64))
            .expect("a decoder");
        let mut output = Vec::new();
        reader.read_to_end(&mut output).expect("the bytes");
        assert_eq!(output, source);
    }
}
