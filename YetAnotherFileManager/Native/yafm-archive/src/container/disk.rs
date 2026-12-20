//! Disk images: block maps rather than archives.
//!
//! VHD, VDI, QCOW2, VMDK and DMG hold one thing — the bytes of a virtual disk — and they hold them
//! wherever the writer found room. There is no filesystem parser in this crate, so the honest
//! reading of such a file is its *virtual disk*: one member called [`MEMBER`] that streams the
//! image as a block device would see it, holes and all. The window can then open the file and hand
//! the bytes to whatever understands the filesystem inside, and nothing here pretends to have found
//! files that were never indexed.
//!
//! Each format's own geometry is honoured rather than approximated:
//!
//! * **VHD** — the 512-byte `conectix` footer at the end of the file (with a copy at the start of a
//!   dynamic one), the checksum it carries, and either a fixed disk or the block allocation table
//!   of a dynamic one, whose sector bitmaps say which parts of an allocated block are really there.
//! * **VHDX** — the `vhdxfile` identifier, two CRC-32C headers and region tables, the metadata
//!   region with its block and sector sizes, and the interleaved BAT whose entries resolve payload
//!   blocks as absent, zeroed, fully present or partially present through a sector bitmap. A
//!   differencing image or an unreplayed log is refused, since neither can be resolved from this
//!   file alone.
//! * **VDI** — the VirtualBox pre-header, the header at 0x48 that follows it (a block map whose
//!   entries are file offsets, with the two sentinels that mean "free" and "zero"), and the fixed
//!   layout where the data simply follows the header.
//! * **QCOW2** — the cluster size, the first-level table and the second-level tables beneath it,
//!   the hole and zero flags, and compressed clusters, whose two-byte big-endian sector count gives
//!   the length of the zlib stream that follows. A backing file or encryption is refused, because
//!   neither can be resolved from this file alone.
//! * **VMDK** — the sparse header's grain directory and grain tables, with the two sentinels
//!   (unallocated, zeroed grain) and the deflate grains a compressed extent stores. A flat VMDK is
//!   the disk itself; a descriptor-only one names extents this reader cannot follow.
//! * **DMG** — the `koly` trailer, the property list it points at, each `blkx` table's chunk list,
//!   and the zlib, bzip2 and LZMA chunks inside them; sectors no chunk covers read as zeros.
//!
//! When a block cannot be resolved — an offset outside the file, a table that runs past the end, a
//! geometry that does not add up — the answer is [`Error::Damaged`] with the reason, never a
//! shorter or a padded image.

use std::fs::File;
use std::io::{Cursor, Read, Seek, SeekFrom, Write};
use std::path::Path;

use bzip2::read::BzDecoder;

use super::{Archive, Entry, Method, OpenOptions};
use crate::codec;
use crate::error::{Error, Result};
use crate::format::Format;

/// The one member a disk image is exposed as.
pub const MEMBER: &str = "disk.raw";

/// The sector every one of these formats counts in.
const SECTOR: u64 = 512;
/// How many table entries a block map may hold before the file is called damaged.
const TABLE_LIMIT: u64 = 1 << 24;
/// The largest chunk this reader will decompress in one go.
const CHUNK_LIMIT: u64 = 512 << 20;
/// The largest property list a DMG may carry.
const XML_LIMIT: u64 = 64 << 20;
/// The largest VMDK descriptor this reader scans for encryption keys.
const DESCRIPTOR_LIMIT: u64 = 1 << 20;

/// Opens a disk image and exposes it as one raw member.
pub fn open(path: &Path, _options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    // The extension decides nothing about the blocks, but it does say whether a file with no
    // header at all can be a flat VMDK — a `.dmg` without a trailer is damage, not a raw disk.
    let flat = path
        .extension()
        .and_then(|extension| extension.to_str())
        .is_some_and(|extension| extension.eq_ignore_ascii_case("vmdk"));
    let (format, image) = detect(&mut file, length, flat)?;
    let size = image.size();

    let entry = Entry {
        index: 0,
        name: MEMBER.to_string(),
        is_directory: false,
        size,
        // A disk image is not compressed as a whole: the size the window shows is the size of the
        // device, and the blocks are stored as they are.
        compressed: size,
        crc32: 0,
        method: Method::Store,
        encrypted: false,
        modified: None,
        attributes: 0,
    };

    Ok(Box::new(Disk {
        file,
        length,
        format,
        image,
        entries: vec![entry],
    }))
}

/// Whether a disk image's metadata names encryption, without building its block map.
///
/// * **QCOW2** — the crypt method field in the header.
/// * **DMG** — the `encrcdsa` v2 wrapper at the front, the `cdsaencr` v1 tag at the end, or an
///   explicit encryption marker in the `koly` property list.
/// * **VMDK** — encryption keys in a text descriptor (standalone or embedded in a sparse extent).
///   The sparse header itself has no documented encryption flag.
/// * **VDI** — VirtualBox keeps the `CRYPT/KeyId` and `CRYPT/KeyStore` properties in the `.vbox`
///   machine file, not in the VDI header or block map, so no VDI alone is reported encrypted.
pub fn probe_encryption(path: &Path, _options: OpenOptions) -> Result<bool> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length == 0 {
        return Ok(false);
    }
    let head_len = usize::try_from(length.min(512)).map_err(|_| {
        Error::Damaged("the disk image header length does not fit this machine".to_string())
    })?;
    let head = read_at(&mut file, 0, head_len, length)?;

    if head.starts_with(b"QFI\xFB") {
        if length < 0x24 {
            return Ok(false);
        }
        let version = read_u32_be(&head, 4);
        if version != 2 && version != 3 {
            return Ok(false);
        }
        return Ok(read_u32_be(&head, 0x20) != 0);
    }

    if head.starts_with(b"encrcdsa") {
        return Ok(true);
    }

    if length >= 12 {
        let tag = read_at(&mut file, length - 12, 12, length)?;
        if &tag[4..12] == b"cdsaencr" && read_u32_be(&tag, 0) == 1 {
            return Ok(true);
        }
    }

    if length >= SECTOR {
        let tail = read_at(&mut file, length - SECTOR, SECTOR as usize, length)?;
        if tail.starts_with(b"koly") {
            return Ok(dmg_plist_marks_encryption(&mut file, length, &tail).unwrap_or(false));
        }
    }

    if head.starts_with(b"KDMV") {
        return Ok(vmdk_sparse_marks_encryption(&mut file, length, &head).unwrap_or(false));
    }

    if looks_like_vmdk_descriptor(&head) {
        let want = usize::try_from(length.min(DESCRIPTOR_LIMIT)).map_err(|_| {
            Error::Damaged("the VMDK descriptor length does not fit this machine".to_string())
        })?;
        let descriptor = read_at(&mut file, 0, want, length)?;
        return Ok(vmdk_descriptor_marks_encryption(&descriptor));
    }

    // VirtualBox's VDI header carries only the fixed, differencing and zero-expand flags; the
    // encryption keys live in the VM's .vbox file. A normal VDI must never be false-positived.
    if head.len() >= 0x44 && head[0x40..0x44] == [0x7F, 0x10, 0xDA, 0xBE] {
        return Ok(false);
    }

    Ok(false)
}

/// Whether a text VMDK descriptor starts with its `# Disk DescriptorFile` signature. Leading
/// whitespace, a UTF-8 BOM and a few introductory comment lines are tolerated.
pub(crate) fn looks_like_vmdk_descriptor(head: &[u8]) -> bool {
    let mut rest = head;
    if rest.starts_with(&[0xEF, 0xBB, 0xBF]) {
        rest = &rest[3..];
    }
    let window = &rest[..rest.len().min(4096)];
    let mut rest = window;
    for _ in 0..16 {
        if rest.is_empty() {
            break;
        }
        let end = rest.iter().position(|byte| *byte == b'\n').unwrap_or(rest.len());
        let line = trim_ascii(&rest[..end]);
        if line.eq_ignore_ascii_case(b"# Disk DescriptorFile") {
            return true;
        }
        if rest.len() <= end {
            break;
        }
        rest = &rest[end + 1..];
    }
    false
}

/// Whether a VMDK descriptor names any encryption key or setting with a non-empty, non-false value.
fn vmdk_descriptor_marks_encryption(text: &[u8]) -> bool {
    for raw in text.split(|byte| *byte == b'\n') {
        let line = trim_ascii(raw);
        if line.is_empty() || line[0] == b'#' {
            continue;
        }
        let Some(equals) = line.iter().position(|byte| *byte == b'=') else {
            continue;
        };
        let key = trim_ascii(&line[..equals]);
        let key_lower: Vec<u8> = key.iter().map(|byte| byte.to_ascii_lowercase()).collect();
        if find(&key_lower, b"encryption").is_none() {
            continue;
        }
        let raw_value = trim_ascii(&line[equals + 1..]);
        let value = if raw_value.len() >= 2
            && ((raw_value[0] == b'"' && raw_value[raw_value.len() - 1] == b'"')
                || (raw_value[0] == b'\'' && raw_value[raw_value.len() - 1] == b'\''))
        {
            trim_ascii(&raw_value[1..raw_value.len() - 1])
        } else {
            raw_value
        };
        let value_lower: Vec<u8> = value.iter().map(|byte| byte.to_ascii_lowercase()).collect();
        let disabled: [&[u8]; 5] = [b"0", b"false", b"none", b"off", b"no"];
        if value.is_empty() || disabled.contains(&value_lower.as_slice()) {
            continue;
        }
        return true;
    }
    false
}

/// A sparse VMDK can embed its descriptor inside the extent data file. The sparse header has no
/// documented encryption flag, so only an embedded descriptor with encryption keys is a marker.
fn vmdk_sparse_marks_encryption(file: &mut File, length: u64, head: &[u8]) -> Result<bool> {
    if head.len() < 80 {
        return Ok(false);
    }
    let descriptor_sector = read_u64(head, 28);
    let descriptor_sectors = read_u64(head, 36);
    if descriptor_sector == 0 || descriptor_sectors == 0 {
        return Ok(false);
    }
    let Some(at) = descriptor_sector.checked_mul(SECTOR) else {
        return Ok(false);
    };
    let span = descriptor_sectors.saturating_mul(SECTOR).min(DESCRIPTOR_LIMIT);
    if at >= length || span == 0 {
        return Ok(false);
    }
    let want = usize::try_from(length.saturating_sub(at).min(span)).map_err(|_| {
        Error::Damaged("the VMDK descriptor length does not fit this machine".to_string())
    })?;
    let descriptor = read_at(file, at, want, length)?;
    Ok(vmdk_descriptor_marks_encryption(&descriptor))
}

/// Whether a `koly` DMG's XML property list contains an explicit encryption marker. A damaged
/// trailer or property list is not evidence of encryption, so the probe returns false for it.
fn dmg_plist_marks_encryption(file: &mut File, length: u64, trailer: &[u8]) -> Result<bool> {
    let fork = read_u64_be(trailer, 0x18);
    let fork_length = read_u64_be(trailer, 0x20);
    let xml_at = read_u64_be(trailer, 0xd8);
    let xml_len = read_u64_be(trailer, 0xe0);
    if fork.saturating_add(fork_length) > length
        || xml_at == 0
        || xml_len == 0
        || xml_len > XML_LIMIT
        || xml_at.saturating_add(xml_len) > length
    {
        return Ok(false);
    }
    let xml = read_at(file, xml_at, xml_len as usize, length)?;
    Ok(dmg_plist_has_encryption_marker(&xml))
}

fn dmg_plist_has_encryption_marker(xml: &[u8]) -> bool {
    plist_key_is_true(xml, b"Encrypted")
        || plist_key_is_true(xml, b"encrypted")
        || find(xml, b"<key>encrypted-encoding</key>").is_some()
        || find(xml, b"<key>EncryptedEncoding</key>").is_some()
}

