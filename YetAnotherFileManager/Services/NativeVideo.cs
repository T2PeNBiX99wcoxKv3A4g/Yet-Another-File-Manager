#if WINDOWS
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Decodes a video file with Windows Media Foundation's Source Reader so formats the WebView's
///     Chromium cannot play (HEVC, AVI, WMV, …) still preview. Video is converted to RGB32 at a
///     preview-sized frame and audio to 16-bit PCM; both are paced against a stopwatch and handed to
///     the callbacks in real time. The session owns one dedicated worker thread and every COM object
///     lives on it.
/// </summary>
[SupportedOSPlatform("windows")]
internal sealed partial class NativeVideoSession : IDisposable
{
    private const uint MfVersion = 0x00020070;
    private const uint CoInitMultithreaded = 0;
    private const int AnyStream = unchecked((int)0xFFFFFFFE);
    private const int AllStreams = unchecked((int)0xFFFFFFFE);
    private const int FirstVideoStream = unchecked((int)0xFFFFFFFC);
    private const int FirstAudioStream = unchecked((int)0xFFFFFFFD);
    private const int MediaSource = -1;
    private const uint FlagError = 1;
    private const uint FlagEndOfStream = 2;

    /// <summary>
    ///     Audio is delivered this far ahead of the playback clock. The page queues each chunk 80 ms
    ///     after it arrives, so an 80 ms lead makes it sound exactly at its timestamp; playback starts
    ///     with the same 80 ms pre-roll so the first video frame is painted at that same instant.
    /// </summary>
    private const long AudioLeadUs = 80_000;

    private const long PreRollUs = 80_000;
    private const long LookaheadUs = 300_000;

    private static readonly Guid SourceReaderEnableVideoProcessing =
        new("fb394f3d-ccf1-42ee-bbb3-f9b845d5681d");

    private static readonly Guid SourceReaderEnableAdvancedVideoProcessing =
        new("0f81da2c-b537-4672-a8b2-a681b17307a3");

    private static readonly Guid MediaTypeMajorType = new("48eba18e-f8c9-4687-bf11-0a74c9f96a8f");
    private static readonly Guid MediaTypeSubtype = new("f7e34c9a-42e8-4714-b74b-cb29d72c35e5");
    private static readonly Guid MediaTypeFrameSize = new("1652c33d-d6b2-4012-b834-72030849a37d");
    private static readonly Guid MediaTypeDefaultStride = new("644b4e48-1e02-4516-b0eb-c01ca9d49ac6");
    private static readonly Guid MediaTypeAudioNumChannels = new("37e48bf5-645e-4c5b-89de-ada9e29b696a");
    private static readonly Guid MediaTypeAudioSamplesPerSecond = new("5faeeae7-0290-4c31-9e8a-c534f68d9dba");
    private static readonly Guid MediaTypeAudioBitsPerSample = new("f2deb57f-40fa-4764-aa33-ed4f2d1ff669");
    private static readonly Guid MediaTypeAudioBlockAlignment = new("322de230-9eeb-43bd-ab7a-ff412251541d");
    private static readonly Guid MediaTypeAudioAvgBytesPerSecond = new("1aab75c8-cfef-451c-ab95-ac034b8e1731");
    private static readonly Guid MajorTypeVideo = new("73646976-0000-0010-8000-00aa00389b71");
    private static readonly Guid MajorTypeAudio = new("73647561-0000-0010-8000-00aa00389b71");
    private static readonly Guid SubtypeRgb32 = new("00000016-0000-0010-8000-00aa00389b71");
    private static readonly Guid SubtypePcm = new("00000001-0000-0010-8000-00aa00389b71");
    private static readonly Guid PresentationDuration = new("6c990d33-bb8e-477a-8598-0d5d96fcd88a");

    private static readonly Lock MediaFoundationGate = new();
    private static bool _mediaFoundationStarted;

    private readonly string _path;
    private readonly int _requestedWidth;
    private readonly int _requestedHeight;
    private readonly Action<double, int, int, bool> _onReady;
    private readonly Action<long, long, byte[], int, int> _onFrame;
    private readonly Action<long, long, byte[]> _onAudio;
    private readonly Action<long> _onEnd;
    private readonly Action<string> _onError;
    private readonly object _gate = new();
    private readonly Thread _thread;

    private nint _reader;
    private long _durationUs;
    private double _durationSeconds;
    private int _frameWidth;
    private int _frameHeight;
    private int _decodeWidth;
    private int _decodeHeight;
    private int _stride;
    private int _videoStreamIndex = -1;
    private int _audioStreamIndex = -1;
    private bool _hasAudio;
    private int _audioChannels = 2;
    private int _audioSampleRate = 48000;

    private bool _disposed;
    private bool _playing;
    private bool _ended;
    private bool _needsPreviewFrame = true;
    private long _seekTargetUs = -1;
    private long _seekTargetEpoch;
    private long _lastEpoch;
    private long _skipBeforeUs;
    private long _positionBaseUs;
    private long _clockStartTicks;

    private float _audioCarryLeft;
    private float _audioCarryRight;
    private double _audioCursor;
    private bool _audioFirst = true;

    public NativeVideoSession(string path, int requestedWidth, int requestedHeight,
        Action<double, int, int, bool> onReady,
        Action<long, long, byte[], int, int> onFrame,
        Action<long, long, byte[]> onAudio,
        Action<long> onEnd,
        Action<string> onError)
    {
        _path = path;
        _requestedWidth = Math.Clamp(requestedWidth, 64, 640);
        _requestedHeight = Math.Clamp(requestedHeight, 48, 640);
        _onReady = onReady;
        _onFrame = onFrame;
        _onAudio = onAudio;
        _onEnd = onEnd;
        _onError = onError;
        _thread = new Thread(Run) { IsBackground = true, Name = "NativeVideo" };
        _thread.Start();
    }

