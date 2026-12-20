//! ZIP: every method and both protections, written by this crate and read back by it.

use std::io::Cursor;
use std::path::Path;

use yafm_archive::{
    create, open, probe_encryption, CreateOptions, Encryption, Error, Format, Method, OpenOptions,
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
        encrypt_header: false,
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

/// A spanned set as a writer lays one out: the spanning marker opens part 1, the members follow one
/// after another, and the central directory closes the last part.
///
/// The cuts are placed so the fixture proves what it is meant to: one falls inside the first
/// member's data, and one inside the central directory.
struct Spanned {
    /// The set's parts, in order.
    parts: Vec<Vec<u8>>,
    /// The members the fixture holds, in the order the directory lists them.
    members: Vec<(&'static str, Vec<u8>)>,
    /// Where each member's local header sits in the whole set.
    locals: Vec<usize>,
    /// Where the central directory starts, and where each part starts.
    directory: usize,
    starts: Vec<usize>,
}

impl Spanned {
    /// Writes the parts under `name.001`, `name.002`, ... and hands back their paths.
    fn write(&self, folder: &tempfile::TempDir, stem: &str) -> Vec<std::path::PathBuf> {
        self.parts
            .iter()
            .enumerate()
            .map(|(index, bytes)| {
                let path = folder.path().join(format!("{stem}.{:03}", index + 1));
                std::fs::write(&path, bytes).expect("a part");
                path
            })
            .collect()
    }
}

fn spanned_set(zip64: bool) -> Spanned {
    let members: Vec<(&'static str, Vec<u8>)> = vec![
        (
            "first.bin",
            (0..300u32).map(|index| (index % 251) as u8).collect(),
        ),
        ("nested/second.txt", b"the second member\n".to_vec()),
        (
            "third.txt",
            b"the third member, on the disk the directory closes\n".to_vec(),
        ),
    ];

    let mut bytes = Vec::new();

    // The spanning marker a writer puts in front of the first disk's first member.
    bytes.extend_from_slice(&0x0807_4B50u32.to_le_bytes());

    let mut locals = Vec::new();

    for (name, data) in &members {
        locals.push(bytes.len());

        bytes.extend_from_slice(&0x0403_4B50u32.to_le_bytes());
        bytes.extend_from_slice(&20u16.to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
        bytes.extend_from_slice(&0x5A21u16.to_le_bytes());
        bytes.extend_from_slice(&0x5A21u16.to_le_bytes());
        bytes.extend_from_slice(&crc32fast::hash(data).to_le_bytes());
        bytes.extend_from_slice(&(data.len() as u32).to_le_bytes());
        bytes.extend_from_slice(&(data.len() as u32).to_le_bytes());
        bytes.extend_from_slice(&(name.len() as u16).to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
        bytes.extend_from_slice(name.as_bytes());
        bytes.extend_from_slice(data);
    }

    let body = bytes.len();

    // Two cuts: one inside the first member's data, one ten bytes into the directory, which is what
    // a set filled disk by disk looks like.
    let cuts = [60usize, body + 10];
    let starts = {
        let mut starts = vec![0usize];
        starts.extend(cuts);
        starts
    };

    let disk_of = |position: usize| cuts.iter().filter(|cut| **cut <= position).count();

    let directory = bytes.len();
    let directory_disk = disk_of(directory);

    for ((name, data), local) in members.iter().zip(&locals) {
        let disk = disk_of(*local);
        let offset = *local - starts[disk];

        bytes.extend_from_slice(&0x0201_4B50u32.to_le_bytes());
        bytes.extend_from_slice(&(20u16 | (3 << 8)).to_le_bytes());
        bytes.extend_from_slice(&20u16.to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
        bytes.extend_from_slice(&0x5A21u16.to_le_bytes());
        bytes.extend_from_slice(&0x5A21u16.to_le_bytes());
        bytes.extend_from_slice(&crc32fast::hash(data).to_le_bytes());
        bytes.extend_from_slice(&(data.len() as u32).to_le_bytes());
        bytes.extend_from_slice(&(data.len() as u32).to_le_bytes());
        bytes.extend_from_slice(&(name.len() as u16).to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
        bytes.extend_from_slice(&(disk as u16).to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
        bytes.extend_from_slice(&(0o100644u32 << 16).to_le_bytes());
        bytes.extend_from_slice(&(offset as u32).to_le_bytes());
        bytes.extend_from_slice(name.as_bytes());
    }

    let directory_size = bytes.len() - directory;
    let directory_offset = directory - starts[directory_disk];
    let last_disk = cuts.len();

    if zip64 {
        // The Zip64 end record, in the last part, with a locator that stores its position relative
        // to that part, the way a spanned writer does.
        let at = bytes.len();
        let from_last = at - starts[last_disk];

        bytes.extend_from_slice(&0x0606_4B50u32.to_le_bytes());
        bytes.extend_from_slice(&44u64.to_le_bytes());
        bytes.extend_from_slice(&45u16.to_le_bytes());
        bytes.extend_from_slice(&45u16.to_le_bytes());
        bytes.extend_from_slice(&(last_disk as u32).to_le_bytes());
        bytes.extend_from_slice(&(directory_disk as u32).to_le_bytes());
        bytes.extend_from_slice(&(members.len() as u64).to_le_bytes());
        bytes.extend_from_slice(&(members.len() as u64).to_le_bytes());
        bytes.extend_from_slice(&(directory_size as u64).to_le_bytes());
        bytes.extend_from_slice(&(directory_offset as u64).to_le_bytes());

        bytes.extend_from_slice(&0x0706_4B50u32.to_le_bytes());
        bytes.extend_from_slice(&(last_disk as u32).to_le_bytes());
        bytes.extend_from_slice(&(from_last as u64).to_le_bytes());
        bytes.extend_from_slice(&((last_disk + 1) as u32).to_le_bytes());

        // The end record itself saturates the count and the directory fields, as Zip64 requires.
        bytes.extend_from_slice(&0x0605_4B50u32.to_le_bytes());
        bytes.extend_from_slice(&(last_disk as u16).to_le_bytes());
        bytes.extend_from_slice(&(directory_disk as u16).to_le_bytes());
        bytes.extend_from_slice(&0xFFFFu16.to_le_bytes());
        bytes.extend_from_slice(&0xFFFFu16.to_le_bytes());
        bytes.extend_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
        bytes.extend_from_slice(&0xFFFF_FFFFu32.to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
    } else {
        bytes.extend_from_slice(&0x0605_4B50u32.to_le_bytes());
        bytes.extend_from_slice(&(last_disk as u16).to_le_bytes());
        bytes.extend_from_slice(&(directory_disk as u16).to_le_bytes());
        bytes.extend_from_slice(&(members.len() as u16).to_le_bytes());
        bytes.extend_from_slice(&(members.len() as u16).to_le_bytes());
        bytes.extend_from_slice(&(directory_size as u32).to_le_bytes());
        bytes.extend_from_slice(&(directory_offset as u32).to_le_bytes());
        bytes.extend_from_slice(&0u16.to_le_bytes());
    }

    let total = bytes.len();
    let mut parts = Vec::new();
    let mut from = 0;

    for to in cuts.iter().copied().chain(std::iter::once(total)) {
        parts.push(bytes[from..to].to_vec());
        from = to;
    }

    Spanned {
        parts,
        members,
        locals,
        directory,
        starts,
    }
}

fn check_spanned(fixture: &Spanned, archive: &mut dyn yafm_archive::Archive) {
    let names: Vec<String> = fixture
        .members
        .iter()
        .map(|(name, _)| (*name).to_string())
        .collect();

    assert_eq!(names_of(archive), names);

    for (index, (name, data)) in fixture.members.iter().enumerate() {
        assert_eq!(archive.entries()[index].size, data.len() as u64, "{name} size");

        let mut out = Vec::new();
        archive
            .extract(index, &mut out)
            .unwrap_or_else(|error| panic!("{name}: {error}"));
        assert_eq!(&out, data, "{name} bytes");
    }

    // A slice of a member reads the same bytes the whole member holds, across a part boundary.
    let mut slice = Vec::new();
    archive
        .extract_range(0, 100, 16, &mut slice)
        .expect("a slice of the first member");
    assert_eq!(slice, fixture.members[0].1[100..116]);

    let mut whole = Vec::new();
    archive.extract(1, &mut whole).expect("the second member");
    assert_eq!(whole, fixture.members[1].1);
}

fn read_spanned(fixture: &Spanned, path: &Path) {
    let mut archive = open(path, OpenOptions::default()).expect("a spanned archive");
    check_spanned(fixture, archive.as_mut());
}

#[test]
fn a_spanned_set_lists_and_extracts_every_member() {
    let fixture = spanned_set(false);

    // The fixture has to prove what it is meant to: the first member's data really straddles the
    // first cut, and the directory really starts in one part and ends in another.
    assert!(fixture.locals[0] < fixture.starts[1], "the first member must start in part 1");
    assert!(fixture.locals[1] > fixture.starts[1], "the second member must start in part 2");
    assert!(fixture.directory < fixture.starts[2], "the directory must start in part 2");
    assert!(
        fixture.directory + 46 > fixture.starts[2],
        "the directory must run past the start of part 3"
    );

    let folder = tempfile::tempdir().expect("a temporary folder");
    let parts = fixture.write(&folder, "set.zip");

    // The first part names the whole set, which is the part a user opens.
    read_spanned(&fixture, &parts[0]);

    // The ZIP reader also takes a set by its last part and walks back to the first. The app opens
    // part 1, because naming a format needs the start of the archive, but nothing below that does.
    let mut by_last = yafm_archive::container::zip::open(&parts[2], OpenOptions::default())
        .expect("a set opened by its last part");
    check_spanned(&fixture, by_last.as_mut());
}

#[test]
fn a_spanned_set_whose_end_record_is_zip64_reads_the_last_part() {
    let fixture = spanned_set(true);

    let folder = tempfile::tempdir().expect("a temporary folder");
    let parts = fixture.write(&folder, "zip64set.zip");

    read_spanned(&fixture, &parts[0]);
}

#[test]
fn a_zip_cut_by_bytes_asks_for_its_parts_to_be_joined() {
    let folder = tempfile::tempdir().expect("a temporary folder");
    let whole = archive_file(&folder, "cut.zip");

    build(&whole, options(Method::Deflate, Encryption::None, None));

    // A set this app cut is a plain slice of the finished archive: no spanning marker, and the end
    // record's offsets are relative to the whole file.
    let bytes = std::fs::read(&whole).expect("the archive bytes");
    let half = bytes.len() / 2;
    let first = folder.path().join("cut.zip.001");

    std::fs::write(&first, &bytes[..half]).expect("the first part");
    std::fs::write(folder.path().join("cut.zip.002"), &bytes[half..]).expect("the second part");
    std::fs::remove_file(&whole).expect("the archive itself is gone");

    let error = open_error(&first);

    assert!(
        matches!(error, Error::Unsupported(_)),
        "expected the join hint, got {error}"
    );
    assert!(error.to_string().contains("join"), "{error}");

    // Joining the parts gives back the archive it was cut from, which is what the caller does.
    let joined = archive_file(&folder, "joined.zip");
    std::fs::write(&joined, &bytes).expect("the joined archive");

    let mut archive = open(&joined, OpenOptions::default()).expect("the joined archive");
    assert_eq!(names_of(archive.as_ref()), expected_names());

    let mut out = Vec::new();
    archive.extract(1, &mut out).expect("a member of the joined archive");
    assert_eq!(out, members()[1].bytes);
}

/// The volumes 7-Zip 26.06 made with `7z a -mx0 -v1k out.zip big.bin`, where `big.bin` is 1100
/// bytes of noise. 7-Zip's ZIP volumes are a plain cut of one archive — no spanning marker, and the
/// end record's directory offset counts from the start of the whole file — so they are the case the
/// reader must not mistake for a spanned set.
const SEVEN_ZIP_VOLUME_1: &str = "UEsDBAoAAAAAAMRtjl0UBzrZTAQAAEwEAAAHAAAAYmlnLmJpbktjBPaVYuFo/0GZ6h+yAbBhsTgNPKj/d4JmKgQp6TIUi69U5B+CWzFonF9lsoTFplLmJbRnInyiZI1zLzfdPxYPhV9wXh2Q31UGpKBJmsT9oISxQ8R9rGgysX+SDiz6i11IVS0lVUg1VUVfYH7cWcrIdo+zK/xRkdj3Paye/dEpDBhCAESX2Eo7fO1+HkvpVle0ypidRmBh98RULReblld0NVRmmViGMJ1Ed68O0nKMDudU6TM4jMW44Ql/QqozoOWWCun3grz+Lpn6Wc+wUiRSyB8wRqwkO6mOrrdPB+7zEdfKeMiJlIsrVbuaPjP2B4/kLHqLA1k4cs9AadQEryerB0j35tpcyTOUBPHxifx1l6Yoa9pzZw1+kQb5SCu2JqaU7jfr/iG0h2NH9/5oR+jSytEu3ENMN586eVXUY4AH3d5KXZvFipmEc+N2LHAPFkoeJn5ZiEpjR7eYsYTM4CTiPxkfHelNDEA4qWhg1govKmMKtjwCrlWT5xbjLdkUuJO+k+1W7/hg0Ro9IN7iA3CtaYYhwSro4JHEizbTad9nJPHVoUId2DprquUixI12seSlNsRS8vZo1rNbkmPBjWc61vztDGEuj5BMthdFxRwDTdpSLjMbFTH6bMqPwUbWqR195+2RiKSCdqYzBTzfIxCXWESJbl4zHsHK86CXn85KdQz5x90ucsU10LeN6A/1Gkm5+GkCTDu+SsksxpUE6tfY6Y8v5VsyaOV+VJ2npjax1dhX3qdlRyjRO30UAqwvMObftf5/xTXtho+Dg/idFqOSevG8rAwwc6FnXareHmY5TyO3yPE3Mg+jaVcX4cQwNCTZgoi6c4PZrkFdGGeLD2gpSjTU5U6yWkfhGEO0GZHcNimFBJveftuf3hmv2hqnGFrv7peQW0/WJydA2VpAJJWwgOE+BQrMSstYNQc1AoAtOQDoxSr6TNvar91znqWAXrmD/lk4aRJPIqPLNyVIoCSnEp9aV15qtjQGZFYtWawm2NZNsQMn9dDtmaOHLhW1kQ64zIsFJgZaGEglMgW7Isn2pV9P+u8ggB3PbL6744ceUNJIdIwhILLP8pi7AsLKMXfakIm2ZpcemEttNrlHnzXABuIzc6081YStfwhWZX5bBDpH4VL+aOo7KdxBs+r4h1Ni+vvgl77JnbsFCeaPyDPNEjF+AL3iwp33+EnR+yKZtPe082qCem18fkOX+V8Dq2Gpc6C5eoeWgDhd6J51+KKZa1Xv2tTIS5jDAoJ6S8k+9EznKIiB4DlvHnMyJJHOBoWg/o0KE9GN4CcI9XgFHDRvH/RSjdAaF4sbgA==";
const SEVEN_ZIP_VOLUME_2: &str = "vGCVJgb0+/zZTDs04HtaR2B56sFqAj/DBZ18eLWG5wLukxQsSgEBAHwJQucz6hPXM4i6naBaFboh0iFoeINGU2U4RUxmLfxfd+pEYL9XjxqJpEQsy0lilH1aC3jfmIf5wu+B+6XGcQWLWya2FbX6ykJQSwECPwAKAAAAAADEbY5dFAc62UwEAABMBAAABwAkAAAAAAAAACAAAAAAAAAAYmlnLmJpbgoAIAAAAAAAAQAYAATjWGmOi90BAAAAAAAAAAAAAAAAAAAAAFBLBQYAAAAAAQABAFkAAABxBAAAAAA=";

#[test]
fn a_set_7zip_cut_by_bytes_is_not_read_as_a_spanned_one() {
    let first = base64_decode(SEVEN_ZIP_VOLUME_1);
    let second = base64_decode(SEVEN_ZIP_VOLUME_2);

    let folder = tempfile::tempdir().expect("a temporary folder");
    let part = folder.path().join("volumes.zip.001");
    std::fs::write(&part, &first).expect("the first volume");
    std::fs::write(folder.path().join("volumes.zip.002"), &second).expect("the second volume");

    // The volumes hold one continuous archive, so the reader must ask for them to be joined rather
    // than read half a container as if it were a spanned set.
    let error = open_error(&part);
    assert!(
        matches!(error, Error::Unsupported(_)),
        "expected the join hint, got {error}"
    );

    // Joined, they are the archive 7-Zip wrote.
    let mut joined = first.clone();
    joined.extend_from_slice(&second);

    let archive_path = archive_file(&folder, "volumes.zip");
    std::fs::write(&archive_path, &joined).expect("the joined archive");

    let mut archive = open(&archive_path, OpenOptions::default()).expect("the joined archive");
    assert_eq!(archive.entries().len(), 1);
    assert_eq!(archive.entries()[0].name, "big.bin");
    assert_eq!(archive.entries()[0].size, 1100);

    let mut out = Vec::new();
    archive.extract(0, &mut out).expect("the member");
    assert_eq!(out.len(), 1100);
}

/// The error opening `path`, which the caller expects to fail.
fn open_error(path: &Path) -> Error {
    match open(path, OpenOptions::default()) {
        Ok(_) => panic!("{} opened as an archive", path.display()),
        Err(error) => error,
    }
}

fn base64_decode(text: &str) -> Vec<u8> {
    const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

    let mut out = Vec::with_capacity(text.len() / 4 * 3);
    let mut block = [0u8; 4];
    let mut filled = 0;

    for byte in text.bytes() {
        if byte == b'=' {
            break;
        }

        let Some(value) = ALPHABET.iter().position(|candidate| *candidate == byte) else {
            continue;
        };

        block[filled] = value as u8;
        filled += 1;

        if filled == 4 {
            out.push((block[0] << 2) | (block[1] >> 4));
            out.push((block[1] << 4) | (block[2] >> 2));
            out.push((block[2] << 6) | block[3]);
            filled = 0;
        }
    }

    match filled {
        2 => out.push((block[0] << 2) | (block[1] >> 4)),
        3 => {
            out.push((block[0] << 2) | (block[1] >> 4));
            out.push((block[1] << 4) | (block[2] >> 2));
        }
        _ => {}
    }

    out
}

#[test]
fn a_missing_part_of_a_set_is_reported() {
    let fixture = spanned_set(false);

    let folder = tempfile::tempdir().expect("a temporary folder");
    let mut parts = fixture.write(&folder, "hole.zip");

    // The middle part is gone: reading what is left as the whole set would hide a member.
    std::fs::remove_file(&parts[1]).expect("the missing part");
    parts.remove(1);

    let error = open_error(&parts[0]);

    assert!(matches!(error, Error::Damaged(_)), "expected damage, got {error}");
    assert!(error.to_string().contains("hole.zip.002"), "{error}");
}

#[test]
fn a_single_archive_renamed_as_a_part_still_opens() {
    let folder = tempfile::tempdir().expect("a temporary folder");
    let path = folder.path().join("renamed.zip.001");

    build(&path, options(Method::Store, Encryption::None, None));

    // A lone part is a file, not a set: a complete archive renamed as one has to keep opening.
    let mut archive = open(&path, OpenOptions::default()).expect("a renamed archive");
    assert_eq!(names_of(archive.as_ref()), expected_names());

    let mut out = Vec::new();
    archive.extract(0, &mut out).expect("a member");
    assert_eq!(out, members()[0].bytes);
}

#[test]
fn probe_encryption_reads_only_the_zip_directory_flags() {
    let folder = tempfile::tempdir().expect("a temporary folder");

    let plain = archive_file(&folder, "plain.zip");
    build(&plain, options(Method::Deflate, Encryption::None, None));
    assert!(!probe_encryption(&plain, OpenOptions::default()).expect("a plain probe"));

    for (encryption, label) in [
        (Encryption::ZipCrypto, "zipcrypto"),
        (Encryption::Aes256, "aes-256"),
    ] {
        let encrypted = archive_file(&folder, &format!("{label}.zip"));
        build(&encrypted, options(Method::Deflate, encryption, Some("secret")));
        assert!(
            probe_encryption(&encrypted, OpenOptions::default()).expect("an encrypted probe"),
            "{label} flagged"
        );
    }
}

