using System.Diagnostics;
using System.Globalization;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using System.Security;
using System.Text;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Finds the programs that currently hold files, loaded images or folders open. The interface asks
///     for this only for the rows it is showing, in one batch per view, and caches the answers.
/// </summary>
/// <remarks>
///     Windows: a file is probed for a delete-sharing conflict first; only conflicting files and
///     executable images (which Windows maps without a conflicting file handle) are resolved through
///     Restart Manager. Folders also probe their immediate children because a locked child blocks a
///     folder cut/delete, and running images inside the folder come from the process image scan.
///     Restart Manager cannot register directories or name a process that holds only a directory
///     handle; such a folder is omitted unless another probe names a program. Only immediate children
///     (up to <see cref="DirectoryChildProbeLimit" /> per folder and a batch budget) are probed, not
///     whole trees. Loaded modules that Restart Manager misses are not covered by a module scan, which
///     would make large batches slow.
///     Linux: one /proc pass matches target inodes against open file descriptors and mapped files,
///     canonical paths against cwd/exe and folders by prefix, and /proc/locks against held locks.
/// </remarks>
internal static unsafe partial class FileUsageService
{
    private const int RestartManagerBatchSize = 64;
    private const int DirectoryChildProbeLimit = 32;
    private const int DirectoryProbeBudget = 512;

    private const int ErrorMoreData = 234;
    private const int ErrorFileNotFound = 2;
    private const int ErrorPathNotFound = 3;

    /// <summary>Checks which of the given paths are held by another program.</summary>
    public static Task<InUsePayload> CheckAsync(IReadOnlyList<string>? paths,
        CancellationToken cancellationToken = default)
    {
        if (paths is not { Count: > 0 })
            return Task.FromResult(new InUsePayload([]));

        return Task.Run(() => new InUsePayload(Check(paths, cancellationToken)), cancellationToken);
    }

    private static List<InUseEntry> Check(IReadOnlyList<string> paths, CancellationToken cancellationToken)
    {
        var targets = CollectTargets(paths);
        if (targets.Count == 0)
            return [];

        try
        {
            if (OperatingSystem.IsWindows())
                CheckWindows(targets, cancellationToken);
            else if (OperatingSystem.IsLinux())
                CheckLinux(targets, cancellationToken);
            else
                return [];
        }
        catch (OperationCanceledException)
        {
            throw;
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not check whether the paths are in use");
        }

        return BuildEntries(targets);
    }

    private static List<Target> CollectTargets(IReadOnlyList<string> paths)
    {
        var targets = new List<Target>();
        var byPath = new Dictionary<string, Target>(PathComparison.Comparer);

        foreach (var raw in paths)
        {
            if (string.IsNullOrWhiteSpace(raw))
                continue;

            var trimmed = raw.Trim();
            var directory = Directory.Exists(trimmed);
            if (!directory && !File.Exists(trimmed))
                continue;

            var full = NormalizePath(SafeFullPath(trimmed), directory);
            if (!byPath.TryGetValue(full, out var target))
            {
                target = new Target(full, directory);
                byPath[full] = target;
                targets.Add(target);
            }

            if (!target.RawPaths.Contains(raw, StringComparer.Ordinal))
                target.RawPaths.Add(raw);
        }

        return targets;
    }

    private static List<InUseEntry> BuildEntries(List<Target> targets)
    {
        var entries = new List<InUseEntry>();

        foreach (var target in targets)
        {
            var processes = target.Programs.Values
                .Where(program => program.Id != Environment.ProcessId)
                .OrderBy(program => program.Name, StringComparer.OrdinalIgnoreCase)
                .ThenBy(program => program.Id)
                .ToList();

            if (processes.Count == 0)
                continue;

            foreach (var raw in target.RawPaths)
                entries.Add(new InUseEntry(raw, target.Directory, processes));
        }

        return entries;
    }

