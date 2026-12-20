//! RAR: the one container whose decompressor is not written here.
//!
//! Nothing about RAR's compression is published, so this file borrows UnRAR's own C++ sources —
//! vendored, built and linked by `unrar_sys` — and keeps them behind the same [`Archive`] shape
//! every other container presents. The library is used read-only, which is all this engine needs.
//!
//! UnRAR is a cursor, not a table: `RARReadHeaderEx` moves to the next member and `RARProcessFile`
//! consumes the data behind it, so a RAR cannot be read at random. Opening is therefore one cheap
//! pass that only walks the headers — `RAR_OM_LIST` seeks past the data instead of decompressing
//! it — and a member is read on a second, extracting handle that stays open afterwards: extracting
//! members in the order they were listed costs one pass, while extracting one that lies behind the
//! current position reopens the archive and walks again. A solid archive has to be decompressed
//! from its first member on every such walk, which is also why [`Archive::extract_range`] decodes
//! up to the requested offset and throws the prefix away instead of pretending to seek.
//!
//! Multi-volume sets are followed by UnRAR itself, so the path has to be the first part of a set;
//! a later `.partN`, `.001.rar`-numbered or `.r00`-style part is refused rather than shown
//! truncated. A member split across the parts is listed once, with the size of the whole member,
//! while its packed size is only what the part UnRAR's listing ends on holds — the bytes still
//! come out whole.

use std::ffi::CString;
use std::io::Write;
use std::os::raw::{c_int, c_uint};
use std::path::{Path, PathBuf};
use std::ptr::NonNull;

use unrar_sys as raw;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

// UnRAR's Windows build calls the registry, the process token and the CryptoAPI, all of which live
// in `advapi32`; its own build script names `powrprof` and `shell32` but not this one, so the
// dependency is declared here, next to the only code that needs it.
#[cfg(windows)]
#[link(name = "advapi32")]
extern "C" {}

/// Opens a RAR and builds its index without decompressing anything.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    refuse_later_part(path)?;

    let mut archive = RarArchive {
        path: path.to_path_buf(),
        password: options.password,
        entries: Vec::new(),
        reader: None,
    };

    archive.read_index()?;

    Ok(Box::new(archive))
}

/// Whether the archive needs a password, reading only headers in UnRAR's list mode and stopping
/// at the first encrypted header or member.
pub fn probe_encryption(path: &Path, options: OpenOptions) -> Result<bool> {
    refuse_later_part(path)?;

    let (handle, flags) = Handle::open(path, options.password.as_deref(), raw::RAR_OM_LIST)?;
    if flags & raw::ROADF_ENCHEADERS != 0 {
        return Ok(true);
    }

    let mut reader = Reader {
        handle,
        encrypted_headers: false,
        password: options.password,
        pending: None,
        position: 0,
    };

    while let Some(header) = reader.header()? {
        if header.encrypted {
            return Ok(true);
        }
        reader.skip()?;
    }

    Ok(false)
}

/// The archive as the window sees it, plus the handle the members are read through.
struct RarArchive {
    path: PathBuf,
    password: Option<String>,
    entries: Vec<Entry>,
    /// Opened on the first extraction and kept afterwards, so an ordinary "unpack everything"
    /// walks the archive once.
    reader: Option<Reader>,
}

impl Archive for RarArchive {
    fn format(&self) -> Format {
        Format::Rar
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let mut sink = Sink {
            out,
            skip: 0,
            left: None,
            error: None,
        };

        self.read(index, &mut sink)
    }

    /// RAR's solid blocks give no random access, so a slice is the member decoded from its first
    /// byte with everything before `offset` dropped, stopping once `len` bytes have been handed
    /// over. That is what an archive of one solid stream allows, and it still beats unpacking the
    /// rest of the member.
    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let size = self.entries.get(index).map(|entry| entry.size).unwrap_or(0);

        // Nothing asked for, or a slice entirely behind the member: no reason to open anything.
        if len == 0 || (size != 0 && offset >= size) {
            return Ok(());
        }

        let mut sink = Sink {
            out,
            skip: offset,
            left: Some(len as u64),
            error: None,
        };

