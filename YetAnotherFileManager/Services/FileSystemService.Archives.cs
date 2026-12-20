
using PhotinoNetUtils.Utils;

namespace YetAnotherFileManager.Services;

/// <summary>Maps virtual archive paths to staging paths and writes staged edits back.</summary>
internal partial class FileSystemService
{
    /// <summary>Maps a virtual archive entry to a writable per-archive staging directory.</summary>
    private static async Task<string> MapWorkspacePathAsync(string path, bool directory = false,
        string? password = null)
    {
        if (!Archives.TrySplit(path, out var archivePath, out _))
            return path;

        // The archive file itself remains a normal file unless the caller is treating it as the
        // virtual root directory (paste, drag-and-drop, or create-folder target).
        if (!directory && string.Equals(Path.GetFullPath(path), Path.GetFullPath(archivePath),
                PathComparison.Comparison))
            return path;

        return await Archives.WorkspacePathAsync(path, 0, password) ?? path;
    }

    private static async Task<string> ResolveArchiveEntryAsync(string path)
    {
        if (Archives.TryGetWorkspacePath(path, out var staged) && File.Exists(staged))
            return staged;

        if (Archives.TrySplit(path, out _, out var inner) && inner.Length > 0)
            return await Task.Run(() => Archives.ExtractEntry(path));

        return path;
    }

    private static async Task<List<string>> MapWorkspacePathsAsync(IReadOnlyList<string> paths,
        string? password = null)
    {
        var mapped = new List<string>(paths.Count);
        foreach (var path in paths)
            mapped.Add(await MapWorkspacePathAsync(path, false, password));

        return mapped;
    }

    /// <summary>
    ///     Maps transfer sources into real paths the file transfer can copy. A source inside an archive
    ///     that is being copied out to another location is materialized into a stable private copy, so
    ///     read-only formats, nested archives and duplicate-name aliases all transfer as ordinary files.
    ///     Sources and targets in the same archive keep the staged-workspace path for in-archive moves.
    /// </summary>
    private static async Task<List<string>> MapTransferSourcesAsync(IReadOnlyList<string> paths, string target,
        string? password = null)
    {
        var sameArchive = Archives.TrySplit(target, out var targetArchive, out _)
            ? targetArchive
            : null;
        var mapped = new List<string>(paths.Count);

        foreach (var path in paths)
        {
            if (!Archives.TrySplit(path, out var archivePath, out var inner) || inner.Length == 0
                || sameArchive is not null
                && string.Equals(Path.GetFullPath(archivePath), Path.GetFullPath(sameArchive),
                    PathComparison.Comparison))
            {
                mapped.Add(await MapWorkspacePathAsync(path, false, password));
                continue;
            }

            var key = Convert.ToHexString(System.Security.Cryptography.SHA256.HashData(
                System.Text.Encoding.UTF8.GetBytes(path.ToLowerInvariant())))[..24];
            var root = Path.Combine(Archives.TempRoot, "transfer", key);
            DeleteCopyRoot(root);
            var copy = await MaterializeEntryOutAsync(path, root, 0, null);
            mapped.Add(copy ?? path);
            if (copy is null)
                Serilog.Log.Debug("Could not stage archive source {Path} for transfer", path);
        }

        return mapped;
    }

    /// <summary>
    ///     Puts the selection on the system clipboard as real files. An entry inside an archive is
    ///     extracted to a private copy first: the shell cannot paste a path that only this app can
    ///     read, and taking something out never rewrites the archive, so a cut of one stays a copy.
    /// </summary>
    private static async Task<bool> CopyToClipboardAsync(IReadOnlyList<string> paths, bool cut)
    {
        // A row that is being deleted or moved has no stable content to hand to the clipboard.
        if (BusyPaths.FirstConflict(paths) is not null)
            return false;

        var (files, canMove) = await PrepareClipboardFilesAsync(paths, cut);
        if (files.Count == 0)
            return false;

        return await ClipboardService.CopyAsync(files, canMove);
    }

    /// <summary>
    ///     Resolves a clipboard selection to real filesystem paths: ordinary paths stay as they are,
    ///     while entries inside an archive are extracted into a private temporary snapshot. Taking a
    ///     single file or a folder out works the same for every readable format, including read-only
    ///     ones, nested archives and duplicate-name aliases. Cutting an archive entry is never allowed
    ///     to modify the archive, so it becomes a copy.
    /// </summary>
    internal static async Task<(List<string> Paths, bool CanMove)> PrepareClipboardFilesAsync(
        IReadOnlyList<string> paths, bool cut, int codePage = 0, string? password = null)
    {
        var real = new List<string>(paths.Count);
        var roots = new List<string>();
        var canMove = cut;

        foreach (var path in paths)
        {
            if (!Archives.IsArchiveEntry(path))
            {
                real.Add(path);
                continue;
            }

            canMove = false;
            var root = Path.Combine(Archives.TempRoot, "copied", Guid.NewGuid().ToString("N"));

            var copy = await MaterializeEntryOutAsync(path, root, codePage, password);
            if (copy is null)
            {
                DeleteCopyRoot(root);
                foreach (var made in roots)
                    DeleteCopyRoot(made);
                return ([], false);
            }

            roots.Add(root);
            real.Add(copy);
        }

        return (real, canMove);
    }

