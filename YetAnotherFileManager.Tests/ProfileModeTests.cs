using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public class ProfileModeTests
{
    [Theory]
    [InlineData(null, false)]
    [InlineData("", false)]
    [InlineData("   ", false)]
    [InlineData(@"M:\yafm-demo\.profile", true)]
    public void Profile_directory_is_detected_only_when_configured(string? configured, bool isolated)
    {
        Assert.Equal(isolated, ProfileMode.IsIsolatedProfile(configured));
    }

    [Fact]
    public void Normal_runs_allow_machine_integrations()
    {
        Assert.True(ProfileMode.AllowsSystemIntegration(isolated: false));
        Assert.True(ProfileMode.AllowsNetworkListeners(isolated: false));
        Assert.True(ProfileMode.AllowsGlobalHotkey(isolated: false));
        Assert.True(ProfileMode.AllowsStartupEntry(isolated: false));
        Assert.True(ProfileMode.AllowsTray(isolated: false));
    }

    [Fact]
    public void Isolated_runs_disable_machine_integrations()
    {
        Assert.False(ProfileMode.AllowsSystemIntegration(isolated: true));
        Assert.False(ProfileMode.AllowsNetworkListeners(isolated: true));
        Assert.False(ProfileMode.AllowsGlobalHotkey(isolated: true));
        Assert.False(ProfileMode.AllowsStartupEntry(isolated: true));
        Assert.False(ProfileMode.AllowsTray(isolated: true));
    }

    [Fact]
    public void App_icon_is_extracted_into_the_requested_data_directory()
    {
        var directory = Path.Combine(Path.GetTempPath(), $"yafm-profile-icon-{Guid.NewGuid():N}");
        try
        {
            var icon = AppIconFile.EnsureExtracted(typeof(Constants).Assembly, directory);

            Assert.Equal(Path.Combine(directory, OperatingSystem.IsWindows() ? "icon.ico" : "icon.png"), icon);
            Assert.True(File.Exists(icon));
            Assert.True(new FileInfo(icon).Length > 0);
        }
        finally
        {
            if (Directory.Exists(directory))
                Directory.Delete(directory, true);
        }
    }
}
