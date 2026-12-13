//! Image containers: UDF, WIM and CHM.
//!
//! The UDF fixtures are real images produced by `mkudffs` (UDF 2.01) on a Linux host, filled
//! through a loop mount with a small tree, and gzipped into the constants below because the unused
//! blocks compress to almost nothing. One uses 512-byte blocks and one 2048-byte blocks, which is
//! the difference between a hard-disk image and an optical one: the anchor's byte offset and the
//! width of every descriptor follow the volume's own block size. Both are opened through the crate's
//! own detection, so the volume recognition sequence, the anchor, the descriptor sequence, embedded
//! and extent-backed file entries and the directory walk are exercised against a writer this crate
//! did not produce.
//!
//! The WIM fixture is assembled here: no WIM writer is available on a bare build agent
//! (`dism /Capture-Image` needs elevation on Windows, and there is no `wimlib-imagex`), so the bytes
//! are laid out from the format description and the file data is compressed with the XPRESS encoder
//! of `ms-compress`, the same library the reader decompresses with. That covers the header, the
//! resource table, the XML image list, the metadata directory records, the chunk table and XPRESS
//! and stored chunks, but it inherits this reader's reading of the format. Alternative streams,
//! hard links and a real Microsoft-written image are not covered.
//!
//! The CHM fixture is built the same way: one 32 KiB LZX block, written as an LZX *uncompressed*
//! block because no cabinet-framing LZX encoder is available here. That covers the header, the
//! directory chunks, the section bookkeeping, the reset table and the frame walk, while the
//! Huffman-coded blocks that real help files use are covered by the system help file test, which is
//! gated on one being installed.

use std::fs;
use std::io::Read;
use std::path::PathBuf;

use flate2::read::GzDecoder;
use tempfile::TempDir;
use yafm_archive::{open, Format, OpenOptions};

fn write(dir: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.path().join(name);
    fs::write(&path, bytes).expect("the fixture is written");
    path
}

/// Rounds a length up to the next multiple of `alignment`, which is how both image builders keep
/// their structures where the format expects them.
fn align(value: usize, alignment: usize) -> usize {
    value.div_ceil(alignment) * alignment
}

fn read(archive: &mut dyn yafm_archive::Archive, index: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("the member reads");
    out
}

/// The error an archive that must not open gives, without needing the archive to be printable.
fn open_error(path: &std::path::Path) -> yafm_archive::Error {
    match open(path, OpenOptions::default()) {
        Ok(_) => panic!("{} should not open", path.display()),
        Err(error) => error,
    }
}

fn find(archive: &dyn yafm_archive::Archive, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("{name} is listed"))
}

/// Decodes the base64 the fixtures are embedded as, without pulling in a crate for it.
fn base64(text: &str) -> Vec<u8> {
    const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = Vec::new();
    let mut accumulator = 0u32;
    let mut bits = 0u32;
    for byte in text.bytes() {
        if byte == b'=' || byte.is_ascii_whitespace() {
            continue;
        }
        let value = ALPHABET
            .iter()
            .position(|candidate| *candidate == byte)
            .expect("the fixture is base64") as u32;
        accumulator = (accumulator << 6) | value;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            out.push((accumulator >> bits) as u8);
        }
    }
    out
}

fn gunzip(data: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    GzDecoder::new(data)
        .read_to_end(&mut out)
        .expect("the fixture is gzip");
    out
}

// ---------------------------------------------------------------------------------------------
// UDF
// ---------------------------------------------------------------------------------------------

/// `mkudffs --media-type=hd --blocksize=512 --udfrev=0x0201`, one MiB, gzipped.
const UDF_FIXTURE: &str = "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";