        self.read(index, &mut sink)
    }
}

impl RarArchive {
    /// Reads the headers into entries, without touching any member's data.
    fn read_index(&mut self) -> Result<()> {
        // The listing handle is opened in list mode: it steps over the members instead of
        // decompressing them, which matters for a solid archive, where skipping in extract mode
        // still has to unpack every member before the one wanted.
        let (handle, flags) = Handle::open(&self.path, self.password.as_deref(), raw::RAR_OM_LIST)?;

        // A set has one first volume; UnRAR cannot read backwards, so a later part is not an
        // archive this reader can honestly show. This is checked before the password: a later
        // volume can carry the encrypted-header flag too, and a password would still never turn
        // it into a whole archive.
        if flags & raw::ROADF_VOLUME != 0 && flags & raw::ROADF_FIRSTVOLUME == 0 {
            return Err(later_volume(&self.path));
        }

        let encrypted_headers = flags & raw::ROADF_ENCHEADERS != 0;

        // A protected header cannot even be read without the password, so asking here is what lets
        // the window prompt instead of reporting an empty archive.
        if encrypted_headers && self.password.is_none() {
            return Err(Error::PasswordRequired);
        }

        let mut reader = Reader {
            handle,
            encrypted_headers,
            password: self.password.clone(),
            pending: None,
            position: 0,
        };

        while let Some(header) = reader.header()? {
            let entry = to_entry(self.entries.len(), &header);
            self.entries.push(entry);
            reader.skip()?;
        }

        Ok(())
    }

    /// Walks to `index` and pushes its bytes through `sink`.
    fn read(&mut self, index: usize, sink: &mut Sink) -> Result<()> {
        let entry = self
            .entries
            .get(index)
            .ok_or_else(|| Error::Other(format!("there is no member number {index}")))?;

        let name = entry.name.clone();
        let encrypted = entry.encrypted;

        // Asking before the library does keeps the answer consistent with the other containers.
        if encrypted && self.password.is_none() {
            return Err(Error::PasswordRequired);
        }

        // The only way back is a reopen: UnRAR has no way to seek to a member, so a member behind
        // the current position costs another pass over everything before it.
        if self
            .reader
            .as_ref()
            .is_some_and(|reader| reader.position > index)
        {
            self.reader = None;
        }

        let reader = self.reader()?;

        while reader.position < index {
            let header = reader.header()?.ok_or_else(|| {
                Error::Damaged(format!("the archive ends before member {name}"))
            })?;
            reader.skip()?;

            // A member split over several volumes has one header per part; the listing showed it
            // once, so the walk counts it once.
            if !header.split_before {
                reader.position += 1;
            }
        }

        let header = reader
            .header()?
            .ok_or_else(|| Error::Damaged(format!("the archive ends before member {name}")))?;

        if header.split_before {
            return Err(Error::Damaged(format!(
                "{name} starts in a volume this archive does not hold"
            )));
        }

        // A member split over several volumes arrives as one header per part; they are the same
        // member as far as the window is concerned, so its bytes follow each other.
        loop {
            reader.data(sink, encrypted)?;

            match reader.header()? {
                Some(next) if next.split_before => {}
                other => {
                    reader.pending = other;
                    break;
                }
            }
        }

        reader.position += 1;

        Ok(())
    }

    /// The extracting handle, opened on first use and kept so the walk continues where it stopped.
    fn reader(&mut self) -> Result<&mut Reader> {
        if self.reader.is_none() {
            let reader = Reader::open(&self.path, self.password.as_deref())?;
            self.reader = Some(reader);
        }

        match &mut self.reader {
            Some(reader) => Ok(reader),
            None => Err(Error::Other("the RAR handle was not opened".to_string())),
        }
    }
}

/// One member header, with the fields this crate reads already decoded.
struct Header {
    name: String,
    size: u64,
    compressed: u64,
    crc32: u32,
    /// The method digit UnRAR reports, as the ASCII character it adds to the stored number.
    method: u32,
    attributes: u32,
    /// The modification time, as the DOS date and time UnRAR reports for every RAR version.
    time: u32,
    encrypted: bool,
    directory: bool,
    /// Set on every part of a member but the first, which is what tells the parts of one member
    /// apart from each other.
    split_before: bool,
}

