using System.Collections.Concurrent;
using System.IO.Enumeration;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Measures child folders in the background: a folder's size and its direct item count come from
///     one enumeration. The per-folder index stays the cache: a child whose number was taken while
///     the folder looked exactly as it does now is trusted, anything else is walked.
/// </summary>
/// <remarks>
///     Sizes and counts used to be separate services, each with its own queue and its own walk of
///     the same directory. One walk now feeds both notifications, and the periodic audit notices a
///     child that changed on disk without walking it, so a size updates while its folder stays open.
///     Work runs on two speeds: the folder the window shows is walked by every worker, the tabs behind
///     it by one of their own, and switching back to a tab promotes what it left in the slow lane. A
///     walk whose folder the window closed is given up instead of finishing a tree nobody looks at.
/// </remarks>
[Singleton]
internal partial class FolderMeasureService
{
    /// <summary>
    ///     A folder at or below this size is measured whole. A cache directory can hold thousands,
    ///     and walking all of them in one visit made navigation crawl, so it is measured in bursts;
    ///     because cached answers are skipped, the next listing continues where this one stopped.
    /// </summary>
    private const int MeasureAll = 2_000;

    private const int Burst = 128;
    private const int FlushDelay = 150;

    /// <summary>
    ///     How many folders a walk gathers before their numbers are written to their indexes. A
    ///     Unity project has thousands of folders, and a write transaction of its own inside every
    ///     one of them put the walk's disk reads behind thousands of commits, while the listing was
    ///     reading the same indexes.
    /// </summary>
    private const int NestedBatch = 256;

    /// <summary>How many folders keep their last results for the page to fetch.</summary>
    private const int LatestFolders = 16;

    /// <summary>
    ///     How long queued work stays welcome before "not on screen" means the user left the folder.
    ///     A listing can be asked for before the window has said which folders it shows.
    /// </summary>
    private const int GraceMilliseconds = 2_000;

    /// <summary>The children one audit round stats; a folder with more is checked in turns.</summary>
    private const int AuditBatch = 512;

    /// <summary>Where the next round of a folder that has more children than one round starts.</summary>
    private readonly ConcurrentDictionary<string, int> _auditFrom = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Folders measured at once. One worker leaves a listing of forty folders waiting in line.</summary>
    private static readonly int Workers = Math.Clamp(Environment.ProcessorCount / 2, 2, 4);

    private static readonly EnumerationOptions TopLevel = new()
    {
        IgnoreInaccessible = true,
        RecurseSubdirectories = false,
        // Junctions and symlinks would either double count or loop forever.
        AttributesToSkip = FileAttributes.ReparsePoint
    };

    private readonly Lock _flushGate = new();

    private readonly ConcurrentDictionary<string, ConcurrentDictionary<string, long>> _pendingCounts =
        new(StringComparer.OrdinalIgnoreCase);

    private readonly ConcurrentDictionary<string, ConcurrentDictionary<string, MeasuredValue>>
        _pendingSizes = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>
    ///     The child folders waiting for a walk. The folder on screen is served before the rest:
    ///     listing a tree queues hundreds of children, and the numbers for the folder the user is
    ///     looking at must never wait behind those.
    /// </summary>
    private readonly FocusedLane<Measurement> _queue = new();

    /// <summary>Children already queued or being walked; listing the folder again queues nothing new.</summary>
    private readonly ConcurrentDictionary<string, byte> _queued = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>The child folders a worker is walking right now, so the panel can say what is moving.</summary>
    private readonly ConcurrentDictionary<string, long> _running = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>
    ///     The newest results per folder. A ping only names the folder; the page reads the numbers
    ///     from here over the data plane, which is what keeps a burst of measurements off the
    ///     window's message channel. Evicted folders are still in their index.
    /// </summary>
    private readonly ConcurrentDictionary<string, MeasuredValues> _latest = new(StringComparer.OrdinalIgnoreCase);

    private sealed class MeasuredValues
    {
        public ConcurrentDictionary<string, long> Sizes { get; } = new(StringComparer.OrdinalIgnoreCase);
        public ConcurrentDictionary<string, long> Counts { get; } = new(StringComparer.OrdinalIgnoreCase);
        public long At { get; set; } = Environment.TickCount64;
    }

