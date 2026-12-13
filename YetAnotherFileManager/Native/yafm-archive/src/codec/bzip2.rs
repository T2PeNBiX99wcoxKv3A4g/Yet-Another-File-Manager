//! BZip2, a block-sorting compressor used by ZIP, TAR and the `.bz2` stream.



use bzip2::read::BzDecoder;
use bzip2::write::BzEncoder;
use bzip2::Compression;

use super::{Reader, Writer};
use crate::error::Result;

pub fn decoder(input: Reader, _size: Option<u64>) -> Result<Reader> {
    Ok(Box::new(BzDecoder::new(input)))
}

pub fn encoder(level: u8, out: Writer) -> Result<Writer> {
    Ok(Box::new(BzEncoder::new(out, Compression::new(level.min(9) as u32))))
}
