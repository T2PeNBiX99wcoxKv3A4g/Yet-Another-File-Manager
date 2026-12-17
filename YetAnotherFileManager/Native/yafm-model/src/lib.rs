//! 3D model probing and CPU-rendered thumbnail generation.
//!
//! The crate parses a broad set of interchange formats into one small scene representation,
//! renders that scene with a perspective z-buffered software rasterizer and reports model
//! statistics for the managed side. It has no GPU, Assimp or Blender dependency.

mod formats;
mod math;
mod render;

use std::fmt;
use std::fs::File;
use std::io::Read;
use std::path::Path;

use serde::Serialize;

pub(crate) const MAX_FILE_BYTES: usize = 256 * 1024 * 1024;
pub(crate) const MAX_VERTICES: usize = 4_000_000;
pub(crate) const MAX_TRIANGLES: usize = 8_000_000;

#[derive(Debug)]
pub enum ModelError {
    Io(std::io::Error),
    Invalid(String),
    Unsupported(String),
}

impl fmt::Display for ModelError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::Io(error) => write!(f, "{error}"),
            Self::Invalid(message) | Self::Unsupported(message) => f.write_str(message),
        }
    }
}

impl std::error::Error for ModelError {}

impl From<std::io::Error> for ModelError {
    fn from(error: std::io::Error) -> Self {
        Self::Io(error)
    }
}

pub(crate) type Result<T> = std::result::Result<T, ModelError>;

#[derive(Debug, Clone)]
pub struct Primitive {
    /// Triangle list, three indices per triangle.
    pub indices: Vec<u32>,
    pub material: Option<usize>,
}

#[derive(Debug, Clone)]
pub struct Mesh {
    pub positions: Vec<[f32; 3]>,
    pub normals: Option<Vec<[f32; 3]>>,
    pub colors: Option<Vec<[f32; 4]>>,
    pub primitives: Vec<Primitive>,
}

impl Mesh {
    pub fn new(positions: Vec<[f32; 3]>) -> Self {
        Self {
            positions,
            normals: None,
            colors: None,
            primitives: Vec::new(),
        }
    }
}

#[derive(Debug, Clone)]
pub struct Scene {
    pub format: String,
    pub meshes: Vec<Mesh>,
    /// RGBA base colors, usually straight alpha in display space.
    pub materials: Vec<[f32; 4]>,
    pub animations: u32,
}

impl Scene {
    pub fn new(format: impl Into<String>) -> Self {
        Self {
            format: format.into(),
            meshes: Vec::new(),
            materials: Vec::new(),
            animations: 0,
        }
    }

    pub fn triangle_count(&self) -> u64 {
        self.meshes
            .iter()
            .flat_map(|mesh| mesh.primitives.iter())
            .map(|primitive| (primitive.indices.len() / 3) as u64)
            .sum()
    }

