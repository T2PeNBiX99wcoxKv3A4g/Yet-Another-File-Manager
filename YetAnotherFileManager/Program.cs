using System.Diagnostics;
using System.Diagnostics.CodeAnalysis;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using System.Security.Principal;
using System.Text;
using System.Text.Json;
using System.Xml.Linq;
using PhotinoNetUtils;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Hosting;
using PhotinoNetUtils.Interop;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Platform;
using PhotinoNetUtils.Updates;
using PhotinoNetUtils.Utils;
using Serilog;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;
using SingleInstance = PhotinoNetUtils.Services.SingleInstance;

namespace YetAnotherFileManager;
//NOTE: To hide the console window, go to the project properties and change the Output Type to Windows Application.
// Or edit the .csproj file and change the <OutputType> tag from "WinExe" to "Exe".

internal static partial class Program
{
    /// <summary>How long this process has been starting; the window logs its milestones.</summary>
    internal static readonly Stopwatch StartupClock = Stopwatch.StartNew();

    [STAThread]
    private static void Main(string[] args)
    {
        // The clock is first touched here: the window logs how long the rest took.
        StartupClock.Restart();

        // Every branch may use Photino's native shell links, so this runs before any of them.
        EmbeddedNative.InstallPhotino();

        if (!OperatingSystem.IsWindows() && !OperatingSystem.IsLinux())
            throw new PlatformNotSupportedException("YetAnotherFileManager supports Windows and Linux.");

        // Programs that host a browser of their own (launchers and games do this) hand their WebView2
        // settings to every child they start. Inheriting them would point this window at a profile
        // the parent has locked, and the page would never come up: the window would stay blank.
        var inheritedWebViewVariables = Environment.GetEnvironmentVariables().Keys
            .OfType<string>()
            .Where(name => name.StartsWith("WEBVIEW2_", StringComparison.OrdinalIgnoreCase))
            .ToArray();

        foreach (var name in inheritedWebViewVariables)
            Environment.SetEnvironmentVariable(name, null);

        // A debugging run can still ask for its own browser switches, such as a debugging port.
        if (Environment.GetEnvironmentVariable("YAFM_WEBVIEW_ARGS") is { Length: > 0 } webViewArguments)
            Environment.SetEnvironmentVariable("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS", webViewArguments);

        // One-off elevated run: report (and optionally delete) the recycle-bin leftovers this
        // account cannot reach, then exit. It happens before the single-instance check because it is
        // a short-lived helper, not another instance of the app.
        if (args.Contains(Constants.OrphansReportArgument))
        {
            RunOrphansReportAsync(args).GetAwaiter().GetResult();
            return;
        }

        // One-off elevated retry when a symbolic-link operation needs SeCreateSymbolicLinkPrivilege.
        if (OperatingSystem.IsWindows() && args.Contains(Constants.CreateLinkArgument))
        {
            Environment.ExitCode = RunCreateLink(args);
            return;
        }

        // The logon task needs an administrator token, so the window asks for a one-off elevated
        // copy of the app to create or remove it.
        if (OperatingSystem.IsWindows() && args.Contains(Constants.StartupTaskArgument))
        {
            Environment.ExitCode = RunStartupTask(args);
            return;
        }

        // Turning NTFS case sensitivity on needs an administrator token; the window asks the shell
        // to run this one-off helper and waits for its exit code.
        if (OperatingSystem.IsWindows() && args.Contains(Constants.CaseSensitiveArgument))
        {
            Environment.ExitCode = RunCaseSensitivity(args);
            return;
        }

        // A folder that refused the current user is changed by an elevated copy of the app itself,
        // so the work keeps the app's conflict naming and recycle bin records instead of the shell's.
        if (OperatingSystem.IsWindows() && args.Contains(Constants.ElevatedOperationArgument))
        {
            Environment.ExitCode = ElevatedOperation.RunHelper(args);
            return;
        }

        // The all-users Start menu is written by an elevated copy of this same executable.
        if (OperatingSystem.IsWindows() && args.Contains(Constants.StartMenuShortcutArgument))
        {
            Environment.ExitCode = StartMenuShortcuts.RunHelper(args);
            return;
        }

        // PDFium is kept in a short-lived helper; the window only ever receives the rendered PNG.
        if (args.Contains(Constants.PdfPreviewArgument))
        {
            RunPdfPreview(args);
            return;
        }

        // A one-off look at a listing block, for whoever is debugging the data plane. It writes with
        // the real encoder and reads the bytes back, so it needs neither a window nor the web view.
        // It also runs before logging starts, so the text reaches the terminal exactly once.
        if (args.Contains(Constants.ListingDumpArgument))
        {
            SettingsService.Instance.LoadAsync().GetAwaiter().GetResult();
            Environment.ExitCode = RunListingDump(args);
            return;
        }

        // The settings page's memory figures, without a window: the host's own numbers, so a
        // percentage that looks wrong can be checked against what the machine really has.
        if (args.Contains(Constants.MemoryDumpArgument))
        {
            if (OperatingSystem.IsWindows())
                AttachConsole(AttachParent);

            var memory = AppMemory.Report();
            Console.WriteLine(
                $"managed={memory.Managed} private={memory.Private} working={memory.WorkingSet} available={memory.Available}");
            return;
        }

        // The properties page's figures, without a window: the same reader the dialog calls, so a
        // wrong mount, owner or count can be checked against the machine.
        if (args.Contains(Constants.PropertiesDumpArgument))
        {
            if (OperatingSystem.IsWindows())
                AttachConsole(AttachParent);

            SettingsService.Instance.LoadAsync().GetAwaiter().GetResult();

            var index = Array.IndexOf(args, Constants.PropertiesDumpArgument);
            var path = index + 1 < args.Length ? args[index + 1] : "";
            var info = PathProperties.ReadAsync(path).GetAwaiter().GetResult();
            var details = DirectoryIndex.DetailsAsync(path).GetAwaiter().GetResult();

            Console.WriteLine($"path={info.Path}");
            Console.WriteLine(
                $"directory={info.Directory} size={info.Size} sizeOnDisk={info.SizeOnDisk} files={info.FileCount} folders={info.FolderCount}");
            Console.WriteLine(
                $"fileSystem={info.FileSystem} mount={info.MountPoint} source={info.MountSource} free={info.VolumeFree} total={info.VolumeTotal}");
            Console.WriteLine($"owner={info.Owner} group={info.Group} mode={info.UnixMode} error={info.Error}");
            Console.WriteLine(
                $"tags={string.Join(",", details.Tags)} rating={details.Rating} comment={details.Comment} editable={details.Editable}");
            Console.Out.Flush();
            return;
        }

        // Which icon a path shows, without a window: the override in the parent's index and the
        // shell's own answer, so a fallback glyph can be traced to its cause.
        if (args.Contains(Constants.IconDumpArgument))
        {
            if (OperatingSystem.IsWindows())
                AttachConsole(AttachParent);

            SettingsService.Instance.LoadAsync().GetAwaiter().GetResult();

            var index = Array.IndexOf(args, Constants.IconDumpArgument);
            var path = index + 1 < args.Length ? args[index + 1] : "";
            var directory = Directory.Exists(path);
            var parent = Path.GetDirectoryName(path) ?? "";
            var name = Path.GetFileName(path);
            var source = parent.Length > 0
                ? DirectoryIndex.IconsAsync(parent).GetAwaiter().GetResult().GetValueOrDefault(name)
                : null;
            var shell = OperatingSystem.IsWindows()
                ? ShellIcon.DataUrl(path, directory, true)
                : null;

            Console.WriteLine($"path={path} directory={directory}");
            Console.WriteLine($"override={(source ?? "(none)")} shellIconLength={shell?.Length ?? 0}");
            Console.WriteLine($"systemIcons={SettingsService.Instance.Current.UseSystemIcons}");

            // The app's own path, including the desktop.ini check and the STA caller it uses.
            var app = OperatingSystem.IsWindows()
                ? FileSystemService.WindowsIconAsync(new IconRequest(path, directory),
                    SettingsService.Instance.Current).GetAwaiter().GetResult()
                : null;
            Console.WriteLine($"appIconLength={(app?.Length ?? 0)}");

            if (shell is not null && index + 2 < args.Length)
            {
                var target = args[index + 2];
                var comma = shell.IndexOf(',');
                File.WriteAllBytes(target, Convert.FromBase64String(shell[(comma + 1)..]));
                Console.WriteLine($"saved={target}");
            }

            Console.Out.Flush();
            return;
        }

        // What a copy into a folder would collide with, without a window: the same scan the
        // conflict dialog draws, including the suggested name.
        if (args.Contains(Constants.ConflictDumpArgument))
        {
            if (OperatingSystem.IsWindows())
                AttachConsole(AttachParent);

            var index = Array.IndexOf(args, Constants.ConflictDumpArgument);
            var target = index + 1 < args.Length ? args[index + 1] : "";
            var sources = args[(index + 2)..];

            foreach (var conflict in FileTransfer.Conflicts(sources, target, false))
                Console.WriteLine(
                    $"name={conflict.Name} same={conflict.SamePath} directory={conflict.Directory} " +
                    $"sourceModified={conflict.SourceModified} targetModified={conflict.TargetModified} " +
                    $"suggested={conflict.SuggestedName}");

            Console.Out.Flush();
            return;
        }

        // Main must stay synchronous: [STAThread] is ignored for an async entry point, and the
        // Photino message loop / WebView2 require an STA thread.
        InitializeLogging();

        if (EmbeddedNative.PhotinoPath is { Length: > 0 } nativePath)
            Log.Information("Photino native library: {Path}", nativePath);

        // GTK takes the Wayland app id from the program name when it initialises, and the browser
        // prewarm below initialises it before any window exists.
        if (OperatingSystem.IsLinux())
            LinuxGtk.SetProgramName(Constants.Name);

        // A crash cannot write its own dump, so this tells Windows where to put one, for the
        // picker's short-lived process as much as for this window.
        CrashDumps.Configure();

        // A pick run's standard output belongs to the caller, so its logs go to the file only.
        var picker = CliPicker.Parse(args);
        if (picker is not null)
            DetachConsole();

        // "yafm https://…" behaves like Explorer: the link goes to the default browser and the app
        // does not open a window unless another path was passed as well.
        if (TryOpenExternalUrls(args))
            return;

        // The bridge serializes with the app's source-generated context; nothing is reflected.
        NativeBridge.Initialize(AppJsonContext.Default);

        // Only one instance may run; later launches hand their paths to it and exit. This happens
        // before anything expensive: a second launch used to read the settings, bind the share ports
        // and start a web server only to forward its arguments and quit. The shared guard lives in
        // the real profile, so a disposable-profile run stays on its own and never forwards to the
        // user's open window.
        using var singleInstance = picker is null && !ProfileMode.IsIsolated
            ? new SingleInstance(Constants.Name)
            : null;

        if (singleInstance is { IsFirstInstance: false })
        {
            // Blocking here is fine: this process only forwards its args and exits.
            singleInstance.ForwardAsync(args).GetAwaiter().GetResult();
            return;
        }

        // Listen before the slow startup work, so a second launch during startup hands its args
        // over instead of finding no server and giving up after its connect timeout. The manager
        // queues them until the page is ready.
        singleInstance?.StartServer(paths => DispatchPaths(WindowManager.Instance, paths));

        // Settings are read once before any service asks for them; the message loop needs the real
        // values as soon as the window is up. Main must stay synchronous on its STA thread, so this
        // single startup read is started first and waited for after the browser prewarm, letting the
        // file read overlap the web view warm-up instead of adding to it.
        var settingsLoad = SettingsService.Instance.LoadAsync();

        // The browser environment takes longer to start than the rest of the setup, so it is
        // asked for now and the window attaches to it later. A second instance has already gone,
        // and a picker has a profile of its own.
        if (picker is null)
            WindowManager.Instance.Prewarm();
        else
            WindowManager.Instance.PrewarmPicker();

        settingsLoad.GetAwaiter().GetResult();
        FileVisibility.SetHidden(SettingsService.Instance.Current.ShowHidden);

        // Registrations are written only when the user changes them in the settings; starting a copy
        // never touches the registry, so a development build cannot take the installed one's
        // folder handler, archive handler or link handler back by simply running. A picker has no
        // window to bring back, so it does not register the hot key either.
        if (picker is null && ProfileMode.AllowsGlobalHotkey(ProfileMode.IsIsolated))
        {
            GlobalHotkey.Apply(SettingsService.Instance.Current.GlobalHotkey,
                () => WindowManager.Instance.ShowMainWindow());
        }

        // UI strings come from Resources/i18n; the settings select the language.
        Localization.Initialize(typeof(Program).Assembly, "YetAnotherFileManager.Resources.i18n.",
            () => SettingsService.Instance.Language);

        if (OperatingSystem.IsLinux())
            LinuxDiagnostics.Write();

        try
        {
            // A pick run is a separate, short-lived window that answers the caller and exits. It
            // deliberately stays out of the single-instance channel: several pickers may be open.
            if (picker is not null)
            {
                RunPicker(picker);
                return;
            }

            foreach (var arg in args)
                Log.Information("arg: {Arg}", arg);

            var startupPaths = ResolvePaths(args);
            var autostart = args.Contains(Constants.AutostartArgument) || LaunchedAtLogin();

            // Touching each singleton constructs it, which is what registers its message handlers.
            _ = AppInfoService.Instance;
            _ = BootstrapService.Instance;
            _ = FileSystemService.Instance;
            _ = StartupService.Instance;
            _ = ArchivePasswordService.Instance;

            // Constructed here so its handlers answer immediately; the work itself starts once the
            // window exists.
            _ = ShareService.Instance;
            _ = SshService.Instance;
            _ = TrayWindowService.Instance;

            // The panel sizes the interface stored travel in the address: the page can read that
            // before it renders, while the message bridge is not answering yet.
            var storedState = UiStateService.Instance.Encoded;

            // A release answers data in process through the scheme; a debug build keeps the loopback
            // server Vite forwards /data to.
            using var dataServer = StartDataServer();

#if DEBUG
            // The interface comes from the Vite dev server. A page on http cannot fetch yafm://, so
            // the same data plane answers on the loopback port Vite forwards /data to.
            var appUrl = $"{Constants.DevServerUrl}/index.html?state={storedState}&v={AppInfoService.BuildToken}";
#else
            // The page is loaded from the app's own scheme: the host answers every asset, every call
            // and every data route itself, so there is no address, port or token in the URL.
            var appUrl = $"{WindowManager.AppScheme}://app/index.html?v={AppInfoService.BuildToken}&state={storedState}";
#endif

            Log.Information("Serving React app at {AppUrl}", appUrl);

            using var updates = ProfileMode.IsIsolated
                ? null
                : new UpdateService(new UpdateOptions(
                    "T2PeNBiX99wcoxKv3A4g",
                    "Yet-Another-File-Manager",
                    Constants.Name,
                    AppInfoService.Version,
                    $"{Constants.Name}-{{version}}-win-x64.msi",
                    Constants.ReleasesUrl,
                    AppInfoService.LogDirectory(),
                    () => WindowManager.Instance.Exit(),
                    WindowManager.Instance.Notify));
            using var profileUpdates = ProfileMode.IsIsolated ? new ProfileUpdateStub() : null;

            AppMemory.Start();

            var manager = WindowManager.Instance;
            manager.AppUrl = appUrl;

#if !DEBUG
            // The interface, its calls and its data all answer over yafm:// in this process.
            var scheme = SchemeServer.Create(Constants.DataDirectory, typeof(Program).Assembly);
            scheme.WarmUp();
            scheme.ForwardData(dataServer);
            manager.Scheme = scheme;
#endif
            manager.IconPath = AppIconFile.EnsureExtracted(typeof(Program).Assembly, Constants.DataDirectory);

            // Without a tray the window is the only way back in, so it always shows there. An
            // isolated profile never creates a tray icon, so its window starts visible as well.
            var hasTray = ProfileMode.AllowsTray(ProfileMode.IsIsolated) && manager.TrayAvailable;
            // Opening a folder or a yafm:// link is a direct user action, and so is any launch that
            // is not the logon entry (Win+E, the Start menu, an IDE). Only the logon entry obeys the
            // "start hidden" setting; everything else shows the window.
            manager.ShowMainWindowOnStartup = ProfileMode.IsIsolated
                                              || startupPaths.Count > 0
                                              || !autostart
                                              || !SettingsService.Instance.Current.StartsHidden
                                              || !hasTray;

            using var tray = ProfileMode.AllowsTray(ProfileMode.IsIsolated)
                ? CreateTray(manager.IconPath)
                : null;

            manager.MainWindowCreated += [SuppressMessage("ReSharper", "AccessToDisposedClosure")]() =>
            {
                Log.Information("The window was created after {Ms} ms", StartupClock.ElapsedMilliseconds);

                // The tray icon is a toolkit object, so it is only built once the window owns the
                // toolkit. Asked for any earlier, the request is merely queued and the answer can
                // only say that nothing exists yet - which is the answer that closes the window for
                // real instead of hiding it.
                if (OperatingSystem.IsLinux() && tray is not null)
                    StartTray(tray);
            };

            // The helper is needed from the first folder walk, but loading it does not have to hold
            // the window back: a call that needs it waits on the same static constructor.
            WarmUpNative();

            manager.CreateMainWindow();

            // Older builds took the installer formats over; put them back. Nothing on screen needs
            // the repair before the first frame, so it runs beside the window instead of holding
            // startup behind registry and file IO. An isolated profile is disposable and never
            // touches the machine's shell registrations.
            if (!ProfileMode.IsIsolated)
                _ = Task.Run(() => Try.Run(() =>
                {
                    ArchiveAssociations.RepairInstallerFormats();

                    // The same for formats this build cannot read: an extension a user double-clicks
                    // must lead to a handler that can open it.
                    ArchiveAssociations.RepairRetiredFormats();
                }).OnFailure(ex => Log.Warning(ex, "Could not repair the archive associations")));

            // Local sharing reads the stored folders and peers, then binds discovery, the encrypted
            // listener and (when a web share exists) a browser file server. None of it is needed to
            // paint the window, so it starts here instead of holding the first frame back. An
            // isolated profile never opens those listeners.
            if (!ProfileMode.IsIsolated)
                _ = Task.Run(async () =>
                    (await Try.Run(() => ShareService.Instance.InitializeAsync()))
                    .OnFailure(ex => Log.Warning(ex, "Local sharing could not start")));

            // The window is already visible at startup; these only decide what it shows. Paths that
            // arrive now are queued until the interface reports that it is listening.
            foreach (var path in startupPaths)
                manager.ShowPath(path, true);

            // The tray is built here on Windows, where it is a window-message object, and from
            // MainWindowCreated on Linux, where it is a toolkit object.
            if (!OperatingSystem.IsLinux() && tray is not null)
                StartTray(tray);

            manager.Run();

            Log.Information("Exiting");
        }
        catch (Exception ex)
        {
            // The window procedure runs native code, so a failure there surfaces here. Record it
            // before the runtime prints its own crash dialog.
            Log.Fatal(ex, "Unhandled exception");
            throw;
        }
        finally
        {
            Logging.Shutdown();
        }
    }

