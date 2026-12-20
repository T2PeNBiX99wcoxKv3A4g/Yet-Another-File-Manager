using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Password prompts have to appear in every interface language, so neither the localized message
///     nor a particular engineering word can be the only trigger.
/// </summary>
public sealed class ArchivePasswordRecognitionTests
{
    [Theory]
    [InlineData("This archive is encrypted. Enter its password.")]
    [InlineData("That password did not open the archive. Try again.")]
    [InlineData("此壓縮檔已加密，請輸入密碼。")]
    [InlineData("密碼不正確，無法開啟此壓縮檔，請再試一次。")]
    [InlineData("此压缩包已加密，请输入密码。")]
    [InlineData("密码不正确，无法打开此压缩包，请重试。")]
    [InlineData("このアーカイブは暗号化されています。パスワードを入力してください。")]
    [InlineData("パスワードが正しくないため、アーカイブを開けません。")]
    public void Localized_password_errors_are_recognized(string message) =>
        Assert.True(Archives.IsPasswordFailure(message));

    [Fact]
    public void Engine_password_status_is_recognized_without_any_keyword()
    {
        Assert.True(Archives.IsPasswordFailure(
            new ArchiveEngineException("PasswordRequired", "需要密碼")));
        Assert.True(Archives.IsPasswordFailure(
            new ArchiveEngineException("WrongPassword", "密碼不符")));
    }

    [Fact]
    public void Other_archive_errors_do_not_ask_for_a_password()
    {
        Assert.False(Archives.IsPasswordFailure("That archive format is not supported."));
        Assert.False(Archives.IsPasswordFailure("此壓縮檔已損壞。"));
        Assert.False(Archives.IsPasswordFailure(
            new ArchiveEngineException("Unsupported", "encrypted XP3 entries are not supported")));
    }
}
