//! The legacy containers: an installer, an ARJ archive, and the five disk images.
//!
//! Every fixture here is built byte by byte in this file, because none of these formats can be
//! produced by the tools this machine has, and none of the tests need a tool that may be missing.
//! Where another reader can check a layout it was used: 7-Zip reads all seven formats, and
//! `7z l` on these files names NSIS with the method each stream uses, ARJ with the member a
//! method-4 stream decodes to, and VHD with the disk's size — which is what pins the layouts below.
//!
//! * **NSIS** — a standalone archive: the 28-byte first header, then one stream holding the header
//!   block (flags, eight block headers, the script's instructions and its string table) and the
//!   members' length-prefixed bytes. The instructions are the index: an `EW_EXTRACTFILE` per
//!   member, the `SetFileAttributes` that follows it, and `FileOpen`/`FileClose` for an empty file.
//!   Variants cover an LZMA stream, a deflate one, a stored header block with one stored block per
//!   member, and the bzip2 shape NSIS writes but this reader refuses.
//! * **ARJ** — the main header, its extended-header terminator, then one local header, another
//!   terminator, the data, and the four-byte end-of-chain block. The method-4 member is a hand
//!   written bit stream (`A`, `B`, then a match that copies two bytes back and overlaps itself),
//!   which 7-Zip reads back as `ABABA`.
//! * **Disk images** — the smallest header each format allows whose block map still has something
//!   to resolve: a hole, a zeroed grain, a sector the bitmap says was never written.
//!
//! `tempfile` supplies the folder; nothing else is needed.

use std::io::Write;
use std::path::PathBuf;

use yafm_archive::{detect, open, probe_encryption, Archive, Error, Format, Method, OpenOptions};

// ---------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------

/// Writes `bytes` to a temporary file with `name` and returns the folder and path.
fn fixture(name: &str, bytes: &[u8]) -> (tempfile::TempDir, PathBuf) {
    let directory = tempfile::tempdir().expect("a temporary folder");
    let path = directory.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (directory, path)
}

fn open_archive(name: &str, bytes: &[u8]) -> (tempfile::TempDir, Box<dyn Archive>) {
    let (directory, path) = fixture(name, bytes);
    let archive = open(&path, OpenOptions::default()).expect("an archive");
    (directory, archive)
}

fn extract(archive: &mut Box<dyn Archive>, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("the member");
    bytes
}

fn extract_range(archive: &mut Box<dyn Archive>, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("the range");
    bytes
}

/// The CRC-32 every one of these formats uses (the reflected 0xEDB88320 polynomial).
struct Crc32(u32);

impl Crc32 {
    fn new() -> Self {
        Self(0xFFFF_FFFF)
    }

    fn update(&mut self, bytes: &[u8]) {
        for byte in bytes {
            self.0 ^= u32::from(*byte);
            for _ in 0..8 {
                let carry = self.0 & 1 != 0;
                self.0 >>= 1;
                if carry {
                    self.0 ^= 0xEDB8_8320;
                }
            }
        }
    }

    fn value(self) -> u32 {
        !self.0
    }
}

fn crc32(bytes: &[u8]) -> u32 {
    let mut crc = Crc32::new();
    crc.update(bytes);
    crc.value()
}

fn push_u16(out: &mut Vec<u8>, value: u16) {
    out.extend_from_slice(&value.to_le_bytes());
}

fn push_u32(out: &mut Vec<u8>, value: u32) {
    out.extend_from_slice(&value.to_le_bytes());
}

fn push_u32_be(out: &mut Vec<u8>, value: u32) {
    out.extend_from_slice(&value.to_be_bytes());
}

fn push_u64_be(out: &mut Vec<u8>, value: u64) {
    out.extend_from_slice(&value.to_be_bytes());
}

/// A writer that collects the bytes an encoder produces, so a fixture can be compressed with the
/// same codec the reader will use.
#[derive(Clone)]
struct Shared(std::sync::Arc<std::sync::Mutex<Vec<u8>>>);

impl Shared {
    fn new() -> Self {
        Self(std::sync::Arc::new(std::sync::Mutex::new(Vec::new())))
    }

    fn taken(&self) -> Vec<u8> {
        self.0.lock().expect("the buffer").clone()
    }
}

impl Write for Shared {
    fn write(&mut self, bytes: &[u8]) -> std::io::Result<usize> {
        self.0.lock().expect("the buffer").extend_from_slice(bytes);
        Ok(bytes.len())
    }

    fn flush(&mut self) -> std::io::Result<()> {
        Ok(())
    }
}

/// Base64, for the one format that keeps its chunk table in a property list.
fn base64(bytes: &[u8]) -> String {
    const DIGITS: &[u8] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::new();
    for chunk in bytes.chunks(3) {
        let a = u32::from(chunk[0]);
        let b = u32::from(*chunk.get(1).unwrap_or(&0));
        let c = u32::from(*chunk.get(2).unwrap_or(&0));
        let value = (a << 16) | (b << 8) | c;
        out.push(char::from(DIGITS[(value >> 18) as usize & 63]));
        out.push(char::from(DIGITS[(value >> 12) as usize & 63]));
        out.push(if chunk.len() > 1 {
            char::from(DIGITS[(value >> 6) as usize & 63])
        } else {
            '='
        });
        out.push(if chunk.len() > 2 {
            char::from(DIGITS[value as usize & 63])
        } else {
            '='
        });
    }
    out
}

// ---------------------------------------------------------------------------------------------
// NSIS
// ---------------------------------------------------------------------------------------------

/// How an installer's stream is compressed.
#[derive(Clone, Copy)]
enum NsisCodec {
    Lzma,
    Bzip2,
    Deflate,
    Stored,
}

/// One member of a fixture installer.
struct NsisFile {
    name: &'static str,
    data: &'static [u8],
    attributes: u32,
}

/// The first member's text, so a test can point at it by name.
const NSIS_HELLO: &[u8] = b"the first member of the installer\n";
/// The second member, which is the one whose size only the stream knows.
const NSIS_PAYLOAD: &[u8] = b"second member, whose length word lives inside the stream\n";

