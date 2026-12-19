using System.Text.Json;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Services;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Owns <see cref="AppSettings" /> and its TOML file; the shared base answers
///     <c>settings.get</c> and <c>settings.save</c>, normalizes and writes atomically, and hands out
///     the process-wide <c>Instance</c>.
/// </summary>
internal sealed class SettingsService : SettingsServiceBase<SettingsService, AppSettings, AppSettings>
{
    private const string Header =
        "# Yet Another File Manager settings. The comments come from the app; values are rewritten on save.";

    /// <summary>The JSON file older builds wrote, read once and converted to TOML.</summary>
    private static readonly string? LegacySettingsPath = new[]
    {
        Path.Combine(Constants.SettingsDirectory, "settings.json"),
        Path.Combine(Constants.DataDirectory, "settings.json")
    }.FirstOrDefault(File.Exists);

    private readonly SemaphoreSlim _writeGate = new(1, 1);
    private bool _overviewPanelLayoutChanged;

    /// <summary>Serializes every store write, including the shared base's settings.save path.</summary>
    private sealed class SerializedSettingsStore(ISettingsStore<AppSettings> inner) : ISettingsStore<AppSettings>
    {
        private readonly SemaphoreSlim _gate = new(1, 1);

        public string FilePath => inner.FilePath;

        public AppSettings Current => inner.Current;

        public AppSettings Load() => inner.Load();

        public async Task<AppSettings> LoadAsync(CancellationToken token = default)
        {
            await _gate.WaitAsync(token);
            try
            {
                return await inner.LoadAsync(token);
            }
            finally
            {
                _gate.Release();
            }
        }

        public async Task<bool> SaveAsync(AppSettings settings, CancellationToken token = default)
        {
            await _gate.WaitAsync(token);
            try
            {
                return await inner.SaveAsync(settings, token);
            }
            finally
            {
                _gate.Release();
            }
        }

        public AppSettings CreateDefaults() => inner.CreateDefaults();
    }

    public SettingsService() : base(new SerializedSettingsStore(new TomlSettingsStore<AppSettings>(
        Path.Combine(Constants.SettingsDirectory, "settings.toml"),
        AppSettings.Default,
        AppTomlContext.Default.AppSettings,
        json => JsonSerializer.Deserialize(json, AppJsonContext.Default.AppSettings),
        LegacySettingsPath,
        Header)))
    {
    }

    /// <summary>
    ///     The stored language setting: a locale code, or <see cref="Localization.SystemLocale" /> to follow
    ///     the operating system. A fresh install starts in English.
    /// </summary>
    public string Language => Current.Language is { Length: > 0 } language
        ? language
        : Localization.DefaultLocale;

    /// <summary>Applies a change to the current settings and stores the result.</summary>
    public async Task<AppSettings> UpdateAsync(Func<AppSettings, AppSettings> change)
    {
        await _writeGate.WaitAsync();
        try
        {
            await SaveAsync(change(Current));
            return Current;
        }
        finally
        {
            _writeGate.Release();
        }
    }

    /// <summary>
    ///     Applies a change the interface already made itself — the open tabs, the hidden-item
    ///     toggle — without pushing the whole settings document back at it.
    /// </summary>
    public async Task UpdateSilentlyAsync(Func<AppSettings, AppSettings> change)
    {
        await _writeGate.WaitAsync();
        try
        {
            await SaveSilentlyAsync(change(Current));
        }
        finally
        {
            _writeGate.Release();
        }
    }

    /// <summary>
    ///     Moves the old aggressive idle auto-trim defaults (on / 256 MB / 15 s) to the lenient
    ///     opt-in defaults once on load. Any other stored combination is left alone.
    /// </summary>
    internal static AppSettings MigrateLegacyMemoryDefaults(AppSettings settings) =>
        settings is { MemoryAutoTrim: true, MemoryTrimThresholdMb: 256, MemoryTrimIntervalSeconds: 15 }
            ? settings with { MemoryAutoTrim = false, MemoryTrimThresholdMb = 1024, MemoryTrimIntervalSeconds = 300 }
            : settings;

    protected override AppSettings Normalize(AppSettings settings)
    {
        var (migrated, changed) = OverviewPanelLayout.Migrate(settings);
        if (changed)
            _overviewPanelLayoutChanged = true;

        return migrated;
    }

    protected override void OnLoaded(AppSettings settings)
    {
        var migrated = MigrateLegacyMemoryDefaults(settings);
        var memoryChanged = !ReferenceEquals(migrated, settings);
        var overviewChanged = _overviewPanelLayoutChanged;
        _overviewPanelLayoutChanged = false;

        if (!memoryChanged && !overviewChanged)
            return;

        if (memoryChanged)
            Log.Information("Migrated legacy memory auto-trim defaults");
        if (overviewChanged)
            Log.Information("Migrated overview panel layout");

        _ = PersistMigratedAsync(migrated);
    }

    /// <summary>
    ///     Writes the migrated settings under the same write gate as other YAFM updates; the store
    ///     also serializes base settings.save calls. Failures are observed and logged.
    /// </summary>
    private async Task PersistMigratedAsync(AppSettings migrated)
    {
        try
        {
            await _writeGate.WaitAsync();
            try
            {
                if (!await SaveSilentlyAsync(migrated))
                    Log.Warning("Could not persist migrated settings");
            }
            finally
            {
                _writeGate.Release();
            }
        }
        catch (Exception ex)
        {
            Log.Warning(ex, "Could not persist migrated settings");
        }
    }

    /// <summary>The settings as the interface reads them, with the protection rules filled in.</summary>
    protected override AppSettings Payload(AppSettings settings) => Protection.Resolve(settings);

    /// <summary>
    ///     The same payloads the individual settings messages return, reused by <c>app.bootstrap</c>
    ///     so its single reply matches <c>settings.get</c> and <c>settings.defaults</c> exactly.
    /// </summary>
    public AppSettings CurrentPayload => Payload(Current);

    public AppSettings DefaultsPayload => Payload(AppSettings.Default);

    /// <summary>
    ///     Keeps the fields the interface must not own: the window records its own tabs, and the
    ///     registration and startup choices have their own messages, so a settings save must not
    ///     undo what those wrote.
    /// </summary>
    protected override AppSettings Merge(AppSettings incoming) => incoming with
    {
        OpenTabs = Current.OpenTabs,
        ActiveTab = Current.ActiveTab,
        OverviewPanelCatalog = Current.OverviewPanelCatalog,
        DirectoryIndexBlacklist = incoming.DirectoryIndexBlacklist
                                  ?? Current.DirectoryIndexBlacklist
                                  ?? DirectoryIndexBlacklist.Defaults(),
        LinksEnabled = Current.LinksEnabled,
        DefaultFileManager = Current.DefaultFileManager,
        ArchiveHandler = Current.ArchiveHandler,
        StartupMode = Current.StartupMode
    };

    protected override void OnSaved(AppSettings settings)
    {
        _overviewPanelLayoutChanged = false;

        try
        {
            SshService.Instance.PruneUnlockedKeys(settings);
        }
        catch (Exception ex)
        {
            Log.Debug(ex, "Could not prune cached SSH key passphrases");
        }

        if (ProfileMode.IsIsolated)
            return;

        GlobalHotkey.Apply(settings.GlobalHotkey, () => WindowManager.Instance.ShowMainWindow());

        // The share server follows the port and the HTTPS switch, so a save reapplies them; it does
        // nothing when neither changed.
        _ = WebShareServer.Instance.ApplyAsync();
    }
}
