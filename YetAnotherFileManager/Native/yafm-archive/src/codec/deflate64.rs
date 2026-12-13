//! Deflate64 (ZIP method 9): a deflate stream with a 64 KiB window and longer matches.
//!
//! There is no encoder in the wild — 7-Zip is the only tool that writes it — so this codec only
//! decompresses, which is exactly what reading such an archive needs.

use deflate64::Deflate64Decoder;

use super::Reader;
use crate::error::Result;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    // The crate buffers its input itself; the stream ends at the final block, so the container can
    // hand over everything from the member's first byte to the end of the file.
    Ok(Box::new(Deflate64Decoder::new(input)))
}
