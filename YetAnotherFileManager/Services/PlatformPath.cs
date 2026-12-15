namespace YetAnotherFileManager.Services;

/// <summary>
///     How this platform compares paths. Windows ignores case in file names; Linux does not, so a
///     set or dictionary keyed by path must not fold two different Linux paths into one entry.
/// </summary>
internal static class PlatformPath
{
    public static StringComparison Comparison => ComparisonFor(OperatingSystem.IsWindows());

    public static StringComparer Comparer => ComparerFor(OperatingSystem.IsWindows());

    internal static StringComparison ComparisonFor(bool windows) =>
        windows ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;

    internal static StringComparer ComparerFor(bool windows) =>
        windows ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal;

    internal static bool Same(string? first, string? second, bool windows) =>
        string.Equals(first, second, ComparisonFor(windows));

    public static bool Same(string? first, string? second) => Same(first, second, OperatingSystem.IsWindows());
}
