//! UEFI firmware volumes and capsules.
//!
//! A firmware volume (EFI_FIRMWARE_VOLUME_HEADER) is a block of flash formatted as a small
//! filesystem: a header with a block map and optional extended header, then FFS files laid out on
//! eight-byte boundaries. Each FFS file is named by a GUID and, unless it is a raw file, contains a
//! stream of sections: user-interface names, PE32/TE images, raw payloads and encapsulation sections
//! that hold more sections.
//!
//! The reader exposes one directory per sectioned FFS file, named by its UI section when it has one
//! and by its GUID otherwise, with its sections as members underneath. Raw files are plain members.
//! Nested firmware volumes, EFI standard/Tiano-compressed sections and LZMA-compressed sections
//! are unpacked into the same tree; unknown compression types and unknown GUID-defined sections
//! are listed with their payload size and report [`Error::Unsupported`] when extracted instead of
//! being silently dropped.
//!
//! A UEFI capsule (EFI_CAPSULE_HEADER) is a GUID, a header size, flags and an image size followed by
//! the capsule image. When the image begins with a firmware volume its files are exposed directly;
//! otherwise the payload after the capsule header is a single raw member.

use std::collections::HashSet;
use std::fs::File;
use std::io::{Cursor, Read, Seek, SeekFrom, Write};
use std::path::Path;
use std::sync::Arc;

use super::{Archive, Entry, Method, OpenOptions};
use crate::codec::lzma;
use crate::error::{Error, Result};
use crate::format::Format;

/// How much of the file the signature check may see, matching the detector's shared head.
const HEAD_SIZE: usize = 0x8008;
/// The firmware volume signature at offset 40 (`_FVH` in little endian).
const FV_SIGNATURE: &[u8; 4] = b"_FVH";
/// How deeply nested firmware volumes and encapsulation sections may go.
const MAX_DEPTH: usize = 32;
/// How many members a firmware image may expose before it is called damaged.
const MAX_ENTRIES: usize = 100_000;
/// The largest decompressed section the reader will materialise.
const DECOMPRESS_LIMIT: u64 = 256 << 20;
/// A UI section is a short UTF-16 string; anything larger is damage.
const UI_LIMIT: u64 = 1 << 20;

/// EFI_FIRMWARE_FILE_SYSTEM (FFS1) GUID.
const FS1_GUID: [u8; 16] = [
    0xD9, 0x54, 0x93, 0x7A, 0x68, 0x04, 0x4A, 0x44, 0x81, 0xCE, 0x0B, 0xF6, 0x17, 0xD8, 0x90, 0xDF,
];
/// EFI_FIRMWARE_FILE_SYSTEM2 GUID.
const FS2_GUID: [u8; 16] = [
    0x78, 0xE5, 0x8C, 0x8C, 0x3D, 0x8A, 0x1C, 0x4F, 0x99, 0x35, 0x89, 0x61, 0x85, 0xC3, 0x2D, 0xD3,
];
/// EFI_FIRMWARE_FILE_SYSTEM3 GUID.
const FS3_GUID: [u8; 16] = [
    0x7A, 0xC0, 0x73, 0x54, 0xCB, 0x3D, 0xCA, 0x4D, 0xBD, 0x6F, 0x1E, 0x96, 0x89, 0xE7, 0x34, 0x9A,
];
/// LZMA_CUSTOM_DECOMPRESS_GUID: a GUID-defined section carrying an LZMA stream.
const LZMA_GUID: [u8; 16] = [
    0x98, 0x58, 0x4E, 0xEE, 0x14, 0x39, 0x59, 0x42, 0x9D, 0x6E, 0xDC, 0x7B, 0xD7, 0x94, 0x03, 0xCF,
];
/// EFI_CAPSULE_GUID.
const CAPSULE_GUID: [u8; 16] = [
    0xBD, 0x86, 0x66, 0x3B, 0x76, 0x0D, 0x30, 0x40, 0xB7, 0x0E, 0xB5, 0x51, 0x9E, 0x2F, 0xC5, 0xA0,
];
/// EFI_FIRMWARE_MANAGEMENT_CAPSULE_ID_GUID.
const FMP_CAPSULE_GUID: [u8; 16] = [
    0xED, 0xD5, 0xCB, 0x6D, 0x2D, 0xE8, 0x44, 0x4C, 0xBD, 0xA1, 0x71, 0x94, 0x19, 0x9A, 0xD9, 0x2A,
];
/// EFI_WINDOWS_UX_CAPSULE_ID_GUID.
const UX_CAPSULE_GUID: [u8; 16] = [
    0x62, 0x81, 0x8C, 0x3B, 0x8C, 0x18, 0xA4, 0x46, 0xAE, 0xC9, 0xBE, 0x43, 0xF1, 0xD6, 0x56, 0x97,
];
/// EFI_CAPSULE_REPORT_GUID (capsule on disk containers).
const CAPSULE_ON_DISK_GUID: [u8; 16] = [
    0x46, 0x8C, 0xB6, 0x39, 0xFB, 0xF7, 0x1B, 0x44, 0xB6, 0xEC, 0x16, 0xB0, 0xF6, 0x98, 0x21, 0xF3,
];

/// EFI_FVB2_ERASE_POLARITY.
const FVB2_ERASE_POLARITY: u32 = 0x0000_0800;

const FFS_ATTRIB_LARGE_FILE: u8 = 0x01;

const EFI_FILE_HEADER_CONSTRUCTION: u8 = 0x01;
const EFI_FILE_HEADER_VALID: u8 = 0x02;
const EFI_FILE_DATA_VALID: u8 = 0x04;
const EFI_FILE_DELETED: u8 = 0x10;
const EFI_FILE_HEADER_INVALID: u8 = 0x20;

const EFI_FV_FILETYPE_RAW: u8 = 0x01;
const EFI_FV_FILETYPE_FFS_PAD: u8 = 0xF0;

const SECTION_COMPRESSION: u8 = 0x01;
const SECTION_GUID_DEFINED: u8 = 0x02;
const SECTION_DISPOSABLE: u8 = 0x03;
const SECTION_PE32: u8 = 0x10;
const SECTION_PIC: u8 = 0x11;
const SECTION_TE: u8 = 0x12;
const SECTION_DXE_DEPEX: u8 = 0x13;
const SECTION_VERSION: u8 = 0x14;
const SECTION_USER_INTERFACE: u8 = 0x15;
const SECTION_COMPATIBILITY16: u8 = 0x16;
const SECTION_FIRMWARE_VOLUME_IMAGE: u8 = 0x17;
const SECTION_FREEFORM_SUBTYPE_GUID: u8 = 0x18;
const SECTION_RAW: u8 = 0x19;
const SECTION_PEI_DEPEX: u8 = 0x1B;
const SECTION_MM_DEPEX: u8 = 0x1C;

/// The format whose signature sits at the start of `head`, if any.
pub fn signature(head: &[u8]) -> Option<Format> {
    if capsule_signature(head) {
        return Some(Format::UefiCapsule);
    }
    if firmware_signature(head) {
        return Some(Format::UefiFirmware);
    }
    None
}

