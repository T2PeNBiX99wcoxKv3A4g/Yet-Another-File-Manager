using System.Formats.Cbor;
using Photino.NET;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The folder lock answers cross the data plane as a CBOR map named <c>encrypted</c>, which is
///     what the page decodes before applying the badges. The route and the page have to agree on
///     that wrapper, or every answer is silently read as an empty map.
/// </summary>
public sealed class ArchiveEncryptionPayloadTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-encryption-payload-tests", Guid.NewGuid().ToString("N"));

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    [Fact]
    public async Task The_encrypted_route_wraps_the_lock_answers_in_the_encrypted_map()
    {
        Directory.CreateDirectory(_root);
        var source = Path.Combine(_root, "source.txt");
        File.WriteAllText(source, "protected content");
        var archive = Path.Combine(_root, "protected.7z");
        ArchiveEngine.Create(archive, ArchiveFormat.SevenZip, new("lzma2", 0, "aes256", "secret"),
            [ArchiveMember.File("source.txt", source)]);
        var name = Path.GetFileName(archive);
        var size = new FileInfo(archive).Length;

        ArchiveEncryptionService.Request(_root, [(name, archive, size)]);
        Dictionary<string, bool> answers = [];
        for (var attempt = 0; attempt < 100; attempt++)
        {
            answers = ArchiveEncryptionService.Encrypted(_root);
            if (answers.ContainsKey(name))
                break;
            await Task.Delay(50);
        }

        Assert.True(answers.TryGetValue(name, out var encrypted) && encrypted);

        var response = await DataPlane.HandleAsync("/data/encrypted",
            $"?path={Uri.EscapeDataString(_root)}", null);
        Assert.Equal(200, response.StatusCode);
        Assert.Contains("application/cbor", Header(response, "Content-Type"));

        using var body = response.Body!;
        using var buffer = new MemoryStream();
        await body.CopyToAsync(buffer);
        var reader = new CborReader(buffer.ToArray());
        Assert.Equal(1, reader.ReadStartMap());
        Assert.Equal("encrypted", reader.ReadTextString());
        var count = reader.ReadStartMap();
        Assert.True(count >= 1);

        var found = false;
        for (var index = 0; index < count; index++)
        {
            var key = reader.ReadTextString();
            var value = reader.ReadBoolean();
            if (key == name)
                found = value;
        }

        reader.ReadEndMap();
        reader.ReadEndMap();
        Assert.True(found, "the encrypted archive must be true in the page's map");
    }

    private static string Header(PhotinoResourceResponse response, string name)
    {
        foreach (var line in (response.Headers ?? "").Split("\r\n"))
        {
            var colon = line.IndexOf(':');
            if (colon > 0 && line[..colon].Equals(name, StringComparison.OrdinalIgnoreCase))
                return line[(colon + 1)..].Trim();
        }

        return "";
    }
}
