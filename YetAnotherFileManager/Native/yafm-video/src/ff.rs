//! RAII wrappers over the parts of the FFmpeg C API the video engine uses.
//!
//! Everything is opened by content: FFmpeg decides the container and codecs, so no extension list
//! lives here. Hardware decoding is attempted first (D3D11VA on Windows, VAAPI on Linux) and the
//! decoder opens in software whenever device creation or `avcodec_open2` fails.

use std::ffi::{c_char, c_int, c_void, CStr, CString};
use std::path::Path;
use std::ptr::{null, null_mut};
use std::sync::{Arc, Condvar, Mutex, Once};
use std::collections::VecDeque;

use ffmpeg_sys_next as ffi;

/// FFmpeg's "no timestamp" sentinel (`INT64_MIN`).
pub const NOPTS: i64 = i64::MIN;

const fn error_tag(tag: [u8; 4]) -> i32 {
    -((tag[0] as i32)
        | ((tag[1] as i32) << 8)
        | ((tag[2] as i32) << 16)
        | ((tag[3] as i32) << 24))
}

pub const AVERROR_EOF: i32 = error_tag(*b"EOF ");
pub const AVERROR_EXIT: i32 = error_tag(*b"EXIT");
#[cfg(not(target_os = "macos"))]
pub const AVERROR_EAGAIN: i32 = -11;
#[cfg(target_os = "macos")]
pub const AVERROR_EAGAIN: i32 = -35;

static INIT: Once = Once::new();

/// One-time process setup. FFmpeg's logging goes to stderr; callers learn about failures from the
/// returned error strings instead, so the library stays quiet while probing unknown files.
pub fn init() {
    INIT.call_once(|| unsafe {
        ffi::av_log_set_level(ffi::AV_LOG_QUIET);
    });
}

pub fn ff_error(code: i32) -> String {
    let mut buffer = [0 as c_char; 64];
    unsafe { ffi::av_strerror(code, buffer.as_mut_ptr(), buffer.len()) };
    unsafe { CStr::from_ptr(buffer.as_ptr()) }
        .to_string_lossy()
        .into_owned()
}

pub fn fail(what: &str, code: i32) -> String {
    format!("{what}: {}", ff_error(code))
}

pub fn text(pointer: *const c_char) -> String {
    if pointer.is_null() {
        return String::new();
    }
    unsafe { CStr::from_ptr(pointer) }
        .to_string_lossy()
        .into_owned()
}

pub fn path_cstring(path: &Path) -> Result<CString, String> {
    let value = path
        .to_str()
        .ok_or_else(|| "the video path is not valid UTF-8".to_string())?;
    if value.is_empty() {
        return Err("the video path is empty".to_string());
    }
    CString::new(value).map_err(|_| "the video path contains a NUL byte".to_string())
}

pub fn pixel_fmt(value: i32) -> ffi::AVPixelFormat {
    // Every pixel format decoded from FFmpeg is a valid enum member.
    unsafe { std::mem::transmute::<i32, ffi::AVPixelFormat>(value) }
}

pub fn sample_fmt(value: i32) -> ffi::AVSampleFormat {
    // Every sample format reported by FFmpeg is a valid enum member.
    unsafe { std::mem::transmute::<i32, ffi::AVSampleFormat>(value) }
}

pub fn rational_time(_us: i64) -> ffi::AVRational {
    ffi::AVRational { num: 1, den: 1_000_000 }
}

/// Input context opened by probing the file's content.
pub struct Input {
    ctx: *mut ffi::AVFormatContext,
}

impl Input {
    pub fn open(path: &Path) -> Result<Self, String> {
        init();
        let c_path = path_cstring(path)?;
        let mut ctx: *mut ffi::AVFormatContext = null_mut();
        let ret = unsafe {
            ffi::avformat_open_input(&mut ctx, c_path.as_ptr(), null(), null_mut())
        };
        if ret < 0 {
            if !ctx.is_null() {
                unsafe { ffi::avformat_close_input(&mut ctx) };
            }
            return Err(fail("could not open the video file", ret));
        }
        let ret = unsafe { ffi::avformat_find_stream_info(ctx, null_mut()) };
        if ret < 0 {
            unsafe { ffi::avformat_close_input(&mut ctx) };
            return Err(fail("could not read the video streams", ret));
        }
        Ok(Self { ctx })
    }

