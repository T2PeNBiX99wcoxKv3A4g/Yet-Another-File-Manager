//! Executable and object containers: ELF, PE, COFF and TE.
//!
//! Every fixture is assembled byte by byte, so the tests exercise the parsers without external
//! tools. The sections carry real payloads so extraction and ranged extraction can be checked
//! against the bytes the headers point at.

use std::fs;
use std::path::{Path, PathBuf};

use tempfile::TempDir;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

fn write(dir: &TempDir, name: &str, bytes: &[u8]) -> PathBuf {
    let path = dir.path().join(name);
    fs::write(&path, bytes).expect("the fixture is written");
    path
}

fn open_error(path: &Path) -> Error {
    match open(path, OpenOptions::default()) {
        Ok(_) => panic!("{} should not open", path.display()),
        Err(error) => error,
    }
}

fn extract(archive: &mut dyn Archive, index: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive.extract(index, &mut out).expect("the member reads");
    out
}

fn extract_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut out = Vec::new();
    archive
        .extract_range(index, offset, len, &mut out)
        .expect("the range reads");
    out
}

fn put_le16(bytes: &mut [u8], at: usize, value: u16) {
    bytes[at..at + 2].copy_from_slice(&value.to_le_bytes());
}

fn put_le32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_le_bytes());
}

fn put_le64(bytes: &mut [u8], at: usize, value: u64) {
    bytes[at..at + 8].copy_from_slice(&value.to_le_bytes());
}

fn put_be16(bytes: &mut [u8], at: usize, value: u16) {
    bytes[at..at + 2].copy_from_slice(&value.to_be_bytes());
}

fn put_be32(bytes: &mut [u8], at: usize, value: u32) {
    bytes[at..at + 4].copy_from_slice(&value.to_be_bytes());
}

fn align8(value: usize) -> usize {
    (value + 7) & !7
}

// ---------------------------------------------------------------------------------------------
// ELF
// ---------------------------------------------------------------------------------------------

const ELF64_TEXT: &[u8] = b"\x90\x90\xc3\x00\x55\x48\x89\xe5\x5d\xc3\x0f\x1f\x00\x00\x00\x00";
const ELF64_DATA: &[u8] = b"ELF-DATA-123";
const ELF64_SHSTR: &[u8] = b"\0.text\0.data\0.bss\0.shstrtab\0";

fn elf64_sh_at() -> usize {
    align8(64 + ELF64_TEXT.len() + ELF64_DATA.len() + ELF64_SHSTR.len())
}

fn put_elf64_section(
    bytes: &mut [u8],
    table_at: usize,
    index: usize,
    name: u32,
    kind: u32,
    flags: u64,
    offset: u64,
    size: u64,
    link: u32,
    info: u32,
) {
    let at = table_at + index * 64;
    put_le32(bytes, at, name);
    put_le32(bytes, at + 4, kind);
    put_le64(bytes, at + 8, flags);
    put_le64(bytes, at + 24, offset);
    put_le64(bytes, at + 32, size);
    put_le32(bytes, at + 40, link);
    put_le32(bytes, at + 44, info);
    put_le64(bytes, at + 48, 1);
}

