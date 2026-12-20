//! The archive engine's C ABI, so the window can list, extract and create archives without a
//! managed archive library behind it.
//!
//! # Marshalling
//!
//! Every string crosses the boundary as UTF-8 in a `pointer + length` pair, unlike the older entry
//! points of this library, which take UTF-16. A null pointer with a zero length is the empty string,
//! which is how an absent password is passed. `yafm_archive_create` is the one exception: its
//! options have no length argument, so they are a NUL-terminated C string.
//!
//! Every returned string is the library's own allocation and is released with
//! [`yafm_archive_free_string`], never with the system allocator.
//!
//! # Handles
//!
//! A handle is opaque and starts on one of the two calls that make one: [`yafm_archive_open`] for
//! reading, [`yafm_archive_create`] for writing. [`yafm_archive_close`] frees either kind, so the
//! caller never says which it holds. One thread uses a handle at a time: the engine keeps the file
//! and its index inside it, and two threads sharing one would interleave their reads. Nothing marks
//! the handle as busy, so the caller is the one that has to keep that promise.
//!
//! # Format codes
//!
//! [`yafm_archive_create`] takes the format as a number, because a closed set of writers is easier
//! to spell than another string:
//!
//! | code | format  | extension  |
//! |------|---------|------------|
//! | 1    | ZIP     | `.zip`     |
//! | 2    | 7z      | `.7z`      |
//! | 3    | TAR     | `.tar`     |
//! | 4    | tar.gz  | `.tar.gz`  |
//! | 5    | tar.bz2 | `.tar.bz2` |
//! | 6    | tar.xz  | `.tar.xz`  |
//! | 7    | tar.zst | `.tar.zst` |
//!
//! Anything else is [`Error::Unsupported`]. Opening needs no code: the engine reads the format off
//! the file's signature.
//!
//! # Status codes
//!
//! Every call that returns an `i32` answers with one of these, which mirror [`Error`]:
//!
//! | code | meaning           | [`Error`]                   |
//! |------|-------------------|-----------------------------|
//! | 0    | success           | -                           |
//! | 1    | unsupported       | `Unsupported`               |
//! | 2    | damaged archive   | `Damaged`                   |
//! | 3    | password required | `PasswordRequired`          |
//! | 4    | wrong password    | `WrongPassword`             |
//! | 5    | i/o failure       | `Io`                        |
//! | 6    | cancelled         | `Cancelled`                 |
//! | 7    | anything else     | `InvalidName`, `Other`, ... |
//!
//! The calls that hand back a handle or a string answer with null instead, and the reason is read
//! from [`yafm_archive_last_error`]. That string is thread-local: only a failing call replaces it,
//! and the pointer it returns stays valid until the next failure on the same thread.
//!
//! # Create options
//!
//! [`yafm_archive_create`] takes the writer's settings as JSON:
//!
//! ```json
//! { "method": "deflate", "level": 6, "encryption": "aes256", "password": "secret", "encryptHeader": false }
//! ```
//!
//! * `method` is `store`, `deflate`, `deflate64`, `bzip2`, `lzma`, `lzma2`, `xz`, `ppmd`, `zstd` or
//!   `lzx`. Whether a container can write it is the container's decision, and a method it cannot
//!   write fails with [`Error::Unsupported`].
//! * `level` is 0 to 9.
//! * `encryption` is `none`, `zipcrypto`, `aes128`, `aes192` or `aes256`.
//! * `password` is a string, or null for none.
//! * `encryptHeader` is a boolean; true seals a 7z archive's header and file names behind AES-256,
//!   which needs `encryption: "aes256"` and a non-empty `password`. Containers without a sealed
//!   header fail with [`Error::Unsupported`].
//! * `threads` is how many cores a parallel compressor may use; 0 means the machine's count.
//!
//! Every field is optional and an empty document takes the engine's defaults. An unknown key, an
//! unknown method name or a malformed value fails instead of being ignored, so a typo cannot
//! quietly produce an uncompressed archive.
//!
//! # Progress
//!
//! Extraction reports through an optional callback:
//!
//! ```c
//! int (*)(uint64_t done, uint64_t total, const uint8_t *name, size_t name_len, void *user)
//! ```
//!
//! `name` is the member's name, not NUL-terminated, and borrowed for the duration of the call. A
//! non-zero return cancels the extraction, which ends with status 6.
//!
//! # In-place extraction
//!
//! [`yafm_archive_extract_in_place`] empties an archive as it unpacks it: the members come out from
//! the back of the file and the archive is cut down after each one, so a disk that could not hold the
//! archive and its contents at the same time can still unpack it. The archive file is deleted when
//! nothing is left of it.
//!
//! It takes a path rather than a handle, because the file it reads is the file it rewrites. The
//! members come out under `destination`, never over a file that is already there. A member that
//! fails — a bad CRC, an i/o error — is left in the archive: the cut behind it is not made, so the
//! archive is exactly what it was before that member.
//!
//! For this call the progress callback counts uncompressed bytes written so far out of the
//! archive's total, while a large member streams as well as when each member lands, and `name` is
//! the member being written. Cancelling stops before the next member, closes what is left so it
//! still opens as a complete archive, and ends with status 6.
//!
//! A ZIP and a plain TAR can be emptied this way. Anything else answers with status 1: another
//! format, a compressed TAR (`.tar.gz` and friends, whose offsets live in the decompressed stream),
//! and a ZIP split into several parts (there is no single file to cut).
//!
//! # Panics
//!
//! Every exported function catches a panic and reports it as a failure, because an abort in this
//! library would take the whole file manager down with it. The release profile therefore keeps the
//! default `panic = "unwind"`.

use std::cell::{Cell, RefCell};
use std::ffi::{c_char, c_void, CStr, CString};
use std::fs::{self, File};
use std::io::{self, BufWriter, Write};
use std::panic::{catch_unwind, AssertUnwindSafe};
use std::path::Path;

use encoding_rs::Encoding;
use serde::Serialize;
use serde_json::Value;
use yafm_archive::{
    Archive, ArchiveWriter, CreateOptions, Encryption, Entry, Error, Format, InPlaceOptions, Method,
    OpenOptions, Result,
};

/// `done` out of `total` bytes were written for the member called `name`; a non-zero return cancels.
pub type ProgressCallback =
    extern "C" fn(done: u64, total: u64, name: *const u8, name_len: usize, user: *mut c_void) -> i32;

/// One member in a [`yafm_archive_add_batch`] call.
///
/// `name_offset`/`name_len` and, for a file, `source_offset`/`source_len` address UTF-8 byte slices
/// inside the batch's `arena`. `flags` bit 0 marks a directory, whose source range, `size` and
/// `modified` are ignored; with bit 0 clear the entry is a file. All other flag bits are reserved
/// and ignored.
#[repr(C)]
#[derive(Clone, Copy, Debug)]
pub struct YafmArchiveAddEntry {
    pub name_offset: u32,
    pub name_len: u32,
    pub source_offset: u32,
    pub source_len: u32,
    pub size: u64,
    pub modified: i64,
    /// Bit 0 set means a directory member; bit 0 clear means a file.
    pub flags: u64,
}

/// How often an extraction reports progress, in bytes. The first and the last report always happen,
/// so a small member still shows its start and its end.
const STEP: u64 = 1024 * 1024;

/// The status a failure without a code of its own is reported as.
const OTHER: i32 = 7;

/// An open archive, or one being written.
///
/// The value is opaque: it has no fields the caller may read, and its layout is this library's
/// business. [`yafm_archive_close`] frees it.
pub struct ArchiveHandle {
    inner: Kind,
}

/// The writer [`yafm_archive_create`] returns. It is the same value as an [`ArchiveHandle`], because
/// one close has to free either without the caller saying which one it holds.
pub type WriterHandle = ArchiveHandle;

enum Kind {
    /// Open for reading, with the index already parsed.
    Reader(Box<dyn Archive>),
    /// Open for writing; the writer is gone once it has been finished.
    Writer(Option<Box<dyn ArchiveWriter>>),
}

thread_local! {
    /// Why the last call on this thread failed. Kept as a `CString` so the pointer handed out stays
    /// valid until the next call replaces it.
    static LAST_ERROR: RefCell<CString> = RefCell::new(CString::default());
}

// ---------------------------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------------------------

/// Opens any archive the engine understands. Returns null on failure.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_open(
    path: *const u8,
    path_len: usize,
    password: *const u8,
    password_len: usize,
    codepage: u32,
) -> *mut ArchiveHandle {
    caught(std::ptr::null_mut(), || {
        handle(open(path, path_len, password, password_len, codepage))
    })
}

/// The archive's index as JSON, an array of
/// `{index,name,isDirectory,size,compressed,method,encrypted,modified,attributes}`. Returns null on
/// failure; release the string with [`yafm_archive_free_string`].
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_list(handle: *mut ArchiveHandle) -> *mut c_char {
    caught(std::ptr::null_mut(), || string(list(handle)))
}

