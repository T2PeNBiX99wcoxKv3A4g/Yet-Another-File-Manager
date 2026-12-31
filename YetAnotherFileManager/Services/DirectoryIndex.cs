using System.Collections.Concurrent;
using System.Runtime.CompilerServices;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The directory index the rest of the app talks to. It holds per-entry icons, cached folder
///     sizes and the last listing of a directory, and it lives either in a <c>.yafm-index.db</c>
///     beside the files or in the central database, depending on the user's choice.
/// </summary>
/// <remarks>
///     A directory that cannot hold its own index — <c>C:\Windows</c> for an unelevated user, a
///     read-only volume — moves to the central database by itself, so its sizes and icons are still
///     remembered. Only that directory moves; the setting stays as the user left it.
/// </remarks>
internal static class DirectoryIndex
{
    public const string FileName = FolderIndex.FileName;

    /// <summary>Directories whose own index could not be created this session.</summary>
    private static readonly ConcurrentDictionary<string, bool> CentralOnly = new(PathComparison.Comparer);

    /// <summary>
    ///     Directories whose own index had nothing to add to what the central database answered. A
    ///     folder that keeps its data centrally often still carries the index of an earlier session;
    ///     reading it is worth one database per listing only while it holds tags, colours or counts,
    ///     and one read that found none says so for the rest of the session.
    /// </summary>
    private static readonly ConcurrentDictionary<string, bool> LocalAddsNothing =
        new(PathComparison.Comparer);

    /// <summary>A write to a folder's own index makes that decision stale.</summary>
    internal static void ForgetLocalAdds(string directory) => LocalAddsNothing.TryRemove(directory, out _);

    /// <summary>How long a folder has to stay closed before its listing is written.</summary>
    private static readonly TimeSpan ListingDelay = TimeSpan.FromMilliseconds(750);

    /// <summary>
    ///     A folder that stays on screen is cached only after a long quiet spell; leaving it writes it
    ///     at once, so browsing a folder never writes the index it is being painted from.
    /// </summary>
    private static readonly TimeSpan FocusedDelay = TimeSpan.FromSeconds(10);

    /// <summary>Listings waiting for their folder to stay quiet.</summary>
    private static readonly ConcurrentDictionary<string, PendingListing> PendingListings =
        new(PathComparison.Comparer);

    /// <summary>The fingerprint of the listing last written for each directory.</summary>
    private static readonly ConcurrentDictionary<string, int> SavedListings = new(PathComparison.Comparer);

    /// <summary>Per-folder files, unless the user moved the data into the central database.</summary>
    private static bool WritesFolderIndex => SettingsService.Instance.Current.ShouldWriteDirectoryIndex;

    /// <summary>
    ///     Whether writes should go to a file in this directory. A walk asks this once per folder to
    ///     know that a folder without such a file has no numbers to read and none to write.
    /// </summary>
    internal static bool HoldsOwnIndex(string directory) =>
        WritesFolderIndex
        && !CentralOnly.ContainsKey(directory)
        && !DirectoryIndexBlacklist.Matches(directory, SettingsService.Instance.Current.DirectoryIndexBlacklist);

    /// <summary>
    ///     Whether reads should come from the file in this directory. A directory without an index
    ///     of its own reads the central database: it may still have data there from an earlier
    ///     session, and writing a fresh index is what will make the next read local.
    /// </summary>
    private static bool ReadsOwnIndex(string directory) =>
        HoldsOwnIndex(directory) && File.Exists(FolderIndex.PathFor(directory));

    public static string PathFor(string directory) => FolderIndex.PathFor(directory);

    /// <summary>Excludes the index and SQLite's side files from a listing.</summary>
    public static bool IsIndexFile(ReadOnlySpan<char> name) => FolderIndex.IsIndexFile(name);

    /// <summary>
    ///     True for a folder whose index was written a moment ago: its timestamp change is our own
    ///     doing and must not be reported as a change of the folder.
    /// </summary>
    public static bool WasJustWritten(string path) => FolderIndex.WasJustWritten(path);

    /// <summary>Icons recorded for the entries of a directory, by entry name.</summary>
    public static Task<Dictionary<string, string>> IconsAsync(string directory) =>
        ReadsOwnIndex(directory) ? FolderIndex.IconsAsync(directory) : CentralIndex.Instance.IconsAsync(directory);

