using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     A folder on screen has to pick up what something outside the app wrote into it. A program
///     that keeps writing into that folder must not push the refresh out with every write: the new
///     entry has to reach the listing within a moment, even while that file is still being written.
/// </summary>
public sealed class DirectoryWatchTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-watch-tests", Guid.NewGuid().ToString("N"));

    public DirectoryWatchTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        DirectoryWatcher.Instance.Watch([], "test");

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
        _ = await ListingSource.Instance.RefreshAsync(_root, false, CancellationToken.None);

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
}
