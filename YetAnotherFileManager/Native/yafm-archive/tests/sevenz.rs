//! The 7z reader and writer: against each other, and against the archives 7-Zip itself writes.
//!
//! The round trips prove the pair agree. The fixture proves this reader agrees with somebody else,
//! which is the only claim worth making about a format this crate writes from scratch: a file that
//! only this code can read is a private format with a 7z signature.

use std::io::{Read, Write};
use std::path::{Path, PathBuf};

use yafm_archive::{
    create, open, probe_encryption, Archive, CreateOptions, Encryption, Entry, Error, Format,
    Method, OpenOptions,
};

/// A timestamp with milliseconds, so a writer that rounds them away is caught.
const TIME: i64 = 1_600_000_000_123;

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

/// Data with no pattern to find, so the compressor cannot make the sizes meaningless.
fn payload(len: usize, seed: u64) -> Vec<u8> {
    let mut state = seed | 1;
    (0..len)
        .map(|_| {
            state ^= state << 13;
            state ^= state >> 7;
            state ^= state << 17;
            (state >> 24) as u8
        })
        .collect()
}

/// The members every round trip writes: a folder, a nested path, an empty file, an empty folder, a
/// UTF-8 name, and a file big enough to need several LZMA2 chunks.
struct Sample {
    dir: tempfile::TempDir,
    path: PathBuf,
    notes: Vec<u8>,
    report: Vec<u8>,
    japanese: Vec<u8>,
    big: Vec<u8>,
}

impl Sample {
    fn write(method: Method, password: Option<&str>) -> Self {
        let dir = tempfile::tempdir().expect("a temporary folder");
        let path = dir.path().join("sample.7z");

        let notes = b"the quick brown fox jumps over the lazy dog\n".repeat(3);
        let report = b"sub-folders keep their place in the header\n".repeat(16);
        let japanese = "the name is the point\n".as_bytes().to_vec();
        let big = payload(1_500_000, 0x5EED_1234_ABCD_0001);

        let mut writer = create(Format::SevenZip, &path, options(method, password)).expect("a writer");

        writer.add_directory("docs").expect("a folder");
        writer.add_file("empty.txt", &mut &b""[..], 0, Some(TIME)).expect("an empty file");
        writer.add_file("notes.txt", &mut notes.as_slice(), notes.len() as u64, Some(TIME))
            .expect("a member");
        writer.add_directory("docs/deep").expect("a nested folder");
        writer
            .add_file(
                "docs/deep/report.txt",
                &mut report.as_slice(),
                report.len() as u64,
                Some(TIME - 60_000),
            )
            .expect("a nested member");
        writer
            .add_file(
                "docs/deep/日本語.txt",
                &mut japanese.as_slice(),
                japanese.len() as u64,
                Some(TIME),
            )
            .expect("a member with a UTF-8 name");
        writer
            .add_file("payload.bin", &mut big.as_slice(), big.len() as u64, Some(TIME))
            .expect("a member over a megabyte");
        writer.finish().expect("a finished archive");

        Self {
            dir,
            path,
            notes,
            report,
            japanese,
            big,
        }
    }
}

fn find(entries: &[Entry], name: &str) -> usize {
    entries.iter().position(|entry| entry.name == name).unwrap_or_else(|| {
        panic!(
            "no member called {name}; the archive holds {:?}",
            entries.iter().map(|entry| &entry.name).collect::<Vec<_>>()
        )
    })
}

fn extract_all(archive: &mut Box<dyn Archive>, index: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("a member's bytes");
    out
}

fn check_round_trip(sample: &Sample, password: Option<&str>) {
    let mut archive = open(&sample.path, opening(password)).expect("the archive opens");
    assert_eq!(archive.format(), Format::SevenZip, "the format a .7z reports");

    let entries = archive.entries().to_vec();
    assert_eq!(entries.len(), 7, "every member is listed once");

    let docs = &entries[find(&entries, "docs")];
    assert!(docs.is_directory, "docs is a folder");
    assert_eq!(docs.size, 0);

    let deep = &entries[find(&entries, "docs/deep")];
    assert!(deep.is_directory, "docs/deep is a folder");

    let empty = &entries[find(&entries, "empty.txt")];
    assert!(!empty.is_directory, "an empty file is not a folder");
    assert_eq!(empty.size, 0);
    assert_eq!(extract_all(&mut archive, empty.index), Vec::<u8>::new());

    let notes = entries[find(&entries, "notes.txt")].clone();
    assert_eq!(notes.size, sample.notes.len() as u64);
    assert_eq!(notes.modified, Some(TIME), "the modified time survives");
    assert_eq!(notes.name, "notes.txt");
    assert_eq!(extract_all(&mut archive, notes.index), sample.notes);

    let report = entries[find(&entries, "docs/deep/report.txt")].clone();
    assert_eq!(report.size, sample.report.len() as u64);
    assert_eq!(report.modified, Some(TIME - 60_000));
    assert_eq!(extract_all(&mut archive, report.index), sample.report);

    let japanese = entries[find(&entries, "docs/deep/日本語.txt")].clone();
    assert_eq!(extract_all(&mut archive, japanese.index), sample.japanese);

    let big = entries[find(&entries, "payload.bin")].clone();
    assert_eq!(big.size, sample.big.len() as u64);
    assert_eq!(extract_all(&mut archive, big.index), sample.big);

    // Reading the same member again must not re-decode, and must still be right.
    assert_eq!(extract_all(&mut archive, big.index), sample.big);

    // The Unix mode the writer stores rides in the attribute word's high half.
    assert_ne!(big.attributes & 0xFFFF_0000, 0, "the Unix mode is kept");
    assert_eq!(big.attributes & 0x10, 0, "a file is not marked as a folder");
    assert_ne!(docs.attributes & 0x10, 0, "a folder is marked as one");
}

