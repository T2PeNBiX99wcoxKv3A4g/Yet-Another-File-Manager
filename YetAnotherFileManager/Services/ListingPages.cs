using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Cuts pages out of the folder walks <see cref="ListingSource" /> keeps. A folder is mapped and
///     each of its sorts is built once; a scroll, or a second window on the same folder, reuses them
///     instead of walking and sorting the whole listing again for every page.
/// </summary>
internal sealed class ListingPages
{
    public static readonly ListingPages Instance = new();

    /// <summary>The folders a window can page from before the oldest one is dropped.</summary>
    private const int Keep = 6;

    private readonly Dictionary<string, Folder> _folders = new(PathComparison.Comparer);
    private readonly Lock _gate = new();

    public async Task<Page> ReadAsync(string path, string sort, bool descending, int from, int count,
        CancellationToken cancellationToken)
    {
        var payload = await ListingSource.Instance.PayloadAsync(path, cancellationToken);

        // Pages always come from the requested location's own payload. If a cached walk somehow
        // answered for another folder (or a virtual archive), read the path directly instead.
        if (!ListingSource.BelongsTo(path, payload.Path))
            payload = await FileSystemService.List(path, false, cancellationToken);

        var folder = FolderFor(path, payload);
        var list = Sorted(folder, sort, descending);

        var start = Math.Min(Math.Max(from, 0), list.Count);
        var length = Math.Min(count, list.Count - start);

        return new(folder.Path, folder.Signature, list.Count, list.GetRange(start, length));
    }

    /// <summary>
    ///     The mapped folder for one walk. A walk is identified by the payload object itself: when it
    ///     is still the one the source hands out, nothing changed and nothing is rebuilt.
    /// </summary>
    private Folder FolderFor(string path, FsListPayload payload)
    {
        lock (_gate)
        {
            if (_folders.TryGetValue(path, out var known) && ReferenceEquals(known.Payload, payload)
                && string.Equals(known.Path, payload.Path, PathComparison.Comparison))
            {
                known.Used = Environment.TickCount64;
                return known;
            }
        }

        // Mapping a walk of a big folder costs as much as sorting it, so it happens outside the gate
        // too: one folder's hundred thousand rows must never hold another folder's scroll.
        var folder = new Folder(payload, DirectoryIndex.SignatureOf(payload.Entries));

        lock (_gate)
        {
            // Another request may have mapped this walk while this one was busy. Both answer the
            // same pages, and the one already kept is the one the page orders are cached on.
            if (_folders.TryGetValue(path, out var raced) && ReferenceEquals(raced.Payload, payload)
                && string.Equals(raced.Path, payload.Path, PathComparison.Comparison))
            {
                raced.Used = Environment.TickCount64;
                return raced;
            }

            _folders[path] = folder;

            while (_folders.Count > Keep)
            {
                var oldest = _folders.MinBy(pair => pair.Value.Used).Key;

                if (oldest == path || !_folders.Remove(oldest))
                    break;
            }

            return folder;
        }
    }

    /// <summary>One sort of a folder, built the first time that page order is asked for.</summary>
    private List<ListingEntry> Sorted(Folder folder, string sort, bool descending)
    {
        var key = $"{sort}|{(descending ? 1 : 0)}";

        lock (_gate)
        {
            if (folder.Sorted.TryGetValue(key, out var known))
                return known;
        }

        // Built outside the gate: sorting one folder's hundred thousand entries would otherwise hold
        // every other page request for as long as it takes.
        var list = Order(folder, sort, descending);

        lock (_gate)
        {
            // A second request may have built this same order meanwhile; either copy is that order,
            // and keeping the one already there is what makes the two agree from then on.
            if (folder.Sorted.TryGetValue(key, out var raced))
                return raced;

            folder.Sorted[key] = list;
            return list;
        }
    }

    /// <summary>
    ///     The folder in one page order. The walk already arrives folders-first and then by name, for
    ///     a folder on disk and inside an archive alike, so that order is the walk itself: neither a
    ///     copy nor a sort is spent on the order a listing opens with.
    /// </summary>
    private static List<ListingEntry> Order(Folder folder, string sort, bool descending)
    {
        if (sort == "name" && !descending)
            return folder.Entries;

        var list = new List<ListingEntry>(folder.Entries);

        // The column is chosen once instead of inside every comparison: sorting a hundred thousand
        // entries runs the comparison a million times or more.
        Comparison<ListingEntry> comparison = sort switch
        {
            "size" => (left, right) => CompareBySize(left, right, descending),
            "modified" => (left, right) => CompareByModified(left, right, descending),
            "created" => (left, right) => CompareByCreated(left, right, descending),
            "type" => (left, right) => CompareByType(left, right, descending),
            _ => (left, right) => CompareByName(left, right, descending)
        };

        list.Sort(comparison);
        return list;
    }

