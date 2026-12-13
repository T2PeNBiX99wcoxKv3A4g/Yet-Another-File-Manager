//! UDF: a packet-written optical filesystem: descriptors, partitions and file entries.
//!
//! A UDF volume is a chain of descriptors rather than a tree: the volume recognition sequence at
//! byte 32768 names the revision, the anchor at logical block 256 points at the volume descriptor
//! sequence, and that sequence carries the partition and logical volume descriptors. The logical
//! volume descriptor in turn points at a file set descriptor, whose root directory ICB is where the
//! walk of the tree starts. Every step is a small fixed-layout structure validated by its tag id,
//! so opening an image is a handful of seeks and one recursive walk of the file identifier
//! descriptors.
//!
//! Two details differ from the ISO reader next to this one. Descriptors are as wide as the volume's
//! own logical block, which is 2048 on optical media but 512 or 1024 on a hard-disk image (mkudffs
//! writes those), so the block size is discovered from the anchor before anything else is read. And
//! a member's data can sit in three places: in allocation descriptors (one extent per 8-byte
//! entry), inside the file entry itself when the ICB tag says the data is there, or nowhere at all
//! when the extent is marked sparse.
//!
//! Plain images are read. Sparse and chained members, and UDF 2.50 metadata or virtual partitions,
//! are named as unsupported per member, so one odd file does not hide the rest of the disc. The
//! compression UDF 2.60 allows lives in an extended attribute this reader does not walk, so a
//! compressed member would be listed and handed back as the bytes on the disc, which is why the
//! format is only claimed for plain images. Names are the volume's d-characters, often written with
//! a compression id of 8 or 16 in front of the bytes; the code page the caller chose is used when
//! there is no compression id and the bytes are not UTF-8.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::Path;

use super::{Archive, Entry, Method, OpenOptions};
use crate::error::{Error, Result};
use crate::format::Format;

/// Where the volume recognition sequence begins, whatever the volume's block size is.
const VRS_OFFSET: u64 = 32 * 1024;
/// The anchor is at logical block 256 of the volume's own block size.
const ANCHOR_BLOCK: u64 = 256;
/// A directory is read whole, so it is given a bound the descriptor chain cannot talk its way out of.
const DIRECTORY_LIMIT: u64 = 64 << 20;
/// How deep the walk may nest before the volume is assumed to be looping on itself.
const DEPTH_LIMIT: usize = 64;

const TAG_PRIMARY_VOLUME: u16 = 1;
const TAG_ANCHOR: u16 = 2;
const TAG_PARTITION: u16 = 5;
const TAG_LOGICAL_VOLUME: u16 = 6;
const TAG_TERMINATING: u16 = 8;
const TAG_FILE_SET: u16 = 256;
const TAG_FILE_IDENTIFIER: u16 = 257;
const TAG_FILE_ENTRY: u16 = 261;
const TAG_EXTENDED_FILE_ENTRY: u16 = 266;

/// `ICB Tag.flags` low three bits: how the member's data is described. The widths follow from
/// this, so a reader that assumes one of them reads the others as garbage.
const ICB_AD_MASK: u16 = 0x0007;
const ICB_AD_SHORT: u16 = 0x0000;
const ICB_AD_LONG: u16 = 0x0001;
const ICB_AD_EXTENDED: u16 = 0x0002;
/// The member's bytes follow the file entry instead of being listed as extents.
const ICB_AD_EMBEDDED: u16 = 0x0003;

/// `file characteristics` on a file identifier descriptor.
const FID_DELETED: u8 = 0x04;
const FID_PARENT: u8 = 0x08;

/// `ICB Tag.file type` for the two kinds of entries that hold other entries.
const FILE_TYPE_DIRECTORY: u8 = 4;
const FILE_TYPE_STREAM_DIRECTORY: u8 = 13;

/// The block sizes a volume can plausibly use; the anchor has to be found before the volume says.
const BLOCK_SIZES: [u64; 4] = [512, 1024, 2048, 4096];