/// Extracts one member into `out_path`, creating the folders on the way. A directory member becomes
/// the directory itself.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_extract(
    handle: *mut ArchiveHandle,
    index: usize,
    out_path: *const u8,
    out_len: usize,
    progress: Option<ProgressCallback>,
    user: *mut c_void,
) -> i32 {
    caught(OTHER, || {
        status(extract(handle, index, out_path, out_len, progress, user))
    })
}

/// Writes `len` bytes starting at `offset` of one member into `out_path`. Formats whose members are
/// one solid stream answer with status 1.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_extract_range(
    handle: *mut ArchiveHandle,
    index: usize,
    offset: u64,
    len: usize,
    out_path: *const u8,
    out_len: usize,
    progress: Option<ProgressCallback>,
    user: *mut c_void,
) -> i32 {
    caught(OTHER, || {
        status(extract_range(
            handle, index, offset, len, out_path, out_len, progress, user,
        ))
    })
}

/// Empties `path` into `destination`: every member is written out under its own name and the archive
/// is cut down behind it, so the file shrinks as the extraction runs. The archive is deleted when
/// nothing is left of it.
///
/// For this call `done` and `total` count uncompressed bytes written so far and in the archive,
/// reported while a large member streams and after each member lands; `name` is the member being
/// written. A non-zero return cancels before the next member: what is still inside is closed again
/// and opens as a whole archive, and the call answers with status 6.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_extract_in_place(
    path: *const u8,
    path_len: usize,
    destination: *const u8,
    dest_len: usize,
    password: *const u8,
    password_len: usize,
    codepage: u32,
    progress: Option<ProgressCallback>,
    user: *mut c_void,
) -> i32 {
    caught(OTHER, || {
        status(in_place(
            path,
            path_len,
            destination,
            dest_len,
            password,
            password_len,
            codepage,
            progress,
            user,
        ))
    })
}

/// Starts a new archive. `format` follows the table at the top of this module and `options_json` is
/// the writer's settings, a NUL-terminated C string that may be null. Returns null on failure.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_create(
    format: u32,
    path: *const u8,
    path_len: usize,
    options_json: *const c_char,
) -> *mut WriterHandle {
    caught(std::ptr::null_mut(), || {
        handle(create(format, path, path_len, options_json))
    })
}

/// Adds one file from disk under the name it gets inside the archive. `size` is the number of bytes
/// to read and must match the file; `modified` is Unix milliseconds, or a value that is zero or
/// below for "now".
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_add_file(
    handle: *mut ArchiveHandle,
    name: *const u8,
    name_len: usize,
    source_path: *const u8,
    source_len: usize,
    size: u64,
    modified: i64,
) -> i32 {
    caught(OTHER, || {
        status(add_file(
            handle, name, name_len, source_path, source_len, size, modified,
        ))
    })
}

/// Adds an empty directory member, which is what keeps an empty folder in the archive.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_add_directory(
    handle: *mut ArchiveHandle,
    name: *const u8,
    name_len: usize,
) -> i32 {
    caught(OTHER, || status(add_directory(handle, name, name_len)))
}

/// Adds several members to a writer in one call.
///
/// `entries` and `arena` are borrowed only for the call. The whole batch is structurally validated
/// before the writer is touched: every member's name slice, and every file's source slice, must
/// lie inside `[arena, arena + arena_len)` and be valid UTF-8, and every directory's name must
/// likewise be valid UTF-8. A structurally invalid batch fails with [`OTHER`] without adding any
/// member. Directory entries (`flags` bit 0 set) add a directory with only their name, ignoring
/// their source range, `size` and `modified`; any other entry is a file added from its source path,
/// `size` and `modified` (Unix milliseconds; zero or below means "now").
///
/// Entries are processed in order; the first filesystem or engine failure stops the batch and
/// returns its status, leaving any earlier members already added. `progress`, when present, is
/// called after each file is added with the running count of files done, the total file count
/// (directories are not counted or reported), the member's name bytes and `user`. A non-zero
/// return cancels the batch immediately with status 6 and leaves earlier members written. An empty
/// batch succeeds with status 0. A null handle, a null `entries` with a non-zero count, a null
/// `arena` with a non-zero length, or an out-of-range offset/length fails with [`OTHER`].
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_add_batch(
    handle: *mut ArchiveHandle,
    entries: *const YafmArchiveAddEntry,
    entry_count: usize,
    arena: *const u8,
    arena_len: usize,
    progress: Option<ProgressCallback>,
    user: *mut c_void,
) -> i32 {
    caught(OTHER, || {
        status(add_batch(
            handle, entries, entry_count, arena, arena_len, progress, user,
        ))
    })
}

/// Writes the end of the archive and closes it. The handle stays alive until
/// [`yafm_archive_close`].
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_finish(handle: *mut ArchiveHandle) -> i32 {
    caught(OTHER, || status(finish(handle)))
}

/// Frees either kind of handle. An archive that was never finished is left as a partial file.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_close(handle: *mut ArchiveHandle) {
    if handle.is_null() {
        return;
    }

    caught((), || drop(Box::from_raw(handle)));
}

/// Why the last call on this thread failed, as a NUL-terminated string. It is empty until something
/// fails, only a failing call replaces it, and the pointer stays valid until the next failure on
/// this thread.
#[no_mangle]
pub extern "C" fn yafm_archive_last_error() -> *mut c_char {
    LAST_ERROR.with(|slot| slot.borrow().as_ptr() as *mut c_char)
}

/// Frees a string this module returned. Null is ignored.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_free_string(text: *mut c_char) {
    if !text.is_null() {
        drop(CString::from_raw(text));
    }
}

/// Probes what the engine can do with the file at `path`, without opening or listing it. Returns a
/// JSON object `{isArchive,format,writable,supportsEncoding,supportsExtraction,supportsInPlace}`,
/// or null on failure; release the string with [`yafm_archive_free_string`]. A missing path or a
/// directory answers an object with `isArchive: false`.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_capabilities(path: *const u8, path_len: usize) -> *mut c_char {
    caught(std::ptr::null_mut(), || string(capabilities_json(path, path_len)))
}

/// Whether the archive at `path` needs a password, using a metadata-only probe where the format
/// allows one. Returns 1 when encrypted and 0 when not, unreadable or unsupported. A password
/// refusal counts as encrypted, matching what the full listing reports.
#[no_mangle]
pub unsafe extern "C" fn yafm_archive_is_encrypted(path: *const u8, path_len: usize) -> i32 {
    caught(0, || match probe(path, path_len) {
        Ok(true) | Err(Error::PasswordRequired) | Err(Error::WrongPassword) => 1,
        _ => 0,
    })
}

// ---------------------------------------------------------------------------------------------
// Capabilities
// ---------------------------------------------------------------------------------------------

/// One file's archive capabilities as the window reads them. The key names are the contract.
#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct CapabilitiesJson {
    is_archive: bool,
    format: String,
    writable: bool,
    supports_encoding: bool,
    supports_extraction: bool,
    supports_in_place: bool,
}

impl From<yafm_archive::format::Capabilities> for CapabilitiesJson {
    fn from(capabilities: yafm_archive::format::Capabilities) -> Self {
        Self {
            is_archive: capabilities.is_archive,
            format: capabilities.format,
            writable: capabilities.writable,
            supports_encoding: capabilities.supports_encoding,
            supports_extraction: capabilities.supports_extraction,
            supports_in_place: capabilities.supports_in_place,
        }
    }
}

unsafe fn capabilities_json(path: *const u8, path_len: usize) -> Result<String> {
    let path = text(path, path_len)?;
    let capabilities = yafm_archive::format::capabilities(Path::new(path));
    serde_json::to_string(&CapabilitiesJson::from(capabilities))
        .map_err(|error| Error::Other(error.to_string()))
}

/// Metadata-only encryption probe for the window's folder badge.
unsafe fn probe(path: *const u8, path_len: usize) -> Result<bool> {
    let path = text(path, path_len)?;
    yafm_archive::probe_encryption(Path::new(path), OpenOptions::default())
}

// ---------------------------------------------------------------------------------------------
// Opening
// ---------------------------------------------------------------------------------------------

unsafe fn open(
    path: *const u8,
    path_len: usize,
    password: *const u8,
    password_len: usize,
    codepage: u32,
) -> Result<*mut ArchiveHandle> {
    let path = text(path, path_len)?;
    let password = text(password, password_len)?;

    let options = OpenOptions {
        password: if password.is_empty() {
            None
        } else {
            Some(password.to_string())
        },
        codepage: encoding_for(codepage),
    };

    let archive = yafm_archive::open(Path::new(path), options)?;

    Ok(Box::into_raw(Box::new(ArchiveHandle {
        inner: Kind::Reader(archive),
    })))
}