    pub fn ctx(&self) -> *mut ffi::AVFormatContext {
        self.ctx
    }
}

impl Drop for Input {
    fn drop(&mut self) {
        if !self.ctx.is_null() {
            unsafe { ffi::avformat_close_input(&mut self.ctx) };
        }
    }
}

/// Owned `AVFrame`; `unref` keeps the allocation and releases the decoded buffers.
pub struct Frame {
    ptr: *mut ffi::AVFrame,
}

impl Frame {
    pub fn new(what: &str) -> Result<Self, String> {
        let ptr = unsafe { ffi::av_frame_alloc() };
        if ptr.is_null() {
            return Err(format!("could not allocate an FFmpeg video frame for {what}"));
        }
        Ok(Self { ptr })
    }

    pub fn ptr(&self) -> *mut ffi::AVFrame {
        self.ptr
    }

    pub fn unref(&mut self) {
        if !self.ptr.is_null() {
            unsafe { ffi::av_frame_unref(self.ptr) };
        }
    }
}

impl Drop for Frame {
    fn drop(&mut self) {
        if !self.ptr.is_null() {
            unsafe { ffi::av_frame_free(&mut self.ptr) };
        }
    }
}

/// Owned `AVPacket`.
pub struct Packet {
    ptr: *mut ffi::AVPacket,
}

impl Packet {
    pub fn new() -> Result<Self, String> {
        let ptr = unsafe { ffi::av_packet_alloc() };
        if ptr.is_null() {
            return Err("could not allocate an FFmpeg packet".to_string());
        }
        Ok(Self { ptr })
    }

    pub fn ptr(&self) -> *mut ffi::AVPacket {
        self.ptr
    }

    pub fn unref(&mut self) {
        if !self.ptr.is_null() {
            unsafe { ffi::av_packet_unref(self.ptr) };
        }
    }

    pub fn clone_packet(&self) -> Result<Self, String> {
        let copy = Self::new()?;
        let ret = unsafe { ffi::av_packet_ref(copy.ptr, self.ptr) };
        if ret < 0 {
            return Err(fail("could not buffer an audio packet", ret));
        }
        Ok(copy)
    }
}

impl Drop for Packet {
    fn drop(&mut self) {
        if !self.ptr.is_null() {
            unsafe { ffi::av_packet_free(&mut self.ptr) };
        }
    }
}

// ---- hardware decode ---------------------------------------------------------------------------

#[cfg(target_os = "windows")]
const HW_PIX_FMT: ffi::AVPixelFormat = ffi::AVPixelFormat::AV_PIX_FMT_D3D11;
#[cfg(target_os = "linux")]
const HW_PIX_FMT: ffi::AVPixelFormat = ffi::AVPixelFormat::AV_PIX_FMT_VAAPI;

#[cfg(any(target_os = "windows", target_os = "linux"))]
unsafe extern "C" fn hw_get_format(
    _ctx: *mut ffi::AVCodecContext,
    mut formats: *const ffi::AVPixelFormat,
) -> ffi::AVPixelFormat {
    while *formats != ffi::AVPixelFormat::AV_PIX_FMT_NONE {
        if *formats == HW_PIX_FMT {
            return HW_PIX_FMT;
        }
        formats = formats.add(1);
    }
    ffi::AVPixelFormat::AV_PIX_FMT_NONE
}

#[cfg(target_os = "windows")]
unsafe fn create_hw_device(ctx: *mut ffi::AVCodecContext) -> bool {
    let mut device: *mut ffi::AVBufferRef = null_mut();
    let ret = ffi::av_hwdevice_ctx_create(
        &mut device,
        ffi::AVHWDeviceType::AV_HWDEVICE_TYPE_D3D11VA,
        null(),
        null_mut(),
        0,
    );
    if ret < 0 || device.is_null() {
        return false;
    }
    (*ctx).hw_device_ctx = device;
    (*ctx).get_format = Some(hw_get_format);
    true
}

#[cfg(target_os = "linux")]
unsafe fn create_hw_device(ctx: *mut ffi::AVCodecContext) -> bool {
    let render = Path::new("/dev/dri/renderD128");
    let device = if render.exists() {
        CString::new("/dev/dri/renderD128").ok()
    } else {
        None
    };
    let mut handle: *mut ffi::AVBufferRef = null_mut();
    let ret = ffi::av_hwdevice_ctx_create(
        &mut handle,
        ffi::AVHWDeviceType::AV_HWDEVICE_TYPE_VAAPI,
        device.as_ref().map_or(null(), |path| path.as_ptr()),
        null_mut(),
        0,
    );
    if ret < 0 || handle.is_null() {
        return false;
    }
    (*ctx).hw_device_ctx = handle;
    (*ctx).get_format = Some(hw_get_format);
    true
}