    /// <summary>Resumes decoding from the last paused position.</summary>
    public void Play()
    {
        lock (_gate)
        {
            if (_disposed || _playing)
            {
                Monitor.PulseAll(_gate);
                return;
            }

            var replay = _ended || (_durationUs > 0 && _positionBaseUs >= _durationUs - 1_000);
            _playing = true;
            _ended = false;

            // Each start flushes and re-seeks to the paused position: audio chunks already sent
            // before a pause were stopped by the page, so only a fresh seek gives a clean start.
            // Playing again after the end restarts from the beginning instead of seeking back to
            // the end and immediately ending once more.
            if (_seekTargetUs < 0)
            {
                _seekTargetUs = replay ? 0 : Math.Max(0, _positionBaseUs);
                _seekTargetEpoch = _lastEpoch;
            }

            Monitor.PulseAll(_gate);
        }
    }

    /// <summary>Blocks delivery until <see cref="Play" /> is called again; the clock stops too.</summary>
    public void Pause()
    {
        lock (_gate)
        {
            if (_disposed)
                return;

            if (_playing)
            {
                _positionBaseUs = Math.Max(0, PositionUsLocked());
                _playing = false;
            }

            Monitor.PulseAll(_gate);
        }
    }

    /// <summary>
    ///     Flushes the reader and restarts decoding at <paramref name="seconds" />. The epoch is the
    ///     page's seek generation; packets from older generations are dropped there as stale.
    /// </summary>
    public void Seek(double seconds, long epoch)
    {
        if (!double.IsFinite(seconds))
            return;

        lock (_gate)
        {
            if (_disposed || epoch < _lastEpoch)
                return;

            var target = (long)Math.Round(Math.Max(0, seconds) * 1_000_000.0);
            if (_durationUs > 0 && target > _durationUs)
                target = _durationUs;

            _seekTargetUs = target;
            _seekTargetEpoch = epoch;
            _lastEpoch = epoch;
            _ended = false;
            _needsPreviewFrame = true;
            Monitor.PulseAll(_gate);
        }
    }

    /// <summary>Stops the worker. COM objects are released by the worker itself, never from here.</summary>
    public void Dispose()
    {
        lock (_gate)
        {
            if (_disposed)
                return;

            _disposed = true;
            Monitor.PulseAll(_gate);
        }

        // A reader blocked on a damaged file may not return at once; the thread is a background
        // one and releases its own interfaces in its finally block.
        _thread.Join(TimeSpan.FromSeconds(2));
    }

    private long PositionUsLocked()
    {
        if (!_playing)
            return _positionBaseUs;

        var elapsed = Stopwatch.GetTimestamp() - _clockStartTicks;
        return _positionBaseUs + elapsed * 1_000_000L / Stopwatch.Frequency;
    }

    /// <summary>Waits until playback reaches <paramref name="wakeAtUs" /> or a command arrives.</summary>
    private void WaitForChange(long wakeAtUs)
    {
        lock (_gate)
        {
            while (!_disposed && _seekTargetUs < 0 && _playing)
            {
                var remaining = wakeAtUs - PositionUsLocked();
                if (remaining <= 0)
                    return;

                Monitor.Wait(_gate, (int)Math.Clamp(remaining / 1000, 1, 25));
            }
        }
    }

    private bool Interrupted()
    {
        lock (_gate)
            return _disposed || _seekTargetUs >= 0;
    }