#[test]
fn an_lzma2_archive_reads_back_byte_for_byte() {
    let sample = Sample::write(Method::Lzma2, None);

    let archive = open(&sample.path, opening(None)).expect("the archive opens");
    let entries = archive.entries().to_vec();
    let big = entries[find(&entries, "payload.bin")].clone();
    assert_eq!(big.method, Method::Lzma2, "the writer's method is reported");
    assert!(!big.encrypted);
    assert!(big.compressed > 0, "a top-level member is a block of its own");

    // `notes.txt` is a top-level file, so the block size it reports is its own packed size.
    let notes = entries[find(&entries, "notes.txt")].clone();
    assert!(
        notes.compressed < notes.size,
        "a repetitive member comes out smaller"
    );
    drop(archive);

    check_round_trip(&sample, None);
}

#[test]
fn a_copy_archive_reads_back_byte_for_byte() {
    let sample = Sample::write(Method::Store, None);

    let archive = open(&sample.path, opening(None)).expect("the archive opens");
    let entries = archive.entries().to_vec();
    let notes = entries[find(&entries, "notes.txt")].clone();
    assert_eq!(notes.method, Method::Store, "a stored member is stored");
    assert_eq!(notes.compressed, notes.size, "a stored member is not smaller");
    drop(archive);

    check_round_trip(&sample, None);
}

#[test]
fn the_written_file_is_recognised_by_its_signature() {
    let sample = Sample::write(Method::Lzma2, None);
    assert_eq!(
        yafm_archive::detect(&sample.path).expect("a format"),
        Format::SevenZip
    );
}

#[test]
fn an_aes_archive_reads_back_with_its_password() {
    let sample = Sample::write(Method::Lzma2, Some("correct horse battery staple"));

    let mut archive =
        open(&sample.path, opening(Some("correct horse battery staple"))).expect("the archive opens");

    let entries = archive.entries().to_vec();
    let notes = entries[find(&entries, "notes.txt")].clone();
    assert!(notes.encrypted, "the member is marked as encrypted");

    assert_eq!(extract_all(&mut archive, notes.index), sample.notes);
    let big = entries[find(&entries, "payload.bin")].clone();
    assert_eq!(extract_all(&mut archive, big.index), sample.big);
}

#[test]
fn an_aes_archive_without_a_password_asks_for_one() {
    let sample = Sample::write(Method::Lzma2, Some("letmein"));

    let mut archive = open(&sample.path, opening(None)).expect("the archive opens");
    let notes = archive.entries()[find(archive.entries(), "notes.txt")].index;

    match archive.extract(notes, &mut Vec::new()) {
        Err(Error::PasswordRequired) => {}
        other => panic!("expected PasswordRequired, got {other:?}"),
    }
}

#[test]
fn a_wrong_password_is_named_as_such() {
    let sample = Sample::write(Method::Lzma2, Some("letmein"));

    let mut archive = open(&sample.path, opening(Some("not the password"))).expect("the archive opens");
    let notes = archive.entries()[find(archive.entries(), "notes.txt")].index;

    match archive.extract(notes, &mut Vec::new()) {
        Err(Error::WrongPassword) => {}
        other => panic!("expected WrongPassword, got {other:?}"),
    }
}

/// The same options with the header sealed as well.
fn sealed_options(method: Method, password: &str) -> CreateOptions {
    CreateOptions {
        encrypt_header: true,
        ..options(method, Some(password))
    }
}

#[test]
fn a_sealed_header_hides_names_and_needs_the_right_password() {
    for (method, password) in [
        (Method::Lzma2, "correct horse battery staple"),
        (Method::Store, "Sealed Header 123"),
    ] {
        let dir = tempfile::tempdir().expect("a temporary folder");
        let path = dir.path().join("sealed.7z");
        let notes = b"the names are inside the encrypted header\n".repeat(8);

        let mut writer =
            create(Format::SevenZip, &path, sealed_options(method, password)).expect("a writer");
        writer.add_directory("docs").expect("a folder");
        writer
            .add_file("docs/notes.txt", &mut notes.as_slice(), notes.len() as u64, Some(TIME))
            .expect("a member");
        writer.finish().expect("a finished archive");

        let bytes = std::fs::read(&path).expect("the archive");
        let offset = u64::from_le_bytes(bytes[12..20].try_into().expect("eight bytes")) as usize;
        let size = u64::from_le_bytes(bytes[20..28].try_into().expect("eight bytes")) as usize;
        let header = &bytes[32 + offset..32 + offset + size];
        assert_eq!(header[0], 0x17, "the next header is an encoded header");
        let name: Vec<u8> = "notes.txt"
            .encode_utf16()
            .flat_map(u16::to_le_bytes)
            .collect();
        assert!(
            !bytes.windows(name.len()).any(|window| window == name.as_slice()),
            "the member name leaked into the plain archive"
        );

        match open(&path, opening(None)) {
            Err(Error::PasswordRequired) => {}
            Err(other) => panic!("expected PasswordRequired, got {other:?}"),
            Ok(_) => panic!("the sealed archive listed without a password"),
        }
        match open(&path, opening(Some("not the password"))) {
            Err(Error::WrongPassword) => {}
            Err(other) => panic!("expected WrongPassword, got {other:?}"),
            Ok(_) => panic!("the sealed archive opened with a wrong password"),
        }
        assert!(probe_encryption(&path, opening(None)).expect("probe"));

        let mut archive = open(&path, opening(Some(password))).expect("the archive opens");
        let entries = archive.entries().to_vec();
        assert_eq!(entries.len(), 2);
        assert!(entries[find(&entries, "docs")].is_directory);
        let notes_entry = entries[find(&entries, "docs/notes.txt")].clone();
        assert!(notes_entry.encrypted);
        assert_eq!(extract_all(&mut archive, notes_entry.index), notes);
    }
}