/// The encoding a Windows code page number names, for the legacy formats whose members store name
/// bytes instead of text. Zero and 65001 leave it to the engine, whose default is UTF-8.
fn encoding_for(codepage: u32) -> Option<&'static Encoding> {
    let label = match codepage {
        0 | 65001 => return None,
        866 => "ibm866",
        874 => "windows-874",
        932 => "shift_jis",
        936 => "gbk",
        949 => "euc-kr",
        950 => "big5",
        20866 => "koi8-r",
        21866 => "koi8-u",
        10000 => "macintosh",
        10007 => "x-mac-cyrillic",
        54936 => "gb18030",
        // The 1250-family code pages are their own labels, and the rest have no name here.
        other => return Encoding::for_label(format!("windows-{other}").as_bytes()),
    };

    Encoding::for_label(label.as_bytes())
}

// ---------------------------------------------------------------------------------------------
// Listing
// ---------------------------------------------------------------------------------------------

/// One member as the caller reads it. The key names are the contract, so they are spelled out
/// rather than left to the engine's own field names.
#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Listed {
    index: usize,
    name: String,
    is_directory: bool,
    size: u64,
    compressed: u64,
    method: String,
    encrypted: bool,
    modified: Option<i64>,
    attributes: u32,
}

impl Listed {
    fn of(entry: &Entry) -> Self {
        Self {
            index: entry.index,
            name: entry.name.clone(),
            is_directory: entry.is_directory,
            size: entry.size,
            compressed: entry.compressed,
            method: method_name(entry.method).to_string(),
            encrypted: entry.encrypted,
            modified: entry.modified,
            attributes: entry.attributes,
        }
    }
}

unsafe fn list(handle: *mut ArchiveHandle) -> Result<String> {
    let archive = reader(handle)?;

    let entries: Vec<Listed> = archive.entries().iter().map(Listed::of).collect();
    serde_json::to_string(&entries).map_err(|error| Error::Other(error.to_string()))
}

/// How a compression method is spelled in the index and accepted in the create options.
fn method_name(method: Method) -> &'static str {
    match method {
        Method::Store => "store",
        Method::Deflate => "deflate",
        Method::Deflate64 => "deflate64",
        Method::Bzip2 => "bzip2",
        Method::Lzma => "lzma",
        Method::Lzma2 => "lzma2",
        Method::Xz => "xz",
        Method::Ppmd => "ppmd",
        Method::Zstd => "zstd",
        Method::Lzx => "lzx",
        // A container's own method this engine has no name for, which no caller can ask for.
        Method::Unknown(_) => "unknown",
    }
}

// ---------------------------------------------------------------------------------------------
// Extracting
// ---------------------------------------------------------------------------------------------

unsafe fn extract(
    handle: *mut ArchiveHandle,
    index: usize,
    out_path: *const u8,
    out_len: usize,
    progress: Option<ProgressCallback>,
    user: *mut c_void,
) -> Result<()> {
    let path = text(out_path, out_len)?;
    let archive = reader(handle)?;
    let entry = member(&**archive, index)?;

    let Some(mut sink) = Sink::open(&entry, path, entry.size, progress, user)? else {
        return Ok(());
    };

    let result = archive.extract(index, &mut sink);
    sink.settle(result)
}

// The exported call takes the slice as four values plus its progress pair, which is the ABI the
// caller has; splitting it would only move the count somewhere else.
#[allow(clippy::too_many_arguments)]
unsafe fn extract_range(
    handle: *mut ArchiveHandle,
    index: usize,
    offset: u64,
    len: usize,
    out_path: *const u8,
    out_len: usize,
    progress: Option<ProgressCallback>,
    user: *mut c_void,
) -> Result<()> {
    let path = text(out_path, out_len)?;
    let archive = reader(handle)?;
    let entry = member(&**archive, index)?;

    let Some(mut sink) = Sink::open(&entry, path, len as u64, progress, user)? else {
        return Ok(());
    };

    let result = archive.extract_range(index, offset, len, &mut sink);
    sink.settle(result)
}

/// The member at `index`, cloned so the archive itself is free for the extraction below.
fn member(archive: &dyn Archive, index: usize) -> Result<Entry> {
    archive
        .entries()
        .get(index)
        .cloned()
        .ok_or_else(|| Error::Other(format!("the archive has no member {index}")))
}

/// The in-place drain, with the caller's callback turned into the two things the engine asks: a
/// report for each member that comes out, and a flag that says the caller has had enough.
///
/// The callback is asked after a member has landed, so the cancellation it causes stops the run
/// before the next one is written or cut.
#[allow(clippy::too_many_arguments)]
unsafe fn in_place(
    path: *const u8,
    path_len: usize,
    destination: *const u8,
    dest_len: usize,
    password: *const u8,
    password_len: usize,
    codepage: u32,
    progress: Option<ProgressCallback>,
    user: *mut c_void,
) -> Result<usize> {
    let path = text(path, path_len)?;
    let destination = text(destination, dest_len)?;
    let password = text(password, password_len)?;

    let options = InPlaceOptions {
        password: if password.is_empty() {
            None
        } else {
            Some(password.to_string())
        },
        codepage: encoding_for(codepage),
    };

    let stop = Cell::new(false);

    let mut report = |done: u64, total: u64, name: &str| {
        if let Some(callback) = progress {
            if callback(done, total, name.as_ptr(), name.len(), user) != 0 {
                stop.set(true);
            }
        }
    };

    yafm_archive::extract_in_place(
        Path::new(path),
        Path::new(destination),
        &options,
        &mut report,
        &|| stop.get(),
    )
}

/// Where an extraction writes: the file, plus the byte count the progress callback is fed.
struct Sink {
    file: BufWriter<File>,
    name: String,
    callback: Option<ProgressCallback>,
    user: *mut c_void,
    done: u64,
    total: u64,
    next: u64,
    cancelled: bool,
}

/// How much a member's writes are buffered before reaching the file.
const SINK_BUFFER: usize = 128 * 1024;

impl Sink {
    /// Creates the folders on the way and the file itself. A directory member makes its directory
    /// instead, and answers `None` because there is nothing to stream into.
    fn open(
        entry: &Entry,
        path: &str,
        total: u64,
        callback: Option<ProgressCallback>,
        user: *mut c_void,
    ) -> Result<Option<Self>> {
        let path = Path::new(path);

        if let Some(parent) = path.parent() {
            if !parent.as_os_str().is_empty() {
                fs::create_dir_all(parent).map_err(Error::Io)?;
            }
        }

        if entry.is_directory {
            fs::create_dir_all(path).map_err(Error::Io)?;
            return Ok(None);
        }

        let mut sink = Self {
            file: BufWriter::with_capacity(SINK_BUFFER, File::create(path).map_err(Error::Io)?),
            name: entry.name.clone(),
            callback,
            user,
            done: 0,
            total,
            next: 0,
            cancelled: false,
        };

        // The first report, so a caller can show the member before any byte is written.
        match sink.tick() {
            Ok(()) => Ok(Some(sink)),
            Err(_) if sink.cancelled => Err(Error::Cancelled),
            Err(error) => Err(Error::Io(error)),
        }
    }

    /// What the extraction left: a cancellation it caused wins over the i/o error that carried it,
    /// and a clean run gets one last report.
    fn settle(mut self, result: Result<()>) -> Result<()> {
        if self.cancelled {
            return Err(Error::Cancelled);
        }

        result?;
        self.file.flush().map_err(Error::Io)?;
        self.next = 0;

        match self.tick() {
            Ok(()) => Ok(()),
            Err(_) if self.cancelled => Err(Error::Cancelled),
            Err(error) => Err(Error::Io(error)),
        }
    }

    /// Reports the byte count when it has moved far enough, and stops the write when the caller
    /// asked to.
    fn tick(&mut self) -> io::Result<()> {
        let Some(callback) = self.callback else {
            return Ok(());
        };

        if self.done < self.next {
            return Ok(());
        }

        self.next = self.done.saturating_add(STEP);

        if callback(
            self.done,
            self.total,
            self.name.as_ptr(),
            self.name.len(),
            self.user,
        ) != 0
        {
            self.cancelled = true;
            return Err(io::Error::new(
                io::ErrorKind::Interrupted,
                "the caller cancelled the extraction",
            ));
        }

        Ok(())
    }
}

impl Write for Sink {
    fn write(&mut self, buffer: &[u8]) -> io::Result<usize> {
        let written = self.file.write(buffer)?;
        self.done += written as u64;
        self.tick()?;
        Ok(written)
    }

    fn flush(&mut self) -> io::Result<()> {
        self.file.flush()
    }
}

// ---------------------------------------------------------------------------------------------
// Creating
// ---------------------------------------------------------------------------------------------

unsafe fn create(
    format: u32,
    path: *const u8,
    path_len: usize,
    options_json: *const c_char,
) -> Result<*mut WriterHandle> {
    let format = format_of(format)?;
    let path = text(path, path_len)?;
    let options = create_options(options_json)?;

    let writer = yafm_archive::create(format, Path::new(path), options)?;

    Ok(Box::into_raw(Box::new(ArchiveHandle {
        inner: Kind::Writer(Some(writer)),
    })))
}

