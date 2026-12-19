using System.Buffers.Text;
using System.Collections.Concurrent;
using System.ComponentModel;
using System.Diagnostics;
using System.IO.Enumeration;
using System.Runtime.InteropServices;
using System.Runtime.Versioning;
using System.Text.Json;
using Photino.NET;
using PhotinoNetUtils.Extensions;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Messaging;
using PhotinoNetUtils.Platform;
using PhotinoNetUtils.Utils;
using YetAnotherFileManager.Interop;
using YetAnotherFileManager.Messaging;
using YetAnotherFileManager.Models;

namespace YetAnotherFileManager.Services;

/// <summary>
///     Serves the directory information the interface needs: the sidebar's shortcuts and volumes,
///     and the contents of one directory at a time.
/// </summary>
[Singleton]
internal partial class FileSystemService : INativeMessageHandler
{
    /// <summary>The entries of the last successful elevated all-profiles scan, used to guard Empty.</summary>
    private static IReadOnlyList<RecycleEntry>? _lastAdminEntries;

    /// <summary>Outcome of starting the elevated helper: it ran, the user declined, or it could not run.</summary>
    private enum ElevatedStart { Started, Cancelled, Failed }

    /// <summary>ERROR_ACCESS_DENIED: the volume label needs administrator rights.</summary>
    private const int ErrorAccessDenied = 5;

    /// <summary>ERROR_CANCELLED: the user said no to the UAC prompt.</summary>
    private const int ErrorCancelledByUser = 1223;

    /// <summary>Characters Windows refuses in a volume label.</summary>
    private static readonly char[] InvalidLabelChars = ['\\', '/', ':', '*', '?', '"', '<', '>', '|'];

    /// <summary>
    ///     Whether a folder defines its own icon, keyed by the folder and the write stamp of its
    ///     <c>desktop.ini</c>. A folder icon is asked for again after every refresh, and the answer only
    ///     changes when that file does; a short TTL keeps a burst of icon requests from statting the
    ///     file on every row while still noticing a changed <c>desktop.ini</c> after a moment.
    /// </summary>
    private static readonly ConcurrentDictionary<string, (bool Custom, long Stamp, long Checked)> CustomFolderIcons =
        new(PathComparison.Comparer);

    /// <summary>How long a <c>desktop.ini</c> existence answer is reused before it is statted again.</summary>
    private const long CustomFolderIconCheckMs = 2000;

    /// <summary>A bound on the folder cache, so a long session cannot keep one entry per folder forever.</summary>
    private const int CustomFolderIconLimit = 4096;

    /// <summary>
    ///     Types whose icon lives in the file itself or in the handler it is registered with. Asking
    ///     by extension would give every one of them the same generic shortcut/executable glyph.
    /// </summary>
    private static readonly HashSet<string> PerFileIconExtensions =
    [
        with(StringComparer.OrdinalIgnoreCase),
        ".lnk",
        ".url",
        ".website",
        ".pif",
        ".scf",
        ".application",
        ".appref-ms",
        ".exe",
        ".com",
        ".scr",
        ".cpl",
        ".msi",
        ".msp",
        ".mst",
        ".ico",
        ".appx",
        ".appxbundle",
        ".msix",
        ".msixbundle",
        ".appinstaller",
        ".gadget",
        ".settingcontent-ms",
        ".library-ms",
        ".searchconnector-ms",
        ".wsc",
        ".contact",
        ".diagcpl",
        ".diagpkg",
        ".diagcab",
        ".theme",
        ".themepack"
    ];

    private FileSystemService()
    {
    }

    /// <summary>
    ///     The one dispatch switch that stays hand-written: ninety message types in one cohesive
    ///     table read better than ninety methods, and <c>[Singleton]</c> subscribes this handler.
    /// </summary>
    public Task<NativeResponse?> HandleAsync(NativeContext context) => HandleMessageAsync(context);

