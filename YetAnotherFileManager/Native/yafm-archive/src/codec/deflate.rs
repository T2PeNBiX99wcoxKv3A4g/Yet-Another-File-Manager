//! Deflate, the method every ZIP is built around.



use std::io::BufReader;

use flate2::bufread::DeflateDecoder;
use flate2::write::DeflateEncoder;
use flate2::Compression;

use super::{Reader, Writer, BUFFER};
use crate::error::Result;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    let source = BufReader::with_capacity(BUFFER, input);
    Ok(Box::new(DeflateDecoder::new(source)))
}

pub fn encoder(level: u8, out: Writer) -> Result<Writer> {
    Ok(Box::new(DeflateEncoder::new(out, Compression::new(level.min(9) as u32))))
}
