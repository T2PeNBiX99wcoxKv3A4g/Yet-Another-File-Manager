//! ELF, PE/COFF and TE executables or object files.
//!
//! Executables are read as read-only containers of their sections (or, for an ELF with no
//! extractable sections, its program-header segments). Each member streams the raw bytes the
//! header points at; headers themselves are not listed, matching what 7-Zip exposes for the same
//! images.
//!
//! Member naming is deterministic:
//!
//! * ELF sections use the name in the section-header string table; an empty name becomes
//!   `section<index>`. `SHT_NULL` is skipped and `SHT_NOBITS` is listed with size zero because it
//!   has no file bytes. When the section table is absent or has no extractable sections, program
//!   headers are exposed as `segment<index>`.
//! * PE, COFF and TE sections use their 8-byte name, resolved through the COFF string table when
//!   it is a `/decimal` long-name reference. Empty names become `section<index>`. Slashes and
//!   control characters are replaced so a member name is always a flat archive name.
//! * Collisions get `.1`, `.2`, ... appended.
//!
//! Section sizes follow the image headers: PE and TE sections take the smaller of virtual and raw
//! size when a virtual size is present (so raw alignment padding is not exposed), while COFF
//! objects, ELF sections and ELF segments expose their full stored size.
//!
//! Every table and offset is checked against the file before it is believed. A damaged header is
//! [`Error::Damaged`]; an image class or machine this reader does not understand is
//! [`Error::Unsupported`].

use std::collections::HashSet;
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// How much of a file the format probe may see; a PE cut short before this is still recognised.
const HEAD_PROBE: usize = 0x8008;
/// Upper bounds that keep a malicious count from turning a header into a huge allocation.
const MAX_SECTIONS: u64 = 1 << 20;
const MAX_SEGMENTS: u64 = 1 << 20;
/// String tables have to be loaded to resolve names; no real executable carries one this huge.
const TABLE_LIMIT: u64 = 64 << 20;

const SHT_NULL: u32 = 0;
const SHT_STRTAB: u32 = 3;
const SHT_NOBITS: u32 = 8;
const PT_NULL: u32 = 0;
const SHN_UNDEF: u16 = 0;
const SHN_LORESERVE: u16 = 0xFF00;
const SHN_XINDEX: u16 = 0xFFFF;
const PN_XNUM: u16 = 0xFFFF;

const MACHINE_UNKNOWN: u16 = 0;
const MACHINE_I386: u16 = 0x014C;
const MACHINE_AMD64: u16 = 0x8664;
const MACHINE_ARM: u16 = 0x01C0;
const MACHINE_ARM64: u16 = 0xAA64;
const MACHINE_ARM64EC: u16 = 0xA641;
const MACHINE_ARM64X: u16 = 0xA64E;
const MACHINE_IA64: u16 = 0x0200;
const MACHINE_RISCV32: u16 = 0x5032;
const MACHINE_RISCV64: u16 = 0x5064;
const MACHINE_LOONGARCH32: u16 = 0x6232;
const MACHINE_LOONGARCH64: u16 = 0x6264;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    if head.starts_with(b"\x7FELF") {
        return Some(Format::Elf);
    }
    if head.starts_with(b"VZ") {
        return Some(Format::Te);
    }
    if head.len() >= 2 {
        let machine = u16::from_le_bytes([head[0], head[1]]);
        if machine_bits(machine).is_some() {
            return Some(Format::Coff);
        }
    }
    if head.starts_with(b"MZ") {
        // A file too short to even hold the DOS header can only be a truncated PE.
        if head.len() < 0x40 {
            return Some(Format::Pe);
        }
        let offset = u32::from_le_bytes([head[0x3C], head[0x3D], head[0x3E], head[0x3F]]) as usize;
        if offset < 0x40 {
            return None;
        }
        if let Some(end) = offset.checked_add(4) {
            if let Some(found) = head.get(offset..end) {
                return (found == b"PE\0\0").then_some(Format::Pe);
            }
        }
        // The header sits beyond what the probe read; only a file shorter than the probe is
        // known to be cut short rather than simply carrying a large DOS stub.
        if head.len() < HEAD_PROBE {
            return Some(Format::Pe);
        }
    }
    None
}

/// Opens an ELF, PE, COFF or TE image.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let format = crate::format::detect(path)?;
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let (entries, members) = match format {
        Format::Elf => read_elf(&mut file, length)?,
        Format::Pe => read_pe(&mut file, length)?,
        Format::Coff => read_coff(&mut file, length)?,
        Format::Te => read_te(&mut file, length)?,
        other => return Err(Error::Unsupported(format!("{other:?}"))),
    };
    Ok(Box::new(Executable {
        file,
        format,
        entries,
        members,
    }))
}