    private static async Task<NativeResponse?> HandleMessageAsync(NativeContext context)
    {
        switch (context.Request.Type)
        {
            case "fs.places":
                return context.Reply("fs.places.result", new FsPlacesPayload(await GetPlacesAsync()));

            case "fs.drives":
                return context.Reply("fs.drives.result", new FsDrivesPayload(await GetDrivesAsync()));

            case "fs.recycle":
            {
                var request = context.Payload<RecycleListRequest>();
                var listing = request?.Mode?.Trim().ToLowerInvariant() switch
                {
                    "all" => RecycleListing.AllAccounts,
                    "orphans" => RecycleListing.Orphans,
                    "current" => RecycleListing.Current,
                    _ => request?.IncludeOrphans == true ? RecycleListing.Orphans : RecycleListing.Current
                };
                return context.Reply("fs.recycle.result",
                    new FsRecyclePayload(await RecycleBin.ListAsync(listing)));
            }

            case "fs.visibility":
            {
                var visibility = await Task.Run(() => new FsVisibilityPayload(FileVisibility.ShowHidden,
                    FileVisibility.ShowSystem,
                    FileVisibility.ShowHidden != FileVisibility.FollowsSystemHidden,
                    DotfileRules.TreatedAsHidden));
                return context.Reply("fs.visibility.result", visibility);
            }

            case "fs.share":
            {
                var paths = context.Payload<ShareRequest>()?.Paths ?? [];
                var busy = BusyPaths.FirstBusy(paths);

                return context.Reply("fs.share.result",
                    busy is not null
                        ? new ShareResultPayload(false,
                            string.Format(Localization.Get("item_is_being_changed"), Path.GetFileName(busy)))
                        : await ShareAsync(paths));
            }

            case "fs.hidden.toggle":
                return context.Reply("fs.hidden.toggle.result", await Task.Run(async () =>
                {
                    var showHidden = FileVisibility.ToggleHidden();
                    await SettingsService.Instance.UpdateSilentlyAsync(settings => settings with
                    {
                        ShowHidden = showHidden
                    });
                    return new HiddenFilesPayload(showHidden, FileVisibility.ShowSystem,
                        showHidden != FileVisibility.FollowsSystemHidden, DotfileRules.TreatedAsHidden);
                }));

            case "fs.hidden.set":
                return context.Reply("fs.hidden.set.result", await Task.Run(async () =>
                {
                    var show = context.Payload<HiddenFilesRequest>()?.Show;
                    FileVisibility.SetHidden(show);
                    await SettingsService.Instance.UpdateSilentlyAsync(settings => settings with
                    {
                        ShowHidden = show
                    });
                    return new HiddenFilesPayload(FileVisibility.ShowHidden, FileVisibility.ShowSystem,
                        show is not null, DotfileRules.TreatedAsHidden);
                }));

            case "fs.gallery":
                return context.Reply("fs.gallery.result", await GalleryPageAsync(context.Payload<GalleryRequest>()));

            case "app.thumbnails":
                return context.Reply("app.thumbnails.result",
                    new ThumbnailServerPayload(AppServer.DataUrl));

            case "app.data":
                return context.Reply("app.data.result",
                    new ThumbnailServerPayload(AppServer.DataUrl));

            case "fs.recent":
                return context.Reply("fs.recent.result",
                    new FsRecentPayload(
                        await HistoryService.Instance.RecentAsync(SettingsService.Instance.Current.RecentCount)));

            case "fs.frequent":
                return context.Reply("fs.frequent.result",
                    new FsFrequentPayload(await HistoryService.Instance.FrequentAsync()));

            case "fs.history.record":
                await HistoryService.Instance.RecordDirectoryVisitAsync(context.Payload<PathPayload>()?.Path ?? "");
                // The history page and the overview lists follow this ping instead of polling.
                WindowManager.Instance.Notify("history.changed", new OkPayload());
                return context.Reply("fs.history.record.result", new OkPayload());

            case "fs.visits":
                return context.Reply("fs.visits.result",
                    new FsVisitsPayload(await HistoryService.Instance.VisitsAsync()));

            case "fs.visits.clear":
                await HistoryService.Instance.ClearVisitsAsync();
                WindowManager.Instance.Notify("history.changed", new OkPayload());
                return context.Reply("fs.visits.clear.result", new OkPayload());

            case "fs.recent.clear":
                await HistoryService.Instance.ClearRecentAsync();
                return context.Reply("fs.recent.clear.result", new OkPayload());

            case "fs.frequent.clear":
                await HistoryService.Instance.ClearFrequentAsync();
                return context.Reply("fs.frequent.clear.result", new OkPayload());

            case "app.places.set":
                return context.Reply("app.places.set.result",
                    new FsPlacesPayload(await SetPlacesAsync(context.Payload<PlacesRequest>()?.Paths)));

            case "app.places.rename":
                return context.Reply("app.places.set.result",
                    new FsPlacesPayload(await RenamePlaceAsync(context.Payload<PlaceRenameRequest>())));

            case "fs.watch":
            {
                var request = context.Payload<FsWatchRequest>();
                var watched = await Task.Run(() => Watch(request?.Paths ?? [], request?.Owner));
                return context.Reply("fs.watch.result", new OkPayload(watched));
            }

            case "fs.focus":
            {
                var focus = context.Payload<FsListRequest>()?.Path;
                if (StorageLocationService.IsUnavailableWslPath(focus))
                    return context.Reply("fs.focus.result", new OkPayload());

                await Task.Run(() =>
                {
                    DirectoryIndex.Focus(focus);

                    // The folder on screen is watched on its own account. The list the interface
                    // pushes for its tabs is a snapshot it cannot check, and one message that never
                    // arrives used to leave the folder being looked at without a watcher, a poll and
                    // an audit, so every change made outside the app stayed invisible for the rest
                    // of the session.
                    DirectoryWatcher.Instance.Watch(IndexFocus.Current is { } shown ? [shown] : [], "focus");

                    // What the folder just left in the slow lane is not thrown away: switching back
                    // to it promotes that work into the fast lane at once.
                    FolderMeasureService.Instance.Promote(focus);
                });

                return context.Reply("fs.focus.result", new OkPayload());
            }

            case "fs.drive.rename":
                return context.Reply("fs.drive.rename.result",
                    await RenameDriveAsync(context.Payload<DriveRenameRequest>()));

            case "fs.open":
            {
                var path = context.Payload<FsListRequest>()?.Path;

                return context.Reply("fs.open.result",
                    new OkPayload(path is not { Length: > 0 } || !BusyPaths.IsBusy(path)
                        && await OpenFileAsync(path)));
            }

            case "fs.icon":
                return context.Reply("fs.icon.result", new IconPayload(await IconAsync(context.Payload<IconRequest>())));

            case "fs.iconFile":
                return context.Reply("fs.iconFile.result",
                    new IconPayload(await IconFileAsync(context.Payload<PathPayload>()?.Path)));

            case "fs.icon.set":
                return context.Reply("fs.icon.set.result",
                    new OkPayload(await SetIconOverrideAsync(context.Payload<IconOverrideRequest>())));

            case "fs.recycle.restore":
            {
                var taskId = TaskCenter.Instance.Start("restore", Localization.Get("restoring_from_the_recycle_bin"));
                var id = context.Payload<RecycleRequest>()?.Id ?? "";
                var restored = await RecycleBin.RestoreAsync(id);

                if (!restored && OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                    && RecycleBin.ShouldRetryRestoreElevated(id))
                    restored = (await ElevatedOperation.RestoreRecycleAsync([id])).Ok;

                if (restored)
                {
                    RecycleBin.Invalidate();
                    TaskCenter.Instance.Complete(taskId);
                }
                else
                    TaskCenter.Instance.Fail(taskId, Localization.Get("some_items_could_not_be_restored"));

                return context.Reply("fs.recycle.restore.result", new OkPayload(restored));
            }

            case "fs.recycle.watch":
                await Task.Run(RecycleBin.StartWatching);
                return context.Reply("fs.recycle.watch.result", new RecycleWatchPayload(RecycleBin.IsWatching));

            case "fs.recycle.empty":
            {
                var request = context.Payload<RecycleListRequest>();
                if (request?.Ids is { } listedIds)
                    return await EmptyListedRecycleAsync(context, request, listedIds);

                var includeOrphans = request?.IncludeOrphans ?? false;
                var includeAdminOrphans = request?.IncludeAdminOrphans ?? false;
                var taskId = TaskCenter.Instance.Start("delete", Localization.Get("emptying_the_recycle_bin"),
                    cancellable: true);
                var token = TaskCenter.Instance.TokenFor(taskId);

                try
                {
                    var entries = await RecycleBin.ListAsync(includeOrphans);
                    var removable = entries.Where(entry => entry.Removable).ToList();

                    // Elevated all-profile orphans are only in scope after the user loaded that view
                    // and asked Empty for it. Current-user orphans never trigger elevation by themselves.
                    var adminOrphans = includeAdminOrphans
                                       && OperatingSystem.IsWindows()
                                       && !ElevatedOperation.IsHelper
                                       && _lastAdminEntries is { } cached
                        ? RecycleBin.AdminOrphanTargets(cached, true)
                        : [];
                    var purgeAdmin = adminOrphans.Count > 0;
                    var targets = RecycleBin.CombinedEmptyTargets(removable, adminOrphans);
                    var originalPaths = targets.Select(entry => entry.OriginalPath)
                        .Where(path => path.Length > 0)
                        .ToList();
                    var guardKey = DeleteGuard.KeyForEmpty(includeOrphans) + (includeAdminOrphans ? "|admin" : "");

                    TaskCenter.Instance.UpdateTotal(taskId, targets.Count, 0);

                    if (GuardDelete(request?.Confirm, guardKey, originalPaths) is { } blocked)
                    {
                        TaskCenter.Instance.Complete(taskId);
                        return context.Reply("fs.recycle.empty.result", blocked);
                    }

                    var reporter = RecycleProgressReporter();
                    Action<RecycleProgress> report = progress => reporter(progress with { Total = targets.Count });
                    var failedIds = new List<string>();
                    var failed = await RecycleBin.EmptyAsync(removable,
                        (done, _) => TaskCenter.Instance.Progress(taskId, done, 0), token, failedIds, report);

                    // A record this account may see but not write is finished by the elevated copy;
                    // Explorer's own "empty" asks for the same rights when one refuses. Orphans are
                    // left to the all-profile purge below when it is running, so one elevation is
                    // enough for them.
                    var elevatedIds = purgeAdmin
                        ? failedIds.Where(id => removable.Any(entry => entry.Id == id && !entry.IsOrphan)).ToList()
                        : failedIds;

                    if (elevatedIds.Count > 0 && OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper)
                    {
                        await ElevatedOperation.DeleteRecycleAsync([.. elevatedIds], progress =>
                        {
                            TaskCenter.Instance.UpdateTotal(taskId, progress.Total, progress.BytesTotal);
                            TaskCenter.Instance.Progress(taskId, progress.Done, progress.BytesDone);
                        }, token);
                    }

                    HashSet<string>? remainingAdminIds = null;

                    if (purgeAdmin && OperatingSystem.IsWindows())
                    {
                        report(new RecycleProgress(removable.Count, targets.Count, null, null));

                        var (started, remaining) = await RunElevatedPurgeAsync();

                        if (started == ElevatedStart.Started && remaining is not null)
                        {
                            _lastAdminEntries = remaining;
                            remainingAdminIds = remaining.Select(entry => entry.Id)
                                .ToHashSet(StringComparer.Ordinal);
                        }
                        else
                        {
                            // The helper did not run or its report could not be read: every cached
                            // elevated orphan must still be reported as remaining.
                            remainingAdminIds = adminOrphans.Select(entry => entry.Id)
                                .ToHashSet(StringComparer.Ordinal);
                        }
                    }

                    RecycleBin.Invalidate();
                    var stillThere = await RecycleBin.ListAsync(true, CancellationToken.None);
                    var present = stillThere.Select(entry => entry.Id).ToHashSet(StringComparer.Ordinal);
                    var remainingEntries = targets
                        .Where(entry => present.Contains(entry.Id)
                                        || remainingAdminIds is not null && remainingAdminIds.Contains(entry.Id))
                        .ToList();
                    failed = remainingEntries.Count;

                    var completed = targets.Count - failed;
                    report(new RecycleProgress(completed, targets.Count, null, null));
                    TaskCenter.Instance.Progress(taskId, completed, 0);

                    if (failed == 0)
                        TaskCenter.Instance.Complete(taskId);
                    else
                        TaskCenter.Instance.Fail(taskId, Localization.Get("some_items_could_not_be_deleted"));

                    return context.Reply("fs.recycle.empty.result", new DeletePayload(failed == 0,
                        Error: failed == 0 ? null : Localization.Get("some_items_could_not_be_deleted"),
                        Failed: failed,
                        Remaining: failed == 0 ? null : remainingEntries));
                }
                catch (OperationCanceledException)
                {
                    TaskCenter.Instance.Dismiss(taskId);
                    return context.Reply("fs.recycle.empty.result",
                        new DeletePayload(false, Error: Localization.Get("cancelled"), Cancelled: true));
                }
                catch (Exception exception)
                {
                    TaskCenter.Instance.Fail(taskId, exception.Message);
                    return context.Reply("fs.recycle.empty.result",
                        new DeletePayload(false, Error: exception.Message, Failed: 0));
                }
            }

            case "fs.recycle.delete":
            {
                var request = context.Payload<RecycleRequest>();
                var id = request?.Id ?? "";
                var entries = await RecycleBin.ListAsync(false);
                var target = entries.FirstOrDefault(entry => entry.Id == id);

                // A leftover record is only in the all-profiles listing; the ordinary case avoids it.
                if (target is null)
                {
                    entries = await RecycleBin.ListAsync(true);
                    target = entries.FirstOrDefault(entry => entry.Id == id);
                }

                List<string> originalPaths = target is null ? [] : [target.OriginalPath];

                if (GuardDelete(request?.Confirm, DeleteGuard.KeyForRecycle([id]), originalPaths) is { } blocked)
                    return context.Reply("fs.recycle.delete.result", blocked);

                var name = target?.Name;
                var taskId = TaskCenter.Instance.Start("delete",
                    Localization.Get("deleting_from_the_recycle_bin"), 1, cancellable: true);
                var token = TaskCenter.Instance.TokenFor(taskId);
                var report = RecycleProgressReporter();

                try
                {
                    report(new RecycleProgress(0, 1, id, name));
                    var deleted = await RecycleBin.DeleteAsync(id, token,
                        (filesDone, filesTotal) => report(new RecycleProgress(0, 1, id, name, filesDone, filesTotal)));

                    // Content whose ACL only an administrator can change is removed by the elevated
                    // copy, with the same prompt every other protected operation shows.
                    if (!deleted && OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper)
                        deleted = (await ElevatedOperation.DeleteRecycleAsync([id], null, token)).Ok;

                    if (deleted)
                        RecycleBin.Invalidate();

                    report(new RecycleProgress(deleted ? 1 : 0, 1, null, null));

                    if (deleted)
                        TaskCenter.Instance.Complete(taskId);
                    else
                        TaskCenter.Instance.Fail(taskId, Localization.Get("some_items_could_not_be_deleted"));

                    return context.Reply("fs.recycle.delete.result", new DeletePayload(deleted));
                }
                catch (OperationCanceledException)
                {
                    TaskCenter.Instance.Dismiss(taskId);
                    return context.Reply("fs.recycle.delete.result",
                        new DeletePayload(false, Error: Localization.Get("cancelled"), Cancelled: true));
                }
            }

            case "fs.recycle.restoreMany":
            {
                var ids = context.Payload<RecycleBatchRequest>()?.Ids ?? [];
                var taskId = TaskCenter.Instance.Start("restore", Localization.Get("restoring_from_the_recycle_bin"),
                    ids.Count, cancellable: true);
                var token = TaskCenter.Instance.TokenFor(taskId);

                try
                {
                    var failedIds = new List<string>();
                    var restoredTo = new List<string>();
                    var done = await RecycleBin.RestoreManyAsync(ids,
                        (count, _) => TaskCenter.Instance.Progress(taskId, count, 0), token, failedIds,
                        restoredTo);

                    var elevatedIds = failedIds.Where(RecycleBin.ShouldRetryRestoreElevated).ToList();
                    if (elevatedIds.Count > 0 && OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper)
                    {
                        var elevated = await ElevatedOperation.RestoreRecycleAsync([.. elevatedIds]);
                        if (elevated.Ok)
                            done += elevatedIds.Count;
                        else if (elevated.Failed is { } stillFailed)
                            done += elevatedIds.Count - stillFailed.Length;

                        if (elevated.Restored is { Length: > 0 } elevatedPaths)
                            restoredTo.AddRange(elevatedPaths);

                        done = Math.Min(done, ids.Count);
                        RecycleBin.Invalidate();
                    }

                    if (done > 0)
                        RecycleBin.Invalidate();

                    if (done == ids.Count)
                        TaskCenter.Instance.Complete(taskId);
                    else
                        TaskCenter.Instance.Fail(taskId, Localization.Get("some_items_could_not_be_restored"));

                    return context.Reply("fs.recycle.restoreMany.result",
                        new RecycleBatchPayload(done == ids.Count, done, RestoredTo: restoredTo));
                }
                catch (OperationCanceledException)
                {
                    TaskCenter.Instance.Dismiss(taskId);
                    return context.Reply("fs.recycle.restoreMany.result",
                        new RecycleBatchPayload(false, 0, Cancelled: true));
                }
            }

            case "fs.recycle.deleteMany":
            {
                var request = context.Payload<RecycleBatchRequest>();
                var ids = request?.Ids ?? [];
                var entries = await RecycleBin.ListAsync(false);
                var known = entries.Select(entry => entry.Id).ToHashSet(StringComparer.Ordinal);

                if (ids.Any(id => !known.Contains(id)))
                    entries = await RecycleBin.ListAsync(true);

                var originalPaths = entries.Where(entry => ids.Contains(entry.Id)).Select(entry => entry.OriginalPath)
                    .ToList();

                if (GuardDelete(request?.Confirm, DeleteGuard.KeyForRecycle(ids), originalPaths) is { } blocked)
                    return context.Reply("fs.recycle.deleteMany.result",
                        new RecycleBatchPayload(false, 0, true, blocked.Token, blocked.Protected, blocked.DelaySeconds));

                var taskId = TaskCenter.Instance.Start("delete",
                    Localization.Get("deleting_from_the_recycle_bin"), ids.Count, cancellable: true);
                var token = TaskCenter.Instance.TokenFor(taskId);
                var names = entries.Where(entry => ids.Contains(entry.Id))
                    .GroupBy(entry => entry.Id, StringComparer.Ordinal)
                    .ToDictionary(group => group.Key, group => group.First().Name, StringComparer.Ordinal);
                var reporter = RecycleProgressReporter();

                try
                {
                    var failedIds = new List<string>();
                    var done = await RecycleBin.DeleteManyAsync(ids,
                        (count, _) => TaskCenter.Instance.Progress(taskId, count, 0), token, failedIds,
                        progress => reporter(progress with
                        {
                            Name = progress.Name ?? (progress.Id is not null
                                && names.TryGetValue(progress.Id, out var entryName)
                                    ? entryName
                                    : null)
                        }));

                    if (failedIds.Count > 0 && OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper)
                    {
                        var elevated = await ElevatedOperation.DeleteRecycleAsync([.. failedIds], progress =>
                        {
                            TaskCenter.Instance.UpdateTotal(taskId, progress.Total, progress.BytesTotal);
                            TaskCenter.Instance.Progress(taskId, progress.Done, progress.BytesDone);
                        }, token);

                        RecycleBin.Invalidate();
                        if (elevated.Ok)
                            done = ids.Count;
                        else if (elevated.Failed is { } stillFailed)
                            done = ids.Count - stillFailed.Length;
                        else
                        {
                            var remaining = await RecycleBin.ListAsync(true, CancellationToken.None);
                            var present = remaining.Select(entry => entry.Id)
                                .ToHashSet(StringComparer.Ordinal);
                            done = ids.Count - failedIds.Count(present.Contains);
                        }
                    }

                    if (done == ids.Count)
                        TaskCenter.Instance.Complete(taskId);
                    else
                        TaskCenter.Instance.Fail(taskId, Localization.Get("some_items_could_not_be_deleted"));

                    return context.Reply("fs.recycle.deleteMany.result",
                        new RecycleBatchPayload(done == ids.Count, done));
                }
                catch (OperationCanceledException)
                {
                    TaskCenter.Instance.Dismiss(taskId);
                    return context.Reply("fs.recycle.deleteMany.result",
                        new RecycleBatchPayload(false, 0, Cancelled: true));
                }
            }

            case "fs.recycle.properties":
                if (!OperatingSystem.IsWindows())
                    return context.Reply("fs.recycle.properties.result", new OkPayload(false));

                await RecycleBin.ShowPropertiesAsync(context.Payload<RecycleRequest>()?.Id ?? "");
                return context.Reply("fs.recycle.properties.result", new OkPayload());

            case "fs.recycle.admin.list":
                return OperatingSystem.IsWindows()
                    ? await ListOrphansAsAdmin(context)
                    : context.Reply("fs.recycle.admin.list.result", new AdminOrphansPayload([], false, true));

            case "fs.recycle.admin.purge":
                return OperatingSystem.IsWindows()
                    ? await PurgeOrphansAsAdmin(context)
                    : context.Reply("fs.recycle.admin.purge.result", new OkPayload(false));

            case "app.tabs.set":
                return context.Reply("app.tabs.set.result",
                    new OkPayload(await SaveOpenTabsAsync(context.Payload<OpenTabsRequest>())));

            case "app.memory":
                return context.Reply("app.memory.result", AppMemory.Report());

            case "app.memory.trim":
                return context.Reply("app.memory.result", await Task.Run(AppMemory.Trim));

            case "app.memory.webview":
                return context.Reply("app.memory.webview.result",
                    new OkPayload(WindowManager.Instance.ReleasePageMemory()));

            case "app.scheme":
                return context.Reply("app.scheme.result", await Task.Run(UrlScheme.Status));

            case "app.scheme.set":
                return context.Reply("app.scheme.result",
                    await SetSchemeAsync(context.Payload<SchemeRequest>()?.Enabled ?? false));

            case "fs.shell.startMenu":
            {
                var request = context.Payload<StartMenuRequest>();

                if (!OperatingSystem.IsWindows())
                    return context.Reply("fs.shell.startMenu.result",
                        new StartMenuPayload(false, null, false, "Only Windows has a Start menu."));

                return context.Reply("fs.shell.startMenu.result",
                    await StartMenuShortcuts.CreateAsync(request?.Path ?? "", request?.Scope ?? "user",
                        request?.Pin ?? false));
            }

            case "app.archive.status":
                return context.Reply("app.archive.status.result",
                    await Task.Run(ArchiveAssociations.Status));

            case "app.defaultManager.status":
                return context.Reply("app.defaultManager.status.result",
                    await Task.Run(DefaultFileManager.Status));

            case "app.defaultManager.set":
            {
                var enabled = context.Payload<DefaultManagerRequest>()?.Enabled ?? false;
                await SettingsService.Instance.UpdateAsync(settings => settings with
                {
                    DefaultFileManager = enabled
                });

                // Applied here instead of through the settings round-trip, so the toggle is one
                // short step and always rewrites a registration that points at another copy.
                await Task.Run(() =>
                {
                    DefaultFileManager.Apply(enabled);
                    WindowsIntegration.Refresh(SettingsService.Instance.Current);
                });
                WindowManager.Instance.Notify("settings.changed", new OkPayload());
                return context.Reply("app.defaultManager.set.result",
                    await Task.Run(DefaultFileManager.Status));
            }

            case "app.archive.register":
                await SettingsService.Instance.UpdateAsync(settings => settings with
                {
                    ArchiveHandler = true
                });
                await Task.Run(() =>
                {
                    ArchiveAssociations.Apply(true);
                    WindowsIntegration.Refresh(SettingsService.Instance.Current);
                });
                WindowManager.Instance.Notify("settings.changed", new OkPayload());
                return context.Reply("app.archive.register.result",
                    await Task.Run(ArchiveAssociations.Status));

            case "app.archive.unregister":
                await SettingsService.Instance.UpdateAsync(settings => settings with
                {
                    ArchiveHandler = false
                });
                await Task.Run(() =>
                {
                    ArchiveAssociations.Apply(false);
                    WindowsIntegration.Refresh(SettingsService.Instance.Current);
                });
                WindowManager.Instance.Notify("settings.changed", new OkPayload());
                return context.Reply("app.archive.unregister.result",
                    await Task.Run(ArchiveAssociations.Status));

            case "fs.list":
                return await ListWithCancellationAsync(context);

            case "fs.list.meta":
                return await ListMetaAsync(context);

            case "fs.list.names":
            {
                // The address bar only needs the names that can be typed next, so it is served a plain
                // enumeration instead of the walk, the folder index and a page of rows.
                var path = context.Payload<FsNamesRequest>()?.Path;

                return context.Reply("fs.list.names.result",
                    new FsNamesPayload(await Task.Run(() => ChildNames(path))));
            }

            case "fs.wsl.distros":
                return context.Reply("fs.wsl.distros.result",
                    new WslDistrosPayload(StorageLocationService.WslDistributionNames().ToList()));

            case "git.stage":
                return context.Reply("git.stage.result",
                    await GitStatus.Instance.ChangeAsync(context.Payload<GitPathsRequest>()?.Paths, false));

            case "git.unstage":
                return context.Reply("git.unstage.result",
                    await GitStatus.Instance.ChangeAsync(context.Payload<GitPathsRequest>()?.Paths, true));

            case "git.log":
            {
                var request = context.Payload<GitLogRequest>();

                return context.Reply("git.log.result",
                    await GitStatus.Instance.LogAsync(request?.Path, request?.Skip ?? 0, request?.Limit ?? 50));
            }

            case "git.fetch":
                return context.Reply("git.fetch.result",
                    await GitStatus.Instance.FetchAsync(context.Payload<GitRepositoryRequest>()?.Path));

            case "git.pull":
                return context.Reply("git.pull.result",
                    await GitStatus.Instance.PullAsync(context.Payload<GitRepositoryRequest>()?.Path));

            case "git.push":
                return context.Reply("git.push.result",
                    await GitStatus.Instance.PushAsync(context.Payload<GitRepositoryRequest>()?.Path));

            case "git.commit":
            {
                var request = context.Payload<GitCommitRequest>();

                return context.Reply("git.commit.result",
                    await GitStatus.Instance.CommitAsync(request?.Path, request?.Message, request?.Paths));
            }

            case "fs.list.cached":
                return context.Reply("fs.list.cached.result",
                    await CachedListAsync(context.Payload<FsListRequest>()?.Path,
                        context.Payload<FsListRequest>()?.IncludeLinks ?? false));
            case "fs.view.set":
                return context.Reply("fs.view.set.result",
                    new OkPayload(await SaveViewAsync(context.Payload<ViewRequest>())));

            case "fs.tags.set":
                return context.Reply("fs.tags.set.result",
                    new OkPayload(await SaveTagsAsync(context.Payload<TagsRequest>())));

            case "fs.clipboard.copy":
                return context.Reply("fs.clipboard.copy.result",
                    new OkPayload(await CopyToClipboardAsync(
                        context.Payload<PathsPayload>()?.Paths ?? [], false)));

            case "fs.clipboard.cut":
                return context.Reply("fs.clipboard.cut.result",
                    new OkPayload(await CopyToClipboardAsync(
                        context.Payload<PathsPayload>()?.Paths ?? [], true)));

            case "fs.clipboard.hasFiles":
                return context.Reply("fs.clipboard.hasFiles.result",
                    new ClipboardFilesPayload(await ClipboardService.HasContentAsync()));

            case "fs.clipboard.files":
                return context.Reply("fs.clipboard.files.result", await ClipboardService.ReadPayloadAsync());

            case "clipboard.read":
                // The interface's paste menu reads the text here: the web view refuses a clipboard
                // read without a permission the app never asks for.
                return context.Reply("clipboard.read.result",
                    new ClipboardTextPayload(await ClipboardService.ReadTextAsync()));

            case "fs.paths.info":
            {
                var paths = context.Payload<PathsPayload>()?.Paths ?? [];
                return context.Reply("fs.paths.info.result",
                    await Task.Run(() => FileOperations.InspectPaths(paths)));
            }

            case "fs.clipboard.paste":
            {
                var request = context.Payload<PasteRequest>();
                var directory = await MapWorkspacePathAsync(request?.Directory ?? "", true);

                // A paste writes into the folder; a cut also takes the entries out of theirs.
                var clipboard = await ClipboardService.ReadPayloadAsync();
                var sources = clipboard is { Move: true }
                    ? clipboard.Entries.Select(entry => entry.Path).ToList()
                    : [];
                var guarded = sources.Append(directory).ToList();

                if (clipboard.Entries.Count > 0
                    && GuardChange(request?.Confirm, DeleteGuard.KeyFor("paste", guarded), sources, directory)
                    is { } blocked)
                    return context.Reply("fs.clipboard.paste.result",
                        new ClipboardPastePayload(false, [], true, blocked.Token, blocked.Hits,
                            blocked.DelaySeconds));

                var (created, pasteCancelled) = await FileOperations.PasteAsync(directory,
                    await MapDecisionsAsync(request?.Decisions));
                if (created.Count > 0) await ApplyArchiveChangesAsync([directory]);
                return context.Reply("fs.clipboard.paste.result",
                    new ClipboardPastePayload(created.Count > 0, created, Cancelled: pasteCancelled));
            }

            case "fs.operation.delete":
            {
                var request = context.Payload<DeleteRequest>();
                var paths = request?.Paths ?? [];
                var permanent = request?.Permanent ?? false;

                if (GuardDelete(request?.Confirm, DeleteGuard.KeyForDelete(paths, permanent), paths) is { } blocked)
                    return context.Reply("fs.operation.delete.result", blocked);

                paths = await MapWorkspacePathsAsync(paths);
                var deleted = await FileOperations.DeleteAsync(paths, permanent, request?.RunningConfirmed ?? false);
                if (deleted.Ok) await ApplyArchiveChangesAsync(paths);
                return context.Reply("fs.operation.delete.result", deleted);
            }

            case "fs.archive.extract":
            {
                var request = context.Payload<ArchiveExtractRequest>();

                if (request is null || !Archives.TrySplit(request.Path, out var archive, out _))
                    return context.Reply("fs.archive.extract.result",
                        new ArchiveExtractPayload(false, Localization.Get("the_path_is_not_inside_an_archive")));

                // Extracting writes into the target and may replace what is already there.
                if (GuardChange(request.Confirm, DeleteGuard.KeyFor("extract", [request.Target]),
                        [], request.Target) is { } blocked)
                    return context.Reply("fs.archive.extract.result",
                        new ArchiveExtractPayload(false, null, true, blocked.Token, blocked.Hits,
                            blocked.DelaySeconds));

                var taskId = TaskCenter.Instance.Start("extract",
                    string.Format(Localization.Get("extract_named_item"), Path.GetFileName(archive)),
                    cancellable: true);

                // The run says which of the three things it does besides writing the members: give the
                // archive up, empty it as it unpacks, take the inner archives apart. A flag the caller
                // named wins, and the two settings answer for the rest.
                var settings = SettingsService.Instance.Current;
                var run = ExtractRun.Resolve(request.DeleteAfter, request.InPlace, request.Nested,
                    settings.ExtractsInPlace, settings.ExtractsNestedArchives);

                var extracted = await ExtractAsync(archive, request.Target, request.CodePage ?? 0,
                    request.Password, run, taskId, TaskCenter.Instance.TokenFor(taskId));

                // A drain has already given the archive up, so there is nothing left to delete.
                if (extracted.Ok && run.DeleteAfter && File.Exists(archive))
                {
                    var removed = await FileOperations.DeleteAsync([archive], false, false);

                    if (!removed.Ok)
                        Serilog.Log.Warning("Could not remove {Archive} after extracting it: {Error}", archive,
                            removed.Error);
                }

                return context.Reply("fs.archive.extract.result", extracted);
            }

            case "fs.archive.extractEntries":
            {
                var request = context.Payload<ArchiveExtractEntriesRequest>();
                var paths = request?.Paths ?? [];
                var target = request?.Target ?? "";

                if (request is null || paths.Count == 0 || target.Length == 0
                    || !Archives.TrySplit(paths[0], out var archive, out _))
                    return context.Reply("fs.archive.extractEntries.result",
                        new ArchiveExtractEntriesPayload(false,
                            Localization.Get("the_path_is_not_inside_an_archive")));

                // Extracting writes into the target and may replace what is already there.
                if (GuardChange(request.Confirm, DeleteGuard.KeyFor("extract", [target]), [], target)
                    is { } blocked)
                    return context.Reply("fs.archive.extractEntries.result",
                        new ArchiveExtractEntriesPayload(false, null, true, blocked.Token, blocked.Hits,
                            blocked.DelaySeconds));

                var taskId = TaskCenter.Instance.Start("extract",
                    string.Format(Localization.Get("extract_named_item"), Path.GetFileName(archive)),
                    cancellable: true);
                var token = TaskCenter.Instance.TokenFor(taskId);

                try
                {
                    await Task.Run(() => Archives.ExtractEntries(archive, paths, target,
                        request.CodePage ?? 0, request.Password, (done, total, _) =>
                        {
                            TaskCenter.Instance.UpdateTotal(taskId, 0, Math.Max(total, 0));
                            TaskCenter.Instance.Progress(taskId, 0, Math.Max(done, 0));
                        }, token), token);
                    TaskCenter.Instance.Complete(taskId);
                    return context.Reply("fs.archive.extractEntries.result",
                        new ArchiveExtractEntriesPayload(true));
                }
                catch (OperationCanceledException)
                {
                    TaskCenter.Instance.Dismiss(taskId);
                    return context.Reply("fs.archive.extractEntries.result",
                        new ArchiveExtractEntriesPayload(false, Localization.Get("cancelled"), Cancelled: true));
                }
                catch (Exception ex)
                {
                    FailExtraction(taskId, ex.Message);
                    return context.Reply("fs.archive.extractEntries.result",
                        new ArchiveExtractEntriesPayload(false, ex.Message));
                }
            }

            case "fs.archive.force":
                return context.Reply("fs.archive.force.result",
                    new OkPayload(Archives.Force(context.Payload<PathPayload>()?.Path)));

            case "fs.archive.capabilities":
            {
                var paths = context.Payload<ArchiveCapabilitiesRequest>()?.Paths ?? [];
                var capabilities = await Task.Run(() => Archives.Capabilities(paths));
                return context.Reply("fs.archive.capabilities.result",
                    new ArchiveCapabilitiesPayload(capabilities));
            }

            case "fs.archive.extractEntry":
            {                var request = context.Payload<ArchivePathRequest>();
                try
                {
                    var path = await Task.Run(() => Archives.ExtractEntry(request?.Path ?? "", request?.CodePage ?? 0,
                        request?.Password));
                    return context.Reply("fs.archive.extractEntry.result", new ArchiveOpenPayload(path));
                }
                catch (Exception ex)
                {
                    return context.Reply("fs.archive.extractEntry.result", new ArchiveOpenPayload(null, ex.Message));
                }
            }

            case "fs.archive.release":
            {
                await Task.Run(() => Archives.Release(context.Payload<PathsPayload>()?.Paths ?? []));
                return context.Reply("fs.archive.release.result", new OkPayload());
            }

            case "fs.archive.apply":
            {
                var request = context.Payload<ArchivePathRequest>();
                var changed = Archives.HasWorkspace(request?.Path ?? "");
                var taskId = TaskCenter.Instance.Start("archive", Localization.Get("rebuilding_the_archive"));
                var result = await Task.Run(() => Archives.ApplyChanges(request?.Path ?? "", out var error)
                    ? new(true, changed)
                    : new ArchiveApplyPayload(false, false, error));

                if (result.Ok)
                    TaskCenter.Instance.Complete(taskId);
                else
                    TaskCenter.Instance.Fail(taskId, result.Error ?? Localization.Get("the_archive_could_not_be_rebuilt"));

                return context.Reply("fs.archive.apply.result", result);
            }

            case "fs.operation.rename":
            {
                var request = context.Payload<RenamePathRequest>();
                var path = await MapWorkspacePathAsync(request?.Path ?? "");

                // Renaming rewrites a name inside the folder that holds it.
                if (GuardChange(request?.Confirm, DeleteGuard.KeyFor("rename", [path]), [path])
                    is { } blocked)
                    return context.Reply("fs.operation.rename.result",
                        new PathOperationPayload(false, null, null, true, blocked.Token, blocked.Hits,
                            blocked.DelaySeconds));

                var result = await FileOperations.RenameAsync(path, request?.Name ?? "");
                var virtualPath = result.Path is null ? null : Archives.ToVirtualPath(result.Path);
                if (result.Ok) await ApplyArchiveChangesAsync([path]);
                return context.Reply("fs.operation.rename.result", result with
                {
                    Path = virtualPath
                });
            }

            case "fs.operation.newFolder":
            {
                var request = context.Payload<NewFolderRequest>();
                var directory = await MapWorkspacePathAsync(request?.Directory ?? "", true);
                var result = await FileOperations.NewFolderAsync(directory, request?.CaseSensitive ?? false);
                var virtualPath = result.Path is null ? null : Archives.ToVirtualPath(result.Path);
                if (result.Ok) await ApplyArchiveChangesAsync([directory]);
                return context.Reply("fs.operation.newFolder.result", result with
                {
                    Path = virtualPath
                });
            }

            case "fs.operation.newFile":
            {
                var request = context.Payload<NewFileRequest>();
                var directory = await MapWorkspacePathAsync(request?.Directory ?? "", true);
                var result = await FileOperations.NewFileAsync(directory, request?.Extension);
                var virtualPath = result.Path is null ? null : Archives.ToVirtualPath(result.Path);
                if (result.Ok) await ApplyArchiveChangesAsync([directory]);
                return context.Reply("fs.operation.newFile.result", result with
                {
                    Path = virtualPath
                });
            }

            case "fs.operation.shortcut":
            {
                if (!OperatingSystem.IsWindows())
                    return context.Reply("fs.operation.shortcut.result",
                        new PathOperationPayload(false, null, "Shortcuts are only available on Windows."));

                var request = context.Payload<ShortcutRequest>();
                var target = await MapWorkspacePathAsync(request?.Target ?? "");
                var folder = request?.Directory is { Length: > 0 } directory
                    ? await MapWorkspacePathAsync(directory, true)
                    : null;
                var result = await FileOperations.NewShortcutAsync(target, folder);
                return context.Reply("fs.operation.shortcut.result", result with
                {
                    Path = result.Path is null ? null : Archives.ToVirtualPath(result.Path)
                });
            }

            case "fs.caseSensitive.get":
            {
                var path = context.Payload<PathPayload>()?.Path ?? "";
                return context.Reply("fs.caseSensitive.get.result",
                    await Task.Run(() => new CaseSensitivePayload(CaseFolders.Supported,
                        CaseFolders.Query(path))));
            }

            case "fs.caseSensitive.set":
            {
                var request = context.Payload<CaseSensitiveRequest>();

                return context.Reply("fs.caseSensitive.set.result",
                    await CaseFolders.SetAsync(request?.Path ?? "", request?.Enabled ?? false));
            }

            case "fs.link.create":
            {
                var request = context.Payload<LinkRequest>();

                return context.Reply("fs.link.create.result", await CreateLinkAsync(request));
            }

            case "fs.preview.text":
            case "fs.preview.textSnippet":
            {
                var path = await ResolveArchiveEntryAsync(context.Payload<TextPreviewRequest>()?.Path ?? "");
                var snippet = context.Request.Type == "fs.preview.textSnippet";
                return context.Reply($"{context.Request.Type}.result",
                    await (snippet
                        ? FileOperations.PreviewTextSnippetAsync(path)
                        : FileOperations.PreviewTextAsync(path)));
            }

            case "fs.operation.compress":
                return context.Reply("fs.operation.compress.result",
                    await FileOperations.CompressAsync(context.Payload<CompressRequest>()));

            case "fs.operation.transfer.conflicts":
            {
                var request = context.Payload<TransferConflictRequest>();
                if (request is null)
                    return context.Reply("fs.operation.transfer.conflicts.result", new TransferConflictsPayload([]));

                var paths = await MapTransferSourcesAsync(request.Paths, request.Target);
                var target = await MapWorkspacePathAsync(request.Target, true);
                var move = request.Move && CanMoveOut(request.Paths, request.Target);

                return context.Reply("fs.operation.transfer.conflicts.result",
                    new TransferConflictsPayload(
                        await Task.Run(() => FileTransfer.Conflicts(paths, target, move))));
            }

            case "fs.operation.transfer":
            {
                var request = context.Payload<TransferRequest>();
                if (request is null)
                    return context.Reply("fs.operation.transfer.result",
                        new TransferResultPayload(false, Localization.Get("nothing_to_transfer"), []));

                var paths = await MapTransferSourcesAsync(request.Paths, request.Target);
                var target = await MapWorkspacePathAsync(request.Target, true);
                var move = request.Move && CanMoveOut(request.Paths, request.Target);

                // A move changes both ends: it takes the entries out of their folder and writes them
                // into the target. A copy only writes.
                var sources = move ? paths : [];
                var guarded = sources.Append(target).ToList();

                if (GuardChange(request.Confirm, DeleteGuard.KeyFor("transfer", guarded), sources, target)
                    is { } blocked)
                    return context.Reply("fs.operation.transfer.result",
                        new TransferResultPayload(false, null, [], true, blocked.Token, blocked.Hits,
                            blocked.DelaySeconds));

                var result = await FileOperations.TransferAsync(request with
                {
                    Paths = paths,
                    Target = target,
                    Move = move,
                    Decisions = await MapDecisionsAsync(request.Decisions)
                });
                var created = result.Created.Select(Archives.ToVirtualPath).ToList();
                if (result.Ok) await ApplyArchiveChangesAsync([target]);
                return context.Reply("fs.operation.transfer.result", result with
                {
                    Created = created
                });
            }

            case "app.tasks":
                return context.Reply("app.tasks.result", new TasksPayload(TaskCenter.Instance.Snapshot()));

            case "app.tasks.start":
            {
                var request = context.Payload<TaskStartRequest>();

                return context.Reply("app.tasks.start.result",
                    new TaskIdPayload(TaskCenter.Instance.Start(request?.Kind ?? "operation",
                        request?.Label ?? "")));
            }

            case "app.tasks.finish":
            {
                var request = context.Payload<TaskFinishRequest>();

                if (request is { Id.Length: > 0 })
                {
                    if (request.Failed)
                        TaskCenter.Instance.Fail(request.Id, request.Error ?? "");
                    else
                        TaskCenter.Instance.Complete(request.Id);
                }

                return context.Reply("app.tasks.finish.result", new OkPayload());
            }

            case "app.tasks.cancel":
            {
                var request = context.Payload<TaskCancelRequest>();

                return context.Reply("app.tasks.cancel.result",
                    new OkPayload(request is { Id.Length: > 0 } && TaskCenter.Instance.Cancel(request.Id)));
            }

            case "fs.busy":
                return context.Reply("fs.busy.result", new BusyPathsPayload(BusyPaths.Snapshot()));

            case "fs.inuse":
                return context.Reply("fs.inuse.result",
                    await FileUsageService.CheckAsync(context.Payload<InUseRequest>()?.Paths ?? []));

            case "app.background.tasks":
            {
                var walk = FolderMeasureService.Instance.Snapshot();

                return context.Reply("app.background.tasks.result", new BackgroundTasksPayload(
                    [.. walk.Focused, .. walk.Backlog, .. walk.Running],
                    ArchiveEncryptionService.Snapshot().Directories,
                    walk.Focused,
                    walk.Backlog,
                    walk.Running,
                    walk.Recent));
            }

            case "app.tasks.clear":
                TaskCenter.Instance.ClearFinished();
                return context.Reply("app.tasks.clear.result", new OkPayload());

            case "app.tags":
                return context.Reply("app.tags.result",
                    new TagsCatalogPayload(TagCatalog.Instance.List().ToList()));

            case "app.tags.delete":
                return context.Reply("app.tags.delete.result",
                    new OkPayload(await TagCatalog.Instance.DeleteAsync(
                        context.Payload<TagDeleteRequest>()?.Name ?? "")));

            case "app.tags.rename":
                var renameTag = context.Payload<TagRenameRequest>();
                return context.Reply("app.tags.rename.result",
                    new OkPayload(await TagCatalog.Instance.RenameAsync(
                        renameTag?.OldName ?? "", renameTag?.NewName ?? "")));

            case "app.tags.create":
                var createTag = context.Payload<TagCreateRequest>();
                TagCatalog.Instance.Ensure(createTag?.Name ?? "", createTag?.Color);
                return context.Reply("app.tags.create.result",
                    new TagsCatalogPayload(TagCatalog.Instance.List().ToList()));

            case "app.tags.color":
                var colorTag = context.Payload<TagColorRequest>();
                return context.Reply("app.tags.color.result",
                    new OkPayload(TagCatalog.Instance.SetColor(colorTag?.Name ?? "", colorTag?.Color ?? "")));

            case "fs.operation.properties":
                return context.Reply("fs.operation.properties.result",
                    await FileOperations.PropertiesAsync(context.Payload<PathsPayload>()?.Paths ?? []));

            case "fs.operation.systemProperties":
                if (!OperatingSystem.IsWindows())
                    return context.Reply("fs.operation.systemProperties.result", new OkPayload(false));

                await FileOperations.ShowPropertiesAsync(context.Payload<PathsPayload>()?.Paths ?? []);
                return context.Reply("fs.operation.systemProperties.result", new OkPayload());

            case "fs.operation.properties.edit":
                return context.Reply("fs.operation.properties.edit.result",
                    await FileOperations.ApplyPropertiesAsync(context.Payload<PropertiesEditRequest>()));

            case "fs.operation.properties.details":
            {
                var path = context.Payload<PathPayload>()?.Path ?? "";

                return context.Reply("fs.operation.properties.details.result",
                    await DirectoryIndex.DetailsAsync(path));
            }

            case "fs.operation.properties.details.set":
                return context.Reply("fs.operation.properties.details.set.result",
                    new OkPayload(await DirectoryIndex.SetDetailsAsync(context.Payload<EntryDetailsRequest>())));

            case "fs.operation.properties.info":
                return context.Reply("fs.operation.properties.info.result",
                    await FileOperations.PropertyInfosAsync(context.Payload<PathsPayload>()?.Paths ?? []));

            case "fs.operation.properties.hash":
            {
                var file = context.Payload<PathPayload>()?.Path ?? "";

                return context.Reply("fs.operation.properties.hash.result",
                    File.Exists(file)
                        ? await PathHasher.HashAsync(file)
                        : new PathHashPayload(null, Localization.Get("the_path_no_longer_exists")));
            }

            case "fs.operation.openWith":
            {
                var path = context.Payload<PathPayload>()?.Path ?? "";

                if (!OperatingSystem.IsWindows())
                    return context.Reply("fs.operation.openWith.result", new OkPayload(false));

                if (!BusyPaths.IsBusy(path))
                    await FileOperations.OpenWithAsync(path);

                return context.Reply("fs.operation.openWith.result", new OkPayload());
            }

            case "fs.openWith.programs":
            {
                if (!OperatingSystem.IsWindows())
                    return context.Reply("fs.openWith.programs.result", new OpenWithProgramsPayload([], []));

                return context.Reply("fs.openWith.programs.result",
                    await ReadOpenWithAsync(context.Payload<PathPayload>()?.Path ?? ""));
            }

            case "fs.openWith.program":
            {
                var request = context.Payload<OpenWithProgramRequest>();

                if (!OperatingSystem.IsWindows())
                    return context.Reply("fs.openWith.program.result", new OkPayload(false));

                if (request is null || BusyPaths.IsBusy(request.FilePath))
                    return context.Reply("fs.openWith.program.result", new OkPayload(false));

                return context.Reply("fs.openWith.program.result",
                    new OkPayload(await OpenWithProgramAsync(request.FilePath, request.ProgramPath)));
            }

            case "fs.history.state":
                return context.Reply("fs.history.state.result",
                    await Task.Run(FileHistory.Instance.State));

            case "fs.history.undo":
                return context.Reply("fs.history.undo.result", await FileHistory.Instance.UndoAsync());

            case "fs.history.redo":
                return context.Reply("fs.history.redo.result", await FileHistory.Instance.RedoAsync());

            case "fs.history.list":
                return context.Reply("fs.history.list.result",
                    await Task.Run(FileHistory.Instance.List));

            case "fs.history.undoTo":
                return context.Reply("fs.history.undoTo.result",
                    await FileHistory.Instance.UndoToAsync(context.Payload<HistoryUndoRequest>()?.Id ?? 0));

            case "fs.operation.terminal":
            {
                var path = context.Payload<PathPayload>()?.Path ?? "";

                if (!BusyPaths.IsBusy(path))
                    await FileOperations.OpenTerminalAsync(path);

                return context.Reply("fs.operation.terminal.result", new OkPayload());
            }

            case "fs.operation.showInExplorer":
            {
                var path = context.Payload<PathPayload>()?.Path ?? "";

                if (!BusyPaths.IsBusy(path))
                    await FileOperations.ShowInExplorerAsync(path);

                return context.Reply("fs.operation.showInExplorer.result", new OkPayload());
            }

            case "shell.verbs":
            {
                var paths = context.Payload<PathsPayload>()?.Paths ?? [];

                if (BusyPaths.FirstConflict(paths) is not null)
                    return context.Reply("shell.verbs.result", new ShellVerbsPayload([]));

                return context.Reply("shell.verbs.result", await ShellMenuClient.ReadAsync(paths));
            }

            case "shell.invoke":
            {
                var request = context.Payload<ShellInvokeRequest>();

                if (request is not null && BusyPaths.FirstConflict(request.Paths) is null)
                    ShellMenuClient.Invoke(request.Paths, request.Verb, request.Offset);

                return context.Reply("shell.invoke.result", new OkPayload(OperatingSystem.IsWindows()));
            }

            default:
                return null;
        }
    }

