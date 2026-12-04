using System.Collections.Concurrent;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Measures child folders in the background: a folder's size and its direct item count come from
///     one enumeration. The per-folder index stays the cache, so only uncached children are walked.
/// </summary>
/// <remarks>
///     Sizes and counts used to be separate services, each with its own queue and its own walk of
///     the same directory. One walk now feeds both notifications.
/// </remarks>
[Singleton]
internal partial class FolderMeasureService
{
    private const int Levels = 1;

    /// <summary>
    ///     A folder at or below this size is measured whole. A cache directory can hold thousands,
    ///     and walking all of them in one visit made navigation crawl, so it is measured in bursts;
    ///     because cached answers are skipped, the next listing continues where this one stopped.
    /// </summary>
    private const int MeasureAll = 2_000;

    private const int Burst = 128;
    private const int FlushDelay = 150;

    /// <summary>How many folders keep their last results for the page to fetch.</summary>
    private const int LatestFolders = 16;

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

    private readonly ConcurrentQueue<(string Parent, string Child, bool Counts, long Expected)> _queue = new();

    /// <summary>Children already queued or being walked; listing the folder again queues nothing new.</summary>
    private readonly ConcurrentDictionary<string, byte> _queued = new(StringComparer.OrdinalIgnoreCase);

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

    private readonly SemaphoreSlim _signal = new(0);

    private bool _flushScheduled;
    private Timer? _flushTimer;

    private FolderMeasureService()
    {
        for (var index = 0; index < Workers; index++)
            _ = Task.Run(WorkAsync);
    }

    /// <summary>The folders queued for a size/index walk, or the burst that just finished.</summary>
    public List<string> SnapshotDirectories()
    {
        var queued = _queued.Keys.Order(StringComparer.OrdinalIgnoreCase).ToList();

        lock (_recentGate)
        {
            if (queued.Count > 0)
                RememberLocked(queued);
            else if (Environment.TickCount64 - _lastActive > VisibleMilliseconds)
                _recent = [];

            return queued.Count > 0 ? queued : [.. _recent];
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
    ///     leaves the whole path remembering an old number. A mark is memory only; a restart starts
    ///     clean and shows the number the index still has, exactly as before.
    /// </summary>
    private readonly ConcurrentDictionary<string, byte> _changed = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Marks a folder and its parents, so opening any of them measures it again.</summary>
    public void MarkChanged(string path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        Trim();

        for (var current = Path.TrimEndingDirectorySeparator(path); current.Length > 0;
             current = Path.GetDirectoryName(current) ?? "")
            _changed[current] = 0;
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
        _changed[Path.TrimEndingDirectorySeparator(path)] = 0;
    }

    /// <summary>Drops the marks once they outgrew their bound; a lost hint only shows an old number.</summary>
    private void Trim()
    {
        if (_changed.Count > ChangedLimit)
            _changed.Clear();
    }

    /// <summary>Drops the mark once a walk answered with the folder's current contents.</summary>
    private void Settle(string path) => _changed.TryRemove(path, out _);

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

            _queue.Enqueue((directory, child, counts, known));
            _signal.Release();
        }

        lock (_recentGate)
            RememberLocked([.. queued.Select(child => Path.Combine(directory, child))]);
    }

    private async Task WorkAsync()
    {
        while (true)
        {
            await _signal.WaitAsync();

            if (!_queue.TryDequeue(out var item))
                continue;

            var path = Path.Combine(item.Parent, item.Child);

            try
            {
                var measured = await MeasureAsync(path, Levels);

                if (measured is not { } value)
                    continue;

                Queue(_pendingSizes, item.Parent, item.Child, new MeasuredValue(value.Size, value.Stamp));

                if (item.Counts)
                    Queue(_pendingCounts, item.Parent, item.Child, value.Count);

                // The numbers are on their way, so this folder is worth trusting again.
                Settle(path);

                // A number that moved leaves the folder above it wrong as well, and only its own
                // listing can walk that folder again. This carries a deep change up one level per
                // visit instead of trusting a total that no longer adds up.
                if (item.Expected >= 0 && value.Size != item.Expected)
                    MarkChanged(item.Parent);
            }
            finally
            {
                _queued.TryRemove(path, out _);
            }
        }
    }

    /// <summary>
    ///     Size and direct item count of one folder, with the moment the folder itself last changed so
    ///     a listing can tell later that the number is behind. An unreadable child contributes zero.
    /// </summary>
    private async Task<(long Size, long Count, long Stamp)?> MeasureAsync(string path, int depth)
    {
        var result = await Try.Run(async () =>
        {
            var directory = new DirectoryInfo(path);

            // Read before the walk, and in the same unit the listing uses for its own timestamps:
            // this number describes the folder as it is now.
            var stamp = new DateTimeOffset(directory.LastWriteTimeUtc).ToUnixTimeMilliseconds();
            var measured = new Dictionary<string, MeasuredValue>(StringComparer.OrdinalIgnoreCase);
            var cached = depth > 0 ? await DirectoryIndex.SizesAsync(path) : [];
            long total = 0;
            long count = 0;

            // One pass collects the count and the size; the old services enumerated the same folder
            // twice (and the size service split files and directories into two more passes).
            foreach (var entry in directory.EnumerateFileSystemInfos("*", TopLevel))
            {
                if (DirectoryIndex.IsIndexFile(entry.Name))
                    continue;

                count++;

                if (entry is DirectoryInfo child)
                {
                    if (depth <= 0)
                        continue;

                    // A child the index already answers for is trusted, even when its size is zero:
                    // an empty folder used to be walked again on every listing. Anything the index
                    // does not know, or that changed, is walked now.
                    if (!WasChanged(child.FullName) && cached.TryGetValue(child.Name, out var known))
                    {
                        total += known;
                        continue;
                    }

                    var nested = await MeasureAsync(child.FullName, depth - 1);

                    if (nested is not null)
                        Settle(child.FullName);

                    var size = nested?.Size ?? 0;

                    if (size > 0)
                        measured[child.Name] = new(size, nested?.Stamp ?? 0);

                    total += size;
                    continue;
                }

                if (entry is not FileInfo file)
                    continue;

                // A single locked file must not abort the walk.
                total += Try.Run(() => file.Length).GetOrElse(_ => 0L);
            }

            // Only an index that already exists is updated: a measurement must not seed a database
            // into every folder of the tree it just walked.
            if (measured.Count > 0)
                await DirectoryIndex.SetNestedSizesAsync(path, measured);

            return ((long Size, long Count, long Stamp)?)(total, count, stamp);
        });

        return result.GetOrNull();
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
