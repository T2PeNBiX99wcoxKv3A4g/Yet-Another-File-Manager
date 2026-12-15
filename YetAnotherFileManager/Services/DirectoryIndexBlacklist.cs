using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>Glob rules for folders that must keep their YAFM database in the central store.</summary>
internal static class DirectoryIndexBlacklist
{
    /// <summary>
    ///     Git reads the folders under <c>.git</c> by name: a file in <c>refs</c>, <c>logs</c> or
    ///     <c>objects</c> is not inert, so nothing of ours may be written anywhere inside it.
    /// </summary>
    public static List<string> Defaults() => [.. AppSettings.Default.DirectoryIndexBlacklist ?? []];

    private sealed record Pattern(string Raw, string[] Literals);

    private static readonly object NullPatterns = new();
    private static readonly Lock Gate = new();
    private static object _compiledKey = NullPatterns;
    private static Pattern[] _compiled = [];

    public static bool Matches(string directory, IEnumerable<string>? patterns)
    {
        var compiled = Compiled(patterns);
        var comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        foreach (var pattern in compiled)
        {
            // Most folders cannot match most rules: a rule's fixed pieces have to be in the path
            // before the glob matcher (which expands variables and parses the rule each call) runs.
            var possible = true;

            foreach (var literal in pattern.Literals)
                if (!directory.Contains(literal, comparison))
                {
                    possible = false;
                    break;
                }

            if (possible && PathGlob.Covers(directory, pattern.Raw))
                return true;
        }

        return false;
    }

    private static Pattern[] Compiled(IEnumerable<string>? patterns)
    {
        var key = (object?)patterns ?? NullPatterns;

        lock (Gate)
        {
            if (ReferenceEquals(_compiledKey, key))
                return _compiled;

            _compiledKey = key;
            _compiled = (patterns ?? Defaults())
                .Where(pattern => !string.IsNullOrWhiteSpace(pattern))
                .Select(pattern => new Pattern(pattern, LiteralsOf(pattern)))
                .ToArray();
            return _compiled;
        }
    }

    /// <summary>The parts of a rule that have no wildcard and no variable to expand.</summary>
    private static string[] LiteralsOf(string pattern)
    {
        List<string> literals = [];

        foreach (var segment in pattern.Trim().Trim('"').Split(['\\', '/'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (segment.Contains('*') || segment.Contains('?') || segment.Contains('%')
                || segment.Contains('$') || segment.Contains('~'))
                continue;

            literals.Add(segment);
        }

        return [.. literals];
    }
}
