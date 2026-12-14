using System.Collections.Concurrent;
using System.Diagnostics;
using System.Runtime.Versioning;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The pictures the window shows without the shell: shell thumbnails, the app's own decoders,
///     and the first PDF page. The data plane answers them as bytes, so the web view caches them
///     instead of receiving base64 strings through the native message bridge.
/// </summary>
internal static class Thumbnails
{
    /// <summary>
    ///     A wall of pictures is scrolled through once and then looked at again, so the cache holds
    ///     far more than one screen. 4 000 tiles of a 192 px picture is a few hundred megabytes,
    ///     which the memory settings already treat as cheap next to decoding them a second time.
    /// </summary>
    private const int CacheLimit = 4_000;
    private const long CacheBytes = 512L * 1024 * 1024;

    /// <summary>
    ///     Full-resolution decodes are memory hungry, so they run a few at a time. Two left most of a
    ///     16-core machine idle while a gallery of PNGs decoded one picture per 45 ms; eight keeps
    ///     the cores busy without pinning gigabytes at once.
    /// </summary>
    private static readonly SemaphoreSlim ImageGate = new(Math.Clamp(Environment.ProcessorCount / 2, 4, 8));

    private static readonly SemaphoreSlim PdfGate = new(2, 2);
    private static readonly ConcurrentDictionary<string, byte[]> Cache = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConcurrentQueue<string> Order = new();

    /// <summary>A temporary copy of an entry read out of an archive, keyed by its virtual path.</summary>
    private static readonly ConcurrentDictionary<string, string> Extracted = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Decodes running now, shared by every request for the same key.</summary>
    private static readonly ConcurrentDictionary<string, Task<byte[]?>> Loads = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>How many requests may wait before the oldest, already scrolled away, gives its place up.</summary>
    private const int WaitingLimit = 64;

    /// <summary>A request waiting this long belongs to a row that has left the viewport.</summary>
    private static readonly TimeSpan WaitingFor = TimeSpan.FromSeconds(4);

    private static readonly Lock Admission = new();
    private static readonly LinkedList<Waiter> Waiting = new();
    private static readonly int ActiveLimit = Math.Clamp(Environment.ProcessorCount, 8, 16);
    private static int _active;

    private static long _cachedBytes;

    private sealed class Waiter
    {
        public readonly TaskCompletionSource<bool> Ready = new(TaskCreationOptions.RunContinuationsAsynchronously);
        public LinkedListNode<Waiter>? Node;
    }

    /// <summary>The thumbnail for a path, or null when neither the shell nor a decoder has one.</summary>
    public static Task<byte[]?> GetAsync(string path, int size, string version,
        CancellationToken cancellationToken)
    {
        var key = $"{path}|{size}|{version}";
        if (Cache.TryGetValue(key, out var cached))
            return Task.FromResult<byte[]?>(cached);

        // Two tiles asking for the same picture (the grid and the preview strip, or a remount while
        // the request is still running) share one decode instead of queueing a second behind it.
        var task = Loads.GetOrAdd(key, _ => LoadSharedAsync(key, path, size));
        return task.WaitAsync(cancellationToken);
    }

    private static async Task<byte[]?> LoadSharedAsync(string key, string path, int size)
    {
        try
        {
            return await LoadAsync(key, path, size);
        }
        finally
        {
            // The result is cached by now; a failed or skipped load is asked again by the next caller.
            Loads.TryRemove(key, out _);
        }
    }

