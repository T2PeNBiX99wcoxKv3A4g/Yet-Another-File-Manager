using System.IO.Compression;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Copying an entry out of an archive gives the clipboard a real file. The archive itself is only
///     read, so the copy must survive the archive being closed or changed afterwards.
/// </summary>
public sealed class ArchiveCopyTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-copy-tests", Guid.NewGuid().ToString("N"));

    private readonly string _archive;

    public ArchiveCopyTests()
    {
        var source = Path.Combine(_root, "source");
        Directory.CreateDirectory(Path.Combine(source, "sub"));

        File.WriteAllText(Path.Combine(source, "readme.txt"), "hello");
        File.WriteAllText(Path.Combine(source, "sub", "nested.txt"), "nested");

        // A zip inside the zip: copying it out must copy the archive as a file, not descend into it.
        var nestedSource = Path.Combine(_root, "nested-source");
        Directory.CreateDirectory(nestedSource);
        File.WriteAllText(Path.Combine(nestedSource, "inner.txt"), "inner");
        ZipFile.CreateFromDirectory(nestedSource, Path.Combine(source, "nested.zip"), CompressionLevel.Fastest, false);

        Directory.CreateDirectory(_root);
        _archive = Path.Combine(_root, "sample.zip");
        ZipFile.CreateFromDirectory(source, _archive, CompressionLevel.Fastest, false);
    }

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    [Fact]
    public async Task Copying_a_file_out_leaves_a_real_copy()
    {
        var inside = Path.Combine(_archive, "readme.txt");

        Assert.False(Archives.IsArchiveEntry(_archive));
        Assert.True(Archives.IsArchiveEntry(inside));
        Assert.True(Archives.InSameArchive(inside, _archive));

        var copies = await Archives.MaterializeAsync([inside]);

        try
        {
            var copy = Assert.Single(copies);

            Assert.True(File.Exists(copy));
            Assert.Equal("hello", await File.ReadAllTextAsync(copy));

            // The copy is a snapshot, not a view into the archive.
            File.Delete(_archive);
            Assert.Equal("hello", await File.ReadAllTextAsync(copy));
        }
        finally
        {
            Try.Run(() => Directory.Delete(Path.GetDirectoryName(copies[0])!, true));
        }
    }

    [Fact]
    public async Task Copying_a_nested_archive_out_copies_the_file()
    {
        var copies = await Archives.MaterializeAsync([Path.Combine(_archive, "nested.zip")]);

        try
        {
            var copy = Assert.Single(copies);

            Assert.True(File.Exists(copy));
            Assert.EndsWith(".zip", copy, StringComparison.OrdinalIgnoreCase);
            Assert.Contains(Archives.List(copy, "").Entries, entry => entry.Name == "inner.txt");
        }
        finally
        {
            Try.Run(() => Directory.Delete(Path.GetDirectoryName(copies[0])!, true));
        }
    }

    [Fact]
    public async Task Copying_a_folder_out_keeps_what_is_below_it()
    {
        var inside = Path.Combine(_archive, "sub");
        var copies = await Archives.MaterializeAsync([inside]);

        try
        {
            var copy = Assert.Single(copies);

            Assert.True(Directory.Exists(copy));
            Assert.Equal("nested", await File.ReadAllTextAsync(Path.Combine(copy, "nested.txt")));

            // Nothing was taken out of the archive.
            var listing = Archives.List(_archive, "sub");
            Assert.Contains(listing.Entries, entry => entry.Name == "nested.txt");
        }
        finally
        {
            Try.Run(() => Directory.Delete(Path.GetDirectoryName(copies[0])!, true));
        }
    }
}
