//! UEFI firmware volumes and capsules, against fixtures assembled field by field.

use std::io::Write;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};

use tempfile::TempDir;
use yafm_archive::codec::lzma;
use yafm_archive::container::uefi::signature as uefi_signature;
use yafm_archive::{detect, open, Archive, Error, Format, OpenOptions};

const FS2_GUID: [u8; 16] = [
    0x78, 0xE5, 0x8C, 0x8C, 0x3D, 0x8A, 0x1C, 0x4F, 0x99, 0x35, 0x89, 0x61, 0x85, 0xC3, 0x2D, 0xD3,
];
const FV_NAME_GUID: [u8; 16] = [
    0x12, 0x34, 0x56, 0x78, 0x9A, 0xBC, 0xDE, 0xF0, 0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77, 0x88,
];
const LZMA_GUID: [u8; 16] = [
    0x98, 0x58, 0x4E, 0xEE, 0x14, 0x39, 0x59, 0x42, 0x9D, 0x6E, 0xDC, 0x7B, 0xD7, 0x94, 0x03, 0xCF,
];
const FMP_CAPSULE_GUID: [u8; 16] = [
    0xED, 0xD5, 0xCB, 0x6D, 0x2D, 0xE8, 0x44, 0x4C, 0xBD, 0xA1, 0x71, 0x94, 0x19, 0x9A, 0xD9, 0x2A,
];

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn guid(seed: u8) -> [u8; 16] {
    let mut bytes = [0u8; 16];
    for (index, slot) in bytes.iter_mut().enumerate() {
        *slot = seed.wrapping_add(index as u8);
    }
    bytes
}

fn guid_text(bytes: &[u8; 16]) -> String {
    let data1 = u32::from_le_bytes(bytes[0..4].try_into().expect("four bytes"));
    let data2 = u16::from_le_bytes(bytes[4..6].try_into().expect("two bytes"));
    let data3 = u16::from_le_bytes(bytes[6..8].try_into().expect("two bytes"));
    format!(
        "{data1:08X}-{data2:04X}-{data3:04X}-{:02X}{:02X}-{:02X}{:02X}{:02X}{:02X}{:02X}{:02X}",
        bytes[8], bytes[9], bytes[10], bytes[11], bytes[12], bytes[13], bytes[14], bytes[15]
    )
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive.entries().iter().map(|entry| entry.name.clone()).collect()
}

fn index_of(archive: &dyn Archive, name: &str) -> usize {
    archive
        .entries()
        .iter()
        .position(|entry| entry.name == name)
        .unwrap_or_else(|| panic!("no member named {name} in {:?}", names(archive)))
}

fn read_all(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive.extract(index, &mut bytes).expect("a member");
    bytes
}

fn ui_payload(name: &str) -> Vec<u8> {
    let mut bytes = Vec::new();
    for unit in name.encode_utf16() {
        bytes.extend_from_slice(&unit.to_le_bytes());
    }
    bytes.extend_from_slice(&[0, 0]);
    bytes
}

fn section(section_type: u8, payload: &[u8]) -> Vec<u8> {
    let size = 4 + payload.len();
    assert!(size < 0x00FF_FFFF);
    let mut bytes = vec![
        (size & 0xFF) as u8,
        ((size >> 8) & 0xFF) as u8,
        ((size >> 16) & 0xFF) as u8,
        section_type,
    ];
    bytes.extend_from_slice(payload);
    bytes
}

fn sections(parts: &[Vec<u8>]) -> Vec<u8> {
    let mut bytes = Vec::new();
    for part in parts {
        bytes.extend_from_slice(part);
        while bytes.len() % 4 != 0 {
            bytes.push(0);
        }
    }
    bytes
}

fn compression_section(kind: u8, uncompressed_len: u32, payload: &[u8]) -> Vec<u8> {
    let mut data = Vec::new();
    data.extend_from_slice(&uncompressed_len.to_le_bytes());
    data.push(kind);
    data.extend_from_slice(payload);
    section(0x01, &data)
}

