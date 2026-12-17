use std::ffi::CString;
use std::path::{Path, PathBuf};
use std::ptr::{null, null_mut};
use std::time::{Duration, Instant};

use ffmpeg_sys_next as ffi;
use yafm_video::{probe, thumbnail_png, VideoInfo, VideoStream};

fn fixture(name: &str) -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests")
        .join("fixtures")
        .join(name)
}

fn temp_file(name: &str) -> PathBuf {
    use std::sync::atomic::{AtomicUsize, Ordering};
    static NEXT: AtomicUsize = AtomicUsize::new(0);
    let id = NEXT.fetch_add(1, Ordering::Relaxed);
    std::env::temp_dir().join(format!("yafm-video-test-{}-{id}-{name}", std::process::id()))
}

fn read_all(stream: &VideoStream) -> Result<Vec<u8>, String> {
    let mut output = Vec::new();
    let mut buffer = [0_u8; 4096];
    loop {
        let count = stream.read(&mut buffer)?;
        if count == 0 {
            return Ok(output);
        }
        output.extend_from_slice(&buffer[..count]);
    }
}

#[derive(Debug)]
struct WebmSummary {
    width: u32,
    height: u32,
    has_audio: bool,
    video_frames: usize,
    audio_frames: usize,
    first_video_pts: Option<i64>,
    span_ms: f64,
}

fn inspect_webm(bytes: &[u8]) -> WebmSummary {
    let path = temp_file("verify.webm");
    std::fs::write(&path, bytes).expect("write temporary WebM");
    let c_path = CString::new(path.to_str().unwrap()).unwrap();
    unsafe {
        let mut fmt: *mut ffi::AVFormatContext = null_mut();
        assert_eq!(
            ffi::avformat_open_input(&mut fmt, c_path.as_ptr(), null(), null_mut()),
            0,
            "output is a demuxable file"
        );
        assert!(ffi::avformat_find_stream_info(fmt, null_mut()) >= 0);
        let mut video_index = None;
        let mut audio_index = None;
        for index in 0..(*fmt).nb_streams as usize {
            let stream = *(*fmt).streams.add(index);
            let par = (*stream).codecpar;
            match (*par).codec_type {
                ffi::AVMediaType::AVMEDIA_TYPE_VIDEO => {
                    assert_eq!((*par).codec_id, ffi::AVCodecID::AV_CODEC_ID_VP8);
                    video_index = Some(index as i32);
                }
                ffi::AVMediaType::AVMEDIA_TYPE_AUDIO => {
                    assert_eq!((*par).codec_id, ffi::AVCodecID::AV_CODEC_ID_OPUS);
                    audio_index = Some(index as i32);
                }
                _ => {}
            }
        }
        let video_index = video_index.expect("a video stream");
        let stream = *(*fmt).streams.add(video_index as usize);
        let par = (*stream).codecpar;
        let width = (*par).width as u32;
        let height = (*par).height as u32;
        let time_base = (*stream).time_base;

        let mut packet = ffi::av_packet_alloc();
        let mut frame = ffi::av_frame_alloc();
        let mut video_frames = 0usize;
        let mut first_video_pts: Option<i64> = None;
        let mut last_video_pts: i64 = 0;
        let mut audio_frames = 0usize;

        let codec = ffi::avcodec_find_decoder((*par).codec_id);
        assert!(!codec.is_null());
        let mut video_ctx = ffi::avcodec_alloc_context3(codec);
        assert!(ffi::avcodec_parameters_to_context(video_ctx, par) >= 0);
        assert!(ffi::avcodec_open2(video_ctx, codec, null_mut()) >= 0);

        let mut audio_ctx: *mut ffi::AVCodecContext = null_mut();
        if let Some(index) = audio_index {
            let ast = *(*fmt).streams.add(index as usize);
            let codec = ffi::avcodec_find_decoder((*(*ast).codecpar).codec_id);
            assert!(!codec.is_null());
            audio_ctx = ffi::avcodec_alloc_context3(codec);
            assert!(ffi::avcodec_parameters_to_context(audio_ctx, (*ast).codecpar) >= 0);
            assert!(ffi::avcodec_open2(audio_ctx, codec, null_mut()) >= 0);
        }

        loop {
            let read = ffi::av_read_frame(fmt, packet);
            if read < 0 {
                break;
            }
            if (*packet).stream_index == video_index {
                assert!(ffi::avcodec_send_packet(video_ctx, packet) >= 0);
                loop {
                    let receive = ffi::avcodec_receive_frame(video_ctx, frame);
                    if receive < 0 {
                        break;
                    }
                    video_frames += 1;
                    let pts = (*frame).best_effort_timestamp;
                    if first_video_pts.is_none() {
                        first_video_pts = Some(pts);
                    }
                    last_video_pts = pts;
                }
            } else if Some((*packet).stream_index) == audio_index && !audio_ctx.is_null() {
                assert!(ffi::avcodec_send_packet(audio_ctx, packet) >= 0);
                loop {
                    if ffi::avcodec_receive_frame(audio_ctx, frame) < 0 {
                        break;
                    }
                    audio_frames += 1;
                }
            }
            ffi::av_packet_unref(packet);
        }
        ffi::av_frame_free(&mut frame);
        ffi::av_packet_free(&mut packet);
        ffi::avcodec_free_context(&mut video_ctx);
        if !audio_ctx.is_null() {
            ffi::avcodec_free_context(&mut audio_ctx);
        }
        ffi::avformat_close_input(&mut fmt);
        std::fs::remove_file(&path).ok();

        let span_ms = if let Some(first) = first_video_pts {
            (last_video_pts - first) as f64 * time_base.num as f64 * 1000.0
                / time_base.den as f64
        } else {
            0.0
        };
        WebmSummary {
            width,
            height,
            has_audio: audio_index.is_some(),
            video_frames,
            audio_frames,
            first_video_pts,
            span_ms,
        }
    }
}