impl Header {
    /// Decodes one header. Only the fields in front of the comment buffer are read: UnRAR compiles
    /// its structs byte packed (`#pragma pack(1)`), the bindings in `unrar_sys` declare them as
    /// `repr(C)`, and from the first pointer onward the two layouts disagree. The packed sizes, the
    /// CRC, the attributes and the DOS timestamp all live before that point, so nothing here is
    /// affected — the 64-bit modification time behind it is, and is not used.
    fn new(header: &raw::HeaderDataEx) -> Self {
        Self {
            name: wide_to_string(&header.filename_w),
            size: join(header.unp_size, header.unp_size_high),
            compressed: join(header.pack_size, header.pack_size_high),
            crc32: header.file_crc,
            method: header.method,
            attributes: header.file_attr,
            time: header.file_time,
            encrypted: header.flags & raw::RHDF_ENCRYPTED != 0,
            directory: header.flags & raw::RHDF_DIRECTORY != 0,
            split_before: header.flags & raw::RHDF_SPLITBEFORE != 0,
        }
    }
}

/// The extracting side: a handle that stays open, and how far it has walked.
struct Reader {
    handle: Handle,
    encrypted_headers: bool,
    password: Option<String>,
    /// A header that was read while stepping over a member's last part, kept for the walk that
    /// follows. UnRAR has no "put the header back", so the wrapper remembers it instead.
    pending: Option<Header>,
    /// How many members have already been walked past.
    position: usize,
}

impl Reader {
    fn open(path: &Path, password: Option<&str>) -> Result<Self> {
        let (handle, flags) = Handle::open(path, password, raw::RAR_OM_EXTRACT)?;

        if flags & raw::ROADF_ENCHEADERS != 0 && password.is_none() {
            return Err(Error::PasswordRequired);
        }

        Ok(Self {
            handle,
            encrypted_headers: flags & raw::ROADF_ENCHEADERS != 0,
            password: password.map(str::to_string),
            pending: None,
            position: 0,
        })
    }

    /// The next header, without consuming the data behind it.
    fn header(&mut self) -> Result<Option<Header>> {
        if let Some(header) = self.pending.take() {
            return Ok(Some(header));
        }

        let mut header = raw::HeaderDataEx::default();
        let code = unsafe { raw::RARReadHeaderEx(self.handle.0.as_ptr(), &mut header as *mut _) };

        match code {
            raw::ERAR_SUCCESS => Ok(Some(Header::new(&header))),
            raw::ERAR_END_ARCHIVE => Ok(None),
            other => Err(self.blame(translate(other, When::Read), When::Read)),
        }
    }

    /// Throws away the data of the header that was just read.
    fn skip(&mut self) -> Result<()> {
        let code = unsafe {
            raw::RARProcessFileW(
                self.handle.0.as_ptr(),
                raw::RAR_SKIP,
                std::ptr::null(),
                std::ptr::null(),
            )
        };

        self.finish(code, When::Process, false)
    }

    /// Decompresses the member that was just read into `sink`.
    fn data(&mut self, sink: &mut Sink, encrypted: bool) -> Result<()> {
        unsafe {
            raw::RARSetCallback(
                self.handle.0.as_ptr(),
                Some(collect),
                sink as *mut Sink as raw::LPARAM,
            );
        }

        // Test mode decompresses the member without writing it anywhere: the bytes arrive through
        // the callback and the CRC is checked, which is exactly a read into memory we do not keep.
        let code = unsafe {
            raw::RARProcessFileW(
                self.handle.0.as_ptr(),
                raw::RAR_TEST,
                std::ptr::null(),
                std::ptr::null(),
            )
        };

        // The sink lives only for this call; clearing the callback keeps a stale pointer from ever
        // being reachable again.
        unsafe {
            raw::RARSetCallback(self.handle.0.as_ptr(), None, 0);
        }

        // The writer's own failure wins: UnRAR only saw its callback say "stop".
        sink.take_error()?;

        // A sink that has every byte it wanted stops the decompressor, which UnRAR reports as a
        // user break; for a slice that is the expected end, not a damaged member.
        if code == raw::ERAR_SUCCESS || sink.done() {
            return Ok(());
        }

        self.finish(code, When::Process, encrypted)
    }

