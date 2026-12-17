using YetAnotherFileManager;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class StartupPathTests
{
    [Fact]
    public void Folder_arguments_resolve_and_duplicates_are_dropped()
    {
        var directory = Directory.CreateTempSubdirectory("yafm-paths-").FullName;

        try
        {
            Assert.Equal([directory], Program.ResolvePaths([directory, "--flag", directory]));
        }
        finally
        {
            Directory.Delete(directory, true);
        }
    }

    [Fact]
    public void File_uri_opens_its_folder()
    {
        var directory = Directory.CreateTempSubdirectory("yafm-paths-").FullName;
        var file = Path.Combine(directory, "note.txt");
        File.WriteAllText(file, "x");

        try
        {
            Assert.Equal([directory], Program.ResolvePaths([new Uri(file).AbsoluteUri]));
        }
        finally
        {
            Directory.Delete(directory, true);
        }
    }

    [Fact]
    public void App_links_are_passed_through_untouched()
    {
        Assert.Equal(["yafm://settings"], Program.ResolvePaths(["yafm://settings"]));
    }

    [Fact]
    public void Missing_arguments_are_ignored()
    {
        Assert.Empty(Program.ResolvePaths([Path.Combine(Path.GetTempPath(), $"missing-{Guid.NewGuid():N}")]));
    }
}
