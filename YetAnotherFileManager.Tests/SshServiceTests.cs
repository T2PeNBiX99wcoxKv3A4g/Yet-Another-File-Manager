using PhotinoNetUtils.Services;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class SshServiceTests : IDisposable
{
    private readonly string _directory = Path.Combine(
        Path.GetTempPath(), "yafm-ssh-tests", Guid.NewGuid().ToString("N"));

    public void Dispose() => Try.Run(() => Directory.Delete(_directory, true));

    [Fact]
    public void Remote_paths_resolve_home_relative_and_parent_components()
    {
        Assert.Equal("/home/me", SshLocation.Resolve(null, "/home/me"));
        Assert.Equal("/home/me", SshLocation.Resolve("~", "/home/me"));
        Assert.Equal("/home/me/notes/today", SshLocation.Resolve("~/notes/./today", "/home/me"));
        Assert.Equal("/home/me/work", SshLocation.Resolve("work", "/home/me"));
        Assert.Equal("/etc", SshLocation.Resolve("/etc/../etc", "/home/me"));
        Assert.Equal("/", SshLocation.Resolve("/../../", "/home/me"));
        Assert.Equal("/a/c d", SshLocation.Join("/a/", "c d"));
        Assert.Equal("/x_y", SshLocation.Join("/", "x/y"));
    }

    [Fact]
    public void Parents_and_virtual_locations_round_trip_the_root()
    {
        Assert.Null(SshLocation.ParentOf("/"));
        Assert.Equal("/", SshLocation.ParentOf("/home"));
        Assert.Equal("/home", SshLocation.ParentOf("/home/me/"));
        Assert.Equal("yafm://ssh/box", SshLocation.Build("box", "/"));
        Assert.Equal("yafm://ssh/box/home/me/a%20b", SshLocation.Build("box", "/home/me/a b/"));
        Assert.Equal("yafm://ssh/a%3Ab/home", SshLocation.Build("a:b", "/home"));
    }

    [Fact]
    public void Public_key_paths_are_recognized_so_the_dialog_can_explain_the_difference()
    {
        Assert.True(SshService.IsPublicKeyPath(@"C:\Users\me\.ssh\id_ed25519.pub"));
        Assert.True(SshService.IsPublicKeyPath("id_rsa.PUB"));
        Assert.False(SshService.IsPublicKeyPath(@"C:\Users\me\.ssh\id_ed25519"));
        Assert.False(SshService.IsPublicKeyPath(""));
        Assert.False(SshService.IsPublicKeyPath(null));
    }

    [Fact]
    public async Task Saved_connections_survive_toml_persistence_without_secrets()
    {
        var path = Path.Combine(_directory, "settings.toml");
        var store = new TomlSettingsStore<AppSettings>(path, AppSettings.Default, AppTomlContext.Default.AppSettings);
        var profile = new SshConnection("prod", "Production", "example.com", 2222, "deploy", "key",
            "~/.ssh/id_ed25519", "/srv/app", "system");

        Assert.True(await store.SaveAsync(AppSettings.Default with { SshConnections = [profile] }));

        var reloaded = new TomlSettingsStore<AppSettings>(path, AppSettings.Default, AppTomlContext.Default.AppSettings)
            .Load();
        var restored = Assert.Single(reloaded.SshConnections!);
        Assert.Equal(profile, restored);
        Assert.Equal("system", restored.Client);
        Assert.True(SshService.UsesSystemSsh(restored));
        Assert.False(SshService.UsesSystemSsh(profile with { Client = "builtin" }));
        Assert.False(SshService.UsesSystemSsh(profile with { Client = null }));
        var text = await File.ReadAllTextAsync(path);
        Assert.Contains("sshConnections", text);
    }

    [Fact]
    public void Remote_browse_hides_dotfiles_by_platform_and_windows_setting()
    {
        Assert.True(SshService.RemoteHidesDotfiles("/home/me", false));
        Assert.True(SshService.RemoteHidesDotfiles("/home/me", true));
        Assert.False(SshService.RemoteHidesDotfiles("C:/Users/me", false));
        Assert.True(SshService.RemoteHidesDotfiles("C:/Users/me", true));
        Assert.True(SshService.RemoteHidesDotfiles("/C:/Users/me", true));
        Assert.False(SshService.RemoteHidesDotfiles(null, true));
        Assert.True(SshService.RemoteLooksWindows("C:/Users/me"));
        Assert.True(SshService.RemoteLooksWindows("/C:/Users/me"));
        Assert.True(SshService.RemoteLooksWindows("/", "SSH-2.0-OpenSSH_for_Windows_9.5"));
        Assert.False(SshService.RemoteLooksWindows("/home/me"));
        Assert.False(SshService.RemoteLooksWindows("/"));

        SshRemoteItem[] files =
        [
            new(".git", true, 0, DateTime.UnixEpoch),
            new("notes", true, 0, DateTime.UnixEpoch),
            new(".bashrc", false, 120, DateTime.UnixEpoch),
            new("readme.md", false, 80, DateTime.UnixEpoch),
        ];

        var hidden = SshService.BuildBrowseEntries("box", "/home/me", "/home/me", files,
            showHidden: false, hideDotfilesSetting: false);
        Assert.Equal(["notes", "readme.md"], hidden.Select(entry => entry.Name));
        Assert.All(hidden, entry => Assert.False(entry.IsHidden));

        var shown = SshService.BuildBrowseEntries("box", "/home/me", "/home/me", files,
            showHidden: true, hideDotfilesSetting: false);
        Assert.Equal(4, shown.Count);
        Assert.Contains(shown, entry => entry.Name == ".git" && entry.IsHidden && entry.IsDirectory);
        Assert.Contains(shown, entry => entry.Name == ".bashrc" && entry.IsHidden);
        Assert.Contains(shown, entry => entry.Name == "readme.md" && !entry.IsHidden);

        // A Windows remote follows the app's dotfile setting and keeps hidden rows when it is off.
        var windowsOff = SshService.BuildBrowseEntries("win", "C:/Users/me", "C:/Users/me", files,
            showHidden: false, hideDotfilesSetting: false);
        Assert.Equal(4, windowsOff.Count);
        Assert.Contains(windowsOff, entry => entry.Name == ".bashrc" && !entry.IsHidden);

        var windowsOn = SshService.BuildBrowseEntries("win", "C:/Users/me", "C:/Users/me", files,
            showHidden: false, hideDotfilesSetting: true);
        Assert.Equal(["notes", "readme.md"], windowsOn.Select(entry => entry.Name));

        var windowsShown = SshService.BuildBrowseEntries("win", "C:/Users/me", "C:/Users/me", files,
            showHidden: true, hideDotfilesSetting: true);
        Assert.Equal(4, windowsShown.Count);

        // A transport-provided hidden flag is also controlled by Show hidden files.
        var attributed = SshService.BuildBrowseEntries("win", "C:/Users/me", "C:/Users/me",
            [new("secret.txt", false, 1, DateTime.UnixEpoch, IsHidden: true), new("plain.txt", false, 1, DateTime.UnixEpoch)],
            showHidden: false, hideDotfilesSetting: false);
        Assert.Equal(["plain.txt"], attributed.Select(entry => entry.Name));
    }

    [Fact]
    public void Managed_key_ids_resolve_to_their_stored_path_and_fall_back_to_saved_paths()
    {
        SshKey[] keys = [new("work", "Work key", "/home/me/.ssh/id_work")];
        var profile = new SshConnection("prod", "Production", "example.com", 22, "deploy",
            Auth: "key", KeyId: "work");

        Assert.Equal("/home/me/.ssh/id_work", SshService.KeyPathFor(profile, keys, out var error));
        Assert.Null(error);

        // A managed key is authoritative even if the profile still carries an older path.
        Assert.Equal("/home/me/.ssh/id_work",
            SshService.KeyPathFor(profile with { KeyPath = "~/.ssh/old" }, keys, out _));

        // A removed managed key is reported instead of silently using an unrelated key.
        Assert.Null(SshService.KeyPathFor(profile with { KeyId = "gone" }, keys, out var missing));
        Assert.Contains("no longer exists", missing);

        // Profiles saved before the key manager keep using their stored private key path.
        Assert.Equal("~/.ssh/old",
            SshService.KeyPathFor(profile with { KeyId = null, KeyPath = "~/.ssh/old" }, keys, out var legacy));
        Assert.Null(legacy);
        Assert.Null(SshService.KeyPathFor(profile with { KeyId = null, KeyPath = null }, keys, out _));
    }

    [Fact]
    public async Task Trusted_host_keys_survive_a_reload_and_can_be_forgotten()
    {
        var path = Path.Combine(_directory, "known-hosts.json");
        var store = new SshHostKeyStore(path);
        Assert.Empty(store.Find("Example.COM", 22));

        await store.TrustAsync(new SshKnownHost("example.com", 22, "ssh-ed25519", "SHA256:first"));
        Assert.Single(store.Find("EXAMPLE.com", 22));
        Assert.Empty(store.Find("example.com", 2222));

        var reloaded = new SshHostKeyStore(path);
        var found = Assert.Single(reloaded.Find("example.com", 22));
        Assert.Equal("SHA256:first", found.Fingerprint);
        Assert.Equal("ssh-ed25519", found.Algorithm);

        await reloaded.TrustAsync(new SshKnownHost("example.com", 22, "ssh-ed25519", "SHA256:second"));
        Assert.Equal("SHA256:second", Assert.Single(new SshHostKeyStore(path).Find("example.com", 22)).Fingerprint);

        await reloaded.ForgetAsync("example.com", 22);
        Assert.Empty(new SshHostKeyStore(path).Find("example.com", 22));
        Assert.False(File.Exists(path));
    }
}
