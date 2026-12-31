using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The central database stores the same per-directory data as a folder index. The singleton reads
///     its path when it starts, so this test points the process at a disposable profile before any
///     other test touches the central index.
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
    public async Task Tags_meta_and_tag_colors_round_trip_and_follow_renames()
    {
        var directory = Path.Combine(_root, "details");
        Directory.CreateDirectory(directory);
        var colors = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            ["tag-a"] = "#ff0000",
            ["tag-b"] = "#00ff00"
        };

        Assert.True(await CentralIndex.Instance.SetTagsAsync(directory, "photo.png", ["tag-a", "tag-b"]));
        Assert.True(await CentralIndex.Instance.SetMetaAsync(directory, "rating:photo.png", "5"));
        Assert.True(await CentralIndex.Instance.SetMetaAsync(directory, "comment:photo.png", "keep"));
        Assert.True(await CentralIndex.Instance.SaveTagColorsAsync(directory, colors));

        var metadata = await CentralIndex.Instance.ReadMetadataAsync(directory, 0);
        Assert.Equal(["tag-a", "tag-b"], metadata.Tags["photo.png"]);
        Assert.Equal("#ff0000", metadata.TagColors["tag-a"]);
        Assert.Equal(["tag-a", "tag-b"], (await CentralIndex.Instance.TagsAsync(directory))["photo.png"]);
        Assert.Equal("#00ff00", (await CentralIndex.Instance.TagColorsAsync(directory))["tag-b"]);
        Assert.Equal("5", await CentralIndex.Instance.MetaAsync(directory, "rating:photo.png"));
        Assert.Equal("keep", await CentralIndex.Instance.MetaAsync(directory, "comment:photo.png"));

        Assert.True(await CentralIndex.Instance.RenameAsync(directory, "photo.png", "renamed.png"));

        var renamed = await CentralIndex.Instance.ReadMetadataAsync(directory, 0);
        Assert.Equal(["tag-a", "tag-b"], renamed.Tags["renamed.png"]);
        Assert.DoesNotContain("photo.png", renamed.Tags.Keys);
        Assert.Equal("5", await CentralIndex.Instance.MetaAsync(directory, "rating:renamed.png"));
        Assert.Equal("keep", await CentralIndex.Instance.MetaAsync(directory, "comment:renamed.png"));
        Assert.Equal("", await CentralIndex.Instance.MetaAsync(directory, "rating:photo.png"));

        Assert.True(await CentralIndex.Instance.SetTagsAsync(directory, "other.png", ["old-tag"]));
        Assert.True(await CentralIndex.Instance.RenameTagAsync(directory, "old-tag", "new-tag"));
        Assert.Equal(["new-tag"], (await CentralIndex.Instance.TagsAsync(directory))["other.png"]);

        Assert.True(await CentralIndex.Instance.RemoveTagAsync(directory, "tag-a"));
        Assert.Equal(["tag-b"], (await CentralIndex.Instance.TagsAsync(directory))["renamed.png"]);
        Assert.Equal("#00ff00", (await CentralIndex.Instance.TagColorsAsync(directory))["tag-b"]);
        Assert.DoesNotContain("tag-a", (await CentralIndex.Instance.TagColorsAsync(directory)).Keys);
    }

    [Fact]
    public async Task Blacklisted_folders_route_directory_data_to_the_central_database()
    {
        var directory = Path.Combine(_root, "uv", "cache", "child");
        Directory.CreateDirectory(directory);

        Assert.True(await DirectoryIndex.SetCountsAsync(directory,
            new Dictionary<string, long>(PathComparer()) { ["entry"] = 4 }));
        Assert.True(await DirectoryIndex.SetTagsAsync(directory, "entry", ["tag-id"]));
        Assert.True(await DirectoryIndex.SetMetaAsync(directory, "rating:entry", "3"));
        Assert.True(await DirectoryIndex.SaveTagColorsAsync(directory,
            new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) { ["tag-id"] = "#123456" }));

        var metadata = await DirectoryIndex.ReadMetadataAsync(directory);
        Assert.Equal(4, metadata.Counts["entry"]);
        Assert.Equal(["tag-id"], metadata.Tags["entry"]);
        Assert.Equal("#123456", metadata.TagColors["tag-id"]);
        Assert.Equal(4, (await DirectoryIndex.CountsAsync(directory))["entry"]);
        Assert.Equal(["tag-id"], (await DirectoryIndex.TagsAsync(directory))["entry"]);
        Assert.Equal("#123456", (await DirectoryIndex.TagColorsAsync(directory))["tag-id"]);
        Assert.Equal("3", await DirectoryIndex.MetaAsync(directory, "rating:entry"));
        Assert.False(File.Exists(FolderIndex.PathFor(directory)));

        Assert.True(await DirectoryIndex.SetMetaAsync(directory, "rating:entry", ""));
        Assert.Equal("", await DirectoryIndex.MetaAsync(directory, "rating:entry"));

        await FolderIndex.SaveListingAsync(directory, []);
        var merged = await DirectoryIndex.ReadMetadataAsync(directory);
        Assert.Equal(["tag-id"], merged.Tags["entry"]);
        Assert.Equal("#123456", merged.TagColors["tag-id"]);
        Assert.Equal(4, merged.Counts["entry"]);
    }

    [Fact]
    public async Task Saving_a_listing_prunes_stale_sizes_and_counts()
    {
        var directory = Path.Combine(_root, "prune");
        Directory.CreateDirectory(directory);
        var comparer = PathComparer();

        await CentralIndex.Instance.SetSizesAsync(directory,
            new Dictionary<string, MeasuredValue>(comparer) { ["keep"] = new(10, 1), ["gone"] = new(20, 2) });
        await CentralIndex.Instance.SetCountsAsync(directory,
            new Dictionary<string, long>(comparer) { ["keep"] = 1, ["gone"] = 2 });
        await CentralIndex.Instance.SaveListingAsync(directory,
        [
            new FileEntry("keep", Path.Combine(directory, "keep"), false, 10, 1, false, false, null)
        ]);

        var metadata = await CentralIndex.Instance.ReadMetadataAsync(directory, 0);
        Assert.Equal(["keep"], metadata.Sizes.Keys);
        Assert.Equal(["keep"], metadata.Counts.Keys);
    }

    [Fact]
    public async Task Moving_a_local_index_keeps_its_tags_meta_and_colors_in_the_central_database()
    {
        var directory = Path.Combine(_root, "importable");
        Directory.CreateDirectory(directory);
        var entry = new FileEntry("file.txt", Path.Combine(directory, "file.txt"), false, 12, 100,
            false, false, null);

        await FolderIndex.SaveListingAsync(directory, [entry]);
        await FolderIndex.SetSizesAsync(directory,
            new Dictionary<string, MeasuredValue>(PathComparer()) { ["file.txt"] = new(12, 100) });
        await FolderIndex.SetCountsAsync(directory,
            new Dictionary<string, long>(PathComparer()) { ["file.txt"] = 1 });
        await FolderIndex.SetTagsAsync(directory, "file.txt", ["tag-id"]);
        await FolderIndex.SetMetaAsync(directory, "rating:file.txt", "4");
        await FolderIndex.SaveTagColorsAsync(directory,
            new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) { ["tag-id"] = "#abcdef" });

        Assert.True(await CentralIndex.Instance.SetCountsAsync(directory,
            new Dictionary<string, long>(PathComparer()) { ["file.txt"] = 1 }));
        Assert.False(File.Exists(FolderIndex.PathFor(directory)));

        var metadata = await CentralIndex.Instance.ReadMetadataAsync(directory, 0);
        Assert.Equal(12, metadata.Sizes["file.txt"]);
        Assert.Equal(1, metadata.Counts["file.txt"]);
        Assert.Equal(["tag-id"], metadata.Tags["file.txt"]);
        Assert.Equal("#abcdef", metadata.TagColors["tag-id"]);
        Assert.Equal("4", await CentralIndex.Instance.MetaAsync(directory, "rating:file.txt"));
        Assert.Single(await CentralIndex.Instance.ListingAsync(directory) ?? []);
    }

    private static StringComparer PathComparer() =>
        OperatingSystem.IsWindows() ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal;
}
