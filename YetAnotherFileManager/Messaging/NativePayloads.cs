using System.Text.Json.Serialization;
using PhotinoNetUtils.Localization;
using PhotinoNetUtils.Services;
using PhotinoNetUtils.Updates;
using YetAnotherFileManager.Models;
using YetAnotherFileManager.Services;

namespace YetAnotherFileManager.Messaging;

// Response and event bodies. These are named records rather than anonymous types because the
// source-generated JSON context has to know every shape the app can ever serialize.

/// <summary>Body for a bare <c>{ "ok": true }</c> acknowledgement.</summary>
internal sealed record OkPayload(bool Ok = true);

/// <summary>Payload for <c>system.openUrl</c>: the address to hand to the default browser.</summary>
internal sealed record UrlPayload(string Url);

/// <summary>Body for <c>app.fonts</c>: every family the operating system offers.</summary>
internal sealed record FontsPayload(IReadOnlyList<string> Fonts);

/// <summary>
///     Body for <c>app.bootstrap</c>: the initial state the interface needs on load in one round
///     trip. Every field has the same shape as its individual message, which stays available; the
///     update check may be null when it has not answered within the short bootstrap wait, and then
///     the page can still ask <c>update.status</c> or wait for the <c>update.checked</c> ping.
/// </summary>
internal sealed record AppBootstrapPayload(
    AppInfoPayload Info,
    AppSettings Settings,
    AppSettings Defaults,
    LocalePayload I18n,
    TrayAvailablePayload Tray,
    StartupStatusPayload? Startup = null,
    [property: JsonIgnore(Condition = JsonIgnoreCondition.Never)] UpdateCheckPayload? Update = null,
    FsPlacesPayload? Places = null,
    FsDrivesPayload? Drives = null,
    FsRecentPayload? Recent = null);

/// <summary>Payload for <c>fs.list</c>. An empty path means the user's home directory.</summary>
internal sealed record FsListRequest(
    string? Path,
    bool? Sizes = true,
    bool? IncludeLinks = false,
    int? CodePage = null,
    string? Password = null,
    // The tab that asked, so a listing the user left behind can be stopped.
    string? Id = null,
    // A folder being read again rather than entered: only this may wait for a folder's own pace.
    bool? Refresh = false);

/// <summary>Body for <c>fs.wsl.distros</c>: the WSL distributions registered for this user.</summary>
internal sealed record WslDistrosPayload(IReadOnlyList<string> Distros);

/// <summary>Payload for <c>fs.list.names</c>: the folder the address bar wants the child names of.</summary>
internal sealed record FsNamesRequest(string? Path = null);

/// <summary>
///     Body for <c>fs.list.names</c>: the folder names beside what the address bar is typing. Like
///     Explorer's completion list it holds folders only, and nothing else about them travels,
///     because a suggestion is a name that can be typed next and nothing more.
/// </summary>
internal sealed record FsNamesPayload(IReadOnlyList<string> Names);

/// <summary>
///     Body for <c>fs.list.meta</c>: everything about a folder except its entries, which travel as
///     paged columnar blocks from the data plane. <paramref name="Total" /> lets the window know how
///     many pages there are.
/// </summary>
internal sealed record FsListMetaPayload(
    string Path,
    string? Parent,
    int Total,
    int Signature,
    DirectoryView? View,
    Dictionary<string, List<string>> Tags,
    Dictionary<string, string> TagColors,
    List<string> AllTags,
    Dictionary<string, long> Counts,
    Dictionary<string, long> FolderSizes,
    bool? ArchiveEncrypted = null,
    // The direct child folders that are git repository roots, by name. Null while the folder's scan
    // has not answered yet: probing every child is what the listing must not wait for, so the badges
    // arrive with the read that scan asks for.
    List<string>? Repositories = null,
    // The repository this folder is in and the status of its direct children, when there is one.
    GitListingPayload? Git = null,
    // What the engine can do with the archive this folder is inside; always null for a normal folder.
    [property: JsonIgnore(Condition = JsonIgnoreCondition.Never)]
    ArchiveCapabilities? Archive = null);

/// <summary>
///     Body for the git part of a listing: the repository the folder belongs to, its branch and the
///     status of each of the folder's direct children. A status code is porcelain v2's two letters
///     (<c>??</c> untracked, <c>UU</c> conflicted), so the interface can tell worktree from index.
/// </summary>
internal sealed record GitListingPayload(
    string Root,
    string Branch,
    bool Detached,
    int Ahead,
    int Behind,
    int Changed,
    Dictionary<string, string> Entries,
    // The branch this one tracks, or null when it has no upstream.
    string? Upstream = null);

/// <summary>Payload for <c>git.stage</c> and <c>git.unstage</c>: the paths to move in or out of the index.</summary>
internal sealed record GitPathsRequest(IReadOnlyList<string> Paths);

/// <summary>Body for an index change: whether git accepted it, with its own message on failure.</summary>
internal sealed record GitChangePayload(bool Ok, string? Error = null);

/// <summary>Payload for <c>git.log</c>: whose history to read, and how much of it.</summary>
internal sealed record GitLogRequest(string? Path, int? Skip = null, int? Limit = null);

/// <summary>One commit in <c>git.log</c>.</summary>
internal sealed record GitCommitPayload(
    string Hash,
    string Short,
    string Subject,
    string Author,
    string Date,
    string? Refs = null);

/// <summary>Body for <c>git.log</c>: the repository facts and one page of its history.</summary>
internal sealed record GitLogPayload(
    string Root,
    string Branch,
    bool Detached,
    string? Upstream,
    int Ahead,
    int Behind,
    int Changed,
    List<GitCommitPayload> Commits,
    bool HasMore);

/// <summary>Payload for <c>git.fetch</c>, <c>git.pull</c> and <c>git.push</c>: the folder they belong to.</summary>
internal sealed record GitRepositoryRequest(string? Path);

/// <summary>
///     Payload for <c>git.commit</c>: the message, the folder the menu was opened in, and the paths it
///     was started from so an unstaged change can still be committed.
/// </summary>
internal sealed record GitCommitRequest(string? Path, string? Message, IReadOnlyList<string>? Paths = null);

/// <summary>
///     Body for a repository action a user started: whether git accepted it, git's own message, and
///     the repository as it is now, so the caller can draw the new statuses.
/// </summary>
internal sealed record GitOperationPayload(bool Ok, string? Message = null, GitListingPayload? Git = null);