/// Builds an installer holding [`NSIS_HELLO`], [`NSIS_PAYLOAD`] and one empty file.
fn build_nsis(codec: NsisCodec) -> Vec<u8> {
    let files = [
        NsisFile {
            name: "$INSTDIR\\hello.txt",
            data: NSIS_HELLO,
            attributes: 0x20,
        },
        NsisFile {
            name: "$INSTDIR\\payload.bin",
            data: NSIS_PAYLOAD,
            attributes: 0x01,
        },
        NsisFile {
            name: "$INSTDIR\\empty.txt",
            data: b"",
            attributes: 0x20,
        },
    ];

    // The string block: an empty string first, because offset zero is never a name.
    let mut strings = vec![0u8];
    let mut where_name = Vec::new();
    for file in &files {
        where_name.push(strings.len() as u32);
        strings.extend_from_slice(file.name.as_bytes());
        strings.push(0);
    }
    // The offset past the last name is where the empty file's name would sit; it is not needed.

    // The data region: each member's four-byte length, then its bytes. The empty file has none.
    let mut data = Vec::new();
    let mut positions = Vec::new();
    for file in &files {
        if file.data.is_empty() {
            positions.push(0u32);
            continue;
        }
        positions.push(data.len() as u32);
        push_u32(&mut data, file.data.len() as u32);
        data.extend_from_slice(file.data);
    }

    // The instruction list: an extract per member, its attributes, and the empty file's open and
    // close. Seven words per instruction, which is what makes one 28 bytes.
    let mut instructions = Vec::new();
    let push_instruction = |out: &mut Vec<u8>, opcode: u32, parameters: [u32; 6]| {
        push_u32(out, opcode);
        for parameter in parameters {
            push_u32(out, parameter);
        }
    };

    push_instruction(
        &mut instructions,
        20, // EW_EXTRACTFILE
        [0, where_name[0], positions[0], 0x5a73_aa00, 0x01dc_4fa5, 0],
    );
    push_instruction(
        &mut instructions,
        10, // EW_SETFILEATTRIBUTES
        [where_name[0], files[0].attributes, 0, 0, 0, 0],
    );
    push_instruction(
        &mut instructions,
        20,
        [0, where_name[1], positions[1], 0x5a73_aa00, 0x01dc_4fa5, 0],
    );
    push_instruction(
        &mut instructions,
        55, // EW_FILEOPEN
        [7, 0, 2, where_name[2], 0, 0],
    );
    push_instruction(&mut instructions, 54, [7, 0, 0, 0, 0, 0]); // EW_FILECLOSE

    // The header block: a flags word, the eight block headers, the instructions and the strings.
    let entries_at = 4 + 8 * 8;
    let strings_at = entries_at + instructions.len();
    let tables_at = strings_at + strings.len();

    let mut header = Vec::new();
    push_u32(&mut header, 0); // CH_FLAGS
    for (index, (offset, count)) in [
        (0u32, 0u32),                       // pages
        (0, 0),                             // sections
        (entries_at as u32, 5),             // instructions
        (strings_at as u32, 0),             // strings
        (tables_at as u32, 0),              // language tables
        (0, 0),                             // control colours
        (0, 0),                             // fonts
        (0, 0),                             // data
    ]
    .into_iter()
    .enumerate()
    {
        let _ = index;
        push_u32(&mut header, offset);
        push_u32(&mut header, count);
    }
    header.extend_from_slice(&instructions);
    header.extend_from_slice(&strings);
    assert_eq!(header.len(), tables_at);

    // The stream: the header's own length, the header, then the data region.
    let mut stream = Vec::new();
    push_u32(&mut stream, header.len() as u32);
    stream.extend_from_slice(&header);
    stream.extend_from_slice(&data);

    let (payload, per_member) = match codec {
        NsisCodec::Lzma => {
            let properties = yafm_archive::codec::lzma::properties(6);
            let buffer = Shared::new();
            let mut encoder = yafm_archive::codec::lzma::encoder(6, Box::new(buffer.clone()))
                .expect("an LZMA encoder");
            encoder.write_all(&stream).expect("the stream");
            encoder.flush().expect("the flush");
            drop(encoder);

            let mut payload = properties.to_vec();
            payload.extend_from_slice(&buffer.taken());
            (payload, false)
        }
        NsisCodec::Bzip2 => {
            let buffer = Shared::new();
            let mut encoder = yafm_archive::codec::bzip2::encoder(9, Box::new(buffer.clone()))
                .expect("a bzip2 encoder");
            encoder.write_all(&stream).expect("the stream");
            encoder.flush().expect("the flush");
            drop(encoder);

            // A bzip2 stream is `BZh9`, then per block a six-byte marker and a four-byte checksum
            // before the block's bits, and a six-byte marker at the end. NSIS's writer keeps one
            // `0x31` byte where the marker was and drops the header and the checksums, so the
            // fixture is taken apart the same way: the marker, then the block's bits.
            let raw = buffer.taken();
            assert_eq!(&raw[..4], b"BZh9", "the encoder's own header");
            assert_eq!(&raw[4..10], b"\x31\x41\x59\x26\x53\x59", "the block marker");
            let mut payload = vec![0x31];
            payload.extend_from_slice(&raw[14..]);
            // That shape is what makes the stream recognisable: the byte after the marker is the
            // top of the block's original-pointer field, which is small.
            assert!(payload[1] < 14, "the marker is followed by a small byte");
            (payload, false)
        }
        NsisCodec::Deflate => {
            let buffer = Shared::new();
            let mut encoder = yafm_archive::codec::deflate::encoder(6, Box::new(buffer.clone()))
                .expect("a deflate encoder");
            encoder.write_all(&stream).expect("the stream");
            encoder.flush().expect("the flush");
            drop(encoder);
            (buffer.taken(), false)
        }
        NsisCodec::Stored => (stream, true),
    };

    let mut file = Vec::new();
    if per_member {
        // A stored header block repeats its size in front of itself, with each member's block after
        // it carrying its own length word.
        push_u32(&mut file, header.len() as u32);
        file.extend_from_slice(&header);
        for (file_data, position) in files
            .iter()
            .map(|file| file.data)
            .zip(positions.iter().copied())
        {
            let _ = position;
            if file_data.is_empty() {
                continue;
            }
            push_u32(&mut file, file_data.len() as u32);
            file.extend_from_slice(file_data);
        }
    } else {
        file.extend_from_slice(&payload);
    }

    // The archive is the first header followed by the stream, and its size counts both.
    let mut archive = Vec::new();
    push_u32(&mut archive, 0); // flags
    archive.extend_from_slice(b"\xEF\xBE\xAD\xDENullsoftInst");
    push_u32(&mut archive, header.len() as u32);
    push_u32(&mut archive, (28 + file.len()) as u32);
    archive.extend_from_slice(&file);
    archive
}

#[test]
fn a_solid_lzma_installer_lists_its_members() {
    let (_directory, mut archive) = open_archive("sample.nsis", &build_nsis(NsisCodec::Lzma));

    assert_eq!(archive.format(), Format::Nsis);
    let entries = archive.entries().to_vec();
    assert_eq!(entries.len(), 3);
    assert_eq!(entries[0].name, "$INSTDIR/hello.txt");
    assert_eq!(entries[1].name, "$INSTDIR/payload.bin");
    assert_eq!(entries[2].name, "$INSTDIR/empty.txt");
    assert_eq!(entries[0].size, NSIS_HELLO.len() as u64);
    // The decoder read the second member's length out of the stream while opening.
    assert_eq!(entries[1].size, NSIS_PAYLOAD.len() as u64);
    assert_eq!(entries[2].size, 0);
    assert_eq!(entries[0].method, Method::Lzma);
    // `SetFileAttributes` follows the one member the script gave attributes to; a member without
    // one carries zero.
    assert_eq!(entries[0].attributes, 0x20);
    assert_eq!(entries[1].attributes, 0);
    // The file time in the command is 2025-11-07 05:14:12 UTC, as Unix milliseconds.
    assert_eq!(entries[0].modified, Some(1_762_492_452_000));

    assert_eq!(extract(&mut archive, 0), NSIS_HELLO);
    assert_eq!(extract(&mut archive, 1), NSIS_PAYLOAD);
    assert!(extract(&mut archive, 2).is_empty());
}

