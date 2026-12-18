using System.Diagnostics;
using System.Text.Json;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Services;
using PhotinoNetUtils.Updates;
using YetAnotherFileManager.Messaging;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Answers <c>app.bootstrap</c> with everything the interface reads while it starts, so the first
///     paint waits for one bridge round trip instead of one per surface. Each field keeps the exact
///     payload shape of its individual message, and those messages remain registered for reloads,
///     settings changes and compatibility.
/// </summary>
[Singleton]
internal partial class BootstrapService
{
    /// <summary>
    ///     How long the bootstrap reply waits for the update probe. The update service performs a
    ///     network check on its first status request; a slow network must not delay the interface,
    ///     so the probe continues in the background and answers through the usual <c>update.checked</c>
    ///     ping or a later <c>update.status</c> request instead.
    /// </summary>
    private static readonly TimeSpan UpdateStatusWait = TimeSpan.FromMilliseconds(200);

    /// <summary>
    ///     The whole field section of the reply shares one short budget. A stalled network share,
    ///     drive probe, scheduled-task query or database initialization must not delay the first
    ///     paint; any field that misses the budget is omitted so the interface asks for it later.
    /// </summary>
    private static readonly TimeSpan BootstrapWait = TimeSpan.FromMilliseconds(200);

    private static readonly Lazy<IReadOnlyList<string>?> DefaultLocaleKeys =
        new(ReadDefaultLocaleKeys);

    private static void Observe(Task task)
    {
        if (task.IsCompleted)
        {
            if (task.IsFaulted)
                _ = task.Exception;
            return;
        }

        _ = task.ContinueWith(static completed => _ = completed.Exception, CancellationToken.None,
            TaskContinuationOptions.OnlyOnFaulted | TaskContinuationOptions.ExecuteSynchronously,
            TaskScheduler.Default);
    }

    private static T? Completed<T>(Task<T> task) where T : class
    {
        if (task.IsCompletedSuccessfully)
            return task.Result;

        if (task.IsFaulted)
            _ = task.Exception;
        else
            Observe(task);

        return null;
    }

    private static async Task<UpdateCheckPayload?> ProbeUpdateAsync()
    {
        try
        {
            // Reuse the shared update handler without depending on which service (the real update
            // service or the isolated-profile stub) is registered for this process.
            var reply = await NativeBridge.HandleAndReplyAsync(null, "{\"type\":\"update.status\"}");

            if (string.IsNullOrEmpty(reply))
                return null;

            using var document = JsonDocument.Parse(reply);

            if (!document.RootElement.TryGetProperty("ok", out var ok) || ok.ValueKind != JsonValueKind.True
                || !document.RootElement.TryGetProperty("data", out var data)
                || data.ValueKind is JsonValueKind.Null or JsonValueKind.Undefined)
                return null;

            return data.Deserialize(AppJsonContext.Default.UpdateCheckPayload);
        }
        catch (Exception ex)
        {
            Serilog.Log.Debug(ex, "Could not read the initial update status");
            return null;
        }
    }

    [NativeMessage("app.bootstrap")]
    private async Task<NativeResponse?> BootstrapAsync(NativeContext context)
    {
        var settings = SettingsService.Instance;
        var started = Stopwatch.GetTimestamp();
        var updateTask = Task.Run(ProbeUpdateAsync);
        // The four field producers may touch a network share, an unready volume, a task scheduler
        // or SQLite; run each off the bootstrap thread and wait for them only within the budget.
        var startupTask = Task.Run(() => StartupService.Instance.GetStatusAsync());
        var placesTask = FileSystemService.GetPlacesAsync();
        var drivesTask = FileSystemService.GetDrivesAsync();
        var recentTask = Task.Run(() => HistoryService.Instance.RecentAsync(settings.Current.RecentCount));
        var fields = Task.WhenAll(startupTask, placesTask, drivesTask, recentTask);

        UpdateCheckPayload? update = null;

        try
        {
            update = await updateTask.WaitAsync(UpdateStatusWait);
        }
        catch (TimeoutException)
        {
            Observe(updateTask);
        }
        catch (Exception ex)
        {
            Serilog.Log.Debug(ex, "Could not read the initial update status");
        }

        var remaining = BootstrapWait - Stopwatch.GetElapsedTime(started);
        if (remaining > TimeSpan.Zero && !fields.IsCompleted)
            await Task.WhenAny(fields, Task.Delay(remaining));

        Observe(fields);

        var startup = Completed(startupTask);
        var places = Completed(placesTask);
        var drives = Completed(drivesTask);
        var recent = Completed(recentTask);

        var info = new AppInfoPayload(
            AppInfoService.Version,
            AppInfoService.Platform,
            AppInfoService.LogDirectory(),
            WindowManager.Instance.DrawsWindowCorners,
            AppInfoService.IsDebug);

        return context.Reply("app.bootstrap.result", new AppBootstrapPayload(
            info,
            settings.CurrentPayload,
            settings.DefaultsPayload,
            LocalePayloadNow(),
            new TrayAvailablePayload(WindowManager.Instance.TrayAvailable),
            startup,
            update,
            places is null ? null : new FsPlacesPayload(places),
            drives is null ? null : new FsDrivesPayload(drives),
            recent is null ? null : new FsRecentPayload(recent)));
    }

    /// <summary>
    ///     Builds the same <see cref="LocalePayload" /> the shared <c>i18n.get</c> handler answers with,
    ///     using the default locale's keys so every shipped translation key is included with its
    ///     fallback already resolved.
    /// </summary>
    private static LocalePayload LocalePayloadNow()
    {
        var locale = Localization.CurrentLanguage;
        var strings = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

        if (DefaultLocaleKeys.Value is { } keys)
            foreach (var key in keys)
                strings[key] = Localization.Get(locale, key);

        return new(locale, strings, Localization.AvailableLocales);
    }

    private static IReadOnlyList<string>? ReadDefaultLocaleKeys()
    {
        try
        {
            var resource = $"YetAnotherFileManager.Resources.i18n.{Localization.DefaultLocale}.jsonc";
            using var stream = typeof(BootstrapService).Assembly.GetManifestResourceStream(resource);

            if (stream is null)
                return null;

            using var document = JsonDocument.Parse(stream, new JsonDocumentOptions
            {
                CommentHandling = JsonCommentHandling.Skip,
                AllowTrailingCommas = true
            });

            var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            List<string> keys = [];

            foreach (var property in document.RootElement.EnumerateObject())
                if (seen.Add(property.Name))
                    keys.Add(property.Name);

            return keys;
        }
        catch (Exception ex)
        {
            Serilog.Log.Debug(ex, "Could not read the default locale keys for bootstrap");
            return null;
        }
    }
}
