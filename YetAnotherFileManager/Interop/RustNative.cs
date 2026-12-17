using System.Buffers.Binary;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Text;
using Serilog;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     The Rust helper for bulk filesystem work: the gallery scan, ZIP creation, and the deletes that
///     walk a whole tree. A picture library or a folder being deleted is mostly directory entries, and
///     the native walk spreads that over every core.
/// </summary>
/// <remarks>
///     The library is part of the build, not an optional extra: the project compiles it with cargo
///     and embeds it in the assembly, so every entry point must resolve. A missing library or export
///     throws instead of quietly changing how the app works.
/// </remarks>
internal static unsafe class RustNative
{
    /// <summary>
    ///     What the native ZIP writer did. It holds each file in memory, so a file above its limit
    ///     stops it, and the caller streams that archive itself.
    /// </summary>
    public enum ZipResult
    {
        Ok,
        TooLarge
    }

    private static readonly ScanImagesDelegate ScanImagesNative;
    private static readonly FreeBufferDelegate FreeBufferNative;
    private static readonly CompressDelegate CompressNative;
    private static readonly ZipCreateDelegate ZipCreateNative;
    private static readonly SevenCreateDelegate SevenCreateNative;
    private static readonly MeasureDelegate MeasureNative;
    private static readonly DeleteDelegate DeleteNative;
    private static readonly ThumbnailDelegate ThumbnailNative;
    // The video and model exports are resolved on first use so unrelated native features keep
    // working with a library built before they were added, and a missing export still throws when
    // called.
    private static readonly Lazy<ModelProbeDelegate> ModelProbeNative =
        new(() => Resolve<ModelProbeDelegate>(Library, "yafm_model_probe"));
    private static readonly Lazy<ModelThumbnailDelegate> ModelThumbnailNative =
        new(() => Resolve<ModelThumbnailDelegate>(Library, "yafm_model_thumbnail"));
    private static readonly Lazy<ModelGlbDelegate> ModelGlbNative =
        new(() => Resolve<ModelGlbDelegate>(Library, "yafm_model_glb"));
    private static readonly Lazy<VideoProbeDelegate> VideoProbeNative =
        new(() => Resolve<VideoProbeDelegate>(Library, "yafm_video_probe"));
    private static readonly Lazy<VideoThumbnailDelegate> VideoThumbnailNative =
        new(() => Resolve<VideoThumbnailDelegate>(Library, "yafm_video_thumbnail"));
    private static readonly Lazy<VideoStreamOpenDelegate> VideoStreamOpenNative =
        new(() => Resolve<VideoStreamOpenDelegate>(Library, "yafm_video_stream_open"));
    private static readonly Lazy<VideoStreamReadDelegate> VideoStreamReadNative =
        new(() => Resolve<VideoStreamReadDelegate>(Library, "yafm_video_stream_read"));
    private static readonly Lazy<VideoStreamCancelDelegate> VideoStreamCancelNative =
        new(() => Resolve<VideoStreamCancelDelegate>(Library, "yafm_video_stream_cancel"));
    private static readonly Lazy<VideoStreamCloseDelegate> VideoStreamCloseNative =
        new(() => Resolve<VideoStreamCloseDelegate>(Library, "yafm_video_stream_close"));

    /// <summary>
    ///     The loaded helper. One load serves every entry point, so a second interop class asks for
    ///     this handle instead of finding, extracting and loading the library again.
    /// </summary>
    internal static readonly IntPtr Library;

    /// <summary>The delete callback has no per-call state, so one delete runs at a time.</summary>
    private static Action<long, long>? _report;

    /// <summary>Asked by the native tree walk whether the caller has stopped waiting.</summary>
    private static Func<bool>? _cancelled;

    /// <summary>The native code returns this when its cancel callback asked it to stop.</summary>
    private const int NativeCancelled = -4;

    /// <summary>The archive writers use this for the same answer.</summary>
    private const int NativeWriterCancelled = -5;