fn capsule_signature(head: &[u8]) -> bool {
    if head.len() < 28 {
        return false;
    }
    let guid: &[u8] = &head[..16];
    let header_size = u64::from(u32::from_le_bytes(
        head[16..20].try_into().expect("four bytes"),
    ));
    let image_size = u64::from(u32::from_le_bytes(
        head[24..28].try_into().expect("four bytes"),
    ));
    if header_size < 28 || image_size < header_size {
        return false;
    }
    let known = [
        CAPSULE_GUID,
        FMP_CAPSULE_GUID,
        UX_CAPSULE_GUID,
        CAPSULE_ON_DISK_GUID,
    ]
    .iter()
    .any(|candidate| candidate.as_slice() == guid);
    if known {
        return true;
    }
    if guid.iter().all(|&byte| byte == 0) || header_size >= head.len() as u64 {
        return false;
    }
    firmware_signature(&head[header_size as usize..])
}

fn firmware_signature(head: &[u8]) -> bool {
    if head.len() < 64 || &head[40..44] != FV_SIGNATURE {
        return false;
    }
    let header_length = usize::from(u16::from_le_bytes([head[48], head[49]]));
    if header_length < 64 || header_length % 2 != 0 || header_length > head.len() {
        return false;
    }
    parse_fv_header(&head[..header_length], u64::MAX).is_ok()
}

/// Opens a firmware volume or capsule and indexes its members.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    let want = length.min(HEAD_SIZE as u64) as usize;
    let mut head = vec![0u8; want];
    if want > 0 {
        file.read_exact(&mut head).map_err(|error| match error.kind() {
            std::io::ErrorKind::UnexpectedEof => damaged("the file ends before its header"),
            _ => Error::Io(error),
        })?;
    }
    let format = signature(&head)
        .ok_or_else(|| damaged("the file is not a UEFI firmware volume or capsule"))?;

    let (format, nodes) = {
        let mut ctx = Ctx {
            file: &mut file,
            entries: 0,
        };
        match format {
            Format::UefiFirmware => {
                let storage = Storage::File { base: 0 };
                let nodes = parse_volume(&mut ctx, &storage, length, 0)?;
                (Format::UefiFirmware, nodes)
            }
            Format::UefiCapsule => {
                let capsule = parse_capsule_header(&head, length)?;
                let payload_len = capsule.image_size - capsule.header_size;
                let storage = Storage::File {
                    base: capsule.header_size,
                };
                let has_fv = if payload_len >= 44 {
                    let mut probe = [0u8; 44];
                    ctx.read(&storage, 0, &mut probe)?;
                    &probe[40..44] == FV_SIGNATURE
                } else {
                    false
                };
                let mut nodes = Vec::new();
                if has_fv {
                    nodes.extend(parse_volume(&mut ctx, &storage, payload_len, 0)?);
                } else {
                    ctx.bump()?;
                    let source = storage.source(0, payload_len)?;
                    nodes.push(Node::file("payload.bin".to_string(), source, payload_len, 0));
                }
                (Format::UefiCapsule, nodes)
            }
            other => return Err(Error::Unsupported(format!("{other:?}"))),
        }
    };

    let mut entries = Vec::new();
    let mut sources = Vec::new();
    flatten(nodes, "", &mut entries, &mut sources);
    Ok(Box::new(UefiArchive {
        format,
        file,
        entries,
        sources,
    }))
}

struct CapsuleHeader {
    header_size: u64,
    image_size: u64,
}

fn parse_capsule_header(head: &[u8], file_length: u64) -> Result<CapsuleHeader> {
    if head.len() < 28 {
        return Err(damaged("the capsule header is truncated"));
    }
    let header_size = u64::from(u32::from_le_bytes(
        head[16..20].try_into().expect("four bytes"),
    ));
    let _flags = u32::from_le_bytes(head[20..24].try_into().expect("four bytes"));
    let image_size = u64::from(u32::from_le_bytes(
        head[24..28].try_into().expect("four bytes"),
    ));
    if header_size < 28 {
        return Err(damaged("the capsule header size is smaller than the header"));
    }
    if image_size < header_size {
        return Err(damaged("the capsule image size is smaller than its header"));
    }
    if image_size > file_length {
        return Err(damaged("the capsule image extends past the end of the file"));
    }
    Ok(CapsuleHeader {
        header_size,
        image_size,
    })
}

/// A firmware volume header after signature, GUID, checksum, block map and extended-header bounds
/// have been checked.
struct FvHeader {
    fv_length: u64,
    header_length: usize,
    attributes: u32,
    ext_header_offset: u16,
}

fn parse_fv_header(bytes: &[u8], available: u64) -> Result<FvHeader> {
    if bytes.len() < 64 {
        return Err(damaged("the firmware volume header is truncated"));
    }
    if &bytes[40..44] != FV_SIGNATURE {
        return Err(damaged("the firmware volume has no _FVH signature"));
    }
    let filesystem: [u8; 16] = bytes[16..32].try_into().expect("sixteen GUID bytes");
    if !is_firmware_filesystem(&filesystem) {
        return Err(Error::Unsupported(format!(
            "firmware volume filesystem GUID {}",
            guid_string(&filesystem)
        )));
    }
    let header_length = usize::from(u16::from_le_bytes([bytes[48], bytes[49]]));
    if header_length < 64 || header_length % 2 != 0 || header_length > bytes.len() {
        return Err(damaged("the firmware volume header length is invalid"));
    }
    let header = &bytes[..header_length];
    let mut sum = 0u64;
    for pair in header.chunks_exact(2) {
        sum += u64::from(u16::from_le_bytes([pair[0], pair[1]]));
    }
    if sum & 0xFFFF != 0 {
        return Err(damaged("the firmware volume header checksum is wrong"));
    }
    let fv_length = u64::from_le_bytes(header[32..40].try_into().expect("eight bytes"));
    if fv_length < header_length as u64 || fv_length > available {
        return Err(damaged("the firmware volume length does not fit the file"));
    }
    let attributes = u32::from_le_bytes(header[44..48].try_into().expect("four bytes"));
    let ext_header_offset = u16::from_le_bytes([header[52], header[53]]);

    let mut at = 56usize;
    let mut total = 0u64;
    let mut entries = 0usize;
    let mut terminated = false;
    while at + 8 <= header_length {
        let num_blocks = u32::from_le_bytes(header[at..at + 4].try_into().expect("four bytes"));
        let block_length = u32::from_le_bytes(header[at + 4..at + 8].try_into().expect("four bytes"));
        at += 8;
        if num_blocks == 0 && block_length == 0 {
            terminated = true;
            break;
        }
        if num_blocks == 0 || block_length == 0 {
            return Err(damaged("the firmware volume block map has an empty entry"));
        }
        let span = u64::from(num_blocks)
            .checked_mul(u64::from(block_length))
            .ok_or_else(|| damaged("the firmware volume block map overflows"))?;
        total = total
            .checked_add(span)
            .ok_or_else(|| damaged("the firmware volume block map overflows"))?;
        entries += 1;
        if entries > 64 {
            return Err(damaged("the firmware volume block map has too many entries"));
        }
    }
    if !terminated {
        return Err(damaged("the firmware volume block map is not terminated"));
    }
    if entries == 0 || total != fv_length {
        return Err(damaged(
            "the firmware volume block map does not cover the volume",
        ));
    }
    if ext_header_offset != 0 {
        let offset = u64::from(ext_header_offset);
        let end = offset
            .checked_add(20)
            .ok_or_else(|| damaged("the firmware volume extended header overflows"))?;
        if offset < header_length as u64 || end > fv_length {
            return Err(damaged(
                "the firmware volume extended header is out of bounds",
            ));
        }
    }
    Ok(FvHeader {
        fv_length,
        header_length,
        attributes,
        ext_header_offset,
    })
}

