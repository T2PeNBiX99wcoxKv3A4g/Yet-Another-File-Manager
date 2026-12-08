using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using System.Text;
using Photino.NET;
using PhotinoNetUtils;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using Serilog;
using SevenZip;
using SharpCompress.Common;
using SharpCompress.Writers;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;
using SevenZipSharpBase = SevenZip.SevenZipBase;
using SevenZipSharpCompressor = SevenZip.SevenZipCompressor;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The file operations a context menu offers: clipboard paths, paste, delete, rename, new folder
///     and the shell dialogs. Long-running shell work runs on the STA pool so its own progress and
///     conflict dialogs get a message pump.
/// </summary>
internal static partial class FileOperations
{
    /// <summary>Text previews stop here, so a huge log cannot freeze the details panel.</summary>
    private const int MaxTextPreviewBytes = 256 * 1024;

    private const uint ShopFilepath = 0x00000002;

    /// <summary>
    ///     Pastes files when the clipboard has them; otherwise creates a text or image file from the
    ///     clipboard's text or bitmap. Files win, then images, then text. Answers with the entries
    ///     that were created, so the list can select them and the user can undo or find them.
    /// </summary>
    public static async Task<(List<string> Created, bool Cancelled)> PasteAsync(string directory,
        IReadOnlyList<TransferDecision>? decisions = null)
    {
        if (!OperatingSystem.IsWindows() && !OperatingSystem.IsLinux()) return ([], false);
        if (!Directory.Exists(directory)) return ([], false);

        var (paths, move, read) = ClipboardService.ReadFiles();
        if (read && paths.Count > 0)
            return await PasteFilesAsync(directory, paths, move, decisions);

        return (await PasteContentAsync(directory), false);
    }

    private static async Task<(List<string> Created, bool Cancelled)> PasteFilesAsync(string directory,
        List<string> paths, bool move, IReadOnlyList<TransferDecision>? decisions = null)
    {
        var (step, created, cancelled) = await CopyIntoAsync(paths, directory, move, decisions);

        if (cancelled)
            return (created, true);

        // A move consumes the clipboard; a copy stays so the same files can be pasted again.
        if (move)
            ClipboardService.Clear();

        if (created.Count == 0)
            return ([], false);

        if (step.Ok)
        {
            var current = created;
            var sources = paths.ToList();

            FileHistory.Instance.Record(move ? $"Move {sources.Count} item(s)" : $"Copy {sources.Count} item(s)",
                paths: current,
                undo: () => move
                    ? MoveBackAsync(current, sources)
                    : DeleteCoreAsync(current, false),
                redo: async () =>
                {
                    var (redoStep, made, _) = await CopyIntoAsync(sources, directory, move, decisions);
                    if (redoStep.Ok)
                        current = made;

                    return redoStep;
                });
        }

        return (created, false);
    }

    /// <summary>Turns clipboard text or a bitmap into a real file when no files were copied.</summary>
    private static async Task<List<string>> PasteContentAsync(string directory)
    {
        if (ClipboardService.ReadImagePng() is { Length: > 0 } image)
            return await CreatePastedFileAsync(directory, PastedName("Pasted image", "Pasted image"), ".png", image,
                "Paste image") is { } pastedImage
                ? [pastedImage]
                : [];

        if (ClipboardService.ReadText() is { Length: > 0 } text)
            return await CreatePastedFileAsync(directory, PastedName("Pasted text", "Pasted text"), ".txt",
                Encoding.UTF8.GetBytes(text), "Paste text") is { } pastedText
                ? [pastedText]
                : [];

        return [];
    }

    /// <summary>The file name stem in the current UI language, safe for a real file name.</summary>
    private static string PastedName(string key, string fallback)
    {
        var name = Localization.Get(key).Trim();

        foreach (var invalid in Path.GetInvalidFileNameChars())
            name = name.Replace(invalid, '_');

        return name.Length > 0 ? name : fallback;
    }

    private static async Task<string?> CreatePastedFileAsync(string directory, string baseName, string extension,
        byte[] content, string label)
    {
        var path = UniqueName(directory, baseName, extension);

        try
        {
            await File.WriteAllBytesAsync(path, content);
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                             && Access.IsAccessDenied(ex))
        {
            if (!await WriteThroughHelperAsync(directory, path, content))
            {
                Log.Warning(ex, "Could not create {Path}", path);
                return null;
            }
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not create {Path}", path);
            return null;
        }

        FileHistory.Instance.Record(label,
            paths: [path],
            undo: () => DeleteFileAsync(path),
            redo: () => WritePastedFileAsync(path, content));

        return path;
    }

    /// <summary>Writes the bytes in the temp folder, then lets an elevated copy of the app place them.</summary>
    private static async Task<bool> WriteThroughHelperAsync(string directory, string path, byte[] content)
    {
        var temporary = Path.Combine(Path.GetTempPath(), $"yafm-{Guid.NewGuid():N}{Path.GetExtension(path)}");

        try
        {
            await File.WriteAllBytesAsync(temporary, content);

            var result = await ElevatedOperation.WriteFileAsync(temporary, directory, Path.GetFileName(path));
            return result.Ok && File.Exists(path);
        }
        finally
        {
            Try.Run(() => File.Delete(temporary));
        }
    }

    private static async Task<FileHistory.Step> WritePastedFileAsync(string path, byte[] content)
    {
        try
        {
            File.WriteAllBytes(path, content);
            return new(true, ParentsOf([path]));
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                             && Access.IsAccessDenied(ex))
        {
            var directory = Path.GetDirectoryName(path);
            return directory is not null && await WriteThroughHelperAsync(directory, path, content)
                ? new(true, ParentsOf([path]))
                : new(false, ParentsOf([path]), ex.Message);
        }
        catch (Exception ex)
        {
            return new FileHistory.Step(false, ParentsOf([path]), ex.Message);
        }
    }

    /// <summary>Runs a paste and reports the paths it actually created.</summary>
    private static async Task<(FileHistory.Step Step, List<string> Created, bool Cancelled)> CopyIntoAsync(
        IReadOnlyList<string> sources, string directory, bool move,
        IReadOnlyList<TransferDecision>? decisions = null)
    {
        var (ok, error, created, cancelled) = await FileTransfer.RunAsync(sources, directory, move, decisions);

        return ok && error is null
            ? (new(true, [directory]), created, false)
            : (new FileHistory.Step(ok, [directory], error ?? "The files could not be copied."), created, cancelled);
    }