/// A second real image: `mkudffs --media-type=hd --blocksize=2048 --udfrev=0x0201`, eight MiB, so
/// the descriptors are 2048 bytes wide and the anchor sits at the byte offset an optical volume
/// would use. Gzipped for the same reason as the first.
const UDF_OPTICAL_FIXTURE: &str = "H4sICBv9HmsCA2ltZy51ZGYA7NrPTxznHQfgd3YHvCY2YDeOY7mHPURK5FQIjH+1aiVTXCpL1CADFlFTybC7tBubhfKjolLbuJIPuUfqpT1VyqFq5UNOPTXqoYf2H2h7qMSlUmVV8h6dS9J3lgUWimMUYwzJ86yWl3fmO8s7syt95n2XEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA8O3vDPT2Ja4DAHyZ3Bi72dsv/wHgS2Xc/B8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAdisJ+XA9/kwf1ZPbjf6awsjo+PXBgeEnHFZIYmUuHps0jylcmu6rzJT7LpYvzFy4fGWqb7haW16ZuDa0P6dxJoyMjQ8UB+dm5xcqi4uVcnGiVi3NlSu7foVnPX67c40LUJy9s1yemVksnu/p37J79cTDI8c60+5THZPpem28WkNjLTVp216+zwCwqT1meC2mw2j6IJmK/dweZOFT7h2et0J8xPxtnESM1MaJ3K1O1ZYaOZjbqNqSie3rGbkPWfxMiiHcy8baLtEB+PzaYv5/GJPvlav1ZDr28+s5+OaNsZu9/btJ2xcizcYZB/r4+CHIbAA4YI7ExP9+TPy33r4SSs1czebC4XYuvJy1cbI5n7Wr+XA/a3tD+LgzrN0pdMVmJQ3zXa4jABwmaczx7Fv8d1+vJ+XGekA2n86WzYdvFa/XZuZaapNcc0Z92L8f2E/WJgA4gAox/acbK/71pOJyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwR46GfHgnJCEt/STci/3VEw+PHOtMu8/2fKMtaan7ylNeJ6vtic9Hx0N4HJ/h3HC1trxSnLg2NDTWUpe2rbW55jPJZQ/vAwDsp0LM/1800rue/NLlAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAdpAL+fDbkITT79eT2IRwL4Tbodl2uT4A8EVUSPLhZAz+m78vNPqPj4fwUXYf8MmnHF4+2AB8tmb+/+BP9SSL/dUTD48c60y7T3VMpvmQbywJJK31I2PjA8XBudn5hcriYqVcnKhVS3Plyq7vN0ZGx68PDgy/qNudZx7/cLW2vDJxbWjn3UcLg3PzP12o/vBHSzvu7ygMTC8uLUyVlp5wfBxhvOotzjUGHP9gY9B3q1O1xqFJ7olnGHI+1QA8RUfM/6GY8L/7TX0jN9K1zD++1ttMow9+tnkv8Ma2dl3r/cNufk92O9BzjeDNgnBorGVz2vb/pdmYknhef42j/e70q43zSkKHbASAlvw/HdPx0V9Gk/zW/E/X8/8/cUf2/OCbm/n53rZ2e/6f/dqtMxs5f7R3dKffz77x2tnnkf/vNfP/RjyL0t9ebdzBrOd/fvvyR6z7Vdz74Udfbdbl2rO65smH7rVJ9ezyYrWU1c7Fiqu515q14aWsttCsPblWu1CZKs9WepZWlny8ADjA+V/MMu0PxSR9Wv63zP8nt7Wfmf8dzz//u1u2TTZzfaSZ/+lT8v+/ce+//l1cP++OrG79tuLEWqZnS/Z3eqarNZ8YAL4o+f+9mHqflP6xkXnNHGx2k438v7+ymf9/fGlrm9uW/1syv+Nb3Ttt38v8P9Gyrbs5rnZvLwDsqLfvfP+Fi5cuX/n61HSpXJnR19fX19fX19fX1z94fTMXYC/W//8ZkvDr0b9v/B/b1vX//I7r/13b2rB9/f8J//P3vL7/P9myLRvT3PxStTR1tzh9d650Z7HDGw0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPCC5EI+PAhJOP1+Pfm0M264F8Lt0Gy7XB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAvuiTkw2T8mT6qJ7e7sv6awsjo+PXBgeEnHFZIYmUuHpuEtWMKl6b7KjPlvovlCzMXLl+Z6huu1pZXJq4N7c9pnAkjY+MDxcG52fmFyuJipVycqFVLc+XKrl/hWY/f7lzjAhRn7yyXZ2YWi+d7+rfsXj3x8MixzrT7VMdkul4br9bQWEtN2raX7zMAbGqPGf7zmA6j6YNkKuZ/bg+y8Cn3Ds9bIT5i/jZOIkZq40TuVqdqS40czG1UbcnE9vWM3IcsfibFEO5lY22X6AB8fm0x//8ck++Vq/VkOuZ/fj0H37wxdrO3fzdp+0Kk2TjjQB8fPwSZDQAHzJGY+O/ExH/r7Suh1LWWq9lcONzOhZezNk4257N2NR/uZ21vCB93Zr/EO4VYH1bSMN/lOgLAYZLGHD8Z8//d1+tJuStbD8jm09my+fCt4vXazFxLbZJrzqgP+/cD+8naBAAHUCHm/48bK/71pGIeDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/9qhYyIAYQAIgh8iICX2kIIHhMRaHASKaKDI7DY38+UDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD85EhNT8n5jDLbN9zJldXmHwDY0QvpfaduAACAAA==";

/// `big.bin` in the fixture: two and a half kilobytes, so it is stored as an extent rather than
/// inside its file entry.
fn udf_big() -> Vec<u8> {
    (b"0123456789abcdef".repeat(160))[..2500].to_vec()
}

fn udf_image() -> Vec<u8> {
    gunzip(&base64(UDF_FIXTURE))
}

#[test]
fn a_udf_image_lists_its_tree() {
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "fixture.udf", &udf_image());
    let archive = open(&path, OpenOptions::default()).expect("the image opens");

    assert_eq!(archive.format(), Format::Udf);
    let listed: Vec<(&str, bool, u64)> = archive
        .entries()
        .iter()
        .map(|entry| (entry.name.as_str(), entry.is_directory, entry.size))
        .collect();
    // The volume's own order: the root's identifiers, with the subdirectory's contents following
    // the subdirectory itself.
    assert_eq!(
        listed,
        vec![
            ("sub", true, 0),
            ("sub/nested.txt", false, 13),
            ("hello.txt", false, 15),
            ("empty.txt", false, 0),
            ("big.bin", false, 2500),
        ]
    );
    assert!(archive
        .entries()
        .iter()
        .all(|entry| entry.method == yafm_archive::Method::Store));

    // The image was written at 03:59:26 on 2026-12-14 in a zone eight hours ahead of UTC, so the
    // modification time the volume records for every member is that instant in Unix milliseconds.
    let hello = &archive.entries()[find(archive.as_ref(), "hello.txt")];
    assert_eq!(hello.modified, Some(1_797_191_966_000));
}

#[test]
fn a_udf_image_extracts_embedded_and_extent_backed_files() {
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "fixture.udf", &udf_image());
    let mut archive = open(&path, OpenOptions::default()).expect("the image opens");

    // hello.txt sits inside its extended file entry; big.bin is an extent.
    let hello = find(archive.as_ref(), "hello.txt");
    assert_eq!(read(archive.as_mut(), hello), b"hello from udf\n");

    let nested = find(archive.as_ref(), "sub/nested.txt");
    assert_eq!(read(archive.as_mut(), nested), b"nested bytes\n");

    let big = find(archive.as_ref(), "big.bin");
    assert_eq!(read(archive.as_mut(), big), udf_big());

    let empty = find(archive.as_ref(), "empty.txt");
    assert!(read(archive.as_mut(), empty).is_empty());
}

