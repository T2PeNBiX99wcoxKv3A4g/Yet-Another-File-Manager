//! In-place extraction: an archive that gives its members up from its tail.
//!
//! Unpacking an archive normally needs room for the archive *and* for everything inside it, which is
//! exactly what a nearly full disk cannot offer. These containers can be read from the back instead:
//! the last member is still whole on its own, so once it is out and verified, everything from its
//! local header on is dead weight and the file can be cut there. The archive shrinks member by
//! member and is deleted when the last one has come out, so the space it held is handed back as the
//! extraction proceeds.
//!
//! What makes this possible is the index in memory. ZIP's central directory sits *after* the
//! members, so cutting the last member also removes the directory — which is harmless because it was
//! parsed when the archive was opened, and Zip64 offsets are 64-bit, so no offset is lost to the
//! 32-bit fields. TAR has no index at all: each header says where its member is, so the cut lands on
//! a header, and a PAX or GNU long-name header counts as part of the member it describes.
//!
//! A cancellation has to leave something readable behind, so the prefix is closed again: ZIP gets a
//! fresh central directory and end record for the members still below the cut, and TAR gets the two
//! zero blocks that end a volume. A member that fails is a different matter: its cut is not made at
//! all, so the archive is left exactly as it was before that member.

use std::cmp::Reverse;
use std::fs::{File, OpenOptions as FileOptions};
use std::io::{BufWriter, Write};
use std::path::{Path, PathBuf};

use super::{Archive, Entry, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// What an in-place extraction needs beyond the file itself.
#[derive(Clone, Debug, Default)]
pub struct InPlaceOptions {
    pub password: Option<String>,
    /// A code page the visitor chose for the legacy formats; UTF-8 when nothing is set.
    pub codepage: Option<&'static encoding_rs::Encoding>,
}

impl From<&InPlaceOptions> for OpenOptions {
    fn from(options: &InPlaceOptions) -> Self {
        Self {
            password: options.password.clone(),
            codepage: options.codepage,
        }
    }
}

/// A container that can be taken apart from its tail.
pub(crate) trait Drain: Archive {
    /// Where each member — with the metadata headers that belong to it — begins in the file, in entry
    /// order.
    fn offsets(&self) -> Vec<u64>;

    /// Cuts the file at `at`: everything from there on has already been handed back.
    fn cut(&mut self, at: u64) -> Result<()>;

    /// Closes the file again after it was cut to `length`, so that what is left still opens as a
    /// whole archive.
    fn seal(&mut self, length: u64) -> Result<()>;
}

/// Extracts every member into `destination`, truncating the archive as each member is done.
///
/// The members come out from the back, because that is the only order in which every cut is the
/// file's new end. Each member is verified by its container's own extraction before the file is cut,
/// so an archive that is damaged leaves the damage where it is instead of losing the members behind
/// it.
///
/// The archive file is deleted when nothing is left of it. `progress` is told the bytes written
/// so far out of the archive's total uncompressed bytes, and the name of the member being written;
/// it is called while a large member streams as well as when each member lands. Cancelling stops
/// before the next member, closes what is left and answers [`Error::Cancelled`].
pub fn extract_in_place(
    archive: &Path,
    destination: &Path,
    options: &InPlaceOptions,
    progress: &mut dyn FnMut(u64, u64, &str),
    cancel: &dyn Fn() -> bool,
) -> Result<usize> {
    let mut drain = open(archive, options)?;

    drain_into(&mut *drain, archive, destination, progress, cancel)
}

/// The container at `path`, opened so that the member it hands back can be cut away once it is out.
///
/// Only the formats whose members can be handed back from the end are here; the rest answer
/// [`Error::Unsupported`], and so does a ZIP made of several parts, because there is no single file
/// to cut.
fn open(path: &Path, options: &InPlaceOptions) -> Result<Box<dyn Drain>> {
    let format = crate::format::detect(path)?;
    let options = OpenOptions::from(options);

    match format {
        Format::Zip => super::zip::open_for_drain(path, options),
        Format::Tar => super::tar::open_for_drain(path, options),
        other => Err(Error::Unsupported(format!("extracting {other:?} in place"))),
    }
}

/// How often a streaming member reports progress, in bytes.
const STEP: u64 = 1024 * 1024;
/// How much a member's writes are buffered before reaching the file.
const BUFFER: usize = 128 * 1024;

/// The extraction itself, which is the same walk for every container that knows how to be cut.
fn drain_into(
    archive: &mut dyn Drain,
    archive_path: &Path,
    destination: &Path,
    progress: &mut dyn FnMut(u64, u64, &str),
    cancel: &dyn Fn() -> bool,
) -> Result<usize> {
    let entries = archive.entries().to_vec();
    let offsets = archive.offsets();
    let total_bytes: u64 = entries
        .iter()
        .filter(|entry| !entry.is_directory)
        .map(|entry| entry.size)
        .fold(0u64, u64::saturating_add);

    // From the back: the first member taken out is the last one in the file, so every cut is a
    // truncation and nothing has to be moved.
    let mut order: Vec<usize> = (0..entries.len()).collect();
    order.sort_by_key(|&index| Reverse(offsets[index]));

    let mut done = 0usize;
    let mut done_bytes = 0u64;
    let mut cut = None;

    for index in order {
        if cancel() {
            return Err(stop(archive, archive_path, cut));
        }

        let entry = &entries[index];
        let written = match write_member(
            archive,
            index,
            entry,
            destination,
            done_bytes,
            total_bytes,
            progress,
        ) {
            Ok(written) => written,
            Err(error) => return Err(closed_after(archive, archive_path, cut, error)),
        };

        if let Err(error) = archive.cut(offsets[index]) {
            return Err(closed_after(archive, archive_path, cut, error));
        }
        cut = Some(offsets[index]);

        done_bytes = done_bytes.saturating_add(written);
        done += 1;
        progress(done_bytes, total_bytes, &entry.name);
    }

    // Every member is out, so the archive holds nothing at all: its file goes, and its space with it.
    std::fs::remove_file(archive_path)?;

    Ok(done)
}

/// The error a cancellation ends with, once what is left of the archive has been made readable
/// again.
///
/// A rebuild that fails is the more urgent news and replaces the cancellation, because the file may
/// no longer open and only the caller can say what to do about that.
fn stop(archive: &mut dyn Drain, archive_path: &Path, cut: Option<u64>) -> Error {
    closed_after(archive, archive_path, cut, Error::Cancelled)
}

/// Closes what is left of an archive after a failure or cancellation, keeping `error` unless the
/// file can no longer be sealed, in which case that harder failure is the news.
fn closed_after(
    archive: &mut dyn Drain,
    archive_path: &Path,
    cut: Option<u64>,
    error: Error,
) -> Error {
    // Nothing was taken out, so the archive is untouched and still whole.
    let Some(length) = cut else {
        return error;
    };

    // A cut at the very first byte leaves nothing to close, so there is no archive to keep.
    if length == 0 {
        return match std::fs::remove_file(archive_path) {
            Ok(()) => error,
            Err(seal_error) => Error::Io(seal_error),
        };
    }

    match archive.seal(length) {
        Ok(()) => error,
        Err(seal_error) => seal_error,
    }
}

/// Hands one member back to disk, under the destination and with the name it carries, and answers
/// the bytes written. A streaming member reports progress as it writes.
fn write_member(
    archive: &mut dyn Drain,
    index: usize,
    entry: &Entry,
    destination: &Path,
    base: u64,
    total: u64,
    progress: &mut dyn FnMut(u64, u64, &str),
) -> Result<u64> {
    let path = under(destination, &entry.name)?;

    if entry.is_directory {
        // A folder is made, and one that is already there is the same folder; a file in its place is
        // something this would overwrite.
        if path.exists() && !path.is_dir() {
            return Err(existing(&path));
        }

        std::fs::create_dir_all(&path)?;
        return Ok(0);
    }

    if let Some(parent) = path.parent() {
        if !parent.as_os_str().is_empty() {
            std::fs::create_dir_all(parent)?;
        }
    }

    // A member never lands on a file that is already there: the one on disk is somebody's.
    let mut file = match FileOptions::new().write(true).create_new(true).open(&path) {
        Ok(file) => file,
        Err(error) if error.kind() == std::io::ErrorKind::AlreadyExists => {
            return Err(existing(&path))
        }
        Err(error) => return Err(Error::Io(error)),
    };

    let (result, finished) = {
        let mut writer = ProgressWriter {
            file: BufWriter::with_capacity(BUFFER, &mut file),
            name: &entry.name,
            progress,
            total,
            done: base,
            next: base.saturating_add(STEP),
            written: 0,
        };
        let result = archive.extract(index, &mut writer);
        let finished = writer.finish();
        (result, finished)
    };
    let result = match (result, finished) {
        (Err(error), _) => Err(error),
        (Ok(()), Ok(written)) => Ok(written),
        (Ok(()), Err(error)) => Err(Error::Io(error)),
    };

    match result {
        Ok(written) => Ok(written),
        Err(error) => {
            // A member that failed is not a member that came out: the half-written file goes, so the
            // name is free for the attempt the caller will make again.
            drop(file);
            std::fs::remove_file(&path).ok();
            Err(error)
        }
    }
}

/// The file a streaming member writes into, reporting progress as bytes cross a step.
struct ProgressWriter<'a> {
    file: BufWriter<&'a mut File>,
    name: &'a str,
    progress: &'a mut dyn FnMut(u64, u64, &str),
    total: u64,
    done: u64,
    next: u64,
    written: u64,
}