#[test]
fn header_encryption_without_aes_256_and_a_password_is_refused_before_a_file_is_created() {
    let folder = tempfile::tempdir().expect("a temporary folder");

    for (name, encryption, password) in [
        ("none", Encryption::None, Some("secret")),
        ("no-password", Encryption::None, None),
        ("zipcrypto", Encryption::ZipCrypto, Some("secret")),
        ("aes128", Encryption::Aes128, Some("secret")),
        ("aes192", Encryption::Aes192, Some("secret")),
        ("missing", Encryption::Aes256, None),
        ("empty", Encryption::Aes256, Some("")),
    ] {
        let path = folder.path().join(format!("{name}.7z"));
        let options = CreateOptions {
            method: Method::Lzma2,
            level: 5,
            encryption,
            password: password.map(str::to_string),
            encrypt_header: true,
            threads: 0,
        };

        assert!(
            create(Format::SevenZip, &path, options).is_err(),
            "{name} header encryption was not refused"
        );
        assert!(!path.exists(), "{name} left an archive behind");
    }
}

#[test]
fn zip_and_tar_refuse_header_encryption_before_a_file_is_created() {
    let folder = tempfile::tempdir().expect("a temporary folder");

    for (format, name) in [(Format::Zip, "sealed.zip"), (Format::Tar, "sealed.tar")] {
        let path = folder.path().join(name);
        let options = CreateOptions {
            method: Method::Store,
            level: 5,
            encryption: Encryption::None,
            password: None,
            encrypt_header: true,
            threads: 0,
        };

        match create(format, &path, options) {
            Err(Error::Unsupported(_)) => {}
            Err(other) => panic!("expected Unsupported for {name}, got {other:?}"),
            Ok(_) => panic!("{name} accepted header encryption"),
        }
        assert!(!path.exists(), "{name} left an archive behind");
    }
}

#[test]
fn a_range_from_the_start_of_a_folder_matches_the_whole_member() {
    let sample = Sample::write(Method::Lzma2, None);

    let mut archive = open(&sample.path, opening(None)).expect("the archive opens");
    let entries = archive.entries().to_vec();
    let notes = entries[find(&entries, "notes.txt")].clone();

    // Nothing decoded yet: the member starts its own folder, so a range is reachable.
    let mut head = Vec::new();
    archive
        .extract_range(notes.index, 0, 12, &mut head)
        .expect("a range from the folder's start");
    assert_eq!(head, sample.notes[..12]);

    let mut tail = Vec::new();
    archive
        .extract_range(notes.index, 40, 8, &mut tail)
        .expect("a range once the folder is in hand");
    assert_eq!(tail, sample.notes[40..48]);

    // And the whole member still matches.
    assert_eq!(extract_all(&mut archive, notes.index), sample.notes);
}

#[test]
fn a_range_past_the_end_stops_at_the_end() {
    let sample = Sample::write(Method::Store, None);

    let mut archive = open(&sample.path, opening(None)).expect("the archive opens");
    let entries = archive.entries().to_vec();
    let notes = entries[find(&entries, "notes.txt")].clone();

    let mut out = Vec::new();
    archive
        .extract_range(notes.index, notes.size, 64, &mut out)
        .expect("a range at the very end");
    assert!(out.is_empty(), "there is nothing past the last byte");
}

/// The bytes of a small archive 7-Zip 26.06 wrote: Copy, no header compression, a folder, an empty
/// file, a nested member and a UTF-8 name.
const SEVEN_ZIP_FIXTURE: &str = "
37 7a bc af 27 1c 00 04 48 e8 57 b2 1f 00 00 00 00 00 00 00 ea 00 00 00 00 00 00 00 36 2d 6e 85 68
65 6c 6c 6f 20 68 65 6c 6c 6f 20 68 65 6c 6c 6f 77 6f 72 6c 64 75 74 66 38 20 6e 61 6d 65 01 04 06
00 03 09 11 05 09 00 07 0b 03 00 01 01 00 01 01 00 01 01 00 0c 11 05 09 00 08 0a 01 80 88 f9 e5 43
11 77 3a 5f 7f ce ca 00 00 05 05 0e 01 c0 0f 01 40 19 06 00 00 00 00 00 00 11 63 00 65 00 6d 00 70
00 74 00 79 00 64 00 69 00 72 00 00 00 65 00 6d 00 70 00 74 00 79 00 2e 00 74 00 78 00 74 00 00 00
61 00 2e 00 74 00 78 00 74 00 00 00 73 00 75 00 62 00 2f 00 62 00 2e 00 74 00 78 00 74 00 00 00 75
00 6e 00 69 00 63 00 6f 00 64 00 65 00 2d 00 fc 00 2e 00 74 00 78 00 74 00 00 00 19 00 14 2a 01 00 b5
51 63 b4 32 8b dd 01 a6 65 63 b4 32 8b dd 01 41 02 63 b4 32 8b dd 01 ef 29 63 b4 32 8b dd 01 87 8d
63 b4 32 8b dd 01 15 16 01 00 10 00 00 00 20 00 00 00 20 00 00 00 20 00 00 00 20 00 00 00 00 00
";

fn hex(text: &str) -> Vec<u8> {
    text.split_whitespace()
        .map(|pair| u8::from_str_radix(pair, 16).expect("a hex pair"))
        .collect()
}