#[test]
fn a_udf_image_reads_a_slice_of_an_extent_backed_file() {
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "fixture.udf", &udf_image());
    let mut archive = open(&path, OpenOptions::default()).expect("the image opens");
    let big = find(archive.as_ref(), "big.bin");

    let mut slice = Vec::new();
    archive
        .extract_range(big, 1000, 100, &mut slice)
        .expect("a range of an extent reads");
    assert_eq!(slice, &udf_big()[1000..1100]);

    // A range that starts past the end gives back nothing rather than an error.
    let mut past = Vec::new();
    archive.extract_range(big, 2500, 10, &mut past).unwrap();
    assert!(past.is_empty());
}

#[test]
fn a_udf_image_with_2048_byte_blocks_lists_and_extracts() {
    // The same reader has to find the anchor and step through the descriptors at this volume's own
    // block size, which is the one optical media use.
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "optical.udf", &gunzip(&base64(UDF_OPTICAL_FIXTURE)));
    let mut archive = open(&path, OpenOptions::default()).expect("the image opens");

    let mut listed: Vec<(String, bool, u64)> = archive
        .entries()
        .iter()
        .map(|entry| (entry.name.clone(), entry.is_directory, entry.size))
        .collect();
    listed.sort();
    assert_eq!(
        listed,
        vec![
            ("music".to_string(), true, 0),
            ("music/track.bin".to_string(), false, 3000),
            ("readme.txt".to_string(), false, 15),
        ]
    );
    assert!(archive
        .entries()
        .iter()
        .all(|entry| entry.modified.is_some()));

    let readme = find(archive.as_ref(), "readme.txt");
    assert_eq!(read(archive.as_mut(), readme), b"optical blocks\n");
    let track = find(archive.as_ref(), "music/track.bin");
    assert_eq!(
        read(archive.as_mut(), track),
        (b"0123456789abcdef".repeat(200))[..3000]
    );
}

#[test]
fn a_udf_member_whose_extent_is_sparse_is_listed_but_not_extracted() {
    let dir = tempfile::tempdir().unwrap();
    let mut image = udf_image();
    // big.bin's file entry is at partition block 8, and its first allocation descriptor at 216
    // bytes into it. Raising the extent type to 1 marks the extent as sparse.
    let descriptor = (257 + 8) * 512 + 216;
    image[descriptor..descriptor + 4].copy_from_slice(&((2500u32 | 0x4000_0000).to_le_bytes()));
    let path = write(&dir, "sparse.udf", &image);

    let mut archive = open(&path, OpenOptions::default()).expect("the image still opens");
    let big = find(archive.as_ref(), "big.bin");
    assert_eq!(archive.entries()[big].size, 2500);

    let mut out = Vec::new();
    let error = archive
        .extract(big, &mut out)
        .expect_err("a sparse member is refused");
    assert!(
        error.to_string().contains("sparse"),
        "the message says why: {error}"
    );
    // The rest of the tree is still readable.
    let hello = find(archive.as_ref(), "hello.txt");
    assert_eq!(read(archive.as_mut(), hello), b"hello from udf\n");
}

#[test]
fn a_udf_file_entry_with_short_allocation_descriptors_reads() {
    // mkudffs describes extents with the sixteen-byte long form; the eight-byte short form is what
    // other writers use, and the file entry's ICB tag is what says which. Rewriting big.bin's one
    // descriptor in place turns it into the short form.
    let dir = tempfile::tempdir().unwrap();
    let mut image = udf_image();
    let descriptor = (257 + 8) * 512;
    image[descriptor + 34..descriptor + 36].copy_from_slice(&0u16.to_le_bytes());
    image[descriptor + 212..descriptor + 216].copy_from_slice(&8u32.to_le_bytes());
    image[descriptor + 216..descriptor + 220].copy_from_slice(&2500u32.to_le_bytes());
    image[descriptor + 220..descriptor + 224].copy_from_slice(&9u32.to_le_bytes());
    let path = write(&dir, "short.udf", &image);

    let mut archive = open(&path, OpenOptions::default()).expect("the image opens");
    let big = find(archive.as_ref(), "big.bin");
    assert_eq!(archive.entries()[big].size, 2500);
    assert_eq!(read(archive.as_mut(), big), udf_big());
}

#[test]
fn a_udf_volume_with_a_metadata_or_virtual_partition_is_named_unsupported() {
    let dir = tempfile::tempdir().unwrap();
    let mut image = udf_image();
    // The logical volume descriptor is the second descriptor of the sequence, at block 97, and its
    // partition map's type byte is the first byte of the map table at 440.
    image[97 * 512 + 440] = 2;
    let path = write(&dir, "metadata.udf", &image);

    let error = open_error(&path);
    let message = error.to_string();
    assert!(message.contains("partition"), "{message}");
}

#[test]
fn a_udf_image_that_stops_after_the_recognition_sequence_is_damaged() {
    let dir = tempfile::tempdir().unwrap();
    let mut image = udf_image();
    image.truncate(64 * 1024);
    let path = write(&dir, "truncated.udf", &image);

    let error = open_error(&path);
    assert!(matches!(error, yafm_archive::Error::Damaged(_)), "{error}");
}

// ---------------------------------------------------------------------------------------------
// WIM
// ---------------------------------------------------------------------------------------------

/// One 32 KiB chunk size, as every Microsoft-written WIM uses.
const WIM_CHUNK: usize = 32 * 1024;

fn sha1(bytes: &[u8]) -> [u8; 20] {
    use sha1::{Digest, Sha1};
    let mut hasher = Sha1::new();
    hasher.update(bytes);
    let mut digest = [0u8; 20];
    digest.copy_from_slice(&hasher.finalize());
    digest
}

/// A resource header: packed size with the flag byte on top, offset, unpacked size.
fn resource_header(pack: u64, offset: u64, unpack: u64, flags: u8) -> [u8; 24] {
    let mut header = [0u8; 24];
    header[..8].copy_from_slice(&(pack | (u64::from(flags) << 56)).to_le_bytes());
    header[8..16].copy_from_slice(&offset.to_le_bytes());
    header[16..24].copy_from_slice(&unpack.to_le_bytes());
    header
}

