using System.Formats.Tar;
using System.IO.Compression;
using System.Text;
using System.Text.Json;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Archive capabilities come from the Rust engine's signature probe rather than from filename
///     extensions, so the interface knows what it can actually extract, encode, edit and drain.
/// </summary>
public sealed class ArchiveCapabilitiesTests : IDisposable
{
    private const string Text = "the archive engine reads this text back";
    private const string Note = "a file below a folder";

    /// <summary>RAR 4 holding <c>first.txt</c>, the folder <c>docs</c> and <c>second.bin</c>.</summary>
    private const string Rar4 =
        "UmFyIRoHAM+QcwAADQAAAAAAAAAewXQAgCkAEQAAABEAAAACXDstLQU5plgUMAkAIAAAAGZpcnN0LnR4dHRo" +
        "ZSBmaXJzdCBtZW1iZXIKbAd04IAkAAAAAAAAAAAAAgAAAAAFOaZYFDAEABAAAABkb2NzvxF0AIAqAA4AAAAO" +
        "AAAAAlhtdRwFOaZYFDAKACAAAABzZWNvbmQuYmluAAH//goNf4AgdGFpbArEPXsAQAcA";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-capability-tests", Guid.NewGuid().ToString("N"));

    public ArchiveCapabilitiesTests()
    {
        var source = Path.Combine(_root, "source");
        Directory.CreateDirectory(Path.Combine(source, "docs"));
        File.WriteAllText(Path.Combine(source, "readme.txt"), Text);
        File.WriteAllText(Path.Combine(source, "docs", "note.txt"), Note);
    }

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    private string Zip()
    {
        var archive = Path.Combine(_root, "sample.zip");
        ZipFile.CreateFromDirectory(Path.Combine(_root, "source"), archive, CompressionLevel.Fastest, false);
        return archive;
    }

    private string SourceFile() => Path.Combine(_root, "source", "readme.txt");

    private string Create(string name, ArchiveFormat format, string method = "deflate")
    {
        var archive = Path.Combine(_root, name);
        ArchiveEngine.Create(archive, format, new(method, 5, "none", null),
            [ArchiveMember.File("readme.txt", SourceFile())]);
        return archive;
    }

    private string PlainTar()
    {
        var archive = Path.Combine(_root, "sample.tar");

        using var file = File.Create(archive);
        using var tar = new TarWriter(file, TarEntryFormat.Pax, true);
        tar.WriteEntry(new PaxTarEntry(TarEntryType.RegularFile, "readme.txt")
        {
            DataStream = new MemoryStream(Encoding.UTF8.GetBytes(Text))
        });

        return archive;
    }

    [Fact]
    public void A_zip_reports_writable_encoding_extraction_and_in_place()
    {
        var archive = Zip();
        var capabilities = Archives.Describe(archive);

        Assert.True(capabilities.IsArchive);
        Assert.Equal("zip", capabilities.Format);
        Assert.True(capabilities.Writable);
        Assert.True(capabilities.SupportsEncoding);
        Assert.True(capabilities.SupportsExtraction);
        Assert.True(capabilities.SupportsInPlace);

        // The archive folder listing carries the same capabilities for its root and inner folders.
        var rootListing = Archives.List(archive, "");
        var innerListing = Archives.List(archive, "docs");

        Assert.Equal(capabilities, rootListing.Archive);
        Assert.Equal(capabilities, innerListing.Archive);
    }

    [Fact]
    public void Modern_and_read_only_formats_report_their_capabilities()
    {
        var sevenZip = Archives.Describe(Create("bundle.7z", ArchiveFormat.SevenZip, "lzma2"));
        Assert.True(sevenZip.IsArchive);
        Assert.Equal("7z", sevenZip.Format);
        Assert.False(sevenZip.Writable);
        Assert.False(sevenZip.SupportsEncoding);
        Assert.True(sevenZip.SupportsExtraction);
        Assert.False(sevenZip.SupportsInPlace);

        var rar = Path.Combine(_root, "legacy.rar");
        File.WriteAllBytes(rar, Convert.FromBase64String(Rar4));
        var rarCapabilities = Archives.Describe(rar);
        Assert.True(rarCapabilities.IsArchive);
        Assert.Equal("rar", rarCapabilities.Format);
        Assert.False(rarCapabilities.Writable);
        // The RAR reader leaves name decoding to UnRAR and never reads OpenOptions::codepage.
        Assert.False(rarCapabilities.SupportsEncoding);
        Assert.True(rarCapabilities.SupportsExtraction);
        Assert.False(rarCapabilities.SupportsInPlace);

        // A hand-built ISO signature at the standard volume descriptor offset: readable, read-only.
        var iso = Path.Combine(_root, "disc.iso");
        var bytes = new byte[0x8008];
        Encoding.ASCII.GetBytes("CD001").CopyTo(bytes, 0x8001);
        File.WriteAllBytes(iso, bytes);

        var isoCapabilities = Archives.Describe(iso);
        Assert.True(isoCapabilities.IsArchive);
        Assert.Equal("iso", isoCapabilities.Format);
        Assert.False(isoCapabilities.Writable);
        Assert.True(isoCapabilities.SupportsEncoding);
        Assert.True(isoCapabilities.SupportsExtraction);
        Assert.False(isoCapabilities.SupportsInPlace);
    }