fn plist_key_is_true(xml: &[u8], key: &[u8]) -> bool {
    let mut needle = Vec::with_capacity(key.len() + 11);
    needle.extend_from_slice(b"<key>");
    needle.extend_from_slice(key);
    needle.extend_from_slice(b"</key>");
    let mut at = 0usize;
    while at < xml.len() {
        let Some(offset) = find(&xml[at..], &needle) else {
            break;
        };
        let after = &xml[at + offset + needle.len()..];
        let value = trim_ascii(after);
        if value.starts_with(b"<true") {
            return true;
        }
        at += offset + needle.len();
    }
    false
}

fn trim_ascii(mut bytes: &[u8]) -> &[u8] {
    while let Some((first, rest)) = bytes.split_first() {
        if first.is_ascii_whitespace() {
            bytes = rest;
        } else {
            break;
        }
    }
    while let Some((last, rest)) = bytes.split_last() {
        if last.is_ascii_whitespace() {
            bytes = rest;
        } else {
            break;
        }
    }
    bytes
}

/// An opened disk image.
struct Disk {
    file: File,
    length: u64,
    format: Format,
    image: Image,
    entries: Vec<Entry>,
}

impl Archive for Disk {
    fn format(&self) -> Format {
        self.format.clone()
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        self.copy(index, 0, usize::MAX, out)
    }

    /// A block map is exactly what makes a range cheap: only the blocks under it are read, and
    /// nothing before them is touched.
    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        self.copy(index, offset, len, out)
    }
}

impl Disk {
    fn copy(&mut self, index: usize, offset: u64, len: usize, out: &mut dyn Write) -> Result<()> {
        if index != 0 {
            return Err(Error::Other(format!(
                "there is no entry {index} in this image"
            )));
        }
        let size = self.image.size();
        if offset >= size {
            return Ok(());
        }
        let stop = offset.saturating_add(len as u64).min(size);
        let mut buffer = vec![0u8; 64 * 1024];
        let mut at = offset;
        while at < stop {
            let want = usize::try_from((stop - at).min(buffer.len() as u64)).expect("bounded");
            let read = self
                .image
                .read_at(&mut self.file, self.length, at, &mut buffer[..want])?;
            if read == 0 {
                return Err(Error::Damaged(format!(
                    "the image ends {at} bytes into {size}"
                )));
            }
            out.write_all(&buffer[..read])?;
            at += read as u64;
        }
        Ok(())
    }
}

// ---------------------------------------------------------------------------------------------
// Naming the format
// ---------------------------------------------------------------------------------------------

/// Which format the file is, and its block map.
fn detect(file: &mut File, length: u64, flat_vmdk: bool) -> Result<(Format, Image)> {
    let head = read_at(file, 0, usize::try_from(length.min(512)).expect("bounded"), length)?;

    if head.starts_with(b"QFI\xFB") {
        return Ok((Format::Qcow2, Image::Qcow(Qcow::open(file, length)?)));
    }
    if head.starts_with(b"vhdxfile") {
        return Ok((Format::Vhdx, Image::Vhdx(Vhdx::open(file, length)?)));
    }
    if head.starts_with(b"KDMV") {
        return Ok((Format::Vmdk, Image::Vmdk(Vmdk::open(file, length)?)));
    }
    if head.len() > 0x40
        && (head[0x40..].starts_with(b"<<< Oracle VM VirtualBox Disk Image >>>")
            || head[0x40..].starts_with(&[0x7F, 0x10, 0xDA, 0xBE]))
    {
        return Ok((Format::Vdi, Image::Vdi(Vdi::open(file, length)?)));
    }
    if looks_like_vmdk_descriptor(&head) {
        return Err(Error::Unsupported(
            "this is a VMDK descriptor, not an extent: the bytes of the disk are in the files it \
             names, which this reader does not follow"
                .to_string(),
        ));
    }

    if length >= SECTOR {
        // Both of these are named by their tail, which is the only place their signature lives.
        let tail = read_at(file, length - SECTOR, SECTOR as usize, length)?;
        if tail.starts_with(b"conectix") {
            return Ok((Format::Vhd, Image::Vhd(Vhd::open(file, length)?)));
        }
        if tail.starts_with(b"koly") {
            return Ok((Format::Dmg, Image::Dmg(Dmg::open(file, length)?)));
        }
    }

    // A flat VMDK has no header at all: the file *is* the disk. Only a name that says so can be
    // read that way — anything else is a block map whose header is missing, which is damage.
    if flat_vmdk && length >= SECTOR {
        return Ok((
            Format::Vmdk,
            Image::Raw {
                base: 0,
                size: length.div_euclid(SECTOR) * SECTOR,
            },
        ));
    }

    Err(Error::Damaged(
        "this file is not a disk image this reader knows: it carries no VHD, VHDX, VDI, QCOW2, \
         VMDK or DMG header"
            .to_string(),
    ))
}

/// How an image's bytes are found.
enum Image {
    /// The file's bytes are the disk's, from `base`.
    Raw { base: u64, size: u64 },
    Vhd(Vhd),
    Vhdx(Vhdx),
    Vdi(Vdi),
    Qcow(Qcow),
    Vmdk(Vmdk),
    Dmg(Dmg),
}

impl Image {
    fn size(&self) -> u64 {
        match self {
            Self::Raw { size, .. } => *size,
            Self::Vhd(image) => image.size,
            Self::Vhdx(image) => image.size,
            Self::Vdi(image) => image.size,
            Self::Qcow(image) => image.size,
            Self::Vmdk(image) => image.size,
            Self::Dmg(image) => image.size,
        }
    }

    /// Fills `out` with the image's bytes at `offset`, and says how many it wrote.
    fn read_at(
        &mut self,
        file: &mut File,
        length: u64,
        offset: u64,
        out: &mut [u8],
    ) -> Result<usize> {
        let size = self.size();
        if offset >= size || out.is_empty() {
            return Ok(0);
        }
        let want = usize::try_from((size - offset).min(out.len() as u64)).expect("bounded");

        match self {
            Self::Raw { base, .. } => {
                let base = *base;
                let at = base + offset;
                if at + want as u64 > length {
                    return Err(Error::Damaged(format!(
                        "the image ends at {length} bytes, before the {want} it points at ({at})"
                    )));
                }
                file.seek(SeekFrom::Start(at))?;
                file.read_exact(&mut out[..want])?;
                Ok(want)
            }
            Self::Vhd(image) => image.read_at(file, length, offset, &mut out[..want]),
            Self::Vhdx(image) => image.read_at(file, length, offset, &mut out[..want]),
            Self::Vdi(image) => image.read_at(file, length, offset, &mut out[..want]),
            Self::Qcow(image) => image.read_at(file, length, offset, &mut out[..want]),
            Self::Vmdk(image) => image.read_at(file, length, offset, &mut out[..want]),
            Self::Dmg(image) => image.read_at(file, length, offset, &mut out[..want]),
        }
    }
}

// ---------------------------------------------------------------------------------------------
// VHD
// ---------------------------------------------------------------------------------------------

/// Fixed and dynamic VHD images, both of which end with a `conectix` footer.
struct Vhd {
    size: u64,
    /// A fixed disk has no table: its bytes start at zero.
    dynamic: Option<VhdDynamic>,
}

struct VhdDynamic {
    block: u64,
    /// The allocation table: a sector offset per block, or the "unallocated" sentinel.
    bat: Vec<u32>,
    /// The sector bitmap of the block whose bits are in hand.
    bitmap: Option<(usize, Vec<u8>)>,
}

/// The allocation table entry that means "this block was never written".
const VHD_FREE: u32 = 0xFFFF_FFFF;
/// A dynamic disk copies its footer to the front of the file, so its own header starts a sector in.
const VHD_COPY: u64 = 512;

impl Vhd {
    fn open(file: &mut File, length: u64) -> Result<Self> {
        if length < SECTOR {
            return Err(Error::Damaged("the file is too short to be a VHD".to_string()));
        }
        let footer = read_at(file, length - SECTOR, SECTOR as usize, length)?;
        if !footer.starts_with(b"conectix") {
            return Err(Error::Damaged(
                "this is not a VHD: its file does not end with a conectix footer".to_string(),
            ));
        }
        check_footer(&footer)?;

        let current_size = read_u64_be(&footer, 48);
        let disk_type = read_u32_be(&footer, 60);
        if current_size == 0 || !current_size.is_multiple_of(SECTOR) {
            return Err(Error::Damaged(format!(
                "the VHD footer says the disk is {current_size} bytes, which is not a whole number \
                 of sectors"
            )));
        }

        match disk_type {
            // A fixed disk is the disk, up to its footer.
            2 => {
                if current_size > length {
                    return Err(Error::Damaged(format!(
                        "the VHD says the disk is {current_size} bytes but the file is only {length}"
                    )));
                }
                Ok(Self {
                    size: current_size,
                    dynamic: None,
                })
            }
            3 => {
                let header = read_at(file, VHD_COPY, SECTOR as usize, length)?;
                if !header.starts_with(b"cxsparse") {
                    return Err(Error::Damaged(
                        "a dynamic VHD must carry its dynamic-disk header after its footer copy"
                            .to_string(),
                    ));
                }
                let entries = u64::from(read_u32_be(&header, 28));
                let block = u64::from(read_u32_be(&header, 32));
                let table_at = read_u64_be(&header, 16);

                if entries == 0 || entries > TABLE_LIMIT {
                    return Err(Error::Damaged(format!(
                        "the VHD allocation table claims {entries} blocks"
                    )));
                }
                if block < SECTOR || block % SECTOR != 0 || block > CHUNK_LIMIT {
                    return Err(Error::Damaged(format!("the VHD block size is {block} bytes")));
                }
                if table_at.saturating_add(entries * 4) > length {
                    return Err(Error::Damaged(
                        "the VHD allocation table runs past the end of the file".to_string(),
                    ));
                }

                let bytes = read_at(file, table_at, (entries * 4) as usize, length)?;
                let bat = bytes
                    .as_chunks::<4>()
                    .0
                    .iter()
                    .map(|word| u32::from_be_bytes(*word))
                    .collect();

                Ok(Self {
                    size: current_size,
                    dynamic: Some(VhdDynamic {
                        block,
                        bat,
                        bitmap: None,
                    }),
                })
            }
            // A differencing disk reads through its parent, which is another file.
            4 => Err(Error::Unsupported(
                "this VHD is a differencing disk: its bytes are the difference from a parent image \
                 in another file, which this reader does not follow"
                    .to_string(),
            )),
            other => Err(Error::Damaged(format!("the VHD disk type {other}"))),
        }
    }

    fn read_at(
        &mut self,
        file: &mut File,
        length: u64,
        offset: u64,
        out: &mut [u8],
    ) -> Result<usize> {
        let Some(dynamic) = &mut self.dynamic else {
            file.seek(SeekFrom::Start(offset))?;
            file.read_exact(out)?;
            return Ok(out.len());
        };

        let block = dynamic.block;
        let mut written = 0usize;
        while written < out.len() {
            let at = offset + written as u64;
            let index = usize::try_from(at / block).expect("bounded");
            let in_block = at % block;
            let Some(&entry) = dynamic.bat.get(index) else {
                return Err(Error::Damaged(format!(
                    "the VHD block table has no entry for the offset {at}"
                )));
            };

            let sector_in_block = usize::try_from(in_block / SECTOR).expect("bounded");
            let room = usize::try_from((block - in_block) / SECTOR).expect("bounded");
            let sectors = (out.len() - written) / SECTOR as usize;
            let count = sectors.min(room).max(1);
            let bytes = (count as u64 * SECTOR).min((out.len() - written) as u64) as usize;

            if entry == VHD_FREE {
                out[written..written + bytes].fill(0);
                written += bytes;
                continue;
            }

            let bitmap_len = dynamic.bitmap_len();
            let bitmap = dynamic.bitmap_of(file, length, index, entry)?;
            let present = (0..count).all(|sector| {
                let bit = sector_in_block + sector;
                bitmap
                    .get(bit / 8)
                    .is_some_and(|byte| byte & (0x80 >> (bit % 8)) != 0)
            });
            if present {
                let at = u64::from(entry) * SECTOR + bitmap_len + in_block;
                file.seek(SeekFrom::Start(at))?;
                file.read_exact(&mut out[written..written + bytes])?;
                written += bytes;
                continue;
            }

            // A block can be allocated and still hold sectors the writer never touched.
            for sector in 0..count {
                let byte = (SECTOR as usize).min(out.len() - written);
                let bit = sector_in_block + sector;
                let set = bitmap
                    .get(bit / 8)
                    .is_some_and(|value| value & (0x80 >> (bit % 8)) != 0);
                if set {
                    let at = u64::from(entry) * SECTOR + bitmap_len + (bit as u64) * SECTOR;
                    file.seek(SeekFrom::Start(at))?;
                    file.read_exact(&mut out[written..written + byte])?;
                } else {
                    out[written..written + byte].fill(0);
                }
                written += byte;
            }
        }
        Ok(written)
    }
}