    private void Run()
    {
        var comInitialized = false;

        try
        {
            comInitialized = CoInitializeEx(0, CoInitMultithreaded) >= 0;
            EnsureMediaFoundation();
            Open();

            var frames = new Queue<FrameItem>();
            var audio = new Queue<AudioItem>();
            var decodedUntilUs = 0L;
            var skipBeforeUs = 0L;
            var eos = false;
            long epoch = 0;
            FrameItem? skippedFrame = null;

            while (true)
            {
                long seekUs;
                long seekEpoch;

                lock (_gate)
                {
                    if (_disposed)
                        break;

                    if (_seekTargetUs >= 0)
                    {
                        seekUs = _seekTargetUs;
                        seekEpoch = _seekTargetEpoch;
                        _seekTargetUs = -1;
                    }
                    else
                    {
                        seekUs = -1;
                        seekEpoch = epoch;
                    }
                }

                if (seekUs >= 0)
                {
                    epoch = seekEpoch;
                    ApplySeek(seekUs);
                    frames.Clear();
                    audio.Clear();
                    lock (_gate)
                        skipBeforeUs = _skipBeforeUs;
                    decodedUntilUs = seekUs;
                    eos = false;
                    skippedFrame = null;

                    // Seeking to the exact end ends the session deterministically instead of
                    // depending on whether the decoder returns the last frame or EOS first.
                    if (_durationUs > 0 && seekUs >= _durationUs - 1_000)
                        HandleEnd(epoch);

                    continue;
                }

                bool playing;
                bool preview;

                lock (_gate)
                {
                    if (_disposed)
                        break;

                    playing = _playing;
                    preview = !playing && _needsPreviewFrame;

                    if (!playing && !preview)
                        Monitor.Wait(_gate);
                }

                if (!playing)
                {
                    if (!preview)
                        continue;

                    // A paused seek still wants its first picture. A frame already decoded while
                    // playing is reused; otherwise samples are read until the first video frame.
                    if (frames.Count > 0)
                    {
                        var first = frames.Dequeue();
                        if (Interrupted())
                            continue;

                        _onFrame(epoch, first.TsUs / 1000, first.Rgba, first.Width, first.Height);
                        lock (_gate)
                        {
                            _needsPreviewFrame = false;
                            if (!_playing)
                                _positionBaseUs = first.TsUs;
                        }
                        continue;
                    }

                    var previewOutcome = ReadNext(out var previewStream, out var previewSample, out var previewTimeUs);
                    if (previewOutcome == ReadOutcome.Empty)
                        continue;

                    if (previewOutcome == ReadOutcome.EndOfStream)
                    {
                        if (skippedFrame is FrameItem lastFrame)
                        {
                            if (Interrupted())
                                continue;

                            skippedFrame = null;
                            skipBeforeUs = 0;
                            lock (_gate)
                            {
                                _skipBeforeUs = 0;
                                _needsPreviewFrame = false;
                                if (!_playing)
                                    _positionBaseUs = lastFrame.TsUs;
                            }

                            _onFrame(epoch, lastFrame.TsUs / 1000, lastFrame.Rgba,
                                lastFrame.Width, lastFrame.Height);
                            continue;
                        }

                        if (Interrupted())
                            continue;

                        HandleEnd(epoch);
                        continue;
                    }

                    try
                    {
                        if (Interrupted())
                            continue;

                        var previewVideo = ClassifyStream(previewStream);
                        if (previewVideo is not true)
                            continue;

                        if (skipBeforeUs > 0 && previewTimeUs < skipBeforeUs)
                        {
                            // Keep the latest skipped frame as a fallback: seeking near the end
                            // can land beyond the final frame, and the preview should still show it.
                            if (TryDecodeFrame(previewSample, previewTimeUs, out var skipped))
                                skippedFrame = skipped;
                            continue;
                        }

                        if (skipBeforeUs > 0)
                        {
                            skippedFrame = null;
                            lock (_gate)
                                _skipBeforeUs = 0;
                            skipBeforeUs = 0;
                        }

                        if (TryDecodeFrame(previewSample, previewTimeUs, out var previewFrame))
                        {
                            _onFrame(epoch, previewFrame.TsUs / 1000, previewFrame.Rgba,
                                previewFrame.Width, previewFrame.Height);
                            lock (_gate)
                            {
                                _needsPreviewFrame = false;
                                if (!_playing)
                                    _positionBaseUs = previewFrame.TsUs;
                            }
                        }
                    }
                    finally
                    {
                        Release(previewSample);
                    }

                    continue;
                }

                long positionUs;
                lock (_gate)
                {
                    if (_disposed || _seekTargetUs >= 0 || !_playing)
                        continue;

                    positionUs = PositionUsLocked();
                }

                // Audio is due before its timestamp (delivered ahead); video exactly at it.
                if (audio.Count > 0 && positionUs >= audio.Peek().TsUs - AudioLeadUs)
                {
                    var item = audio.Dequeue();
                    if (Interrupted())
                        continue;

                    _onAudio(epoch, item.TsUs / 1000, item.Pcm);
                    continue;
                }

                if (frames.Count > 0 && positionUs >= frames.Peek().TsUs)
                {
                    var item = frames.Dequeue();
                    if (Interrupted())
                        continue;

                    _onFrame(epoch, item.TsUs / 1000, item.Rgba, item.Width, item.Height);
                    lock (_gate)
                        _needsPreviewFrame = false;
                    continue;
                }

                if (eos)
                {
                    if (frames.Count == 0 && audio.Count == 0)
                    {
                        if (Interrupted())
                            continue;

                        HandleEnd(epoch);
                        continue;
                    }
                }
                else if (decodedUntilUs < positionUs + LookaheadUs)
                {
                    // Decode up to a short horizon ahead so audio is ready before its lead time.
                    var outcome = ReadNext(out var actualStream, out var sample, out var timestampUs);
                    if (outcome == ReadOutcome.Empty)
                        continue;

                    if (outcome == ReadOutcome.EndOfStream)
                    {
                        if (skipBeforeUs > 0 && skippedFrame is FrameItem lastFrame)
                        {
                            // No frame reached the target: queue the closest earlier frame so a
                            // seek near the end still paints it instead of showing nothing.
                            frames.Enqueue(lastFrame);
                            skippedFrame = null;
                            skipBeforeUs = 0;
                            lock (_gate)
                                _skipBeforeUs = 0;
                        }

                        eos = true;
                        continue;
                    }

                    try
                    {
                        if (Interrupted())
                            continue;

                        var isVideo = ClassifyStream(actualStream);
                        if (isVideo is null)
                            continue;

                        if (skipBeforeUs > 0 && timestampUs < skipBeforeUs)
                        {
                            if (isVideo == true && TryDecodeFrame(sample, timestampUs, out var skipped))
                                skippedFrame = skipped;
                            continue;
                        }

                        if (skipBeforeUs > 0)
                        {
                            skippedFrame = null;
                            lock (_gate)
                                _skipBeforeUs = 0;
                            skipBeforeUs = 0;
                        }

                        if (isVideo == false)
                        {
                            if (TryDecodeAudio(sample, timestampUs, out var audioItem))
                            {
                                audio.Enqueue(audioItem);
                                if (timestampUs > decodedUntilUs)
                                    decodedUntilUs = timestampUs;
                            }
                        }
                        else if (TryDecodeFrame(sample, timestampUs, out var frameItem))
                        {
                            frames.Enqueue(frameItem);
                            if (timestampUs > decodedUntilUs)
                                decodedUntilUs = timestampUs;
                        }
                    }
                    finally
                    {
                        Release(sample);
                    }

                    continue;
                }

                long? nextDue = null;
                if (audio.Count > 0)
                    nextDue = audio.Peek().TsUs - AudioLeadUs;

                if (frames.Count > 0)
                {
                    var due = frames.Peek().TsUs;
                    nextDue = nextDue is null ? due : Math.Min(nextDue.Value, due);
                }

                if (nextDue is long wakeAt)
                    WaitForChange(wakeAt > positionUs ? wakeAt : positionUs + 5_000);
                else
                    WaitForChange(positionUs + 50_000);
            }
        }
        catch (Exception ex)
        {
            lock (_gate)
            {
                if (_disposed)
                    return;
            }

            _onError(ex is COMException { Message.Length: > 0 } com ? com.Message : ex.Message);
        }
        finally
        {
            if (_reader != 0)
            {
                Release(_reader);
                _reader = 0;
            }

            if (comInitialized)
                CoUninitialize();
        }
    }

