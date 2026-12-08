using Xunit;
using YetAnotherFileManager.Interop;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The native writers honour a stop instead of finishing an archive nobody wants. The caller
///     deletes the partial output; this checks the writer returns before it writes one.
/// </summary>
public sealed class ArchiveWriterCancellationTests : IDisposable
{
    private readonly string _root = Path.Combine(Path.GetTempPath(), $"yafm-zip-{Guid.NewGuid():N}");

    public ArchiveWriterCancellationTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        if (Directory.Exists(_root))
            Directory.Delete(_root, true);
    }

    [Fact]
    public void A_cancelled_native_zip_writer_stops()
    {
        var source = Path.Combine(_root, "input.txt");
        var output = Path.Combine(_root, "output.zip");
        File.WriteAllText(source, "content");

        using var cancellation = new CancellationTokenSource();
        cancellation.Cancel();

        Assert.Throws<OperationCanceledException>(() =>
            RustNative.Compress([source], output, cancellation.Token));
    }

    [Fact]
    public void A_cancelled_native_7z_writer_stops()
    {
        var source = Path.Combine(_root, "input.txt");
        var output = Path.Combine(_root, "output.7z");
        File.WriteAllText(source, "content");

        using var cancellation = new CancellationTokenSource();
        cancellation.Cancel();

        Assert.Throws<OperationCanceledException>(() =>
            RustNative.Compress7z([source], output, null, cancellation.Token));
    }
}
