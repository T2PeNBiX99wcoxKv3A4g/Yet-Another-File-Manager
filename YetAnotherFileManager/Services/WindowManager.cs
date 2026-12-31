using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text.Json;
using Photino.NET;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Hosting;
using PhotinoNetUtils.Interop;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Platform;
using PhotinoNetUtils.Services;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Owns the main Photino window and the message loop: creation, hiding to the tray and bringing
///     it back. Transient windows (the picker, the floating file tray and the share prompt) are
///     secondary windows of the same process.
/// </summary>
[Singleton]
internal partial class WindowManager
{
    /// <summary>Paths and show requests that arrived before the interface was listening.</summary>
    private readonly PathNavigationState _paths = new();

    /// <summary>
    ///     The payloads announced by a ping, kept by event type until the page asks for them. A ping
    ///     itself never carries data, so a busy folder cannot put its rows on the window's channel.
    /// </summary>
    private readonly Dictionary<string, List<PingPageItem>> _pingJournal = new(StringComparer.Ordinal);
    private readonly Dictionary<string, long> _pingSequence = new(StringComparer.Ordinal);
    private readonly Lock _pingGate = new();

    /// <summary>How many payloads one event type keeps for a page that fell behind.</summary>
    private const int PingJournalCapacity = 512;

    private bool _allowClose;

    /// <summary>Whether the main page reported keyboard focus; the host combines it with the pickers.</summary>
    private bool _mainFocused = true;

    /// <summary>Whether the main window is hidden to the tray or waiting to be shown.</summary>
    private bool _mainHidden;

    /// <summary>Whether the main window is minimized.</summary>
    private bool _mainMinimized;

    /// <summary>Set once minimizing asked the page suspension to drop the hidden page.</summary>
    private bool _minimizeSuspended;

    /// <summary>The activity last pushed to the main page and native services.</summary>
    private bool? _lastMainActivity;

    /// <summary>Set once the interface has reported ready, so the startup timing is logged once.</summary>
    private bool _readyLogged;

    /// <summary>Set when the window should stay hidden until its web view has rendered.</summary>
    private bool _hideWhenRendered;

    private PhotinoWindow? _mainWindow;

    private WebViewRecovery? _webViewRecovery;

    /// <summary>Cancels an earlier resume-report retry loop once a newer prompt or app.ready arrives.</summary>
    private int _reportInGeneration;

    /// <summary>
    ///     How long the main window may stay hidden before its page is dropped. A window that comes
    ///     back within it is exactly as fast as before; one left in the tray gives the page's memory
    ///     back after a minute instead of holding it.
    /// </summary>
    private static readonly TimeSpan SuspendDelay = TimeSpan.FromMinutes(1);

    private PageSuspension? _pageSuspension;

    /// <summary>
    ///     The web view folder the main window will use. It is chosen once because a prewarm has to
    ///     name the exact folder the window is created with, or a second environment is started.
    /// </summary>
    private static string? _mainWebViewPath;

    /// <summary>The picker windows this process is showing, keyed by the window that sent the call.</summary>
    private readonly Lock _pickerGate = new();
    private readonly Dictionary<PhotinoWindow, PickerSession> _pickerWindows =
        new(ReferenceEqualityComparer.Instance);

    /// <summary>One picker window and the <c>pick.open</c> call waiting for its answer.</summary>
    private sealed class PickerSession(PickerOptions options)
    {
        public PickerOptions Options { get; } = options;

        /// <summary>Completes with the chosen paths, or empty when the window was closed.</summary>
        public TaskCompletionSource<PickOpenPayload> Result { get; } =
            new(TaskCreationOptions.RunContinuationsAsynchronously);

        public bool Completed { get; set; }

        /// <summary>Set once the picker page reports ready; a push cannot be sent before that.</summary>
        public bool Ready { get; set; }

        /// <summary>Whether this picker page has keyboard focus; never throttles the main window while true.</summary>
        public bool Focused { get; set; } = true;

        /// <summary>Whether the picker window is minimized.</summary>
        public bool Minimized { get; set; }

        /// <summary>The activity last pushed to this picker page.</summary>
        public bool? SentActivity { get; set; }
    }

    private WindowManager()
    {
        WebViewEvents.Ready += OnWebViewReady;
        SettingsService.Instance.Changed += _ => UpdateActivity();
    }

    /// <summary>
    ///     Starts the browser environment before the window exists, so WebView2 (or WebKit) brings
    ///     itself up while the settings, the services and the tray are still being prepared. The
    ///     constructor then attaches to that environment instead of starting one of its own.
    /// </summary>
    internal void Prewarm()
    {
        if (Picker is not null)
            return;

        _mainWebViewPath = WebViewCache.Prepare(Constants.DataDirectory, AppInfoService.BuildToken);

        var warmed = PhotinoWindow.Prewarm(new PhotinoPrewarmOptions
        {
            TemporaryFilesPath = _mainWebViewPath,
            // The window registers this scheme even in a debug build, where the page itself comes
            // from the Vite server, so the prewarmed environment has to name it too.
            CustomSchemes = [AppScheme],
        });

        Log.Information("Browser prewarmed: {Warmed}", warmed);
    }

    /// <summary>
    ///     Starts the browser environment a command-line picker will use while the rest of its
    ///     process is still starting. The profile and scheme have to match the window exactly.
    /// </summary>
    internal void PrewarmPicker()
    {
        var warmed = PhotinoWindow.Prewarm(new PhotinoPrewarmOptions
        {
            TemporaryFilesPath = PickerWebViewDataPath,
            CustomSchemes = [AppScheme]
        });

        Log.Information("Picker browser prewarmed: {Warmed}", warmed);
    }

