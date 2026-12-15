using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Interop;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Deletes a file or a tree for good. Which way it runs depends on what is already known: a file
///     or a folder of a handful of files is quicker to unlink one at a time, while a tree of any size
///     pays for the native parallel walk many times over — a recycled folder, or the source of a
///     folder moved to another volume, can hold a hundred thousand files. The serial pass is also the
///     floor every delete reaches anyway, so whatever the native walk leaves behind is retried here,
///     where Explorer clears the read-only mark first and gives a file another process holds a
///     moment, a path past the old length limit is addressed with the extended prefix, and a link is
///     removed without walking into what it points at.
/// </summary>
internal static class TreeRemoval
{
    /// <summary>
    ///     The file count at which the native walk takes over. Measured per call on trees of small
    ///     files: eight files take 1.9 ms one at a time against 3.8 ms through the native walk, while
    ///     ten files already take 2.1 ms against 1.6 ms the other way round.
    /// </summary>
    private const long SmallTree = 10;

    /// <summary>
    ///     Deletes the path and answers whether nothing is left behind. A path that was already gone
    ///     counts as removed, so a caller repeating a half-finished delete is not told it failed.
    /// </summary>
    /// <param name="files">
    ///     How many files the tree holds, when the caller already knows — a move counts them while it
    ///     copies, and a recycle bin entry knows whether it is a single file. Below
    ///     <see cref="SmallTree" /> the files are unlinked one at a time; an unknown count goes to
    ///     the native walk, which is the answer that scales.
    /// </param>
    public static bool Run(string path, CancellationToken cancellationToken = default, long files = -1,
        Action<long, long>? progress = null)
    {
        cancellationToken.ThrowIfCancellationRequested();

        // A tree below the cutoff: the native walk would spend longer setting itself up than the
        // work takes. Anything unknown is the parallel walk's, because guessing small is how a
        // hundred-thousand-file folder becomes a minute of waiting.
        if (files is >= 0 and < SmallTree)
            return RemoveSeriallyAndReport(path, cancellationToken);

        long total = 0;
        if (progress is not null)
        {
            total = files > 0
                ? files
                : Try.Run(() => RustNative.CountFiles([path], cancellationToken)).GetOrElse(_ => 0L);
            cancellationToken.ThrowIfCancellationRequested();
            progress(0, total);
        }

        // A helper that refuses the call outright is a reason to walk it here, not to fail the
        // caller: the serial pass below is the floor every delete has to reach anyway.
        var removed = Try.Run(() =>
        {
            if (progress is null)
                return RustNative.DeleteTree([path], cancellationToken) == 0;

            return RustNative.Delete([path], Math.Max(total, 0),
                (done, reported) => progress(done, Math.Max(total, reported)), cancellationToken) == 0;
        }).GetOrElse(_ => false);

        if (removed)
            return true;

        cancellationToken.ThrowIfCancellationRequested();

        return RemoveSeriallyAndReport(path, cancellationToken);
    }

    private static bool RemoveSeriallyAndReport(string path, CancellationToken cancellationToken)
    {
        Try.Run(() => RemoveSerially(path, cancellationToken))
            .OnFailure(ex => Log.Debug(ex, "Could not finish deleting {Path}", path));

        return !File.Exists(path) && !Directory.Exists(path);
    }

    /// <summary>
    ///     Contents first, because a folder only goes once it is empty. Every path is tried, so one
    ///     file another process holds does not stop the rest from going.
    /// </summary>
    private static void RemoveSerially(string path, CancellationToken cancellationToken)
    {
        var target = Extended(path);
        var directory = Try.Run(() => File.GetAttributes(target).HasFlag(FileAttributes.Directory))
            .GetOrElse(_ => false);

        if (!directory || IsLink(target))
        {
            RemoveOne(target);
            return;
        }

        var folders = new List<string> { target };

        for (var index = 0; index < folders.Count; index++)
            foreach (var entry in new DirectoryInfo(folders[index]).EnumerateFileSystemInfos())
            {
                cancellationToken.ThrowIfCancellationRequested();

                if (entry is DirectoryInfo && !entry.Attributes.HasFlag(FileAttributes.ReparsePoint))
                    folders.Add(entry.FullName);
                else
                    RemoveOne(entry.FullName);
            }

        for (var index = folders.Count - 1; index >= 0; index--)
        {
            cancellationToken.ThrowIfCancellationRequested();
            RemoveOne(folders[index]);
        }
    }

    private static bool IsLink(string path) =>
        Try.Run(() => File.GetAttributes(path).HasFlag(FileAttributes.ReparsePoint)).GetOrElse(_ => false);

    /// <summary>One file or empty folder, with the read-only mark cleared and a short retry for a held file.</summary>
    private static void RemoveOne(string path)
    {
        var target = Extended(path);
        var directory = Try.Run(() => File.GetAttributes(target).HasFlag(FileAttributes.Directory))
            .GetOrElse(_ => false);

        if (OperatingSystem.IsWindows())
            Try.Run(() =>
            {
                var attributes = File.GetAttributes(target);
                var clear = FileAttributes.ReadOnly | FileAttributes.System | FileAttributes.Hidden;

                if ((attributes & clear) != 0)
                    File.SetAttributes(target, attributes & ~clear);
            });

        for (var attempt = 0; ; attempt++)
        {
            try
            {
                if (directory)
                    Directory.Delete(target);
                else
                    File.Delete(target);

                return;
            }
            catch (FileNotFoundException)
            {
                return;
            }
            catch (DirectoryNotFoundException)
            {
                return;
            }
            catch (IOException) when (attempt < 4)
            {
                // A scanner or an indexer often holds a file for a moment only.
                Thread.Sleep(100 * (attempt + 1));
            }
        }
    }

    /// <summary>
    ///     The extended-length form of a path, which is what Windows needs to delete a name past the
    ///     old limit; shorter paths and paths that already carry it are left alone.
    /// </summary>
    private static string Extended(string path) =>
        OperatingSystem.IsWindows()
        && path.Length >= 240
        && !path.StartsWith(@"\\?\", StringComparison.Ordinal)
            ? @"\\?\" + path
            : path;
}
