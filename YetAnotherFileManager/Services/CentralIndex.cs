using System.Text.Json;
using Microsoft.Data.Sqlite;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The central directory index, used instead of the per-folder <c>.yafm-index.db</c> when the
///     user turns that option off or a folder matches a rule that keeps its index out of the tree. It
///     keeps the same directory data — icons, sizes, item counts, the last listing, tags, details and
///     the per-folder view — in one SQLite database next to the settings.
/// </summary>
/// <remarks>
///     Reads run on their own connections without a lock; only writes are serialized, which is what
///     SQLite needs. A folder that still has its own index is imported the next time that folder is
///     written, and its files are removed afterwards.
/// </remarks>
[Singleton]
internal partial class CentralIndex
{
    private const string Schema =
        """
        CREATE TABLE IF NOT EXISTS Listing (
            DirectoryKey TEXT NOT NULL,
            Position     INTEGER NOT NULL,
            Name         TEXT NOT NULL,
            Path         TEXT NOT NULL,
            IsDirectory  INTEGER NOT NULL,
            Size         INTEGER NOT NULL,
            Modified     INTEGER NOT NULL,
            IsHidden     INTEGER NOT NULL,
            IsSystem     INTEGER NOT NULL,
            IconSource   TEXT,
            CONSTRAINT PK_Listing PRIMARY KEY (DirectoryKey, Name)
        );

        CREATE TABLE IF NOT EXISTS ListingState (
            DirectoryKey TEXT NOT NULL CONSTRAINT PK_ListingState PRIMARY KEY,
            SavedAt      INTEGER NOT NULL
        );

        CREATE TABLE IF NOT EXISTS Icons (
            DirectoryKey TEXT NOT NULL,
            Name         TEXT NOT NULL,
            Source       TEXT NOT NULL,
            Mime         TEXT,
            Data         BLOB,
            CONSTRAINT PK_Icons PRIMARY KEY (DirectoryKey, Name)
        );

        CREATE TABLE IF NOT EXISTS Sizes (
            DirectoryKey TEXT NOT NULL,
            Name         TEXT NOT NULL,
            Bytes        INTEGER NOT NULL,
            ComputedAt   INTEGER NOT NULL,
            Stamp        INTEGER NOT NULL DEFAULT 0,
            CONSTRAINT PK_Sizes PRIMARY KEY (DirectoryKey, Name)
        );

        CREATE TABLE IF NOT EXISTS Counts (
            DirectoryKey TEXT NOT NULL,
            Name         TEXT NOT NULL,
            Count        INTEGER NOT NULL,
            ComputedAt   INTEGER NOT NULL,
            CONSTRAINT PK_Counts PRIMARY KEY (DirectoryKey, Name)
        );

        CREATE TABLE IF NOT EXISTS Settings (
            DirectoryKey TEXT NOT NULL,
            Key          TEXT NOT NULL,
            Value        TEXT NOT NULL,
            CONSTRAINT PK_Settings PRIMARY KEY (DirectoryKey, Key)
        );

        CREATE TABLE IF NOT EXISTS Tags (
            DirectoryKey TEXT NOT NULL,
            Name         TEXT NOT NULL,
            Tags         TEXT NOT NULL,
            CONSTRAINT PK_Tags PRIMARY KEY (DirectoryKey, Name)
        );

        CREATE TABLE IF NOT EXISTS Meta (
            DirectoryKey TEXT NOT NULL,
            Key          TEXT NOT NULL,
            Value        TEXT NOT NULL,
            CONSTRAINT PK_Meta PRIMARY KEY (DirectoryKey, Key)
        );
        """;

    private static readonly string DatabasePath = Path.Combine(Constants.SettingsDirectory, "directory-index.db");

    private readonly string _connectionString;
    private readonly Lazy<Task> _ready;
    private readonly IndexWriteGate _writeGate = new();

    private CentralIndex()
    {
        _connectionString = new SqliteConnectionStringBuilder
        {
            DataSource = DatabasePath
        }.ToString();
        _ready = new(InitializeAsync, LazyThreadSafetyMode.ExecutionAndPublication);
    }

    private async Task InitializeAsync()
    {
        (await Try.Run(async () =>
        {
            Directory.CreateDirectory(Constants.SettingsDirectory);

            await using var connection = await OpenAsync();
            await using (var command = connection.CreateCommand())
            {
                // WAL lets readers keep going while one writer is busy.
                command.CommandText = "PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;";
                await command.ExecuteNonQueryAsync();
            }

            await using (var command = connection.CreateCommand())
            {
                command.CommandText = Schema;
                await command.ExecuteNonQueryAsync();
            }

            await AddListingColumnsAsync(connection);
            await AddIconColumnsAsync(connection);
            await AddSizeColumnsAsync(connection);
            await InvalidateSizesAsync(connection);
        })).OnFailure(ex => Log.Warning(ex, "Could not initialize the directory index"));
    }

    /// <summary>
    ///     Older databases predate the creation time and link columns, and SQLite has no
    ///     "ADD COLUMN IF NOT EXISTS"; checking the table once at startup keeps them working.
    /// </summary>
    private static async Task AddListingColumnsAsync(SqliteConnection connection)
    {
        var existing = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        await using (var command = connection.CreateCommand())
        {
            command.CommandText = "PRAGMA table_info(Listing)";
            await using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
                existing.Add(reader.GetString(1));
        }

        foreach (var (name, type) in new[]
                 {
                     ("Created", "INTEGER NOT NULL DEFAULT 0"), ("LinkTarget", "TEXT"), ("LinkValid", "INTEGER"),
                     ("LinkCount", "INTEGER NOT NULL DEFAULT 1")
                 })
        {
            if (existing.Contains(name))
                continue;

            await using var alter = connection.CreateCommand();
            alter.CommandText = $"ALTER TABLE Listing ADD COLUMN {name} {type}";
            await alter.ExecuteNonQueryAsync();
        }
    }

