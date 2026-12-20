using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The operations the status center shows: copies, moves, archives and anything else that takes
///     long enough to need progress. Updates are throttled, so a fast copy cannot flood the bridge
///     with one message per file.
/// </summary>
[Singleton]
internal partial class TaskCenter
{
    private const int Capacity = 100;
    private const int NotifyDelay = 100;

    private readonly Lock _gate = new();
    private readonly Timer _notifyTimer;
    private readonly List<TaskInfo> _tasks = [];

    /// <summary>The stops a running operation can be asked to take, by task id.</summary>
    private readonly Dictionary<string, CancellationTokenSource> _cancellations = [];
    private bool _notifyPending;

    private TaskCenter() =>
        _notifyTimer = new(_ => Flush(), null, Timeout.Infinite, Timeout.Infinite);

    /// <summary>
    ///     Registers a running operation and returns the id used to report progress. A cancellable
    ///     task gets a token the status center can cancel; one that cannot be interrupted leaves it
    ///     out, so no stop button is offered for it.
    /// </summary>
    public string Start(string kind, string label, int total = 0, long bytesTotal = 0,
        bool cancellable = false)
    {
        var task = new TaskInfo(
            Guid.NewGuid().ToString("N"),
            kind,
            label,
            "running",
            Math.Max(total, 0),
            0,
            Math.Max(bytesTotal, 0),
            0,
            null,
            DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),
            0,
            cancellable);

        lock (_gate)
        {
            _tasks.Insert(0, task);

            if (cancellable)
                _cancellations[task.Id] = new CancellationTokenSource();

            if (_tasks.Count > Capacity)
            {
                foreach (var dropped in _tasks.Skip(Capacity))
                    DisposeCancellation(dropped.Id);

                _tasks.RemoveRange(Capacity, _tasks.Count - Capacity);
            }
        }

        ScheduleNotify();
        return task.Id;
    }

    /// <summary>The token a cancellable task's work should follow; <see cref="CancellationToken.None" /> otherwise.</summary>
    public CancellationToken TokenFor(string id)
    {
        lock (_gate)
            return _cancellations.TryGetValue(id, out var cancellation) ? cancellation.Token : CancellationToken.None;
    }

    /// <summary>
    ///     Asks a running operation to stop. The row stays until the work notices the token and
    ///     finishes, so a stopped delete still reports what it managed to remove.
    /// </summary>
    public bool Cancel(string id)
    {
        CancellationTokenSource? cancellation;

        lock (_gate)
        {
            if (!_cancellations.TryGetValue(id, out cancellation))
                return false;

            var index = _tasks.FindIndex(task => task.Id == id);
            if (index < 0 || _tasks[index].State != "running")
                return false;

            _tasks[index] = _tasks[index] with { State = "cancelling" };
        }

        Try.Run(cancellation.Cancel).OnFailure(ex => Serilog.Log.Warning(ex, "Could not stop task {Id}", id));
        ScheduleNotify();
        return true;
    }

    /// <summary>Updates the totals after a directory was measured; the task itself started earlier.</summary>
    public void UpdateTotal(string id, int total, long bytesTotal)
    {
        lock (_gate)
        {
            var index = _tasks.FindIndex(task => task.Id == id);
            if (index < 0)
                return;

            _tasks[index] = _tasks[index] with
            {
                Total = Math.Max(total, 0),
                BytesTotal = Math.Max(bytesTotal, 0)
            };
        }

        ScheduleNotify();
    }

    public void Progress(string id, int done, long bytesDone)
    {
        lock (_gate)
        {
            var index = _tasks.FindIndex(task => task.Id == id);
            if (index < 0)
                return;

            _tasks[index] = _tasks[index] with
            {
                Done = Math.Max(done, 0),
                BytesDone = Math.Max(bytesDone, 0)
            };
        }

        ScheduleNotify();
    }

    /// <summary>
    ///     Updates the counts and totals together, so a progress tick takes the lock once and an
    ///     unchanged repeat does not wake the window.
    /// </summary>
    public void Report(string id, int done, int total, long bytesDone, long bytesTotal)
    {
        lock (_gate)
        {
            var index = _tasks.FindIndex(task => task.Id == id);
            if (index < 0)
                return;

            var task = _tasks[index];
            var next = task with
            {
                Done = Math.Max(done, 0),
                Total = Math.Max(total, 0),
                BytesDone = Math.Max(bytesDone, 0),
                BytesTotal = Math.Max(bytesTotal, 0)
            };

            if (next == task)
                return;

            _tasks[index] = next;
        }

        ScheduleNotify();
    }

    public void Complete(string id) => Finish(id, "done", null);

    public void Fail(string id, string error) => Finish(id, "failed", error);

    /// <summary>
    ///     Drops a row for work that never really started, such as a delete that stops to ask the
    ///     window a question. It is not a failure and should not stay in the list.
    /// </summary>
    public void Dismiss(string id)
    {
        lock (_gate)
        {
            _tasks.RemoveAll(task => task.Id == id);
            DisposeCancellation(id);
        }

        ScheduleNotify();
    }

    public IReadOnlyList<TaskInfo> Snapshot()
    {
        lock (_gate)
            return [.. _tasks];
    }

    /// <summary>Drops everything that is no longer running, keeping the active operations.</summary>
    public void ClearFinished()
    {
        lock (_gate)
        {
            foreach (var task in _tasks.Where(task => task.State is not ("running" or "cancelling")))
                DisposeCancellation(task.Id);

            _tasks.RemoveAll(task => task.State is not ("running" or "cancelling"));
        }

        ScheduleNotify();
    }

    private void Finish(string id, string state, string? error)
    {
        lock (_gate)
        {
            var index = _tasks.FindIndex(task => task.Id == id);
            if (index < 0)
                return;

            var task = _tasks[index];
            _tasks[index] = task with
            {
                State = state,
                Done = task.Total,
                BytesDone = task.BytesTotal,
                Error = error,
                FinishedAt = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()
            };

            DisposeCancellation(id);
        }

        ScheduleNotify();
    }

    /// <summary>Releases the stop of a row that is no longer running; callers already hold the lock.</summary>
    private void DisposeCancellation(string id)
    {
        if (!_cancellations.Remove(id, out var cancellation))
            return;

        Try.Run(cancellation.Dispose);
    }

    private void ScheduleNotify()
    {
        lock (_gate)
        {
            if (_notifyPending)
                return;

            _notifyPending = true;
            _notifyTimer.Change(NotifyDelay, Timeout.Infinite);
        }
    }

    private void Flush()
    {
        lock (_gate)
            _notifyPending = false;

        // The message only says the list changed; the page fetches it with `app.tasks`, so the
        // rows do not travel through the window's message channel.
        WindowManager.Instance.RunOnMainWindow(() =>
            WindowManager.Instance.Notify("app.tasks.changed", new OkPayload()));
    }
}