/// An opened executable/object container.
struct Executable {
    file: File,
    format: Format,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

/// One member's raw byte range in the file.
#[derive(Clone, Copy)]
struct Member {
    offset: u64,
    size: u64,
}

impl Archive for Executable {
    fn format(&self) -> Format {
        self.format.clone()
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        self.copy(member.offset, member.size, out)
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = *self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if offset >= member.size || len == 0 {
            return Ok(());
        }
        let want = u64::try_from(len)
            .unwrap_or(u64::MAX)
            .min(member.size - offset);
        let at = member.offset.checked_add(offset).ok_or_else(|| {
            Error::Damaged("the member offset overflows the file".to_string())
        })?;
        self.copy(at, want, out)
    }
}

impl Executable {
    fn copy(&mut self, at: u64, len: u64, out: &mut dyn Write) -> Result<()> {
        if len == 0 {
            return Ok(());
        }
        self.file.seek(SeekFrom::Start(at))?;
        let mut source = (&mut self.file).take(len);
        let copied = std::io::copy(&mut source, out)?;
        if copied != len {
            return Err(truncated());
        }
        Ok(())
    }
}

/// One section header as PE/COFF/TE share it.
struct RawSection {
    name: [u8; 8],
    virtual_size: u32,
    raw_size: u32,
    raw_offset: u32,
    characteristics: u32,
}

/// One section header as ELF describes it.
#[derive(Clone, Copy)]
struct ElfSection {
    name: u32,
    kind: u32,
    flags: u64,
    offset: u64,
    size: u64,
    link: u32,
    info: u32,
}

/// One program header as ELF describes it.
struct ElfSegment {
    kind: u32,
    flags: u32,
    offset: u64,
    size: u64,
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum Endian {
    Little,
    Big,
}

impl Endian {
    fn u16(self, bytes: &[u8], at: usize) -> Result<u16> {
        let raw = fixed::<2>(bytes, at)?;
        Ok(match self {
            Endian::Little => u16::from_le_bytes(raw),
            Endian::Big => u16::from_be_bytes(raw),
        })
    }

    fn u32(self, bytes: &[u8], at: usize) -> Result<u32> {
        let raw = fixed::<4>(bytes, at)?;
        Ok(match self {
            Endian::Little => u32::from_le_bytes(raw),
            Endian::Big => u32::from_be_bytes(raw),
        })
    }