#[cfg(not(any(target_os = "windows", target_os = "linux")))]
unsafe fn create_hw_device(_ctx: *mut ffi::AVCodecContext) -> bool {
    false
}

/// Decoding context with automatic hardware-to-software fallback at open time.
pub struct Decoder {
    ctx: *mut ffi::AVCodecContext,
    hardware: bool,
}

impl Decoder {
    pub fn open(stream: *mut ffi::AVStream, allow_hardware: bool) -> Result<Self, String> {
        unsafe {
            let par = (*stream).codecpar;
            if par.is_null() {
                return Err("the video stream has no codec parameters".to_string());
            }
            let codec = ffi::avcodec_find_decoder((*par).codec_id);
            if codec.is_null() {
                return Err(format!(
                    "no decoder is available for the {} stream",
                    text(ffi::avcodec_get_name((*par).codec_id))
                ));
            }
            if allow_hardware {
                if let Some(decoder) = Self::open_hardware(stream, codec) {
                    return Ok(decoder);
                }
            }
            Self::open_software_with(stream, codec)
        }
    }

    pub fn open_software(stream: *mut ffi::AVStream) -> Result<Self, String> {
        unsafe {
            let par = (*stream).codecpar;
            if par.is_null() {
                return Err("the stream has no codec parameters".to_string());
            }
            let codec = ffi::avcodec_find_decoder((*par).codec_id);
            if codec.is_null() {
                return Err("no decoder is available for the stream".to_string());
            }
            Self::open_software_with(stream, codec)
        }
    }

    unsafe fn new_context(
        stream: *mut ffi::AVStream,
        codec: *const ffi::AVCodec,
    ) -> Option<*mut ffi::AVCodecContext> {
        let ctx = ffi::avcodec_alloc_context3(codec);
        if ctx.is_null() {
            return None;
        }
        if ffi::avcodec_parameters_to_context(ctx, (*stream).codecpar) < 0 {
            let mut owned = ctx;
            ffi::avcodec_free_context(&mut owned);
            return None;
        }
        (*ctx).pkt_timebase = (*stream).time_base;
        Some(ctx)
    }

    unsafe fn open_hardware(
        stream: *mut ffi::AVStream,
        codec: *const ffi::AVCodec,
    ) -> Option<Self> {
        let ctx = Self::new_context(stream, codec)?;
        if !create_hw_device(ctx) {
            let mut owned = ctx;
            ffi::avcodec_free_context(&mut owned);
            return None;
        }
        let mut options: *mut ffi::AVDictionary = null_mut();
        let ret = ffi::avcodec_open2(ctx, codec, &mut options);
        ffi::av_dict_free(&mut options);
        if ret < 0 {
            let mut owned = ctx;
            ffi::avcodec_free_context(&mut owned);
            return None;
        }
        Some(Self { ctx, hardware: true })
    }

    unsafe fn open_software_with(
        stream: *mut ffi::AVStream,
        codec: *const ffi::AVCodec,
    ) -> Result<Self, String> {
        let ctx = Self::new_context(stream, codec)
            .ok_or_else(|| "could not allocate a decoder context".to_string())?;
        let mut options: *mut ffi::AVDictionary = null_mut();
        let ret = ffi::avcodec_open2(ctx, codec, &mut options);
        ffi::av_dict_free(&mut options);
        if ret < 0 {
            let mut owned = ctx;
            ffi::avcodec_free_context(&mut owned);
            return Err(fail("could not open the decoder", ret));
        }
        Ok(Self { ctx, hardware: false })
    }

    pub fn ctx(&self) -> *mut ffi::AVCodecContext {
        self.ctx
    }

    pub fn is_hardware(&self) -> bool {
        self.hardware
    }

    pub unsafe fn send_packet(&self, packet: *const ffi::AVPacket) -> i32 {
        ffi::avcodec_send_packet(self.ctx, packet)
    }

    pub unsafe fn receive_frame(&self, frame: *mut ffi::AVFrame) -> i32 {
        ffi::avcodec_receive_frame(self.ctx, frame)
    }