impl ProgressWriter<'_> {
    /// Flushes the buffered tail and answers the bytes accepted for the member.
    fn finish(mut self) -> std::io::Result<u64> {
        let written = self.written;
        self.file.flush()?;
        Ok(written)
    }
}

impl std::io::Write for ProgressWriter<'_> {
    fn write(&mut self, buffer: &[u8]) -> std::io::Result<usize> {
        let written = self.file.write(buffer)?;
        self.done = self.done.saturating_add(written as u64);
        self.written = self.written.saturating_add(written as u64);

        if self.done >= self.next {
            self.next = self.done.saturating_add(STEP);
            (self.progress)(self.done, self.total, self.name);
        }

        Ok(written)
    }

    fn flush(&mut self) -> std::io::Result<()> {
        self.file.flush()
    }
}

/// The path a member's name takes under the destination.
///
/// Both separators are read as separators, because a ZIP keeps the names the platform that wrote it
/// used, and a name that climbs out of the destination is refused rather than followed.
fn under(destination: &Path, name: &str) -> Result<PathBuf> {
    let mut path = destination.to_path_buf();

    for part in name.split(['/', '\\']) {
        match part {
            "" | "." => {}
            ".." => {
                return Err(Error::InvalidName(format!(
                    "{name} climbs out of the destination"
                )))
            }
            part => path.push(part),
        }
    }

    Ok(path)
}

/// What an extraction answers when the member it would write is already on disk.
fn existing(path: &Path) -> Error {
    Error::Other(format!("{} already exists", path.display()))
}
