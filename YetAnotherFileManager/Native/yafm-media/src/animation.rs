//! Animated GIF and APNG decoding.
//!
//! Every decoder feeds full frames into [`AnimationBuild`], which resizes them immediately and
//! enforces the frame, duration and total-pixel caps. Exceeding a cap marks the animation as
//! degraded so it becomes its first frame as a static image.

use std::io::Cursor;

use image::codecs::gif::GifDecoder;
use image::codecs::png::PngDecoder;
use image::metadata::LoopCount;
use image::{AnimationDecoder, Delay, DynamicImage, RgbaImage};

use crate::{
    fit_frame, AnimFrame, Media, MAX_ANIM_DURATION_MS, MAX_ANIM_FRAMES, MAX_ANIM_TOTAL_PIXELS,
    MAX_PIXELS,
};

/// Accumulates animation frames with the safety limits applied before memory can grow unbounded.
pub(crate) struct AnimationBuild {
    frames: Vec<AnimFrame>,
    total_pixels: u64,
    duration_ms: u64,
    degraded: bool,
}

impl AnimationBuild {
    pub(crate) fn new() -> Self {
        Self {
            frames: Vec::new(),
            total_pixels: 0,
            duration_ms: 0,
            degraded: false,
        }
    }

    /// Feeds one decoded frame. Returns `false` when no further frames should be decoded.
    pub(crate) fn push(&mut self, image: &RgbaImage, delay_ms: u32, size: u32) -> bool {
        if self.degraded {
            return false;
        }

        let pixels = u64::from(image.width()).checked_mul(u64::from(image.height()));
        let Some(pixels) = pixels.filter(|pixels| *pixels > 0 && *pixels <= MAX_PIXELS) else {
            self.degraded = true;
            return false;
        };

        let delay = delay_ms.clamp(10, 60_000);

        // The first frame is always kept when its dimensions fit, so a later limit still has a
        // static fallback to show.
        if self.frames.is_empty() {
            let (image, has_alpha) = fit_frame(image, size);
            self.frames.push(AnimFrame {
                image,
                delay_ms: delay,
                has_alpha,
            });
            self.total_pixels = pixels;
            self.duration_ms = u64::from(delay);
            return true;
        }

        let total_pixels = self.total_pixels.saturating_add(pixels);
        let total_duration = self.duration_ms.saturating_add(u64::from(delay));
        if self.frames.len() >= MAX_ANIM_FRAMES
            || total_pixels > MAX_ANIM_TOTAL_PIXELS
            || total_duration > MAX_ANIM_DURATION_MS
        {
            self.degraded = true;
            return false;
        }

        let (image, has_alpha) = fit_frame(image, size);
        self.frames.push(AnimFrame {
            image,
            delay_ms: delay,
            has_alpha,
        });
        self.total_pixels = total_pixels;
        self.duration_ms = total_duration;
        true
    }

    /// Marks the animation as unusable, keeping only the first frame as a static fallback.
    pub(crate) fn degrade(&mut self) {
        self.degraded = true;
    }

    pub(crate) fn into_media(self, loop_count: i32) -> Option<Media> {
        if self.degraded || self.frames.len() < 2 {
            let first = self.frames.into_iter().next()?;
            return Some(Media::Image(DynamicImage::ImageRgba8(first.image)));
        }
        Some(Media::Animation(self.frames, loop_count))
    }
}

/// Decodes an animated (or single-frame) GIF into WebP-ready frames.
pub(crate) fn decode_gif(bytes: &[u8], size: u32) -> Option<Media> {
    let decoder = GifDecoder::new(Cursor::new(bytes)).ok()?;
    let loop_count = loop_count_to_webp(decoder.loop_count());
    let mut build = AnimationBuild::new();

    for frame in decoder.into_frames() {
        let frame = match frame {
            Ok(frame) => frame,
            Err(_) => {
                build.degrade();
                break;
            }
        };

        let delay = delay_ms(frame.delay());
        if !build.push(&frame.into_buffer(), delay, size) {
            break;
        }
    }

    build.into_media(loop_count)
}

/// Decodes an APNG into WebP-ready frames. Plain PNG files return `None` so the still decoder
/// handles them.
pub(crate) fn decode_apng(bytes: &[u8], size: u32) -> Option<Media> {
    let decoder = PngDecoder::new(Cursor::new(bytes)).ok()?;
    if !decoder.is_apng().ok()? {
        return None;
    }

    let animation = decoder.apng().ok()?;
    let loop_count = loop_count_to_webp(animation.loop_count());
    let mut build = AnimationBuild::new();

    for frame in animation.into_frames() {
        let frame = match frame {
            Ok(frame) => frame,
            Err(_) => {
                build.degrade();
                break;
            }
        };

        let delay = delay_ms(frame.delay());
        if !build.push(&frame.into_buffer(), delay, size) {
            break;
        }
    }

    build.into_media(loop_count)
}

/// Decodes the first frame of a GIF, fit to `size` pixels.
pub(crate) fn decode_gif_first(bytes: &[u8], size: u32) -> Option<DynamicImage> {
    let decoder = GifDecoder::new(Cursor::new(bytes)).ok()?;
    let frame = decoder.into_frames().next()?.ok()?;
    let (image, _) = fit_frame(&frame.into_buffer(), size);
    Some(DynamicImage::ImageRgba8(image))
}

/// Decodes the first frame of an APNG, fit to `size` pixels; plain PNG returns `None`.
pub(crate) fn decode_apng_first(bytes: &[u8], size: u32) -> Option<DynamicImage> {
    let decoder = PngDecoder::new(Cursor::new(bytes)).ok()?;
    if !decoder.is_apng().ok()? {
        return None;
    }
    let animation = decoder.apng().ok()?;
    let frame = animation.into_frames().next()?.ok()?;
    let (image, _) = fit_frame(&frame.into_buffer(), size);
    Some(DynamicImage::ImageRgba8(image))
}

/// Converts an image-crate loop count to WebP's (0 means infinitely).
pub(crate) fn loop_count_to_webp(count: LoopCount) -> i32 {
    match count {
        LoopCount::Infinite => 0,
        LoopCount::Finite(count) => count.get().min(i32::MAX as u32) as i32,
    }
}

/// Converts a frame delay to whole milliseconds.
pub(crate) fn delay_ms(delay: Delay) -> u32 {
    let (numer, denom) = delay.numer_denom_ms();
    if denom == 0 {
        return 0;
    }
    let millis = (u64::from(numer) + u64::from(denom) / 2) / u64::from(denom);
    millis.min(u64::from(u32::MAX)) as u32
}
