using System.Diagnostics;
using System.Runtime;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Reports and trims the memory this process uses. The webview has its own process, so the
///     numbers here are the file manager itself.
/// </summary>
internal static partial class AppMemory
{
    /// <summary>
    ///     The lenient heap level worth collecting when no setting says otherwise: 1 GiB, matching
    ///     the default threshold of the opt-in periodic trim.
    /// </summary>
    private const long Bloated = 1024 * 1024 * 1024;

    /// <summary>How many checks in a row must see a bloated heap before it is given back.</summary>
    private const int BloatedSamples = 3;

    private static int _bloated;

    private static readonly Lock TrimGate = new();
    private static CancellationTokenSource? _pendingTrim;

    /// <summary>The collection a background or explicit trim performs, kept pure so tests can pin it.</summary>
    internal readonly record struct TrimPlan(
        GCCollectionMode Mode,
        bool Blocking,
        bool Compacting,
        bool WaitForFinalizers,
        bool CompactLargeObjectHeap);

    internal static TrimPlan PlanFor(bool explicitTrim) => explicitTrim
        ? new(GCCollectionMode.Aggressive, true, true, true, true)
        : new(GCCollectionMode.Optimized, false, false, false, false);

    /// <summary>Periodic auto-trim only runs while opted in and the window is idle.</summary>
    internal static bool ShouldAutoTrim(bool autoTrimEnabled, bool active) => autoTrimEnabled && !active;

    /// <summary>Schedules one background trim per inactive episode, cancelled on return.</summary>
    private static void OnActivityChanged(bool active)
    {
        CancellationTokenSource? previous;

        lock (TrimGate)
        {
            previous = _pendingTrim;
            _pendingTrim = null;
        }

        previous?.Cancel();

        if (active || !SettingsService.Instance.Current.ReducesUsageInBackground)
            return;

        var current = new CancellationTokenSource();

        lock (TrimGate)
            _pendingTrim = current;

        _ = Task.Run(async () =>
        {
            try
            {
                await Task.Delay(TimeSpan.FromSeconds(10), current.Token).ConfigureAwait(false);

                if (!AppActivity.Instance.IsActive || !SettingsService.Instance.Current.ReducesUsageInBackground)
                    return;

                // The window is out of view: give pages back with a non-blocking collection instead of
                // the aggressive compacting trim the explicit memory action uses.
                TrimBackground();
            }
            catch (OperationCanceledException)
            {
                // The window came back before the delay ended.
            }
            finally
            {
                lock (TrimGate)
                {
                    if (ReferenceEquals(_pendingTrim, current))
                        _pendingTrim = null;
                }

                current.Dispose();
            }
        });
    }

    public static MemoryPayload Report()
    {
        using var process = Process.GetCurrentProcess();
        process.Refresh();

        // TotalAvailableMemoryBytes is the memory the runtime considers usable. On Linux the
        // runtime can be boxed in by a cgroup or a heap hard limit, which turns the share below
        // into a meaningless 200%; the machine's own MemTotal is what the percentage means.
        var available = OperatingSystem.IsLinux()
            ? PhysicalMemory()
            : GC.GetGCMemoryInfo().TotalAvailableMemoryBytes;

        // The heap can be larger than the private pages on Linux, and the share would then pass
        // 100% and read as an error.
        var managed = GC.GetTotalMemory(false);
        var committed = Math.Max(PrivateBytes(process), managed);

        return new(managed, committed, process.WorkingSet64, available);
    }

    /// <summary>
    ///     The private pages the process actually holds. Windows commits them. Linux answers
    ///     <c>PrivateMemorySize64</c> with VmData, the address space the runtime reserves and never
    ///     touches, which reads as 250% of the machine; <c>smaps_rollup</c> has the backed pages,
    ///     and the resident size is the fallback when that file cannot be read.
    /// </summary>
    private static long PrivateBytes(Process process)
    {
        if (!OperatingSystem.IsLinux()) return process.PrivateMemorySize64;

        return LinuxPrivateBytes(process);
    }

    [SupportedOSPlatform("linux")]
    private static long LinuxPrivateBytes(Process process)
    {
        var bytes = ProcKilobytes("/proc/self/smaps_rollup", "Private_") * 1024;
        return bytes > 0 ? bytes : process.WorkingSet64;
    }

    /// <summary>The machine's RAM, in bytes, from <c>/proc/meminfo</c>; 0 when it cannot be read.</summary>
    [SupportedOSPlatform("linux")]
    private static long PhysicalMemory() => ProcKilobytes("/proc/meminfo", "MemTotal:") * 1024;