    /// <summary>How long a finished burst stays on the background-task chip so it can be seen.</summary>
    private const int VisibleMilliseconds = 4000;

    private readonly Lock _recentGate = new();
    private List<string> _recent = [];
    private long _lastActive;

    private readonly SemaphoreSlim _fastWork = new(0);

    /// <summary>
    ///     The slow lane's own permit: one walk at a time, on a worker of its own, so a folder behind
    ///     the tab on screen never takes the worker the tab needs.
    /// </summary>
    private readonly SemaphoreSlim _slowWork = new(0);

    private bool _flushScheduled;
    private Timer? _flushTimer;

    private FolderMeasureService()
    {
        for (var index = 0; index < Workers; index++)
            _ = Task.Run(() => WorkAsync(slow: false));

        _ = Task.Run(() => WorkAsync(slow: true));
    }

    /// <summary>
    ///     Both lanes of the walk as the panel draws them: the children of the folder on screen, the
    ///     backlog behind them, the walks that are running, and the burst that just finished.
    /// </summary>
    public MeasureQueueSnapshot Snapshot()
    {
        var focused = _queue.SnapshotFocused().Select(item => item.Path).ToList();
        var backlog = _queue.SnapshotBacklog().Select(item => item.Path).ToList();
        var running = _running.Keys.Order(StringComparer.OrdinalIgnoreCase).ToList();

        lock (_recentGate)
        {
            if (focused.Count + backlog.Count + running.Count > 0)
                RememberLocked([.. focused, .. backlog, .. running]);
            else if (Environment.TickCount64 - _lastActive > VisibleMilliseconds)
                _recent = [];

            return new MeasureQueueSnapshot(focused, backlog, running, [.. _recent]);
        }
    }

    /// <summary>Keeps a just-finished burst visible for a moment instead of blinking past the chip.</summary>
    private void RememberLocked(List<string> directories)
    {
        if (directories.Count == 0)
            return;

        _recent = directories;
        _lastActive = Environment.TickCount64;
    }

    /// <summary>
    ///     Bound for the marks: a session may watch a whole tree, and a dropped mark only means an
    ///     old number is shown, which is what the user had before this existed.
    /// </summary>
    private const int ChangedLimit = 4096;

    /// <summary>
    ///     Folders that hold something their cached size does not account for, together with every
    ///     folder above them: a folder's size lives in its parent's index, so a change deep down
    ///     leaves the whole path remembering an old number. The value is when the mark was made, so
    ///     a walk only settles the marks that existed before it started. A mark is memory only; a
    ///     restart starts clean and shows the number the index still has, exactly as before.
    /// </summary>
    private readonly ConcurrentDictionary<string, long> _changed = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Marks a folder and its parents, so opening any of them measures it again.</summary>
    public void MarkChanged(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        Trim();

        var at = Environment.TickCount64;

        for (var current = Path.TrimEndingDirectorySeparator(path); current.Length > 0;
             current = Path.GetDirectoryName(current) ?? "")
            _changed[current] = at;
    }

    /// <summary>Whether this folder changed after what the index remembers about it was written.</summary>
    public bool WasChanged(string path) => _changed.ContainsKey(path);

    /// <summary>
    ///     Marks a folder whose cached number is merely old. Age says nothing about the folders above
    ///     it, and carrying it up would re-walk the whole path for a number that may still be right.
    /// </summary>
    public void MarkAged(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        Trim();
        _changed[Path.TrimEndingDirectorySeparator(path)] = Environment.TickCount64;
    }

    /// <summary>Drops the marks once they outgrew their bound; a lost hint only shows an old number.</summary>
    private void Trim()
    {
        if (_changed.Count > ChangedLimit)
            _changed.Clear();
    }

    /// <summary>
    ///     Drops the mark once a walk that started after it answered with the folder's current
    ///     contents. A change that arrived while the walk was running is newer than its start, so it
    ///     stays marked and the next listing measures the folder again instead of keeping a number
    ///     that the walk already missed.
    /// </summary>
    private void Settle(string path, long started)
    {
        if (_changed.TryGetValue(path, out var at) && at <= started)
            _changed.TryRemove(new KeyValuePair<string, long>(path, at));
    }