    /// <summary>
    ///     Hands the selection to the Windows share sheet. The Linux build has no share sheet and
    ///     leaves the Windows-only source out entirely, so the answer is a plain refusal there.
    /// </summary>
    private static Task<ShareResultPayload> ShareAsync(IReadOnlyList<string> paths) =>
#if WINDOWS
        OperatingSystem.IsWindowsVersionAtLeast(10, 0, 17763)
            ? WindowsShare.ShareAsync(paths)
            : Task.FromResult(new ShareResultPayload(false, "Sharing is only available on Windows."));
#else
        Task.FromResult(new ShareResultPayload(false, "Sharing is only available on Windows."));
#endif

    /// <summary>The icon the shell would show, or null when the settings and the shell have none.</summary>
    private static async Task<string?> IconAsync(IconRequest? request)
    {
        if (request is not { Path.Length: > 0 })
            return null;

        var settings = SettingsService.Instance.Current;

        // The setting is a hard off switch: no shell icon of any kind, including a folder's own
        // desktop.ini icon, is shown while it is off.
        if (!settings.UseSystemIcons)
            return null;

        if (OperatingSystem.IsLinux())
            return await LinuxIconAsync(request);

        if (!OperatingSystem.IsWindows())
            return null;

        var icon = await WindowsIconAsync(request, settings);

        if (request.Directory && icon is null)
            Serilog.Log.Debug("The shell returned no icon for the folder {Path}", request.Path);

        return icon;
    }

