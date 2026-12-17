using System.Formats.Tar;
using System.IO.Compression;
using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     A Unity <c>.unitypackage</c> is a gzipped TAR of GUID folders. Opened as an archive, it must show
///     the Unity project tree named by each group's <c>pathname</c> and hide Unity's import preview,
///     while ordinary gzipped TAR archives keep their raw entries.
/// </summary>
public sealed class UnityPackageArchiveTests : IDisposable
{
    private const string IconGuid = "0123456789abcdef0123456789abcdef";
    private const string FolderGuid = "fedcba9876543210fedcba9876543210";
    private const string TextGuid = "aaaabbbbccccddddeeeeffff00001111";
    private const string EmptyFolderGuid = "11223344556677889900aabbccddeeff";

    private const string IconPath = "Assets/TestPack/Textures/icon.png";
    private const string IconAsset = "the icon asset bytes";
    private const string IconMeta = "fileFormatVersion: 2\n guid: 0123456789abcdef0123456789abcdef";
    private const string IconPreview = "Unity package import preview";
    private const string FolderPath = "Assets/TestPack/Materials";
    private const string FolderMeta = "folderAsset: yes\n guid: fedcba9876543210fedcba9876543210";
    private const string EmptyFolderPath = "Assets/TestPack/Empty";
    private const string TextPath = "Assets/Test Pack/日本語.txt";
    private const string TextAsset = "テキストの内容";
    private const string TextMeta = "fileFormatVersion: 2\n guid: aaaabbbbccccddddeeeeffff00001111";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-unitypackage-tests", Guid.NewGuid().ToString("N"));

    private readonly string _package;

    public UnityPackageArchiveTests()
    {
        Directory.CreateDirectory(_root);
        _package = Path.Combine(_root, "sample.unitypackage");

        using var file = File.Create(_package);
        using var gzip = new GZipStream(file, CompressionLevel.Fastest);
        using var tar = new TarWriter(gzip, TarEntryFormat.Pax, true);

        // A regular asset with its meta and Unity's import preview.
        WriteDirectory(tar, IconGuid);
        WriteText(tar, $"{IconGuid}/pathname", IconPath);
        WriteText(tar, $"{IconGuid}/asset", IconAsset);
        WriteText(tar, $"{IconGuid}/asset.meta", IconMeta);
        WriteText(tar, $"{IconGuid}/preview.png", IconPreview);

        // A folder group: no asset, only the folder meta.
        WriteDirectory(tar, FolderGuid);
        WriteText(tar, $"{FolderGuid}/pathname", FolderPath);
        WriteText(tar, $"{FolderGuid}/asset.meta", FolderMeta);
        WriteText(tar, $"{FolderGuid}/preview.png", IconPreview);

        // A folder with only a pathname.
        WriteDirectory(tar, EmptyFolderGuid);
        WriteText(tar, $"{EmptyFolderGuid}/pathname", EmptyFolderPath);

        // A path with spaces and non-ASCII characters.
        WriteDirectory(tar, TextGuid);
        WriteText(tar, $"{TextGuid}/pathname", TextPath);
        WriteText(tar, $"{TextGuid}/asset", TextAsset);
        WriteText(tar, $"{TextGuid}/asset.meta", TextMeta);
        WriteText(tar, $"{TextGuid}/preview.png", IconPreview);
    }

    public void Dispose()
    {
        Archives.Release([_package]);
        Try.Run(() => Directory.Delete(_root, true));
    }

    private static void WriteDirectory(TarWriter tar, string name) =>
        tar.WriteEntry(new PaxTarEntry(TarEntryType.Directory, name));

