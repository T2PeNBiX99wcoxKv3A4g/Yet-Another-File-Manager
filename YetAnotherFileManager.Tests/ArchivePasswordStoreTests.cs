using System.Text;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The archive password manager must keep saved passwords out of plain text on disk and only
///     offer an archive for automatic decryption while its remembered choice is enabled.
/// </summary>
public sealed class ArchivePasswordStoreTests : IDisposable
{
    private readonly string _root = Path.Combine(
        Path.GetTempPath(), "yafm-archive-password-tests", Guid.NewGuid().ToString("N"));

    public void Dispose() => Try.Run(() => Directory.Delete(_root, true));

    private string Archive(string name) => Path.Combine(_root, name);

    [Fact]
    public void Saved_passwords_are_encrypted_and_reload_in_a_new_store()
    {
        Directory.CreateDirectory(_root);
        var archive = Archive("private.zip");
        var store = new ArchivePasswordStore(_root);

        var state = store.Remember(archive, "hunter2-secret");

        var password = Assert.Single(state.Passwords);
        Assert.Equal("hunter2-secret", password.Password);
        var access = Assert.Single(state.Archives);
        Assert.Equal(Path.GetFullPath(archive), access.Path);
        Assert.Equal("hunter2-secret", access.Password);
        Assert.True(access.AutoDecrypt);
        Assert.Equal("hunter2-secret", store.FindAutoDecrypt(archive));

        var raw = File.ReadAllBytes(Path.Combine(_root, "archive-passwords.bin"));
        Assert.DoesNotContain("hunter2-secret", Encoding.UTF8.GetString(raw));
        Assert.DoesNotContain("private.zip", Encoding.UTF8.GetString(raw));

        var reloaded = new ArchivePasswordStore(_root);
        Assert.Equal("hunter2-secret", Assert.Single(reloaded.Snapshot().Passwords).Password);
        Assert.Equal("hunter2-secret", reloaded.FindAutoDecrypt(archive));
    }

    [Fact]
    public void Disabling_auto_decrypt_keeps_the_password_but_stops_automatic_use()
    {
        Directory.CreateDirectory(_root);
        var archive = Archive("toggle.zip");
        var store = new ArchivePasswordStore(_root);
        store.Remember(archive, "open-sesame");

        var disabled = store.SetAutoDecrypt(archive, false);

        Assert.Equal("open-sesame", Assert.Single(disabled.Passwords).Password);
        Assert.False(Assert.Single(disabled.Archives).AutoDecrypt);
        Assert.Null(store.FindAutoDecrypt(archive));

        var reloaded = new ArchivePasswordStore(_root);
        Assert.Null(reloaded.FindAutoDecrypt(archive));
        Assert.False(Assert.Single(reloaded.Snapshot().Archives).AutoDecrypt);

        reloaded.SetAutoDecrypt(archive, true);
        Assert.Equal("open-sesame", reloaded.FindAutoDecrypt(archive));
    }

    [Fact]
    public void A_new_successful_password_updates_the_archive_and_keeps_old_password_history()
    {
        Directory.CreateDirectory(_root);
        var archive = Archive("changed.zip");
        var store = new ArchivePasswordStore(_root);
        store.Remember(archive, "old-password");

        var state = store.Remember(archive, "new-password");

        Assert.Equal(2, state.Passwords.Count);
        Assert.Contains(state.Passwords, entry => entry.Password == "old-password");
        Assert.Contains(state.Passwords, entry => entry.Password == "new-password");
        var access = Assert.Single(state.Archives);
        Assert.Equal("new-password", access.Password);
        Assert.Equal("new-password", store.FindAutoDecrypt(archive));
    }

    [Fact]
    public void Removing_a_password_forgets_every_archive_that_used_it()
    {
        Directory.CreateDirectory(_root);
        var first = Archive("first.zip");
        var second = Archive("second.zip");
        var store = new ArchivePasswordStore(_root);
        store.Remember(first, "shared");
        store.Remember(second, "other");

        var state = store.RemovePassword("shared");

        Assert.Equal("other", Assert.Single(state.Passwords).Password);
        Assert.Equal(Path.GetFullPath(second), Assert.Single(state.Archives).Path);
        Assert.Null(store.FindAutoDecrypt(first));
        Assert.Equal("other", store.FindAutoDecrypt(second));

        var reloaded = new ArchivePasswordStore(_root);
        Assert.Equal("other", Assert.Single(reloaded.Snapshot().Passwords).Password);
        Assert.Single(reloaded.Snapshot().Archives);
    }

    [Fact]
    public void Forgetting_an_archive_keeps_its_password_in_the_password_manager()
    {
        Directory.CreateDirectory(_root);
        var archive = Archive("forget.zip");
        var store = new ArchivePasswordStore(_root);
        store.Remember(archive, "keep-this");

        var state = store.ForgetArchive(archive);

        Assert.Equal("keep-this", Assert.Single(state.Passwords).Password);
        Assert.Empty(state.Archives);
        Assert.Null(store.FindAutoDecrypt(archive));
    }

    [Fact]
    public void The_same_password_used_for_several_archives_is_saved_once()
    {
        Directory.CreateDirectory(_root);
        var first = Archive("one.zip");
        var second = Archive("two.zip");
        var store = new ArchivePasswordStore(_root);

        store.Remember(first, "same");
        var state = store.Remember(second, "same");

        Assert.Single(state.Passwords);
        Assert.Equal(2, state.Archives.Count);
        Assert.Equal("same", store.FindAutoDecrypt(first));
        Assert.Equal("same", store.FindAutoDecrypt(second));
    }

    [Fact]
    public void A_damaged_password_file_reads_as_empty_instead_of_throwing()
    {
        Directory.CreateDirectory(_root);
        File.WriteAllText(Path.Combine(_root, "archive-passwords.bin"), "not a password store");
        var store = new ArchivePasswordStore(_root);

        Assert.Empty(store.Snapshot().Passwords);
        Assert.Empty(store.Snapshot().Archives);
        Assert.Null(store.FindAutoDecrypt(Archive("anything.zip")));

        store.Remember(Archive("recovered.zip"), "fresh");
        Assert.Equal("fresh", new ArchivePasswordStore(_root).FindAutoDecrypt(Archive("recovered.zip")));
    }

    [Fact]
    public void Auto_decryption_is_on_by_default()
    {
        Assert.True(YetAnotherFileManager.Models.AppSettings.Default.AutoDecryptsArchives);
    }
}