#[test]
fn a_solid_installer_answers_a_range_without_reading_what_follows_it() {
    let (_directory, mut archive) = open_archive("range.nsis", &build_nsis(NsisCodec::Lzma));

    assert_eq!(extract_range(&mut archive, 1, 0, 6), b"second");
    assert_eq!(extract_range(&mut archive, 1, 7, 6), b"member");
    // The cached member makes the second range a slice of what the first one decoded.
    assert_eq!(extract_range(&mut archive, 1, 7, 6), b"member");
    // Past the end is not an error, it is an empty answer.
    assert!(extract_range(&mut archive, 0, 1000, 10).is_empty());
}

#[test]
fn a_bzip2_installer_is_refused_with_a_reason() {
    // NSIS's bzip2 blocks are not bzip2 streams: the writer strips the stream header, the block
    // marker and the checksums, which is a decoder of its own. The refusal names that, rather than
    // handing back bytes that are not the member.
    let (_directory, path) = fixture("bzip.nsis", &build_nsis(NsisCodec::Bzip2));
    let error = open(&path, OpenOptions::default())
        .err()
        .expect("a refusal for the bzip2 variant");
    match error {
        Error::Unsupported(reason) => assert!(reason.contains("bzip2"), "{reason}"),
        other => panic!("a bzip2 block is unsupported, got {other:?}"),
    }
}

#[test]
fn a_deflate_installer_is_read_as_raw_deflate() {
    let (_directory, mut archive) = open_archive("deflate.nsis", &build_nsis(NsisCodec::Deflate));

    assert_eq!(archive.entries()[0].method, Method::Deflate);
    assert_eq!(extract(&mut archive, 0), NSIS_HELLO);
    assert_eq!(extract(&mut archive, 1), NSIS_PAYLOAD);
}

#[test]
fn a_stored_installer_reads_one_block_per_member() {
    let (_directory, mut archive) = open_archive("stored.nsis", &build_nsis(NsisCodec::Stored));

    assert_eq!(archive.entries()[0].method, Method::Store);
    // A stored per-member block carries its own length in the archive, so the index is exact.
    assert_eq!(archive.entries()[1].size, NSIS_PAYLOAD.len() as u64);
    assert_eq!(extract(&mut archive, 0), NSIS_HELLO);
    assert_eq!(extract(&mut archive, 1), NSIS_PAYLOAD);
    assert_eq!(extract_range(&mut archive, 1, 0, 6), b"second");
}

// ---------------------------------------------------------------------------------------------
// ARJ
// ---------------------------------------------------------------------------------------------

/// One member to put in a fixture archive.
struct ArjFile {
    name: &'static str,
    method: u8,
    /// The bytes on disk, after compression.
    data: Vec<u8>,
    /// The bytes the member unpacks to.
    size: u32,
    /// The checksum the header claims, which is the point of one of the tests.
    crc: u32,
    attributes: u16,
}

/// Builds an ARJ archive: the main header, one local header per member, and the chain's end.
fn build_arj(files: &[ArjFile]) -> Vec<u8> {
    // The DOS stamp: 2024-05-17 10:30:12, in ARJ's half-swapped order.
    let date = ((2024u32 - 1980) << 9) | (5 << 5) | 17;
    let time = (10 << 11) | (30 << 5) | (12 / 2);
    let stamp = (time << 16) | date;

    let mut archive = Vec::new();

    // The main header: its fixed part, then the name and comment (both empty), then its checksum.
    let mut header = vec![0u8; 30];
    header[0] = 30; // the size of the fixed part
    header[1] = 11; // written by ARJ 2.x
    header[2] = 1; // the oldest version that can read it
    header[3] = 0; // MS-DOS
    header[6] = 2; // an archive header
    header[8..12].copy_from_slice(&stamp.to_le_bytes());
    header[12..16].copy_from_slice(&stamp.to_le_bytes());
    header.extend_from_slice(b"\0\0"); // an empty name and an empty comment

    archive.extend_from_slice(&[0x60, 0xEA]);
    push_u16(&mut archive, header.len() as u16);
    archive.extend_from_slice(&header);
    push_u32(&mut archive, crc32(&header));
    push_u16(&mut archive, 0); // no extended headers on the main header

    let mut packed_total = 0u64;
    for file in files {
        packed_total += file.data.len() as u64;

        let mut header = vec![0u8; 30];
        header[0] = 30;
        header[1] = 11;
        header[2] = 1;
        header[3] = 0;
        header[5] = file.method;
        header[8..12].copy_from_slice(&stamp.to_le_bytes());
        header[12..16].copy_from_slice(&(file.data.len() as u32).to_le_bytes());
        header[16..20].copy_from_slice(&file.size.to_le_bytes());
        header[20..24].copy_from_slice(&file.crc.to_le_bytes());
        header[26..28].copy_from_slice(&file.attributes.to_le_bytes());
        header.extend_from_slice(file.name.as_bytes());
        header.push(0);
        // The comment is a string too, and its terminator is a byte of the header even when the
        // comment is empty: 7-Zip refuses a header that stops right after the name.
        header.push(0);

        archive.extend_from_slice(&[0x60, 0xEA]);
        push_u16(&mut archive, header.len() as u16);
        archive.extend_from_slice(&header);
        push_u32(&mut archive, crc32(&header));
        push_u16(&mut archive, 0); // no extended headers on this member
        archive.extend_from_slice(&file.data);
    }

    // The archive size sits in the main header, so it is only known now; ARJ writers leave it at
    // zero unless the archive is secured, and this one does too.
    let _ = packed_total;

    archive.extend_from_slice(&[0x60, 0xEA]);
    push_u16(&mut archive, 0);
    archive
}

/// A bit writer for ARJ's method 4, which is the only way to produce a fixture for it.
struct BitWriter {
    bytes: Vec<u8>,
    bits: u32,
    count: u32,
}

impl BitWriter {
    fn new() -> Self {
        Self {
            bytes: Vec::new(),
            bits: 0,
            count: 0,
        }
    }

    /// Writes the low `count` bits of `value`, most significant bit first.
    fn write(&mut self, value: u32, count: u32) {
        for step in (0..count).rev() {
            self.bits = (self.bits << 1) | ((value >> step) & 1);
            self.count += 1;
            if self.count == 8 {
                self.bytes.push(self.bits as u8);
                self.bits = 0;
                self.count = 0;
            }
        }
    }

    fn finish(mut self) -> Vec<u8> {
        if self.count > 0 {
            self.bytes.push((self.bits << (8 - self.count)) as u8);
        }
        self.bytes
    }

    /// A literal byte: a clear bit, then the eight bits of the byte.
    fn literal(&mut self, byte: u8) {
        self.write(0, 1);
        self.write(u32::from(byte), 8);
    }

    /// A match of `length` bytes whose first byte is `distance` places back — the encoder counts
    /// that distance from zero, so copying the two bytes just written is a distance of one.
    fn matched(&mut self, distance: u32, length: u32) {
        assert!(distance > 0, "a match cannot reach in front of the member's first byte");
        // The length is `width` ones, a zero, then `width` bits: (1 << width) + 1 + low.
        let mut width = 1u32;
        while (1u32 << width) + 1 + ((1u32 << width) - 1) < length {
            width += 1;
        }
        let low = length - (1u32 << width) - 1;
        assert!(low < (1u32 << width), "the length needs a wider code");

        self.write(1, 1);
        for _ in 1..width {
            self.write(1, 1);
        }
        self.write(0, 1);
        self.write(low, width);

        // The distance's own code: a clear bit says nine bits, and the value follows.
        self.write(0, 1);
        self.write(distance - 1, 9);
    }
}