/// Opens an image: find the anchor, read the descriptors, walk the tree.
pub fn open(path: &Path, options: OpenOptions) -> Result<Box<dyn Archive>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    recognise(&mut file, length)?;

    let (block, anchor) = find_anchor(&mut file, length)?;
    let descriptors = Descriptors::read(&mut file, length, block, &anchor)?;

    let mut walker = Walker {
        file: &mut file,
        block,
        partitions: descriptors.partitions,
        codepage: options.codepage,
        entries: Vec::new(),
        members: Vec::new(),
    };
    let root = walker.file_set(&descriptors.file_set)?;
    walker.directory("", root, 0)?;
    let entries = walker.entries;
    let members = walker.members;

    Ok(Box::new(Udf {
        file,
        entries,
        members,
    }))
}

/// Reads the volume recognition sequence, which names the UDF revision in use.
fn recognise(file: &mut File, length: u64) -> Result<()> {
    if length < VRS_OFFSET + 7 {
        return Err(Error::Damaged(
            "the image is too short to hold a volume recognition sequence".to_string(),
        ));
    }
    // A volume structure descriptor starts with a structure type byte, then the identifier and a
    // version: `BEA01`, `NSR02` and `NSR03` are the three this reader accepts.
    let mut sequence = [0u8; 6];
    read_exact_at(file, VRS_OFFSET, &mut sequence)?;
    if !matches!(&sequence[1..], b"BEA01" | b"NSR02" | b"NSR03") {
        return Err(Error::Damaged(
            "the volume recognition sequence does not name a UDF revision".to_string(),
        ));
    }
    Ok(())
}

/// Finds the anchor descriptor, and with it the block size the volume addresses itself with.
///
/// A 2048-byte optical volume puts the anchor at byte 524288, while a hard-disk image written with
/// 512-byte blocks puts it at byte 131072; both are "logical block 256". The block size is settled
/// by requiring the volume descriptor sequence the anchor names to begin with a primary volume
/// descriptor, which is a check the wrong guess cannot pass.
fn find_anchor(file: &mut File, length: u64) -> Result<(u64, Vec<u8>)> {
    for block in BLOCK_SIZES {
        let mut candidates = vec![ANCHOR_BLOCK * block];
        // The second anchor sits 256 blocks from the end of the volume.
        let tail = (length / block).saturating_sub(ANCHOR_BLOCK) * block;
        if tail != candidates[0] {
            candidates.push(tail);
        }
        for offset in candidates {
            if offset + 32 > length {
                continue;
            }
            let mut head = [0u8; 32];
            read_exact_at(file, offset, &mut head)?;
            if u16_at(&head, 0) != TAG_ANCHOR {
                continue;
            }
            let mut anchor = vec![0u8; block as usize];
            read_exact_at(file, offset, &mut anchor)?;
            let sequence = u64::from(u32_at(&anchor, 20)) * block;
            let mut tag = [0u8; 32];
            if sequence + 32 <= length
                && read_exact_at(file, sequence, &mut tag).is_ok()
                && u16_at(&tag, 0) == TAG_PRIMARY_VOLUME
            {
                return Ok((block, anchor));
            }
        }
    }
    Err(Error::Damaged(
        "the image has no anchor volume descriptor pointer".to_string(),
    ))
}

/// The facts the descriptor sequence carries: where each partition starts, and where the file set is.
struct Descriptors {
    partitions: Vec<u64>,
    file_set: LongAd,
}

