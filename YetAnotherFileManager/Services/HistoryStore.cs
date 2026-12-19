using System.Text.Json;
using Microsoft.Data.Sqlite;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The history database behind the recent list, the frequent list and the visit log. It is a
///     plain store with the database path supplied by <see cref="HistoryService" />, so tests can
///     open one in a temporary folder without touching the user's history.
/// </summary>
internal sealed class HistoryStore
{
    /// <summary>
    ///     Recent keeps enough rows that files opened in a burst cannot evict the folders still
    ///     visible to the overview; the query hands back only the requested slice.
    /// </summary>
    internal const int RecentCapacity = 200;

    internal const int FrequentCapacity = 100;

    /// <summary>
    ///     The files and folders opened most often, ranked with recency decay. A folder or file
    ///     used a few times this week then outranks one that merely collected a large older count,
    ///     while a daily item keeps its lead.
    /// </summary>
    internal static readonly long FrequentHalfLifeMs = (long)TimeSpan.FromDays(7).TotalMilliseconds;

    private const string Schema =
        """
        CREATE TABLE IF NOT EXISTS Recent (
            PathKey     TEXT NOT NULL CONSTRAINT PK_Recent PRIMARY KEY,
            Path        TEXT NOT NULL,
            Name        TEXT NOT NULL,
            IsDirectory INTEGER NOT NULL,
            At          INTEGER NOT NULL
        );
        CREATE INDEX IF NOT EXISTS IX_Recent_At ON Recent (At DESC);

        CREATE TABLE IF NOT EXISTS Frequent (
            PathKey TEXT NOT NULL CONSTRAINT PK_Frequent PRIMARY KEY,
            Path    TEXT NOT NULL,
            Name    TEXT NOT NULL,
            Count   INTEGER NOT NULL,
            Last    INTEGER NOT NULL,
            Score   REAL NOT NULL DEFAULT 0,
            IsDirectory INTEGER NOT NULL DEFAULT 1
        );
        CREATE INDEX IF NOT EXISTS IX_Frequent_Count ON Frequent (Count DESC, Last DESC);

        CREATE TABLE IF NOT EXISTS Visits (
            Id          INTEGER PRIMARY KEY AUTOINCREMENT,
            Path        TEXT NOT NULL,
            Name        TEXT NOT NULL,
            IsDirectory INTEGER NOT NULL,
            At          INTEGER NOT NULL
        );
        CREATE INDEX IF NOT EXISTS IX_Visits_At ON Visits (At DESC, Id DESC);
        """;

    private readonly string _databasePath;
    private readonly string _connectionString;
    private readonly string _legacyRecentPath;
    private readonly string _legacyFrequentPath;
    private readonly SemaphoreSlim _writeGate = new(1, 1);
    private readonly Lazy<Task> _ready;

    public HistoryStore(string databasePath)
    {
        _databasePath = databasePath;
        _connectionString = new SqliteConnectionStringBuilder {DataSource = databasePath}.ToString();
        var directory = Path.GetDirectoryName(databasePath) ?? ".";
        _legacyRecentPath = Path.Combine(directory, "recent.json");
        _legacyFrequentPath = Path.Combine(directory, "frequent.json");
        _ready = new Lazy<Task>(InitializeAsync, LazyThreadSafetyMode.ExecutionAndPublication);
    }

    private async Task InitializeAsync()
    {
        (await Try.Run(async () =>
        {
            Directory.CreateDirectory(Path.GetDirectoryName(_databasePath) ?? ".");

            await using var connection = await OpenAsync();
            await using (var command = connection.CreateCommand())
            {
                // WAL lets readers continue while one writer is busy.
                command.CommandText = "PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;";
                await command.ExecuteNonQueryAsync();
            }

            await using (var command = connection.CreateCommand())
            {
                command.CommandText = Schema;
                await command.ExecuteNonQueryAsync();
            }

            var addedKind = await MigrateFrequentSchemaAsync(connection);
            await ImportRecentAsync();
            await ImportFrequentAsync();
            if (addedKind)
                await BackfillFrequentFilesAsync(connection);
        })).OnFailure(ex => Log.Warning(ex, "Could not initialize the history database"));
    }

