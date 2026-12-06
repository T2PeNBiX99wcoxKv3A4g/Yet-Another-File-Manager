using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Folder sizes are walked in the background and kept in the index. These tests drive a real
///     tree on disk through the same service a listing uses: a deep file has to count, an emptied
///     folder has to drop to zero, and a folder that changed has to be noticed without walking it.
/// </summary>
[Collection("watcher")]
public sealed class FolderSizeTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-size-tests", Guid.NewGuid().ToString("N"));

    public FolderSizeTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        foreach (var path in Directory.EnumerateFiles(_root, "*", SearchOption.AllDirectories))
        {
            Try.Run(() => File.SetAttributes(path, FileAttributes.Normal));
            Try.Run(() => File.Delete(path));
        }

        Try.Run(() => Directory.Delete(_root, true));
    }

    [Fact]
    public async Task A_file_deep_in_the_tree_is_part_of_the_size()
    {
        var deep = Path.Combine(_root, "child", "grand", "great");
        Directory.CreateDirectory(deep);
        await File.WriteAllBytesAsync(Path.Combine(deep, "game.bin"), new byte[4096]);

        FolderMeasureService.Instance.Request(_root, ["child"], false);

        Assert.Equal(4096, await MeasuredAsync("child", 4096));
    }

    [Fact]
    public async Task A_folder_that_lost_its_files_drops_to_zero()
    {
        var grand = Path.Combine(_root, "child", "grand");
        var file = Path.Combine(grand, "save.bin");
        Directory.CreateDirectory(grand);
        await File.WriteAllBytesAsync(file, new byte[2048]);

        FolderMeasureService.Instance.Request(_root, ["child"], false);
        Assert.Equal(2048, await MeasuredAsync("child", 2048));

        File.Delete(file);
        Directory.SetLastWriteTimeUtc(grand, DateTime.UtcNow.AddSeconds(1));

        FolderMeasureService.Instance.Request(_root, ["child"], false);
        Assert.Equal(0, await MeasuredAsync("child", 0));
    }

    [Fact]
    public void A_child_whose_timestamp_moved_is_marked_without_a_walk()
    {
        var child = Path.Combine(_root, "child");
        Directory.CreateDirectory(child);

        var cached = new Dictionary<string, (long Size, long Stamp, long ComputedAt)>
        {
            ["child"] = (1024, Stamped(child), 0)
        };

        Assert.Empty(FolderMeasureService.Instance.Audit(_root, cached, 0));

        // A new entry changes the folder's own timestamp without changing anything above it.
        File.WriteAllBytes(Path.Combine(child, "new.bin"), new byte[16]);
        Directory.SetLastWriteTimeUtc(child, DateTime.UtcNow.AddSeconds(1));

        Assert.Equal(["child"], FolderMeasureService.Instance.Audit(_root, cached, 0));
        Assert.True(FolderMeasureService.Instance.WasChanged(child));
    }

    /// <summary>The size announced for one child of the root, once it matches, or the last one seen.</summary>
    private async Task<long> MeasuredAsync(string child, long expected)
    {
        var size = long.MinValue;

        for (var attempt = 0; attempt < 100; attempt++)
        {
            size = FolderMeasureService.Instance.Latest(_root).Sizes.GetValueOrDefault(child, long.MinValue);

            if (size == expected)
                return size;

            await Task.Delay(50);
        }

        return size;
    }

    private static long Stamped(string path) =>
        new DateTimeOffset(Directory.GetLastWriteTimeUtc(path)).ToUnixTimeMilliseconds();
}
