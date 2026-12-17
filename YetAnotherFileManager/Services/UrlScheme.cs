using System.Runtime.Versioning;
using Microsoft.Win32;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Registers <c>yafm://</c> with the shell, per user, so a link can open this file manager.
///     Windows writes the scheme under <c>Software\Classes</c>; Linux writes a desktop entry and
///     points <c>xdg-mime</c> at it. Nothing is installed machine-wide and the entry is removed
///     again when the user turns it off.
/// </summary>
internal static class UrlScheme
{
    private const string Scheme = "yafm";
    private const string MimeType = "x-scheme-handler/yafm";
    private const string DesktopName = "yafm-url.desktop";
    private const string KeyPath = $@"Software\Classes\{Scheme}";
    private const string CommandPath = $@"{KeyPath}\shell\open\command";

    /// <summary>
    ///     Where the shell's <c>yafm://</c> entry points. A leftover that names another copy is
    ///     reported as registered but not matching, so the settings page can say which one it is.
    /// </summary>
    public static SchemeStatusPayload Status()
    {
        // A disposable profile has no shell registration of its own; do not surface the real
        // account's registration (it would name the installed copy's path in screenshots).
        if (ProfileMode.IsIsolated)
            return new(false, false, null);

        if (OperatingSystem.IsLinux())
            return StatusLinux();

        if (!OperatingSystem.IsWindows())
            return new(false, false, null);

        return StatusOf(ReadWindowsExecutable());
    }

    [SupportedOSPlatform("windows")]
    private static string? ReadWindowsExecutable()
    {
        string? command = null;

        Try.Run(() => command = Registry.CurrentUser.OpenSubKey(CommandPath)?.GetValue(null) as string)
            .OnFailure(ex => Log.Debug(ex, "Could not read the yafm:// registration"));

        return RegistryCommand.Executable(command);
    }

    [SupportedOSPlatform("linux")]
    private static SchemeStatusPayload StatusLinux()
    {
        var desktop = LinuxAssociations.Query(MimeType);

        // Another application owning the scheme is not this app's registration at all; only one of
        // our own desktop entries (the dedicated one or the package's yafm.desktop) counts.
        if (desktop is not (DesktopName or "yafm.desktop"))
            return new(false, false, null);

        return StatusOf(LinuxAssociations.ExecutableOf(desktop));
    }

    private static SchemeStatusPayload StatusOf(string? executable)
    {
        var current = Environment.ProcessPath;

        var matches = executable is { Length: > 0 } && current is { Length: > 0 }
                                                                && Try.Run(() => string.Equals(
                                                                    Path.GetFullPath(executable),
                                                                    Path.GetFullPath(current),
                                                                    PathComparison.Comparison))
                                                                    .GetOrElse(_ => false);

        return new(executable is { Length: > 0 }, matches, executable);
    }

    /// <summary>True when the shell would open this build.</summary>
    public static bool IsRegistered() => Status().PathMatches;

    public static bool Register()
    {
        if (!ProfileMode.AllowsSystemIntegration(ProfileMode.IsIsolated))
            return false;

        if (OperatingSystem.IsLinux())
            return RegisterLinux();

        if (!OperatingSystem.IsWindows())
            return false;

        return RegisterWindows();
    }

    [SupportedOSPlatform("windows")]
    private static bool RegisterWindows()
    {
        var executable = Environment.ProcessPath;
        if (executable is null)
            return false;

        return Try.Run(() =>
        {
            using var root = Registry.CurrentUser.CreateSubKey(KeyPath);
            root.SetValue(null, "URL:YetAnotherFileManager");
            root.SetValue("URL Protocol", "");

            using var command = root.CreateSubKey(@"shell\open\command");
            command.SetValue(null, $"\"{executable}\" \"%1\"");

            return true;
        }).GetOrElse(_ => false);
    }

    [SupportedOSPlatform("linux")]
    private static bool RegisterLinux()
    {
        if (Environment.ProcessPath is not { Length: > 0 } executable)
            return false;

        return Try.Run(() =>
        {
            LinuxAssociations.WriteDesktop(DesktopName,
                $"""
                 [Desktop Entry]
                 Type=Application
                 Name=Yet Another File Manager (links)
                 Exec={LinuxAssociations.Executable(executable)} %u
                 Icon=yafm
                 Terminal=false
                 NoDisplay=true
                 MimeType={MimeType};
                 """);

            LinuxAssociations.SetDefault(DesktopName, MimeType);
            return true;
        }).GetOrElse(_ => false);
    }

    public static bool Unregister()
    {
        if (!ProfileMode.AllowsSystemIntegration(ProfileMode.IsIsolated))
            return false;

        if (OperatingSystem.IsLinux())
        {
            LinuxAssociations.ClearDefault(MimeType, DesktopName);
            LinuxAssociations.RemoveDesktop(DesktopName);
        }
        else if (OperatingSystem.IsWindows())
            UnregisterWindows();
        else
            return false;

        return !IsRegistered();
    }

    [SupportedOSPlatform("windows")]
    private static void UnregisterWindows() =>
        Try.Run(() => Registry.CurrentUser.DeleteSubKeyTree(KeyPath, false))
            .OnFailure(ex => Log.Warning(ex, "Could not remove the yafm:// registration"));
}
