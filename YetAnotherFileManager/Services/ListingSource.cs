using System.Collections.Concurrent;
using PhotinoNetUtils.Hosting;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Feeds the library's listing route from the same enumeration the window uses, so a folder is
///     read the same way in both places and its index stays current. The route owns paging, sorting,
///     caching and the block layout; this only answers "what is in this folder".
/// </summary>
/// <remarks>
///     The window asks for a folder's metadata and then for its first page, and scrolling asks for
///     every page after that. Each of those used to walk the directory again: a folder with 100 000
///     entries was enumerated once per page, so a quick scroll paid for the same disk work a dozen
///     times. The walk is kept here in memory instead (the memory settings already hold thumbnails
///     and folder walks, so the cost is expected), and a folder is walked again when the watcher
///     reports a change.
/// </remarks>
/// <remarks>
///     A change does not throw that walk away. Every surface showing the folder — the window, the
///     sidebar, the overview, the folder picker — is told about it at the same time, and the walk one
///     of them makes answers the rest: a surface reads what is already there instead of enumerating a
///     hundred thousand entries again for rows the first walk had. The watched folder's version, not
///     the clock, says whether the walk is still the disk's answer.
/// </remarks>
internal sealed class ListingSource : IListingSource
{
    public static readonly ListingSource Instance = new();

    /// <summary>
    ///     How long an unused walk stays when nothing watches the folder. Scrolling a folder is
    ///     usually a few seconds, so this only bounds how long a walk nobody can vouch for is served
    ///     before the folder is walked again.
    /// </summary>
    private static readonly TimeSpan Lifetime = TimeSpan.FromSeconds(30);

    /// <summary>At most this many folders are kept, so browsing a tree cannot grow without end.</summary>
    private const int MaxCachedListings = 6;

    /// <summary>A second bound in entries, since one huge folder costs far more than one small one.</summary>
    private const long MaxCachedEntries = 1_200_000;

    /// <summary>One walk per folder at a time, so the metadata and the first page share it.</summary>
    private readonly ConcurrentDictionary<string, Task<FsListPayload>> _inflight =
        new(PathComparison.Comparer);

    /// <summary>The walks a window can still page from, by folder.</summary>
    private readonly ConcurrentDictionary<string, CachedListing> _cache =
        new(PathComparison.Comparer);

    /// <summary>
    ///     Bumped when a folder changes. A walk that started before the change is old news and is
    ///     not allowed to put itself back in the cache when it finishes.
    /// </summary>
    private readonly ConcurrentDictionary<string, long> _versions =
        new(PathComparison.Comparer);

    /// <summary>
    ///     A walk, when it was taken, the version it answers for, the visibility it was filtered for,
    ///     and what it costs the budget.
    /// </summary>
    private sealed record CachedListing(FsListPayload Payload, long At, long Version,
        (bool Hidden, bool System, bool Dotfiles) Visibility, int Entries);

    /// <summary>
    ///     How long a folder is left alone after a walk, on top of the time that walk took: a folder
    ///     that reads in a few milliseconds is ready again at once, one that takes a second is not
    ///     read four times in it.
    /// </summary>
    private static readonly TimeSpan MinimumPace = TimeSpan.FromMilliseconds(250);

    /// <summary>When each folder was last walked, and how long that walk took.</summary>
    private readonly ConcurrentDictionary<string, (long At, long Took)> _walks =
        new(PathComparison.Comparer);

    private long _cachedEntries;
    private long _version;
    private long _walkSequence;

    /// <summary>
    ///     Metadata for the window. A folder the watcher covers, whose walk landed within the folder's
    ///     own pace, is answered from that walk: every surface showing a changed folder asks within a
    ///     few milliseconds of the others, so the walk the first one makes answers all of them instead
    ///     of each paying a walk of its own. Anything else walks, and a request that arrives while
    ///     that walk runs shares it. A folder being read again waits for the rest of its own pace when
    ///     it arrives before the last walk could have paid off; a folder being entered never waits.
    /// </summary>
    public async Task<FsListPayload> RefreshAsync(string path, bool measure, bool repeated,
        CancellationToken cancellationToken)
    {
        var asked = Environment.TickCount64;

        if (KeptSince(path, asked) is { } walked)
            return walked;

        if (repeated)
            await WaitForPaceAsync(path, cancellationToken);

        // The pace this waited out is the window another surface's walk had to land in.
        if (KeptSince(path, asked) is { } paced)
            return paced;

        return await WalkAsync(path, measure).WaitAsync(cancellationToken);
    }

