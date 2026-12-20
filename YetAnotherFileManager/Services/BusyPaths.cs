using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The entries an operation is changing right now: a delete, a move to the recycle bin, or a
///     move to another folder. A row that is being changed is marked in the interface and every
///     operation that would touch it is refused, so a slow recycle-bin write or an elevated delete
///     cannot be raced by opening, renaming or moving the same entry.
/// </summary>
/// <remarks>
///     Marks are reference counted, because one path can be part of a delete that reports progress
///     and of the elevated copy that finishes it. They are also inherited: everything below a marked
///     folder is busy too, which is what keeps a file inside a folder being deleted from being
///     opened while the tree is unlinked.
/// </remarks>
internal static class BusyPaths
{
    /// <summary>The entry is being permanently removed.</summary>
    public const string Delete = "delete";

    /// <summary>The entry is being moved to the recycle bin.</summary>
    public const string Recycle = "recycle";

    /// <summary>The entry is being moved to another folder.</summary>
    public const string Move = "move";

    /// <summary>The archive is being emptied while its members are extracted in place.</summary>
    public const string Extract = "extract";

    private sealed record Entry(string Kind, int Count, long Since);

    private static readonly Lock Gate = new();
    private static readonly Dictionary<string, Entry> Roots = new(PathComparison.Comparer);

    /// <summary>
    ///     Marks the paths as busy until the returned scope is disposed. The first mark decides the
    ///     kind the interface shows; a second mark of the same path only raises the count.
    /// </summary>
    public static IDisposable Mark(IEnumerable<string> paths, string kind)
    {
        var marked = new List<string>();

        lock (Gate)
        {
            foreach (var path in Normalize(paths))
            {
                if (Roots.TryGetValue(path, out var existing))
                    Roots[path] = existing with { Count = existing.Count + 1 };
                else
                    Roots[path] = new(kind, 1, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());

                marked.Add(path);
            }
        }

        if (marked.Count == 0)
            return Noop.Instance;

        Changed();
        return new Scope(marked);
    }

    /// <summary>Whether one path, or anything below a busy folder, is being changed.</summary>
    public static bool IsBusy(string path)
    {
        lock (Gate)
            return IsBusyLocked(path);
    }

    /// <summary>The first busy path in a selection, so an operation can name what stopped it.</summary>
    public static string? FirstBusy(IEnumerable<string> paths)
    {
        lock (Gate)
            return paths.FirstOrDefault(IsBusyLocked);
    }

    /// <summary>
    ///     Whether a path is busy, below a marked folder, or itself contains a marked entry. Deleting a
    ///     folder while a file inside it is moving is exactly as unsafe as the other way around, so a
    ///     selection is checked in both directions.
    /// </summary>
    public static bool Conflicts(string path)
    {
        lock (Gate)
            return ConflictsLocked(path);
    }

    /// <summary>The first path in a selection that conflicts with a running operation.</summary>
    public static string? FirstConflict(IEnumerable<string> paths)
    {
        lock (Gate)
            return paths.FirstOrDefault(ConflictsLocked);
    }

    private static bool ConflictsLocked(string path)
    {
        var normalized = Normalize(path);

        foreach (var root in Roots.Keys)
        {
            if (IsUnder(normalized, root) || IsUnder(root, normalized))
                return true;
        }

        return false;
    }

    private static bool IsUnder(string path, string root) =>
        path.Equals(root, PathComparison.Comparison)
        || path.Length > root.Length
        && path.StartsWith(root, PathComparison.Comparison)
        && path[root.Length] is '\\' or '/';

    /// <summary>The marks the interface shows, ordered by path.</summary>
    public static IReadOnlyList<BusyPathInfo> Snapshot()
    {
        lock (Gate)
            return
            [
                .. Roots
                    .OrderBy(pair => pair.Key, PathComparison.Comparer)
                    .Select(pair => new BusyPathInfo(pair.Key, pair.Value.Kind, pair.Value.Since))
            ];
    }

    private static bool IsBusyLocked(string path)
    {
        var normalized = Normalize(path);

        if (Roots.ContainsKey(normalized))
            return true;

        // A marked folder covers its whole tree; a marked file covers only itself.
        foreach (var root in Roots.Keys)
        {
            if (normalized.Length > root.Length
                && normalized.StartsWith(root, PathComparison.Comparison)
                && normalized[root.Length] is '\\' or '/')
                return true;
        }

        return false;
    }

    private static IEnumerable<string> Normalize(IEnumerable<string> paths)
    {
        var seen = new HashSet<string>(PathComparison.Comparer);

        foreach (var path in paths)
        {
            var normalized = Normalize(path);

            if (normalized.Length > 0 && seen.Add(normalized))
                yield return normalized;
        }
    }

    private static string Normalize(string path)
    {
        var normalized = path.Trim();

        if (normalized.Length > 1)
            normalized = normalized.TrimEnd('\\', '/');

        return normalized;
    }

    /// <summary>Tells the window that the set changed; the rows themselves are fetched with <c>fs.busy</c>.</summary>
    private static void Changed()
    {
        if (ElevatedOperation.IsHelper)
            return;

        // The event carries the set itself: the page's ping journal only runs listeners for an event
        // that has a payload, so an empty notification would never reach the window.
        var entries = Snapshot();

        // A unit test has no window to tell; a failed announcement must not break the operation.
        Try.Run(() => WindowManager.Instance.Notify("fs.busy.changed", new BusyPathsPayload(entries)));
    }

    private sealed class Scope(List<string> paths) : IDisposable
    {
        private bool _disposed;

        public void Dispose()
        {
            if (_disposed)
                return;

            _disposed = true;

            lock (Gate)
            {
                foreach (var path in paths)
                {
                    if (!Roots.TryGetValue(path, out var mark))
                        continue;

                    if (mark.Count <= 1)
                        Roots.Remove(path);
                    else
                        Roots[path] = mark with { Count = mark.Count - 1 };
                }
            }

            Changed();
        }
    }

    private sealed class Noop : IDisposable
    {
        public static readonly Noop Instance = new();

        private Noop()
        {
        }

        public void Dispose()
        {
        }
    }
}