/// <summary>
///     Body for <c>fs.list</c>: the directory that was listed, its parent (null at the root), its
///     entries (folders first), and any cached folder sizes from the directory's own index.
/// </summary>
/// <remarks>
///     This is the legacy path. The data plane serves listings as paged columnar blocks now, and this
///     shape is kept only until the interface is switched over; it is not extended any further.
/// </remarks>
internal sealed record FsListPayload(
    string Path,
    string? Parent,
    IReadOnlyList<FileEntry> Entries,
    Dictionary<string, long> FolderSizes,
    DirectoryView? View,
    Dictionary<string, List<string>> Tags,
    Dictionary<string, string> TagColors,
    List<string> AllTags,
    Dictionary<string, long> Counts,
    // Set only for a folder inside an archive that needs a password.
    bool? ArchiveEncrypted = null,
    // What the engine can do with the archive this folder is inside; always null for a normal folder.
    [property: JsonIgnore(Condition = JsonIgnoreCondition.Never)]
    ArchiveCapabilities? Archive = null,
    // The engine's independent status when the archive could not be listed (PasswordRequired,
    // WrongPassword, Unsupported, Damaged, ...); null on success and for non-archive failures.
    string? ErrorStatus = null,
    string? Error = null,
    // True when the password supplied for this listing was needed to read the protected index
    // itself. A listing that succeeds for member-encrypted ZIP or plaintext-header 7z is not proof.
    bool? PasswordVerified = null);

/// <summary>Payload for <c>fs.view.set</c>: how one directory is shown.</summary>
internal sealed record ViewRequest(string Directory, DirectoryView View);

/// <summary>Body for <c>app.thumbnails</c>: the base URL of the data plane (the app's own scheme, or
/// the debug server's loopback port).</summary>
internal sealed record ThumbnailServerPayload(string Base);

/// <summary>Payload for <c>fs.tags.set</c>: the tags of one entry, and optionally the tag colors.</summary>
internal sealed record TagsRequest(
    string Directory,
    string Name,
    List<string> Tags,
    Dictionary<string, string>? Colors = null);

/// <summary>
///     Body for <c>fs.list.cached</c>: the listing saved the last time the folder was opened. When
///     the folder was never cached <c>Cached</c> is false and <c>Listing</c> is null.
/// </summary>
internal sealed record FsCachedListPayload(bool Cached, FsListPayload? Listing);

/// <summary>Body for <c>fs.places</c>.</summary>
internal sealed record FsPlacesPayload(IReadOnlyList<PlaceEntry> Places);

/// <summary>Body for <c>fs.drives</c>.</summary>
internal sealed record FsDrivesPayload(IReadOnlyList<DriveEntry> Drives);

/// <summary>Body for <c>fs.recycle</c>.</summary>
internal sealed record FsRecyclePayload(IReadOnlyList<RecycleEntry> Entries);

/// <summary>Payload for <c>fs.icon</c>: the path whose shell icon is wanted.</summary>
internal sealed record IconRequest(string Path, bool Directory, bool Large = false);

/// <summary>Body for <c>fs.icon</c>: a PNG data URL, or null when the shell has no icon.</summary>
internal sealed record IconPayload(string? DataUrl);

/// <summary>Payload for <c>fs.recycle.*</c> actions: the entry to act on.</summary>
internal sealed record RecycleRequest(string Id, string? Confirm = null);

/// <summary>Body for <c>fs.recycle.watch</c>: whether the host can announce bin changes.</summary>
internal sealed record RecycleWatchPayload(bool Watching);

/// <summary>Payload for <c>fs.recycle</c>: whether leftover metadata records are listed too.</summary>
internal sealed record RecycleListRequest(bool IncludeOrphans = false, string? Confirm = null,
    string? Mode = null, IReadOnlyList<string>? Ids = null, bool OrphanPurge = false);

/// <summary>Payload for <c>fs.icon.set</c>: the icon recorded for one entry of a folder.</summary>
internal sealed record IconOverrideRequest(string Directory, string Name, string? Source);

/// <summary>
///     Ping for <c>fs.measure</c>: sizes and counts were just measured for this folder. The body is
///     only the path; the page asks the data plane for the numbers, so a burst of results never
///     travels through the window's message channel.
/// </summary>
internal sealed record FsMeasurePayload(string Path);

/// <summary>
///     Ping for <c>fs.archive.encrypted</c>: the lock answers of this folder are ready. The page
///     fetches them, so the folder is not laid out in the message.
/// </summary>
internal sealed record ArchiveEncryptedPayload(string Path);

/**
 * Body for messages that carry a single path, such as the shell menu's working file.
 */
internal sealed record PathPayload(string? Path);

/// <summary>Payload for <c>pick.submit</c>: the paths the command line picker selected.</summary>
internal sealed record PickResultRequest(IReadOnlyList<string> Paths, int? Type = null, string? Extension = null);

/// <summary>
///     Body for <c>picker.request</c>: the dialog this picker window is. It travels over the bridge
///     rather than the URL because a browser names every one of its upload types, which is far more
///     than a window URL can carry.
/// </summary>
internal sealed record PickerWindowRequest(
    string Mode,
    bool Multiple,
    IReadOnlyList<string> Extensions,
    string Types,
    int TypeIndex,
    string Initial,
    string InitialName,
    string DefaultExtension,
    string LastExtension);


/// <summary>Payload for <c>pick.open</c>: which standalone picker to run, where, and its filter.</summary>
internal sealed record PickOpenRequest(string Mode, List<string>? Extensions, string? Initial);

/// <summary>Body for <c>pick.open</c>: the chosen paths, empty when the window was cancelled.</summary>
internal sealed record PickOpenPayload(List<string> Paths);

/// <summary>Body for <c>app.activity</c>: whether the window should render at full pace.</summary>
internal sealed record AppActivityPayload(bool Active);

/// <summary>Body for <c>app.focus</c>: whether the page has keyboard focus.</summary>
internal sealed record AppFocusPayload(bool Focused);

/// <summary>A native window's outer rectangle, in the platform's pixels.</summary>
internal sealed record WindowBoundsPayload(int Left, int Top, int Width, int Height);

