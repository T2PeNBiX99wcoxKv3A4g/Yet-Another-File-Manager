using Microsoft.Data.Sqlite;
using PhotinoNetUtils.Utils;
using Xunit;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The history store is the source of the overview's recent and frequent panels. These tests
///     open real temporary databases so ranking, root filtering and the older-schema migration are
///     checked the same way the app uses them.
/// </summary>
public sealed class HistoryStoreTests : IDisposable
{
    private const long Hour = 60 * 60 * 1000;
    private const long Day = 24 * Hour;

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-history-tests", Guid.NewGuid().ToString("N"));

    public HistoryStoreTests() => Directory.CreateDirectory(_root);

    public void Dispose()
    {
        SqliteConnection.ClearAllPools();
        Try.Run(() => Directory.Delete(_root, true));
    }

    private HistoryStore Store() => new(Path.Combine(_root, "history.db"));

    private string Folder(string name)
    {
        var path = Path.Combine(_root, name);
        Directory.CreateDirectory(path);
        return path;
    }

    private string CreateFile(string name)
    {
        var path = Path.Combine(_root, name);
        File.WriteAllText(path, "x");
        return path;
    }

    [Fact]
    public async Task A_folder_navigation_records_recent_frequent_and_visits()
    {
        var store = Store();
        var first = Folder("first");
        var second = Folder("second");
        const long t = 1_800_000_000_000;

        await store.RecordDirectoryVisitAsync(first, t);
        await store.RecordDirectoryVisitAsync(first, t + 1000);
        await store.RecordDirectoryVisitAsync(second, t + 2000);

        var recent = await store.RecentAsync(10);
        Assert.Equal(new[] {second, first}, recent.Select(entry => entry.Path));
        Assert.All(recent, entry => Assert.True(entry.IsDirectory));

        var frequent = await store.FrequentAsync(10, t + 2000);
        Assert.Equal(new[] {first, second}, frequent.Select(entry => entry.Path));
        Assert.Equal(2, frequent[0].Count);

        var visits = await store.VisitsAsync();
        Assert.Equal(new[] {second, first, first}, visits.Select(entry => entry.Path));
    }

    [Fact]
    public async Task Drive_roots_stay_out_of_recent_and_frequent_but_remain_in_visits()
    {
        var store = Store();
        var root = Path.GetPathRoot(_root)!;
        const long now = 1_800_000_000_000;

        Assert.True(HistoryStore.IsFilesystemRoot(root));
        Assert.False(HistoryStore.IsFilesystemRoot(_root));

        await store.RecordDirectoryVisitAsync(root, now);

        Assert.Empty(await store.RecentAsync(10));
        Assert.Empty(await store.FrequentAsync(10, now));
        Assert.Single(await store.VisitsAsync());
    }

    [Fact]
    public async Task Frequent_ranking_lets_recent_use_overtake_stale_counts()
    {
        var store = Store();
        const long now = 1_800_000_000_000;
        var stale = Folder("stale");
        var steady = Folder("steady");
        var fresh = Folder("fresh");

        for (var index = 0; index < 30; index++)
            await store.RecordDirectoryVisitAsync(stale, now - 30 * Day + index);

        for (var index = 0; index < 7; index++)
            await store.RecordDirectoryVisitAsync(steady, now - 4 * Day + index);

        for (var index = 0; index < 6; index++)
            await store.RecordDirectoryVisitAsync(fresh, now - index * 1000);

        var ranked = await store.FrequentAsync(10, now);

        Assert.Equal(new[] {fresh, steady, stale}, ranked.Select(entry => entry.Path));
        Assert.Equal(30, ranked[2].Count);
    }