    fn finish(&self, code: c_int, when: When, encrypted: bool) -> Result<()> {
        if code == raw::ERAR_SUCCESS {
            return Ok(());
        }

        let error = self.blame(translate(code, when), when);

        // A wrong password surfaces as garbage, which UnRAR reports as a damaged member rather
        // than at a password check; the password is the answer the user can act on.
        Err(match error {
            Error::Damaged(_) if encrypted => Error::WrongPassword,
            other => other,
        })
    }

    /// A header that will not decrypt is more likely to be a wrong password than a broken archive,
    /// and that is the answer the visitor can do something about.
    fn blame(&self, error: Error, when: When) -> Error {
        match error {
            Error::Damaged(_) if when == When::Read && self.encrypted_headers => {
                match &self.password {
                    Some(_) => Error::WrongPassword,
                    None => Error::PasswordRequired,
                }
            }
            other => other,
        }
    }
}

/// Where decompressed bytes go while UnRAR pushes them: the caller's writer, with an optional
/// prefix dropped and length cut short, which is all [`Archive::extract_range`] needs.
struct Sink<'a> {
    out: &'a mut dyn Write,
    /// Bytes still to be thrown away before the first write.
    skip: u64,
    /// Bytes still to be written; `None` writes the member to its end.
    left: Option<u64>,
    /// The writer's failure, kept because a callback can only answer "stop".
    error: Option<Error>,
}

impl Sink<'_> {
    /// Takes one chunk of member data. `false` stops the decompressor.
    fn feed(&mut self, chunk: &[u8]) -> bool {
        let mut chunk = chunk;

        if self.skip > 0 {
            let dropped = self.skip.min(chunk.len() as u64) as usize;
            self.skip -= dropped as u64;
            chunk = &chunk[dropped..];
        }

        if let Some(left) = self.left {
            if left == 0 {
                return false;
            }

            let take = left.min(chunk.len() as u64) as usize;
            self.left = Some(left - take as u64);
            chunk = &chunk[..take];
        }

        if chunk.is_empty() {
            return true;
        }

        match self.out.write_all(chunk) {
            Ok(()) => true,
            Err(error) => {
                self.error = Some(Error::Io(error));
                false
            }
        }
    }

    fn take_error(&mut self) -> Result<()> {
        match self.error.take() {
            Some(error) => Err(error),
            None => Ok(()),
        }
    }

    /// Whether the slice the sink was made for is complete.
    fn done(&self) -> bool {
        self.left == Some(0)
    }
}

/// UnRAR's callback: member data arrives in chunks, and the return value is the only "keep going"
/// the library understands.
///
/// A volume change is acknowledged when UnRAR already found the next part and refused when it wants
/// a name from us — which is what happens when a part of a set is missing, and the one case where
/// stopping is the honest answer. A password is never asked for mid-stream: it is checked before
/// anything is decompressed.
extern "C" fn collect(
    message: raw::UINT,
    user: raw::LPARAM,
    first: raw::LPARAM,
    second: raw::LPARAM,
) -> c_int {
    if user == 0 {
        return -1;
    }

    match message {
        raw::UCM_PROCESSDATA => {
            // SAFETY: `user` is the `&mut Sink` the caller of `RARProcessFileW` put there, and it
            // outlives this call.
            let sink = unsafe { &mut *(user as *mut Sink) };
            // SAFETY: UnRAR hands over `second` readable bytes at `first` for the length of this
            // call, and never touches them again after it returns.
            let chunk = unsafe { std::slice::from_raw_parts(first as *const u8, second as usize) };

            if sink.feed(chunk) {
                0
            } else {
                -1
            }
        }
        raw::UCM_CHANGEVOLUME | raw::UCM_CHANGEVOLUMEW => {
            if second as raw::LPARAM == raw::RAR_VOL_ASK {
                -1
            } else {
                0
            }
        }
        raw::UCM_NEEDPASSWORD | raw::UCM_NEEDPASSWORDW => -1,
        _ => 0,
    }
}

