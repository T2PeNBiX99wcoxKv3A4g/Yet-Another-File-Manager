using System.Formats.Tar;
using System.IO.Compression;
using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Copying individual entries out of read-only archives must produce real temporary files, not
///     virtual archive paths. The clipboard preparation helper is exercised without touching the
///     system clipboard, across compressed TAR, hand-built Rockstar IMG v1 with duplicate members,
///     nested archives, folders and forced archives.
/// </summary>
public sealed class ArchiveCopyOutTests : IDisposable
{
    private const string Note = "nested note";
    private const string Inner = "inside the nested archive";
    private const string Deep = "deep inside the nested archive";
    private const string FirstCamera = "first camera bytes";
    private const string SecondCamera = "second camera bytes";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-copy-out-tests", Guid.NewGuid().ToString("N"));

    private readonly string _forced;
    private readonly string _image;
    private readonly string _tarGz;

    public ArchiveCopyOutTests()
    {
        Directory.CreateDirectory(_root);

        _image = Path.Combine(_root, "models.img");
        WriteRockstarImage(_image);

        _tarGz = Path.Combine(_root, "bundle.tar.gz");
        WriteTarGz(_tarGz);

        _forced = Path.Combine(_root, "renamed.data");
        File.Copy(_tarGz, _forced);
        Assert.True(Archives.Force(_forced));
    }

    public void Dispose()
    {
        Archives.Release([_tarGz, _image, _forced]);
        Try.Run(() => Directory.Delete(_root, true));
    }

    private static void WriteRockstarImage(string path)
    {
        const int sector = 2048;
        var image = new byte[sector * 2];
        Encoding.UTF8.GetBytes(FirstCamera).CopyTo(image, 0);
        Encoding.UTF8.GetBytes(SecondCamera).CopyTo(image, sector);
        File.WriteAllBytes(path, image);

        var directory = new byte[64];
        WriteImageEntry(directory.AsSpan(0, 32), 0, 1, "camera.dff");
        WriteImageEntry(directory.AsSpan(32, 32), 1, 1, "camera.dff");
        File.WriteAllBytes(Path.ChangeExtension(path, ".dir"), directory);
    }

    private static void WriteImageEntry(Span<byte> entry, uint offset, uint sectors, string name)
    {
        BitConverter.GetBytes(offset).CopyTo(entry);
        BitConverter.GetBytes(sectors).CopyTo(entry[4..]);
        Encoding.ASCII.GetBytes(name).CopyTo(entry[8..]);
    }

    private static void WriteTarGz(string path)
    {
        using var file = File.Create(path);
        using var gzip = new GZipStream(file, CompressionLevel.Fastest);
        using var tar = new TarWriter(gzip, TarEntryFormat.Pax, true);

        WriteTarEntry(tar, "docs/note.txt", Note);
        WriteTarEntry(tar, "dupes/camera.dff", FirstCamera);
        WriteTarEntry(tar, "dupes/camera.dff", SecondCamera);
        WriteTarEntry(tar, "nested.zip", ZipBytes(zip =>
        {
            WriteZipEntry(zip, "inner.txt", Inner);
            WriteZipEntry(zip, "sub/deep.txt", Deep);
        }));
    }

    private static void WriteTarEntry(TarWriter tar, string name, string text) =>
        WriteTarEntry(tar, name, Encoding.UTF8.GetBytes(text));

