using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     The overview's panel catalog and layout migration. A saved layout records the kinds the
///     version that wrote it knew in <see cref="AppSettings.OverviewPanelCatalog" />, so a later
///     version can tell a panel the user deleted from a default panel kind that did not exist yet.
/// </summary>
internal static class OverviewPanelLayout
{
    /// <summary>Every panel kind this version knows, stored as the catalog snapshot.</summary>
    internal static readonly IReadOnlyList<string> KnownKinds =
        ["quick", "recent", "frequent", "drives", "folder", "share", "favorites", "network", "cloud", "wsl", "ssh"];

    /// <summary>The panels a fresh layout includes, in their default order.</summary>
    internal static readonly IReadOnlyList<string> DefaultKinds =
        ["quick", "frequent", "recent", "drives", "network", "cloud", "wsl", "ssh", "share", "favorites"];

    /// <summary>
    ///     The kinds older builds knew before the catalog field existed. Anything new compared with
    ///     this set is a default panel added by an upgrade and has to be inserted into the layout.
    /// </summary>
    internal static readonly IReadOnlyList<string> LegacyKnownKinds =
        ["quick", "recent", "frequent", "drives", "folder", "share", "favorites"];

    private static readonly Dictionary<string, int> DefaultOrder =
        DefaultKinds.Select((kind, index) => (kind, index)).ToDictionary(item => item.kind, item => item.index);

    internal static (AppSettings Settings, bool Changed) Migrate(AppSettings settings) =>
        Migrate(settings, OperatingSystem.IsWindows());

    internal static (AppSettings Settings, bool Changed) Migrate(AppSettings settings, bool windows)
    {
        var defaults = windows ? DefaultKinds : DefaultKinds.Where(kind => kind != "wsl").ToList();
        var knownKinds = windows ? KnownKinds : KnownKinds.Where(kind => kind != "wsl").ToList();
        var previousKnown = new HashSet<string>(
            (settings.OverviewPanelCatalog is { Count: > 0 } stored ? stored : LegacyKnownKinds).Select(KindOf),
            StringComparer.Ordinal);
        var newDefaults = defaults.Where(kind => !previousKnown.Contains(kind)).ToList();
        var storedIds = settings.OverviewPanels;
        if (!windows && storedIds is not null)
            storedIds = storedIds.Where(id => KindOf(id) != "wsl").ToList();

        List<string>? nextPanels = storedIds;

        if (newDefaults.Count > 0)
        {
            if (storedIds is null)
            {
                nextPanels = [.. defaults];
            }
            else
            {
                var next = new List<string>(storedIds);
                foreach (var kind in newDefaults)
                {
                    if (next.Any(id => KindOf(id) == kind))
                        continue;

                    InsertInDefaultOrder(next, kind);
                }

                if (!next.SequenceEqual(storedIds, StringComparer.Ordinal))
                    nextPanels = next;
            }
        }

        var catalogChanged = settings.OverviewPanelCatalog is null
            || !settings.OverviewPanelCatalog.SequenceEqual(knownKinds, StringComparer.Ordinal);
        if (!catalogChanged && ReferenceEquals(nextPanels, settings.OverviewPanels))
            return (settings, false);

        return (settings with { OverviewPanels = nextPanels, OverviewPanelCatalog = knownKinds.ToList() }, true);
    }

    /// <summary>The panel kind an id names; a legacy home id is a folder panel.</summary>
    internal static string KindOf(string id)
    {
        if (id == "home" || id.StartsWith("home:", StringComparison.Ordinal))
            return "folder";
        if (id.StartsWith("folder:", StringComparison.Ordinal))
            return "folder";

        var colon = id.IndexOf(':');
        return colon < 0 ? id : id[..colon];
    }

    private static void InsertInDefaultOrder(List<string> ids, string kind)
    {
        if (!DefaultOrder.TryGetValue(kind, out var order))
        {
            ids.Add(kind);
            return;
        }

        var insertAt = ids.Count;
        for (var index = 0; index < ids.Count; index++)
        {
            if (DefaultOrder.TryGetValue(KindOf(ids[index]), out var existingOrder) && existingOrder > order)
            {
                insertAt = index;
                break;
            }
        }

        ids.Insert(insertAt, kind);
    }
}
