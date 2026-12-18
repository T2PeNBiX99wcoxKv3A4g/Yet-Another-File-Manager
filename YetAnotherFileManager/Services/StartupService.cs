using System.ComponentModel;
using System.Diagnostics;
using System.Runtime.Versioning;
using System.Security.Principal;
using System.Text;
using System.Xml.Linq;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Platform;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Registers the app for the user's login session. Windows offers a Startup-folder shortcut or a
///     logon task; Linux offers an XDG autostart entry or a systemd user service. The chosen mode is
///     stored in the settings; the settings page compares the entry's target with this copy and
///     reports an entry left by another folder as none until it is set again.
/// </summary>
[Singleton]
internal partial class StartupService
{
    private const string TaskName = "YetAnotherFileManager";
    private const string UnitName = "yafm.service";

    private readonly StartupRegistration _shortcut = new(
        typeof(StartupService).Assembly,
        Constants.Name,
        "app",
        Constants.WindowTitle,
        "yafm",
        Constants.DisplayName,
        Constants.AutostartArgument);

    private StartupService()
    {
        // An isolated profile has no real logon entry to reconcile, and must not read or rewrite
        // the user's Startup folder, scheduled task or systemd unit.
        if (ProfileMode.IsIsolated)
            return;

        // This runs before the window exists and the work below spawns schtasks, which is slow when
        // the machine is still busy logging on. Nothing on screen needs the answer, so it runs
        // beside startup instead of holding the window back.
        _ = Task.Run(async () =>
        {
            await Try.Run(() => ReconcileAsync());
        });
    }

    /// <summary>Removes the logon entry the other mode owns, once the stored mode is confirmed.</summary>
    private async Task ReconcileAsync()
    {
        if (ProfileMode.IsIsolated)
            return;

        var mode = SettingsService.Instance.Current.Startup;

        // The filesystem says which entry is live: a shortcut that still starts this copy counts,
        // even when the stored mode names a task that no longer exists.
        if (!await IsActiveAsync(mode) && ShortcutCurrent)
        {
            Adopt("shortcut");
            mode = "shortcut";
        }

        // Only shortcut mode may write the Startup folder entry. In task mode the task owns logon,
        // so a leftover shortcut is removed once the task is this build's entry: doing it while the
        // task is still the old, broken one would leave the user with no working autostart at all.
        if (mode == "shortcut")
        {
            // A shortcut written before the logon argument existed is rewritten once, so a quiet
            // logon start stays quiet after the update.
            if (ShortcutCurrent)
                RefreshShortcut();

            return;
        }

        if (mode == "task" && ShortcutEnabled && await TaskCurrentAsync())
            SetShortcut(false);
    }

    /// <summary>True where a per-user login entry can be written.</summary>
    public static bool IsSupported => ProfileMode.AllowsStartupEntry(ProfileMode.IsIsolated) && StartupRegistration.IsSupported;

    private static string? Executable => Environment.ProcessPath;

    [SupportedOSPlatform("linux")]
    private static string UnitPath => Path.Combine(HomeConfig(), "systemd", "user", UnitName);

    [SupportedOSPlatform("linux")]
    private static string WantPath =>
        Path.Combine(HomeConfig(), "systemd", "user", "default.target.wants", UnitName);

    [SupportedOSPlatform("linux")]
    private static string LinuxAutostartPath =>
        Path.Combine(HomeConfig(), "autostart", $"{Constants.DisplayName}.desktop");

    [SupportedOSPlatform("linux")]
    private static string LinuxLegacyAutostartPath =>
        Path.Combine(HomeConfig(), "autostart", $"{Constants.Name}.desktop");

    /// <summary>Whether the Linux XDG autostart entry is present, or the shortcut on Windows.</summary>
    private bool ShortcutEnabled =>
        OperatingSystem.IsLinux() ? LinuxShortcutEnabled() : _shortcut.IsEnabled;

    /// <summary>Whether the login shortcut or desktop entry starts the running executable.</summary>
    private bool ShortcutCurrent =>
        OperatingSystem.IsLinux() ? LinuxShortcutCurrent() : _shortcut.IsCurrent;

