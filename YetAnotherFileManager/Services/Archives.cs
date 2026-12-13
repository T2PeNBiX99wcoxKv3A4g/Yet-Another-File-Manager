using System.Collections.Concurrent;
using System.IO.Compression;
using System.Text;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using SharpCompress.Archives;
using SharpCompress.Common;
using SharpCompress.Compressors.BZip2;
using SharpCompress.Compressors.Xz;
using SharpCompress.Readers;
using SharpCompress.Writers.Tar;
using Serilog;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;
using ZstdSharp;
using CompressionMode = SharpCompress.Compressors.CompressionMode;
using GZipStream = SharpCompress.Compressors.Deflate.GZipStream;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Reads archive files as if they were folders. A path such as <c>C:\show.zip\text\a.txt</c>
///     is split at the first segment that is a real archive file, so the rest of the application can
///     keep using ordinary, textual paths.
/// </summary>
internal static class Archives
{
    private static readonly string[] Extensions = ArchiveFormats.Extensions;

    /// <summary>Files the user asked to try as archives even though their extension says otherwise.</summary>
    private static readonly ConcurrentDictionary<string, byte> ForcedArchives =
        new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Remembers a file the user chose "open as archive" for, for this session.</summary>
    public static bool Force(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return false;

        var full = Try.Run(() => Path.GetFullPath(path)).GetOrNull();

        if (full is null || !File.Exists(full))
            return false;

        ForcedArchives[full] = 0;
        return true;
    }

    private static bool IsForced(string path) =>
        Try.Run(() => ForcedArchives.ContainsKey(Path.GetFullPath(path))).GetOrElse(_ => false);

