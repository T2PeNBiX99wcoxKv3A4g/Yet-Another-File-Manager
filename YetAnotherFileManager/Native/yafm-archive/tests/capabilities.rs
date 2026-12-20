//! Capability probing: header-only answers for supported, unsupported and split archives.

use std::fs;
use std::path::{Path, PathBuf};

use tempfile::TempDir;
use yafm_archive::format::{capabilities, Format};
use yafm_archive::{detect, probe_encryption, OpenOptions};

fn file(root: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = root.path().join(name);
    fs::write(&path, bytes).expect("a fixture file");
    path
}

fn zip_magic() -> &'static [u8] {
    b"PK\x03\x04"
}

#[test]
fn a_zip_is_readable_writable_and_drainable() {
    let root = TempDir::new().expect("a scratch folder");
    let path = file(&root, "sample.zip", zip_magic());
    let answer = capabilities(&path);

    assert!(answer.is_archive);
    assert_eq!("zip", answer.format);
    assert!(answer.writable);
    assert!(answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(answer.supports_in_place);
    assert!(Format::Zip.readable());
    assert!(Format::Zip.supports_encoding());
    assert_eq!("rockstar-img", Format::RockstarImg.id());
    assert_eq!("unreal-pak", Format::UnrealPak.id());
    assert_eq!("chromium-pak", Format::ChromiumPak.id());
    assert_eq!("gamemaker", Format::GameMaker.id());
}

#[test]
fn non_zip_extensions_are_not_claimed_as_editable() {
    let root = TempDir::new().expect("a scratch folder");

    let jar = file(&root, "library.jar", zip_magic());
    let answer = capabilities(&jar);
    assert!(answer.is_archive);
    assert_eq!("zip", answer.format);
    assert!(!answer.writable);
    assert!(!answer.supports_in_place);
    assert!(answer.supports_encoding);

    let zipx = file(&root, "legacy.zipx", zip_magic());
    let answer = capabilities(&zipx);
    assert!(answer.is_archive);
    assert!(!answer.writable);
    assert!(!answer.supports_in_place);
}

#[test]
fn modern_formats_are_readable_but_not_encoding_aware_or_drainable() {
    let root = TempDir::new().expect("a scratch folder");

    let seven = file(&root, "bundle.7z", b"7z\xBC\xAF\x27\x1C");
    let answer = capabilities(&seven);
    assert!(answer.is_archive);
    assert_eq!("7z", answer.format);
    assert!(!answer.writable);
    assert!(!answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(!answer.supports_in_place);

    let rar = file(&root, "legacy.rar", b"Rar!\x1A\x07\x00");
    let answer = capabilities(&rar);
    assert!(answer.is_archive);
    assert_eq!("rar", answer.format);
    assert!(!answer.writable);
    // The RAR reader leaves name decoding to UnRAR and never reads OpenOptions::codepage.
    assert!(!answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(!answer.supports_in_place);

    let later = file(&root, "legacy.part2.rar", b"Rar!\x1A\x07\x00");
    assert!(!capabilities(&later).is_archive);

    let old_later = file(&root, "legacy.r00", b"Rar!\x1A\x07\x00");
    assert!(!capabilities(&old_later).is_archive);
}

#[test]
fn unknown_files_directories_and_detected_only_formats_are_not_archives() {
    let root = TempDir::new().expect("a scratch folder");

    let png = file(&root, "picture.png", b"\x89PNG\r\n\x1A\n");
    let answer = capabilities(&png);
    assert!(!answer.is_archive);
    assert_eq!("unknown", answer.format);
    assert!(!answer.writable);
    assert!(!answer.supports_encoding);
    assert!(!answer.supports_extraction);
    assert!(!answer.supports_in_place);

    assert!(!capabilities(root.path()).is_archive);
    assert!(!capabilities(&root.path().join("missing.zip")).is_archive);

    // ITOLITLS version 1, 0x28-byte primary header: detected as HXS but the reader refuses it.
    let mut hxs = b"ITOLITLS".to_vec();
    hxs.extend_from_slice(&1u32.to_le_bytes());
    hxs.extend_from_slice(&0x28u32.to_le_bytes());
    let hxs = file(&root, "help.hxs", &hxs);
    assert!(!capabilities(&hxs).is_archive);
}

#[test]
fn tar_and_compressed_tar_differ_only_in_place() {
    let root = TempDir::new().expect("a scratch folder");

    let mut tar = vec![0u8; 512];
    tar[257..262].copy_from_slice(b"ustar");
    let path = file(&root, "sample.tar", &tar);
    let answer = capabilities(&path);
    assert!(answer.is_archive);
    assert_eq!("tar", answer.format);
    assert!(!answer.writable);
    assert!(!answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(answer.supports_in_place);

    let gzip = file(&root, "sample.tar.gz", &[0x1F, 0x8B]);
    let answer = capabilities(&gzip);
    assert!(answer.is_archive);
    assert_eq!("gzip", answer.format);
    assert!(!answer.writable);
    assert!(answer.supports_extraction);
    assert!(!answer.supports_in_place);
}

#[test]
fn game_formats_claim_encoding_only_where_the_reader_honours_codepage() {
    let root = TempDir::new().expect("a scratch folder");

    // Rockstar IMG and RGSS decode byte names through OpenOptions::codepage (legacy fallback for
    // RGSS); RPF does the same for its legacy name table. The other game containers store UTF-8 or
    // UTF-16 names and ignore the option.
    let rockstar = file(&root, "models.img", b"VER2");
    let answer = capabilities(&rockstar);
    assert!(answer.is_archive);
    assert_eq!("rockstar-img", answer.format);
    assert!(answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(!answer.writable);
    assert!(!answer.supports_in_place);

    let rgss = file(&root, "game.rgssad", b"RGSSAD\0");
    let answer = capabilities(&rgss);
    assert!(answer.is_archive);
    assert_eq!("rgss", answer.format);
    assert!(answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(!answer.supports_in_place);

    // A minimal IFF `FORM ... GEN8 ...` header: GameMaker reads UTF-8 names and ignores codepage.
    let mut gamemaker = b"FORM".to_vec();
    gamemaker.extend_from_slice(&8u32.to_le_bytes());
    gamemaker.extend_from_slice(b"GEN8");
    gamemaker.extend_from_slice(&0u32.to_le_bytes());
    let data_win = file(&root, "data.win", &gamemaker);
    let answer = capabilities(&data_win);
    assert!(answer.is_archive);
    assert_eq!("gamemaker", answer.format);
    assert!(!answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(!answer.supports_in_place);

    for format_id in [
        Format::RockstarImg,
        Format::Rpf,
        Format::Rgss,
    ] {
        assert!(format_id.supports_encoding(), "{}", format_id.id());
    }

    for format_id in [
        Format::SevenZip,
        Format::Rar,
        Format::Tar,
        Format::Gzip,
        Format::Bzip2,
        Format::Xz,
        Format::Zstd,
        Format::Vpk,
        Format::UnityBundle,
        Format::UnrealPak,
        Format::ChromiumPak,
        Format::GameMaker,
        Format::IoStore,
        Format::Bsa,
        Format::Mpq,
        Format::GodotPck,
        Format::RenpyRpa,
        Format::Asar,
        Format::Xp3,
        Format::Ar,
    ] {
        assert!(!format_id.supports_encoding(), "{}", format_id.id());
    }
}

#[test]
fn a_read_only_image_and_a_legacy_byte_name_image_are_detected() {
    let root = TempDir::new().expect("a scratch folder");

    let mut iso = vec![0u8; 0x8008];
    iso[0x8001..0x8006].copy_from_slice(b"CD001");
    let path = file(&root, "disc.iso", &iso);
    let answer = capabilities(&path);
    assert!(answer.is_archive);
    assert_eq!("iso", answer.format);
    assert!(!answer.writable);
    assert!(answer.supports_encoding);
    assert!(answer.supports_extraction);
    assert!(!answer.supports_in_place);
}

#[test]
fn encrypted_volume_formats_are_named_but_not_readable_archives() {
    let root = TempDir::new().expect("a scratch folder");

    let mut bitlocker = vec![0u8; 512];
    bitlocker[3..11].copy_from_slice(b"-FVE-FS-");
    bitlocker[510] = 0x55;
    bitlocker[511] = 0xAA;
    let path = file(&root, "locked.img", &bitlocker);
    assert_eq!(detect(&path).expect("a format"), Format::BitLocker);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let mut luks = vec![0u8; 512];
    luks[..6].copy_from_slice(b"LUKS\xBA\xBE");
    luks[6..8].copy_from_slice(&2u16.to_be_bytes());
    let path = file(&root, "volume.luks", &luks);
    assert_eq!(detect(&path).expect("a format"), Format::Luks);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let mut vera = vec![0x90u8; 512];
    let marker = b" VeraCrypt Boot Loader\r\n";
    vera[5..5 + marker.len()].copy_from_slice(marker);
    vera[510] = 0x55;
    vera[511] = 0xAA;
    let path = file(&root, "boot.img", &vera);
    assert_eq!(detect(&path).expect("a format"), Format::VeraCrypt);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    for (format, id) in [
        (Format::BitLocker, "bitlocker"),
        (Format::Luks, "luks"),
        (Format::VeraCrypt, "veracrypt"),
    ] {
        assert_eq!(format.id(), id);
        assert!(!format.readable(), "{id} is detected only");
    }

    // Like other detected-only formats, an encrypted volume is not an archive the engine opens.
    let answer = capabilities(&path);
    assert!(!answer.is_archive);
    assert_eq!("unknown", answer.format);
    assert!(!answer.supports_extraction);
}

#[test]
fn a_short_first_part_of_a_tar_set_is_still_recognised_but_never_drained() {
    let root = TempDir::new().expect("a scratch folder");

    let mut tar = vec![0u8; 512];
    tar[257..262].copy_from_slice(b"ustar");
    let first = file(&root, "set.tar.001", &tar[..100]);
    file(&root, "set.tar.002", &tar[100..]);

    let answer = capabilities(&first);
    assert!(answer.is_archive);
    assert_eq!("tar", answer.format);
    assert!(!answer.writable);
    assert!(answer.supports_extraction);
    assert!(!answer.supports_in_place);
}

#[test]
fn split_sets_are_archives_but_read_only_and_never_drained() {
    let root = TempDir::new().expect("a scratch folder");

    let first = file(&root, "parts.zip.001", zip_magic());
    file(&root, "parts.zip.002", b"rest");
    let answer = capabilities(&first);
    assert!(answer.is_archive);
    assert_eq!("zip", answer.format);
    assert!(!answer.writable);
    assert!(!answer.supports_in_place);

    let unknown_part = file(&root, "parts.zip.003", b"more");
    assert!(!capabilities(&unknown_part).is_archive);

    // WinZip's `volume.z01` + `volume.zip` set: the `.zip` is the entry point, but not editable.
    file(&root, "volume.z01", zip_magic());
    let last = file(&root, "volume.zip", b"rest");
    let answer = capabilities(&last);
    assert!(answer.is_archive);
    assert_eq!("zip", answer.format);
    assert!(!answer.writable);
    assert!(!answer.supports_in_place);

    // The `.z01` part carries the ZIP signature too, so it is detectable, but it is still a part.
    let first_part = root.path().join("volume.z01");
    let answer = capabilities(Path::new(&first_part));
    assert!(answer.is_archive);
    assert!(!answer.writable);
    assert!(!answer.supports_in_place);
}
