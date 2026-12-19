using System.Collections.Concurrent;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Watches the folders the interface shows — file tabs, overview panels and pinned sidebar
///     folders — and tells the interface when something in one of them changes. Several surfaces
///     may ask at once, so each keeps its own list and the union is watched.
/// </summary>
[Singleton]
internal partial class DirectoryWatcher
{
    private static readonly StringComparer PathComparer = PathComparison.Comparer;
    private readonly Lock _gate = new();

    /// <summary>The folder timestamp each watched folder was last reported with, by path.</summary>
    private readonly Dictionary<string, long> _folders = new(PathComparer);
    private readonly Dictionary<string, IReadOnlyList<string>> _owners = new(StringComparer.Ordinal);
    private readonly Dictionary<string, long> _retries = new(PathComparer);
    private readonly Dictionary<string, Timer> _timers = new(PathComparer);

    /// <summary>The folders on screen right now, as the union of every surface's list.</summary>
    private readonly HashSet<string> _watched = new(PathComparer);

    /// <summary>
    ///     The live watcher of each folder. Concurrent because the listing asks whether a folder is
    ///     covered every time it answers from its own walk, and the gate below is held while folders
    ///     are stamped — a disk call that read must not wait behind.
    /// </summary>
    private readonly ConcurrentDictionary<string, FileSystemWatcher> _watchers = new(PathComparer);

    /// <summary>
    ///     How long one folder gathers its events before the interface is told to re-read it. One
    ///     copy writes several events, and one refresh covers all of them.
    /// </summary>
    private static readonly TimeSpan NotifyDelay = TimeSpan.FromMilliseconds(250);

    /// <summary>
    ///     A watcher only sees the folder it was pointed at, so a change made inside a folder shown
    ///     in the list never reaches the list. The audit stats the children the index holds a number
    ///     for and marks the ones whose own timestamp moved, which is a few checks instead of a walk.
    /// </summary>
    private static readonly TimeSpan AuditInterval = TimeSpan.FromSeconds(5);

    /// <summary>
    ///     The folder on screen is checked at this pace, which is what makes its own numbers current
    ///     while the rest take their turn: a child folder that gained a file only shows its new size
    ///     after this check notices the change.
    /// </summary>
    private static readonly TimeSpan FocusAuditInterval = TimeSpan.FromSeconds(2);

    /// <summary>
    ///     The folders one audit round checks. A session can keep twenty tabs open, and checking every
    ///     one of them every five seconds comes down to scanning the disk forever; the folders take
    ///     turns instead, and the one on screen is checked every round.
    /// </summary>
    private const int AuditPerRound = 4;

    /// <summary>
    ///     The watcher can miss an entry: a program that writes into the folder faster than the
    ///     notification is sent keeps pushing it out, an extraction can overflow the buffer, and a
    ///     watcher that could not start sees nothing at all. Creating, renaming and deleting an
    ///     entry always moves the folder's own timestamp, so it is compared on a timer and the
    ///     interface is told even when no watcher event survived. One stat per folder is cheap.
    /// </summary>
    private static readonly TimeSpan PollInterval = TimeSpan.FromSeconds(2);

    /// <summary>How long a folder that refused a watcher waits before another attempt.</summary>
    private static readonly TimeSpan RetryDelay = TimeSpan.FromSeconds(30);

    private Timer? _audit;
    private Timer? _focusAudit;
    private Timer? _poll;
    private int _auditAt;
    private int _auditing;
    private int _focusAuditing;
    private int _polling;

    private DirectoryWatcher()
    {
        AppActivity.Instance.Changed += OnActivityChanged;
    }

    /// <summary>Stops the idle timers while the window is in the background and wakes them on return.</summary>
    private void OnActivityChanged(bool active)
    {
        lock (_gate)
        {
            if (_audit is null && _focusAudit is null && _poll is null)
                return;

            ApplyTimerStateLocked(active);
        }
    }

    private void ApplyTimerStateLocked(bool active)
    {
        var soon = TimeSpan.FromMilliseconds(1);

        _audit?.Change(active ? soon : Timeout.InfiniteTimeSpan, Timeout.InfiniteTimeSpan);
        _focusAudit?.Change(active ? soon : Timeout.InfiniteTimeSpan, Timeout.InfiniteTimeSpan);
        _poll?.Change(active ? soon : Timeout.InfiniteTimeSpan, active ? PollInterval : Timeout.InfiniteTimeSpan);
    }