    /// <summary>Copies or moves a set of paths into a folder, for the tray's drag and drop.</summary>
    public static async Task<TransferResultPayload> TransferAsync(TransferRequest? request)
    {
        if (request is null || request.Paths.Count == 0 || string.IsNullOrWhiteSpace(request.Target))
            return new(false, Localization.Get("nothing_to_transfer"), []);

        var (ok, error, created, cancelled) = await FileTransfer.RunAsync(request.Paths, request.Target, request.Move,
            request.Decisions);

        if (created.Count > 0)
        {
            var sources = request.Paths.ToList();
            var current = created;
            var move = request.Move;

            FileHistory.Instance.Record(move ? $"Move {sources.Count} item(s)" : $"Copy {sources.Count} item(s)",
                paths: current,
                undo: () => move
                    ? MoveBackAsync(current, sources)
                    : DeleteCoreAsync(current, false),
                redo: async () =>
                {
                    var (redoOk, redoError, made, _) = await FileTransfer.RunAsync(sources, request.Target, move,
                        request.Decisions);
                    if (redoOk)
                        current = made;

                    return new(redoOk, ParentsOf(sources),
                        redoOk ? null : redoError ?? "The transfer could not be repeated.");
                });
        }

        return new(ok, error, created, Cancelled: cancelled);
    }

    /// <summary>Describes paths for the tray without reading the clipboard.</summary>
    public static PathsInfoPayload InspectPaths(IReadOnlyList<string> paths) => new(PathEntries.Describe(paths));

    /// <summary>Moves the entries a cut created back to the names they had before.</summary>
    private static async Task<FileHistory.Step> MoveBackAsync(IReadOnlyList<string> created,
        IReadOnlyList<string> sources)
    {
        var remaining = sources.ToList();
        var moved = 0;
        string? error = null;

        foreach (var entry in created)
        {
            var source = FindSourceFor(entry, remaining);

            if (source is null)
            {
                error = "Could not match a moved entry with its original path.";
                continue;
            }

            remaining.Remove(source);

            try
            {
                if (File.Exists(source) || Directory.Exists(source))
                    throw new IOException($"'{source}' already exists.");

                if (Directory.Exists(entry))
                    Directory.Move(entry, source);
                else
                    File.Move(entry, source);

                moved++;
            }
            catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                                 && Access.IsAccessDenied(ex))
            {
                // The folder it came from is protected, so an elevated copy moves it back.
                var elevated = await ElevatedOperation.MoveToAsync(entry, source);
                if (elevated.Ok && (File.Exists(source) || Directory.Exists(source)))
                {
                    moved++;
                    continue;
                }

                error = elevated.Error ?? ex.Message;
                Log.Warning(ex, "Could not move {Path} back to {Source}", entry, source);
            }
            catch (Exception ex)
            {
                error = ex.Message;
                Log.Warning(ex, "Could not move {Path} back to {Source}", entry, source);
            }
        }

