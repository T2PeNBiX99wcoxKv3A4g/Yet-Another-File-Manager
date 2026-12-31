using System.Collections.Concurrent;
using System.Text.Json;
using Microsoft.Data.Sqlite;
using PhotinoNetUtils.Data;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The per-folder index: <c>.yafm-index.db</c> beside the files. It holds the same directory
///     data as the central database — icons, cached sizes, counts, the last listing, tags, details,
///     tag colours and the folder view.
/// </summary>
/// <remarks>
///     Everything here is best effort. A read-only volume, a locked file or a database written by an
///     older version must never break a listing, so every operation degrades to "no data" and the
///     schema is migrated through <c>PRAGMA user_version</c>.
/// </remarks>
internal static class FolderIndex
{
    public const string FileName = ".yafm-index.db";

    /// <summary>
    ///     What a sync tool writes when two devices both changed the index: the name is
    ///     <c>&lt;name&gt;.sync-conflict-&lt;date&gt;-&lt;time&gt;-&lt;device&gt;.db</c>, so the prefix is the
    ///     index name without the extension.
    /// </summary>
    private const string ConflictPrefix = ".yafm-index.sync-conflict-";

    private const int SchemaVersion = 9;

    private static readonly ConcurrentDictionary<string, bool> Unusable = new(PathComparison.Comparer);

    /// <summary>
    ///     WAL lets a reader keep its snapshot while a write commits. The folder is checkpointed when
    ///     it is left, so its <c>-wal</c> does not grow without bound and a copied folder is complete.
    ///     The library still gates writes per file and retries a busy lock.
    /// </summary>
    private static readonly SqliteDatabaseOptions WriteOptions = new()
    {
        Pooling = false,
        // A portable index travels with its folder, and a WAL would keep fresh writes in a side
        // file that also changes the folder's timestamp every time it is opened.
        Wal = false,
        BusyTimeout = 2000,
        RetryCount = 10,
        RetryDelay = 50
    };

    /// <summary>
    ///     A background read gives up after roughly 150 ms instead of holding up a listing. The
    ///     folder on screen may wait about 325 ms, because its cache is worth a short write commit.
    /// </summary>
    private static readonly SqliteDatabaseOptions ReadOptions = new()
    {
        Pooling = false,
        Wal = false,
        BusyTimeout = 100,
        RetryCount = 2,
        RetryDelay = 25
    };

    private static readonly SqliteDatabaseOptions FocusedReadOptions = new()
    {
        Pooling = false,
        Wal = false,
        BusyTimeout = 250,
        RetryCount = 3,
        RetryDelay = 25
    };

    /// <summary>Directories whose index attributes were already checked in this process.</summary>
    private static readonly ConcurrentDictionary<string, bool> Checked = new(PathComparison.Comparer);

    private static readonly string[] Schema =
    [
        // v1: per-entry icons and free-form metadata.
        """
        CREATE TABLE IF NOT EXISTS meta (
            key   TEXT NOT NULL CONSTRAINT PK_meta PRIMARY KEY,
            value TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS icons (
            name   TEXT NOT NULL CONSTRAINT PK_icons PRIMARY KEY,
            source TEXT NOT NULL
        );
        """,

        // v2: cached sizes of the entries, so a folder does not have to be walked every time.
        """
        CREATE TABLE IF NOT EXISTS sizes (
            name        TEXT NOT NULL CONSTRAINT PK_sizes PRIMARY KEY,
            bytes       INTEGER NOT NULL,
            computed_at INTEGER NOT NULL
        );
        """,

        // v3: the last listing, so the interface can paint it before the real scan finishes.
        """
        CREATE TABLE IF NOT EXISTS listing (
            name         TEXT NOT NULL CONSTRAINT PK_listing PRIMARY KEY,
            path         TEXT NOT NULL,
            is_directory INTEGER NOT NULL,
            size         INTEGER NOT NULL,
            modified     INTEGER NOT NULL,
            is_hidden    INTEGER NOT NULL,
            is_system    INTEGER NOT NULL,
            icon_source  TEXT
        );
        """,

        // v4: how this directory is shown, and the link/creation details the list can display.
        """
        ALTER TABLE listing ADD COLUMN created INTEGER NOT NULL DEFAULT 0;
        ALTER TABLE listing ADD COLUMN link_target TEXT;
        ALTER TABLE listing ADD COLUMN link_valid INTEGER;
        ALTER TABLE listing ADD COLUMN link_count INTEGER NOT NULL DEFAULT 1;
        CREATE TABLE IF NOT EXISTS settings (
            key   TEXT NOT NULL CONSTRAINT PK_settings PRIMARY KEY,
            value TEXT NOT NULL
        );
        """,

        // v5: user tags and how many entries each child directory holds. Both stay with the folder.
        """
        CREATE TABLE IF NOT EXISTS tags (
            name TEXT NOT NULL CONSTRAINT PK_tags PRIMARY KEY,
            tags TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS counts (
            name        TEXT NOT NULL CONSTRAINT PK_counts PRIMARY KEY,
            count       INTEGER NOT NULL,
            computed_at INTEGER NOT NULL
        );
        """,

        // v6: image data as bytes, instead of a base64 data URL inside a text column. The columns
        // are added by EnsureIconDataAsync, which also copes with a database whose stamp lagged.
        "",

        // v7: when the measured folder last changed on disk, so opening it can tell that the size
        // written with it is behind. A row from an older index carries zero, which means "unknown";
        // the listing already remembers the same timestamp, so it fills the column in one go.
        """
        ALTER TABLE sizes ADD COLUMN stamp INTEGER NOT NULL DEFAULT 0;
        UPDATE sizes SET stamp = COALESCE((SELECT modified FROM listing WHERE listing.name = sizes.name), 0);
        """,

        // v8: the walk that wrote the sizes of earlier indexes never looked below the second level,
        // so a file deeper in the tree was left out of every number above it. Those numbers cannot
        // be corrected without walking again, so they are dropped; counts do not depend on depth.
        """
        DELETE FROM sizes;
        """,

        // v9: a number could stay forever because a deep file change never moves the folder's own
        // timestamp, and a nested walk used to trust the aged row below it. Drop the old rows once
        // so every folder is walked again under the freshness policy; counts still do not depend
        // on the size walk.
        """
        DELETE FROM sizes;
        """,
    ];

    public static string PathFor(string directory) => Path.Combine(directory, FileName);

    /// <summary>
    ///     Folders whose index was written in the last couple of seconds. Writing the database changes
    ///     the folder's own timestamp; the watcher must not call that a change, or listing, measuring
    ///     and writing would chase each other forever.
    /// </summary>
    private static readonly ConcurrentDictionary<string, long> RecentlyWritten =
        new(PathComparison.Comparer);

    private const int WriteQuietMilliseconds = 3000;

    public static void MarkWrite(string directory) => RecentlyWritten[directory] = Environment.TickCount64;

    public static bool WasJustWritten(string path) =>
        RecentlyWritten.TryGetValue(path, out var at)
        && Environment.TickCount64 - at < WriteQuietMilliseconds;

    /// <summary>Excludes the index and SQLite's side files from a listing.</summary>
    public static bool IsIndexFile(ReadOnlySpan<char> name) =>
        name.StartsWith(FileName, PathComparison.Comparison)
        || name.StartsWith(ConflictPrefix, PathComparison.Comparison);

    /// <summary>Icons recorded for the entries of a directory, by entry name.</summary>
    public static Task<Dictionary<string, string>> IconsAsync(string directory) =>
        ReadAsync(directory, async (connection, token) =>
        {
            var shape = await ShapeAsync(directory, connection, token);
            return await ReadIconsAsync(connection, shape.HasIconData, token);
        }, new Dictionary<string, string>());