/// The format a create code asks for, following the table at the top of this module.
fn format_of(code: u32) -> Result<Format> {
    Ok(match code {
        1 => Format::Zip,
        2 => Format::SevenZip,
        3 => Format::Tar,
        4 => Format::Gzip,
        5 => Format::Bzip2,
        6 => Format::Xz,
        7 => Format::Zstd,
        other => return Err(Error::Unsupported(format!("create format {other}"))),
    })
}

unsafe fn create_options(json: *const c_char) -> Result<CreateOptions> {
    let mut options = CreateOptions::default();

    if json.is_null() {
        return Ok(options);
    }

    let json = CStr::from_ptr(json).to_string_lossy();
    let json = json.trim();

    if json.is_empty() {
        return Ok(options);
    }

    let value: Value = serde_json::from_str(json)
        .map_err(|error| Error::Other(format!("the create options are not JSON: {error}")))?;

    let Value::Object(map) = value else {
        return Err(Error::Other(
            "the create options must be a JSON object".to_string(),
        ));
    };

    for (key, value) in map {
        match key.as_str() {
            "method" => options.method = method_of(&value)?,
            "level" => options.level = level_of(&value)?,
            "encryption" => options.encryption = encryption_of(&value)?,
            "password" => options.password = password_of(&value)?,
            "encryptHeader" => options.encrypt_header = boolean_of("encryptHeader", &value)?,
            "threads" => options.threads = number_of("threads", &value)? as usize,
            other => return Err(Error::Unsupported(format!("create option \"{other}\""))),
        }
    }

    Ok(options)
}

fn method_of(value: &Value) -> Result<Method> {
    Ok(match string_of("method", value)? {
        "store" => Method::Store,
        "deflate" => Method::Deflate,
        "deflate64" => Method::Deflate64,
        "bzip2" => Method::Bzip2,
        "lzma" => Method::Lzma,
        "lzma2" => Method::Lzma2,
        "xz" => Method::Xz,
        "ppmd" => Method::Ppmd,
        "zstd" => Method::Zstd,
        "lzx" => Method::Lzx,
        other => return Err(Error::Unsupported(format!("create method \"{other}\""))),
    })
}

fn encryption_of(value: &Value) -> Result<Encryption> {
    Ok(match string_of("encryption", value)? {
        "none" => Encryption::None,
        "zipcrypto" => Encryption::ZipCrypto,
        "aes128" => Encryption::Aes128,
        "aes192" => Encryption::Aes192,
        "aes256" => Encryption::Aes256,
        other => return Err(Error::Unsupported(format!("create encryption \"{other}\""))),
    })
}

fn level_of(value: &Value) -> Result<u8> {
    match number_of("level", value)? {
        level @ 0..=9 => Ok(level as u8),
        _ => Err(Error::Other("the create level must be 0 to 9".to_string())),
    }
}

fn password_of(value: &Value) -> Result<Option<String>> {
    match value {
        Value::Null => Ok(None),
        Value::String(password) => Ok(Some(password.clone())),
        _ => Err(Error::Other(
            "the create password must be a string".to_string(),
        )),
    }
}

fn string_of<'a>(name: &str, value: &'a Value) -> Result<&'a str> {
    value
        .as_str()
        .ok_or_else(|| Error::Other(format!("the create {name} must be a string")))
}

fn boolean_of(name: &str, value: &Value) -> Result<bool> {
    value
        .as_bool()
        .ok_or_else(|| Error::Other(format!("the create {name} must be a boolean")))
}

fn number_of(name: &str, value: &Value) -> Result<u64> {
    value
        .as_u64()
        .ok_or_else(|| Error::Other(format!("the create {name} must be a number")))
}

unsafe fn add_file(
    handle: *mut ArchiveHandle,
    name: *const u8,
    name_len: usize,
    source_path: *const u8,
    source_len: usize,
    size: u64,
    modified: i64,
) -> Result<()> {
    let name = text(name, name_len)?;
    let source_path = text(source_path, source_len)?;

    let mut source = File::open(source_path).map_err(Error::Io)?;

    // A size the file does not have would be written into the header and never be filled, which is
    // a corrupt archive instead of an error at the call that made it.
    let length = source.metadata().map_err(Error::Io)?.len();

    if length != size {
        return Err(Error::Other(format!(
            "{source_path} holds {length} bytes, not the {size} the caller declared"
        )));
    }

    let writer = writer(handle)?;
    writer.add_file(name, &mut source, size, (modified > 0).then_some(modified))
}

unsafe fn add_directory(handle: *mut ArchiveHandle, name: *const u8, name_len: usize) -> Result<()> {
    let name = text(name, name_len)?;

    writer(handle)?.add_directory(name)
}

/// A slice of the batch arena addressed by `(offset, length)`, refusing a range whose end wraps or
/// falls outside the arena.
fn arena_range<'a>(
    arena: &'a [u8],
    offset: u32,
    length: u32,
    part: &str,
) -> Result<&'a [u8]> {
    let start = offset as usize;
    let length = length as usize;
    let end = start.checked_add(length).ok_or_else(|| {
        Error::Other(format!(
            "the batch {part} range {offset}+{length} overflows"
        ))
    })?;

    if end > arena.len() {
        return Err(Error::Other(format!(
            "the batch {part} range {offset}+{length} is outside the {}-byte arena",
            arena.len()
        )));
    }

    Ok(&arena[start..end])
}

fn arena_text(bytes: &[u8]) -> Result<&str> {
    std::str::from_utf8(bytes)
        .map_err(|_| Error::Other("the caller passed text that is not UTF-8".to_string()))
}

unsafe fn add_batch(
    handle: *mut ArchiveHandle,
    entries: *const YafmArchiveAddEntry,
    entry_count: usize,
    arena: *const u8,
    arena_len: usize,
    progress: Option<ProgressCallback>,
    user: *mut c_void,
) -> Result<()> {
    if handle.is_null() {
        return Err(Error::Other("the archive handle is null".to_string()));
    }

    if arena_len > isize::MAX as usize {
        return Err(Error::Other("the batch arena is too large".to_string()));
    }

    if arena_len > 0 && arena.is_null() {
        return Err(Error::Other("the batch arena pointer is null".to_string()));
    }

    if entry_count > 0 {
        if entries.is_null() {
            return Err(Error::Other(
                "the batch entries pointer is null".to_string(),
            ));
        }

        if entry_count > isize::MAX as usize / std::mem::size_of::<YafmArchiveAddEntry>()
            || entries as usize % std::mem::align_of::<YafmArchiveAddEntry>() != 0
        {
            return Err(Error::Other(
                "the batch entries are not a valid array".to_string(),
            ));
        }
    }

    let arena: &[u8] = if arena_len == 0 {
        &[]
    } else {
        std::slice::from_raw_parts(arena, arena_len)
    };
    let entries: &[YafmArchiveAddEntry] = if entry_count == 0 {
        &[]
    } else {
        std::slice::from_raw_parts(entries, entry_count)
    };

    // Structural validation comes before the writer is touched, so an invalid batch adds nothing.
    for entry in entries {
        let name = arena_range(arena, entry.name_offset, entry.name_len, "name")?;
        arena_text(name)?;

        if entry.flags & 1 == 0 {
            let source = arena_range(
                arena,
                entry.source_offset,
                entry.source_len,
                "source",
            )?;
            arena_text(source)?;
        }
    }

    // The handle has to be a writer even when there is nothing to add.
    writer(handle)?;

    if entries.is_empty() {
        return Ok(());
    }

    let total_files = entries
        .iter()
        .filter(|entry| entry.flags & 1 == 0)
        .count() as u64;
    let mut done_files = 0_u64;

    for entry in entries {
        let name = arena_range(arena, entry.name_offset, entry.name_len, "name")?;

        if entry.flags & 1 != 0 {
            add_directory(handle, name.as_ptr(), name.len())?;
        } else {
            let source = arena_range(
                arena,
                entry.source_offset,
                entry.source_len,
                "source",
            )?;
            add_file(
                handle,
                name.as_ptr(),
                name.len(),
                source.as_ptr(),
                source.len(),
                entry.size,
                entry.modified,
            )?;
            done_files += 1;

            if let Some(callback) = progress {
                if callback(done_files, total_files, name.as_ptr(), name.len(), user) != 0 {
                    return Err(Error::Cancelled);
                }
            }
        }
    }

    Ok(())
}

unsafe fn finish(handle: *mut ArchiveHandle) -> Result<()> {
    let handle = handle
        .as_mut()
        .ok_or_else(|| Error::Other("the archive handle is null".to_string()))?;

    let Kind::Writer(slot) = &mut handle.inner else {
        return Err(Error::Other(
            "the handle is an archive being read".to_string(),
        ));
    };

    let writer = slot
        .take()
        .ok_or_else(|| Error::Other("the archive was already finished".to_string()))?;

    writer.finish()
}

