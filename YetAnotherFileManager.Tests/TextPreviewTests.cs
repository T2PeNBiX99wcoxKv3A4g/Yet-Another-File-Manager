using System.Text;
using Xunit;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The details pane and the grid tile decide text by content instead of trusting the suffix, so
///     an extensionless file is read while a binary file with a text-looking name is left to its icon.
/// </summary>
public sealed class TextPreviewTests
{
    static TextPreviewTests() => Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);

    [Fact]
    public async Task Extensionless_text_is_previewed_by_content()
    {
        await WithFile("Makefile", Encoding.UTF8.GetBytes("all:\n\t@echo hi\n"), async (path) =>
        {
            var preview = await FileOperations.PreviewTextAsync(path);

            Assert.Equal("all:\n\t@echo hi\n", preview.Text);
            Assert.False(preview.Binary);
            Assert.False(preview.Truncated);
            Assert.Null(preview.Error);
        });
    }

    [Fact]
    public async Task Binary_content_is_reported_as_binary_not_an_error()
    {
        await WithFile("notes.txt", [0x89, 0x50, 0x4E, 0x47, 0x00, 0x0D, 0x0A], async (path) =>
        {
            var preview = await FileOperations.PreviewTextAsync(path);

            Assert.Null(preview.Text);
            Assert.True(preview.Binary);
            Assert.Null(preview.Error);
        });
    }

    [Fact]
    public async Task Bom_and_legacy_encoded_files_use_detected_encoding()
    {
        await WithFile("utf16.txt", [0xFF, 0xFE, ..Encoding.Unicode.GetBytes("Kana かな")], async (path) =>
        {
            var preview = await FileOperations.PreviewTextAsync(path);

            Assert.Equal("Kana かな", preview.Text);
            Assert.False(preview.Binary);
        });

        await WithFile("readme.dat", Encoding.GetEncoding(1251).GetBytes("Привет, мир!"), async (path) =>
        {
            var preview = await FileOperations.PreviewTextAsync(path);

            Assert.Equal("Привет, мир!", preview.Text);
            Assert.False(preview.Binary);
        });
    }

    [Fact]
    public async Task Large_text_is_truncated_and_snippet_stops_at_its_budget()
    {
        var content = new string('a', 300 * 1024);

        await WithFile("big.log", Encoding.UTF8.GetBytes(content), async (path) =>
        {
            var preview = await FileOperations.PreviewTextAsync(path);

            Assert.True(preview.Truncated);
            Assert.Equal(256 * 1024, preview.Text?.Length);
            Assert.Null(preview.Error);

            var snippet = await FileOperations.PreviewTextSnippetAsync(path);

            Assert.True(snippet.Truncated);
            Assert.Equal(4 * 1024, snippet.Text?.Length);
            Assert.False(snippet.Binary);
        });
    }

    [Fact]
    public async Task A_missing_file_reports_an_error()
    {
        var path = Path.Combine(Path.GetTempPath(), $"yafm-missing-{Guid.NewGuid():N}.txt");
        var preview = await FileOperations.PreviewTextAsync(path);

        Assert.Null(preview.Text);
        Assert.False(preview.Binary);
        Assert.NotNull(preview.Error);
    }

    private static async Task WithFile(string name, byte[] content, Func<string, Task> test)
    {
        var directory = Directory.CreateTempSubdirectory("yafm-text-preview-");

        try
        {
            var path = Path.Combine(directory.FullName, name);
            await File.WriteAllBytesAsync(path, content);
            await test(path);
        }
        finally
        {
            directory.Delete(true);
        }
    }
}
