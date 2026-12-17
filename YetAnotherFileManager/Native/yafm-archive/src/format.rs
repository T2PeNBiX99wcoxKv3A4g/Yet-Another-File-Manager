//! Naming a file's container.
//!
//! The signature wins over the extension: an archive whose name lies (a `.zip` that is really a 7z,
//! a split part named `.001`) still opens as what it is. The extension is only consulted when the
//! signature is not one this engine knows, which is how the split-volume names and the few formats
//! without a fixed magic are placed.

use std::fs::File;
use std::io::{Read};
use std::path::Path;

use crate::error::Result;

/// Every container this engine knows, plus the ones it names but does not read yet.
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum Format {
    Zip,
    SevenZip,
    Rar,
    Tar,
    Gzip,
    Bzip2,
    Xz,
    Lzma,
    Zstd,
    Compress,
    Lzh,
    Cab,
    Iso,
    Cpio,
    Ar,
    Rpm,
    Deb,
    Xar,
    Wim,
    Cramfs,
    Squashfs,
    Nsis,
    Chm,
    Arj,
    Ace,
    Dmg,
    Vhd,
    Vhdx,
    Vmdk,
    Qcow2,
    Vdi,
    Fat,
    Ext,
    Gpt,
    Mbr,
    Apm,
    Udf,
    Hfs,
    Ntfs,
    Apfs,
    Compound,
    Elf,
    Pe,
    Coff,
    Te,
    MachO,
    Mub,
    UefiFirmware,
    UefiCapsule,
    Swf,
    Ppmd,
    Sparse,
    Flv,
    IHex,
    Base64,
    Hxs,
    MsLz,
    Lp,
    RockstarImg,
    Vpk,
    UnityBundle,
    UnrealPak,
    IoStore,
    Rpf,
    Bsa,
    Mpq,
    GodotPck,
    RenpyRpa,
    Asar,
    Rgss,
    Xp3,
    Lz4,
    Split,
    Unknown(String),
}

impl Format {
    /// The container a name ending in `extension` (lower case, with the dot) usually holds.
    pub fn from_extension(extension: &str) -> Option<Format> {
        Some(match extension {
            ".zip" | ".zipx" | ".jar" | ".war" | ".apk" | ".xpi" | ".ipa" => Format::Zip,
            ".7z" => Format::SevenZip,
            ".rar" => Format::Rar,
            ".tar" => Format::Tar,
            ".gz" | ".tgz" => Format::Gzip,
            ".bz2" | ".tbz" | ".tbz2" => Format::Bzip2,
            ".xz" | ".txz" => Format::Xz,
            ".lzma" | ".lzma86" => Format::Lzma,
            ".zst" | ".tzst" => Format::Zstd,
            ".z" => Format::Compress,
            ".lzh" | ".lha" => Format::Lzh,
            ".cab" => Format::Cab,
            ".iso" => Format::Iso,
            ".cpio" => Format::Cpio,
            ".ar" => Format::Ar,
            ".rpm" => Format::Rpm,
            ".deb" => Format::Deb,
            ".xar" => Format::Xar,
            ".wim" | ".swm" | ".esd" => Format::Wim,
            ".cramfs" => Format::Cramfs,
            ".squashfs" => Format::Squashfs,
            ".nsis" => Format::Nsis,
            ".chm" => Format::Chm,
            ".arj" => Format::Arj,
            ".ace" => Format::Ace,
            ".dmg" => Format::Dmg,
            ".vhd" => Format::Vhd,
            ".vhdx" | ".avhdx" => Format::Vhdx,
            ".vmdk" => Format::Vmdk,
            ".qcow2" => Format::Qcow2,
            ".vdi" => Format::Vdi,
            ".fat" => Format::Fat,
            ".ext" | ".ext2" | ".ext3" | ".ext4" => Format::Ext,
            ".gpt" => Format::Gpt,
            ".mbr" => Format::Mbr,
            ".apm" => Format::Apm,
            ".udf" => Format::Udf,
            ".hfs" | ".hfsx" => Format::Hfs,
            ".ntfs" => Format::Ntfs,
            ".apfs" => Format::Apfs,
            ".swf" => Format::Swf,
            ".pmd" | ".ppmd" => Format::Ppmd,
            ".simg" => Format::Sparse,
            ".flv" => Format::Flv,
            ".hex" | ".ihex" => Format::IHex,
            ".hxs" => Format::Hxs,
            ".vpk" => Format::Vpk,
            ".mub" => Format::Mub,
            ".macho" => Format::MachO,
            ".unity3d" | ".assetbundle" | ".unitybundle" => Format::UnityBundle,
            ".pak" => Format::UnrealPak,
            ".utoc" | ".ucas" => Format::IoStore,
            ".rpf" => Format::Rpf,
            ".bsa" | ".ba2" => Format::Bsa,
            ".mpq" => Format::Mpq,
            ".pck" => Format::GodotPck,
            ".rpa" => Format::RenpyRpa,
            ".asar" => Format::Asar,
            ".rgssad" | ".rgss2a" | ".rgss3a" => Format::Rgss,
            ".xp3" => Format::Xp3,
            ".lz4" => Format::Lz4,
            ".001" => Format::Split,
            _ => return None,
        })
    }

