using System.Buffers;
using System.Runtime.Versioning;
using PhotinoNetUtils;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Copies and moves entries without going through the shell. The shell does the work on its own
///     thread with its own conflict dialog; this version stays in the app, reports progress to the
///     status center, and uses Explorer's "name (2)" rule when the target already has that name.
/// </summary>
internal static class FileTransfer
{
    private const int BufferSize = 1 << 20;

    /// <summary>Reports a copy at most this often; the task center already throttles notifications.</summary>
    private const int ReportMilliseconds = 100;

    private static readonly EnumerationOptions Options = new()
    {
        IgnoreInaccessible = true,
        RecurseSubdirectories = true,
        // Junctions and symlinks would either double count or loop forever.
        AttributesToSkip = FileAttributes.ReparsePoint
    };

    /// <summary>The status center's label for a copy or move of one or many items.</summary>
    private static string TransferLabel(bool move, int count) =>
        count == 1
            ? Localization.Get(move ? "move_1_item" : "copy_1_item")
            : string.Format(Localization.Get(move ? "move_n_items" : "copy_n_items"), count);

    /// <summary>
    ///     Copies or moves every source into <paramref name="target" />. Each source keeps its name;
    ///     a name that is already taken becomes "name (2)", exactly like Explorer, unless the user
    ///     chose overwrite, rename or skip for it in the conflict dialog.
    /// </summary>
    public static async Task<(bool Ok, string? Error, List<string> Created, bool Cancelled)> RunAsync(
        IReadOnlyList<string> sources, string target, bool move,
        IReadOnlyList<TransferDecision>? decisions = null,
        CancellationToken cancellationToken = default)
    {
        var list = sources
            .Where(path => path.Length > 0)
            .Select(path => path.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar))
            .Where(path => path.Length > 0 && (File.Exists(path) || Directory.Exists(path)))
            .Distinct(PathComparison.Comparer)
            .ToList();

        if (list.Count == 0)
            return (false, Localization.Get("there_is_nothing_to_copy_or_move"), [], false);

        if (!Directory.Exists(target))
            return (false, Localization.Get("the_target_folder_is_no_longer_there"), [], false);

        TransferDecision? DecisionFor(string source) =>
            decisions?.FirstOrDefault(decision =>
                string.Equals(Path.GetFullPath(decision.Source), Path.GetFullPath(source),
                    PathComparison.Comparison));

        // Moving an entry onto the folder it already lives in would only create "name (2)".
        // A rename chosen in the dialog is the one exception: the user asked for the copy.
        if (move)
        {
            var normalizedTarget = Path.GetFullPath(target).TrimEnd(Path.DirectorySeparatorChar);

            list = list
                .Where(source => DecisionFor(source)?.Action == "rename"
                                 || !string.Equals(
                                     Path.GetFullPath(Path.GetDirectoryName(source) ?? source)
                                         .TrimEnd(Path.DirectorySeparatorChar),
                                     normalizedTarget, PathComparison.Comparison))
                .ToList();

            if (list.Count == 0)
                return (true, null, [], false);
        }

        if (move && list.Any(source => IsInside(source, target)))
            return (false, Localization.Get("a_folder_cannot_be_moved_into_itself"), [], false);

        // A source that another operation is already changing must not be copied or moved, and a
        // destination being deleted cannot receive anything either.
        if (BusyPaths.FirstConflict(list) is { } busy)
            return (false, string.Format(Localization.Get("item_is_being_changed"), Path.GetFileName(busy)), [], false);

        if (BusyPaths.Conflicts(target))
            return (false, string.Format(Localization.Get("item_is_being_changed"), Path.GetFileName(target)), [],
                false);

        // A folder the current user cannot write to is changed by an elevated copy of the app, so
        // the work keeps the app's conflict naming instead of being handed to the shell.
        if (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper && !Access.CanWriteTo(target))
            return await RunThroughHelperAsync(list, target, move, cancellationToken);