    static RustNative()
    {
        var name = OperatingSystem.IsWindows() ? "yafm_native.dll"
            : OperatingSystem.IsMacOS() ? "libyafm_native.dylib"
            : "libyafm_native.so";
        var local = Path.Combine(AppContext.BaseDirectory, name);

        // The helper travels inside the assembly; a build that kept it beside the exe still works.
        var handle = NativeLibrary.Load(EmbeddedNative.TryExtract(name) ?? (File.Exists(local) ? local : name));
        Library = handle;

        ScanImagesNative = Resolve<ScanImagesDelegate>(handle, "yafm_scan_images");
        FreeBufferNative = Resolve<FreeBufferDelegate>(handle, "yafm_free");
        CompressNative = Resolve<CompressDelegate>(handle, "yafm_compress");
        ZipCreateNative = Resolve<ZipCreateDelegate>(handle, "yafm_zip_create");
        SevenCreateNative = Resolve<SevenCreateDelegate>(handle, "yafm_7z_create");
        MeasureNative = Resolve<MeasureDelegate>(handle, "yafm_measure");
        DeleteNative = Resolve<DeleteDelegate>(handle, "yafm_delete");
        ThumbnailNative = Resolve<ThumbnailDelegate>(handle, "yafm_thumbnail");

        Log.Information("The Rust filesystem helper is ready");
    }

    private static uint Threads => (uint)Math.Clamp(Environment.ProcessorCount, 1, 64);

    /// <summary>Touching the class loads the library; the app does it once, before the window.</summary>
    public static void Initialize() => Log.Debug("The Rust filesystem helper is loaded");

    /// <summary>
    ///     Pictures under <paramref name="root" />. <paramref name="extensions" /> is semicolon
    ///     separated and may include the dot.
    /// </summary>
    public static List<GalleryEntry> ScanImages(string root, int depth, string extensions)
    {
        byte* result = null;
        nuint length = 0;

        fixed (char* rootPointer = root)
        fixed (char* extensionPointer = extensions)
        {
            var status = ScanImagesNative((ushort*)rootPointer, (nuint)root.Length, (uint)depth,
                Threads, (ushort*)extensionPointer, (nuint)extensions.Length, out result, out length);

            if (status != 0)
                throw new IOException($"The native gallery scan failed with {status}.");
        }

        if (result is null || length < 4)
        {
            if (result is not null)
                FreeBufferNative(result, length);

            return [];
        }

        try
        {
            return Parse(result, length);
        }
        finally
        {
            FreeBufferNative(result, length);
        }
    }

    /// <summary>
    ///     A WebP thumbnail (static or animated) the native image decoders can draw, or null when
    ///     the file is not a supported picture or could not be decoded.
    /// </summary>
    public static byte[]? Thumbnail(string path, int size)
    {
        byte* result = null;
        nuint length = 0;

        fixed (char* pointer = path)
        {
            var status = ThumbnailNative((ushort*)pointer, (nuint)path.Length, (uint)size, out result, out length);

            if (status != 0 || result is null || length == 0)
            {
                if (result is not null)
                    FreeBufferNative(result, length);

                return null;
            }
        }

        try
        {
            return new ReadOnlySpan<byte>(result, (int)length).ToArray();
        }
        finally
        {
            FreeBufferNative(result, length);
        }
    }

    /// <summary>
    ///     A PNG thumbnail of a video, drawn by the native decoder, or null when the file cannot
    ///     be decoded.
    /// </summary>
    public static byte[]? VideoThumbnail(string path, int size)
    {
        byte* result = null;
        nuint length = 0;

        fixed (char* pointer = path)
        {
            var status = VideoThumbnailNative.Value((ushort*)pointer, (nuint)path.Length, (uint)size, out result,
                out length);

            if (status != 0 || result is null || length == 0)
            {
                if (result is not null)
                    FreeBufferNative(result, length);

                return null;
            }
        }

        try
        {
            return new ReadOnlySpan<byte>(result, (int)length).ToArray();
        }
        finally
        {
            FreeBufferNative(result, length);
        }
    }

