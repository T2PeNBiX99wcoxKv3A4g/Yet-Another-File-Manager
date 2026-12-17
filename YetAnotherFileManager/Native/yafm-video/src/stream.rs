//! Progressive WebM (VP8 + Opus) streaming from an arbitrary FFmpeg-decoded file.
//!
//! One worker thread decodes, scales/resamples and encodes, while a bounded queue between the
//! muxer's AVIO callback and `read` applies backpressure to a slow consumer.

use std::collections::VecDeque;
use std::ffi::c_int;
use std::path::{Path, PathBuf};
use std::ptr::{null, null_mut};
use std::sync::mpsc::{channel, Sender};
use std::sync::Arc;
use std::thread::{self, JoinHandle};

use ffmpeg_sys_next as ffi;

use crate::ff::{
    self, Decoder, Encoder, Frame, Input, Muxer, Packet, Queue, Resampler, Scaler,
};
use crate::probe::duration_us;

const VIDEO_BITRATE: i64 = 1_500_000;
const AUDIO_BITRATE: i64 = 96_000;
const AUDIO_RATE: i32 = 48_000;
const AUDIO_CHANNELS: i32 = 2;
const VIDEO_TIME_BASE_DEN: i32 = 1_000;
const MAX_FPS_INTERVAL_US: i64 = 30_000;
const QUEUE_LIMIT_BYTES: usize = 8 * 1024 * 1024;
const MAX_PENDING_AUDIO_PACKETS: usize = 512;

/// A live WebM stream. Reading blocks until a chunk is ready, EOF, cancellation or an error.
pub struct VideoStream {
    queue: Arc<Queue>,
    worker: Option<JoinHandle<()>>,
}

impl VideoStream {
    /// Starts decoding `path` at `start_ms` into a WebM stream no larger than the requested bounds.
    ///
    /// Returns only after the decoder, encoders and muxer have accepted the input and the WebM
    /// header plus the first video frame are queued, so setup failures and a start position past
    /// the end are reported here rather than as a read error.
    pub fn open(
        path: &Path,
        start_ms: u64,
        max_width: u32,
        max_height: u32,
    ) -> Result<Self, String> {
        ff::init();
        let queue = Queue::new(QUEUE_LIMIT_BYTES);
        let (startup_tx, startup_rx) = channel::<Result<(), String>>();
        let worker_queue = queue.clone();
        let worker_path: PathBuf = path.to_path_buf();
        let error_tx = startup_tx.clone();
        let worker = thread::Builder::new()
            .name("yafm-video-stream".to_string())
            .spawn(move || {
                let outcome = std::panic::catch_unwind(std::panic::AssertUnwindSafe(|| {
                    run_worker(
                        &worker_path,
                        start_ms,
                        max_width,
                        max_height,
                        worker_queue.clone(),
                        startup_tx,
                    )
                }));
                match outcome {
                    Ok(Ok(())) => worker_queue.finish(None),
                    Ok(Err(error)) => {
                        if worker_queue.is_cancelled() {
                            worker_queue.finish(None);
                        } else {
                            let _ = error_tx.send(Err(error.clone()));
                            worker_queue.finish(Some(error));
                        }
                    }
                    Err(_) => {
                        let error = "the video engine panicked".to_string();
                        let _ = error_tx.send(Err(error.clone()));
                        worker_queue.finish(Some(error));
                    }
                }
            })
            .map_err(|error| format!("could not start the video stream worker: {error}"))?;

        match startup_rx.recv() {
            Ok(Ok(())) => Ok(Self {
                queue,
                worker: Some(worker),
            }),
            Ok(Err(error)) => {
                queue.cancel();
                let _ = worker.join();
                Err(error)
            }
            Err(_) => {
                queue.cancel();
                let _ = worker.join();
                Err("the video stream worker stopped unexpectedly".to_string())
            }
        }
    }

    /// Reads up to `buffer.len()` bytes; `0` means clean EOF.
    pub fn read(&self, buffer: &mut [u8]) -> Result<usize, String> {
        self.queue.read(buffer)
    }

    /// Wakes a blocked `read` and stops the worker; safe to call more than once and from any thread.
    pub fn cancel(&self) {
        self.queue.cancel();
    }