        var paths = ParentsOf(created.Concat(sources).ToList());
        return new FileHistory.Step(moved == created.Count, paths, moved == created.Count ? null : error);
    }

    private static string? FindSourceFor(string createdPath, List<string> sources)
    {
        var name = Path.GetFileName(createdPath);
        var exact = sources.FirstOrDefault(source =>
            string.Equals(Path.GetFileName(source), name, StringComparison.OrdinalIgnoreCase));

        return exact ?? sources.FirstOrDefault(source => SameName(name, Path.GetFileName(source)));
    }

    /**
     * Whether a shell-renamed copy ("file (2).txt") still names the original entry.
     */
    private static bool SameName(string candidate, string source)
    {
        if (string.Equals(candidate, source, StringComparison.OrdinalIgnoreCase))
            return true;

        var dot = candidate.LastIndexOf('.');
        var stem = dot > 0 ? candidate[..dot] : candidate;
        var extension = dot > 0 ? candidate[dot..] : "";
        var open = stem.LastIndexOf(" (", StringComparison.Ordinal);

        if (open <= 0 || !stem.EndsWith(')'))
            return false;

        var number = stem[(open + 2)..^1];

        return number.Length > 0 && number.All(char.IsDigit)
                                 && string.Equals(stem[..open] + extension, source, StringComparison.OrdinalIgnoreCase);
    }

    private static List<string> ParentsOf(IEnumerable<string> paths) =>
        paths.Select(path => Path.GetDirectoryName(path))
            .Where(path => !string.IsNullOrEmpty(path))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Cast<string>()
            .ToList();

    /// <summary>Renames one entry in place.</summary>
    public static async Task<PathOperationPayload> RenameAsync(string path, string name)
    {
        if (BusyPaths.Conflicts(path))
            return new(false, null, string.Format(Localization.Get("item_is_being_changed"), Path.GetFileName(path)));

        var trimmed = name.Trim();

        if (trimmed.Length == 0 || trimmed is "." or ".." || trimmed.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0)
            return new(false, null, Localization.Get("that_name_is_not_valid"));

        var directory = Path.GetDirectoryName(path);
        if (directory is null)
            return new(false, null, Localization.Get("the_entry_has_no_parent_folder"));

        var target = Path.Combine(directory, trimmed);

        // Only the very same name is a no-op; a case-only change still has to reach the disk.
        if (string.Equals(path, target, StringComparison.Ordinal))
            return new(true, path, null);

        var taskId = TaskCenter.Instance.Start("rename", Localization.Get("rename"));
        var step = await RenameCoreAsync(path, target);

        if (step.Ok)
            TaskCenter.Instance.Complete(taskId);
        else
            TaskCenter.Instance.Fail(taskId, step.Error ?? "");

        if (step.Ok)
            FileHistory.Instance.Record($"Rename {Path.GetFileName(path)}",
                paths: [target],
                undo: () => RenameCoreAsync(target, path),
                redo: () => RenameCoreAsync(path, target));

        return new(step.Ok, step.Ok ? target : null, step.Error);
    }

    private static async Task<FileHistory.Step> RenameCoreAsync(string source, string target)
    {
        var directory = Path.GetDirectoryName(source) ?? "";
        var caseOnly = !string.Equals(source, target, StringComparison.Ordinal)
                       && string.Equals(source, target, StringComparison.OrdinalIgnoreCase);

        // A case-insensitive folder answers to both spellings with the same entry, so the target of
        // a case-only rename only "exists" because it is the source. A case-sensitive folder keeps
        // the two names apart, and a real second entry there is still a conflict.
        var looseCase = caseOnly && OperatingSystem.IsWindows()
                                 && !Try.Run(() => CaseFolders.Query(directory)).GetOrElse(_ => false);

        if (!looseCase && (File.Exists(target) || Directory.Exists(target)))
            return new(false, ParentsOf([source]), Localization.Get("an_entry_with_that_name_already_exists"));

        var result = await Task.Run(() =>
        {
            try
            {
                var isDirectory = Directory.Exists(source);

                if (!isDirectory && !File.Exists(source))
                    return (Ok: false, Denied: false, Error: Localization.Get("the_entry_is_no_longer_there"));

                if (looseCase)
                    MoveChangingCase(source, target, directory, isDirectory);
                else if (isDirectory)
                    Directory.Move(source, target);
                else
                    File.Move(source, target);

                return (Ok: true, Denied: false, Error: (string?)null);
            }
            catch (Exception ex)
            {
                return (Ok: false,
                    Denied: OperatingSystem.IsWindows() && Access.IsAccessDenied(ex),
                    Error: (string?)ex.Message);
            }
        });

        if (result.Ok)
            return await RenamedAsync(directory, source, target);

        // An elevated copy of the app renames the entry after the user consents.
        if (result.Denied && !ElevatedOperation.IsHelper)
        {
            var elevated = await ElevatedOperation.RenameAsync(source, Path.GetFileName(target));
            if (elevated.Ok && (File.Exists(target) || Directory.Exists(target)))
                return await RenamedAsync(directory, source, target);
        }

        Log.Warning("Could not rename {Path}: {Error}", source, result.Error);
        return new FileHistory.Step(false, ParentsOf([source]), result.Error);
    }

    /// <summary>
    ///     The index follows the entry to its new name, or what the folder remembered about it (its
    ///     size, its tags, its rating) would stay behind under a name nothing lists any more.
    /// </summary>
    private static async Task<FileHistory.Step> RenamedAsync(string directory, string source, string target)
    {
        await DirectoryIndex.RenameAsync(directory, Path.GetFileName(source), Path.GetFileName(target));
        return new(true, ParentsOf([source]));
    }

    /// <summary>
    ///     Renames an entry to a name that only differs by case. Most Windows file systems accept the
    ///     move as it is; one that refuses the other spelling is handled through a temporary name in
    ///     the same folder, which keeps the entry, its attributes and its contents.
    /// </summary>
    private static void MoveChangingCase(string source, string target, string directory, bool isDirectory)
    {
        try
        {
            if (isDirectory)
                Directory.Move(source, target);
            else
                File.Move(source, target);
        }
        catch (IOException)
        {
            var temporary = Path.Combine(directory, $".yafm-rename-{Guid.NewGuid():N}");

            if (isDirectory)
                Directory.Move(source, temporary);
            else
                File.Move(source, temporary);

            try
            {
                if (isDirectory)
                    Directory.Move(temporary, target);
                else
                    File.Move(temporary, target);
            }
            catch
            {
                // Put the old name back rather than leaving the entry under a hidden temporary name.
                Try.Run(() =>
                {
                    if (isDirectory)
                        Directory.Move(temporary, source);
                    else
                        File.Move(temporary, source);
                });

                throw;
            }
        }
    }

    /// <summary>Creates the next free "New folder" name in a directory.</summary>
    public static async Task<PathOperationPayload> NewFolderAsync(string directory, bool caseSensitive = false)
    {
        if (!Directory.Exists(directory))
            return new(false, null, Localization.Get("the_folder_is_no_longer_there"));

        var path = UniqueName(directory, "New folder", "");

        try
        {
            Directory.CreateDirectory(path);
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                             && Access.IsAccessDenied(ex))
        {
            // An elevated copy of the app creates the folder after the user consents.
            var elevated = await ElevatedOperation.NewFolderAsync(directory, caseSensitive);
            if (!elevated.Ok || elevated.Path is not { Length: > 0 } created)
            {
                Log.Warning(ex, "Could not create a folder in {Directory}", directory);
                return new(false, null, elevated.Error ?? ex.Message);
            }

            path = created;
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not create a folder in {Directory}", directory);
            return new(false, null, ex.Message);
        }

        // Windows only turns the flag on while the folder is still empty.
        if (caseSensitive)
            CaseFolders.MarkNew(path);

        FileHistory.Instance.Record("New folder",
            paths: [path],
            undo: () => DeleteEmptyFolderAsync(path),
            redo: () => CreateFolderAsync(path));

        return new(true, path, null);
    }

    /// <summary>Creates the next free "New file.txt" name in a directory.</summary>
    public static async Task<PathOperationPayload> NewFileAsync(string directory, string? extension = null)
    {
        if (!Directory.Exists(directory))
            return new(false, null, Localization.Get("the_folder_is_no_longer_there"));

        var suffix = NormalizeExtension(extension);
        var path = UniqueName(directory, "New file", suffix);

        try
        {
            await File.WriteAllTextAsync(path, "");
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                             && Access.IsAccessDenied(ex))
        {
            var elevated = await ElevatedOperation.NewFileAsync(directory, extension);
            if (!elevated.Ok || elevated.Path is not { Length: > 0 } created)
            {
                Log.Warning(ex, "Could not create a file in {Directory}", directory);
                return new(false, null, elevated.Error ?? ex.Message);
            }

            path = created;
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not create a file in {Directory}", directory);
            return new(false, null, ex.Message);
        }

        FileHistory.Instance.Record("New file",
            paths: [path],
            undo: () => DeleteFileAsync(path),
            redo: () => CreateEmptyFileAsync(path));

        return new(true, path, null);
    }

    /// <summary>
    ///     Writes the shortcut Explorer's "Create shortcut" writes: a <c>.lnk</c> beside the entry it
    ///     points at, named "name - Shortcut". A folder can be given when the menu creates it
    ///     somewhere else; without one the shortcut goes next to its target.
    /// </summary>
    public static async Task<PathOperationPayload> NewShortcutAsync(string? target, string? directory = null)
    {
        if (!OperatingSystem.IsWindows())
            return new(false, null, "Shortcuts are only available on Windows.");

        if (string.IsNullOrWhiteSpace(target) || (!File.Exists(target) && !Directory.Exists(target)))
            return new(false, null, Localization.Get("the_source_no_longer_exists"));

        var source = Path.TrimEndingDirectorySeparator(Path.GetFullPath(target));
        var folder = string.IsNullOrWhiteSpace(directory)
            ? Path.GetDirectoryName(source) ?? ""
            : Path.TrimEndingDirectorySeparator(Path.GetFullPath(directory));

        if (!Directory.Exists(folder))
            return new(false, null, Localization.Get("the_folder_is_no_longer_there"));

        var name = Path.GetFileName(source);
        if (name.Length == 0)
            return new(false, null, Localization.Get("the_source_no_longer_exists"));

        // Explorer separates the entry's own name from the suffix, and a second shortcut to the same
        // entry gets the conflict suffix the rest of the app uses.
        var path = UniqueName(folder, $"{name} - {Localization.Get("shortcut")}", ".lnk");

        if (!await WriteShortcutAsync(source, path))
        {
            // A folder the current user cannot write to is handled by an elevated copy, the same way
            // a new folder or a paste there is.
            if (!ElevatedOperation.IsHelper && !Access.CanWriteTo(folder))
            {
                var elevated = await ElevatedOperation.NewShortcutAsync(source, folder);
                if (!elevated.Ok || elevated.Path is not { Length: > 0 } created)
                {
                    Log.Warning("Could not create the shortcut {Path}", path);
                    return new(false, null,
                        elevated.Error ?? Localization.Get("could_not_create_the_shortcut"));
                }

                path = created;
            }
            else
            {
                Log.Warning("Could not create the shortcut {Path}", path);
                return new(false, null, Localization.Get("could_not_create_the_shortcut"));
            }
        }

        FileHistory.Instance.Record("new_shortcut",
            paths: [path],
            undo: () => DeleteFileAsync(path),
            redo: () => CreateShortcutAsync(source, path));

        return new(true, path, null);
    }

    /// <summary>Writes one <c>.lnk</c>; the native shell link writer needs an STA thread.</summary>
    [SupportedOSPlatform("windows")]
    private static async Task<bool> WriteShortcutAsync(string source, string path)
    {
        var workingDirectory = Directory.Exists(source) ? source : Path.GetDirectoryName(source) ?? "";

        try
        {
            return await StaThread.RunAsync(() => PhotinoShortcut.Create(
                path, source, workingDirectory: workingDirectory, description: Path.GetFileName(source)));
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not write the shortcut {Path}", path);
            return false;
        }
    }

    /// <summary>Puts the shortcut back when the history redoes the operation that created it.</summary>
    private static async Task<FileHistory.Step> CreateShortcutAsync(string source, string path)
    {
        if (!OperatingSystem.IsWindows())
            return new(false, ParentsOf([path]), "Shortcuts are only available on Windows.");

        if (!File.Exists(source) && !Directory.Exists(source))
            return new(false, ParentsOf([path]), Localization.Get("the_source_no_longer_exists"));

        var created = await WriteShortcutAsync(source, path);
        return new(created, ParentsOf([path]),
            created ? null : Localization.Get("could_not_create_the_shortcut"));
    }

    /// <summary>A short, safe suffix; anything unusual falls back to <c>.txt</c>.</summary>
    private static string NormalizeExtension(string? extension)
    {
        var value = extension?.Trim() ?? "";

        if (value.Length == 0)
            return ".txt";

        if (!value.StartsWith('.'))
            value = $".{value}";

        return value.Length <= 12 && value[1..].All(char.IsLetterOrDigit)
            ? value.ToLowerInvariant()
            : ".txt";
    }

    /// <summary>Reads the start of a text file for the details pane; binary data is refused.</summary>
    public static async Task<TextPreviewPayload> PreviewTextAsync(string path)
    {
        if (string.IsNullOrWhiteSpace(path) || !File.Exists(path))
            return new(null, false, "The file is no longer there.");

        try
        {
            var info = new FileInfo(path);
            var take = (int)Math.Min(info.Length, MaxTextPreviewBytes);
            var buffer = new byte[take];

            await using (var stream = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite,
                             16 * 1024, FileOptions.Asynchronous | FileOptions.SequentialScan))
            {
                var offset = 0;

                while (offset < buffer.Length)
                {
                    var read = await stream.ReadAsync(buffer.AsMemory(offset, buffer.Length - offset));
                    if (read == 0)
                        break;

                    offset += read;
                }

                if (offset < buffer.Length)
                    Array.Resize(ref buffer, offset);
            }

            var utf16 = buffer.Length >= 2
                        && (buffer[0] == 0xFF && buffer[1] == 0xFE || buffer[0] == 0xFE && buffer[1] == 0xFF);

            if (!utf16 && Array.IndexOf(buffer, (byte)0) >= 0)
                return new(null, false, "This looks like a binary file.");

            var truncated = info.Length > MaxTextPreviewBytes;
            var text = EncodingDetection.DecodeText(buffer, truncated);
            return new(text, truncated, null);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not preview the text of {Path}", path);
            return new(null, false, ex.Message);
        }
    }

    private static async Task<FileHistory.Step> DeleteFileAsync(string path)
    {
        try
        {
            if (!File.Exists(path))
                return new(false, ParentsOf([path]), "The file is no longer there.");

            File.Delete(path);
            return new(true, ParentsOf([path]));
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                             && Access.IsAccessDenied(ex))
        {
            var elevated = await ElevatedOperation.DeleteAsync([path], true);
            return elevated.Ok && !File.Exists(path)
                ? new(true, ParentsOf([path]))
                : new(false, ParentsOf([path]), elevated.Error ?? ex.Message);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not remove the new file {Path}", path);
            return new FileHistory.Step(false, ParentsOf([path]), ex.Message);
        }
    }

    private static async Task<FileHistory.Step> CreateEmptyFileAsync(string path)
    {
        try
        {
            using (File.Create(path))
            {
                // An empty placeholder; the user renames and fills it in.
            }

            return new(true, ParentsOf([path]));
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                             && Access.IsAccessDenied(ex))
        {
            var elevated = await ElevatedOperation.NewFileAtAsync(path);
            return elevated.Ok && File.Exists(path)
                ? new(true, ParentsOf([path]))
                : new(false, ParentsOf([path]), elevated.Error ?? ex.Message);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not recreate the file {Path}", path);
            return new FileHistory.Step(false, ParentsOf([path]), ex.Message);
        }
    }

    private static async Task<FileHistory.Step> DeleteEmptyFolderAsync(string path)
    {
        try
        {
            if (!Directory.Exists(path))
                return new(false, ParentsOf([path]), Localization.Get("the_folder_is_no_longer_there"));

            if (Directory.EnumerateFileSystemEntries(path).Any())
                return new(false, ParentsOf([path]),
                    "The folder is no longer empty, so it was left in place.");

            Directory.Delete(path);
            return new(true, ParentsOf([path]));
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                             && Access.IsAccessDenied(ex))
        {
            var elevated = await ElevatedOperation.DeleteAsync([path], true);
            return elevated.Ok && !Directory.Exists(path)
                ? new(true, ParentsOf([path]))
                : new(false, ParentsOf([path]), elevated.Error ?? ex.Message);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not remove the new folder {Path}", path);
            return new FileHistory.Step(false, ParentsOf([path]), ex.Message);
        }
    }

    private static async Task<FileHistory.Step> CreateFolderAsync(string path)
    {
        try
        {
            Directory.CreateDirectory(path);
            return new(true, ParentsOf([path]));
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                             && Access.IsAccessDenied(ex))
        {
            var elevated = await ElevatedOperation.NewFolderAtAsync(path);
            return elevated.Ok && Directory.Exists(path)
                ? new(true, ParentsOf([path]))
                : new(false, ParentsOf([path]), elevated.Error ?? ex.Message);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not recreate the folder {Path}", path);
            return new FileHistory.Step(false, ParentsOf([path]), ex.Message);
        }
    }

    /// <summary>Packs selected paths using the requested format, level, name and destination.</summary>
    public static async Task<PathOperationPayload> CompressAsync(CompressRequest? request)
    {
        if (request is null)
            return new(false, null, Localization.Get("there_is_nothing_to_compress"));

        var entries = request.Paths.Where(path => File.Exists(path) || Directory.Exists(path)).ToList();
        if (entries.Count == 0)
            return new(false, null, Localization.Get("there_is_nothing_to_compress"));

        if (BusyPaths.FirstConflict(entries) is { } busy)
            return new(false, null, string.Format(Localization.Get("item_is_being_changed"), Path.GetFileName(busy)));

        if (!Directory.Exists(request.Directory))
            return new(false, null, Localization.Get("the_destination_folder_is_no_longer_there"));

        if (request.Format.ToLowerInvariant() is "zip" or "zipx" or "7z")
            return await CompressArchiveAsync(request, entries);

        var (archiveType, compression, extension) = request.Format.ToLowerInvariant() switch
        {
            "zip" => (ArchiveType.Zip, request.Level == 0 ? CompressionType.None : CompressionType.Deflate, ".zip"),
            "7z" => (ArchiveType.SevenZip, CompressionType.LZMA2, ".7z"),
            "tar" => (ArchiveType.Tar, CompressionType.None, ".tar"),
            "tar.gz" => (ArchiveType.Tar, CompressionType.GZip, ".tar.gz"),
            "tar.bz2" => (ArchiveType.Tar, CompressionType.BZip2, ".tar.bz2"),
            _ => (ArchiveType.Zip, (CompressionType?)null, "")
        };

        if (compression is null)
            return new(false, null, Localization.Get("that_archive_format_is_not_supported"));

        var baseName = request.Name.Trim();
        if (baseName.EndsWith(extension, StringComparison.OrdinalIgnoreCase))
            baseName = baseName[..^extension.Length];

        if (baseName.Length == 0 || baseName is "." or ".."
                                 || baseName.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0
                                 || Path.GetFileName(baseName) != baseName)
            return new(false, null, Localization.Get("that_archive_name_is_not_valid"));

        var output = UniquePath(request.Directory, baseName, extension);
        var sources = entries.ToList();

        var compressionLevel = compression.Value is CompressionType.BZip2 or CompressionType.Xz or CompressionType.LZMA2
            ? 0
            : Math.Clamp(request.Level, 0, 9);
        var result = await Task.Run(() => CompressCore(entries, output, archiveType, compression.Value,
            compressionLevel));

        if (!result.Ok || result.Path is not { } archivePath)
            return result;

        var currentPath = archivePath;
        FileHistory.Instance.Record($"Compress {Path.GetFileName(archivePath)}",
            paths: [archivePath],
            undo: () => DeleteFileStepAsync(currentPath),
            redo: async () =>
            {
                var redoPath = UniquePath(request.Directory, baseName, extension);
                var redo = await Task.Run(() => CompressCore(sources, redoPath, archiveType, compression.Value,
                    compressionLevel));
                if (redo.Ok && redo.Path is { } newPath) currentPath = newPath;
                return new(redo.Ok, ParentsOf(sources), redo.Error);
            });

        return result;
    }

    private static bool UsesSevenZipDll(string format, string method, string encryption)
    {
        if (format is not ("zip" or "zipx"))
            return false;

        if (encryption == "zipcrypto")
            return true;

        // zipx has no method of its own: an unchanged choice means LZMA, which only 7-Zip writes.
        return method == "deflate64"
               || method == "lzma"
               || format == "zipx" && method is "" or "default";
    }

    private static uint ZipMethodId(string method) => method switch
    {
        "store" => 0,
        "bzip2" => 2,
        "lzma" => 3,
        "xz" => 4,
        "ppmd" => 5,
        _ => 1
    };

    private static uint ZipEncryptionId(string encryption) => encryption switch
    {
        "aes128" => 2,
        "aes192" => 3,
        "aes256" => 4,
        _ => 0
    };

    private static async Task<PathOperationPayload> CompressArchiveAsync(CompressRequest request,
        List<string> entries, bool recordHistory = true)
    {
        var format = request.Format.ToLowerInvariant();
        var extension = format switch
        {
            "zip" => ".zip",
            "zipx" => ".zipx",
            "7z" => ".7z",
            _ => ""
        };

        if (extension.Length == 0)
            return new(false, null, Localization.Get("that_format_cannot_be_encrypted_or_split"));

        var split = request.SplitSize ?? 0;
        var method = (request.Method ?? "").ToLowerInvariant();

        var baseName = request.Name.Trim();
        if (baseName.EndsWith(extension, StringComparison.OrdinalIgnoreCase))
            baseName = baseName[..^extension.Length];

        if (baseName.Length == 0 || baseName is "." or ".."
                                 || baseName.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0
                                 || Path.GetFileName(baseName) != baseName)
            return new(false, null, Localization.Get("that_archive_name_is_not_valid"));

        var output = UniquePath(request.Directory, baseName, extension);
        var taskId = TaskCenter.Instance.Start("compress",
            string.Format(Localization.Get("compress_named_item"), Path.GetFileName(output)), cancellable: true);
        var cancellationToken = TaskCenter.Instance.TokenFor(taskId);

        try
        {
            // Only the ZIP settings no Rust encoder covers go through 7z.dll: Deflate64, LZMA and
            // the legacy ZipCrypto. Everything else, 7z included, is written here.
            var encryption = (request.Encryption ?? "none").ToLowerInvariant();
            var password = encryption is "none" or "" ? null : request.Password;

            if (UsesSevenZipDll(format, method, encryption))
            {
                SevenZipSharpBase.SetLibraryPath(Archives.SevenZipLibraryPath);

                var files = ArchiveFiles(entries);
                if (files.Count == 0)
                {
                    TaskCenter.Instance.Dismiss(taskId);
                    return new(false, null, Localization.Get("there_is_nothing_to_compress"));
                }

                var compressor = new SevenZipSharpCompressor
                {
                    ArchiveFormat = OutArchiveFormat.Zip,
                    CompressionMethod = MethodOf(format, request.Method),
                    CompressionLevel = LevelOf(request.Level),
                    IncludeEmptyDirectories = true
                };

                // 7z.dll compresses one file at a time and reports each one; declining the event is
                // the only way to stop it, and its partial output is deleted below.
                compressor.FileCompressionStarted += (_, args) =>
                {
                    if (cancellationToken.IsCancellationRequested)
                        args.Cancel = true;
                };

                if (encryption is not ("none" or ""))
                    compressor.ZipEncryptionMethod = encryption switch
                    {
                        "aes128" => ZipEncryptionMethod.Aes128,
                        "aes192" => ZipEncryptionMethod.Aes192,
                        "aes256" => ZipEncryptionMethod.Aes256,
                        _ => ZipEncryptionMethod.ZipCrypto
                    };

                await Task.Run(() => compressor.CompressFileDictionary(files, output, password));
                cancellationToken.ThrowIfCancellationRequested();
            }
            else if (format == "7z")
            {
                await Task.Run(() => RustNative.Compress7z(entries, output, password, cancellationToken),
                    cancellationToken);
            }
            else
            {
                // The parallel writer is the fastest for the plain ZIP setting; everything else,
                // including encryption and very large files, streams through the general writer.
                var quick = method is "" or "default" or "deflate"
                            && request.Level == 5 && split == 0 && password is null;

                RustNative.ZipResult? native = null;

                if (quick)
                    native = Try.Run(() => RustNative.Compress(entries, output, cancellationToken))
                        .OnFailure(ex => Log.Warning(ex, "The native ZIP writer failed; using the streaming writer"))
                        .Match(found => (RustNative.ZipResult?)found, _ => null);

                cancellationToken.ThrowIfCancellationRequested();

                if (native != RustNative.ZipResult.Ok)
                {
                    Try.Run(() => File.Delete(output));

                    await Task.Run(() => RustNative.CompressZip(entries, output, ZipMethodId(method),
                        request.Level, ZipEncryptionId(encryption), password, cancellationToken),
                        cancellationToken);
                }
            }

            // A 7-Zip volume is a plain cut of the finished file: the parts still read back as one
            // archive, and 7z.dll refuses to make a multi-volume ZIP itself.
            cancellationToken.ThrowIfCancellationRequested();

            if (split > 0)
                SplitArchive(output, split);

            cancellationToken.ThrowIfCancellationRequested();
            TaskCenter.Instance.Complete(taskId);
        }
        catch (OperationCanceledException)
        {
            // The half-written archive (and any volumes already cut) must not stay behind.
            DeleteArchiveOutput(output);

            TaskCenter.Instance.Dismiss(taskId);
            return new(false, null, Localization.Get("cancelled"), Cancelled: true);
        }
        catch (Exception) when (cancellationToken.IsCancellationRequested)
        {
            // 7z.dll answers a declined file with its own exception instead of a cancellation.
            DeleteArchiveOutput(output);
            TaskCenter.Instance.Dismiss(taskId);
            return new(false, null, Localization.Get("cancelled"), Cancelled: true);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not create {Archive}", output);
            DeleteArchiveOutput(output);
            TaskCenter.Instance.Fail(taskId, ex.Message);
            return new(false, null, ex.Message);
        }

        if (recordHistory)
            FileHistory.Instance.Record($"Compress {Path.GetFileName(output)}",
                paths: [output],
                undo: () => DeleteFileStepAsync(output),
                redo: async () =>
                {
                    var redoPath = UniquePath(request.Directory, baseName, extension);
                    var redo = await CompressArchiveAsync(
                        request with
                        {
                            Name = Path.GetFileNameWithoutExtension(redoPath)
                        }, entries, false);
                    if (redo.Ok && redo.Path is { } newPath) output = newPath;
                    return new(redo.Ok, ParentsOf(entries), redo.Error);
                });

        // A split 7z has no base file; the first volume is the one the user opens.
        var resultPath = split > 0 && !File.Exists(output) && File.Exists(output + ".001")
            ? output + ".001"
            : output;

        return new(true, resultPath, null);
    }

    private static Dictionary<string, string> ArchiveFiles(IReadOnlyList<string> entries)
    {
        var files = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

        foreach (var entry in entries)
        {
            if (File.Exists(entry))
            {
                files[Path.GetFileName(entry)] = entry;
                continue;
            }

            if (!Directory.Exists(entry))
                continue;

            var root = entry.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            var baseName = Path.GetFileName(root);

            // The same rules every other tree walk uses: an unreadable folder is skipped, and a
            // junction cannot send the walk in a circle or count its target twice.
            var options = new EnumerationOptions
            {
                IgnoreInaccessible = true,
                RecurseSubdirectories = true,
                AttributesToSkip = FileAttributes.ReparsePoint
            };

            foreach (var file in Directory.EnumerateFiles(root, "*", options))
            {
                var relative = Path.GetRelativePath(root, file).Replace('\\', '/');
                files[$"{baseName}/{relative}"] = file;
            }
        }

        return files;
    }

    private static CompressionMethod MethodOf(string format, string? method)
    {
        var wanted = (method ?? "").ToLowerInvariant();

        if (wanted == "store") return CompressionMethod.Copy;
        if (wanted == "bzip2") return CompressionMethod.BZip2;
        if (wanted == "lzma") return CompressionMethod.Lzma;
        if (wanted == "ppmd") return CompressionMethod.Ppmd;
        if (wanted == "deflate64") return CompressionMethod.Deflate64;
        if (wanted == "lzma2") return CompressionMethod.Lzma2;

        return format == "7z"
            ? CompressionMethod.Lzma2
            : format == "zipx"
                ? CompressionMethod.Lzma
                : CompressionMethod.Deflate;
    }

    private static CompressionLevel LevelOf(int level) => level switch
    {
        0 => CompressionLevel.None,
        <= 1 => CompressionLevel.Fast,
        <= 5 => CompressionLevel.Normal,
        <= 7 => CompressionLevel.High,
        _ => CompressionLevel.Ultra
    };

    /// <summary>
    ///     Cuts a finished archive into numbered parts, the way 7-Zip's split archives are made: each
    ///     part is a slice of one byte stream, so the first volume opens as the whole archive.
    /// </summary>
    private static void SplitArchive(string path, long limit)
    {
        var buffer = new byte[1024 * 1024];
        var part = 1;
        long written = 0;

        using var input = File.OpenRead(path);

        while (written < input.Length)
        {
            using var output = File.Create($"{path}.{part++:000}");

            for (var remaining = limit; remaining > 0;)
            {
                var read = input.Read(buffer, 0, (int)Math.Min(buffer.Length, remaining));
                if (read == 0)
                    break;

                output.Write(buffer, 0, read);
                remaining -= read;
                written += read;
            }
        }

        File.Delete(path);
    }

    /// <summary>
    ///     Removes an archive that was stopped or failed, together with the numbered volumes a split
    ///     already wrote beside it. A half-written archive must never look like a finished one.
    /// </summary>
    private static void DeleteArchiveOutput(string output)
    {
        Try.Run(() => File.Delete(output));

        var directory = Path.GetDirectoryName(output);
        var name = Path.GetFileName(output);

        if (directory is not { Length: > 0 } || name.Length == 0)
            return;

        foreach (var file in Try.Run(() => Directory.EnumerateFiles(directory, $"{name}.*").ToList())
                     .GetOrElse(_ => []))
        {
            var suffix = Path.GetExtension(file);

            if (suffix.Length == 4 && suffix[1..].All(char.IsDigit))
                Try.Run(() => File.Delete(file));
        }
    }

    private static PathOperationPayload CompressCore(IReadOnlyList<string> paths, string output,
        ArchiveType archiveType, CompressionType compression, int level)
    {
        var taskId = TaskCenter.Instance.Start("compress",
            string.Format(Localization.Get("compress_named_item"), Path.GetFileName(output)),
            cancellable: true);
        var cancellationToken = TaskCenter.Instance.TokenFor(taskId);

        try
        {
            // The native walk counts the tree across every core; the LINQ pass over the same tree was
            // serial and had to be repeated by the writer.
            var total = (int)Math.Min(RustNative.CountFiles([.. paths], cancellationToken), int.MaxValue);
            TaskCenter.Instance.UpdateTotal(taskId, total, 0);

            var options = new WriterOptions(compression, level)
            {
                ArchiveEncoding = new ArchiveEncoding
                {
                    Default = Encoding.UTF8,
                    Forced = Encoding.UTF8
                }
            };
            using var writer = WriterFactory.OpenWriter(output, archiveType, options);
            var done = 0;

            foreach (var path in paths)
            {
                var name = Directory.Exists(path) ? new DirectoryInfo(path).Name : Path.GetFileName(path);
                WriteArchivePath(writer, path, name, ref done, total, taskId, cancellationToken);
            }

            TaskCenter.Instance.Complete(taskId);
            return new(true, output, null);
        }
        catch (OperationCanceledException)
        {
            // A stopped archive must not be left looking finished.
            Try.Run(() => File.Delete(output));
            TaskCenter.Instance.Dismiss(taskId);
            return new(false, null, Localization.Get("cancelled"), Cancelled: true);
        }
        catch (Exception) when (cancellationToken.IsCancellationRequested)
        {
            Try.Run(() => File.Delete(output));
            TaskCenter.Instance.Dismiss(taskId);
            return new(false, null, Localization.Get("cancelled"), Cancelled: true);
        }
        catch (Exception ex)
        {
            Try.Run(() => File.Delete(output));
            TaskCenter.Instance.Fail(taskId, ex.Message);
            Log.Warning(ex, "Could not compress {Count} entries", paths.Count);
            return new(false, null, ex.Message);
        }
    }

    private static void WriteArchivePath(IWriter writer, string path, string archiveName,
        ref int done, int total, string taskId, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();

        var attributes = File.GetAttributes(path);
        if ((attributes & FileAttributes.ReparsePoint) != 0)
            return;

        if ((attributes & FileAttributes.Directory) != 0)
        {
            var directory = new DirectoryInfo(path);
            writer.WriteDirectory(archiveName.TrimEnd('/') + "/", directory.LastWriteTime);
            var children = Directory.EnumerateFileSystemEntries(path).ToList();

            foreach (var child in children)
                WriteArchivePath(writer, child, $"{archiveName.TrimEnd('/')}/{Path.GetFileName(child)}",
                    ref done, total, taskId, cancellationToken);

            return;
        }

        var info = new FileInfo(path);
        using var stream = File.OpenRead(path);
        writer.Write(archiveName.Replace('\\', '/'), stream, info.LastWriteTime);
        TaskCenter.Instance.Progress(taskId, ++done, 0);
    }

    private static Task<FileHistory.Step> DeleteFileStepAsync(string path) =>
        Task.Run(() =>
        {
            try
            {
                if (!File.Exists(path))
                    return new(false, ParentsOf([path]), "The file is no longer there.");

                File.Delete(path);
                return new(true, ParentsOf([path]));
            }
            catch (Exception ex)
            {
                Log.Warning(ex, "Could not remove {Path}", path);
                return new FileHistory.Step(false, ParentsOf([path]), ex.Message);
            }
        });

    private static string UniquePath(string directory, string baseName, string extension) =>
        UniqueName(directory, baseName, extension);

    /// <summary>The first free "name", "name (1)" ... in a folder; a GUID fallback avoids an endless loop.</summary>
    private static string UniqueName(string directory, string baseName, string extension)
    {
        var style = ConflictNames.CurrentStyle();

        for (var copy = 0; copy < 1000; copy++)
        {
            var name = copy == 0
                ? $"{baseName}{extension}"
                : $"{ConflictNames.Suffix(baseName, copy, style)}{extension}";
            var path = Path.Combine(directory, name);

            if (!File.Exists(path) && !Directory.Exists(path))
                return path;
        }

        return Path.Combine(directory, $"{baseName} {Guid.NewGuid():N}{extension}");
    }

    /// <summary>Opens the shell's properties sheet for the selected entries.</summary>
    public static Task ShowPropertiesAsync(IReadOnlyList<string> paths) =>
        Task.Run(() =>
        {
            if (!OperatingSystem.IsWindows() || paths.Count == 0)
                return;

            ShowWindowsProperties(paths[0]);
        });

    /// <summary>
    ///     The window's properties action. Windows can open its own sheet (either because the user
    ///     asked for that, or because the dialog's button did); everything else answers with the
    ///     details the app's own dialog draws.
    /// </summary>
    public static async Task<PropertiesPayload> PropertiesAsync(IReadOnlyList<string> paths)
    {
        if (paths.Count == 0)
            return new(false, [], OperatingSystem.IsWindows());

        if (OperatingSystem.IsWindows() && SettingsService.Instance.Current.UsesSystemPropertiesSheet)
        {
            await ShowPropertiesAsync(paths);
            return new(true);
        }

        return new(false, await PropertyInfosAsync(paths), OperatingSystem.IsWindows());
    }

    /// <summary>Reads the details without any chance of opening the shell sheet.</summary>
    public static Task<List<PathPropertiesInfo>> PropertyInfosAsync(IReadOnlyList<string> paths) =>
        Task.Run(() => paths.Take(64).Select(path => PathProperties.Read(path, IconSource(path))).ToList());

    /// <summary>The icon override stored in the parent's index, if this entry has one.</summary>
    private static string? IconSource(string path)
    {
        var parent = Path.GetDirectoryName(path);

        if (parent is not { Length: > 0 } || !Directory.Exists(parent))
            return null;

        return DirectoryIndex.IconsAsync(parent).GetAwaiter().GetResult()
            .GetValueOrDefault(Path.GetFileName(path));
    }

    /// <summary>Applies the flags the properties page lets the user change.</summary>
    public static Task<PropertiesEditResult> ApplyPropertiesAsync(PropertiesEditRequest? request) =>
        Task.Run(() =>
        {
            if (request is not { Path.Length: > 0 })
                return new PropertiesEditResult(false, "No path was given.", null);

            var path = request.Path;
            if (!File.Exists(path) && !Directory.Exists(path))
                return new PropertiesEditResult(false, Localization.Get("the_path_no_longer_exists"), null);

            try
            {
                if (OperatingSystem.IsWindows())
                {
                    var attributes = File.GetAttributes(path);
                    var updated = attributes;

                    if (request.ReadOnly is { } readOnly)
                        updated = readOnly ? updated | FileAttributes.ReadOnly : updated & ~FileAttributes.ReadOnly;
                    if (request.Hidden is { } hidden)
                        updated = hidden ? updated | FileAttributes.Hidden : updated & ~FileAttributes.Hidden;
                    if (request.Archive is { } archive)
                        updated = archive ? updated | FileAttributes.Archive : updated & ~FileAttributes.Archive;

                    if (updated != attributes)
                        File.SetAttributes(path, updated);
                }
                else if (request.UnixMode is { } mode)
                {
                    File.SetUnixFileMode(path, (UnixFileMode)mode);

                    if (request.Recursive && Directory.Exists(path))
                        ApplyModeToTree(path, mode);
                }
            }
            catch (Exception exception)
            {
                Log.Warning(exception, "Could not change the properties of {Path}", path);
                return new PropertiesEditResult(false, exception.Message, null);
            }

            return new PropertiesEditResult(true, null, PathProperties.Read(path, IconSource(path)));
        });

    /// <summary>Applies one unix mode to every entry below a folder, skipping links.</summary>
    [UnsupportedOSPlatform("windows")]
    private static void ApplyModeToTree(string directory, int mode)
    {
        var options = new EnumerationOptions
        {
            IgnoreInaccessible = true,
            AttributesToSkip = FileAttributes.None,
            RecurseSubdirectories = true
        };

        foreach (var entry in new DirectoryInfo(directory).EnumerateFileSystemInfos("*", options))
        {
            if ((entry.Attributes & FileAttributes.ReparsePoint) != 0)
                continue;

            Try.Run(() => File.SetUnixFileMode(entry.FullName, (UnixFileMode)mode))
                .OnFailure(exception => Log.Debug(exception, "Could not set the mode of {Path}", entry.FullName));
        }
    }

    [SupportedOSPlatform("windows")]
    private static void ShowWindowsProperties(string path)    {
        // SHObjectProperties is the shell's own entry point and does not depend on a registered
        // "properties" verb, which Process.Start needs and which several file types lack.
        var shown = Try.Run(() => StaThread.RunAsync(() =>
                SHObjectProperties(WindowManager.Instance.WindowHandle, ShopFilepath, path, null))
            .GetAwaiter().GetResult()).GetOrElse(_ => false);

        if (shown)
            return;

        Try.Run(() => Process.Start(new ProcessStartInfo(path)
        {
            UseShellExecute = true,
            Verb = "properties"
        })?.Dispose()).OnFailure(ex => Log.Warning(ex, "Could not show properties for {Path}", path));
    }

    [LibraryImport("shell32.dll", StringMarshalling = StringMarshalling.Utf16)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool SHObjectProperties(IntPtr window, uint objectType, string objectName,
        string? propertyPage);

    /// <summary>Opens Windows' "How do you want to open this file?" dialog.</summary>
    public static Task OpenWithAsync(string path) =>
        Task.Run(() =>
        {
            if (!OperatingSystem.IsWindows() || !File.Exists(path))
                return;

            // The path must be its own argument. Passing one quoted command line to rundll32 makes
            // OpenWith.exe receive the quotes as part of the file name, and Windows shows nothing.
            var startInfo = new ProcessStartInfo("rundll32.exe")
            {
                UseShellExecute = false
            };

            startInfo.ArgumentList.Add("shell32.dll,OpenAs_RunDLL");
            startInfo.ArgumentList.Add(path);

            Try.Run(() => Process.StartAndForget(startInfo))
                .OnFailure(ex => Log.Warning(ex, "Could not open {Path} with another app", path));
        });

    /// <summary>Opens a terminal in a folder, with the platform's own terminal.</summary>
    public static Task OpenTerminalAsync(string directory) =>
        Task.Run(() =>
        {
            if (!Directory.Exists(directory))
                return;

            if (OperatingSystem.IsLinux())
            {
                // xdg-terminal-exec is the freedesktop way; the common terminals cover the desktop
                // images that have not adopted it yet.
                if (TryStartTerminal("xdg-terminal-exec", directory))
                    return;

                if (TryStartTerminal("konsole", directory, "--workdir", directory)
                    || TryStartTerminal("gnome-terminal", directory, "--working-directory", directory)
                    || TryStartTerminal("x-terminal-emulator", directory)
                    || TryStartTerminal("xterm", directory))
                    return;

                Log.Warning("No terminal application could be started in {Directory}", directory);
                return;
            }

            if (!OperatingSystem.IsWindows())
                return;

            // A terminal outlives the click, so only the handle this process started is released.
            var started = Try.Run(() => Process.Start(new ProcessStartInfo("wt.exe")
            {
                UseShellExecute = false,
                ArgumentList =
                {
                    "-d",
                    directory
                }
            })?.Dispose()).IsSuccess;

            if (started)
                return;

            var quoted = directory.Replace("'", "''");

            Try.Run(() => Process.Start(new ProcessStartInfo("powershell.exe",
                $"-NoExit -Command Set-Location -LiteralPath '{quoted}'")
            {
                UseShellExecute = false
            })?.Dispose()).OnFailure(ex => Log.Warning(ex, "Could not open a terminal in {Directory}", directory));
        });

    /// <summary>Starts a terminal with the folder as its working directory; false when it is missing.</summary>
    private static bool TryStartTerminal(string program, string directory, params string[] arguments) =>
        Try.Run(() =>
        {
            var info = new ProcessStartInfo(program)
            {
                UseShellExecute = false,
                WorkingDirectory = directory
            };

            foreach (var argument in arguments)
                info.ArgumentList.Add(argument);

            Process.StartAndForget(info);
            return true;
        }).GetOrElse(_ => false);

    /// <summary>Reveals a path in Explorer, or opens its folder elsewhere.</summary>
    public static Task ShowInExplorerAsync(string path) =>
        Task.Run(() =>
        {
            if (OperatingSystem.IsWindows())
            {
                // Explorer parses this command line itself, so the quoted path travels as one string.
                Try.Run(() => Process.Start(new ProcessStartInfo("explorer.exe", $"/select,\"{path}\"")
                {
                    UseShellExecute = false
                })?.Dispose()).OnFailure(ex => Log.Warning(ex, "Could not reveal {Path}", path));
                return;
            }

            var directory = Directory.Exists(path) ? path : Path.GetDirectoryName(path);

            if (OperatingSystem.IsLinux() && directory is not null)
                Try.Run(() => Process.StartAndForget("xdg-open", [directory]))
                    .OnFailure(ex => Log.Warning(ex, "Could not open {Directory}", directory));
        });
}