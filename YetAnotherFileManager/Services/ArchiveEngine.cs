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

/// <summary>
///     What the Rust engine can do with one file, resolved from the file's signature and the
///     readers actually wired into the engine rather than from its extension.
/// </summary>
/// <param name="Format">Lower-case engine format id such as <c>zip</c>, <c>7z</c> or <c>rockstar-img</c>.</param>
internal sealed record ArchiveCapabilities(
    bool IsArchive,
    string Format,
    bool Writable,
    bool SupportsEncoding,
    bool SupportsExtraction,
    bool SupportsInPlace)
{
    /// <summary>What a missing, directory or unsupported path answers.</summary>
    public static ArchiveCapabilities None { get; } = new(false, "unknown", false, false, false, false);
}

/// <summary>How far one member has been written: its bytes done out of its total.</summary>
internal readonly record struct ArchiveProgress(long Done, long Total, string Name);

/// <summary>
///     One member to write: the name it keeps inside the archive, and where it comes from. A folder
///     carries no source and is written as an empty directory, which is what keeps a folder that holds
///     nothing.
/// </summary>
internal sealed record ArchiveMember(string Name, string? Source)
{
    public static ArchiveMember File(string name, string path) => new(name, path);

    public static ArchiveMember Folder(string name) => new(name, null);

    public bool IsDirectory => Source is null;
}

/// <summary>
///     The Rust archive engine, as the rest of the app uses it: list a container's index, write its
///     members out, and build a new archive from a selection. It is the only reader the app has, and
///     every format it understands keeps the same names, order and modification times it had before.
/// </summary>
internal static class ArchiveEngine
{
    /// <summary>
    ///     Writes a new archive of <paramref name="format" /> in batches. The writer is closed whatever
    ///     happens, so a failed call never leaves a handle open on the file; the half-written file
    ///     itself is the caller's to remove. Progress counts files and reports after each file, and a
    ///     stop ends the work before the next member.
    /// </summary>
    public static void Create(string path, ArchiveFormat format, CreateOptions options,
        IReadOnlyList<ArchiveMember> members, Action<int, int>? progress = null, CancellationToken token = default)
    {
        using var archive = ArchiveNative.Create(format, path, options);
        token.ThrowIfCancellationRequested();
        var items = new List<ArchiveNative.ArchiveAddItem>(members.Count);

        foreach (var member in members)
        {
            token.ThrowIfCancellationRequested();

            if (member.Source is not { } source)
            {
                items.Add(ArchiveNative.ArchiveAddItem.Directory(member.Name));
                continue;
            }

            var info = new FileInfo(source);
            items.Add(ArchiveNative.ArchiveAddItem.File(member.Name, source,
                (ulong)Math.Max(info.Length, 0), Modified(info)));
        }

        Action<long, long, string>? report = progress is null
            ? null
            : (done, total, _) => progress((int)done, (int)total);

        ArchiveNative.AddBatch(archive, items, report, token);
        token.ThrowIfCancellationRequested();
        ArchiveNative.Finish(archive);
    }

    /// <summary>The member's modification time as the engine takes it: Unix milliseconds, in UTC.</summary>
    private static long Modified(FileInfo info) =>
        new DateTimeOffset(info.LastWriteTimeUtc).ToUnixTimeMilliseconds();

    /// <summary>The containers this engine reads; the same list file associations are built from.</summary>
    private static readonly HashSet<string> Extensions =
        new(ArchiveFormats.Extensions, StringComparer.OrdinalIgnoreCase);

    /// <summary>7-Zip names the parts of a set <c>name.7z.001</c>, <c>.002</c> and so on.</summary>
    private static readonly Regex Volume = new(@"^(?<stem>.+)\.(?<number>\d{3})$", RegexOptions.IgnoreCase);

    /// <summary>Where a set's parts are joined; the file lasts only as long as the archive is open.</summary>
    private static readonly string VolumeRoot = Path.Combine(Archives.TempRoot, "volumes");

