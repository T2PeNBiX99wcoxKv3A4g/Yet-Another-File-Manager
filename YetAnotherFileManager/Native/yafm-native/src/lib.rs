//! Bulk filesystem work for YetAnotherFileManager.
//!
//! The library is split by job: the gallery scan, archive creation, thumbnails, and measuring or
//! deleting a tree. Each job is reached through a small C ABI, so its entry point sits at the top of
//! the module and the buffers it hands out are released with [`yafm_free`]. Whole archives are the
//! one job that has a set of entry points of its own: `archive_ffi` opens, lists, extracts and
//! creates them on top of the `yafm-archive` engine. Picture thumbnails are decoded and encoded as
//! WebP by the `yafm-media` engine through `yafm_thumbnail`, and `yafm_image_png` exports a
//! clipboard copy as PNG. Video probing,
//! PNG frame thumbnails and progressive WebM streaming live in the `yafm-video` engine behind the
//! `yafm_video_*` exports in `src/video.rs`. 3D model probing and PNG thumbnails live in the
//! `yafm-model` engine behind the `yafm_model_*` exports in `src/model.rs`.

mod archive;
mod archive_ffi;
mod gallery;
mod model;
mod seven;
mod thumb;
mod tree;
mod video;

/// Splits the `\0` separated paths a caller passes as one UTF-16 string.
pub(crate) fn split_paths(joined: &str) -> Vec<&str> {
    joined.split('\0').filter(|value| !value.is_empty()).collect()
}

/// Frees a buffer the library returned to the caller.
#[no_mangle]
pub unsafe extern "C" fn yafm_free(pointer: *mut u8, length: usize) {
    if !pointer.is_null() && length > 0 {
        drop(Vec::from_raw_parts(pointer, length, length));
    }
}
