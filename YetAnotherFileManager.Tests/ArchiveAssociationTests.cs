using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class ArchiveAssociationTests
{
    [Fact]
    public void A_missing_or_extensionless_path_never_counts_as_this_apps_default()
    {
        Assert.False(ArchiveAssociations.IsSystemDefault(null));
        Assert.False(ArchiveAssociations.IsSystemDefault(""));
        Assert.False(ArchiveAssociations.IsSystemDefault("   "));
        Assert.False(ArchiveAssociations.IsSystemDefault(Path.Combine(Path.GetTempPath(), "README")));
    }

    [Fact]
    public void An_unregistered_archive_extension_is_left_to_the_system_default()
    {
        var path = Path.Combine(Path.GetTempPath(), $"sample.{Guid.NewGuid():N}");

        Assert.False(ArchiveAssociations.IsSystemDefault(path));
    }

    [Fact]
    public void Executables_are_compared_as_full_paths()
    {
        var directory = Path.Combine(Path.GetTempPath(), "yafm-handler");
        var executable = Path.Combine(directory, "YetAnotherFileManager.exe");

        Assert.True(ArchiveAssociations.SameExecutable(executable,
            Path.Combine(directory, ".", "..", "yafm-handler", "YetAnotherFileManager.exe")));
        Assert.False(ArchiveAssociations.SameExecutable(executable,
            Path.Combine(directory, "Other.exe")));
        Assert.False(ArchiveAssociations.SameExecutable(null, executable));
        Assert.False(ArchiveAssociations.SameExecutable(executable, ""));
    }
}
