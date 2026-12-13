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
    if head.starts_with(b"KDMV") {
        return Ok((Format::Vmdk, Image::Vmdk(Vmdk::open(file, length)?)));
    }
    if head.len() > 0x40
        && (head[0x40..].starts_with(b"<<< Oracle VM VirtualBox Disk Image >>>")
            || head[0x40..].starts_with(&[0x7F, 0x10, 0xDA, 0xBE]))
    {
        return Ok((Format::Vdi, Image::Vdi(Vdi::open(file, length)?)));
    }
    if head.starts_with(b"# Disk DescriptorFile") || head.starts_with(b"# disk DescriptorFile") {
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
        "this file is not a disk image this reader knows: it carries no VHD, VDI, QCOW2, VMDK or \
         DMG header"
            .to_string(),
    ))
}

/// How an image's bytes are found.
enum Image {
    /// The file's bytes are the disk's, from `base`.
    Raw { base: u64, size: u64 },
    Vhd(Vhd),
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

            let bitmap = dynamic.bitmap_of(file, length, index, entry)?;
            let present = (0..count).all(|sector| {
                let bit = sector_in_block + sector;
                bitmap
                    .get(bit / 8)
                    .is_some_and(|byte| byte & (0x80 >> (bit % 8)) != 0)
            });
            if present {
                let at = u64::from(entry) * SECTOR + dynamic.bitmap_len() + in_block;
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
                    let at =
                        u64::from(entry) * SECTOR + dynamic.bitmap_len() + (bit as u64) * SECTOR;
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
    ) -> Result<Vec<u8>> {
        if let Some((cached, bitmap)) = &self.bitmap {
            if *cached == index {
                return Ok(bitmap.clone());
            }
        }
        let len = usize::try_from(self.bitmap_len()).expect("bounded");
        let bitmap = read_at(file, u64::from(entry) * SECTOR, len, length)?;
        self.bitmap = Some((index, bitmap.clone()));
        Ok(bitmap)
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

            let entries = self.table(file, length, l1_index, l1 & QCOW_OFFSET)?;
            let entry = entries[usize::try_from(l2_index).expect("bounded")];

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
    fn table(&mut self, file: &mut File, length: u64, index: u64, at: u64) -> Result<Vec<u64>> {
        if let Some(cache) = &self.cache {
            if cache.index == index {
                return Ok(cache.entries.clone());
            }
        }
        let bytes = read_at(file, at, self.cluster as usize, length)?;
        let entries = bytes
            .as_chunks::<8>()
            .0
            .iter()
            .map(|word| u64::from_be_bytes(*word))
            .collect::<Vec<u64>>();
        self.cache = Some(QcowTable {
            index,
            entries: entries.clone(),
        });
        Ok(entries)
    }

    /// A compressed cluster, inflated in full and kept for the next read inside it.
    fn unpacked(&mut self, file: &mut File, length: u64, entry: u64) -> Result<Vec<u8>> {
        if let Some((cached, data)) = &self.packed {
            if *cached == entry {
                return Ok(data.clone());
            }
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

        self.packed = Some((entry, data.clone()));
        Ok(data)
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

            let table = self.table(file, length, directory_index, u64::from(entry) * SECTOR)?;
            let grain = table[usize::try_from(table_index).expect("bounded")];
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

    fn table(&mut self, file: &mut File, length: u64, index: u64, at: u64) -> Result<Vec<u32>> {
        if let Some(cache) = &self.cache {
            if cache.index == index {
                return Ok(cache.entries.clone());
            }
        }
        let bytes = read_at(file, at, (self.gtes * 4) as usize, length)?;
        let entries = bytes
            .as_chunks::<4>()
            .0
            .iter()
            .map(|word| u32::from_le_bytes(*word))
            .collect::<Vec<u32>>();
        self.cache = Some(VmdkTable {
            index,
            entries: entries.clone(),
        });
        Ok(entries)
    }

    /// One compressed grain, inflated in full and kept for the next read inside it.
    fn unpacked(&mut self, file: &mut File, length: u64, grain: u32) -> Result<Vec<u8>> {
        if let Some((cached, data)) = &self.packed {
            if *cached == u64::from(grain) {
                return Ok(data.clone());
            }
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

        self.packed = Some((u64::from(grain), data.clone()));
        Ok(data)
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
    len: u64,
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

            let chunk = &self.chunks[index];
            let from = at - chunk.start;
            let count = usize::try_from((chunk.len - from).min((out.len() - written) as u64))
                .expect("bounded");
            match chunk.kind {
                DmgKind::Zero => out[written..written + count].fill(0),
                DmgKind::Raw => {
                    file.seek(SeekFrom::Start(chunk.file + from))?;
                    file.read_exact(&mut out[written..written + count])?;
                }
                _ => {
                    let data = self.unpacked(file, length, index)?;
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
    fn unpacked(&mut self, file: &mut File, length: u64, index: usize) -> Result<Vec<u8>> {
        if let Some((cached, data)) = &self.packed {
            if *cached == index {
                return Ok(data.clone());
            }
        }

        let chunk = &self.chunks[index];
        if chunk.len > CHUNK_LIMIT {
            return Err(Error::Damaged(format!(
                "a DMG chunk claims {} bytes, more than this reader will decompress at once",
                chunk.len
            )));
        }
        let payload = read_at(file, chunk.file, chunk.len as usize, length)?;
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
                let mut decoder = codec::xz::decoder(Box::new(Cursor::new(payload)), Some(chunk.len))?;
                decoder.read_to_end(&mut data).map_err(|error| {
                    Error::Damaged(format!("an xz DMG chunk does not unpack: {error}"))
                })?;
            }
            _ => {}
        }

        data.truncate(want);
        self.packed = Some((index, data.clone()));
        Ok(data)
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