    /// <summary>
    ///     Queues the child folders whose number has to be walked again. <paramref name="expected" />
    ///     is what the index currently answers for them, which is what tells a finished walk that the
    ///     folder above it is now wrong too. A child without an answer carries -1.
    /// </summary>
    public void Request(string directory, IReadOnlyCollection<string> children, bool counts,
        IReadOnlyDictionary<string, long>? expected = null)
    {
        var limit = children.Count <= MeasureAll ? children.Count : Burst;

        var queued = children.Take(limit).ToArray();

        // The folder the window shows is served from its own lane, so its numbers come first.
        var focused = IndexFocus.Is(directory);

        foreach (var child in queued)
        {
            var key = Path.Combine(directory, child);

            // A folder that is on screen is listed again on every change and refresh. The walk
            // already running for a child stays: cancelling it there left the larger children
            // unmeasured until the user left the folder.
            if (!_queued.TryAdd(key, 0))
                continue;

            // -1 is "the index has no answer", which is not something a fresh walk can disagree with.
            var known = -1L;

            if (expected is not null && expected.TryGetValue(child, out var value))
                known = value;

            _queue.Enqueue(new Measurement(directory, child, counts, known, Environment.TickCount64), focused);
            (focused ? _fastWork : _slowWork).Release();
        }

        lock (_recentGate)
            RememberLocked([.. queued.Select(child => Path.Combine(directory, child))]);
    }

    /// <summary>
    ///     Moves what was queued for a folder that just came on screen from the slow lane into the fast
    ///     one. A listing can be asked for before the window says which folder it shows, and switching
    ///     back to a tab promotes everything that tab left in the slow lane.
    /// </summary>
    public void Promote(string? directory)
    {
        if (string.IsNullOrWhiteSpace(directory))
            return;

        var folder = Path.TrimEndingDirectorySeparator(directory);

        var moved = _queue.Promote(item => string.Equals(Path.TrimEndingDirectorySeparator(item.Parent), folder,
            StringComparison.OrdinalIgnoreCase));

        // One permit per item, so the fast workers pick the promoted work up. The slow lane's permit
        // for the same item stays behind and is spent finding nothing, which costs one wake.
        for (var index = 0; index < moved; index++)
            _fastWork.Release();
    }

    /// <summary>One child folder waiting for its walk, and what the listing knew about it.</summary>
    private readonly record struct Measurement(string Parent, string Child, bool Counts, long Expected, long QueuedAt)
    {
        public string Path { get; } = System.IO.Path.Combine(Parent, Child);
    }

    /// <summary>
    ///     Whether this work is still worth doing: the folder it belongs to is on screen, or was so
    ///     recently that the window may not have said yet which folder it shows. Walking a tree the
    ///     user has left costs the disk time the folder now on screen needs.
    /// </summary>
    internal static bool StillWanted(string parent, long queuedAt) =>
        Environment.TickCount64 - queuedAt < GraceMilliseconds
        || IndexFocus.Is(parent)
        || DirectoryWatcher.Instance.Shows(parent);

    /// <summary>
    ///     One lane's worker. The fast workers only take what the folder on screen asked for, and the
    ///     slow worker only what the tabs behind it left, so a walk for a folder nobody is looking at
    ///     can never hold a worker the folder on screen needs.
    /// </summary>
    private async Task WorkAsync(bool slow)
    {
        while (true)
        {
            await (slow ? _slowWork : _fastWork).WaitAsync();

            var taken = slow
                ? _queue.TryDequeueBacklog(out var item)
                : _queue.TryDequeueFocused(out item);

            if (!taken)
                continue;

            _running[item.Path] = Environment.TickCount64;

            try
            {
                // A folder renamed or deleted while it waited has nothing left to walk, and the
                // listing that follows drops its row.
                if (!Directory.Exists(item.Path) || !StillWanted(item.Parent, item.QueuedAt))
                    continue;

                var measured = await MeasureAsync(item.Path, item.Parent, item.QueuedAt);

                if (measured is not { } value)
                    continue;

                Queue(_pendingSizes, item.Parent, item.Child, new MeasuredValue(value.Size, value.Stamp));

                if (item.Counts)
                    Queue(_pendingCounts, item.Parent, item.Child, value.Count);

                // A number that moved leaves the folder above it wrong as well, and only its own
                // listing can walk that folder again. This carries a deep change up one level per
                // visit instead of trusting a total that no longer adds up.
                if (item.Expected >= 0 && value.Size != item.Expected)
                    MarkChanged(item.Parent);
            }
            finally
            {
                _running.TryRemove(item.Path, out _);
                _queued.TryRemove(item.Path, out _);
            }
        }
    }