    /// <summary>Adds the byte columns an index written before icon bytes existed does not have.</summary>
    private static async Task AddIconColumnsAsync(SqliteConnection connection)
    {
        var existing = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        await using (var command = connection.CreateCommand())
        {
            command.CommandText = "PRAGMA table_info(Icons)";
            await using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
                existing.Add(reader.GetString(1));
        }

        foreach (var (name, type) in new[] { ("Mime", "TEXT"), ("Data", "BLOB") })
        {
            if (existing.Contains(name))
                continue;

            await using var alter = connection.CreateCommand();
            alter.CommandText = $"ALTER TABLE Icons ADD COLUMN {name} {type}";
            await alter.ExecuteNonQueryAsync();
        }
    }

    /// <summary>Adds the timestamp a size written before it existed does not have.</summary>
    private static async Task AddSizeColumnsAsync(SqliteConnection connection)
    {
        var existing = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        await using (var command = connection.CreateCommand())
        {
            command.CommandText = "PRAGMA table_info(Sizes)";
            await using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
                existing.Add(reader.GetString(1));
        }

        if (existing.Contains("Stamp"))
            return;

        await using var alter = connection.CreateCommand();

        // The listing row remembers the same timestamp, so the column can be filled in one pass
        // instead of waiting for every folder to be measured again.
        alter.CommandText = "ALTER TABLE Sizes ADD COLUMN Stamp INTEGER NOT NULL DEFAULT 0; " +
                            "UPDATE Sizes SET Stamp = COALESCE((SELECT Modified FROM Listing " +
                            "WHERE Listing.DirectoryKey = Sizes.DirectoryKey AND Listing.Name = Sizes.Name), 0)";
        await alter.ExecuteNonQueryAsync();
    }

    /// <summary>
    ///     Drops the sizes written by the walk that never looked below the second level; a file
    ///     deeper in the tree was left out of every number above it, and only a new walk can fix
    ///     that. The marker keeps this from happening again on the next start.
    /// </summary>
    private static async Task InvalidateSizesAsync(SqliteConnection connection)
    {
        await using (var check = connection.CreateCommand())
        {
            check.CommandText = "SELECT Value FROM Settings WHERE DirectoryKey = '' AND Key = 'sizes-rebuilt-2'";

            if (await check.ExecuteScalarAsync() is not null)
                return;
        }

        await using var rebuild = connection.CreateCommand();
        rebuild.CommandText = "DELETE FROM Sizes; " +
                              "INSERT OR REPLACE INTO Settings (DirectoryKey, Key, Value) " +
                              "VALUES ('', 'sizes-rebuilt-2', '1')";
        await rebuild.ExecuteNonQueryAsync();
    }

    /// <summary>Icons recorded for the entries of a directory, by entry name.</summary>
    public async Task<Dictionary<string, string>> IconsAsync(string directory)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Name, Source, Mime, Data FROM Icons WHERE DirectoryKey = $key";
            command.Parameters.AddWithValue("$key", KeyFor(directory));

            await using var reader = await command.ExecuteReaderAsync();
            var icons = new Dictionary<string, string>(PathComparison.Comparer);
            while (await reader.ReadAsync())
                if (IconSourceCodec.Read(reader, 1, 2, 3) is { } source)
                    icons[reader.GetString(0)] = source;

