using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using Microsoft.Win32;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Registers this app as an archive handler for the current user: the usual archive
///     extensions pointing at one ProgId, plus an "Open with" entry. Turning the setting off puts
///     back whatever the user had before, so the change is always reversible.
/// </summary>
internal static unsafe partial class ArchiveAssociations
{
    private const string ProgId = "YAFM.Archive";
    private const int AssocStrExecutable = 2;
    private const int SFalse = 1;

    private static readonly string[] Associations = ArchiveFormats.Associations;

    public static void Apply(bool enabled)
    {
        if (!ProfileMode.AllowsSystemIntegration(ProfileMode.IsIsolated))
            return;

        Try.Run(() =>
        {
            if (OperatingSystem.IsWindows())
                ApplyWindows(enabled);
            else if (OperatingSystem.IsLinux())
                ApplyLinux(enabled);
        }).OnFailure(ex => Log.Warning(ex, "Could not apply the archive associations"));
    }

    /// <summary>
    ///     Reports whether the shell actually routes this file's type to this executable. A global
    ///     archive registration is not enough: Windows keeps a per-extension default (UserChoice)
    ///     such as Unity for <c>.unitypackage</c>, and the user expects that handler to win. Opening
    ///     an archive in its own tab is therefore only right when the system would start this app
    ///     for the file as well; everything else goes to the shell's default application.
    /// </summary>
    public static bool IsSystemDefault(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return false;

        var extension = Path.GetExtension(path);
        if (extension.Length == 0)
            return false;

        return Try.Run(() =>
        {
            if (OperatingSystem.IsWindows())
                return IsSystemDefaultWindows(extension);
            if (OperatingSystem.IsLinux())
                return IsSystemDefaultLinux(extension);
            return false;
        }).GetOrElse(_ => false);
    }

    [SupportedOSPlatform("windows")]
    private static bool IsSystemDefaultWindows(string extension) =>
        SameExecutable(DefaultExecutable(extension), Environment.ProcessPath);

    [SupportedOSPlatform("linux")]
    private static bool IsSystemDefaultLinux(string extension)
    {
        var type = LinuxTypes.FirstOrDefault(item =>
            string.Equals(item.Extension, extension, StringComparison.OrdinalIgnoreCase));

        if (type.Extension is null
            || !string.Equals(LinuxAssociations.Query(type.Mime), DesktopName, StringComparison.Ordinal))
            return false;

        return SameExecutable(LinuxAssociations.ExecutableOf(DesktopName), Environment.ProcessPath);
    }

    /// <summary>The executable Windows resolves for an extension, or null when there is none.</summary>
    [SupportedOSPlatform("windows")]
    internal static string? DefaultExecutable(string extension)
    {
        uint length = 0;
        var probe = AssocQueryString(0, AssocStrExecutable, extension, null, null, ref length);
        if (probe is not (0 or SFalse) || length == 0)
            return null;

        var buffer = new char[length];
        fixed (char* pointer = buffer)
        {
            var result = AssocQueryString(0, AssocStrExecutable, extension, null, pointer, ref length);
            return result == 0 ? new string(pointer) : null;
        }
    }

    internal static bool SameExecutable(string? left, string? right) =>
        left is { Length: > 0 } && right is { Length: > 0 }
        && Try.Run(() => string.Equals(Path.GetFullPath(left), Path.GetFullPath(right),
            PathComparison.Comparison)).GetOrElse(_ => false);

    [LibraryImport("shlwapi.dll", EntryPoint = "AssocQueryStringW",
        StringMarshalling = StringMarshalling.Utf16)]
    private static partial int AssocQueryString(int flags, int str, string pszAssoc, string? pszExtra,
        char* pszOut, ref uint pcchOut);

    /// <summary>
    ///     Reports the handler currently stored for the app's ProgId. A matching ProgId that points
    ///     at another copy of the executable is deliberately not treated as this build's registration.
    /// </summary>
    public static ArchiveStatusPayload Status()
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
        string? registeredPath = null;

        Try.Run(() =>
        {
            using var command = Registry.CurrentUser.OpenSubKey(
                $@"Software\Classes\{ProgId}\shell\open\command");
            registeredPath = RegistryCommand.Executable(command?.GetValue(null) as string);
        }).OnFailure(ex => Log.Debug(ex, "Could not read the archive association status"));