    /// <summary>
    ///     Every piece a listing reads from this folder, over a single connection.
    ///     <paramref name="agedBefore" /> is the moment before which a size counts as aged; zero asks
    ///     for no age check at all.
    /// </summary>
    public static Task<DirectoryIndex.MetadataSnapshot?> ReadMetadataAsync(string directory, long agedBefore) =>
        ReadAsync(directory, async (connection, token) =>
        {
            await using var transaction = connection.BeginTransaction(deferred: true);
            var metadata = await ReadMetadataOnConnectionAsync(directory, connection, agedBefore, token, transaction);
            await transaction.CommitAsync(token);
            return (DirectoryIndex.MetadataSnapshot?)metadata;
        }, null);

    /// <summary>
    ///     The saved listing and the rest of the index together. Both are read in one transaction,
    ///     so the reader takes one snapshot and can wait on a writer only once.
    /// </summary>
    public static Task<(List<FileEntry>? Entries, DirectoryIndex.MetadataSnapshot Metadata)>
        ReadCachedAsync(string directory, int limit = -1) =>
        ReadAsync(directory, async (connection, token) =>
        {
            await using var transaction = connection.BeginTransaction(deferred: true);

            // A damaged table must not take the saved listing down with it.
            var entries = await Try.Run(() => ReadListingOnConnectionAsync(connection, token, transaction, limit))
                .GetOrNull();

            // Painting from the saved listing never asks whether a number aged: only a live listing
            // has anything to compare an old size with.
            var metadata = await Try.Run(() =>
                    ReadMetadataOnConnectionAsync(directory, connection, 0, token, transaction))
                .GetOrElse(_ => Task.FromResult(DirectoryIndex.MetadataSnapshot.Empty));

            await Try.Run(() => transaction.CommitAsync(token));
            return (entries, metadata);
        }, (null, DirectoryIndex.MetadataSnapshot.Empty));

    private static async Task<DirectoryIndex.MetadataSnapshot> ReadMetadataOnConnectionAsync(string directory,
        SqliteConnection connection, long agedBefore, CancellationToken token = default,
        SqliteTransaction? transaction = null)
    {
        var shape = await ShapeAsync(directory, connection, token, transaction);

        var icons = await ReadIconsAsync(connection, shape.HasIconData, token, transaction);

        var sizes = new Dictionary<string, long>(PathComparison.Comparer);
        var stamps = new Dictionary<string, long>(PathComparison.Comparer);
        var aged = new HashSet<string>(PathComparison.Comparer);
        var counts = new Dictionary<string, long>(PathComparison.Comparer);
        var tags = new Dictionary<string, List<string>>(PathComparison.Comparer);
        Dictionary<string, string>? tagColors = null;
        DirectoryView? view = null;

        // One statement answers the sizes, the counts, the tags and the two settings rows. A folder
        // on a share charges for the statement rather than the row, and four tables used to be four
        // waits before the first line of the listing could be drawn.
        await using (var command = connection.CreateCommand())
        {
            command.Transaction = transaction;

            // Numbers an older shape wrote came from a walk that never counted the files below the
            // second level, so they are withheld until a write migrates the file; the column they
            // are read with does not exist before that, so the statement leaves them out.
            command.CommandText = shape.Current ? $"{SizesArm} UNION ALL {MetadataSql}" : MetadataSql;

            await using var reader = await command.ExecuteReaderAsync(token);
            while (await reader.ReadAsync(token))
            {
                var name = reader.GetString(1);

                switch (reader.GetString(0))
                {
                    case "size":
                        sizes[name] = reader.GetInt64(2);

                        // Zero is a row written before the column existed, which says nothing either way.
                        if (reader.GetInt64(3) != 0)
                            stamps[name] = reader.GetInt64(3);

                        if (DirectoryIndex.IsAged(reader.GetInt64(4), agedBefore))
                            aged.Add(name);

                        break;

                    case "count":
                        counts[name] = reader.GetInt64(2);
                        break;

                    case "tag":
                        if (TagsOf(reader.GetString(5)) is { Count: > 0 } list)
                            tags[name] = list;

                        break;

                    case "setting" when name == "view":
                        view = ViewOf(reader.GetString(5));
                        break;

                    case "setting":
                        tagColors = ColorsOf(reader.GetString(5));
                        break;
                }
            }
        }

        return new(icons, sizes, view, tags, tagColors ?? [], counts, stamps, aged);
    }

    /// <summary>Icons of one directory, as the row shape of the file allows.</summary>
    private static async Task<Dictionary<string, string>> ReadIconsAsync(SqliteConnection connection, bool hasData,
        CancellationToken token, SqliteTransaction? transaction = null) =>
        await ReadOnConnectionAsync(connection,
            hasData ? "SELECT name, source, mime, data FROM icons" : "SELECT name, source FROM icons",
            async reader =>
            {
                var icons = new Dictionary<string, string>(PathComparison.Comparer);

                while (await reader.ReadAsync(token))
                {
                    var source = hasData
                        ? IconSourceCodec.Read(reader, 1, 2, 3)
                        : reader.IsDBNull(1) ? null : reader.GetString(1);

                    if (source is not null)
                        icons[reader.GetString(0)] = source;
                }

                return icons;
            }, token: token, transaction: transaction);

