using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class OverviewPanelLayoutTests
{
    [Fact]
    public void Legacy_layout_without_catalog_gains_the_new_default_panels_in_default_order()
    {
        var settings = new AppSettings
        {
            OverviewPanels = ["quick", "frequent", "recent", "home", "drives", "share", "favorites"]
        };

        var (migrated, changed) = OverviewPanelLayout.Migrate(settings);

        Assert.True(changed);
        Assert.Equal(
            ["quick", "frequent", "recent", "home", "drives", "network", "cloud", "wsl", "ssh", "share", "favorites"],
            migrated.OverviewPanels);
        Assert.Equal(OverviewPanelLayout.KnownKinds, migrated.OverviewPanelCatalog);
    }

    [Fact]
    public void A_default_panel_the_catalog_already_knew_is_not_readded_after_the_user_removed_it()
    {
        var settings = new AppSettings
        {
            OverviewPanels = ["quick", "frequent", "recent", "drives", "share", "favorites"],
            OverviewPanelCatalog = [.. OverviewPanelLayout.KnownKinds]
        };

        var (migrated, changed) = OverviewPanelLayout.Migrate(settings);

        Assert.False(changed);
        Assert.Same(settings, migrated);
        Assert.DoesNotContain("network", migrated.OverviewPanels!);
    }

    [Fact]
    public void Only_new_default_kinds_are_inserted_relative_to_the_default_order()
    {
        var catalog = OverviewPanelLayout.KnownKinds
            .Where(kind => kind != "cloud")
            .ToList();
        var settings = new AppSettings
        {
            OverviewPanels = ["favorites", "quick", "wsl", "drives"],
            OverviewPanelCatalog = catalog
        };

        var (migrated, changed) = OverviewPanelLayout.Migrate(settings);

        Assert.True(changed);
        Assert.Equal(["cloud", "favorites", "quick", "wsl", "drives"], migrated.OverviewPanels);
        Assert.Equal(OverviewPanelLayout.KnownKinds, migrated.OverviewPanelCatalog);
    }

    [Fact]
    public void Custom_and_suffixed_panels_are_preserved_and_a_present_kind_is_not_duplicated()
    {
        var catalog = OverviewPanelLayout.KnownKinds
            .Where(kind => kind != "network")
            .ToList();
        var settings = new AppSettings
        {
            OverviewPanels = ["folder:D:\\Photos", "quick:2", "network:2", "favorites"],
            OverviewPanelCatalog = catalog
        };

        var (migrated, changed) = OverviewPanelLayout.Migrate(settings);

        Assert.True(changed);
        Assert.Equal(["folder:D:\\Photos", "quick:2", "network:2", "favorites"], migrated.OverviewPanels);
        Assert.Equal(OverviewPanelLayout.KnownKinds, migrated.OverviewPanelCatalog);
    }

    [Fact]
    public void Non_windows_layouts_never_add_or_keep_wsl_panels()
    {
        var legacy = new AppSettings
        {
            OverviewPanels = ["quick", "frequent", "recent", "home", "drives", "share", "favorites"]
        };

        var (migrated, changed) = OverviewPanelLayout.Migrate(legacy, windows: false);

        Assert.True(changed);
        Assert.Equal(
            ["quick", "frequent", "recent", "home", "drives", "network", "cloud", "ssh", "share", "favorites"],
            migrated.OverviewPanels);
        Assert.DoesNotContain("wsl", migrated.OverviewPanelCatalog!);

        var withWsl = new AppSettings
        {
            OverviewPanels = ["quick", "wsl", "ssh"],
            OverviewPanelCatalog = [.. OverviewPanelLayout.KnownKinds]
        };

        var (stripped, strippedChanged) = OverviewPanelLayout.Migrate(withWsl, windows: false);

        Assert.True(strippedChanged);
        Assert.Equal(["quick", "ssh"], stripped.OverviewPanels);
        Assert.DoesNotContain("wsl", stripped.OverviewPanelCatalog!);
    }

    [Fact]
    public void Fresh_default_settings_use_the_current_default_layout_and_catalog()
    {
        var settings = AppSettings.Default;

        Assert.Equal(
            ["quick", "frequent", "recent", "home", "drives", "network", "cloud", "wsl", "ssh", "share", "favorites"],
            settings.OverviewPanels);
        Assert.Equal(OverviewPanelLayout.KnownKinds, settings.OverviewPanelCatalog);
        Assert.False(OverviewPanelLayout.Migrate(settings).Changed);
    }
}
