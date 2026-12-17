using System.Formats.Tar;
using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Archives can hold several members with the same name, as Rockstar IMG containers do. Every row
///     must still get one unique path, resolve back to the member the row belongs to, and never leak
///     archive rows into an ordinary folder's cached page.
/// </summary>
public sealed class ArchiveListingIdentityTests : IDisposable
{
    private const string FirstCamera = "first camera bytes";
    private const string SecondCamera = "second camera bytes";
    private const string ThirdCamera = "real camera (2) bytes";
    private const string FirstTxd = "first txd";
    private const string SecondTxd = "second txd";
    private const string FirstNote = "first note";
    private const string SecondNote = "second note";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-listing-identity-tests", Guid.NewGuid().ToString("N"));

    private readonly string _archive;

    public ArchiveListingIdentityTests()
    {
        var models = Path.Combine(_root, "models");
        Directory.CreateDirectory(models);

        // 32 files plus the models folder = 33 entries in the ordinary folder, like the repro.
        for (var index = 0; index < 32; index++)
            File.WriteAllText(Path.Combine(_root, $"file-{index:00}.txt"), $"file {index}");

        _archive = Path.Combine(models, "dupes.tar");
        WriteArchive(_archive);
    }

    public void Dispose()
    {
        Archives.Release([_archive]);
        Try.Run(() => Directory.Delete(_root, true));
    }

    private static void WriteArchive(string path)
    {
        using var file = File.Create(path);
        using var tar = new TarWriter(file, TarEntryFormat.Pax, true);

        WriteEntry(tar, "camera.dff", FirstCamera);
        WriteEntry(tar, "camera.dff", SecondCamera);
        WriteEntry(tar, "camera (2).dff", ThirdCamera);
        WriteEntry(tar, "airstuff2.txd", FirstTxd);
        WriteEntry(tar, "airstuff2.txd", SecondTxd);
        WriteEntry(tar, "docs/note.txt", FirstNote);
        WriteEntry(tar, "docs/note.txt", SecondNote);
    }