    pub fn bounds(&self) -> Option<([f32; 3], [f32; 3])> {
        let mut min = [f32::INFINITY; 3];
        let mut max = [f32::NEG_INFINITY; 3];
        let mut found = false;
        for mesh in &self.meshes {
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
        found.then_some((min, max))
    }

    pub fn probe(&self) -> Result<Probe> {
        let (min, max) = self
            .bounds()
            .ok_or_else(|| ModelError::Invalid("model has no valid vertices".into()))?;
        let vertices = self
            .meshes
            .iter()
            .map(|mesh| mesh.positions.len() as u64)
            .sum();
        Ok(Probe {
            format: self.format.clone(),
            meshes: self.meshes.len() as u32,
            vertices,
            triangles: self.triangle_count(),
            materials: self.materials.len() as u32,
            animations: self.animations,
            width: (max[0] - min[0]) as f64,
            height: (max[1] - min[1]) as f64,
            depth: (max[2] - min[2]) as f64,
        })
    }

    /// Drops invalid triangles and mismatched attribute arrays, enforcing the scene caps.
    pub(crate) fn finish(mut self) -> Result<Self> {
        let mut meshes = Vec::new();
        let mut total_vertices = 0_usize;
        let mut total_triangles = 0_usize;
        for mut mesh in self.meshes.drain(..) {
            if mesh.positions.len() > MAX_VERTICES {
                return Err(ModelError::Invalid("too many vertices".into()));
            }
            if mesh
                .normals
                .as_ref()
                .is_some_and(|normals| normals.len() != mesh.positions.len())
            {
                mesh.normals = None;
            }
            if mesh
                .colors
                .as_ref()
                .is_some_and(|colors| colors.len() != mesh.positions.len())
            {
                mesh.colors = None;
            }
            let positions = &mesh.positions;
            for primitive in &mut mesh.primitives {
                let indices = std::mem::take(&mut primitive.indices);
                let mut kept = Vec::with_capacity(indices.len());
                for chunk in indices.chunks_exact(3) {
                    let valid = chunk.iter().all(|&index| {
                        let Some(position) = positions.get(index as usize) else {
                            return false;
                        };
                        position.iter().all(|value| value.is_finite())
                    });
                    if valid {
                        kept.extend_from_slice(chunk);
                    }
                }
                primitive.indices = kept;
            }
            mesh.primitives
                .retain(|primitive| !primitive.indices.is_empty());
            if mesh.primitives.is_empty() || mesh.positions.is_empty() {
                continue;
            }
            let vertices = mesh.positions.len();
            let triangles = mesh
                .primitives
                .iter()
                .map(|primitive| primitive.indices.len() / 3)
                .sum::<usize>();
            total_vertices = total_vertices.saturating_add(vertices);
            total_triangles = total_triangles.saturating_add(triangles);
            if total_vertices > MAX_VERTICES || total_triangles > MAX_TRIANGLES {
                return Err(ModelError::Invalid("model exceeds geometry limits".into()));
            }
            meshes.push(mesh);
        }
        self.meshes = meshes;
        if self.meshes.is_empty() || self.bounds().is_none() {
            return Err(ModelError::Invalid("model contains no usable geometry".into()));
        }
        Ok(self)
    }
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Probe {
    pub format: String,
    pub meshes: u32,
    pub vertices: u64,
    pub triangles: u64,
    pub materials: u32,
    pub animations: u32,
    pub width: f64,
    pub height: f64,
    pub depth: f64,
}

pub(crate) fn read_limited(path: &Path) -> Result<Vec<u8>> {
    let file = File::open(path)?;
    let metadata = file.metadata()?;
    if metadata.len() > MAX_FILE_BYTES as u64 {
        return Err(ModelError::Invalid("model file is too large".into()));
    }
    let mut data = Vec::with_capacity(metadata.len().min(16 * 1024 * 1024) as usize);
    file.take(MAX_FILE_BYTES as u64 + 1).read_to_end(&mut data)?;
    if data.len() > MAX_FILE_BYTES {
        return Err(ModelError::Invalid("model file is too large".into()));
    }
    Ok(data)
}

/// Parses a model file and returns its scene.
pub fn parse_file(path: &Path) -> Result<Scene> {
    let data = read_limited(path)?;
    if data.is_empty() {
        return Err(ModelError::Invalid("model file is empty".into()));
    }
    let extension = path
        .extension()
        .and_then(|value| value.to_str())
        .unwrap_or_default()
        .to_ascii_lowercase();
    let scene = match extension.as_str() {
        "stl" => formats::stl::parse(&data)?,
        "obj" => formats::obj::parse(path, &data)?,
        "ply" => formats::ply::parse(&data)?,
        "gltf" => formats::gltf::parse_gltf(path, &data)?,
        "glb" | "vrm" => formats::gltf::parse_glb(&data)?,
        "3mf" => formats::threemf::parse(&data)?,
        "off" => formats::off::parse(&data)?,
        "fbx" => formats::fbx::parse(&data)?,
        "dae" => formats::dae::parse(&data)?,
        "3ds" => formats::threeds::parse(&data)?,
        "amf" => formats::amf::parse(&data)?,
        _ => {
            return Err(ModelError::Unsupported(format!(
                "unsupported model format: {extension}"
            )))
        }
    };
    let mut scene = scene.finish()?;
    if scene.format.is_empty() {
        scene.format = match extension.as_str() {
            "vrm" => "glb".into(),
            other => other.into(),
        };
    }
    Ok(scene)
}

/// Parses `path` and returns its metadata as a [`Probe`].
pub fn probe(path: &Path) -> Result<Probe> {
    if is_blend(path) {
        return formats::blend::probe(path);
    }
    parse_file(path)?.probe()
}

/// Parses `path` and renders a transparent PNG thumbnail fitted into `size` x `size`.
pub fn thumbnail_png(path: &Path, size: u32) -> Result<Vec<u8>> {
    let size = size.clamp(16, 1024) as u32;
    if is_blend(path) {
        return formats::blend::thumbnail_png(path, size);
    }
    let scene = parse_file(path)?;
    render::render_png(&scene, size)
}

/// Parses a `.blend` file's mesh geometry and encodes it as a binary glTF (GLB) document.
///
/// Geometry is exported in glTF's Y-up coordinate space with object transforms applied and
/// computed normals. Like the other formats, results are capped by [`MAX_VERTICES`] and
/// [`MAX_TRIANGLES`]. Returns an error if the file has no usable mesh geometry.
pub fn glb(path: &Path) -> Result<Vec<u8>> {
    if is_blend(path) {
        return formats::blend::glb(path);
    }
    Err(ModelError::Unsupported(
        "GLB export is only supported for .blend files".into(),
    ))
}

fn is_blend(path: &Path) -> bool {
    path.extension()
        .and_then(|value| value.to_str())
        .is_some_and(|extension| extension.eq_ignore_ascii_case("blend"))
}