    /// <summary>
    ///     Adds the newer score and kind columns to older databases and anchors their counts. The
    ///     returned flag says the kind column was newly added, so recently opened files already in
    ///     the recent list can be seeded into the frequent list once.
    /// </summary>
    private static async Task<bool> MigrateFrequentSchemaAsync(SqliteConnection connection)
    {
        var columns = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        await using (var info = connection.CreateCommand())
        {
            info.CommandText = "PRAGMA table_info(Frequent)";
            await using var reader = await info.ExecuteReaderAsync();
            while (await reader.ReadAsync())
                columns.Add(reader.GetString(1));
        }

        if (!columns.Contains("Score"))
        {
            await using var alter = connection.CreateCommand();
            alter.CommandText = "ALTER TABLE Frequent ADD COLUMN Score REAL NOT NULL DEFAULT 0";
            await alter.ExecuteNonQueryAsync();
        }

        var addedKind = !columns.Contains("IsDirectory");
        if (addedKind)
        {
            await using var alter = connection.CreateCommand();
            alter.CommandText = "ALTER TABLE Frequent ADD COLUMN IsDirectory INTEGER NOT NULL DEFAULT 1";
            await alter.ExecuteNonQueryAsync();
        }

        await using var backfill = connection.CreateCommand();
        backfill.CommandText = "UPDATE Frequent SET Score = MAX(Count, 1) WHERE Score <= 0";
        await backfill.ExecuteNonQueryAsync();
        return addedKind;
    }

    private static async Task BackfillFrequentFilesAsync(SqliteConnection connection)
    {
        await using var command = connection.CreateCommand();
        command.CommandText =
            """
            INSERT OR IGNORE INTO Frequent (PathKey, Path, Name, IsDirectory, Count, Last, Score)
            SELECT PathKey, Path, Name, 0, 1, At, 1 FROM Recent WHERE IsDirectory = 0
            """;
        await command.ExecuteNonQueryAsync();
    }

