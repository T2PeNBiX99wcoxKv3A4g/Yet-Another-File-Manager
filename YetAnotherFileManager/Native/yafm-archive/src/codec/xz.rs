//! XZ, the block-oriented LZMA2 container used by `.xz`, TAR and the ZIP method 95.



use xz2::read::XzDecoder;
use xz2::write::XzEncoder;

use super::{Reader, Writer};
use crate::error::Result;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    Ok(Box::new(XzDecoder::new(input)))
}

pub fn encoder(level: u8, out: Writer) -> Result<Writer> {
    Ok(Box::new(XzEncoder::new(out, level.min(9) as u32)))
}