fn guided_section(guid: &[u8; 16], payload: &[u8], processing_required: bool) -> Vec<u8> {
    let size = 24 + payload.len();
    assert!(size < 0x00FF_FFFF);
    let mut bytes = vec![
        (size & 0xFF) as u8,
        ((size >> 8) & 0xFF) as u8,
        ((size >> 16) & 0xFF) as u8,
        0x02,
    ];
    bytes.extend_from_slice(guid);
    bytes.extend_from_slice(&24u16.to_le_bytes());
    bytes.extend_from_slice(&(if processing_required { 1u16 } else { 0u16 }).to_le_bytes());
    bytes.extend_from_slice(payload);
    bytes
}

#[derive(Clone)]
struct Sink(Arc<Mutex<Vec<u8>>>);

impl Write for Sink {
    fn write(&mut self, buf: &[u8]) -> std::io::Result<usize> {
        self.0.lock().expect("sink").extend_from_slice(buf);
        Ok(buf.len())
    }

    fn flush(&mut self) -> std::io::Result<()> {
        Ok(())
    }
}

fn lzma_stream(data: &[u8]) -> Vec<u8> {
    let sink = Sink(Arc::new(Mutex::new(Vec::new())));
    let writer: Box<dyn Write + Send> = Box::new(sink.clone());
    let mut writer = lzma::encoder(6, writer).expect("an LZMA encoder");
    writer.write_all(data).expect("LZMA input");
    writer.flush().expect("LZMA flush");
    drop(writer);
    let compressed = sink.0.lock().expect("sink").clone();

    let mut stream = Vec::new();
    stream.extend_from_slice(&lzma::properties(6));
    stream.extend_from_slice(&(data.len() as u64).to_le_bytes());
    stream.extend_from_slice(&compressed);
    stream
}

struct BitWriter {
    bytes: Vec<u8>,
    current: u8,
    bits: u8,
}

impl BitWriter {
    fn new() -> Self {
        Self {
            bytes: Vec::new(),
            current: 0,
            bits: 0,
        }
    }

    fn put(&mut self, value: u32, count: u32) {
        for shift in (0..count).rev() {
            self.current = (self.current << 1) | ((value >> shift) & 1) as u8;
            self.bits += 1;
            if self.bits == 8 {
                self.bytes.push(self.current);
                self.current = 0;
                self.bits = 0;
            }
        }
    }

    fn finish(mut self) -> Vec<u8> {
        if self.bits > 0 {
            self.current <<= 8 - self.bits;
            self.bytes.push(self.current);
        }
        self.bytes
    }
}

fn tiano_stream(data: &[u8], pbit: u32) -> Vec<u8> {
    assert!(data.len() <= usize::from(u16::MAX));
    let mut bits = BitWriter::new();
    bits.put(data.len() as u32, 16);
    // Single extra code-length symbol 10 -> every C length entry is 8 (10 - 2).
    bits.put(0, 5);
    bits.put(10, 5);
    // 256 entries of length 8; each consumes zero bits from the single-symbol extra table.
    bits.put(256, 9);
    // Single unused position symbol 0.
    bits.put(0, pbit);
    bits.put(0, pbit);
    for &byte in data {
        bits.put(u32::from(byte), 8);
    }
    let body = bits.finish();
    let mut stream = Vec::new();
    stream.extend_from_slice(&(body.len() as u32).to_le_bytes());
    stream.extend_from_slice(&(data.len() as u32).to_le_bytes());
    stream.extend_from_slice(&body);
    stream
}

/// Compresses a RAW section with a twenty-byte `A` payload using literals and a copy match.
fn tiano_match_stream(pbit: u32) -> Vec<u8> {
    let output_len = 24u32;
    let symbols = [0u16, 1, 2, 3, 24, 25, 65, 269];
    let mut bits = BitWriter::new();
    bits.put(9, 16);
    // Extra table: symbol 0 and symbol 5 both get one-bit codes.
    bits.put(6, 5);
    bits.put(1, 3);
    bits.put(0, 3);
    bits.put(0, 3);
    bits.put(2, 2);
    bits.put(1, 3);
    // Char&Len length array: symbols 0,1,2,3,24,25,65,269 have length 3 (entry symbol 5).
    bits.put(270, 9);
    for index in 0..=269u16 {
        bits.put(if symbols.contains(&index) { 1 } else { 0 }, 1);
    }
    // Position table: four two-bit symbols; the match uses symbol 2 and a one bit offset.
    bits.put(4, pbit);
    bits.put(2, 3);
    bits.put(2, 3);
    bits.put(2, 3);
    bits.put(2, 3);
    for symbol in [24u16, 0, 0, 25, 65, 65, 65, 65, 269] {
        let code = symbols
            .iter()
            .position(|candidate| *candidate == symbol)
            .expect("a coded symbol") as u32;
        bits.put(code, 3);
    }
    bits.put(2, 2);
    bits.put(1, 1);
    let body = bits.finish();
    let mut stream = Vec::new();
    stream.extend_from_slice(&(body.len() as u32).to_le_bytes());
    stream.extend_from_slice(&output_len.to_le_bytes());
    stream.extend_from_slice(&body);
    stream
}