    /// <summary>
    ///     Checks the numbers cached in a folder without walking it: a child folder's own timestamp
    ///     changes when its contents do, so one stat per child tells whether the number written beside
    ///     that timestamp still describes it. A change marks the child for the next listing; a number
    ///     that aged marks it too, so a folder that stays open is measured again instead of showing
    ///     the number it had when it was opened. Answers whether anything was marked.
    /// </summary>
    public async Task<bool> AuditAsync(string directory)
    {
        var cached = await DirectoryIndex.CachedSizesAsync(directory);

        if (cached.Count == 0)
            return false;

        var marked = Audit(directory, cached,
            DirectoryIndex.AgedBefore(SettingsService.Instance.Current.CachedSizeDays));

        // The numbers start moving now instead of waiting for a surface to list the folder again;
        // the ping that follows a measurement reaches every tab and panel showing it.
        if (marked.Count > 0)
            Request(directory, marked, KeepsCounts);

        return marked.Count > 0;
    }

    /// <summary>Whether the index keeps the per-folder count the items column shows.</summary>
    internal static bool KeepsCounts
    {
        get
        {
            var settings = SettingsService.Instance.Current;
            var columns = settings.DefaultView?.Columns;

            return settings.ShouldWriteDirectoryIndex
                   && (columns is null || columns.Contains("items", StringComparer.OrdinalIgnoreCase));
        }
    }

    /// <summary>Marks what the rows no longer describe, and answers which children were marked.</summary>
    internal List<string> Audit(string directory,
        IReadOnlyCollection<KeyValuePair<string, (long Size, long Stamp, long ComputedAt)>> cached, long agedBefore)
    {
        var total = cached.Count;
        var marked = new List<string>(Math.Min(total, AuditBatch));

        // A folder with thousands of children would turn a five-second check into a storm of stats;
        // it is checked in turns instead, so every child still gets its turn within a known time.
        var skip = total > AuditBatch
            ? _auditFrom.AddOrUpdate(directory, 0, (_, at) => (at + AuditBatch) % total)
            : 0;
        var position = 0;

        foreach (var (name, known) in cached)
        {
            var index = position++;

            if (total > AuditBatch && (index < skip || index >= skip + AuditBatch))
                continue;

            var path = Path.Combine(directory, name);

            // The listing that follows drops the row of a folder that is gone.
            var modified = new DateTimeOffset(Directory.GetLastWriteTimeUtc(path)).ToUnixTimeMilliseconds();

            if (known.Stamp > 0 && known.Stamp != modified)
            {
                MarkChanged(path);
                marked.Add(name);
            }
            else if (known.Stamp == 0 || DirectoryIndex.IsAged(known.ComputedAt, agedBefore))
            {
                // No stamp means nothing is known about the folder, so the number is checked again.
                MarkAged(path);
                marked.Add(name);
            }
        }

        return marked;
    }