    private static void WriteText(TarWriter tar, string name, string text) =>
        tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, name)
        {
            DataStream = new MemoryStream(Encoding.UTF8.GetBytes(text))
        });

    private static long SizeOf(string text) => Encoding.UTF8.GetByteCount(text);

    private string PlainTarGz()
    {
        var archive = Path.Combine(_root, "plain.tar.gz");

        using var file = File.Create(archive);
        using var gzip = new GZipStream(file, CompressionLevel.Fastest);
        using var tar = new TarWriter(gzip, TarEntryFormat.Pax, true);
        WriteText(tar, "readme.txt", "raw tar root file");
        WriteText(tar, "docs/note.txt", "raw tar nested file");

        return archive;
    }

    [Fact]
    public void The_root_listing_shows_the_project_folder_and_no_guid_or_preview_rows()
    {
        var root = Archives.List(_package, "");

        var assets = Assert.Single(root.Entries);
        Assert.Equal("Assets", assets.Name);
        Assert.True(assets.IsDirectory);
        Assert.DoesNotContain(root.Entries, entry => entry.Name == IconGuid || entry.Name == FolderGuid
            || entry.Name == TextGuid || entry.Name == EmptyFolderGuid);
        Assert.DoesNotContain(root.Entries, entry => entry.Name == "preview.png");
    }

    [Fact]
    public void Folders_list_the_mapped_asset_meta_folder_and_non_ascii_entries()
    {
        var textures = Archives.List(_package, "Assets/TestPack/Textures");

        Assert.Contains(textures.Entries, entry => entry.Name == "icon.png"
            && !entry.IsDirectory && entry.Size == SizeOf(IconAsset));
        Assert.Contains(textures.Entries, entry => entry.Name == "icon.png.meta"
            && !entry.IsDirectory && entry.Size == SizeOf(IconMeta));
        Assert.DoesNotContain(textures.Entries, entry => entry.Name == "preview.png");

        var pack = Archives.List(_package, "Assets/TestPack");

        Assert.Contains(pack.Entries, entry => entry.Name == "Textures" && entry.IsDirectory);
        Assert.Contains(pack.Entries, entry => entry.Name == "Materials" && entry.IsDirectory);
        Assert.Contains(pack.Entries, entry => entry.Name == "Materials.meta"
            && !entry.IsDirectory && entry.Size == SizeOf(FolderMeta));
        Assert.Contains(pack.Entries, entry => entry.Name == "Empty" && entry.IsDirectory);
        Assert.DoesNotContain(pack.Entries, entry => entry.Name == "preview.png");

        var assets = Archives.List(_package, "Assets");
        Assert.Contains(assets.Entries, entry => entry.Name == "TestPack" && entry.IsDirectory);
        Assert.Contains(assets.Entries, entry => entry.Name == "Test Pack" && entry.IsDirectory);

        var spaced = Archives.List(_package, "Assets/Test Pack");
        Assert.Contains(spaced.Entries, entry => entry.Name == "日本語.txt"
            && !entry.IsDirectory && entry.Size == SizeOf(TextAsset));
        Assert.Contains(spaced.Entries, entry => entry.Name == "日本語.txt.meta"
            && !entry.IsDirectory && entry.Size == SizeOf(TextMeta));
        Assert.DoesNotContain(spaced.Entries, entry => entry.Name == "preview.png");
    }

    [Fact]
    public void Extract_entry_returns_the_exact_asset_and_meta_bytes()
    {
        var icon = Archives.ExtractEntry(Archives.VirtualPath(_package, "Assets/TestPack/Textures", "icon.png"));
        Assert.Equal(Encoding.UTF8.GetBytes(IconAsset), File.ReadAllBytes(icon));

        var iconMeta = Archives.ExtractEntry(Archives.VirtualPath(_package, "Assets/TestPack/Textures", "icon.png.meta"));
        Assert.Equal(Encoding.UTF8.GetBytes(IconMeta), File.ReadAllBytes(iconMeta));

        var folderMeta = Archives.ExtractEntry(Archives.VirtualPath(_package, "Assets/TestPack", "Materials.meta"));
        Assert.Equal(Encoding.UTF8.GetBytes(FolderMeta), File.ReadAllBytes(folderMeta));

        var text = Archives.ExtractEntry(Archives.VirtualPath(_package, "Assets/Test Pack", "日本語.txt"));
        Assert.Equal(Encoding.UTF8.GetBytes(TextAsset), File.ReadAllBytes(text));

        var textMeta = Archives.ExtractEntry(Archives.VirtualPath(_package, "Assets/Test Pack", "日本語.txt.meta"));
        Assert.Equal(Encoding.UTF8.GetBytes(TextMeta), File.ReadAllBytes(textMeta));
    }

    [Fact]
    public void Extract_writes_the_mapped_project_tree_without_guid_folders_or_previews()
    {
        var target = Path.Combine(_root, "out");

        var written = Archives.Extract(_package, target);

        Assert.Equal(IconAsset, File.ReadAllText(Path.Combine(target, "Assets", "TestPack", "Textures", "icon.png")));
        Assert.Equal(IconMeta, File.ReadAllText(Path.Combine(target, "Assets", "TestPack", "Textures", "icon.png.meta")));
        Assert.Equal(FolderMeta, File.ReadAllText(Path.Combine(target, "Assets", "TestPack", "Materials.meta")));
        Assert.Equal(TextAsset, File.ReadAllText(Path.Combine(target, "Assets", "Test Pack", "日本語.txt")));
        Assert.Equal(TextMeta, File.ReadAllText(Path.Combine(target, "Assets", "Test Pack", "日本語.txt.meta")));

        Assert.DoesNotContain(written, path => path.Contains(IconGuid) || path.Contains(FolderGuid)
            || path.Contains(TextGuid) || path.Contains(EmptyFolderGuid));
        Assert.DoesNotContain(written, path => Path.GetFileName(path) == "preview.png");
        Assert.False(Directory.Exists(Path.Combine(target, IconGuid)));
        Assert.DoesNotContain(
            Directory.EnumerateFiles(target, "*", SearchOption.AllDirectories),
            path => Path.GetFileName(path) == "preview.png");
    }

    [Fact]
    public void A_regular_gzip_tar_keeps_its_raw_entries()
    {
        var archive = PlainTarGz();

        var root = Archives.List(archive, "");
        Assert.Contains(root.Entries, entry => entry.Name == "docs" && entry.IsDirectory);
        Assert.Contains(root.Entries, entry => entry.Name == "readme.txt"
            && !entry.IsDirectory && entry.Size == SizeOf("raw tar root file"));

        var docs = Archives.List(archive, "docs");
        Assert.Contains(docs.Entries, entry => entry.Name == "note.txt"
            && !entry.IsDirectory && entry.Size == SizeOf("raw tar nested file"));

        var target = Path.Combine(_root, "plain-out");
        var written = Archives.Extract(archive, target);

        Assert.Equal("raw tar root file", File.ReadAllText(Path.Combine(target, "readme.txt")));
        Assert.Equal("raw tar nested file", File.ReadAllText(Path.Combine(target, "docs", "note.txt")));
        Assert.Contains(written, path => path.EndsWith(Path.Combine("docs", "note.txt"), StringComparison.Ordinal));
    }

    [Fact]
    public void The_unitypackage_still_reports_archive_capabilities()
    {
        var capabilities = Archives.Describe(_package);

        Assert.True(capabilities.IsArchive);
        Assert.True(capabilities.SupportsExtraction);
    }
}
