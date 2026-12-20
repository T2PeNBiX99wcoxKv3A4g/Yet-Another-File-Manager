//! TAR and the streams it travels in: what goes in has to come back, byte for byte.

use std::io::{Read, Write};
use std::path::Path;

use yafm_archive::{
    create, open, Archive, ArchiveWriter, CreateOptions, Encryption, Entry, Error, Format,
    OpenOptions,
};

/// A writer for `format`, with the options a new archive gets from the window.
fn build(path: &Path, format: Format) -> Box<dyn ArchiveWriter> {
    create(format, path, CreateOptions::default()).expect("a writer")
}

/// Adds a member held entirely in memory, which every fixture here is.
fn add(writer: &mut Box<dyn ArchiveWriter>, name: &str, bytes: &[u8]) {
    let mut source = bytes;
    writer
        .add_file(name, &mut source, bytes.len() as u64, Some(1_700_000_000_000))
        .expect("a member");
}

fn names(entries: &[Entry]) -> Vec<String> {
    entries.iter().map(|entry| entry.name.clone()).collect()
}

fn contents(archive: &mut Box<dyn Archive>, name: &str) -> Vec<u8> {
    let index = archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("{name} is missing from {:?}", names(archive.entries())));
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("the member");
    bytes
}

#[test]
fn stream_formats_refuse_encryption_options() {
    let folder = tempfile::tempdir().expect("a folder");

    for (name, format) in [
        ("plain.tar", Format::Tar),
        ("stream.tar.gz", Format::Gzip),
        ("stream.tar.bz2", Format::Bzip2),
        ("stream.tar.xz", Format::Xz),
        ("stream.tar.zst", Format::Zstd),
    ] {
        for (prefix, encryption, password) in [
            ("password", Encryption::None, Some("secret")),
            ("encrypted", Encryption::Aes256, Some("secret")),
        ] {
            let path = folder.path().join(format!("{prefix}-{name}"));
            let options = CreateOptions {
                encryption,
                password: password.map(str::to_string),
                ..CreateOptions::default()
            };

            match create(format.clone(), &path, options) {
                Err(Error::Unsupported(_)) => {}
                Err(other) => panic!("expected Unsupported for {prefix}-{name}, got {other:?}"),
                Ok(_) => panic!("{prefix}-{name} accepted encryption options"),
            }

            assert!(!path.exists(), "{prefix}-{name} was created");
        }
    }
}

#[test]
fn a_tar_round_trips_folders_empty_files_and_long_names() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("archive.tar");

    let deep = "a-directory-name-that-is-long-enough-to-need-the-prefix-field";
    let long = format!("{deep}/{deep}/file.txt");
    let huge = format!("{}/{}", "deep".repeat(10), "x".repeat(120));
    let utf8 = "docs/naive-日本語.txt";

    let mut writer = build(&path, Format::Tar);
    writer.add_directory("docs").expect("a folder");
    writer.add_directory("docs/nested/deeper").expect("a folder");
    add(&mut writer, "docs/readme.txt", b"hello world\n");
    add(&mut writer, "docs/nested/empty.bin", b"");
    add(&mut writer, utf8, "naive-日本語".as_bytes());
    add(&mut writer, &long, b"a long name payload");
    add(&mut writer, &huge, b"a name that needs a pax record");
    writer.finish().expect("the end of the archive");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(archive.format(), Format::Tar);
    assert_eq!(
        names(archive.entries()),
        [
            "docs/",
            "docs/nested/deeper/",
            "docs/readme.txt",
            "docs/nested/empty.bin",
            utf8,
            long.as_str(),
            huge.as_str(),
        ]
    );

    let readme = archive
        .entries()
        .iter()
        .find(|entry| entry.name == "docs/readme.txt")
        .expect("the readme");
    assert!(!readme.is_directory);
    assert_eq!(readme.size, 12);
    assert_eq!(readme.modified, Some(1_700_000_000_000));
    assert_eq!(contents(&mut archive, "docs/readme.txt"), b"hello world\n");
    assert_eq!(contents(&mut archive, "docs/nested/empty.bin"), b"");
    assert_eq!(contents(&mut archive, utf8), "naive-日本語".as_bytes());
    assert_eq!(contents(&mut archive, &long), b"a long name payload");
    assert_eq!(
        contents(&mut archive, &huge),
        b"a name that needs a pax record"
    );

    let directory = archive
        .entries()
        .iter()
        .find(|entry| entry.name == "docs/")
        .expect("the folder");
    assert!(directory.is_directory);
    assert_eq!(directory.size, 0);
}

