using System.Text.Json;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

internal static partial class StorageLocationService
{
    /// <summary>
    ///     Finds the synced folders the desktop clients expose. These are ordinary local folders,
    ///     so browsing, previews and searches work through the normal filesystem path code.
    /// </summary>
    internal static List<DriveEntry> DiscoverCloudLocations() => DiscoverCloudLocations(
        Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
        Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
        Environment.GetEnvironmentVariable,
        Directory.Exists,
        path => File.Exists(path) ? Try.Run(() => File.ReadAllText(path)).GetOrNull() : null,
        OperatingSystem.IsWindows() ? "windows" : OperatingSystem.IsMacOS() ? "macos" : "linux");

    internal static List<DriveEntry> DiscoverCloudLocations(
        string home,
        string appData,
        Func<string, string?> getEnvironment,
        Func<string, bool> directoryExists,
        Func<string, string?> readText,
        string platform)
    {
        var entries = new List<DriveEntry>();
        var seen = new HashSet<string>(PathComparer);

        void Add(string? path, string fallbackLabel, string provider, string? label = null)
        {
            if (string.IsNullOrWhiteSpace(path))
                return;

            var full = path.Trim();
            if (!directoryExists(full) || !seen.Add(PathKey(full)))
                return;

            var name = label ?? Path.GetFileName(full.TrimEnd('\\', '/'));
            entries.Add(new DriveEntry(full, string.IsNullOrWhiteSpace(name) ? fallbackLabel : name,
                null, 0, 0, "cloud", provider));
        }

        void AddSync(string? path, string fallbackLabel, string provider) => Add(path, fallbackLabel, provider);

        // OneDrive's desktop client points at its sync roots through these variables. A personal
        // root is also commonly the default folder, which covers setups without the variable.
        foreach (var variable in new[] {"OneDrive", "OneDriveConsumer", "OneDriveCommercial"})
            Add(getEnvironment(variable), "OneDrive", "onedrive");

        Add(Path.Combine(home, "OneDrive"), "OneDrive", "onedrive");

        if (platform == "windows")
        {
            AddDropboxInfo(Path.Combine(appData, "Dropbox", "info.json"), readText,
                (path, fallback, provider) => Add(path, fallback, provider));
            AddSyncClientConfig(Path.Combine(appData, "Nextcloud", "nextcloud.cfg"),
                "nextcloud", "Nextcloud", readText, AddSync);
            AddSyncClientConfig(Path.Combine(appData, "ownCloud", "owncloud.cfg"),
                "owncloud", "ownCloud", readText, AddSync);
            Add(Path.Combine(home, "Google Drive"), "Google Drive", "google-drive");
            Add(Path.Combine(home, "iCloudDrive"), "iCloud Drive", "icloud");
            Add(Path.Combine(home, "iCloud Drive"), "iCloud Drive", "icloud");
        }
        else if (platform == "macos")
        {
            Add(Path.Combine(home, "Library", "Mobile Documents", "com~apple~CloudDocs"),
                "iCloud Drive", "icloud", "iCloud Drive");
            AddSyncClientConfig(Path.Combine(home, "Library", "Preferences", "Nextcloud", "nextcloud.cfg"),
                "nextcloud", "Nextcloud", readText, AddSync);
            Add(Path.Combine(home, "Google Drive"), "Google Drive", "google-drive");
        }
        else
        {
            AddSyncClientConfig(Path.Combine(home, ".config", "Nextcloud", "nextcloud.cfg"),
                "nextcloud", "Nextcloud", readText, AddSync);
            AddSyncClientConfig(Path.Combine(home, ".config", "ownCloud", "owncloud.cfg"),
                "owncloud", "ownCloud", readText, AddSync);
            Add(Path.Combine(home, "Google Drive"), "Google Drive", "google-drive");
            Add(Path.Combine(home, "GoogleDrive"), "Google Drive", "google-drive");
        }

        Add(Path.Combine(home, "Dropbox"), "Dropbox", "dropbox");
        Add(Path.Combine(home, "Nextcloud"), "Nextcloud", "nextcloud");
        Add(Path.Combine(home, "ownCloud"), "ownCloud", "owncloud");
        Add(Path.Combine(home, "pCloudDrive"), "pCloud", "pcloud");
        Add(Path.Combine(home, "MEGA"), "MEGA", "mega");
        Add(Path.Combine(home, "Seafile"), "Seafile", "seafile");
        Add(Path.Combine(home, "SeafileDrive"), "Seafile", "seafile");
        Add(Path.Combine(home, "SynologyDrive"), "Synology Drive", "synology-drive");
        Add(Path.Combine(home, "ProtonDrive"), "Proton Drive", "proton-drive");
        Add(Path.Combine(home, "Filen"), "Filen", "filen");
        Add(Path.Combine(home, "kDrive"), "kDrive", "kdrive");
        Add(Path.Combine(home, "Jottacloud"), "Jottacloud", "jottacloud");
        Add(Path.Combine(home, "YandexDisk"), "Yandex Disk", "yandex-disk");
        Add(Path.Combine(home, "Koofr"), "Koofr", "koofr");
        Add(Path.Combine(home, "Box"), "Box", "box");
        Add(Path.Combine(home, "Box Sync"), "Box", "box", "Box Sync");

        return entries;
    }