    private enum ReadOutcome
    {
        Sample,
        Empty,
        EndOfStream
    }

    private readonly record struct FrameItem(long TsUs, byte[] Rgba, int Width, int Height);

    private readonly record struct AudioItem(long TsUs, byte[] Pcm);

    private ReadOutcome ReadNext(out int actualStream, out nint sample, out long timestampUs)
    {
        actualStream = -1;
        sample = 0;
        timestampUs = 0;

        var hr = ReaderReadSample(_reader, AnyStream, 0, out var actual,
            out var streamFlags, out var readTime, out var readSample);
        if (hr < 0)
            throw Error(hr, "Reading the video failed");

        actualStream = actual;
        sample = readSample;

        if (sample == 0)
        {
            if ((streamFlags & FlagError) != 0)
                throw new InvalidOperationException("The video stream reported an error.");

            return (streamFlags & FlagEndOfStream) != 0 ? ReadOutcome.EndOfStream : ReadOutcome.Empty;
        }

        long timestamp100;
        if (SampleGetSampleTime(sample, out var sampleTime) < 0)
            timestamp100 = readTime;
        else
            timestamp100 = sampleTime;

        if (timestamp100 < 0)
            timestamp100 = 0;

        timestampUs = timestamp100 / 10;
        return ReadOutcome.Sample;
    }

    private void HandleEnd(long epoch)
    {
        var notify = false;

        lock (_gate)
        {
            _playing = false;
            _needsPreviewFrame = false;

            if (_durationUs > 0)
                _positionBaseUs = _durationUs;

            if (!_ended)
            {
                _ended = true;
                notify = true;
            }
        }

        if (notify)
            _onEnd(epoch);
    }

    private static long PreRollTicks => Stopwatch.Frequency * PreRollUs / 1_000_000;

    private void ApplySeek(long targetUs)
    {
        var hr = ReaderSetCurrentPosition(_reader, targetUs * 10);
        if (hr >= 0)
            ReaderFlush(_reader, AllStreams);

        // The audio resampler is worker-only; start it fresh so chunks across the seek join cleanly.
        _audioCarryLeft = 0;
        _audioCarryRight = 0;
        _audioCursor = 0;
        _audioFirst = true;

        lock (_gate)
        {
            if (_disposed)
                return;

            // A seek lands on a key frame before the target; samples before it are dropped so the
            // first picture shown is at the requested time.
            _skipBeforeUs = Math.Max(0, targetUs - 20_000);
            _positionBaseUs = targetUs;
            _clockStartTicks = Stopwatch.GetTimestamp() + (_playing ? PreRollTicks : 0);
            _needsPreviewFrame = true;
            _ended = false;
        }

        if (hr < 0)
            throw Error(hr, "Seeking the video failed");
    }