#[test]
fn a_symlink_keeps_its_link_type() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("links.tar");
    let mut bytes = Vec::new();
    bytes.extend(header("target.txt", b'0', 5, 0o644, ""));
    bytes.extend(b"hello");
    bytes.extend(vec![0u8; 512 - 5]);
    bytes.extend(header("link.txt", b'2', 0, 0o777, "target.txt"));
    bytes.extend(vec![0u8; 1024]);
    std::fs::write(&path, &bytes).expect("the fixture");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["target.txt", "link.txt"]);

    let link = &archive.entries()[1];
    assert!(!link.is_directory);
    assert_eq!(link.size, 0);
    assert_eq!(link.attributes & 0o170000, 0o120000);
    assert_eq!(contents(&mut archive, "link.txt"), b"");
    assert_eq!(contents(&mut archive, "target.txt"), b"hello");
}

#[test]
fn every_stream_format_round_trips_a_tar() {
    for format in [Format::Gzip, Format::Bzip2, Format::Xz, Format::Zstd] {
        let folder = tempfile::tempdir().expect("a folder");
        let name = format!("archive{}", format.extension());
        let path = folder.path().join(name);

        let mut writer = build(&path, format.clone());
        writer.add_directory("one").expect("a folder");
        add(&mut writer, "one/first.txt", b"the first member");
        add(&mut writer, "one/second.bin", &[0u8, 1, 2, 3, 4, 5]);
        writer.finish().expect("the end of the archive");

        let mut archive = open(&path, OpenOptions::default()).expect("the archive");
        assert_eq!(archive.format(), format);
        assert_eq!(
            names(archive.entries()),
            ["one/", "one/first.txt", "one/second.bin"],
            "{format:?}"
        );
        assert_eq!(contents(&mut archive, "one/first.txt"), b"the first member");
        assert_eq!(
            contents(&mut archive, "one/second.bin"),
            [0u8, 1, 2, 3, 4, 5]
        );
        // Going back to an earlier member reopens the stream at its start.
        assert_eq!(contents(&mut archive, "one/first.txt"), b"the first member");
    }
}

#[test]
fn a_gzip_of_plain_text_opens_as_one_member() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("notes.txt.gz");
    let text = b"just some notes\n";

    let file = std::fs::File::create(&path).expect("the fixture");
    let mut encoder = flate2::write::GzEncoder::new(file, flate2::Compression::default());
    encoder.write_all(text).expect("the payload");
    encoder.finish().expect("the end of the stream");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(archive.format(), Format::Gzip);
    assert_eq!(names(archive.entries()), ["notes.txt"]);

    let entry = &archive.entries()[0];
    assert!(!entry.is_directory);
    assert_eq!(entry.size, text.len() as u64);
    assert_eq!(contents(&mut archive, "notes.txt"), text);
}

#[test]
fn a_gzip_whose_header_names_the_file_reads_the_same() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("renamed.log.gz");
    let text = b"a line\nanother line\n";

    let file = std::fs::File::create(&path).expect("the fixture");
    let mut encoder = flate2::GzBuilder::new()
        .filename("original.log")
        .comment("written by another tool")
        .write(file, flate2::Compression::default());
    encoder.write_all(text).expect("the payload");
    encoder.finish().expect("the end of the stream");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["renamed.log"]);
    assert_eq!(contents(&mut archive, "renamed.log"), text);
}

#[test]
fn a_gzip_header_with_every_optional_field_reads_the_same() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("fields.txt.gz");
    let text = b"all four fields\n";

    let mut stream = vec![0x1F, 0x8B, 8, 0x04 | 0x08 | 0x10 | 0x02, 0, 0, 0, 0, 0, 0xFF];
    stream.extend([4, 0]); // an extra field of four bytes
    stream.extend(b"AB\x01\x02");
    stream.extend(b"original.txt\0"); // the name
    stream.extend(b"a comment\0"); // the comment
    let header_crc = crc32fast::hash(&stream) as u16; // and the header's own checksum
    stream.extend(header_crc.to_le_bytes());

    let mut encoder = flate2::write::DeflateEncoder::new(Vec::new(), flate2::Compression::default());
    encoder.write_all(text).expect("the payload");
    stream.extend(encoder.finish().expect("the deflate body"));
    stream.extend(crc32fast::hash(text).to_le_bytes());
    stream.extend((text.len() as u32).to_le_bytes());
    std::fs::write(&path, &stream).expect("the fixture");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["fields.txt"]);
    assert_eq!(contents(&mut archive, "fields.txt"), text);
}

#[test]
fn a_gzip_of_several_members_reads_all_of_them() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("joined.txt.gz");

    let mut whole = Vec::new();
    for part in [b"first half, ".as_slice(), b"second half"] {
        let mut encoder =
            flate2::write::GzEncoder::new(Vec::new(), flate2::Compression::default());
        encoder.write_all(part).expect("a member");
        whole.extend(encoder.finish().expect("the end of a member"));
    }
    std::fs::write(&path, &whole).expect("the fixture");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["joined.txt"]);
    assert_eq!(contents(&mut archive, "joined.txt"), b"first half, second half");
}