    /// Cancels, joins the worker and releases every FFmpeg context.
    pub fn close(&mut self) {
        self.queue.cancel();
        if let Some(worker) = self.worker.take() {
            let _ = worker.join();
        }
    }
}

impl Drop for VideoStream {
    fn drop(&mut self) {
        self.close();
    }
}

fn run_worker(
    path: &Path,
    start_ms: u64,
    max_width: u32,
    max_height: u32,
    queue: Arc<Queue>,
    startup: Sender<Result<(), String>>,
) -> Result<(), String> {
    let session = Session::build(path, start_ms, max_width, max_height, queue, startup)?;
    session.run()
}

fn output_dimensions(src_w: u32, src_h: u32, max_w: u32, max_h: u32) -> (i32, i32) {
    let max_w = (max_w.clamp(64, 1280) & !1).max(2);
    let max_h = (max_h.clamp(64, 1280) & !1).max(2);
    if src_w == 0 || src_h == 0 {
        return (max_w as i32, max_h as i32);
    }
    let scale = (max_w as f64 / src_w as f64)
        .min(max_h as f64 / src_h as f64)
        .min(1.0);
    let mut width = ((src_w as f64 * scale).round() as u32).clamp(2, max_w);
    let mut height = ((src_h as f64 * scale).round() as u32).clamp(2, max_h);
    width = (width & !1).max(2);
    height = (height & !1).max(2);
    (width as i32, height as i32)
}

unsafe fn exceeds_30fps(stream: *mut ffi::AVStream, par: *mut ffi::AVCodecParameters) -> bool {
    let mut fps = 0.0_f64;
    let avg = (*stream).avg_frame_rate;
    if avg.num > 0 && avg.den > 0 {
        fps = avg.num as f64 / avg.den as f64;
    }
    let coded = (*par).framerate;
    if fps <= 0.0 && coded.num > 0 && coded.den > 0 {
        fps = coded.num as f64 / coded.den as f64;
    }
    let r = (*stream).r_frame_rate;
    if fps <= 0.0 && r.num > 0 && r.den > 0 {
        fps = r.num as f64 / r.den as f64;
    }
    fps > 30.5
}

unsafe fn seek_to_start(
    fmt: *mut ffi::AVFormatContext,
    video_index: i32,
    stream: *mut ffi::AVStream,
    start_ms: u64,
) -> bool {
    if start_ms == 0 {
        return false;
    }
    let start_us = start_ms.saturating_mul(1000).min(i64::MAX as u64 / 2) as i64;
    // FFmpeg's seek functions offset the 0-based target by the stream/format start time themselves;
    // adding start_time here again would overshoot files such as MPEG-PS and MPEG-TS.
    let target = ffi::av_rescale_q(start_us, ff::rational_time(0), (*stream).time_base);
    if ffi::avformat_seek_file(
        fmt,
        video_index,
        i64::MIN,
        target,
        target,
        ffi::AVSEEK_FLAG_BACKWARD as c_int,
    ) >= 0
    {
        return true;
    }
    ffi::av_seek_frame(
        fmt,
        video_index,
        target,
        ffi::AVSEEK_FLAG_BACKWARD as c_int,
    ) >= 0
}

unsafe fn encode_and_mux(
    encoder: *mut ffi::AVCodecContext,
    frame: *const ffi::AVFrame,
    packet: *mut ffi::AVPacket,
    stream_index: c_int,
    muxer: &mut Muxer,
) -> Result<(), String> {
    let ret = ffi::avcodec_send_frame(encoder, frame);
    if ret < 0 && ret != ff::AVERROR_EOF {
        return Err(ff::fail("could not feed the encoder", ret));
    }
    loop {
        let ret = ffi::avcodec_receive_packet(encoder, packet);
        if ret == ff::AVERROR_EAGAIN || ret == ff::AVERROR_EOF {
            return Ok(());
        }
        if ret < 0 {
            return Err(ff::fail("could not encode a frame", ret));
        }
        (*packet).stream_index = stream_index;
        (*packet).pos = -1;
        let output_time_base = muxer.stream_time_base(stream_index);
        ffi::av_packet_rescale_ts(packet, (*encoder).time_base, output_time_base);
        let result = muxer.write_packet(packet);
        ffi::av_packet_unref(packet);
        result?;
    }
}