    [Fact]
    public async Task Recent_keeps_files_visible_when_many_folders_are_open_and_drops_missing_paths()
    {
        var store = Store();
        const long now = 1_800_000_000_000;
        var folders = Enumerable.Range(0, 15).Select(index => Folder($"folder-{index}")).ToArray();
        var file = CreateFile("note.txt");

        for (var index = 0; index < folders.Length; index++)
            await store.RecordDirectoryVisitAsync(folders[index], now + index * 1000);
        await store.RecordRecentAsync(file, false, now - 1000);

        var recent = await store.RecentAsync(10);
        Assert.Equal(10, recent.Count);
        var shownFile = Assert.Single(recent, entry => entry.Path == file);
        Assert.False(shownFile.IsDirectory);
        Assert.Equal(9, recent.Count(entry => entry.IsDirectory));
        for (var index = 1; index < recent.Count; index++)
            Assert.True(recent[index - 1].At >= recent[index].At);

        var single = await store.RecentAsync(1);
        Assert.Equal(folders[^1], Assert.Single(single).Path);

        foreach (var folder in folders)
            Directory.Delete(folder);
        File.Delete(file);

        Assert.Empty(await store.RecentAsync(10));
    }

    [Fact]
    public async Task Opened_files_enter_frequent_alongside_folders()
    {
        var store = Store();
        const long now = 1_800_000_000_000;
        var folder = Folder("folder");
        var file = CreateFile("note.txt");

        await store.RecordDirectoryVisitAsync(folder, now);
        await store.RecordFileVisitAsync(file, now + 1000);

        var recent = await store.RecentAsync(10);
        Assert.Equal(new[] {file, folder}, recent.Select(entry => entry.Path));
        Assert.False(recent[0].IsDirectory);
        Assert.True(recent[1].IsDirectory);

        var frequent = await store.FrequentAsync(10, now + 1000);
        Assert.Equal(new[] {file, folder}, frequent.Select(entry => entry.Path));
        Assert.False(frequent[0].IsDirectory);
        Assert.True(frequent[1].IsDirectory);

        File.Delete(file);
        Assert.Equal(folder, Assert.Single(await store.FrequentAsync(10, now + 1000)).Path);
    }

    [Fact]
    public async Task Legacy_frequent_rows_get_a_score_when_the_database_is_migrated()
    {
        const long now = 1_800_000_000_000;
        var old = Folder("legacy");
        var fresh = Folder("fresh");
        var database = Path.Combine(_root, "history.db");
        var key = OperatingSystem.IsWindows() ? old.ToLowerInvariant() : old;

        await using (var connection = new SqliteConnection($"Data Source={database}"))
        {
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText =
                """
                CREATE TABLE Frequent (
                    PathKey TEXT NOT NULL CONSTRAINT PK_Frequent PRIMARY KEY,
                    Path    TEXT NOT NULL,
                    Name    TEXT NOT NULL,
                    Count   INTEGER NOT NULL,
                    Last    INTEGER NOT NULL
                );
                INSERT INTO Frequent (PathKey, Path, Name, Count, Last)
                VALUES ($key, $path, 'legacy', 50, $last);
                """;
            command.Parameters.AddWithValue("$key", key);
            command.Parameters.AddWithValue("$path", old);
            command.Parameters.AddWithValue("$last", now - 30 * Day);
            await command.ExecuteNonQueryAsync();
        }

        var store = Store();
        for (var index = 0; index < 4; index++)
            await store.RecordDirectoryVisitAsync(fresh, now - index * 1000);

        var ranked = await store.FrequentAsync(10, now);

        Assert.Equal(fresh, ranked[0].Path);
        var migrated = Assert.Single(ranked, entry => entry.Path == old);
        Assert.Equal(50, migrated.Count);
        Assert.True(migrated.IsDirectory);

        await using var check = new SqliteConnection($"Data Source={database}");
        await check.OpenAsync();
        await using var columns = check.CreateCommand();
        columns.CommandText =
            "SELECT COUNT(*) FROM pragma_table_info('Frequent') WHERE name IN ('Score', 'IsDirectory')";
        Assert.Equal(2L, await columns.ExecuteScalarAsync());
    }
}
