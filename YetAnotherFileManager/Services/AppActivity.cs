namespace YetAnotherFileManager.Services;

/// <summary>
///     Whether the main window is in the foreground. Native background work follows this: paused
///     while another app is in front, resumed as soon as the window is active again. It stays true
///     until a window reports otherwise, so tests and headless runs keep their normal pace.
/// </summary>
[Singleton]
internal partial class AppActivity
{
    private readonly Lock _gate = new();
    private bool _active = true;

    public bool IsActive
    {
        get
        {
            lock (_gate)
                return _active;
        }
    }

    public event Action<bool>? Changed;

    public void SetActive(bool active)
    {
        lock (_gate)
        {
            if (_active == active)
                return;

            _active = active;
        }

        Changed?.Invoke(active);
    }
}