impl VhdDynamic {
    /// How much of a block the sector bitmap takes: one bit per sector, rounded up to a sector.
    fn bitmap_len(&self) -> u64 {
        let sectors = self.block / SECTOR;
        (sectors.div_ceil(8)).div_ceil(SECTOR) * SECTOR
    }

    /// The bitmap of one block, read at most once per block.
    fn bitmap_of(
        &mut self,
        file: &mut File,
        length: u64,
        index: usize,
        entry: u32,
    ) -> Result<&[u8]> {
        if self
            .bitmap
            .as_ref()
            .is_some_and(|(cached, _)| *cached == index)
        {
            return Ok(&self.bitmap.as_ref().expect("the bitmap is cached").1);
        }
        let len = usize::try_from(self.bitmap_len()).expect("bounded");
        let bitmap = read_at(file, u64::from(entry) * SECTOR, len, length)?;
        self.bitmap = Some((index, bitmap));
        Ok(&self
            .bitmap
            .as_ref()
            .expect("the bitmap was just cached")
            .1)
    }
}

/// Checks the footer's checksum: the one's complement of the sum of the footer's bytes, with the
/// checksum field itself counted as zero.
fn check_footer(footer: &[u8]) -> Result<()> {
    if footer.len() < SECTOR as usize {
        return Err(Error::Damaged("the VHD footer is cut short".to_string()));
    }
    let claimed = read_u32_be(footer, 64);
    let mut sum = 0u32;
    for (index, byte) in footer[..SECTOR as usize].iter().enumerate() {
        if (64..68).contains(&index) {
            continue;
        }
        sum = sum.wrapping_add(u32::from(*byte));
    }
    if !sum != claimed {
        return Err(Error::Damaged(format!(
            "the VHD footer is checksummed {:08x} but claims {claimed:08x}",
            !sum
        )));
    }
    Ok(())
}

// ---------------------------------------------------------------------------------------------
// VHDX
// ---------------------------------------------------------------------------------------------

/// Where a VHDX data block lives in the file, in 1 MiB units. The low twenty bits of a BAT entry
/// hold the block state instead.
const VHDX_BAT_OFFSET: u64 = 0xFFFF_FFFF_FFF0_0000;
/// The three state bits at the bottom of a BAT entry.
const VHDX_BAT_STATE: u64 = 7;
/// The first megabyte of a VHDX is its header section; a payload block can never start there.
const VHDX_HEAD: u64 = 1 << 20;
/// The 4 KiB header block that each header's CRC-32C covers.
const VHDX_HEADER_SIZE: usize = 4 * 1024;
/// The 64 KiB region table block that its CRC-32C covers.
const VHDX_REGION_SIZE: usize = 64 * 1024;
/// The metadata table is the first 64 KiB of the metadata region.
const VHDX_METADATA_TABLE: usize = 64 * 1024;
/// The fixed positions inside the first megabyte of the two headers and region tables.
const VHDX_HEADER1_AT: u64 = 64 * 1024;
const VHDX_HEADER2_AT: u64 = 128 * 1024;
const VHDX_REGION1_AT: u64 = 192 * 1024;
const VHDX_REGION2_AT: u64 = 256 * 1024;
/// Valid VHDX block sizes run from 1 MiB to 256 MiB and are powers of two.
const VHDX_BLOCK_MIN: u64 = 1 << 20;
const VHDX_BLOCK_MAX: u64 = 256 << 20;
/// A VHDX describes at most a 64 TiB virtual disk.
const VHDX_SIZE_MAX: u64 = 64 << 40;
/// File parameters: the payload blocks are allocated at startup (a fixed VHDX).
const VHDX_LEAVE_BLOCKS_ALLOCATED: u32 = 0x01;
/// File parameters: the image is a differencing disk whose bytes come from a parent file.
const VHDX_HAS_PARENT: u32 = 0x02;
/// Metadata flags: the reader must understand the item to open the file.
const VHDX_META_REQUIRED: u32 = 0x04;
/// The reflected CRC-32C (Castagnoli) polynomial VHDX checksums use.
const VHDX_CRC32C_POLY: u32 = 0x82F6_3B78;

/// MS GUIDs are stored with their first three fields little-endian; these are the bytes on disk.
const VHDX_BAT_GUID: [u8; 16] = [
    0x66, 0x77, 0xC2, 0x2D, 0x23, 0xF6, 0x00, 0x42, 0x9D, 0x64, 0x11, 0x5E, 0x9B, 0xFD, 0x4A,
    0x08,
];
const VHDX_METADATA_GUID: [u8; 16] = [
    0x06, 0xA2, 0x7C, 0x8B, 0x90, 0x47, 0x9A, 0x4B, 0xB8, 0xFE, 0x57, 0x5F, 0x05, 0x0F, 0x88,
    0x6E,
];
const VHDX_FILE_PARAMETERS_GUID: [u8; 16] = [
    0x37, 0x67, 0xA1, 0xCA, 0x36, 0xFA, 0x43, 0x4D, 0xB3, 0xB6, 0x33, 0xF0, 0xAA, 0x44, 0xE7,
    0x6B,
];
const VHDX_VIRTUAL_SIZE_GUID: [u8; 16] = [
    0x24, 0x42, 0xA5, 0x2F, 0x1B, 0xCD, 0x76, 0x48, 0xB2, 0x11, 0x5D, 0xBE, 0xD8, 0x3B, 0xF4,
    0xB8,
];
const VHDX_PAGE83_GUID: [u8; 16] = [
    0xAB, 0x12, 0xCA, 0xBE, 0xE6, 0xB2, 0x23, 0x45, 0x93, 0xEF, 0xC3, 0x09, 0xE0, 0x00, 0xC7,
    0x46,
];
const VHDX_LOGICAL_SECTOR_GUID: [u8; 16] = [
    0x1D, 0xBF, 0x41, 0x81, 0x6F, 0xA9, 0x09, 0x47, 0xBA, 0x47, 0xF2, 0x33, 0xA8, 0xFA, 0xAB,
    0x5F,
];
const VHDX_PHYSICAL_SECTOR_GUID: [u8; 16] = [
    0xC7, 0x48, 0xA3, 0xCD, 0x5D, 0x44, 0x71, 0x44, 0x9C, 0xC9, 0xE9, 0x88, 0x52, 0x51, 0xC5,
    0x56,
];
const VHDX_PARENT_LOCATOR_GUID: [u8; 16] = [
    0x2D, 0x5F, 0xD3, 0xA8, 0x0B, 0xB3, 0x4D, 0x45, 0xAB, 0xF7, 0xD3, 0xD8, 0x48, 0x34, 0xAB,
    0x0C,
];

/// Fixed and dynamic VHDX images, both read through an interleaved block allocation table.
struct Vhdx {
    size: u64,
    block_size: u64,
    /// The logical sector size: the unit of BAT entries and sector bitmap bits.
    sector: u64,
    /// Payload blocks per chunk, followed by one sector bitmap BAT entry.
    chunk_ratio: u64,
    /// The sector bitmap bytes one payload block owns inside a sector bitmap block.
    bitmap_size: u64,
    data_blocks: u64,
    bat_at: u64,
    bat_len: u64,
    metadata_at: u64,
    metadata_len: u64,
    /// How many BAT entries the payload blocks themselves need.
    bat_entries: u64,
    /// How many entries fit in the BAT region, padding included.
    bat_region_entries: u64,
    /// The payload block resolved last, so sequential reads do not re-read the BAT.
    cache: Option<VhdxBlock>,
}

struct VhdxBlock {
    index: u64,
    state: u8,
    file_offset: u64,
    /// The sector bitmap slice of a partially present block, one bit per logical sector.
    bitmap: Option<Vec<u8>>,
}

struct VhdxHeader {
    sequence: u64,
    log_guid: [u8; 16],
}

struct VhdxRegions {
    bat_at: u64,
    bat_len: u64,
    metadata_at: u64,
    metadata_len: u64,
}

struct VhdxMetadata {
    block_size: u32,
    size: u64,
    logical_sector: u32,
    physical_sector: u32,
}

impl Vhdx {
    fn open(file: &mut File, length: u64) -> Result<Self> {
        if length < VHDX_HEAD {
            return Err(Error::Damaged(format!(
                "the file is {length} bytes, too short for the 1 MiB header section of a VHDX"
            )));
        }

        // The active header is the one with a valid checksum and the highest sequence number.
        let first = read_at(file, VHDX_HEADER1_AT, VHDX_HEADER_SIZE, length)?;
        let second = read_at(file, VHDX_HEADER2_AT, VHDX_HEADER_SIZE, length)?;
        let first_header = vhdx_header(&first)?;
        let second_header = vhdx_header(&second)?;
        let header = match (first_header, second_header) {
            (Some(a), Some(b)) => {
                if a.sequence > b.sequence {
                    a
                } else if b.sequence > a.sequence {
                    b
                } else if first[..80] == second[..80] {
                    // Some writers leave two identical headers after an interrupted update.
                    a
                } else {
                    return Err(Error::Damaged(
                        "the two VHDX headers carry the same sequence number but differ"
                            .to_string(),
                    ));
                }
            }
            (Some(a), None) => a,
            (None, Some(b)) => b,
            (None, None) => {
                return Err(Error::Damaged(
                    "the VHDX has no header with a valid checksum".to_string(),
                ));
            }
        };
        // A non-zero log GUID marks an un-flushed log that has to be replayed before the disk is
        // consistent. Reading the BAT and data without that replay could hand back old bytes.
        if header.log_guid.iter().any(|byte| *byte != 0) {
            return Err(Error::Unsupported(
                "this VHDX has a dirty log (a non-zero log GUID), which this reader does not replay"
                    .to_string(),
            ));
        }

        let regions = vhdx_regions(file, length)?;
        let metadata = vhdx_metadata(file, length, &regions)?;

        let block_size = u64::from(metadata.block_size);
        if !block_size.is_power_of_two()
            || !(VHDX_BLOCK_MIN..=VHDX_BLOCK_MAX).contains(&block_size)
        {
            return Err(Error::Damaged(format!(
                "the VHDX block size is {block_size} bytes"
            )));
        }
        let sector = u64::from(metadata.logical_sector);
        if sector != 512 && sector != 4096 {
            return Err(Error::Damaged(format!(
                "the VHDX logical sector size is {sector} bytes"
            )));
        }
        let physical = u64::from(metadata.physical_sector);
        if physical != 512 && physical != 4096 {
            return Err(Error::Damaged(format!(
                "the VHDX physical sector size is {physical} bytes"
            )));
        }
        let size = metadata.size;
        if size == 0 || size > VHDX_SIZE_MAX {
            return Err(Error::Damaged(format!(
                "the VHDX virtual disk size is {size} bytes"
            )));
        }
        if size % sector != 0 {
            return Err(Error::Damaged(format!(
                "the VHDX virtual disk size {size} is not a multiple of its {sector}-byte sectors"
            )));
        }
        if block_size % (8 * sector) != 0 {
            return Err(Error::Damaged(format!(
                "a {block_size}-byte VHDX block cannot hold a sector bitmap for {sector}-byte sectors"
            )));
        }
        let bitmap_size = block_size / (8 * sector);
        // One chunk covers 2^23 logical sectors; its payload blocks are interleaved with a single
        // sector bitmap entry in the BAT.
        let numerator = (1u64 << 23) * sector;
        if numerator % block_size != 0 {
            return Err(Error::Damaged(format!(
                "a {block_size}-byte VHDX block does not divide the {numerator}-byte sector chunk"
            )));
        }
        let chunk_ratio = numerator / block_size;
        if chunk_ratio == 0 {
            return Err(Error::Damaged(
                "the VHDX chunk ratio works out to zero blocks".to_string(),
            ));
        }

        let data_blocks = size.div_ceil(block_size);
        // Each chunk's payload entries are followed by one bitmap entry; the last chunk needs one
        // only if a partially present block in it is actually read.
        let bat_entries = data_blocks
            .checked_add((data_blocks - 1) / chunk_ratio)
            .ok_or_else(|| Error::Damaged("the VHDX BAT entry count overflows".to_string()))?;
        let bat_region_entries = regions.bat_len / 8;
        if bat_entries > bat_region_entries {
            return Err(Error::Damaged(format!(
                "the VHDX BAT needs {bat_entries} entries but its region holds only \
                 {bat_region_entries}"
            )));
        }

        Ok(Self {
            size,
            block_size,
            sector,
            chunk_ratio,
            bitmap_size,
            data_blocks,
            bat_at: regions.bat_at,
            bat_len: regions.bat_len,
            metadata_at: regions.metadata_at,
            metadata_len: regions.metadata_len,
            bat_entries,
            bat_region_entries,
            cache: None,
        })
    }

