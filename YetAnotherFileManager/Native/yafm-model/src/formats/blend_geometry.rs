//! Mesh geometry extraction from `.blend` files and binary glTF (GLB) export.
//!
//! Blender stores memory-mapped DNA blocks plus a self-describing SDNA schema. The reader
//! below handles uncompressed, gzip and zstd `.blend` files, legacy 32/64-bit block headers
//! and the Blender 5.x large block header. Mesh objects are extracted from Blender 4.x/5.x
//! attribute storage and from the older `MVert`/`MLoop`/`MPoly` arrays used by Blender 2.8-3.x.
//!
//! Object location/rotation (all Euler orders, quaternion and axis-angle)/scale, parent chains
//! and parent inverse matrices are applied to vertices, and Z-up coordinates are rotated to
//! glTF's Y-up convention. Faces keep their smooth/flat shading flags; flat faces get split
//! vertices and computed normals. Material base colors come from each Blender material's
//! viewport diffuse color (`r`/`g`/`b`/`a`), not from node trees or textures. Modifiers,
//! armature deformation, shape keys, animations and non-mesh objects are not evaluated.
//! Geometry and GLB output are capped by the crate's vertex and triangle limits; malformed
//! files or files without usable mesh objects fail cleanly (callers can fall back to the
//! embedded preview).

use std::collections::{BTreeMap, HashMap, HashSet};
use std::fs::File;
use std::io::{BufReader, Read, Seek, SeekFrom};
use std::panic::{catch_unwind, AssertUnwindSafe};
use std::path::Path;

use flate2::read::GzDecoder;
use serde_json::{json, Value};

use crate::formats::invalid;
use crate::{Probe, Result, MAX_FILE_BYTES, MAX_TRIANGLES, MAX_VERTICES};

type Mat4 = [f32; 16];

const IDENTITY: Mat4 = [
    1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0,
];

fn read_blend_bytes(path: &Path) -> Result<Vec<u8>> {
    let mut file = File::open(path)?;
    let length = file.metadata()?.len();
    if length > MAX_FILE_BYTES as u64 {
        return Err(invalid("Blender file is too large to parse geometry"));
    }
    let mut magic = [0_u8; 4];
    let read = file.read(&mut magic)?;
    file.seek(SeekFrom::Start(0))?;
    let mut reader: Box<dyn Read> = if read >= 4 && magic == [0x28, 0xb5, 0x2f, 0xfd] {
        Box::new(zstd::stream::read::Decoder::new(BufReader::new(file))?)
    } else if read >= 2 && magic[0] == 0x1f && magic[1] == 0x8b {
        Box::new(GzDecoder::new(BufReader::new(file)))
    } else {
        Box::new(file)
    };
    let mut data = Vec::with_capacity((length.min(16 * 1024 * 1024)) as usize);
    let mut chunk = [0_u8; 64 * 1024];
    loop {
        let count = reader.read(&mut chunk)?;
        if count == 0 {
            break;
        }
        if data.len().saturating_add(count) > MAX_FILE_BYTES {
            return Err(invalid("decompressed Blender file is too large"));
        }
        data.extend_from_slice(&chunk[..count]);
    }
    Ok(data)
}

#[derive(Clone, Copy)]
struct BlendHeader {
    pointer_size: usize,
    big_endian: bool,
    large_blocks: bool,
}

impl BlendHeader {
    fn read_u16(&self, bytes: &[u8]) -> Option<u16> {
        let raw: [u8; 2] = bytes.get(..2)?.try_into().ok()?;
        Some(if self.big_endian {
            u16::from_be_bytes(raw)
        } else {
            u16::from_le_bytes(raw)
        })
    }

    fn read_i16(&self, bytes: &[u8]) -> Option<i16> {
        self.read_u16(bytes).map(|value| value as i16)
    }

    fn read_u32(&self, bytes: &[u8]) -> Option<u32> {
        let raw: [u8; 4] = bytes.get(..4)?.try_into().ok()?;
        Some(if self.big_endian {
            u32::from_be_bytes(raw)
        } else {
            u32::from_le_bytes(raw)
        })
    }

    fn read_i32(&self, bytes: &[u8]) -> Option<i32> {
        self.read_u32(bytes).map(|value| value as i32)
    }

    fn read_i64(&self, bytes: &[u8]) -> Option<i64> {
        let raw: [u8; 8] = bytes.get(..8)?.try_into().ok()?;
        Some(if self.big_endian {
            i64::from_be_bytes(raw)
        } else {
            i64::from_le_bytes(raw)
        })
    }

    fn read_f32(&self, bytes: &[u8]) -> Option<f32> {
        self.read_u32(bytes).map(f32::from_bits)
    }

    fn read_ptr(&self, bytes: &[u8]) -> Option<u64> {
        if self.pointer_size == 8 {
            self.read_i64(bytes).map(|value| value as u64)
        } else {
            self.read_u32(bytes).map(u64::from)
        }
    }
}

fn parse_header(data: &[u8]) -> Result<BlendHeader> {
    if data.len() < 12 || &data[..7] != b"BLENDER" {
        return Err(invalid("not a Blender .blend file"));
    }
    if data[7] == b'-' || data[7] == b'_' {
        let pointer_size = if data[7] == b'-' { 8 } else { 4 };
        let big_endian = match data[8] {
            b'v' => false,
            b'V' => true,
            _ => return Err(invalid("invalid Blender endianness marker")),
        };
        let digits = &data[9..12];
        if !digits.iter().all(u8::is_ascii_digit) {
            return Err(invalid("invalid Blender version marker"));
        }
        return Ok(BlendHeader {
            pointer_size,
            big_endian,
            large_blocks: false,
        });
    }
    if &data[7..9] == b"17" && data[9] == b'-' && &data[10..12] == b"01" {
        if data.len() < 17 {
            return Err(invalid("truncated Blender file header"));
        }
        if data[12] != b'v' {
            return Err(invalid("unsupported Blender file header"));
        }
        let digits = &data[13..17];
        if !digits.iter().all(u8::is_ascii_digit) {
            return Err(invalid("invalid Blender version marker"));
        }
        return Ok(BlendHeader {
            pointer_size: 8,
            big_endian: false,
            large_blocks: true,
        });
    }
    Err(invalid("unsupported Blender file header"))
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum BlockKind {
    Principal,
    Data,
    Other,
}

struct Block<'a> {
    code: [u8; 4],
    old: u64,
    sdna_index: usize,
    data: &'a [u8],
    kind: BlockKind,
}

fn classify(code: [u8; 4]) -> BlockKind {
    if code == *b"DATA" {
        BlockKind::Data
    } else if code[2] == 0 && code[3] == 0 && code[0] != 0 {
        BlockKind::Principal
    } else {
        BlockKind::Other
    }
}

fn parse_blocks<'a>(data: &'a [u8], header: &BlendHeader) -> Result<Vec<Block<'a>>> {
    let mut blocks = Vec::new();
    let mut offset = if header.large_blocks { 17 } else { 12_usize };
    loop {
        if offset >= data.len() {
            return Err(invalid("truncated Blender block list"));
        }
        let code_slice = data
            .get(offset..offset + 4)
            .ok_or_else(|| invalid("truncated Blender block header"))?;
        let code: [u8; 4] = code_slice.try_into().expect("fixed slice");
        if &code == b"ENDB" {
            break;
        }
        let (old, sdna_index, length, nr) = if header.large_blocks {
            let head = data
                .get(offset..offset + 32)
                .ok_or_else(|| invalid("truncated Blender block header"))?;
            let sdna_index = header.read_u32(&head[4..8]).unwrap_or(0) as usize;
            let old = header.read_i64(&head[8..16]).unwrap_or(0) as u64;
            let length = header
                .read_i64(&head[16..24])
                .ok_or_else(|| invalid("invalid Blender block header"))?;
            let nr = header
                .read_i64(&head[24..32])
                .ok_or_else(|| invalid("invalid Blender block header"))?;
            if length < 0 || nr < 0 {
                return Err(invalid("negative Blender block size"));
            }
            (old, sdna_index, length as usize, nr as u64)
        } else if header.pointer_size == 8 {
            let head = data
                .get(offset..offset + 24)
                .ok_or_else(|| invalid("truncated Blender block header"))?;
            let length = header
                .read_i32(&head[4..8])
                .ok_or_else(|| invalid("invalid Blender block header"))?;
            let old = header.read_i64(&head[8..16]).unwrap_or(0) as u64;
            let sdna_index = header.read_i32(&head[16..20]).unwrap_or(0) as usize;
            let nr = header.read_i32(&head[20..24]).unwrap_or(0) as u32 as u64;
            if length < 0 {
                return Err(invalid("negative Blender block size"));
            }
            (old, sdna_index, length as usize, nr)
        } else {
            let head = data
                .get(offset..offset + 20)
                .ok_or_else(|| invalid("truncated Blender block header"))?;
            let length = header
                .read_i32(&head[4..8])
                .ok_or_else(|| invalid("invalid Blender block header"))?;
            let old = header.read_u32(&head[8..12]).unwrap_or(0) as u64;
            let sdna_index = header.read_i32(&head[12..16]).unwrap_or(0) as usize;
            let nr = header.read_i32(&head[16..20]).unwrap_or(0) as u32 as u64;
            if length < 0 {
                return Err(invalid("negative Blender block size"));
            }
            (old, sdna_index, length as usize, nr)
        };
        let head_len = if header.large_blocks {
            32
        } else if header.pointer_size == 8 {
            24
        } else {
            20
        };
        let start = offset
            .checked_add(head_len)
            .ok_or_else(|| invalid("Blender block offset overflow"))?;
        let end = start
            .checked_add(length)
            .filter(|&end| end <= data.len())
            .ok_or_else(|| invalid("truncated Blender block data"))?;
        let _ = nr;
        blocks.push(Block {
            code,
            old,
            sdna_index,
            data: &data[start..end],
            kind: classify(code),
        });
        offset = end;
    }
    Ok(blocks)
}