/// Folds a file's bytes into the chunk table and chunks a compressed WIM resource holds.
///
/// A chunk the compressor cannot shrink is stored as it is, which is how the format marks an
/// uncompressed chunk: its packed size equals its unpacked size.
fn wim_chunks(content: &[u8], lzx: bool) -> Vec<u8> {
    let mut chunks = Vec::new();
    for chunk in content.chunks(WIM_CHUNK) {
        let compressed: Option<Vec<u8>> = if lzx {
            ms_compress::lzx_encode::compress_lzx(chunk, chunk.len(), WIM_CHUNK)
                .ok()
                .flatten()
        } else {
            ms_compress::xpress_encode::compress_xpress(chunk, chunk.len())
                .ok()
                .flatten()
        };
        match compressed {
            Some(bytes) if bytes.len() < chunk.len() => chunks.push(bytes),
            _ => chunks.push(chunk.to_vec()),
        }
    }
    let mut resource = Vec::new();
    let mut end = 0u32;
    for chunk in &chunks[..chunks.len().saturating_sub(1)] {
        end += chunk.len() as u32;
        resource.extend_from_slice(&end.to_le_bytes());
    }
    for chunk in chunks {
        resource.extend_from_slice(&chunk);
    }
    resource
}

/// One directory entry: a fixed record, the UTF-16 name, and padding to eight bytes.
fn wim_dirent(name: &str, attributes: u32, subdir: u64, hash: &[u8; 20]) -> Vec<u8> {
    let name: Vec<u8> = name
        .encode_utf16()
        .flat_map(|unit| unit.to_le_bytes())
        .collect();
    let length = (102 + name.len() + 7) & !7;
    let mut record = vec![0u8; length];
    record[..8].copy_from_slice(&(length as u64).to_le_bytes());
    record[8..12].copy_from_slice(&attributes.to_le_bytes());
    record[0x10..0x18].copy_from_slice(&subdir.to_le_bytes());
    record[0x40..0x54].copy_from_slice(hash);
    record[0x64..0x66].copy_from_slice(&(name.len() as u16).to_le_bytes());
    record[0x66..0x66 + name.len()].copy_from_slice(&name);
    record
}

/// The files the synthetic WIM holds, and the tree the test expects to read back.
fn wim_files() -> Vec<(&'static str, Vec<u8>)> {
    let hello: Vec<u8> = b"hello from a wim file, ".repeat(10);
    // 32 KiB and a ten-byte tail: one compressed chunk and one too small to compress, so the
    // reader's stored-chunk path is exercised by the same file.
    let mut big = b"0123456789abcdef".repeat(2048);
    big.extend_from_slice(b"tail bytes");
    vec![
        ("hello.txt", hello),
        ("big.bin", big),
        (
            "docs/readme.txt",
            b"read me first, then the rest\n".to_vec(),
        ),
        ("empty.txt", Vec::new()),
    ]
}

/// The image metadata stream: security table (empty) then the directory entries.
fn wim_metadata(files: &[(&str, Vec<u8>)]) -> Vec<u8> {
    // A file with no bytes has no stream in a WIM; its directory entry carries an all-zero hash.
    let hash_of = |name: &str| {
        files
            .iter()
            .find(|(path, _)| *path == name)
            .filter(|(_, content)| !content.is_empty())
            .map(|(_, content)| sha1(content))
            .unwrap_or([0u8; 20])
    };

    let root = wim_dirent("", 0x10, 0, &[0u8; 20]);
    let docs = wim_dirent("docs", 0x10, 0, &[0u8; 20]);
    let hello = wim_dirent("hello.txt", 0, 0, &hash_of("hello.txt"));
    let big = wim_dirent("big.bin", 0, 0, &hash_of("big.bin"));
    let empty = wim_dirent("empty.txt", 0, 0, &hash_of("empty.txt"));
    let readme = wim_dirent("readme.txt", 0, 0, &hash_of("docs/readme.txt"));

    // The root record sits at 8, its children directly after it, and the subdirectory's list after
    // those; every subdir offset is therefore known before anything is written.
    let children = 8 + root.len();
    let docs_list = children + docs.len() + hello.len() + big.len() + empty.len() + 8;
    let mut root = root;
    root[0x10..0x18].copy_from_slice(&(children as u64).to_le_bytes());
    let mut docs = docs;
    docs[0x10..0x18].copy_from_slice(&(docs_list as u64).to_le_bytes());

    let mut blob = vec![0u8; 8];
    blob.extend_from_slice(&root);
    blob.extend_from_slice(&docs);
    blob.extend_from_slice(&hello);
    blob.extend_from_slice(&big);
    blob.extend_from_slice(&empty);
    blob.extend_from_slice(&[0u8; 8]);
    blob.extend_from_slice(&readme);
    blob.extend_from_slice(&[0u8; 8]);
    blob
}

/// The XML image list, as UTF-16LE with a byte-order mark.
fn wim_xml() -> Vec<u8> {
    let text = "<?xml version=\"1.0\" encoding=\"UTF-16\" standalone=\"yes\"?>\r\n\
                <WIM>\r\n\
                  <TOTALBYTES>40000</TOTALBYTES>\r\n\
                  <IMAGE INDEX=\"1\">\r\n\
                    <DIRCOUNT>1</DIRCOUNT>\r\n\
                    <FILECOUNT>4</FILECOUNT>\r\n\
                    <TOTALBYTES>33048</TOTALBYTES>\r\n\
                    <NAME>Synthetic image</NAME>\r\n\
                    <DESCRIPTION>assembled by the tests</DESCRIPTION>\r\n\
                  </IMAGE>\r\n\
                </WIM>\r\n";
    let mut bytes = vec![0xff, 0xfe];
    for unit in text.encode_utf16() {
        bytes.extend_from_slice(&unit.to_le_bytes());
    }
    bytes
}