    private void Open()
    {
        if (!File.Exists(_path))
            throw new FileNotFoundException("This video file no longer exists.", _path);

        nint attributes = 0;
        nint reader = 0;
        var targetWidth = _requestedWidth;
        var targetHeight = _requestedHeight;
        var decodeWidth = 0;
        var decodeHeight = 0;
        var stride = 0;
        var hasAudio = false;
        var audioChannels = 2;
        var audioSampleRate = 48000;
        var durationUs = 0L;
        var durationSeconds = 0.0;

        try
        {
            Check(MFCreateAttributes(out attributes, 1), "Media Foundation attributes could not be created");
            // Advanced video processing is what lets the reader convert and scale to RGB32 at the
            // preview size; the plain processing flag must not be set alongside it (the call fails
            // with E_INVALIDARG).
            Check(SetUInt32(attributes, SourceReaderEnableAdvancedVideoProcessing, 1),
                "Advanced video processing could not be enabled");
            Check(MFCreateSourceReaderFromURL(_path, attributes, out reader), "This video could not be opened");

            // Only the first video and first audio streams are wanted; leaving subtitle and extra
            // audio streams selected only makes the reader queue data nothing consumes.
            ReaderSetStreamSelection(reader, AllStreams, 0);

            nint nativeVideo = 0;
            try
            {
                Check(ReaderGetNativeMediaType(reader, FirstVideoStream, 0, out nativeVideo),
                    "No video stream was found");

                if (!GetUInt64(nativeVideo, MediaTypeFrameSize, out var nativeSize))
                    throw new InvalidOperationException("The video stream has no frame size.");

                var nativeWidth = (int)(nativeSize >> 32);
                var nativeHeight = (int)(nativeSize & 0xFFFFFFFF);
                if (nativeWidth <= 0 || nativeHeight <= 0)
                    throw new InvalidOperationException("The video stream has no frame size.");

                (targetWidth, targetHeight) = FitInside(nativeWidth, nativeHeight, _requestedWidth, _requestedHeight);

                ReaderSetStreamSelection(reader, FirstVideoStream, 1);

                if (SetVideoOutputType(reader, targetWidth, targetHeight) < 0 &&
                    SetVideoOutputType(reader, nativeWidth, nativeHeight) < 0)
                    throw new InvalidOperationException("This video's codec could not be decoded.");
            }
            finally
            {
                Release(nativeVideo);
            }

            if (ReaderGetCurrentMediaType(reader, FirstVideoStream, out var currentVideo) >= 0)
            {
                try
                {
                    if (GetUInt64(currentVideo, MediaTypeFrameSize, out var outputSize))
                    {
                        decodeWidth = (int)(outputSize >> 32);
                        decodeHeight = (int)(outputSize & 0xFFFFFFFF);
                    }

                    if (GetUInt32(currentVideo, MediaTypeDefaultStride, out var rawStride))
                        stride = unchecked((int)rawStride);
                }
                finally
                {
                    Release(currentVideo);
                }
            }

            if (decodeWidth <= 0 || decodeHeight <= 0)
                throw new InvalidOperationException("The video decoder produced no frame size.");

            if (stride == 0)
                stride = decodeWidth * 4;

            // The Media Foundation video processor already scales to the requested box; if the
            // output type with a different size was refused, the reader decodes at native size and
            // the conversion below scales it down.
            var scale = decodeWidth != targetWidth || decodeHeight != targetHeight;

            nint nativeAudio = 0;
            try
            {
                if (ReaderGetNativeMediaType(reader, FirstAudioStream, 0, out nativeAudio) >= 0)
                {
                    audioChannels = GetUInt32(nativeAudio, MediaTypeAudioNumChannels, out var channels)
                        ? Math.Clamp((int)channels, 1, 8)
                        : 2;
                    audioSampleRate = GetUInt32(nativeAudio, MediaTypeAudioSamplesPerSecond, out var rate)
                        ? Math.Clamp((int)rate, 8000, 192000)
                        : 48000;

                    ReaderSetStreamSelection(reader, FirstAudioStream, 1);

                    if (SetAudioOutputType(reader, audioChannels, audioSampleRate, out var audioType) >= 0)
                    {
                        var audioHr = ReaderSetCurrentMediaType(reader, FirstAudioStream, audioType);
                        Release(audioType);

                        if (audioHr >= 0)
                            hasAudio = true;
                        else
                            ReaderSetStreamSelection(reader, FirstAudioStream, 0);
                    }
                    else
                    {
                        ReaderSetStreamSelection(reader, FirstAudioStream, 0);
                    }
                }
            }
            finally
            {
                Release(nativeAudio);
            }

            var durationKey = PresentationDuration;
            if (ReaderGetPresentationAttribute(reader, MediaSource, durationKey, out var duration) >= 0 &&
                duration.VariantType is 20 or 21)
            {
                durationUs = duration.Int64 / 10;
                durationSeconds = duration.Int64 / 10_000_000.0;
            }

            _reader = reader;
            reader = 0;
            _decodeWidth = decodeWidth;
            _decodeHeight = decodeHeight;
            _stride = stride;
            _hasAudio = hasAudio;

            lock (_gate)
            {
                _frameWidth = scale ? targetWidth : decodeWidth;
                _frameHeight = scale ? targetHeight : decodeHeight;
                _durationUs = durationUs;
                _durationSeconds = durationSeconds;
                _audioChannels = audioChannels;
                _audioSampleRate = audioSampleRate;
                _hasAudio = hasAudio;
            }
        }
        finally
        {
            Release(attributes);
            Release(reader);
        }

        _onReady(_durationSeconds, _frameWidth, _frameHeight, _hasAudio);
    }

    private static (int Width, int Height) FitInside(int nativeWidth, int nativeHeight, int maxWidth, int maxHeight)
    {
        var scale = Math.Min((double)maxWidth / nativeWidth, (double)maxHeight / nativeHeight);
        if (scale > 1)
            scale = 1;

        // H.264/HEVC and the MF video processor want even dimensions.
        var width = Math.Max(2, (int)Math.Round(nativeWidth * scale)) & ~1;
        var height = Math.Max(2, (int)Math.Round(nativeHeight * scale)) & ~1;
        return (width, height);
    }

    private static int SetVideoOutputType(nint reader, int width, int height)
    {
        if (MFCreateMediaType(out var mediaType) < 0)
            return -1;

        try
        {
            SetGuid(mediaType, MediaTypeMajorType, MajorTypeVideo);
            SetGuid(mediaType, MediaTypeSubtype, SubtypeRgb32);
            SetUInt64(mediaType, MediaTypeFrameSize, ((ulong)(uint)width << 32) | (uint)height);
            SetUInt32(mediaType, MediaTypeDefaultStride, (uint)(width * 4));
            return ReaderSetCurrentMediaType(reader, FirstVideoStream, mediaType);
        }
        finally
        {
            Release(mediaType);
        }
    }

