//! The video engine's C ABI: probe, PNG thumbnail and a progressive WebM stream.
//!
//! Paths arrive as UTF-16 pointer/length pairs, like the older entry points of this library.
//! Returned JSON, PNG, error text and stream chunks are allocated with the Rust allocator and
//! released with [`crate::yafm_free`]. A stream handle is created by `yafm_video_stream_open`,
//! consumed by one reader through `yafm_video_stream_read`, and released by
//! `yafm_video_stream_close`; `yafm_video_stream_cancel` may be called from any thread to wake a
//! blocked read and stop the worker. `close` must not race a call that still uses the handle.
//!
//! Status codes: `0` success (or clean EOF for read, which answers `1` for data), `-1` bad
//! arguments, `-2` invalid path or cancelled/failed read, `-3` engine failure or panic. The
//! stream open call also returns UTF-8 error text in `out_error_ptr`/`out_error_len` when those
//! pointers are non-null.

use std::ffi::c_void;
use std::panic::{catch_unwind, AssertUnwindSafe};
use std::path::Path;
use std::ptr::null_mut;

use serde::Serialize;
use yafm_video::{probe, thumbnail_png, VideoStream};

const BAD_ARGUMENT: i32 = -1;
const BAD_PATH: i32 = -2;
const FAILED: i32 = -3;
const READ_FAILED: i32 = -2;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ProbePayload {
    duration_ms: u64,
    width: u32,
    height: u32,
    has_video: bool,
    has_audio: bool,
    video_codec: String,
    audio_codec: String,
}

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

unsafe fn set_error(out_ptr: *mut *mut u8, out_len: *mut usize, message: &str) {
    if out_ptr.is_null() || out_len.is_null() {
        return;
    }
    give_bytes(message.as_bytes().to_vec(), out_ptr, out_len);
}

fn caught(body: impl FnOnce() -> i32) -> i32 {
    catch_unwind(AssertUnwindSafe(body)).unwrap_or(FAILED)
}

/// Probes `path_utf16` and returns UTF-8 JSON in `*out_ptr`/`*out_len`.
///
/// Keys are `durationMs`, `width`, `height`, `hasVideo`, `hasAudio`, `videoCodec` and
/// `audioCodec`. Returns `0` on success, negative on failure.
#[no_mangle]
pub unsafe extern "C" fn yafm_video_probe(
    path_utf16: *const u16,
    path_len: usize,
    out_ptr: *mut *mut u8,
    out_len: *mut usize,
) -> i32 {
    if !out_ptr.is_null() {
        *out_ptr = null_mut();
    }
    if !out_len.is_null() {
        *out_len = 0;
    }
    if path_utf16.is_null() || out_ptr.is_null() || out_len.is_null() {
        return BAD_ARGUMENT;
    }
    caught(|| {
        let path = match utf16_path(path_utf16, path_len) {
            Ok(path) => path,
            Err(code) => return code,
        };
        let info = match probe(Path::new(&path)) {
            Ok(info) => info,
            Err(_) => return FAILED,
        };
        let payload = ProbePayload {
            duration_ms: info.duration_ms,
            width: info.width,
            height: info.height,
            has_video: info.has_video,
            has_audio: info.has_audio,
            video_codec: info.video_codec,
            audio_codec: info.audio_codec,
        };
        match serde_json::to_vec(&payload) {
            Ok(json) => {
                give_bytes(json, out_ptr, out_len);
                0
            }
            Err(_) => FAILED,
        }
    })
}

/// Decodes a frame of `path_utf16` and returns PNG bytes in `*out_ptr`/`*out_len`.
#[no_mangle]
pub unsafe extern "C" fn yafm_video_thumbnail(
    path_utf16: *const u16,
    path_len: usize,
    size: u32,
    out_ptr: *mut *mut u8,
    out_len: *mut usize,
) -> i32 {
    if !out_ptr.is_null() {
        *out_ptr = null_mut();
    }
    if !out_len.is_null() {
        *out_len = 0;
    }
    if path_utf16.is_null() || out_ptr.is_null() || out_len.is_null() {
        return BAD_ARGUMENT;
    }
    caught(|| {
        let path = match utf16_path(path_utf16, path_len) {
            Ok(path) => path,
            Err(code) => return code,
        };
        match thumbnail_png(Path::new(&path), size) {
            Ok(png) => {
                give_bytes(png, out_ptr, out_len);
                0
            }
            Err(_) => FAILED,
        }
    })
}