fn ffs_file(guid: &[u8; 16], file_type: u8, attributes: u8, data: &[u8]) -> Vec<u8> {
    let size = 24 + data.len();
    assert!(size < 0x00FF_FFFF);
    let mut bytes = vec![0u8; 24];
    bytes[0..16].copy_from_slice(guid);
    bytes[17] = 0xAA;
    bytes[18] = file_type;
    bytes[19] = attributes;
    bytes[20..23].copy_from_slice(&[
        (size & 0xFF) as u8,
        ((size >> 8) & 0xFF) as u8,
        ((size >> 16) & 0xFF) as u8,
    ]);
    bytes[23] = 0xF8;

    // Header checksum: the State and File checksum bytes are treated as zero.
    bytes[17] = 0;
    bytes[23] = 0;
    let sum = bytes[..24]
        .iter()
        .fold(0u8, |sum, byte| sum.wrapping_add(*byte));
    bytes[16] = 0u8.wrapping_sub(sum);
    bytes[17] = 0xAA;
    bytes[23] = 0xF8;

    bytes.extend_from_slice(data);
    bytes
}

fn align8(value: usize) -> usize {
    (value + 7) & !7
}

fn firmware_volume(files: &[Vec<u8>], extended: bool) -> Vec<u8> {
    let header_length = 72usize;
    let ext_size = if extended { 20usize } else { 0 };
    let ext_offset = if extended { header_length } else { 0 };
    let start = align8(header_length + ext_size);
    let mut positions = Vec::new();
    let mut at = start;
    for file in files {
        at = align8(at);
        positions.push(at);
        at += file.len();
    }
    let total = align8(at + 32);
    let mut image = vec![0xFFu8; total];
    image[0..16].fill(0);
    image[16..32].copy_from_slice(&FS2_GUID);
    image[32..40].copy_from_slice(&(total as u64).to_le_bytes());
    image[40..44].copy_from_slice(b"_FVH");
    image[44..48].copy_from_slice(&0x0000_0800u32.to_le_bytes());
    image[48..50].copy_from_slice(&(header_length as u16).to_le_bytes());
    image[50..52].fill(0);
    image[52..54].copy_from_slice(&(ext_offset as u16).to_le_bytes());
    image[54] = 0;
    image[55] = 2;
    image[56..60].copy_from_slice(&1u32.to_le_bytes());
    image[60..64].copy_from_slice(&(total as u32).to_le_bytes());
    image[64..72].fill(0);
    if extended {
        image[72..88].copy_from_slice(&FV_NAME_GUID);
        image[88..92].copy_from_slice(&(ext_size as u32).to_le_bytes());
    }
    for (position, file) in positions.into_iter().zip(files) {
        image[position..position + file.len()].copy_from_slice(file);
    }
    let mut sum = 0u32;
    for pair in image[..header_length].chunks_exact(2) {
        sum += u32::from(u16::from_le_bytes([pair[0], pair[1]]));
    }
    let checksum = (0u32.wrapping_sub(sum) & 0xFFFF) as u16;
    image[50..52].copy_from_slice(&checksum.to_le_bytes());
    image
}

fn capsule(guid: &[u8; 16], header_extra: &[u8], flags: u32, payload: &[u8]) -> Vec<u8> {
    let header_size = 28 + header_extra.len();
    let mut bytes = Vec::new();
    bytes.extend_from_slice(guid);
    bytes.extend_from_slice(&(header_size as u32).to_le_bytes());
    bytes.extend_from_slice(&flags.to_le_bytes());
    bytes.extend_from_slice(&((header_size + payload.len()) as u32).to_le_bytes());
    bytes.extend_from_slice(header_extra);
    bytes.extend_from_slice(payload);
    bytes
}

