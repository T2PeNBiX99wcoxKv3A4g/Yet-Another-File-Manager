using YetAnotherFileManager.Models;
using Xunit;

namespace YetAnotherFileManager.Tests;

public class OverviewBannerTests
{
    [Fact]
    public void Default_settings_show_the_default_blue_banner()
    {
        Assert.Equal("builtin:ridgeline:blue", AppSettings.Default.OverviewBanner);
    }

    [Fact]
    public void Explicitly_disabled_banner_stays_empty()
    {
        var settings = AppSettings.Default with { OverviewBanner = "" };

        Assert.Equal("", settings.OverviewBanner);
    }
}