/// The archive handle, closed when it is dropped — including when a read failed half way.
struct Handle(NonNull<raw::Handle>);

// The handle is only ever used through `&mut self`, one thread at a time; moving the archive to
// another thread is what `Archive: Send` requires and all it may do.
unsafe impl Send for Handle {}

impl Handle {
    /// Opens the archive in `mode` and sets the password, which has to happen before the first
    /// header is read or a protected index cannot be decrypted.
    fn open(path: &Path, password: Option<&str>, mode: c_uint) -> Result<(Self, c_uint)> {
        let name = archive_name(path)?;
        let mut data = raw::OpenArchiveDataEx::new(name.as_ptr(), mode);

        // A raw pointer rather than `&mut`: the library writes the result and the flags back into
        // the struct, which only the pointer form lets it do honestly.
        let opened = unsafe { raw::RAROpenArchiveEx(&mut data as *mut raw::OpenArchiveDataEx) };
        let handle = NonNull::new(opened as *mut raw::Handle)
            .map(Handle)
            .ok_or_else(|| translate(data.open_result as c_int, When::Open))?;

        if data.open_result as c_int != raw::ERAR_SUCCESS {
            return Err(translate(data.open_result as c_int, When::Open));
        }

        if let Some(password) = password {
            let password = CString::new(password).map_err(|_| {
                Error::InvalidName("a password cannot hold a nul byte".to_string())
            })?;

            unsafe { raw::RARSetPassword(handle.0.as_ptr(), password.as_ptr()) };
        }

        Ok((handle, data.flags))
    }
}

impl Drop for Handle {
    fn drop(&mut self) {
        unsafe { raw::RARCloseArchive(self.0.as_ptr()) };
    }
}

/// Where a failing call was, which is the only thing that tells two UnRAR codes apart: a bad
/// header and a member whose CRC does not match are both `ERAR_BAD_DATA`.
#[derive(Clone, Copy, PartialEq, Eq)]
enum When {
    Open,
    Read,
    Process,
}

fn translate(code: c_int, when: When) -> Error {
    match code {
        raw::ERAR_MISSING_PASSWORD => Error::PasswordRequired,
        raw::ERAR_BAD_PASSWORD => Error::WrongPassword,
        raw::ERAR_BAD_DATA => match when {
            When::Read => Error::Damaged("a member header is damaged".to_string()),
            _ => Error::Damaged("a member fails its checksum or its data is damaged".to_string()),
        },
        raw::ERAR_BAD_ARCHIVE => Error::Damaged("this is not a readable RAR archive".to_string()),
        raw::ERAR_UNKNOWN_FORMAT => Error::Unsupported(
            "a RAR this UnRAR build does not know, or an encryption it cannot read".to_string(),
        ),
        raw::ERAR_EOPEN => Error::Io(std::io::Error::new(
            std::io::ErrorKind::NotFound,
            "UnRAR could not open the archive or the next volume of the set",
        )),
        raw::ERAR_ECREATE => Error::Io(std::io::Error::other("UnRAR could not create a file")),
        raw::ERAR_EREAD => Error::Io(std::io::Error::other("UnRAR could not read the archive")),
        raw::ERAR_EWRITE => Error::Io(std::io::Error::other("UnRAR could not write a file")),
        raw::ERAR_ECLOSE => Error::Io(std::io::Error::other("UnRAR could not close the archive")),
        raw::ERAR_NO_MEMORY => Error::Other("UnRAR ran out of memory".to_string()),
        raw::ERAR_EREFERENCE => Error::Unsupported(
            "a RAR reference whose source file is not in the archive".to_string(),
        ),
        raw::ERAR_END_ARCHIVE => {
            Error::Damaged("the archive ended in the middle of a member".to_string())
        }
        other => Error::Other(format!("UnRAR failed with code {other}")),
    }
}