    private static void AddSyncClientConfig(
        string configPath,
        string provider,
        string fallbackLabel,
        Func<string, string?> readText,
        Action<string?, string, string> add)
    {
        var text = Try.Run(() => readText(configPath)).GetOrNull();
        if (string.IsNullOrWhiteSpace(text))
            return;

        foreach (var line in text.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            var key = line.IndexOf("localpath=", StringComparison.OrdinalIgnoreCase);
            if (key < 0)
                continue;

            var value = line[(key + "localpath=".Length)..].Trim().Trim('"');
            if (value.Length > 0)
                add(value, fallbackLabel, provider);
        }
    }

    private static void AddDropboxInfo(
        string infoPath,
        Func<string, string?> readText,
        Action<string?, string, string> add)
    {
        var text = Try.Run(() => readText(infoPath)).GetOrNull();
        if (string.IsNullOrWhiteSpace(text))
            return;

        try
        {
            using var document = JsonDocument.Parse(text);
            foreach (var name in new[] {"personal", "business"})
            {
                if (!document.RootElement.TryGetProperty(name, out var account)
                    || account.ValueKind != JsonValueKind.Object
                    || !account.TryGetProperty("path", out var path)
                    || path.GetString() is not { Length: > 0 } value)
                    continue;

                add(value, "Dropbox", "dropbox");
            }
        }
        catch (JsonException)
        {
            // A partial or older info.json falls back to the default Dropbox folder below.
        }
    }

    internal static string? CloudProviderForLabel(string? label)
    {
        if (string.IsNullOrWhiteSpace(label))
            return null;

        var value = label.Trim();
        if (Contains(value, "Google Drive") || Contains(value, "GoogleDrive"))
            return "google-drive";
        if (Contains(value, "OneDrive"))
            return "onedrive";
        if (Contains(value, "Dropbox"))
            return "dropbox";
        if (Contains(value, "iCloud"))
            return "icloud";
        if (Contains(value, "Nextcloud"))
            return "nextcloud";
        if (Contains(value, "ownCloud"))
            return "owncloud";
        if (Contains(value, "pCloud"))
            return "pcloud";
        if (Contains(value, "MEGA"))
            return "mega";
        if (Contains(value, "Seafile"))
            return "seafile";
        if (Contains(value, "Synology Drive") || Contains(value, "SynologyDrive"))
            return "synology-drive";
        if (Contains(value, "Proton Drive") || Contains(value, "ProtonDrive"))
            return "proton-drive";
        if (Contains(value, "Filen"))
            return "filen";
        if (Contains(value, "kDrive"))
            return "kdrive";
        if (Contains(value, "Jottacloud"))
            return "jottacloud";
        if (Contains(value, "Yandex Disk") || Contains(value, "YandexDisk"))
            return "yandex-disk";
        if (Contains(value, "Koofr"))
            return "koofr";
        if (value.Equals("Box", StringComparison.OrdinalIgnoreCase)
            || value.StartsWith("Box ", StringComparison.OrdinalIgnoreCase)
            || value.StartsWith("Box-", StringComparison.OrdinalIgnoreCase))
            return "box";

        return null;

        static bool Contains(string haystack, string needle) =>
            haystack.Contains(needle, StringComparison.OrdinalIgnoreCase);
    }
}
