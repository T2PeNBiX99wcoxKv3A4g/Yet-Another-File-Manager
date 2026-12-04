using System.Text;
using Xunit;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Tests;

/// <summary>
///     The preview decodes text that does not say how it is encoded. These tests feed the detector
///     bytes of the legacy pages and check the reading comes back unchanged, including the Russian
///     game readme that a Western page used to swallow.
/// </summary>
public sealed class EncodingDetectionTests
{
    static EncodingDetectionTests() => Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);

    [Theory]
    [InlineData(1251, "Привет, мир! Это проверка кодировки файла.")]
    [InlineData(866, "Привет, мир! Это проверка кодировки файла.")]
    [InlineData(932, "こんにちは、世界。これはテストです。")]
    [InlineData(1252, "Où êtes-vous ? Ça va très bien, merci.")]
    [InlineData(1252, "Größe und Übersicht für die Straße.")]
    public void Text_without_a_byte_order_mark_is_read_in_its_page(int codePage, string expected)
    {
        var bytes = Encoding.GetEncoding(codePage).GetBytes(expected);

        Assert.Equal(expected, EncodingDetection.DecodeText(bytes));
    }

    [Fact]
    public void A_russian_readme_with_ascii_paths_is_not_read_as_latin()
    {
        const string expected = """
                                1)Распакуй data из архива в папку models с игрой.
                                2)Файлы gta3.img заменить, файлы скачать с сайта.
                                Автор: SanyaSpy
                                Сайт: DRC-TEAM.CLAN.SU
                                """;

        var bytes = Encoding.GetEncoding(1251).GetBytes(expected);

        Assert.Equal(expected, EncodingDetection.DecodeText(bytes));
    }

    [Fact]
    public void Utf8_needs_no_page_probe()
    {
        const string expected = "Plain text, Ελληνικά, Русский and 日本語.";
        var bytes = Encoding.UTF8.GetBytes(expected);

        Assert.Equal(expected, EncodingDetection.DecodeText(bytes));
        Assert.Equal(expected, EncodingDetection.DecodeText([..Encoding.UTF8.GetPreamble(), ..bytes]));
    }

    [Fact]
    public void A_truncated_utf8_sample_loses_only_the_split_character()
    {
        var bytes = Encoding.UTF8.GetBytes("先頭の行です。\n二番目の行です。");

        Assert.Equal("先頭の行です。\n二番目の行で", EncodingDetection.DecodeText(bytes[..^4], true));
    }
}
