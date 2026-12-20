using System.Security.Cryptography;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The write path runs on the archive engine too: one archive is built from a selection, and what
///     it holds is read back through the same engine the window uses. Every test writes into its own
///     temporary folder, so nothing the machine really holds is touched.
/// </summary>
public sealed class ArchiveEngineWriteTests : IDisposable
{
    private const string Text = "the archive engine writes this text";
    private const string Note = "a file below a folder";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-write-tests", Guid.NewGuid().ToString("N"));

    private readonly string _source;

    public ArchiveEngineWriteTests()
    {
        Directory.CreateDirectory(_root);

        _source = Path.Combine(_root, "data");
        Directory.CreateDirectory(Path.Combine(_source, "docs"));

        // An empty folder is only in the archive when the walk puts it there.
        Directory.CreateDirectory(Path.Combine(_source, "empty"));

        File.WriteAllText(Path.Combine(_source, "readme.txt"), Text);
        File.WriteAllText(Path.Combine(_source, "docs", "note.txt"), Note);

        // Bytes that do not compress keep a split set several parts long.
        File.WriteAllBytes(Path.Combine(_source, "big.bin"), RandomNumberGenerator.GetBytes(200 * 1024));
    }

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    private CompressRequest Request(string format, int level = 5, string? method = null,
        string? encryption = null, string? password = null, long? split = null, string name = "bundle",
        bool encryptHeader = false) =>
        new([_source], _root, name, format, level, method, encryption, password, split, encryptHeader);

    /// <summary>The archive a call wrote, or the failure it answered with.</summary>
    private static string Written(PathOperationPayload result)
    {
        Assert.True(result.Ok, result.Error);
        return result.Path ?? throw new InvalidOperationException(result.Error);
    }

