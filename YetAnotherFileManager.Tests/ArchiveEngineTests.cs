using System.Formats.Tar;
using System.IO.Compression;
using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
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
    public void A_split_zip_set_is_joined_before_it_is_read()
    {
        var archive = Path.Combine(_root, "split.zip");
        File.Copy(_archive, archive, true);

        // A set made by cutting the finished archive leaves the index in its last part, so only
        // joining the parts back gives the engine the file it expects.
        var bytes = File.ReadAllBytes(archive);
        var cut = Math.Max(1, bytes.Length / 3);

        var first = Path.Combine(_root, "split.zip.001");
        File.WriteAllBytes(first, bytes[..cut]);
        File.WriteAllBytes(Path.Combine(_root, "split.zip.002"), bytes[cut..(cut * 2)]);
        File.WriteAllBytes(Path.Combine(_root, "split.zip.003"), bytes[(cut * 2)..]);
        File.Delete(archive);

        Assert.True(ArchiveEngine.IsSupported(first));

        var listing = Archives.List(first, "");

        Assert.Equal("docs", listing.Entries[0].Name);
        Assert.True(listing.Entries[0].IsDirectory);

        var target = Path.Combine(_root, "split-zip-out");
        Archives.Extract(first, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "docs", "note.txt")));
    }

    [Fact]
    public void A_set_named_only_by_its_numbers_is_joined_by_what_it_holds()
    {
        var bytes = File.ReadAllBytes(_archive);
        var cut = Math.Max(1, bytes.Length / 2);

        // `bundle.001` says nothing about the format it holds, but its parts are still one file.
        var first = Path.Combine(_root, "bundle.001");
        File.WriteAllBytes(first, bytes[..cut]);
        File.WriteAllBytes(Path.Combine(_root, "bundle.002"), bytes[cut..]);

        Assert.True(ArchiveEngine.IsSupported(first));
        Assert.Contains(Archives.List(first, "").Entries, entry => entry.Name == "readme.txt");
    }

    [Fact]
    public void A_zip_another_tool_spanned_keeps_the_reader_that_walks_its_parts()
    {
        // A spanned ZIP repeats the container's headers in every part, so joining it would not
        // rebuild one archive: it starts with the spanning signature instead of a local header.
        var first = Path.Combine(_root, "spanned.zip.001");
        File.WriteAllBytes(first, [(byte)'P', (byte)'K', 7, 8, 0, 0, 0, 0]);
        File.WriteAllBytes(Path.Combine(_root, "spanned.zip.002"), [0, 0, 0, 0]);

        Assert.False(ArchiveEngine.IsSupported(first));
        Assert.True(ArchiveEngine.MayFallBack(first, new ArchiveEngineException("Unsupported", "unsupported")));
    }

    [Fact]
    public void Only_what_the_engine_cannot_read_hands_the_file_to_an_older_reader()
    {
        var unsupported = new ArchiveEngineException("Unsupported", "unsupported format");

        // Everything the engine now covers is read through it, so a refusal there is its own failure
        // and is reported instead of being hidden behind a second reader.
        foreach (var name in new[]
                 {
                     "a.zip", "a.7z", "a.tar.gz", "a.iso", "a.cab", "a.wim", "a.swm", "a.esd", "a.chm",
                     "a.udf", "a.dmg", "a.vhd", "a.vmdk", "a.qcow2", "a.vdi", "a.squashfs", "a.cramfs",
                     "a.xar", "a.nsis", "a.arj"
                 })
        {
            Assert.True(ArchiveEngine.IsSupported(Path.Combine(_root, name)), name);
            Assert.False(ArchiveEngine.MayFallBack(Path.Combine(_root, name), unsupported), name);
        }

        // RAR waits for its codec to be wired in and ACE has no reader at all, so both stay with the
        // older path, also when that archive is what a split set was cut from.
        var rar = Path.Combine(_root, "set.rar.001");
        File.WriteAllBytes(rar, [(byte)'R', (byte)'a', (byte)'r', (byte)'!', 0x1A, 7, 0, 0]);
        File.WriteAllBytes(Path.Combine(_root, "set.rar.002"), [0, 0]);

        foreach (var name in new[] { "a.rar", "a.ace", "set.rar.001" })
            Assert.True(ArchiveEngine.MayFallBack(Path.Combine(_root, name), unsupported), name);

        // A set named only by its numbers claims no format, so its refusal proves nothing about the
        // engine and the older path may still open it.
        var plain = Path.Combine(_root, "plain.001");
        File.Copy(_archive, plain);

        Assert.True(ArchiveEngine.MayFallBack(plain, unsupported));

        // Any other failure is the engine's own and is never turned into a second attempt.
        Assert.False(ArchiveEngine.MayFallBack(Path.Combine(_root, "a.rar"),
            new ArchiveEngineException("Damaged", "the archive is damaged")));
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