    /// <summary>
    ///     A PNG thumbnail of a 3D model, drawn by the native model engine, or null when the file
    ///     cannot be read or previewed.
    /// </summary>
    public static byte[]? ModelThumbnail(string path, int size)
    {
        byte* result = null;
        nuint length = 0;

        fixed (char* pointer = path)
        {
            var status = ModelThumbnailNative.Value((ushort*)pointer, (nuint)path.Length, (uint)size, out result,
                out length);

            if (status != 0 || result is null || length == 0)
            {
                if (result is not null)
                    FreeBufferNative(result, length);

                return null;
            }
        }

        try
        {
            return new ReadOnlySpan<byte>(result, (int)length).ToArray();
        }
        finally
        {
            FreeBufferNative(result, length);
        }
    }

    /// <summary>
    ///     A 3D model converted to binary glTF by the native model engine, or null when the file
    ///     cannot be read or converted.
    /// </summary>
    public static byte[]? ModelGlb(string path)
    {
        byte* result = null;
        nuint length = 0;

        fixed (char* pointer = path)
        {
            var status = ModelGlbNative.Value((ushort*)pointer, (nuint)path.Length, out result, out length);

            if (status != 0 || result is null || length == 0)
            {
                if (result is not null)
                    FreeBufferNative(result, length);

                return null;
            }
        }

        try
        {
            return new ReadOnlySpan<byte>(result, (int)length).ToArray();
        }
        finally
        {
            FreeBufferNative(result, length);
        }
    }

    /// <summary>
    ///     The model's metadata as UTF-8 JSON (<c>format</c>, <c>meshes</c>, <c>vertices</c>,
    ///     <c>triangles</c>, <c>materials</c>, <c>animations</c>, <c>width</c>, <c>height</c>,
    ///     <c>depth</c>), or null when the native model engine cannot probe it.
    /// </summary>
    public static string? ModelProbe(string path)
    {
        byte* result = null;
        nuint length = 0;

        fixed (char* pointer = path)
        {
            var status = ModelProbeNative.Value((ushort*)pointer, (nuint)path.Length, out result, out length);

            if (status != 0 || result is null || length == 0)
            {
                if (result is not null)
                    FreeBufferNative(result, length);

                return null;
            }
        }

        try
        {
            return Encoding.UTF8.GetString(new ReadOnlySpan<byte>(result, (int)length));
        }
        finally
        {
            FreeBufferNative(result, length);
        }
    }

    /// <summary>
    ///     The video's metadata as UTF-8 JSON (<c>durationMs</c>, <c>width</c>, <c>height</c>,
    ///     <c>hasVideo</c>, <c>hasAudio</c>, <c>videoCodec</c>, <c>audioCodec</c>), or null when
    ///     the native decoder cannot probe it.
    /// </summary>
    public static string? VideoProbe(string path)
    {
        byte* result = null;
        nuint length = 0;

        fixed (char* pointer = path)
        {
            var status = VideoProbeNative.Value((ushort*)pointer, (nuint)path.Length, out result, out length);

            if (status != 0 || result is null || length == 0)
            {
                if (result is not null)
                    FreeBufferNative(result, length);

                return null;
            }
        }

        try
        {
            return Encoding.UTF8.GetString(new ReadOnlySpan<byte>(result, (int)length));
        }
        finally
        {
            FreeBufferNative(result, length);
        }
    }

    /// <summary>
    ///     Opens a native WebM video stream from <paramref name="startMs" /> scaled inside the given
    ///     bounds. The handle is non-zero on success; otherwise the error carries the decoder's
    ///     message.
    /// </summary>
    public static (IntPtr Handle, string? Error) VideoStreamOpen(string path, ulong startMs, int maxWidth,
        int maxHeight)
    {
        byte* error = null;
        nuint errorLength = 0;
        IntPtr handle = IntPtr.Zero;

        fixed (char* pointer = path)
        {
            var status = VideoStreamOpenNative.Value((ushort*)pointer, (nuint)path.Length, startMs,
                (uint)Math.Max(0, maxWidth), (uint)Math.Max(0, maxHeight), &handle, &error, &errorLength);
            var message = TakeError(ref error, ref errorLength);

            if (status == 0 && handle != IntPtr.Zero)
                return (handle, null);

            if (handle != IntPtr.Zero)
            {
                VideoStreamCloseNative.Value(handle);
                handle = IntPtr.Zero;
            }

            return (IntPtr.Zero, message ?? $"The native video stream failed with {status}.");
        }
    }