    /// Whether a payload or bitmap block range lands on one of the structural regions.
    fn overlaps_region(&self, start: u64, end: u64) -> bool {
        let hits = |at: u64, len: u64| start < at.saturating_add(len) && at < end;
        hits(self.bat_at, self.bat_len) || hits(self.metadata_at, self.metadata_len)
    }

    /// Reads one BAT entry, checking it lies inside the BAT region.
    fn bat_entry(&self, file: &mut File, length: u64, index: u64) -> Result<u64> {
        if index >= self.bat_region_entries {
            return Err(Error::Damaged(format!(
                "the VHDX BAT has no entry {index} of {}",
                self.bat_region_entries
            )));
        }
        let at = index
            .checked_mul(8)
            .and_then(|offset| self.bat_at.checked_add(offset))
            .ok_or_else(|| Error::Damaged("the VHDX BAT entry offset overflows".to_string()))?;
        let bytes = read_at(file, at, 8, length)?;
        Ok(read_u64(&bytes, 0))
    }

    /// Resolves a payload block's state and location, keeping the last one for the next read.
    fn load_block(&mut self, file: &mut File, length: u64, index: u64) -> Result<()> {
        if self.cache.as_ref().is_some_and(|cached| cached.index == index) {
            return Ok(());
        }
        if index >= self.data_blocks {
            return Err(Error::Damaged(format!(
                "the VHDX has no payload block {index} of {}",
                self.data_blocks
            )));
        }
        // Payload blocks of each chunk are followed by the chunk's sector bitmap entry.
        let bat_index = index
            .checked_add(index / self.chunk_ratio)
            .ok_or_else(|| {
                Error::Damaged(format!("the VHDX BAT index for block {index} overflows"))
            })?;
        if bat_index >= self.bat_entries {
            return Err(Error::Damaged(format!(
                "the VHDX BAT has no entry {bat_index} for payload block {index}"
            )));
        }
        let entry = self.bat_entry(file, length, bat_index)?;
        let state = (entry & VHDX_BAT_STATE) as u8;
        let file_offset = entry & VHDX_BAT_OFFSET;
        let mut bitmap = None;

        match state {
            // Not present, undefined, zeroed and unmapped blocks all read as zeros. State 5 is the
            // pre-release spelling of unmapped that old writers may still contain.
            0 | 1 | 2 | 3 | 5 => {}
            6 | 7 => {
                let block_start = index
                    .checked_mul(self.block_size)
                    .ok_or_else(|| {
                        Error::Damaged(format!("the VHDX block {index} start offset overflows"))
                    })?;
                let needed = self.block_size.min(self.size.saturating_sub(block_start));
                if file_offset < VHDX_HEAD {
                    return Err(Error::Damaged(format!(
                        "the VHDX block {index} points at {file_offset}, inside the header section"
                    )));
                }
                let end = file_offset.checked_add(needed).ok_or_else(|| {
                    Error::Damaged(format!(
                        "the VHDX block {index} at {file_offset} overflows the file"
                    ))
                })?;
                if end > length {
                    return Err(Error::Damaged(format!(
                        "the VHDX block {index} at {file_offset} needs {needed} bytes, past the end \
                         of the {length}-byte file"
                    )));
                }
                if self.overlaps_region(file_offset, end) {
                    return Err(Error::Damaged(format!(
                        "the VHDX block {index} at {file_offset} overlaps the BAT or metadata region"
                    )));
                }
                if state == 7 {
                    // A partially present block's data block is overlayed with the sector bitmap
                    // block of its chunk: the bitmap entry is the one after the chunk's payload
                    // entries, and the block's share starts in_chunk bitmap slices into that block.
                    let chunk = index / self.chunk_ratio;
                    let in_chunk = index % self.chunk_ratio;
                    let bitmap_index = chunk
                        .checked_mul(self.chunk_ratio + 1)
                        .and_then(|value| value.checked_add(self.chunk_ratio))
                        .ok_or_else(|| {
                            Error::Damaged(format!(
                                "the VHDX sector bitmap index for block {index} overflows"
                            ))
                        })?;
                    let bitmap_entry = self.bat_entry(file, length, bitmap_index)?;
                    let bitmap_state = (bitmap_entry & VHDX_BAT_STATE) as u8;
                    if bitmap_state != 6 {
                        return Err(Error::Damaged(format!(
                            "the VHDX sector bitmap for block {index} has state {bitmap_state}"
                        )));
                    }
                    let bitmap_base = bitmap_entry & VHDX_BAT_OFFSET;
                    if bitmap_base < VHDX_HEAD {
                        return Err(Error::Damaged(format!(
                            "the VHDX sector bitmap for block {index} points at {bitmap_base}, \
                             inside the header section"
                        )));
                    }
                    let skip = in_chunk.checked_mul(self.bitmap_size).ok_or_else(|| {
                        Error::Damaged(format!(
                            "the VHDX sector bitmap offset for block {index} overflows"
                        ))
                    })?;
                    let at = bitmap_base.checked_add(skip).ok_or_else(|| {
                        Error::Damaged(format!(
                            "the VHDX sector bitmap offset for block {index} overflows"
                        ))
                    })?;
                    let bitmap_end = at.checked_add(self.bitmap_size).ok_or_else(|| {
                        Error::Damaged(format!(
                            "the VHDX sector bitmap range for block {index} overflows"
                        ))
                    })?;
                    if self.overlaps_region(at, bitmap_end) {
                        return Err(Error::Damaged(format!(
                            "the VHDX sector bitmap for block {index} overlaps the BAT or metadata \
                             region"
                        )));
                    }
                    let len = usize::try_from(self.bitmap_size).map_err(|_| {
                        Error::Damaged(format!(
                            "the VHDX sector bitmap for block {index} is {} bytes",
                            self.bitmap_size
                        ))
                    })?;
                    bitmap = Some(read_at(file, at, len, length)?);
                }
            }
            other => {
                return Err(Error::Damaged(format!(
                    "the VHDX block {index} has the unknown state {other}"
                )));
            }
        }

        self.cache = Some(VhdxBlock {
            index,
            state,
            file_offset,
            bitmap,
        });
        Ok(())
    }

    fn read_at(
        &mut self,
        file: &mut File,
        length: u64,
        offset: u64,
        out: &mut [u8],
    ) -> Result<usize> {
        let mut written = 0usize;
        while written < out.len() {
            let at = offset + written as u64;
            let block_index = at / self.block_size;
            let in_block = at % self.block_size;
            let count = usize::try_from(
                (self.block_size - in_block).min((out.len() - written) as u64),
            )
            .expect("bounded");
            self.load_block(file, length, block_index)?;

            let block = self.cache.as_ref().expect("just loaded");
            match block.state {
                0 | 1 | 2 | 3 | 5 => out[written..written + count].fill(0),
                6 => {
                    let file_at = block.file_offset.checked_add(in_block).ok_or_else(|| {
                        Error::Damaged(format!(
                            "the VHDX block {block_index} file offset overflows"
                        ))
                    })?;
                    read_slice_at(
                        file,
                        file_at,
                        &mut out[written..written + count],
                        length,
                    )?;
                }
                7 => {
                    let bitmap = block.bitmap.as_ref().expect("partially present has a bitmap");
                    let mut done = 0usize;
                    while done < count {
                        let within = in_block + done as u64;
                        let sector_index = within / self.sector;
                        let in_sector = within % self.sector;
                        let take = usize::try_from(
                            (self.sector - in_sector).min((count - done) as u64),
                        )
                        .expect("bounded");
                        // Sector bitmaps are little-endian bitmaps: bit 0 of byte 0 is the
                        // block's first logical sector.
                        let bit = usize::try_from(sector_index)
                            .map_err(|_| Error::Damaged("the VHDX sector index overflows".to_string()))?;
                        let byte = bitmap.get(bit / 8).copied().ok_or_else(|| {
                            Error::Damaged(format!(
                                "the VHDX sector bitmap of block {block_index} has no bit for \
                                 sector {sector_index}"
                            ))
                        })?;
                        if byte & (1 << (bit % 8)) != 0 {
                            let file_at =
                                block.file_offset.checked_add(within).ok_or_else(|| {
                                    Error::Damaged(format!(
                                        "the VHDX block {block_index} file offset overflows"
                                    ))
                                })?;
                            read_slice_at(
                                file,
                                file_at,
                                &mut out[written + done..written + done + take],
                                length,
                            )?;
                        } else {
                            out[written + done..written + done + take].fill(0);
                        }
                        done += take;
                    }
                }
                other => {
                    return Err(Error::Damaged(format!(
                        "the VHDX block {block_index} has the unknown state {other}"
                    )));
                }
            }
            written += count;
        }
        Ok(written)
    }
}

/// Parses one CRC-32C-protected VHDX header block.
fn vhdx_header(block: &[u8]) -> Result<Option<VhdxHeader>> {
    if block.len() < VHDX_HEADER_SIZE || &block[..4] != b"head" || !vhdx_checksum_valid(block, 4) {
        return Ok(None);
    }
    let version = read_u16(block, 66);
    if version != 1 {
        return Err(Error::Unsupported(format!("a VHDX of version {version}")));
    }
    let log_version = read_u16(block, 64);
    if log_version != 0 {
        return Err(Error::Unsupported(format!(
            "a VHDX carrying a version {log_version} log, which this reader does not replay"
        )));
    }
    let mut log_guid = [0u8; 16];
    log_guid.copy_from_slice(&block[48..64]);
    Ok(Some(VhdxHeader {
        sequence: read_u64(block, 8),
        log_guid,
    }))
}

/// The active region table: the primary copy at 192 KiB, or its backup at 256 KiB when the primary
/// is damaged.
fn vhdx_regions(file: &mut File, length: u64) -> Result<VhdxRegions> {
    let mut last = None;
    for at in [VHDX_REGION1_AT, VHDX_REGION2_AT] {
        let block = read_at(file, at, VHDX_REGION_SIZE, length)?;
        match vhdx_region_table(&block, length) {
            Ok(regions) => return Ok(regions),
            Err(error) => last = Some(error),
        }
    }
    Err(last.unwrap_or_else(|| Error::Damaged("the VHDX has no region table".to_string())))
}