impl Descriptors {
    fn read(file: &mut File, length: u64, block: u64, anchor: &[u8]) -> Result<Descriptors> {
        let start = u64::from(u32_at(anchor, 20));
        let size = u64::from(u32_at(anchor, 16));
        let first = start.checked_mul(block).ok_or_else(|| {
            Error::Damaged("the anchor's descriptor sequence is not addressable".to_string())
        })?;
        let end = (first + size).min(length);
        if first + block > end {
            return Err(Error::Damaged(
                "the anchor points outside the image".to_string(),
            ));
        }

        // Partition numbers are only known once every descriptor has been seen, so the logical
        // volume descriptor's maps are resolved after the loop.
        let mut starts: Vec<(u16, u64)> = Vec::new();
        let mut logical = None;
        let mut at = first;
        while at + block <= end {
            let mut descriptor = vec![0u8; block as usize];
            read_exact_at(file, at, &mut descriptor)?;
            at += block;

            match u16_at(&descriptor, 0) {
                TAG_PARTITION => {
                    starts.push((u16_at(&descriptor, 22), u64::from(u32_at(&descriptor, 188))));
                }
                TAG_LOGICAL_VOLUME => logical = Some((descriptor, at - block)),
                TAG_TERMINATING => break,
                // A primary volume descriptor and an implementation use descriptor carry nothing
                // the walk needs, and an unknown id ends the sequence all the same.
                _ => {}
            }
        }

        let (logical, logical_at) = logical.ok_or_else(|| {
            Error::Damaged("the descriptor sequence has no logical volume descriptor".to_string())
        })?;

        let block_size = u64::from(u32_at(&logical, 212));
        if block_size < 512 || !block_size.is_power_of_two() {
            return Err(Error::Damaged(format!(
                "the volume claims a logical block size of {block_size} bytes"
            )));
        }

        let maps = u32_at(&logical, 268) as usize;
        let map_length = u32_at(&logical, 264) as usize;
        // The map table lives at the end of the descriptor and can reach past the block the
        // descriptor was read into, so it is read on its own.
        let mut table = Vec::new();
        if map_length > 0 {
            let map_at = logical_at + 440;
            let available = length.saturating_sub(map_at).min(map_length as u64);
            table.resize(available as usize, 0);
            read_exact_at(file, map_at, &mut table)?;
        }

        let mut partitions = Vec::with_capacity(maps);
        let mut offset = 0usize;
        for reference in 0..maps {
            let map_length = usize::from(*table.get(offset + 1).unwrap_or(&0));
            if map_length < 6 || offset + map_length > table.len() {
                return Err(Error::Damaged(
                    "a partition map runs past the map table".to_string(),
                ));
            }
            let map = &table[offset..offset + map_length];
            match map[0] {
                1 => {
                    let number = u16::from_le_bytes([map[4], map[5]]);
                    let first = starts
                        .iter()
                        .find(|(candidate, _)| *candidate == number)
                        .map(|(_, start)| *start)
                        .ok_or_else(|| {
                            Error::Damaged(format!(
                                "partition map {reference} names partition {number}, which is \
                                 missing"
                            ))
                        })?;
                    partitions.push(first);
                }
                // Type 2 covers the virtual allocation table, the sparable map and the UDF 2.50
                // metadata map: all of them add an indirection a plain image does not have.
                2 => {
                    return Err(Error::Unsupported(
                        "this volume uses a virtual, sparable or metadata partition, whose \
                         indirection this reader does not follow"
                            .to_string(),
                    ))
                }
                other => {
                    return Err(Error::Unsupported(format!(
                        "UDF partition map type {other}"
                    )))
                }
            }
            offset += map_length;
        }
        if partitions.is_empty() {
            return Err(Error::Damaged(
                "the logical volume descriptor has no partition maps".to_string(),
            ));
        }

        Ok(Descriptors {
            partitions,
            file_set: LongAd::parse(&logical[248..264]),
        })
    }
}

/// A 16-byte long allocation descriptor: an extent in a partition, and what it says it holds.
#[derive(Clone, Copy)]
struct LongAd {
    block: u32,
    partition: u16,
    /// `0` is recorded and allocated; anything else is sparse, chained or reserved.
    extent_type: u8,
}

impl LongAd {
    fn parse(bytes: &[u8]) -> LongAd {
        let raw = u32_at(bytes, 0);
        LongAd {
            block: u32_at(bytes, 4),
            partition: u16_at(bytes, 8),
            extent_type: (raw >> 30) as u8,
        }
    }
}

/// Where one member's bytes are, and how many there are.
struct Member {
    extents: Vec<Extent>,
    size: u64,
    embedded: Option<Vec<u8>>,
    unsupported: Option<String>,
}

#[derive(Clone, Copy)]
struct Extent {
    offset: u64,
    size: u64,
}

/// One allocation descriptor, whatever width its entry carries.
#[derive(Clone, Copy)]
struct Descriptor {
    /// `0` is recorded and allocated; `1` and `2` are sparse, and `3` continues the list elsewhere.
    kind: u8,
    length: u64,
    block: u32,
    /// `None` on a short descriptor, which lives in the same partition as its file entry.
    partition: Option<u16>,
}

/// One file entry, as the walk needs it before it becomes a row.
struct FileEntry {
    file_type: u8,
    size: u64,
    modified: Option<i64>,
    permissions: u32,
    descriptors: Vec<Descriptor>,
    /// Where the extended attributes end and the embedded data or descriptors begin.
    body: usize,
    embedded: bool,
}