/// The header's compression flags, and which codec the chunks are folded with.
#[derive(Clone, Copy)]
enum WimCodec {
    Xpress,
    Lzx,
}

impl WimCodec {
    fn flags(self) -> u32 {
        let method = match self {
            Self::Xpress => 1 << 17,
            Self::Lzx => 1 << 18,
        };
        0x0002 | method
    }
}

fn wim_image() -> Vec<u8> {
    wim_image_with(WimCodec::Xpress)
}

/// Assembles the whole synthetic WIM.
fn wim_image_with(codec: WimCodec) -> Vec<u8> {
    let files = wim_files();
    let xml = wim_xml();
    let metadata = wim_metadata(&files);

    // Resources are laid out after the header, each on an eight-byte boundary, and the resource
    // table comes last.
    let mut bytes = vec![0u8; 0xd0];
    let place = |bytes: &mut Vec<u8>, data: &[u8]| -> u64 {
        bytes.resize(align(bytes.len(), 8), 0);
        let at = bytes.len() as u64;
        bytes.extend_from_slice(data);
        at
    };

    let xml_at = place(&mut bytes, &xml);
    let metadata_at = place(&mut bytes, &metadata);
    let mut table = Vec::new();

    // The image metadata is one resource, flagged so the reader can tell it from file data.
    let mut entry = [0u8; 50];
    entry[..24].copy_from_slice(&resource_header(
        metadata.len() as u64,
        metadata_at,
        metadata.len() as u64,
        0x02,
    ));
    entry[24..26].copy_from_slice(&1u16.to_le_bytes());
    entry[26..30].copy_from_slice(&1u32.to_le_bytes());
    entry[30..50].copy_from_slice(&sha1(&metadata));
    table.extend_from_slice(&entry);

    for (name, content) in &files {
        if content.is_empty() {
            continue;
        }
        let resource = wim_chunks(content, matches!(codec, WimCodec::Lzx));
        let at = place(&mut bytes, &resource);
        let mut entry = [0u8; 50];
        entry[..24].copy_from_slice(&resource_header(
            resource.len() as u64,
            at,
            content.len() as u64,
            0x04,
        ));
        entry[24..26].copy_from_slice(&1u16.to_le_bytes());
        entry[26..30].copy_from_slice(&1u32.to_le_bytes());
        entry[30..50].copy_from_slice(&sha1(content));
        table.extend_from_slice(&entry);
        let _ = name;
    }

    let table_at = place(&mut bytes, &table);
    bytes[..8].copy_from_slice(b"MSWIM\0\0\0");
    bytes[0x08..0x0c].copy_from_slice(&0xd0u32.to_le_bytes());
    bytes[0x0c..0x10].copy_from_slice(&0x0001_0d00u32.to_le_bytes());
    bytes[0x10..0x14].copy_from_slice(&codec.flags().to_le_bytes());
    bytes[0x14..0x18].copy_from_slice(&(WIM_CHUNK as u32).to_le_bytes());
    bytes[0x28..0x2a].copy_from_slice(&1u16.to_le_bytes());
    bytes[0x2a..0x2c].copy_from_slice(&1u16.to_le_bytes());
    bytes[0x2c..0x30].copy_from_slice(&1u32.to_le_bytes());
    bytes[0x30..0x48].copy_from_slice(&resource_header(
        table.len() as u64,
        table_at,
        table.len() as u64,
        0,
    ));
    bytes[0x48..0x60].copy_from_slice(&resource_header(
        xml.len() as u64,
        xml_at,
        xml.len() as u64,
        0,
    ));
    bytes
}

#[test]
fn a_wim_lists_the_directory_tree_of_its_first_image() {
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "fixture.wim", &wim_image());
    let archive = open(&path, OpenOptions::default()).expect("the WIM opens");

    assert_eq!(archive.format(), Format::Wim);
    let listed: Vec<(&str, bool, u64)> = archive
        .entries()
        .iter()
        .map(|entry| (entry.name.as_str(), entry.is_directory, entry.size))
        .collect();
    assert_eq!(
        listed,
        vec![
            ("docs", true, 0),
            ("docs/readme.txt", false, 29),
            ("hello.txt", false, 230),
            ("big.bin", false, 32778),
            ("empty.txt", false, 0),
        ]
    );
    let hello = &archive.entries()[find(archive.as_ref(), "hello.txt")];
    assert_eq!(hello.method, yafm_archive::Method::Unknown(1));
    assert_eq!(hello.attributes, 0);
    assert!(hello.modified.is_none());
}

#[test]
fn a_wim_extracts_compressed_stored_and_empty_members() {
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "fixture.wim", &wim_image());
    let mut archive = open(&path, OpenOptions::default()).expect("the WIM opens");
    let files = wim_files();

    for (name, content) in &files {
        let index = find(archive.as_ref(), name);
        assert_eq!(
            read(archive.as_mut(), index),
            *content,
            "{name} comes back unchanged"
        );
    }
}

#[test]
fn a_wim_whose_streams_are_lzx_compressed_reads_the_same_tree() {
    // The same synthetic image, with the header naming LZX instead of XPRESS; the chunk framing is
    // the header's, so only the method and the compressor change.
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "lzx.wim", &wim_image_with(WimCodec::Lzx));
    let mut archive = open(&path, OpenOptions::default()).expect("the LZX WIM opens");
    assert_eq!(archive.format(), Format::Wim);

    let hello = find(archive.as_ref(), "hello.txt");
    assert_eq!(archive.entries()[hello].method, yafm_archive::Method::Lzx);
    assert_eq!(read(archive.as_mut(), hello), wim_files()[0].1);

    let big = find(archive.as_ref(), "big.bin");
    let content = &wim_files()[1].1;
    assert_eq!(read(archive.as_mut(), big), *content);
    let mut slice = Vec::new();
    archive
        .extract_range(big, (WIM_CHUNK - 8) as u64, 16, &mut slice)
        .expect("a range across the chunk boundary reads");
    assert_eq!(slice, &content[WIM_CHUNK - 8..WIM_CHUNK + 8]);
}