    [SupportedOSPlatform("linux")]
    private static bool LinuxShortcutEnabled() => File.Exists(LinuxAutostartPath);

    [SupportedOSPlatform("linux")]
    private static bool LinuxShortcutCurrent() =>
        File.Exists(LinuxAutostartPath)
        && StartupRegistration.SamePath(LinuxAssociations.ReadDesktopExecutable(LinuxAutostartPath), Executable);

    private bool SetShortcut(bool enabled) =>
        OperatingSystem.IsLinux() ? SetLinuxShortcut(enabled) : _shortcut.SetEnabled(enabled);

    private void RefreshShortcut()
    {
        if (OperatingSystem.IsLinux())
            SetLinuxShortcut(true);
        else
            _shortcut.Refresh();
    }

    [SupportedOSPlatform("linux")]
    private static bool SetLinuxShortcut(bool enabled)
    {
        var path = LinuxAutostartPath;

        if (!enabled)
        {
            Try.Run(() => File.Delete(path));
            Try.Run(() => File.Delete(LinuxLegacyAutostartPath));
            return true;
        }

        if (Executable is not { Length: > 0 } executable)
            return false;

        var icon = AppIconFile.EnsureExtracted(typeof(StartupService).Assembly, Constants.DataDirectory) ?? "app";

        return Try.Run(() =>
        {
            Directory.CreateDirectory(Path.GetDirectoryName(path)!);
            File.WriteAllText(path,
                $"""
                 [Desktop Entry]
                 Type=Application
                 Name={Constants.DisplayName}
                 Comment={Constants.WindowTitle}
                 Exec={LinuxAssociations.Executable(executable)} {Constants.AutostartArgument}
                 Icon={icon}
                 StartupWMClass={Constants.Name}
                 Terminal=false
                 X-GNOME-Autostart-enabled=true

                 """);
            Try.Run(() => File.SetUnixFileMode(path,
                File.GetUnixFileMode(path) | UnixFileMode.UserExecute));
            Try.Run(() => File.Delete(LinuxLegacyAutostartPath));
        }).IsSuccess;
    }

    [NativeMessage("app.startup")]
    private async Task<NativeResponse?> StatusAsync(NativeContext context) =>
        context.Reply("app.startup.result", await GetStatusAsync());

    /// <summary>The same status <c>app.startup</c> answers with, for <c>app.bootstrap</c>.</summary>
    internal async Task<StartupStatusPayload> GetStatusAsync()
    {
        if (ProfileMode.IsIsolated)
            return new(false, "none", false, null);

        var stored = SettingsService.Instance.Current.Startup;
        var active = await IsActiveAsync(stored);

        // A shortcut that starts this copy is the login entry, even when the stored mode still names
        // a task that is gone: the user sees one in the Startup folder and expects it to count.
        if (!active && ShortcutCurrent)
        {
            Adopt("shortcut");
            stored = "shortcut";
            active = true;
        }

        // A login entry that starts a copy in another folder is not this app starting, so it is
        // reported as none rather than leaving the setting looking enabled.
        var mode = active ? stored : "none";
        return new(IsSupported, mode, active, null);
    }

    /// <summary>Stores the mode the filesystem already shows, so the page and the file agree.</summary>
    private static void Adopt(string mode)
    {
        if (ProfileMode.IsIsolated)
            return;

        _ = Task.Run(() => SettingsService.Instance.UpdateSilentlyAsync(settings => settings with
        {
            StartupMode = mode
        }));
    }

    [NativeMessage("app.startup.set")]
    private async Task<NativeResponse?> SetAsync(NativeContext context)
    {
        var requestedMode = context.Payload<StartupSetRequest>()?.Mode;
        var mode = requestedMode is "shortcut" or "task" ? requestedMode : "none";

        if (ProfileMode.IsIsolated)
            return context.Reply("app.startup.set.result", new StartupStatusPayload(false, "none", false,
                "Startup entries are disabled in an isolated profile."));

        if (!IsSupported)
            return context.Reply("app.startup.set.result", new StartupStatusPayload(false, "none", false,
                "This platform has no per-user startup entry."));

        var (ok, error) = await ApplyAsync(mode, true);
        if (!ok)
            return context.Reply("app.startup.set.result",
                new StartupStatusPayload(true, await StatusModeAsync(), await IsActiveAsync(mode), error));

        await SettingsService.Instance.UpdateAsync(settings => settings with
        {
            StartupMode = mode
        });
        return context.Reply("app.startup.set.result",
            new StartupStatusPayload(true, mode, await IsActiveAsync(mode), null));
    }

