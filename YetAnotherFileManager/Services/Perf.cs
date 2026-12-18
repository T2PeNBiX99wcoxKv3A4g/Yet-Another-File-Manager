using System.Diagnostics;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Low-overhead timing switches for the listing path. Disabled unless the process is started with
///     <c>YAFM_PERF=1</c>, so a normal release run pays only a branch and no log formatting or
///     timestamp allocations.
/// </summary>
internal static class Perf
{
    public static readonly bool Enabled =
        string.Equals(Environment.GetEnvironmentVariable("YAFM_PERF"), "1", StringComparison.Ordinal);

    public static long Now() => Enabled ? Stopwatch.GetTimestamp() : 0;

    public static double Ms(long started) =>
        Enabled && started != 0 ? Stopwatch.GetElapsedTime(started).TotalMilliseconds : 0;
}