fn vhdx_region_table(block: &[u8], length: u64) -> Result<VhdxRegions> {
    if block.len() < VHDX_REGION_SIZE || &block[..4] != b"regi" {
        return Err(Error::Damaged(
            "a VHDX region table does not start with its regi signature".to_string(),
        ));
    }
    if !vhdx_checksum_valid(block, 4) {
        return Err(Error::Damaged(
            "a VHDX region table does not match its checksum".to_string(),
        ));
    }
    let count = read_u32(block, 8);
    if count > 2047 {
        return Err(Error::Damaged(format!(
            "a VHDX region table claims {count} entries"
        )));
    }
    let needed = 16 + count as usize * 32;
    if needed > block.len() {
        return Err(Error::Damaged(
            "a VHDX region table runs past its 64 KiB block".to_string(),
        ));
    }

    let mut bat = None;
    let mut metadata = None;
    let mut ranges: Vec<(u64, u64)> = Vec::new();
    for index in 0..count as usize {
        let entry = &block[16 + index * 32..16 + (index + 1) * 32];
        let file_offset = read_u64(entry, 16);
        let len = u64::from(read_u32(entry, 24));
        let flags = read_u32(entry, 28);
        if file_offset == 0
            || file_offset % VHDX_HEAD != 0
            || len == 0
            || len % VHDX_HEAD != 0
        {
            return Err(Error::Damaged(format!(
                "the VHDX region {index} has offset {file_offset} and length {len}, which are not \
                 1 MiB aligned"
            )));
        }
        let end = file_offset.checked_add(len).ok_or_else(|| {
            Error::Damaged(format!("the VHDX region {index} overflows a 64-bit offset"))
        })?;
        if end > length {
            return Err(Error::Damaged(format!(
                "the VHDX region at {file_offset} needs {len} bytes, past the end of the \
                 {length}-byte file"
            )));
        }
        for (start, stop) in &ranges {
            if file_offset < *stop && *start < end {
                return Err(Error::Damaged(format!(
                    "the VHDX regions at {file_offset} and {start} overlap"
                )));
            }
        }
        ranges.push((file_offset, end));

        if vhdx_guid(entry, &VHDX_BAT_GUID) {
            if bat.is_some() {
                return Err(Error::Damaged(
                    "the VHDX region table names the BAT twice".to_string(),
                ));
            }
            bat = Some((file_offset, len));
        } else if vhdx_guid(entry, &VHDX_METADATA_GUID) {
            if metadata.is_some() {
                return Err(Error::Damaged(
                    "the VHDX region table names the metadata twice".to_string(),
                ));
            }
            metadata = Some((file_offset, len));
        } else if flags & 1 != 0 {
            return Err(Error::Unsupported(
                "this VHDX has a required region that this reader does not understand".to_string(),
            ));
        }
    }

    let Some((bat_at, bat_len)) = bat else {
        return Err(Error::Damaged(
            "the VHDX region table names no BAT region".to_string(),
        ));
    };
    let Some((metadata_at, metadata_len)) = metadata else {
        return Err(Error::Damaged(
            "the VHDX region table names no metadata region".to_string(),
        ));
    };
    Ok(VhdxRegions {
        bat_at,
        bat_len,
        metadata_at,
        metadata_len,
    })
}

/// Reads the metadata table and the file parameters, disk size and sector sizes from it.
fn vhdx_metadata(file: &mut File, length: u64, regions: &VhdxRegions) -> Result<VhdxMetadata> {
    if regions.metadata_len < VHDX_METADATA_TABLE as u64 {
        return Err(Error::Damaged(format!(
            "the VHDX metadata region is only {} bytes, shorter than its 64 KiB table",
            regions.metadata_len
        )));
    }
    let table = read_at(file, regions.metadata_at, VHDX_METADATA_TABLE, length)?;
    if &table[..8] != b"metadata" {
        return Err(Error::Damaged(
            "the VHDX metadata table does not start with its metadata signature".to_string(),
        ));
    }
    let count = read_u16(&table, 10);
    if count > 2047 {
        return Err(Error::Damaged(format!(
            "the VHDX metadata table claims {count} entries"
        )));
    }
    let needed = 32 + usize::from(count) * 32;
    if needed > table.len() {
        return Err(Error::Damaged(
            "the VHDX metadata table runs past its 64 KiB header area".to_string(),
        ));
    }

    let mut params: Option<(u32, u32)> = None;
    let mut size: Option<u64> = None;
    let mut logical: Option<u32> = None;
    let mut physical: Option<u32> = None;

    for index in 0..usize::from(count) {
        let entry = &table[32 + index * 32..32 + (index + 1) * 32];
        let offset = read_u32(entry, 16);
        let len = read_u32(entry, 20);
        let flags = read_u32(entry, 24);
        if len > 0 {
            if offset < VHDX_METADATA_TABLE as u32 {
                return Err(Error::Damaged(format!(
                    "the VHDX metadata item {index} starts at {offset}, inside the metadata table"
                )));
            }
            let end = u64::from(offset)
                .checked_add(u64::from(len))
                .ok_or_else(|| {
                    Error::Damaged(format!("the VHDX metadata item {index} offset overflows"))
                })?;
            if end > regions.metadata_len {
                return Err(Error::Damaged(format!(
                    "the VHDX metadata item {index} at {offset} needs {len} bytes, past the end of \
                     its {}-byte region",
                    regions.metadata_len
                )));
            }
        }
        let item_at = regions.metadata_at + u64::from(offset);
        if vhdx_guid(entry, &VHDX_FILE_PARAMETERS_GUID) {
            if params.is_some() {
                return Err(Error::Damaged(
                    "the VHDX metadata names its file parameters twice".to_string(),
                ));
            }
            if len != 8 {
                return Err(Error::Damaged(format!(
                    "the VHDX file parameters are {len} bytes, not 8"
                )));
            }
            let bytes = read_at(file, item_at, 8, length)?;
            let block_size = read_u32(&bytes, 0);
            let file_flags = read_u32(&bytes, 4);
            if file_flags & VHDX_HAS_PARENT != 0 {
                return Err(Error::Unsupported(
                    "this VHDX is a differencing disk: its bytes are the difference from a parent \
                     image in another file, which this reader does not follow"
                        .to_string(),
                ));
            }
            if file_flags & !(VHDX_LEAVE_BLOCKS_ALLOCATED | VHDX_HAS_PARENT) != 0 {
                return Err(Error::Damaged(format!(
                    "the VHDX file parameters carry the reserved flags {file_flags:#x}"
                )));
            }
            params = Some((block_size, file_flags));
        } else if vhdx_guid(entry, &VHDX_VIRTUAL_SIZE_GUID) {
            if size.is_some() {
                return Err(Error::Damaged(
                    "the VHDX metadata names its virtual disk size twice".to_string(),
                ));
            }
            if len != 8 {
                return Err(Error::Damaged(format!(
                    "the VHDX virtual disk size is {len} bytes, not 8"
                )));
            }
            let bytes = read_at(file, item_at, 8, length)?;
            size = Some(read_u64(&bytes, 0));
        } else if vhdx_guid(entry, &VHDX_PAGE83_GUID) {
            if len != 16 {
                return Err(Error::Damaged(format!(
                    "the VHDX page 83 identifier is {len} bytes, not 16"
                )));
            }
        } else if vhdx_guid(entry, &VHDX_LOGICAL_SECTOR_GUID) {
            if logical.is_some() {
                return Err(Error::Damaged(
                    "the VHDX metadata names its logical sector size twice".to_string(),
                ));
            }
            if len != 4 {
                return Err(Error::Damaged(format!(
                    "the VHDX logical sector size is {len} bytes, not 4"
                )));
            }
            let bytes = read_at(file, item_at, 4, length)?;
            logical = Some(read_u32(&bytes, 0));
        } else if vhdx_guid(entry, &VHDX_PHYSICAL_SECTOR_GUID) {
            if physical.is_some() {
                return Err(Error::Damaged(
                    "the VHDX metadata names its physical sector size twice".to_string(),
                ));
            }
            if len != 4 {
                return Err(Error::Damaged(format!(
                    "the VHDX physical sector size is {len} bytes, not 4"
                )));
            }
            let bytes = read_at(file, item_at, 4, length)?;
            physical = Some(read_u32(&bytes, 0));
        } else if vhdx_guid(entry, &VHDX_PARENT_LOCATOR_GUID) {
            // Only meaningful on a differencing disk, which file parameters already refuse.
        } else if flags & VHDX_META_REQUIRED != 0 {
            return Err(Error::Unsupported(
                "this VHDX carries a required metadata item that this reader does not understand"
                    .to_string(),
            ));
        }
    }

    let Some((block_size, _)) = params else {
        return Err(Error::Damaged(
            "the VHDX metadata has no file parameters".to_string(),
        ));
    };
    let Some(size) = size else {
        return Err(Error::Damaged(
            "the VHDX metadata has no virtual disk size".to_string(),
        ));
    };
    let Some(logical) = logical else {
        return Err(Error::Damaged(
            "the VHDX metadata has no logical sector size".to_string(),
        ));
    };
    let Some(physical) = physical else {
        return Err(Error::Damaged(
            "the VHDX metadata has no physical sector size".to_string(),
        ));
    };
    // The physical sector size is geometry the guest sees; the raw bytes do not depend on it, but
    // it still has to be one of the two values the specification allows.
    Ok(VhdxMetadata {
        block_size,
        size,
        logical_sector: logical,
        physical_sector: physical,
    })
}

fn vhdx_guid(bytes: &[u8], guid: &[u8; 16]) -> bool {
    bytes.starts_with(guid)
}

/// CRC-32C over `bytes`, with an optional four-byte checksum field counted as zero.
fn vhdx_crc32c(bytes: &[u8], zero_at: Option<usize>) -> u32 {
    let mut crc = 0xFFFF_FFFFu32;
    for (index, &byte) in bytes.iter().enumerate() {
        let value = match zero_at {
            Some(at) if (at..at + 4).contains(&index) => 0,
            _ => byte,
        };
        crc ^= u32::from(value);
        for _ in 0..8 {
            crc = if crc & 1 != 0 {
                (crc >> 1) ^ VHDX_CRC32C_POLY
            } else {
                crc >> 1
            };
        }
    }
    !crc
}

fn vhdx_checksum_valid(block: &[u8], checksum_at: usize) -> bool {
    block.len() >= checksum_at + 4
        && read_u32(block, checksum_at) == vhdx_crc32c(block, Some(checksum_at))
}

// ---------------------------------------------------------------------------------------------
// VDI
// ---------------------------------------------------------------------------------------------

/// A VirtualBox disk image: a pre-header, a header and a block map.
struct Vdi {
    size: u64,
    /// A fixed image has no map; its bytes follow the header.
    fixed_at: Option<u64>,
    dynamic: Option<VdiDynamic>,
}

struct VdiDynamic {
    block: u64,
    /// Where the first cluster lives: the map's entries are counted from here.
    data_at: u64,
    /// A cluster number per block, or one of the two sentinels.
    map: Vec<u32>,
}

/// Block map entries at or above this mark are not offsets: this one means zeroed and the next
/// means free. Both read as zeros.
const VDI_UNALLOCATED: u32 = 0xFFFF_FFFE;

