//! The 3D model engine's C ABI: probe metadata JSON and render PNG thumbnails.
//!
//! Paths arrive as UTF-16 pointer/length pairs. Returned JSON and PNG buffers are allocated
//! with the Rust allocator and released with [`crate::yafm_free`]. Status codes follow the
//! video ABI: `0` success, `-1` bad arguments, `-2` invalid path and `-3` parse/engine failure
//! or panic.

use std::panic::{catch_unwind, AssertUnwindSafe};
use std::path::Path;
use std::ptr::null_mut;

const BAD_ARGUMENT: i32 = -1;
const BAD_PATH: i32 = -2;
const FAILED: i32 = -3;

unsafe fn utf16_path(pointer: *const u16, length: usize) -> Result<String, i32> {
    if pointer.is_null() || length == 0 {
        return Err(BAD_PATH);
    }
    let units = std::slice::from_raw_parts(pointer, length);
    let text = String::from_utf16(units).map_err(|_| BAD_PATH)?;
    if text.is_empty() || text.contains('\0') {
        return Err(BAD_PATH);
    }
    Ok(text)
}

unsafe fn give_bytes(bytes: Vec<u8>, out_ptr: *mut *mut u8, out_len: *mut usize) {
    let mut boxed = bytes.into_boxed_slice();
    *out_len = boxed.len();
    *out_ptr = boxed.as_mut_ptr();
    std::mem::forget(boxed);
}

fn caught(body: impl FnOnce() -> i32) -> i32 {
    catch_unwind(AssertUnwindSafe(body)).unwrap_or(FAILED)
}

fn reset_outputs(out_ptr: *mut *mut u8, out_len: *mut usize) {
    if !out_ptr.is_null() {
        unsafe { *out_ptr = null_mut() };
    }
    if !out_len.is_null() {
        unsafe { *out_len = 0 };
    }
}

/// Probes `path_utf16` and returns UTF-8 JSON in `*out_ptr`/`*out_len`.
///
/// Keys are `format`, `meshes`, `vertices`, `triangles`, `materials`, `animations`, `width`,
/// `height` and `depth`. Returns `0` on success and a negative value on failure.
#[no_mangle]
pub unsafe extern "C" fn yafm_model_probe(
    path_utf16: *const u16,
    path_len: usize,
    out_ptr: *mut *mut u8,
    out_len: *mut usize,
) -> i32 {
    reset_outputs(out_ptr, out_len);
    if path_utf16.is_null() || out_ptr.is_null() || out_len.is_null() {
        return BAD_ARGUMENT;
    }
    caught(|| {
        let path = match utf16_path(path_utf16, path_len) {
            Ok(path) => path,
            Err(code) => return code,
        };
        let info = match yafm_model::probe(Path::new(&path)) {
            Ok(info) => info,
            Err(_) => return FAILED,
        };
        match serde_json::to_vec(&info) {
            Ok(json) => {
                give_bytes(json, out_ptr, out_len);
                0
            }
            Err(_) => FAILED,
        }
    })
}

/// Renders a transparent PNG thumbnail of `path_utf16` into `*out_ptr`/`*out_len`.
///
/// `size` is clamped to 16..1024. Returns `0` on success and a negative value on failure.
#[no_mangle]
pub unsafe extern "C" fn yafm_model_thumbnail(
    path_utf16: *const u16,
    path_len: usize,
    size: u32,
    out_ptr: *mut *mut u8,
    out_len: *mut usize,
) -> i32 {
    reset_outputs(out_ptr, out_len);
    if path_utf16.is_null() || out_ptr.is_null() || out_len.is_null() {
        return BAD_ARGUMENT;
    }
    caught(|| {
        let path = match utf16_path(path_utf16, path_len) {
            Ok(path) => path,
            Err(code) => return code,
        };
        match yafm_model::thumbnail_png(Path::new(&path), size.clamp(16, 1024)) {
            Ok(png) => {
                give_bytes(png, out_ptr, out_len);
                0
            }
            Err(_) => FAILED,
        }
    })
}