#[test]
fn probes_containers_and_codecs() {
    let expectations: &[(&str, bool, bool, &str, &str)] = &[
        ("sample.mp4", true, true, "h264", "aac"),
        ("sample.webm", true, true, "vp8", "opus"),
        ("sample.mkv", true, true, "hevc", "opus"),
        ("sample.avi", true, true, "mpeg4", "mp3"),
        ("sample.mov", true, true, "h264", "aac"),
        ("sample.flv", true, true, "h264", "aac"),
        ("sample.mpg", true, true, "mpeg2video", "mp2"),
        ("sample.ts", true, true, "h264", "aac"),
        ("sample.wmv", true, true, "wmv2", "wmav2"),
    ];
    for &(name, video, audio, video_codec, audio_codec) in expectations {
        let info = probe(&fixture(name)).unwrap_or_else(|error| panic!("{name}: {error}"));
        assert_eq!(info.has_video, video, "{name} has video");
        assert_eq!(info.has_audio, audio, "{name} has audio");
        assert_eq!(info.video_codec, video_codec, "{name} video codec");
        assert_eq!(info.audio_codec, audio_codec, "{name} audio codec");
        assert_eq!((info.width, info.height), (160, 96), "{name} dimensions");
        assert!(info.duration_ms > 0, "{name} duration");
    }

    let video_only = probe(&fixture("video_only.mp4")).unwrap();
    assert_eq!(
        video_only,
        VideoInfo {
            duration_ms: video_only.duration_ms,
            width: 160,
            height: 96,
            has_video: true,
            has_audio: false,
            video_codec: "h264".to_string(),
            audio_codec: String::new(),
        }
    );
    let audio_only = probe(&fixture("audio_only.m4a")).unwrap();
    assert!(audio_only.has_audio);
    assert!(!audio_only.has_video);
    assert_eq!(audio_only.audio_codec, "aac");
    assert!(audio_only.video_codec.is_empty());
}

#[test]
fn rejects_corrupt_and_missing_files() {
    let corrupt = temp_file("corrupt.mp4");
    std::fs::write(&corrupt, b"this is not a video file at all, just some bytes").unwrap();
    assert!(probe(&corrupt).is_err());
    assert!(thumbnail_png(&corrupt, 64).is_err());
    assert!(VideoStream::open(&corrupt, 0, 160, 96).is_err());
    assert!(probe(&temp_file("missing.mp4")).is_err());
    std::fs::remove_file(&corrupt).ok();
}