    /// The extension a newly written archive of this format gets.
    pub fn extension(&self) -> &'static str {
        match self {
            Format::Zip => ".zip",
            Format::SevenZip => ".7z",
            Format::Tar => ".tar",
            Format::Gzip => ".tar.gz",
            Format::Bzip2 => ".tar.bz2",
            Format::Xz => ".tar.xz",
            Format::Zstd => ".tar.zst",
            Format::Lzma => ".lzma",
            _ => "",
        }
    }
}

/// How far into a file a signature can sit: an ISO's volume descriptor starts at 0x8001, so the
/// whole first 32 KiB is read once and shared by every check below.
const HEAD: usize = 0x8008;

/// Names the container a file holds: its signature first, its extension only when nothing matched.
pub fn detect(path: &Path) -> Result<Format> {
    let mut file = File::open(path)?;
    let mut head = Vec::with_capacity(HEAD);
    (&mut file).take(HEAD as u64).read_to_end(&mut head)?;

    if let Some(format) = signature(path, &head) {
        return Ok(format);
    }

    let name = path
        .file_name()
        .and_then(|name| name.to_str())
        .unwrap_or_default()
        .to_ascii_lowercase();

    // A tar of any of the stream compressors is named `something.tar.gz`; the tail decides which.
    for (suffix, format) in [
        (".tar.gz", Format::Gzip),
        (".tgz", Format::Gzip),
        (".tar.bz2", Format::Bzip2),
        (".tbz", Format::Bzip2),
        (".tbz2", Format::Bzip2),
        (".tar.xz", Format::Xz),
        (".txz", Format::Xz),
        (".tar.zst", Format::Zstd),
        (".tzst", Format::Zstd),
    ] {
        if name.ends_with(suffix) {
            return Ok(format);
        }
    }

    let extension = name.rsplit_once('.').map(|(_, extension)| format!(".{extension}"));
    Ok(extension
        .as_deref()
        .and_then(Format::from_extension)
        .unwrap_or(Format::Unknown(name)))
}

