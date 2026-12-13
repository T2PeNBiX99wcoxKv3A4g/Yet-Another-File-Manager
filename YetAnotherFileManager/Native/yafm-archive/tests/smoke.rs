//! The crate's door: detection has to name a file by what it holds, not by what it is called.

use std::io::Write;

use yafm_archive::{detect, Format};

fn file(name: &str, bytes: &[u8]) -> (tempfile::TempDir, std::path::PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut handle = std::fs::File::create(&path).expect("a file");
    handle.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

#[test]
fn a_zip_is_named_by_its_signature_even_when_the_name_lies() {
    let (_dir, path) = file("really-a-7z.zip", b"PK\x03\x04\x14\x00\x00\x00");
    assert_eq!(detect(&path).expect("a format"), Format::Zip);
}

#[test]
fn seven_zip_and_rar_are_recognised() {
    let (_dir, seven) = file("x.bin", b"7z\xBC\xAF\x27\x1C\x00\x04");
    assert_eq!(detect(&seven).expect("a format"), Format::SevenZip);

    let (_dir, rar) = file("x.bin", b"Rar!\x1A\x07\x01\x00");
    assert_eq!(detect(&rar).expect("a format"), Format::Rar);
}

#[test]
fn a_tar_is_found_by_its_header_at_offset_257() {
    let mut bytes = vec![0u8; 512];
    bytes[257..262].copy_from_slice(b"ustar");
    let (_dir, path) = file("archive.bin", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Tar);
}

#[test]
fn streams_are_recognised_by_their_first_two_bytes() {
    for (bytes, expected) in [
        (b"BZh9".as_slice(), Format::Bzip2),
        (&[0x1F, 0x8B, 0x08][..], Format::Gzip),
        (&[0x1F, 0x9D, 0x90][..], Format::Compress),
        (&[0xFD, 0x37, 0x7A, 0x58, 0x5A, 0x00][..], Format::Xz),
        (&[0x28, 0xB5, 0x2F, 0xFD][..], Format::Zstd),
    ] {
        let (_dir, path) = file("stream.bin", bytes);
        assert_eq!(detect(&path).expect("a format"), expected);
    }
}

#[test]
fn the_extension_is_the_fallback_when_no_signature_matches() {
    let (_dir, path) = file("volume.001", b"\x00\x01\x02\x03");
    assert_eq!(detect(&path).expect("a format"), Format::Split);

    let (_dir, path) = file("disk.iso", b"no signature here");
    assert_eq!(detect(&path).expect("a format"), Format::Iso);
}

#[test]
fn an_unknown_file_says_so_with_its_name() {
    let (_dir, path) = file("notes.txt", b"hello");
    match detect(&path).expect("a format") {
        Format::Unknown(name) => assert_eq!(name, "notes.txt"),
        other => panic!("expected Unknown, got {other:?}"),
    }
}
