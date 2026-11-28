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

    private readonly Dictionary<string, Folder> _folders = new(StringComparer.OrdinalIgnoreCase);
    private readonly Lock _gate = new();

    public async Task<Page> ReadAsync(string path, string sort, bool descending, int from, int count,
        CancellationToken cancellationToken)
    {
        var payload = await ListingSource.Instance.PayloadAsync(path, cancellationToken);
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
            if (_folders.TryGetValue(path, out var known) && ReferenceEquals(known.Payload, payload))
            {
                known.Used = Environment.TickCount64;
                return known;
            }

            var folder = new Folder(payload, DirectoryIndex.SignatureOf(payload.Entries));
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

            var list = new List<ListingEntry>(folder.Entries);
            list.Sort((left, right) => Compare(left, right, sort, descending));

            folder.Sorted[key] = list;
            return list;
        }
    }

    private static int Compare(ListingEntry left, ListingEntry right, string sort, bool descending)
    {
        // Folders first in both directions, the way Explorer orders a listing.
        if (left.IsDirectory != right.IsDirectory)
            return left.IsDirectory ? -1 : 1;

        var result = sort switch
        {
            "size" => left.Size.CompareTo(right.Size),
            "modified" => left.Modified.CompareTo(right.Modified),
            "created" => left.Created.CompareTo(right.Created),
            "type" => string.Compare(ExtensionOf(left), ExtensionOf(right), StringComparison.OrdinalIgnoreCase),
            _ => string.Compare(left.Name, right.Name, StringComparison.OrdinalIgnoreCase)
        };

        // Equal keys stay in name order, so a page is stable from one request to the next.
        if (result == 0 && sort != "name")
            result = string.Compare(left.Name, right.Name, StringComparison.OrdinalIgnoreCase);

        return descending ? -result : result;
    }

    private static string ExtensionOf(ListingEntry entry) => entry.IsDirectory ? "" : Path.GetExtension(entry.Name);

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

        public List<ListingEntry> Entries { get; } = [.. payload.Entries.Select(ToEntry)];

        /// <summary>The same list under one sort, so scrolling never re-sorts.</summary>
        public Dictionary<string, List<ListingEntry>> Sorted { get; } = new(StringComparer.Ordinal);
    }
}
