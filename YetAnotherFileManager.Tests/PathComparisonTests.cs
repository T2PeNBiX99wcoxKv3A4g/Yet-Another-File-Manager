using PhotinoNetUtils.Utils;
using Xunit;

namespace YetAnotherFileManager.Tests;

public class PathComparisonTests
{
    [Fact]
    public void WindowsPathsIgnoreCase()
    {
        Assert.True(PathComparison.Same("/tmp/Report.txt", "/tmp/report.txt", windows: true));
        Assert.Equal(0, PathComparison.ComparerFor(windows: true).Compare("A", "a"));
    }

    [Fact]
    public void LinuxPathsAreCaseSensitive()
    {
        Assert.False(PathComparison.Same("/tmp/Report.txt", "/tmp/report.txt", windows: false));
        Assert.NotEqual(0, PathComparison.ComparerFor(windows: false).Compare("A", "a"));
    }

    [Fact]
    public void CurrentPlatformUsesItsOwnRule()
    {
        var ignored = OperatingSystem.IsWindows()
            ? PathComparison.Same("/tmp/A", "/tmp/a")
            : !PathComparison.Same("/tmp/A", "/tmp/a");

        Assert.True(ignored);
        Assert.Equal(OperatingSystem.IsWindows(), PathComparison.Comparison == StringComparison.OrdinalIgnoreCase);
    }
}