    /// <summary>
    ///     Holds a folder back for the time its last walk took, so a folder that something writes into
    ///     is read as often as it can be read rather than as often as it is written to.
    /// </summary>
    private async Task WaitForPaceAsync(string path, CancellationToken cancellationToken)
    {
        if (!_walks.TryGetValue(path, out var walk))
            return;

        var wait = Pace(walk) - (Environment.TickCount64 - walk.At);

        if (wait <= 0)
            return;

        try
        {
            await Task.Delay(TimeSpan.FromMilliseconds(wait), cancellationToken);
        }
        catch (TaskCanceledException)
        {
            // A tab that moved on cancels its own read; the caller is gone either way.
        }
    }

    /// <summary>
    ///     How long a folder is left alone after a walk, counted from the moment it finished: a folder
    ///     that reads in a few milliseconds is ready again at once, one that takes a second is not
    ///     read four times in it.
    /// </summary>
    private static double Pace((long At, long Took) walk) =>
        Math.Max(MinimumPace.TotalMilliseconds, walk.Took * 3);

    /// <summary>
    ///     A page is cut from the walk the metadata call just made, not from a new one. A walk a change
    ///     overtook is still the rows the window shows, so it is answered as it is and read again once
    ///     in the background: a scroll never waits for a walk of the whole folder.
    /// </summary>
    public async Task<FsListPayload> PayloadAsync(string path, CancellationToken cancellationToken)
    {
        if (TryRead(path) is { } cached)
            return cached;

        return await WalkAsync(path, false).WaitAsync(cancellationToken);
    }

    public async Task<ListingSnapshot> ReadAsync(string path, CancellationToken cancellationToken)
    {
        var payload = await PayloadAsync(path, cancellationToken);

        return new(payload.Path, DirectoryIndex.SignatureOf(payload.Entries),
            [.. payload.Entries.Select(ToEntry)]);
    }

    /// <summary>
    ///     Marks a folder's walk as old news after something changed it, so the next read answers from
    ///     what is on screen and reads the disk once in the background.
    /// </summary>
    public static void Invalidate(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        Instance._versions[path] = Interlocked.Increment(ref Instance._version);
        Instance._inflight.TryRemove(path, out _);
        ListingPages.Instance.Invalidate(path);
    }

    /// <summary>
    ///     The walk kept for a folder, when there is one to answer from. A watched folder keeps
    ///     answering from the walk a change overtook — those rows are already on screen — and that
    ///     walk is read again in the background. A folder nothing watches has nobody to report a
    ///     change, so its walk is served for the lifetime only; after that it is not trusted at all.
    /// </summary>
    private FsListPayload? TryRead(string path)
    {
        if (path.Length == 0 || IsVirtual(path) || !_cache.TryGetValue(path, out var cached))
            return null;

        // Never hand a virtual/archive payload to a filesystem path (or the other way around), even if
        // an alias or a race somehow filed it under this key.
        if (!BelongsTo(path, cached.Payload.Path))
        {
            Remove(path);
            return null;
        }

        if (!Watched(path, cached.Payload.Path)
            && Environment.TickCount64 - cached.At > (long)Lifetime.TotalMilliseconds)
        {
            Remove(path);
            return null;
        }

        // The pages read the previous walk while it is being read again: that is what turns a change
        // into one walk for the folder instead of a walk per surface that noticed the change.
        if (!Answers(cached, path))
            Revalidate(path);

        return cached.Payload;
    }

    /// <summary>
    ///     The walk kept for a folder, when the watcher can vouch for it — the folder is watched and
    ///     nothing invalidated the walk since — and it landed within the folder's own pace before the
    ///     given moment. A request made then would have collected those rows again, so the walk is
    ///     its answer rather than one more enumeration of the same folder.
    /// </summary>
    private FsListPayload? KeptSince(string path, long asked)
    {
        if (path.Length == 0 || IsVirtual(path) || !_cache.TryGetValue(path, out var cached)
            || !BelongsTo(path, cached.Payload.Path)
            || !Watched(path, cached.Payload.Path) || !Answers(cached, path))
            return null;

        var pace = _walks.TryGetValue(path, out var walk) ? Pace(walk) : MinimumPace.TotalMilliseconds;

        return cached.At >= asked - (long)pace ? cached.Payload : null;
    }

