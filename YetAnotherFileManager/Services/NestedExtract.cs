using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>What one nested pass did: the folders it wrote, and the archives it left alone.</summary>
/// <param name="Extracted">The folder each inner archive was extracted into.</param>
/// <param name="Skipped">One line per inner archive that was not extracted, and why.</param>
internal sealed record NestedExtractResult(
    IReadOnlyList<string> Extracted,
    IReadOnlyList<string> Skipped)
{
    /// <summary>The answer of a pass that was turned off: nothing written, nothing to report.</summary>
    public static NestedExtractResult None { get; } = new([], []);
}

/// <summary>
///     The one level below a finished extraction: the archives that came out of the archive are taken
///     apart too, each into a folder beside itself. The pass only looks at the files the extraction
///     just wrote, so an archive that was already in the folder is never unpacked a second time, and
///     the extraction it belongs to is never walked again — the depth is exactly one.
/// </summary>
internal static class NestedExtract
{
    /// <summary>
    ///     How much unpacked data the pass may write before it stops. An archive of archives can
    ///     unfold into far more than the one click asked for, and a single extraction should not fill
    ///     the disk.
    /// </summary>
    public const long MaxTotalBytes = 20L * 1024 * 1024 * 1024;

    private static readonly HashSet<string> Extensions =
        new(ArchiveFormats.Extensions, StringComparer.OrdinalIgnoreCase);

    /// <summary>
    ///     Formats that are a program or a document rather than an archive the user keeps as an
    ///     archive. They read as containers — a JAR is a ZIP, an APK holds one — but unpacking one
    ///     turns a single file into a folder the user would have to put back together, so they are
    ///     left alone even though their bytes open.
    /// </summary>
    private static readonly HashSet<string> Packages = new(StringComparer.OrdinalIgnoreCase)
    {
        ".jar", ".war", ".apk", ".xpi", ".ipa"
    };

    /// <summary>
    ///     Extracts the archives among <paramref name="written" />, each into a folder beside itself.
    ///     <paramref name="enabled" /> is this run's own flag: a pass that is off writes nothing, so the
    ///     caller never has to ask about it first. It comes from the settings for a plain extraction,
    ///     and from the dialog or the quick entry for a run that named it.
    /// </summary>
    public static NestedExtractResult Run(string archivePath, string destination,
        IReadOnlyList<string> written, bool enabled, bool deleteNested, int codePage = 0,
        string? password = null, Action<ElevatedOperationProgress>? progress = null,
        CancellationToken cancellationToken = default)
    {
        if (!enabled)
            return NestedExtractResult.None;

        var root = Path.GetFullPath(destination).TrimEnd(Path.DirectorySeparatorChar)
                   + Path.DirectorySeparatorChar;
        var label = Path.GetFileName(archivePath);
        var skipped = new List<string>();
        var archives = new List<(string File, long Size)>();

        foreach (var file in Candidates(root, written))
        {
            cancellationToken.ThrowIfCancellationRequested();

            if (!TryOpen(file, password, codePage, out var size, out var problem))
                continue;

            if (problem is { Length: > 0 })
                skipped.Add(Report(root, file, problem));
            else
                archives.Add((file, size));
        }

        var totalBytes = archives.Sum(item => item.Size);
        var extracted = new List<string>();
        var bytesDone = 0L;
        var done = 0;

        if (archives.Count > 0)
            progress?.Invoke(new(0, archives.Count, 0, totalBytes, label));

        foreach (var (file, size) in archives)
        {
            cancellationToken.ThrowIfCancellationRequested();

            if (bytesDone + size > MaxTotalBytes)
            {
                skipped.Add(Report(root, file, Localization.Get("nested_extraction_stopped_at_the_size_limit")));
                break;
            }

            var folder = UniqueFolder(Path.GetDirectoryName(file) ?? root, FolderName(file));

            try
            {
                Archives.Extract(file, folder, codePage, password, cancellationToken,
                    progress: progress is null
                        ? null
                        : inner => progress(new(done, archives.Count,
                            Math.Min(totalBytes, bytesDone + Math.Max(inner.Done, 0)), totalBytes, label)));
            }
            catch (OperationCanceledException)
            {
                // A stop is the whole operation's stop, not one inner archive's failure.
                throw;
            }
            catch (Exception ex)
            {
                // The outer extraction is already on disk and stays as it is; this one archive is
                // reported and the pass carries on with the next.
                RemoveFolder(folder);
                skipped.Add(Report(root, file, ex.Message));
                bytesDone += size;
                done++;
                progress?.Invoke(new(done, archives.Count, bytesDone, totalBytes, label));
                continue;
            }

            extracted.Add(folder);
            bytesDone += size;
            done++;

            if (deleteNested)
                DeleteArchive(file);

            progress?.Invoke(new(done, archives.Count, bytesDone, totalBytes, label));
        }

        return new(extracted, skipped);
    }

