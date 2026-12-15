using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public class PlatformPathTests
{
    [Fact]
    public void WindowsPathsIgnoreCase()
    {
        Assert.True(PlatformPath.Same("/tmp/Report.txt", "/tmp/report.txt", windows: true));
        Assert.Equal(0, PlatformPath.ComparerFor(windows: true).Compare("A", "a"));
    }

    [Fact]
    public void LinuxPathsAreCaseSensitive()
    {
        Assert.False(PlatformPath.Same("/tmp/Report.txt", "/tmp/report.txt", windows: false));
        Assert.NotEqual(0, PlatformPath.ComparerFor(windows: false).Compare("A", "a"));
    }

    [Fact]
    public void CurrentPlatformUsesItsOwnRule()
    {
        var ignored = OperatingSystem.IsWindows()
            ? PlatformPath.Same("/tmp/A", "/tmp/a")
            : !PlatformPath.Same("/tmp/A", "/tmp/a");

        Assert.True(ignored);
        Assert.Equal(OperatingSystem.IsWindows(), PlatformPath.Comparison == StringComparison.OrdinalIgnoreCase);
    }
}
