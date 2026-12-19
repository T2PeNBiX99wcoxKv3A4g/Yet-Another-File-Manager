global using PhotinoNetUtils.Extensions;
global using PhotinoNetUtils.Hosting.Listing;
global using PhotinoNetUtils.Platform;
global using PhotinoNetUtils.Utils;
using JetBrains.Annotations;
using PhotinoNetUtils;
using Serilog;

namespace YetAnotherFileManager;

[PublicAPI]
public static class Constants
{
#if DEBUG
    [PublicAPI] internal const bool IsDebugMode = true;
#else
    [PublicAPI] internal const bool IsDebugMode = false;
#endif

    public const string Name = "YetAnotherFileManager";

    /// <summary>The name people see; <see cref="Name" /> stays the identifier for paths.</summary>
    public const string DisplayName = "Yet Another File Manager";

    public const string WindowTitle = DisplayName;

    /// <summary>Where the newest published build can be downloaded from.</summary>
    public const string ReleasesUrl = "https://github.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager/releases/latest";

    /// <summary>
    ///     Command line flag for the short-lived, elevated copy of the app. It writes the recycle bin
    ///     leftovers it can see to the path that follows (and deletes them when <c>--delete</c> is
    ///     also present), then exits without opening a window.
    /// </summary>
    /// <summary>Links this app understands, e.g. <c>yafm://overview</c>.</summary>
    public const string ViewScheme = "yafm://";

    public const string OrphansReportArgument = "--orphans-report";

    /// <summary>Adds deletion to the elevated report run.</summary>
    public const string OrphansDeleteArgument = "--delete";

    /// <summary>Reports every account's normal recycle bin records instead of only leftovers.</summary>
    public const string AllAccountsArgument = "--all-accounts";

    /// <summary>
    ///     Elevated helper that toggles the NTFS case-sensitivity flag: <c>--case-sensitive path 1</c>.
    ///     Windows only allows the change with administrator rights.
    /// </summary>
    public const string CaseSensitiveArgument = "--case-sensitive";

    /// <summary>Elevated one-off helper for creating a link that the normal token could not make.</summary>
    public const string CreateLinkArgument = "--create-link";

    /// <summary>Elevated one-off helper for the Windows logon task: create or delete it, then exit.</summary>
    public const string StartupTaskArgument = "--startup-task";

    /// <summary>Set by the logon entry, so only that launch follows the "start hidden" setting.</summary>
    public const string AutostartArgument = "--autostart";

    /// <summary>
    ///     Elevated one-off helper: runs one file operation for a folder the window cannot change,
    ///     writes the answer to a JSON file and exits: <c>--elevated-operation request result</c>.
    /// </summary>
    public const string ElevatedOperationArgument = "--elevated-operation";

    /// <summary>
    ///     Command line pick modes: open the in-app picker as the whole window and print the chosen
    ///     paths, so scripts and other programs can use it instead of the shell dialogs.
    /// </summary>
    public const string PickFolderArgument = "--pick-folder";

    public const string PickFileArgument = "--pick-file";

    /// <summary>Save dialog: the picker returns the path the user typed, not an existing file.</summary>
    public const string PickSaveArgument = "--pick-save";

    /// <summary>Name a save dialog starts with.</summary>
    public const string PickNameArgument = "--initial-name";

    /// <summary>Extension appended when the typed name has none.</summary>
    public const string PickExtensionArgument = "--default-extension";

    /// <summary>Lets a pick mode return several paths instead of one.</summary>
    public const string PickMultipleArgument = "--multiple";

    /// <summary>The extension filter for <c>--pick-file</c>, e.g. <c>*.png;*.jpg</c>.</summary>
    public const string PickFilterArgument = "--filter";

    /// <summary>
    ///     Every file type the calling dialog offers, as JSON: <c>[{"label":"…","extensions":[".clip"]}]</c>.
    ///     The picker shows them one by one in its type list instead of merging them into one filter.
    /// </summary>
    public const string PickTypesArgument = "--types";

    /// <summary>Which of <see cref="PickTypesArgument" /> the caller had selected, counting from 1.</summary>
    public const string PickTypeIndexArgument = "--type-index";

    /// <summary>Where the picker writes the type the user ended on, so the caller can read it back.</summary>
    public const string PickTypeOutputArgument = "--type-output";

    /// <summary>Where a pick mode starts browsing.</summary>
    public const string PickInitialArgument = "--initial";

