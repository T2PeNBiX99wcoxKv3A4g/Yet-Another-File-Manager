//! ZIP: every method and both protections, written by this crate and read back by it.

use std::io::Cursor;
use std::path::Path;

use yafm_archive::{
    create, open, CreateOptions, Encryption, Error, Format, Method, OpenOptions,
};

/// A member as the fixtures see it.
struct Member {
    name: &'static str,
    bytes: Vec<u8>,
}

fn members() -> Vec<Member> {
    let mut state = 0x1234_5678u32;
    let mut noise = |count: usize| -> Vec<u8> {
        (0..count)
            .map(|_| {
                state = state.wrapping_mul(1_103_515_245).wrapping_add(12_345);
                (state >> 16) as u8
            })
            .collect()
    };

    vec![
        Member {
            name: "notes.txt",
            bytes: b"the first member of the archive\n".to_vec(),
        },
        Member {
            name: "nested/folder/data.bin",
            bytes: noise(64 * 1024),
        },
        Member { name: "empty.txt", bytes: Vec::new() },
        Member {
            name: "name with a space.txt",
            bytes: b"a name is not a path".to_vec(),
        },
        Member {
            name: "フォルダ/ümlaut.txt",
            bytes: "a UTF-8 name and body".as_bytes().to_vec(),
        },
    ]
}

/// Every method the window offers, which is the set the writer must cover.
const METHODS: [Method; 6] = [
    Method::Store,
    Method::Deflate,
    Method::Bzip2,
    Method::Lzma,
    Method::Xz,
    Method::Ppmd,
];

fn options(method: Method, encryption: Encryption, password: Option<&str>) -> CreateOptions {
    CreateOptions {
        method,
        level: 6,
        encryption,
        password: password.map(str::to_string),
        threads: 0,
    }
}

fn build(path: &Path, options: CreateOptions) {
    let mut writer = create(Format::Zip, path, options).expect("a writer");

    for member in members() {
        let size = member.bytes.len() as u64;
        let mut source = Cursor::new(member.bytes);
        writer
            .add_file(member.name, &mut source, size, Some(1_700_000_000_000))
            .unwrap_or_else(|error| panic!("adding {}: {error}", member.name));
    }

    writer.add_directory("folder").expect("a folder");
    writer.finish().expect("the end of the archive");
}

/// The names the fixture writes, in the order it writes them.
fn expected_names() -> Vec<String> {
    let mut names: Vec<String> = members().iter().map(|member| member.name.to_string()).collect();
    names.push("folder/".to_string());
    names
}

fn names_of(archive: &dyn yafm_archive::Archive) -> Vec<String> {
    archive.entries().iter().map(|entry| entry.name.clone()).collect()
}

fn archive_file(folder: &tempfile::TempDir, name: &str) -> std::path::PathBuf {
    folder.path().join(name)
}

#[test]
fn every_method_round_trips_bytes_and_names() {
    for method in METHODS {
        let folder = tempfile::tempdir().expect("a temporary folder");
        let path = archive_file(&folder, "archive.zip");

        build(&path, options(method, Encryption::None, None));

        let mut archive = open(&path, OpenOptions::default()).expect("an archive");
        assert_eq!(names_of(archive.as_ref()), expected_names(), "{method:?} names");

        for (index, member) in members().iter().enumerate() {
            let mut out = Vec::new();
            archive
                .extract(index, &mut out)
                .unwrap_or_else(|error| panic!("{method:?} member {}: {error}", member.name));
            assert_eq!(out, member.bytes, "{method:?} member {}", member.name);
        }

        let folder_entry = &archive.entries()[members().len()];
        assert!(folder_entry.is_directory, "{method:?} folder entry");
        assert_eq!(folder_entry.size, 0);

        // An empty member is still a member: it is listed and it reads back as nothing.
        let empty = &archive.entries()[2];
        assert_eq!(empty.size, 0);
        assert!(!empty.is_directory);

        // The modification time the fixture passed survives the DOS round trip.
        assert_eq!(archive.entries()[0].modified, Some(1_700_000_000_000));
    }
}

