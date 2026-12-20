//! The archive engine behind Yet Another File Manager.
//!
//! Everything that knows an archive's *structure* lives here: the container formats are written in
//! this crate, while the compressors themselves are borrowed from libraries (`flate2`, `bzip2`,
//! `xz2`, `zstd`, `lzma-rs`, `ppmd-rust`) behind the [`codec`] boundary. Keeping the two apart is
//! what lets one engine read and write every format the window offers, instead of the pile of
//! per-format backends the window used to carry.
//!
//! The public shape is deliberately small:
//!
//! * [`detect`] names a file's format, by its signature first and its extension only as a fallback.
//! * [`open`] returns an [`Archive`]: the entries plus a way to extract one at a time.
//! * [`create`] returns an [`ArchiveWriter`]: add entries, finish.
//! * [`extract_in_place`] empties an archive as it unpacks it, so the room a full disk does not have
//!   is handed back member by member instead of needed all at once.
//!
//! None of the containers load an entry into memory: [`Archive::extract`] streams, and a format that
//! can answer a random read implements [`Archive::extract_range`], which is what a huge archive wants
//! when the page only needs one slice of a member.

pub mod codec;
pub mod container;
pub mod error;
pub mod format;

use std::path::Path;

pub use container::{
    Archive,
    ArchiveWriter,
    CreateOptions,
    Encryption,
    Entry,
    InPlaceOptions,
    Method,
    OpenOptions,
    probe_encryption,
};
pub use error::{Error, Result};
pub use format::Format;

/// Opens any archive this engine understands.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    container::open(path, options)
}

/// Starts an archive of the given format.
pub fn create(format: Format, path: &Path, options: CreateOptions) -> Result<Box<dyn ArchiveWriter>> {
    container::create(format, path, options)
}

/// Extracts every member into `destination`, truncating the archive as each member is done.
///
/// The archive is deleted when nothing is left of it, so the space it held is handed back while the
/// extraction runs. `progress` is told the bytes written so far out of the total uncompressed bytes
/// and the name of the member being written; `cancel` is asked before each member, and a
/// cancellation closes what is left so the rest still opens.
pub fn extract_in_place(
    archive: &Path,
    destination: &Path,
    options: &InPlaceOptions,
    progress: &mut dyn FnMut(u64, u64, &str),
    cancel: &dyn Fn() -> bool,
) -> Result<usize> {
    container::extract_in_place(archive, destination, options, progress, cancel)
}

/// The format a file is, from its signature and then its name.
pub fn detect(path: &Path) -> Result<Format> {
    format::detect(path)
}