    private static async Task<byte[]?> LoadAsync(string key, string path, int size)
    {
        if (Cache.TryGetValue(key, out var cached))
            return cached;

        if (!await EnterAsync())
            return null;

        try
        {
            if (Cache.TryGetValue(key, out cached))
                return cached;

            // A file inside an archive has no copy on disk yet; extract it once so the shell or the
            // decoder can read it. The cache stays keyed by the virtual path, so the temporary copy
            // never becomes a second entry. This happens under the gate: a wall of tiles used to
            // unpack the same archive once per tile, all at the same time.
            var source = path;
            if (!File.Exists(source) && Archives.TrySplit(path, out _, out var inner) && inner.Length > 0)
                source = await ExtractOnceAsync(path);

            if (!File.Exists(source) || !OperatingSystem.IsWindows() && !OperatingSystem.IsLinux())
                return null;

            byte[]? bytes;

            // Asked first: the shell answers these with the file's icon, which is what a tile shows
            // when nothing better is available.
            if (NativeThumbnailExtensions.Contains(Path.GetExtension(source)) &&
                await Task.Run(() => RustNative.Thumbnail(source, size)) is { } native)
            {
                Remember(key, native);
                return native;
            }

            if (OperatingSystem.IsWindows())
                bytes = await WindowsThumbnailAsync(source, size);
            else if (OperatingSystem.IsLinux())
                bytes = await LinuxThumbnailAsync(source, size);
            else
                return null;

            if (bytes is not null)
                Remember(key, bytes);

            return bytes;
        }
        finally
        {
            Leave();
        }
    }

    /// <summary>
    ///     Takes a decode slot, or queues for one. The newest request belongs to a row that just
    ///     scrolled into view, so a full queue drops its oldest waiter instead of making the new
    ///     one wait behind work for rows already gone.
    /// </summary>
    private static async Task<bool> EnterAsync()
    {
        Waiter waiter;

        lock (Admission)
        {
            if (_active < ActiveLimit)
            {
                _active++;
                return true;
            }

            while (Waiting.Count >= WaitingLimit && Waiting.First is { } stale)
            {
                Waiting.RemoveFirst();
                stale.Value.Node = null;
                stale.Value.Ready.TrySetResult(false);
            }

            waiter = new Waiter();
            waiter.Node = Waiting.AddLast(waiter);
        }

        try
        {
            return await waiter.Ready.Task.WaitAsync(WaitingFor);
        }
        catch (TimeoutException)
        {
            var handedOver = false;

            lock (Admission)
            {
                if (waiter.Node is { List: not null })
                {
                    Waiting.Remove(waiter.Node);
                    waiter.Node = null;
                    return false;
                }

                // A slot was handed over just as the wait expired; pass it on instead of leaking it.
                handedOver = waiter.Ready.Task.IsCompletedSuccessfully && waiter.Ready.Task.Result;
            }

            if (handedOver)
                Leave();

            return false;
        }
    }

    private static void Leave()
    {
        lock (Admission)
        {
            if (Waiting.First is { } next)
            {
                Waiting.RemoveFirst();
                next.Value.Node = null;
                next.Value.Ready.TrySetResult(true);
                return;
            }

            _active--;
        }
    }

    /// <summary>Renders a PDF page in the isolated helper and caches the PNG it returns.</summary>
    public static async Task<byte[]?> PdfAsync(string path, string version, CancellationToken cancellationToken)
    {
        var key = $"pdf|{path}|{version}";
        if (Cache.TryGetValue(key, out var cached))
            return cached;

        if (path.Length == 0 || !File.Exists(path))
            return null;

        await PdfGate.WaitAsync(cancellationToken);
        try
        {
            if (Cache.TryGetValue(key, out cached))
                return cached;

            var bytes = await RenderPdfAsync(path, cancellationToken);
            if (bytes is not null)
                Remember(key, bytes);

            return bytes;
        }
        finally
        {
            PdfGate.Release();
        }
    }

