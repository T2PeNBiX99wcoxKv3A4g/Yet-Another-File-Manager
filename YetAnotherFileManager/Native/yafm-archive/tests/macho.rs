//! Mach-O and universal (Mub) fixtures built byte by byte from the format's own headers.

use std::io::Write;
use std::path::PathBuf;

use tempfile::TempDir;
use yafm_archive::container::macho;
use yafm_archive::{detect, open, Archive, Error, Format, Method, OpenOptions};

const TEXT: &[u8] = b"Hello, Mach-O!\n";
const CONST: &[u8] = b"const";
const BSS_SIZE: u64 = 16;
const TEXT_FLAGS: u32 = 0x8000_0400;

#[derive(Clone, Copy)]
enum End {
    Le,
    Be,
}

impl End {
    fn put32(self, bytes: &mut [u8], at: usize, value: u32) {
        let raw = match self {
            End::Le => value.to_le_bytes(),
            End::Be => value.to_be_bytes(),
        };
        bytes[at..at + 4].copy_from_slice(&raw);
    }

    fn put64(self, bytes: &mut [u8], at: usize, value: u64) {
        let raw = match self {
            End::Le => value.to_le_bytes(),
            End::Be => value.to_be_bytes(),
        };
        bytes[at..at + 8].copy_from_slice(&raw);
    }
}

fn write(name: &str, bytes: &[u8]) -> (TempDir, PathBuf) {
    let dir = tempfile::tempdir().expect("a temporary folder");
    let path = dir.path().join(name);
    let mut file = std::fs::File::create(&path).expect("a fixture file");
    file.write_all(bytes).expect("the fixture bytes");
    (dir, path)
}

fn names(archive: &dyn Archive) -> Vec<String> {
    archive
        .entries()
        .iter()
        .map(|entry| entry.name.clone())
        .collect()
}