    /// <summary>
    ///     Reads the next chunk of a native video stream into <paramref name="buffer" />. Returns the
    ///     number of bytes read: 0 at the end of the stream, or a negative error code. Blocks until
    ///     data is ready, the stream ends, or <see cref="VideoStreamCancel" /> is called.
    /// </summary>
    public static int VideoStreamRead(IntPtr handle, byte[] buffer)
    {
        if (handle == IntPtr.Zero || buffer.Length == 0)
            return 0;

        nuint read = 0;

        fixed (byte* pointer = buffer)
        {
            var status = VideoStreamReadNative.Value(handle, pointer, (nuint)buffer.Length, &read);

            return status switch
            {
                < 0 => status,
                0 => 0,
                1 => read > (nuint)buffer.Length ? buffer.Length : (int)read,
                _ => -1
            };
        }
    }

    /// <summary>Cancels a blocked <see cref="VideoStreamRead" />; safe to call from any thread.</summary>
    public static void VideoStreamCancel(IntPtr handle)
    {
        if (handle != IntPtr.Zero)
            VideoStreamCancelNative.Value(handle);
    }

    /// <summary>Releases a native video stream handle. Call once, after reading has stopped.</summary>
    public static void VideoStreamClose(IntPtr handle)
    {
        if (handle != IntPtr.Zero)
            VideoStreamCloseNative.Value(handle);
    }

    /// <summary>Takes ownership of a native UTF-8 error buffer and frees it.</summary>
    private static string? TakeError(ref byte* pointer, ref nuint length)
    {
        if (pointer is null)
            return null;

        var data = pointer;
        var size = length;
        pointer = null;
        length = 0;

        try
        {
            return size == 0 ? null : Encoding.UTF8.GetString(new ReadOnlySpan<byte>(data, (int)size));
        }
        finally
        {
            FreeBufferNative(data, size);
        }
    }

    /// <summary>Compresses the paths into a ZIP with the native writer.</summary>
    public static ZipResult Compress(IReadOnlyList<string> paths, string output,
        CancellationToken cancellationToken = default)
    {
        var joined = string.Join('\0', paths);

        lock (typeof(RustNative))
        {
            _cancelled = () => cancellationToken.IsCancellationRequested;

            try
            {
                fixed (char* pathsPointer = joined)
                fixed (char* outputPointer = output)
                {
                    var status = CompressNative((ushort*)pathsPointer, (nuint)joined.Length,
                        (ushort*)outputPointer, (nuint)output.Length, Threads,
                        (IntPtr)(delegate* unmanaged[Cdecl]<int>)&Cancelled);

                    if (status == NativeWriterCancelled)
                        throw new OperationCanceledException(cancellationToken);

                    return status switch
                    {
                        0 => ZipResult.Ok,
                        -4 => ZipResult.TooLarge,
                        _ => throw new IOException($"The native ZIP writer failed with {status}.")
                    };
                }
            }
            finally
            {
                _cancelled = null;
            }
        }
    }

    /// <summary>
    ///     Compresses the paths into a ZIP with the method, level and encryption the caller chose.
    ///     The archive is streamed, so no file has to fit in memory.
    /// </summary>
    /// <remarks>
    ///     The method is 0 store, 1 deflate, 2 bzip2, 3 lzma, 4 xz, 5 ppmd; the encryption is 0 none,
    ///     2 AES-128, 3 AES-192, 4 AES-256. Deflate64 and ZipCrypto have no encoder here, so they
    ///     stay with 7z.dll.
    /// </remarks>
    public static void CompressZip(IReadOnlyList<string> paths, string output, uint method, int level,
        uint encryption, string? password, CancellationToken cancellationToken = default)
    {
        var joined = string.Join('\0', paths);

        lock (typeof(RustNative))
        {
            _cancelled = () => cancellationToken.IsCancellationRequested;

            try
            {
                fixed (char* pathsPointer = joined)
                fixed (char* outputPointer = output)
                fixed (char* passwordPointer = password)
                {
                    var status = ZipCreateNative((ushort*)pathsPointer, (nuint)joined.Length,
                        (ushort*)outputPointer, (nuint)output.Length, method, level, encryption,
                        (ushort*)passwordPointer, (nuint)(password?.Length ?? 0),
                        (IntPtr)(delegate* unmanaged[Cdecl]<int>)&Cancelled);

                    if (status == NativeWriterCancelled)
                        throw new OperationCanceledException(cancellationToken);

                    if (status != 0)
                        throw new IOException($"The native ZIP writer failed with {status}.");
                }
            }
            finally
            {
                _cancelled = null;
            }
        }
    }