    pub unsafe fn flush(&self) {
        ffi::avcodec_flush_buffers(self.ctx);
    }
}

impl Drop for Decoder {
    fn drop(&mut self) {
        if !self.ctx.is_null() {
            unsafe { ffi::avcodec_free_context(&mut self.ctx) };
        }
    }
}

/// True when the decoded frame lives in GPU memory and must be transferred before scaling.
pub fn frame_is_hardware(frame: *const ffi::AVFrame) -> bool {
    unsafe {
        let frame = &*frame;
        if !frame.hw_frames_ctx.is_null() {
            return true;
        }
        #[cfg(any(target_os = "windows", target_os = "linux"))]
        if frame.format == HW_PIX_FMT as i32 {
            return true;
        }
        false
    }
}

/// Copies a hardware frame into a normal software frame.
pub fn transfer_frame(dst: *mut ffi::AVFrame, src: *const ffi::AVFrame) -> Result<(), String> {
    unsafe {
        let ret = ffi::av_hwframe_transfer_data(dst, src, 0);
        if ret < 0 {
            return Err(fail("could not copy the hardware-decoded video frame", ret));
        }
        ffi::av_frame_copy_props(dst, src);
    }
    Ok(())
}

// ---- scaling / resampling ----------------------------------------------------------------------

/// Linear scaler/pixel converter from a decoded frame to YUV420P or RGB24.
pub struct Scaler {
    ctx: *mut ffi::SwsContext,
    pub src_width: i32,
    pub src_height: i32,
    pub src_format: i32,
}

impl Scaler {
    pub fn new(
        src_width: i32,
        src_height: i32,
        src_format: ffi::AVPixelFormat,
        dst_width: i32,
        dst_height: i32,
        dst_format: ffi::AVPixelFormat,
    ) -> Result<Self, String> {
        init();
        let ctx = unsafe {
            ffi::sws_getContext(
                src_width,
                src_height,
                src_format,
                dst_width,
                dst_height,
                dst_format,
                ffi::SwsFlags::SWS_BILINEAR as c_int,
                null_mut(),
                null_mut(),
                null(),
            )
        };
        if ctx.is_null() {
            return Err("could not create the video scaler".to_string());
        }
        Ok(Self {
            ctx,
            src_width,
            src_height,
            src_format: src_format as i32,
        })
    }

    pub unsafe fn scale(
        &mut self,
        src: *const ffi::AVFrame,
        dst: *mut ffi::AVFrame,
    ) -> Result<(), String> {
        let written = ffi::sws_scale(
            self.ctx,
            (*src).data.as_ptr() as *const *const u8,
            (*src).linesize.as_ptr(),
            0,
            (*src).height,
            (*dst).data.as_ptr() as *const *mut u8,
            (*dst).linesize.as_ptr(),
        );
        if written < 0 {
            return Err(fail("could not scale the video frame", written));
        }
        Ok(())
    }
}

impl Drop for Scaler {
    fn drop(&mut self) {
        if !self.ctx.is_null() {
            unsafe { ffi::sws_freeContext(self.ctx) };
        }
    }
}

/// Resampler to 48 kHz stereo in whichever sample layout the Opus encoder accepts.
pub struct Resampler {
    ctx: *mut ffi::SwrContext,
    pub input_format: i32,
    pub input_rate: i32,
    pub input_channels: i32,
    pub output_format: ffi::AVSampleFormat,
}

impl Resampler {
    pub const RATE: i32 = 48_000;
    pub const CHANNELS: i32 = 2;

    pub fn new(
        frame: *const ffi::AVFrame,
        output_format: ffi::AVSampleFormat,
    ) -> Result<Self, String> {
        unsafe {
            let input = &*frame;
            if input.sample_rate <= 0 || input.ch_layout.nb_channels <= 0 {
                return Err("the audio stream has no usable sample rate or channel layout".to_string());
            }
            let mut output_layout: ffi::AVChannelLayout = std::mem::zeroed();
            ffi::av_channel_layout_default(&mut output_layout, Self::CHANNELS);
            let mut ctx: *mut ffi::SwrContext = null_mut();
            let ret = ffi::swr_alloc_set_opts2(
                &mut ctx,
                &output_layout,
                output_format,
                Self::RATE,
                &input.ch_layout,
                sample_fmt(input.format),
                input.sample_rate,
                0,
                null_mut(),
            );
            ffi::av_channel_layout_uninit(&mut output_layout);
            if ret < 0 || ctx.is_null() {
                if !ctx.is_null() {
                    ffi::swr_free(&mut ctx);
                }
                return Err(fail("could not create the audio resampler", ret));
            }
            let ret = ffi::swr_init(ctx);
            if ret < 0 {
                ffi::swr_free(&mut ctx);
                return Err(fail("could not initialize the audio resampler", ret));
            }
            Ok(Self {
                ctx,
                input_format: input.format,
                input_rate: input.sample_rate,
                input_channels: input.ch_layout.nb_channels,
                output_format,
            })
        }
    }