    private static string SafeFullPath(string path)
    {
        try
        {
            return Path.GetFullPath(path);
        }
        catch (Exception ex) when (ex is ArgumentException or NotSupportedException or PathTooLongException or IOException)
        {
            return path;
        }
    }

    private static string NormalizePath(string path, bool directory)
    {
        if (!directory || path.Length == 0)
            return path;

        var root = Path.GetPathRoot(path) ?? "";
        var trimmed = path.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        return trimmed.Length == 0 || trimmed.Length < root.Length ? (root.Length > 0 ? root : path) : trimmed;
    }

    private sealed class Target(string full, bool directory)
    {
        public string Full { get; } = full;
        public bool Directory { get; } = directory;
        public List<string> RawPaths { get; } = [];
        public Dictionary<int, RunningProgram> Programs { get; } = [];

        public string WindowsLongPath { get; set; } = full;
        public string LinuxPath { get; set; } = full;
        public ulong LinuxDevice { get; set; }
        public ulong LinuxInode { get; set; }
    }

    // ---------------------------------------------------------------- Windows

    [SupportedOSPlatform("windows")]
    private static void CheckWindows(List<Target> targets, CancellationToken cancellationToken)
    {
        var candidates = new List<string>();
        var candidateSet = new HashSet<string>(PathComparison.Comparer);
        var childToParents = new Dictionary<string, List<Target>>(PathComparison.Comparer);
        var probeBudget = DirectoryProbeBudget;

        void AddCandidate(string path)
        {
            if (candidateSet.Add(path))
                candidates.Add(path);
        }

        foreach (var target in targets)
        {
            cancellationToken.ThrowIfCancellationRequested();
            target.WindowsLongPath = LongPath(target.Full);

            if (target.Directory)
            {
                // A locked directory handle itself is only detectable here; Restart Manager cannot
                // name its holder, so it still needs a named holder from a child or running image.
                _ = ProbeBlocked(target.Full, true);

                if (probeBudget <= 0)
                    continue;

                var probed = 0;

                try
                {
                    foreach (var child in Directory.EnumerateFileSystemEntries(target.Full))
                    {
                        if (probed >= DirectoryChildProbeLimit || probeBudget <= 0)
                            break;

                        probed++;
                        probeBudget--;

                        var childIsDirectory = Directory.Exists(child);
                        if (!ProbeBlocked(child, childIsDirectory) || childIsDirectory)
                            continue;

                        var childFull = LongPath(SafeFullPath(child));
                        AddCandidate(childFull);

                        if (!childToParents.TryGetValue(childFull, out var parents))
                            childToParents[childFull] = parents = [];
                        parents.Add(target);
                    }
                }
                catch (Exception ex) when (ex is UnauthorizedAccessException or IOException or SecurityException)
                {
                    Log.Debug(ex, "Could not probe the children of {Path}", target.Full);
                }
            }
            else
            {
                var blocked = ProbeBlocked(target.Full, false);

                // Image sections (a running exe or loaded dll) do not conflict with a delete-sharing
                // probe, so executable images always go to Restart Manager.
                if (blocked || IsImageFile(target.Full))
                    AddCandidate(target.WindowsLongPath);
            }
        }

        cancellationToken.ThrowIfCancellationRequested();

        var appNames = new Dictionary<int, string>();
        var holders = ResolveRestartManager(candidates, appNames, cancellationToken);
        var programCache = new Dictionary<int, RunningProgram>();
        var self = Environment.ProcessId;

        RunningProgram Resolve(int id)
        {
            if (programCache.TryGetValue(id, out var cached))
                return cached;

            var image = ProcessImagePath(id);
            RunningProgram program;

            if (image is { Length: > 0 })
            {
                var longImage = LongPath(image);
                program = new RunningProgram(Path.GetFileNameWithoutExtension(longImage), id, longImage);
            }
            else
            {
                appNames.TryGetValue(id, out var app);
                var name = string.IsNullOrWhiteSpace(app) ? $"PID {id}" : Path.GetFileNameWithoutExtension(app);
                program = new RunningProgram(name, id, "");
            }

            programCache[id] = program;
            return program;
        }

        foreach (var target in targets)
        {
            if (target.Directory || !holders.TryGetValue(target.WindowsLongPath, out var pids))
                continue;

            foreach (var pid in pids)
            {
                if (pid == self)
                    continue;
                target.Programs[pid] = Resolve(pid);
            }
        }

        foreach (var (child, parents) in childToParents)
        {
            if (!holders.TryGetValue(child, out var pids))
                continue;

            foreach (var pid in pids)
            {
                if (pid == self)
                    continue;
                var program = Resolve(pid);
                foreach (var parent in parents)
                    parent.Programs[pid] = program;
            }
        }

        cancellationToken.ThrowIfCancellationRequested();
        CheckRunningImages(targets, self);
    }

