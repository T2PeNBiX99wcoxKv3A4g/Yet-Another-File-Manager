using PhotinoNetUtils.Utils;
using Xunit;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

public sealed class DirectoryIndexBlacklistTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-blacklist-tests", Guid.NewGuid().ToString("N"));

    public DirectoryIndexBlacklistTests()
    {
        Directory.CreateDirectory(Path.Combine(_root, "child"));
        Directory.CreateDirectory(Path.Combine(_root, "sibling"));
        Directory.CreateDirectory(Path.Combine(_root, "mixedcasedir"));
        Directory.CreateDirectory(Path.Combine(_root, ".git", "objects"));
        Directory.CreateDirectory(Path.Combine(_root, "uv", "cache"));
        Directory.CreateDirectory(Path.Combine(_root, "scoop", "buckets"));
        Directory.CreateDirectory(Path.Combine(_root, "other"));
    }

    public void Dispose()
    {
        Try.Run(() => Directory.Delete(_root, true));
    }

    [Fact]
    public void Literal_rules_match_only_the_folder_itself()
    {
        var child = Path.Combine(_root, "child");
        var deep = Path.Combine(child, "deep");
        var other = Path.Combine(_root, "other");

        Assert.True(DirectoryIndexBlacklist.Matches(_root, [_root]));
        Assert.True(DirectoryIndexBlacklist.Matches(child, [child]));
        Assert.False(DirectoryIndexBlacklist.Matches(child, [_root]));
        Assert.False(DirectoryIndexBlacklist.Matches(_root, [child]));
        Assert.False(DirectoryIndexBlacklist.Matches(deep, [child]));
        Assert.False(DirectoryIndexBlacklist.Matches(other, [child]));
    }

    [Fact]
    public void Wildcard_rules_cover_descendants_but_not_ancestors()
    {
        var child = Path.Combine(_root, "child");
        var childWildcard = Path.Combine(child, "**");
        var deep = Path.Combine(child, "a", "b");
        var other = Path.Combine(_root, "other");

        Assert.False(DirectoryIndexBlacklist.Matches(_root, [childWildcard]));
        Assert.True(DirectoryIndexBlacklist.Matches(child, [childWildcard]));
        Assert.True(DirectoryIndexBlacklist.Matches(deep, [childWildcard]));
        Assert.False(DirectoryIndexBlacklist.Matches(other, [childWildcard]));
        Assert.False(DirectoryIndexBlacklist.Matches(Path.Combine(other, "deep"), [childWildcard]));
    }

    [Fact]
    public void Parent_segments_are_normalized_before_matching()
    {
        var child = Path.Combine(_root, "child");
        var pattern = Path.Combine(child, "..", "sibling", "*");
        var target = Path.Combine(_root, "sibling", "file.txt");

        Assert.True(PathGlob.Covers(target, pattern));
        Assert.True(DirectoryIndexBlacklist.Matches(target, [pattern]));
        Assert.False(DirectoryIndexBlacklist.Matches(_root, [pattern]));
        Assert.False(DirectoryIndexBlacklist.Matches(child, [pattern]));
    }

    [Fact]
    public void Environment_variables_and_tilde_are_expanded_before_matching()
    {
        const string variable = "YAFM_BLACKLIST_TEST_ROOT";
        Environment.SetEnvironmentVariable(variable, _root);

        try
        {
            var envPattern = $"${variable}/child/**";
            var child = Path.Combine(_root, "child");
            var target = Path.Combine(child, "deep", "file.txt");

            Assert.True(DirectoryIndexBlacklist.Matches(child, [envPattern]));
            Assert.True(DirectoryIndexBlacklist.Matches(target, [envPattern]));
            Assert.False(DirectoryIndexBlacklist.Matches(_root, [envPattern]));
            Assert.False(DirectoryIndexBlacklist.Matches(Path.Combine(_root, "other"), [envPattern]));
        }
        finally
        {
            Environment.SetEnvironmentVariable(variable, null);
        }

        var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        var tildePattern = "~/yafm-blacklist-missing/**";

        if (home.Length > 0)
        {
            Assert.True(DirectoryIndexBlacklist.Matches(
                Path.Combine(home, "yafm-blacklist-missing", "sub"), [tildePattern]));
            Assert.False(DirectoryIndexBlacklist.Matches(home, [tildePattern]));
        }
    }

    [Fact]
    public void Wildcard_patterns_match_names_and_segments()
    {
        var file = Path.Combine(_root, "child", "note.log");
        var other = Path.Combine(_root, "child", "note.txt");
        var cache = Path.Combine(_root, "a", "cache", "nested");
        var segmentPattern = Path.Combine(_root, "*", "cache", "**");

        Assert.True(DirectoryIndexBlacklist.Matches(file, ["**/*.log"]));
        Assert.False(DirectoryIndexBlacklist.Matches(other, ["**/*.log"]));
        Assert.True(DirectoryIndexBlacklist.Matches(cache, [segmentPattern]));
        Assert.False(DirectoryIndexBlacklist.Matches(Path.Combine(_root, "a", "other"), [segmentPattern]));
        Assert.False(DirectoryIndexBlacklist.Matches(_root, [segmentPattern]));
    }

    [Fact]
    public void Multiple_patterns_match_when_any_rule_matches_the_target()
    {
        var git = Path.Combine(_root, ".git", "objects");
        var cache = Path.Combine(_root, "uv", "cache");
        var other = Path.Combine(_root, "other", "file.txt");
        string[] patterns = ["", "  ", "**/.git/**", "C:\\not-used-here\\*.tmp", "**/uv/cache/**"];

        Assert.True(DirectoryIndexBlacklist.Matches(git, patterns));
        Assert.True(DirectoryIndexBlacklist.Matches(cache, patterns));
        Assert.False(DirectoryIndexBlacklist.Matches(other, patterns));
    }

    [Fact]
    public void Case_differences_follow_the_platform()
    {
        var target = Path.Combine(_root, "mixedcasedir", "file.txt");
        const string pattern = "**/MixedCaseDir/**";

        var expected = OperatingSystem.IsWindows();
        Assert.Equal(expected, DirectoryIndexBlacklist.Matches(target, [pattern]));
    }

    [Fact]
    public void Default_patterns_match_central_folders_and_their_contents()
    {
        var defaults = DirectoryIndexBlacklist.Defaults();
        var git = Path.Combine(_root, ".git");
        var cache = Path.Combine(_root, "uv", "cache");
        var buckets = Path.Combine(_root, "scoop", "buckets");

        Assert.True(DirectoryIndexBlacklist.Matches(git, defaults));
        Assert.True(DirectoryIndexBlacklist.Matches(Path.Combine(git, "objects"), defaults));
        Assert.True(DirectoryIndexBlacklist.Matches(cache, defaults));
        Assert.True(DirectoryIndexBlacklist.Matches(Path.Combine(cache, "nested"), defaults));
        Assert.True(DirectoryIndexBlacklist.Matches(buckets, defaults));
        Assert.True(DirectoryIndexBlacklist.Matches(Path.Combine(buckets, "bucket"), defaults));
        Assert.False(DirectoryIndexBlacklist.Matches(Path.Combine(_root, "other"), defaults));
        Assert.False(DirectoryIndexBlacklist.Matches(_root, defaults));
        Assert.True(DirectoryIndexBlacklist.Matches(git, null));
        Assert.False(DirectoryIndexBlacklist.Matches(_root, null));
    }

    [Fact]
    public void Mutating_a_pattern_list_in_place_recompiles_the_rules()
    {
        var git = Path.Combine(_root, ".git", "objects");
        var modules = Path.Combine(_root, "mixedcasedir", "file.txt");
        List<string> patterns = ["**/.git/**"];

        Assert.True(DirectoryIndexBlacklist.Matches(git, patterns));

        patterns[0] = "**/MixedCaseDir/**";
        Assert.False(DirectoryIndexBlacklist.Matches(git, patterns));
        Assert.Equal(OperatingSystem.IsWindows(), DirectoryIndexBlacklist.Matches(modules, patterns));

        patterns.Add("**/.git/**");
        Assert.True(DirectoryIndexBlacklist.Matches(git, patterns));

        patterns.Clear();
        Assert.False(DirectoryIndexBlacklist.Matches(git, patterns));
    }
}
