//! GameMaker `data.win` fixtures built by hand from the format's chunk framing.

use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::{detect, open, Archive, Error, Format, OpenOptions};

const PNG_MAGIC: &[u8; 8] = b"\x89PNG\r\n\x1a\n";

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn entry(archive: &dyn Archive, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| {
            panic!(
                "no member named {name} in {:?}",
                archive
                    .entries()
                    .iter()
                    .map(|entry| entry.name.clone())
                    .collect::<Vec<_>>()
            )
        })
}

fn read_all(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("a member");
    bytes
}

fn read_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("a range of a member");
    bytes
}

fn read_named(archive: &mut dyn Archive, name: &str) -> Vec<u8> {
    let index = entry(archive, name);
    read_all(archive, index)
}

fn range_named(archive: &mut dyn Archive, name: &str, offset: u64, len: usize) -> Vec<u8> {
    let index = entry(archive, name);
    read_range(archive, index, offset, len)
}

fn padded16(data: &[u8]) -> Vec<u8> {
    let mut bytes = data.to_vec();
    while !bytes.len().is_multiple_of(16) {
        bytes.push(0);
    }
    bytes
}

fn png_chunk(kind: &[u8; 4], data: &[u8]) -> Vec<u8> {
    let mut bytes = Vec::new();
    bytes.extend_from_slice(&(data.len() as u32).to_be_bytes());
    bytes.extend_from_slice(kind);
    bytes.extend_from_slice(data);
    bytes.extend_from_slice(&[0u8; 4]); // The reader only follows framing, not CRCs.
    bytes
}

fn fixture_png() -> Vec<u8> {
    let mut png = PNG_MAGIC.to_vec();
    png.extend_from_slice(&png_chunk(b"IHDR", &[0u8; 13]));
    png.extend_from_slice(&png_chunk(b"IEND", &[]));
    png
}

fn fixture_audio() -> Vec<u8> {
    b"RIFF\x24\x00\x00\x00WAVEfmt ".to_vec()
}

struct Fixture {
    bytes: Vec<u8>,
    strg_offset: usize,
    png: Vec<u8>,
    audio: Vec<u8>,
    test_payload: Vec<u8>,
}

/// Assembles `FORM`, its little-endian payload length and the chunk sequence. Returns the file
/// bytes and the absolute data offset of each chunk payload.
fn assemble(chunks: &[(&[u8; 4], Vec<u8>)]) -> (Vec<u8>, Vec<u64>) {
    let mut at = 8u64;
    let mut offsets = Vec::new();
    for (_, payload) in chunks {
        offsets.push(at + 8);
        at += 8 + payload.len() as u64;
    }
    let mut bytes = Vec::with_capacity(at as usize);
    bytes.extend_from_slice(b"FORM");
    bytes.extend_from_slice(&((at - 8) as u32).to_le_bytes());
    for (name, payload) in chunks {
        bytes.extend_from_slice(*name);
        bytes.extend_from_slice(&(payload.len() as u32).to_le_bytes());
        bytes.extend_from_slice(payload);
    }
    assert_eq!(bytes.len() as u64, at);
    (bytes, offsets)
}

fn put_u32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