    /// <summary>Compresses the paths into a 7z archive, encrypted with AES-256 when a password is given.</summary>
    public static void Compress7z(IReadOnlyList<string> paths, string output, string? password,
        CancellationToken cancellationToken = default)
    {
        var joined = string.Join('\0', paths);

        lock (typeof(RustNative))
        {
            _cancelled = () => cancellationToken.IsCancellationRequested;

            try
            {
                fixed (char* pathsPointer = joined)
                fixed (char* outputPointer = output)
                fixed (char* passwordPointer = password)
                {
                    var status = SevenCreateNative((ushort*)pathsPointer, (nuint)joined.Length,
                        (ushort*)outputPointer, (nuint)output.Length,
                        (ushort*)passwordPointer, (nuint)(password?.Length ?? 0),
                        (IntPtr)(delegate* unmanaged[Cdecl]<int>)&Cancelled);

                    if (status == NativeWriterCancelled)
                        throw new OperationCanceledException(cancellationToken);

                    if (status != 0)
                        throw new IOException($"The native 7z writer failed with {status}.");
                }
            }
            finally
            {
                _cancelled = null;
            }
        }
    }

    /// <summary>How many files the paths hold; the total a delete reports while it runs.</summary>
    public static long CountFiles(IReadOnlyList<string> paths, CancellationToken cancellationToken = default)
    {
        var joined = string.Join('\0', paths);

        lock (typeof(RustNative))
        {
            _cancelled = () => cancellationToken.IsCancellationRequested;

            try
            {
                fixed (char* pointer = joined)
                {
                    var status = MeasureNative((ushort*)pointer, (nuint)joined.Length, Threads, out var files,
                        (IntPtr)(delegate* unmanaged[Cdecl]<int>)&Cancelled);

                    if (status == NativeCancelled)
                        throw new OperationCanceledException(cancellationToken);

                    return status == 0
                        ? (long)files
                        : throw new IOException($"The native measure failed with {status}.");
                }
            }
            finally
            {
                _cancelled = null;
            }
        }
    }

    /// <summary>
    ///     Deletes the paths in parallel, reporting how many files are gone. Returns the number of
    ///     entries that could not be removed.
    /// </summary>
    public static int Delete(IReadOnlyList<string> paths, long total, Action<long, long> progress,
        CancellationToken cancellationToken = default)
    {
        var joined = string.Join('\0', paths);

        lock (typeof(RustNative))
        {
            _report = progress;
            _cancelled = () => cancellationToken.IsCancellationRequested;

            try
            {
                fixed (char* pointer = joined)
                {
                    var failures = DeleteNative((ushort*)pointer, (nuint)joined.Length, Threads,
                        (ulong)Math.Max(total, 0),
                        (IntPtr)(delegate* unmanaged[Cdecl]<ulong, ulong, void>)&Report,
                        (IntPtr)(delegate* unmanaged[Cdecl]<int>)&Cancelled);

                    if (failures == NativeCancelled)
                        throw new OperationCanceledException(cancellationToken);

                    return failures >= 0
                        ? failures
                        : throw new IOException($"The native delete failed with {failures}.");
                }
            }
            finally
            {
                _report = null;
                _cancelled = null;
            }
        }
    }

    /// <summary>
    ///     Deletes the paths, answering how many could not be removed. The file count stays at 0:
    ///     nothing here draws a progress bar, and counting first would walk every tree twice.
    /// </summary>
    public static int DeleteTree(IReadOnlyList<string> paths, CancellationToken cancellationToken = default) =>
        Delete(paths, 0, static (_, _) => { }, cancellationToken);

    [UnmanagedCallersOnly(CallConvs = [typeof(CallConvCdecl)])]
    private static void Report(ulong done, ulong total) => _report?.Invoke((long)done, (long)total);