    /// <summary>
    ///     Starts the data routes: in process on the release scheme, or on the loopback port Vite
    ///     forwards <c>/data</c> to in a debug build.
    /// </summary>
    private static StaticServer StartDataServer()
    {
#if DEBUG
        var port = int.TryParse(Environment.GetEnvironmentVariable("YAFM_DEV_PORT"), out var configured)
            ? configured
            : 3101;
        var server = StaticServer.Start(
            Constants.DataDirectory,
            typeof(Program).Assembly,
            "Resources/wwwroot",
            (app, token) => DataHandlerRoute.Map(app, token, DataPlane.HandleAsync),
            scheme: WindowManager.AppScheme,
            useUnixSocket: false,
            port: port,
            relativeDataUrl: true);
        Log.Information("Debug data plane at {Url}", server.DataUrl);
#else
        var server = StaticServer.StartInProcess(
            Constants.DataDirectory,
            typeof(Program).Assembly,
            "Resources/wwwroot",
            (app, token) => DataHandlerRoute.Map(app, token, DataPlane.HandleAsync),
            scheme: WindowManager.AppScheme);
#endif
        DataPlane.DataUrl = server.DataUrl;
        return server;
    }

    /// <summary>
    ///     Opens the in-app picker as the whole window. The caller gets the paths through standard
    ///     output (and <c>--output</c> when given); cancelling exits with code 1.
    /// </summary>
    private static void RunPicker(PickerOptions picker)
    {
        // The dialog's own parameters, so a save that picks the wrong format can be traced back to
        // what the program asked for.
        Log.Information("Picker {Mode}: initial={Initial} name={Name} extension={Extension} filter={Filter} index={Index} types={Types}",
            picker.SaveMode ? "save" : picker.FileMode ? "file" : "folder", picker.Initial, picker.InitialName,
            picker.DefaultExtension, string.Join(';', picker.Extensions), picker.TypeIndex, picker.Types);

        using var dataServer = StartDataServer();

#if !DEBUG
        var appUrl = $"{WindowManager.AppScheme}://app/index.html?v={AppInfoService.BuildToken}";
#else
        // The same build token as the main window, so a cached document from a previous build is
        // never shown after a rebuild.
        var appUrl = $"{Constants.DevServerUrl}/index.html?v={AppInfoService.BuildToken}";
#endif
        _ = AppInfoService.Instance;
        _ = FileSystemService.Instance;

        var manager = WindowManager.Instance;
        manager.AppUrl = CliPicker.AppendTo(appUrl, picker);

#if !DEBUG
        var scheme = SchemeServer.Create(Constants.DataDirectory, typeof(Program).Assembly);
        scheme.WarmUp();
        scheme.ForwardData(dataServer);
        manager.Scheme = scheme;
#endif
        manager.IconPath = AppIconFile.EnsureExtracted(typeof(Program).Assembly, Constants.DataDirectory);
        manager.Picker = picker;

        var settings = SettingsService.Instance.Current;
        WarmUpNative();

        manager.CreateMainWindow(
            Localization.Get(picker.SaveMode ? "save_as" : picker.FileMode ? "choose_a_file" : "choose_a_folder"),
            settings.PickerWidth, settings.PickerHeight, 720, 480);

        manager.Run();
    }

