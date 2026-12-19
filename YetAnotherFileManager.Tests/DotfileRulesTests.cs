using PhotinoNetUtils.Services;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class DotfileRulesTests : IDisposable
{
    private readonly string _directory = Path.Combine(
        Path.GetTempPath(), "yafm-dotfile-tests", Guid.NewGuid().ToString("N"));

    public void Dispose()
    {
        try
        {
            Directory.Delete(_directory, true);
        }
        catch
        {
            // Best effort cleanup of the temporary directory.
        }
    }

    [Theory]
    [InlineData(".git", true, true)]
    [InlineData(".ssh", true, true)]
    [InlineData(".gitignore", true, true)]
    [InlineData(".git", false, false)]
    [InlineData("git", true, false)]
    [InlineData("..", true, true)]
    [InlineData("", true, false)]
    [InlineData(null, true, false)]
    public void Dot_prefix_is_hidden_only_when_the_switch_is_on(string? name, bool enabled, bool expected)
    {
        Assert.Equal(expected, DotfileRules.IsHidden(name, enabled));
    }

    [Fact]
    public async Task Dotfile_setting_defaults_off_and_survives_toml_persistence()
    {
        Assert.False(AppSettings.Default.HideDotfiles);
        Directory.CreateDirectory(_directory);
        var path = Path.Combine(_directory, "settings.toml");
        var store = new TomlSettingsStore<AppSettings>(path, AppSettings.Default, AppTomlContext.Default.AppSettings);

        Assert.True(await store.SaveAsync(AppSettings.Default with { HideDotfiles = true }));

        var reloaded = new TomlSettingsStore<AppSettings>(path, AppSettings.Default, AppTomlContext.Default.AppSettings)
            .Load();
        Assert.True(reloaded.HideDotfiles);
        Assert.Contains("hideDotfiles", await File.ReadAllTextAsync(path));
    }

    [Fact]
    public async Task Managed_ssh_keys_survive_toml_persistence()
    {
        Directory.CreateDirectory(_directory);
        var path = Path.Combine(_directory, "settings.toml");
        var store = new TomlSettingsStore<AppSettings>(path, AppSettings.Default, AppTomlContext.Default.AppSettings);
        var key = new SshKey("work", "Work key", "~/.ssh/id_work");

        Assert.True(await store.SaveAsync(AppSettings.Default with { SshKeys = [key] }));

        var reloaded = new TomlSettingsStore<AppSettings>(path, AppSettings.Default, AppTomlContext.Default.AppSettings)
            .Load();
        Assert.Equal(key, Assert.Single(reloaded.SshKeys!));
        Assert.Contains("sshKeys", await File.ReadAllTextAsync(path));
    }
}