    [SupportedOSPlatform("windows")]
    private static void CheckRunningImages(List<Target> targets, int self)
    {
        var needsImages = targets.Any(target => target.Directory || IsExeFile(target.Full));
        if (!needsImages)
            return;

        foreach (var (program, image) in RunningImages())
        {
            if (program.Id == self)
                continue;

            foreach (var target in targets)
            {
                if (target.Directory)
                {
                    if (IsInside(image, target.WindowsLongPath))
                        target.Programs[program.Id] = program;
                }
                else if (IsExeFile(target.Full)
                         && image.Equals(target.WindowsLongPath, PathComparison.Comparison))
                {
                    target.Programs[program.Id] = program;
                }
            }
        }
    }

    /// <summary>
    ///     Probes whether the path can be opened with delete access while sharing everything. A
    ///     conflicting open handle fails with a sharing/lock violation; a missing path is not a lock.
    ///     Read-only or protected paths also fail and are treated as candidates so Restart Manager can
    ///     decide whether a process really holds them.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static bool ProbeBlocked(string path, bool directory)
    {
        const uint deleteAccess = 0x00010000;
        const uint shareAll = 0x00000001 | 0x00000002 | 0x00000004;
        const uint openExisting = 3;
        const uint backupSemantics = 0x02000000;

        var handle = CreateFileW(path, deleteAccess, shareAll, IntPtr.Zero, openExisting,
            directory ? backupSemantics : 0, IntPtr.Zero);

        if (handle == new IntPtr(-1))
        {
            var error = Marshal.GetLastWin32Error();
            return error is not (ErrorFileNotFound or ErrorPathNotFound);
        }

        CloseHandle(handle);
        return false;
    }

    [SupportedOSPlatform("windows")]
    private static Dictionary<string, HashSet<int>> ResolveRestartManager(List<string> candidates,
        Dictionary<int, string> appNames, CancellationToken cancellationToken)
    {
        var holders = new Dictionary<string, HashSet<int>>(PathComparison.Comparer);
        if (candidates.Count == 0)
            return holders;

        foreach (var range in candidates.Chunk(RestartManagerBatchSize))
        {
            cancellationToken.ThrowIfCancellationRequested();
            var chunk = range.ToList();
            var pids = QueryRestartManager(chunk, appNames);
            if (pids.Count == 0)
                continue;

            AttributeRestartManager(chunk, pids, holders, appNames, cancellationToken);
        }

        return holders;
    }

    /// <summary>
    ///     RmGetList reports the union of processes using every registered resource, so a batch answer
    ///     does not say which path each process holds. Split a non-empty batch in halves and query
    ///     again until each path has its own holders; empty halves stop at once.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static void AttributeRestartManager(IReadOnlyList<string> paths, HashSet<int> pids,
        Dictionary<string, HashSet<int>> holders, Dictionary<int, string> appNames,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (pids.Count == 0)
            return;

        if (paths.Count == 1)
        {
            holders[paths[0]] = pids;
            return;
        }

        var middle = paths.Count / 2;
        var left = paths.Take(middle).ToList();
        var right = paths.Skip(middle).ToList();

