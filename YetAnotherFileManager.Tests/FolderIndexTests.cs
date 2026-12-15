using Microsoft.Data.Sqlite;
using PhotinoNetUtils.Utils;
using Xunit;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The folder index keeps a cached size per child, the moment that size was measured and the
///     user's tags and details. These tests drive it the way a listing does: a real database in a
///     temporary folder, written and read back through the same calls the app uses.
/// </summary>
public sealed class FolderIndexTests : IDisposable
{
    /// <summary>A directory of its own per test, so the per-folder write gates never meet.</summary>
    private readonly string _directory = Path.Combine(
        Path.GetTempPath(), "yafm-index-tests", Guid.NewGuid().ToString("N"));

    public FolderIndexTests() => Directory.CreateDirectory(_directory);

    public void Dispose()
    {
        // The index is written hidden and marked as a system file, which a delete would refuse.
        foreach (var path in Directory.EnumerateFiles(_directory, "*", SearchOption.AllDirectories))
        {
            Try.Run(() => File.SetAttributes(path, FileAttributes.Normal));
            Try.Run(() => File.Delete(path));
        }

        Try.Run(() => Directory.Delete(_directory, true));
    }

    [Fact]
    public async Task A_size_is_stored_with_the_moment_it_was_measured()
    {
        await FolderIndex.SetSizesAsync(_directory, Sizes(("audio", 2048, 1_700_000_000_000)));

        var metadata = await FolderIndex.ReadMetadataAsync(_directory, 0);

        Assert.NotNull(metadata);
        Assert.Equal(2048, metadata.Sizes["audio"]);
        Assert.Equal(1_700_000_000_000, metadata.Stamps["audio"]);
    }

    [Fact]
    public async Task A_measurement_that_changed_nothing_is_still_recorded_as_checked()
    {
        await FolderIndex.SetSizesAsync(_directory, Sizes(("audio", 2048, 999)));
        await ExecuteAsync("UPDATE sizes SET computed_at = 12345");

        // Walking a folder again is what keeps its number trustworthy, so the row is written even
        // when the answer did not move; "measured at" is what stops the next listing from walking.
        await FolderIndex.SetSizesAsync(_directory, Sizes(("audio", 2048, 999)));

        Assert.NotEqual(12345L, await ScalarAsync("SELECT computed_at FROM sizes WHERE name = 'audio'"));
    }

    [Fact]
    public async Task A_size_measured_long_ago_is_reported_as_aged()
    {
        await FolderIndex.SetSizesAsync(_directory, Sizes(("audio", 2048, 999)));

        var fresh = await FolderIndex.ReadMetadataAsync(_directory, DirectoryIndex.AgedBefore(7));
        Assert.NotNull(fresh);
        Assert.Empty(fresh.Aged);

        await ExecuteAsync("UPDATE sizes SET computed_at = " +
                           DateTimeOffset.UtcNow.AddDays(-8).ToUnixTimeMilliseconds());

        var aged = await FolderIndex.ReadMetadataAsync(_directory, DirectoryIndex.AgedBefore(7));

        Assert.NotNull(aged);
        Assert.Contains("audio", aged.Aged);
    }

    [Fact]
    public async Task A_new_timestamp_alone_is_stored()
    {
        await FolderIndex.SetSizesAsync(_directory, Sizes(("empty", 0, 1)));
        await ExecuteAsync("UPDATE sizes SET computed_at = 12345");

        // A folder that stayed empty but was touched still has to be believed.
        await FolderIndex.SetSizesAsync(_directory, Sizes(("empty", 0, 2)));

        Assert.Equal(2L, (await FolderIndex.StampsAsync(_directory))["empty"]);
        Assert.NotEqual(12345L, await ScalarAsync("SELECT computed_at FROM sizes WHERE name = 'empty'"));
    }

    [Fact]
    public async Task An_older_index_drops_the_sizes_the_old_walk_undercounted()
    {
        await FolderIndex.SaveListingAsync(_directory, [Entry("audio", 1_700_000_000_000)]);
        await FolderIndex.SetSizesAsync(_directory, Sizes(("audio", 4096, 1_700_000_000_000)));

        // What an index written before v7 looks like: no column, and the old version stamp.
        await ExecuteAsync("ALTER TABLE sizes DROP COLUMN stamp");
        await ExecuteAsync("PRAGMA user_version = 6");

        // Any write migrates. The stored numbers came from a walk that never counted a file below
        // the second level, so they are dropped and the next listing measures the folders again.
        await FolderIndex.SetTagsAsync(_directory, "notes", ["red"]);

        Assert.Equal(9L, await ScalarAsync("PRAGMA user_version"));
        Assert.Empty(await FolderIndex.SizesAsync(_directory));
        Assert.Equal(["red"], (await FolderIndex.TagsAsync(_directory))["notes"]);
    }

