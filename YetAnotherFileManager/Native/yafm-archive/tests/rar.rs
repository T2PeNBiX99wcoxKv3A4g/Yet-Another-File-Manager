//! RAR: listing and extraction, including both protections and a solid block.
//!
//! UnRAR reads these fixtures, so every archive here is a real RAR that a second tool agrees with.
//!
//! * `RAR4` and `RAR5` are written from the format description — marker, main header, one stored
//!   file block per member, end block, with the CRCs the format asks for — because no tool on this
//!   machine writes RAR. Each holds two stored members and a folder, one archive per format
//!   version, so a test can compare exact bytes and exact sizes. 7-Zip lists and extracts both,
//!   and UnRAR has to read them for any of these tests to pass.
//! * `RAR4_COMPRESSED`, `RAR4_ENCRYPTED`, `RAR5_HEADERS_ENCRYPTED` and `RAR5_SOLID` are the sample
//!   archives that ship with the `unrar` crate (MIT licensed), which is where the small real
//!   archives on this machine come from: one RAR 4 member compressed to 21 bytes, one RAR 4 member
//!   encrypted with the password `unrar`, one RAR 5 archive whose headers are encrypted with the
//!   password `password`, and one RAR 5 archive written in solid mode. 7-Zip confirms the member
//!   names and the packed sizes asserted below.
//!
//! Nothing here needs a `rar` binary: the reader is the only tool that has to work.

use std::io::Write;
use std::path::{Path, PathBuf};

use base64::engine::general_purpose::STANDARD;
use base64::Engine;

use yafm_archive::{open, Archive, Error, Format, Method, OpenOptions};

/// RAR 4: `first.txt` (`the first member\n`), the folder `docs`, and `second.bin`
/// (eight binary bytes followed by ` tail\n`).
const RAR4: &str = concat!(
    "UmFyIRoHAM+QcwAADQAAAAAAAAAewXQAgCkAEQAAABEAAAACXDstLQU5plgUMAkAIAAAAGZpcnN0LnR4dHRo",
    "ZSBmaXJzdCBtZW1iZXIKbAd04IAkAAAAAAAAAAAAAgAAAAAFOaZYFDAEABAAAABkb2NzvxF0AIAqAA4AAAAO",
    "AAAAAlhtdRwFOaZYFDAKACAAAABzZWNvbmQuYmluAAH//goNf4AgdGFpbArEPXsAQAcA",
);

/// RAR 5: `alpha.txt` (`alpha\n`), the folder `caf\u{e9}`, and `caf\u{e9}/beta.bin` (six binary
/// bytes followed by ` end\n`).
const RAR5: &str = concat!(
    "UmFyIRoHAQDFGjMyAwEAAKsJqdUaAgIGBgYgwNI4ZuxuYJ8AAAlhbHBoYS50eHRhbHBoYQpD7iSKEQIAAwAQ",
    "wNI4ZgAABWNhZsOpzeiDZx8CAgsGCyDA0jhmU1XuTQAADmNhZsOpL2JldGEuYmluAAIEBgj/IGVuZAoZsjo1",
    "AwUAAA==",
);

/// RAR 4, one compressed member `VERSION` holding `unrar-0.4.0`.
const RAR4_COMPRESSED: &str = concat!(
    "UmFyIRoHAM+QcwAADQAAAAAAAAAPDHQggCcAFQAAAAsAAAADRfN9xqSKB0cdMwcApIEAAFZFUlNJT04MAI/s",
    "ikXMI8hICINi/l/dXFOI8HLEPXsAQAcA",
);

/// RAR 4, `.gitignore` encrypted with the password `unrar`.
const RAR4_ENCRYPTED: &str = concat!(
    "UmFyIRoHAM+QcwAADQAAAAAAAADT2XQkhDIAIAAAABIAAAAD84oDbi2BA0cdMwoApIEAAC5naXRpZ25vcmWJ",
    "BLqMkwZDIh85hflvJV85z+khJAZWPBJPkAbK/Nli2F/wxyMypS5txD17AEAHAA==",
);

