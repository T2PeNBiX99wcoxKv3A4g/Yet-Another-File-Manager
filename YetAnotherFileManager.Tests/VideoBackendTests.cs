using System.Net;
using System.Text.Json;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The FFmpeg video backend as the app calls it: probe and poster through the Rust helper, plus
///     the loopback HTTP stream the web view plays. The fixtures live beside the native crate that
///     produces them, so both the Rust and .NET suites verify the same containers.
/// </summary>
public sealed class VideoBackendTests : IDisposable
{
    private static readonly byte[] PngSignature = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];
    private static readonly byte[] EbmlHeader = [0x1A, 0x45, 0xDF, 0xA3];

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-video-tests", Guid.NewGuid().ToString("N"));

    public VideoBackendTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Directory.Delete(_root, true);

    /// <summary>The shared fixtures, located by walking up from the test binaries to the repository.</summary>
    private static string Fixture(string name)
    {
        for (var directory = new DirectoryInfo(AppContext.BaseDirectory); directory is not null;
             directory = directory.Parent)
        {
            var candidate = Path.Combine(directory.FullName, "YetAnotherFileManager", "Native", "yafm-video",
                "tests", "fixtures", name);

            if (File.Exists(candidate))
                return candidate;
        }

        throw new FileNotFoundException($"The video fixture {name} was not found above {AppContext.BaseDirectory}.");
    }

    [Fact]
    public void Probe_and_thumbnail_describe_the_native_video()
    {
        var clip = Fixture("sample.mp4");
        var probe = RustNative.VideoProbe(clip);

        Assert.NotNull(probe);
        using var info = JsonDocument.Parse(probe!);
        var root = info.RootElement;
        Assert.True(root.GetProperty("durationMs").GetUInt64() > 0);
        Assert.Equal(160, root.GetProperty("width").GetInt32());
        Assert.Equal(96, root.GetProperty("height").GetInt32());
        Assert.True(root.GetProperty("hasVideo").GetBoolean());
        Assert.True(root.GetProperty("hasAudio").GetBoolean());
        Assert.Equal("h264", root.GetProperty("videoCodec").GetString());
        Assert.Equal("aac", root.GetProperty("audioCodec").GetString());

        var thumbnail = RustNative.VideoThumbnail(clip, 128);
        Assert.NotNull(thumbnail);
        Assert.True(thumbnail!.AsSpan().StartsWith(PngSignature));

        var audioOnly = RustNative.VideoProbe(Fixture("audio_only.m4a"));
        Assert.NotNull(audioOnly);
        using var audioInfo = JsonDocument.Parse(audioOnly!);
        Assert.False(audioInfo.RootElement.GetProperty("hasVideo").GetBoolean());
        Assert.True(audioInfo.RootElement.GetProperty("hasAudio").GetBoolean());
        Assert.Null(RustNative.VideoThumbnail(Fixture("audio_only.m4a"), 128));

        var missing = Path.Combine(_root, "missing.mp4");
        Assert.Null(RustNative.VideoProbe(missing));
        Assert.Null(RustNative.VideoThumbnail(missing, 128));
    }

    [Fact]
    public void Stream_reads_webm_and_cancels_cleanly()
    {
        var clip = Fixture("sample.mkv");
        var (handle, error) = RustNative.VideoStreamOpen(clip, 0, 320, 180);
        Assert.Null(error);
        Assert.NotEqual(IntPtr.Zero, handle);

        try
        {
            using var output = new MemoryStream();
            var buffer = new byte[64 * 1024];

            while (true)
            {
                var read = RustNative.VideoStreamRead(handle, buffer);
                Assert.True(read >= 0, $"stream read failed with {read}");
                if (read == 0)
                    break;

                output.Write(buffer, 0, read);
            }

            Assert.True(output.Length > 4);
            Assert.True(output.ToArray().AsSpan().StartsWith(EbmlHeader));
        }
        finally
        {
            RustNative.VideoStreamClose(handle);
        }

        var (cancelled, _) = RustNative.VideoStreamOpen(clip, 0, 160, 96);
        Assert.NotEqual(IntPtr.Zero, cancelled);

        try
        {
            RustNative.VideoStreamCancel(cancelled);
            Assert.True(RustNative.VideoStreamRead(cancelled, new byte[1024]) <= 0);
        }
        finally
        {
            RustNative.VideoStreamClose(cancelled);
        }

        var (pastEnd, pastEndError) = RustNative.VideoStreamOpen(clip, 60_000, 160, 96);
        Assert.Equal(IntPtr.Zero, pastEnd);
        Assert.False(string.IsNullOrEmpty(pastEndError));
    }

    [Fact]
    public async Task Loopback_http_serves_probe_and_webm_stream()
    {
        RustNative.Initialize();
        var baseUrl = await LiveMediaServer.EnsureStartedAsync();
        using var client = new HttpClient { BaseAddress = new Uri(baseUrl.TrimEnd('/') + "/") };
        var clip = Fixture("sample.mp4");
        var encoded = Uri.EscapeDataString(clip);

        using (var infoResponse = await client.GetAsync($"info?path={encoded}"))
        {
            Assert.Equal(HttpStatusCode.OK, infoResponse.StatusCode);
            Assert.Equal("application/json", infoResponse.Content.Headers.ContentType?.MediaType);
            using var info = JsonDocument.Parse(await infoResponse.Content.ReadAsStringAsync());
            Assert.Equal("h264", info.RootElement.GetProperty("videoCodec").GetString());
            Assert.True(info.RootElement.GetProperty("durationMs").GetUInt64() > 0);
        }

        using (var missingResponse = await client.GetAsync("info"))
            Assert.Equal(HttpStatusCode.BadRequest, missingResponse.StatusCode);

        using (var missingStream = await client.GetAsync($"video?path={Uri.EscapeDataString(Path.Combine(_root, "gone.mp4"))}"))
            Assert.Equal(HttpStatusCode.NotFound, missingStream.StatusCode);

        using (var videoResponse = await client.GetAsync($"video?path={encoded}&start=500&w=320&h=180",
                   HttpCompletionOption.ResponseHeadersRead))
        {
            Assert.Equal(HttpStatusCode.OK, videoResponse.StatusCode);
            Assert.Equal("video/webm", videoResponse.Content.Headers.ContentType?.MediaType);

            await using var stream = await videoResponse.Content.ReadAsStreamAsync();
            var buffer = new byte[64 * 1024];
            var total = 0;

            while (total < buffer.Length)
            {
                var read = await stream.ReadAsync(buffer.AsMemory(total));
                if (read == 0)
                    break;

                total += read;
            }

            Assert.True(total >= 4);
            Assert.True(buffer.AsSpan(0, 4).SequenceEqual(EbmlHeader));
        }
    }
}