unsafe fn open_stream(
    path_utf16: *const u16,
    path_len: usize,
    start_ms: u64,
    max_width: u32,
    max_height: u32,
    out_handle: *mut *mut c_void,
    out_error_ptr: *mut *mut u8,
    out_error_len: *mut usize,
) -> i32 {
    if !out_handle.is_null() {
        *out_handle = null_mut();
    }
    if !out_error_ptr.is_null() {
        *out_error_ptr = null_mut();
    }
    if !out_error_len.is_null() {
        *out_error_len = 0;
    }
    if path_utf16.is_null() || out_handle.is_null() {
        return BAD_ARGUMENT;
    }
    let path = match utf16_path(path_utf16, path_len) {
        Ok(path) => path,
        Err(code) => {
            set_error(out_error_ptr, out_error_len, "the video path is invalid");
            return code;
        }
    };
    match VideoStream::open(Path::new(&path), start_ms, max_width, max_height) {
        Ok(stream) => {
            let handle = Box::into_raw(Box::new(stream)) as *mut c_void;
            *out_handle = handle;
            0
        }
        Err(error) => {
            set_error(out_error_ptr, out_error_len, &error);
            FAILED
        }
    }
}

/// Opens a progressive WebM stream (VP8 + Opus) for `path_utf16` starting at `start_ms`.
///
/// `max_width`/`max_height` are clamped to 64..1280 and fitted to the source aspect ratio with
/// even dimensions (never upscaled). On success returns `0` and a non-null handle; on failure
/// returns negative, leaves the handle null and optionally fills the error buffer.
#[no_mangle]
pub unsafe extern "C" fn yafm_video_stream_open(
    path_utf16: *const u16,
    path_len: usize,
    start_ms: u64,
    max_width: u32,
    max_height: u32,
    out_handle: *mut *mut c_void,
    out_error_ptr: *mut *mut u8,
    out_error_len: *mut usize,
) -> i32 {
    caught(|| {
        open_stream(
            path_utf16,
            path_len,
            start_ms,
            max_width,
            max_height,
            out_handle,
            out_error_ptr,
            out_error_len,
        )
    })
}

/// Reads the next WebM bytes into `buffer`: `1` for data, `0` at EOF, negative on cancellation or
/// failure. Blocks until data is available unless cancelled or the stream ends.
#[no_mangle]
pub unsafe extern "C" fn yafm_video_stream_read(
    handle: *mut c_void,
    buffer: *mut u8,
    buffer_len: usize,
    out_len: *mut usize,
) -> i32 {
    if !out_len.is_null() {
        *out_len = 0;
    }
    if handle.is_null() || out_len.is_null() || (buffer.is_null() && buffer_len > 0) {
        return BAD_ARGUMENT;
    }
    caught(|| {
        if buffer_len == 0 {
            return 0;
        }
        let stream = &*(handle as *const VideoStream);
        let output = std::slice::from_raw_parts_mut(buffer, buffer_len);
        match stream.read(output) {
            Ok(0) => 0,
            Ok(count) => {
                *out_len = count;
                1
            }
            Err(_) => READ_FAILED,
        }
    })
}

/// Cancels the stream; thread-safe, null-safe and wakes a blocked read.
#[no_mangle]
pub unsafe extern "C" fn yafm_video_stream_cancel(handle: *mut c_void) {
    if handle.is_null() {
        return;
    }
    let _ = catch_unwind(AssertUnwindSafe(|| {
        (*(handle as *const VideoStream)).cancel();
    }));
}