/// RAR 5, `.gitignore` with the headers encrypted with the password `password`.
const RAR5_HEADERS_ENCRYPTED: &str = concat!(
    "UmFyIRoHAQCb9TwzIQQAAAEPYGk2Ogo76RuVVujwyW9w3llU+IqF7eqFu5Ud8T9UQbRH0zt9uVUIq2EF/ThX",
    "vjKvKRfFlWD68jfLv5pwASApgwfOR0umx/aDmUllP0GHXFAFKr4s5tAmqjpfd60BOlJkcidJknKA8KiGTaNR",
    "m9lWAX7Cp11fp1dL98JHERp9rfM9fdVNC7ytSELuv0teRu/FAfMmq88Vd/XW7wMxQzanvMOjbWTvxRV+6cSj",
    "O6mJp+1Xfn1RUpfz5ud4WbbyBYFbFpMFScJuBHRi3jnun4FgYDt4MNKdGmrMnsigq6nxhgcd0VGiurfJA18h",
    "Qcq+Rcc+jfgaAJA9cmaV8SZm/dxd8HlyjB27WXMJ+cVjXJonDDfH8LH414+wNUr2AlDwm+YbqZOJWXUh4JX7",
    "yoyLWatDOu+Ng7+qXBM0emk1YsEdFRuoAMOKc0mzztW6Iw+H9UDaazy7WGYYChWGbk1X",
);

/// RAR 5, solid, one member `.gitignore` holding `target\nCargo.lock\n`.
const RAR5_SOLID: &str = concat!(
    "UmFyIRoHAQAgtvoRCgEFBgQFAQGAgABvltiOIAICoAAGkgCkgwKdKstd84oDboAbAQouZ2l0aWdub3JlxYId",
    "JAQvsy3+MMJYkiI4KHgn3/Vj/Y9a1HXSD/FtM4Add1ZRAwUEAA==",
);

/// The bytes of the archive at `index`, in `second.bin` of the RAR 4 fixture.
const SECOND_BIN: [u8; 14] = [
    0x00, 0x01, 0xFF, 0xFE, 0x0A, 0x0D, 0x7F, 0x80, b' ', b't', b'a', b'i', b'l', 0x0A,
];

/// `target\nCargo.lock\n`, the member both of the small real archives hold.
const GITIGNORE: &[u8] = b"target\nCargo.lock\n";

fn fixture(name: &str, base64: &str) -> (tempfile::TempDir, PathBuf) {
    let bytes = STANDARD.decode(base64).expect("a fixture body");

    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = directory.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(&bytes).expect("the fixture bytes");

    (directory, path)
}

fn options(password: Option<&str>) -> OpenOptions {
    OpenOptions {
        password: password.map(str::to_string),
        codepage: None,
    }
}

fn opened(
    name: &str,
    base64: &str,
    password: Option<&str>,
) -> (tempfile::TempDir, Box<dyn Archive>) {
    let (directory, path) = fixture(name, base64);
    let archive = open(&path, options(password)).expect("an archive");
    (directory, archive)
}

fn extract(archive: &mut Box<dyn Archive>, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("the member");
    bytes
}

fn names(archive: &dyn Archive) -> Vec<&str> {
    archive
        .entries()
        .iter()
        .map(|entry| entry.name.as_str())
        .collect()
}

#[test]
fn a_rar4_archive_lists_its_members_with_their_sizes() {
    let (_directory, archive) = opened("small.rar", RAR4, None);

    assert_eq!(archive.format(), Format::Rar);
    assert_eq!(names(&*archive), ["first.txt", "docs/", "second.bin"]);

    let first = &archive.entries()[0];
    assert_eq!(first.index, 0);
    assert_eq!(first.size, 17);
    assert_eq!(first.compressed, 17, "a stored member costs its own size");
    assert_eq!(first.method, Method::Store);
    assert!(!first.encrypted);
    assert!(!first.is_directory);
    assert_eq!(first.attributes, 0x20);
    assert_eq!(
        first.modified,
        Some(1_714_979_290_000),
        "2024-05-06 07:08:10, the DOS time the fixture carries"
    );

    let folder = &archive.entries()[1];
    assert!(folder.is_directory);
    assert_eq!(folder.size, 0);

    assert_eq!(archive.entries()[2].size, SECOND_BIN.len() as u64);
}