    pub fn output_capacity(&self, input_samples: i32) -> i32 {
        let upper = unsafe { ffi::swr_get_out_samples(self.ctx, input_samples) };
        upper.max(0).saturating_add(64)
    }

    /// Resamples one decoded frame (or drains with a null frame) into planar left/right samples.
    pub fn convert(
        &mut self,
        frame: *mut ffi::AVFrame,
        left: &mut Vec<f32>,
        right: &mut Vec<f32>,
    ) -> Result<usize, String> {
        unsafe {
            let input_samples = if frame.is_null() { 0 } else { (*frame).nb_samples };
            let capacity = self.output_capacity(input_samples);
            if capacity <= 0 {
                return Ok(0);
            }
            let (inputs, count) = if frame.is_null() {
                (null(), 0)
            } else {
                (
                    (*frame).data.as_ptr() as *const *mut u8 as *const *const u8,
                    input_samples,
                )
            };
            let produced = match self.output_format {
                ffi::AVSampleFormat::AV_SAMPLE_FMT_FLTP => {
                    left.resize(capacity as usize, 0.0);
                    right.resize(capacity as usize, 0.0);
                    let mut outputs: [*mut u8; 2] =
                        [left.as_mut_ptr() as *mut u8, right.as_mut_ptr() as *mut u8];
                    ffi::swr_convert(self.ctx, outputs.as_mut_ptr(), capacity, inputs, count)
                }
                ffi::AVSampleFormat::AV_SAMPLE_FMT_FLT => {
                    let mut packed = vec![0.0_f32; capacity as usize * 2];
                    let mut outputs: [*mut u8; 2] = [packed.as_mut_ptr() as *mut u8, null_mut()];
                    let produced =
                        ffi::swr_convert(self.ctx, outputs.as_mut_ptr(), capacity, inputs, count);
                    if produced < 0 {
                        return Err(fail("could not resample audio", produced));
                    }
                    let produced = produced as usize;
                    left.clear();
                    right.clear();
                    left.reserve(produced);
                    right.reserve(produced);
                    for pair in packed[..produced * 2].chunks_exact(2) {
                        left.push(pair[0]);
                        right.push(pair[1]);
                    }
                    return Ok(produced);
                }
                ffi::AVSampleFormat::AV_SAMPLE_FMT_S16 => {
                    let mut packed = vec![0_i16; capacity as usize * 2];
                    let mut outputs: [*mut u8; 2] = [packed.as_mut_ptr() as *mut u8, null_mut()];
                    let produced =
                        ffi::swr_convert(self.ctx, outputs.as_mut_ptr(), capacity, inputs, count);
                    if produced < 0 {
                        return Err(fail("could not resample audio", produced));
                    }
                    let produced = produced as usize;
                    left.clear();
                    right.clear();
                    left.reserve(produced);
                    right.reserve(produced);
                    for pair in packed[..produced * 2].chunks_exact(2) {
                        left.push(pair[0] as f32 / 32_768.0);
                        right.push(pair[1] as f32 / 32_768.0);
                    }
                    return Ok(produced);
                }
                _ => return Err("unsupported audio output sample format".to_string()),
            };
            if produced < 0 {
                return Err(fail("could not resample audio", produced));
            }
            let produced = produced as usize;
            left.truncate(produced);
            right.truncate(produced);
            Ok(produced)
        }
    }
}

impl Drop for Resampler {
    fn drop(&mut self) {
        if !self.ctx.is_null() {
            unsafe { ffi::swr_free(&mut self.ctx) };
        }
    }
}

// ---- output muxer ------------------------------------------------------------------------------

/// Bounded byte stream between the encoding worker and the reader. The worker blocks in `push`
/// (inside FFmpeg's AVIO write callback) when the reader falls behind, so a slow client pauses
/// encoding instead of buffering the whole video.
pub struct Queue {
    state: Mutex<QueueState>,
    data_ready: Condvar,
    space_ready: Condvar,
    max_bytes: usize,
}

