using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Emptying the bin now unlinks each tree with the native walk, which spreads the work over
///     every core. The handling Explorer adds around a plain delete has to survive that: a read-only
///     file still goes, and a link is removed without walking into what it points at.
/// </summary>
public sealed class RecycleBinTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-recycle-tests", Guid.NewGuid().ToString("N"));

    public RecycleBinTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    /// <summary>Puts the folder in the bin and answers its entry, so a check can delete it.</summary>
    private static RecycleEntry? Recycle(string path)
    {
        Assert.True(RecycleBin.Send(path), "the tree has to reach the bin");

        return RecycleBin.List().FirstOrDefault(entry =>
            string.Equals(entry.OriginalPath, path, StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public void A_read_only_file_does_not_stop_the_delete()
    {
        var path = Path.Combine(_root, "read-only");
        Directory.CreateDirectory(path);

        var locked = Path.Combine(path, "read-only.txt");
        File.WriteAllText(locked, "content");
        File.SetAttributes(locked, FileAttributes.ReadOnly);

        for (var index = 0; index < 50; index++)
            File.WriteAllText(Path.Combine(path, $"file{index}.txt"), "content");

        var entry = Recycle(path);

        Assert.NotNull(entry);
        Assert.True(RecycleBin.Delete(entry.Id));

        Assert.False(Directory.Exists(entry.ContentPath));
        Assert.False(File.Exists(entry.Id));
    }

    [Fact]
    public void A_link_inside_the_tree_does_not_take_its_target()
    {
        var target = Path.Combine(_root, "target");
        Directory.CreateDirectory(target);
        File.WriteAllText(Path.Combine(target, "keep.txt"), "keep");

        var path = Path.Combine(_root, "with-link");
        Directory.CreateDirectory(path);
        File.WriteAllText(Path.Combine(path, "file.txt"), "content");

        try
        {
            Directory.CreateSymbolicLink(Path.Combine(path, "link"), target);
        }
        catch (Exception)
        {
            // Creating a link needs a privilege or developer mode; without one there is nothing to check.
            return;
        }

        var entry = Recycle(path);

        Assert.NotNull(entry);
        Assert.True(RecycleBin.Delete(entry.Id));

        Assert.False(Directory.Exists(entry.ContentPath));
        Assert.True(File.Exists(Path.Combine(target, "keep.txt")));
    }
}
