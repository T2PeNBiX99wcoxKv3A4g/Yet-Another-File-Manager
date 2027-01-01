using YetAnotherFileManager.Services;
using Xunit;

namespace YetAnotherFileManager.Tests;

public sealed class ShareWebTextTests
{
    [Theory]
    [InlineData("notes", "notes.txt")]
    [InlineData("  notes  ", "notes.txt")]
    [InlineData("notes.txt", "notes.txt")]
    [InlineData("notes.md", "notes.md")]
    [InlineData("my notes", "my notes.txt")]
    public void Text_file_names_get_a_text_extension_when_needed(string raw, string expected)
    {
        Assert.Equal(expected, WebShareServer.TextFileName(raw));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData(".")]
    [InlineData("..")]
    [InlineData("folder/notes")]
    [InlineData("folder\\notes")]
    [InlineData("notes.")]
    [InlineData("notes .")]
    [InlineData("line\nbreak")]
    public void Text_file_names_cannot_escape_the_folder_or_contain_control_characters(string? raw)
    {
        Assert.Null(WebShareServer.TextFileName(raw));
    }
}