#[derive(Clone)]
struct DnaType {
    name: String,
    size: usize,
}

struct DnaField {
    type_index: usize,
    name_index: usize,
}

struct DnaStruct {
    type_index: usize,
    fields: Vec<DnaField>,
}

struct Dna {
    names: Vec<String>,
    types: Vec<DnaType>,
    structs: Vec<DnaStruct>,
}

fn parse_dna(data: &[u8], big_endian: bool) -> Result<Dna> {
    if data.len() < 8 || &data[..4] != b"SDNA" {
        return Err(invalid("Blender file has an invalid DNA block"));
    }
    let u16_at = |pos: usize| -> Result<u16> {
        let bytes = data
            .get(pos..pos + 2)
            .ok_or_else(|| invalid("truncated Blender SDNA"))?;
        Ok(if big_endian {
            u16::from_be_bytes([bytes[0], bytes[1]])
        } else {
            u16::from_le_bytes([bytes[0], bytes[1]])
        })
    };
    let u32_at = |pos: usize| -> Result<u32> {
        let bytes = data
            .get(pos..pos + 4)
            .ok_or_else(|| invalid("truncated Blender SDNA"))?;
        let raw: [u8; 4] = bytes.try_into().expect("fixed slice");
        Ok(if big_endian {
            u32::from_be_bytes(raw)
        } else {
            u32::from_le_bytes(raw)
        })
    };
    let mut pos = 4_usize;
    if data.get(pos..pos + 4) != Some(b"NAME".as_slice()) {
        return Err(invalid("Blender SDNA is missing its name table"));
    }
    pos += 4;
    let names_count = u32_at(pos)? as usize;
    pos += 4;
    if names_count > 1_000_000 {
        return Err(invalid("Blender SDNA name table is too large"));
    }
    let strings_start = pos;
    let mut names = Vec::with_capacity(names_count.min(4096));
    for _ in 0..names_count {
        let rest = data
            .get(pos..)
            .ok_or_else(|| invalid("truncated Blender SDNA names"))?;
        let length = rest
            .iter()
            .position(|&byte| byte == 0)
            .ok_or_else(|| invalid("unterminated Blender SDNA name"))?;
        names.push(String::from_utf8_lossy(&rest[..length]).into_owned());
        pos += length + 1;
    }
    let consumed = pos - strings_start;
    pos = strings_start
        .checked_add(consumed + ((4 - consumed % 4) % 4))
        .ok_or_else(|| invalid("Blender SDNA offset overflow"))?;

    if data.get(pos..pos + 4) != Some(b"TYPE".as_slice()) {
        return Err(invalid("Blender SDNA is missing its type table"));
    }
    pos += 4;
    let types_count = u32_at(pos)? as usize;
    pos += 4;
    if types_count > 1_000_000 {
        return Err(invalid("Blender SDNA type table is too large"));
    }
    let types_start = pos;
    let mut type_names = Vec::with_capacity(types_count.min(4096));
    for _ in 0..types_count {
        let rest = data
            .get(pos..)
            .ok_or_else(|| invalid("truncated Blender SDNA types"))?;
        let length = rest
            .iter()
            .position(|&byte| byte == 0)
            .ok_or_else(|| invalid("unterminated Blender SDNA type"))?;
        type_names.push(String::from_utf8_lossy(&rest[..length]).into_owned());
        pos += length + 1;
    }
    let type_bytes = pos - types_start;
    pos = types_start
        .checked_add(type_bytes + ((4 - type_bytes % 4) % 4))
        .ok_or_else(|| invalid("Blender SDNA offset overflow"))?;
    if data.get(pos..pos + 4) != Some(b"TLEN".as_slice()) {
        return Err(invalid("Blender SDNA is missing its type lengths"));
    }
    pos += 4;
    let mut type_lengths = Vec::with_capacity(types_count.min(4096));
    for _ in 0..types_count {
        type_lengths.push(u16_at(pos)? as usize);
        pos += 2;
    }
    let length_bytes = types_count * 2;
    pos = pos
        .checked_add((4 - length_bytes % 4) % 4)
        .ok_or_else(|| invalid("Blender SDNA offset overflow"))?;
    if data.get(pos..pos + 4) != Some(b"STRC".as_slice()) {
        return Err(invalid("Blender SDNA is missing its struct table"));
    }
    pos += 4;
    let structs_count = u32_at(pos)? as usize;
    pos += 4;
    if structs_count > 1_000_000 {
        return Err(invalid("Blender SDNA struct table is too large"));
    }
    let mut structs = Vec::with_capacity(structs_count.min(4096));
    for _ in 0..structs_count {
        let type_index = u16_at(pos)? as usize;
        pos += 2;
        let fields_count = u16_at(pos)? as usize;
        pos += 2;
        let needed = fields_count
            .checked_mul(4)
            .ok_or_else(|| invalid("Blender SDNA struct is too large"))?;
        if pos.checked_add(needed).is_none_or(|end| end > data.len()) {
            return Err(invalid("truncated Blender SDNA structs"));
        }
        let mut fields = Vec::with_capacity(fields_count.min(256));
        for _ in 0..fields_count {
            let field_type = u16_at(pos)? as usize;
            let field_name = u16_at(pos + 2)? as usize;
            pos += 4;
            fields.push(DnaField {
                type_index: field_type,
                name_index: field_name,
            });
        }
        structs.push(DnaStruct { type_index, fields });
    }
    let types = type_names
        .into_iter()
        .zip(type_lengths)
        .map(|(name, size)| DnaType { name, size })
        .collect();
    Ok(Dna {
        names,
        types,
        structs,
    })
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum FieldKind {
    Value,
    ValueArray,
    Pointer,
    PointerArray,
    FnPointer,
}

#[derive(Clone)]
struct Field {
    offset: usize,
    size: usize,
}

#[derive(Clone)]
struct StructLayout {
    size: usize,
    fields: HashMap<String, Field>,
}

impl StructLayout {
    fn field(&self, name: &str) -> Option<&Field> {
        self.fields.get(name)
    }
}

fn parse_bracket_product(text: &str) -> Option<usize> {
    let mut product = 1_usize;
    let mut rest = text;
    let mut found = false;
    while let Some(start) = rest.find('[') {
        let end = rest[start + 1..].find(']')? + start + 1;
        let value = rest[start + 1..end].parse::<usize>().ok()?;
        product = product.checked_mul(value)?;
        found = true;
        rest = &rest[end + 1..];
    }
    if rest.is_empty() && found {
        Some(product)
    } else {
        None
    }
}

fn parse_field_name(raw: &str) -> Option<(&str, FieldKind, usize)> {
    if raw.starts_with("(*") {
        let end = raw[2..].find(')')? + 2;
        let name = &raw[2..end];
        if name.is_empty() {
            return None;
        }
        return Some((name, FieldKind::FnPointer, 1));
    }
    if raw.starts_with('*') {
        let stars = raw.chars().take_while(|&c| c == '*').count();
        let rest = &raw[stars..];
        let (name, dims) = match rest.find('[') {
            Some(pos) => (&rest[..pos], parse_bracket_product(&rest[pos..])?),
            None => (rest, 1),
        };
        if name.is_empty() {
            return None;
        }
        let kind = if rest.contains('[') {
            FieldKind::PointerArray
        } else {
            FieldKind::Pointer
        };
        return Some((name, kind, dims));
    }
    let (name, dims) = match raw.find('[') {
        Some(pos) => (&raw[..pos], parse_bracket_product(&raw[pos..])?),
        None => (raw, 1),
    };
    if name.is_empty() {
        return None;
    }
    let kind = if raw.contains('[') {
        FieldKind::ValueArray
    } else {
        FieldKind::Value
    };
    Some((name, kind, dims))
}

fn build_layout(dna: &Dna, pointer_size: usize, struct_index: usize) -> Option<StructLayout> {
    let structure = dna.structs.get(struct_index)?;
    let declared_size = dna.types.get(structure.type_index)?.size;
    let mut offset = 0_usize;
    let mut fields = HashMap::new();
    for field in &structure.fields {
        let raw_name = dna.names.get(field.name_index)?;
        let ty = dna.types.get(field.type_index)?;
        let (name, kind, count) = parse_field_name(raw_name)?;
        let size = match kind {
            FieldKind::Value => ty.size,
            FieldKind::ValueArray => ty.size.checked_mul(count)?,
            FieldKind::Pointer | FieldKind::FnPointer => pointer_size,
            FieldKind::PointerArray => pointer_size.checked_mul(count)?,
        };
        if offset.checked_add(size)? > declared_size {
            return None;
        }
        fields.insert(name.to_string(), Field { offset, size });
        offset += size;
    }
    if offset != declared_size {
        return None;
    }
    Some(StructLayout {
        size: declared_size,
        fields,
    })
}

struct BlendFile<'a> {
    header: BlendHeader,
    dna: Dna,
    blocks: Vec<Block<'a>>,
    principal_by_addr: HashMap<u64, usize>,
    unique_data_by_addr: HashMap<u64, Option<usize>>,
    scope: HashMap<usize, (usize, usize)>,
}

