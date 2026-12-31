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
///     Focus only sets priority: the folder the window shows is walked by the fast workers, everything
///     else sits in a lazy backlog of its own that still drains to completion. Walking is never
///     abandoned because the user moved on, and a folder is never left out because its parent has
///     many children.
/// </remarks>
[Singleton]
internal partial class FolderMeasureService
{
    private const int FlushDelay = 150;

    /// <summary>
    ///     How many folders a walk gathers before their numbers are written to their indexes. A
    ///     Unity project has thousands of folders, and a write transaction of its own inside every
    ///     one of them put the walk's disk reads behind thousands of commits, while the listing was
    ///     reading the same indexes.
    /// </summary>
    private const int NestedBatch = 256;

    /// <summary>
    ///     How many folders keep their last results for the page to fetch. A walk can finish folders
    ///     for several parents in one burst, so the bound leaves room for more than the one on screen;
    ///     an evicted folder still has its numbers in its index.
    /// </summary>
    private const int LatestFolders = 64;

    /// <summary>The children one audit round stats; a folder with more is checked in turns.</summary>
    private const int AuditBatch = 512;

    /// <summary>Where the next round of a folder that has more children than one round starts.</summary>
    private readonly ConcurrentDictionary<string, int> _auditFrom = new(PathComparison.Comparer);

    /// <summary>Folders measured at once. One worker leaves a listing of forty folders waiting in line.</summary>
    private static readonly int Workers = Math.Clamp(Environment.ProcessorCount / 2, 2, 4);

    /// <summary>
    ///     Directory jobs one focused walk keeps in flight across every level. Small folders finish
    ///     while the large ones keep making progress, and the count stays bounded like the disk queues
    ///     behind it.
    /// </summary>
    private static readonly int WalkWorkers = Math.Clamp(Environment.ProcessorCount, 4, 8);

    /// <summary>
    ///     The lazy lane's workers. Two keep one huge folder from freezing every folder behind it while
    ///     staying low enough not to compete with the folder on screen or hammer the disk.
    /// </summary>
    private static readonly int SlowWorkers = Math.Clamp(Environment.ProcessorCount / 2, 1, 2);

    private static readonly EnumerationOptions TopLevel = new()
    {
        IgnoreInaccessible = true,
        RecurseSubdirectories = false,
        // Junctions and symlinks would either double count or loop forever.
        AttributesToSkip = FileAttributes.ReparsePoint
    };

    private readonly Lock _flushGate = new();

    private readonly ConcurrentDictionary<string, ConcurrentDictionary<string, long>> _pendingCounts =
        new(PathComparison.Comparer);

    private readonly ConcurrentDictionary<string, ConcurrentDictionary<string, MeasuredValue>>
        _pendingSizes = new(PathComparison.Comparer);

    /// <summary>
    ///     The child folders waiting for a walk. The folder on screen is served before the rest:
    ///     listing a tree queues hundreds of children, and the numbers for the folder the user is
    ///     looking at must never wait behind those.
    /// </summary>
    private readonly FocusedLane<Measurement> _queue = new();

    /// <summary>
    ///     Directory jobs of the focused walks, split by the folder that owns each root and by
    ///     whether the job is a root or a descendant. The folder on screen is served before the rest:
    ///     all its roots first, then its descendants, then the lazy backlog of other folders. A focus
    ///     switch moves every pending job between the lanes without changing the signal count.
    /// </summary>
    private readonly Lock _jobsGate = new();
    private readonly Queue<WalkNode> _focusedRootJobs = new();
    private readonly Queue<WalkNode> _focusedDescendantJobs = new();
    private readonly Queue<WalkNode> _lazyRootJobs = new();
    private readonly Queue<WalkNode> _lazyDescendantJobs = new();
    private readonly SemaphoreSlim _jobSignal = new(0);
    private string? _jobsFocus;
    private string? _seenIndexFocus;

    /// <summary>Children already queued or being walked; listing the folder again queues nothing new.</summary>
    private readonly ConcurrentDictionary<string, byte> _queued = new(PathComparison.Comparer);

    /// <summary>The child folders a worker is walking right now, so the panel can say what is moving.</summary>
    private readonly ConcurrentDictionary<string, long> _running = new(PathComparison.Comparer);

    /// <summary>
    ///     The newest results per folder. A ping only names the folder; the page reads the numbers
    ///     from here over the data plane, which is what keeps a burst of measurements off the
    ///     window's message channel. Evicted folders are still in their index.
    /// </summary>
    private readonly ConcurrentDictionary<string, MeasuredValues> _latest = new(PathComparison.Comparer);

    private readonly record struct LatestNumber(long Value, long Stamp, long ComputedAt);

