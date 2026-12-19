using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The app's one history store: recent entries, frequent folders and the visit log share one
///     SQLite database next to the settings. The logic lives in <see cref="HistoryStore" /> so the
///     same database code can be tested against a temporary file.
/// </summary>
[Singleton]
internal partial class HistoryService
{
    private static readonly string DatabasePath = Path.Combine(Constants.SettingsDirectory, "history.db");

    private readonly HistoryStore _store = new(DatabasePath);

    private HistoryService()
    {
    }

    /// <summary>The most recent items, keeping room for files as well as folders.</summary>
    public Task<IReadOnlyList<RecentEntry>> RecentAsync(int limit) => _store.RecentAsync(limit);

    /// <summary>Moves a folder or an opened file to the front of the recent list.</summary>
    public Task RecordRecentAsync(string path, bool isDirectory = true) => _store.RecordRecentAsync(path, isDirectory);

    /// <summary>Records an opened file in recent and frequent history.</summary>
    public Task RecordFileVisitAsync(string path) => _store.RecordFileVisitAsync(path);

    public Task ClearRecentAsync() => _store.ClearRecentAsync();

    /// <summary>The files and folders opened most often, ranked with recency decay.</summary>
    public Task<IReadOnlyList<FrequentEntry>> FrequentAsync(int limit = 50) => _store.FrequentAsync(limit);

    /// <summary>Records one real folder navigation in recent, frequent and visit history.</summary>
    public Task RecordDirectoryVisitAsync(string path) => _store.RecordDirectoryVisitAsync(path);

    public Task ClearFrequentAsync() => _store.ClearFrequentAsync();

    /// <summary>The newest visits, for the history page.</summary>
    public Task<IReadOnlyList<VisitEntry>> VisitsAsync(int limit = 0) => _store.VisitsAsync(limit);

    public Task ClearVisitsAsync() => _store.ClearVisitsAsync();
}
