using System.Collections.Concurrent;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Answers which archives of a folder need a password, after that folder is already on screen.
///     The work has a thread of its own: opening a container is blocking I/O that can take a second
///     or more on a slow disk, so it must neither hold a listing nor occupy a thread-pool worker the
///     next listing needs.
/// </summary>
/// <remarks>
///     Every folder that was listed gets its own request, so one tab cannot replace another; the
///     folder on screen is answered first and the rest follow. One archive is opened at a time and a
///     folder's batch is capped, which keeps a directory full of archives from seeking the disk for
///     minutes. A folder listed again replaces only its own older request.
/// </remarks>
internal static class ArchiveEncryptionService
{
    /// <summary>Time for the listing to paint and the disk to settle before the first archive opens.</summary>
    private const int QuietMilliseconds = 600;

    /// <summary>Archives checked for one folder; a badge for the smallest rows is enough.</summary>
    private const int MaxChecksPerFolder = 64;

    /// <summary>Folders waiting at once; a session that lists a whole tree must not queue forever.</summary>
    private const int MaxPendingFolders = 8;

    private static readonly Lock Gate = new();

    /// <summary>Wakes the worker once; a burst of requests is coalesced into one pass.</summary>
    private static readonly AutoResetEvent Signal = new(false);

    /// <summary>Bumped per listing of a folder, so an older check cannot answer for a newer one.</summary>
    private static readonly ConcurrentDictionary<string, int> Versions = new(StringComparer.OrdinalIgnoreCase);

    private static readonly Dictionary<string, Pending> Waiting = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>How many folders keep their lock answers for the page to fetch.</summary>
    private const int LatestFolders = 8;

    /// <summary>
    ///     The answers of the last folders checked. A ping only names the folder; the page reads
    ///     these over the data plane, so a folder of archives is not laid out in a message.
    /// </summary>
    private static readonly Dictionary<string, (Dictionary<string, bool> Values, long At)> Answers =
        new(StringComparer.OrdinalIgnoreCase);

    /// <summary>The folder the worker is opening archives for right now, if any.</summary>
    private static string? _current;

    /// <summary>How long a finished burst stays on the background-task chip so it can be seen.</summary>
    private const int VisibleMilliseconds = 4000;

    private static List<string> _recent = [];
    private static long _lastActive;

    private static long _sequence;
    private static int _started;

    /// <summary>The folders with encryption work, the one being checked first.</summary>
    public static (string? Current, List<string> Directories) Snapshot()
    {
        lock (Gate)
        {
            var directories = Waiting.Keys.Order(StringComparer.OrdinalIgnoreCase).ToList();

            if (_current is { Length: > 0 } current && !directories.Contains(current, StringComparer.OrdinalIgnoreCase))
                directories.Insert(0, current);

            if (directories.Count > 0)
            {
                RememberLocked(directories);
                return (_current, directories);
            }

            return Environment.TickCount64 - _lastActive > VisibleMilliseconds
                ? (null, [])
                : (null, [.. _recent]);
        }
    }

    /// <summary>Keeps a just-finished burst visible for a moment instead of blinking past the chip.</summary>
    private static void RememberLocked()
    {
        var directories = Waiting.Keys.Order(StringComparer.OrdinalIgnoreCase).ToList();

        if (_current is { Length: > 0 } current && !directories.Contains(current, StringComparer.OrdinalIgnoreCase))
            directories.Insert(0, current);

        RememberLocked(directories);
    }

    private static void RememberLocked(List<string> directories)
    {
        if (directories.Count == 0)
            return;

        _recent = [.. directories];
        _lastActive = Environment.TickCount64;
    }