    /// <summary>Replaces one surface's list; the watched set becomes the union of all surfaces.</summary>
    public void Watch(IReadOnlyList<string> paths, string? owner = null)
    {
        var key = string.IsNullOrWhiteSpace(owner) ? "main" : owner;
        var wanted = paths
            .Where(path => !string.IsNullOrWhiteSpace(path)
                           && !StorageLocationService.IsUnavailableWslPath(path)
                           && Directory.Exists(path))
            .Distinct(PathComparer)
            .ToList();

        lock (_gate)
        {
            if (wanted.Count == 0)
                _owners.Remove(key);
            else
                _owners[key] = wanted;

            var union = _owners.Values
                .SelectMany(list => list)
                .Distinct(PathComparer)
                .ToList();

            foreach (var path in _watchers.Keys.Where(path => !union.Contains(path, PathComparer))
                         .ToList())
                Remove(path);

            foreach (var path in _folders.Keys.Where(path => !union.Contains(path, PathComparer))
                         .ToList())
                _folders.Remove(path);

            foreach (var path in _retries.Keys.Where(path => !union.Contains(path, PathComparer))
                         .ToList())
                _retries.Remove(path);

            foreach (var path in union)
            {
                // A folder that just appeared on screen is read by the listing itself, so the first
                // comparison waits for the next round instead of reporting it straight away.
                if (!_folders.ContainsKey(path))
                    _folders[path] = Stamp(path);

                if (!_watchers.ContainsKey(path))
                    Add(path);
            }

            _watched.Clear();
            _watched.UnionWith(union.Select(Normalized));

            if (union.Count > 0)
            {
                _audit ??= new(_ => Audit(), null, AuditInterval, Timeout.InfiniteTimeSpan);
                _focusAudit ??= new(_ => AuditFocus(), null, FocusAuditInterval, Timeout.InfiniteTimeSpan);
                _poll ??= new(_ => Poll(), null, PollInterval, PollInterval);

                if (!AppActivity.Instance.IsActive)
                    ApplyTimerStateLocked(false);
            }
            else
            {
                _audit?.Dispose();
                _audit = null;
                _focusAudit?.Dispose();
                _focusAudit = null;
                _poll?.Dispose();
                _poll = null;
            }
        }
    }

    /// <summary>
    ///     Whether something on screen shows this folder. A host that watches nothing at all — a test,
    ///     a command-line run, a window that has not asked yet — answers true, so background work is
    ///     only abandoned when the window really left the folder behind.
    /// </summary>
    internal bool Shows(string? path)
    {
        lock (_gate)
            return _watched.Count == 0 || path is not null && _watched.Contains(Normalized(path));
    }

    /// <summary>
    ///     Whether a live watcher holds this folder. Every change to a watched folder is reported, so
    ///     the listing may keep answering from its walk until this says otherwise instead of walking
    ///     again on a timer; a folder that refused a watcher, or one no surface shows, is not covered
    ///     and is read normally.
    /// </summary>
    internal bool Watches(string? path) =>
        path is { Length: > 0 }
        && (_watchers.ContainsKey(path) || _watchers.ContainsKey(Normalized(path)));

    private static string Normalized(string path) => Path.TrimEndingDirectorySeparator(path);

    /// <summary>
    ///     Checks the folders on screen for children whose cached number no longer describes them and
    ///     starts measuring those, so a size that changed on disk while the folder stayed open is
    ///     updated within a few seconds instead of when the folder is visited next.
    /// </summary>
    private void Audit()
    {
        if (!AppActivity.Instance.IsActive || Interlocked.Exchange(ref _auditing, 1) == 1)
            return;

        _ = Task.Run(async () =>
        {
            var started = Environment.TickCount64;

            try
            {
                List<string> paths;

                lock (_gate)
                    paths = AuditRound(_owners.Values.SelectMany(list => list)
                        .Distinct(PathComparer)
                        .ToList());

                // The files of a folder that changed are re-read for the same reason a watcher
                // reports it: a panel showing that folder may have no measurement of its own to
                // patch, and the entry list can change along with the number.
                foreach (var path in paths)
                    if (await FolderMeasureService.Instance.AuditAsync(path))
                        Notify(path);
            }
            catch (Exception ex)
            {
                Log.Debug(ex, "Could not audit the folder sizes");
            }
            finally
            {
                Interlocked.Exchange(ref _auditing, 0);

                // A slow volume must not turn the check into a loop of its own: the next round
                // waits until this one has had at least three times as long to rest.
                var elapsed = Environment.TickCount64 - started;
                var next = TimeSpan.FromMilliseconds(Math.Max(AuditInterval.TotalMilliseconds, elapsed * 4));

                lock (_gate)
                    _audit?.Change(AppActivity.Instance.IsActive ? next : Timeout.InfiniteTimeSpan,
                        Timeout.InfiniteTimeSpan);
            }
        });
    }