    private static int SetAudioOutputType(nint reader, int channels, int sampleRate, out nint mediaType)
    {
        mediaType = 0;
        if (MFCreateMediaType(out mediaType) < 0)
            return -1;

        SetGuid(mediaType, MediaTypeMajorType, MajorTypeAudio);
        SetGuid(mediaType, MediaTypeSubtype, SubtypePcm);
        SetUInt32(mediaType, MediaTypeAudioNumChannels, (uint)channels);
        SetUInt32(mediaType, MediaTypeAudioSamplesPerSecond, (uint)sampleRate);
        SetUInt32(mediaType, MediaTypeAudioBitsPerSample, 16);
        SetUInt32(mediaType, MediaTypeAudioBlockAlignment, (uint)(channels * 2));
        SetUInt32(mediaType, MediaTypeAudioAvgBytesPerSecond, (uint)(sampleRate * channels * 2));
        return 0;
    }

    private bool? ClassifyStream(int actualStream)
    {
        if (actualStream == _videoStreamIndex)
            return true;

        if (actualStream == _audioStreamIndex)
            return false;

        if (ReaderGetCurrentMediaType(_reader, actualStream, out var mediaType) < 0)
            return null;

        try
        {
            if (!GetGuid(mediaType, MediaTypeMajorType, out var major))
                return null;

            if (major == MajorTypeVideo)
            {
                _videoStreamIndex = actualStream;
                return true;
            }

            if (major == MajorTypeAudio)
            {
                _audioStreamIndex = actualStream;
                return false;
            }

            return null;
        }
        finally
        {
            Release(mediaType);
        }
    }

    private unsafe bool TryDecodeFrame(nint sample, long timestampUs, out FrameItem frame)
    {
        frame = default;
        if (SampleConvertToContiguousBuffer(sample, out var buffer) < 0)
            return false;

        byte[] rgba = [];

        try
        {
            if (BufferLock(buffer, out var data, out _, out var currentLength) < 0)
                return false;

            try
            {
                var width = _frameWidth;
                var height = _frameHeight;
                rgba = new byte[width * height * 4];

                if (!CopyFrame(data, currentLength, rgba, width, height))
                    return false;
            }
            finally
            {
                BufferUnlock(buffer);
            }
        }
        finally
        {
            Release(buffer);
        }

        frame = new FrameItem(timestampUs, rgba, _frameWidth, _frameHeight);
        return true;
    }

    private unsafe bool CopyFrame(byte* data, uint length, byte[] destination, int destinationWidth,
        int destinationHeight)
    {
        var sourceWidth = _decodeWidth;
        var sourceHeight = _decodeHeight;
        if (sourceWidth <= 0 || sourceHeight <= 0)
            return false;

        var stride = _stride == 0 ? sourceWidth * 4 : _stride;
        var rowBytes = Math.Max(Math.Abs(stride), sourceWidth * 4);
        if (length < (long)rowBytes * sourceHeight)
            return false;

        fixed (byte* destinationPointer = destination)
        {
            for (var y = 0; y < destinationHeight; y++)
            {
                var sourceRowIndex = sourceWidth == destinationWidth && sourceHeight == destinationHeight
                    ? y
                    : (int)((long)y * sourceHeight / destinationHeight);
                var sourceRow = data + (stride > 0
                    ? sourceRowIndex
                    : sourceHeight - 1 - sourceRowIndex) * rowBytes;
                var destinationRow = (uint*)(destinationPointer + (long)y * destinationWidth * 4);

                if (sourceWidth == destinationWidth && sourceHeight == destinationHeight)
                {
                    for (var x = 0; x < destinationWidth; x++)
                        destinationRow[x] = ToRgba(*(uint*)(sourceRow + x * 4));
                }
                else
                {
                    for (var x = 0; x < destinationWidth; x++)
                    {
                        var sourceX = (int)((long)x * sourceWidth / destinationWidth);
                        destinationRow[x] = ToRgba(*(uint*)(sourceRow + sourceX * 4));
                    }
                }
            }
        }

        return true;
    }

    /// <summary>RGB32 is X8R8G8B8 in memory (B, G, R, X); the canvas wants R, G, B, A.</summary>
    private static uint ToRgba(uint pixel) =>
        0xFF000000 | ((pixel & 0xFF) << 16) | (pixel & 0x00FF00) | ((pixel >> 16) & 0xFF);

    private unsafe bool TryDecodeAudio(nint sample, long timestampUs, out AudioItem item)
    {
        item = default;
        if (SampleConvertToContiguousBuffer(sample, out var buffer) < 0)
            return false;

        byte[]? pcm;

        try
        {
            if (BufferLock(buffer, out var data, out _, out var currentLength) < 0)
                return false;

            try
            {
                pcm = ConvertPcm(new ReadOnlySpan<byte>(data, (int)currentLength));
            }
            finally
            {
                BufferUnlock(buffer);
            }
        }
        finally
        {
            Release(buffer);
        }

        if (pcm is null)
            return false;

        item = new AudioItem(timestampUs, pcm);
        return true;
    }