    /// <summary>
    ///     Opens the rolling log where the profile lives. The shared logger always targets the real
    ///     per-user folder, so an isolated profile writes its own log instead of touching that one.
    /// </summary>
    private static void InitializeLogging() => ConfigureLogging("app");

    /// <summary>Sets up the rolling file log for one of this app's runs or helpers.</summary>
    internal static void ConfigureLogging(string prefix)
    {
        if (!ProfileMode.IsIsolated)
        {
            Logging.Initialize(Constants.Name, prefix);
            return;
        }

        Log.Logger = new LoggerConfiguration()
            .MinimumLevel.Information()
            .WriteTo.File(
                Path.Combine(Constants.LogDirectory, $"{prefix}-.log"),
                rollingInterval: RollingInterval.Day,
                retainedFileCountLimit: 7,
                shared: true)
            .CreateLogger();
    }

    /// <summary>
    ///     Loads the Rust helper off the startup path. The window, the settings and the first frame do
    ///     not need it; the first gallery scan or native thumbnail does, and waits for this same load.
    /// </summary>
    private static void WarmUpNative() =>
        _ = Task.Run(() => Try.Run(RustNative.Initialize)
            .OnFailure(ex => Log.Error(ex, "The Rust filesystem helper could not be loaded")));

    /// <summary>
    ///     Swaps the console logger for a file-only one, so a pick run's standard output carries
    ///     nothing but the chosen paths.
    /// </summary>
    private static void DetachConsole()
    {
        Log.CloseAndFlush();

        Log.Logger = new LoggerConfiguration()
            .MinimumLevel.Information()
            .WriteTo.File(
                Path.Combine(Constants.LogDirectory, "pick-.log"),
                rollingInterval: RollingInterval.Day,
                retainedFileCountLimit: 7,
                shared: true)
            .CreateLogger();

        Console.SetOut(TextWriter.Null);
        Console.SetError(TextWriter.Null);
    }

