using System.Diagnostics;
using System.Globalization;
using System.Runtime.Versioning;
using System.Text.Json;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Reads shell commands in a separate process, so one misbehaving third-party handler can only
///     kill that helper. When the full read fails, the standard verbs are gathered in-process on an
///     STA thread; those never load third-party code. A read is kept for a while and an identical
///     read that is still running is shared, so the second right-click on a selection costs a lookup
///     instead of another helper process.
/// </summary>
internal static class ShellMenuClient
{
    /// <summary>
    ///     The paths one read is built from. A selection of one kind — one extension — has one menu
    ///     layout, so beyond this the first paths describe the menu for all of them; a mixed
    ///     selection is read whole, because cutting it would move the handlers' command ids.
    /// </summary>
    private const int MaxPaths = 128;

    /// <summary>Selections kept, so right-clicking around a folder cannot grow the cache forever.</summary>
    private const int MaxCachedSelections = 8;

    /// <summary>How long a read that reached the extensions is served again.</summary>
    private static readonly TimeSpan FullLifetime = TimeSpan.FromSeconds(60);

    /// <summary>
    ///     How long a reduced answer stays, so a handler that was busy once is asked again soon
    ///     instead of being hidden for a minute.
    /// </summary>
    private static readonly TimeSpan SafeLifetime = TimeSpan.FromSeconds(10);

    private static readonly TimeSpan ReadTimeout = TimeSpan.FromSeconds(2);
    private static readonly TimeSpan HelperTimeout = TimeSpan.FromSeconds(8);
    private static readonly TimeSpan SafeTimeout = TimeSpan.FromSeconds(3);

    /// <summary>Longer arguments than this do not fit a command line, so the helper reads a file.</summary>
    private const int MaxArgumentLength = 8_000;

    private static readonly string? RustHelper = OperatingSystem.IsWindows()
        ? Path.Combine(AppContext.BaseDirectory, "yafm-shellmenu.exe")
        : null;

    private static readonly Lock Gate = new();
    private static readonly List<Cached> Cache = [];

    /// <summary>Reads that are running, so an identical request joins one instead of starting one.</summary>
    private static readonly Dictionary<string, Task<ShellVerbsPayload>> Flights = new(StringComparer.Ordinal);

    /// <summary>Bumped by a command, which can change what the shell offers the next time.</summary>
    private static long _version;

    public static Task<ShellVerbsPayload> ReadAsync(IReadOnlyList<string> paths)
    {
        if (!OperatingSystem.IsWindows() || paths.Count == 0)
            return Task.FromResult(new ShellVerbsPayload([], true));

        var read = Selection(paths);
        var key = Key(paths.Count, read);

        lock (Gate)
        {
            if (Kept(key) is { } cached)
                return Task.FromResult(cached);

            if (Flights.TryGetValue(key, out var running))
                return running;

            // Registered before its work can finish: the work leaves the flight under this same gate,
            // and the gate is held until the flight is in the map.
            var flight = Task.Run(() => ReadCoreAsync(key, read, paths.Count, _version));
            Flights[key] = flight;
            return flight;
        }
    }

    /// <summary>Forgets every read; the shell's answer can change without a selection changing.</summary>
    public static void Invalidate()
    {
        Interlocked.Increment(ref _version);

        lock (Gate)
            Cache.Clear();
    }

    public static void Invoke(IReadOnlyList<string> paths, bool safe, string? verb, int offset)
    {
        if (!OperatingSystem.IsWindows() || paths.Count == 0)
            return;

        // The command can change the menu itself — a pin, a checked entry, an association — so what
        // was read before it is not what the next open should show.
        Invalidate();

        if (Environment.ProcessPath is not { Length: > 0 } executable)
            return;

        if (RustHelper is { } rust && File.Exists(rust))
        {
            var rustInfo = new ProcessStartInfo(rust)
            {
                UseShellExecute = false,
                CreateNoWindow = true
            };

            rustInfo.ArgumentList.Add("--invoke");
            rustInfo.ArgumentList.Add(offset.ToString(CultureInfo.InvariantCulture));
            rustInfo.ArgumentList.Add(verb ?? "");

            // The whole selection reaches the handler, not the paths one read was built from; a cut
            // read only ever covers paths of one extension, so its command ids hold here too. The
            // helper deletes the list file itself, since this process does not wait for it.
            var list = AddPaths(rustInfo, paths);

            Try.Run(() => Process.Start(rustInfo)?.Dispose())
                .OnFailure(ex =>
                {
                    Log.Warning(ex, "Could not start the native shell menu helper");

                    if (list is not null)
                        Try.Run(() => File.Delete(list));
                });

            return;
        }

        var startInfo = new ProcessStartInfo(executable)
        {
            UseShellExecute = false,
            CreateNoWindow = true,
            WorkingDirectory = AppContext.BaseDirectory
        };

        startInfo.ArgumentList.Add(Constants.ShellInvokeArgument);
        startInfo.ArgumentList.Add(safe ? "1" : "0");
        startInfo.ArgumentList.Add(offset.ToString(CultureInfo.InvariantCulture));
        startInfo.ArgumentList.Add(verb ?? "");

        // The app's own helper only reads arguments, so it gets what fits a command line.
        foreach (var path in Fitting(paths))
            startInfo.ArgumentList.Add(path);

        _ = Task.Run(async () =>
        {
            try
            {
                var status = await Process.RunAsync(startInfo);

                if (status.ExitCode != 0)
                    Log.Warning("The shell command helper exited with {Code}", status.ExitCode);
            }
            catch (Exception ex)
            {
                Log.Warning(ex, "Could not start the shell command helper");
            }
        });
    }