    private static async Task<byte[]?> RenderPdfAsync(string path, CancellationToken cancellationToken)
    {
        var executable = Environment.ProcessPath;
        if (string.IsNullOrEmpty(executable))
            return null;

        var output = Path.Combine(Path.GetTempPath(), $"yafm-pdf-{Guid.NewGuid():N}.png");

        try
        {
            var start = new ProcessStartInfo
            {
                FileName = executable,
                UseShellExecute = false,
                CreateNoWindow = true,
                WindowStyle = ProcessWindowStyle.Hidden
            };

            if (Path.GetFileNameWithoutExtension(executable).Equals("dotnet", StringComparison.OrdinalIgnoreCase))
            {
                // A single-file app has no Assembly.Location; the command line names the entry point
                // in both layouts (the .dll when the host is dotnet, the apphost otherwise).
                var assembly = Environment.GetCommandLineArgs().FirstOrDefault();
                if (string.IsNullOrEmpty(assembly))
                    return null;

                start.ArgumentList.Add(assembly);
            }

            start.ArgumentList.Add(Constants.PdfPreviewArgument);
            start.ArgumentList.Add(path);
            start.ArgumentList.Add(output);

            using var process = Process.Start(start);
            if (process is null)
                return null;

            using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            timeout.CancelAfter(TimeSpan.FromSeconds(15));

            try
            {
                var status = await process.WaitForExitStatusAsync(timeout.Token);

                if (status.ExitCode != 0 || !File.Exists(output))
                    return null;
            }
            catch (OperationCanceledException)
            {
                Try.Run(() => process.Kill(true));
                Serilog.Log.Debug("PDF preview timed out for {Path}", path);
                return null;
            }

            var bytes = await File.ReadAllBytesAsync(output, cancellationToken);
            return bytes.Length == 0 ? null : bytes;
        }
        catch (Exception ex)
        {
            Serilog.Log.Debug(ex, "Could not render the PDF preview of {Path}", path);
            return null;
        }
        finally
        {
            Try.Run(() => File.Delete(output));
        }
    }

    /// <summary>The entry unpacked once per archive, so a grid of its pictures reads it only once.</summary>
    private static async Task<string> ExtractOnceAsync(string path)
    {
        if (Extracted.TryGetValue(path, out var known) && File.Exists(known))
            return known;

        var source = await Task.Run(() => Try.Run(() => Archives.ExtractEntry(path)).GetOrElse(_ => path));

        // A closed archive deletes its temporary copies, so a stale entry is re-extracted next time.
        if (source != path)
            Extracted[path] = source;

        return source;
    }

    [SupportedOSPlatform("windows")]
    private static Task<byte[]?> WindowsThumbnailAsync(string path, int size) =>
        Task.Run(async () =>
        {
            // The shell thumbnail flattens some transparent pictures onto black; formats that can
            // carry alpha are drawn here, and the shell is only the fallback for them.
            if (AlphaExtensions.Contains(Path.GetExtension(path)))
            {
                // GDI+ decodes at full resolution before scaling, so only two of these run at once
                // even while the gate lets more shell lookups through.
                await ImageGate.WaitAsync();
                try
                {
                    return await ImageThumbnail.PngAsync(path, size) ?? ShellThumbnail.Bytes(path, size);
                }
                finally
                {
                    ImageGate.Release();
                }
            }

            return ShellThumbnail.Bytes(path, size);
        });

    /// <summary>
    ///     Formats the native decoders draw, because Windows has no thumbnail provider for them: a PSD
    ///     carries its own flattened preview, TGA, DDS, HDR and EXR are a texture tool's or a
    ///     renderer's own formats, and PCX, DIB and JPEG XL are old or new pictures nothing else here
    ///     reads.
    /// </summary>
    private static readonly HashSet<string> NativeThumbnailExtensions =
    [
        with(StringComparer.OrdinalIgnoreCase), ".psd", ".psb", ".tga", ".dds", ".hdr", ".exr", ".pcx", ".dib", ".jxl"
    ];

    /// <summary>Formats whose transparency the app's own image decoder keeps.</summary>
    private static readonly HashSet<string> AlphaExtensions =
    [
        with(StringComparer.OrdinalIgnoreCase), ".png", ".gif", ".bmp", ".ico", ".apng", ".jpe", ".jfif"
    ];

    [SupportedOSPlatform("linux")]
    private static Task<byte[]?> LinuxThumbnailAsync(string path, int size) =>
        Task.Run(() => LinuxThumbnails.Png(path, size));

    private static void Remember(string key, byte[] bytes)
    {
        // A replaced entry must not be queued again: a duplicate key would later evict an entry that
        // is still wanted, and the cache would shrink below its own limit.
        if (!Cache.TryAdd(key, bytes))
        {
            Cache[key] = bytes;
            return;
        }

        Interlocked.Add(ref _cachedBytes, bytes.Length);
        Order.Enqueue(key);

        while ((Order.Count > CacheLimit || Interlocked.Read(ref _cachedBytes) > CacheBytes)
               && Order.TryDequeue(out var oldest))
            if (Cache.TryRemove(oldest, out var removed))
                Interlocked.Add(ref _cachedBytes, -removed.Length);
    }
}