    /// <summary>
    ///     Whether the logon entry started this process. Task Scheduler owns the task launch and the
    ///     Startup folder is handled by the <c>--autostart</c> argument, so any other parent means
    ///     the user (or another program) asked for the window.
    /// </summary>
    private static bool LaunchedAtLogin() =>
        OperatingSystem.IsWindows()
        && ParentProcess.Name() is "taskhostw" or "taskhost" or "svchost" or "taskeng";

    /// <summary>Shows every path a second launch forwarded, the way Explorer reuses its window.</summary>
    private static void DispatchPaths(WindowManager manager, IReadOnlyList<string> args)
    {
        var paths = ResolvePaths(args);

        // A second launch with no folder (Win+E, the Start menu, running the exe again) asks for
        // the window, not for another tab. Show it even when the app started hidden in the tray,
        // unless the logon entry itself forwarded.
        if (paths.Count == 0)
        {
            if (!args.Contains(Constants.AutostartArgument))
                manager.ShowMainWindow();

            return;
        }

        foreach (var path in paths)
            manager.ShowPath(path);
    }

    /// <summary>One-off elevated run that toggles the flag, then exits with 0 on success.</summary>
    [SupportedOSPlatform("windows")]
    private static int RunCaseSensitivity(string[] args)
    {
        var index = Array.IndexOf(args, Constants.CaseSensitiveArgument);

        if (index < 0 || index + 2 >= args.Length)
            return 2;

        try
        {
            CaseSensitivity.Set(args[index + 1], args[index + 2] == "1");
            return 0;
        }
        catch
        {
            return 1;
        }
    }