    [Fact]
    public void Tar_and_compressed_tar_differ_only_in_place()
    {
        var tar = Archives.Describe(PlainTar());
        Assert.True(tar.IsArchive);
        Assert.Equal("tar", tar.Format);
        Assert.False(tar.Writable);
        Assert.False(tar.SupportsEncoding);
        Assert.True(tar.SupportsExtraction);
        Assert.True(tar.SupportsInPlace);

        var compressed = Archives.Describe(Create("bundle.tar.gz", ArchiveFormat.Gzip));
        Assert.True(compressed.IsArchive);
        Assert.Equal("gzip", compressed.Format);
        Assert.False(compressed.Writable);
        Assert.False(compressed.SupportsEncoding);
        Assert.True(compressed.SupportsExtraction);
        Assert.False(compressed.SupportsInPlace);
    }

    [Fact]
    public void Non_archives_missing_paths_and_directories_are_not_archives()
    {
        var png = Path.Combine(_root, "picture.png");
        File.WriteAllBytes(png, [0x89, (byte)'P', (byte)'N', (byte)'G', 0x0D, 0x0A, 0x1A, 0x0A]);

        var text = Path.Combine(_root, "notes.txt");
        File.WriteAllText(text, "plain text");

        var hxs = Path.Combine(_root, "help.hxs");
        using (var stream = File.Create(hxs))
        using (var writer = new BinaryWriter(stream))
        {
            writer.Write(Encoding.ASCII.GetBytes("ITOLITLS"));
            writer.Write(1u);
            writer.Write(0x28u);
        }

        foreach (var path in new[] { png, text, hxs, _root, Path.Combine(_root, "missing.zip") })
        {
            var capabilities = Archives.Describe(path);
            Assert.False(capabilities.IsArchive, path);
            Assert.Equal("unknown", capabilities.Format);
            Assert.False(capabilities.Writable, path);
            Assert.False(capabilities.SupportsEncoding, path);
            Assert.False(capabilities.SupportsExtraction, path);
            Assert.False(capabilities.SupportsInPlace, path);
        }
    }

    [Fact]
    public void A_chromium_data_pack_pak_is_recognised_listed_and_extracted()
    {
        var png = new byte[] { 0x89, (byte)'P', (byte)'N', (byte)'G', 0x0D, 0x0A, 0x1A, 0x0A, 1, 2, 3 };
        var text = Encoding.UTF8.GetBytes("hello data pack");
        var archive = Path.Combine(_root, "resources.pak");
        const int dataStart = 12 + 3 * 6;

        using (var stream = File.Create(archive))
        using (var writer = new BinaryWriter(stream))
        {
            writer.Write(5u);
            writer.Write((byte)1);
            writer.Write(new byte[3]);
            writer.Write((ushort)2);
            writer.Write((ushort)0);
            writer.Write((ushort)163);
            writer.Write((uint)dataStart);
            writer.Write((ushort)200);
            writer.Write((uint)(dataStart + png.Length));
            writer.Write((ushort)0);
            writer.Write((uint)(dataStart + png.Length + text.Length));
            writer.Write(png);
            writer.Write(text);
        }

        var capabilities = Archives.Describe(archive);
        Assert.True(capabilities.IsArchive);
        Assert.Equal("chromium-pak", capabilities.Format);
        Assert.False(capabilities.Writable);
        Assert.False(capabilities.SupportsEncoding);
        Assert.True(capabilities.SupportsExtraction);
        Assert.False(capabilities.SupportsInPlace);

        var listing = Archives.List(archive, "");
        Assert.Equal(capabilities, listing.Archive);
        Assert.Equal(["resource-00163.png", "resource-00200.txt"],
            listing.Entries.Select(entry => entry.Name));
        Assert.Equal(png.Length, listing.Entries[0].Size);

        var icon = Archives.ExtractEntry(Archives.VirtualPath(archive, "", "resource-00163.png"));
        Assert.Equal(png, File.ReadAllBytes(icon));
        var note = Archives.ExtractEntry(Archives.VirtualPath(archive, "", "resource-00200.txt"));
        Assert.Equal(text, File.ReadAllBytes(note));
    }