        return registeredPath;
    }

    [SupportedOSPlatform("linux")]
    private static ArchiveStatusPayload StatusLinux()
    {
        var desktop = LinuxAssociations.Query("application/zip");

        // The system's archive handler is usually another application; only our own desktop entry
        // means this app is registered.
        if (!string.Equals(desktop, DesktopName, StringComparison.Ordinal))
            return new(false, false, null);

        return StatusOf(LinuxAssociations.ExecutableOf(desktop));
    }

    private static ArchiveStatusPayload StatusOf(string? registeredPath)
    {
        var current = Environment.ProcessPath;
        var matches = registeredPath is { Length: > 0 } && current is { Length: > 0 }
                                                        && Try.Run(() => string.Equals(
                                                            Path.GetFullPath(registeredPath),
                                                            Path.GetFullPath(current),
                                                            PathComparison.Comparison)).GetOrElse(_ => false);

        return new(registeredPath is { Length: > 0 }, matches, registeredPath);
    }

    [SupportedOSPlatform("windows")]
    private static void ApplyWindows(bool enabled)
    {
        if (Environment.ProcessPath is not { Length: > 0 } executable)
            return;

        // Older builds advertised themselves for .msi/.msp/.msm, which took the installer over.
        RepairInstallerFormats();

        if (enabled)
        {
            // A copy elsewhere may have left the ProgId and the file classes on its own path.
            OwnedAssociations.Repair(executable);
        }

        var backups = AssociationBackupStore.Read();

        if (!enabled)
        {
            // Restore every extension this app ever touched, including ones a newer build no
            // longer handles.
            foreach (var backup in backups.Archive)
                RestoreExtension(backup.Extension, backup.Value);

            // An extension handled now may have no backup; remove only this app's own value there
            // instead of guessing.
            foreach (var extension in Associations.Where(extension => backups.Archive.All(backup =>
                         !string.Equals(backup.Extension, extension, StringComparison.OrdinalIgnoreCase))))
                RestoreExtension(extension, null);

            backups.Archive.Clear();
            AssociationBackupStore.Write(backups);

            DeleteKey($@"Software\Classes\{ProgId}");
            DeleteKey(@"Software\Classes\Applications\YetAnotherFileManager.exe");
            return;
        }

        var changed = false;

        foreach (var extension in Associations)
        {
            if (backups.Archive.Any(backup =>
                    string.Equals(backup.Extension, extension, StringComparison.OrdinalIgnoreCase)))
                continue;

            backups.Archive.Add(new(extension, ReadCurrentDefault(extension)));
            changed = true;
        }

        // Save the original values before touching the registry; a crash must not lose them.
        if (changed && !AssociationBackupStore.Write(backups))
            return;

        using (var progId = Registry.CurrentUser.CreateSubKey($@"Software\Classes\{ProgId}"))
        {
            progId?.SetValue(null, "Archive on Yet Another File Manager");
            progId?.SetValue("FriendlyTypeName", "Archive on Yet Another File Manager");

            using var icon = progId?.CreateSubKey("DefaultIcon");
            icon?.SetValue(null, $"\"{executable}\",0");

            using var command = progId?.CreateSubKey(@"shell\open\command");
            command?.SetValue(null, $"\"{executable}\" \"%1\"");
        }

        // The "Open with" list gets the app without stealing the extension's current handler.
        using (var application = Registry.CurrentUser.CreateSubKey(
                   @"Software\Classes\Applications\YetAnotherFileManager.exe"))
        {
            application?.SetValue("FriendlyAppName", "Yet Another File Manager");

            using var command = application?.CreateSubKey(@"shell\open\command");
            command?.SetValue(null, $"\"{executable}\" \"%1\"");

            using var types = application?.CreateSubKey("SupportedTypes");
            if (types is not null)
                foreach (var extension in Associations)
                    types.SetValue(extension, "");
        }

        foreach (var extension in Associations)
        {
            using var key = Registry.CurrentUser.CreateSubKey($@"Software\Classes\{extension}");
            if (key is null)
                continue;

            // This wins when Windows has no per-user choice yet; the older machine-wide handler
            // stays as the fallback and the OpenWithProgids entry keeps the app in "Open with".
            key.SetValue(null, ProgId);

            using var openWith = key.CreateSubKey("OpenWithProgids");
            openWith?.SetValue(ProgId, "");
        }
    }

    /// <summary>
    ///     Removes the app from the installer packages Windows owns. Older builds offered themselves
    ///     for .msi/.msp/.msm, so double-clicking an installer opened the file manager instead of the
    ///     Windows Installer; this puts those extensions back.
    /// </summary>
    public static void RepairInstallerFormats() => Retire(ArchiveFormats.InstallerExtensions);

    /// <summary>Puts back the extensions a newer build no longer offers itself for.</summary>
    public static void RepairRetiredFormats() => Retire(ArchiveFormats.RetiredExtensions);

    private static void Retire(string[] extensions)
    {
        if (ProfileMode.IsIsolated || !OperatingSystem.IsWindows())
            return;

        var backups = AssociationBackupStore.Read();
        var changed = false;

        foreach (var extension in extensions)
        {
            var backup = backups.Archive.FirstOrDefault(item =>
                string.Equals(item.Extension, extension, StringComparison.OrdinalIgnoreCase));

            RestoreExtension(extension, backup?.Value);

            if (backup is not null)
                changed |= backups.Archive.Remove(backup);

            // The "Open with" list is built from SupportedTypes, so the old entry has to leave too.
            Try.Run(() =>
            {
                // The caller returns early on Linux; the analyzer cannot see that from inside the lambda.
                if (!OperatingSystem.IsWindows())
                    return;

                using var types = Registry.CurrentUser.OpenSubKey(
                    @"Software\Classes\Applications\YetAnotherFileManager.exe\SupportedTypes", true);
                types?.DeleteValue(extension, false);
            });
        }

        if (changed)
            AssociationBackupStore.Write(backups);
    }

    private const string DesktopName = "yafm-archive.desktop";

    /// <summary>The archive types freedesktop knows; the rest stay unregistered on Linux.</summary>
    private static readonly (string Extension, string Mime)[] LinuxTypes =
    [
        (".zip", "application/zip"),
        (".zipx", "application/zip"),
        (".jar", "application/java-archive"),
        (".7z", "application/x-7z-compressed"),
        (".rar", "application/vnd.rar"),
        (".tar", "application/x-tar"),
        (".gz", "application/gzip"),
        (".tgz", "application/x-compressed-tar"),
        (".bz2", "application/x-bzip2"),
        (".tbz", "application/x-bzip1-compressed-tar"),
        (".tbz2", "application/x-bzip2-compressed-tar"),
        (".xz", "application/x-xz"),
        (".txz", "application/x-xz-compressed-tar"),
        (".zst", "application/zstd"),
        (".tzst", "application/x-zstd-compressed-tar")
    ];

    [SupportedOSPlatform("linux")]
    private static void ApplyLinux(bool enabled)
    {
        if (enabled)
            ApplyLinuxOn();
        else
            ApplyLinuxOff();
    }

    [SupportedOSPlatform("linux")]
    private static void ApplyLinuxOn()
    {
        if (Environment.ProcessPath is not { Length: > 0 } executable)
            return;

        LinuxAssociations.WriteDesktop(DesktopName,
            $"""
             [Desktop Entry]
             Type=Application
             Name=Yet Another File Manager (archives)
             Exec={LinuxAssociations.Executable(executable)} %F
             Icon=yafm
             Terminal=false
             NoDisplay=true
             MimeType={string.Join(';', MimeTypes())};
             """);

        var store = AssociationBackupStore.Read();
        var changed = false;
        store.LinuxArchiveDefaults ??= [];

        foreach (var mime in MimeTypes())
        {
            if (store.LinuxArchiveDefaults.ContainsKey(mime))
                continue;

            store.LinuxArchiveDefaults[mime] = LinuxAssociations.Query(mime);
            changed = true;
        }

        // Save the handlers the user had before this app took the types.
        if (changed && !AssociationBackupStore.Write(store))
            return;

        foreach (var mime in MimeTypes())
            LinuxAssociations.SetDefault(DesktopName, mime);
    }

    [SupportedOSPlatform("linux")]
    private static void ApplyLinuxOff()
    {
        var store = AssociationBackupStore.Read();

        foreach (var (mime, previous) in store.LinuxArchiveDefaults ?? [])
            if (previous.Length > 0 && previous != DesktopName)
                LinuxAssociations.SetDefault(previous, mime);
            else
                LinuxAssociations.ClearDefault(mime, DesktopName);

        store.LinuxArchiveDefaults = null;
        AssociationBackupStore.Write(store);
        LinuxAssociations.RemoveDesktop(DesktopName);
    }

    private static IEnumerable<string> MimeTypes() =>
        LinuxTypes.Select(type => type.Mime).Distinct(StringComparer.Ordinal);

    [SupportedOSPlatform("windows")]
    private static void DeleteKey(string keyPath) =>
        Try.Run(() => Registry.CurrentUser.DeleteSubKeyTree(keyPath, false));

    /// <summary>The extension's current per-user default, or null when it is this app's own ProgId.</summary>
    [SupportedOSPlatform("windows")]
    private static string? ReadCurrentDefault(string extension)
    {
        var value = Try.Run(() => Registry.CurrentUser
                .OpenSubKey($@"Software\Classes\{extension}")?.GetValue(null) as string)
            .GetOrNull();

        return string.Equals(value, ProgId, StringComparison.OrdinalIgnoreCase) ? null : value;
    }

    [SupportedOSPlatform("windows")]
    private static void RestoreExtension(string extension, string? previous)
    {
        Try.Run(() =>
        {
            using var key = Registry.CurrentUser.OpenSubKey($@"Software\Classes\{extension}", true);
            if (key is null)
                return;

            if (previous is null)
            {
                if (string.Equals(key.GetValue(null) as string, ProgId, StringComparison.OrdinalIgnoreCase))
                    key.DeleteValue("", false);
            }
            else
                key.SetValue("", previous);

            using var openWith = key.OpenSubKey("OpenWithProgids", true);
            openWith?.DeleteValue(ProgId, false);
        }).OnFailure(ex => Log.Warning(ex, "Could not restore the association for {Extension}", extension));
    }
}