    /// <summary>Runs a single link creation with the full administrator token, then exits.</summary>
    [SupportedOSPlatform("windows")]
    private static int RunCreateLink(string[] args)
    {
        var index = Array.IndexOf(args, Constants.CreateLinkArgument);
        if (index < 0 || index + 3 >= args.Length)
            return 2;

        var result = FileLinkCreation.Create(args[index + 1], args[index + 2], args[index + 3], true);
        return result.Ok ? 0 : 1;
    }

    /// <summary>Creates or deletes the Windows logon task with the helper's administrator token.</summary>
    [SupportedOSPlatform("windows")]
    private static int RunStartupTask(string[] args)
    {
        if (ProfileMode.IsIsolated)
            return 1;

        var index = Array.IndexOf(args, Constants.StartupTaskArgument);
        if (index < 0 || index + 1 >= args.Length)
            return 2;

        var executable = Environment.ProcessPath;
        if (executable is null)
            return 1;

        var create = args[index + 1] == "create";
        var user = index + 2 < args.Length && args[index + 2].Length > 0
            ? args[index + 2]
            : WindowsIdentity.GetCurrent().Name;
        string? definition = null;

        try
        {
            var start = new ProcessStartInfo("schtasks")
            {
                UseShellExecute = false,
                CreateNoWindow = true

                // Process.Run refuses RedirectStandardOutput/Error; the exit code is all this
                // helper reports, so the streams are left alone.
            };

            if (create)
            {
                // schtasks's /TR option drops the arguments when the command is quoted, and it
                // cannot write the logon delay or the battery settings at all, so the task is
                // described in its own XML instead.
                definition = WriteStartupTaskXml(executable, user);

                foreach (var argument in new[]
                         {
                             "/Create", "/TN", Constants.Name, "/XML", definition, "/F"
                         })
                    start.ArgumentList.Add(argument);
            }
            else
            {
                foreach (var argument in new[]
                         {
                             "/Delete", "/TN", Constants.Name, "/F"
                         })
                    start.ArgumentList.Add(argument);
            }

            return Process.Run(start).ExitCode;
        }
        catch
        {
            return 1;
        }
        finally
        {
            if (definition is not null)
                Try.Run(() => File.Delete(definition));
        }
    }

