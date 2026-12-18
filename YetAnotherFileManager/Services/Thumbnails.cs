using System.Collections.Concurrent;
using System.Diagnostics;
using System.Security.Cryptography;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The pictures the window shows without a shell: images decoded by the Rust backend into WebP,
///     video frames and 3D model previews drawn by the native decoders as PNG, and the first PDF
///     page. The data plane answers them as bytes, so the web view caches them instead of receiving
///     base64 strings through the native message bridge.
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

    private static readonly SemaphoreSlim PdfGate = new(2, 2);

    /// <summary>One cached thumbnail and its ETag, hashed once when the bytes are stored.</summary>
    internal sealed record ThumbnailContent(byte[] Bytes, string ETag);

    private static readonly ConcurrentDictionary<string, ThumbnailContent> Cache = new(PathComparison.Comparer);
    private static readonly ConcurrentQueue<string> Order = new();

    /// <summary>A temporary copy of an entry read out of an archive, keyed by its virtual path.</summary>
    private static readonly ConcurrentDictionary<string, string> Extracted = new(PathComparison.Comparer);

    /// <summary>Decodes running now, shared by every request for the same key.</summary>
    private static readonly ConcurrentDictionary<string, SharedLoad> Loads = new(PathComparison.Comparer);

    /// <summary>
    ///     One in-flight decode shared by every caller asking for the same key. Callers that cancel
    ///     while waiting leave the load; when the last one has gone the queued work is cancelled so
    ///     a tile that scrolled away does not take a decode slot. A request start that is already
    ///     decoding cannot be interrupted safely in the native helper, so its result is still cached.
    /// </summary>
    private sealed class SharedLoad
    {
        public TaskCompletionSource<ThumbnailContent?> Completion { get; } =
            new(TaskCreationOptions.RunContinuationsAsynchronously);

        public CancellationTokenSource Cancel { get; } = new();

        public int Waiters { get; set; } = 1;

        public bool Closed { get; set; }
    }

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

    /// <summary>The thumbnail for a path (WebP for images, PNG for video frames and model previews), or null when none exists.</summary>
    public static async Task<byte[]?> GetAsync(string path, int size, string version,
        CancellationToken cancellationToken) =>
        (await GetContentAsync(path, size, version, cancellationToken))?.Bytes;

    /// <summary>The thumbnail together with its precomputed ETag, for the data plane.</summary>
    public static async Task<ThumbnailContent?> GetContentAsync(string path, int size, string version,
        CancellationToken cancellationToken)
    {
        var key = $"{path}|{size}|{version}";
        if (Cache.TryGetValue(key, out var cached))
            return cached;

        // Two tiles asking for the same picture (the grid and the preview strip, or a remount while
        // the request is still running) share one decode instead of queueing a second behind it.
        while (true)
        {
            if (Cache.TryGetValue(key, out cached))
                return cached;

            if (!Loads.TryGetValue(key, out var load))
            {
                var created = new SharedLoad();
                if (!Loads.TryAdd(key, created))
                    continue;

                load = created;
                _ = RunSharedAsync(key, path, size, created);
            }
            else
            {
                lock (load)
                {
                    if (load.Closed)
                    {
                        Loads.TryRemove(new KeyValuePair<string, SharedLoad>(key, load));
                        continue;
                    }

                    load.Waiters++;
                }
            }

            try
            {
                return await load.Completion.Task.WaitAsync(cancellationToken);
            }
            finally
            {
                lock (load)
                {
                    load.Waiters--;
                    if (load.Waiters <= 0 && !load.Closed)
                        Try.Run(() => load.Cancel.Cancel());
                }
            }
        }
    }

    private static async Task RunSharedAsync(string key, string path, int size, SharedLoad load)
    {
        try
        {
            load.Completion.TrySetResult(await LoadAsync(key, path, size, load.Cancel.Token));
        }
        catch (OperationCanceledException)
        {
            load.Completion.TrySetResult(null);
        }
        catch (Exception ex)
        {
            load.Completion.TrySetException(ex);

            // Every waiter may have cancelled before this fault surfaced; observe the fault so it
            // never turns into an UnobservedTaskException and log enough to diagnose it.
            _ = load.Completion.Task.ContinueWith(static task => _ = task.Exception, CancellationToken.None,
                TaskContinuationOptions.OnlyOnFaulted | TaskContinuationOptions.ExecuteSynchronously,
                TaskScheduler.Default);
            Serilog.Log.Debug(ex, "Thumbnail load failed for {Path}", path);
        }
        finally
        {
            lock (load)
            {
                load.Closed = true;
                load.Cancel.Dispose();
            }

            // The result is cached by now; a failed or skipped load is asked again by the next caller.
            Loads.TryRemove(new KeyValuePair<string, SharedLoad>(key, load));
        }
    }

    private static async Task<ThumbnailContent?> LoadAsync(string key, string path, int size,
        CancellationToken cancellationToken)
    {
        if (Cache.TryGetValue(key, out var cached))
            return cached;

        if (!await EnterAsync(cancellationToken))
            return null;

        try
        {
            if (Cache.TryGetValue(key, out cached))
                return cached;

            if (cancellationToken.IsCancellationRequested)
                return null;

            // A file inside an archive has no copy on disk yet; extract it once so the decoder can
            // read it. The cache stays keyed by the virtual path, so the temporary copy never
            // becomes a second entry. This happens under the gate: a wall of tiles used to unpack
            // the same archive once per tile, all at the same time.
            var source = path;
            if (!File.Exists(source) && Archives.TrySplit(path, out _, out var inner) && inner.Length > 0)
                source = await ExtractOnceAsync(path);

            if (!File.Exists(source))
                return null;

            // Images, video frames and 3D models are all decoded by the native backend; video and
            // models produce PNG, images produce WebP.
            var bytes = await Task.Run(() =>
            {
                if (IsVideo(source))
                    return RustNative.VideoThumbnail(source, size);

                return IsModel(source)
                    ? RustNative.ModelThumbnail(source, size)
                    : RustNative.Thumbnail(source, size);
            });

            return bytes is null ? null : Remember(key, bytes);
        }
        finally
        {
            Leave();
        }
    }

    /// <summary>The formats the interface shows as video; the native video decoder draws their posters.</summary>
    private static readonly HashSet<string> VideoExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".mp4", ".m4v", ".mov", ".wmv", ".avi", ".mkv", ".webm", ".ogv", ".mpg", ".mpeg",
        ".3gp", ".3g2", ".ts", ".m2ts", ".mts", ".flv", ".asf", ".vob", ".rm", ".rmvb",
        ".f4v", ".mxf", ".nut", ".dv", ".m1v", ".m2v", ".mpv", ".divx", ".xvid"
    };

    /// <summary>The formats the interface shows as a 3D model; the native model engine draws their previews.</summary>
    private static readonly HashSet<string> ModelExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".stl", ".obj", ".ply", ".gltf", ".glb", ".3mf", ".fbx", ".dae", ".3ds", ".off", ".amf", ".vrm",
        ".usdz", ".blend"
    };

    /// <summary>Whether a path names a video the grid and preview show a poster for.</summary>
    internal static bool IsVideo(string path) => VideoExtensions.Contains(Path.GetExtension(path));

    /// <summary>Whether a path names a 3D model the grid and preview show a rendered preview for.</summary>
    internal static bool IsModel(string path) => ModelExtensions.Contains(Path.GetExtension(path));

    /// <summary>The media type of the bytes <see cref="GetAsync" /> returns for a path.</summary>
    internal static string ContentTypeOf(string path) => IsVideo(path) || IsModel(path) ? "image/png" : "image/webp";

    /// <summary>
    ///     Takes a decode slot, or queues for one. The newest request belongs to a row that just
    ///     scrolled into view, so a full queue drops its oldest waiter instead of making the new
    ///     one wait behind work for rows already gone.
    /// </summary>
    private static async Task<bool> EnterAsync(CancellationToken cancellationToken)
    {
        if (cancellationToken.IsCancellationRequested)
            return false;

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
            return await waiter.Ready.Task.WaitAsync(WaitingFor, cancellationToken);
        }
        catch (Exception ex) when (ex is TimeoutException or OperationCanceledException)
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
    public static async Task<byte[]?> PdfAsync(string path, string version, CancellationToken cancellationToken) =>
        (await PdfContentAsync(path, version, cancellationToken))?.Bytes;

    /// <summary>The PDF page PNG together with its precomputed ETag, for the data plane.</summary>
    public static async Task<ThumbnailContent?> PdfContentAsync(string path, string version,
        CancellationToken cancellationToken)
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
            return bytes is null ? null : Remember(key, bytes);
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

        var output = Path.Combine(Constants.TempDirectory, $"yafm-pdf-{Guid.NewGuid():N}.png");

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

    private static ThumbnailContent Remember(string key, byte[] bytes)
    {
        // The ETag is derived from the encoded image once, when it enters the cache, instead of
        // rehashing the same bytes on every cache-hit response.
        var content = new ThumbnailContent(bytes, ETagFor(bytes));

        // A replaced entry must not be queued again: a duplicate key would later evict an entry that
        // is still wanted, and the cache would shrink below its own limit.
        if (!Cache.TryAdd(key, content))
        {
            Cache[key] = content;
            return content;
        }

        Interlocked.Add(ref _cachedBytes, bytes.Length);
        Order.Enqueue(key);

        while ((Order.Count > CacheLimit || Interlocked.Read(ref _cachedBytes) > CacheBytes)
               && Order.TryDequeue(out var oldest))
            if (Cache.TryRemove(oldest, out var removed))
                Interlocked.Add(ref _cachedBytes, -removed.Bytes.Length);

        return content;
    }

    /// <summary>A quoted ETag derived from the bytes; stable until the bytes change.</summary>
    private static string ETagFor(ReadOnlySpan<byte> bytes) =>
        $"\"{Convert.ToHexString(SHA256.HashData(bytes)[..8]).ToLowerInvariant()}\"";
}