            return icons;
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the icons of {Directory}", directory))
            .GetOrElse(_ => []);
    }

    /// <summary>Cached sizes of the entries of a directory, by entry name.</summary>
    public async Task<Dictionary<string, long>> SizesAsync(string directory)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Name, Bytes FROM Sizes WHERE DirectoryKey = $key";
            command.Parameters.AddWithValue("$key", KeyFor(directory));

            await using var reader = await command.ExecuteReaderAsync();
            var sizes = new Dictionary<string, long>(PathComparison.Comparer);
            while (await reader.ReadAsync())
                sizes[reader.GetString(0)] = reader.GetInt64(1);

            return sizes;
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the sizes of {Directory}", directory))
            .GetOrElse(_ => []);
    }

    /// <summary>
    ///     The cached size of each entry with the moment that entry last changed and the moment the
    ///     number was written; what a walk needs to tell a number it can trust from one it cannot.
    /// </summary>
    public async Task<Dictionary<string, (long Size, long Stamp, long ComputedAt)>> CachedSizesAsync(string directory)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Name, Bytes, Stamp, ComputedAt FROM Sizes WHERE DirectoryKey = $key";
            command.Parameters.AddWithValue("$key", KeyFor(directory));

            await using var reader = await command.ExecuteReaderAsync();
            var sizes = new Dictionary<string, (long, long, long)>(PathComparison.Comparer);
            while (await reader.ReadAsync())
                sizes[reader.GetString(0)] = (reader.GetInt64(1), reader.GetInt64(2), reader.GetInt64(3));

            return sizes;
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the sizes of {Directory}", directory))
            .GetOrElse(_ => []);
    }

    /// <summary>How this directory is stored to be shown, or null when it inherits the default.</summary>
    public async Task<DirectoryView?> ViewAsync(string directory)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Value FROM Settings WHERE DirectoryKey = $key AND Key = 'view'";
            command.Parameters.AddWithValue("$key", KeyFor(directory));

            var value = await command.ExecuteScalarAsync();

            return value is string json
                ? JsonSerializer.Deserialize(json, AppJsonContext.Default.DirectoryView)
                : null;
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the view of {Directory}", directory))
            .GetOrNull();
    }

    /// <summary>How many entries each child directory holds, as last counted.</summary>
    public async Task<Dictionary<string, long>> CountsAsync(string directory)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Name, Count FROM Counts WHERE DirectoryKey = $key";
            command.Parameters.AddWithValue("$key", KeyFor(directory));

            await using var reader = await command.ExecuteReaderAsync();
            var counts = new Dictionary<string, long>(PathComparison.Comparer);
            while (await reader.ReadAsync())
                counts[reader.GetString(0)] = reader.GetInt64(1);

            return counts;
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the counts of {Directory}", directory))
            .GetOrElse(_ => []);
    }

    /// <summary>Icons, sizes, counts and view for one directory over a single connection.</summary>
    public async Task<DirectoryIndex.MetadataSnapshot> ReadMetadataAsync(string directory, long agedBefore)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            var key = KeyFor(directory);

            var icons = new Dictionary<string, string>(PathComparison.Comparer);
            await using (var command = connection.CreateCommand())
            {
                command.CommandText = "SELECT Name, Source, Mime, Data FROM Icons WHERE DirectoryKey = $key";
                command.Parameters.AddWithValue("$key", key);

                await using var reader = await command.ExecuteReaderAsync();
                while (await reader.ReadAsync())
                    if (IconSourceCodec.Read(reader, 1, 2, 3) is { } source)
                        icons[reader.GetString(0)] = source;
            }

            var sizes = new Dictionary<string, long>(PathComparison.Comparer);
            var stamps = new Dictionary<string, long>(PathComparison.Comparer);
            var aged = new HashSet<string>(PathComparison.Comparer);

            await using (var command = connection.CreateCommand())
            {
                command.CommandText = "SELECT Name, Bytes, Stamp, ComputedAt FROM Sizes WHERE DirectoryKey = $key";
                command.Parameters.AddWithValue("$key", key);

                await using var reader = await command.ExecuteReaderAsync();
                while (await reader.ReadAsync())
                {
                    var name = reader.GetString(0);
                    sizes[name] = reader.GetInt64(1);

                    // Zero is a row written before the column existed, which says nothing either way.
                    if (reader.GetInt64(2) != 0)
                        stamps[name] = reader.GetInt64(2);

                    if (DirectoryIndex.IsAged(reader.GetInt64(3), agedBefore))
                        aged.Add(name);
                }
            }

            var counts = new Dictionary<string, long>(PathComparison.Comparer);

            await using (var command = connection.CreateCommand())
            {
                command.CommandText = "SELECT Name, Count FROM Counts WHERE DirectoryKey = $key";
                command.Parameters.AddWithValue("$key", key);

                await using var reader = await command.ExecuteReaderAsync();
                while (await reader.ReadAsync())
                    counts[reader.GetString(0)] = reader.GetInt64(1);
            }

            var tags = new Dictionary<string, List<string>>(PathComparison.Comparer);

            await using (var command = connection.CreateCommand())
            {
                command.CommandText = "SELECT Name, Tags FROM Tags WHERE DirectoryKey = $key";
                command.Parameters.AddWithValue("$key", key);

                await using var reader = await command.ExecuteReaderAsync();
                while (await reader.ReadAsync())
                    if (TagsOf(reader.GetString(1)) is { Count: > 0 } list)
                        tags[reader.GetString(0)] = list;
            }

            await using (var command = connection.CreateCommand())
            {
                command.CommandText = "SELECT Value FROM Settings WHERE DirectoryKey = $key AND Key = 'tag_colors'";
                command.Parameters.AddWithValue("$key", key);

                var colors = await command.ExecuteScalarAsync() is string json ? ColorsOf(json) : null;

                command.CommandText = "SELECT Value FROM Settings WHERE DirectoryKey = $key AND Key = 'view'";
                var value = await command.ExecuteScalarAsync();
                var view = value is string viewJson
                    ? Try.Run(() => JsonSerializer.Deserialize(viewJson, AppJsonContext.Default.DirectoryView)).GetOrNull()
                    : null;

                return new DirectoryIndex.MetadataSnapshot(
                    icons, sizes, view, tags, colors ?? [], counts, stamps, aged);
            }
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the index of {Directory}", directory))
            .GetOrElse(_ => DirectoryIndex.MetadataSnapshot.Empty);
    }

    /// <summary>Tags recorded for entries of this directory, by entry name.</summary>
    public async Task<Dictionary<string, List<string>>> TagsAsync(string directory)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Name, Tags FROM Tags WHERE DirectoryKey = $key";
            command.Parameters.AddWithValue("$key", KeyFor(directory));

            await using var reader = await command.ExecuteReaderAsync();
            var tags = new Dictionary<string, List<string>>(PathComparison.Comparer);
            while (await reader.ReadAsync())
                if (TagsOf(reader.GetString(1)) is { Count: > 0 } list)
                    tags[reader.GetString(0)] = list;

            return tags;
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the tags of {Directory}", directory))
            .GetOrElse(_ => []);
    }

    /// <summary>Replaces one entry's tags; an empty list removes the row.</summary>
    public async Task<bool> SetTagsAsync(string directory, string name, IReadOnlyList<string> tags)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = tags.Count == 0
                ? "DELETE FROM Tags WHERE DirectoryKey = $key AND Name = $name"
                : "INSERT INTO Tags (DirectoryKey, Name, Tags) VALUES ($key, $name, $tags) " +
                  "ON CONFLICT(DirectoryKey, Name) DO UPDATE SET Tags = excluded.Tags";

            command.Parameters.AddWithValue("$key", KeyFor(directory));
            command.Parameters.AddWithValue("$name", name);
            if (tags.Count > 0)
                command.Parameters.AddWithValue("$tags",
                    JsonSerializer.Serialize(tags.ToList(), AppJsonContext.Default.ListString));

            await command.ExecuteNonQueryAsync();
            return true;
        });
    }

    /// <summary>Removes one tag from every entry of this directory and its legacy colour row.</summary>
    public async Task<bool> RemoveTagAsync(string directory, string tag)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            var rows = await ReadTagRowsAsync(connection, transaction, directory, tag);

            foreach (var (name, tags) in rows)
            {
                tags.RemoveAll(value => string.Equals(value, tag, StringComparison.OrdinalIgnoreCase));

                await using var command = connection.CreateCommand();
                command.Transaction = transaction;
                command.CommandText = tags.Count == 0
                    ? "DELETE FROM Tags WHERE DirectoryKey = $key AND Name = $name"
                    : "UPDATE Tags SET Tags = $tags WHERE DirectoryKey = $key AND Name = $name";
                command.Parameters.AddWithValue("$key", KeyFor(directory));
                command.Parameters.AddWithValue("$name", name);
                if (tags.Count > 0)
                    command.Parameters.AddWithValue("$tags",
                        JsonSerializer.Serialize(tags, AppJsonContext.Default.ListString));
                await command.ExecuteNonQueryAsync();
            }

            var colors = await ReadTagColorsAsync(connection, transaction, directory);
            var key = colors?.Keys.FirstOrDefault(value =>
                string.Equals(value, tag, StringComparison.OrdinalIgnoreCase));

            if (colors is not null && key is not null)
            {
                colors.Remove(key);
                await WriteTagColorsAsync(connection, transaction, directory, colors);
            }

            return true;
        });
    }

    /// <summary>Renames one tag in every entry and colour row of this directory.</summary>
    public async Task<bool> RenameTagAsync(string directory, string tag, string next)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            var rows = await ReadTagRowsAsync(connection, transaction, directory, tag);

            foreach (var (name, tags) in rows)
            {
                var renamed = new List<string>(tags.Count);
                foreach (var value in tags)
                {
                    var text = string.Equals(value, tag, StringComparison.OrdinalIgnoreCase) ? next : value;
                    if (!renamed.Contains(text, StringComparer.OrdinalIgnoreCase))
                        renamed.Add(text);
                }

                await using var command = connection.CreateCommand();
                command.Transaction = transaction;
                command.CommandText = "UPDATE Tags SET Tags = $tags WHERE DirectoryKey = $key AND Name = $name";
                command.Parameters.AddWithValue("$key", KeyFor(directory));
                command.Parameters.AddWithValue("$name", name);
                command.Parameters.AddWithValue("$tags",
                    JsonSerializer.Serialize(renamed, AppJsonContext.Default.ListString));
                await command.ExecuteNonQueryAsync();
            }

            var colors = await ReadTagColorsAsync(connection, transaction, directory);
            var key = colors?.Keys.FirstOrDefault(value =>
                string.Equals(value, tag, StringComparison.OrdinalIgnoreCase));

            if (colors is not null && key is not null)
            {
                var color = colors[key];
                colors.Remove(key);

                if (!colors.Keys.Any(value => string.Equals(value, next, StringComparison.OrdinalIgnoreCase)))
                    colors[next] = color;

                await WriteTagColorsAsync(connection, transaction, directory, colors);
            }

            return true;
        });
    }

    /// <summary>The colours recorded for this directory's tags, by name.</summary>
    public async Task<Dictionary<string, string>> TagColorsAsync(string directory)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Value FROM Settings WHERE DirectoryKey = $key AND Key = 'tag_colors'";
            command.Parameters.AddWithValue("$key", KeyFor(directory));

            return await command.ExecuteScalarAsync() is string json ? ColorsOf(json) ?? [] : [];
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the tag colours of {Directory}", directory))
            .GetOrElse(_ => []);
    }

    /// <summary>Stores the colour of every tag in this directory.</summary>
    public async Task<bool> SaveTagColorsAsync(string directory, IReadOnlyDictionary<string, string> colors)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            await WriteTagColorsAsync(connection, transaction, directory, colors);
            return true;
        });
    }

    /// <summary>One free-form metadata value for this directory; empty when the key is absent.</summary>
    public async Task<string> MetaAsync(string directory, string key)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT Value FROM Meta WHERE DirectoryKey = $directoryKey AND Key = $key";
            command.Parameters.AddWithValue("$directoryKey", KeyFor(directory));
            command.Parameters.AddWithValue("$key", key);

            return await command.ExecuteScalarAsync() as string ?? "";
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the metadata of {Directory}", directory))
            .GetOrElse(_ => "");
    }

    /// <summary>Stores one metadata value; an empty value removes the row.</summary>
    public async Task<bool> SetMetaAsync(string directory, string key, string value)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            await WriteMetaAsync(connection, transaction, directory, key, value);
            return true;
        });
    }

    /// <summary>Stores this directory's own view settings, so it opens the same way next time.</summary>
    public async Task<bool> SaveViewAsync(string directory, DirectoryView view)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            await MergeViewAsync(connection, transaction, directory, view);
            return true;
        });
    }

    /// <summary>The last listing saved for this directory, or null when it was never cached.</summary>
    public async Task<List<FileEntry>?> ListingAsync(string directory, int limit = -1)
    {
        await _ready.Value;

        var result = await Try.Run(async () =>
        {
            await using var connection = await OpenAsync();

            if (!await HasListingAsync(connection, directory))
                return null;

            await using var command = connection.CreateCommand();
            command.CommandText =
                "SELECT Name, Path, IsDirectory, Size, Modified, IsHidden, IsSystem, IconSource, " +
                "Created, LinkTarget, LinkValid, LinkCount " +
                "FROM Listing WHERE DirectoryKey = $key ORDER BY Position" +
                (limit >= 0 ? " LIMIT $limit" : "");
            command.Parameters.AddWithValue("$key", KeyFor(directory));

            if (limit >= 0)
                command.Parameters.AddWithValue("$limit", limit);

            await using var reader = await command.ExecuteReaderAsync();
            var entries = new List<FileEntry>();
            while (await reader.ReadAsync())
                entries.Add(new(
                    reader.GetString(0),
                    reader.GetString(1),
                    reader.GetInt64(2) != 0,
                    reader.GetInt64(3),
                    reader.GetInt64(4),
                    reader.GetInt64(5) != 0,
                    reader.GetInt64(6) != 0,
                    reader.IsDBNull(7) ? null : reader.GetString(7),
                    reader.GetInt64(8),
                    reader.IsDBNull(9) ? null : reader.GetString(9),
                    reader.IsDBNull(10) ? null : reader.GetInt64(10) != 0,
                    (int)reader.GetInt64(11)));

            return entries;
        });

        return result.OnFailure(ex => Log.Debug(ex, "Could not read the listing of {Directory}", directory))
            .GetOrNull();
    }

    /// <summary>Stores the complete listing, hidden and system entries included.</summary>
    public async Task<bool> SaveListingAsync(string directory, IReadOnlyList<FileEntry> entries)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            await WriteListingAsync(connection, transaction, directory, entries);
            return true;
        });
    }

    /// <summary>Stores the item counts of several entries in one transaction.</summary>
    public async Task<bool> SetCountsAsync(string directory, IReadOnlyDictionary<string, long> counts)
    {
        await _ready.Value;
        if (counts.Count == 0)
            return true;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText =
                "INSERT INTO Counts (DirectoryKey, Name, Count, ComputedAt) VALUES ($key, $name, $count, $now) " +
                "ON CONFLICT(DirectoryKey, Name) DO UPDATE SET Count = excluded.Count, ComputedAt = excluded.ComputedAt " +
                "WHERE Count <> excluded.Count";

            command.Parameters.AddWithValue("$key", KeyFor(directory));
            command.Parameters.AddWithValue("$now", Now());
            var name = command.Parameters.Add("$name", SqliteType.Text);
            var count = command.Parameters.Add("$count", SqliteType.Integer);

            foreach (var (entry, value) in counts)
            {
                name.Value = entry;
                count.Value = value;
                await command.ExecuteNonQueryAsync();
            }

            return true;
        });
    }

    /// <summary>Stores one child count in the central database.</summary>
    public Task<bool> SetCountAsync(string directory, string name, long count) =>
        SetCountsAsync(directory, new Dictionary<string, long>(PathComparison.Comparer) { [name] = count });

    /// <summary>Stores the sizes of several entries in one transaction, with the folder timestamps.</summary>
    public async Task<bool> SetSizesAsync(string directory, IReadOnlyDictionary<string, MeasuredValue> sizes)
    {
        if (sizes.Count == 0)
            return true;

        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText =
                "INSERT INTO Sizes (DirectoryKey, Name, Bytes, ComputedAt, Stamp) " +
                "VALUES ($key, $name, $bytes, $now, $stamp) " +
                "ON CONFLICT(DirectoryKey, Name) DO UPDATE SET Bytes = excluded.Bytes, " +
                "ComputedAt = excluded.ComputedAt, Stamp = excluded.Stamp";

            command.Parameters.AddWithValue("$key", KeyFor(directory));
            var name = command.Parameters.Add("$name", SqliteType.Text);
            var bytes = command.Parameters.Add("$bytes", SqliteType.Integer);
            var stamp = command.Parameters.Add("$stamp", SqliteType.Integer);
            command.Parameters.AddWithValue("$now", Now());

            foreach (var (entry, measured) in sizes)
            {
                name.Value = entry;
                bytes.Value = measured.Value;
                stamp.Value = measured.Stamp;
                await command.ExecuteNonQueryAsync();
            }

            return true;
        });
    }

    /// <summary>Moves the sizes, counts, icons, tags and details of one entry to its new name.</summary>
    public async Task<bool> RenameAsync(string directory, string name, string next)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            foreach (var table in new[] { "Sizes", "Counts", "Icons", "Tags" })
            {
                await using var command = connection.CreateCommand();
                command.Transaction = transaction;
                command.CommandText =
                    $"UPDATE OR REPLACE {table} SET Name = $next WHERE DirectoryKey = $key AND Name = $name";
                command.Parameters.AddWithValue("$key", KeyFor(directory));
                command.Parameters.AddWithValue("$name", name);
                command.Parameters.AddWithValue("$next", next);
                await command.ExecuteNonQueryAsync();
            }

            foreach (var prefix in new[] { "rating:", "comment:" })
            {
                await using var command = connection.CreateCommand();
                command.Transaction = transaction;
                command.CommandText =
                    "UPDATE OR REPLACE Meta SET Key = $next WHERE DirectoryKey = $key AND Key = $old";
                command.Parameters.AddWithValue("$key", KeyFor(directory));
                command.Parameters.AddWithValue("$old", prefix + name);
                command.Parameters.AddWithValue("$next", prefix + next);
                await command.ExecuteNonQueryAsync();
            }

            // The saved listing still names the entry that just moved.
            await using var stale = connection.CreateCommand();
            stale.Transaction = transaction;
            stale.CommandText = "DELETE FROM Listing WHERE DirectoryKey = $key AND Name = $name";
            stale.Parameters.AddWithValue("$key", KeyFor(directory));
            stale.Parameters.AddWithValue("$name", name);
            await stale.ExecuteNonQueryAsync();

            return true;
        });
    }

    public Task<bool> SetSizeAsync(string directory, string name, long bytes) =>
        SetSizesAsync(directory, new Dictionary<string, MeasuredValue>(PathComparison.Comparer)
        {
            [name] = new(bytes, 0)
        });

    /// <summary>Stores an icon source for one entry; a null source removes the override.</summary>
    public async Task<bool> SetIconAsync(string directory, string name, string? source)
    {
        await _ready.Value;

        return await WriteAsync(directory, async (connection, transaction) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;

            if (source is null)
            {
                command.CommandText = "DELETE FROM Icons WHERE DirectoryKey = $key AND Name = $name";
                command.Parameters.AddWithValue("$key", KeyFor(directory));
                command.Parameters.AddWithValue("$name", name);
            }
            else if (IconSourceCodec.Decode(source) is { } icon)
            {
                command.CommandText =
                    "INSERT INTO Icons (DirectoryKey, Name, Source, Mime, Data) " +
                    "VALUES ($key, $name, '', $mime, $data) " +
                    "ON CONFLICT(DirectoryKey, Name) DO UPDATE SET Source = '', " +
                    "Mime = excluded.Mime, Data = excluded.Data";
                command.Parameters.AddWithValue("$key", KeyFor(directory));
                command.Parameters.AddWithValue("$name", name);
                command.Parameters.AddWithValue("$mime", icon.Mime);
                command.Parameters.AddWithValue("$data", icon.Data);
            }
            else
            {
                command.CommandText =
                    "INSERT INTO Icons (DirectoryKey, Name, Source, Mime, Data) " +
                    "VALUES ($key, $name, $source, NULL, NULL) " +
                    "ON CONFLICT(DirectoryKey, Name) DO UPDATE SET Source = excluded.Source, " +
                    "Mime = NULL, Data = NULL";
                command.Parameters.AddWithValue("$key", KeyFor(directory));
                command.Parameters.AddWithValue("$name", name);
                command.Parameters.AddWithValue("$source", source);
            }

            await command.ExecuteNonQueryAsync();
            return true;
        });
    }

    // ---- plumbing ----

    private static List<string>? TagsOf(string json) =>
        Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.ListString)).GetOrNull();

    private static Dictionary<string, string>? ColorsOf(string json) =>
        Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.DictionaryStringString)).GetOrNull();

    private static async Task<List<(string Name, List<string> Tags)>> ReadTagRowsAsync(
        SqliteConnection connection, SqliteTransaction transaction, string directory, string tag)
    {
        var rows = new List<(string Name, List<string> Tags)>();

        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = "SELECT Name, Tags FROM Tags WHERE DirectoryKey = $key";
        command.Parameters.AddWithValue("$key", KeyFor(directory));

        await using var reader = await command.ExecuteReaderAsync();
        while (await reader.ReadAsync())
            if (TagsOf(reader.GetString(1)) is { Count: > 0 } tags
                && tags.Contains(tag, StringComparer.OrdinalIgnoreCase))
                rows.Add((reader.GetString(0), tags));

        return rows;
    }

    private static async Task<Dictionary<string, string>?> ReadTagColorsAsync(
        SqliteConnection connection, SqliteTransaction transaction, string directory)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = "SELECT Value FROM Settings WHERE DirectoryKey = $key AND Key = 'tag_colors'";
        command.Parameters.AddWithValue("$key", KeyFor(directory));

        return await command.ExecuteScalarAsync() is string json ? ColorsOf(json) : null;
    }

    private static async Task WriteTagColorsAsync(SqliteConnection connection, SqliteTransaction transaction,
        string directory, IReadOnlyDictionary<string, string> colors)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;

        if (colors.Count == 0)
        {
            command.CommandText = "DELETE FROM Settings WHERE DirectoryKey = $key AND Key = 'tag_colors'";
            command.Parameters.AddWithValue("$key", KeyFor(directory));
        }
        else
        {
            command.CommandText =
                "INSERT INTO Settings (DirectoryKey, Key, Value) VALUES ($key, 'tag_colors', $value) " +
                "ON CONFLICT(DirectoryKey, Key) DO UPDATE SET Value = excluded.Value";
            command.Parameters.AddWithValue("$key", KeyFor(directory));
            command.Parameters.AddWithValue("$value",
                JsonSerializer.Serialize(colors, AppJsonContext.Default.DictionaryStringString));
        }

        await command.ExecuteNonQueryAsync();
    }

    private static async Task WriteMetaAsync(SqliteConnection connection, SqliteTransaction transaction,
        string directory, string key, string value)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;

        if (value.Length == 0)
        {
            command.CommandText = "DELETE FROM Meta WHERE DirectoryKey = $directoryKey AND Key = $key";
        }
        else
        {
            command.CommandText =
                "INSERT INTO Meta (DirectoryKey, Key, Value) VALUES ($directoryKey, $key, $value) " +
                "ON CONFLICT(DirectoryKey, Key) DO UPDATE SET Value = excluded.Value";
            command.Parameters.AddWithValue("$value", value);
        }

        command.Parameters.AddWithValue("$directoryKey", KeyFor(directory));
        command.Parameters.AddWithValue("$key", key);
        await command.ExecuteNonQueryAsync();
    }

    private static long Now() => DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();

    /// <summary>Windows paths are case-insensitive, so the key folds the case; Linux keeps it exact.</summary>
    private static string KeyFor(string directory)
    {
        var trimmed = Path.TrimEndingDirectorySeparator(directory);
        return OperatingSystem.IsWindows() ? trimmed.ToLowerInvariant() : trimmed;
    }

    private async Task<SqliteConnection> OpenAsync()
    {
        var connection = new SqliteConnection(_connectionString);
        await connection.OpenAsync();
        return connection;
    }

    /// <summary>Runs one write transaction, after moving any per-folder index into the central one.</summary>
    private async Task<T> WriteAsync<T>(string directory, Func<SqliteConnection, SqliteTransaction, Task<T>> write)
    {
        await _writeGate.WaitAsync(IndexFocus.Is(directory));
        try
        {
            await ImportCoreAsync(directory);

            var result = await Try.Run(async () =>
            {
                await using var connection = await OpenAsync();
                await using var transaction = await connection.BeginTransactionAsync();
                var value = await write(connection, (SqliteTransaction)transaction);
                await transaction.CommitAsync();
                return value;
            });

            return result.OnFailure(ex => Log.Debug(ex, "Could not write the index of {Directory}", directory))
                .GetOrElse(_ => default!);
        }
        finally
        {
            _writeGate.Release();
        }
    }

    private async Task WriteListingAsync(SqliteConnection connection, SqliteTransaction transaction, string directory,
        IReadOnlyList<FileEntry> entries)
    {
        var key = KeyFor(directory);

        await using (var clear = connection.CreateCommand())
        {
            clear.Transaction = transaction;
            clear.CommandText = "DELETE FROM Listing WHERE DirectoryKey = $key";
            clear.Parameters.AddWithValue("$key", key);
            await clear.ExecuteNonQueryAsync();
        }

        await using (var insert = connection.CreateCommand())
        {
            insert.Transaction = transaction;
            insert.CommandText =
                "INSERT INTO Listing (DirectoryKey, Position, Name, Path, IsDirectory, Size, Modified, IsHidden, " +
                "IsSystem, IconSource, Created, LinkTarget, LinkValid, LinkCount) " +
                "VALUES ($key, $position, $name, $path, $directory, $size, $modified, $hidden, $system, $icon, " +
                "$created, $target, $valid, $links)";

            insert.Parameters.AddWithValue("$key", key);
            var position = insert.Parameters.Add("$position", SqliteType.Integer);
            var name = insert.Parameters.Add("$name", SqliteType.Text);
            var path = insert.Parameters.Add("$path", SqliteType.Text);
            var isDirectory = insert.Parameters.Add("$directory", SqliteType.Integer);
            var size = insert.Parameters.Add("$size", SqliteType.Integer);
            var modified = insert.Parameters.Add("$modified", SqliteType.Integer);
            var hidden = insert.Parameters.Add("$hidden", SqliteType.Integer);
            var system = insert.Parameters.Add("$system", SqliteType.Integer);
            var icon = insert.Parameters.Add("$icon", SqliteType.Text);
            var created = insert.Parameters.Add("$created", SqliteType.Integer);
            var target = insert.Parameters.Add("$target", SqliteType.Text);
            var valid = insert.Parameters.Add("$valid", SqliteType.Integer);
            var links = insert.Parameters.Add("$links", SqliteType.Integer);

            insert.Prepare();

            for (var index = 0; index < entries.Count; index++)
            {
                var entry = entries[index];
                position.Value = index;
                name.Value = entry.Name;
                path.Value = entry.FullPath;
                isDirectory.Value = entry.IsDirectory ? 1 : 0;
                size.Value = entry.Size;
                modified.Value = entry.Modified;
                hidden.Value = entry.IsHidden ? 1 : 0;
                system.Value = entry.IsSystem ? 1 : 0;
                // The Icons table is the cache; repeating image data in every listing row would
                // only make the database larger.
                icon.Value = DBNull.Value;
                created.Value = entry.Created;
                target.Value = entry.LinkTarget is null ? DBNull.Value : entry.LinkTarget;
                valid.Value = entry.LinkValid is null ? DBNull.Value : entry.LinkValid.Value ? 1 : 0;
                links.Value = entry.LinkCount;
                await insert.ExecuteNonQueryAsync();
            }
        }

        await using var mark = connection.CreateCommand();
        mark.Transaction = transaction;
        mark.CommandText = "INSERT INTO ListingState (DirectoryKey, SavedAt) VALUES ($key, $now) " +
                           "ON CONFLICT(DirectoryKey) DO UPDATE SET SavedAt = excluded.SavedAt";
        mark.Parameters.AddWithValue("$key", key);
        mark.Parameters.AddWithValue("$now", Now());
        await mark.ExecuteNonQueryAsync();

        // Sizes and counts are a cache of entries that are here now; a row left behind by a delete
        // would only ride along in every listing the interface asks for.
        await using (var prune = connection.CreateCommand())
        {
            prune.Transaction = transaction;
            prune.CommandText =
                "DELETE FROM Sizes WHERE DirectoryKey = $key AND Name NOT IN " +
                "(SELECT Name FROM Listing WHERE DirectoryKey = $key); " +
                "DELETE FROM Counts WHERE DirectoryKey = $key AND Name NOT IN " +
                "(SELECT Name FROM Listing WHERE DirectoryKey = $key)";
            prune.Parameters.AddWithValue("$key", key);
            await prune.ExecuteNonQueryAsync();
        }
    }

    private static async Task<bool> HasListingAsync(SqliteConnection connection, string directory)
    {
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT 1 FROM ListingState WHERE DirectoryKey = $key";
        command.Parameters.AddWithValue("$key", KeyFor(directory));
        return await command.ExecuteScalarAsync() is not null;
    }

    /// <summary>
    ///     Moves a folder's own <c>.yafm-index.db</c> into the central database the first time the
    ///     folder is written after per-folder indexes were turned off. Reads never take the write
    ///     gate, so the move waits for the next write.
    /// </summary>
    private async Task ImportCoreAsync(string directory)
    {
        if (!File.Exists(FolderIndex.PathFor(directory)))
            return;

        var snapshot = await FolderIndex.SnapshotAsync(directory);
        if (snapshot is not { } data)
            return;

        await using (var connection = await OpenAsync())
        {
            await using var transaction = await connection.BeginTransactionAsync();

            if (data.Listing is { } listing)
                await WriteListingAsync(connection, (SqliteTransaction)transaction, directory, listing);

            await MergeIconsAsync(connection, (SqliteTransaction)transaction, directory, data.Icons);
            await MergeSizesAsync(connection, (SqliteTransaction)transaction, directory, data.Sizes, data.Stamps);
            await MergeCountsAsync(connection, (SqliteTransaction)transaction, directory, data.Counts);
            await MergeTagsAsync(connection, (SqliteTransaction)transaction, directory, data.Tags);
            await MergeMetaAsync(connection, (SqliteTransaction)transaction, directory, data.Meta);

            if (data.TagColors.Count > 0)
                await WriteTagColorsAsync(connection, (SqliteTransaction)transaction, directory, data.TagColors);

            if (data.View is { } view)
                await MergeViewAsync(connection, (SqliteTransaction)transaction, directory, view);

            await transaction.CommitAsync();
        }

        // Only now that the data is safely in the central database may the folder's copy go.
        await FolderIndex.DeleteFilesAsync(directory);
    }

    private static async Task MergeIconsAsync(SqliteConnection connection, SqliteTransaction transaction,
        string directory, Dictionary<string, string> icons)
    {
        if (icons.Count == 0)
            return;

        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText =
            "INSERT OR REPLACE INTO Icons (DirectoryKey, Name, Source, Mime, Data) " +
            "VALUES ($key, $name, $source, $mime, $data)";
        command.Parameters.AddWithValue("$key", KeyFor(directory));
        var name = command.Parameters.Add("$name", SqliteType.Text);
        var source = command.Parameters.Add("$source", SqliteType.Text);
        var mime = command.Parameters.Add("$mime", SqliteType.Text);
        var data = command.Parameters.Add("$data", SqliteType.Blob);

        foreach (var (entry, value) in icons)
        {
            name.Value = entry;

            if (IconSourceCodec.Decode(value) is { } icon)
            {
                source.Value = "";
                mime.Value = icon.Mime;
                data.Value = icon.Data;
            }
            else
            {
                source.Value = value;
                mime.Value = DBNull.Value;
                data.Value = DBNull.Value;
            }

            await command.ExecuteNonQueryAsync();
        }
    }

    private static async Task MergeSizesAsync(SqliteConnection connection, SqliteTransaction transaction,
        string directory, Dictionary<string, long> sizes, Dictionary<string, long> stamps)
    {
        if (sizes.Count == 0)
            return;

        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText =
            "INSERT OR REPLACE INTO Sizes (DirectoryKey, Name, Bytes, ComputedAt, Stamp) " +
            "VALUES ($key, $name, $bytes, $now, $stamp)";
        command.Parameters.AddWithValue("$key", KeyFor(directory));
        command.Parameters.AddWithValue("$now", Now());
        var name = command.Parameters.Add("$name", SqliteType.Text);
        var bytes = command.Parameters.Add("$bytes", SqliteType.Integer);
        var stamp = command.Parameters.Add("$stamp", SqliteType.Integer);

        foreach (var (entry, value) in sizes)
        {
            name.Value = entry;
            bytes.Value = value;
            stamp.Value = stamps.TryGetValue(entry, out var ticks) ? ticks : 0;
            await command.ExecuteNonQueryAsync();
        }
    }

    private static async Task MergeCountsAsync(SqliteConnection connection, SqliteTransaction transaction,
        string directory, Dictionary<string, long> counts)
    {
        if (counts.Count == 0)
            return;

        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText =
            "INSERT OR REPLACE INTO Counts (DirectoryKey, Name, Count, ComputedAt) " +
            "VALUES ($key, $name, $count, $now)";
        command.Parameters.AddWithValue("$key", KeyFor(directory));
        command.Parameters.AddWithValue("$now", Now());
        var name = command.Parameters.Add("$name", SqliteType.Text);
        var count = command.Parameters.Add("$count", SqliteType.Integer);

        foreach (var (entry, value) in counts)
        {
            name.Value = entry;
            count.Value = value;
            await command.ExecuteNonQueryAsync();
        }
    }

    private static async Task MergeTagsAsync(SqliteConnection connection, SqliteTransaction transaction,
        string directory, Dictionary<string, List<string>> tags)
    {
        if (tags.Count == 0)
            return;

        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText =
            "INSERT OR REPLACE INTO Tags (DirectoryKey, Name, Tags) VALUES ($key, $name, $tags)";
        command.Parameters.AddWithValue("$key", KeyFor(directory));
        var name = command.Parameters.Add("$name", SqliteType.Text);
        var value = command.Parameters.Add("$tags", SqliteType.Text);

        foreach (var (entry, list) in tags)
        {
            if (list.Count == 0)
                continue;

            name.Value = entry;
            value.Value = JsonSerializer.Serialize(list, AppJsonContext.Default.ListString);
            await command.ExecuteNonQueryAsync();
        }
    }

    private static async Task MergeMetaAsync(SqliteConnection connection, SqliteTransaction transaction,
        string directory, Dictionary<string, string> meta)
    {
        if (meta.Count == 0)
            return;

        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText =
            "INSERT OR REPLACE INTO Meta (DirectoryKey, Key, Value) VALUES ($key, $metaKey, $value)";
        command.Parameters.AddWithValue("$key", KeyFor(directory));
        var key = command.Parameters.Add("$metaKey", SqliteType.Text);
        var value = command.Parameters.Add("$value", SqliteType.Text);

        foreach (var (entry, text) in meta)
        {
            key.Value = entry;
            value.Value = text;
            await command.ExecuteNonQueryAsync();
        }
    }

    private static async Task MergeViewAsync(SqliteConnection connection, SqliteTransaction transaction,
        string directory, DirectoryView view)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText =
            "INSERT OR REPLACE INTO Settings (DirectoryKey, Key, Value) VALUES ($key, 'view', $value)";
        command.Parameters.AddWithValue("$key", KeyFor(directory));
        command.Parameters.AddWithValue("$value", JsonSerializer.Serialize(view, AppJsonContext.Default.DirectoryView));
        await command.ExecuteNonQueryAsync();
    }
}