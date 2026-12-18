using System.Runtime;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class BackgroundUsageTests
{
    [Fact]
    public void Reducing_usage_in_the_background_defaults_on()
    {
        Assert.True(AppSettings.Default.ReduceUsageInBackground);
        Assert.True(AppSettings.Default.ReducesUsageInBackground);
        Assert.True((AppSettings.Default with { ReduceUsageInBackground = null }).ReducesUsageInBackground);
        Assert.False((AppSettings.Default with { ReduceUsageInBackground = false }).ReducesUsageInBackground);
    }

    [Fact]
    public void Missing_memory_settings_use_the_lenient_defaults()
    {
        var missing = new AppSettings();
        Assert.False(missing.AutoTrimMemory);
        Assert.Equal(1024, missing.TrimThresholdMb);
        Assert.Equal(300, missing.TrimIntervalSeconds);
        Assert.False(missing.TrimOnTray);

        var cleared = AppSettings.Default with
        {
            MemoryAutoTrim = null,
            MemoryTrimThresholdMb = null,
            MemoryTrimIntervalSeconds = null,
            MemoryTrimOnTray = null,
        };
        Assert.False(cleared.AutoTrimMemory);
        Assert.Equal(1024, cleared.TrimThresholdMb);
        Assert.Equal(300, cleared.TrimIntervalSeconds);
        Assert.False(cleared.TrimOnTray);
    }

    [Fact]
    public void Legacy_aggressive_memory_defaults_migrate_to_lenient_values()
    {
        var legacy = AppSettings.Default with
        {
            MemoryAutoTrim = true,
            MemoryTrimThresholdMb = 256,
            MemoryTrimIntervalSeconds = 15,
            OverviewBanner = "custom-banner",
        };

        var migrated = SettingsService.MigrateLegacyMemoryDefaults(legacy);
        Assert.False(migrated.AutoTrimMemory);
        Assert.Equal(1024, migrated.TrimThresholdMb);
        Assert.Equal(300, migrated.TrimIntervalSeconds);
        Assert.False(migrated.MemoryAutoTrim);
        Assert.Equal(1024, migrated.MemoryTrimThresholdMb);
        Assert.Equal(300, migrated.MemoryTrimIntervalSeconds);
        Assert.Equal("custom-banner", migrated.OverviewBanner);
    }

    [Fact]
    public void Custom_memory_settings_are_not_rewritten()
    {
        var custom = AppSettings.Default with
        {
            MemoryAutoTrim = true,
            MemoryTrimThresholdMb = 512,
            MemoryTrimIntervalSeconds = 60,
        };

        var kept = SettingsService.MigrateLegacyMemoryDefaults(custom);
        Assert.Same(custom, kept);

        var partial = AppSettings.Default with { MemoryAutoTrim = true };
        Assert.Same(partial, SettingsService.MigrateLegacyMemoryDefaults(partial));
    }

    [Theory]
    [InlineData(true, false, true)]
    [InlineData(true, true, false)]
    [InlineData(false, false, false)]
    [InlineData(false, true, false)]
    public void Periodic_auto_trim_only_runs_when_enabled_and_idle(bool enabled, bool active, bool expected)
    {
        Assert.Equal(expected, AppMemory.ShouldAutoTrim(enabled, active));
    }

    [Fact]
    public void Explicit_and_background_trims_use_different_collection_plans()
    {
        var background = AppMemory.PlanFor(explicitTrim: false);
        Assert.Equal(GCCollectionMode.Optimized, background.Mode);
        Assert.False(background.Blocking);
        Assert.False(background.Compacting);
        Assert.False(background.WaitForFinalizers);
        Assert.False(background.CompactLargeObjectHeap);

        var explicitTrim = AppMemory.PlanFor(explicitTrim: true);
        Assert.Equal(GCCollectionMode.Aggressive, explicitTrim.Mode);
        Assert.True(explicitTrim.Blocking);
        Assert.True(explicitTrim.Compacting);
        Assert.True(explicitTrim.WaitForFinalizers);
        Assert.True(explicitTrim.CompactLargeObjectHeap);
    }
}