impl FileEntry {
    fn parse(bytes: &[u8]) -> Result<FileEntry> {
        let tag = u16_at(bytes, 0);
        let (ea_length, ad_length, modified) = match tag {
            TAG_FILE_ENTRY => (168, 172, 84),
            TAG_EXTENDED_FILE_ENTRY => (208, 212, 92),
            other => {
                return Err(Error::Damaged(format!(
                    "a file entry has descriptor tag {other}"
                )))
            }
        };
        let ea = u32_at(bytes, ea_length) as usize;
        let ad = u32_at(bytes, ad_length) as usize;
        // The extents begin just past the allocation descriptor length field, after the extended
        // attributes that field's sibling counts.
        let body = ad_length + 4 + ea;
        if body > bytes.len() {
            return Err(Error::Damaged(
                "a file entry's extents begin past the entry".to_string(),
            ));
        }

        let ad_type = u16_at(bytes, 34) & ICB_AD_MASK;
        let width = match ad_type {
            ICB_AD_SHORT => 8,
            ICB_AD_LONG => 16,
            ICB_AD_EXTENDED => 20,
            ICB_AD_EMBEDDED => 0,
            other => {
                return Err(Error::Damaged(format!(
                    "a file entry describes its data with allocation descriptor type {other}"
                )))
            }
        };
        let embedded = width == 0;
        let mut descriptors = Vec::new();
        if !embedded {
            if !ad.is_multiple_of(width) || body + ad > bytes.len() {
                return Err(Error::Damaged(
                    "a file entry's allocation descriptors run past it".to_string(),
                ));
            }
            for entry in (body..body + ad).step_by(width) {
                let raw = u32_at(bytes, entry);
                // An extended descriptor keeps its address past the recorded and information
                // lengths; a long one puts it straight after the extent length.
                let address = if width == 20 { entry + 12 } else { entry + 4 };
                let partition = if width == 8 {
                    None
                } else {
                    Some(u16_at(bytes, address + 4))
                };
                descriptors.push(Descriptor {
                    kind: (raw >> 30) as u8,
                    length: u64::from(raw & 0x3fff_ffff),
                    block: u32_at(bytes, address),
                    partition,
                });
            }
        }

        Ok(FileEntry {
            file_type: bytes[27],
            size: u64_at(bytes, 56),
            modified: timestamp(&bytes[modified..modified + 12]),
            permissions: u32_at(bytes, 44),
            descriptors,
            body,
            embedded,
        })
    }

    fn is_directory(&self) -> bool {
        self.file_type == FILE_TYPE_DIRECTORY || self.file_type == FILE_TYPE_STREAM_DIRECTORY
    }
}

/// One file identifier descriptor: what a directory calls a child, and where that child lives.
struct FileId {
    characteristics: u8,
    icb: LongAd,
    name: Vec<u8>,
}

/// Parses one descriptor and returns it with how many bytes, padding included, it occupies.
fn parse_file_id(bytes: &[u8]) -> Result<Option<(FileId, usize)>> {
    if bytes.len() < 38 || u16_at(bytes, 0) != TAG_FILE_IDENTIFIER {
        return Ok(None);
    }
    let name = usize::from(bytes[19]);
    let implementation = usize::from(u16_at(bytes, 36));
    let total = 38 + implementation + name;
    if total > bytes.len() {
        return Err(Error::Damaged(
            "a file identifier descriptor runs past the directory".to_string(),
        ));
    }
    let id = FileId {
        characteristics: bytes[18],
        icb: LongAd::parse(&bytes[20..36]),
        name: bytes[38 + implementation..total].to_vec(),
    };
    Ok(Some((id, (total + 3) & !3)))
}

