using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Editing a staged ZIP must keep the protection the original archive had. An encrypted ZIP is
///     rebuilt encrypted with the same password, and an encrypted archive is never written back
///     unprotected when no password is available.
/// </summary>
public sealed class ArchiveEditEncryptionTests : IDisposable
{
    private const string Password = "open sesame";
    private const string OldText = "the original text";
    private const string KeepText = "kept below a folder";

    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-edit-tests", Guid.NewGuid().ToString("N"));

    public ArchiveEditEncryptionTests() => Directory.CreateDirectory(_root);

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    private (string Archive, string Source) CreateZip(bool encrypted)
    {
        var source = Path.Combine(_root, encrypted ? "encrypted-source" : "plain-source");
        Directory.CreateDirectory(Path.Combine(source, "docs"));

        var old = Path.Combine(source, "old.txt");
        var keep = Path.Combine(source, "docs", "keep.txt");
        File.WriteAllText(old, OldText);
        File.WriteAllText(keep, KeepText);

        var archive = Path.Combine(_root, encrypted ? "secret.zip" : "plain.zip");
        ArchiveEngine.Create(archive, ArchiveFormat.Zip,
            new CreateOptions("deflate", 6, encrypted ? "aes256" : "none", encrypted ? Password : null),
            [
                ArchiveMember.File("old.txt", old),
                ArchiveMember.File("docs/keep.txt", keep),
                ArchiveMember.Folder("docs/empty")
            ]);

        return (archive, source);
    }

    [Fact]
    public async Task An_encrypted_zip_edit_stays_encrypted_with_the_same_password()
    {
        var (archive, _) = CreateZip(encrypted: true);

        try
        {
            var staged = await Archives.WorkspacePathAsync(Path.Combine(archive, "old.txt"), 0, Password);
            Assert.NotNull(staged);

            File.WriteAllText(staged!, "the edited text");
            var stagedFolder = Path.GetDirectoryName(staged!)!;
            File.WriteAllText(Path.Combine(stagedFolder, "docs", "new.txt"), "the new text");

            Assert.True(Archives.ApplyChanges(archive, out var error), error);
            Assert.Null(error);

            // The rebuilt archive still needs the original password and protects every file.
            Assert.True(ArchiveEngine.IsEncrypted(archive));
            Assert.True(Archives.IsEncrypted(archive));
            var listing = ArchiveEngine.List(archive);
            Assert.True(listing.Encrypted);
            Assert.All(listing.Entries.Where(entry => !entry.IsDirectory),
                entry => Assert.True(entry.Encrypted));
            Assert.Contains(listing.Entries, entry => entry.Name == "docs/keep.txt");

            // Another password cannot open it.
            Assert.ThrowsAny<Exception>(() =>
                ArchiveEngine.Extract(archive, null, Path.Combine(_root, "wrong"), "not the password"));

            var target = Path.Combine(_root, "out-encrypted");
            Archives.Extract(archive, target, 0, Password);

            Assert.Equal("the edited text", File.ReadAllText(Path.Combine(target, "old.txt")));
            Assert.Equal(KeepText, File.ReadAllText(Path.Combine(target, "docs", "keep.txt")));
            Assert.Equal("the new text", File.ReadAllText(Path.Combine(target, "docs", "new.txt")));
            Assert.True(Directory.Exists(Path.Combine(target, "docs", "empty")));
        }
        finally
        {
            Archives.Release([archive]);
        }
    }

    [Fact]
    public async Task An_encrypted_zip_edit_without_its_password_is_refused()
    {
        var (archive, _) = CreateZip(encrypted: true);

        try
        {
            var failure = await Assert.ThrowsAsync<ArchiveEngineException>(
                () => Archives.WorkspacePathAsync(Path.Combine(archive, "old.txt")));

            Assert.Equal("PasswordRequired", failure.Status);
            Assert.False(string.IsNullOrWhiteSpace(failure.Message));

            // The original archive is untouched and still opens only with its password.
            Assert.True(ArchiveEngine.IsEncrypted(archive));

            var target = Path.Combine(_root, "out-unchanged");
            Archives.Extract(archive, target, 0, Password);

            Assert.Equal(OldText, File.ReadAllText(Path.Combine(target, "old.txt")));
            Assert.False(File.Exists(Path.Combine(target, "docs", "new.txt")));
        }
        finally
        {
            Archives.Release([archive]);
        }
    }

    [Fact]
    public async Task An_encrypted_zip_apply_refuses_a_workspace_without_a_password()
    {
        var (plain, _) = CreateZip(encrypted: false);
        var encrypted = Path.Combine(_root, "replacement.zip");
        var source = Path.Combine(_root, "replacement-source");
        Directory.CreateDirectory(source);
        var secret = Path.Combine(source, "secret.txt");
        File.WriteAllText(secret, "sealed content");
        ArchiveEngine.Create(encrypted, ArchiveFormat.Zip,
            new CreateOptions("deflate", 6, "aes256", Password),
            [ArchiveMember.File("secret.txt", secret)]);

        try
        {
            var staged = await Archives.WorkspacePathAsync(Path.Combine(plain, "old.txt"));
            Assert.NotNull(staged);
            File.WriteAllText(staged!, "unsaved edit");

            // The archive on disk is replaced by an encrypted one after the workspace was staged.
            File.Move(encrypted, plain, true);
            var before = File.ReadAllBytes(plain);

            Assert.False(Archives.ApplyChanges(plain, out var error));
            Assert.False(string.IsNullOrWhiteSpace(error));

            // The refusal leaves the encrypted archive exactly as it was.
            Assert.Equal(before, File.ReadAllBytes(plain));
            Assert.True(ArchiveEngine.IsEncrypted(plain));
        }
        finally
        {
            Archives.Release([plain]);
        }
    }

    [Fact]
    public async Task An_unencrypted_zip_edit_still_rebuilds_unprotected()
    {
        var (archive, _) = CreateZip(encrypted: false);

        try
        {
            var staged = await Archives.WorkspacePathAsync(Path.Combine(archive, "old.txt"));
            Assert.NotNull(staged);

            File.WriteAllText(staged!, "plain edit");
            var stagedFolder = Path.GetDirectoryName(staged!)!;
            File.WriteAllText(Path.Combine(stagedFolder, "new.txt"), "plain new");

            Assert.True(Archives.ApplyChanges(archive, out var error), error);
            Assert.Null(error);

            Assert.False(ArchiveEngine.IsEncrypted(archive));
            Assert.False(ArchiveEngine.List(archive).Encrypted);

            var target = Path.Combine(_root, "out-plain");
            Archives.Extract(archive, target);

            Assert.Equal("plain edit", File.ReadAllText(Path.Combine(target, "old.txt")));
            Assert.Equal(KeepText, File.ReadAllText(Path.Combine(target, "docs", "keep.txt")));
            Assert.Equal("plain new", File.ReadAllText(Path.Combine(target, "new.txt")));
            Assert.True(Directory.Exists(Path.Combine(target, "docs", "empty")));
        }
        finally
        {
            Archives.Release([archive]);
        }
    }
}