#[test]
fn every_method_reads_a_slice_from_the_middle() {
    for method in METHODS {
        let folder = tempfile::tempdir().expect("a temporary folder");
        let path = archive_file(&folder, "archive.zip");

        build(&path, options(method, Encryption::None, None));

        let mut archive = open(&path, OpenOptions::default()).expect("an archive");

        // Member 1 is the 64 KiB one, so there is something to page through.
        let name = members()[1].name;
        let mut whole = Vec::new();
        archive.extract(1, &mut whole).expect("the whole member");

        for (offset, len) in [(0usize, 16usize), (1000, 4096), (60_000, 8192), (64 * 1024 + 5, 32)] {
            let mut slice = Vec::new();
            archive
                .extract_range(1, offset as u64, len, &mut slice)
                .unwrap_or_else(|error| panic!("{method:?} {name} at {offset}: {error}"));

            let start = offset.min(whole.len());
            let end = (offset + len).min(whole.len());
            assert_eq!(slice, whole[start..end], "{method:?} {name} at {offset} for {len}");
        }

        // Past the end, and a member that holds nothing, both read as nothing rather than as the
        // member that happens to sit behind them in the file.
        let mut nothing = Vec::new();
        archive.extract_range(1, 64 * 1024, 4096, &mut nothing).expect("past the end");
        assert!(nothing.is_empty(), "{method:?} read past the end of {name}");

        let mut empty = Vec::new();
        archive.extract_range(2, 0, 4096, &mut empty).expect("the empty member");
        assert!(empty.is_empty(), "{method:?} read bytes out of an empty member");
    }
}

#[test]
fn zipcrypto_and_each_aes_strength_round_trip() {
    const PASSWORD: &str = "correct horse battery staple";

    for (encryption, label) in [
        (Encryption::ZipCrypto, "zipcrypto"),
        (Encryption::Aes128, "aes-128"),
        (Encryption::Aes192, "aes-192"),
        (Encryption::Aes256, "aes-256"),
    ] {
        let folder = tempfile::tempdir().expect("a temporary folder");
        let path = archive_file(&folder, "archive.zip");

        build(&path, options(Method::Deflate, encryption, Some(PASSWORD)));

        let mut archive = open(
            &path,
            OpenOptions {
                password: Some(PASSWORD.to_string()),
                codepage: None,
            },
        )
        .expect("an archive");

        assert_eq!(names_of(archive.as_ref()), expected_names(), "{label} names");

        for (index, member) in members().iter().enumerate() {
            let mut out = Vec::new();
            archive
                .extract(index, &mut out)
                .unwrap_or_else(|error| panic!("{label} member {}: {error}", member.name));
            assert_eq!(out, member.bytes, "{label} member {}", member.name);
        }

        // The index says a member is protected before anything is asked for.
        assert!(archive.entries()[0].encrypted, "{label} flag");

        // A wrong password is the only thing the user can fix, so it has to be its own answer.
        let mut wrong = open(
            &path,
            OpenOptions {
                password: Some("not the password".to_string()),
                codepage: None,
            },
        )
        .expect("an archive");
        let error = wrong.extract(0, &mut Vec::new()).expect_err("a wrong password");
        assert!(matches!(error, Error::WrongPassword), "{label} wrong password: {error}");

        // And a missing one is not the same mistake.
        let mut missing = open(&path, OpenOptions::default()).expect("an archive");
        let error = missing.extract(0, &mut Vec::new()).expect_err("a missing password");
        assert!(
            matches!(error, Error::PasswordRequired),
            "{label} missing password: {error}"
        );
    }
}

#[test]
fn a_password_is_required_to_write_an_encrypted_archive() {
    let folder = tempfile::tempdir().expect("a temporary folder");
    let path = archive_file(&folder, "archive.zip");

    let unsupported = create(
        Format::Zip,
        &path,
        options(Method::Deflate, Encryption::Aes256, None),
    );

    match unsupported {
        Err(Error::Other(_)) => {}
        Err(other) => panic!("expected an error about the password, got {other}"),
        Ok(_) => panic!("an encrypted archive was written without a password"),
    }
}

