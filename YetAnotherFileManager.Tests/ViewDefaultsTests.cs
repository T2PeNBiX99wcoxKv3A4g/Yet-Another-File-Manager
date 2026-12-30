using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class ViewDefaultsTests
{
    [Fact]
    public void New_defaults_use_auto_with_only_grid_categories_on()
    {
        var view = AppSettings.Default.DefaultView!;

        Assert.Equal("auto", view.Mode);
        Assert.False(view.ShowListCategories);
        Assert.True(view.ShowGridCategories);
        Assert.True(view.ListPreviews);
    }

    [Fact]
    public void Legacy_list_default_migrates_to_auto_and_fills_category_flags()
    {
        var settings = AppSettings.Default with
        {
            DefaultView = new ViewDefaults(Mode: "list", Columns: ["type", "size", "modified"])
        };

        var migrated = SettingsService.MigrateViewDefaults(settings).DefaultView!;

        Assert.Equal("auto", migrated.Mode);
        Assert.False(migrated.ShowListCategories);
        Assert.True(migrated.ShowGridCategories);
    }

    [Fact]
    public void Existing_grid_default_stays_grid_when_category_flags_are_filled()
    {
        var settings = AppSettings.Default with
        {
            DefaultView = new ViewDefaults(Mode: "grid", Columns: ["type", "size", "modified"])
        };

        var migrated = SettingsService.MigrateViewDefaults(settings).DefaultView!;

        Assert.Equal("grid", migrated.Mode);
        Assert.False(migrated.ShowListCategories);
        Assert.True(migrated.ShowGridCategories);
    }

    [Fact]
    public void Deliberate_list_default_after_category_flags_is_kept()
    {
        var settings = AppSettings.Default with
        {
            DefaultView = new ViewDefaults(Mode: "list", ShowListCategories: false, ShowGridCategories: true)
        };

        var migrated = SettingsService.MigrateViewDefaults(settings);

        Assert.Same(settings, migrated);
        Assert.Equal("list", migrated.DefaultView!.Mode);
    }
}