/// <summary>Body for <c>window.backdrop</c>: where the main and picker windows sit.</summary>
internal sealed record PickerBackdropPayload(WindowBoundsPayload Main, WindowBoundsPayload Picker);

/// <summary>Ping for <c>fs.recycle.progress</c>: which entry is being deleted and how far it got.</summary>
internal sealed record FsRecycleProgressPayload(
    int Done,
    int Total,
    string? Id = null,
    string? Name = null,
    long FilesDone = 0,
    long FilesTotal = 0);

/// <summary>Body for <c>fs.recycle.admin.list</c>: what the elevated helper could see.</summary>
/// <param name="Cancelled">True when the user declined the elevation prompt.</param>
/// <param name="Failed">True when the helper ran but its report could not be read.</param>
internal sealed record AdminOrphansPayload(
    IReadOnlyList<RecycleEntry> Entries,
    bool Cancelled,
    bool Failed);

/// <summary>Body for <c>fs.gallery</c>: a slice of the pictures, newest first, plus the total.</summary>
internal sealed record FsGalleryPayload(IReadOnlyList<GalleryEntry> Entries, int Total);

/// <summary>Payload for <c>fs.gallery</c>: which slice to send, and whether to walk the folders again.</summary>
internal sealed record GalleryRequest(int Offset, int Count, bool Refresh);

/// <summary>Body for <c>fs.recent</c>: the folders opened most recently.</summary>
internal sealed record FsRecentPayload(IReadOnlyList<RecentEntry> Entries);

/// <summary>Body for <c>fs.visits</c>: the places opened in tabs, newest first, kept across launches.</summary>
internal sealed record FsVisitsPayload(IReadOnlyList<VisitEntry> Entries);

/// <summary>Body for <c>app.background.tasks</c>: the folders waiting for background work.</summary>
internal sealed record BackgroundTasksPayload(
    List<string> Indexing,
    List<string> Encryption,
    List<string> Focused,
    List<string> Backlog,
    List<string> Running,
    List<string> Recent);

/// <summary>Body for <c>fs.frequent</c>: the folders opened most often.</summary>
internal sealed record FsFrequentPayload(IReadOnlyList<FrequentEntry> Entries);

/// <summary>Payload for <c>app.places.set</c>: the folders to pin, in order.</summary>
internal sealed record PlacesRequest(List<string> Paths);

/// <summary>
///     Payload for <c>app.tabs.set</c>: the locations of the tabs that are open, which one has the
///     focus, which of them are pinned and the groups they form. The host keeps them so the next
///     launch can put the same tabs back.
/// </summary>
internal sealed record OpenTabsRequest(
    List<string> Tabs,
    int Active,
    List<int>? Pinned = null,
    List<TabGroupState>? Groups = null,
    List<SavedTabGroup>? SavedGroups = null);

/// <summary>Payload for <c>app.places.rename</c>: which pinned folder, and its new name.</summary>
internal sealed record PlaceRenameRequest(string Path, string? Name);

/// <summary>Body for the <c>fs.changed</c> event: the folder whose contents changed.</summary>
/// <param name="Path">The folder the interface should re-read.</param>
/// <param name="Entries">
///     The entries whose own content changed, with the numbers their rows show. A write to a file does
///     not alter the folder's entry list, so the interface can paint those rows alone instead of
///     asking for the whole folder again.
/// </param>
internal sealed record FsChangedPayload(string Path, IReadOnlyList<EntryStatPayload>? Entries = null);

/// <summary>The numbers one row shows, as the folder watcher just re-read them from the file.</summary>
internal sealed record EntryStatPayload(
    string Path,
    bool IsDirectory,
    long Size,
    long Modified,
    long Created,
    bool IsHidden,
    bool IsSystem);

/// <summary>Payload for <c>fs.drive.rename</c>: the volume root and its new label.</summary>
internal sealed record DriveRenameRequest(string Root, string Label);

/// <summary>
///     Body for <c>fs.drive.rename</c>: whether the label was written, whether Windows wanted
///     administrator rights, and a message for the interface when it was not.
/// </summary>
internal sealed record DriveRenamePayload(bool Ok, bool NeedsAdmin, string? Error);

/// <summary>Payload for <c>fs.watch</c>: every folder that is on screen right now.</summary>
internal sealed record FsWatchRequest(List<string> Paths, string? Owner = null);

/// <summary>Body for <c>app.memory</c>: what this process is using, in bytes.</summary>
internal sealed record MemoryPayload(long Managed, long Private, long WorkingSet, long Available);

/// <summary>Payload for <c>app.scheme.set</c>: whether this app should own <c>yafm://</c> links.</summary>
internal sealed record SchemeRequest(bool Enabled);

/// <summary>Body for <c>app.scheme</c>: whether <c>yafm://</c> links are registered, and to which copy.</summary>
internal sealed record SchemeStatusPayload(bool Registered, bool PathMatches, string? RegisteredPath);

/// <summary>Body for <c>fs.visibility</c>: the shell's hidden-item options and this app's own choice.</summary>
internal sealed record FsVisibilityPayload(bool ShowHidden, bool ShowSystem, bool Overridden,
    bool DotfilesHidden = false);

/// <summary>Body for <c>fs.hidden.set</c>: null follows the shell again, a value overrides it.</summary>
internal sealed record HiddenFilesRequest(bool? Show);

/// <summary>Body for <c>fs.hidden.toggle</c>: the session's ordinary-hidden state.</summary>
internal sealed record HiddenFilesPayload(bool ShowHidden, bool ShowSystem, bool Overridden,
    bool DotfilesHidden = false);

/// <summary>
///     Body for the <c>app.navigate</c> event: the folder the window should show, and whether it came
///     from this launch's command line (which may take over the untouched first tab).
/// </summary>
internal sealed record NavigatePayload(string Path, bool Startup);

/// <summary>
///     Body for <c>app.navigation</c>: a back or forward request from the mouse's side buttons,
///     which WebKitGTK never passes to the page.
/// </summary>
internal sealed record NavigationPayload(string Direction);

/// <summary>Payload for the clipboard and file-operation messages: the paths they act on.</summary>
internal sealed record PathsPayload(List<string> Paths);

/// <summary>One running program that holds one of the paths a delete was asked to remove.</summary>
internal sealed record RunningProgram(string Name, int Id, string Path);