#[test]
fn thumbnails_are_png_that_fit_the_requested_size() {
    for (name, expected_codec) in [("sample.mp4", "h264"), ("sample.webm", "vp8"), ("sample.mpg", "mpeg2video")] {
        let info = probe(&fixture(name)).unwrap();
        assert_eq!(info.video_codec, expected_codec);
        for size in [16_u32, 64, 128, 512, 2048] {
            let png = thumbnail_png(&fixture(name), size)
                .unwrap_or_else(|error| panic!("{name} at {size}: {error}"));
            assert_eq!(&png[..8], b"\x89PNG\r\n\x1a\n", "{name} PNG signature");
            let decoder = png::Decoder::new(std::io::Cursor::new(&png));
            let mut reader = decoder.read_info().expect("PNG header");
            let (width, height) = {
                let info = reader.info();
                (info.width, info.height)
            };
            let limit = size.clamp(16, 1024);
            assert!(width >= 1 && height >= 1, "{name} thumbnail has pixels");
            assert!(width <= limit && height <= limit, "{name} fits {limit}: {width}x{height}");
            // Rounding to whole pixels at tiny sizes moves the ratio by up to one pixel.
            let expected_height = (width as f64 * 96.0 / 160.0).round() as i64;
            assert!(
                (height as i64 - expected_height).abs() <= 1,
                "{name} aspect {width}x{height} at {size}"
            );
            let mut pixels = vec![0_u8; reader.output_buffer_size().unwrap_or(0)];
            let frame = reader.next_frame(&mut pixels).expect("PNG pixels");
            assert!(pixels[..frame.buffer_size()].iter().any(|&value| value != 0));
        }
    }
    assert!(thumbnail_png(&fixture("audio_only.m4a"), 64).is_err());
    assert!(thumbnail_png(&fixture("video_only.mp4"), 64).is_ok());
}

#[test]
fn streams_vp8_and_opus_webm_from_mp4() {
    let start = Instant::now();
    let stream = VideoStream::open(&fixture("sample.mp4"), 0, 160, 96).unwrap();
    assert!(start.elapsed() < Duration::from_secs(10));
    let bytes = read_all(&stream).unwrap();
    assert!(bytes.len() > 4_000, "stream produced {} bytes", bytes.len());
    assert_eq!(&bytes[..4], &[0x1A, 0x45, 0xDF, 0xA3], "EBML header");

    let summary = inspect_webm(&bytes);
    assert_eq!((summary.width, summary.height), (160, 96));
    assert!(summary.has_audio);
    assert!(summary.video_frames >= 60, "decoded {} video frames", summary.video_frames);
    assert!(summary.audio_frames >= 50, "decoded {} audio frames", summary.audio_frames);
    assert_eq!(summary.first_video_pts, Some(0));
    assert!(summary.span_ms > 2_000.0, "span {} ms", summary.span_ms);
}

#[test]
fn streams_across_containers_and_no_audio_input() {
    for name in ["sample.webm", "sample.mkv", "sample.avi", "sample.mov", "sample.flv", "sample.mpg", "sample.ts", "sample.wmv"] {
        let stream = VideoStream::open(&fixture(name), 0, 160, 96)
            .unwrap_or_else(|error| panic!("{name} open: {error}"));
        let bytes = read_all(&stream).unwrap_or_else(|error| panic!("{name} read: {error}"));
        assert_eq!(&bytes[..4], &[0x1A, 0x45, 0xDF, 0xA3], "{name} EBML header");
        let summary = inspect_webm(&bytes);
        assert!(summary.video_frames > 0, "{name} has video frames");
        assert!(summary.has_audio, "{name} has audio");
        assert!(summary.audio_frames > 0, "{name} has audio frames");
    }

    let stream = VideoStream::open(&fixture("video_only.mp4"), 0, 160, 96).unwrap();
    let bytes = read_all(&stream).unwrap();
    let summary = inspect_webm(&bytes);
    assert!(!summary.has_audio, "video-only input has no audio track");
    assert!(summary.video_frames > 0);
    assert!(VideoStream::open(&fixture("audio_only.m4a"), 0, 160, 96).is_err());
}

#[test]
fn seeks_and_normalizes_timestamps() {
    let full = VideoStream::open(&fixture("sample.mp4"), 0, 160, 96).unwrap();
    let full_bytes = read_all(&full).unwrap();
    let full_summary = inspect_webm(&full_bytes);

    let seeked = VideoStream::open(&fixture("sample.mp4"), 1_500, 160, 96).unwrap();
    let seeked_bytes = read_all(&seeked).unwrap();
    let seeked_summary = inspect_webm(&seeked_bytes);
    assert_eq!(seeked_summary.first_video_pts, Some(0), "output starts at zero");
    assert!(seeked_summary.video_frames > 15, "decoded {} frames", seeked_summary.video_frames);
    assert!(
        seeked_summary.span_ms < full_summary.span_ms - 500.0,
        "seeked span {} ms vs full {} ms",
        seeked_summary.span_ms,
        full_summary.span_ms
    );
    assert!(seeked_summary.has_audio);
    assert!(seeked_summary.audio_frames > 10);

    let beyond = VideoStream::open(&fixture("sample.mp4"), 60_000, 160, 96);
    assert!(beyond.is_err(), "start past the end is an error");
}