    /// <summary>
    ///     Converts the decoder's PCM (its own rate and channel count) to 48 kHz stereo s16le. The
    ///     resampling is a streaming linear interpolation that carries the last frame and phase over
    ///     chunk boundaries, so chunks stay gapless and in time even when the source is 44.1 kHz.
    /// </summary>
    private byte[]? ConvertPcm(ReadOnlySpan<byte> input)
    {
        var channels = _audioChannels;
        var frameBytes = channels * 2;
        var frames = input.Length / frameBytes;
        if (frames <= 0)
            return null;

        var left = new float[frames + 1];
        var right = new float[frames + 1];

        for (var i = 0; i < frames; i++)
        {
            var offset = i * frameBytes;
            if (channels == 1)
            {
                var mono = ReadSample(input, offset) / 32768f;
                left[i + 1] = mono;
                right[i + 1] = mono;
            }
            else
            {
                left[i + 1] = ReadSample(input, offset) / 32768f;
                right[i + 1] = ReadSample(input, offset + 2) / 32768f;
            }
        }

        if (_audioFirst)
        {
            left[0] = left[1];
            right[0] = right[1];
            _audioCursor = 1.0;
            _audioFirst = false;
        }
        else
        {
            left[0] = _audioCarryLeft;
            right[0] = _audioCarryRight;
        }

        var step = _audioSampleRate / 48000.0;
        var count = 0;
        for (var probe = _audioCursor; probe < frames; probe += step)
            count++;

        byte[]? output = null;

        if (count > 0)
        {
            output = new byte[count * 4];
            var x = _audioCursor;

            for (var n = 0; n < count; n++)
            {
                var index = (int)Math.Floor(x);
                if (index < 0)
                    index = 0;

                var fraction = (float)(x - index);
                var l = left[index] + (left[index + 1] - left[index]) * fraction;
                var r = right[index] + (right[index + 1] - right[index]) * fraction;

                var sl = (short)Math.Clamp((int)Math.Round(l * 32767f), -32768, 32767);
                var sr = (short)Math.Clamp((int)Math.Round(r * 32767f), -32768, 32767);

                output[n * 4] = (byte)sl;
                output[n * 4 + 1] = (byte)(sl >> 8);
                output[n * 4 + 2] = (byte)sr;
                output[n * 4 + 3] = (byte)(sr >> 8);
                x += step;
            }

            _audioCursor = x;
        }

        _audioCursor -= frames;
        _audioCarryLeft = left[frames];
        _audioCarryRight = right[frames];
        return output;
    }

    private static short ReadSample(ReadOnlySpan<byte> input, int offset) =>
        (short)(input[offset] | input[offset + 1] << 8);

    private static void EnsureMediaFoundation()
    {
        lock (MediaFoundationGate)
        {
            if (_mediaFoundationStarted)
                return;

            Check(MFStartup(MfVersion, 0), "Media Foundation could not be started");
            _mediaFoundationStarted = true;
        }
    }

    private static void Check(int hr, string message)
    {
        if (hr >= 0)
            return;

        throw Error(hr, message);
    }

    private static COMException Error(int hr, string message)
    {
        var detail = Marshal.GetExceptionForHR(hr)?.Message;
        var text = string.IsNullOrWhiteSpace(detail) || detail.Contains(message, StringComparison.OrdinalIgnoreCase)
            ? message
            : $"{message}: {detail}";
        return new COMException(text, hr);
    }

    [StructLayout(LayoutKind.Explicit, Size = 24)]
    private struct PropVariant
    {
        [FieldOffset(0)] public ushort VariantType;
        [FieldOffset(8)] public long Int64;
    }

    // ---- Minimal COM interop -------------------------------------------------------------
    // Only the handful of Media Foundation interfaces the Source Reader needs are called, through
    // their vtable slots. This keeps the player free of a native binding package and works with
    // trimming.

    private static unsafe void* Slot(nint obj, int index) => (*(void***)obj)[index];

    private static unsafe int Release(nint obj)
    {
        if (obj == 0)
            return 0;

        return (int)((delegate* unmanaged[Stdcall]<nint, uint>)Slot(obj, 2))(obj);
    }

    private static unsafe int SetUInt32(nint attributes, Guid key, uint value) =>
        ((delegate* unmanaged[Stdcall]<nint, Guid*, uint, int>)Slot(attributes, 21))(attributes, &key, value);

    private static unsafe int SetUInt64(nint attributes, Guid key, ulong value) =>
        ((delegate* unmanaged[Stdcall]<nint, Guid*, ulong, int>)Slot(attributes, 22))(attributes, &key, value);

    private static unsafe int SetGuid(nint attributes, Guid key, Guid value) =>
        ((delegate* unmanaged[Stdcall]<nint, Guid*, Guid*, int>)Slot(attributes, 24))(attributes, &key, &value);

    private static unsafe bool GetUInt32(nint attributes, Guid key, out uint value)
    {
        uint result = 0;
        var hr = ((delegate* unmanaged[Stdcall]<nint, Guid*, uint*, int>)Slot(attributes, 7))(
            attributes, &key, &result);
        value = result;
        return hr >= 0;
    }

    private static unsafe bool GetUInt64(nint attributes, Guid key, out ulong value)
    {
        ulong result = 0;
        var hr = ((delegate* unmanaged[Stdcall]<nint, Guid*, ulong*, int>)Slot(attributes, 8))(
            attributes, &key, &result);
        value = result;
        return hr >= 0;
    }

    private static unsafe bool GetGuid(nint attributes, Guid key, out Guid value)
    {
        Guid result = default;
        var hr = ((delegate* unmanaged[Stdcall]<nint, Guid*, Guid*, int>)Slot(attributes, 10))(
            attributes, &key, &result);
        value = result;
        return hr >= 0;
    }

    private static unsafe int ReaderSetStreamSelection(nint reader, int streamIndex, int selected) =>
        ((delegate* unmanaged[Stdcall]<nint, int, int, int>)Slot(reader, 4))(reader, streamIndex, selected);