    private static bool IsForcedLocation(string path) =>
        Try.Run(() =>
        {
            var full = Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar);
            var separator = Path.DirectorySeparatorChar;

            return ForcedArchives.Keys.Any(archive =>
                string.Equals(full, archive, StringComparison.OrdinalIgnoreCase)
                || full.StartsWith(archive + separator, StringComparison.OrdinalIgnoreCase));
        }).GetOrElse(_ => false);

    /// <summary>Whether the path itself names an archive file.</summary>
    public static bool IsArchive(string path) =>
        IsForced(path) || Extensions.Contains(Path.GetExtension(path), StringComparer.OrdinalIgnoreCase);

    /// <summary>
    ///     Formats the managed reader does not understand. 7z.dll reads these through the bundled
    ///     SevenZipExtractor, so the rest of the archive code can treat them as ordinary archives.
    /// </summary>
    private static readonly HashSet<string> SevenZipExtensions =
    [
        with(StringComparer.OrdinalIgnoreCase),
        ".lzh",
        ".lha",
        ".cab",
        ".iso",
        ".wim",
        ".swm",
        ".esd",
        ".chm",
        ".zipx",
        ".udf",
        ".dmg",
        ".vhd",
        ".vmdk",
        ".xar",
        ".z",
        ".lzma",
        ".lzma86",
        ".cpio",
        ".cramfs",
        ".rpm",
        ".deb",
        ".ar",
        ".apm",
        ".nsis",
        ".squashfs",
        ".qcow2",
        ".vdi",
        ".001"
    ];

    /// <summary>
    ///     Legacy code pages tried when the archive does not say how its names are encoded. The order
    ///     matters: a tie keeps the earlier page, and the first page whose names read as clean text of
    ///     one script ends the search. The pages most archives use come first; CP866, the Russian DOS
    ///     page, is where game mods usually land.
    /// </summary>
    private static readonly int[] DetectCodePages =
        [1252, 437, 1250, 1251, 866, 932, 936, 950, 949, 1254, 1253, 1256, 1255, 1257, 874];

    private static readonly ConcurrentDictionary<string, (long Length, long Ticks, int CodePage)>
        Detected = new(StringComparer.OrdinalIgnoreCase);

    private static readonly ConcurrentDictionary<string, int> SelectedCodePages = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConcurrentDictionary<string, Workspace> Workspaces = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConcurrentDictionary<string, string> ExtractedNested = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Temporary files extracted for previewing or opening, grouped by their archive.</summary>
    private static readonly ConcurrentDictionary<string, ConcurrentQueue<string>> OpenedEntries =
        new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Each nested archive extracted to temp, mapped back to the archive the user opened.</summary>
    private static readonly ConcurrentDictionary<string, string> NestedOwners = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Where everything an archive needed staged goes; the engine's joined sets land here too.</summary>
    internal static readonly string TempRoot = Path.Combine(Path.GetTempPath(), "YetAnotherFileManager", "Archives");

    /// <summary>The native 7z.dll the package copies beside the executable.</summary>
    private static readonly Lazy<string> SevenZipLibrary = new(() =>
    {
        var arch = Environment.Is64BitProcess ? "x64" : "x86";
        var besideArch = Path.Combine(AppContext.BaseDirectory, arch, "7z.dll");
        return File.Exists(besideArch) ? besideArch : Path.Combine(AppContext.BaseDirectory, "7z.dll");
    });

    private static readonly ConcurrentDictionary<string, (long Length, long Ticks, bool Encrypted)>
        EncryptionCache = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>
    ///     Larger archives are not opened just to draw a lock. Reading a multi-gigabyte container can
    ///     take seconds on a slow disk, and the answer only matters when the archive is opened anyway.
    /// </summary>
    internal const long MaxEncryptionCheckSize = 512L * 1024 * 1024;

    static Archives()
    {
        Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
        AppDomain.CurrentDomain.ProcessExit += (_, _) => CleanupTemporary();
    }

    internal static string SevenZipLibraryPath => SevenZipLibrary.Value;

    private static bool UseSevenZip(string archivePath) =>
        (IsForced(archivePath) || SevenZipExtensions.Contains(Path.GetExtension(archivePath)))
        && (OperatingSystem.IsWindows() ? File.Exists(SevenZipLibrary.Value) : SevenZipCli.Available);

    /// <summary>
    ///     The encryption answer already cached for an archive, or null when it was never checked.
    ///     The listing already has the size and write time, so asking costs nothing on disk.
    /// </summary>
    public static bool? KnownEncryption(string archivePath, long length, long ticks) =>
        EncryptionCache.TryGetValue(archivePath, out var cached)
        && cached.Length == length
        && cached.Ticks == ticks
            ? cached.Encrypted
            : null;

    /// <summary>
    ///     Whether the archive needs a password. The answer is cached by file size and write time, so
    ///     listing a folder with several archives only pays for opening each one once per change.
    /// </summary>
    public static bool IsEncrypted(string archivePath)
    {
        try
        {
            var info = new FileInfo(archivePath);
            if (!info.Exists)
                return false;

            if (EncryptionCache.TryGetValue(info.FullName, out var cached) &&
                cached.Length == info.Length && cached.Ticks == info.LastWriteTimeUtc.Ticks)
                return cached.Encrypted;

            var encrypted = DetectEncryption(archivePath);
            EncryptionCache[info.FullName] = (info.Length, info.LastWriteTimeUtc.Ticks, encrypted);
            return encrypted;
        }
        catch
        {
            return false;
        }
    }

    private static bool DetectEncryption(string archivePath)
    {
        try
        {
            // The engine's index already says whether a member is protected, so a lock costs one
            // index read instead of a decompression attempt.
            if (ArchiveEngine.IsSupported(archivePath))
            {
                try
                {
                    return ArchiveEngine.List(archivePath).Encrypted;
                }
                catch (ArchiveEngineException fault) when (ArchiveEngine.MayFallBack(archivePath, fault))
                {
                    Log.Debug("The archive engine hands {Path} to the older reader: {Reason}", archivePath,
                        fault.Message);
                }
            }

            if (UseSevenZip(archivePath))
            {
                if (!OperatingSystem.IsWindows())
                    return SevenZipCli.List(archivePath).Any(entry => entry.Encrypted);

                using var sevenZip = ArchiveVolumes.Open(archivePath, SevenZipLibrary.Value);
                return sevenZip.File.Entries.Any(entry => entry.IsEncrypted);
            }

            using var archive = ArchiveFactory.OpenArchive(archivePath, new());
            return archive.IsEncrypted || archive.Entries.Any(entry => entry.IsEncrypted);
        }
        catch (Exception ex) when (ex is CryptographicException ||
                                   ex.Message.Contains("password", StringComparison.OrdinalIgnoreCase) ||
                                   ex.Message.Contains("encrypt", StringComparison.OrdinalIgnoreCase))
        {
            // An archive that will not even open without a password is definitely encrypted.
            return true;
        }
        catch
        {
            return false;
        }
    }

    /// <summary>Whether any segment of the path is an archive file.</summary>
    public static bool IsArchiveLocation(string path) =>
        IsForcedLocation(path) || Extensions.Any(extension => path.Contains($"{extension}{Path.DirectorySeparatorChar}",
            StringComparison.OrdinalIgnoreCase)) || IsArchive(path);

    /// <summary>
    ///     Splits <c>archive\inner</c> into the real archive file and the path inside it. Returns
    ///     false for an ordinary filesystem path.
    /// </summary>
    public static bool TrySplit(string path, out string archivePath, out string inner)
    {
        archivePath = "";
        inner = "";

        if (string.IsNullOrWhiteSpace(path))
            return false;

        string full;
        try
        {
            full = Path.GetFullPath(Environment.ExpandEnvironmentVariables(path));
        }
        catch
        {
            return false;
        }

        var root = Path.GetPathRoot(full) ?? "";
        var parts = full[root.Length..].Split(Path.DirectorySeparatorChar, StringSplitOptions.RemoveEmptyEntries);
        var current = root;

        for (var index = 0; index < parts.Length; index++)
        {
            current = Path.Combine(current, parts[index]);

            if (!IsArchive(current) || !File.Exists(current))
                continue;

            archivePath = current;
            inner = string.Join(Path.DirectorySeparatorChar, parts[(index + 1)..]);
            return true;
        }

        return false;
    }

    /// <summary>The virtual path for an entry inside an archive.</summary>
    public static string VirtualPath(string archivePath, string inner, string name)
    {
        var root = inner.Length == 0 ? archivePath : Path.Combine(archivePath, inner);
        return name.Length == 0 ? root : Path.Combine(root, name);
    }

    /// <summary>
    ///     Finds the archive a path belongs to, also accepting a staging path from an active edit
    ///     workspace so a finished edit can be written back without knowing which archive it was.
    /// </summary>
    public static bool TryGetArchivePath(string path, out string archivePath)
    {
        if (TrySplit(path, out archivePath, out _))
            return true;

        var virtualPath = ToVirtualPath(path);
        return !string.Equals(virtualPath, path, StringComparison.OrdinalIgnoreCase)
               && TrySplit(virtualPath, out archivePath, out _);
    }

    /// <summary>
    ///     Walks archive entries that are themselves archives. A zip inside a zip is extracted to a
    ///     private temp file first, so the path stays virtual for the interface while the reader gets
    ///     a real archive file to open.
    /// </summary>
    private static (string ArchivePath, string Inner) ResolveNested(
        string archivePath, string inner, int codePage, string? password)
    {
        var remaining = NormalizeKey(inner);
        var currentArchive = archivePath;
        var currentInner = "";
        var currentCodePage = codePage;

        while (remaining.Length > 0)
        {
            var slash = remaining.IndexOf('/');
            var segment = slash >= 0 ? remaining[..slash] : remaining;
            var rest = slash >= 0 ? remaining[(slash + 1)..] : "";
            var candidate = currentInner.Length == 0 ? segment : $"{currentInner}/{segment}";

            if (IsArchive(segment))
            {
                var key = NestedKey(currentArchive, candidate, currentCodePage);
                var extracted = ExtractedNested.GetOrAdd(key,
                    _ => ExtractNested(currentArchive, candidate, currentCodePage, password) ?? "");

                if (extracted.Length > 0)
                {
                    var extractedFull = Path.GetFullPath(extracted);
                    var currentFull = Path.GetFullPath(currentArchive);
                    NestedOwners[extractedFull] = NestedOwners.TryGetValue(currentFull, out var rootOwner)
                        ? rootOwner
                        : currentFull;
                    currentArchive = extracted;
                    currentInner = "";
                    currentCodePage = 0;
                    remaining = rest;
                    continue;
                }
            }

            currentInner = candidate;
            remaining = rest;
        }

        return (currentArchive, currentInner);
    }

    /// <summary>Extracts a nested archive entry, or returns null when the entry is really a folder.</summary>
    private static string? ExtractNested(string archivePath, string inner, int codePage, string? password)
    {
        var root = Path.Combine(TempRoot, "nested", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        var normalized = NormalizeKey(inner);

        try
        {
            if (ArchiveEngine.IsSupported(archivePath))
            {
                try
                {
                    var opened = ArchiveEngine.ExtractEntry(archivePath, normalized,
                        SafeDestination(root, Path.GetFileName(normalized)), password,
                        EngineCodePage(archivePath, codePage, password));

                    if (opened is not null)
                        return opened;

                    Directory.Delete(root, true);
                    return null;
                }
                catch (ArchiveEngineException fault) when (ArchiveEngine.MayFallBack(archivePath, fault))
                {
                    Log.Debug("The archive engine hands {Path} to the older reader: {Reason}", archivePath,
                        fault.Message);
                }
            }

            if (UseSevenZip(archivePath))
            {
                if (!OperatingSystem.IsWindows())
                {
                    var listed = SevenZipCli.List(archivePath, password, codePage);
                    var found = listed.Any(entry => !entry.IsDirectory
                                                    && string.Equals(NormalizeKey(entry.Key), normalized,
                                                        StringComparison.OrdinalIgnoreCase));

                    if (!found)
                    {
                        Directory.Delete(root, true);
                        return null;
                    }

                    return SevenZipExtractEntry(archivePath, normalized, root, password, codePage);
                }

                using var archive = ArchiveVolumes.Open(archivePath, SevenZipLibrary.Value);
                var entry = archive.File.Entries.FirstOrDefault(candidate =>
                    !candidate.IsFolder
                    && string.Equals(NormalizeKey(candidate.FileName), normalized, StringComparison.OrdinalIgnoreCase));

                if (entry is null)
                {
                    Directory.Delete(root, true);
                    return null;
                }

                return SevenZipExtractEntry(archivePath, normalized, root, password, codePage);
            }

            using var managed = Open(archivePath, ResolveCodePage(archivePath, codePage, password), password);
            var file = managed.Entries.FirstOrDefault(candidate =>
                !candidate.IsDirectory
                && string.Equals(NormalizeKey(candidate.Key), normalized, StringComparison.OrdinalIgnoreCase));

            if (file is null)
            {
                Directory.Delete(root, true);
                return null;
            }

            var destination = SafeDestination(root, Path.GetFileName(normalized));
            using var input = file.OpenEntryStream();
            using var output = File.Create(destination);
            input.CopyTo(output);
            return destination;
        }
        catch
        {
            // The temp folder is harmless if another handle still holds it.
            Try.Run(() => Directory.Delete(root, true));

            throw;
        }
    }

    private static string NestedKey(string archivePath, string inner, int codePage)
    {
        var info = new FileInfo(archivePath);
        return $"{archivePath}|{info.Length}|{info.LastWriteTimeUtc.Ticks}|{codePage}|{inner}";
    }

    private static string NormalizeKey(string? key) =>
        (key ?? "").Replace('\\', '/').Trim('/');

    /// <summary>The listing of one folder inside an archive, shaped like a directory listing.</summary>
    public static FsListPayload List(string archivePath, string inner, int codePage = 0, string? password = null)
    {
        SelectedCodePages[Path.GetFullPath(archivePath)] = codePage;
        var (physicalArchive, physicalInner) = ResolveNested(archivePath, inner, codePage, password);

        // The engine reads the container's own index, which is the same index its extraction walks.
        // Only a format it genuinely cannot read yet falls through to an older reader; anything else
        // it refuses is reported as it is, so a broken engine path is visible instead of hidden.
        if (ArchiveEngine.IsSupported(physicalArchive))
        {
            try
            {
                return EngineList(archivePath, inner, physicalInner,
                    ArchiveEngine.List(physicalArchive, password,
                        EngineCodePage(physicalArchive, codePage, password)));
            }
            catch (ArchiveEngineException fault) when (ArchiveEngine.MayFallBack(physicalArchive, fault))
            {
                Log.Debug("The archive engine hands {Path} to the older reader: {Reason}", physicalArchive,
                    fault.Message);
            }
        }

        if (UseSevenZip(physicalArchive))
            return OperatingSystem.IsWindows()
                ? SevenZipList(archivePath, inner, physicalArchive, physicalInner)
                : SevenZipCliList(archivePath, inner, physicalArchive, physicalInner, codePage, password);

        var prefix = physicalInner.Trim(Path.DirectorySeparatorChar).Replace('\\', '/');
        var folders = new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
        var files = new List<FileEntry>();

        using var archive = Open(physicalArchive, ResolveCodePage(physicalArchive, codePage, password), password);
        var encrypted = archive.IsEncrypted;

        foreach (var entry in archive.Entries)
        {
            encrypted |= entry.IsEncrypted;
            var key = (entry.Key ?? "").Replace('\\', '/').Trim('/');

            // Tar tools commonly prefix every entry with "./"; that is not a traversal.
            while (key.StartsWith("./", StringComparison.Ordinal))
                key = key[2..];

            if (key.Length == 0 || Path.IsPathRooted(key)
                                || key.Split('/').Any(part => part is ".." or "."))
                continue;

            if (prefix.Length > 0)
            {
                if (!key.StartsWith(prefix + "/", StringComparison.OrdinalIgnoreCase))
                    continue;

                key = key[(prefix.Length + 1)..];
            }

            var slash = key.IndexOf('/');
            if (slash >= 0)
            {
                folders.TryAdd(key[..slash], Modified(entry.LastModifiedTime));
                continue;
            }

            if (entry.IsDirectory)
            {
                folders.TryAdd(key, Modified(entry.LastModifiedTime));
                continue;
            }

            files.Add(new(
                key,
                VirtualPath(archivePath, inner, key),
                false,
                entry.Size,
                Modified(entry.LastModifiedTime),
                false,
                false,
                null));
        }

        var entries = folders
            .Select(folder => new FileEntry(
                folder.Key,
                VirtualPath(archivePath, inner, folder.Key),
                true,
                0,
                folder.Value,
                false,
                false,
                null))
            // An archive may hold a zero-byte entry named like a folder it also holds children for;
            // it is that folder, not a second entry with the same name.
            .Concat(files.Where(file => file.Size > 0 || !folders.ContainsKey(file.Name)))
            .OrderByDescending(entry => entry.IsDirectory)
            .ThenBy(entry => entry.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();

        var parentInner = Path.GetDirectoryName(inner) ?? "";

        return new(
            VirtualPath(archivePath, inner, ""),
            inner.Length == 0 ? Path.GetDirectoryName(archivePath) : VirtualPath(archivePath, parentInner, ""),
            entries,
            new(),
            null,
            new(),
            new(),
            [],
            new(),
            encrypted);
    }

    /// <summary>
    ///     Shapes the engine's index into the listing the interface draws, one folder at a time. The
    ///     rules are the ones the managed reader follows: a name that would leave the folder is not
    ///     shown, folders come first, and a zero-byte file entry with a folder's name is that folder.
    /// </summary>
    private static FsListPayload EngineList(string archivePath, string inner, string physicalInner,
        ArchiveListing listing)
    {
        var prefix = physicalInner.Trim(Path.DirectorySeparatorChar).Replace('\\', '/');
        var folders = new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
        var files = new List<FileEntry>();

        foreach (var entry in listing.Entries)
        {
            var key = entry.Name.Replace('\\', '/').Trim('/');

            // Tar tools commonly prefix every entry with "./"; that is not a traversal.
            while (key.StartsWith("./", StringComparison.Ordinal))
                key = key[2..];

            if (key.Length == 0 || Path.IsPathRooted(key)
                                || key.Split('/').Any(part => part is ".." or "."))
                continue;

            if (prefix.Length > 0)
            {
                if (!key.StartsWith(prefix + "/", StringComparison.OrdinalIgnoreCase))
                    continue;

                key = key[(prefix.Length + 1)..];
            }

            var slash = key.IndexOf('/');
            if (slash >= 0)
            {
                folders.TryAdd(key[..slash], entry.Modified ?? 0);
                continue;
            }

            if (entry.IsDirectory)
            {
                folders.TryAdd(key, entry.Modified ?? 0);
                continue;
            }

            files.Add(new(key, VirtualPath(archivePath, inner, key), false, entry.Size, entry.Modified ?? 0,
                false, false, null));
        }

        var entries = folders
            .Select(folder => new FileEntry(folder.Key, VirtualPath(archivePath, inner, folder.Key), true,
                0, folder.Value, false, false, null))
            .Concat(files.Where(file => file.Size > 0 || !folders.ContainsKey(file.Name)))
            .OrderByDescending(entry => entry.IsDirectory)
            .ThenBy(entry => entry.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();

        var parentInner = Path.GetDirectoryName(inner) ?? "";

        return new(
            VirtualPath(archivePath, inner, ""),
            inner.Length == 0
                ? Path.GetDirectoryName(archivePath)
                : VirtualPath(archivePath, parentInner, ""),
            entries, new(), null, new(),
            new(), [], new(), listing.Encrypted);
    }

    /// <summary>
    ///     The page the engine reads the member names with. A page the user chose is used as it is;
    ///     "Auto" is the app's own detection, because a name read with the wrong page is a different
    ///     name to the user. A container the detection cannot read at all keeps the engine's default.
    /// </summary>
    private static int EngineCodePage(string archivePath, int codePage, string? password) =>
        codePage > 0 ? codePage : Try.Run(() => ResolveCodePage(archivePath, codePage, password)).GetOrElse(_ => 0);

    /// <summary>Extracts the whole archive into <paramref name="target" />.</summary>
    public static void Extract(string archivePath, string target, int codePage = 0, string? password = null,
        CancellationToken cancellationToken = default)
    {
        var root = Path.GetFullPath(target).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        Directory.CreateDirectory(root);

        if (ArchiveEngine.IsSupported(archivePath))
        {
            try
            {
                ArchiveEngine.Extract(archivePath, null, root, password,
                    EngineCodePage(archivePath, codePage, password), null, cancellationToken);
                return;
            }
            catch (ArchiveEngineException fault) when (ArchiveEngine.MayFallBack(archivePath, fault))
            {
                Log.Debug("The archive engine hands {Path} to the older reader: {Reason}", archivePath,
                    fault.Message);
            }
        }

        if (UseSevenZip(archivePath))
        {
            if (!OperatingSystem.IsWindows())
            {
                SevenZipCli.Extract(archivePath, root, password, codePage, cancellationToken);
                return;
            }

            cancellationToken.ThrowIfCancellationRequested();

            using var sevenZip = ArchiveVolumes.Open(archivePath, SevenZipLibrary.Value);
            sevenZip.File.Extract(root, true, password);
            return;
        }

        using var archive = Open(archivePath, ResolveCodePage(archivePath, codePage, password), password);
        var folders = FolderEntries(archive.Entries);

        // Only solid archives and 7z can be walked sequentially; a ZIP is read entry by entry.
        if (archive.IsSolid || archive.Type == ArchiveType.SevenZip)
        {
            using var reader = archive.ExtractAllEntries();

            while (reader.MoveToNextEntry())
            {
                cancellationToken.ThrowIfCancellationRequested();
                WriteEntry(root, reader.Entry, reader.OpenEntryStream, folders);
            }

            return;
        }

        foreach (var entry in archive.Entries)
        {
            cancellationToken.ThrowIfCancellationRequested();
            WriteEntry(root, entry, entry.OpenEntryStream, folders);
        }
    }

    /// <summary>
    ///     Whether a failure means the archive wanted a password that was wrong or missing. The
    ///     interface asks for one and sends the extraction again, so this attempt is not reported as
    ///     a finished failure.
    /// </summary>
    public static bool IsPasswordFailure(string? message) =>
        message is { Length: > 0 }
        && (message.Contains("password", StringComparison.OrdinalIgnoreCase)
            || message.Contains("encrypt", StringComparison.OrdinalIgnoreCase)
            || message.Contains("cannot determine compressed stream", StringComparison.OrdinalIgnoreCase)
            || message.Contains("cryptographic", StringComparison.OrdinalIgnoreCase));

    /// <summary>Drops a cached encryption answer, so a moved or replaced archive is checked again.</summary>
    public static void ForgetEncryption(string archivePath) =>
        EncryptionCache.TryRemove(Path.GetFullPath(archivePath), out _);

    /// <summary>
    ///     Every folder path the entries imply, including folders that only exist as the prefix of
    ///     another entry. An archive can also carry a zero-byte file entry with a folder's name
    ///     (<c>gta3.img</c> beside <c>gta3.img/hjphill.txd</c>); 7-Zip and the other tools extract
    ///     that as one folder, so the folder wins over the file of the same name.
    /// </summary>
    private static HashSet<string> FolderEntries(IEnumerable<IEntry> entries)
    {
        var folders = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        foreach (var entry in entries)
        {
            var key = NormalizeKey(entry.Key);
            if (key.Length == 0)
                continue;

            // A directory entry names a folder itself; a file entry names the folders above it.
            if (entry.IsDirectory)
                folders.Add(key);

            for (var slash = key.LastIndexOf('/'); slash > 0; slash = key.LastIndexOf('/'))
            {
                key = key[..slash];

                if (!folders.Add(key))
                    break;
            }
        }

        return folders;
    }

    /// <summary>Extracts one virtual file to a private temporary folder and returns its real path.</summary>
    public static string ExtractEntry(string virtualPath, int codePage = 0, string? password = null)
    {
        if (!TrySplit(virtualPath, out var archivePath, out var inner) || inner.Length == 0)
            throw new FileNotFoundException(Localization.Get("the_path_does_not_name_a_file_inside_an_archive"));

        if (TryGetWorkspacePath(virtualPath, out var edited) && File.Exists(edited))
            return edited;

        var (physicalArchive, physicalInner) = ResolveNested(archivePath, inner, codePage, password);
        var root = Path.Combine(TempRoot, "opened", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);

        try
        {
            var opened = ExtractDirect(physicalArchive, physicalInner, root, codePage, password);
            // Previewing or opening an entry leaves a real file for the shell; remember which
            // archive owns it so closing that archive can remove it again.
            OpenedEntries.GetOrAdd(Path.GetFullPath(archivePath), _ => new()).Enqueue(root);
            return opened;
        }
        catch
        {
            TryDeleteDirectory(root);
            throw;
        }
    }

    private static string ExtractDirect(string archivePath, string inner, string root,
        int codePage, string? password)
    {
        var normalized = inner.Replace('\\', '/').TrimStart('/');
        var destination = SafeDestination(root, Path.GetFileName(normalized));

        if (ArchiveEngine.IsSupported(archivePath))
        {
            try
            {
                return ArchiveEngine.ExtractEntry(archivePath, normalized, destination, password,
                           EngineCodePage(archivePath, codePage, password))
                       ?? throw new FileNotFoundException(
                           Localization.Get("the_file_is_no_longer_in_the_archive"), inner);
            }
            catch (ArchiveEngineException fault) when (ArchiveEngine.MayFallBack(archivePath, fault))
            {
                Log.Debug("The archive engine hands {Path} to the older reader: {Reason}", archivePath,
                    fault.Message);
            }
        }

        if (UseSevenZip(archivePath))
            return SevenZipExtractEntry(archivePath, inner, root, password, codePage);

        var resolved = ResolveCodePage(archivePath, codePage, password);
        using var archive = Open(archivePath, resolved, password);
        var entry = archive.Entries.FirstOrDefault(candidate =>
            string.Equals((candidate.Key ?? "").Replace('\\', '/').TrimStart('/'), normalized,
                StringComparison.OrdinalIgnoreCase));

        if (entry is null || entry.IsDirectory)
            throw new FileNotFoundException(Localization.Get("the_file_is_no_longer_in_the_archive"), inner);

        using (var input = entry.OpenEntryStream())
        using (var output = File.Create(destination))
            input.CopyTo(output);

        return destination;
    }

    /// <summary>Lists through 7z.dll for the formats the managed reader cannot open.</summary>
    private static FsListPayload SevenZipList(string archivePath, string inner,
        string physicalArchive, string physicalInner)
    {
        var prefix = physicalInner.Trim(Path.DirectorySeparatorChar).Replace('\\', '/');
        var folders = new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
        var files = new List<FileEntry>();

        using var archive = ArchiveVolumes.Open(physicalArchive, SevenZipLibrary.Value);
        var encrypted = false;

        foreach (var entry in archive.File.Entries)
        {
            encrypted |= entry.IsEncrypted;
            var key = (entry.FileName ?? "").Replace('\\', '/').Trim('/');
            if (key.Length == 0)
                continue;

            if (prefix.Length > 0)
            {
                if (!key.StartsWith(prefix + "/", StringComparison.OrdinalIgnoreCase))
                    continue;

                key = key[(prefix.Length + 1)..];
            }

            var slash = key.IndexOf('/');
            if (slash >= 0)
            {
                folders.TryAdd(key[..slash], Modified(entry.LastWriteTime));
                continue;
            }

            if (entry.IsFolder)
            {
                folders.TryAdd(key, Modified(entry.LastWriteTime));
                continue;
            }

            files.Add(new(key, VirtualPath(archivePath, inner, key), false, (long)entry.Size,
                Modified(entry.LastWriteTime), false, false, null));
        }

        var entries = folders
            .Select(folder => new FileEntry(folder.Key, VirtualPath(archivePath, inner, folder.Key), true,
                0, folder.Value, false, false, null))
            .Concat(files.Where(file => file.Size > 0 || !folders.ContainsKey(file.Name)))
            .OrderByDescending(entry => entry.IsDirectory)
            .ThenBy(entry => entry.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();

        var parentInner = Path.GetDirectoryName(inner) ?? "";
        return new(
            VirtualPath(archivePath, inner, ""),
            inner.Length == 0
                ? Path.GetDirectoryName(archivePath)
                : VirtualPath(archivePath, parentInner, ""),
            entries, new(), null, new(),
            new(), [], new(), encrypted);
    }

    /// <summary>Lists through the console tool, for the platforms without the native library.</summary>
    private static FsListPayload SevenZipCliList(string archivePath, string inner, string physicalArchive,
        string physicalInner, int codePage, string? password)
    {
        var prefix = physicalInner.Trim(Path.DirectorySeparatorChar).Replace('\\', '/');
        var folders = new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
        var files = new List<FileEntry>();
        var encrypted = false;

        foreach (var entry in SevenZipCli.List(physicalArchive, password, codePage))
        {
            encrypted |= entry.Encrypted;
            var key = entry.Key.Replace('\\', '/').Trim('/');
            if (key.Length == 0)
                continue;

            if (prefix.Length > 0)
            {
                if (!key.StartsWith(prefix + "/", StringComparison.OrdinalIgnoreCase))
                    continue;

                key = key[(prefix.Length + 1)..];
            }

            var slash = key.IndexOf('/');
            if (slash >= 0)
            {
                folders.TryAdd(key[..slash], Modified(entry.Modified));
                continue;
            }

            if (entry.IsDirectory)
            {
                folders.TryAdd(key, Modified(entry.Modified));
                continue;
            }

            files.Add(new(key, VirtualPath(archivePath, inner, key), false, entry.Size,
                Modified(entry.Modified), false, false, null));
        }

        var entries = folders
            .Select(folder => new FileEntry(folder.Key, VirtualPath(archivePath, inner, folder.Key), true,
                0, folder.Value, false, false, null))
            .Concat(files.Where(file => file.Size > 0 || !folders.ContainsKey(file.Name)))
            .OrderByDescending(entry => entry.IsDirectory)
            .ThenBy(entry => entry.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();

        var parentInner = Path.GetDirectoryName(inner) ?? "";
        return new(
            VirtualPath(archivePath, inner, ""),
            inner.Length == 0
                ? Path.GetDirectoryName(archivePath)
                : VirtualPath(archivePath, parentInner, ""),
            entries, new(), null, new(),
            new(), [], new(), encrypted);
    }

    /// <summary>Extracts one entry through 7z.dll, or through the console tool off Windows.</summary>
    private static string SevenZipExtractEntry(string archivePath, string inner, string root, string? password,
        int codePage = 0)
    {
        var normalized = inner.Replace('\\', '/').TrimStart('/');
        var destination = SafeDestination(root, Path.GetFileName(normalized));

        if (!OperatingSystem.IsWindows())
        {
            SevenZipCli.ExtractEntry(archivePath, normalized, destination, password, codePage);
            return destination;
        }

        using var archive = ArchiveVolumes.Open(archivePath, SevenZipLibrary.Value);

        var entry = archive.File.Entries.FirstOrDefault(candidate =>
            string.Equals((candidate.FileName ?? "").Replace('\\', '/').TrimStart('/'), normalized,
                StringComparison.OrdinalIgnoreCase));

        if (entry is null || entry.IsFolder)
            throw new FileNotFoundException(Localization.Get("the_file_is_no_longer_in_the_archive"), inner);

        if (password is { Length: > 0 })
        {
            using var output = File.Create(destination);
            entry.Extract(output, password);
        }
        else
            entry.Extract(destination, false);

        return destination;
    }

    /// <summary>Maps an archive's virtual directory to a writable temporary workspace.</summary>
    public static async Task<string?> WorkspaceDirectoryAsync(string path, int codePage = 0)
    {
        var directory = await WorkspacePathAsync(path, codePage);
        if (directory is null) return null;
        Directory.CreateDirectory(directory);

        return directory;
    }

    /// <summary>Whether the path names an entry inside an archive rather than the archive file itself.</summary>
    public static bool IsArchiveEntry(string path) =>
        TrySplit(path, out _, out var inner) && inner.Length > 0;

    /// <summary>
    ///     Whether both paths live inside the same archive file. The archive's own root counts, so a
    ///     move from a folder inside an archive to its top level stays a move.
    /// </summary>
    public static bool InSameArchive(string left, string right) =>
        TrySplit(left, out var leftArchive, out var leftInner) && leftInner.Length > 0
        && TrySplit(right, out var rightArchive, out _)
        && string.Equals(Path.GetFullPath(leftArchive), Path.GetFullPath(rightArchive),
            StringComparison.OrdinalIgnoreCase);

    /// <summary>
    ///     Extracts entries that live inside an archive into one private folder and returns their real
    ///     paths. The clipboard and other programs need files they can open, and taking something out
    ///     of an archive never changes the archive itself. Folders are copied with everything below
    ///     them; the copies last for the session.
    /// </summary>
    public static async Task<List<string>> MaterializeAsync(IReadOnlyList<string> virtualPaths,
        int codePage = 0, string? password = null)
    {
        var materialized = new List<string>();
        var root = Path.Combine(TempRoot, "copied", Guid.NewGuid().ToString("N"));

        foreach (var virtualPath in virtualPaths.Distinct(StringComparer.OrdinalIgnoreCase))
        {
            if (!TrySplit(virtualPath, out var archivePath, out var inner) || inner.Length == 0)
                continue;

            Directory.CreateDirectory(root);

            try
            {
                var parent = Path.GetDirectoryName(inner) ?? "";
                var name = Path.GetFileName(inner);
                var folder = List(archivePath, parent, codePage, password).Entries
                    .Any(entry => entry.IsDirectory
                                  && string.Equals(entry.Name, name, StringComparison.OrdinalIgnoreCase));

                // One file is read straight out of the archive. A folder needs the staging copy the
                // listing already builds for an edit, and so does a nested archive, which the entry
                // reader would otherwise descend into instead of copying as a file.
                var source = folder || IsArchive(name)
                    ? await WorkspacePathAsync(virtualPath, codePage)
                    : ExtractEntry(virtualPath, codePage, password);

                if (source is null)
                    continue;

                if (await FileTransfer.CopyQuietAsync(source, root) is { } copied)
                    materialized.Add(copied);
            }
            catch (Exception ex)
            {
                Log.Debug(ex, "Could not extract {Path} for the clipboard", virtualPath);
            }
        }

        if (materialized.Count == 0)
            TryDeleteDirectory(root);

        return materialized;
    }

    /// <summary>Maps a virtual path to its staging copy, creating the copy on the first mutation.</summary>
    public static async Task<string?> WorkspacePathAsync(string path, int codePage = 0)
    {
        if (!TrySplit(path, out var archivePath, out var inner))
            return null;

        var workspace = await EnsureWorkspaceAsync(archivePath, codePage);
        return WorkspacePath(workspace, inner);
    }

    /// <summary>Maps a virtual entry to an existing workspace path, without creating a workspace.</summary>
    public static bool TryGetWorkspacePath(string path, out string physical)
    {
        physical = "";
        if (!TrySplit(path, out var archivePath, out var inner)
            || !Workspaces.TryGetValue(Path.GetFullPath(archivePath), out var workspace))
            return false;

        physical = WorkspacePath(workspace, inner);
        return true;
    }

    /// <summary>Whether a ZIP has a staged working copy waiting to be applied.</summary>
    public static bool HasWorkspace(string path) =>
        TrySplit(path, out var archivePath, out _)
        && Workspaces.ContainsKey(Path.GetFullPath(archivePath));

    /// <summary>Maps any physical workspace path back to its user-facing archive path.</summary>
    public static string ToVirtualPath(string path)
    {
        var full = Path.GetFullPath(path);
        foreach (var (archive, workspace) in Workspaces)
        {
            if (full.Equals(workspace.Root, StringComparison.OrdinalIgnoreCase))
                return archive;

            var prefix = workspace.Root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
            if (!full.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                continue;

            var relative = Path.GetRelativePath(workspace.Root, full);
            return relative == "." ? archive : Path.Combine(archive, relative);
        }

        return path;
    }

    /// <summary>Lists a folder from an edit workspace while keeping all returned paths virtual.</summary>
    public static bool TryListWorkspace(string path, out FsListPayload listing)
    {
        listing = null!;
        if (!TryGetWorkspacePath(path, out var directory) || !Directory.Exists(directory)
                                                          || !TrySplit(path, out var archivePath, out var inner))
            return false;

        var entries = Directory.EnumerateFileSystemEntries(directory)
            .Select(entry =>
            {
                var info = new FileInfo(entry);
                var isDirectory = Directory.Exists(entry);
                var name = Path.GetFileName(entry);
                return new FileEntry(name, Path.Combine(path, name), isDirectory,
                    isDirectory ? 0 : info.Length,
                    new DateTimeOffset(info.LastWriteTime).ToUnixTimeMilliseconds(),
                    false, false, null);
            })
            .OrderByDescending(entry => entry.IsDirectory)
            .ThenBy(entry => entry.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();

        var parentInner = Path.GetDirectoryName(inner) ?? "";
        listing = new(path, inner.Length == 0
                ? Path.GetDirectoryName(archivePath)
                : VirtualPath(archivePath, parentInner, ""),
            entries, new(), null, new(),
            new(), [], new(), IsEncrypted(archivePath));
        return true;
    }

    /// <summary>Rebuilds a staged ZIP into a sibling file and swaps it over the original.</summary>
    public static bool ApplyChanges(string path, out string? error)
    {
        error = null;
        if (!TrySplit(path, out var archivePath, out _)
            || !string.Equals(Path.GetExtension(archivePath), ".zip", StringComparison.OrdinalIgnoreCase))
        {
            error = Localization.Get("applying_edits_is_currently_supported_for_zip_archives");
            return false;
        }

        if (!Workspaces.TryGetValue(Path.GetFullPath(archivePath), out var workspace))
            return true;

        lock (workspace.Gate)
        {
            var output = Path.Combine(Path.GetDirectoryName(archivePath)!,
                $".{Path.GetFileName(archivePath)}.{Guid.NewGuid():N}.tmp");

            try
            {
                ZipFile.CreateFromDirectory(workspace.Root, output, CompressionLevel.Optimal, false, Encoding.UTF8);
                File.Move(output, archivePath, true);
                Workspaces.TryRemove(Path.GetFullPath(archivePath), out _);
                Detected.TryRemove(Path.GetFullPath(archivePath), out _);
                TryDeleteDirectory(workspace.Root);
                return true;
            }
            catch (Exception ex)
            {
                error = ex.Message;
                TryDeleteFile(output);
                return false;
            }
        }
    }

    private static async Task<Workspace> EnsureWorkspaceAsync(string archivePath, int codePage)
    {
        var fullArchive = Path.GetFullPath(archivePath);
        if (Workspaces.TryGetValue(fullArchive, out var existing))
            return existing;

        return await Task.Run(() =>
        {
            lock (Workspaces)
            {
                if (Workspaces.TryGetValue(fullArchive, out var found))
                    return found;

                var root = Path.Combine(TempRoot, "edit", Guid.NewGuid().ToString("N"));
                Directory.CreateDirectory(root);
                try
                {
                    Extract(fullArchive, root, codePage);
                    var workspace = new Workspace(root);
                    Workspaces[fullArchive] = workspace;
                    return workspace;
                }
                catch
                {
                    TryDeleteDirectory(root);
                    throw;
                }
            }
        });
    }

    private static string WorkspacePath(Workspace workspace, string inner)
    {
        var destination = Path.GetFullPath(Path.Combine(workspace.Root, inner));
        var prefix = workspace.Root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        if (!destination.Equals(workspace.Root, StringComparison.OrdinalIgnoreCase)
            && !destination.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            throw new IOException("The archive entry is outside the workspace.");

        return destination;
    }

    private static string SafeDestination(string root, string name)
    {
        var destination = Path.GetFullPath(Path.Combine(root, name));
        var prefix = root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        if (!destination.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            throw new IOException("The archive entry is outside the temporary folder.");

        return destination;
    }

    /// <summary>
    ///     Removes everything staged for archives no tab shows any more: extracted entries, nested
    ///     containers and editable workspaces. Windows never clears its temp directory on its own.
    /// </summary>
    public static void Release(IEnumerable<string> archivePaths)
    {
        foreach (var path in archivePaths)
        {
            if (string.IsNullOrWhiteSpace(path))
                continue;

            var full = Path.GetFullPath(path);

            // Anything extracted from a nested archive belongs to the archive the user opened.
            var owned = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
            {
                full
            };
            foreach (var (nested, owner) in NestedOwners)
                if (owner.Equals(full, StringComparison.OrdinalIgnoreCase))
                    owned.Add(nested);

            foreach (var archive in owned)
            {
                if (Workspaces.TryRemove(archive, out var workspace))
                    TryDeleteDirectory(workspace.Root);

                if (OpenedEntries.TryRemove(archive, out var opened))
                    while (opened.TryDequeue(out var directory))
                        TryDeleteDirectory(directory);

                foreach (var key in ExtractedNested.Keys
                             .Where(key => ArchiveOf(key).Equals(archive, StringComparison.OrdinalIgnoreCase))
                             .ToList())
                    if (ExtractedNested.TryRemove(key, out var extracted)
                        && Path.GetDirectoryName(extracted) is { Length: > 0 } directory)
                        TryDeleteDirectory(directory);

                Detected.TryRemove(archive, out _);
                SelectedCodePages.TryRemove(archive, out _);
                EncryptionCache.TryRemove(archive, out _);
                NestedOwners.TryRemove(archive, out _);
            }
        }
    }

    private static string ArchiveOf(string nestedKey)
    {
        var separator = nestedKey.IndexOf('|');
        var archive = separator > 0 ? nestedKey[..separator] : nestedKey;
        try
        {
            return Path.GetFullPath(archive);
        }
        catch
        {
            return archive;
        }
    }

    private static void CleanupTemporary()
    {
        // Delete each staging folder on its own: one file still held open must not keep every
        // other archive's leftovers around.
        foreach (var area in new[]
                 {
                     "opened", "nested", "edit", "streams", "copied", "volumes"
                 })
        {
            var root = Path.Combine(TempRoot, area);

            // The area does not exist, or its root was already removed.
            Try.Run(() =>
            {
                foreach (var directory in Directory.EnumerateDirectories(root))
                    TryDeleteDirectory(directory);

                foreach (var file in Directory.EnumerateFiles(root))
                    TryDeleteFile(file);
            });
        }
    }

    private static void TryDeleteDirectory(string path) =>
        Try.Run(() =>
        {
            if (Directory.Exists(path)) Directory.Delete(path, true);
        });

    private static void TryDeleteFile(string path) =>
        Try.Run(() =>
        {
            if (File.Exists(path)) File.Delete(path);
        });

    private static void WriteEntry(string root, IEntry entry, Func<Stream> open, HashSet<string> folders)
    {
        var name = (entry.Key ?? "").Replace('/', Path.DirectorySeparatorChar)
            .TrimStart(Path.DirectorySeparatorChar);
        if (name.Length == 0)
            return;

        var destination = Path.GetFullPath(Path.Combine(root, name));
        var prefix = root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        if (!destination.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
            return;

        // The entry is a zero-byte stand-in for a folder other entries live in: writing it as a file
        // would make every one of those entries fail, so it is that folder instead.
        var key = NormalizeKey(entry.Key);
        if (entry.IsDirectory || (entry.Size == 0 && key.Length > 0 && folders.Contains(key)))
        {
            // A real file already holds that name, so it stays a file.
            if (!File.Exists(destination))
                Directory.CreateDirectory(destination);

            return;
        }

        Directory.CreateDirectory(Path.GetDirectoryName(destination) ?? root);

        // A second extraction must never replace a file the user already has there.
        if (File.Exists(destination))
            return;

        using (var source = open())
        using (var file = File.Create(destination))
            source.CopyTo(file);

        if (entry.LastModifiedTime is { } modified)
            File.SetLastWriteTime(destination, modified);
    }

    /// <summary>
    ///     Picks the code page for an archive. A chosen code page always wins; "Auto" reads the
    ///     names once, and if they look broken it tries the usual legacy code pages and keeps the
    ///     one whose names decode cleanly. The answer is cached until the archive file changes.
    /// </summary>
    private static int ResolveCodePage(string archivePath, int codePage, string? password = null)
    {
        if (codePage > 0)
            return codePage;

        if (SelectedCodePages.TryGetValue(Path.GetFullPath(archivePath), out var selected) && selected > 0)
            return selected;

        var file = new FileInfo(archivePath);
        if (!file.Exists)
            return 0;

        var key = file.FullName;
        if (Detected.TryGetValue(key, out var cached) && cached.Length == file.Length &&
            cached.Ticks == file.LastWriteTimeUtc.Ticks)
            return cached.CodePage;

        var detected = Detect(archivePath, password);
        Detected[key] = (file.Length, file.LastWriteTimeUtc.Ticks, detected);

        return detected;
    }

    private static int Detect(string archivePath, string? password = null)
    {
        // Only names with non-ASCII characters say anything about the code page; ASCII names
        // decode the same under every candidate. Reading them all stops at 400 matches.
        static List<string> Names(IArchive archive) => archive.Entries
            .Select(entry => entry.Key ?? "")
            .Where(name => name.Any(character => character > 0x7F))
            .Take(400)
            .ToList();

        List<string> names;

        using (var archive = Open(archivePath, 0, password))
            names = Names(archive);

        if (names.Count == 0)
            return 0;

        var best = Quality(names);

        // Names that already read as real text of one script are the archive's own encoding, usually
        // UTF-8. Only printable Latin/Greek/box soup is worth trying other pages on: that is what
        // reading an eight-bit page with the wrong one looks like.
        if (best.Bad == 0 && !LooksMisdecoded(names))
            return 0;

        var bestCodePage = 0;

        foreach (var candidate in DetectCodePages)
        {
            // A code page that cannot read the archive is simply not the right one.
            var attempt = Try.Run(() =>
            {
                using var archive = Open(archivePath, candidate, password);
                return Quality(Names(archive));
            });

            if (!attempt.TryGet(out var quality) || !IsBetter(quality, best))
                continue;

            best = quality;
            bestCodePage = candidate;

            if (quality.Settled)
                break;
        }

        return bestCodePage;
    }

    /// <summary>How good a reading of the names is; a lower bad count and a higher plausibility win.</summary>
    private readonly record struct NameQuality(int Bad, double Plausibility)
    {
        /// <summary>Clean text of one script: no other page can describe the names better.</summary>
        public bool Settled => Bad == 0 && Plausibility >= 0.98;
    }

    /// <summary>
    ///     A candidate wins when it has fewer broken characters, or the same and clearly more of its
    ///     non-ASCII characters read as letters of one script. The margin keeps a correct reading
    ///     from flipping to a page that is only a hair more "text-like".
    /// </summary>
    private static bool IsBetter(NameQuality candidate, NameQuality current) =>
        candidate.Bad < current.Bad
        || (candidate.Bad == current.Bad && candidate.Plausibility > current.Plausibility + 0.05);

    /// <summary>
    ///     Whether the names read as bytes of an eight-bit page looked at through the wrong one:
    ///     nothing but Latin with diacritics, Greek and symbol blocks, so a Cyrillic, CJK, Thai or
    ///     other page may still describe them. Any real script means the reading is already right.
    /// </summary>
    private static bool LooksMisdecoded(IEnumerable<string> names)
    {
        foreach (var name in names)
        foreach (var rune in name.EnumerateRunes())
        {
            var value = rune.Value;

            if (value < 0x0250
                || value is >= 0x0370 and <= 0x03FF
                || value is >= 0x2000 and <= 0x2BFF)
                continue;

            return false;
        }

        return true;
    }

    /// <summary>
    ///     How much the names read like text: the share of each name's non-ASCII characters that are
    ///     letters of its most common script. A name written in one code page and read with another
    ///     stays printable, so only the share of real letters of one script shows the difference.
    /// </summary>
    private static NameQuality Quality(IReadOnlyList<string> names)
    {
        double total = 0;
        var counted = 0;

        foreach (var name in names)
        {
            var scripts = new Dictionary<int, double>(4);
            var characters = 0;

            foreach (var rune in name.EnumerateRunes())
            {
                // ASCII reads the same under every candidate, so it says nothing about the page.
                if (rune.Value < 0x80)
                    continue;

                characters++;

                var script = EncodingDetection.ScriptOf(rune.Value);

                if (script != 0)
                    scripts[script] = scripts.GetValueOrDefault(script)
                                      + (EncodingDetection.IsCoreLetter(rune.Value, script) ? 1 : 0.5);
            }

            if (characters == 0)
                continue;

            counted++;
            total += scripts.Count == 0 ? 0 : scripts.Values.Max() / characters;
        }

        return new(EncodingDetection.Badness(names), counted == 0 ? 0 : total / counted);
    }

    /// <summary>Decompresses a compressed tar's outer stream with the native 7z library.</summary>
    private static bool TryExpandWithSevenZip(string archivePath, string destination)
    {
        if (!OperatingSystem.IsWindows() || !File.Exists(SevenZipLibrary.Value))
            return false;

        try
        {
            using var archive = ArchiveVolumes.Open(archivePath, SevenZipLibrary.Value);
            var entry = archive.File.Entries.FirstOrDefault(candidate => !candidate.IsFolder);
            if (entry is null)
                return false;

            entry.Extract(destination, false);
            return File.Exists(destination);
        }
        catch
        {
            TryDeleteFile(destination);
            return false;
        }
    }

    private static IArchive Open(string archivePath, int codePage, string? password = null)
    {
        var options = new ReaderOptions();

        if (password is { Length: > 0 })
            options.Password = password;

        if (codePage > 0)
        {
            var encoding = Encoding.GetEncoding(codePage);
            options.ArchiveEncoding = new ArchiveEncoding
            {
                Default = encoding,
                Forced = encoding
            };
        }

        var tarCompression = Path.GetFileName(archivePath).ToLowerInvariant() switch
        {
            var name when name.EndsWith(".tar.gz") || name.EndsWith(".tgz") => "gz",
            var name when name.EndsWith(".tar.bz2") || name.EndsWith(".tbz") || name.EndsWith(".tbz2") => "bz2",
            var name when name.EndsWith(".tar.xz") || name.EndsWith(".txz") => "xz",
            // Arch packages and most other tar.zst files: a tar inside a zstd stream, which 7z.dll
            // does not read, so the managed decompressor expands it here.
            var name when name.EndsWith(".tar.zst") || name.EndsWith(".tzst") => "zst",
            _ => ""
        };

        if (tarCompression.Length > 0)
        {
            // 7z.dll decompresses the outer gz/bz2/xz stream much faster than the managed streams,
            // so the tar reader only has to walk the expanded file. It has no zstd support at all.
            var streamDirectory = Path.Combine(TempRoot, "streams");
            Directory.CreateDirectory(streamDirectory);
            var expandedPath = Path.Combine(streamDirectory, $"{Guid.NewGuid():N}.tar");

            if (tarCompression != "zst" && TryExpandWithSevenZip(archivePath, expandedPath))
            {
                var stream = new FileStream(expandedPath, FileMode.Open, FileAccess.Read, FileShare.Read,
                    131072, FileOptions.DeleteOnClose | FileOptions.RandomAccess);
                options.ExtensionHint = ".tar";
                try
                {
                    return ArchiveFactory.OpenArchive(stream, options);
                }
                catch
                {
                    stream.Dispose();
                    throw;
                }
            }

            var input = File.OpenRead(archivePath);
            Stream decompressed = tarCompression switch
            {
                "gz" => new GZipStream(input,
                    CompressionMode.Decompress, options),
                "bz2" => BZip2Stream.Create(input,
                    CompressionMode.Decompress, true),
                "xz" => new XZStream(input),
                "zst" => new DecompressionStream(input),
                _ => throw new InvalidOperationException("Unsupported tar compression.")
            };

            FileStream? expanded = null;
            try
            {
                var temp = Path.Combine(TempRoot, "streams");
                Directory.CreateDirectory(temp);
                expanded = new(Path.Combine(temp, $"{Guid.NewGuid():N}.tar"),
                    FileMode.CreateNew, FileAccess.ReadWrite, FileShare.Read, 131072,
                    FileOptions.DeleteOnClose | FileOptions.RandomAccess);
                decompressed.CopyTo(expanded);
                decompressed.Dispose();
                input.Dispose();
                expanded.Position = 0;
                options.ExtensionHint = ".tar";
                return ArchiveFactory.OpenArchive(expanded, options);
            }
            catch
            {
                decompressed.Dispose();
                input.Dispose();
                expanded?.Dispose();
                throw;
            }
        }

        // A plain .zst holds one file rather than a tar: pack the payload into a one-entry tar so the
        // archive reader can list and extract it exactly like the file inside a .gz.
        if (archivePath.EndsWith(".zst", StringComparison.OrdinalIgnoreCase))
            return OpenSingleFileZstd(archivePath, options);

        return ArchiveFactory.OpenArchive(archivePath, options);
    }

    /// <summary>
    ///     Opens a .zst that compresses one file: the payload is written into a temporary tar, which
    ///     is then read like any other tar. A tar that simply lost its ".tar" part keeps its folders.
    /// </summary>
    private static IArchive OpenSingleFileZstd(string archivePath, ReaderOptions options)
    {
        var streamDirectory = Path.Combine(TempRoot, "streams");
        Directory.CreateDirectory(streamDirectory);

        var payloadPath = Path.Combine(streamDirectory, $"{Guid.NewGuid():N}.zst-payload");

        try
        {
            long length;

            using (var input = File.OpenRead(archivePath))
            using (var zstd = new DecompressionStream(input))
            using (var payload = File.Create(payloadPath))
            {
                zstd.CopyTo(payload);
                length = payload.Length;
            }

            options.ExtensionHint = ".tar";

            // A tar that lost its ".tar" part keeps its folders; the opened reader keeps the stream
            // alive, so the payload is removed when the archive is closed instead of here.
            if (IsTar(payloadPath))
            {
                var tar = new FileStream(payloadPath, FileMode.Open, FileAccess.Read, FileShare.Read,
                    131072, FileOptions.DeleteOnClose | FileOptions.RandomAccess);

                try
                {
                    return ArchiveFactory.OpenArchive(tar, options);
                }
                catch
                {
                    tar.Dispose();
                    throw;
                }
            }

            var tarPath = Path.Combine(streamDirectory, $"{Guid.NewGuid():N}.tar");
            // "photo.png.zst" holds "photo.png"; the name without the suffix is what the reader shows.
            var inner = Path.GetFileName(archivePath)[..^4];

            using (var tar = File.Create(tarPath))
            using (var writer = new TarWriter(tar, new TarWriterOptions(CompressionType.None, true)))
            using (var payload = File.OpenRead(payloadPath))
                writer.Write(inner, payload, File.GetLastWriteTime(archivePath), length);

            var stream = new FileStream(tarPath, FileMode.Open, FileAccess.Read, FileShare.Read,
                131072, FileOptions.DeleteOnClose | FileOptions.RandomAccess);

            try
            {
                return ArchiveFactory.OpenArchive(stream, options);
            }
            catch
            {
                stream.Dispose();
                throw;
            }
        }
        finally
        {
            TryDeleteFile(payloadPath);
        }
    }

    /// <summary>Whether a file starts with a tar header; the magic sits 257 bytes in.</summary>
    private static bool IsTar(string path)
    {
        try
        {
            using var stream = File.OpenRead(path);
            var header = new byte[512];

            return stream.ReadAtLeast(header, header.Length, false) == header.Length
                   && header.AsSpan(257, 5).SequenceEqual("ustar"u8);
        }
        catch
        {
            return false;
        }
    }

    private static long Modified(DateTime? value) =>
        value is { } time
            ? new DateTimeOffset(DateTime.SpecifyKind(time, DateTimeKind.Local)).ToUnixTimeMilliseconds()
            : 0;

    private sealed class Workspace(string root)
    {
        public string Root { get; } = root;
        public object Gate { get; } = new();
    }
}