impl Vdi {
    fn open(file: &mut File, length: u64) -> Result<Self> {
        let head = read_at(file, 0, 0x190, length)?;
        // The signature sits at 0x40, after the 64-byte text header VirtualBox writes for eyes.
        let labelled = head.len() >= 0x44 && head[0x40..0x44] == [0x7F, 0x10, 0xDA, 0xBE];
        if !labelled {
            return Err(Error::Damaged(
                "this is not a VDI: its signature is missing".to_string(),
            ));
        }
        let version = read_u32(&head, 0x44);
        if !(0x0001_0000..0x0002_0000).contains(&version) {
            return Err(Error::Unsupported(format!(
                "a VDI of header version {version:#x}"
            )));
        }

        let kind = read_u32(&head, 0x4c);
        let map_at = u64::from(read_u32(&head, 0x154));
        let data_at = u64::from(read_u32(&head, 0x158));
        let size = read_u64(&head, 0x170);
        let block = u64::from(read_u32(&head, 0x178));
        let extra = read_u32(&head, 0x17c);
        let blocks = u64::from(read_u32(&head, 0x180));

        if extra != 0 {
            return Err(Error::Unsupported(format!(
                "this VDI keeps {extra} extra bytes in front of every block, which this reader \
                 does not know how to step over"
            )));
        }
        if size == 0 || !size.is_multiple_of(SECTOR) {
            return Err(Error::Damaged(format!(
                "the VDI header says the disk is {size} bytes"
            )));
        }
        // VirtualBox allocates in one-megabyte clusters and the map's entries are cluster numbers,
        // so a block size anything else would put every entry at the wrong place.
        if block != 1 << 20 {
            return Err(Error::Unsupported(format!(
                "a VDI with {block}-byte blocks: its map entries are counted in one-megabyte \
                 clusters"
            )));
        }

        match kind {
            // A normal image grows as it is written; a fixed one is laid out in full.
            1 | 3 | 4 => {
                if blocks == 0 || blocks > TABLE_LIMIT {
                    return Err(Error::Damaged(format!(
                        "the VDI block map claims {blocks} blocks"
                    )));
                }
                if map_at.saturating_add(blocks * 4) > length {
                    return Err(Error::Damaged(
                        "the VDI block map runs past the end of the file".to_string(),
                    ));
                }
                let bytes = read_at(file, map_at, (blocks * 4) as usize, length)?;
                let map = bytes
                    .as_chunks::<4>()
                    .0
                    .iter()
                    .map(|word| u32::from_le_bytes(*word))
                    .collect();
                Ok(Self {
                    size,
                    fixed_at: None,
                    dynamic: Some(VdiDynamic {
                        block,
                        data_at,
                        map,
                    }),
                })
            }
            2 => {
                if data_at.saturating_add(size) > length {
                    return Err(Error::Damaged(format!(
                        "the VDI says its data starts at {data_at}, but {size} bytes do not fit in a \
                         {length}-byte file"
                    )));
                }
                Ok(Self {
                    size,
                    fixed_at: Some(data_at),
                    dynamic: None,
                })
            }
            other => Err(Error::Damaged(format!("the VDI image type {other}"))),
        }
    }

    fn read_at(
        &mut self,
        file: &mut File,
        _length: u64,
        offset: u64,
        out: &mut [u8],
    ) -> Result<usize> {
        if let Some(data_at) = self.fixed_at {
            file.seek(SeekFrom::Start(data_at + offset))?;
            file.read_exact(out)?;
            return Ok(out.len());
        }
        let dynamic = self
            .dynamic
            .as_mut()
            .expect("one of the two layouts is always present");
        let block = dynamic.block;
        let data_at = dynamic.data_at;

        let mut written = 0usize;
        while written < out.len() {
            let at = offset + written as u64;
            let index = usize::try_from(at / block).expect("bounded");
            let in_block = at % block;
            let count = usize::try_from((block - in_block).min((out.len() - written) as u64))
                .expect("bounded");

            let entry = dynamic.map.get(index).copied().unwrap_or(VDI_UNALLOCATED);
            if entry >= VDI_UNALLOCATED {
                out[written..written + count].fill(0);
            } else {
                // The map holds a cluster number, not a file offset: the clusters start where the
                // header says the data area does.
                let at = data_at + u64::from(entry) * block + in_block;
                file.seek(SeekFrom::Start(at))?;
                file.read_exact(&mut out[written..written + count])?;
            }
            written += count;
        }
        Ok(written)
    }
}

// ---------------------------------------------------------------------------------------------
// QCOW2
// ---------------------------------------------------------------------------------------------

/// A QCOW2 image: a first-level table pointing at second-level tables, which point at clusters.
struct Qcow {
    size: u64,
    cluster: u64,
    /// Clusters one level-1 entry covers, which is also the level-2 table's entry count.
    per_table: u64,
    l1: Vec<u64>,
    /// The second-level table read last, because every cluster read walks one entry of it.
    cache: Option<QcowTable>,
    /// The compressed cluster read last: a zlib stream cannot be entered midway.
    packed: Option<(u64, Vec<u8>)>,
}

struct QcowTable {
    index: u64,
    entries: Vec<u64>,
}

/// A level-1 or level-2 entry's walk: the low nine bits are flags, the rest is a cluster number.
const QCOW_OFFSET: u64 = 0x00FF_FFFF_FFFF_FE00;
/// The level-2 flag saying the cluster reads as zeros without occupying space.
const QCOW_ZERO: u64 = 1 << 56;
/// The level-2 flag saying the cluster is a compressed stream.
const QCOW_COMPRESSED: u64 = 1 << 62;

impl Qcow {
    fn open(file: &mut File, length: u64) -> Result<Self> {
        let head = read_at(file, 0, 128, length)?;
        if !head.starts_with(b"QFI\xFB") {
            return Err(Error::Damaged("this is not a QCOW2 image".to_string()));
        }
        // Every number in a QCOW2 header and its tables is big endian.
        let version = read_u32_be(&head, 4);
        if version != 2 && version != 3 {
            return Err(Error::Unsupported(format!(
                "a QCOW2 image of version {version}"
            )));
        }

        let backing = read_u64_be(&head, 0x08);
        let backing_size = u64::from(read_u32_be(&head, 0x10));
        let bits = read_u32_be(&head, 0x14);
        let size = read_u64_be(&head, 0x18);
        let crypt = read_u32_be(&head, 0x20);
        let l1_size = u64::from(read_u32_be(&head, 0x24));
        let l1_at = read_u64_be(&head, 0x28);

        if backing != 0 || backing_size != 0 {
            return Err(Error::Unsupported(
                "this QCOW2 image is a snapshot of a backing file: its bytes are the difference \
                 from another file, which this reader does not follow"
                    .to_string(),
            ));
        }
        if crypt != 0 {
            return Err(Error::Unsupported(
                "this QCOW2 image is encrypted".to_string(),
            ));
        }
        if !(9..=21).contains(&bits) {
            return Err(Error::Damaged(format!("the QCOW2 cluster size is 2^{bits}")));
        }
        if size == 0 || !size.is_multiple_of(SECTOR) {
            return Err(Error::Damaged(format!(
                "the QCOW2 header says the disk is {size} bytes"
            )));
        }
        if l1_size == 0 || l1_size > TABLE_LIMIT {
            return Err(Error::Damaged(format!(
                "the QCOW2 level-1 table claims {l1_size} entries"
            )));
        }
        if l1_at.saturating_add(l1_size * 8) > length {
            return Err(Error::Damaged(
                "the QCOW2 level-1 table runs past the end of the file".to_string(),
            ));
        }

        let cluster = 1u64 << bits;
        let per_table = cluster / 8;
        let needed = size.div_ceil(cluster).div_ceil(per_table);
        if needed > l1_size {
            return Err(Error::Damaged(format!(
                "a {size}-byte disk needs {needed} level-1 entries, but the header has {l1_size}"
            )));
        }

        let bytes = read_at(file, l1_at, (l1_size * 8) as usize, length)?;
        let l1 = bytes
            .as_chunks::<8>()
            .0
            .iter()
            .map(|word| u64::from_be_bytes(*word))
            .collect();

        Ok(Self {
            size,
            cluster,
            per_table,
            l1,
            cache: None,
            packed: None,
        })
    }

    fn read_at(
        &mut self,
        file: &mut File,
        length: u64,
        offset: u64,
        out: &mut [u8],
    ) -> Result<usize> {
        let mut written = 0usize;
        while written < out.len() {
            let at = offset + written as u64;
            let cluster_index = at / self.cluster;
            let in_cluster = at % self.cluster;
            let count =
                usize::try_from((self.cluster - in_cluster).min((out.len() - written) as u64))
                    .expect("bounded");
            let l1_index = cluster_index / self.per_table;
            let l2_index = cluster_index % self.per_table;

            let Some(&l1) = self.l1.get(usize::try_from(l1_index).expect("bounded")) else {
                return Err(Error::Damaged(format!(
                    "the QCOW2 level-1 table has no entry for the offset {at}"
                )));
            };
            if l1 == 0 {
                out[written..written + count].fill(0);
                written += count;
                continue;
            }

            let entry = {
                let entries = self.table(file, length, l1_index, l1 & QCOW_OFFSET)?;
                entries[usize::try_from(l2_index).expect("bounded")]
            };

            if entry == 0 || entry & QCOW_ZERO != 0 {
                out[written..written + count].fill(0);
            } else if entry & QCOW_COMPRESSED != 0 {
                let data = self.unpacked(file, length, entry)?;
                let from = usize::try_from(in_cluster).expect("bounded");
                if from >= data.len() {
                    return Err(Error::Damaged(format!(
                        "a QCOW2 compressed cluster holds {} bytes, less than its {in_cluster}-byte \
                         offset",
                        data.len()
                    )));
                }
                let take = count.min(data.len() - from);
                out[written..written + take].copy_from_slice(&data[from..from + take]);
                if take < count {
                    out[written + take..written + count].fill(0);
                }
            } else {
                file.seek(SeekFrom::Start((entry & QCOW_OFFSET) + in_cluster))?;
                file.read_exact(&mut out[written..written + count])?;
            }
            written += count;
        }
        Ok(written)
    }

    /// The level-2 table under one level-1 entry, read at most once per table.
    fn table(&mut self, file: &mut File, length: u64, index: u64, at: u64) -> Result<&[u64]> {
        if self
            .cache
            .as_ref()
            .is_some_and(|cache| cache.index == index)
        {
            return Ok(&self
                .cache
                .as_ref()
                .expect("the table is cached")
                .entries);
        }
        let bytes = read_at(file, at, self.cluster as usize, length)?;
        let entries = bytes
            .as_chunks::<8>()
            .0
            .iter()
            .map(|word| u64::from_be_bytes(*word))
            .collect::<Vec<u64>>();
        self.cache = Some(QcowTable { index, entries });
        Ok(&self.cache.as_ref().expect("the table was just cached").entries)
    }

    /// A compressed cluster, inflated in full and kept for the next read inside it.
    fn unpacked(&mut self, file: &mut File, length: u64, entry: u64) -> Result<&[u8]> {
        if self
            .packed
            .as_ref()
            .is_some_and(|(cached, _)| *cached == entry)
        {
            return Ok(&self.packed.as_ref().expect("the cluster is cached").1);
        }

        let at = entry & QCOW_OFFSET;
        let head = read_at(file, at, 2, length)?;
        let sectors = u64::from(u16::from_be_bytes([head[0], head[1]]));
        if sectors == 0 || sectors * SECTOR > CHUNK_LIMIT {
            return Err(Error::Damaged(format!(
                "a QCOW2 compressed cluster occupies {sectors} sectors"
            )));
        }
        let payload = read_at(file, at + 2, (sectors * SECTOR) as usize, length)?;
        let mut data = Vec::new();
        let mut decoder = flate2::read::ZlibDecoder::new(payload.as_slice());
        decoder.read_to_end(&mut data).map_err(|error| {
            Error::Damaged(format!(
                "a compressed QCOW2 cluster does not inflate: {error}"
            ))
        })?;
        data.truncate(usize::try_from(self.cluster).expect("bounded"));

        self.packed = Some((entry, data));
        Ok(&self.packed.as_ref().expect("the cluster was just cached").1)
    }
}

// ---------------------------------------------------------------------------------------------
// VMDK
// ---------------------------------------------------------------------------------------------

/// A sparse VMDK: a grain directory whose entries point at grain tables.
struct Vmdk {
    size: u64,
    /// Grain size in bytes.
    grain: u64,
    /// Grains per grain table.
    gtes: u64,
    directory: Vec<u32>,
    /// Whether each grain is a zlib stream of its own.
    compressed: bool,
    cache: Option<VmdkTable>,
    packed: Option<(u64, Vec<u8>)>,
}

struct VmdkTable {
    index: u64,
    entries: Vec<u32>,
}

