using System.Drawing;
using System.Runtime.InteropServices;
using System.Text.Json;
using Photino.NET;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Interop;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Platform;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Owns the file tray's own floating window. The main page keeps the tray's state and receives
///     actions, while this window draws the panel so resizing or moving the main window never moves
///     or squashes it. On Linux it is transient to the main GTK window, since destroying a top-level
///     GTK window would end the shared main loop.
/// </summary>
[Singleton]
internal partial class TrayWindowService
{
    private const int TrayWidth = 300;
    private const int DefaultHeight = 380;
    private const int MinHeight = 120;
    private const int MaxHeight = 420;
    private const int TrayCornerRadius = 18;
    private const string PositionKey = "yafm.tray.position";
    private const long WsExAppWindow = 0x00040000;
    private const uint SwpFrameChanged = 0x0020;
    private const int WcaAccentPolicy = 19;
    private const int AccentEnableAcrylicBlurBehind = 4;
    private const int AccentFlags = 2;
    private const uint AcrylicTint = 0x40202020;
    private static readonly IntPtr HwndTopMost = new(-1);

    private readonly Lock _gate = new();
    private PhotinoWindow? _window;
    private bool _ready;
    private bool _visible;
    private bool _suspended;
    private TrayStatePayload _state = new([], [], false, "");
    private int _positionVersion;
    private (int X, int Y)? _latestPosition;

    private TrayWindowService()
    {
    }

    [NativeMessage("tray.sync")]
    private NativeResponse? Sync(NativeContext context)
    {
        if (context.Payload<TraySyncRequest>() is { } request)
        {
            lock (_gate)
            {
                _visible = request.Visible;
                _state = request.State;
            }

            WindowManager.Instance.RunOnMainWindow(ApplyVisibility);
            PushState();
        }

        return context.Reply("tray.sync.result", new OkPayload());
    }

    [NativeMessage("tray.ready")]
    private NativeResponse? Ready(NativeContext context)
    {
        lock (_gate)
            _ready = true;

        PushState();
        return context.Reply("tray.ready.result", new OkPayload());
    }

    [NativeMessage("tray.resize")]
    private NativeResponse? Resize(NativeContext context)
    {
        var height = Math.Clamp(context.Payload<TrayResizeRequest>()?.Height ?? DefaultHeight,
            MinHeight, MaxHeight);

        WindowManager.Instance.RunOnMainWindow(() =>
        {
            if (_window is { } window)
                ResizeWindow(window, height);
        });

        return context.Reply("tray.resize.result", new OkPayload());
    }

    [NativeMessage("tray.action")]
    private NativeResponse? Action(NativeContext context)
    {
        if (context.Payload<TrayActionPayload>() is { } action)
        {
            if (action.Type == "close")
            {
                lock (_gate)
                    _visible = false;

                WindowManager.Instance.RunOnMainWindow(() =>
                {
                    if (_window is { } window)
                        HideWindow(window);
                });
            }

            WindowManager.Instance.Notify("tray.action", action);
        }

        return context.Reply("tray.action.result", new OkPayload());
    }

    /// <summary>Hides the tray while the main window is hidden or minimized, keeping its state.</summary>
    public void SuspendForMain()
    {
        lock (_gate)
            _suspended = true;

        if (_window is { } window)
            HideWindow(window);
    }

    /// <summary>Brings back a wanted tray when the main window is visible again.</summary>
    public void ResumeForMain()
    {
        lock (_gate)
            _suspended = false;

        ApplyVisibility();
    }

    private void ApplyVisibility()
    {
        bool visible;
        bool suspended;

        lock (_gate)
        {
            visible = _visible;
            suspended = _suspended;
        }

        if (!visible || suspended)
        {
            if (_window is { } hidden)
                HideWindow(hidden);

            return;
        }

        if (_window is null)
        {
            CreateWindow();
            return;
        }

        ShowWindow(_window);
    }

