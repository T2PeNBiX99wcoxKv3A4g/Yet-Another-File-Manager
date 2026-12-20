using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     Password prompts follow the archive engine's structured status only. The translated message
///     text is never inspected, so an unsupported or damaged archive cannot become a password prompt
///     just because its message mentions encryption.
/// </summary>
public sealed class ArchivePasswordRecognitionTests
{
    [Theory]
    [InlineData("PasswordRequired", true)]
    [InlineData("WrongPassword", true)]
    [InlineData("Unsupported", false)]
    [InlineData("Damaged", false)]
    [InlineData("Io", false)]
    [InlineData("Cancelled", false)]
    [InlineData("Failed", false)]
    public void Only_password_engine_statuses_ask_for_a_password(string status, bool expected)
    {
        Assert.Equal(expected, Archives.IsPasswordStatus(status));
        Assert.Equal(expected, Archives.NeedsPassword(
            new ArchiveEngineException(status, "any translated message")));
    }

    [Fact]
    public void Message_words_do_not_change_the_status_decision()
    {
        Assert.False(Archives.NeedsPassword(
            new ArchiveEngineException("Unsupported", "This archive is encrypted and needs a password.")));
        Assert.False(Archives.NeedsPassword(
            new ArchiveEngineException("Damaged", "密碼 加密 password")));
        Assert.True(Archives.NeedsPassword(
            new ArchiveEngineException("PasswordRequired", "此檔案需要密碼")));
    }
}