fn fixture(name: &str, bytes: &[u8]) -> (tempfile::TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut handle = std::fs::File::create(&path).expect("a file");
    handle.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

#[test]
fn an_archive_written_by_seven_zip_is_listed_and_extracted() {
    let (_dir, path) = fixture("seven-zip.7z", &hex(SEVEN_ZIP_FIXTURE));

    let mut archive = open(&path, opening(None)).expect("7-Zip's own archive opens");
    let entries = archive.entries().to_vec();

    let names: Vec<&str> = entries.iter().map(|entry| entry.name.as_str()).collect();
    assert_eq!(
        names,
        vec!["emptydir", "empty.txt", "a.txt", "sub/b.txt", "unicode-ü.txt"],
        "the names come out of the UTF-16 list in order"
    );

    let emptydir = entries[find(&entries, "emptydir")].clone();
    assert!(emptydir.is_directory);
    assert_eq!(emptydir.attributes & 0x10, 0x10, "7-Zip marked it as a folder");

    let empty = entries[find(&entries, "empty.txt")].clone();
    assert!(!empty.is_directory);
    assert_eq!(empty.size, 0);

    let a = entries[find(&entries, "a.txt")].clone();
    assert_eq!(a.size, 17);
    assert_eq!(extract_all(&mut archive, a.index), b"hello hello hello");

    let b = entries[find(&entries, "sub/b.txt")].clone();
    assert_eq!(b.name, "sub/b.txt");
    assert_eq!(extract_all(&mut archive, b.index), b"world");

    let unicode = entries[find(&entries, "unicode-ü.txt")].clone();
    assert_eq!(extract_all(&mut archive, unicode.index), b"utf8 name");

    assert!(a.modified.is_some(), "7-Zip stored a modified time");
    assert_eq!(a.method, Method::Store, "the file was stored");
}

#[test]
fn a_sealed_header_asks_for_the_password_before_it_lists_anything() {
    let Some(tool) = seven_zip() else {
        eprintln!("no 7z binary on this machine, so a sealed header is not tried");
        return;
    };

    let dir = tempfile::tempdir().expect("a temporary folder");
    let tree = dir.path().join("tree");
    let expected = write_tree(&tree);
    let path = dir.path().join("sealed.7z");

    let output = std::process::Command::new(&tool)
        .current_dir(&tree)
        .arg("a")
        .args(["-t7z", "-m0=LZMA2", "-mhe=on", "-pSecret 123"])
        .arg(&path)
        .arg("*")
        .output()
        .expect("a 7-Zip run");
    assert!(output.status.success(), "7-Zip could not seal the header");

    match open(&path, opening(None)) {
        Err(Error::PasswordRequired) => {}
        Err(other) => panic!("expected PasswordRequired, got {other:?}"),
        Ok(_) => panic!("expected PasswordRequired, but the sealed archive opened"),
    }

    match open(&path, opening(Some("not the password"))) {
        Err(Error::WrongPassword) => {}
        Err(other) => panic!("expected WrongPassword, got {other:?}"),
        Ok(_) => panic!("expected WrongPassword, but the sealed archive opened"),
    }

    assert!(matches!(probe_encryption(&path, opening(None)), Ok(true)));
    assert_eq!(unpacked("sealed", &path, Some("Secret 123")), expected);
}

#[test]
fn unsupported_encryption_choices_are_refused_before_a_file_is_created() {
    let folder = tempfile::tempdir().expect("a temporary folder");

    for (name, encryption, password) in [
        ("zipcrypto", Encryption::ZipCrypto, Some("secret")),
        ("aes128", Encryption::Aes128, Some("secret")),
        ("aes192", Encryption::Aes192, Some("secret")),
        ("missing", Encryption::Aes256, None),
        ("empty", Encryption::Aes256, Some("")),
    ] {
        let path = folder.path().join(format!("{name}.7z"));
        let options = CreateOptions {
            method: Method::Lzma2,
            level: 5,
            encryption,
            password: password.map(str::to_string),
            encrypt_header: false,
            threads: 0,
        };
        let unsupported = !matches!(encryption, Encryption::Aes256);

        match create(Format::SevenZip, &path, options) {
            Err(Error::Unsupported(_)) if unsupported => {}
            Err(Error::Other(_)) if !unsupported => {}
            Err(other) => panic!("expected a refused {name} encryption, got {other:?}"),
            Ok(_) => panic!("wrote a {name} archive without the requested protection"),
        }

        assert!(!path.exists(), "{name} left an archive behind");
    }
}

#[test]
fn probe_encryption_reads_only_the_seven_zip_header() {
    let plain = Sample::write(Method::Lzma2, None);
    assert!(!probe_encryption(&plain.path, opening(None)).expect("a plain probe"));
    assert!(open(&plain.path, opening(None)).is_ok());

    let encrypted = Sample::write(Method::Lzma2, Some("secret"));
    assert!(probe_encryption(&encrypted.path, opening(None)).expect("an encrypted probe"));
}

/// 7-Zip on this machine, when there is one, so a reader-only test cannot pass on a private format.
fn seven_zip() -> Option<String> {
    for name in ["7z", "7zz", "7za"] {
        let found = std::process::Command::new(name)
            .arg("i")
            .output()
            .map(|output| output.status.success())
            .unwrap_or(false);

        if found {
            return Some(name.to_string());
        }
    }

    None
}

fn seven_zip_test(tool: &str, path: &Path, password: Option<&str>) -> (bool, String) {
    let mut command = std::process::Command::new(tool);
    command.arg("t");
    if let Some(password) = password {
        command.arg(format!("-p{password}"));
    }
    command.arg(path);

    let output = command.output().expect("a 7-Zip run");
    let mut text = String::from_utf8_lossy(&output.stdout).into_owned();
    text.push_str(&String::from_utf8_lossy(&output.stderr));
    (output.status.success(), text)
}

#[test]
fn seven_zip_itself_can_read_what_this_writer_makes() {
    let Some(tool) = seven_zip() else {
        eprintln!("no 7z binary on this machine, so the writer's output is not checked against it");
        return;
    };

    for (method, password) in [
        (Method::Lzma2, None),
        (Method::Store, None),
        (Method::Lzma2, Some("correct horse battery staple")),
    ] {
        let sample = Sample::write(method, password);
        let (ok, report) = seven_zip_test(&tool, &sample.path, password);

        assert!(
            ok,
            "{tool} could not read a {method:?} archive of ours (encrypted: {}):\n{report}",
            password.is_some()
        );

        let _ = sample.dir;
    }
}

#[test]
fn seven_zip_itself_can_read_a_sealed_header_we_write() {
    let Some(tool) = seven_zip() else {
        eprintln!("no 7z binary on this machine, so our sealed header is not checked against it");
        return;
    };

    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("sealed-by-us.7z");
    let body = b"7-Zip has to decrypt this header before it can name the member\n".repeat(4);

    let mut writer = create(
        Format::SevenZip,
        &path,
        sealed_options(Method::Lzma2, "Secret 123"),
    )
    .expect("a writer");
    writer
        .add_file("inside.txt", &mut body.as_slice(), body.len() as u64, Some(TIME))
        .expect("a member");
    writer.finish().expect("a finished archive");

    let (ok, report) = seven_zip_test(&tool, &path, Some("Secret 123"));
    assert!(ok, "{tool} could not read our sealed header:\n{report}");
    let (wrong_ok, _) = seven_zip_test(&tool, &path, Some("not the password"));
    assert!(!wrong_ok, "{tool} opened our sealed header with a wrong password");
}

/// Every member that holds data, in name order, so two archives can be compared by what they carry.
fn unpacked(label: &str, path: &Path, password: Option<&str>) -> Vec<(String, Vec<u8>)> {
    let mut archive =
        open(path, opening(password)).unwrap_or_else(|error| panic!("{label} did not open: {error}"));
    let entries = archive.entries().to_vec();

    let mut members: Vec<(String, Vec<u8>)> = entries
        .iter()
        .filter(|entry| !entry.is_directory)
        .map(|entry| {
            let mut out = Vec::new();
            archive
                .extract(entry.index, &mut out)
                .unwrap_or_else(|error| panic!("{label}: {} could not be extracted: {error}", entry.name));
            (entry.name.clone(), out)
        })
        .collect();

    members.sort_by(|left, right| left.0.cmp(&right.0));
    members
}

/// The same members this suite writes, as 7-Zip would lay them out on disk, including two binary
/// files whose shape the filters are there for.
fn write_tree(root: &Path) -> Vec<(String, Vec<u8>)> {
    let code = x86_like(60_000);
    let pattern = (0..40_000u32).map(|index| (index * 7 % 251) as u8).collect::<Vec<u8>>();

    std::fs::create_dir_all(root.join("sub")).expect("a folder");
    std::fs::write(root.join("a.txt"), b"hello hello hello").expect("a file");
    std::fs::write(root.join("sub/b.txt"), b"world").expect("a nested file");
    // A second member of the same top-level entry, so the block is solid rather than one member long.
    std::fs::write(root.join("sub/c.txt"), b"another member of the same block").expect("a solid join");
    std::fs::write(root.join("empty.txt"), b"").expect("an empty file");
    std::fs::write(root.join("code.bin"), &code).expect("a file of call instructions");
    std::fs::write(root.join("pattern.bin"), &pattern).expect("a file with a stride");

    let mut expected = vec![
        ("a.txt".to_string(), b"hello hello hello".to_vec()),
        ("empty.txt".to_string(), Vec::new()),
        ("sub/b.txt".to_string(), b"world".to_vec()),
        (
            "sub/c.txt".to_string(),
            b"another member of the same block".to_vec(),
        ),
        ("code.bin".to_string(), code),
        ("pattern.bin".to_string(), pattern),
    ];
    expected.sort_by(|left, right| left.0.cmp(&right.0));
    expected
}

/// Bytes an x86 filter has to rewrite: call and jump instructions, plus `mov eax, imm32` sequences
/// whose immediate happens to start with a call opcode, which is exactly what the filter's mask is
/// there to leave alone.
fn x86_like(len: usize) -> Vec<u8> {
    let mut bytes = Vec::with_capacity(len + 32);
    let mut counter = 0u32;

    while bytes.len() < len {
        bytes.push(0xE8);
        bytes.extend_from_slice(&(0x1000 + counter * 4).to_le_bytes());
        bytes.extend_from_slice(&[0x90, 0xB8, 0xE8, 0x11, 0x22, 0x33, 0x90, 0xE9]);
        bytes.extend_from_slice(&(0x2000 + counter * 8).to_le_bytes());
        counter += 1;
    }

    bytes.truncate(len);
    bytes
}

#[test]
fn an_archive_written_by_seven_zip_reads_back_here() {
    let Some(tool) = seven_zip() else {
        eprintln!("no 7z binary on this machine, so 7-Zip's own archives are not read");
        return;
    };

    for (name, arguments, password) in [
        // 7-Zip's default: one solid folder of LZMA2, and a header it compressed with LZMA.
        ("solid.7z", vec!["-m0=LZMA2"], None),
        ("stored.7z", vec!["-m0=Copy"], None),
        ("plain.7z", vec!["-m0=LZMA2", "-mhc=off"], None),
        ("lzma.7z", vec!["-m0=LZMA"], None),
        // The two filters, chained in front of the compressor.
        ("delta.7z", vec!["-m0=Delta:4", "-m1=LZMA2"], None),
        ("bcj.7z", vec!["-m0=BCJ", "-m1=LZMA2"], None),
        ("encrypted.7z", vec!["-m0=LZMA2"], Some("Secret 123")),
        // The header itself behind the cipher, which is the case a reader must get right before it
        // can even name the members.
        ("sealed.7z", vec!["-m0=LZMA2", "-mhe=on"], Some("Secret 123")),
    ] {
        let dir = tempfile::tempdir().expect("a temporary folder");
        let tree = dir.path().join("tree");
        let expected = write_tree(&tree);
        let path = dir.path().join(name);

        let mut command = std::process::Command::new(&tool);
        command.current_dir(&tree);
        command.arg("a").arg("-t7z").arg("-r");
        command.args(&arguments);
        if let Some(password) = password {
            command.arg(format!("-p{password}"));
        }
        command.arg(&path).arg("*");

        let output = command.output().expect("a 7-Zip run");
        assert!(
            output.status.success(),
            "{tool} could not create {name}: {}{}",
            String::from_utf8_lossy(&output.stdout),
            String::from_utf8_lossy(&output.stderr)
        );

        assert_eq!(
            unpacked(name, &path, password),
            expected,
            "{name} did not read back"
        );

        let mut archive = open(&path, opening(password)).expect("the archive opens");
        let entries = archive.entries().to_vec();
        let nested = entries[find(&entries, "sub/b.txt")].index;

        // A range either answers correctly or says it cannot reach into a solid block; it may never
        // quietly hand back different bytes.
        let mut head = Vec::new();
        match archive.extract_range(nested, 0, 3, &mut head) {
            Ok(()) => assert_eq!(head, b"wor", "{name} answered a range with the wrong bytes"),
            Err(Error::Unsupported(_)) => {}
            other => panic!("{name} answered a range with {other:?}"),
        }
    }
}

#[test]
fn a_folder_name_that_climbs_out_of_the_archive_is_refused() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("bad.7z");
    let mut writer = create(Format::SevenZip, &path, options(Method::Store, None)).expect("a writer");

    for name in ["../outside.txt", "/absolute.txt", "docs/../../outside.txt", ""] {
        match writer.add_file(name, &mut &b"x"[..], 1, None) {
            Err(Error::InvalidName(_)) => {}
            other => panic!("expected InvalidName for {name:?}, got {other:?}"),
        }
    }
}

