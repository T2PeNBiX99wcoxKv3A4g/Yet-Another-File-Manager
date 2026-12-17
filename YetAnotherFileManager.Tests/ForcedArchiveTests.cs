using System.IO.Compression;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     "Open as archive" is a one-time hint: forcing a non-archive file makes archive paths treat it
///     as one, and releasing it restores the extension rules while the file still probes as an
///     archive by content.
/// </summary>
public sealed class ForcedArchiveTests : IDisposable
{
    private const string Text = "the forced archive reads this text back";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-forced-archive-tests", Guid.NewGuid().ToString("N"));

    private readonly string _forced;
    private readonly string _other;

    public ForcedArchiveTests()
    {
        Directory.CreateDirectory(_root);

        var source = Path.Combine(_root, "source");
        Directory.CreateDirectory(source);
        File.WriteAllText(Path.Combine(source, "readme.txt"), Text);

        var archive = Path.Combine(_root, "sample.zip");
        ZipFile.CreateFromDirectory(source, archive, CompressionLevel.Fastest, false);

        _forced = Path.Combine(_root, "renamed.bin");
        _other = Path.Combine(_root, "other.dat");
        File.Copy(archive, _forced);
        File.Copy(archive, _other);
    }

    public void Dispose()
    {
        Archives.Release([_forced, _other]);
        Try.Run(() => Directory.Delete(_root, true));
    }

    [Fact]
    public void Releasing_a_forced_archive_restores_the_extension_rules()
    {
        Assert.False(Archives.IsArchive(_forced));
        Assert.False(Archives.IsArchiveLocation(_forced));
        Assert.False(Archives.TrySplit(_forced, out _, out _));

        Assert.True(Archives.Force(_forced));
        Assert.True(Archives.IsArchive(_forced));
        Assert.True(Archives.IsArchiveLocation(_forced));
        Assert.True(Archives.IsArchiveLocation(Path.Combine(_forced, "docs")));
        Assert.True(Archives.TrySplit(_forced, out var archive, out var inner));
        Assert.Equal(Path.GetFullPath(_forced), archive);
        Assert.Equal("", inner);
        Assert.Contains(Archives.List(_forced, "").Entries,
            entry => entry.Name == "readme.txt" && entry.Size == Text.Length);

        // A non-canonical spelling still releases the full-path key the force stored.
        Archives.Release([Path.Combine(_root, ".", Path.GetFileName(_forced))]);

        Assert.False(Archives.IsArchive(_forced));
        Assert.False(Archives.IsArchiveLocation(_forced));
        Assert.False(Archives.IsArchiveLocation(Path.Combine(_forced, "docs")));
        Assert.False(Archives.TrySplit(_forced, out _, out _));
        Assert.False(Archives.IsArchiveEntry(Path.Combine(_forced, "readme.txt")));

        // The bytes are still a real archive; only the temporary forced classification is gone.
        Assert.True(Archives.Describe(_forced).IsArchive);
    }

    [Fact]
    public void Releasing_one_forced_archive_leaves_another_forced()
    {
        Assert.True(Archives.Force(_forced));
        Assert.True(Archives.Force(_other));

        Archives.Release([_forced]);

        Assert.False(Archives.IsArchive(_forced));
        Assert.True(Archives.IsArchive(_other));
        Assert.True(Archives.TrySplit(_other, out _, out _));
        Assert.True(Archives.IsArchiveLocation(Path.Combine(_other, "folder")));

        Archives.Release([_other]);

        Assert.False(Archives.IsArchive(_other));
    }
}