    [SupportedOSPlatform("linux")]
    private static Task<string?> LinuxIconAsync(IconRequest request) =>
        Task.Run(() => LinuxIcons.DataUrl(request.Path, request.Directory, request.Large));

    [SupportedOSPlatform("windows")]
    internal static async Task<string?> WindowsIconAsync(IconRequest request, AppSettings settings)
    {
        // Shell icon lookups are native Windows paths: forward slashes make a real-path lookup fail
        // silently, while the attribute-based lookup happens to work.
        var path = request.Path.Replace('/', Path.DirectorySeparatorChar);

        // A bare drive root ("N:") is drive-relative to the shell; the root itself is "N:\".
        if (request.Directory && path.Length == 2 && char.IsAsciiLetter(path[0]) && path[1] == ':')
            path += Path.DirectorySeparatorChar;

        // A folder's own icon (desktop.ini) is read from its path; the jumbo list is index-based and
        // can hand back a different image for a custom icon, so folders use the shell item factory
        // for a large image and the HICON directly for a small one.
        if (request.Directory && settings.UseCustomFolderIcons && await HasCustomFolderIconAsync(path)
            && await StaThread.RunAsync(() => request.Large
                    ? ShellIcon.ShellItemDataUrl(path) ?? ShellIcon.DataUrl(path, true, false)
                    : ShellIcon.DataUrl(path, true, false),
                ShellWorkPriority.Foreground, StaThread.IconDeadline) is { } custom)
            return custom;

        // Shortcuts and executables carry their icon in the file itself, so they must be looked up
        // for real; asking by extension would give every .lnk the same picture.
        var perFile = !request.Directory && PerFileIconExtensions.Contains(Path.GetExtension(path));

        // Folders are asked by attribute too unless a desktop.ini icon was handled above. A real
        // folder lookup depends on the shell namespace and quietly returns nothing on some systems;
        // the attribute lookup always gives the normal Windows folder icon. Volume roots are the
        // exception: the shell gives them the drive or share icon only through a real lookup.
        var byAttributes = !perFile && !(request.Directory && ShellIconKey.IsVolumeRoot(path));

        // An extension's icon is one shared shell answer; a .lnk runs a handler that can wait on a
        // dead share. Cheap work goes first, so a wall of executables cannot hide every folder.
        var priority = perFile ? ShellWorkPriority.Background : ShellWorkPriority.Foreground;

        // Per-file icon handlers need an STA caller; the thread pool silently gets a generic glyph.
        // Large requests use the 256px image list for folders too, not just files.
        return await StaThread.RunAsync(() => request.Large
                ? ShellIcon.JumboDataUrl(path, request.Directory, byAttributes)
                : ShellIcon.DataUrl(path, request.Directory, byAttributes),
            priority, StaThread.IconDeadline);
    }

    /// <summary>An icon file chosen by the user, as a data URL.</summary>
    private static async Task<string?> IconFileAsync(string? path)
    {
        if (string.IsNullOrWhiteSpace(path) || !File.Exists(path))
            return null;

        var extension = Path.GetExtension(path).ToLowerInvariant();
        var media = extension switch
        {
            ".png" => "image/png",
            ".jpg" or ".jpeg" => "image/jpeg",
            ".gif" => "image/gif",
            ".webp" => "image/webp",
            ".svg" => "image/svg+xml",
            ".ico" => "image/x-icon",
            _ => null
        };

        if (media is null)
            return null;

        var bytes = (await Try.Run(() => File.ReadAllBytesAsync(path))).GetOrNull();

        return bytes is null ? null : $"data:{media};base64,{Base64.EncodeToString(bytes)}";
    }

    /// <summary>Records (or clears) the icon of one entry in its folder's index.</summary>
    private static async Task<bool> SetIconOverrideAsync(IconOverrideRequest? request)
    {
        if (request is not { Directory.Length: > 0, Name.Length: > 0 })
            return false;

        if (!Directory.Exists(request.Directory))
            return false;

        var saved = await DirectoryIndex.SetIconAsync(request.Directory, request.Name, request.Source);

        // The list already holds the old source; announcing the folder makes it read the new one.
        if (saved)
            WindowManager.Instance.RunOnMainWindow(() =>
                WindowManager.Instance.Notify("fs.changed", new FsChangedPayload(request.Directory)));

        return saved;
    }

    /// <summary>The conflict choices name workspace paths, so they are mapped like the sources.</summary>
    private static async Task<List<TransferDecision>?> MapDecisionsAsync(List<TransferDecision>? decisions)
    {
        if (decisions is null)
            return null;

        var mapped = new List<TransferDecision>(decisions.Count);

        foreach (var decision in decisions)
            mapped.Add(decision with { Source = await MapWorkspacePathAsync(decision.Source) });

        return mapped;
    }

    /// <summary>One slice of the gallery, scanning the folders only when asked to.</summary>
    private static async Task<FsGalleryPayload> GalleryPageAsync(GalleryRequest? request)
    {
        var (entries, total) = await Gallery.Instance.PageAsync(request?.Offset ?? 0, request?.Count ?? 150,
            request?.Refresh ?? false);

        return new(entries, total);
    }

    /// <summary>Whether a folder defines its own icon, which Explorer reads from desktop.ini.</summary>
    [SupportedOSPlatform("windows")]
    private static async Task<bool> HasCustomFolderIconAsync(string directory)
    {
        var now = Environment.TickCount64;

        if (CustomFolderIcons.TryGetValue(directory, out var recent) &&
            now - recent.Checked < CustomFolderIconCheckMs)
            return recent.Custom;

        var desktopIni = Path.Combine(directory, "desktop.ini");

        // One stat answers both "does it exist" and "did it change". A missing file reports the
        // file-time epoch rather than zero, which is what marks it as absent. A dead network share
        // can stall the stat, so it runs off the request thread.
        var missing = DateTime.FromFileTimeUtc(0).Ticks;
        var stamp = await Task.Run(() =>
            Try.Run(() => File.GetLastWriteTimeUtc(desktopIni).Ticks).GetOrElse(_ => 0L));

        if (CustomFolderIcons.TryGetValue(directory, out var known) && known.Stamp == stamp)
        {
            CustomFolderIcons[directory] = (known.Custom, stamp, Environment.TickCount64);
            return known.Custom;
        }

        var custom = false;

        if (stamp > missing)
            try
            {
                await foreach (var line in File.ReadLinesAsync(desktopIni))
                    if (line.StartsWith("IconResource", StringComparison.OrdinalIgnoreCase)
                        || line.StartsWith("IconFile", StringComparison.OrdinalIgnoreCase))
                    {
                        custom = true;
                        break;
                    }
            }
            catch (Exception ex)
            {
                Serilog.Log.Debug(ex, "Could not read {Path}", desktopIni);
            }

        if (CustomFolderIcons.Count > CustomFolderIconLimit)
            CustomFolderIcons.Clear();

        CustomFolderIcons[directory] = (custom, stamp, Environment.TickCount64);
        return custom;
    }

    /// <summary>Pins the given folders to Quick access, in order, and answers with the resulting list.</summary>
    private static async Task<List<PlaceEntry>> SetPlacesAsync(List<string>? paths)
    {
        await SettingsService.Instance.UpdateSilentlyAsync(settings => settings with
        {
            QuickAccess = paths
        });

        return await GetPlacesAsync();
    }

    /// <summary>Remembers the tabs that are open now, so the next launch can put the same ones back.</summary>
    private static async Task<bool> SaveOpenTabsAsync(OpenTabsRequest? request)
    {
        if (request is null)
            return false;

        // A cap keeps a misbehaving window from growing settings.toml without bound.
        var tabs = request.Tabs.Where(tab => tab.Length > 0).Take(64).ToList();

        var pinned = request.Pinned?
            .Where(index => index >= 0 && index < tabs.Count)
            .Distinct()
            .Order()
            .Take(64)
            .ToList() ?? [];

        var groups = request.Groups?
            .Where(group => group.Id.Length > 0 && group.Name.Length > 0 && group.Color.Length > 0)
            .Take(32)
            .Select(group => group with
            {
                Tabs = group.Tabs
                    .Where(index => index >= 0 && index < tabs.Count)
                    .Distinct()
                    .Order()
                    .ToList()
            })
            .Where(group => group.Tabs.Count > 0)
            .ToList() ?? [];

        var savedGroups = request.SavedGroups?
            .Where(group => group.Name.Length > 0)
            .Take(32)
            .Select(group => group with
            {
                Tabs = group.Tabs.Where(tab => tab.Length > 0).Take(64).ToList()
            })
            .Where(group => group.Tabs.Count > 0)
            .ToList() ?? [];

        await SettingsService.Instance.UpdateSilentlyAsync(settings => settings with
        {
            OpenTabs = tabs,
            ActiveTab = Math.Clamp(request.Active, 0, Math.Max(tabs.Count - 1, 0)),
            PinnedTabs = pinned,
            TabGroups = groups,
            SavedTabGroups = savedGroups
        });

        return true;
    }