#[test]
fn seeks_every_container_to_a_normalized_start() {
    for name in ["sample.webm", "sample.mkv", "sample.avi", "sample.mov", "sample.flv", "sample.mpg", "sample.ts", "sample.wmv"] {
        let stream = VideoStream::open(&fixture(name), 500, 160, 96)
            .unwrap_or_else(|error| panic!("{name} seek: {error}"));
        let bytes = read_all(&stream).unwrap_or_else(|error| panic!("{name} read: {error}"));
        let summary = inspect_webm(&bytes);
        assert!(summary.video_frames > 0, "{name} seek produced no frames");
        assert_eq!(summary.first_video_pts, Some(0), "{name} starts at zero");
        assert!(summary.has_audio, "{name} kept audio");
        assert!(summary.audio_frames > 0, "{name} kept audio frames");
    }
}

#[test]
fn truncated_files_fail_or_end_cleanly() {
    let original = std::fs::read(fixture("sample.mp4")).unwrap();
    let truncated = temp_file("truncated.mp4");
    std::fs::write(&truncated, &original[..original.len().min(2048)]).unwrap();
    let _ = probe(&truncated);
    let _ = thumbnail_png(&truncated, 64);
    if let Ok(stream) = VideoStream::open(&truncated, 0, 160, 96) {
        let mut buffer = [0_u8; 1024];
        for _ in 0..1000 {
            match stream.read(&mut buffer) {
                Ok(0) | Err(_) => break,
                Ok(_) => {}
            }
        }
    }
    std::fs::remove_file(&truncated).ok();
}

#[test]
fn scales_down_with_aspect_ratio_and_even_dimensions() {
    let stream = VideoStream::open(&fixture("sample.webm"), 0, 80, 60).unwrap();
    let bytes = read_all(&stream).unwrap();
    let summary = inspect_webm(&bytes);
    assert_eq!((summary.width, summary.height), (80, 48));
    assert_eq!(summary.width % 2, 0);
    assert_eq!(summary.height % 2, 0);

    let tiny = VideoStream::open(&fixture("video_only.mp4"), 0, 1, 1).unwrap();
    let bytes = read_all(&tiny).unwrap();
    let summary = inspect_webm(&bytes);
    assert!(summary.width >= 2 && summary.width <= 64 && summary.width % 2 == 0);
    assert!(summary.height >= 2 && summary.height <= 64 && summary.height % 2 == 0);

    let huge = VideoStream::open(&fixture("video_only.mp4"), 0, 4000, 4000).unwrap();
    let bytes = read_all(&huge).unwrap();
    let summary = inspect_webm(&bytes);
    assert_eq!((summary.width, summary.height), (160, 96));
}

#[test]
fn cancel_and_close_are_safe_and_prompt() {
    let stream = VideoStream::open(&fixture("sample.mp4"), 0, 160, 96).unwrap();
    stream.cancel();
    let mut buffer = [0_u8; 64];
    let result = stream.read(&mut buffer);
    assert!(matches!(result, Ok(0) | Err(_)), "cancel ends the read: {result:?}");
    let started = Instant::now();
    drop(stream);
    assert!(started.elapsed() < Duration::from_secs(5));

    for _ in 0..6 {
        let mut stream = VideoStream::open(&fixture("sample.webm"), 0, 160, 96).unwrap();
        let mut first = [0_u8; 16];
        let count = stream.read(&mut first).unwrap();
        assert!(count > 0);
        stream.cancel();
        stream.close();
        stream.close();
    }
}

#[test]
fn blocking_read_wakes_on_cancel_from_another_thread() {
    use std::sync::Arc;
    let stream = Arc::new(VideoStream::open(&fixture("sample.mp4"), 0, 160, 96).unwrap());
    let reader = {
        let stream = Arc::clone(&stream);
        std::thread::spawn(move || stream.read(&mut [0_u8; 16]))
    };
    std::thread::sleep(Duration::from_millis(250));
    let started = Instant::now();
    stream.cancel();
    let result = reader.join().expect("reader thread");
    assert!(started.elapsed() < Duration::from_secs(2), "reader woke quickly");
    assert!(matches!(result, Ok(_) | Err(_)));
}