/// The walk: entries in the order the tree lists them, and where each member's bytes are.
struct Walker<'a> {
    file: &'a mut File,
    block: u64,
    partitions: Vec<u64>,
    codepage: Option<&'static encoding_rs::Encoding>,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Walker<'_> {
    /// Reads the file set descriptor and returns its root directory ICB.
    fn file_set(&mut self, file_set: &LongAd) -> Result<LongAd> {
        let bytes = self.read_descriptor(file_set, TAG_FILE_SET)?;
        Ok(LongAd::parse(&bytes[400..416]))
    }

    /// Reads one descriptor from the partition the long allocation descriptor names.
    fn read_descriptor(&mut self, ad: &LongAd, tag: u16) -> Result<Vec<u8>> {
        if ad.extent_type != 0 {
            return Err(Error::Damaged(
                "a descriptor extent is not recorded".to_string(),
            ));
        }
        let offset = self.disk_offset(ad.partition, ad.block)?;
        let mut bytes = vec![0u8; self.block as usize];
        read_exact_at(self.file, offset, &mut bytes)?;
        let found = u16_at(&bytes, 0);
        if found != tag {
            return Err(Error::Damaged(format!(
                "expected descriptor {tag} but found {found}"
            )));
        }
        Ok(bytes)
    }

    fn disk_offset(&self, partition: u16, block: u32) -> Result<u64> {
        let first = self
            .partitions
            .get(usize::from(partition))
            .ok_or_else(|| Error::Damaged(format!("partition {partition} is not mapped")))?;
        Ok((first + u64::from(block)) * self.block)
    }

    /// Reads one file entry, and resolves its allocation descriptors into extents.
    fn entry(&mut self, icb: &LongAd) -> Result<(FileEntry, Member)> {
        if icb.extent_type != 0 {
            return Err(Error::Damaged("an ICB extent is not recorded".to_string()));
        }
        let offset = self.disk_offset(icb.partition, icb.block)?;
        let mut bytes = vec![0u8; self.block as usize];
        read_exact_at(self.file, offset, &mut bytes)?;
        let entry = FileEntry::parse(&bytes)?;

        let mut member = Member {
            extents: Vec::new(),
            size: entry.size,
            embedded: None,
            unsupported: None,
        };
        if entry.embedded {
            let start = entry.body;
            let end = start
                .checked_add(entry.size as usize)
                .filter(|end| *end <= bytes.len())
                .ok_or_else(|| {
                    Error::Damaged(
                        "a file entry claims more embedded data than it holds".to_string(),
                    )
                })?;
            member.embedded = Some(bytes[start..end].to_vec());
            return Ok((entry, member));
        }

        for descriptor in &entry.descriptors {
            if descriptor.length == 0 {
                continue;
            }
            // A long or extended descriptor names its own partition; a short one rides on the
            // file entry's.
            let partition = descriptor.partition.unwrap_or(icb.partition);
            match descriptor.kind {
                0 => member.extents.push(Extent {
                    offset: self.disk_offset(partition, descriptor.block)?,
                    size: descriptor.length,
                }),
                // A sparse extent holds no bytes on disc, so what the member would give back
                // depends on bytes that are not there.
                1 | 2 => {
                    member.unsupported = Some("the member has a sparse extent".to_string());
                    member.extents.clear();
                    return Ok((entry, member));
                }
                _ => {
                    member.unsupported =
                        Some("the member's allocation descriptors continue elsewhere".to_string());
                    member.extents.clear();
                    return Ok((entry, member));
                }
            }
        }
        Ok((entry, member))
    }

    /// Reads a directory as one block of bytes, refusing anything too long to be one.
    fn read_directory(&mut self, member: &Member) -> Result<Vec<u8>> {
        if member.size > DIRECTORY_LIMIT {
            return Err(Error::Damaged(
                "a directory extent is far too long".to_string(),
            ));
        }
        let mut bytes = Vec::with_capacity(member.size as usize);
        if let Some(embedded) = &member.embedded {
            bytes.extend_from_slice(embedded);
            return Ok(bytes);
        }
        for extent in &member.extents {
            let remaining = member.size - bytes.len() as u64;
            if remaining == 0 {
                break;
            }
            let take = remaining.min(extent.size);
            let mut piece = vec![0u8; take as usize];
            read_exact_at(self.file, extent.offset, &mut piece)?;
            bytes.extend_from_slice(&piece);
        }
        if bytes.len() as u64 != member.size {
            return Err(truncated());
        }
        Ok(bytes)
    }

    fn directory(&mut self, prefix: &str, icb: LongAd, depth: usize) -> Result<()> {
        if depth > DEPTH_LIMIT {
            return Err(Error::Damaged(
                "the directory tree nests too deeply".to_string(),
            ));
        }
        let (entry, member) = self.entry(&icb)?;
        if !entry.is_directory() {
            return Err(Error::Damaged(
                "a directory ICB points at a file entry that is not a directory".to_string(),
            ));
        }
        if let Some(reason) = &member.unsupported {
            // A directory that cannot be read is worth a message, not a silent empty folder.
            return Err(Error::Unsupported(format!(
                "the directory at {icb_block} applies: {reason}",
                icb_block = icb.block
            )));
        }
        let data = self.read_directory(&member)?;

        let mut at = 0usize;
        while at + 38 <= data.len() {
            let Some((file, used)) = parse_file_id(&data[at..])? else {
                // Entries are packed, and only the tail of the last block is padding.
                let next = ((at / self.block as usize) + 1) * self.block as usize;
                if next > at
                    && next + 38 <= data.len()
                    && u16_at(&data, next) == TAG_FILE_IDENTIFIER
                {
                    at = next;
                    continue;
                }
                break;
            };
            at += used;

            if file.characteristics & (FID_PARENT | FID_DELETED) != 0 {
                continue;
            }
            let name = self.name(&file.name);
            if name.is_empty() {
                continue;
            }
            let path = if prefix.is_empty() {
                name
            } else {
                format!("{prefix}/{name}")
            };

            let (child, member) = self.entry(&file.icb)?;
            let is_directory = child.is_directory();
            let size = if is_directory { 0 } else { member.size };
            self.entries.push(Entry {
                index: self.entries.len(),
                name: path.clone(),
                is_directory,
                size,
                compressed: size,
                crc32: 0,
                method: Method::Store,
                encrypted: false,
                modified: child.modified,
                attributes: child.permissions,
            });
            self.members.push(member);

            if is_directory {
                self.directory(&path, file.icb, depth + 1)?;
            }
        }
        Ok(())
    }

    /// Turns an identifier's bytes into the name the window shows.
    ///
    /// A leading 8 or 16 is the UDF compression id: 8 means the rest is eight-bit characters, 16
    /// means UCS-2 big-end first. Without one the bytes are the disc's d-characters, which are
    /// UTF-8 on images written by Linux tools and a legacy code page on older ones.
    fn name(&self, bytes: &[u8]) -> String {
        let text = match bytes.first() {
            Some(8) => self.characters(&bytes[1..]),
            Some(16) => utf16(&bytes[1..]),
            _ => self.characters(bytes),
        };
        text.trim_end_matches('\0').to_string()
    }

    fn characters(&self, bytes: &[u8]) -> String {
        match self.codepage {
            Some(encoding) => encoding.decode(bytes).0.into_owned(),
            None => String::from_utf8_lossy(bytes).into_owned(),
        }
    }
}

