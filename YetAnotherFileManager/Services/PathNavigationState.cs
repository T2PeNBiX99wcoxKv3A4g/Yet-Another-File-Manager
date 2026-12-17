using PhotinoNetUtils.Utils;

namespace YetAnotherFileManager.Services;

internal readonly record struct PendingPath(string Path, bool Startup);

internal readonly record struct ReadyPaths(bool ShouldShow, PendingPath[] Pending, string[] Startup);

/// <summary>
///     Thread-safe bookkeeping for paths handed to the main window from the command line or a
///     second launch. The path server and the web-view ready callback run on worker threads while
///     navigation runs on the UI thread, so every state change travels through this type's lock.
/// </summary>
internal sealed class PathNavigationState
{
    private readonly Lock _gate = new();
    private readonly List<PendingPath> _pending = [];
    private readonly List<string> _startupPaths = [];
    private bool _everReady;
    private bool _pageReady;
    private bool _showRequested;

    /// <summary>True once the page reported ready at least once.</summary>
    public bool EverReady
    {
        get
        {
            lock (_gate)
                return _everReady;
        }
    }

    /// <summary>True while the page is listening for pushes; false before the first ready or while suspended.</summary>
    public bool PageReady
    {
        get
        {
            lock (_gate)
                return _pageReady;
        }
    }

    /// <summary>
    ///     Queues a path. True when the path has to wait for the page to report ready, false when the
    ///     caller can navigate immediately.
    /// </summary>
    public bool Enqueue(string path, bool startup)
    {
        lock (_gate)
        {
            if (startup && !_startupPaths.Contains(path, PathComparison.Comparer))
                _startupPaths.Add(path);

            if (_everReady && _pageReady)
                return false;

            _pending.Add(new(path, startup));
            return true;
        }
    }

    /// <summary>Marks the page as not listening, for example when it is dropped while hidden.</summary>
    public void PageSuspended()
    {
        lock (_gate)
            _pageReady = false;
    }

    /// <summary>Sets the page-ready flag without consuming pending paths, as memory trimming does.</summary>
    public void SetPageReady(bool ready)
    {
        lock (_gate)
            _pageReady = ready;
    }

    /// <summary>
    ///     Records that the page reported ready and returns the paths waiting for it. Queued paths
    ///     and a pending show request always ask for the main window to be shown.
    /// </summary>
    public ReadyPaths PageReportedReady()
    {
        lock (_gate)
        {
            _everReady = true;
            _pageReady = true;

            var pending = _pending.ToArray();
            _pending.Clear();
            var startup = _startupPaths.ToArray();
            var shouldShow = pending.Length > 0 || startup.Length > 0 || _showRequested;
            _showRequested = false;

            return new(shouldShow, pending, startup);
        }
    }

    /// <summary>Removes acknowledged launch paths, or clears them all when no path is named.</summary>
    public void Acknowledge(string? path)
    {
        lock (_gate)
        {
            if (path is { Length: > 0 })
                _startupPaths.RemoveAll(startup => string.Equals(startup, path, PathComparison.Comparison));
            else
                _startupPaths.Clear();
        }
    }

    /// <summary>Remembers a show request that arrived before the window could be shown.</summary>
    public void RequestShow()
    {
        lock (_gate)
            _showRequested = true;
    }
}
