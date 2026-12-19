using System.Runtime.InteropServices;
using System.Runtime.Versioning;

namespace YetAnotherFileManager.Interop;

/// <summary>
///     Rounds a borderless window the way Windows 11 rounds its own windows. The interface draws the
///     matching radius and its 1px border, and the system clips the window to the same shape so the
///     corners are not filled in with the window's background.
/// </summary>
[SupportedOSPlatform("windows")]
internal static partial class WindowCorners
{
    /// <summary><c>DWMWA_WINDOW_CORNER_PREFERENCE</c>; the window has no frame to ask for it.</summary>
    private const int CornerPreference = 33;

    /// <summary><c>DWMWA_BORDER_COLOR</c>; Windows 11 draws its own border around rounded windows.</summary>
    private const int BorderColor = 34;

    /// <summary><c>DWMWCP_ROUND</c>.</summary>
    private const int RoundPreference = 2;

    /// <summary><c>DWMWA_COLOR_NONE</c> hides the system border when the interface draws its own.</summary>
    private const int ColorNone = unchecked((int)0xFFFFFFFE);

    public static void Round(IntPtr handle)
    {
        // The attribute only exists from Windows 11; older systems keep the square window and the
        // interface's own border.
        if (handle == IntPtr.Zero || !OperatingSystem.IsWindowsVersionAtLeast(10, 0, 22000))
            return;

        var preference = RoundPreference;
        _ = DwmSetWindowAttribute(handle, CornerPreference, ref preference, sizeof(int));
    }

    /// <summary>Hides the system-drawn border around a rounded window.</summary>
    public static void HideBorder(IntPtr handle)
    {
        if (handle == IntPtr.Zero || !OperatingSystem.IsWindowsVersionAtLeast(10, 0, 22000))
            return;

        var color = ColorNone;
        _ = DwmSetWindowAttribute(handle, BorderColor, ref color, sizeof(int));
    }

    [LibraryImport("dwmapi.dll")]
    private static partial int DwmSetWindowAttribute(IntPtr window, int attribute, ref int value, int size);
}