#[test]
fn a_wim_reads_a_range_across_a_chunk_boundary() {
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "fixture.wim", &wim_image());
    let mut archive = open(&path, OpenOptions::default()).expect("the WIM opens");
    let big = find(archive.as_ref(), "big.bin");
    let content = &wim_files()[1].1;

    // The file's second chunk holds only ten bytes, so the range straddles the boundary by ten.
    let mut slice = Vec::new();
    archive
        .extract_range(big, (WIM_CHUNK - 20) as u64, 30, &mut slice)
        .expect("a range spanning two chunks reads");
    assert_eq!(slice, &content[WIM_CHUNK - 20..WIM_CHUNK + 10]);

    // A member has to be extracted whole, and the digest is then checked against the hash the
    // directory entry carries; a corrupted chunk is caught rather than returned.
    let mut image = wim_image();
    let chunk_at = align(
        0xd0 + align(wim_xml().len(), 8) + align(wim_metadata(&wim_files()).len(), 8),
        8,
    );
    image[chunk_at] ^= 0xff;
    let path = write(&dir, "corrupt.wim", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("the header still opens");
    let hello = find(archive.as_ref(), "hello.txt");
    let mut out = Vec::new();
    let error = archive
        .extract(hello, &mut out)
        .expect_err("a wrong chunk is caught");
    assert!(
        error.to_string().contains("XPRESS") || error.to_string().contains("SHA-1"),
        "{error}"
    );
}

#[test]
fn a_split_wim_and_a_truncated_wim_fail_with_a_message() {
    let dir = tempfile::tempdir().unwrap();
    let mut image = wim_image();
    // The part number and the part count decide whether a member may live somewhere else.
    image[0x28..0x2a].copy_from_slice(&2u16.to_le_bytes());
    image[0x2a..0x2c].copy_from_slice(&2u16.to_le_bytes());
    let path = write(&dir, "split.wim", &image);
    let error = open_error(&path);
    assert!(
        error.to_string().contains("part 2 of a 2-part WIM"),
        "{error}"
    );

    let mut image = wim_image();
    image.truncate(0x80);
    let path = write(&dir, "truncated.wim", &image);
    let error = open_error(&path);
    assert!(matches!(error, yafm_archive::Error::Damaged(_)), "{error}");
}

// ---------------------------------------------------------------------------------------------
// CHM
// ---------------------------------------------------------------------------------------------

/// One help file frame, which is also the LZX block size.
const CHM_FRAME: usize = 32 * 1024;

fn chm_utf16(text: &str) -> Vec<u8> {
    text.encode_utf16()
        .flat_map(|unit| unit.to_le_bytes())
        .collect()
}

/// The name list section 0 starts with: a length, a count, then a UTF-16 name per section.
fn chm_name_list(names: &[&str]) -> Vec<u8> {
    let mut bytes = Vec::new();
    let body_len: usize = names
        .iter()
        .map(|name| 2 + name.chars().count() * 2 + 2)
        .sum();
    bytes.extend_from_slice(&((body_len + 4) as u16).to_le_bytes());
    bytes.extend_from_slice(&(names.len() as u16).to_le_bytes());
    for name in names {
        bytes.extend_from_slice(&(name.chars().count() as u16).to_le_bytes());
        bytes.extend_from_slice(&chm_utf16(name));
        bytes.extend_from_slice(&[0u8, 0u8]);
    }
    bytes
}

fn chm_control_data() -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend_from_slice(&6u32.to_le_bytes());
    bytes.extend_from_slice(b"LZXC");
    bytes.extend_from_slice(&2u32.to_le_bytes());
    // Two 32 KiB frames per reset interval, and a window one power of two above 32 KiB.
    bytes.extend_from_slice(&2u32.to_le_bytes());
    bytes.extend_from_slice(&1u32.to_le_bytes());
    bytes.extend_from_slice(&1u32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes
}

fn chm_reset_table(unpacked: u64, compressed: u64) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend_from_slice(&2u32.to_le_bytes());
    bytes.extend_from_slice(&1u32.to_le_bytes());
    bytes.extend_from_slice(&8u32.to_le_bytes());
    bytes.extend_from_slice(&0x28u32.to_le_bytes());
    bytes.extend_from_slice(&unpacked.to_le_bytes());
    bytes.extend_from_slice(&compressed.to_le_bytes());
    bytes.extend_from_slice(&(CHM_FRAME as u64).to_le_bytes());
    bytes.extend_from_slice(&0u64.to_le_bytes());
    bytes
}

/// Appends one `PMGL` entry: name, section, offset and length as the format's own integers.
fn chm_entry(chunk: &mut Vec<u8>, name: &str, section: u64, offset: u64, size: u64) {
    let integer = |chunk: &mut Vec<u8>, mut value: u64| {
        let mut stack = [0u8; 9];
        let mut at = stack.len();
        loop {
            at -= 1;
            stack[at] = (value & 0x7f) as u8;
            value >>= 7;
            if value == 0 {
                break;
            }
        }
        let count = stack.len() - at;
        for (index, byte) in stack[at..].iter().enumerate() {
            chunk.push(if index + 1 == count {
                *byte
            } else {
                *byte | 0x80
            });
        }
    };
    integer(chunk, name.len() as u64);
    chunk.extend_from_slice(name.as_bytes());
    integer(chunk, section);
    integer(chunk, offset);
    integer(chunk, size);
}

/// The topic the synthetic help file holds, deliberately ASCII so the LZX E8 transform has no
/// `0xE8` byte to rewrite.
fn chm_topic() -> Vec<u8> {
    b"<html><body><h1>hello chm</h1><p>a topic from a synthetic help file</p></body></html>"
        .to_vec()
}

