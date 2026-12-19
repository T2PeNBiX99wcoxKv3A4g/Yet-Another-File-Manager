using System.Collections.Concurrent;
using System.Globalization;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using System.Security.Principal;
using System.Text;
using Microsoft.Win32;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Lists and empties deleted items. Windows stores them under
///     <c>$Recycle.Bin\&lt;SID&gt;</c> as an <c>$I…</c> record beside the <c>$R…</c> content;
///     everything else follows the freedesktop.org trash specification, where
///     <c>info/*.trashinfo</c> describes the file stored in <c>files/</c>.
/// </summary>
/// <summary>What an emptying or batch delete is doing, including the entry being removed right now.</summary>
internal sealed record RecycleProgress(
    int Done,
    int Total,
    string? Id,
    string? Name,
    long FilesDone = 0,
    long FilesTotal = 0);

internal enum RecycleListing
{
    /// <summary>The current account's complete recycle bin records.</summary>
    Current,

    /// <summary>Complete recycle bin records from every profile folder.</summary>
    AllAccounts,

    /// <summary>Only leftovers: a record without content or content without a record.</summary>
    Orphans,

    /// <summary>Every entry from every profile, leftovers included; used by operations that look up ids.</summary>
    All
}

internal static class RecycleBin
{
    private const int MaxPathChars = 32 * 1024;

    private const string BitBucketKey = @"Software\Microsoft\Windows\CurrentVersion\Explorer\BitBucket";
    private const string PolicyKey = @"Software\Microsoft\Windows\CurrentVersion\Policies\Explorer";
    private const string TrashInfoSuffix = ".trashinfo";

    /// <summary>
    ///     Denied folders are normal here — the bin of another user, or of a volume with stricter
    ///     permissions — and must simply read as empty instead of failing the whole listing.
    /// </summary>
    private static readonly EnumerationOptions Readable = new()
    {
        IgnoreInaccessible = true,
        RecurseSubdirectories = false,
        AttributesToSkip = FileAttributes.None
    };

    // ---- Windows ----

    /// <summary>The per-user folder Windows itself shows: our SID, not every profile that ever used the volume.</summary>
    [SupportedOSPlatform("windows")]
    private static string? CurrentSid =>
        Try.Run(() => WindowsIdentity.GetCurrent().User?.Value).GetOrNull();

    public static IReadOnlyList<RecycleEntry> List(bool includeOrphans = false,
        CancellationToken cancellationToken = default) =>
        List(includeOrphans ? RecycleListing.All : RecycleListing.Current, cancellationToken);

    public static IReadOnlyList<RecycleEntry> List(RecycleListing listing,
        CancellationToken cancellationToken = default)
    {
        var entries = OperatingSystem.IsWindows()
            ? ListWindows(listing, cancellationToken)
            : OperatingSystem.IsLinux()
                ? ListUnix(listing, cancellationToken)
                : [];

        IEnumerable<RecycleEntry> scoped = listing switch
        {
            RecycleListing.Orphans => entries.Where(entry => entry.IsOrphan),
            RecycleListing.AllAccounts => entries.Where(entry => !entry.IsOrphan),
            _ => entries
        };

        return [.. scoped.Select(WithOwnerName).OrderByDescending(entry => entry.Deleted)];
    }

    /// <summary>
    ///     The rows the app lists: this account's entries and every orphan.
    /// </summary>
    internal static List<RecycleEntry> VisibleEntries(IEnumerable<RecycleEntry> entries) =>
        entries.Where(entry => entry.Removable || entry.IsOrphan).ToList();

    /// <summary>Only leftover rows; this is the exact scope of the elevated orphan report and purge.</summary>
    internal static List<RecycleEntry> OrphanEntries(IEnumerable<RecycleEntry> entries) =>
        entries.Where(entry => entry.IsOrphan).ToList();

    private static readonly ConcurrentDictionary<string, string> OwnerNameCache = new(StringComparer.OrdinalIgnoreCase);

    private static RecycleEntry WithOwnerName(RecycleEntry entry) =>
        entry with { OwnerName = OwnerNameFor(entry.Owner) };

    private static string OwnerNameFor(string? owner)
    {
        if (!OperatingSystem.IsWindows())
            return string.IsNullOrWhiteSpace(owner) ? Environment.UserName : owner;

        return WindowsOwnerNameFor(owner);
    }

    [SupportedOSPlatform("windows")]
    private static string WindowsOwnerNameFor(string? owner)
    {
        if (string.IsNullOrWhiteSpace(owner))
            return OwnerNameCache.GetOrAdd("__current__", static _ =>
                Try.Run(() => WindowsIdentity.GetCurrent().Name).GetOrElse(_ => Environment.UserName));

        return OwnerNameCache.GetOrAdd(owner, static sid =>
            Try.Run(() => new SecurityIdentifier(sid).Translate(typeof(NTAccount)).Value).GetOrElse(_ => sid));
    }

    private static readonly Lock ListingGate = new();
    private static readonly Dictionary<RecycleListing, (long Version, IReadOnlyList<RecycleEntry> Entries)> ListingCache = [];
    private static long _version;
    private static bool _watching;

    /// <summary>Changes whenever the bin contents are believed to differ.</summary>
    public static long Version => Interlocked.Read(ref _version);

    /// <summary>True while a file watcher can announce external changes.</summary>
    public static bool IsWatching => _watching;

    /// <summary>Drops the cached listing; the watcher and our own operations call this.</summary>
    public static void Invalidate()
    {
        Interlocked.Increment(ref _version);

        lock (ListingGate)
            ListingCache.Clear();
    }

    /// <summary>
    ///     Async wrapper: the walk is filesystem-bound and must not block the UI thread. While the
    ///     watcher is running, an unchanged bin answers from the cache instead of walking it again.
    /// </summary>
    public static Task<IReadOnlyList<RecycleEntry>> ListAsync(bool includeOrphans = false,
        CancellationToken cancellationToken = default) =>
        ListAsync(includeOrphans ? RecycleListing.All : RecycleListing.Current, cancellationToken);

    public static Task<IReadOnlyList<RecycleEntry>> ListAsync(RecycleListing listing,
        CancellationToken cancellationToken = default)
    {
        if (_watching)
            EnsureWatching();

        lock (ListingGate)
            if (_watching && ListingCache.TryGetValue(listing, out var cached) && cached.Version == _version)
                return Task.FromResult(cached.Entries);

        return Task.Run(() =>
        {
            var version = _version;
            var entries = List(listing, cancellationToken);

            if (_watching)
                lock (ListingGate)
                    if (version == _version)
                        ListingCache[listing] = (version, entries);

            return entries;
        }, cancellationToken);
    }

    /// <summary>
    ///     Watches every recycle bin the app can see, so an external delete or restore pings the
    ///     window instead of leaving the list to a timer.
    /// </summary>
    public static void StartWatching()
    {
        // An isolated profile does not watch the machine's real recycle bins.
        if (ProfileMode.IsIsolated)
            return;

        lock (WatchGate)
        {
            if (_watching)
                return;

            try
            {
                WatchBins();
            }
            catch (Exception ex)
            {
                Log.Debug(ex, "Could not watch the recycle bin");
            }

            _watching = Watchers.Count > 0;
        }
    }

    private static readonly Lock WatchGate = new();
    private static readonly List<FileSystemWatcher> Watchers = [];
    private static readonly HashSet<string> WatchedRoots = new(StringComparer.OrdinalIgnoreCase);
    private static Timer? _watchDebounce;
    private static long _watchedAt;

    /// <summary>Adds watchers for volumes that appeared after the first setup.</summary>
    private static void EnsureWatching()
    {
        lock (WatchGate)
        {
            var now = Environment.TickCount64;
            if (now < _watchedAt + 30_000)
                return;

            _watchedAt = now;

            try
            {
                WatchBins();
            }
            catch (Exception ex)
            {
                Log.Debug(ex, "Could not refresh the recycle bin watchers");
            }
        }
    }

    private static void WatchBins()
    {
        foreach (var root in WatchRoots().Distinct(StringComparer.OrdinalIgnoreCase))
        {
            if (!Directory.Exists(root) || !WatchedRoots.Add(root))
                continue;

            try
            {
                var watcher = new FileSystemWatcher(root)
                {
                    Filter = "*",
                    IncludeSubdirectories = true,
                    NotifyFilter = NotifyFilters.FileName | NotifyFilters.DirectoryName |
                                   NotifyFilters.LastWrite | NotifyFilters.Size
                };

                watcher.Created += OnWatchEvent;
                watcher.Changed += OnWatchEvent;
                watcher.Deleted += OnWatchEvent;
                watcher.Renamed += OnWatchRenamed;
                watcher.Error += (_, _) => ScheduleWatchChange();
                watcher.EnableRaisingEvents = true;
                Watchers.Add(watcher);
            }
            catch (Exception ex)
            {
                WatchedRoots.Remove(root);
                Log.Debug(ex, "Could not watch {Root}", root);
            }
        }
    }