    private static unsafe int ReaderGetNativeMediaType(nint reader, int streamIndex, int typeIndex, out nint mediaType)
    {
        nint result = 0;
        var hr = ((delegate* unmanaged[Stdcall]<nint, int, int, nint*, int>)Slot(reader, 5))(
            reader, streamIndex, typeIndex, &result);
        mediaType = result;
        return hr;
    }

    private static unsafe int ReaderSetCurrentMediaType(nint reader, int streamIndex, nint mediaType) =>
        ((delegate* unmanaged[Stdcall]<nint, int, nint, nint, int>)Slot(reader, 7))(reader, streamIndex, 0, mediaType);

    private static unsafe int ReaderGetCurrentMediaType(nint reader, int streamIndex, out nint mediaType)
    {
        nint result = 0;
        var hr = ((delegate* unmanaged[Stdcall]<nint, int, nint*, int>)Slot(reader, 6))(reader, streamIndex, &result);
        mediaType = result;
        return hr;
    }

    private static unsafe int ReaderSetCurrentPosition(nint reader, long hundredNanoseconds)
    {
        var timeFormat = Guid.Empty;
        var position = new PropVariant { VariantType = 20, Int64 = hundredNanoseconds };
        return ((delegate* unmanaged[Stdcall]<nint, Guid*, PropVariant*, int>)Slot(reader, 8))(
            reader, &timeFormat, &position);
    }

    private static unsafe int ReaderReadSample(nint reader, int streamIndex, uint controlFlags,
        out int actualStreamIndex, out uint streamFlags, out long timestamp, out nint sample)
    {
        int actual = 0;
        uint flags = 0;
        long time = 0;
        nint result = 0;

        var hr = ((delegate* unmanaged[Stdcall]<nint, int, uint, int*, uint*, long*, nint*, int>)Slot(reader, 9))(
            reader, streamIndex, controlFlags, &actual, &flags, &time, &result);

        actualStreamIndex = actual;
        streamFlags = flags;
        timestamp = time;
        sample = result;
        return hr;
    }

    private static unsafe int ReaderFlush(nint reader, int streamIndex) =>
        ((delegate* unmanaged[Stdcall]<nint, int, int>)Slot(reader, 10))(reader, streamIndex);

    private static unsafe int ReaderGetPresentationAttribute(nint reader, int streamIndex, Guid key,
        out PropVariant value)
    {
        PropVariant result = default;
        var hr = ((delegate* unmanaged[Stdcall]<nint, int, Guid*, PropVariant*, int>)Slot(reader, 12))(
            reader, streamIndex, &key, &result);
        value = result;
        return hr;
    }

    private static unsafe int SampleGetSampleTime(nint sample, out long time)
    {
        long value = 0;
        var hr = ((delegate* unmanaged[Stdcall]<nint, long*, int>)Slot(sample, 35))(sample, &value);
        time = value;
        return hr;
    }

    private static unsafe int SampleConvertToContiguousBuffer(nint sample, out nint buffer)
    {
        nint result = 0;
        var hr = ((delegate* unmanaged[Stdcall]<nint, nint*, int>)Slot(sample, 41))(sample, &result);
        buffer = result;
        return hr;
    }

    private static unsafe int BufferLock(nint buffer, out byte* data, out uint maxLength, out uint currentLength)
    {
        byte* pointer = null;
        uint max = 0;
        uint current = 0;
        var hr = ((delegate* unmanaged[Stdcall]<nint, byte**, uint*, uint*, int>)Slot(buffer, 3))(
            buffer, &pointer, &max, &current);
        data = pointer;
        maxLength = max;
        currentLength = current;
        return hr;
    }

    private static unsafe int BufferUnlock(nint buffer) =>
        ((delegate* unmanaged[Stdcall]<nint, int>)Slot(buffer, 4))(buffer);

    [LibraryImport("ole32.dll")]
    private static partial int CoInitializeEx(nint reserved, uint coInit);

    [LibraryImport("ole32.dll")]
    private static partial void CoUninitialize();

    [LibraryImport("mfplat.dll")]
    private static partial int MFStartup(uint version, uint flags);

    [LibraryImport("mfplat.dll")]
    private static partial int MFCreateAttributes(out nint attributes, uint initialSize);

    [LibraryImport("mfplat.dll")]
    private static partial int MFCreateMediaType(out nint mediaType);

    [LibraryImport("mfreadwrite.dll", StringMarshalling = StringMarshalling.Utf16)]
    private static partial int MFCreateSourceReaderFromURL(string url, nint attributes, out nint reader);
}
#else
namespace YetAnotherFileManager.Services;

/// <summary>Native video decoding uses Windows Media Foundation and exists only on Windows.</summary>
internal sealed class NativeVideoSession : IDisposable
{
    private readonly Action<string> _onError;

    public NativeVideoSession(string path, int requestedWidth, int requestedHeight,
        Action<double, int, int, bool> onReady,
        Action<long, long, byte[], int, int> onFrame,
        Action<long, long, byte[]> onAudio,
        Action<long> onEnd,
        Action<string> onError)
    {
        _onError = onError;
        _ = path;
        _ = requestedWidth;
        _ = requestedHeight;
        _ = onReady;
        _ = onFrame;
        _ = onAudio;
        _ = onEnd;
        _onError("Native video playback is only available on Windows.");
    }

    public void Play()
    {
    }

    public void Pause()
    {
    }

    public void Seek(double seconds, long epoch) => _ = (seconds, epoch);

    public void Dispose()
    {
    }
}
#endif