// ---------------------------------------------------------------------------------------------
// Handles and errors
// ---------------------------------------------------------------------------------------------

unsafe fn reader(handle: *mut ArchiveHandle) -> Result<&'static mut Box<dyn Archive>> {
    let handle = handle
        .as_mut()
        .ok_or_else(|| Error::Other("the archive handle is null".to_string()))?;

    match &mut handle.inner {
        Kind::Reader(archive) => Ok(archive),
        Kind::Writer(_) => Err(Error::Other(
            "the handle is an archive being written".to_string(),
        )),
    }
}

unsafe fn writer(handle: *mut ArchiveHandle) -> Result<&'static mut Box<dyn ArchiveWriter>> {
    let handle = handle
        .as_mut()
        .ok_or_else(|| Error::Other("the archive handle is null".to_string()))?;

    match &mut handle.inner {
        Kind::Writer(slot) => slot.as_mut().ok_or_else(|| {
            Error::Other("the archive was already finished".to_string())
        }),
        Kind::Reader(_) => Err(Error::Other(
            "the handle is an archive being read".to_string(),
        )),
    }
}

/// The status an error is reported as, and the same text `yafm_archive_last_error` will hand back.
fn status<T>(result: Result<T>) -> i32 {
    match result {
        Ok(_) => 0,
        Err(error) => remember(&error),
    }
}

/// A handle or a string, or null with the reason kept for [`yafm_archive_last_error`].
fn handle(result: Result<*mut ArchiveHandle>) -> *mut ArchiveHandle {
    match result {
        Ok(handle) => handle,
        Err(error) => {
            remember(&error);
            std::ptr::null_mut()
        }
    }
}

fn string(result: Result<String>) -> *mut c_char {
    match result {
        Ok(text) => CString::new(text)
            .map(|text| text.into_raw())
            .unwrap_or(std::ptr::null_mut()),
        Err(error) => {
            remember(&error);
            std::ptr::null_mut()
        }
    }
}

fn remember(error: &Error) -> i32 {
    let code = match error {
        Error::Unsupported(_) => 1,
        Error::Damaged(_) => 2,
        Error::PasswordRequired => 3,
        Error::WrongPassword => 4,
        Error::Io(_) => 5,
        Error::Cancelled => 6,
        Error::InvalidName(_) | Error::Other(_) => OTHER,
    };

    set_last_error(&error.to_string());
    code
}

fn set_last_error(message: &str) {
    LAST_ERROR.with(|slot| {
        // An interior NUL cannot be sent to C, and a message is worth more than the tail of one.
        let message = message.replace('\0', " ");
        *slot.borrow_mut() = CString::new(message).unwrap_or_default();
    });
}

/// Runs a call with unwinding turned back into an answer, so a bug in the engine cannot abort the
/// file manager that is hosting it.
fn caught<T>(fallback: T, body: impl FnOnce() -> T) -> T {
    match catch_unwind(AssertUnwindSafe(body)) {
        Ok(value) => value,
        Err(_) => {
            set_last_error("the archive engine panicked");
            fallback
        }
    }
}

/// A UTF-8 string from the pointer and length pair the caller marshalled. A null pointer is the
/// empty string.
unsafe fn text<'a>(pointer: *const u8, length: usize) -> Result<&'a str> {
    if pointer.is_null() || length == 0 {
        return Ok("");
    }

    std::str::from_utf8(std::slice::from_raw_parts(pointer, length))
        .map_err(|_| Error::Other("the caller passed text that is not UTF-8".to_string()))
}