#[test]
fn a_truncated_archive_is_damage_rather_than_a_panic() {
    let sample = Sample::write(Method::Lzma2, None);
    let bytes = std::fs::read(&sample.path).expect("the archive bytes");

    for cut in [3usize, 20, 33, bytes.len() / 2] {
        let (_dir, path) = fixture("cut.7z", &bytes[..cut]);
        match open(&path, opening(None)) {
            Ok(mut archive) => {
                // A header that survived is allowed to open; reading from it must not panic.
                for index in 0..archive.entries().len() {
                    let mut out = Vec::new();
                    let _ = archive.extract(index, &mut out);
                }
            }
            Err(Error::Damaged(_)) => {}
            Err(other) => panic!("expected damage from {cut} bytes, got {other:?}"),
        }
    }
}

#[test]
fn a_stream_that_lost_its_bytes_is_reported_as_damage() {
    let sample = Sample::write(Method::Lzma2, None);
    let mut bytes = std::fs::read(&sample.path).expect("the archive bytes");

    // Corrupt the middle of the packed data, which is behind the signature header.
    if bytes.len() > 64 {
        for byte in &mut bytes[40..44] {
            *byte ^= 0xFF;
        }
    }

    let (_dir, path) = fixture("corrupt.7z", &bytes);
    let mut archive = open(&path, opening(None)).expect("the header still parses");

    let notes = archive.entries()[find(archive.entries(), "notes.txt")].index;
    match archive.extract(notes, &mut Vec::new()) {
        Err(Error::Damaged(_)) | Err(Error::WrongPassword) => {}
        Err(Error::Io(_)) => {}
        Err(other) => panic!("expected damage, got {other:?}"),
        Ok(()) => {
            // The bytes that were hit happened to be another member's; every member must still be
            // either readable or an honest error, never a panic or wrong data.
            for index in 0..archive.entries().len() {
                let _ = archive.extract(index, &mut Vec::new());
            }
        }
    }
}