    /// <summary>
    ///     Queues one folder's archives. The listing calls this as it returns: it only stores the
    ///     request and wakes the worker, so no archive is opened on the thread that walked the folder.
    /// </summary>
    public static void Request(string directory, IReadOnlyList<(string Name, string Path, long Size)> archives)
    {
        if (archives.Count == 0)
            return;

        var version = Versions.AddOrUpdate(directory, 1, (_, current) => current + 1);

        var request = new Pending(directory, version, Interlocked.Increment(ref _sequence), archives);

        lock (Gate)
        {
            Waiting[directory] = request;

            // A burst of folders keeps at most this many. The newest arrival goes first — never the
            // folder on screen — because a folder that was dropped queues itself again the next time
            // it is listed, and the one the user is looking at will not be listed again just for that.
            while (Waiting.Count > MaxPendingFolders && Waiting.Count > 1)
            {
                var dropped = Waiting
                    .Where(pair => !IndexFocus.Is(pair.Key))
                    .MaxBy(pair => pair.Value.Sequence).Key;

                dropped ??= Waiting.MaxBy(pair => pair.Value.Sequence).Key;

                if (dropped is null || !Waiting.Remove(dropped))
                    break;
            }

            RememberLocked();
        }

        if (Interlocked.CompareExchange(ref _started, 1, 0) == 0)
            new Thread(Work) { IsBackground = true, Name = "Archive encryption" }.Start();

        Signal.Set();
    }

    /// <summary>The worker: the folder on screen first, then the others, one archive at a time.</summary>
    private static void Work()
    {
        while (true)
        {
            Signal.WaitOne();

            // Let the folders paint and their size walks settle before touching the disk again.
            Thread.Sleep(QuietMilliseconds);

            while (TakeNext() is { } batch)
            {
                try
                {
                    if (Stale(batch))
                        continue;

                    var known = new Dictionary<string, bool>(StringComparer.OrdinalIgnoreCase);

                    foreach (var (name, path, _) in batch.Archives.OrderBy(archive => archive.Size)
                                 .Take(MaxChecksPerFolder))
                    {
                        if (Stale(batch))
                            break;

                        known[name] = Archives.IsEncrypted(path);
                    }

                    if (known.Count == 0 || Stale(batch))
                        continue;

                    Remember(batch.Directory, known);

                    WindowManager.Instance.RunOnMainWindow(() =>
                        WindowManager.Instance.Notify("fs.archive.encrypted",
                            new ArchiveEncryptedPayload(batch.Directory)));
                }
                finally
                {
                    lock (Gate)
                    {
                        if (_current == batch.Directory)
                            _current = null;

                        _lastActive = Environment.TickCount64;
                        RememberLocked();
                    }
                }
            }
        }
    }

    /// <summary>
    ///     The batch of the folder on screen, or the oldest request while no folder is known: the
    ///     folders behind the window take their turn, so none of them waits for every newer one.
    /// </summary>
    private static Pending? TakeNext()
    {
        lock (Gate)
        {
            Pending? next = null;

            if (IndexFocus.Current is { } focus)
                Waiting.TryGetValue(focus, out next);

            next ??= Waiting.Count > 0
                ? Waiting.Values.MinBy(batch => batch.Sequence)
                : null;

            if (next is not null)
            {
                Waiting.Remove(next.Directory);
                _current = next.Directory;
                RememberLocked();
            }

            return next;
        }
    }

    /// <summary>Whether a newer listing of that folder took over while this batch was running.</summary>
    private static bool Stale(Pending batch) =>
        Versions.TryGetValue(batch.Directory, out var current) && current != batch.Version;

    /// <summary>The lock answers a ping announced for one folder, for the data plane to answer with.</summary>
    public static Dictionary<string, bool> Encrypted(string directory)
    {
        lock (Gate)
        {
            if (!Answers.TryGetValue(directory, out var answer))
                return [];

            Answers[directory] = (answer.Values, Environment.TickCount64);
            return new(answer.Values, StringComparer.OrdinalIgnoreCase);
        }
    }

    private static void Remember(string directory, Dictionary<string, bool> known)
    {
        lock (Gate)
        {
            if (Answers.TryGetValue(directory, out var answer))
            {
                foreach (var (name, value) in known)
                    answer.Values[name] = value;
            }
            else
            {
                Answers[directory] = (new(known, StringComparer.OrdinalIgnoreCase), Environment.TickCount64);
            }

            while (Answers.Count > LatestFolders)
            {
                var oldest = Answers.MinBy(pair => pair.Value.At).Key;

                if (oldest is null || oldest == directory || !Answers.Remove(oldest))
                    break;
            }

            if (Answers.TryGetValue(directory, out var current))
                Answers[directory] = (current.Values, Environment.TickCount64);
        }
    }

    private sealed record Pending(
        string Directory,
        int Version,
        long Sequence,
        IReadOnlyList<(string Name, string Path, long Size)> Archives);
}
