using System.Formats.Tar;
using System.IO.Compression;
using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The read path runs on the archive engine: a ZIP the framework wrote is listed and taken apart
///     through it, with the names, order and folder rules the interface already showed.
/// </summary>
public sealed class ArchiveEngineTests : IDisposable
{
    private const string Text = "the archive engine reads this text back";
    private const string Note = "a file below a folder";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-engine-tests", Guid.NewGuid().ToString("N"));

    private readonly string _archive;

    public ArchiveEngineTests()
    {
        var source = Path.Combine(_root, "source");
        Directory.CreateDirectory(Path.Combine(source, "docs"));

        File.WriteAllText(Path.Combine(source, "readme.txt"), Text);
        File.WriteAllText(Path.Combine(source, "docs", "note.txt"), Note);

        _archive = Path.Combine(_root, "sample.zip");
        ZipFile.CreateFromDirectory(source, _archive, CompressionLevel.Fastest, false);
    }

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    [Fact]
    public void The_engine_lists_a_zip_the_app_can_show()
    {
        Assert.True(ArchiveEngine.IsSupported(_archive));
        Assert.False(ArchiveEngine.IsSupported(Path.Combine(_root, "notes.txt")));

        var listing = ArchiveEngine.List(_archive);

        Assert.False(listing.Encrypted);
        Assert.Contains(listing.Entries, entry => entry.Name == "readme.txt"
                                                  && !entry.IsDirectory
                                                  && entry.Size == Text.Length);
        Assert.Contains(listing.Entries, entry => entry.Name.Replace('\\', '/') == "docs/note.txt");

        // The listing the interface draws keeps folders first, even though the archive only names
        // the folder through the file below it.
        var drawn = Archives.List(_archive, "");

        Assert.True(drawn.Entries[0].IsDirectory);
        Assert.Equal("docs", drawn.Entries[0].Name);
        Assert.Contains(drawn.Entries, entry => entry.Name == "readme.txt" && !entry.IsDirectory);
        Assert.Equal(Text.Length, drawn.Entries.First(entry => entry.Name == "readme.txt").Size);
    }

    [Fact]
    public void The_engine_extracts_a_zip_into_the_target_folder()
    {
        var target = Path.Combine(_root, "out");

        Archives.Extract(_archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "docs", "note.txt")));

        // A second extraction must never replace a file the user already has there.
        File.WriteAllText(Path.Combine(target, "readme.txt"), "edited");
        Archives.Extract(_archive, target);

        Assert.Equal("edited", File.ReadAllText(Path.Combine(target, "readme.txt")));
    }

    [Fact]
    public void The_engine_writes_one_member_and_reports_it()
    {
        var entry = ArchiveEngine.List(_archive).Entries.First(candidate => candidate.Name == "readme.txt");
        var destination = Path.Combine(_root, "one", "readme.txt");
        var reports = new List<ArchiveProgress>();

        var opened = ArchiveEngine.ExtractEntry(_archive, entry.Index, destination, progress: reports.Add);

        Assert.Equal(destination, opened);
        Assert.Equal(Text, File.ReadAllText(destination));
        Assert.Contains(reports, report => report.Name == "readme.txt" && report.Total == Text.Length);

        // A name the archive does not hold is not an extraction at all.
        Assert.Null(ArchiveEngine.ExtractEntry(_archive, "missing.txt", Path.Combine(_root, "one", "missing.txt")));
    }

    [Fact]
    public void The_engine_reads_a_compressed_tar()
    {
        var archive = Path.Combine(_root, "bundle.tar.gz");

        using (var file = File.Create(archive))
        using (var gzip = new GZipStream(file, CompressionLevel.Fastest))
        using (var tar = new TarWriter(gzip, TarEntryFormat.Pax, true))
        {
            tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, "docs/note.txt")
            {
                DataStream = new MemoryStream(Encoding.UTF8.GetBytes(Note))
            });
        }

        Assert.True(ArchiveEngine.IsSupported(archive));

        var listing = Archives.List(archive, "");

        Assert.Equal("docs", listing.Entries[0].Name);
        Assert.True(listing.Entries[0].IsDirectory);

        var inside = Archives.List(archive, "docs");

        Assert.Contains(inside.Entries, entry => entry.Name == "note.txt" && entry.Size == Note.Length);

        var target = Path.Combine(_root, "tar-out");
        Archives.Extract(archive, target);

        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "docs", "note.txt")));
    }

    [Fact]
    public void A_split_set_is_joined_before_it_is_read()
    {
        var whole = Path.Combine(_root, "parts.tar");

        using (var file = File.Create(whole))
        using (var tar = new TarWriter(file, TarEntryFormat.Pax, true))
        {
            tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, "note.txt")
            {
                DataStream = new MemoryStream(Encoding.UTF8.GetBytes(Note))
            });
        }

        // The parts of a set are a plain cut of the finished archive.
        var bytes = File.ReadAllBytes(whole);
        var half = bytes.Length / 2;
        var first = Path.Combine(_root, "parts.tar.001");
        File.WriteAllBytes(first, bytes[..half]);
        File.WriteAllBytes(Path.Combine(_root, "parts.tar.002"), bytes[half..]);
        File.Delete(whole);

        Assert.True(ArchiveEngine.IsSupported(first));
        Assert.Contains(ArchiveEngine.List(first).Entries, entry => entry.Name == "note.txt");

        var target = Path.Combine(_root, "split-out");
        Archives.Extract(first, target);

        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "note.txt")));
    }

    [Fact]
    public void A_stop_ends_the_extraction()
    {
        using var cancellation = new CancellationTokenSource();
        cancellation.Cancel();

        Assert.Throws<OperationCanceledException>(() =>
            ArchiveEngine.Extract(_archive, null, Path.Combine(_root, "stopped"), token: cancellation.Token));
    }
}