    /// <summary>
    ///     Checks the folder the window shows on its own, more often than the round the other folders
    ///     take turns in: its numbers are the ones being looked at, and a child that gained or lost
    ///     something has to show the new size without the user walking out and back in.
    /// </summary>
    private void AuditFocus()
    {
        if (!AppActivity.Instance.IsActive || Interlocked.Exchange(ref _focusAuditing, 1) == 1)
            return;

        _ = Task.Run(async () =>
        {
            var started = Environment.TickCount64;

            try
            {
                var focus = IndexFocus.Current;

                // No "the index was just written" check here: a size walk writes the index of the
                // folder it measured into, so that check would skip the folder on screen exactly
                // while its numbers are moving. The audit only reads and stats.
                if (focus is { Length: > 0 } && await FolderMeasureService.Instance.AuditAsync(focus))
                    Notify(focus);
            }
            catch (Exception ex)
            {
                Log.Debug(ex, "Could not audit the folder on screen");
            }
            finally
            {
                Interlocked.Exchange(ref _focusAuditing, 0);

                // A folder on a slow volume, or one with thousands of children, costs what it costs;
                // the next check waits that long again instead of queueing another behind it.
                var elapsed = Environment.TickCount64 - started;
                var next = TimeSpan.FromMilliseconds(Math.Max(FocusAuditInterval.TotalMilliseconds, elapsed * 10));

                lock (_gate)
                    _focusAudit?.Change(AppActivity.Instance.IsActive ? next : Timeout.InfiniteTimeSpan,
                        Timeout.InfiniteTimeSpan);
            }
        });
    }

    /// <summary>
    ///     The folders one audit round checks: the one on screen, then the next few in turn, so a
    ///     session with many tabs costs the same per round as a session with a few.
    /// </summary>
    internal List<string> AuditRound(List<string> folders)
    {
        if (folders.Count <= AuditPerRound)
            return folders;

        var focus = folders.FirstOrDefault(IndexFocus.Is);
        List<string> rest = [.. folders.Where(path => !IndexFocus.Is(path))];
        List<string> round = [];

        if (focus is not null)
            round.Add(focus);

        var budget = Math.Min(AuditPerRound - round.Count, rest.Count);

        // The cursor moves on by one round's worth, so a session walks its folders over the rounds
        // instead of checking the same first few again and again.
        var start = (int)((uint)(Interlocked.Add(ref _auditAt, budget) - budget) % (uint)rest.Count);

        for (var index = 0; index < budget; index++)
            round.Add(rest[(start + index) % rest.Count]);

        return round;
    }

    /// <summary>
    ///     Reports a folder whose own timestamp moved without a usable watcher event, and puts back a
    ///     watcher that stopped, so a folder whose events are lost still refreshes within seconds.
    /// </summary>
    private void Poll()
    {
        if (!AppActivity.Instance.IsActive || Interlocked.Exchange(ref _polling, 1) == 1)
            return;

        try
        {
            List<string> changed = [];

            lock (_gate)
            {
                var wanted = _owners.Values.SelectMany(list => list)
                    .Distinct(PathComparer)
                    .ToList();

                foreach (var path in wanted)
                {
                    if (_timers.ContainsKey(path))
                        continue;

                    if (!_watchers.ContainsKey(path))
                    {
                        var now = Environment.TickCount64;

                        if (_retries.TryGetValue(path, out var attempted)
                            && now - attempted < (long)RetryDelay.TotalMilliseconds)
                            continue;

                        _retries[path] = now;
                        Add(path);
                    }

                    // Writing the folder's index moves its timestamp for a moment, and that write puts
                    // the time back afterwards; a folder in the middle of that is not a change.
                    if (DirectoryIndex.WasJustWritten(path))
                        continue;

                    var stamp = Stamp(path);

                    if (stamp <= 0 || (_folders.TryGetValue(path, out var known) && known == stamp))
                        continue;

                    _folders[path] = stamp;
                    changed.Add(path);
                }
            }

            foreach (var path in changed)
                Notify(path);
        }
        finally
        {
            Interlocked.Exchange(ref _polling, 0);
        }
    }

