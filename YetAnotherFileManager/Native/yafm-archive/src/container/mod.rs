//! The shared shape every container speaks.
//!
//! A container knows how to list itself and how to hand back one member at a time; the traits below
//! are the only thing the window talks to. That is what makes "one backend" possible: a ZIP and a 7z
//! differ in their files here, not in the caller.

pub mod ar;
pub mod arj;
pub mod cab;
pub mod chm;
pub mod cpio;
pub mod cramfs;
pub mod disk;
pub mod ext;
pub mod fat;
pub mod inplace;
pub mod iso;
pub mod lzh;
pub mod nsis;
pub mod partition;
pub mod rar;
pub mod sevenz;
pub mod squashfs;
pub mod tar;
pub mod udf;
pub mod wim;
pub mod xar;
pub mod zip;

use std::io::{Read, Write};
use std::path::Path;

use crate::error::{Error, Result};
use crate::format::Format;

pub use inplace::{extract_in_place, InPlaceOptions};

/// How a member was compressed, named in the terms every container agrees on.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Method {
    Store,
    Deflate,
    Deflate64,
    Bzip2,
    Lzma,
    Lzma2,
    Xz,
    Ppmd,
    Zstd,
    Lzx,
    Unknown(u16),
}

/// How a container protects its members, if at all.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Encryption {
    None,
    ZipCrypto,
    Aes128,
    Aes192,
    Aes256,
}

/// What opening needs beyond the file itself.
#[derive(Clone, Debug, Default)]
pub struct OpenOptions {
    pub password: Option<String>,
    /// A code page the visitor chose for the legacy formats; UTF-8 when nothing is set.
    pub codepage: Option<&'static encoding_rs::Encoding>,
}

/// What writing a new archive needs.
#[derive(Clone, Debug)]
pub struct CreateOptions {
    pub method: Method,
    pub level: u8,
    pub encryption: Encryption,
    pub password: Option<String>,
    /// How many cores a parallel compressor may use; 0 asks for the machine's own count.
    pub threads: usize,
}

impl Default for CreateOptions {
    fn default() -> Self {
        Self {
            method: Method::Deflate,
            level: 6,
            encryption: Encryption::None,
            password: None,
            threads: 0,
        }
    }
}

/// One member, as the index sees it. Sizes and methods are known before anything is decompressed,
/// which is what lets a huge archive be paged through.
#[derive(Clone, Debug)]
pub struct Entry {
    pub index: usize,
    /// The member's path inside the archive, always with forward slashes.
    pub name: String,
    pub is_directory: bool,
    /// Uncompressed size.
    pub size: u64,
    /// Size on disk, when the container stores it.
    pub compressed: u64,
    pub crc32: u32,
    pub method: Method,
    pub encrypted: bool,
    /// Modification time in Unix milliseconds.
    pub modified: Option<i64>,
    /// The container's own attribute word: a Unix mode, a DOS attribute, or zero.
    pub attributes: u32,
}

/// An opened archive: its index, and a way to decompress one member at a time.
pub trait Archive: Send {
    fn format(&self) -> Format;

    fn entries(&self) -> &[Entry];

    /// Streams one member's uncompressed bytes into `out`.
    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()>;

    /// Reads a slice of one member without decompressing what comes before it, when the container
    /// can seek. Formats whose members are one solid stream answer [`Error::Unsupported`].
    fn extract_range(
        &mut self,
        _index: usize,
        _offset: u64,
        _len: usize,
        _out: &mut dyn Write,
    ) -> Result<()> {
        Err(Error::Unsupported(
            "this format cannot read a member from the middle".to_string(),
        ))
    }

    /// The archive's own comment, when it has one.
    fn comment(&self) -> Option<&str> {
        None
    }
}

/// An archive being written.
pub trait ArchiveWriter: Send {
    fn add_file(
        &mut self,
        name: &str,
        source: &mut dyn Read,
        size: u64,
        modified: Option<i64>,
    ) -> Result<()>;

    fn add_directory(&mut self, name: &str) -> Result<()>;

    /// Writes the end of the container and closes the file.
    fn finish(self: Box<Self>) -> Result<()>;
}

/// Opens any archive the engine knows.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    match crate::format::detect(path)? {
        Format::Zip => zip::open(path, options),
        Format::SevenZip => sevenz::open(path, options),
        Format::Tar
        | Format::Gzip
        | Format::Bzip2
        | Format::Xz
        | Format::Zstd
        | Format::Lzma
        | Format::Compress => tar::open(path, options),
        Format::Iso => iso::open(path, options),
        Format::Lzh => lzh::open(path, options),
        Format::Cab => cab::open(path, options),
        Format::Cpio => cpio::open(path, options),
        Format::Ar | Format::Deb | Format::Rpm => ar::open(path, options),
        Format::Squashfs => squashfs::open(path, options),
        Format::Cramfs => cramfs::open(path, options),
        Format::Xar => xar::open(path, options),
        Format::Udf => udf::open(path, options),
        Format::Wim => wim::open(path, options),
        Format::Chm => chm::open(path, options),
        Format::Nsis => nsis::open(path, options),
        Format::Arj => arj::open(path, options),
        Format::Rar => rar::open(path, options),
        Format::Dmg | Format::Vhd | Format::Vhdx | Format::Vmdk | Format::Qcow2 | Format::Vdi => {
            disk::open(path, options)
        }
        Format::Fat => fat::open(path, options),
        Format::Ext => ext::open(path, options),
        Format::Gpt | Format::Mbr | Format::Apm => partition::open(path, options),
        other => Err(Error::Unsupported(format!("{other:?}"))),
    }
}

/// Starts a new archive of `format`.
pub fn create(format: Format, path: &Path, options: CreateOptions) -> Result<Box<dyn ArchiveWriter>> {
    match format {
        Format::Zip => zip::create(path, options),
        Format::SevenZip => sevenz::create(path, options),
        Format::Tar | Format::Gzip | Format::Bzip2 | Format::Xz | Format::Zstd => {
            tar::create(format, path, options)
        }
        other => Err(Error::Unsupported(format!("writing {other:?}"))),
    }
}
