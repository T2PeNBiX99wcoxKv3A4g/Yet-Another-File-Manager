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

    private void AssertEquivalent(string target, params string[] patterns)
    {
        var expected = patterns
            .Where(pattern => !string.IsNullOrWhiteSpace(pattern))
            .Any(pattern => PathGlob.Covers(target, pattern));

        Assert.Equal(expected, DirectoryIndexBlacklist.Matches(target, patterns));
    }

    [Fact]
    public void Literal_rules_match_exactly_and_cover_ancestors()
    {
        var child = Path.Combine(_root, "child");

        AssertEquivalent(_root, _root);
        AssertEquivalent(child, _root);
        AssertEquivalent(child, child);
        AssertEquivalent(_root, child);
        AssertEquivalent(Path.Combine(_root, "other"), child);

        Assert.True(DirectoryIndexBlacklist.Matches(_root, [_root]));
        Assert.False(DirectoryIndexBlacklist.Matches(child, [_root]));
        Assert.True(DirectoryIndexBlacklist.Matches(_root, [child]));
    }

    [Fact]
    public void Wildcard_rules_cover_descendants_and_ancestors()
    {
        var child = Path.Combine(_root, "child");
        var childWildcard = Path.Combine(child, "**");
        var deep = Path.Combine(child, "a", "b");

        AssertEquivalent(_root, childWildcard);
        AssertEquivalent(child, childWildcard);
        AssertEquivalent(deep, childWildcard);
        AssertEquivalent(Path.Combine(_root, "other"), childWildcard);

        Assert.True(DirectoryIndexBlacklist.Matches(_root, [childWildcard]));
        Assert.True(DirectoryIndexBlacklist.Matches(deep, [childWildcard]));
        Assert.False(DirectoryIndexBlacklist.Matches(Path.Combine(_root, "other"), [childWildcard]));
    }

    [Fact]
    public void Parent_segments_are_normalized_before_matching()
    {
        var child = Path.Combine(_root, "child");
        var pattern = Path.Combine(child, "..", "sibling", "*");
        var target = Path.Combine(_root, "sibling", "file.txt");

        Assert.True(PathGlob.Covers(target, pattern));
        AssertEquivalent(target, pattern);
        AssertEquivalent(_root, pattern);
        AssertEquivalent(Path.Combine(_root, "child"), pattern);
        Assert.True(DirectoryIndexBlacklist.Matches(target, [pattern]));
    }

    [Fact]
    public void Environment_variables_and_tilde_are_expanded_before_the_prefilter()
    {
        const string variable = "YAFM_BLACKLIST_TEST_ROOT";
        Environment.SetEnvironmentVariable(variable, _root);

        try
        {
            var envPattern = $"${variable}/child/**";
            var envTarget = Path.Combine(_root, "child", "deep", "file.txt");

            Assert.True(PathGlob.Covers(envTarget, envPattern));
            AssertEquivalent(envTarget, envPattern);
            AssertEquivalent(_root, envPattern);
            AssertEquivalent(Path.Combine(_root, "other"), envPattern);
            Assert.True(DirectoryIndexBlacklist.Matches(envTarget, [envPattern]));
            Assert.True(DirectoryIndexBlacklist.Matches(_root, [envPattern]));
        }
        finally
        {
            Environment.SetEnvironmentVariable(variable, null);
        }

        var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        var tildePattern = "~/yafm-blacklist-missing/**";

        if (home.Length > 0)
        {
            Assert.True(PathGlob.Covers(home, tildePattern));
            AssertEquivalent(home, tildePattern);
            Assert.True(DirectoryIndexBlacklist.Matches(home, [tildePattern]));
        }
    }

    [Fact]
    public void Wildcard_patterns_match_like_PathGlob()
    {
        var file = Path.Combine(_root, "child", "note.log");
        var other = Path.Combine(_root, "child", "note.txt");
        var cache = Path.Combine(_root, "a", "cache", "nested");
        var segmentPattern = Path.Combine(_root, "*", "cache", "**");

        AssertEquivalent(file, "**/*.log");
        AssertEquivalent(other, "**/*.log");
        AssertEquivalent(cache, segmentPattern);
        AssertEquivalent(Path.Combine(_root, "a", "other"), segmentPattern);

        Assert.True(DirectoryIndexBlacklist.Matches(file, ["**/*.log"]));
        Assert.False(DirectoryIndexBlacklist.Matches(other, ["**/*.log"]));
        Assert.True(DirectoryIndexBlacklist.Matches(cache, [segmentPattern]));
    }

    [Fact]
    public void Multiple_patterns_match_when_any_rule_covers_the_target()
    {
        var git = Path.Combine(_root, ".git", "objects");
        var cache = Path.Combine(_root, "uv", "cache");
        var other = Path.Combine(_root, "other", "file.txt");
        string[] patterns = ["", "  ", "**/.git/**", "C:\\not-used-here\\*.tmp", "**/uv/cache/**"];

        AssertEquivalent(git, patterns);
        AssertEquivalent(cache, patterns);
        AssertEquivalent(other, patterns);
        Assert.True(DirectoryIndexBlacklist.Matches(git, patterns));
        Assert.True(DirectoryIndexBlacklist.Matches(cache, patterns));
        Assert.False(DirectoryIndexBlacklist.Matches(other, patterns));
    }

    [Fact]
    public void Case_differences_follow_the_platform()
    {
        var target = Path.Combine(_root, "mixedcasedir", "file.txt");
        const string pattern = "**/MixedCaseDir/**";

        AssertEquivalent(target, pattern);

        var expected = OperatingSystem.IsWindows();
        Assert.Equal(expected, PathGlob.Covers(target, pattern));
        Assert.Equal(expected, DirectoryIndexBlacklist.Matches(target, [pattern]));
    }

    [Fact]
    public void Default_patterns_match_direct_PathGlob_Covers()
    {
        var defaults = DirectoryIndexBlacklist.Defaults();
        string[] targets =
        [
            Path.Combine(_root, ".git"),
            Path.Combine(_root, ".git", "objects"),
            Path.Combine(_root, "uv", "cache"),
            Path.Combine(_root, "uv", "cache", "nested"),
            Path.Combine(_root, "scoop", "buckets"),
            Path.Combine(_root, "scoop", "buckets", "bucket"),
            Path.Combine(_root, "other"),
            _root
        ];

        foreach (var target in targets)
        {
            var expected = defaults.Any(pattern => PathGlob.Covers(target, pattern));
            Assert.Equal(expected, DirectoryIndexBlacklist.Matches(target, defaults));
            Assert.Equal(expected, DirectoryIndexBlacklist.Matches(target, null));
        }

        Assert.True(DirectoryIndexBlacklist.Matches(Path.Combine(_root, ".git", "objects"), defaults));
        Assert.True(DirectoryIndexBlacklist.Matches(Path.Combine(_root, "uv", "cache"), defaults));
        Assert.True(DirectoryIndexBlacklist.Matches(Path.Combine(_root, "scoop", "buckets"), defaults));
        Assert.False(DirectoryIndexBlacklist.Matches(Path.Combine(_root, "other"), defaults));
    }

    [Fact]
    public void Mutating_a_pattern_list_in_place_recompiles_the_rules()
    {
        var git = Path.Combine(_root, ".git", "objects");
        var modules = Path.Combine(_root, "mixedcasedir", "file.txt");
        List<string> patterns = ["**/.git/**"];

        AssertEquivalent(git, [.. patterns]);
        Assert.True(DirectoryIndexBlacklist.Matches(git, patterns));

        patterns[0] = "**/MixedCaseDir/**";
        AssertEquivalent(git, [.. patterns]);
        AssertEquivalent(modules, [.. patterns]);
        Assert.False(DirectoryIndexBlacklist.Matches(git, patterns));
        Assert.Equal(OperatingSystem.IsWindows(), DirectoryIndexBlacklist.Matches(modules, patterns));

        patterns.Add("**/.git/**");
        AssertEquivalent(git, [.. patterns]);
        AssertEquivalent(modules, [.. patterns]);

        patterns.Clear();
        AssertEquivalent(git, [.. patterns]);
        Assert.False(DirectoryIndexBlacklist.Matches(git, patterns));
    }
}
