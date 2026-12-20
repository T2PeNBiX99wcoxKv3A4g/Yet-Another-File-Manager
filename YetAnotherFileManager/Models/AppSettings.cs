using System.Text.Json.Serialization;
using PhotinoNetUtils.Settings;

namespace YetAnotherFileManager.Models;

/// <summary>
///     The preferences the interface can change. Missing values in an older settings file mean "the
///     default", so the fields are nullable and read through the accessors below.
/// </summary>
[SettingsModel]
public sealed record AppSettings(
    [property: Setting(Comment = "Use the shell's icon for each file type.")]
    bool? SystemIcons = null,
    [property: Setting(Comment = "Let a folder show the icon it carries.")]
    bool? CustomFolderIcons = null,
    [property: Setting(Comment = "Keep a hidden .yafm-index.db inside every folder that is browsed.")]
    bool? WriteDirectoryIndex = null,
    [property: Setting(Comment = "Glob rules for folders that keep their index in the central store.")]
    List<string>? DirectoryIndexBlacklist = null,
    [property: Setting(Comment = "Built-in icon name or file:<path> for one extension.")]
    Dictionary<string, string>? ExtensionIcons = null,
    [property: Setting(Comment = "Quick access folders, in order; empty keeps the well-known defaults.")]
    List<string>? QuickAccess = null,
    [property: Setting(Comment = "How many recently opened items to show; 0 turns the list off.")]
    int? RecentLimit = null,
    [property: Setting(Comment = "Folders the gallery scans; empty uses the Pictures folder.")]
    List<string>? GalleryRoots = null,
    [property: Setting(Comment = "Overview panels, in the order they are shown.")]
    List<string>? OverviewPanels = null,
    [property: Setting(Comment = "Panels older versions hid; only read to migrate them away.")]
    List<string>? OverviewHidden = null,
    [property: Setting(Comment = "Overview columns, 1 to 5.")]
    int? OverviewColumns = null,
    [property: Setting(Comment = "Name given to a quick-access folder, by path.")]
    Dictionary<string, string>? PlaceNames = null,
    [property: Setting(Comment = "Key combination per action, e.g. ctrl+w.")]
    Dictionary<string, string>? Shortcuts = null,
    [property: Setting(Comment = "Icon given to a quick-access folder, by path.")]
    Dictionary<string, string>? PlaceIcons = null,
    [property: Setting(Comment = "Title given to an overview panel, by panel id.")]
    Dictionary<string, string>? OverviewTitles = null,
    [property: Setting(Comment = "List or grid per overview panel, by panel id.")]
    Dictionary<string, string>? OverviewViews = null,
    [property: Setting(Comment = "Icon per overview panel, by panel id.")]
    Dictionary<string, string>? OverviewIcons = null,
    [property: Setting(Comment = "Overview panels that also appear in the sidebar.")]
    List<string>? OverviewPinned = null,
    [property: Setting(Comment = "Open yafm:// links with this app.")]
    bool? LinksEnabled = null,
    [property: Setting(Comment = "Folders shown by one quick-access panel, by panel id.")]
    Dictionary<string, List<string>>? PanelPlaces = null,
    [property: Setting(Comment = "Reopen the tabs that were open when the app closed.")]
    bool? RestoreTabs = null,
    [property: Setting(Comment = "Tabs open at the last close; the window keeps these up to date.")]
    List<string>? OpenTabs = null,
    [property: Setting(Comment = "Index of the tab that was focused.")]
    int? ActiveTab = null,
    [property: Setting(Comment = "View mode, sizes and preview strip every folder starts with.")]
    ViewDefaults? DefaultView = null,
    [property: Setting(Comment = "Show a selection checkbox before every name.")]
    bool? ShowCheckboxes = null,
    [property: Setting(Comment = "Open a folder or file with one click instead of two.")]
    bool? OpenOnSingleClick = null,
    [property: Setting(Comment = "Ask before moving items to the recycle bin.")]
    bool? ConfirmDelete = null,
    [property: Setting(Comment = "Play audio in video previews.")]
    bool? PreviewVideoAudio = null,
    [property: Setting(Comment = "Start a video preview automatically.")]
    bool? PreviewVideoAutoplay = null,
    [property: Setting(Comment = "Start an audio preview automatically.")]
    bool? PreviewAudioAutoplay = null,
    [property: Setting(Comment = "Show the floating file tray when a drag starts.")]
    bool? TrayAutoShow = null,
    [property: Setting(Comment = "Colour the whole interface is built around.")]
    string? AccentColor = null,
    [property: Setting(Comment = "Second colour of the accent gradient.")]
    string? SecondaryColor = null,
    [property: Setting(Comment = "Interface language; 'system' follows the operating system.")]
    string? Language = null,
    [property: Setting(Comment = "Colour pairs the user saved.")]
    List<ThemePreset>? ThemePresets = null,
    [property: Setting(Comment = "Register this app for folder opens.")]
    bool? DefaultFileManager = null,
    [property: Setting(Comment = "Backdrop picture, video or built-in concept; empty keeps the dark surface.")]
    string? BackgroundSource = null,
    [property: Setting(Comment = "Backdrop files the user added.")]
    List<string>? BackgroundCustom = null,
    [property: Setting(Comment = "Backdrop blur, in pixels.")]
    int? BackgroundBlur = null,
    [property: Setting(Comment = "Backdrop saturation, in percent.")]
    int? BackgroundSaturation = null,
    [property: Setting(Comment = "Backdrop brightness, in percent.")]
    int? BackgroundBrightness = null,
    [property: Setting(Comment = "Blur, saturation and brightness remembered for each backdrop source.")]
    Dictionary<string, BackgroundLook>? BackgroundLooks = null,
    [property: Setting(Comment = "Paths a change must stop at; a trailing ** covers the subtree.")]
    List<string>? ProtectedPaths = null,
    [property: Setting(Comment = "Seconds the protected-folder confirmation stays disabled.")]
    int? DeleteDelaySeconds = null,
    [property: Setting(Comment = "Every timestamp: 'system', '12', '24' or 'custom'.")]
    string? TimeFormat = null,
    [property: Setting(Comment = "Pattern used when timeFormat is custom.")]
    string? TimeFormatPattern = null,
    [property: Setting(Comment = "Show ordinary hidden files.")]
    bool? ShowHidden = null,
    [property: Setting(Comment = "Register this app for archive files.")]
    bool? ArchiveHandler = null,
    [property: Setting(Comment = "Width of the folder and file picker window.")]
    int? PickerWindowWidth = null,
    [property: Setting(Comment = "Height of the folder and file picker window.")]
    int? PickerWindowHeight = null,
    [property: Setting(Comment = "Links are created relative unless this is 'absolute'.")]
    string? LinkPathMode = null,
    [property: Setting(Comment = "Picture or video above the overview panels.")]
    string? OverviewBanner = null,
    [property: Setting(Comment = "Overview banner height, in pixels.")]
    int? OverviewBannerHeight = null,
    [property: Setting(Comment = "Banner media the user added.")]
    List<string>? OverviewBanners = null,
    [property: Setting(Comment = "Vertical crop of the banner, 0 is the top.")]
    double? OverviewBannerOffset = null,
    [property: Setting(Comment = "Key combination that brings the window forward; empty disables it.")]
    string? GlobalHotkey = null,
    [property: Setting(Comment = "Font family per interface role; empty uses the built-in faces.")]
    Dictionary<string, string>? Fonts = null,
    [property: Setting(Comment = "'random' lets the OS pick a free port; 'custom' uses sharePort.")]
    string? SharePortMode = null,
    [property: Setting(Comment = "Port used when sharePortMode is custom.")]
    int? SharePort = null,
    [property: Setting(Comment = "Serve the web shares over HTTPS with a certificate made for this computer.")]
    bool? ShareHttps = null,
    [property: Setting(Comment = "'none', 'shortcut' or 'task': how the app joins the session.")]
    string? StartupMode = null,
    [property: Setting(Comment = "Start in the tray instead of showing the window.")]
    bool? StartHidden = null,
    [property: Setting(Comment = "Files and folders pinned to the overview Favorites panel.")]
    List<FavoriteEntry>? Favorites = null,
    [property: Setting(Comment = "Interface theme; 'system' follows the operating system, otherwise 'light' or 'dark'.")]
    string? ThemeMode = null,
    [property: Setting(Comment = "Suffix for a name that is already taken: 'space_parentheses', 'underscore' or 'dot'.")]
    string? ConflictNameStyle = null,
    [property: Setting(Comment = "Ask before a new browser may use a web share.")]
    bool? ShareAccessEnabled = null,
    [property: Setting(Comment = "Minutes an approved browser stays allowed.")]
    int? ShareApprovalMinutes = null,
    [property: Setting(Comment = "Seconds a refused browser stays blocked.")]
    int? ShareDenialSeconds = null,
    [property: Setting(Comment = "Show recent timestamps as seconds and minutes ago.")]
    bool? RelativeTime = null,
    [property: Setting(Comment = "How recent a timestamp must be to be shown relative, in minutes.")]
    int? RelativeTimeWindowMinutes = null,
    [property: Setting(Comment = "Properties opens the Windows property sheet instead of the app's own page.")]
    bool? SystemPropertiesSheet = null,
    [property: Setting(Comment = "Default answer when a name already exists: none, overwrite, rename or skip.")]
    string? ConflictDefaultAction = null,
    [property: Setting(Comment = "Reuse the last conflict answer the next time.")]
    bool? ConflictRememberChoice = null,
    [property: Setting(Comment = "Give the heap back in the background once it stays above the threshold.")]
    bool? MemoryAutoTrim = null,
    [property: Setting(Comment = "Managed heap size, in megabytes, before a background collection.")]
    int? MemoryTrimThresholdMb = null,
    [property: Setting(Comment = "Seconds between background memory checks.")]
    int? MemoryTrimIntervalSeconds = null,
    [property: Setting(Comment = "Collect the heap once the window is hidden to the tray.")]
    bool? MemoryTrimOnTray = null,
    [property: Setting(Comment = "Reduce CPU, GPU and memory use while the window is unfocused, covered, minimized or hidden.")]
    bool? ReduceUsageInBackground = null,
    [property: Setting(Comment = "Pinned tabs, by their place in the saved open tabs; they reopen even when restoring tabs is off.")]
    List<int>? PinnedTabs = null,
    [property: Setting(Comment = "Groups of the saved open tabs: name, colour, collapse state and member places.")]
    List<TabGroupState>? TabGroups = null,
    [property: Setting(Comment = "Tab groups saved from the strip, kept so they can be restored later.")]
    List<SavedTabGroup>? SavedTabGroups = null,
    [property: Setting(Comment = "Days a cached folder size is trusted before it is measured again; 0 trusts it forever.")]
    int? DirectoryIndexSizeDays = null,
    [property: Setting(Comment = "Right-click menu entries the user hid, by the id the menu and the settings page share.")]
    List<string>? ContextMenuHidden = null,
    [property: Setting(Comment = "Also extract the archives an extraction left behind, one level deep.")]
    bool? ExtractNestedArchives = null,
    [property: Setting(Comment = "Delete an inner archive once it has been extracted.")]
    bool? DeleteNestedArchives = null,
    [property: Setting(Comment = "Free the archive's space while extracting.")]
    bool? ExtractInPlace = null,
    [property: Setting(Comment = "Panel kinds known to the version that last saved the overview layout.")]
    List<string>? OverviewPanelCatalog = null,
    [property: Setting(Comment = "Saved SSH/SFTP connections; passwords and passphrases are never stored.")]
    List<SshConnection>? SshConnections = null,
    [property: Setting(Comment = "Managed private key files for the built-in SSH client; paths only, no secrets.")]
    List<SshKey>? SshKeys = null,
    [property: Setting(Comment = "Treat files and folders whose names start with '.' as hidden (Windows only).")]
    bool? HideDotfiles = null,
    [property: Setting(Comment = "Open archives that were decrypted before with their saved password without asking.")]
    bool? ArchivePasswordAutoDecrypt = null)
{
    /// <summary>
    ///     The banner a fresh install starts with. It uses the ridgeline concept in the default blue
    ///     palette; an empty stored value means the user explicitly chose "No banner".
    /// </summary>
    public const string DefaultOverviewBanner = "builtin:ridgeline:blue";

    /// <summary>
    ///     The key bindings a fresh install starts with. The interface reads them from
    ///     <c>settings.defaults</c>, so this map is the only place they are written down.
    /// </summary>
    public static IReadOnlyDictionary<string, string> ShortcutDefaults { get; } =
        new Dictionary<string, string>(StringComparer.Ordinal)
        {
            ["goBack"] = "alt+arrowleft",
            ["goForward"] = "alt+arrowright",
            ["goUp"] = "alt+arrowup",
            ["find"] = "ctrl+f",
            ["closeTab"] = "ctrl+w",
            ["newTab"] = "ctrl+t",
            ["reopenTab"] = "ctrl+shift+t",
            ["copy"] = "ctrl+c",
            ["cut"] = "ctrl+x",
            ["paste"] = "ctrl+v",
            ["duplicate"] = "ctrl+d",
            ["undo"] = "ctrl+z",
            ["redo"] = "ctrl+shift+z",
            ["delete"] = "delete",
            ["deletePermanently"] = "shift+delete",
            ["rename"] = "f2",
            ["selectAll"] = "ctrl+a",
            ["invertSelection"] = "ctrl+shift+a",
            ["open"] = "enter",
            ["newFolder"] = "ctrl+shift+n",
            ["properties"] = "alt+enter",
            ["home"] = "alt+home",
            ["location"] = "ctrl+l",
            ["iconsView"] = "ctrl+1",
            ["detailsView"] = "ctrl+2",
            ["nextTab"] = "ctrl+tab",
            ["previousTab"] = "ctrl+shift+tab",
            ["terminal"] = "f4",
            ["hidden"] = "ctrl+h|alt+.",
            ["splitView"] = "f3",
            ["openInNewTab"] = "ctrl",
            ["statusCenter"] = "ctrl+j",
            ["historyPanel"] = "ctrl+shift+h",
            ["sharePanel"] = "ctrl+shift+s",
            ["closedTabsPanel"] = "",
            ["viewMenu"] = "alt+v",
            ["fileTray"] = "",
            ["detailsPanel"] = "alt+p",
            ["overview"] = "ctrl+shift+o",
            ["recycleBin"] = "ctrl+shift+r",
            ["gallery"] = "ctrl+shift+g",
            ["settings"] = "ctrl+,",
            ["sidebar"] = "f6"
        };

    public static AppSettings Default { get; } =
        new AppSettings(false, false, true, ["**/.git/**", "**/uv/cache/**", "**/scoop/buckets/**"], [], null, 10, null,
            ["quick", "frequent", "recent", "home", "drives", "network", "cloud", "wsl", "ssh", "share", "favorites"], null, 1, null,
            null, null, null, null, null, ["quick", "frequent", "recent", "drives"], null, null, true, null, 0, null,
            true, false, false, false, true, false, true, null, null, null, null, false, null, null, null, null, null, null, null, 5,
            "24", null, null, false, 1200, 800, "relative", null, 220, [], 0.3, null, null, null, null, null, null, null,
            RelativeTime: true, RelativeTimeWindowMinutes: 60) with
        {
            DefaultView = new ViewDefaults(Columns: ["type", "size", "modified"],
                ShowListCategories: false, ShowGridCategories: true),
            Shortcuts = new Dictionary<string, string>(ShortcutDefaults),
            LinksEnabled = false,
            SharePort = 8080,
            ShareHttps = false,
            StartupMode = "none",
            ThemeMode = "system",
            ConflictDefaultAction = "none",
            ConflictRememberChoice = false,
            // Periodic auto-trim is off by default: a busy session should not pay for repeated
            // collections. When the user turns it on, the lenient defaults (1 GiB / 5 minutes)
            // only run while the window is idle (minimized, covered or hidden) and use a
            // non-blocking collection with no large-object-heap compaction.
            MemoryAutoTrim = false,
            MemoryTrimThresholdMb = 1024,
            MemoryTrimIntervalSeconds = 300,
            MemoryTrimOnTray = false,
            ReduceUsageInBackground = true,
            DirectoryIndexSizeDays = 1,
            ContextMenuHidden = [],
            ExtractNestedArchives = false,
            DeleteNestedArchives = false,
            ExtractInPlace = false,
            OverviewPanelCatalog =
            [
                "quick", "recent", "frequent", "drives", "folder", "share", "favorites",
                "network", "cloud", "wsl", "ssh"
            ],
            SshConnections = [],
            SshKeys = [],
            HideDotfiles = false,
            ArchivePasswordAutoDecrypt = true,
            OverviewBanner = DefaultOverviewBanner
        };

    // The accessors below are derived, so they are kept out of settings.toml entirely; only the
    // fields above are stored, and the JSON stays readable and stable.

    [JsonIgnore]
    public bool UseSystemIcons => SystemIcons ?? false;

    [JsonIgnore]
    public bool UseCustomFolderIcons => CustomFolderIcons ?? false;

    [JsonIgnore]
    public bool ShouldWriteDirectoryIndex => WriteDirectoryIndex ?? true;

    /// <summary>
    ///     Zero turns the age check off, which trusts a cached size until something changes the folder.
    /// </summary>
    [JsonIgnore]
    public int CachedSizeDays => Math.Clamp(DirectoryIndexSizeDays ?? 1, 0, 365);

    /// <summary>
    ///     Periodic background collection is opt-in; the fallbacks match Default: disabled, a
    ///     1 GiB threshold and a 5 minute interval.
    /// </summary>
    [JsonIgnore]
    public bool AutoTrimMemory => MemoryAutoTrim ?? false;

    [JsonIgnore]
    public int TrimThresholdMb => Math.Clamp(MemoryTrimThresholdMb ?? 1024, 16, 8192);

    [JsonIgnore]
    public int TrimIntervalSeconds => Math.Clamp(MemoryTrimIntervalSeconds ?? 300, 5, 3600);

    [JsonIgnore]
    public bool TrimOnTray => MemoryTrimOnTray ?? false;

    /// <summary>Pauses rendering, media and background work while the window is not in front.</summary>
    [JsonIgnore]
    public bool ReducesUsageInBackground => ReduceUsageInBackground ?? true;

    [JsonIgnore]
    public Dictionary<string, string> Overrides => ExtensionIcons ?? [];

    [JsonIgnore]
    public List<string>? PinnedPlaces => QuickAccess;

    [JsonIgnore]
    public int RecentCount => Math.Max(RecentLimit ?? 10, 0);

    [JsonIgnore]
    public List<string> ScanRoots => GalleryRoots ?? [];

    [JsonIgnore]
    public List<string>? PanelOrder => OverviewPanels;

    [JsonIgnore]
    public List<string> HiddenPanels => OverviewHidden ?? [];

    [JsonIgnore]
    public int PanelColumns => Math.Clamp(OverviewColumns ?? 1, 1, 5);

    [JsonIgnore]
    public Dictionary<string, string> PlaceNameOverrides => PlaceNames ?? [];

    [JsonIgnore]
    public Dictionary<string, string> PlaceIconOverrides => PlaceIcons ?? [];

    [JsonIgnore]
    public Dictionary<string, string> KeyBindings => Shortcuts ?? [];

    [JsonIgnore]
    public Dictionary<string, string> PanelTitles => OverviewTitles ?? [];

    [JsonIgnore]
    public Dictionary<string, string> PanelViews => OverviewViews ?? [];

    [JsonIgnore]
    public Dictionary<string, string> PanelIcons => OverviewIcons ?? [];

    [JsonIgnore]
    public List<string> PinnedPanels => OverviewPinned ?? [];

    [JsonIgnore]
    public Dictionary<string, List<string>> PanelFolderLists => PanelPlaces ?? [];

    [JsonIgnore]
    public bool OwnsLinks => LinksEnabled ?? false;

    [JsonIgnore]
    public bool IsDefaultFileManager => DefaultFileManager ?? false;

    [JsonIgnore]
    public bool HandlesArchives => ArchiveHandler ?? false;

    [JsonIgnore]
    public bool UsesCheckboxes => ShowCheckboxes ?? true;

    [JsonIgnore]
    public bool OpensOnSingleClick => OpenOnSingleClick ?? false;

    [JsonIgnore]
    public bool ConfirmsDelete => ConfirmDelete ?? false;

    [JsonIgnore]
    public bool PlaysPreviewVideoAudio => PreviewVideoAudio ?? false;

    [JsonIgnore]
    public bool AutoplaysPreviewVideo => PreviewVideoAutoplay ?? true;

    [JsonIgnore]
    public bool AutoplaysPreviewAudio => PreviewAudioAutoplay ?? false;

    [JsonIgnore]
    public int PickerWidth => Math.Clamp(PickerWindowWidth ?? 1200, 640, 4000);

    [JsonIgnore]
    public int PickerHeight => Math.Clamp(PickerWindowHeight ?? 800, 400, 3000);

    [JsonIgnore]
    public bool UsesRelativeLinks => !string.Equals(LinkPathMode, "absolute", StringComparison.OrdinalIgnoreCase);

    [JsonIgnore]
    public int BannerHeight => Math.Clamp(OverviewBannerHeight ?? 220, 120, 900);

    [JsonIgnore]
    public bool UsesCustomSharePort =>
        string.Equals(SharePortMode, "custom", StringComparison.OrdinalIgnoreCase);

    [JsonIgnore]
    public int? CustomSharePort =>
        UsesCustomSharePort && SharePort is >= 1 and <= 65535 ? SharePort : null;

    [JsonIgnore]
    public string Startup =>
        StartupMode is "shortcut" or "task" ? StartupMode : "none";

    [JsonIgnore]
    public bool StartsHidden => StartHidden ?? false;

    /// <summary>Windows only: the Properties action opens the shell sheet instead of the app page.</summary>
    [JsonIgnore]
    public bool UsesSystemPropertiesSheet => SystemPropertiesSheet ?? false;

    /// <summary>Whether a finished extraction also takes apart the archives it wrote, one level down.</summary>
    [JsonIgnore]
    public bool ExtractsNestedArchives => ExtractNestedArchives ?? false;

    /// <summary>Whether an inner archive is removed once its own extraction succeeded.</summary>
    [JsonIgnore]
    public bool DeletesNestedArchives => DeleteNestedArchives ?? false;

    /// <summary>
    ///     Whether an extract-and-delete run may empty the archive as it unpacks it, which is how an
    ///     archive that would not fit beside its own contents still comes out.
    /// </summary>
    [JsonIgnore]
    public bool ExtractsInPlace => ExtractInPlace ?? false;

    /// <summary>Whether a remembered archive password is used without asking.</summary>
    [JsonIgnore]
    public bool AutoDecryptsArchives => ArchivePasswordAutoDecrypt ?? true;
}