/// <summary>Payload for <c>fs.inuse</c>: the visible paths whose occupancy should be checked.</summary>
internal sealed record InUseRequest(List<string> Paths);

/// <summary>One path a running program holds open, with the programs holding it, including this app.</summary>
internal sealed record InUseEntry(string Path, bool Directory, List<RunningProgram> Processes);

/// <summary>Body for <c>fs.inuse</c>: only paths with at least one holding program.</summary>
internal sealed record InUsePayload(List<InUseEntry> Entries);

/// <summary>One path the extra properties dialog shows.</summary>
internal sealed record PathPropertiesInfo(
    string Path,
    string Name,
    bool Directory,
    long Size,
    long? Entries,
    long Created,
    long Modified,
    long Accessed,
    IReadOnlyList<string> Attributes,
    string? UnixMode,
    int? UnixModeValue,
    string? LinkTarget,
    string? Error,
    long SizeOnDisk = 0,
    int FileCount = 0,
    int FolderCount = 0,
    string? FileSystem = null,
    string? MountPoint = null,
    string? MountSource = null,
    long VolumeFree = 0,
    long VolumeTotal = 0,
    string? Owner = null,
    string? Group = null,
    string? IconSource = null);

/// <summary>One tag the details tab can offer, with the colour it is drawn in.</summary>
internal sealed record EntryTagChoice(string Name, string? Color);

/// <summary>The tags, rating and comment of one entry, plus every tag that can be chosen.</summary>
internal sealed record EntryDetailsPayload(
    List<string> Tags,
    int Rating,
    string? Comment,
    bool Editable,
    List<EntryTagChoice> AllTags,
    Dictionary<string, string> Colors);

/// <summary>What the details tab changes; only the fields that were sent are written.</summary>
internal sealed record EntryDetailsRequest(
    string Path,
    List<string>? Tags = null,
    int? Rating = null,
    string? Comment = null,
    Dictionary<string, string>? Colors = null);

/// <summary>What the properties page changes: the flags or the unix mode the user picked.</summary>
internal sealed record PropertiesEditRequest(
    string Path,
    bool? ReadOnly = null,
    bool? Hidden = null,
    bool? Archive = null,
    int? UnixMode = null,
    bool Recursive = false);

/// <summary>Answer for <c>fs.operation.properties.edit</c>, with the entry as it is afterwards.</summary>
internal sealed record PropertiesEditResult(bool Ok, string? Error, PathPropertiesInfo? Info);

/// <summary>One digest the properties page shows.</summary>
internal sealed record PathHashValue(string Name, string Value);

/// <summary>The digests the properties page shows for one file.</summary>
internal sealed record PathHashPayload(IReadOnlyList<PathHashValue>? Items, string? Error = null);

/// <summary>
///     Body for <c>fs.operation.properties</c>: either the shell sheet was opened (<c>System</c>) or
///     the window shows these entries itself. <c>CanUseSystemSheet</c> is true only where the shell
///     has a property sheet at all.
/// </summary>
internal sealed record PropertiesPayload(
    bool System,
    IReadOnlyList<PathPropertiesInfo>? Items = null,
    bool CanUseSystemSheet = false);

/// <summary>Payload for <c>fs.operation.delete</c>: the paths and whether they bypass the recycle bin.</summary>
internal sealed record DeleteRequest(List<string> Paths, bool Permanent, string? Confirm = null,
    bool RunningConfirmed = false, string? Password = null);

/// <summary>
///     Answer for <c>fs.operation.delete</c>. <c>NeedsPermanent</c> says the volume's recycle bin is
///     turned off, so the selection would be deleted for good and the window has to ask first.
///     <c>NeedsRunningConfirm</c> says one of the entries holds a running program, so the window has
///     to warn that its shortcuts and updates stop working before the delete goes ahead.
///     <c>Required</c> means a protected path matched and <c>Token</c> must be sent once the delay
///     has passed; <c>Protected</c> lists the exact paths and patterns for the dialog.
/// </summary>
internal sealed record DeletePayload(
    bool Ok,
    bool NeedsPermanent = false,
    string? Error = null,
    bool Required = false,
    string? Token = null,
    IReadOnlyList<ProtectedHit>? Protected = null,
    int DelaySeconds = 0,
    int Failed = 0,
    bool NeedsRunningConfirm = false,
    IReadOnlyList<RunningProgram>? Running = null,
    bool Cancelled = false,
    IReadOnlyList<RecycleEntry>? Remaining = null);

/// <summary>One path a protected-folder pattern intercepted, and the pattern responsible.</summary>
internal sealed record ProtectedHit(string Path, string Pattern);

/// <summary>Payload for <c>fs.archive.extract</c>: the archive (or a folder inside it) and where to write.</summary>
/// <param name="InPlace">
///     Whether this run may empty the archive so it does not need room for it and its members at
///     once. Null follows the setting, which is what the plain entries leave it at.
/// </param>
/// <param name="Nested">
///     Whether the archives that came out are taken apart too. Null follows the setting, so a plain
///     extraction keeps asking the settings page.
/// </param>
internal sealed record ArchiveExtractRequest(string Path, string Target, int? CodePage = null,
    string? Password = null, string? Confirm = null, bool DeleteAfter = false, bool? InPlace = null,
    bool? Nested = null);

/// <summary>Body for <c>fs.archive.extract</c>.</summary>
/// <param name="NestedSkipped">
///     The inner archives the nested pass left alone, one line each. The outer extraction succeeded
///     either way, so this is reported beside it rather than instead of it.
/// </param>
internal sealed record ArchiveExtractPayload(bool Ok, string? Error = null,
    bool Required = false, string? Token = null, IReadOnlyList<ProtectedHit>? Protected = null,
    int DelaySeconds = 0, bool Cancelled = false, IReadOnlyList<string>? NestedSkipped = null,
    int NestedExtracted = 0, int Written = 0, string? ErrorStatus = null);

/// <summary>Payload for <c>fs.archive.extractEntries</c>: the selected virtual entries and the real target folder.</summary>
internal sealed record ArchiveExtractEntriesRequest(IReadOnlyList<string> Paths, string Target, int? CodePage = null,
    string? Password = null, string? Confirm = null);