    private static long Stamp(string path) =>
        Try.Run(() => Directory.GetLastWriteTimeUtc(path).Ticks).GetOrElse(_ => 0L);

    private void Add(string path)
    {
        var watcher = Try.Run(() => new FileSystemWatcher(path)
        {
            IncludeSubdirectories = false,
            // The default handles about a hundred changes before the buffer overflows; an extraction
            // or a build writes far more, and the events after the overflow would be lost.
            InternalBufferSize = 64 * 1024,
            NotifyFilter = NotifyFilters.FileName | NotifyFilters.DirectoryName |
                           NotifyFilters.LastWrite | NotifyFilters.Size | NotifyFilters.Attributes
        }).GetOrNull();

        if (watcher is null)
            return;

        watcher.Created += (_, args) => OnChanged(path, args);
        watcher.Deleted += (_, args) => OnChanged(path, args);
        watcher.Changed += (_, args) => OnChanged(path, args);
        watcher.Renamed += (_, args) => OnChanged(path, args);
        watcher.Error += (_, args) => OnWatcherError(path, args);

        // A folder the account cannot read refuses the watch; keeping that watcher would hide the
        // folder from every later attempt, so it is dropped and the poll tries again later.
        if (!Try.Run(() => watcher.EnableRaisingEvents = true).IsSuccess)
        {
            Log.Debug("Could not enable the watcher of {Path}", path);
            watcher.Dispose();
            return;
        }

        _retries.Remove(path);
        _watchers[path] = watcher;
    }

    private void Remove(string path)
    {
        if (_watchers.TryRemove(path, out var watcher))
            watcher.Dispose();

        if (_timers.Remove(path, out var timer))
            timer.Dispose();

        _entries.Remove(path);
    }

    /// <summary>
    ///     The entries a waiting notification may report on their own, by folder. A write to a file's
    ///     content leaves the entry list alone, so the interface can paint those rows from a stat
    ///     instead of walking the folder again; null means "re-read the folder".
    /// </summary>
    private readonly Dictionary<string, HashSet<string>?> _entries = new(PathComparer);

    /// <summary>Rows one notification carries before the folder is read again instead.</summary>
    private const int MaxEntriesPerNotification = 16;

    private void OnChanged(string path, FileSystemEventArgs args)
    {
        // The folder's own index lives inside it, and writing to it is not a change worth showing.
        // The same write touches the folder's timestamp, and on Linux that arrives as a change of
        // the watched folder itself, so a folder whose index was just written is not a change. The
        // test stays on the entry that changed: a write to the index of a folder on screen must not
        // swallow a real write to one of its files, which is how a copy used to lose its final
        // timestamps.
        if (DirectoryIndex.IsIndexFile(Path.GetFileName(args.FullPath))
            || DirectoryIndex.WasJustWritten(args.FullPath))
            return;

        // The entry that changed carries the marks, not only the folder holding it: a folder's own
        // size lives in its parent's index, so the entry is as stale as everything above it.
        FolderMeasureService.Instance.MarkChanged(args.FullPath);

        // Only a plain write to a file that was already there can be shown as a row; a new, removed
        // or renamed entry changes the list itself, and only a walk knows the whole of it.
        var entry = args.ChangeType == WatcherChangeTypes.Changed ? args.FullPath : null;

        lock (_gate)
        {
            if (!_watchers.ContainsKey(path))
                return;

            // Several entries can be written in one window — parallel downloads, a build — and each of
            // them is still just a row. A window that changes the list itself, or that touches more
            // entries than one notification carries, drops the shortcut and the folder is read again.
            if (_entries.TryGetValue(path, out var known))
            {
                if (known is null || entry is null || known.Count >= MaxEntriesPerNotification)
                    _entries[path] = null;
                else
                    known.Add(entry);
            }
            else
                _entries[path] = entry is null ? null : [entry];

            // One copy writes several events; one notification covers them. A folder that keeps
            // producing events — a download writing into it, an installer, a game saving — must not
            // push the notification out with every event, or a folder that is never quiet would
            // never be refreshed at all. The pending one is left to run instead.
            if (_timers.ContainsKey(path))
                return;

            _timers[path] = new(_ => Flush(path), null, NotifyDelay, Timeout.InfiniteTimeSpan);
        }
    }