fn is_firmware_filesystem(guid: &[u8; 16]) -> bool {
    *guid == FS1_GUID || *guid == FS2_GUID || *guid == FS3_GUID
}

/// Splits a GUID into its on-disk little-endian first three fields and hex tail.
fn guid_string(bytes: &[u8; 16]) -> String {
    let data1 = u32::from_le_bytes(bytes[0..4].try_into().expect("four bytes"));
    let data2 = u16::from_le_bytes(bytes[4..6].try_into().expect("two bytes"));
    let data3 = u16::from_le_bytes(bytes[6..8].try_into().expect("two bytes"));
    format!(
        "{data1:08X}-{data2:04X}-{data3:04X}-{:02X}{:02X}-{:02X}{:02X}{:02X}{:02X}{:02X}{:02X}",
        bytes[8], bytes[9], bytes[10], bytes[11], bytes[12], bytes[13], bytes[14], bytes[15]
    )
}

#[derive(Clone)]
enum Storage {
    File { base: u64 },
    Memory { data: Arc<Vec<u8>>, base: usize },
}

impl Storage {
    fn shifted(&self, offset: u64) -> Result<Storage> {
        match self {
            Storage::File { base } => Ok(Storage::File {
                base: base
                    .checked_add(offset)
                    .ok_or_else(|| damaged("the firmware offset overflows"))?,
            }),
            Storage::Memory { data, base } => {
                let shift = usize_from_u64(offset, "a firmware offset")?;
                let base = base
                    .checked_add(shift)
                    .ok_or_else(|| damaged("the firmware offset overflows"))?;
                if base > data.len() {
                    return Err(damaged("the firmware image ends before the data it describes"));
                }
                Ok(Storage::Memory {
                    data: data.clone(),
                    base,
                })
            }
        }
    }

    fn source(&self, offset: u64, size: u64) -> Result<Source> {
        match self {
            Storage::File { base } => Ok(Source::File {
                offset: base
                    .checked_add(offset)
                    .ok_or_else(|| damaged("the firmware offset overflows"))?,
                size,
            }),
            Storage::Memory { data, base } => {
                let start = base
                    .checked_add(usize_from_u64(offset, "a firmware offset")?)
                    .ok_or_else(|| damaged("the firmware offset overflows"))?;
                let length = usize_from_u64(size, "a firmware member")?;
                let end = start
                    .checked_add(length)
                    .ok_or_else(|| damaged("the firmware member range overflows"))?;
                if end > data.len() {
                    return Err(damaged("the firmware member runs past its buffer"));
                }
                Ok(Source::Buffer {
                    data: data.clone(),
                    offset: start,
                    size: length,
                })
            }
        }
    }
}

#[derive(Clone)]
enum Source {
    Empty,
    File {
        offset: u64,
        size: u64,
    },
    Buffer {
        data: Arc<Vec<u8>>,
        offset: usize,
        size: usize,
    },
    Unsupported(String),
}

struct Ctx<'a> {
    file: &'a mut File,
    entries: usize,
}

impl Ctx<'_> {
    fn read(&mut self, storage: &Storage, offset: u64, buf: &mut [u8]) -> Result<()> {
        if buf.is_empty() {
            return Ok(());
        }
        match storage {
            Storage::File { base } => {
                let absolute = base
                    .checked_add(offset)
                    .ok_or_else(|| damaged("the firmware offset overflows"))?;
                self.file.seek(SeekFrom::Start(absolute))?;
                self.file.read_exact(buf).map_err(|error| match error.kind() {
                    std::io::ErrorKind::UnexpectedEof => {
                        damaged("the firmware image ends before the data it describes")
                    }
                    _ => Error::Io(error),
                })?;
            }
            Storage::Memory { data, base } => {
                let start = base
                    .checked_add(usize_from_u64(offset, "a firmware offset")?)
                    .ok_or_else(|| damaged("the firmware offset overflows"))?;
                let end = start
                    .checked_add(buf.len())
                    .ok_or_else(|| damaged("the firmware range overflows"))?;
                let slice = data
                    .get(start..end)
                    .ok_or_else(|| damaged("the firmware image ends before the data it describes"))?;
                buf.copy_from_slice(slice);
            }
        }
        Ok(())
    }

    fn read_vec(&mut self, storage: &Storage, offset: u64, len: usize) -> Result<Vec<u8>> {
        let mut buf = vec![0u8; len];
        self.read(storage, offset, &mut buf)?;
        Ok(buf)
    }

    fn bump(&mut self) -> Result<()> {
        self.entries += 1;
        if self.entries > MAX_ENTRIES {
            return Err(damaged("the firmware image holds too many members"));
        }
        Ok(())
    }
}

struct Node {
    name: String,
    directory: bool,
    size: u64,
    method: Method,
    attributes: u32,
    source: Source,
    children: Vec<Node>,
    ui: Option<String>,
}

impl Node {
    fn file(name: String, source: Source, size: u64, attributes: u32) -> Node {
        Node {
            name,
            directory: false,
            size,
            method: Method::Store,
            attributes,
            source,
            children: Vec::new(),
            ui: None,
        }
    }

    fn directory(name: String, attributes: u32, children: Vec<Node>) -> Node {
        Node {
            name,
            directory: true,
            size: 0,
            method: Method::Store,
            attributes,
            source: Source::Empty,
            children,
            ui: None,
        }
    }

    fn unsupported(name: String, size: u64, reason: String, attributes: u32) -> Node {
        Node {
            name,
            directory: false,
            size,
            method: Method::Unknown(0),
            attributes,
            source: Source::Unsupported(reason),
            children: Vec::new(),
            ui: None,
        }
    }
}

struct UefiArchive {
    format: Format,
    file: File,
    entries: Vec<Entry>,
    sources: Vec<Source>,
}