/// The image itself: an index and the file the extents point into.
struct Udf {
    file: File,
    entries: Vec<Entry>,
    members: Vec<Member>,
}

impl Archive for Udf {
    fn format(&self) -> Format {
        Format::Udf
    }

    fn entries(&self) -> &[Entry] {
        &self.entries
    }

    fn extract(&mut self, index: usize, out: &mut dyn Write) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if let Some(reason) = &member.unsupported {
            return Err(Error::Unsupported(format!(
                "{}: {reason}",
                self.entries[index].name
            )));
        }
        if member.size == 0 {
            return Ok(());
        }
        copy(&mut self.file, member, 0, member.size, out)
    }

    /// Every member is a list of extents, so a range only needs the extents it touches.
    fn extract_range(
        &mut self,
        index: usize,
        offset: u64,
        len: usize,
        out: &mut dyn Write,
    ) -> Result<()> {
        let member = self
            .members
            .get(index)
            .ok_or_else(|| Error::Damaged(format!("there is no member {index}")))?;
        if let Some(reason) = &member.unsupported {
            return Err(Error::Unsupported(format!(
                "{}: {reason}",
                self.entries[index].name
            )));
        }
        if offset >= member.size {
            return Ok(());
        }
        let want = (len as u64).min(member.size - offset);
        copy(&mut self.file, member, offset, want, out)
    }
}