    /// <summary>
    ///     Writes the logon task for the current user: the trigger only fires for that user, the app
    ///     starts with the quiet-logon argument, and a short delay keeps it away from the busiest
    ///     part of the logon. Running on battery must not stop it, and it has no time limit.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static string WriteStartupTaskXml(string executable, string user)
    {
        XNamespace ns = "http://schemas.microsoft.com/windows/2004/02/mit/task";

        var document = new XDocument(
            new XDeclaration("1.0", "UTF-16", null),
            new XElement(ns + "Task", new XAttribute("version", "1.3"),
                new XElement(ns + "RegistrationInfo",
                    new XElement(ns + "Description", $"{Constants.DisplayName} at logon")),
                new XElement(ns + "Triggers",
                    new XElement(ns + "LogonTrigger",
                        new XElement(ns + "Enabled", "true"),
                        new XElement(ns + "UserId", user),
                        new XElement(ns + "Delay", "PT20S"))),
                new XElement(ns + "Principals",
                    new XElement(ns + "Principal",
                        new XElement(ns + "UserId", user),
                        new XElement(ns + "LogonType", "InteractiveToken"),
                        new XElement(ns + "RunLevel", "LeastPrivilege"))),
                new XElement(ns + "Settings",
                    new XElement(ns + "MultipleInstancesPolicy", "IgnoreNew"),
                    new XElement(ns + "DisallowStartIfOnBatteries", "false"),
                    new XElement(ns + "StopIfGoingOnBatteries", "false"),
                    new XElement(ns + "AllowHardTerminate", "true"),
                    new XElement(ns + "StartWhenAvailable", "true"),
                    new XElement(ns + "RunOnlyIfNetworkAvailable", "false"),
                    new XElement(ns + "IdleSettings",
                        new XElement(ns + "Duration", "PT10M"),
                        new XElement(ns + "WaitTimeout", "PT1H"),
                        new XElement(ns + "StopOnIdleEnd", "true"),
                        new XElement(ns + "RestartOnIdle", "false")),
                    new XElement(ns + "AllowStartOnDemand", "true"),
                    new XElement(ns + "Enabled", "true"),
                    new XElement(ns + "Hidden", "false"),
                    new XElement(ns + "RunOnlyIfIdle", "false"),
                    new XElement(ns + "DisallowStartOnRemoteAppSession", "false"),
                    new XElement(ns + "UseUnifiedSchedulingEngine", "true"),
                    new XElement(ns + "WakeToRun", "false"),
                    new XElement(ns + "ExecutionTimeLimit", "PT0S"),
                    new XElement(ns + "Priority", "7")),
                new XElement(ns + "Actions",
                    new XElement(ns + "Exec",
                        new XElement(ns + "Command", executable),
                        new XElement(ns + "Arguments", Constants.AutostartArgument),
                        new XElement(ns + "WorkingDirectory", Path.GetDirectoryName(executable) ?? "")))));

        var path = Path.Combine(Constants.TempDirectory, $"yafm-task-{Guid.NewGuid():N}.xml");
        using var writer = new StreamWriter(path, false, new UnicodeEncoding(false, true));
        document.Save(writer);
        return path;
    }

