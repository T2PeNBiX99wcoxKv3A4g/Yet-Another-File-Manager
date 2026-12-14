using System.Formats.Tar;
using System.IO.Compression;
using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The level below a finished extraction: the archives that came out of the archive are taken
///     apart too, each into a folder beside itself, when the setting is on and never when it is off.
///     Every test writes into its own temporary folder, so nothing the machine really holds is
///     touched.
/// </summary>
public sealed class NestedExtractTests : IDisposable
{
    private const string Save = "the save the inner zip holds";
    private const string Deep = "the save one level further down";
    private const string Note = "a note below the inner tar";
    private const string Package = "the class a jar holds";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-nested-extract-tests", Guid.NewGuid().ToString("N"));

    public NestedExtractTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    /// <summary>
    ///     A ZIP holding <c>game.zip</c>, which itself holds <c>save.txt</c> and another ZIP, and
    ///     <c>bundle.tar.gz</c>, which holds <c>note.txt</c>.
    /// </summary>
    private string OuterWithNestedArchives()
    {
        var deeper = Path.Combine(_root, "deeper-source");
        Directory.CreateDirectory(deeper);
        File.WriteAllText(Path.Combine(deeper, "deep.txt"), Deep);

        var inner = Path.Combine(_root, "game-source");
        Directory.CreateDirectory(inner);
        File.WriteAllText(Path.Combine(inner, "save.txt"), Save);
        ZipFile.CreateFromDirectory(deeper, Path.Combine(inner, "deeper.zip"), CompressionLevel.Fastest, false);

        var staging = Path.Combine(_root, "staging");
        Directory.CreateDirectory(staging);
        ZipFile.CreateFromDirectory(inner, Path.Combine(staging, "game.zip"), CompressionLevel.Fastest, false);

        using (var file = File.Create(Path.Combine(staging, "bundle.tar.gz")))
        using (var gzip = new GZipStream(file, CompressionLevel.Fastest))
        using (var tar = new TarWriter(gzip, TarEntryFormat.Pax, true))
        {
            tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, "note.txt")
            {
                DataStream = new MemoryStream(Encoding.UTF8.GetBytes(Note))
            });
        }

        var outer = Path.Combine(_root, "collection.zip");
        ZipFile.CreateFromDirectory(staging, outer, CompressionLevel.Fastest, false);

        return outer;
    }

    [Fact]
    public void The_archives_an_extraction_wrote_are_taken_apart_one_level_down()
    {
        var outer = OuterWithNestedArchives();
        var target = Path.Combine(_root, "out");

        var written = Archives.Extract(outer, target);
        var result = NestedExtract.Run(outer, target, written, enabled: true, deleteNested: false);

        Assert.Equal(Save, File.ReadAllText(Path.Combine(target, "game", "save.txt")));

        // A compressed TAR carries two extensions, and both belong to the container.
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "bundle", "note.txt")));

        Assert.Equal(2, result.Extracted.Count);
        Assert.Empty(result.Skipped);

        // Exactly one level: the ZIP inside the inner ZIP stays the file it is.
        Assert.True(File.Exists(Path.Combine(target, "game", "deeper.zip")));
        Assert.False(Directory.Exists(Path.Combine(target, "game", "deeper")));
    }

    [Fact]
    public void The_pass_is_off_unless_the_setting_says_otherwise()
    {
        var outer = OuterWithNestedArchives();
        var target = Path.Combine(_root, "out-off");

        var written = Archives.Extract(outer, target);
        var result = NestedExtract.Run(outer, target, written, enabled: false, deleteNested: true);

        Assert.Empty(result.Extracted);
        Assert.Empty(result.Skipped);

        // Off writes nothing below the extraction, and removes nothing either.
        Assert.False(Directory.Exists(Path.Combine(target, "game")));
        Assert.True(File.Exists(Path.Combine(target, "game.zip")));
        Assert.True(File.Exists(Path.Combine(target, "bundle.tar.gz")));
    }

    [Fact]
    public void Deleting_the_inner_archives_removes_them_once_they_are_extracted()
    {
        var outer = OuterWithNestedArchives();
        var target = Path.Combine(_root, "out-delete");

        var written = Archives.Extract(outer, target);
        var result = NestedExtract.Run(outer, target, written, enabled: true, deleteNested: true);

        Assert.Equal(2, result.Extracted.Count);
        Assert.False(File.Exists(Path.Combine(target, "game.zip")));
        Assert.False(File.Exists(Path.Combine(target, "bundle.tar.gz")));

        // What the inner archives held is still there, and so is the archive the user extracted.
        Assert.Equal(Save, File.ReadAllText(Path.Combine(target, "game", "save.txt")));
        Assert.Equal(Note, File.ReadAllText(Path.Combine(target, "bundle", "note.txt")));
        Assert.True(File.Exists(outer));
    }

    [Fact]
    public void An_existing_folder_is_never_written_into()
    {
        var outer = OuterWithNestedArchives();
        var target = Path.Combine(_root, "out-taken");

        // The user already has a folder of that name, with something of their own in it.
        Directory.CreateDirectory(Path.Combine(target, "game"));
        File.WriteAllText(Path.Combine(target, "game", "keep.txt"), Packaged());

        var written = Archives.Extract(outer, target);
        NestedExtract.Run(outer, target, written, enabled: true, deleteNested: false);

        Assert.Equal(Save, File.ReadAllText(Path.Combine(target, "game (2)", "save.txt")));
        Assert.Equal(Packaged(), File.ReadAllText(Path.Combine(target, "game", "keep.txt")));
    }

    [Fact]
    public void A_jar_and_a_name_that_only_looks_like_an_archive_are_left_alone()
    {
        var jarSource = Path.Combine(_root, "jar-source");
        Directory.CreateDirectory(jarSource);
        File.WriteAllText(Path.Combine(jarSource, "Main.class"), Package);

        var staging = Path.Combine(_root, "package-staging");
        Directory.CreateDirectory(staging);
        ZipFile.CreateFromDirectory(jarSource, Path.Combine(staging, "lib.jar"), CompressionLevel.Fastest, false);

        // A file named like a ZIP whose bytes are plain text: nothing can open it as an archive.
        File.WriteAllText(Path.Combine(staging, "release.zip"), "this is a note, not an archive");

        var outer = Path.Combine(_root, "packages.zip");
        ZipFile.CreateFromDirectory(staging, outer, CompressionLevel.Fastest, false);

        var target = Path.Combine(_root, "out-packages");
        var written = Archives.Extract(outer, target);
        var result = NestedExtract.Run(outer, target, written, enabled: true, deleteNested: false);

        Assert.Empty(result.Extracted);

        // Neither is a failed extraction: they are not archives the user would unpack by hand.
        Assert.Empty(result.Skipped);
        Assert.False(Directory.Exists(Path.Combine(target, "lib")));
        Assert.False(Directory.Exists(Path.Combine(target, "release")));
        Assert.True(File.Exists(Path.Combine(target, "lib.jar")));
    }

    [Fact]
    public void An_encrypted_inner_archive_without_its_password_is_skipped_and_reported()
    {
        const string password = "open sesame";

        var source = Path.Combine(_root, "secret.txt");
        File.WriteAllText(source, Save);

        var sealedArchive = Path.Combine(_root, "sealed.zip");
        ArchiveEngine.Create(sealedArchive, ArchiveFormat.Zip,
            new CreateOptions("deflate", 5, "aes256", password),
            [ArchiveMember.File("secret.txt", source)]);

        var staging = Path.Combine(_root, "secret-staging");
        Directory.CreateDirectory(staging);
        File.Copy(sealedArchive, Path.Combine(staging, "sealed.zip"));

        var outer = Path.Combine(_root, "secrets.zip");
        ZipFile.CreateFromDirectory(staging, outer, CompressionLevel.Fastest, false);

        var target = Path.Combine(_root, "out-secrets");
        var written = Archives.Extract(outer, target);
        var result = NestedExtract.Run(outer, target, written, enabled: true, deleteNested: false);

        Assert.Empty(result.Extracted);
        Assert.Single(result.Skipped);
        Assert.Contains("sealed.zip", result.Skipped[0]);
        Assert.False(string.IsNullOrWhiteSpace(result.Skipped[0]));
        Assert.False(Directory.Exists(Path.Combine(target, "sealed")));

        // With the password the outer extraction had, the same archive opens and is taken apart.
        var opened = NestedExtract.Run(outer, target, written, enabled: true, deleteNested: false,
            password: password);

        Assert.Empty(opened.Skipped);
        Assert.Equal(Save, File.ReadAllText(Path.Combine(target, "sealed", "secret.txt")));
    }

    /// <summary>A small piece of text the tests write where a file of the user's already sits.</summary>
    private static string Packaged() => "already here";
}