impl Vmdk {
    fn open(file: &mut File, length: u64) -> Result<Self> {
        let head = read_at(file, 0, 512, length)?;
        if !head.starts_with(b"KDMV") {
            return Err(Error::Damaged(
                "this is not a sparse VMDK: its header does not start with KDMV".to_string(),
            ));
        }
        let version = read_u32(&head, 4);
        if !(1..=3).contains(&version) {
            return Err(Error::Unsupported(format!("a VMDK of version {version}")));
        }

        let capacity = read_u64(&head, 12);
        let grain = read_u64(&head, 20);
        let gtes = u64::from(read_u32(&head, 44));
        let redundant = u64::from(read_u32(&head, 48));
        let directory_at = read_u64(&head, 56);
        let compressed = read_u16(&head, 77) == 1;

        if capacity == 0 {
            return Err(Error::Damaged("the VMDK has no capacity".to_string()));
        }
        if grain == 0 || gtes == 0 {
            return Err(Error::Damaged("the VMDK has no grain size".to_string()));
        }
        let size = capacity.checked_mul(SECTOR).ok_or_else(|| {
            Error::Damaged("the VMDK capacity overflows a 64-bit size".to_string())
        })?;
        let grain_bytes = grain.checked_mul(SECTOR).ok_or_else(|| {
            Error::Damaged("the VMDK grain size overflows a 64-bit size".to_string())
        })?;
        if grain_bytes > CHUNK_LIMIT {
            return Err(Error::Damaged(format!(
                "the VMDK grain is {grain_bytes} bytes"
            )));
        }

        // A sparse extent names its grain directory in sectors; the redundant copy is the fallback.
        let at = if directory_at != 0 {
            directory_at
        } else if redundant != 0 {
            redundant
        } else {
            return Err(Error::Damaged(
                "the sparse VMDK has no grain directory".to_string(),
            ));
        };
        let covered = grain * gtes;
        let entries = capacity.div_ceil(covered);
        if entries == 0 || entries > TABLE_LIMIT {
            return Err(Error::Damaged(format!(
                "the VMDK grain directory needs {entries} entries"
            )));
        }
        if at.saturating_mul(SECTOR).saturating_add(entries * 4) > length {
            return Err(Error::Damaged(
                "the VMDK grain directory runs past the end of the file".to_string(),
            ));
        }
        let bytes = read_at(file, at * SECTOR, (entries * 4) as usize, length)?;
        let directory = bytes
            .as_chunks::<4>()
            .0
            .iter()
            .map(|word| u32::from_le_bytes(*word))
            .collect();

        Ok(Self {
            size,
            grain: grain_bytes,
            gtes,
            directory,
            compressed,
            cache: None,
            packed: None,
        })
    }

    fn read_at(
        &mut self,
        file: &mut File,
        length: u64,
        offset: u64,
        out: &mut [u8],
    ) -> Result<usize> {
        let mut written = 0usize;
        while written < out.len() {
            let at = offset + written as u64;
            let grain_index = at / self.grain;
            let in_grain = at % self.grain;
            let count = usize::try_from((self.grain - in_grain).min((out.len() - written) as u64))
                .expect("bounded");

            let directory_index = grain_index / self.gtes;
            let table_index = grain_index % self.gtes;
            let Some(&entry) = self
                .directory
                .get(usize::try_from(directory_index).expect("bounded"))
            else {
                return Err(Error::Damaged(format!(
                    "the VMDK grain directory has no entry for the offset {at}"
                )));
            };
            // Zero means the grain was never written; one marks a grain that is all zeros.
            if entry <= 1 {
                out[written..written + count].fill(0);
                written += count;
                continue;
            }

            let grain = {
                let table =
                    self.table(file, length, directory_index, u64::from(entry) * SECTOR)?;
                table[usize::try_from(table_index).expect("bounded")]
            };
            if grain <= 1 {
                out[written..written + count].fill(0);
                written += count;
                continue;
            }

            if self.compressed {
                let data = self.unpacked(file, length, grain)?;
                let from = usize::try_from(in_grain).expect("bounded");
                if from >= data.len() {
                    return Err(Error::Damaged(format!(
                        "a compressed VMDK grain holds {} bytes, less than its {in_grain}-byte \
                         offset",
                        data.len()
                    )));
                }
                let take = count.min(data.len() - from);
                out[written..written + take].copy_from_slice(&data[from..from + take]);
                if take < count {
                    out[written + take..written + count].fill(0);
                }
            } else {
                file.seek(SeekFrom::Start(u64::from(grain) * SECTOR + in_grain))?;
                file.read_exact(&mut out[written..written + count])?;
            }
            written += count;
        }
        Ok(written)
    }

    fn table(&mut self, file: &mut File, length: u64, index: u64, at: u64) -> Result<&[u32]> {
        if self
            .cache
            .as_ref()
            .is_some_and(|cache| cache.index == index)
        {
            return Ok(&self
                .cache
                .as_ref()
                .expect("the table is cached")
                .entries);
        }
        let bytes = read_at(file, at, (self.gtes * 4) as usize, length)?;
        let entries = bytes
            .as_chunks::<4>()
            .0
            .iter()
            .map(|word| u32::from_le_bytes(*word))
            .collect::<Vec<u32>>();
        self.cache = Some(VmdkTable { index, entries });
        Ok(&self.cache.as_ref().expect("the table was just cached").entries)
    }

    /// One compressed grain, inflated in full and kept for the next read inside it.
    fn unpacked(&mut self, file: &mut File, length: u64, grain: u32) -> Result<&[u8]> {
        if self
            .packed
            .as_ref()
            .is_some_and(|(cached, _)| *cached == u64::from(grain))
        {
            return Ok(&self.packed.as_ref().expect("the grain is cached").1);
        }

        // A compressed grain is a zlib stream with no length of its own, so the decoder is fed the
        // rest of the file through a limit and stops at the stream's own end marker. The limit is
        // the file's end, not a read of it: nothing is loaded that the decoder does not ask for.
        let at = u64::from(grain) * SECTOR;
        if at >= length {
            return Err(Error::Damaged(format!(
                "a compressed VMDK grain at {at} starts past the end of the file"
            )));
        }
        file.seek(SeekFrom::Start(at))?;
        let mut decoder = flate2::read::ZlibDecoder::new((&mut *file).take(length - at));
        let mut data = Vec::new();
        decoder.read_to_end(&mut data).map_err(|error| {
            Error::Damaged(format!(
                "a compressed VMDK grain does not inflate: {error}"
            ))
        })?;
        data.truncate(usize::try_from(self.grain).expect("bounded"));

        self.packed = Some((u64::from(grain), data));
        Ok(&self.packed.as_ref().expect("the grain was just cached").1)
    }
}

// ---------------------------------------------------------------------------------------------
// DMG
// ---------------------------------------------------------------------------------------------

/// A DMG: a trailer, a property list of `blkx` tables, and the chunks those tables describe.
struct Dmg {
    size: u64,
    /// Sorted by the image sector each chunk starts at.
    chunks: Vec<DmgChunk>,
    /// The chunk decompressed last, because a compressed chunk cannot be entered midway.
    packed: Option<(usize, Vec<u8>)>,
}

struct DmgChunk {
    /// The image offset the chunk starts at.
    start: u64,
    /// The number of image bytes the chunk decodes to.
    len: u64,
    /// How many bytes the chunk occupies in the file.
    stored: u64,
    kind: DmgKind,
    /// Where the chunk's bytes are in the file.
    file: u64,
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum DmgKind {
    Zero,
    Raw,
    Zlib,
    Bzip2,
    Xz,
}

impl Dmg {
    fn open(file: &mut File, length: u64) -> Result<Self> {
        if length < SECTOR {
            return Err(Error::Damaged("the file is too short to be a DMG".to_string()));
        }
        let trailer = read_at(file, length - SECTOR, SECTOR as usize, length)?;
        if !trailer.starts_with(b"koly") {
            return Err(Error::Damaged(
                "this is not a DMG: it does not end with a koly trailer".to_string(),
            ));
        }

        // The trailer is big endian throughout, like every structure a DMG carries.
        let fork = read_u64_be(&trailer, 0x18);
        let fork_length = read_u64_be(&trailer, 0x20);
        let xml_at = read_u64_be(&trailer, 0xd8);
        let xml_len = read_u64_be(&trailer, 0xe0);
        let sectors = read_u64_be(&trailer, 0x1f0);

        if fork.saturating_add(fork_length) > length {
            return Err(Error::Damaged(format!(
                "the DMG says its data fork is {fork_length} bytes at {fork}, which the file cannot \
                 hold"
            )));
        }
        if xml_at == 0 || xml_len == 0 {
            return Err(Error::Unsupported(
                "this DMG keeps its chunk table in a resource fork, which this reader does not \
                 decode"
                    .to_string(),
            ));
        }
        if xml_len > XML_LIMIT || xml_at.saturating_add(xml_len) > length {
            return Err(Error::Damaged(format!(
                "the DMG property list is {xml_len} bytes at {xml_at}, which the file cannot hold"
            )));
        }

        let xml = read_at(file, xml_at, xml_len as usize, length)?;
        let mut chunks = Vec::new();

        for table in blkx_tables(&xml)? {
            let (data_start, runs) = parse_blkx(&table)?;
            // The run's offset is counted from the data fork's own start, which the table names.
            let base = fork.saturating_add(data_start);
            for run in runs {
                let file_at = base.saturating_add(run.offset);
                if run.kind != DmgKind::Zero && file_at.saturating_add(run.len) > length {
                    return Err(Error::Damaged(format!(
                        "a DMG chunk at {file_at} needs {} bytes, past the end of the file",
                        run.len
                    )));
                }
                if run.kind == DmgKind::Raw && run.len < run.length {
                    return Err(Error::Damaged(format!(
                        "a raw DMG chunk covers {} bytes of the image but holds only {}",
                        run.length, run.len
                    )));
                }

                let start = run.sector.saturating_mul(SECTOR);
                if run.length == 0 {
                    continue;
                }
                chunks.push(DmgChunk {
                    start,
                    len: run.length,
                    stored: run.len,
                    kind: run.kind,
                    file: file_at,
                });
            }
        }
        if chunks.is_empty() {
            return Err(Error::Damaged(
                "the DMG property list has no chunk table".to_string(),
            ));
        }
        // The runs arrive in the order they were written, which is usually but not always sector
        // order. Sorting first is what makes the overlap check below exhaustive.
        chunks.sort_by_key(|chunk| chunk.start);
        for pair in chunks.windows(2) {
            if pair[1].start < pair[0].start + pair[0].len {
                // Two chunks over the same sectors cannot both be right, and one of them would
                // silently shadow the other.
                return Err(Error::Damaged(format!(
                    "the DMG chunk table covers the sector {} twice",
                    pair[1].start / SECTOR
                )));
            }
        }

        let covered = chunks
            .iter()
            .map(|chunk| chunk.start + chunk.len)
            .max()
            .unwrap_or(0);
        let size = (sectors.saturating_mul(SECTOR)).max(covered);
        if size == 0 {
            return Err(Error::Damaged("the DMG describes an empty disk".to_string()));
        }

        Ok(Self {
            size,
            chunks,
            packed: None,
        })
    }

    fn read_at(
        &mut self,
        file: &mut File,
        length: u64,
        offset: u64,
        out: &mut [u8],
    ) -> Result<usize> {
        let mut written = 0usize;
        while written < out.len() {
            let at = offset + written as u64;
            // The comparison is "does this chunk come before the range, after it, or hold it".
            let index = match self.chunks.binary_search_by(|chunk| {
                if at < chunk.start {
                    std::cmp::Ordering::Greater
                } else if at >= chunk.start + chunk.len {
                    std::cmp::Ordering::Less
                } else {
                    std::cmp::Ordering::Equal
                }
            }) {
                Ok(index) => index,
                // A sector no chunk covers is a hole, which a disk reads as zeros.
                Err(_) => {
                    let next = self
                        .chunks
                        .iter()
                        .find(|chunk| chunk.start > at)
                        .map(|chunk| chunk.start)
                        .unwrap_or(self.size);
                    let count = usize::try_from((next - at).min((out.len() - written) as u64))
                        .expect("bounded");
                    out[written..written + count].fill(0);
                    written += count;
                    continue;
                }
            };

            let chunk_start = self.chunks[index].start;
            let chunk_len = self.chunks[index].len;
            let chunk_file = self.chunks[index].file;
            let kind = self.chunks[index].kind;
            let from = at - chunk_start;
            let count = usize::try_from((chunk_len - from).min((out.len() - written) as u64))
                .expect("bounded");
            match kind {
                DmgKind::Zero => out[written..written + count].fill(0),
                DmgKind::Raw => {
                    file.seek(SeekFrom::Start(chunk_file + from))?;
                    file.read_exact(&mut out[written..written + count])?;
                }
                _ => {
                    self.unpacked(file, length, index)?;
                    let data = &self
                        .packed
                        .as_ref()
                        .expect("the compressed chunk was just cached")
                        .1;
                    let from = usize::try_from(from).expect("bounded");
                    if from >= data.len() {
                        return Err(Error::Damaged(format!(
                            "a DMG chunk holds {} bytes, less than its {from}-byte offset",
                            data.len()
                        )));
                    }
                    let take = count.min(data.len() - from);
                    out[written..written + take].copy_from_slice(&data[from..from + take]);
                    if take < count {
                        out[written + take..written + count].fill(0);
                    }
                }
            }
            written += count;
        }
        Ok(written)
    }

