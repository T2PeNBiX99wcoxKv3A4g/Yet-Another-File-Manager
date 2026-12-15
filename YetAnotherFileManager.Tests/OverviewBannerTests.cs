using System.Text.Json;
using PhotinoNetUtils.Services;
using PhotinoNetUtils.Utils;
using Xunit;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Tests;

public sealed class OverviewBannerTests : IDisposable
{
    private readonly string _directory = Path.Combine(
        Path.GetTempPath(), "yafm-banner-tests", Guid.NewGuid().ToString("N"));

    private string SettingsPath => Path.Combine(_directory, "settings.toml");

    public void Dispose() => Try.Run(() => Directory.Delete(_directory, true));

    [Fact]
    public void Default_settings_show_the_default_blue_banner()
    {
        Assert.Equal("builtin:ridgeline:blue", AppSettings.Default.OverviewBanner);
        Assert.Equal(AppSettings.DefaultOverviewBanner, AppSettings.Default.OverviewBanner);
    }

    [Fact]
    public void Missing_settings_file_starts_from_the_default_banner()
    {
        var store = NewStore();

        Assert.Equal(AppSettings.DefaultOverviewBanner, store.Load().OverviewBanner);
        Assert.Equal(AppSettings.DefaultOverviewBanner, store.CreateDefaults().OverviewBanner);
    }

    [Fact]
    public async Task Explicitly_disabled_banner_survives_toml_persistence()
    {
        var store = NewStore();
        Assert.True(await store.SaveAsync(AppSettings.Default with { OverviewBanner = "" }));

        var text = await File.ReadAllTextAsync(SettingsPath);
        Assert.Contains("overviewBanner = \"\"", text);

        var reloaded = NewStore().Load();
        Assert.Equal("", reloaded.OverviewBanner);
        Assert.Equal(AppSettings.DefaultOverviewBanner, store.CreateDefaults().OverviewBanner);
    }

    [Fact]
    public async Task A_chosen_banner_survives_toml_persistence()
    {
        var store = NewStore();
        const string banner = "file:C:/pictures/banner.png";
        Assert.True(await store.SaveAsync(AppSettings.Default with { OverviewBanner = banner }));

        Assert.Equal(banner, NewStore().Load().OverviewBanner);
    }

    [Fact]
    public void Explicitly_disabled_banner_survives_json_persistence()
    {
        var settings = AppSettings.Default with { OverviewBanner = "" };
        var json = JsonSerializer.Serialize(settings, AppJsonContext.Default.AppSettings);
        var restored = JsonSerializer.Deserialize(json, AppJsonContext.Default.AppSettings);

        Assert.NotNull(restored);
        Assert.Equal("", restored.OverviewBanner);
    }

    private TomlSettingsStore<AppSettings> NewStore() =>
        new(SettingsPath, AppSettings.Default, AppTomlContext.Default.AppSettings);
}
