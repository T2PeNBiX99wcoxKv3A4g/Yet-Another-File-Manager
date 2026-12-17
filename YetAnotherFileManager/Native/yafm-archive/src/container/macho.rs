//! Mach-O images and universal (Mub) binaries.
//!
//! Both flavours are read-only containers whose bytes already sit in the file: nothing is
//! decompressed, so every member has [`Method::Store`] and its compressed size equals its size.
//!
//! Member naming:
//!
//! * A **thin Mach-O** (32/64-bit, little or big endian) lists every section as
//!   `<segment>/<section>`, for example `__TEXT/__text`. File-backed sections come straight from
//!   `section.offset` / `section.size`; zero-fill sections (`S_ZEROFILL`, `S_GB_ZEROFILL`,
//!   `S_THREAD_LOCAL_ZEROFILL`) have no bytes in the file and are exposed as zero-filled members
//!   of their declared size. Segments without sections (such as `__PAGEZERO`) are listed as
//!   `<segment>`. A member's `attributes` word is the section or segment flags from its header.
//! * A **universal/fat** Mach-O (32/64-bit fat tables, little or big endian) lists one member per
//!   architecture slice: the raw Mach-O image at the fat entry's offset. Names are the CPU names
//!   `x86`, `x86_64`, `arm`, `arm64`, `arm64_32`, `ppc`, `ppc64`, `mips`, `mips64`, `m68k`,
//!   `m88k`, `sparc`, `hppa`, `i860`, `alpha`, `vax` or `cpu_<8 hex digits>` for anything else.
//!
//! Names have `/` and control characters replaced with `_`; if two members would collide, `_2`,
//! `_3`, ... is appended. Exotic load commands other than `LC_SEGMENT` / `LC_SEGMENT_64` are
//! skipped. Every offset, size and count is checked against the file before it is believed, so a
//! truncated or malformed image opens with [`Error::Damaged`], never a panic.
//!
//! `CAFEBABE` is both the 32-bit fat magic and Java's class-file magic. A Java class stores its
//! minor/major version in the next four bytes, and every real class has a major version of at
//! least 45, so the fat architecture count is never below 45 for one. Fat recognition therefore
//! requires a count of 1..=`MAX_ARCHS` (32), which both bounds the table and keeps Java classes
//! out.

use std::collections::HashSet;
use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// How many architectures a universal binary may name. Also below the smallest Java class major
/// version, which is what separates a `CAFEBABE` fat table from a Java class file.
const MAX_ARCHS: u32 = 32;

/// How large a load-command table may be before the file is called damaged.
const LOAD_LIMIT: u64 = 32 << 20;

const LC_SEGMENT: u32 = 0x01;
const LC_SEGMENT_64: u32 = 0x19;

const SECTION_ZEROFILL: u32 = 0x1;
const SECTION_GB_ZEROFILL: u32 = 0xC;
const SECTION_THREAD_LOCAL_ZEROFILL: u32 = 0x12;

#[derive(Clone, Copy)]
enum Endian {
    Little,
    Big,
}

#[derive(Clone, Copy)]
struct ThinMagic {
    is64: bool,
    endian: Endian,
}

fn thin_magic(bytes: &[u8]) -> Option<ThinMagic> {
    match bytes {
        [0xFE, 0xED, 0xFA, 0xCE] => Some(ThinMagic {
            is64: false,
            endian: Endian::Big,
        }),
        [0xCE, 0xFA, 0xED, 0xFE] => Some(ThinMagic {
            is64: false,
            endian: Endian::Little,
        }),
        [0xFE, 0xED, 0xFA, 0xCF] => Some(ThinMagic {
            is64: true,
            endian: Endian::Big,
        }),
        [0xCF, 0xFA, 0xED, 0xFE] => Some(ThinMagic {
            is64: true,
            endian: Endian::Little,
        }),
        _ => None,
    }
}

#[derive(Clone, Copy)]
struct FatMagic {
    is64: bool,
    endian: Endian,
}