struct QueueState {
    chunks: VecDeque<Vec<u8>>,
    front: usize,
    bytes: usize,
    eof: bool,
    error: Option<String>,
    cancelled: bool,
}

impl Queue {
    pub fn new(max_bytes: usize) -> Arc<Self> {
        Arc::new(Self {
            state: Mutex::new(QueueState {
                chunks: VecDeque::new(),
                front: 0,
                bytes: 0,
                eof: false,
                error: None,
                cancelled: false,
            }),
            data_ready: Condvar::new(),
            space_ready: Condvar::new(),
            max_bytes,
        })
    }

    pub fn push(&self, data: &[u8]) -> bool {
        if data.is_empty() {
            return true;
        }
        let mut state = self.state.lock().unwrap_or_else(|poisoned| poisoned.into_inner());
        while state.bytes > 0
            && state.bytes.saturating_add(data.len()) > self.max_bytes
            && !state.cancelled
            && !state.eof
        {
            state = self
                .space_ready
                .wait(state)
                .unwrap_or_else(|poisoned| poisoned.into_inner());
        }
        if state.cancelled || state.eof {
            return false;
        }
        state.chunks.push_back(data.to_vec());
        state.bytes = state.bytes.saturating_add(data.len());
        self.data_ready.notify_one();
        true
    }

    pub fn read(&self, output: &mut [u8]) -> Result<usize, String> {
        if output.is_empty() {
            return Ok(0);
        }
        let mut state = self.state.lock().unwrap_or_else(|poisoned| poisoned.into_inner());
        loop {
            if state.cancelled {
                return Err("the video stream was cancelled".to_string());
            }
            if !state.chunks.is_empty() {
                let count = {
                    let front = state.chunks.front().unwrap();
                    if state.front >= front.len() {
                        state.chunks.pop_front();
                        state.front = 0;
                        continue;
                    }
                    let count = output.len().min(front.len() - state.front);
                    output[..count].copy_from_slice(&front[state.front..state.front + count]);
                    count
                };
                state.front += count;
                state.bytes = state.bytes.saturating_sub(count);
                if state.front >= state.chunks.front().map_or(0, Vec::len) {
                    state.chunks.pop_front();
                    state.front = 0;
                }
                self.space_ready.notify_all();
                return Ok(count);
            }
            if let Some(error) = &state.error {
                return Err(error.clone());
            }
            if state.eof {
                return Ok(0);
            }
            state = self
                .data_ready
                .wait(state)
                .unwrap_or_else(|poisoned| poisoned.into_inner());
        }
    }

    pub fn cancel(&self) {
        let mut state = self.state.lock().unwrap_or_else(|poisoned| poisoned.into_inner());
        state.cancelled = true;
        self.data_ready.notify_all();
        self.space_ready.notify_all();
    }

    pub fn is_cancelled(&self) -> bool {
        self.state
            .lock()
            .unwrap_or_else(|poisoned| poisoned.into_inner())
            .cancelled
    }

    pub fn finish(&self, error: Option<String>) {
        let mut state = self.state.lock().unwrap_or_else(|poisoned| poisoned.into_inner());
        state.eof = true;
        if let Some(error) = error {
            if state.error.is_none() && !state.cancelled {
                state.error = Some(error);
            }
        }
        self.data_ready.notify_all();
        self.space_ready.notify_all();
    }
}

struct SinkOpaque {
    queue: Arc<Queue>,
}

unsafe extern "C" fn write_packet(opaque: *mut c_void, buf: *const u8, size: c_int) -> c_int {
    if opaque.is_null() || buf.is_null() || size <= 0 {
        return 0;
    }
    let sink = &*(opaque as *const SinkOpaque);
    let data = std::slice::from_raw_parts(buf, size as usize);
    if sink.queue.push(data) {
        size
    } else {
        AVERROR_EXIT
    }
}

/// WebM output context writing into a [`Queue`] through `avio_alloc_context`.
pub struct Muxer {
    ctx: *mut ffi::AVFormatContext,
    pb: *mut ffi::AVIOContext,
    sink: *mut SinkOpaque,
    header_written: bool,
}

