using System.Buffers;
using System.Collections.Concurrent;
using System.IO.Compression;
using System.Security.Cryptography;
using System.Text;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Reads archive files as if they were folders. A path such as <c>C:\show.zip\text\a.txt</c>
///     is split at the first segment that is a real archive file, so the rest of the application can
///     keep using ordinary, textual paths.
/// </summary>
internal static class Archives
{
    private static readonly string[] Extensions = ArchiveFormats.Extensions;

    /// <summary>The archive extensions, looked up without allocating a substring for every file.</summary>
    private static readonly HashSet<string> ExtensionSet = new(ArchiveFormats.Extensions, StringComparer.OrdinalIgnoreCase);

    private static readonly HashSet<string>.AlternateLookup<ReadOnlySpan<char>> ExtensionLookup =
        ExtensionSet.GetAlternateLookup<ReadOnlySpan<char>>();

    /// <summary>Files the user asked to try as archives even though their extension says otherwise.</summary>
    private static readonly ConcurrentDictionary<string, byte> ForcedArchives =
        new(PathComparison.Comparer);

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

    private static bool IsForced(string path)
    {
        // The ordinary answer: no file was opened as an archive this session, so nothing to resolve.
        if (ForcedArchives.IsEmpty)
            return false;

        return Try.Run(() => ForcedArchives.ContainsKey(Path.GetFullPath(path))).GetOrElse(_ => false);
    }