#[test]
fn an_arj_stored_member_is_listed_and_extracted() {
    let member = b"stored bytes in an ARJ archive\n";
    let bytes = build_arj(&[ArjFile {
        name: "notes.txt",
        method: 0,
        data: member.to_vec(),
        size: member.len() as u32,
        crc: 0,
        attributes: 0x20,
    }]);
    let (_directory, mut archive) = open_archive("stored.arj", &bytes);

    assert_eq!(archive.format(), Format::Arj);
    let entries = archive.entries().to_vec();
    assert_eq!(entries.len(), 1);
    assert_eq!(entries[0].name, "notes.txt");
    assert_eq!(entries[0].size, member.len() as u64);
    assert_eq!(entries[0].compressed, member.len() as u64);
    assert_eq!(entries[0].method, Method::Store);
    assert_eq!(entries[0].attributes, 0x20);
    assert_eq!(entries[0].modified, Some(1_715_941_812_000));

    assert_eq!(extract(&mut archive, 0), member);
    // A stored member's bytes are where the header says, so a range is a plain read.
    assert_eq!(extract_range(&mut archive, 0, 7, 5), b"bytes");
}

#[test]
fn an_arj_checksum_is_verified_when_the_header_carries_one() {
    let member = b"checksummed bytes\n";
    let good = build_arj(&[ArjFile {
        name: "crc.txt",
        method: 0,
        data: member.to_vec(),
        size: member.len() as u32,
        crc: crc32(member),
        attributes: 0,
    }]);
    {
        let (_directory, mut archive) = open_archive("crc.arj", &good);
        assert_eq!(extract(&mut archive, 0), member);
    }

    // The same archive with one wrong byte in the checksum field is damaged, and says so.
    let mut bad = good.clone();
    let member_header = 4 + 30 + 2 + 4 + 2;
    let crc_at = member_header + 20;
    bad[crc_at] ^= 0xFF;
    // The header's own checksum no longer matches either, which is the first thing noticed.
    let (_directory, error) = {
        let (directory, path) = fixture("bad.arj", &bad);
        let error = open(&path, OpenOptions::default()).err().expect("a damaged archive");
        (directory, error)
    };
    assert!(
        matches!(error, Error::Damaged(_)),
        "a header that does not match its checksum is damaged, got {error:?}"
    );
}

#[test]
fn an_arj_method_four_member_is_decoded_from_its_bit_stream() {
    // `A`, `B`, then a match that reaches two bytes back and overlaps itself: `AB` + `ABA`.
    let mut writer = BitWriter::new();
    writer.literal(b'A');
    writer.literal(b'B');
    writer.matched(2, 3);
    let packed = writer.finish();

    let bytes = build_arj(&[ArjFile {
        name: "lzss.bin",
        method: 4,
        data: packed,
        size: 5,
        crc: crc32(b"ABABA"),
        attributes: 0,
    }]);
    let (_directory, mut archive) = open_archive("lzss.arj", &bytes);

    assert_eq!(archive.entries()[0].size, 5);
    assert_eq!(archive.entries()[0].method, Method::Unknown(4));
    assert_eq!(extract(&mut archive, 0), b"ABABA");
    assert_eq!(extract_range(&mut archive, 0, 1, 3), b"BAB");
}

#[test]
fn an_arj_chain_is_walked_member_by_member() {
    let first = b"the first member\n";
    let second = b"the second member\n";
    let bytes = build_arj(&[
        ArjFile {
            name: "one.txt",
            method: 0,
            data: first.to_vec(),
            size: first.len() as u32,
            crc: 0,
            attributes: 0,
        },
        ArjFile {
            name: "two.txt",
            method: 0,
            data: second.to_vec(),
            size: second.len() as u32,
            crc: 0,
            attributes: 0,
        },
    ]);
    let (_directory, mut archive) = open_archive("chain.arj", &bytes);

    assert_eq!(archive.entries().len(), 2);
    assert_eq!(archive.entries()[0].name, "one.txt");
    assert_eq!(archive.entries()[1].name, "two.txt");
    assert_eq!(extract(&mut archive, 0), first);
    assert_eq!(extract(&mut archive, 1), second);
}

// ---------------------------------------------------------------------------------------------
// Disk images
// ---------------------------------------------------------------------------------------------

/// What a fixture image holds, so a test can check it without repeating the pattern.
fn pattern(sector: u64) -> [u8; 512] {
    let mut bytes = [0u8; 512];
    for (index, byte) in bytes.iter_mut().enumerate() {
        *byte = (sector as u8).wrapping_mul(31).wrapping_add(index as u8);
    }
    bytes
}

/// The VHD footer, whose checksum is the one's complement of the sum of its own bytes.
fn vhd_footer(current_size: u64, disk_type: u32, table_at: u64, entries: u32, block: u32) -> Vec<u8> {
    let mut footer = vec![0u8; 512];
    footer[..11].copy_from_slice(b"conectix\0\0\0");
    footer[8..12].copy_from_slice(&2u32.to_be_bytes()); // features: reserved
    footer[12..16].copy_from_slice(&0x0001_0000u32.to_be_bytes()); // version 1.0
    footer[16..24].copy_from_slice(&u64::MAX.to_be_bytes()); // no data offset for a footer
    footer[24..28].copy_from_slice(&0u32.to_be_bytes()); // timestamp
    footer[28..32].copy_from_slice(b"yafm"); // creator application
    footer[32..36].copy_from_slice(&1u32.to_be_bytes()); // creator version
    footer[36..40].copy_from_slice(b"Wi2k"); // creator host
    footer[40..48].copy_from_slice(&current_size.to_be_bytes()); // original size
    footer[48..56].copy_from_slice(&current_size.to_be_bytes()); // current size
    footer[56..60].copy_from_slice(&[0x00, 0x02, 0x00, 0x12]); // geometry: 2 heads, 18 sectors
    footer[60..64].copy_from_slice(&disk_type.to_be_bytes());

    let mut sum = 0u32;
    for (index, byte) in footer.iter().enumerate() {
        if (64..68).contains(&index) {
            continue;
        }
        sum = sum.wrapping_add(u32::from(*byte));
    }
    footer[64..68].copy_from_slice(&(!sum).to_be_bytes());

    // The unique identifier, saved state and the rest stay zero.
    let _ = (table_at, entries, block);
    footer
}

/// A dynamic VHD's own header, which follows the footer copy at the front of the file.
fn vhd_dynamic_header(table_at: u64, entries: u32, block: u32) -> Vec<u8> {
    let mut header = vec![0u8; 1024];
    header[..8].copy_from_slice(b"cxsparse");
    header[8..16].copy_from_slice(&u64::MAX.to_be_bytes()); // no next header
    header[16..24].copy_from_slice(&table_at.to_be_bytes());
    header[24..28].copy_from_slice(&0x0001_0000u32.to_be_bytes());
    header[28..32].copy_from_slice(&entries.to_be_bytes());
    header[32..36].copy_from_slice(&block.to_be_bytes());

    // The dynamic header's checksum is the same one's complement of its bytes.
    let mut sum = 0u32;
    for (index, byte) in header.iter().enumerate() {
        if (36..40).contains(&index) {
            continue;
        }
        sum = sum.wrapping_add(u32::from(*byte));
    }
    header[36..40].copy_from_slice(&(!sum).to_be_bytes());
    header
}