    /// <summary>
    ///     The body of the elevated helper run: writes the leftover recycle-bin records only an
    ///     administrator can see to a JSON file (and deletes them when asked). Nothing else happens —
    ///     no window, no tray.
    /// </summary>
    /// <summary>Runs the isolated PDF renderer and exits; the main window never loads PDFium.</summary>
    private static void RunPdfPreview(string[] args)
    {
        var index = Array.IndexOf(args, Constants.PdfPreviewArgument);
        if (index < 0 || index + 2 >= args.Length)
        {
            Environment.ExitCode = 2;
            return;
        }

        try
        {
            Environment.ExitCode = PdfPreview.TryRender(args[index + 1], args[index + 2]) ? 0 : 1;
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine(ex);
            Environment.ExitCode = 1;
        }
    }

    /// <summary>
    ///     Prints one page of a folder's listing block and exits. The block is written by the library
    ///     and read back the same way, so this is the quickest way to see whether a layout change broke
    ///     the data plane — no window, no web view.
    /// </summary>
    private static int RunListingDump(string[] args)
    {
        var index = Array.IndexOf(args, Constants.ListingDumpArgument);
        if (index < 0)
            return 2;

        if (OperatingSystem.IsWindows())
            AttachConsole(AttachParent);

        // Archive detection asks the native helper; without it, a folder holding archives would fail.
        Try.Run(RustNative.Initialize);

        var exitCode = ListingDump
            .RunAsync(ListingSource.Instance, args[(index + 1)..], Console.Out)
            .GetAwaiter().GetResult();

        Console.Out.Flush();
        return exitCode;
    }

    /// <summary><c>ATTACH_PARENT_PROCESS</c>: a WinExe has no console of its own.</summary>
    private const uint AttachParent = 0xFFFFFFFF;