    /// <summary>
    ///     The web view folder a command-line picker uses. Its own process cannot share the main
    ///     window's profile, so it gets one. An in-process picker uses the main window's environment.
    /// </summary>
    internal static string PickerWebViewDataPath =>
        Path.Combine(Constants.DataDirectory, "webview-picker");

    /// <summary>
    ///     Set only in a command line pick run. The interface answers <c>pick.submit</c> or
    ///     <c>pick.cancel</c>, this instance writes the result, and the window closes.
    /// </summary>
    public PickerOptions? Picker { get; set; }

    /// <summary>
    ///     Whether the interface has to paint the window's rounded corners, because the platform leaves
    ///     an undecorated window without a frame (Linux).
    /// </summary>
    public bool DrawsWindowCorners { get; private set; }

    /// <summary>Address the window loads the interface from, set before the window is created.</summary>
    public string AppUrl { get; set; } = "";

    /// <summary>The scheme the page is served from, for example <c>yafm</c>.</summary>
    public const string AppScheme = "yafm";

    /// <summary>
    ///     Answers the interface, its calls and its data over <see cref="AppScheme" />. Set before the
    ///     window is created; a debug build leaves it null because the page comes from Vite.
    /// </summary>
    public SchemeServer? Scheme { get; set; }

    /// <summary>Whether the window is shown at startup instead of hiding to the tray.</summary>
    public bool ShowMainWindowOnStartup { get; set; } = true;

    /// <summary>Path to the extracted icon for the window, or null to keep the default.</summary>
    public string? IconPath { get; set; }

    /// <summary>
    ///     Whether closing the window hides it. Set once the tray reports whether it was really
    ///     created, so a missing tray can never leave the window hidden with no way back.
    /// </summary>
    public bool CloseToTray { get; set; }

    /// <summary>
    ///     Whether a tray icon is available: the platform's capability before the tray is started,
    ///     and the tray's own answer afterwards. The settings page hides tray-only switches when
    ///     this is false.
    /// </summary>
    public bool TrayAvailable { get; private set; } = TrayIconFactory.IsSupported;

    /// <summary>Records the tray's real answer and tells the interface when it changed.</summary>
    public void SetTrayAvailable(bool available)
    {
        if (TrayAvailable == available)
            return;

        TrayAvailable = available;
        Notify("app.tray.changed", new TrayAvailablePayload(available));
    }

    /// <summary>The main window's native handle, or zero before the window exists.</summary>
    public IntPtr WindowHandle => _mainWindow?.WindowHandle ?? IntPtr.Zero;

    /// <summary>Raised once the window's native handle exists (the message loop is about to start).</summary>
    public event Action? MainWindowCreated;

    /// <summary>True once the interface reported <c>app.ready</c>, the first moment a push can land.</summary>
    public bool IsWebViewReady => _paths.PageReady;

    /// <summary>The native window, for a child window such as the share approval prompt.</summary>
    internal PhotinoWindow? MainWindow => _mainWindow;

    /// <summary>The shared browser profile both the main page and the floating file tray use.</summary>
    internal string MainWebViewPath =>
        _mainWebViewPath ?? WebViewCache.Prepare(Constants.DataDirectory, AppInfoService.BuildToken);

    /// <summary>
    ///     Runs when the interface reports <c>app.ready</c>: the window commands and the events the
    ///     library queues are its business, this only catches up on the paths that arrived early.
    /// </summary>
    private void OnWebViewReady()
    {
        var ready = _paths.PageReportedReady();
        Interlocked.Increment(ref _reportInGeneration);

        // The recycle bin changes outside the app; the watcher lets its page refresh on a ping.
        // An isolated profile stays off the real machine's recycle-bin watchers.
        if (!ProfileMode.IsIsolated)
            _ = Task.Run(RecycleBin.StartWatching);

        if (!_readyLogged)
        {
            _readyLogged = true;
            Log.Information("The interface reported ready after {Ms} ms", Program.StartupClock.ElapsedMilliseconds);
        }

        // Flushing sends a web message, which has to happen on the UI thread, and the show/hide
        // decision is made in the same UI turn so a path arriving right now cannot be hidden after
        // it was opened or shown right after the ready handler hid the window.
        RunOnMainWindow(() =>
        {
            FlushReadyPaths(ready);

            if (ready.ShouldShow)
                Show(_mainWindow!);
            else
                HideWhenRendered();
        });

        // A reloaded or resumed page needs the current state even when it did not change.
        UpdateActivity(force: true);
    }

    /// <summary>
    ///     Freezes the page for a moment so WebView2 gives back renderer memory, then resumes it.
    ///     Windows only: the other platforms have no way to freeze a visible page without a reload.
    /// </summary>
    public bool ReleasePageMemory()
    {
        if (!OperatingSystem.IsWindows() || _mainWindow is not { } window)
            return false;

        var suspended = false;

        RunOnMainWindow(() =>
        {
            WebViewEvents.Hold();
            _paths.PageSuspended();

            Try.Run(() => suspended = window.SetPageSuspended(true) == PhotinoPageState.Done)
                .OnFailure(ex => Log.Debug(ex, "Could not suspend the page for a memory trim"));

            if (suspended)
                return;

            _paths.SetPageReady(true);
            AskInterfaceToReportIn();
        });

        if (!suspended)
            return false;

        _ = Task.Delay(TimeSpan.FromSeconds(2)).ContinueWith(_ => RunOnMainWindow(() =>
        {
            Try.Run(() => window.SetPageSuspended(false))
                .OnFailure(ex => Log.Debug(ex, "Could not resume the page after a memory trim"));

            _paths.SetPageReady(true);
            AskInterfaceToReportIn();
        }), TaskScheduler.Default);

        return true;
    }