    /// <summary>
    ///     The most recent items, newest first. A short list keeps room for files as well as
    ///     folders, so a burst of folder navigation cannot hide every file from the overview.
    ///     Missing entries and bare drive roots are left out.
    /// </summary>
    public async Task<IReadOnlyList<RecentEntry>> RecentAsync(int limit)
    {
        if (limit <= 0)
            return [];

        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText =
                "SELECT Path, Name, IsDirectory, At FROM Recent ORDER BY At DESC";

            await using var reader = await command.ExecuteReaderAsync();
            var folders = new List<RecentEntry>();
            var files = new List<RecentEntry>();
            while (await reader.ReadAsync())
            {
                var path = reader.GetString(0);
                var isDirectory = reader.GetInt64(2) != 0;

                if (isDirectory)
                {
                    if (IsFilesystemRoot(path) || !Directory.Exists(path))
                        continue;
                    folders.Add(new(path, reader.GetString(1), true, reader.GetInt64(3)));
                }
                else
                {
                    if (!File.Exists(path))
                        continue;
                    files.Add(new(path, reader.GetString(1), false, reader.GetInt64(3)));
                }
            }

            if (folders.Count + files.Count == 0)
                return (IReadOnlyList<RecentEntry>)[];

            if (limit == 1)
                return (IReadOnlyList<RecentEntry>)folders.Concat(files)
                    .OrderByDescending(entry => entry.At)
                    .Take(1)
                    .ToList();

            var fileSlots = files.Count > 0 ? Math.Min(files.Count, Math.Max(1, limit / 3)) : 0;
            var folderSlots = Math.Min(folders.Count, limit - fileSlots);
            var extraFileSlots = Math.Min(files.Count - fileSlots, limit - fileSlots - folderSlots);

            return (IReadOnlyList<RecentEntry>)folders.Take(folderSlots)
                .Concat(files.Take(fileSlots + extraFileSlots))
                .OrderByDescending(entry => entry.At)
                .ToList();
        });

        return result.OnFailure(ex => Log.Warning(ex, "Could not read the recent list")).GetOrElse(_ => []);
    }

    /// <summary>Moves a folder or an opened file to the front, keeping the newest rows.</summary>
    public async Task RecordRecentAsync(string path, bool isDirectory = true, long? atMs = null)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        var full = Try.Run(() => isDirectory ? new DirectoryInfo(path).FullName : new FileInfo(path).FullName)
            .GetOrElse(_ => path);

        // The shell can hand us an archive member's temporary extraction; only a real directory or
        // file belongs in the recent list. Archive visits still reach the visit history.
        if (isDirectory ? IsFilesystemRoot(full) || !Directory.Exists(full) : !File.Exists(full))
            return;

        var name = Try.Run(() => isDirectory ? new DirectoryInfo(full).Name : new FileInfo(full).Name)
            .GetOrElse(_ => "");
        if (name.Length == 0)
            name = full;

        var now = atMs ?? Now();
        await _ready.Value;
        await _writeGate.WaitAsync();
        try
        {
            (await Try.Run(async () =>
            {
                await using var connection = await OpenAsync();
                await UpsertRecentAsync(connection, full, name, isDirectory, now);
                await TrimAsync(connection, "Recent", "At DESC", RecentCapacity);
            })).OnFailure(ex => Log.Warning(ex, "Could not record {Path} as recent", path));
        }
        finally
        {
            _writeGate.Release();
        }
    }

    /// <summary>Moves an opened file to the front, counts it in Frequent and trims both lists.</summary>
    public async Task RecordFileVisitAsync(string path, long? atMs = null)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        var full = Try.Run(() => new FileInfo(path).FullName).GetOrElse(_ => path);
        if (!Try.Run(() => File.Exists(full)).GetOrElse(_ => false))
            return;

        var name = Try.Run(() => new FileInfo(full).Name).GetOrElse(_ => "");
        if (name.Length == 0)
            name = full;

        var now = atMs ?? Now();
        await _ready.Value;
        await _writeGate.WaitAsync();
        try
        {
            (await Try.Run(async () =>
            {
                await using var connection = await OpenAsync();
                await UpsertRecentAsync(connection, full, name, false, now);
                await TrimAsync(connection, "Recent", "At DESC", RecentCapacity);
                await CountFrequentAsync(connection, full, name, false, now);
                await TrimFrequentAsync(connection, now);
            })).OnFailure(ex => Log.Warning(ex, "Could not record {Path} as an opened file", path));
        }
        finally
        {
            _writeGate.Release();
        }
    }

    public async Task ClearRecentAsync()
    {
        await _ready.Value;
        await ClearAsync("Recent");
    }

    /// <summary>
    ///     The files and folders opened most often, ranked by frequency decayed since the last
    ///     visit. Drive roots are left out because the drives panel already lists them; missing
    ///     entries vanish.
    /// </summary>
    public async Task<IReadOnlyList<FrequentEntry>> FrequentAsync(int limit = 50, long? atMs = null)
    {
        if (limit <= 0)
            return [];

        var now = atMs ?? Now();
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Path, Name, Count, Last, Score, IsDirectory FROM Frequent";

            await using var reader = await command.ExecuteReaderAsync();
            var ranked = new List<(FrequentEntry Entry, double Score)>();
            while (await reader.ReadAsync())
            {
                var path = reader.GetString(0);
                var isDirectory = reader.GetInt64(5) != 0;
                if (isDirectory ? IsFilesystemRoot(path) || !Directory.Exists(path) : !File.Exists(path))
                    continue;

                var count = reader.GetInt32(2);
                var last = reader.GetInt64(3);
                var stored = reader.GetDouble(4);
                if (stored <= 0)
                    stored = count;

                ranked.Add((new(path, reader.GetString(1), count, last, isDirectory), Decayed(stored, last, now)));
            }

            return (IReadOnlyList<FrequentEntry>)ranked
                .OrderByDescending(item => item.Score)
                .ThenByDescending(item => item.Entry.Last)
                .Take(limit)
                .Select(item => item.Entry)
                .ToList();
        });

        return result.OnFailure(ex => Log.Warning(ex, "Could not read the frequent list")).GetOrElse(_ => []);
    }

    public async Task ClearFrequentAsync()
    {
        await _ready.Value;
        await ClearAsync("Frequent");
    }

    /// <summary>
    ///     Records one real folder navigation: recent folder, decayed frequent score and visit
    ///     history. A bare drive root still belongs to the visit history, but not to recent or
    ///     frequent because the drives panel already owns it.
    /// </summary>
    public async Task RecordDirectoryVisitAsync(string path, long? atMs = null)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        var full = Try.Run(() => new DirectoryInfo(path).FullName).GetOrElse(_ => path);
        var exists = Try.Run(() => Directory.Exists(full)).GetOrElse(_ => false);
        var root = IsFilesystemRoot(full);
        var name = Try.Run(() => new DirectoryInfo(full).Name).GetOrElse(_ => "");
        if (name.Length == 0)
            name = full;

        var now = atMs ?? Now();
        await _ready.Value;
        await _writeGate.WaitAsync();
        try
        {
            (await Try.Run(async () =>
            {
                await using var connection = await OpenAsync();

                if (exists && !root)
                {
                    await UpsertRecentAsync(connection, full, name, true, now);
                    await TrimAsync(connection, "Recent", "At DESC", RecentCapacity);
                    await CountFrequentAsync(connection, full, name, true, now);
                    await TrimFrequentAsync(connection, now);
                }

                await using var visit = connection.CreateCommand();
                visit.CommandText =
                    "INSERT INTO Visits (Path, Name, IsDirectory, At) VALUES ($path, $name, 1, $at)";
                visit.Parameters.AddWithValue("$path", full);
                visit.Parameters.AddWithValue("$name", name);
                visit.Parameters.AddWithValue("$at", now);
                await visit.ExecuteNonQueryAsync();
            })).OnFailure(ex => Log.Warning(ex, "Could not record a visit to {Path}", path));
        }
        finally
        {
            _writeGate.Release();
        }
    }

    /// <summary>The newest visits, for the history page; the whole list survives a restart.</summary>
    public async Task<IReadOnlyList<VisitEntry>> VisitsAsync(int limit = 0)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText =
                "SELECT Path, Name, IsDirectory, At FROM Visits ORDER BY At DESC, Id DESC" +
                (limit > 0 ? " LIMIT $limit" : "");
            if (limit > 0)
                command.Parameters.AddWithValue("$limit", limit);

            await using var reader = await command.ExecuteReaderAsync();
            var entries = new List<VisitEntry>();
            while (await reader.ReadAsync())
                entries.Add(new(reader.GetString(0), reader.GetString(1), reader.GetInt64(2) != 0, reader.GetInt64(3)));

            return (IReadOnlyList<VisitEntry>)entries;
        });

        return result.OnFailure(ex => Log.Warning(ex, "Could not read the visit history")).GetOrElse(_ => []);
    }

    public async Task ClearVisitsAsync()
    {
        await _ready.Value;
        await ClearAsync("Visits");
    }

    // ---- ranking and path rules ----

    internal static double Decayed(double score, long last, long now) =>
        score <= 0 ? 0 : score * Math.Pow(0.5, Math.Max(0, now - last) / (double)FrequentHalfLifeMs);

    internal static bool IsFilesystemRoot(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return false;

        var root = Path.GetPathRoot(path);
        if (string.IsNullOrEmpty(root))
            return false;

        var trimmed = path.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        var trimmedRoot = root.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        var comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;
        return string.Equals(trimmed, trimmedRoot, comparison);
    }

    private static long Now() => DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();

    /// <summary>Windows paths are case-insensitive, so the primary key folds the case.</summary>
    private static string KeyFor(string path)
    {
        var trimmed = path.TrimEnd('\\', '/');
        return OperatingSystem.IsWindows() ? trimmed.ToLowerInvariant() : trimmed;
    }

    // ---- SQLite plumbing ----

    private async Task<SqliteConnection> OpenAsync()
    {
        var connection = new SqliteConnection(_connectionString);
        await connection.OpenAsync();
        return connection;
    }

    private static async Task UpsertRecentAsync(SqliteConnection connection, string path, string name, bool isDirectory,
        long at)
    {
        await using var command = connection.CreateCommand();
        command.CommandText =
            """
            INSERT INTO Recent (PathKey, Path, Name, IsDirectory, At)
            VALUES ($key, $path, $name, $directory, $at)
            ON CONFLICT(PathKey) DO UPDATE SET
                Path = excluded.Path,
                Name = excluded.Name,
                IsDirectory = excluded.IsDirectory,
                At = excluded.At
            """;
        command.Parameters.AddWithValue("$key", KeyFor(path));
        command.Parameters.AddWithValue("$path", path);
        command.Parameters.AddWithValue("$name", name);
        command.Parameters.AddWithValue("$directory", isDirectory ? 1 : 0);
        command.Parameters.AddWithValue("$at", at);
        await command.ExecuteNonQueryAsync();
    }

    private static async Task CountFrequentAsync(SqliteConnection connection, string path, string name,
        bool isDirectory, long now)
    {
        var key = KeyFor(path);
        var count = 1;
        var score = 1.0;

        await using (var read = connection.CreateCommand())
        {
            read.CommandText = "SELECT Count, Score, Last FROM Frequent WHERE PathKey = $key";
            read.Parameters.AddWithValue("$key", key);
            await using var reader = await read.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                var previousCount = reader.GetInt32(0);
                var previousScore = reader.GetDouble(1);
                var last = reader.GetInt64(2);
                if (previousScore <= 0)
                    previousScore = previousCount;
                count = previousCount + 1;
                score = Decayed(previousScore, last, now) + 1;
            }
        }

        await using var write = connection.CreateCommand();
        write.CommandText =
            """
            INSERT INTO Frequent (PathKey, Path, Name, IsDirectory, Count, Last, Score)
            VALUES ($key, $path, $name, $directory, $count, $last, $score)
            ON CONFLICT(PathKey) DO UPDATE SET
                Path = excluded.Path,
                Name = excluded.Name,
                IsDirectory = excluded.IsDirectory,
                Count = excluded.Count,
                Last = excluded.Last,
                Score = excluded.Score
            """;
        write.Parameters.AddWithValue("$key", key);
        write.Parameters.AddWithValue("$path", path);
        write.Parameters.AddWithValue("$name", name);
        write.Parameters.AddWithValue("$directory", isDirectory ? 1 : 0);
        write.Parameters.AddWithValue("$count", count);
        write.Parameters.AddWithValue("$last", now);
        write.Parameters.AddWithValue("$score", score);
        await write.ExecuteNonQueryAsync();
    }

    private static async Task TrimFrequentAsync(SqliteConnection connection, long now)
    {
        var rows = new List<(string Key, double Score, long Last)>();
        await using (var read = connection.CreateCommand())
        {
            read.CommandText = "SELECT PathKey, Score, Last FROM Frequent";
            await using var reader = await read.ExecuteReaderAsync();
            while (await reader.ReadAsync())
                rows.Add((reader.GetString(0), reader.GetDouble(1), reader.GetInt64(2)));
        }

        if (rows.Count <= FrequentCapacity)
            return;

        var stale = rows
            .OrderBy(row => Decayed(row.Score, row.Last, now))
            .ThenBy(row => row.Last)
            .Take(rows.Count - FrequentCapacity);

        foreach (var row in stale)
        {
            await using var delete = connection.CreateCommand();
            delete.CommandText = "DELETE FROM Frequent WHERE PathKey = $key";
            delete.Parameters.AddWithValue("$key", row.Key);
            await delete.ExecuteNonQueryAsync();
        }
    }

    private async Task ClearAsync(string table)
    {
        await _writeGate.WaitAsync();
        try
        {
            (await Try.Run(async () =>
            {
                await using var connection = await OpenAsync();
                await using var command = connection.CreateCommand();
                command.CommandText = $"DELETE FROM {table}";
                await command.ExecuteNonQueryAsync();
            })).OnFailure(ex => Log.Warning(ex, "Could not clear {Table}", table));
        }
        finally
        {
            _writeGate.Release();
        }
    }

    private static async Task TrimAsync(SqliteConnection connection, string table, string order, int capacity)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = $"DELETE FROM {table} WHERE PathKey NOT IN " +
                              $"(SELECT PathKey FROM {table} ORDER BY {order} LIMIT $capacity)";
        command.Parameters.AddWithValue("$capacity", capacity);
        await command.ExecuteNonQueryAsync();
    }

    /// <summary>Imports the old JSON list once; afterwards the file belongs to no one.</summary>
    private async Task ImportRecentAsync()
    {
        if (!File.Exists(_legacyRecentPath))
            return;

        var json = (await Try.Run(() => File.ReadAllTextAsync(_legacyRecentPath))).GetOrNull();
        if (json is null)
            return;

        var entries = Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.ListRecentEntry))
            .GetOrNull();
        if (entries is null)
            return;

        await using (var connection = await OpenAsync())
        {
            if (!await IsEmptyAsync(connection, "Recent") || entries.Count == 0)
            {
                await RemoveLegacyAsync(_legacyRecentPath);
                return;
            }

            await using var transaction = await connection.BeginTransactionAsync();
            await using var command = connection.CreateCommand();
            command.Transaction = (SqliteTransaction)transaction;
            command.CommandText =
                "INSERT OR REPLACE INTO Recent (PathKey, Path, Name, IsDirectory, At) " +
                "VALUES ($key, $path, $name, $directory, $at)";
            var key = command.Parameters.Add("$key", SqliteType.Text);
            var path = command.Parameters.Add("$path", SqliteType.Text);
            var name = command.Parameters.Add("$name", SqliteType.Text);
            var directory = command.Parameters.Add("$directory", SqliteType.Integer);
            var at = command.Parameters.Add("$at", SqliteType.Integer);

            foreach (var entry in entries.Where(entry => entry.Path.Length > 0))
            {
                key.Value = KeyFor(entry.Path);
                path.Value = entry.Path;
                name.Value = entry.Name;
                directory.Value = entry.IsDirectory ? 1 : 0;
                at.Value = entry.At;
                await command.ExecuteNonQueryAsync();
            }

            await transaction.CommitAsync();
        }

        await RemoveLegacyAsync(_legacyRecentPath);
    }

    /// <summary>Imports the old frequent list once, keeping the counts it had collected.</summary>
    private async Task ImportFrequentAsync()
    {
        if (!File.Exists(_legacyFrequentPath))
            return;

        var json = (await Try.Run(() => File.ReadAllTextAsync(_legacyFrequentPath))).GetOrNull();
        if (json is null)
            return;

        var entries = Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.ListFrequentEntry))
            .GetOrNull();
        if (entries is null)
            return;

        await using (var connection = await OpenAsync())
        {
            if (!await IsEmptyAsync(connection, "Frequent") || entries.Count == 0)
            {
                await RemoveLegacyAsync(_legacyFrequentPath);
                return;
            }

            await using var transaction = await connection.BeginTransactionAsync();
            await using var command = connection.CreateCommand();
            command.Transaction = (SqliteTransaction)transaction;
            command.CommandText =
                "INSERT OR REPLACE INTO Frequent (PathKey, Path, Name, IsDirectory, Count, Last, Score) " +
                "VALUES ($key, $path, $name, 1, $count, $last, $count)";
            var key = command.Parameters.Add("$key", SqliteType.Text);
            var path = command.Parameters.Add("$path", SqliteType.Text);
            var name = command.Parameters.Add("$name", SqliteType.Text);
            var count = command.Parameters.Add("$count", SqliteType.Integer);
            var last = command.Parameters.Add("$last", SqliteType.Integer);

            foreach (var entry in entries.Where(entry => entry.Path.Length > 0))
            {
                key.Value = KeyFor(entry.Path);
                path.Value = entry.Path;
                name.Value = entry.Name;
                count.Value = entry.Count;
                last.Value = entry.Last;
                await command.ExecuteNonQueryAsync();
            }

            await transaction.CommitAsync();
        }

        await RemoveLegacyAsync(_legacyFrequentPath);
    }

    private static async Task<bool> IsEmptyAsync(SqliteConnection connection, string table)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = $"SELECT COUNT(*) FROM {table}";
        return Convert.ToInt64(await command.ExecuteScalarAsync()) == 0;
    }

    private static Task RemoveLegacyAsync(string path) =>
        Task.Run(() => Try.Run(() => File.Delete(path))
            .OnFailure(ex => Log.Warning(ex, "Could not remove {Path}", path)));
}
