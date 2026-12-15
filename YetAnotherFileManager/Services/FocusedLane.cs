using System.Diagnostics.CodeAnalysis;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Two lanes served in one order: the work the folder on screen asked for, then everything else.
///     The first lane is always drained first, so the numbers the user is looking at never wait
///     behind a walk queued for another folder. Work queued before the window said which folder it
///     shows can be moved into the first lane once it does.
/// </summary>
/// <remarks>
///     Waiting workers are woken by handing the item straight to them instead of by counting
///     permits. Moving work between the lanes therefore never leaves a stale permit behind, and a
///     promoted item cannot be lost or handed out twice.
/// </remarks>
internal sealed class FocusedLane<T>
{
    private readonly Lock _gate = new();
    private readonly Queue<T> _background = new();
    private readonly Queue<T> _focused = new();
    private readonly Queue<TaskCompletionSource<T>> _backgroundWaiters = new();
    private readonly Queue<TaskCompletionSource<T>> _focusedWaiters = new();

    /// <summary>Adds one item to the lane it belongs to.</summary>
    public void Enqueue(T item, bool focused)
    {
        TaskCompletionSource<T>? waiter;

        lock (_gate)
            waiter = focused
                ? OfferLocked(item, _focused, _focusedWaiters)
                : OfferLocked(item, _background, _backgroundWaiters);

        waiter?.TrySetResult(item);
    }

    /// <summary>Answers the work for the folder on screen first, then whatever was queued before it.</summary>
    public bool TryDequeue([MaybeNullWhen(false)] out T item)
    {
        lock (_gate)
            return _focused.TryDequeue(out item) || _background.TryDequeue(out item);
    }

    /// <summary>Takes the next item of the folder on screen alone, leaving the backlog where it is.</summary>
    public bool TryDequeueFocused([MaybeNullWhen(false)] out T item)
    {
        lock (_gate)
            return _focused.TryDequeue(out item);
    }

    /// <summary>
    ///     Takes the next item of the focused lane, waiting until one is available. The awaiting
    ///     worker is handed the item directly, so two workers cannot take the same one.
    /// </summary>
    public ValueTask<T> DequeueFocusedAsync()
    {
        TaskCompletionSource<T> waiter;

        lock (_gate)
        {
            if (_focused.TryDequeue(out var item))
                return new ValueTask<T>(item);

            waiter = new(TaskCreationOptions.RunContinuationsAsynchronously);
            _focusedWaiters.Enqueue(waiter);
        }

        return new ValueTask<T>(waiter.Task);
    }

    /// <summary>Takes the next item of the backlog, waiting until one is available.</summary>
    public ValueTask<T> DequeueBacklogAsync()
    {
        TaskCompletionSource<T> waiter;

        lock (_gate)
        {
            if (_background.TryDequeue(out var item))
                return new ValueTask<T>(item);

            waiter = new(TaskCreationOptions.RunContinuationsAsynchronously);
            _backgroundWaiters.Enqueue(waiter);
        }

        return new ValueTask<T>(waiter.Task);
    }

    /// <summary>The work of the folder on screen that has not started, in the order it will run.</summary>
    public List<T> SnapshotFocused()
    {
        lock (_gate)
            return [.. _focused];
    }

    /// <summary>The work queued for the folders behind the one on screen.</summary>
    public List<T> SnapshotBacklog()
    {
        lock (_gate)
            return [.. _background];
    }

    /// <summary>Takes the next item of the backlog alone, leaving the work of the folder on screen where it is.</summary>
    public bool TryDequeueBacklog([MaybeNullWhen(false)] out T item)
    {
        lock (_gate)
            return _background.TryDequeue(out item);
    }

    /// <summary>
    ///     Moves the items <paramref name="match" /> picks into the first lane, keeping the order of
    ///     both lanes, and answers how many moved. Nothing is dropped: a folder that came on screen
    ///     late is served next instead of behind everything queued before it.
    /// </summary>
    public int Promote(Func<T, bool> match)
    {
        List<(TaskCompletionSource<T> Waiter, T Item)> woken = [];
        var moved = 0;

        lock (_gate)
        {
            var rest = new Queue<T>(_background.Count);

            while (_background.TryDequeue(out var item))
            {
                if (!match(item))
                {
                    rest.Enqueue(item);
                    continue;
                }

                moved++;

                if (_focusedWaiters.TryDequeue(out var waiter))
                    woken.Add((waiter, item));
                else
                    _focused.Enqueue(item);
            }

            while (rest.TryDequeue(out var item))
                _background.Enqueue(item);
        }

        foreach (var (waiter, item) in woken)
            waiter.TrySetResult(item);

        return moved;
    }

    /// <summary>
    ///     Re-places queued work around a new folder on screen: work for the new folder moves to the
    ///     fast lane, and work for any other folder moves back to the backlog it belongs to.
    /// </summary>
    public int Reprioritize(Func<T, bool> focused)
    {
        List<(TaskCompletionSource<T> Waiter, T Item)> fastWake = [];
        List<(TaskCompletionSource<T> Waiter, T Item)> slowWake = [];
        var promoted = 0;

        lock (_gate)
        {
            List<T> kept = [];
            List<T> demoted = [];

            while (_focused.TryDequeue(out var item))
                (focused(item) ? kept : demoted).Add(item);

            List<T> rest = [];
            List<T> moved = [];

            while (_background.TryDequeue(out var item))
                (focused(item) ? moved : rest).Add(item);

            promoted = moved.Count;

            foreach (var item in kept)
                _focused.Enqueue(item);

            foreach (var item in moved)
                if (_focusedWaiters.TryDequeue(out var waiter))
                    fastWake.Add((waiter, item));
                else
                    _focused.Enqueue(item);

            foreach (var item in rest)
                _background.Enqueue(item);

            foreach (var item in demoted)
                if (_backgroundWaiters.TryDequeue(out var waiter))
                    slowWake.Add((waiter, item));
                else
                    _background.Enqueue(item);
        }

        foreach (var (waiter, item) in fastWake)
            waiter.TrySetResult(item);

        foreach (var (waiter, item) in slowWake)
            waiter.TrySetResult(item);

        return promoted;
    }

    private static TaskCompletionSource<T>? OfferLocked(T item, Queue<T> queue,
        Queue<TaskCompletionSource<T>> waiters)
    {
        if (waiters.TryDequeue(out var waiter))
            return waiter;

        queue.Enqueue(item);
        return null;
    }
}