    [Fact]
    public void A_split_set_is_read_only_and_never_drained()
    {
        var archive = Zip();
        var bytes = File.ReadAllBytes(archive);
        var cut = Math.Max(1, bytes.Length / 3);

        var first = Path.Combine(_root, "parted.zip.001");
        File.WriteAllBytes(first, bytes[..cut]);
        File.WriteAllBytes(Path.Combine(_root, "parted.zip.002"), bytes[cut..(cut * 2)]);
        File.WriteAllBytes(Path.Combine(_root, "parted.zip.003"), bytes[(cut * 2)..]);

        var capabilities = Archives.Describe(first);

        Assert.True(capabilities.IsArchive);
        Assert.Equal("zip", capabilities.Format);
        Assert.False(capabilities.Writable);
        Assert.True(capabilities.SupportsEncoding);
        Assert.True(capabilities.SupportsExtraction);
        Assert.False(capabilities.SupportsInPlace);

        var listing = Archives.List(first, "");
        Assert.Equal(capabilities, listing.Archive);
    }

    [Fact]
    public void An_encrypted_or_forced_archive_is_detected_by_its_signature()
    {
        var encrypted = Path.Combine(_root, "protected.zip");
        ArchiveEngine.Create(encrypted, ArchiveFormat.Zip, new("deflate", 5, "zipcrypto", "secret"),
            [ArchiveMember.File("readme.txt", SourceFile())]);

        var capabilities = Archives.Describe(encrypted);
        Assert.True(capabilities.IsArchive);
        Assert.Equal("zip", capabilities.Format);
        Assert.True(capabilities.Writable);
        Assert.True(capabilities.SupportsExtraction);

        // The same bytes with an unknown extension still answer as ZIP; the app's edit rules only
        // accept a real `.zip`, so it is not claimed editable or drainable there.
        var renamed = Path.Combine(_root, "renamed.data");
        File.Copy(Zip(), renamed, true);
        Assert.True(Archives.Force(renamed));

        var forced = Archives.Describe(renamed);
        Assert.True(forced.IsArchive);
        Assert.Equal("zip", forced.Format);
        Assert.False(forced.Writable);
        Assert.True(forced.SupportsExtraction);
        Assert.False(forced.SupportsInPlace);
    }

    [Fact]
    public void The_capabilities_rpc_payload_serializes_camel_case_fields()
    {
        var archive = Zip();
        var png = Path.Combine(_root, "image.png");
        File.WriteAllBytes(png, [0x89, (byte)'P', (byte)'N', (byte)'G']);

        var entries = Archives.Capabilities([archive, png]);
        Assert.Equal([archive, png], entries.Select(entry => entry.Path));

        var payload = new ArchiveCapabilitiesPayload(entries);
        var json = JsonSerializer.Serialize(payload, AppJsonContext.Default.ArchiveCapabilitiesPayload);
        using var document = JsonDocument.Parse(json);
        var items = document.RootElement.GetProperty("entries");

        Assert.Equal(2, items.GetArrayLength());

        var zip = items[0];
        Assert.Equal(archive, zip.GetProperty("path").GetString());
        Assert.True(zip.GetProperty("isArchive").GetBoolean());
        Assert.Equal("zip", zip.GetProperty("format").GetString());
        Assert.True(zip.GetProperty("writable").GetBoolean());
        Assert.True(zip.GetProperty("supportsEncoding").GetBoolean());
        Assert.True(zip.GetProperty("supportsExtraction").GetBoolean());
        Assert.True(zip.GetProperty("supportsInPlace").GetBoolean());

        var image = items[1];
        Assert.Equal(png, image.GetProperty("path").GetString());
        Assert.False(image.GetProperty("isArchive").GetBoolean());
        Assert.Equal("unknown", image.GetProperty("format").GetString());
        Assert.False(image.GetProperty("writable").GetBoolean());

        // A normal folder listing emits archive: null; an archive listing emits the object.
        var normal = new FsListPayload(_root, null, [], new(), null, new(), new(), [], new());
        using var normalDocument = JsonDocument.Parse(
            JsonSerializer.Serialize(normal, AppJsonContext.Default.FsListPayload));
        Assert.Equal(JsonValueKind.Null, normalDocument.RootElement.GetProperty("archive").ValueKind);

        var listing = Archives.List(archive, "");
        using var archiveDocument = JsonDocument.Parse(
            JsonSerializer.Serialize(listing, AppJsonContext.Default.FsListPayload));
        var serialized = archiveDocument.RootElement.GetProperty("archive");
        Assert.True(serialized.GetProperty("isArchive").GetBoolean());
        Assert.Equal("zip", serialized.GetProperty("format").GetString());
        Assert.True(serialized.GetProperty("supportsEncoding").GetBoolean());
        Assert.True(serialized.GetProperty("supportsInPlace").GetBoolean());
    }

