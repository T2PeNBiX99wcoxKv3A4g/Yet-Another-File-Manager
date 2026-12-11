using System.Collections.Concurrent;
using System.Diagnostics.CodeAnalysis;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Two lanes served in one order: the work the folder on screen asked for, then everything else.
///     The first lane is always drained first, so the numbers the user is looking at never wait
///     behind a walk queued for another folder. Work queued before the window said which folder it
///     shows can be moved into the first lane once it does.
/// </summary>
internal sealed class FocusedLane<T>
{
    private readonly ConcurrentQueue<T> _background = new();
    private readonly ConcurrentQueue<T> _focused = new();

    /// <summary>Adds one item to the lane it belongs to.</summary>
    public void Enqueue(T item, bool focused) => (focused ? _focused : _background).Enqueue(item);

    /// <summary>Answers the work for the folder on screen first, then whatever was queued before it.</summary>
    public bool TryDequeue([MaybeNullWhen(false)] out T item) =>
        _focused.TryDequeue(out item) || _background.TryDequeue(out item);

    /// <summary>Takes the next item of the folder on screen alone, leaving the backlog where it is.</summary>
    public bool TryDequeueFocused([MaybeNullWhen(false)] out T item) => _focused.TryDequeue(out item);

    /// <summary>The work of the folder on screen that has not started, in the order it will run.</summary>
    public List<T> SnapshotFocused() => [.. _focused];

    /// <summary>The work queued for the folders behind the one on screen.</summary>
    public List<T> SnapshotBacklog() => [.. _background];

    /// <summary>
    ///     Takes the next item of the backlog alone, leaving the work of the folder on screen where it
    ///     is. Used to throw away what nobody is waiting for any more, and by the slow lane.
    /// </summary>
    public bool TryDequeueBacklog([MaybeNullWhen(false)] out T item) => _background.TryDequeue(out item);

    /// <summary>
    ///     Moves the items <paramref name="match" /> picks into the first lane, keeping the order of
    ///     both lanes, and answers how many moved. Nothing is dropped: a folder that came on screen
    ///     late is served next instead of behind everything queued before it.
    /// </summary>
    public int Promote(Func<T, bool> match)
    {
        List<T> rest = [];
        var moved = 0;

        while (_background.TryDequeue(out var item))
        {
            if (match(item))
            {
                _focused.Enqueue(item);
                moved++;
            }
            else
                rest.Add(item);
        }

        foreach (var item in rest)
            _background.Enqueue(item);

        return moved;
    }
}