    private async Task<string> StatusModeAsync()
    {
        if (ProfileMode.IsIsolated)
            return "none";

        var stored = SettingsService.Instance.Current.Startup;
        if (await IsActiveAsync(stored))
            return stored;

        return ShortcutCurrent ? "shortcut" : "none";
    }

    /// <summary>Applies one mode and removes the other mechanism.</summary>
    private async Task<(bool Ok, string? Error)> ApplyAsync(string mode, bool interactive = false)
    {
        if (ProfileMode.IsIsolated)
            return (false, "Startup entries are disabled in an isolated profile.");

        switch (mode)
        {
            case "shortcut":
                await RemoveTaskAsync();
                return SetShortcut(true)
                    ? (true, null)
                    : (false, "The executable path is unknown.");

            case "task":
                // Write the task first: a cancelled elevation prompt must leave the shortcut that
                // is still working in place.
                var (ok, error) = interactive ? await CreateTaskAsync() : (true, null);
                if (ok)
                    SetShortcut(false);

                return (ok, error);

            default:
                SetShortcut(false);
                await RemoveTaskAsync();
                return (true, null);
        }
    }

    private async Task<bool> IsActiveAsync(string mode)
    {
        if (ProfileMode.IsIsolated)
            return false;

        switch (mode)
        {
            case "shortcut":
                return ShortcutCurrent;
            case "task":
                return await TaskCurrentAsync();
            default:
                return false;
        }
    }

    private static async Task<(bool Ok, string? Error)> CreateTaskAsync()
    {
        if (Executable is not { Length: > 0 } executable)
            return (false, "The executable path is unknown.");

        if (OperatingSystem.IsWindows())
            // Task Scheduler refuses task creation without an administrator token, so the app
            // re-launches itself elevated with a one-off helper mode.
            return await RunElevatedHelperAsync("create");

        if (OperatingSystem.IsLinux())
        {
            var unit = BuildSystemdUnit(executable);
            var unitPath = UnitPath;
            var wantPath = WantPath;

            try
            {
                Directory.CreateDirectory(Path.GetDirectoryName(unitPath)!);
                Directory.CreateDirectory(Path.GetDirectoryName(wantPath)!);
                await File.WriteAllTextAsync(unitPath, unit + "\n");
            }
            catch (Exception exception)
            {
                return (false, exception.Message);
            }

            if (File.Exists(wantPath) || Directory.Exists(wantPath))
                Try.Run(() => File.Delete(wantPath));
            if (!Try.Run(() => File.CreateSymbolicLink(wantPath, $"../{UnitName}")).IsSuccess)
                return (false, "The startup link could not be created.");

            _ = await RunAsync("systemctl", ["--user", "daemon-reload"]);
            return (true, null);
        }

        return (false, "This platform has no task mechanism.");
    }

    private static async Task RemoveTaskAsync()
    {
        if (OperatingSystem.IsWindows())
        {
            if (await TaskExistsAsync())
                _ = RunElevatedHelperAsync("delete");
            return;
        }

        if (!OperatingSystem.IsLinux())
            return;

        var wantPath = WantPath;
        var unitPath = UnitPath;
        Try.Run(() => File.Delete(wantPath));
        Try.Run(() => File.Delete(unitPath));
        _ = await RunAsync("systemctl", ["--user", "daemon-reload"]);
    }

    private static async Task<bool> TaskExistsAsync()
    {
        if (OperatingSystem.IsWindows())
        {
            var result = await RunAsync("schtasks", ["/Query", "/TN", TaskName]);
            return result.Code == 0;
        }

        return OperatingSystem.IsLinux() && File.Exists(UnitPath) && File.Exists(WantPath);
    }

