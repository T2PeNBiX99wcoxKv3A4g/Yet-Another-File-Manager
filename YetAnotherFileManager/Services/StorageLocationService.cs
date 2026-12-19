using Serilog;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The storage roots the sidebar and the Overview's drives panel offer: local volumes plus
///     network shares, synced cloud folders and WSL distributions. Extra roots are read-only
///     discovery; their paths are browsed by the same filesystem code as any folder.
/// </summary>
internal static partial class StorageLocationService
{
    private static readonly TimeSpan NetworkCacheFor = TimeSpan.FromMinutes(5);
    private static readonly Lock Gate = new();
    private static readonly StringComparer PathComparer =
        OperatingSystem.IsWindows() ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal;
    private static IReadOnlyList<DriveEntry> _network = [];
    private static long _networkCheckedAt;
    private static int _networkRefreshing;

    internal static Task<List<DriveEntry>> GetDrivesAsync() => Task.Run(GetDrives);

    private static List<DriveEntry> GetDrives()
    {
        var local = GetLocalVolumes();
        EnsureNetworkRefresh();

        IReadOnlyList<DriveEntry> network;
        lock (Gate)
            network = _network;

        var cloud = DiscoverCloudLocations();
        var wsl = DiscoverWslLocations();
        return MergeLocations(local, network, cloud, wsl);
    }

    /// <summary>Combines the sources in display order, dropping duplicate roots.</summary>
    internal static List<DriveEntry> MergeLocations(
        IEnumerable<DriveEntry> local,
        IEnumerable<DriveEntry> network,
        IEnumerable<DriveEntry> cloud,
        IEnumerable<DriveEntry> wsl)
    {
        var result = new List<DriveEntry>();
        var seen = new HashSet<string>(PathComparer);

        Add(local);
        Add(network);
        Add(cloud);
        Add(wsl);
        return result;

        void Add(IEnumerable<DriveEntry> entries)
        {
            foreach (var entry in entries)
            {
                if (string.IsNullOrWhiteSpace(entry.Name) || !seen.Add(PathKey(entry.Name)))
                    continue;

                result.Add(entry);
            }
        }
    }

    internal static string PathKey(string path)
    {
        var trimmed = path.TrimEnd('\\', '/');
        return trimmed.Length > 0 ? trimmed : path;
    }

    /// <summary>Whether a mount's format names a network filesystem.</summary>
    internal static string? NetworkProviderForFormat(string? format) =>
        format?.Trim().ToLowerInvariant() switch
        {
            "cifs" or "smb" or "smb3" => "smb",
            "nfs" or "nfs4" => "nfs",
            "sshfs" or "fuse.sshfs" => "ssh",
            "davfs" or "davfs2" => "webdav",
            _ => null
        };

    /// <summary>Reads the ready local volumes. A network mount or a cloud client that presents a drive
    ///     letter keeps its capacity but is tagged so the interface can show its own kind.
    /// </summary>
    private static List<DriveEntry> GetLocalVolumes()
    {
        var entries = new List<DriveEntry>();

        try
        {
            foreach (var drive in DriveInfo.GetDrives())
            {
                if (!IsUserVolume(drive))
                    continue;

                try
                {
                    if (!drive.IsReady)
                        continue;

                    var label = drive.VolumeLabel;
                    var format = Try.Run(() => drive.DriveFormat).GetOrNull();
                    var cloudProvider = CloudProviderForLabel(label);
                    var networkProvider = cloudProvider is null
                        ? NetworkProviderForFormat(format)
                          ?? (drive.DriveType == DriveType.Network ? "smb" : null)
                        : null;
                    var kind = cloudProvider is not null ? "cloud" : networkProvider is not null ? "network" : "volume";
                    var provider = cloudProvider ?? networkProvider;

                    entries.Add(new DriveEntry(
                        drive.Name,
                        label,
                        format,
                        drive.TotalSize,
                        drive.AvailableFreeSpace,
                        kind,
                        provider));
                }
                catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
                {
                    // A floppy or disconnected share can disappear between enumeration and reading.
                }
            }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            // No accessible drive list; the interface falls back to its own storage roots.
        }

        return entries;
    }

    /// <summary>
    ///     Linux reports every mount, including /proc, /sys, tmpfs and AppImage sandboxes. Only the
    ///     volumes a user would browse belong in the sidebar; the boot and system mounts stay out.
    /// </summary>
    private static bool IsUserVolume(DriveInfo drive)
    {
        if (!OperatingSystem.IsLinux())
            return true;

        var name = drive.Name;
        var format = Try.Run(() => drive.DriveFormat).GetOrNull() ?? "";

        if (format is "tmpfs" or "devtmpfs" or "devpts" or "proc" or "sysfs" or "cgroup2" or "pstore"
            or "efivarfs" or "bpf" or "configfs" or "autofs" or "debugfs" or "tracefs" or "mqueue"
            or "hugetlbfs" or "fusectl" or "securityfs" or "selinuxfs" or "binfmt_misc" or "rpc_pipefs"
            or "fuse.portal" or "squashfs")
            return false;

        // AppImage and other one-off FUSE mounts have no place in the volume list.
        if (format.StartsWith("fuse.", StringComparison.OrdinalIgnoreCase)
            && NetworkProviderForFormat(format) is null)
            return false;

        if (name == "/")
            return true;

        if (name.StartsWith("/boot", StringComparison.Ordinal)
            || name.StartsWith("/proc", StringComparison.Ordinal)
            || name.StartsWith("/sys", StringComparison.Ordinal)
            || name.StartsWith("/dev", StringComparison.Ordinal)
            || name.StartsWith("/tmp", StringComparison.Ordinal)
            || name.StartsWith("/var/lib", StringComparison.Ordinal)
            || name.StartsWith("/snap", StringComparison.Ordinal))
            return false;

        // Removable media lives under /run/media; the rest of /run is runtime state.
        return !name.StartsWith("/run", StringComparison.Ordinal)
               || name.StartsWith("/run/media", StringComparison.Ordinal);
    }

    private static void EnsureNetworkRefresh()
    {
        if (!ProfileMode.AllowsNetworkListeners(ProfileMode.IsIsolated))
            return;

        var now = Environment.TickCount64;
        lock (Gate)
        {
            if (_networkCheckedAt != 0 && now - _networkCheckedAt < NetworkCacheFor.TotalMilliseconds)
                return;
        }

        if (Interlocked.CompareExchange(ref _networkRefreshing, 1, 0) != 0)
            return;

        _ = Task.Run(() =>
        {
            try
            {
                var found = DiscoverNetworkLocations();
                bool changed;

                lock (Gate)
                {
                    changed = !SameLocations(_network, found);
                    _network = found;
                    _networkCheckedAt = Environment.TickCount64;
                }

                if (changed)
                    WindowManager.Instance.Notify("fs.drives.changed", new OkPayload());
            }
            catch (Exception ex)
            {
                lock (Gate)
                    _networkCheckedAt = Environment.TickCount64;
                Log.Debug(ex, "Could not refresh network locations");
            }
            finally
            {
                Interlocked.Exchange(ref _networkRefreshing, 0);
            }
        });
    }

    private static bool SameLocations(IReadOnlyList<DriveEntry> left, IReadOnlyList<DriveEntry> right)
    {
        if (left.Count != right.Count)
            return false;

        for (var index = 0; index < left.Count; index++)
        {
            var a = left[index];
            var b = right[index];

            if (!PathComparer.Equals(a.Name, b.Name) || a.Label != b.Label
                || a.Kind != b.Kind || a.Provider != b.Provider)
                return false;
        }

        return true;
    }
}
