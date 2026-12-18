using System.Collections;
using System.Collections.Concurrent;
using System.Diagnostics;
using PhotinoNetUtils.Hosting.Listing;
using PhotinoNetUtils.Utils;
using Serilog;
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

    /// <summary>Bounds on the encoded page cache, so paging one huge folder cannot grow without end.</summary>
    private const int MaxPageCacheEntries = 256;
    private const long MaxPageCacheBytes = 32L * 1024 * 1024;

    private readonly Dictionary<string, Folder> _folders = new(PathComparison.Comparer);
    private readonly Lock _gate = new();
    private readonly Lock _pageGate = new();
    private readonly Dictionary<string, LinkedListNode<CachedPage>> _pageIndex = new(StringComparer.Ordinal);
    private readonly LinkedList<CachedPage> _pageOrder = new();
    private long _pageBytes;
    private long _folderSequence;

    public async Task<Page> ReadAsync(string path, string sort, bool descending, int from, int count,
        CancellationToken cancellationToken)
    {
        var folder = await FolderAsync(path, cancellationToken);
        var list = folder.SortedFor(sort, descending);

        var start = Math.Min(Math.Max(from, 0), list.Count);
        var length = Math.Min(count, list.Count - start);

        return new(folder.Path, folder.Signature, list.Count, new Slice(list, start, length));
    }

    /// <summary>
    ///     The encoded block for one page, reused from a bounded LRU when the same listing identity,
    ///     sort and slice are asked for again. The ETag covers the listing signature, sort and slice,
    ///     so it changes whenever the directory content, order or requested range changes.
    /// </summary>
    public async Task<EncodedPage> ReadEncodedAsync(string path, string sort, bool descending, int from, int count,
        CancellationToken cancellationToken, long requestId = 0)
    {
        var folder = await FolderAsync(path, cancellationToken);
        var key = $"{folder.Id}|{sort}|{(descending ? 1 : 0)}|{from}|{count}";

        lock (_pageGate)
        {
            if (_pageIndex.TryGetValue(key, out var cached))
            {
                _pageOrder.Remove(cached);
                _pageOrder.AddLast(cached);
                return cached.Value.Page;
            }
        }

        var sortStarted = Perf.Enabled ? Stopwatch.GetTimestamp() : 0;
        var list = folder.SortedFor(sort, descending);
        var sortMs = Perf.Enabled ? Stopwatch.GetElapsedTime(sortStarted).TotalMilliseconds : 0;

        var start = Math.Min(Math.Max(from, 0), list.Count);
        var length = Math.Min(count, list.Count - start);

        var encodeStarted = Perf.Enabled ? Stopwatch.GetTimestamp() : 0;
        var bytes = ListingFormat.Encode(new Slice(list, start, length), folder.Path);
        var etag = ETagFor(folder.Signature, sort, descending, from, count);
        var encodeMs = Perf.Enabled ? Stopwatch.GetElapsedTime(encodeStarted).TotalMilliseconds : 0;

        var encoded = new EncodedPage(folder.Path, folder.Signature, list.Count, bytes, etag);

        // StorePage re-checks Invalidated under the page gate, so an old folder invalidated while
        // this page was encoding can never reinsert an unreachable entry after PurgeFolder.
        StorePage(key, folder, encoded);

        if (Perf.Enabled)
            Log.Information(
                "listing.page request={Request} listing={Listing} path={Path} sort={Sort} dir={Dir} from={From} count={Count} total={Total} sortMs={SortMs:F1} encodeMs={EncodeMs:F1}",
                requestId, folder.Id, folder.Path, sort, descending ? "desc" : "asc", from, count, list.Count,
                sortMs, encodeMs);

        return encoded;
    }

    /// <summary>Drops a changed folder and its encoded pages so no cached bytes outlive the change.</summary>
    public void Invalidate(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        List<long> ids = [];

        lock (_gate)
        {
            foreach (var pair in _folders.ToArray())
                if (string.Equals(pair.Key, path, PathComparison.Comparison)
                    || string.Equals(pair.Value.Path, path, PathComparison.Comparison))
                {
                    pair.Value.Invalidated = true;
                    ids.Add(pair.Value.Id);
                    _folders.Remove(pair.Key);
                }
        }

        lock (_pageGate)
        {
            var node = _pageOrder.First;

            while (node is not null)
            {
                var next = node.Next;
                var cached = node.Value;

                if (ids.Contains(cached.FolderId)
                    || string.Equals(cached.Path, path, PathComparison.Comparison))
                {
                    _pageOrder.Remove(node);
                    _pageIndex.Remove(cached.Key);
                    _pageBytes -= cached.Page.Bytes.Length;
                }

                node = next;
            }
        }
    }

    private async Task<Folder> FolderAsync(string path, CancellationToken cancellationToken)
    {
        var payload = await ListingSource.Instance.PayloadAsync(path, cancellationToken);

        // Pages always come from the requested location's own payload. If a cached walk somehow
        // answered for another folder (or a virtual archive), read the path directly instead.
        if (!ListingSource.BelongsTo(path, payload.Path))
            payload = await FileSystemService.List(path, false, cancellationToken);

        return FolderFor(path, payload);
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
        var folder = new Folder(Interlocked.Increment(ref _folderSequence), payload,
            DirectoryIndex.SignatureOf(payload.Entries));

        List<long> replacedIds = [];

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

            // The old folder's pages become unreachable when the path is mapped again or evicted.
            // Mark it invalidated before releasing the gate so an in-flight old read cannot store a
            // page after the purge, then drop its cached pages.
            if (_folders.TryGetValue(path, out var previous) && !ReferenceEquals(previous, folder))
            {
                previous.Invalidated = true;
                replacedIds.Add(previous.Id);
            }

            _folders[path] = folder;

            while (_folders.Count > Keep)
            {
                var oldest = _folders.MinBy(pair => pair.Value.Used).Key;

                if (oldest == path || !_folders.Remove(oldest, out var evicted))
                    break;

                evicted.Invalidated = true;
                replacedIds.Add(evicted.Id);
            }

        }

        foreach (var id in replacedIds)
            PurgeFolder(id);

        return folder;
    }

    /// <summary>Drops every encoded page cached for one folder generation.</summary>
    private void PurgeFolder(long folderId)
    {
        lock (_pageGate)
        {
            var node = _pageOrder.First;

            while (node is not null)
            {
                var next = node.Next;

                if (node.Value.FolderId == folderId)
                {
                    _pageIndex.Remove(node.Value.Key);
                    _pageOrder.Remove(node);
                    _pageBytes -= node.Value.Page.Bytes.Length;
                }

                node = next;
            }
        }
    }

    private void StorePage(string key, Folder folder, EncodedPage page)
    {
        lock (_pageGate)
        {
            if (folder.Invalidated)
                return;

            if (_pageIndex.TryGetValue(key, out var existing))
            {
                _pageOrder.Remove(existing);
                _pageOrder.AddLast(existing);
                return;
            }

            var cached = new CachedPage(key, folder.Id, folder.Path, page);
            _pageIndex[key] = _pageOrder.AddLast(cached);
            _pageBytes += page.Bytes.Length;

            while ((_pageIndex.Count > MaxPageCacheEntries || _pageBytes > MaxPageCacheBytes)
                   && _pageOrder.First is { } oldest)
            {
                _pageOrder.RemoveFirst();
                _pageIndex.Remove(oldest.Value.Key);
                _pageBytes -= oldest.Value.Page.Bytes.Length;
            }
        }
    }

    /// <summary>
    ///     A quoted tag over the folder signature, sort and page slice. Deterministic FNV-1a keeps it
    ///     stable across launches and changing the content, order, direction or range changes the tag.
    /// </summary>
    private static string ETagFor(int signature, string sort, bool descending, int from, int count)
    {
        var hash = 2166136261u;

        static void Mix(ref uint value, uint part) => value = (value ^ part) * 16777619u;

        Mix(ref hash, (uint)signature);
        Mix(ref hash, descending ? 1u : 0u);
        Mix(ref hash, (uint)from);
        Mix(ref hash, (uint)count);

        foreach (var character in sort)
            Mix(ref hash, character);

        return $"\"{hash:x8}\"";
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

    public sealed record EncodedPage(string Path, int Signature, int Total, byte[] Bytes, string ETag);

    private sealed class CachedPage(string key, long folderId, string path, EncodedPage page)
    {
        public string Key { get; } = key;
        public long FolderId { get; } = folderId;
        public string Path { get; } = path;
        public EncodedPage Page { get; } = page;
    }

    /// <summary>
    ///     A view of one page slice without copying the entries out of an immutable sorted list.
    /// </summary>
    private sealed class Slice(IReadOnlyList<ListingEntry> items, int start, int count) : IReadOnlyList<ListingEntry>
    {
        public int Count { get; } = count;

        public ListingEntry this[int index] => items[start + index];

        public IEnumerator<ListingEntry> GetEnumerator()
        {
            for (var index = 0; index < Count; index++)
                yield return items[start + index];
        }

        IEnumerator IEnumerable.GetEnumerator() => GetEnumerator();
    }

    private sealed class Folder(long id, FsListPayload payload, int signature)
    {
        public long Id { get; } = id;

        public FsListPayload Payload { get; } = payload;

        public string Path { get; } = payload.Path;

        public int Signature { get; } = signature;

        public long Used { get; set; } = Environment.TickCount64;

        /// <summary>Set when the folder was invalidated, so an in-flight build does not re-cache it.</summary>
        public volatile bool Invalidated;

        /// <summary>
        ///     The walk's own order, which the name order is served from as it is: it is read by
        ///     every request on this walk, so nothing may sort or change it.
        /// </summary>
        public List<ListingEntry> Entries { get; } = [.. payload.Entries.Select(ToEntry)];

        /// <summary>The same list under one sort, built at most once per key without the folder gate.</summary>
        private ConcurrentDictionary<string, Lazy<List<ListingEntry>>> Sorted { get; } =
            new(StringComparer.Ordinal);

        public List<ListingEntry> SortedFor(string sort, bool descending)
        {
            if (sort == "name" && !descending)
                return Entries;

            var key = $"{sort}|{(descending ? 1 : 0)}";

            if (Sorted.TryGetValue(key, out var known))
                return known.Value;

            var created = new Lazy<List<ListingEntry>>(() => Order(this, sort, descending),
                LazyThreadSafetyMode.ExecutionAndPublication);

            return Sorted.GetOrAdd(key, created).Value;
        }
    }
}