#[test]
fn a_fixed_vhd_streams_the_disk_before_its_footer() {
    let first = pattern(0);
    let second = pattern(1);
    let mut file = Vec::new();
    file.extend_from_slice(&first);
    file.extend_from_slice(&second);
    file.extend_from_slice(&vhd_footer(1024, 2, 0, 0, 0));

    let (_directory, mut archive) = open_archive("fixed.vhd", &file);
    assert_eq!(archive.format(), Format::Vhd);
    assert_eq!(archive.entries()[0].name, "disk.raw");
    assert_eq!(archive.entries()[0].size, 1024);
    assert_eq!(archive.entries()[0].method, Method::Store);

    let mut expected = Vec::new();
    expected.extend_from_slice(&first);
    expected.extend_from_slice(&second);
    assert_eq!(extract(&mut archive, 0), expected);
    assert_eq!(extract_range(&mut archive, 0, 512, 512), second);
}

#[test]
fn a_dynamic_vhd_resolves_its_table_and_honours_its_bitmap() {
    // Two 64 KiB blocks: the first is allocated but only its first sector was ever written, the
    // second was never allocated at all.
    let block = 64 * 1024u32;
    let block_sectors = u64::from(block) / 512;
    let table_at = 3 * 512u64;
    let data_at = 4 * 512u64;
    let bitmap_len = 512u64; // one bit per sector, rounded up to a sector

    let mut file = vec![0u8; data_at as usize];
    let footer = vhd_footer(2 * u64::from(block), 3, table_at, 2, block);
    file[..512].copy_from_slice(&footer);
    let header = vhd_dynamic_header(table_at, 2, block);
    file[512..512 + 1024].copy_from_slice(&header);

    // The allocation table: block 0 is at sector 4, block 1 is not allocated.
    let mut table = Vec::new();
    push_u32_be(&mut table, (data_at / 512) as u32);
    push_u32_be(&mut table, 0xFFFF_FFFF);
    file[table_at as usize..table_at as usize + table.len()].copy_from_slice(&table);

    // Only the first of the block's sectors is present.
    let mut bitmap = vec![0u8; bitmap_len as usize];
    bitmap[0] = 0x80;
    file.extend_from_slice(&bitmap);
    let written = pattern(0);
    file.extend_from_slice(&written);
    file.resize(data_at as usize + bitmap_len as usize + block as usize, 0);
    file.extend_from_slice(&footer);

    let (_directory, mut archive) = open_archive("dynamic.vhd", &file);
    assert_eq!(archive.entries()[0].size, 2 * u64::from(block));

    let image = extract(&mut archive, 0);
    assert_eq!(image.len(), 2 * u64::from(block) as usize);
    // The one present sector comes back, and the rest of its block reads as zeros.
    assert_eq!(&image[..512], &written);
    assert!(image[512..block as usize].iter().all(|byte| *byte == 0));
    // The unallocated block is a hole.
    assert!(
        image[block as usize..].iter().all(|byte| *byte == 0),
        "an unallocated block reads as zeros"
    );
    assert_eq!(image.len() as u64, 2 * block_sectors * 512);
}

/// A dynamic VDI holding one written cluster and one the map calls free.
fn vdi_fixture() -> Vec<u8> {
    let block = 1u64 << 20;
    let map_at = 0x1a0u64;
    let data_at = map_at + 2 * 4;

    let mut file = vec![0u8; data_at as usize];
    // The pre-header is 64 bytes of text, then the signature and the header version.
    let text = b"<<< Oracle VM VirtualBox Disk Image >>>\n";
    file[..text.len()].copy_from_slice(text);
    file[0x40..0x44].copy_from_slice(&[0x7F, 0x10, 0xDA, 0xBE]);
    file[0x44..0x48].copy_from_slice(&0x0001_0001u32.to_le_bytes());
    file[0x48..0x4c].copy_from_slice(&0x190u32.to_le_bytes()); // the header size
    file[0x4c..0x50].copy_from_slice(&1u32.to_le_bytes()); // a dynamically growing image
    file[0x154..0x158].copy_from_slice(&(map_at as u32).to_le_bytes());
    file[0x158..0x15c].copy_from_slice(&(data_at as u32).to_le_bytes());
    file[0x168..0x16c].copy_from_slice(&512u32.to_le_bytes()); // the sector size
    file[0x170..0x178].copy_from_slice(&(2 * block).to_le_bytes());
    file[0x178..0x17c].copy_from_slice(&(block as u32).to_le_bytes());
    file[0x180..0x184].copy_from_slice(&2u32.to_le_bytes()); // two clusters
    file[0x184..0x188].copy_from_slice(&1u32.to_le_bytes()); // one of them allocated

    // The block map: cluster 0 is written, cluster 1 is not (the "free" sentinel).
    let mut map = Vec::new();
    push_u32(&mut map, 0);
    push_u32(&mut map, 0xFFFF_FFFF);
    file[map_at as usize..map_at as usize + map.len()].copy_from_slice(&map);

    file.extend_from_slice(&pattern(3));
    file.resize(data_at as usize + block as usize, 0);
    file
}

#[test]
fn a_vdi_block_map_says_which_clusters_exist() {
    let block = 1u64 << 20;
    let first = pattern(3);
    let file = vdi_fixture();

    let (_directory, mut archive) = open_archive("disk.vdi", &file);
    assert_eq!(archive.format(), Format::Vdi);
    assert_eq!(archive.entries()[0].size, 2 * block);

    let image = extract(&mut archive, 0);
    assert_eq!(&image[..512], &first);
    assert!(image[512..block as usize].iter().all(|byte| *byte == 0));
    assert!(image[block as usize..].iter().all(|byte| *byte == 0));
}

#[test]
fn a_qcow2_image_reads_its_tables_its_zero_flag_and_its_holes() {
    let cluster = 512u64;
    let size = 4 * cluster;
    let l1_at = cluster;
    let l2_at = 2 * cluster;
    let data_at = 3 * cluster;

    let mut file = vec![0u8; (4 * cluster) as usize];
    file[..4].copy_from_slice(b"QFI\xFB");
    file[4..8].copy_from_slice(&3u32.to_be_bytes()); // version 3
    file[0x14..0x18].copy_from_slice(&9u32.to_be_bytes()); // cluster_bits = 9
    file[0x18..0x20].copy_from_slice(&size.to_be_bytes());
    file[0x24..0x28].copy_from_slice(&1u32.to_be_bytes()); // one level-1 entry
    file[0x28..0x30].copy_from_slice(&l1_at.to_be_bytes());

    // The level-1 entry points at the level-2 table.
    file[l1_at as usize..l1_at as usize + 8].copy_from_slice(&l2_at.to_be_bytes());
    // And the level-2 table says: data, a hole, a zero-filled cluster, and another hole.
    let entries = [
        data_at,
        0,
        1u64 << 56,
        0,
    ];
    for (index, entry) in entries.iter().enumerate() {
        let at = l2_at as usize + index * 8;
        file[at..at + 8].copy_from_slice(&entry.to_be_bytes());
    }
    let first = pattern(5);
    file[data_at as usize..data_at as usize + 512].copy_from_slice(&first);

    let (_directory, mut archive) = open_archive("disk.qcow2", &file);
    assert_eq!(archive.format(), Format::Qcow2);
    assert_eq!(archive.entries()[0].size, size);

    let image = extract(&mut archive, 0);
    assert_eq!(&image[..512], &first);
    assert!(image[512..1024].iter().all(|byte| *byte == 0), "a hole");
    assert!(image[1024..1536].iter().all(|byte| *byte == 0), "a zero cluster");
    assert!(image[1536..].iter().all(|byte| *byte == 0));
    assert_eq!(extract_range(&mut archive, 0, 0, 4), &first[..4]);
}