#[test]
fn a_lzma_stream_of_plain_text_opens_as_one_member() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("notes.txt.lzma");
    let text = b"lzma holds text too\n";

    let mut file = std::fs::File::create(&path).expect("the fixture");
    file.write_all(&yafm_archive::codec::lzma::properties(6))
        .expect("the properties");
    // An unknown size says the stream ends at its own end marker.
    file.write_all(&u64::MAX.to_le_bytes())
        .expect("the size field");
    let mut encoder =
        yafm_archive::codec::lzma::encoder(6, Box::new(file)).expect("an encoder");
    encoder.write_all(text).expect("the payload");
    drop(encoder);

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["notes.txt"]);
    assert_eq!(contents(&mut archive, "notes.txt"), text);
}

#[test]
fn a_pax_path_record_beats_the_ustar_name() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("pax.tar");
    let record = record("path", "the/real/name.txt");

    let mut bytes = Vec::new();
    bytes.extend(header("PaxHeaders/x", b'x', record.len() as u64, 0o644, ""));
    bytes.extend(&record);
    bytes.extend(vec![0u8; pad(record.len())]);
    bytes.extend(header("placeholder.txt", b'0', 1, 0o644, ""));
    bytes.extend(b"x");
    bytes.extend(vec![0u8; 511]);
    bytes.extend(vec![0u8; 1024]);
    std::fs::write(&path, &bytes).expect("the fixture");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["the/real/name.txt"]);
    assert_eq!(archive.entries()[0].size, 1);
    assert_eq!(contents(&mut archive, "the/real/name.txt"), b"x");
}

#[test]
fn a_pax_size_record_beats_the_ustar_size() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("pax-size.tar");
    let mut pax = Vec::new();
    pax.extend(record("size", "11"));
    pax.extend(record("path", "grown.txt"));

    let mut bytes = Vec::new();
    bytes.extend(header("PaxHeaders/x", b'x', pax.len() as u64, 0o644, ""));
    bytes.extend(&pax);
    bytes.extend(vec![0u8; pad(pax.len())]);
    // The header still carries the small legacy size; the record is what the data block uses.
    bytes.extend(header("grown.txt", b'0', 0, 0o644, ""));
    bytes.extend(b"eleven byte");
    bytes.extend(vec![0u8; 512 - 11]);
    bytes.extend(vec![0u8; 1024]);
    std::fs::write(&path, &bytes).expect("the fixture");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["grown.txt"]);
    assert_eq!(archive.entries()[0].size, 11);
    assert_eq!(contents(&mut archive, "grown.txt"), b"eleven byte");
}

#[test]
fn extract_range_returns_the_exact_slice() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("slice.tar");
    let payload = b"0123456789abcdefghij";

    let mut writer = build(&path, Format::Tar);
    add(&mut writer, "small.txt", payload);
    writer.add_directory("later").expect("a folder");
    writer.finish().expect("the end of the archive");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    let mut slice = Vec::new();
    archive
        .extract_range(0, 5, 7, &mut slice)
        .expect("a range of the member");
    assert_eq!(slice, &payload[5..12]);

    // A range that runs past the end stops at the end, and one that starts past it is empty.
    let mut tail = Vec::new();
    archive
        .extract_range(0, 17, 64, &mut tail)
        .expect("the tail of the member");
    assert_eq!(tail, &payload[17..]);

    let mut beyond = Vec::new();
    archive
        .extract_range(0, 100, 4, &mut beyond)
        .expect("a range past the member");
    assert!(beyond.is_empty());

    // A compressed tar has no random read to offer.
    let streamed = folder.path().join("slice.tar.gz");
    let mut writer = build(&streamed, Format::Gzip);
    add(&mut writer, "small.txt", payload);
    writer.finish().expect("the end of the archive");
    let mut archive = open(&streamed, OpenOptions::default()).expect("the archive");
    match archive.extract_range(0, 5, 7, &mut slice) {
        Err(Error::Unsupported(_)) => {}
        other => panic!("expected Unsupported, got {other:?}"),
    }
}

#[test]
fn a_bad_checksum_is_damaged() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("broken.tar");
    let mut bytes = header("notes.txt", b'0', 5, 0o644, "").to_vec();
    bytes[100] = b'7'; // the mode no longer matches the checksum the header carries
    bytes.extend(b"hello");
    bytes.extend(vec![0u8; 512 - 5]);
    bytes.extend(vec![0u8; 1024]);
    std::fs::write(&path, &bytes).expect("the fixture");

    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected Damaged, got {other}"),
        Ok(_) => panic!("expected Damaged, got an archive"),
    }
}

