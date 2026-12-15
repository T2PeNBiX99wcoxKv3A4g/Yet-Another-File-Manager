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

    private sealed record Pattern(string Raw, string[] Literals, bool Prefilter);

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

        var prefilters = false;
        foreach (var pattern in compiled)
            if (pattern.Prefilter)
            {
                prefilters = true;
                break;
            }

        // PathGlob normalizes the target before matching; expanding and resolving it once is what
        // lets the literal checks below stay equivalent to the exact matcher for relative paths too.
        var normalized = prefilters ? PathGlob.Normalize(directory) : null;

        if (normalized is { Length: 0 })
            return false;

        var comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        foreach (var pattern in compiled)
        {
            // Most folders cannot match most rules: for a safe rule, its fixed segments have to be
            // in the normalized path before the glob matcher (which parses the rule on each call)
            // runs. Rules whose fixed prefix or normalization could match an ancestor skip this.
            if (pattern.Prefilter)
            {
                var possible = true;

                foreach (var literal in pattern.Literals)
                    if (!normalized!.Contains(literal, comparison))
                    {
                        possible = false;
                        break;
                    }

                if (possible && PathGlob.Covers(directory, pattern.Raw))
                    return true;
            }
            else if (PathGlob.Covers(directory, pattern.Raw))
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
        var trimmed = raw.Trim().Trim('"');

        if (!CanPrefilter(trimmed))
            return new Pattern(raw, [], false);

        List<string> literals = [];

        foreach (var segment in trimmed.Split(['\\', '/'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (segment is "." or "..")
                return new Pattern(raw, [], false);

            if (segment.Contains('*') || segment.Contains('?'))
                continue;

            literals.Add(segment);
        }

        return new Pattern(raw, [.. literals], true);
    }

    /// <summary>
    ///     Whether the rule takes the simple path in <see cref="PathGlob.Covers" />: a leading
    ///     wildcard means there is no literal base (so no ancestor rule), and excluding expansion
    ///     and normalization means the fixed segments are exactly the ones the matcher compares.
    /// </summary>
    private static bool CanPrefilter(string trimmed) =>
        trimmed.Length > 0
        && (trimmed[0] == '*' || trimmed[0] == '?')
        && trimmed.IndexOfAny(['%', '$', '~']) < 0;
}