fn build_fixture(form: &[u8; 4]) -> Fixture {
    let mut gen8 = vec![0u8; 60];
    gen8[0] = 1; // Not debug-built.
    gen8[1] = 17; // Bytecode version.
    put_u32(&mut gen8, 44, 2); // Major version.

    let png = fixture_png();
    let audio = fixture_audio();
    let test_payload = padded16(b"raw chunk data");

    let strg = vec![0u8; 48];
    let mut txtr = vec![0u8; 8 + 28 + png.len()];
    while !txtr.len().is_multiple_of(16) {
        txtr.push(0);
    }
    let mut audo = vec![0u8; 8 + 4 + audio.len()];
    while !audo.len().is_multiple_of(16) {
        audo.push(0);
    }

    let chunks = vec![
        (form, gen8),
        (b"STRG", strg),
        (b"TXTR", txtr),
        (b"AUDO", audo),
        (b"TEST", test_payload.clone()),
        (b"MISC", b"abcdef".to_vec()),
    ];
    let (mut bytes, offsets) = assemble(&chunks);
    let strg_offset = offsets[1] as usize;

    // STRG: two pointers to length-prefixed, NUL-terminated, 4-byte-aligned strings.
    let strg_at = offsets[1] as usize;
    put_u32(&mut bytes, strg_at, 2);
    put_u32(&mut bytes, strg_at + 4, (strg_at + 12) as u32);
    put_u32(&mut bytes, strg_at + 8, (strg_at + 24) as u32);
    put_u32(&mut bytes, strg_at + 12, 5);
    bytes[strg_at + 16..strg_at + 21].copy_from_slice(b"hello");
    put_u32(&mut bytes, strg_at + 24, 6);
    bytes[strg_at + 28..strg_at + 34].copy_from_slice(b"world!");

    // TXTR: one 2022.9-shaped record (28 bytes) pointing at an embedded PNG stream.
    let txtr_at = offsets[2] as usize;
    put_u32(&mut bytes, txtr_at, 1);
    put_u32(&mut bytes, txtr_at + 4, (txtr_at + 8) as u32);
    put_u32(&mut bytes, txtr_at + 20, 1); // width
    put_u32(&mut bytes, txtr_at + 24, 1); // height
    put_u32(&mut bytes, txtr_at + 32, (txtr_at + 36) as u32);
    bytes[txtr_at + 36..txtr_at + 36 + png.len()].copy_from_slice(&png);

    // AUDO: one blob with a 32-bit length and RIFF/WAVE payload.
    let audo_at = offsets[3] as usize;
    put_u32(&mut bytes, audo_at, 1);
    put_u32(&mut bytes, audo_at + 4, (audo_at + 8) as u32);
    put_u32(&mut bytes, audo_at + 8, audio.len() as u32);
    bytes[audo_at + 12..audo_at + 12 + audio.len()].copy_from_slice(&audio);

    Fixture {
        bytes,
        strg_offset,
        png,
        audio,
        test_payload,
    }
}

fn assert_damaged(bytes: &[u8]) {
    let (_dir, path) = write("data.win", bytes);
    let result = yafm_archive::container::gamemaker::open(&path, OpenOptions::default());
    match result {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected a damaged error, got {other:?}"),
        Ok(_) => panic!("expected the damaged fixture to be rejected"),
    }
}

#[test]
fn detects_gen8_and_gen9_but_not_other_iff_forms() {
    for (name, form) in [("gen8.win", b"GEN8"), ("gen9.win", b"GEN9")] {
        let fixture = build_fixture(form);
        let (_dir, path) = write(name, &fixture.bytes);
        assert_eq!(detect(&path).expect("a detected format"), Format::GameMaker);
        let archive = open(&path, OpenOptions::default()).expect("a GameMaker archive");
        assert_eq!(archive.format(), Format::GameMaker);
    }

    let mut aiff = b"FORM".to_vec();
    aiff.extend_from_slice(&20u32.to_le_bytes());
    aiff.extend_from_slice(b"AIFF");
    aiff.extend_from_slice(&[0u8; 16]);
    let (_dir, path) = write("aiff.win", &aiff);
    assert_ne!(detect(&path).expect("a format"), Format::GameMaker);

    let mut ilbm = b"FORM".to_vec();
    ilbm.extend_from_slice(&20u32.to_le_bytes());
    ilbm.extend_from_slice(b"ILBM");
    ilbm.extend_from_slice(&[0u8; 16]);
    let (_dir, path) = write("ilbm.win", &ilbm);
    assert_ne!(detect(&path).expect("a format"), Format::GameMaker);

    let (_dir, path) = write("random.win", b"not a game maker file at all");
    assert_ne!(detect(&path).expect("a format"), Format::GameMaker);

    // GEN8 name but a first chunk that runs past the FORM payload.
    let mut overstated = b"FORM".to_vec();
    overstated.extend_from_slice(&16u32.to_le_bytes());
    overstated.extend_from_slice(b"GEN8");
    overstated.extend_from_slice(&1000u32.to_le_bytes());
    overstated.extend_from_slice(&[0u8; 16]);
    let (_dir, path) = write("overstated.win", &overstated);
    assert_ne!(detect(&path).expect("a format"), Format::GameMaker);

    let (_dir, path) = write("short.win", b"FORM\x00\x00\x00\x00GEN");
    assert_ne!(detect(&path).expect("a format"), Format::GameMaker);
}

