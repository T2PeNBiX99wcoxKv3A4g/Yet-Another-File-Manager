using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public class TraySupportTests
{
    [Fact]
    public void WindowsAlwaysHasATray()
    {
        Assert.True(TraySupport.IsCapable(windows: true, linux: false, appIndicatorLibrary: null));
    }

    [Fact]
    public void LinuxNeedsAnAppIndicatorLibrary()
    {
        Assert.True(TraySupport.IsCapable(windows: false, linux: true, appIndicatorLibrary: "libayatana-appindicator3.so.1"));
        Assert.False(TraySupport.IsCapable(windows: false, linux: true, appIndicatorLibrary: null));
    }

    [Fact]
    public void OtherPlatformsHaveNoTray()
    {
        Assert.False(TraySupport.IsCapable(windows: false, linux: false, appIndicatorLibrary: "libayatana-appindicator3.so.1"));
    }
}