    /// <summary>
    ///     Everything a listing needs from the index. The per-folder database is opened once instead of
    ///     six times; the central database does the same.
    /// </summary>
    public static async Task<MetadataSnapshot> ReadMetadataAsync(string directory)
    {
        // One clock for the whole read, so every row is judged against the same moment.
        var agedBefore = AgedBefore(SettingsService.Instance.Current.CachedSizeDays);

        if (ReadsOwnIndex(directory))
            return await FolderIndex.ReadMetadataAsync(directory, agedBefore) ?? MetadataSnapshot.Empty;

        var central = await CentralIndex.Instance.ReadMetadataAsync(directory, agedBefore);

        // Tags and tag colours stay with the folder's own index when it exists. A folder that keeps
        // its data centrally may still have an index from before that choice, so it is opened once;
        // after a read that found nothing in it worth carrying, the second database is left alone
        // rather than paying for it on every listing of that folder.
        var local = LocalAddsNothing.ContainsKey(directory) || !File.Exists(FolderIndex.PathFor(directory))
            ? null
            : await FolderIndex.ReadMetadataAsync(directory, agedBefore);

        // A read that failed answers null, which says nothing about the file and must not be cached.
        if (local is { Tags.Count: 0, TagColors.Count: 0, Counts.Count: 0 })
            LocalAddsNothing[directory] = true;

        var tags = new Dictionary<string, List<string>>(central.Tags, PathComparison.Comparer);
        foreach (var (name, list) in local?.Tags ?? [])
            tags[name] = list;

        var tagColors = new Dictionary<string, string>(central.TagColors, StringComparer.OrdinalIgnoreCase);
        foreach (var (tag, color) in local?.TagColors ?? [])
            tagColors[tag] = color;

        var counts = new Dictionary<string, long>(central.Counts, PathComparison.Comparer);
        foreach (var (name, count) in local?.Counts ?? [])
            counts[name] = count;

        return new(
            central.Icons,
            central.Sizes,
            central.View,
            tags,
            tagColors,
            counts,
            central.Stamps,
            central.Aged);
    }

    /// <summary>Cached sizes of the entries of a directory, by entry name.</summary>
    public static Task<Dictionary<string, long>> SizesAsync(string directory) =>
        ReadsOwnIndex(directory) ? FolderIndex.SizesAsync(directory) : CentralIndex.Instance.SizesAsync(directory);

    /// <summary>
    ///     The cached size of each entry together with the moment that entry itself last changed and
    ///     when the number was written. A walk trusts a cached number only while the entry still
    ///     carries the stamp it was measured with; the audit uses the same rows to notice a change
    ///     without walking anything.
    /// </summary>
    public static Task<Dictionary<string, (long Size, long Stamp, long ComputedAt)>> CachedSizesAsync(
        string directory) =>
        ReadsOwnIndex(directory)
            ? FolderIndex.CachedSizesAsync(directory)
            // A folder whose index simply does not exist yet has nothing this process wrote, and
            // opening the central database for every folder of a first walk costs more than the walk.
            : HoldsOwnIndex(directory)
                ? Task.FromResult(new Dictionary<string, (long Size, long Stamp, long ComputedAt)>())
                : CentralIndex.Instance.CachedSizesAsync(directory);

    /// <summary>The last listing saved for this directory, or null when it was never cached.</summary>
    public static Task<List<FileEntry>?> ListingAsync(string directory) =>
        ReadsOwnIndex(directory) ? FolderIndex.ListingAsync(directory) : CentralIndex.Instance.ListingAsync(directory);

    /// <summary>
    ///     The saved listing and the rest of the index together. A folder that keeps its own database
    ///     is opened once for both, so painting it from the cache costs one open instead of two.
    /// </summary>
    /// <summary>The most rows a cached prefill sends: the rest arrive with the live listing.</summary>
    internal const int CachedPreviewLimit = 1000;

    public static async Task<(List<FileEntry>? Entries, MetadataSnapshot Metadata)> ReadCachedAsync(string directory,
        int limit = -1)
    {
        if (ReadsOwnIndex(directory))
            return await FolderIndex.ReadCachedAsync(directory, limit);

        var entries = await CentralIndex.Instance.ListingAsync(directory, limit);
        return (entries, await ReadMetadataAsync(directory));
    }

