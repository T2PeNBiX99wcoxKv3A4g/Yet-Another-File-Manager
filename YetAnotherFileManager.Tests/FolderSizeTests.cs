using Microsoft.Data.Sqlite;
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
        DirectoryWatcher.Instance.Watch([], "test");
        IndexFocus.Set(null);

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

    [Fact]
    public async Task An_aged_nested_cached_size_is_walked_to_the_bottom_again()
    {
        var child = Path.Combine(_root, "child");
        var grand = Path.Combine(child, "grand");
        var deep = Path.Combine(grand, "deep");
        Directory.CreateDirectory(deep);
        await File.WriteAllBytesAsync(Path.Combine(deep, "game.bin"), new byte[4096]);

        // The child's own index has a stale number for grand, with the timestamp grand still has.
        await FolderIndex.SetSizesAsync(child, Sizes(("grand", 999, Stamped(grand))));
        await MakeOldAsync(child, "grand");

        FolderMeasureService.Instance.Request(_root, ["child"], false);

        Assert.Equal(4096, await MeasuredAsync("child", 4096));
        Assert.Equal(4096, (await FolderIndex.CachedSizesAsync(child))["grand"].Size);
    }

    [Fact]
    public async Task A_marked_deep_change_is_walked_even_when_the_timestamps_match()
    {
        var child = Path.Combine(_root, "child");
        var grand = Path.Combine(child, "grand");
        var deep = Path.Combine(grand, "deep");
        Directory.CreateDirectory(deep);
        await File.WriteAllBytesAsync(Path.Combine(deep, "game.bin"), new byte[4096]);

        await FolderIndex.SetSizesAsync(child, Sizes(("grand", 999, Stamped(grand))));

        FolderMeasureService.Instance.MarkChanged(grand);
        FolderMeasureService.Instance.Request(_root, ["child"], false);

        Assert.Equal(4096, await MeasuredAsync("child", 4096));
        Assert.False(FolderMeasureService.Instance.WasChanged(child));
        Assert.False(FolderMeasureService.Instance.WasChanged(grand));
    }

    [Fact]
    public async Task A_listing_re_measures_an_aged_cached_size()
    {
        var child = Path.Combine(_root, "child");
        var grand = Path.Combine(child, "grand");
        var deep = Path.Combine(grand, "deep");
        Directory.CreateDirectory(deep);
        var file = Path.Combine(deep, "game.bin");
        await File.WriteAllBytesAsync(file, new byte[1024]);

        var childTime = Directory.GetLastWriteTimeUtc(child);
        var grandTime = Directory.GetLastWriteTimeUtc(grand);

        await FolderIndex.SetSizesAsync(_root, Sizes(("child", 1024, Stamped(child))));
        await MakeOldAsync(_root, "child");

        // A deep file grows; the folder timestamps never move, so only the age check can notice.
        await File.WriteAllBytesAsync(file, new byte[2048]);
        Directory.SetLastWriteTimeUtc(grand, grandTime);
        Directory.SetLastWriteTimeUtc(child, childTime);

        await FileSystemService.List(_root, true);

        Assert.Equal(2048, await MeasuredAsync("child", 2048));
    }

    [Fact]
    public async Task A_listing_re_measures_a_cached_size_without_a_timestamp()
    {
        var child = Path.Combine(_root, "child");
        Directory.CreateDirectory(child);
        await File.WriteAllBytesAsync(Path.Combine(child, "a.bin"), new byte[300]);

        await FolderIndex.SetSizesAsync(_root, Sizes(("child", 512, 0)));

        await FileSystemService.List(_root, true);

        Assert.Equal(300, await MeasuredAsync("child", 300));
    }

    /// <summary>The size announced for one child of the root, once it matches, or the last one seen.</summary>
    private async Task<long> MeasuredAsync(string child, long expected)
    {
        var size = long.MinValue;

        for (var attempt = 0; attempt < 200; attempt++)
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

    private static Dictionary<string, MeasuredValue> Sizes(params (string Name, long Bytes, long Stamp)[] values) =>
        values.ToDictionary(value => value.Name,
            value => new MeasuredValue(value.Bytes, value.Stamp), StringComparer.OrdinalIgnoreCase);

    private static async Task MakeOldAsync(string directory, string name)
    {
        await using var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = FolderIndex.PathFor(directory), Pooling = false }
                .ToString());
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = "UPDATE sizes SET computed_at = $old WHERE name = $name";
        command.Parameters.AddWithValue("$old", DateTimeOffset.UtcNow.AddDays(-400).ToUnixTimeMilliseconds());
        command.Parameters.AddWithValue("$name", name);
        await command.ExecuteNonQueryAsync();
    }
}
