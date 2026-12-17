//! The FFmpeg-backed video engine behind Yet Another File Manager.
//!
//! FFmpeg decides the container and codecs from the file's content, so every format the linked
//! LGPL build can demux and decode is accepted. The engine has three jobs:
//!
//! * [`probe`] reports duration, dimensions, codecs and stream presence as a [`VideoInfo`].
//! * [`thumbnail_png`] decodes a frame around ten percent into the file and returns PNG bytes.
//! * [`VideoStream`] decodes, scales and resamples a file from a start position and encodes it as
//!   a progressive WebM stream (VP8 video, Opus audio) suitable for an HTML `<video>` element.

mod ff;
mod probe;
mod stream;

pub use probe::{probe, thumbnail_png, VideoInfo};
pub use stream::VideoStream;