    [Fact]
    public async Task A_version_8_index_drops_sizes_that_could_have_stayed_stale()
    {
        await FolderIndex.SaveListingAsync(_directory, [Entry("audio", 1_700_000_000_000)]);
        await FolderIndex.SetSizesAsync(_directory, Sizes(("audio", 4096, 1_700_000_000_000)));
        await ExecuteAsync("PRAGMA user_version = 8");

        // The old freshness policy could keep trusting a number whose deep file changed without
        // moving the folder timestamp. A write migrates the file and drops those rows once.
        await FolderIndex.SetTagsAsync(_directory, "notes", ["red"]);

        Assert.Equal(9L, await ScalarAsync("PRAGMA user_version"));
        Assert.Empty(await FolderIndex.SizesAsync(_directory));
        Assert.Empty((await FolderIndex.ReadMetadataAsync(_directory, 0))!.Sizes);
        Assert.Equal(["red"], (await FolderIndex.TagsAsync(_directory))["notes"]);
    }

    [Fact]
    public void An_unknown_measurement_time_counts_as_aged_once_the_check_is_on()
    {
        Assert.True(DirectoryIndex.IsAged(0, DirectoryIndex.AgedBefore(1)));
        Assert.False(DirectoryIndex.IsAged(0, 0));
        Assert.False(DirectoryIndex.IsAged(100, 100));
    }

    [Fact]
    public async Task An_index_from_an_older_shape_answers_no_sizes()
    {
        await FolderIndex.SetSizesAsync(_directory, Sizes(("audio", 4096, 42)));
        await ExecuteAsync("ALTER TABLE sizes DROP COLUMN stamp");
        await ExecuteAsync("PRAGMA user_version = 6");

        // The number came from a walk that never counted the files below the second level, so it
        // is withheld until a write migrates the file and the folder is measured again.
        var metadata = await FolderIndex.ReadMetadataAsync(_directory, 0);

        Assert.NotNull(metadata);
        Assert.Empty(metadata.Sizes);
        Assert.Empty(metadata.Stamps);
    }

    [Fact]
    public async Task A_renamed_entry_keeps_its_index_data()
    {
        await FolderIndex.SetSizesAsync(_directory, Sizes(("Old", 77, 999)));
        await FolderIndex.SetCountAsync(_directory, "Old", 3);
        await FolderIndex.SetTagsAsync(_directory, "Old", ["red"]);
        await FolderIndex.SetMetaAsync(_directory, "rating:Old", "5");
        await FolderIndex.SetMetaAsync(_directory, "comment:Old", "worth keeping");
        await FolderIndex.SaveListingAsync(_directory, [Entry("Old")]);

        await FolderIndex.RenameAsync(_directory, "Old", "new");

        var metadata = await FolderIndex.ReadMetadataAsync(_directory, 0);

        Assert.NotNull(metadata);
        Assert.Equal(77, metadata.Sizes["new"]);
        Assert.Equal(3, metadata.Counts["new"]);
        Assert.Equal(["red"], metadata.Tags["new"]);
        Assert.Equal("5", await FolderIndex.MetaAsync(_directory, "rating:new"));
        Assert.Equal("worth keeping", await FolderIndex.MetaAsync(_directory, "comment:new"));
        Assert.Equal("", await FolderIndex.MetaAsync(_directory, "rating:Old"));
        Assert.DoesNotContain("Old", metadata.Sizes.Keys.Concat(metadata.Counts.Keys));
        Assert.Empty(await FolderIndex.ListingAsync(_directory) ?? []);
    }

    [Fact]
    public async Task Saving_a_listing_forgets_the_entries_that_are_gone()
    {
        await FolderIndex.SetSizesAsync(_directory, Sizes(("keep", 1, 11), ("gone", 2, 22)));
        await FolderIndex.SetCountsAsync(_directory,
            new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase) { ["keep"] = 1, ["gone"] = 2 });

        await FolderIndex.SaveListingAsync(_directory, [Entry("keep")]);

        Assert.Equal(["keep"], (await FolderIndex.SizesAsync(_directory)).Keys.ToArray());
        Assert.Equal(["keep"], (await FolderIndex.CountsAsync(_directory)).Keys.ToArray());
    }

    private static Dictionary<string, MeasuredValue> Sizes(params (string Name, long Bytes, long Stamp)[] values) =>
        values.ToDictionary(value => value.Name,
            value => new MeasuredValue(value.Bytes, value.Stamp), StringComparer.OrdinalIgnoreCase);

    private static FileEntry Entry(string name, long modified = 0) =>
        new(name, Path.Combine("C:\\folder", name), true, 0, modified, false, false, null);

    private async Task<SqliteConnection> OpenAsync()
    {
        // The index is written without pooling, so a reader must not leave the file open either.
        var connection = new SqliteConnection(
            new SqliteConnectionStringBuilder { DataSource = FolderIndex.PathFor(_directory), Pooling = false }.ToString());
        await connection.OpenAsync();
        return connection;
    }

    private async Task ExecuteAsync(string sql)
    {
        await using var connection = await OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        await command.ExecuteNonQueryAsync();
    }

    private async Task<object?> ScalarAsync(string sql)
    {
        await using var connection = await OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        return await command.ExecuteScalarAsync();
    }
}
