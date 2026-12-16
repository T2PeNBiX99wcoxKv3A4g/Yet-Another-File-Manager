namespace YetAnotherFileManager.Services;

/// <summary>
///     Whether the main window is in view. Native background work stays at full pace while the
///     window is visible; it pauses only when the window is covered, minimized or hidden, and
///     resumes as soon as it can be seen again. It stays true until a window reports otherwise, so
///     tests and headless runs keep their normal pace.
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