    /// <summary>Remembers how one directory is shown.</summary>
    private static Task<bool> SaveViewAsync(ViewRequest? request) =>
        request is null || request.Directory.Length == 0
            ? Task.FromResult(false)
            : DirectoryIndex.SaveViewAsync(request.Directory, request.View);

    /// <summary>Stores one entry's tags by id, creating catalogue entries for new names.</summary>
    private static async Task<bool> SaveTagsAsync(TagsRequest? request)
    {
        if (request is null || request.Directory.Length == 0 || request.Name.Length == 0)
            return false;

        var catalog = TagCatalog.Instance;
        var ids = catalog.ResolveIds(request.Tags, request.Colors);
        var saved = await DirectoryIndex.SetTagsAsync(request.Directory, request.Name, ids);

        if (saved)
            catalog.Record(request.Directory, request.Tags, request.Colors);

        return saved;
    }

    /// <summary>Renames one pinned folder; an empty name goes back to the folder's own name.</summary>
    private static async Task<List<PlaceEntry>> RenamePlaceAsync(PlaceRenameRequest? request)
    {
        if (request is not { Path.Length: > 0 })
            return await GetPlacesAsync();

        var names = new Dictionary<string, string>(
            SettingsService.Instance.Current.PlaceNameOverrides, PathComparison.Comparer);

        if (string.IsNullOrWhiteSpace(request.Name))
            names.Remove(request.Path);
        else
            names[request.Path] = request.Name.Trim();

        await SettingsService.Instance.UpdateSilentlyAsync(settings => settings with
        {
            PlaceNames = names
        });

        return await GetPlacesAsync();
    }

    /// <summary>
    ///     Renames a volume, the way Explorer does. Windows wants administrator rights for a fixed
    ///     volume, so the answer says so instead of only reporting a failure.
    /// </summary>
    private static Task<DriveRenamePayload> RenameDriveAsync(DriveRenameRequest? request) =>
        Task.Run(() => RenameDrive(request));

    private static DriveRenamePayload RenameDrive(DriveRenameRequest? request)
    {
        if (request is not { Root.Length: > 0 })
            return new(false, false, "The volume root is missing.");

        var label = request.Label?.Trim() ?? "";

        if (label.Length > 32 || label.IndexOfAny(InvalidLabelChars) >= 0)
            return new(false, false,
                "A volume label can be at most 32 characters and cannot contain \\ / : * ? \" < > |.");

        if (!OperatingSystem.IsWindows())
            return new(false, false, "Volume labels can only be changed on Windows.");

        return RenameWindowsDrive(request.Root, label);
    }

    [SupportedOSPlatform("windows")]
    private static DriveRenamePayload RenameWindowsDrive(string root, string label)
    {
        if (SetVolumeLabel(root, label))
            return new(true, false, null);

        var error = Marshal.GetLastWin32Error();

        return error == ErrorAccessDenied
            ? new(false, true, "Windows needs administrator rights to rename this volume.")
            : new(false, false, $"Windows refused the volume label (error {error}).");
    }

    [SupportedOSPlatform("windows")]
    [LibraryImport("kernel32.dll", EntryPoint = "SetVolumeLabelW", StringMarshalling = StringMarshalling.Utf16,
        SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static partial bool SetVolumeLabel(string root, string label);

    /// <summary>
    ///     Remembers the user's choice and applies it now. The stored flag is what lets the next
    ///     launch put a lost registry entry back.
    /// </summary>
    private static async Task<SchemeStatusPayload> SetSchemeAsync(bool enabled)
    {
        // Report what the registry actually ended up with, not what was asked for: Windows can
        // refuse the change, and a toggle that lies is worse than one that stays put.
        var status = await Task.Run(() =>
        {
            if (enabled)
                UrlScheme.Register();
            else
                UrlScheme.Unregister();

            return UrlScheme.Status();
        });

        await SettingsService.Instance.UpdateAsync(settings => settings with
        {
            LinksEnabled = status.PathMatches
        });
        WindowsIntegration.Refresh(SettingsService.Instance.Current);

        return status;
    }

    /// <summary>Hands a file to the shell, which opens it with whatever the user made its default.</summary>
    private static async Task<bool> OpenFileAsync(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return false;

        var original = path;
        path = await ResolveArchiveEntryAsync(path);

        if (!File.Exists(path)) return false;

        // Record the file the user opened, not the temporary copy extracted from an archive. A
        // virtual archive path is not a real file and is skipped by the history store. The record
        // reaches both the recent list and the frequent ranking.
        await HistoryService.Instance.RecordFileVisitAsync(original);
        WindowManager.Instance.Notify("history.changed", new OkPayload());

        return await Task.Run(() => Try.Run(() =>
            {
                // UseShellExecute hands the file to the desktop: the shell on Windows, xdg-open on
                // Linux, open on macOS. StartAndForget cannot be used here, because a shell start
                // may hand the request to a running program and create no process to return an id
                // for, so that API refuses UseShellExecute outright.
                Process.Start(new ProcessStartInfo(path)
                {
                    UseShellExecute = true,
                    // A script or program started from a file expects the file's folder as its working
                    // directory, the way Explorer starts it. Without this, a .bat that calls a relative
                    // path next to it runs in the app's folder and silently does nothing. Linux and
                    // macOS launchers ignore the value.
                    WorkingDirectory = Path.GetDirectoryName(path) ?? ""
                })?.Dispose();
                return true;
            })
            .OnFailure(ex => Serilog.Log.Warning(ex, "Could not open {Path}", path))
            .IsSuccess);
    }

    /// <summary>Points the folder watcher at the surface that is on screen.</summary>
    private static bool Watch(IReadOnlyList<string> paths, string? owner)
    {
        DirectoryWatcher.Instance.Watch(
            paths.Where(path => !StorageLocationService.IsUnavailableWslPath(path)).ToList(), owner);
        return true;
    }

    /// <summary>
    ///     Turns entry and file progress into the ping the recycle view follows. Entry changes are
    ///     always sent; file progress is paced so a huge tree cannot flood the ping journal.
    /// </summary>
    private static Action<RecycleProgress> RecycleProgressReporter()
    {
        var lastAt = 0L;
        string? lastId = null;
        var lastDone = -1;
        var lastFilesDone = -1L;
        var lastFilesTotal = -1L;

        return progress =>
        {
            var now = Environment.TickCount64;
            var entryChanged = !string.Equals(progress.Id, lastId, StringComparison.Ordinal)
                               || progress.Done != lastDone;
            var fileChanged = progress.FilesDone != lastFilesDone || progress.FilesTotal != lastFilesTotal;
            var finished = progress.Done >= progress.Total
                           || progress.FilesTotal > 0 && progress.FilesDone >= progress.FilesTotal;

            if (!entryChanged && !(fileChanged && (finished || now >= lastAt + 100)))
                return;

            lastAt = now;
            lastId = progress.Id;
            lastDone = progress.Done;
            lastFilesDone = progress.FilesDone;
            lastFilesTotal = progress.FilesTotal;

            var payload = new FsRecycleProgressPayload(progress.Done, progress.Total, progress.Id,
                progress.Name, progress.FilesDone, progress.FilesTotal);
            Try.Run(() => WindowManager.Instance.RunOnMainWindow(
                () => WindowManager.Instance.Notify("fs.recycle.progress", payload)));
        };
    }

    /// <summary>
    ///     Runs the app once with administrator rights and answers with every leftover record it can
    ///     see — including the profiles and folders this window may not read.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static async Task<NativeResponse?> ListOrphansAsAdmin(NativeContext context)
    {
        var taskId = TaskCenter.Instance.Start("operation", Localization.Get("scanning_the_recycle_bin"));
        var report = TempReportPath();
        var allAccounts = string.Equals(context.Payload<RecycleListRequest>()?.Mode, "all",
            StringComparison.OrdinalIgnoreCase);
        var started = allAccounts
            ? await RunElevatedAsync(Constants.OrphansReportArgument, report, Constants.AllAccountsArgument)
            : await RunElevatedAsync(Constants.OrphansReportArgument, report);

        if (started != ElevatedStart.Started)
        {
            _lastAdminEntries = null;
            var cancelled = started == ElevatedStart.Cancelled;
            if (cancelled)
                TaskCenter.Instance.Dismiss(taskId);
            else
                TaskCenter.Instance.Fail(taskId, Localization.Get("the_recycle_bin_could_not_be_read"));

            return context.Reply("fs.recycle.admin.list.result",
                new AdminOrphansPayload([], Cancelled: cancelled, Failed: !cancelled));
        }

        var json = (await Try.Run(() => File.ReadAllTextAsync(report))).GetOrNull();
        var entries = json is null
            ? null
            : Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.ListRecycleEntry))
                .OnFailure(ex => Instance.Log.Warning(ex, "Could not read the elevated report"))
                .GetOrNull();

        await RemoveFileAsync(report);

        if (entries is null)
        {
            _lastAdminEntries = null;
            TaskCenter.Instance.Fail(taskId, Localization.Get("the_recycle_bin_could_not_be_read"));
            return context.Reply("fs.recycle.admin.list.result", new AdminOrphansPayload([], false, true));
        }

        _lastAdminEntries = entries;
        TaskCenter.Instance.Complete(taskId);
        return context.Reply("fs.recycle.admin.list.result", new AdminOrphansPayload(entries, false, false));
    }

    /// <summary>
    ///     Runs the elevated helper with deletion enabled and reads the leftovers it reports. The
    ///     helper re-lists after deleting, so a non-empty answer is the exact remaining set.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static async Task<(ElevatedStart Started, IReadOnlyList<RecycleEntry>? Remaining)> RunElevatedPurgeAsync()
    {
        var report = TempReportPath();
        var started = await RunElevatedAsync(Constants.OrphansReportArgument, report,
            Constants.OrphansDeleteArgument);

        if (started != ElevatedStart.Started)
        {
            await RemoveFileAsync(report);
            return (started, null);
        }

        var json = (await Try.Run(() => File.ReadAllTextAsync(report))).GetOrNull();
        var entries = json is null
            ? null
            : Try.Run(() => JsonSerializer.Deserialize(json, AppJsonContext.Default.ListRecycleEntry))
                .OnFailure(ex => Instance.Log.Warning(ex, "Could not read the elevated recycle report"))
                .GetOrNull();

        await RemoveFileAsync(report);

        return entries is null
            ? (ElevatedStart.Started, null)
            : (ElevatedStart.Started, RecycleBin.OrphanEntries(entries));
    }

    /// <summary>Runs the same elevated helper with deletion enabled.</summary>

    /// <summary>
    ///     Blocks a delete that touches a protected path until the window confirms it after the
    ///     configured delay. Null means the operation may run; otherwise the body is the reply.
    /// </summary>
    private static DeletePayload? GuardDelete(string? confirm, string key, IReadOnlyList<string> paths)
    {
        if (GuardChange(confirm, key, paths) is not { } blocked)
            return null;

        return new(false, Required: true, Token: blocked.Token, Protected: blocked.Hits,
            DelaySeconds: blocked.DelaySeconds);
    }

    /// <summary>
    ///     The same check for anything else that changes a protected path: a move, a rename, or a
    ///     write into a folder. Null means the operation may run.
    /// </summary>
    private static Guard? GuardChange(string? confirm, string key, IReadOnlyList<string> paths,
        string? contentDirectory = null)
    {
        var hits = Protection.Hits(paths, contentDirectory);
        if (hits.Count == 0)
            return null;

        var delay = Protection.DelaySeconds(SettingsService.Instance.Current);
        var remaining = 0;

        if (!string.IsNullOrEmpty(confirm) && DeleteGuard.Validate(confirm, key, delay, out remaining))
            return null;

        // Still too early: keep the same token and tell the window how much is left.
        return new Guard(
            remaining > 0 ? confirm! : DeleteGuard.Issue(key),
            hits,
            remaining > 0 ? remaining : delay);
    }

    /// <summary>What a blocked change has to hand back to the window.</summary>
    private sealed record Guard(string Token, IReadOnlyList<ProtectedHit> Hits, int DelaySeconds);

    [SupportedOSPlatform("windows")]
    private static async Task<NativeResponse?> PurgeOrphansAsAdmin(NativeContext context)
    {
        var taskId = TaskCenter.Instance.Start("delete",
            Localization.Get("purging_orphaned_recycle_bin_records"));
        var (started, remaining) = await RunElevatedPurgeAsync();

        if (started == ElevatedStart.Started)
            RecycleBin.Invalidate();

        if (started == ElevatedStart.Cancelled)
        {
            TaskCenter.Instance.Dismiss(taskId);
            return context.Reply("fs.recycle.admin.purge.result",
                new AdminPurgePayload(false, Cancelled: true, Failed: false, []));
        }

        if (started == ElevatedStart.Failed)
        {
            TaskCenter.Instance.Fail(taskId, Localization.Get("the_recycle_bin_could_not_be_read"));
            return context.Reply("fs.recycle.admin.purge.result",
                new AdminPurgePayload(false, Cancelled: false, Failed: true, []));
        }

        if (remaining is null)
        {
            TaskCenter.Instance.Fail(taskId, Localization.Get("the_recycle_bin_could_not_be_read"));
            return context.Reply("fs.recycle.admin.purge.result",
                new AdminPurgePayload(false, Cancelled: false, Failed: true, []));
        }

        _lastAdminEntries = remaining;

        if (remaining.Count == 0)
            TaskCenter.Instance.Complete(taskId);
        else
            TaskCenter.Instance.Fail(taskId, Localization.Get("some_items_could_not_be_deleted"));

        return context.Reply("fs.recycle.admin.purge.result",
            new AdminPurgePayload(remaining.Count == 0, Cancelled: false, Failed: false, remaining));
    }