    /// <summary>Folders first in both directions, the way Explorer orders a listing.</summary>
    private static int FoldersFirst(ListingEntry left, ListingEntry right) =>
        left.IsDirectory == right.IsDirectory ? 0 : left.IsDirectory ? -1 : 1;

    private static int Checked(bool descending, int result) => descending ? -result : result;

    internal static int CompareByName(ListingEntry left, ListingEntry right, bool descending)
    {
        var folder = FoldersFirst(left, right);
        return folder != 0
            ? folder
            : Checked(descending, StringComparer.OrdinalIgnoreCase.Compare(left.Name, right.Name));
    }

    internal static int CompareBySize(ListingEntry left, ListingEntry right, bool descending)
    {
        var folder = FoldersFirst(left, right);
        if (folder != 0)
            return folder;

        var result = left.Size.CompareTo(right.Size);
        if (result == 0)
            result = StringComparer.OrdinalIgnoreCase.Compare(left.Name, right.Name);

        return Checked(descending, result);
    }

    internal static int CompareByModified(ListingEntry left, ListingEntry right, bool descending)
    {
        var folder = FoldersFirst(left, right);
        if (folder != 0)
            return folder;

        var result = left.Modified.CompareTo(right.Modified);
        if (result == 0)
            result = StringComparer.OrdinalIgnoreCase.Compare(left.Name, right.Name);

        return Checked(descending, result);
    }

    internal static int CompareByCreated(ListingEntry left, ListingEntry right, bool descending)
    {
        var folder = FoldersFirst(left, right);
        if (folder != 0)
            return folder;

        var result = left.Created.CompareTo(right.Created);
        if (result == 0)
            result = StringComparer.OrdinalIgnoreCase.Compare(left.Name, right.Name);

        return Checked(descending, result);
    }

    internal static int CompareByType(ListingEntry left, ListingEntry right, bool descending)
    {
        var folder = FoldersFirst(left, right);
        if (folder != 0)
            return folder;

        var result = ExtensionOf(left).CompareTo(ExtensionOf(right), StringComparison.OrdinalIgnoreCase);
        if (result == 0)
            result = StringComparer.OrdinalIgnoreCase.Compare(left.Name, right.Name);

        return Checked(descending, result);
    }

    /// <summary>Folders have no extension; files use the extension <see cref="Path.GetExtension(string)" /> gives.</summary>
    private static ReadOnlySpan<char> ExtensionOf(ListingEntry entry) =>
        entry.IsDirectory ? default : ExtensionOf(entry.Name.AsSpan());

    /// <summary>
    ///     The extension as <see cref="Path.GetExtension(string)" /> defines it, without allocating a
    ///     string per comparison: sorting a hundred thousand names by type makes millions of them.
    /// </summary>
    internal static ReadOnlySpan<char> ExtensionOf(ReadOnlySpan<char> name)
    {
        var separator = Path.DirectorySeparatorChar;
        var alternate = Path.AltDirectorySeparatorChar;

        for (var index = name.Length - 1; index >= 0; index--)
        {
            var value = name[index];

            if (value == separator || value == alternate)
                return default;

            if (value != '.')
                continue;

            return index == name.Length - 1 ? default : name[index..];
        }

        return default;
    }

    private static ListingEntry ToEntry(FileEntry entry) => new(
        entry.Name,
        entry.Size,
        entry.Modified,
        entry.Created,
        entry.IsDirectory,
        entry.IsHidden,
        entry.IsSystem,
        entry.IsEncrypted is true,
        entry.LinkValid,
        entry.LinkCount,
        entry.IconSource,
        entry.LinkTarget);

    public sealed record Page(string Path, int Signature, int Total, IReadOnlyList<ListingEntry> Entries);

    private sealed class Folder(FsListPayload payload, int signature)
    {
        public FsListPayload Payload { get; } = payload;

        public string Path { get; } = payload.Path;

        public int Signature { get; } = signature;

        public long Used { get; set; } = Environment.TickCount64;

        /// <summary>
        ///     The walk's own order, which the name order is served from as it is: it is read by
        ///     every request on this walk, so nothing may sort or change it.
        /// </summary>
        public List<ListingEntry> Entries { get; } = [.. payload.Entries.Select(ToEntry)];

        /// <summary>The same list under one sort, so scrolling never re-sorts.</summary>
        public Dictionary<string, List<ListingEntry>> Sorted { get; } = new(StringComparer.Ordinal);
    }
}
