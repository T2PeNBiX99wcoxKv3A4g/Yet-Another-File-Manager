//! Picture decoding through `yafm-media`: WebP thumbnails for the grid and full PNG images for
//! the clipboard. This module only keeps the C ABI the managed side calls.

use std::path::Path;

/// Renders a WebP thumbnail of `path` that fits in `size` pixels, preserving aspect ratio.
///
/// Returns `0` and a buffer of encoded WebP bytes in `*out_ptr`/`*out_len` on success, a negative
/// value when the arguments are bad or the file is not one of the supported formats or could not be
/// decoded. The caller owns the buffer and must hand it back to [`crate::yafm_free`].
#[no_mangle]
pub unsafe extern "C" fn yafm_thumbnail(
    path: *const u16,
    path_len: usize,
    size: u32,
    out_ptr: *mut *mut u8,
    out_len: *mut usize,
) -> i32 {
    if path.is_null() || out_ptr.is_null() || out_len.is_null() {
        return -1;
    }

    let path = String::from_utf16_lossy(std::slice::from_raw_parts(path, path_len));
    if path.is_empty() {
        return -2;
    }

    let size = size.clamp(16, 1024);
    let Some(webp) = yafm_media::thumbnail_webp(Path::new(&path), size) else {
        return -4;
    };

    let mut boxed = webp.into_boxed_slice();
    *out_ptr = boxed.as_mut_ptr();
    *out_len = boxed.len();
    std::mem::forget(boxed);

    0
}

/// Encodes the picture at `path` as PNG bytes for the system clipboard.
///
/// Returns `0` and a buffer of PNG bytes in `*out_ptr`/`*out_len` on success, a negative value
/// when the arguments are bad or the file is not a supported picture or could not be decoded. The
/// caller owns the buffer and must hand it back to [`crate::yafm_free`].
#[no_mangle]
pub unsafe extern "C" fn yafm_image_png(
    path: *const u16,
    path_len: usize,
    out_ptr: *mut *mut u8,
    out_len: *mut usize,
) -> i32 {
    if path.is_null() || out_ptr.is_null() || out_len.is_null() {
        return -1;
    }

    let path = String::from_utf16_lossy(std::slice::from_raw_parts(path, path_len));
    if path.is_empty() {
        return -2;
    }

    let Some(png) = yafm_media::image_png(Path::new(&path)) else {
        return -4;
    };

    let mut boxed = png.into_boxed_slice();
    *out_ptr = boxed.as_mut_ptr();
    *out_len = boxed.len();
    std::mem::forget(boxed);

    0
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn returns_webp_for_an_svg_file() {
        let directory = std::env::temp_dir().join(format!("yafm-thumb-{}", std::process::id()));
        std::fs::create_dir_all(&directory).expect("temp dir");
        let path = directory.join("sample.svg");
        std::fs::write(
            &path,
            r##"<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="#3366cc"/></svg>"##,
        )
        .expect("write fixture");

        let utf16: Vec<u16> = path.to_string_lossy().encode_utf16().collect();
        let mut pointer = std::ptr::null_mut();
        let mut length = 0_usize;
        let status = unsafe { yafm_thumbnail(utf16.as_ptr(), utf16.len(), 64, &mut pointer, &mut length) };

        assert_eq!(status, 0);
        assert!(!pointer.is_null());
        let bytes = unsafe { std::slice::from_raw_parts(pointer, length) };
        assert_eq!(&bytes[0..4], b"RIFF");
        assert_eq!(&bytes[8..12], b"WEBP");

        unsafe { crate::yafm_free(pointer, length) };
        let _ = std::fs::remove_dir_all(&directory);
    }

    #[test]
    fn encodes_a_picture_as_png_for_the_clipboard() {
        let directory = std::env::temp_dir().join(format!("yafm-copy-{}", std::process::id()));
        std::fs::create_dir_all(&directory).expect("temp dir");
        let path = directory.join("sample.svg");
        std::fs::write(
            &path,
            r##"<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="#3366cc"/></svg>"##,
        )
        .expect("write fixture");

        let utf16: Vec<u16> = path.to_string_lossy().encode_utf16().collect();
        let mut pointer = std::ptr::null_mut();
        let mut length = 0_usize;
        let status =
            unsafe { yafm_image_png(utf16.as_ptr(), utf16.len(), &mut pointer, &mut length) };

        assert_eq!(status, 0);
        assert!(!pointer.is_null());
        let bytes = unsafe { std::slice::from_raw_parts(pointer, length) };
        assert_eq!(&bytes[0..8], b"\x89PNG\r\n\x1a\n");

        unsafe { crate::yafm_free(pointer, length) };
        let _ = std::fs::remove_dir_all(&directory);
    }

    #[test]
    fn reports_bad_arguments_and_missing_files() {
        let mut pointer = std::ptr::null_mut();
        let mut length = 0_usize;
        assert_eq!(
            unsafe { yafm_thumbnail(std::ptr::null(), 0, 64, &mut pointer, &mut length) },
            -1
        );
        assert_eq!(
            unsafe { yafm_thumbnail([0_u16].as_ptr(), 0, 64, &mut pointer, &mut length) },
            -2
        );
        let missing: Vec<u16> = std::env::temp_dir()
            .join(format!("yafm-missing-{}.png", std::process::id()))
            .to_string_lossy()
            .encode_utf16()
            .collect();
        assert_eq!(
            unsafe { yafm_thumbnail(missing.as_ptr(), missing.len(), 64, &mut pointer, &mut length) },
            -4
        );
    }
}
