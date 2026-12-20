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
    private const string FirstRarText = "the first member\n";
    private const long SecondRarLength = 14;

    /// <summary>RAR 4 holding <c>first.txt</c>, the folder <c>docs</c> and <c>second.bin</c>.</summary>
    private const string Rar4 =
        "UmFyIRoHAM+QcwAADQAAAAAAAAAewXQAgCkAEQAAABEAAAACXDstLQU5plgUMAkAIAAAAGZpcnN0LnR4dHRo" +
        "ZSBmaXJzdCBtZW1iZXIKbAd04IAkAAAAAAAAAAAAAgAAAAAFOaZYFDAEABAAAABkb2NzvxF0AIAqAA4AAAAO" +
        "AAAAAlhtdRwFOaZYFDAKACAAAABzZWNvbmQuYmluAAH//goNf4AgdGFpbArEPXsAQAcA";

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
    public void An_existing_directory_at_a_file_member_s_name_is_left_alone()
    {
        var source = Path.Combine(_root, "source", "payload.txt");
        File.WriteAllText(source, "payload");
        var archive = Path.Combine(_root, "conflict.zip");

        ArchiveEngine.Create(archive, ArchiveFormat.Zip, new("store", 5, "none", null),
            [ArchiveMember.File("docs", source)]);

        var target = Path.Combine(_root, "conflict-out");
        Directory.CreateDirectory(Path.Combine(target, "docs"));
        File.WriteAllText(Path.Combine(target, "docs", "keep.txt"), "keep");

        var written = Archives.Extract(archive, target);

        Assert.Empty(written);
        Assert.Equal("keep", File.ReadAllText(Path.Combine(target, "docs", "keep.txt")));
    }

    [Fact]
    public void The_extraction_reports_overall_bytes_across_the_members()
    {
        var target = Path.Combine(_root, "overall");
        var reports = new List<ArchiveProgress>();

        var written = Archives.Extract(_archive, target, progress: reports.Add);

        var total = (long)(Encoding.UTF8.GetByteCount(Text) + Encoding.UTF8.GetByteCount(Note));
        Assert.Equal(2, written.Count);
        Assert.NotEmpty(reports);
        Assert.Equal(0, reports[0].Done);
        Assert.Equal(total, reports[0].Total);
        Assert.Contains(reports, report => report.Done > 0 && report.Done < total);
        Assert.Equal(total, reports.Max(report => report.Done));
        Assert.Contains(reports, report => report.Name == "readme.txt");
        Assert.Contains(reports, report => report.Name.Replace('\\', '/') == "docs/note.txt");
        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "docs", "note.txt")));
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
    public void A_zip_another_tool_spanned_is_read_through_its_parts()
    {
        // A spanned ZIP repeats the container's headers in every part and numbers the disks in each
        // record, so joining the parts would not rebuild one archive: the engine reads the parts as
        // one run of bytes instead.
        var first = Path.Combine(_root, "spanned.zip.001");
        var second = Path.Combine(_root, "spanned.zip.002");

        var (part1, part2) = SpannedZip(Text, Note);

        File.WriteAllBytes(first, part1);
        File.WriteAllBytes(second, part2);

        Assert.True(ArchiveEngine.IsSupported(first));

        var listing = Archives.List(first, "");

        Assert.Contains(listing.Entries, entry => entry.Name == "readme.txt" && entry.Size == Text.Length);
        Assert.Contains(listing.Entries, entry => entry.Name == "second.txt" && entry.Size == Note.Length);

        var target = Path.Combine(_root, "spanned-out");
        Archives.Extract(first, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "second.txt")));
    }

    /// <summary>
    ///     A spanned ZIP as a writer lays one out: part 1 opens with the spanning marker, each part
    ///     holds the members that fit on it, and the central directory closes the last part with the
    ///     disk numbers that say the set was never one file. The second member's local header starts
    ///     at offset zero of disk 1, so reading it needs the disk translation.
    /// </summary>
    private static (byte[] First, byte[] Second) SpannedZip(string firstText, string secondText)
    {
        var firstName = Encoding.ASCII.GetBytes("readme.txt");
        var secondName = Encoding.ASCII.GetBytes("second.txt");
        var firstData = Encoding.UTF8.GetBytes(firstText);
        var secondData = Encoding.UTF8.GetBytes(secondText);

        using var firstPart = new MemoryStream();

        using (var writer = new BinaryWriter(firstPart, Encoding.UTF8, true))
        {
            // The spanning marker sits in front of the first disk's first member, which is why that
            // member's offset inside the disk is four bytes and not zero.
            writer.Write(0x08074B50u);
            WriteLocal(writer, firstName, firstData);
        }

        using var secondPart = new MemoryStream();

        using (var writer = new BinaryWriter(secondPart, Encoding.UTF8, true))
        {
            WriteLocal(writer, secondName, secondData);

            var directoryOffset = (uint)secondPart.Length;

            WriteCentral(writer, firstName, firstData, 0, 4);
            WriteCentral(writer, secondName, secondData, 1, 0);

            var directorySize = (uint)secondPart.Length - directoryOffset;

            writer.Write(0x06054B50u);
            writer.Write((ushort)1); // this disk
            writer.Write((ushort)1); // the disk the directory is on
            writer.Write((ushort)2); // entries on this disk
            writer.Write((ushort)2); // entries in all
            writer.Write(directorySize);
            writer.Write(directoryOffset);
            writer.Write((ushort)0);
        }

        return (firstPart.ToArray(), secondPart.ToArray());
    }

    private static void WriteLocal(BinaryWriter writer, byte[] name, byte[] data)
    {
        writer.Write(0x04034B50u);
        writer.Write((ushort)20);
        writer.Write((ushort)0);
        writer.Write((ushort)0);
        writer.Write((ushort)0);
        writer.Write((ushort)0x5A21);
        writer.Write(Crc32(data));
        writer.Write((uint)data.Length);
        writer.Write((uint)data.Length);
        writer.Write((ushort)name.Length);
        writer.Write((ushort)0);
        writer.Write(name);
        writer.Write(data);
    }

    private static void WriteCentral(BinaryWriter writer, byte[] name, byte[] data, ushort disk, uint offset)
    {
        writer.Write(0x02014B50u);
        writer.Write((ushort)(20 | (3 << 8)));
        writer.Write((ushort)20);
        writer.Write((ushort)0);
        writer.Write((ushort)0);
        writer.Write((ushort)0);
        writer.Write((ushort)0x5A21);
        writer.Write(Crc32(data));
        writer.Write((uint)data.Length);
        writer.Write((uint)data.Length);
        writer.Write((ushort)name.Length);
        writer.Write((ushort)0);
        writer.Write((ushort)0);
        writer.Write(disk);
        writer.Write((ushort)0);
        writer.Write(0x81A4_0000u);
        writer.Write(offset);
        writer.Write(name);
    }

    private static uint Crc32(byte[] data)
    {
        var crc = 0xFFFF_FFFFu;

        foreach (var value in data)
        {
            crc ^= value;

            for (var bit = 0; bit < 8; bit++)
                crc = (crc & 1) != 0 ? (crc >> 1) ^ 0xEDB8_8320u : crc >> 1;
        }

        return ~crc;
    }

    [Fact]
    public void Every_offered_extension_is_one_the_engine_opens()
    {
        foreach (var extension in ArchiveFormats.Extensions.Except([".001"], StringComparer.OrdinalIgnoreCase))
        {
            var name = $"a{extension}";

            Assert.True(ArchiveEngine.IsSupported(Path.Combine(_root, name)), name);
            Assert.True(Archives.IsArchive(Path.Combine(_root, name)), name);
        }

        // A set is the archive it holds, cut into numbered parts.
        var set = Path.Combine(_root, "a.tar.001");
        File.WriteAllBytes(set, [0]);

        Assert.True(ArchiveEngine.IsSupported(set));
        Assert.True(Archives.IsArchive(set));

        // A name the window does not offer is not an archive either.
        Assert.False(Archives.IsArchive(Path.Combine(_root, "a.txt")));
        Assert.False(ArchiveEngine.IsSupported(Path.Combine(_root, "a.txt")));
    }

    [Fact]
    public void A_file_forced_open_as_an_archive_does_not_need_a_listed_extension()
    {
        var renamed = Path.Combine(_root, "renamed.data");
        File.Copy(_archive, renamed);

        Assert.False(Archives.IsArchive(renamed));
        Assert.True(Archives.Force(renamed));
        Assert.True(Archives.IsArchive(renamed));
        Assert.Contains(Archives.List(renamed, "").Entries, entry => entry.Name == "readme.txt");
    }

    [Fact]
    public void The_engine_reads_a_seven_zip_it_wrote()
    {
        var archive = Path.Combine(_root, "bundle.7z");
        var source = Path.Combine(_root, "source", "readme.txt");

        ArchiveEngine.Create(archive, ArchiveFormat.SevenZip, new("lzma2", 5, "none", null),
            [ArchiveMember.File("readme.txt", source)]);

        var listing = Archives.List(archive, "");

        Assert.Contains(listing.Entries, entry => entry.Name == "readme.txt" && entry.Size == Text.Length);

        var target = Path.Combine(_root, "seven-out");
        Archives.Extract(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "readme.txt")));
    }

    [Fact]
    public void The_engine_reads_a_rar()
    {
        // The RAR 4 fixture the engine's own tests use: `first.txt`, the folder `docs` and
        // `second.bin`. Nothing on this machine writes RAR, so the bytes are checked in as text.
        var archive = Path.Combine(_root, "legacy.rar");
        File.WriteAllBytes(archive, Convert.FromBase64String(Rar4));

        var listing = Archives.List(archive, "");

        Assert.Equal("docs", listing.Entries[0].Name);
        Assert.True(listing.Entries[0].IsDirectory);
        Assert.Contains(listing.Entries, entry => entry.Name == "first.txt" && entry.Size == FirstRarText.Length);

        var target = Path.Combine(_root, "rar-out");
        Archives.Extract(archive, target);

        Assert.Equal(FirstRarText, File.ReadAllText(Path.Combine(target, "first.txt")));
        Assert.Equal(SecondRarLength, new FileInfo(Path.Combine(target, "second.bin")).Length);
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