#[test]
fn gen8_chunks_and_decoded_resources_extract_and_range_read() {
    let fixture = build_fixture(b"GEN8");
    let (_dir, path) = write("data.win", &fixture.bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a GameMaker archive");
    assert_eq!(archive.format(), Format::GameMaker);

    let names: Vec<String> = archive
        .entries()
        .iter()
        .map(|entry| entry.name.clone())
        .collect();
    for expected in [
        "chunks/GEN8.bin",
        "chunks/STRG.bin",
        "chunks/TXTR.bin",
        "chunks/AUDO.bin",
        "chunks/TEST.bin",
        "chunks/MISC.bin",
        "strings.txt",
        "TXTR/0000.png",
        "AUDO/0000.wav",
    ] {
        assert!(
            names.iter().any(|name| name == expected),
            "missing {expected} in {names:?}"
        );
    }

    for name in names.iter().filter(|name| name.starts_with("chunks/")) {
        let index = entry(archive.as_ref(), name);
        let item = &archive.entries()[index];
        assert!(!item.is_directory);
        assert_eq!(item.method, yafm_archive::Method::Store);
        assert_eq!(item.compressed, item.size);
        assert!(!item.encrypted);
    }

    let gen8 = read_named(archive.as_mut(), "chunks/GEN8.bin");
    assert_eq!(gen8.len(), 60);
    assert_eq!(&gen8[..2], &[1, 17]);
    assert_eq!(u32::from_le_bytes(gen8[44..48].try_into().unwrap()), 2);
    assert_eq!(u32::from_le_bytes(gen8[48..52].try_into().unwrap()), 0);

    let strg = read_named(archive.as_mut(), "chunks/STRG.bin");
    assert_eq!(strg.len(), 48);
    assert_eq!(u32::from_le_bytes(strg[..4].try_into().unwrap()), 2);
    assert_eq!(fixture.strg_offset, {
        // The string chunk is stored verbatim, padding included.
        let pointer = u32::from_le_bytes(strg[4..8].try_into().unwrap());
        pointer as usize - 12
    });

    let test = read_named(archive.as_mut(), "chunks/TEST.bin");
    assert_eq!(test, fixture.test_payload);
    assert_eq!(read_named(archive.as_mut(), "chunks/MISC.bin"), b"abcdef");

    let test_index = entry(archive.as_ref(), "chunks/TEST.bin");
    assert_eq!(read_range(archive.as_mut(), test_index, 4, 5), b"chunk");
    assert_eq!(
        read_range(
            archive.as_mut(),
            test_index,
            fixture.test_payload.len() as u64 - 2,
            10
        ),
        [0, 0]
    );
    assert!(read_range(archive.as_mut(), test_index, 10_000, 10).is_empty());
    assert!(read_range(archive.as_mut(), test_index, 0, 0).is_empty());

    let strings = read_named(archive.as_mut(), "strings.txt");
    assert_eq!(strings, b"hello\nworld!\n");
    assert_eq!(range_named(archive.as_mut(), "strings.txt", 6, 5), b"world");

    let png = read_named(archive.as_mut(), "TXTR/0000.png");
    assert_eq!(png, fixture.png);
    let png_index = entry(archive.as_ref(), "TXTR/0000.png");
    assert_eq!(read_range(archive.as_mut(), png_index, 0, 8), PNG_MAGIC);
    assert_eq!(
        read_range(archive.as_mut(), png_index, png.len() as u64 - 4, 99),
        &png[png.len() - 4..]
    );

    let audio = read_named(archive.as_mut(), "AUDO/0000.wav");
    assert_eq!(audio, fixture.audio);
    let audio_entry = &archive.entries()[entry(archive.as_ref(), "AUDO/0000.wav")];
    assert_eq!(audio_entry.size, fixture.audio.len() as u64);
    assert_eq!(audio_entry.compressed, audio_entry.size);

    assert!(matches!(
        archive.extract(999, &mut Vec::new()),
        Err(Error::Other(_))
    ));
}

#[test]
fn gen9_parses_same_chunk_layout() {
    let fixture = build_fixture(b"GEN9");
    let (_dir, path) = write("data.win", &fixture.bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("a GEN9 archive");
    assert_eq!(archive.format(), Format::GameMaker);
    assert_eq!(read_named(archive.as_mut(), "chunks/GEN9.bin").len(), 60);
    assert_eq!(
        read_named(archive.as_mut(), "strings.txt"),
        b"hello\nworld!\n"
    );
    assert_eq!(read_named(archive.as_mut(), "TXTR/0000.png"), fixture.png);
    assert_eq!(read_named(archive.as_mut(), "AUDO/0000.wav"), fixture.audio);
}

#[test]
fn rejects_damaged_headers_chunks_and_boundaries() {
    let fixture = build_fixture(b"GEN8");
    let good = fixture.bytes;

    assert_damaged(b"FORM");
    assert_damaged(b"FORM\x08\x00\x00\x00GEN8\x01\x00\x00\x00");

    let mut bad_magic = good.clone();
    bad_magic[..4].copy_from_slice(b"NOPE");
    assert_damaged(&bad_magic);

    let mut past_end = good.clone();
    put_u32(&mut past_end, 4, (good.len() - 8 + 1) as u32);
    assert_damaged(&past_end);

    let mut trailing = good.clone();
    trailing.push(0);
    assert_damaged(&trailing);

    let mut short_form = good.clone();
    put_u32(&mut short_form, 4, (good.len() - 8 - 1) as u32);
    assert_damaged(&short_form);

    let mut oversized_first = good.clone();
    put_u32(&mut oversized_first, 12, 0xFFFF_FFF0);
    assert_damaged(&oversized_first);

    let mut oversized_last = good.clone();
    let last_header = good.len() - 6 - 8;
    put_u32(&mut oversized_last, last_header + 4, 0xFFFF_FFF0);
    assert_damaged(&oversized_last);

    let mut bad_name = good.clone();
    bad_name[last_header] = 0;
    assert_damaged(&bad_name);

    // A chunk header cut short at the end of the FORM payload.
    let mut cut_header = b"FORM".to_vec();
    let payload = {
        let mut body = Vec::new();
        body.extend_from_slice(b"GEN8");
        body.extend_from_slice(&4u32.to_le_bytes());
        body.extend_from_slice(&[0u8; 4]);
        body.extend_from_slice(b"STRG");
        body
    };
    cut_header.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    cut_header.extend_from_slice(&payload);
    assert_damaged(&cut_header);

    // A chunk payload cut short: shrink the final chunk while keeping FORM consistent.
    let mut truncated_payload = good[..good.len() - 3].to_vec();
    let truncated_len = (truncated_payload.len() - 8) as u32;
    put_u32(&mut truncated_payload, 4, truncated_len);
    assert_damaged(&truncated_payload);

    // The reader itself also refuses a FORM whose first chunk is not GEN8/GEN9.
    let mut wrong_first = b"FORM".to_vec();
    let payload = {
        let mut body = Vec::new();
        body.extend_from_slice(b"OPTN");
        body.extend_from_slice(&4u32.to_le_bytes());
        body.extend_from_slice(&[0u8; 4]);
        body
    };
    wrong_first.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    wrong_first.extend_from_slice(&payload);
    let (_dir, path) = write("wrong-first.win", &wrong_first);
    let result = yafm_archive::container::gamemaker::open(&path, OpenOptions::default());
    assert!(matches!(result, Err(Error::Damaged(_))));
}

#[test]
fn malformed_resource_tables_keep_raw_chunks_without_guessing() {
    let mut fixture = build_fixture(b"GEN8");
    // Point the STRG table outside the file; raw chunks must still open and extract, but no
    // decoded strings.txt can be trusted.
    let strg_at = fixture.strg_offset;
    put_u32(&mut fixture.bytes, strg_at, 1);
    put_u32(&mut fixture.bytes, strg_at + 4, 0xFFFF_FFF0);
    let (_dir, path) = write("bad-strg.win", &fixture.bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("raw chunks still readable");
    assert!(archive
        .entries()
        .iter()
        .all(|entry| entry.name != "strings.txt"));
    let raw = read_named(archive.as_mut(), "chunks/STRG.bin");
    assert_eq!(raw.len(), 48);
    assert_eq!(raw, &fixture.bytes[strg_at..strg_at + 48]);
}
