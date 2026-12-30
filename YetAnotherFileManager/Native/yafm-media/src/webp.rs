//! WebP decoding and encoding through the statically linked libwebp.
//!
//! Photos use lossy WebP at quality 82; synthetic/text formats and anything with transparency use
//! lossless WebP (see [`crate::synthetic`]). Animated sources become animated WebP with their frame
//! delays and loop count; static sources become static WebP.

use std::mem::MaybeUninit;

use image::{DynamicImage, RgbaImage};
use libwebp_sys::{
    VP8StatusCode, WebPAnimDecoderDelete, WebPAnimDecoderGetInfo, WebPAnimDecoderGetNext,
    WebPAnimDecoderHasMoreFrames, WebPAnimDecoderNewInternal, WebPAnimDecoderOptions,
    WebPAnimDecoderOptionsInitInternal, WebPAnimEncoderAdd, WebPAnimEncoderAssemble,
    WebPAnimEncoderDelete, WebPAnimEncoderNewInternal, WebPAnimEncoderOptions,
    WebPAnimEncoderOptionsInitInternal, WebPAnimInfo, WebPConfig, WebPConfigInitInternal, WebPData,
    WebPDataClear, WebPDecodeRGBA, WebPEncodeLosslessRGBA, WebPEncodeRGBA, WebPFree,
    WebPGetFeatures, WebPPicture, WebPPictureFree, WebPPictureImportRGBA, WebPPictureInitInternal,
    WebPPreset, WEBP_DEMUX_ABI_VERSION, WEBP_ENCODER_ABI_VERSION, WEBP_MUX_ABI_VERSION,
};

use crate::{animation::AnimationBuild, AnimFrame, Media, MAX_ANIM_FRAMES, MAX_PIXELS};

/// Lossy quality for photo-like sources.
const LOSSY_QUALITY: f32 = 82.0;

/// Decodes a static or animated WebP into frames.
pub(crate) fn decode(bytes: &[u8], size: u32) -> Option<Media> {
    let features = features(bytes)?;
    if features.width <= 0 || features.height <= 0 {
        return None;
    }
    let pixels = u64::from(features.width as u32).checked_mul(u64::from(features.height as u32))?;
    if pixels > MAX_PIXELS {
        return None;
    }

    if features.has_animation == 1 {
        decode_animation(bytes, size).or_else(|| decode_still(bytes))
    } else {
        decode_still(bytes)
    }
}

/// Decodes the first frame of a WebP into a full still image.
pub(crate) fn decode_first(bytes: &[u8], size: u32) -> Option<DynamicImage> {
    let features = features(bytes)?;
    if features.width <= 0 || features.height <= 0 {
        return None;
    }
    let pixels = u64::from(features.width as u32).checked_mul(u64::from(features.height as u32))?;
    if pixels > MAX_PIXELS {
        return None;
    }

    let media = if features.has_animation == 1 {
        decode_animation_once(bytes, size).or_else(|| decode_still(bytes))
    } else {
        decode_still(bytes)
    }?;
    match media {
        Media::Image(image) => Some(image),
        Media::Animation(frames, _) => frames
            .into_iter()
            .next()
            .map(|frame| DynamicImage::ImageRgba8(frame.image)),
    }
}

/// Decodes a static WebP into an RGBA image.
pub(crate) fn decode_still(bytes: &[u8]) -> Option<Media> {
    let mut width = 0_i32;
    let mut height = 0_i32;
    let pointer = unsafe { WebPDecodeRGBA(bytes.as_ptr(), bytes.len(), &mut width, &mut height) };
    if pointer.is_null() || width <= 0 || height <= 0 {
        return None;
    }

    let result = (|| {
        let (width, height) = (width as u32, height as u32);
        let pixels = u64::from(width).checked_mul(u64::from(height))?;
        if pixels > MAX_PIXELS {
            return None;
        }
        let length = usize::try_from(pixels).ok()?.checked_mul(4)?;
        let data = unsafe { std::slice::from_raw_parts(pointer, length) }.to_vec();
        let image = RgbaImage::from_raw(width, height, data)?;
        Some(Media::Image(DynamicImage::ImageRgba8(image)))
    })();

    unsafe { WebPFree(pointer as *mut _) };
    result
}

/// Decodes an animated WebP, composing its frames through libwebp.
fn decode_animation(bytes: &[u8], size: u32) -> Option<Media> {
    decode_animation_with(bytes, size, false)
}