    /// <summary>
    ///     Size and direct item count of one folder, with the moment the folder itself last changed so
    ///     a listing can tell later that the number is behind. A child whose cached number was taken
    ///     while the folder looked exactly as it does now is trusted; anything else is walked, however
    ///     deep it sits, because a total that leaves out a deeper file is worse than a slow one. An
    ///     unreadable child contributes zero. A folder the window left behind is dropped instead of
    ///     walked to the end, and its number stays missing until it is shown again.
    /// </summary>
    /// <param name="path">The folder to walk.</param>
    /// <param name="parent">The folder on screen whose number this walk fills in.</param>
    /// <param name="queuedAt">When the work was queued, which is what the grace is measured from.</param>
    private async Task<(long Size, long Count, long Stamp)?> MeasureAsync(string path, string parent, long queuedAt)
    {
        var result = await Try.Run(async () =>
        {
            if (!StillWanted(parent, queuedAt))
                return default((long Size, long Count, long Stamp)?);

            var started = Environment.TickCount64;

            // Read before the walk, and in the same unit the listing uses for its own timestamps:
            // this number describes the folder as it is now.
            var stamp = new DateTimeOffset(Directory.GetLastWriteTimeUtc(path)).ToUnixTimeMilliseconds();

            // The numbers this walk gathered are written once the walk is done with the disk, a batch
            // of folders at a time, instead of a transaction of its own in the middle of every folder.
            var nested = new NestedWrites();

            var measured = await WalkAsync(path, parent, queuedAt, nested);

            await nested.FlushAsync();

            if (measured is not { } value)
                return default((long Size, long Count, long Stamp)?);

            Settle(path, started);

            return ((long Size, long Count, long Stamp)?)(value.Size, value.Count, stamp);
        });

        return result.GetOrNull();
    }

    /// <summary>
    ///     One folder of the walk: the length of the files directly inside it, how many items it holds,
    ///     and the child folders whose own numbers it had to walk. The folders are collected first
    ///     because the folder's index is what tells which of them can be trusted, and reading it
    ///     before the children are known cost a database lookup per folder whether or not anything
    ///     could be answered from it.
    /// </summary>
    private async Task<(long Size, long Count)?> WalkAsync(string path, string parent, long queuedAt,
        NestedWrites nested)
    {
        // The same guard every folder had as its own walk: a tree the window left behind is dropped
        // before its next folder is read, not only at the next hundredth entry.
        if (!StillWanted(parent, queuedAt))
            return default;

        long total = 0;
        long count = 0;
        var children = new List<(string Name, long Stamp)>();
        var holdsIndex = false;

        foreach (var entry in Read(path))
        {
            // The folder's own index is its cache for the folders below it, so seeing the file here
            // is what will allow the read below. The entry never counts as an item or as bytes.
            if (entry.IsIndex)
            {
                holdsIndex = true;
                continue;
            }

            // A big tree is given up on once the folder it was measured for left the screen; a
            // check every few entries costs nothing next to the walk itself.
            if (++count % 256 == 0 && !StillWanted(parent, queuedAt))
                return default;

            if (entry.IsDirectory)
            {
                children.Add((entry.Name!, entry.Stamp));
                continue;
            }

            // A single locked file cannot abort the walk: the length comes from the enumeration's
            // own data, so a file that is gone by now still reports what the folder said.
            total += entry.Length;
        }

        if (children.Count == 0)
            return (total, count);

        // A folder whose numbers live in the central database still answers from them, and so does
        // one the blacklist sent there. A folder that keeps its own index and has none yet says
        // nothing, which is what most of a Unity tree looks like: the read is skipped instead of
        // costing a stat per folder, because the enumeration above already showed there is no file.
        var cached = holdsIndex || !DirectoryIndex.HoldsOwnIndex(path)
            ? await DirectoryIndex.CachedSizesAsync(path)
            : null;

        var rows = new Dictionary<string, MeasuredValue>(StringComparer.OrdinalIgnoreCase);

        foreach (var (name, modified) in children)
        {
            var child = Path.Combine(path, name);

            // A child the index answers for is trusted only while the folder still carries the
            // timestamp the number was measured with. A zero stamp is a row from before the column
            // existed, which says nothing and is walked again.
            if (!WasChanged(child) && cached is not null
                                   && cached.TryGetValue(name, out var known)
                                   && known.Stamp > 0 && known.Stamp == modified)
            {
                total += known.Size;
                continue;
            }

            // Each child keeps the guard it had as its own walk, so a folder that cannot be read
            // costs itself and not every folder beside it.
            var measured = (await Try.Run(() => WalkAsync(child, parent, queuedAt, nested))).GetOrNull();

            // A walk that was given up on must not be stored as a folder that holds nothing.
            if (measured is null && !StillWanted(parent, queuedAt))
                return default;

            // Written even when zero: a folder that was emptied must not keep its old size, and a
            // child that cannot be read contributes nothing.
            rows[name] = measured is { } value ? new MeasuredValue(value.Size, modified) : new(0, 0);
            total += measured?.Size ?? 0;
        }

        if (cached is not null)
            await nested.AddAsync(path, rows, cached);

        return (total, count);
    }