    /// <summary>How this directory is shown, or null when it inherits the app's default.</summary>
    public static Task<DirectoryView?> ViewAsync(string directory) =>
        ReadsOwnIndex(directory) ? FolderIndex.ViewAsync(directory) : CentralIndex.Instance.ViewAsync(directory);

    /// <summary>Stores this directory's own view settings, in its index or the central one.</summary>
    public static Task<bool> SaveViewAsync(string directory, DirectoryView view) =>
        WriteAsync(directory,
            () => FolderIndex.SaveViewAsync(directory, view),
            () => CentralIndex.Instance.SaveViewAsync(directory, view));

    /// <summary>Tags recorded in this folder, by entry name.</summary>
    public static Task<Dictionary<string, List<string>>> TagsAsync(string directory) =>
        File.Exists(FolderIndex.PathFor(directory))
            ? FolderIndex.TagsAsync(directory)
            : CentralIndex.Instance.TagsAsync(directory);

    /// <summary>Stores one entry's tags in the folder's own index or the central database.</summary>
    public static Task<bool> SetTagsAsync(string directory, string name, IReadOnlyList<string> tags) =>
        WriteAsync(directory,
            () => FolderIndex.SetTagsAsync(directory, name, tags),
            () => CentralIndex.Instance.SetTagsAsync(directory, name, tags));

    /// <summary>The tags, rating and comment of one entry, as the details tab shows them.</summary>
    public static async Task<EntryDetailsPayload> DetailsAsync(string path)
    {
        var directory = Path.GetDirectoryName(path) ?? path;
        var name = Path.GetFileName(path);

        if (!Directory.Exists(directory))
            return NoDetails();

        // A missing entry has nothing to annotate; the dialog already shows the error.
        if (!File.Exists(path) && !Directory.Exists(path))
            return NoDetails();

        var catalog = TagCatalog.Instance;

        // The index keeps tag ids; the dialog speaks names, exactly like the file list.
        var stored = (await TagsAsync(directory)).GetValueOrDefault(name) ?? [];
        var names = catalog.ResolveIds(stored)
            .Select(catalog.NameOf)
            .OfType<string>()
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        var colors = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        foreach (var (tag, color) in await TagColorsAsync(directory))
            colors[tag] = color;
        foreach (var (tag, color) in catalog.Colors)
            colors.TryAdd(tag, color);

        var all = catalog.Names
            .Select(tag => new EntryTagChoice(tag, colors.GetValueOrDefault(tag)))
            .ToList();

        // A tag this entry still carries after its catalogue entry was deleted must stay choosable.
        foreach (var tag in names.Where(tag => all.All(choice => !choice.Name.Equals(tag, StringComparison.OrdinalIgnoreCase))))
            all.Add(new EntryTagChoice(tag, colors.GetValueOrDefault(tag)));

        var rating = int.TryParse(await MetaAsync(directory, $"rating:{name}"), out var stars)
            ? Math.Clamp(stars, 0, 5)
            : 0;
        var comment = await MetaAsync(directory, $"comment:{name}");

        return new(names, rating, comment.Length > 0 ? comment : null, true,
            [.. all.OrderBy(choice => choice.Name, StringComparer.OrdinalIgnoreCase)], colors);
    }

    /// <summary>One free-form metadata value for an entry; empty when the key is absent.</summary>
    public static Task<string> MetaAsync(string directory, string key) =>
        File.Exists(FolderIndex.PathFor(directory))
            ? FolderIndex.MetaAsync(directory, key)
            : CentralIndex.Instance.MetaAsync(directory, key);

    /// <summary>Stores one free-form metadata value in the folder's own index or the central database.</summary>
    public static Task<bool> SetMetaAsync(string directory, string key, string value) =>
        WriteAsync(directory,
            () => FolderIndex.SetMetaAsync(directory, key, value),
            () => CentralIndex.Instance.SetMetaAsync(directory, key, value));

    private static EntryDetailsPayload NoDetails() => new([], 0, null, false, [], []);