impl<'a> BlendFile<'a> {
    fn new(header: BlendHeader, dna: Dna, blocks: Vec<Block<'a>>) -> Self {
        let mut principal_by_addr = HashMap::new();
        let mut data_counts: HashMap<u64, Option<usize>> = HashMap::new();
        for (index, block) in blocks.iter().enumerate() {
            if block.old == 0 {
                continue;
            }
            match block.kind {
                BlockKind::Principal => {
                    principal_by_addr.entry(block.old).or_insert(index);
                }
                BlockKind::Data => {
                    let entry = data_counts.entry(block.old).or_insert(Some(index));
                    if entry.is_some_and(|existing| existing != index) {
                        *entry = None;
                    }
                }
                BlockKind::Other => {}
            }
        }
        let mut scope = HashMap::new();
        for index in 0..blocks.len() {
            if blocks[index].kind != BlockKind::Principal {
                continue;
            }
            let mut end = index + 1;
            while end < blocks.len() && blocks[end].kind == BlockKind::Data {
                end += 1;
            }
            scope.insert(index, (index + 1, end));
        }
        Self {
            header,
            dna,
            blocks,
            principal_by_addr,
            unique_data_by_addr: data_counts,
            scope,
        }
    }

    fn layout_by_name(&self, name: &str) -> Option<StructLayout> {
        let index = self.dna.structs.iter().position(|structure| {
            self.dna
                .types
                .get(structure.type_index)
                .is_some_and(|ty| ty.name == name)
        })?;
        build_layout(&self.dna, self.header.pointer_size, index)
    }

    fn struct_name_of_block(&self, block: &Block<'_>) -> Option<&str> {
        let structure = self.dna.structs.get(block.sdna_index)?;
        self.dna
            .types
            .get(structure.type_index)
            .map(|ty| ty.name.as_str())
    }

    fn layout_of_block(&self, block: &Block<'_>) -> Option<StructLayout> {
        if block.sdna_index < self.dna.structs.len() && block.sdna_index != 0 {
            if let Some(layout) =
                build_layout(&self.dna, self.header.pointer_size, block.sdna_index)
            {
                return Some(layout);
            }
        }
        None
    }

    fn resolve(&self, owner: usize, address: u64) -> Option<usize> {
        if address == 0 {
            return None;
        }
        if let Some(&index) = self.principal_by_addr.get(&address) {
            return Some(index);
        }
        if let Some(&(start, end)) = self.scope.get(&owner) {
            for index in start..end {
                if self.blocks[index].old == address {
                    return Some(index);
                }
            }
        }
        self.unique_data_by_addr.get(&address).copied().flatten()
    }

    fn field_bytes<'b>(
        &self,
        data: &'b [u8],
        layout: &StructLayout,
        name: &str,
    ) -> Option<&'b [u8]> {
        let field = layout.field(name)?;
        data.get(field.offset..field.offset + field.size)
    }

    fn field_i16(&self, data: &[u8], layout: &StructLayout, name: &str) -> Option<i16> {
        self.header.read_i16(self.field_bytes(data, layout, name)?)
    }

    fn field_i32(&self, data: &[u8], layout: &StructLayout, name: &str) -> Option<i32> {
        self.header.read_i32(self.field_bytes(data, layout, name)?)
    }

    fn field_i64(&self, data: &[u8], layout: &StructLayout, name: &str) -> Option<i64> {
        self.header.read_i64(self.field_bytes(data, layout, name)?)
    }

    fn field_f32(&self, data: &[u8], layout: &StructLayout, name: &str) -> Option<f32> {
        self.header.read_f32(self.field_bytes(data, layout, name)?)
    }

    fn field_ptr(&self, data: &[u8], layout: &StructLayout, name: &str) -> Option<u64> {
        self.header.read_ptr(self.field_bytes(data, layout, name)?)
    }

    fn field_floats<const N: usize>(
        &self,
        data: &[u8],
        layout: &StructLayout,
        name: &str,
    ) -> Option<[f32; N]> {
        let bytes = self.field_bytes(data, layout, name)?;
        if bytes.len() < N * 4 {
            return None;
        }
        let mut out = [0.0_f32; N];
        for (index, slot) in out.iter_mut().enumerate() {
            *slot = self.header.read_f32(&bytes[index * 4..])?;
        }
        Some(out)
    }

    fn read_small_int(&self, bytes: &[u8]) -> Option<i64> {
        match bytes.len() {
            1 => bytes.first().map(|&value| i64::from(value as i8)),
            2 => self.header.read_i16(bytes).map(i64::from),
            4 => self.header.read_i32(bytes).map(i64::from),
            8 => self.header.read_i64(bytes),
            _ => None,
        }
    }

    fn id_name(
        &self,
        data: &[u8],
        outer: &StructLayout,
        id: &StructLayout,
        prefix: &[u8; 2],
    ) -> String {
        let (Some(id_field), Some(name_field)) = (outer.field("id"), id.field("name")) else {
            return String::new();
        };
        let start = id_field.offset.saturating_add(name_field.offset);
        let Some(bytes) = data.get(start..start.saturating_add(name_field.size)) else {
            return String::new();
        };
        let end = bytes
            .iter()
            .position(|&byte| byte == 0)
            .unwrap_or(bytes.len());
        let mut text = &bytes[..end];
        if text.len() > 2 && &text[..2] == prefix {
            text = &text[2..];
        }
        String::from_utf8_lossy(text).into_owned()
    }
}

fn rotation_quat(quat: [f32; 4]) -> Mat4 {
    let [w, x, y, z] = quat;
    let length_sq = w * w + x * x + y * y + z * z;
    if !length_sq.is_finite() || length_sq <= 1.0e-12 {
        return IDENTITY;
    }
    let scale = 1.0 / length_sq.sqrt();
    let (w, x, y, z) = (w * scale, x * scale, y * scale, z * scale);
    let (xx, yy, zz) = (x * x, y * y, z * z);
    let (xy, xz, yz) = (x * y, x * z, y * z);
    let (wx, wy, wz) = (w * x, w * y, w * z);
    [
        1.0 - 2.0 * (yy + zz),
        2.0 * (xy + wz),
        2.0 * (xz - wy),
        0.0,
        2.0 * (xy - wz),
        1.0 - 2.0 * (xx + zz),
        2.0 * (yz + wx),
        0.0,
        2.0 * (xz + wy),
        2.0 * (yz - wx),
        1.0 - 2.0 * (xx + yy),
        0.0,
        0.0,
        0.0,
        0.0,
        1.0,
    ]
}

fn rotation_axis_angle(axis: [f32; 3], angle: f32) -> Mat4 {
    let length = (axis[0] * axis[0] + axis[1] * axis[1] + axis[2] * axis[2]).sqrt();
    if !length.is_finite() || length <= 1.0e-12 || !angle.is_finite() {
        return IDENTITY;
    }
    let half = angle * 0.5;
    let s = half.sin() / length;
    rotation_quat([half.cos(), axis[0] * s, axis[1] * s, axis[2] * s])
}