    /// <summary>
    ///     The paths one read is built from. Paths of one extension offer the same handlers, so a huge
    ///     selection of them is represented by its first paths and the payload says how many were left
    ///     out; a mixed selection is read whole, because its handlers — and their command ids — differ
    ///     per path and a cut would not describe the rest.
    /// </summary>
    private static IReadOnlyList<string> Selection(IReadOnlyList<string> paths)
    {
        if (paths.Count <= MaxPaths)
            return paths;

        var extension = Path.GetExtension(paths[0]);

        // An empty extension covers folders as well as files without one, and a folder's menu is not
        // a file's, so only a selection that names one extension is represented by its first paths.
        return extension.Length > 0
               && paths.All(path => string.Equals(Path.GetExtension(path), extension, StringComparison.OrdinalIgnoreCase))
            ? paths.Take(MaxPaths).ToArray()
            : paths;
    }

    private static string Key(int total, IReadOnlyList<string> paths) =>
        $"{total}\n{string.Join('\n', paths)}";

    /// <summary>The cached answer for the key, if this shell version still stands. Holds the gate.</summary>
    private static ShellVerbsPayload? Kept(string key)
    {
        var now = Environment.TickCount64;
        var version = Interlocked.Read(ref _version);

        Cache.RemoveAll(entry => entry.Version != version
                                 || now - entry.At > (long)Lifetime(entry.Payload).TotalMilliseconds);

        return Cache.FirstOrDefault(entry => entry.Key == key)?.Payload;
    }

    private static void Remember(string key, ShellVerbsPayload payload, long version)
    {
        lock (Gate)
        {
            Cache.RemoveAll(entry => entry.Key == key || entry.Version != version);
            Cache.Add(new Cached(key, payload, Environment.TickCount64, version));

            while (Cache.Count > MaxCachedSelections)
                Cache.RemoveAt(0);
        }
    }

    /// <summary>An answer that failed or skipped the extensions is worth less, so it is kept less.</summary>
    private static TimeSpan Lifetime(ShellVerbsPayload payload) =>
        payload.Safe || payload.Verbs.Count == 0 ? SafeLifetime : FullLifetime;

    private static async Task<ShellVerbsPayload> ReadCoreAsync(string key, IReadOnlyList<string> paths, int total,
        long version)
    {
        if (!OperatingSystem.IsWindows())
            return new ShellVerbsPayload([], true);

        try
        {
            ShellVerbsPayload payload;

            if (await ReadFullAsync(paths) is { } full)
                payload = new ShellVerbsPayload(full, false, paths.Count, total);
            else
                payload = new ShellVerbsPayload(await ReadSafeAsync(paths), true, paths.Count, total);

            // A command that ran while this read was going can have changed the answer, so a read
            // an invocation overtook is returned to its caller but never kept.
            if (Interlocked.Read(ref _version) == version)
                Remember(key, payload, version);

            return payload;
        }
        finally
        {
            lock (Gate)
                Flights.Remove(key);
        }
    }

    [SupportedOSPlatform("windows")]
    private static async Task<List<ShellVerb>> ReadSafeAsync(IReadOnlyList<string> paths)
    {
        // The standard verbs do not depend on how many paths were selected, so this fallback reads a
        // bounded handful however large the selection is.
        var sample = paths.Take(MaxPaths).ToArray();

        try
        {
            var work = StaThread.RunAsync(() => ShellMenu.Read(sample, true));

            // The fallback answers at its own deadline: a shell that hangs may cost the menu its
            // extensions, never its answer. An overrun is left to the pool's own deadline.
            return await work.WaitAsync(SafeTimeout);
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not read the standard shell verbs");
            return [];
        }
    }