    private sealed class MeasuredValues
    {
        public ConcurrentDictionary<string, LatestNumber> Sizes { get; } = new(PathComparison.Comparer);
        public ConcurrentDictionary<string, LatestNumber> Counts { get; } = new(PathComparison.Comparer);
        public long At { get; set; } = Environment.TickCount64;
    }

    /// <summary>How long a finished burst stays on the background-task chip so it can be seen.</summary>
    private const int VisibleMilliseconds = 4000;

    private readonly Lock _recentGate = new();
    private List<string> _recent = [];
    private long _lastActive;

    /// <summary>
    ///     Serializes index writes, so a slower flush cannot commit an older number after a newer
    ///     measurement of the same folder.
    /// </summary>
    private readonly SemaphoreSlim _persistGate = new(1, 1);

    private bool _flushScheduled;
    private Timer? _flushTimer;
    private TaskCompletionSource _activityGate;

    private FolderMeasureService()
    {
        _activityGate = AppActivity.Instance.IsActive
            ? CompletedActivity()
            : new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        AppActivity.Instance.Changed += OnActivityChanged;

        for (var index = 0; index < Workers; index++)
            _ = Task.Run(() => WorkAsync(slow: false));

        for (var index = 0; index < SlowWorkers; index++)
            _ = Task.Run(() => WorkAsync(slow: true));

        for (var index = 0; index < WalkWorkers; index++)
            _ = Task.Run(WalkWorkerAsync);
    }

    private static TaskCompletionSource CompletedActivity()
    {
        var source = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        source.SetResult();
        return source;
    }