fn entry(archive: &dyn Archive, name: &str) -> usize {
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

fn read_range(archive: &mut dyn Archive, index: usize, offset: u64, len: usize) -> Vec<u8> {
    let mut bytes = Vec::new();
    archive
        .extract_range(index, offset, len, &mut bytes)
        .expect("a range of a member");
    bytes
}

fn write_name(field: &mut [u8], name: &[u8]) {
    field[..name.len()].copy_from_slice(name);
}

fn write_section(
    bytes: &mut [u8],
    at: usize,
    is64: bool,
    endian: End,
    sectname: &[u8],
    segname: &[u8],
    addr: u64,
    size: u64,
    file_offset: u64,
    flags: u32,
) {
    let base = at;
    write_name(&mut bytes[base..base + 16], sectname);
    write_name(&mut bytes[base + 16..base + 32], segname);
    if is64 {
        endian.put64(bytes, base + 32, addr);
        endian.put64(bytes, base + 40, size);
        endian.put32(bytes, base + 48, file_offset as u32);
        endian.put32(bytes, base + 64, flags);
    } else {
        endian.put32(bytes, base + 32, addr as u32);
        endian.put32(bytes, base + 36, size as u32);
        endian.put32(bytes, base + 40, file_offset as u32);
        endian.put32(bytes, base + 56, flags);
    }
}

/// One LC_SEGMENT_64/LC_SEGMENT (`__TEXT`) with `__text`, `__const` and zero-fill `__bss`.
fn thin(is64: bool, endian: End, cputype: u32) -> Vec<u8> {
    let header_len = if is64 { 32usize } else { 28 };
    let segment_len = if is64 { 72usize } else { 56 };
    let section_len = if is64 { 80usize } else { 68 };
    let cmdsize = segment_len + 3 * section_len;
    let data_start = header_len + cmdsize;
    let text_at = data_start;
    let const_at = text_at + TEXT.len();
    let total = const_at + CONST.len();

    let mut bytes = vec![0u8; total];
    let magic: [u8; 4] = match (is64, endian) {
        (false, End::Le) => [0xCE, 0xFA, 0xED, 0xFE],
        (false, End::Be) => [0xFE, 0xED, 0xFA, 0xCE],
        (true, End::Le) => [0xCF, 0xFA, 0xED, 0xFE],
        (true, End::Be) => [0xFE, 0xED, 0xFA, 0xCF],
    };
    bytes[..4].copy_from_slice(&magic);
    endian.put32(&mut bytes, 4, cputype);
    endian.put32(&mut bytes, 8, 3); // cpusubtype
    endian.put32(&mut bytes, 12, 2); // MH_EXECUTE
    endian.put32(&mut bytes, 16, 1); // ncmds
    endian.put32(&mut bytes, 20, cmdsize as u32);
    if is64 {
        endian.put32(&mut bytes, 28, 0); // reserved
    }

    let vmaddr = if is64 { 0x1_0000_0000u64 } else { 0x1000 };
    let segment = header_len;
    if is64 {
        endian.put32(&mut bytes, segment, 0x19); // LC_SEGMENT_64
        endian.put32(&mut bytes, segment + 4, cmdsize as u32);
        endian.put64(&mut bytes, segment + 24, vmaddr);
        endian.put64(&mut bytes, segment + 32, 0x1000);
        endian.put64(&mut bytes, segment + 40, 0);
        endian.put64(&mut bytes, segment + 48, total as u64);
        endian.put32(&mut bytes, segment + 56, 7);
        endian.put32(&mut bytes, segment + 60, 5);
        endian.put32(&mut bytes, segment + 64, 3);
    } else {
        endian.put32(&mut bytes, segment, 0x1); // LC_SEGMENT
        endian.put32(&mut bytes, segment + 4, cmdsize as u32);
        endian.put32(&mut bytes, segment + 24, vmaddr as u32);
        endian.put32(&mut bytes, segment + 28, 0x1000);
        endian.put32(&mut bytes, segment + 32, 0);
        endian.put32(&mut bytes, segment + 36, total as u32);
        endian.put32(&mut bytes, segment + 40, 7);
        endian.put32(&mut bytes, segment + 44, 5);
        endian.put32(&mut bytes, segment + 48, 3);
    }
    write_name(&mut bytes[segment + 8..segment + 24], b"__TEXT");

    let sections = segment + segment_len;
    write_section(
        &mut bytes,
        sections,
        is64,
        endian,
        b"__text",
        b"__TEXT",
        vmaddr + text_at as u64,
        TEXT.len() as u64,
        text_at as u64,
        TEXT_FLAGS,
    );
    write_section(
        &mut bytes,
        sections + section_len,
        is64,
        endian,
        b"__const",
        b"__TEXT",
        vmaddr + const_at as u64,
        CONST.len() as u64,
        const_at as u64,
        0,
    );
    write_section(
        &mut bytes,
        sections + 2 * section_len,
        is64,
        endian,
        b"__bss",
        b"__TEXT",
        vmaddr + 0x800,
        BSS_SIZE,
        0,
        0x1, // S_ZEROFILL
    );

    bytes[text_at..text_at + TEXT.len()].copy_from_slice(TEXT);
    bytes[const_at..const_at + CONST.len()].copy_from_slice(CONST);
    bytes
}

/// A universal binary with 16-byte-aligned slices.
fn fat(is64: bool, endian: End, slices: &[(u32, u32, &[u8])]) -> Vec<u8> {
    let entry_len = if is64 { 32usize } else { 20 };
    let align = |value: usize| (value + 15) & !15;
    let table_end = 8 + slices.len() * entry_len;

    let mut offsets = Vec::new();
    let mut at = align(table_end);
    for (_, _, data) in slices {
        offsets.push(at);
        at = align(at + data.len());
    }

    let mut bytes = vec![0u8; at];
    let magic: [u8; 4] = match (is64, endian) {
        (false, End::Be) => [0xCA, 0xFE, 0xBA, 0xBE],
        (false, End::Le) => [0xBE, 0xBA, 0xFE, 0xCA],
        (true, End::Be) => [0xCA, 0xFE, 0xBA, 0xBF],
        (true, End::Le) => [0xBF, 0xBA, 0xFE, 0xCA],
    };
    bytes[..4].copy_from_slice(&magic);
    endian.put32(&mut bytes, 4, slices.len() as u32);

    for (index, (cputype, cpusubtype, data)) in slices.iter().enumerate() {
        let base = 8 + index * entry_len;
        let offset = offsets[index];
        endian.put32(&mut bytes, base, *cputype);
        endian.put32(&mut bytes, base + 4, *cpusubtype);
        if is64 {
            endian.put64(&mut bytes, base + 8, offset as u64);
            endian.put64(&mut bytes, base + 16, data.len() as u64);
            endian.put32(&mut bytes, base + 24, 4);
        } else {
            endian.put32(&mut bytes, base + 8, offset as u32);
            endian.put32(&mut bytes, base + 12, data.len() as u32);
            endian.put32(&mut bytes, base + 16, 4);
        }
        bytes[offset..offset + data.len()].copy_from_slice(data);
    }
    bytes
}

fn check_fat(is64: bool, endian: End, slices: &[(u32, u32, &[u8])], names_expected: &[&str]) {
    let bytes = fat(is64, endian, slices);
    let (_dir, path) = write("universal.macho", &bytes);
    assert_eq!(detect(&path).expect("a format"), Format::Mub);
    assert_eq!(macho::signature(&bytes), Some(Format::Mub));

    let mut archive = open(&path, OpenOptions::default()).expect("a universal binary");
    assert_eq!(archive.format(), Format::Mub);
    assert_eq!(
        names(archive.as_ref()),
        names_expected
            .iter()
            .map(|name| (*name).to_string())
            .collect::<Vec<_>>()
    );

    for (index, (_, _, data)) in slices.iter().enumerate() {
        let member = &archive.entries()[index];
        assert_eq!(member.size, data.len() as u64);
        assert_eq!(member.compressed, member.size);
        assert_eq!(member.method, Method::Store);
        assert_eq!(member.attributes, 0);
        assert!(!member.is_directory);
        assert!(!member.encrypted);
        assert_eq!(member.modified, None);
        assert_eq!(member.crc32, 0);
        assert_eq!(read_all(archive.as_mut(), index), *data);
        let start = 3.min(data.len());
        let end = (start + 5).min(data.len());
        assert_eq!(
            read_range(archive.as_mut(), index, start as u64, 5),
            &data[start..end]
        );
        assert_eq!(
            read_range(archive.as_mut(), index, data.len() as u64, 10),
            Vec::<u8>::new()
        );
    }
}

// ---------------------------------------------------------------- tests

#[test]
fn thin_mach_o_variants_list_sections_and_extract() {
    let variants = [
        (false, End::Le, 7u32),
        (false, End::Be, 18),
        (true, End::Le, 0x0100_0007),
        (true, End::Be, 0x0100_0012),
    ];

    for (is64, endian, cputype) in variants {
        let bytes = thin(is64, endian, cputype);
        let (_dir, path) = write("thin.macho", &bytes);
        assert_eq!(detect(&path).expect("a format"), Format::MachO);
        assert_eq!(macho::signature(&bytes), Some(Format::MachO));

        let mut archive = open(&path, OpenOptions::default()).expect("a Mach-O image");
        assert_eq!(archive.format(), Format::MachO);
        assert_eq!(
            names(archive.as_ref()),
            ["__TEXT/__text", "__TEXT/__const", "__TEXT/__bss"]
        );

        let text_index = entry(archive.as_ref(), "__TEXT/__text");
        let text = &archive.entries()[text_index];
        assert_eq!(text.size, TEXT.len() as u64);
        assert_eq!(text.compressed, text.size);
        assert_eq!(text.method, Method::Store);
        assert_eq!(text.attributes, TEXT_FLAGS);
        assert!(!text.is_directory);
        assert!(!text.encrypted);
        assert_eq!(text.modified, None);
        assert_eq!(text.crc32, 0);
        assert_eq!(read_all(archive.as_mut(), text_index), TEXT);
        assert_eq!(read_range(archive.as_mut(), text_index, 7, 5), &TEXT[7..12]);
        assert_eq!(
            read_range(archive.as_mut(), text_index, TEXT.len() as u64, 10),
            Vec::<u8>::new()
        );

        let const_index = entry(archive.as_ref(), "__TEXT/__const");
        let constant = &archive.entries()[const_index];
        assert_eq!(constant.size, CONST.len() as u64);
        assert_eq!(constant.attributes, 0);
        assert_eq!(read_all(archive.as_mut(), const_index), CONST);
        assert_eq!(
            read_range(archive.as_mut(), const_index, 2, 100),
            &CONST[2..]
        );

        let bss_index = entry(archive.as_ref(), "__TEXT/__bss");
        let bss = &archive.entries()[bss_index];
        assert_eq!(bss.size, BSS_SIZE);
        assert_eq!(bss.compressed, BSS_SIZE);
        assert_eq!(bss.attributes, 1);
        assert_eq!(
            read_all(archive.as_mut(), bss_index),
            vec![0u8; BSS_SIZE as usize]
        );
        assert_eq!(
            read_range(archive.as_mut(), bss_index, 4, 100),
            vec![0u8; (BSS_SIZE - 4) as usize]
        );

        let mut out = Vec::new();
        assert!(matches!(
            archive.extract(99, &mut out),
            Err(Error::Damaged(_))
        ));
        assert!(matches!(
            archive.extract_range(99, 0, 1, &mut out),
            Err(Error::Damaged(_))
        ));
    }
}

#[test]
fn fat_universal_variants_list_architectures_and_extract() {
    let thin_32_x86 = thin(false, End::Le, 7);
    let thin_32_ppc = thin(false, End::Be, 18);
    let thin_64_x64 = thin(true, End::Le, 0x0100_0007);
    let thin_64_arm = thin(true, End::Be, 0x0100_000C);

    check_fat(
        false,
        End::Be,
        &[
            (7, 3, thin_32_x86.as_slice()),
            (18, 0, thin_32_ppc.as_slice()),
        ],
        &["x86", "ppc"],
    );
    check_fat(
        false,
        End::Le,
        &[
            (7, 3, thin_32_x86.as_slice()),
            (18, 0, thin_32_ppc.as_slice()),
        ],
        &["x86", "ppc"],
    );
    check_fat(
        true,
        End::Be,
        &[
            (0x0100_0007, 3, thin_64_x64.as_slice()),
            (0x0100_000C, 0, thin_64_arm.as_slice()),
        ],
        &["x86_64", "arm64"],
    );
    check_fat(
        true,
        End::Le,
        &[
            (0x0100_0007, 3, thin_64_x64.as_slice()),
            (0x0100_000C, 0, thin_64_arm.as_slice()),
        ],
        &["x86_64", "arm64"],
    );
}

#[test]
fn duplicate_architecture_names_are_made_unique() {
    let x64 = thin(true, End::Le, 0x0100_0007);
    let bytes = fat(
        false,
        End::Be,
        &[
            (0x0100_0007, 3, x64.as_slice()),
            (0x0100_0007, 8, x64.as_slice()),
        ],
    );
    let (_dir, path) = write("twins.macho", &bytes);
    let archive = open(&path, OpenOptions::default()).expect("a universal binary");
    assert_eq!(names(archive.as_ref()), ["x86_64", "x86_64_2"]);
}

#[test]
fn java_class_cafebabe_is_not_claimed() {
    let mut java = vec![0u8; 2048];
    java[..4].copy_from_slice(&[0xCA, 0xFE, 0xBA, 0xBE]);
    java[4..6].copy_from_slice(&0u16.to_be_bytes()); // minor version
    java[6..8].copy_from_slice(&52u16.to_be_bytes()); // Java 8 major version -> nfat_arch 52

    assert_eq!(macho::signature(&java), None);
    assert_eq!(macho::signature(&java[..8]), None);

    // Even a class whose version bytes look like a small architecture count is refused once its
    // would-be architecture entries do not point at valid slices.
    let mut lookalike = vec![0u8; 64];
    lookalike[..8].copy_from_slice(&[0xCA, 0xFE, 0xBA, 0xBE, 0, 0, 0, 8]);
    assert_eq!(macho::signature(&lookalike), None);

    let (_dir, path) = write("Hello.class", &java);
    let format = detect(&path).expect("a format");
    assert!(
        !matches!(format, Format::MachO | Format::Mub),
        "a Java class was called {format:?}"
    );
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Unsupported(_))
    ));
    // Even when handed straight to the reader, the arch count is refused as damage.
    assert!(matches!(
        macho::open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));
}