    /// <summary>Writes what the details tab changed; null fields are left alone.</summary>
    public static async Task<bool> SetDetailsAsync(EntryDetailsRequest? request)
    {
        if (request is not { Path.Length: > 0 })
            return false;

        var directory = Path.GetDirectoryName(request.Path) ?? request.Path;
        var name = Path.GetFileName(request.Path);

        var catalog = TagCatalog.Instance;
        var ok = true;

        // A colour picked for a tag applies everywhere, whether or not this entry carries the tag.
        foreach (var (tag, color) in request.Colors ?? [])
            if (tag.Length > 0 && color.Length > 0)
                catalog.Ensure(tag, color);

        if (request.Tags is { } tags)
        {
            var ids = catalog.ResolveIds(tags, request.Colors);
            ok &= await SetTagsAsync(directory, name, ids);

            if (ok)
                catalog.Record(directory, tags, request.Colors);
        }

        if (request.Rating is { } rating)
            ok &= await SetMetaAsync(directory, $"rating:{name}", rating > 0 ? rating.ToString() : "");

        if (request.Comment is { } comment)
            ok &= await SetMetaAsync(directory, $"comment:{name}", comment);

        // The list behind the dialog reads the folder from its index, so a tag or comment change
        // has to be announced like any other change.
        if (ok)
            WindowManager.Instance.RunOnMainWindow(() =>
                WindowManager.Instance.Notify("fs.changed", new FsChangedPayload(directory)));

        return ok;
    }

    /// <summary>The colors of this folder's tags, by tag name.</summary>
    public static Task<Dictionary<string, string>> TagColorsAsync(string directory) =>
        File.Exists(FolderIndex.PathFor(directory))
            ? FolderIndex.TagColorsAsync(directory)
            : CentralIndex.Instance.TagColorsAsync(directory);

    /// <summary>Stores the tag colors in the folder's own index or the central database.</summary>
    public static Task<bool> SaveTagColorsAsync(string directory, IReadOnlyDictionary<string, string> colors) =>
        WriteAsync(directory,
            () => FolderIndex.SaveTagColorsAsync(directory, colors),
            () => CentralIndex.Instance.SaveTagColorsAsync(directory, colors));

    /// <summary>Child counts recorded in this folder, by entry name.</summary>
    public static Task<Dictionary<string, long>> CountsAsync(string directory) =>
        File.Exists(FolderIndex.PathFor(directory))
            ? FolderIndex.CountsAsync(directory)
            : CentralIndex.Instance.CountsAsync(directory);

    /// <summary>Stores a child count in the folder's own index or the central database.</summary>
    public static Task<bool> SetCountAsync(string directory, string name, long count) =>
        WriteAsync(directory,
            () => FolderIndex.SetCountAsync(directory, name, count),
            () => CentralIndex.Instance.SetCountAsync(directory, name, count));

    public static Task<bool> RemoveTagAsync(string directory, string tag) =>
        File.Exists(FolderIndex.PathFor(directory))
            ? FolderIndex.RemoveTagAsync(directory, tag)
            : CentralIndex.Instance.RemoveTagAsync(directory, tag);

    public static Task<bool> RenameTagAsync(string directory, string tag, string next) =>
        File.Exists(FolderIndex.PathFor(directory))
            ? FolderIndex.RenameTagAsync(directory, tag, next)
            : CentralIndex.Instance.RenameTagAsync(directory, tag, next);

    /// <summary>
    ///     Moves what the index remembers about an entry to its new name. A folder that has no index
    ///     of its own is left alone: renaming an entry must not create one, and a folder that keeps
    ///     its data centrally has nothing but its cached rows to follow.
    /// </summary>
    public static Task<bool> RenameAsync(string directory, string name, string next) =>
        File.Exists(FolderIndex.PathFor(directory))
            ? FolderIndex.RenameAsync(directory, name, next)
            : HoldsOwnIndex(directory)
                ? Task.FromResult(false)
                : CentralIndex.Instance.RenameAsync(directory, name, next);

    /// <summary>Stores the complete listing, hidden and system entries included.</summary>
    public static Task<bool> SaveListingAsync(string directory, IReadOnlyList<FileEntry> entries) =>
        WriteAsync(directory,
            () => FolderIndex.SaveListingAsync(directory, entries),
            () => CentralIndex.Instance.SaveListingAsync(directory, entries));

    /// <summary>
    ///     Marks the folder the active tab shows. It is the only folder whose index is read without
    ///     waiting, and its listing is not written while the user is still looking at it.
    /// </summary>
    public static void Focus(string? directory)
    {
        var previous = IndexFocus.Set(directory);

        if (previous is null || string.Equals(previous, IndexFocus.Current, PathComparison.Comparison))
            return;

        // The user just left that folder, which is the moment its listing can be stored without
        // competing with the folder now on screen. The waiting write removes itself from the queue.
        if (PendingListings.TryGetValue(previous, out var pending))
            pending.Release();

        // Fold the WAL back while nothing is looking at that folder, so a copy or external tool
        // sees one complete file instead of a main file with recent changes still in the -wal.
        _ = FolderIndex.CheckpointAsync(previous);
    }