    /// <summary>
    ///     A resumed page has to report in before anything is pushed: a frozen one (Windows) answers
    ///     at once, a dropped one (Linux) when it has loaded again.
    /// </summary>
    private void AskInterfaceToReportIn()
    {
        var generation = Interlocked.Increment(ref _reportInGeneration);
        _ = ReportInAsync(generation);
    }

    /// <summary>
    ///     Keeps prompting a resumed page until its <c>app.ready</c> arrives. Resuming WebView2 can
    ///     discard the first web message while the renderer wakes, and a lost prompt used to leave
    ///     the event queue held and the interface permanently marked inactive.
    /// </summary>
    private async Task ReportInAsync(int generation)
    {
        const int attempts = 20;

        var message = Try.Run(() => NativeBridge.SerializeEvent("app.resume")).GetOrNull();
        if (message is null)
            return;

        for (var attempt = 0; attempt < attempts; attempt++)
        {
            if (generation != Volatile.Read(ref _reportInGeneration) || _mainWindow is not { } window)
                return;

            Try.Run(() => window.Invoke(() => window.SendWebMessage(message)))
                .OnFailure(ex => Log.Debug(ex, "Could not ask the interface to report in"));

            // ReleasePageMemory already marks the page ready before asking for a repaint sync;
            // a suspended page reports in through OnWebViewReady after its app.ready arrives.
            if (_paths.PageReady)
                return;

            await Task.Delay(attempt == 0 ? 250 : 350).ConfigureAwait(false);
            if (generation != Volatile.Read(ref _reportInGeneration) || _paths.PageReady)
                return;
        }

        Log.Warning("The resumed interface did not report ready after {Attempts} prompts", attempts);
    }

    [NativeMessage("app.navigate.done")]
    private NativeResponse? NavigateDone(NativeContext context)
    {
        var done = context.Payload<PathPayload>()?.Path;
        Log.Information("Startup path acknowledged: {Path}", done ?? "(all)");
        _paths.Acknowledge(done);

        return null;
    }

    [NativeMessage("pick.submit")]
    private async Task<NativeResponse?> SubmitPickAsync(NativeContext context)
    {
        var result = context.Payload<PickResultRequest>();

        if (SessionOf(context.Window) is { } session)
        {
            ClosePicker(session, result?.Paths ?? [], result?.Extension);
            return null;
        }

        if (Picker is { } picker && ReferenceEquals(context.Window, _mainWindow))
        {
            await CliPicker.CompleteAsync(picker, result?.Paths ?? [], result?.Type, result?.Extension);
            Exit();
        }

        return null;
    }

    [NativeMessage("pick.cancel")]
    private NativeResponse? CancelPick(NativeContext context)
    {
        if (SessionOf(context.Window) is { } session)
        {
            ClosePicker(session, []);
            return null;
        }

        if (Picker is { } cancelled && ReferenceEquals(context.Window, _mainWindow))
        {
            CliPicker.Cancel(cancelled);
            Exit();
        }

        return null;
    }

    /// <summary>The picker page asks for its own parameters once it has loaded.</summary>
    [NativeMessage("app.ready")]
    private NativeResponse? PickerReady(NativeContext context)
    {
        if (SessionOf(context.Window) is { } session)
        {
            session.Ready = true;
            session.SentActivity = null;
            UpdateActivity();
        }

        return null;
    }

    /// <summary>Whether the page has keyboard focus; focus from a picker keeps the main window active.</summary>
    [NativeMessage("app.focus")]
    private NativeResponse? PageFocus(NativeContext context)
    {
        var focused = context.Payload<AppFocusPayload>()?.Focused ?? false;

        if (SessionOf(context.Window) is { } session)
        {
            if (session.Focused == focused)
                return null;

            session.Focused = focused;
        }
        else if (ReferenceEquals(context.Window, _mainWindow))
        {
            if (_mainFocused == focused)
                return null;

            _mainFocused = focused;
        }
        else
            return null;

        UpdateActivity();
        return null;
    }

    /// <summary>
    ///     Whether the main window is active, updates native background work and tells the pages.
    ///     A focused in-process picker keeps the main window active: opening it is not losing focus.
    /// </summary>
    private void UpdateActivity(bool force = false)
    {
        if (_mainWindow is null)
            return;

        var enabled = SettingsService.Instance.Current.ReducesUsageInBackground;
        bool anyPickerFocused;
        List<(PhotinoWindow Window, PickerSession Session, bool Active)> pickers = [];

        lock (_pickerGate)
        {
            anyPickerFocused = _pickerWindows.Values.Any(session =>
                !session.Completed && session.Focused && !session.Minimized);

            foreach (var pair in _pickerWindows)
            {
                // A shown picker is a transient dialog opened over another app. Its window can sit
                // inside the foreground app's rectangle; minimizing is the only state that really
                // hides it from the person using it.
                var active = !enabled || !pair.Value.Minimized;
                pickers.Add((pair.Key, pair.Value, active));
            }
        }

        // Animations pause only when the window really cannot be seen: hidden, minimized, or
        // completely covered by another app's window. An unfocused window still visible beside
        // another app keeps running, and an open picker counts as the app still being in view.
        // A command-line picker is the main window of its own process but has the same dialog
        // role; the foreground app's rectangle must not mark it covered while it is shown.
        var pickerMain = Picker is not null;
        var mainActive = !enabled
                         || (!_mainHidden && !_mainMinimized
                             && (pickerMain || _mainFocused || anyPickerFocused
                                 || !IsCoveredByOtherApp(_mainWindow)));

        if (!enabled && _minimizeSuspended && !_mainHidden)
        {
            _minimizeSuspended = false;
            RunOnMainWindow(() => Try.Run(() => _pageSuspension?.Shown()));
        }
        else if (enabled && _mainMinimized && !_mainHidden && !_minimizeSuspended)
        {
            _minimizeSuspended = true;
            RunOnMainWindow(() => Try.Run(() => _pageSuspension?.Hidden()));
        }

        if (force || _lastMainActivity != mainActive)
        {
            _lastMainActivity = mainActive;
            AppActivity.Instance.SetActive(mainActive);
            Notify("app.activity", new AppActivityPayload(mainActive));
        }

        foreach (var (window, session, active) in pickers)
        {
            if (!session.Ready || session.SentActivity == active)
                continue;

            session.SentActivity = active;
            Try.Run(() => SendPing(window, "app.activity", new AppActivityPayload(active)))
                .OnFailure(ex => Log.Debug(ex, "Could not send the picker activity"));
        }
    }