    [UnmanagedCallersOnly(CallConvs = [typeof(CallConvCdecl)])]
    private static int Cancelled() => _cancelled?.Invoke() == true ? 1 : 0;

    private static List<GalleryEntry> Parse(byte* data, nuint length)
    {
        var span = new ReadOnlySpan<byte>(data, checked((int)length));
        var offset = 0;
        var count = (int)ReadUInt32(span, ref offset);
        var entries = new List<GalleryEntry>(Math.Min(count, 1_000_000));

        for (var index = 0; index < count; index++)
        {
            var pathLength = (int)ReadUInt32(span, ref offset);
            var modified = ReadInt64(span, ref offset);
            var size = ReadUInt64(span, ref offset);

            var path = Encoding.UTF8.GetString(span.Slice(offset, pathLength));
            offset += pathLength;

            // The name is the last segment of the path the walk already carried.
            entries.Add(new(path, Path.GetFileName(path), modified, (long)size));
        }

        return entries;
    }

    private static uint ReadUInt32(ReadOnlySpan<byte> span, ref int offset)
    {
        var value = BinaryPrimitives.ReadUInt32LittleEndian(span[offset..]);
        offset += sizeof(uint);
        return value;
    }

    private static ulong ReadUInt64(ReadOnlySpan<byte> span, ref int offset)
    {
        var value = BinaryPrimitives.ReadUInt64LittleEndian(span[offset..]);
        offset += sizeof(ulong);
        return value;
    }

    private static long ReadInt64(ReadOnlySpan<byte> span, ref int offset)
    {
        var value = BinaryPrimitives.ReadInt64LittleEndian(span[offset..]);
        offset += sizeof(long);
        return value;
    }

    internal static T Resolve<T>(IntPtr handle, string name) where T : Delegate =>
        Marshal.GetDelegateForFunctionPointer<T>(NativeLibrary.GetExport(handle, name));

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ScanImagesDelegate(ushort* root, nuint rootLength, uint depth, uint threads,
        ushort* extensions, nuint extensionsLength, out byte* result, out nuint length);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate void FreeBufferDelegate(byte* pointer, nuint length);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int CompressDelegate(ushort* paths, nuint pathsLength, ushort* output,
        nuint outputLength, uint threads, IntPtr cancel);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int CompressXzDelegate(ushort* paths, nuint pathsLength, ushort* output,
        nuint outputLength, int level);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ZipCreateDelegate(ushort* paths, nuint pathsLength, ushort* output,
        nuint outputLength, uint method, int level, uint encryption, ushort* password, nuint passwordLength,
        IntPtr cancel);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int SevenCreateDelegate(ushort* paths, nuint pathsLength, ushort* output,
        nuint outputLength, ushort* password, nuint passwordLength, IntPtr cancel);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int MeasureDelegate(ushort* paths, nuint pathsLength, uint threads, out ulong files,
        IntPtr cancel);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int DeleteDelegate(ushort* paths, nuint pathsLength, uint threads, ulong total,
        IntPtr progress, IntPtr cancel);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ThumbnailDelegate(ushort* path, nuint pathLength, uint size, out byte* result,
        out nuint length);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ModelProbeDelegate(ushort* path, nuint pathLength, out byte* result,
        out nuint length);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ModelThumbnailDelegate(ushort* path, nuint pathLength, uint size, out byte* result,
        out nuint length);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int ModelGlbDelegate(ushort* path, nuint pathLength, out byte* result, out nuint length);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int VideoProbeDelegate(ushort* path, nuint pathLength, out byte* result,
        out nuint length);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int VideoThumbnailDelegate(ushort* path, nuint pathLength, uint size, out byte* result,
        out nuint length);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int VideoStreamOpenDelegate(ushort* path, nuint pathLength, ulong startMs,
        uint maxWidth, uint maxHeight, IntPtr* handle, byte** error, nuint* errorLength);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int VideoStreamReadDelegate(IntPtr handle, byte* buffer, nuint bufferLength,
        nuint* read);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate void VideoStreamCancelDelegate(IntPtr handle);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate void VideoStreamCloseDelegate(IntPtr handle);
}