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
            ? DiscoverWslLocations(ReadWslDistributionNames(), Environment.OSVersion.Version.Build)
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
