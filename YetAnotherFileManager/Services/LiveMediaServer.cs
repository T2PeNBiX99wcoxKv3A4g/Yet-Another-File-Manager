using System.Buffers;
using System.Buffers.Binary;
using System.Globalization;
using System.Net;
using System.Net.WebSockets;
using System.Security.Cryptography;
using System.Runtime.Versioning;
using System.Text;
using System.Text.Json;
using System.Threading.Channels;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Serilog;

namespace YetAnotherFileManager.Services;

/// <summary>
///     A loopback-only WebSocket server that streams decoded frames and PCM audio from
///     <see cref="NativeVideoSession" /> to the page's own player. It binds 127.0.0.1 on a random
///     port, is started lazily on the first <c>data/live</c> request, and only answers requests that
///     carry the per-run token in the path.
/// </summary>
[SupportedOSPlatform("windows")]
internal static class LiveMediaServer
{
    private const int MaxSessions = 2;

    private static readonly SemaphoreSlim StartGate = new(1, 1);
    private static WebApplication? _app;
    private static string? _baseUrl;
    private static string? _token;
    private static int _sessions;
    private static readonly Lock SessionGate = new();
    private static readonly HashSet<NativeVideoSession> ActiveSessions = [];

    /// <summary>Stops every active decoder while the window is in the background.</summary>
    private static void PauseSessions()
    {
        List<NativeVideoSession> sessions;

        lock (SessionGate)
            sessions = [.. ActiveSessions];

        foreach (var session in sessions)
            session.Pause();
    }

    private static void RegisterSession(NativeVideoSession session)
    {
        lock (SessionGate)
        {
            ActiveSessions.Add(session);

            if (!AppActivity.Instance.IsActive)
                session.Pause();
        }
    }

    private static void UnregisterSession(NativeVideoSession session)
    {
        lock (SessionGate)
            ActiveSessions.Remove(session);
    }

    /// <summary>Whether the loopback server has been started.</summary>
    public static bool Running => _app is not null;