    [SupportedOSPlatform("windows")]
    private static async Task<List<ShellVerb>?> ReadFullAsync(IReadOnlyList<string> paths)
    {
        if (RustHelper is { } rust && File.Exists(rust))
        {
            var native = await ReadWithRustAsync(rust, paths);
            if (native is not null)
                return native;
        }

        if (Environment.ProcessPath is not { Length: > 0 } executable)
            return null;

        var output = Path.Combine(Path.GetTempPath(), $"yafm-verbs-{Guid.NewGuid():N}.json");

        try
        {
            var startInfo = new ProcessStartInfo(executable)
            {
                UseShellExecute = false,
                CreateNoWindow = true,
                WorkingDirectory = AppContext.BaseDirectory
            };

            startInfo.ArgumentList.Add(Constants.ShellVerbsArgument);
            startInfo.ArgumentList.Add(output);

            foreach (var path in Fitting(paths))
                startInfo.ArgumentList.Add(path);

            using var process = Try.Run(() => Process.Start(startInfo)).GetOrNull();
            if (process is null)
                return null;

            using var cancellation = new CancellationTokenSource(ReadTimeout);

            try
            {
                var status = await process.WaitForExitStatusAsync(cancellation.Token);

                if (status.ExitCode != 0 || !File.Exists(output))
                    return null;
            }
            catch (OperationCanceledException)
            {
                Try.Run(() => process.Kill(true));
                return null;
            }

            var json = await File.ReadAllTextAsync(output);
            return JsonSerializer.Deserialize(json, AppJsonContext.Default.ListShellVerb);
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not read the shell context menu in the helper");
            return null;
        }
        finally
        {
            Try.Run(() => File.Delete(output));
        }
    }

    /// <summary>Runs the native COM helper, which does not block managed shell extensions.</summary>
    [SupportedOSPlatform("windows")]
    private static async Task<List<ShellVerb>?> ReadWithRustAsync(string helper, IReadOnlyList<string> paths)
    {
        var output = Path.Combine(Path.GetTempPath(), $"yafm-verbs-{Guid.NewGuid():N}.json");
        string? list = null;

        try
        {
            var startInfo = new ProcessStartInfo(helper)
            {
                UseShellExecute = false,
                CreateNoWindow = true
            };

            startInfo.ArgumentList.Add("--read");
            startInfo.ArgumentList.Add(output);
            list = AddPaths(startInfo, paths);

            using var process = Try.Run(() => Process.Start(startInfo)).GetOrNull();
            if (process is null)
                return null;

            // The helper builds the menu twice so a cold read cannot leave entries out, and a
            // handler may start a packaged COM server on the first build.
            using var cancellation = new CancellationTokenSource(HelperTimeout);

            try
            {
                await process.WaitForExitAsync(cancellation.Token);
            }
            catch (OperationCanceledException)
            {
                // The wait ends here and the helper is killed, so a handler that hangs cannot keep
                // reading behind a menu the user has already closed.
                Try.Run(() => process.Kill(true));
                return null;
            }

            if (process.ExitCode != 0 || !File.Exists(output))
                return null;

            var json = await File.ReadAllTextAsync(output);
            return JsonSerializer.Deserialize(json, AppJsonContext.Default.ListShellVerb);
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not read the shell context menu in the native helper");
            return null;
        }
        finally
        {
            Try.Run(() => File.Delete(output));

            if (list is not null)
                Try.Run(() => File.Delete(list));
        }
    }

    /// <summary>
    ///     Adds the selection to the helper's command line, or hands it over in a file when it would
    ///     not fit one: a large selection is far more than <c>CreateProcess</c> accepts. Returns the
    ///     file, which the helper deletes once it has read it.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static string? AddPaths(ProcessStartInfo info, IReadOnlyList<string> paths)
    {
        if (paths.Count <= MaxPaths && paths.Sum(path => path.Length + 1) <= MaxArgumentLength)
        {
            foreach (var path in paths)
                info.ArgumentList.Add(path);

            return null;
        }

        var list = Path.Combine(Path.GetTempPath(), $"yafm-paths-{Guid.NewGuid():N}.txt");

        try
        {
            File.WriteAllText(list, string.Join('\n', paths));

            info.ArgumentList.Add("--paths-from");
            info.ArgumentList.Add(list);
            return list;
        }
        catch (Exception ex)
        {
            // A list that cannot be written still leaves the paths one command line can carry.
            Log.Debug(ex, "Could not write the shell menu's path list");
        }

        foreach (var path in Fitting(paths))
            info.ArgumentList.Add(path);

        return null;
    }

    /// <summary>
    ///     The paths a plain command line can carry. The app's own helper reads arguments only, so a
    ///     selection that would not fit is represented by the paths that do.
    /// </summary>
    private static List<string> Fitting(IReadOnlyList<string> paths)
    {
        var result = new List<string>();
        var length = 0;

        foreach (var path in paths)
        {
            if ((length += path.Length + 1) > MaxArgumentLength)
                break;

            result.Add(path);
        }

        return result;
    }

    /// <summary>An answer, when it was read, and the shell version it answers for.</summary>
    private sealed record Cached(string Key, ShellVerbsPayload Payload, long At, long Version);
}