#[test]
fn a_sparse_member_is_listed_but_never_guessed_at() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("sparse.tar");
    // The old GNU sparse flag: the header's size is the bytes on disk, not the file's length.
    let mut bytes = Vec::new();
    bytes.extend(header("sparse.bin", b'S', 512, 0o644, ""));
    bytes.extend(vec![0u8; 512]);
    bytes.extend(header("after.txt", b'0', 2, 0o644, ""));
    bytes.extend(b"ok");
    bytes.extend(vec![0u8; 510]);
    bytes.extend(vec![0u8; 1024]);
    std::fs::write(&path, &bytes).expect("the fixture");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["sparse.bin", "after.txt"]);
    let mut out = Vec::new();
    match archive.extract(0, &mut out) {
        Err(Error::Unsupported(_)) => {}
        other => panic!("expected Unsupported, got {other:?}"),
    }
    // The walk stayed in step past the sparse member.
    assert_eq!(contents(&mut archive, "after.txt"), b"ok");
}

#[test]
fn a_compress_stream_decodes_its_lzw_codes() {
    let folder = tempfile::tempdir().expect("a folder");
    let path = folder.path().join("greeting.txt.Z");
    let text = b"hello world";

    let mut bytes = vec![0x1F, 0x9D, 0x90]; // compress, sixteen-bit codes at most, blocks marked
    bytes.extend([9, 0, 0]); // the first block says its codes are nine bits wide
    bytes.extend(pack(&text.iter().map(|&byte| u16::from(byte)).collect::<Vec<_>>(), 9));
    std::fs::write(&path, &bytes).expect("the fixture");

    let mut archive = open(&path, OpenOptions::default()).expect("the archive");
    assert_eq!(names(archive.entries()), ["greeting.txt"]);
    assert_eq!(contents(&mut archive, "greeting.txt"), text);

    // The codec is the door as well, without the tar reader in the way.
    let mut decoded = Vec::new();
    let mut file = std::fs::File::open(&path).expect("the fixture");
    file.read_to_end(&mut decoded).expect("the fixture bytes");
    let mut reader = yafm_archive::codec::z::decoder(Box::new(std::io::Cursor::new(decoded)), None)
        .expect("the decoder");
    let mut out = Vec::new();
    reader.read_to_end(&mut out).expect("the payload");
    assert_eq!(out, text);
}

/// Packs codes the way `compress` does: most significant bit first, nine at a time.
fn pack(codes: &[u16], width: u8) -> Vec<u8> {
    let mut out = Vec::new();
    let mut buffer = 0u32;
    let mut held = 0u8;
    for &code in codes {
        buffer = (buffer << width) | u32::from(code);
        held += width;
        while held >= 8 {
            held -= 8;
            out.push(((buffer >> held) & 0xFF) as u8);
        }
        buffer &= (1 << held) - 1;
    }
    if held > 0 {
        out.push(((buffer << (8 - held)) & 0xFF) as u8);
    }
    out
}

/// A ustar header, checksum and all, so a fixture can hold what the writer never writes.
fn header(name: &str, flag: u8, size: u64, mode: u32, link: &str) -> [u8; 512] {
    let mut block = [0u8; 512];
    block[..name.len()].copy_from_slice(name.as_bytes());
    block[100..108].copy_from_slice(octal(u64::from(mode), 7).as_bytes());
    block[108..116].copy_from_slice(octal(0, 7).as_bytes());
    block[116..124].copy_from_slice(octal(0, 7).as_bytes());
    block[124..136].copy_from_slice(octal(size, 11).as_bytes());
    block[136..148].copy_from_slice(octal(1_700_000_000, 11).as_bytes());
    block[148..156].fill(b' ');
    block[156] = flag;
    block[157..157 + link.len()].copy_from_slice(link.as_bytes());
    block[257..263].copy_from_slice(b"ustar\0");
    block[263..265].copy_from_slice(b"00");

    let sum: u32 = block.iter().map(|&byte| u32::from(byte)).sum();
    block[148..156].copy_from_slice(format!("{sum:06o}\0 ").as_bytes());
    block
}

fn octal(value: u64, digits: usize) -> String {
    format!("{value:0digits$o}\0")
}

/// The padding a member of `size` bytes needs to fill its last block.
fn pad(size: usize) -> usize {
    (512 - size % 512) % 512
}

/// A PAX record: its own length in bytes, then `key=value` and a newline.
fn record(key: &str, value: &str) -> Vec<u8> {
    let body = format!(" {key}={value}\n");
    let mut length = body.len() + 1;
    loop {
        let total = length.to_string().len() + body.len();
        if total == length {
            break;
        }
        length = total;
    }
    let mut out = length.to_string().into_bytes();
    out.extend_from_slice(body.as_bytes());
    out
}
