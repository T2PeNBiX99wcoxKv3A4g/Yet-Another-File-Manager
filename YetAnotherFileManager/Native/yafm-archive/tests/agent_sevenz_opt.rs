//! Focused checks for the 7z streaming, cache and checksum paths.

use std::io::{self, Write};
use std::path::{Path, PathBuf};

use yafm_archive::{
    create, open, Archive, CreateOptions, Encryption, Error, Format, Method, OpenOptions,
};

fn options(method: Method, password: Option<&str>) -> CreateOptions {
    CreateOptions {
        method,
        level: 5,
        encryption: match password {
            Some(_) => Encryption::Aes256,
            None => Encryption::None,
        },
        password: password.map(str::to_string),
        encrypt_header: false,
        threads: 0,
    }
}

fn opening(password: Option<&str>) -> OpenOptions {
    OpenOptions {
        password: password.map(str::to_string),
        codepage: None,
    }
}

fn write_archive(path: &Path, method: Method, files: &[(&str, &[u8])]) {
    let mut writer = create(Format::SevenZip, path, options(method, None)).expect("a writer");
    for (name, bytes) in files {
        writer
            .add_file(name, &mut &bytes[..], bytes.len() as u64, None)
            .expect("a member");
    }
    writer.finish().expect("a finished archive");
}

fn repeating(len: usize, first: u8, step: u8) -> Vec<u8> {
    (0..len)
        .map(|index| first.wrapping_add((index as u8).wrapping_mul(step)))
        .collect()
}

fn find(archive: &dyn Archive, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .find(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("no member called {name}"))
        .index
}

fn extract(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("a member's bytes");
    out
}

struct Recorder {
    data: Vec<u8>,
    writes: usize,
    largest: usize,
}

impl Write for Recorder {
    fn write(&mut self, buffer: &[u8]) -> io::Result<usize> {
        self.writes += 1;
        self.largest = self.largest.max(buffer.len());
        self.data.extend_from_slice(buffer);
        Ok(buffer.len())
    }

    fn flush(&mut self) -> io::Result<()> {
        Ok(())
    }
}

#[test]
fn a_large_member_streams_to_the_caller_in_pieces() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("stream.7z");
    let body = repeating(2_000_000, 7, 13);
    write_archive(&path, Method::Lzma2, &[("body.bin", &body)]);

    let mut archive = open(&path, opening(None)).expect("the archive opens");
    let index = find(&*archive, "body.bin");
    let mut out = Recorder {
        data: Vec::new(),
        writes: 0,
        largest: 0,
    };
    archive.extract(index, &mut out).expect("the member");

    assert_eq!(out.data, body);
    assert!(
        out.writes > 1,
        "the member was handed over in one {} byte write",
        out.data.len()
    );
    assert!(
        out.largest < out.data.len(),
        "one write covered the whole {} byte member",
        out.data.len()
    );
}

#[test]
fn a_large_solid_folder_resumes_and_restarts_its_cursor() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("large-solid.7z");
    let a = repeating(8_500_000, 1, 1);
    let b = repeating(8_500_000, 0x80, 3);
    write_archive(
        &path,
        Method::Lzma2,
        &[("Dir/a.bin", &a), ("Dir/b.bin", &b)],
    );

    let mut archive = open(&path, opening(None)).expect("the archive opens");
    let a_index = find(&*archive, "Dir/a.bin");
    let b_index = find(&*archive, "Dir/b.bin");

    // Out of order first: the second member skips past the first and decodes to its end.
    assert_eq!(extract(&mut *archive, b_index), b);
    // A fresh cursor decodes the first member and stays part-way through the folder.
    assert_eq!(extract(&mut *archive, a_index), a);
    // The second member resumes the cursor at the first member's end.
    assert_eq!(extract(&mut *archive, b_index), b);

    // A range from the start of the folder only decodes as far as the range needs.
    let mut head = Vec::new();
    archive
        .extract_range(a_index, 5, 100, &mut head)
        .expect("a range in the first member");
    assert_eq!(head, a[5..105]);
}

#[test]
fn the_cache_remembers_more_than_the_last_folder() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("two-folders.7z");
    write_archive(
        &path,
        Method::Lzma2,
        &[
            ("Dir1/a.bin", b"first member of one"),
            ("Dir1/b.bin", b"second member of one"),
            ("Dir2/a.bin", b"first member of two"),
            ("Dir2/b.bin", b"second member of two"),
        ],
    );

    let mut archive = open(&path, opening(None)).expect("the archive opens");
    let one_b = find(&*archive, "Dir1/b.bin");
    let two_b = find(&*archive, "Dir2/b.bin");

    archive.extract(one_b, &mut Vec::new()).expect("Dir1/b");
    archive.extract(two_b, &mut Vec::new()).expect("Dir2/b");

    // Dir1 is no longer the most recently used folder, but the bounded LRU still holds it, so a
    // range into the middle of its solid block is reachable without decoding it again.
    let mut slice = Vec::new();
    archive
        .extract_range(one_b, 2, 6, &mut slice)
        .expect("a cached range from the earlier folder");
    assert_eq!(slice, &b"second member of one"[2..8]);

    let mut slice = Vec::new();
    archive
        .extract_range(two_b, 2, 6, &mut slice)
        .expect("a cached range from the newer folder");
    assert_eq!(slice, &b"second member of two"[2..8]);
}

fn store_archive(name: &str, body: &[u8]) -> (tempfile::TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    write_archive(&path, Method::Store, &[("data.bin", body)]);
    (dir, path)
}

#[test]
fn a_stored_member_that_fails_its_checksum_is_still_damage() {
    let (dir, path) = store_archive("damaged.7z", &repeating(512, 3, 7));
    let mut bytes = std::fs::read(&path).expect("the archive bytes");
    // The archive is a signature header, then the packed bytes, then the header at the end.
    bytes[48] ^= 0x5A;
    let damaged = dir.path().join("damaged-copy.7z");
    std::fs::write(&damaged, &bytes).expect("the damaged copy");

    let mut archive = open(&damaged, opening(None)).expect("the header still parses");
    let index = find(&*archive, "data.bin");
    match archive.extract(index, &mut Vec::new()) {
        Err(Error::Damaged(_)) => {}
        other => panic!("expected Damaged, got {other:?}"),
    }
}

#[test]
fn an_encrypted_stored_member_with_a_bad_block_is_a_wrong_password() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("encrypted.7z");
    let body = repeating(300, 5, 11);
    let mut writer = create(Format::SevenZip, &path, options(Method::Store, Some("secret")))
        .expect("a writer");
    writer
        .add_file("data.bin", &mut body.as_slice(), body.len() as u64, None)
        .expect("a member");
    writer.finish().expect("a finished archive");

    let mut bytes = std::fs::read(&path).expect("the archive bytes");
    bytes[40] ^= 0xFF;
    let damaged = dir.path().join("damaged.7z");
    std::fs::write(&damaged, &bytes).expect("the damaged copy");

    let mut archive = open(&damaged, opening(Some("secret"))).expect("the header parses");
    let index = find(&*archive, "data.bin");
    match archive.extract(index, &mut Vec::new()) {
        Err(Error::WrongPassword) => {}
        other => panic!("expected WrongPassword, got {other:?}"),
    }

    match open(&path, opening(Some("not the password"))) {
        Ok(mut wrong) => {
            let index = find(&*wrong, "data.bin");
            match wrong.extract(index, &mut Vec::new()) {
                Err(Error::WrongPassword) => {}
                other => panic!("expected WrongPassword, got {other:?}"),
            }
        }
        Err(error) => panic!("the archive should open to check its member: {error:?}"),
    }
}
