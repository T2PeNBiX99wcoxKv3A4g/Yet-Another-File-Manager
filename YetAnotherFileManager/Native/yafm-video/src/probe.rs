//! Metadata probing and PNG frame thumbnails.

use std::path::Path;
use std::ptr::null;

use ffmpeg_sys_next as ffi;

use crate::ff::{self, Decoder, Frame, Input, Packet, Scaler};

/// What the file manager shows for a video before opening it.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct VideoInfo {
    pub duration_ms: u64,
    pub width: u32,
    pub height: u32,
    pub has_video: bool,
    pub has_audio: bool,
    pub video_codec: String,
    pub audio_codec: String,
}

fn codec_name(id: ffi::AVCodecID) -> String {
    unsafe { ff::text(ffi::avcodec_get_name(id)) }
}

/// Duration of the presentation in microseconds, from the container or the longest stream.
pub(crate) unsafe fn duration_us(fmt: *mut ffi::AVFormatContext) -> Option<i64> {
    let duration = (*fmt).duration;
    if duration != ff::NOPTS && duration > 0 {
        return Some(duration);
    }
    let mut best = 0_i64;
    for index in 0..(*fmt).nb_streams as usize {
        let stream = *(*fmt).streams.add(index);
        if stream.is_null() {
            continue;
        }
        let stream_duration = (*stream).duration;
        if stream_duration != ff::NOPTS && stream_duration > 0 {
            let us = ffi::av_rescale_q(stream_duration, (*stream).time_base, ff::rational_time(0));
            if us > best {
                best = us;
            }
        }
    }
    (best > 0).then_some(best)
}

/// Opens the file by content and reports what streams and codecs FFmpeg finds.
pub fn probe(path: &Path) -> Result<VideoInfo, String> {
    let input = Input::open(path)?;
    unsafe {
        let fmt = input.ctx();
        let mut info = VideoInfo {
            duration_ms: duration_us(fmt).map_or(0, |us| (us as u64 + 500) / 1000),
            width: 0,
            height: 0,
            has_video: false,
            has_audio: false,
            video_codec: String::new(),
            audio_codec: String::new(),
        };
        for index in 0..(*fmt).nb_streams as usize {
            let stream = *(*fmt).streams.add(index);
            if stream.is_null() {
                continue;
            }
            let par = (*stream).codecpar;
            if par.is_null() {
                continue;
            }
            match (*par).codec_type {
                ffi::AVMediaType::AVMEDIA_TYPE_VIDEO => {
                    // Cover art in an audio file is not a playable video stream.
                    if (*stream).disposition & ffi::AV_DISPOSITION_ATTACHED_PIC != 0 {
                        continue;
                    }
                    if !info.has_video {
                        info.has_video = true;
                        info.width = (*par).width.max(0) as u32;
                        info.height = (*par).height.max(0) as u32;
                        info.video_codec = codec_name((*par).codec_id);
                    }
                }
                ffi::AVMediaType::AVMEDIA_TYPE_AUDIO => {
                    if !info.has_audio {
                        info.has_audio = true;
                        info.audio_codec = codec_name((*par).codec_id);
                    }
                }
                _ => {}
            }
        }
        Ok(info)
    }
}

struct Rgb {
    width: u32,
    height: u32,
    pixels: Vec<u8>,
}

enum ThumbFailure {
    Hardware,
    Failed(String),
}

impl ThumbFailure {
    fn failed(message: String) -> Self {
        Self::Failed(message)
    }

    fn message(self) -> String {
        match self {
            Self::Hardware => "hardware video decoding failed".to_string(),
            Self::Failed(message) => message,
        }
    }
}

/// Target dimensions that fit inside `size` without upscaling, preserving aspect ratio.
fn thumbnail_size(src_width: u32, src_height: u32, size: u32) -> (u32, u32) {
    if src_width >= src_height {
        let width = src_width.min(size).max(1);
        let height = ((src_height as u64 * width as u64 + src_width as u64 / 2) / src_width as u64)
            .clamp(1, size as u64) as u32;
        (width, height)
    } else {
        let height = src_height.min(size).max(1);
        let width = ((src_width as u64 * height as u64 + src_height as u64 / 2) / src_height as u64)
            .clamp(1, size as u64) as u32;
        (width, height)
    }
}

fn scale_to_rgb(source: *const ffi::AVFrame, size: u32) -> Result<Rgb, String> {
    unsafe {
        let src_width = (*source).width.max(0) as u32;
        let src_height = (*source).height.max(0) as u32;
        if src_width == 0 || src_height == 0 {
            return Err("the decoded video frame has no size".to_string());
        }
        let (width, height) = thumbnail_size(src_width, src_height, size);
        let mut scaler = Scaler::new(
            src_width as i32,
            src_height as i32,
            ff::pixel_fmt((*source).format),
            width as i32,
            height as i32,
            ffi::AVPixelFormat::AV_PIX_FMT_RGB24,
        )?;
        let destination = Frame::new("thumbnail output")?;
        (*destination.ptr()).width = width as i32;
        (*destination.ptr()).height = height as i32;
        (*destination.ptr()).format = ffi::AVPixelFormat::AV_PIX_FMT_RGB24 as i32;
        let ret = ffi::av_frame_get_buffer(destination.ptr(), 1);
        if ret < 0 {
            return Err(ff::fail("could not allocate the thumbnail image", ret));
        }
        scaler.scale(source, destination.ptr())?;
        let stride = (*destination.ptr()).linesize[0].max(0) as usize;
        let row_bytes = width as usize * 3;
        let data = (*destination.ptr()).data[0];
        if data.is_null() || stride < row_bytes {
            return Err("could not read the scaled thumbnail image".to_string());
        }
        let mut pixels = Vec::with_capacity(row_bytes * height as usize);
        for row in 0..height as usize {
            let line = std::slice::from_raw_parts(data.add(row * stride), row_bytes);
            pixels.extend_from_slice(line);
        }
        Ok(Rgb { width, height, pixels })
    }
}

