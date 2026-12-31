using System.Text.RegularExpressions;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>Glob rules for folders that must keep their YAFM database in the central store.</summary>
internal static partial class DirectoryIndexBlacklist
{
    /// <summary>
    ///     Git reads the folders under <c>.git</c> by name: a file in <c>refs</c>, <c>logs</c> or
    ///     <c>objects</c> is not inert, so nothing of ours may be written anywhere inside it.
    /// </summary>
    public static List<string> Defaults() => [.. AppSettings.Default.DirectoryIndexBlacklist ?? []];

    private sealed record Pattern(string Raw, string[] Segments, string[] Literals);

    private static readonly object NullPatterns = new();
    private static readonly object Uninitialized = new();
    private static readonly Lock Gate = new();
    private static object _compiledKey = Uninitialized;
    private static string[] _compiledSnapshot = [];
    private static Pattern[] _compiled = [];

    public static bool Matches(string directory, IEnumerable<string>? patterns)
    {
        var compiled = Compiled(patterns);

        if (compiled.Length == 0)
            return false;

        var normalized = PathGlob.Normalize(directory);
        if (normalized.Length == 0)
            return false;

        var comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;
        var target = normalized.Split(Path.DirectorySeparatorChar, StringSplitOptions.RemoveEmptyEntries);

        foreach (var pattern in compiled)
        {
            var possible = true;

            foreach (var literal in pattern.Literals)
                if (!normalized.Contains(literal, comparison))
                {
                    possible = false;
                    break;
                }

            if (possible && MatchSegments(target, 0, pattern.Segments, 0, comparison))
                return true;
        }

        return false;
    }

    private static Pattern[] Compiled(IEnumerable<string>? patterns)
    {
        lock (Gate)
        {
            if (patterns is null)
            {
                if (ReferenceEquals(_compiledKey, NullPatterns))
                    return _compiled;

                _compiledKey = NullPatterns;
                _compiledSnapshot = [];
                _compiled = Compile(Defaults());
                return _compiled;
            }

            if (ReferenceEquals(_compiledKey, patterns) && SnapshotMatches(patterns, _compiledSnapshot))
                return _compiled;

            List<string> snapshot = [];
            List<Pattern> compiled = [];

            foreach (var pattern in patterns)
            {
                if (string.IsNullOrWhiteSpace(pattern))
                    continue;

                snapshot.Add(pattern);
                compiled.Add(CompilePattern(pattern));
            }

            _compiledKey = patterns;
            _compiledSnapshot = [.. snapshot];
            _compiled = [.. compiled];
            return _compiled;
        }
    }

    private static Pattern[] Compile(IEnumerable<string> patterns) =>
        [.. patterns.Where(pattern => !string.IsNullOrWhiteSpace(pattern)).Select(CompilePattern)];

    /// <summary>
    ///     The compiled rules only stay valid while the list still holds the same strings; a caller
    ///     editing its settings list in place changes the contents without changing the reference.
    /// </summary>
    private static bool SnapshotMatches(IEnumerable<string> patterns, string[] snapshot)
    {
        var index = 0;

        foreach (var pattern in patterns)
        {
            if (string.IsNullOrWhiteSpace(pattern))
                continue;

            if (index >= snapshot.Length || !string.Equals(snapshot[index], pattern, StringComparison.Ordinal))
                return false;

            index++;
        }

        return index == snapshot.Length;
    }

    private static Pattern CompilePattern(string raw)
    {
        var normalized = NormalizeRule(raw);

        if (normalized.Length == 0)
            return new Pattern(raw, [], []);

        var segments = normalized.Split(Path.DirectorySeparatorChar, StringSplitOptions.RemoveEmptyEntries);
        List<string> literals = [];

        foreach (var segment in segments)
            if (!segment.Contains('*') && !segment.Contains('?'))
                literals.Add(segment);

        return new Pattern(raw, segments, [.. literals]);
    }

    /// <summary>
    ///     Normalizes the literal part of a rule and keeps wildcard segments for the path matcher.
    ///     The rule must match the folder itself, not an ancestor that happens to contain its base.
    /// </summary>
    private static string NormalizeRule(string raw)
    {
        var value = Expand(raw.Trim().Trim('"'));
        if (value.Length == 0)
            return "";

        var separator = Path.DirectorySeparatorChar;

        if (OperatingSystem.IsWindows())
            value = value.Replace(Path.AltDirectorySeparatorChar, separator);

        var wildcard = value.IndexOfAny(['*', '?']);
        if (wildcard < 0)
            return PathGlob.Normalize(value);

        var prefix = value[..wildcard];
        var remainder = value[wildcard..];

        if (prefix.Length == 0)
            return remainder.StartsWith("**", StringComparison.Ordinal)
                ? remainder
                : $"**{separator}{remainder}";

        var endsWithSeparator = prefix.EndsWith(separator);
        var normalized = PathGlob.Normalize(prefix);
        if (normalized.Length == 0)
            return "";

        if (endsWithSeparator && !normalized.EndsWith(separator))
            normalized += separator;

        return normalized + remainder;
    }

    private static bool MatchSegments(string[] target, int targetIndex, string[] pattern, int patternIndex,
        StringComparison comparison)
    {
        while (patternIndex < pattern.Length)
        {
            if (pattern[patternIndex] == "**")
            {
                while (patternIndex + 1 < pattern.Length && pattern[patternIndex + 1] == "**")
                    patternIndex++;

                if (patternIndex + 1 == pattern.Length)
                    return true;

                for (var skip = targetIndex; skip <= target.Length; skip++)
                    if (MatchSegments(target, skip, pattern, patternIndex + 1, comparison))
                        return true;

                return false;
            }

            if (targetIndex >= target.Length || !MatchSegment(target[targetIndex], pattern[patternIndex], comparison))
                return false;

            targetIndex++;
            patternIndex++;
        }

        return targetIndex == target.Length;
    }

    private static bool MatchSegment(string value, string pattern, StringComparison comparison)
    {
        var valueIndex = 0;
        var patternIndex = 0;
        var star = -1;
        var resume = 0;

        while (valueIndex < value.Length)
        {
            if (patternIndex < pattern.Length
                && (pattern[patternIndex] == '?' || value[valueIndex].Equals(pattern[patternIndex], comparison)))
            {
                valueIndex++;
                patternIndex++;
            }
            else if (patternIndex < pattern.Length && pattern[patternIndex] == '*')
            {
                star = patternIndex++;
                resume = valueIndex;
            }
            else if (star >= 0)
            {
                patternIndex = star + 1;
                valueIndex = ++resume;
            }
            else
            {
                return false;
            }
        }

        while (patternIndex < pattern.Length && pattern[patternIndex] == '*')
            patternIndex++;

        return patternIndex == pattern.Length;
    }

    private static string Expand(string path)
    {
        var value = Environment.ExpandEnvironmentVariables(path);

        if (value == "~" || value.StartsWith("~/", StringComparison.Ordinal)
                         || value.StartsWith("~\\", StringComparison.Ordinal))
        {
            var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            value = home + value[1..];
        }

        return EnvironmentVariable().Replace(value,
            match => Environment.GetEnvironmentVariable(match.Groups[1].Value) ?? match.Value);
    }

    [GeneratedRegex(@"\$\{?([A-Za-z_][A-Za-z0-9_]*)\}?")]
    private static partial Regex EnvironmentVariable();
}