/// Decodes only the first frame of an animated WebP.
fn decode_animation_once(bytes: &[u8], size: u32) -> Option<Media> {
    decode_animation_with(bytes, size, true)
}

fn decode_animation_with(bytes: &[u8], size: u32, first_only: bool) -> Option<Media> {
    unsafe {
        let mut options = MaybeUninit::<WebPAnimDecoderOptions>::zeroed();
        if WebPAnimDecoderOptionsInitInternal(options.as_mut_ptr(), WEBP_DEMUX_ABI_VERSION as i32)
            == 0
        {
            return None;
        }
        let options = options.assume_init();
        let data = WebPData {
            bytes: bytes.as_ptr(),
            size: bytes.len(),
        };
        let decoder = WebPAnimDecoderNewInternal(&data, &options, WEBP_DEMUX_ABI_VERSION as i32);
        if decoder.is_null() {
            return None;
        }
        let result = decode_animation_frames(decoder, size, first_only);
        WebPAnimDecoderDelete(decoder);
        result
    }
}

unsafe fn decode_animation_frames(
    decoder: *mut libwebp_sys::WebPAnimDecoder,
    size: u32,
    first_only: bool,
) -> Option<Media> {
    unsafe {
        let mut info = WebPAnimInfo::default();
        if WebPAnimDecoderGetInfo(decoder, &mut info) == 0 {
            return None;
        }
        let (width, height) = (info.canvas_width, info.canvas_height);
        if width == 0
            || height == 0
            || u64::from(width).checked_mul(u64::from(height))? > MAX_PIXELS
        {
            return None;
        }
        let length = usize::try_from(width)
            .ok()?
            .checked_mul(usize::try_from(height).ok()?)?
            .checked_mul(4)?;

        let mut build = AnimationBuild::new();
        let mut last_timestamp = 0_i32;
        let mut count = 0_usize;

        while WebPAnimDecoderHasMoreFrames(decoder) > 0 {
            let mut buffer: *mut u8 = std::ptr::null_mut();
            let mut timestamp = 0_i32;
            if WebPAnimDecoderGetNext(decoder, &mut buffer, &mut timestamp) == 0 || buffer.is_null()
            {
                build.degrade();
                break;
            }

            count += 1;
            if count > MAX_ANIM_FRAMES {
                build.degrade();
                break;
            }

            let duration = timestamp.saturating_sub(last_timestamp).max(0) as u32;
            last_timestamp = timestamp;
            let pixels = std::slice::from_raw_parts(buffer, length);
            let Some(image) = RgbaImage::from_raw(width, height, pixels.to_vec()) else {
                build.degrade();
                break;
            };
            if !build.push(&image, duration, size) || first_only {
                break;
            }
        }

        let loop_count = if info.loop_count == 0 {
            0
        } else {
            info.loop_count.min(i32::MAX as u32) as i32
        };
        build.into_media(loop_count)
    }
}

/// libwebp's bitstream features, which carry dimensions, alpha and animation flags.
pub(crate) fn features(bytes: &[u8]) -> Option<libwebp_sys::WebPBitstreamFeatures> {
    if bytes.is_empty() {
        return None;
    }
    let mut features = MaybeUninit::<libwebp_sys::WebPBitstreamFeatures>::zeroed();
    let status = unsafe { WebPGetFeatures(bytes.as_ptr(), bytes.len(), features.as_mut_ptr()) };
    (status == VP8StatusCode::VP8_STATUS_OK).then(|| unsafe { features.assume_init() })
}

/// Encodes one RGBA image as static WebP.
pub(crate) fn encode_still(image: &RgbaImage, lossless: bool) -> Option<Vec<u8>> {
    let width = image.width();
    let height = image.height();
    if width == 0 || height == 0 || width > 16383 || height > 16383 {
        return None;
    }
    let stride = i32::try_from(width.checked_mul(4)?).ok()?;

    let mut output: *mut u8 = std::ptr::null_mut();
    let length = unsafe {
        if lossless {
            WebPEncodeLosslessRGBA(
                image.as_raw().as_ptr(),
                width as i32,
                height as i32,
                stride,
                &mut output,
            )
        } else {
            WebPEncodeRGBA(
                image.as_raw().as_ptr(),
                width as i32,
                height as i32,
                stride,
                LOSSY_QUALITY,
                &mut output,
            )
        }
    };

    if length == 0 || output.is_null() {
        if !output.is_null() {
            unsafe { WebPFree(output as *mut _) };
        }
        return None;
    }

    let bytes = unsafe { std::slice::from_raw_parts(output, length) }.to_vec();
    unsafe { WebPFree(output as *mut _) };
    Some(bytes)
}