struct Session {
    input: Input,
    queue: Arc<Queue>,
    startup: Option<Sender<Result<(), String>>>,
    video_index: i32,
    audio_index: Option<i32>,
    video_decoder: Decoder,
    audio_decoder: Option<Decoder>,
    muxer: Muxer,
    video_encoder: Encoder,
    audio_encoder: Option<Encoder>,
    audio_sample_format: ffi::AVSampleFormat,
    out_video_index: i32,
    out_audio_index: i32,
    out_width: i32,
    out_height: i32,
    scaler: Option<Scaler>,
    encoder_frame: Frame,
    video_packet: Packet,
    audio_packet: Packet,
    decoded_video: Frame,
    decoded_audio: Frame,
    video_stream: *mut ffi::AVStream,
    video_tb: ffi::AVRational,
    video_start: i64,
    audio_tb: ffi::AVRational,
    audio_start: i64,
    pending_audio: Vec<Packet>,
    origin_us: Option<i64>,
    target_us: i64,
    last_video_input_us: i64,
    cap_fps: bool,
    next_keep_us: i64,
    last_video_pts_ms: Option<i64>,
    resampler: Option<Resampler>,
    audio_left: VecDeque<f32>,
    audio_right: VecDeque<f32>,
    audio_timeline_base: Option<i64>,
    audio_encoded_samples: i64,
    audio_next_input_us: i64,
    audio_frame_size: i32,
    audio_encoder_frame: Frame,
    started: bool,
}

impl Session {
    fn build(
        path: &Path,
        start_ms: u64,
        max_width: u32,
        max_height: u32,
        queue: Arc<Queue>,
        startup: Sender<Result<(), String>>,
    ) -> Result<Self, String> {
        let input = Input::open(path)?;
        let fmt = input.ctx();

        let (video_index, video_stream, out_width, out_height, cap_fps) = unsafe {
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
                return Err("the file has no decodable video stream".to_string());
            }
            let video_index = video_index as i32;
            let video_stream = *(*fmt).streams.add(video_index as usize);
            if video_stream.is_null() || (*video_stream).codecpar.is_null() {
                return Err("the video stream is missing".to_string());
            }
            let par = (*video_stream).codecpar;
            let src_w = (*par).width.max(0) as u32;
            let src_h = (*par).height.max(0) as u32;
            if src_w == 0 || src_h == 0 {
                return Err("the video stream has no frame size".to_string());
            }
            let (out_width, out_height) = output_dimensions(src_w, src_h, max_width, max_height);
            (
                video_index,
                video_stream,
                out_width,
                out_height,
                exceeds_30fps(video_stream, par),
            )
        };

        if let Some(duration) = unsafe { duration_us(fmt) } {
            if duration > 0 && start_ms > 0 && start_ms >= (duration as u64 + 500) / 1000 {
                return Err("the start position is beyond the end of the video".to_string());
            }
        }

        let mut muxer = Muxer::new(queue.clone())?;
        let out_video_stream = muxer.add_stream()?;
        let out_video_index = unsafe { (*out_video_stream).index };
        let video_threads = thread::available_parallelism()
            .map(|count| count.get())
            .unwrap_or(2)
            .clamp(1, 4) as i32;
        let video_encoder = ff::open_encoder("libvpx", out_video_stream, |ctx| unsafe {
            (*ctx).codec_type = ffi::AVMediaType::AVMEDIA_TYPE_VIDEO;
            (*ctx).codec_id = ffi::AVCodecID::AV_CODEC_ID_VP8;
            (*ctx).width = out_width;
            (*ctx).height = out_height;
            (*ctx).pix_fmt = ffi::AVPixelFormat::AV_PIX_FMT_YUV420P;
            (*ctx).time_base = ffi::AVRational {
                num: 1,
                den: VIDEO_TIME_BASE_DEN,
            };
            (*ctx).framerate = ffi::AVRational { num: 30, den: 1 };
            (*ctx).bit_rate = VIDEO_BITRATE;
            (*ctx).gop_size = 60;
            (*ctx).max_b_frames = 0;
            (*ctx).thread_count = video_threads;
            ff::set_option(ctx, "deadline", "realtime")?;
            ff::set_option(ctx, "cpu-used", "8")?;
            ff::set_option(ctx, "lag-in-frames", "0")?;
            ff::set_option(ctx, "auto-alt-ref", "0")?;
            Ok(())
        })?;