fn expect_damaged(bytes: &[u8]) {
    let (_dir, path) = write("damaged.bin", bytes);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected Damaged, got {other:?}"),
        Ok(_) => panic!("expected Damaged, but the image opened"),
    }
}

#[test]
fn a_firmware_volume_lists_ui_named_files_sections_and_raw_files() {
    let pe = b"MZ\x90\x00PE-IMAGE".to_vec();
    let raw = b"RAW-PAYLOAD".to_vec();
    let driver_guid = guid(0x10);
    let driver = ffs_file(
        &driver_guid,
        0x07,
        0,
        &sections(&[
            section(0x15, &ui_payload("Hello Driver")),
            section(0x10, &pe),
        ]),
    );
    let raw_guid = guid(0x20);
    let raw_file = ffs_file(&raw_guid, 0x01, 0, &raw);
    let data_guid = guid(0x30);
    let data_file = ffs_file(
        &data_guid,
        0x02,
        0,
        &sections(&[
            section(0x15, &ui_payload("Data File")),
            section(0x19, &raw),
        ]),
    );
    let aligned_guid = guid(0x40);
    let aligned_file = ffs_file(
        &aligned_guid,
        0x02,
        0x10,
        &sections(&[
            section(0x15, &ui_payload("Aligned File")),
            section(0x19, b"aligned"),
        ]),
    );
    let image = firmware_volume(&[driver, raw_file, data_file, aligned_file], false);
    let (_dir, path) = write("firmware.fd", &image);

    assert_eq!(detect(&path).expect("a format"), Format::UefiFirmware);
    let mut archive = open(&path, OpenOptions::default()).expect("the firmware volume");
    assert_eq!(archive.format(), Format::UefiFirmware);

    let hello = index_of(archive.as_ref(), "Hello Driver");
    assert!(archive.entries()[hello].is_directory);
    let pe_index = index_of(archive.as_ref(), "Hello Driver/PE32.bin");
    assert_eq!(read_all(archive.as_mut(), pe_index), pe);
    let ui_index = index_of(archive.as_ref(), "Hello Driver/UI.txt");
    assert_eq!(read_all(archive.as_mut(), ui_index), ui_payload("Hello Driver"));

    let mut slice = Vec::new();
    archive
        .extract_range(pe_index, 2, 4, &mut slice)
        .expect("a range of the PE section");
    assert_eq!(slice, &pe[2..6]);

    let raw_name = guid_text(&raw_guid);
    let raw_index = index_of(archive.as_ref(), &raw_name);
    assert!(!archive.entries()[raw_index].is_directory);
    assert_eq!(read_all(archive.as_mut(), raw_index), raw);

    let data_raw = index_of(archive.as_ref(), "Data File/RAW.bin");
    assert_eq!(read_all(archive.as_mut(), data_raw), raw);

    let aligned_raw = index_of(archive.as_ref(), "Aligned File/RAW.bin");
    assert_eq!(read_all(archive.as_mut(), aligned_raw), b"aligned");
}