#[test]
fn a_rar5_archive_lists_its_members_with_utf8_names() {
    let (_directory, archive) = opened("small5.rar", RAR5, None);

    assert_eq!(archive.format(), Format::Rar);
    assert_eq!(names(&*archive), ["alpha.txt", "caf\u{e9}/", "caf\u{e9}/beta.bin"]);

    let first = &archive.entries()[0];
    assert_eq!(first.size, 6);
    assert_eq!(first.compressed, 6);
    assert_eq!(first.method, Method::Store);
    // RAR 5 keeps the time in UTC and the library converts it to the reading machine's wall clock
    // before reporting it, so the instant shifts by the zone this test runs in.
    let written = first.modified.expect("a modification time");
    let expected = 1_715_000_000_000i64;
    assert!(
        (written - expected).abs() <= 14 * 3600 * 1000,
        "2024-05-06, in whatever zone UnRAR reports it: {written}"
    );

    assert_eq!(archive.entries()[2].size, 11);
}

#[test]
fn two_members_come_back_byte_for_byte() {
    let (_directory, mut archive) = opened("small.rar", RAR4, None);

    assert_eq!(extract(&mut archive, 0), b"the first member\n");
    assert_eq!(extract(&mut archive, 2), SECOND_BIN);
}

#[test]
fn a_member_behind_the_current_one_reopens_the_archive() {
    let (_directory, mut archive) = opened("small.rar", RAR4, None);

    assert_eq!(extract(&mut archive, 2), SECOND_BIN);

    // Backwards costs a reopen, which is the one thing UnRAR cannot do by itself.
    assert_eq!(extract(&mut archive, 0), b"the first member\n");
    assert_eq!(extract(&mut archive, 2), SECOND_BIN);
}

#[test]
fn a_rar5_member_behind_the_current_one_comes_back_too() {
    let (_directory, mut archive) = opened("small5.rar", RAR5, None);

    assert_eq!(extract(&mut archive, 2), b"\x00\x02\x04\x06\x08\xFF end\n");
    assert_eq!(extract(&mut archive, 0), b"alpha\n");
}

#[test]
fn a_folder_holds_no_bytes() {
    let (_directory, mut archive) = opened("small.rar", RAR4, None);

    assert!(extract(&mut archive, 1).is_empty());
}

#[test]
fn a_slice_of_a_member_is_read_without_the_prefix() {
    let (_directory, mut archive) = opened("small.rar", RAR4, None);

    let mut slice = Vec::new();
    archive
        .extract_range(2, 4, 6, &mut slice)
        .expect("a slice of the member");

    assert_eq!(slice, SECOND_BIN[4..10]);
}

#[test]
fn a_slice_that_asks_for_nothing_or_lies_past_the_member_is_empty() {
    let (_directory, mut archive) = opened("small.rar", RAR4, None);

    let mut slice = Vec::new();
    archive
        .extract_range(2, 0, 0, &mut slice)
        .expect("an empty slice");
    assert!(slice.is_empty());

    archive
        .extract_range(2, 99, 8, &mut slice)
        .expect("a slice past the end");
    assert!(slice.is_empty());
}

#[test]
fn a_compressed_rar4_member_lists_its_packed_size_and_unpacks() {
    let (_directory, mut archive) = opened("compressed.rar", RAR4_COMPRESSED, None);

    assert_eq!(names(&*archive), ["VERSION"]);

    let entry = &archive.entries()[0];
    assert_eq!(entry.size, 11);
    assert_eq!(entry.compressed, 21, "the member on disk is bigger than it unpacks to");
    assert_ne!(entry.method, Method::Store);

    assert_eq!(extract(&mut archive, 0), b"unrar-0.4.0");
}

