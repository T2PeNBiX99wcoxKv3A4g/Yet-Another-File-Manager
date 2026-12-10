using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     A folder on screen has to pick up what something outside the app wrote into it. A program
///     that keeps writing into that folder must not push the refresh out with every write: the new
///     entry has to reach the listing within a moment, even while that file is still being written.
/// </summary>
[Collection("watcher")]
public sealed class DirectoryWatchTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-watch-tests", Guid.NewGuid().ToString("N"));

    public DirectoryWatchTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        DirectoryWatcher.Instance.Watch([], "test");
        DirectoryWatcher.Instance.Watch([], "app");
        DirectoryWatcher.Instance.Watch([], "focus");
        IndexFocus.Set(null);

        foreach (var path in Directory.EnumerateFiles(_root, "*", SearchOption.AllDirectories))
            Try.Run(() => File.Delete(path));

        Try.Run(() => Directory.Delete(_root, true));
    }

    [Fact]
    public async Task A_file_created_while_the_folder_is_busy_reaches_the_listing()
    {
        var busy = Path.Combine(_root, "busy.txt");
        var created = Path.Combine(_root, "created.txt");

        await File.WriteAllTextAsync(busy, "x");

        // The folder is on screen, and the pages read the walk this call keeps.
        DirectoryWatcher.Instance.Watch([_root], "test");
        _ = await ListingSource.Instance.RefreshAsync(_root, false, false, CancellationToken.None);

        var warm = await ListingSource.Instance.PayloadAsync(_root, CancellationToken.None);
        Assert.DoesNotContain(warm.Entries, entry => entry.Name == "created.txt");

        // Something outside the app writes into the folder faster than the watcher's own gap, which
        // is what used to keep the notification from ever being sent.
        using var writer = new Timer(_ => Try.Run(() => File.AppendAllText(busy, ".")), null, 0, 60);

        await Task.Delay(300);
        await File.WriteAllTextAsync(created, "x");

        var found = false;

        for (var attempt = 0; attempt < 60 && !found; attempt++)
        {
            var payload = await ListingSource.Instance.PayloadAsync(_root, CancellationToken.None);
            found = payload.Entries.Any(entry => entry.Name == "created.txt");

            if (!found)
                await Task.Delay(100);
        }

        Assert.True(found, "The new file never reached the listing while the folder was being written to.");
    }

    [Fact]
    public async Task A_refresh_right_after_a_walk_waits_for_the_pace_and_still_sees_the_change()
    {
        File.WriteAllBytes(Path.Combine(_root, "first.bin"), new byte[8]);

        var first = await ListingSource.Instance.RefreshAsync(_root, false, false, CancellationToken.None);
        Assert.Contains(first.Entries, entry => entry.Name == "first.bin");

        // Something changes right after the walk. The next read waits for the pace that walk earned
        // instead of reading the same folder again at once, and still answers from the disk.
        File.WriteAllBytes(Path.Combine(_root, "second.bin"), new byte[8]);

        var started = Environment.TickCount64;
        var second = await ListingSource.Instance.RefreshAsync(_root, false, true, CancellationToken.None);

        Assert.True(Environment.TickCount64 - started >= 150,
            "The second read did not wait for the pace of the first.");
        Assert.Contains(second.Entries, entry => entry.Name == "second.bin");
    }

    [Fact]
    public void A_row_is_reported_with_the_numbers_the_file_has()
    {
        var file = Path.Combine(_root, "row.bin");
        File.WriteAllBytes(file, new byte[1234]);

        var stat = DirectoryWatcher.Stat(file);

        Assert.NotNull(stat);
        Assert.Equal(file, stat!.Path);
        Assert.False(stat.IsDirectory);
        Assert.Equal(1234, stat.Size);
        Assert.True(stat.Modified > 0);
        Assert.True(stat.Created > 0);
    }

    [Fact]
    public void The_audit_checks_the_folder_on_screen_and_the_rest_in_turn()
    {
        var folders = Enumerable.Range(0, 10).Select(index => Path.Combine(_root, $"f{index}")).ToList();
        var screen = folders[7];

        IndexFocus.Set(screen);

        HashSet<string> checkedFolders = new(StringComparer.OrdinalIgnoreCase);
        var everyRound = true;

        // Four rounds of four folders cover all ten, the one on screen in each of them.
        for (var round = 0; round < 4; round++)
        {
            var paths = DirectoryWatcher.Instance.AuditRound(folders);

            Assert.Equal(4, paths.Count);
            everyRound &= paths.Contains(screen, StringComparer.OrdinalIgnoreCase);
            checkedFolders.UnionWith(paths);
        }

        Assert.True(everyRound, "The folder on screen was left out of an audit round.");
        Assert.Equal(folders.Count, checkedFolders.Count);
    }

    [Fact]
    public async Task A_deleted_file_leaves_the_listing()
    {
        var keep = Path.Combine(_root, "keep.txt");
        var gone = Path.Combine(_root, "gone.txt");

        await File.WriteAllTextAsync(keep, "x");
        await File.WriteAllTextAsync(gone, "x");

        DirectoryWatcher.Instance.Watch([_root], "test");
        var first = await ListingSource.Instance.RefreshAsync(_root, false, false, CancellationToken.None);
        Assert.Contains(first.Entries, entry => entry.Name == "gone.txt");

        Assert.NotNull(await ListingSource.Instance.PayloadAsync(_root, CancellationToken.None));

        File.Delete(gone);

        var removed = false;

        for (var attempt = 0; attempt < 60 && !removed; attempt++)
        {
            var payload = await ListingSource.Instance.PayloadAsync(_root, CancellationToken.None);
            removed = payload.Entries.All(entry => entry.Name != "gone.txt");

            if (!removed)
                await Task.Delay(100);
        }

        Assert.True(removed, "The deleted file stayed in the listing.");
    }

    /// <summary>
    ///     The list the interface pushes for its tabs is a snapshot it has no way to check, so a
    ///     folder can drop out of it while its tab is still on screen. The folder the window says it
    ///     shows is watched on its own account, which is what keeps an external delete visible.
    /// </summary>
    [Fact]
    public async Task A_folder_the_tab_list_drops_stays_watched()
    {
        var shown = Path.Combine(_root, "shown");
        var other = Path.Combine(_root, "other");

        Directory.CreateDirectory(shown);
        Directory.CreateDirectory(other);

        var gone = Path.Combine(shown, "gone.txt");
        await File.WriteAllTextAsync(gone, "x");

        DirectoryWatcher.Instance.Watch([shown, other], "app");
        DirectoryWatcher.Instance.Watch([shown], "focus");

        // The tab list moves on without naming the folder the window is still showing.
        DirectoryWatcher.Instance.Watch([other], "app");

        await ListingSource.Instance.RefreshAsync(shown, false, false, CancellationToken.None);

        File.Delete(gone);

        var removed = false;

        for (var attempt = 0; attempt < 60 && !removed; attempt++)
        {
            var payload = await ListingSource.Instance.PayloadAsync(shown, CancellationToken.None);
            removed = payload.Entries.All(entry => entry.Name != "gone.txt");

            if (!removed)
                await Task.Delay(100);
        }

        Assert.True(removed, "The folder on screen was dropped by the tab list and never watched again.");
    }
}