#[test]
fn a_firmware_volume_skips_its_extended_header() {
    let file_guid = guid(0x50);
    let image = firmware_volume(
        &[ffs_file(&file_guid, 0x01, 0, b"EXTENDED-HEADER")],
        true,
    );
    let (_dir, path) = write("extended.fd", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("the firmware volume");
    let index = index_of(archive.as_ref(), &guid_text(&file_guid));
    assert_eq!(read_all(archive.as_mut(), index), b"EXTENDED-HEADER");
}

#[test]
fn a_nested_firmware_volume_is_unpacked_into_the_tree() {
    let inner_guid = guid(0x61);
    let inner = firmware_volume(&[ffs_file(&inner_guid, 0x01, 0, b"NESTED-INNER")], false);
    let outer_file = ffs_file(
        &guid(0x60),
        0x0B,
        0,
        &sections(&[
            section(0x15, &ui_payload("Nested Container")),
            section(0x17, &inner),
        ]),
    );
    let image = firmware_volume(&[outer_file], false);
    let (_dir, path) = write("nested.fd", &image);

    let mut archive = open(&path, OpenOptions::default()).expect("the nested firmware volume");
    let nested = format!("Nested Container/FV/{}", guid_text(&inner_guid));
    let index = index_of(archive.as_ref(), &nested);
    assert_eq!(read_all(archive.as_mut(), index), b"NESTED-INNER");
}

#[test]
fn an_lzma_guid_defined_section_is_decompressed() {
    let inner_stream = sections(&[
        section(0x15, &ui_payload("Packed Image")),
        section(0x19, b"lzma-data"),
    ]);
    let compressed = lzma_stream(&inner_stream);
    let file = ffs_file(
        &guid(0x70),
        0x02,
        0,
        &sections(&[guided_section(&LZMA_GUID, &compressed, true)]),
    );
    let image = firmware_volume(&[file], false);
    let (_dir, path) = write("lzma.fd", &image);

    let mut archive = open(&path, OpenOptions::default()).expect("the LZMA firmware volume");
    let packed = index_of(archive.as_ref(), "Packed Image");
    assert!(archive.entries()[packed].is_directory);
    let raw_index = index_of(archive.as_ref(), "Packed Image/LZMA/RAW.bin");
    assert_eq!(read_all(archive.as_mut(), raw_index), b"lzma-data");
    let ui_index = index_of(archive.as_ref(), "Packed Image/LZMA/UI.txt");
    assert_eq!(read_all(archive.as_mut(), ui_index), ui_payload("Packed Image"));
}

#[test]
fn compression_sections_and_unsupported_sections_are_exposed() {
    let inner = sections(&[section(0x19, b"inner-raw")]);
    let plain = compression_section(0, inner.len() as u32, &inner);
    let unknown_kind = compression_section(2, 1234, b"not-really-compressed");
    let unknown_guid = guid(0x92);
    let guided = guided_section(&unknown_guid, b"vendor-bytes", true);

    let plain_file = ffs_file(
        &guid(0x80),
        0x02,
        0,
        &sections(&[
            section(0x15, &ui_payload("Plain Packed")),
            plain,
        ]),
    );
    let opaque_file = ffs_file(
        &guid(0x81),
        0x02,
        0,
        &sections(&[
            section(0x15, &ui_payload("Opaque")),
            unknown_kind,
            guided,
        ]),
    );
    let image = firmware_volume(&[plain_file, opaque_file], false);
    let (_dir, path) = write("sections.fd", &image);

    let mut archive = open(&path, OpenOptions::default()).expect("the section firmware volume");
    let raw_index = index_of(archive.as_ref(), "Plain Packed/compressed/RAW.bin");
    assert_eq!(read_all(archive.as_mut(), raw_index), b"inner-raw");

    let unknown_index = index_of(archive.as_ref(), "Opaque/compressed");
    assert_eq!(archive.entries()[unknown_index].size, 1234);
    let mut sink = Vec::new();
    match archive.extract(unknown_index, &mut sink) {
        Err(Error::Unsupported(reason)) => assert!(reason.contains("compression type 2")),
        other => panic!("expected Unsupported, got {other:?}"),
    }

    let unknown_name = format!("{}.bin", guid_text(&unknown_guid));
    let guided_index = index_of(archive.as_ref(), &format!("Opaque/{unknown_name}"));
    match archive.extract(guided_index, &mut sink) {
        Err(Error::Unsupported(reason)) => {
            assert!(reason.contains(&guid_text(&unknown_guid)))
        }
        other => panic!("expected Unsupported, got {other:?}"),
    }
}

#[test]
fn standard_compression_sections_are_decompressed_and_name_nested_sections() {
    let inner = sections(&[
        section(0x15, &ui_payload("Inner Driver")),
        section(0x19, b"standard-payload"),
    ]);
    let compressed = tiano_stream(&inner, 4);
    let file = ffs_file(
        &guid(0x71),
        0x02,
        0,
        &sections(&[compression_section(1, inner.len() as u32, &compressed)]),
    );
    let image = firmware_volume(&[file], false);
    let (_dir, path) = write("standard.fd", &image);

    let mut archive = open(&path, OpenOptions::default()).expect("the compressed firmware volume");
    let packed = index_of(archive.as_ref(), "Inner Driver");
    assert!(archive.entries()[packed].is_directory);
    let raw_index = index_of(archive.as_ref(), "Inner Driver/compressed/RAW.bin");
    assert_eq!(read_all(archive.as_mut(), raw_index), b"standard-payload");
    let ui_index = index_of(archive.as_ref(), "Inner Driver/compressed/UI.txt");
    assert_eq!(
        read_all(archive.as_mut(), ui_index),
        ui_payload("Inner Driver")
    );
}

#[test]
fn tiano_five_bit_position_tables_are_decompressed() {
    let inner = sections(&[
        section(0x15, &ui_payload("Tiano Packed")),
        section(0x19, b"tiano-payload"),
    ]);
    let compressed = tiano_stream(&inner, 5);
    let file = ffs_file(
        &guid(0x72),
        0x02,
        0,
        &sections(&[compression_section(1, inner.len() as u32, &compressed)]),
    );
    let image = firmware_volume(&[file], false);
    let (_dir, path) = write("tiano.fd", &image);

    let mut archive = open(&path, OpenOptions::default()).expect("the Tiano firmware volume");
    let raw_index = index_of(archive.as_ref(), "Tiano Packed/compressed/RAW.bin");
    assert_eq!(read_all(archive.as_mut(), raw_index), b"tiano-payload");
}

#[test]
fn standard_compression_copy_matches_are_decoded() {
    let decoded_len = 24u32;
    let compressed = tiano_match_stream(4);
    let file = ffs_file(
        &guid(0x73),
        0x02,
        0,
        &sections(&[
            section(0x15, &ui_payload("Matched Packed")),
            compression_section(1, decoded_len, &compressed),
        ]),
    );
    let image = firmware_volume(&[file], false);
    let (_dir, path) = write("matched.fd", &image);

    let mut archive = open(&path, OpenOptions::default()).expect("the matched firmware volume");
    let raw_index = index_of(archive.as_ref(), "Matched Packed/compressed/RAW.bin");
    assert_eq!(
        read_all(archive.as_mut(), raw_index),
        b"AAAAAAAAAAAAAAAAAAAA"
    );
}

#[test]
fn damaged_standard_compression_is_rejected() {
    let short = compression_section(1, 100, b"short");
    let file = ffs_file(
        &guid(0x74),
        0x02,
        0,
        &sections(&[
            section(0x15, &ui_payload("Bad Standard")),
            short,
        ]),
    );
    let image = firmware_volume(&[file], false);
    let (_dir, path) = write("bad-standard.fd", &image);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected Damaged, got {other:?}"),
        Ok(_) => panic!("expected Damaged, but the image opened"),
    }

    let inner = sections(&[section(0x19, b"size-mismatch")]);
    let compressed = tiano_stream(&inner, 4);
    let mismatch = compression_section(1, inner.len() as u32 + 1, &compressed);
    let file = ffs_file(
        &guid(0x75),
        0x02,
        0,
        &sections(&[
            section(0x15, &ui_payload("Wrong Size")),
            mismatch,
        ]),
    );
    let image = firmware_volume(&[file], false);
    let (_dir, path) = write("wrong-size.fd", &image);
    match open(&path, OpenOptions::default()) {
        Err(Error::Damaged(_)) => {}
        Err(other) => panic!("expected Damaged, got {other:?}"),
        Ok(_) => panic!("expected Damaged, but the image opened"),
    }
}