#[test]
fn a_sparse_vmdk_follows_its_grain_directory() {
    let gtes = 16u32;
    let gd_at = 1u64; // in sectors
    let gt_at = 2u64;
    let first_grain = 4u32;
    let last_grain = 5u32;

    let mut file = vec![0u8; 6 * 512];
    file[..4].copy_from_slice(b"KDMV");
    file[4..8].copy_from_slice(&1u32.to_le_bytes()); // version 1
    file[12..20].copy_from_slice(&4u64.to_le_bytes()); // capacity: four sectors
    file[20..28].copy_from_slice(&1u64.to_le_bytes()); // grain: one sector
    file[44..48].copy_from_slice(&gtes.to_le_bytes());
    file[56..64].copy_from_slice(&gd_at.to_le_bytes());
    file[73] = b'\n';
    file[74] = b' ';
    file[75] = b'\r';
    file[76] = b'\n';

    // The grain directory: one entry, pointing at the grain table.
    file[(gd_at * 512) as usize..(gd_at * 512) as usize + 4]
        .copy_from_slice(&(gt_at as u32).to_le_bytes());
    // The grain table: a grain, a zeroed grain, a hole, then another grain.
    for (index, grain_at) in [first_grain, 1, 0, last_grain].iter().enumerate() {
        let at = (gt_at * 512) as usize + index * 4;
        file[at..at + 4].copy_from_slice(&grain_at.to_le_bytes());
    }
    let first = pattern(9);
    let last = pattern(11);
    file[(u64::from(first_grain) * 512) as usize..][..512].copy_from_slice(&first);
    file[(u64::from(last_grain) * 512) as usize..][..512].copy_from_slice(&last);

    let (_directory, mut archive) = open_archive("disk.vmdk", &file);
    assert_eq!(archive.format(), Format::Vmdk);
    assert_eq!(archive.entries()[0].size, 4 * 512);

    let image = extract(&mut archive, 0);
    assert_eq!(&image[..512], &first);
    assert!(image[512..1024].iter().all(|byte| *byte == 0), "a zeroed grain");
    assert!(image[1024..1536].iter().all(|byte| *byte == 0), "a hole");
    assert_eq!(&image[1536..], &last);
}

/// A zlib stream around `data`, hand written because a test cannot borrow the codec's compressor.
fn zlib_stored(data: &[u8]) -> Vec<u8> {
    let mut out = vec![0x78, 0x01];
    out.push(0x01); // a final stored block
    push_u16(&mut out, data.len() as u16);
    push_u16(&mut out, !(data.len() as u16));
    out.extend_from_slice(data);

    let mut a = 1u32;
    let mut b = 0u32;
    for byte in data {
        a = (a + u32::from(*byte)) % 65_521;
        b = (b + a) % 65_521;
    }
    push_u32_be(&mut out, (b << 16) | a);
    out
}

/// The `blkx` chunk table a DMG's property list carries.
fn blkx_table(data_start: u64, runs: &[(u32, u64, u64, u64, u64)]) -> Vec<u8> {
    let mut table = vec![0u8; 0xCC];
    table[..4].copy_from_slice(b"mish");
    table[4..8].copy_from_slice(&1u32.to_be_bytes()); // version
    let sectors: u64 = runs.iter().map(|run| run.2).sum();
    table[16..24].copy_from_slice(&sectors.to_be_bytes());
    table[0x18..0x20].copy_from_slice(&data_start.to_be_bytes());
    table[0x24..0x28].copy_from_slice(&(runs.len() as u32).to_be_bytes());
    table[0xC8..0xCC].copy_from_slice(&(runs.len() as u32).to_be_bytes());

    for (kind, sector, count, offset, len) in runs {
        push_u32_be(&mut table, *kind);
        push_u32_be(&mut table, 0);
        push_u64_be(&mut table, *sector);
        push_u64_be(&mut table, *count);
        push_u64_be(&mut table, *offset);
        push_u64_be(&mut table, *len);
    }
    // The terminator run, which is what stops a reader that runs to the end of the list.
    push_u32_be(&mut table, 0xFFFF_FFFF);
    push_u32_be(&mut table, 0);
    push_u64_be(&mut table, 0);
    push_u64_be(&mut table, 0);
    push_u64_be(&mut table, 0);
    push_u64_be(&mut table, 0);
    table
}

/// A DMG: a raw chunk, a hole and two zlib chunks, then the property list and trailer.
///
/// The compressed chunks are hand-written zlib streams rather than ones the crate's codecs produced,
/// because a `Writer` from [`yafm_archive::codec`] cannot be finished — the xz and bzip2 encoders
/// under it need an explicit `finish()` that the shared trait does not offer.
fn build_dmg() -> Vec<u8> {
    build_dmg_with_extra_xml("")
}

fn build_dmg_with_extra_xml(extra: &str) -> Vec<u8> {
    // Two sectors of raw data: the first two sectors of the image.
    let mut raw = pattern(21).to_vec();
    raw.extend_from_slice(&pattern(22));
    let first_plain = b"zlib chunk inside a dmg";
    let second_plain = b"the second compressed chunk";
    let first = zlib_stored(first_plain);
    let second = zlib_stored(second_plain);

    // The data fork: the raw chunk, then the two zlib payloads.
    let mut file = Vec::new();
    file.extend_from_slice(&raw);
    let first_at = file.len() as u64;
    file.extend_from_slice(&first);
    let second_at = file.len() as u64;
    file.extend_from_slice(&second);

    // The chunk table: two sectors of raw data, two of zeros, then two sectors from each zlib
    // chunk. A run's offset is counted from the data fork's start, which this table says is zero.
    let runs = [
        (0x0000_0001u32, 0u64, 2u64, 0u64, 1024u64),
        (0x0000_0000, 2, 2, 0, 0),
        (0x8000_0005, 4, 2, first_at, first.len() as u64),
        (0x8000_0005, 6, 2, second_at, second.len() as u64),
    ];
    let table = blkx_table(0, &runs);

    let xml = format!(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<plist version=\"1.0\"><dict>{}<key>resource-fork</key><dict><key>blkx</key><array><dict>\
         <key>Attributes</key><string>0x0050</string>\
         <key>Data</key><data>{}</data>\
         </dict></array></dict></dict></plist>",
        extra,
        base64(&table)
    );
    let xml_at = file.len() as u64;
    file.extend_from_slice(xml.as_bytes());

    // The trailer, whose chunk table lives in the property list just written.
    let mut trailer = vec![0u8; 512];
    trailer[..4].copy_from_slice(b"koly");
    trailer[4..8].copy_from_slice(&4u32.to_be_bytes());
    trailer[8..12].copy_from_slice(&512u32.to_be_bytes());
    trailer[0x18..0x20].copy_from_slice(&0u64.to_be_bytes()); // the data fork starts at zero
    trailer[0x20..0x28].copy_from_slice(&xml_at.to_be_bytes()); // and ends where the plist starts
    trailer[0xd8..0xe0].copy_from_slice(&xml_at.to_be_bytes());
    trailer[0xe0..0xe8].copy_from_slice(&(xml.len() as u64).to_be_bytes());
    trailer[0x1f0..0x1f8].copy_from_slice(&8u64.to_be_bytes()); // the image is eight sectors
    file.extend_from_slice(&trailer);

    file
}