/// <summary>Body for <c>fs.archive.extractEntries</c>.</summary>
internal sealed record ArchiveExtractEntriesPayload(bool Ok, string? Error = null,
    bool Required = false, string? Token = null, IReadOnlyList<ProtectedHit>? Protected = null,
    int DelaySeconds = 0, bool Cancelled = false, int Written = 0, string? ErrorStatus = null);

/// <summary>Payload for opening one file or applying edits to an archive.</summary>
internal sealed record ArchivePathRequest(string Path, int? CodePage = null, string? Password = null);

/// <summary>Body for <c>archive.password.remember</c>: the archive and the password that opened it.</summary>
internal sealed record ArchivePasswordRememberRequest(string? Path, string? Password);

/// <summary>Body for <c>archive.password.auto</c>: one remembered archive and its automatic choice.</summary>
internal sealed record ArchivePasswordAutoRequest(string? Path, bool? AutoDecrypt);

/// <summary>Body for <c>archive.password.forget</c>: one remembered archive to forget.</summary>
internal sealed record ArchivePasswordPathRequest(string? Path);

/// <summary>Body for <c>archive.password.remove</c>: one saved password to remove.</summary>
internal sealed record ArchivePasswordRemoveRequest(string? Password);

[JsonSerializable(typeof(ArchiveCapabilities))]
[JsonSerializable(typeof(ArchiveCapabilitiesRequest))]
[JsonSerializable(typeof(ArchiveCapabilitiesPayload))]
internal sealed partial class AppJsonContext : JsonSerializerContext;

/// <summary>Result of rebuilding a staged archive.</summary>
internal sealed record ArchiveApplyPayload(bool Ok, bool Changed, string? Error = null);

/// <summary>Whether the archive ProgId exists and still points at this executable.</summary>
internal sealed record ArchiveStatusPayload(bool Registered, bool PathMatches, string? RegisteredPath);

/// <summary>Whether the current user's folder handler still points at this executable.</summary>
internal sealed record DefaultManagerStatusPayload(bool Registered, bool PathMatches, string? RegisteredPath);

/// <summary>Body for <c>app.defaultManager.set</c>: turn the folder handler on or off.</summary>
internal sealed record DefaultManagerRequest(bool Enabled);

/// <summary>Body for <c>fs.share</c>: the paths to hand to the Windows share sheet.</summary>
internal sealed record ShareRequest(List<string>? Paths);

/// <summary>Body for <c>fs.share</c>: whether the sheet opened, and why it did not.</summary>
internal sealed record ShareResultPayload(bool Ok, string? Error);

/// <summary>Physical path of a temporary archive entry, or why it could not be extracted.</summary>
internal sealed record ArchiveOpenPayload(string? Path, string? Error = null, string? ErrorStatus = null);

/// <summary>Request for <c>fs.archive.capabilities</c>: the selected files to probe.</summary>
internal sealed record ArchiveCapabilitiesRequest(IReadOnlyList<string> Paths);

/// <summary>One input path and what the archive engine can do with it.</summary>
internal sealed record ArchiveCapabilityEntry(
    string Path,
    bool IsArchive,
    string Format,
    bool Writable,
    bool SupportsEncoding,
    bool SupportsExtraction,
    bool SupportsInPlace);

/// <summary>Body for <c>fs.archive.capabilities</c>, in the order the paths were sent.</summary>
internal sealed record ArchiveCapabilitiesPayload(IReadOnlyList<ArchiveCapabilityEntry> Entries);

/// <summary>Selected paths and output options for <c>fs.operation.compress</c>.</summary>
/// <param name="EncryptHeader">Whether a 7z archive should seal its header and member names as well.</param>
internal sealed record CompressRequest(
    List<string> Paths,
    string Directory,
    string Name,
    string Format,
    int Level,
    string? Method = null,
    string? Encryption = null,
    string? Password = null,
    long? SplitSize = null,
    bool EncryptHeader = false);

/// <summary>Payload for <c>fs.operation.rename</c>: the entry and its new name.</summary>
internal sealed record RenamePathRequest(string Path, string Name, string? Confirm = null,
    string? Password = null);

/// <summary>Payload for <c>fs.operation.newFolder</c> and <c>fs.clipboard.paste</c>.</summary>
internal sealed record DirectoryRequest(string Directory);

/// <summary>Body for <c>fs.operation.newFile</c>: the folder and an optional file extension.</summary>
internal sealed record NewFileRequest(string Directory, string? Extension, string? Password = null);

/// <summary>
///     Body for <c>fs.operation.shortcut</c>: what the shortcut points at, and the folder it goes in.
///     A null folder puts it next to the target, which is what a right-click on that entry means.
/// </summary>
internal sealed record ShortcutRequest(string Target, string? Directory = null, string? Password = null);

/// <summary>Body for <c>fs.operation.newFolder</c>; case-sensitive folders need an empty folder.</summary>
internal sealed record NewFolderRequest(string Directory, bool? CaseSensitive = false, string? Password = null);

/// <summary>Body for <c>fs.caseSensitive.set</c>: the folder and the state to switch to.</summary>
internal sealed record CaseSensitiveRequest(string Path, bool Enabled);

/// <summary>Body for <c>fs.caseSensitive.get</c> and <c>fs.caseSensitive.set</c>.</summary>
internal sealed record CaseSensitivePayload(bool Ok, bool Enabled, string? Error = null);

/// <summary>Body for <c>fs.link.create</c>: link kind, what it points at, and where it goes.</summary>
internal sealed record LinkRequest(string Kind, string Source, string Link);

/// <summary>Body for <c>fs.link.create</c>.</summary>
internal sealed record LinkPayload(bool Ok, string? Link = null, string? Error = null);

/// <summary>Body for <c>fs.operation.rename</c> and <c>fs.operation.newFolder</c>.</summary>
internal sealed record PathOperationPayload(bool Ok, string? Path, string? Error,
    bool Required = false, string? Token = null, IReadOnlyList<ProtectedHit>? Protected = null,
    int DelaySeconds = 0, bool Cancelled = false);

/// <summary>Body for <c>fs.clipboard.hasFiles</c>.</summary>
internal sealed record ClipboardFilesPayload(bool HasFiles);

/// <summary>
///     Body for <c>clipboard.read</c>: the text the clipboard holds, or null when it holds none or
///     cannot be read. The interface's own paste menu needs it, because the web view's clipboard
///     read is refused without a permission the app does not ask for.
/// </summary>
internal sealed record ClipboardTextPayload(string? Text);