// ---------------------------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------------------------

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::atomic::{AtomicUsize, Ordering};
    use std::time::{SystemTime, UNIX_EPOCH};

    const HELLO: &str = "the archive engine writes this text and reads it back\n";
    const ZIP: u32 = 1;

    /// A folder of its own per test, under the system temporary directory.
    fn scratch(name: &str) -> std::path::PathBuf {
        let stamp = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|elapsed| elapsed.as_nanos())
            .unwrap_or(0);

        let path = std::env::temp_dir().join(format!("yafm-ffi-{name}-{}-{stamp}", std::process::id()));
        fs::create_dir_all(&path).expect("a scratch folder");
        path
    }

    fn last_error() -> String {
        let pointer = yafm_archive_last_error();

        if pointer.is_null() {
            return String::new();
        }

        unsafe { CStr::from_ptr(pointer) }
            .to_string_lossy()
            .into_owned()
    }

    fn text_option(text: &str) -> CString {
        CString::new(text).expect("a C string")
    }

    /// The arena and descriptor array one batch call carries.
    struct Batch {
        arena: Vec<u8>,
        entries: Vec<YafmArchiveAddEntry>,
    }

    impl Batch {
        fn new() -> Self {
            Self {
                arena: Vec::new(),
                entries: Vec::new(),
            }
        }

        fn add(&mut self, name: &str, source: Option<(&str, u64, i64)>, directory: bool) {
            let name_offset = u32::try_from(self.arena.len()).expect("the arena fits in u32");
            self.arena.extend_from_slice(name.as_bytes());
            let name_len = u32::try_from(name.len()).expect("the name fits in u32");

            let (source_offset, source_len, size, modified) = match source {
                Some((source, size, modified)) => {
                    let offset = u32::try_from(self.arena.len()).expect("the arena fits in u32");
                    self.arena.extend_from_slice(source.as_bytes());
                    (
                        offset,
                        u32::try_from(source.len()).expect("the source fits in u32"),
                        size,
                        modified,
                    )
                }
                None => (0, 0, 0, 0),
            };

            self.entries.push(YafmArchiveAddEntry {
                name_offset,
                name_len,
                source_offset,
                source_len,
                size,
                modified,
                flags: if directory { 1 } else { 0 },
            });
        }

        fn directory(&mut self, name: &str) {
            self.add(name, None, true);
        }

        fn file(&mut self, name: &str, source: &str, size: u64, modified: i64) {
            self.add(name, Some((source, size, modified)), false);
        }

        unsafe fn apply(&self, handle: *mut ArchiveHandle) -> i32 {
            self.apply_with(handle, None, std::ptr::null_mut())
        }

        unsafe fn apply_with(
            &self,
            handle: *mut ArchiveHandle,
            progress: Option<ProgressCallback>,
            user: *mut c_void,
        ) -> i32 {
            yafm_archive_add_batch(
                handle,
                self.entries.as_ptr(),
                self.entries.len(),
                self.arena.as_ptr(),
                self.arena.len(),
                progress,
                user,
            )
        }
    }

    fn list_entries(handle: *mut ArchiveHandle) -> Vec<Value> {
        let json = unsafe { yafm_archive_list(handle) };
        assert!(!json.is_null(), "the list failed: {}", last_error());
        let listed = unsafe { CStr::from_ptr(json) }.to_string_lossy().into_owned();
        unsafe { yafm_archive_free_string(json) };
        serde_json::from_str(&listed).expect("the index is JSON")
    }

    #[derive(Debug)]
    struct ProgressReport {
        done: u64,
        total: u64,
        name: String,
    }

    struct ProgressLog {
        reports: std::cell::RefCell<Vec<ProgressReport>>,
        cancel_at: Option<u64>,
    }

    impl ProgressLog {
        fn new(cancel_at: Option<u64>) -> Self {
            Self {
                reports: std::cell::RefCell::new(Vec::new()),
                cancel_at,
            }
        }
    }

    extern "C" fn recording_progress(
        done: u64,
        total: u64,
        name: *const u8,
        name_len: usize,
        user: *mut c_void,
    ) -> i32 {
        let log = unsafe { &*(user as *const ProgressLog) };
        let bytes = if name.is_null() || name_len == 0 {
            &[]
        } else {
            unsafe { std::slice::from_raw_parts(name, name_len) }
        };
        let name = std::str::from_utf8(bytes)
            .expect("the member name is UTF-8")
            .to_string();

        log.reports
            .borrow_mut()
            .push(ProgressReport { done, total, name });

        if log.cancel_at.is_some_and(|at| done >= at) {
            1
        } else {
            0
        }
    }

    /// Counts what the progress callback was told, and cancels once it has been told `cancel_at`.
    static REPORTS: AtomicUsize = AtomicUsize::new(0);

    extern "C" fn counting(_: u64, _: u64, _: *const u8, _: usize, _: *mut c_void) -> i32 {
        REPORTS.fetch_add(1, Ordering::SeqCst);
        0
    }

    extern "C" fn cancelling(_: u64, _: u64, _: *const u8, _: usize, _: *mut c_void) -> i32 {
        1
    }

    /// Counts the members an in-place extraction reported. Its own counter, so the tests next to it
    /// cannot see each other's reports.
    static IN_PLACE_REPORTS: AtomicUsize = AtomicUsize::new(0);

    extern "C" fn counting_members(_: u64, _: u64, _: *const u8, _: usize, _: *mut c_void) -> i32 {
        IN_PLACE_REPORTS.fetch_add(1, Ordering::SeqCst);
        0
    }

    #[test]
    fn the_abi_empties_an_archive_in_place() {
        let folder = scratch("in-place");
        let source = folder.join("hello.txt");
        fs::write(&source, HELLO).expect("the source file");

        let archive = folder.join("in-place.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"deflate","level":6}"#);

        // One ZIP with one member, written through the same export the window uses.
        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        let name = "articles/hello.txt";
        let source_text = source.to_string_lossy().into_owned();

        assert_eq!(
            0,
            unsafe {
                yafm_archive_add_file(
                    writer,
                    name.as_ptr(),
                    name.len(),
                    source_text.as_ptr(),
                    source_text.len(),
                    HELLO.len() as u64,
                    1_700_000_000_000,
                )
            },
            "{}",
            last_error()
        );

        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        // Emptying it, into a folder the call has to make for itself.
        let out = folder.join("out");
        let out_text = out.to_string_lossy().into_owned();

        IN_PLACE_REPORTS.store(0, Ordering::SeqCst);

        assert_eq!(
            0,
            unsafe {
                yafm_archive_extract_in_place(
                    archive_text.as_ptr(),
                    archive_text.len(),
                    out_text.as_ptr(),
                    out_text.len(),
                    std::ptr::null(),
                    0,
                    0,
                    Some(counting_members),
                    std::ptr::null_mut(),
                )
            },
            "{}",
            last_error()
        );

        let landed = out.join("articles").join("hello.txt");
        assert_eq!(HELLO.as_bytes(), fs::read(&landed).expect("the extracted file"));
        assert!(!archive.exists(), "an archive with nothing left is deleted");
        assert_eq!(1, IN_PLACE_REPORTS.load(Ordering::SeqCst), "one report per member");

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn the_abi_creates_lists_extracts_and_reports() {
        let folder = scratch("round-trip");
        let source = folder.join("hello.txt");
        fs::write(&source, HELLO).expect("the source file");

        let archive = folder.join("round-trip.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"deflate","level":6}"#);

        // Writing: a folder, then a file inside it.
        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        let directory = "articles";
        assert_eq!(
            0,
            unsafe { yafm_archive_add_directory(writer, directory.as_ptr(), directory.len()) },
            "{}",
            last_error()
        );

        let name = "articles/hello.txt";
        let source_text = source.to_string_lossy().into_owned();
        assert_eq!(
            0,
            unsafe {
                yafm_archive_add_file(
                    writer,
                    name.as_ptr(),
                    name.len(),
                    source_text.as_ptr(),
                    source_text.len(),
                    HELLO.len() as u64,
                    1_700_000_000_000,
                )
            },
            "{}",
            last_error()
        );

        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let written = fs::read(&archive).expect("the archive file");
        assert!(written.starts_with(b"PK\x03\x04"), "the archive is a ZIP");

        // Listing.
        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "the reader failed: {}", last_error());

        let json = unsafe { yafm_archive_list(reader) };
        assert!(!json.is_null(), "the list failed: {}", last_error());

        let listed = unsafe { CStr::from_ptr(json) }.to_string_lossy().into_owned();
        unsafe { yafm_archive_free_string(json) };

        let entries: Vec<Value> = serde_json::from_str(&listed).expect("the index is JSON");
        assert_eq!(2, entries.len(), "{listed}");

        assert_eq!("articles/", entries[0]["name"].as_str().unwrap());
        assert!(entries[0]["isDirectory"].as_bool().unwrap());
        assert_eq!(0, entries[0]["size"].as_u64().unwrap());

        assert_eq!(name, entries[1]["name"].as_str().unwrap());
        assert!(!entries[1]["isDirectory"].as_bool().unwrap());
        assert_eq!(HELLO.len() as u64, entries[1]["size"].as_u64().unwrap());
        assert_eq!("deflate", entries[1]["method"].as_str().unwrap());
        assert!(!entries[1]["encrypted"].as_bool().unwrap());
        assert_eq!(1_700_000_000_000_i64, entries[1]["modified"].as_i64().unwrap());
        assert_eq!(1, entries[1]["index"].as_u64().unwrap());

        // Extraction, into a folder that does not exist yet.
        let out = folder.join("out").join("deep").join("hello.txt");
        let out_text = out.to_string_lossy().into_owned();

        REPORTS.store(0, Ordering::SeqCst);

        assert_eq!(
            0,
            unsafe {
                yafm_archive_extract(
                    reader,
                    1,
                    out_text.as_ptr(),
                    out_text.len(),
                    Some(counting),
                    std::ptr::null_mut(),
                )
            },
            "{}",
            last_error()
        );

        assert_eq!(HELLO.as_bytes(), fs::read(&out).expect("the extracted file"));
        assert!(REPORTS.load(Ordering::SeqCst) >= 2, "start and end are reported");

        // A range: fourteen bytes from the middle of the member.
        let slice = folder.join("slice.bin");
        let slice_text = slice.to_string_lossy().into_owned();
        let (offset, length) = (5_u64, 14_usize);

        assert_eq!(
            0,
            unsafe {
                yafm_archive_extract_range(
                    reader,
                    1,
                    offset,
                    length,
                    slice_text.as_ptr(),
                    slice_text.len(),
                    None,
                    std::ptr::null_mut(),
                )
            },
            "{}",
            last_error()
        );

        assert_eq!(
            &HELLO.as_bytes()[5..5 + length],
            fs::read(&slice).expect("the slice file").as_slice()
        );

        // A callback that says stop ends the extraction with the cancelled status.
        let stopped = folder.join("stopped.bin");
        let stopped_text = stopped.to_string_lossy().into_owned();

        assert_eq!(
            6,
            unsafe {
                yafm_archive_extract(
                    reader,
                    1,
                    stopped_text.as_ptr(),
                    stopped_text.len(),
                    Some(cancelling),
                    std::ptr::null_mut(),
                )
            }
        );

        unsafe { yafm_archive_close(reader) };

        // A directory member is created rather than written.
        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "{}", last_error());

        let folder_out = folder.join("out").join("articles");
        let folder_out_text = folder_out.to_string_lossy().into_owned();

        assert_eq!(
            0,
            unsafe {
                yafm_archive_extract(
                    reader,
                    0,
                    folder_out_text.as_ptr(),
                    folder_out_text.len(),
                    None,
                    std::ptr::null_mut(),
                )
            },
            "{}",
            last_error()
        );
        assert!(folder_out.is_dir());

        unsafe { yafm_archive_close(reader) };

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn the_abi_adds_a_batch_of_files_and_directories() {
        let folder = scratch("batch");
        let alpha = folder.join("alpha.txt");
        let beta = folder.join("beta.bin");
        const ALPHA: &str = "alpha batch text\n";
        const BETA: &[u8] = b"\x00\x01\x02beta";
        fs::write(&alpha, ALPHA).expect("the alpha source");
        fs::write(&beta, BETA).expect("the beta source");

        let archive = folder.join("batch.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"store"}"#);

        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        let alpha_text = alpha.to_string_lossy().into_owned();
        let beta_text = beta.to_string_lossy().into_owned();
        let mut batch = Batch::new();
        batch.directory("docs");
        // A directory ignores its source range, size and modified fields.
        batch.entries[0].source_offset = 999_999;
        batch.entries[0].source_len = 999_999;
        batch.entries[0].size = 123;
        batch.entries[0].modified = 456;
        batch.file(
            "docs/alpha.txt",
            &alpha_text,
            ALPHA.len() as u64,
            1_700_000_000_000,
        );
        batch.directory("empty");
        batch.file("beta.bin", &beta_text, BETA.len() as u64, 0);

        assert_eq!(0, unsafe { batch.apply(writer) }, "{}", last_error());
        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "the reader failed: {}", last_error());

        let entries = list_entries(reader);
        assert_eq!(4, entries.len(), "{entries:?}");
        assert_eq!("docs/", entries[0]["name"].as_str().unwrap());
        assert!(entries[0]["isDirectory"].as_bool().unwrap());
        assert_eq!(0, entries[0]["size"].as_u64().unwrap());

        assert_eq!("docs/alpha.txt", entries[1]["name"].as_str().unwrap());
        assert!(!entries[1]["isDirectory"].as_bool().unwrap());
        assert_eq!(ALPHA.len() as u64, entries[1]["size"].as_u64().unwrap());
        assert_eq!("store", entries[1]["method"].as_str().unwrap());
        assert_eq!(1_700_000_000_000_i64, entries[1]["modified"].as_i64().unwrap());

        assert_eq!("empty/", entries[2]["name"].as_str().unwrap());
        assert!(entries[2]["isDirectory"].as_bool().unwrap());

        assert_eq!("beta.bin", entries[3]["name"].as_str().unwrap());
        assert!(!entries[3]["isDirectory"].as_bool().unwrap());
        assert_eq!(BETA.len() as u64, entries[3]["size"].as_u64().unwrap());
        assert!(
            entries[3]["modified"].as_i64().is_some_and(|value| value > 0),
            "zero means \"now\": {}",
            entries[3]["modified"]
        );

        // The batch really wrote the files, not just their headers.
        let out = folder.join("out").join("docs").join("alpha.txt");
        let out_text = out.to_string_lossy().into_owned();
        assert_eq!(
            0,
            unsafe {
                yafm_archive_extract(
                    reader,
                    1,
                    out_text.as_ptr(),
                    out_text.len(),
                    None,
                    std::ptr::null_mut(),
                )
            },
            "{}",
            last_error()
        );
        assert_eq!(ALPHA.as_bytes(), fs::read(&out).expect("the extracted file"));

        unsafe { yafm_archive_close(reader) };
        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn a_batch_with_no_entries_succeeds() {
        let folder = scratch("batch-empty");
        let archive = folder.join("empty.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"store"}"#);

        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        assert_eq!(
            0,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    std::ptr::null(),
                    0,
                    std::ptr::null(),
                    0,
                    None,
                    std::ptr::null_mut(),
                )
            },
            "{}",
            last_error()
        );

        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "the reader failed: {}", last_error());
        assert!(list_entries(reader).is_empty());
        unsafe { yafm_archive_close(reader) };

        // A null handle is still refused when the batch itself is empty.
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    std::ptr::null_mut(),
                    std::ptr::null(),
                    0,
                    std::ptr::null(),
                    0,
                    None,
                    std::ptr::null_mut(),
                )
            }
        );
        assert!(!last_error().is_empty());

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn a_batch_reports_progress_for_files_only() {
        let folder = scratch("batch-progress");
        let first = folder.join("first.txt");
        let second = folder.join("second.txt");
        const FIRST: &str = "first file\n";
        const SECOND: &str = "second file\n";
        fs::write(&first, FIRST).expect("the first source");
        fs::write(&second, SECOND).expect("the second source");
        let first_text = first.to_string_lossy().into_owned();
        let second_text = second.to_string_lossy().into_owned();

        let archive = folder.join("progress.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"store"}"#);
        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        let mut batch = Batch::new();
        batch.directory("dir");
        batch.file(
            "first.txt",
            &first_text,
            FIRST.len() as u64,
            1_700_000_000_000,
        );
        batch.directory("empty");
        batch.file(
            "dir/second.txt",
            &second_text,
            SECOND.len() as u64,
            1_700_000_000_000,
        );

        let log = ProgressLog::new(None);
        assert_eq!(
            0,
            unsafe {
                batch.apply_with(
                    writer,
                    Some(recording_progress),
                    std::ptr::addr_of!(log).cast_mut().cast(),
                )
            },
            "{}",
            last_error()
        );

        {
            let reports = log.reports.borrow();
            assert_eq!(2, reports.len(), "{reports:?}");
            assert_eq!(1, reports[0].done);
            assert_eq!(2, reports[0].total);
            assert_eq!("first.txt", reports[0].name);
            assert_eq!(2, reports[1].done);
            assert_eq!(2, reports[1].total);
            assert_eq!("dir/second.txt", reports[1].name);
        }

        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "the reader failed: {}", last_error());
        let entries = list_entries(reader);
        assert_eq!(4, entries.len(), "{entries:?}");
        assert_eq!("dir/", entries[0]["name"].as_str().unwrap());
        assert_eq!("first.txt", entries[1]["name"].as_str().unwrap());
        assert_eq!("empty/", entries[2]["name"].as_str().unwrap());
        assert_eq!("dir/second.txt", entries[3]["name"].as_str().unwrap());
        unsafe { yafm_archive_close(reader) };

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn a_batch_cancels_when_progress_returns_non_zero() {
        let folder = scratch("batch-cancel");
        let source = folder.join("source.txt");
        const CONTENT: &str = "three files\n";
        fs::write(&source, CONTENT).expect("the source file");
        let source_text = source.to_string_lossy().into_owned();

        let archive = folder.join("cancel.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"store"}"#);
        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        let mut batch = Batch::new();
        batch.directory("dir");
        batch.file(
            "one.txt",
            &source_text,
            CONTENT.len() as u64,
            1_700_000_000_000,
        );
        batch.file(
            "two.txt",
            &source_text,
            CONTENT.len() as u64,
            1_700_000_000_000,
        );
        batch.directory("after");
        batch.file(
            "three.txt",
            &source_text,
            CONTENT.len() as u64,
            1_700_000_000_000,
        );

        let log = ProgressLog::new(Some(2));
        assert_eq!(
            6,
            unsafe {
                batch.apply_with(
                    writer,
                    Some(recording_progress),
                    std::ptr::addr_of!(log).cast_mut().cast(),
                )
            },
            "{}",
            last_error()
        );
        assert!(!last_error().is_empty());

        {
            let reports = log.reports.borrow();
            assert_eq!(2, reports.len(), "{reports:?}");
            assert_eq!(1, reports[0].done);
            assert_eq!(3, reports[0].total);
            assert_eq!("one.txt", reports[0].name);
            assert_eq!(2, reports[1].done);
            assert_eq!(3, reports[1].total);
            assert_eq!("two.txt", reports[1].name);
        }

        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "the reader failed: {}", last_error());
        let entries = list_entries(reader);
        assert_eq!(3, entries.len(), "{entries:?}");
        assert_eq!("dir/", entries[0]["name"].as_str().unwrap());
        assert_eq!("one.txt", entries[1]["name"].as_str().unwrap());
        assert_eq!("two.txt", entries[2]["name"].as_str().unwrap());
        unsafe { yafm_archive_close(reader) };

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn invalid_batch_arguments_are_refused_without_touching_the_handle() {
        let folder = scratch("batch-invalid");
        let source = folder.join("after.txt");
        const CONTENT: &str = "still usable after bad batches\n";
        fs::write(&source, CONTENT).expect("the source file");
        let source_text = source.to_string_lossy().into_owned();

        let archive = folder.join("invalid.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"store"}"#);

        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        let mut good = Batch::new();
        good.directory("ok");

        // A null handle.
        assert_eq!(
            7,
            unsafe { good.apply(std::ptr::null_mut()) }
        );
        assert!(!last_error().is_empty());

        // Null entries with a non-zero count.
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    std::ptr::null(),
                    1,
                    good.arena.as_ptr(),
                    good.arena.len(),
                    None,
                    std::ptr::null_mut(),
                )
            }
        );

        // Null arena with a non-zero length.
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    good.entries.as_ptr(),
                    good.entries.len(),
                    std::ptr::null(),
                    1,
                    None,
                    std::ptr::null_mut(),
                )
            }
        );

        let arena = b"abc";
        let entry = |name_offset, name_len, source_offset, source_len, flags| {
            YafmArchiveAddEntry {
                name_offset,
                name_len,
                source_offset,
                source_len,
                size: 0,
                modified: 0,
                flags,
            }
        };

        // A name range past the end of the arena.
        let bad_name = entry(2, 2, 0, 0, 1);
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    &bad_name,
                    1,
                    arena.as_ptr(),
                    arena.len(),
                    None,
                    std::ptr::null_mut(),
                )
            }
        );

        // An offset/length pair whose end overflows.
        let overflow = entry(u32::MAX, u32::MAX, 0, 0, 1);
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    &overflow,
                    1,
                    arena.as_ptr(),
                    arena.len(),
                    None,
                    std::ptr::null_mut(),
                )
            }
        );

        // A source range past the end of the arena for a file.
        let bad_source = entry(0, 1, 4, 1, 0);
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    &bad_source,
                    1,
                    arena.as_ptr(),
                    arena.len(),
                    None,
                    std::ptr::null_mut(),
                )
            }
        );

        // Name bytes that are not UTF-8.
        let invalid_utf8 = [0xff_u8];
        let bad_name_text = entry(0, 1, 0, 0, 1);
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    &bad_name_text,
                    1,
                    invalid_utf8.as_ptr(),
                    1,
                    None,
                    std::ptr::null_mut(),
                )
            }
        );

        // An entry count whose slice would overflow.
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    good.entries.as_ptr(),
                    usize::MAX,
                    arena.as_ptr(),
                    3,
                    None,
                    std::ptr::null_mut(),
                )
            }
        );

        // An unaligned entries pointer, deterministically misaligned via a u64 buffer.
        let unaligned = [0_u64; 8];
        let unaligned_pointer =
            unsafe { unaligned.as_ptr().cast::<u8>().add(1) as *const YafmArchiveAddEntry };
        assert_eq!(
            7,
            unsafe {
                yafm_archive_add_batch(
                    writer,
                    unaligned_pointer,
                    1,
                    arena.as_ptr(),
                    arena.len(),
                    None,
                    std::ptr::null_mut(),
                )
            }
        );

        // The failed calls did not consume the handle; a valid batch still writes.
        let mut valid = Batch::new();
        valid.file(
            "after.txt",
            &source_text,
            CONTENT.len() as u64,
            1_700_000_000_000,
        );
        assert_eq!(0, unsafe { valid.apply(writer) }, "{}", last_error());
        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "the reader failed: {}", last_error());
        let entries = list_entries(reader);
        assert_eq!(1, entries.len(), "{entries:?}");
        assert_eq!("after.txt", entries[0]["name"].as_str().unwrap());
        assert_eq!(CONTENT.len() as u64, entries[0]["size"].as_u64().unwrap());
        unsafe { yafm_archive_close(reader) };

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn invalid_batch_structure_adds_nothing_even_after_valid_entries() {
        let folder = scratch("batch-prevalidation");
        let source = folder.join("valid.txt");
        const CONTENT: &str = "valid source text\n";
        fs::write(&source, CONTENT).expect("the source file");
        let source_text = source.to_string_lossy().into_owned();

        let archive = folder.join("prevalidation.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"store"}"#);
        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        // Valid entries followed by a directory whose name bytes are not UTF-8.
        let mut bad_name_utf8 = Batch::new();
        bad_name_utf8.directory("valid-dir");
        bad_name_utf8.file(
            "valid.txt",
            &source_text,
            CONTENT.len() as u64,
            1_700_000_000_000,
        );
        let bad_name_offset = u32::try_from(bad_name_utf8.arena.len()).expect("arena fits u32");
        bad_name_utf8.arena.push(0xff);
        bad_name_utf8.entries.push(YafmArchiveAddEntry {
            name_offset: bad_name_offset,
            name_len: 1,
            source_offset: 0,
            source_len: 0,
            size: 0,
            modified: 0,
            flags: 1,
        });
        assert_eq!(
            7,
            unsafe { bad_name_utf8.apply(writer) },
            "{}",
            last_error()
        );

        // A valid file followed by a file whose source range falls outside the arena.
        let mut bad_source_range = Batch::new();
        bad_source_range.file(
            "valid2.txt",
            &source_text,
            CONTENT.len() as u64,
            1_700_000_000_000,
        );
        bad_source_range.entries.push(YafmArchiveAddEntry {
            name_offset: bad_source_range.entries[0].name_offset,
            name_len: bad_source_range.entries[0].name_len,
            source_offset: u32::try_from(bad_source_range.arena.len()).expect("arena fits u32") + 1,
            source_len: 1,
            size: 1,
            modified: 0,
            flags: 0,
        });
        assert_eq!(
            7,
            unsafe { bad_source_range.apply(writer) },
            "{}",
            last_error()
        );

        // A valid directory followed by a file whose source path bytes are not UTF-8.
        let mut bad_source_utf8 = Batch::new();
        bad_source_utf8.directory("valid-dir-2");
        let name_offset = u32::try_from(bad_source_utf8.arena.len()).expect("arena fits u32");
        bad_source_utf8.arena.extend_from_slice(b"ok.txt");
        let source_offset = u32::try_from(bad_source_utf8.arena.len()).expect("arena fits u32");
        bad_source_utf8.arena.push(0xff);
        bad_source_utf8.entries.push(YafmArchiveAddEntry {
            name_offset,
            name_len: 6,
            source_offset,
            source_len: 1,
            size: 0,
            modified: 0,
            flags: 0,
        });
        assert_eq!(
            7,
            unsafe { bad_source_utf8.apply(writer) },
            "{}",
            last_error()
        );

        // None of the structurally invalid batches added its earlier valid entries.
        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "the reader failed: {}", last_error());
        assert!(
            list_entries(reader).is_empty(),
            "an invalid batch must not add its valid prefix"
        );
        unsafe { yafm_archive_close(reader) };

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn a_batch_stops_at_the_first_failed_entry() {
        let folder = scratch("batch-stop");
        let archive = folder.join("stop.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option(r#"{"method":"store"}"#);

        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "the writer failed: {}", last_error());

        let missing = folder.join("missing.txt").to_string_lossy().into_owned();
        let mut batch = Batch::new();
        batch.directory("before");
        batch.file("missing.txt", &missing, 1, 0);
        batch.directory("after");

        // Opening the missing source is an I/O failure, which ends the batch immediately.
        assert_eq!(5, unsafe { batch.apply(writer) }, "{}", last_error());
        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "the reader failed: {}", last_error());
        let entries = list_entries(reader);
        assert_eq!(1, entries.len(), "{entries:?}");
        assert_eq!("before/", entries[0]["name"].as_str().unwrap());
        unsafe { yafm_archive_close(reader) };

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn failures_answer_null_and_explain_themselves() {
        let folder = scratch("failures");

        // A file that is not an archive at all.
        let plain = folder.join("plain.bin");
        fs::write(&plain, b"not an archive").expect("the plain file");
        let plain_text = plain.to_string_lossy().into_owned();

        let handle = unsafe {
            yafm_archive_open(plain_text.as_ptr(), plain_text.len(), std::ptr::null(), 0, 0)
        };
        assert!(handle.is_null(), "a text file is not an archive");
        assert!(
            !last_error().is_empty(),
            "a failure has to explain itself"
        );

        // A format code the engine has no writer for.
        let archive = folder.join("nothing.zip");
        let archive_text = archive.to_string_lossy().into_owned();
        let options = text_option("{}");

        let writer = unsafe {
            yafm_archive_create(
                99,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(writer.is_null(), "format 99 has no writer");
        assert!(last_error().contains("99"), "{}", last_error());

        // An unknown method name is refused instead of falling back to a default.
        let unknown = text_option(r#"{"method":"shrink"}"#);
        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                unknown.as_ptr(),
            )
        };
        assert!(writer.is_null(), "an unknown method has no writer");
        assert!(last_error().contains("shrink"), "{}", last_error());

        // A member index past the end of the index.
        let options = text_option(r#"{"method":"store"}"#);
        let writer = unsafe {
            yafm_archive_create(
                ZIP,
                archive_text.as_ptr(),
                archive_text.len(),
                options.as_ptr(),
            )
        };
        assert!(!writer.is_null(), "{}", last_error());
        assert_eq!(0, unsafe { yafm_archive_finish(writer) }, "{}", last_error());
        unsafe { yafm_archive_close(writer) };

        let reader = unsafe {
            yafm_archive_open(
                archive_text.as_ptr(),
                archive_text.len(),
                std::ptr::null(),
                0,
                0,
            )
        };
        assert!(!reader.is_null(), "{}", last_error());

        let out = folder.join("out.bin");
        let out_text = out.to_string_lossy().into_owned();

        assert_eq!(
            7,
            unsafe {
                yafm_archive_extract(
                    reader,
                    7,
                    out_text.as_ptr(),
                    out_text.len(),
                    None,
                    std::ptr::null_mut(),
                )
            }
        );
        assert!(last_error().contains('7'), "{}", last_error());

        // The handle is not a writer, which is the other way these calls are misused.
        let name = "x";
        assert_eq!(
            7,
            unsafe { yafm_archive_add_directory(reader, name.as_ptr(), name.len()) }
        );

        unsafe { yafm_archive_close(reader) };

        fs::remove_dir_all(&folder).ok();
    }

    #[test]
    fn the_abi_probes_capabilities_without_opening_the_archive() {
        let folder = scratch("capabilities");
        let path = folder.join("sample.zip");
        fs::write(&path, b"PK\x03\x04").expect("the fixture");
        let path_text = path.to_string_lossy().into_owned();

        let pointer = unsafe { yafm_archive_capabilities(path_text.as_ptr(), path_text.len()) };
        assert!(!pointer.is_null(), "the probe failed: {}", last_error());

        let json = unsafe { CStr::from_ptr(pointer) }.to_string_lossy().into_owned();
        unsafe { yafm_archive_free_string(pointer) };

        let value: Value = serde_json::from_str(&json).expect("the capabilities are JSON");
        assert_eq!(true, value["isArchive"].as_bool().unwrap());
        assert_eq!("zip", value["format"].as_str().unwrap());
        assert_eq!(true, value["writable"].as_bool().unwrap());
        assert_eq!(true, value["supportsEncoding"].as_bool().unwrap());
        assert_eq!(true, value["supportsExtraction"].as_bool().unwrap());
        assert_eq!(true, value["supportsInPlace"].as_bool().unwrap());

        // A missing path is a truthful non-archive, not a failure.
        let missing = folder.join("missing.zip");
        let missing_text = missing.to_string_lossy().into_owned();
        let pointer = unsafe { yafm_archive_capabilities(missing_text.as_ptr(), missing_text.len()) };
        assert!(!pointer.is_null(), "the probe failed: {}", last_error());

        let json = unsafe { CStr::from_ptr(pointer) }.to_string_lossy().into_owned();
        unsafe { yafm_archive_free_string(pointer) };

        let value: Value = serde_json::from_str(&json).expect("the capabilities are JSON");
        assert_eq!(false, value["isArchive"].as_bool().unwrap());
        assert_eq!("unknown", value["format"].as_str().unwrap());

        fs::remove_dir_all(&folder).ok();
    }
}