#[test]
fn every_member_of_a_copy_archive_is_readable_from_a_range() {
    let sample = Sample::write(Method::Store, None);
    let mut archive = open(&sample.path, opening(None)).expect("the archive opens");
    let entries = archive.entries().to_vec();

    for entry in &entries {
        if entry.is_directory || entry.size == 0 {
            continue;
        }

        let mut out = Vec::new();
        // Offset zero is always reachable: every member starts its own folder.
        archive
            .extract_range(entry.index, 0, entry.size as usize, &mut out)
            .unwrap_or_else(|error| panic!("{} could not be ranged: {error}", entry.name));

        assert_eq!(out.len() as u64, entry.size);
        assert_eq!(out, extract_all(&mut archive, entry.index), "{}", entry.name);
    }
}

#[test]
fn an_archive_of_nothing_opens_and_lists_nothing() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("empty.7z");

    let writer = create(Format::SevenZip, &path, options(Method::Lzma2, None)).expect("a writer");
    writer.finish().expect("a finished archive");

    let archive = open(&path, opening(None)).expect("an empty archive opens");
    assert!(archive.entries().is_empty());
    assert!(
        std::fs::metadata(&path).expect("the file").len() < 64,
        "an empty archive is the signature header and a header that says nothing"
    );
}

#[test]
fn a_member_can_be_written_through_a_reader_that_hands_out_short_reads() {
    /// A source that never gives more than a few bytes, which is what a network stream does.
    struct Dribble<'a> {
        data: &'a [u8],
    }

    impl Read for Dribble<'_> {
        fn read(&mut self, out: &mut [u8]) -> std::io::Result<usize> {
            let take = out.len().min(7).min(self.data.len());
            out[..take].copy_from_slice(&self.data[..take]);
            self.data = &self.data[take..];
            Ok(take)
        }
    }

    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("dribble.7z");
    let body = payload(200_000, 42);

    let mut writer = create(Format::SevenZip, &path, options(Method::Lzma2, None)).expect("a writer");
    writer
        .add_file("dribble.bin", &mut Dribble { data: &body }, body.len() as u64, None)
        .expect("a member from a slow reader");
    writer.finish().expect("a finished archive");

    let mut archive = open(&path, opening(None)).expect("the archive opens");
    let index = archive.entries()[find(archive.entries(), "dribble.bin")].index;
    assert_eq!(extract_all(&mut archive, index), body);
}