    /// <summary>
    ///     The entries of one folder, as the walk needs them. A <see cref="FileSystemInfo" /> per
    ///     entry allocated 475 MB of garbage for a tree of a million files and collected it again
    ///     while the window was waiting, so the length is read straight out of the entry and a name
    ///     is kept for the folders only, which are one entry in thirty.
    /// </summary>
    private static FileSystemEnumerable<WalkEntry> Read(string path) =>
        new(path,
            static (ref FileSystemEntry entry) =>
            {
                // Looking for the index file costs nothing here, and finding it is what tells the
                // walk that this folder has numbers of its children to trust.
                var index = DirectoryIndex.IsIndexFile(entry.FileName);

                return entry.IsDirectory
                    ? new WalkEntry(entry.FileName.ToString(), 0, entry.LastWriteTimeUtc.ToUnixTimeMilliseconds(),
                        true, index)
                    : new WalkEntry(null, entry.Length, 0, false, index);
            },
            TopLevel)
        {
            // The same skip the options ask for, checked here as well: a link this walk followed
            // would count a tree twice, or never stop.
            ShouldIncludePredicate = static (ref FileSystemEntry entry) =>
                (entry.Attributes & FileAttributes.ReparsePoint) == 0
        };

    /// <summary>One entry of a walked folder, without a filesystem object behind it.</summary>
    private readonly record struct WalkEntry(string? Name, long Length, long Stamp, bool IsDirectory, bool IsIndex);

    /// <summary>
    ///     The nested numbers one walk gathered, written a batch of folders at a time instead of in a
    ///     write transaction of its own inside every folder of the tree. A walk of a Unity project
    ///     measures tens of thousands of folders; the folders that can remember their numbers are far
    ///     fewer, and they were the ones making the walk contend with the listing for the same index.
    /// </summary>
    private sealed class NestedWrites
    {
        private readonly List<(string Directory, Dictionary<string, MeasuredValue> Rows)> _pending =
            new(NestedBatch);

        /// <summary>
        ///     Takes one folder's measured children. A folder whose index already holds exactly these
        ///     numbers is dropped instead of rewritten: a walk that ran because the folder above it was
        ///     marked changed meets folders that did not change themselves, and those were most of a
        ///     repeated walk's writes.
        /// </summary>
        public async ValueTask AddAsync(string directory, Dictionary<string, MeasuredValue> rows,
            Dictionary<string, (long Size, long Stamp, long ComputedAt)> cached)
        {
            if (rows.Count == 0 || Unchanged(rows, cached))
                return;

            _pending.Add((directory, rows));

            if (_pending.Count >= NestedBatch)
                await FlushAsync();
        }

        /// <summary>
        ///     Writes what was gathered. Only an index that already exists is updated: a measurement
        ///     must not seed a database into every folder of the tree it just walked.
        /// </summary>
        public async Task FlushAsync()
        {
            if (_pending.Count == 0)
                return;

            var batch = _pending.ToArray();
            _pending.Clear();

            foreach (var (directory, rows) in batch)
                await DirectoryIndex.SetNestedSizesAsync(directory, rows);
        }

        /// <summary>Whether every measured child already sits in the index exactly as measured.</summary>
        private static bool Unchanged(Dictionary<string, MeasuredValue> rows,
            Dictionary<string, (long Size, long Stamp, long ComputedAt)> cached)
        {
            foreach (var (name, measured) in rows)
                if (!cached.TryGetValue(name, out var known)
                    || known.Size != measured.Value || known.Stamp != measured.Stamp)
                    return false;

            return true;
        }
    }

    private void Queue<T>(ConcurrentDictionary<string, ConcurrentDictionary<string, T>> pending,
        string parent, string child, T value)
    {
        pending.GetOrAdd(parent, _ => new(StringComparer.OrdinalIgnoreCase))[child] = value;

        lock (_flushGate)
        {
            // A throttle, not a debounce: a long stream of measurements still reaches the interface
            // every FlushDelay instead of waiting for the whole listing to finish.
            if (_flushScheduled)
                return;

            _flushScheduled = true;
            _flushTimer ??= new(_ => Flush(), null, Timeout.Infinite, Timeout.Infinite);
            _flushTimer.Change(FlushDelay, Timeout.Infinite);
        }
    }

