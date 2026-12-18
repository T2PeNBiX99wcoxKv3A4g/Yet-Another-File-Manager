using YetAnotherFileManager.Interop;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Directory attribute lookups share one shell answer, but a volume root has its own drive icon
///     and must keep a path-specific key so it cannot replace every folder's icon.
/// </summary>
public sealed class ShellIconCacheTests
{
    [Fact]
    public void Volume_roots_are_recognized()
    {
        Assert.True(ShellIconKey.IsVolumeRoot(@"C:\"));
        Assert.True(ShellIconKey.IsVolumeRoot(@"C:"));
        Assert.True(ShellIconKey.IsVolumeRoot("C:/"));
        Assert.False(ShellIconKey.IsVolumeRoot(@"C:\folder"));
        Assert.False(ShellIconKey.IsVolumeRoot(""));
    }

    [Fact]
    public void Volume_roots_do_not_share_the_directory_attribute_cache_key()
    {
        var root = ShellIconKey.CacheKey('l', @"N:\", true, true);
        var firstFolder = ShellIconKey.CacheKey('l', @"N:\one", true, true);
        var secondFolder = ShellIconKey.CacheKey('l', @"N:\two", true, true);

        Assert.NotEqual(root, firstFolder);
        Assert.Equal(firstFolder, secondFolder);
        Assert.Equal(@"l|p|d|N:\", root);
        Assert.Equal("l|a|d|", firstFolder);
    }

    [Fact]
    public void Volume_root_real_lookup_key_is_separate_from_folder_cache_key()
    {
        var root = ShellIconKey.CacheKey('l', @"N:\", true, false);
        var folder = ShellIconKey.CacheKey('l', @"N:\one", true, true);

        Assert.NotEqual(root, folder);
        Assert.Equal(@"l|p|d|N:\", root);
    }

    [Fact]
    public void File_attribute_keys_stay_shared_by_extension()
    {
        Assert.Equal("l|a|f|.txt", ShellIconKey.CacheKey('l', @"N:\one.txt", false, true));
        Assert.Equal("l|a|f|.txt", ShellIconKey.CacheKey('l', @"N:\two.txt", false, true));
        Assert.NotEqual(ShellIconKey.CacheKey('l', @"N:\one.lnk", false, true),
            ShellIconKey.CacheKey('l', @"N:\two.exe", false, true));
    }
}