    private void CreateWindow()
    {
        var manager = WindowManager.Instance;
        var position = InitialPosition();

        var window = new PhotinoWindow(OperatingSystem.IsLinux() ? manager.MainWindow : null)
            .SetLogVerbosity(Constants.IsDebugMode ? 3 : 0)
            .SetTitle(Localization.Get("file_tray"))
            .SetTemporaryFilesPath(manager.MainWebViewPath)
            .SetUseOsDefaultSize(false)
            .SetUseOsDefaultLocation(false)
            .SetSize(TrayWidth, DefaultHeight)
            .SetMinSize(TrayWidth, MinHeight)
            .SetMaxSize(TrayWidth, MaxHeight)
            .SetLocation(new Point(position.X, position.Y))
            .SetChromeless(true)
            .SetTransparent(true)
            .SetTopMost(true)
            .SetNotificationsEnabled(false)
            .ApplyAppPolicy();

        if (OperatingSystem.IsWindows())
            window.SetResizable(false);

        if (manager.IconPath is { Length: > 0 } icon)
            window.SetIconFile(icon);

        window.RegisterWindowCreatedHandler((_, _) => OnWindowCreated(window));
        window.RegisterWindowClosingHandler((_, _) =>
        {
            // The tray is only ever hidden; closing it directly must not destroy the shared loop.
            lock (_gate)
                _visible = false;

            HideWindow(window);
            manager.Notify("tray.action", new TrayActionPayload("close"));
            return true;
        });
        window.RegisterLocationChangedHandler((_, location) =>
            RememberPosition((int)location.X, (int)location.Y));
        window.RegisterWebMessageReceivedHandler((_, message) =>
            _ = NativeBridge.HandleMessageAsync(window, message));
        window.RegisterResourceHandler(WindowManager.AppScheme, (_, requestId, method, url, headers, body) =>
        {
            if (manager.Scheme is { } scheme)
                return scheme.Handle(window, requestId, method, url, headers, body);

            return AppSchemeHandler.Error(404, "Not Found");
        });

        lock (_gate)
        {
            _window = window;
            _ready = false;
        }

        window.Load(TrayUrl(manager.AppUrl));
        window.WaitForClose();

        Log.Information("File tray window created");

        // A hide request can arrive while the page is still loading.
        bool shouldShow;
        lock (_gate)
            shouldShow = _visible && !_suspended;

        if (!shouldShow)
            HideWindow(window);
    }

    private static bool SupportsNativeBlur =>
        OperatingSystem.IsWindows() && OperatingSystem.IsWindowsVersionAtLeast(10, 0, 17134);

    private static string TrayUrl(string appUrl)
    {
        var url = $"{appUrl}{(appUrl.Contains('?') ? '&' : '?')}tray=1";
        return SupportsNativeBlur ? $"{url}&trayBlur=1" : url;
    }