    /// <summary>The <c>ws://127.0.0.1:port/token</c> base; starts the server the first time it is asked for.</summary>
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
        app.UseWebSockets();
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
        Volatile.Write(ref _baseUrl, $"ws://127.0.0.1:{port}/{token}");
        AppActivity.Instance.Changed += active =>
        {
            if (!active)
                PauseSessions();
        };
        Log.Information("Live video server listening on loopback port {Port}", port);
    }

    private static async Task HandleAsync(HttpContext context)
    {
        try
        {
            var token = Volatile.Read(ref _token);
            var path = context.Request.Path.Value ?? "";

            if (token is null || !path.Equals($"/{token}/video", StringComparison.Ordinal))
            {
                context.Response.StatusCode = StatusCodes.Status404NotFound;
                return;
            }

            if (!OperatingSystem.IsWindows() || !context.WebSockets.IsWebSocketRequest)
            {
                context.Response.StatusCode = StatusCodes.Status404NotFound;
                return;
            }

            var filePath = context.Request.Query["path"].ToString();
            if (filePath.Length == 0 || !File.Exists(filePath))
            {
                context.Response.StatusCode = StatusCodes.Status404NotFound;
                return;
            }

            if (Interlocked.Increment(ref _sessions) > MaxSessions)
            {
                Interlocked.Decrement(ref _sessions);
                context.Response.StatusCode = StatusCodes.Status429TooManyRequests;
                return;
            }

            try
            {
                var width = int.TryParse(context.Request.Query["width"], NumberStyles.Integer,
                    CultureInfo.InvariantCulture, out var parsedWidth) ? Math.Clamp(parsedWidth, 64, 640) : 640;
                var height = int.TryParse(context.Request.Query["height"], NumberStyles.Integer,
                    CultureInfo.InvariantCulture, out var parsedHeight) ? Math.Clamp(parsedHeight, 48, 640) : 360;

                using var socket = await context.WebSockets.AcceptWebSocketAsync();
                await RunSessionAsync(socket, filePath, width, height, context.RequestAborted);
            }
            finally
            {
                Interlocked.Decrement(ref _sessions);
            }
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "A live video request failed");
            if (!context.Response.HasStarted)
                context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        }
    }

    private static async Task RunSessionAsync(WebSocket socket, string path, int width, int height,
        CancellationToken token)
    {
        // The decoder delivers frames and audio from its own thread; a single ordered queue drained
        // by one writer task keeps every packet in order without blocking that decoder on the
        // socket's send. The writer owns a rented buffer until it has sent it.
        var queue = Channel.CreateUnbounded<Outgoing>(new UnboundedChannelOptions
        {
            SingleReader = true,
            AllowSynchronousContinuations = false
        });

        using var sendStop = CancellationTokenSource.CreateLinkedTokenSource(token);
        var writer = DrainAsync(socket, queue.Reader, sendStop.Token);
        NativeVideoSession? session = null;

        var buffer = new byte[4096];
        using var incoming = new MemoryStream();

        try
        {
            session = new NativeVideoSession(path, width, height,
                (duration, frameWidth, frameHeight, hasAudio) => SendText(queue.Writer,
                    string.Create(CultureInfo.InvariantCulture,
                        $"{{\"type\":\"ready\",\"duration\":{duration:0.###},\"width\":{frameWidth},\"height\":{frameHeight},\"hasAudio\":{(hasAudio ? "true" : "false")}}}")),
                (epoch, ptsMs, rgba, frameWidth, frameHeight) =>
                    SendFrame(queue.Writer, epoch, ptsMs, rgba, frameWidth, frameHeight),
                (epoch, ptsMs, pcm) => SendAudio(queue.Writer, epoch, ptsMs, pcm),
                epoch => SendText(queue.Writer,
                    string.Create(CultureInfo.InvariantCulture,
                        $"{{\"type\":\"end\",\"epoch\":{epoch}}}")),
                message => SendText(queue.Writer,
                    "{\"type\":\"error\",\"message\":\"" + JsonEncodedText.Encode(message).ToString() + "\"}"));

            RegisterSession(session);

            while (socket.State == WebSocketState.Open)
            {
                var result = await socket.ReceiveAsync(new ArraySegment<byte>(buffer), token);
                if (result.MessageType == WebSocketMessageType.Close)
                    break;

                incoming.Write(buffer, 0, result.Count);
                if (!result.EndOfMessage)
                    continue;

                var text = Encoding.UTF8.GetString(incoming.GetBuffer(), 0, (int)incoming.Length);
                incoming.SetLength(0);

                if (result.MessageType != WebSocketMessageType.Text)
                    continue;

                if (!HandleCommand(session!, text))
                    break;
            }
        }
        catch (Exception ex) when (ex is OperationCanceledException or WebSocketException or JsonException)
        {
            // The page closed the socket or the connection dropped; the decoder is stopped below.
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Live video session ended with an error");
        }
        finally
        {
            if (session is not null)
            {
                UnregisterSession(session);
                session.Dispose();
            }

            // Let the writer send what the decoder already handed over, in order, before closing.
            queue.Writer.TryComplete();

            try
            {
                await writer.WaitAsync(TimeSpan.FromSeconds(5), CancellationToken.None);
            }
            catch
            {
                // A stalled peer: cancel the pending send so the writer can finish and release buffers.
                sendStop.Cancel();

                try
                {
                    await writer;
                }
                catch
                {
                    // The writer only ends on cancellation here; the socket is closed below.
                }
            }

            try
            {
                if (socket.State is WebSocketState.Open or WebSocketState.CloseReceived)
                    await socket.CloseAsync(WebSocketCloseStatus.NormalClosure, "", CancellationToken.None);
            }
            catch
            {
                // The peer may already be gone.
            }
        }
    }

    private readonly record struct Outgoing(byte[] Buffer, int Length, WebSocketMessageType Type, bool Pooled);

    /// <summary>One writer sends every packet in the order it was queued.</summary>
    private static async Task DrainAsync(WebSocket socket, ChannelReader<Outgoing> reader, CancellationToken token)
    {
        await foreach (var message in reader.ReadAllAsync())
        {
            try
            {
                await socket.SendAsync(new ArraySegment<byte>(message.Buffer, 0, message.Length), message.Type,
                    true, token);
            }
            catch
            {
                // A closed socket is noticed by the receive loop, which disposes the decoder.
            }
            finally
            {
                if (message.Pooled)
                    ArrayPool<byte>.Shared.Return(message.Buffer);
            }
        }
    }

    /// <summary>Applies one command from the page; false means the session should end.</summary>
    private static bool HandleCommand(NativeVideoSession session, string text)
    {
        using var document = JsonDocument.Parse(text);
        var root = document.RootElement;
        if (root.ValueKind != JsonValueKind.Object)
            return true;

        if (!root.TryGetProperty("type", out var typeElement) || typeElement.ValueKind != JsonValueKind.String)
            return true;

        switch (typeElement.GetString())
        {
            case "play":
                session.Play();
                return true;
            case "pause":
                session.Pause();
                return true;
            case "seek":
                if (root.TryGetProperty("t", out var tElement) &&
                    tElement.ValueKind == JsonValueKind.Number &&
                    tElement.TryGetDouble(out var seconds))
                {
                    var epoch = root.TryGetProperty("epoch", out var epochElement) &&
                                epochElement.ValueKind == JsonValueKind.Number &&
                                epochElement.TryGetInt64(out var parsedEpoch)
                        ? parsedEpoch
                        : 0;
                    session.Seek(seconds, epoch);
                }

                return true;
            case "close":
                return false;
            default:
                return true;
        }
    }

    private static void SendText(ChannelWriter<Outgoing> output, string text)
    {
        var bytes = Encoding.UTF8.GetBytes(text);
        output.TryWrite(new Outgoing(bytes, bytes.Length, WebSocketMessageType.Text, false));
    }

    internal const int FrameHeaderBytes = 25;
    internal const int AudioHeaderBytes = 21;

    /// <summary>Writes kind=1, epoch, pts, width and height into a frame packet header.</summary>
    internal static void WriteFrameHeader(Span<byte> packet, long epoch, long ptsMs, int width, int height)
    {
        packet[0] = 1;
        BinaryPrimitives.WriteInt64LittleEndian(packet[1..], epoch);
        BinaryPrimitives.WriteInt64LittleEndian(packet[9..], ptsMs);
        BinaryPrimitives.WriteInt32LittleEndian(packet[17..], width);
        BinaryPrimitives.WriteInt32LittleEndian(packet[21..], height);
    }

    /// <summary>Writes kind=2, epoch, pts and PCM byte count into an audio packet header.</summary>
    internal static void WriteAudioHeader(Span<byte> packet, long epoch, long ptsMs, int length)
    {
        packet[0] = 2;
        BinaryPrimitives.WriteInt64LittleEndian(packet[1..], epoch);
        BinaryPrimitives.WriteInt64LittleEndian(packet[9..], ptsMs);
        BinaryPrimitives.WriteInt32LittleEndian(packet[17..], length);
    }

    private static void SendFrame(ChannelWriter<Outgoing> output, long epoch, long ptsMs, byte[] rgba,
        int width, int height)
    {
        var length = FrameHeaderBytes + rgba.Length;
        var packet = ArrayPool<byte>.Shared.Rent(length);

        try
        {
            WriteFrameHeader(packet, epoch, ptsMs, width, height);
            Buffer.BlockCopy(rgba, 0, packet, FrameHeaderBytes, rgba.Length);

            if (output.TryWrite(new Outgoing(packet, length, WebSocketMessageType.Binary, true)))
                return;
        }
        catch
        {
            // A callback must never unwind into the decoder thread.
        }

        // The queue is closed or could not take the packet, so the rented buffer goes back now.
        ArrayPool<byte>.Shared.Return(packet);
    }

    private static void SendAudio(ChannelWriter<Outgoing> output, long epoch, long ptsMs, byte[] pcm)
    {
        var length = AudioHeaderBytes + pcm.Length;
        var packet = ArrayPool<byte>.Shared.Rent(length);

        try
        {
            WriteAudioHeader(packet, epoch, ptsMs, pcm.Length);
            Buffer.BlockCopy(pcm, 0, packet, AudioHeaderBytes, pcm.Length);

            if (output.TryWrite(new Outgoing(packet, length, WebSocketMessageType.Binary, true)))
                return;
        }
        catch
        {
            // See SendFrame.
        }

        ArrayPool<byte>.Shared.Return(packet);
    }
}