#[test]
fn damaged_and_truncated_images_are_rejected() {
    // A lone thin magic is recognised but its header is truncated.
    for magic in [
        &[0xCF, 0xFA, 0xED, 0xFE][..],
        &[0xFE, 0xED, 0xFA, 0xCF][..],
        &[0xCE, 0xFA, 0xED, 0xFE][..],
        &[0xFE, 0xED, 0xFA, 0xCE][..],
    ] {
        let (_dir, path) = write("short.macho", magic);
        assert_eq!(detect(&path).expect("a format"), Format::MachO);
        assert!(matches!(
            open(&path, OpenOptions::default()),
            Err(Error::Damaged(_))
        ));
    }

    let good = thin(true, End::Le, 0x0100_0007);
    let (_dir, path) = write("trunc.macho", &good[..32]);
    assert_eq!(detect(&path).expect("a format"), Format::MachO);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Segment filesize past the end of the file.
    let mut bad_segment = good.clone();
    End::Le.put64(&mut bad_segment, 32 + 48, 0x10_0000);
    let (_dir, path) = write("badseg.macho", &bad_segment);
    assert_eq!(detect(&path).expect("a format"), Format::MachO);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Section range past the end of the file.
    let mut bad_section = good.clone();
    End::Le.put64(&mut bad_section, 32 + 72 + 40, 0x10_0000);
    let (_dir, path) = write("badsec.macho", &bad_section);
    assert_eq!(detect(&path).expect("a format"), Format::MachO);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Load command with a zero size.
    let mut bad_cmd = good.clone();
    End::Le.put32(&mut bad_cmd, 32 + 4, 0);
    let (_dir, path) = write("badcmd.macho", &bad_cmd);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // More commands than the command table can possibly hold.
    let mut too_many = good.clone();
    End::Le.put32(&mut too_many, 16, 100);
    let (_dir, path) = write("many.macho", &too_many);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A universal binary with only a magic.
    let (_dir, path) = write("short.mub", &[0xCA, 0xFE, 0xBA, 0xBF]);
    assert_eq!(detect(&path).expect("a format"), Format::Mub);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // CAFEBABE with a plausible count but a truncated architecture table still routes to the
    // reader and is reported damaged.
    let mut short_fat = vec![0u8; 16];
    short_fat[..8].copy_from_slice(&[0xCA, 0xFE, 0xBA, 0xBE, 0, 0, 0, 2]);
    let (_dir, path) = write("shortfat.mub", &short_fat);
    assert_eq!(detect(&path).expect("a format"), Format::Mub);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    let slice = thin(true, End::Le, 0x0100_0007);
    let good_fat = fat(false, End::Be, &[(7, 3, slice.as_slice())]);

    // Architecture slice starts past the end of the file.
    let mut bad_offset = good_fat.clone();
    End::Be.put32(&mut bad_offset, 8 + 8, 0x10_0000);
    let (_dir, path) = write("badoffset.mub", &bad_offset);
    assert_eq!(detect(&path).expect("a format"), Format::Mub);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Architecture slice overlaps the fat header: the signature refuses to call it Mub, and the
    // reader itself still reports damage rather than accepting it.
    let mut overlap = good_fat.clone();
    End::Be.put32(&mut overlap, 8 + 8, 0);
    assert_eq!(macho::signature(&overlap), None);
    let (_dir, path) = write("overlap.mub", &overlap);
    assert!(matches!(
        macho::open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // Architecture slice size zero.
    let mut empty_slice = good_fat.clone();
    End::Be.put32(&mut empty_slice, 8 + 12, 0);
    let (_dir, path) = write("empty.mub", &empty_slice);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A truncated payload half-way through the slice.
    let (_dir, path) = write("cut.mub", &good_fat[..good_fat.len() / 2]);
    assert_eq!(detect(&path).expect("a format"), Format::Mub);
    assert!(matches!(
        open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));

    // A zero architecture count is not a universal binary and is damaged when opened as one.
    let mut zero_fat = good_fat.clone();
    End::Be.put32(&mut zero_fat, 4, 0);
    assert_eq!(macho::signature(&zero_fat), None);
    let (_dir, path) = write("zero.mub", &zero_fat);
    assert!(matches!(
        macho::open(&path, OpenOptions::default()),
        Err(Error::Damaged(_))
    ));
}