    private static bool IsForcedLocation(string path) =>
        Try.Run(() =>
        {
            var full = Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar);
            var separator = Path.DirectorySeparatorChar;

            return ForcedArchives.Keys.Any(archive =>
                string.Equals(full, archive, PathComparison.Comparison)
                || full.StartsWith(archive + separator, PathComparison.Comparison));
        }).GetOrElse(_ => false);

    /// <summary>Whether the path itself names an archive file.</summary>
    public static bool IsArchive(string path) =>
        IsForced(path) || ExtensionLookup.Contains(Path.GetExtension(path.AsSpan()));

    /// <summary>
    ///     Probes the actual archive capabilities of <paramref name="path" /> through the Rust engine.
    ///     The signature decides the format, not the extension, so a forced or renamed archive still
    ///     answers truthfully while a missing path, a directory or an unsupported file is not one.
    /// </summary>
    public static ArchiveCapabilities Describe(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return ArchiveCapabilities.None;

        string full;
        try
        {
            full = Path.GetFullPath(Environment.ExpandEnvironmentVariables(path));
            if (Directory.Exists(full) || !File.Exists(full))
                return ArchiveCapabilities.None;
        }
        catch
        {
            return ArchiveCapabilities.None;
        }

        return Try.Run(() => ArchiveEngine.Capabilities(full)).GetOrElse(_ => ArchiveCapabilities.None);
    }

    /// <summary>Answers one capability entry per input path, in the order the paths were given.</summary>
    public static List<ArchiveCapabilityEntry> Capabilities(IReadOnlyList<string> paths)
    {
        var entries = new List<ArchiveCapabilityEntry>(paths.Count);

        foreach (var path in paths)
        {
            var capabilities = Describe(path);
            entries.Add(new(path ?? "", capabilities.IsArchive, capabilities.Format, capabilities.Writable,
                capabilities.SupportsEncoding, capabilities.SupportsExtraction, capabilities.SupportsInPlace));
        }

        return entries;
    }

    /// <summary>
    ///     Legacy code pages tried when the archive does not say how its names are encoded. The order
    ///     matters: a tie keeps the earlier page, and the first page whose names read as clean text of
    ///     one script ends the search. The pages most archives use come first; CP866, the Russian DOS
    ///     page, is where game mods usually land.
    /// </summary>
    private static readonly int[] DetectCodePages =
        [1252, 437, 1250, 1251, 866, 932, 936, 950, 949, 1254, 1253, 1256, 1255, 1257, 874];

    private static readonly ConcurrentDictionary<string, (long Length, long Ticks, int CodePage)>
        Detected = new(PathComparison.Comparer);

    private static readonly ConcurrentDictionary<string, int> SelectedCodePages = new(PathComparison.Comparer);
    private static readonly ConcurrentDictionary<string, Workspace> Workspaces = new(PathComparison.Comparer);
    private static readonly ConcurrentDictionary<string, string> ExtractedNested = new(PathComparison.Comparer);

    /// <summary>Temporary files extracted for previewing or opening, grouped by their archive.</summary>
    private static readonly ConcurrentDictionary<string, ConcurrentQueue<string>> OpenedEntries =
        new(PathComparison.Comparer);

    /// <summary>Each nested archive extracted to temp, mapped back to the archive the user opened.</summary>
    private static readonly ConcurrentDictionary<string, string> NestedOwners = new(PathComparison.Comparer);

    /// <summary>Where everything an archive needed staged goes; the engine's joined sets land here too.</summary>
    internal static readonly string TempRoot = Path.Combine(Constants.TempDirectory, "YetAnotherFileManager", "Archives");

    private static readonly ConcurrentDictionary<string, (long Length, long Ticks, bool Encrypted)>
        EncryptionCache = new(PathComparison.Comparer);

    /// <summary>
    ///     Formats whose index is a header or trailer the engine reads directly, so asking whether a
    ///     password is needed costs one metadata read whatever the archive's size.
    /// </summary>
    private static readonly HashSet<string> HeaderIndexedExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".7z", ".zip", ".zipx", ".jar", ".war", ".apk", ".xpi", ".ipa", ".rar"
    };

    /// <summary>
    ///     Stream formats above this size are not opened just to draw a lock: building their index
    ///     walks the whole payload, and the answer only matters when the archive is opened anyway.
    /// </summary>
    internal const long MaxEncryptionCheckSize = 512L * 1024 * 1024;

    /// <summary>
    ///     Whether the folder listing should ask the engine whether this archive needs a password.
    ///     Header-indexed containers (7z, ZIP, RAR and their variants) always qualify, because a
    ///     multi-gigabyte 7z still costs only a header read; stream formats keep the size cap.
    /// </summary>
    internal static bool ShouldCheckEncryption(string archivePath, long size)
    {
        if (size <= MaxEncryptionCheckSize)
            return true;

        var extension = Path.GetExtension(archivePath);

        // A split set's first part is named `name.7z.001`; the inner extension names the format.
        if (extension.Equals(".001", StringComparison.OrdinalIgnoreCase))
            extension = Path.GetExtension(Path.GetFileNameWithoutExtension(archivePath));

        return HeaderIndexedExtensions.Contains(extension);
    }

    static Archives()
    {
        Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
        AppDomain.CurrentDomain.ProcessExit += (_, _) => CleanupTemporary();
    }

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
            // index read instead of a decompression attempt. Header-indexed formats go through
            // the engine's metadata probe; a split set still needs its parts joined first.
            return (ArchiveEngine.IsSupported(archivePath) || IsForced(archivePath))
                   && (ArchiveEngine.IsSplitSet(archivePath)
                       ? ArchiveEngine.List(archivePath).Encrypted
                       : ArchiveEngine.IsEncrypted(archivePath));
        }
        catch (ArchiveEngineException fault)
        {
            // Only a password refusal is encryption. A later volume of a set, an unsupported
            // format or a damaged file is a plain failure and must not get the lock badge.
            return IsPasswordStatus(fault.Status);
        }
        catch (CryptographicException)
        {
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
        return !string.Equals(virtualPath, path, PathComparison.Comparison)
               && TrySplit(virtualPath, out archivePath, out _);
    }

    /// <summary>One direct child of a folder in an archive, under both its raw and listed names.</summary>
    private sealed class ArchiveChild(string rawName, long modified, long order, ArchiveEntry? entry)
    {
        public string RawName { get; } = rawName;
        public string DisplayName { get; set; } = "";
        public long Modified { get; } = modified;
        public long Order { get; } = order;
        public ArchiveEntry? Entry { get; } = entry;
        public bool IsDirectory => Entry is null;
    }

    /// <summary>
    ///     Resolves the virtual path inside an archive to the real path the engine knows, walking both
    ///     nested containers and duplicate-name aliases. The index is the exact member to extract when
    ///     the final segment names a file, so two members sharing a name still open their own bytes.
    /// </summary>
    private static (string ArchivePath, string Inner, int? Index, ArchiveListing? Listing, int CodePage,
        bool NestedRoot) ResolveNested(string archivePath, string inner, int codePage, string? password)
    {
        var remaining = NormalizeKey(inner);
        var currentArchive = archivePath;
        var currentInner = "";
        var currentCodePage = codePage;
        int? finalIndex = null;
        ArchiveListing? listing = null;
        var listedArchive = "";
        var listedCodePage = -1;
        var nestedRoot = false;

        if (remaining.Length == 0)
            return (currentArchive, currentInner, null, null, currentCodePage, false);

        foreach (var segment in remaining.Split('/'))
        {
            if (listing is null
                || !string.Equals(listedArchive, currentArchive, PathComparison.Comparison)
                || listedCodePage != currentCodePage)
            {
                EnsureReadable(currentArchive);
                listing = ArchiveEngine.List(currentArchive, password,
                    EngineCodePage(currentArchive, currentCodePage, password));
                listedArchive = currentArchive;
                listedCodePage = currentCodePage;
            }

            var archiveListing = listing;
            var children = Children(archiveListing.Entries, currentInner);
            var child = children.FirstOrDefault(candidate =>
                string.Equals(candidate.DisplayName, segment, StringComparison.OrdinalIgnoreCase));

            if (child is null)
            {
                // Keep the old pedantic behaviour for a missing path: the listing is empty and an
                // extraction reports the member as missing instead of guessing another entry.
                currentInner = Combine(currentInner, segment);
                finalIndex = null;
                listing = archiveListing;
                nestedRoot = false;
                continue;
            }

            if (child.Entry is { } entry)
            {
                if (IsArchive(segment))
                {
                    var candidate = Combine(currentInner, $"{child.RawName}#{entry.Index}");
                    var key = NestedKey(currentArchive, candidate, currentCodePage);
                    var extracted = ExtractedNested.GetOrAdd(key,
                        _ => ExtractNested(currentArchive, entry.Index, child.RawName, currentCodePage,
                            password) ?? "");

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
                        finalIndex = null;
                        listing = null;
                        nestedRoot = true;
                        continue;
                    }
                }

                currentInner = Combine(currentInner, child.RawName);
                finalIndex = entry.Index;
                listing = archiveListing;
                nestedRoot = false;
                continue;
            }

            currentInner = Combine(currentInner, child.RawName);
            finalIndex = null;
            listing = archiveListing;
            nestedRoot = false;
        }

        return (currentArchive, currentInner, finalIndex, listing, currentCodePage, nestedRoot);
    }

    /// <summary>Extracts a nested archive entry by index, or returns null when the member is a folder.</summary>
    private static string? ExtractNested(string archivePath, int index, string name, int codePage,
        string? password)
    {
        var root = Path.Combine(TempRoot, "nested", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);

        try
        {
            EnsureReadable(archivePath);

            var opened = ArchiveEngine.ExtractEntry(archivePath, index,
                SafeDestination(root, Path.GetFileName(name)), password,
                EngineCodePage(archivePath, codePage, password));

            if (opened is not null)
                return opened;

            TreeRemoval.Run(root);
            return null;
        }
        catch
        {
            // The temp folder is harmless if another handle still holds it.
            TreeRemoval.Run(root);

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

    private static string Combine(string folder, string name) =>
        folder.Length == 0 ? name : $"{folder}/{name}";

    /// <summary>
    ///     Uses the caller's password, or the one saved for this archive when automatic decryption is
    ///     enabled. A saved password is only offered after it actually decrypted the archive before.
    /// </summary>
    internal static string? ResolvePassword(string archivePath, string? password)
    {
        if (!string.IsNullOrEmpty(password))
            return password;

        if (!SettingsService.Instance.Current.AutoDecryptsArchives)
            return null;

        return ArchivePasswordStore.Instance.FindAutoDecrypt(archivePath);
    }

    /// <summary>The listing of one folder inside an archive, shaped like a directory listing.</summary>
    public static FsListPayload List(string archivePath, string inner, int codePage = 0, string? password = null)
    {
        password = ResolvePassword(archivePath, password);
        SelectedCodePages[Path.GetFullPath(archivePath)] = codePage;
        var resolved = ResolveNested(archivePath, inner, codePage, password);

        // The engine reads the container's own index, which is the same index its extraction walks.
        EnsureReadable(resolved.ArchivePath);

        var listing = resolved.Listing ?? ArchiveEngine.List(resolved.ArchivePath, password,
            EngineCodePage(resolved.ArchivePath, resolved.CodePage, password));

        // A listing only proves the password when the index itself is encrypted: member-encrypted
        // ZIP and plaintext-header 7z archives list successfully with any password at all.
        var verified = false;
        if (password is { Length: > 0 })
        {
            verified = ListingNeedsPassword(resolved.ArchivePath, resolved.CodePage);
            if (!verified && !string.Equals(Path.GetFullPath(resolved.ArchivePath), Path.GetFullPath(archivePath),
                    PathComparison.Comparison))
                verified = ListingNeedsPassword(archivePath, codePage);
        }

        return EngineList(archivePath, inner, resolved.Inner, listing, Describe(resolved.ArchivePath), verified);
    }

    /// <summary>
    ///     Whether the archive's own index cannot be read without a password. A true answer after a
    ///     listing with a password succeeded means that password actually decrypted protected content.
    /// </summary>
    private static bool ListingNeedsPassword(string archivePath, int codePage)
    {
        try
        {
            ArchiveEngine.List(archivePath, null, EngineCodePage(archivePath, codePage, null));
            return false;
        }
        catch (ArchiveEngineException fault) when (IsPasswordStatus(fault.Status))
        {
            return true;
        }
        catch
        {
            return false;
        }
    }

    /// <summary>
    ///     Refuses a container the window offers but the engine has no reader for, which is a name the
    ///     two lists disagree on rather than anything the user did.
    /// </summary>
    private static void EnsureReadable(string archivePath)
    {
        if (!ArchiveEngine.IsSupported(archivePath) && !IsForced(archivePath)
            && !ArchiveEngine.Capabilities(archivePath).IsArchive)
            throw new NotSupportedException(
                $"{Localization.Get("that_archive_format_is_not_supported")}\n{Path.GetFileName(archivePath)}");
    }

    /// <summary>
    ///     Shapes the engine's index into the listing the interface draws, one folder at a time. A name
    ///     that would leave the folder is not shown, folders come first, and a zero-byte file entry
    ///     with a folder's name is that folder. Members whose names collide inside the folder are
    ///     listed under deterministic aliases (<c>name (2).ext</c>), while existing distinct names are
    ///     never renamed, so every row has a unique path for selection, sorting and extraction.
    /// </summary>
    private static FsListPayload EngineList(string archivePath, string inner, string physicalInner,
        ArchiveListing listing, ArchiveCapabilities capabilities, bool passwordVerified = false)
    {
        var prefix = physicalInner.Trim(Path.DirectorySeparatorChar).Replace('\\', '/');
        var children = Children(listing.Entries, prefix);

        var entries = children
            .Select(child =>
            {
                var path = VirtualPath(archivePath, inner, child.DisplayName);
                return child.Entry is { } entry
                    ? new FileEntry(child.DisplayName, path, false, entry.Size, entry.Modified ?? 0,
                        false, false, null, IsEncrypted: entry.Encrypted ? true : null)
                    : new FileEntry(child.DisplayName, path, true, 0, child.Modified, false, false, null);
            })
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
            new(), [], new(), listing.Encrypted, capabilities, PasswordVerified: passwordVerified);
    }

    /// <summary>
    ///     The direct children of one folder in the engine index, with collision-free display names.
    ///     The first child holding a raw name keeps it; later collisions get an inserted numeric suffix
    ///     before the extension. Names already present in the archive are reserved before suffixes are
    ///     allocated, so a real <c>camera (2).dff</c> stays untouched when a second <c>camera.dff</c>
    ///     needs an alias.
    /// </summary>
    private static List<ArchiveChild> Children(IReadOnlyList<ArchiveEntry> entries, string prefix)
    {
        var folders = new Dictionary<string, (long Modified, long Order)>(StringComparer.OrdinalIgnoreCase);
        var files = new List<ArchiveChild>();
        var sequence = 0L;

        foreach (var entry in entries)
        {
            if (!TryRelativeKey(entry.Name, prefix, out var key))
                continue;

            var order = sequence++;
            var slash = key.IndexOf('/');

            if (slash >= 0)
            {
                folders.TryAdd(key[..slash], (entry.Modified ?? 0, order));
                continue;
            }

            if (entry.IsDirectory)
            {
                folders.TryAdd(key, (entry.Modified ?? 0, order));
                continue;
            }

            files.Add(new ArchiveChild(key, entry.Modified ?? 0, order, entry));
        }

        var children = new List<ArchiveChild>(folders.Count + files.Count);

        foreach (var (name, info) in folders)
            children.Add(new ArchiveChild(name, info.Modified, info.Order, null));

        foreach (var file in files)
            if (file.Entry!.Size > 0 || !folders.ContainsKey(file.RawName))
                children.Add(file);

        children.Sort((left, right) => left.Order.CompareTo(right.Order));

        // Reserve every real name first so unique entries always keep their own spelling.
        var claimed = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        foreach (var child in children)
            if (claimed.Add(child.RawName))
                child.DisplayName = child.RawName;

        var used = new HashSet<string>(claimed, StringComparer.OrdinalIgnoreCase);

        foreach (var child in children)
        {
            if (child.DisplayName.Length > 0)
                continue;

            for (var suffix = 2; ; suffix++)
            {
                var candidate = WithSuffix(child.RawName, suffix);

                if (!used.Add(candidate))
                    continue;

                child.DisplayName = candidate;
                break;
            }
        }

        return children;
    }

    private static bool TryRelativeKey(string name, string prefix, out string key)
    {
        key = name.Replace('\\', '/').Trim('/');

        // Tar tools commonly prefix every entry with "./"; that is not a traversal.
        while (key.StartsWith("./", StringComparison.Ordinal))
            key = key[2..];

        if (key.Length == 0 || Path.IsPathRooted(key)
                            || key.Split('/').Any(part => part is ".." or "."))
            return false;

        if (prefix.Length == 0)
            return true;

        if (!key.StartsWith(prefix + "/", StringComparison.OrdinalIgnoreCase))
            return false;

        key = key[(prefix.Length + 1)..];
        return true;
    }

    private static string WithSuffix(string name, int suffix)
    {
        var dot = name.LastIndexOf('.');
        var stem = dot > 0 && dot < name.Length - 1 ? name[..dot] : name;
        var extension = stem.Length == name.Length ? "" : name[dot..];
        return $"{stem} ({suffix}){extension}";
    }

    /// <summary>
    ///     The page the engine reads the member names with. A page the user chose is used as it is;
    ///     "Auto" is the app's own detection, because a name read with the wrong page is a different
    ///     name to the user. A container the detection cannot read at all keeps the engine's default.
    /// </summary>
    internal static int EngineCodePage(string archivePath, int codePage, string? password) =>
        codePage > 0 ? codePage : Try.Run(() => ResolveCodePage(archivePath, codePage, password)).GetOrElse(_ => 0);

    /// <summary>
    ///     Extracts the whole archive into <paramref name="target" /> and answers the files this run
    ///     wrote, which is what the nested pass looks at. Progress counts written bytes against the
    ///     archive's total, so the status row follows one member as well as many.
    /// </summary>
    public static IReadOnlyList<string> Extract(string archivePath, string target, int codePage = 0,
        string? password = null, CancellationToken cancellationToken = default,
        Action<ArchiveProgress>? progress = null)
    {
        password = ResolvePassword(archivePath, password);
        var root = Path.GetFullPath(target).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        Directory.CreateDirectory(root);

        EnsureReadable(archivePath);

        return ArchiveEngine.ExtractAll(archivePath, root, password,
            EngineCodePage(archivePath, codePage, password), progress, cancellationToken);
    }

    /// <summary>
    ///     Extracts only the selected entries of an archive into <paramref name="target" />, keeping
    ///     each entry's path from the archive root. Folders carry their children and empty directories
    ///     are created; files that already exist in the target are left alone. The archive is only read.
    /// </summary>
    public static IReadOnlyList<string> ExtractEntries(string archivePath, IReadOnlyList<string> virtualPaths,
        string target, int codePage = 0, string? password = null,
        Action<long, long, string>? progress = null, CancellationToken cancellationToken = default)
    {
        password = ResolvePassword(archivePath, password);
        var archive = Path.GetFullPath(archivePath);
        var root = Path.GetFullPath(target).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;

        var selected = new List<(string VirtualPath, string Relative)>();
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        foreach (var virtualPath in virtualPaths ?? [])
        {
            cancellationToken.ThrowIfCancellationRequested();

            if (string.IsNullOrWhiteSpace(virtualPath) || !TrySplit(virtualPath, out var pathArchive, out var inner)
                || inner.Length == 0
                || !string.Equals(Path.GetFullPath(pathArchive), archive, PathComparison.Comparison))
                throw new FileNotFoundException(Localization.Get("the_path_is_not_inside_an_archive"), virtualPath);

            var relative = RelativeInnerPath(inner);

            if (seen.Add(relative))
                selected.Add((virtualPath, relative));
        }

        if (selected.Count == 0)
            return [];

        EnsureReadable(archive);
        var listings = new Dictionary<string, FsListPayload>(StringComparer.OrdinalIgnoreCase);

        FsListPayload Listing(string directory)
        {
            var key = NormalizeKey(directory);

            if (!listings.TryGetValue(key, out var listing))
                listings[key] = listing = List(archive, directory, codePage, password);

            return listing;
        }

        static string InnerOf(string virtualPath) =>
            TrySplit(virtualPath, out _, out var inner) ? inner : "";

        FileEntry? FindEntry(string virtualPath)
        {
            if (!TrySplit(virtualPath, out _, out var inner) || inner.Length == 0)
                return null;

            var parent = Path.GetDirectoryName(inner) ?? "";
            var name = Path.GetFileName(inner);

            return Listing(parent).Entries.FirstOrDefault(entry =>
                string.Equals(entry.Name, name, StringComparison.OrdinalIgnoreCase));
        }

        var items = new List<(string VirtualPath, string Relative, bool IsDirectory, long Size, long Modified)>();
        var known = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        void AddItem(string virtualPath, string relative, bool isDirectory, long size, long modified)
        {
            if (known.Add(relative))
                items.Add((virtualPath, relative, isDirectory, size, modified));
        }

        void WalkFolder(string virtualPath, string relative)
        {
            foreach (var child in Listing(InnerOf(virtualPath)).Entries)
            {
                cancellationToken.ThrowIfCancellationRequested();
                var childRelative = Path.Combine(relative, child.Name);
                SafeDestination(root, childRelative);

                if (!child.IsDirectory)
                {
                    AddItem(child.FullPath, childRelative, false, child.Size, child.Modified);
                    continue;
                }

                AddItem(child.FullPath, childRelative, true, 0, child.Modified);
                WalkFolder(child.FullPath, childRelative);
            }
        }

        foreach (var (virtualPath, relative) in selected)
        {
            cancellationToken.ThrowIfCancellationRequested();
            var entry = FindEntry(virtualPath)
                        ?? throw new FileNotFoundException(
                            Localization.Get("the_file_is_no_longer_in_the_archive"), virtualPath);

            if (!entry.IsDirectory)
            {
                AddItem(entry.FullPath, relative, false, entry.Size, entry.Modified);
                continue;
            }

            AddItem(entry.FullPath, relative, true, 0, entry.Modified);
            WalkFolder(entry.FullPath, relative);
        }

        Directory.CreateDirectory(root);
        var written = new List<string>();
        var total = 0L;

        foreach (var item in items)
        {
            if (item.IsDirectory)
                continue;

            var size = Math.Max(item.Size, 0);
            total = total > long.MaxValue - size ? long.MaxValue : total + size;
        }

        var done = 0L;
        progress?.Invoke(0, total, "");

        foreach (var item in items)
        {
            cancellationToken.ThrowIfCancellationRequested();
            var destination = SafeDestination(root, item.Relative);

            if (item.IsDirectory)
            {
                if (!File.Exists(destination))
                    Directory.CreateDirectory(destination);

                continue;
            }

            var size = Math.Max(item.Size, 0);

            if (File.Exists(destination) || Directory.Exists(destination))
            {
                done = done > long.MaxValue - size ? long.MaxValue : done + size;
                progress?.Invoke(done, total, destination);
                continue;
            }

            var extracted = ExtractEntry(item.VirtualPath, codePage, password);

            if (Path.GetDirectoryName(destination) is { Length: > 0 } parent)
                Directory.CreateDirectory(parent);

            try
            {
                var copied = 0L;
                var buffer = ArrayPool<byte>.Shared.Rent(128 * 1024);

                try
                {
                    using var input = new FileStream(extracted, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
                    using var output = new FileStream(destination, FileMode.CreateNew, FileAccess.Write, FileShare.None);

                    int read;
                    while ((read = input.Read(buffer, 0, buffer.Length)) > 0)
                    {
                        cancellationToken.ThrowIfCancellationRequested();
                        output.Write(buffer, 0, read);
                        copied += read;

                        if (progress is not null && size > 0)
                        {
                            var current = done + Math.Min(copied, size);
                            progress(Math.Min(total, current), total, destination);
                        }
                    }
                }
                finally
                {
                    ArrayPool<byte>.Shared.Return(buffer);
                }

                if (item.Modified > 0)
                    File.SetLastWriteTimeUtc(destination, DateTimeOffset.FromUnixTimeMilliseconds(item.Modified).UtcDateTime);
            }
            catch
            {
                // A stopped or failed copy must not leave a partial destination that a retry would
                // mistake for a finished file.
                Try.Run(() => File.Delete(destination));
                throw;
            }

            written.Add(destination);
            done = done > long.MaxValue - size ? long.MaxValue : done + size;
            progress?.Invoke(done, total, destination);
        }

        return written;
    }

    /// <summary>The archive-root-relative path of an entry, rejecting traversal and rooted pieces.</summary>
    private static string RelativeInnerPath(string inner)
    {
        var segments = inner.Split([Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar],
            StringSplitOptions.RemoveEmptyEntries);

        if (segments.Length == 0
            || segments.Any(part => part is "." or ".." || Path.IsPathRooted(part)))
            throw new IOException(Localization.Get("the_archive_contains_an_unsafe_path"));

        return string.Join(Path.DirectorySeparatorChar, segments);
    }

    /// <summary>
    ///     Extracts the whole archive by emptying it: the members come out from the back of the file
    ///     and it is cut down behind each one, so the run needs room for one member rather than for the
    ///     archive and everything inside it at once. The archive is gone when this returns, and the
    ///     files this run wrote are answered back, which is what the nested pass looks at.
    /// </summary>
    /// <remarks>
    ///     The engine names no files for an in-place run, so they are read off the index the drain
    ///     works from: a member's name under the destination that is a file afterwards is one this run
    ///     wrote. A container the engine refuses to drain costs nothing, because it refuses before the
    ///     first cut, so the ordinary extraction answers instead.
    /// </remarks>
    public static IReadOnlyList<string> ExtractInPlace(string archivePath, string target, int codePage = 0,
        string? password = null, Action<ArchiveProgress>? progress = null,
        CancellationToken cancellationToken = default)
    {
        password = ResolvePassword(archivePath, password);
        var root = Path.GetFullPath(target).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;

        EnsureReadable(archivePath);

        var page = EngineCodePage(archivePath, codePage, password);
        var entries = ArchiveEngine.List(archivePath, password, page).Entries;

        if (progress is not null)
        {
            var totalBytes = 0L;

            foreach (var entry in entries)
            {
                if (entry.IsDirectory)
                    continue;

                var size = Math.Max(entry.Size, 0);
                totalBytes = totalBytes > long.MaxValue - size ? long.MaxValue : totalBytes + size;
            }

            progress(new(0, totalBytes, ""));
        }

        try
        {
            ArchiveEngine.ExtractInPlace(archivePath, root, password, page, progress, cancellationToken);
        }
        catch (ArchiveEngineException fault) when (fault.Unsupported && Written(root, entries).Count == 0)
        {
            return Extract(archivePath, root, page, password, cancellationToken, progress);
        }

        return Written(root, entries);
    }

    /// <summary>
    ///     The files an index left under <paramref name="root" />: a folder member is not a file, and a
    ///     member whose name would leave the folder, or that the system cannot name at all, is not one
    ///     the app can point at.
    /// </summary>
    private static List<string> Written(string root, IReadOnlyList<ArchiveEntry> entries)
    {
        var written = new List<string>(entries.Count);

        foreach (var entry in entries)
        {
            if (entry.IsDirectory)
                continue;

            var path = Try.Run(() => Path.GetFullPath(Path.Combine(root,
                entry.Name.Replace('/', Path.DirectorySeparatorChar).TrimStart(Path.DirectorySeparatorChar))))
                .GetOrNull();

            if (path is not null && path.StartsWith(root, PathComparison.Comparison) && File.Exists(path))
                written.Add(path);
        }

        return written;
    }

    /// <summary>
    ///     Whether this engine status means the archive needs a password or a different one. Only the
    ///     engine's own status is judged; localized message text is never inspected.
    /// </summary>
    public static bool IsPasswordStatus(string? status) =>
        status is "PasswordRequired" or "WrongPassword";

    /// <summary>The same answer for the exception before it crosses the bridge as text.</summary>
    public static bool NeedsPassword(Exception error) =>
        IsPasswordStatus(StatusOf(error));

    /// <summary>The engine's independent status for an exception, or null when it has none.</summary>
    public static string? StatusOf(Exception error) => error switch
    {
        ArchiveEngineException engine => engine.Status,
        _ when error.InnerException is not null => StatusOf(error.InnerException),
        _ => null
    };

    /// <summary>Drops a cached encryption answer, so a moved or replaced archive is checked again.</summary>
    public static void ForgetEncryption(string archivePath) =>
        EncryptionCache.TryRemove(Path.GetFullPath(archivePath), out _);

    /// <summary>Extracts one virtual file to a private temporary folder and returns its real path.</summary>
    public static string ExtractEntry(string virtualPath, int codePage = 0, string? password = null)
    {
        if (!TrySplit(virtualPath, out var archivePath, out var inner) || inner.Length == 0)
            throw new FileNotFoundException(Localization.Get("the_path_does_not_name_a_file_inside_an_archive"));

        password = ResolvePassword(archivePath, password);

        if (TryGetWorkspacePath(virtualPath, out var edited) && File.Exists(edited))
            return edited;

        var resolved = ResolveNested(archivePath, inner, codePage, password);

        // The path names a nested archive file itself; the resolver already extracted that member
        // and the temp archive is the file the caller asked for.
        if (resolved.NestedRoot && resolved.Inner.Length == 0 && File.Exists(resolved.ArchivePath))
            return resolved.ArchivePath;

        var root = Path.Combine(TempRoot, "opened", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);

        try
        {
            var opened = ExtractDirect(resolved.ArchivePath, resolved.Inner, resolved.Index, root,
                resolved.CodePage, password);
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

    private static string ExtractDirect(string archivePath, string inner, int? index, string root,
        int codePage, string? password)
    {
        var normalized = inner.Replace('\\', '/').TrimStart('/');
        var destination = SafeDestination(root, Path.GetFileName(normalized));

        EnsureReadable(archivePath);
        var page = EngineCodePage(archivePath, codePage, password);
        var opened = index is { } at
            ? ArchiveEngine.ExtractEntry(archivePath, at, destination, password, page)
            : ArchiveEngine.ExtractEntry(archivePath, normalized, destination, password, page);

        return opened ?? throw new FileNotFoundException(
            Localization.Get("the_file_is_no_longer_in_the_archive"), inner);
    }

    /// <summary>Maps an archive's virtual directory to a writable temporary workspace.</summary>
    public static async Task<string?> WorkspaceDirectoryAsync(string path, int codePage = 0,
        string? password = null)
    {
        var directory = await WorkspacePathAsync(path, codePage, password);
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
            PathComparison.Comparison);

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

                // One file is read straight out of the archive; the resolver keeps the exact duplicate
                // member and returns a nested archive itself as a temporary file. A folder needs the
                // staging copy the listing already builds for an edit.
                var source = folder
                    ? await WorkspacePathAsync(virtualPath, codePage, password)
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
    public static async Task<string?> WorkspacePathAsync(string path, int codePage = 0, string? password = null)
    {
        if (!TrySplit(path, out var archivePath, out var inner))
            return null;

        var workspace = await EnsureWorkspaceAsync(archivePath, codePage, password);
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
            if (full.Equals(workspace.Root, PathComparison.Comparison))
                return archive;

            var prefix = workspace.Root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
            if (!full.StartsWith(prefix, PathComparison.Comparison))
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
            new(), [], new(), IsEncrypted(archivePath), Describe(archivePath));
        return true;
    }

    /// <summary>
    ///     Rebuilds a staged ZIP into a sibling file and swaps it over the original. A staged ZIP
    ///     that was encrypted stays encrypted with the same password, and an encrypted archive is
    ///     never written back unprotected when its password is unavailable.
    /// </summary>
    public static bool ApplyChanges(string path, out string? error, string? password = null)
    {
        error = null;
        if (!TrySplit(path, out var archivePath, out _)
            || !string.Equals(Path.GetExtension(archivePath), ".zip", StringComparison.OrdinalIgnoreCase))
        {
            error = Localization.Get("applying_edits_is_currently_supported_for_zip_archives");
            return false;
        }

        var fullArchive = Path.GetFullPath(archivePath);
        if (!Workspaces.TryGetValue(fullArchive, out var workspace))
            return true;

        lock (workspace.Gate)
        {
            var encrypted = workspace.Encrypted || IsEncrypted(archivePath);
            var rebuildPassword = workspace.Password is { Length: > 0 }
                ? workspace.Password
                : ResolvePassword(archivePath, password);

            if (encrypted && string.IsNullOrEmpty(rebuildPassword))
            {
                error = Localization.Get("this_archive_is_encrypted_enter_its_password");
                return false;
            }

            var output = Path.Combine(Path.GetDirectoryName(archivePath)!,
                $".{Path.GetFileName(archivePath)}.{Guid.NewGuid():N}.tmp");

            try
            {
                if (encrypted)
                    ArchiveEngine.Create(output, ArchiveFormat.Zip,
                        new CreateOptions("deflate", 6, "aes256", rebuildPassword!), WorkspaceMembers(workspace.Root));
                else
                    ZipFile.CreateFromDirectory(workspace.Root, output, CompressionLevel.Optimal, false,
                        Encoding.UTF8);

                File.Move(output, archivePath, true);
                Workspaces.TryRemove(fullArchive, out _);
                Detected.TryRemove(fullArchive, out _);
                ForgetEncryption(fullArchive);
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

    /// <summary>
    ///     Every file and folder below a workspace root, named the way the archive root holds them.
    ///     Empty folders are kept because a folder member is what preserves them in the rebuilt ZIP.
    /// </summary>
    private static List<ArchiveMember> WorkspaceMembers(string root)
    {
        var members = new List<ArchiveMember>();
        var names = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var options = new EnumerationOptions
        {
            IgnoreInaccessible = true,
            RecurseSubdirectories = false,
            AttributesToSkip = FileAttributes.ReparsePoint
        };

        List<string> Children(string directory) =>
            Try.Run(() => Directory.EnumerateFileSystemEntries(directory, "*", options)
                    .OrderBy(child => child, StringComparer.OrdinalIgnoreCase)
                    .ToList())
                .GetOrElse(_ => []);

        void AddFile(string file, string name)
        {
            if (names.Add(name))
                members.Add(ArchiveMember.File(name, file));
        }

        void AddFolder(string folder, string name)
        {
            if (names.Add(name))
                members.Add(ArchiveMember.Folder(name));

            foreach (var child in Children(folder))
            {
                var childName = $"{name}/{Path.GetFileName(child)}";

                if (Directory.Exists(child))
                    AddFolder(child, childName);
                else if (File.Exists(child))
                    AddFile(child, childName);
            }
        }

        foreach (var child in Children(root))
        {
            var name = Path.GetFileName(child);

            if (Directory.Exists(child))
                AddFolder(child, name);
            else if (File.Exists(child))
                AddFile(child, name);
        }

        return members;
    }

    private static async Task<Workspace> EnsureWorkspaceAsync(string archivePath, int codePage,
        string? password = null)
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

                var encrypted = IsEncrypted(fullArchive);
                var resolved = ResolvePassword(fullArchive, password);

                if (encrypted && string.IsNullOrEmpty(resolved))
                    throw new ArchiveEngineException("PasswordRequired",
                        Localization.Get("this_archive_is_encrypted_enter_its_password"));

                var root = Path.Combine(TempRoot, "edit", Guid.NewGuid().ToString("N"));
                Directory.CreateDirectory(root);
                try
                {
                    Extract(fullArchive, root, codePage, resolved);
                    var workspace = new Workspace(root, encrypted, encrypted ? resolved : null);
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
        if (!destination.Equals(workspace.Root, PathComparison.Comparison)
            && !destination.StartsWith(prefix, PathComparison.Comparison))
            throw new IOException(Localization.Get("the_archive_contains_an_unsafe_path"));

        return destination;
    }

    private static string SafeDestination(string root, string name)
    {
        var destination = Path.GetFullPath(Path.Combine(root, name));
        var prefix = root.TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        if (!destination.StartsWith(prefix, PathComparison.Comparison))
            throw new IOException(Localization.Get("the_archive_contains_an_unsafe_path"));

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

            // An "open as archive" choice only lives while a tab shows that archive. Both the path as
            // given and its full form are dropped, so a differently spelled call still releases it.
            ForcedArchives.TryRemove(path, out _);
            ForcedArchives.TryRemove(full, out _);
            var trimmed = full.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            if (trimmed.Length > 0)
                ForcedArchives.TryRemove(trimmed, out _);

            // Anything extracted from a nested archive belongs to the archive the user opened.
            var owned = new HashSet<string>(PathComparison.Comparer)
            {
                full
            };
            foreach (var (nested, owner) in NestedOwners)
                if (owner.Equals(full, PathComparison.Comparison))
                    owned.Add(nested);

            foreach (var archive in owned)
            {
                if (Workspaces.TryRemove(archive, out var workspace))
                    TryDeleteDirectory(workspace.Root);

                if (OpenedEntries.TryRemove(archive, out var opened))
                    while (opened.TryDequeue(out var directory))
                        TryDeleteDirectory(directory);

                foreach (var key in ExtractedNested.Keys
                             .Where(key => ArchiveOf(key).Equals(archive, PathComparison.Comparison))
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
                     "opened", "nested", "edit", "copied", "volumes"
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

    private static void TryDeleteDirectory(string path) => TreeRemoval.Run(path);

    private static void TryDeleteFile(string path) =>
        Try.Run(() =>
        {
            if (File.Exists(path)) File.Delete(path);
        });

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
        static List<string> Names(ArchiveListing listing) => listing.Entries
            .Select(entry => entry.Name)
            .Where(name => name.Any(character => character > 0x7F))
            .Take(400)
            .ToList();

        var names = Names(ArchiveEngine.List(archivePath, password, 0));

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
            var attempt = Try.Run(() => Quality(Names(ArchiveEngine.List(archivePath, password, candidate))));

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

    private sealed class Workspace(string root, bool encrypted, string? password)
    {
        public string Root { get; } = root;
        public bool Encrypted { get; } = encrypted;
        public string? Password { get; } = password;
        public object Gate { get; } = new();
    }
}