/// The format whose magic bytes the head of a file starts with, if any.
fn signature(path: &Path, head: &[u8]) -> Option<Format> {
    let at = |offset: usize, bytes: &[u8]| head.len() >= offset + bytes.len() && &head[offset..offset + bytes.len()] == bytes;

    if head.starts_with(b"PK\x03\x04")
        || head.starts_with(b"PK\x05\x06")
        || head.starts_with(b"PK\x07\x08")
    {
        return Some(Format::Zip);
    }

    if head.starts_with(b"7z\xBC\xAF\x27\x1C") {
        return Some(Format::SevenZip);
    }

    if head.starts_with(b"Rar!\x1A\x07") {
        return Some(Format::Rar);
    }

    if head.starts_with(&[0x1F, 0x8B]) {
        return Some(Format::Gzip);
    }

    if head.starts_with(b"BZh") {
        return Some(Format::Bzip2);
    }

    if head.starts_with(&[0xFD, 0x37, 0x7A, 0x58, 0x5A, 0x00]) {
        return Some(Format::Xz);
    }

    if head.starts_with(&[0x28, 0xB5, 0x2F, 0xFD]) {
        return Some(Format::Zstd);
    }

    if head.starts_with(&[0x04, 0x22, 0x4D, 0x18]) {
        return Some(Format::Lz4);
    }

    if head.starts_with(&[0x1F, 0x9D]) {
        return Some(Format::Compress);
    }

    if head.starts_with(b"MSCF") {
        return Some(Format::Cab);
    }

    if head.starts_with(b"ITSF") {
        return Some(Format::Chm);
    }

    if head.starts_with(b"**ACE**") {
        return Some(Format::Ace);
    }

    if head.starts_with(&[0x60, 0xEA]) {
        return Some(Format::Arj);
    }

    if head.starts_with(&[0xED, 0xAB, 0xEE, 0xDB]) {
        return Some(Format::Rpm);
    }

    if head.starts_with(b"!<arch>\n") {
        return Some(if head.len() > 13 && &head[8..13] == b"debia" { Format::Deb } else { Format::Ar });
    }

    if head.starts_with(b"xar!") {
        return Some(Format::Xar);
    }

    if head.starts_with(b"MSWIM\x00\x00\x00") {
        return Some(Format::Wim);
    }

    if head.starts_with(b"070701") || head.starts_with(b"070702") || head.starts_with(b"070707") {
        return Some(Format::Cpio);
    }

    if head.starts_with(&[0x28, 0xCD, 0x3D, 0x45]) {
        return Some(Format::Cramfs);
    }

    if head.starts_with(b"hsqs") || head.starts_with(b"sqsh") {
        return Some(Format::Squashfs);
    }

    if head.starts_with(&[0xEF, 0xBE, 0xAD, 0xDE]) {
        return Some(Format::Nsis);
    }

    if head.starts_with(b"QFI\xFB") {
        return Some(Format::Qcow2);
    }

    if head.starts_with(b"vhdxfile") {
        return Some(Format::Vhdx);
    }

    if crate::container::fat::looks_like(head) {
        return Some(Format::Fat);
    }

    if crate::container::ext::looks_like(head) {
        return Some(Format::Ext);
    }

    for found in [
        crate::container::hfs::signature(head),
        crate::container::ntfs::signature(head),
        crate::container::apfs::signature(head),
        crate::container::compound::signature(head),
        crate::container::executable::signature(head),
        crate::container::macho::signature(head),
        crate::container::uefi::signature(head),
        crate::container::swf::signature(head),
        crate::container::ppmd::signature(head),
        crate::container::sparse::signature(head),
        crate::container::flv::signature(head),
        crate::container::hxs::signature(head),
        crate::container::mslz::signature(head),
        crate::container::lp::signature(head),
        crate::container::vpk::signature(head),
        crate::container::unity::signature(head),
    ]
    .into_iter()
    .flatten()
    {
        return Some(found);
    }

    for found in [
        crate::container::rockstar_img::signature(path, head),
        crate::container::unreal_pak::signature(path, head),
        crate::container::iostore::signature(path, head),
        crate::container::rpf::signature(path, head),
        crate::container::bsa::signature(path, head),
        crate::container::mpq::signature(path, head),
        crate::container::godot::signature(path, head),
        crate::container::renpy::signature(path, head),
        crate::container::asar::signature(path, head),
        crate::container::rgss::signature(path, head),
        crate::container::xp3::signature(path, head),
    ]
    .into_iter()
    .flatten()
    {
        return Some(found);
    }

    if at(0x40, b"<<< Oracle VM VirtualBox Disk Image >>>") {
        return Some(Format::Vdi);
    }

    if at(0x8001, b"CD001") {
        return Some(Format::Iso);
    }

    if at(0x8001, b"BEA01") || at(0x8001, b"NSR0") {
        return Some(Format::Udf);
    }

    if at(257, b"ustar") {
        return Some(Format::Tar);
    }

    // LHA has no fixed magic: the method name sits at offset 2, as in `-lh5-`.
    if head.len() > 7 && &head[2..3] == b"-" && &head[6..7] == b"-" && head[3..6].starts_with(b"lh") {
        return Some(Format::Lzh);
    }

    // Text formats are checked last, after every binary signature, so short ASCII magic such as
    // `VER2` or `UnityFS` is never mistaken for Base64.
    if let Some(found) = crate::container::text::signature(head) {
        return Some(found);
    }

    crate::container::partition::signature(head)
}