fn fat_magic(bytes: &[u8]) -> Option<FatMagic> {
    match bytes {
        [0xCA, 0xFE, 0xBA, 0xBE] => Some(FatMagic {
            is64: false,
            endian: Endian::Big,
        }),
        [0xBE, 0xBA, 0xFE, 0xCA] => Some(FatMagic {
            is64: false,
            endian: Endian::Little,
        }),
        [0xCA, 0xFE, 0xBA, 0xBF] => Some(FatMagic {
            is64: true,
            endian: Endian::Big,
        }),
        [0xBF, 0xBA, 0xFE, 0xCA] => Some(FatMagic {
            is64: true,
            endian: Endian::Little,
        }),
        _ => None,
    }
}

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    let magic = head.get(..4)?;
    if thin_magic(magic).is_some() {
        return Some(Format::MachO);
    }

    if let Some(fat) = fat_magic(magic) {
        // Only big-endian 32-bit fat (`CAFEBABE`) collides with Java classes; the three other
        // fat magics cannot be one.
        if !fat.is64 && matches!(fat.endian, Endian::Big) {
            let count = head.get(4..8)?;
            let count = u32::from_be_bytes([count[0], count[1], count[2], count[3]]);
            // A Java class file's bytes 4..8 are minor<<16 | major, with major >= 45, so any
            // real class is rejected right here. A truncated universal binary with a plausible
            // count still says Mub so `open` can report it as damaged.
            if count == 0 || count > MAX_ARCHS {
                return None;
            }
            let table_end = 8u64 + u64::from(count) * 20;
            let complete = ((head.len() - 8) / 20).min(count as usize);
            for index in 0..complete {
                let at = 8 + index * 20;
                let offset =
                    u32::from_be_bytes([head[at + 8], head[at + 9], head[at + 10], head[at + 11]])
                        as u64;
                let size = u32::from_be_bytes([
                    head[at + 12],
                    head[at + 13],
                    head[at + 14],
                    head[at + 15],
                ]) as u64;
                if size == 0 || offset < table_end || offset.checked_add(size).is_none() {
                    return None;
                }
            }
        }
        return Some(Format::Mub);
    }

    None
}

pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length < 4 {
        return Err(damaged("the file is too short to hold a Mach-O signature"));
    }

    let mut magic = [0u8; 4];
    read_at(&mut file, 0, &mut magic)?;

    let (format, built) = if let Some(thin) = thin_magic(&magic) {
        (Format::MachO, thin_image(&mut file, length, thin)?)
    } else if let Some(fat) = fat_magic(&magic) {
        (Format::Mub, fat_image(&mut file, length, fat)?)
    } else {
        return Err(damaged(
            "the file does not start with a Mach-O or universal signature",
        ));
    };

    Ok(Box::new(MachOFile {
        file,
        format,
        entries: built.entries,
        plans: built.plans,
    }))
}

/// An opened Mach-O image or universal binary.
struct MachOFile {
    file: File,
    format: Format,
    entries: Vec<Entry>,
    plans: Vec<Plan>,
}

/// Where a member's bytes come from.
#[derive(Clone, Copy)]
enum Plan {
    Direct { offset: u64, size: u64 },
    ZeroFill { size: u64 },
}

impl Archive for MachOFile {
    fn format(&self) -> Format {
        self.format.clone()
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let plan = *self
            .plans
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        match plan {
            Plan::Direct { offset, size } => self.copy_direct(offset, size, out),
            Plan::ZeroFill { size } => write_zeros(size, out),
        }
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let plan = *self
            .plans
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        match plan {
            Plan::Direct { offset: at, size } => {
                if offset >= size {
                    return Ok(());
                }
                let want = (len as u64).min(size - offset);
                let start = at
                    .checked_add(offset)
                    .ok_or_else(|| damaged("a member range overflows the file offset"))?;
                self.copy_direct(start, want, out)
            }
            Plan::ZeroFill { size } => {
                if offset >= size {
                    return Ok(());
                }
                write_zeros((len as u64).min(size - offset), out)
            }
        }
    }
}

impl MachOFile {
    /// Copies exactly `size` bytes from `offset`; a short read is a damaged archive.
    fn copy_direct(&mut self, offset: u64, size: u64, out: &mut dyn Write) -> Result<()> {
        if size == 0 {
            return Ok(());
        }
        self.file.seek(SeekFrom::Start(offset))?;
        let copied = std::io::copy(&mut (&mut self.file).take(size), out)?;
        if copied != size {
            return Err(damaged("the file ends before the member's data"));
        }
        Ok(())
    }
}

/// The entries and their source plans collected while parsing.
struct Built {
    entries: Vec<Entry>,
    plans: Vec<Plan>,
    used: HashSet<String>,
}