    [SupportedOSPlatform("windows")]
    [LibraryImport("kernel32.dll", SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool AttachConsole(uint processId);

    private static async Task RunOrphansReportAsync(string[] args)
    {
        ConfigureLogging("cleanup");

        try
        {
            var allAccounts = args.Contains(Constants.AllAccountsArgument);
            var listing = allAccounts ? RecycleListing.AllAccounts : RecycleListing.Orphans;
            var entries = await RecycleBin.ListAsync(listing);
            var index = Array.IndexOf(args, Constants.OrphansReportArgument);

            if (index >= 0 && index + 1 < args.Length)
                await File.WriteAllTextAsync(args[index + 1], RecycleReportJson(entries));
        }
        catch (Exception exception)
        {
            Log.Error(exception, "The recycle bin report could not be produced");
            Environment.ExitCode = 1;
        }
        finally
        {
            Logging.Shutdown();
        }
    }

    /// <summary>
    ///     Serializes an elevated recycle-bin report. The listing is a read-only wrapper around the
    ///     sorted rows, so copying it to a List keeps the serializer's declared collection type.
    /// </summary>
    internal static string RecycleReportJson(IReadOnlyList<RecycleEntry> entries) =>
        JsonSerializer.Serialize(entries.ToList(), AppJsonContext.Default.ListRecycleEntry);

    /// <summary>
    ///     Opens every http(s) argument in the default browser, like <c>explorer https://…</c>. True
    ///     when there was nothing else to open, so the process can exit without a window.
    /// </summary>
    private static bool TryOpenExternalUrls(IEnumerable<string> args)
    {
        var arguments = args.ToList();
        var urls = arguments.Where(IsExternalUrl).ToList();

        if (urls.Count == 0)
            return false;

        foreach (var url in urls)
            Try.Run(() => SystemLauncher.Open(url))
                .OnFailure(ex => Log.Warning(ex, "Could not open {Url}", url));

        return !arguments.Any(argument => !argument.StartsWith('-') && !IsExternalUrl(argument));
    }

    private static bool IsExternalUrl(string value) =>
        Uri.TryCreate(value, UriKind.Absolute, out var uri)
        && (uri.Scheme == Uri.UriSchemeHttp || uri.Scheme == Uri.UriSchemeHttps);

    /// <summary>
    ///     Explorer-style command line: every non-flag argument is a file or folder to show. A file
    ///     opens its containing folder until the interface can select it.
    /// </summary>
    internal static List<string> ResolvePaths(IEnumerable<string> args)
    {
        var paths = new List<string>();

        foreach (var raw in args)
        {
            var arg = raw;

            if (arg.Length == 0 || arg.StartsWith('-'))
                continue;

            // "yafm file:///home/me/Downloads" is the same as passing the path itself.
            if (arg.StartsWith("file://", StringComparison.OrdinalIgnoreCase)
                && Uri.TryCreate(arg, UriKind.Absolute, out var file) && file.IsFile)
                arg = file.LocalPath;

            // yafm:// links arrive as the only argument when the shell opens one; the interface
            // knows how to parse them, so they are passed through untouched.
            if (arg.StartsWith(Constants.ViewScheme, StringComparison.OrdinalIgnoreCase))
            {
                paths.Add(arg);
                continue;
            }

            var full = Try.Run(() => Path.GetFullPath(arg)).GetOrNull();
            if (full is null || paths.Contains(full, PathComparison.Comparer))
                continue;

            if (Directory.Exists(full))
                paths.Add(full);
            else if (File.Exists(full) && Path.GetDirectoryName(full) is { } directory)
                // An archive is shown as its own folder; anything else opens where it lives.
                paths.Add(Archives.IsArchive(full) ? full : directory);
            else
                Log.Warning("Ignoring {Arg}: no such file or folder", arg);
        }

        return paths;
    }

    /// <summary>
    ///     Starts the tray icon and records whether it exists, so closing the window only hides it when
    ///     there is really something to restore it from.
    /// </summary>
    /// <remarks>
    ///     The icon is native, so it has to be built on the thread that owns the window: it reports
    ///     clicks through that window's message queue. Call it once that window exists — a request
    ///     made while the toolkit is still starting is only queued, and its answer says the icon is
    ///     not there yet. The answer can be kept because the icon is built exactly once and never
    ///     changes afterwards, so the state it reports is the state the close handler will see.
    /// </remarks>
    private static void StartTray(ITrayIcon tray)
    {
        var manager = WindowManager.Instance;
        var started = tray.Start();
        manager.CloseToTray = started;
        manager.SetTrayAvailable(started);

        if (started)
            Log.Information("Tray icon shown");
        else
            Log.Warning("The tray icon could not be created; closing the window closes the app");

        // Starting hidden is only safe when the tray can bring the window back.
        if (!started && !manager.ShowMainWindowOnStartup)
            manager.ShowMainWindow();
    }

    /// <summary>The platform's tray icon, or a no-op stand-in when there is none.</summary>
    private static ITrayIcon CreateTray(string? iconPath)
    {
        var manager = WindowManager.Instance;

        return TrayIconFactory.CreateStandard(
            Constants.Name,
            Constants.WindowTitle,
            iconPath,
            Localization.Get("open"),
            Localization.Get("settings"),
            Localization.Get("exit"),
            () => manager.ShowMainWindow(),
            () => manager.ShowMainWindow($"{Constants.ViewScheme}settings"),
            manager.Exit,
            manager.ReloadWebView,
            Localization.Get("reload_interface"));
    }
}