fn rotation_axis(axis: u8, angle: f32) -> Mat4 {
    let (s, c) = (angle.sin(), angle.cos());
    match axis {
        b'X' => [
            1.0, 0.0, 0.0, 0.0, 0.0, c, s, 0.0, 0.0, -s, c, 0.0, 0.0, 0.0, 0.0, 1.0,
        ],
        b'Y' => [
            c, 0.0, -s, 0.0, 0.0, 1.0, 0.0, 0.0, s, 0.0, c, 0.0, 0.0, 0.0, 0.0, 1.0,
        ],
        _ => [
            c, s, 0.0, 0.0, -s, c, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 1.0,
        ],
    }
}

fn matrix_mul(a: &Mat4, b: &Mat4) -> Mat4 {
    let mut out = [0.0_f32; 16];
    for column in 0..4 {
        for row in 0..4 {
            let mut sum = 0.0_f32;
            for k in 0..4 {
                sum += a[k * 4 + row] * b[column * 4 + k];
            }
            out[column * 4 + row] = sum;
        }
    }
    out
}

fn rotation_euler(euler: [f32; 3], order: i16) -> Mat4 {
    let (rx, ry, rz) = (
        rotation_axis(b'X', euler[0]),
        rotation_axis(b'Y', euler[1]),
        rotation_axis(b'Z', euler[2]),
    );
    match order {
        2 => matrix_mul(&ry, &matrix_mul(&rz, &rx)),
        3 => matrix_mul(&rz, &matrix_mul(&rx, &ry)),
        4 => matrix_mul(&rx, &matrix_mul(&rz, &ry)),
        5 => matrix_mul(&ry, &matrix_mul(&rx, &rz)),
        6 => matrix_mul(&rx, &matrix_mul(&ry, &rz)),
        _ => matrix_mul(&rz, &matrix_mul(&ry, &rx)),
    }
}

fn local_matrix(rotation: &Mat4, scale: [f32; 3], loc: [f32; 3]) -> Mat4 {
    [
        rotation[0] * scale[0],
        rotation[1] * scale[0],
        rotation[2] * scale[0],
        0.0,
        rotation[4] * scale[1],
        rotation[5] * scale[1],
        rotation[6] * scale[1],
        0.0,
        rotation[8] * scale[2],
        rotation[9] * scale[2],
        rotation[10] * scale[2],
        0.0,
        loc[0],
        loc[1],
        loc[2],
        1.0,
    ]
}

fn transform_point(matrix: &Mat4, point: [f32; 3]) -> [f32; 3] {
    [
        matrix[0] * point[0] + matrix[4] * point[1] + matrix[8] * point[2] + matrix[12],
        matrix[1] * point[0] + matrix[5] * point[1] + matrix[9] * point[2] + matrix[13],
        matrix[2] * point[0] + matrix[6] * point[1] + matrix[10] * point[2] + matrix[14],
    ]
}

fn determinant3(matrix: &Mat4) -> f32 {
    let m = matrix;
    m[0] * (m[5] * m[10] - m[9] * m[6]) - m[4] * (m[1] * m[10] - m[9] * m[2])
        + m[8] * (m[1] * m[6] - m[5] * m[2])
}

fn y_up(point: [f32; 3]) -> [f32; 3] {
    [point[0], point[2], -point[1]]
}

#[derive(Clone)]
struct Material {
    key: u64,
    name: String,
    color: [f32; 4],
}

#[derive(Clone)]
struct RawFace {
    start: usize,
    count: usize,
    material: i32,
    sharp: bool,
}

struct RawMeshData {
    positions: Vec<[f32; 3]>,
    loops: Vec<u32>,
    faces: Vec<RawFace>,
}

struct ExtractedFace {
    corners: Vec<u32>,
    material: usize,
    smooth: bool,
}

struct ExtractedMesh {
    name: String,
    positions: Vec<[f32; 3]>,
    faces: Vec<ExtractedFace>,
    slots: Vec<Option<Material>>,
}

struct MeshModel {
    name: String,
    positions: Vec<[f32; 3]>,
    faces: Vec<Face>,
}

struct Face {
    corners: Vec<u32>,
    material: Option<u32>,
    smooth: bool,
}

struct BlendModel {
    meshes: Vec<MeshModel>,
    materials: Vec<Material>,
}

enum AttrStore<'a> {
    Array { data: &'a [u8], count: usize },
    Single { data: &'a [u8] },
}

impl<'a> AttrStore<'a> {
    fn element(&self, index: usize, element_size: usize) -> Option<&'a [u8]> {
        match self {
            Self::Array { data, count } => {
                let end = (index + 1).checked_mul(element_size)?;
                if index >= *count || data.len() < end {
                    return None;
                }
                data.get(index * element_size..end)
            }
            Self::Single { data } => data.get(..element_size),
        }
    }
}

impl<'a> BlendFile<'a> {
    fn custom_layer(
        &self,
        mesh_idx: usize,
        mesh_layout: &StructLayout,
        cd_name: &str,
        layer_name: &str,
    ) -> Option<(&'a [u8], i32)> {
        let mesh_block = self.blocks.get(mesh_idx)?;
        let cd_field = mesh_layout.field(cd_name)?;
        let cd_layout = self.layout_by_name("CustomData")?;
        let layer_layout = self.layout_by_name("CustomDataLayer")?;
        let layers_field = cd_layout.field("layers")?;
        let total_field = cd_layout.field("totlayer")?;
        let layers_addr = self.header.read_ptr(
            mesh_block
                .data
                .get(cd_field.offset + layers_field.offset..)?,
        )?;
        let total = self.header.read_i32(
            mesh_block
                .data
                .get(cd_field.offset + total_field.offset..)?,
        )?;
        if total <= 0 {
            return None;
        }
        let total = usize::try_from(total).ok()?;
        let layers_block = self.blocks.get(self.resolve(mesh_idx, layers_addr)?)?;
        if layers_block.kind != BlockKind::Data || layer_layout.size == 0 {
            return None;
        }
        if layers_block.data.len() < total.checked_mul(layer_layout.size)? {
            return None;
        }
        let name_field = layer_layout.field("name")?;
        let type_field = layer_layout.field("type")?;
        let data_field = layer_layout.field("data")?;
        for index in 0..total {
            let base = index * layer_layout.size;
            let name_bytes = layers_block
                .data
                .get(base + name_field.offset..base + name_field.offset + name_field.size)?;
            let end = name_bytes
                .iter()
                .position(|&byte| byte == 0)
                .unwrap_or(name_bytes.len());
            if &name_bytes[..end] != layer_name.as_bytes() {
                continue;
            }
            let layer_type = self
                .header
                .read_i32(layers_block.data.get(base + type_field.offset..)?)?;
            let data_addr = self
                .header
                .read_ptr(layers_block.data.get(base + data_field.offset..)?)?;
            let data_block = self.blocks.get(self.resolve(mesh_idx, data_addr)?)?;
            if data_block.kind != BlockKind::Data {
                return None;
            }
            return Some((data_block.data, layer_type));
        }
        None
    }

