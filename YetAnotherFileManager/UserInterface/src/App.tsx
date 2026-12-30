import {
    Suspense,
    lazy,
    type MouseEvent as ReactMouseEvent,
    type RefObject,
    startTransition,
    useCallback,
    useDeferredValue,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import styled, {css} from "styled-components";
import {
    archiveToolbarState,
    defaultViewSettings,
    type DirectoryListing,
    type DirectoryView,
    type Drive,
    type EntryStat,
    extractArchive,
    extractArchiveEntries,
    forceArchive,
    extractArchiveEntry,
    getArchiveCapabilities,
    getVisibility,
    type FileEntry,
    forgetListing,
    listDirectory,
    listDirectoryCached,
    listDrives,
    listPage,
    listPlaces,
    listRecent,
    openFile,
    isSystemDefaultOpener,
    type Place,
    type RecentEntry,
    recordVisit,
    releaseArchives,
    type ResolvedView,
    saveDirectoryView,
    saveTags,
    setHiddenFiles,
    toggleHiddenFiles,
    type FileVisibility,
    type ViewDefaults,
} from "./api/files";
import {fetchEncrypted, fetchMeasurements} from "./api/listing";
import {bootstrapped} from "./api/bootstrap";
import {perfBeginFolderOpen, perfMarkFolderMeta, perfMarkFolderPage} from "./api/perf";
import {placeOf, sortEntries} from "./sorting";
import {resolveViewLayout} from "./ui/viewMode";
import {onPing} from "./api/notifications";
import {resumeActivity} from "./ui/activity";
import {
    type AppSettings,
    configDefaults,
    getSettings,
    type SavedTabGroupState,
    saveOpenTabs,
    saveSettings,
} from "./api/settings";
import {type AppInfo, getAppInfo, getUpdateStatus, type UpdateCheck} from "./api/system";
import {
    type ClipboardFiles,
    compressPaths,
    copyPaths,
    deletePaths,
    getClipboardFiles,
    inspectPaths,
    newFile,
    newFolder,
    pasteInto,
    redoFileOperation,
    addToStartMenu as addStartMenuShortcut,
    transferPaths,
    undoFileOperation,
} from "./api/operations";
import {cancelTask, clearTasks, finishWaitingTask, listTasks, startWaitingTask, type TaskInfo} from "./api/tasks";
import {listBusyPaths, toBusyPaths, type BusyPath, type BusyPaths} from "./api/busy";
import {FileList} from "./components/FileList";
import {GitStatusButton} from "./components/GitPanel";
import {BackgroundTasksButton} from "./components/BackgroundTasksButton";
import {ContextMenu, type ContextMenuItem} from "./components/ContextMenu";
import {folderName, LocationGlyph} from "./components/LocationGlyph";
import {type PreviewInfo, PreviewPane} from "./components/PreviewPane";
import {isPathDrag, PathDragEndEvent, type TrayItem} from "./components/FileTray";
import {getTrayVisible, syncTrayWindow, traySyncIdle, type TrayAction} from "./api/tray";
import {type ArchiveExtractOptions, FileMenu} from "./components/FileMenu";
import {CompressDialog} from "./components/CompressDialog";
import {ExtractDialog} from "./components/ExtractDialog";
import {Wallpaper} from "./components/Wallpaper";
import {ProtectedDeleteDialog} from "./components/ProtectedDeleteDialog";
import {TextPromptDialog} from "./components/TextPromptDialog";
import {MessageDialog} from "./components/MessageDialog";
import {PropertiesDialog} from "./components/PropertiesDialog";
import {TransferConflictDialog} from "./components/TransferConflictDialog";
import {usePropertiesRequest} from "./api/properties";
import {ElevationDialog} from "./components/ElevationDialog";
import {PasswordDialog} from "./components/PasswordDialog";
import {SshPromptDialog} from "./components/SshPromptDialog";
import {type ProtectedPrompt, setProtectedAsker} from "./api/safety";
import {type ConflictPrompt, setConflictHandler} from "./api/conflicts";
import {requestArchivePassword, showMessage} from "./api/dialogs";
import {requestFolder} from "./folder-picker";
import {clearIconCache, refreshIconCache} from "./api/icons";
import {
    clearArchivePassword,
    clearArchivePasswordSession,
    entryOpenProvesArchivePassword,
    extractionProvesArchivePassword,
    getArchivePassword,
    listingProvesArchivePassword,
    rememberArchivePassword
} from "./api/archivePassword";
import {
    archiveErrorStatus,
    archiveHasWrongPassword,
    archiveNeedsPassword
} from "./api/archiveStatus";
import type {PageFind} from "./ui/textSearch";
import {FindBar} from "./components/FindBar";
import {EmptyFind, type FindState} from "./find";
import {listingQueryKey, matchesListingLabel, type ListingQuerySpec} from "./ui/listingKeys";
import {StatusDockBottom, statusDockBottom} from "./ui/statusDock";
import {appendListingLabels, buildListingLabels, listingLabel} from "./ui/listingSnapshot";
import {
    createListingWorkerClient,
    ListingWorkerThreshold,
    listingWorkerSupported,
    type ListingWorkerClient,
} from "./ui/listingWorker";
import {type QuickAccess, QuickAccessProvider, quickName, quickPlace} from "./quick";
import {shareTitle} from "./shareLocation";
import {useShareNames} from "./shareNames";
import {isSshLocation, sshTitle} from "./sshLocation";
import {useSshNames} from "./sshNames";
import {useWindowCorners} from "./ui/windowCorners";
import {
    ArchiveIcon,
    ArrowLeftIcon,
    ArrowRightIcon,
    ArrowUpIcon,
    ChevronRightIcon,
    ClockIcon,
    CopyIcon,
    CrossIcon,
    GearIcon,
    GlobeIcon,
    ImageIcon,
    LockIcon,
    MenuIcon,
    OverviewIcon,
    PackageIcon,
    PaletteIcon,
    PencilIcon,
    PinIcon,
    PlusIcon,
    SearchIcon,
    TrashIcon,
} from "./components/Icons";
import {PathBar} from "./components/PathBar";
import {SelectMenu} from "./components/SelectMenu";
import {Sidebar} from "./components/Sidebar";
import {TitleBar, type TitleBarPanel} from "./components/TitleBar";
import {TooltipLayer} from "./components/TooltipLayer";
import {type TabKind, viewTitles} from "./tabs";
import {buildPanels} from "./panels/layout";
import {
    type LocalizationKey,
    Native,
    ResizeHandles,
    type Translate,
    useTheme,
    useTranslation,
} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {
    applyRelativeTime,
    applyTimeFormat,
    archiveFile,
    baseName,
    errorText,
    forgetArchives,
    formatBytes,
    isArchiveLocation,
    isArchivePath,
    isForcedArchivePath,
    parentLocation,
    rememberArchive,
    normalizePath,
    pathSeparator,
    plural,
    samePath
} from "./utils/format";
import {applyTheme, normalizeThemeMode} from "./theme";
import {applyFonts} from "./fonts";
import {readStoredNumber, writeStoredNumber} from "./storage";
import {
    readRecycleColumns,
    readRecycleGridSize,
    readRecycleIconSize,
    readRecycleMode,
    readRecyclePreview,
    RecycleColumns,
    RecycleIconSize,
    writeRecycleColumns,
    writeRecycleGridSize,
    writeRecycleIconSize,
    writeRecycleMode,
    writeRecyclePreview,
    type RecycleViewMode,
} from "./ui/recycleView";
import {
    isShareLocation,
    listSharedDirectory,
    openSharedFile,
    respondSharePair
} from "./api/share";
import {SharePairDialog} from "./components/SharePairDialog";
import {listSshDirectory, openSshFile} from "./api/ssh";
import {getWslDistros} from "./api/wsl";
import {isWslLocation, isWslLocationAvailable} from "./wslLocation";
import {
    pageInStyle,
    reducedMotion,
    splitFoldedStyle,
    splitLineInStyle,
    splitLineOutStyle,
    splitMotionDuration,
    splitPaneStyle
} from "./ui/motion";
import {toolbarSurface} from "./ui/panel";
import {forgetScroll, rememberScrolled, restoreScroll, tabScrollKey} from "./ui/scrollMemory";
import {TextMenu} from "./ui/textMenu";
import {ToolbarButton, ToolbarSeparator} from "./ui/toolbar";
import {
    comboMatches,
    comboOf,
    defaultShortcuts,
    firstShortcut,
    isTyping,
    prettyShortcuts,
    resolveShortcuts,
    setClickModifier,
    type ShortcutAction,
    type ShortcutMap,
    wantsNewTab,
} from "./shortcuts";
import {parseLocation, viewKind, type ViewKind, viewLocation} from "./views";

// A launch only needs the file list. The other pages — and the attribution texts the settings page
// carries — are fetched the first time they are shown, which keeps them off the startup path.
const OverviewView = lazy(() =>
    import("./components/OverviewView").then((module) => ({default: module.OverviewView})));
const SettingsView = lazy(() =>
    import("./components/SettingsView").then((module) => ({default: module.SettingsView})));
const GalleryView = lazy(() =>
    import("./components/GalleryView").then((module) => ({default: module.GalleryView})));
const RecycleView = lazy(() =>
    import("./components/RecycleView").then((module) => ({default: module.RecycleView})));
const HistoryView = lazy(() =>
    import("./components/HistoryView").then((module) => ({default: module.HistoryView})));

/**
 * Every tab is a list of locations; a location is either a folder path or a <c>yafm://</c> link to
 * one of the built-in pages. Back and forward therefore work the same everywhere, and the address
 * bar can be used on any page.
 */
interface Tab {
    id: string;
    listing: DirectoryListing | null;
    loading: boolean;
    error: string | null;
    history: string[];
    index: number;
    /** Nothing has been opened in it yet, so a path arriving from the host can take it over. */
    fresh: boolean;
    /** This directory's own view settings; null inherits the app's default. */
    view: DirectoryView | null;
    /** The hidden tab that supplies the right pane while this tab is split. */
    splitWith?: string;
    /** Removed from the tab bar; it only exists as the second pane of another tab. */
    hidden?: boolean;
    /** Kept across launches even when restoring tabs is off. */
    pinned?: boolean;
    /** The group this tab belongs to, if any. */
    group?: string;
}

let nextTabId = 0;

/** Launch paths already opened once; a retried ready message must not open them again. */
const OpenedStartupPaths = new Set<string>();

/** Tells the host that a launch path was handled, so it stops re-sending it. */
function acknowledgeStartup(path: string) {
    OpenedStartupPaths.add(path);
    Native.send({type: "app.navigate.done", payload: {path}});
}

/** How many closed tabs Ctrl+Shift+T can walk back through. */
const ClosedTabLimit = 20;

/** How long the footer waits between attempts to read the host's build info. */
const AppInfoRetryMaxMs = 5_000;

/** Colours a tab group can take, in the order new groups pick them. */
const GroupColors = ["#4f8cff", "#a855f7", "#ec4899", "#ef4444", "#f59e0b", "#22c55e", "#14b8a6", "#94a3b8"];

/** The names of {@link GroupColors}, as translation keys. */
const GroupColorNames: LocalizationKey[] = [
    "blue", "purple", "pink", "red", "orange", "yellow", "green", "teal",
];

/** One named, coloured group of tabs in the tab bar. */
interface TabGroup {
    id: string;
    name: string;
    color: string;
    collapsed: boolean;
}

/** A fresh group id, unique within the window and the saved lists. */
function newGroupId(): string {
    return `group-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Which tab or group a right click on the tab bar opened, and where. */
type TabMenuTarget = { x: number; y: number } & ({ tab: string } | { group: string });

/** The small name prompt a group needs, either to be created or renamed. */
type TabPrompt =
    | { kind: "new-group"; tabs: string[] }
    | { kind: "rename-group"; group: string; value: string };

/**
 * What one extraction run does besides writing its members. Every archive of a run shares these, and
 * a flag left out follows the settings page.
 */
interface ExtractFlags {
    /** Remove the archive when the extraction is done. */
    deleteAfter: boolean;
    /** Free the archive's space by giving it up as it unpacks; the delete comes with it. */
    inPlace: boolean;
    /** Also unpack the archives that came out of this one, one level deep. */
    nested?: boolean;
}

/** The options dialog of one extraction: the archives it takes and the answers it opens on. */
interface ExtractDialogState {
    paths: string[];
    destination: string;
    count: number;
    deleteAfter: boolean;
    inPlace: boolean;
    nested: boolean;
    supportsInPlace: boolean;
    extractable: boolean;
}

/**
 * How many remaining entries one backfill request asks for. Pages are cut from the walk the
 * folder already keeps in memory, so a bigger slice saves round trips without touching the disk.
 */
const BulkPageSize = 1_000;

/**
 * A folder up to this many entries fills in the background for the grid: its sections cannot be
 * laid out until the entries are here, so the scrollbar would otherwise cover only the first page.
 * A bigger folder keeps its pages on demand.
 */
const GridEagerLimit = 20_000;

/**
 * The code pages an archive can be read with. 0 lets the archive's own metadata decide; the rest
 * force a legacy code page for the file names, which is what Japanese ZIPs usually need.
 */
const ArchiveEncodings: { value: string; label: LocalizationKey }[] = [
    {value: "0", label: "auto"},
    {value: "932", label: "japanese_cp932"},
    {value: "936", label: "simplified_chinese_cp936"},
    {value: "950", label: "traditional_chinese_cp950"},
    {value: "949", label: "korean_cp949"},
    {value: "1252", label: "western_cp1252"},
    {value: "1250", label: "central_european_cp1250"},
    {value: "1251", label: "cyrillic_cp1251"},
    {value: "866", label: "russian_dos_cp866"},
    {value: "1254", label: "turkish_cp1254"},
    {value: "1253", label: "greek_cp1253"},
    {value: "1256", label: "arabic_cp1256"},
    {value: "1255", label: "hebrew_cp1255"},
    {value: "1257", label: "baltic_cp1257"},
    {value: "874", label: "thai_cp874"},
    {value: "65001", label: "utf_8"},
];

function locationOf(tab: Tab): string {
    return tab.history[tab.index] ?? viewLocation("home");
}

function kindOf(tab: Tab): TabKind {
    return viewKind(locationOf(tab)) ?? "files";
}

/** The folder a tab shows, or an empty string when it shows a built-in page. */
function folderOf(tab: Tab): string {
    const location = locationOf(tab);

    return viewKind(location) ? "" : tab.listing?.path || location;
}

/**
 * Whether a listing answers the location that was requested. Relative paths, `~` and `..` may be
 * resolved by the host to another spelling, so only an absolute path is compared; archive virtual
 * paths are absolute and must answer for themselves, never for their containing folder.
 */
function listingAnswers(listing: DirectoryListing, target: string | undefined): boolean {
    if (!target || !/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(target) || target.split(/[\\/]/).includes(".."))
        return true;

    return samePath(listing.path, target);
}

/** The folder the Up action should open for a tab, even while its listing is still loading. */
function parentOfTab(tab: Tab): string | null {
    if (kindOf(tab) !== "files")
        return null;

    const parent = tab.listing?.parent;

    if (parent)
        return parent;

    const folder = folderOf(tab);
    return folder ? parentLocation(folder) : null;
}

/** The tab a window-level action should use: the focused pane in split view, else the active tab. */
function focusedTabIdOf(state: { tabs: Tab[]; activeId: string; activePane: "primary" | "secondary" }): string {
    const active = state.tabs.find((tab) => tab.id === state.activeId);
    if (state.activePane !== "secondary" || !active?.splitWith || kindOf(active) !== "files")
        return state.activeId;

    const pane = state.tabs.find((tab) => tab.id === active.splitWith);
    return pane?.id ?? state.activeId;
}

/** The directory's own mode/size/sort sit on top of the window-wide defaults; columns are global. */
function resolveView(tab: Tab, defaults: ViewDefaults): ResolvedView {
    return {
        mode: tab.view?.mode ?? defaults.mode,
        iconSize: tab.view?.iconSize || defaults.iconSize || defaultViewSettings().iconSize,
        gridSize: tab.view?.gridSize || defaults.gridSize || defaultViewSettings().gridSize,
        sort: tab.view?.sort ?? defaultViewSettings().sort,
        sortDescending: tab.view?.sortDescending ?? defaultViewSettings().sortDescending,
        columns: defaults.columns ?? defaultViewSettings().columns ?? [],
        showListCategories: defaults.showListCategories ?? false,
        showGridCategories: defaults.showGridCategories ?? true,
    };
}

function createTab(location = viewLocation("home")): Tab {
    nextTabId += 1;

    return {
        id: `tab-${nextTabId}`,
        listing: null,
        loading: !viewKind(location),
        error: null,
        history: [location],
        index: 0,
        fresh: true,
        view: null,
    };
}

/** The name an archive gets when it is extracted into a folder of its own. */
function archiveStem(path: string): string {
    const name = baseName(path);
    const lower = name.toLowerCase();
    const compound = [".tar.gz", ".tar.bz2", ".tar.xz"].find((extension) => lower.endsWith(extension));

    if (compound)
        return name.slice(0, -compound.length);

    const dot = name.lastIndexOf(".");
    return dot > 0 ? name.slice(0, dot) : name;
}

/** The remembered password for whatever archive this virtual path belongs to. */
function archivePasswordFor(path: string): string | undefined {
    return isArchiveLocation(path) ? getArchivePassword(path) : undefined;
}

/** What the folder adds up to: files right away, folders once their size has been measured. */
function statusLine(t: Translate, listing: DirectoryListing): string {
    const total = listing.entries.reduce((sum, entry) => sum + (entry.isDirectory
        ? listing.folderSizes[entry.name] ?? 0
        : Math.max(entry.size, 0)), 0);

    return plural(t, listing.entries.length, "k_1_item_size", "count_items_size",
        {size: formatBytes(total)});
}

/** True when two rows would draw the same, so a refresh can keep the object the list already has. */
function sameRow(left: FileEntry, right: FileEntry): boolean {
    return left.fullPath === right.fullPath && left.isDirectory === right.isDirectory
        && left.size === right.size && left.modified === right.modified && left.created === right.created
        && left.isHidden === right.isHidden && left.isSystem === right.isSystem
        && left.linkCount === right.linkCount && left.iconSource === right.iconSource
        && left.linkTarget === right.linkTarget && left.linkValid === right.linkValid
        && left.isEncrypted === right.isEncrypted;
}

/**
 * Folds a fresh read of a folder into the listing on screen instead of replacing it, so the pages
 * the user already scrolled through stay and the view no longer jumps back to the first page.
 *
 * A read only covers the folder's first page. The last of its rows that the list on screen also
 * holds is the anchor: every row before the anchor was read again, so a row the read no longer has
 * is gone and a name only the read has is new. Every row after the anchor still follows it in the
 * folder and is kept as it is — a row that disappeared there is only noticed once it is read again,
 * which is what keeps a refresh from throwing away pages the user fetched.
 */
function mergeListing(previous: DirectoryListing | null, fresh: DirectoryListing,
                      view: ResolvedView): DirectoryListing {
    // Another folder: the rows on screen are not this one's.
    if (!previous || !samePath(previous.path, fresh.path))
        return fresh;

    // Nothing loaded beyond what the read brought, or the folder read in another order (sorting a
    // column replaces every page), so there is nothing that could stay where it is.
    if (previous.entries.length <= fresh.entries.length
        || previous.view?.sort !== fresh.view?.sort
        || previous.view?.sortDescending !== fresh.view?.sortDescending)
        return fresh;

    const reread = new Set(fresh.entries.map((entry) => normalizePath(entry.fullPath)));

    let anchor = previous.entries.length - 1;
    while (anchor >= 0 && !reread.has(normalizePath(previous.entries[anchor].fullPath)))
        anchor--;

    // The read shares no row with the list on screen: it has to replace it.
    if (anchor < 0)
        return fresh;

    // The rows of the window as the list already has them, so one that did not move keeps its
    // object and the list's row cache survives the refresh.
    const before = new Map<string, FileEntry>();

    for (let index = 0; index <= anchor && before.size < reread.size; index++) {
        const row = previous.entries[index];
        const key = normalizePath(row.fullPath);

        if (reread.has(key))
            before.set(key, row);
    }

    const rows: FileEntry[] = [];
    let moved = false;

    for (const entry of fresh.entries) {
        const row = before.get(normalizePath(entry.fullPath));

        if (!row) {
            rows.push(entry);
            continue;
        }

        const same = sameRow(row, entry);

        rows.push(same ? row : entry);

        if (!same) moved = true;
    }

    const merged = [...rows, ...previous.entries.slice(anchor + 1)];

    // A folder that lost rows past the read's page no longer adds up to the count the read brought.
    if (merged.length > fresh.total)
        merged.length = Math.max(fresh.total, 0);

    // Nothing moved: the list keeps the array it has, and with it its row cache and its scroll.
    const still = merged.length === previous.entries.length
        && merged.every((row, index) => row === previous.entries[index]);

    return {
        ...fresh,
        entries: still ? previous.entries : merged,
        signature: still ? previous.signature : previous.signature + 1,
        // A row whose numbers moved has moved in a modified or created order too, and only a whole
        // read knows where to; a list in that order puts its rows back in place itself.
        ordered: moved && (view.sort === "modified" || view.sort === "created") ? false : fresh.ordered,
        folderSizes: {...previous.folderSizes, ...fresh.folderSizes},
        counts: {...previous.counts, ...fresh.counts},
    };
}

/**
 * Keeps the newest measurement for a folder. A measurement can finish before the listing that
 * shows it is in state; remembering the last folders is enough to join the two when they meet.
 */
function rememberMeasurement(map: Map<string, Record<string, number>>, path: string,
                              values: Record<string, number>) {
    map.set(path, {...(map.get(path) ?? {}), ...values});

    if (map.size > 64) {
        const oldest = map.keys().next().value;
        if (oldest !== undefined) map.delete(oldest);
    }
}

/** The same, for the archive encryption answers that arrive before a listing is in state. */
function rememberEncryption(map: Map<string, Record<string, boolean>>, path: string,
                            values: Record<string, boolean>) {
    map.set(path, {...(map.get(path) ?? {}), ...values});

    if (map.size > 64) {
        const oldest = map.keys().next().value;
        if (oldest !== undefined) map.delete(oldest);
    }
}

interface FindWorkerReply {
    generation: number;
    request: number;
    specKey: string;
    matched: Uint8Array;
}

/**
 * Keeps the status card in the bottom-right corner unless that spot would cover a preview strip.
 * The strips are observed for size changes and for mounting, so dragging the strip's divider or
 * opening and closing the details pane re-evaluates the spot without a resize of the window.
 */
function useStatusDock(mainRef: RefObject<HTMLElement | null>) {
    const [card, setCard] = useState<HTMLDivElement | null>(null);
    const [bottom, setBottom] = useState(StatusDockBottom);

    useLayoutEffect(() => {
        const main = mainRef.current;
        if (!main || !card) {
            setBottom(StatusDockBottom);
            return;
        }

        let frame = 0;
        const observed = new Set<HTMLElement>();
        const measure = () => {
            const box = main.getBoundingClientRect();
            const cardBox = card.getBoundingClientRect();
            if (cardBox.width <= 0 || cardBox.height <= 0)
                return;

            const strips = Array.from(
                main.querySelectorAll<HTMLElement>("[data-preview-strip]"),
                (strip) => strip.getBoundingClientRect(),
            );
            const next = statusDockBottom(box, cardBox.width, cardBox.height, strips);
            setBottom((current) => current === next ? current : next);
        };
        const schedule = () => {
            if (frame !== 0)
                return;

            frame = requestAnimationFrame(() => {
                frame = 0;
                measure();
            });
        };
        const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
        resize?.observe(main);
        resize?.observe(card);

        const sync = () => {
            const strips = new Set(main.querySelectorAll<HTMLElement>("[data-preview-strip]"));
            let changed = false;
            for (const strip of observed) {
                if (strips.has(strip))
                    continue;

                resize?.unobserve(strip);
                observed.delete(strip);
                changed = true;
            }
            for (const strip of strips) {
                if (observed.has(strip))
                    continue;

                resize?.observe(strip);
                observed.add(strip);
                changed = true;
            }
            if (changed)
                schedule();
        };
        const mutation = typeof MutationObserver === "undefined" ? null : new MutationObserver(sync);
        mutation?.observe(main, {childList: true, subtree: true});
        window.addEventListener("resize", schedule);
        sync();
        measure();

        return () => {
            cancelAnimationFrame(frame);
            mutation?.disconnect();
            resize?.disconnect();
            window.removeEventListener("resize", schedule);
        };
    }, [mainRef, card]);

    return {setCard, bottom};
}

interface PendingAppend {
    id: string;
    token: number;
    path: string;
    signature: number;
    sort: string;
    descending: boolean;
    offset: number;
    count: number;
    lastEntry: FileEntry;
    settle: (accepted: boolean) => void;
}

export default function App() {
    const t = useTranslation();
    const startupBoot = bootstrapped();
    const [tabs, setTabs] = useState<Tab[]>(() => [createTab()]);
    const [activeId, setActiveId] = useState(() => tabs[0].id);
    /** The tabs a Ctrl- or Shift-click has picked out; a right click acts on all of them. */
    const [selectedTabs, setSelectedTabs] = useState<Set<string>>(() => new Set([tabs[0].id]));
    /** The tab a Shift-click measures its range from. */
    const tabAnchor = useRef<string | null>(tabs[0].id);
    const [groups, setGroups] = useState<TabGroup[]>([]);
    /** Groups the user saved and closed; they wait in the tab's group menu. */
    const [savedGroups, setSavedGroups] = useState<SavedTabGroupState[]>([]);
    /** The tab or group whose context menu is open, if any. */
    const [tabMenu, setTabMenu] = useState<TabMenuTarget | null>(null);
    /** The name prompt for a new or renamed group. */
    const [tabPrompt, setTabPrompt] = useState<TabPrompt | null>(null);
    const [sharePair, setSharePair] = useState<{ requestId: string; deviceName: string; code: string } | null>(null);
    const [splitRatio, setSplitRatio] = useState(() => {
        const saved = readStoredNumber("yafm.split.ratio", 0.5);
        return saved >= 0.2 && saved <= 0.8 ? saved : 0.5;
    });
    /** The panes still sit at the single-view width on the frame the split mounts, then grow. */
    const [splitEntering, setSplitEntering] = useState(false);
    /** The split is on its way out: it stays mounted until the reverse animation has played. */
    const [splitClosing, setSplitClosing] = useState(false);
    /** A divider drag writes the ratio on every pointermove, so the halves must not be eased. */
    const [splitDragging, setSplitDragging] = useState(false);
    /** The timer that ends a closing split, and the tab pair it will remove when it fires. */
    const splitCloseTimer = useRef<number | null>(null);
    const pendingSplitClose = useRef<{hostId: string; paneId: string} | null>(null);
    const [places, setPlaces] = useState<Place[]>(() => startupBoot?.places?.places ?? []);
    const [drives, setDrives] = useState<Drive[]>(() => startupBoot?.drives?.drives ?? []);
    const [appInfo, setAppInfo] = useState<AppInfo | null>(
        () => startupBoot?.info && startupBoot.info.platform !== "web" ? startupBoot.info : null);
    const [update, setUpdate] = useState<UpdateCheck | null>(() => startupBoot?.update ?? null);
    const [settingsFocus, setSettingsFocus] = useState<string | null>(null);
    const corners = useWindowCorners();
    const propertiesRequest = usePropertiesRequest();
    const [conflictPrompt, setConflictPrompt] = useState<ConflictPrompt | null>(null);

    // A copy or move asks this window how to handle an existing name; the dialog's answer goes
    // straight back to the caller that is waiting for it.
    useEffect(() => {
        setConflictHandler((prompt) => setConflictPrompt(prompt));
        return () => setConflictHandler(null);
    }, []);

    // While the conflict dialog is up the copy is waiting for a person, so the status center shows
    // an indeterminate row instead of an operation that looks stuck or finished.
    useEffect(() => {
        if (!conflictPrompt) return;

        let id: string | null = null;
        let alive = true;

        void startWaitingTask(conflictPrompt.move ? "move" : "copy", t("copy_conflicts")).then((value) => {
            if (alive) id = value;
            else void finishWaitingTask(value);
        }, () => undefined);

        return () => {
            alive = false;
            void finishWaitingTask(id);
        };
    }, [conflictPrompt]);
    const [find, setFind] = useState<FindState>(EmptyFind);
    const [findIndex, setFindIndex] = useState(0);
    const [findFocus, setFindFocus] = useState(0);
    const [selectMatchesToken, setSelectMatchesToken] = useState(0);
    /** Entries a transfer just created in the folder on screen; the list selects and reveals them. */
    const [selectRequest, setSelectRequest] = useState<{
        directory: string;
        paths: string[];
        token: number;
    } | null>(null);
    const selectRequestToken = useRef(0);
    const [viewFind, setViewFind] = useState<FindState>(EmptyFind);
    const [viewFindFocus, setViewFindFocus] = useState(0);
    const [viewFindIndex, setViewFindIndex] = useState(0);
    const [viewFindTotal, setViewFindTotal] = useState(0);
    const [archiveEncoding, setArchiveEncoding] = useState(0);
    const archiveEncodingRef = useRef(archiveEncoding);
    archiveEncodingRef.current = archiveEncoding;
    const [recent, setRecent] = useState<RecentEntry[]>(() => startupBoot?.recent?.entries ?? []);
    const [recentLimit, setRecentLimit] = useState(10);
    const [settings, setSettings] = useState<AppSettings | null>(null);
    // The window chrome follows the stored mode; while "system" a change in the OS flips it live.
    const theme = useTheme(normalizeThemeMode(settings?.themeMode));
    /** Normalized favorite paths; the context menu offers Remove for entries already pinned. */
    const favoritePaths = useMemo(
        () => (settings?.favorites ?? []).map((entry) => normalizePath(entry.path)),
        [settings?.favorites]);
    const [historyVersion, setHistoryVersion] = useState(0);
    const [shortcuts, setShortcuts] = useState<ShortcutMap>(() => defaultShortcuts());
    const [settingsVersion, setSettingsVersion] = useState(0);
    const [locationFocus, setLocationFocus] = useState(0);
    const [visibilityVersion, setVisibilityVersion] = useState(0);
    /** The host's current hidden-item switches, kept in step with settings and the view menu. */
    const [visibility, setVisibility] = useState<FileVisibility | null>(null);
    /** Last hidden-item switches seen in settings, so a change made on the settings page refreshes listings. */
    const lastVisibilityKey = useRef<string | null>(null);
    /** Repaints after a one-time forced archive mark is dropped, so previews and menus see the change. */
    const [, setArchiveRevision] = useState(0);
    const [detailsVisible, setDetailsVisible] = useState(true);
    const [detailsWidth, setDetailsWidth] = useState(() => {
        const saved = readStoredNumber("yafm.preview.width", 320);
        return saved >= 220 ? saved : 320;
    });
    const [primaryPreview, setPrimaryPreview] = useState<PreviewInfo | null>(null);
    const [secondaryPreview, setSecondaryPreview] = useState<PreviewInfo | null>(null);

    /** The preview the gallery or the recycle bin reports; the page itself no longer draws one. */
    const [pagePreview, setPagePreview] = useState<{
        kind: "gallery" | "recycle" | null;
        info: PreviewInfo | null;
        note?: string;
    }>({kind: null, info: null});
    const [activePane, setActivePane] = useState<"primary" | "secondary">("primary");
    const [createMenu, setCreateMenu] = useState<{
        x: number;
        y: number;
        directory: string;
        refresh: () => void;
    } | null>(null);
    const [extractMenu, setExtractMenu] = useState<{ x: number; y: number } | null>(null);
    // The options dialog of one extraction, opened where a destination is chosen.
    const [extractDialog, setExtractDialog] = useState<ExtractDialogState | null>(null);
    // Right-clicking Back or Forward lists the folders behind (or ahead of) the one on screen.
    const [historyMenu, setHistoryMenu] = useState<{
        x: number;
        y: number;
        tab: Tab;
        direction: "back" | "forward";
    } | null>(null);
    const [pathMenu, setPathMenu] = useState<{ x: number; y: number; path: string } | null>(null);
    const [pathCompress, setPathCompress] = useState<{ paths: string[]; name: string } | null>(null);
    const [selectionCounts, setSelectionCounts] = useState({primary: 0, secondary: 0});
    const [selectionMenus, setSelectionMenus] = useState<{
        primary: { token: number; x: number; y: number } | null;
        secondary: { token: number; x: number; y: number } | null;
    }>({primary: null, secondary: null});
    const [renameRequest, setRenameRequest] = useState<{
        directory: string;
        path: string;
        token: number;
    } | null>(null);
    const [tasks, setTasks] = useState<TaskInfo[]>([]);
    /** The rows an operation is changing right now, so they are marked and cannot be used. */
    const [busyPaths, setBusyPaths] = useState<BusyPaths>({});
    const [activityOpen, setActivityOpen] = useState(false);
    /** The title bar dropdown the keyboard last asked for; one is open at a time. */
    const [titlePanel, setTitlePanel] = useState<TitleBarPanel | null>(null);
    /** The sidebar, so a shortcut can hand it the keyboard and the arrow keys take over. */
    const sidebarRef = useRef<HTMLElement | null>(null);
    /** Where the gallery and the recycle bin put their own actions. */
    const [pageActions, setPageActions] = useState<HTMLSpanElement | null>(null);
    /**
     * The footer line a page reported, kept with the tab and the page that reported it: a page
     * that reports nothing, like the settings, must not inherit the line of the page shown before.
     */
    const [pageStatus, setPageStatus] = useState<{
        tabId: string;
        kind: TabKind;
        text: string;
    } | null>(null);
    const tasksRef = useRef<TaskInfo[]>([]);
    /** The tabs closed in this session, newest last, for Ctrl+Shift+T. */
    const closedTabs = useRef<string[]>([]);
    // The same list as state, so the title bar's "recently closed" button can show it.
    const [closedTabList, setClosedTabList] = useState<string[]>([]);
    const [clipboardItems, setClipboardItems] = useState<TrayItem[]>([]);
    const [clipboardMove, setClipboardMove] = useState(false);

    /** The recycle bin is one page, so its columns and its strip are its own settings. */
    const [recycleColumns, setRecycleColumns] = useState<string[]>(readRecycleColumns);
    const [recyclePreview, setRecyclePreview] = useState<boolean>(readRecyclePreview);
    const [recycleMode, setRecycleMode] = useState<RecycleViewMode>(readRecycleMode);
    const [recycleGridSize, setRecycleGridSize] = useState<number>(readRecycleGridSize);
    const [recycleIconSize, setRecycleIconSize] = useState<number>(readRecycleIconSize);

    const changeRecycleColumns = useCallback((columns: string[]) => {
        setRecycleColumns(columns);
        writeRecycleColumns(columns);
    }, []);

    const changeRecyclePreview = useCallback((value: boolean) => {
        setRecyclePreview(value);
        writeRecyclePreview(value);
    }, []);

    /** The bin draws its rows and its grid at its own sizes, kept with the rest of its view. */
    const changeRecycleView = useCallback((change: Partial<DirectoryView>) => {
        if (change.mode) {
            setRecycleMode(change.mode);
            writeRecycleMode(change.mode);
        }

        if (change.gridSize !== undefined) {
            setRecycleGridSize(change.gridSize);
            writeRecycleGridSize(change.gridSize);
        }

        if (change.iconSize !== undefined) {
            setRecycleIconSize(change.iconSize);
            writeRecycleIconSize(change.iconSize);
        }
    }, []);

    // Rows that were cut carry a badge, the way the link and archive hints sit beside a name.
    const cutPaths = useMemo(
        () => clipboardMove ? new Set(clipboardItems.map((entry) => entry.path)) : new Set<string>(),
        [clipboardItems, clipboardMove],
    );
    const [trayVisible, setTrayVisible] = useState(false);
    const [trayItems, setTrayItems] = useState<TrayItem[]>([]);
    const [protectedDelete, setProtectedDelete] = useState<{
        id: number;
        prompt: ProtectedPrompt;
        resolve: (allowed: boolean) => void;
    } | null>(null);
    const protectedDeleteId = useRef(0);

    /** Opens the floating tray window, which owns its own native frame and remembers its place. */
    const showTray = useCallback(() => {
        setTrayVisible(true);
    }, []);

    const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
    const kind = kindOf(active);
    const location = locationOf(active);

    // The tray is its own native window; mirror what it shows and whether it should be visible.
    useEffect(() => {
        if (!Native.available)
            return;

        void syncTrayWindow(trayVisible, {
            items: trayItems,
            clipboardItems,
            clipboardMove,
            currentDirectory: kind === "files" ? location : "",
        }).catch(() => undefined);
    }, [trayVisible, trayItems, clipboardItems, clipboardMove, kind, location]);
    // The host owns whether the floating tray is actually on screen. Reconciling shortly after
    // the main window gains focus recovers the button state if a close notification was missed,
    // while giving a click that just opened the tray time to send its own sync first.
    useEffect(() => {
        if (!Native.available)
            return;

        let timer = 0;
        const reconcile = () => {
            window.clearTimeout(timer);
            timer = window.setTimeout(() => {
                void (async () => {
                    await traySyncIdle();
                    const visible = await getTrayVisible();
                    if (visible !== null)
                        setTrayVisible(visible);
                })();
            }, 300);
        };

        window.addEventListener("focus", reconcile);
        return () => {
            window.removeEventListener("focus", reconcile);
            window.clearTimeout(timer);
        };
    }, []);

    const activeFolder = folderOf(active);
    const activeParent = kind === "files" ? active.listing?.parent ?? parentLocation(activeFolder) : null;
    const secondary = active.splitWith
        ? tabs.find((tab) => tab.id === active.splitWith)
        : undefined;
    const splitActive = kind === "files" && secondary !== undefined;
    /** While the panes are entering or leaving they are laid out as one, so the ratio can grow. */
    const splitAnimating = splitEntering || splitClosing;
    const secondaryFolder = secondary ? folderOf(secondary) : "";
    const secondaryParent = secondary ? secondary.listing?.parent ?? parentLocation(secondaryFolder) : null;

    /** The pane the window-level actions target: while split, the one that was clicked last. */
    const focusedTab = splitActive && secondary && activePane === "secondary" ? secondary : active;

    // The directory's own mode/size/sort sit on top of the window-wide defaults; columns are global.
    const viewDefaults = settings?.defaultView ?? defaultViewSettings();
    const view: ResolvedView = resolveView(focusedTab, viewDefaults);
    // The reads below use the latest defaults but must keep a stable identity: a callback that
    // changes when settings arrive makes the mount effect reload settings in a loop, and a slow
    // reply from that loop can then overwrite a setting the user just toggled.
    const viewDefaultsRef = useRef(viewDefaults);
    viewDefaultsRef.current = viewDefaults;

    useEffect(() => {
        applyTheme(settings?.accentColor, settings?.secondaryColor, theme);
    }, [settings?.accentColor, settings?.secondaryColor, theme]);

    // Font choices live on the root element, so every component picks them up through its role.
    useEffect(() => {
        applyFonts(settings?.fonts);
    }, [settings?.fonts]);

    // Turning automatic decryption off also drops the passwords this session was reusing, so the
    // next archive open asks for a password instead of silently bypassing the setting.
    useEffect(() => {
        if (settings && !(settings.archivePasswordAutoDecrypt ?? configDefaults().archivePasswordAutoDecrypt))
            clearArchivePasswordSession();
    }, [settings?.archivePasswordAutoDecrypt]);

    // Dates are formatted by a tiny shared module, so it has to follow the settings before render.
    useEffect(() => {
        applyTimeFormat(settings?.timeFormat, settings?.timeFormatPattern);
        applyRelativeTime(settings?.relativeTime, settings?.relativeTimeWindowMinutes);
    }, [settings?.timeFormat, settings?.timeFormatPattern, settings?.relativeTime,
        settings?.relativeTimeWindowMinutes]);

    // A wallpaper turns the opaque window surfaces transparent; the layer sits behind all of them.
    useEffect(() => {
        document.documentElement.classList.toggle("has-wallpaper", Boolean(settings?.backgroundSource));
        return () => document.documentElement.classList.remove("has-wallpaper");
    }, [settings?.backgroundSource]);

    // Deletes that touch a protected path ask here; the backend holds the operation meanwhile.
    useEffect(() => {
        setProtectedAsker((prompt) => new Promise<boolean>((resolve) => {
            setProtectedDelete({id: ++protectedDeleteId.current, prompt, resolve});
        }));

        return () => setProtectedAsker(null);
    }, []);

    // Choosing a tab in the title bar puts the focus back on the left pane.
    useEffect(() => {
        setActivePane("primary");
    }, [activeId]);

    // A search belongs to the page it was opened on.
    useEffect(() => {
        setViewFind(EmptyFind);
        setViewFindIndex(0);
        setViewFindTotal(0);
    }, [kind]);

    // A new query starts at the first match; a shrinking result list keeps the index in range.
    useEffect(() => {
        setViewFindIndex(0);
    }, [viewFind.query, viewFind.matchCase, viewFind.regex]);

    useEffect(() => {
        setViewFindIndex((index) => viewFindTotal === 0 ? 0 : Math.min(index, viewFindTotal - 1));
    }, [viewFindTotal]);
    // Hard-link counts open a handle per file, so they are only read while the column is visible.
    const includeLinks = view.columns.includes("linkCount");
    const includeLinksRef = useRef(includeLinks);
    includeLinksRef.current = includeLinks;

    /**
     * Every folder that lives in a Quick access panel, with the name and icon that panel shows.
     * The path bar folds the path into the same entry, whether the panel is the factory one or a
     * hand-made one — and a folder that is no longer in any panel stops being folded.
     */
    const quickPlaces = useMemo(() => {
        const entries: Record<string, Place> = {};
        const panels = buildPanels(settings, "", appInfo?.platform);
        const overrides: Record<string, string> = {};

        for (const [path, name] of Object.entries(settings?.placeNames ?? {}))
            overrides[normalizePath(path)] = name;

        // The sidebar's Quick access list is global; the other quick panels add their own folders.
        for (const place of places)
            entries[normalizePath(place.path)] = place;

        for (const panel of panels) {
            if (panel.kind !== "quick" || panel.id === "quick") continue;

            for (const path of panel.places ?? []) {
                const key = normalizePath(path);
                const known = places.find((place) => normalizePath(place.path) === key);

                entries[key] = {
                    name: overrides[key] ?? known?.name ?? (baseName(path) || path),
                    path,
                    kind: "folder",
                    icon: known?.icon ?? settings?.placeIcons?.[path] ?? null,
                };
            }
        }

        return entries;
    }, [places, settings, appInfo?.platform]);

    /** The names of the folders other devices share, so a share tab shows one instead of its id. */
    const shareNames = useShareNames();
    /** The saved SSH connections, so an SSH tab shows the connection's name instead of its id. */
    const sshNames = useSshNames();

    /** Quick access only lends its names and icons while the file types use the app's own glyphs. */
    const quickAccess: QuickAccess = useMemo(() => ({
        places: quickPlaces,
        useIcons: settings?.systemIcons === false,
    }), [quickPlaces, settings?.systemIcons]);

    /** The preview panel under the list is a window-wide setting. */
    const showImages = settings?.defaultView?.showImages ?? defaultViewSettings().showImages;
    const imageStripHeight = settings?.defaultView?.imageStripHeight ?? defaultViewSettings().imageStripHeight;
    const showListCategories = settings?.defaultView?.showListCategories ?? defaultViewSettings().showListCategories;
    const showGridCategories = settings?.defaultView?.showGridCategories ?? defaultViewSettings().showGridCategories;
    const listPreviews = settings?.defaultView?.listPreviews ?? defaultViewSettings().listPreviews ?? true;

    const viewIcon = kind === "home" ? <OverviewIcon size={13}/>
        : kind === "settings" ? <GearIcon size={13}/>
            : kind === "recycle" ? <TrashIcon size={13}/>
                : kind === "gallery" ? <ImageIcon size={13}/>
                    : kind === "history" ? <ClockIcon size={13}/>
                        : undefined;

    // ---- search ----

    const searching = find.open && find.query.length > 0;

    // Typing filters every entry of the folder twice (here and in the list); the deferred value
    // keeps the caret and the bar immediate while the matching follows a frame behind.
    const deferredFind = useDeferredValue(find);

    const findListing = focusedTab.listing;
    const [findWorkerFailed, setFindWorkerFailed] = useState(false);
    const [findWorkerReply, setFindWorkerReply] = useState<FindWorkerReply | null>(null);
    const findWorkerClient = useRef<ListingWorkerClient | null>(null);
    const findWorkerRequest = useRef(0);
    const findWorkerRequestSpec = useRef("");
    const findWorkerSent = useRef<{ generation: number; length: number } | null>(null);
    const findWorkerGeneration = useRef(0);
    const findLabelCache = useRef<{
        shape: unknown[];
        entries: FileEntry[];
        labels: string[];
        generation: number;
    } | null>(null);
    const findHitsCache = useRef<{ entries: FileEntry[]; generation: number; hits: string[] } | null>(null);
    const findWorkerEligible = searching && (findListing?.entries.length ?? 0) > ListingWorkerThreshold
        && !findWorkerFailed && listingWorkerSupported();

    // The labels-only snapshot for the window's quick search; appended pages extend it in place.
    const findSnapshot = useMemo(() => {
        if (!findWorkerEligible || !findListing) return null;

        const shape: unknown[] = [findListing.path, findListing.signature, quickAccess];
        const cached = findLabelCache.current;
        const sameShape = cached !== null && shape.length === cached.shape.length
            && shape.every((value, index) => value === cached.shape[index]);
        const appended = cached !== null && sameShape
            && cached.entries.length <= findListing.entries.length
            && (cached.entries.length === 0
                || (cached.entries[0] === findListing.entries[0]
                    && cached.entries[cached.entries.length - 1] === findListing.entries[cached.entries.length - 1]));

        if (cached && appended) {
            if (findListing.entries.length > cached.entries.length)
                appendListingLabels(cached.labels, findListing.entries, cached.entries.length,
                    findListing.entries.length, quickAccess);

            cached.entries = findListing.entries;
            return {labels: cached.labels, generation: cached.generation, count: findListing.entries.length};
        }

        const labels = buildListingLabels(findListing.entries, quickAccess);
        const generation = ++findWorkerGeneration.current;
        findLabelCache.current = {shape, entries: findListing.entries, labels, generation};
        return {labels, generation, count: findListing.entries.length};
    }, [findWorkerEligible, findListing?.entries, findListing?.path, findListing?.signature, quickAccess]);

    const findSpec = useMemo<ListingQuerySpec>(() => ({
        searching: true,
        query: {
            query: deferredFind.query,
            matchCase: deferredFind.matchCase,
            regex: deferredFind.regex,
        },
        mode: "dim",
        sort: "name",
        descending: false,
        ordered: false,
        matchOnly: true,
    }), [deferredFind.query, deferredFind.matchCase, deferredFind.regex]);
    const findSpecKey = useMemo(() => listingQueryKey(findSpec), [findSpec]);
    const findSnapshotRef = useRef(findSnapshot);
    findSnapshotRef.current = findSnapshot;

    useEffect(() => {
        if (!findWorkerEligible || findWorkerClient.current) return;

        const client = createListingWorkerClient((reply) => {
            if (reply.generation !== findSnapshotRef.current?.generation
                || reply.request !== findWorkerRequest.current)
                return;

            setFindWorkerReply({
                generation: reply.generation,
                request: reply.request,
                specKey: findWorkerRequestSpec.current,
                matched: reply.matched,
            });
        }, () => setFindWorkerFailed(true));

        if (!client) {
            setFindWorkerFailed(true);
            return;
        }

        findWorkerClient.current = client;
        findWorkerSent.current = null;
        setFindWorkerReply(null);
    }, [findWorkerEligible]);

    useEffect(() => {
        const client = findWorkerClient.current;
        if (!findWorkerEligible || !client || !findSnapshot) return;

        const sent = findWorkerSent.current;

        if (!sent || sent.generation !== findSnapshot.generation) {
            client.snapshot(findSnapshot.generation, {labels: findSnapshot.labels});
            findWorkerSent.current = {generation: findSnapshot.generation, length: findSnapshot.count};
            return;
        }

        if (sent.length < findSnapshot.count) {
            client.append(findSnapshot.generation, {
                labels: findSnapshot.labels.slice(sent.length, findSnapshot.count),
            });
            findWorkerSent.current = {generation: findSnapshot.generation, length: findSnapshot.count};
        } else if (sent.length > findSnapshot.count) {
            client.snapshot(findSnapshot.generation, {labels: findSnapshot.labels});
            findWorkerSent.current = {generation: findSnapshot.generation, length: findSnapshot.count};
        }
    }, [findWorkerEligible, findSnapshot?.generation, findSnapshot?.count]);

    useEffect(() => {
        const client = findWorkerClient.current;
        if (!findWorkerEligible || !client || !findSnapshot) return;

        const request = ++findWorkerRequest.current;
        findWorkerRequestSpec.current = findSpecKey;
        client.query(findSnapshot.generation, request, findSpec);
    }, [findWorkerEligible, findSnapshot?.generation, findSnapshot?.count, findSpec, findSpecKey]);

    useEffect(() => () => {
        findWorkerClient.current?.dispose();
        findWorkerClient.current = null;
        findWorkerSent.current = null;
    }, []);

    useEffect(() => {
        if (!searching) findHitsCache.current = null;
    }, [searching]);

    /** The entries the current query matches, in list order; the find bar walks this. */
    const findHits = useMemo(() => {
        if (!searching || !findListing) return [];

        const entries = findListing.entries;

        if (findWorkerEligible) {
            const current = findSnapshot;
            const reply = findWorkerReply;

            if (current && reply && reply.generation === current.generation
                && reply.specKey === findSpecKey && reply.matched.length === entries.length) {
                const hits: string[] = [];

                for (let index = 0; index < entries.length; index++)
                    if (reply.matched[index] === 1) hits.push(entries[index].fullPath);

                findHitsCache.current = {entries, generation: current.generation, hits};
                return hits;
            }

            const cached = findHitsCache.current;
            const reusable = cached !== null && findSnapshot !== null
                && cached.generation === findSnapshot.generation
                && cached.entries.length <= entries.length
                && (cached.entries === entries
                    || cached.entries.length === 0
                    || (cached.entries[0] === entries[0]
                        && cached.entries[cached.entries.length - 1] === entries[cached.entries.length - 1]));

            return reusable && cached ? cached.hits : [];
        }

        const query = {query: deferredFind.query, matchCase: deferredFind.matchCase, regex: deferredFind.regex};
        const hits: string[] = [];

        for (const entry of entries)
            if (matchesListingLabel(listingLabel(entry, quickAccess), query)) hits.push(entry.fullPath);

        return hits;
    }, [
        searching, deferredFind, findListing, quickAccess, findWorkerEligible, findSnapshot,
        findSpecKey, findWorkerReply,
    ]);

    // A new query starts again at the first hit; stepping through them leaves the query alone.
    useEffect(() => {
        setFindIndex(0);
    }, [find.query, find.matchCase, find.regex, focusedTab.listing?.path]);

    const findCurrent = findHits.length === 0 ? -1 : Math.min(findIndex, findHits.length - 1);

    // A tab that becomes active on its own (a new tab, a restore, the neighbour of a closed one) is
    // the selection; a Ctrl-click that picks extra tabs without changing the page is left alone.
    useEffect(() => {
        setSelectedTabs((current) => current.has(activeId) ? current : new Set([activeId]));
    }, [activeId]);

    // A tab's page is unmounted when another tab is shown, so the view forgets where it was
    // scrolled. The scrollers are recorded as they move and put back when the tab returns.
    const mainRef = useRef<HTMLElement | null>(null);
    const statusDock = useStatusDock(mainRef);
    const scrollLocation = locationOf(focusedTab);
    const scrollKey = tabScrollKey(focusedTab.id, scrollLocation);
    const scrollTab = useRef({key: scrollKey, ready: !focusedTab.loading});
    scrollTab.current = {key: scrollKey, ready: !focusedTab.loading};

    useEffect(() => {
        const root = mainRef.current;
        if (!root) return;

        // While a folder is loading the page still holds the previous rows for a moment; those
        // offsets belong to the folder that left, not to the one being opened, so ignore them.
        const onScroll = (event: Event) => {
            if (scrollTab.current.ready)
                rememberScrolled(root, event.target, scrollTab.current.key);
        };

        root.addEventListener("scroll", onScroll, true);

        return () => root.removeEventListener("scroll", onScroll, true);
    }, []);

    // A tab that navigated somewhere else starts at the top next time, like a new page; positions
    // are only kept while the tab still shows what was scrolled.
    const seenScroll = useRef<{tab: string; key: string} | null>(null);

    useEffect(() => {
        const before = seenScroll.current;
        seenScroll.current = {tab: focusedTab.id, key: scrollKey};

        if (before && before.tab === focusedTab.id && before.key !== scrollKey)
            forgetScroll(before.key);
    }, [focusedTab.id, scrollKey]);

    useEffect(() => {
        const root = mainRef.current;
        if (!root) return;

        return restoreScroll(root, scrollKey);
    }, [scrollKey]);

    const resetFind = useCallback(() => {
        setFind((current) => ({...current, open: false, query: ""}));
        setFindIndex(0);
    }, []);

    const openFind = useCallback(() => {
        setFind((current) => ({...current, open: true}));
        setFindFocus((token) => token + 1);
    }, []);

    const openViewFind = useCallback(() => {
        setViewFind((current) => ({...current, open: true}));
        setViewFindFocus((token) => token + 1);
    }, []);

    const closeViewFind = useCallback(() => {
        setViewFind(EmptyFind);
        setViewFindIndex(0);
        setViewFindTotal(0);
    }, []);

    const stepViewFind = useCallback((delta: number) => {
        setViewFindIndex((index) => viewFindTotal === 0
            ? 0
            : (Math.min(index, viewFindTotal - 1) + delta + viewFindTotal) % viewFindTotal);
    }, [viewFindTotal]);

    /** Typing in a folder opens the search with what was typed, the way a file manager jumps to a name. */
    const startFind = useCallback((text: string) => {
        setFind((current) => ({
            ...current,
            open: true,
            query: current.open ? current.query + text : text,
        }));
        setFindFocus((token) => token + 1);
    }, []);

    const stepFind = useCallback((delta: number) => {
        setFindIndex((index) => {
            if (findHits.length === 0) return 0;

            return (Math.min(index, findHits.length - 1) + delta + findHits.length) % findHits.length;
        });
    }, [findHits.length]);

    // Handlers that outlive a render (the native event subscription) read the latest state here.
    const stateRef = useRef({tabs, activeId, activePane});
    stateRef.current = {tabs, activeId, activePane};

    const settingsRef = useRef(settings);
    settingsRef.current = settings;

    // The tabs from the last launch are restored once; a path from the host waits until then so it
    // can be added after them instead of replacing them.
    const restored = useRef(false);
    const pendingStartup = useRef<string[]>([]);
    const initialHomeHandled = useRef(false);

    const patch = useCallback((id: string, update: (tab: Tab) => Partial<Tab>) => {
        setTabs((current) => current.map((tab) => tab.id === id ? {...tab, ...update(tab)} : tab));
    }, []);

    // One token per tab, so a slow folder can never paint over the newer one the user just opened.
    const loads = useRef(new Map<string, number>());

    /**
     * The tabs whose rows were put back in place locally, so an appended page has to be folded into
     * that order instead of simply following it. Cleared whenever the tab opens another folder.
     */
    const resorted = useRef(new Set<string>());

    const beginLoad = useCallback((id: string): (() => boolean) => {
        const token = (loads.current.get(id) ?? 0) + 1;
        loads.current.set(id, token);
        resorted.current.delete(id);
        return () => loads.current.get(id) === token;
    }, []);

    // The last measured sizes and counts, by folder, so a listing patched after the measurement
    // event still gets its numbers instead of showing dashes until the folder is entered again.
    const measuredSizes = useRef(new Map<string, Record<string, number>>());
    const measuredCounts = useRef(new Map<string, Record<string, number>>());
    const pendingEncryption = useRef(new Map<string, Record<string, boolean>>());

    /**
     * Marks the entries whose encryption answer arrived before this listing did. An answer for a
     * folder that is not in state yet waits here, so the lock cannot be lost to timing.
     */
    const encryptEntries = useCallback((path: string, entries: DirectoryListing["entries"]) => {
        const encrypted = pendingEncryption.current.get(path);
        if (!encrypted)
            return entries;

        let changed = false;
        const next = entries.map((entry) => {
            if (entry.isEncrypted == null && encrypted[entry.name] === true) {
                changed = true;
                return {...entry, isEncrypted: true};
            }

            return entry;
        });

        return changed ? next : entries;
    }, []);

    const withMeasurements = useCallback((listing: DirectoryListing): DirectoryListing => {
        const sizes = measuredSizes.current.get(listing.path);
        const counts = measuredCounts.current.get(listing.path);
        const entries = encryptEntries(listing.path, listing.entries);

        if (!sizes && !counts)
            return entries === listing.entries ? listing : {...listing, entries};

        return {
            ...listing,
            entries,
            folderSizes: {...listing.folderSizes, ...sizes},
            counts: {...listing.counts, ...counts},
        };
    }, [encryptEntries]);

    /**
     * Tells the index which folder the window is showing. It is sent before the folder is listed,
     * so its index is read first and its own listing is written only once the user moves on.
     */
    const reportFocus = useCallback((id: string, path?: string) => {
        if (!Native.available || !path || isShareLocation(path) || isSshLocation(path)
            || id !== focusedTabIdOf(stateRef.current)) return;

        Native.send({type: "fs.focus", payload: {path}});
    }, []);

    /**
     * Records one real folder navigation. A refresh of the folder already on screen is not a new
     * visit, and the host announces the change so the recent and frequent panels follow it.
     */
    const rememberVisit = useCallback((folder: string) => {
        if (!folder || isShareLocation(folder) || isSshLocation(folder)) return;

        void recordVisit(folder).catch(() => undefined);
    }, []);

    /**
     * Paints the listing saved the last time the folder was opened, so the window never waits on the
     * disk to show something. The live listing takes over right after.
     */
    const showCached = useCallback(async (id: string, path: string | undefined, current: () => boolean) => {
        if (path && (isShareLocation(path) || isSshLocation(path) || isArchiveLocation(path))) return;

        try {
            const cached = await listDirectoryCached(path, includeLinksRef.current);
            const listing = cached.listing;

            if (!current() || !listing || !listingAnswers(listing, path)) return;

            // The live listing may have arrived while the cache was being read; never paint over it.
            patch(id, (tab) => {
                if (!tab.loading) return {};

                // The tab moved without starting a new load (or is on a built-in page): the saved
                // listing belongs somewhere else and must not paint over what that page shows.
                const at = tab.history[tab.index];
                if (path && at !== undefined && !viewKind(at) && !samePath(at, path)) return {};

                return {
                    // The saved rows are the whole folder, so they are their own total, and paging
                    // stops until the live listing brings its own count.
                    listing: withMeasurements({...listing, total: listing.entries.length, signature: 0}),
                    view: listing.view ?? null
                };
            });
        } catch {
            // The cache is best effort; the live listing is still on its way.
        }
    }, [patch, withMeasurements]);

    /** The reads that are still running in each tab, so a change can be painted after them. */
    const reads = useRef(new Map<string, Promise<void>>());

    /** Opens a folder in a tab, recording it in that tab's history. */
    const readTab = useCallback(async (id: string, path?: string, keepFresh = false,
                                         remember?: {archive: string; password: string}) => {
        const trace = perfBeginFolderOpen(path ?? "");
        const current = beginLoad(id);

        resetFind();

        // The index hears about the folder before it is listed, so the folder being opened is
        // already the first priority by the time its index is read.
        reportFocus(id, path);

        // A refresh already has the same folder on screen, so the saved listing could only be older.
        const paintCache = !keepFresh || !stateRef.current.tabs.find((tab) => tab.id === id)?.listing;

        // A navigation clears the folder that was on screen so it cannot linger over the new one;
        // the saved listing fills the gap immediately. Its history entry is written now, not after
        // the disk answers, so Back/Up stay usable while a slow folder is still loading.
        const navigating = !keepFresh && path !== undefined;

        patch(id, (tab) => {
            if (!navigating)
                return {
                    listing: keepFresh ? tab.listing : null,
                    loading: true,
                    error: null,
                    fresh: keepFresh && tab.fresh,
                };

            const current = tab.history[tab.index];
            const stays = current !== undefined && samePath(current, path);
            const history = stays
                ? tab.history
                : [...tab.history.slice(0, tab.index + 1), path];

            return {
                listing: null,
                loading: true,
                error: null,
                fresh: false,
                history,
                index: stays ? tab.index : tab.index + 1,
            };
        });

        try {
            // The cached read and the disk walk are independent; starting both at once means the
            // live listing no longer waits for the cache to be read and serialized.
            if (paintCache)
                void showCached(id, path, current);

            const listing = path && isShareLocation(path)
                // A share or SSH folder is polled, so it is asked with the signature of the listing
                // on screen: a folder that has not changed is answered without its rows.
                ? await listSharedDirectory(path, keepFresh
                    ? stateRef.current.tabs.find((tab) => tab.id === id)?.listing?.signature ?? 0
                    : 0)
                : path && isSshLocation(path)
                    ? await listSshDirectory(path, keepFresh
                        ? stateRef.current.tabs.find((tab) => tab.id === id)?.listing?.signature ?? 0
                        : 0)
                    : await listDirectory(path, true, includeLinksRef.current, archiveEncodingRef.current,
                        path ? remember?.password ?? archivePasswordFor(path) : undefined, id, keepFresh, trace);
            if (!current()) return;

            // Only a listing that had to decrypt the archive's own index proves the password:
            // member-encrypted ZIP and plaintext-header 7z list successfully with any password.
            if (remember && listingProvesArchivePassword(listing))
                void rememberArchivePassword(remember.archive, remember.password).catch(() => undefined);

            // The share still holds what the tab already shows.
            if (listing.unchanged) {
                patch(id, () => ({loading: false}));
                if (!keepFresh)
                    rememberVisit(listing.path);
                return;
            }

            perfMarkFolderMeta(trace, listing.path, listing.total);
            perfMarkFolderPage(trace, listing.path, listing.entries.length, listing.total);

            // A stale shared promise or cache read answered for another folder; leave the tab on
            // the folder it asked for instead of painting those rows under the new pathbar.
            if (!listingAnswers(listing, path))
                throw new Error("The listing answered for another folder.");

            patch(id, (tab) => ({
                // A refresh keeps the pages the user already fetched; only a new folder starts over.
                listing: withMeasurements(keepFresh && tab.listing
                    ? mergeListing(tab.listing, listing, resolveView(tab, viewDefaultsRef.current))
                    : listing),
                view: listing.view ?? null,
                loading: false,
                error: null,
                fresh: false,
                history: navigating
                    ? tab.history.map((entry, index) => index === tab.index ? listing.path : entry)
                    : tab.history,
                index: tab.index,
            }));

            // A refresh shows the same folder again; only a real navigation counts as a visit.
            if (!keepFresh)
                rememberVisit(listing.path);
        } catch (cause) {
            if (!current()) return;

            // A missing or unreadable folder still gets a listing so the columns, the address bar
            // and Up keep working. The body shows the error where an empty folder would show its
            // "empty" note, instead of dropping the whole file view.
            const tabBefore = stateRef.current.tabs.find((item) => item.id === id);
            const requested = path && path.length > 0 ? path : tabBefore ? folderOf(tabBefore) : "";
            const parent = parentLocation(requested);
            const failure = errorText(cause);

            if (requested && !isShareLocation(requested) && !isSshLocation(requested)
                && archiveNeedsPassword(archiveErrorStatus(cause))) {
                const archive = archiveFile(requested);
                const status = archiveErrorStatus(cause);
                const stored = getArchivePassword(archive);
                if (stored) clearArchivePassword(archive);
                const typed = await requestArchivePassword(archive,
                    !!stored || archiveHasWrongPassword(status) || !!remember);

                // The prompt may have been open while the tab moved somewhere else.
                if (!current()) return;

                if (typed) {
                    void load(id, path, keepFresh, {archive, password: typed});
                    return;
                }
            }

            patch(id, (tab) => ({
                listing: {
                    path: requested,
                    parent,
                    total: 0,
                    signature: 0,
                    entries: [],
                    folderSizes: {},
                    view: null,
                    tags: {},
                    tagColors: {},
                    allTags: [],
                    counts: {},
                },
                loading: false,
                error: failure,
                // The navigation entry was written when the load began; on failure it is replaced
                // in place instead of appended again, so Back still returns to the folder before it.
                history: keepFresh
                    ? tab.history
                    : tab.history.map((entry, index) => index === tab.index
                        ? requested || entry
                        : entry),
                index: tab.index,
            }));
        }
    }, [beginLoad, patch, rememberVisit, reportFocus, resetFind, showCached, withMeasurements]);

    /**
     * The same read, kept per tab. A change that arrives while a folder is still being read has to
     * be painted after that read, or the read's older answer would land on top of it.
     */
    const load = useCallback((id: string, path?: string, keepFresh = false,
                              remember?: {archive: string; password: string}): Promise<void> => {
        const read: Promise<void> = readTab(id, path, keepFresh, remember).finally(() => {
            if (reads.current.get(id) === read)
                reads.current.delete(id);
        });

        reads.current.set(id, read);
        return read;
    }, [readTab]);

    /** The pages being fetched right now, so a scroll that fires every frame asks once. */
    const loadingMore = useRef(new Set<string>());

    /** The bulk loads running right now, keyed by the tab, load token, folder and order. */
    const loadingAll = useRef(new Set<string>());

    /** Appended bulk pages waiting for their transition to commit (or be rejected on commit). */
    const pendingAppends = useRef(new Map<number, PendingAppend>());
    const appendSequence = useRef(0);
    useEffect(() => {
        if (pendingAppends.current.size === 0)
            return;

        for (const [key, pending] of [...pendingAppends.current]) {
            const live = tabs.find((tab) => tab.id === pending.id)?.listing;

            if ((loads.current.get(pending.id) ?? 0) !== pending.token || !live
                || !samePath(live.path, pending.path)
                || live.signature !== pending.signature
                || (live.view?.sort ?? "name") !== pending.sort
                || (live.view?.sortDescending ?? false) !== pending.descending) {
                pendingAppends.current.delete(key);
                pending.settle(false);
                continue;
            }

            const targetLength = pending.offset + pending.count;

            if (live.entries.length === targetLength && live.entries[targetLength - 1] === pending.lastEntry) {
                pendingAppends.current.delete(key);
                pending.settle(true);
            } else if (live.entries.length !== pending.offset) {
                pendingAppends.current.delete(key);
                pending.settle(false);
            }
        }
    }, [tabs]);

    /** The key one page or bulk read belongs to: a newer load, folder, sort or order is another. */
    const pageScopeKey = (id: string, token: number, path: string, sort: string, descending: boolean) =>
        `${id}\u0000${token}\u0000${normalizePath(path)}\u0000${sort}\u0000${descending ? 1 : 0}`;

    /** Puts a list back in the order the host would have, after a row was repainted in place. */
    const resortEntries = useCallback((id: string, entries: FileEntry[], view: ResolvedView) => {
        if (!resorted.current.has(id))
            return entries;

        return sortEntries(entries, view);
    }, []);

    /** Appends the next page of the folder a tab is showing. */
    const loadMore = useCallback(async (id: string) => {
        const tab = stateRef.current.tabs.find((item) => item.id === id);
        const listing = tab?.listing;

        if (!tab || kindOf(tab) !== "files" || !listing) return;

        const from = listing.entries.length;
        if (from <= 0 || from >= (listing.total ?? 0)) return;

        const token = loads.current.get(id) ?? 0;
        const sort = listing.view?.sort ?? "name";
        const descending = listing.view?.sortDescending ?? false;
        const scope = pageScopeKey(id, token, listing.path, sort, descending);

        if (loadingAll.current.has(scope)) return;

        const key = `${scope}\u0000${from}`;
        if (!loadingMore.current.add(key)) return;

        try {
            const page = await listPage(listing.path, from, sort, descending);

            startTransition(() => {
                patch(id, (current) => {
                    const live = current.listing;

                    // The folder, its sort or its pages may have changed while this one was in flight.
                    if ((loads.current.get(id) ?? 0) !== token || !live
                        || !samePath(live.path, listing.path) || live.entries.length !== from
                        || live.signature !== listing.signature
                        || (live.view?.sort ?? "name") !== sort
                        || (live.view?.sortDescending ?? false) !== descending
                        || (live.total ?? 0) !== (listing.total ?? 0))
                        return {};

                    const entries = [...live.entries, ...encryptEntries(live.path, page.entries)];
                    const total = page.total;
                    const ordered = resortEntries(id, entries, resolveView(tab, viewDefaults));

                    if (total > 0 && ordered.length >= total)
                        resorted.current.delete(id);

                    return {listing: {...live, entries: ordered, total}};
                });
            });
        } catch {
            // A page that fails leaves what is already on screen alone; the next scroll retries.
        } finally {
            loadingMore.current.delete(key);
        }
    }, [encryptEntries, patch, resortEntries, viewDefaults]);

    /**
     * Fetches every remaining page of a folder. A search and a select-all are about the folder, not
     * about the pages that happen to be scrolled into view, and only some of it is loaded.
     */
    const loadAll = useCallback(async (id: string) => {
        const tab = stateRef.current.tabs.find((item) => item.id === id);
        const listing = tab?.listing;

        if (!tab || kindOf(tab) !== "files" || !listing) return;
        if (listing.entries.length >= (listing.total ?? 0)) return;

        const token = loads.current.get(id) ?? 0;
        const sort = listing.view?.sort ?? "name";
        const descending = listing.view?.sortDescending ?? false;
        const scope = pageScopeKey(id, token, listing.path, sort, descending);

        if (!loadingAll.current.add(scope)) return;

        try {
            let from = listing.entries.length;
            let total = listing.total ?? 0;
            let appended = 0;

            while (from < total) {
                // The user may have gone back, opened another folder or changed the sort while
                // the previous page was on its way; stop paying for a folder nobody shows.
                if ((loads.current.get(id) ?? 0) !== token) return;

                const latest = stateRef.current.tabs.find((item) => item.id === id)?.listing;

                if (!latest || !samePath(latest.path, listing.path)
                    || latest.signature !== listing.signature
                    || (latest.view?.sort ?? "name") !== sort
                    || (latest.view?.sortDescending ?? false) !== descending)
                    return;

                const page = await listPage(listing.path, from, sort, descending, undefined,
                    Math.min(BulkPageSize, Math.max(total - from, 1)));

                if ((loads.current.get(id) ?? 0) !== token) return;
                if (page.entries.length === 0) break;

                const entries = encryptEntries(listing.path, page.entries);
                const offset = from;
                const pageTotal = page.total;
                const key = ++appendSequence.current;

                // Append each page as it lands in a transition, so search and select-all start
                // seeing rows without waiting for the whole folder to decode. The loop only moves
                // on after the commit effect confirms the page landed, and stops when rejected.
                const accepted = await new Promise<boolean>((resolve) => {
                    pendingAppends.current.set(key, {
                        id,
                        token,
                        path: listing.path,
                        signature: listing.signature,
                        sort,
                        descending,
                        offset,
                        count: entries.length,
                        lastEntry: entries[entries.length - 1],
                        settle: resolve,
                    });

                    startTransition(() => {
                        patch(id, (current) => {
                            const live = current.listing;

                            // The folder or its pages changed while the rest was being fetched.
                            if ((loads.current.get(id) ?? 0) !== token || !live
                                || !samePath(live.path, listing.path)
                                || live.entries.length !== offset
                                || live.signature !== listing.signature
                                || (live.view?.sort ?? "name") !== sort
                                || (live.view?.sortDescending ?? false) !== descending)
                                return {};

                            return {listing: {...live, entries: [...live.entries, ...entries], total: pageTotal}};
                        });
                    });
                });

                if (!accepted)
                    return;

                appended += entries.length;
                from += entries.length;
                total = pageTotal;
            }

            if (appended === 0) return;

            // Everything is here now, so the order the host gave is the whole order again.
            resorted.current.delete(id);
        } catch {
            // What is already loaded stays usable; the next search asks again.
        } finally {
            loadingAll.current.delete(scope);
        }
    }, [encryptEntries, patch]);

    /**
     * A select-all on a folder that is not fully loaded fetches the rest and then selects it all:
     * silently selecting 400 of 10 000 items would be worse than a short pause. The list watches the
     * rows arrive and finishes the select-all itself.
     */
    const ensureComplete = useCallback(async (id: string) => {
        await loadAll(id);
    }, [loadAll]);

    // A search looks at the whole folder, so opening the bar (or typing in it) fetches the rest.
    const findTabId = focusedTab.id;
    const findTabKind = kindOf(focusedTab);
    const findTabLoaded = focusedTab.listing?.entries.length ?? 0;
    const findTabTotal = focusedTab.listing?.total ?? 0;

    useEffect(() => {
        if (!find.open || find.query.length === 0) return;
        if (findTabKind !== "files" || findTabLoaded >= findTabTotal) return;

        void loadAll(findTabId);
    }, [find.open, find.query, findTabId, findTabKind, findTabLoaded, findTabTotal, loadAll]);

    // The grid lays its sections out from the entries it has, so a folder that only sent its first
    // page leaves the scrollbar covering that page. Filling the rest in the background, the way the
    // gallery wall does, makes the bar cover the folder and a drag land where it points. The list
    // does not need this: it draws the whole folder's height from the total it already knows.
    useEffect(() => {
        if (resolveViewLayout(view.mode, focusedTab.listing?.entries) !== "grid") return;
        if (findTabKind !== "files" || findTabLoaded >= findTabTotal) return;
        if (findTabTotal > GridEagerLimit || isShareLocation(focusedTab.listing?.path ?? "")
            || isSshLocation(focusedTab.listing?.path ?? "")) return;

        const timer = window.setTimeout(() => void loadAll(findTabId), 300);
        return () => window.clearTimeout(timer);
    }, [view.mode, focusedTab.listing?.entries, findTabId, findTabKind, findTabLoaded, findTabTotal, loadAll,
        focusedTab.listing?.path]);

    /** Goes to a location: a folder is listed, a yafm:// page is simply shown. */
    const openLocation = useCallback((id: string, target: string) => {
        const parsed = parseLocation(target);
        if (!parsed) return;

        if (viewKind(parsed)) {
            resetFind();
            beginLoad(id);
            patch(id, (tab) => ({
                listing: null,
                loading: false,
                error: null,
                fresh: false,
                history: [...tab.history.slice(0, tab.index + 1), parsed],
                index: tab.index + 1,
            }));
            return;
        }

        void load(id, parsed);
    }, [beginLoad, load, patch, resetFind]);

    /** Shows a location already in the tab's history, without adding it again. */
    const goTo = useCallback(async (id: string, target: string, index: number,
                                    remember?: {archive: string; password: string}) => {
        const trace = perfBeginFolderOpen(target);
        resetFind();

        if (viewKind(target)) {
            beginLoad(id);
            patch(id, () => ({index, listing: null, loading: false, error: null, fresh: false}));
            return;
        }

        const current = beginLoad(id);

        // Same as a navigation: the folder being shown becomes the index's first priority at once.
        reportFocus(id, target);

        // Same as a navigation: the new folder starts empty and the saved listing fills it.
        patch(id, () => ({index, listing: null, loading: true, error: null, fresh: false}));

        try {
            // The saved listing and the disk walk run side by side; waiting for the cache first
            // made every step back wait for the index before the folder could even be walked.
            if (!isShareLocation(target) && !isSshLocation(target))
                void showCached(id, target, current);

            const listing = isShareLocation(target)
                ? await listSharedDirectory(target)
                : isSshLocation(target)
                    ? await listSshDirectory(target)
                    : await listDirectory(target, true, includeLinksRef.current, archiveEncodingRef.current,
                        remember?.password ?? archivePasswordFor(target), id, false, trace);
            if (!current()) return;

            // Only a listing that had to decrypt the archive's own index proves the password:
            // member-encrypted ZIP and plaintext-header 7z list successfully with any password.
            if (remember && listingProvesArchivePassword(listing))
                void rememberArchivePassword(remember.archive, remember.password).catch(() => undefined);

            // Walking Back/Forward is a real visit just like opening the folder from a list.
            rememberVisit(listing.path);

            if (listing.unchanged) {
                patch(id, () => ({loading: false}));
                return;
            }

            perfMarkFolderMeta(trace, listing.path, listing.total);
            perfMarkFolderPage(trace, listing.path, listing.entries.length, listing.total);

            if (!listingAnswers(listing, target))
                throw new Error("The listing answered for another folder.");

            patch(id, (tab) => ({
                listing: withMeasurements(listing),
                view: listing.view ?? null,
                loading: false,
                error: null,
                history: tab.history.map((entry, at) => at === index ? listing.path : entry),
                index,
            }));
        } catch (cause) {
            if (!current()) return;

            const failure = errorText(cause);

            if (!isShareLocation(target) && !isSshLocation(target)
                && archiveNeedsPassword(archiveErrorStatus(cause))) {
                const archive = archiveFile(target);
                const status = archiveErrorStatus(cause);
                const stored = getArchivePassword(archive);
                if (stored) clearArchivePassword(archive);
                const typed = await requestArchivePassword(archive,
                    !!stored || archiveHasWrongPassword(status) || !!remember);

                // The prompt may have been open while the user moved on; never paint its result
                // or its failure onto whatever the tab shows now.
                if (!current()) return;

                if (typed) {
                    void goTo(id, target, index, {archive, password: typed});
                    return;
                }
            }

            patch(id, (tab) => ({
                listing: {
                    path: target,
                    parent: parentLocation(target),
                    total: 0,
                    signature: 0,
                    entries: [],
                    folderSizes: {},
                    view: null,
                    tags: {},
                    tagColors: {},
                    allTags: [],
                    counts: {},
                },
                loading: false,
                error: failure,
                history: tab.history.map((entry, at) => at === index ? target : entry),
                index,
            }));
        }
    }, [beginLoad, patch, rememberVisit, reportFocus, resetFind, showCached, withMeasurements]);

    const openFiles = useCallback((path?: string, activate = true, inheritGroup = true) => {
        const {tabs: current, activeId: currentActive} = stateRef.current;
        const source = inheritGroup
            ? current.find((tab) => tab.id === currentActive && !tab.hidden)
            : undefined;
        const group = source?.group;
        const tab: Tab = {...createTab(path ?? viewLocation("home")), group};

        setTabs((tabs) => {
            if (!group || !tabs.some((item) => item.group === group))
                return [...tabs, tab];

            // A tab opened from a grouped tab belongs beside the group's other tabs.
            const last = tabs.reduce((member, item, index) => item.group === group ? index : member, -1);
            const next = [...tabs];
            next.splice(last + 1, 0, tab);
            return next;
        });
        if (activate) setActiveId(tab.id);
        if (path && !viewKind(path)) void load(tab.id, path);

        return tab.id;
    }, [load]);

    /** Reloads every file tab showing this folder, so two tabs at one path never drift apart. */
    const refreshFolderTabs = useCallback((path: string) => {
        for (const tab of stateRef.current.tabs) {
            if (kindOf(tab) !== "files" || !samePath(folderOf(tab), path))
                continue;

            void load(tab.id, path, true);
        }
    }, [load]);

    /**
     * Renames one entry in every tab that shows it. The directory read that follows confirms it, but
     * the row already points at the new path, so a quick second rename cannot name a gone entry.
     */
    const renameInListings = useCallback((from: string, to: string) => {
        const name = baseName(to);

        for (const tab of stateRef.current.tabs) {
            if (!tab.listing?.entries.some((entry) => samePath(entry.fullPath, from)))
                continue;

            patch(tab.id, (current) => {
                const listing = current.listing;
                if (!listing)
                    return {};

                const entries = listing.entries.map((entry) =>
                    samePath(entry.fullPath, from) ? {...entry, name, fullPath: to} : entry);

                // The new signature tells the list its row cache is stale, which the appended pages
                // of the live listing keep otherwise.
                return {listing: {...listing, entries, signature: listing.signature + 1}};
            });
        }
    }, [patch]);

    // An archive stages extracted previews and nested containers in the temp folder. Once no tab
    // shows an archive any more, the host removes everything it staged for that archive and the
    // one-time "open as archive" hint is dropped so the file behaves as an ordinary file again.
    // The map is keyed by normalized path for dedup, but keeps the actual path for the host call:
    // normalization folds Windows spelling, which must not be sent back to the host as a path.
    const openArchives = useRef(new Map<string, string>());
    useLayoutEffect(() => {
        const next = new Map<string, string>();

        for (const tab of tabs) {
            const location = tab.listing?.path ?? tab.history[tab.index] ?? "";
            if (location && !isSshLocation(location) && isArchiveLocation(location)) {
                const archive = archiveFile(location);
                next.set(normalizePath(archive), archive);
            }
        }

        const removed = [...openArchives.current]
            .filter(([key]) => !next.has(key))
            .map(([, archive]) => archive);
        openArchives.current = next;

        if (removed.length > 0) {
            forgetArchives(removed);
            void releaseArchives(removed);
            setArchiveRevision((revision) => revision + 1);
        }
    }, [tabs]);

    /** The sidebar and the overview replace the page the active tab shows, or open a new tab. */
    const openView = useCallback((next: ViewKind, newTab = false) => {
        if (newTab) {
            openFiles(viewLocation(next));
            return;
        }

        openLocation(stateRef.current.activeId, viewLocation(next));
    }, [openFiles, openLocation]);

    /** Hands the keyboard to the sidebar; the arrow keys walk its entries from there. */
    const focusSidebar = useCallback(() => {
        const aside = sidebarRef.current;
        if (!aside) return;

        const active = aside.querySelector<HTMLElement>('[data-sidebar-active="true"]');
        const first = aside.querySelector<HTMLElement>("button:not([disabled])");
        (active ?? first)?.focus();
    }, []);

    /** Closes a run of tabs in one update, with their split partners, and moves the focus on. */
    const closeTabs = useCallback((ids: string[]) => {
        const {tabs: current, activeId: currentActive} = stateRef.current;
        const chosen = new Set(ids);

        // Closing one pane of a split tab closes the other with it.
        for (const tab of current)
            if (chosen.has(tab.id) && tab.splitWith)
                chosen.add(tab.splitWith);

        const closing = current.filter((tab) => chosen.has(tab.id));
        if (closing.length === 0) return;

        let recorded = false;
        for (const tab of closing) {
            if (tab.hidden) continue;

            recorded = true;
            closedTabs.current.push(locationOf(tab));
            if (closedTabs.current.length > ClosedTabLimit) closedTabs.current.shift();
        }

        if (recorded)
            setClosedTabList([...closedTabs.current]);

        const remaining = current.filter((tab) => !chosen.has(tab.id));

        if (remaining.length === 0) {
            // A window always keeps one tab; closing the last one starts over at the overview.
            const replacement = createTab();

            setTabs([replacement]);
            setActiveId(replacement.id);
            return;
        }

        const index = Math.max(current.findIndex((tab) => tab.id === ids[0]), 0);
        setTabs(remaining);

        if (chosen.has(currentActive))
            setActiveId(remaining[Math.min(index, remaining.length - 1)].id);
    }, []);

    const closeTab = useCallback((id: string) => closeTabs([id]), [closeTabs]);

    /** Brings back the tab closed last, showing the folder it had. */
    const reopenTab = useCallback(() => {
        const location = closedTabs.current.pop();
        if (!location) return;

        setClosedTabList([...closedTabs.current]);

        const tab = {...createTab(location), fresh: false};

        setTabs((current) => [...current, tab]);
        setActiveId(tab.id);

        if (kindOf(tab) === "files") void load(tab.id, folderOf(tab));
    }, [load]);

    /** Brings back one entry of the recently closed list, counting from the end of the stack. */
    const reopenClosed = useCallback((index: number) => {
        const stack = closedTabs.current;
        const location = stack[index];
        if (!location) return;

        stack.splice(index, 1);
        setClosedTabList([...stack]);

        const tab = {...createTab(location), fresh: false};

        setTabs((current) => [...current, tab]);
        setActiveId(tab.id);

        if (kindOf(tab) === "files") void load(tab.id, folderOf(tab));
    }, [load]);

    /** Adds a copy of a tab next to it; the copy keeps the history and the page it shows. */
    const duplicateTab = useCallback((id: string) => {
        const source = stateRef.current.tabs.find((tab) => tab.id === id);
        if (!source) return;

        const copy: Tab = {
            ...createTab(locationOf(source)),
            history: [...source.history],
            index: source.index,
            fresh: false,
            view: source.view,
            pinned: source.pinned,
            group: source.group,
        };

        setTabs((current) => {
            const at = current.findIndex((tab) => tab.id === id);
            return at < 0 ? [...current, copy] : [...current.slice(0, at + 1), copy, ...current.slice(at + 1)];
        });
        setActiveId(copy.id);

        if (kindOf(copy) === "files") void load(copy.id, folderOf(copy), true);
    }, [load]);

    /** A plain click selects one tab; Ctrl adds or removes one, Shift takes the run from the anchor. */
    const selectTab = (id: string, event: ReactMouseEvent<HTMLButtonElement>) => {
        if (event.ctrlKey || event.metaKey) {
            setSelectedTabs((current) => {
                const next = new Set(current);
                if (next.has(id)) next.delete(id);
                else next.add(id);
                if (next.size === 0) next.add(id);
                return next;
            });
            tabAnchor.current = id;
            return;
        }

        if (event.shiftKey && tabAnchor.current) {
            const order = stateRef.current.tabs.filter((tab) => !tab.hidden).map((tab) => tab.id);
            const from = order.indexOf(tabAnchor.current);
            const to = order.indexOf(id);

            if (from >= 0 && to >= 0) {
                setSelectedTabs(new Set(order.slice(Math.min(from, to), Math.max(from, to) + 1)));
                setActiveId(id);
                return;
            }
        }

        setSelectedTabs(new Set([id]));
        tabAnchor.current = id;
        setActiveId(id);
    };

    /** Pins a run of tabs to the front, or unpins it. A pinned tab reopens at every launch. */
    const pinTabs = useCallback((ids: string[], pinned: boolean) => {
        setTabs((current) => {
            const chosen = new Set(ids);
            const next = current.map((tab) => chosen.has(tab.id)
                ? {...tab, pinned, group: pinned ? undefined : tab.group}
                : tab);

            if (!pinned) return next;

            // Pinned tabs live before the rest, after the pins that came before them.
            const moved = next.filter((tab) => chosen.has(tab.id));
            if (moved.length === 0) return current;

            const rest = next.filter((tab) => !chosen.has(tab.id));
            const last = rest.reduce((member, tab, index) => tab.pinned ? index : member, -1);
            return [...rest.slice(0, last + 1), ...moved, ...rest.slice(last + 1)];
        });
    }, []);

    const addGroup = (name: string, color?: string): TabGroup => {
        const group: TabGroup = {
            id: newGroupId(),
            name: name.trim() || t("group"),
            color: color ?? GroupColors[groups.length % GroupColors.length],
            collapsed: false,
        };

        setGroups((current) => [...current, group]);
        return group;
    };

    /** Puts tabs after the members of a group, or takes them back out. Pinned tabs are unpinned. */
    const moveTabsToGroup = (ids: string[], groupId: string | null) => {
        setTabs((current) => {
            const chosen = new Set(ids);
            const selected = current.filter((tab) => chosen.has(tab.id));
            if (selected.length === 0) return current;

            const rest = current.filter((tab) => !chosen.has(tab.id));
            const moved = selected.map((tab) => ({
                ...tab,
                group: groupId ?? undefined,
                pinned: groupId ? false : tab.pinned,
            }));

            const first = current.findIndex((tab) => chosen.has(tab.id));
            const home = current.slice(0, first).filter((tab) => !chosen.has(tab.id)).length;
            const lastMember = groupId
                ? rest.reduce((member, tab, index) => tab.group === groupId ? index : member, -1)
                : -1;
            const at = lastMember >= 0 ? lastMember + 1 : home;

            return [...rest.slice(0, at), ...moved, ...rest.slice(at)];
        });
    };

    const renameGroup = (groupId: string, name: string) =>
        setGroups((current) => current.map((group) =>
            group.id === groupId ? {...group, name: name.trim() || group.name} : group));

    const recolorGroup = (groupId: string, color: string) =>
        setGroups((current) => current.map((group) =>
            group.id === groupId ? {...group, color} : group));

    /** Collapses a group; a member cannot stay on screen while its tab is hidden. */
    /** Collapses or expands a group; a collapsed group keeps its active tab in sight. */
    const toggleGroup = (groupId: string) => {
        setGroups((current) => current.map((item) =>
            item.id === groupId ? {...item, collapsed: !item.collapsed} : item));
    };

    const ungroup = (groupId: string) => {
        setGroups((current) => current.filter((group) => group.id !== groupId));
        setTabs((current) => current.map((tab) => tab.group === groupId ? {...tab, group: undefined} : tab));
    };

    /** Removes a group and closes every tab in it. */
    const deleteGroup = (groupId: string) => {
        const members = stateRef.current.tabs.filter((tab) => tab.group === groupId);
        setGroups((current) => current.filter((group) => group.id !== groupId));
        if (members.length > 0) closeTabs(members.map((tab) => tab.id));
    };

    /** Copies a group, with a copy of each of its tabs, right after it. */
    const duplicateGroup = (groupId: string) => {
        const group = groups.find((item) => item.id === groupId);
        if (!group) return;

        const members = stateRef.current.tabs.filter((tab) => tab.group === groupId && !tab.hidden);
        if (members.length === 0) return;

        const copy: TabGroup = {id: newGroupId(), name: group.name, color: group.color, collapsed: false};
        const copies = members.map((tab) => ({
            ...createTab(locationOf(tab)),
            history: [...tab.history],
            index: tab.index,
            fresh: false,
            view: tab.view,
            group: copy.id,
        }));

        setGroups((current) => [...current, copy]);
        setTabs((current) => {
            const last = current.reduce((member, tab, index) => tab.group === groupId ? index : member, -1);
            const next = [...current];
            next.splice(last + 1, 0, ...copies);
            return next;
        });
        setActiveId(copies[0].id);

        for (const tab of copies)
            if (kindOf(tab) === "files") void load(tab.id, folderOf(tab), true);
    };

    /** Saves a group's places and closes its tabs; it waits in the tab's group menu. */
    const saveAndCloseGroup = (groupId: string) => {
        const group = groups.find((item) => item.id === groupId);
        if (!group) return;

        const members = stateRef.current.tabs.filter((tab) => tab.group === groupId && !tab.hidden);
        if (members.length === 0) return;

        setSavedGroups((current) => [...current, {
            name: group.name,
            color: group.color,
            tabs: members.map(locationOf),
        }]);
        setGroups((current) => current.filter((item) => item.id !== groupId));
        closeTabs(members.map((tab) => tab.id));
    };

    /** Brings a saved group back, with fresh tabs for the places it held. */
    const restoreSavedGroup = (index: number) => {
        const saved = savedGroups[index];
        if (!saved) return;

        const group: TabGroup = {id: newGroupId(), name: saved.name, color: saved.color, collapsed: false};
        const opened = saved.tabs.map((location) => ({
            ...createTab(location),
            fresh: false,
            group: group.id,
        }));
        if (opened.length === 0) return;

        setGroups((current) => [...current, group]);
        setTabs((current) => [...current, ...opened]);
        setSavedGroups((current) => current.filter((_, item) => item !== index));
        setActiveId(opened[0].id);

        for (const tab of opened) {
            if (kindOf(tab) !== "files") continue;

            const folder = folderOf(tab);
            void load(tab.id, folder, true);
            // A restored group opens these places for the user, so the history keeps them too.
            if (!viewKind(folder))
                rememberVisit(folder);
        }
    };

    /** Files the picked tabs into a closed group, then closes them. */
    const addTabsToSavedGroup = (index: number, ids: string[]) => {
        const saved = savedGroups[index];
        if (!saved || ids.length === 0) return;

        const chosen = new Set(ids);
        const locations = stateRef.current.tabs
            .filter((tab) => chosen.has(tab.id) && !tab.hidden)
            .map(locationOf);
        if (locations.length === 0) return;

        setSavedGroups((current) => current.map((group, at) =>
            at === index ? {...group, tabs: [...group.tabs, ...locations]} : group));
        closeTabs(ids);
    };

    /** Adds a fresh tab (the overview) to a group and shows it; a collapsed group opens for it. */
    const addTabToGroup = (groupId: string) => {
        const tab: Tab = {...createTab(), group: groupId};

        setTabs((current) => {
            const last = current.reduce((member, item, index) => item.group === groupId ? index : member, -1);
            const next = [...current];
            next.splice(last + 1, 0, tab);
            return next;
        });
        setGroups((current) => current.map((group) =>
            group.id === groupId ? {...group, collapsed: false} : group));
        setActiveId(tab.id);
    };

    /** Moves a whole group next to a tab; the pointer side decides before or after it. */
    const reorderGroup = (groupId: string, beforeId: string, after = false) => {
        setTabs((current) => {
            const members = current.filter((tab) => tab.group === groupId);
            const before = current.find((tab) => tab.id === beforeId);
            if (members.length === 0 || !before || before.group === groupId) return current;

            const rest = current.filter((tab) => tab.group !== groupId);
            const at = rest.findIndex((tab) => tab.id === beforeId);
            if (at < 0) return current;

            const place = after ? at + 1 : at;
            return [...rest.slice(0, place), ...members, ...rest.slice(place)];
        });
    };

    /** Moves one tab to the end of the strip; there it is no longer part of a group. */
    const moveTabToEnd = (id: string) => {
        setTabs((current) => {
            const tab = current.find((item) => item.id === id);
            if (!tab) return current;
            return [...current.filter((item) => item.id !== id), {...tab, group: undefined}];
        });
    };

    /** Moves a whole group to the end of the strip. */
    const moveGroupToEnd = (groupId: string) => {
        setTabs((current) => {
            const members = current.filter((tab) => tab.group === groupId);
            if (members.length === 0) return current;
            return [...current.filter((tab) => tab.group !== groupId), ...members];
        });
    };

    /** Finishes the group name prompt: creates the group, or renames the one that asked. */
    const confirmTabPrompt = (value: string, color?: string) => {
        const request = tabPrompt;
        setTabPrompt(null);
        if (!request) return;

        if (request.kind === "rename-group")
            renameGroup(request.group, value);
        else
            moveTabsToGroup(request.tabs, addGroup(value, color).id);
    };

    /** The menu of a tab, acting on the whole selection when the clicked tab is part of it. */
    const tabMenuItems = (id: string): ContextMenuItem[] => {
        const visible = tabs.filter((tab) => !tab.hidden);
        const tab = visible.find((item) => item.id === id);
        if (!tab) return [];

        const selection = visible.filter((item) => selectedTabs.has(item.id)).map((item) => item.id);
        const ids = selection.includes(id) && selection.length > 1 ? selection : [id];
        const multiple = ids.length > 1;
        const allPinned = ids.every((item) => visible.find((entry) => entry.id === item)?.pinned);
        const grouped = ids.filter((item) => visible.find((entry) => entry.id === item)?.group);

        const groupItems: ContextMenuItem[] = [
            {
                label: t("new_group"),
                icon: <PlusIcon size={14}/>,
                onSelect: () => setTabPrompt({kind: "new-group", tabs: ids}),
            },
            ...groups.map((group) => ({
                label: group.name,
                icon: <GroupDot style={{background: group.color}}/>,
                checked: ids.every((item) => visible.find((entry) => entry.id === item)?.group === group.id),
                onSelect: () => moveTabsToGroup(ids, group.id),
            })),
        ];

        if (grouped.length > 0)
            groupItems.push({
                label: t("remove_from_group"),
                icon: <CrossIcon size={14}/>,
                separatorBefore: true,
                onSelect: () => moveTabsToGroup(ids, null),
            });

        // Groups that were saved and closed receive the picked tabs and close them.
        savedGroups.forEach((saved, index) => {
            groupItems.push({
                label: `${saved.name} (${saved.tabs.length})`,
                icon: <GroupRing $color={saved.color}/>,
                onSelect: () => addTabsToSavedGroup(index, ids),
                ...(index === 0 ? {group: t("saved_groups")} : {}),
            });
        });

        const items: ContextMenuItem[] = [];

        if (!multiple)
            items.push({label: t("duplicate"), icon: <CopyIcon size={14}/>, onSelect: () => duplicateTab(tab.id)});

        items.push({
            label: multiple
                ? `${allPinned ? t("unpin_tabs") : t("pin_tabs")} (${ids.length})`
                : (tab.pinned ? t("unpin_tab") : t("pin_tab")),
            icon: <PinIcon size={14}/>,
            onSelect: () => pinTabs(ids, !allPinned),
        });

        items.push({label: t("group"), icon: <PackageIcon size={16}/>, children: groupItems, onSelect: () => undefined});
        items.push({
            label: multiple ? `${t("close_tabs")} (${ids.length})` : t("close_tab"),
            icon: <CrossIcon size={14}/>,
            separatorBefore: true,
            danger: true,
            onSelect: () => {
                for (const item of ids) closeTab(item);
            },
        });

        return items;
    };

    /** The selection the menu acts on; right-clicking outside it selects just that tab. */
    const openTabMenu = (id: string, x: number, y: number) => {
        if (!selectedTabs.has(id)) {
            setSelectedTabs(new Set([id]));
            tabAnchor.current = id;
        }

        setTabMenu({x, y, tab: id});
    };

    const groupMenuItems = (id: string): ContextMenuItem[] => {
        const group = groups.find((item) => item.id === id);
        if (!group) return [];

        return [
            {
                label: t("new_tab_in_group"),
                icon: <PlusIcon size={14}/>,
                onSelect: () => addTabToGroup(group.id),
            },
            {
                label: t("duplicate_group"),
                icon: <CopyIcon size={14}/>,
                onSelect: () => duplicateGroup(group.id),
            },
            {
                label: t("save_group"),
                icon: <ArchiveIcon size={14}/>,
                onSelect: () => saveAndCloseGroup(group.id),
            },
            {
                label: t("rename_group"),
                icon: <PencilIcon size={14}/>,
                separatorBefore: true,
                onSelect: () => setTabPrompt({kind: "rename-group", group: group.id, value: group.name}),
            },
            {
                label: group.collapsed ? t("expand_group") : t("collapse_group"),
                icon: <ChevronRightIcon size={12}/>,
                onSelect: () => toggleGroup(group.id),
            },
            {
                label: t("color"),
                icon: <PaletteIcon size={16}/>,
                children: GroupColors.map((color, index) => ({
                    label: t(GroupColorNames[index]),
                    icon: <GroupDot style={{background: color}}/>,
                    checked: group.color === color,
                    onSelect: () => recolorGroup(group.id, color),
                })),
                onSelect: () => undefined,
            },
            {
                label: t("ungroup"),
                icon: <CrossIcon size={14}/>,
                separatorBefore: true,
                onSelect: () => ungroup(group.id),
            },
            {label: t("delete_group"), icon: <TrashIcon size={14}/>, danger: true, onSelect: () => deleteGroup(group.id)},
        ];
    };

    const navigate = useCallback((target?: string, newTab = false) => {
        if (newTab) {
            openFiles(target);
            return;
        }

        openLocation(focusedTabIdOf(stateRef.current), target ?? viewLocation("home"));
    }, [openLocation, openFiles]);

    /** Moves the focus to the next or previous tab, like Ctrl+Tab in Dolphin. */
    const cycleTab = useCallback((delta: number) => {
        const {tabs, activeId} = stateRef.current;
        // Hidden pane tabs are not part of the tab order.
        const visible = tabs.filter((tab) => !tab.hidden);
        if (visible.length < 2) return;

        const index = Math.max(visible.findIndex((tab) => tab.id === activeId), 0);
        const next = (index + delta + visible.length) % visible.length;
        setActiveId(visible[next].id);
    }, []);

    /** The removal a split toggle always ended in, now run when the reverse animation is over. */
    const removeSplit = useCallback((hostId: string, paneId: string) => {
        // The host may be gone, or may already show another split, by the time a delayed close
        // lands; removing that other pane, or refocusing the panes of a different tab, would be
        // the timer acting on work it no longer owns.
        if (stateRef.current.tabs.find((item) => item.id === hostId)?.splitWith !== paneId) return;

        setTabs((current) => current.filter((item) => item.id !== paneId));
        patch(hostId, () => ({splitWith: undefined}));
        setActivePane("primary");
    }, [patch]);

    /**
     * Forgets the close that is running. Nothing has been removed yet at that point, so dropping
     * the timer is all a second toggle needs to keep the pane it was animating away.
     */
    const cancelSplitClose = useCallback(() => {
        if (splitCloseTimer.current !== null) window.clearTimeout(splitCloseTimer.current);
        splitCloseTimer.current = null;
        pendingSplitClose.current = null;
        setSplitClosing(false);
    }, []);

    /** Runs a close that is still waiting, so its removal cannot land in the middle of another. */
    const flushSplitClose = useCallback(() => {
        const pending = pendingSplitClose.current;
        cancelSplitClose();
        if (pending) removeSplit(pending.hostId, pending.paneId);
    }, [cancelSplitClose, removeSplit]);

    // A closing split is only CSS until its timer fires; without this cleanup the pending removal
    // would outlive the window it belongs to.
    useEffect(() => () => {
        if (splitCloseTimer.current !== null) window.clearTimeout(splitCloseTimer.current);
        splitCloseTimer.current = null;
        pendingSplitClose.current = null;
    }, []);

    // The pane mounts at the single-view geometry so it has something to grow from; the next
    // frame is when the stored ratio is allowed to arrive.
    useEffect(() => {
        if (!splitEntering) return;

        let inner = 0;
        const outer = requestAnimationFrame(() => {
            inner = requestAnimationFrame(() => setSplitEntering(false));
        });

        return () => {
            cancelAnimationFrame(outer);
            cancelAnimationFrame(inner);
        };
    }, [splitEntering]);

    /** Toggles the split view of the focused tab; both panes stay inside that one tab. */
    const toggleSplit = useCallback(() => {
        const {tabs, activeId} = stateRef.current;
        const tab = tabs.find((item) => item.id === activeId);
        if (!tab || kindOf(tab) !== "files") return;

        // A toggle during the close reverses it: the pane is still mounted, so it only has to grow
        // back to the stored ratio instead of a second one being created.
        if (pendingSplitClose.current?.hostId === activeId) {
            cancelSplitClose();
            setSplitEntering(true);
            return;
        }

        if (pendingSplitClose.current) flushSplitClose();

        const pane = tab.splitWith ? tabs.find((item) => item.id === tab.splitWith) : undefined;

        if (pane) {
            if (reducedMotion()) {
                removeSplit(activeId, pane.id);
                return;
            }

            // The hidden pane tab is removed when the panes have animated back to one.
            pendingSplitClose.current = {hostId: activeId, paneId: pane.id};
            setSplitClosing(true);
            splitCloseTimer.current = window.setTimeout(() => {
                splitCloseTimer.current = null;
                pendingSplitClose.current = null;
                removeSplit(activeId, pane.id);
                setSplitClosing(false);
            }, splitMotionDuration);
            return;
        }

        // The second pane is a hidden tab, so the tab bar keeps showing one tab for both.
        const folder = folderOf(tab);
        const second = {...createTab(folder), hidden: true};

        setSplitClosing(false);
        setSplitEntering(!reducedMotion());
        setTabs((current) => [...current, second]);
        patch(activeId, () => ({splitWith: second.id}));
        void load(second.id, folder);
        setActivePane("primary");
    }, [cancelSplitClose, flushSplitClose, load, patch, removeSplit]);

    const resizeDetails = useCallback((width: number) => {
        setDetailsWidth(width);
    }, []);

    const commitDetailsWidth = useCallback((width: number) => {
        writeStoredNumber("yafm.preview.width", width);
    }, []);

    /** Takes the current preview from a page that does not own the details pane. */
    const reportPagePreview = useCallback((kind: "gallery" | "recycle", info: PreviewInfo | null, note?: string) =>
        setPagePreview((current) => {
            if (current.kind === kind
                && current.info?.path === info?.path
                && current.info?.modified === info?.modified
                && current.info?.name === info?.name
                && current.note === note)
                return current;

            return {kind, info, note};
        }), []);

    const reportGalleryPreview = useCallback((info: PreviewInfo | null, note?: string) =>
        reportPagePreview("gallery", info, note), [reportPagePreview]);

    const reportRecyclePreview = useCallback((info: PreviewInfo | null, note?: string) =>
        reportPagePreview("recycle", info, note), [reportPagePreview]);

    /**
     * A page's line for the footer, tagged with the tab and the page showing it. The identity
     * changes with the tab, so a page that stays mounted across a switch (the gallery of the
     * next tab) reports again instead of leaving the previous tab's line on screen.
     */
    const reportPageStatus = useCallback((text: string) =>
        setPageStatus({tabId: activeId, kind, text}), [activeId, kind]);

    /** The pane whose selection the shared details panel follows; the other side is the fallback. */
    const detailsInfo = splitActive
        ? activePane === "secondary" ? secondaryPreview ?? primaryPreview : primaryPreview ?? secondaryPreview
        : primaryPreview;

    /** One details pane, one set of values, whichever page is on screen. */
    const detailsCount = splitActive && activePane === "secondary"
        ? selectionCounts.secondary
        : selectionCounts.primary;
    const detailsPaneInfo = kind === "files"
        ? detailsInfo
        : pagePreview.kind === kind ? pagePreview.info : null;
    const detailsNote = kind === "files"
        ? detailsCount > 1
            ? plural(t, detailsCount, "k_1_item_selected", "count_items_selected")
            : undefined
        : pagePreview.kind === kind ? pagePreview.note : undefined;

    // The footer sums every size of the folder; the window renders ten times a second while a copy
    // or a measurement runs, so the sum is only redone when the listing itself changes. A page's own
    // line is only used while the tab and the page that reported it are still the ones on screen.
    const statusText = useMemo(
        () => kind === "files" && active.listing
            ? statusLine(t, active.listing)
            : pageStatus?.tabId === activeId && pageStatus.kind === kind ? pageStatus.text : "",
        [kind, active.listing, activeId, t, pageStatus]);

    // The repository the visible folder belongs to; null outside one, and in every non-files view.
    const activeGit = kind === "files" ? active.listing?.git ?? null : null;
    /** The real desktop build info; the browser stub has platform "web" and is not shown as a version. */
    const desktopInfo = appInfo && appInfo.platform !== "web" ? appInfo : null;
    /** Only a page with no desktop shell at all may say it is a browser preview. */
    const browserPreview = !desktopInfo && !Native.available;

    const splitRef = useRef<HTMLDivElement | null>(null);

    /** Drags the divider between the two panes; a usable slice stays on each side. */
    const startSplitDrag = (event: { preventDefault: () => void; clientX: number }) => {
        event.preventDefault();

        const bounds = splitRef.current?.getBoundingClientRect();
        if (!bounds) return;

        // The details pane sits outside the split now, so its width is already gone from the
        // measured box; only the divider itself is taken out.
        const paneWidth = Math.max(bounds.width - 7, 1);

        // While the divider follows the pointer the panes are written every move, so their growth
        // stops being a transition and becomes the drag itself.
        setSplitDragging(true);

        let frame = 0;
        let latest = -1;
        let moved = false;
        const apply = () => {
            frame = 0;
            if (latest >= 0) setSplitRatio(latest);
        };
        const move = (moveEvent: PointerEvent) => {
            latest = Math.min(Math.max((moveEvent.clientX - bounds.left) / paneWidth, 0.2), 0.8);
            moved = true;
            if (frame === 0) frame = requestAnimationFrame(apply);
        };
        const stop = () => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", stop);

            if (frame !== 0) {
                cancelAnimationFrame(frame);
                frame = 0;
            }

            if (moved && latest >= 0) {
                setSplitRatio(latest);
                writeStoredNumber("yafm.split.ratio", latest);
            }

            setSplitDragging(false);
        };

        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", stop);
    };

    const openCreateMenu = (event: { clientX: number; clientY: number }, directory: string, refresh: () => void) => {
        if (!directory)
            return;

        setCreateMenu({x: event.clientX, y: event.clientY, directory, refresh});
    };

    const reportSelection = useCallback((pane: "primary" | "secondary", count: number) => {
        setSelectionCounts((current) => current[pane] === count ? current : {...current, [pane]: count});
    }, []);
    const reportPrimarySelection = useCallback((count: number) => reportSelection("primary", count),
        [reportSelection]);
    const reportSecondarySelection = useCallback((count: number) => reportSelection("secondary", count),
        [reportSelection]);

    // The counts describe the rows of a file list, and a file list only exists while its page is
    // on screen. A number the list left behind when its page closed would outlive the rows it
    // counted, so the active tab switching away from files clears it; the toolbar's selection
    // button then has nothing to point at, instead of offering actions for a selection that is
    // not on screen.
    useEffect(() => {
        if (kind === "files") return;

        setSelectionCounts((current) => current.primary === 0 && current.secondary === 0
            ? current
            : {primary: 0, secondary: 0});
    }, [kind]);

    /** Opens the file list's own context menu from the toolbar, for the current selection. */
    const requestSelectionMenu = (pane: "primary" | "secondary", event: { clientX: number; clientY: number }) => {
        if (selectionCounts[pane] === 0)
            return;

        setSelectionMenus((current) => ({
            ...current,
            [pane]: {
                token: (current[pane]?.token ?? 0) + 1,
                x: event.clientX,
                y: event.clientY,
            },
        }));
    };

    const createItem = async (extension: string | null, caseSensitive = false) => {
        const menu = createMenu;
        setCreateMenu(null);

        if (!menu)
            return;

        const result = extension === null
            ? await newFolder(menu.directory, caseSensitive)
            : await newFile(menu.directory, extension);

        if (!result.ok || result.path === null)
            return;

        const path = result.path;
        resetFind();
        setRenameRequest((current) => ({
            directory: menu.directory,
            path,
            token: (current?.token ?? 0) + 1,
        }));
        menu.refresh();
    };

    /**
     * Steps through the active tab's history. These read the tab from the ref so the keyboard
     * shortcuts stay stable, and so a long list of them does not re-register on every render.
     */
    const goBack = useCallback(() => {
        const {tabs} = stateRef.current;
        const tab = tabs.find((item) => item.id === focusedTabIdOf(stateRef.current));

        if (!tab || tab.index <= 0)
            return;

        const target = tab.history[tab.index - 1];
        if (target !== undefined)
            void goTo(tab.id, target, tab.index - 1);
    }, [goTo]);

    const goForward = useCallback(() => {
        const {tabs} = stateRef.current;
        const tab = tabs.find((item) => item.id === focusedTabIdOf(stateRef.current));

        if (!tab || tab.index >= tab.history.length - 1)
            return;

        const target = tab.history[tab.index + 1];
        if (target !== undefined)
            void goTo(tab.id, target, tab.index + 1);
    }, [goTo]);

    /** Goes to the folder above the one on screen, the way the toolbar's Up button does. */
    const goUp = useCallback(() => {
        const {tabs} = stateRef.current;
        const tab = tabs.find((item) => item.id === focusedTabIdOf(stateRef.current));
        const parent = tab ? parentOfTab(tab) : null;

        if (parent)
            navigate(parent);
    }, [navigate]);

    const viewSave = useRef<number | null>(null);

    /** Reloads every file tab, which is what a hidden-files change affects. */
    const refreshAll = useCallback(() => {
        for (const tab of stateRef.current.tabs)
            if (tab.listing)
                void load(tab.id, tab.listing.path, true);
    }, [load]);

    /** Applies a visibility answer from the host and refreshes the pages that show hidden entries. */
    const applyHiddenVisibility = useCallback((next: FileVisibility) => {
        setVisibility(next);
        setSettings((current) => current ? {...current, showHidden: next.showHidden} : current);
        setVisibilityVersion((version) => version + 1);
        refreshAll();
    }, [refreshAll]);

    /** The view menu's Show hidden files checkbox; it writes the same setting as the settings page. */
    const changeShowHidden = useCallback((show: boolean) => {
        if (!Native.available)
            return;
        void setHiddenFiles(show).then(applyHiddenVisibility, () => undefined);
    }, [applyHiddenVisibility]);

    const reloadVisibility = useCallback(() => {
        if (!Native.available)
            return;
        void getVisibility().then(setVisibility, () => setVisibility(null));
    }, []);

    const addTrayItems = useCallback((items: TrayItem[]) => {
        if (items.length === 0) return;

        setTrayItems((current) => {
            const known = new Set(current.map((item) => item.path));
            const added = items.filter((item) => {
                if (known.has(item.path)) return false;

                known.add(item.path);
                return true;
            });

            return added.length > 0 ? [...current, ...added] : current;
        });

        showTray();
    }, [showTray]);

    const addTrayPaths = useCallback(async (paths: string[]) => {
        const entries = await inspectPaths(paths);
        if (entries.length === 0) return;

        // Dragging into the tray is an in-app action; it must not replace what the system
        // clipboard holds. The clipboard section mirrors the clipboard instead.
        addTrayItems(entries.map((entry) => ({
            path: entry.path,
            name: entry.name,
            isDirectory: entry.isDirectory,
        })));
    }, [addTrayItems]);

    const removeTrayItems = useCallback((paths: string[]) => {
        const remove = new Set(paths);
        setTrayItems((current) => current.filter((item) => !remove.has(item.path)));
    }, []);

    /** Pins any file or folder — wherever it lives — to the overview's Favorites panel. */
    const addFavoritePaths = useCallback(async (paths: string[]) => {
        const current = settingsRef.current;
        if (!current) return;

        const entries = await inspectPaths(paths);
        if (entries.length === 0) return;

        const known = new Set((current.favorites ?? []).map((entry) => normalizePath(entry.path)));
        const added = entries
            .filter((entry) => !known.has(normalizePath(entry.path)))
            .map((entry) => ({path: entry.path, name: entry.name, isDirectory: entry.isDirectory}));

        if (added.length === 0) return;

        const next = {...current, favorites: [...(current.favorites ?? []), ...added]};
        setSettings(next);
        await saveSettings(next);
        setSettingsVersion((value) => value + 1);
    }, []);

    /** Drops the selected paths from the overview's Favorites panel. */
    const removeFavoritePaths = useCallback(async (paths: string[]) => {
        const current = settingsRef.current;
        if (!current) return;

        const remove = new Set(paths.map(normalizePath));
        const favorites = (current.favorites ?? []).filter((entry) => !remove.has(normalizePath(entry.path)));
        if (favorites.length === (current.favorites ?? []).length) return;

        const next = {...current, favorites};
        setSettings(next);
        await saveSettings(next);
        setSettingsVersion((value) => value + 1);
    }, []);

    const clearTrayItems = useCallback(() => setTrayItems([]), []);

    const clipboardSequence = useRef(-1);

    /** Replaces the clipboard section with exactly what the system clipboard holds now. */
    const applyClipboard = useCallback((files: ClipboardFiles) => {
        setClipboardItems(files.entries.map((entry) => ({
            path: entry.path,
            name: entry.name,
            isDirectory: entry.isDirectory,
        })));
        setClipboardMove(files.move);

        if (files.entries.length > 0)
            showTray();
    }, [showTray]);

    const refreshClipboard = useCallback(async () => {
        if (!Native.available) return;

        try {
            const files = await getClipboardFiles();
            clipboardSequence.current = files.sequence;
            applyClipboard(files);
        } catch {
            // Another app may hold the clipboard; the next poll tries again.
        }
    }, [applyClipboard]);

    /** Explicitly writes selected tray entries to the system clipboard. */
    const copyTrayToClipboard = useCallback(async (paths: string[]) => {
        if (paths.length === 0) return;

        if (await copyPaths(paths, false))
            await refreshClipboard();
    }, [refreshClipboard]);

    const trayRef = useRef(trayItems);
    trayRef.current = trayItems;
    const trayVisibleRef = useRef(trayVisible);
    trayVisibleRef.current = trayVisible;
    const trayAutoShown = useRef(false);

    // The tray opens for a drag when the setting allows it, and closes again if the drag ended
    // without leaving anything in it. A manual toggle keeps it open whether or not it is empty.
    useEffect(() => {
        const auto = settings?.trayAutoShow ?? configDefaults().trayAutoShow;

        const showForDrag = (transfer: DataTransfer | null) => {
            if (!auto || !isPathDrag(transfer))
                return;

            if (!trayVisibleRef.current)
                trayAutoShown.current = true;

            showTray();
        };

        const onDragStart = (event: DragEvent) => showForDrag(event.dataTransfer);
        const onDragEnter = (event: DragEvent) => showForDrag(event.dataTransfer);

        const finish = () => {
            if (!trayAutoShown.current)
                return;

            // The drop handler runs before its state lands, so the emptiness is checked a moment later.
            window.setTimeout(() => {
                if (trayAutoShown.current && trayRef.current.length === 0)
                    setTrayVisible(false);

                trayAutoShown.current = false;
            }, 300);
        };

        const onDrop = () => finish();
        const onDragEnd = () => finish();
        const onDragLeave = (event: DragEvent) => {
            if (event.relatedTarget === null)
                finish();
        };

        window.addEventListener("dragstart", onDragStart);
        window.addEventListener("dragenter", onDragEnter);
        window.addEventListener("drop", onDrop);
        window.addEventListener("dragend", onDragEnd);
        window.addEventListener(PathDragEndEvent, finish);
        document.addEventListener("dragleave", onDragLeave);

        return () => {
            window.removeEventListener("dragstart", onDragStart);
            window.removeEventListener("dragenter", onDragEnter);
            window.removeEventListener("drop", onDrop);
            window.removeEventListener("dragend", onDragEnd);
            window.removeEventListener(PathDragEndEvent, finish);
            document.removeEventListener("dragleave", onDragLeave);
        };
    }, [showTray, settings?.trayAutoShow]);

    // Dropping a file or path outside an explicit drop target must never navigate the page to it.
    // WebKitGTK otherwise replaces the interface with the dropped file's contents or a directory
    // listing; the file list, title tabs and tray handle the paths themselves.
    useEffect(() => {
        const blockPageDrop = (event: globalThis.DragEvent) => {
            const transfer = event.dataTransfer;
            if (!transfer)
                return;

            if (event.type === "drop" || isPathDrag(transfer))
                event.preventDefault();
        };

        window.addEventListener("dragenter", blockPageDrop);
        window.addEventListener("dragover", blockPageDrop);
        window.addEventListener("drop", blockPageDrop);
        return () => {
            window.removeEventListener("dragenter", blockPageDrop);
            window.removeEventListener("dragover", blockPageDrop);
            window.removeEventListener("drop", blockPageDrop);
        };
    }, []);

    /** Drops tray entries that were moved away by a paste, so a cut does not leave stale rows. */
    const pruneTray = useCallback(async () => {
        const items = trayRef.current;

        if (items.length > 0) {
            const entries = await inspectPaths(items.map((item) => item.path));
            const existing = new Set(entries.filter((entry) => entry.exists).map((entry) => entry.path));

            setTrayItems((current) => current.filter((item) => existing.has(item.path)));
        }

        await refreshClipboard();
    }, [refreshClipboard]);

    /**
     * A paste may have moved entries out of another tab, so every listing is refreshed rather than
     * only the folder that received the paste. The bumped token also drops stale selections.
     */
    const pasteFinished = useCallback(() => {
        void pruneTray();
        setVisibilityVersion((version) => version + 1);
        refreshAll();
    }, [pruneTray, refreshAll]);

    const toggleTray = useCallback(() => {
        trayAutoShown.current = false;

        if (trayVisible) {
            setTrayVisible(false);
            return;
        }

        showTray();
    }, [showTray, trayVisible]);

    const transferTo = useCallback(async (paths: string[], target: string, move: boolean) => {
        const result = await transferPaths(paths, target, move);

        // Closing the protected-path dialog is a decision, not a failure.
        if (result.cancelled)
            return;

        if (!result.ok) {
            void showMessage(result.error ?? t("the_files_could_not_be_transferred"));
            return;
        }

        if (move)
            removeTrayItems(paths);

        setVisibilityVersion((version) => version + 1);
        refreshAll();
        void refreshClipboard();

        // A drop from the tray leaves its result selected and in view, the way a paste does. Only
        // when the folder that received it is the one on screen: a drop into a subfolder or onto
        // another tab has already moved the eye there.
        const {tabs, activeId, activePane} = stateRef.current;
        const focused = tabs.find((tab) => tab.id === focusedTabIdOf({tabs, activeId, activePane}));

        if (focused && result.created.length > 0 && samePath(folderOf(focused), target)) {
            selectRequestToken.current += 1;
            setSelectRequest({
                directory: target,
                paths: result.created,
                token: selectRequestToken.current
            });
        }
    }, [refreshAll, refreshClipboard, removeTrayItems]);

    // The tray window sends its button and drop actions here, where the tray state and the
    // listing operations live, so both windows stay in step.
    useEffect(() => {
        if (!Native.available)
            return;

        return onPing<TrayAction>("tray.action", (action) => {
            switch (action.type) {
                case "close":
                    trayAutoShown.current = false;
                    setTrayVisible(false);
                    break;
                case "add":
                    void addTrayPaths(action.paths ?? []);
                    break;
                case "remove":
                    removeTrayItems(action.paths ?? []);
                    break;
                case "clear":
                    clearTrayItems();
                    break;
                case "copy":
                    void copyTrayToClipboard(action.paths ?? []);
                    break;
                case "drag-active":
                    // The pointer reached this separate window, so the auto-shown tray must not
                    // close merely because the drag left the main window for it.
                    trayAutoShown.current = false;
                    break;
                case "transfer": {
                    const paths = action.paths ?? [];
                    const target = action.target ?? "";
                    if (paths.length > 0 && target)
                        void transferTo(paths, target, action.move !== false);
                    break;
                }
            }
        });
    }, [addTrayPaths, removeTrayItems, clearTrayItems, copyTrayToClipboard, transferTo]);

    useEffect(() => {
        if (!Native.available) return;

        let fetching = false;
        let again = false;
        let seeded = false;

        const refresh = async () => {
            if (fetching) {
                again = true;
                return;
            }

            fetching = true;

            try {
                const next = await listTasks();

                // Open for a new operation and again when one finishes or fails. Progress updates do
                // not change the state, so they cannot keep re-opening a panel the user just closed.
                const stateChanged = seeded && next.some((task) => {
                    const previous = tasksRef.current.find((old) => old.id === task.id);
                    return !previous || previous.state !== task.state;
                });

                tasksRef.current = next;
                setTasks(next);
                if (stateChanged) setActivityOpen(true);
                seeded = true;
            } catch {
                // A ping that could not be read comes again with the next progress update.
            } finally {
                fetching = false;

                if (again) {
                    again = false;
                    void refresh();
                }
            }
        };

        void refresh();

        // The message only says the list changed; the rows are fetched here.
        return Native.on((evt) => {
            if ((evt as { type?: string }).type === "app.tasks.changed")
                void refresh();
        });
    }, []);

    const clearFinishedTasks = useCallback(() => {
        void clearTasks().then(() => listTasks().then((list) => {
            tasksRef.current = list;
            setTasks(list);
        }, () => undefined));
    }, []);

    const cancelRunningTask = useCallback((id: string) => {
        void cancelTask(id);
    }, []);

    // The rows an operation is changing: the host announces the set, and it is fetched whole, so a
    // row that was marked while the window was busy still gets its badge.
    useEffect(() => {
        if (!Native.available) return;

        const reload = () => {
            void listBusyPaths().then(setBusyPaths, () => undefined);
        };

        reload();
        return onPing<{entries?: BusyPath[]}>("fs.busy.changed", (data) => {
            // The event carries the current set, so marking a row does not need a second call.
            if (data?.entries)
                setBusyPaths(toBusyPaths(data.entries));
            else
                reload();
        });
    }, []);

    // The clipboard section mirrors the system clipboard: copying files in Explorer or in another
    // app puts them there without touching the tray's own entries.
    useEffect(() => {
        if (!Native.available) return;

        let alive = true;

        const poll = async () => {
            // The tray window can hold focus while the main window does not, so the clipboard
            // mirror has to keep polling whenever the tray is visible instead of only while the
            // main page itself is focused. A clipboard that now carries text or an image has no
            // file list and clears the tray's clipboard section on the next poll.
            if (document.hidden || (!document.hasFocus() && !trayVisibleRef.current)) return;

            try {
                const files = await getClipboardFiles();
                if (!alive || files.sequence === clipboardSequence.current) return;

                clipboardSequence.current = files.sequence;
                applyClipboard(files);
            } catch {
                // Another app may hold the clipboard; the next poll tries again.
            }
        };

        const onFocus = () => void poll();
        const timer = window.setInterval(() => void poll(), 1500);

        window.addEventListener("focus", onFocus);
        void poll();

        return () => {
            alive = false;
            window.clearInterval(timer);
            window.removeEventListener("focus", onFocus);
        };
    }, [applyClipboard]);

    /** Runs one history step and reloads the folders it touched. */
    const runHistory = useCallback(async (undo: boolean) => {
        const result = undo ? await undoFileOperation() : await redoFileOperation();

        if (!result.ok) {
            if (result.error && !result.error.startsWith("Nothing to"))
                void showMessage(result.error);

            return;
        }

        setVisibilityVersion((version) => version + 1);
        refreshAll();
    }, [refreshAll]);

    // Turning the Links column on or off changes whether the host reads hard-link counts.
    const lastIncludeLinks = useRef(includeLinks);

    useEffect(() => {
        if (lastIncludeLinks.current === includeLinks) return;

        lastIncludeLinks.current = includeLinks;
        refreshAll();
    }, [includeLinks, refreshAll]);

    /** Applies a view change to one directory. Columns are handled separately. */
    const changeViewFor = useCallback((id: string, change: Partial<DirectoryView>,
                                       saveImmediately = false): Promise<void> => {
        const {tabs} = stateRef.current;
        const tab = tabs.find((item) => item.id === id);
        if (!tab || kindOf(tab) !== "files") return Promise.resolve();

        const folder = folderOf(tab);
        const defaults = settingsRef.current?.defaultView ?? defaultViewSettings();
        const base: DirectoryView = {
            mode: tab.view?.mode ?? defaults.mode,
            iconSize: tab.view?.iconSize || defaults.iconSize || defaultViewSettings().iconSize,
            gridSize: tab.view?.gridSize || defaults.gridSize || defaultViewSettings().gridSize,
            sort: tab.view?.sort ?? defaultViewSettings().sort,
            sortDescending: tab.view?.sortDescending ?? defaultViewSettings().sortDescending,
        };
        const next = {...base, ...change};

        patch(id, () => ({view: next}));

        // Dragging the size slider would otherwise write the database on every pixel.
        if (viewSave.current !== null) {
            window.clearTimeout(viewSave.current);
            viewSave.current = null;
        }
        if (saveImmediately)
            return saveDirectoryView(folder, next).then(() => undefined);

        viewSave.current = window.setTimeout(() => {
            viewSave.current = null;
            void saveDirectoryView(folder, next);
        }, 250);
        return Promise.resolve();
    }, [patch]);

    /** The focused pane's view; the split panes keep their own mode and sizes. */
    const changeView = useCallback((change: Partial<DirectoryView>) => {
        changeViewFor(focusedTabIdOf(stateRef.current), change);
    }, [changeViewFor]);

    /** Columns are window-wide, so every folder changes together. */
    const setColumns = useCallback((columns: string[]) => {
        const current = settingsRef.current;
        if (!current) return;

        const next = {
            ...current,
            defaultView: {...(current.defaultView ?? defaultViewSettings()), columns},
        };

        setSettings(next);
        void saveSettings(next);
    }, []);

    /** The preview panel under the list is window-wide too. */
    const setShowImages = useCallback((value: boolean) => {
        const current = settingsRef.current;
        if (!current) return;

        const next = {
            ...current,
            defaultView: {...(current.defaultView ?? defaultViewSettings()), showImages: value},
        };

        setSettings(next);
        void saveSettings(next);
    }, []);

    const setListPreviews = useCallback((value: boolean) => {
        const current = settingsRef.current;
        if (!current) return;

        const next = {
            ...current,
            defaultView: {...(current.defaultView ?? defaultViewSettings()), listPreviews: value},
        };

        setSettings(next);
        void saveSettings(next);
    }, []);

    /** The categories headings are window-wide, like the preview panel. */
    const setShowListCategories = useCallback((value: boolean) => {
        const current = settingsRef.current;
        if (!current) return;

        const next = {
            ...current,
            defaultView: {
                ...(current.defaultView ?? defaultViewSettings()),
                showListCategories: value,
            },
        };

        setSettings(next);
        void saveSettings(next);
    }, []);

    const setShowGridCategories = useCallback((value: boolean) => {
        const current = settingsRef.current;
        if (!current) return;

        const next = {
            ...current,
            defaultView: {
                ...(current.defaultView ?? defaultViewSettings()),
                showGridCategories: value,
            },
        };

        setSettings(next);
        void saveSettings(next);
    }, []);

    /** The height of that strip, kept after the divider above it is dragged. */
    const setImageStripHeight = useCallback((height: number) => {
        const current = settingsRef.current;
        if (!current) return;

        const next = {
            ...current,
            defaultView: {...(current.defaultView ?? defaultViewSettings()), imageStripHeight: height},
        };

        setSettings(next);
        void saveSettings(next);
    }, []);

    /** The gallery draws the default tile size, so its slider edits that default. */
    const changeGalleryView = useCallback((change: Partial<DirectoryView>) => {
        const current = settingsRef.current;
        if (!current || change.gridSize === undefined) return;

        const next = {
            ...current,
            defaultView: {...(current.defaultView ?? defaultViewSettings()), gridSize: change.gridSize},
        };

        setSettings(next);
        void saveSettings(next);
    }, []);

    /** Adds or removes one entry's tags; the folder index keeps them, so this stays optimistic. */
    const setEntryTagsFor = useCallback((id: string, name: string, tags: string[],
                                         colors?: Record<string, string>) => {
        const tab = stateRef.current.tabs.find((item) => item.id === id);
        if (!tab || kindOf(tab) !== "files" || !tab.listing) return;

        const folder = folderOf(tab);
        const tagColors = colors ? {...tab.listing.tagColors, ...colors} : tab.listing.tagColors;
        const allTags = [...new Set([...tab.listing.allTags, ...tags, ...Object.keys(tagColors)])]
            .sort((left, right) => left.localeCompare(right));

        patch(id, (current) => current.listing
            ? {
                listing: {
                    ...current.listing,
                    tags: {...current.listing.tags, [name]: tags},
                    tagColors,
                    allTags,
                },
            }
            : current);

        void saveTags(folder, name, tags, colors);
    }, [patch]);

    /** A header click sorts by that column, and a second click flips the direction. */
    const sortByFor = useCallback((id: string, column: string) => {
        const tab = stateRef.current.tabs.find((item) => item.id === id);
        if (!tab) return;

        const current = resolveView(tab, settingsRef.current?.defaultView ?? defaultViewSettings());
        // Only the loaded pages are on screen, so sorting them would leave the rest in the old
        // order: the folder is read again from the first page with the new column. The view has
        // to reach the host before that read, or the read answers with the previous order and
        // resets the tab's view; the first click would look like it did nothing.
        void changeViewFor(id, {
            sort: column,
            sortDescending: current.sort === column ? !current.sortDescending : false,
        }, true).catch(() => undefined).then(() => load(id, folderOf(tab), true));
    }, [changeViewFor, load]);

    /**
     * Moves a tab next to another one, which is what dragging a tab does. The group it lands in is
     * the one under the pointer, or none when it was dropped outside every group.
     */
    const moveTab = useCallback((id: string, beforeId: string, after = false, groupId?: string | null) => {
        setTabs((current) => {
            const from = current.findIndex((tab) => tab.id === id);
            if (from < 0 || id === beforeId) return current;

            const moved = groupId === undefined
                ? current[from]
                : {
                    ...current[from],
                    group: groupId ?? undefined,
                    // A tab that joins a group cannot stay pinned.
                    pinned: groupId ? false : current[from].pinned,
                };
            const rest = current.filter((_, index) => index !== from);
            const target = rest.findIndex((tab) => tab.id === beforeId);
            if (target < 0) return current;

            rest.splice(after ? target + 1 : target, 0, moved);
            return rest;
        });
    }, []);

    const reloadPlaces = useCallback(() => {
        void listPlaces().then(setPlaces, () => setPlaces([]));
    }, []);

    /** Puts back the tabs that were open when the window was closed, the first time settings arrive. */
    const restoreOpenTabs = useCallback(async (saved: AppSettings): Promise<boolean> => {
        setSavedGroups(saved.savedTabGroups ?? []);

        const parsed = (saved.openTabs ?? []).map(parseLocation);
        const hasWslPath = parsed.some((location) => location !== null && isWslLocation(location));
        const wslDistros = hasWslPath ? await getWslDistros().catch(() => []) : [];
        // A WSL tab whose distribution is gone (or a build without WSL) is not restored: asking the
        // WSL redirector for it makes Windows offer to install WSL. Null keeps the original indexes
        // for pinned tabs, groups and the active tab.
        const all = parsed.map((location) =>
            location !== null && (!isWslLocation(location) || isWslLocationAvailable(location, wslDistros))
                ? location
                : null);

        if (!all.some((location) => location !== null)) return false;

        // A pinned tab always comes back; the rest only when restoring tabs is on. These stand for
        // the last session, so a path from the host must not take one of them over.
        const pinned = new Set(saved.pinnedTabs ?? []);
        const kept = all.map((location, index) =>
            location !== null && (saved.restoreTabs || pinned.has(index)));
        if (!kept.some(Boolean)) return false;

        const sources = all.map((_, index) => index).filter((index) => kept[index]);
        const opened = sources.map((source) => ({
            ...createTab(all[source]!),
            fresh: false,
            pinned: pinned.has(source),
        }));

        // The saved groups point into the old list; translate them to the tabs that came back.
        const place = new Map(sources.map((source, target) => [source, target]));
        const restored: TabGroup[] = [];

        for (const group of saved.tabGroups ?? []) {
            const members = group.tabs
                .map((source) => place.get(source))
                .filter((target): target is number => target !== undefined && !opened[target].pinned);
            if (members.length === 0) continue;

            restored.push({id: group.id, name: group.name, color: group.color, collapsed: group.collapsed});
            for (const target of members)
                opened[target] = {...opened[target], group: group.id};
        }

        setTabs(opened);
        setGroups(restored);

        let index = Math.min(Math.max(place.get(saved.activeTab ?? 0) ?? 0, 0), opened.length - 1);
        const activeGroup = opened[index].group;
        if (activeGroup && restored.some((group) => group.id === activeGroup && group.collapsed)) {
            const outside = opened.findIndex((tab) => !tab.group
                || !restored.some((group) => group.id === tab.group && group.collapsed));

            if (outside >= 0) index = outside;
        }

        setActiveId(opened[index].id);

        // The folder on screen is read first; the other restored tabs follow once it is painted. Ten
        // tabs used to start ten folder walks at once, while the window was still painting.
        const active = opened[index];
        const first = kindOf(active) === "files" ? load(active.id, folderOf(active), true) : Promise.resolve();

        void first.then(() =>
        {
            for (const tab of opened)
                if (tab !== active && kindOf(tab) === "files")
                    void load(tab.id, folderOf(tab), true);
        });

        return true;
    }, [load]);

    /** Opens the paths the host sent at startup, after the restored tabs when there are any. */
    const flushStartup = useCallback((afterRestored: boolean) => {
        const paths = pendingStartup.current;
        pendingStartup.current = [];
        if (paths.length === 0) return;

        // A retried launch path may already have been opened by an earlier mount.
        const fresh = paths.filter((path) => !OpenedStartupPaths.has(path));
        for (const path of paths)
            if (!fresh.includes(path))
                acknowledgeStartup(path);

        if (fresh.length === 0) return;

        const {tabs: current} = stateRef.current;

        // With nothing restored, the untouched first tab can show the path instead of staying empty.
        if (!afterRestored && current.length === 1 && current[0].fresh) {
            openLocation(current[0].id, fresh[0]);
            acknowledgeStartup(fresh[0]);
            for (const path of fresh.slice(1)) {
                openFiles(path, true, false);
                acknowledgeStartup(path);
            }
            return;
        }

        // The restored tabs set their own focus, so the last path gets it once that has settled.
        const last = fresh.map((path) => {
            const id = openFiles(path, true, false);
            acknowledgeStartup(path);
            return id;
        }).at(-1);
        if (last) setTimeout(() => setActiveId(last), 0);
    }, [openFiles, openLocation]);

    const reloadSettings = useCallback(() => {
        void getSettings().then((settings) => {
            setSettings(settings);
            setRecentLimit(settings.recentLimit);
            reloadVisibility();

            const visibilityKey = `${settings.showHidden ?? ""}|${settings.hideDotfiles ?? ""}`;
            if (lastVisibilityKey.current !== null && lastVisibilityKey.current !== visibilityKey) {
                setVisibilityVersion((version) => version + 1);
                refreshAll();
            }
            lastVisibilityKey.current = visibilityKey;

            const keys = resolveShortcuts(settings.shortcuts);
            setShortcuts(keys);
            setClickModifier(firstShortcut(keys, "openInNewTab"));
            setSettingsVersion((current) => current + 1);

            if (!restored.current) {
                restored.current = true;
                void restoreOpenTabs(settings).then(
                    (afterRestored) => flushStartup(afterRestored),
                    () => flushStartup(false),
                );
            }
        }, () => {
            // Without settings the tabs are unknown, but a startup path must not be lost.
            setRecentLimit(10);
            restored.current = true;
            flushStartup(false);
        });
    }, [flushStartup, refreshAll, reloadVisibility, restoreOpenTabs]);

    const reloadRecent = useCallback(() => {
        void listRecent().then(setRecent, () => setRecent([]));
    }, []);

    // The host announces every recorded history change, so recent/frequent stay in step whether
    // the change came from navigation, an opened file or another surface.
    useEffect(() => onPing("history.changed", () => {
        reloadRecent();
        setHistoryVersion((version) => version + 1);
    }), [reloadRecent]);

    const reloadDrives = useCallback(() => {
        void listDrives().then(setDrives, () => setDrives([]));
    }, []);

    // Network discovery finishes after the first paint; refresh the storage list when it changes.
    useEffect(() => {
        if (!Native.available) return;

        return Native.on((event) => {
            if ((event as {type?: string}).type === "fs.drives.changed")
                reloadDrives();
        });
    }, [reloadDrives]);

    // The host keeps the tab locations, so the next launch can put the same tabs back. Pinned tabs
    // and their groups are kept even when restoring tabs is off; that is the setting they ignore.
    const visibleTabs = tabs.filter((tab) => !tab.hidden);
    const openLocations = visibleTabs.map(locationOf);
    const activeIndex = Math.max(visibleTabs.findIndex((tab) => tab.id === activeId), 0);
    const pinnedPlaces = visibleTabs.map((tab, index) => tab.pinned ? index : -1).filter((index) => index >= 0);
    const groupPlaces = groups.map((group) => ({
        id: group.id,
        name: group.name,
        color: group.color,
        collapsed: group.collapsed,
        tabs: visibleTabs.map((tab, index) => tab.group === group.id ? index : -1).filter((index) => index >= 0),
    })).filter((group) => group.tabs.length > 0);
    const openTabsKey = JSON.stringify([openLocations, activeIndex, pinnedPlaces, groupPlaces, savedGroups]);

    useEffect(() => {
        if (!settings) return;

        // With restoring off, nothing pinned, no groups and nothing saved there is nothing to write.
        const saved = (settings.pinnedTabs?.length ?? 0) > 0
            || (settings.tabGroups?.length ?? 0) > 0
            || (settings.savedTabGroups?.length ?? 0) > 0;
        if (!settings.restoreTabs && !saved && pinnedPlaces.length === 0 && groupPlaces.length === 0
            && savedGroups.length === 0)
            return;

        const timer = setTimeout(
            () => void saveOpenTabs(openLocations, activeIndex, pinnedPlaces, groupPlaces, savedGroups),
            700);
        return () => clearTimeout(timer);
    }, [openTabsKey, settings?.restoreTabs]);

    useEffect(() => {
        // The first tab is the overview; a path the host sends at startup takes it over instead of
        // opening a second, empty tab. A files tab would load its folder right away.
        const {tabs: current, activeId: currentActive} = stateRef.current;
        const first = current.find((tab) => tab.id === currentActive);

        // A fresh files tab has not loaded anything yet. A restored tab loads itself, and a startup
        // path has already taken the tab over; refreshing it with the default folder would undo that.
        if (first && first.fresh && kindOf(first) === "files")
            void load(first.id, folderOf(first), true);

        const startup = bootstrapped();
        if (!startup?.places)
            reloadPlaces();
        reloadSettings();
        if (!startup?.drives)
            reloadDrives();
    }, [load, reloadPlaces, reloadSettings, reloadDrives]);

    // The footer's build line comes from the host. This runs once on mount: a rejection used to
    // leave the footer stuck on "browser preview", and a later failure from the mount effect above
    // could overwrite a good answer with null. A failed request now keeps retrying with backoff and
    // never clears what was already shown.
    useEffect(() => {
        const info = bootstrapped()?.info;
        if (info && info.platform !== "web")
            return;

        let alive = true;
        let timer: number | undefined;

        const load = (attempt: number) => {
            void getAppInfo().then((info) => {
                if (!alive) return;

                if (info.platform === "web") {
                    // A real desktop answer is never replaced by the browser stub; keep checking in
                    // case the page was loaded just before the desktop shell attached.
                    setAppInfo((current) => current && current.platform !== "web" ? current : info);
                    timer = window.setTimeout(() => load(attempt + 1), AppInfoRetryMaxMs);
                    return;
                }

                setAppInfo(info);
            }, () => {
                if (!alive) return;

                const delay = Math.min(300 * 2 ** Math.min(attempt, 4), AppInfoRetryMaxMs);
                timer = window.setTimeout(() => load(attempt + 1), delay);
            });
        };

        load(0);
        return () => {
            alive = false;
            if (timer !== undefined) window.clearTimeout(timer);
        };
    }, []);

    // The footer shows a dot when a newer build is published; the backend caches the answer.
    useEffect(() => {
        // A successful bootstrap owns the initial answer, including the explicit null that means
        // the 200 ms probe was still running; only a failed bootstrap asks update.status here.
        if (!bootstrapped())
            void getUpdateStatus().then(setUpdate, () => setUpdate(null));

        if (!Native.available) return;

        return onPing("update.checked", () => {
            void getUpdateStatus().then(setUpdate, () => setUpdate(null));
        });
    }, []);

    // Pairing requests from another device, and the code this device's own pairing shows.
    useEffect(() => {
        if (!Native.available) return;

        const offRequest = onPing<{ requestId?: string; deviceName?: string; code?: string }>("share.pair.request", (data) => {
            if (data.requestId && data.code)
                setSharePair({requestId: data.requestId, deviceName: data.deviceName ?? "", code: data.code});
        });

        const offCode = onPing<{ code?: string }>("share.pair.code", (data) => {
            if (data.code)
                void showMessage(t("pairing_code_code", {code: data.code}));
        });

        const offResult = onPing<{ ok?: boolean; error?: string }>("share.pair.result", (data) => {
            if (data.ok === false)
                void showMessage(data.error ?? t("pairing_failed"));
        });

        return () => {
            offRequest();
            offCode();
            offResult();
        };
    }, [t]);

    // Free space changes while the app runs; keep the bars honest without asking for a refresh.
    useEffect(() => {
        const timer = setInterval(() => {
            if (!document.hidden) reloadDrives();
        }, 30_000);
        return () => clearInterval(timer);
    }, [reloadDrives]);

    // The recent list and the volumes change while the app runs; refresh them when the overview shows.
    useEffect(() => {
        if (kind !== "home") return;

        if (!initialHomeHandled.current) {
            initialHomeHandled.current = true;
            const startup = bootstrapped();
            if (!startup?.recent?.entries)
                reloadRecent();
            if (!startup?.drives?.drives)
                reloadDrives();
            return;
        }

        reloadRecent();
        reloadDrives();
    }, [kind, active.id, reloadRecent, reloadDrives]);

    // A lock badge on an archive arrives after the listing, once the host has opened it in the
    // background; opening a large container must never hold the folder back. This subscription is
    // made before `app.ready`, because the host flushes whatever waited for the page right after it.
    useEffect(() => {
        if (!Native.available) return;

        return onPing<{ path?: unknown }>("fs.archive.encrypted", (data) => {
            if (typeof data?.path !== "string") return;

            const path = data.path;

            void fetchEncrypted(path).then((encrypted) => {
                if (Object.keys(encrypted).length === 0) return;

                // The event can beat the listing into state (a cold disk is much slower than the
                // worker); keep it so the rows that arrive next still get their lock.
                rememberEncryption(pendingEncryption.current, path, encrypted);

                setTabs((current) => {
                    if (!current.some((tab) => tab.listing?.path === path))
                        return current;

                    return current.map((tab) => {
                        if (tab.listing?.path !== path)
                            return tab;

                        let changed = false;
                        const entries = tab.listing.entries.map((entry) => {
                            if (entry.isEncrypted || encrypted[entry.name] !== true)
                                return entry;

                            changed = true;
                            return {...entry, isEncrypted: true};
                        });

                        return changed ? {...tab, listing: {...tab.listing, entries}} : tab;
                    });
                });
            }, () => undefined);
        });
    }, []);

    // The host pushes a path for command-line arguments and for a second launch (single instance).
    // It waits for `app.ready` first, because sending to a web view that is still loading crashes it.
    useEffect(() => {
        if (!Native.available) return;

        const unsubscribe = Native.on((evt) => {
            if ((evt as { type?: string }).type !== "app.resume") return;

            // The host just brought a frozen or reloaded page back to show the window. Clear any
            // stale inactive state immediately, so entry animations (the page shell above all)
            // cannot stay paused at their first frame while the ready handshake is still pending.
            resumeActivity();

            // The host holds pushes until this answers: a frozen page replies at once, a dropped
            // one after it has mounted again.
            window.setTimeout(() => Native.send({type: "app.ready"}), 200);
        });

        Native.send({type: "app.ready"});
        return unsubscribe;
    }, []);

    // A path from the command line or a second launch; the ping carries no path, so the host hands
    // it over when asked.
    useEffect(() => {
        if (!Native.available) return;

        return onPing<{ path?: unknown; startup?: unknown }>("app.navigate", (data) => {
            if (typeof data?.path !== "string") return;

            const target = data.path;
            const {tabs: current} = stateRef.current;
            const isStartup = data.startup === true;

            // The settings decide whether there are tabs to restore; until then a startup path
            // waits here so it can be added after them rather than replacing one.
            if (isStartup && OpenedStartupPaths.has(target)) {
                acknowledgeStartup(target);
                return;
            }

            if (isStartup && !restored.current) {
                if (!pendingStartup.current.includes(target))
                    pendingStartup.current.push(target);
                return;
            }

            if (isStartup && current.length === 1 && current[0].fresh)
                openLocation(current[0].id, target);
            else if (viewKind(target))
                // A built-in page asked for from outside (the tray, a yafm:// link) replaces the
                // focused page instead of opening a tab that cannot load a folder.
                openLocation(focusedTabIdOf(stateRef.current), target);
            else
                openFiles(target, true, false);

            if (isStartup) acknowledgeStartup(target);
        });
    }, [openLocation, openFiles]);

    // Folder sizes and counts are measured in the background. The host only pings the folder; the
    // numbers are fetched over the data plane, so a burst of measurements never travels through the
    // window's message channel.
    useEffect(() => {
        if (!Native.available) return;

        return onPing<{ path?: unknown }>("fs.measure", (data) => {
            if (typeof data?.path !== "string") return;

            const path = data.path;

            void fetchMeasurements(path).then(({sizes, counts}) => {
                if (Object.keys(sizes).length > 0) {
                    // The measurement can arrive before this folder's listing is in state; keeping
                    // it also lets that listing pick the numbers up when it is patched.
                    rememberMeasurement(measuredSizes.current, path, sizes);

                    setTabs((current) => {
                        // Every tab showing this folder gets the numbers: two views of the same
                        // folder must not disagree just because only the first one was patched.
                        if (!current.some((tab) => tab.listing?.path === path))
                            return current;

                        return current.map((tab) => tab.listing?.path === path
                            ? {...tab, listing: {...tab.listing, folderSizes: {...tab.listing.folderSizes, ...sizes}}}
                            : tab);
                    });
                }

                if (Object.keys(counts).length > 0) {
                    rememberMeasurement(measuredCounts.current, path, counts);

                    setTabs((current) => {
                        if (!current.some((tab) => tab.listing?.path === path))
                            return current;

                        return current.map((tab) => tab.listing?.path === path
                            ? {...tab, listing: {...tab.listing, counts: {...tab.listing.counts, ...counts}}}
                            : tab);
                    });
                }
            }, () => undefined);
        });
    }, []);

    // Global shortcuts; a field that has the focus keeps the keys to itself.
    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (isTyping(event.target)) return;

            // The mouse-style back and forward keys are handled directly, whatever the settings say.
            if (event.key === "BrowserBack") {
                event.preventDefault();
                goBack();
                return;
            }

            if (event.key === "BrowserForward") {
                event.preventDefault();
                goForward();
                return;
            }

            if (event.key === "Escape" && find.open) {
                event.preventDefault();
                resetFind();
                return;
            }

            const combo = comboOf(event);

            if (comboMatches(shortcuts, "closeTab", combo)) {
                event.preventDefault();
                closeTab(focusedTabIdOf(stateRef.current));
            }

            if (comboMatches(shortcuts, "newTab", combo)) {
                event.preventDefault();
                openFiles();
            }

            if (comboMatches(shortcuts, "reopenTab", combo)) {
                event.preventDefault();
                reopenTab();
            }

            if (comboMatches(shortcuts, "goBack", combo)) {
                event.preventDefault();
                goBack();
            }

            if (comboMatches(shortcuts, "goForward", combo)) {
                event.preventDefault();
                goForward();
            }

            if (comboMatches(shortcuts, "goUp", combo)) {
                event.preventDefault();
                goUp();
            }

            if (comboMatches(shortcuts, "find", combo)) {
                event.preventDefault();
                if (kind === "files") openFind();
                else openViewFind();
            }

            if (comboMatches(shortcuts, "location", combo)) {
                event.preventDefault();
                setLocationFocus((token) => token + 1);
            }

            if (comboMatches(shortcuts, "home", combo)) {
                event.preventDefault();

                const home = places.find((place) => place.kind === "home")?.path;
                if (home)
                    navigate(home);
            }

            if (comboMatches(shortcuts, "iconsView", combo)) {
                event.preventDefault();
                if (kind === "files") changeView({mode: "grid"});
            }

            if (comboMatches(shortcuts, "detailsView", combo)) {
                event.preventDefault();
                if (kind === "files") changeView({mode: "list"});
            }

            if (comboMatches(shortcuts, "nextTab", combo)) {
                event.preventDefault();
                cycleTab(1);
            }

            if (comboMatches(shortcuts, "previousTab", combo)) {
                event.preventDefault();
                cycleTab(-1);
            }

            if (comboMatches(shortcuts, "hidden", combo)) {
                event.preventDefault();
                void toggleHiddenFiles().then(applyHiddenVisibility, () => undefined);
            }

            if (comboMatches(shortcuts, "undo", combo)) {
                event.preventDefault();
                void runHistory(true);
            }

            if (comboMatches(shortcuts, "redo", combo)) {
                event.preventDefault();
                void runHistory(false);
            }

            if (comboMatches(shortcuts, "statusCenter", combo)) {
                event.preventDefault();
                setTitlePanel(null);
                setActivityOpen((open) => !open);
            }

            if (comboMatches(shortcuts, "historyPanel", combo)) {
                event.preventDefault();
                setActivityOpen(false);
                setTitlePanel((open) => open === "history" ? null : "history");
            }

            if (comboMatches(shortcuts, "sharePanel", combo)) {
                event.preventDefault();
                setActivityOpen(false);
                setTitlePanel((open) => open === "share" ? null : "share");
            }

            if (comboMatches(shortcuts, "closedTabsPanel", combo)) {
                event.preventDefault();
                setActivityOpen(false);
                setTitlePanel((open) => open === "closedTabs" ? null : "closedTabs");
            }

            if (comboMatches(shortcuts, "viewMenu", combo)) {
                event.preventDefault();
                if (kind === "files") {
                    setActivityOpen(false);
                    setTitlePanel((open) => open === "view" ? null : "view");
                }
            }

            if (comboMatches(shortcuts, "fileTray", combo)) {
                event.preventDefault();
                toggleTray();
            }

            if (comboMatches(shortcuts, "detailsPanel", combo)) {
                event.preventDefault();
                if (kind === "files" || kind === "recycle" || kind === "gallery")
                    setDetailsVisible((visible) => !visible);
            }

            if (comboMatches(shortcuts, "overview", combo)) {
                event.preventDefault();
                setTitlePanel(null);
                setActivityOpen(false);
                openView("home");
            }

            if (comboMatches(shortcuts, "recycleBin", combo)) {
                event.preventDefault();
                setTitlePanel(null);
                setActivityOpen(false);
                openView("recycle");
            }

            if (comboMatches(shortcuts, "gallery", combo)) {
                event.preventDefault();
                setTitlePanel(null);
                setActivityOpen(false);
                openView("gallery");
            }

            if (comboMatches(shortcuts, "settings", combo)) {
                event.preventDefault();
                setTitlePanel(null);
                setActivityOpen(false);
                openView("settings");
            }

            if (comboMatches(shortcuts, "sidebar", combo)) {
                event.preventDefault();
                focusSidebar();
            }

            if (comboMatches(shortcuts, "splitView", combo)) {
                event.preventDefault();
                toggleSplit();
            } else if (!(Object.keys(shortcuts) as ShortcutAction[]).some((action) =>
                    action !== "openInNewTab" && comboMatches(shortcuts, action, combo))
                && kind === "files" && event.key.length === 1 && event.key !== " "
                && !event.ctrlKey && !event.altKey && !event.metaKey) {
                // Typing anywhere in a folder starts a search with that letter; the first hit jumps.
                event.preventDefault();
                startFind(event.key);
            }
        };

        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [shortcuts, kind, find.open, closeTab, reopenTab, openFiles, goBack, goForward, goUp, openFind, openViewFind,
        resetFind, startFind, changeView, cycleTab, navigate, places, refreshAll, runHistory, toggleSplit, openView,
        focusSidebar, toggleTray, applyHiddenVisibility]);

    // Back and forward on the mouse: WebView2 would otherwise walk its own history and reload the app.
    useEffect(() => {
        const onDown = (event: MouseEvent) => {
            if (event.button === 3 || event.button === 8) {
                event.preventDefault();
                goBack();
            } else if (event.button === 4 || event.button === 9) {
                event.preventDefault();
                goForward();
            }
        };

        const swallow = (event: MouseEvent) => {
            if (event.button === 3 || event.button === 4 || event.button === 8 || event.button === 9)
                event.preventDefault();
        };

        window.addEventListener("mousedown", onDown);
        window.addEventListener("mouseup", swallow);
        window.addEventListener("auxclick", swallow);

        return () => {
            window.removeEventListener("mousedown", onDown);
            window.removeEventListener("mouseup", swallow);
            window.removeEventListener("auxclick", swallow);
        };
    }, [goBack, goForward]);

    // WebKitGTK never reports the extra mouse buttons to the page: the native layer sends these
    // instead, so the side buttons navigate the same way they do on Windows.
    useEffect(() => {
        if (!Native.available) return;

        return onPing<{ direction?: string }>("app.navigation", (data) => {
            switch (data?.direction) {
                case "back":
                    goBack();
                    break;
                case "forward":
                    goForward();
                    break;
            }
        });
    }, [goBack, goForward]);

    // Every file tab reports its folder, whichever page is on screen. The overview and pinned
    // sidebar folders watch their own folders too; the host unions the lists, so one surface can no
    // longer replace another's list.
    const watchFolders = useMemo(() => {
        const paths = new Set<string>();

        for (const tab of tabs) {
            if (kindOf(tab) !== "files") continue;

            const folder = folderOf(tab);
            if (!folder || isShareLocation(folder) || isSshLocation(folder)) continue;

            if (isArchiveLocation(folder)) {
                const parent = parentLocation(archiveFile(folder));
                if (parent) paths.add(parent);
            } else {
                paths.add(folder);
            }
        }

        return [...paths];
    }, [tabs]);
    const watchKey = watchFolders.join("\0");

    useEffect(() => {
        if (!Native.available) return;

        const publish = () => Native.send({type: "fs.watch", payload: {paths: watchFolders, owner: "app"}});

        publish();

        // The host cannot check this list: it is the only thing that says which folders are on screen,
        // and one push that never arrives would leave a tab without a watcher until its folder happens
        // to change again. Repeating it costs a few hundred bytes and makes a missed push transient.
        const timer = window.setInterval(publish, 15_000);

        return () => window.clearInterval(timer);
    }, [watchKey, activeId]);

    // The index follows the tab on screen: the folder the user is looking at has its index read
    // before any other work, and its own listing is only written once they have moved on.
    const focusFolder = kindOf(focusedTab) === "files" ? folderOf(focusedTab) : "";
    const focusPath = isShareLocation(focusFolder) || isSshLocation(focusFolder) ? "" : focusFolder;

    useEffect(() => {
        if (!Native.available) return;

        Native.send({type: "fs.focus", payload: {path: focusPath || null}});
    }, [focusPath]);

    /** Re-reads one file tab in place, without clearing the rows already on screen. */
    const refreshTab = useCallback((tab: Tab) => {
        // A tab in the middle of a read is already getting the answer this would ask for, and a
        // pending refresh of its own is what a change during that read schedules.
        if (kindOf(tab) !== "files" || tab.loading) return;

        const folder = folderOf(tab);

        if (folder) void load(tab.id, folder, true);
    }, [load]);

    /** Re-reads the folder of the active tab, without clearing the rows already on screen. */
    const refreshActiveTab = useCallback(() => {
        const {tabs: current, activeId: currentActive} = stateRef.current;
        const tab = current.find((item) => item.id === currentActive);

        if (tab) refreshTab(tab);
    }, [refreshTab]);

    /** Re-reads every file pane on screen: the active tab and the other half of a split view. */
    const refreshVisibleTabs = useCallback(() => {
        const {tabs: current, activeId: currentActive} = stateRef.current;
        const activeTab = current.find((item) => item.id === currentActive);

        if (!activeTab) return;

        refreshTab(activeTab);

        if (activeTab.splitWith) {
            const partner = current.find((item) => item.id === activeTab.splitWith);

            if (partner) refreshTab(partner);
        }
    }, [refreshTab]);

    // The tab that comes on screen is read again: what changed while it was in the background is on
    // the disk, not in its listing, and the watcher does not report everything that happened while
    // the window was away.
    const refreshedAt = useRef(new Map<string, number>());
    const revalidatedAt = useRef(0);
    const previousTab = useRef(activeId);

    useEffect(() => {
        if (previousTab.current === activeId) return;

        previousTab.current = activeId;

        // Flipping through tabs must not start a walk per keystroke.
        const now = Date.now();

        if (now - (refreshedAt.current.get(activeId) ?? 0) < 1000) return;
        refreshedAt.current.set(activeId, now);

        refreshActiveTab();
    }, [activeId, refreshActiveTab]);

    // Coming back to the window is the other moment a listing can be behind: the app may have been
    // covered, minimized or in the tray while something wrote into the folder, and a covered window
    // regains focus without changing visibility. Re-read the visible panes once per return.
    useEffect(() => {
        if (!Native.available) return;

        const revalidate = () => {
            if (document.visibilityState !== "visible") return;

            const now = Date.now();
            if (now - revalidatedAt.current < 500) return;
            revalidatedAt.current = now;
            refreshVisibleTabs();
        };

        document.addEventListener("visibilitychange", revalidate);
        window.addEventListener("focus", revalidate);

        return () => {
            document.removeEventListener("visibilitychange", revalidate);
            window.removeEventListener("focus", revalidate);
        };
    }, [refreshVisibleTabs]);

    // A share or SSH folder has no local watcher: nothing tells the window that the folder changed,
    // so it is read again on a timer instead. The tab on screen is followed closely; the ones behind
    // it are only kept from going stale, since every read costs the network.
    useEffect(() => {
        if (!Native.available) return;

        const refreshRemote = (activeOnly: boolean) => {
            if (document.hidden) return;

            const {tabs: current, activeId: currentActive} = stateRef.current;

            for (const tab of current) {
                if (kindOf(tab) !== "files" || tab.loading || (activeOnly && tab.id !== currentActive))
                    continue;

                const folder = folderOf(tab);

                if (folder && (isShareLocation(folder) || isSshLocation(folder)))
                    void load(tab.id, folder, true);
            }
        };

        const onScreen = window.setInterval(() => refreshRemote(true), 5000);
        const behind = window.setInterval(() => refreshRemote(false), 30000);

        return () => {
            window.clearInterval(onScreen);
            window.clearInterval(behind);
        };
    }, [load]);

    /**
     * Repaints the rows a write changed, in every tab showing their folder. Answers whether every one
     * of them was a row that tab already holds: a new name, or a row that is not paged in yet, is left
     * to the folder read that follows instead.
     */
    const patchEntries = useCallback((folder: string, stats: EntryStat[]) => {
        let complete = true;

        for (const tab of stateRef.current.tabs) {
            const listing = tab.listing;

            if (kindOf(tab) !== "files" || !listing || !samePath(listing.path, folder))
                continue;

            if (!stats.every((stat) => listing.entries.some((entry) => samePath(entry.fullPath, stat.path)))) {
                complete = false;
                continue;
            }

            const view = resolveView(tab, viewDefaults);

            patch(tab.id, (current) => {
                const latest = current.listing;

                if (!latest)
                    return {};

                const entries = [...latest.entries];
                let touched = false;

                for (const stat of stats) {
                    const at = entries.findIndex((entry) => samePath(entry.fullPath, stat.path));

                    if (at < 0)
                        continue;

                    const row = entries[at];
                    // A folder's own size is measured, so only its times and marks come from the stat.
                    const size = stat.isDirectory ? row.size : stat.size;

                    if (size === row.size && row.modified === stat.modified && row.created === stat.created
                        && row.isHidden === stat.isHidden && row.isSystem === stat.isSystem)
                        continue;

                    const renewed = {
                        ...row,
                        size,
                        modified: stat.modified,
                        created: stat.created,
                        isHidden: stat.isHidden,
                        isSystem: stat.isSystem,
                    };

                    entries.splice(at, 1);

                    // A name order never moves a row a write did not rename, so it goes back where
                    // it was; any other order puts it where the host would have.
                    if (view.sort === "name") {
                        entries.splice(at, 0, renewed);
                    } else {
                        entries.splice(placeOf(entries, renewed, view), 0, renewed);

                        // A page that arrives later follows the host's order, which no longer matches
                        // this list exactly, so the rows are put back in order as they come in.
                        if ((latest.total ?? 0) > entries.length)
                            resorted.current.add(tab.id);
                    }

                    touched = true;
                }

                // The new signature tells the list its row cache is stale.
                return touched ? {listing: {...latest, entries, signature: latest.signature + 1}} : {};
            });
        }

        return complete;
    }, [patch, viewDefaults]);

    // A change in a folder on screen refreshes every tab showing it in place, so two tabs at the
    // same path never disagree about an entry that was just deleted, renamed or created.
    useEffect(() => {
        if (!Native.available) return;

        return onPing<{ path?: string; entries?: EntryStat[] }>("fs.changed", (data) => {
            if (typeof data?.path !== "string") return;

            const changed = data.path;

            // A write to a file's own content leaves the list alone. Painting those rows from the
            // numbers the host just read costs no walk and no index write, which is what makes a
            // folder that something keeps writing into cheap to follow.
            if (data.entries && data.entries.length > 0 && patchEntries(changed, data.entries))
                return;

            const targets = stateRef.current.tabs
                .filter((tab) => kindOf(tab) === "files" && samePath(folderOf(tab), changed));
            // An archive tab shows a virtual path, so a change to the archive file itself is found
            // by comparing the file, not the listing path. Re-read the archive when it changes.
            const archives = stateRef.current.tabs.filter((tab) => {
                const folder = folderOf(tab);
                return kindOf(tab) === "files" && folder.length > 0
                    && isArchiveLocation(folder) && samePath(archiveFile(folder), changed);
            });

            if (targets.length === 0 && archives.length === 0) return;

            // Only the icons of this folder can be stale; the rest of the cache — and the shell work
            // behind every other row — stays.
            refreshIconCache(changed);

            for (const tab of archives) {
                const latest = stateRef.current.tabs.find((item) => item.id === tab.id);
                const folder = latest ? folderOf(latest) : "";

                if (!latest || kindOf(latest) !== "files" || latest.loading
                    || !isArchiveLocation(folder) || !samePath(archiveFile(folder), changed))
                    continue;

                void load(tab.id, folder, true);
            }

            if (targets.length === 0) return;

            // Whatever the window already answered for this folder predates the change; the read
            // below is the one that replaces it.
            forgetListing(changed);

            // The entries refresh right away; asking for sizes here also queues the new folders for
            // a background measurement instead of leaving them unsized until the folder is reopened.
            void listDirectory(changed, true, includeLinks, 0, undefined, undefined, true)
                .then((listing) => {
                    // A read that started before this change may still be in flight. Painting after
                    // it is what keeps the change from being overwritten a moment later.
                    const paint = async (id: string) => {
                        const running = reads.current.get(id);

                        if (running)
                            await running;

                        const latest = stateRef.current.tabs.find((item) => item.id === id);

                        if (!latest || kindOf(latest) !== "files" || !latest.listing
                            || !samePath(latest.listing.path, listing.path))
                            return;

                        // The rows the user already scrolled through stay; only what the read
                        // changed is renewed, so the view is never thrown back to the first page.
                        patch(id, () => ({
                            listing: withMeasurements(
                                mergeListing(latest.listing, listing, resolveView(latest, viewDefaults))),
                        }));
                    };

                    for (const tab of targets)
                        void paint(tab.id);
                }, () => undefined);
        });
    }, [includeLinks, load, patch, patchEntries, viewDefaults, withMeasurements]);

    const canBack = active.index > 0;
    const canForward = active.index < active.history.length - 1;

    /** One file pane; the split view renders the same component twice with different tabs. */
    const filePane = (tab: Tab, primary: boolean) => {
        // Each pane keeps its own mode, sizes and sort; columns stay window-wide.
        const tabView = resolveView(tab, viewDefaults);
        const archiveCapabilities = tab.listing?.archive ?? null;
        const archive = archiveCapabilities?.isArchive === true;
        const archiveWritable = archive && archiveCapabilities?.writable === true;

        return (
            <FileList
            platform={appInfo?.platform}
                busyPaths={busyPaths}
                confirmDelete={settings?.confirmDelete ?? configDefaults().confirmDelete}
                cutPaths={cutPaths}
                previewVideoAudio={settings?.previewVideoAudio ?? configDefaults().previewVideoAudio}
                previewVideoAutoplay={settings?.previewVideoAutoplay ?? configDefaults().previewVideoAutoplay}
                showDetails={false}
                onPreviewInfo={primary ? setPrimaryPreview : setSecondaryPreview}
                onActivate={() => setActivePane(primary ? "primary" : "secondary")}
                enableShortcuts={!splitActive || (primary ? activePane === "primary" : activePane === "secondary")}
                error={tab.error}
                find={tab.id === focusedTab.id
                    ? {...find, currentPath: findCurrent < 0 ? null : findHits[findCurrent]}
                    : undefined}
                selectMatchesToken={tab.id === focusedTab.id ? selectMatchesToken : 0}
                selectRequest={tab.id === focusedTab.id ? selectRequest : null}
                imageStripHeight={imageStripHeight}
                listing={tab.listing}
                loading={tab.loading}
                onImageStripHeight={setImageStripHeight}
                readOnly={(archive && !archiveWritable) || isShareLocation(tab.listing?.path ?? "")
                    || isSshLocation(tab.listing?.path ?? "")}
                onOpen={(path, newTab) => {
                    if (newTab) openFiles(path);
                    else void load(tab.id, path);
                }}
                onOpenFile={(file, newTab) => {
                    if (isShareLocation(file)) {
                        void openSharedFile(file).catch((error) => void showMessage(errorText(error)));
                        return;
                    }

                    if (isSshLocation(file)) {
                        void openSshFile(file).catch((error) => void showMessage(errorText(error)));
                        return;
                    }

                    if (isArchivePath(file)) {
                        void (async () => {
                            // Only a file the system already routes to this app opens in its own
                            // archive tab. Another registered default, such as Unity for a
                            // .unitypackage, keeps receiving the file through the shell.
                            const opensHere = isForcedArchivePath(file)
                                || await isSystemDefaultOpener(file);

                            if (!opensHere) {
                                void openFile(file);
                                return;
                            }

                            if (newTab) openFiles(file);
                            else await load(tab.id, file);
                        })();
                        return;
                    }

                    if (isArchiveLocation(file)) {
                        void (async () => {
                            let result = await extractArchiveEntry(file, archiveEncodingRef.current,
                                archivePasswordFor(file));

                            if (!result.path && archiveNeedsPassword(result.errorStatus)) {
                                const archive = archiveFile(file);
                                const stored = getArchivePassword(archive);
                                if (stored) clearArchivePassword(archive);
                                const typed = await requestArchivePassword(archive, !!stored);

                                if (typed) {
                                    result = await extractArchiveEntry(file, archiveEncodingRef.current, typed);
                                    if (entryOpenProvesArchivePassword(result.path))
                                        void rememberArchivePassword(archive, typed).catch(() => undefined);
                                }
                            }

                            if (result.path) void openFile(result.path);
                            else if (result.error) void showMessage(result.error);
                        })();
                        return;
                    }

                    void openFile(file);
                }}
                onRefresh={() => {
                    const folder = tab.listing?.path;
                    if (folder) refreshFolderTabs(folder);
                }}
                onLoadMore={() => void loadMore(tab.id)}
                onLoadRest={() => void loadAll(tab.id)}
                onEnsureComplete={() => void ensureComplete(tab.id)}
                onRename={renameInListings}
                onSelectionCountChange={primary ? reportPrimarySelection : reportSecondarySelection}
                onSetTags={(name, tags, colors) => setEntryTagsFor(tab.id, name, tags, colors)}
                selectionMenuRequest={primary ? selectionMenus.primary : selectionMenus.secondary}
                onSort={(column) => sortByFor(tab.id, column)}
                showSortControls
                onPaste={pasteFinished}
                onClipboardChanged={() => void refreshClipboard()}
                onTransfer={transferTo}
                onAddToTray={(paths) => void addTrayPaths(paths)}
                onAddFavorite={(paths) => void addFavoritePaths(paths)}
                onRemoveFavorite={(paths) => void removeFavoritePaths(paths)}
                favoritePaths={favoritePaths}
                onExtractArchive={(paths, options) => void extractArchivesTo(paths, options)}
                onExtractArchiveEntries={(paths, base) => void extractEntriesTo(paths, base)}
                onOpenAsArchive={(path) => void openAsArchive(path)}
                onAddToStartMenu={(path, scope, pin) => void addToStartMenu(path, scope, pin)}
                openOnSingleClick={settings?.openOnSingleClick ?? configDefaults().openOnSingleClick}
                pendingRename={renameRequest
                && primary === (activePane === "primary")
                && samePath(renameRequest.directory, tab.listing?.path ?? "")
                    ? renameRequest.path
                    : null}
                pendingRenameToken={renameRequest?.token ?? 0}
                refreshToken={visibilityVersion}
                shortcuts={shortcuts}
                showCheckboxes={settings?.showCheckboxes ?? configDefaults().showCheckboxes}
                showImages={showImages}
                listPreviews={listPreviews}
                view={tabView}
            />
        );
    };

    const findBar = find.open && (<FindBar
            current={findCurrent}
            focusToken={findFocus}
            matchCase={find.matchCase}
            mode={find.mode}
            onClose={resetFind}
            onMatchCase={() => setFind((current) => ({...current, matchCase: !current.matchCase}))}
            onMode={() => setFind((current) => ({
                ...current,
                mode: current.mode === "dim" ? "hide" : "dim",
            }))}
            onNext={() => stepFind(1)}
            onPrevious={() => stepFind(-1)}
            onQuery={(query) => setFind((current) => ({...current, query}))}
            onRegex={() => setFind((current) => ({...current, regex: !current.regex}))}
            query={find.query}
            regex={find.regex}
            total={findHits.length}
            onSelectMatches={findHits.length > 0
                ? () => setSelectMatchesToken((token) => token + 1)
                : undefined}
        />
    );

    /** Archive-only actions, shown after a separator at the right edge of the toolbar. */
    const archiveState = archiveToolbarState(kind === "files" ? active.listing : null);
    const secondaryArchiveState = secondary ? archiveToolbarState(secondary.listing) : archiveToolbarState(null);
    const archived = archiveState.archived;
    const archiveWritable = archiveState.writable;
    const archiveEncrypted = archiveState.encrypted;
    const archiveActionsVisible = archiveState.actionsVisible;
    const archiveExtractable = archiveState.extractable;
    const archiveEncodable = archiveState.encodable;
    const archiveSupportsInPlace = archiveState.supportsInPlace;

    /**
     * Extracts one archive into a target folder; answers the error text when it failed, plus the
     * inner archives the nested pass left alone. The extraction itself is finished either way.
     */
    const extractInto = async (archivePath: string, target: string, run: ExtractFlags) => {
        const archive = archiveFile(archivePath);
        let result = await extractArchive(archive, target, archiveEncodingRef.current,
            archivePasswordFor(archive), run.deleteAfter, run);

        if (!result.ok && archiveNeedsPassword(result.errorStatus)) {
            const stored = getArchivePassword(archive);
            if (stored) clearArchivePassword(archive);
            const typed = await requestArchivePassword(archive,
                !!stored || archiveHasWrongPassword(result.errorStatus));

            if (typed) {
                result = await extractArchive(archive, target, archiveEncodingRef.current, typed,
                    run.deleteAfter, run);
                if (extractionProvesArchivePassword(result.ok, result.written))
                    void rememberArchivePassword(archive, typed).catch(() => undefined);
            }
        }

        // The user stopped it from the status center; that is not a failure to report.
        if (result.cancelled)
            return {error: null, nested: [] as string[]};

        return {
            error: result.ok ? null : result.error ?? "",
            // An inner archive the nested pass could not take apart is reported beside the result,
            // never instead of it: the outer extraction already happened.
            nested: result.ok ? result.nestedSkipped ?? [] : [],
        };
    };

    /** Extracts selected entries from the archive view into a folder on disk. */
    const extractEntriesTo = async (paths: string[], base: "here" | "choose") => {
        if (paths.length === 0) return;

        const archive = archiveFile(paths[0]);
        const parent = parentLocation(archive);
        const target = base === "here" ? parent : await requestFolder(parent ?? undefined);
        if (!target) return;

        let result = await extractArchiveEntries(paths, target, archiveEncodingRef.current,
            archivePasswordFor(archive));

        if (!result.ok && archiveNeedsPassword(result.errorStatus)) {
            const stored = getArchivePassword(archive);
            if (stored) clearArchivePassword(archive);
            const typed = await requestArchivePassword(archive,
                !!stored || archiveHasWrongPassword(result.errorStatus));

            if (typed) {
                result = await extractArchiveEntries(paths, target, archiveEncodingRef.current, typed);
                if (extractionProvesArchivePassword(result.ok, result.written))
                    void rememberArchivePassword(archive, typed).catch(() => undefined);
            }
        }

        // The user stopped it from the status center; that is not a failure to report.
        if (result.cancelled)
            return;

        if (!result.ok) {
            void showMessage(result.error ?? t("could_not_extract_the_archive"));
            return;
        }

        clearIconCache();
        refreshFolderTabs(target);
        const targetParent = parentLocation(target);
        if (targetParent) refreshFolderTabs(targetParent);
    };

    /** Where one archive goes for a base that does not ask the user for a folder. */
    const extractionTarget = async (archive: string, base: "here" | "named" | "auto") => {
        const parent = parentLocation(archive);
        if (!parent) return null;

        let named = base === "named";
        if (base === "auto") {
            let entries: FileEntry[];

            if (samePath(archive, activeFolder)) {
                entries = active.listing?.entries ?? [];
            } else {
                const read = async (password: string | undefined) =>
                    await listDirectory(archive, false, false, archiveEncodingRef.current, password);

                try {
                    entries = (await read(archivePasswordFor(archive))).entries;
                } catch (cause) {
                    const status = archiveErrorStatus(cause);
                    if (!archiveNeedsPassword(status))
                        throw cause;

                    const stored = getArchivePassword(archive);
                    if (stored) clearArchivePassword(archive);
                    const typed = await requestArchivePassword(archive,
                        !!stored || archiveHasWrongPassword(status));
                    if (!typed) return null;

                    try {
                        const listed = await read(typed);
                        entries = listed.entries;
                        if (listingProvesArchivePassword(listed))
                            void rememberArchivePassword(archive, typed).catch(() => undefined);
                    } catch (retryCause) {
                        void showMessage(errorText(retryCause));
                        return null;
                    }
                }
            }

            named = !(entries.length === 1 && entries[0].isDirectory);
        }

        const separator = pathSeparator(parent);
        return named ? `${parent.replace(/[\\/]+$/, "")}${separator}${archiveStem(archive)}` : parent;
    };

    /**
     * Runs one extraction over the archives it was given: into the folder that holds each one, into
     * a folder named after it, or automatically (no extra folder when the archive already wraps
     * everything in one top-level folder). The destination the options settle on is the same for all
     * of them, and so are the flags: they are one click, not one archive at a time.
     */
    const runExtraction = async (targets: { archive: string; target: string }[], run: ExtractFlags) => {
        const failed: string[] = [];
        const innerSkipped: string[] = [];
        for (const {archive, target} of targets) {
            const outcome = await extractInto(archive, target, run);
            innerSkipped.push(...outcome.nested);
            if (outcome.error === null) continue;
            failed.push(outcome.error.length > 0 && targets.length > 1 ? `${baseName(archive)}: ${outcome.error}` : outcome.error);
        }

        clearIconCache();
        for (const target of new Set([...targets.map((item) => item.target), activeFolder]))
            refreshFolderTabs(target);

        // An inner archive that stayed an archive is not a failed extraction; it is reported beside
        // one, in the same dialog, and the folder it was extracted into stays as it is.
        const notices: string[] = [];
        if (failed.length > 0)
            notices.push(`${t("could_not_extract_the_archive")}\n${failed.join("\n")}`);
        if (innerSkipped.length > 0)
            notices.push(`${t("some_inner_archives_were_not_extracted")}\n${innerSkipped.join("\n")}`);
        if (notices.length > 0)
            void showMessage(notices.join("\n\n"));

        if (failed.length > 0)
            return;

        // An extraction never opens the folder it wrote: the target folder was refreshed above, so
        // the result is already on screen where the user was. Only a tab showing an archive that the
        // extract-and-delete modes removed has nothing left to show; it goes to the folder that held
        // the archive, never into the extracted one, and the history entry the archive occupied
        // becomes that folder so Back still returns to where the user came from.
        const removed = run.deleteAfter && isArchiveLocation(activeFolder)
            ? targets.find((item) => samePath(archiveFile(activeFolder), item.archive))
            : undefined;

        if (removed) {
            const parent = parentLocation(removed.archive) ?? activeFolder;

            patch(active.id, (tab) => ({
                history: tab.history.map((entry, index) => index === tab.index ? parent : entry),
            }));

            void load(active.id, parent, true);
        }
    };

    /**
     * Extract with the options a menu entry or the dialog named: a base that asks for a folder opens
     * the options dialog on the folder the extraction would use, and every other base writes straight
     * away. A flag the options leave out follows the settings, which is what a plain entry does.
     */
    const extractArchivesTo = async (paths: string[], options: ArchiveExtractOptions) => {
        const archives = paths.map(archiveFile);
        if (archives.length === 0) return;

        const capabilities = await getArchiveCapabilities([...new Set(archives)]);
        const extractable = archives
            .map((archive, index) => ({archive, path: paths[index]}))
            .filter(({archive}) => {
                const capability = capabilities[archive];
                return capability?.isArchive === true && capability.supportsExtraction === true;
            });
        if (extractable.length === 0) return;

        const selected = extractable.map(({path}) => path);
        const selectedArchives = extractable.map(({archive}) => archive);
        const supportsInPlace = selectedArchives.every((archive) =>
            capabilities[archive]?.supportsInPlace === true);
        const run: ExtractFlags = {
            deleteAfter: options.deleteAfter ?? false,
            inPlace: (options.inPlace ?? false) && supportsInPlace,
            nested: options.nested,
        };

        if (options.base === "choose") {
            const first = await extractionTarget(selectedArchives[0], "here");
            if (!first) return;

            // One dialog for the whole selection: its destination is every archive's destination.
            setExtractDialog({
                paths: selected,
                destination: first,
                count: selectedArchives.length,
                deleteAfter: run.deleteAfter && supportsInPlace,
                inPlace: run.inPlace,
                nested: run.nested ?? settings?.extractNestedArchives ?? false,
                supportsInPlace,
                extractable: true,
            });
            return;
        }

        const targets: { archive: string; target: string }[] = [];
        for (const archive of selectedArchives) {
            const target = await extractionTarget(archive, options.base);
            if (target) targets.push({archive, target});
        }

        await runExtraction(targets, run);
    };

    /** Extracts one archive with the options the toolbar and the menu share. */
    const extractArchiveTo = async (path: string, options: ArchiveExtractOptions) => {
        await extractArchivesTo([path], options);
    };

    /** Adds the selected entry to one of the Start menus; pinning is best effort. */
    const addToStartMenu = async (path: string, scope: "user" | "machine", pin: boolean) => {
        // Only Windows has a Start menu; the menus already hide the entry elsewhere, and this
        // keeps a programmatic call from reaching a helper that cannot do anything.
        if (appInfo?.platform !== "windows") return;

        const result = await addStartMenuShortcut(path, scope, pin);

        if (!result.ok) {
            void showMessage(result.error ?? t("could_not_add_the_shortcut"));
            return;
        }

        if (pin && !result.pinned)
            void showMessage(result.error ?? t("the_shortcut_was_added_but_windows_did_not_pin_it"));
    };

    /** Opens a file as an archive even when its name does not say so. */
    const openAsArchive = async (path: string) => {
        if (!await forceArchive(path)) {
            void showMessage(t("this_file_could_not_be_opened_as_an_archive"));
            return;
        }

        // The tab focused when the host answered receives the archive; closing or switching tabs
        // while the force call was in flight must not leave a mark no tab can ever release.
        const target = stateRef.current.tabs.find((tab) => tab.id === stateRef.current.activeId)
            ?? stateRef.current.tabs[0];
        if (!target) {
            void releaseArchives([path]);
            return;
        }

        rememberArchive(path);
        void load(target.id, path);
    };

    /** The toolbar's extract entries for the archive the active tab shows. */
    const extractActiveArchive = async (options: ArchiveExtractOptions) => {
        if (!archiveExtractable) return;
        await extractArchiveTo(activeFolder, options);
    };

    /** The toolbar's plain click keeps letting the user choose where the archive goes. */
    const chooseExtractFolder = async () => {
        if (!archiveExtractable) return;
        await extractArchiveTo(activeFolder, {base: "choose"});
    };

    const changeArchiveEncoding = (value: string) => {
        if (!archived || !archiveEncodable) return;

        const codePage = Number(value);
        setArchiveEncoding(codePage);
        archiveEncodingRef.current = codePage;

        void load(active.id, activeFolder, true);
    };

    /**
     * The overview's banner is the first thing on its page and reaches the top of the content
     * area, so that one page's toolbar leaves the flow and floats over the artwork; any other
     * page keeps the bar above its content, where it belongs.
     */
    const floatingToolbar = kind === "home" && !!settings?.overviewBanner;

    /** The normal toolbar; a file tab also gets the create and search buttons at its right edge. */
    const mainToolbar = (
        <Toolbar>
            <IconButton
                data-shortcut={prettyShortcuts(shortcuts.goBack)}
                disabled={!canBack}
                onClick={(event) => {
                    if (active.index > 0 && wantsNewTab(event)) {
                        openFiles(active.history[active.index - 1]);
                        return;
                    }
                    goBack();
                }}
                onContextMenu={(event) => {
                    if (active.index <= 0) return;
                    event.preventDefault();
                    setHistoryMenu({x: event.clientX, y: event.clientY, tab: active, direction: "back"});
                }}
                title={t("back")}
                type="button"
            >
                <ArrowLeftIcon/>
            </IconButton>

            <IconButton
                data-shortcut={prettyShortcuts(shortcuts.goForward)}
                disabled={!canForward}
                onClick={(event) => {
                    if (active.index < active.history.length - 1 && wantsNewTab(event)) {
                        openFiles(active.history[active.index + 1]);
                        return;
                    }
                    goForward();
                }}
                onContextMenu={(event) => {
                    if (active.index >= active.history.length - 1) return;
                    event.preventDefault();
                    setHistoryMenu({x: event.clientX, y: event.clientY, tab: active, direction: "forward"});
                }}
                title={t("forward")}
                type="button"
            >
                <ArrowRightIcon/>
            </IconButton>

            <IconButton
                data-shortcut={prettyShortcuts(shortcuts.goUp)}
                disabled={kind !== "files" || !activeParent}
                onClick={(event) => {
                    if (!activeParent) return;
                    if (wantsNewTab(event)) openFiles(activeParent);
                    else navigate(activeParent);
                }}
                title={t("up_one_level")}
                type="button"
            >
                <ArrowUpIcon/>
            </IconButton>

            <PathBar
                focusToken={locationFocus}
                icon={viewIcon}
                label={kind === "files" ? undefined : t(viewTitles[kind])}
                onContextMenu={kind === "files" ? (path, x, y) => setPathMenu({x, y, path}) : undefined}
                onNavigate={navigate}
                path={kind === "files" ? activeFolder : location}
            />

            {kind === "files" && (!archived || archiveWritable) && (
                <IconButton
                    onClick={(event) => openCreateMenu(
                        event,
                        activeFolder,
                        () => void load(active.id, activeFolder, true),
                    )}
                    title={t("new_folder_or_file")}
                    type="button"
                >
                    <PlusIcon/>
                </IconButton>
            )}

            <IconButton
                data-shortcut={prettyShortcuts(shortcuts.find)}
                onClick={() => kind === "files" ? openFind() : openViewFind()}
                title={t("search")}
                type="button"
            >
                <SearchIcon/>
            </IconButton>

            {/* The selection is the file list's, so this button is only drawn where that list is.
                The count is cleared when the page changes, and this guard keeps the button from
                appearing for even the frame before that clearing happens. */}
            {kind === "files" && selectionCounts.primary > 0 && (
                <>
                    <ToolbarSeparator/>
                    <IconButton
                        onClick={(event) => requestSelectionMenu("primary", event)}
                        title={t("selection_menu")}
                        type="button"
                    >
                        <MenuIcon/>
                    </IconButton>
                </>
            )}

            {/* A page that has actions of its own (gallery, recycle bin) mounts them here. */}
            <span ref={setPageActions} style={{display: "contents"}}/>

            {archived && archiveActionsVisible && (
                <ArchiveActions>
                    <ToolbarSeparator/>
                    {archiveEncrypted && (
                        <ArchiveEncrypted title={t("this_archive_is_encrypted_and_asks_for_a_password_when_opened")}>
                            <LockIcon size={12}/>
                            {t("encrypted")}
                        </ArchiveEncrypted>
                    )}
                    {archiveExtractable && (
                        <IconButton
                            onClick={() => void chooseExtractFolder()}
                            onContextMenu={(event) => {
                                event.preventDefault();
                                setExtractMenu({x: event.clientX, y: event.clientY});
                            }}
                            title={t("extract_archive")}
                            type="button"
                        >
                            <ArchiveIcon/>
                        </IconButton>
                    )}
                    {archiveEncodable && (
                        <SelectMenu
                            icon={<GlobeIcon size={15}/>}
                            onChange={changeArchiveEncoding}
                            options={ArchiveEncodings.map((option) => ({...option, label: t(option.label)}))}
                            tooltip={`${t("archive_encoding")}: ${t(ArchiveEncodings.find((option) => option.value === String(archiveEncoding))?.label ?? "auto")}`}
                            value={String(archiveEncoding)}
                        />
                    )}
                </ArchiveActions>
            )}
        </Toolbar>
    );

    const pageFind: PageFind | null = viewFind.open
        ? {...viewFind, index: viewFindIndex}
        : null;

    /** The name a history entry shows: the page's title, or the folder's Quick access name. */
    const historyName = (location: string): string => {
        const kind = viewKind(location);
        if (kind) return t(viewTitles[kind]);

        return shareTitle(location, shareNames)
            ?? sshTitle(location, sshNames)
            ?? quickName(quickAccess, location, folderName(location) || t("files"));
    };

    /** The bin's own view: list or grid, the tile height and the row icon, kept with its columns. */
    const recycleView: ResolvedView = useMemo(() => ({
        columns: recycleColumns,
        gridSize: recycleGridSize,
        iconSize: recycleIconSize,
        mode: recycleMode,
        sort: "name",
        sortDescending: false,
    }), [recycleColumns, recycleGridSize, recycleIconSize, recycleMode]);

    /** The gallery always draws a grid, so its menu offers the tile size and nothing else. */
    const galleryView: ResolvedView = useMemo(() => ({
        ...view,
        columns: [],
        mode: "grid",
    }), [view]);

    /**
     * The view menu follows the tab: a folder shapes its list, the bin only picks its columns.
     * The menu no longer reads the host's defaults itself — that would put the window's settings
     * behind a component the public share page also draws — so they are passed in here.
     */
    const showHidden = visibility?.showHidden ?? settings?.showHidden ?? false;
    const dotfilesHidden = visibility?.dotfilesHidden ?? (
        appInfo?.platform === "linux"
            ? true
            : appInfo?.platform === "windows" && (settings?.hideDotfiles ?? configDefaults().hideDotfiles));
    const hiddenToggles = useMemo(() => [{
        id: "hidden",
        label: t("show_hidden_files"),
        checked: showHidden,
        onChange: changeShowHidden,
    }], [showHidden, changeShowHidden, t]);
    const viewMenu = useMemo(() => kind === "recycle"
        ? {
            autoMode: true,
            columnList: RecycleColumns,
            columns: recycleColumns,
            defaults: defaultViewSettings(),
            global: false,
            onChange: changeRecycleView,
            onColumns: changeRecycleColumns,
            onShowGridCategories: setShowGridCategories,
            onShowImages: changeRecyclePreview,
            onShowListCategories: setShowListCategories,
            onShowListPreviews: setListPreviews,
            resetSizes: {iconSize: RecycleIconSize},
            resetWidths: false,
            showGridCategories,
            showImages: recyclePreview,
            showListCategories,
            showListPreviews: listPreviews,
            toggles: hiddenToggles,
            togglesTitle: "display" as const,
            view: recycleView,
        }
        : kind === "gallery"
            ? {
                columnsPanel: false,
                defaults: defaultViewSettings(),
                listIconSize: false,
                modeSwitch: false,
                onChange: changeGalleryView,
                toggles: hiddenToggles,
                togglesTitle: "display" as const,
                view: galleryView,
            }
            : {
                autoMode: true,
                defaults: defaultViewSettings(),
                onChange: changeView,
                onColumns: setColumns,
                onShowGridCategories: setShowGridCategories,
                onShowImages: setShowImages,
                onShowListCategories: setShowListCategories,
                onShowListPreviews: setListPreviews,
                showGridCategories,
                showImages,
                showListCategories,
                showListPreviews: listPreviews,
                toggles: hiddenToggles,
                togglesTitle: "display" as const,
                view,
            }, [kind, recycleColumns, recyclePreview, recycleView, changeRecycleColumns,
        changeRecyclePreview, changeRecycleView, galleryView, changeGalleryView,
        view, changeView, setColumns, showImages, showListCategories, showGridCategories,
        listPreviews, setShowImages, setListPreviews, setShowListCategories, setShowGridCategories,
        hiddenToggles]);

    return (
        <QuickAccessProvider value={quickAccess}>
            <Root $rounded={corners}>
                <Wallpaper settings={settings} theme={theme}/>
                <TitleBar
                    activeId={active.id}
                    closedTabs={closedTabList}
                    groups={groups.map((group) => ({
                        ...group,
                        count: visibleTabs.filter((tab) => tab.group === group.id).length,
                    }))}
                    selectedTabs={selectedTabs}
                    onClose={closeTab}
                    onGroupContextMenu={(id, x, y) => setTabMenu({x, y, group: id})}
                    onNewTab={() => openFiles()}
                    onReorder={moveTab}
                    onReorderGroup={reorderGroup}
                    onReorderGroupToEnd={moveGroupToEnd}
                    onReorderToEnd={moveTabToEnd}
                    savedGroups={savedGroups.map((group) => ({
                        name: group.name,
                        color: group.color,
                        count: group.tabs.length,
                    }))}
                    onRestoreSavedGroup={restoreSavedGroup}
                    onOpenHistory={(newTab) => openView("history", newTab)}
                    onRestoreClosed={reopenClosed}
                    onTabContextMenu={openTabMenu}
                    onTabSelect={selectTab}
                    onToggleGroup={toggleGroup}
                    onTransferToTab={transferTo}
                    onSelect={setActiveId}
                    viewMenu={viewMenu}
                    tasks={tasks}
                    onClearTasks={clearFinishedTasks}
                    onCancelTask={cancelRunningTask}
                    activityOpen={activityOpen}
                    onActivityOpenChange={setActivityOpen}
                    panel={titlePanel}
                    onPanelChange={setTitlePanel}
                    trayCount={trayItems.length + clipboardItems.length}
                    trayVisible={trayVisible}
                    onToggleTray={toggleTray}
                    split={splitActive}
                    canSplit={kind === "files"}
                    onToggleSplit={toggleSplit}
                    details={detailsVisible}
                    canDetails={kind === "files" || kind === "recycle" || kind === "gallery"}
                    onToggleDetails={() => setDetailsVisible((visible) => !visible)}
                    currentFolder={kind === "files" && !isShareLocation(activeFolder) && !isSshLocation(activeFolder)
                        ? activeFolder : ""}
                    shortcuts={shortcuts}
                    tabs={tabs.filter((tab) => !tab.hidden).map((tab) => {
                        const tabKind = kindOf(tab);
                        const folder = folderOf(tab);
                        const partner = tab.splitWith
                            ? tabs.find((item) => item.id === tab.splitWith)
                            : undefined;
                        const partnerFolder = partner ? folderOf(partner) : "";

                        return {
                            id: tab.id,
                            kind: tabKind,
                            path: partner ? `${folder}  |  ${partnerFolder}` : folder,
                            place: tabKind === "files" ? quickPlace(quickAccess, folder) : undefined,
                            archive: tabKind === "files" && tab.listing?.archive?.isArchive === true,
                            split: Boolean(partner),
                            pinned: tab.pinned,
                            groupId: tab.group,
                            title: tabKind === "files"
                                ? shareTitle(folder, shareNames)
                                    ?? sshTitle(folder, sshNames)
                                    ?? quickName(quickAccess, folder, baseName(folder) || t("files"))
                                : t(viewTitles[tabKind]),
                            partner: partner
                                ? {
                                    title: shareTitle(partnerFolder, shareNames)
                                        ?? sshTitle(partnerFolder, sshNames)
                                        ?? quickName(quickAccess, partnerFolder,
                                            baseName(partnerFolder) || t("files")),
                                    place: quickPlace(quickAccess, partnerFolder),
                                }
                                : undefined,
                        };
                    })}
                />

                <Body>
                    <Sidebar
                        activeKind={kind}
                        asideRef={sidebarRef}
                        currentPath={kind === "files" ? location : ""}
                        drives={drives}
                        favoritePaths={favoritePaths}
                        historyVersion={historyVersion}
                        onAddFavorite={(paths) => void addFavoritePaths(paths)}
                        onNavigate={navigate}
                        onOpenView={openView}
                        onRemoveFavorite={(paths) => void removeFavoritePaths(paths)}
                        onSettingsChanged={() => {
                            reloadPlaces();
                            reloadSettings();
                        }}
                        platform={appInfo?.platform}
                        homePath={places.find((place) => place.kind === "home")?.path ?? ""}
                        places={places}
                        recent={recent}
                        recentLimit={recentLimit}
                        version={settingsVersion}
                    />

                    <Main ref={mainRef}>
                        <FileArea>
                            <FileColumn>
                        {kind !== "files" && (floatingToolbar
                            ? <ToolbarLayer>{mainToolbar}</ToolbarLayer>
                            : mainToolbar)}

                        <ViewShell key={kind}>
                            {/* A page that is still on its way leaves the shell empty for a frame. */}
                            <Suspense fallback={null}>
                            {kind !== "files" && viewFind.open && (
                                <FindBar
                                    current={viewFindIndex}
                                    focusToken={viewFindFocus}
                                    matchCase={viewFind.matchCase}
                                    mode={viewFind.mode}
                                    onClose={closeViewFind}
                                    onMatchCase={() => setViewFind((current) => ({
                                        ...current,
                                        matchCase: !current.matchCase
                                    }))}
                                    onMode={() => setViewFind((current) => ({
                                        ...current,
                                        mode: current.mode === "dim" ? "hide" : "dim",
                                    }))}
                                    onNext={() => stepViewFind(1)}
                                    onPrevious={() => stepViewFind(-1)}
                                    onQuery={(query) => setViewFind((current) => ({...current, query}))}
                                    onRegex={() => setViewFind((current) => ({...current, regex: !current.regex}))}
                                    placeholder={t("search")}
                                    query={viewFind.query}
                                    regex={viewFind.regex}
                                    total={viewFindTotal}
                                    onSelectMatches={kind === "gallery" || kind === "recycle"
                                        ? () => setSelectMatchesToken((token) => token + 1)
                                        : undefined}
                                />
                            )}
                            {kind === "files" ? (
                                splitActive && secondary ? (
                                    <Split ref={splitRef}>
                                        <Pane $eased={!splitDragging} style={{flex: splitAnimating ? 1 : splitRatio}}>
                                            <PaneToolbar
                                                $active={activePane === "primary"}
                                                onPointerDown={() => setActivePane("primary")}
                                            >
                                                <IconButton
                                                    data-shortcut={prettyShortcuts(shortcuts.goBack)}
                                                    disabled={!canBack}
                                                    onClick={(event) => {
                                                        const index = active.index - 1;
                                                        if (index < 0) return;
                                                        if (wantsNewTab(event)) openFiles(active.history[index]);
                                                        else void goTo(active.id, active.history[index], index);
                                                    }}
                                                    onContextMenu={(event) => {
                                                        if (active.index <= 0) return;
                                                        event.preventDefault();
                                                        setHistoryMenu({x: event.clientX, y: event.clientY, tab: active, direction: "back"});
                                                    }}
                                                    title={t("back")}
                                                    type="button"
                                                >
                                                    <ArrowLeftIcon/>
                                                </IconButton>
                                                <IconButton
                                                    data-shortcut={prettyShortcuts(shortcuts.goForward)}
                                                    disabled={!canForward}
                                                    onClick={(event) => {
                                                        const index = active.index + 1;
                                                        if (index >= active.history.length) return;
                                                        if (wantsNewTab(event)) openFiles(active.history[index]);
                                                        else void goTo(active.id, active.history[index], index);
                                                    }}
                                                    onContextMenu={(event) => {
                                                        if (active.index >= active.history.length - 1) return;
                                                        event.preventDefault();
                                                        setHistoryMenu({x: event.clientX, y: event.clientY, tab: active, direction: "forward"});
                                                    }}
                                                    title={t("forward")}
                                                    type="button"
                                                >
                                                    <ArrowRightIcon/>
                                                </IconButton>
                                                <IconButton
                                                    data-shortcut={prettyShortcuts(shortcuts.goUp)}
                                                    disabled={!activeParent}
                                                    onClick={(event) => {
                                                        if (!activeParent) return;
                                                        if (wantsNewTab(event)) openFiles(activeParent);
                                                        else void load(active.id, activeParent);
                                                    }}
                                                    title={t("up_one_level")}
                                                    type="button"
                                                >
                                                    <ArrowUpIcon/>
                                                </IconButton>
                                                <PathBar
                                                    focusToken={activePane === "primary" ? locationFocus : undefined}
                                                    onContextMenu={(path, x, y) => setPathMenu({x, y, path})}
                                                    onNavigate={(path, newTab) => newTab
                                                        ? openFiles(path)
                                                        : void load(active.id, path)}
                                                    path={activeFolder}
                                                />
                                                <IconButton
                                                    onClick={(event) => openCreateMenu(
                                                        event,
                                                        activeFolder,
                                                        () => void load(active.id, activeFolder, true),
                                                    )}
                                                    title={t("new_folder_or_file")}
                                                    type="button"
                                                >
                                                    <PlusIcon/>
                                                </IconButton>
                                                <IconButton
                                                    data-shortcut={prettyShortcuts(shortcuts.find)}
                                                    onClick={openFind}
                                                    title={t("search")}
                                                    type="button"
                                                >
                                                    <SearchIcon/>
                                                </IconButton>
                                                {selectionCounts.primary > 0 && (
                                                    <>
                                                        <ToolbarSeparator/>
                                                        <IconButton
                                                            onClick={(event) => requestSelectionMenu("primary", event)}
                                                            title={t("selection_menu")}
                                                            type="button"
                                                        >
                                                            <MenuIcon/>
                                                        </IconButton>
                                                    </>
                                                )}
                                            </PaneToolbar>
                                            {filePane(active, true)}
                                            {activePane === "primary" && findBar}
                                        </Pane>
                                        <SplitDivider
                                            $closing={splitClosing}
                                            onDoubleClick={() => setSplitRatio(0.5)}
                                            onPointerDown={startSplitDrag}
                                            title={t("drag_to_resize_double_click_to_reset")}
                                        />
                                        <Pane
                                            $eased={!splitDragging}
                                            $folded={splitAnimating}
                                            style={{flex: splitAnimating ? 0 : 1 - splitRatio}}
                                        >
                                            <PaneToolbar
                                                $active={activePane === "secondary"}
                                                onPointerDown={() => setActivePane("secondary")}
                                            >
                                                <IconButton
                                                    data-shortcut={prettyShortcuts(shortcuts.goBack)}
                                                    disabled={secondary.index <= 0}
                                                    onClick={(event) => {
                                                        const index = secondary.index - 1;
                                                        if (index < 0) return;
                                                        if (wantsNewTab(event)) openFiles(secondary.history[index]);
                                                        else void goTo(secondary.id, secondary.history[index], index);
                                                    }}
                                                    onContextMenu={(event) => {
                                                        if (secondary.index <= 0) return;
                                                        event.preventDefault();
                                                        setHistoryMenu({x: event.clientX, y: event.clientY, tab: secondary, direction: "back"});
                                                    }}
                                                    title={t("back")}
                                                    type="button"
                                                >
                                                    <ArrowLeftIcon/>
                                                </IconButton>
                                                <IconButton
                                                    data-shortcut={prettyShortcuts(shortcuts.goForward)}
                                                    disabled={secondary.index >= secondary.history.length - 1}
                                                    onClick={(event) => {
                                                        const index = secondary.index + 1;
                                                        if (index >= secondary.history.length) return;
                                                        if (wantsNewTab(event)) openFiles(secondary.history[index]);
                                                        else void goTo(secondary.id, secondary.history[index], index);
                                                    }}
                                                    onContextMenu={(event) => {
                                                        if (secondary.index >= secondary.history.length - 1) return;
                                                        event.preventDefault();
                                                        setHistoryMenu({x: event.clientX, y: event.clientY, tab: secondary, direction: "forward"});
                                                    }}
                                                    title={t("forward")}
                                                    type="button"
                                                >
                                                    <ArrowRightIcon/>
                                                </IconButton>
                                                <IconButton
                                                    data-shortcut={prettyShortcuts(shortcuts.goUp)}
                                                    disabled={!secondaryParent}
                                                    onClick={(event) => {
                                                        if (!secondaryParent) return;
                                                        if (wantsNewTab(event)) openFiles(secondaryParent);
                                                        else void load(secondary.id, secondaryParent);
                                                    }}
                                                    title={t("up_one_level")}
                                                    type="button"
                                                >
                                                    <ArrowUpIcon/>
                                                </IconButton>
                                                <PathBar
                                                    focusToken={activePane === "secondary" ? locationFocus : undefined}
                                                    onContextMenu={(path, x, y) => setPathMenu({x, y, path})}
                                                    onNavigate={(path, newTab) => newTab
                                                        ? openFiles(path)
                                                        : void load(secondary.id, path)}
                                                    path={secondaryFolder}
                                                />
                                                {(!secondaryArchiveState.archived || secondaryArchiveState.writable) && (
                                                    <IconButton
                                                        onClick={(event) => openCreateMenu(
                                                            event,
                                                            secondaryFolder,
                                                            () => void load(secondary.id, secondaryFolder, true),
                                                        )}
                                                        title={t("new_folder_or_file")}
                                                        type="button"
                                                    >
                                                        <PlusIcon/>
                                                    </IconButton>
                                                )}
                                                <IconButton
                                                    data-shortcut={prettyShortcuts(shortcuts.find)}
                                                    onClick={openFind}
                                                    title={t("search")}
                                                    type="button"
                                                >
                                                    <SearchIcon/>
                                                </IconButton>
                                                {selectionCounts.secondary > 0 && (
                                                    <>
                                                        <ToolbarSeparator/>
                                                        <IconButton
                                                            onClick={(event) => requestSelectionMenu("secondary", event)}
                                                            title={t("selection_menu")}
                                                            type="button"
                                                        >
                                                            <MenuIcon/>
                                                        </IconButton>
                                                    </>
                                                )}
                                            </PaneToolbar>
                                            {filePane(secondary, false)}
                                            {activePane === "secondary" && findBar}
                                        </Pane>
                                    </Split>
                                ) : (
                                    <>
                                        {mainToolbar}
                                        <Files>
                                            {filePane(active, true)}
                                            {findBar}
                                        </Files>
                                    </>
                                )
                            ) : kind === "home" ? (
                                <OverviewView
                                platform={appInfo?.platform}
                                    drives={drives}
                                    find={pageFind}
                                    historyVersion={historyVersion}
                                    onSearchMatches={setViewFindTotal}
                                    homePath={places.find((place) => place.kind === "home")?.path ?? ""}
                                    onDrivesChanged={reloadDrives}
                                    onHistoryChanged={() => setHistoryVersion((current) => current + 1)}
                                    onAddToTray={(paths) => void addTrayPaths(paths)}
                                    onAddFavorite={(paths) => void addFavoritePaths(paths)}
                                    onRemoveFavorite={(paths) => void removeFavoritePaths(paths)}
                                    favoritePaths={favoritePaths}
                                    onExtractArchive={(paths, options) => void extractArchivesTo(paths, options)}
                onOpenAsArchive={(path) => void openAsArchive(path)}
                onAddToStartMenu={(path, scope, pin) => void addToStartMenu(path, scope, pin)}
                                    settingsVersion={settingsVersion}
                                    theme={theme}
                                    onOpen={navigate}
                                    onLayoutChanged={reloadSettings}
                                    onPlacesChanged={setPlaces}
                                    onRecentCleared={reloadRecent}
                                    places={places}
                                    recent={recent}
                                    recentLimit={recentLimit}
                                    visibilityVersion={visibilityVersion}
                                />
                            ) : kind === "settings" ? (
                                <SettingsView
                                    appInfo={appInfo}
                                    find={pageFind}
                                    focusSection={settingsFocus}
                                    onSearchMatches={setViewFindTotal}
                                    onSettingsChanged={reloadSettings}
                                />
                            ) : kind === "gallery" ? (
                                <GalleryView                                platform={appInfo?.platform}
                                toolbarSlot={pageActions}
                                onStatusChange={reportPageStatus}
                                    confirmDelete={settings?.confirmDelete ?? configDefaults().confirmDelete}
                                    find={pageFind}
                                    onSearchMatches={setViewFindTotal}
                                    openOnSingleClick={settings?.openOnSingleClick ?? configDefaults().openOnSingleClick}
                                    onAddToTray={(paths) => void addTrayPaths(paths)}
                                    onAddFavorite={(paths) => void addFavoritePaths(paths)}
                                    onRemoveFavorite={(paths) => void removeFavoritePaths(paths)}
                                    favoritePaths={favoritePaths}
                                    onExtractArchive={(paths, options) => void extractArchivesTo(paths, options)}
                onOpenAsArchive={(path) => void openAsArchive(path)}
                onAddToStartMenu={(path, scope, pin) => void addToStartMenu(path, scope, pin)}
                                    shortcuts={shortcuts}
                                    showCheckboxes={settings?.showCheckboxes ?? configDefaults().showCheckboxes}
                                    selectMatchesToken={selectMatchesToken}
                                    onPreviewChange={reportGalleryPreview}
                                    visibilityVersion={visibilityVersion}
                                    view={view}
                                />
                            ) : kind === "history" ? (
                                <HistoryView
                                    find={pageFind}
                                    onOpen={(path, newTab) => newTab ? openFiles(path) : navigate(path)}
                                    onSearchMatches={setViewFindTotal}
                                    onStatusChange={reportPageStatus}
                                    toolbarSlot={pageActions}
                                />
                            ) : (
                                <RecycleView
                                    find={pageFind}
                                    toolbarSlot={pageActions}
                                    columns={recycleColumns}
                                    gridSize={recycleGridSize}
                                    iconSize={recycleIconSize}
                                    listPreviews={listPreviews}
                                    imageStripHeight={imageStripHeight}
                                    mode={recycleMode}
                                    onImageStripHeight={setImageStripHeight}
                                    onStatusChange={reportPageStatus}
                                    onOpenLocation={navigate}
                                    onShowDetails={() => setDetailsVisible(true)}
                                    platform={appInfo?.platform}
                                    selectMatchesToken={selectMatchesToken}
                                    showPreview={recyclePreview}
                                    onPreviewChange={reportRecyclePreview}
                                    showHidden={showHidden}
                                    dotfilesHidden={dotfilesHidden}
                                    showListCategories={showListCategories}
                                    showGridCategories={showGridCategories}
                                />
                            )}
                            </Suspense>
                        </ViewShell>
                            </FileColumn>
                            {(kind === "files" || kind === "gallery" || kind === "recycle") && (
                                <PreviewPane
                                    emptyNote={t("nothing_selected")}
                                    info={detailsPaneInfo}
                                    onWidth={resizeDetails}
                                    onWidthCommit={commitDetailsWidth}
                                    open={detailsVisible}
                                    platform={appInfo?.platform}
                                    selectionNote={detailsNote}
                                    videoAudio={settings?.previewVideoAudio ?? configDefaults().previewVideoAudio}
                                    videoAutoplay={settings?.previewVideoAutoplay ?? configDefaults().previewVideoAutoplay}
                                    width={detailsWidth}
                                />
                            )}
                        </FileArea>

                        <StatusDock style={{bottom: statusDock.bottom}}>
                            {(statusText || desktopInfo || browserPreview || activeGit) && (
                                <StatusCard $right ref={statusDock.setCard}>
                                    {statusText && <StatusLine title={statusText}>{statusText}</StatusLine>}
                                    {!browserPreview && <BackgroundTasksButton/>}
                                    {activeGit && <GitStatusButton git={activeGit}/>}
                                    {desktopInfo ? (
                                        <>
                                            <span>v{desktopInfo.version} · {desktopInfo.platform}</span>
                                            {desktopInfo.debug && <DebugTag>debug</DebugTag>}
                                            {update?.available && (
                                                <UpdatePill
                                                    onClick={(event) => {
                                                        setSettingsFocus("updates");
                                                        openView("settings", wantsNewTab(event));
                                                    }}
                                                    title={t("version_version_is_available", {version: update.latest})}
                                                    type="button"
                                                >
                                                    <UpdateDot/>
                                                    {t("update_available")}
                                                </UpdatePill>
                                            )}
                                        </>
                                    ) : browserPreview ? (
                                        <span>{t("browser_preview")}</span>
                                    ) : null}
                                </StatusCard>
                            )}
                        </StatusDock>
                    </Main>
                </Body>

                {createMenu && (
                    <FileMenu
                        creationOnly
                        directory={createMenu.directory}
                        menu={{x: createMenu.x, y: createMenu.y, paths: [], background: true}}
                        onClose={() => setCreateMenu(null)}
                        onCreateFile={(extension) => void createItem(extension)}
                        onCreateFolder={(caseSensitive) => void createItem(null, caseSensitive)}
                        platform={appInfo?.platform}
                        shortcuts={shortcuts}
                    />
                )}

                {pathMenu && (
                    <FileMenu
                        allowCompression
                        directory={parentLocation(pathMenu.path) ?? pathMenu.path}
                        archiveCapabilities={active.listing?.archive}
                        menu={{x: pathMenu.x, y: pathMenu.y, paths: [pathMenu.path]}}
                        onAddToTray={(paths) => void addTrayPaths(paths)}
                        onAddFavorite={(paths) => void addFavoritePaths(paths)}
                        onRemoveFavorite={(paths) => void removeFavoritePaths(paths)}
                        favoritePaths={favoritePaths}
                        onExtractArchive={(paths, options) => void extractArchivesTo(paths, options)}
                        onExtractArchiveEntries={(paths, base) => void extractEntriesTo(paths, base)}
                onOpenAsArchive={(path) => void openAsArchive(path)}
                onAddToStartMenu={(path, scope, pin) => void addToStartMenu(path, scope, pin)}
                        onArchiveCreated={(created) => {
                            if (created) refreshFolderTabs(parentLocation(pathMenu.path) ?? pathMenu.path);
                        }}
                        onClose={() => setPathMenu(null)}
                        onCompressTo={(paths, name) => setPathCompress({paths, name})}
                        onCopy={(paths, cut) => void copyPaths(paths, cut)}
                        onDelete={(paths) => void deletePaths(paths, false)
                            .then(() => refreshFolderTabs(parentLocation(pathMenu.path) ?? pathMenu.path))}
                        onOpen={(path, newTab) => newTab ? openFiles(path) : void load(active.id, path)}
                        onOpenFile={(path) => void openFile(path)}
                        onPaste={(path) => void pasteInto(path).then((result) => {
                            if (result.ok) refreshFolderTabs(path);
                        })}
                        onRefresh={() => refreshFolderTabs(pathMenu.path)}
                        platform={appInfo?.platform}
                        shortcuts={shortcuts}
                        target={{path: pathMenu.path, isDirectory: true}}
                    />
                )}

                {pathCompress && (
                    <CompressDialog
                        initialDirectory={parentLocation(pathMenu?.path ?? activeFolder) ?? activeFolder}
                        initialName={pathCompress.name}
                        onCancel={() => setPathCompress(null)}
                        onCompress={async (options) => {
                            const result = await compressPaths(pathCompress.paths, options);

                            if (result.cancelled)
                                return true;

                            if (!result.ok && result.error) void showMessage(result.error);
                            return result.ok;
                        }}
                    />
                )}

                {historyMenu && (
                    <ContextMenu
                        items={[
                            {
                                label: historyName(historyMenu.tab.history[historyMenu.tab.index] ?? ""),
                                icon: <LocationGlyph location={historyMenu.tab.history[historyMenu.tab.index] ?? ""}/>,
                                tooltip: historyMenu.tab.history[historyMenu.tab.index] ?? "",
                                disabled: true,
                                onSelect: () => undefined,
                            },
                            ...historyMenu.tab.history
                                .map((path, index) => ({path, index}))
                                .filter(({index}) => historyMenu.direction === "back"
                                    ? index < historyMenu.tab.index
                                    : index > historyMenu.tab.index)
                                .sort((left, right) => historyMenu.direction === "back"
                                    ? right.index - left.index
                                    : left.index - right.index)
                                .slice(0, 24)
                                .map(({path, index}) => ({
                                    label: historyName(path),
                                    icon: <LocationGlyph location={path}/>,
                                    tooltip: path,
                                    onSelect: () => {
                                        const tab = historyMenu.tab;
                                        setHistoryMenu(null);
                                        void goTo(tab.id, path, index);
                                    },
                                })),
                        ]}
                        onClose={() => setHistoryMenu(null)}
                        x={historyMenu.x}
                        y={historyMenu.y}
                    />
                )}

                {tabMenu && "tab" in tabMenu && (
                    <ContextMenu
                        items={tabMenuItems(tabMenu.tab)}
                        onClose={() => setTabMenu(null)}
                        x={tabMenu.x}
                        y={tabMenu.y}
                    />
                )}

                {tabMenu && "group" in tabMenu && (
                    <ContextMenu
                        items={groupMenuItems(tabMenu.group)}
                        onClose={() => setTabMenu(null)}
                        x={tabMenu.x}
                        y={tabMenu.y}
                    />
                )}

                {tabPrompt && (
                    <TextPromptDialog
                        colors={tabPrompt.kind === "new-group"
                            ? GroupColors.map((color, index) => ({value: color, label: t(GroupColorNames[index])}))
                            : undefined}
                        confirmLabel={t("ok")}
                        initial={tabPrompt.kind === "rename-group" ? tabPrompt.value : t("group")}
                        initialColor={tabPrompt.kind === "new-group"
                            ? GroupColors[groups.length % GroupColors.length]
                            : undefined}
                        onCancel={() => setTabPrompt(null)}
                        onConfirm={confirmTabPrompt}
                        title={tabPrompt.kind === "rename-group" ? t("rename_group") : t("new_group")}
                    />
                )}

                {/* The text menu watches the document rather than a trigger, so it is mounted once
                    here and decides per right click whether it has anything to offer. */}
                <TextMenu/>

                {extractMenu && (
                    <ContextMenu
                        items={[
                            // The same quick group the archive menu offers, for the open archive.
                            {
                                label: t("extract_here"),
                                onSelect: () => void extractActiveArchive({base: "here"}),
                            },
                            ...(archiveSupportsInPlace ? [{
                                label: t("extract_here_and_free_the_archive_s_space"),
                                onSelect: () => void extractActiveArchive(
                                    {base: "here", deleteAfter: true, inPlace: true}),
                            }] : []),
                            {
                                label: t("extract_here_and_unpack_the_inner_archives"),
                                onSelect: () => void extractActiveArchive({base: "here", nested: true}),
                            },
                            ...(archiveSupportsInPlace ? [{
                                label: t("extract_here_free_the_space_and_unpack_the_inner_archives"),
                                onSelect: () => void extractActiveArchive(
                                    {base: "here", deleteAfter: true, inPlace: true, nested: true}),
                            }] : []),
                            {
                                label: t("extract_to_a_folder_named_after_the_archive"),
                                separatorBefore: true,
                                onSelect: () => void extractActiveArchive({base: "named"}),
                            },
                            {
                                label: t("auto_extract_to_the_current_folder"),
                                onSelect: () => void extractActiveArchive({base: "auto"}),
                            },
                            {
                                label: t("extract_here_and_delete"),
                                separatorBefore: true,
                                onSelect: () => void extractActiveArchive({base: "here", deleteAfter: true}),
                            },
                            {
                                label: t("extract_to_a_folder_and_delete_archive"),
                                onSelect: () => void extractActiveArchive({base: "named", deleteAfter: true}),
                            },
                            {
                                label: t("auto_extract_and_delete_archive"),
                                onSelect: () => void extractActiveArchive({base: "auto", deleteAfter: true}),
                            },
                            {
                                label: t("extract_to"),
                                separatorBefore: true,
                                onSelect: () => void extractActiveArchive({base: "choose"}),
                            },
                        ]}
                        onClose={() => setExtractMenu(null)}
                        x={extractMenu.x}
                        y={extractMenu.y}
                    />
                )}

                {extractDialog && (
                    <ExtractDialog
                        count={extractDialog.count}
                        destination={extractDialog.destination}
                        extractable={extractDialog.extractable}
                        inPlace={extractDialog.inPlace || extractDialog.deleteAfter}
                        inPlaceAvailable={extractDialog.supportsInPlace}
                        nested={extractDialog.nested}
                        onCancel={() => setExtractDialog(null)}
                        onExtract={(choices) => {
                            const paths = extractDialog.paths;
                            setExtractDialog(null);
                            void runExtraction(
                                paths.map((path) => ({archive: archiveFile(path), target: choices.destination})),
                                {deleteAfter: choices.deleteAfter, inPlace: choices.inPlace, nested: choices.nested},
                            );
                        }}
                    />
                )}

                {protectedDelete && (
                    <ProtectedDeleteDialog action={protectedDelete.prompt.action}
                                           delaySeconds={protectedDelete.prompt.delaySeconds}
                                           hits={protectedDelete.prompt.hits}
                                           key={protectedDelete.id}
                                           onCancel={() => {
                                               protectedDelete.resolve(false);
                                               setProtectedDelete(null);
                                           }}
                                           onConfirm={() => {
                                               protectedDelete.resolve(true);
                                               setProtectedDelete(null);
                                           }}
                                           permanent={protectedDelete.prompt.permanent}
                    />
                )}

                <MessageDialog/>
                <PasswordDialog/>
                <SshPromptDialog/>
                <ElevationDialog/>
                {propertiesRequest && <PropertiesDialog request={propertiesRequest}/>}
                {conflictPrompt && (
                    <TransferConflictDialog
                        conflicts={conflictPrompt.conflicts}
                        move={conflictPrompt.move}
                        defaultAction={settings?.conflictDefaultAction ?? configDefaults().conflictDefaultAction}
                        remember={settings?.conflictRememberChoice ?? configDefaults().conflictRememberChoice}
                        onResolve={(decisions) => {
                            conflictPrompt.resolve(decisions);
                            setConflictPrompt(null);
                        }}/>
                )}
                {sharePair && (
                    <SharePairDialog
                        code={sharePair.code}
                        deviceName={sharePair.deviceName}
                        onAccept={() => {
                            void respondSharePair(sharePair.requestId, true);
                            setSharePair(null);
                        }}
                        onReject={() => {
                            void respondSharePair(sharePair.requestId, false);
                            setSharePair(null);
                        }}
                    />
                )}

                <TooltipLayer/>
                <ResizeHandles/>
            </Root>
        </QuickAccessProvider>
    );
}

const Root = styled.div<{ $rounded: boolean }>`
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    background: var(--bg-primary);

    html.has-wallpaper & {
        background: transparent;
    }

    /* An undecorated window gets no frame from the compositor, so the corners are drawn here. */
    border-radius: ${({$rounded}) => ($rounded ? "12px" : "0")};
    box-shadow: ${({$rounded}) => ($rounded
            ? "inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)"
            : "none")};
`;

const Body = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex: 1;
    min-height: 0;
    background: radial-gradient(1200px 650px at 12% -10%, rgba(var(--accent-secondary-rgb), 0.12), transparent 60%),
    radial-gradient(900px 520px at 110% 18%, rgba(var(--accent-rgb), 0.09), transparent 55%),
    linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-media) 100%);

    html.has-wallpaper & {
        background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.3));

        /* The light artwork needs no veil: its own colours are pale enough for dark text. */
        html[data-theme="light"] & {
            background: transparent;
        }
    }
`;

/** A colour swatch for a tab group, used by the menus that create and recolour groups. */
const GroupDot = styled.span`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--text-muted);
`;

/** A closed group: an empty ring in its colour, to tell it from a group that is still open. */
const GroupRing = styled.span<{ $color: string }>`
    display: block;
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color}) => $color};
    border-radius: 50%;
    background: transparent;
`;

const Main = styled.main`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    /* The floating rail sits 8px from the edge and is 52px wide; leave the same gap on its right. */
    margin-left: 68px;

    /* Dragging the preview strip's divider moves its top on every frame, and the strip's own open
       and close already moves its top smoothly; the status card has to stay glued to it instead
       of easing behind it. Only moves with no strip motion of their own (the details pane opening
       or closing, the window resizing) use the ease. */
    &:has([data-preview-strip][data-strip-dragging]),
    &:has([data-preview-strip][data-strip-motion]) {
        --status-dock-transition: 0ms;
    }
`;

/** The page a tab shows; re-keyed by kind, so a different page slides in instead of snapping. */
const ViewShell = styled.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    ${pageInStyle}
`;

/**
 * The bar above a page's listing in the single view. Only its layout is decided here; the card
 * itself comes from `toolbarSurface`, because each split pane draws the same bar.
 */
const Toolbar = styled.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px 8px;
    padding: 8px 10px;
    ${toolbarSurface}
`;

/**
 * The block the page toolbar is placed in on the overview, where the banner starts at the top of
 * the content area and the bar therefore cannot have a row of its own. The header keeps its card
 * and floats in the band the page used to give away, so the artwork passes behind the card while
 * the card itself stays fully above it. The block is only as tall as the bar, so nothing else on
 * the page is covered.
 */
const ToolbarLayer = styled.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 6;
`;

/** The toolbar's own buttons come from the shared definition the pages also use. */
const IconButton = ToolbarButton;

/* Archive-only actions sit past a divider, so they never look like ordinary browsing buttons. */
const ArchiveActions = styled.div`
    display: flex;
    align-items: center;
    gap: 7px;
    margin-left: auto;
`;

/** A persistent reminder while browsing inside a password-protected archive. */
const ArchiveEncrypted = styled.span`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border: 1px solid rgba(251, 191, 36, 0.45);
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.12);
    color: #fbbf24;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.03em;
    white-space: nowrap;
`;

/**
 * The bar a split pane draws for itself: the single view's toolbar, one per half of the window.
 * It therefore takes the same surface and the same padding, and only gains the pane's tint.
 */
const PaneToolbar = styled.div<{ $active?: boolean }>`
    display: flex;
    align-items: center;
    gap: 7px;
    /* The card floats inside its pane instead of spanning it, matching the single view's bar. */
    margin: 8px;
    padding: 8px 10px;
    ${toolbarSurface}
    transition: background 140ms ease;

    /* The two panes used to be tinted the other way round: the pane being operated on was the light
       one. The colours themselves were right, so they are only swapped now - the idle pane carries
       the soft accent tint and the pane that owns the keyboard keeps the surface's own, solid
       colour. Nothing new enters the palette. */
    ${({$active}) => !$active && css`
        background: rgba(var(--accent-rgb), 0.07);
    `}
`;

const Split = styled.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;

const Pane = styled.div<{ $eased?: boolean; $folded?: boolean }>`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
    /* The halves grow into the stored ratio instead of snapping, and the right pane comes with
       them. A divider drag writes that ratio on every pointermove, so its easing is off then: an
       eased width cannot follow the pointer. */
    ${({$eased}) => $eased && splitPaneStyle}
    ${({$folded}) => $folded && splitFoldedStyle}
`;

const SplitDivider = styled.div<{ $closing?: boolean }>`
    position: relative;
    width: 7px;
    flex-shrink: 0;
    cursor: col-resize;
    background: transparent;
    touch-action: none;

    &::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: 3px;
        width: 1px;
        background: var(--border-color);
        transform-origin: center;
        transition: background 120ms ease, box-shadow 120ms ease;
        /* Closing folds the line away with the pane, so the divider never outlives its panes. */
        ${({$closing}) => $closing ? splitLineOutStyle : splitLineInStyle}
    }

    &:hover::before,
    &:active::before {
        background: var(--accent-primary);
        box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.45);
    }