    /// <summary>Write the chosen paths to this file as well as to standard output.</summary>
    public const string PickOutputArgument = "--output";

    /// <summary>
    ///     Short-lived helper that renders the first page of a PDF to a PNG. Keeping PDFium in its own
    ///     process means a malformed document can only take the helper down, never the window.
    /// </summary>
    public const string PdfPreviewArgument = "--pdf-preview";

    /// <summary>
    ///     Prints one page of a folder's listing block as text, then exits. It writes the block with
    ///     the same encoder the window receives and reads it back, so a broken layout shows up without
    ///     opening the interface.
    /// </summary>
    public const string ListingDumpArgument = "--listing-dump";

    /// <summary>
    ///     Prints what the process holds and exits. It reads the same figures the settings page
    ///     draws, so a wrong percentage can be checked without opening a window.
    /// </summary>
    public const string MemoryDumpArgument = "--memory-dump";

    /// <summary>
    ///     Prints the properties page's own figures for one path and exits. It runs the same reader
    ///     the dialog uses, so a wrong volume, owner or count shows up without opening the window.
    /// </summary>
    public const string PropertiesDumpArgument = "--properties-dump";

    /// <summary>
    ///     Prints which icon a path would show — the override stored in its parent's index and the
    ///     shell's own answer — then exits. It separates a wrong override from a failed lookup.
    /// </summary>
    public const string IconDumpArgument = "--icon-dump";

    /// <summary>
    ///     Prints what a copy into a folder would collide with, then exits. It runs the same scan the
    ///     conflict dialog shows, so the timing and suggested names can be checked without a window.
    /// </summary>
    public const string ConflictDumpArgument = "--conflict-dump";

    /// <summary>Creates one Start Menu shortcut, elevated when the all-users menu needs it.</summary>
    public const string StartMenuShortcutArgument = "--start-menu-shortcut";

    /// <summary>Where a debug build loads the interface from; Vite serves it with hot reload.</summary>
    public const string DevServerUrl = "http://127.0.0.1:3100";

    /// <summary>
    ///     The shared "Core" logger. Resolved from the configured <see cref="Log.Logger" /> on every
    ///     access, so it must not be captured before <see cref="Logging.Initialize" /> has run.
    /// </summary>
    internal static ILogger Logger => Log.Logger.ForContext("SourceContext", "Core");

    /// <summary>
    ///     Environment variable that puts every file the app writes under one disposable folder.
    ///     Screenshots and tests set it so a run never reads or changes the real user's profile.
    /// </summary>
    public const string ProfileEnvironmentVariable = "YAFM_PROFILE_DIR";

    /// <summary>The isolated profile root, or null when the app uses the normal per-user folders.</summary>
    internal static string? ProfileDirectory =>
        Environment.GetEnvironmentVariable(ProfileEnvironmentVariable) is { Length: > 0 } configured
        && !string.IsNullOrWhiteSpace(configured)
            ? Path.GetFullPath(configured)
            : null;

    /// <summary>
    ///     Where the settings and other user data live: <c>%APPDATA%\YetAnotherFileManager</c> (roaming),
    ///     beside the recent and frequent lists, or <c>roaming</c> inside the isolated profile.
    /// </summary>
    internal static string SettingsDirectory => ProfileDirectory is { } profile
        ? EnsureDirectory(Path.Combine(profile, "roaming"))
        : AppPaths.SettingsDirectory(Name);

    /// <summary>
    ///     A directory we own, used as the host's content root. The static server creates a <c>wwwroot</c>
    ///     web root under it when missing, which without this would land next to the executable.
    /// </summary>
    internal static string DataDirectory => ProfileDirectory is { } profile
        ? EnsureDirectory(Path.Combine(profile, "local"))
        : AppPaths.DataDirectory(Name);

    /// <summary>Where the rolling log files are written, next to the settings.</summary>
    internal static string LogDirectory => EnsureDirectory(Path.Combine(SettingsDirectory, "logs"));

    /// <summary>
    ///     Where this app stages temporary files. An isolated profile keeps them under its own root so
    ///     nothing is shared with, or left in, the real user's temp folder.
    /// </summary>
    internal static string TempDirectory => ProfileDirectory is { } profile
        ? EnsureDirectory(Path.Combine(profile, "local", "temp"))
        : Path.GetTempPath();

    private static string EnsureDirectory(string path)
    {
        Directory.CreateDirectory(path);
        return path;
    }
}