impl Archive for UefiArchive {
    fn format(&self) -> Format {
        self.format.clone()
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let source = self
            .sources
            .get(index)
            .cloned()
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        match source {
            Source::Empty => Ok(()),
            Source::File { offset, size } => {
                if size == 0 {
                    return Ok(());
                }
                self.file.seek(SeekFrom::Start(offset))?;
                let copied = std::io::copy(&mut (&mut self.file).take(size), out)?;
                if copied != size {
                    return Err(damaged("the firmware image ends before the data it describes"));
                }
                Ok(())
            }
            Source::Buffer { data, offset, size } => {
                let end = offset
                    .checked_add(size)
                    .ok_or_else(|| damaged("the member range overflows"))?;
                let bytes = data
                    .get(offset..end)
                    .ok_or_else(|| damaged("the member range is out of bounds"))?;
                out.write_all(bytes)?;
                Ok(())
            }
            Source::Unsupported(reason) => Err(Error::Unsupported(reason)),
        }
    }

    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let source = self
            .sources
            .get(index)
            .cloned()
            .ok_or_else(|| damaged(format!("there is no member {index}")))?;
        match source {
            Source::Empty => Ok(()),
            Source::Unsupported(reason) => Err(Error::Unsupported(reason)),
            Source::File {
                offset: start,
                size,
            } => {
                if offset >= size {
                    return Ok(());
                }
                let want = (size - offset).min(len as u64);
                let absolute = start
                    .checked_add(offset)
                    .ok_or_else(|| damaged("the member offset overflows"))?;
                self.file.seek(SeekFrom::Start(absolute))?;
                let copied = std::io::copy(&mut (&mut self.file).take(want), out)?;
                if copied != want {
                    return Err(damaged("the firmware image ends before the data it describes"));
                }
                Ok(())
            }
            Source::Buffer {
                data,
                offset: start,
                size,
            } => {
                if offset >= size as u64 {
                    return Ok(());
                }
                let want = (size as u64 - offset).min(len as u64) as usize;
                let from = start
                    .checked_add(usize_from_u64(offset, "a member offset")?)
                    .ok_or_else(|| damaged("the member offset overflows"))?;
                let end = from
                    .checked_add(want)
                    .ok_or_else(|| damaged("the member range overflows"))?;
                let bytes = data
                    .get(from..end)
                    .ok_or_else(|| damaged("the member range is out of bounds"))?;
                out.write_all(bytes)?;
                Ok(())
            }
        }
    }
}

/// Parses a firmware volume at the start of `storage` and returns its FFS files as nodes.
fn parse_volume(
    ctx: &mut Ctx<'_>,
    storage: &Storage,
    volume_len: u64,
    depth: usize,
) -> Result<Vec<Node>> {
    if depth > MAX_DEPTH {
        return Err(damaged("the firmware volumes nest too deeply"));
    }
    let mut fixed = [0u8; 56];
    ctx.read(storage, 0, &mut fixed)?;
    if &fixed[40..44] != FV_SIGNATURE {
        return Err(damaged("the firmware volume has no _FVH signature"));
    }
    let header_length = usize::from(u16::from_le_bytes([fixed[48], fixed[49]]));
    if header_length < 64 || header_length % 2 != 0 || header_length as u64 > volume_len {
        return Err(damaged("the firmware volume header length is invalid"));
    }
    let mut header = vec![0u8; header_length];
    ctx.read(storage, 0, &mut header)?;
    let volume = parse_fv_header(&header, volume_len)?;
    let erase_polarity = volume.attributes & FVB2_ERASE_POLARITY != 0;
    let mut file_start = align8(volume.header_length as u64);
    if volume.ext_header_offset != 0 {
        let offset = u64::from(volume.ext_header_offset);
        let mut ext = [0u8; 20];
        ctx.read(storage, offset, &mut ext)?;
        let ext_size = u64::from(u32::from_le_bytes(
            ext[16..20].try_into().expect("four bytes"),
        ));
        let ext_end = offset
            .checked_add(ext_size)
            .ok_or_else(|| damaged("the firmware volume extended header overflows"))?;
        if ext_size < 20 || ext_end > volume.fv_length {
            return Err(damaged(
                "the firmware volume extended header is out of bounds",
            ));
        }
        let mut at = 20u64;
        while at + 4 <= ext_size {
            let mut entry = [0u8; 4];
            ctx.read(storage, offset + at, &mut entry)?;
            let entry_size = u64::from(u16::from_le_bytes([entry[0], entry[1]]));
            if entry_size < 4
                || at
                    .checked_add(entry_size)
                    .map_or(true, |end| end > ext_size)
            {
                return Err(damaged(
                    "a firmware volume extended header entry is out of bounds",
                ));
            }
            at += entry_size;
        }
        file_start = align8(ext_end);
    }
    if file_start > volume.fv_length {
        return Err(damaged("the firmware volume files start past its end"));
    }

    let erase = if erase_polarity { 0xFF } else { 0x00 };
    let mut nodes = Vec::new();
    let mut at = file_start;
    while at + 24 <= volume.fv_length {
        let mut header = [0u8; 24];
        ctx.read(storage, at, &mut header)?;
        if header.iter().all(|&byte| byte == erase) {
            break;
        }
        let attributes = header[19];
        let (header_size, file_size) = if attributes & FFS_ATTRIB_LARGE_FILE != 0 {
            if at + 32 > volume.fv_length {
                return Err(damaged("an FFS file2 header runs past the firmware volume"));
            }
            let mut extended = [0u8; 8];
            ctx.read(storage, at + 24, &mut extended)?;
            let size = u64::from_le_bytes(extended);
            if size < 32 {
                return Err(damaged("an FFS file2 is smaller than its header"));
            }
            (32u64, size)
        } else {
            let size = u64::from(header[20])
                | (u64::from(header[21]) << 8)
                | (u64::from(header[22]) << 16);
            if size < 24 {
                return Err(damaged("an FFS file is smaller than its header"));
            }
            (24u64, size)
        };
        let end = at
            .checked_add(file_size)
            .ok_or_else(|| damaged("an FFS file size overflows"))?;
        if end > volume.fv_length {
            return Err(damaged(format!(
                "an FFS file at offset {at} runs past the firmware volume"
            )));
        }
        let raw_state = header[23];
        let state = if erase_polarity { !raw_state } else { raw_state };
        let removed = state & (EFI_FILE_DELETED | EFI_FILE_HEADER_INVALID) != 0;
        let valid = state & EFI_FILE_DATA_VALID != 0 && state & EFI_FILE_HEADER_VALID != 0 && !removed;
        if valid {
            let file_type = header[18];
            if file_type != EFI_FV_FILETYPE_FFS_PAD {
                let guid: [u8; 16] = header[0..16].try_into().expect("sixteen GUID bytes");
                let data_offset = at + header_size;
                let data_size = file_size - header_size;
                if let Some(node) = parse_ffs_file(
                    ctx,
                    storage,
                    &guid,
                    file_type,
                    attributes,
                    data_offset,
                    data_size,
                    depth + 1,
                )? {
                    ctx.bump()?;
                    nodes.push(node);
                }
            }
        } else if !removed && state & EFI_FILE_HEADER_CONSTRUCTION == 0 {
            return Err(damaged("an FFS file has an invalid state"));
        }
        let next = align8(end);
        if next <= at {
            return Err(damaged("an FFS file does not advance through the volume"));
        }
        at = next;
    }
    Ok(nodes)
}