    /// <summary>Whether the logon task or user unit starts the running executable.</summary>
    private static async Task<bool> TaskCurrentAsync()
    {
        if (Executable is not { Length: > 0 } executable)
            return false;

        if (OperatingSystem.IsLinux())
        {
            var unitPath = UnitPath;
            var unit = (await Try.Run(() => File.ReadAllTextAsync(unitPath))).GetOrNull();
            var exec = unit?.Split('\n')
                .FirstOrDefault(line => line.TrimStart().StartsWith("ExecStart=", StringComparison.Ordinal));
            if (exec is null)
                return false;

            var (candidate, linuxArguments) = ParseSystemdExecStart(exec);

            return candidate is { Length: > 0 }
                   && StartupRegistration.SamePath(candidate, executable)
                   && linuxArguments.Contains(Constants.AutostartArgument, StringComparer.Ordinal);
        }

        if (!OperatingSystem.IsWindows())
            return false;

        var (code, output) = await RunAsync("schtasks", ["/Query", "/TN", TaskName, "/XML"]);
        if (code != 0)
            return false;

        var document = Try.Run(() => XDocument.Parse(output)).GetOrNull();
        if (document is null)
            return false;

        string? Value(string element) =>
            document.Descendants().FirstOrDefault(item => item.Name.LocalName == element)?.Value;

        var command = Value("Command");
        var arguments = Value("Arguments");
        var principal = document.Descendants().FirstOrDefault(item => item.Name.LocalName == "Principal");
        var principalUser = principal?.Elements().FirstOrDefault(item => item.Name.LocalName == "UserId")?.Value;
        var trigger = document.Descendants().FirstOrDefault(item => item.Name.LocalName == "LogonTrigger");
        var triggerUser = trigger?.Elements().FirstOrDefault(item => item.Name.LocalName == "UserId")?.Value;
        var user = WindowsIdentity.GetCurrent().Name;

        // The old task had no --autostart and fired for every user; both make it not this build's
        // entry, so the settings page offers to write it again.
        return StartupRegistration.SamePath(Unquoted(command), executable)
               && string.Equals(arguments?.Trim(), Constants.AutostartArgument, StringComparison.Ordinal)
               && SameUser(triggerUser, user)
               && SameUser(principalUser, user);
    }

    /// <summary>Whether a task's stored account is the current user, by name or by SID.</summary>
    [SupportedOSPlatform("windows")]
    private static bool SameUser(string? stored, string current)
    {
        if (stored is not { Length: > 0 })
            return false;

        if (string.Equals(stored, current, StringComparison.OrdinalIgnoreCase))
            return true;

        return Try.Run(() => new SecurityIdentifier(stored).Translate(typeof(NTAccount)).Value)
            .GetOrElse(_ => "")
            .Equals(current, StringComparison.OrdinalIgnoreCase);
    }

    /// <summary>The path inside a quoted or bare command line.</summary>
    private static string? Unquoted(string? value)
    {
        var text = value?.Trim();
        return text is { Length: > 1 } && text[0] == '"' && text[^1] == '"'
            ? text[1..^1]
            : text;
    }

    /// <summary>The systemd unit for the user service, with paths quoted the way systemd parses them.</summary>
    internal static string BuildSystemdUnit(string executable) => $"""
        [Unit]
        Description={Constants.DisplayName}
        After=graphical-session.target

        [Service]
        Type=simple
        ExecStart={SystemdArgument(executable)} {Constants.AutostartArgument}
        WorkingDirectory={SystemdPath(Path.GetDirectoryName(executable) ?? "")}

        [Install]
        WantedBy=default.target
        """;

    /// <summary>One systemd ExecStart argument: quoted, C-escaped and with literal percents doubled.</summary>
    internal static string SystemdArgument(string value)
    {
        var builder = new StringBuilder(value.Length + 2).Append('"');

        foreach (var character in value)
            switch (character)
            {
                case '\\':
                    builder.Append("\\\\");
                    break;
                case '"':
                    builder.Append("\\\"");
                    break;
                case '%':
                    builder.Append("%%");
                    break;
                default:
                    builder.Append(character);
                    break;
            }

        return builder.Append('"').ToString();
    }