/// <summary>
///     One command extracted from the shell's context menu. <paramref name="Group" /> is the
///     submenu label it came from, and <paramref name="Depth" /> keeps its nesting visible in the
///     interface's flat menu. <paramref name="GroupPath" /> is the whole chain of submenu labels,
///     so nested submenus can be rebuilt exactly.
/// </summary>
internal sealed record ShellVerb(
    string Label,
    string? Verb,
    int Offset,
    string? Icon,
    bool Enabled,
    bool Checked,
    string? Group,
    int Depth,
    List<string>? GroupPath = null,
    string? GroupIcon = null);

/// <summary>
///     Body for <c>shell.verbs</c>: everything that could be read without showing a menu.
///     <paramref name="Covered" /> is how many of the selected paths the menu was read from and
///     <paramref name="Total" /> how many were selected, so a huge selection of one kind can say
///     that its menu describes only its first paths.
/// </summary>
internal sealed record ShellVerbsPayload(List<ShellVerb> Verbs, int Covered = 0, int Total = 0);

/// <summary>Payload for <c>shell.invoke</c>: the command to run for the selected paths.</summary>
internal sealed record ShellInvokeRequest(List<string> Paths, string? Verb, int Offset);

/// <summary>One application that can open a file, for the Open with submenu.</summary>
internal sealed record OpenWithProgram(string Name, string Path, string? Icon);

/// <summary>Body for <c>fs.openWith.programs</c>: recommended and additional applications.</summary>
internal sealed record OpenWithProgramsPayload(
    IReadOnlyList<OpenWithProgram> Recommended,
    IReadOnlyList<OpenWithProgram> Other);

/// <summary>Payload for <c>fs.openWith.program</c>: the file and the application chosen for it.</summary>
internal sealed record OpenWithProgramRequest(string FilePath, string ProgramPath);

/// <summary>Body for <c>fs.history.state</c>: what undo and redo would do next.</summary>
internal sealed record HistoryStatePayload(bool CanUndo, bool CanRedo, string? UndoLabel, string? RedoLabel);

/// <summary>Body for <c>fs.history.undo</c> and <c>fs.history.redo</c>.</summary>
internal sealed record HistoryOperationPayload(bool Ok, string? Error, List<string> Paths);

/// <summary>One row of the history panel; <c>Applied</c> entries can still be undone.</summary>
internal sealed record HistoryEntryPayload(
    long Id,
    string Label,
    IReadOnlyList<string> Paths,
    long At,
    bool Applied,
    bool Restorable = true);

/// <summary>Body for <c>fs.history.list</c>: the session's operations, newest first.</summary>
internal sealed record HistoryListPayload(IReadOnlyList<HistoryEntryPayload> Entries);

/// <summary>Payload for <c>fs.history.undoTo</c>: the row whose undo button was clicked.</summary>
internal sealed record HistoryUndoRequest(long Id);

/// <summary>One operation the status center shows.</summary>
internal sealed record TaskInfo(
    string Id,
    string Kind,
    string Label,
    string State,
    int Total,
    int Done,
    long BytesTotal,
    long BytesDone,
    string? Error,
    long StartedAt,
    long FinishedAt,
    bool Cancellable = false);

/// <summary>Body for <c>app.tasks</c> and the <c>app.tasks.changed</c> event.</summary>
internal sealed record TasksPayload(IReadOnlyList<TaskInfo> Tasks);

/// <summary>A row the window starts for work it is doing itself, such as waiting on a dialog.</summary>
internal sealed record TaskStartRequest(string Kind, string Label);

internal sealed record TaskIdPayload(string Id);

internal sealed record TaskFinishRequest(string Id, bool Failed = false, string? Error = null);

/// <summary>Stops one running operation; the row finishes when the work notices.</summary>
internal sealed record TaskCancelRequest(string Id);

/// <summary>One path an operation is changing right now, so a row can show it and refuse use.</summary>
internal sealed record BusyPathInfo(string Path, string Kind, long Since);

internal sealed record BusyPathsPayload(IReadOnlyList<BusyPathInfo> Entries);

/// <summary>Body for <c>fs.operation.transfer</c>: what to move or copy, and where.</summary>
internal sealed record TransferRequest(
    List<string> Paths,
    string Target,
    bool Move,
    string? Confirm = null,
    List<TransferDecision>? Decisions = null,
    string? Password = null);

/// <summary>One conflict the copy would run into, with both sides' figures.</summary>
internal sealed record TransferConflict(
    string Source,
    string Destination,
    string Name,
    bool Directory,
    long SourceSize,
    long SourceModified,
    long SourceCreated,
    long TargetSize,
    long TargetModified,
    long TargetCreated,
    bool SamePath,
    string SuggestedName);

/// <summary>Body for <c>fs.operation.transfer.conflicts</c>.</summary>
internal sealed record TransferConflictRequest(List<string> Paths, string Target, bool Move, string? Password = null);

internal sealed record TransferConflictsPayload(List<TransferConflict> Conflicts);

/// <summary>What the user chose for one conflicting source.</summary>
internal sealed record TransferDecision(string Source, string Action, string? Name = null);

/// <summary>One shortcut request for the Start menu.</summary>
internal sealed record StartMenuRequest(string Path, string Scope, bool Pin);

/// <summary>What came of it; <paramref name="Path" /> is the shortcut itself.</summary>
internal sealed record StartMenuPayload(bool Ok, string? Path = null, bool Pinned = false, string? Error = null);

/// <summary>Body for <c>fs.operation.transfer</c>: the top-level paths that were created.</summary>
internal sealed record TransferResultPayload(bool Ok, string? Error, List<string> Created,
    bool Required = false, string? Token = null, IReadOnlyList<ProtectedHit>? Protected = null,
    int DelaySeconds = 0, bool Cancelled = false);

/// <summary>One entry the clipboard carries, with enough detail to draw it in the tray.</summary>
internal sealed record ClipboardEntry(string Path, string Name, bool IsDirectory, bool Exists);

/// <summary>
///     Body for <c>fs.clipboard.files</c>. <paramref name="Sequence" /> is the clipboard sequence
///     number, so the interface only reacts when the clipboard actually changed.
/// </summary>
internal sealed record ClipboardPathsPayload(List<ClipboardEntry> Entries, bool Move, uint Sequence);

