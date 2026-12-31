using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The central database stores child counts for folders that keep their index away from the
///     folder itself. The singleton reads its path when it starts, so this test points the process
///     at a disposable profile before any other test touches the central index.
/// </summary>
[Collection("watcher")]
public sealed class CentralIndexTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-central-tests", Guid.NewGuid().ToString("N"));
    private readonly string? _previousProfile = Environment.GetEnvironmentVariable(Constants.ProfileEnvironmentVariable);

    public CentralIndexTests()
    {
        Directory.CreateDirectory(_root);
        Environment.SetEnvironmentVariable(Constants.ProfileEnvironmentVariable, _root);
    }

    public void Dispose()
    {
        Environment.SetEnvironmentVariable(Constants.ProfileEnvironmentVariable, _previousProfile);
        Try.Run(() => Directory.Delete(_root, true));
    }

    [Fact]
    public async Task Counts_are_stored_read_and_renamed_in_the_central_database()
    {
        var directory = Path.Combine(_root, "folder");
        Directory.CreateDirectory(directory);
        var counts = new Dictionary<string, long>(PathComparer())
        {
            ["child"] = 3,
            ["other"] = 7
        };

        Assert.True(await CentralIndex.Instance.SetCountsAsync(directory, counts));

        var metadata = await CentralIndex.Instance.ReadMetadataAsync(directory, 0);
        Assert.Equal(3, metadata.Counts["child"]);
        Assert.Equal(7, metadata.Counts["other"]);
        var stored = await CentralIndex.Instance.CountsAsync(directory);
        Assert.Equal(3, stored["child"]);
        Assert.Equal(7, stored["other"]);

        Assert.True(await CentralIndex.Instance.RenameAsync(directory, "child", "renamed"));

        var renamed = await CentralIndex.Instance.ReadMetadataAsync(directory, 0);
        Assert.Equal(7, renamed.Counts["other"]);
        Assert.Equal(3, renamed.Counts["renamed"]);
        Assert.DoesNotContain("child", renamed.Counts.Keys);
    }

    [Fact]
    public async Task Blacklisted_folders_keep_their_counts_in_the_central_database()
    {
        var directory = Path.Combine(_root, "uv", "cache", "child");
        Directory.CreateDirectory(directory);

        Assert.True(await DirectoryIndex.SetCountsAsync(directory,
            new Dictionary<string, long>(PathComparer()) { ["entry"] = 4 }));

        var metadata = await DirectoryIndex.ReadMetadataAsync(directory);
        Assert.Equal(4, metadata.Counts["entry"]);
        Assert.False(File.Exists(FolderIndex.PathFor(directory)));
    }

    private static StringComparer PathComparer() =>
        OperatingSystem.IsWindows() ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal;
}
