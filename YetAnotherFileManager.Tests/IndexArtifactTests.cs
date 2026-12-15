using PhotinoNetUtils.Utils;
using Xunit;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The per-folder database is a file the app puts in someone else's folder, so it has to stay out
///     of what the folder is said to contain. A sync tool copying it between two machines produces
///     further files with the same origin, and those have to go too.
/// </summary>
public sealed class IndexArtifactTests : IDisposable
{
    private readonly string _directory = Path.Combine(
        Path.GetTempPath(), "yafm-artifact-tests", Guid.NewGuid().ToString("N"));

    public IndexArtifactTests() => Directory.CreateDirectory(_directory);

    public void Dispose()
    {
        foreach (var path in Directory.EnumerateFiles(_directory, "*", SearchOption.AllDirectories))
        {
            Try.Run(() => File.SetAttributes(path, FileAttributes.Normal));
            Try.Run(() => File.Delete(path));
        }

        Try.Run(() => Directory.Delete(_directory, true));
    }

    [Theory]
    [InlineData(".yafm-index.db")]
    [InlineData(".yafm-index.db-wal")]
    [InlineData(".yafm-index.db-shm")]
    [InlineData(".yafm-index.sync-conflict-20261207-080545-HCVOVWP.db")]
    public void The_database_and_its_copies_are_the_apps_own_files(string name)
    {
        Assert.True(FolderIndex.IsIndexFile(name));
    }

    [Fact]
    public void An_upper_case_index_name_is_only_the_apps_on_a_case_insensitive_filesystem()
    {
        Assert.Equal(OperatingSystem.IsWindows(), FolderIndex.IsIndexFile(".YAFM-INDEX.DB"));
    }

    [Theory]
    [InlineData("yafm-index.db")]
    [InlineData(".yafm-index-notes.txt")]
    [InlineData("index.db")]
    [InlineData("archive.zip")]
    public void A_users_file_that_merely_looks_similar_is_not(string name)
    {
        Assert.False(FolderIndex.IsIndexFile(name));
    }

    [Fact]
    public async Task Moving_the_index_elsewhere_takes_the_copies_with_it()
    {
        var database = Path.Combine(_directory, FolderIndex.FileName + "-wal");
        var copy = Path.Combine(_directory, ".yafm-index.sync-conflict-20261207-080545-HCVOVWP.db");
        var kept = Path.Combine(_directory, "archive.zip");

        await File.WriteAllTextAsync(database, "side file");
        await File.WriteAllTextAsync(copy, "a copy from another device");
        await File.WriteAllTextAsync(kept, "the user's file");

        await FolderIndex.DeleteFilesAsync(_directory);

        Assert.False(File.Exists(database));
        Assert.False(File.Exists(copy));
        Assert.True(File.Exists(kept));
    }
}
