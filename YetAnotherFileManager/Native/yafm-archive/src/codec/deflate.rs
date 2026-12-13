//! Deflate, the method every ZIP is built around.



use flate2::read::DeflateDecoder;
use flate2::write::DeflateEncoder;
use flate2::Compression;

use super::{Reader, Writer};
use crate::error::Result;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    Ok(Box::new(DeflateDecoder::new(input)))
}

pub fn encoder(level: u8, out: Writer) -> Result<Writer> {
    Ok(Box::new(DeflateEncoder::new(out, Compression::new(level.min(9) as u32))))
}