        let mut audio_index = None;
        let mut audio_decoder = None;
        let mut audio_encoder = None;
        let mut out_audio_index = -1;
        let mut audio_frame_size = 0;
        let mut audio_sample_format = ffi::AVSampleFormat::AV_SAMPLE_FMT_FLT;
        unsafe {
            let mut audio_codec: *const ffi::AVCodec = null();
            let best = ffi::av_find_best_stream(
                fmt,
                ffi::AVMediaType::AVMEDIA_TYPE_AUDIO,
                -1,
                -1,
                &mut audio_codec,
                0,
            );
            if best >= 0 {
                let index = best as i32;
                let stream = *(*fmt).streams.add(index as usize);
                if !stream.is_null() {
                    if let Ok(decoder) = Decoder::open_software(stream) {
                        audio_index = Some(index);
                        audio_decoder = Some(decoder);
                    }
                }
            }
        }
        if audio_index.is_some() {
            let out_audio_stream = muxer.add_stream()?;
            out_audio_index = unsafe { (*out_audio_stream).index };
            let opus_codec = ff::find_encoder("libopus")?;
            audio_sample_format = ff::choose_sample_format(opus_codec);
            let encoder = ff::open_encoder_with(opus_codec, "libopus", out_audio_stream, |ctx| unsafe {
                (*ctx).codec_type = ffi::AVMediaType::AVMEDIA_TYPE_AUDIO;
                (*ctx).codec_id = ffi::AVCodecID::AV_CODEC_ID_OPUS;
                (*ctx).sample_rate = AUDIO_RATE;
                (*ctx).sample_fmt = audio_sample_format;
                (*ctx).time_base = ffi::AVRational {
                    num: 1,
                    den: AUDIO_RATE,
                };
                (*ctx).bit_rate = AUDIO_BITRATE;
                (*ctx).frame_size = 960;
                ffi::av_channel_layout_default(&mut (*ctx).ch_layout, AUDIO_CHANNELS);
                Ok(())
            })?;
            audio_frame_size = unsafe { (*encoder.ctx()).frame_size.max(0) };
            if audio_frame_size == 0 {
                audio_frame_size = 960;
            }
            audio_encoder = Some(encoder);
        }

        let video_decoder = Decoder::open(video_stream, true)?;

        let (video_tb, video_start) = unsafe {
            let base = if (*video_stream).start_time != ff::NOPTS {
                (*video_stream).start_time
            } else {
                0
            };
            ((*video_stream).time_base, base)
        };
        let audio_stream = if let Some(index) = audio_index {
            unsafe { *(*fmt).streams.add(index as usize) }
        } else {
            null_mut()
        };
        let (audio_tb, audio_start) = if audio_stream.is_null() {
            (ffi::AVRational { num: 1, den: AUDIO_RATE }, 0)
        } else {
            unsafe {
                (
                    (*audio_stream).time_base,
                    if (*audio_stream).start_time != ff::NOPTS {
                        (*audio_stream).start_time
                    } else {
                        0
                    },
                )
            }
        };

        if start_ms > 0 {
            let seek_ok = unsafe {
                seek_to_start(fmt, video_index, video_stream, start_ms)
            };
            if seek_ok {
                unsafe {
                    video_decoder.flush();
                    if let Some(decoder) = &audio_decoder {
                        decoder.flush();
                    }
                }
            }
        }
        muxer.write_header()?;