    /// <summary>
    ///     The files of one extraction that could be archives: inside the destination, named with an
    ///     extension the app opens, and not a package that only happens to be a container.
    /// </summary>
    private static IEnumerable<string> Candidates(string root, IReadOnlyList<string> written) =>
        written
            .Where(file => !string.IsNullOrWhiteSpace(file))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Where(file => IsInside(root, file))
            .Where(file =>
            {
                var extension = Path.GetExtension(file);

                return Extensions.Contains(extension) && !Packages.Contains(extension);
            });

    /// <summary>
    ///     Whether the file really is an archive, and how much it holds. A file whose name ends like
    ///     one but whose bytes do not open is passed over without a word: a document, a picture, or a
    ///     program's own data that was named with the wrong extension. <paramref name="problem" /> is
    ///     the reason an archive that opens was still left alone.
    /// </summary>
    private static bool TryOpen(string file, string? password, int codePage, out long size,
        out string? problem)
    {
        size = 0;
        problem = null;

        try
        {
            var listing = ArchiveEngine.List(file, password,
                Archives.EngineCodePage(file, codePage, password));

            // This pass has only the password the outer extraction worked with. A container that
            // asks for another one is left for the user instead of stopping the whole result.
            if (listing.Encrypted && string.IsNullOrEmpty(password))
                problem = Localization.Get("the_inner_archive_needs_a_password");

            size = listing.Entries.Where(entry => !entry.IsDirectory).Sum(entry => Math.Max(entry.Size, 0));

            return true;
        }
        catch (Exception ex) when (Archives.NeedsPassword(ex))
        {
            // A container the password does not open is an archive that was left alone, not a file
            // that only looks like one.
            problem = ex.Message;
            return true;
        }
        catch
        {
            return false;
        }
    }

    /// <summary>
    ///     The name of the folder an inner archive goes into: its own name without the archive
    ///     extensions, so <c>game.zip</c> becomes <c>game</c> and <c>pack.tar.gz</c> becomes
    ///     <c>pack</c>.
    /// </summary>
    private static string FolderName(string file)
    {
        var name = Path.GetFileName(file);

        // A compressed TAR carries two extensions; both belong to the container, not the name.
        for (var strip = 0; strip < 2 && name.Length > 0; strip++)
        {
            var extension = Path.GetExtension(name);

            if (!Extensions.Contains(extension))
                break;

            name = name[..^extension.Length];
        }

        return name.Length > 0 ? name : Path.GetFileName(file);
    }

    /// <summary>
    ///     A folder beside the archive named after it, numbered when that name is already taken. A
    ///     folder that is already there is never written into: it may hold exactly what the user put
    ///     there.
    /// </summary>
    private static string UniqueFolder(string parent, string name)
    {
        var folder = Path.Combine(parent, name);

        if (!Directory.Exists(folder) && !File.Exists(folder))
            return folder;

        for (var number = 2; number < 1000; number++)
        {
            var candidate = Path.Combine(parent, $"{name} ({number})");

            if (!Directory.Exists(candidate) && !File.Exists(candidate))
                return candidate;
        }

        return Path.Combine(parent, $"{name} ({Guid.NewGuid():N})");
    }

    /// <summary>One line the window can show: the inner archive under the target, and why it stayed.</summary>
    private static string Report(string root, string file, string reason)
    {
        var relative = Try.Run(() => Path.GetRelativePath(root, file)).GetOrElse(_ => file);

        return $"{relative}: {reason}";
    }

    private static bool IsInside(string root, string file) =>
        Try.Run(() => Path.GetFullPath(file).StartsWith(root, PathComparison.Comparison))
            .GetOrElse(_ => false);

    /// <summary>Drops the folder a failed extraction started in; it held nothing before this pass.</summary>
    private static void RemoveFolder(string folder) => TreeRemoval.Run(folder);

    /// <summary>Removes an inner archive the user asked to have deleted; one still held stays.</summary>
    private static void DeleteArchive(string file) =>
        Try.Run(() => File.Delete(file))
            .OnFailure(ex => Log.Warning(ex, "Could not remove {Archive} after extracting it", file));
}