/// <summary>Body for <c>fs.clipboard.paste</c>: whether anything was pasted and the entries it created.</summary>
internal sealed record ClipboardPastePayload(bool Ok, List<string> Created,
    bool Required = false, string? Token = null, IReadOnlyList<ProtectedHit>? Protected = null,
    int DelaySeconds = 0, bool Cancelled = false);

/// <summary>Payload for <c>fs.clipboard.paste</c>: the folder, plus a protected-path confirmation.</summary>
internal sealed record PasteRequest(
    string Directory,
    string? Confirm = null,
    List<TransferDecision>? Decisions = null,
    string? Password = null);

/// <summary>Payload for <c>fs.paths.info</c>: what the given paths are, for the tray's drop handler.</summary>
internal sealed record PathsInfoPayload(List<ClipboardEntry> Entries);

/// <summary>Payload for the recycle bin's batch restore/delete commands.</summary>
internal sealed record RecycleBatchRequest(List<string> Ids, string? Confirm = null);

/// <summary>Body for a recycle bin batch command: how many entries were handled.</summary>
internal sealed record RecycleBatchPayload(
    bool Ok,
    int Done,
    bool Required = false,
    string? Token = null,
    IReadOnlyList<ProtectedHit>? Protected = null,
    int DelaySeconds = 0,
    bool Cancelled = false,
    IReadOnlyList<string>? RestoredTo = null);

/// <summary>A tag the app has seen, for the Settings tag manager.</summary>
internal sealed record TagCatalogEntry(string Id, string Name, string? Color, int Folders);

/// <summary>Body for <c>app.tags</c>: every tag the catalogue knows.</summary>
internal sealed record TagsCatalogPayload(List<TagCatalogEntry> Tags);

/// <summary>Payload for <c>app.tags.delete</c>: the tag to remove everywhere.</summary>
internal sealed record TagDeleteRequest(string Name);

/// <summary>Payload for <c>app.tags.rename</c>: the tag's old and new names.</summary>
internal sealed record TagRenameRequest(string OldName, string NewName);

/// <summary>Payload for <c>app.tags.create</c>: the new tag's name and colour.</summary>
internal sealed record TagCreateRequest(string Name, string? Color);

/// <summary>Payload for <c>app.tags.color</c>: the tag and its new colour.</summary>
internal sealed record TagColorRequest(string Name, string Color);

/// <summary>Payload for <c>fs.preview.text</c>: the path whose text should be read.</summary>
internal sealed record TextPreviewRequest(string Path);

/// <summary>The first part of a text file, or why it cannot be shown as text.</summary>
internal sealed record TextPreviewPayload(string? Text, bool Truncated, string? Error, bool Binary = false);

/// <summary>Persisted tag catalogue record; <c>Directories</c> lets a delete clean the indexes.</summary>
public sealed class TagRecord
{
    public string Id { get; set; } = "";
    public string Name { get; set; } = "";
    public string? Color { get; set; }
    public List<string> Directories { get; set; } = [];
}

// ---- sharing --------------------------------------------------------------------------------

/// <summary>Body for <c>share.list</c>: the folders this device shares and the web server state.</summary>
internal sealed record ShareListPayload(
    IReadOnlyList<ShareEntry> Shares,
    bool WebRunning,
    int WebPort,
    IReadOnlyList<string> Urls,
    // The address the QR code names: the one a phone on the network can reach, or null.
    string? PreferredUrl,
    string DeviceId,
    string DeviceName,
    string Fingerprint);

/// <summary>Payload for <c>share.add</c>: a folder and how it is shared.</summary>
internal sealed record ShareAddRequest(string? Path, string? Mode);

/// <summary>Payload for <c>share.remove</c> and <c>share.mode</c>.</summary>
internal sealed record ShareIdRequest(string Id);

/// <summary>Payload for <c>share.mode</c>: the share and its new mode.</summary>
internal sealed record ShareModeRequest(string Id, string Mode);

/// <summary>Body for <c>share.peers</c> and the pushed <c>share.peers</c> event.</summary>
internal sealed record SharePeersPayload(IReadOnlyList<SharePeerInfo> Peers);

/// <summary>Payload for <c>share.pair.start</c>: a discovered device's address.</summary>
internal sealed record SharePairStartRequest(string Host, int Port);

/// <summary>Payload for <c>share.pair.respond</c>: the prompt and the user's answer.</summary>
internal sealed record SharePairRespondRequest(string RequestId, bool Accept);

/// <summary>Pushed when another device asks to pair.</summary>
internal sealed record SharePairRequestPayload(string RequestId, string DeviceId, string DeviceName, string Code);

/// <summary>Pushed to the device that started a pairing, so it can show the same code.</summary>
internal sealed record SharePairCodePayload(string Code, string DeviceId, string DeviceName);

/// <summary>Pushed when a pairing finishes or fails.</summary>
internal sealed record SharePairResultPayload(bool Ok, string? DeviceId, string? DeviceName, string? Error);

/// <summary>Payload for <c>share.peer.remove</c>.</summary>
internal sealed record SharePeerRemoveRequest(string DeviceId);

/// <summary>Payload for <c>share.browse</c>: a paired device's share and relative folder.</summary>
/// <param name="Since">
///     The signature of the listing the window already holds, so a folder that has not changed is
///     answered without its entries. Zero asks for the whole listing.
/// </param>
internal sealed record ShareBrowseRequest(string DeviceId, string ShareId, string? Path, int Since = 0);

/// <summary>Body for <c>share.browse</c>: one remote folder.</summary>
/// <param name="Signature">What this listing is, for the next call to send back as <c>Since</c>.</param>
/// <param name="Unchanged">True when the listing is the one the caller already holds, with no entries.</param>
internal sealed record ShareBrowsePayload(
    string DeviceId,
    string ShareId,
    string Path,
    string? Parent,
    IReadOnlyList<FileEntry> Entries,
    int Signature = 0,
    bool Unchanged = false);

/// <summary>Payload for <c>share.download</c>: a file inside a paired device's share.</summary>
internal sealed record ShareDownloadRequest(string DeviceId, string ShareId, string Path);