    /// <summary>
    ///     Sums the kilobytes of every line in a proc file that starts with <paramref name="prefix"/>,
    ///     0 when the file is missing, which a container image can do.
    /// </summary>
    [SupportedOSPlatform("linux")]
    private static long ProcKilobytes(string path, string prefix)
    {
        try
        {
            var total = 0L;

            foreach (var line in File.ReadLines(path))
                if (line.StartsWith(prefix, StringComparison.Ordinal)
                    && long.TryParse(new string([.. line.Where(char.IsAsciiDigit)]), out var kilobytes))
                    total += kilobytes;

            return total;
        }
        catch (IOException)
        {
            return 0;
        }
    }

    /// <summary>
    ///     Watches the heap from the background. Thumbnails, folder walks and listings all leave
    ///     garbage behind, and the runtime is happy to hoard it while the machine has free memory.
    ///     The interval and the threshold are read on every pass, so the settings page applies them
    ///     without a restart.
    /// </summary>
    public static void Start()
    {
        AppActivity.Instance.Changed += OnActivityChanged;

        _ = Task.Run(async () =>
        {
            using var timer = new PeriodicTimer(TimeSpan.FromSeconds(1));
            var waited = 0;

            while (await timer.WaitForNextTickAsync())
            {
                var settings = SettingsService.Instance.Current;

                // Periodic auto-trim is opt-in and only runs while the window is idle (minimized,
                // covered or hidden); a visible, active window is never paused for a collection.
                if (!ShouldAutoTrim(settings.AutoTrimMemory, AppActivity.Instance.IsActive))
                {
                    _bloated = 0;
                    waited = 0;
                    continue;
                }

                if (++waited < settings.TrimIntervalSeconds)
                    continue;

                waited = 0;
                Try.Run(() => TrimIfBloated(settings.TrimThresholdMb * 1024L * 1024L))
                    .OnFailure(ex => Log.Debug(ex, "The background collection failed"));
            }
        });
    }

    /// <summary>
    ///     Gives the heap back once it has grown past its budget. Runs on a background thread, so
    ///     the short pause is never the interface's.
    /// </summary>
    public static void TrimIfBloated(long threshold = Bloated)
    {
        if (GC.GetTotalMemory(false) < threshold)
        {
            _bloated = 0;
            return;
        }

        // One listing can hold a large folder above the budget for a moment; only a heap that stays
        // there is worth collecting, or the timer would pause the app every quarter minute.
        if (++_bloated < BloatedSamples)
            return;

        _bloated = 0;

        TrimBackground();
    }

    /// <summary>
    ///     A non-blocking, non-compacting collection for background trims. Compaction and waiting on
    ///     finalizers are left to the explicit trim the user asks for.
    /// </summary>
    private static void TrimBackground() => Collect(PlanFor(explicitTrim: false));

    /// <summary>
    ///     Collects everything (including the large object heap) and hands the pages back to the
    ///     system. Thumbnails and size walks leave short-lived buffers that are not worth keeping.
    /// </summary>
    public static MemoryPayload Trim()
    {
        Collect(PlanFor(explicitTrim: true));
        return Report();
    }

    private static void Collect(TrimPlan plan)
    {
        if (plan.CompactLargeObjectHeap)
            GCSettings.LargeObjectHeapCompactionMode = GCLargeObjectHeapCompactionMode.CompactOnce;

        GC.Collect(GC.MaxGeneration, plan.Mode, plan.Blocking, plan.Compacting);

        if (plan.WaitForFinalizers)
        {
            GC.WaitForPendingFinalizers();
            GC.Collect(GC.MaxGeneration, plan.Mode, plan.Blocking, plan.Compacting);
        }

        ReleasePages();
    }

    /// <summary>
    ///     Asks Windows to drop the pages it does not need. They stay owned by the process and are
    ///     faulted back on demand, so this is a cosmetic trim of the working set, not a free.
    /// </summary>
    private static void ReleasePages()
    {
        if (!OperatingSystem.IsWindows())
            return;

        ReleaseWindowsPages();
    }

    [SupportedOSPlatform("windows")]
    private static void ReleaseWindowsPages()
    {
        using var process = Process.GetCurrentProcess();
        SetProcessWorkingSetSize(process.Handle, -1, -1);
    }

    [SupportedOSPlatform("windows")]
    [LibraryImport("kernel32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool SetProcessWorkingSetSize(IntPtr process, nint minimum, nint maximum);
}