    private void OnMainFocusChanged(bool focused)
    {
        if (_mainFocused == focused)
            return;

        _mainFocused = focused;
        UpdateActivity();
    }

    private void OnMainMinimized()
    {
        _mainMinimized = true;
        TrayWindowService.Instance.SuspendForMain();

        if (SettingsService.Instance.Current.ReducesUsageInBackground && !_mainHidden)
        {
            _minimizeSuspended = true;
            RunOnMainWindow(() => Try.Run(() => _pageSuspension?.Hidden()));
        }

        UpdateActivity();
    }

    private void OnMainRestored()
    {
        _mainMinimized = false;
        _mainHidden = false;
        _mainFocused = true;

        if (_minimizeSuspended)
        {
            _minimizeSuspended = false;
            RunOnMainWindow(() => Try.Run(() => _pageSuspension?.Shown()));
        }

        TrayWindowService.Instance.ResumeForMain();
        UpdateActivity(force: true);
    }

    /// <summary>
    ///     Whether another app's foreground window completely covers this window. Side-by-side or
    ///     partly visible windows stay visible, so their animations keep running.
    /// </summary>
    private bool IsCoveredByOtherApp(PhotinoWindow window)
    {
        if (!OperatingSystem.IsWindows())
            return false;

        var foreground = GetForegroundWindow();
        if (foreground == IntPtr.Zero
            || foreground == GetDesktopWindow()
            || foreground == GetShellWindow())
            return false;

        _ = GetWindowThreadProcessId(foreground, out var processId);
        if (processId == (uint)Environment.ProcessId)
            return false;

        if (!GetWindowRect(foreground, out var front) || !GetWindowRect(window.WindowHandle, out var own))
            return false;

        return front.Left <= own.Left && front.Top <= own.Top
                                         && front.Right >= own.Right && front.Bottom >= own.Bottom;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct WindowRect
    {
        public int Left;
        public int Top;
        public int Right;
        public int Bottom;
    }

    [LibraryImport("user32.dll")]
    private static partial IntPtr GetForegroundWindow();

    [LibraryImport("user32.dll")]
    private static partial IntPtr GetDesktopWindow();

    [LibraryImport("user32.dll")]
    private static partial IntPtr GetShellWindow();

    [LibraryImport("user32.dll")]
    private static partial uint GetWindowThreadProcessId(IntPtr window, out uint processId);

    [LibraryImport("user32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool GetWindowRect(IntPtr window, out WindowRect rect);

    /// <summary>
    ///     Where the main and this picker window sit, so the picker can line its wallpaper up with
    ///     the main window's. A command-line picker has no main window and gets null.
    /// </summary>
    [NativeMessage("window.backdrop")]
    private NativeResponse? Backdrop(NativeContext context)
    {
        if (_mainWindow is not { } main || context.Window is not { } picker || SessionOf(picker) is null)
            return context.Reply("window.backdrop.result", null);

        return context.Reply("window.backdrop.result",
            new PickerBackdropPayload(BoundsOf(main), BoundsOf(picker)));
    }

    private static WindowBoundsPayload BoundsOf(PhotinoWindow window)
    {
        var location = window.Location;
        var size = window.Size;

        return new WindowBoundsPayload(location.X, location.Y, size.Width, size.Height);
    }

    /// <summary>The window's answer to the "run as administrator?" question.</summary>
    [NativeMessage("fs.elevation.answer")]
    private NativeResponse? AnswerElevation(NativeContext context)
    {
        var answer = context.Payload<ElevationAnswerPayload>();
        ElevationPrompt.Answer(answer?.Token, answer?.Allow ?? false);

        return null;
    }

    [NativeMessage("pick.open")]
    private async Task<NativeResponse?> OpenPickAsync(NativeContext context) =>
        context.Reply("pick.open.result", await OpenPickerAsync(context.Payload<PickOpenRequest>()));

    /// <summary>
    ///     The dialog this window is showing. The page asks once it is loaded instead of reading a
    ///     URL: a browser's upload dialog names seventy types, which is more than the web view takes.
    /// </summary>
    [NativeMessage("picker.request")]
    private NativeResponse PickerRequest(NativeContext context)
    {
        var options = SessionOf(context.Window)?.Options
                      ?? (ReferenceEquals(context.Window, _mainWindow) ? Picker : null);

        return context.Reply("picker.request.result", options is null
            ? null
            : new PickerWindowRequest(
                options.SaveMode ? "save" : options.FileMode ? "file" : "folder",
                options.Multiple,
                options.Extensions,
                options.Types,
                options.TypeIndex,
                options.Initial,
                options.InitialName,
                options.DefaultExtension,
                options.LastType));
    }


    /// <summary>
    ///     Sends an event to the interface. The library holds it until the page reports ready and
    ///     logs a failure: a view may be gone, and that is not this service's problem.
    /// </summary>
    /// <remarks>
    ///     The message is a ping: any payload is queued and the page fetches it with
    ///     <c>app.ping.pending</c>. An empty <see cref="OkPayload" /> says the page should reload the
    ///     state it already knows how to ask for, so it queues nothing.
    /// </remarks>
    public void Notify(string type, object? data)
    {
        // The update service's progress and changelog are read by the shared bridge hooks straight
        // from the event, and there is no request that could return them again; everything else
        // travels as a ping with its payload waiting in the journal.
        if (type is "update.progress" or "update.changelog")
        {
            WebViewEvents.Notify(type, data);
            return;
        }

        RecordPing(type, data);
        WebViewEvents.Notify(type);

        // A folder ping is about a place, not about a window: a picker showing that place has to hear
        // about it too, or its list stays as it was when it opened. Each page filters by its own path.
        if (type is "fs.changed" or "fs.measure" or "fs.archive.encrypted")
            foreach (var window in PickerWindows())
                Push(window, type);
    }

    /// <summary>The picker windows of this process, so a broadcast does not hold the lock while sending.</summary>
    private PhotinoWindow[] PickerWindows()
    {
        lock (_pickerGate)
            return [.. _pickerWindows.Keys];
    }

    /// <summary>Queues the payload behind a ping, so only the ping itself travels through the window.</summary>
    private void RecordPing(string type, object? data)
    {
        if (data is null or OkPayload)
            return;

        var json = Try.Run(() =>
        {
            using var message = JsonDocument.Parse(NativeBridge.SerializeEvent(type, data));
            return message.RootElement.TryGetProperty("data", out var payload) ? payload.GetRawText() : null;
        }).GetOrNull();

        if (json is null)
            return;

        lock (_pingGate)
        {
            var sequence = _pingSequence.GetValueOrDefault(type) + 1;
            _pingSequence[type] = sequence;

            if (!_pingJournal.TryGetValue(type, out var entries))
                _pingJournal[type] = entries = [];

            entries.Add(new(sequence, json));
            if (entries.Count > PingJournalCapacity)
                entries.RemoveRange(0, entries.Count - PingJournalCapacity);
        }
    }

    /// <summary>The payloads queued after the page's cursor, so every listener can catch up.</summary>
    [NativeMessage("app.ping.pending")]
    private NativeResponse PendingPings(NativeContext context)
    {
        var request = context.Payload<PingPageRequest>();
        var type = request?.Type ?? "";
        var since = request?.Since ?? 0;

        List<PingPageItem> items;
        long version;

        lock (_pingGate)
        {
            version = _pingSequence.GetValueOrDefault(type);
            items = _pingJournal.TryGetValue(type, out var entries)
                ? entries.Where(entry => entry.Seq > since).ToList()
                : [];
        }

        return context.Reply("app.ping.pending.result", new PingPagePayload(version, items));
    }

    public void CreateMainWindow(
        string title = Constants.WindowTitle,
        int width = 1280,
        int height = 800,
        int minWidth = 860,
        int minHeight = 520)
    {
        // The shared helper drops the profile when this build is not the one that filled it, so an
        // upgrade never keeps serving the previous interface from the web view's own cache. A
        // picker keeps its own folder and has no marker. A prewarmed profile is reused, because the
        // environment it started only answers for that exact folder.
        var webViewPath = Picker is null
            ? _mainWebViewPath ?? WebViewCache.Prepare(Constants.DataDirectory, AppInfoService.BuildToken)
            : PickerWebViewDataPath;

        var window = new PhotinoWindow()
            // The native layer prints every property setter and message it handles. That is useful
            // while debugging, but it floods the log with JSON payloads in a release build.
            .SetLogVerbosity(Constants.IsDebugMode && Picker is null ? 3 : 0)
            .SetTitle(title)
            .SetTemporaryFilesPath(webViewPath)
            // Photino drops a Start Menu shortcut for toast registration. That is wanted for the
            // main window, but a transient picker must not leave one named after its title.
            // An isolated profile also stays out of the Start Menu shortcut notifications register.
            .SetNotificationsEnabled(Picker is null && !ProfileMode.IsIsolated)
            .SetUseOsDefaultSize(false)
            .SetUseOsDefaultLocation(false)
            .SetSize(new(width, height))
            .SetMinSize(minWidth, minHeight)
            .Center()
            // A picker has to be reachable even when the program that asked for it is a game in
            // full screen; a topmost window is what comes back into sight there.
            .SetTopMost(Picker is not null)
            // Windows creates a hidden start unshown below; the other platforms keep the native
            // minimized startup until their first render.
            .SetMinimized(Picker is null && !ShowMainWindowOnStartup && !OperatingSystem.IsWindows())
            .ApplyAppPolicy(AppUrl)
            .RegisterWebMessageReceivedHandler((sender, message) =>
                _ = NativeBridge.HandleMessageAsync(sender as PhotinoWindow, message))
            // Everything the page asks for arrives through the app's own scheme.
            .RegisterResourceHandler(AppScheme, (sender, requestId, method, url, headers, body) =>
            {
                if (Scheme is { } scheme)
                    return scheme.Handle(sender, requestId, method, url, headers, body);

                return SchemeServer.Error(404, "Not Found");
            })
            .RegisterWindowClosingHandler((_, _) =>
            {
                // A picker window is the whole process: closing it means the caller got no result.
                if (Picker is not null && !_allowClose)
                    Environment.ExitCode = 1;

                // Stay resident: closing the window hides it instead of shutting down.
                if (_allowClose || !CloseToTray)
                {
                    Log.Information("Main window closing (allowed)");
                    return false;
                }

                Log.Information("Main window closing -> hiding to the tray");
                HideMainWindow();
                return true;
            })
            .RegisterFocusInHandler((_, _) => OnMainFocusChanged(true))
            .RegisterFocusOutHandler((_, _) => OnMainFocusChanged(false))
            .RegisterMinimizedHandler((_, _) => OnMainMinimized())
            .RegisterRestoredHandler((_, _) => OnMainRestored());

        if (IconPath is { Length: > 0 } icon)
            window.SetIconFile(icon);

        // The interface draws its own title bar. On Windows the platform frame stays and only the
        // non-client area goes away, because a chromeless popup is a window no shell — or tiling
        // window manager — will arrange. On Linux the window is chromeless and transparent, since GTK
        // has no frame and the interface paints its own rounded corners.
        if (OperatingSystem.IsWindows())
            window.SetChromeless(true, keepFrame: true);
        else
            window.SetChromeless(true);

        window.RegisterWindowCreatedHandler((_, _) =>
        {
            if (OperatingSystem.IsWindows())
            {
                // Photino registers for notifications by writing a Start Menu shortcut named after
                // the executable; the installer writes one named after the app, so the copy is
                // renamed or removed here and only one entry stays.
                if (Picker is null && !ProfileMode.IsIsolated)
                    StartMenuShortcut.Adopt(Constants.WindowTitle, Constants.Name);
            }
            else if (OperatingSystem.IsLinux())
            {
                LinuxWindow.UseClientSideFrame(window.WindowHandle);

                // Photino's native creation-time transparency does not clear the window and web
                // view backgrounds yet, so the RGBA surface still has to be prepared here.
#pragma warning disable CS0618 // Native transparency leaves the rounded corners filled in.
                DrawsWindowCorners = LinuxWindow.EnableTransparency(window.WindowHandle);
#pragma warning restore CS0618

                // WebKitGTK drops the mouse's side buttons before the page sees them; the picker
                // and the main window each get their own event name.
                var navigation = Picker is null ? "app.navigation" : "picker.navigation";
                LinuxMouseButtons.Attach(window.WindowHandle,
                    direction => Notify(navigation, new NavigationPayload(direction)));
            }

            if (Picker is null && !ShowMainWindowOnStartup)
            {
                _hideWhenRendered = true;
                Log.Information("Starting hidden; the window stays unshown until its interface has rendered");
                _ = Task.Delay(TimeSpan.FromSeconds(10)).ContinueWith(_ => HideWhenRendered());
            }

            if (Picker is null && !ProfileMode.IsIsolated)
                PhotinoNotifications.Attach(window);

            MainWindowCreated?.Invoke();
        });

        _webViewRecovery = WebViewRecovery.Attach(window, AppUrl);
        WebViewEvents.Attach(window);
        window.Load(AppUrl);
        _mainWindow = window;
        _mainHidden = Picker is null && !ShowMainWindowOnStartup;
        _mainMinimized = _mainHidden && !OperatingSystem.IsWindows();

        if (Picker is null)
        {
            // The interface is most of what an app living in the tray holds, so it is dropped once
            // the window stayed hidden long enough. The service brings it back before the window
            // appears and holds pushes until the page reports in again.
            _pageSuspension = new PageSuspension(window, SuspendDelay);
            _pageSuspension.Suspended += () =>
            {
                _paths.PageSuspended();
                WebViewEvents.Hold();
            };
            _pageSuspension.Resumed += AskInterfaceToReportIn;
        }
    }

    /// <summary>Starts the message loop; blocks until the window is closed for good.</summary>
    public void Run()
    {
        // The main window is the application, in the picker-only mode as well: a picker or the share
        // prompt must not keep the process resident once it is gone.
        PhotinoApplication.Current.ShutdownMode = PhotinoShutdownMode.OnMainWindowClose;

        if (_mainWindow is { } window)
        {
            // On Windows a hidden start must create the window without showing it first: the normal
            // startup show() displays the window before applying a minimized state, which showed the
            // main window at launch before it hid to the tray. Linux needs the window realized so its
            // transparency can be applied, so it keeps the native minimized startup there.
            if (Picker is null && !ShowMainWindowOnStartup && OperatingSystem.IsWindows())
                window.Initialize();

            window.WaitForClose();
        }
    }

    /// <summary>
    ///     Shows the main window, restoring it first when it is hidden or minimised, and optionally
    ///     opens a location there (the tray's Settings entry, for instance).
    /// </summary>
    public void ShowMainWindow(string? path = null)
    {
        if (path is { Length: > 0 })
        {
            ShowPath(path);
            return;
        }

        Log.Information("Showing the main window");

        // Before the native window exists there is nothing to show yet; remember the request so
        // the first ready still reveals the window even when it started hidden.
        if (_mainWindow is not { IsInitialized: true } window)
        {
            _paths.RequestShow();
            return;
        }

        RunOnMainWindow(() =>
        {
            // A dropped page starts loading before the window appears, so it is already there.
            _pageSuspension?.Shown();
            Show(window);
        });
    }

    public void HideMainWindow()
    {
        Log.Information("Hiding the main window");
        _mainHidden = true;
        _minimizeSuspended = false;
        RunOnMainWindow(() =>
        {
            Hide(_mainWindow!);
            TrayWindowService.Instance.SuspendForMain();
        });
        _pageSuspension?.Hidden();
        UpdateActivity();

        // A hidden window has nothing to draw, so it is a good moment to hand the heap back.
        if (SettingsService.Instance.Current.TrimOnTray)
            _ = Task.Run(AppMemory.Trim);
    }

    /// <summary>
    ///     Opens a folder, or the folder containing a file, in the running window. Paths that arrive
    ///     before the interface is listening are queued and delivered once it reports ready.
    /// </summary>
    /// <param name="path">Folder to show.</param>
    /// <param name="startup">
    ///     True for this launch's own command line, which may take over the untouched first tab.
    ///     A forwarded path always opens a new one.
    /// </param>
    public void ShowPath(string path, bool startup = false)
    {
        if (string.IsNullOrWhiteSpace(path))
            return;

        Log.Information("Opening {Path}", path);

        // Before the first render, or while a suspended page is still reloading, the navigation
        // waits until the interface reports ready again. The window still has to be revealed now
        // so the user sees the resumed page as soon as it comes back.
        if (_paths.Enqueue(path, startup))
        {
            if (_paths.EverReady)
                RunOnMainWindow(() =>
                {
                    _pageSuspension?.Shown();
                    Show(_mainWindow!);
                });
            return;
        }

        RunOnMainWindow(() =>
        {
            _pageSuspension?.Shown();
            Show(_mainWindow!);
            SendNavigation(path, startup);
        });
    }

    /// <summary>Runs an action on the UI thread, once the message loop is running.</summary>
    public void RunOnMainWindow(Action action)
    {
        if (_mainWindow is { IsInitialized: true } window)
            window.Invoke(action);
    }

    public void Exit()
    {
        _allowClose = true;
        _pageSuspension?.Dispose();
        _webViewRecovery?.Dispose();
        WebViewEvents.Detach();
        RunOnMainWindow(() => _mainWindow?.Close());
    }

    /// <summary>Reloads the main UI from the tray's recovery action.</summary>
    public void ReloadWebView() => _webViewRecovery?.Reload();

    /// <summary>
    ///     Hides the window once its interface has reported in. A window hidden before the web view
    ///     renders can come back blank, so a hidden start keeps the window unshown until then and
    ///     only leaves the taskbar here (or after the ten-second fallback).
    /// </summary>
    private void HideWhenRendered()
    {
        if (_mainWindow is not { IsInitialized: true } window)
            return;

        RunOnMainWindow(() =>
        {
            if (!_hideWhenRendered)
                return;

            _hideWhenRendered = false;
            _mainHidden = true;
            _mainMinimized = false;
            _minimizeSuspended = false;
            Hide(window);
            TrayWindowService.Instance.SuspendForMain();
            _pageSuspension?.Hidden();
            UpdateActivity();
        });
    }

    private void FlushReadyPaths(ReadyPaths ready)
    {
        if (ready.Pending.Length > 0)
        {
            foreach (var (path, startup) in ready.Pending)
                SendNavigation(path, startup);
            return;
        }

        // React's development StrictMode mounts effects twice: the first ready can race the listener
        // unsubscribing, losing its navigation. Keep sending the launch paths until the interface
        // acknowledges them; it ignores paths it already opened.
        foreach (var path in ready.Startup)
            SendNavigation(path, true);
    }

    private void SendNavigation(string path, bool startup)
    {
        Log.Information("Navigating to {Path} (startup: {Startup})", path, startup);

        // The path waits in the ping journal; the page asks for it with app.ping.pending. Sending
        // to a web view that is still loading aborts the process, so the ping is held until ready.
        Notify("app.navigate", new NavigatePayload(path, startup));
    }

    /// <summary>Pings one window and queues the payload for it; the picker has its own event stream.</summary>
    private void SendPing(PhotinoWindow window, string type, object? data)
    {
        RecordPing(type, data);
        Push(window, type);
    }

    /// <summary>Sends the bare ping to one window; the payload is already waiting in the journal.</summary>
    private void Push(PhotinoWindow window, string type)
    {
        var json = Try.Run(() => NativeBridge.SerializeEvent(type)).GetOrNull();
        if (json is null)
            return;

        Try.Run(() => window.Invoke(() => window.SendWebMessage(json)))
            .OnFailure(ex => Log.Debug(ex, "Could not send the {Type} ping", type));
    }

    /// <summary>
    ///     Opens the picker as a second window of this process. The window asks for its parameters
    ///     over the bridge and answers <c>pick.submit</c> or <c>pick.cancel</c>, which completes the
    ///     call that asked for it.
    /// </summary>
    private Task<PickOpenPayload> OpenPickerAsync(PickOpenRequest? request)
    {
        if (request is null || _mainWindow is null)
            return Task.FromResult(new PickOpenPayload([]));

        var options = new PickerOptions(
            request.Mode == "file",
            false,
            false,
            request.Extensions ?? [],
            request.Initial ?? "",
            "",
            "",
            null,
            LastType: CliPicker.LastType());

        var session = new PickerSession(options);

        RunOnMainWindow(() =>
            Try.Run(() => OpenPickerWindow(session))
                .OnFailure(ex =>
                {
                    Log.Error(ex, "Could not open the picker window");
                    CompletePicker(session, []);
                }));

        return session.Result.Task;
    }

    /// <summary>Creates the picker window on the UI thread and starts its page.</summary>
    private void OpenPickerWindow(PickerSession session)
    {
        var window = BuildPickerWindow(session);

        lock (_pickerGate)
            _pickerWindows[window] = session;

        // A secondary window creates its native window here and returns: the first window's message
        // loop already pumps every window of this process. The URL is set first, because the
        // constructor validates it.
        window.Load(CliPicker.AppendTo(AppUrl, session.Options));
        window.WaitForClose();

        Log.Information("Picker opened in this process: {Mode}", session.Options.FileMode ? "file" : "folder");
    }

    private PhotinoWindow BuildPickerWindow(PickerSession session)
    {
        var options = session.Options;
        var settings = SettingsService.Instance.Current;
        var title = Localization.Get(options.SaveMode
            ? "save_as"
            : options.FileMode
                ? "choose_a_file"
                : "choose_a_folder");

        var window = new PhotinoWindow()
            .SetLogVerbosity(0)
            .SetTitle(title)
            // The picker shares the main window's profile: it is the same browser environment, so
            // no second one is started and the page has the same origin and storage.
            .SetTemporaryFilesPath(_mainWebViewPath
                                   ?? WebViewCache.Prepare(Constants.DataDirectory, AppInfoService.BuildToken))
            .SetNotificationsEnabled(false)
            .SetUseOsDefaultSize(false)
            .SetUseOsDefaultLocation(false)
            .SetSize(new(settings.PickerWidth, settings.PickerHeight))
            .SetMinSize(720, 480)
            .Center()
            // A picker has to be reachable even when the program that asked for it is a game in
            // full screen; a topmost window is what comes back into sight there.
            .SetTopMost(true)
            .ApplyAppPolicy(AppUrl)
            .RegisterWebMessageReceivedHandler((sender, message) =>
                _ = NativeBridge.HandleMessageAsync(sender as PhotinoWindow, message))
            .RegisterResourceHandler(AppScheme, (sender, requestId, method, url, headers, body) =>
            {
                if (Scheme is { } scheme)
                    return scheme.Handle(sender, requestId, method, url, headers, body);

                return SchemeServer.Error(404, "Not Found");
            })
            .RegisterWindowClosingHandler((_, _) =>
            {
                // Closing the window is the same answer as cancelling.
                CompletePicker(session, []);
                return false;
            })
            .RegisterMinimizedHandler((_, _) =>
            {
                session.Minimized = true;
                UpdateActivity();
            })
            .RegisterRestoredHandler((_, _) =>
            {
                session.Minimized = false;
                session.Focused = true;
                UpdateActivity();
            });

        if (IconPath is { Length: > 0 } icon)
            window.SetIconFile(icon);

        // The picker draws its own title bar, like the main window.
        if (OperatingSystem.IsWindows())
            window.SetChromeless(true, keepFrame: true);
        else
            window.SetChromeless(true);

        window.RegisterWindowCreatedHandler((_, _) =>
        {
            if (OperatingSystem.IsLinux())
            {
                LinuxWindow.UseClientSideFrame(window.WindowHandle);
#pragma warning disable CS0618 // Native transparency leaves the rounded corners filled in.
                DrawsWindowCorners = LinuxWindow.EnableTransparency(window.WindowHandle);
#pragma warning restore CS0618

                LinuxMouseButtons.Attach(window.WindowHandle, direction =>
                {
                    if (!session.Ready || session.Completed)
                        return;

                    Try.Run(() => SendPing(window, "picker.navigation", new NavigationPayload(direction)))
                        .OnFailure(ex => Log.Debug(ex, "Could not send the picker navigation"));
                });
            }
        });

        return window;
    }

    /// <summary>The picker a window belongs to, or null for the main window.</summary>
    private PickerSession? SessionOf(PhotinoWindow? window)
    {
        if (window is null)
            return null;

        lock (_pickerGate)
            return _pickerWindows.GetValueOrDefault(window);
    }

    /// <summary>Resolves the waiting call and forgets the window, without closing it.</summary>
    private void CompletePicker(PickerSession session, IReadOnlyList<string> paths)
    {
        if (session.Completed)
            return;

        session.Completed = true;
        session.Result.TrySetResult(new PickOpenPayload([.. paths]));

        PhotinoWindow? window;
        bool last;
        lock (_pickerGate)
        {
            window = _pickerWindows.FirstOrDefault(pair => ReferenceEquals(pair.Value, session)).Key;
            last = false;

            if (window is not null)
            {
                _pickerWindows.Remove(window);
                last = _pickerWindows.Count == 0;
            }
        }

        if (window is not null)
        {
            // Closing the last picker hands focus back to the main window; do not flash it inactive.
            if (last && _mainWindow is not null)
                _mainFocused = true;

            UpdateActivity();
        }
    }

    /// <summary>Answers the waiting call and closes the picker window.</summary>
    private void ClosePicker(PickerSession session, IReadOnlyList<string> paths, string? extension = null)
    {
        CliPicker.RememberType(extension);

        PhotinoWindow? window;
        lock (_pickerGate)
            window = _pickerWindows.FirstOrDefault(pair => ReferenceEquals(pair.Value, session)).Key;

        CompletePicker(session, paths);

        if (window is not null)
            Try.Run(() => window.Invoke(() => window.Close()))
                .OnFailure(ex => Log.Warning(ex, "Could not close the picker window"));
    }

    private void Show(PhotinoWindow window)
    {
        // Showing the window cancels a pending hide-to-tray start, so a tray that failed after the
        // window was told to start hidden cannot hide it again once the interface reports in.
        _hideWhenRendered = false;

        if (ReferenceEquals(window, _mainWindow))
        {
            _mainHidden = false;
            _mainMinimized = false;
            _mainFocused = true;

            if (_minimizeSuspended)
            {
                _minimizeSuspended = false;
                RunOnMainWindow(() => Try.Run(() => _pageSuspension?.Shown()));
            }

            UpdateActivity(force: true);
            TrayWindowService.Instance.ResumeForMain();
        }

        if (OperatingSystem.IsWindows())
        {
            var handle = window.WindowHandle;
            if (handle == IntPtr.Zero)
                return;

            NativeMethods.ShowWindow(handle, NativeMethods.SwRestore);
            NativeMethods.SetForegroundWindow(handle);
            return;
        }

        window.Show();
        window.SetMinimized(false);
        window.Activate();
    }

    private void Hide(PhotinoWindow window)
    {
        if (OperatingSystem.IsWindows())
        {
            var handle = window.WindowHandle;
            if (handle != IntPtr.Zero)
                NativeMethods.ShowWindow(handle, NativeMethods.SwHide);
            return;
        }

        // Hide unmaps the window so it leaves the taskbar; minimizing would keep it there.
        window.Hide();
    }
}