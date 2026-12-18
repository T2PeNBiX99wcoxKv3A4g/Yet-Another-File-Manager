using System.Collections.Concurrent;
using System.Reflection;
using System.Text;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.FileProviders.Embedded;
using Photino.NET;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Utils;
using Serilog;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Answers every request the page makes over <c>yafm://</c>: the built interface, the calls it
///     sends to the host, and the data plane. One origin, no port, and no local web server: the
///     native layer asks this class and the answer goes straight back to the web view.
/// </summary>
/// <remarks>
///     Data routes and bridge calls are handed to the thread pool and answered later with
///     <see cref="PhotinoWindow.ReplyResource" />, so the browser's own thread is never held; the
///     small embedded interface files are answered from memory inline.
/// </remarks>
internal sealed class AppSchemeHandler
{
    private const string EmbeddedRoot = "Resources/wwwroot";
    private const string RpcPrefix = "/rpc";
    private const string DataPrefix = "/data";

    private readonly IFileProvider _files;
    private readonly ManifestEmbeddedFileProvider _embedded;
    private readonly ConcurrentDictionary<string, byte[]> _embeddedCache = new(StringComparer.OrdinalIgnoreCase);

    private AppSchemeHandler(IFileProvider files, ManifestEmbeddedFileProvider embedded)
    {
        _files = files;
        _embedded = embedded;
    }

    /// <summary>
    ///     Builds the handler for one app. A <c>wwwroot</c> folder under <paramref name="contentRoot" />
    ///     wins over the copy embedded in <paramref name="assembly" />, so a build can be overridden
    ///     without rebuilding it.
    /// </summary>
    public static AppSchemeHandler Create(string? contentRoot = null, Assembly? assembly = null)
    {
        var providers = new List<IFileProvider>();

        if (contentRoot is { Length: > 0 } root)
        {
            var directory = Path.Combine(root, "wwwroot");

            if (Directory.Exists(directory))
                providers.Add(new PhysicalFileProvider(directory));
        }

        var embedded = new ManifestEmbeddedFileProvider(
            assembly ?? typeof(AppSchemeHandler).Assembly, EmbeddedRoot);

        providers.Add(embedded);

        return new AppSchemeHandler(providers.Count == 1 ? providers[0] : new CompositeFileProvider(providers),
            embedded);
    }

    /// <summary>
    ///     Reads the small embedded interface into memory on a worker thread while the window is
    ///     still being built, so the first request answers from the cache instead of opening
    ///     assembly resources on the UI thread. A failure here only leaves the lazy per-request load.
    /// </summary>
    public void WarmUp() =>
        _ = Task.Run(() => Try.Run(() => WarmEmbedded()).OnFailure(ex => Log.Debug(ex, "Could not warm up the interface")));

    private void WarmEmbedded(string directory = "", int depth = 0)
    {
        if (depth > 8)
            return;

        foreach (var entry in _embedded.GetDirectoryContents(directory))
        {
            var relative = directory.Length == 0 ? entry.Name : $"{directory}/{entry.Name}";

            if (entry.IsDirectory)
                WarmEmbedded(relative, depth + 1);
            else if (entry.Exists)
                EmbeddedBytes(relative, entry);
        }
    }

    /// <summary>The handler <see cref="PhotinoWindow.RegisterResourceHandler" /> installs.</summary>
    public PhotinoResourceResponse? Handle(object sender, ulong requestId, string method, string url,
        string requestHeaders, ReadOnlyMemory<byte> body)
    {
        try
        {
            var uri = new Uri(url);
            var path = Uri.UnescapeDataString(uri.AbsolutePath);

            if (path.Equals(RpcPrefix, StringComparison.Ordinal) || path.StartsWith($"{RpcPrefix}/", StringComparison.Ordinal))
                return Defer(requestId, () => CallAsync(sender as PhotinoWindow, method, body));

            if (path.Equals(DataPrefix, StringComparison.Ordinal) || path.StartsWith($"{DataPrefix}/", StringComparison.Ordinal))
                return Defer(requestId, () => DataPlane.HandleAsync(path, uri.Query, requestHeaders));

            // Static assets are answered inline from memory (the embedded copy is cached by
            // WarmUp/lazily), so the browser's request never waits on a thread-pool reply. Deferring
            // them raced the native deferral registration on very fast replies and dropped the
            // answer, leaving the page stuck before first paint.
            return File(path);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Scheme request for {Url} failed", url);
            return Error(500, "Internal Server Error");
        }
    }

    /// <summary>Runs one request off the browser's thread and answers it when it is done.</summary>
    private static PhotinoResourceResponse? Defer(ulong requestId, Func<Task<PhotinoResourceResponse>> work)
    {
        _ = Task.Run(async () =>
        {
            PhotinoResourceResponse answer;

            try
            {
                answer = await work();
            }
            catch (Exception ex)
            {
                Log.Error(ex, "Scheme request {Request} failed", requestId);
                answer = Error(500, "Internal Server Error");
            }

            Reply(requestId, answer);
        });

        // The answer is sent above; the browser waits for it on the request that was left open.
        return null;
    }