impl Muxer {
    pub fn new(queue: Arc<Queue>) -> Result<Self, String> {
        init();
        let name = CString::new("webm").expect("static name");
        let mut ctx: *mut ffi::AVFormatContext = null_mut();
        let ret = unsafe {
            ffi::avformat_alloc_output_context2(&mut ctx, null(), name.as_ptr(), null())
        };
        if ret < 0 || ctx.is_null() {
            return Err(fail("could not create the WebM muxer", ret));
        }
        let buffer_size = 32 * 1024;
        let buffer = unsafe { ffi::av_malloc(buffer_size) } as *mut u8;
        if buffer.is_null() {
            unsafe { ffi::avformat_free_context(ctx) };
            return Err("could not allocate the WebM output buffer".to_string());
        }
        let sink = Box::into_raw(Box::new(SinkOpaque { queue }));
        let pb = unsafe {
            ffi::avio_alloc_context(
                buffer,
                buffer_size as c_int,
                1,
                sink as *mut c_void,
                None,
                Some(write_packet),
                None,
            )
        };
        if pb.is_null() {
            unsafe {
                let mut allocation = buffer as *mut c_void;
                ffi::av_freep(&mut allocation as *mut *mut c_void as *mut c_void);
                drop(Box::from_raw(sink));
                ffi::avformat_free_context(ctx);
            }
            return Err("could not create the WebM output context".to_string());
        }
        unsafe {
            (*ctx).pb = pb;
            (*ctx).flags |= ffi::AVFMT_FLAG_CUSTOM_IO;
        }
        Ok(Self {
            ctx,
            pb,
            sink,
            header_written: false,
        })
    }

    /// Time base the muxer settled on for a stream after the header was written.
    pub fn stream_time_base(&self, index: i32) -> ffi::AVRational {
        unsafe {
            let stream = *(*self.ctx).streams.add(index as usize);
            (*stream).time_base
        }
    }

    pub fn add_stream(&mut self) -> Result<*mut ffi::AVStream, String> {
        let stream = unsafe { ffi::avformat_new_stream(self.ctx, null()) };
        if stream.is_null() {
            return Err("could not create a WebM stream".to_string());
        }
        Ok(stream)
    }

    pub fn write_header(&mut self) -> Result<(), String> {
        let mut options: *mut ffi::AVDictionary = null_mut();
        let key = CString::new("live").expect("static option");
        let value = CString::new("1").expect("static option");
        unsafe {
            ffi::av_dict_set(&mut options, key.as_ptr(), value.as_ptr(), 0);
            let ret = ffi::avformat_write_header(self.ctx, &mut options);
            ffi::av_dict_free(&mut options);
            if ret < 0 {
                return Err(fail("could not write the WebM header", ret));
            }
            ffi::avio_flush(self.pb);
        }
        self.header_written = true;
        Ok(())
    }

    pub unsafe fn write_packet(&mut self, packet: *mut ffi::AVPacket) -> Result<(), String> {
        let ret = ffi::av_interleaved_write_frame(self.ctx, packet);
        if ret < 0 {
            return Err(fail("could not write a WebM packet", ret));
        }
        ffi::avio_flush(self.pb);
        Ok(())
    }

    pub fn finish(&mut self) -> Result<(), String> {
        if !self.header_written {
            return Ok(());
        }
        self.header_written = false;
        unsafe {
            let ret = ffi::av_write_trailer(self.ctx);
            ffi::avio_flush(self.pb);
            if ret < 0 {
                return Err(fail("could not finish the WebM stream", ret));
            }
        }
        Ok(())
    }
}

impl Drop for Muxer {
    fn drop(&mut self) {
        unsafe {
            if !self.ctx.is_null() {
                // The custom AVIO is owned here, not by the format context.
                (*self.ctx).pb = null_mut();
                ffi::avformat_free_context(self.ctx);
                self.ctx = null_mut();
            }
            if !self.pb.is_null() {
                ffi::av_freep(&mut (*self.pb).buffer as *mut *mut u8 as *mut c_void);
                ffi::avio_context_free(&mut self.pb);
            }
            if !self.sink.is_null() {
                drop(Box::from_raw(self.sink));
                self.sink = null_mut();
            }
        }
    }
}

/// Owned encoder context.
pub struct Encoder {
    ctx: *mut ffi::AVCodecContext,
}

impl Encoder {
    pub fn new(ctx: *mut ffi::AVCodecContext) -> Self {
        Self { ctx }
    }