        var taskId = TaskCenter.Instance.Start(move ? "move" : "copy", TransferLabel(move, list.Count),
            cancellable: true);
        using var linked = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken,
            TaskCenter.Instance.TokenFor(taskId));
        var token = linked.Token;

        // A move takes the source out of its folder, so it is shown as busy until the last file is
        // gone; a copy only reads it and leaves the row usable.
        using var marks = move ? BusyPaths.Mark(list, BusyPaths.Move) : null;

        var created = new List<string>();
        var reserved = new HashSet<string>(PathComparison.Comparer);
        var jobs = new List<Job>();
        long totalFiles = 0;
        long totalBytes = 0;

        try
        {
            foreach (var source in list)
            {
                var isDirectory = Directory.Exists(source);
                var name = Path.GetFileName(source);

                if (name.Length == 0)
                    return (false, Localization.Get("a_drive_root_cannot_be_copied_this_way"), created, false);

                var decision = DecisionFor(source);
                if (decision?.Action == "skip")
                    continue;

                var samePath = string.Equals(Path.GetFullPath(source),
                    Path.GetFullPath(Path.Combine(target, name)), PathComparison.Comparison);

                string destination;
                var overwrite = false;

                if (decision?.Action == "overwrite" && !samePath)
                {
                    destination = Path.Combine(target, name);
                    overwrite = true;
                }
                else if (decision?.Action == "rename" && decision.Name is { Length: > 0 } wanted)
                    destination = UniqueDestination(target, SafeName(wanted), isDirectory, reserved);
                else
                    destination = UniqueDestination(target, name, isDirectory, reserved);

                // A move on the same volume is a rename in the directory entry, so measuring the
                // whole tree first would be pure overhead. Only a cross-volume fallback copies files.
                var (files, bytes) = move
                    ? (1L, 0L)
                    : isDirectory
                        // The measurement walks the tree; doing that on the caller's thread held the
                        // message handler until the first byte was copied.
                        ? await Task.Run(() => Measure(source, cancellationToken), cancellationToken)
                        : (1L, Try.Run(() => new FileInfo(source).Length).GetOrElse(_ => 0L));

                jobs.Add(new(source, destination, isDirectory, files, bytes, overwrite));
                totalFiles += files;
                totalBytes += bytes;
            }

            TaskCenter.Instance.UpdateTotal(taskId, (int)Math.Min(totalFiles, int.MaxValue), totalBytes);

            long doneFiles = 0;
            long doneBytes = 0;
            var lastReport = 0L;

            void Report(long bytes)
            {
                doneBytes += bytes;
                var now = Environment.TickCount64;
                if (now - lastReport < ReportMilliseconds)
                    return;

                lastReport = now;
                TaskCenter.Instance.Progress(taskId, (int)Math.Min(doneFiles, int.MaxValue), doneBytes);
            }

            string? firstError = null;

            foreach (var job in jobs)
            {
                token.ThrowIfCancellationRequested();

                // "Overwrite" replaces the entry in the target; the copy needs the name free.
                if (job.Overwrite)
                    TreeRemoval.Run(job.Destination);

                if (move && TryMoveDirect(job))
                {
                    created.Add(job.Destination);
                    doneFiles += job.Files;
                    doneBytes += job.Bytes;
                    TaskCenter.Instance.Progress(taskId, (int)Math.Min(doneFiles, int.MaxValue), doneBytes);
                    await MarkEncryptionAsync(job.Destination);
                    continue;
                }

                try
                {
                    var copied = await CopyTreeAsync(job, move ? () => { } : () => doneFiles++, Report, move, token);

                    if (move)
                        doneFiles++;

                    created.Add(job.Destination);

                    // The copy already walked the tree, so how many files the source holds is
                    // known here without walking it again.
                    if (move)
                        TryDelete(job.Source, copied);

                    await MarkEncryptionAsync(job.Destination);
                }
                catch (OperationCanceledException)
                {
                    throw;
                }
                catch (Exception ex)
                {
                    firstError ??= ex.Message;
                    Log.Warning(ex, "Could not {Action} {Source} to {Target}", move ? "move" : "copy",
                        job.Source, job.Destination);
                }
            }

            if (firstError is null)
                TaskCenter.Instance.Complete(taskId);
            else
                TaskCenter.Instance.Fail(taskId, firstError);

            return (created.Count > 0 || firstError is null, firstError, created, false);
        }
        catch (OperationCanceledException)
        {
            var cancelled = Localization.Get("cancelled");
            TaskCenter.Instance.Dismiss(taskId);
            return (false, cancelled, created, true);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not {Action} into {Target}", move ? "move" : "copy", target);
            TaskCenter.Instance.Fail(taskId, ex.Message);
            return (false, ex.Message, created, false);
        }
    }

    /// <summary>
    ///     Answers whether a file just placed in the folder needs a password, before the caller
    ///     returns. The listing that follows then paints the lock with the row instead of waiting
    ///     for the background check, which is what made a moved archive look unencrypted for a
    ///     moment.
    /// </summary>
    private static async Task MarkEncryptionAsync(string path)
    {
        if (!File.Exists(path) || !Archives.IsArchive(path))
            return;

        var size = Try.Run(() => new FileInfo(path).Length).GetOrElse(_ => long.MaxValue);

        if (!Archives.ShouldCheckEncryption(path, size))
            return;

        // A name that was used before may still carry an answer from the older file.
        Archives.ForgetEncryption(path);
        await Task.Run(() => Archives.IsEncrypted(path));
    }

    /// <summary>
    ///     Copies one path into a folder without the task center or the history. The clipboard and
    ///     the archive code use it for private snapshots the user never started as a transfer, so
    ///     the chip and the undo list stay about the work the user actually asked for.
    /// </summary>
    public static async Task<string?> CopyQuietAsync(string source, string folder,
        CancellationToken cancellationToken = default)
    {
        if (!Directory.Exists(folder))
            return null;

        var isDirectory = Directory.Exists(source);
        if (!isDirectory && !File.Exists(source))
            return null;

        var name = Path.GetFileName(Path.TrimEndingDirectorySeparator(source));
        if (name.Length == 0)
            return null;

        var destination = UniqueDestination(folder, name, isDirectory,
            new HashSet<string>(PathComparison.Comparer));

        try
        {
            await CopyTreeAsync(new Job(source, destination, isDirectory, 0, 0, false), () => { }, _ => { },
                false, cancellationToken);

            return destination;
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not copy {Source} to {Target}", source, destination);
            return null;
        }
    }

    /// <summary>Copies one entry to an exact destination path, including across volumes.</summary>
    public static async Task<bool> CopyToAsync(string source, string destination,
        CancellationToken cancellationToken = default)
    {
        var isDirectory = Directory.Exists(source);
        if (!isDirectory && !File.Exists(source))
            return false;

        try
        {
            await CopyTreeAsync(new Job(source, destination, isDirectory, 0, 0, false), () => { }, _ => { },
                false, cancellationToken);
            return true;
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not copy {Source} to {Target}", source, destination);
            return false;
        }
    }

    /// <summary>The conflicts a copy or move would run into, with both sides' figures.</summary>
    public static List<TransferConflict> Conflicts(IReadOnlyList<string> sources, string target, bool move)
    {
        var conflicts = new List<TransferConflict>();

        if (!Directory.Exists(target))
            return conflicts;

        var reserved = new HashSet<string>(PathComparison.Comparer);

        foreach (var source in sources
                     .Where(path => path.Length > 0)
                     .Select(path => path.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar))
                     .Distinct(PathComparison.Comparer))
        {
            var isDirectory = Directory.Exists(source);

            if (!isDirectory && !File.Exists(source))
                continue;

            var name = Path.GetFileName(source);
            if (name.Length == 0)
                continue;

            var destination = Path.Combine(target, name);
            var exists = Directory.Exists(destination) || File.Exists(destination);
            var samePath = string.Equals(Path.GetFullPath(source), Path.GetFullPath(destination),
                PathComparison.Comparison);

            if (!exists && !samePath)
                continue;

            var (sourceSize, sourceModified, sourceCreated) = Figures(source);
            var (targetSize, targetModified, targetCreated) = exists ? Figures(destination) : (0L, 0L, 0L);

            // The suggestion skips the name that is already taken, so it is always free.
            var suggested = Path.GetFileName(UniqueDestination(target, name, isDirectory, reserved));

            conflicts.Add(new(source, destination, name, isDirectory, sourceSize, sourceModified, sourceCreated,
                targetSize, targetModified, targetCreated, samePath, suggested));
        }

        return conflicts;
    }

    private static (long Size, long Modified, long Created) Figures(string path)
    {
        try
        {
            if (Directory.Exists(path))
            {
                var directory = new DirectoryInfo(path);
                return (0, Ms(directory.LastWriteTimeUtc), Ms(directory.CreationTimeUtc));
            }

            var file = new FileInfo(path);
            return (file.Length, Ms(file.LastWriteTimeUtc), Ms(file.CreationTimeUtc));
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            return (0, 0, 0);
        }
    }

    private static long Ms(DateTime value) => new DateTimeOffset(value).ToUnixTimeMilliseconds();

    /// <summary>A name typed into the rename box cannot introduce a folder or an invalid character.</summary>
    private static string SafeName(string name)
    {
        var invalid = Path.GetInvalidFileNameChars();
        var cleaned = new string([.. name.Select(character => invalid.Contains(character) ? '_' : character)]);
        cleaned = cleaned.Trim().TrimEnd('.', ' ');

        return cleaned.Length == 0 || cleaned is "." or ".." ? "item" : cleaned;
    }

    /// <summary>
    ///     Runs a copy or move the current user may not do in an elevated copy of the app, so the
    ///     work keeps the app's own conflict naming instead of being handed to the shell.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static async Task<(bool Ok, string? Error, List<string> Created, bool Cancelled)> RunThroughHelperAsync(
        List<string> sources, string target, bool move, CancellationToken cancellationToken)
    {
        var taskId = TaskCenter.Instance.Start(move ? "move" : "copy", TransferLabel(move, sources.Count),
            cancellable: true);
        using var linked = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken,
            TaskCenter.Instance.TokenFor(taskId));
        var token = linked.Token;

        using var marks = move ? BusyPaths.Mark(sources, BusyPaths.Move) : null;

        ElevatedOperationResult result;

        try
        {
            result = await ElevatedOperation.CopyAsync([.. sources], target, move, progress =>
            {
                TaskCenter.Instance.UpdateTotal(taskId, progress.Total, progress.BytesTotal);
                TaskCenter.Instance.Progress(taskId, progress.Done, progress.BytesDone);
            }, token);
        }
        catch (OperationCanceledException)
        {
            var cancelled = Localization.Get("cancelled");
            TaskCenter.Instance.Dismiss(taskId);
            return (false, cancelled, [], true);
        }

        if (result.Ok)
        {
            TaskCenter.Instance.Complete(taskId);

            // The copy ran with another token, so the encryption answer is read here as well.
            foreach (var created in result.Created)
                await MarkEncryptionAsync(created);
        }
        else
            TaskCenter.Instance.Fail(taskId, result.Error
                                            ?? Localization.Get("administrator_rights_are_required_to_change_this_folder"));

        return (result.Ok, result.Error, [.. result.Created], false);
    }

    private static async Task<long> CopyTreeAsync(Job job, Action fileDone, Action<long> bytes, bool keepCreation,
        CancellationToken cancellationToken)
    {
        if (!job.IsDirectory)
        {
            await CopyFileAsync(job.Source, job.Destination, bytes, keepCreation, cancellationToken);
            fileDone();
            return 1;
        }

        Directory.CreateDirectory(job.Destination);

        var directories = new List<(string Source, string Destination)>();
        var copied = 0L;

        foreach (var directory in Directory.EnumerateDirectories(job.Source, "*", Options))
        {
            cancellationToken.ThrowIfCancellationRequested();

            var destination = Path.Combine(job.Destination, Path.GetRelativePath(job.Source, directory));
            Directory.CreateDirectory(destination);
            directories.Add((directory, destination));
        }

        foreach (var file in Directory.EnumerateFiles(job.Source, "*", Options))
        {
            cancellationToken.ThrowIfCancellationRequested();

            // The app's own index is not part of the folder's contents.
            if (DirectoryIndex.IsIndexFile(Path.GetFileName(file)))
                continue;

            var destination = Path.Combine(job.Destination, Path.GetRelativePath(job.Source, file));

            // Every directory of the tree was created above, so a create per file would only add a
            // syscall to the copy.
            await CopyFileAsync(file, destination, bytes, keepCreation, cancellationToken);
            fileDone();
            copied++;
        }

        // Directory timestamps are set after their contents, deepest first.
        foreach (var (source, destination) in directories.OrderByDescending(item => item.Source.Length))
            CopyDirectoryTimes(source, destination);

        CopyDirectoryTimes(job.Source, job.Destination);

        return copied;
    }

    private static async Task CopyFileAsync(string source, string destination, Action<long> bytes,
        bool keepCreation, CancellationToken cancellationToken)
    {
        try
        {
            await using (var input = new FileStream(source, FileMode.Open, FileAccess.Read, FileShare.Read,
                             BufferSize, FileOptions.Asynchronous | FileOptions.SequentialScan))
            await using (var output = new FileStream(destination, FileMode.CreateNew, FileAccess.Write,
                             FileShare.None, BufferSize, FileOptions.Asynchronous))
            {
                var buffer = ArrayPool<byte>.Shared.Rent(BufferSize);

                try
                {
                    int read;

                    while ((read = await input.ReadAsync(buffer.AsMemory(0, BufferSize), cancellationToken)) > 0)
                    {
                        await output.WriteAsync(buffer.AsMemory(0, read), cancellationToken);
                        bytes(read);
                    }
                }
                finally
                {
                    ArrayPool<byte>.Shared.Return(buffer);
                }
            }

            CopyFileTimes(source, destination, keepCreation);
        }
        catch
        {
            // A failed copy must not leave half a file that looks like a complete one.
            Try.Run(() => File.Delete(destination));
            throw;
        }
    }

    /// <summary>
    ///     Carries the source's write time onto the new file, the way Explorer does. A copy is a new
    ///     file, so it keeps the moment it was created and does not inherit the source's creation
    ///     time; a move across volumes is still the same file and keeps both.
    /// </summary>
    private static void CopyFileTimes(string source, string destination, bool keepCreation)
    {
        Try.Run(() => File.SetLastWriteTimeUtc(destination, File.GetLastWriteTimeUtc(source)));

        if (keepCreation)
            Try.Run(() => File.SetCreationTimeUtc(destination, File.GetCreationTimeUtc(source)));

        if (OperatingSystem.IsWindows())
        {
            Try.Run(() => File.SetAttributes(destination,
                File.GetAttributes(source) & ~FileAttributes.ReparsePoint));
            return;
        }

        if (OperatingSystem.IsLinux())
            CopyUnixMode(source, destination);
    }

    private static void CopyDirectoryTimes(string source, string destination)
    {
        Try.Run(() => Directory.SetLastWriteTimeUtc(destination, Directory.GetLastWriteTimeUtc(source)));

        if (OperatingSystem.IsLinux())
            CopyUnixMode(source, destination);
    }

    /// <summary>
    ///     Unix permissions carry the executable bit and private modes; SetAttributes on Unix would
    ///     reset them to a default mode.
    /// </summary>
    [SupportedOSPlatform("linux")]
    private static void CopyUnixMode(string source, string destination) =>
        Try.Run(() => File.SetUnixFileMode(destination, File.GetUnixFileMode(source)));

    private static bool TryMoveDirect(Job job)
    {
        try
        {
            if (job.IsDirectory)
                Directory.Move(job.Source, job.Destination);
            else
                File.Move(job.Source, job.Destination);

            return true;
        }
        catch (IOException)
        {
            // Usually "different volume"; the copy-then-delete path handles it.
            return false;
        }
        catch (UnauthorizedAccessException)
        {
            return false;
        }
    }

    /// <summary>
    ///     The source of a move across volumes is a whole tree, so it goes through the same delete as
    ///     everything else, with the file count the copy already produced; one still there afterwards
    ///     is the only case worth a word in the log.
    /// </summary>
    private static void TryDelete(string source, long files)
    {
        if (!TreeRemoval.Run(source, files: files))
            Log.Warning("Could not remove the moved source {Path}", source);
    }

    private static (long Files, long Bytes) Measure(string directory, CancellationToken cancellationToken)
    {
        long files = 0;
        long bytes = 0;

        foreach (var file in new DirectoryInfo(directory).EnumerateFiles("*", Options))
        {
            cancellationToken.ThrowIfCancellationRequested();

            if (DirectoryIndex.IsIndexFile(file.Name))
                continue;

            files++;
            bytes += Try.Run(() => file.Length).GetOrElse(_ => 0L);
        }

        return (files, bytes);
    }

    private static string UniqueDestination(string directory, string name, bool isDirectory,
        HashSet<string> reserved)
    {
        var style = ConflictNames.CurrentStyle();
        var candidate = Path.Combine(directory, name);

        if (isDirectory)
        {
            for (var copy = 1;
                 reserved.Contains(candidate) || Directory.Exists(candidate) || File.Exists(candidate);
                 copy++)
                candidate = Path.Combine(directory, ConflictNames.Suffix(name, copy, style));

            reserved.Add(candidate);
            return candidate;
        }

        // A file keeps its extension: "photo (1).jpg", not "photo.jpg (1)".
        var extension = Path.GetExtension(name);
        var stem = Path.GetFileNameWithoutExtension(name);

        for (var copy = 1;
             reserved.Contains(candidate) || File.Exists(candidate) || Directory.Exists(candidate);
             copy++)
            candidate = Path.Combine(directory, $"{ConflictNames.Suffix(stem, copy, style)}{extension}");

        reserved.Add(candidate);
        return candidate;
    }

    /// <summary>Whether <paramref name="target" /> is the source itself or a folder below it.</summary>
    private static bool IsInside(string source, string target)
    {
        var root = Path.GetFullPath(source).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        var candidate = Path.GetFullPath(target).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;

        return candidate.StartsWith(root, PathComparison.Comparison);
    }

    private sealed record Job(string Source, string Destination, bool IsDirectory, long Files, long Bytes,
        bool Overwrite = false);
}