    private static void WriteEntry(TarWriter tar, string name, string text) =>
        tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, name)
        {
            DataStream = new MemoryStream(Encoding.UTF8.GetBytes(text))
        });

    [Fact]
    public void Duplicate_members_get_unique_names_and_each_alias_extracts_its_own_bytes()
    {
        var root = Archives.List(_archive, "");

        Assert.Equal(root.Entries.Count,
            root.Entries.Select(entry => entry.Name).Distinct(StringComparer.OrdinalIgnoreCase).Count());
        Assert.Equal(root.Entries.Count,
            root.Entries.Select(entry => entry.FullPath).Distinct(StringComparer.OrdinalIgnoreCase).Count());
        Assert.All(root.Entries, entry => Assert.Equal(-1, entry.Name.IndexOfAny(['\\', '/'])));

        // The real camera (2).dff keeps its name; the second camera.dff becomes camera (3).dff.
        Assert.Contains(root.Entries, entry => entry.Name == "camera.dff" && entry.Size == FirstCamera.Length);
        Assert.Contains(root.Entries, entry => entry.Name == "camera (2).dff" && entry.Size == ThirdCamera.Length);
        Assert.Contains(root.Entries, entry => entry.Name == "camera (3).dff" && entry.Size == SecondCamera.Length);
        Assert.Contains(root.Entries, entry => entry.Name == "airstuff2.txd" && entry.Size == FirstTxd.Length);
        Assert.Contains(root.Entries, entry => entry.Name == "airstuff2 (2).txd" && entry.Size == SecondTxd.Length);

        var docs = Archives.List(_archive, "docs");

        Assert.Equal(docs.Entries.Count,
            docs.Entries.Select(entry => entry.Name).Distinct(StringComparer.OrdinalIgnoreCase).Count());
        Assert.Equal(docs.Entries.Count,
            docs.Entries.Select(entry => entry.FullPath).Distinct(StringComparer.OrdinalIgnoreCase).Count());
        Assert.Contains(docs.Entries, entry => entry.Name == "note.txt" && entry.Size == FirstNote.Length);
        Assert.Contains(docs.Entries, entry => entry.Name == "note (2).txt" && entry.Size == SecondNote.Length);

        var firstCameraPath = Archives.VirtualPath(_archive, "", "camera.dff");
        var secondCameraPath = Archives.VirtualPath(_archive, "", "camera (3).dff");
        var thirdCameraPath = Archives.VirtualPath(_archive, "", "camera (2).dff");
        var firstNotePath = Archives.VirtualPath(_archive, "docs", "note.txt");
        var secondNotePath = Archives.VirtualPath(_archive, "docs", "note (2).txt");

        Assert.Equal(FirstCamera, File.ReadAllText(Archives.ExtractEntry(firstCameraPath)));
        Assert.Equal(SecondCamera, File.ReadAllText(Archives.ExtractEntry(secondCameraPath)));
        Assert.Equal(ThirdCamera, File.ReadAllText(Archives.ExtractEntry(thirdCameraPath)));
        Assert.Equal(FirstNote, File.ReadAllText(Archives.ExtractEntry(firstNotePath)));
        Assert.Equal(SecondNote, File.ReadAllText(Archives.ExtractEntry(secondNotePath)));

        // Name-addressed extraction stays deterministic: the first matching file in index order.
        var direct = Path.Combine(_root, "out", "camera.dff");
        Assert.Equal(direct, ArchiveEngine.ExtractEntry(_archive, "camera.dff", direct));
        Assert.Equal(FirstCamera, File.ReadAllText(direct));
    }

    [Fact]
    public async Task Listing_pages_keep_folder_and_archive_rows_separate_when_navigating_back()
    {
        var folderFirst = await ListingPages.Instance.ReadAsync(_root, "name", false, 0, 100,
            CancellationToken.None);

        Assert.Equal(Path.GetFullPath(_root), Path.GetFullPath(folderFirst.Path));
        Assert.Equal(33, folderFirst.Total);
        Assert.DoesNotContain(folderFirst.Entries, entry => entry.Name == "camera.dff");

        var expectedArchive = Archives.List(_archive, "");
        var archive = await ListingPages.Instance.ReadAsync(_archive, "name", false, 0, 100,
            CancellationToken.None);

        Assert.Equal(Path.GetFullPath(_archive), Path.GetFullPath(archive.Path));
        Assert.Equal(expectedArchive.Entries.Count, archive.Total);
        Assert.Contains(archive.Entries, entry => entry.Name == "camera (3).dff");

        // Another sort of the archive still cuts from the archive's own mapping.
        var archiveBySize = await ListingPages.Instance.ReadAsync(_archive, "size", true, 0, 50,
            CancellationToken.None);

        Assert.Equal(Path.GetFullPath(_archive), Path.GetFullPath(archiveBySize.Path));
        Assert.Equal(expectedArchive.Entries.Count, archiveBySize.Total);
        Assert.Equal(archive.Entries.Count(entry => entry.IsDirectory),
            archiveBySize.Entries.Count(entry => entry.IsDirectory));

        // Back to the folder: metadata and every page must be the folder's rows again.
        var folderAgain = await ListingPages.Instance.ReadAsync(_root, "name", false, 0, 100,
            CancellationToken.None);

        Assert.Equal(Path.GetFullPath(_root), Path.GetFullPath(folderAgain.Path));
        Assert.Equal(33, folderAgain.Total);
        Assert.Equal(folderFirst.Entries.Select(entry => entry.Name),
            folderAgain.Entries.Select(entry => entry.Name));
        Assert.DoesNotContain(folderAgain.Entries, entry => entry.Name.Contains("camera", StringComparison.Ordinal));

        var laterPage = await ListingPages.Instance.ReadAsync(_root, "name", false, 5, 10,
            CancellationToken.None);

        Assert.Equal(Path.GetFullPath(_root), Path.GetFullPath(laterPage.Path));
        Assert.Equal(folderAgain.Entries.Skip(5).Take(10).Select(entry => entry.Name),
            laterPage.Entries.Select(entry => entry.Name));

        var folderPayload = await ListingSource.Instance.RefreshAsync(_root, false, false,
            CancellationToken.None);
        var archivePayload = await ListingSource.Instance.RefreshAsync(_archive, false, false,
            CancellationToken.None);
        var folderPayloadAgain = await ListingSource.Instance.RefreshAsync(_root, false, false,
            CancellationToken.None);

        Assert.Equal(Path.GetFullPath(_root), Path.GetFullPath(folderPayload.Path));
        Assert.Equal(Path.GetFullPath(_archive), Path.GetFullPath(archivePayload.Path));
        Assert.Equal(expectedArchive.Entries.Count, archivePayload.Entries.Count);
        Assert.Equal(33, folderPayloadAgain.Entries.Count);
        Assert.NotSame(folderPayload, archivePayload);
    }
}