    [Fact]
    public async Task A_zip_keeps_the_selected_folder_and_its_bytes()
    {
        var archive = Written(await FileOperations.CompressAsync(Request("zip", method: "deflate")));

        Assert.EndsWith(".zip", archive, StringComparison.OrdinalIgnoreCase);

        // The selected folder is the top of the archive, and its own name is what the user sees.
        var listing = ArchiveEngine.List(archive);

        Assert.Contains(listing.Entries, entry => entry.Name.TrimEnd('/') == "data" && entry.IsDirectory);
        Assert.Contains(listing.Entries, entry => entry.Name == "data/readme.txt" && entry.Size == Text.Length);
        Assert.Contains(listing.Entries, entry => entry.Name == "data/docs/note.txt");
        Assert.Contains(listing.Entries, entry => entry.Name.TrimEnd('/') == "data/empty" && entry.IsDirectory);

        var target = Path.Combine(_root, "out");

        Archives.Extract(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "data", "docs", "note.txt")));
        Assert.True(Directory.Exists(Path.Combine(target, "data", "empty")));
    }

    [Fact]
    public async Task An_encrypted_7z_round_trips_with_its_password()
    {
        const string password = "open sesame";
        var archive = Written(await FileOperations.CompressAsync(
            Request("7z", level: 0, encryption: "aes256", password: password)));

        Assert.EndsWith(".7z", archive, StringComparison.OrdinalIgnoreCase);
        Assert.True(ArchiveEngine.List(archive).Encrypted);
        Assert.True(Archives.IsEncrypted(archive));

        var target = Path.Combine(_root, "sealed-7z-out");
        Archives.Extract(archive, target, 0, password);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
        Assert.ThrowsAny<Exception>(() => Archives.Extract(archive, Path.Combine(_root, "bad"), 0, "wrong"));
    }

    [Fact]
    public async Task An_encrypted_7z_header_round_trips_with_its_password()
    {
        const string password = "open sesame";
        var archive = Written(await FileOperations.CompressAsync(
            Request("7z", level: 0, encryption: "aes256", password: password, encryptHeader: true)));

        Assert.EndsWith(".7z", archive, StringComparison.OrdinalIgnoreCase);

        var required = Assert.Throws<ArchiveEngineException>(() => ArchiveEngine.List(archive));
        Assert.Equal("PasswordRequired", required.Status);

        var wrong = Assert.Throws<ArchiveEngineException>(() => ArchiveEngine.List(archive, "not the password"));
        Assert.Equal("WrongPassword", wrong.Status);

        Assert.True(ArchiveEngine.IsEncrypted(archive));
        Assert.True(Archives.IsEncrypted(archive));

        var listing = ArchiveEngine.List(archive, password);
        Assert.True(listing.Encrypted);
        Assert.Contains(listing.Entries, entry => entry.Name == "data/readme.txt" && entry.Size == Text.Length);

        var target = Path.Combine(_root, "sealed-header-out");
        Archives.Extract(archive, target, 0, password);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "data", "docs", "note.txt")));
    }

    [Theory]
    [InlineData("7z", "zipcrypto", "secret")]
    [InlineData("7z", "aes128", "secret")]
    [InlineData("7z", "aes192", "secret")]
    [InlineData("7z", "aes256", null)]
    [InlineData("7z", "unknown", "secret")]
    [InlineData("tar", "aes256", "secret")]
    [InlineData("tar.gz", "zipcrypto", "secret")]
    public async Task Compression_refuses_encryption_the_format_or_request_cannot_honour(
        string format, string encryption, string? password)
    {
        var before = Directory.GetFiles(_root).Length;
        var result = await FileOperations.CompressAsync(
            Request(format, method: "lzma2", encryption: encryption, password: password));

        Assert.False(result.Ok);
        Assert.False(string.IsNullOrEmpty(result.Error));
        Assert.Equal(before, Directory.GetFiles(_root).Length);
    }

    [Theory]
    [InlineData("zip", "aes256", "secret")]
    [InlineData("zipx", "aes256", "secret")]
    [InlineData("tar", "aes256", "secret")]
    [InlineData("tar.gz", "none", "secret")]
    [InlineData("7z", "none", "secret")]
    [InlineData("7z", "none", null)]
    [InlineData("7z", "zipcrypto", "secret")]
    [InlineData("7z", "aes256", null)]
    [InlineData("7z", "aes256", "")]
    public async Task Compression_refuses_header_encryption_the_format_or_request_cannot_honour(
        string format, string encryption, string? password)
    {
        var before = Directory.GetFiles(_root).Length;
        var result = await FileOperations.CompressAsync(
            Request(format, method: "lzma2", encryption: encryption, password: password, encryptHeader: true));

        Assert.False(result.Ok);
        Assert.False(string.IsNullOrEmpty(result.Error));
        Assert.Equal(before, Directory.GetFiles(_root).Length);
    }

    [Fact]
    public void The_engine_refuses_header_encryption_for_a_zip()
    {
        var path = Path.Combine(_root, "sealed.zip");
        var source = Path.Combine(_source, "readme.txt");

        var error = Assert.Throws<ArchiveEngineException>(() => ArchiveEngine.Create(path, ArchiveFormat.Zip,
            new CreateOptions("deflate", 5, "aes256", "open sesame", EncryptHeader: true),
            [ArchiveMember.File("readme.txt", source)]));

        Assert.True(error.Unsupported);
        Assert.False(File.Exists(path));
    }

    [Theory]
    [InlineData("zip")]
    [InlineData("tar")]
    [InlineData("tar.gz")]
    [InlineData("tar.bz2")]
    public async Task A_level_of_zero_still_writes_an_archive(string format)
    {
        // Level zero is the window's "store (no compression)", and its own encoders refuse a level of
        // zero, so the archive still has to come out readable.
        var archive = Written(await FileOperations.CompressAsync(Request(format, level: 0, name: format)));

        if (format == "zip")
            Assert.Equal("store", ArchiveEngine.List(archive).Entries
                .First(entry => entry.Name == "data/readme.txt").Method);

        var target = Path.Combine(_root, "out");

        Archives.Extract(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
    }

    [Theory]
    [InlineData("zipcrypto")]
    [InlineData("aes128")]
    [InlineData("aes192")]
    [InlineData("aes256")]
    public async Task An_encrypted_zip_opens_with_its_password(string encryption)
    {
        const string password = "open sesame";

        var archive = Written(await FileOperations.CompressAsync(
            Request("zip", method: "deflate", encryption: encryption, password: password)));

        Assert.True(ArchiveEngine.List(archive).Encrypted);

        var target = Path.Combine(_root, "out");

        Archives.Extract(archive, target, 0, password);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));

        // The password really protects it, so another word does not open a member.
        Assert.ThrowsAny<Exception>(() =>
            ArchiveEngine.Extract(archive, null, Path.Combine(_root, "wrong"), "not the password"));
    }

    [Theory]
    [InlineData("sample.7z", true)]
    [InlineData("sample.zip", true)]
    [InlineData("sample.zipx", true)]
    [InlineData("sample.rar", true)]
    [InlineData("sample.7z.001", true)]
    [InlineData("sample.tar", false)]
    [InlineData("sample.tar.gz", false)]
    [InlineData("sample.tgz", false)]
    [InlineData("sample.gz", false)]
    public void Large_archives_are_checked_when_their_index_is_in_a_header_or_trailer(string name, bool expected)
    {
        var path = Path.Combine(_root, name);

        Assert.Equal(expected, Archives.ShouldCheckEncryption(path, Archives.MaxEncryptionCheckSize + 1));
        Assert.True(Archives.ShouldCheckEncryption(path, Archives.MaxEncryptionCheckSize));
    }

    [Fact]
    public void An_encrypted_7z_is_recognised_before_it_is_opened()
    {
        var archive = Path.Combine(_root, "sealed.7z");
        var plain = Path.Combine(_root, "plain.7z");
        var source = Path.Combine(_source, "readme.txt");

        ArchiveEngine.Create(archive, ArchiveFormat.SevenZip, new("lzma2", 0, "aes256", "open sesame"),
            [ArchiveMember.File("readme.txt", source)]);
        ArchiveEngine.Create(plain, ArchiveFormat.SevenZip, new("lzma2", 0, "none", null),
            [ArchiveMember.File("readme.txt", source)]);

        Assert.True(ArchiveEngine.List(archive).Encrypted);
        Assert.True(ArchiveEngine.IsEncrypted(archive));
        Assert.True(Archives.IsEncrypted(archive));
        Assert.False(ArchiveEngine.IsEncrypted(plain));
        Assert.False(Archives.IsEncrypted(plain));
        Assert.True(Archives.ShouldCheckEncryption(archive, Archives.MaxEncryptionCheckSize + 1));
    }

    [Fact]
    public async Task A_wrong_password_does_not_leave_a_file_for_the_retry_to_skip()
    {
        const string password = "open sesame";

        var archive = Written(await FileOperations.CompressAsync(
            Request("zip", method: "deflate", encryption: "aes256", password: password)));
        var target = Path.Combine(_root, "retry");

        Assert.ThrowsAny<Exception>(() => Archives.Extract(archive, target, 0, "not the password"));
        Assert.False(File.Exists(Path.Combine(target, "data", "readme.txt")));

        Archives.Extract(archive, target, 0, password);
        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
    }

    [Fact]
    public async Task Encrypted_members_inside_an_archive_carry_the_encryption_badge()
    {
        var archive = Written(await FileOperations.CompressAsync(
            Request("zip", method: "deflate", encryption: "aes256", password: "open sesame")));

        var folder = Assert.Single(Archives.List(archive, "").Entries);
        Assert.True(folder.IsDirectory);

        var listing = Archives.List(archive, "data");
        var files = listing.Entries.Where(entry => !entry.IsDirectory).ToList();
        Assert.NotEmpty(files);
        Assert.All(files, entry => Assert.True(entry.IsEncrypted));
        Assert.All(listing.Entries.Where(entry => entry.IsDirectory),
            entry => Assert.NotEqual(true, entry.IsEncrypted));
    }

    [Theory]
    [InlineData("store")]
    [InlineData("deflate")]
    [InlineData("bzip2")]
    [InlineData("lzma")]
    [InlineData("xz")]
    [InlineData("ppmd")]
    public async Task A_zip_member_is_written_with_the_method_the_window_asked_for(string method)
    {
        var archive = Written(await FileOperations.CompressAsync(
            Request("zip", method: method, name: method)));

        var member = ArchiveEngine.List(archive).Entries.First(entry => entry.Name == "data/readme.txt");

        Assert.Equal(method, member.Method);

        var target = Path.Combine(_root, "out");

        Archives.Extract(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
    }

    [Fact]
    public async Task A_zipx_defaults_to_lzma_and_a_deflate64_choice_is_written_as_deflate()
    {
        var zipx = Written(await FileOperations.CompressAsync(Request("zipx")));

        Assert.EndsWith(".zipx", zipx, StringComparison.OrdinalIgnoreCase);

        var lzma = ArchiveEngine.List(zipx).Entries.First(entry => entry.Name == "data/readme.txt");

        Assert.Equal("lzma", lzma.Method);

        // Only 7-Zip writes DEFLATE64, so the engine writes DEFLATE and says so in the log.
        var deflate64 = Written(await FileOperations.CompressAsync(
            Request("zip", method: "deflate64", name: "deflate64")));

        var deflate = ArchiveEngine.List(deflate64).Entries.First(entry => entry.Name == "data/readme.txt");

        Assert.Equal("deflate", deflate.Method);
    }

    [Fact]
    public async Task A_7z_is_written_with_lzma2_and_reads_back()
    {
        var archive = Written(await FileOperations.CompressAsync(Request("7z", level: 0)));

        Assert.EndsWith(".7z", archive, StringComparison.OrdinalIgnoreCase);

        var member = ArchiveEngine.List(archive).Entries.First(entry => entry.Name == "data/readme.txt");

        Assert.Equal("lzma2", member.Method);
        Assert.Equal(Text.Length, (int)member.Size);

        var target = Path.Combine(_root, "out");

        Archives.Extract(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "data", "docs", "note.txt")));
    }

    [Fact]
    public async Task A_tar_gz_round_trips()
    {
        var archive = Written(await FileOperations.CompressAsync(Request("tar.gz")));

        Assert.EndsWith(".tar.gz", archive, StringComparison.OrdinalIgnoreCase);

        var listing = Archives.List(archive, "");

        Assert.Contains(listing.Entries, entry => entry.Name == "data" && entry.IsDirectory);

        var target = Path.Combine(_root, "out");

        Archives.Extract(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "data", "docs", "note.txt")));
    }

    [Fact]
    public async Task A_split_7z_leaves_numbered_parts_that_read_back_as_one_archive()
    {
        var archive = Written(await FileOperations.CompressAsync(Request("7z", split: 64 * 1024)));

        Assert.EndsWith(".7z.001", archive, StringComparison.OrdinalIgnoreCase);

        // The parts are a plain cut, so the archive itself is gone.
        Assert.True(File.Exists(Path.Combine(_root, "bundle.7z.001")));
        Assert.True(File.Exists(Path.Combine(_root, "bundle.7z.002")));
        Assert.False(File.Exists(Path.Combine(_root, "bundle.7z")));

        // The read path joins the set, so the first part opens as the whole archive.
        var listing = Archives.List(archive, "");

        Assert.Contains(listing.Entries, entry => entry.Name == "data" && entry.IsDirectory);

        var target = Path.Combine(_root, "out");

        Archives.Extract(archive, target);

        Assert.Equal(Text, File.ReadAllText(Path.Combine(target, "data", "readme.txt")));
        Assert.Equal(File.ReadAllBytes(Path.Combine(_source, "big.bin")),
            File.ReadAllBytes(Path.Combine(target, "data", "big.bin")));
    }

    [Fact]
    public async Task A_selected_file_sits_at_the_top_under_its_own_name()
    {
        var file = Path.Combine(_source, "readme.txt");

        var archive = Written(await FileOperations.CompressAsync(
            new CompressRequest([file], _root, "single", "zip", 5, "deflate")));

        var entries = ArchiveEngine.List(archive).Entries;

        Assert.Contains(entries, entry => entry.Name == "readme.txt" && entry.Size == Text.Length);
        Assert.DoesNotContain(entries, entry => entry.Name.Contains("data"));
    }

    [Fact]
    public void A_stopped_write_closes_the_writer_it_opened()
    {
        using var cancellation = new CancellationTokenSource();
        cancellation.Cancel();

        var output = Path.Combine(_root, "stopped.zip");
        var members = new List<ArchiveMember> { ArchiveMember.File("readme.txt", Path.Combine(_source, "readme.txt")) };

        Assert.Throws<OperationCanceledException>(() => ArchiveEngine.Create(output, ArchiveFormat.Zip,
            new CreateOptions("deflate", 5, "none", null), members, token: cancellation.Token));

        // The writer was closed on the way out, so the file the caller abandons right after can go:
        // a leaked handle would refuse this delete.
        File.Delete(output);
        Assert.False(File.Exists(output));
    }

    [Fact]
    public async Task A_format_the_window_does_not_offer_is_refused()
    {
        var result = await FileOperations.CompressAsync(Request("rar"));

        Assert.False(result.Ok);
        Assert.Null(result.Path);
        Assert.False(string.IsNullOrEmpty(result.Error));
    }
}