    /// <summary>
    ///     Whether the engine reads the container at <paramref name="path" />. It is decided by the
    ///     name, because a wrong guess only costs the engine one failed open. A numbered part is
    ///     always tried: a spanned set is read through its parts, the parts of a plain cut are joined
    ///     first, and a lone part is opened as the file it is, which is how a complete archive renamed
    ///     <c>name.001</c> still opens.
    /// </summary>
    public static bool IsSupported(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return false;

        var extension = Path.GetExtension(path);

        return extension.Equals(".001", StringComparison.OrdinalIgnoreCase)
            ? File.Exists(path)
            : Extensions.Contains(extension);
    }

    /// <summary>
    ///     Probes the file's archive capabilities with a header read, without opening or listing the
    ///     container. A missing, directory or unknown path answers <see cref="ArchiveCapabilities.None" />.
    /// </summary>
    public static ArchiveCapabilities Capabilities(string path)
    {
        using var document = JsonDocument.Parse(ArchiveNative.Capabilities(path));
        var root = document.RootElement;

        return new(
            Flag(root, "isArchive"),
            Text(root, "format") ?? "unknown",
            Flag(root, "writable"),
            Flag(root, "supportsEncoding"),
            Flag(root, "supportsExtraction"),
            Flag(root, "supportsInPlace"));
    }

    /// <summary>
    ///     Whether the archive at <paramref name="path" /> needs a password, from the engine's
    ///     metadata probe instead of opening and listing the whole container.
    /// </summary>
    public static bool IsEncrypted(string path) => ArchiveNative.IsEncrypted(path);

    /// <summary>Whether the path is the first part of a numbered set that holds more parts.</summary>
    public static bool IsSplitSet(string path) => Parts(path).Count > 1;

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
    ///     name, which is how an archive with both is read everywhere else. The files this run wrote
    ///     are answered back, so a caller can look at exactly what it produced.
    /// </summary>
    public static List<string> Extract(string path, IReadOnlyList<int>? indexes, string destination,
        string? password = null, int codePage = 0, Action<ArchiveProgress>? progress = null,
        CancellationToken token = default) =>
        ExtractCore(path, indexes, destination, password, codePage, progress, null, token);

    /// <summary>
    ///     The whole archive through the same engine loop, with progress measured in bytes across
    ///     every member instead of one member at a time, so a long extraction shows one steady bar.
    /// </summary>
    public static List<string> ExtractAll(string path, string destination, string? password = null,
        int codePage = 0, Action<ArchiveProgress>? progress = null, CancellationToken token = default) =>
        ExtractCore(path, null, destination, password, codePage, null, progress, token);

    private static List<string> ExtractCore(string path, IReadOnlyList<int>? indexes, string destination,
        string? password, int codePage, Action<ArchiveProgress>? progress,
        Action<ArchiveProgress>? overall, CancellationToken token)
    {
        var root = Path.GetFullPath(destination).TrimEnd(Path.DirectorySeparatorChar)
                   + Path.DirectorySeparatorChar;
        Directory.CreateDirectory(root);

        using var archive = Open(path, password, codePage);
        var folders = Folders(archive.Entries);
        var selected = indexes is null ? null : new HashSet<int>(indexes);
        Action<long, long, string>? memberReport = progress is null
            ? null
            : (done, total, name) => progress(new(done, total, name));
        var totalBytes = 0L;

        if (overall is not null)
        {
            foreach (var entry in archive.Entries)
            {
                if (selected is not null && !selected.Contains(entry.Index) || entry.IsDirectory)
                    continue;

                totalBytes = SaturatingAdd(totalBytes, Math.Max(entry.Size, 0));
            }

            overall(new(0, totalBytes, ""));
        }

        var completedBytes = 0L;
        var parents = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var written = new List<string>();

        foreach (var entry in archive.Entries)
        {
            token.ThrowIfCancellationRequested();

            if (selected is not null && !selected.Contains(entry.Index))
                continue;

            Action<long, long, string>? report = memberReport;

            if (overall is not null)
            {
                var baseBytes = completedBytes;
                report = (done, _, name) =>
                    overall(new(Math.Min(totalBytes, SaturatingAdd(baseBytes, Math.Max(done, 0))),
                        totalBytes, name));
            }

            if (Write(archive.Handle, entry, root, folders, report, token, parents) is { } file)
                written.Add(file);

            if (overall is not null)
            {
                if (!entry.IsDirectory)
                    completedBytes = Math.Min(totalBytes,
                        SaturatingAdd(completedBytes, Math.Max(entry.Size, 0)));

                overall(new(completedBytes, totalBytes, entry.Name));
            }
        }

        return written;
    }

