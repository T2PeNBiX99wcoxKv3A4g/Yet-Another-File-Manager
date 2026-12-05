using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     A copy and a move differ in what they keep: Explorer gives the new file the moment it was
///     copied as its creation time and keeps the source's write time, which is what a file manager
///     that shows both columns has to reproduce. These tests drive a real copy through the service
///     the paste command uses.
/// </summary>
public sealed class FileTransferTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-transfer-tests", Guid.NewGuid().ToString("N"));

    public FileTransferTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    [Fact]
    public async Task A_copy_keeps_the_write_time_and_takes_a_new_creation_time()
    {
        // Creation time is read-only on Linux, so there is nothing there for the copy to avoid.
        if (!OperatingSystem.IsWindows()) return;

        var source = Path.Combine(_root, "tool.exe");
        var target = Path.Combine(_root, "copies");
        Directory.CreateDirectory(target);
        await File.WriteAllBytesAsync(source, new byte[4096]);

        var written = new DateTime(2021, 2, 3, 4, 5, 6, DateTimeKind.Utc);
        var created = new DateTime(2020, 1, 2, 3, 4, 5, DateTimeKind.Utc);
        File.SetLastWriteTimeUtc(source, written);
        File.SetCreationTimeUtc(source, created);

        var before = DateTime.UtcNow.AddMinutes(-1);
        var result = await FileTransfer.RunAsync([source], target, false);

        Assert.True(result.Ok, result.Error);

        var copy = new FileInfo(Path.Combine(target, "tool.exe"));

        Assert.True(copy.Exists);
        Assert.Equal(written, copy.LastWriteTimeUtc);
        Assert.True(copy.CreationTimeUtc >= before,
            $"The copy kept the source's creation time ({copy.CreationTimeUtc:o}).");
    }
}