fn elf64_fixture() -> Vec<u8> {
    let text_at = 64;
    let data_at = text_at + ELF64_TEXT.len();
    let shstr_at = data_at + ELF64_DATA.len();
    let table_at = elf64_sh_at();
    let count = 5;
    let mut bytes = vec![0u8; table_at + 64 * count];
    bytes[..16].copy_from_slice(&[0x7F, b'E', b'L', b'F', 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    put_le16(&mut bytes, 16, 2);
    put_le16(&mut bytes, 18, 62);
    put_le32(&mut bytes, 20, 1);
    put_le64(&mut bytes, 24, 0x401000);
    put_le64(&mut bytes, 40, table_at as u64);
    put_le16(&mut bytes, 52, 64);
    put_le16(&mut bytes, 54, 56);
    put_le16(&mut bytes, 58, 64);
    put_le16(&mut bytes, 60, count as u16);
    put_le16(&mut bytes, 62, 4);

    bytes[text_at..text_at + ELF64_TEXT.len()].copy_from_slice(ELF64_TEXT);
    bytes[data_at..data_at + ELF64_DATA.len()].copy_from_slice(ELF64_DATA);
    bytes[shstr_at..shstr_at + ELF64_SHSTR.len()].copy_from_slice(ELF64_SHSTR);

    put_elf64_section(&mut bytes, table_at, 1, 1, 1, 6, text_at as u64, ELF64_TEXT.len() as u64, 0, 0);
    put_elf64_section(&mut bytes, table_at, 2, 7, 1, 3, data_at as u64, ELF64_DATA.len() as u64, 0, 0);
    put_elf64_section(&mut bytes, table_at, 3, 13, 8, 3, (data_at + ELF64_DATA.len()) as u64, 0x100, 0, 0);
    put_elf64_section(&mut bytes, table_at, 4, 18, 3, 0, shstr_at as u64, ELF64_SHSTR.len() as u64, 0, 0);
    bytes
}

#[test]
fn elf_lists_sections_and_extracts_ranges() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "program.elf", &elf64_fixture());
    assert_eq!(detect(&path).expect("a format"), Format::Elf);

    let mut archive = open(&path, OpenOptions::default()).expect("the ELF opens");
    assert_eq!(archive.format(), Format::Elf);
    let entries = archive.entries();
    assert_eq!(entries.len(), 4);
    let expected = [
        (".text", ELF64_TEXT.len() as u64, 6u32),
        (".data", ELF64_DATA.len() as u64, 3),
        (".bss", 0, 3),
        (".shstrtab", ELF64_SHSTR.len() as u64, 0),
    ];
    for (index, (name, size, attributes)) in expected.iter().enumerate() {
        let entry = &entries[index];
        assert_eq!(entry.index, index);
        assert_eq!(entry.name, *name);
        assert_eq!(entry.size, *size);
        assert_eq!(entry.compressed, *size);
        assert_eq!(entry.crc32, 0);
        assert_eq!(entry.method, Method::Store);
        assert_eq!(entry.attributes, *attributes);
        assert!(!entry.is_directory);
        assert!(!entry.encrypted);
        assert_eq!(entry.modified, None);
    }

    assert_eq!(extract(&mut *archive, 0), ELF64_TEXT);
    assert_eq!(extract(&mut *archive, 1), ELF64_DATA);
    assert!(extract(&mut *archive, 2).is_empty());
    assert_eq!(extract(&mut *archive, 3), ELF64_SHSTR);

    assert_eq!(extract_range(&mut *archive, 0, 2, 5), ELF64_TEXT[2..7]);
    assert_eq!(
        extract_range(&mut *archive, 1, 4, 100),
        ELF64_DATA[4..]
    );
    assert!(extract_range(&mut *archive, 1, ELF64_DATA.len() as u64, 10).is_empty());

    let mut sink = Vec::new();
    assert!(archive.extract(99, &mut sink).is_err());
    assert!(archive.extract_range(99, 0, 1, &mut sink).is_err());
}

const ELF32_BE_PAYLOAD: &[u8] = b"BIG-ENDIAN-SEGMENT";

fn elf32_be_segment_fixture() -> Vec<u8> {
    const EH: usize = 52;
    const PH: usize = 32;
    let segment_at = EH + PH;
    let mut bytes = vec![0u8; segment_at + ELF32_BE_PAYLOAD.len()];
    bytes[..16].copy_from_slice(&[0x7F, b'E', b'L', b'F', 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    put_be16(&mut bytes, 16, 2);
    put_be16(&mut bytes, 18, 2);
    put_be32(&mut bytes, 20, 1);
    put_be32(&mut bytes, 24, 0x1000);
    put_be32(&mut bytes, 28, EH as u32);
    put_be32(&mut bytes, 32, 0);
    put_be32(&mut bytes, 36, 0);
    put_be16(&mut bytes, 40, EH as u16);
    put_be16(&mut bytes, 42, PH as u16);
    put_be16(&mut bytes, 44, 1);
    put_be16(&mut bytes, 46, 0);
    put_be16(&mut bytes, 48, 0);
    put_be16(&mut bytes, 50, 0);

    put_be32(&mut bytes, EH, 1);
    put_be32(&mut bytes, EH + 4, segment_at as u32);
    put_be32(&mut bytes, EH + 8, 0x1000);
    put_be32(&mut bytes, EH + 12, 0x1000);
    put_be32(&mut bytes, EH + 16, ELF32_BE_PAYLOAD.len() as u32);
    put_be32(&mut bytes, EH + 20, ELF32_BE_PAYLOAD.len() as u32);
    put_be32(&mut bytes, EH + 24, 5);
    put_be32(&mut bytes, EH + 28, 0x1000);
    bytes[segment_at..].copy_from_slice(ELF32_BE_PAYLOAD);
    bytes
}

#[test]
fn elf32_big_endian_segments_are_exposed_when_no_sections_exist() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "segments.elf", &elf32_be_segment_fixture());
    assert_eq!(detect(&path).expect("a format"), Format::Elf);

    let mut archive = open(&path, OpenOptions::default()).expect("the ELF opens");
    assert_eq!(archive.format(), Format::Elf);
    assert_eq!(archive.entries().len(), 1);
    let entry = &archive.entries()[0];
    assert_eq!(entry.name, "segment0");
    assert_eq!(entry.size, ELF32_BE_PAYLOAD.len() as u64);
    assert_eq!(entry.compressed, entry.size);
    assert_eq!(entry.attributes, 5);
    assert_eq!(entry.method, Method::Store);
    assert_eq!(extract(&mut *archive, 0), ELF32_BE_PAYLOAD);
    assert_eq!(
        extract_range(&mut *archive, 0, 4, 8),
        ELF32_BE_PAYLOAD[4..12]
    );
}