    fn u64(self, bytes: &[u8], at: usize) -> Result<u64> {
        let raw = fixed::<8>(bytes, at)?;
        Ok(match self {
            Endian::Little => u64::from_le_bytes(raw),
            Endian::Big => u64::from_be_bytes(raw),
        })
    }
}

/// Reads an ELF image, exposing its sections, or its segments when no sections can be extracted.
fn read_elf(file: &mut File, length: u64) -> Result<(Vec<Entry>, Vec<Member>)> {
    if length < 16 {
        return Err(damaged("the ELF identification is cut short"));
    }
    let mut ident = [0u8; 16];
    read_at(file, 0, &mut ident)?;
    if &ident[..4] != b"\x7FELF" {
        return Err(damaged("the ELF magic is missing"));
    }
    let is64 = match ident[4] {
        1 => false,
        2 => true,
        other => return Err(damaged(format!("unknown ELF class {other}"))),
    };
    let endian = match ident[5] {
        1 => Endian::Little,
        2 => Endian::Big,
        other => return Err(damaged(format!("unknown ELF byte order {other}"))),
    };
    if ident[6] != 1 {
        return Err(damaged(format!(
            "unknown ELF identification version {}",
            ident[6]
        )));
    }

    let header_size = if is64 { 64usize } else { 52usize };
    if length < header_size as u64 {
        return Err(damaged("the ELF header is cut short"));
    }
    let mut header = [0u8; 64];
    read_at(file, 0, &mut header[..header_size])?;
    let header = &header[..header_size];

    let kind = endian.u16(header, 16)?;
    let machine = endian.u16(header, 18)?;
    let version = endian.u32(header, 20)?;
    if version != 1 {
        return Err(damaged(format!("unsupported ELF version {version}")));
    }
    if kind == 0 {
        return Err(damaged("the ELF file type is absent"));
    }
    if !(1..=4).contains(&kind) {
        return Err(Error::Unsupported(format!("ELF file type {kind}")));
    }
    if machine == MACHINE_UNKNOWN {
        return Err(damaged("the ELF machine is absent"));
    }
    if !supported_elf_machine(machine) {
        return Err(Error::Unsupported(format!("ELF machine {machine}")));
    }

    let (phoff, shoff, ehsize, phentsize, phnum, shentsize, shnum, shstrndx) = if is64 {
        (
            endian.u64(header, 32)?,
            endian.u64(header, 40)?,
            endian.u16(header, 52)?,
            endian.u16(header, 54)?,
            endian.u16(header, 56)?,
            endian.u16(header, 58)?,
            endian.u16(header, 60)?,
            endian.u16(header, 62)?,
        )
    } else {
        (
            u64::from(endian.u32(header, 28)?),
            u64::from(endian.u32(header, 32)?),
            endian.u16(header, 40)?,
            endian.u16(header, 42)?,
            endian.u16(header, 44)?,
            endian.u16(header, 46)?,
            endian.u16(header, 48)?,
            endian.u16(header, 50)?,
        )
    };
    if u64::from(ehsize) != header_size as u64 {
        return Err(damaged("the ELF header size does not match its class"));
    }

    let sh_size = if is64 { 64u64 } else { 40u64 };
    let mut sections: Vec<ElfSection> = Vec::new();
    let mut section_count = 0u64;
    if shoff == 0 {
        if shnum != 0 || shstrndx != SHN_UNDEF {
            return Err(damaged(
                "an ELF without a section table declares sections or a name table",
            ));
        }
    } else {
        if u64::from(shentsize) != sh_size {
            return Err(damaged("the ELF section header entry size is wrong"));
        }
        checked_range(shoff, sh_size, length, "the ELF section header table")?;
        let mut first = [0u8; 64];
        read_at(file, shoff, &mut first[..sh_size as usize])?;
        let section0 = parse_elf_section(endian, is64, &first[..sh_size as usize])?;
        section_count = if shnum == 0 {
            section0.size
        } else {
            u64::from(shnum)
        };
        if section_count == 0 {
            return Err(damaged("the ELF section header table has no sections"));
        }
        if section_count > MAX_SECTIONS {
            return Err(damaged("the ELF section count is implausibly high"));
        }
        let table_size = section_count
            .checked_mul(sh_size)
            .ok_or_else(|| damaged("the ELF section header table overflows"))?;
        checked_range(shoff, table_size, length, "the ELF section header table")?;
        let bytes = read_vec(file, shoff, table_size)?;
        for chunk in bytes.chunks_exact(sh_size as usize) {
            sections.push(parse_elf_section(endian, is64, chunk)?);
        }
    }
    let section0 = sections.first().copied();

    let name_table_index = if sections.is_empty() {
        if shstrndx != SHN_UNDEF {
            return Err(damaged("an ELF without sections names a section name table"));
        }
        None
    } else if shstrndx == SHN_UNDEF {
        None
    } else if shstrndx == SHN_XINDEX {
        let first = section0
            .ok_or_else(|| damaged("an ELF uses an extended name index without sections"))?;
        let index = u64::from(first.link);
        if index == 0 || index >= section_count {
            return Err(damaged("the ELF section name table index is out of range"));
        }
        Some(index as usize)
    } else if shstrndx >= SHN_LORESERVE {
        return Err(damaged("the ELF section name table index is reserved"));
    } else {
        let index = u64::from(shstrndx);
        if index >= section_count {
            return Err(damaged("the ELF section name table index is out of range"));
        }
        Some(index as usize)
    };

    let ph_size = if is64 { 56u64 } else { 32u64 };
    let mut segment_count = u64::from(phnum);
    if phnum == PN_XNUM {
        let first = section0
            .ok_or_else(|| damaged("an ELF uses extended segment numbering without sections"))?;
        segment_count = u64::from(first.info);
    }
    let mut segments = Vec::new();
    if segment_count > 0 {
        if phoff == 0 {
            return Err(damaged("the ELF program header table offset is missing"));
        }
        if u64::from(phentsize) != ph_size {
            return Err(damaged("the ELF program header entry size is wrong"));
        }
        if segment_count > MAX_SEGMENTS {
            return Err(damaged("the ELF segment count is implausibly high"));
        }
        let table_size = segment_count
            .checked_mul(ph_size)
            .ok_or_else(|| damaged("the ELF program header table overflows"))?;
        checked_range(phoff, table_size, length, "the ELF program header table")?;
        let bytes = read_vec(file, phoff, table_size)?;
        for chunk in bytes.chunks_exact(ph_size as usize) {
            let segment = parse_elf_segment(endian, is64, chunk)?;
            if segment.kind != PT_NULL && segment.size > 0 {
                checked_range(segment.offset, segment.size, length, "an ELF segment")?;
            }
            segments.push(segment);
        }
    }

    for section in &sections {
        if section.kind != SHT_NULL && section.kind != SHT_NOBITS && section.size > 0 {
            checked_range(section.offset, section.size, length, "an ELF section")?;
        }
    }

    let string_table = match name_table_index {
        Some(index) => {
            let section = sections
                .get(index)
                .ok_or_else(|| damaged("the ELF section name table is missing"))?;
            if section.kind != SHT_STRTAB {
                return Err(damaged(
                    "the ELF section name table is not a string table",
                ));
            }
            if section.size > TABLE_LIMIT {
                return Err(damaged("the ELF section name string table is implausibly long"));
            }
            checked_range(
                section.offset,
                section.size,
                length,
                "the ELF section name string table",
            )?;
            Some(read_vec(file, section.offset, section.size)?)
        }
        None => None,
    };
    if string_table.is_none() && sections.iter().skip(1).any(|section| section.name != 0) {
        return Err(damaged(
            "ELF sections carry names but there is no section name string table",
        ));
    }

    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut used = HashSet::new();
    for (index, section) in sections.iter().enumerate() {
        if section.kind == SHT_NULL {
            continue;
        }
        let name = match &string_table {
            Some(table) => elf_name(table, section.name)?,
            None => String::new(),
        };
        let (offset, size) = if section.kind == SHT_NOBITS {
            (0, 0)
        } else {
            (section.offset, section.size)
        };
        push_member(
            &mut entries,
            &mut members,
            &mut used,
            &name,
            index,
            offset,
            size,
            section.flags as u32,
            None,
        );
    }
    if entries.is_empty() {
        for (index, segment) in segments.iter().enumerate() {
            if segment.kind == PT_NULL || segment.size == 0 {
                continue;
            }
            push_member(
                &mut entries,
                &mut members,
                &mut used,
                &format!("segment{index}"),
                index,
                segment.offset,
                segment.size,
                segment.flags,
                None,
            );
        }
    }
    Ok((entries, members))
}

fn parse_elf_section(endian: Endian, is64: bool, bytes: &[u8]) -> Result<ElfSection> {
    if is64 {
        Ok(ElfSection {
            name: endian.u32(bytes, 0)?,
            kind: endian.u32(bytes, 4)?,
            flags: endian.u64(bytes, 8)?,
            offset: endian.u64(bytes, 24)?,
            size: endian.u64(bytes, 32)?,
            link: endian.u32(bytes, 40)?,
            info: endian.u32(bytes, 44)?,
        })
    } else {
        Ok(ElfSection {
            name: endian.u32(bytes, 0)?,
            kind: endian.u32(bytes, 4)?,
            flags: u64::from(endian.u32(bytes, 8)?),
            offset: u64::from(endian.u32(bytes, 16)?),
            size: u64::from(endian.u32(bytes, 20)?),
            link: endian.u32(bytes, 24)?,
            info: endian.u32(bytes, 28)?,
        })
    }
}

fn parse_elf_segment(endian: Endian, is64: bool, bytes: &[u8]) -> Result<ElfSegment> {
    if is64 {
        Ok(ElfSegment {
            kind: endian.u32(bytes, 0)?,
            flags: endian.u32(bytes, 4)?,
            offset: endian.u64(bytes, 8)?,
            size: endian.u64(bytes, 32)?,
        })
    } else {
        Ok(ElfSegment {
            kind: endian.u32(bytes, 0)?,
            offset: u64::from(endian.u32(bytes, 4)?),
            size: u64::from(endian.u32(bytes, 16)?),
            flags: endian.u32(bytes, 24)?,
        })
    }
}

fn elf_name(table: &[u8], offset: u32) -> Result<String> {
    let offset = offset as usize;
    if offset == 0 {
        return Ok(String::new());
    }
    if offset >= table.len() {
        return Err(damaged("an ELF section name starts past the string table"));
    }
    let rest = table
        .get(offset..)
        .ok_or_else(|| damaged("an ELF section name starts past the string table"))?;
    let end = rest
        .iter()
        .position(|byte| *byte == 0)
        .ok_or_else(|| damaged("an ELF section name is not terminated"))?;
    Ok(String::from_utf8_lossy(&rest[..end]).into_owned())
}

fn supported_elf_machine(machine: u16) -> bool {
    matches!(
        machine,
        1 | 2
            | 3
            | 4
            | 5
            | 7
            | 8
            | 10
            | 15
            | 17
            | 18
            | 20
            | 21
            | 22
            | 40
            | 42
            | 43
            | 50
            | 62
            | 76
            | 88
            | 89
            | 92
            | 94
            | 106
            | 110
            | 113
            | 140
            | 164
            | 167
            | 183
            | 189
            | 224
            | 243
            | 247
            | 258
    )
}

/// Reads a PE image.
fn read_pe(file: &mut File, length: u64) -> Result<(Vec<Entry>, Vec<Member>)> {
    if length < 0x40 {
        return Err(damaged("the MS-DOS header is cut short"));
    }
    let mut dos = [0u8; 0x40];
    read_at(file, 0, &mut dos)?;
    if &dos[..2] != b"MZ" {
        return Err(damaged("the PE file has no MZ signature"));
    }
    let pe_at = u64::from(le32(&dos, 0x3C)?);
    if pe_at < 0x40 {
        return Err(damaged("the PE header offset points into the MS-DOS header"));
    }
    let mut pe_signature = [0u8; 4];
    read_at(file, pe_at, &mut pe_signature)?;
    if &pe_signature != b"PE\0\0" {
        return Err(damaged("the PE signature is missing"));
    }

    let coff_at = pe_at
        .checked_add(4)
        .ok_or_else(|| damaged("the PE header offset overflows the file"))?;
    let mut coff = [0u8; 20];
    read_at(file, coff_at, &mut coff)?;
    let machine = le16(&coff, 0)?;
    let bits = machine_bits(machine)
        .ok_or_else(|| Error::Unsupported(format!("PE machine 0x{machine:04X}")))?;
    let section_count = u64::from(le16(&coff, 2)?);
    if section_count == 0 {
        return Err(damaged("the PE image declares no sections"));
    }
    let timestamp = le32(&coff, 4)?;
    let symbol_table = u64::from(le32(&coff, 8)?);
    let symbol_count = u64::from(le32(&coff, 12)?);
    let optional_size = u64::from(le16(&coff, 16)?);
    let optional_at = coff_at
        .checked_add(20)
        .ok_or_else(|| damaged("the PE optional header offset overflows the file"))?;
    if optional_size < 2 {
        return Err(damaged("the PE optional header is missing"));
    }
    checked_range(optional_at, optional_size, length, "the PE optional header")?;
    let mut magic_bytes = [0u8; 2];
    read_at(file, optional_at, &mut magic_bytes)?;
    let magic = u16::from_le_bytes(magic_bytes);
    let (fixed_size, expected_bits) = match magic {
        0x10B => (96u64, 32u8),
        0x20B => (112u64, 64u8),
        0x107 => return Err(Error::Unsupported("PE ROM images".to_string())),
        other => return Err(damaged(format!("unknown PE optional header magic 0x{other:04X}"))),
    };
    if optional_size < fixed_size {
        return Err(damaged("the PE optional header is too short"));
    }
    if bits != expected_bits {
        return Err(damaged(
            "the PE optional header class does not match its machine",
        ));
    }

    let optional = read_vec(file, optional_at, optional_size)?;
    let directories_at = if magic == 0x20B { 108usize } else { 92usize };
    let directory_count = u64::from(le32(&optional, directories_at)?);
    let available = (optional_size - fixed_size) / 8;
    if directory_count > available {
        return Err(damaged(
            "the PE data directories do not fit in the optional header",
        ));
    }

    let sections_at = optional_at
        .checked_add(optional_size)
        .ok_or_else(|| damaged("the PE section table offset overflows the file"))?;
    let sections = read_sections(
        file,
        sections_at,
        section_count,
        length,
        "the PE section table",
    )?;
    let string_table = coff_string_table(file, length, symbol_table, symbol_count)?;
    let modified = timestamp_ms(timestamp);

    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut used = HashSet::new();
    for (index, section) in sections.iter().enumerate() {
        let name = section_name(&section.name, string_table.as_deref())?;
        let raw_size = u64::from(section.raw_size);
        let (offset, size) = if raw_size == 0 {
            (0, 0)
        } else {
            let raw_offset = u64::from(section.raw_offset);
            checked_range(raw_offset, raw_size, length, "a PE section")?;
            let virtual_size = u64::from(section.virtual_size);
            let size = if virtual_size == 0 {
                raw_size
            } else {
                virtual_size.min(raw_size)
            };
            (raw_offset, size)
        };
        push_member(
            &mut entries,
            &mut members,
            &mut used,
            &name,
            index,
            offset,
            size,
            section.characteristics,
            modified,
        );
    }
    Ok((entries, members))
}

/// Reads a plain COFF object file.
fn read_coff(file: &mut File, length: u64) -> Result<(Vec<Entry>, Vec<Member>)> {
    if length < 20 {
        return Err(damaged("the COFF header is cut short"));
    }
    let mut header = [0u8; 20];
    read_at(file, 0, &mut header)?;
    let machine = le16(&header, 0)?;
    machine_bits(machine)
        .ok_or_else(|| Error::Unsupported(format!("COFF machine 0x{machine:04X}")))?;
    let section_count = u64::from(le16(&header, 2)?);
    if section_count == 0 {
        return Err(damaged("the COFF object declares no sections"));
    }
    let timestamp = le32(&header, 4)?;
    let symbol_table = u64::from(le32(&header, 8)?);
    let symbol_count = u64::from(le32(&header, 12)?);
    if le16(&header, 16)? != 0 {
        return Err(damaged(
            "a plain COFF object has an unexpected optional header",
        ));
    }
    let sections = read_sections(file, 20, section_count, length, "the COFF section table")?;
    let string_table = coff_string_table(file, length, symbol_table, symbol_count)?;
    let modified = timestamp_ms(timestamp);

    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut used = HashSet::new();
    for (index, section) in sections.iter().enumerate() {
        let name = section_name(&section.name, string_table.as_deref())?;
        let raw_size = u64::from(section.raw_size);
        let (offset, size) = if raw_size == 0 {
            (0, 0)
        } else {
            let raw_offset = u64::from(section.raw_offset);
            checked_range(raw_offset, raw_size, length, "a COFF section")?;
            (raw_offset, raw_size)
        };
        push_member(
            &mut entries,
            &mut members,
            &mut used,
            &name,
            index,
            offset,
            size,
            section.characteristics,
            modified,
        );
    }
    Ok((entries, members))
}

/// Reads a UEFI TE image.
fn read_te(file: &mut File, length: u64) -> Result<(Vec<Entry>, Vec<Member>)> {
    if length < 40 {
        return Err(damaged("the TE header is cut short"));
    }
    let mut header = [0u8; 40];
    read_at(file, 0, &mut header)?;
    if &header[..2] != b"VZ" {
        return Err(damaged("the TE signature is missing"));
    }
    let machine = le16(&header, 2)?;
    machine_bits(machine)
        .ok_or_else(|| Error::Unsupported(format!("TE machine 0x{machine:04X}")))?;
    let section_count = u64::from(header[4]);
    if section_count == 0 {
        return Err(damaged("the TE image declares no sections"));
    }
    let stripped_size = u64::from(le16(&header, 6)?);
    if stripped_size < 40 {
        return Err(damaged("the TE stripped size is smaller than its header"));
    }
    let stripped_offset = stripped_size - 40;

    let sections = read_sections(file, 40, section_count, length, "the TE section table")?;
    let mut entries = Vec::new();
    let mut members = Vec::new();
    let mut used = HashSet::new();
    for (index, section) in sections.iter().enumerate() {
        let name = section_name(&section.name, None)?;
        let raw_size = u64::from(section.raw_size);
        let (offset, size) = if raw_size == 0 {
            (0, 0)
        } else {
            let raw_offset = u64::from(section.raw_offset);
            let offset = raw_offset
                .checked_sub(stripped_offset)
                .ok_or_else(|| damaged("a TE section starts before the file"))?;
            checked_range(offset, raw_size, length, "a TE section")?;
            let virtual_size = u64::from(section.virtual_size);
            let size = if virtual_size == 0 {
                raw_size
            } else {
                virtual_size.min(raw_size)
            };
            (offset, size)
        };
        push_member(
            &mut entries,
            &mut members,
            &mut used,
            &name,
            index,
            offset,
            size,
            section.characteristics,
            None,
        );
    }
    Ok((entries, members))
}

fn read_sections(
    file: &mut File,
    at: u64,
    count: u64,
    length: u64,
    what: &str,
) -> Result<Vec<RawSection>> {
    if count == 0 {
        return Err(damaged(format!("{what} has no sections")));
    }
    if count > MAX_SECTIONS {
        return Err(damaged(format!("{what} has too many sections")));
    }
    let size = count
        .checked_mul(40)
        .ok_or_else(|| damaged(format!("{what} size overflows")))?;
    checked_range(at, size, length, what)?;
    let bytes = read_vec(file, at, size)?;
    bytes.chunks_exact(40).map(parse_raw_section).collect()
}

fn parse_raw_section(bytes: &[u8]) -> Result<RawSection> {
    if bytes.len() < 40 {
        return Err(truncated());
    }
    let mut name = [0u8; 8];
    name.copy_from_slice(&bytes[..8]);
    Ok(RawSection {
        name,
        virtual_size: le32(bytes, 8)?,
        raw_size: le32(bytes, 16)?,
        raw_offset: le32(bytes, 20)?,
        characteristics: le32(bytes, 36)?,
    })
}

/// Resolves an 8-byte PE/COFF/TE section name, following a `/decimal` string-table reference.
fn section_name(raw: &[u8; 8], string_table: Option<&[u8]>) -> Result<String> {
    let end = raw.iter().position(|byte| *byte == 0).unwrap_or(raw.len());
    let bytes = &raw[..end];
    if bytes.len() > 1 && bytes[0] == b'/' && bytes[1..].iter().all(u8::is_ascii_digit) {
        let text = std::str::from_utf8(&bytes[1..])
            .map_err(|_| damaged("a COFF long section name has an invalid offset"))?;
        let offset: usize = text
            .parse()
            .map_err(|_| damaged("a COFF long section name has an invalid offset"))?;
        let table = string_table.ok_or_else(|| {
            damaged("a COFF long section name refers to a string table that is not there")
        })?;
        if offset < 4 || offset >= table.len() {
            return Err(damaged(
                "a COFF long section name points outside its string table",
            ));
        }
        let rest = table
            .get(offset..)
            .ok_or_else(|| damaged("a COFF long section name points outside its string table"))?;
        let end = rest
            .iter()
            .position(|byte| *byte == 0)
            .ok_or_else(|| damaged("a COFF long section name is not terminated"))?;
        return Ok(String::from_utf8_lossy(&rest[..end]).into_owned());
    }
    Ok(String::from_utf8_lossy(bytes).into_owned())
}

/// Validates the COFF symbol/string tables and returns the string table when one is declared.
fn coff_string_table(
    file: &mut File,
    length: u64,
    symbol_table: u64,
    symbol_count: u64,
) -> Result<Option<Vec<u8>>> {
    if symbol_table == 0 && symbol_count == 0 {
        return Ok(None);
    }
    if symbol_table == 0 {
        return Err(damaged(
            "a COFF symbol table has a symbol count but no offset",
        ));
    }
    let symbols_size = symbol_count
        .checked_mul(18)
        .ok_or_else(|| damaged("the COFF symbol table size overflows"))?;
    let table_at = symbol_table
        .checked_add(symbols_size)
        .ok_or_else(|| damaged("the COFF symbol table runs past the end of the file"))?;
    if table_at > length {
        return Err(damaged(
            "the COFF symbol table runs past the end of the file",
        ));
    }
    if length - table_at < 4 {
        return Err(damaged("the COFF string table is cut short"));
    }
    let mut size_bytes = [0u8; 4];
    read_at(file, table_at, &mut size_bytes)?;
    let size = u64::from(u32::from_le_bytes(size_bytes));
    if size < 4 {
        return Err(damaged(
            "the COFF string table is shorter than its own length field",
        ));
    }
    if size > TABLE_LIMIT {
        return Err(damaged("the COFF string table is implausibly long"));
    }
    checked_range(table_at, size, length, "the COFF string table")?;
    Ok(Some(read_vec(file, table_at, size)?))
}

fn machine_bits(machine: u16) -> Option<u8> {
    Some(match machine {
        MACHINE_I386
        | 0x0162
        | 0x0166
        | 0x0168
        | 0x0169
        | 0x0184
        | 0x01A2
        | 0x01A3
        | 0x01A6
        | 0x01A8
        | MACHINE_ARM
        | 0x01C2
        | 0x01C4
        | 0x01D3
        | 0x01F0
        | 0x01F1
        | 0x0266
        | 0x0366
        | 0x0466
        | 0x0520
        | 0x0CEF
        | MACHINE_RISCV32
        | MACHINE_LOONGARCH32 => 32,
        MACHINE_IA64
        | 0x0284
        | MACHINE_RISCV64
        | MACHINE_LOONGARCH64
        | MACHINE_AMD64
        | MACHINE_ARM64
        | MACHINE_ARM64EC
        | MACHINE_ARM64X => 64,
        _ => return None,
    })
}

/// Turns one section into an entry, synthesizing and deduplicating its archive name.
fn push_member(
    entries: &mut Vec<Entry>,
    members: &mut Vec<Member>,
    used: &mut HashSet<String>,
    raw_name: &str,
    index: usize,
    offset: u64,
    size: u64,
    attributes: u32,
    modified: Option<i64>,
) {
    let base = clean_name(raw_name, index);
    let name = unique_name(base, used);
    let entry_index = entries.len();
    entries.push(Entry {
        index: entry_index,
        name,
        is_directory: false,
        size,
        compressed: size,
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified,
        attributes,
    });
    members.push(Member { offset, size });
}

fn clean_name(raw: &str, index: usize) -> String {
    let mut out = String::with_capacity(raw.len());
    for character in raw.chars() {
        match character {
            '/' | '\\' => out.push('_'),
            '\0' => {}
            character if character.is_control() => out.push('_'),
            character => out.push(character),
        }
    }
    let trimmed = out.trim();
    if trimmed.is_empty() || trimmed == "." || trimmed == ".." {
        format!("section{index}")
    } else {
        trimmed.to_string()
    }
}

fn unique_name(base: String, used: &mut HashSet<String>) -> String {
    if used.insert(base.clone()) {
        return base;
    }
    let mut suffix = 1usize;
    loop {
        let candidate = format!("{base}.{suffix}");
        if used.insert(candidate.clone()) {
            return candidate;
        }
        suffix += 1;
    }
}

fn timestamp_ms(timestamp: u32) -> Option<i64> {
    if timestamp == 0 {
        None
    } else {
        Some(i64::from(timestamp) * 1000)
    }
}

/// Reads `bytes.len()` bytes at `offset`, calling a file that ends early damaged.
fn read_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => truncated(),
        _ => Error::Io(error),
    })
}

