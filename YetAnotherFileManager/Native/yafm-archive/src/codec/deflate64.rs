//! Deflate64 (ZIP method 9): a deflate stream with a 64 KiB window and longer matches.
//!
//! There is no encoder in the wild — 7-Zip is the only tool that writes it — so this codec only
//! decompresses, which is exactly what reading such an archive needs.

use std::io::BufReader;

use deflate64::Deflate64Decoder;

use super::{Reader, BUFFER};
use crate::error::Result;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    let source = BufReader::with_capacity(BUFFER, input);
    Ok(Box::new(Deflate64Decoder::with_buffer(source)))
}