    /// <summary>
    ///     Empties only the entries the window currently lists: the caller supplies their ids and
    ///     the scope never widens to profiles an elevated scan could discover. Elevation asks only
    ///     for the listed ids that refused the current token.
    /// </summary>
    private static async Task<NativeResponse?> EmptyListedRecycleAsync(NativeContext context,
        RecycleListRequest request, IReadOnlyList<string> ids)
    {
        var targetIds = ids.Where(id => id.Length > 0).Distinct(StringComparer.Ordinal).ToList();
        if (targetIds.Count == 0)
            return context.Reply("fs.recycle.empty.result", new DeletePayload(true));

        var known = new Dictionary<string, RecycleEntry>(StringComparer.Ordinal);
        foreach (var entry in await RecycleBin.ListAsync(true))
            known.TryAdd(entry.Id, entry);
        if (_lastAdminEntries is { } adminEntries)
            foreach (var entry in adminEntries)
                known.TryAdd(entry.Id, entry);

        RecycleEntry EntryOf(string id) => known.TryGetValue(id, out var entry)
            ? entry
            : new RecycleEntry(id, "", "", 0, 0, false, false, null, false, "", false);

        var targets = targetIds.Select(EntryOf).ToList();
        var originalPaths = targets.Select(entry => entry.OriginalPath)
            .Where(path => path.Length > 0)
            .ToList();
        var guardKey = DeleteGuard.KeyForRecycle(targetIds);
        var taskId = TaskCenter.Instance.Start("delete", Localization.Get("emptying_the_recycle_bin"),
            targetIds.Count, cancellable: true);
        var token = TaskCenter.Instance.TokenFor(taskId);

        try
        {
            TaskCenter.Instance.UpdateTotal(taskId, targetIds.Count, 0);

            if (GuardDelete(request.Confirm, guardKey, originalPaths) is { } blocked)
            {
                TaskCenter.Instance.Complete(taskId);
                return context.Reply("fs.recycle.empty.result", blocked);
            }

            var reporter = RecycleProgressReporter();
            var names = targets.Where(entry => entry.Name.Length > 0)
                .ToDictionary(entry => entry.Id, entry => entry.Name, StringComparer.Ordinal);
            var failedIds = new List<string>();

            await RecycleBin.DeleteManyAsync(targetIds,
                (count, _) => TaskCenter.Instance.Progress(taskId, count, 0), token, failedIds,
                progress => reporter(progress with
                {
                    Name = progress.Name ?? (progress.Id is not null
                        && names.TryGetValue(progress.Id, out var entryName)
                            ? entryName
                            : null)
                }));

            if (failedIds.Count > 0 && OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper)
            {
                var elevated = await ElevatedOperation.DeleteRecycleAsync([.. failedIds], progress =>
                {
                    TaskCenter.Instance.UpdateTotal(taskId, progress.Total, progress.BytesTotal);
                    TaskCenter.Instance.Progress(taskId, progress.Done, progress.BytesDone);
                }, token);

                failedIds = elevated.Ok
                    ? []
                    : elevated.Failed is { Length: > 0 } stillFailed
                        ? [.. stillFailed]
                        : failedIds;
            }

            RecycleBin.Invalidate();
            var remaining = failedIds.Select(EntryOf).ToList();

            if (_lastAdminEntries is not null)
                _lastAdminEntries = remaining;

            reporter(new RecycleProgress(targetIds.Count - remaining.Count, targetIds.Count, null, null));

            if (remaining.Count == 0)
                TaskCenter.Instance.Complete(taskId);
            else
                TaskCenter.Instance.Fail(taskId, Localization.Get("some_items_could_not_be_deleted"));

            return context.Reply("fs.recycle.empty.result", new DeletePayload(remaining.Count == 0,
                Error: remaining.Count == 0 ? null : Localization.Get("some_items_could_not_be_deleted"),
                Failed: remaining.Count,
                Remaining: remaining.Count == 0 ? null : remaining));
        }
        catch (OperationCanceledException)
        {
            TaskCenter.Instance.Dismiss(taskId);
            return context.Reply("fs.recycle.empty.result",
                new DeletePayload(false, Error: Localization.Get("cancelled"), Cancelled: true));
        }
        catch (Exception exception)
        {
            TaskCenter.Instance.Fail(taskId, exception.Message);
            return context.Reply("fs.recycle.empty.result",
                new DeletePayload(false, Error: exception.Message, Failed: 0));
        }
    }

    private static Task RemoveFileAsync(string path) =>
        Task.Run(() =>
        {
            Try.Run(() => File.Delete(path))
                .OnFailure(ex => Instance.Log.Warning(ex, "Could not remove {Path}", path));
        });

    /// <summary>
    ///     Starts this executable elevated for one short-lived run. Windows shows the UAC prompt;
    ///     declining it is not an error, so the caller only learns that nothing happened.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static async Task<ElevatedStart> RunElevatedAsync(params string[] arguments)
    {
        if (!OperatingSystem.IsWindows())
            return ElevatedStart.Failed;

        if (Environment.ProcessPath is not { Length: > 0 } executable)
            return ElevatedStart.Failed;

        var startInfo = new ProcessStartInfo(executable)
        {
            UseShellExecute = true,
            Verb = "runas"
        };

        foreach (var argument in arguments)
            startInfo.ArgumentList.Add(argument);

        try
        {
            var code = await ProcessRunner.RunAsync(startInfo);
            if (code == 0)
                return ElevatedStart.Started;

            if (code is null)
                Instance.Log.Warning("The elevated helper did not start");
            else
                Instance.Log.Warning("The elevated helper exited with code {Code}", code);
            return ElevatedStart.Failed;
        }
        catch (Win32Exception ex) when (ex.NativeErrorCode == ErrorCancelledByUser)
        {
            Instance.Log.Information("The user declined the elevation prompt");
            return ElevatedStart.Cancelled;
        }
        catch (Exception ex)
        {
            Instance.Log.Warning(ex, "Could not start the elevated helper");
            return ElevatedStart.Failed;
        }
    }

    private static string TempReportPath() =>
        Path.Combine(Constants.TempDirectory, $"yafm-orphans-{Guid.NewGuid():N}.json");

    /// <summary>The listing still running for each tab, so the next one can stop it.</summary>
    private static readonly ConcurrentDictionary<string, CancellationTokenSource> ListingCancellations =
        new(StringComparer.Ordinal);

    /// <summary>
    ///     Everything about a folder except its entries: the view, tags, cached sizes and how many
    ///     entries there are. The entries come from the data plane as paged columnar blocks, and both
    ///     share one walk through <see cref="ListingSource" /> when they are asked for together.
    /// </summary>
    private static async Task<NativeResponse?> ListMetaAsync(NativeContext context)
    {
        var request = context.Payload<FsListRequest>();
        var perfStarted = Perf.Now();
        var requested = request?.Path ?? "";
        if (StorageLocationService.IsUnavailableWslPath(requested))
            throw FolderFailure(new DirectoryNotFoundException(), requested);

        // The window asks for metadata before it paints a folder, and that call is the one that
        // decides whether the saved listing is still current. A watched folder answers from the walk
        // that is already on screen while one background pass refreshes it; the pages that follow
        // are cut from that walk instead of starting one of their own.
        var path = request?.Path ?? "";
        var listing = ListingSource.Instance.RefreshAsync(path, request?.Sizes ?? true,
            request?.Refresh ?? false, CancellationToken.None);

        // The repository status is read while the folder is walked; it is usually cached and must
        // never make the folder itself wait longer than the walk already does. A repository whose
        // status still has to be read holds the reply for the grace only: the badges arrive with
        // the read that run asks for, instead of a folder that takes as long as `git status` does.
        var git = GitStatus.Instance.ListingAsync(path, GitGrace);

        var payload = await listing;

        // Looking at the parent of a repository is the usual way to find it, so the children are
        // probed for markers — but behind this reply. Probing up to 512 children and reading a status
        // per repository takes far longer than the walk, so the reply carries the badges a previous
        // scan found and the scan is started beside it. A scan that changes the answer asks for this
        // folder to be read again, which is how the badges arrive after the rows instead of before.
        var children = payload.Entries.Where(entry => entry.IsDirectory).Select(entry => entry.Name).ToList();
        var repositories = GitStatus.KnownRepositories(payload.Path);

        _ = GitStatus.Instance.ScanRepositoriesAsync(payload.Path, children);

        var metaReply = context.Reply("fs.list.meta.result", new FsListMetaPayload(
            payload.Path,
            payload.Parent,
            payload.Entries.Count,
            DirectoryIndex.SignatureOf(payload.Entries),
            payload.View,
            payload.Tags,
            payload.TagColors,
            payload.AllTags,
            payload.Counts,
            payload.FolderSizes,
            payload.ArchiveEncrypted,
            repositories,
            await git,
            payload.Archive));

        if (Perf.Enabled)
            Serilog.Log.Information("fs.list.meta id={Id} path={Path} ms={Ms:F1}",
                request?.Id ?? "", payload.Path, Perf.Ms(perfStarted));

        return metaReply;
    }

    /// <summary>
    ///     Lists a folder for one tab. A tab has one folder on screen, so asking for another one
    ///     cancels the walk the user left behind instead of letting both run to completion.
    /// </summary>
    private static async Task<NativeResponse?> ListWithCancellationAsync(NativeContext context)
    {
        var request = context.Payload<FsListRequest>();
        var id = request?.Id;

        CancellationTokenSource? cancellation = null;

        if (id is { Length: > 0 })
        {
            cancellation = new();

            if (ListingCancellations.TryRemove(id, out var previous))
                Try.Run(previous.Cancel);
        }

        if (id is { Length: > 0 })
            ListingCancellations[id] = cancellation!;

        try
        {
            return context.Reply("fs.list.result", await ListAsync(request?.Path, request?.Sizes ?? true,
                request?.IncludeLinks ?? false, request?.CodePage ?? 0, request?.Password,
                cancellation?.Token ?? CancellationToken.None));
        }
        finally
        {
            if (id is { Length: > 0 } && cancellation is not null
                                         && ListingCancellations.TryGetValue(id, out var current)
                                         && ReferenceEquals(current, cancellation))
                ListingCancellations.TryRemove(id, out _);
        }
    }

    /// <summary>
    ///     Everything the folder holds, stopping as soon as a newer listing supersedes this one.
    ///     Entries are built straight from the enumeration's own data: no object per entry is kept
    ///     between the read and the sort, and the sort runs once on the finished rows.
    /// </summary>
    private static ScanResult ReadFolder(string directory, Dictionary<string, string> icons, CancellationToken cancellationToken)
    {
        const int CheckEvery = 512;
        var folders = new List<FileEntry>();
        var files = new List<FileEntry>();
        var foldersSorted = true;
        var filesSorted = true;
        var uncheckedArchives = new List<(string Name, string Path, long Size)>();
        var hasIcons = icons.Count > 0;
        var hasShortcuts = false;
        var hasHiddenOrSystem = false;
        var count = 0;

        foreach (var raw in new FileSystemEnumerable<ListedEntry?>(directory,
                     static (ref FileSystemEntry entry) => ReadListedEntry(ref entry),
                     ListingOptions)
                 {
                     ShouldIncludePredicate = static (ref FileSystemEntry entry) =>
                         !DirectoryIndex.IsIndexFile(entry.FileName)
                 })
        {
            // Checking after every entry would cost more than the walk itself; a page is enough.
            if (++count % CheckEvery == 0)
                cancellationToken.ThrowIfCancellationRequested();

            if (raw is not { } listed)
                continue;

            var (target, valid) = LinkOf(listed.FullPath, listed.IsDirectory, listed.Attributes);
            var entry = new FileEntry(
                listed.Name,
                listed.FullPath,
                listed.IsDirectory,
                listed.Size,
                listed.Modified,
                (listed.Attributes & FileAttributes.Hidden) != 0,
                (listed.Attributes & FileAttributes.System) != 0,
                hasIcons ? icons.GetValueOrDefault(listed.Name) : null,
                listed.Created,
                target,
                valid,
                0);

            // Only archive files carry the "asks for a password" mark. A cached answer is free;
            // the rest are checked after the folder is on screen, because opening a large
            // container just to draw a lock is what made a drive full of archives crawl.
            if (!entry.IsDirectory && Archives.IsArchive(entry.Name))
            {
                if (Archives.KnownEncryption(entry.FullPath, entry.Size, listed.ModifiedTicks) is { } known)
                    entry = entry with { IsEncrypted = known };
                else if (entry.Size <= Archives.MaxEncryptionCheckSize)
                    uncheckedArchives.Add((entry.Name, entry.FullPath, entry.Size));
            }

            if (!entry.IsDirectory && entry.Name.EndsWith(".lnk", StringComparison.OrdinalIgnoreCase))
                hasShortcuts = true;

            if (entry.IsHidden || entry.IsSystem)
                hasHiddenOrSystem = true;

            // Windows hands entries out in its own name order, so each half usually arrives sorted
            // and the sort can be skipped; any other order still pays for the sort the same way.
            if (entry.IsDirectory)
            {
                if (folders.Count > 0 && StringComparer.OrdinalIgnoreCase.Compare(folders[^1].Name, entry.Name) > 0)
                    foldersSorted = false;

                folders.Add(entry);
            }
            else
            {
                if (files.Count > 0 && StringComparer.OrdinalIgnoreCase.Compare(files[^1].Name, entry.Name) > 0)
                    filesSorted = false;

                files.Add(entry);
            }
        }

        cancellationToken.ThrowIfCancellationRequested();

        if (!foldersSorted)
            folders.Sort(SortEntries);

        if (!filesSorted)
            files.Sort(SortEntries);

        if (files.Count > 0)
            folders.AddRange(files);

        return new ScanResult(folders, uncheckedArchives, hasShortcuts, hasHiddenOrSystem);
    }

    /// <summary>
    ///     Reads one entry from the enumeration, treating an entry whose metadata cannot be read as
    ///     absent instead of failing the whole folder. Normal entries never throw here.
    /// </summary>
    private static ListedEntry? ReadListedEntry(ref FileSystemEntry entry)
    {
        try
        {
            return new ListedEntry(
                entry.FileName.ToString(),
                entry.ToFullPath(),
                entry.IsDirectory,
                entry.IsDirectory ? 0 : entry.Length,
                entry.LastWriteTimeUtc.ToUnixTimeMilliseconds(),
                entry.CreationTimeUtc.ToUnixTimeMilliseconds(),
                entry.Attributes,
                entry.LastWriteTimeUtc.UtcDateTime.Ticks);
        }
        catch (Exception)
        {
            return null;
        }
    }

    /// <summary>The enumeration options the listing uses: everything the folder holds, links included.</summary>
    private static readonly EnumerationOptions ListingOptions = new()
    {
        RecurseSubdirectories = false,
        IgnoreInaccessible = false,
        AttributesToSkip = 0
    };

    /// <summary>One entry as the enumeration read it, before its row is built.</summary>
    private readonly record struct ListedEntry(
        string Name,
        string FullPath,
        bool IsDirectory,
        long Size,
        long Modified,
        long Created,
        FileAttributes Attributes,
        long ModifiedTicks);

    private sealed record ScanResult(
        List<FileEntry> Entries,
        List<(string Name, string Path, long Size)> UncheckedArchives,
        bool HasShortcuts,
        bool HasHiddenOrSystem);

    /// <summary>
    ///     The names a folder holds, files and folders alike, for the address bar's completion. Nothing
    ///     is measured, tagged, indexed or paged: a plain enumeration is what a suggestion list is
    ///     worth, so this deliberately does not go through <see cref="ListAsync" />.
    /// </summary>
    private static List<string> ChildNames(string? path)
    {
        // An archive's inner folder only exists once its container is parsed, which is far more than a
        // suggestion list is worth, so an archive location completes nothing instead of stalling.
        if (Archives.TrySplit(path ?? "", out _, out _))
            return [];

        if (StorageLocationService.IsUnavailableWslPath(path))
            return [];

        // A path the shell cannot spell is nothing to complete, not a failed request.
        var directory = Try.Run(() => new DirectoryInfo(ResolvePath(path))).GetOrNull();

        if (directory is not { Exists: true })
            return [];

        var names = new List<string>();

        try
        {
            foreach (var info in directory.EnumerateFileSystemInfos())
            {
                // The address bar completes the folders beside what is being typed, like Explorer's
                // does, and the app's own hidden index is not one of them.
                if (info is not DirectoryInfo || DirectoryIndex.IsIndexFile(info.Name))
                    continue;

                names.Add(info.Name);
            }
        }
        catch (Exception ex)
        {
            // A folder this account cannot read completes nothing rather than failing the bar.
            Instance.Log.Debug(ex, "Could not read the names in {Path}", path);
            return [];
        }

        names.Sort(StringComparer.OrdinalIgnoreCase);
        return names;
    }

    /// <summary>Folders first, then names, the way Explorer orders a listing.</summary>
    private static int SortEntries(FileEntry left, FileEntry right) =>
        CompareEntries(left.IsDirectory, left.Name, right.IsDirectory, right.Name);

    /// <summary>
    ///     Folders before files and then names ignoring case, whatever kind of entry is being ordered,
    ///     so a suggestion list reads in the same order as the rows below it.
    /// </summary>
    private static int CompareEntries(bool leftDirectory, string leftName, bool rightDirectory, string rightName) =>
        leftDirectory == rightDirectory
            ? StringComparer.OrdinalIgnoreCase.Compare(leftName, rightName)
            : leftDirectory ? -1 : 1;

    /// <summary>How long a listing waits for a repository status that is not answered yet.</summary>
    private static readonly TimeSpan GitGrace = TimeSpan.FromMilliseconds(80);

    /// <summary>
    ///     The listing a data-plane page is cut from. Measuring child folders and counting hard links
    ///     belong to the window's own call; a page needs neither.
    /// </summary>
    internal static Task<FsListPayload> List(string? path, bool measure = true,
        CancellationToken cancellationToken = default) =>
        ListAsync(path, measure, false, 0, null, cancellationToken);

