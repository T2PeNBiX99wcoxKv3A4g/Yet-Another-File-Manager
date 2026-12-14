using System.Runtime.InteropServices;
using System.Runtime.Versioning;

namespace YetAnotherFileManager.Services;

/// <summary>Where one shell call sits in the line: what the window needs before what it preloads.</summary>
internal enum ShellWorkPriority
{
    /// <summary>A folder, an extension's icon or something the user is waiting on.</summary>
    Foreground,

    /// <summary>A per-file handler, which can run for seconds on a link or a dead share.</summary>
    Background
}

/// <summary>
///     A small STA pool for shell calls that load per-file icons. Some icon handlers — the default
///     browser of a <c>.url</c>, the target of a <c>.lnk</c> — only answer an apartment-threaded
///     caller; from the thread pool they quietly fall back to the generic shortcut glyph.
/// </summary>
/// <remarks>
///     The shell can block for seconds or forever on a network link. The pool therefore never grows
///     without bound, never starts a call that waited while its row scrolled away, and answers a
///     call at its deadline instead of letting one hung handler keep an apartment thread for the
///     rest of the session.
/// </remarks>
[SupportedOSPlatform("windows")]
internal static class StaThread
{
    private const int Workers = 6;

    /// <summary>Six hung calls may cost six replacements; beyond that new calls fail fast.</summary>
    private const int MaxThreads = 12;

    /// <summary>How many calls may wait. A 5 000-row folder never needs more than the screen's worth.</summary>
    private const int WaitingLimit = 192;

    /// <summary>A call that waited this long belongs to a row that has been scrolled away.</summary>
    private static readonly TimeSpan WaitingFor = TimeSpan.FromSeconds(4);

    /// <summary>
    ///     The shell gets this long before the caller is answered without an icon. Kept under the
    ///     web view's own 15 s request timeout, so a slow handler does not turn into a client side
    ///     failure that hides the icon for a whole retry window.
    /// </summary>
    public static readonly TimeSpan IconDeadline = TimeSpan.FromSeconds(8);

    /// <summary>Shortcut and property calls the user is waiting on are given more room than an icon.</summary>
    private static readonly TimeSpan DefaultDeadline = TimeSpan.FromSeconds(30);

    private static readonly object Gate = new();
    private static readonly Queue<Item> Urgent = new();
    private static readonly Queue<Item> Ordinary = new();
    private static readonly HashSet<Item> Running = [];
    private static readonly Timer Watchdog;

    private static int _waiting;
    private static int _threads;
    private static int _started;

    static StaThread()
    {
        for (var index = 0; index < Workers; index++)
            StartWorker();

        // The timer finds calls the shell never returns from. It cannot interrupt the native call
        // itself, so it answers the caller and retires the thread in favour of a fresh one.
        Watchdog = new Timer(CheckDeadlines, null, 500, 500);
    }

    /// <summary>
    ///     Queues work that must run on an apartment thread. The answer comes from the shell or from
    ///     the deadline; a caller is never left waiting on a handler that will not return.
    /// </summary>
    public static Task<T> RunAsync<T>(Func<T> work, ShellWorkPriority priority = ShellWorkPriority.Foreground,
        TimeSpan? deadline = null)
    {
        var completion = new TaskCompletionSource<T>(TaskCreationOptions.RunContinuationsAsynchronously);

        var item = new Item<T>(work, completion)
        {
            Priority = priority,
            Budget = (long)(deadline ?? DefaultDeadline).TotalMilliseconds,
            Expires = Environment.TickCount64 + (long)WaitingFor.TotalMilliseconds
        };

        if (!Enqueue(item))
            completion.TrySetException(new TimeoutException("The shell queue is full; the call was not started."));

        return completion.Task;
    }

    private static bool Enqueue(Item item)
    {
        lock (Gate)
        {
            if (_waiting < WaitingLimit)
                return QueueForRun(item);

            // Only work on screen may push out a preload that has not started. The preload it
            // replaces is answered like a stale item, so the interface falls back instead of waiting.
            if (item.Priority != ShellWorkPriority.Foreground || Ordinary.Count == 0)
                return false;

            Ordinary.Dequeue().Abandon();
            _waiting--;

            return QueueForRun(item);
        }
    }