#[test]
fn a_member_whose_size_lies_is_refused() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("short.7z");

    let mut writer = create(Format::SevenZip, &path, options(Method::Store, None)).expect("a writer");
    match writer.add_file("short.txt", &mut &b"only ten b"[..], 100, None) {
        Err(Error::Other(_)) => {}
        other => panic!("expected the size mismatch to be reported, got {other:?}"),
    }

    // The bytes of that member are already in the file, so the header could no longer describe them.
    match writer.finish() {
        Err(Error::Other(_)) => {}
        other => panic!("expected the half-written archive to be refused, got {other:?}"),
    }
}

// ---------------------------------------------------------------------------------------------
// The block layout the writer produces
// ---------------------------------------------------------------------------------------------

/// Text that compresses well but not to nothing, so a size comparison means something: every line
/// repeats the one before except for a token that does not.
fn prose(len: usize) -> Vec<u8> {
    let mut bytes = Vec::with_capacity(len + 96);
    let mut state = 0x9E37_79B9_7F4A_7C15u64;
    let mut row = 0u32;

    while bytes.len() < len {
        state ^= state << 13;
        state ^= state >> 7;
        state ^= state << 17;

        let line = format!(
            "row {row:06} {state:016x}: the quick brown fox jumps over the lazy dog\n"
        );
        bytes.extend_from_slice(line.as_bytes());
        row += 1;
    }

    bytes.truncate(len);
    bytes
}

/// What the archive's next header says about its blocks: the member sizes each folder holds, in the
/// order the format assigns them.
struct Layout {
    folders: Vec<Vec<u64>>,
}

impl Layout {
    /// The folder that holds the `ordinal`-th member with data, counting across the archive.
    fn folder_of(&self, ordinal: usize) -> usize {
        let mut seen = 0;

        for (folder, members) in self.folders.iter().enumerate() {
            if ordinal < seen + members.len() {
                return folder;
            }
            seen += members.len();
        }

        panic!("the archive has no member number {ordinal}");
    }
}

/// A cursor over the header, for the checks this suite makes on what the writer emitted.
struct Field<'a> {
    data: &'a [u8],
    position: usize,
}

impl<'a> Field<'a> {
    fn byte(&mut self) -> u8 {
        let byte = self.data[self.position];
        self.position += 1;
        byte
    }

    fn bytes(&mut self, len: usize) -> &'a [u8] {
        let slice = &self.data[self.position..self.position + len];
        self.position += len;
        slice
    }

    /// The 7z variable-length number.
    fn number(&mut self) -> u64 {
        let first = self.byte();
        let mut value = 0u64;
        let mut mask = 0x80u8;

        for index in 0..8 {
            if first & mask == 0 {
                return value | (u64::from(first & (mask - 1)) << (index * 8));
            }

            value |= u64::from(self.byte()) << (index * 8);
            mask >>= 1;
        }

        value
    }
}

/// Parses the archive's own next header and reports one entry per folder with its member sizes.
///
/// It is deliberately strict: it walks the exact shape this writer emits, so a change in that shape
/// fails here rather than in a user's archive.
fn layout(bytes: &[u8]) -> Layout {
    assert_eq!(&bytes[..6], b"7z\xBC\xAF\x27\x1C", "the signature header");

    let offset = u64::from_le_bytes(bytes[12..20].try_into().expect("eight bytes")) as usize;
    let size = u64::from_le_bytes(bytes[20..28].try_into().expect("eight bytes")) as usize;
    let header = &bytes[32 + offset..32 + offset + size];

    assert_eq!(header[0], 0x01, "the writer stores a plain header");
    let mut field = Field {
        data: header,
        position: 1,
    };

    let mut unpack_sizes: Vec<Vec<u64>> = Vec::new();
    let mut counts: Vec<usize> = Vec::new();
    let mut stored_sizes: Vec<Vec<u64>> = Vec::new();

    match field.number() {
        // A header with no blocks at all: nothing to look at.
        0x00 | 0x05 => return Layout { folders: Vec::new() },
        0x04 => {}
        other => panic!("unexpected header section {other:#x}"),
    }

    // PackInfo: position, count, then the sizes.
    assert_eq!(field.number(), 0x06, "the streams start with the pack info");
    field.number();
    let packs = field.number() as usize;
    assert_eq!(field.number(), 0x09, "the pack sizes");
    let packed: Vec<u64> = (0..packs).map(|_| field.number()).collect();
    assert_eq!(field.number(), 0x00, "the end of the pack info");
    // UnpackInfo: the folders, then one unpack size per coder.
    assert_eq!(field.number(), 0x07, "the unpack info");
    assert_eq!(field.number(), 0x0B, "the folders");
    let folders = field.number() as usize;
    assert_eq!(field.byte(), 0, "the folders are not external");
    assert_eq!(packs, folders, "one packed stream per folder");

    let mut coders_per_folder = Vec::with_capacity(folders);
    for _ in 0..folders {
        let coders = field.number() as usize;
        let mut inputs = 0usize;

        for _ in 0..coders {
            let flags = field.byte();
            let id_size = usize::from(flags & 0x0F);
            field.bytes(id_size);

            let mut count = 1usize;
            if flags & 0x10 != 0 {
                count = field.number() as usize;
                field.number();
            }
            inputs += count;

            if flags & 0x20 != 0 {
                let length = field.number() as usize;
                field.bytes(length);
            }
        }

        let bonds = coders - 1;
        for _ in 0..bonds {
            field.number();
            field.number();
        }

        let packed_streams = inputs - bonds;
        if packed_streams > 1 {
            for _ in 0..packed_streams {
                field.number();
            }
        }

        coders_per_folder.push(coders);
    }

    assert_eq!(field.number(), 0x0C, "the unpack sizes");
    for coders in &coders_per_folder {
        unpack_sizes.push((0..*coders).map(|_| field.number()).collect());
    }
    assert_eq!(field.number(), 0x00, "the end of the unpack info");

    // SubStreamsInfo: how the members are cut out of the block, then their checksums.
    assert_eq!(field.number(), 0x08, "the substream info");
    match field.number() {
        0x00 => {}
        0x0D => {
            counts = (0..folders).map(|_| field.number() as usize).collect();
            match field.number() {
                0x00 => {}
                0x09 => {
                    stored_sizes = counts
                        .iter()
                        .map(|count| (0..count.saturating_sub(1)).map(|_| field.number()).collect())
                        .collect();
                    assert_eq!(field.number(), 0x0A, "the member checksums");
                    read_digests(&mut field, counts.iter().sum());
                    assert_eq!(field.number(), 0x00, "the end of the substream info");
                }
                other => panic!("unexpected substream field {other:#x}"),
            }
        }
        0x09 => panic!("member sizes without member counts"),
        0x0A => {
            read_digests(&mut field, folders);
            assert_eq!(field.number(), 0x00, "the end of the substream info");
        }
        other => panic!("unexpected substream field {other:#x}"),
    }
    assert_eq!(field.number(), 0x00, "the end of the streams info");

    if counts.is_empty() {
        counts = vec![1; folders];
    }

    let mut folders_layout = Vec::with_capacity(folders);
    for (index, count) in counts.iter().enumerate() {
        if *count == 0 {
            folders_layout.push(Vec::new());
            continue;
        }

        let total = *unpack_sizes[index].last().expect("a coder's unpack size");
        let mut sizes = stored_sizes.get(index).cloned().unwrap_or_default();
        let sum: u64 = sizes.iter().sum();
        sizes.push(total - sum);
        assert_eq!(sizes.len(), *count, "the member sizes match the count");

        // Every folder has exactly one packed stream, which is where its bytes live.
        assert!(
            packed.get(index).is_some_and(|size| *size > 0),
            "the folder's packed size is stored"
        );
        folders_layout.push(sizes);
    }

    Layout {
        folders: folders_layout,
    }
}

