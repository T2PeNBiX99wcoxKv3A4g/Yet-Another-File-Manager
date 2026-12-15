namespace YetAnotherFileManager.Services;

/// <summary>
///     Decides which machine-wide actions an isolated profile (<c>YAFM_PROFILE_DIR</c>) may take.
///     A disposable run may write its own settings, caches and temporary files, but never the real
///     user's shell registrations, listeners, hotkey, startup entry or tray.
/// </summary>
internal static class ProfileMode
{
    /// <summary>True when this process was started with a disposable profile directory.</summary>
    public static bool IsIsolated => Constants.ProfileDirectory is not null;

    /// <summary>Pure check used by the guards and the policy tests.</summary>
    public static bool IsIsolatedProfile(string? profileDirectory) => !string.IsNullOrWhiteSpace(profileDirectory);

    public static bool AllowsSystemIntegration(bool isolated) => !isolated;

    public static bool AllowsNetworkListeners(bool isolated) => !isolated;

    public static bool AllowsGlobalHotkey(bool isolated) => !isolated;

    public static bool AllowsStartupEntry(bool isolated) => !isolated;

    public static bool AllowsTray(bool isolated) => !isolated;
}