    pub fn ctx(&self) -> *mut ffi::AVCodecContext {
        self.ctx
    }
}

impl Drop for Encoder {
    fn drop(&mut self) {
        if !self.ctx.is_null() {
            unsafe { ffi::avcodec_free_context(&mut self.ctx) };
        }
    }
}

/// Finds an encoder by its FFmpeg name, failing with a message that names it.
pub fn find_encoder(name: &str) -> Result<*const ffi::AVCodec, String> {
    init();
    let c_name = CString::new(name).map_err(|_| "invalid encoder name".to_string())?;
    let codec = unsafe { ffi::avcodec_find_encoder_by_name(c_name.as_ptr()) };
    if codec.is_null() {
        return Err(format!("the FFmpeg {name} encoder is not available in this build"));
    }
    Ok(codec)
}

/// Picks the first sample format from a preference list that `codec` actually accepts.
pub fn choose_sample_format(codec: *const ffi::AVCodec) -> ffi::AVSampleFormat {
    let mut configs: *const c_void = null();
    let mut count: c_int = 0;
    let ret = unsafe {
        ffi::avcodec_get_supported_config(
            null(),
            codec,
            ffi::AVCodecConfig::AV_CODEC_CONFIG_SAMPLE_FORMAT,
            0,
            &mut configs,
            &mut count,
        )
    };
    let all = ret >= 0 && configs.is_null();
    let supported: &[ffi::AVSampleFormat] = if ret >= 0 && !configs.is_null() && count > 0 {
        unsafe { std::slice::from_raw_parts(configs as *const ffi::AVSampleFormat, count as usize) }
    } else {
        &[]
    };
    for wanted in [
        ffi::AVSampleFormat::AV_SAMPLE_FMT_FLTP,
        ffi::AVSampleFormat::AV_SAMPLE_FMT_FLT,
        ffi::AVSampleFormat::AV_SAMPLE_FMT_S16,
    ] {
        if all || supported.contains(&wanted) {
            return wanted;
        }
    }
    ffi::AVSampleFormat::AV_SAMPLE_FMT_FLT
}

/// Allocates and opens an encoder found by its FFmpeg name, copying its parameters to `stream`.
pub fn open_encoder(
    name: &str,
    stream: *mut ffi::AVStream,
    configure: impl FnOnce(*mut ffi::AVCodecContext) -> Result<(), String>,
) -> Result<Encoder, String> {
    let codec = find_encoder(name)?;
    open_encoder_with(codec, name, stream, configure)
}

/// Opens an already found encoder, so callers can inspect its capabilities first.
pub fn open_encoder_with(
    codec: *const ffi::AVCodec,
    name: &str,
    stream: *mut ffi::AVStream,
    configure: impl FnOnce(*mut ffi::AVCodecContext) -> Result<(), String>,
) -> Result<Encoder, String> {
    init();
    let ctx = unsafe { ffi::avcodec_alloc_context3(codec) };
    if ctx.is_null() {
        return Err("could not allocate an encoder context".to_string());
    }
    let encoder = Encoder::new(ctx);
    configure(ctx)?;
    unsafe {
        (*ctx).flags |= ffi::AV_CODEC_FLAG_GLOBAL_HEADER as c_int;
        let mut options: *mut ffi::AVDictionary = null_mut();
        let ret = ffi::avcodec_open2(ctx, codec, &mut options);
        ffi::av_dict_free(&mut options);
        if ret < 0 {
            return Err(fail(&format!("could not open the {name} encoder"), ret));
        }
        let ret = ffi::avcodec_parameters_from_context((*stream).codecpar, ctx);
        if ret < 0 {
            return Err(fail("could not configure the WebM stream", ret));
        }
        (*stream).time_base = (*ctx).time_base;
    }
    Ok(encoder)
}

pub fn set_option(
    ctx: *mut ffi::AVCodecContext,
    key: &str,
    value: &str,
) -> Result<(), String> {
    let key_c = CString::new(key).map_err(|_| "invalid option name".to_string())?;
    let value_c = CString::new(value).map_err(|_| "invalid option value".to_string())?;
    let ret = unsafe {
        ffi::av_opt_set(
            (*ctx).priv_data,
            key_c.as_ptr(),
            value_c.as_ptr(),
            0,
        )
    };
    if ret < 0 {
        return Err(format!("could not set encoder option {key}={value}: {}", ff_error(ret)));
    }
    Ok(())
}