    fn attribute_store(
        &self,
        mesh_idx: usize,
        mesh_layout: &StructLayout,
        name: &str,
        domain: i8,
    ) -> Option<AttrStore<'a>> {
        let mesh_block = self.blocks.get(mesh_idx)?;
        let storage_field = mesh_layout.field("attribute_storage")?;
        let storage_layout = self.layout_by_name("AttributeStorage")?;
        let attrs_field = storage_layout.field("dna_attributes")?;
        let count_field = storage_layout.field("dna_attributes_num")?;
        let base = storage_field.offset;
        let attrs_addr = self
            .header
            .read_ptr(mesh_block.data.get(base + attrs_field.offset..)?)?;
        let attrs_count = self
            .header
            .read_i32(mesh_block.data.get(base + count_field.offset..)?)?;
        if attrs_count <= 0 {
            return None;
        }
        let attrs_count = usize::try_from(attrs_count).ok()?;
        let attrs_block = self.blocks.get(self.resolve(mesh_idx, attrs_addr)?)?;
        let attribute_layout = self.layout_by_name("Attribute")?;
        if attrs_block.kind != BlockKind::Data || attribute_layout.size == 0 {
            return None;
        }
        if attrs_block.data.len() < attrs_count.checked_mul(attribute_layout.size)? {
            return None;
        }
        let name_field = attribute_layout.field("name")?;
        let domain_field = attribute_layout.field("domain")?;
        let storage_type_field = attribute_layout.field("storage_type")?;
        let data_field = attribute_layout.field("data")?;
        for index in 0..attrs_count {
            let offset = index * attribute_layout.size;
            let attr_data = attrs_block
                .data
                .get(offset..offset + attribute_layout.size)?;
            let attribute_domain = *attr_data.get(domain_field.offset)? as i8;
            if attribute_domain != domain {
                continue;
            }
            let name_ptr = self.header.read_ptr(attr_data.get(name_field.offset..)?)?;
            let name_block = self.blocks.get(self.resolve(mesh_idx, name_ptr)?)?;
            if name_block.kind != BlockKind::Data {
                return None;
            }
            let end = name_block
                .data
                .iter()
                .position(|&byte| byte == 0)
                .unwrap_or(name_block.data.len());
            if &name_block.data[..end] != name.as_bytes() {
                continue;
            }
            let storage_type = *attr_data.get(storage_type_field.offset)? as i8;
            let data_ptr = self.header.read_ptr(attr_data.get(data_field.offset..)?)?;
            let data_block = self.blocks.get(self.resolve(mesh_idx, data_ptr)?)?;
            if data_block.kind != BlockKind::Data {
                return None;
            }
            return match storage_type {
                0 => {
                    let array_layout = self
                        .layout_of_block(data_block)
                        .or_else(|| self.layout_by_name("AttributeArray"))?;
                    let ptr = self.header.read_ptr(self.field_bytes(
                        data_block.data,
                        &array_layout,
                        "data",
                    )?)?;
                    let count = self.field_i64(data_block.data, &array_layout, "size")?;
                    if count < 0 {
                        return None;
                    }
                    let raw = self.blocks.get(self.resolve(mesh_idx, ptr)?)?;
                    if raw.kind != BlockKind::Data {
                        return None;
                    }
                    Some(AttrStore::Array {
                        data: raw.data,
                        count: count as usize,
                    })
                }
                1 => {
                    let single_layout = self
                        .layout_of_block(data_block)
                        .or_else(|| self.layout_by_name("AttributeSingle"))?;
                    let ptr = self.header.read_ptr(self.field_bytes(
                        data_block.data,
                        &single_layout,
                        "data",
                    )?)?;
                    let raw = self.blocks.get(self.resolve(mesh_idx, ptr)?)?;
                    if raw.kind != BlockKind::Data {
                        return None;
                    }
                    Some(AttrStore::Single { data: raw.data })
                }
                _ => None,
            };
        }
        None
    }

    fn read_floats3(&self, store: &AttrStore<'_>, count: usize) -> Option<Vec<[f32; 3]>> {
        if count > MAX_VERTICES {
            return None;
        }
        let mut out = Vec::with_capacity(count);
        for index in 0..count {
            let bytes = store.element(index, 12)?;
            out.push([
                self.header.read_f32(bytes)?,
                self.header.read_f32(&bytes[4..])?,
                self.header.read_f32(&bytes[8..])?,
            ]);
        }
        Some(out)
    }

    fn read_ints(&self, store: &AttrStore<'_>, count: usize) -> Option<Vec<i32>> {
        let mut out = Vec::with_capacity(count);
        for index in 0..count {
            out.push(self.header.read_i32(store.element(index, 4)?)?);
        }
        Some(out)
    }

    fn read_bools(&self, store: &AttrStore<'_>, count: usize) -> Option<Vec<bool>> {
        let mut out = Vec::with_capacity(count);
        for index in 0..count {
            out.push(store.element(index, 1)?[0] != 0);
        }
        Some(out)
    }

    fn absolute_offsets(
        &self,
        mesh_idx: usize,
        mesh_block: &Block<'_>,
        mesh_layout: &StructLayout,
        totpoly: usize,
    ) -> Option<Vec<i32>> {
        let pointer = self.field_ptr(mesh_block.data, mesh_layout, "poly_offset_indices")?;
        let block = self.blocks.get(self.resolve(mesh_idx, pointer)?)?;
        if block.kind != BlockKind::Data {
            return None;
        }
        let count = totpoly.checked_add(1)?;
        if block.data.len() < count.checked_mul(4)? {
            return None;
        }
        let mut offsets = Vec::with_capacity(count);
        for index in 0..count {
            offsets.push(self.header.read_i32(&block.data[index * 4..])?);
        }
        Some(offsets)
    }

    fn mesh_data_modern(
        &self,
        mesh_idx: usize,
        mesh_layout: &StructLayout,
        totvert: usize,
        totpoly: usize,
        totloop: usize,
        attributes: bool,
    ) -> Option<RawMeshData> {
        let mesh_block = self.blocks.get(mesh_idx)?;
        let (position_store, corners_store, material_store, sharp_store) = if attributes {
            let position = self.attribute_store(mesh_idx, mesh_layout, "position", 0)?;
            let corners = self.attribute_store(mesh_idx, mesh_layout, ".corner_vert", 3)?;
            let material = self.attribute_store(mesh_idx, mesh_layout, "material_index", 2);
            let sharp = self.attribute_store(mesh_idx, mesh_layout, "sharp_face", 2);
            (position, corners, material, sharp)
        } else {
            let position = self
                .custom_layer(mesh_idx, mesh_layout, "vdata", "position")
                .map(|(data, _)| AttrStore::Array {
                    data,
                    count: usize::MAX,
                })?;
            let corners = self
                .custom_layer(mesh_idx, mesh_layout, "ldata", ".corner_vert")
                .map(|(data, _)| AttrStore::Array {
                    data,
                    count: usize::MAX,
                })?;
            let material = self
                .custom_layer(mesh_idx, mesh_layout, "pdata", "material_index")
                .map(|(data, _)| AttrStore::Array {
                    data,
                    count: usize::MAX,
                });
            let sharp = self
                .custom_layer(mesh_idx, mesh_layout, "pdata", "sharp_face")
                .map(|(data, _)| AttrStore::Array {
                    data,
                    count: usize::MAX,
                });
            (position, corners, material, sharp)
        };
        let positions = self.read_floats3(&position_store, totvert)?;
        let offsets = self.absolute_offsets(mesh_idx, mesh_block, mesh_layout, totpoly)?;
        let corner_values = self.read_ints(&corners_store, totloop)?;
        let mut loops = Vec::with_capacity(totloop);
        for value in corner_values {
            loops.push(u32::try_from(value).ok()?);
        }
        let materials = match material_store {
            Some(store) => Some(self.read_ints(&store, totpoly)?),
            None => None,
        };
        let sharp = match sharp_store {
            Some(store) => Some(self.read_bools(&store, totpoly)?),
            None => None,
        };
        let mut faces = Vec::with_capacity(totpoly);
        for face in 0..totpoly {
            let start = offsets[face];
            let end = offsets[face + 1];
            if start < 0 || end < start || end as usize > totloop {
                return None;
            }
            let material = materials
                .as_ref()
                .and_then(|values| values.get(face))
                .copied()
                .unwrap_or(0);
            let is_sharp = sharp
                .as_ref()
                .and_then(|values| values.get(face))
                .copied()
                .unwrap_or(false);
            faces.push(RawFace {
                start: start as usize,
                count: (end - start) as usize,
                material,
                sharp: is_sharp,
            });
        }
        Some(RawMeshData {
            positions,
            loops,
            faces,
        })
    }

    fn mesh_data_legacy(
        &self,
        mesh_idx: usize,
        mesh_layout: &StructLayout,
        totvert: usize,
        totpoly: usize,
        totloop: usize,
    ) -> Option<RawMeshData> {
        let mesh_block = self.blocks.get(mesh_idx)?;
        let mvert_addr = self.field_ptr(mesh_block.data, mesh_layout, "mvert")?;
        let mloop_addr = self.field_ptr(mesh_block.data, mesh_layout, "mloop")?;
        let mpoly_addr = self.field_ptr(mesh_block.data, mesh_layout, "mpoly")?;
        if mvert_addr == 0 || mloop_addr == 0 || mpoly_addr == 0 {
            return None;
        }
        let mvert_layout = self.layout_by_name("MVert")?;
        let mloop_layout = self.layout_by_name("MLoop")?;
        let mpoly_layout = self.layout_by_name("MPoly")?;
        let mvert_block = self.blocks.get(self.resolve(mesh_idx, mvert_addr)?)?;
        let mloop_block = self.blocks.get(self.resolve(mesh_idx, mloop_addr)?)?;
        let mpoly_block = self.blocks.get(self.resolve(mesh_idx, mpoly_addr)?)?;
        if mvert_block.kind != BlockKind::Data
            || mloop_block.kind != BlockKind::Data
            || mpoly_block.kind != BlockKind::Data
        {
            return None;
        }
        if mvert_layout.size == 0 || mloop_layout.size == 0 || mpoly_layout.size == 0 {
            return None;
        }
        if mvert_block.data.len() < totvert.checked_mul(mvert_layout.size)?
            || mloop_block.data.len() < totloop.checked_mul(mloop_layout.size)?
            || mpoly_block.data.len() < totpoly.checked_mul(mpoly_layout.size)?
        {
            return None;
        }
        let co_field = mvert_layout.field("co")?;
        let mut positions = Vec::with_capacity(totvert);
        for index in 0..totvert {
            let base = index * mvert_layout.size + co_field.offset;
            let bytes = mvert_block.data.get(base..base + co_field.size)?;
            positions.push([
                self.header.read_f32(bytes)?,
                self.header.read_f32(&bytes[4..])?,
                self.header.read_f32(&bytes[8..])?,
            ]);
        }
        let v_field = mloop_layout.field("v")?;
        let mut loops = Vec::with_capacity(totloop);
        for index in 0..totloop {
            let base = index * mloop_layout.size + v_field.offset;
            let value = self.read_small_int(mloop_block.data.get(base..base + v_field.size)?)?;
            loops.push(u32::try_from(value).ok()?);
        }
        let loopstart_field = mpoly_layout.field("loopstart")?;
        let totloop_field = mpoly_layout.field("totloop")?;
        let matnr_field = mpoly_layout
            .field("mat_nr")
            .or_else(|| mpoly_layout.field("material_index"))?;
        let flag_field = mpoly_layout.field("flag");
        let mut faces = Vec::with_capacity(totpoly);
        for index in 0..totpoly {
            let base = index * mpoly_layout.size;
            let read_i64 = |field: &Field| -> Option<i64> {
                self.read_small_int(
                    mpoly_block
                        .data
                        .get(base + field.offset..base + field.offset + field.size)?,
                )
            };
            let loopstart = read_i64(loopstart_field)?;
            let count = read_i64(totloop_field)?;
            let material = read_i64(matnr_field).unwrap_or(0);
            let flag = flag_field.and_then(read_i64).unwrap_or(1);
            if loopstart < 0 || count < 0 {
                return None;
            }
            let smooth = (flag & 1) != 0;
            faces.push(RawFace {
                start: loopstart as usize,
                count: count as usize,
                material: i32::try_from(material).unwrap_or(0),
                sharp: !smooth,
            });
        }
        Some(RawMeshData {
            positions,
            loops,
            faces,
        })
    }

    fn mesh_data(&self, mesh_idx: usize, mesh_layout: &StructLayout) -> Option<RawMeshData> {
        let block = self.blocks.get(mesh_idx)?;
        let totvert = usize::try_from(self.field_i32(block.data, mesh_layout, "totvert")?).ok()?;
        let totpoly = usize::try_from(self.field_i32(block.data, mesh_layout, "totpoly")?).ok()?;
        let totloop = usize::try_from(self.field_i32(block.data, mesh_layout, "totloop")?).ok()?;
        if totvert > MAX_VERTICES
            || totpoly > MAX_TRIANGLES
            || totloop > MAX_TRIANGLES.saturating_mul(3)
        {
            return None;
        }
        if let Some(data) =
            self.mesh_data_modern(mesh_idx, mesh_layout, totvert, totpoly, totloop, true)
        {
            return Some(data);
        }
        if let Some(data) =
            self.mesh_data_modern(mesh_idx, mesh_layout, totvert, totpoly, totloop, false)
        {
            return Some(data);
        }
        self.mesh_data_legacy(mesh_idx, mesh_layout, totvert, totpoly, totloop)
    }

    fn mesh_materials(
        &self,
        mesh_idx: usize,
        mesh_layout: &StructLayout,
        id_layout: &StructLayout,
        material_layout: &StructLayout,
    ) -> Vec<Option<Material>> {
        let Some(mesh_block) = self.blocks.get(mesh_idx) else {
            return Vec::new();
        };
        let Some(pointer) = self.field_ptr(mesh_block.data, mesh_layout, "mat") else {
            return Vec::new();
        };
        let Some(array_idx) = self.resolve(mesh_idx, pointer) else {
            return Vec::new();
        };
        let Some(array_block) = self.blocks.get(array_idx) else {
            return Vec::new();
        };
        if array_block.kind != BlockKind::Data {
            return Vec::new();
        }
        let stride = self.header.pointer_size;
        if stride == 0 {
            return Vec::new();
        }
        let slots = (array_block.data.len() / stride).min(65535);
        let mut out = Vec::with_capacity(slots);
        for index in 0..slots {
            let Some(bytes) = array_block.data.get(index * stride..(index + 1) * stride) else {
                break;
            };
            let Some(address) = self.header.read_ptr(bytes) else {
                out.push(None);
                continue;
            };
            let Some(material_idx) = self.resolve(mesh_idx, address) else {
                out.push(None);
                continue;
            };
            let material_block = &self.blocks[material_idx];
            if material_block.kind != BlockKind::Principal || &material_block.code[..2] != b"MA" {
                out.push(None);
                continue;
            }
            let color = match (
                self.field_f32(material_block.data, material_layout, "r"),
                self.field_f32(material_block.data, material_layout, "g"),
                self.field_f32(material_block.data, material_layout, "b"),
                self.field_f32(material_block.data, material_layout, "a"),
            ) {
                (Some(r), Some(g), Some(b), Some(a))
                    if [r, g, b, a].iter().all(|value| value.is_finite()) =>
                {
                    [
                        r.clamp(0.0, 1.0),
                        g.clamp(0.0, 1.0),
                        b.clamp(0.0, 1.0),
                        a.clamp(0.0, 1.0),
                    ]
                }
                _ => [0.8, 0.8, 0.8, 1.0],
            };
            let name = self.id_name(material_block.data, material_layout, id_layout, b"MA");
            out.push(Some(Material {
                key: material_block.old,
                name,
                color,
            }));
        }
        out
    }

    fn object_local(&self, object_data: &[u8], layout: &StructLayout) -> Option<Mat4> {
        let loc = self
            .field_floats::<3>(object_data, layout, "loc")
            .unwrap_or([0.0; 3]);
        let scale = self
            .field_floats::<3>(object_data, layout, "size")
            .unwrap_or([1.0; 3]);
        if [loc[0], loc[1], loc[2], scale[0], scale[1], scale[2]]
            .iter()
            .any(|value| !value.is_finite())
        {
            return None;
        }
        let mode = self.field_i16(object_data, layout, "rotmode").unwrap_or(1);
        let rotation = match mode {
            0 => rotation_quat(
                self.field_floats::<4>(object_data, layout, "quat")
                    .unwrap_or([1.0, 0.0, 0.0, 0.0]),
            ),
            -1 | 7 => rotation_axis_angle(
                self.field_floats::<3>(object_data, layout, "rotAxis")
                    .unwrap_or([0.0, 0.0, 1.0]),
                self.field_f32(object_data, layout, "rotAngle")
                    .unwrap_or(0.0),
            ),
            _ => rotation_euler(
                self.field_floats::<3>(object_data, layout, "rot")
                    .unwrap_or([0.0; 3]),
                mode,
            ),
        };
        Some(local_matrix(&rotation, scale, loc))
    }

    fn object_world(
        &self,
        index: usize,
        layout: &StructLayout,
        visiting: &mut HashSet<usize>,
        depth: usize,
    ) -> Option<Mat4> {
        if depth > 64 || !visiting.insert(index) {
            return None;
        }
        let block = self.blocks.get(index)?;
        let local = self.object_local(block.data, layout)?;
        let parent_addr = self.field_ptr(block.data, layout, "parent").unwrap_or(0);
        let world = if parent_addr != 0 {
            if let Some(parent_idx) = self.resolve(index, parent_addr) {
                let parent_block = &self.blocks[parent_idx];
                if parent_block.kind == BlockKind::Principal && &parent_block.code[..2] == b"OB" {
                    match self.object_world(parent_idx, layout, visiting, depth + 1) {
                        Some(parent_world) => {
                            let parent_inverse = self
                                .field_floats::<16>(block.data, layout, "parentinv")
                                .filter(|matrix| matrix.iter().all(|value| value.is_finite()))
                                .unwrap_or(IDENTITY);
                            matrix_mul(&matrix_mul(&parent_world, &parent_inverse), &local)
                        }
                        None => local,
                    }
                } else {
                    local
                }
            } else {
                local
            }
        } else {
            local
        };
        visiting.remove(&index);
        Some(world)
    }

    fn extract_mesh(
        &self,
        object_idx: usize,
        object_layout: &StructLayout,
        mesh_idx: usize,
        mesh_layout: &StructLayout,
        id_layout: &StructLayout,
        material_layout: &StructLayout,
        name: String,
    ) -> Option<ExtractedMesh> {
        let raw = self.mesh_data(mesh_idx, mesh_layout)?;
        if raw.positions.is_empty() || raw.faces.is_empty() {
            return None;
        }
        let mut visiting = HashSet::new();
        let world = self.object_world(object_idx, object_layout, &mut visiting, 0)?;
        if world.iter().any(|value| !value.is_finite()) {
            return None;
        }
        let reverse = determinant3(&world) < 0.0;
        let positions: Vec<[f32; 3]> = raw
            .positions
            .into_iter()
            .map(|point| y_up(transform_point(&world, point)))
            .collect();
        let mut faces = Vec::with_capacity(raw.faces.len());
        let mut triangles = 0_usize;
        for raw_face in raw.faces {
            if raw_face.count < 3 {
                continue;
            }
            let end = raw_face.start.checked_add(raw_face.count)?;
            let corner_slice = raw.loops.get(raw_face.start..end)?;
            let mut corners = Vec::with_capacity(corner_slice.len());
            let mut valid = true;
            for &corner in corner_slice {
                let position = positions.get(corner as usize)?;
                if !position.iter().all(|value| value.is_finite()) {
                    valid = false;
                    break;
                }
                corners.push(corner);
            }
            if !valid {
                continue;
            }
            if reverse {
                corners.reverse();
            }
            triangles = triangles.checked_add(corners.len().saturating_sub(2))?;
            if triangles > MAX_TRIANGLES {
                return None;
            }
            let material = usize::try_from(raw_face.material)
                .ok()
                .unwrap_or(usize::MAX);
            faces.push(ExtractedFace {
                corners,
                material,
                smooth: !raw_face.sharp,
            });
        }
        if faces.is_empty() {
            return None;
        }
        let slots = self.mesh_materials(mesh_idx, mesh_layout, id_layout, material_layout);
        Some(ExtractedMesh {
            name,
            positions,
            faces,
            slots,
        })
    }

    fn extract_model(&self) -> Result<BlendModel> {
        let object_layout = self
            .layout_by_name("Object")
            .ok_or_else(|| invalid("Blender file has no Object structure"))?;
        let id_layout = self
            .layout_by_name("ID")
            .ok_or_else(|| invalid("Blender file has no ID structure"))?;
        let mesh_layout = self
            .layout_by_name("Mesh")
            .ok_or_else(|| invalid("Blender file has no Mesh structure"))?;
        let material_layout = self
            .layout_by_name("Material")
            .ok_or_else(|| invalid("Blender file has no Material structure"))?;
        let mut extracted = Vec::new();
        for (index, block) in self.blocks.iter().enumerate() {
            if block.kind != BlockKind::Principal || &block.code[..2] != b"OB" {
                continue;
            }
            if self.struct_name_of_block(block) != Some("Object") {
                continue;
            }
            if self
                .field_i16(block.data, &object_layout, "type")
                .unwrap_or(0)
                != 1
            {
                continue;
            }
            let Some(data_addr) = self.field_ptr(block.data, &object_layout, "data") else {
                continue;
            };
            let Some(mesh_idx) = self.resolve(index, data_addr) else {
                continue;
            };
            let mesh_block = &self.blocks[mesh_idx];
            if mesh_block.kind != BlockKind::Principal || &mesh_block.code[..2] != b"ME" {
                continue;
            }
            if self.struct_name_of_block(mesh_block) != Some("Mesh") {
                continue;
            }
            let name = self.id_name(block.data, &object_layout, &id_layout, b"OB");
            if let Some(mesh) = self.extract_mesh(
                index,
                &object_layout,
                mesh_idx,
                &mesh_layout,
                &id_layout,
                &material_layout,
                name,
            ) {
                extracted.push(mesh);
            }
        }
        finalize(extracted)
    }
}

