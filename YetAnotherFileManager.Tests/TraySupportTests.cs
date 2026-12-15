using PhotinoNetUtils.Interop;
using Xunit;

namespace YetAnotherFileManager.Tests;

public class TraySupportTests
{
    [Fact]
    public void WindowsAlwaysHasATray()
    {
        Assert.True(TrayIconFactory.IsSupportedFor(windows: true, linux: false, appIndicatorLibrary: null));
    }

    [Fact]
    public void LinuxNeedsAnAppIndicatorLibrary()
    {
        Assert.True(TrayIconFactory.IsSupportedFor(windows: false, linux: true,
            appIndicatorLibrary: "libayatana-appindicator3.so.1"));
        Assert.False(TrayIconFactory.IsSupportedFor(windows: false, linux: true, appIndicatorLibrary: null));
    }

    [Fact]
    public void OtherPlatformsHaveNoTray()
    {
        Assert.False(TrayIconFactory.IsSupportedFor(windows: false, linux: false,
            appIndicatorLibrary: "libayatana-appindicator3.so.1"));
    }
}