impl Built {
    fn new() -> Built {
        Built {
            entries: Vec::new(),
            plans: Vec::new(),
            used: HashSet::new(),
        }
    }

    fn add(&mut self, base: String, size: u64, attributes: u32, plan: Plan) {
        let name = unique(&mut self.used, base);
        let index = self.entries.len();
        self.entries.push(Entry {
            index,
            name,
            is_directory: false,
            size,
            compressed: size,
            crc32: 0,
            method: Method::Store,
            encrypted: false,
            modified: None,
            attributes,
        });
        self.plans.push(plan);
    }
}

// ---------------------------------------------------------------------------------------------
// Thin Mach-O
// ---------------------------------------------------------------------------------------------

fn thin_image(file: &mut File, length: u64, magic: ThinMagic) -> Result<Built> {
    let header_size = if magic.is64 { 32u64 } else { 28u64 };
    if length < header_size {
        return Err(damaged("the Mach-O header is cut short"));
    }

    let mut header = vec![0u8; header_size as usize];
    read_at(file, 0, &mut header)?;

    let ncmds = word(&header, 16, magic.endian)?;
    let sizeofcmds = word(&header, 20, magic.endian)?;

    let commands_start = header_size;
    let commands_end = commands_start
        .checked_add(u64::from(sizeofcmds))
        .ok_or_else(|| damaged("the load-command table overflows the file offset"))?;
    if commands_end > length {
        return Err(damaged("the load commands run past the end of the file"));
    }
    if u64::from(sizeofcmds) > LOAD_LIMIT {
        return Err(damaged("the load-command table is implausibly long"));
    }
    if ncmds > 0 && u64::from(ncmds) * 8 > u64::from(sizeofcmds) {
        return Err(damaged(
            "the load-command count cannot fit in the load-command table",
        ));
    }

    let commands = read_vec(file, commands_start, u64::from(sizeofcmds))?;
    let mut built = Built::new();
    let mut at = 0usize;

    for _ in 0..ncmds {
        let prefix = take(&commands, at, 8)?;
        let cmd = word(prefix, 0, magic.endian)?;
        let cmdsize = word(prefix, 4, magic.endian)?;
        if cmdsize < 8 || !cmdsize.is_multiple_of(4) {
            return Err(damaged("a load command has an invalid size"));
        }
        let cmdsize = usize::try_from(cmdsize)
            .map_err(|_| damaged("a load command is too long for this machine"))?;
        let command = take(&commands, at, cmdsize)?;

        match cmd {
            LC_SEGMENT => {
                if magic.is64 {
                    return Err(damaged("a 64-bit Mach-O contains a 32-bit segment command"));
                }
                parse_segment(command, magic.endian, false, length, &mut built)?;
            }
            LC_SEGMENT_64 => {
                if !magic.is64 {
                    return Err(damaged("a 32-bit Mach-O contains a 64-bit segment command"));
                }
                parse_segment(command, magic.endian, true, length, &mut built)?;
            }
            // Other load commands (symbol tables, dylibs, code signatures, ...) are not needed
            // to locate the image's segments and sections.
            _ => {}
        }

        at = at
            .checked_add(cmdsize)
            .ok_or_else(|| damaged("the load-command cursor overflows"))?;
    }

    Ok(built)
}