    /// <summary>A JSON column read as "nothing there" when the row no longer parses.</summary>
    private static DirectoryView? ViewOf(string json) =>
        Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.DirectoryView)).GetOrNull();

    private static Dictionary<string, string>? ColorsOf(string json) =>
        Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.DictionaryStringString)).GetOrNull();

    private static List<string>? TagsOf(string json) =>
        Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.ListString)).GetOrNull();

    /// <summary>Cached sizes of the entries of a directory, by entry name.</summary>
    public static Task<Dictionary<string, long>> SizesAsync(string directory) =>
        ReadAsync(directory, async (connection, token) =>
            (await ShapeAsync(directory, connection, token)).Current
                ? await ReadOnConnectionAsync(connection, "SELECT name, bytes FROM sizes", async reader =>
                {
                    var sizes = new Dictionary<string, long>(PathComparison.Comparer);

                    while (await reader.ReadAsync(token))
                        sizes[reader.GetString(0)] = reader.GetInt64(1);

                    return sizes;
                }, token: token)
                : new Dictionary<string, long>(),
            new Dictionary<string, long>());

    /// <summary>
    ///     The cached size of each entry with the moment that entry last changed and the moment the
    ///     number was written; what a walk needs to tell a number it can trust from one it cannot.
    /// </summary>
    public static Task<Dictionary<string, (long Size, long Stamp, long ComputedAt)>> CachedSizesAsync(
        string directory) =>
        ReadAsync(directory, async (connection, token) =>
            (await ShapeAsync(directory, connection, token)).Current
                ? await ReadOnConnectionAsync(connection,
                    "SELECT name, bytes, stamp, computed_at FROM sizes",
                    async reader =>
                    {
                        var sizes = new Dictionary<string, (long, long, long)>(PathComparison.Comparer);

                        while (await reader.ReadAsync(token))
                            sizes[reader.GetString(0)] =
                                (reader.GetInt64(1), reader.GetInt64(2), reader.GetInt64(3));

                        return sizes;
                    }, token: token)
                : new Dictionary<string, (long Size, long Stamp, long ComputedAt)>(),
            new Dictionary<string, (long Size, long Stamp, long ComputedAt)>());

    /// <summary>The last listing saved for this directory, or null when it was never cached.</summary>
    public static Task<List<FileEntry>?> ListingAsync(string directory) =>
        ReadAsync<List<FileEntry>?>(directory, async (connection, token) =>
        {
            await using var transaction = connection.BeginTransaction(deferred: true);
            var entries = await ReadListingOnConnectionAsync(connection, token, transaction);
            await transaction.CommitAsync(token);
            return entries;
        }, null);

    /// <summary>The saved rows, or null when this directory has never been listed through the index.</summary>
    private static async Task<List<FileEntry>?> ReadListingOnConnectionAsync(SqliteConnection connection,
        CancellationToken token = default, SqliteTransaction? transaction = null, int limit = -1)
    {
        var saved = await ReadOnConnectionAsync(connection, "SELECT value FROM meta WHERE key = 'listing'",
            async reader => await reader.ReadAsync(token) ? reader.GetString(0) : null, token: token,
            transaction: transaction);

        if (saved is null)
            return null;

        // Rows are read synchronously: Microsoft.Data.Sqlite runs its async API on the calling thread,
        // so awaiting every row only allocates one task per row. The rows were inserted in listing
        // order, so rowid keeps that order without sorting every row on each read.
        var sql = "SELECT name, path, is_directory, size, modified, is_hidden, is_system, icon_source, " +
                  "created, link_target, link_valid, link_count FROM listing ORDER BY rowid" +
                  (limit >= 0 ? " LIMIT $limit" : "");

        return ReadOnConnection(connection, sql,
            reader =>
            {
                var entries = new List<FileEntry>();

                while (reader.Read())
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
            }, limit >= 0 ? command => command.Parameters.AddWithValue("$limit", limit) : null, transaction);
    }

    /// <summary>Stores the complete listing, hidden and system entries included.</summary>
    public static Task<bool> SaveListingAsync(string directory, IReadOnlyList<FileEntry> entries) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using (var clear = connection.CreateCommand())
            {
                clear.Transaction = transaction;
                clear.CommandText = "DELETE FROM listing";
                await clear.ExecuteNonQueryAsync(token);
            }

            await using (var insert = connection.CreateCommand())
            {
                insert.Transaction = transaction;
                insert.CommandText =
                    "INSERT INTO listing (name, path, is_directory, size, modified, is_hidden, is_system, " +
                    "icon_source, created, link_target, link_valid, link_count) " +
                    "VALUES ($name, $path, $directory, $size, $modified, $hidden, $system, $icon, " +
                    "$created, $target, $valid, $links)";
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

                foreach (var entry in entries)
                {
                    name.Value = entry.Name;
                    path.Value = entry.FullPath;
                    isDirectory.Value = entry.IsDirectory ? 1 : 0;
                    size.Value = entry.Size;
                    modified.Value = entry.Modified;
                    hidden.Value = entry.IsHidden ? 1 : 0;
                    system.Value = entry.IsSystem ? 1 : 0;
                    // The icon table is the cache; repeating a data URL in every listing row would
                    // only make the file larger.
                    icon.Value = DBNull.Value;
                    created.Value = entry.Created;
                    target.Value = entry.LinkTarget is null ? DBNull.Value : entry.LinkTarget;
                    valid.Value = entry.LinkValid is null ? DBNull.Value : entry.LinkValid.Value ? 1 : 0;
                    links.Value = entry.LinkCount;
                    // Synchronous on purpose: the async overload allocates a task per row and
                    // then runs it on this very thread.
                    insert.ExecuteNonQuery();
                }
            }

            await using (var mark = connection.CreateCommand())
            {
                mark.Transaction = transaction;
                mark.CommandText = "INSERT INTO meta (key, value) VALUES ('listing', $now) " +
                                   "ON CONFLICT(key) DO UPDATE SET value = excluded.value";
                mark.Parameters.AddWithValue("$now", DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
                await mark.ExecuteNonQueryAsync(token);
            }

            // Sizes and counts are a cache of entries that are here now; the entries that left with
            // a delete are not worth remembering, and a stale name would only ride along in every
            // listing the interface asks for. Tags are the user's own words and stay untouched.
            await using (var prune = connection.CreateCommand())
            {
                prune.Transaction = transaction;
                prune.CommandText =
                    "DELETE FROM sizes WHERE name NOT IN (SELECT name FROM listing); " +
                    "DELETE FROM counts WHERE name NOT IN (SELECT name FROM listing)";
                await prune.ExecuteNonQueryAsync(token);
            }
        });

    /// <summary>Everything the folder has collected, for the move to the central database.</summary>
    public static async Task<IndexSnapshot?> SnapshotAsync(string directory)
    {
        if (!File.Exists(PathFor(directory)))
            return null;

        // A database that cannot be opened must not be imported as "empty" and then deleted.
        await using var connection = (await Database(directory, false).OpenReadAsync()).GetOrNull();
        if (connection is null)
            return null;

        return new(
            await ListingAsync(directory),
            await IconsAsync(directory),
            await SizesAsync(directory),
            await CountsAsync(directory),
            await ViewAsync(directory),
            await StampsAsync(directory),
            await TagsAsync(directory),
            await MetaEntriesAsync(directory),
            await TagColorsAsync(directory));
    }

    /// <summary>
    ///     When each entry's folder last changed, by entry name, so the move to the central database
    ///     keeps the timestamps a listing compares with. Rows written before v7 are left out.
    /// </summary>
    public static Task<Dictionary<string, long>> StampsAsync(string directory) =>
        ReadAsync(directory, async (connection, token) =>
        {
            if (!(await ShapeAsync(directory, connection, token)).Current)
                return new Dictionary<string, long>(PathComparison.Comparer);

            return await ReadOnConnectionAsync(connection, "SELECT name, stamp FROM sizes", async reader =>
            {
                var values = new Dictionary<string, long>(PathComparison.Comparer);

                while (await reader.ReadAsync(token))
                    if (reader.GetInt64(1) != 0)
                        values[reader.GetString(0)] = reader.GetInt64(1);

                return values;
            }, token: token);
        }, new Dictionary<string, long>(PathComparison.Comparer));

    /// <summary>How this directory is stored to be shown, or null when it inherits the default.</summary>
    public static Task<DirectoryView?> ViewAsync(string directory) =>
        ReadAsync<DirectoryView?>(directory, async (connection, token) =>
            await ReadOnConnectionAsync(connection, "SELECT value FROM settings WHERE key = 'view'",
                async reader => await reader.ReadAsync(token) ? ViewOf(reader.GetString(0)) : null,
                token: token), null);

    /// <summary>Stores this directory's own view settings, so it opens the same way next time.</summary>
    public static Task<bool> SaveViewAsync(string directory, DirectoryView view) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = "INSERT INTO settings (key, value) VALUES ('view', $value) " +
                                  "ON CONFLICT(key) DO UPDATE SET value = excluded.value";
            command.Parameters.AddWithValue("$value",
                JsonSerializer.Serialize(view, AppJsonContext.Default.DirectoryView));
            await command.ExecuteNonQueryAsync(token);
        });

    /// <summary>Every entry that has tags, by entry name.</summary>
    public static Task<Dictionary<string, List<string>>> TagsAsync(string directory) =>
        ReadAsync(directory, async (connection, token) =>
            await ReadOnConnectionAsync(connection, "SELECT name, tags FROM tags", async reader =>
            {
                var tags = new Dictionary<string, List<string>>(PathComparison.Comparer);

                while (await reader.ReadAsync(token))
                    if (TagsOf(reader.GetString(1)) is { Count: > 0 } list)
                        tags[reader.GetString(0)] = list;

                return tags;
            }, token: token), []);

    /// <summary>One value from the folder's free-form metadata; empty when the key is not set.</summary>
    public static Task<string> MetaAsync(string directory, string key) =>
        ReadAsync(directory, async (connection, token) =>
            await ReadOnConnectionAsync(connection, "SELECT value FROM meta WHERE key = $key",
                async reader => await reader.ReadAsync(token) ? reader.GetString(0) : "",
                command => command.Parameters.AddWithValue("$key", key), token), "");

    /// <summary>Every metadata row except the listing timestamp, which the central index tracks itself.</summary>
    private static Task<Dictionary<string, string>> MetaEntriesAsync(string directory) =>
        ReadAsync(directory, async (connection, token) =>
            await ReadOnConnectionAsync(connection, "SELECT key, value FROM meta WHERE key <> 'listing'",
                async reader =>
                {
                    var values = new Dictionary<string, string>(StringComparer.Ordinal);

                    while (await reader.ReadAsync(token))
                        values[reader.GetString(0)] = reader.GetString(1);

                    return values;
                }, token: token), new Dictionary<string, string>(StringComparer.Ordinal));

    /// <summary>Stores one metadata value; an empty value removes the row.</summary>
    public static Task<bool> SetMetaAsync(string directory, string key, string value) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = value.Length == 0
                ? "DELETE FROM meta WHERE key = $key"
                : "INSERT INTO meta (key, value) VALUES ($key, $value) " +
                  "ON CONFLICT(key) DO UPDATE SET value = excluded.value";

            command.Parameters.AddWithValue("$key", key);
            if (value.Length > 0)
                command.Parameters.AddWithValue("$value", value);

            await command.ExecuteNonQueryAsync(token);
        });

    /// <summary>Replaces one entry's tags; an empty list removes the row.</summary>
    public static Task<bool> SetTagsAsync(string directory, string name, IReadOnlyList<string> tags) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = tags.Count == 0
                ? "DELETE FROM tags WHERE name = $name"
                : "INSERT INTO tags (name, tags) VALUES ($name, $tags) " +
                  "ON CONFLICT(name) DO UPDATE SET tags = excluded.tags";

            command.Parameters.AddWithValue("$name", name);
            if (tags.Count > 0)
                command.Parameters.AddWithValue("$tags",
                    JsonSerializer.Serialize(tags.ToList(), AppJsonContext.Default.ListString));

            await command.ExecuteNonQueryAsync(token);
        });

    /// <summary>Removes one tag from every entry in a folder's index.</summary>
    public static Task<bool> RemoveTagAsync(string directory, string tag) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            foreach (var (name, tags) in await ReadTagRowsAsync(connection, transaction, tag, token))
            {
                tags.RemoveAll(value => string.Equals(value, tag, StringComparison.OrdinalIgnoreCase));

                await using var command = connection.CreateCommand();
                command.Transaction = transaction;
                command.CommandText = tags.Count == 0
                    ? "DELETE FROM tags WHERE name = $name"
                    : "UPDATE tags SET tags = $tags WHERE name = $name";

                command.Parameters.AddWithValue("$name", name);
                if (tags.Count > 0)
                    command.Parameters.AddWithValue("$tags",
                        JsonSerializer.Serialize(tags, AppJsonContext.Default.ListString));

                await command.ExecuteNonQueryAsync(token);
            }

            // A color left behind would resurrect the deleted tag the next time the folder is
            // listed, so the settings row is cleaned in the same transaction.
            await using var read = connection.CreateCommand();
            read.Transaction = transaction;
            read.CommandText = "SELECT value FROM settings WHERE key = 'tag_colors'";

            var raw = await read.ExecuteScalarAsync(token) as string;
            var colors = raw is null
                ? null
                : Try.Run(() => JsonSerializer.Deserialize(raw,
                    AppJsonContext.Default.DictionaryStringString)).GetOrNull();

            var key = colors?.Keys.FirstOrDefault(value =>
                string.Equals(value, tag, StringComparison.OrdinalIgnoreCase));

            if (colors is null || key is null)
                return;

            colors.Remove(key);
            await SetTagColorsAsync(connection, transaction, colors, token);
        });

    /// <summary>
    ///     Moves everything the folder remembers about one entry to its new name: the cached size and
    ///     count, an icon override, its tags, its rating and its comment. Without this a rename leaves
    ///     the data under a name nothing lists any more, which is where the old rows came from.
    /// </summary>
    public static Task<bool> RenameAsync(string directory, string name, string next) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            foreach (var table in new[] { "sizes", "counts", "icons", "tags" })
            {
                await using var command = connection.CreateCommand();
                command.Transaction = transaction;
                command.CommandText = $"UPDATE OR REPLACE {table} SET name = $next WHERE name = $name";
                command.Parameters.AddWithValue("$name", name);
                command.Parameters.AddWithValue("$next", next);
                await command.ExecuteNonQueryAsync(token);
            }

            // The rating and the comment live under a key that carries the entry's name.
            foreach (var prefix in new[] { "rating:", "comment:" })
            {
                await using var command = connection.CreateCommand();
                command.Transaction = transaction;
                command.CommandText = "UPDATE OR REPLACE meta SET key = $next WHERE key = $old";
                command.Parameters.AddWithValue("$old", prefix + name);
                command.Parameters.AddWithValue("$next", prefix + next);
                await command.ExecuteNonQueryAsync(token);
            }

            // The saved listing still names the entry that just moved; the next listing writes it
            // again under the new name, and until then it is better missing than wrong.
            await using (var stale = connection.CreateCommand())
            {
                stale.Transaction = transaction;
                stale.CommandText = "DELETE FROM listing WHERE name = $name";
                stale.Parameters.AddWithValue("$name", name);
                await stale.ExecuteNonQueryAsync(token);
            }
        });

    /// <summary>Renames one tag in every entry and color in a folder's index.</summary>
    public static Task<bool> RenameTagAsync(string directory, string tag, string next) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            foreach (var (name, tags) in await ReadTagRowsAsync(connection, transaction, tag, token))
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
                command.CommandText = "UPDATE tags SET tags = $tags WHERE name = $name";
                command.Parameters.AddWithValue("$tags",
                    JsonSerializer.Serialize(renamed, AppJsonContext.Default.ListString));
                command.Parameters.AddWithValue("$name", name);
                await command.ExecuteNonQueryAsync(token);
            }

            // The color is a separate settings row; move its key with the tag so the picker keeps
            // showing the same color under the new name.
            await using var read = connection.CreateCommand();
            read.Transaction = transaction;
            read.CommandText = "SELECT value FROM settings WHERE key = 'tag_colors'";

            var raw = await read.ExecuteScalarAsync(token) as string;
            var colors = raw is null
                ? null
                : Try.Run(() => JsonSerializer.Deserialize(raw,
                    AppJsonContext.Default.DictionaryStringString)).GetOrNull();

            var key = colors?.Keys.FirstOrDefault(value =>
                string.Equals(value, tag, StringComparison.OrdinalIgnoreCase));

            if (colors is null || key is null)
                return;

            var color = colors[key];
            colors.Remove(key);

            if (!colors.Keys.Any(value => string.Equals(value, next, StringComparison.OrdinalIgnoreCase)))
                colors[next] = color;

            await SetTagColorsAsync(connection, transaction, colors, token);
        });

    private static async Task<List<(string Name, List<string> Tags)>> ReadTagRowsAsync(
        SqliteConnection connection, SqliteTransaction transaction, string tag, CancellationToken token)
    {
        var rows = new List<(string Name, List<string> Tags)>();

        await using var read = connection.CreateCommand();
        read.Transaction = transaction;
        read.CommandText = "SELECT name, tags FROM tags";

        await using var reader = await read.ExecuteReaderAsync(token);
        while (await reader.ReadAsync(token))
            if (TagsOf(reader.GetString(1)) is { Count: > 0 } tags
                && tags.Contains(tag, StringComparer.OrdinalIgnoreCase))
                rows.Add((reader.GetString(0), tags));

        return rows;
    }

    private static async Task SetTagColorsAsync(SqliteConnection connection, SqliteTransaction transaction,
        IReadOnlyDictionary<string, string> colors, CancellationToken token)
    {
        await using var write = connection.CreateCommand();
        write.Transaction = transaction;
        write.CommandText = colors.Count == 0
            ? "DELETE FROM settings WHERE key = 'tag_colors'"
            : "UPDATE settings SET value = $value WHERE key = 'tag_colors'";

        if (colors.Count > 0)
            write.Parameters.AddWithValue("$value",
                JsonSerializer.Serialize(colors, AppJsonContext.Default.DictionaryStringString));

        await write.ExecuteNonQueryAsync(token);
    }

    /// <summary>The color each tag was given, by tag name.</summary>
    public static Task<Dictionary<string, string>> TagColorsAsync(string directory) =>
        ReadAsync(directory, async (connection, token) =>
            await ReadOnConnectionAsync(connection, "SELECT value FROM settings WHERE key = 'tag_colors'",
                async reader => await reader.ReadAsync(token) ? ColorsOf(reader.GetString(0)) : null,
                token: token) ?? [], []);

    /// <summary>Stores the color of every tag in the folder, so chips keep their colors.</summary>
    public static Task<bool> SaveTagColorsAsync(string directory, IReadOnlyDictionary<string, string> colors) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = "INSERT INTO settings (key, value) VALUES ('tag_colors', $value) " +
                                  "ON CONFLICT(key) DO UPDATE SET value = excluded.value";
            command.Parameters.AddWithValue("$value",
                JsonSerializer.Serialize(colors.ToDictionary(pair => pair.Key, pair => pair.Value),
                    AppJsonContext.Default.DictionaryStringString));
            await command.ExecuteNonQueryAsync(token);
        });

    /// <summary>How many entries each child directory holds, as last counted.</summary>
    public static Task<Dictionary<string, long>> CountsAsync(string directory) =>
        ReadAsync(directory, async (connection, token) =>
            await ReadOnConnectionAsync(connection, "SELECT name, count FROM counts", async reader =>
            {
                var counts = new Dictionary<string, long>(PathComparison.Comparer);

                while (await reader.ReadAsync(token))
                    counts[reader.GetString(0)] = reader.GetInt64(1);

                return counts;
            }, token: token), []);

    /// <summary>Stores how many entries a child directory holds.</summary>
    public static Task<bool> SetCountAsync(string directory, string name, long count) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = "INSERT INTO counts (name, count, computed_at) VALUES ($name, $count, $now) " +
                                  "ON CONFLICT(name) DO UPDATE SET count = excluded.count, computed_at = excluded.computed_at";
            command.Parameters.AddWithValue("$name", name);
            command.Parameters.AddWithValue("$count", count);
            command.Parameters.AddWithValue("$now", DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
            await command.ExecuteNonQueryAsync(token);
        });

    /// <summary>
    ///     Folds the WAL back into the main file, so a folder copied or inspected afterwards is
    ///     complete. Called when the folder leaves the screen; a database without a WAL is a no-op.
    /// </summary>
    public static async Task CheckpointAsync(string directory)
    {
        if (Unusable.ContainsKey(directory) || !File.Exists(PathFor(directory)))
            return;

        var gate = WriteGates.GetOrAdd(directory, _ => new SemaphoreSlim(1, 1));
        await gate.WaitAsync();

        try
        {
            MarkWrite(directory);
            var stamp = RepairStamp(directory, FolderStamp(directory));

            var result = await Database(directory, true).ExclusiveAsync(async token =>
            {
                // The import may have deleted the file while this waited for the gate.
                if (!File.Exists(PathFor(directory)))
                    return false;

                var opened = await Database(directory, true).OpenWriteAsync(token);
                if (!opened.TryGet(out var connection))
                    return false;

                await using (connection)
                {
                    await using var command = connection.CreateCommand();
                    command.CommandText = "PRAGMA wal_checkpoint(TRUNCATE)";
                    await command.ExecuteNonQueryAsync(token);
                }

                return true;
            });

            KeepFolderStamp(directory, stamp);
            result.OnFailure(ex => Log.Debug(ex, "Could not checkpoint the index of {Directory}", directory));
        }
        finally
        {
            gate.Release();
        }
    }

    /// <summary>Removes the per-folder database after its data was moved elsewhere.</summary>
    public static async Task DeleteFilesAsync(string directory)
    {
        var gate = WriteGates.GetOrAdd(directory, _ => new SemaphoreSlim(1, 1));
        await gate.WaitAsync();

        try
        {
            MarkWrite(directory);
            var stamp = RepairStamp(directory, FolderStamp(directory));

            var result = await Database(directory, true).ExclusiveAsync(async token =>
            {
                foreach (var suffix in new[]
                         {
                             "", "-wal", "-shm"
                         })
                {
                    var path = PathFor(directory) + suffix;
                    await Task.Run(() => Try.Run(() =>
                    {
                        if (!File.Exists(path))
                            return;

                        // Hidden and System do not block a delete; ReadOnly does. The app never writes
                        // a read-only index, but one copied from elsewhere may carry the flag.
                        var attributes = File.GetAttributes(path);
                        if (attributes.HasFlag(FileAttributes.ReadOnly))
                            File.SetAttributes(path, attributes & ~FileAttributes.ReadOnly);

                        File.Delete(path);
                    }).OnFailure(ex => Log.Debug(ex, "Could not remove {Path}", path)));
                }

                // The copies a sync tool made of the index are junk left behind by the same file.
                await Task.Run(() =>
                {
                    foreach (var copy in Directory.EnumerateFiles(directory, $"{ConflictPrefix}*"))
                        Try.Run(() =>
                        {
                            var attributes = File.GetAttributes(copy);
                            if (attributes.HasFlag(FileAttributes.ReadOnly))
                                File.SetAttributes(copy, attributes & ~FileAttributes.ReadOnly);

                            File.Delete(copy);
                        }).OnFailure(ex => Log.Debug(ex, "Could not remove {Path}", copy));
                });

                Unusable.TryRemove(directory, out _);
                return true;
            });

            result.OnFailure(ex => Log.Debug(ex, "Could not remove the index of {Directory}", directory));

            // The file is gone, so nothing that was remembered about its schema or about its data
            // still describes anything.
            ForgetShape(directory);
            KeepFolderStamp(directory, stamp);
        }
        finally
        {
            gate.Release();
        }
    }

    /// <summary>
    ///     Re-applies the Windows attributes of an index that may have arrived from another system
    ///     (a folder copied from Linux keeps the file but not the hidden/system marking).
    /// </summary>
    public static void EnsureHidden(string directory)
    {
        if (!OperatingSystem.IsWindows() || !Checked.TryAdd(directory, true))
            return;

        foreach (var suffix in new[] { "", "-wal", "-shm" })
        {
            var path = PathFor(directory) + suffix;

            Try.Run(() =>
            {
                if (!File.Exists(path))
                    return;

                var attributes = File.GetAttributes(path);
                var wanted = attributes | FileAttributes.Hidden | FileAttributes.System;

                if (wanted != attributes)
                    File.SetAttributes(path, wanted);
            }).OnFailure(ex => Log.Debug(ex, "Could not hide {Path}", path));
        }
    }

    /// <summary>Offloads the attribute check; it only touches the disk the first time.</summary>
    public static Task EnsureHiddenAsync(string directory) => Task.Run(() => EnsureHidden(directory));

    /// <summary>
    ///     Stores the sizes of several entries in one transaction, each with the timestamp of the
    ///     folder it measured, so a later listing can tell that the number is behind the disk. The
    ///     row is written on every measurement, because "measured at" is what keeps a size from being
    ///     walked again before it has aged.
    /// </summary>
    public static Task<bool> SetSizesAsync(string directory, IReadOnlyDictionary<string, MeasuredValue> sizes)
    {
        if (sizes.Count == 0)
            return Task.FromResult(true);

        return WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText =
                "INSERT INTO sizes (name, bytes, computed_at, stamp) VALUES ($name, $bytes, $now, $stamp) " +
                "ON CONFLICT(name) DO UPDATE SET bytes = excluded.bytes, computed_at = excluded.computed_at, " +
                "stamp = excluded.stamp";

            var name = command.Parameters.Add("$name", SqliteType.Text);
            var bytes = command.Parameters.Add("$bytes", SqliteType.Integer);
            var stamp = command.Parameters.Add("$stamp", SqliteType.Integer);
            command.Parameters.AddWithValue("$now", DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());

            foreach (var (entry, measured) in sizes)
            {
                name.Value = entry;
                bytes.Value = measured.Value;
                stamp.Value = measured.Stamp;
                await command.ExecuteNonQueryAsync(token);
            }
        });
    }

    /// <summary>Stores the item counts of several entries in one transaction.</summary>
    public static Task<bool> SetCountsAsync(string directory, IReadOnlyDictionary<string, long> counts) =>
        SetValuesAsync(directory, "counts", "count", counts);

    private static Task<bool> SetValuesAsync(string directory, string table, string column,
        IReadOnlyDictionary<string, long> values)
    {
        if (values.Count == 0)
            return Task.FromResult(true);

        return WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = $"INSERT INTO {table} (name, {column}, computed_at) VALUES ($name, $value, $now) " +
                                  $"ON CONFLICT(name) DO UPDATE SET {column} = excluded.{column}, " +
                                  "computed_at = excluded.computed_at " +
                                  $"WHERE {column} <> excluded.{column}";

            var name = command.Parameters.Add("$name", SqliteType.Text);
            var value = command.Parameters.Add("$value", SqliteType.Integer);
            command.Parameters.AddWithValue("$now", DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());

            foreach (var (entry, number) in values)
            {
                name.Value = entry;
                value.Value = number;
                await command.ExecuteNonQueryAsync(token);
            }
        });
    }

    /// <summary>Stores an icon source for one entry; a null source removes the override.</summary>
    public static Task<bool> SetIconAsync(string directory, string name, string? source) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;

            if (source is null)
            {
                command.CommandText = "DELETE FROM icons WHERE name = $name";
                command.Parameters.AddWithValue("$name", name);
            }
            else if (IconSourceCodec.Decode(source) is { } icon)
            {
                command.CommandText =
                    "INSERT INTO icons (name, source, kind, mime, data) " +
                    "VALUES ($name, '', 'data', $mime, $data) " +
                    "ON CONFLICT(name) DO UPDATE SET source = '', kind = 'data', " +
                    "mime = excluded.mime, data = excluded.data";
                command.Parameters.AddWithValue("$name", name);
                command.Parameters.AddWithValue("$mime", icon.Mime);
                command.Parameters.AddWithValue("$data", icon.Data);
            }
            else
            {
                command.CommandText =
                    "INSERT INTO icons (name, source, kind, mime, data) " +
                    "VALUES ($name, $source, 'text', NULL, NULL) " +
                    "ON CONFLICT(name) DO UPDATE SET source = excluded.source, kind = 'text', " +
                    "mime = NULL, data = NULL";
                command.Parameters.AddWithValue("$name", name);
                command.Parameters.AddWithValue("$source", source);
            }

            await command.ExecuteNonQueryAsync(token);
        });

    public static Task<bool> SetSizeAsync(string directory, string name, long bytes) =>
        WriteAsync(directory, async (connection, transaction, token) =>
        {
            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = "INSERT INTO sizes (name, bytes, computed_at, stamp) VALUES ($name, $bytes, $now, 0) " +
                                  "ON CONFLICT(name) DO UPDATE SET bytes = excluded.bytes, computed_at = excluded.computed_at, " +
                                  "stamp = 0";
            command.Parameters.AddWithValue("$name", name);
            command.Parameters.AddWithValue("$bytes", bytes);
            command.Parameters.AddWithValue("$now", DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
            await command.ExecuteNonQueryAsync(token);
        });

    // ---- plumbing ----

    private static async Task<T> ReadAsync<T>(string directory,
        Func<SqliteConnection, CancellationToken, Task<T>> read, T fallback)
    {
        if (Unusable.ContainsKey(directory))
            return fallback;

        // Opening the index is a read: it neither creates nor changes anything in the folder, so the
        // folder's own timestamp is left alone here. Reading and writing it cost two round trips on
        // a share, and doing that on every listing is what made a folder look busy while browsed.
        var result = await Database(directory, false).ReadAsync(read);

        // A remembered schema is only wrong when something else replaced the file under it. Asking
        // again and repeating the read once keeps that from costing the whole listing.
        if (result.Exception is { } stale && IsStaleSchema(stale) && ForgetShape(directory))
            result = await Database(directory, false).ReadAsync(read);

        if (result.Exception is { } exception)
        {
            // A missing table or column is an old schema; the next write migrates it. Marking the
            // folder unusable here would stop that write from ever happening.
            if (IsCorrupt(exception))
                await RecoverAsync(directory);
            else if (IsPermanentReadFailure(exception))
                Unusable[directory] = true;

            Log.Debug(exception, "Could not read the index of {Directory}", directory);
        }

        return result.GetOrElse(_ => fallback);
    }

    /// <summary>
    ///     A statement that no longer fits the file it was built for: the remembered shape of the
    ///     index is out of date, which is the one thing a repeated read can fix.
    /// </summary>
    private static bool IsStaleSchema(Exception exception) =>
        exception is SqliteException { SqliteErrorCode: 1 } sqlite
        && (sqlite.Message.Contains("no such column", StringComparison.OrdinalIgnoreCase)
            || sqlite.Message.Contains("no such table", StringComparison.OrdinalIgnoreCase));

    private static bool IsCorrupt(Exception exception) =>
        exception is SqliteException sqlite && (sqlite.SqliteErrorCode & 0xFF) is 11 or 26;

    private static bool IsPermanentReadFailure(Exception exception) =>
        exception is IOException || IsCorrupt(exception) ||
        exception is SqliteException sqlite && (sqlite.SqliteErrorCode & 0xFF) is 10;

    /// <summary>
    ///     Tries to repair a corrupt index, then removes it when the main file cannot be read. The
    ///     data is a cache plus tags; a corrupt file is not something a user can repair by hand, so
    ///     the next write starts a fresh one instead.
    /// </summary>
    private static async Task RecoverAsync(string directory)
    {
        // Tags are the one thing in the file the user typed, so a reset carries them over.
        var tags = await ReadTagsDirectAsync(directory);
        MarkWrite(directory);
        var stamp = RepairStamp(directory, FolderStamp(directory));

        var result = await Database(directory, true).ExclusiveAsync(async token =>
        {
            var path = PathFor(directory);
            if (!File.Exists(path))
            {
                DeleteSideFiles(directory);
                return false;
            }

            // A stale -shm is the cheapest thing to lose: SQLite rebuilds it from -wal.
            DeleteIndexFile(path + "-shm");

            if (await IntegrityOkAsync(directory, token))
            {
                Log.Information("Recovered the index of {Directory} by rebuilding its WAL side files",
                    directory);
                Unusable.TryRemove(directory, out _);
                return true;
            }

            // The main file may still be readable once a broken WAL is out of the way.
            DeleteIndexFile(path + "-wal");

            if (await IntegrityOkAsync(directory, token))
            {
                Log.Information("Recovered the index of {Directory} by discarding its WAL", directory);
                Unusable.TryRemove(directory, out _);
                return true;
            }

            DeleteIndexFile(path);
            DeleteSideFiles(directory);
            Unusable.TryRemove(directory, out _);
            Log.Warning("The index of {Directory} was corrupt and has been reset", directory);
            return false;
        });

        var recovered = result.GetOrElse(_ => false);

        // Side files were rebuilt or the file was reset; whatever the schema answered before was
        // about a file that no longer exists in that shape.
        ForgetShape(directory);
        KeepFolderStamp(directory, stamp);

        // A read-only volume cannot delete the broken file; keep it out of the way for this session.
        if (!recovered && File.Exists(PathFor(directory)))
            Unusable[directory] = true;

        if (!recovered && tags.Count > 0)
            foreach (var (name, list) in tags)
                await SetTagsAsync(directory, name, list);
    }

    /// <summary>Reads the tags without going through the code that resets a broken index.</summary>
    private static async Task<Dictionary<string, List<string>>> ReadTagsDirectAsync(string directory)
    {
        var result = await Database(directory, false).ReadAsync(async (connection, token) =>
        {
            var tags = new Dictionary<string, List<string>>(PathComparison.Comparer);

            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT name, tags FROM tags";

            await using var reader = await command.ExecuteReaderAsync(token);
            while (await reader.ReadAsync(token))
                if (TagsOf(reader.GetString(1)) is { Count: > 0 } list)
                    tags[reader.GetString(0)] = list;

            return tags;
        });

        return result.GetOrElse(_ => []);
    }

    private static async Task<bool> IntegrityOkAsync(string directory, CancellationToken token)
    {
        var opened = await Database(directory, true).OpenWriteAsync(token);
        if (!opened.TryGet(out var connection))
            return false;

        try
        {
            await using (connection)
            {
                await using var check = connection.CreateCommand();
                check.CommandText = "PRAGMA integrity_check";

                if (await check.ExecuteScalarAsync(token) is not "ok")
                    return false;

                await using var checkpoint = connection.CreateCommand();
                checkpoint.CommandText = "PRAGMA wal_checkpoint(TRUNCATE)";
                await checkpoint.ExecuteNonQueryAsync(token);
                return true;
            }
        }
        catch (Exception exception)
        {
            Log.Debug(exception, "Could not check the integrity of {Directory}", directory);
            return false;
        }
    }

    private static void DeleteSideFiles(string directory)
    {
        DeleteIndexFile(PathFor(directory) + "-wal");
        DeleteIndexFile(PathFor(directory) + "-shm");
    }

    private static void DeleteIndexFile(string path)
    {
        Try.Run(() =>
        {
            if (!File.Exists(path))
                return;

            var attributes = File.GetAttributes(path);
            var writable = attributes & ~(FileAttributes.ReadOnly | FileAttributes.Hidden | FileAttributes.System);

            if (writable != attributes)
                File.SetAttributes(path, writable);

            File.Delete(path);
        }).OnFailure(ex => Log.Debug(ex, "Could not remove {Path}", path));
    }

    /// <summary>
    ///     The index lives inside the folder, so creating or growing it changes the folder's own
    ///     timestamp and makes it look freshly modified. The time is read before the write and put
    ///     back afterwards, so a folder only looks changed when its contents really changed.
    /// </summary>
    private static long FolderStamp(string directory) =>
        Try.Run(() => Directory.GetLastWriteTimeUtc(directory).Ticks).GetOrElse(_ => 0L);

    /// <summary>
    ///     Older versions left the folder's timestamp at the moment of the last index write. A time
    ///     from the last few minutes is therefore suspicious, and the newest entry is the closest
    ///     thing left to the folder's real time. An old timestamp is returned untouched, so a quiet
    ///     folder never pays for walking its entries.
    /// </summary>
    private static long RepairStamp(string directory, long stamp)
    {
        if (stamp <= 0 || DateTime.UtcNow.Ticks - stamp > TimeSpan.FromMinutes(10).Ticks)
            return stamp;

        // One look per folder per session is enough: a real change updates the timestamp after this.
        if (!Repaired.TryAdd(directory, true))
            return stamp;

        var newestFile = 0L;
        var newestAny = 0L;

        Try.Run(() =>
        {
            foreach (var entry in new DirectoryInfo(directory).EnumerateFileSystemInfos())
            {
                if (IsIndexFile(entry.Name))
                    continue;

                var ticks = entry.LastWriteTimeUtc.Ticks;
                newestAny = Math.Max(newestAny, ticks);

                if (entry is FileInfo)
                    newestFile = Math.Max(newestFile, ticks);
            }
        });

        // Files first: a subfolder may carry the same polluted time this repair is undoing.
        var newest = newestFile > 0 ? newestFile : newestAny;

        return newest > 0 && newest < stamp ? newest : stamp;
    }

    /// <summary>Folders whose old index-polluted timestamp was already repaired this session.</summary>
    private static readonly ConcurrentDictionary<string, bool> Repaired =
        new(PathComparison.Comparer);

    private static void RestoreFolderStamp(string directory, long ticks)
    {
        if (ticks <= 0)
            return;

        Try.Run(() =>
        {
            if (Directory.GetLastWriteTimeUtc(directory).Ticks != ticks)
                Directory.SetLastWriteTimeUtc(directory, new DateTime(ticks, DateTimeKind.Utc));
        }).OnFailure(ex => Log.Debug(ex, "Could not restore the timestamp of {Directory}", directory));
    }

    /// <summary>
    ///     SQLite creates and removes its WAL side files around a write, and those operations can
    ///     land just after the callback returns. A few delayed passes put the timestamp back once
    ///     the dust settles; after that the folder is quiet. Only a write pays for this: opening the
    ///     index for a read touches nothing in the folder, so a read no longer restores its time.
    /// </summary>
    private static void KeepFolderStamp(string directory, long ticks)
    {
        RestoreFolderStamp(directory, ticks);

        if (ticks <= 0)
            return;

        _ = Task.Run(async () =>
        {
            foreach (var delay in new[] { 700, 2000, 4000 })
            {
                await Task.Delay(delay);
                RestoreFolderStamp(directory, ticks);
            }
        });
    }

    /// <summary>
    ///     Index writes to one folder are serialized so two of them cannot snapshot the folder's
    ///     timestamp while the other one is in the middle of changing it.
    /// </summary>
    private static readonly ConcurrentDictionary<string, SemaphoreSlim> WriteGates =
        new(PathComparison.Comparer);

    /// <summary>
    ///     What the schema answered the last time it was asked. Both answers only change when this
    ///     process writes the file, so asking them on every listing buys a round trip for nothing —
    ///     which a folder on a share charges for every single statement.
    /// </summary>
    private static readonly ConcurrentDictionary<string, SchemaShape> Shapes =
        new(PathComparison.Comparer);

    /// <summary>The two answers a listing needs from the schema itself.</summary>
    private readonly record struct SchemaShape(bool Current, bool HasIconData);

    /// <summary>
    ///     Both answers in one row: the version stamp, and whether the icon table keeps its images as
    ///     bytes. A read accepts either layout instead of migrating, so an upgraded app cannot turn
    ///     opening a folder into a write.
    /// </summary>
    private const string ShapeSql =
        "SELECT COALESCE((SELECT user_version FROM pragma_user_version), 0), " +
        "EXISTS(SELECT 1 FROM pragma_table_info('icons') WHERE lower(name) = 'data')";

    /// <summary>
    ///     The sizes, as one statement a file of the current shape can answer; a listing reads them
    ///     with the counts, the tags and the settings in a single pass.
    /// </summary>
    private const string SizesArm = "SELECT 'size', name, bytes, stamp, computed_at, NULL FROM sizes";

    /// <summary>
    ///     Everything else a listing reads, as one statement: one row per key, with the first column
    ///     naming the table it came from and the last carrying the value that is not a number. Four
    ///     tables used to be four statements, which is four waits for a folder that lives on a share.
    /// </summary>
    private const string MetadataSql = """
        SELECT 'count', name, count, 0, computed_at, NULL FROM counts
        UNION ALL SELECT 'tag', name, 0, 0, 0, tags FROM tags
        UNION ALL SELECT 'setting', key, 0, 0, 0, value FROM settings WHERE key IN ('view', 'tag_colors')
        """;

    /// <summary>The shape of this folder's index, asked once and remembered while it stays current.</summary>
    private static async Task<SchemaShape> ShapeAsync(string directory, SqliteConnection connection,
        CancellationToken token = default, SqliteTransaction? transaction = null)
    {
        if (Shapes.TryGetValue(directory, out var known))
            return known;

        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = ShapeSql;

        await using var reader = await command.ExecuteReaderAsync(token);

        var shape = await reader.ReadAsync(token)
            ? new SchemaShape(reader.GetInt64(0) >= SchemaVersion, reader.GetInt64(1) != 0)
            : new SchemaShape(false, false);

        // Only a current file is worth remembering: an old one is migrated by the next write, and a
        // remembered "old" would keep withholding numbers a newer index already fixed.
        if (shape.Current)
            Shapes[directory] = shape;

        return shape;
    }

    /// <summary>
    ///     Forgets what the schema answered, because the file was written, replaced or reset. The
    ///     next read asks once, which also covers a migration that found the icon columns in place.
    /// </summary>
    private static bool ForgetShape(string directory)
    {
        var forgotten = Shapes.TryRemove(directory, out _);

        // A local write can add tags or details to an index that had none, so a decision not to
        // open it again has to go with the shape it was made from.
        DirectoryIndex.ForgetLocalAdds(directory);
        return forgotten;
    }

    private static async Task<T> ReadOnConnectionAsync<T>(SqliteConnection connection, string sql,
        Func<SqliteDataReader, Task<T>> read, Action<SqliteCommand>? bind = null,
        CancellationToken token = default, SqliteTransaction? transaction = null) where T : class?
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = sql;
        bind?.Invoke(command);

        await using var reader = await command.ExecuteReaderAsync(token);
        return await read(reader);
    }

    private static T ReadOnConnection<T>(SqliteConnection connection, string sql,
        Func<SqliteDataReader, T> read, Action<SqliteCommand>? bind = null,
        SqliteTransaction? transaction = null) where T : class?
    {
        using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = sql;
        bind?.Invoke(command);

        using var reader = command.ExecuteReader();
        return read(reader);
    }

    private static async Task<bool> WriteAsync(string directory,
        Func<SqliteConnection, SqliteTransaction, CancellationToken, Task> write)
    {
        if (!Directory.Exists(directory) || Unusable.ContainsKey(directory))
            return false;

        var gate = WriteGates.GetOrAdd(directory, _ => new SemaphoreSlim(1, 1));
        await gate.WaitAsync();

        try
        {
            // Writing the index changes the folder's own timestamp, which the watcher would report as
            // a change of the folder and list it again, which measures and writes once more. Remember
            // the write so that echo is ignored, and put the timestamp back afterwards so the folder
            // does not look freshly modified in every listing.
            MarkWrite(directory);
            var stamp = RepairStamp(directory, FolderStamp(directory));

            var result = await Database(directory, true).WriteAsync(async (connection, transaction, token) =>
            {
                await MigrateAsync(connection, transaction, token);
                await write(connection, transaction, token);
            });

            KeepFolderStamp(directory, stamp);

            if (result.IsSuccess)
            {
                // The migration ran in the same transaction, so what the schema answered before is
                // no longer what the file says.
                ForgetShape(directory);
                EnsureHidden(directory);
                return true;
            }

            if (result.Exception is { } exception)
            {
                if (IsCorrupt(exception))
                    await RecoverAsync(directory);
                else
                    Unusable[directory] = true;

                Log.Warning(exception, "Could not write to the index of {Directory}", directory);
            }

            return false;
        }
        finally
        {
            gate.Release();
        }
    }

    private static async Task MigrateAsync(SqliteConnection connection, SqliteTransaction transaction,
        CancellationToken token)
    {
        var version = await VersionAsync(connection, transaction, token);

        for (var step = version; step < SchemaVersion; step++)
        {
            // The icon columns were once written without the version stamp moving, so a step that
            // only adds columns has to check them instead of assuming they are missing.
            if (step == IconDataStep)
            {
                await EnsureIconDataAsync(connection, transaction, token);
                continue;
            }

            await using var command = connection.CreateCommand();
            command.Transaction = transaction;
            command.CommandText = Schema[step];
            await command.ExecuteNonQueryAsync(token);
        }

        if (version >= SchemaVersion)
            return;

        await using var stamp = connection.CreateCommand();
        stamp.Transaction = transaction;
        stamp.CommandText = $"PRAGMA user_version = {SchemaVersion}";
        await stamp.ExecuteNonQueryAsync(token);
    }

    /// <summary>The schema step that turned icon data URLs into bytes.</summary>
    private const int IconDataStep = 5;

    /// <summary>
    ///     Adds the icon byte columns one at a time, skipping the ones an earlier build already
    ///     wrote while its version stamp stayed behind.
    /// </summary>
    private static async Task EnsureIconDataAsync(SqliteConnection connection, SqliteTransaction transaction,
        CancellationToken token)
    {
        var columns = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        await using (var info = connection.CreateCommand())
        {
            info.Transaction = transaction;
            info.CommandText = "PRAGMA table_info(icons)";

            await using var reader = await info.ExecuteReaderAsync(token);
            while (await reader.ReadAsync(token))
                columns.Add(reader.GetString(1));
        }

        foreach (var (name, type) in new[] { ("kind", "TEXT"), ("mime", "TEXT"), ("data", "BLOB") })
        {
            if (columns.Contains(name))
                continue;

            await using var alter = connection.CreateCommand();
            alter.Transaction = transaction;
            alter.CommandText = $"ALTER TABLE icons ADD COLUMN {name} {type}";
            await alter.ExecuteNonQueryAsync(token);
        }
    }

    private static async Task<int> VersionAsync(SqliteConnection connection, SqliteTransaction transaction,
        CancellationToken token)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = "PRAGMA user_version";
        return Convert.ToInt32(await command.ExecuteScalarAsync(token) ?? 0);
    }

    private static SqliteDatabase Database(string directory, bool write) =>
        new(PathFor(directory), write ? WriteOptions : IndexFocus.Is(directory) ? FocusedReadOptions : ReadOptions);
}

/// <summary>A folder index loaded in memory so it can be copied into the central database.</summary>
internal sealed record IndexSnapshot(
    List<FileEntry>? Listing,
    Dictionary<string, string> Icons,
    Dictionary<string, long> Sizes,
    Dictionary<string, long> Counts,
    DirectoryView? View,
    Dictionary<string, long> Stamps,
    Dictionary<string, List<string>> Tags,
    Dictionary<string, string> Meta,
    Dictionary<string, string> TagColors);