    /// <summary>Whether the walk kept for a folder already answers for the folder as it is now.</summary>
    private static bool Settled(string path) =>
        Instance._cache.TryGetValue(path, out var cached) && Answers(cached, path);

    /// <summary>
    ///     Whether a live watcher covers this folder, under the name it was asked for or the one it
    ///     resolved to. Only a watched folder reports every change to it, so only its walk can be
    ///     kept until the watcher says otherwise instead of until the clock runs out.
    /// </summary>
    private static bool Watched(string path, string resolved) =>
        DirectoryWatcher.Instance.Watches(resolved) || DirectoryWatcher.Instance.Watches(path);

    /// <summary>
    ///     Whether a walk was taken after the last change reported for its folder, and under the
    ///     settings that decide whether hidden and system entries are in it. A window that turned
    ///     hidden files on needs the folder read again whatever the watcher says: the walk it already
    ///     has was filtered the other way.
    /// </summary>
    private static bool Answers(CachedListing cached, string path) =>
        cached.Version == VersionOf(path)
        && cached.Version == VersionOf(cached.Payload.Path)
        && cached.Visibility == Visibility();

    /// <summary>The settings a walk's rows are filtered by, read from the one place that owns them.</summary>
    private static (bool Hidden, bool System, bool Dotfiles) Visibility() =>
        (FileVisibility.ShowHidden, FileVisibility.ShowSystem, DotfileRules.TreatedAsHidden);

    private Task<FsListPayload> WalkAsync(string path, bool measure)
    {
        // The metadata call is the first one for a folder, so it decides whether this walk also
        // asks for the child folders' sizes. A page that arrives later shares that same walk.
        var task = _inflight.GetOrAdd(path, key => LoadAsync(key, measure));

        // A finished walk must leave the table, or every later request would read the same old
        // answer. The continuation is attached after the table holds the task, so it cannot run
        // before there is an entry to remove.
        _ = task.ContinueWith(completed =>
                _inflight.TryRemove(new KeyValuePair<string, Task<FsListPayload>>(path, completed)),
            CancellationToken.None, TaskContinuationOptions.ExecuteSynchronously, TaskScheduler.Default);

        return task;
    }

    /// <summary>Walks one folder and keeps the result for the pages that follow.</summary>
    private async Task<FsListPayload> LoadAsync(string path, bool measure)
    {
        var version = VersionOf(path);
        // Taken before the walk: a visibility that changes while the folder is being read is then
        // older than the walk and costs one more read, rather than being kept as if it matched.
        var visibility = Visibility();
        var started = Environment.TickCount64;
        var perfStarted = Perf.Now();
        var walkId = Perf.Enabled ? Interlocked.Increment(ref _walkSequence) : 0;
        var payload = await FileSystemService.List(path, measure);

        if (Perf.Enabled)
            Log.Information("listing.walk id={Listing} path={Path} measure={Measure} ms={Ms:F1}",
                walkId, payload.Path, measure, Perf.Ms(perfStarted));

        // Remembered even when the walk is old news, so the next request can tell how long this
        // folder takes to read before deciding to read it again.
        RememberWalk(payload.Path, started);

        if (!string.Equals(payload.Path, path, PathComparison.Comparison))
            RememberWalk(path, started);

        // The walk answers for the folder it started on. A change that landed while it was reading
        // makes it old news, and reading the folder once more in the background is what keeps the
        // listing current without a request the change itself does not make.
        if (version != VersionOf(path) || version != VersionOf(payload.Path))
        {
            Revalidate(path);
            return payload;
        }

        // The page requests the path the metadata reply carried (a request may be "~" or a relative
        // path), so the walk is filed under the resolved folder as well as under the request. Both
        // names must be ordinary filesystem locations: a workspace walk carries a virtual archive
        // path, and storing that payload would let archive rows appear under a folder key.
        if (path.Length > 0 && !IsVirtual(path) && !IsVirtual(payload.Path)
            && BelongsTo(path, payload.Path))
        {
            Store(payload.Path, payload, payload.Entries.Count, version, visibility);

            // An alias costs no entries: the budget counts the walk once, not once per name.
            if (!string.Equals(payload.Path, path, PathComparison.Comparison))
                Store(path, payload, 0, version, visibility);
        }

        return payload;
    }