    private static bool QueueForRun(Item item)
    {
        (item.Priority == ShellWorkPriority.Foreground ? Urgent : Ordinary).Enqueue(item);
        _waiting++;
        Monitor.Pulse(Gate);
        return true;
    }

    private static Item Take(Worker worker)
    {
        lock (Gate)
        {
            while (true)
            {
                var now = Environment.TickCount64;
                var item = Next(Urgent, now) ?? Next(Ordinary, now);

                if (item is not null)
                {
                    item.Worker = worker;
                    item.Deadline = now + item.Budget;
                    Running.Add(item);
                    return item;
                }

                // A pulse is not the only reason to wake: a waiting window can pass while every
                // thread is busy, and the item must then be skipped rather than run late.
                Monitor.Wait(Gate, 500);
            }
        }
    }

    private static Item? Next(Queue<Item> queue, long now)
    {
        while (queue.TryDequeue(out var item))
        {
            _waiting--;

            if (item.Expires > now)
                return item;

            item.Abandon();
        }

        return null;
    }

    private static void Run(Worker worker)
    {
        // The shell namespace needs an initialized apartment before it will resolve a real path.
        CoInitializeEx(IntPtr.Zero, 0x2);

        while (!worker.Retired)
        {
            var item = Take(worker);

            try
            {
                item.Invoke();
            }
            finally
            {
                lock (Gate)
                    Running.Remove(item);
            }
        }

        lock (Gate)
        {
            _threads--;
            Monitor.PulseAll(Gate);
        }
    }

    /// <summary>Called under <see cref="Gate" />, so the live-thread count cannot overshoot.</summary>
    private static void StartWorker()
    {
        var worker = new Worker();
        var thread = new Thread(() => Run(worker))
        {
            IsBackground = true,
            Name = $"Shell icon thread {Interlocked.Increment(ref _started)}"
        };

        thread.SetApartmentState(ApartmentState.STA);

        _threads++;
        thread.Start();
    }

    private static void CheckDeadlines(object? state)
    {
        var now = Environment.TickCount64;
        List<Item>? late = null;

        lock (Gate)
        {
            foreach (var item in Running)
            {
                if (item.Deadline > now || item.TimedOut) continue;

                item.TimedOut = true;
                (late ??= []).Add(item);
            }

            Expire(Urgent, now);
            Expire(Ordinary, now);
        }

        if (late is null) return;

        foreach (var item in late)
        {
            item.TimeOut();

            if (Retire(item))
                Serilog.Log.Debug("A shell call ran past its deadline; its apartment thread was retired");
        }
    }

    /// <summary>Answers calls that never got a thread; without this they would wait forever.</summary>
    private static void Expire(Queue<Item> queue, long now)
    {
        while (queue.TryPeek(out var item) && item.Expires <= now)
        {
            queue.Dequeue();
            _waiting--;
            item.Abandon();
        }
    }

    private static bool Retire(Item item)
    {
        lock (Gate)
        {
            if (item.Worker is not { Retired: false } worker || _threads >= MaxThreads) return false;

            worker.Retired = true;
            StartWorker();
            return true;
        }
    }

    private abstract class Item
    {
        public ShellWorkPriority Priority;
        public long Expires;
        public long Budget;
        public long Deadline;
        public bool TimedOut;
        public Worker? Worker;

        public abstract void Invoke();
        public abstract void Abandon();
        public abstract void TimeOut();
    }

    private sealed class Item<T>(Func<T> work, TaskCompletionSource<T> completion) : Item
    {
        public override void Invoke()
        {
            try
            {
                completion.TrySetResult(work());
            }
            catch (Exception ex)
            {
                completion.TrySetException(ex);
            }
        }

        public override void Abandon() =>
            completion.TrySetException(new TimeoutException(
                "The shell call waited too long for an apartment thread."));

        public override void TimeOut() =>
            completion.TrySetException(new TimeoutException(
                "The shell call ran past its deadline; its apartment thread was retired."));
    }

    /// <summary>One apartment thread. A retired thread finishes its hung call and then exits.</summary>
    private sealed class Worker
    {
        public volatile bool Retired;
    }

    [DllImport("ole32.dll")]
    private static extern int CoInitializeEx(IntPtr reserved, uint apartment);
}
