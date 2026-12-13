using System.Text.Json;
using System.Text.RegularExpressions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;

namespace YetAnotherFileManager.Services;

/// <summary>One member as the engine's index lists it.</summary>
/// <param name="Index">Its position in the index, which is what the extraction calls take.</param>
/// <param name="Name">The path inside the archive, with forward slashes.</param>
/// <param name="Modified">The modification time in Unix milliseconds, when the container stores one.</param>
/// <param name="Attributes">The container's own attribute word, which most formats leave at zero.</param>
internal sealed record ArchiveEntry(
    int Index,
    string Name,
    bool IsDirectory,
    long Size,
    long Compressed,
    string Method,
    bool Encrypted,
    long? Modified,
    uint Attributes);

/// <summary>An archive's index in the order the container holds it, and whether a member is protected.</summary>
internal sealed record ArchiveListing(IReadOnlyList<ArchiveEntry> Entries, bool Encrypted);

/// <summary>How far one member has been written: its bytes done out of its total.</summary>
internal readonly record struct ArchiveProgress(long Done, long Total, string Name);

/// <summary>
///     The Rust archive engine, as the rest of the app uses it: list a container's index and write
///     its members out. Reading needs no managed archive library behind it, and every format the
///     engine understands keeps the same names, order and modification times it had before.
/// </summary>
internal static class ArchiveEngine
{
    /// <summary>
    ///     The containers this engine reads. A format it names but has no reader for yet stays with
    ///     the older path, which answers the same listing.
    /// </summary>
    private static readonly HashSet<string> Extensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".zip", ".zipx", ".jar", ".war", ".apk", ".xpi", ".ipa",
        ".7z",
        ".tar", ".gz", ".tgz", ".bz2", ".tbz", ".tbz2", ".xz", ".txz", ".zst", ".tzst",
        ".lzma", ".lzma86", ".z",
        ".iso",
        ".cpio",
        ".ar", ".deb", ".rpm",
        ".lzh", ".lha",
        ".cab"
    };

    /// <summary>7-Zip names the parts of a set <c>name.7z.001</c>, <c>.002</c> and so on.</summary>
    private static readonly Regex Volume = new(@"^(?<stem>.+)\.(?<number>\d{3})$", RegexOptions.IgnoreCase);

    /// <summary>Where a set's parts are joined; the file lasts only as long as the archive is open.</summary>
    private static readonly string VolumeRoot = Path.Combine(Archives.TempRoot, "volumes");

    /// <summary>
    ///     Whether the engine reads the container at <paramref name="path" />. It is decided by the
    ///     name, because a wrong guess only costs the older reader one more open.
    /// </summary>
    public static bool IsSupported(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return false;

        var extension = Path.GetExtension(path);

        if (!extension.Equals(".001", StringComparison.OrdinalIgnoreCase))
            return Extensions.Contains(extension);

        // A 7z set is the finished archive cut into pieces, so joining it back is all the engine
        // needs. A split ZIP carries part of its own index in every part and stays with the reader
        // that knows how to walk that.
        return Extensions.Contains(StemExtension(path)) && !IsSplitZip(path);
    }

    /// <summary>The archive's index, in the order the container holds it.</summary>
    public static ArchiveListing List(string path, string? password = null, int codePage = 0)
    {
        using var archive = Open(path, password, codePage);
        return new(archive.Entries, archive.Entries.Any(entry => entry.Encrypted));
    }

    /// <summary>
    ///     Writes the members of the archive under <paramref name="destination" />, keeping their
    ///     names. A null <paramref name="indexes" /> means all of them. A file the user already has
    ///     there is left alone, and a member that is a folder wins over a zero-byte file of the same
    ///     name, which is how an archive with both is read everywhere else.
    /// </summary>
    public static void Extract(string path, IReadOnlyList<int>? indexes, string destination,
        string? password = null, int codePage = 0, Action<ArchiveProgress>? progress = null,
        CancellationToken token = default)
    {
        var root = Path.GetFullPath(destination).TrimEnd(Path.DirectorySeparatorChar)
                   + Path.DirectorySeparatorChar;
        Directory.CreateDirectory(root);

        using var archive = Open(path, password, codePage);
        var folders = Folders(archive.Entries);
        var selected = indexes is null ? null : new HashSet<int>(indexes);
        Action<long, long, string>? report = progress is null
            ? null
            : (done, total, name) => progress(new(done, total, name));

        foreach (var entry in archive.Entries)
        {
            token.ThrowIfCancellationRequested();

            if (selected is not null && !selected.Contains(entry.Index))
                continue;

            Write(archive.Handle, entry, root, folders, report, token);
        }
    }

    /// <summary>
    ///     Writes one member to <paramref name="destination" /> and returns that path, or null when the
    ///     archive holds no such file. A folder answers null as well: there is nothing to write.
    /// </summary>
    public static string? ExtractEntry(string path, int index, string destination, string? password = null,
        int codePage = 0, Action<ArchiveProgress>? progress = null, CancellationToken token = default) =>
        ExtractOne(path, entry => entry.Index == index, destination, password, codePage, progress, token);

    /// <summary>The same, for a member named by its path inside the archive.</summary>
    public static string? ExtractEntry(string path, string name, string destination, string? password = null,
        int codePage = 0, Action<ArchiveProgress>? progress = null, CancellationToken token = default)
    {
        var wanted = Normalize(name);

        return ExtractOne(path,
            entry => string.Equals(Normalize(entry.Name), wanted, StringComparison.OrdinalIgnoreCase),
            destination, password, codePage, progress, token);
    }

    private static string? ExtractOne(string path, Func<ArchiveEntry, bool> match, string destination,
        string? password, int codePage, Action<ArchiveProgress>? progress, CancellationToken token)
    {
        using var archive = Open(path, password, codePage);

        if (archive.Entries.FirstOrDefault(match) is not { IsDirectory: false } entry)
            return null;

        if (Path.GetDirectoryName(Path.GetFullPath(destination)) is { Length: > 0 } folder)
            Directory.CreateDirectory(folder);

        Action<long, long, string>? report = progress is null
            ? null
            : (done, total, name) => progress(new(done, total, name));

        ExtractMember(archive.Handle, entry.Index, destination, report, token);
        return destination;
    }

    /// <summary>Writes one member where the caller asked for it, unless that file already exists.</summary>
    private static void Write(ArchiveHandle handle, ArchiveEntry entry, string root, HashSet<string> folders,
        Action<long, long, string>? report, CancellationToken token)
    {
        var name = entry.Name.Replace('/', Path.DirectorySeparatorChar)
            .TrimStart(Path.DirectorySeparatorChar);

        if (name.Length == 0)
            return;

        var destination = Path.GetFullPath(Path.Combine(root, name));
        var prefix = root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;

        if (!destination.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            return;

        // A zero-byte entry named like a folder other entries live in is that folder: writing it as
        // a file would make every one of those entries fail.
        var key = Normalize(entry.Name);

        if (entry.IsDirectory || (entry.Size == 0 && key.Length > 0 && folders.Contains(key)))
        {
            // A real file already holds that name, so it stays a file.
            if (!File.Exists(destination))
                Directory.CreateDirectory(destination);

            return;
        }

        if (Path.GetDirectoryName(destination) is { Length: > 0 } parent)
            Directory.CreateDirectory(parent);

        // A second extraction must never replace a file the user already has there.
        if (File.Exists(destination))
            return;

        ExtractMember(handle, entry.Index, destination, report, token);

        if (entry.Modified is { } modified && modified > 0)
            File.SetLastWriteTime(destination, DateTimeOffset.FromUnixTimeMilliseconds(modified).LocalDateTime);
    }

    /// <summary>One member through the engine, with its stop answer turned into the app's own.</summary>
    private static void ExtractMember(ArchiveHandle handle, int index, string destination,
        Action<long, long, string>? report, CancellationToken token)
    {
        try
        {
            ArchiveNative.Extract(handle, index, destination, report, token);
        }
        catch (ArchiveEngineException fault) when (fault.Cancelled)
        {
            throw new OperationCanceledException(token);
        }
    }

    /// <summary>
    ///     Every folder path the entries imply, including folders that only exist as the prefix of
    ///     another entry, so a zero-byte stand-in for one is written as the folder it stands for.
    /// </summary>
    private static HashSet<string> Folders(IReadOnlyList<ArchiveEntry> entries)
    {
        var folders = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        foreach (var entry in entries)
        {
            var key = Normalize(entry.Name);

            if (key.Length == 0)
                continue;

            if (entry.IsDirectory)
                folders.Add(key);

            for (var slash = key.LastIndexOf('/'); slash > 0; slash = key.LastIndexOf('/'))
            {
                key = key[..slash];

                if (!folders.Add(key))
                    break;
            }
        }

        return folders;
    }

    /// <summary>A member name with forward slashes and no leading or trailing one.</summary>
    private static string Normalize(string name) => (name ?? "").Replace('\\', '/').Trim('/');

    /// <summary>
    ///     The file the engine should open, plus the joined copy it has to remove afterwards. The parts
    ///     of a 7z set are a plain cut of the finished archive, so writing them one after the other
    ///     rebuilds exactly the file the engine expects.
    /// </summary>
    private static Opened Open(string path, string? password, int codePage)
    {
        var (source, joined) = Joined(path);
        ArchiveHandle? handle = null;

        try
        {
            handle = ArchiveNative.Open(source, password, codePage);
            var entries = Parse(ArchiveNative.List(handle));
            return new(handle, entries, joined);
        }
        catch
        {
            handle?.Dispose();
            Try.Run(() =>
            {
                if (joined is not null) File.Delete(joined);
            });
            throw;
        }
    }

    private static (string Path, string? Joined) Joined(string path)
    {
        if (!Volume.IsMatch(Path.GetFileName(path)))
            return (path, null);

        var parts = Parts(path);

        if (parts.Count <= 1)
            return (path, null);

        Directory.CreateDirectory(VolumeRoot);
        var joined = Path.Combine(VolumeRoot, $"{Guid.NewGuid():N}{StemExtension(path)}");

        try
        {
            using var output = File.Create(joined);

            foreach (var part in parts)
            {
                using var input = File.OpenRead(part);
                input.CopyTo(output);
            }

            return (joined, joined);
        }
        catch
        {
            Try.Run(() => File.Delete(joined));
            throw;
        }
    }

    /// <summary>Every part of a set from the first one up, the way 7-Zip numbers them.</summary>
    private static List<string> Parts(string path)
    {
        var name = Volume.Match(Path.GetFileName(path));
        var directory = Path.GetDirectoryName(path) ?? "";
        var stem = name.Groups["stem"].Value;
        var parts = new List<string>();

        for (var number = 1; number <= 999; number++)
        {
            var part = Path.Combine(directory, $"{stem}.{number:000}");

            if (!File.Exists(part))
                break;

            parts.Add(part);
        }

        return parts;
    }

    /// <summary>Whether the first part is really the start of a split ZIP, which this engine cannot join.</summary>
    private static bool IsSplitZip(string path)
    {
        if (StemExtension(path) is ".zip" or ".zipx")
            return true;

        try
        {
            using var stream = File.OpenRead(path);
            Span<byte> head = stackalloc byte[2];

            return stream.ReadAtLeast(head, head.Length, false) == head.Length
                   && head[0] == (byte)'P' && head[1] == (byte)'K';
        }
        catch
        {
            // A part that cannot be read is not one this engine should open.
            return true;
        }
    }

    /// <summary>The extension the archive itself carries, before the <c>.001</c> of a set.</summary>
    private static string StemExtension(string path) => Path.GetExtension(Path.GetFileNameWithoutExtension(path));

    /// <summary>The index the engine hands back as JSON, in the order it holds it.</summary>
    private static List<ArchiveEntry> Parse(string json)
    {
        using var document = JsonDocument.Parse(json);
        var root = document.RootElement;
        var entries = new List<ArchiveEntry>(root.GetArrayLength());

        // The extraction calls take a position, so the position is the index the app sees.
        foreach (var item in root.EnumerateArray())
        {
            entries.Add(new(entries.Count,
                Text(item, "name") ?? "",
                Flag(item, "isDirectory"),
                Number(item, "size"),
                Number(item, "compressed"),
                Text(item, "method") ?? "",
                Flag(item, "encrypted"),
                item.TryGetProperty("modified", out var modified) && modified.ValueKind == JsonValueKind.Number
                    ? modified.GetInt64()
                    : null,
                (uint)Number(item, "attributes")));
        }

        return entries;
    }

    private static string? Text(JsonElement item, string name) =>
        item.TryGetProperty(name, out var value) && value.ValueKind == JsonValueKind.String
            ? value.GetString()
            : null;

    private static bool Flag(JsonElement item, string name) =>
        item.TryGetProperty(name, out var value) && value.ValueKind is JsonValueKind.True;

    private static long Number(JsonElement item, string name) =>
        item.TryGetProperty(name, out var value) && value.ValueKind == JsonValueKind.Number
                                                      && value.TryGetInt64(out var number)
            ? number
            : 0;

    /// <summary>An open archive, its index, and the joined file a split set had to become.</summary>
    private sealed class Opened(ArchiveHandle handle, IReadOnlyList<ArchiveEntry> entries, string? joined)
        : IDisposable
    {
        public ArchiveHandle Handle { get; } = handle;

        public IReadOnlyList<ArchiveEntry> Entries { get; } = entries;

        public void Dispose()
        {
            Handle.Dispose();

            Try.Run(() =>
            {
                if (joined is not null) File.Delete(joined);
            });
        }
    }
}