/// Encodes frames as animated WebP with their delays and loop count (`0` loops forever).
pub(crate) fn encode_animation(
    frames: &[AnimFrame],
    loop_count: i32,
    lossless: bool,
) -> Option<Vec<u8>> {
    if frames.len() < 2 {
        return None;
    }
    let width = frames[0].image.width();
    let height = frames[0].image.height();
    if width == 0 || height == 0 || width > 16383 || height > 16383 {
        return None;
    }
    if frames
        .iter()
        .any(|frame| frame.image.width() != width || frame.image.height() != height)
    {
        return None;
    }

    let stride = i32::try_from(width.checked_mul(4)?).ok()?;
    let mut timestamps = Vec::with_capacity(frames.len());
    let mut total = 0_i64;
    for frame in frames {
        timestamps.push(i32::try_from(total).ok()?);
        total = total.checked_add(i64::from(frame.delay_ms))?;
        if total > i64::from(i32::MAX) {
            return None;
        }
    }
    let end = i32::try_from(total).ok()?;

    unsafe {
        let mut options = MaybeUninit::<WebPAnimEncoderOptions>::zeroed();
        if WebPAnimEncoderOptionsInitInternal(options.as_mut_ptr(), WEBP_MUX_ABI_VERSION as i32)
            == 0
        {
            return None;
        }
        let mut options = options.assume_init();
        options.anim_params.loop_count = loop_count.max(0);

        let encoder = WebPAnimEncoderNewInternal(
            width as i32,
            height as i32,
            &options,
            WEBP_MUX_ABI_VERSION as i32,
        );
        if encoder.is_null() {
            return None;
        }

        let result = encode_animation_inner(
            encoder,
            frames,
            &timestamps,
            end,
            width,
            height,
            stride,
            lossless,
        );
        WebPAnimEncoderDelete(encoder);
        result
    }
}

#[allow(clippy::too_many_arguments)]
unsafe fn encode_animation_inner(
    encoder: *mut libwebp_sys::WebPAnimEncoder,
    frames: &[AnimFrame],
    timestamps: &[i32],
    end: i32,
    width: u32,
    height: u32,
    stride: i32,
    lossless: bool,
) -> Option<Vec<u8>> {
    unsafe {
        let mut config = MaybeUninit::<WebPConfig>::zeroed();
        if WebPConfigInitInternal(
            config.as_mut_ptr(),
            WebPPreset::WEBP_PRESET_DEFAULT,
            LOSSY_QUALITY,
            WEBP_ENCODER_ABI_VERSION as i32,
        ) == 0
        {
            return None;
        }
        let mut config = config.assume_init();
        config.lossless = i32::from(lossless);
        if lossless {
            config.quality = 75.0;
        }

        for (frame, timestamp) in frames.iter().zip(timestamps) {
            let mut picture = MaybeUninit::<WebPPicture>::zeroed();
            if WebPPictureInitInternal(picture.as_mut_ptr(), WEBP_ENCODER_ABI_VERSION as i32) == 0 {
                return None;
            }
            let mut picture = picture.assume_init();
            picture.use_argb = 1;
            picture.width = width as i32;
            picture.height = height as i32;
            if WebPPictureImportRGBA(&mut picture, frame.image.as_raw().as_ptr(), stride) == 0 {
                WebPPictureFree(&mut picture);
                return None;
            }
            let added = WebPAnimEncoderAdd(encoder, &mut picture, *timestamp, &config);
            WebPPictureFree(&mut picture);
            if added == 0 {
                return None;
            }
        }

        if WebPAnimEncoderAdd(encoder, std::ptr::null_mut(), end, std::ptr::null()) == 0 {
            return None;
        }

        let mut data = WebPData::default();
        if WebPAnimEncoderAssemble(encoder, &mut data) == 0 {
            return None;
        }
        let result = if data.bytes.is_null() || data.size == 0 {
            None
        } else {
            Some(std::slice::from_raw_parts(data.bytes, data.size).to_vec())
        };
        WebPDataClear(&mut data);
        result
    }
}