/// `AllAreDefined`, an optional bit vector, then a checksum per defined member.
fn read_digests(field: &mut Field, count: usize) {
    let all = field.byte();
    let defined = if all != 0 {
        vec![true; count]
    } else {
        let bytes = field.bytes(count.div_ceil(8)).to_vec();
        (0..count)
            .map(|index| bytes[index / 8] >> (7 - index % 8) & 1 == 1)
            .collect()
    };

    for flag in defined {
        if flag {
            field.bytes(4);
        }
    }
}

#[test]
fn members_of_one_top_level_entry_share_a_solid_folder() {
    // The same megabyte twice: a shared dictionary makes the second copy nearly free, which is the
    // whole reason 7-Zip packs a selected folder into one block.
    let body = prose(1 << 20);
    let solo = prose(4096);

    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join("solid.7z");

    let mut writer = create(Format::SevenZip, &path, options(Method::Lzma2, None)).expect("a writer");
    writer
        .add_file("Dir/a", &mut body.as_slice(), body.len() as u64, None)
        .expect("the first member of the folder");
    writer
        .add_file("Dir/b", &mut body.as_slice(), body.len() as u64, None)
        .expect("the second member of the folder");
    writer
        .add_file("solo.bin", &mut solo.as_slice(), solo.len() as u64, None)
        .expect("a top-level member");
    writer.finish().expect("a finished archive");

    let bytes = std::fs::read(&path).expect("the archive");

    // One block for `Dir`, one for the top-level file.
    let layout = layout(&bytes);
    assert_eq!(
        layout.folders.len(),
        2,
        "a folder of two members and a file of its own make two blocks: {:?}",
        layout.folders
    );
    assert_eq!(
        layout.folders[0],
        vec![body.len() as u64, body.len() as u64],
        "Dir/a and Dir/b share the first block"
    );
    assert_eq!(
        layout.folders[1],
        vec![solo.len() as u64],
        "solo.bin gets a block of its own"
    );

    // Tie the blocks back to names the way the format does: members with data fill the blocks'
    // substreams in entry order.
    let mut archive = open(&path, opening(None)).expect("the archive opens");
    let entries = archive.entries().to_vec();
    let ordinal = |name: &str| {
        entries
            .iter()
            .filter(|entry| !entry.is_directory && entry.size > 0)
            .position(|entry| entry.name == name)
            .unwrap_or_else(|| panic!("no member called {name}"))
    };

    assert_eq!(
        layout.folder_of(ordinal("Dir/a")),
        layout.folder_of(ordinal("Dir/b")),
        "the two members of Dir are in one block"
    );
    assert_ne!(
        layout.folder_of(ordinal("solo.bin")),
        layout.folder_of(ordinal("Dir/a")),
        "a top-level file is not folded into a folder's block"
    );

    // What the writer gains: one copy of the megabyte instead of two.
    let mut single = Vec::new();
    yafm_archive::codec::lzma2::compress(5, &mut body.as_slice(), &mut single)
        .expect("an independently compressed copy");
    let independent = single.len() * 2;

    assert!(
        bytes.len() < independent,
        "the archive is {} bytes, no better than two independent copies at {independent}",
        bytes.len()
    );
    assert!(
        bytes.len() * 4 < independent * 3,
        "the archive is {} bytes, which is not the saving a shared dictionary gives over {independent}",
        bytes.len()
    );

    // And all three members read back through the reader that already understood solid blocks.
    let a = entries[find(&entries, "Dir/a")].index;
    let b = entries[find(&entries, "Dir/b")].index;
    let top = entries[find(&entries, "solo.bin")].index;
    assert_eq!(extract_all(&mut archive, a), body);
    assert_eq!(extract_all(&mut archive, b), body, "the second member of the block");
    assert_eq!(extract_all(&mut archive, top), solo);

    eprintln!(
        "solid: {} bytes for 3 members; two independent copies of the large one: {independent}",
        bytes.len()
    );
}
