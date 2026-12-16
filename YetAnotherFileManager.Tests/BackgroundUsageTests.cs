using YetAnotherFileManager.Models;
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
}