#[test]
fn a_dmg_streams_its_raw_zero_and_compressed_chunks() {
    let (_directory, mut archive) = open_archive("disk.dmg", &build_dmg());

    assert_eq!(archive.format(), Format::Dmg);
    assert_eq!(archive.entries()[0].size, 8 * 512);

    let image = extract(&mut archive, 0);
    assert_eq!(image.len(), 8 * 512);
    assert_eq!(&image[..512], &pattern(21));
    assert_eq!(&image[512..1024], &pattern(22));
    assert!(image[1024..2048].iter().all(|byte| *byte == 0), "a zero chunk");
    assert_eq!(&image[2048..2048 + 23], b"zlib chunk inside a dmg");
    // The chunk covers two sectors but holds one sector's worth, so the rest reads as zeros.
    assert!(image[2071..3072].iter().all(|byte| *byte == 0));
    assert_eq!(&image[3072..3072 + 27], b"the second compressed chunk");

    // A range inside one chunk is answered by that chunk alone.
    assert_eq!(extract_range(&mut archive, 0, 2053, 4), b"chun");
    assert_eq!(extract_range(&mut archive, 0, 1024, 4), &[0, 0, 0, 0]);
}

#[test]
fn a_flat_vmdk_is_the_disk() {
    let mut file = Vec::new();
    file.extend_from_slice(&pattern(1));
    file.extend_from_slice(&pattern(2));

    let (_directory, mut archive) = open_archive("flat.vmdk", &file);
    assert_eq!(archive.format(), Format::Vmdk);
    assert_eq!(archive.entries()[0].size, 1024);

    let image = extract(&mut archive, 0);
    assert_eq!(&image[..512], &pattern(1));
    assert_eq!(&image[512..], &pattern(2));
}

#[test]
fn a_truncated_image_is_reported_as_damaged() {
    // A VHD whose footer points the allocation table past the end of the file.
    let block = 64 * 1024u32;
    let table_at = 3 * 512u64;
    let mut file = vec![0u8; 4 * 512];
    let footer = vhd_footer(u64::from(block), 3, table_at, 1 << 20, block);
    file[..512].copy_from_slice(&footer);
    let header = vhd_dynamic_header(table_at, 1 << 20, block);
    file[512..512 + 1024].copy_from_slice(&header);
    // The footer lives at the end of the file, which is how a VHD is recognised at all.
    file.extend_from_slice(&footer);

    let (_directory, path) = fixture("broken.vhd", &file);
    let error = open(&path, OpenOptions::default()).err().expect("a damaged image");
    assert!(
        matches!(error, Error::Damaged(_)),
        "an allocation table that cannot fit is damage, got {error:?}"
    );
}

#[test]
fn encrypted_dmg_markers_are_reported_only_when_explicit() {
    let (_directory, plain) = fixture("plain.dmg", &build_dmg());
    assert!(!probe_encryption(&plain, OpenOptions::default()).expect("a probe"));

    let mut wrapper = vec![0u8; 256];
    wrapper[..8].copy_from_slice(b"encrcdsa");
    wrapper[8..12].copy_from_slice(&2u32.to_be_bytes());
    let (_directory, path) = fixture("encrypted.dmg", &wrapper);
    assert_eq!(detect(&path).expect("a format"), Format::Dmg);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));
    // The outer wrapper magic names the image even without a .dmg suffix.
    let (_directory, path) = fixture("encrypted.bin", &wrapper);
    assert_eq!(detect(&path).expect("a format"), Format::Dmg);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let mut legacy = pattern(5).to_vec();
    legacy.extend_from_slice(&1u32.to_be_bytes());
    legacy.extend_from_slice(b"cdsaencr");
    let (_directory, path) = fixture("legacy-encrypted.dmg", &legacy);
    assert_eq!(detect(&path).expect("a format"), Format::Dmg);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let (_directory, path) = fixture(
        "marked.dmg",
        &build_dmg_with_extra_xml("<key>Encrypted</key><true/>"),
    );
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));
    let (_directory, path) = fixture(
        "marked-false.dmg",
        &build_dmg_with_extra_xml("<key>Encrypted</key><false/>"),
    );
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));
    let (_directory, path) = fixture(
        "marked-encoding.dmg",
        &build_dmg_with_extra_xml("<key>encrypted-encoding</key><string>AES-256</string>"),
    );
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    // A damaged trailer whose property list points outside the file is not encryption.
    let mut broken = build_dmg();
    let trailer = broken.len() - 512;
    broken[trailer + 0xd8..trailer + 0xe0].copy_from_slice(&u64::MAX.to_be_bytes());
    let (_directory, path) = fixture("broken.dmg", &broken);
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));
}

#[test]
fn vmdk_descriptor_and_embedded_descriptor_encryption_are_detected() {
    let plain = b"# Disk DescriptorFile\nversion=1\nCID=12345678\nparentCID=ffffffff\ncreateType=\"monolithicFlat\"\n\n# Extent description\nRW 1024 FLAT \"disk-flat.vmdk\" 0\n\n# The Disk Data Base\n#DDB\nddb.adapterType = \"lsilogic\"\n";
    let (_directory, path) = fixture("plain.vmdk", plain);
    assert_eq!(detect(&path).expect("a format"), Format::Vmdk);
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));
    let error = open(&path, OpenOptions::default())
        .err()
        .expect("a descriptor is not an extent");
    assert!(matches!(error, Error::Unsupported(_)), "{error:?}");

    let encrypted = b"# Disk DescriptorFile\nversion=1\nCID=12345678\nparentCID=ffffffff\ncreateType=\"vmfs\"\nencryptionKeys=\"vmware:key/fqid/example\"\n\n# Extent description\nRW 1024 VMFS \"disk-flat.vmdk\"\n";
    let (_directory, path) = fixture("encrypted.vmdk", encrypted);
    assert_eq!(detect(&path).expect("a format"), Format::Vmdk);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));
    let (_directory, path) = fixture("encrypted-without-extension", encrypted);
    assert_eq!(detect(&path).expect("a format"), Format::Vmdk);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let ddb = b"# Disk DescriptorFile\nversion=1\nCID=00000001\nparentCID=ffffffff\ncreateType=\"monolithicFlat\"\nddb.encryption = \"AES-256\"\n";
    let (_directory, path) = fixture("ddb.vmdk", ddb);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));
    let disabled = b"# Disk DescriptorFile\nversion=1\nCID=00000001\nparentCID=ffffffff\nddb.encryption = \"none\"\n";
    let (_directory, path) = fixture("disabled.vmdk", disabled);
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    // A sparse extent whose embedded descriptor sits in sector 1.
    let mut sparse = vec![0u8; 4 * 512];
    sparse[..4].copy_from_slice(b"KDMV");
    sparse[4..8].copy_from_slice(&1u32.to_le_bytes());
    sparse[28..36].copy_from_slice(&1u64.to_le_bytes());
    sparse[36..44].copy_from_slice(&1u64.to_le_bytes());
    let embedded = b"# Disk DescriptorFile\nversion=1\nencryptionKeys=\"vmware:key/fqid/example\"\n";
    sparse[512..512 + embedded.len()].copy_from_slice(embedded);
    let (_directory, path) = fixture("embedded.vmdk", &sparse);
    assert_eq!(detect(&path).expect("a format"), Format::Vmdk);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let mut sparse_plain = sparse.clone();
    sparse_plain[512..512 + embedded.len()].fill(0);
    let plain_embedded = b"# Disk DescriptorFile\nversion=1\nCID=12345678\n";
    sparse_plain[512..512 + plain_embedded.len()].copy_from_slice(plain_embedded);
    let (_directory, path) = fixture("embedded-plain.vmdk", &sparse_plain);
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));
}