fn parse_ffs_file(
    ctx: &mut Ctx<'_>,
    storage: &Storage,
    guid: &[u8; 16],
    file_type: u8,
    attributes: u8,
    data_offset: u64,
    data_size: u64,
    depth: usize,
) -> Result<Option<Node>> {
    if depth > MAX_DEPTH {
        return Err(damaged("the firmware sections nest too deeply"));
    }
    let attributes_word = u32::from(file_type) | (u32::from(attributes) << 8);
    let name = guid_string(guid);
    if file_type == EFI_FV_FILETYPE_RAW || data_size == 0 {
        let source = if data_size == 0 {
            Source::Empty
        } else {
            storage.source(data_offset, data_size)?
        };
        return Ok(Some(Node::file(name, source, data_size, attributes_word)));
    }
    let sections = parse_sections(ctx, storage, data_offset, data_size, depth)?;
    if sections.is_empty() {
        let source = storage.source(data_offset, data_size)?;
        return Ok(Some(Node::file(name, source, data_size, attributes_word)));
    }
    let display = find_ui_name(&sections)
        .map(|ui| clean_name(&ui))
        .filter(|ui| !ui.is_empty())
        .unwrap_or(name);
    Ok(Some(Node::directory(
        display,
        attributes_word,
        sections,
    )))
}

fn parse_sections(
    ctx: &mut Ctx<'_>,
    storage: &Storage,
    offset: u64,
    len: u64,
    depth: usize,
) -> Result<Vec<Node>> {
    if depth > MAX_DEPTH {
        return Err(damaged("the firmware sections nest too deeply"));
    }
    let mut nodes = Vec::new();
    let mut used = HashSet::new();
    let mut at = 0u64;
    while at + 4 <= len {
        let mut common = [0u8; 4];
        ctx.read(storage, offset + at, &mut common)?;
        let size24 =
            u32::from(common[0]) | (u32::from(common[1]) << 8) | (u32::from(common[2]) << 16);
        let section_type = common[3];
        let (header_len, size) = if size24 == 0x00FF_FFFF {
            if at + 8 > len {
                return Err(damaged("an extended FFS section header is truncated"));
            }
            let mut extended = [0u8; 4];
            ctx.read(storage, offset + at + 4, &mut extended)?;
            let size = u64::from(u32::from_le_bytes(extended));
            if size < 8 {
                return Err(damaged("a section2 is smaller than its header"));
            }
            (8u64, size)
        } else {
            if size24 < 4 {
                return Err(damaged("an FFS section is smaller than its header"));
            }
            (4u64, u64::from(size24))
        };
        let end = at
            .checked_add(size)
            .ok_or_else(|| damaged("an FFS section size overflows"))?;
        if end > len {
            return Err(damaged(format!(
                "an FFS section at offset {at} runs past its container"
            )));
        }
        let section_offset = offset + at;
        let payload_len = size - header_len;
        let payload_offset = section_offset + header_len;
        let attrs = u32::from(section_type);
        let mut ui = None;
        let mut node = match section_type {
            SECTION_USER_INTERFACE => {
                if payload_len > UI_LIMIT {
                    return Err(damaged("a UI section is far too long"));
                }
                let bytes = ctx.read_vec(
                    storage,
                    payload_offset,
                    usize_from_u64(payload_len, "a UI section")?,
                )?;
                ui = Some(utf16_name(&bytes));
                let source = storage.source(payload_offset, payload_len)?;
                Node::file("UI.txt".to_string(), source, payload_len, attrs)
            }
            SECTION_COMPRESSION => {
                parse_compression(ctx, storage, section_offset, header_len, size, depth)?
            }
            SECTION_GUID_DEFINED => {
                parse_guid_defined(ctx, storage, section_offset, header_len, size, depth)?
            }
            SECTION_DISPOSABLE => leaf_node(
                storage,
                "DISPOSABLE.bin",
                payload_offset,
                payload_len,
                attrs,
            )?,
            SECTION_PE32 => {
                leaf_node(storage, "PE32.bin", payload_offset, payload_len, attrs)?
            }
            SECTION_PIC => leaf_node(storage, "PIC.bin", payload_offset, payload_len, attrs)?,
            SECTION_TE => leaf_node(storage, "TE.bin", payload_offset, payload_len, attrs)?,
            SECTION_DXE_DEPEX => {
                leaf_node(storage, "DXE_DEPEX.bin", payload_offset, payload_len, attrs)?
            }
            SECTION_VERSION => {
                leaf_node(storage, "VERSION.bin", payload_offset, payload_len, attrs)?
            }
            SECTION_COMPATIBILITY16 => leaf_node(
                storage,
                "COMPATIBILITY16.bin",
                payload_offset,
                payload_len,
                attrs,
            )?,
            SECTION_FIRMWARE_VOLUME_IMAGE => {
                let nested_storage = storage.shifted(payload_offset)?;
                let children = parse_volume(ctx, &nested_storage, payload_len, depth + 1)?;
                Node::directory("FV".to_string(), attrs, children)
            }
            SECTION_FREEFORM_SUBTYPE_GUID => {
                if payload_len < 16 {
                    return Err(damaged(
                        "a freeform subtype GUID section is shorter than its GUID",
                    ));
                }
                let mut subtype = [0u8; 16];
                ctx.read(storage, payload_offset, &mut subtype)?;
                let inner_len = payload_len - 16;
                let source = storage.source(payload_offset + 16, inner_len)?;
                let name = format!("FREEFORM_{}.bin", guid_string(&subtype));
                Node::file(name, source, inner_len, attrs)
            }
            SECTION_RAW => leaf_node(storage, "RAW.bin", payload_offset, payload_len, attrs)?,
            SECTION_PEI_DEPEX => {
                leaf_node(storage, "PEI_DEPEX.bin", payload_offset, payload_len, attrs)?
            }
            SECTION_MM_DEPEX => {
                leaf_node(storage, "MM_DEPEX.bin", payload_offset, payload_len, attrs)?
            }
            other => leaf_node(
                storage,
                &format!("section_{other:02X}.bin"),
                payload_offset,
                payload_len,
                attrs,
            )?,
        };
        node.ui = ui;
        node.name = unique_name(&mut used, node.name);
        ctx.bump()?;
        nodes.push(node);
        let next = align4(end);
        if next <= at {
            return Err(damaged("an FFS section does not advance through its container"));
        }
        at = next;
    }
    Ok(nodes)
}

