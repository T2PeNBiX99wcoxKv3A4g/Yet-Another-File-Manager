using Xunit;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The marks that make a row locked while an operation changes it. Every test runs against a
///     temporary tree, so nothing the machine really holds is touched.
/// </summary>
public sealed class BusyPathsTests : IDisposable
{
    private readonly string _root = Path.Combine(Path.GetTempPath(), $"yafm-busy-{Guid.NewGuid():N}");

    public BusyPathsTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        if (Directory.Exists(_root))
            Directory.Delete(_root, true);
    }

    [Fact]
    public void A_marked_folder_locks_everything_below_it()
    {
        var folder = Path.Combine(_root, "folder");
        var child = Path.Combine(folder, "child.txt");
        var sibling = Path.Combine(_root, "sibling.txt");

        Directory.CreateDirectory(folder);

        using (BusyPaths.Mark([folder], BusyPaths.Recycle))
        {
            Assert.True(BusyPaths.IsBusy(folder));
            Assert.True(BusyPaths.IsBusy(child));
            Assert.False(BusyPaths.IsBusy(sibling));
            Assert.Equal(BusyPaths.Recycle, Assert.Single(BusyPaths.Snapshot()).Kind);
        }

        Assert.False(BusyPaths.IsBusy(folder));
        Assert.False(BusyPaths.IsBusy(child));
        Assert.Empty(BusyPaths.Snapshot());
    }

    [Fact]
    public void An_in_place_extraction_mark_uses_its_own_kind()
    {
        var archive = Path.Combine(_root, "archive.zip");

        using (BusyPaths.Mark([archive], BusyPaths.Extract))
        {
            Assert.True(BusyPaths.IsBusy(archive));
            Assert.Equal(BusyPaths.Extract, Assert.Single(BusyPaths.Snapshot()).Kind);
        }

        Assert.False(BusyPaths.IsBusy(archive));
    }

    [Fact]
    public void Overlapping_marks_keep_the_path_busy_until_the_last_one_ends()
    {
        var file = Path.Combine(_root, "file.txt");
        File.WriteAllText(file, "x");

        var first = BusyPaths.Mark([file], BusyPaths.Delete);
        var second = BusyPaths.Mark([file], BusyPaths.Recycle);

        Assert.True(BusyPaths.IsBusy(file));

        first.Dispose();
        Assert.True(BusyPaths.IsBusy(file));

        second.Dispose();
        Assert.False(BusyPaths.IsBusy(file));
    }

    [Fact]
    public async Task A_busy_entry_cannot_start_a_delete()
    {
        var file = Path.Combine(_root, "busy.txt");
        await File.WriteAllTextAsync(file, "x");

        using var mark = BusyPaths.Mark([file], BusyPaths.Recycle);
        var result = await FileOperations.DeleteAsync([file], true);

        Assert.False(result.Ok);
        Assert.False(string.IsNullOrEmpty(result.Error));
        Assert.True(File.Exists(file));
    }

    [Fact]
    public async Task A_cancelled_delete_reports_itself_and_leaves_the_file()
    {
        var file = Path.Combine(_root, "kept.txt");
        await File.WriteAllTextAsync(file, "x");

        using var cancellation = new CancellationTokenSource();
        cancellation.Cancel();

        var result = await FileOperations.DeleteAsync([file], true, false, cancellation.Token);

        Assert.True(result.Cancelled);
        Assert.False(result.Ok);
        Assert.True(File.Exists(file));
    }
}