#[test]
fn a_capsule_exposes_the_firmware_volume_it_wraps() {
    let file_guid = guid(0xa0);
    let fv = firmware_volume(&[ffs_file(&file_guid, 0x01, 0, b"CAPSULE-FV")], false);
    let image = capsule(&FMP_CAPSULE_GUID, &[], 0x0001_0000, &fv);
    let (_dir, path) = write("update.cap", &image);

    assert_eq!(detect(&path).expect("a format"), Format::UefiCapsule);
    let mut archive = open(&path, OpenOptions::default()).expect("the capsule");
    assert_eq!(archive.format(), Format::UefiCapsule);
    let index = index_of(archive.as_ref(), &guid_text(&file_guid));
    assert_eq!(read_all(archive.as_mut(), index), b"CAPSULE-FV");
}

#[test]
fn a_capsule_without_a_firmware_volume_exposes_raw_payload_bytes() {
    let payload = b"not a firmware volume";
    let image = capsule(&FMP_CAPSULE_GUID, &[0, 0, 0, 0], 0, payload);
    let (_dir, path) = write("raw.cap", &image);
    let mut archive = open(&path, OpenOptions::default()).expect("the capsule");
    assert_eq!(names(archive.as_ref()), vec!["payload.bin".to_string()]);
    assert_eq!(read_all(archive.as_mut(), 0), payload);
}