fn parse_compression(
    ctx: &mut Ctx<'_>,
    storage: &Storage,
    section_offset: u64,
    header_len: u64,
    size: u64,
    depth: usize,
) -> Result<Node> {
    if size < header_len + 5 {
        return Err(damaged("a compression section is shorter than its header"));
    }
    let mut header = [0u8; 5];
    ctx.read(storage, section_offset + header_len, &mut header)?;
    let uncompressed = u64::from(u32::from_le_bytes(
        header[0..4].try_into().expect("four bytes"),
    ));
    let kind = header[4];
    let data_offset = header_len + 5;
    let data_len = size - data_offset;
    let attrs = u32::from(SECTION_COMPRESSION);
    match kind {
        0 => {
            if uncompressed > data_len {
                return Err(damaged(
                    "a compression section claims more data than it holds",
                ));
            }
            let length = if uncompressed == 0 {
                data_len
            } else {
                uncompressed
            };
            let inner_storage = storage.shifted(section_offset + data_offset)?;
            let children = parse_sections(ctx, &inner_storage, 0, length, depth + 1)?;
            Ok(Node::directory("compressed".to_string(), attrs, children))
        }
        1 => {
            if data_len > DECOMPRESS_LIMIT {
                return Err(damaged("the standard compressed section input is too large"));
            }
            let payload = ctx.read_vec(
                storage,
                section_offset + data_offset,
                usize_from_u64(data_len, "a standard compressed section")?,
            )?;
            let children = parse_standard_sections(
                ctx,
                &payload,
                u64::from(uncompressed),
                depth + 1,
            )?;
            Ok(Node::directory("compressed".to_string(), attrs, children))
        }
        other => Ok(Node::unsupported(
            "compressed".to_string(),
            uncompressed,
            format!("compression type {other} is not supported"),
            attrs,
        )),
    }
}

fn parse_guid_defined(
    ctx: &mut Ctx<'_>,
    storage: &Storage,
    section_offset: u64,
    header_len: u64,
    size: u64,
    depth: usize,
) -> Result<Node> {
    if size < header_len + 20 {
        return Err(damaged("a GUID-defined section is shorter than its header"));
    }
    let mut header = [0u8; 20];
    ctx.read(storage, section_offset + header_len, &mut header)?;
    let guid: [u8; 16] = header[0..16].try_into().expect("sixteen GUID bytes");
    let data_offset = u64::from(u16::from_le_bytes([header[16], header[17]]));
    let minimum = header_len + 20;
    if data_offset < minimum || data_offset > size {
        return Err(damaged(
            "a GUID-defined section's data offset is out of bounds",
        ));
    }
    let payload_offset = section_offset + data_offset;
    let payload_len = size - data_offset;
    let attrs = u32::from(SECTION_GUID_DEFINED);
    if guid == LZMA_GUID {
        if payload_len > DECOMPRESS_LIMIT {
            return Err(damaged("the LZMA section input is too large"));
        }
        let payload = ctx.read_vec(
            storage,
            payload_offset,
            usize_from_u64(payload_len, "an LZMA section")?,
        )?;
        let decoded = Arc::new(decode_lzma(payload)?);
        let length = decoded.len() as u64;
        let nested_storage = Storage::Memory {
            data: decoded,
            base: 0,
        };
        let children = parse_sections(ctx, &nested_storage, 0, length, depth + 1)?;
        Ok(Node::directory("LZMA".to_string(), attrs, children))
    } else {
        let name = format!("{}.bin", guid_string(&guid));
        Ok(Node::unsupported(
            name,
            payload_len,
            format!("GUID-defined section {} is not supported", guid_string(&guid)),
            attrs,
        ))
    }
}

fn leaf_node(
    storage: &Storage,
    name: &str,
    offset: u64,
    size: u64,
    attributes: u32,
) -> Result<Node> {
    let source = storage.source(offset, size)?;
    Ok(Node::file(name.to_string(), source, size, attributes))
}

fn decode_lzma(payload: Vec<u8>) -> Result<Vec<u8>> {
    if payload.len() < 13 {
        return Err(damaged("the LZMA stream is shorter than its 13-byte header"));
    }
    let declared = u64::from_le_bytes(payload[5..13].try_into().expect("eight size bytes"));
    if declared != u64::MAX && declared > DECOMPRESS_LIMIT {
        return Err(damaged(
            "the LZMA section claims to expand past the reader limit",
        ));
    }
    let reader = lzma::decoder(Box::new(Cursor::new(payload)), None).map_err(lzma_error)?;
    let mut limited = reader.take(DECOMPRESS_LIMIT + 1);
    let mut decoded = Vec::new();
    limited
        .read_to_end(&mut decoded)
        .map_err(|error| damaged(format!("the LZMA stream is damaged: {error}")))?;
    if decoded.len() as u64 > DECOMPRESS_LIMIT {
        return Err(damaged("the LZMA section expands past the reader limit"));
    }
    if declared != u64::MAX && decoded.len() as u64 != declared {
        return Err(damaged("the LZMA stream does not match its declared size"));
    }
    Ok(decoded)
}

fn lzma_error(error: Error) -> Error {
    match error {
        Error::Damaged(message) => Error::Damaged(message),
        other => Error::Damaged(format!("the LZMA stream is damaged: {other}")),
    }
}

// EFI standard / Tiano compression: an 8-byte size header followed by an MSB-first bit stream of
// blocks with canonical Huffman tables for literals/lengths, positions and code lengths.
const TIANO_NC: usize = 510;
const TIANO_NPT: usize = 31;
const TIANO_NT: usize = 19;
const TIANO_MAXNP: usize = 31;
const TIANO_CBIT: u16 = 9;
const TIANO_TBIT: u16 = 5;
const TIANO_THRESHOLD: usize = 3;

fn tiano_bad_table() -> Error {
    Error::Damaged("a standard compressed section has a corrupt Huffman table".to_string())
}

struct TianoBits<'a> {
    data: &'a [u8],
    pos: usize,
    bit_count: u16,
    bit_buf: u32,
    sub_bit_buf: u32,
}

impl<'a> TianoBits<'a> {
    fn new(data: &'a [u8]) -> Self {
        Self {
            data,
            pos: 0,
            bit_count: 0,
            bit_buf: 0,
            sub_bit_buf: 0,
        }
    }

    fn fill_buf(&mut self, num_bits: u16) {
        let mut num_bits = num_bits;
        self.bit_buf = (u64::from(self.bit_buf) << num_bits) as u32;
        while num_bits > self.bit_count {
            num_bits -= self.bit_count;
            self.bit_buf |= ((u64::from(self.sub_bit_buf) << num_bits) & 0xFFFF_FFFF) as u32;
            if self.pos < self.data.len() {
                self.sub_bit_buf = u32::from(self.data[self.pos]);
                self.pos += 1;
                self.bit_count = 8;
            } else {
                self.sub_bit_buf = 0;
                self.bit_count = 8;
            }
        }
        self.bit_count -= num_bits;
        self.bit_buf |= self.sub_bit_buf >> self.bit_count;
    }

    fn get_bits(&mut self, num_bits: u16) -> u32 {
        if num_bits == 0 {
            return 0;
        }
        let out = self.bit_buf >> (32 - u32::from(num_bits));
        self.fill_buf(num_bits);
        out
    }
}

struct HufTable {
    num_char: usize,
    table_bits: u32,
    lengths: Vec<u8>,
    table: Vec<u16>,
    left: Vec<u16>,
    right: Vec<u16>,
    single: Option<u16>,
}

impl HufTable {
    fn single(num_char: usize, table_bits: u32, symbol: u16) -> Self {
        Self {
            num_char,
            table_bits,
            lengths: vec![0u8; num_char],
            table: vec![symbol; 1usize << table_bits],
            left: Vec::new(),
            right: Vec::new(),
            single: Some(symbol),
        }
    }