/// Refuses a name that is a later volume of a multi-volume set, before UnRAR is even opened.
fn refuse_later_part(path: &Path) -> Result<()> {
    let name = path
        .file_name()
        .and_then(|name| name.to_str())
        .unwrap_or_default();

    if first_part_of_later_volume(name).is_some() {
        return Err(later_volume(path));
    }

    Ok(())
}

/// The first part to open when `name` is a later volume of a multi-volume set, by its name.
///
/// UnRAR follows a set forwards from the part it was given, so only the first part is a whole
/// archive. New numbering counts from one: `name.part1.rar` (also zero-padded `part01`) and
/// `name.001.rar` are first parts, while `name.part2.rar`, `name.002.rar` and later numbers are
/// not. The older numbering puts the first volume in `name.rar` and the rest in `name.r00`,
/// `name.r01`, and so on. Only a three-digit `.NNN.rar` suffix is taken as a volume number, so a
/// plain archive named for a year, such as `backup.2024.rar`, still opens as itself.
fn first_part_of_later_volume(name: &str) -> Option<String> {
    let lower = name.to_ascii_lowercase();

    if let Some(stem) = lower.strip_suffix(".rar") {
        if let Some((prefix, number)) = stem.rsplit_once(".part") {
            // `part1` and `part01` both name the first volume; anything else is a later one.
            let numeric = !number.is_empty() && number.bytes().all(|byte| byte.is_ascii_digit());
            if numeric && number.trim_start_matches('0') != "1" {
                let first = format!("{:0width$}", 1, width = number.len());
                return Some(format!("{prefix}.part{first}.rar"));
            }
        }

        if let Some((prefix, number)) = stem.rsplit_once('.') {
            let numeric = number.len() == 3 && number.bytes().all(|byte| byte.is_ascii_digit());
            if numeric && number.parse::<u32>().is_ok_and(|number| number > 1) {
                return Some(format!("{prefix}.001.rar"));
            }
        }

        return None;
    }

    let (stem, extension) = lower.rsplit_once('.')?;
    let numbered = extension.len() == 3
        && extension.starts_with('r')
        && extension[1..].bytes().all(|byte| byte.is_ascii_digit());

    numbered.then(|| format!("{stem}.rar"))
}

/// The error for a later volume, naming the first part when the name tells us what it is.
fn later_volume(path: &Path) -> Error {
    let name = path
        .file_name()
        .and_then(|name| name.to_str())
        .unwrap_or_default()
        .to_ascii_lowercase();

    match first_part_of_later_volume(&name) {
        Some(first) => Error::Unsupported(format!(
            "{name} is a later part of a multi-volume RAR; open its first part {first} instead"
        )),
        None => Error::Unsupported(format!(
            "{name} is a later part of a multi-volume RAR; open its first part instead"
        )),
    }
}

fn to_entry(index: usize, header: &Header) -> Entry {
    let mut name = header.name.replace('\\', "/");
    if header.directory && !name.ends_with('/') {
        name.push('/');
    }

    Entry {
        index,
        name,
        is_directory: header.directory,
        size: header.size,
        compressed: header.compressed,
        crc32: header.crc32,
        method: method(header.method),
        encrypted: header.encrypted,
        modified: dos_to_unix_millis(header.time),
        attributes: header.attributes,
    }
}

/// The method UnRAR reports as a digit: `0` is a stored member, `1` to `5` the compressors, which
/// this crate has no name for because no other container shares them.
fn method(digit: u32) -> Method {
    const STORE: u32 = b'0' as u32;

    match digit {
        STORE => Method::Store,
        other => Method::Unknown(other as u16),
    }
}

/// The two 32-bit halves a header keeps a size in, as one number.
fn join(low: u32, high: u32) -> u64 {
    (u64::from(high) << 32) | u64::from(low)
}

fn wide_to_string(wide: &[raw::WCHAR]) -> String {
    let end = wide
        .iter()
        .position(|unit| *unit == 0)
        .unwrap_or(wide.len());

    wide_string(&wide[..end])
}

