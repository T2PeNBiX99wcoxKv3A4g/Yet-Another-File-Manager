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

    [Fact]
    public void Bom_and_legacy_text_samples_are_plain_text()
    {
        const string expected = "Plain text, Ελληνικά, Русский and 日本語.";

        var utf8Bom = EncodingDetection.TryDecodePlainText(
            [..Encoding.UTF8.GetPreamble(), ..Encoding.UTF8.GetBytes(expected)], false, out var utf8);
        Assert.True(utf8Bom);
        Assert.Equal(expected, utf8);

        var utf16Le = EncodingDetection.TryDecodePlainText(
            [0xFF, 0xFE, ..Encoding.Unicode.GetBytes(expected)], false, out var le);
        Assert.True(utf16Le);
        Assert.Equal(expected, le);

        var utf16Be = EncodingDetection.TryDecodePlainText(
            [0xFE, 0xFF, ..Encoding.BigEndianUnicode.GetBytes(expected)], false, out var be);
        Assert.True(utf16Be);
        Assert.Equal(expected, be);

        const string russian = "Привет, мир! Это проверка кодировки файла.";
        var legacy = EncodingDetection.TryDecodePlainText(
            Encoding.GetEncoding(1251).GetBytes(russian), false, out var cp1251);
        Assert.True(legacy);
        Assert.Equal(russian, cp1251);
    }

    [Fact]
    public void Nul_bytes_and_control_noise_are_refused_as_binary()
    {
        Assert.True(EncodingDetection.TryDecodePlainText([], false, out var empty));
        Assert.Equal("", empty);

        Assert.False(EncodingDetection.TryDecodePlainText([0x89, 0x50, 0x4E, 0x47, 0x00, 0x0D], false, out _));
        Assert.False(EncodingDetection.TryDecodePlainText(
            [..Encoding.UTF8.GetBytes("plain"), 1, 2, 3, 4, 5, 6], false, out _));
        Assert.False(EncodingDetection.TryDecodePlainText(
            [0xFF, 0xFE, 0x00, 0x00, 0x01, 0x00, 0x02, 0x00, 0x03, 0x00], false, out _));
    }

    [Fact]
    public void A_truncated_utf16_bom_drops_the_split_byte()
    {
        var bytes = new byte[] {0xFF, 0xFE}
            .Concat(Encoding.Unicode.GetBytes("Hello"))
            .Append((byte)0x41)
            .ToArray();

        Assert.True(EncodingDetection.TryDecodePlainText(bytes, true, out var text));
        Assert.Equal("Hello", text);
    }
}