        var leftPids = QueryRestartManager(left, appNames);
        AttributeRestartManager(left, leftPids, holders, appNames, cancellationToken);

        var rightPids = QueryRestartManager(right, appNames);
        AttributeRestartManager(right, rightPids, holders, appNames, cancellationToken);
    }

    [SupportedOSPlatform("windows")]
    private static HashSet<int> QueryRestartManager(IReadOnlyList<string> paths, Dictionary<int, string> appNames)
    {
        var pids = new HashSet<int>();
        var key = new StringBuilder(64);
        var status = RmStartSession(out var session, 0, key);

        if (status != 0)
        {
            Log.Debug("Restart Manager could not start a session: {Status}", status);
            return pids;
        }

        try
        {
            status = RmRegisterResources(session, (uint)paths.Count, [.. paths], 0, null, 0, null);
            if (status != 0)
            {
                Log.Debug("Restart Manager could not register resources: {Status}", status);
                return pids;
            }

            uint needed = 0;
            uint count = 0;
            uint reasons = 0;
            status = RmGetList(session, out needed, ref count, null, ref reasons);

            for (var attempt = 0; attempt < 4 && status == ErrorMoreData && needed > 0; attempt++)
            {
                var infos = new RmProcessInfo[needed];
                count = needed;
                status = RmGetList(session, out needed, ref count, infos, ref reasons);

                if (status != 0)
                    continue;

                var taken = Math.Min(count, (uint)infos.Length);
                for (var i = 0; i < taken; i++)
                {
                    var info = infos[i];
                    var pid = (int)info.ProcessId;
                    if (pid <= 0)
                        continue;

                    var appName = ReadFixedBuffer(info.AppName, 256);
                    if (appName.Length > 0)
                        appNames.TryAdd(pid, appName);
                    pids.Add(pid);
                }

                break;
            }

            if (status != 0)
                Log.Debug("Restart Manager could not list holders: {Status}", status);
        }
        finally
        {
            RmEndSession(session);
        }

        return pids;
    }

    private static string ReadFixedBuffer(char* value, int length)
    {
        var span = new ReadOnlySpan<char>(value, length);
        var end = span.IndexOf('\0');
        return (end < 0 ? span : span[..end]).ToString().Trim();
    }

    /// <summary>The distinct processes and their image paths, read with the cheap query.</summary>
    [SupportedOSPlatform("windows")]
    private static List<(RunningProgram Program, string Image)> RunningImages()
    {
        var images = new List<(RunningProgram, string)>();
        var self = Environment.ProcessId;

        foreach (var process in Process.GetProcesses())
        {
            int id;

            try
            {
                id = process.Id;
            }
            catch (Exception)
            {
                id = 0;
            }
            finally
            {
                process.Dispose();
            }

            if (id <= 0 || id == self || ProcessImagePath(id) is not { Length: > 0 } path)
                continue;

            var longImage = LongPath(path);
            images.Add((new RunningProgram(Path.GetFileNameWithoutExtension(longImage), id, longImage), longImage));
        }

        return images;
    }

    [SupportedOSPlatform("windows")]
    private static string? ProcessImagePath(int id)
    {
        const uint processQueryLimitedInformation = 0x1000;
        var handle = OpenProcess(processQueryLimitedInformation, false, (uint)id);
        if (handle == IntPtr.Zero)
            return null;

        try
        {
            var buffer = stackalloc char[32768];
            uint size = 32768;

            return QueryFullProcessImageNameW(handle, 0, buffer, ref size)
                ? new string(buffer, 0, (int)size)
                : null;
        }
        finally
        {
            CloseHandle(handle);
        }
    }

    private static string LongPath(string path) =>
        OperatingSystem.IsWindows() && path.Length > 0 ? WindowsLongPath(path) : path;

    [SupportedOSPlatform("windows")]
    private static string WindowsLongPath(string path)
    {
        var buffer = new StringBuilder(path.Length + 1);
        var written = GetLongPathNameW(path, buffer, (uint)buffer.Capacity);

        if (written >= buffer.Capacity)
        {
            buffer = new StringBuilder((int)written + 1);
            written = GetLongPathNameW(path, buffer, (uint)buffer.Capacity);
        }

        return written == 0 ? path : buffer.ToString();
    }

    private static bool IsInside(string file, string folder)
    {
        if (file.Equals(folder, PathComparison.Comparison))
            return true;

        if (folder.Length == 0 || !file.StartsWith(folder, PathComparison.Comparison))
            return false;

        return folder[^1] is '\\' or '/' || file.Length > folder.Length && file[folder.Length] is '\\' or '/';
    }

    private static bool IsExeFile(string path) => Path.GetExtension(path) is var extension
        && (extension.Equals(".exe", StringComparison.OrdinalIgnoreCase)
            || extension.Equals(".com", StringComparison.OrdinalIgnoreCase)
            || extension.Equals(".scr", StringComparison.OrdinalIgnoreCase));

    private static bool IsImageFile(string path) => IsExeFile(path)
        || Path.GetExtension(path) is var extension
        && (extension.Equals(".dll", StringComparison.OrdinalIgnoreCase)
            || extension.Equals(".ocx", StringComparison.OrdinalIgnoreCase)
            || extension.Equals(".cpl", StringComparison.OrdinalIgnoreCase));

    [StructLayout(LayoutKind.Sequential)]
    private struct RmProcessInfo
    {
        public uint ProcessId;
        public uint StartTimeLow;
        public uint StartTimeHigh;
        public fixed char AppName[256];
        public fixed char ServiceName[64];
        public int ApplicationType;
        public uint AppStatus;
        public uint SessionId;
        public int Restartable;
    }

    [SupportedOSPlatform("windows")]
    [DllImport("rstrtmgr.dll", CharSet = CharSet.Unicode, ExactSpelling = true)]
    private static extern int RmStartSession(out uint sessionHandle, int sessionFlags, StringBuilder sessionKey);

    [SupportedOSPlatform("windows")]
    [DllImport("rstrtmgr.dll", CharSet = CharSet.Unicode, ExactSpelling = true)]
    private static extern int RmRegisterResources(uint sessionHandle, uint fileCount, string[]? fileNames,
        uint applicationCount, uint[]? applications, uint serviceCount, string[]? serviceNames);

    [SupportedOSPlatform("windows")]
    [DllImport("rstrtmgr.dll", ExactSpelling = true)]
    private static extern int RmGetList(uint sessionHandle, out uint infoNeeded, ref uint infoCount,
        [In, Out] RmProcessInfo[]? affectedApps, ref uint rebootReasons);

    [SupportedOSPlatform("windows")]
    [DllImport("rstrtmgr.dll", ExactSpelling = true)]
    private static extern int RmEndSession(uint sessionHandle);

    [SupportedOSPlatform("windows")]
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, ExactSpelling = true, SetLastError = true)]
    private static extern IntPtr CreateFileW(string fileName, uint desiredAccess, uint shareMode,
        IntPtr securityAttributes, uint creationDisposition, uint flagsAndAttributes, IntPtr templateFile);

    [SupportedOSPlatform("windows")]
    [DllImport("kernel32.dll", ExactSpelling = true, SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool CloseHandle(IntPtr handle);

    [SupportedOSPlatform("windows")]
    [DllImport("kernel32.dll", ExactSpelling = true, SetLastError = true)]
    private static extern IntPtr OpenProcess(uint access, [MarshalAs(UnmanagedType.Bool)] bool inherit,
        uint processId);

    [SupportedOSPlatform("windows")]
    [DllImport("kernel32.dll", ExactSpelling = true, SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool QueryFullProcessImageNameW(IntPtr process, uint flags, char* name, ref uint size);

    [SupportedOSPlatform("windows")]
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, ExactSpelling = true, SetLastError = true)]
    private static extern uint GetLongPathNameW(string shortPath, StringBuilder longPath, uint bufferLength);

    // ------------------------------------------------------------------ Linux

    private const int AtFdcwd = -100;
    private const uint StatxIno = 0x00000100;

    [StructLayout(LayoutKind.Explicit, Size = 256)]
    private struct LinuxStatx
    {
        [FieldOffset(0)] public uint Mask;
        [FieldOffset(32)] public ulong Inode;
        [FieldOffset(136)] public uint DevMajor;
        [FieldOffset(140)] public uint DevMinor;
    }

    [SupportedOSPlatform("linux")]
    private static void CheckLinux(List<Target> targets, CancellationToken cancellationToken)
    {
        var byPath = new Dictionary<string, List<Target>>(StringComparer.Ordinal);
        var directories = new Dictionary<string, List<Target>>(StringComparer.Ordinal);
        var byInode = new Dictionary<(ulong Device, ulong Inode), List<Target>>();
        var programs = new Dictionary<int, RunningProgram>();
        var self = Environment.ProcessId;

        foreach (var target in targets)
        {
            target.LinuxPath = CanonicalLinuxPath(target.Full);
            if (!byPath.TryGetValue(target.LinuxPath, out var atPath))
                byPath[target.LinuxPath] = atPath = [];
            atPath.Add(target);

            if (target.Directory)
            {
                if (!directories.TryGetValue(target.LinuxPath, out var atDirectory))
                    directories[target.LinuxPath] = atDirectory = [];
                atDirectory.Add(target);
            }

            if (TryStatInode(target.LinuxPath, out var device, out var inode))
            {
                target.LinuxDevice = device;
                target.LinuxInode = inode;
                if (!byInode.TryGetValue((device, inode), out var atInode))
                    byInode[(device, inode)] = atInode = [];
                atInode.Add(target);
            }
        }

        void MarkPath(string procPath, HashSet<Target> matched)
        {
            // A descriptor or mapping of an unlinked inode keeps its old path with this marker;
            // the path may since have been reused by a different file, so only the inode is valid.
            if (procPath.EndsWith(" (deleted)", StringComparison.Ordinal))
                return;

            var path = CleanProcPath(procPath);
            if (path.Length == 0 || path[0] != '/')
                return;

            if (byPath.TryGetValue(path, out var exact))
                foreach (var target in exact)
                    matched.Add(target);

            if (directories.Count == 0)
                return;

            // A path is inside a target folder when one of its ancestors is that folder.
            var current = path;
            while (true)
            {
                if (directories.TryGetValue(current, out var inside))
                    foreach (var target in inside)
                        matched.Add(target);

                var parent = Path.GetDirectoryName(current);
                if (string.IsNullOrEmpty(parent) || parent == current)
                    break;
                current = parent;
            }
        }

        void MarkInode(ulong device, ulong inode, HashSet<Target> matched)
        {
            if (inode != 0 && byInode.TryGetValue((device, inode), out var atInode))
                foreach (var target in atInode)
                    matched.Add(target);
        }

        string[] processDirectories;

        try
        {
            processDirectories = Directory.GetDirectories("/proc");
        }
        catch (Exception ex) when (ex is UnauthorizedAccessException or IOException or SecurityException)
        {
            Log.Debug(ex, "Could not read /proc");
            return;
        }

        foreach (var procDir in processDirectories)
        {
            cancellationToken.ThrowIfCancellationRequested();

            if (!int.TryParse(Path.GetFileName(procDir), out var pid) || pid <= 0 || pid == self)
                continue;

            var matched = new HashSet<Target>();

            try
            {
                string[] descriptors;

                try
                {
                    descriptors = Directory.GetFiles(Path.Combine(procDir, "fd"));
                }
                catch (Exception ex) when (ex is UnauthorizedAccessException or IOException or SecurityException)
                {
                    descriptors = [];
                }

                foreach (var descriptor in descriptors)
                {
                    var link = ReadLink(descriptor);
                    if (link is not { Length: > 0 } || link[0] != '/')
                        continue;

                    MarkPath(link, matched);
                    if (byInode.Count > 0 && TryStatInode(descriptor, out var device, out var inode))
                        MarkInode(device, inode, matched);
                }

                try
                {
                    using var stream = new FileStream(Path.Combine(procDir, "maps"), FileMode.Open, FileAccess.Read,
                        FileShare.ReadWrite | FileShare.Delete);
                    using var reader = new StreamReader(stream);

                    while (reader.ReadLine() is { } line)
                    {
                        cancellationToken.ThrowIfCancellationRequested();
                        if (!TryParseMapsLine(line, out var device, out var inode, out var path))
                            continue;

                        if (inode != 0)
                            MarkInode(device, inode, matched);
                        if (path.Length > 0)
                            MarkPath(path, matched);
                    }
                }
                catch (Exception ex) when (ex is UnauthorizedAccessException or IOException or SecurityException)
                {
                    // A process owned by another user hides its maps; skip it silently.
                }

                if (directories.Count > 0 && ReadLink(Path.Combine(procDir, "cwd")) is { Length: > 0 } cwd)
                    MarkPath(cwd, matched);

                if (ReadLink(Path.Combine(procDir, "exe")) is { Length: > 0 } exe)
                    MarkPath(exe, matched);
            }
            catch (Exception ex) when (ex is UnauthorizedAccessException or IOException or SecurityException)
            {
                // Permissions can change while /proc/<pid> is being read.
            }

            if (matched.Count == 0)
                continue;

            var program = ResolveLinuxProgram(pid, procDir, programs);
            foreach (var target in matched)
                target.Programs[pid] = program;
        }

        AddLinuxLocks(byInode, programs, self, cancellationToken);
    }

    [SupportedOSPlatform("linux")]
    private static void AddLinuxLocks(Dictionary<(ulong Device, ulong Inode), List<Target>> byInode,
        Dictionary<int, RunningProgram> programs, int self, CancellationToken cancellationToken)
    {
        string[] lines;

        try
        {
            lines = File.ReadAllLines("/proc/locks");
        }
        catch (Exception ex) when (ex is UnauthorizedAccessException or IOException or SecurityException)
        {
            return;
        }

        foreach (var line in lines)
        {
            cancellationToken.ThrowIfCancellationRequested();
            var tokens = line.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
            if (tokens.Length < 6 || !int.TryParse(tokens[4], out var pid) || pid <= 0 || pid == self)
                continue;

            var location = tokens[5].Split(':');
            if (location.Length != 3
                || !uint.TryParse(location[0], NumberStyles.HexNumber, CultureInfo.InvariantCulture, out var major)
                || !uint.TryParse(location[1], NumberStyles.HexNumber, CultureInfo.InvariantCulture, out var minor)
                || !ulong.TryParse(location[2], NumberStyles.None, CultureInfo.InvariantCulture, out var inode))
                continue;

            var device = ((ulong)major << 32) | minor;
            if (inode == 0 || !byInode.TryGetValue((device, inode), out var matched))
                continue;

            var program = ResolveLinuxProgram(pid, null, programs);
            foreach (var target in matched)
                target.Programs[pid] = program;
        }
    }

    [SupportedOSPlatform("linux")]
    private static RunningProgram ResolveLinuxProgram(int pid, string? procDir,
        Dictionary<int, RunningProgram> programs)
    {
        if (programs.TryGetValue(pid, out var cached))
            return cached;

        var directory = procDir ?? $"/proc/{pid}";
        var name = ReadSmallText(Path.Combine(directory, "comm")).Trim();
        var exeLink = ReadLink(Path.Combine(directory, "exe"));
        var exePath = exeLink is { Length: > 0 }
                      && !exeLink.EndsWith(" (deleted)", StringComparison.Ordinal)
            ? exeLink
            : "";

        if (name.Length == 0)
            name = exePath.Length > 0 ? Path.GetFileNameWithoutExtension(exePath) : $"PID {pid}";

        var program = new RunningProgram(name, pid, exePath);
        programs[pid] = program;
        return program;
    }

    [SupportedOSPlatform("linux")]
    private static string ReadSmallText(string path)
    {
        try
        {
            return File.ReadAllText(path);
        }
        catch (Exception ex) when (ex is UnauthorizedAccessException or IOException or SecurityException)
        {
            return "";
        }
    }

    [SupportedOSPlatform("linux")]
    private static string CanonicalLinuxPath(string path)
    {
        var resolved = Realpath(path, 0);
        if (resolved == 0)
            return path;

        try
        {
            return Marshal.PtrToStringUTF8(resolved) ?? path;
        }
        finally
        {
            Free(resolved);
        }
    }

    [SupportedOSPlatform("linux")]
    private static bool TryStatInode(string path, out ulong device, out ulong inode)
    {
        device = 0;
        inode = 0;

        try
        {
            if (Statx(AtFdcwd, path, 0, StatxIno, out var info) != 0)
                return false;

            device = ((ulong)info.DevMajor << 32) | info.DevMinor;
            inode = info.Inode;
            return true;
        }
        catch (Exception ex) when (ex is DllNotFoundException or EntryPointNotFoundException)
        {
            return false;
        }
    }

    [SupportedOSPlatform("linux")]
    private static string? ReadLink(string path)
    {
        Span<byte> buffer = stackalloc byte[8192];

        fixed (byte* pointer = buffer)
        {
            var length = (int)Readlink(path, pointer, (nuint)buffer.Length);
            return length > 0 ? Encoding.UTF8.GetString(pointer, length) : null;
        }
    }

    private static string CleanProcPath(string path)
    {
        if (path.Length > 1)
            path = path.TrimEnd('/');

        return path;
    }

    private static bool TryParseMapsLine(string line, out ulong device, out ulong inode, out string path)
    {
        device = 0;
        inode = 0;
        path = "";
        var index = 0;

        for (var field = 0; field < 5; field++)
        {
            while (index < line.Length && line[index] == ' ')
                index++;

            var start = index;
            while (index < line.Length && line[index] != ' ')
                index++;

            if (start == index)
                return false;

            var token = line.AsSpan(start, index - start);

            if (field == 3)
            {
                var colon = token.IndexOf(':');
                if (colon <= 0
                    || !uint.TryParse(token[..colon], NumberStyles.HexNumber, CultureInfo.InvariantCulture,
                        out var major)
                    || !uint.TryParse(token[(colon + 1)..], NumberStyles.HexNumber, CultureInfo.InvariantCulture,
                        out var minor))
                    return false;

                device = ((ulong)major << 32) | minor;
            }
            else if (field == 4)
            {
                if (!ulong.TryParse(token, NumberStyles.None, CultureInfo.InvariantCulture, out inode))
                    return false;
            }
        }

        while (index < line.Length && line[index] == ' ')
            index++;

        path = index < line.Length ? line[index..].Trim() : "";
        return true;
    }

    [SupportedOSPlatform("linux")]
    [LibraryImport("libc", EntryPoint = "statx", SetLastError = true, StringMarshalling = StringMarshalling.Utf8)]
    private static partial int Statx(int directoryFd, string path, int flags, uint mask, out LinuxStatx info);

    [SupportedOSPlatform("linux")]
    [LibraryImport("libc", EntryPoint = "realpath", SetLastError = true, StringMarshalling = StringMarshalling.Utf8)]
    private static partial nint Realpath(string path, nint resolved);

    [SupportedOSPlatform("linux")]
    [LibraryImport("libc", EntryPoint = "free")]
    private static partial void Free(nint pointer);

    [SupportedOSPlatform("linux")]
    [LibraryImport("libc", EntryPoint = "readlink", SetLastError = true, StringMarshalling = StringMarshalling.Utf8)]
    private static partial nint Readlink(string path, byte* buffer, nuint size);
}