fn finalize(extracted: Vec<ExtractedMesh>) -> Result<BlendModel> {
    let mut materials = Vec::new();
    let mut material_index: HashMap<u64, u32> = HashMap::new();
    let mut meshes = Vec::new();
    let mut total_vertices = 0_usize;
    let mut total_triangles = 0_usize;
    for mesh in extracted {
        let mut faces = Vec::with_capacity(mesh.faces.len());
        for face in mesh.faces {
            let material = self_material_for_slot(
                &mesh.slots,
                face.material,
                &mut materials,
                &mut material_index,
            );
            let triangles = face.corners.len().saturating_sub(2);
            total_triangles = total_triangles.saturating_add(triangles);
            if total_triangles > MAX_TRIANGLES {
                return Err(invalid("model exceeds geometry limits"));
            }
            faces.push(Face {
                corners: face.corners,
                material,
                smooth: face.smooth,
            });
        }
        if faces.is_empty() {
            continue;
        }
        total_vertices = total_vertices.saturating_add(mesh.positions.len());
        if total_vertices > MAX_VERTICES {
            return Err(invalid("model exceeds geometry limits"));
        }
        meshes.push(MeshModel {
            name: mesh.name,
            positions: mesh.positions,
            faces,
        });
    }
    if meshes.is_empty()
        || meshes.iter().all(|mesh| {
            !mesh
                .positions
                .iter()
                .any(|p| p.iter().all(|v| v.is_finite()))
        })
    {
        return Err(invalid("model contains no usable geometry"));
    }
    Ok(BlendModel { meshes, materials })
}