    /// <summary>
    ///     Reads a folder again after its walk went stale, so the next read finds the disk's answer
    ///     without having waited for it. The pace keeps a folder something writes into from being
    ///     read once per change, and a change that lands during this pass schedules the next one: a
    ///     burst of them costs one pass, not one per change.
    /// </summary>
    private void Revalidate(string path)
    {
        // A virtual folder is never cached here, so reading it again would only repeat itself.
        if (path.Length == 0 || IsVirtual(path))
            return;

        _ = Task.Run(async () =>
        {
            await WaitForPaceAsync(path, CancellationToken.None);

            // The read may already have been made by a request that got there first.
            if (Settled(path))
                return;

            try
            {
                await WalkAsync(path, false);
            }
            catch (Exception ex)
            {
                // Nobody asked for this read, so a folder that refused it is left to the next request
                // that does; the walk the pages are showing is still there.
                Log.Debug(ex, "Could not read {Path} again", path);
            }
        });
    }

    private static long VersionOf(string path) =>
        Instance._versions.TryGetValue(path, out var version) ? version : 0;

    /// <summary>Records how long one walk took, for the pace the next request for it waits out.</summary>
    private void RememberWalk(string path, long started)
    {
        var at = Environment.TickCount64;

        // A session that browses a whole tree must not keep one timing per folder forever; the next
        // walk of a forgotten folder simply starts at the minimum pace again.
        if (_walks.Count > 256)
            _walks.Clear();

        _walks[path] = (at, at - started);
    }

    private void Store(string path, FsListPayload payload, int entries, long version,
        (bool Hidden, bool System, bool Dotfiles) visibility)
    {
        if (path.Length == 0 || IsVirtual(path) || !BelongsTo(path, payload.Path))
            return;

        var entry = new CachedListing(payload, Environment.TickCount64, version, visibility, entries);

        if (_cache.TryGetValue(path, out var previous))
            Interlocked.Add(ref _cachedEntries, entry.Entries - previous.Entries);
        else
            Interlocked.Add(ref _cachedEntries, entry.Entries);

        _cache[path] = entry;

        // Oldest first, so browsing a tree keeps the folders a window is likely to come back to.
        while (_cache.Count > MaxCachedListings || Interlocked.Read(ref _cachedEntries) > MaxCachedEntries)
        {
            var oldest = _cache.MinBy(pair => pair.Value.At).Key;

            if (oldest is null || !Remove(oldest))
                break;
        }
    }

    private bool Remove(string path)
    {
        if (!_cache.TryRemove(path, out var removed))
            return false;

        Interlocked.Add(ref _cachedEntries, -removed.Entries);
        return true;
    }

    /// <summary>An archive's folder is virtual and changes with the archive; it is never cached here.</summary>
    internal static bool IsVirtual(string path) => Archives.TrySplit(path, out _, out _);

    /// <summary>
    ///     Whether a payload resolved for <paramref name="resolved" /> can answer a request for
    ///     <paramref name="requested" />. Virtual and filesystem locations never cross; fully qualified
    ///     paths must name the same place, while aliases such as <c>~</c> or relative requests are
    ///     allowed to resolve elsewhere (they are filed under both keys).
    /// </summary>
    internal static bool BelongsTo(string requested, string resolved)
    {
        if (IsVirtual(requested) != IsVirtual(resolved))
            return false;

        if (!Path.IsPathFullyQualified(requested) || !Path.IsPathFullyQualified(resolved))
            return true;

        var left = Try.Run(() => Path.TrimEndingDirectorySeparator(
                Path.GetFullPath(Environment.ExpandEnvironmentVariables(requested))))
            .GetOrNull();
        var right = Try.Run(() => Path.TrimEndingDirectorySeparator(
                Path.GetFullPath(Environment.ExpandEnvironmentVariables(resolved))))
            .GetOrNull();

        return left is null || right is null
            || string.Equals(left, right, PathComparison.Comparison);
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
}