#[cfg(windows)]
fn wide_string(wide: &[raw::WCHAR]) -> String {
    String::from_utf16_lossy(wide)
}

#[cfg(not(windows))]
fn wide_string(wide: &[raw::WCHAR]) -> String {
    wide.iter()
        .map(|unit| char::from_u32(*unit as u32).unwrap_or(char::REPLACEMENT_CHARACTER))
        .collect()
}

// The library takes the path as a C string on Linux and NetBSD and as a wide string on every other
// platform it builds for, so the name is built in the form this build reads. The two branches
// follow the library's own split; picking them by "Windows or not" would hand a wide name to a
// build that wants bytes.
#[cfg(any(target_os = "linux", target_os = "netbsd"))]
fn archive_name(path: &Path) -> Result<Vec<std::os::raw::c_char>> {
    use std::os::unix::ffi::OsStrExt;

    let bytes = path.as_os_str().as_bytes();

    if bytes.contains(&0) {
        return Err(Error::InvalidName(format!(
            "{} holds a nul character",
            path.display()
        )));
    }

    // A `Path` already holds the platform's own bytes, which is exactly what the C string form
    // wants, so they are passed through instead of being widened.
    let mut name: Vec<std::os::raw::c_char> =
        bytes.iter().map(|byte| *byte as std::os::raw::c_char).collect();
    name.push(0);

    Ok(name)
}

#[cfg(not(any(target_os = "linux", target_os = "netbsd")))]
fn archive_name(path: &Path) -> Result<Vec<raw::WCHAR>> {
    #[cfg(windows)]
    use std::os::windows::ffi::OsStrExt;

    // `WCHAR` is 16 bits on Windows and 32 on the other platforms the library builds for, so each
    // unit is widened instead of being assumed to fit.
    #[cfg(windows)]
    let units = path.as_os_str().encode_wide();
    #[cfg(not(windows))]
    let units = path.to_string_lossy().encode_utf16();

    let mut name: Vec<raw::WCHAR> = units.map(|unit| unit as raw::WCHAR).collect();

    if name.contains(&0) {
        return Err(Error::InvalidName(format!(
            "{} holds a nul character",
            path.display()
        )));
    }

    name.push(0);

    Ok(name)
}

/// A DOS date and time, as the high and low halves of one word, as Unix milliseconds.
///
/// RAR 4 stores the writer's wall clock with no zone and RAR 5's UTC time is converted to the
/// reader's wall clock by the library before it reaches this field, so reading it as UTC gives the
/// wall clock the archive was written on — the same convention the ZIP reader uses, and the only
/// one that makes a timestamp written on this machine equal the one listed here.
fn dos_to_unix_millis(stamp: u32) -> Option<i64> {
    let date = (stamp >> 16) as u16;
    let time = stamp as u16;

    if date == 0 && time == 0 {
        return None;
    }

    let day = i64::from(date & 0x1F);
    let month = i64::from((date >> 5) & 0x0F);
    let year = 1980 + i64::from(date >> 9);

    if !(1..=12).contains(&month) || !(1..=31).contains(&day) {
        return None;
    }

    let seconds = i64::from(time & 0x1F) * 2;
    let minutes = i64::from((time >> 5) & 0x3F);
    let hours = i64::from((time >> 11) & 0x1F);

    let days = days_from_civil(year, month, day);
    Some((days * 86_400 + hours * 3600 + minutes * 60 + seconds) * 1000)
}

/// Days since 1970-01-01 for a Gregorian date, by Howard Hinnant's civil-days algorithm — the same
/// arithmetic the ZIP reader needs for the same DOS timestamp.
fn days_from_civil(year: i64, month: i64, day: i64) -> i64 {
    let year = if month <= 2 { year - 1 } else { year };
    let era = if year >= 0 { year } else { year - 399 } / 400;
    let of_era = year - era * 400;
    let of_year = (153 * (if month > 2 { month - 3 } else { month + 9 }) + 2) / 5 + day - 1;
    let of_era = of_era * 365 + of_era / 4 - of_era / 100 + of_year;

    era * 146_097 + of_era - 719_468
}