    /// <summary>Wakes the walkers on return; a new gate holds them again while inactive.</summary>
    private void OnActivityChanged(bool active)
    {
        if (active)
        {
            Volatile.Read(ref _activityGate).TrySetResult();
            return;
        }

        if (Volatile.Read(ref _activityGate).Task.IsCompleted)
            Interlocked.Exchange(ref _activityGate, new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously));
    }

    private async Task WaitForActivityAsync()
    {
        while (!AppActivity.Instance.IsActive)
            await Volatile.Read(ref _activityGate).Task.ConfigureAwait(false);
    }

    /// <summary>
    ///     Both lanes of the walk as the panel draws them: the children of the folder on screen, the
    ///     backlog behind them, the walks that are running, and the burst that just finished.
    /// </summary>
    public MeasureQueueSnapshot Snapshot()
    {
        var focused = _queue.SnapshotFocused().Select(item => item.Path).ToList();
        var backlog = _queue.SnapshotBacklog().Select(item => item.Path).ToList();
        var running = _running.Keys.Order(PathComparison.Comparer).ToList();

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
    private readonly ConcurrentDictionary<string, long> _changed = new(PathComparison.Comparer);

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

    /// <summary>Drops the oldest marks once they outgrew their bound; a lost hint only shows an old number.</summary>
    private void Trim()
    {
        if (_changed.Count <= ChangedLimit)
            return;

        // Keep the newer half: those are the changes an upcoming listing is most likely to meet.
        var keep = _changed.OrderByDescending(pair => pair.Value)
            .Take(ChangedLimit / 2)
            .Select(pair => pair.Key)
            .ToHashSet(PathComparison.Comparer);

        foreach (var key in _changed.Keys.ToList())
            if (!keep.Contains(key))
                _changed.TryRemove(key, out _);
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
        if (children.Count == 0)
            return;

        // The folder the window shows is served from its own lane, so its numbers come first. Every
        // other folder still goes into the lazy lane and is walked to the end; nothing is capped.
        var focused = IndexFocus.Is(directory);

        foreach (var child in children)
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

            try
            {
                _queue.Enqueue(new Measurement(directory, child, counts, known), focused);
            }
            catch
            {
                _queued.TryRemove(key, out _);
                throw;
            }
        }

        // The focus can move while a large listing is still being queued. Reclassifying after the
        // loop ensures late entries cannot stay in the backlog of the folder now on screen.
        if (focused != IndexFocus.Is(directory))
            _queue.Reprioritize(item => IndexFocus.Is(item.Parent));

        lock (_recentGate)
            RememberLocked([.. children.Select(child => Path.Combine(directory, child))]);
    }

    /// <summary>
    ///     Moves what was queued for a folder that just came on screen from the slow lane into the fast
    ///     one, and puts older fast-lane work back into the backlog. A listing can be asked for before
    ///     the window says which folder it shows, and switching back to a tab promotes everything that
    ///     tab left in the slow lane.
    /// </summary>
    public void Promote(string? directory)
    {
        if (string.IsNullOrWhiteSpace(directory))
            return;

        var folder = Path.TrimEndingDirectorySeparator(directory);

        _queue.Reprioritize(item => string.Equals(Path.TrimEndingDirectorySeparator(item.Parent), folder,
            PathComparison.Comparison));

        // The walker queues cover the jobs of the measurements that were already dispatched, so a
        // focus switch has to move them too instead of only reordering the measurements still waiting.
        lock (_jobsGate)
        {
            _seenIndexFocus = IndexFocus.Current;
            _jobsFocus = folder;
            ReprioritizeJobsLocked();
        }
    }

    /// <summary>One child folder waiting for its walk, and what the listing knew about it.</summary>
    private readonly record struct Measurement(string Parent, string Child, bool Counts, long Expected)
    {
        public string Path { get; } = System.IO.Path.Combine(Parent, Child);
    }

    /// <summary>One focused child walk: its result is reported to the listing once its tree resolves.</summary>
    private sealed class WalkRoot(Measurement item, NestedWrites nested, long started, long agedBefore)
    {
        public Measurement Item { get; } = item;
        public string ParentFolder { get; } = Path.TrimEndingDirectorySeparator(item.Parent);
        public NestedWrites Nested { get; } = nested;
        public long Started { get; } = started;
        public long AgedBefore { get; } = agedBefore;
    }

    /// <summary>
    ///     One directory of a focused walk. Its own enumeration fills <see cref="Size" /> and
    ///     <see cref="Count" /> with direct files and entries, then children add their totals and
    ///     rows under <see cref="Gate" /> as they finish; the last child completes the folder's
    ///     index row and hands the total to its parent.
    /// </summary>
    private sealed class WalkNode(WalkRoot root, WalkNode? parent, string? name, string path, long stamp)
    {
        public WalkRoot Root { get; } = root;
        public WalkNode? Parent { get; } = parent;
        public string? Name { get; } = name;
        public string Path { get; } = path;
        public long Stamp { get; set; } = stamp;
        public Lock Gate { get; } = new();
        public long Size { get; set; }
        public long Count { get; set; }
        public int Pending { get; set; }
        public Dictionary<string, MeasuredValue>? Rows { get; set; }
        public Dictionary<string, (long Size, long Stamp, long ComputedAt)>? Cached { get; set; }
    }

    /// <summary>
    ///     One lane's worker. Fast workers only take what the folder on screen asked for, and slow
    ///     workers only the backlog, so a walk for a folder nobody is looking at can never hold a
    ///     worker the folder on screen needs. A worker catches every failure of one measurement and
    ///     keeps going, so the queue can never lose its workers for good. A focused measurement is
    ///     handed to the shared parallel walk instead of occupying its dispatcher for the whole tree.
    /// </summary>
    private async Task WorkAsync(bool slow)
    {
        while (true)
        {
            await WaitForActivityAsync().ConfigureAwait(false);
            Measurement item;

            try
            {
                item = slow
                    ? await _queue.DequeueBacklogAsync()
                    : await _queue.DequeueFocusedAsync();
            }
            catch (Exception ex)
            {
                Serilog.Log.Warning(ex, "A folder measurement worker could not wait for work");
                await Task.Delay(100);
                continue;
            }

            await WaitForActivityAsync().ConfigureAwait(false);

            if (slow)
                await ProcessAsync(item);
            else
                Dispatch(item);
        }
    }

    /// <summary>
    ///     Starts one focused child walk in the shared parallel walker. All the children of the folder
    ///     on screen get their root job queued right away, so a few huge folders can no longer hide
    ///     the small siblings behind them.
    /// </summary>
    private void Dispatch(Measurement item)
    {
        _running[item.Path] = Environment.TickCount64;

        // A folder renamed or deleted while it waited has nothing left to walk, and the listing
        // that follows drops its row.
        if (!Directory.Exists(item.Path))
        {
            _running.TryRemove(item.Path, out _);
            _queued.TryRemove(item.Path, out _);
            return;
        }

        // A folder on screen serves its descendants first; work another folder left behind stays in
        // the backlog lane instead of holding a walker the new folder needs.
        var root = new WalkRoot(item, new NestedWrites(), Environment.TickCount64,
            DirectoryIndex.AgedBefore(SettingsService.Instance.Current.CachedSizeDays));

        SubmitJob(new WalkNode(root, null, null, item.Path, 0));
    }

    /// <summary>Adds one directory job; roots and descendants of the folder on screen go first.</summary>
    private void SubmitJob(WalkNode node)
    {
        lock (_jobsGate)
        {
            SyncFocusLocked();
            EnqueueJobLocked(node);
        }

        _jobSignal.Release();
    }

    /// <summary>
    ///     Takes the next directory job in priority order: roots of the folder on screen, its
    ///     descendants, then the lazy roots and descendants of other folders. The focus is checked
    ///     before each dequeue, so a switch that did not go through <see cref="Promote" /> still
    ///     reorders everything pending before the next job is handed out.
    /// </summary>
    private async ValueTask<WalkNode> NextJobAsync()
    {
        while (true)
        {
            await WaitForActivityAsync().ConfigureAwait(false);
            await _jobSignal.WaitAsync().ConfigureAwait(false);
            await WaitForActivityAsync().ConfigureAwait(false);

            lock (_jobsGate)
            {
                SyncFocusLocked();

                if (_focusedRootJobs.TryDequeue(out var focusedRoot))
                    return focusedRoot;

                if (_focusedDescendantJobs.TryDequeue(out var focusedDescendant))
                    return focusedDescendant;

                if (_lazyRootJobs.TryDequeue(out var lazyRoot))
                    return lazyRoot;

                if (_lazyDescendantJobs.TryDequeue(out var lazyDescendant))
                    return lazyDescendant;
            }
        }
    }

    /// <summary>
    ///     Moves every pending job to the lane of the folder the window now shows. Jobs keep their
    ///     relative order inside each lane, nothing is dropped or duplicated, and no signal is added
    ///     or removed because the total number of queued jobs did not change.
    /// </summary>
    private void SyncFocusLocked()
    {
        var focus = IndexFocus.Current;

        if (string.Equals(_seenIndexFocus, focus, PathComparison.Comparison))
            return;

        _seenIndexFocus = focus;
        _jobsFocus = focus;
        ReprioritizeJobsLocked();
    }

    private bool IsFocusedJobLocked(WalkNode node) =>
        _jobsFocus is { Length: > 0 } focus
        && string.Equals(node.Root.ParentFolder, focus, PathComparison.Comparison);

    private void EnqueueJobLocked(WalkNode node)
    {
        var focused = IsFocusedJobLocked(node);

        if (node.Parent is null)
            (focused ? _focusedRootJobs : _lazyRootJobs).Enqueue(node);
        else
            (focused ? _focusedDescendantJobs : _lazyDescendantJobs).Enqueue(node);
    }

    private void ReprioritizeJobsLocked()
    {
        RebuildJobsLocked(_focusedRootJobs, _lazyRootJobs);
        RebuildJobsLocked(_focusedDescendantJobs, _lazyDescendantJobs);
    }

    /// <summary>
    ///     Rebuilds one pair of lanes around the current focus: matching jobs move ahead, others move
    ///     to the lazy lane, with the earlier lazy order kept before the newly demoted jobs.
    /// </summary>
    private void RebuildJobsLocked(Queue<WalkNode> focused, Queue<WalkNode> lazy)
    {
        List<WalkNode> promoted = [];
        List<WalkNode> demoted = [];

        foreach (var node in lazy)
            if (!IsFocusedJobLocked(node))
                demoted.Add(node);

        foreach (var node in focused)
            if (!IsFocusedJobLocked(node))
                demoted.Add(node);

        foreach (var node in focused)
            if (IsFocusedJobLocked(node))
                promoted.Add(node);

        foreach (var node in lazy)
            if (IsFocusedJobLocked(node))
                promoted.Add(node);

        focused.Clear();
        lazy.Clear();

        foreach (var node in promoted)
            focused.Enqueue(node);

        foreach (var node in demoted)
            lazy.Enqueue(node);
    }

    /// <summary>The pending walker jobs in dequeue order; used by tests to verify focus switching.</summary>
    internal JobQueueSnapshot PendingJobs()
    {
        lock (_jobsGate)
        {
            SyncFocusLocked();

            return new(
                [.. _focusedRootJobs.Select(ToPendingJob)],
                [.. _focusedDescendantJobs.Select(ToPendingJob)],
                [.. _lazyRootJobs.Select(ToPendingJob)],
                [.. _lazyDescendantJobs.Select(ToPendingJob)]);
        }
    }

    private static PendingJob ToPendingJob(WalkNode node) =>
        new(node.Root.ParentFolder, node.Path, node.Parent is null);

    /// <summary>The focused walker loop: one directory job at a time, bounded by the walker count.</summary>
    private async Task WalkWorkerAsync()
    {
        while (true)
        {
            await WaitForActivityAsync().ConfigureAwait(false);
            WalkNode node;

            try
            {
                node = await NextJobAsync();
            }
            catch (Exception ex)
            {
                Serilog.Log.Warning(ex, "A folder walker could not wait for work");
                await Task.Delay(100);
                continue;
            }

            try
            {
                await ProcessNodeAsync(node);
            }
            catch (Exception ex)
            {
                Serilog.Log.Warning(ex, "Could not measure the folder {Path}", node.Path);

                try
                {
                    await PropagateAsync(node, failed: true);
                }
                catch (Exception inner)
                {
                    Serilog.Log.Warning(inner, "Could not finish the folder walk of {Path}", node.Path);
                }
            }
        }
    }

    /// <summary>
    ///     Enumerates one directory of a focused walk, combines what its children already resolved
    ///     from the cache, and queues the remaining child directories as their own jobs. Each folder
    ///     still computes its own direct bytes and item count; the parents add the child totals back
    ///     up as the last child of each folder finishes. Nothing waits on a recursive call, so a huge
    ///     subtree cannot occupy a walker while its smaller siblings wait.
    /// </summary>
    private async Task ProcessNodeAsync(WalkNode node)
    {
        try
        {
            if (HoldNodeForTest is { } hold)
                await hold(node.Path);

            if (node.Parent is null && !Directory.Exists(node.Path))
            {
                await PropagateAsync(node, failed: true);
                return;
            }

            // Read before the walk, and in the same unit the listing uses for its own timestamps:
            // this number describes the folder as it is now.
            var stamp = node.Parent is null
                ? new DateTimeOffset(Directory.GetLastWriteTimeUtc(node.Path)).ToUnixTimeMilliseconds()
                : node.Stamp;

            if (node.Parent is null)
                node.Stamp = stamp;

            long total = 0;
            long count = 0;
            var children = new List<(string Name, long Stamp)>();
            var holdsIndex = false;

            foreach (var entry in Read(node.Path))
            {
                // The folder's own index is its cache for the folders below it, so seeing the file here
                // is what will allow the read below. The entry never counts as an item or as bytes.
                if (entry.IsIndex)
                {
                    holdsIndex = true;
                    continue;
                }

                count++;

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
            {
                node.Size = total;
                node.Count = count;
                Settle(node.Path, node.Root.Started);
                await PropagateAsync(node, failed: false);
                return;
            }

            // A folder whose numbers live in the central database still answers from them, and so does
            // one the blacklist sent there. A folder that keeps its own index and has none yet says
            // nothing, which is what most of a Unity tree looks like: the read is skipped instead of
            // costing a stat per folder, because the enumeration above already showed there is no file.
            var cached = holdsIndex || !DirectoryIndex.HoldsOwnIndex(node.Path)
                ? await DirectoryIndex.CachedSizesAsync(node.Path)
                : null;

            var walk = new List<(string Name, long Stamp)>();
            var rows = cached is null ? null : new Dictionary<string, MeasuredValue>(PathComparison.Comparer);

            foreach (var (name, modified) in children)
            {
                var child = Path.Combine(node.Path, name);

                // A child the index answers for is trusted only while the folder still carries the
                // timestamp the number was measured with and the number has not aged out. A zero stamp
                // is a row from before the column existed, and an old number may predate a deep change
                // that never moved the folder's own timestamp, so both are walked again.
                if (cached is not null
                    && !WasChanged(child)
                    && cached.TryGetValue(name, out var known)
                    && known.Stamp > 0 && known.Stamp == modified
                    && !DirectoryIndex.IsAged(known.ComputedAt, node.Root.AgedBefore))
                {
                    total += known.Size;
                    continue;
                }

                walk.Add((name, modified));
            }

            node.Size = total;
            node.Count = count;
            node.Rows = rows;
            node.Cached = cached;

            if (walk.Count == 0)
            {
                Settle(node.Path, node.Root.Started);
                await PropagateAsync(node, failed: false);
                return;
            }

            // Build every child before publishing the count, so a child finishing immediately can
            // never resolve the folder before the remaining siblings were queued.
            var next = new WalkNode[walk.Count];

            for (var index = 0; index < walk.Count; index++)
            {
                var (name, modified) = walk[index];
                next[index] = new(node.Root, node, name, Path.Combine(node.Path, name), modified);
            }

            node.Pending = walk.Count;

            foreach (var child in next)
                SubmitJob(child);
        }
        catch (Exception ex)
        {
            Serilog.Log.Warning(ex, "Could not measure the folder {Path}", node.Path);
            await PropagateAsync(node, failed: true);
        }
    }

    /// <summary>
    ///     Adds one resolved directory to its parent, writing the folder's own index rows when its
    ///     last child arrives, and walks the completed totals up to the top-level measurement. The
    ///     loop is iterative so a deep tree cannot grow the stack while resolving bottom-up.
    /// </summary>
    private async Task PropagateAsync(WalkNode node, bool failed)
    {
        while (true)
        {
            var size = failed ? 0 : node.Size;
            var parent = node.Parent;

            if (parent is null)
            {
                await FinishRootAsync(node, failed);
                return;
            }

            bool ready;

            lock (parent.Gate)
            {
                // Written even when zero: a folder that was emptied must not keep its old size, and a
                // child that cannot be read contributes nothing. Its timestamp is kept too, so an
                // unreadable folder is not re-walked on every listing; the age check retries it later.
                if (!failed)
                    parent.Size += size;

                if (parent.Rows is not null && node.Name is not null)
                    parent.Rows[node.Name] = new MeasuredValue(size, node.Stamp);

                parent.Pending--;
                ready = parent.Pending == 0;
            }

            if (!ready)
                return;

            if (parent.Cached is not null && parent.Rows is { Count: > 0 })
            {
                try
                {
                    await parent.Root.Nested.AddAsync(parent.Path, parent.Rows, parent.Cached,
                        parent.Root.AgedBefore);
                }
                catch (Exception ex)
                {
                    Serilog.Log.Warning(ex, "Could not write the nested folder sizes of {Path}", parent.Path);
                }
            }

            Settle(parent.Path, parent.Root.Started);
            node = parent;
            failed = false;
        }
    }

    /// <summary>Test hook observing the order in which focused child measurements complete.</summary>
    internal Action<string>? CompletedForTest { get; set; }

    /// <summary>Test hook awaited before a walker enumerates a directory, so a test can hold old work.</summary>
    internal Func<string, Task>? HoldNodeForTest { get; set; }

    /// <summary>Publishes a finished focused child measurement, then releases its queue slot.</summary>
    private async Task FinishRootAsync(WalkNode node, bool failed)
    {
        var root = node.Root;
        var item = root.Item;

        try
        {
            if (failed)
                return;

            await root.Nested.FlushAsync();

            var value = (node.Size, node.Count, node.Stamp);

            CompletedForTest?.Invoke(item.Path);
            Queue(_pendingSizes, item.Parent, item.Child, new MeasuredValue(value.Size, value.Stamp));

            if (item.Counts)
                Queue(_pendingCounts, item.Parent, item.Child, value.Count);

            // A number that moved leaves the folder above it wrong as well, and only its own
            // listing can walk that folder again. This carries a deep change up one level per
            // visit instead of trusting a total that no longer adds up.
            if (item.Expected >= 0 && value.Size != item.Expected)
                MarkChanged(item.Parent);
        }
        catch (Exception ex)
        {
            Serilog.Log.Warning(ex, "Could not finish measuring the folder {Path}", item.Path);
        }
        finally
        {
            _running.TryRemove(item.Path, out _);
            _queued.TryRemove(item.Path, out _);
        }
    }

    private async Task ProcessAsync(Measurement item)
    {
        _running[item.Path] = Environment.TickCount64;

        try
        {
            // A folder renamed or deleted while it waited has nothing left to walk, and the
            // listing that follows drops its row.
            if (!Directory.Exists(item.Path))
                return;

            var measured = await MeasureAsync(item.Path);

            if (measured is not { } value)
                return;

            Queue(_pendingSizes, item.Parent, item.Child, new MeasuredValue(value.Size, value.Stamp));

            if (item.Counts)
                Queue(_pendingCounts, item.Parent, item.Child, value.Count);

            // A number that moved leaves the folder above it wrong as well, and only its own
            // listing can walk that folder again. This carries a deep change up one level per
            // visit instead of trusting a total that no longer adds up.
            if (item.Expected >= 0 && value.Size != item.Expected)
                MarkChanged(item.Parent);
        }
        catch (Exception ex)
        {
            Serilog.Log.Warning(ex, "Could not measure the folder {Path}", item.Path);
        }
        finally
        {
            _running.TryRemove(item.Path, out _);
            _queued.TryRemove(item.Path, out _);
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
        // the ping that follows a measurement reaches every tab and panel showing it. The cached
        // numbers are the comparison, so a total that moved still marks the folder above it.
        if (marked.Count > 0)
            Request(directory, marked, KeepsCounts,
                cached.ToDictionary(pair => pair.Key, pair => pair.Value.Size,
                    PathComparison.Comparer));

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
    ///     while the folder looked exactly as it does now and is still fresh is trusted; anything
    ///     else is walked, however deep it sits, because a total that leaves out a deeper file is
    ///     worse than a slow one. An unreadable child contributes zero. Every walk runs to the end.
    /// </summary>
    /// <param name="path">The folder to walk.</param>
    private async Task<(long Size, long Count, long Stamp)?> MeasureAsync(string path)
    {
        var result = await Try.Run(async () =>
        {
            var started = Environment.TickCount64;

            // Read before the walk, and in the same unit the listing uses for its own timestamps:
            // this number describes the folder as it is now.
            var stamp = new DateTimeOffset(Directory.GetLastWriteTimeUtc(path)).ToUnixTimeMilliseconds();

            // The same age policy the listing applies to its cached rows; a nested walk must not
            // keep trusting a deeper number the folder above it was re-walked to refresh.
            var agedBefore = DirectoryIndex.AgedBefore(SettingsService.Instance.Current.CachedSizeDays);

            // The numbers this walk gathered are written once the walk is done with the disk, a batch
            // of folders at a time, instead of a transaction of its own in the middle of every folder.
            var nested = new NestedWrites();

            var measured = await WalkAsync(path, started, agedBefore, nested);

            await nested.FlushAsync();

            if (measured is not { } value)
                return default((long Size, long Count, long Stamp)?);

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
    private async Task<(long Size, long Count)?> WalkAsync(string path, long started, long agedBefore,
        NestedWrites nested)
    {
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

            count++;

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
        {
            Settle(path, started);
            return (total, count);
        }

        // A folder whose numbers live in the central database still answers from them, and so does
        // one the blacklist sent there. A folder that keeps its own index and has none yet says
        // nothing, which is what most of a Unity tree looks like: the read is skipped instead of
        // costing a stat per folder, because the enumeration above already showed there is no file.
        var cached = holdsIndex || !DirectoryIndex.HoldsOwnIndex(path)
            ? await DirectoryIndex.CachedSizesAsync(path)
            : null;

        var rows = new Dictionary<string, MeasuredValue>(PathComparison.Comparer);

        foreach (var (name, modified) in children)
        {
            var child = Path.Combine(path, name);

            // A child the index answers for is trusted only while the folder still carries the
            // timestamp the number was measured with and the number has not aged out. A zero stamp
            // is a row from before the column existed, and an old number may predate a deep change
            // that never moved the folder's own timestamp, so both are walked again.
            if (!WasChanged(child) && cached is not null
                                   && cached.TryGetValue(name, out var known)
                                   && known.Stamp > 0 && known.Stamp == modified
                                   && !DirectoryIndex.IsAged(known.ComputedAt, agedBefore))
            {
                total += known.Size;
                continue;
            }

            // Each child keeps its own guard, so a folder that cannot be read costs itself and not
            // every folder beside it.
            var measured = (await Try.Run(() => WalkAsync(child, started, agedBefore, nested))).GetOrNull();

            // Written even when zero: a folder that was emptied must not keep its old size, and a
            // child that cannot be read contributes nothing. Its timestamp is kept too, so an
            // unreadable folder is not re-walked on every listing; the age check retries it later.
            rows[name] = new MeasuredValue(measured?.Size ?? 0, modified);
            total += measured?.Size ?? 0;
        }

        if (cached is not null)
            await nested.AddAsync(path, rows, cached, agedBefore);

        Settle(path, started);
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

        /// <summary>Parallel walkers of one tree start and complete folders from different jobs.</summary>
        private readonly Lock _gate = new();
        private readonly SemaphoreSlim _flushGate = new(1, 1);

        /// <summary>
        ///     Takes one folder's measured children. A folder whose index already holds exactly these
        ///     numbers is dropped instead of rewritten: a walk that ran because the folder above it was
        ///     marked changed meets folders that did not change themselves, and those were most of a
        ///     repeated walk's writes.
        /// </summary>
        public async ValueTask AddAsync(string directory, Dictionary<string, MeasuredValue> rows,
            Dictionary<string, (long Size, long Stamp, long ComputedAt)> cached, long agedBefore)
        {
            if (rows.Count == 0 || Unchanged(rows, cached, agedBefore))
                return;

            List<(string Directory, Dictionary<string, MeasuredValue> Rows)>? batch = null;

            lock (_gate)
            {
                _pending.Add((directory, rows));

                if (_pending.Count >= NestedBatch)
                {
                    batch = [.. _pending];
                    _pending.Clear();
                }
            }

            if (batch is not null)
                await FlushBatchAsync(batch);
        }

        /// <summary>
        ///     Writes what was gathered. Only an index that already exists is updated: a measurement
        ///     must not seed a database into every folder of the tree it just walked.
        /// </summary>
        public async Task FlushAsync()
        {
            while (true)
            {
                List<(string Directory, Dictionary<string, MeasuredValue> Rows)> batch;

                lock (_gate)
                {
                    if (_pending.Count == 0)
                        return;

                    batch = [.. _pending];
                    _pending.Clear();
                }

                await FlushBatchAsync(batch);
            }
        }

        /// <summary>
        ///     One batch commits while the walkers keep enumerating; the gate keeps two batches from
        ///     writing the same folder at once and keeps the final flush behind an earlier batch.
        /// </summary>
        private async Task FlushBatchAsync(
            List<(string Directory, Dictionary<string, MeasuredValue> Rows)> batch)
        {
            await _flushGate.WaitAsync();

            try
            {
                foreach (var (directory, rows) in batch)
                {
                    try
                    {
                        await DirectoryIndex.SetNestedSizesAsync(directory, rows);
                    }
                    catch (Exception ex)
                    {
                        Serilog.Log.Warning(ex, "Could not write the nested folder sizes of {Path}", directory);
                    }
                }
            }
            finally
            {
                _flushGate.Release();
            }
        }

        /// <summary>
        ///     Whether every measured child already sits in the index exactly as measured and fresh.
        ///     An aged row is rewritten even when its number did not move, so a re-walk refreshes the
        ///     moment it was checked instead of looking aged again on the very next listing.
        /// </summary>
        private static bool Unchanged(Dictionary<string, MeasuredValue> rows,
            Dictionary<string, (long Size, long Stamp, long ComputedAt)> cached, long agedBefore)
        {
            foreach (var (name, measured) in rows)
                if (!cached.TryGetValue(name, out var known)
                    || known.Size != measured.Value || known.Stamp != measured.Stamp
                    || DirectoryIndex.IsAged(known.ComputedAt, agedBefore))
                    return false;

            return true;
        }
    }

    private void Queue<T>(ConcurrentDictionary<string, ConcurrentDictionary<string, T>> pending,
        string parent, string child, T value)
    {
        pending.GetOrAdd(parent, _ => new(PathComparison.Comparer))[child] = value;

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

        var parents = new HashSet<string>(sizes.Keys, PathComparison.Comparer);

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

        return (latest.Sizes.ToDictionary(pair => pair.Key, pair => pair.Value.Value,
                PathComparison.Comparer),
            latest.Counts.ToDictionary(pair => pair.Key, pair => pair.Value.Value,
                PathComparison.Comparer));
    }

    /// <summary>
    ///     Whether the newest in-memory result for an entry still describes the folder with this
    ///     timestamp and has not aged out, so a listing can trust it until the index write lands.
    /// </summary>
    public bool HasFreshSize(string directory, string name, long stamp) =>
        IsFresh(directory, name, stamp, sizes: true);

    /// <summary>Whether the newest in-memory count still describes the folder with this timestamp.</summary>
    public bool HasFreshCount(string directory, string name, long stamp) =>
        IsFresh(directory, name, stamp, sizes: false);

    private bool IsFresh(string directory, string name, long stamp, bool sizes)
    {
        if (!_latest.TryGetValue(directory, out var latest))
            return false;

        var values = sizes ? latest.Sizes : latest.Counts;

        if (!values.TryGetValue(name, out var known) || known.Stamp <= 0 || known.Stamp != stamp)
            return false;

        return !DirectoryIndex.IsAged(known.ComputedAt,
            DirectoryIndex.AgedBefore(SettingsService.Instance.Current.CachedSizeDays));
    }

    private void Remember(string parent,
        Dictionary<string, Dictionary<string, MeasuredValue>> sizes,
        Dictionary<string, Dictionary<string, long>> counts)
    {
        var latest = _latest.GetOrAdd(parent, _ => new MeasuredValues());
        latest.At = Environment.TickCount64;

        var computedAt = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        sizes.TryGetValue(parent, out var measuredSizes);

        if (measuredSizes is not null)
            foreach (var (name, value) in measuredSizes)
                latest.Sizes[name] = new LatestNumber(value.Value, value.Stamp, computedAt);

        if (counts.TryGetValue(parent, out var measuredCounts))
            foreach (var (name, value) in measuredCounts)
            {
                var stamp = measuredSizes is not null && measuredSizes.TryGetValue(name, out var size)
                    ? size.Stamp
                    : 0L;

                latest.Counts[name] = new LatestNumber(value, stamp, computedAt);
            }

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
    ///     also trying to read the same index. One write at a time keeps an older batch from landing
    ///     after a newer measurement of the same folder.
    /// </summary>
    private async Task PersistAsync(
        Dictionary<string, Dictionary<string, MeasuredValue>> sizes,
        Dictionary<string, Dictionary<string, long>> counts)
    {
        await _persistGate.WaitAsync();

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
        finally
        {
            _persistGate.Release();
        }
    }

    private static Dictionary<string, Dictionary<string, T>> Take<T>(
        ConcurrentDictionary<string, ConcurrentDictionary<string, T>> pending)
    {
        var batch = new Dictionary<string, Dictionary<string, T>>(PathComparison.Comparer);

        foreach (var parent in pending.Keys.ToList())
            if (pending.TryRemove(parent, out var values) && !values.IsEmpty)
                batch[parent] = new(values, PathComparison.Comparer);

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

/// <summary>One pending walker job and the folder whose measurement owns it.</summary>
internal sealed record PendingJob(string Folder, string Path, bool IsRoot);

/// <summary>The walker queues in the order workers take them, for focus-priority tests.</summary>
internal sealed record JobQueueSnapshot(
    List<PendingJob> FocusedRoots,
    List<PendingJob> FocusedDescendants,
    List<PendingJob> LazyRoots,
    List<PendingJob> LazyDescendants)
{
    public IEnumerable<PendingJob> All =>
        [.. FocusedRoots, .. FocusedDescendants, .. LazyRoots, .. LazyDescendants];
}
