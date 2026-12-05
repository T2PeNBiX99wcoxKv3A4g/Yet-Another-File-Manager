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
    private readonly Lock _gate = new();
    private readonly Dictionary<string, IReadOnlyList<string>> _owners = new(StringComparer.Ordinal);
    private readonly Dictionary<string, Timer> _timers = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<string, FileSystemWatcher> _watchers = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>
    ///     A watcher only sees the folder it was pointed at, so a change made inside a folder shown
    ///     in the list never reaches the list. The audit stats the children the index holds a number
    ///     for and marks the ones whose own timestamp moved, which is a few checks instead of a walk.
    /// </summary>
    private static readonly TimeSpan AuditInterval = TimeSpan.FromSeconds(5);

    private Timer? _audit;
    private int _auditing;

    /// <summary>Replaces one surface's list; the watched set becomes the union of all surfaces.</summary>
    public void Watch(IReadOnlyList<string> paths, string? owner = null)
    {
        var key = string.IsNullOrWhiteSpace(owner) ? "main" : owner;
        var wanted = paths
            .Where(path => !string.IsNullOrWhiteSpace(path) && Directory.Exists(path))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        lock (_gate)
        {
            if (wanted.Count == 0)
                _owners.Remove(key);
            else
                _owners[key] = wanted;

            var union = _owners.Values
                .SelectMany(list => list)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();

            foreach (var path in _watchers.Keys.Where(path => !union.Contains(path, StringComparer.OrdinalIgnoreCase))
                         .ToList())
                Remove(path);

            foreach (var path in union.Where(path => !_watchers.ContainsKey(path)))
                Add(path);

            if (union.Count > 0)
                _audit ??= new(_ => Audit(), null, AuditInterval, Timeout.InfiniteTimeSpan);
            else
            {
                _audit?.Dispose();
                _audit = null;
            }
        }
    }

    /// <summary>
    ///     Checks the folders on screen for children whose cached number no longer describes them and
    ///     starts measuring those, so a size that changed on disk while the folder stayed open is
    ///     updated within a few seconds instead of when the folder is visited next.
    /// </summary>
    private void Audit()
    {
        if (Interlocked.Exchange(ref _auditing, 1) == 1)
            return;

        _ = Task.Run(async () =>
        {
            var started = Environment.TickCount64;

            try
            {
                List<string> paths;

                lock (_gate)
                    paths = _owners.Values.SelectMany(list => list)
                        .Distinct(StringComparer.OrdinalIgnoreCase)
                        .ToList();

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
                    _audit?.Change(next, Timeout.InfiniteTimeSpan);
            }
        });
    }

    private void Add(string path)
    {
        var watcher = Try.Run(() => new FileSystemWatcher(path)
        {
            IncludeSubdirectories = false,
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

        Try.Run(() => watcher.EnableRaisingEvents = true)
            .OnFailure(_ => Serilog.Log.Debug("Could not enable the watcher of {Path}", path));

        _watchers[path] = watcher;
    }

    private void Remove(string path)
    {
        if (_watchers.Remove(path, out var watcher))
            watcher.Dispose();

        if (_timers.Remove(path, out var timer))
            timer.Dispose();
    }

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

        lock (_gate)
        {
            if (!_watchers.ContainsKey(path))
                return;

            // One copy writes several events; one notification is enough.
            if (_timers.Remove(path, out var previous))
                previous.Dispose();

            _timers[path] = new(_ => Notify(path), null, 250, Timeout.Infinite);
        }
    }

    /// <summary>
    ///     A watcher can stop after a buffer overflow or when its folder is renamed. Tell the
    ///     interface to re-read now, then put the watcher back so later changes still arrive.
    /// </summary>
    private void OnWatcherError(string path, ErrorEventArgs args)
    {
        Serilog.Log.Warning(args.GetException(), "Folder watcher failed for {Path}", path);
        Notify(path);

        lock (_gate)
            if (_watchers.Remove(path, out var watcher))
                watcher.Dispose();

        _ = Task.Delay(TimeSpan.FromMilliseconds(500)).ContinueWith(_ =>
        {
            lock (_gate)
            {
                var wanted = _owners.Values.Any(list => list.Contains(path, StringComparer.OrdinalIgnoreCase));
                if (wanted && !_watchers.ContainsKey(path) && Directory.Exists(path))
                    Add(path);
            }
        }, TaskScheduler.Default);
    }

    private void Notify(string path)
    {
        // Nothing in that folder is what its cached size says any more, and neither is anything
        // above it: each of those keeps the size of the folder below it.
        FolderMeasureService.Instance.MarkChanged(path);

        // The paging route may still be serving the walk made before the change, so the folder is
        // dropped here as well as reported to the window.
        ListingSource.Invalidate(path);
        GitStatus.Invalidate(path);

        Try.Run(() => WindowManager.Instance.RunOnMainWindow(() =>
                WindowManager.Instance.Notify("fs.changed", new FsChangedPayload(path))))
            .OnFailure(_ => Log.Debug("Could not report the change in {Path}", path));
    }
}
