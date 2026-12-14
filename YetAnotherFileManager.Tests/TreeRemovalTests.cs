using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Every delete in the app now ends in the same call, so its answer has to be honest: a tree it
///     could not finish must come back as not removed, and a path that was already gone must not look
///     like a failure.
/// </summary>
public sealed class TreeRemovalTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-removal-tests", Guid.NewGuid().ToString("N"));

    public TreeRemovalTests() => Directory.CreateDirectory(_root);

    public void Dispose() => TryRun(() => Directory.Delete(_root, true));

    [Fact]
    public void A_read_only_file_does_not_stop_the_tree()
    {
        var tree = Path.Combine(_root, "read-only");
        Directory.CreateDirectory(Path.Combine(tree, "nested"));

        var locked = Path.Combine(tree, "nested", "read-only.txt");
        File.WriteAllText(locked, "content");
        File.SetAttributes(locked, FileAttributes.ReadOnly);

        File.WriteAllText(Path.Combine(tree, "plain.txt"), "content");

        Assert.True(TreeRemoval.Run(tree));
        Assert.False(Directory.Exists(tree));
    }

    [Fact]
    public void A_path_that_is_already_gone_counts_as_removed()
    {
        Assert.True(TreeRemoval.Run(Path.Combine(_root, "never-there")));
    }

    [Fact]
    public void A_known_small_tree_is_deleted_without_the_parallel_walk()
    {
        var tree = Path.Combine(_root, "small");
        Directory.CreateDirectory(Path.Combine(tree, "nested"));
        File.WriteAllText(Path.Combine(tree, "a.txt"), "a");
        File.WriteAllText(Path.Combine(tree, "nested", "b.txt"), "b");

        Assert.True(TreeRemoval.Run(tree, files: 2));
        Assert.False(Directory.Exists(tree));
    }

    [Fact]
    public void A_file_goes_without_the_parallel_walk()
    {
        var file = Path.Combine(_root, "single.txt");
        File.WriteAllText(file, "content");

        Assert.True(TreeRemoval.Run(file));
        Assert.False(File.Exists(file));
    }

    [Fact]
    public void A_file_another_process_holds_is_reported_as_left()
    {
        if (!OperatingSystem.IsWindows()) return;

        var tree = Path.Combine(_root, "held");
        Directory.CreateDirectory(tree);

        var held = Path.Combine(tree, "held.txt");
        File.WriteAllText(held, "content");
        File.WriteAllText(Path.Combine(tree, "free.txt"), "content");

        using (File.Open(held, FileMode.Open, FileAccess.ReadWrite, FileShare.None))
        {
            Assert.False(TreeRemoval.Run(tree));
        }

        Assert.True(File.Exists(held));
        Assert.False(File.Exists(Path.Combine(tree, "free.txt")));
    }

    private static void TryRun(Action action)
    {
        try
        {
            action();
        }
        catch
        {
            // Cleanup of a test folder is not worth failing over.
        }
    }
}