#[test]
fn a_vdi_without_external_key_metadata_is_not_reported_encrypted() {
    let file = vdi_fixture();
    let (_directory, path) = fixture("plain.vdi", &file);
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let mut flagged = file;
    flagged[0x50..0x54].copy_from_slice(&0x0001_0100u32.to_le_bytes());
    let (_directory, path) = fixture("flagged.vdi", &flagged);
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));
}

#[test]
fn bitlocker_luks_and_veracrypt_boot_sectors_are_reported_encrypted() {
    let mut bitlocker = vec![0u8; 512];
    bitlocker[0] = 0xEB;
    bitlocker[1] = 0x58;
    bitlocker[2] = 0x90;
    bitlocker[3..11].copy_from_slice(b"-FVE-FS-");
    bitlocker[510] = 0x55;
    bitlocker[511] = 0xAA;
    let (_directory, path) = fixture("locked.img", &bitlocker);
    assert_eq!(detect(&path).expect("a format"), Format::BitLocker);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));
    assert_eq!(yafm_archive::container::ntfs::signature(&bitlocker), None);

    let mut luks1 = vec![0u8; 512];
    luks1[..6].copy_from_slice(b"LUKS\xBA\xBE");
    luks1[6..8].copy_from_slice(&1u16.to_be_bytes());
    let (_directory, path) = fixture("volume.luks", &luks1);
    assert_eq!(detect(&path).expect("a format"), Format::Luks);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let mut luks2 = luks1.clone();
    luks2[6..8].copy_from_slice(&2u16.to_be_bytes());
    let (_directory, path) = fixture("volume2.luks", &luks2);
    assert_eq!(detect(&path).expect("a format"), Format::Luks);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    // A LUKS2 secondary header alone is still a reliable marker.
    let mut secondary = vec![0u8; 0x5000];
    secondary[0x4000..0x4006].copy_from_slice(b"SKUL\xBA\xBE");
    secondary[0x4006..0x4008].copy_from_slice(&2u16.to_be_bytes());
    let (_directory, path) = fixture("secondary.luks", &secondary);
    assert_eq!(detect(&path).expect("a format"), Format::Luks);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let mut vera = vec![0x90u8; 512];
    let marker = b" VeraCrypt Boot Loader\r\n";
    vera[5..5 + marker.len()].copy_from_slice(marker);
    vera[510] = 0x55;
    vera[511] = 0xAA;
    let (_directory, path) = fixture("boot.img", &vera);
    assert_eq!(detect(&path).expect("a format"), Format::VeraCrypt);
    assert!(probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    // Ordinary text and deterministic pseudo-random bytes must not be false positives.
    let (_directory, path) = fixture("notes.txt", b"an ordinary text file, not an encrypted volume\n");
    assert!(!matches!(
        detect(&path).expect("a format"),
        Format::BitLocker | Format::Luks | Format::VeraCrypt | Format::Ntfs
    ));
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));

    let random: Vec<u8> = (0..1024usize)
        .map(|index| (index as u8).wrapping_mul(73).wrapping_add(19))
        .collect();
    let (_directory, path) = fixture("random.bin", &random);
    assert!(!matches!(
        detect(&path).expect("a format"),
        Format::BitLocker | Format::Luks | Format::VeraCrypt | Format::Ntfs
    ));
    assert!(!probe_encryption(&path, OpenOptions::default()).expect("a probe"));
}

// ---------------------------------------------------------------------------------------------
// The fixtures as files
// ---------------------------------------------------------------------------------------------

/// Keeps the format-name check honest: a fixture's name and its signature must agree.
#[test]
fn every_fixture_is_named_by_its_signature_or_its_extension() {
    let cases: Vec<(&str, Vec<u8>, Format)> = vec![
        ("one.nsis", build_nsis(NsisCodec::Lzma), Format::Nsis),
        (
            "one.arj",
            build_arj(&[ArjFile {
                name: "a.txt",
                method: 0,
                data: b"a".to_vec(),
                size: 1,
                crc: 0,
                attributes: 0,
            }]),
            Format::Arj,
        ),
        ("one.vhd", {
            let mut file = pattern(0).to_vec();
            file.extend_from_slice(&vhd_footer(512, 2, 0, 0, 0));
            file
        }, Format::Vhd),
        ("one.dmg", build_dmg(), Format::Dmg),
    ];

    for (name, bytes, expected) in cases {
        let (directory, path) = fixture(name, &bytes);
        assert_eq!(
            yafm_archive::detect(&path).expect("a format"),
            expected,
            "{name} in {}",
            directory.path().display()
        );
    }
}

/// Writes every fixture into one folder and prints its path, which is how the layouts were checked
/// against an independent extractor: `7z l` names NSIS (with its methods), ARJ (with the member the
/// method-4 stream decodes to) and VHD (with the disk's size) for these files, so the fixtures are
/// known to be the formats they claim. Run it with
/// `cargo test --test legacy dump_fixtures -- --ignored --nocapture` when a fixture changes.
#[test]
#[ignore = "a development aid: it writes the fixtures out so another tool can read them"]
fn dump_fixtures() {
    let directory = std::env::var_os("YAFM_FIXTURES")
        .map(PathBuf::from)
        .unwrap_or_else(|| std::env::temp_dir().join("yafm-legacy-fixtures"));
    std::fs::create_dir_all(&directory).expect("a folder for the fixtures");

    let files: Vec<(&str, Vec<u8>)> = vec![
        ("lzma.nsis", build_nsis(NsisCodec::Lzma)),
        ("bzip2.nsis", build_nsis(NsisCodec::Bzip2)),
        ("deflate.nsis", build_nsis(NsisCodec::Deflate)),
        ("stored.nsis", build_nsis(NsisCodec::Stored)),
        (
            "lzss.arj",
            build_arj(&[ArjFile {
                name: "lzss.bin",
                method: 4,
                data: {
                    let mut writer = BitWriter::new();
                    writer.literal(b'A');
                    writer.literal(b'B');
                    writer.matched(2, 3);
                    writer.finish()
                },
                size: 5,
                crc: crc32(b"ABABA"),
                attributes: 0,
            }]),
        ),
        ("disk.dmg", build_dmg()),
        ("flat.vdi", vdi_fixture()),
        ("fixed.vhd", {
            let mut file = pattern(0).to_vec();
            file.extend_from_slice(&pattern(1));
            file.extend_from_slice(&vhd_footer(1024, 2, 0, 0, 0));
            file
        }),
    ];

    for (name, bytes) in files {
        let path = directory.join(name);
        std::fs::write(&path, &bytes).expect("a fixture");
        println!("{}", path.display());
    }
}
