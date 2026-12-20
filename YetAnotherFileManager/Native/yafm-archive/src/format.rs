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
    BitLocker,
    Luks,
    VeraCrypt,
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
    ChromiumPak,
    GameMaker,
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

    /// The stable lower-case identifier the UI and the C ABI use for this format.
    pub fn id(&self) -> &'static str {
        match self {
            Format::Zip => "zip",
            Format::SevenZip => "7z",
            Format::Rar => "rar",
            Format::Tar => "tar",
            Format::Gzip => "gzip",
            Format::Bzip2 => "bzip2",
            Format::Xz => "xz",
            Format::Lzma => "lzma",
            Format::Zstd => "zstd",
            Format::Compress => "compress",
            Format::Lzh => "lzh",
            Format::Cab => "cab",
            Format::Iso => "iso",
            Format::Cpio => "cpio",
            Format::Ar => "ar",
            Format::Rpm => "rpm",
            Format::Deb => "deb",
            Format::Xar => "xar",
            Format::Wim => "wim",
            Format::Cramfs => "cramfs",
            Format::Squashfs => "squashfs",
            Format::Nsis => "nsis",
            Format::Chm => "chm",
            Format::Arj => "arj",
            Format::Ace => "ace",
            Format::Dmg => "dmg",
            Format::Vhd => "vhd",
            Format::Vhdx => "vhdx",
            Format::Vmdk => "vmdk",
            Format::Qcow2 => "qcow2",
            Format::Vdi => "vdi",
            Format::Fat => "fat",
            Format::Ext => "ext",
            Format::Gpt => "gpt",
            Format::Mbr => "mbr",
            Format::Apm => "apm",
            Format::Udf => "udf",
            Format::Hfs => "hfs",
            Format::Ntfs => "ntfs",
            Format::Apfs => "apfs",
            Format::BitLocker => "bitlocker",
            Format::Luks => "luks",
            Format::VeraCrypt => "veracrypt",
            Format::Compound => "compound",
            Format::Elf => "elf",
            Format::Pe => "pe",
            Format::Coff => "coff",
            Format::Te => "te",
            Format::MachO => "macho",
            Format::Mub => "mub",
            Format::UefiFirmware => "uefi-firmware",
            Format::UefiCapsule => "uefi-capsule",
            Format::Swf => "swf",
            Format::Ppmd => "ppmd",
            Format::Sparse => "sparse",
            Format::Flv => "flv",
            Format::IHex => "ihex",
            Format::Base64 => "base64",
            Format::Hxs => "hxs",
            Format::MsLz => "mslz",
            Format::Lp => "lp",
            Format::RockstarImg => "rockstar-img",
            Format::Vpk => "vpk",
            Format::UnityBundle => "unity-bundle",
            Format::UnrealPak => "unreal-pak",
            Format::ChromiumPak => "chromium-pak",
            Format::GameMaker => "gamemaker",
            Format::IoStore => "iostore",
            Format::Rpf => "rpf",
            Format::Bsa => "bsa",
            Format::Mpq => "mpq",
            Format::GodotPck => "godot-pck",
            Format::RenpyRpa => "renpy-rpa",
            Format::Asar => "asar",
            Format::Rgss => "rgss",
            Format::Xp3 => "xp3",
            Format::Lz4 => "lz4",
            Format::Split => "split",
            Format::Unknown(_) => "unknown",
        }
    }

    /// Whether `container::open` has a reader that can actually open this format. Formats that are
    /// only recognised by their signature (HXS/LIT, ACE), encrypted whole volumes and the virtual
    /// split marker are not.
    pub fn readable(&self) -> bool {
        !matches!(
            self,
            Format::Ace
                | Format::Hxs
                | Format::Split
                | Format::BitLocker
                | Format::Luks
                | Format::VeraCrypt
                | Format::Unknown(_)
        )
    }

    /// Whether `container::open` passes `OpenOptions::codepage` down to member-name decoding in a
    /// way that can change the names the reader reports. Modern formats whose names are UTF-16,
    /// UTF-8 or otherwise self-describing ignore the option; legacy byte-name formats honour it.
    ///
    /// Verified against the `codepage` use of every container reader:
    /// * Zip: legacy names without the UTF-8 flag (or Unicode path extra field).
    /// * Arj, Cab, Cpio, Cramfs, Ext, Fat, Hfs (HFS classic raw names), Iso (primary descriptor
    ///   names; Joliet is UCS-2), Lzh, Nsis, Ppmd (name through Cpio), Rpf (legacy RPF2/3 names),
    ///   RockstarImg, Rgss (non-UTF-8 fallback), Squashfs, Udf (non-UCS-2 names), Deb and Rpm
    ///   (embedded tar/cpio payload names).
    /// * Not Rar: the UnRAR library decodes names itself and `rar.rs` never reads
    ///   `OpenOptions::codepage`. Not 7z/Tar/stream compressors (names are UTF-16 or raw UTF-8 and
    ///   `tar.rs` ignores the options), nor the password-only modern containers.
    pub fn supports_encoding(&self) -> bool {
        matches!(
            self,
            Format::Zip
                | Format::Deb
                | Format::Rpm
                | Format::Arj
                | Format::Cab
                | Format::Cpio
                | Format::Cramfs
                | Format::Ext
                | Format::Fat
                | Format::Hfs
                | Format::Iso
                | Format::Lzh
                | Format::Nsis
                | Format::Ppmd
                | Format::Rpf
                | Format::RockstarImg
                | Format::Rgss
                | Format::Squashfs
                | Format::Udf
        )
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

    // Encrypted disk images whose outer wrapper replaces the normal container signature.
    if head.starts_with(b"encrcdsa") {
        return Some(Format::Dmg);
    }

    if head.starts_with(b"KDMV") || crate::container::disk::looks_like_vmdk_descriptor(head) {
        return Some(Format::Vmdk);
    }

    if head.len() >= 512 && &head[3..11] == b"-FVE-FS-" {
        return Some(Format::BitLocker);
    }

    if is_luks(head) {
        return Some(Format::Luks);
    }

    if is_veracrypt_bootloader(head) {
        return Some(Format::VeraCrypt);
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
        crate::container::gamemaker::signature(head),
    ]
    .into_iter()
    .flatten()
    {
        return Some(found);
    }

    for found in [
        crate::container::rockstar_img::signature(path, head),
        crate::container::chromium_pak::signature(path, head),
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

/// A LUKS/LUKS2 primary header starts with `LUKS\xBA\xBE` and a version of 1 or 2. The secondary
/// LUKS2 header at 0x4000 starts with the byte-swapped `SKUL\xBA\xBE`; it is still a reliable marker
/// when the primary header was overwritten.
fn is_luks(head: &[u8]) -> bool {
    let has = |at: usize, magic: &[u8]| {
        head.len() >= at + magic.len() + 2 && &head[at..at + magic.len()] == magic
    };
    let version = |at: usize| u16::from_be_bytes([head[at + 6], head[at + 7]]);

    (has(0, b"LUKS\xBA\xBE") && matches!(version(0), 1 | 2))
        || (has(0x4000, b"SKUL\xBA\xBE") && version(0x4000) == 2)
}

/// VeraCrypt and TrueCrypt file-hosted volumes have no magic and look like random bytes. Their
/// system-encryption boot sector is the one reliably identifiable form: a valid boot signature and
/// the bootloader's own name string in the first sector.
fn is_veracrypt_bootloader(head: &[u8]) -> bool {
    if head.len() < 512 || head[510] != 0x55 || head[511] != 0xAA {
        return false;
    }
    let sector = &head[..512];
    [
        b" VeraCrypt Boot Loader".as_slice(),
        b" TrueCrypt Boot Loader".as_slice(),
    ]
    .into_iter()
    .any(|marker| sector.windows(marker.len()).any(|window| window == marker))
}

/// What the window needs to know about a file's archive capabilities. Every field is resolved from
/// the engine's own signature probe and the readers that are actually wired into `container::open`;
/// extension alone never turns a file into an archive.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Capabilities {
    pub is_archive: bool,
    pub format: String,
    pub writable: bool,
    pub supports_encoding: bool,
    pub supports_extraction: bool,
    pub supports_in_place: bool,
}

impl Capabilities {
    /// The answer for a missing path, a directory, an unknown file or a detected-only format.
    pub fn none() -> Self {
        Self {
            is_archive: false,
            format: "unknown".to_string(),
            writable: false,
            supports_encoding: false,
            supports_extraction: false,
            supports_in_place: false,
        }
    }
}

/// Probes one file path without opening or listing the container. Anything that is not a readable
/// archive format the engine supports answers `Capabilities::none()`.
pub fn capabilities(path: &Path) -> Capabilities {
    if !path.metadata().is_ok_and(|metadata| metadata.is_file()) {
        return Capabilities::none();
    }

    let mut detected = match detect(path) {
        Ok(format) => format,
        Err(_) => return Capabilities::none(),
    };

    // A `.001` part whose first bytes do not hold the signature yet (a short TAR header split
    // before byte 257, or a split image descriptor) is still one archive: probe the joined head.
    if detected == Format::Split {
        let head = split_head(path);
        detected = match signature(path, &head) {
            Some(format) => format,
            None => return Capabilities::none(),
        };
    }

    if !detected.readable() {
        return Capabilities::none();
    }

    // A later volume of a multi-volume RAR is refused by the reader itself (`rar.rs`).
    if detected == Format::Rar && is_later_rar_volume(path) {
        return Capabilities::none();
    }

    let extension = path
        .extension()
        .and_then(|extension| extension.to_str())
        .map(|extension| extension.to_ascii_lowercase());
    let zip_extension = extension.as_deref() == Some("zip");
    let tar_extension = extension.as_deref() == Some("tar");
    let split = is_split_set(path);

    // `Archives.ApplyChanges` rebuilds a staged workspace with the managed ZIP writer and accepts
    // only a real `.zip` path; a `.zipx`, `.jar`, forced rename or split set is not editable there.
    let writable = detected == Format::Zip && zip_extension && !split;

    // The engine drains ZIP and plain TAR, but the app's `InPlaceExtract.Drains` only offers that
    // for `.zip`/`.tar` files and refuses every numbered or spanned set.
    let supports_in_place = !split
        && ((detected == Format::Zip && zip_extension)
            || (detected == Format::Tar && tar_extension));

    Capabilities {
        is_archive: true,
        format: detected.id().to_string(),
        writable,
        supports_encoding: detected.supports_encoding(),
        supports_extraction: true,
        supports_in_place,
    }
}

/// The numeric suffix of a `name.NNN` split part, when the last component is exactly three digits.
fn numbered_part(path: &Path) -> Option<u32> {
    let name = path.file_name()?.to_str()?;
    let (_, suffix) = name.rsplit_once('.')?;
    if suffix.len() == 3 && suffix.bytes().all(|byte| byte.is_ascii_digit()) {
        suffix.parse().ok()
    } else {
        None
    }
}

/// Whether the path is one part of a split or spanned set, including the final `.zip` of a
/// WinZip `.z01`/`.z02`/`name.zip` set and every `.NNN` numbered part.
fn is_split_set(path: &Path) -> bool {
    if numbered_part(path).is_some() {
        return true;
    }

    let Some(name) = path.file_name().and_then(|name| name.to_str()) else {
        return false;
    };
    let lower = name.to_ascii_lowercase();
    let Some((_, extension)) = lower.rsplit_once('.') else {
        return false;
    };

    if extension.len() == 3
        && extension.starts_with('z')
        && extension[1..].bytes().all(|byte| byte.is_ascii_digit())
    {
        return true;
    }

    if extension == "zip" {
        let original_stem = &name[..name.len() - 4];
        let directory = path.parent().unwrap_or_else(|| Path::new(""));
        return directory.join(format!("{original_stem}.z01")).is_file()
            || directory.join(format!("{original_stem}.Z01")).is_file();
    }

    false
}

/// Reads the first bytes of a `.001` set as if its parts were joined, bounded by the normal
/// signature window so the probe stays a header read.
fn split_head(path: &Path) -> Vec<u8> {
    let mut head = Vec::with_capacity(HEAD);
    let Some(name) = path.file_name().and_then(|name| name.to_str()) else {
        return head;
    };

    if !name.to_ascii_lowercase().ends_with(".001") {
        return head;
    }

    let stem = &name[..name.len() - 4];
    let directory = path.parent().unwrap_or_else(|| Path::new(""));

    for number in 1..=999u32 {
        if head.len() >= HEAD {
            break;
        }

        let Ok(mut part) = File::open(directory.join(format!("{stem}.{number:03}"))) else {
            break;
        };

        let remaining = (HEAD - head.len()) as u64;
        if (&mut part).take(remaining).read_to_end(&mut head).is_err() {
            break;
        }
    }

    head
}

/// Mirrors `rar.rs`'s refusal of later `name.partN.rar`, `name.NNN.rar` and `name.rNN` volumes.
fn is_later_rar_volume(path: &Path) -> bool {
    let Some(name) = path.file_name().and_then(|name| name.to_str()) else {
        return false;
    };
    let lower = name.to_ascii_lowercase();

    if let Some(stem) = lower.strip_suffix(".rar") {
        if let Some((_, number)) = stem.rsplit_once(".part") {
            let numeric = !number.is_empty() && number.bytes().all(|byte| byte.is_ascii_digit());
            if numeric && number.trim_start_matches('0') != "1" {
                return true;
            }
        }

        if let Some((_, number)) = stem.rsplit_once('.') {
            let numeric = number.len() == 3 && number.bytes().all(|byte| byte.is_ascii_digit());
            if numeric && number.parse::<u32>().is_ok_and(|number| number > 1) {
                return true;
            }
        }

        return false;
    }

    let Some((_, extension)) = lower.rsplit_once('.') else {
        return false;
    };

    extension.len() == 3
        && extension.starts_with('r')
        && extension[1..].bytes().all(|byte| byte.is_ascii_digit())
}