    /// <summary>
    ///     One of the page's calls: the same envelope the message bridge uses, so a service keeps one
    ///     handler whichever transport reaches it.
    /// </summary>
    private static async Task<PhotinoResourceResponse> CallAsync(PhotinoWindow? window, string method,
        ReadOnlyMemory<byte> body)
    {
        if (!string.Equals(method, "POST", StringComparison.OrdinalIgnoreCase))
            return Error(405, "Method Not Allowed");

        var request = body.IsEmpty ? "{}" : Encoding.UTF8.GetString(body.Span);
        var reply = await NativeBridge.HandleAndReplyAsync(window, request);

        return Text(reply ?? "null", "application/json; charset=utf-8");
    }

    /// <summary>One file from the embedded copy or the folder that overrides it.</summary>
    private PhotinoResourceResponse File(string path)
    {
        var relative = path.TrimStart('/');

        if (relative.Length == 0)
            relative = "index.html";

        // Nothing outside the root, and nothing that climbs out of it.
        if (relative.Contains("..", StringComparison.Ordinal) || Path.IsPathRooted(relative))
            return Error(400, "Bad Request");

        var file = _files.GetFileInfo(relative);

        if (!file.Exists || file.IsDirectory)
        {
            // A route the interface owns is answered by the app, not by a 404.
            relative = "index.html";
            file = _files.GetFileInfo(relative);

            if (!file.Exists || file.IsDirectory)
            {
                Log.Warning("Interface file {Relative} not found", relative);
                return Error(404, "Not Found");
            }
        }

        // The bundler fingerprints everything under assets/, so those never change under one name.
        var cache = relative.StartsWith("assets/", StringComparison.OrdinalIgnoreCase)
            ? "public, max-age=31536000, immutable"
            : "no-cache";

        var headers = $"Content-Type: {ContentType(relative)}\r\nCache-Control: {cache}\r\nContent-Length: {file.Length}";

        // A file on disk is streamed by the native layer; one that only exists inside the assembly
        // is cached in memory once, because the built assets never change during a run.
        if (file.PhysicalPath is { Length: > 0 } physical)
            return new PhotinoResourceResponse { Headers = headers, FilePath = physical };

        return new PhotinoResourceResponse
        {
            Headers = headers,
            Body = new MemoryStream(EmbeddedBytes(relative, file), writable: false)
        };
    }

    private byte[] EmbeddedBytes(string relative, IFileInfo file)
    {
        if (_embeddedCache.TryGetValue(relative, out var known))
            return known;

        using var stream = file.CreateReadStream();
        using var memory = new MemoryStream(file.Length is > 0 and <= int.MaxValue ? (int)file.Length : 0);
        stream.CopyTo(memory);
        var bytes = memory.ToArray();

        return _embeddedCache.GetOrAdd(relative, bytes);
    }

    /// <summary>The media types the built interface can contain.</summary>
    private static string ContentType(string path) => Path.GetExtension(path).ToLowerInvariant() switch
    {
        ".html" or ".htm" => "text/html; charset=utf-8",
        ".js" or ".mjs" => "text/javascript; charset=utf-8",
        ".css" => "text/css; charset=utf-8",
        ".json" or ".map" => "application/json; charset=utf-8",
        ".svg" => "image/svg+xml",
        ".png" => "image/png",
        ".jpg" or ".jpeg" => "image/jpeg",
        ".gif" => "image/gif",
        ".webp" => "image/webp",
        ".ico" => "image/x-icon",
        ".woff" => "font/woff",
        ".woff2" => "font/woff2",
        ".ttf" => "font/ttf",
        ".otf" => "font/otf",
        ".mp4" => "video/mp4",
        ".webm" => "video/webm",
        ".wasm" => "application/wasm",
        ".txt" => "text/plain; charset=utf-8",
        _ => "application/octet-stream"
    };

    /// <summary>Answers with a block of text.</summary>
    public static PhotinoResourceResponse Text(string text, string contentType) =>
        new()
        {
            Headers = $"Content-Type: {contentType}\r\nCache-Control: no-store",
            Body = new MemoryStream(Encoding.UTF8.GetBytes(text))
        };

    /// <summary>A plain error answer the page can show as a failed call.</summary>
    public static PhotinoResourceResponse Error(int status, string reason) =>
        new()
        {
            StatusCode = status,
            Headers = "Content-Type: application/json; charset=utf-8\r\nCache-Control: no-store",
            Body = new MemoryStream(Encoding.UTF8.GetBytes($"{{\"ok\":false,\"error\":\"{reason}\"}}"))
        };

    /// <summary>Sends an answer for a request that was left open, and never throws into the pool.</summary>
    private static void Reply(ulong requestId, PhotinoResourceResponse answer) =>
        Try.Run(() => PhotinoWindow.ReplyResource(requestId, answer))
            .OnFailure(ex => Log.Warning(ex, "Could not answer scheme request {Request}", requestId));
}
