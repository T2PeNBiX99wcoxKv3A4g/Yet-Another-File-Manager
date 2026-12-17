using System.Formats.Tar;
using System.IO.Compression;
using System.Text;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Extracting a selection from inside an archive view and copying it out must materialize only the
///     chosen entries under the target, preserve the mapped unitypackage tree and never change the
///     archive itself.
/// </summary>
public sealed class ArchiveSelectedExtractTests : IDisposable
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
        Path.GetTempPath(), "yafm-selected-extract-tests", Guid.NewGuid().ToString("N"));

    private readonly string _package;

    public ArchiveSelectedExtractTests()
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

    private string At(string inner) => Path.Combine(_package, inner.Replace('/', Path.DirectorySeparatorChar));

    private static void DeleteCopies(IEnumerable<string> paths)
    {
        var root = Path.GetFullPath(Archives.TempRoot);
        var separator = Path.DirectorySeparatorChar;

        foreach (var directory in paths
                     .Select(Path.GetFullPath)
                     .Where(path => path.StartsWith(root + separator, PathComparison.Comparison))
                     .Select(path => Path.GetDirectoryName(path)!)
                     .Distinct(PathComparison.Comparer))
            Try.Run(() => Directory.Delete(directory, true));
    }

    [Fact]
    public void Selected_entries_keep_their_archive_root_paths_and_exact_bytes()
    {
        var before = File.ReadAllBytes(_package);
        var target = Path.Combine(_root, "selected-out");

        var written = Archives.ExtractEntries(_package,
        [
            At("Assets/TestPack/Textures"),
            At(FolderPath),
            At("Assets/TestPack/Materials.meta"),
            At(EmptyFolderPath),
            At(TextPath)
        ], target);

        Assert.Equal(Encoding.UTF8.GetBytes(IconAsset),
            File.ReadAllBytes(Path.Combine(target, "Assets", "TestPack", "Textures", "icon.png")));
        Assert.Equal(Encoding.UTF8.GetBytes(IconMeta),
            File.ReadAllBytes(Path.Combine(target, "Assets", "TestPack", "Textures", "icon.png.meta")));
        Assert.Equal(Encoding.UTF8.GetBytes(FolderMeta),
            File.ReadAllBytes(Path.Combine(target, "Assets", "TestPack", "Materials.meta")));
        Assert.Equal(Encoding.UTF8.GetBytes(TextAsset),
            File.ReadAllBytes(Path.Combine(target, "Assets", "Test Pack", "日本語.txt")));
        Assert.True(Directory.Exists(Path.Combine(target, "Assets", "TestPack", "Materials")));
        Assert.True(Directory.Exists(Path.Combine(target, "Assets", "TestPack", "Empty")));
        Assert.Equal(4, written.Count);
        Assert.Equal(before, File.ReadAllBytes(_package));
        Assert.DoesNotContain(
            Directory.EnumerateFiles(target, "*", SearchOption.AllDirectories),
            path => Path.GetFileName(path) == "preview.png");
    }

    [Fact]
    public void Existing_target_files_are_skipped_and_directories_are_still_created()
    {
        var target = Path.Combine(_root, "conflict-out");
        var icon = Path.Combine(target, "Assets", "TestPack", "Textures", "icon.png");
        var meta = Path.Combine(target, "Assets", "TestPack", "Textures", "icon.png.meta");
        var selected = new[]
        {
            At("Assets/TestPack/Textures"),
            At(FolderPath),
            At(EmptyFolderPath)
        };

        var first = Archives.ExtractEntries(_package, selected, target);
        Assert.Equal(2, first.Count);

        Directory.Delete(Path.Combine(target, "Assets", "TestPack", "Materials"), true);
        Directory.Delete(Path.Combine(target, "Assets", "TestPack", "Empty"), true);
        File.WriteAllText(icon, "keep me");
        File.Delete(meta);
        var before = File.ReadAllBytes(_package);

        var second = Archives.ExtractEntries(_package, selected, target);

        Assert.Equal("keep me", File.ReadAllText(icon));
        Assert.Equal(Encoding.UTF8.GetBytes(IconMeta), File.ReadAllBytes(meta));
        Assert.Equal([meta], second);
        Assert.True(Directory.Exists(Path.Combine(target, "Assets", "TestPack", "Materials")));
        Assert.True(Directory.Exists(Path.Combine(target, "Assets", "TestPack", "Empty")));
        Assert.Equal(before, File.ReadAllBytes(_package));
    }

    [Fact]
    public void Paths_outside_the_archive_are_rejected()
    {
        var plain = Path.Combine(_root, "plain.txt");
        File.WriteAllText(plain, "plain");
        var target = Path.Combine(_root, "rejected-out");

        foreach (var path in new[] {plain, _package})
        {
            var error = Assert.Throws<FileNotFoundException>(
                () => Archives.ExtractEntries(_package, [path], target));
            Assert.Equal(Localization.Get("the_path_is_not_inside_an_archive"), error.Message);
        }

        Assert.False(Directory.Exists(target));
    }

    [Fact]
    public void Cancellation_before_writing_stops_the_selection()
    {
        using var cancellation = new CancellationTokenSource();
        cancellation.Cancel();
        var target = Path.Combine(_root, "cancelled-out");

        Assert.ThrowsAny<OperationCanceledException>(() => Archives.ExtractEntries(_package,
            [At(IconPath)], target, cancellationToken: cancellation.Token));

        Assert.False(Directory.Exists(target));
    }

    [Fact]
    public async Task Selected_unitypackage_file_and_folder_copy_out_through_the_clipboard_path()
    {
        var icon = At(IconPath);
        var textures = At("Assets/TestPack/Textures");
        var before = await File.ReadAllBytesAsync(_package);

        var (filePaths, canMove) = await FileSystemService.PrepareClipboardFilesAsync([icon], false);
        var (folderPaths, folderCanMove) = await FileSystemService.PrepareClipboardFilesAsync([textures], false);

        try
        {
            Assert.False(canMove);
            var fileCopy = Assert.Single(filePaths);
            Assert.NotEqual(icon, fileCopy);
            Assert.Equal(Encoding.UTF8.GetBytes(IconAsset), await File.ReadAllBytesAsync(fileCopy));

            Assert.False(folderCanMove);
            var folderCopy = Assert.Single(folderPaths);
            Assert.True(Directory.Exists(folderCopy));
            Assert.Equal(IconAsset, await File.ReadAllTextAsync(Path.Combine(folderCopy, "icon.png")));
            Assert.Equal(IconMeta, await File.ReadAllTextAsync(Path.Combine(folderCopy, "icon.png.meta")));
            Assert.Equal(before, await File.ReadAllBytesAsync(_package));
        }
        finally
        {
            DeleteCopies(filePaths);
            DeleteCopies(folderPaths);
        }
    }
}
