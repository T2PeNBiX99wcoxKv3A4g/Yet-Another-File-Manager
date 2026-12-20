using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     A listing success only proves a password when the archive index itself had to be decrypted.
///     Member-encrypted ZIP/7z list with any password, so their listing must not mark the password
///     as verified; a header-encrypted 7z can only list after its header decrypted.
/// </summary>
public sealed class ArchivePasswordVerificationTests : IDisposable
{
    private const string Password = "open sesame";
    private const string Content = "protected content";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-password-verification-tests", Guid.NewGuid().ToString("N"));

    private readonly string _source;

    public ArchivePasswordVerificationTests()
    {
        Directory.CreateDirectory(_root);
        _source = Path.Combine(_root, "source");
        Directory.CreateDirectory(_source);
        File.WriteAllText(Path.Combine(_source, "item.txt"), Content);
    }

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    private string Create(string name, ArchiveFormat format, CreateOptions options)
    {
        var archive = Path.Combine(_root, name);
        ArchiveEngine.Create(archive, format, options,
            [ArchiveMember.File("item.txt", Path.Combine(_source, "item.txt"))]);
        return archive;
    }

    [Fact]
    public void Member_encrypted_listing_does_not_claim_the_password_was_verified()
    {
        var zip = Create("member.zip", ArchiveFormat.Zip, new("deflate", 6, "aes256", Password));
        var sevenZip = Create("member.7z", ArchiveFormat.SevenZip, new("lzma2", 0, "aes256", Password));

        var zipListing = Archives.List(zip, "", 0, Password);
        Assert.True(zipListing.ArchiveEncrypted);
        Assert.False(zipListing.PasswordVerified == true);

        var sevenZipListing = Archives.List(sevenZip, "", 0, Password);
        Assert.True(sevenZipListing.ArchiveEncrypted);
        Assert.False(sevenZipListing.PasswordVerified == true);
    }

    [Fact]
    public void Header_encrypted_listing_claims_the_password_was_verified()
    {
        var archive = Create("header.7z", ArchiveFormat.SevenZip,
            new("lzma2", 0, "aes256", Password, EncryptHeader: true));

        var failure = Assert.Throws<ArchiveEngineException>(() => Archives.List(archive, ""));
        Assert.Equal("PasswordRequired", failure.Status);

        var listing = Archives.List(archive, "", 0, Password);
        Assert.True(listing.ArchiveEncrypted);
        Assert.True(listing.PasswordVerified == true);
    }

    [Fact]
    public void Unencrypted_listing_never_claims_the_password_was_verified()
    {
        var archive = Create("plain.zip", ArchiveFormat.Zip, new("deflate", 6, "none", null));

        var listing = Archives.List(archive, "", 0, Password);

        Assert.False(listing.ArchiveEncrypted == true);
        Assert.False(listing.PasswordVerified == true);
    }
}