    /// <summary>A systemd path setting: unquoted, with literal percents doubled for specifier expansion.</summary>
    internal static string SystemdPath(string value) => value.Replace("%", "%%");

    /// <summary>The executable and arguments an <c>ExecStart=</c> line names.</summary>
    internal static (string? Executable, List<string> Arguments) ParseSystemdExecStart(string line)
    {
        var value = line[(line.IndexOf('=') + 1)..].Trim();
        var arguments = new List<string>();
        var index = 0;

        while (index < value.Length)
        {
            while (index < value.Length && char.IsWhiteSpace(value[index]))
                index++;
            if (index >= value.Length)
                break;

            var builder = new StringBuilder();
            var quote = value[index] is '"' or '\'' ? value[index++] : '\0';
            var closed = quote == '\0';

            while (index < value.Length)
            {
                var character = value[index++];

                if (character == '\\' && index < value.Length)
                {
                    builder.Append(value[index++]);
                    continue;
                }

                if (quote != '\0' && character == quote)
                {
                    closed = true;
                    break;
                }

                if (quote == '\0' && char.IsWhiteSpace(character))
                    break;

                builder.Append(character);
            }

            if (!closed)
                return (null, []);

            arguments.Add(UnescapeSystemdSpecifiers(builder.ToString()));
        }

        return (arguments.Count > 0 ? arguments[0] : null, arguments.Skip(1).ToList());
    }

    private static string UnescapeSystemdSpecifiers(string value)
    {
        var builder = new StringBuilder(value.Length);

        for (var index = 0; index < value.Length; index++)
        {
            if (value[index] == '%' && index + 1 < value.Length && value[index + 1] == '%')
            {
                builder.Append('%');
                index++;
                continue;
            }

            builder.Append(value[index]);
        }

        return builder.ToString();
    }

    [SupportedOSPlatform("windows")]
    private static async Task<(bool Ok, string? Error)> RunElevatedHelperAsync(string action)
    {
        if (Executable is not { Length: > 0 } executable)
            return (false, "The executable path is unknown.");

        try
        {
            var start = new ProcessStartInfo(executable)
            {
                UseShellExecute = true,
                Verb = "runas",
                Arguments = $"{Constants.StartupTaskArgument} {action} \"{WindowsIdentity.GetCurrent().Name}\"",
                WorkingDirectory = Path.GetDirectoryName(executable) ?? ""
            };

            var code = await ProcessRunner.RunAsync(start);
            return code == 0
                ? (true, null)
                : (false, "Windows refused the scheduled task.");
        }
        catch (Win32Exception exception) when (exception.NativeErrorCode == 1223)
        {
            return (false, "Administrator rights are required for the scheduled task.");
        }
        catch (Exception exception)
        {
            Constants.Logger.Warning(exception, "Could not run the elevated startup helper");
            return (false, exception.Message);
        }
    }

    private static async Task<(int Code, string Output)> RunAsync(string file, IEnumerable<string> arguments)
    {
        var result = await Try.Run(async () =>
        {
            // A GUI app must hide the console of the helper it starts; schtasks and systemctl are
            // console programs, so without this a terminal window flashes on screen.
            var start = new ProcessStartInfo(file)
            {
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                WindowStyle = ProcessWindowStyle.Hidden
            };

            foreach (var argument in arguments)
                start.ArgumentList.Add(argument);

            var captured = await Process.RunAndCaptureTextAsync(start);
            var output = captured.StandardOutput;
            var error = captured.StandardError;

            var text = string.IsNullOrWhiteSpace(error) ? output : $"{output}\n{error}".Trim();
            return (captured.ExitStatus.ExitCode, text.Trim());
        });

        return result.GetOrElse(exception =>
        {
            Constants.Logger.Warning(exception, "Could not run {File}", file);
            return (1, exception.Message);
        });
    }

    [SupportedOSPlatform("linux")]
    private static string HomeConfig() => LinuxAssociations.ConfigHome();
}