    /// <summary>Reports the change one folder gathered and lets the next burst schedule its own.</summary>
    private void Flush(string path)
    {
        HashSet<string>? entries;

        lock (_gate)
        {
            if (_timers.Remove(path, out var timer))
                timer.Dispose();

            entries = _entries.Remove(path, out var known) ? known : null;
        }

        Notify(path, entries is null ? null : Stats(entries));
    }

    /// <summary>
    ///     The numbers the rows of these entries show, read straight from the files. Null when one of
    ///     them is gone or carries more than its own numbers, which makes the notification fall back to
    ///     reading the folder again.
    /// </summary>
    private static List<EntryStatPayload>? Stats(IEnumerable<string> entries)
    {
        List<EntryStatPayload> stats = [];

        foreach (var entry in entries)
        {
            // A link shows where it points and an archive whether it needs a password; neither is in
            // the file's own numbers, so those rows are only right after the folder is read again.
            if (IsLink(entry) || entry.EndsWith(".lnk", StringComparison.OrdinalIgnoreCase)
                || Archives.IsArchive(Path.GetFileName(entry)))
                return null;

            if (Stat(entry) is not { } stat)
                return null;

            stats.Add(stat);
        }

        return stats.Count == 0 ? null : stats;
    }

    private static bool IsLink(string path) =>
        Try.Run(() => File.GetAttributes(path).HasFlag(FileAttributes.ReparsePoint)).GetOrElse(_ => false);

    /// <summary>
    ///     The numbers a row shows, read straight from the entry that changed. Null when it is gone,
    ///     which makes the notification fall back to reading the folder again.
    /// </summary>
    internal static EntryStatPayload? Stat(string path)
    {
        FileSystemInfo info = Directory.Exists(path) ? new DirectoryInfo(path) : new FileInfo(path);

        if (!info.Exists)
            return null;

        return Try.Run(() => new EntryStatPayload(
            info.FullName,
            info is DirectoryInfo,
            info is FileInfo file ? file.Length : 0,
            new DateTimeOffset(info.LastWriteTimeUtc).ToUnixTimeMilliseconds(),
            new DateTimeOffset(info.CreationTimeUtc).ToUnixTimeMilliseconds(),
            info.Attributes.HasFlag(FileAttributes.Hidden) || DotfileRules.IsHidden(info.Name, DotfileRules.TreatedAsHidden),
            info.Attributes.HasFlag(FileAttributes.System))).GetOrNull();
    }

    /// <summary>
    ///     A watcher can stop after a buffer overflow or when its folder is renamed. Tell the
    ///     interface to re-read now; the poll puts the watcher back, so a folder that keeps refusing
    ///     one is not retried in a loop.
    /// </summary>
    private void OnWatcherError(string path, ErrorEventArgs args)
    {
        Serilog.Log.Warning(args.GetException(), "Folder watcher failed for {Path}", path);

        lock (_gate)
            if (_watchers.TryRemove(path, out var watcher))
                watcher.Dispose();

        Notify(path);
    }

    private void Notify(string path, List<EntryStatPayload>? entries = null)
    {
        lock (_gate)
            _folders[path] = Stamp(path);

        // Nothing in that folder is what its cached size says any more, and neither is anything
        // above it: each of those keeps the size of the folder below it.
        FolderMeasureService.Instance.MarkChanged(path);

        // Rows painted from the entries' own numbers leave the entry list as it is, so the walk the
        // pages read stays valid; anything else marks it as old news, which the next read answers
        // from what is on screen while it is walked again in the background.
        if (entries is null)
            ListingSource.Invalidate(path);

        // A written file can change what the repository says about it, whatever the row shows.
        GitStatus.Invalidate(path);

        Try.Run(() => WindowManager.Instance.RunOnMainWindow(() =>
                WindowManager.Instance.Notify("fs.changed", new FsChangedPayload(path, entries))))
            .OnFailure(_ => Log.Debug("Could not report the change in {Path}", path));
    }
}