const EXT_TEXT: &[u8] = b"EXTENDED-ELF-DATA";
const EXT_SHSTR: &[u8] = b"\0.text\0.shstrtab\0";

fn elf64_extended_fixture() -> Vec<u8> {
    let text_at = 64;
    let shstr_at = text_at + EXT_TEXT.len();
    let table_at = align8(shstr_at + EXT_SHSTR.len());
    let count = 3;
    let ph_at = table_at + 64 * count;
    let mut bytes = vec![0u8; ph_at + 56];
    bytes[..16].copy_from_slice(&[0x7F, b'E', b'L', b'F', 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    put_le16(&mut bytes, 16, 2);
    put_le16(&mut bytes, 18, 62);
    put_le32(&mut bytes, 20, 1);
    put_le64(&mut bytes, 32, ph_at as u64);
    put_le64(&mut bytes, 40, table_at as u64);
    put_le16(&mut bytes, 52, 64);
    put_le16(&mut bytes, 54, 56);
    put_le16(&mut bytes, 56, 0xFFFF);
    put_le16(&mut bytes, 58, 64);
    put_le16(&mut bytes, 60, 0);
    put_le16(&mut bytes, 62, 0xFFFF);

    bytes[text_at..text_at + EXT_TEXT.len()].copy_from_slice(EXT_TEXT);
    bytes[shstr_at..shstr_at + EXT_SHSTR.len()].copy_from_slice(EXT_SHSTR);

    put_elf64_section(&mut bytes, table_at, 0, 0, 0, 0, 0, count as u64, 2, 1);
    put_elf64_section(
        &mut bytes,
        table_at,
        1,
        1,
        1,
        6,
        text_at as u64,
        EXT_TEXT.len() as u64,
        0,
        0,
    );
    put_elf64_section(
        &mut bytes,
        table_at,
        2,
        7,
        3,
        0,
        shstr_at as u64,
        EXT_SHSTR.len() as u64,
        0,
        0,
    );

    let ph = ph_at;
    put_le32(&mut bytes, ph, 1);
    put_le32(&mut bytes, ph + 4, 4);
    put_le64(&mut bytes, ph + 8, text_at as u64);
    put_le64(&mut bytes, ph + 32, EXT_TEXT.len() as u64);
    put_le64(&mut bytes, ph + 40, EXT_TEXT.len() as u64);
    bytes
}

#[test]
fn elf_extended_numbering_is_understood() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "extended.elf", &elf64_extended_fixture());
    assert_eq!(detect(&path).expect("a format"), Format::Elf);

    let mut archive = open(&path, OpenOptions::default()).expect("the ELF opens");
    let names: Vec<&str> = archive.entries().iter().map(|entry| entry.name.as_str()).collect();
    assert_eq!(names, [".text", ".shstrtab"]);
    assert_eq!(archive.entries()[0].size, EXT_TEXT.len() as u64);
    assert_eq!(extract(&mut *archive, 0), EXT_TEXT);
    assert_eq!(extract(&mut *archive, 1), EXT_SHSTR);
    assert_eq!(
        extract_range(&mut *archive, 0, 9, 4),
        EXT_TEXT[9..13]
    );
}