    /// <summary>
    ///     Queues the listing of a directory without ever holding a listing back. Walking into a
    ///     subdirectory and back replaces the queued write instead of starting one per visit, and a
    ///     folder that still holds exactly what the index already has is not written at all — so the
    ///     index stays out of the way while the user is browsing.
    /// </summary>
    public static void QueueListing(string directory, IReadOnlyList<FileEntry> entries)
    {
        var signature = SignatureOf(entries);

        if (SavedListings.TryGetValue(directory, out var saved) && saved == signature)
            return;

        // The signatures are tiny, but a session that browses a whole tree must not keep one per
        // folder forever; the next write simply stores them again.
        if (SavedListings.Count > 1024)
            SavedListings.Clear();

        // A folder on screen is written when it is left, never while its own index is being read.
        var pending = new PendingListing(signature,
            IndexFocus.Is(directory) ? FocusedDelay : ListingDelay);

        if (PendingListings.TryRemove(directory, out var previous))
            previous.Cancel();

        PendingListings[directory] = pending;

        _ = WriteLaterAsync(directory, entries, pending);
    }

    private static async Task WriteLaterAsync(string directory, IReadOnlyList<FileEntry> entries, PendingListing pending)
    {
        // Either the quiet delay passes, or the folder loses the focus and is written at once.
        await Task.WhenAny(Task.Delay(pending.Delay, pending.Token), pending.Released);

        // A newer listing took over while this one was waiting.
        if (!PendingListings.TryRemove(new(directory, pending)))
            return;

        if (await SaveListingAsync(directory, entries))
        {
            SavedListings[directory] = pending.Signature;

            // The folder is no longer on screen, so this is a good moment to put its WAL back into
            // the main file without making the user wait for it.
            if (!IndexFocus.Is(directory))
                await FolderIndex.CheckpointAsync(directory);
        }
        else
            SavedListings.TryRemove(directory, out _);
    }

    /// <summary>
    ///     A cheap fingerprint of a listing: enough to recognise the rows the index already holds,
    ///     without keeping any of them in memory.
    /// </summary>
    private static readonly ConditionalWeakTable<IReadOnlyList<FileEntry>, StrongBox<int>> Signatures = new();

    internal static int SignatureOf(IReadOnlyList<FileEntry> entries)
    {
        // A walk's signature is asked for by the metadata reply and again by its first page.
        return Signatures.GetValue(entries, static list => new StrongBox<int>(ComputeSignature(list))).Value;
    }

    private static int ComputeSignature(IReadOnlyList<FileEntry> entries)
    {
        var hash = new HashCode();

        hash.Add(entries.Count);

        foreach (var entry in entries)
        {
            hash.Add(entry.Name, StringComparer.Ordinal);
            hash.Add(entry.Size);
            hash.Add(entry.Modified);
            hash.Add(entry.Created);
            hash.Add(entry.IsDirectory);
            hash.Add(entry.IsHidden);
            hash.Add(entry.IsSystem);
            hash.Add(entry.IconSource, StringComparer.Ordinal);
            hash.Add(entry.LinkTarget, StringComparer.Ordinal);
            hash.Add(entry.LinkValid);
            hash.Add(entry.LinkCount);
        }

        return hash.ToHashCode();
    }

    /// <summary>Stores the sizes of several entries in one transaction.</summary>
    public static Task<bool> SetSizesAsync(string directory, IReadOnlyDictionary<string, MeasuredValue> sizes) =>
        WriteAsync(directory,
            () => FolderIndex.SetSizesAsync(directory, sizes),
            () => CentralIndex.Instance.SetSizesAsync(directory, sizes));

    /// <summary>
    ///     Stores the sizes of the folders inside a measured tree. A folder that has no index of its
    ///     own is left out: the measurement would otherwise create one database per folder it walked.
    /// </summary>
    public static Task<bool> SetNestedSizesAsync(string directory, IReadOnlyDictionary<string, MeasuredValue> sizes) =>
        HoldsOwnIndex(directory) && !File.Exists(FolderIndex.PathFor(directory))
            ? Task.FromResult(false)
            : SetSizesAsync(directory, sizes);