fn parse_segment(
    command: &[u8],
    endian: Endian,
    is64: bool,
    file_len: u64,
    built: &mut Built,
) -> Result<()> {
    let (header_len, section_len) = if is64 { (72usize, 80usize) } else { (56, 68) };
    if command.len() < header_len {
        return Err(damaged("a segment command is cut short"));
    }

    let segment_name = raw_name(take(command, 8, 16)?);

    let (fileoff, filesize, nsects, flags) = if is64 {
        (
            double(command, 40, endian)?,
            double(command, 48, endian)?,
            word(command, 64, endian)?,
            word(command, 68, endian)?,
        )
    } else {
        (
            u64::from(word(command, 32, endian)?),
            u64::from(word(command, 36, endian)?),
            word(command, 48, endian)?,
            word(command, 52, endian)?,
        )
    };

    let segment_end = fileoff
        .checked_add(filesize)
        .ok_or_else(|| damaged("a segment's file range overflows"))?;
    if segment_end > file_len {
        return Err(damaged("a segment runs past the end of the file"));
    }

    let table_bytes = u64::from(nsects)
        .checked_mul(section_len as u64)
        .and_then(|bytes| bytes.checked_add(header_len as u64))
        .ok_or_else(|| damaged("a segment's section table overflows"))?;
    if table_bytes > command.len() as u64 {
        return Err(damaged(
            "a segment's section table runs past its load command",
        ));
    }
    let nsects = usize::try_from(nsects)
        .map_err(|_| damaged("a segment lists too many sections for this machine"))?;

    if nsects == 0 {
        let base = segment_name.unwrap_or_else(|| format!("segment_{}", built.entries.len()));
        built.add(
            base,
            filesize,
            flags,
            Plan::Direct {
                offset: fileoff,
                size: filesize,
            },
        );
        return Ok(());
    }

    for index in 0..nsects {
        let at = header_len + index * section_len;
        let section = take(command, at, section_len)?;
        parse_section(
            section,
            endian,
            is64,
            file_len,
            segment_name.as_deref(),
            index,
            built,
        )?;
    }
    Ok(())
}

fn parse_section(
    section: &[u8],
    endian: Endian,
    is64: bool,
    file_len: u64,
    parent_segment: Option<&str>,
    section_index: usize,
    built: &mut Built,
) -> Result<()> {
    let sectname = raw_name(take(section, 0, 16)?);
    let segname = raw_name(take(section, 16, 16)?);
    let (size, offset, flags) = if is64 {
        (
            double(section, 40, endian)?,
            u64::from(word(section, 48, endian)?),
            word(section, 64, endian)?,
        )
    } else {
        (
            u64::from(word(section, 36, endian)?),
            u64::from(word(section, 40, endian)?),
            word(section, 56, endian)?,
        )
    };

    let segment = segname
        .as_deref()
        .or(parent_segment)
        .unwrap_or("segment")
        .to_string();
    let section = sectname.unwrap_or_else(|| format!("section_{section_index}"));
    let base = format!("{segment}/{section}");

    let kind = flags & 0xFF;
    let zero_fill = matches!(
        kind,
        SECTION_ZEROFILL | SECTION_GB_ZEROFILL | SECTION_THREAD_LOCAL_ZEROFILL
    );
    let plan = if zero_fill {
        Plan::ZeroFill { size }
    } else {
        let end = offset
            .checked_add(size)
            .ok_or_else(|| damaged("a section's file range overflows"))?;
        if offset > file_len || end > file_len {
            return Err(damaged("a section runs past the end of the file"));
        }
        Plan::Direct { offset, size }
    };

    built.add(base, size, flags, plan);
    Ok(())
}

// ---------------------------------------------------------------------------------------------
// Fat / universal Mach-O
// ---------------------------------------------------------------------------------------------

fn fat_image(file: &mut File, length: u64, magic: FatMagic) -> Result<Built> {
    if length < 8 {
        return Err(damaged("the universal header is cut short"));
    }
    let mut header = [0u8; 8];
    read_at(file, 0, &mut header)?;
    let count = word(&header, 4, magic.endian)?;
    if count == 0 {
        return Err(damaged("the universal binary has no architectures"));
    }
    if count > MAX_ARCHS {
        return Err(damaged(
            "the universal binary lists more architectures than supported",
        ));
    }

    let entry_len = if magic.is64 { 32u64 } else { 20u64 };
    let table_len = u64::from(count)
        .checked_mul(entry_len)
        .ok_or_else(|| damaged("the architecture table overflows"))?;
    let table_end = 8u64
        .checked_add(table_len)
        .ok_or_else(|| damaged("the architecture table overflows"))?;
    if table_end > length {
        return Err(damaged(
            "the architecture table runs past the end of the file",
        ));
    }

    let table = read_vec(file, 8, table_len)?;
    let entry_len = entry_len as usize;
    let mut built = Built::new();

    for index in 0..count as usize {
        let at = index * entry_len;
        let cputype = word(&table, at, magic.endian)?;
        let (_cpusubtype, offset, size) = if magic.is64 {
            (
                word(&table, at + 4, magic.endian)?,
                double(&table, at + 8, magic.endian)?,
                double(&table, at + 16, magic.endian)?,
            )
        } else {
            (
                word(&table, at + 4, magic.endian)?,
                u64::from(word(&table, at + 8, magic.endian)?),
                u64::from(word(&table, at + 12, magic.endian)?),
            )
        };

        if size == 0 {
            return Err(damaged("an architecture slice has no bytes"));
        }
        if offset < table_end {
            return Err(damaged(
                "an architecture slice overlaps the universal header",
            ));
        }
        let end = offset
            .checked_add(size)
            .ok_or_else(|| damaged("an architecture slice's range overflows"))?;
        if end > length {
            return Err(damaged(
                "an architecture slice runs past the end of the file",
            ));
        }

        built.add(cpu_name(cputype), size, 0, Plan::Direct { offset, size });
    }

    Ok(built)
}