#[test]
fn elf_damage_is_rejected() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let full = elf64_fixture();

    let path = write(&dir, "cut.elf", &full[..40]);
    assert_eq!(detect(&path).expect("a format"), Format::Elf);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    bytes[4] = 3;
    let path = write(&dir, "class.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    bytes[5] = 3;
    let path = write(&dir, "endian.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 52, 60);
    let path = write(&dir, "ehsize.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le64(&mut bytes, 40, 0x100000);
    let path = write(&dir, "section-table.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let sh_at = elf64_sh_at();
    let mut bytes = full.clone();
    put_le64(&mut bytes, sh_at + 64 + 32, 0x100000);
    let path = write(&dir, "section-data.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le32(&mut bytes, sh_at + 64, 0xFFFF);
    let path = write(&dir, "section-name.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 62, 99);
    let path = write(&dir, "name-table.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 18, 0xFFFF);
    let path = write(&dir, "machine.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Unsupported(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 16, 0xFE00);
    let path = write(&dir, "type.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Unsupported(_)));

    let mut bytes = elf32_be_segment_fixture();
    put_be32(&mut bytes, 52 + 4, 0x100000);
    let path = write(&dir, "segment-table.elf", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let bytes = elf32_be_segment_fixture();
    let path = write(&dir, "segment-cut.elf", &bytes[..bytes.len() - 4]);
    assert!(matches!(open_error(&path), Error::Damaged(_)));
}

// ---------------------------------------------------------------------------------------------
// PE
// ---------------------------------------------------------------------------------------------

const PE32_PE_AT: usize = 0x80;
const PE32_COFF_AT: usize = PE32_PE_AT + 4;
const PE32_OPT_AT: usize = PE32_COFF_AT + 20;
const PE32_OPT_SIZE: usize = 224;
const PE32_SECTIONS_AT: usize = PE32_OPT_AT + PE32_OPT_SIZE;
const PE32_TIMESTAMP: u32 = 0x6500_0000;

const PE32_TEXT: &[u8] = b"PE-TEXT-PAYLOAD!";
const PE32_DATA: &[u8] = b"PE-DATA";

fn put_section_header(
    bytes: &mut [u8],
    at: usize,
    name: &[u8; 8],
    virtual_size: u32,
    raw_size: u32,
    raw_offset: u32,
    characteristics: u32,
) {
    bytes[at..at + 8].copy_from_slice(name);
    put_le32(bytes, at + 8, virtual_size);
    put_le32(bytes, at + 12, 0);
    put_le32(bytes, at + 16, raw_size);
    put_le32(bytes, at + 20, raw_offset);
    put_le32(bytes, at + 24, 0);
    put_le32(bytes, at + 28, 0);
    put_le16(bytes, at + 32, 0);
    put_le16(bytes, at + 34, 0);
    put_le32(bytes, at + 36, characteristics);
}

fn pe32_fixture() -> Vec<u8> {
    let raw_text = 0x200usize;
    let raw_data = 0x400usize;
    let mut bytes = vec![0u8; 0x600];
    bytes[..2].copy_from_slice(b"MZ");
    put_le32(&mut bytes, 0x3C, PE32_PE_AT as u32);
    bytes[PE32_PE_AT..PE32_PE_AT + 4].copy_from_slice(b"PE\0\0");
    put_le16(&mut bytes, PE32_COFF_AT, 0x014C);
    put_le16(&mut bytes, PE32_COFF_AT + 2, 3);
    put_le32(&mut bytes, PE32_COFF_AT + 4, PE32_TIMESTAMP);
    put_le32(&mut bytes, PE32_COFF_AT + 8, 0);
    put_le32(&mut bytes, PE32_COFF_AT + 12, 0);
    put_le16(&mut bytes, PE32_COFF_AT + 16, PE32_OPT_SIZE as u16);
    put_le16(&mut bytes, PE32_COFF_AT + 18, 0x0102);

    put_le16(&mut bytes, PE32_OPT_AT, 0x10B);
    put_le32(&mut bytes, PE32_OPT_AT + 16, 0x1000);
    put_le32(&mut bytes, PE32_OPT_AT + 20, 0x1000);
    put_le32(&mut bytes, PE32_OPT_AT + 24, 0x2000);
    put_le32(&mut bytes, PE32_OPT_AT + 28, 0x400000);
    put_le32(&mut bytes, PE32_OPT_AT + 32, 0x1000);
    put_le32(&mut bytes, PE32_OPT_AT + 36, 0x200);
    put_le32(&mut bytes, PE32_OPT_AT + 56, 0x4000);
    put_le32(&mut bytes, PE32_OPT_AT + 60, 0x200);
    put_le16(&mut bytes, PE32_OPT_AT + 68, 3);
    put_le32(&mut bytes, PE32_OPT_AT + 92, 16);

    put_section_header(
        &mut bytes,
        PE32_SECTIONS_AT,
        b".text\0\0\0",
        PE32_TEXT.len() as u32,
        0x200,
        raw_text as u32,
        0x6000_0020,
    );
    put_section_header(
        &mut bytes,
        PE32_SECTIONS_AT + 40,
        b".data\0\0\0",
        0x400,
        0x200,
        raw_data as u32,
        0xC000_0040,
    );
    put_section_header(
        &mut bytes,
        PE32_SECTIONS_AT + 80,
        b".bss\0\0\0\0",
        0x100,
        0,
        0,
        0xC000_0080,
    );

    bytes[raw_text..raw_text + PE32_TEXT.len()].copy_from_slice(PE32_TEXT);
    bytes[raw_text + PE32_TEXT.len()..raw_text + 0x200].fill(0x90);
    bytes[raw_data..raw_data + PE32_DATA.len()].copy_from_slice(PE32_DATA);
    for (offset, byte) in bytes[raw_data + PE32_DATA.len()..raw_data + 0x200]
        .iter_mut()
        .enumerate()
    {
        *byte = (offset % 251) as u8;
    }
    bytes
}

#[test]
fn pe_lists_sections_and_extracts_ranges() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "program.exe", &pe32_fixture());
    assert_eq!(detect(&path).expect("a format"), Format::Pe);

    let mut archive = open(&path, OpenOptions::default()).expect("the PE opens");
    assert_eq!(archive.format(), Format::Pe);
    let entries = archive.entries();
    assert_eq!(entries.len(), 3);
    let expected = [
        (".text", PE32_TEXT.len() as u64, 0x6000_0020u32),
        (".data", 0x200u64, 0xC000_0040),
        (".bss", 0u64, 0xC000_0080),
    ];
    for (index, (name, size, attributes)) in expected.iter().enumerate() {
        let entry = &entries[index];
        assert_eq!(entry.index, index);
        assert_eq!(entry.name, *name);
        assert_eq!(entry.size, *size);
        assert_eq!(entry.compressed, *size);
        assert_eq!(entry.crc32, 0);
        assert_eq!(entry.method, Method::Store);
        assert_eq!(entry.attributes, *attributes);
        assert!(!entry.is_directory);
        assert!(!entry.encrypted);
        assert_eq!(entry.modified, Some(i64::from(PE32_TIMESTAMP) * 1000));
    }

    assert_eq!(extract(&mut *archive, 0), PE32_TEXT);
    let full_data = extract(&mut *archive, 1);
    assert_eq!(full_data.len(), 0x200);
    assert_eq!(&full_data[..PE32_DATA.len()], PE32_DATA);
    assert_eq!(full_data[PE32_DATA.len()], 0);
    assert!(extract(&mut *archive, 2).is_empty());

    assert_eq!(extract_range(&mut *archive, 0, 3, 6), PE32_TEXT[3..9]);
    assert_eq!(extract_range(&mut *archive, 1, 0x1F0, 100), full_data[0x1F0..]);
    assert!(extract_range(&mut *archive, 1, 0x200, 1).is_empty());
}

const PE64_OPT_AT: usize = 0x80 + 4 + 20;
const PE64_OPT_SIZE: usize = 240;
const PE64_SECTIONS_AT: usize = PE64_OPT_AT + PE64_OPT_SIZE;
const PE64_TEXT: &[u8] = b"PE32-PLUS-PAYLOAD!!";

fn pe64_fixture() -> Vec<u8> {
    let raw_text = 0x200usize;
    let mut bytes = vec![0u8; 0x400];
    bytes[..2].copy_from_slice(b"MZ");
    put_le32(&mut bytes, 0x3C, 0x80);
    bytes[0x80..0x84].copy_from_slice(b"PE\0\0");
    put_le16(&mut bytes, 0x84, 0x8664);
    put_le16(&mut bytes, 0x86, 1);
    put_le32(&mut bytes, 0x88, 0);
    put_le32(&mut bytes, 0x8C, 0);
    put_le32(&mut bytes, 0x90, 0);
    put_le16(&mut bytes, 0x94, PE64_OPT_SIZE as u16);
    put_le16(&mut bytes, 0x96, 0x0022);

    put_le16(&mut bytes, PE64_OPT_AT, 0x20B);
    put_le32(&mut bytes, PE64_OPT_AT + 16, 0x1000);
    put_le32(&mut bytes, PE64_OPT_AT + 20, 0x1000);
    put_le64(&mut bytes, PE64_OPT_AT + 24, 0x1_4000_0000);
    put_le32(&mut bytes, PE64_OPT_AT + 32, 0x1000);
    put_le32(&mut bytes, PE64_OPT_AT + 36, 0x200);
    put_le32(&mut bytes, PE64_OPT_AT + 56, 0x2000);
    put_le32(&mut bytes, PE64_OPT_AT + 60, 0x200);
    put_le16(&mut bytes, PE64_OPT_AT + 68, 3);
    put_le32(&mut bytes, PE64_OPT_AT + 108, 16);

    put_section_header(
        &mut bytes,
        PE64_SECTIONS_AT,
        b".text\0\0\0",
        PE64_TEXT.len() as u32,
        0x200,
        raw_text as u32,
        0x6000_0020,
    );
    bytes[raw_text..raw_text + PE64_TEXT.len()].copy_from_slice(PE64_TEXT);
    bytes
}

#[test]
fn pe32_plus_x64_images_are_read() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "program64.exe", &pe64_fixture());
    assert_eq!(detect(&path).expect("a format"), Format::Pe);

    let mut archive = open(&path, OpenOptions::default()).expect("the PE opens");
    assert_eq!(archive.format(), Format::Pe);
    assert_eq!(archive.entries().len(), 1);
    assert_eq!(archive.entries()[0].name, ".text");
    assert_eq!(archive.entries()[0].size, PE64_TEXT.len() as u64);
    assert_eq!(archive.entries()[0].modified, None);
    assert_eq!(extract(&mut *archive, 0), PE64_TEXT);
    assert_eq!(extract_range(&mut *archive, 0, 4, 4), PE64_TEXT[4..8]);
}

#[test]
fn pe_damage_is_rejected() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let full = pe32_fixture();

    let path = write(&dir, "cut-header.exe", &full[..0x50]);
    assert_eq!(detect(&path).expect("a format"), Format::Pe);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let path = write(&dir, "cut-payload.exe", &full[..0x300]);
    assert_eq!(detect(&path).expect("a format"), Format::Pe);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, PE32_OPT_AT, 0x999);
    let path = write(&dir, "magic.exe", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Pe);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, PE32_OPT_AT, 0x107);
    let path = write(&dir, "rom.exe", &bytes);
    assert!(matches!(open_error(&path), Error::Unsupported(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, PE32_COFF_AT + 16, 10);
    let path = write(&dir, "short-optional.exe", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le32(&mut bytes, PE32_OPT_AT + 92, 1000);
    let path = write(&dir, "directories.exe", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, PE32_COFF_AT + 2, 0xFFFF);
    let path = write(&dir, "sections.exe", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le32(&mut bytes, PE32_SECTIONS_AT + 40 + 20, 0x500);
    let path = write(&dir, "raw.exe", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, PE32_COFF_AT, 0x1234);
    let path = write(&dir, "machine.exe", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Pe);
    assert!(matches!(open_error(&path), Error::Unsupported(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, PE32_COFF_AT, 0x8664);
    let path = write(&dir, "class.exe", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));
}

// ---------------------------------------------------------------------------------------------
// COFF
// ---------------------------------------------------------------------------------------------

const COFF_TEXT: &[u8] = b"COFF-TEXT-12";
const COFF_LONG: &[u8] = b"LONGSEC1";
const COFF_STRINGS: &[u8] = b".longsection\0";
const COFF_SECTIONS_AT: usize = 20;
const COFF_TEXT_AT: usize = COFF_SECTIONS_AT + 2 * 40;
const COFF_LONG_AT: usize = COFF_TEXT_AT + COFF_TEXT.len();
const COFF_SYMBOL_AT: usize = COFF_LONG_AT + COFF_LONG.len();
const COFF_STRTAB_AT: usize = COFF_SYMBOL_AT + 18;
const COFF_TIMESTAMP: u32 = 0x6500_0000;

fn coff_fixture(machine: u16) -> Vec<u8> {
    let mut bytes = vec![0u8; COFF_STRTAB_AT + 4 + COFF_STRINGS.len()];
    put_le16(&mut bytes, 0, machine);
    put_le16(&mut bytes, 2, 2);
    put_le32(&mut bytes, 4, COFF_TIMESTAMP);
    put_le32(&mut bytes, 8, COFF_SYMBOL_AT as u32);
    put_le32(&mut bytes, 12, 1);
    put_le16(&mut bytes, 16, 0);
    put_le16(&mut bytes, 18, 0);

    put_section_header(
        &mut bytes,
        COFF_SECTIONS_AT,
        b".text\0\0\0",
        0,
        COFF_TEXT.len() as u32,
        COFF_TEXT_AT as u32,
        0x6000_0020,
    );
    put_section_header(
        &mut bytes,
        COFF_SECTIONS_AT + 40,
        b"/4\0\0\0\0\0\0",
        0,
        COFF_LONG.len() as u32,
        COFF_LONG_AT as u32,
        0xC000_0040,
    );
    bytes[COFF_TEXT_AT..COFF_TEXT_AT + COFF_TEXT.len()].copy_from_slice(COFF_TEXT);
    bytes[COFF_LONG_AT..COFF_LONG_AT + COFF_LONG.len()].copy_from_slice(COFF_LONG);
    // The single symbol record is zeroed; the string table follows it.
    put_le32(&mut bytes, COFF_STRTAB_AT, (4 + COFF_STRINGS.len()) as u32);
    bytes[COFF_STRTAB_AT + 4..].copy_from_slice(COFF_STRINGS);
    bytes
}

#[test]
fn coff_object_lists_short_and_long_section_names() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "object.obj", &coff_fixture(0x8664));
    assert_eq!(detect(&path).expect("a format"), Format::Coff);

    let mut archive = open(&path, OpenOptions::default()).expect("the COFF object opens");
    assert_eq!(archive.format(), Format::Coff);
    let entries = archive.entries();
    assert_eq!(entries.len(), 2);
    assert_eq!(entries[0].name, ".text");
    assert_eq!(entries[0].size, COFF_TEXT.len() as u64);
    assert_eq!(entries[0].attributes, 0x6000_0020);
    assert_eq!(entries[1].name, ".longsection");
    assert_eq!(entries[1].size, COFF_LONG.len() as u64);
    assert_eq!(entries[1].compressed, entries[1].size);
    assert_eq!(entries[1].attributes, 0xC000_0040);
    for entry in entries {
        assert_eq!(entry.method, Method::Store);
        assert_eq!(entry.modified, Some(i64::from(COFF_TIMESTAMP) * 1000));
        assert!(!entry.is_directory);
        assert!(!entry.encrypted);
        assert_eq!(entry.crc32, 0);
    }

    assert_eq!(extract(&mut *archive, 0), COFF_TEXT);
    assert_eq!(extract(&mut *archive, 1), COFF_LONG);
    assert_eq!(extract_range(&mut *archive, 1, 2, 3), COFF_LONG[2..5]);
}

#[test]
fn coff_machine_types_are_detected() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    for machine in [0x014C, 0x8664, 0xAA64] {
        let path = write(
            &dir,
            &format!("object-{machine:04x}.obj"),
            &coff_fixture(machine),
        );
        assert_eq!(detect(&path).expect("a format"), Format::Coff);
        let archive = open(&path, OpenOptions::default()).expect("the COFF object opens");
        assert_eq!(archive.format(), Format::Coff);
        assert_eq!(archive.entries().len(), 2);
    }
}

#[test]
fn coff_damage_is_rejected() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let full = coff_fixture(0x8664);

    let path = write(&dir, "cut.obj", &full[..10]);
    assert_eq!(detect(&path).expect("a format"), Format::Coff);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 2, 0xFFFF);
    let path = write(&dir, "sections.obj", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 16, 8);
    let path = write(&dir, "optional.obj", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le32(&mut bytes, 8, 0);
    let path = write(&dir, "symbols.obj", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le32(&mut bytes, 8, 0x100000);
    let path = write(&dir, "symbol-table.obj", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le32(&mut bytes, COFF_STRTAB_AT, 0xFFFF);
    let path = write(&dir, "string-size.obj", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    bytes[COFF_SECTIONS_AT + 40..COFF_SECTIONS_AT + 43].copy_from_slice(b"/99");
    let path = write(&dir, "long-name.obj", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le32(&mut bytes, 8, 0);
    put_le32(&mut bytes, 12, 0);
    let path = write(&dir, "long-name-table.obj", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le32(&mut bytes, COFF_SECTIONS_AT + 40 + 20, 0x1000);
    let path = write(&dir, "raw.obj", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let path = write(&dir, "cut-string.obj", &full[..full.len() - 4]);
    assert!(matches!(open_error(&path), Error::Damaged(_)));
}

// ---------------------------------------------------------------------------------------------
// TE
// ---------------------------------------------------------------------------------------------

const TE_TEXT: &[u8] = b"TE-TEXT-12345678";
const TE_DATA: &[u8] = b"TE-DATA-87654321";
const TE_STRIPPED: u16 = 0x100;
const TE_SECTIONS_AT: usize = 40;
const TE_TEXT_AT: usize = TE_SECTIONS_AT + 2 * 40;
const TE_DATA_AT: usize = TE_TEXT_AT + TE_TEXT.len();

fn te_fixture() -> Vec<u8> {
    let delta = u64::from(TE_STRIPPED - 40);
    let stored_text = (TE_TEXT_AT as u64 + delta) as u32;
    let stored_data = (TE_DATA_AT as u64 + delta) as u32;
    let mut bytes = vec![0u8; TE_DATA_AT + TE_DATA.len()];
    bytes[..2].copy_from_slice(b"VZ");
    put_le16(&mut bytes, 2, 0x8664);
    bytes[4] = 2;
    bytes[5] = 10;
    put_le16(&mut bytes, 6, TE_STRIPPED);
    put_le32(&mut bytes, 8, 0x1000);
    put_le32(&mut bytes, 12, 0x1000);
    put_le64(&mut bytes, 16, 0x400000);

    put_section_header(
        &mut bytes,
        TE_SECTIONS_AT,
        b".text\0\0\0",
        TE_TEXT.len() as u32,
        TE_TEXT.len() as u32,
        stored_text,
        0x6000_0020,
    );
    put_section_header(
        &mut bytes,
        TE_SECTIONS_AT + 40,
        b".data\0\0\0",
        TE_DATA.len() as u32,
        TE_DATA.len() as u32,
        stored_data,
        0xC000_0040,
    );
    bytes[TE_TEXT_AT..TE_TEXT_AT + TE_TEXT.len()].copy_from_slice(TE_TEXT);
    bytes[TE_DATA_AT..TE_DATA_AT + TE_DATA.len()].copy_from_slice(TE_DATA);
    bytes
}

#[test]
fn te_lists_sections_and_extracts_ranges() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = write(&dir, "firmware.te", &te_fixture());
    assert_eq!(detect(&path).expect("a format"), Format::Te);

    let mut archive = open(&path, OpenOptions::default()).expect("the TE opens");
    assert_eq!(archive.format(), Format::Te);
    let entries = archive.entries();
    assert_eq!(entries.len(), 2);
    assert_eq!(entries[0].name, ".text");
    assert_eq!(entries[0].size, TE_TEXT.len() as u64);
    assert_eq!(entries[0].compressed, entries[0].size);
    assert_eq!(entries[0].attributes, 0x6000_0020);
    assert_eq!(entries[0].method, Method::Store);
    assert_eq!(entries[0].modified, None);
    assert_eq!(entries[1].name, ".data");
    assert_eq!(entries[1].size, TE_DATA.len() as u64);
    assert_eq!(entries[1].attributes, 0xC000_0040);

    assert_eq!(extract(&mut *archive, 0), TE_TEXT);
    assert_eq!(extract(&mut *archive, 1), TE_DATA);
    assert_eq!(extract_range(&mut *archive, 0, 3, 5), TE_TEXT[3..8]);
    assert_eq!(
        extract_range(&mut *archive, 1, 10, 100),
        TE_DATA[10..]
    );
    assert!(extract_range(&mut *archive, 1, TE_DATA.len() as u64, 1).is_empty());
}

#[test]
fn duplicate_and_empty_section_names_are_made_unique() {
    let dir = tempfile::tempdir().expect("a temporary folder");

    let mut bytes = te_fixture();
    bytes[TE_SECTIONS_AT + 40..TE_SECTIONS_AT + 48].copy_from_slice(b".text\0\0\0");
    let path = write(&dir, "duplicate.te", &bytes);
    let mut archive = open(&path, OpenOptions::default()).expect("the TE opens");
    let names: Vec<String> = archive.entries().iter().map(|entry| entry.name.clone()).collect();
    assert_eq!(names, [".text", ".text.1"]);
    assert_eq!(extract(&mut *archive, 1), TE_DATA);

    let mut bytes = te_fixture();
    bytes[TE_SECTIONS_AT + 40..TE_SECTIONS_AT + 48].fill(0);
    let path = write(&dir, "unnamed.te", &bytes);
    let archive = open(&path, OpenOptions::default()).expect("the TE opens");
    let names: Vec<String> = archive.entries().iter().map(|entry| entry.name.clone()).collect();
    assert_eq!(names, [".text", "section1"]);
}

#[test]
fn te_damage_is_rejected() {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let full = te_fixture();

    let path = write(&dir, "cut-header.te", &full[..20]);
    assert_eq!(detect(&path).expect("a format"), Format::Te);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let path = write(&dir, "cut-table.te", &full[..60]);
    assert_eq!(detect(&path).expect("a format"), Format::Te);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    bytes[4] = 0;
    let path = write(&dir, "no-sections.te", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 6, 20);
    let path = write(&dir, "stripped-small.te", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 6, 0x2000);
    let path = write(&dir, "stripped-large.te", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    bytes[TE_SECTIONS_AT..TE_SECTIONS_AT + 8].fill(0);
    let path = write(&dir, "empty-name.te", &bytes);
    assert!(open(&path, OpenOptions::default()).is_ok());

    let mut bytes = full.clone();
    bytes[TE_SECTIONS_AT..TE_SECTIONS_AT + 8].copy_from_slice(b"/4\0\0\0\0\0\0");
    let path = write(&dir, "long-name.te", &bytes);
    assert!(matches!(open_error(&path), Error::Damaged(_)));

    let mut bytes = full.clone();
    put_le16(&mut bytes, 2, 0x1234);
    let path = write(&dir, "machine.te", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Te);
    assert!(matches!(open_error(&path), Error::Unsupported(_)));

    let bytes = te_fixture();
    let path = write(&dir, "cut-data.te", &bytes[..bytes.len() - 4]);
    assert_eq!(detect(&path).expect("a format"), Format::Te);
    assert!(matches!(open_error(&path), Error::Damaged(_)));
}