#[test]
fn a_solid_rar5_archive_unpacks_its_member() {
    let (_directory, mut archive) = opened("solid.rar", RAR5_SOLID, None);

    assert_eq!(names(&*archive), [".gitignore"]);

    let entry = &archive.entries()[0];
    assert_eq!(entry.size, GITIGNORE.len() as u64);
    assert_eq!(entry.compressed, 32);

    assert_eq!(extract(&mut archive, 0), GITIGNORE);
}

#[test]
fn an_encrypted_member_needs_its_password_and_rejects_a_wrong_one() {
    // The headers are readable, so the archive opens; only the member is protected.
    let (_directory, mut archive) = opened("crypted.rar", RAR4_ENCRYPTED, None);
    assert_eq!(names(&*archive), [".gitignore"]);
    assert!(archive.entries()[0].encrypted);

    assert!(matches!(
        archive.extract(0, &mut Vec::new()),
        Err(Error::PasswordRequired)
    ));

    let (_directory, mut archive) = opened("crypted.rar", RAR4_ENCRYPTED, Some("not-the-password"));
    assert!(matches!(
        archive.extract(0, &mut Vec::new()),
        Err(Error::WrongPassword)
    ));

    let (_directory, mut archive) = opened("crypted.rar", RAR4_ENCRYPTED, Some("unrar"));
    assert_eq!(extract(&mut archive, 0), GITIGNORE);
}

#[test]
fn encrypted_headers_need_the_password_before_anything_is_listed() {
    let (directory, path) = fixture("hpw.rar", RAR5_HEADERS_ENCRYPTED);

    assert!(matches!(
        open(&path, options(None)),
        Err(Error::PasswordRequired)
    ));

    assert!(matches!(
        open(&path, options(Some("not-the-password"))),
        Err(Error::WrongPassword)
    ));

    let mut archive = open(&path, options(Some("password"))).expect("an archive");
    assert_eq!(names(&*archive), [".gitignore"]);
    assert_eq!(extract(&mut archive, 0), GITIGNORE);

    drop(directory);
}

#[test]
fn a_later_volume_of_a_set_is_refused_with_the_part_to_open() {
    for name in ["archive.part2.rar", "archive.part12.rar", "archive.r00", "archive.r07"] {
        let (_directory, path) = fixture(name, RAR4);
        let error = match open(&path, options(None)) {
            Ok(archive) => panic!("{name} opened as {} members", archive.entries().len()),
            Err(error) => error,
        };

        match error {
            Error::Unsupported(message) => {
                assert!(
                    message.contains("first") || message.contains(".rar"),
                    "{name}: {message}"
                );
            }
            other => panic!("{name}: expected Unsupported, got {other:?}"),
        }
    }

    // The first part of a set is a whole archive as far as this reader is concerned: UnRAR follows
    // the rest itself.
    let (_directory, archive) = opened("archive.part1.rar", RAR4, None);
    assert_eq!(names(&*archive), ["first.txt", "docs/", "second.bin"]);
}

#[test]
fn a_broken_archive_is_reported_as_damaged() {
    let (directory, path) = fixture("broken.rar", RAR4);
    let bytes = std::fs::read(&path).expect("the fixture");
    std::fs::write(&path, &bytes[..60]).expect("a cut archive");

    match open(&path, options(None)) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected Damaged, got {:?}", other.map(|archive| archive.entries().len())),
    }

    drop(directory);
}

#[test]
fn a_fixture_that_is_not_a_rar_is_damaged_rather_than_a_panic() {
    let directory = tempfile::tempdir().expect("a temporary folder");
    let path: &Path = &directory.path().join("fake.rar");
    std::fs::write(path, b"Rar!\x1A\x07\x00 and then nothing a header could use").expect("a file");

    assert!(matches!(open(path, options(None)), Err(Error::Damaged(_))));
}