    [Fact]
    public void Real_listing_payloads_carry_each_formats_encoding_and_extraction_capabilities()
    {
        var cases = new (string Path, string Format, bool SupportsEncoding, bool SupportsInPlace)[]
        {
            (Zip(), "zip", true, true),
            (Create("payload.7z", ArchiveFormat.SevenZip, "lzma2"), "7z", false, false),
            (PlainTar(), "tar", false, true),
            (Create("payload.tar.gz", ArchiveFormat.Gzip), "gzip", false, false)
        };

        foreach (var (path, format, supportsEncoding, supportsInPlace) in cases)
        {
            var capabilities = Archives.Describe(path);
            Assert.True(capabilities.IsArchive, path);
            Assert.Equal(format, capabilities.Format);
            Assert.Equal(supportsEncoding, capabilities.SupportsEncoding);
            Assert.True(capabilities.SupportsExtraction);
            Assert.Equal(supportsInPlace, capabilities.SupportsInPlace);

            var listing = Archives.List(path, "");
            Assert.Equal(capabilities, listing.Archive);

            using var document = JsonDocument.Parse(
                JsonSerializer.Serialize(listing, AppJsonContext.Default.FsListPayload));
            var archive = document.RootElement.GetProperty("archive");
            Assert.Equal(format, archive.GetProperty("format").GetString());
            Assert.Equal(supportsEncoding, archive.GetProperty("supportsEncoding").GetBoolean());
            Assert.True(archive.GetProperty("supportsExtraction").GetBoolean());
            Assert.Equal(supportsInPlace, archive.GetProperty("supportsInPlace").GetBoolean());

            // The metadata route (used by the data-plane listing path) carries the same object.
            var meta = new FsListMetaPayload(listing.Path, listing.Parent, listing.Entries.Count, 1,
                null, new(), new(), [], new(), listing.FolderSizes, listing.ArchiveEncrypted,
                null, null, listing.Archive);
            using var metaDocument = JsonDocument.Parse(
                JsonSerializer.Serialize(meta, AppJsonContext.Default.FsListMetaPayload));
            var metaArchive = metaDocument.RootElement.GetProperty("archive");
            Assert.Equal(supportsEncoding, metaArchive.GetProperty("supportsEncoding").GetBoolean());
            Assert.True(metaArchive.GetProperty("supportsExtraction").GetBoolean());
            Assert.Equal(supportsInPlace, metaArchive.GetProperty("supportsInPlace").GetBoolean());

            // A path inside an archive is not a file the backend can probe as a new archive.
            Assert.Equal(ArchiveCapabilities.None, Archives.Describe(Path.Combine(path, "entry.txt")));
        }

        var rar = Path.Combine(_root, "legacy.rar");
        File.WriteAllBytes(rar, Convert.FromBase64String(Rar4));
        var rarListing = Archives.List(rar, "");
        Assert.NotNull(rarListing.Archive);
        Assert.Equal("rar", rarListing.Archive!.Format);
        Assert.False(rarListing.Archive.SupportsEncoding);
        Assert.True(rarListing.Archive.SupportsExtraction);
        Assert.False(rarListing.Archive.SupportsInPlace);
    }
}