    private void OnWindowCreated(PhotinoWindow window)
    {
        if (OperatingSystem.IsWindows())
            ConfigureWindowsTrayWindow(window);
        else if (OperatingSystem.IsLinux())
            ConfigureLinuxTrayWindow(window);
    }

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static void ConfigureWindowsTrayWindow(PhotinoWindow window)
    {
        var handle = window.WindowHandle;
        if (handle == IntPtr.Zero)
            return;

        var style = (long)NativeMethods.GetWindowLongPtr(handle, NativeMethods.GwlExStyle);
        style |= NativeMethods.WsExToolWindow;
        style &= ~WsExAppWindow;
        NativeMethods.SetWindowLongPtr(handle, NativeMethods.GwlExStyle, new IntPtr(style));
        NativeMethods.SetWindowPos(handle, IntPtr.Zero, 0, 0, 0, 0,
            NativeMethods.SwpNoMove | NativeMethods.SwpNoSize | NativeMethods.SwpNoZOrder
            | NativeMethods.SwpNoActivate | SwpFrameChanged);

        if (SupportsNativeBlur)
        {
            EnableWindowsAcrylic(handle);
            UpdateWindowsTrayRegion(window);
        }
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct AccentPolicy
    {
        public int AccentState;
        public int AccentFlags;
        public uint GradientColor;
        public int AnimationId;
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct WindowCompositionAttributeData
    {
        public int Attribute;
        public IntPtr Data;
        public int Size;
    }

    [LibraryImport("user32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool SetWindowCompositionAttribute(IntPtr window,
        ref WindowCompositionAttributeData data);

    [StructLayout(LayoutKind.Sequential)]
    private struct WindowRect
    {
        public int Left;
        public int Top;
        public int Right;
        public int Bottom;
    }

    [LibraryImport("user32.dll", EntryPoint = "GetWindowRect")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool GetWindowRect(IntPtr window, out WindowRect rect);

    [LibraryImport("user32.dll")]
    private static partial uint GetDpiForWindow(IntPtr window);

    [LibraryImport("gdi32.dll")]
    private static partial IntPtr CreateRoundRectRgn(int left, int top, int right, int bottom,
        int width, int height);

    [LibraryImport("gdi32.dll")]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool DeleteObject(IntPtr gdiObject);

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static void EnableWindowsAcrylic(IntPtr handle)
    {
        var policy = new AccentPolicy
        {
            AccentState = AccentEnableAcrylicBlurBehind,
            AccentFlags = AccentFlags,
            GradientColor = AcrylicTint,
            AnimationId = 0
        };
        var size = Marshal.SizeOf<AccentPolicy>();
        var pointer = Marshal.AllocHGlobal(size);
        try
        {
            Marshal.StructureToPtr(policy, pointer, false);
            var data = new WindowCompositionAttributeData
            {
                Attribute = WcaAccentPolicy,
                Data = pointer,
                Size = size
            };
            if (!SetWindowCompositionAttribute(handle, ref data))
                Serilog.Log.Debug("Could not enable the Windows acrylic tray background");
        }
        finally
        {
            Marshal.FreeHGlobal(pointer);
        }
    }

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static void UpdateWindowsTrayRegion(PhotinoWindow window)
    {
        var handle = window.WindowHandle;
        if (handle == IntPtr.Zero || !GetWindowRect(handle, out var rect))
            return;

        var width = rect.Right - rect.Left;
        var height = rect.Bottom - rect.Top;
        if (width <= 0 || height <= 0)
            return;

        var dpi = GetDpiForWindow(handle);
        if (dpi == 0)
            dpi = 96;
        var radius = (int)Math.Round(TrayCornerRadius * dpi / 96.0);
        var region = CreateRoundRectRgn(0, 0, width + 1, height + 1, radius * 2, radius * 2);
        if (region == IntPtr.Zero)
            return;

        if (NativeMethods.SetWindowRgn(handle, region, true) == 0)
            _ = DeleteObject(region);
    }

    [System.Runtime.Versioning.SupportedOSPlatform("linux")]
    private static void ConfigureLinuxTrayWindow(PhotinoWindow window)
    {
        var handle = window.WindowHandle;
        if (handle == IntPtr.Zero)
            return;

        LinuxWindow.UseClientSideFrame(handle);
        LinuxGtk.SkipTaskbar(handle);
    }

    private void ShowWindow(PhotinoWindow window)
    {
        if (OperatingSystem.IsWindows())
            ShowWindowsWindow(window);
        else if (OperatingSystem.IsLinux())
            ShowLinuxWindow(window);
        else
            window.Show();

        window.SetTopMost(true);
    }

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static void ShowWindowsWindow(PhotinoWindow window)
    {
        var handle = window.WindowHandle;
        if (handle == IntPtr.Zero)
            return;

        NativeMethods.ShowWindow(handle, NativeMethods.SwShowNoActivate);
        NativeMethods.SetWindowPos(handle, HwndTopMost, 0, 0, 0, 0,
            NativeMethods.SwpNoMove | NativeMethods.SwpNoSize
            | NativeMethods.SwpNoActivate | NativeMethods.SwpShowWindow);
        UpdateWindowsTrayRegion(window);
    }

    [System.Runtime.Versioning.SupportedOSPlatform("linux")]
    private static void ShowLinuxWindow(PhotinoWindow window)
    {
        var handle = window.WindowHandle;
        if (handle != IntPtr.Zero)
            LinuxGtk.ShowOnTop(handle);
        else
            window.Show();
    }

    private static void HideWindow(PhotinoWindow window)
    {
        if (OperatingSystem.IsWindows())
            HideWindowsWindow(window);
        else if (OperatingSystem.IsLinux())
            HideLinuxWindow(window);
        else
            window.Hide();
    }

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static void HideWindowsWindow(PhotinoWindow window)
    {
        var handle = window.WindowHandle;
        if (handle != IntPtr.Zero)
            NativeMethods.ShowWindow(handle, NativeMethods.SwHide);
    }

    [System.Runtime.Versioning.SupportedOSPlatform("linux")]
    private static void HideLinuxWindow(PhotinoWindow window)
    {
        var handle = window.WindowHandle;
        if (handle != IntPtr.Zero)
            LinuxGtk.Hide(handle);
        else
            window.Hide();
    }

    private static void ResizeWindow(PhotinoWindow window, int height)
    {
        window.SetSize(TrayWidth, height);
        if (OperatingSystem.IsWindows())
            UpdateWindowsTrayRegion(window);

        // GTK drops a resize request that arrives while the toplevel is still mapping; one retry
        // after the frame settles covers a panel that grew while it was first being shown.
        if (!OperatingSystem.IsLinux())
            return;

        _ = Task.Delay(180).ContinueWith(_ => Try.Run(() =>
            window.Invoke(() =>
            {
                if (window.Size.Height != height)
                    window.SetSize(TrayWidth, height);
            })).OnFailure(ex => Serilog.Log.Debug(ex, "Could not resize the file tray window")));
    }

    private void PushState()
    {
        PhotinoWindow? window;
        TrayStatePayload state;

        lock (_gate)
        {
            if (_window is not { } current || !_ready)
                return;

            window = current;
            state = _state;
        }

        Try.Run(() => window.Invoke(() =>
            window.SendWebMessage(NativeBridge.SerializeEvent("tray.state", state))))
            .OnFailure(ex => Log.Warning(ex, "Could not send the file tray state"));
    }

    private static (int X, int Y) InitialPosition()
    {
        var main = WindowManager.Instance.MainWindow;
        var saved = ReadPosition();

        if (saved is null && main is not null)
        {
            var location = main.Location;
            var size = main.Size;
            saved = (location.X + Math.Max(0, size.Width - TrayWidth - 24), location.Y + 110);
        }

        return ClampPosition(saved ?? (120, 120), main);
    }

    private static (int X, int Y) ClampPosition((int X, int Y) position, PhotinoWindow? main)
    {
        try
        {
            var monitors = main?.Monitors;
            if (monitors is { Count: > 0 })
            {
                var monitor = monitors.FirstOrDefault(item =>
                    item.WorkArea.Width > 0 && item.WorkArea.Contains(position.X + TrayWidth / 2,
                        position.Y + DefaultHeight / 2));

                if (monitor.WorkArea.Width <= 0)
                    monitor = monitors.FirstOrDefault(item => item.WorkArea.Width > 0);

                var area = monitor.WorkArea;
                if (area.Width > 0 && area.Height > 0)
                    return (Math.Clamp(position.X, area.Left, Math.Max(area.Left, area.Right - TrayWidth)),
                        Math.Clamp(position.Y, area.Top, Math.Max(area.Top, area.Bottom - DefaultHeight)));
            }
        }
        catch (Exception ex)
        {
            Serilog.Log.Debug(ex, "Could not clamp the file tray position to a monitor");
        }

        return (Math.Max(0, position.X), Math.Max(0, position.Y));
    }

    private static (int X, int Y)? ReadPosition()
    {
        var raw = UiStateService.Instance.ReadValue(PositionKey);
        if (string.IsNullOrWhiteSpace(raw))
            return null;

        try
        {
            var stored = JsonSerializer.Deserialize(raw, AppJsonContext.Default.TrayWindowPosition);
            return stored is null ? null : (stored.X, stored.Y);
        }
        catch
        {
            return null;
        }
    }

    private void RememberPosition(int x, int y)
    {
        var version = Interlocked.Increment(ref _positionVersion);
        _latestPosition = (x, y);

        _ = Task.Run(async () =>
        {
            await Task.Delay(250);

            if (version != Volatile.Read(ref _positionVersion) || _latestPosition is not { } position)
                return;

            try
            {
                var json = JsonSerializer.Serialize(
                    new TrayWindowPosition(position.X, position.Y),
                    AppJsonContext.Default.TrayWindowPosition);
                await UiStateService.Instance.WriteValueAsync(PositionKey, json);
            }
            catch (Exception ex)
            {
                Log.Debug(ex, "Could not save the file tray position");
            }
        });
    }
}