fn read_vec(file: &mut File, offset: u64, length: u64) -> Result<Vec<u8>> {
    let size = usize::try_from(length)
        .map_err(|_| damaged("the structure is too long to fit in memory"))?;
    let mut bytes = vec![0u8; size];
    read_at(file, offset, &mut bytes)?;
    Ok(bytes)
}

fn checked_range(offset: u64, size: u64, length: u64, what: &str) -> Result<()> {
    let end = offset
        .checked_add(size)
        .ok_or_else(|| damaged(format!("{what} overflows the file")))?;
    if end > length {
        return Err(damaged(format!("{what} runs past the end of the file")));
    }
    Ok(())
}

fn fixed<const N: usize>(bytes: &[u8], at: usize) -> Result<[u8; N]> {
    let end = at.checked_add(N).ok_or_else(truncated)?;
    let slice = bytes.get(at..end).ok_or_else(truncated)?;
    let mut out = [0u8; N];
    out.copy_from_slice(slice);
    Ok(out)
}

fn le16(bytes: &[u8], at: usize) -> Result<u16> {
    Ok(u16::from_le_bytes(fixed::<2>(bytes, at)?))
}

fn le32(bytes: &[u8], at: usize) -> Result<u32> {
    Ok(u32::from_le_bytes(fixed::<4>(bytes, at)?))
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}

fn truncated() -> Error {
    damaged("the file ends before the structure it describes")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn signatures_cover_elf_pe_coff_and_te() {
        assert_eq!(signature(b"\x7FELF"), Some(Format::Elf));
        assert_eq!(signature(b"VZ"), Some(Format::Te));
        let mut coff_x86 = [0u8; 20];
        coff_x86[..2].copy_from_slice(&MACHINE_I386.to_le_bytes());
        assert_eq!(signature(&coff_x86), Some(Format::Coff));
        let mut coff_x64 = [0u8; 20];
        coff_x64[..2].copy_from_slice(&MACHINE_AMD64.to_le_bytes());
        assert_eq!(signature(&coff_x64), Some(Format::Coff));
        let mut dos = [0u8; 0x80];
        dos[..2].copy_from_slice(b"MZ");
        dos[0x3C..0x40].copy_from_slice(&0x40u32.to_le_bytes());
        assert_eq!(signature(&dos), None);
        dos[0x40..0x44].copy_from_slice(b"PE\0\0");
        assert_eq!(signature(&dos), Some(Format::Pe));
        assert_eq!(signature(b"not an executable"), None);
    }
}