    /// <summary>Stores the item counts of several entries in one transaction.</summary>
    public static Task<bool> SetCountsAsync(string directory, IReadOnlyDictionary<string, long> counts) =>
        WriteAsync(directory,
            () => FolderIndex.SetCountsAsync(directory, counts),
            () => CentralIndex.Instance.SetCountsAsync(directory, counts));

    public static Task<bool> SetSizeAsync(string directory, string name, long bytes) =>
        WriteAsync(directory,
            () => FolderIndex.SetSizeAsync(directory, name, bytes),
            () => CentralIndex.Instance.SetSizeAsync(directory, name, bytes));

    /// <summary>Stores an icon source for one entry; a null source removes the override.</summary>
    public static Task<bool> SetIconAsync(string directory, string name, string? source) =>
        WriteAsync(directory,
            () => FolderIndex.SetIconAsync(directory, name, source),
            () => CentralIndex.Instance.SetIconAsync(directory, name, source));

    /// <summary>
    ///     Re-applies the Windows attributes of an index that may have arrived from another system
    ///     (a folder copied from Linux keeps the file but not the hidden/system marking).
    /// </summary>
    public static void EnsureHidden(string directory)
    {
        if (HoldsOwnIndex(directory))
            FolderIndex.EnsureHidden(directory);
    }

    /// <summary>Offloads the attribute check; it only touches the disk the first time.</summary>
    public static Task EnsureHiddenAsync(string directory) =>
        HoldsOwnIndex(directory) ? FolderIndex.EnsureHiddenAsync(directory) : Task.CompletedTask;

    /// <summary>
    ///     Writes to the folder's own index, and hands just that directory to the central database
    ///     when the folder cannot hold one. A write that failed on an index that does exist leaves
    ///     its data where it was; only a directory that got no index at all moves.
    /// </summary>
    private static async Task<bool> WriteAsync(string directory, Func<Task<bool>> folder, Func<Task<bool>> central)
    {
        if (HoldsOwnIndex(directory))
        {
            if (await folder())
                return true;

            if (File.Exists(FolderIndex.PathFor(directory)))
                return false;

            CentralOnly[directory] = true;
        }

        return await central();
    }

    /// <summary>
    ///     The moment before which a cached size counts as aged, given how many days one may stand.
    ///     Zero is never aged, which is how the check is turned off; every row of one read is judged
    ///     against this same moment.
    /// </summary>
    internal static long AgedBefore(int days) =>
        days > 0 ? DateTimeOffset.UtcNow.AddDays(-days).ToUnixTimeMilliseconds() : 0;

    /// <summary>
    ///     Whether a size measured at this moment is old enough to be worth walking again. A row whose
    ///     measurement time is unknown counts as aged once the age check is on.
    /// </summary>
    internal static bool IsAged(long computedAt, long before) => before > 0 && computedAt < before;

    /// <summary>Everything one listing reads from the index, gathered over one connection.</summary>
    internal sealed record MetadataSnapshot(
        Dictionary<string, string> Icons,
        Dictionary<string, long> Sizes,
        DirectoryView? View,
        Dictionary<string, List<string>> Tags,
        Dictionary<string, string> TagColors,
        Dictionary<string, long> Counts,
        Dictionary<string, long> Stamps,
        HashSet<string> Aged)
    {
        public static MetadataSnapshot Empty => new([], [], null, [], [], [], [], []);
    }

    /// <summary>A listing that is still waiting for the directory to stay quiet.</summary>
    private sealed class PendingListing(int signature, TimeSpan delay)
    {
        private readonly CancellationTokenSource _cancel = new();
        private readonly TaskCompletionSource _now = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public int Signature { get; } = signature;

        public TimeSpan Delay { get; } = delay;

        public CancellationToken Token => _cancel.Token;

        /// <summary>Completes when the folder is left and the write no longer has to wait.</summary>
        public Task Released => _now.Task;

        public void Release() => _now.TrySetResult();

        public void Cancel() => Try.Run(_cancel.Cancel);
    }
}

/// <summary>
///     One measured number for an entry: what it holds, and when the folder itself last changed. A
///     listing compares that timestamp with the folder's own, which is how a change made while
///     nothing was watching is noticed.
/// </summary>
internal readonly record struct MeasuredValue(long Value, long Stamp);