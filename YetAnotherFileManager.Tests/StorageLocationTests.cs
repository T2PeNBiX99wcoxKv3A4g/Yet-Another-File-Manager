using System.Text.Json;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class StorageLocationTests
{
    [Theory]
    [InlineData("Google Drive", "google-drive")]
    [InlineData("GoogleDrive", "google-drive")]
    [InlineData("OneDrive", "onedrive")]
    [InlineData("OneDrive - Contoso", "onedrive")]
    [InlineData("Dropbox", "dropbox")]
    [InlineData("iCloud Drive", "icloud")]
    [InlineData("Nextcloud", "nextcloud")]
    [InlineData("ownCloud", "owncloud")]
    [InlineData("pCloud Drive", "pcloud")]
    [InlineData("MEGA", "mega")]
    [InlineData("Box", "box")]
    [InlineData("Box Sync", "box")]
    [InlineData("Seafile", "seafile")]
    [InlineData("Synology Drive", "synology-drive")]
    [InlineData("Proton Drive", "proton-drive")]
    [InlineData("Filen", "filen")]
    [InlineData("kDrive", "kdrive")]
    [InlineData("Jottacloud", "jottacloud")]
    [InlineData("Yandex Disk", "yandex-disk")]
    [InlineData("Koofr", "koofr")]
    [InlineData("Local Disk", null)]
    [InlineData("", null)]
    public void Cloud_provider_is_recognized_from_a_volume_label(string label, string? provider)
    {
        Assert.Equal(provider, StorageLocationService.CloudProviderForLabel(label));
    }

    [Fact]
    public void Cloud_folders_are_discovered_from_environment_known_folders_and_dropbox_info()
    {
        var root = Path.Combine(Path.GetTempPath(), $"yafm-storage-{Guid.NewGuid():N}");
        var home = Path.Combine(root, "home");
        var appData = Path.Combine(root, "appdata");
        var oneDrive = Path.Combine(home, "OneDrive - Contoso");
        var google = Path.Combine(home, "Google Drive");
        var nextcloud = Path.Combine(home, "Nextcloud");
        var nextcloudConfigured = Path.Combine(root, "custom-nextcloud");
        var dropboxPersonal = Path.Combine(home, "Dropbox");
        var dropboxBusiness = Path.Combine(home, "Dropbox (Business)");

        try
        {
            foreach (var path in new[] { oneDrive, google, nextcloud, nextcloudConfigured, dropboxPersonal, dropboxBusiness })
                Directory.CreateDirectory(path);

            var nextcloudConfig = Path.Combine(appData, "Nextcloud", "nextcloud.cfg");
            Directory.CreateDirectory(Path.GetDirectoryName(nextcloudConfig)!);
            File.WriteAllText(nextcloudConfig,
                $"[Accounts]\n0\\Folders\\1\\localPath={nextcloudConfigured.Replace('\\', '/')}\n");

            var dropboxInfo = Path.Combine(appData, "Dropbox", "info.json");
            Directory.CreateDirectory(Path.GetDirectoryName(dropboxInfo)!);
            File.WriteAllText(dropboxInfo, JsonSerializer.Serialize(new
            {
                personal = new { path = dropboxPersonal },
                business = new { path = dropboxBusiness }
            }));

            var entries = StorageLocationService.DiscoverCloudLocations(
                home,
                appData,
                name => name == "OneDrive" ? oneDrive : null,
                Directory.Exists,
                path => File.Exists(path) ? File.ReadAllText(path) : null,
                "windows");

            Assert.All(entries, entry =>
            {
                Assert.Equal("cloud", entry.Kind);
                Assert.Null(entry.Format);
                Assert.Equal(0, entry.TotalSize);
                Assert.Equal(0, entry.FreeSpace);
            });
            Assert.Single(entries, entry => entry.Provider == "onedrive");
            Assert.Contains(entries, entry =>
                entry.Name == oneDrive && entry.Label == "OneDrive - Contoso" && entry.Provider == "onedrive");
            Assert.Contains(entries, entry =>
                entry.Name == google && entry.Label == "Google Drive" && entry.Provider == "google-drive");
            Assert.Contains(entries, entry =>
                entry.Name == nextcloud && entry.Label == "Nextcloud" && entry.Provider == "nextcloud");
            Assert.Contains(entries, entry =>
                entry.Name == nextcloudConfigured.Replace('\\', '/') && entry.Label == "custom-nextcloud"
                && entry.Provider == "nextcloud");
            Assert.Contains(entries, entry =>
                entry.Name == dropboxPersonal && entry.Provider == "dropbox");
            Assert.Contains(entries, entry =>
                entry.Name == dropboxBusiness && entry.Provider == "dropbox");
        }
        finally
        {
            if (Directory.Exists(root))
                Directory.Delete(root, true);
        }
    }

    [Fact]
    public void Cloud_folder_fallbacks_ignore_missing_directories_and_duplicate_environment_aliases()
    {
        var root = Path.Combine(Path.GetTempPath(), $"yafm-storage-{Guid.NewGuid():N}");
        var home = Path.Combine(root, "home");
        var oneDrive = Path.Combine(home, "OneDrive");

        try
        {
            Directory.CreateDirectory(oneDrive);

            var entries = StorageLocationService.DiscoverCloudLocations(
                home,
                Path.Combine(root, "appdata"),
                name => name is "OneDrive" or "OneDriveConsumer" or "OneDriveCommercial" ? oneDrive : null,
                Directory.Exists,
                _ => null,
                "windows");

            Assert.Single(entries);
            Assert.Equal(oneDrive, entries[0].Name);
        }
        finally
        {
            if (Directory.Exists(root))
                Directory.Delete(root, true);
        }
    }

    [Fact]
    public void Wsl_distributions_become_unc_roots_with_modern_and_legacy_servers()
    {
        var names = new[] { "Ubuntu", " Ubuntu ", "Debian", "", null };

        var modern = StorageLocationService.DiscoverWslLocations(names, 22621);
        var legacy = StorageLocationService.DiscoverWslLocations(names, 19045);

        Assert.Equal(2, modern.Count);
        Assert.Equal(@"\\wsl.localhost\Ubuntu", modern[0].Name);
        Assert.Equal("Ubuntu", modern[0].Label);
        Assert.Equal("wsl", modern[0].Kind);
        Assert.Equal("wsl", modern[0].Provider);
        Assert.Equal(0, modern[0].TotalSize);
        Assert.Equal(@"\\wsl.localhost\Debian", modern[1].Name);

        Assert.Equal(@"\\wsl$\Ubuntu", legacy[0].Name);
        Assert.Equal(@"\\wsl$\Debian", legacy[1].Name);
    }

    [Fact]
    public void Wsl_unc_paths_are_only_available_when_their_distribution_is_installed()
    {
        Assert.Equal("Debian", StorageLocationService.WslDistroOf(@"\\wsl.localhost\Debian\home\me"));
        Assert.Equal("Ubuntu", StorageLocationService.WslDistroOf(@"\\wsl$\Ubuntu"));
        Assert.Equal("Debian", StorageLocationService.WslDistroOf("//wsl.localhost/Debian/"));
        Assert.Equal("", StorageLocationService.WslDistroOf(@"\\wsl.localhost"));
        Assert.Null(StorageLocationService.WslDistroOf(@"C:\Temp"));
        Assert.Null(StorageLocationService.WslDistroOf(@"\\server\share"));

        Assert.True(StorageLocationService.IsWslPathAvailable(@"C:\Temp", [], windows: true));
        Assert.True(StorageLocationService.IsWslPathAvailable(@"\\wsl.localhost\Debian\home", ["debian"], true));
        Assert.False(StorageLocationService.IsWslPathAvailable(@"\\wsl.localhost\Debian", [], true));
        Assert.False(StorageLocationService.IsWslPathAvailable(@"\\wsl.localhost\Debian", ["Ubuntu"], true));
        Assert.False(StorageLocationService.IsWslPathAvailable(@"\\wsl.localhost\Debian", ["Debian"], false));
        Assert.False(StorageLocationService.IsWslPathAvailable(@"\\wsl$\Debian", [], true));
        Assert.False(StorageLocationService.IsWslPathAvailable(@"\\wsl.localhost", [], true));
        Assert.True(StorageLocationService.IsWslPathAvailable(@"\\wsl.localhost", ["Ubuntu"], true));
    }

    [Fact]
    public async Task Listing_an_uninstalled_wsl_path_fails_before_touching_the_redirector()
    {
        const string path = @"\\wsl.localhost\YafmDefinitelyMissingDistribution\home";

        var error = await Assert.ThrowsAsync<IOException>(() => FileSystemService.List(path));

        Assert.Contains(path, error.Message);
    }

    [Fact]
    public void Linux_network_mounts_are_parsed_and_escaped_mount_paths_are_decoded()
    {
        const string mountInfo = """
            36 35 0:32 / / rw,noatime - ext4 /dev/sda1 rw
            37 35 0:33 / /mnt/nas rw,nosuid - cifs //nas/media rw
            38 35 0:34 / /mnt/backup\040disk rw - nfs4 server:/export rw
            39 35 0:35 / /run/user/1000/gvfs/sshfs:host=nas rw - fuse.sshfs sshfs#nas:/ rw
            40 35 0:36 / /mnt/local rw - ext4 /dev/sdb1 rw
            """;

        var entries = StorageLocationService.ParseLinuxNetworkMounts(mountInfo);

        Assert.Equal(3, entries.Count);
        Assert.Collection(entries,
            entry =>
            {
                Assert.Equal("/mnt/nas", entry.Name);
                Assert.Equal("nas", entry.Label);
                Assert.Equal("cifs", entry.Format);
                Assert.Equal("network", entry.Kind);
                Assert.Equal("smb", entry.Provider);
            },
            entry =>
            {
                Assert.Equal("/mnt/backup disk", entry.Name);
                Assert.Equal("backup disk", entry.Label);
                Assert.Equal("nfs4", entry.Format);
                Assert.Equal("network", entry.Kind);
                Assert.Equal("nfs", entry.Provider);
            },
            entry =>
            {
                Assert.Equal("/run/user/1000/gvfs/sshfs:host=nas", entry.Name);
                Assert.Equal("ssh", entry.Provider);
            });
    }

    [Theory]
    [InlineData("/run/user/1000/gvfs/smb-share:server=nas.local,share=media", "network", "smb", "media")]
    [InlineData("/run/user/1000/gvfs/sftp:host=nas.local,user=me", "network", "ssh", "nas.local")]
    [InlineData("/run/user/1000/gvfs/davs:host=cloud.example.com,user=me", "network", "webdav", "cloud.example.com")]
    [InlineData("/run/user/1000/gvfs/dav:host=cloud.example.com", "network", "webdav", "cloud.example.com")]
    [InlineData("/run/user/1000/gvfs/afp-volume:host=nas.local,volume=backup", "network", "afp", "backup")]
    [InlineData("/run/user/1000/gvfs/google-drive:host=gmail.com,user=me", "cloud", "google-drive", "Google Drive")]
    public void Linux_gvfs_mounts_become_locations(string path, string kind, string provider, string label)
    {
        var entry = StorageLocationService.ParseGvfsLocation(path);

        Assert.NotNull(entry);
        Assert.Equal(path, entry.Name);
        Assert.Equal(kind, entry.Kind);
        Assert.Equal(provider, entry.Provider);
        Assert.Equal(label, entry.Label);
    }

    [Fact]
    public void Merged_locations_keep_order_and_remove_duplicate_roots()
    {
        var merged = StorageLocationService.MergeLocations(
            [
                new DriveEntry(@"C:\", "System", "NTFS", 100, 50),
                new DriveEntry(@"\\nas\media", "media", null, 0, 0, "network", "smb")
            ],
            [
                new DriveEntry(@"\\nas\media", "media", null, 0, 0, "network", "smb"),
                new DriveEntry(@"\\nas\photos", "photos", null, 0, 0, "network", "smb")
            ],
            [
                new DriveEntry(@"C:\Users\me\OneDrive", "OneDrive", null, 0, 0, "cloud", "onedrive")
            ],
            [
                new DriveEntry(@"\\wsl.localhost\Ubuntu", "Ubuntu", null, 0, 0, "wsl", "wsl")
            ]);

        Assert.Equal(
            [@"C:\", @"\\nas\media", @"\\nas\photos", @"C:\Users\me\OneDrive", @"\\wsl.localhost\Ubuntu"],
            merged.Select(entry => entry.Name).ToArray());
    }
}
