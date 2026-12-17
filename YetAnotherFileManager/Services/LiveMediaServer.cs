using System.Globalization;
using System.Net;
using System.Security.Cryptography;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Serilog;
using YetAnotherFileManager.Interop;

namespace YetAnotherFileManager.Services;

/// <summary>
///     A loopback-only HTTP server that exposes the native video decoder to the page: a probe
///     endpoint returning the clip's metadata as JSON and a streaming endpoint returning WebM
///     bytes. It binds 127.0.0.1 on a random port, is started lazily on the first
///     <c>data/live</c> request, and only answers requests carrying the per-run token in the path.
/// </summary>
internal static class LiveMediaServer
{
    private const int MaxSessions = 2;
    private const int ChunkBytes = 64 * 1024;
    private const int DefaultWidth = 960;
    private const int DefaultHeight = 540;

    private static readonly SemaphoreSlim StartGate = new(1, 1);
    private static WebApplication? _app;
    private static string? _baseUrl;
    private static string? _token;
    private static int _sessions;

    /// <summary>Whether the loopback server has been started.</summary>
    public static bool Running => _app is not null;

    /// <summary>The <c>http://127.0.0.1:port/token</c> base; starts the server the first time it is asked for.</summary>
    public static async Task<string> EnsureStartedAsync()
    {
        var url = Volatile.Read(ref _baseUrl);
        if (url is not null)
            return url;

        await StartGate.WaitAsync().ConfigureAwait(false);

        try
        {
            if (_baseUrl is not null)
                return _baseUrl;

            await StartAsync().ConfigureAwait(false);
            return _baseUrl!;
        }
        finally
        {
            StartGate.Release();
        }
    }

    private static async Task StartAsync()
    {
        var token = Convert.ToHexString(RandomNumberGenerator.GetBytes(16)).ToLowerInvariant();

        var builder = WebApplication.CreateBuilder(new WebApplicationOptions
        {
            ContentRootPath = Constants.DataDirectory,
            EnvironmentName = "Production"
        });

        builder.Logging.ClearProviders();
        builder.WebHost.ConfigureKestrel(options =>
        {
            options.AddServerHeader = false;
            // Loopback only: the preview never needs another device to reach it.
            options.Listen(IPAddress.Loopback, 0);
        });

        var app = builder.Build();
        app.Run(HandleAsync);

        try
        {
            await app.StartAsync().ConfigureAwait(false);
        }
        catch
        {
            await app.DisposeAsync().ConfigureAwait(false);
            throw;
        }

        var address = app.Services.GetRequiredService<IServer>()
            .Features.Get<IServerAddressesFeature>()?
            .Addresses.FirstOrDefault();

        var port = address is not null && Uri.TryCreate(address, UriKind.Absolute, out var uri) && uri.Port > 0
            ? uri.Port
            : 0;

        if (port == 0)
        {
            await app.DisposeAsync().ConfigureAwait(false);
            throw new InvalidOperationException("The live video server did not report a port.");
        }

        _token = token;
        _app = app;
        Volatile.Write(ref _baseUrl, $"http://127.0.0.1:{port}/{token}");
        Log.Information("Live video server listening on loopback port {Port}", port);
    }

