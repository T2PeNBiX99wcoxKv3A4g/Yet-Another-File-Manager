using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

internal static partial class StorageLocationService
{
    private const int ErrorMoreData = 234;
    private const int ErrorNoMoreItems = 259;
    private const int ResourceConnected = 0x00000001;
    private const int ResourceGlobalNet = 0x00000002;
    private const int ResourceTypeDisk = 0x00000001;
    private const int ResourceTypeAny = 0x00000000;
    private const int ResourceUsageContainer = 0x00000002;
    private const int ResourceDisplayTypeShare = 0x00000003;
    private const int MaxNetworkEntries = 512;
    private const int MaxNetworkDepth = 6;

    internal static List<DriveEntry> DiscoverNetworkLocations()
    {
        if (!ProfileMode.AllowsNetworkListeners(ProfileMode.IsIsolated))
            return [];

        if (OperatingSystem.IsWindows())
            return DiscoverWindowsNetworkShares();

        if (OperatingSystem.IsLinux())
            return [.. DiscoverLinuxNetworkMounts(), .. DiscoverLinuxGvfsLocations()];

        return [];
    }

    [SupportedOSPlatform("windows")]
    private static List<DriveEntry> DiscoverWindowsNetworkShares()
    {
        var result = new List<DriveEntry>();
        var connected = ConnectedNetworkRemotes();
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var visited = 0;
        Collect(null, 0);

        return result;

        void Collect(NetResource? resource, int depth)
        {
            if (depth > MaxNetworkDepth || visited >= MaxNetworkEntries || result.Count >= MaxNetworkEntries)
                return;

            var handle = OpenEnum(ResourceGlobalNet, resource);
            if (handle == IntPtr.Zero)
                return;

            List<NetResource> nodes;
            try
            {
                nodes = ReadEnum(handle);
            }
            finally
            {
                _ = WNetCloseEnum(handle);
            }

            foreach (var node in nodes)
            {
                if (++visited > MaxNetworkEntries)
                    break;

                if (node.DisplayType == ResourceDisplayTypeShare && node.Type == ResourceTypeDisk)
                {
                    AddShare(node);
                    continue;
                }

                if ((node.Usage & ResourceUsageContainer) != 0)
                    Collect(node, depth + 1);
            }
        }

        void AddShare(NetResource node)
        {
            var remote = node.RemoteName?.Trim();
            if (string.IsNullOrWhiteSpace(remote) || !remote.StartsWith(@"\\", StringComparison.Ordinal))
                return;

            var clean = remote.TrimEnd('\\');
            var separator = clean.LastIndexOf('\\');
            var leaf = separator >= 0 ? clean[(separator + 1)..] : clean;
            if (leaf.Length == 0 || leaf.EndsWith('$') || connected.Contains(clean) || !seen.Add(clean))
                return;

            result.Add(new DriveEntry(clean, leaf, null, 0, 0, "network", "smb"));
        }
    }

    [SupportedOSPlatform("windows")]
    private static HashSet<string> ConnectedNetworkRemotes()
    {
        var connected = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var handle = OpenEnum(ResourceConnected, null);
        if (handle == IntPtr.Zero)
            return connected;

        try
        {
            foreach (var node in ReadEnum(handle))
            {
                var remote = node.RemoteName?.TrimEnd('\\');
                if (!string.IsNullOrWhiteSpace(remote) && remote.StartsWith(@"\\", StringComparison.Ordinal))
                    connected.Add(remote);
            }
        }
        finally
        {
            _ = WNetCloseEnum(handle);
        }

        return connected;
    }

    [SupportedOSPlatform("windows")]
    private static IntPtr OpenEnum(int scope, NetResource? resource)
    {
        var pointer = IntPtr.Zero;
        try
        {
            if (resource is not null)
            {
                var copy = resource.Value;
                copy.Scope = ResourceGlobalNet;
                pointer = Marshal.AllocHGlobal(Marshal.SizeOf<NetResource>());
                Marshal.StructureToPtr(copy, pointer, false);
            }

            return WNetOpenEnum(scope, scope == ResourceConnected ? ResourceTypeDisk : ResourceTypeAny,
                0, pointer, out var handle) == 0 ? handle : IntPtr.Zero;
        }
        finally
        {
            if (pointer != IntPtr.Zero)
            {
                Marshal.DestroyStructure<NetResource>(pointer);
                Marshal.FreeHGlobal(pointer);
            }
        }
    }

    [SupportedOSPlatform("windows")]
    private static List<NetResource> ReadEnum(IntPtr handle)
    {
        var nodes = new List<NetResource>();
        var structSize = Marshal.SizeOf<NetResource>();
        var capacity = Math.Max(16 * structSize, 16 * 1024);
        var buffer = Marshal.AllocHGlobal(capacity);

        try
        {
            while (nodes.Count < MaxNetworkEntries)
            {
                var size = capacity;
                var count = -1;
                var result = WNetEnumResource(handle, ref count, buffer, ref size);

                if (result == ErrorMoreData)
                {
                    // The API writes the required size into bufferSize; a second pass with that
                    // buffer fits at least one entry.
                    if (size <= capacity)
                        break;

                    buffer = Marshal.ReAllocHGlobal(buffer, size);
                    capacity = size;
                    continue;
                }

                if (result != 0 || count <= 0)
                    break;

                for (var index = 0; index < count && nodes.Count < MaxNetworkEntries; index++)
                    nodes.Add(Marshal.PtrToStructure<NetResource>(IntPtr.Add(buffer, index * structSize)));
            }
        }
        finally
        {
            Marshal.FreeHGlobal(buffer);
        }

        return nodes;
    }