/// Parses a `.blend` file's mesh geometry and returns a binary glTF (GLB) document in
/// `*out_ptr`/`*out_len`.
///
/// Returns `0` on success and a negative value when the arguments are invalid, the path is
/// bad, or the file has no usable mesh geometry. The caller must release the buffer with
/// [`crate::yafm_free`].
#[no_mangle]
pub unsafe extern "C" fn yafm_model_glb(
    path_utf16: *const u16,
    path_len: usize,
    out_ptr: *mut *mut u8,
    out_len: *mut usize,
) -> i32 {
    reset_outputs(out_ptr, out_len);
    if path_utf16.is_null() || out_ptr.is_null() || out_len.is_null() {
        return BAD_ARGUMENT;
    }
    caught(|| {
        let path = match utf16_path(path_utf16, path_len) {
            Ok(path) => path,
            Err(code) => return code,
        };
        match yafm_model::glb(Path::new(&path)) {
            Ok(glb) => {
                give_bytes(glb, out_ptr, out_len);
                0
            }
            Err(_) => FAILED,
        }
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::path::PathBuf;

    fn fixture(name: &str) -> PathBuf {
        Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("../yafm-model/tests/fixtures")
            .join(name)
    }

    fn utf16(value: &str) -> Vec<u16> {
        value.encode_utf16().collect()
    }

    unsafe fn take_bytes(pointer: *mut u8, length: usize) -> Vec<u8> {
        let bytes = std::slice::from_raw_parts(pointer, length).to_vec();
        crate::yafm_free(pointer, length);
        bytes
    }

    fn png_size(bytes: &[u8]) -> (u32, u32) {
        assert_eq!(&bytes[..8], b"\x89PNG\r\n\x1a\n");
        let decoder = png::Decoder::new(std::io::Cursor::new(bytes));
        let reader = decoder.read_info().expect("PNG header");
        let info = reader.info();
        (info.width, info.height)
    }

    #[test]
    fn probe_returns_camel_case_json() {
        let path = utf16(fixture("sample.glb").to_str().unwrap());
        let mut pointer = null_mut();
        let mut length = 0_usize;
        let status =
            unsafe { yafm_model_probe(path.as_ptr(), path.len(), &mut pointer, &mut length) };
        assert_eq!(status, 0);
        assert!(!pointer.is_null());
        let bytes = unsafe { take_bytes(pointer, length) };
        let value: serde_json::Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(value["format"], "glb");
        assert_eq!(value["meshes"], 2);
        assert_eq!(value["vertices"], 12);
        assert_eq!(value["triangles"], 16);
        assert_eq!(value["materials"], 1);
        assert!(value.get("animations").is_some());
        assert!(value["width"].as_f64().unwrap() > 0.0);
        assert!(value["height"].as_f64().unwrap() > 0.0);
        assert!(value["depth"].as_f64().unwrap() > 0.0);
        for key in [
            "format",
            "meshes",
            "vertices",
            "triangles",
            "materials",
            "animations",
            "width",
            "height",
            "depth",
        ] {
            assert!(value.get(key).is_some(), "missing {key}");
        }
        assert!(value.get("durationMs").is_none());
    }

    #[test]
    fn thumbnail_returns_png_and_clamps_size() {
        for (name, requested, expected) in [
            ("sample.obj", 96_u32, 96_u32),
            ("sample.fbx", 0, 16),
            ("sample.stl", 4096, 1024),
            ("sample.blend", 48, 48),
        ] {
            let path = utf16(fixture(name).to_str().unwrap());
            let mut pointer = null_mut();
            let mut length = 0_usize;
            let status = unsafe {
                yafm_model_thumbnail(
                    path.as_ptr(),
                    path.len(),
                    requested,
                    &mut pointer,
                    &mut length,
                )
            };
            assert_eq!(status, 0, "{name}");
            assert!(!pointer.is_null());
            let bytes = unsafe { take_bytes(pointer, length) };
            assert_eq!(png_size(&bytes), (expected, expected), "{name}");
        }
    }

    #[test]
    fn fails_for_missing_audio_corrupt_and_unsupported_files() {
        let missing = utf16(
            fixture("does-not-exist.glb")
                .to_str()
                .unwrap(),
        );
        let mut pointer = null_mut();
        let mut length = 0_usize;
        assert_eq!(
            unsafe { yafm_model_probe(missing.as_ptr(), missing.len(), &mut pointer, &mut length) },
            FAILED
        );
        assert!(pointer.is_null() && length == 0);

        let audio = utf16(
            Path::new(env!("CARGO_MANIFEST_DIR"))
                .join("../yafm-video/tests/fixtures/audio_only.m4a")
                .to_str()
                .unwrap(),
        );
        assert_eq!(
            unsafe { yafm_model_probe(audio.as_ptr(), audio.len(), &mut pointer, &mut length) },
            FAILED
        );
        assert_eq!(
            unsafe {
                yafm_model_thumbnail(audio.as_ptr(), audio.len(), 64, &mut pointer, &mut length)
            },
            FAILED
        );
        assert!(pointer.is_null() && length == 0);

        let directory =
            std::env::temp_dir().join(format!("yafm-model-ffi-{}", std::process::id()));
        std::fs::create_dir_all(&directory).expect("temp dir");
        let corrupt = directory.join("corrupt.glb");
        std::fs::write(&corrupt, b"not a glb").unwrap();
        let corrupt_path = utf16(corrupt.to_str().unwrap());
        assert_eq!(
            unsafe {
                yafm_model_probe(
                    corrupt_path.as_ptr(),
                    corrupt_path.len(),
                    &mut pointer,
                    &mut length,
                )
            },
            FAILED
        );
        assert!(pointer.is_null() && length == 0);
        let unsupported = directory.join("sample.xyz");
        std::fs::write(&unsupported, b"whatever").unwrap();
        let unsupported_path = utf16(unsupported.to_str().unwrap());
        assert_eq!(
            unsafe {
                yafm_model_thumbnail(
                    unsupported_path.as_ptr(),
                    unsupported_path.len(),
                    64,
                    &mut pointer,
                    &mut length,
                )
            },
            FAILED
        );
        let _ = std::fs::remove_dir_all(&directory);
    }

    #[test]
    fn rejects_bad_arguments_and_invalid_utf16() {
        let mut pointer = null_mut();
        let mut length = 0_usize;
        assert_eq!(
            unsafe { yafm_model_probe(std::ptr::null(), 0, &mut pointer, &mut length) },
            BAD_ARGUMENT
        );
        assert_eq!(
            unsafe {
                yafm_model_thumbnail(std::ptr::null(), 0, 64, &mut pointer, &mut length)
            },
            BAD_ARGUMENT
        );
        let path = utf16(fixture("sample.obj").to_str().unwrap());
        assert_eq!(
            unsafe {
                yafm_model_probe(path.as_ptr(), path.len(), std::ptr::null_mut(), &mut length)
            },
            BAD_ARGUMENT
        );
        assert_eq!(
            unsafe {
                yafm_model_thumbnail(
                    path.as_ptr(),
                    path.len(),
                    64,
                    &mut pointer,
                    std::ptr::null_mut(),
                )
            },
            BAD_ARGUMENT
        );
        let unpaired = [0xD800_u16];
        assert_eq!(
            unsafe { yafm_model_probe(unpaired.as_ptr(), 1, &mut pointer, &mut length) },
            BAD_PATH
        );
        assert_eq!(
            unsafe {
                yafm_model_thumbnail(unpaired.as_ptr(), 1, 64, &mut pointer, &mut length)
            },
            BAD_PATH
        );
        let empty = [0_u16];
        assert_eq!(
            unsafe { yafm_model_probe(empty.as_ptr(), 0, &mut pointer, &mut length) },
            BAD_PATH
        );
        let with_null = b"a\0b".iter().map(|&byte| byte as u16).collect::<Vec<u16>>();
        assert_eq!(
            unsafe {
                yafm_model_probe(
                    with_null.as_ptr(),
                    with_null.len(),
                    &mut pointer,
                    &mut length,
                )
            },
            BAD_PATH
        );
    }
}
