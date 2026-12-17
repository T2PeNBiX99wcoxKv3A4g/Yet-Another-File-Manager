using System.Text;
using PhotinoNetUtils.Utils;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Finds the encoding of text a file does not label. The bytes of a legacy code page read with
///     the wrong one stay printable, so every candidate is decoded and the reading whose letters form
///     words of one script wins. The script tables are shared with the archive-name detector in
///     <see cref="Archives" />, which faces the same problem.
/// </summary>
internal static class EncodingDetection
{
    private const int Latin = 1;

    /// <summary>Kana, Han and Hangul; Japanese and Korean mix them within one word.</summary>
    private const int Cjk = 7;

    /// <summary>
    ///     Legacy pages tried when a text has no BOM and is not UTF-8. Multi-byte pages come first,
    ///     because a single-byte page can read their bytes too and would hide them behind Cyrillic or
    ///     Latin soup. A tie keeps the earlier page, so the common single-byte pages come before the
    ///     rare ones: Western, then Cyrillic, then DOS.
    /// </summary>
    private static readonly int[] LegacyCodePages =
        [932, 936, 950, 949, 1252, 1250, 1251, 866, 1254, 1253, 1256, 1255, 1257, 874];

    /// <summary>
    ///     Real Western text accents only a few letters. A Cyrillic, Greek or Thai page read as 1252
    ///     or 1250 turns almost every letter into an accented Latin one, which is the sign that the
    ///     reading is the wrong one.
    /// </summary>
    private const double AccentedShareLimit = 0.35;

    /// <summary>What an all-accented Latin reading is worth against a clean one-script reading.</summary>
    private const double AccentedReadingPenalty = 0.2;

