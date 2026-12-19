using System.Runtime.Versioning;
using Microsoft.Win32;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

internal static partial class StorageLocationService
{
    private const string WslRegistryPath = @"Software\Microsoft\Windows\CurrentVersion\Lxss";

    /// <summary>
    ///     Lists installed WSL distributions as UNC roots. The registry is used instead of starting
    ///     wsl.exe, so discovery stays fast and works while no distribution is running.
    /// </summary>
    internal static List<DriveEntry> DiscoverWslLocations() =>
        OperatingSystem.IsWindows()
            ? DiscoverWslLocations(WslDistributionNames(), Environment.OSVersion.Version.Build)
            : [];

    /// <summary>The distribution names registered for the current user, or empty off Windows.</summary>
    internal static IReadOnlyList<string> WslDistributionNames() =>
        OperatingSystem.IsWindows()
            ? ReadWslDistributionNames()
                .Where(name => !string.IsNullOrWhiteSpace(name))
                .Select(name => name!.Trim())
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList()
            : [];

    internal static List<DriveEntry> DiscoverWslLocations(IEnumerable<string?> names, int windowsBuild)
    {
        var server = windowsBuild >= 22000 ? @"\\wsl.localhost" : @"\\wsl$";
        var result = new List<DriveEntry>();
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        foreach (var raw in names)
        {
            if (string.IsNullOrWhiteSpace(raw))
                continue;

            var name = raw.Trim();
            if (!seen.Add(name))
                continue;

            result.Add(new DriveEntry($@"{server}\{name}", name, null, 0, 0, "wsl", "wsl"));
        }

        return result;
    }

    /// <summary>
    ///     Reads the distribution from a WSL UNC path (<c>\\wsl.localhost\Distro\...</c> or
    ///     <c>\\wsl$\Distro\...</c>). Null means the path is not a WSL share; an empty string is
    ///     the server root without a distribution.
    /// </summary>
    internal static string? WslDistroOf(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return null;

        var value = path.Trim().Replace('/', '\\');
        if (!value.StartsWith(@"\\", StringComparison.Ordinal))
            return null;

        value = value[2..];
        var slash = value.IndexOf('\\');
        var server = slash < 0 ? value : value[..slash];
        if (!server.Equals("wsl.localhost", StringComparison.OrdinalIgnoreCase)
            && !server.Equals("wsl$", StringComparison.OrdinalIgnoreCase))
            return null;

        if (slash < 0)
            return "";

        var rest = value[(slash + 1)..];
        var next = rest.IndexOf('\\');
        return (next < 0 ? rest : rest[..next]).Trim();
    }

    /// <summary>
    ///     Whether a path is either not a WSL share or names an installed WSL distribution. Off
    ///     Windows, or once WSL and its distributions are removed, the redirector is never
    ///     contacted: asking it would make Windows offer to install WSL.
    /// </summary>
    internal static bool IsWslPathAvailable(string? path, IEnumerable<string> installed, bool windows)
    {
        var distro = WslDistroOf(path);
        return distro is null || IsDistributionAvailable(distro, installed, windows);
    }

    internal static bool IsUnavailableWslPath(string? path)
    {
        var distro = WslDistroOf(path);
        return distro is not null
               && !IsDistributionAvailable(distro, WslDistributionNames(), OperatingSystem.IsWindows());
    }

    private static bool IsDistributionAvailable(string distro, IEnumerable<string> installed, bool windows)
    {
        if (!windows)
            return false;

        var names = installed.Where(name => !string.IsNullOrWhiteSpace(name)).ToList();
        return distro.Length == 0
            ? names.Count > 0
            : names.Any(name => string.Equals(name.Trim(), distro, StringComparison.OrdinalIgnoreCase));
    }

    [SupportedOSPlatform("windows")]
    private static List<string?> ReadWslDistributionNames()
    {
        var names = new List<string?>();

        Try.Run(() =>
        {
            using var root = Registry.CurrentUser.OpenSubKey(WslRegistryPath);

            if (root is null)
                return;

            foreach (var keyName in root.GetSubKeyNames())
            {
                using var key = root.OpenSubKey(keyName);
                if (key?.GetValue("DistributionName") is string value && !string.IsNullOrWhiteSpace(value))
                    names.Add(value);
            }
        });

        return names;
    }
}