    internal static List<DriveEntry> ParseLinuxNetworkMounts(string mountInfo)
    {
        var result = new List<DriveEntry>();

        foreach (var rawLine in mountInfo.Split('\n', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
        {
            var parts = rawLine.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            var separator = Array.IndexOf(parts, "-");
            if (separator < 5 || separator + 2 >= parts.Length)
                continue;

            var fsType = parts[separator + 1];
            var provider = NetworkProviderForFormat(fsType);
            if (provider is null)
                continue;

            var mountPoint = UnescapeMountInfo(parts[4]);
            var source = UnescapeMountInfo(parts[separator + 2]);
            var label = Path.GetFileName(mountPoint.TrimEnd('/'));
            if (string.IsNullOrWhiteSpace(label))
                label = source;

            result.Add(new DriveEntry(mountPoint, label, fsType, 0, 0, "network", provider));
        }

        return result;
    }

    private static List<DriveEntry> DiscoverLinuxNetworkMounts()
    {
        var text = Try.Run(() => File.ReadAllText("/proc/self/mountinfo")).GetOrNull();
        return text is null ? [] : ParseLinuxNetworkMounts(text);
    }

    private static List<DriveEntry> DiscoverLinuxGvfsLocations()
    {
        var roots = new List<string>();
        var runtime = Environment.GetEnvironmentVariable("XDG_RUNTIME_DIR");
        if (!string.IsNullOrWhiteSpace(runtime))
            roots.Add(Path.Combine(runtime, "gvfs"));

        var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        if (!string.IsNullOrWhiteSpace(home))
            roots.Add(Path.Combine(home, ".gvfs"));

        var result = new List<DriveEntry>();

        foreach (var root in roots.Distinct(StringComparer.Ordinal))
        {
            var directories = Try.Run(() => Directory.GetDirectories(root)).GetOrNull();
            if (directories is null)
                continue;

            foreach (var directory in directories)
            {
                if (ParseGvfsLocation(directory) is { } entry)
                    result.Add(entry);
            }
        }

        return result;
    }

    /// <summary>
    ///     Turns one GVfs mount directory name into the location it exposes. The names carry their
    ///     connection details as key=value fields (for example
    ///     <c>smb-share:server=nas,share=media</c>); those fields make a readable label without
    ///     talking to a server.
    /// </summary>
    internal static DriveEntry? ParseGvfsLocation(string path)
    {
        var trimmed = path.TrimEnd('/', '\\');
        var slash = trimmed.LastIndexOfAny(['/', '\\']);
        var name = slash >= 0 ? trimmed[(slash + 1)..] : trimmed;
        var colon = name.IndexOf(':');
        if (colon <= 0)
            return null;

        var scheme = name[..colon].ToLowerInvariant();
        var args = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        foreach (var part in name[(colon + 1)..].Split(',', StringSplitOptions.RemoveEmptyEntries))
        {
            var equals = part.IndexOf('=');
            if (equals > 0)
                args[part[..equals].Trim()] = UnescapeGvfs(part[(equals + 1)..].Trim());
        }

        string? Arg(string key) => args.GetValueOrDefault(key);
        var label = Arg("host") ?? name;

        return scheme switch
        {
            "smb-share" or "smb" => new DriveEntry(path,
                Arg("share") is { Length: > 0 } share ? share : Arg("server") ?? label,
                null, 0, 0, "network", "smb"),
            "sftp" => new DriveEntry(path, label, null, 0, 0, "network", "ssh"),
            "dav" or "davs" => new DriveEntry(path, label, null, 0, 0, "network", "webdav"),
            "afp-volume" => new DriveEntry(path, Arg("volume") ?? label, null, 0, 0, "network", "afp"),
            "google-drive" => new DriveEntry(path, "Google Drive", null, 0, 0, "cloud", "google-drive"),
            _ => null
        };
    }

    private static string UnescapeGvfs(string value)
    {
        try
        {
            return Uri.UnescapeDataString(value);
        }
        catch (UriFormatException)
        {
            return value;
        }
    }

    private static string UnescapeMountInfo(string value)
    {
        if (!value.Contains('\\'))
            return value;

        var builder = new StringBuilder(value.Length);
        for (var index = 0; index < value.Length; index++)
        {
            if (value[index] == '\\' && index + 3 < value.Length
                && IsOctal(value[index + 1]) && IsOctal(value[index + 2]) && IsOctal(value[index + 3]))
            {
                builder.Append((char)((value[index + 1] - '0') * 64
                                      + (value[index + 2] - '0') * 8
                                      + value[index + 3] - '0'));
                index += 3;
                continue;
            }

            builder.Append(value[index]);
        }

        return builder.ToString();

        static bool IsOctal(char c) => c is >= '0' and <= '7';
    }

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    private struct NetResource
    {
        public int Scope;
        public int Type;
        public int DisplayType;
        public int Usage;
        public string? LocalName;
        public string? RemoteName;
        public string? Comment;
        public string? Provider;
    }

    [DllImport("mpr.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern int WNetOpenEnum(int scope, int type, int usage, IntPtr netResource, out IntPtr handle);

    [DllImport("mpr.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern int WNetEnumResource(IntPtr handle, ref int count, IntPtr buffer, ref int bufferSize);

    [DllImport("mpr.dll", SetLastError = true)]
    private static extern int WNetCloseEnum(IntPtr handle);
}
