
using PhotinoNetUtils.Utils;

namespace YetAnotherFileManager.Services;

/// <summary>Maps virtual archive paths to staging paths and writes staged edits back.</summary>
internal partial class FileSystemService
{
    /// <summary>Maps a virtual archive entry to a writable per-archive staging directory.</summary>
    private static async Task<string> MapWorkspacePathAsync(string path, bool directory = false)
    {
        if (!Archives.TrySplit(path, out var archivePath, out _))
            return path;

        // The archive file itself remains a normal file unless the caller is treating it as the
        // virtual root directory (paste, drag-and-drop, or create-folder target).
        if (!directory && string.Equals(Path.GetFullPath(path), Path.GetFullPath(archivePath),
                PathComparison.Comparison))
            return path;

        return await Archives.WorkspacePathAsync(path) ?? path;
    }

    private static async Task<string> ResolveArchiveEntryAsync(string path)
    {
        if (Archives.TryGetWorkspacePath(path, out var staged) && File.Exists(staged))
            return staged;

        if (Archives.TrySplit(path, out _, out var inner) && inner.Length > 0)
            return await Task.Run(() => Archives.ExtractEntry(path));

        return path;
    }

    private static async Task<List<string>> MapWorkspacePathsAsync(IReadOnlyList<string> paths)
    {
        var mapped = new List<string>(paths.Count);
        foreach (var path in paths)
            mapped.Add(await MapWorkspacePathAsync(path));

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

        var real = new List<string>(paths.Count);
        var canMove = cut;

        foreach (var path in paths)
        {
            if (!Archives.IsArchiveEntry(path))
            {
                real.Add(path);
                continue;
            }

            canMove = false;
            var copies = await Archives.MaterializeAsync([path]);
            if (copies.Count == 0)
                return false;

            real.AddRange(copies);
        }

        return await ClipboardService.CopyAsync(real, canMove);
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