fn chm_image() -> Vec<u8> {
    let topic = chm_topic();
    let mut frame = vec![b' '; CHM_FRAME];
    frame[..topic.len()].copy_from_slice(&topic);
    let compressed = chm_lzx_raw(&frame);

    let name_list = chm_name_list(&["Uncompressed", "MSCompressed"]);
    let span = (CHM_FRAME as u64).to_le_bytes().to_vec();
    let control = chm_control_data();
    let reset = chm_reset_table(CHM_FRAME as u64, compressed.len() as u64);

    // The content section starts with section 0's bookkeeping and ends with the compressed frame,
    // exactly as a real help file lays it out.
    let mut content = Vec::new();
    let place = |content: &mut Vec<u8>, data: &[u8]| -> u64 {
        content.resize(align(content.len(), 4), 0);
        let at = content.len() as u64;
        content.extend_from_slice(data);
        at
    };
    let name_list_at = place(&mut content, &name_list);
    let span_at = place(&mut content, &span);
    let control_at = place(&mut content, &control);
    let reset_at = place(&mut content, &reset);
    let frame_at = place(&mut content, &compressed);

    let transform = "::DataSpace/Storage/MSCompressed/Transform/\
                     {7FC28940-9D31-11D0-9B27-00A0C91E9C7C}/InstanceData/ResetTable";
    let content_prefix = "::DataSpace/Storage/MSCompressed";
    let mut chunk = Vec::new();
    chunk.extend_from_slice(b"PMGL");
    chunk.extend_from_slice(&0u32.to_le_bytes()); // quick references, patched below
    chunk.extend_from_slice(&0u32.to_le_bytes());
    chunk.extend_from_slice(&u32::MAX.to_le_bytes());
    chunk.extend_from_slice(&u32::MAX.to_le_bytes());
    let mut items = 0u32;
    for (name, section, offset, size) in [
        ("/", 0u64, 0u64, 0u64),
        (
            "/::DataSpace/NameList",
            0,
            name_list_at,
            name_list.len() as u64,
        ),
        (
            &format!("/{content_prefix}/SpanInfo"),
            0,
            span_at,
            span.len() as u64,
        ),
        (
            &format!("/{content_prefix}/ControlData"),
            0,
            control_at,
            control.len() as u64,
        ),
        (&format!("/{transform}"), 0, reset_at, reset.len() as u64),
        (
            &format!("/{content_prefix}/Content"),
            0,
            frame_at,
            compressed.len() as u64,
        ),
        ("/topic/", 0, 0, 0),
        ("/topic/hello.htm", 1, 0, topic.len() as u64),
    ] {
        chm_entry(&mut chunk, name, section, offset, size);
        items += 1;
    }

    // The quick-reference area is the gap between the last entry and the chunk's end, and the
    // entry count is the last two bytes of the chunk.
    let entries_end = chunk.len();
    let quickref = 0x1000 - entries_end;
    assert!(quickref >= 2, "the listing fits in one chunk");
    chunk[4..8].copy_from_slice(&(quickref as u32).to_le_bytes());
    chunk.resize(0x1000 - 2, 0);
    chunk.extend_from_slice(&(items as u16).to_le_bytes());

    let mut itsp = Vec::new();
    itsp.extend_from_slice(b"ITSP");
    itsp.extend_from_slice(&1u32.to_le_bytes());
    itsp.extend_from_slice(&0x54u32.to_le_bytes());
    itsp.extend_from_slice(&0x0au32.to_le_bytes());
    itsp.extend_from_slice(&0x1000u32.to_le_bytes());
    itsp.extend_from_slice(&2u32.to_le_bytes());
    itsp.extend_from_slice(&1u32.to_le_bytes());
    itsp.extend_from_slice(&u32::MAX.to_le_bytes());
    itsp.extend_from_slice(&0u32.to_le_bytes());
    itsp.extend_from_slice(&0u32.to_le_bytes());
    itsp.extend_from_slice(&u32::MAX.to_le_bytes());
    itsp.extend_from_slice(&1u32.to_le_bytes());
    itsp.extend_from_slice(&0x0409u32.to_le_bytes());
    itsp.extend_from_slice(&[0u8; 16]);
    itsp.extend_from_slice(&0x54u32.to_le_bytes());
    itsp.extend_from_slice(&u32::MAX.to_le_bytes());
    itsp.extend_from_slice(&u32::MAX.to_le_bytes());
    itsp.extend_from_slice(&u32::MAX.to_le_bytes());
    assert_eq!(itsp.len(), 0x54);

    let directory_offset = 0x60 + 0x18;
    let content_offset = directory_offset + 0x54 + 0x1000;
    let mut bytes = vec![0u8; 0x60];
    bytes[..4].copy_from_slice(b"ITSF");
    bytes[0x04..0x08].copy_from_slice(&3u32.to_le_bytes());
    bytes[0x08..0x0c].copy_from_slice(&0x60u32.to_le_bytes());
    bytes[0x0c..0x10].copy_from_slice(&1u32.to_le_bytes());
    bytes[0x14..0x18].copy_from_slice(&0x0409u32.to_le_bytes());
    bytes[0x38..0x40].copy_from_slice(&0x60u64.to_le_bytes());
    bytes[0x40..0x48].copy_from_slice(&0x18u64.to_le_bytes());
    bytes[0x48..0x50].copy_from_slice(&(directory_offset as u64).to_le_bytes());
    bytes[0x50..0x58].copy_from_slice(&((0x54 + 0x1000) as u64).to_le_bytes());
    bytes[0x58..0x60].copy_from_slice(&(content_offset as u64).to_le_bytes());

    // Section 0's own header: a magic, a zero, the file size, and two zeroes.
    let file_size = (content_offset + content.len()) as u64;
    bytes.extend_from_slice(&0x01feu32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&file_size.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&itsp);
    bytes.extend_from_slice(&chunk);
    bytes.extend_from_slice(&content);
    bytes
}

