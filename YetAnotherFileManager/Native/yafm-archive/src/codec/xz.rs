//! XZ, the block-oriented LZMA2 container used by `.xz`, TAR and the ZIP method 95.



use std::io::BufReader;

use xz2::bufread::XzDecoder;
use xz2::write::XzEncoder;

use super::{Reader, Writer, BUFFER};
use crate::error::Result;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    let source = BufReader::with_capacity(BUFFER, input);
    Ok(Box::new(XzDecoder::new(source)))
}

pub fn encoder(level: u8, out: Writer) -> Result<Writer> {
    Ok(Box::new(XzEncoder::new(out, level.min(9) as u32)))
}