`;

const Files = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`;

/** The single-view file page: the toolbar and list share the width left of the details pane. */
const FileArea = styled.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`;

const FileColumn = styled.div`
    /* The overview's toolbar floats over the banner, so it is placed in this column. */
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    min-height: 0;
`;

/**
 * The status information floats in one card over the bottom-right corner of the page instead of
 * taking a full-width bar away from the content. The page status sits at the card's left edge.
 */
const StatusDock = styled.div`
    position: absolute;
    right: 12px;
    bottom: 10px;
    left: 12px;
    z-index: 7;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    gap: 12px;
    pointer-events: none;
    transition: bottom var(--status-dock-transition, 180ms) cubic-bezier(0.22, 1, 0.36, 1);
`;

const StatusCard = styled.div<{ $right?: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    max-width: min(52%, 520px);
    padding: 6px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.74);
    backdrop-filter: blur(14px) saturate(115%);
    -webkit-backdrop-filter: blur(14px) saturate(115%);
    box-shadow: var(--shadow-float);
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
    pointer-events: auto;
    transition: background 140ms ease, border-color 140ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.56);
    }

    ${({$right}) => $right && css`
        flex-shrink: 0;
        max-width: 100%;
        margin-left: auto;
    `}
`;

/** A page's status line can be long; the card keeps one line and shows the rest on hover. */
const StatusLine = styled.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

/** A newer build exists; the pill is the way into the update section. */
const UpdatePill = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 9px;
    border: 1px solid rgba(var(--accent-rgb), 0.55);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    font-weight: 600;
    cursor: pointer;
    /* The pill keeps drawing attention with its pulse, but the pointer's own reply is a state
       change rather than a flash, so it eases in like every other button in the bar. */
    transition: border-color 130ms ease, background 130ms ease;
    animation: updatePulse 2.4s ease-in-out infinite;

    &:hover {
        border-color: var(--accent-primary);
        background: rgba(var(--accent-rgb), 0.32);
    }

    &:focus-visible {
        outline: 1px solid var(--border-color-focus);
        outline-offset: 2px;
    }

    @keyframes updatePulse {
        0%, 100% {
            box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0);
        }
        50% {
            box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.16);
        }
    }
`;

/** The dot that says a newer build is published. */
const UpdateDot = styled.span`
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.22);
`;

/** Marks a development build in the floating status card; release builds never render it. */
const DebugTag = styled.span`
    padding: 1px 6px;
    border: 1px solid rgba(251, 191, 36, 0.5);
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.14);
    color: #fbbf24;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`;


