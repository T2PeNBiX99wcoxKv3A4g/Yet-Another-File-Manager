using System.Formats.Tar;
using System.IO.Compression;
using System.Text;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     An archive that gives its members up as it unpacks them: the file is cut down behind each one,
///     so an extraction the drive could not hold beside the archive still comes out. Everything is
///     written into the test's own temporary folder.
/// </summary>
public sealed class InPlaceExtractTests : IDisposable
{
    private const string Text = "the drain hands this text back";
    private const string Note = "a file below a folder, out of the same archive";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-in-place-extract-tests", Guid.NewGuid().ToString("N"));

    public InPlaceExtractTests()
    {
        var source = Path.Combine(_root, "source");
        Directory.CreateDirectory(Path.Combine(source, "docs"));

        File.WriteAllText(Path.Combine(source, "readme.txt"), Text);
        File.WriteAllText(Path.Combine(source, "docs", "note.txt"), Note);
    }

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    /// <summary>A ZIP of <c>readme.txt</c> and <c>docs/note.txt</c>, written by the framework.</summary>
    private string Zip()
    {
        var archive = Path.Combine(_root, "sample.zip");
        ZipFile.CreateFromDirectory(Path.Combine(_root, "source"), archive, CompressionLevel.Fastest, false);

        return archive;
    }