/// Frames one 32 KiB block of data as an LZX *uncompressed* block.
///
/// The block header carries no Intel E8 size, the block type is 3, and the block size is the frame
/// size; an uncompressed block then lists the three recent match offsets before the literal bytes.
/// The Huffman-coded block types are the ones real help files use and are covered by the system
/// help file test below; this builder only has to give the frame walk something valid to decode.
fn chm_lzx_raw(frame: &[u8]) -> Vec<u8> {
    let size = frame.len() as u16;
    let mut bytes = Vec::with_capacity(16 + frame.len());
    // One bit for "no Intel size", three for the block type, twenty-four for the block size, then
    // four padding bits so the offsets start on a sixteen-bit boundary.
    bytes.extend_from_slice(&((3u16 << 12) | (size >> 12)).to_le_bytes());
    bytes.extend_from_slice(&((size & 0x0fff) << 4).to_le_bytes());
    for _ in 0..3 {
        bytes.extend_from_slice(&1u32.to_le_bytes());
    }
    bytes.extend_from_slice(frame);
    bytes
}

#[test]
fn a_chm_lists_its_sections_and_topics() {
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "fixture.chm", &chm_image());
    let archive = open(&path, OpenOptions::default()).expect("the help file opens");

    assert_eq!(archive.format(), Format::Chm);
    let listed: Vec<(&str, bool)> = archive
        .entries()
        .iter()
        .map(|entry| (entry.name.as_str(), entry.is_directory))
        .collect();
    assert_eq!(
        listed,
        vec![
            ("::DataSpace/NameList", false),
            ("::DataSpace/Storage/MSCompressed/SpanInfo", false),
            ("::DataSpace/Storage/MSCompressed/ControlData", false),
            (
                "::DataSpace/Storage/MSCompressed/Transform/\
                 {7FC28940-9D31-11D0-9B27-00A0C91E9C7C}/InstanceData/ResetTable",
                false
            ),
            ("::DataSpace/Storage/MSCompressed/Content", false),
            ("topic", true),
            ("topic/hello.htm", false),
        ]
    );
    let hello = find(archive.as_ref(), "topic/hello.htm");
    assert_eq!(archive.entries()[hello].method, yafm_archive::Method::Lzx);
    assert_eq!(archive.entries()[hello].size, chm_topic().len() as u64);
}

#[test]
fn a_chm_extracts_a_stored_item_and_an_lzx_topic() {
    let dir = tempfile::tempdir().unwrap();
    let path = write(&dir, "fixture.chm", &chm_image());
    let mut archive = open(&path, OpenOptions::default()).expect("the help file opens");

    // The name list is stored as it is; the topic is inside the LZX frame.
    let name_list = find(archive.as_ref(), "::DataSpace/NameList");
    assert_eq!(
        read(archive.as_mut(), name_list),
        chm_name_list(&["Uncompressed", "MSCompressed"])
    );

    let hello = find(archive.as_ref(), "topic/hello.htm");
    assert_eq!(read(archive.as_mut(), hello), chm_topic());

    let mut slice = Vec::new();
    archive
        .extract_range(hello, 10, 20, &mut slice)
        .expect("a range inside one frame reads");
    assert_eq!(slice, &chm_topic()[10..30]);
}

/// The first help file an installed Windows ships, found through the environment rather than a
/// hard-coded volume so that the test compiles everywhere and finds nothing off Windows.
fn system_help_file() -> Option<PathBuf> {
    if !cfg!(windows) {
        return None;
    }
    let root = std::env::var_os("SystemRoot").or_else(|| std::env::var_os("windir"))?;
    let help = PathBuf::from(root).join("Help").join("mui");
    ["0409", "0404", "0411"]
        .iter()
        .map(|language| help.join(language).join("mmc.CHM"))
        .find(|candidate| candidate.is_file())
}

#[test]
fn a_real_windows_help_file_lists_and_extracts_its_topics() {
    // The only fixture here that this crate did not write. It is gated on a system help file being
    // installed, which a Linux build agent never has, so the test says why it did nothing and
    // passes rather than failing.
    let Some(path) = system_help_file() else {
        eprintln!("skipped: this platform has no installed help file to read");
        return;
    };

    let mut archive = open(&path, OpenOptions::default()).expect("the system help file opens");
    assert_eq!(archive.format(), Format::Chm);
    assert!(
        archive
            .entries()
            .iter()
            .any(|entry| entry.name.ends_with(".htm")),
        "the help file lists its topics"
    );

    let topic = archive
        .entries()
        .iter()
        .find(|entry| entry.name.ends_with(".htm"))
        .expect("a topic")
        .name
        .clone();
    let index = find(archive.as_ref(), &topic);
    let bytes = read(archive.as_mut(), index);
    let text = String::from_utf8_lossy(&bytes);
    assert!(
        text.to_ascii_lowercase().contains("<html")
            || text.to_ascii_lowercase().contains("<!doctype"),
        "{topic} holds markup, not decompressed noise: {:?}",
        &text[..text.len().min(64)]
    );

    // A topic starts far into the content section, so a range taken from inside it has to decode
    // the frame it begins in and still line up with the whole member.
    let from = bytes.len() / 2;
    let mut slice = Vec::new();
    archive
        .extract_range(index, from as u64, 200, &mut slice)
        .expect("a range of an LZX section reads");
    assert_eq!(slice, &bytes[from..(from + 200).min(bytes.len())]);
}

#[test]
fn a_help_file_of_another_version_and_a_truncated_one_fail_with_a_message() {
    let dir = tempfile::tempdir().unwrap();
    let mut image = chm_image();
    image[0x04..0x08].copy_from_slice(&2u32.to_le_bytes());
    let path = write(&dir, "old.chm", &image);
    let error = open_error(&path);
    assert!(error.to_string().contains("version 2"), "{error}");

    let mut image = chm_image();
    image.truncate(0x40);
    let path = write(&dir, "truncated.chm", &image);
    let error = open_error(&path);
    assert!(matches!(error, yafm_archive::Error::Damaged(_)), "{error}");
}
