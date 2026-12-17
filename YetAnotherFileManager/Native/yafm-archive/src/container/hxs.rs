//! Microsoft compiled help index (HXS) files and the shared ITOLITLS container.
//!
//! 7-Zip groups `hxs`, `hxi`, `hxr`, `hxq`, `hxw` and `lit` under one `Hxs` handler because they
//! share the Microsoft Help 2.x / Reader `ITOLITLS` container. Its primary header starts with the
//! ASCII signature `ITOLITLS`, a little-endian version word (1), the header length (`0x28`) and a
//! piece count, followed by a table of section offsets. The directory is an `IFCM` block holding
//! `AOLL` listing chunks whose entries are encoded integers, and content lives either uncompressed
//! in section 0 or in streams transformed with LZX (or DES for protected LIT books).
//!
//! Only the signature is implemented here. Parsing and resolving the ITOLITLS directory, streams
//! and LZX resets without a real sample to verify against risks returning wrong bytes, so `open`
//! reports the format as unsupported rather than guessing. The signature follows 7-Zip's bytes
//! (`ITOLITLS`, version 1, primary header length `0x28`), which is specific enough not to collide
//! with ordinary text or other containers.

use std::fs::File;
use std::io::Read;
use std::path::Path;

use super::{Archive, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

const SIGNATURE: &[u8; 8] = b"ITOLITLS";
const VERSION: u32 = 1;
const PRIMARY_HEADER_SIZE: u32 = 0x28;
const PROBE: usize = 16;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    if head.len() < PROBE || &head[..8] != SIGNATURE {
        return None;
    }
    let version = u32::from_le_bytes([head[8], head[9], head[10], head[11]]);
    let header_size = u32::from_le_bytes([head[12], head[13], head[14], head[15]]);
    (version == VERSION && header_size == PRIMARY_HEADER_SIZE).then_some(Format::Hxs)
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let mut head = [0u8; PROBE];
    file.read_exact(&mut head).map_err(|error| {
        Error::Damaged(format!(
            "the file is too short for an ITOLITLS primary header: {error}"
        ))
    })?;
    if signature(&head).is_none() {
        return Err(Error::Damaged(
            "this is not a Microsoft Help 2.x/LIT ITOLITLS container".to_string(),
        ));
    }
    Err(Error::Unsupported(
        "HXS/LIT (ITOLITLS) containers are recognised but not extracted by this reader".to_string(),
    ))
}