/// Stops the worker, waits for it and frees the handle; null-safe.
#[no_mangle]
pub unsafe extern "C" fn yafm_video_stream_close(handle: *mut c_void) {
    if handle.is_null() {
        return;
    }
    let _ = catch_unwind(AssertUnwindSafe(|| {
        drop(Box::from_raw(handle as *mut VideoStream));
    }));
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::path::PathBuf;

    fn fixture(name: &str) -> PathBuf {
        Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("../yafm-video/tests/fixtures")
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

    #[test]
    fn probe_returns_camel_case_json() {
        let path = utf16(fixture("sample.mp4").to_str().unwrap());
        let mut pointer = null_mut();
        let mut length = 0_usize;
        let status = unsafe { yafm_video_probe(path.as_ptr(), path.len(), &mut pointer, &mut length) };
        assert_eq!(status, 0);
        assert!(!pointer.is_null());
        let bytes = unsafe { take_bytes(pointer, length) };
        let value: serde_json::Value = serde_json::from_slice(&bytes).unwrap();
        assert!(value["durationMs"].as_u64().unwrap() > 0);
        assert_eq!(value["width"], 160);
        assert_eq!(value["height"], 96);
        assert_eq!(value["hasVideo"], true);
        assert_eq!(value["hasAudio"], true);
        assert_eq!(value["videoCodec"], "h264");
        assert_eq!(value["audioCodec"], "aac");
    }

    #[test]
    fn thumbnail_returns_png() {
        let path = utf16(fixture("sample.webm").to_str().unwrap());
        let mut pointer = null_mut();
        let mut length = 0_usize;
        let status = unsafe { yafm_video_thumbnail(path.as_ptr(), path.len(), 96, &mut pointer, &mut length) };
        assert_eq!(status, 0);
        let bytes = unsafe { take_bytes(pointer, length) };
        assert_eq!(&bytes[..8], b"\x89PNG\r\n\x1a\n");
    }

    #[test]
    fn stream_open_read_cancel_close() {
        let path = utf16(fixture("sample.mp4").to_str().unwrap());
        let mut handle: *mut c_void = null_mut();
        let mut error_ptr = null_mut();
        let mut error_len = 0_usize;
        let status = unsafe {
            yafm_video_stream_open(
                path.as_ptr(),
                path.len(),
                0,
                160,
                96,
                &mut handle,
                &mut error_ptr,
                &mut error_len,
            )
        };
        assert_eq!(status, 0);
        assert!(!handle.is_null());
        assert!(error_ptr.is_null() && error_len == 0);

        let mut buffer = [0_u8; 4096];
        let mut output = Vec::new();
        loop {
            let mut read_len = 0_usize;
            let result = unsafe {
                yafm_video_stream_read(handle, buffer.as_mut_ptr(), buffer.len(), &mut read_len)
            };
            assert!(result >= 0, "read failed with {result}");
            if result == 0 {
                break;
            }
            assert_eq!(result, 1);
            output.extend_from_slice(&buffer[..read_len]);
        }
        assert_eq!(&output[..4], &[0x1A, 0x45, 0xDF, 0xA3]);
        unsafe { yafm_video_stream_cancel(handle) };
        unsafe { yafm_video_stream_close(handle) };
        unsafe { yafm_video_stream_cancel(null_mut()) };
        unsafe { yafm_video_stream_close(null_mut()) };
    }

    #[test]
    fn stream_errors_are_reported_in_error_buffer() {
        let path = utf16(fixture("audio_only.m4a").to_str().unwrap());
        let mut handle: *mut c_void = 1 as *mut c_void;
        let mut error_ptr = null_mut();
        let mut error_len = 0_usize;
        let status = unsafe {
            yafm_video_stream_open(
                path.as_ptr(),
                path.len(),
                0,
                160,
                96,
                &mut handle,
                &mut error_ptr,
                &mut error_len,
            )
        };
        assert!(status < 0);
        assert!(handle.is_null());
        assert!(!error_ptr.is_null());
        let message = unsafe { take_bytes(error_ptr, error_len) };
        assert!(!message.is_empty());
        assert!(String::from_utf8(message).is_ok());

        let path = utf16(fixture("sample.mp4").to_str().unwrap());
        let status = unsafe {
            yafm_video_stream_open(
                path.as_ptr(),
                path.len(),
                999_999,
                160,
                96,
                &mut handle,
                &mut error_ptr,
                &mut error_len,
            )
        };
        assert!(status < 0);
        assert!(handle.is_null());
        let message = unsafe { take_bytes(error_ptr, error_len) };
        assert!(String::from_utf8(message).unwrap().contains("end"));
    }

    #[test]
    fn rejects_bad_arguments_and_invalid_utf16() {
        let mut pointer = null_mut();
        let mut length = 0_usize;
        assert_eq!(
            unsafe { yafm_video_probe(std::ptr::null(), 0, &mut pointer, &mut length) },
            BAD_ARGUMENT
        );
        let unpaired = [0xD800_u16];
        assert_eq!(
            unsafe { yafm_video_probe(unpaired.as_ptr(), 1, &mut pointer, &mut length) },
            BAD_PATH
        );
        assert_eq!(
            unsafe { yafm_video_thumbnail(std::ptr::null(), 0, 64, &mut pointer, &mut length) },
            BAD_ARGUMENT
        );
        assert_eq!(
            unsafe { yafm_video_stream_read(null_mut(), pointer, 0, &mut length) },
            BAD_ARGUMENT
        );
    }
}
