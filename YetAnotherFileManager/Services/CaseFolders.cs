using System.ComponentModel;
using System.Runtime.Versioning;
using System.Diagnostics;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Reads and changes the NTFS case-sensitivity flag of folders. Windows only turns it on for an
///     empty folder, so converting a folder that has contents moves them through an empty folder
///     that is marked first and then takes the original name.
/// </summary>
internal static class CaseFolders
{
    [SupportedOSPlatformGuard("windows")]
    public static bool Supported => OperatingSystem.IsWindows();

    public static bool Query(string path) =>
        Supported && Directory.Exists(path) && CaseSensitivity.Get(path);

    /// <summary>Marks a folder that was just created; the caller already checked it is empty.</summary>
    public static async Task MarkNewAsync(string path)
    {
        if (!Supported)
            return;

        if (!await MarkAsync(path, true))
            Log.Warning("Could not make {Path} case-sensitive", path);
    }

    /// <summary>
    ///     Turns the flag on or off, asking for administrator rights through the app's own one-off
    ///     helper when Windows refuses the direct call.
    /// </summary>
    public static async Task<bool> MarkAsync(string path, bool enabled)
    {
        if (!Supported)
            return false;

        try
        {
            CaseSensitivity.Set(path, enabled);
            return true;
        }
        catch (IOException)
        {
            return await ElevateAsync(path, enabled);
        }
    }

    [SupportedOSPlatform("windows")]
    private static async Task<bool> ElevateAsync(string path, bool enabled)
    {
        if (Environment.ProcessPath is not { Length: > 0 } executable)
            return false;

        try
        {
            var start = new ProcessStartInfo(executable)
            {
                UseShellExecute = true,
                Verb = "runas",
                CreateNoWindow = true
            };

            start.ArgumentList.Add(Constants.CaseSensitiveArgument);
            start.ArgumentList.Add(path);
            start.ArgumentList.Add(enabled ? "1" : "0");

            // Only the shell can raise the consent prompt, and the .NET 11 Process.Run helper
            // refuses UseShellExecute outright, so the helper is started and waited on here. The
            // shell may also answer with no process at all, for instance when it forwards the verb.
            using var helper = Process.Start(start);

            if (helper is null)
                return false;

            // The consent prompt can stay open for as long as the user takes; waiting on the
            // process must not hold a request thread while it does.
            using var timeout = new CancellationTokenSource(TimeSpan.FromMinutes(2));

            try
            {
                await helper.WaitForExitAsync(timeout.Token);
            }
            catch (OperationCanceledException)
            {
                Try.Run(helper.Kill);
                return false;
            }

            // The helper exits with 0 once the flag is set; the shell prompt is the only UI.
            return helper.ExitCode == 0;
        }
        catch (Exception ex) when (ex is Win32Exception or InvalidOperationException)
        {
            // The user dismissed the consent prompt, or the shell could not start the helper.
            Log.Information(ex, "The case-sensitivity helper did not run");
            return false;
        }
    }

    public static async Task<CaseSensitivePayload> SetAsync(string path, bool enabled)
    {
        if (!Supported)
            return new(false, false, Localization.Get("case_sensitive_folders_are_a_windows_feature"));

        if (!Directory.Exists(path))
            return new(false, false, Localization.Get("the_folder_is_no_longer_there"));

        try
        {
            var info = new DirectoryInfo(path);
            if (info.LinkTarget is not null)
                return new(false, enabled, Localization.Get("a_link_cannot_be_converted_this_way"));

            if (enabled && !CaseSensitivity.IsEmpty(path))
                await ConvertAsync(path);
            else if (!await MarkAsync(path, enabled))
                return new(false, Query(path),
                    Localization.Get("administrator_rights_are_required_to_change_this_folder"));

            return new(true, enabled);
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not change the case sensitivity of {Path}", path);
            return new(false, Query(path), ex.Message);
        }
    }

    /// <summary>
    ///     Moves every child into an empty sibling that is already case-sensitive, then swaps the
    ///     two names. Same-volume directory moves only rewrite the directory entry, so this stays
    ///     fast even for large folders.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static async Task ConvertAsync(string path)
    {
        var full = Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar);
        var parent = Path.GetDirectoryName(full) ?? throw new IOException("The folder has no parent.");
        var temp = Path.Combine(parent, $".yafm-case-{Guid.NewGuid():N}");

        Directory.CreateDirectory(temp);

        if (!await MarkAsync(temp, true))
        {
            Directory.Delete(temp);
            throw new IOException(Localization.Get("administrator_rights_are_required_to_change_this_folder"));
        }

        var moved = new List<string>();

        try
        {
            foreach (var entry in Directory.EnumerateFileSystemEntries(full))
            {
                var destination = Path.Combine(temp, Path.GetFileName(entry));
                Directory.Move(entry, destination);
                moved.Add(entry);
            }

            Directory.Delete(full);
            Directory.Move(temp, full);
        }
        catch
        {
            // Put everything back, so the folder is exactly as it was before the attempt.
            Directory.CreateDirectory(full);

            foreach (var original in moved)
            {
                var current = Path.Combine(temp, Path.GetFileName(original));

                if (Directory.Exists(original) || File.Exists(original))
                    continue;

                if (File.Exists(current))
                    Try.Run(() => File.Move(current, original));
                else if (Directory.Exists(current))
                    Try.Run(() => Directory.Move(current, original));
            }

            Try.Run(() => Directory.Delete(temp, false));
            throw;
        }
    }
}