    private static IEnumerable<string> WatchRoots()
    {
        if (OperatingSystem.IsWindows())
        {
            foreach (var drive in Drives())
            {
                var bin = Path.Combine(drive, "$Recycle.Bin");
                if (Directory.Exists(bin))
                    yield return bin;
            }

            yield break;
        }

        if (!OperatingSystem.IsLinux())
            yield break;

        foreach (var root in TrashRoots())
            if (Directory.Exists(root))
                yield return root;
    }

    private static void OnWatchEvent(object sender, FileSystemEventArgs args)
    {
        // Only the record and its top-level content change the list; files inside a recycled folder
        // do not.
        if (OperatingSystem.IsWindows())
        {
            var name = Path.GetFileName(args.FullPath);

            if (!name.StartsWith("$I", StringComparison.Ordinal) && !name.StartsWith("$R", StringComparison.Ordinal))
                return;
        }

        ScheduleWatchChange();
    }

    private static void OnWatchRenamed(object sender, RenamedEventArgs args) => OnWatchEvent(sender, args);

    private static void ScheduleWatchChange()
    {
        lock (WatchGate)
        {
            _watchDebounce ??= new Timer(_ => PublishWatchChange(), null, Timeout.Infinite, Timeout.Infinite);
            _watchDebounce.Change(300, Timeout.Infinite);
        }
    }

    private static void PublishWatchChange()
    {
        Invalidate();
        Try.Run(() => WindowManager.Instance.Notify("recycle.changed", null))
            .OnFailure(ex => Log.Debug(ex, "Could not announce a recycle bin change"));
    }

    /// <summary>
    ///     Puts one entry back at its original path. Returns false when the stored content is gone
    ///     or the original folder no longer exists.
    /// </summary>
    public static bool Restore(string id) => RestoreTo(id, out _);

    /// <summary>
    ///     Puts one entry back at its target path and answers where it landed; null when the stored
    ///     content is gone or the target folder cannot be used.
    /// </summary>
    internal static bool RestoreTo(string id, out string? destination)
    {
        string? target = null;
        var restored = false;
        try
        {
            target = OperatingSystem.IsWindows()
                ? RestoreWindows(id)
                : OperatingSystem.IsLinux() ? RestoreUnix(id) : null;
            restored = target is not null;
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException)
        {
            RestoreElevationCandidates[id] = 0;
            Log.Debug(exception, "Could not restore recycle bin entry {Id}", id);
        }

        if (restored)
        {
            RestoreElevationCandidates.TryRemove(id, out _);
            Invalidate();
        }

        destination = restored ? target : null;
        return restored;
    }

    private static readonly ConcurrentDictionary<string, byte> RestoreElevationCandidates =
        new(StringComparer.Ordinal);

    /// <summary>Whether a failed restore might succeed in the elevated helper instead of failing again.</summary>
    internal static bool ShouldRetryRestoreElevated(string id)
    {
        if (!OperatingSystem.IsWindows() || !Path.GetFileName(id).StartsWith("$I", StringComparison.Ordinal))
            return false;

        if (RestoreElevationCandidates.ContainsKey(id) || IsOtherProfile(id))
            return true;

        var original = ReadWindowsOriginalPath(id);
        if (string.IsNullOrWhiteSpace(original) || Path.GetDirectoryName(original) is not { } folder
            || !Directory.Exists(folder))
            return false;

        return !Access.CanWriteTo(folder);
    }

    /// <summary>The profile and account the requesting window wants a foreign restore placed under.</summary>
    internal static (string? Home, string? Sid)? RestoreContext { get; set; }

    public static Task<bool> RestoreAsync(string id, CancellationToken cancellationToken = default) =>
        Task.Run(() => Restore(id), cancellationToken);

    /// <summary>
    ///     Whether the entry may go to the recycle bin. Windows lets a policy or a per-volume setting
    ///     turn the bin off, and both mean "delete for good", which the window asks about first. A
    ///     volume without a <c>$Recycle.Bin</c> folder (FAT, a network share) cannot recycle either.
    /// </summary>
    public static bool CanRecycle(string path)
    {
        if (OperatingSystem.IsLinux())
            return CanRecycleUnix(path);

        if (!OperatingSystem.IsWindows())
            return false;

        if (CurrentSid is not { Length: > 0 })
            return false;

        if (RecycleDisabled())
            return false;

        var root = Path.GetPathRoot(path);

        return !string.IsNullOrEmpty(root)
               && Directory.Exists(Path.Combine(root, "$Recycle.Bin"))
               && !VolumeDeletesPermanently(root);
    }

    /// <summary>
    ///     The freedesktop trash is usable when its files/ and info/ folders can be written on the
    ///     same mount as the source. A cross-device fallback to the home trash would fail on move,
    ///     so it is treated as "cannot recycle" and the window asks before deleting for good.
    /// </summary>
    [SupportedOSPlatform("linux")]
    private static bool CanRecycleUnix(string path)
    {
        if (!File.Exists(path) && !Directory.Exists(path))
            return false;

        return Try.Run(() =>
        {
            var root = TrashRootFor(path);
            var sourceMount = MountOf(Path.GetFullPath(path));
            var trashMount = MountOf(root);

            if (sourceMount is not null && trashMount is not null
                                        && !sourceMount.Equals(trashMount, StringComparison.Ordinal))
                return false;

            var files = Path.Combine(root, "files");
            var info = Path.Combine(root, "info");
            EnsurePrivate(files);
            EnsurePrivate(info);

            if (!Directory.Exists(files) || !Directory.Exists(info))
                return false;

            var probe = Path.Combine(files, $".yafm-{Guid.NewGuid():N}");
            File.WriteAllText(probe, "");
            File.Delete(probe);
            return true;
        }).GetOrElse(_ => false);
    }

    /// <summary>
    ///     Puts one entry in the recycle bin of its own volume without going through the shell: the
    ///     content is renamed to <c>$R…</c> and an <c>$I…</c> record beside it keeps the original path.
    ///     That is the same layout Explorer and this app read back, so restore keeps working either way.
    /// </summary>
    public static bool Send(string path) =>
        OperatingSystem.IsWindows()
            ? SendWindows(path)
            : OperatingSystem.IsLinux() && SendUnix(path);