    fn build(num_char: usize, table_bits: u32, bit_len: &[u8]) -> Result<Self> {
        if bit_len.len() < num_char {
            return Err(tiano_bad_table());
        }
        let lengths = bit_len[..num_char].to_vec();
        let mut count = [0u32; 17];
        for &length in &lengths {
            if length > 16 {
                return Err(tiano_bad_table());
            }
            count[length as usize] += 1;
        }
        let mut start = [0u32; 18];
        for index in 1..=16 {
            start[index + 1] = start[index]
                .checked_add(count[index] << (16 - index))
                .ok_or_else(tiano_bad_table)?;
        }
        if start[17] != 1 << 16 {
            return Err(tiano_bad_table());
        }
        let table_len = 1usize << table_bits;
        let mut table = vec![0u16; table_len];
        let mut left = vec![0u16; 2 * num_char - 1];
        let mut right = vec![0u16; 2 * num_char - 1];
        let ju_bits = 16 - table_bits;
        let mut weight = [0u32; 17];
        for index in 1..=table_bits as usize {
            start[index] >>= ju_bits;
            weight[index] = 1u32 << (table_bits as usize - index);
        }
        for index in table_bits as usize + 1..=16 {
            weight[index] = 1u32 << (16 - index);
        }
        let mask = 1u32 << (15 - table_bits as usize);
        let mut avail = num_char;

        #[derive(Clone, Copy)]
        enum Slot {
            Table(usize),
            Left(usize),
            Right(usize),
        }

        for (ch, &length) in lengths.iter().enumerate() {
            let length = length as usize;
            if length == 0 {
                continue;
            }
            let next = start[length]
                .checked_add(weight[length])
                .ok_or_else(tiano_bad_table)?;
            if length <= table_bits as usize {
                if start[length] >= next || next > table_len as u32 {
                    return Err(tiano_bad_table());
                }
                for entry in &mut table[start[length] as usize..next as usize] {
                    *entry = ch as u16;
                }
            } else {
                let mut index3 = start[length];
                let first = (index3 >> ju_bits) as usize;
                if first >= table_len {
                    return Err(tiano_bad_table());
                }
                let mut slot = Slot::Table(first);
                let mut steps = length - table_bits as usize;
                while steps > 0 {
                    let current = match slot {
                        Slot::Table(at) => table[at],
                        Slot::Left(at) => left[at],
                        Slot::Right(at) => right[at],
                    };
                    let node = if current == 0 {
                        if avail >= left.len() {
                            return Err(tiano_bad_table());
                        }
                        left[avail] = 0;
                        right[avail] = 0;
                        let node = avail as u16;
                        avail += 1;
                        match slot {
                            Slot::Table(at) => table[at] = node,
                            Slot::Left(at) => left[at] = node,
                            Slot::Right(at) => right[at] = node,
                        }
                        node
                    } else {
                        if current < num_char as u16 {
                            return Err(tiano_bad_table());
                        }
                        current
                    };
                    slot = if index3 & mask != 0 {
                        Slot::Right(node as usize)
                    } else {
                        Slot::Left(node as usize)
                    };
                    index3 <<= 1;
                    steps -= 1;
                }
                match slot {
                    Slot::Table(at) => table[at] = ch as u16,
                    Slot::Left(at) => left[at] = ch as u16,
                    Slot::Right(at) => right[at] = ch as u16,
                }
            }
            start[length] = next;
        }
        Ok(Self {
            num_char,
            table_bits,
            lengths,
            table,
            left,
            right,
            single: None,
        })
    }

    fn decode(&self, bits: &mut TianoBits<'_>) -> Result<u16> {
        if let Some(symbol) = self.single {
            return Ok(symbol);
        }
        let index = (bits.bit_buf >> (32 - self.table_bits)) as usize;
        let mut value = *self.table.get(index).ok_or_else(tiano_bad_table)?;
        if value as usize >= self.num_char {
            let mut mask = 1u32 << (31 - self.table_bits);
            loop {
                let at = value as usize;
                if at >= self.left.len() {
                    return Err(tiano_bad_table());
                }
                value = if bits.bit_buf & mask != 0 {
                    self.right[at]
                } else {
                    self.left[at]
                };
                mask >>= 1;
                if (value as usize) < self.num_char {
                    break;
                }
                if mask == 0 {
                    return Err(tiano_bad_table());
                }
            }
        }
        let symbol = value as usize;
        if symbol >= self.lengths.len() {
            return Err(tiano_bad_table());
        }
        let length = self.lengths[symbol];
        if length == 0 {
            return Err(tiano_bad_table());
        }
        bits.fill_buf(u16::from(length));
        Ok(value)
    }
}

fn read_pt_len(
    bits: &mut TianoBits<'_>,
    num_char: usize,
    nbit: u16,
    special: Option<usize>,
) -> Result<HufTable> {
    let number = bits.get_bits(nbit) as usize;
    if number == 0 {
        let symbol = bits.get_bits(nbit) as u16;
        if usize::from(symbol) >= num_char {
            return Err(tiano_bad_table());
        }
        return Ok(HufTable::single(num_char, 8, symbol));
    }
    let mut lengths = vec![0u8; TIANO_NPT];
    let mut index = 0usize;
    while index < number && index < TIANO_NPT {
        let first = bits.get_bits(3) as usize;
        let mut code_length = first;
        if first == 7 {
            loop {
                if bits.get_bits(1) == 0 {
                    break;
                }
                code_length += 1;
                if code_length > 16 {
                    return Err(tiano_bad_table());
                }
            }
        }
        lengths[index] = code_length as u8;
        index += 1;
        if Some(index) == special {
            let mut zeros = bits.get_bits(2) as usize;
            while zeros > 0 && index < TIANO_NPT {
                lengths[index] = 0;
                index += 1;
                zeros -= 1;
            }
        }
    }
    while index < num_char && index < TIANO_NPT {
        lengths[index] = 0;
        index += 1;
    }
    HufTable::build(num_char, 8, &lengths)
}

fn read_clen(bits: &mut TianoBits<'_>, extra: &HufTable) -> Result<HufTable> {
    let number = bits.get_bits(TIANO_CBIT) as usize;
    if number == 0 {
        let symbol = bits.get_bits(TIANO_CBIT) as u16;
        if usize::from(symbol) >= TIANO_NC {
            return Err(tiano_bad_table());
        }
        return Ok(HufTable::single(TIANO_NC, 12, symbol));
    }
    let mut lengths = vec![0u8; TIANO_NC];
    let mut index = 0usize;
    while index < number && index < TIANO_NC {
        let symbol = extra.decode(bits)? as usize;
        if symbol <= 2 {
            let count = match symbol {
                0 => 1,
                1 => bits.get_bits(4) as usize + 3,
                _ => bits.get_bits(TIANO_CBIT) as usize + 20,
            };
            index = (index + count).min(TIANO_NC);
        } else {
            let length = symbol - 2;
            if length > 16 {
                return Err(tiano_bad_table());
            }
            lengths[index] = length as u8;
            index += 1;
        }
    }
    HufTable::build(TIANO_NC, 12, &lengths)
}