    /// <summary>
    ///     The failure a folder walk reports: a translated reason first and the path or system text beneath
    ///     it, so the prompt shows both instead of an English exception as the whole sentence.
    /// </summary>
    private static Exception FolderFailure(Exception cause, string target)
    {
        var (key, detail) = cause switch
        {
            DirectoryNotFoundException => ("that_folder_does_not_exist", target),
            UnauthorizedAccessException => ("you_do_not_have_permission_to_open_this_folder", target),
            PathTooLongException => ("the_path_is_too_long", target),
            ArgumentException or NotSupportedException => ("the_path_is_not_valid", target),
            IOException => ("this_folder_could_not_be_read", cause.Message),
            _ => ("this_folder_could_not_be_opened", cause.Message)
        };

        return new IOException(LocalizedFailure(key, detail), cause);
    }

    /// <summary>The failure an archive inside the window reports when the engine has not worded it already.</summary>
    private static Exception ArchiveFailure(Exception cause, string archivePath)
    {
        var (key, detail) = cause switch
        {
            FileNotFoundException or DirectoryNotFoundException => ("that_file_does_not_exist", archivePath),
            UnauthorizedAccessException => ("you_do_not_have_permission_to_open_this_archive", archivePath),
            PathTooLongException => ("the_path_is_too_long", archivePath),
            ArgumentException => ("the_path_is_not_valid", archivePath),
            IOException => ("the_archive_could_not_be_read", cause.Message),
            _ => ("the_archive_could_not_be_opened", cause.Message)
        };

        return new IOException(LocalizedFailure(key, detail), cause);
    }

    /// <summary>A translated sentence with the raw path or system detail on the line below it.</summary>
    private static string LocalizedFailure(string key, string? detail) =>
        string.IsNullOrWhiteSpace(detail)
            ? Localization.Get(key)
            : $"{Localization.Get(key)}\n{detail}";

    internal static async Task<FsListPayload> ListAsync(string? path, bool measure = true, bool includeLinks = false,
        int codePage = 0, string? password = null, CancellationToken cancellationToken = default)
    {
        var requested = path ?? "";
        if (StorageLocationService.IsUnavailableWslPath(requested))
            throw FolderFailure(new DirectoryNotFoundException(), requested);

        try
        {
            if (Archives.TryListWorkspace(requested, out var workspaceListing))
                return workspaceListing;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            throw FolderFailure(ex, requested);
        }

        // An archive is opened as a virtual folder; its inner path is everything after the archive file.
        if (Archives.TrySplit(requested, out var archivePath, out var inner))
        {
            try
            {
                return await Task.Run(() => Archives.List(archivePath, inner, codePage, password), cancellationToken);
            }
            catch (Exception ex) when (ex is not ArchiveEngineException
                                       and not OperationCanceledException
                                       and not NotSupportedException)
            {
                throw ArchiveFailure(ex, archivePath);
            }
        }

        var target = Try.Run(() => ResolvePath(path)).GetOrElse(_ => path ?? "");

        try
        {
            return await ListFolderAsync(target, measure, includeLinks, cancellationToken);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            throw FolderFailure(ex, target);
        }
    }

    /// <summary>Walks an ordinary folder; the caller words its failure for the prompt.</summary>
    private static async Task<FsListPayload> ListFolderAsync(string target, bool measure, bool includeLinks,
        CancellationToken cancellationToken)
    {
        // DirectoryInfo reports an illegal path as a missing folder, so reject the illegal shapes first.
        if (target.IndexOfAny(Path.GetInvalidPathChars()) >= 0
            || OperatingSystem.IsWindows() && target.IndexOfAny(['*', '?']) >= 0)
            throw new ArgumentException();

        var directory = new DirectoryInfo(target);

        if (!directory.Exists)
            throw new DirectoryNotFoundException();

        // A folder that moved to the central database may still contain an old hidden index from
        // before the rule was added; remove it so tools that scan the folder do not trip over it.
        if (DirectoryIndexBlacklist.Matches(directory.FullName, SettingsService.Instance.Current.DirectoryIndexBlacklist))
            await FolderIndex.DeleteFilesAsync(directory.FullName);

        // Explorer's own switches, so the listing matches what the user's file manager shows.
        var (showHidden, showSystem, dotfilesHidden) = await Task.Run(() =>
            (FileVisibility.ShowHidden, FileVisibility.ShowSystem, DotfileRules.TreatedAsHidden));

        // The index is best effort: reading it must never be able to fail a listing. It is read
        // while the disk is enumerated, so a busy index cannot delay opening a folder.
        await DirectoryIndex.EnsureHiddenAsync(directory.FullName);

        var stored = await DirectoryIndex.ReadMetadataAsync(directory.FullName);
        var icons = stored.Icons;
        var sizes = stored.Sizes;
        var view = stored.View;
        var tags = stored.Tags;
        var counts = stored.Counts;

        // A finished measurement reaches this folder's index only after a short flush, so painting
        // the values still in memory keeps a listing from showing the numbers it already replaced.
        var (measuredSizes, measuredCounts) = FolderMeasureService.Instance.Latest(directory.FullName);

        foreach (var (name, value) in measuredSizes)
            sizes[name] = value;

        foreach (var (name, value) in measuredCounts)
            counts[name] = value;

        // Tags are stored by id; the catalogue resolves them to names and owns the colours.
        var (resolvedTags, tagColors, allTags) = ResolveTags(directory.FullName, tags, stored.TagColors);

        // Everything is enumerated, hidden and system entries included, so the cache is complete;
        // the response only carries what the user's settings ask to see. One pass reads the entry
        // data straight from the enumeration, without a FileSystemInfo and a closure per entry.
        var scanned = await Task.Run(() => ReadFolder(directory.FullName, icons, cancellationToken), cancellationToken);
        var all = scanned.Entries;

        // A hard-link count opens a handle per file, so only the visible Links column pays for it.
        // On a slow volume thousands of handles can take longer than the whole listing; the column
        // stays empty there instead of blocking navigation.
        const int LinkLimit = 512;

        if (OperatingSystem.IsWindows() && includeLinks && all.Count <= LinkLimit)
            all = ApplyLinkCounts(all);

        // Shortcuts carry their target inside the file; the shared reader parses it.
        if (OperatingSystem.IsWindows() && scanned.HasShortcuts)
            all = ResolveShortcuts(all);

        var uncheckedArchives = scanned.UncheckedArchives;

        // A folder the user already left is not worth storing or measuring.
        cancellationToken.ThrowIfCancellationRequested();

        // Storing is best effort and must not hold the listing back or repeat itself: the write is
        // coalesced and skipped while the folder still holds what the index already has.
        DirectoryIndex.QueueListing(directory.FullName, all);

        // The Windows dotfile setting is applied after the raw attributes are stored, so a folder
        // cached while the setting was on still lists correctly after it is turned off.
        var hasHiddenOrSystem = scanned.HasHiddenOrSystem
                                || dotfilesHidden && all.Any(entry => DotfileRules.IsHidden(entry.Name, true));
        if (dotfilesHidden && hasHiddenOrSystem)
        {
            all = all.Select(entry => !entry.IsHidden && DotfileRules.IsHidden(entry.Name, true)
                    ? entry with { IsHidden = true }
                    : entry)
                .ToList();
        }

        var entries = showHidden && showSystem || !hasHiddenOrSystem
            ? all
            : all.Where(entry => (showSystem || !entry.IsSystem) && (showHidden || !entry.IsHidden)).ToList();

        // The lock badges arrive after the folder is painted; opening an archive is far too slow to
        // decide whether its row deserves an icon. The request only wakes a dedicated worker.
        if (uncheckedArchives.Count > 0)
            ArchiveEncryptionService.Request(directory.FullName, [.. uncheckedArchives]);

        // A child whose number the index cannot be trusted for changed while nothing was watching,
        // which the walk above is the first chance to notice. Marking it puts it in the pool the
        // watcher feeds, so the queue below picks it up.
        MarkStaleEntries(directory.FullName, entries, stored);

        RequestMeasurements(directory.FullName, entries, measure, sizes, stored);

        return new(directory.FullName, directory.Parent?.FullName, entries,
            UnderCurrentNames(entries, sizes), view, UnderCurrentNames(entries, resolvedTags), tagColors,
            allTags, UnderCurrentNames(entries, counts));
    }

    /// <summary>
    ///     Turns the values stored in a folder index into tag ids (migrating legacy names), then back
    ///     into names for the interface. Colours always come from the catalogue, so a tag looks the
    ///     same in every folder.
    /// </summary>
    private static (Dictionary<string, List<string>> Tags, Dictionary<string, string> Colors, List<string> All)
        ResolveTags(string directory, Dictionary<string, List<string>> tags, Dictionary<string, string> tagColors)
    {
        var catalog = TagCatalog.Instance;
        var byName = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);
        var names = new List<string>();

        foreach (var (entry, values) in tags)
        {
            var ids = catalog.ResolveIds(values);
            var resolved = ids.Select(catalog.NameOf).OfType<string>().ToList();

            byName[entry] = resolved;
            names.AddRange(resolved);

            // Older indexes stored names; rewrite them with ids the first time they are listed.
            if (!values.SequenceEqual(ids, StringComparer.OrdinalIgnoreCase))
                _ = DirectoryIndex.SetTagsAsync(directory, entry, ids);
        }

        catalog.Record(directory, names.Concat(tagColors.Keys), tagColors);

        var colors = new Dictionary<string, string>(tagColors, StringComparer.OrdinalIgnoreCase);

        foreach (var (name, color) in catalog.Colors)
            colors[name] = color;

        var all = names
            .Concat(colors.Keys)
            .Concat(catalog.Names)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .OrderBy(name => name, StringComparer.OrdinalIgnoreCase)
            .ToList();