fn cpu_name(cputype: u32) -> String {
    let name = match cputype {
        1 => "vax",
        6 => "m68k",
        7 => "x86",
        8 => "mips",
        10 => "mc98000",
        11 => "hppa",
        12 => "arm",
        13 => "m88k",
        14 => "sparc",
        15 => "i860",
        16 => "alpha",
        18 => "ppc",
        0x0100_0007 => "x86_64",
        0x0100_0008 => "mips64",
        0x0100_000C => "arm64",
        0x0100_0012 => "ppc64",
        0x0200_000C => "arm64_32",
        _ => return format!("cpu_{cputype:08x}"),
    };
    name.to_string()
}

// ---------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------

/// A NUL-terminated 16-byte Mach-O name, made safe for an archive path component.
fn raw_name(bytes: &[u8]) -> Option<String> {
    let end = bytes
        .iter()
        .position(|byte| *byte == 0)
        .unwrap_or(bytes.len());
    let text = String::from_utf8_lossy(&bytes[..end]);
    let cleaned: String = text
        .trim_end()
        .chars()
        .map(|character| {
            if character == '/' || character == '\\' || character.is_control() {
                '_'
            } else {
                character
            }
        })
        .collect();
    if cleaned.is_empty() {
        None
    } else {
        Some(cleaned)
    }
}

fn unique(used: &mut HashSet<String>, base: String) -> String {
    if used.insert(base.clone()) {
        return base;
    }
    let mut suffix = 2u64;
    loop {
        let candidate = format!("{base}_{suffix}");
        if used.insert(candidate.clone()) {
            return candidate;
        }
        suffix += 1;
    }
}

fn write_zeros(mut size: u64, out: &mut dyn Write) -> Result<()> {
    const ZEROS: [u8; 4096] = [0; 4096];
    while size > 0 {
        let chunk = usize::try_from(size.min(ZEROS.len() as u64)).unwrap_or(ZEROS.len());
        out.write_all(&ZEROS[..chunk])?;
        size -= chunk as u64;
    }
    Ok(())
}

fn take<'a>(bytes: &'a [u8], offset: usize, length: usize) -> Result<&'a [u8]> {
    let end = offset
        .checked_add(length)
        .ok_or_else(|| damaged("a Mach-O field offset overflows"))?;
    bytes
        .get(offset..end)
        .ok_or_else(|| damaged("a Mach-O header or command is cut short"))
}

fn word(bytes: &[u8], offset: usize, endian: Endian) -> Result<u32> {
    let field = take(bytes, offset, 4)?;
    let bytes = [field[0], field[1], field[2], field[3]];
    Ok(match endian {
        Endian::Little => u32::from_le_bytes(bytes),
        Endian::Big => u32::from_be_bytes(bytes),
    })
}

fn double(bytes: &[u8], offset: usize, endian: Endian) -> Result<u64> {
    let field = take(bytes, offset, 8)?;
    let bytes = [
        field[0], field[1], field[2], field[3], field[4], field[5], field[6], field[7],
    ];
    Ok(match endian {
        Endian::Little => u64::from_le_bytes(bytes),
        Endian::Big => u64::from_be_bytes(bytes),
    })
}

fn read_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => damaged("the file ends before its headers do"),
        _ => Error::Io(error),
    })
}

fn read_vec(file: &mut File, offset: u64, length: u64) -> Result<Vec<u8>> {
    let length = usize::try_from(length)
        .map_err(|_| damaged("a header table is too long for this machine"))?;
    let mut bytes = vec![0u8; length];
    read_at(file, offset, &mut bytes)?;
    Ok(bytes)
}

fn damaged(reason: &str) -> Error {
    Error::Damaged(reason.to_string())
}