    private static long SaturatingAdd(long left, long right) =>
        left > long.MaxValue - right ? long.MaxValue : left + right;

    /// <summary>
    ///     Empties the archive at <paramref name="path" /> into <paramref name="destination" />: the
    ///     members come out from the back of the file and it is cut down behind each one, so the space
    ///     the archive held is handed back while the extraction runs. The file is gone when the last
    ///     member is out, which is what makes an extraction possible on a drive that could not hold
    ///     the archive and its contents at the same time.
    /// </summary>
    /// <remarks>
    ///     Only a ZIP and a plain TAR can be drained, and a ZIP split into parts cannot: the call
    ///     answers <see cref="ArchiveEngineException.Unsupported" /> for everything else, before it
    ///     touches the file. Progress is measured in bytes across the whole archive while the file
    ///     shrinks. A member that would land on a file the user already has there fails the run
    ///     instead of being skipped, because the member is still inside the archive and the archive
    ///     is what is being given up.
    /// </remarks>
    public static void ExtractInPlace(string path, string destination, string? password = null, int codePage = 0,
        Action<ArchiveProgress>? progress = null, CancellationToken token = default)
    {
        var root = Path.GetFullPath(destination).TrimEnd(Path.DirectorySeparatorChar)
                   + Path.DirectorySeparatorChar;
        Directory.CreateDirectory(root);

        Action<long, long, string>? report = progress is null
            ? null
            : (done, total, name) => progress(new(done, total, name));

        try
        {
            ArchiveNative.ExtractInPlace(path, root, password, codePage, report, token);
        }
        catch (ArchiveEngineException fault) when (fault.Cancelled)
        {
            throw new OperationCanceledException(token);
        }
    }

    /// <summary>
    ///     Writes one member to <paramref name="destination" /> and returns that path, or null when the
    ///     archive holds no such file. A folder answers null as well: there is nothing to write.
    /// </summary>
    public static string? ExtractEntry(string path, int index, string destination, string? password = null,
        int codePage = 0, Action<ArchiveProgress>? progress = null, CancellationToken token = default) =>
        ExtractOne(path, entry => entry.Index == index, destination, password, codePage, progress, token);

    /// <summary>
    ///     The same, for a member named by its path inside the archive. When several members share the
    ///     name, the first file in the container's index order is written; callers that need another
    ///     duplicate address it by its index instead.
    /// </summary>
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

        if (archive.Entries.FirstOrDefault(entry => !entry.IsDirectory && match(entry)) is not { } entry)
            return null;

        if (Path.GetDirectoryName(Path.GetFullPath(destination)) is { Length: > 0 } folder)
            Directory.CreateDirectory(folder);

        Action<long, long, string>? report = progress is null
            ? null
            : (done, total, name) => progress(new(done, total, name));