    static EncodingDetection() => Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);

    /// <summary>
    ///     Decodes a text sample: a byte order mark first, then UTF-8, then the legacy pages. The
    ///     reading whose words are cleanest wins; a sample no page can explain falls back to UTF-8.
    ///     A truncated sample may end in the middle of a character, which is not a wrong page.
    /// </summary>
    internal static string DecodeText(byte[] buffer, bool truncated = false)
    {
        if (StartsWith(buffer, 0xEF, 0xBB, 0xBF))
            return Encoding.UTF8.GetString(buffer, 3, BodyLength(buffer, 3, truncated));

        if (StartsWith(buffer, 0xFF, 0xFE))
            return Encoding.Unicode.GetString(buffer, 2, BodyLength(buffer, 2, truncated, 2));

        if (StartsWith(buffer, 0xFE, 0xFF))
            return Encoding.BigEndianUnicode.GetString(buffer, 2, BodyLength(buffer, 2, truncated, 2));

        // Undecorated UTF-8 is what most text is now, and a longer run of legacy bytes is almost
        // never a valid UTF-8 sequence as well.
        if (Strict(65001, buffer, truncated ? SplitTailBytes(buffer) : 0) is { } utf8)
            return utf8;

        var best = (Bad: int.MaxValue, Plausibility: 0.0);
        string? decoded = null;

        foreach (var codePage in LegacyCodePages)
        {
            // A page that cannot explain the bytes is simply not the right one. A truncated sample
            // may split a double-byte character, which dropping its last byte repairs.
            var text = Strict(codePage, buffer) ?? (truncated ? Strict(codePage, buffer, 1) : null);
            if (text is not { })
                continue;

            var quality = (Bad: Badness([text]), Plausibility: Plausibility(text));

            if (!IsBetter(quality, best))
                continue;

            best = quality;
            decoded = text;

            // Clean text of one script: no other page can describe it better.
            if (quality.Bad == 0 && quality.Plausibility >= 0.98)
                break;
        }

        return decoded ?? Encoding.UTF8.GetString(buffer);
    }

    /// <summary>
    ///     Decodes a sample when it looks like plain text. A byte order mark names Unicode; without
    ///     one a NUL byte or a run of control characters gives binary data away. A truncated sample
    ///     may end in the middle of a character, which is not noise.
    /// </summary>
    internal static bool TryDecodePlainText(byte[] buffer, bool truncated, out string text)
    {
        text = "";

        if (buffer.Length == 0)
            return true;

        var utf16 = StartsWith(buffer, 0xFF, 0xFE) || StartsWith(buffer, 0xFE, 0xFF);

        // A text file without a UTF-16 byte order mark does not carry NUL bytes; UTF-16's own
        // decoded NUL characters are still checked below.
        if (!utf16 && Array.IndexOf(buffer, (byte)0) >= 0)
            return false;

        var decoded = DecodeText(buffer, truncated);

        if (HasControlNoise(decoded))
            return false;

        text = decoded;
        return true;
    }

    /// <summary>
    ///     Whether a reading is broken rather than merely containing a stray control byte: a
    ///     replacement character means the bytes were not valid for the page, and more than a tiny
    ///     share of controls (or any in a short sample) reads as binary data. Tabs, line breaks, form
    ///     feeds and terminal escapes stay allowed because real text contains them.
    /// </summary>
    private static bool HasControlNoise(string text)
    {
        var chars = 0;
        var noise = 0;

        foreach (var rune in text.EnumerateRunes())
        {
            var value = rune.Value;

            if (value is 0 or 0xFFFD)
                return true;

            chars++;

            if (value is '\t' or '\n' or '\r' or '\f' or '\u001B')
                continue;

            if (value < 0x20 || value == 0x7F || value is >= 0x80 and <= 0x9F
                || value is >= 0xE000 and <= 0xF8FF)
                noise++;
        }

        return noise > 4 || noise * 20 > chars;
    }

    /// <summary>The sample length after a byte order mark, dropping a character split by truncation.</summary>
    private static int BodyLength(byte[] buffer, int offset, bool truncated, int unit = 1)
    {
        var length = buffer.Length - offset;

        if (!truncated)
            return length;

        return unit == 2 ? length - (length & 1) : Math.Max(0, length - SplitTailBytes(buffer));
    }

    /// <summary>
    ///     How much the reading looks like natural text: the share of each word's letters that belong
    ///     to the word's most common script, discounted when the Latin reading is nearly all accents.
    /// </summary>
    private static double Plausibility(string text)
    {
        var scores = new double[10];
        double total = 0;
        var words = 0;
        var letters = 0;
        var latin = 0;
        var accented = 0;

        void EndWord()
        {
            if (letters == 0)
                return;

            words++;
            total += scores.Max() / letters;
            Array.Clear(scores);
            letters = 0;
        }

        foreach (var rune in text.EnumerateRunes())
        {
            var script = ScriptOf(rune.Value);

            if (script == 0)
            {
                EndWord();
                continue;
            }

            if (script >= Cjk)
                script = Cjk;

            letters++;
            scores[script] += IsCoreLetter(rune.Value, script) ? 1 : 0.5;

            if (script != Latin)
                continue;

            latin++;

            if (rune.Value > 0x7F)
                accented++;
        }

        EndWord();

        if (words == 0)
            return 0;

        var plausibility = total / words;

        return latin > 0 && accented > latin * AccentedShareLimit
            ? plausibility * AccentedReadingPenalty
            : plausibility;
    }

    /// <summary>A candidate wins on fewer broken characters, then on clearly cleaner text.</summary>
    private static bool IsBetter((int Bad, double Plausibility) candidate, (int Bad, double Plausibility) current) =>
        candidate.Bad < current.Bad
        || (candidate.Bad == current.Bad && candidate.Plausibility > current.Plausibility + 0.05);

    /// <summary>How many characters of the reading are clearly not text.</summary>
    internal static int Badness(IEnumerable<string> texts)
    {
        var score = 0;

        foreach (var text in texts)
        foreach (var rune in text.EnumerateRunes())
            score += rune.Value switch
            {
                '\uFFFD' => 100,
                '\t' or '\n' or '\r' => 0,
                < 0x20 => 100,
                >= 0x7F and <= 0x9F => 60,
                >= 0xE000 and <= 0xF8FF => 20,
                _ => 0
            };

        return score;
    }

    /// <summary>The script of a letter, as a small id; 0 for anything that is not a letter.</summary>
    internal static int ScriptOf(int value) => value switch
    {
        >= 0x0041 and <= 0x005A => 1, // Basic Latin
        >= 0x0061 and <= 0x007A => 1,
        >= 0x00C0 and <= 0x024F and not (0x00D7 or 0x00F7) => 1, // Latin with diacritics
        >= 0x0370 and <= 0x03FF => 2, // Greek
        >= 0x1F00 and <= 0x1FFF => 2,
        >= 0x0400 and <= 0x052F => 3, // Cyrillic
        >= 0x0590 and <= 0x05FF => 4, // Hebrew
        >= 0x0600 and <= 0x06FF => 5, // Arabic
        >= 0x0E00 and <= 0x0E7F => 6, // Thai
        >= 0x3040 and <= 0x30FF => 7, // Kana
        >= 0x3400 and <= 0x9FFF => 8, // Han
        >= 0xF900 and <= 0xFAFF => 8,
        >= 0xAC00 and <= 0xD7AF => 9, // Hangul
        _ => 0
    };

    /// <summary>
    ///     Whether a letter sits in the everyday alphabet of its script. The rarer letters separate a
    ///     right Cyrillic reading from the wrong one, which is full of Ђ, Ґ or ў.
    /// </summary>
    internal static bool IsCoreLetter(int value, int script) => script switch
    {
        2 => value is >= 0x0391 and <= 0x03C9,
        3 => value is >= 0x0410 and <= 0x044F or 0x0401 or 0x0451,
        _ => true
    };

    private static string? Strict(int codePage, byte[] buffer, int drop = 0) =>
        Try.Run(() =>
        {
            var encoding = Encoding.GetEncoding(codePage, EncoderFallback.ExceptionFallback,
                DecoderFallback.ExceptionFallback);
            return encoding.GetString(buffer, 0, buffer.Length - drop).TrimStart('\uFEFF');
        }).GetOrNull();

    /// <summary>
    ///     How many UTF-8 bytes at the end of a sample cut at a fixed size belong to a character that
    ///     was split, so the rest can still be read as UTF-8.
    /// </summary>
    private static int SplitTailBytes(byte[] buffer)
    {
        for (var back = 1; back <= 3 && back < buffer.Length; back++)
        {
            var lead = buffer[^back];

            if ((lead & 0xC0) == 0x80)
                continue;

            var length = lead switch
            {
                >= 0xF0 => 4,
                >= 0xE0 => 3,
                >= 0xC0 => 2,
                _ => 1
            };

            return back < length ? back : 0;
        }

        return 0;
    }

    private static bool StartsWith(byte[] buffer, params byte[] prefix) =>
        buffer.Length >= prefix.Length && buffer.AsSpan(0, prefix.Length).SequenceEqual(prefix);
}