    /// <summary>
    ///     Moves a path into the freedesktop.org trash of the volume that holds it. The home trash is
    ///     used when the volume cannot hold a per-user one; a cross-device move then fails, which the
    ///     caller reports instead of deleting anything for good.
    /// </summary>
    [SupportedOSPlatform("linux")]
    private static bool SendUnix(string path) =>
        Try.Run(() =>
            {
                var source = Path.GetFullPath(path);
                if (!File.Exists(source) && !Directory.Exists(source))
                    return false;

                var root = TrashRootFor(source);
                var files = Path.Combine(root, "files");
                var info = Path.Combine(root, "info");
                EnsurePrivate(files);
                EnsurePrivate(info);

                var name = Path.GetFileName(source);
                if (name.Length == 0)
                    return false;
                var stored = name;

                for (var index = 1;
                     File.Exists(Path.Combine(files, stored))
                     || Directory.Exists(Path.Combine(files, stored))
                     || File.Exists(Path.Combine(info, stored + TrashInfoSuffix));
                     index++)
                    stored = $"{name}.{index}";

                var target = Path.Combine(files, stored);
                var record = Path.Combine(info, stored + TrashInfoSuffix);
                var isDirectory = Directory.Exists(source);

                // The record is created exclusively before the move, as the spec requires; a
                // failure leaves the source untouched, and a crash cannot lose the only name.
                using (var stream = new FileStream(record, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                using (var writer = new StreamWriter(stream, new UTF8Encoding(false)))
                {
                    writer.Write($"[Trash Info]\nPath={TrashPathValue(root, source)}\n" +
                                 $"DeletionDate={DateTime.Now:yyyy-MM-ddTHH:mm:ss}\n");
                }

                try
                {
                    if (isDirectory)
                        Directory.Move(source, target);
                    else
                        File.Move(source, target);
                }
                catch
                {
                    Try.Run(() => File.Delete(record));
                    throw;
                }

                return true;
            }).OnFailure(ex => Log.Warning(ex, "Could not move {Path} to the trash", path))
            .GetOrElse(_ => false);

    /// <summary>The trash folder that belongs to the volume a path lives on.</summary>
    [SupportedOSPlatform("linux")]
    private static string TrashRootFor(string source)
    {
        var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        var homeTrash = HomeTrashRoot();

        var mount = MountOf(source);
        if (mount is null || mount == MountOf(home))
            return homeTrash;

        var uid = geteuid().ToString();
        var sharedTop = Path.Combine(mount, ".Trash");

        // The spec tries the administrator's shared .Trash first, and it must be a real directory
        // with the sticky bit set; otherwise the per-user .Trash-$uid is used instead.
        if (IsSharedTrash(sharedTop))
        {
            var shared = Path.Combine(sharedTop, uid);
            if (TryCreatePrivate(shared))
                return shared;
        }

        var perUser = Path.Combine(mount, $".Trash-{uid}");
        return TryCreatePrivate(perUser) ? perUser : homeTrash;
    }

    [SupportedOSPlatform("linux")]
    private static string HomeTrashRoot() => Path.Combine(LinuxAssociations.DataHome(), "Trash");

    [SupportedOSPlatform("linux")]
    private static bool IsSharedTrash(string path) =>
        Try.Run(() =>
        {
            var info = new DirectoryInfo(path);
            return info.Exists
                   && info.LinkTarget is null
                   && (File.GetUnixFileMode(path) & UnixFileMode.StickyBit) != 0;
        }).GetOrElse(_ => false);

    [SupportedOSPlatform("linux")]
    private static string TrashBaseDirectory(string root)
    {
        var parent = Path.GetDirectoryName(Path.TrimEndingDirectorySeparator(root)) ?? "/";
        return string.Equals(Path.GetFileName(parent), ".Trash", StringComparison.Ordinal)
            ? Path.GetDirectoryName(parent) ?? "/"
            : parent;
    }

    /// <summary>The path stored in a trash record: absolute for the home trash, relative to the mount otherwise.</summary>
    [SupportedOSPlatform("linux")]
    internal static string TrashPathValue(string root, string source)
    {
        if (string.Equals(root, HomeTrashRoot(), StringComparison.Ordinal))
            return EscapeTrashPath(source);

        var relative = Path.GetRelativePath(TrashBaseDirectory(root), source);
        return relative is "." or ".."
               || relative.StartsWith("../", StringComparison.Ordinal)
               || Path.IsPathRooted(relative)
            ? EscapeTrashPath(source)
            : EscapeTrashPath(relative);
    }

    /// <summary>Resolves a record's Path value against the trash root it belongs to.</summary>
    [SupportedOSPlatform("linux")]
    internal static string? TrashOriginalPath(string trashRoot, string storedPath)
    {
        string decoded;

        try
        {
            decoded = Uri.UnescapeDataString(storedPath);
        }
        catch (UriFormatException)
        {
            return null;
        }

        if (decoded.Length == 0 || decoded.Contains('\0'))
            return null;

        if (decoded.StartsWith('/'))
            return decoded;

        var baseDirectory = TrashBaseDirectory(trashRoot);
        var combined = Path.GetFullPath(Path.Combine(baseDirectory, decoded));
        var prefix = baseDirectory.EndsWith('/') ? baseDirectory : baseDirectory + "/";

        return combined.StartsWith(prefix, StringComparison.Ordinal) && combined.Length > prefix.Length
            ? combined
            : null;
    }

    /// <summary>The stored name a <c>.trashinfo</c> file describes, or null when the name is malformed.</summary>
    internal static string? StoredPathName(string infoName)
    {
        if (!infoName.EndsWith(TrashInfoSuffix, StringComparison.Ordinal)
            || infoName.Length <= TrashInfoSuffix.Length)
            return null;

        var name = infoName[..^TrashInfoSuffix.Length];
        return name is "" or "." or ".." ? null : name;
    }

    /// <summary>The mount that holds a path, as <see cref="DriveInfo" /> reports Linux mounts.</summary>
    [SupportedOSPlatform("linux")]
    private static string? MountOf(string path) =>
        DriveInfo.GetDrives()
            .Select(drive => drive.RootDirectory.FullName)
            .Where(root => IsUnder(path, root))
            .OrderByDescending(root => root.Length)
            .FirstOrDefault();

    [SupportedOSPlatform("linux")]
    private static bool IsUnder(string path, string root)
    {
        var prefix = root.EndsWith('/') ? root : root + "/";

        return path == root || path.StartsWith(prefix, StringComparison.Ordinal);
    }

    [SupportedOSPlatform("linux")]
    private static void EnsurePrivate(string directory)
    {
        if (!Directory.Exists(directory))
            TryCreatePrivate(directory);
    }

    [SupportedOSPlatform("linux")]
    private static bool TryCreatePrivate(string directory) =>
        Try.Run(() =>
        {
            var info = new DirectoryInfo(directory);
            if (info.LinkTarget is not null)
                return false;

            if (info.Exists)
                return true;

            Directory.CreateDirectory(directory);
            File.SetUnixFileMode(directory,
                UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return true;
        }).GetOrElse(_ => false);

    /// <summary>The path a <c>.trashinfo</c> record stores: URL-encoded, absolute or relative.</summary>
    [SupportedOSPlatform("linux")]
    internal static string EscapeTrashPath(string path)
    {
        var leading = path.StartsWith('/') ? "/" : "";
        var body = path.TrimStart('/');
        return leading + string.Join("/", body.Split('/').Select(Uri.EscapeDataString));
    }

    [SupportedOSPlatform("linux")]
    [DllImport("libc", EntryPoint = "geteuid")]
    private static extern uint geteuid();

    /// <summary>Runs a whole selection through <see cref="Send" />, one entry at a time.</summary>
    public static Task<bool> SendAsync(string path, CancellationToken cancellationToken = default) =>
        Task.Run(() => Send(path), cancellationToken);

    /// <summary>Permanently removes every entry this account may delete; answers how many could not go.</summary>
    public static int Empty(bool includeOrphans = false) => Empty(includeOrphans, null, null, CancellationToken.None);

    public static int Empty(bool includeOrphans, Action<int, int>? progress) =>
        Empty(includeOrphans, progress, null, CancellationToken.None);

    public static int Empty(bool includeOrphans, Action<int, int>? progress, Action<RecycleProgress>? detail,
        CancellationToken cancellationToken = default) =>
        Try.Run(() => EmptyEntries(EmptyTargets(includeOrphans), progress, cancellationToken, null, detail))
            .OnFailure(ex => Log.Warning(ex, "Could not empty the recycle bin"))
            .GetOrElse(_ => 0);

    /// <summary>
    ///     The rows a normal empty removes: every removable entry in the requested visibility. With
    ///     orphans shown that includes this account's metadata-only and content-only leftovers.
    /// </summary>
    internal static IReadOnlyList<RecycleEntry> EmptyTargets(bool includeOrphans) =>
        List(includeOrphans).Where(entry => entry.Removable).ToList();

    /// <summary>
    ///     The elevated all-profile leftovers an Empty may also include: only orphans owned by other
    ///     profiles. This account's own orphans are already removable without elevation, and normal
    ///     other-profile records are never part of an empty.
    /// </summary>
    internal static IReadOnlyList<RecycleEntry> AdminOrphanTargets(IEnumerable<RecycleEntry> adminEntries,
        bool includeAdminOrphans) =>
        includeAdminOrphans
            ? adminEntries.Where(entry => entry.IsOrphan && !entry.Removable).ToList()
            : [];

    /// <summary>The combined rows an Empty removes, with duplicate ids counted once.</summary>
    internal static IReadOnlyList<RecycleEntry> CombinedEmptyTargets(IReadOnlyList<RecycleEntry> removable,
        IReadOnlyList<RecycleEntry> adminOrphans) =>
        removable.Concat(adminOrphans).DistinctBy(entry => entry.Id, StringComparer.Ordinal).ToList();

    /// <summary>Empties the rows the caller already listed, so a large bin is not scanned twice.</summary>
    public static Task<int> EmptyAsync(IReadOnlyList<RecycleEntry> entries, Action<int, int>? progress,
        CancellationToken cancellationToken = default, List<string>? failedIds = null,
        Action<RecycleProgress>? detail = null) =>
        Task.Run(() => EmptyEntries(entries.Where(entry => entry.Removable).ToList(), progress,
            cancellationToken, failedIds, detail), cancellationToken);

    private static int EmptyEntries(IReadOnlyList<RecycleEntry> entries, Action<int, int>? progress,
        CancellationToken cancellationToken, List<string>? failedIds, Action<RecycleProgress>? detail)
    {
        var failed = 0;
        var done = 0;
        var total = entries.Count;

        foreach (var entry in entries)
        {
            cancellationToken.ThrowIfCancellationRequested();

            var at = done;
            detail?.Invoke(new(at, total, entry.Id, entry.Name));

            // Missing content needs no tree walk; an unknown directory is measured by the native
            // deleter so its file progress can drive the view's progress line.
            var files = entry.IsDirectory ? -1 : 1;
            var id = entry.Id;
            var name = entry.Name;

            if (!Delete(id, cancellationToken, files,
                    (filesDone, filesTotal) =>
                        detail?.Invoke(new(at, total, id, name, filesDone, filesTotal))))
            {
                failed++;
                failedIds?.Add(id);
            }

            progress?.Invoke(++done, total);
            detail?.Invoke(new(done, total, null, null));
        }

        return failed;
    }

    public static Task<int> EmptyAsync(bool includeOrphans = false, CancellationToken cancellationToken = default) =>
        Task.Run(() => Empty(includeOrphans), cancellationToken);

    public static Task<int> EmptyAsync(bool includeOrphans, Action<int, int>? progress,
        CancellationToken cancellationToken = default, Action<RecycleProgress>? detail = null) =>
        Task.Run(() => Empty(includeOrphans, progress, detail, cancellationToken), cancellationToken);

    /// <summary>Deletes one entry's content and its metadata, permanently.</summary>
    /// <param name="files">
    ///     How many files the entry holds when the caller knows: an entry is either one file or a
    ///     whole tree, and only the first is worth unlinking directly.
    /// </param>
    /// <param name="progress">Reports how many files of the stored content are gone, when known.</param>
    public static bool Delete(string id, CancellationToken cancellationToken = default, long files = -1,
        Action<long, long>? progress = null)
    {
        var deleted = Try.Run(() =>
        {
            if (OperatingSystem.IsWindows())
                DeleteWindows(id, cancellationToken, files, progress);
            else if (OperatingSystem.IsLinux())
                DeleteUnix(id, cancellationToken, files, progress);
            else
                throw new PlatformNotSupportedException("The recycle bin needs Windows or Linux.");

            return true;
        }).OnFailure(ex =>
        {
            // A cancelled entry is not a failure to log; the caller reports the stop itself.
            if (!cancellationToken.IsCancellationRequested)
                Log.Warning(ex, "Could not delete recycle bin entry {Id}", id);
        }).GetOrElse(_ => false);

        if (deleted)
            Invalidate();

        return deleted;
    }

    public static Task<bool> DeleteAsync(string id, CancellationToken cancellationToken = default,
        Action<long, long>? progress = null) =>
        Task.Run(() => Delete(id, cancellationToken, -1, progress), cancellationToken);

    /// <summary>Restores several entries, one after the other; answers how many succeeded.</summary>
    public static Task<int> RestoreManyAsync(IReadOnlyList<string> ids, CancellationToken cancellationToken = default) =>
        RestoreManyAsync(ids, null, cancellationToken);

    public static Task<int> RestoreManyAsync(IReadOnlyList<string> ids, Action<int, int>? progress,
        CancellationToken cancellationToken = default, List<string>? failedIds = null,
        List<string>? restoredPaths = null) =>
        Task.Run(() => RunMany(ids, (id, _) =>
        {
            var ok = RestoreTo(id, out var destination);
            if (ok && destination is { Length: > 0 })
                restoredPaths?.Add(destination);

            return (ok, 0L, 0L);
        }, progress, cancellationToken, failedIds, null), cancellationToken);

    /// <summary>Permanently deletes several entries; answers how many succeeded.</summary>
    public static Task<int> DeleteManyAsync(IReadOnlyList<string> ids, CancellationToken cancellationToken = default) =>
        DeleteManyAsync(ids, null, cancellationToken);

    public static Task<int> DeleteManyAsync(IReadOnlyList<string> ids, Action<int, int>? progress,
        CancellationToken cancellationToken = default, List<string>? failedIds = null,
        Action<RecycleProgress>? detail = null) =>
        Task.Run(() => RunMany(ids, (id, report) =>
        {
            var ok = Delete(id, cancellationToken, -1, report);
            return (ok, 0L, 0L);
        }, progress, cancellationToken, failedIds, detail), cancellationToken);

    private static int RunMany(IReadOnlyList<string> ids,
        Func<string, Action<long, long>, (bool Ok, long FilesDone, long FilesTotal)> action,
        Action<int, int>? progress, CancellationToken cancellationToken, List<string>? failedIds,
        Action<RecycleProgress>? detail)
    {
        var done = 0;
        var completed = 0;
        var total = ids.Count;

        foreach (var id in ids)
        {
            cancellationToken.ThrowIfCancellationRequested();

            var at = done;
            detail?.Invoke(new(at, total, id, null));

            var (ok, filesDone, filesTotal) = action(id,
                (fd, ft) => detail?.Invoke(new(at, total, id, null, fd, ft)));
            if (ok)
                completed++;
            else
                failedIds?.Add(id);

            progress?.Invoke(++done, total);
            detail?.Invoke(new(done, total, null, null, filesDone, filesTotal));
        }

        return completed;
    }

    /// <summary>Shows the shell properties of the stored content behind one record.</summary>
    [SupportedOSPlatform("windows")]
    public static Task ShowPropertiesAsync(string id) =>
        id.Length == 0
            ? Task.CompletedTask
            : FileOperations.ShowPropertiesAsync([ContentPath(id)]);

    /// <summary>
    ///     Deletes every leftover in the given listing, ignoring who owns it: a record whose content
    ///     is gone, or content whose record is gone. Used by the elevated helper, which has the
    ///     rights the normal window does not.
    /// </summary>
    public static int PurgeOrphanMetadata(IEnumerable<RecycleEntry> entries,
        CancellationToken cancellationToken = default)
    {
        var removed = 0;

        foreach (var entry in entries.Where(entry => entry.IsOrphan))
        {
            cancellationToken.ThrowIfCancellationRequested();

            // A directory tree needs the native walk; a missing-content record needs no walk at all.
            var files = entry.HasContent && entry.IsDirectory ? -1 : 1;
            if (Delete(entry.Id, cancellationToken, files))
                removed++;
        }

        return removed;
    }

    public static Task<int> PurgeOrphanMetadataAsync(IEnumerable<RecycleEntry> entries,
        CancellationToken cancellationToken = default) =>
        Task.Run(() => PurgeOrphanMetadata(entries, cancellationToken), cancellationToken);

    [SupportedOSPlatform("windows")]
    private static IEnumerable<RecycleEntry> ListWindows(RecycleListing listing, CancellationToken cancellationToken)
    {
        if (CurrentSid is not { Length: > 0 } sid)
            yield break;

        var allProfiles = listing is RecycleListing.AllAccounts or RecycleListing.Orphans or RecycleListing.All;
        var includeOrphans = listing is RecycleListing.Orphans or RecycleListing.All;

        foreach (var root in Drives())
        {
            cancellationToken.ThrowIfCancellationRequested();

            if (!IsReady(root))
                continue;

            foreach (var entry in ListWindowsDrive(root, sid, allProfiles, includeOrphans, cancellationToken))
                yield return entry;
        }
    }

    private static readonly Dictionary<string, (bool Ready, long At)> ReadyCache = [];
    private static readonly Lock ReadyGate = new();
    private static readonly TimeSpan ReadyFor = TimeSpan.FromSeconds(30);

    /// <summary>
    ///     Whether a volume answers. Probing a sleeping network share stalls, so the answer is reused
    ///     briefly; a listing asks once per volume instead of on every drive.
    /// </summary>
    private static bool IsReady(string root)
    {
        var now = Environment.TickCount64;

        lock (ReadyGate)
            if (ReadyCache.TryGetValue(root, out var cached) && now < cached.At + (long)ReadyFor.TotalMilliseconds)
                return cached.Ready;

        var ready = Try.Run(() => new DriveInfo(root).IsReady).GetOrElse(_ => false);

        lock (ReadyGate)
            ReadyCache[root] = (ready, now);

        return ready;
    }

    private static readonly TimeSpan DrivesFor = TimeSpan.FromSeconds(15);
    private static readonly Lock DriveGate = new();
    private static string[] _drives = [];
    private static long _drivesAt;

    /// <summary>
    ///     The volumes to look at. Asking Windows every time stalls a listing while a mapped drive is
    ///     offline, and one recycle action asks more than once.
    /// </summary>
    private static string[] Drives()
    {
        var now = Environment.TickCount64;

        lock (DriveGate)
        {
            if (_drives.Length > 0 && now < _drivesAt + (long)DrivesFor.TotalMilliseconds)
                return _drives;

            _drives = Try.Run(() => DriveInfo.GetDrives().Select(drive => drive.Name).ToArray()).GetOrElse(_ => []);
            _drivesAt = now;
            return _drives;
        }
    }

    /// <summary>
    ///     Explorer only shows the current user's folder. The leftover view is a cleanup tool, so it
    ///     also reads every other profile's records — those are reported as not removable, because
    ///     this account normally cannot write there.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static IReadOnlyList<RecycleEntry> ListWindowsDrive(string root, string sid, bool allProfiles,
        bool includeOrphans, CancellationToken cancellationToken) =>
        Try.Run(() =>
        {
            var bin = new DirectoryInfo(Path.Combine(root, "$Recycle.Bin"));
            if (!bin.Exists)
                return [];

            var folders = allProfiles
                ? bin.EnumerateDirectories("*", Readable).ToList()
                : [new(Path.Combine(bin.FullName, sid))];

            var entries = new ConcurrentBag<RecycleEntry>();
            var options = new ParallelOptions
            {
                CancellationToken = cancellationToken,
                MaxDegreeOfParallelism = Math.Clamp(Environment.ProcessorCount, 2, 8)
            };

            foreach (var folder in folders.Where(folder => folder.Exists))
            {
                // One pass lists both halves: each record is its own $I file, and the content beside
                // it is the $R file with the same suffix.
                List<FileSystemInfo> items;

                try
                {
                    items = folder.EnumerateFileSystemInfos("*", Readable).ToList();
                }
                catch (Exception)
                {
                    // Another profile's bin that cannot be read is simply not listed.
                    continue;
                }

                var records = items
                    .Where(item => item.Name.StartsWith("$I", StringComparison.Ordinal))
                    .ToList();

                Parallel.ForEach(records, options, info =>
                {
                    cancellationToken.ThrowIfCancellationRequested();

                    var read = Try.Run(() => ReadWindowsRecord(info.FullName, includeOrphans, sid))
                        .GetOrNull();

                    if (read?.Entry is not null)
                        entries.Add(read.Entry);
                    else if (read is { Corrupt: true } && includeOrphans)
                        entries.Add(ReadWindowsCorruptRecord(info, sid));
                });

                if (!includeOrphans)
                    continue;

                // Content whose $I record is gone has no original name or date left, but it still
                // takes space; it is the other half of a leftover and belongs in the same view.
                var recorded = records
                    .Select(record => record.Name[2..])
                    .ToHashSet(StringComparer.OrdinalIgnoreCase);

                foreach (var item in items)
                {
                    if (!item.Name.StartsWith("$R", StringComparison.Ordinal) || recorded.Contains(item.Name[2..]))
                        continue;

                    entries.Add(ReadWindowsContentOnly(item, sid));
                }
            }

            return entries.ToList();
        }).GetOrElse(_ => []);

    /// <summary>A stored $R file whose $I record is gone; only the content and its owner folder are left.</summary>
    [SupportedOSPlatform("windows")]
    private static RecycleEntry ReadWindowsContentOnly(FileSystemInfo item, string currentSid)
    {
        var owner = Path.GetFileName(Path.GetDirectoryName(item.FullName));
        var removable = string.Equals(owner, currentSid, StringComparison.OrdinalIgnoreCase);
        var isDirectory = item is DirectoryInfo;
        var size = item is FileInfo file ? Try.Run(() => file.Length).GetOrElse(_ => 0L) : 0;

        // The deletion time lived in the missing record, so it stays unknown and shows as empty.
        return new(item.FullName, item.Name, "", size, 0, isDirectory, true,
            removable ? null : owner, removable, item.FullName, true);
    }

    private sealed record RecordRead(RecycleEntry? Entry, bool Corrupt);

    [SupportedOSPlatform("windows")]
    private static RecordRead ReadWindowsRecord(string infoPath, bool includeOrphans, string currentSid)
    {
        FileStream stream;

        try
        {
            stream = File.OpenRead(infoPath);
        }
        catch (Exception exception) when (exception is FileNotFoundException or DirectoryNotFoundException
                                              or UnauthorizedAccessException or IOException)
        {
            // A record that cannot even be opened is not guessed at: treating it as corrupt could
            // throw away the name of a restorable entry owned by another profile.
            return new(null, false);
        }

        using (stream)
        {
            string? original;
            long size;
            long deleted;

            try
            {
                using var reader = new BinaryReader(stream);
                var version = reader.ReadInt64();
                size = reader.ReadInt64();
                deleted = reader.ReadInt64();

                if (version is not (1 or 2))
                    return new(null, true);

                original = version >= 2 ? ReadVariablePath(reader) : ReadLegacyPath(reader);
            }
            catch (Exception exception) when (exception is IOException or ArgumentException
                                                  or FormatException or OverflowException)
            {
                // A truncated or garbled record is a leftover nobody can restore; it is exposed in
                // the orphan view so cleanup can remove it and its content instead of hiding both.
                return new(null, true);
            }

            if (string.IsNullOrWhiteSpace(original))
                return new(null, true);

            var content = ContentPath(infoPath);
            var state = Inspect(content);

            // Content that cannot be inspected is not a leftover: refusing it keeps the original name of
            // a file that may still be restorable from being thrown away.
            if (state == ContentState.Unknown)
                return new(null, false);

            var isDirectory = state == ContentState.Directory;
            var isOrphan = state == ContentState.Missing;

            // A record without its $R content is a leftover (a partial delete, or another tool that
            // removed one half). Explorer hides those; the interface can ask for them to clean up.
            if (isOrphan && !includeOrphans)
                return new(null, false);

            var owner = Path.GetFileName(Path.GetDirectoryName(infoPath));
            var removable = string.Equals(owner, currentSid, StringComparison.OrdinalIgnoreCase);

            try
            {
                var deletedAt = new DateTimeOffset(DateTime.FromFileTimeUtc(deleted)).ToUnixTimeMilliseconds();

                return new(new RecycleEntry(
                    infoPath,
                    Path.GetFileName(original.TrimEnd('\\', '/')),
                    original,
                    // The size is the one the record already carries; the file does not have to be stat'ed.
                    state == ContentState.Directory ? 0 : size,
                    deletedAt,
                    isDirectory,
                    isOrphan,
                    removable ? null : owner,
                    removable,
                    content,
                    !isOrphan,
                    HasHiddenAttribute(content)), false);
            }
            catch (ArgumentOutOfRangeException)
            {
                return new(null, true);
            }
        }
    }

    [SupportedOSPlatform("windows")]
    private static RecycleEntry ReadWindowsCorruptRecord(FileSystemInfo info, string currentSid)
    {
        var owner = Path.GetFileName(Path.GetDirectoryName(info.FullName));
        var removable = string.Equals(owner, currentSid, StringComparison.OrdinalIgnoreCase);
        var content = ContentPath(info.FullName);
        var state = Inspect(content);

        return new(
            info.FullName,
            info.Name,
            "",
            info is FileInfo file ? Try.Run(() => file.Length).GetOrElse(_ => 0L) : 0,
            0,
            state == ContentState.Directory,
            true,
            removable ? null : owner,
            removable,
            content,
            state is ContentState.File or ContentState.Directory,
            HasHiddenAttribute(content));
    }

    /// <summary>Whether stored content carries the hidden attribute; dotnames are filtered by the interface.</summary>
    private static bool HasHiddenAttribute(string? path) =>
        !string.IsNullOrEmpty(path)
        && Try.Run(() => File.GetAttributes(path).HasFlag(FileAttributes.Hidden)).GetOrElse(_ => false);

    /// <summary>
    ///     Whether the stored content is there. <see cref="ContentState.Unknown" /> means the entry
    ///     exists but cannot be inspected (permissions, a locked volume), which must never be treated
    ///     as "missing": that would throw away the name of a restorable file.
    /// </summary>
    private static ContentState Inspect(string path)
    {
        try
        {
            return File.GetAttributes(path).HasFlag(FileAttributes.Directory)
                ? ContentState.Directory
                : ContentState.File;
        }
        catch (FileNotFoundException)
        {
            return ContentState.Missing;
        }
        catch (DirectoryNotFoundException)
        {
            return ContentState.Missing;
        }
        catch (UnauthorizedAccessException)
        {
            return ContentState.Unknown;
        }
        catch (IOException)
        {
            return ContentState.Unknown;
        }
    }

    /// <summary>The "do not move files to the Recycle Bin" policy, which covers every volume.</summary>
    [SupportedOSPlatform("windows")]
    private static bool RecycleDisabled() =>
        ReadDword(Registry.CurrentUser, PolicyKey, "NoRecycleFiles") == 1
        || ReadDword(Registry.LocalMachine, PolicyKey, "NoRecycleFiles") == 1;

    /// <summary>
    ///     The per-volume switch in the Recycle Bin properties ("don't move files to this drive's
    ///     Recycle Bin"), with the machine-wide value as the fallback.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static bool VolumeDeletesPermanently(string root)
    {
        if (VolumeId(root) is { Length: > 0 } volume)
        {
            var perVolume = ReadDword(Registry.CurrentUser, $"{BitBucketKey}\\Volume\\{volume}", "NukeOnDelete");

            if (perVolume is not null)
                return perVolume == 1;

            var machine = ReadDword(Registry.LocalMachine, $"{BitBucketKey}\\Volume\\{volume}", "NukeOnDelete");

            if (machine is not null)
                return machine == 1;
        }

        return ReadDword(Registry.CurrentUser, BitBucketKey, "NukeOnDelete") == 1
               || ReadDword(Registry.LocalMachine, BitBucketKey, "NukeOnDelete") == 1;
    }

    /// <summary>The <c>{GUID}</c> the Recycle Bin settings use for the volume a path is on.</summary>
    [SupportedOSPlatform("windows")]
    private static string? VolumeId(string root)
    {
        var buffer = new StringBuilder(64);

        if (!GetVolumeNameForVolumeMountPoint(root, buffer, (uint)buffer.Capacity))
            return null;

        var name = buffer.ToString();
        var open = name.IndexOf('{');
        var close = name.LastIndexOf('}');

        return open >= 0 && close > open ? name[open..(close + 1)] : null;
    }

    [SupportedOSPlatform("windows")]
    private static int? ReadDword(RegistryKey hive, string path, string name) =>
        Try.Run(() =>
        {
            using var key = hive.OpenSubKey(path);
            return key?.GetValue(name) is int value ? value : (int?)null;
        }).GetOrNull();

    [SupportedOSPlatform("windows")]
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool GetVolumeNameForVolumeMountPoint(string mountPoint, StringBuilder volumeName,
        uint bufferLength);

    [SupportedOSPlatform("windows")]
    private static bool SendWindows(string path)
    {
        if (!CanRecycle(path) || CurrentSid is not { Length: > 0 } sid)
            return false;

        var root = Path.GetPathRoot(path);
        if (string.IsNullOrEmpty(root))
            return false;

        var bin = Path.Combine(root, "$Recycle.Bin", sid);
        Try.Run(() => Directory.CreateDirectory(bin))
            .OnFailure(ex => Log.Debug(ex, "There is no recycle bin on {Root}", root));

        if (!Directory.Exists(bin))
            return false;

        var directory = Directory.Exists(path);
        var extension = Path.GetExtension(path);
        var size = directory ? 0 : Try.Run(() => new FileInfo(path).Length).GetOrElse(_ => 0L);

        for (var attempt = 0; attempt < 8; attempt++)
        {
            var id = NewId();
            var content = Path.Combine(bin, "$R" + id + extension);
            var info = Path.Combine(bin, "$I" + id + extension);

            if (File.Exists(info) || File.Exists(content) || Directory.Exists(content))
                continue;

            try
            {
                if (directory)
                    Directory.Move(path, content);
                else
                    File.Move(path, content);
            }
            catch (Exception ex)
            {
                Log.Warning(ex, "Could not move {Path} into the recycle bin", path);
                return false;
            }

            try
            {
                WriteWindowsRecord(info, path, size);
                return true;
            }
            catch (Exception ex)
            {
                // Content without its record could never be restored, so put it back.
                Log.Warning(ex, "Could not write the recycle bin record for {Path}", path);

                Try.Run(() => directory
                        ? (Action)(() => Directory.Move(content, path))
                        : () => File.Move(content, path))
                    .OnFailure(back => Log.Error(back, "Could not put {Path} back", path));

                return false;
            }
        }

        return false;
    }

    /// <summary>Version 2 of the record: the size, the deletion time, then the original path.</summary>
    [SupportedOSPlatform("windows")]
    private static void WriteWindowsRecord(string infoPath, string original, long size)
    {
        using var stream = new FileStream(infoPath, FileMode.CreateNew, FileAccess.Write, FileShare.None);
        using var writer = new BinaryWriter(stream, Encoding.Unicode);

        writer.Write(2L);
        writer.Write(size);
        writer.Write(DateTime.UtcNow.ToFileTimeUtc());
        writer.Write(original.Length + 1);
        writer.Write(Encoding.Unicode.GetBytes(original + "\0"));
    }

    /// <summary>
    ///     The 26 letters Windows puts in a record name. Any combination is a valid id, so a random one
    ///     keeps two deletes from ever meeting.
    /// </summary>
    private static string NewId() =>
        string.Create(26, Random.Shared, static (span, random) =>
        {
            for (var index = 0; index < span.Length; index++)
                span[index] = (char)('A' + random.Next(26));
        });

    /// <summary>Whether a Windows record lives in another profile's recycle bin folder.</summary>
    [SupportedOSPlatform("windows")]
    private static bool IsOtherProfile(string infoPath)
    {
        var owner = Path.GetFileName(Path.GetDirectoryName(infoPath));
        var current = RestoreContext?.Sid ?? CurrentSid;
        return owner is { Length: > 0 }
               && !string.Equals(owner, current, StringComparison.OrdinalIgnoreCase);
    }

    /// <summary>Whether one of the shared Users folders is not an individual profile.</summary>
    private static bool IsSharedUsersFolder(string name) =>
        name.Equals("Public", StringComparison.OrdinalIgnoreCase)
        || name.Equals("Default", StringComparison.OrdinalIgnoreCase)
        || name.Equals("Default User", StringComparison.OrdinalIgnoreCase)
        || name.Equals("All Users", StringComparison.OrdinalIgnoreCase);

    private static bool IsSafeRelativeSegment(string segment) =>
        segment.Length > 0
        && segment is not "." and not ".."
        && segment.IndexOfAny(Path.GetInvalidFileNameChars()) < 0
        && segment.IndexOf(':') < 0
        && segment.IndexOf('/') < 0
        && segment.IndexOf('\\') < 0;

    /// <summary>
    ///     A folder outside another account's profile keeps its original location; a file from that
    ///     profile's own tree is remapped into the requesting user's profile, falling back to Downloads.
    /// </summary>
    [SupportedOSPlatform("windows")]
    internal static string OtherProfileRestoreTarget(string original, string currentHome)
    {
        var home = Path.GetFullPath(currentHome).TrimEnd('\\');
        var normalized = original.Replace('/', '\\');
        var parts = normalized.Split('\\', StringSplitOptions.RemoveEmptyEntries);

        if (parts.Length >= 4 && parts[0].EndsWith(':') && parts[0].Length == 2
            && parts[1].Equals("Users", StringComparison.OrdinalIgnoreCase))
        {
            if (IsSharedUsersFolder(parts[2]))
                return original;

            var relative = parts.Skip(3).ToArray();
            if (relative.Length > 0 && relative.All(IsSafeRelativeSegment))
            {
                var candidate = Path.GetFullPath(Path.Combine(home, string.Join('\\', relative)));
                var prefix = home + "\\";
                if (candidate.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                    return candidate;
            }
        }

        // Anything outside a user profile (game folders, tools, other drives) goes back to where
        // it came from; only malformed or traversing paths fall back to the current Downloads.
        if (parts.Length > 1 && parts[0].EndsWith(':') && parts[0].Length == 2
            && parts.Skip(1).All(IsSafeRelativeSegment))
            return original;

        var name = Path.GetFileName(normalized.TrimEnd('\\'));
        if (!IsSafeRelativeSegment(name))
            name = "item";

        return Path.Combine(home, "Downloads", name);
    }

    [SupportedOSPlatform("windows")]
    private static string? RestoreWindows(string infoPath)
    {
        // Content whose record is gone has no original path to go back to.
        if (Path.GetFileName(infoPath).StartsWith("$R", StringComparison.Ordinal))
            return null;

        // Another profile's files and record need the administrator token; the caller retries the
        // whole entry in the elevated helper instead of moving content and then failing on ACLs.
        var otherProfile = IsOtherProfile(infoPath);
        if (otherProfile && !ElevatedOperation.IsHelper)
            return null;

        if (ReadWindowsOriginalPath(infoPath) is not { Length: > 0 } original)
            return null;

        var content = ContentPath(infoPath);
        if (!Directory.Exists(content) && !File.Exists(content))
            return null;

        var currentHome = RestoreContext?.Home is { Length: > 0 } requestedHome
            ? requestedHome
            : Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        var target = otherProfile
            ? OtherProfileRestoreTarget(original, currentHome)
            : UniqueTarget(original);
        if (Path.GetDirectoryName(target) is not { } folder)
            return null;

        if (otherProfile)
        {
            var sharedLocation = string.Equals(Path.GetFullPath(target), Path.GetFullPath(original),
                StringComparison.OrdinalIgnoreCase);
            if (sharedLocation && !Directory.Exists(folder))
                return null;
            if (!sharedLocation)
                Directory.CreateDirectory(folder);
        }
        else if (!Directory.Exists(folder))
        {
            return null;
        }

        target = UniqueTarget(target);
        var directory = Directory.Exists(content);
        if (string.Equals(Path.GetPathRoot(content), Path.GetPathRoot(target), StringComparison.OrdinalIgnoreCase))
        {
            if (directory)
                Directory.Move(content, target);
            else
                File.Move(content, target);
        }
        else
        {
            if (!FileTransfer.CopyToAsync(content, target, CancellationToken.None).GetAwaiter().GetResult())
                return null;

            if (!TreeRemoval.Run(content, CancellationToken.None, directory ? -1 : 1))
            {
                Try.Run(() =>
                {
                    if (directory)
                        Directory.Delete(target, true);
                    else
                        File.Delete(target);
                });
                return null;
            }
        }

        if (!TreeRemoval.Run(infoPath, CancellationToken.None, 1))
            throw new IOException($"{Path.GetFileName(infoPath)} could not be removed after restoring");

        return target;
    }

    [SupportedOSPlatform("windows")]
    private static void DeleteWindows(string infoPath, CancellationToken cancellationToken, long files,
        Action<long, long>? progress)
    {
        cancellationToken.ThrowIfCancellationRequested();

        // A content-only leftover has no record to remove; its id is the $R path itself.
        if (Path.GetFileName(infoPath).StartsWith("$R", StringComparison.Ordinal))
        {
            DeletePathIfPresent(infoPath, cancellationToken, files, progress);
            return;
        }

        DeletePathIfPresent(ContentPath(infoPath), cancellationToken, files, progress);
        cancellationToken.ThrowIfCancellationRequested();

        // Records carry hidden/system attributes and can be read-only; the serial remover clears
        // them, and a record that vanished in the meantime is already gone.
        if (!TreeRemoval.Run(infoPath, cancellationToken, 1))
            throw new IOException($"{Path.GetFileName(infoPath)} could not be deleted");
    }

    /// <summary>
    ///     Only content that is actually there needs deleting. A metadata-only orphan has no $R
    ///     content, so its record must still be removed instead of failing on the missing path.
    /// </summary>
    private static void DeletePathIfPresent(string path, CancellationToken cancellationToken, long files,
        Action<long, long>? progress)
    {
        if (Inspect(path) == ContentState.Missing)
            return;

        if (!TreeRemoval.Run(path, cancellationToken, files, progress))
            throw new IOException($"{Path.GetFileName(path)} could not be deleted completely");
    }

    /// <summary>The <c>$R…</c> file that belongs to an <c>$I…</c> record: same name, one letter apart.</summary>
    [SupportedOSPlatform("windows")]
    private static string ContentPath(string infoPath) =>
        Path.Combine(Path.GetDirectoryName(infoPath)!, "$R" + Path.GetFileName(infoPath)[2..]);

    [SupportedOSPlatform("windows")]
    private static string? ReadWindowsOriginalPath(string infoPath) =>
        Try.Run(() =>
        {
            using var reader = new BinaryReader(File.OpenRead(infoPath));

            var version = reader.ReadInt64();
            reader.ReadInt64();
            reader.ReadInt64();

            return version >= 2 ? ReadVariablePath(reader) : ReadLegacyPath(reader);
        }).GetOrNull();

    /// <summary>Version 2 stores the length in characters (including the terminator) before the path.</summary>
    private static string? ReadVariablePath(BinaryReader reader)
    {
        var length = reader.ReadInt32();
        if (length is <= 0 or > MaxPathChars)
            return null;

        var bytes = reader.ReadBytes(length * 2);
        return bytes.Length == length * 2 ? Encoding.Unicode.GetString(bytes).TrimEnd('\0') : null;
    }

    /// <summary>The original layout reserved a fixed 260-character buffer for the path.</summary>
    private static string ReadLegacyPath(BinaryReader reader) =>
        Encoding.Unicode.GetString(reader.ReadBytes(520)).TrimEnd('\0');

    // ---- freedesktop.org trash ----

    [SupportedOSPlatform("linux")]
    private static IEnumerable<RecycleEntry> ListUnix(RecycleListing listing, CancellationToken cancellationToken)
    {
        var allProfiles = listing is RecycleListing.AllAccounts or RecycleListing.Orphans or RecycleListing.All;
        var includeOrphans = listing is RecycleListing.Orphans or RecycleListing.All;

        foreach (var root in TrashRoots().Distinct(StringComparer.Ordinal))
        {
            if (!allProfiles && !IsOwnTrashRoot(root))
                continue;

            cancellationToken.ThrowIfCancellationRequested();

            foreach (var entry in ListTrashRoot(root, includeOrphans))
                yield return entry;
        }
    }

    /// <summary>
    ///     The home trash, plus the per-volume trash of every mounted filesystem. Volumes use
    ///     <c>.Trash-&lt;uid&gt;</c>, or a shared <c>.Trash</c> with a folder per user.
    /// </summary>
    [SupportedOSPlatform("linux")]
    private static IEnumerable<string> TrashRoots()
    {
        yield return HomeTrashRoot();

        foreach (var drive in DriveInfo.GetDrives())
        {
            var mount = drive.RootDirectory.FullName;

            foreach (var folder in Try.Run(() => Directory.GetDirectories(mount, ".Trash-*", Readable))
                         .GetOrElse(_ => []))
                if (new DirectoryInfo(folder).LinkTarget is null)
                    yield return folder;

            var shared = new DirectoryInfo(Path.Combine(mount, ".Trash"));
            if (!shared.Exists || shared.LinkTarget is not null)
                continue;

            foreach (var folder in Try.Run(() => Directory.GetDirectories(shared.FullName, "*", Readable))
                         .GetOrElse(_ => []))
                if (new DirectoryInfo(folder).LinkTarget is null)
                    yield return folder;
        }
    }

    /// <summary>Only this account's home and per-user volume trashes are removable here.</summary>
    [SupportedOSPlatform("linux")]
    private static bool IsOwnTrashRoot(string root)
    {
        var trimmed = root.TrimEnd('/');
        var name = Path.GetFileName(trimmed);
        var uid = geteuid().ToString();

        if (name.StartsWith(".Trash-", StringComparison.Ordinal))
            return name == ".Trash-" + uid;

        return !string.Equals(Path.GetFileName(Path.GetDirectoryName(trimmed)), ".Trash", StringComparison.Ordinal)
               || name == uid;
    }

    [SupportedOSPlatform("linux")]
    private static IReadOnlyList<RecycleEntry> ListTrashRoot(string root, bool includeOrphans) =>
        Try.Run(() =>
        {
            var info = new DirectoryInfo(Path.Combine(root, "info"));
            var files = Path.Combine(root, "files");
            var removable = IsOwnTrashRoot(root);
            var owner = removable ? null : Path.GetFileName(root.TrimEnd('/'));
            var infos = info.Exists
                ? Try.Run(() => info.EnumerateFiles("*" + TrashInfoSuffix, Readable)
                        .Where(file => StoredPathName(file.Name) is not null)
                        .ToList())
                    .GetOrElse(_ => [])
                : [];
            var entries = new List<RecycleEntry>();

            foreach (var file in infos)
            {
                var read = Try.Run(() => ReadTrashInfo(file, files, includeOrphans, removable, owner))
                    .GetOrNull();

                if (read?.Entry is not null)
                    entries.Add(read.Entry);
                else if (read is { Corrupt: true } && includeOrphans)
                    entries.Add(ReadTrashCorruptRecord(file, files, removable, owner));
            }

            if (!includeOrphans || !Directory.Exists(files))
                return entries;

            // The other half of a leftover: stored content whose .trashinfo record is gone.
            var recorded = infos
                .Select(file => StoredPathName(file.Name)!)
                .ToHashSet(StringComparer.Ordinal);

            foreach (var item in new DirectoryInfo(files).EnumerateFileSystemInfos("*", Readable))
            {
                if (recorded.Contains(item.Name))
                    continue;

                var size = item is FileInfo file ? Try.Run(() => file.Length).GetOrElse(_ => 0L) : 0;
                entries.Add(new(item.FullName, item.Name, "", size, 0, item is DirectoryInfo, true,
                    owner, removable, item.FullName, true));
            }

            return entries;
        }).GetOrElse(_ => []);

    private sealed record TrashRead(RecycleEntry? Entry, bool Corrupt);

    [SupportedOSPlatform("linux")]
    private static TrashRead ReadTrashInfo(FileInfo info, string filesRoot, bool includeOrphans,
        bool removable, string? owner)
    {
        Dictionary<string, string> values;

        try
        {
            values = ReadTrashInfoValues(info.FullName);
        }
        catch (Exception exception) when (exception is FileNotFoundException or DirectoryNotFoundException
                                              or UnauthorizedAccessException)
        {
            return new(null, false);
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException
                                              or ArgumentException)
        {
            return new(null, true);
        }

        if (StoredPathName(info.Name) is null)
            return new(null, true);

        if (values.GetValueOrDefault("Path") is not { Length: > 0 } path)
            return new(null, true);

        var trashRoot = Path.GetDirectoryName(Path.GetDirectoryName(info.FullName)) ?? "/";
        var original = TrashOriginalPath(trashRoot, path);
        if (string.IsNullOrWhiteSpace(original))
            return new(null, true);

        var stored = StoredPath(info, filesRoot);
        var state = Inspect(stored);

        // Same rule as on Windows: something that exists but cannot be inspected is not a leftover.
        if (state == ContentState.Unknown)
            return new(null, false);

        var isDirectory = state == ContentState.Directory;
        var isOrphan = state == ContentState.Missing;

        if (isOrphan && !includeOrphans)
            return new(null, false);

        var deleted = values.GetValueOrDefault("DeletionDate") is { Length: > 0 } value
                      && DateTime.TryParse(value, CultureInfo.InvariantCulture, DateTimeStyles.AssumeLocal,
                          out var moment)
            ? new DateTimeOffset(moment).ToUnixTimeMilliseconds()
            : 0;

        return new(new RecycleEntry(
            info.FullName,
            Path.GetFileName(original.TrimEnd('/')),
            original,
            state == ContentState.File ? new FileInfo(stored).Length : 0,
            deleted,
            isDirectory,
            isOrphan,
            owner,
            removable,
            stored,
            !isOrphan,
            HasHiddenAttribute(stored)), false);
    }

    [SupportedOSPlatform("linux")]
    private static RecycleEntry ReadTrashCorruptRecord(FileInfo info, string filesRoot, bool removable,
        string? owner)
    {
        var stored = StoredPath(info, filesRoot);
        var state = Inspect(stored);

        return new(
            info.FullName,
            info.Name[..^TrashInfoSuffix.Length],
            "",
            state == ContentState.File ? Try.Run(() => new FileInfo(stored).Length).GetOrElse(_ => 0L) : 0,
            0,
            state == ContentState.Directory,
            true,
            owner,
            removable,
            stored,
            state is ContentState.File or ContentState.Directory,
            HasHiddenAttribute(stored));
    }

    [SupportedOSPlatform("linux")]
    private static string? RestoreUnix(string infoPath)
    {
        // Content whose record is gone has no original path to go back to.
        if (IsUnixContent(infoPath) || StoredPathName(Path.GetFileName(infoPath)) is null)
            return null;

        var original = ReadTrashInfoPath(infoPath);
        if (string.IsNullOrWhiteSpace(original))
            return null;

        var stored = StoredPath(new(infoPath), TrashFilesRoot(infoPath));
        if (!Directory.Exists(stored) && !File.Exists(stored))
            return null;

        var target = UniqueTarget(original);
        if (Path.GetDirectoryName(target) is not { } folder || !Directory.Exists(folder))
            return null;

        if (Directory.Exists(stored))
            Directory.Move(stored, target);
        else
            File.Move(stored, target);

        File.Delete(infoPath);
        return target;
    }

    [SupportedOSPlatform("linux")]
    private static void DeleteUnix(string infoPath, CancellationToken cancellationToken, long files,
        Action<long, long>? progress)
    {
        cancellationToken.ThrowIfCancellationRequested();

        // Content-only leftovers carry the stored path as their id; records carry the .trashinfo path.
        if (IsUnixContent(infoPath))
        {
            DeletePathIfPresent(infoPath, cancellationToken, files, progress);
            return;
        }

        if (StoredPathName(Path.GetFileName(infoPath)) is null)
            throw new IOException($"{Path.GetFileName(infoPath)} is not a valid trash record.");

        DeletePathIfPresent(StoredPath(new(infoPath), TrashFilesRoot(infoPath)), cancellationToken, files,
            progress);
        cancellationToken.ThrowIfCancellationRequested();

        if (!TreeRemoval.Run(infoPath, cancellationToken, 1))
            throw new IOException($"{Path.GetFileName(infoPath)} could not be deleted");
    }

    /// <summary>Whether a recycle-bin id is stored content rather than a <c>.trashinfo</c> record.</summary>
    [SupportedOSPlatform("linux")]
    private static bool IsUnixContent(string id) =>
        string.Equals(Path.GetFileName(Path.GetDirectoryName(id)), "files", StringComparison.Ordinal);

    /// <summary>
    ///     The stored name is the info file's name without the suffix, which is not always the
    ///     original file name: a second "report.txt" is stored as "report.txt.2".
    /// </summary>
    [SupportedOSPlatform("linux")]
    private static string StoredPath(FileInfo info, string filesRoot) =>
        StoredPathName(info.Name) is { } name
            ? Path.Combine(filesRoot, name)
            : throw new IOException($"{info.Name} is not a valid trash record.");

    [SupportedOSPlatform("linux")]
    private static string TrashFilesRoot(string infoPath) =>
        Path.Combine(Path.GetDirectoryName(Path.GetDirectoryName(infoPath))!, "files");

    [SupportedOSPlatform("linux")]
    private static string? ReadTrashInfoPath(string infoPath)
    {
        var root = Path.GetDirectoryName(Path.GetDirectoryName(infoPath)) ?? "";
        return ReadTrashInfoValues(infoPath).GetValueOrDefault("Path") is { Length: > 0 } path
            ? TrashOriginalPath(root, path)
            : null;
    }

    [SupportedOSPlatform("linux")]
    private static long ReadTrashInfoDate(string infoPath) =>
        ReadTrashInfoValues(infoPath).GetValueOrDefault("DeletionDate") is { Length: > 0 } value
        && DateTime.TryParse(value, CultureInfo.InvariantCulture, DateTimeStyles.AssumeLocal, out var moment)
            ? new DateTimeOffset(moment).ToUnixTimeMilliseconds()
            : 0;

    [SupportedOSPlatform("linux")]
    private static Dictionary<string, string> ReadTrashInfoValues(string infoPath)
    {
        var values = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

        foreach (var line in File.ReadLines(infoPath))
        {
            var separator = line.IndexOf('=');
            if (separator <= 0 || line.StartsWith('['))
                continue;

            values.TryAdd(line[..separator].Trim(), line[(separator + 1)..].Trim());
        }

        return values;
    }

    /// <summary>Restoring onto an existing name gets the usual "name (2)" suffix instead of failing.</summary>
    private static string UniqueTarget(string original)
    {
        if (!File.Exists(original) && !Directory.Exists(original))
            return original;

        var folder = Path.GetDirectoryName(original) ?? string.Empty;
        var name = Path.GetFileNameWithoutExtension(original);
        var extension = Path.GetExtension(original);

        for (var index = 2; index < 1000; index++)
        {
            var candidate = Path.Combine(folder, $"{name} ({index}){extension}");
            if (!File.Exists(candidate) && !Directory.Exists(candidate))
                return candidate;
        }

        return original;
    }

    private enum ContentState
    {
        Missing,
        File,
        Directory,
        Unknown
    }
}