fn encode_png(image: Rgb) -> Result<Vec<u8>, String> {
    let mut output = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut output, image.width, image.height);
        encoder.set_color(png::ColorType::Rgb);
        encoder.set_depth(png::BitDepth::Eight);
        let mut writer = encoder
            .write_header()
            .map_err(|error| format!("could not write the PNG header: {error}"))?;
        writer
            .write_image_data(&image.pixels)
            .map_err(|error| format!("could not write the PNG pixels: {error}"))?;
        writer
            .finish()
            .map_err(|error| format!("could not finish the PNG image: {error}"))?;
    }
    Ok(output)
}

fn decode_thumbnail(path: &Path, size: u32, force_software: bool) -> Result<Rgb, ThumbFailure> {
    let input = Input::open(path).map_err(ThumbFailure::Failed)?;
    unsafe {
        let fmt = input.ctx();
        let mut codec: *const ffi::AVCodec = null();
        let video_index = ffi::av_find_best_stream(
            fmt,
            ffi::AVMediaType::AVMEDIA_TYPE_VIDEO,
            -1,
            -1,
            &mut codec,
            0,
        );
        if video_index < 0 {
            return Err(ThumbFailure::failed(
                "the file has no decodable video stream".to_string(),
            ));
        }
        let video_index = video_index as i32;
        let stream = *(*fmt).streams.add(video_index as usize);
        if stream.is_null() {
            return Err(ThumbFailure::failed(
                "the video stream is missing".to_string(),
            ));
        }
        let decoder = Decoder::open(stream, !force_software).map_err(ThumbFailure::Failed)?;
        if let Some(duration) = duration_us(fmt) {
            let target_us = duration / 10;
            if target_us > 0 {
                let base = if (*stream).start_time != ff::NOPTS {
                    (*stream).start_time
                } else {
                    0
                };
                let target = base.saturating_add(ffi::av_rescale_q(
                    target_us,
                    ff::rational_time(0),
                    (*stream).time_base,
                ));
                let ret = ffi::av_seek_frame(fmt, video_index, target, ffi::AVSEEK_FLAG_BACKWARD as _);
                if ret >= 0 {
                    decoder.flush();
                }
            }
        }
        let mut packet = Packet::new().map_err(ThumbFailure::Failed)?;
        let frame = Frame::new("thumbnail decode").map_err(ThumbFailure::Failed)?;
        loop {
            let read = ffi::av_read_frame(fmt, packet.ptr());
            if read < 0 {
                break;
            }
            if (*packet.ptr()).stream_index != video_index {
                packet.unref();
                continue;
            }
            let send = decoder.send_packet(packet.ptr());
            if send < 0 && send != ff::AVERROR_EAGAIN && send != ff::AVERROR_EOF {
                if decoder.is_hardware() {
                    return Err(ThumbFailure::Hardware);
                }
                return Err(ThumbFailure::failed(ff::fail("could not decode video", send)));
            }
            loop {
                let receive = decoder.receive_frame(frame.ptr());
                if receive == ff::AVERROR_EAGAIN || receive == ff::AVERROR_EOF {
                    break;
                }
                if receive < 0 {
                    if decoder.is_hardware() {
                        return Err(ThumbFailure::Hardware);
                    }
                    return Err(ThumbFailure::failed(ff::fail("could not decode video", receive)));
                }
                let _transferred: Option<Frame>;
                let source = if ff::frame_is_hardware(frame.ptr()) {
                    let software = Frame::new("thumbnail transfer").map_err(ThumbFailure::Failed)?;
                    if let Err(error) = ff::transfer_frame(software.ptr(), frame.ptr()) {
                        if decoder.is_hardware() {
                            return Err(ThumbFailure::Hardware);
                        }
                        return Err(ThumbFailure::failed(error));
                    }
                    let pointer = software.ptr();
                    _transferred = Some(software);
                    pointer
                } else {
                    _transferred = None;
                    frame.ptr()
                };
                return scale_to_rgb(source, size).map_err(ThumbFailure::Failed);
            }
            packet.unref();
        }
        Err(ThumbFailure::failed(
            "no decodable video frame was found in the file".to_string(),
        ))
    }
}

/// Decodes a frame around ten percent into the file and returns it as PNG bytes.
pub fn thumbnail_png(path: &Path, size: u32) -> Result<Vec<u8>, String> {
    let size = size.clamp(16, 1024);
    let image = match decode_thumbnail(path, size, false) {
        Ok(image) => image,
        Err(ThumbFailure::Hardware) => match decode_thumbnail(path, size, true) {
            Ok(image) => image,
            Err(failure) => return Err(failure.message()),
        },
        Err(ThumbFailure::Failed(message)) => return Err(message),
    };
    encode_png(image)
}