        Ok(Self {
            input,
            queue,
            startup: Some(startup),
            video_index,
            audio_index,
            video_decoder,
            audio_decoder,
            muxer,
            video_encoder,
            audio_encoder,
            audio_sample_format,
            out_video_index,
            out_audio_index,
            out_width,
            out_height,
            scaler: None,
            encoder_frame: Frame::new("video encoder")?,
            video_packet: Packet::new()?,
            audio_packet: Packet::new()?,
            decoded_video: Frame::new("video decoder")?,
            decoded_audio: Frame::new("audio decoder")?,
            video_stream,
            video_tb,
            video_start,
            audio_tb,
            audio_start,
            pending_audio: Vec::new(),
            origin_us: None,
            target_us: start_ms.saturating_mul(1000).min(i64::MAX as u64 / 2) as i64,
            last_video_input_us: 0,
            cap_fps,
            next_keep_us: i64::MIN,
            last_video_pts_ms: None,
            resampler: None,
            audio_left: VecDeque::new(),
            audio_right: VecDeque::new(),
            audio_timeline_base: None,
            audio_encoded_samples: 0,
            audio_next_input_us: 0,
            audio_frame_size,
            audio_encoder_frame: Frame::new("audio encoder")?,
            started: false,
        })
    }

    fn run(mut self) -> Result<(), String> {
        let fmt = self.input.ctx();
        let mut packet = Packet::new()?;
        loop {
            if self.queue.is_cancelled() {
                return Ok(());
            }
            let read = unsafe { ffi::av_read_frame(fmt, packet.ptr()) };
            if read < 0 {
                break;
            }
            let stream_index = unsafe { (*packet.ptr()).stream_index };
            if stream_index == self.video_index {
                self.feed_video_packet(packet.ptr())?;
            } else if Some(stream_index) == self.audio_index && self.audio_encoder.is_some() {
                if self.origin_us.is_none() {
                    if self.pending_audio.len() < MAX_PENDING_AUDIO_PACKETS {
                        self.pending_audio.push(packet.clone_packet()?);
                    }
                } else {
                    self.feed_audio_packet(packet.ptr())?;
                }
            }
            packet.unref();
            if self.queue.is_cancelled() {
                return Ok(());
            }
        }

        self.feed_video_packet(null_mut())?;
        if self.origin_us.is_none() {
            return Err(if self.target_us > 0 {
                "the start position is beyond the end of the video".to_string()
            } else {
                "no decodable video frame was found in the file".to_string()
            });
        }
        if self.audio_encoder.is_some() {
            self.feed_audio_packet(null_mut())?;
            self.flush_audio_resampler()?;
            self.pad_audio_tail()?;
        }
        self.flush_video_encoder()?;
        self.flush_audio_encoder()?;
        self.muxer.finish()?;
        Ok(())
    }

    fn can_retry_software(&self) -> bool {
        self.video_decoder.is_hardware() && !self.started
    }

    fn switch_video_to_software(&mut self) -> Result<(), String> {
        self.video_decoder = Decoder::open_software(self.video_stream)?;
        Ok(())
    }

    fn feed_video_packet(&mut self, packet: *mut ffi::AVPacket) -> Result<(), String> {
        let mut retried = false;
        'resend: loop {
            let send = unsafe { self.video_decoder.send_packet(packet) };
            if send < 0 && send != ff::AVERROR_EAGAIN && send != ff::AVERROR_EOF {
                if !retried && self.can_retry_software() {
                    self.switch_video_to_software()?;
                    retried = true;
                    continue 'resend;
                }
                if self.started {
                    // One damaged packet after playback began is skipped; the demuxer continues
                    // and the next keyframe recovers the picture.
                    return Ok(());
                }
                return Err(ff::fail("could not decode the video stream", send));
            }
            loop {
                self.decoded_video.unref();
                let receive = unsafe { self.video_decoder.receive_frame(self.decoded_video.ptr()) };
                if receive == ff::AVERROR_EAGAIN || receive == ff::AVERROR_EOF {
                    return Ok(());
                }
                if receive < 0 {
                    if !retried && self.can_retry_software() {
                        self.switch_video_to_software()?;
                        retried = true;
                        continue 'resend;
                    }
                    if self.started {
                        unsafe { ffi::avcodec_flush_buffers(self.video_decoder.ctx()) };
                        return Ok(());
                    }
                    return Err(ff::fail("could not decode the video stream", receive));
                }
                let _transferred: Option<Frame>;
                let source = if ff::frame_is_hardware(self.decoded_video.ptr()) {
                    let software = Frame::new("video transfer")?;
                    if let Err(error) = ff::transfer_frame(software.ptr(), self.decoded_video.ptr()) {
                        if !retried && self.can_retry_software() {
                            self.switch_video_to_software()?;
                            retried = true;
                            continue 'resend;
                        }
                        if self.started {
                            continue;
                        }
                        return Err(error);
                    }
                    let pointer = software.ptr();
                    _transferred = Some(software);
                    pointer
                } else {
                    _transferred = None;
                    self.decoded_video.ptr()
                };
                self.consume_video_frame(source)?;
                if self.queue.is_cancelled() {
                    return Ok(());
                }
            }
        }
    }

    fn consume_video_frame(&mut self, source: *const ffi::AVFrame) -> Result<(), String> {
        let (rel_us, width, height, format) = unsafe {
            let frame = &*source;
            let timestamp = if frame.best_effort_timestamp != ff::NOPTS {
                frame.best_effort_timestamp
            } else {
                frame.pts
            };
            let relative = if timestamp != ff::NOPTS {
                ffi::av_rescale_q(
                    timestamp - self.video_start,
                    self.video_tb,
                    ff::rational_time(0),
                )
            } else {
                self.last_video_input_us + 33_333
            };
            (relative, frame.width, frame.height, frame.format)
        };
        self.last_video_input_us = rel_us;

        if self.origin_us.is_none() {
            if self.target_us > 0 && rel_us + 1000 < self.target_us {
                return Ok(());
            }
            self.origin_us = Some(rel_us);
            self.audio_next_input_us = rel_us;
            self.next_keep_us = rel_us + MAX_FPS_INTERVAL_US;
            self.drain_pending_audio()?;
        } else if self.cap_fps {
            if rel_us < self.next_keep_us {
                return Ok(());
            }
            self.next_keep_us = rel_us + MAX_FPS_INTERVAL_US;
        }

        let origin = self.origin_us.unwrap();
        let mut pts_ms = ((rel_us - origin) / 1000).max(0);
        if let Some(last) = self.last_video_pts_ms {
            if pts_ms <= last {
                pts_ms = last + 1;
            }
        }
        self.last_video_pts_ms = Some(pts_ms);

        if self.scaler.is_none()
            || self
                .scaler
                .as_ref()
                .is_some_and(|scaler| {
                    scaler.src_width != width
                        || scaler.src_height != height
                        || scaler.src_format != format
                })
        {
            self.scaler = Some(Scaler::new(
                width,
                height,
                ff::pixel_fmt(format),
                self.out_width,
                self.out_height,
                ffi::AVPixelFormat::AV_PIX_FMT_YUV420P,
            )?);
        }

        let encoder_frame = self.encoder_frame.ptr();
        self.encoder_frame.unref();
        unsafe {
            (*encoder_frame).width = self.out_width;
            (*encoder_frame).height = self.out_height;
            (*encoder_frame).format = ffi::AVPixelFormat::AV_PIX_FMT_YUV420P as i32;
            (*encoder_frame).pts = pts_ms;
            let ret = ffi::av_frame_get_buffer(encoder_frame, 0);
            if ret < 0 {
                return Err(ff::fail("could not allocate an encoder frame", ret));
            }
            let ret = ffi::av_frame_make_writable(encoder_frame);
            if ret < 0 {
                return Err(ff::fail("could not make the encoder frame writable", ret));
            }
            self.scaler
                .as_mut()
                .unwrap()
                .scale(source, encoder_frame)?;
        }

        unsafe {
            encode_and_mux(
                self.video_encoder.ctx(),
                encoder_frame,
                self.video_packet.ptr(),
                self.out_video_index,
                &mut self.muxer,
            )?;
        }

        if !self.started {
            self.started = true;
            if let Some(startup) = self.startup.take() {
                let _ = startup.send(Ok(()));
            }
        }
        Ok(())
    }

    fn feed_audio_packet(&mut self, packet: *mut ffi::AVPacket) -> Result<(), String> {
        let Some(decoder) = self.audio_decoder.as_ref() else {
            return Ok(());
        };
        let ctx = decoder.ctx();
        let send = unsafe { ffi::avcodec_send_packet(ctx, packet) };
        if send < 0 && send != ff::AVERROR_EAGAIN && send != ff::AVERROR_EOF {
            // Seeking into some containers lands on a partial audio frame; skip it and keep the
            // video going instead of failing the preview.
            return Ok(());
        }
        loop {
            self.decoded_audio.unref();
            let receive = unsafe { ffi::avcodec_receive_frame(ctx, self.decoded_audio.ptr()) };
            if receive == ff::AVERROR_EAGAIN || receive == ff::AVERROR_EOF {
                return Ok(());
            }
            if receive < 0 {
                unsafe { ffi::avcodec_flush_buffers(ctx) };
                return Ok(());
            }
            let frame = self.decoded_audio.ptr();
            self.consume_audio_frame(frame)?;
        }
    }

    fn consume_audio_frame(&mut self, frame: *mut ffi::AVFrame) -> Result<(), String> {
        if self.audio_encoder.is_none() {
            return Ok(());
        }
        let Some(origin) = self.origin_us else {
            return Ok(());
        };
        let (rel_us, input_samples, sample_rate, format, channels) = unsafe {
            let frame = &*frame;
            let timestamp = if frame.best_effort_timestamp != ff::NOPTS {
                frame.best_effort_timestamp
            } else {
                frame.pts
            };
            let relative = if timestamp != ff::NOPTS {
                ffi::av_rescale_q(
                    timestamp - self.audio_start,
                    self.audio_tb,
                    ff::rational_time(0),
                )
            } else {
                self.audio_next_input_us
            };
            (
                relative,
                frame.nb_samples,
                frame.sample_rate,
                frame.format,
                frame.ch_layout.nb_channels,
            )
        };
        let duration_us = if sample_rate > 0 {
            input_samples as i64 * 1_000_000 / sample_rate as i64
        } else {
            0
        };
        self.audio_next_input_us = rel_us + duration_us;

        let needs_resampler = self.resampler.as_ref().map_or(true, |resampler| {
            resampler.input_format != format
                || resampler.input_rate != sample_rate
                || resampler.input_channels != channels
        });
        if needs_resampler {
            self.resampler = Some(Resampler::new(frame, self.audio_sample_format)?);
        }

        let mut left = Vec::new();
        let mut right = Vec::new();
        let produced = self
            .resampler
            .as_mut()
            .unwrap()
            .convert(frame, &mut left, &mut right)?;
        if produced == 0 {
            return Ok(());
        }
        let relative_us = rel_us - origin;
        let start_sample = if relative_us >= 0 {
            (relative_us * AUDIO_RATE as i64 + 500_000) / 1_000_000
        } else {
            -((-relative_us * AUDIO_RATE as i64 + 500_000) / 1_000_000)
        };

        if self.audio_timeline_base.is_none() {
            if start_sample + produced as i64 <= 0 {
                return Ok(());
            }
            let skip = if start_sample < 0 {
                (-start_sample) as usize
            } else {
                0
            };
            let skip = skip.min(produced);
            let base = (start_sample + skip as i64).max(0);
            self.audio_timeline_base = Some(base);
            self.audio_encoded_samples = 0;
            self.audio_left.extend(&left[skip..]);
            self.audio_right.extend(&right[skip..]);
        } else {
            self.audio_left.extend(&left);
            self.audio_right.extend(&right);
        }
        self.pump_audio()?;
        Ok(())
    }

    fn drain_pending_audio(&mut self) -> Result<(), String> {
        let pending = std::mem::take(&mut self.pending_audio);
        for packet in pending {
            self.feed_audio_packet(packet.ptr())?;
        }
        Ok(())
    }

    fn pump_audio(&mut self) -> Result<(), String> {
        if self.audio_encoder.is_none() || self.audio_frame_size <= 0 {
            return Ok(());
        }
        let frame_size = self.audio_frame_size as usize;
        let Some(base) = self.audio_timeline_base else {
            return Ok(());
        };
        while self.audio_left.len() >= frame_size {
            let pts = base + self.audio_encoded_samples;
            self.emit_audio_frame(pts, frame_size)?;
            self.audio_encoded_samples += frame_size as i64;
        }
        Ok(())
    }

    fn emit_audio_frame(&mut self, pts: i64, frame_size: usize) -> Result<(), String> {
        let encoder = self.audio_encoder.as_ref().unwrap().ctx();
        let frame = self.audio_encoder_frame.ptr();
        self.audio_encoder_frame.unref();
        unsafe {
            (*frame).format = self.audio_sample_format as i32;
            (*frame).sample_rate = AUDIO_RATE;
            (*frame).nb_samples = frame_size as i32;
            (*frame).pts = pts;
            let mut layout: ffi::AVChannelLayout = std::mem::zeroed();
            ffi::av_channel_layout_default(&mut layout, AUDIO_CHANNELS);
            (*frame).ch_layout = layout;
            let ret = ffi::av_frame_get_buffer(frame, 0);
            if ret < 0 {
                return Err(ff::fail("could not allocate an audio encoder frame", ret));
            }
            let ret = ffi::av_frame_make_writable(frame);
            if ret < 0 {
                return Err(ff::fail("could not make the audio encoder frame writable", ret));
            }
            match self.audio_sample_format {
                ffi::AVSampleFormat::AV_SAMPLE_FMT_FLTP => {
                    let left = (*frame).data[0] as *mut f32;
                    let right = (*frame).data[1] as *mut f32;
                    for index in 0..frame_size {
                        let (l, r) = self.next_audio_sample();
                        *left.add(index) = l;
                        *right.add(index) = r;
                    }
                }
                ffi::AVSampleFormat::AV_SAMPLE_FMT_FLT => {
                    let output = (*frame).data[0] as *mut f32;
                    for index in 0..frame_size {
                        let (l, r) = self.next_audio_sample();
                        *output.add(index * 2) = l;
                        *output.add(index * 2 + 1) = r;
                    }
                }
                ffi::AVSampleFormat::AV_SAMPLE_FMT_S16 => {
                    let output = (*frame).data[0] as *mut i16;
                    for index in 0..frame_size {
                        let (l, r) = self.next_audio_sample();
                        *output.add(index * 2) = (l.clamp(-1.0, 1.0) * 32_767.0).round() as i16;
                        *output.add(index * 2 + 1) = (r.clamp(-1.0, 1.0) * 32_767.0).round() as i16;
                    }
                }
                _ => return Err("unsupported audio encoder sample format".to_string()),
            }
            encode_and_mux(
                encoder,
                frame,
                self.audio_packet.ptr(),
                self.out_audio_index,
                &mut self.muxer,
            )
        }
    }

    fn next_audio_sample(&mut self) -> (f32, f32) {
        match (self.audio_left.pop_front(), self.audio_right.pop_front()) {
            (Some(l), Some(r)) => (l, r),
            _ => (0.0, 0.0),
        }
    }

    fn flush_audio_resampler(&mut self) -> Result<(), String> {
        if self.audio_encoder.is_none() || self.audio_timeline_base.is_none() {
            return Ok(());
        }
        let (left, right, produced) = {
            let Some(resampler) = self.resampler.as_mut() else {
                return Ok(());
            };
            let mut left = Vec::new();
            let mut right = Vec::new();
            let produced = resampler.convert(null_mut(), &mut left, &mut right)?;
            (left, right, produced)
        };
        if produced > 0 {
            self.audio_left.extend(&left);
            self.audio_right.extend(&right);
            self.pump_audio()?;
        }
        Ok(())
    }

    fn pad_audio_tail(&mut self) -> Result<(), String> {
        if self.audio_encoder.is_none() || self.audio_left.is_empty() {
            return Ok(());
        }
        let Some(base) = self.audio_timeline_base else {
            return Ok(());
        };
        let frame_size = self.audio_frame_size as usize;
        if frame_size == 0 {
            return Ok(());
        }
        let pts = base + self.audio_encoded_samples;
        self.emit_audio_frame(pts, frame_size)?;
        self.audio_left.clear();
        self.audio_right.clear();
        self.audio_encoded_samples += frame_size as i64;
        Ok(())
    }

    fn flush_video_encoder(&mut self) -> Result<(), String> {
        if !self.started || self.queue.is_cancelled() {
            return Ok(());
        }
        unsafe {
            encode_and_mux(
                self.video_encoder.ctx(),
                null(),
                self.video_packet.ptr(),
                self.out_video_index,
                &mut self.muxer,
            )
        }
    }

    fn flush_audio_encoder(&mut self) -> Result<(), String> {
        if self.audio_encoder.is_none() || self.queue.is_cancelled() {
            return Ok(());
        }
        let encoder = self.audio_encoder.as_ref().unwrap().ctx();
        let packet = self.audio_packet.ptr();
        let index = self.out_audio_index;
        unsafe { encode_and_mux(encoder, null(), packet, index, &mut self.muxer) }
    }
}