/// Writes `len` bytes of a member, starting `start` bytes into its data.
fn copy(file: &mut File, member: &Member, start: u64, len: u64, out: &mut dyn Write) -> Result<()> {
    if len == 0 {
        return Ok(());
    }
    if let Some(embedded) = &member.embedded {
        let from = start as usize;
        let to = from + len as usize;
        let slice = embedded.get(from..to).ok_or_else(truncated)?;
        out.write_all(slice)?;
        return Ok(());
    }

    let mut skip = start;
    let mut remaining = len;
    for extent in &member.extents {
        if remaining == 0 {
            break;
        }
        if skip >= extent.size {
            skip -= extent.size;
            continue;
        }
        let from = skip;
        skip = 0;
        let take = remaining.min(extent.size - from);
        file.seek(SeekFrom::Start(extent.offset + from))?;
        let copied = std::io::copy(&mut (&mut *file).take(take), out)?;
        if copied != take {
            return Err(truncated());
        }
        remaining -= take;
    }
    if remaining != 0 {
        return Err(truncated());
    }
    Ok(())
}

/// A UDF timestamp as Unix milliseconds: local time plus the offset the volume recorded.
fn timestamp(bytes: &[u8]) -> Option<i64> {
    let stamp = u16_at(bytes, 0);
    let year = u16_at(bytes, 2);
    let (month, day) = (bytes[4], bytes[5]);
    let (hour, minute, second) = (bytes[6], bytes[7], bytes[8]);
    if month == 0 || day == 0 {
        return None;
    }
    // The low twelve bits are an offset from UTC in minutes, signed; the high four are the type.
    let offset = i64::from(stamp & 0x0fff);
    let offset = if offset & 0x800 != 0 {
        offset - 0x1000
    } else {
        offset
    };
    let days = days_from_civil(i64::from(year), i64::from(month), i64::from(day));
    let seconds =
        days * 86_400 + i64::from(hour) * 3600 + i64::from(minute) * 60 + i64::from(second)
            - offset * 60;
    Some(seconds * 1000)
}

/// UCS-2, big-end first, as UDF writes a 16-bit identifier.
fn utf16(bytes: &[u8]) -> String {
    let (pairs, _) = bytes.as_chunks::<2>();
    let units: Vec<u16> = pairs.iter().map(|pair| u16::from_be_bytes(*pair)).collect();
    String::from_utf16_lossy(&units)
}

fn u16_at(bytes: &[u8], offset: usize) -> u16 {
    bytes
        .get(offset..offset + 2)
        .map(|slice| u16::from_le_bytes([slice[0], slice[1]]))
        .unwrap_or(0)
}

fn u32_at(bytes: &[u8], offset: usize) -> u32 {
    bytes
        .get(offset..offset + 4)
        .map(|slice| u32::from_le_bytes([slice[0], slice[1], slice[2], slice[3]]))
        .unwrap_or(0)
}

fn u64_at(bytes: &[u8], offset: usize) -> u64 {
    bytes
        .get(offset..offset + 8)
        .map(|slice| {
            let mut value = [0u8; 8];
            value.copy_from_slice(slice);
            u64::from_le_bytes(value)
        })
        .unwrap_or(0)
}

/// Reads `bytes.len()` bytes at `offset`, calling an image that ends early damaged.
fn read_exact_at(file: &mut File, offset: u64, bytes: &mut [u8]) -> Result<()> {
    if bytes.is_empty() {
        return Ok(());
    }
    file.seek(SeekFrom::Start(offset))?;
    file.read_exact(bytes).map_err(|error| match error.kind() {
        std::io::ErrorKind::UnexpectedEof => truncated(),
        _ => Error::Io(error),
    })
}

fn truncated() -> Error {
    Error::Damaged("the image ends before the data it describes".to_string())
}

/// Days since 1970-01-01 for a proleptic Gregorian date, without a calendar library.
fn days_from_civil(year: i64, month: i64, day: i64) -> i64 {
    let year = year - i64::from(month <= 2);
    let era = if year >= 0 { year } else { year - 399 } / 400;
    let year_of_era = year - era * 400;
    let month_prime = (month + 9) % 12;
    let day_of_year = (153 * month_prime + 2) / 5 + day - 1;
    let day_of_era = year_of_era * 365 + year_of_era / 4 - year_of_era / 100 + day_of_year;
    era * 146_097 + day_of_era - 719_468
}
