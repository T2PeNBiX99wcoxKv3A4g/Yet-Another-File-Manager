namespace YetAnotherFileManager.Services;

/// <summary>
///     On Windows a file or folder is hidden by its attributes; dotfiles are ordinary entries there.
///     This optional setting treats names starting with a dot as hidden, matching Unix, where the
///     platform already treats dot-names that way. Linux always ignores the Windows-only setting.
/// </summary>
internal static class DotfileRules
{
    /// <summary>Whether the shared Windows/dotfile option is switched on.</summary>
    public static bool SettingEnabled => SettingsService.Instance.Current.HideDotfiles == true;

    /// <summary>Whether this platform and the user's saved setting ask for dotfiles to be hidden.</summary>
    public static bool TreatedAsHidden =>
        OperatingSystem.IsLinux() || OperatingSystem.IsWindows() && SettingEnabled;

    /// <summary>True when the name is a dotfile and the given dotfile-hiding switch is on.</summary>
    public static bool IsHidden(string? name, bool enabled) =>
        enabled && name is { Length: > 0 } && name[0] == '.';
}