    private static async Task HandleAsync(HttpContext context)
    {
        try
        {
            var token = Volatile.Read(ref _token);
            var path = context.Request.Path.Value ?? "";

            if (token is null || !HttpMethods.IsGet(context.Request.Method))
            {
                context.Response.StatusCode = StatusCodes.Status404NotFound;
                return;
            }

            if (path.Equals($"/{token}/info", StringComparison.Ordinal))
                await HandleInfoAsync(context).ConfigureAwait(false);
            else if (path.Equals($"/{token}/video", StringComparison.Ordinal))
                await HandleVideoAsync(context).ConfigureAwait(false);
            else
                context.Response.StatusCode = StatusCodes.Status404NotFound;
        }
        catch (OperationCanceledException)
        {
            // The page closed the connection or the app cancelled the stream.
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "A live video request failed");
            if (!context.Response.HasStarted)
                context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        }
    }

    private static async Task HandleInfoAsync(HttpContext context)
    {
        var filePath = context.Request.Query["path"].ToString();
        if (filePath.Length == 0)
        {
            await WriteErrorAsync(context, StatusCodes.Status400BadRequest, "A path is required.")
                .ConfigureAwait(false);
            return;
        }

        if (!File.Exists(filePath))
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "The file was not found.")
                .ConfigureAwait(false);
            return;
        }

        var probe = await Task.Run(() => RustNative.VideoProbe(filePath)).ConfigureAwait(false);
        if (probe is null)
        {
            await WriteErrorAsync(context, StatusCodes.Status415UnsupportedMediaType,
                "The video could not be probed.").ConfigureAwait(false);
            return;
        }

        NoStore(context);
        context.Response.ContentType = "application/json; charset=utf-8";
        await context.Response.WriteAsync(probe, context.RequestAborted).ConfigureAwait(false);
    }

    private static async Task HandleVideoAsync(HttpContext context)
    {
        var query = context.Request.Query;
        var filePath = query["path"].ToString();
        if (filePath.Length == 0)
        {
            await WriteErrorAsync(context, StatusCodes.Status400BadRequest, "A path is required.")
                .ConfigureAwait(false);
            return;
        }

        if (!File.Exists(filePath))
        {
            await WriteErrorAsync(context, StatusCodes.Status404NotFound, "The file was not found.")
                .ConfigureAwait(false);
            return;
        }

        var startMs = ulong.TryParse(query["start"], NumberStyles.Integer, CultureInfo.InvariantCulture,
            out var parsedStart) ? parsedStart : 0;
        var width = int.TryParse(query["w"], NumberStyles.Integer, CultureInfo.InvariantCulture,
            out var parsedWidth) ? Math.Clamp(parsedWidth, 64, 1920) : DefaultWidth;
        var height = int.TryParse(query["h"], NumberStyles.Integer, CultureInfo.InvariantCulture,
            out var parsedHeight) ? Math.Clamp(parsedHeight, 48, 1080) : DefaultHeight;

        if (Interlocked.Increment(ref _sessions) > MaxSessions)
        {
            Interlocked.Decrement(ref _sessions);
            await WriteErrorAsync(context, StatusCodes.Status429TooManyRequests,
                "Too many video streams are open.").ConfigureAwait(false);
            return;
        }

        try
        {
            var (handle, error) = await Task.Run(() =>
                RustNative.VideoStreamOpen(filePath, startMs, width, height)).ConfigureAwait(false);

            if (handle == IntPtr.Zero)
            {
                await WriteErrorAsync(context, StatusCodes.Status415UnsupportedMediaType,
                    error ?? "The video stream could not be opened.").ConfigureAwait(false);
                return;
            }

            try
            {
                NoStore(context);
                context.Response.ContentType = "video/webm";
                context.Response.Headers.AcceptRanges = "none";
                context.Features.Get<IHttpResponseBodyFeature>()?.DisableBuffering();

                // The callback may fire while the decoder is blocked or before the stream task
                // starts; cancel is safe to repeat and wakes a blocked read. Disposing the
                // registration before the finally closes the handle keeps the callback from racing
                // the free.
                using var abort = context.RequestAborted.Register(() => RustNative.VideoStreamCancel(handle));

                await Task.Run(async () =>
                {
                    var buffer = new byte[ChunkBytes];

                    while (true)
                    {
                        var read = RustNative.VideoStreamRead(handle, buffer);
                        if (read == 0)
                            break;

                        if (read < 0)
                        {
                            if (!context.RequestAborted.IsCancellationRequested)
                                Log.Debug("Native video stream stopped with {Status}", read);
                            break;
                        }

                        await context.Response.Body.WriteAsync(buffer.AsMemory(0, read), context.RequestAborted)
                            .ConfigureAwait(false);
                        await context.Response.Body.FlushAsync(context.RequestAborted).ConfigureAwait(false);
                    }
                }).ConfigureAwait(false);
            }
            finally
            {
                RustNative.VideoStreamClose(handle);
            }
        }
        finally
        {
            Interlocked.Decrement(ref _sessions);
        }
    }

    /// <summary>Marks every response no-store and readable by the app's own scheme origin.</summary>
    private static void NoStore(HttpContext context)
    {
        context.Response.Headers.CacheControl = "no-store";
        context.Response.Headers.AccessControlAllowOrigin = "*";
    }

    private static async Task WriteErrorAsync(HttpContext context, int status, string message)
    {
        if (context.Response.HasStarted)
            return;

        context.Response.StatusCode = status;
        context.Response.ContentType = "text/plain; charset=utf-8";
        NoStore(context);
        await context.Response.WriteAsync(message, context.RequestAborted).ConfigureAwait(false);
    }
}