        return (byName, colors, all);
    }

    /// <summary>
    ///     The listing saved the last time this folder was opened, so the window can paint it before
    ///     the disk is walked again. It may be stale; the live listing replaces it right after.
    /// </summary>
    private static async Task<FsCachedListPayload> CachedListAsync(string? path, bool includeLinks = false)
    {
        if (Archives.TrySplit(path ?? "", out _, out _))
            return new(false, null);

        var directory = new DirectoryInfo(ResolvePath(path));

        if (!directory.Exists)
            return new(false, null);

        var (showHidden, showSystem, dotfilesHidden) = await Task.Run(() =>
            (FileVisibility.ShowHidden, FileVisibility.ShowSystem, DotfileRules.TreatedAsHidden));

        // The saved rows and the icon table may be newer than each other; one connection reads both.
        // Only the first page is sent: a huge folder's prefill must not turn into megabytes of JSON
        // while the live listing is already on its way.
        var (entries, metadata) = await DirectoryIndex.ReadCachedAsync(directory.FullName,
            DirectoryIndex.CachedPreviewLimit);
        if (entries is null)
            return new(false, null);

        var icons = metadata.Icons;
        var sizes = metadata.Sizes;
        var view = metadata.View;
        var tags = metadata.Tags;
        var counts = metadata.Counts;

        var (resolvedTags, tagColors, allTags) = ResolveTags(directory.FullName, tags, metadata.TagColors);

        var visible = entries
            .Select(entry => dotfilesHidden && !entry.IsHidden && DotfileRules.IsHidden(entry.Name, true)
                ? entry with { IsHidden = true }
                : entry)
            .Where(entry => (showSystem || !entry.IsSystem) && (showHidden || !entry.IsHidden))
            .Select(entry => entry with
            {
                IconSource = icons.GetValueOrDefault(entry.Name)
            })
            .ToList();

        return new(true, new(directory.FullName, directory.Parent?.FullName, visible,
            ValuesFor(visible, sizes), view, ValuesFor(visible, resolvedTags), tagColors,
            allTags, ValuesFor(visible, counts)));
    }

    /// <summary>
    ///     The index keys a value by the name an entry had when it was written, so an entry renamed in
    ///     case alone still carries its size and count under the old spelling. The window looks a
    ///     value up by the exact name it paints, so every entry is handed over under its own name.
    /// </summary>
    private static Dictionary<string, T> UnderCurrentNames<T>(IReadOnlyList<FileEntry> entries,
        Dictionary<string, T> values)
    {
        // Most folders carry none of these tables; a hundred thousand entries need not each ask.
        if (values.Count == 0)
            return values;

        Dictionary<string, T>? ignoringCase = null;
        Dictionary<string, T>? renamed = null;

        foreach (var entry in entries)
        {
            if (values.ContainsKey(entry.Name))
                continue;

            ignoringCase ??= IgnoringCase(values);

            if (!ignoringCase.TryGetValue(entry.Name, out var value))
                continue;

            renamed ??= new Dictionary<string, T>(values, StringComparer.Ordinal);
            renamed[entry.Name] = value;
        }

        return renamed ?? values;
    }

    /// <summary>
    ///     The values of only the entries in this view, keyed under each entry's own spelling. Used
    ///     for the cached prefill, where a folder's whole index must not ride along with its first rows.
    /// </summary>
    private static Dictionary<string, T> ValuesFor<T>(IReadOnlyList<FileEntry> entries, Dictionary<string, T> values)
    {
        if (values.Count == 0)
            return values;

        if (entries.Count == 0)
            return new Dictionary<string, T>(0, values.Comparer);

        var result = new Dictionary<string, T>(Math.Min(entries.Count, values.Count), values.Comparer);
        Dictionary<string, T>? ignoringCase = null;

        foreach (var entry in entries)
        {
            if (values.TryGetValue(entry.Name, out var value))
            {
                result[entry.Name] = value;
                continue;
            }

            ignoringCase ??= IgnoringCase(values);

            if (ignoringCase.TryGetValue(entry.Name, out value))
                result[entry.Name] = value;
        }

        return result;
    }

    /// <summary>The same pairs under a comparer that ignores case, tolerating a stale duplicate.</summary>
    private static Dictionary<string, T> IgnoringCase<T>(Dictionary<string, T> values)
    {
        var copy = new Dictionary<string, T>(values.Count, StringComparer.OrdinalIgnoreCase);

        foreach (var (name, value) in values)
            copy.TryAdd(name, value);

        return copy;
    }

    /// <summary>
    ///     Marks the child folders whose cached number cannot be trusted: the folder changed on disk
    ///     since it was measured (while the app was closed, or while it was never on screen), its row
    ///     has no timestamp at all, or it was measured so long ago that a change would fit in the time
    ///     since. Both end up in the pool the watcher feeds, so the next listing measures the child
    ///     again.
    /// </summary>
    private static void MarkStaleEntries(string directory, List<FileEntry> entries,
        DirectoryIndex.MetadataSnapshot stored)
    {
        var service = FolderMeasureService.Instance;

        foreach (var entry in entries)
        {
            if (!entry.IsDirectory)
                continue;

            // A measurement that finished after the index was read already covers this entry.
            if (service.HasFreshSize(directory, entry.Name, entry.Modified))
                continue;

            var changed = stored.Sizes.ContainsKey(entry.Name)
                          && (!stored.Stamps.TryGetValue(entry.Name, out var stamp) || stamp <= 0
                              || stamp != entry.Modified);

            // A real change is worth carrying up the tree; age is not, because the folder above it
            // may still add up and re-walking the whole path is what a listing cannot afford.
            if (changed)
                service.MarkChanged(Path.Combine(directory, entry.Name));
            else if (stored.Aged.Contains(entry.Name))
                service.MarkAged(Path.Combine(directory, entry.Name));
        }
    }

    /// <summary>
    ///     Queues every child folder whose size or item count the index cannot vouch for: a value
    ///     that is missing, carries the wrong timestamp, or has aged out, plus anything the watcher
    ///     marked changed. Every other child is left alone, so a listing measures what it does not
    ///     know instead of walking the whole folder again on every visit.
    /// </summary>
    private static void RequestMeasurements(string directory, List<FileEntry> entries, bool sizes,
        Dictionary<string, long> measuredSizes, DirectoryIndex.MetadataSnapshot stored)
    {
        var counts = FolderMeasureService.KeepsCounts;

        if (!sizes && !counts)
            return;

        var service = FolderMeasureService.Instance;
        var children = new List<string>();

        foreach (var entry in entries)
        {
            if (!entry.IsDirectory)
                continue;

            var child = Path.Combine(directory, entry.Name);

            if (service.WasChanged(child))
            {
                children.Add(entry.Name);
                continue;
            }

            if (sizes && !SizeIsFresh(entry, directory, stored, service))
            {
                children.Add(entry.Name);
                continue;
            }

            if (counts && !CountIsFresh(entry, directory, stored, service))
                children.Add(entry.Name);
        }

        // The numbers the window is showing are what a fresh walk has to be compared with, so a
        // folder whose total moved can mark the folder above it.
        if (children.Count > 0)
            service.Request(directory, children, counts, measuredSizes);
    }

    private static bool SizeIsFresh(FileEntry entry, string directory, DirectoryIndex.MetadataSnapshot stored,
        FolderMeasureService service)
    {
        var storedFresh = stored.Sizes.ContainsKey(entry.Name)
                          && stored.Stamps.TryGetValue(entry.Name, out var stamp)
                          && stamp > 0 && stamp == entry.Modified
                          && !stored.Aged.Contains(entry.Name);

        return storedFresh || service.HasFreshSize(directory, entry.Name, entry.Modified);
    }

    private static bool CountIsFresh(FileEntry entry, string directory, DirectoryIndex.MetadataSnapshot stored,
        FolderMeasureService service)
    {
        var storedFresh = stored.Counts.ContainsKey(entry.Name)
                          && stored.Stamps.TryGetValue(entry.Name, out var stamp)
                          && stamp > 0 && stamp == entry.Modified
                          && !stored.Aged.Contains(entry.Name);

        return storedFresh || service.HasFreshCount(directory, entry.Name, entry.Modified);
    }

    /// <summary>
    ///     Extracts an archive; a protected destination is finished by an elevated copy of the app,
    ///     whose progress the status row follows. A finished extraction takes the archives it wrote
    ///     apart too, when the user asked for that. A delete-after run may give the archive up as it
    ///     unpacks it when that is the only way the extraction fits.
    /// </summary>
    private static async Task<ArchiveExtractPayload> ExtractAsync(string archive, string target, int codePage,
        string? password, ExtractRun run, string taskId, CancellationToken cancellationToken)
    {
        try
        {
            var written = await Task.Run(
                () => ExtractFiles(archive, target, codePage, password, run, taskId, cancellationToken),
                cancellationToken);
            var nested = await RunNestedAsync(archive, target, written, codePage, password, run.Nested, taskId,
                cancellationToken);
            TaskCenter.Instance.Complete(taskId);
            return new(true, NestedSkipped: nested.Skipped, NestedExtracted: nested.Extracted.Count);
        }
        catch (OperationCanceledException)
        {
            TaskCenter.Instance.Dismiss(taskId);
            return new ArchiveExtractPayload(false, Localization.Get("cancelled"), Cancelled: true);
        }
        catch (Exception ex) when (OperatingSystem.IsWindows() && !ElevatedOperation.IsHelper
                                                         && Access.IsAccessDenied(ex))
        {
            // The elevated copy writes the files as the administrator; the nested pass would have to
            // create folders beside them with the same rights, so it stays out of this path.
            var elevated = await ElevatedOperation.ExtractArchiveAsync(archive, target, codePage, password,
                progress =>
                {
                    TaskCenter.Instance.UpdateTotal(taskId, progress.Total, progress.BytesTotal);
                    TaskCenter.Instance.Progress(taskId, progress.Done, progress.BytesDone);
                }, cancellationToken);

            if (elevated.Ok)
            {
                TaskCenter.Instance.Complete(taskId);
                return new(true);
            }

            FailExtraction(taskId, elevated.Error ?? ex.Message);
            return new ArchiveExtractPayload(false, elevated.Error ?? ex.Message);
        }
        catch (Exception ex)
        {
            FailExtraction(taskId, ex.Message);
            return new ArchiveExtractPayload(false, ex.Message);
        }
    }

    /// <summary>
    ///     The files one extraction wrote, and the way it went. A run that gives the archive up on a
    ///     drive that cannot hold both empties it instead, when this run asked for that and the engine
    ///     can drain that container; every other run is the extraction the app always did, with the
    ///     archive removed afterwards.
    /// </summary>
    private static IReadOnlyList<string> ExtractFiles(string archive, string target, int codePage,
        string? password, ExtractRun run, string taskId, CancellationToken cancellationToken)
    {
        if (!run.DeleteAfter)
            return Archives.Extract(archive, target, codePage, password, cancellationToken);

        return InPlaceExtract.Decide(archive, target, run.InPlace, password, codePage) switch
        {
            ExtractRoute.InPlace => Drain(archive, target, codePage, password, taskId, cancellationToken),
            ExtractRoute.NoRoom => throw new IOException(
                Localization.Get("there_is_not_enough_free_space_to_extract_the_archive")),
            _ => Archives.Extract(archive, target, codePage, password, cancellationToken)
        };
    }

    /// <summary>
    ///     Empties the archive into the folder, following the status row the extraction already has:
    ///     a drain reports members, so the row counts them instead of bytes.
    /// </summary>
    private static IReadOnlyList<string> Drain(string archive, string target, int codePage, string? password,
        string taskId, CancellationToken cancellationToken) =>
        Archives.ExtractInPlace(archive, target, codePage, password, progress =>
        {
            TaskCenter.Instance.UpdateTotal(taskId, (int)progress.Total, 0);
            TaskCenter.Instance.Progress(taskId, (int)progress.Done, 0);
        }, cancellationToken);

    /// <summary>
    ///     The one level below a finished extraction: the archives it just wrote come apart too, when
    ///     this run asked for that. The pass follows the extraction's own status row, so its progress
    ///     and its stop button are the same ones. Removing an inner archive once it is unpacked is the
    ///     settings page's own row, and has no per-run flag.
    /// </summary>
    private static Task<NestedExtractResult> RunNestedAsync(string archive, string target,
        IReadOnlyList<string> written, int codePage, string? password, bool enabled, string taskId,
        CancellationToken cancellationToken)
    {
        var settings = SettingsService.Instance.Current;

        return Task.Run(() => NestedExtract.Run(archive, target, written, enabled,
            settings.DeletesNestedArchives, codePage, password, progress: report =>
            {
                TaskCenter.Instance.UpdateTotal(taskId, report.Total, report.BytesTotal);
                TaskCenter.Instance.Progress(taskId, report.Done, report.BytesDone);
            }, cancellationToken), cancellationToken);
    }

    /// <summary>
    ///     A wrong or missing password is not a failure the status center should keep: the window
    ///     asks for it and sends the extraction again, so the row that already errored would sit
    ///     beside the successful one.
    /// </summary>
    private static void FailExtraction(string taskId, string error)
    {
        if (Archives.IsPasswordFailure(error))
            TaskCenter.Instance.Dismiss(taskId);
        else
            TaskCenter.Instance.Fail(taskId, error);
    }

    internal static Task<List<PlaceEntry>> GetPlacesAsync() => Task.Run(GetPlaces);

    /// <summary>
    ///     The shortcuts shown above the drive list: the folders the user pinned in the settings, or
    ///     the well-known ones when nothing was pinned yet.
    /// </summary>
    private static List<PlaceEntry> GetPlaces()
    {
        var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        var pinned = SettingsService.Instance.Current.PinnedPlaces;

        var paths = pinned is { Count: > 0 }
            ? pinned
            : DefaultPlaces(home).Select(place => place.Path).ToList();

        return
        [
            .. paths
                .Where(path => path.Length > 0 && Directory.Exists(path))
                .DistinctBy(path => path, PathComparison.Comparer)
                .Select(path => ToPlace(path, home))
        ];
    }

    private static PlaceEntry ToPlace(string path, string home)
    {
        var isHome = SamePlace(path, home);

        // The user can rename a pinned folder; the path stays the key.
        var icon = SettingsService.Instance.Current.PlaceIconOverrides.GetValueOrDefault(path)
                   ?? DefaultPlaceIcon(path, home);

        if (SettingsService.Instance.Current.PlaceNameOverrides.TryGetValue(path, out var custom)
            && !string.IsNullOrWhiteSpace(custom))
            return new(custom.Trim(), path, isHome ? "home" : "folder", icon);

        var name = isHome
            ? "Home"
            : Try.Run(() => new DirectoryInfo(path).Name).GetOrElse(_ => path);

        return new(name.Length > 0 ? name : path, path, isHome ? "home" : "folder", icon);
    }

    /// <summary>The default folders of the user's desktop, each with the icon it shows.</summary>
    private static List<(string Icon, string Path)> DefaultPlaces(string home)
    {
        var places = DefaultPaths(home);

        // A Linux desktop without xdg-user-dirs never made a Downloads folder, but every other app
        // still saves there; the sidebar should offer it rather than silently drop the entry.
        var downloads = places.First(place => place.Icon == "downloads").Path;
        if (!Directory.Exists(downloads))
            Try.Run(() => Directory.CreateDirectory(downloads));

        return places;
    }

    /// <summary>The default places without touching the disk, so an icon lookup creates nothing.</summary>
    private static List<(string Icon, string Path)> DefaultPaths(string home) =>
        OperatingSystem.IsLinux()
            ? LinuxPlaces(home)
            : OperatingSystem.IsWindows()
                ? WindowsPlaces(home)
                : [];

    [SupportedOSPlatform("windows")]
    private static List<(string Icon, string Path)> WindowsPlaces(string home) =>
    [
        ("home", home),
        ("desktop", Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory)),
        ("documents", Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments)),
        ("downloads", Path.Combine(home, "Downloads")),
        ("pictures", Environment.GetFolderPath(Environment.SpecialFolder.MyPictures)),
        ("music", Environment.GetFolderPath(Environment.SpecialFolder.MyMusic)),
        ("videos", Environment.GetFolderPath(Environment.SpecialFolder.MyVideos))
    ];

    /// <summary>
    ///     Linux keeps the user's folders in user-dirs.dirs, which is also where translated names
    ///     such as ~/下載 come from; the Windows special folders all fall back to the home directory.
    /// </summary>
    [SupportedOSPlatform("linux")]
    private static List<(string Icon, string Path)> LinuxPlaces(string home)
    {
        var dirs = UserDirs(home);

        var pathOf = (string key, string fallback) =>
            dirs.GetValueOrDefault(key) is { Length: > 0 } configured ? configured : Path.Combine(home, fallback);

        return
        [
            ("home", home),
            ("desktop", pathOf("XDG_DESKTOP_DIR", "Desktop")),
            ("documents", pathOf("XDG_DOCUMENTS_DIR", "Documents")),
            ("downloads", pathOf("XDG_DOWNLOAD_DIR", "Downloads")),
            ("pictures", pathOf("XDG_PICTURES_DIR", "Pictures")),
            ("music", pathOf("XDG_MUSIC_DIR", "Music")),
            ("videos", pathOf("XDG_VIDEOS_DIR", "Videos"))
        ];
    }

    /// <summary>The XDG folders from user-dirs.dirs, where $HOME stands for the user's home.</summary>
    [SupportedOSPlatform("linux")]
    private static Dictionary<string, string> UserDirs(string home)
    {
        var file = Path.Combine(LinuxAssociations.ConfigHome(), "user-dirs.dirs");
        var dirs = new Dictionary<string, string>(StringComparer.Ordinal);

        foreach (var line in Try.Run(() => File.ReadAllLines(file)).GetOrNull() ?? [])
        {
            var split = line.IndexOf('=');
            if (split <= 0 || line.TrimStart().StartsWith('#'))
                continue;

            var value = line[(split + 1)..].Trim().Trim('"').Replace("$HOME", home, StringComparison.Ordinal);
            if (value.Length > 0)
                dirs[line[..split].Trim()] = value;
        }

        return dirs;
    }

    /// <summary>The icon a well-known folder gets before the user picks one.</summary>
    private static string? DefaultPlaceIcon(string path, string home) =>
        DefaultPaths(home).FirstOrDefault(place => SamePlace(place.Path, path)).Icon;

    private static bool SamePlace(string first, string second) =>
        string.Equals(first.TrimEnd('\\', '/'), second.TrimEnd('\\', '/'),
            OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal);

    internal static Task<List<DriveEntry>> GetDrivesAsync() => StorageLocationService.GetDrivesAsync();

    private static string ResolvePath(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
            return Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);

        // Keep the UI's "~" shortcut working without a full shell-style path expander.
        return path.Trim() is var value && value.StartsWith('~')
            ? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
                value[1..].TrimStart('/', '\\'))
            : value;
    }

    /// <summary>Fills in the hard-link count of every file when the Links column asks for it.</summary>
    [SupportedOSPlatform("windows")]
    private static List<FileEntry> ApplyLinkCounts(List<FileEntry> entries)
    {
        List<FileEntry>? updated = null;

        for (var index = 0; index < entries.Count; index++)
        {
            var entry = entries[index];

            if (entry.IsDirectory)
                continue;

            var count = FileLinks.Count(entry.FullPath);

            if (count <= 1)
                continue;

            updated ??= new List<FileEntry>(entries);
            updated[index] = entry with { LinkCount = count };
        }

        return updated ?? entries;
    }

    /// <summary>
    ///     Fills in the target of every <c>.lnk</c>, so a dead shortcut can be shown struck through.
    ///     A shortcut whose file cannot be read keeps a null target, which the interface draws as a
    ///     link of unknown state.
    /// </summary>
    [SupportedOSPlatform("windows")]
    private static List<FileEntry> ResolveShortcuts(List<FileEntry> entries)
    {
        List<FileEntry>? updated = null;

        for (var index = 0; index < entries.Count; index++)
        {
            var entry = entries[index];

            if (entry.IsDirectory || !entry.Name.EndsWith(".lnk", StringComparison.OrdinalIgnoreCase))
                continue;

            var target = PhotinoShortcut.ReadTarget(entry.FullPath);

            if (string.IsNullOrEmpty(target))
                continue;

            updated ??= new List<FileEntry>(entries);
            updated[index] = entry with
            {
                LinkTarget = target,
                LinkValid = TargetExists(target)
            };
        }

        return updated ?? entries;
    }

    /// <summary>
    ///     Whether a shortcut's target is there, without ever waiting on a network path. Asking whether
    ///     a dead <c>\\server\share</c> path exists blocks for the SMB timeout, and a folder holding a
    ///     handful of dead shortcuts then took longer to list than the window waits for an answer.
    ///     A target on anything but a ready local volume stays unknown, which the interface draws
    ///     without a verdict instead of striking it through.
    /// </summary>
    private static bool? TargetExists(string target) =>
        OperatingSystem.IsWindows()
            ? WindowsTargetExists(target)
            : File.Exists(target) || Directory.Exists(target);

    [SupportedOSPlatform("windows")]
    private static bool? WindowsTargetExists(string target)
    {
        if (target.StartsWith(@"\\", StringComparison.Ordinal))
            return null;

        var root = Try.Run(() => Path.GetPathRoot(target)).GetOrNull();

        if (root is not { Length: > 0 })
            return null;

        var local = Try.Run(() => new DriveInfo(root).DriveType is DriveType.Fixed or DriveType.Removable or DriveType.Ram)
            .GetOrElse(_ => false);

        return local ? File.Exists(target) || Directory.Exists(target) : null;
    }

    /// <summary>
    ///     The destination of a symlink or junction and whether it still exists. Everything else
    ///     answers (null, null); checking the attributes first keeps ordinary files cheap.
    /// </summary>
    private static (string? Target, bool? Valid) LinkOf(string fullPath, bool isDirectory, FileAttributes attributes)
    {
        if ((attributes & FileAttributes.ReparsePoint) == 0)
            return (null, null);

        var resolved = Try.Run(() => isDirectory
            ? Directory.ResolveLinkTarget(fullPath, true)
            : File.ResolveLinkTarget(fullPath, true)).GetOrNull();
        var target = resolved?.FullName;

        if (target is null)
            target = Try.Run(() => isDirectory
                ? new DirectoryInfo(fullPath).LinkTarget
                : new FileInfo(fullPath).LinkTarget).GetOrNull();

        var valid = target is null ? false : TargetExists(target);

        return (target, valid);
    }
}