    /// One compressed chunk, decompressed in full and kept for the next read inside it.
    fn unpacked(&mut self, file: &mut File, length: u64, index: usize) -> Result<()> {
        if self
            .packed
            .as_ref()
            .is_some_and(|(cached, _)| *cached == index)
        {
            return Ok(());
        }

        let chunk = &self.chunks[index];
        if chunk.len > CHUNK_LIMIT {
            return Err(Error::Damaged(format!(
                "a DMG chunk claims {} bytes, more than this reader will decompress at once",
                chunk.len
            )));
        }

        let stored = usize::try_from(chunk.stored).map_err(|_| {
            Error::Damaged("a DMG chunk's compressed size does not fit this machine".to_string())
        })?;
        let payload = read_at(file, chunk.file, stored, length)?;
        let want = usize::try_from(chunk.len).expect("bounded");
        let mut data = Vec::with_capacity(want);

        match chunk.kind {
            DmgKind::Zlib => {
                let mut decoder = flate2::read::ZlibDecoder::new(payload.as_slice());
                decoder.read_to_end(&mut data).map_err(|error| {
                    Error::Damaged(format!("a zlib DMG chunk does not inflate: {error}"))
                })?;
            }
            DmgKind::Bzip2 => {
                let mut decoder = BzDecoder::new(payload.as_slice());
                decoder.read_to_end(&mut data).map_err(|error| {
                    Error::Damaged(format!("a bzip2 DMG chunk does not unpack: {error}"))
                })?;
            }
            DmgKind::Xz => {
                let mut decoder =
                    codec::xz::decoder(Box::new(Cursor::new(payload)), Some(chunk.len))?;
                decoder.read_to_end(&mut data).map_err(|error| {
                    Error::Damaged(format!("an xz DMG chunk does not unpack: {error}"))
                })?;
            }
            _ => {}
        }

        data.truncate(want);
        self.packed = Some((index, data));
        Ok(())
    }
}

/// One run of a `blkx` table, already resolved.
struct DmgRun {
    sector: u64,
    /// Bytes of the image the run covers.
    length: u64,
    kind: DmgKind,
    /// Where the run's bytes sit inside the data fork.
    offset: u64,
    /// How many bytes the run occupies in the file.
    len: u64,
}

/// Reads a `blkx` table: where its data starts in the fork, and its run list.
fn parse_blkx(table: &[u8]) -> Result<(u64, Vec<DmgRun>)> {
    // The header is 0xCC bytes: the run count sits just before the runs themselves.
    if table.len() < 0xCC {
        return Err(Error::Damaged(format!(
            "a DMG chunk table is {} bytes, shorter than its own header",
            table.len()
        )));
    }
    if &table[..4] != b"mish" {
        return Err(Error::Damaged(
            "a DMG chunk table does not start with its mish signature".to_string(),
        ));
    }
    let version = read_u32_be(table, 4);
    if version == 0 || version > 2 {
        return Err(Error::Damaged(format!(
            "a DMG chunk table of version {version}"
        )));
    }
    let data_start = read_u64_be(table, 0x18);

    let declared = u64::from(read_u32_be(table, 0x24));
    let counted = u64::from(read_u32_be(table, 0xC8));
    let wanted = if counted != 0 { counted } else { declared };
    if wanted == 0 || wanted > TABLE_LIMIT {
        return Err(Error::Damaged(format!(
            "a DMG chunk table claims {wanted} runs"
        )));
    }
    let count = wanted.min(((table.len() - 0xCC) / 40) as u64);

    let mut runs = Vec::with_capacity(count as usize);
    for index in 0..count as usize {
        let at = 0xCC + index * 40;
        let kind = read_u32_be(table, at);
        let sector = read_u64_be(table, at + 8);
        let sectors = read_u64_be(table, at + 16);
        let offset = read_u64_be(table, at + 24);
        let len = read_u64_be(table, at + 32);

        let kind = match kind {
            // The terminator, and the comment run some writers place before it.
            0xFFFF_FFFF | 0x7FFF_FFFE => break,
            0x0000_0000 | 0x0000_0002 | 0x7FFF_FFFF => DmgKind::Zero,
            0x0000_0001 => DmgKind::Raw,
            0x8000_0005 => DmgKind::Zlib,
            0x8000_0006 => DmgKind::Bzip2,
            0x8000_0008 => DmgKind::Xz,
            // 7-Zip names this id LZFSE, Apple's own compressor; no library here implements it, and
            // treating its bytes as data would corrupt the image.
            0x8000_0007 => {
                return Err(Error::Unsupported(
                    "a DMG chunk compressed with LZFSE, which no library here implements".to_string(),
                ))
            }
            0x8000_0004 => {
                return Err(Error::Unsupported(
                    "a DMG chunk compressed with Apple's ADC, which no library here implements"
                        .to_string(),
                ))
            }
            other => {
                return Err(Error::Unsupported(format!(
                    "a DMG chunk of type {other:#010x}"
                )))
            }
        };

        runs.push(DmgRun {
            sector,
            length: sectors.saturating_mul(SECTOR),
            kind,
            offset,
            len,
        });
    }
    Ok((data_start, runs))
}

/// Every `blkx` payload in a DMG's property list, base64-decoded.
///
/// The property list is machine-written and this reader only needs the payload of each `blkx`
/// dictionary, so the document is scanned rather than parsed: a general XML parser would have to
/// model a tree whose only consumer is the chunk table. The payload of a `blkx` dictionary is a
/// `<data>` element (a `<string>` in hand-written files), so both are accepted.
fn blkx_tables(xml: &[u8]) -> Result<Vec<Vec<u8>>> {
    const KEY: &[u8] = b"<key>blkx</key>";
    const DATA_OPEN: &[u8] = b"<data>";
    const DATA_CLOSE: &[u8] = b"</data>";
    const STRING_OPEN: &[u8] = b"<string>";
    const STRING_CLOSE: &[u8] = b"</string>";
    const ARRAY_CLOSE: &[u8] = b"</array>";

    let Some(key) = find(xml, KEY) else {
        return Err(Error::Damaged(
            "the DMG property list names no chunk table".to_string(),
        ));
    };
    let mut at = key + KEY.len();
    // A `blkx` key is followed by one array, and every dictionary in it is a chunk table.
    let end = find(&xml[at..], ARRAY_CLOSE).map_or(xml.len(), |close| at + close);

    let mut tables = Vec::new();
    while at < end {
        let data = find(&xml[at..end], DATA_OPEN);
        let string = find(&xml[at..end], STRING_OPEN);
        let (open, close_tag) = match (data, string) {
            (Some(data), Some(string)) if string < data => (at + string, STRING_CLOSE),
            (Some(data), _) => (at + data, DATA_CLOSE),
            (None, Some(string)) => (at + string, STRING_CLOSE),
            (None, None) => break,
        };
        let start = open + DATA_OPEN.len();
        let Some(close) = find(&xml[start..end], close_tag) else {
            break;
        };
        let bytes = base64(&xml[start..start + close]).ok_or_else(|| {
            Error::Damaged("a DMG chunk table is not valid base64".to_string())
        })?;
        at = start + close + close_tag.len();
        if bytes.len() > 0xCC {
            tables.push(bytes);
        }
    }

    if tables.is_empty() {
        return Err(Error::Damaged(
            "the DMG property list holds no chunk tables".to_string(),
        ));
    }
    Ok(tables)
}

/// The first place `needle` is in `haystack`.
fn find(haystack: &[u8], needle: &[u8]) -> Option<usize> {
    if needle.is_empty() || haystack.len() < needle.len() {
        return None;
    }
    haystack
        .windows(needle.len())
        .position(|window| window == needle)
}

/// Standard base64, ignoring anything that is not a digit of it.
fn base64(text: &[u8]) -> Option<Vec<u8>> {
    let mut out = Vec::with_capacity(text.len() / 4 * 3);
    let mut accumulator = 0u32;
    let mut bits = 0u32;

    for byte in text {
        let value = match byte {
            b'A'..=b'Z' => u32::from(byte - b'A'),
            b'a'..=b'z' => u32::from(byte - b'a') + 26,
            b'0'..=b'9' => u32::from(byte - b'0') + 52,
            b'+' => 62,
            b'/' => 63,
            b'=' => break,
            _ => continue,
        };
        accumulator = (accumulator << 6) | value;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            out.push((accumulator >> bits) as u8);
            accumulator &= (1 << bits) - 1;
        }
    }
    Some(out)
}

// ---------------------------------------------------------------------------------------------
// Small readers
// ---------------------------------------------------------------------------------------------

/// Reads exactly `len` bytes at `offset`, or says where the file ran out.
fn read_at(file: &mut File, offset: u64, len: usize, length: u64) -> Result<Vec<u8>> {
    if offset.saturating_add(len as u64) > length {
        return Err(Error::Damaged(format!(
            "the image ends at {length} bytes, before the {len} bytes it points at ({offset})"
        )));
    }
    let mut buffer = vec![0u8; len];
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(&mut buffer)?;
    Ok(buffer)
}

/// Reads exactly `out.len()` bytes at `offset` into `out`, or says where the file ran out.
fn read_slice_at(file: &mut File, offset: u64, out: &mut [u8], length: u64) -> Result<()> {
    let end = offset
        .checked_add(out.len() as u64)
        .ok_or_else(|| Error::Damaged(format!("the image offset {offset} overflows")))?;
    if end > length {
        return Err(Error::Damaged(format!(
            "the image ends at {length} bytes, before the {} bytes it points at ({offset})",
            out.len()
        )));
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(out)?;
    Ok(())
}

fn read_u16(bytes: &[u8], offset: usize) -> u16 {
    let slice = &bytes[offset..offset + 2];
    u16::from_le_bytes([slice[0], slice[1]])
}

fn read_u32(bytes: &[u8], offset: usize) -> u32 {
    let slice = &bytes[offset..offset + 4];
    u32::from_le_bytes([slice[0], slice[1], slice[2], slice[3]])
}

fn read_u32_be(bytes: &[u8], offset: usize) -> u32 {
    let slice = &bytes[offset..offset + 4];
    u32::from_be_bytes([slice[0], slice[1], slice[2], slice[3]])
}

fn read_u64(bytes: &[u8], offset: usize) -> u64 {
    let slice = &bytes[offset..offset + 8];
    u64::from_le_bytes(slice.try_into().expect("eight bytes"))
}

fn read_u64_be(bytes: &[u8], offset: usize) -> u64 {
    let slice = &bytes[offset..offset + 8];
    u64::from_be_bytes(slice.try_into().expect("eight bytes"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn base64_reads_a_known_string() {
        assert_eq!(base64(b"bWlzaA=="), Some(b"mish".to_vec()));
        assert_eq!(base64(b" bWlz\naA== "), Some(b"mish".to_vec()));
    }

    #[test]
    fn a_vhd_footer_checksum_is_a_one_complement_sum() {
        let mut footer = [0u8; 512];
        footer[..8].copy_from_slice(b"conectix");

        // The sum is over the footer's *bytes*, with its own four-byte field counted as zero.
        let mut sum = 0u32;
        for (index, byte) in footer.iter().enumerate() {
            if (64..68).contains(&index) {
                continue;
            }
            sum = sum.wrapping_add(u32::from(*byte));
        }
        footer[64..68].copy_from_slice(&(!sum).to_be_bytes());
        assert!(check_footer(&footer).is_ok());

        footer[64] ^= 0xFF;
        assert!(check_footer(&footer).is_err());
    }
}