        ExtractMember(archive.Handle, entry.Index, destination, report, token);
        return destination;
    }

    /// <summary>
    ///     Writes one member where the caller asked for it, unless that file already exists. The path
    ///     of the file this call wrote is answered back; a folder, or a file that was left alone,
    ///     answers null.
    /// </summary>
    private static string? Write(ArchiveHandle handle, ArchiveEntry entry, string root, HashSet<string> folders,
        Action<long, long, string>? report, CancellationToken token, HashSet<string> parents)
    {
        var name = entry.Name.Replace('/', Path.DirectorySeparatorChar)
            .TrimStart(Path.DirectorySeparatorChar);

        if (name.Length == 0)
            return null;

        var destination = Path.GetFullPath(Path.Combine(root, name));
        var prefix = root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;

        if (!destination.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            return null;

        // A zero-byte entry named like a folder other entries live in is that folder: writing it as
        // a file would make every one of those entries fail.
        var key = Normalize(entry.Name);

        if (entry.IsDirectory || (entry.Size == 0 && key.Length > 0 && folders.Contains(key)))
        {
            // A real file already holds that name, so it stays a file.
            if (!File.Exists(destination))
                Directory.CreateDirectory(destination);

            return null;
        }

        if (Path.GetDirectoryName(destination) is { Length: > 0 } parent && parents.Add(parent))
            Directory.CreateDirectory(parent);

        // A second extraction must never replace a file the user already has there, and a folder
        // occupying the name is somebody's too: leave it alone rather than failing the member.
        if (File.Exists(destination) || Directory.Exists(destination))
            return null;

        ExtractMember(handle, entry.Index, destination, report, token, existed: false);

        if (entry.Modified is { } modified && modified > 0)
            File.SetLastWriteTimeUtc(destination, DateTimeOffset.FromUnixTimeMilliseconds(modified).UtcDateTime);

        return destination;
    }

    /// <summary>One member through the engine, with its stop answer turned into the app's own.</summary>
    private static void ExtractMember(ArchiveHandle handle, int index, string destination,
        Action<long, long, string>? report, CancellationToken token, bool? existed = null)
    {
        var existedBefore = existed ?? File.Exists(destination);

        try
        {
            ArchiveNative.Extract(handle, index, destination, report, token);
        }
        catch (ArchiveEngineException fault) when (fault.Cancelled)
        {
            if (!existedBefore)
                Try.Run(() => File.Delete(destination));

            throw new OperationCanceledException(token);
        }
        catch
        {
            // A failed member (a wrong password, a damaged stream or a full disk) must not leave a
            // partial file behind: a retry would skip an existing destination and claim success.
            if (!existedBefore)
                Try.Run(() => File.Delete(destination));

            throw;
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
    ///     The file the engine should open, plus the joined copy it has to remove afterwards.
    /// </summary>
    /// <remarks>
    ///     A ZIP is the one container whose parts the engine reads as one run of bytes: a spanned set
    ///     repeats the container's headers in every part, so joining it cannot rebuild one archive.
    ///     The first part is therefore offered to the engine first, which answers that the part is not
    ///     a complete archive when the set is only a plain cut of one finished file — those parts are
    ///     a slice of the finished file written in order, so joining them rebuilds exactly the file
    ///     the engine expects. Every other format is joined straight away, because a part of a stream
    ///     can open on its own and would list only half its members.
    /// </remarks>
    private static Opened Open(string path, string? password, int codePage)
    {
        var parts = Parts(path);

        if (parts.Count > 1 && IsZipStart(parts[0]))
        {
            try
            {
                return OpenFile(path, null, password, codePage);
            }
            catch (ArchiveEngineException fault) when (fault.Unsupported)
            {
                // A plain cut of a ZIP, which only joining can rebuild.
            }
        }

        var (source, joined) = Joined(path, parts);

        return OpenFile(source, joined, password, codePage);
    }

    /// <summary>One file through the engine, with the index it hands back.</summary>
    private static Opened OpenFile(string source, string? joined, string? password, int codePage)
    {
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

    private static (string Path, string? Joined) Joined(string path, List<string> parts)
    {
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

    /// <summary>
    ///     Whether the set's first part starts as a ZIP: the local header of its first member, or the
    ///     spanning marker a spanned writer puts in front of it. A span marker and a data descriptor
    ///     share the signature, and both mean a ZIP here.
    /// </summary>
    private static bool IsZipStart(string path)
    {
        try
        {
            using var stream = File.OpenRead(path);
            Span<byte> head = stackalloc byte[4];

            return stream.ReadAtLeast(head, head.Length, false) == head.Length
                   && head[0] == (byte)'P' && head[1] == (byte)'K'
                   && (head[2] == 3 && head[3] == 4
                       || head[2] == 7 && head[3] == 8);
        }
        catch
        {
            // A part that cannot be read is not one to second-guess; joining reports what is wrong.
            return false;
        }
    }

    /// <summary>Every part of a set from the first one up, the way 7-Zip numbers them.</summary>
    private static List<string> Parts(string path)
    {
        if (!Volume.IsMatch(Path.GetFileName(path)))
            return [];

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