#[test]
fn a_capsule_with_an_unknown_guid_is_recognised_by_its_inner_firmware_volume() {
    let file_guid = guid(0xb0);
    let fv = firmware_volume(&[ffs_file(&file_guid, 0x01, 0, b"UNKNOWN-GUID")], false);
    let image = capsule(&guid(0xcc), &[], 0, &fv);
    let (_dir, path) = write("vendor.cap", &image);

    assert_eq!(detect(&path).expect("a format"), Format::UefiCapsule);
    let mut archive = open(&path, OpenOptions::default()).expect("the vendor capsule");
    let index = index_of(archive.as_ref(), &guid_text(&file_guid));
    assert_eq!(read_all(archive.as_mut(), index), b"UNKNOWN-GUID");
}

#[test]
fn truncated_and_damaged_uefi_images_are_rejected() {
    let image = firmware_volume(&[ffs_file(&guid(0x90), 0x01, 0, b"PAYLOAD")], false);
    expect_damaged(&image[..image.len() - 8]);

    let mut bad_file_size = image.clone();
    let file_at = 72usize;
    bad_file_size[file_at + 20..file_at + 23].copy_from_slice(&[0xFF, 0xFF, 0x0F]);
    expect_damaged(&bad_file_size);

    let sectioned = ffs_file(
        &guid(0x91),
        0x02,
        0,
        &sections(&[
            section(0x15, &ui_payload("Damaged Section")),
            section(0x19, b"x"),
        ]),
    );
    let mut bad_section = firmware_volume(&[sectioned], false);
    let section_at = 72 + 24;
    bad_section[section_at..section_at + 3].copy_from_slice(&[0xFF, 0xFF, 0x0F]);
    expect_damaged(&bad_section);

    let fv = firmware_volume(&[ffs_file(&guid(0x92), 0x01, 0, b"CAP")], false);
    let capsule = capsule(&FMP_CAPSULE_GUID, &[], 0, &fv);
    expect_damaged(&capsule[..capsule.len() - 4]);
}

#[test]
fn signatures_reject_lookalikes() {
    assert_eq!(uefi_signature(&[]), None);
    assert_eq!(uefi_signature(&[0u8; 64]), None);

    let mut fv_like = vec![0u8; 128];
    fv_like[40..44].copy_from_slice(b"_FVH");
    assert_eq!(uefi_signature(&fv_like), None);

    let mut good = firmware_volume(&[ffs_file(&guid(1), 0x01, 0, b"x")], false);
    good[50] ^= 0x01;
    assert_eq!(uefi_signature(&good), None);
    assert_eq!(uefi_signature(&good[..40]), None);

    let mut bad_capsule_header = vec![0u8; 64];
    bad_capsule_header[..16].copy_from_slice(&FMP_CAPSULE_GUID);
    bad_capsule_header[16..20].copy_from_slice(&12u32.to_le_bytes());
    bad_capsule_header[24..28].copy_from_slice(&40u32.to_le_bytes());
    assert_eq!(uefi_signature(&bad_capsule_header), None);

    let mut unknown_guid = vec![0u8; 128];
    unknown_guid[..16].copy_from_slice(&guid(0xdd));
    unknown_guid[16..20].copy_from_slice(&28u32.to_le_bytes());
    unknown_guid[24..28].copy_from_slice(&128u32.to_le_bytes());
    unknown_guid[28..].fill(0xAA);
    assert_eq!(uefi_signature(&unknown_guid), None);

    let good_capsule = capsule(&FMP_CAPSULE_GUID, &[], 0, b"payload");
    assert_eq!(uefi_signature(&good_capsule), Some(Format::UefiCapsule));
}