fn self_material_for_slot(
    slots: &[Option<Material>],
    slot: usize,
    materials: &mut Vec<Material>,
    index: &mut HashMap<u64, u32>,
) -> Option<u32> {
    let material = slots.get(slot)?.as_ref()?;
    if let Some(&existing) = index.get(&material.key) {
        return Some(existing);
    }
    let next = u32::try_from(materials.len()).ok()?;
    materials.push(material.clone());
    index.insert(material.key, next);
    Some(next)
}

impl BlendModel {
    fn probe(&self) -> Result<Probe> {
        let mut min = [f32::INFINITY; 3];
        let mut max = [f32::NEG_INFINITY; 3];
        let mut found = false;
        let mut vertices = 0_u64;
        let mut triangles = 0_u64;
        for mesh in &self.meshes {
            vertices = vertices.saturating_add(mesh.positions.len() as u64);
            for face in &mesh.faces {
                triangles = triangles.saturating_add(face.corners.len().saturating_sub(2) as u64);
            }
            for position in &mesh.positions {
                if position.iter().all(|value| value.is_finite()) {
                    found = true;
                    for axis in 0..3 {
                        min[axis] = min[axis].min(position[axis]);
                        max[axis] = max[axis].max(position[axis]);
                    }
                }
            }
        }
        if !found {
            return Err(invalid("model contains no usable geometry"));
        }
        Ok(Probe {
            format: "blend".to_string(),
            meshes: self.meshes.len() as u32,
            vertices,
            triangles,
            materials: self.materials.len() as u32,
            animations: 0,
            width: (max[0] - min[0]) as f64,
            height: (max[1] - min[1]) as f64,
            depth: (max[2] - min[2]) as f64,
        })
    }
}

fn extract_model(path: &Path) -> Result<BlendModel> {
    let outcome = catch_unwind(AssertUnwindSafe(|| -> Result<BlendModel> {
        let data = read_blend_bytes(path)?;
        let header = parse_header(&data)?;
        let blocks = parse_blocks(&data, &header)?;
        let dna_block = blocks
            .iter()
            .find(|block| &block.code == b"DNA1")
            .ok_or_else(|| invalid("Blender file has no DNA block"))?;
        let dna = parse_dna(dna_block.data, header.big_endian)?;
        let file = BlendFile::new(header, dna, blocks);
        file.extract_model()
    }));
    match outcome {
        Ok(result) => result,
        Err(_) => Err(invalid("failed to parse Blender geometry")),
    }
}

pub(crate) fn probe(path: &Path) -> Result<Probe> {
    extract_model(path)?.probe()
}

fn normalize(v: [f64; 3]) -> Option<[f64; 3]> {
    let length = (v[0] * v[0] + v[1] * v[1] + v[2] * v[2]).sqrt();
    if !length.is_finite() || length <= 1.0e-20 {
        None
    } else {
        Some([v[0] / length, v[1] / length, v[2] / length])
    }
}

