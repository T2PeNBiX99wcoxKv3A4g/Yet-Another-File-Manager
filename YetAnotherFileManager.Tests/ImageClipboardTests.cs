using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class ImageClipboardTests : IDisposable
{
    private static readonly byte[] PngSignature = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-image-copy-tests", Guid.NewGuid().ToString("N"));

    public ImageClipboardTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Directory.Delete(_root, true);

    [Fact]
    public async Task Native_copy_encoder_returns_png_for_a_picture()
    {
        var svg = Path.Combine(_root, "sample.svg");
        await File.WriteAllTextAsync(svg,
            """<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="#3366cc"/></svg>""");

        var png = RustNative.ImagePng(svg);

        Assert.NotNull(png);
        Assert.True(png!.AsSpan().StartsWith(PngSignature));
    }

    [Fact]
    public async Task Copying_a_missing_or_unreadable_picture_reports_failure()
    {
        var missing = Path.Combine(_root, "missing.png");
        Assert.Null(RustNative.ImagePng(missing));
        Assert.False(await ClipboardService.WriteImageAsync(missing));

        var broken = Path.Combine(_root, "broken.png");
        await File.WriteAllTextAsync(broken, "not a picture");
        Assert.Null(RustNative.ImagePng(broken));
        Assert.False(await ClipboardService.WriteImageAsync(broken));
    }
}
