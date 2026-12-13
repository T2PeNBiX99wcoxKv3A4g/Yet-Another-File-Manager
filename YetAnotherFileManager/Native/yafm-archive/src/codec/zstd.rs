//! Zstandard: frame-based, parallel-friendly, and the one modern codec 7-Zip and Bandizip both read.



use super::{Reader, Writer};
use crate::error::Result;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    Ok(Box::new(zstd::stream::read::Decoder::new(input)?))
}

pub fn encoder(level: u8, out: Writer) -> Result<Writer> {
    let level = i32::from(level).clamp(1, 22);
    Ok(Box::new(zstd::stream::write::Encoder::new(out, level)?.auto_finish()))
}