fn decode_p(bits: &mut TianoBits<'_>, table: &HufTable) -> Result<usize> {
    let value = u32::from(table.decode(bits)?);
    if value <= 1 {
        return Ok(value as usize);
    }
    let extra = value - 1;
    let position = (1u32 << extra) + bits.get_bits(extra as u16);
    Ok(position as usize)
}

fn decode_tiano(payload: &[u8], pbit: u32) -> Result<Vec<u8>> {
    if payload.len() < 8 {
        return Err(damaged(
            "the standard compressed stream is shorter than its header",
        ));
    }
    let compressed_size = u64::from(u32::from_le_bytes(
        payload[0..4].try_into().expect("four bytes"),
    ));
    let original_size = u64::from(u32::from_le_bytes(
        payload[4..8].try_into().expect("four bytes"),
    ));
    if original_size > DECOMPRESS_LIMIT {
        return Err(damaged(
            "the standard compressed section expands past the reader limit",
        ));
    }
    let compressed_size =
        usize_from_u64(compressed_size, "a standard compressed stream")?;
    if compressed_size > payload.len() - 8 {
        return Err(damaged(
            "the standard compressed stream is shorter than its header claims",
        ));
    }
    let original_size = usize_from_u64(original_size, "a standard compressed section")?;
    if original_size == 0 {
        return Ok(Vec::new());
    }
    let mut bits = TianoBits::new(&payload[8..8 + compressed_size]);
    bits.fill_buf(32);
    let mut out = Vec::new();
    let mut block_size = 0u16;
    let mut c_table: Option<HufTable> = None;
    let mut p_table: Option<HufTable> = None;
    while out.len() < original_size {
        if block_size == 0 {
            block_size = bits.get_bits(16) as u16;
            let extra = read_pt_len(&mut bits, TIANO_NT, TIANO_TBIT, Some(3))?;
            let c = read_clen(&mut bits, &extra)?;
            let p = read_pt_len(&mut bits, TIANO_MAXNP, pbit as u16, None)?;
            c_table = Some(c);
            p_table = Some(p);
        }
        block_size = block_size.wrapping_sub(1);
        let c_table = c_table
            .as_ref()
            .ok_or_else(|| damaged("the standard compressed stream has no block header"))?;
        let p_table = p_table
            .as_ref()
            .ok_or_else(|| damaged("the standard compressed stream has no block header"))?;
        let symbol = c_table.decode(&mut bits)? as usize;
        if symbol < 256 {
            out.push(symbol as u8);
        } else {
            let length = symbol - (256 - TIANO_THRESHOLD);
            let distance = decode_p(&mut bits, p_table)?
                .checked_add(1)
                .ok_or_else(|| damaged("a standard compressed match overflows"))?;
            let mut source = out.len().checked_sub(distance).ok_or_else(|| {
                damaged("a standard compressed match points before the output")
            })?;
            for _ in 0..length {
                if out.len() >= original_size {
                    break;
                }
                let byte = *out
                    .get(source)
                    .ok_or_else(|| damaged("a standard compressed match runs past the output"))?;
                out.push(byte);
                source += 1;
            }
        }
    }
    Ok(out)
}

fn decode_standard_candidate(payload: &[u8], expected: u64, pbit: u32) -> Result<Vec<u8>> {
    let decoded = decode_tiano(payload, pbit)?;
    if decoded.len() as u64 != expected {
        return Err(damaged(
            "the standard compressed section size does not match its header",
        ));
    }
    Ok(decoded)
}

fn parse_standard_sections(
    ctx: &mut Ctx<'_>,
    payload: &[u8],
    expected: u64,
    depth: usize,
) -> Result<Vec<Node>> {
    // EFI standard compression uses a 4-bit position table size; some Tiano tools emit 5 bits.
    // Try the standard width first and fall back when the stream or its sections do not decode.
    let entries_before = ctx.entries;
    let mut first_error = None;
    for pbit in [4u32, 5] {
        let decoded = match decode_standard_candidate(payload, expected, pbit) {
            Ok(decoded) => decoded,
            Err(error) => {
                first_error.get_or_insert(error);
                continue;
            }
        };
        let length = decoded.len() as u64;
        let nested_storage = Storage::Memory {
            data: Arc::new(decoded),
            base: 0,
        };
        ctx.entries = entries_before;
        match parse_sections(ctx, &nested_storage, 0, length, depth) {
            Ok(children) => return Ok(children),
            Err(error) => {
                first_error.get_or_insert(error);
            }
        }
    }
    Err(first_error.unwrap_or_else(|| {
        damaged("the standard compressed section does not contain a section stream")
    }))
}

fn find_ui_name(nodes: &[Node]) -> Option<String> {
    for node in nodes {
        if let Some(ui) = &node.ui {
            if !ui.is_empty() {
                return Some(ui.clone());
            }
        }
        if let Some(ui) = find_ui_name(&node.children) {
            return Some(ui);
        }
    }
    None
}

fn utf16_name(bytes: &[u8]) -> String {
    let mut units = Vec::new();
    for pair in bytes.chunks_exact(2) {
        let unit = u16::from_le_bytes([pair[0], pair[1]]);
        if unit == 0 {
            break;
        }
        units.push(unit);
    }
    String::from_utf16_lossy(&units)
}

fn clean_name(ui: &str) -> String {
    ui.trim()
        .chars()
        .map(|c| {
            if c.is_control() || c == '/' || c == '\\' {
                '_'
            } else {
                c
            }
        })
        .collect::<String>()
        .trim()
        .to_string()
}

fn unique_name(used: &mut HashSet<String>, base: String) -> String {
    if used.insert(base.clone()) {
        return base;
    }
    let mut number = 2u32;
    loop {
        let candidate = format!("{base}_{number}");
        if used.insert(candidate.clone()) {
            return candidate;
        }
        number += 1;
    }
}

fn flatten(nodes: Vec<Node>, prefix: &str, entries: &mut Vec<Entry>, sources: &mut Vec<Source>) {
    for node in nodes {
        let Node {
            name: base,
            directory,
            size,
            method,
            attributes,
            source,
            children,
            ..
        } = node;
        let name = if prefix.is_empty() {
            base
        } else {
            format!("{prefix}/{base}")
        };
        let index = entries.len();
        let size = if directory { 0 } else { size };
        entries.push(Entry {
            index,
            name: name.clone(),
            is_directory: directory,
            size,
            compressed: size,
            crc32: 0,
            method,
            encrypted: false,
            modified: None,
            attributes,
        });
        sources.push(source);
        if directory {
            flatten(children, &name, entries, sources);
        }
    }
}

fn align4(value: u64) -> u64 {
    value.saturating_add(3) & !3
}

fn align8(value: u64) -> u64 {
    value.saturating_add(7) & !7
}

fn usize_from_u64(value: u64, what: &str) -> Result<usize> {
    usize::try_from(value).map_err(|_| damaged(format!("{what} does not fit in memory")))
}

fn damaged(message: impl Into<String>) -> Error {
    Error::Damaged(message.into())
}