    /// <summary>The same two members as a plain TAR, which is the other container that can be cut.</summary>
    private string Tar()
    {
        var archive = Path.Combine(_root, "sample.tar");

        using var file = File.Create(archive);
        using var tar = new TarWriter(file, TarEntryFormat.Pax, true);

        tar.WriteEntry(new PaxTarEntry(TarEntryType.Directory, "docs/"));
        tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, "readme.txt")
        {
            DataStream = new MemoryStream(Encoding.UTF8.GetBytes(Text))
        });
        tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, "docs/note.txt")
        {
            DataStream = new MemoryStream(Encoding.UTF8.GetBytes(Note))
        });

        return archive;
    }

    [Fact]
    public void A_zip_is_emptied_and_leaves_its_members_behind()
    {
        var archive = Zip();
        var target = Path.Combine(_root, "zip-out");
        var reports = new List<ArchiveProgress>();

        ArchiveEngine.ExtractInPlace(archive, target, progress: reports.Add);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "docs", "note.txt")));

        // The archive gave itself up as the members came out, so there is nothing left to delete.
        Assert.False(File.Exists(archive));

        // A drain reports the bytes written across the archive, including those written before the
        // last member lands, so one large member still moves the status bar.
        Assert.Contains(reports, report => report.Name == "readme.txt");
        var totalBytes = (long)(Encoding.UTF8.GetByteCount(Text) + Encoding.UTF8.GetByteCount(Note));
        Assert.Equal(totalBytes, reports.Max(report => report.Total));
        Assert.Contains(reports, report => report.Done == totalBytes && report.Total == totalBytes);
    }

    [Fact]
    public void An_in_place_archive_reports_its_total_before_the_first_member()
    {
        var archive = Zip();
        var target = Path.Combine(_root, "zip-total-out");
        var reports = new List<ArchiveProgress>();

        Archives.ExtractInPlace(archive, target, progress: reports.Add);

        Assert.NotEmpty(reports);
        Assert.Equal(0, reports[0].Done);
        Assert.Equal(Encoding.UTF8.GetByteCount(Text) + Encoding.UTF8.GetByteCount(Note),
            reports[0].Total);
    }

    [Fact]
    public void A_plain_tar_is_emptied_the_same_way()
    {
        var archive = Tar();
        var target = Path.Combine(_root, "tar-out");

        ArchiveEngine.ExtractInPlace(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "docs", "note.txt")));
        Assert.False(File.Exists(archive));
    }

    [Fact]
    public void A_container_the_engine_cannot_drain_is_refused_without_touching_it()
    {
        var source = Path.Combine(_root, "source", "readme.txt");
        var archive = Path.Combine(_root, "bundle.7z");

        ArchiveEngine.Create(archive, ArchiveFormat.SevenZip, new("lzma2", 5, "none", null),
            [ArchiveMember.File("readme.txt", source)]);

        var target = Path.Combine(_root, "seven-out");
        var fault = Assert.Throws<ArchiveEngineException>(() => ArchiveEngine.ExtractInPlace(archive, target));

        Assert.True(fault.Unsupported);

        // The engine turns the container down before it cuts anything, so both sides are as they were.
        Assert.True(File.Exists(archive));
        Assert.Empty(Directory.GetFiles(target, "*", SearchOption.AllDirectories));

        // The app falls back to the extraction it always did, and answers the files it wrote.
        var written = Archives.ExtractInPlace(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "readme.txt")));
        Assert.Contains(written, file => file.EndsWith("readme.txt", StringComparison.Ordinal));
    }

    [Fact]
    public void Only_a_zip_or_a_plain_tar_has_a_file_to_cut()
    {
        Assert.True(InPlaceExtract.Drains(Zip()));
        Assert.True(InPlaceExtract.Drains(Tar()));

        // Another format, a compressed TAR whose offsets live in its stream, and a set of parts.
        var seven = Path.Combine(_root, "bundle.7z");
        ArchiveEngine.Create(seven, ArchiveFormat.SevenZip, new("lzma2", 5, "none", null),
            [ArchiveMember.File("readme.txt", Path.Combine(_root, "source", "readme.txt"))]);
        Assert.False(InPlaceExtract.Drains(seven));

        var rar = Path.Combine(_root, "bundle.rar");
        File.WriteAllText(rar, "not a RAR archive");
        Assert.False(InPlaceExtract.Drains(rar));

        var gzip = Path.Combine(_root, "bundle.tar.gz");
        using (var stream = new GZipStream(File.Create(gzip), CompressionLevel.Fastest))
            stream.Write("not a tar"u8);
        Assert.False(InPlaceExtract.Drains(gzip));

        var part = Path.Combine(_root, "bundle.zip.001");
        File.WriteAllText(part, "not a split ZIP");
        Assert.False(InPlaceExtract.Drains(part));
    }

    [Fact]
    public void The_archive_and_the_folder_have_to_share_one_drive()
    {
        Assert.True(InPlaceExtract.SameVolume(Path.Combine(_root, "a.zip"), Path.Combine(_root, "out")));

        // A second drive, when the machine has one, is the case the drain cannot help with: cutting
        // the archive frees room the destination cannot spend.
        var other = DriveInfo.GetDrives()
            .Where(drive => Try.Run(() => drive.IsReady).GetOrElse(_ => false))
            .Select(drive => drive.RootDirectory.FullName)
            .FirstOrDefault(root => !string.Equals(root, Path.GetPathRoot(_root),
                StringComparison.OrdinalIgnoreCase));

        if (other is not null)
            Assert.False(InPlaceExtract.SameVolume(Path.Combine(_root, "a.zip"), Path.Combine(other, "out")));
    }

    [Fact]
    public void The_setting_is_off_by_default()
    {
        Assert.False(AppSettings.Default.ExtractInPlace is true);
        Assert.False(AppSettings.Default.ExtractsInPlace);

        // An older settings file has no such field at all, which reads as the same answer.
        Assert.False((AppSettings.Default with { ExtractInPlace = null }).ExtractsInPlace);
    }

    [Fact]
    public void The_ordinary_extraction_wins_while_the_drive_can_hold_both()
    {
        const long gigabyte = 1024L * 1024 * 1024;

        // Room for the archive and everything inside it: the quicker way, and the archive stays whole.
        Assert.Equal(ExtractRoute.Normal, InPlaceExtract.Route(50 * gigabyte, 20 * gigabyte, 4 * gigabyte));

        // Only the archive's own room: emptying it is the one way the extraction fits.
        Assert.Equal(ExtractRoute.InPlace, InPlaceExtract.Route(5 * gigabyte, 20 * gigabyte, 2 * gigabyte));

        // Not even the largest member: nothing is touched, and the app says so.
        Assert.Equal(ExtractRoute.NoRoom, InPlaceExtract.Route(gigabyte, 20 * gigabyte, 3 * gigabyte));

        // The margin is kept by both ways, so a nearly full drive is never started on.
        Assert.Equal(ExtractRoute.NoRoom, InPlaceExtract.Route(2 * gigabyte, gigabyte, gigabyte / 2));
        Assert.Equal(ExtractRoute.Normal, InPlaceExtract.Route(4 * gigabyte, gigabyte, gigabyte));
    }

    [Fact]
    public void A_folder_that_already_holds_one_of_the_names_is_left_to_the_ordinary_extraction()
    {
        var archive = Zip();
        var target = Path.Combine(_root, "taken");
        var listing = ArchiveEngine.List(archive);

        Assert.False(InPlaceExtract.Occupied(listing, target));

        // A drain never writes over a file the user already has, and the ordinary extraction passes
        // it by, so this is what tells the two apart before anything is cut.
        Directory.CreateDirectory(Path.Combine(target, "docs"));
        File.WriteAllText(Path.Combine(target, "docs", "note.txt"), "the user's own file");

        Assert.True(InPlaceExtract.Occupied(listing, target));
    }

    [Fact]
    public void A_container_the_drain_cannot_take_is_left_to_the_ordinary_extraction()
    {
        var archive = Zip();
        var target = Path.Combine(_root, "decided");

        // This machine has far more room than the archive holds, so the ordinary way is chosen and
        // the archive is not emptied.
        Assert.Equal(ExtractRoute.Normal, InPlaceExtract.Decide(archive, target, inPlace: true));

        var seven = Path.Combine(_root, "bundle.7z");
        ArchiveEngine.Create(seven, ArchiveFormat.SevenZip, new("lzma2", 5, "none", null),
            [ArchiveMember.File("readme.txt", Path.Combine(_root, "source", "readme.txt"))]);

        Assert.Equal(ExtractRoute.Normal, InPlaceExtract.Decide(seven, Path.Combine(_root, "seven"), inPlace: true));
    }

    [Fact]
    public void A_run_that_did_not_ask_for_the_drain_is_never_emptied()
    {
        var archive = Zip();

        // The same archive and folder as above, but this run kept the setting off: whatever the drive
        // would allow, the archive stays whole until the extraction is done.
        Assert.Equal(ExtractRoute.Normal, InPlaceExtract.Decide(archive, Path.Combine(_root, "kept"), inPlace: false));
    }
}