#[test]
fn an_archive_with_a_data_descriptor_reads_correctly() {
    let name = b"descriptor.txt";
    let body = b"a member whose sizes were only known once it had been written";
    let crc = crc32fast::hash(body);

    let mut bytes = Vec::new();

    // The local header says nothing about the sizes, exactly as a streaming writer leaves it.
    bytes.extend_from_slice(&0x0403_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&20u16.to_le_bytes());
    bytes.extend_from_slice(&0x0008u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&(name.len() as u16).to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(name);

    let local_header_length = bytes.len();

    bytes.extend_from_slice(body);

    // The descriptor behind the data is where the sizes actually are.
    bytes.extend_from_slice(&0x0807_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&crc.to_le_bytes());
    bytes.extend_from_slice(&(body.len() as u32).to_le_bytes());
    bytes.extend_from_slice(&(body.len() as u32).to_le_bytes());

    let directory_offset = bytes.len();

    bytes.extend_from_slice(&0x0201_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&20u16.to_le_bytes());
    bytes.extend_from_slice(&20u16.to_le_bytes());
    bytes.extend_from_slice(&0x0008u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&crc.to_le_bytes());
    bytes.extend_from_slice(&(body.len() as u32).to_le_bytes());
    bytes.extend_from_slice(&(body.len() as u32).to_le_bytes());
    bytes.extend_from_slice(&(name.len() as u16).to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(name);

    let directory_size = bytes.len() - directory_offset;

    bytes.extend_from_slice(&0x0605_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&1u16.to_le_bytes());
    bytes.extend_from_slice(&1u16.to_le_bytes());
    bytes.extend_from_slice(&(directory_size as u32).to_le_bytes());
    bytes.extend_from_slice(&(directory_offset as u32).to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());

    assert!(
        local_header_length == 30 + name.len(),
        "the local header must carry the name and no extra field"
    );

    let folder = tempfile::tempdir().expect("a temporary folder");
    let path = archive_file(&folder, "descriptor.zip");
    std::fs::write(&path, &bytes).expect("the fixture bytes");

    let mut archive = open(&path, OpenOptions::default()).expect("an archive");
    assert_eq!(archive.entries().len(), 1);
    assert_eq!(archive.entries()[0].name, "descriptor.txt");
    assert_eq!(archive.entries()[0].size, body.len() as u64);

    let mut out = Vec::new();
    archive.extract(0, &mut out).expect("the member");
    assert_eq!(out, body);
}

#[test]
fn a_truncated_download_still_lists_and_reads_its_members() {
    let folder = tempfile::tempdir().expect("a temporary folder");
    let path = archive_file(&folder, "archive.zip");

    build(&path, options(Method::Deflate, Encryption::None, None));

    // Cut the file where the central directory starts, which is what a download that stopped
    // half way leaves behind.
    let whole = std::fs::read(&path).expect("the archive bytes");
    let end = whole
        .windows(4)
        .rposition(|window| window == 0x0605_4B50u32.to_le_bytes())
        .expect("an end record");
    let directory_offset =
        u32::from_le_bytes(whole[end + 16..end + 20].try_into().expect("four bytes")) as usize;

    std::fs::write(&path, &whole[..directory_offset]).expect("the truncated archive");

    let mut archive = open(&path, OpenOptions::default()).expect("a recovered archive");
    assert_eq!(names_of(archive.as_ref()), expected_names());

    let mut out = Vec::new();
    archive.extract(0, &mut out).expect("a recovered member");
    assert_eq!(out, members()[0].bytes);
}

#[test]
fn a_zip64_archive_reads_its_member() {
    let name = b"big.bin";
    let body: Vec<u8> = (0..3000u32).map(|index| (index % 251) as u8).collect();
    let crc = crc32fast::hash(&body);

    let mut bytes = Vec::new();

    // The local header saturates both sizes and keeps the real ones in the Zip64 extra.
    let mut extra = Vec::new();
    extra.extend_from_slice(&0x0001u16.to_le_bytes());
    extra.extend_from_slice(&16u16.to_le_bytes());
    extra.extend_from_slice(&(body.len() as u64).to_le_bytes());
    extra.extend_from_slice(&(body.len() as u64).to_le_bytes());

    bytes.extend_from_slice(&0x0403_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&45u16.to_le_bytes());
    bytes.extend_from_slice(&0x0800u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&crc.to_le_bytes());
    bytes.extend_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
    bytes.extend_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
    bytes.extend_from_slice(&(name.len() as u16).to_le_bytes());
    bytes.extend_from_slice(&(extra.len() as u16).to_le_bytes());
    bytes.extend_from_slice(name);
    bytes.extend_from_slice(&extra);

    bytes.extend_from_slice(&body);

    let directory_offset = bytes.len();

    // The directory lifts the two sizes in the order the record stores them; the offset is small
    // enough to stay in its own field.
    let mut lifted = Vec::new();
    lifted.extend_from_slice(&(body.len() as u64).to_le_bytes());
    lifted.extend_from_slice(&(body.len() as u64).to_le_bytes());

    let mut extra = Vec::new();
    extra.extend_from_slice(&0x0001u16.to_le_bytes());
    extra.extend_from_slice(&(lifted.len() as u16).to_le_bytes());
    extra.extend_from_slice(&lifted);

    bytes.extend_from_slice(&0x0201_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&(30u16 | (3 << 8)).to_le_bytes());
    bytes.extend_from_slice(&45u16.to_le_bytes());
    bytes.extend_from_slice(&0x0800u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&crc.to_le_bytes());
    bytes.extend_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
    bytes.extend_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
    bytes.extend_from_slice(&(name.len() as u16).to_le_bytes());
    bytes.extend_from_slice(&(extra.len() as u16).to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&(0o100644u32 << 16).to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(name);
    bytes.extend_from_slice(&extra);

    let directory_size = bytes.len() - directory_offset;
    let zip64_offset = bytes.len();

    bytes.extend_from_slice(&0x0606_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&44u64.to_le_bytes());
    bytes.extend_from_slice(&45u16.to_le_bytes());
    bytes.extend_from_slice(&45u16.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&1u64.to_le_bytes());
    bytes.extend_from_slice(&1u64.to_le_bytes());
    bytes.extend_from_slice(&(directory_size as u64).to_le_bytes());
    bytes.extend_from_slice(&(directory_offset as u64).to_le_bytes());

    bytes.extend_from_slice(&0x0706_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&0u32.to_le_bytes());
    bytes.extend_from_slice(&(zip64_offset as u64).to_le_bytes());
    bytes.extend_from_slice(&1u32.to_le_bytes());

    bytes.extend_from_slice(&0x0605_4B50u32.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());
    bytes.extend_from_slice(&0xFFFFu16.to_le_bytes());
    bytes.extend_from_slice(&0xFFFFu16.to_le_bytes());
    bytes.extend_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
    bytes.extend_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
    bytes.extend_from_slice(&0u16.to_le_bytes());

    let folder = tempfile::tempdir().expect("a temporary folder");
    let path = archive_file(&folder, "zip64.zip");
    std::fs::write(&path, &bytes).expect("the fixture bytes");

    let mut archive = open(&path, OpenOptions::default()).expect("an archive");
    assert_eq!(archive.entries().len(), 1);
    assert_eq!(archive.entries()[0].name, "big.bin");
    assert_eq!(archive.entries()[0].size, body.len() as u64);
    assert_eq!(archive.entries()[0].crc32, crc);

    let mut out = Vec::new();
    archive.extract(0, &mut out).expect("the member");
    assert_eq!(out, body);
}

#[test]
fn a_member_that_declares_more_than_four_gigabytes_gets_a_zip64_header() {
    let folder = tempfile::tempdir().expect("a temporary folder");
    let path = archive_file(&folder, "archive.zip");

    let mut writer = create(Format::Zip, &path, options(Method::Deflate, Encryption::None, None))
        .expect("a writer");

    let body = b"the source lies about its size, which is what a pipe does".to_vec();

    // A declared size past 4 GiB is what makes the writer reserve the Zip64 layout; the member
    // itself stays small, so the header that is patched afterwards has to stay the same length.
    writer
        .add_file(
            "piped.bin",
            &mut Cursor::new(body.clone()),
            5 * 1024 * 1024 * 1024,
            None,
        )
        .expect("a member");
    writer.finish().expect("the end of the archive");

    let mut archive = open(&path, OpenOptions::default()).expect("an archive");
    assert_eq!(archive.entries()[0].size, body.len() as u64);

    let mut out = Vec::new();
    archive.extract(0, &mut out).expect("the member");
    assert_eq!(out, body);
}

#[test]
fn a_damaged_member_crc_is_reported() {
    let folder = tempfile::tempdir().expect("a temporary folder");
    let path = archive_file(&folder, "archive.zip");

    build(&path, options(Method::Store, Encryption::None, None));

    // One byte of the first member's data is enough; the directory still points at it, so the CRC
    // is the only thing that can notice.
    let mut bytes = std::fs::read(&path).expect("the archive bytes");
    let name_length = u16::from_le_bytes([bytes[26], bytes[27]]) as usize;
    let extra_length = u16::from_le_bytes([bytes[28], bytes[29]]) as usize;
    let data = 30 + name_length + extra_length;
    bytes[data] ^= 0xFF;
    std::fs::write(&path, &bytes).expect("the damaged archive");

    let mut archive = open(&path, OpenOptions::default()).expect("an archive");
    let error = archive.extract(0, &mut Vec::new()).expect_err("a damaged member");
    assert!(matches!(error, Error::Damaged(_)), "expected damage, got {error}");
}