fn encode_glb(model: &BlendModel) -> Result<Vec<u8>> {
    let mut bin: Vec<u8> = Vec::new();
    let mut views: Vec<Value> = Vec::new();
    let mut accessors: Vec<Value> = Vec::new();
    let mut gltf_meshes: Vec<Value> = Vec::new();
    let mut nodes: Vec<Value> = Vec::new();
    let mut total_vertices = 0_usize;
    let mut total_triangles = 0_usize;

    let append_view =
        |bin: &mut Vec<u8>, views: &mut Vec<Value>, bytes: &[u8], target: u32| -> Result<usize> {
            while bin.len() % 4 != 0 {
                bin.push(0);
            }
            let offset = bin.len();
            bin.extend_from_slice(bytes);
            let index = views.len();
            views.push(json!({
                "buffer": 0,
                "byteOffset": offset,
                "byteLength": bytes.len(),
                "target": target
            }));
            Ok(index)
        };

    for mesh in &model.meshes {
        let source_count = mesh.positions.len();
        if source_count == 0 {
            continue;
        }
        let mut smooth_accum = vec![[0.0_f64; 3]; source_count];
        let mut face_normals: Vec<([f32; 3], [f64; 3])> = Vec::with_capacity(mesh.faces.len());
        for face in &mesh.faces {
            let mut normal = [0.0_f64; 3];
            let corners = &face.corners;
            let count = corners.len();
            for index in 0..count {
                let a = mesh.positions[corners[index] as usize];
                let b = mesh.positions[corners[(index + 1) % count] as usize];
                let (ax, ay, az) = (a[0] as f64, a[1] as f64, a[2] as f64);
                let (bx, by, bz) = (b[0] as f64, b[1] as f64, b[2] as f64);
                normal[0] += (ay - by) * (az + bz);
                normal[1] += (az - bz) * (ax + bx);
                normal[2] += (ax - bx) * (ay + by);
            }
            let normal = if normal.iter().all(|value| value.is_finite()) {
                normal
            } else {
                [0.0, 0.0, 0.0]
            };
            let unit = normalize(normal).unwrap_or([0.0, 1.0, 0.0]);
            face_normals.push(([unit[0] as f32, unit[1] as f32, unit[2] as f32], normal));
            if face.smooth {
                for &corner in corners {
                    if let Some(accum) = smooth_accum.get_mut(corner as usize) {
                        accum[0] += normal[0];
                        accum[1] += normal[1];
                        accum[2] += normal[2];
                    }
                }
            }
        }

        let mut positions_out: Vec<f32> = Vec::with_capacity(source_count * 3);
        let mut normals_out: Vec<f32> = Vec::with_capacity(source_count * 3);
        for index in 0..source_count {
            let position = mesh.positions[index];
            positions_out.extend_from_slice(&position);
            let normal = normalize(smooth_accum[index])
                .map(|n| [n[0] as f32, n[1] as f32, n[2] as f32])
                .unwrap_or([0.0, 1.0, 0.0]);
            normals_out.extend_from_slice(&normal);
        }
        let mut buckets: BTreeMap<i64, Vec<u32>> = BTreeMap::new();
        let mut vertex_count = source_count;
        for (face_index, face) in mesh.faces.iter().enumerate() {
            let (flat_normal, _) = face_normals[face_index];
            let key = face.material.map(i64::from).unwrap_or(-1);
            let indices = buckets.entry(key).or_default();
            let corners = &face.corners;
            let tri_indices: Vec<u32> = if face.smooth {
                corners.clone()
            } else {
                let needed = vertex_count.saturating_add(corners.len());
                if needed > MAX_VERTICES {
                    return Err(invalid("model exceeds geometry limits"));
                }
                let mut replacements = Vec::with_capacity(corners.len());
                for &corner in corners {
                    let position = mesh.positions[corner as usize];
                    positions_out.extend_from_slice(&position);
                    normals_out.extend_from_slice(&flat_normal);
                    replacements.push(vertex_count as u32);
                    vertex_count += 1;
                }
                replacements
            };
            for corner_pair in tri_indices[1..].windows(2) {
                indices.extend_from_slice(&[tri_indices[0], corner_pair[0], corner_pair[1]]);
            }
            total_triangles = total_triangles.saturating_add(tri_indices.len().saturating_sub(2));
            if total_triangles > MAX_TRIANGLES {
                return Err(invalid("model exceeds geometry limits"));
            }
        }
        if buckets.is_empty() || vertex_count == 0 {
            continue;
        }
        if total_vertices.saturating_add(vertex_count) > MAX_VERTICES {
            return Err(invalid("model exceeds geometry limits"));
        }
        total_vertices = total_vertices.saturating_add(vertex_count);
        let mut min = [f32::INFINITY; 3];
        let mut max = [f32::NEG_INFINITY; 3];
        for chunk in positions_out.chunks_exact(3) {
            for axis in 0..3 {
                min[axis] = min[axis].min(chunk[axis]);
                max[axis] = max[axis].max(chunk[axis]);
            }
        }
        let mut position_bytes = Vec::with_capacity(positions_out.len() * 4);
        for value in &positions_out {
            position_bytes.extend_from_slice(&value.to_le_bytes());
        }
        let position_view = append_view(&mut bin, &mut views, &position_bytes, 34962)?;
        let position_accessor = accessors.len();
        accessors.push(json!({
            "bufferView": position_view,
            "componentType": 5126,
            "count": vertex_count,
            "type": "VEC3",
            "min": [min[0] as f64, min[1] as f64, min[2] as f64],
            "max": [max[0] as f64, max[1] as f64, max[2] as f64]
        }));
        let mut normal_bytes = Vec::with_capacity(normals_out.len() * 4);
        for value in &normals_out {
            normal_bytes.extend_from_slice(&value.to_le_bytes());
        }
        let normal_view = append_view(&mut bin, &mut views, &normal_bytes, 34962)?;
        let normal_accessor = accessors.len();
        accessors.push(json!({
            "bufferView": normal_view,
            "componentType": 5126,
            "count": vertex_count,
            "type": "VEC3"
        }));
        let mut primitives = Vec::new();
        for (key, indices) in buckets {
            if indices.is_empty() {
                continue;
            }
            let mut index_bytes = Vec::with_capacity(indices.len() * 4);
            for value in &indices {
                index_bytes.extend_from_slice(&value.to_le_bytes());
            }
            let index_view = append_view(&mut bin, &mut views, &index_bytes, 34963)?;
            let index_accessor = accessors.len();
            accessors.push(json!({
                "bufferView": index_view,
                "componentType": 5125,
                "count": indices.len(),
                "type": "SCALAR"
            }));
            let mut primitive = json!({
                "attributes": {
                    "POSITION": position_accessor,
                    "NORMAL": normal_accessor
                },
                "indices": index_accessor,
                "mode": 4
            });
            if key >= 0 {
                if (key as usize) < model.materials.len() {
                    primitive["material"] = json!(key as usize);
                }
            }
            primitives.push(primitive);
        }
        let mesh_index = gltf_meshes.len();
        gltf_meshes.push(json!({
            "name": mesh.name,
            "primitives": primitives
        }));
        nodes.push(json!({
            "name": mesh.name,
            "mesh": mesh_index
        }));
    }

    if gltf_meshes.is_empty() {
        return Err(invalid("model contains no usable geometry"));
    }
    let bin_length = bin.len();
    while bin.len() % 4 != 0 {
        bin.push(0);
    }
    let materials: Vec<Value> = model
        .materials
        .iter()
        .map(|material| {
            json!({
                "name": material.name,
                "pbrMetallicRoughness": {
                    "baseColorFactor": [
                        material.color[0] as f64,
                        material.color[1] as f64,
                        material.color[2] as f64,
                        material.color[3] as f64
                    ],
                    "metallicFactor": 0.0,
                    "roughnessFactor": 0.85
                },
                "doubleSided": true
            })
        })
        .collect();
    let node_indices: Vec<usize> = (0..nodes.len()).collect();
    let document = json!({
        "asset": {
            "version": "2.0",
            "generator": "yafm-model"
        },
        "scene": 0,
        "scenes": [{ "nodes": node_indices }],
        "nodes": nodes,
        "meshes": gltf_meshes,
        "materials": materials,
        "accessors": accessors,
        "bufferViews": views,
        "buffers": [{ "byteLength": bin_length }]
    });
    let mut json_bytes =
        serde_json::to_vec(&document).map_err(|error| invalid(&error.to_string()))?;
    while json_bytes.len() % 4 != 0 {
        json_bytes.push(b' ');
    }
    let total = 12_usize
        .checked_add(8)
        .and_then(|value| value.checked_add(json_bytes.len()))
        .and_then(|value| value.checked_add(8))
        .and_then(|value| value.checked_add(bin.len()))
        .ok_or_else(|| invalid("GLB file is too large"))?;
    let total_u32 = u32::try_from(total).map_err(|_| invalid("GLB file is too large"))?;
    let mut output = Vec::with_capacity(total);
    output.extend_from_slice(b"glTF");
    output.extend_from_slice(&2_u32.to_le_bytes());
    output.extend_from_slice(&total_u32.to_le_bytes());
    output.extend_from_slice(&(json_bytes.len() as u32).to_le_bytes());
    output.extend_from_slice(&0x4E4F_534A_u32.to_le_bytes());
    output.extend_from_slice(&json_bytes);
    output.extend_from_slice(&(bin.len() as u32).to_le_bytes());
    output.extend_from_slice(&0x004E_4942_u32.to_le_bytes());
    output.extend_from_slice(&bin);
    Ok(output)
}

pub(crate) fn glb(path: &Path) -> Result<Vec<u8>> {
    let model = extract_model(path)?;
    encode_glb(&model)
}