/// <summary>Body for <c>share.download</c>: the local copy, or why it failed.</summary>
internal sealed record ShareDownloadPayload(string? LocalPath, string? Error);

/// <summary>Payload for <c>share.port</c>: "random" or "custom" and the custom port.</summary>
internal sealed record SharePortRequest(string? Mode, int? Port);

/// <summary>Payload for <c>app.startup.set</c>: "none", "shortcut" or "task".</summary>
internal sealed record StartupSetRequest(string? Mode);

/// <summary>Body for <c>app.startup</c>: the supported platforms, the mode, and whether it exists.</summary>
internal sealed record StartupStatusPayload(bool Supported, string Mode, bool Active, string? Error);

/// <summary>Payload for <c>ui.state.set</c>: the values to store, keyed by name.</summary>
internal sealed record UiStateSetRequest(Dictionary<string, string>? Entries);

/// <summary>Body for <c>share.devices.list</c>: every browser that has been allowed or refused.</summary>
internal sealed record ShareDevicesPayload(IReadOnlyList<ShareDevice> Devices);

/// <summary>Payload for <c>share.devices.set</c>: one device and the state to give it.</summary>
internal sealed record ShareDeviceSetRequest(string? Id, string? State, bool? Permanent);

/// <summary>Payload for <c>share.devices.remove</c>.</summary>
internal sealed record ShareDeviceRemoveRequest(string? Id);

/// <summary>Body for <c>share.certificate.import</c>: the PFX the user picked and its password.</summary>
internal sealed record ShareCertificateImportRequest(string? Path, string? Password);

/// <summary>Payload for <c>share.access.password</c>; null or empty clears the password.</summary>
internal sealed record ShareAccessPasswordRequest(string? Password);

/// <summary>
///     Body for <c>share.access.password</c> and <c>share.access.status</c>.
/// </summary>
internal sealed record ShareAccessPasswordPayload(bool HasPassword);

// ---- ssh ------------------------------------------------------------------------------------

/// <summary>
///     Payload for <c>ssh.connect</c>. Secrets are optional and live only in this request; the
///     reply never echoes them.
/// </summary>
internal sealed record SshConnectRequest(
    string? ConnectionId,
    string? Password = null,
    string? Passphrase = null,
    bool TrustHostKey = false,
    string? HostKeyFingerprint = null);

/// <summary>
///     Body for <c>ssh.connect</c>: the opened location, or a structured reason the caller can
///     act on (ask for a secret, confirm a host key, show an error).
/// </summary>
internal sealed record SshConnectPayload(
    bool Ok,
    string? ConnectionId = null,
    string? Location = null,
    string? Error = null,
    string? ErrorCode = null,
    string? HostKeyAlgorithm = null,
    string? HostKeyFingerprint = null,
    string? ExpectedHostKeyFingerprint = null);

/// <summary>Body for <c>ssh.status</c> and the pushed <c>ssh.changed</c> event.</summary>
internal sealed record SshStatusPayload(IReadOnlyList<SshConnectionStatus> Connections);

/// <summary>Payload for <c>ssh.disconnect</c> and <c>ssh.hostkey.forget</c>.</summary>
internal sealed record SshConnectionIdRequest(string ConnectionId);

/// <summary>Payload for <c>ssh.browse</c>: the connection and the absolute SFTP folder.</summary>
internal sealed record SshBrowseRequest(string ConnectionId, string? Path = null, int Since = 0);

/// <summary>Body for <c>ssh.browse</c>: one remote folder, with locations rewritten to yafm://ssh.</summary>
internal sealed record SshBrowsePayload(
    bool Ok,
    string? Location = null,
    string? Parent = null,
    IReadOnlyList<FileEntry>? Entries = null,
    int Signature = 0,
    bool Unchanged = false,
    string? Error = null);

/// <summary>Payload for <c>ssh.download</c>: a remote file inside the connection.</summary>
internal sealed record SshDownloadRequest(string ConnectionId, string Path);

/// <summary>Body for <c>ssh.download</c>: the local cached copy, or why it failed.</summary>
internal sealed record SshDownloadPayload(bool Ok, string? LocalPath = null, string? Error = null);

/// <summary>Asks for the payloads the host queued behind a ping, after the given sequence.</summary>
internal sealed record PingPageRequest(string? Type, long Since);

/// <summary>One queued payload, with the sequence the page uses as its cursor.</summary>
internal sealed record PingPageItem(long Seq, string Json);

/// <summary>Body for <c>app.ping.pending</c>: the queue's newest sequence and the payloads after the asked one.</summary>
internal sealed record PingPagePayload(long Version, IReadOnlyList<PingPageItem> Items);

/// <summary>One entry the main window shows in its separate file tray window.</summary>
internal sealed record TrayItemPayload(string Path, string Name, bool IsDirectory);

/// <summary>The state the main window mirrors to the file tray window.</summary>
internal sealed record TrayStatePayload(
    IReadOnlyList<TrayItemPayload> Items,
    IReadOnlyList<TrayItemPayload> ClipboardItems,
    bool ClipboardMove,
    string CurrentDirectory);

/// <summary>Payload for <c>tray.sync</c>: whether the tray is wanted and what it shows.</summary>
internal sealed record TraySyncRequest(bool Visible, TrayStatePayload State);

/// <summary>Action the file tray window sends back for the main window to carry out.</summary>
internal sealed record TrayActionPayload(
    string Type,
    IReadOnlyList<string>? Paths = null,
    string? Target = null,
    bool Move = true);

/// <summary>Payload for <c>tray.resize</c>: the content height the tray panel needs.</summary>
internal sealed record TrayResizeRequest(int Height);

/// <summary>
///     Snapshot bounds of the dragged row in viewport CSS pixels. The host maps them to the
///     source window's client area so the drag preview is captured from the exact row.
/// </summary>
internal sealed record NativeDragImage(
    double Left,
    double Top,
    double Width,
    double Height,
    double OffsetX,
    double OffsetY,
    double Scale);

/// <summary>Payload for <c>fs.drag.start</c>: files handed to the system's native drag.</summary>
internal sealed record NativeDragRequest(
    IReadOnlyList<string>? Paths = null,
    bool Move = true,
    NativeDragImage? DragImage = null);

/// <summary>Where the user left the floating tray window, stored in the UI state.</summary>
internal sealed record TrayWindowPosition(int X, int Y);