    private static void WriteTarEntry(TarWriter tar, string name, byte[] bytes) =>
        tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, name)
        {
            DataStream = new MemoryStream(bytes)
        });

    private static byte[] ZipBytes(Action<ZipArchive> build)
    {
        using var stream = new MemoryStream();

        using (var zip = new ZipArchive(stream, ZipArchiveMode.Create, true))
            build(zip);

        return stream.ToArray();
    }

    private static void WriteZipEntry(ZipArchive zip, string name, string text)
    {
        var entry = zip.CreateEntry(name);

        using var writer = new StreamWriter(entry.Open(), Encoding.UTF8);
        writer.Write(text);
    }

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
    public async Task A_file_inside_a_read_only_archive_becomes_a_real_temp_file()
    {
        var inside = Path.Combine(_tarGz, "docs", "note.txt");
        var before = await File.ReadAllBytesAsync(_tarGz);

        var (paths, canMove) = await FileSystemService.PrepareClipboardFilesAsync([inside], false);

        try
        {
            Assert.False(canMove);
            var copy = Assert.Single(paths);

            Assert.NotEqual(inside, copy);
            Assert.True(File.Exists(copy));
            Assert.Equal("note.txt", Path.GetFileName(copy));
            Assert.Equal(Note, await File.ReadAllTextAsync(copy));

            // Copying out reads the archive only; the source remains exactly as it was.
            Assert.Equal(before, await File.ReadAllBytesAsync(_tarGz));
        }
        finally
        {
            DeleteCopies(paths);
        }
    }

    [Fact]
    public async Task Cutting_a_read_only_entry_becomes_a_copy_and_never_moves_the_archive_member()
    {
        var inside = Path.Combine(_tarGz, "docs", "note.txt");
        var before = await File.ReadAllBytesAsync(_tarGz);

        var (paths, canMove) = await FileSystemService.PrepareClipboardFilesAsync([inside], true);

        try
        {
            Assert.False(canMove);
            var copy = Assert.Single(paths);
            Assert.Equal(Note, await File.ReadAllTextAsync(copy));
            Assert.Contains(Archives.List(_tarGz, "docs").Entries, entry => entry.Name == "note.txt");
            Assert.Equal(before, await File.ReadAllBytesAsync(_tarGz));
        }
        finally
        {
            DeleteCopies(paths);
        }

        // An ordinary file selected for cutting still stays a cut.
        var plain = Path.Combine(_root, "plain.txt");
        await File.WriteAllTextAsync(plain, "plain");

        var (raw, move) = await FileSystemService.PrepareClipboardFilesAsync([plain], true);
        Assert.True(move);
        Assert.Equal([plain], raw);
    }

    [Fact]
    public async Task Duplicate_name_alias_copies_out_the_exact_member_it_names()
    {
        var rows = Archives.List(_image, "").Entries;
        Assert.Equal(2, rows.Count);

        var firstPath = Assert.Single(rows, row => row.Name == "camera.dff").FullPath;
        var secondPath = Assert.Single(rows, row => row.Name == "camera (2).dff").FullPath;

        var (copies, canMove) = await FileSystemService.PrepareClipboardFilesAsync([firstPath, secondPath], false);

        try
        {
            Assert.False(canMove);
            Assert.Equal(2, copies.Count);
            Assert.Equal("camera.dff", Path.GetFileName(copies[0]));
            Assert.Equal("camera (2).dff", Path.GetFileName(copies[1]));
            Assert.Equal(FirstCamera, (await File.ReadAllTextAsync(copies[0])).TrimEnd('\0'));
            Assert.Equal(SecondCamera, (await File.ReadAllTextAsync(copies[1])).TrimEnd('\0'));
        }
        finally
        {
            DeleteCopies(copies);
        }
    }

    [Fact]
    public async Task Folders_copy_out_with_nested_files_and_duplicate_aliases()
    {
        var source = Path.Combine(_tarGz, "dupes");
        var before = await File.ReadAllBytesAsync(_tarGz);

        var (paths, canMove) = await FileSystemService.PrepareClipboardFilesAsync([source], false);

        try
        {
            Assert.False(canMove);
            var folder = Assert.Single(paths);

            Assert.True(Directory.Exists(folder));
            Assert.Equal("dupes", Path.GetFileName(folder));
            Assert.Equal(FirstCamera, await File.ReadAllTextAsync(Path.Combine(folder, "camera.dff")));
            Assert.Equal(SecondCamera, await File.ReadAllTextAsync(Path.Combine(folder, "camera (2).dff")));
            Assert.Equal(before, await File.ReadAllBytesAsync(_tarGz));
        }
        finally
        {
            DeleteCopies(paths);
        }
    }

    [Fact]
    public async Task A_file_and_a_folder_inside_a_nested_archive_copy_out()
    {
        var file = Path.Combine(_tarGz, "nested.zip", "inner.txt");
        var folder = Path.Combine(_tarGz, "nested.zip", "sub");

        var (filePaths, _) = await FileSystemService.PrepareClipboardFilesAsync([file], false);
        var (folderPaths, _) = await FileSystemService.PrepareClipboardFilesAsync([folder], false);

        try
        {
            var fileCopy = Assert.Single(filePaths);
            Assert.Equal(Inner, await File.ReadAllTextAsync(fileCopy));

            var folderCopy = Assert.Single(folderPaths);
            Assert.True(Directory.Exists(folderCopy));
            Assert.Equal(Deep, await File.ReadAllTextAsync(Path.Combine(folderCopy, "deep.txt")));
        }
        finally
        {
            DeleteCopies(filePaths);
            DeleteCopies(folderPaths);
        }
    }

    [Fact]
    public async Task A_forced_archive_entry_is_extracted_and_mixed_selection_keeps_raw_paths()
    {
        var plain = Path.Combine(_root, "plain.txt");
        await File.WriteAllTextAsync(plain, "plain");

        var inside = Path.Combine(_forced, "docs", "note.txt");
        var (paths, canMove) = await FileSystemService.PrepareClipboardFilesAsync([plain, inside], true);

        try
        {
            Assert.False(canMove);
            Assert.Equal(2, paths.Count);
            Assert.Equal(plain, paths[0]);
            Assert.NotEqual(inside, paths[1]);
            Assert.True(File.Exists(paths[1]));
            Assert.Equal(Note, await File.ReadAllTextAsync(paths[1]));
        }
        finally
        {
            DeleteCopies(paths);
        }
    }

    [Fact]
    public async Task A_missing_entry_fails_without_handing_back_a_partial_selection()
    {
        var valid = Path.Combine(_tarGz, "docs", "note.txt");
        var missing = Path.Combine(_tarGz, "docs", "missing.txt");

        var (paths, canMove) = await FileSystemService.PrepareClipboardFilesAsync([valid, missing], false);

        Assert.Empty(paths);
        Assert.False(canMove);
    }
}