    /// <summary>
    ///     Copies one virtual entry (a file or a folder tree) out of its archive into the private copy
    ///     root. Listing walks nested containers and duplicate aliases through the same virtual paths
    ///     the interface shows, and every file is read through the engine by index, so the archive
    ///     itself is only ever opened for reading.
    /// </summary>
    private static async Task<string?> MaterializeEntryOutAsync(string virtualPath, string root, int codePage,
        string? password)
    {
        try
        {
            if (!Archives.TrySplit(virtualPath, out var archivePath, out var inner) || inner.Length == 0)
                return null;

            var name = Path.GetFileName(inner);
            if (name.Length == 0)
                return null;

            var parent = Path.GetDirectoryName(inner) ?? "";
            var siblings = await Task.Run(() => Archives.List(archivePath, parent, codePage, password));
            var entry = siblings.Entries.FirstOrDefault(candidate =>
                string.Equals(candidate.Name, name, StringComparison.OrdinalIgnoreCase));

            if (entry is null || !TryChildPath(root, entry.Name, out var destination))
                return null;

            Directory.CreateDirectory(root);

            if (entry.IsDirectory)
            {
                Directory.CreateDirectory(destination);
                await CopyArchiveFolderOutAsync(entry.FullPath, destination, codePage, password);
                return destination;
            }

            var extracted = await Task.Run(() => Archives.ExtractEntry(entry.FullPath, codePage, password));
            await CopyFileOutAsync(extracted, destination);
            return destination;
        }
        catch (Exception ex)
        {
            Serilog.Log.Debug(ex, "Could not copy {Path} out of its archive", virtualPath);
            return null;
        }
    }

    private static async Task CopyArchiveFolderOutAsync(string folderPath, string destination, int codePage,
        string? password)
    {
        if (!Archives.TrySplit(folderPath, out var archivePath, out var inner))
            throw new IOException($"'{folderPath}' is not inside an archive.");

        var listing = await Task.Run(() => Archives.List(archivePath, inner, codePage, password));

        foreach (var child in listing.Entries)
        {
            if (!TryChildPath(destination, child.Name, out var target))
                throw new IOException($"'{child.Name}' cannot be written as a file name.");

            if (child.IsDirectory)
            {
                Directory.CreateDirectory(target);
                await CopyArchiveFolderOutAsync(child.FullPath, target, codePage, password);
                continue;
            }

            var extracted = await Task.Run(() => Archives.ExtractEntry(child.FullPath, codePage, password));
            await CopyFileOutAsync(extracted, target);
        }
    }

    private static async Task CopyFileOutAsync(string source, string destination)
    {
        await using var input = new FileStream(source, FileMode.Open, FileAccess.Read, FileShare.ReadWrite, 1 << 20,
            FileOptions.Asynchronous | FileOptions.SequentialScan);
        await using var output = new FileStream(destination, FileMode.CreateNew, FileAccess.Write, FileShare.None,
            1 << 20, FileOptions.Asynchronous);
        await input.CopyToAsync(output);
    }

    private static void DeleteCopyRoot(string root) =>
        Try.Run(() => TreeRemoval.Run(root));

    private static bool TryChildPath(string directory, string name, out string path)
    {
        path = "";
        if (string.IsNullOrEmpty(name) || name.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0)
            return false;

        var root = Path.GetFullPath(directory).TrimEnd(Path.DirectorySeparatorChar)
                   + Path.DirectorySeparatorChar;
        var candidate = Path.GetFullPath(Path.Combine(directory, name));

        if (!candidate.StartsWith(root, PathComparison.Comparison))
            return false;

        path = candidate;
        return true;
    }

    /// <summary>
    ///     Whether a transfer may take the entries out of where they are. An archive keeps what is
    ///     dragged out of it: Windows reads a ZIP's entries but no other format's, and the view shows
    ///     the staged copy, so a move out would look like the entry vanished. A move inside the same
    ///     archive stays a move.
    /// </summary>
    private static bool CanMoveOut(IReadOnlyList<string> sources, string? target) =>
        !sources.Any(source => Archives.IsArchiveEntry(source)
                               && (target is null || !Archives.InSameArchive(source, target)));

    /// <summary>
    ///     Writes the staged archive back as soon as an edit finishes, so the archive on disk always
    ///     matches what the view shows and no separate "apply" step is needed.
    /// </summary>
    private static async Task ApplyArchiveChangesAsync(IReadOnlyList<string> paths)
    {
        var archives = new HashSet<string>(PathComparison.Comparer);

        foreach (var path in paths)
            if (Archives.TryGetArchivePath(path, out var archive))
                archives.Add(archive);

        foreach (var archive in archives)
            await Task.Run(() =>
            {
                if (!Archives.ApplyChanges(archive, out var error))
                    Serilog.Log.Warning("Could not write the archive {Path}: {Error}", archive, error);
            });
    }
}