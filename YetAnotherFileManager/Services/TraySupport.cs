using PhotinoNetUtils.Platform;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Whether a platform can show a notification-area tray icon at all. A tray that is supported
///     can still fail to start; <see cref="WindowManager.TrayAvailable" /> carries that real answer.
/// </summary>
internal static class TraySupport
{
    /// <summary>Windows always has a tray; Linux needs an AppIndicator library loaded.</summary>
    internal static bool IsCapable(bool windows, bool linux, string? appIndicatorLibrary) =>
        windows || linux && appIndicatorLibrary is not null;

    public static bool IsCapableNow() =>
        OperatingSystem.IsWindows() ||
        OperatingSystem.IsLinux() && LinuxDiagnostics.AppIndicatorLibrary is not null;
}