    private void Flush()
    {
        lock (_flushGate)
            _flushScheduled = false;

        var sizes = Take(_pendingSizes);
        var counts = Take(_pendingCounts);

        if (sizes.Count == 0 && counts.Count == 0)
            return;

        var parents = new HashSet<string>(sizes.Keys, StringComparer.OrdinalIgnoreCase);

        foreach (var parent in counts.Keys)
            parents.Add(parent);

        // The ping carries the folder and nothing else: a listing of a thousand folders would
        // otherwise put a thousand numbers through the window's message channel every 150 ms.
        foreach (var parent in parents)
        {
            Remember(parent, sizes, counts);
            var path = parent;

            WindowManager.Instance.RunOnMainWindow(() =>
                WindowManager.Instance.Notify("fs.measure", new FsMeasurePayload(path)));
        }

        _ = PersistAsync(sizes, counts);
    }

    /// <summary>The numbers a ping announced for one folder, for the data plane to answer with.</summary>
    public (Dictionary<string, long> Sizes, Dictionary<string, long> Counts) Latest(string directory)
    {
        if (!_latest.TryGetValue(directory, out var latest))
            return ([], []);

        latest.At = Environment.TickCount64;

        return (new Dictionary<string, long>(latest.Sizes, StringComparer.OrdinalIgnoreCase),
            new Dictionary<string, long>(latest.Counts, StringComparer.OrdinalIgnoreCase));
    }

    private void Remember(string parent,
        Dictionary<string, Dictionary<string, MeasuredValue>> sizes,
        Dictionary<string, Dictionary<string, long>> counts)
    {
        var latest = _latest.GetOrAdd(parent, _ => new MeasuredValues());
        latest.At = Environment.TickCount64;

        if (sizes.TryGetValue(parent, out var measuredSizes))
            foreach (var (name, value) in measuredSizes)
                latest.Sizes[name] = value.Value;

        if (counts.TryGetValue(parent, out var measuredCounts))
            foreach (var (name, value) in measuredCounts)
                latest.Counts[name] = value;

        // Browsing a tree must not grow this without end; an evicted folder keeps its numbers in
        // its index, which is what the next listing paints from.
        while (_latest.Count > LatestFolders)
        {
            var oldest = _latest.MinBy(pair => pair.Value.At).Key;

            if (oldest is null || oldest == parent || !_latest.TryRemove(oldest, out _))
                break;
        }
    }

    /// <summary>
    ///     Writes a whole batch in one transaction per folder. Doing this per measured child made a
    ///     folder with thirty children open thirty SQLite write transactions while a listing was
    ///     also trying to read the same index.
    /// </summary>
    private static async Task PersistAsync(
        Dictionary<string, Dictionary<string, MeasuredValue>> sizes,
        Dictionary<string, Dictionary<string, long>> counts)
    {
        try
        {
            foreach (var (parent, values) in sizes)
                await DirectoryIndex.SetSizesAsync(parent, values);

            foreach (var (parent, values) in counts)
                await DirectoryIndex.SetCountsAsync(parent, values);
        }
        catch (Exception ex)
        {
            Serilog.Log.Warning(ex, "Could not persist the measured folder sizes");
        }
    }

    private static Dictionary<string, Dictionary<string, T>> Take<T>(
        ConcurrentDictionary<string, ConcurrentDictionary<string, T>> pending)
    {
        var batch = new Dictionary<string, Dictionary<string, T>>(StringComparer.OrdinalIgnoreCase);

        foreach (var parent in pending.Keys.ToList())
            if (pending.TryRemove(parent, out var values) && !values.IsEmpty)
                batch[parent] = new(values, StringComparer.OrdinalIgnoreCase);

        return batch;
    }
}

/// <summary>
///     The walk as one moment: the children of the folder on screen, the backlog behind them, the
///     folders a worker is walking, and the burst that finished a moment ago.
/// </summary>
internal sealed record MeasureQueueSnapshot(
    List<string> Focused,
    List<string> Backlog,
    List<string> Running,
    List<string> Recent);
