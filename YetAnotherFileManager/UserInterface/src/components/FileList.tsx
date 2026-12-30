import {
    type DragEvent as ReactDragEvent,
    memo,
    type MouseEvent as ReactMouseEvent,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
    type RefObject,
    useCallback,
    useDeferredValue,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import styled from "styled-components";
import {comboMatches, comboOf, defaultShortcuts, isTyping, type ShortcutMap, wantsNewTab} from "../shortcuts";
import type {DirectoryListing, FileEntry, Place, ResolvedView} from "../api/files";
import {perFileIcon, useIcon, useIconFile, useThumbnail} from "../api/icons";
import {
    type CompressOptions,
    compressPaths,
    copyPaths,
    deletePaths,
    hasClipboardFiles,
    newFile,
    newFolder,
    openTerminal,
    pasteInto,
    renamePath,
    showProperties,
    transferPaths,
} from "../api/operations";
import {busyKindOf, type BusyPaths} from "../api/busy";
import {type FindQuery, type FindView, NoFind, rangesOf} from "../find";
import {canPreview} from "../preview";
import {quickPlace, useQuickAccess} from "../quick";
import {baseName, formatBytes, formatDate, plural, samePath} from "../utils/format";
import {typeLabel} from "../utils/fileType";
import {Timestamp} from "./Timestamp";
import {readStoredJson, readStoredNumber, writeStoredJson, writeStoredNumber} from "../storage";
import {CheckIcon, CutIcon, FolderIcon, GitBranchIcon, LinkIcon, LockIcon} from "./Icons";
import {type ArchiveExtractOptions, FileMenu} from "./FileMenu";
import {CompressDialog} from "./CompressDialog";
import {ConfirmDialog} from "./ConfirmDialog";
import {TextPromptDialog} from "./TextPromptDialog";
import {commitGit} from "../api/git";
import {type RunningProgram, RunningProgramsDialog} from "./RunningProgramsDialog";
import {type PreviewInfo, PreviewPane} from "./PreviewPane";
import {
    Dash,
    GridBody,
    GridCount,
    gridIconSize,
    GridHeader,
    GridRule,
    GridSection,
    GridSelectAll,
    InUseBadge,
    SelectAll,
    SelectionBox,
    Splitter,
    Strip,
    StripCount,
    StripHead,
    Tile,
    TileCaption,
    TileIcon,
    TileMedia,
    TileMeta,
    TileName,
    TilePreview,
    TileTextPage,
    Tiles,
} from "./EntryTiles";
import {GridSortControls, GridSortOptions} from "./GridSortControls";
import {useTextSnippet} from "../api/textPreview";
import {isTextCandidate, snippetPreviewText} from "../utils/textPreview";
import {PlaceIcon} from "./PlaceIcon";
import {DefaultTagColor, inkFor, TagPicker} from "./TagPicker";
import {BuiltinIcon, iconForName} from "../icons/fileTypes";
import {isPathDrag, readDraggedPaths, startPathDrag} from "./FileTray";
import {showMessage} from "../api/dialogs";
import {downloadSharedFile, isShareLocation} from "../api/share";
import {downloadSshFile} from "../api/ssh";
import {isSshLocation} from "../sshLocation";
import {setSelectionMenu} from "../ui/selectionMenu";
import {Pill, Spinner} from "../ui/atoms";
import {resolveViewLayout} from "../ui/viewMode";
import {type LocalizationKey, type Translate, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {type EntryGroup, groupEntries, GridRules, PreviewKindRules} from "../ui/grouping";
import {smoothScrollTo} from "../ui/smoothScroll";
import {DefaultStripHeight, useImageStrip, useStripPresence} from "../ui/imageStrip";
import {ResetColumnWidthsEvent, ViewColumns} from "../ui/viewColumns";
import {elevatedPanel} from "../ui/panel";
import {
    appendListingOrder,
    buildListingOrder,
    listingQueryKey,
    sliceListingSnapshot,
    snapshotPayloadOf,
    type ListingOrder,
    type ListingQuerySpec,
    type ListingSnapshotData,
} from "../ui/listingKeys";
import {appendListingSnapshot, buildListingSnapshot} from "../ui/listingSnapshot";
import {isPerfEnabled, perfFolderPainted} from "../api/perf";
import {
    createListingWorkerClient,
    ListingWorkerThreshold,
    listingWorkerSupported,
    type ListingWorkerClient,
} from "../ui/listingWorker";

/**
 * How many preview tiles the strip mounts at once. A huge folder would stall the window if every
 * tile existed at the same time, so the strip starts with a page and grows as it scrolls; the count
 * beside its title says how much of the folder is drawn.
 */
const PreviewPage = 200;

/** How long a select-all waits for the rest of the folder before it takes what is loaded. */
const SelectAllGraceMs = 3000;

interface FileListProps {
    listing: DirectoryListing | null;
    loading: boolean;
    error: string | null;
    /** The search that is open, if any; absent means "no search". */
    find?: FindView;
    /** List or grid, the icon size, the visible columns and the sort order. */
    view: ResolvedView;
    /** Show the preview panel under the list; a window-wide setting. */
    showImages: boolean;
    /** Show file previews in list rows; a window-wide setting. */
    listPreviews?: boolean;
    /** How tall the panel is; the divider above it changes this. */
    imageStripHeight?: number;
    onImageStripHeight?: (height: number) => void;
    onSort: (column: string) => void;
    /** Show the sort field and direction above a grid, where no column headers exist. */
    showSortControls?: boolean;
    onSetTags?: (name: string, tags: string[], colors?: Record<string, string>) => void;
    onOpen: (path: string, newTab?: boolean) => void;
    /** Double-clicking a file hands it to the system; without this, files are inert. */
    onOpenFile?: (path: string, newTab?: boolean) => void;
    /** Show a checkbox in front of every entry. */
    showCheckboxes?: boolean;
    /** Open entries with one click instead of two. */
    openOnSingleClick?: boolean;
    /** Key bindings; the defaults are used when the overview does not pass them. */
    shortcuts?: ShortcutMap;
    /** Whether this list owns the global file-manager shortcuts. */
    enableShortcuts?: boolean;
    /** Bumped when an outside operation changed the listing, so stale selection is dropped. */
    refreshToken?: number;
    /** Reloads the folder after an operation changed it. */
    onRefresh?: () => void;
    /** Asks for the next page when the end of what is loaded comes into view. */
    onLoadMore?: () => void;
    /** Fetches the pages a scrollbar drag skipped past, so the bar can land on any row. */
    onLoadRest?: () => void;
    /** Selects every entry of the folder, fetching the pages that are not loaded yet. */
    onEnsureComplete?: () => void;
    /** Applies a successful rename to the owner's listing, so a stale row cannot be renamed again. */
    onRename?: (from: string, to: string) => void;
    /** Called after a copy or cut put files on the system clipboard. */
    onClipboardChanged?: () => void;
    /** Paths that were cut, so their rows can say they are about to move. */
    cutPaths?: ReadonlySet<string>;
    /** Moves or copies dropped paths into a folder. */
    onTransfer?: (paths: string[], target: string, move: boolean) => void;
    /** Adds the selection to the floating file tray without dragging it. */
    onAddToTray?: (paths: string[]) => void;
    /** The host platform; the Windows share sheet has no Linux equivalent. */
    platform?: string;
    /** Pins the selection to the overview's Favorites panel. */
    onAddFavorite?: (paths: string[]) => void;
    /** Removes the selection from Favorites; shown when every selected path is already pinned. */
    onRemoveFavorite?: (paths: string[]) => void;
    /** Normalized favorite paths, so the menu can pick Add or Remove. */
    favoritePaths?: string[];
    /** Extracts the archives selected in the list to the chosen place. */
    onExtractArchive?: (paths: string[], options: ArchiveExtractOptions) => void;
    /** Extracts selected entries from inside an archive view into a folder on disk. */
    onExtractArchiveEntries?: (paths: string[], base: "here" | "choose") => void;
    onOpenAsArchive?: (path: string) => void;
    onAddToStartMenu?: (path: string, scope: "user" | "machine", pin: boolean) => void;
    /** Called after a paste, so the tray can drop entries the move consumed. */
    onPaste?: () => void;
    /** Ask before moving items to the recycle bin. Shift+Del always asks. */
    confirmDelete?: boolean;
    /** Play audio in video previews; off means muted. */
    previewVideoAudio?: boolean;
    /** Start a video preview automatically; off means the user presses play. */
    previewVideoAutoplay?: boolean;
    /** Draw the right-side details pane for this list. */
    showDetails?: boolean;
    /** Reports the entry (or current folder) the details pane should show. */
    onPreviewInfo?: (info: PreviewInfo | null) => void;
    /** Called when the user interacts with this pane, so a shared pane knows which side is active. */
    onActivate?: () => void;
    /** Gallery pages group by a label instead of the file browser's type sections. */
    groupOf?: (entry: FileEntry) => { id: string; label: string };
    /** Called as the grid scrolls; the gallery uses it to load the next page. */
    onGridScroll?: (element: HTMLDivElement) => void;
    /** Rendered after the tiles, such as the gallery's load-more sentinel. */
    gridFooter?: ReactNode;
    /** The gallery has no folder of its own, so a right click on blank space does nothing. */
    allowBackgroundMenu?: boolean;
    /** No edits or drops; a read-only archive still opens its context menu for Copy and Extract. */
    readOnly?: boolean;
    /** A picker's own way out: the menu's first entry chooses what it points at. */
    onSelectEntry?: (paths: string[]) => void;
    /** A picker opens a file with the system's application, leaving the dialog open. */
    onOpenExternally?: (path: string) => void;
    /** Reports the checked paths, so a host that draws its own footer can follow the selection. */
    onSelectionChange?: (paths: string[]) => void;
    /** Reports how many entries are selected, for a toolbar menu button. */
    onSelectionCountChange?: (count: number) => void;
    /** Opens this list's context menu for the current selection from a host button. */
    selectionMenuRequest?: { token: number; x: number; y: number } | null;
    /** Registry id for a header button that reopens this list's context menu. */
    selectionMenuId?: string;
    /** A picker that returns one path still uses the checkboxes, but only one at a time. */
    singleSelect?: boolean;
    /** A freshly created path that should enter rename as soon as the listing shows it. */
    pendingRename?: string | null;
    pendingRenameToken?: number;
    /** Bumped by the find bar's "select all matches" button. */
    selectMatchesToken?: number;
    /**
     * Paths the host wants selected in this folder, such as the entries a move from the file tray
     * just created. The token makes the same paths requestable twice.
     */
    selectRequest?: { directory: string; paths: string[]; token: number } | null;
    /** The paths an operation is changing right now; their rows are locked until it ends. */
    busyPaths?: BusyPaths;
}

interface RowModel {
    /**
     * Unique within the listing. Archive entries may share a fullPath (duplicate member names), so
     * the source entry index keeps React rows and tiles distinct while selection stays path-based.
     */
    key: string;
    entry: FileEntry;
    place?: Place;
    label: string;
    ranges: [number, number][] | null;
    tags: string[];
    /** Porcelain v2's two status letters for this entry, when it is inside a repository. */
    git: string | null;
    /** True when this directory is the root of a git repository. */
    repository: boolean;
    /** True when the entry was cut and will move the next time something is pasted. */
    cut?: boolean;
}

interface WorkerListingReply {
    generation: number;
    request: number;
    specKey: string;
    order: Uint32Array;
    matched: Uint8Array;
}

/** Used when nothing is cut, so the prop has a stable identity. */
const NoPaths: ReadonlySet<string> = new Set();

/** Used when nothing is busy, so the prop has a stable identity. */
const NoBusy: BusyPaths = {};

/** Where the dragged column widths live, and how narrow or wide one may become. */
const ColumnWidthKey = "yafm.columnWidths";

const MinColumnWidth = 64;
const MaxColumnWidth = 720;
const MinNameWidth = 160;

/** The scrolling list body adds 8px above and 22px below its rows. */
const ListBodyPadding = 8 + 22;

/** The fixed height of a category heading in the grouped list, so the virtual window can place it. */
const ListSectionHeaderHeight = 32;

/** Key for one row of a listing; the source index keeps duplicate archive paths distinct. */
export function listingRowKey(path: string, index: number): string {
    return `${path}\u0000${index}`;
}

/** Clamps a list scroll offset so a listing that shrank cannot leave the viewport past its rows. */
export function clampListScrollTop(top: number, height: number, rowHeight: number, virtualRows: number,
                                   paddingY = 0): number {
    const row = Math.max(1, Number.isFinite(rowHeight) ? rowHeight : 0);
    const rows = Number.isFinite(virtualRows) ? Math.max(0, Math.floor(virtualRows)) : 0;
    const view = Math.max(1, Number.isFinite(height) ? height : 0);
    const padding = Number.isFinite(paddingY) ? Math.max(0, paddingY) : 0;
    const max = Math.max(0, rows * row + padding - view);
    const safeTop = Number.isFinite(top) ? top : 0;

    return Math.min(Math.max(0, safeTop), max);
}

export interface ListWindowSlice {
    /** The clamped scroll offset the window was computed from. */
    top: number;
    /** Index of the first virtual row slot to draw. */
    start: number;
    /** Index past the last virtual row slot to draw. */
    end: number;
    /** Index past the last loaded row drawn. */
    loadedEnd: number;
    /** Placeholder rows standing in for unloaded entries inside the window. */
    pending: number;
}

/** Computes the mounted slice of a virtual list, clamped so valid listings never show an empty window. */
export function listWindowSlice(top: number, height: number, rowHeight: number, virtualRows: number,
                                loaded: number, paddingY = 0): ListWindowSlice {
    const row = Math.max(1, Number.isFinite(rowHeight) ? rowHeight : 0);
    const rows = Number.isFinite(virtualRows) ? Math.max(0, Math.floor(virtualRows)) : 0;
    const loadedRows = Math.min(rows, Number.isFinite(loaded) ? Math.max(0, Math.floor(loaded)) : 0);
    const view = Math.max(1, Number.isFinite(height) ? height : 0);
    const clamped = clampListScrollTop(top, view, row, rows, paddingY);
    const start = rows === 0
        ? 0
        : Math.min(Math.max(0, Math.floor(clamped / row) - 4), rows - 1);
    const end = rows === 0
        ? 0
        : Math.min(rows, start + Math.ceil(view / row) + 10);
    const loadedEnd = Math.min(end, loadedRows);
    const pending = Math.max(0, end - Math.max(start, loadedRows));

    return {top: clamped, start, end, loadedEnd, pending};
}

/** Clamped scroll slice of a list whose sections have mixed fixed heights. */
export function offsetListWindowSlice(top: number, height: number, offsets: readonly number[],
                                      loadedHeight: number, virtualItems: number, rowHeight: number,
                                      paddingY = 0): { top: number; start: number; end: number } {
    const fallback = Math.max(1, Number.isFinite(rowHeight) ? rowHeight : 0);
    const items = Number.isFinite(virtualItems) ? Math.max(0, Math.floor(virtualItems)) : 0;
    const offsetAt = (index: number) => {
        if (index <= 0)
            return 0;
        if (index < offsets.length)
            return offsets[index];
        return loadedHeight + (index - offsets.length) * fallback;
    };
    const total = offsetAt(items);
    const view = Math.max(1, Number.isFinite(height) ? height : 0);
    const clamped = Math.min(Math.max(0, Number.isFinite(top) ? top : 0),
        Math.max(0, total + Math.max(0, paddingY) - view));

    const lowerBound = (target: number) => {
        let low = 0;
        let high = items;
        while (low < high) {
            const mid = (low + high) >> 1;
            if (offsetAt(mid) < target)
                low = mid + 1;
            else
                high = mid;
        }
        return low;
    };

    const start = items === 0 ? 0 : Math.max(0, lowerBound(clamped) - 4);
    const end = items === 0
        ? 0
        : Math.min(items, Math.max(start, lowerBound(clamped + view + fallback * 4)));

    return {top: clamped, start, end};
}

/** One row of a grouped list, either a category heading or one entry of the folder. */
type ListDisplayItem =
    | {kind: "header"; key: string; label: EntryGroup<RowModel, string>["label"]; items: RowModel[]}
    | {kind: "row"; key: string; row: RowModel};

/** The scroll state of the list body, tagged with the listing it belongs to. */
interface ListWindowState {
    top: number;
    height: number;
    path: string;
}

/** The folder or file row under a drag. Cross-window drags can target the container itself. */
function rowUnderPointer(event: ReactDragEvent<HTMLDivElement>): HTMLElement | null {
    const direct = event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-path]")
        : null;
    if (direct)
        return direct;

    return typeof document.elementFromPoint === "function"
        ? document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-path]") ?? null
        : null;
}

export function FileList({
                             listing,
                             loading,
                             error,
                             find = NoFind,
                             view,
                             showImages,
                             listPreviews = true,
                             imageStripHeight = DefaultStripHeight,
                             onImageStripHeight,
                             onSort,
                             showSortControls = false,
                             onSetTags,
                             onOpen,
                             onOpenFile,
                             onSelectEntry,
                             onOpenExternally,
                             showCheckboxes = true,
                             openOnSingleClick = false,
                             shortcuts = defaultShortcuts(),
                             enableShortcuts = true,
                             refreshToken = 0,
                             onRefresh,
                             onRename,
                             onClipboardChanged,
                             cutPaths = NoPaths,
                             onTransfer,
                             onAddToTray,
                             platform,
                             onAddFavorite,
                             onRemoveFavorite,
                             favoritePaths,
                             onExtractArchive,
                             onExtractArchiveEntries,
                             onOpenAsArchive,
                             onAddToStartMenu,
                             onPaste,
                             confirmDelete = false,
                             previewVideoAudio = false,
                             previewVideoAutoplay = true,
                             showDetails = true,
                             onPreviewInfo,
                             onActivate,
                             groupOf,
                             onGridScroll,
                             gridFooter,
                             allowBackgroundMenu = true,
                             readOnly = false,
                             onSelectionChange,
                             onSelectionCountChange,
                             selectionMenuRequest,
                             selectionMenuId,
                             singleSelect = false,
                             pendingRename = null,
                             pendingRenameToken = 0,
                             selectMatchesToken = 0,
                             selectRequest = null,
                             onLoadMore,
                             onLoadRest,
                             onEnsureComplete,
                             busyPaths = NoBusy,
                         }: FileListProps) {
    const t = useTranslation();
    const quick = useQuickAccess();
    const currentRow = useRef<HTMLDivElement | null>(null);
    const pendingSelect = useRef<string[] | null>(null);
    /** The select-all waiting for the rest of the folder; the rows that arrive then finish it. */
    const pendingAll = useRef<"rows" | "previews" | null>(null);
    const pendingAllTimer = useRef(0);
    const head = useRef<HTMLDivElement | null>(null);
    const body = useRef<HTMLDivElement | null>(null);
    /** The scroll position waiting for the next frame, and the node it was read from. */
    const scrollFrame = useRef(0);
    const scrollNode = useRef<HTMLDivElement | null>(null);
    const [listWindow, setListWindow] = useState<ListWindowState>(() => ({
        top: 0,
        height: 640,
        path: listing?.path ?? "",
    }));
    const cancelListScrollFrame = useCallback(() => {
        if (scrollFrame.current !== 0) {
            cancelAnimationFrame(scrollFrame.current);
            scrollFrame.current = 0;
        }

        scrollNode.current = null;
    }, []);
    const anchor = useRef<string | null>(null);
    const listingPathRef = useRef(listing?.path ?? "");
    listingPathRef.current = listing?.path ?? "";
    /** Whether the pointer is over the preview strip, where Ctrl+A means that strip alone. */
    const stripHover = useRef(false);

    /** Which pane the arrow keys walk: the preview strip after a click in it, else the list. */
    const stripFocused = useRef(false);

    /** The scrolling boxes the keys measure: the main grid, and the strip's own grid of pictures. */
    const gridPane = useRef<HTMLDivElement>(null);
    const stripPane = useRef<HTMLDivElement>(null);
    const [tagTarget, setTagTarget] = useState<{ entry: FileEntry; x: number; y: number } | null>(null);
    const strip = useImageStrip(imageStripHeight, onImageStripHeight);
    /** How much of the strip's folder is drawn; it grows by a page when the strip reaches its end. */
    const [previewLimit, setPreviewLimit] = useState(PreviewPage);
    const [selected, setSelected] = useState<Set<string>>(() => new Set());
    // Column widths the user dragged, by column id; a column without an entry keeps its default.
    const [widths, setWidths] = useState<Record<string, number>>(
        () => readStoredJson<Record<string, number>>(ColumnWidthKey) ?? {});
    // The context menu reads these through refs so its handler stays stable; otherwise every
    // selection change would hand new props to every memoized row.
    const selectedRef = useRef(selected);
    const rowsRef = useRef<RowModel[]>([]);
    selectedRef.current = selected;
    // A host that draws its own status bar follows the same selection the grid uses.
    useEffect(() => onSelectionChange?.([...selected]), [selected, onSelectionChange]);
    useEffect(() => onSelectionCountChange?.(selected.size), [selected, onSelectionCountChange]);

    // The toolbar's menu button asks this list to open exactly the menu a right click would.
    useEffect(() => {
        const request = selectionMenuRequest;
        if (!request || request.token === lastSelectionMenu.current)
            return;

        lastSelectionMenu.current = request.token;
        const paths = [...selectedRef.current].filter((path) => !busyKindOf(busyPaths, path));
        if (paths.length === 0)
            return;

        setMenu({x: request.x, y: request.y, paths, background: false});
        void hasClipboardFiles().then(setCanPaste, () => setCanPaste(false));
    }, [busyPaths, selectionMenuRequest]);
    const [menu, setMenu] = useState<{ x: number; y: number; paths: string[]; background: boolean } | null>(null);
    const lastSelectionMenu = useRef(0);
    const [compressDialog, setCompressDialog] = useState<{ paths: string[]; name: string } | null>(null);
    /** The paths a commit was started from, or null while no message is being asked for. */
    const [gitCommit, setGitCommit] = useState<string[] | null>(null);
    const [pendingConfirm, setPendingConfirm] = useState<{
        paths: string[];
        permanent: boolean;
        /** The selection holds a running program, so the question is about its shortcuts. */
        running?: boolean;
        /** The delete cannot go ahead at all, so the dialog only informs. */
        blocked?: boolean;
        programs?: RunningProgram[];
        resolve: (ok: boolean) => void;
    } | null>(null);
    const [renaming, setRenaming] = useState<{ path: string; value: string } | null>(null);
    const renamingRef = useRef(renaming);
    renamingRef.current = renaming;
    const handledRenameRequest = useRef(0);
    const activateRef = useRef(onActivate);
    activateRef.current = onActivate;
    const [previewWidth, setPreviewWidth] = useState(() => {
        const saved = readStoredNumber("yafm.preview.width", 320);
        return saved >= 220 ? saved : 320;
    });

    const resizePreview = useCallback((width: number) => {
        setPreviewWidth(width);
    }, []);
    const commitPreviewWidth = useCallback((width: number) => {
        writeStoredNumber("yafm.preview.width", width);
    }, []);
    const [canPaste, setCanPaste] = useState(false);

    /** Opens the same menu a right click would, for the current selection. */
    const openSelectionMenuAt = useCallback((x: number, y: number) => {
        const paths = [...selectedRef.current];
        if (paths.length === 0)
            return;

        setMenu({x, y, paths, background: false});
        void hasClipboardFiles().then(setCanPaste, () => setCanPaste(false));
    }, []);

    useEffect(() => {
        if (!selectionMenuId)
            return;

        setSelectionMenu(selectionMenuId, selected.size > 0 ? openSelectionMenuAt : null);
        return () => setSelectionMenu(selectionMenuId, null);
    }, [selectionMenuId, selected, openSelectionMenuAt]);

    // A new folder starts with nothing selected; an operation that renamed a path drops it too.
    useEffect(() => {
        setSelected(new Set());
        setRenaming(null);
        setMenu(null);
        anchor.current = null;
    }, [listing?.path]);

    // An outside operation (undo, hidden files) invalidates the selected paths.
    useEffect(() => {
        setSelected(new Set());
        setRenaming(null);
        anchor.current = null;
    }, [refreshToken]);

    // Typing a letter jumps to the first match; the row has to be brought into view with it.
    const searching = find.query.length > 0;
    // Kept stable so a memoized row only re-renders when the columns themselves change.
    const visible = useMemo(
        () => ViewColumns.filter((column) => view.columns?.includes(column.id)),
        [view.columns],
    );
    const showTarget = view.columns?.includes("linkTarget") ?? false;

    /** The width of one column, with whatever the user dragged for it. */
    const widthOf = useCallback(
        (column: { id: string; width: number }) =>
            Math.min(MaxColumnWidth, Math.max(MinColumnWidth, widths[column.id] ?? column.width)),
        [widths]);

    const template = useMemo(
        () => `minmax(160px, 1fr) ${visible.map((column) => `${widthOf(column)}px`).join(" ")}`.trim(),
        [visible, widthOf],
    );

    // A drag on a header's right edge. The window keeps its width: a divider takes room from the
    // column beside it, so nothing shifts sideways and the row never grows wider than the view.
    // The name column is the flexible one, so its divider simply squeezes the first column.
    const dragColumn = useRef<{
        left: { id: string; start: number };
        right?: { id: string; start: number };
        startX: number;
        nameStart: number;
    } | null>(null);

    const nameRef = useRef<HTMLDivElement | null>(null);

    const measuredName = () => Math.floor(nameRef.current?.getBoundingClientRect().width ?? MinNameWidth);

    /** Starts a drag between the name and the first column; dragging right widens the name. */
    const startNameResize = (event: ReactPointerEvent) => {
        const first = visible[0];
        if (!first) return;

        event.preventDefault();
        event.stopPropagation();

        dragColumn.current = {
            left: {id: first.id, start: widthOf(first)},
            startX: event.clientX,
            nameStart: measuredName(),
        };
    };

    /** Starts a drag between two columns; the room moves from one to the other. */
    const startColumnResize = (event: ReactPointerEvent, index: number) => {
        const left = visible[index];
        const right = visible[index + 1];
        if (!left || !right) return;

        event.preventDefault();
        event.stopPropagation();

        dragColumn.current = {
            left: {id: left.id, start: widthOf(left)},
            right: {id: right.id, start: widthOf(right)},
            startX: event.clientX,
            nameStart: 0,
        };
    };

    const resetWidth = (id: string) =>
        setWidths((current) => {
            const next = {...current};
            delete next[id];
            writeStoredJson(ColumnWidthKey, next);
            return next;
        });

    useEffect(() => {
        let frame = 0;
        let latestX = 0;

        const applyMove = () => {
            frame = 0;

            const drag = dragColumn.current;
            if (!drag) return;

            const delta = latestX - drag.startX;

            setWidths((current) => {
                if (!drag.right) {
                    // The name divider: dragging right shrinks the first column and the flexible
                    // name takes that room, so it stops when the name or the column hits its limit.
                    const room = Math.max(0, drag.nameStart - MinNameWidth);
                    const width = Math.min(
                        Math.min(MaxColumnWidth, drag.left.start + room),
                        Math.max(MinColumnWidth, drag.left.start - delta));

                    return current[drag.left.id] === width ? current : {...current, [drag.left.id]: width};
                }

                const total = drag.left.start + drag.right.start;
                const wanted = Math.min(MaxColumnWidth, Math.max(MinColumnWidth, drag.left.start + delta));
                const leftWidth = Math.min(
                    Math.min(MaxColumnWidth, total - MinColumnWidth),
                    Math.max(Math.max(MinColumnWidth, total - MaxColumnWidth), wanted));

                return {...current, [drag.left.id]: leftWidth, [drag.right.id]: total - leftWidth};
            });
        };

        const move = (event: PointerEvent) => {
            if (!dragColumn.current) return;

            latestX = event.clientX;
            if (frame === 0) frame = requestAnimationFrame(applyMove);
        };

        const stop = () => {
            if (!dragColumn.current) return;

            if (frame !== 0) {
                cancelAnimationFrame(frame);
                applyMove();
            }

            dragColumn.current = null;
            setWidths((current) => {
                writeStoredJson(ColumnWidthKey, current);
                return current;
            });
        };

        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", stop);
        window.addEventListener("pointercancel", stop);

        return () => {
            if (frame !== 0) cancelAnimationFrame(frame);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", stop);
            window.removeEventListener("pointercancel", stop);
        };
    }, []);

    // The view menu resets every dragged width at once; each list hears it, so both panes agree.
    useEffect(() => {
        const reset = () => setWidths(() => {
            writeStoredJson(ColumnWidthKey, {});
            return {};
        });

        window.addEventListener(ResetColumnWidthsEvent, reset);
        return () => window.removeEventListener(ResetColumnWidthsEvent, reset);
    }, []);

    // The window builds a fresh find object on every render; only its own values matter to the
    // listing, so the expensive memo below must not depend on that identity.
    const findQuery = useMemo<FindQuery>(
        () => ({
            query: find?.query ?? "",
            matchCase: find?.matchCase ?? false,
            regex: find?.regex ?? false,
        }),
        [find?.query, find?.matchCase, find?.regex]);

    const findMode = find?.mode ?? "dim";

    // The list follows the query one step behind: typing stays responsive in a folder with tens of
    // thousands of entries, and the bar still shows every character at once.
    const deferredQuery = useDeferredValue(findQuery);

    // The query/sort flags the worker and the synchronous path both need. `searching` is the current
    // query while `query` is the deferred one, matching the list's existing frame-lag contract.
    const spec = useMemo<ListingQuerySpec>(
        () => ({
            searching,
            query: deferredQuery,
            mode: findMode,
            sort: view.sort,
            descending: view.sortDescending,
            ordered: listing?.ordered ?? false,
        }),
        [searching, deferredQuery, findMode, view.sort, view.sortDescending, listing?.ordered]);
    const specKey = useMemo(() => listingQueryKey(spec), [spec]);

    const [workerFailed, setWorkerFailed] = useState(false);
    const [workerReply, setWorkerReply] = useState<WorkerListingReply | null>(null);
    const workerClient = useRef<ListingWorkerClient | null>(null);
    const workerRequest = useRef(0);
    const workerRequestSpec = useRef("");
    const workerSent = useRef<{ generation: number; length: number } | null>(null);
    const workerGeneration = useRef(0);
    const snapshotCache = useRef<{
        shape: unknown[];
        entries: FileEntry[];
        data: ListingSnapshotData;
        generation: number;
        types: boolean;
    } | null>(null);

    // Only a folder past the threshold (and only while a worker still exists) leaves the main thread.
    const useWorker = (listing?.entries.length ?? 0) > ListingWorkerThreshold
        && !workerFailed && listingWorkerSupported();

    // The compact snapshot changes only when a listing changes, never on a query or sort change.
    // Appending a page extends the same arrays so the worker gets a slice instead of a full clone.
    const snapshot = useMemo(() => {
        if (!listing) return null;

        const needsTypes = view.sort === "type";
        const shape: unknown[] = [
            listing.path, listing.signature, listing.tags, listing.folderSizes, listing.counts, quick, t,
        ];
        const cached = snapshotCache.current;
        const sameShape = cached !== null && shape.length === cached.shape.length
            && shape.every((value, index) => value === cached.shape[index]);
        const appended = cached !== null && sameShape
            && cached.entries.length <= listing.entries.length
            && (cached.entries.length === 0
                || (cached.entries[0] === listing.entries[0]
                    && cached.entries[cached.entries.length - 1] === listing.entries[cached.entries.length - 1]));

        if (cached && appended && (!needsTypes || cached.types)) {
            if (listing.entries.length > cached.entries.length)
                appendListingSnapshot(cached.data, listing.entries, cached.entries.length, listing.entries.length,
                    listing, quick, t, cached.types);

            cached.entries = listing.entries;
            return {data: cached.data, generation: cached.generation, count: listing.entries.length, types: cached.types};
        }

        const includeTypes = needsTypes || (cached?.types ?? false);
        const data = buildListingSnapshot(listing.entries, listing, quick, t, includeTypes);
        const generation = ++workerGeneration.current;

        snapshotCache.current = {shape, entries: listing.entries, data, generation, types: includeTypes};
        return {data, generation, count: listing.entries.length, types: includeTypes};
    }, [listing?.entries, listing?.path, listing?.signature, listing?.tags, listing?.folderSizes,
        listing?.counts, view.sort === "type", quick, t]);

    const snapshotRef = useRef(snapshot);
    snapshotRef.current = snapshot;

    useEffect(() => {
        if (!useWorker || workerClient.current) return;

        const client = createListingWorkerClient((reply) => {
            if (reply.generation !== snapshotRef.current?.generation
                || reply.request !== workerRequest.current)
                return;

            setWorkerReply({...reply, specKey: workerRequestSpec.current});
        }, () => setWorkerFailed(true));

        if (!client) {
            setWorkerFailed(true);
            return;
        }

        workerClient.current = client;
        workerSent.current = null;
        setWorkerReply(null);
    }, [useWorker]);

    useEffect(() => {
        const client = workerClient.current;
        if (!useWorker || !client || !snapshot) return;

        const sent = workerSent.current;

        if (!sent || sent.generation !== snapshot.generation) {
            client.snapshot(snapshot.generation, snapshotPayloadOf(snapshot.data));
            workerSent.current = {generation: snapshot.generation, length: snapshot.count};
            return;
        }

        if (sent.length < snapshot.count) {
            client.append(snapshot.generation, sliceListingSnapshot(snapshot.data, sent.length, snapshot.count));
            workerSent.current = {generation: snapshot.generation, length: snapshot.count};
        } else if (sent.length > snapshot.count) {
            client.snapshot(snapshot.generation, snapshotPayloadOf(snapshot.data));
            workerSent.current = {generation: snapshot.generation, length: snapshot.count};
        }
    }, [useWorker, snapshot?.generation, snapshot?.count]);

    useEffect(() => {
        const client = workerClient.current;
        if (!useWorker || !client || !snapshot) return;

        const request = ++workerRequest.current;
        workerRequestSpec.current = specKey;
        client.query(snapshot.generation, request, spec);
    }, [useWorker, snapshot?.generation, snapshot?.count, spec, specKey]);

    useEffect(() => () => {
        workerClient.current?.dispose();
        workerClient.current = null;
        workerSent.current = null;
    }, []);

    // Below the threshold, or after a worker failure, the same compact arrays are ordered on the
    // main thread by the same shared function; a page still only merges into the existing order.
    const syncOrderCache = useRef<{
        generation: number;
        specKey: string;
        order: Uint32Array;
        matched: Uint8Array;
    } | null>(null);

    const syncOrder = useMemo<ListingOrder | null>(() => {
        if (!snapshot || useWorker) return null;

        const cached = syncOrderCache.current;
        const data = snapshot.data;

        if (cached && cached.generation === snapshot.generation && cached.specKey === specKey
            && cached.matched.length <= snapshot.count) {
            if (cached.matched.length < snapshot.count) {
                const next = appendListingOrder(data.labels, data, cached, cached.matched.length, spec);
                syncOrderCache.current = {
                    generation: snapshot.generation,
                    specKey,
                    order: next.order,
                    matched: next.matched,
                };
                return next;
            }

            return {order: cached.order, matched: cached.matched};
        }

        const next = buildListingOrder(data.labels, data, spec);
        syncOrderCache.current = {
            generation: snapshot.generation,
            specKey,
            order: next.order,
            matched: next.matched,
        };
        return next;
    }, [snapshot, useWorker, spec, specKey]);

    const workerOrderPending = useWorker && !(workerReply && snapshot
        && workerReply.generation === snapshot.generation
        && workerReply.specKey === specKey
        && workerReply.matched.length === snapshot.count);

    // Rebuilding every row on each page turned a long scroll into a stall: appending 400 entries to
    // a 100 000 entry folder mapped and sorted all 100 000 again. The cache keeps the rows that were
    // already built and only maps the page that arrived, as long as the listing is still the same
    // one. A rename bumps the signature, so a locally changed row is never kept by mistake.
    const rowCache = useRef<{
        shape: unknown[];
        entries: FileEntry[];
        path: string;
        byIndex: RowModel[];
        rows: RowModel[];
    } | null>(null);
    const rowsPending = useRef(false);

    const rows = useMemo(() => {
        if (!listing || !snapshot) {
            rowsPending.current = false;
            return [];
        }

        const reply = workerReply;
        const workerCurrent = useWorker && reply !== null
            && reply.generation === snapshot.generation
            && reply.specKey === specKey
            && reply.matched.length === snapshot.count;
        const shape: unknown[] = [
            listing.path,
            listing.signature,
            listing.tags,
            listing.git,
            listing.repositories,
            quick,
            cutPaths,
            spec.searching,
            spec.query,
        ];
        const cached = rowCache.current;
        const sameShape = cached !== null && shape.length === cached.shape.length
            && shape.every((value, index) => value === cached.shape[index]);

        if (useWorker && !workerCurrent) {
            // Keep the same folder's rows while the worker catches up; a different listing waits.
            const reusable = cached !== null && sameShape && cached.path === listing.path
                && cached.byIndex.length <= listing.entries.length
                && cached.entries.length <= listing.entries.length
                && (cached.entries === listing.entries
                    || cached.entries.length === 0
                    || (cached.entries[0] === listing.entries[0]
                        && cached.entries[cached.entries.length - 1] === listing.entries[cached.entries.length - 1]));

            rowsPending.current = !reusable;
            return reusable && cached ? cached.rows : [];
        }

        const result: ListingOrder | null = useWorker
            ? reply === null ? null : {order: reply.order, matched: reply.matched}
            : syncOrder;

        if (!result) {
            rowsPending.current = false;
            return [];
        }

        rowsPending.current = false;

        // Git reports paths in the repository's casing; a folder entry may differ in case on a
        // case-insensitive volume, so the lookup ignores it. Only changed entries are present, so
        // this map is as small as the repository's working tree.
        const gitByName = listing.git
            ? new Map(Object.entries(listing.git.entries).map(([name, code]) => [name.toLowerCase(), code]))
            : null;

        const repositories = listing.repositories
            ? new Set(listing.repositories)
            : null;

        const toRow = (entry: FileEntry, index: number): RowModel => {
            // Quick access places are folders; looking them up for every file would normalize
            // two paths per file on each sort or search.
            const place = entry.isDirectory ? quickPlace(quick, entry.fullPath) : undefined;
            const label = place?.name || entry.name;

            return {
                key: listingRowKey(listing.path, index),
                entry,
                place,
                label,
                ranges: spec.searching && result.matched[index] === 1 ? rangesOf(label, spec.query) : null,
                tags: listing.tags[entry.name] ?? [],
                git: gitByName?.get(entry.name.toLowerCase()) ?? null,
                repository: entry.isDirectory && (repositories?.has(entry.name) ?? false),
                cut: cutPaths.has(entry.fullPath),
            };
        };

        const appended = cached !== null && sameShape
            && cached.byIndex.length <= listing.entries.length
            && cached.entries.length <= listing.entries.length
            && (cached.entries.length === 0
                || (cached.entries[0] === listing.entries[0]
                    && cached.entries[cached.entries.length - 1] === listing.entries[cached.entries.length - 1]));

        const byIndex = cached && appended ? cached.byIndex : new Array<RowModel>(listing.entries.length);
        const built: RowModel[] = [];

        for (let at = 0; at < result.order.length; at++) {
            const index = result.order[at];
            const entry = listing.entries[index];
            if (!entry) continue;

            let row = byIndex[index];

            // The cache is reused only while the entry at this index is still the very same object;
            // a same-path reload that replaced entries must not keep stale row models.
            if (!row || row.entry !== entry) {
                row = toRow(entry, index);
                byIndex[index] = row;
            }

            built.push(row);
        }

        rowCache.current = {shape, entries: listing.entries, path: listing.path, byIndex, rows: built};
        return built;
    }, [
        listing?.entries, listing?.tags, listing?.path, listing?.signature, listing?.git, listing?.repositories,
        quick, cutPaths, spec, specKey, snapshot, useWorker, workerReply, syncOrder,
    ]);

    const workerListingPending = rowsPending.current;
    const loadingRows = (loading && !listing) || workerListingPending;
    rowsRef.current = rows;
    const layout = useMemo(() => resolveViewLayout(view.mode, listing?.entries),
        [view.mode, listing?.entries]);
    const gridMode = layout === "grid";

    // Startup/folder-open timing: records the first frame after the live listing's rows commit.
    // The hook itself is a no-op unless `yafmPerf=1` was requested.
    useEffect(() => {
        if (!isPerfEnabled() || !listing || loading)
            return;
        if (listing.entries.length > 0 && rows.length === 0)
            return;

        let cancelled = false;
        const frame = requestAnimationFrame(() => {
            if (!cancelled)
                perfFolderPainted(listing.path, rows.length, listing.total);
        });

        return () => {
            cancelled = true;
            cancelAnimationFrame(frame);
        };
    }, [listing?.path, listing?.entries, listing?.entries.length, listing?.total, loading, rows.length]);

    // The find bar's "select all matches" button asks the list to take every row the search matched,
    // including the ones dimmed rather than hidden.
    useEffect(() => {
        if (selectMatchesToken === 0)
            return;

        setSelected(new Set(rowsRef.current
            .filter((row) => row.ranges !== null)
            .map((row) => row.entry.fullPath)));
    }, [selectMatchesToken]);

    // A list row keeps one height, so the scrollbar can represent all rows while only the rows
    // around the viewport exist in the DOM. A folder that arrives in pages knows its total from the
    // first reply, so the bar covers the whole folder instead of the pages that happen to be here:
    // the thumb keeps its size while more pages arrive, and a drag lands on the row it points at.
    const rowHeight = Math.max(40, view.iconSize + 20);
    const listGrouped = layout === "list" && view.showListCategories === true;
    const listDisplay = useMemo(() => {
        if (!listGrouped)
            return null;

        const groups = groupEntries(rows, GridRules, (row) => row.entry);
        const items: ListDisplayItem[] = [];
        const offsets: number[] = [];
        const rowTops = new Map<RowModel, number>();
        let top = 0;

        for (const group of groups) {
            offsets.push(top);
            items.push({kind: "header", key: `header:${group.id}`, label: group.label, items: group.items});
            top += ListSectionHeaderHeight;

            for (const row of group.items) {
                offsets.push(top);
                items.push({kind: "row", key: `row:${row.key}`, row});
                rowTops.set(row, top);
                top += rowHeight;
            }
        }

        return {items, offsets, rowTops, totalHeight: top};
    }, [listGrouped, rows, rowHeight]);
    const paged = (onLoadMore !== undefined || onLoadRest !== undefined) && !searching;
    const reportedTotal = listing?.total;
    const totalRows = typeof reportedTotal === "number" && Number.isFinite(reportedTotal)
        ? Math.max(0, Math.floor(reportedTotal))
        : 0;
    const virtualRows = paged ? Math.max(rows.length, totalRows) : rows.length;
    const currentPath = listing?.path ?? "";
    // A stale offset from the previous listing is ignored in the very render the path changes, so
    // the new folder's rows are painted while the effect below moves the DOM scroller to the top.
    const stateTop = listWindow.path === currentPath ? listWindow.top : 0;
    const pendingRowSlots = listDisplay ? Math.max(0, virtualRows - rows.length) : 0;
    const virtualListItems = listDisplay ? listDisplay.items.length + pendingRowSlots : virtualRows;
    const maxListTop = Math.max(0, (listDisplay
        ? listDisplay.totalHeight + pendingRowSlots * rowHeight
        : virtualRows * rowHeight) + ListBodyPadding - Math.max(1, listWindow.height));
    const listSlice = listDisplay
        ? offsetListWindowSlice(stateTop, listWindow.height, listDisplay.offsets, listDisplay.totalHeight,
            virtualListItems, rowHeight, ListBodyPadding)
        : listWindowSlice(stateTop, listWindow.height, rowHeight, virtualRows, rows.length, ListBodyPadding);
    const windowStart = listSlice.start;
    const windowEnd = listSlice.end;
    const loadedEnd = listDisplay
        ? Math.min(windowEnd, listDisplay.items.length)
        : (listSlice as ReturnType<typeof listWindowSlice>).loadedEnd;
    const windowRows = useMemo(
        () => listDisplay ? [] : rows.slice(Math.min(windowStart, rows.length), loadedEnd),
        [listDisplay, rows, windowStart, loadedEnd],
    );
    const listOffsetAt = useCallback((index: number) => {
        if (!listDisplay)
            return index * rowHeight;

        return index < listDisplay.items.length
            ? listDisplay.offsets[index]
            : listDisplay.totalHeight + (index - listDisplay.items.length) * rowHeight;
    }, [listDisplay, rowHeight]);

    // Unloaded rows inside the window stand in at their real height, so the bar stays where it is
    // and the list never jumps when a page arrives.
    const pendingRows = listDisplay ? 0 : (listSlice as ReturnType<typeof listWindowSlice>).pending;
    const loadedItemCount = listDisplay ? listDisplay.items.length : rows.length;

    // The end of what is loaded has come into view: ask the owner for the next page. A drag past
    // the loaded rows asks for everything at once, since scrolling page by page to that row would
    // leave the viewport empty for far too long.
    useEffect(() => {
        if (workerOrderPending || rows.length === 0 || virtualListItems <= loadedItemCount) return;

        if (windowStart >= loadedItemCount) {
            if (onLoadRest) onLoadRest();
            else onLoadMore?.();
            return;
        }

        if (windowEnd >= loadedItemCount)
            onLoadMore?.();
    }, [onLoadMore, onLoadRest, rows.length, virtualListItems, loadedItemCount, windowStart, windowEnd,
        workerOrderPending]);

    useEffect(() => {
        cancelListScrollFrame();
        const node = body.current;
        if (!node || layout !== "list") return;

        // The grid draws its own scroll element, so the one the window last measured is gone when
        // the list comes back. Starting the window over at the top keeps the rendered rows and the
        // scrollbar together; otherwise the old spacer stays and the list looks empty until the
        // first scroll event.
        node.scrollTo({top: 0, behavior: "instant"});
        setListWindow({top: 0, height: node.clientHeight, path: listingPathRef.current});

        const measure = () => setListWindow((current) =>
            current.height === node.clientHeight ? current : {...current, height: node.clientHeight});

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
    }, [layout, cancelListScrollFrame]);

    // A new folder starts at the top; the same folder that shrank (a reload, a filter, or fewer
    // pages) keeps its offset clamped so the viewport cannot end up in the empty spacer below it.
    useLayoutEffect(() => {
        const changed = listWindow.path !== currentPath;
        const nextTop = changed ? 0 : Math.min(Math.max(0, listWindow.top), maxListTop);

        if (changed || nextTop !== listWindow.top) {
            cancelListScrollFrame();
            setListWindow((current) => {
                const top = current.path === currentPath
                    ? Math.min(Math.max(0, current.top), maxListTop)
                    : 0;

                return current.path === currentPath && current.top === top
                    ? current
                    : {...current, top, path: currentPath};
            });
        }

        const node = body.current;
        if (!node) return;

        if (changed) {
            node.scrollTo({top: 0, behavior: "instant"});
            return;
        }

        if (node.scrollTop > maxListTop + 1)
            node.scrollTo({top: maxListTop, behavior: "instant"});
    }, [currentPath, listWindow.path, listWindow.top, maxListTop, cancelListScrollFrame]);

    // The grid mounts only the rows around the viewport, but its scrollbar covers every row the
    // folder has loaded: a section's height follows from the tile size, the column count and its
    // header, so the rows that are not mounted become one spacer above and one below. Dragging the
    // bar then lands on the row it points at instead of inside a small window, and scrolling never
    // runs out of room at either end.
    const GridRows = 320;
    const [gridStart, setGridStart] = useState({section: 0, line: 0});
    const [gridMetrics, setGridMetrics] = useState({columns: 0, header: 44, gap: 10, margin: 22});
    const gridContent = useRef<HTMLDivElement | null>(null);

    // Grouping only feeds the grid when categories are on; a list view would pay for the rule
    // matching and never use it.
    const gridSections = useMemo<RowGroup[]>(() => {
        if (!gridMode)
            return [];

        if (!groupOf) {
            if (view.showGridCategories === false)
                return rows.length > 0 ? [{id: "all", label: "", items: rows, headerShown: false}] : [];

            return groupEntries(rows, GridRules, (row) => row.entry);
        }

        // A day, a kind, a tag: a new label starts a section, and the same label arriving again
        // later starts another one, so the tiles keep the order the folder was sorted in.
        const built: RowGroup[] = [];

        for (const row of rows) {
            const label = groupOf(row.entry);
            const current = built[built.length - 1];

            if (!current || current.label !== label.label) {
                built.push({id: `${label.id}#${built.length}`, label: label.label, items: [row]});
                continue;
            }

            current.items.push(row);
        }

        return built;
    }, [rows, gridMode, groupOf, view.showGridCategories]);

    // The column count and the header height decide where every row sits. Both are read from the
    // rendered sections, so a theme or a font change cannot make the spacers drift.
    useLayoutEffect(() => {
        const pane = gridPane.current;
        if (!pane) return;

        const header = pane.querySelector<HTMLElement>("h3");
        const tiles = header?.nextElementSibling as HTMLElement | null;

        if (!header || !tiles)
            return;

        const style = getComputedStyle(tiles);
        const columns = style.gridTemplateColumns.split(" ").filter(Boolean).length;
        const gap = Number.parseFloat(style.rowGap) || 0;
        const headerHeight = header.getBoundingClientRect().height
            + (Number.parseFloat(getComputedStyle(header).marginBottom) || 0);
        const all = pane.querySelectorAll("section");
        const margin = all.length > 1
            ? Number.parseFloat(getComputedStyle(all[1]).marginTop) || 0
            : gridMetrics.margin;

        setGridMetrics((current) => current.columns === columns && current.gap === gap
            && Math.abs(current.header - headerHeight) < 0.5 && Math.abs(current.margin - margin) < 0.5
                ? current
                : {columns, header: headerHeight, gap, margin});
    });

    // A wider or narrower window changes the column count even while nothing else re-renders, so the
    // measurements above are taken again whenever the grid's own box changes.
    const [, setGridResize] = useState(0);

    useEffect(() => {
        const node = gridPane.current;
        if (!node || layout !== "grid")
            return;

        const observer = new ResizeObserver(() => setGridResize((count) => count + 1));
        observer.observe(node);
        return () => observer.disconnect();
    }, [layout]);

    /** Every section's offset and height, so a row can be found without mounting the whole grid. */
    const gridLayout = useMemo(() => {
        const tile = view.gridSize;
        const columns = Math.max(1, gridMetrics.columns);
        const {header, gap, margin} = gridMetrics;
        let top = 0;

        const items = gridSections.map((section, index) => {
            const lines = Math.ceil(section.items.length / columns);
            const body = lines === 0 ? 0 : lines * tile + (lines - 1) * gap;
            const sectionHeader = section.headerShown === false ? 0 : header;
            const item = {section, start: top, height: sectionHeader + body};

            top = item.start + item.height + (index === gridSections.length - 1 ? 0 : margin);
            return item;
        });

        return {items, tile, columns, header, gap, margin, total: top};
    }, [gridSections, gridMetrics, view.gridSize]);

    /** The sections that are mounted, with the rows they leave out standing in as spacers. */
    const gridWindow = useMemo(() => {
        const {items, columns, tile, gap, header, margin, total} = gridLayout;

        if (items.length === 0)
            return {parts: [] as RowGroup[], top: 0, height: 0, total: 0};

        const index = Math.min(Math.max(gridStart.section, 0), items.length - 1);
        const item = items[index];
        const lines = Math.max(1, Math.ceil(item.section.items.length / columns));
        const startLine = Math.min(Math.max(gridStart.line, 0), lines - 1);
        const firstHeader = item.section.headerShown === false ? 0 : header;
        const top = item.start + (startLine > 0 ? firstHeader + startLine * (tile + gap) : 0);

        const parts: RowGroup[] = [];
        let remaining = GridRows;
        let height = 0;

        for (let at = index; at < items.length && remaining > 0; at++) {
            const current = items[at];
            const from = at === index ? startLine * columns : 0;
            const take = Math.min(current.section.items.length - from, remaining);

            if (take <= 0)
                continue;

            const headerShown = current.section.headerShown !== false && !(at === index && startLine > 0);
            const partLines = Math.ceil(take / columns);

            parts.push({
                id: current.section.id,
                label: current.section.label,
                items: current.section.items.slice(from, from + take),
                total: current.section.items.length,
                headerShown
            });

            height += (headerShown ? header : 0) + partLines * tile + (partLines - 1) * gap;
            if (parts.length > 1)
                height += margin;

            remaining -= take;
        }

        return {parts, top, height, total};
    }, [gridLayout, gridStart]);

    /** The row that is mounted first after the next scroll jump, applied once it is on screen. */
    const pendingGridScroll = useRef<{ top: number } | null>(null);

    // The column count changes with the window's width, and every section's height and offset change
    // with it. The window is put back under the scroll position, or the viewport would be left in the
    // spacer where the rows used to be and the grid would look empty.
    useLayoutEffect(() => {
        const element = gridPane.current;
        const content = gridContent.current;

        if (!element || !content)
            return;

        const base = content.getBoundingClientRect().top - element.getBoundingClientRect().top
            + element.scrollTop;
        const at = Math.max(0, element.scrollTop - base);
        const next = gridPositionAt(gridLayout, Math.max(0, at - element.clientHeight / 2));

        setGridStart((current) => current.section === next.section && current.line === next.line
            ? current
            : next);
    }, [gridLayout.columns, gridLayout.tile, gridLayout.header, gridLayout.gap, gridLayout.margin]);

    useLayoutEffect(() => {
        const pending = pendingGridScroll.current;
        const element = gridPane.current;
        const content = gridContent.current;

        pendingGridScroll.current = null;
        if (pending === null || !element || !content)
            return;

        const base = content.getBoundingClientRect().top - element.getBoundingClientRect().top
            + element.scrollTop;

        element.scrollTo({top: Math.max(0, base + pending.top - element.clientHeight / 3), behavior: "instant"});
    }, [gridStart]);

    // The grid's own scroll frame: the window follows the bar, and the next page is asked for just
    // before the end of what is loaded comes into view.
    const gridScrollFrame = useRef(0);
    const gridOnScroll = useCallback((element: HTMLDivElement) => {
        if (gridScrollFrame.current !== 0)
            return;

        gridScrollFrame.current = requestAnimationFrame(() => {
            gridScrollFrame.current = 0;

            const content = gridContent.current;
            if (!content)
                return;

            const base = content.getBoundingClientRect().top - element.getBoundingClientRect().top
                + element.scrollTop;
            const at = Math.max(0, element.scrollTop - base);
            const view = element.clientHeight;
            const {top, height} = gridWindow;

            if (at < top - 2 || at + view * 1.5 > top + height) {
                const next = gridPositionAt(gridLayout, Math.max(0, at - view));

                setGridStart((current) => current.section === next.section && current.line === next.line
                    ? current
                    : next);
            }

            if (element.scrollTop + view >= element.scrollHeight - 600)
                onLoadMore?.();
        });
    }, [gridLayout, gridWindow, onLoadMore]);

    // A frame that is still scheduled when the list goes away would call into a stale setter.
    useEffect(() => () => {
        cancelListScrollFrame();
        if (gridScrollFrame.current !== 0)
            cancelAnimationFrame(gridScrollFrame.current);
    }, [cancelListScrollFrame]);

    /** Brings one row into view, mounting the section that holds it first. */
    const scrollGridToPath = useCallback((path: string): boolean => {
        for (let at = 0; at < gridLayout.items.length; at++) {
            const section = gridLayout.items[at].section;
            const local = section.items.findIndex((row) => samePath(row.entry.fullPath, path));

            if (local < 0)
                continue;

            const line = Math.floor(local / gridLayout.columns);
            const top = gridLayout.items[at].start
                + (line > 0 ? gridLayout.header + line * (gridLayout.tile + gridLayout.gap) : 0);

            pendingGridScroll.current = {top};
            setGridStart({section: at, line});
            return true;
        }

        return false;
    }, [gridLayout]);

    // Selecting what an operation just created and bringing it into view is shared by a paste and
    // by a drop from the file tray: both should leave the result under the eye. Returns false
    // while the listing has not caught up yet, so the caller can try again with the next rows.
    const selectAndReveal = useCallback((wanted: string[]) => {
        const present = wanted.filter((path) => rows.some((row) => samePath(row.entry.fullPath, path)));
        if (present.length === 0)
            return false;

        const first = present[0];
        const firstRow = rows.find((row) => samePath(row.entry.fullPath, first));
        const index = firstRow ? rows.indexOf(firstRow) : -1;
        const top = firstRow && listDisplay?.rowTops.get(firstRow) !== undefined
            ? listDisplay.rowTops.get(firstRow)!
            : index * rowHeight;

        setSelected(new Set(present));
        anchor.current = first;

        if (layout === "list" && body.current && index >= 0)
            body.current.scrollTo({
                top: Math.max(0, top - body.current.clientHeight / 2),
                behavior: "instant"
            });
        else
            scrollGridToPath(first);

        return true;
    }, [listDisplay, rows, rowHeight, layout, scrollGridToPath]);

    // A paste selects the entries it created, so a mistake is one click from undo and the eye
    // finds the result right away.
    useEffect(() => {
        const wanted = pendingSelect.current;
        if (!wanted || wanted.length === 0)
            return;

        if (selectAndReveal(wanted))
            pendingSelect.current = null;
    }, [selectAndReveal]);

    // A drop from the tray lands the same way: the new entries are selected and the first one is
    // brought into view. The request names its folder, so a pane showing another one ignores it,
    // and its token keeps the selection from being reapplied on every later refresh.
    const appliedSelectRequest = useRef(0);

    useEffect(() => {
        if (!selectRequest || !samePath(selectRequest.directory, listing?.path ?? ""))
            return;
        if (selectRequest.token === appliedSelectRequest.current)
            return;

        if (selectAndReveal(selectRequest.paths))
            appliedSelectRequest.current = selectRequest.token;
    }, [selectRequest, listing?.path, selectAndReveal]);

    // A new folder starts at the first section; the scrollbar then covers everything it loads.
    useEffect(() => {
        pendingGridScroll.current = null;
        setGridStart({section: 0, line: 0});
        if (gridPane.current) gridPane.current.scrollTo({top: 0, behavior: "instant"});
    }, [listing?.path]);

    // A reload can return fewer rows than the grid was showing (the gallery is one example, with its
    // path never changing): the window goes back to the top with the shorter list.
    useEffect(() => {
        if (gridStart.section < gridSections.length) return;

        pendingGridScroll.current = null;
        setGridStart({section: 0, line: 0});
        if (gridPane.current) gridPane.current.scrollTo({top: 0, behavior: "instant"});
    }, [gridSections.length, gridStart.section]);

    // A search hit can be far outside the rendered window; the list or grid scrolls to it once per
    // search target/query/layout change. Gating on that key keeps metadata updates (for example
    // fs.measure changing folder counts) from recomputing rows and pulling the viewport back while
    // the user scrolls.
    const searchScrollKey = find.currentPath
        ? `${find.query}\u0000${find.matchCase ? 1 : 0}\u0000${find.regex ? 1 : 0}\u0000${layout}\u0000${find.currentPath}`
        : "";
    const searchedPath = useRef("");

    useEffect(() => {
        if (!find.currentPath) {
            searchedPath.current = "";
            return;
        }

        if (searchedPath.current === searchScrollKey)
            return;

        if (layout === "list") {
            const row = rows.find((item) => item.entry.fullPath === find.currentPath);
            const node = body.current;
            if (!row || !node)
                return;

            const top = listDisplay?.rowTops.get(row) ?? rows.indexOf(row) * rowHeight;
            if (top < node.scrollTop || top + rowHeight > node.scrollTop + node.clientHeight)
                smoothScrollTo(node, Math.max(0, top - node.clientHeight / 2));

            searchedPath.current = searchScrollKey;
            return;
        }

        // Wait for the grid's first column measurement so the target row is computed with the
        // real column count; the effect runs again once the measurement state arrives.
        if (gridMetrics.columns <= 0)
            return;

        if (scrollGridToPath(find.currentPath))
            searchedPath.current = searchScrollKey;
    }, [searchScrollKey, find.currentPath, layout, listDisplay, rows, rowHeight, scrollGridToPath,
        gridMetrics.columns]);

    const remoteListing = isSshLocation(listing?.path ?? "");

    // The panel repeats what the rows already show; only types the shell can preview belong in it.
    // An SSH folder is remote, so its rows keep their plain icons and no preview is requested.
    const hasPreviewable = useMemo(
        () => !remoteListing && rows.some((row) => !row.entry.isDirectory && canPreview(row.entry.name)),
        [remoteListing, rows],
    );
    const stripPresence = useStripPresence(showImages && layout === "list" && hasPreviewable);
    const previews = useMemo(
        () => !remoteListing && (showImages || stripPresence.mounted)
            ? rows.filter((row) => !row.entry.isDirectory && canPreview(row.entry.name))
            : [],
        [remoteListing, rows, showImages, stripPresence.mounted]
    );
    const previewTotal = previews.length;
    /** Every previewable file, drawn or not: the strip's checkbox and Ctrl+A take this whole set. */
    const previewPaths = useMemo(() => previews.map((row) => row.entry.fullPath), [previews]);
    const shownPreviews = useMemo(() => previews.slice(0, previewLimit), [previews, previewLimit]);
    const previewGroups = useMemo(
        () => showImages || stripPresence.mounted
            ? groupEntries(shownPreviews, PreviewKindRules, (row) => row.entry)
            : [],
        [shownPreviews, showImages, stripPresence.mounted]
    );
    const stripPaths = useMemo(
        () => previewGroups.flatMap((group) => group.items.map((row) => row.entry.fullPath)),
        [previewGroups]
    );
    const stripSelected = previewPaths.filter((path) => selected.has(path)).length;
    const stripAll = previewPaths.length > 0 && stripSelected === previewPaths.length;
    const stripSome = stripSelected > 0 && !stripAll;

    // A folder the strip has not seen starts at its first page again.
    useEffect(() => {
        setPreviewLimit(PreviewPage);
        pendingAll.current = null;
        window.clearTimeout(pendingAllTimer.current);
    }, [listing?.path]);

    // A strip that is not drawn never sends the pointer-leave that hands Ctrl+A back to the list.
    useEffect(() => {
        if (!showImages || layout !== "list")
            stripHover.current = false;
    }, [showImages, layout]);

    const allPaths = useMemo(() => rows.map((row) => row.entry.fullPath), [rows]);

    /**
     * The paths in the order the view draws them. A grid sorts its files into sections, so the tab
     * order of the folder is not the order of the tiles; the list draws the rows as they are sorted.
     */
    const visualPaths = useMemo(() => {
        if (gridMode)
            return gridSections.flatMap((group) => group.items.map((row) => row.entry.fullPath));

        if (listDisplay)
            return listDisplay.items.flatMap((item) =>
                item.kind === "row" ? [item.row.entry.fullPath] : []);

        return allPaths;
    }, [allPaths, gridMode, gridSections, listDisplay]);
    // Duplicate archive member paths collapse in the selection set, so compare unique paths
    // instead of row count; otherwise selecting all could never show as checked.
    const uniqueAllPaths = useMemo(() => [...new Set(allPaths)], [allPaths]);
    const allSelected = uniqueAllPaths.length > 0
        && uniqueAllPaths.every((path) => selected.has(path));
    const someSelected = selected.size > 0 && !allSelected;

    /**
     * Whether the whole folder is here, not only the pages that are loaded. A select-all that stops
     * at the page boundary lets a delete take 400 rows and leave the rest behind.
     */
    const selectAllReady = !onEnsureComplete || searching
        || (listing?.entries.length ?? 0) >= (listing?.total ?? 0);

    /** Selects the whole folder; when pages are missing, the rest is fetched first. */
    const selectWholeFolder = (what: "rows" | "previews") => {
        if (singleSelect)
            return;

        if (!selectAllReady) {
            pendingAll.current = what;
            onEnsureComplete?.();

            // A backfill that never lands must not leave the shortcut with nothing to show for it.
            window.clearTimeout(pendingAllTimer.current);
            pendingAllTimer.current = window.setTimeout(() => {
                if (!pendingAll.current) return;

                pendingAll.current = null;
                setSelected(new Set(rowsRef.current.map((row) => row.entry.fullPath)));
            }, SelectAllGraceMs);
            return;
        }

        const paths = what === "rows" ? allPaths : previewPaths;

        window.clearTimeout(pendingAllTimer.current);
        pendingAll.current = null;
        setSelected(new Set(paths));
        anchor.current = paths[0] ?? null;
    };

    // The rows the select-all waited for are here, so it takes them now.
    useEffect(() => {
        const what = pendingAll.current;

        if (!what || !selectAllReady)
            return;

        window.clearTimeout(pendingAllTimer.current);
        pendingAll.current = null;

        const paths = what === "rows" ? rows.map((row) => row.entry.fullPath) : previewPaths;

        setSelected(new Set(paths));
        anchor.current = paths[0] ?? null;
    }, [previewPaths, rows, selectAllReady]);

    const toggleAll = () => {
        if (singleSelect)
            return;

        if (allSelected) clearSelection();
        else selectWholeFolder("rows");
    };
    /** Adds or removes the given rows; the per-group and the strip checkboxes share it. */
    const togglePaths = useCallback((paths: string[], select: boolean) => {
        if (singleSelect || paths.length === 0)
            return;

        setSelected((current) => {
            const next = new Set(current);

            for (const path of paths) {
                if (select) next.add(path);
                else next.delete(path);
            }

            return next;
        });

        if (select)
            anchor.current = paths[0] ?? null;
    }, [singleSelect]);

    const currentDirectory = listing?.path ?? "";
    const archiveView = listing?.archive?.isArchive === true;

    /** Applies Explorer's plain, Ctrl and Shift selection rules to one click. */
    const selectRow = useCallback((event: ReactMouseEvent, path: string) => {
        if (singleSelect) {
            anchor.current = path;
            setSelected(new Set([path]));
            return;
        }

        const additive = event.ctrlKey || event.metaKey;

        setSelected((current) => {
            if (event.shiftKey && anchor.current !== null) {
                const from = allPaths.indexOf(anchor.current);
                const to = allPaths.indexOf(path);

                if (from >= 0 && to >= 0) {
                    const start = Math.min(from, to);
                    const end = Math.max(from, to);
                    const next = additive ? new Set(current) : new Set<string>();

                    for (let index = start; index <= end; index++)
                        next.add(allPaths[index]);

                    return next;
                }
            }

            if (additive) {
                const next = new Set(current);

                if (!next.delete(path)) next.add(path);

                anchor.current = path;
                return next;
            }

            anchor.current = path;
            return new Set([path]);
        });
    }, [allPaths, singleSelect]);

    /** A click in the list takes the arrow keys back from the preview strip. */
    const selectFromList = useCallback((event: ReactMouseEvent, path: string) => {
        stripFocused.current = false;
        selectRow(event, path);
    }, [selectRow]);

    /** A click in the preview strip hands it the arrow keys, so they walk its pictures. */
    const selectFromStrip = useCallback((event: ReactMouseEvent, path: string) => {
        stripFocused.current = true;
        selectRow(event, path);
    }, [selectRow]);

    /** The checkbox toggles one path without disturbing the rest of the selection. */
    const toggleRow = useCallback((path: string) => {
        if (singleSelect) {
            anchor.current = path;
            setSelected(new Set([path]));
            return;
        }

        anchor.current = path;
        setSelected((current) => {
            const next = new Set(current);

            if (!next.delete(path)) next.add(path);

            return next;
        });
    }, [singleSelect]);

    const clearSelection = useCallback(() => {
        anchor.current = null;
        // Clicking the empty space of either pane hands the arrow keys back to the list.
        stripFocused.current = false;
        pendingAll.current = null;
        window.clearTimeout(pendingAllTimer.current);
        setSelected(new Set());
    }, []);

    // The picker asks for this after creating a folder or file; the listing may not carry the new
    // path yet, so the request waits until the refreshed listing really shows it.
    useEffect(() => {
        if (pendingRenameToken === 0 || !pendingRename || handledRenameRequest.current === pendingRenameToken)
            return;

        if (!listing?.entries.some((entry) => entry.fullPath === pendingRename))
            return;

        handledRenameRequest.current = pendingRenameToken;
        anchor.current = pendingRename;
        setSelected(new Set([pendingRename]));
        setRenaming({path: pendingRename, value: baseName(pendingRename)});

        const index = rows.findIndex((row) => row.entry.fullPath === pendingRename);
        const node = body.current;
        if (index < 0 || !node)
            return;

        if (layout === "list") {
            const top = listDisplay?.rowTops.get(rows[index]) ?? index * rowHeight;
            node.scrollTop = Math.max(0, top - node.clientHeight / 2);
            return;
        }

        window.requestAnimationFrame(() => {
            document
                .querySelector<HTMLElement>(`[data-path="${CSS.escape(pendingRename)}"]`)
                ?.scrollIntoView({block: "nearest"});
        });
    }, [body, layout, listDisplay, listing, pendingRename, pendingRenameToken, rowHeight, rows]);

    // A new folder/file sets the rename state before the refreshed listing arrives; once its row is
    // in the list, bring it into view so the inline editor is visible.
    useEffect(() => {
        if (!renaming)
            return;

        const index = rows.findIndex((row) => row.entry.fullPath === renaming.path);
        const node = body.current;
        if (index < 0 || !node)
            return;

        if (layout === "list") {
            const top = listDisplay?.rowTops.get(rows[index]) ?? index * rowHeight;
            node.scrollTop = Math.max(0, top - node.clientHeight / 2);
            return;
        }

        window.requestAnimationFrame(() => {
            document
                .querySelector<HTMLElement>(`[data-path="${CSS.escape(renaming.path)}"]`)
                ?.scrollIntoView({block: "nearest"});
        });
    }, [body, layout, listDisplay, renaming, rowHeight, rows]);

    const closeMenu = useCallback(() => setMenu(null), []);

    const openRow = useCallback((entry: FileEntry, event: ReactMouseEvent) => {
        // A row that is being deleted or moved has no stable content to open.
        if (busyKindOf(busyPaths, entry.fullPath))
            return;

        if (entry.isDirectory)
            onOpen(entry.fullPath, wantsNewTab(event));
        else
            onOpenFile?.(entry.fullPath, wantsNewTab(event));
    }, [busyPaths, onOpen, onOpenFile]);

    const editTags = useCallback((entry: FileEntry, x: number, y: number) => {
        if (busyKindOf(busyPaths, entry.fullPath))
            return;

        setTagTarget({entry, x, y});
    }, [busyPaths]);

    // Drag and drop is delegated to the listing container: every row and tile carries its path, so
    // the same three handlers work for the list, the grid and the empty background. A drag coming
    // from another window can reach the container without a row as its target, so hit-testing the
    // pointer finds the folder under it as a fallback.
    const dropTarget = useRef<string | null>(null);

    const startListDrag = useCallback((event: ReactDragEvent<HTMLDivElement>) => {
        const element = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-path]");
        if (!element?.dataset.path) return;

        const path = element.dataset.path;
        const paths = selected.has(path) ? [...selected] : [path];

        // Dragging a row that is being deleted or moved would race the operation.
        if (paths.some((item) => busyKindOf(busyPaths, item))) {
            event.preventDefault();
            return;
        }

        startPathDrag(event, paths, true, element);
    }, [busyPaths, selected]);

    const overListDrag = useCallback((event: ReactDragEvent<HTMLDivElement>) => {
        if (!isPathDrag(event.dataTransfer))
            return;

        event.preventDefault();

        const element = rowUnderPointer(event);
        dropTarget.current = element?.dataset.directory === "true"
            ? element.dataset.path ?? currentDirectory
            : currentDirectory;

        event.dataTransfer.dropEffect = event.ctrlKey ? "copy" : "move";
    }, [currentDirectory]);

    const dropOnList = useCallback((event: ReactDragEvent<HTMLDivElement>) => {
        if (readOnly) return;

        const {paths, move} = readDraggedPaths(event);
        const element = dropTarget.current === null ? rowUnderPointer(event) : null;
        const target = dropTarget.current
            ?? (element?.dataset.directory === "true" ? element.dataset.path ?? currentDirectory : currentDirectory);
        dropTarget.current = null;

        if (paths.length === 0 || !onTransfer) return;

        event.preventDefault();
        onTransfer(paths, target, event.ctrlKey ? false : move);
    }, [currentDirectory, onTransfer, readOnly]);

    const openMenu = useCallback((event: ReactMouseEvent, path?: string) => {
        event.preventDefault();
        event.stopPropagation();

        if (readOnly && !archiveView)
            return;

        // A folder being deleted has nothing to offer, not even the background menu.
        if (busyKindOf(busyPaths, path ?? currentDirectory))
            return;

        if (!path && !allowBackgroundMenu)
            return;

        if (path && busyKindOf(busyPaths, path))
            return;

        const selectedNow = selectedRef.current;

        if (path && !selectedNow.has(path))
            setSelected(new Set([path]));

        if (path)
            anchor.current = path;

        const paths = path ? (selectedNow.has(path) ? [...selectedNow] : [path]) : [];

        setMenu({x: event.clientX, y: event.clientY, paths, background: !path});
        void hasClipboardFiles().then(setCanPaste, () => setCanPaste(false));
    }, [allowBackgroundMenu, archiveView, busyPaths, currentDirectory, readOnly]);

    const refresh = useCallback(() => onRefresh?.(), [onRefresh]);

    const archiveCreated = (path: string, rename: boolean) => {
        anchor.current = path;
        setSelected(new Set([path]));
        if (rename) setRenaming({path, value: baseName(path)});
        refresh();
    };

    const compressDialogElement = compressDialog && (
        <CompressDialog
            initialDirectory={currentDirectory}
            initialName={compressDialog.name}
            onCancel={() => setCompressDialog(null)}
            onCompress={async (options: CompressOptions) => {
                const result = await compressPaths(compressDialog.paths, options);

                // The user stopped it: the partial archive is already gone, so the dialog closes.
                if (result.cancelled)
                    return true;

                if (!result.ok || !result.path) {
                    void showMessage(result.error ?? t("could_not_create_the_archive"));
                    return false;
                }

                archiveCreated(result.path, false);
                return true;
            }}
        />
    );

    // A commit asks for its message here rather than in the menu, which unmounts as soon as an
    // entry is chosen and could not keep a prompt on screen.
    const gitCommitDialog = gitCommit && (
        <TextPromptDialog
            confirmLabel={t("git_commit")}
            initial=""
            onCancel={() => setGitCommit(null)}
            onConfirm={(message) => {
                const paths = gitCommit;
                setGitCommit(null);

                void commitGit(currentDirectory, message, paths).then((result) => {
                    if (!result.ok) void showMessage(result.message ?? t("git_operation_failed"));
                    else refresh();
                });
            }}
            title={t("git_commit_message")}
        />
    );

    const copy = async (paths: string[], cut = false) => {
        let list = paths.filter((path) => !busyKindOf(busyPaths, path));

        if (list.length === 0)
            return;

        let allowCut = cut;

        // A shared or SSH file has no local path to put on the system clipboard, so it is downloaded
        // to the app's cache first; pasting then copies a real file, here or in another program.
        if (paths.some((path) => isShareLocation(path) || isSshLocation(path))) {
            const local: string[] = [];

            for (const path of paths) {
                const share = isShareLocation(path);
                const ssh = isSshLocation(path);

                if (!share && !ssh) {
                    local.push(path);
                    continue;
                }

                const entry = rowsRef.current.find((row) => row.entry.fullPath === path)?.entry;
                if (entry?.isDirectory) {
                    void showMessage(ssh
                        ? t("the_file_could_not_be_copied")
                        : t("folders_on_a_shared_device_cannot_be_copied_yet"));
                    return;
                }

                try {
                    local.push(share ? await downloadSharedFile(path) : await downloadSshFile(path));
                } catch (error) {
                    void showMessage(error instanceof Error ? error.message : t("the_file_could_not_be_copied"));
                    return;
                }
            }

            list = local;
            allowCut = false;
        }

        if (await copyPaths(list, allowCut)) {
            setCanPaste(true);
            onClipboardChanged?.();
        }
    };

    const paste = async (directory: string) => {
        if (!directory || busyKindOf(busyPaths, directory))
            return;

        const result = await pasteInto(directory);

        if (result.cancelled)
            return;
        if (!result.ok) {
            void showMessage(t("nothing_on_the_clipboard_could_be_pasted_here"));
            return;
        }

        pendingSelect.current = result.created;
        refresh();
        onPaste?.();
    };

    const createEntry = async (extension: string | null, caseSensitive = false) => {
        if (!currentDirectory)
            return;

        const result = extension === null
            ? await newFolder(currentDirectory, caseSensitive)
            : await newFile(currentDirectory, extension);

        if (!result.ok || result.path === null) {
            void showMessage(result.error ?? t("could_not_create_the_item"));
            return;
        }

        anchor.current = result.path;
        setSelected(new Set([result.path]));
        setRenaming({path: result.path, value: baseName(result.path)});
        refresh();
    };

    const rename = (entry: FileEntry) => {
        if (busyKindOf(busyPaths, entry.fullPath))
            return;

        setSelected(new Set([entry.fullPath]));
        anchor.current = entry.fullPath;
        setRenaming({path: entry.fullPath, value: entry.name});
    };

    const changeRename = useCallback((value: string) =>
        setRenaming((current) => current ? {...current, value} : current), []);

    const cancelRename = useCallback(() => setRenaming(null), []);

    const commitRename = useCallback(async () => {
        const target = renamingRef.current;
        setRenaming(null);

        if (!target)
            return;

        const value = target.value.trim();
        if (value.length === 0)
            return;

        const entry = rowsRef.current.find((row) => row.entry.fullPath === target.path)?.entry;
        if (!entry || value === entry.name || busyKindOf(busyPaths, target.path))
            return;

        const result = await renamePath(target.path, value);

        if (result.ok) {
            clearSelection();
            // The row keeps the old path until the folder is read again, which made an immediate
            // second rename fail; the owner renames it in its listing right away.
            if (result.path) onRename?.(target.path, result.path);
            refresh();
            // Windows can still be settling the directory entry; a second read a moment later
            // guarantees the name on disk is the one on screen.
            window.setTimeout(() => refresh(), 250);
        } else {
            void showMessage(result.error ?? t("could_not_rename_the_entry"));
        }
    }, [busyPaths, clearSelection, onRename, refresh, t]);

    const remove = async (paths: string[], permanent = false) => {
        // A row another operation is already changing cannot start a second one.
        const free = paths.filter((path) => !busyKindOf(busyPaths, path));

        if (free.length === 0)
            return;

        if ((permanent || confirmDelete) && !await askDelete(free, permanent))
            return;

        let target = permanent;
        let result = await deletePaths(free, target);

        // The volume's recycle bin is turned off, so the selection would be deleted for good. Explorer
        // asks in that case too, whatever the "ask before deleting" setting says.
        if (!result.ok && result.needsPermanent) {
            if (!await askDelete(free, true))
                return;

            target = true;
            result = await deletePaths(free, true);
        }

        // A running program reaches the recycle bin like any other file, but its shortcuts and
        // updates stop working, so the window asks first. A folder that holds one cannot move at
        // all, and the same dialog lists the programs for that case too.
        if (!result.ok && result.needsRunningConfirm) {
            if (!await askRunning(free, target, result.running ?? [], false))
                return;

            result = await deletePaths(free, target, true);
        }

        if (!result.ok && !result.needsRunningConfirm && (result.running?.length ?? 0) > 0) {
            await askRunning(free, target, result.running ?? [], true);
            return;
        }

        if (!result.ok) {
            if (result.cancelled) {
                refresh();
                return;
            }

            void showMessage(result.error ?? (target
                ? t("could_not_delete_the_selection")
                : t("could_not_move_the_selection_to_the_recycle_bin")));
            return;
        }

        clearSelection();
        refresh();
    };

    const askDelete = useCallback((paths: string[], permanent: boolean) =>
        new Promise<boolean>((resolve) => setPendingConfirm({paths, permanent, resolve})), []);

    const askRunning = useCallback((paths: string[], permanent: boolean,
                                    programs: RunningProgram[], blocked: boolean) =>
        new Promise<boolean>((resolve) => setPendingConfirm({
            paths, permanent, running: true, blocked, programs, resolve,
        })), []);

    const settleDelete = useCallback((ok: boolean) => {
        setPendingConfirm((pending) => {
            pending?.resolve(ok);
            return null;
        });
    }, []);

    /** Whether the arrow keys belong to the preview strip, which only the list view draws. */
    const stripActive = useCallback(() => stripFocused.current && stripPane.current !== null, []);

    /** The paths the arrow keys step through: the strip's pictures, or the tiles of the view. */
    const panePaths = useCallback(() => stripActive() ? stripPaths : visualPaths, [stripActive, stripPaths, visualPaths]);

    /**
     * Steps the selection one tile in the pressed direction. Sideways the tiles read as one long line
     * in drawing order, so the end of a row - the last video, say - moves on into the next row and
     * the next section, and the line's two ends meet. Up and down are measured on the screen, so a
     * grid keeps its column; a row the list has not drawn yet has no tile to measure, so the order
     * picks up where the screen ends.
     */
    const stepSelection = useCallback((direction: NavDirection) => {
        const strip = stripActive();
        const pane = strip ? stripPane.current : layout === "grid" ? gridPane.current : body.current;

        if (!pane)
            return;

        // A single column has nothing beside its rows.
        if (!strip && layout === "list" && (direction === "left" || direction === "right"))
            return;

        const order = panePaths();
        if (order.length === 0)
            return;

        const currentPath = anchor.current && order.includes(anchor.current)
            ? anchor.current
            : selected.size === 1 ? [...selected][0] : null;

        const tiles = [...pane.querySelectorAll<HTMLElement>("[data-path]")];
        const from = currentPath ? tiles.find((tile) => tile.dataset.path === currentPath) : undefined;
        const index = currentPath ? order.indexOf(currentPath) : -1;
        const beside = direction === "left" ? -1 : 1;

        let next: string | undefined;

        if (!from)
            next = tiles[0]?.dataset.path ?? order[0];
        else if (direction === "left" || direction === "right") {
            const at = index < 0 ? (beside > 0 ? -1 : 0) : index;
            next = order[(at + beside + order.length) % order.length];
        } else
            next = stepTo(tiles, from.getBoundingClientRect(), direction)?.dataset.path
                ?? (index >= 0
                    ? order[index + (direction === "down" ? 1 : -1)]
                    : order[0]);

        if (!next)
            return;

        setSelected(new Set([next]));
        anchor.current = next;

        window.requestAnimationFrame(() => {
            pane.querySelector<HTMLElement>(`[data-path="${CSS.escape(next)}"]`)?.scrollIntoView({block: "nearest"});
        });
    }, [panePaths, selected, stripActive, layout]);

    // File-manager shortcuts. Every action may answer to several combinations, and none at all.
    useEffect(() => {
        if (!enableShortcuts || menu) return;

        const onKey = (event: KeyboardEvent) => {
            if (isTyping(event.target)) return;

            activateRef.current?.();

            const combo = comboOf(event);
            const paths = [...selected];
            const selectedEntry = paths.length === 1
                ? rows.find((row) => row.entry.fullPath === paths[0])?.entry
                : undefined;

            const run = (action: () => void) => {
                event.preventDefault();
                action();
            };

            // Arrow keys walk the tiles where they are drawn, so a grid steps by column and row and
            // the preview strip is walked the same way. Home/End jump to the ends of that pane.
            if (combo === "arrowup" || combo === "arrowdown" || combo === "arrowleft" || combo === "arrowright") {
                event.preventDefault();
                stepSelection(combo.slice("arrow".length) as NavDirection);
                return;
            }

            if (combo === "home" || combo === "end") {
                const order = panePaths();
                if (order.length === 0)
                    return;

                event.preventDefault();

                const next = combo === "home" ? order[0] : order[order.length - 1];

                setSelected(new Set([next]));
                anchor.current = next;

                window.requestAnimationFrame(() => {
                    document
                        .querySelector<HTMLElement>(`[data-path="${CSS.escape(next)}"]`)
                        ?.scrollIntoView({block: "nearest"});
                });

                return;
            }

            if (comboMatches(shortcuts, "copy", combo)) {
                run(() => {
                    if (paths.length > 0) void copy(paths);
                });
            }

            // A duplicate is a copy into the same folder: the copy engine gives the new entry the
            // next free name, so the original stays where it was and a "name (2)" appears beside it.
            if (!readOnly && comboMatches(shortcuts, "duplicate", combo)) {
                run(() => {
                    if (paths.length === 0 || !currentDirectory)
                        return;

                    void transferPaths(paths, currentDirectory, false).then((result) => {
                        if (!result.ok)
                            return;

                        if (result.created.length > 0)
                            setSelected(new Set(result.created));

                        refresh();
                    });
                });
            }

            if (!readOnly && comboMatches(shortcuts, "cut", combo)) {
                run(() => {
                    if (paths.length > 0) void copy(paths, true);
                });
            }

            if (!readOnly && comboMatches(shortcuts, "paste", combo)) {
                run(() => void paste(currentDirectory));
            }

            if (!readOnly && comboMatches(shortcuts, "delete", combo)) {
                run(() => {
                    if (paths.length > 0) void remove(paths);
                });
            }

            if (!readOnly && comboMatches(shortcuts, "deletePermanently", combo)) {
                run(() => {
                    if (paths.length > 0) void remove(paths, true);
                });
            }

            if (comboMatches(shortcuts, "selectAll", combo)) {
                run(() => {
                    // Over the preview strip, the shortcut takes every previewable file, not only
                    // the tiles the strip has drawn so far; the rest of the folder belongs to the list.
                    selectWholeFolder(stripHover.current && showImages && previewPaths.length > 0
                        ? "previews"
                        : "rows");
                });
            }

            if (comboMatches(shortcuts, "invertSelection", combo)) {
                run(() => {
                    setSelected(new Set(allPaths.filter((path) => !selected.has(path))));
                    anchor.current = allPaths[0] ?? null;
                });
            }

            if (!readOnly && comboMatches(shortcuts, "rename", combo) && selectedEntry) {
                run(() => void rename(selectedEntry));
            }

            if (comboMatches(shortcuts, "open", combo) && selectedEntry
                && !busyKindOf(busyPaths, selectedEntry.fullPath)) {
                run(() => {
                    if (selectedEntry.isDirectory) onOpen(selectedEntry.fullPath);
                    else onOpenFile?.(selectedEntry.fullPath);
                });
            }

            if (!readOnly && comboMatches(shortcuts, "newFolder", combo)) {
                run(() => void createEntry(null));
            }

            if (!readOnly && comboMatches(shortcuts, "terminal", combo)) {
                run(() => void openTerminal(currentDirectory));
            }

            if (!readOnly && comboMatches(shortcuts, "properties", combo)) {
                run(() => void showProperties(paths.length > 0
                    ? paths
                    : currentDirectory ? [currentDirectory] : []));
            }
        };

        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [allPaths, busyPaths, copy, createEntry, currentDirectory, enableShortcuts, menu, onOpen, onOpenFile,
        panePaths, paste, previewPaths, readOnly, remove, rename, rows, selected, shortcuts, showImages,
        stepSelection]);

    const confirmDialog = pendingConfirm?.running ? (
        <RunningProgramsDialog
            confirmLabel={pendingConfirm.permanent ? t("delete") : t("move")}
            message={pendingConfirm.blocked
                ? t("programs_are_using_target_close_them_and_try_again",
                    {programs: programNames(pendingConfirm.programs), target: pendingConfirm.paths.length === 1
                            ? t("this_item") : t("count_items", {count: pendingConfirm.paths.length})})
                : t("programs_are_using_target_continue",
                    {programs: programNames(pendingConfirm.programs), target: pendingConfirm.paths.length === 1
                            ? t("this_item") : t("count_items", {count: pendingConfirm.paths.length})})}
            onCancel={() => settleDelete(false)}
            onConfirm={pendingConfirm.blocked ? undefined : () => settleDelete(true)}
            programs={pendingConfirm.programs ?? []}
        />
    ) : pendingConfirm ? (
        <ConfirmDialog
            confirmLabel={pendingConfirm.permanent ? t("delete") : t("move")}
            danger={pendingConfirm.permanent}
            message={pendingConfirm.permanent
                ? t("permanently_delete_target_this_cannot_be_undone",
                    {target: pendingConfirm.paths.length === 1 ? t("this_item") : t("count_items", {count: pendingConfirm.paths.length})})
                : t("move_target_to_the_recycle_bin",
                    {target: pendingConfirm.paths.length === 1 ? t("this_item") : t("count_items", {count: pendingConfirm.paths.length})})}
            onCancel={() => settleDelete(false)}
            onConfirm={() => settleDelete(true)}
            open
            title={pendingConfirm.permanent ? t("delete_permanently") : t("move_to_the_recycle_bin")}
        />
    ) : null;

    const previewEntry = useMemo(() => {
        if (!listing || selected.size === 0)
            return null;

        const first = allPaths.find((path) => selected.has(path));
        return first ? rows.find((row) => row.entry.fullPath === first)?.entry ?? null : null;
    }, [allPaths, listing, rows, selected]);

    const directoryInfo = useMemo<PreviewInfo | null>(() => {
        if (!listing)
            return null;

        const total = listing.entries.reduce((sum, entry) => sum + (entry.isDirectory
            ? listing.folderSizes[entry.name] ?? 0
            : Math.max(entry.size, 0)), 0);
        const count = listing.entries.length;

        return {
            name: baseName(listing.path) || listing.path,
            path: listing.path,
            isDirectory: true,
            size: total,
            modified: 0,
            fields: [
                {label: t("type"), value: t("folder")},
                {label: t("location"), value: listing.parent ?? "—"},
                {label: t("path"), value: listing.path},
                {label: t("size"), value: formatBytes(total)},
                {label: t("items"), value: plural(t, count, "k_1_item", "count_items")},
                {label: t("modified"), value: "—"},
                {label: t("created"), value: "—"},
                {label: t("attributes"), value: "—"},
            ],
        };
    }, [listing, t]);

    const selectionInfo = useMemo<PreviewInfo | null>(() => {
        if (!previewEntry || !listing)
            return null;

        const folderSize = previewEntry.isDirectory ? listing.folderSizes[previewEntry.name] : undefined;
        const tags = listing.tags[previewEntry.name] ?? [];
        const dot = previewEntry.name.lastIndexOf(".");
        const extension = dot > 0 && dot < previewEntry.name.length - 1
            ? previewEntry.name.slice(dot + 1).toUpperCase()
            : "—";

        return {
            name: previewEntry.name,
            path: previewEntry.fullPath,
            isDirectory: previewEntry.isDirectory,
            size: previewEntry.size,
            modified: previewEntry.modified,
            created: previewEntry.created,
            fields: [
                {label: t("type"), value: typeLabel(previewEntry.name, previewEntry.isDirectory, previewEntry.linkTarget, t)},
                ...(previewEntry.isDirectory && listing.repositories?.includes(previewEntry.name)
                    ? [{label: t("git"), value: t("git_repository")}]
                    : []),
                ...(previewEntry.isEncrypted
                    ? [{label: t("encryption"), value: t("password_required")}]
                    : []),
                {label: t("extension"), value: previewEntry.isDirectory ? "—" : extension},
                {label: t("location"), value: listing.path},
                {label: t("full_path"), value: previewEntry.fullPath},
                {
                    label: t("size"),
                    value: previewEntry.isDirectory
                        ? folderSize === undefined ? "—" : formatBytes(folderSize)
                        : formatBytes(previewEntry.size),
                },
                ...(previewEntry.isDirectory
                    ? [{
                        label: t("items"),
                        value: `${listing.counts[previewEntry.name] ?? "—"}`,
                    }]
                    : []),
                {label: t("modified"), value: formatDate(previewEntry.modified), time: previewEntry.modified},
                {label: t("created"), value: formatDate(previewEntry.created), time: previewEntry.created},
                {
                    label: t("link_status"),
                    value: previewEntry.linkTarget != null
                        ? previewEntry.linkValid ? "ok" : t("broken")
                        : previewEntry.linkCount > 1 ? t("hard_link") : "—",
                },
                ...(previewEntry.linkTarget
                    ? [{label: t("target"), value: previewEntry.linkTarget}]
                    : []),
                ...(previewEntry.linkCount > 1
                    ? [{label: t("links"), value: String(previewEntry.linkCount)}]
                    : []),
                {
                    label: t("attributes"),
                    value: [
                        previewEntry.isHidden ? t("hidden") : "",
                        previewEntry.isSystem ? t("system") : "",
                    ].filter(Boolean).join(", ") || "—",
                },
                ...(tags.length > 0 ? [{label: t("tags"), value: tags.join(", ")}] : []),
            ],
        };
    }, [listing, previewEntry, t]);

    const menuTargetPath = menu?.paths.length === 1 ? menu.paths[0] : null;
    const menuEntry = menuTargetPath ? rows.find((row) => row.entry.fullPath === menuTargetPath)?.entry : undefined;
    const menuTarget = menuEntry ? {path: menuEntry.fullPath, isDirectory: menuEntry.isDirectory} : null;

    // The menu needs every selected entry's kind, so a batch extraction can skip folders.
    const menuTargets = useMemo(() => {
        const directories = new Map(rows.map((row) => [row.entry.fullPath, row.entry.isDirectory]));
        return (menu?.paths ?? []).map((path) => ({path, isDirectory: directories.get(path) ?? false}));
    }, [menu, rows]);

    const previewInfo = selectionInfo ?? directoryInfo;
    const previewInfoRef = useRef(onPreviewInfo);
    previewInfoRef.current = onPreviewInfo;

    useEffect(() => {
        previewInfoRef.current?.(previewInfo);
    }, [onPreviewInfo, previewInfo]);

    const previewPane = showDetails && previewInfo && (
        <PreviewPane
            info={previewInfo}
            onWidth={resizePreview}
            onWidthCommit={commitPreviewWidth}
            platform={platform}
            selectionNote={selected.size > 1 ? plural(t, selected.size, "k_1_item_selected", "count_items_selected") : undefined}
            videoAudio={previewVideoAudio}
            videoAutoplay={previewVideoAutoplay}
            width={previewWidth}
        />
    );

    const renderListRow = (row: RowModel) => {
        const path = row.entry.fullPath;

        return (
            <ListRow
                busy={busyKindOf(busyPaths, path)}
                current={searching && path === find.currentPath}
                dim={searching && row.ranges === null}
                height={rowHeight}
                iconSize={view.iconSize}
                listPreviews={listPreviews}
                innerRef={currentRow}
                key={`row:${row.key}`}
                folderSizes={listing!.folderSizes}
                counts={listing!.counts}
                tagColors={listing!.tagColors}
                onContextMenu={openMenu}
                onOpen={openRow}
                onRenameCancel={cancelRename}
                onRenameChange={changeRename}
                onRenameCommit={commitRename}
                onSelect={selectFromList}
                onTagEdit={editTags}
                onToggle={toggleRow}
                openOnSingleClick={openOnSingleClick}
                renaming={renaming?.path === path ? {value: renaming.value} : null}
                row={row}
                selected={selected.has(path)}
                showCheckboxes={showCheckboxes}
                showTarget={showTarget}
                template={template}
                visible={visible}
            />
        );
    };

    if (error && !listing)
        return <ErrorStage><ErrorPrompt error={error} t={t}/></ErrorStage>;

    if (!listing && !loading)
        return <Center><Muted>{t("nothing_selected")}</Muted></Center>;

    if (layout === "grid")
        return (
            <SplitPane onPointerDown={onActivate}>
                <Wrapper>
                    <GridBody
                        ref={gridPane}
                        onClick={(event) => {
                            if (!(event.target instanceof Element) || !event.target.closest("[data-path]"))
                                clearSelection();
                        }}
                        onContextMenu={(event) => openMenu(event)}
                        onDragOver={overListDrag}
                        onDragStart={startListDrag}
                        onDrop={dropOnList}
                        onScroll={(event) => {
                            const element = event.currentTarget;

                            onGridScroll?.(element);
                            gridOnScroll(element);
                        }}
                    >
                        {rows.length > 0 && (showCheckboxes || showSortControls) && (
                            <GridSelectAll>
                                {showCheckboxes && (
                                    <>
                                        <SelectAll
                                            $checked={!singleSelect && allSelected}
                                            $partial={!singleSelect && someSelected}
                                            aria-label={allSelected ? t("select_none") : t("select_all")}
                                            disabled={singleSelect}
                                            onClick={(event) => {
                                                // The grid body clears the selection on a click that misses
                                                // a row; without this the select-all click is undone at once.
                                                event.stopPropagation();
                                                toggleAll();
                                            }}
                                            title={allSelected ? t("select_none") : t("select_all")}
                                            type="button"
                                        >
                                            {allSelected ? <CheckIcon size={10}/> : someSelected ? <Dash/> : null}
                                        </SelectAll>
                                        <span>{allSelected ? t("select_none") : t("select_all")}</span>
                                    </>
                                )}
                                {showSortControls && (
                                    <GridSortControls
                                        descending={view.sortDescending}
                                        onChange={onSort}
                                        onToggle={() => onSort(view.sort)}
                                        options={GridSortOptions}
                                        sort={view.sort}
                                    />
                                )}
                            </GridSelectAll>
                        )}

                        {loadingRows
                            ? <Tiles $size={view.gridSize}><PlaceholderTiles size={view.gridSize}/></Tiles>
                            : (
                                <div ref={gridContent}>
                                    <GridSpacer aria-hidden="true" style={{height: gridWindow.top}}/>
                                    <GridContent
                                        busyPaths={busyPaths}
                                        counts={listing?.counts}
                                        currentPath={searching ? find.currentPath : null}
                                        groups={gridWindow.parts}
                                        gridSize={view.gridSize}
                                        innerRef={currentRow}
                                        onContextMenu={openMenu}
                                        onOpen={onOpen}
                                        onOpenFile={onOpenFile}
                                        onRenameCancel={cancelRename}
                                        onRenameChange={changeRename}
                                        onRenameCommit={commitRename}
                                        onSelect={selectFromList}
                                        onToggle={toggleRow}
                                        onTogglePaths={singleSelect ? undefined : togglePaths}
                                        openOnSingleClick={openOnSingleClick}
                                        renaming={renaming}
                                        searching={searching}
                                        selected={selected}
                                        showCheckboxes={showCheckboxes}
                                        showTarget={showTarget}
                                        textTiles={!groupOf && !remoteListing}
                                    />
                                    <GridSpacer aria-hidden="true"
                                                style={{height: Math.max(0, gridWindow.total - gridWindow.top - gridWindow.height)}}/>
                                </div>
                            )}

                        {!loading && !workerListingPending && listing && rows.length === 0 && (
                            error
                                ? (
                                    <ErrorStage>
                                        <ErrorPrompt error={error} t={t}/>
                                    </ErrorStage>
                                )
                                : (
                                    <EmptyCell>
                                        <Muted>
                                            {searching && find.mode === "hide"
                                                ? t("no_entries_match_the_search")
                                                : t("this_folder_is_empty")}
                                        </Muted>
                                    </EmptyCell>
                                )
                        )}

                        {gridFooter}
                    </GridBody>

                    {menu && (
                        <FileMenu
                            canPaste={canPaste}
                            directory={currentDirectory}
                            archiveCapabilities={listing?.archive}
                            platform={platform}
                            allowCompression
                            menu={menu}
                            onAddToTray={onAddToTray}
                            onAddFavorite={onAddFavorite}
                            onRemoveFavorite={onRemoveFavorite}
                            favoritePaths={favoritePaths}
                            onExtractArchive={onExtractArchive}
                            onExtractArchiveEntries={onExtractArchiveEntries}
                            onOpenAsArchive={onOpenAsArchive}
                            onAddToStartMenu={onAddToStartMenu}
                            onArchiveCreated={archiveCreated}
                            gitEntries={listing?.git?.entries}
                            gitRepository={Boolean(listing?.git)}
                            onGitChanged={refresh}
                            onGitCommit={setGitCommit}
                            onClose={closeMenu}
                            onCompressTo={(paths, name) => setCompressDialog({paths, name})}
                            onCopy={copy}
                            onCreateFile={(extension) => void createEntry(extension)}
                            onCreateFolder={(caseSensitive) => void createEntry(null, caseSensitive)}
                            onDelete={remove}
                            onOpen={onOpen}
                            onOpenFile={onOpenFile}
                            onPaste={paste}
                            onRefresh={refresh}
                            onRename={(path) => {
                                const target = rows.find((row) => row.entry.fullPath === path)?.entry;
                                if (target) rename(target);
                            }}
                            shortcuts={shortcuts}
                            target={menuTarget}
                            targets={menuTargets}
                        />
                    )}
                    {compressDialogElement}
                    {gitCommitDialog}
                    {confirmDialog}
                </Wrapper>
                {previewPane}
            </SplitPane>
        );

    return (
        <SplitPane onPointerDown={onActivate}>
            <Wrapper>
                <Head
                    data-scrollbar="none"
                    onScroll={(event) => {
                        if (body.current && body.current.scrollLeft !== event.currentTarget.scrollLeft)
                            body.current.scrollLeft = event.currentTarget.scrollLeft;
                    }}
                    ref={head}
                    style={{gridTemplateColumns: template}}
                >
                    <HeaderName ref={nameRef}>
                        {showCheckboxes && (
                            <SelectAll
                                $checked={!singleSelect && allSelected}
                                $partial={!singleSelect && someSelected}
                                aria-label={allSelected ? t("select_none") : t("select_all")}
                                disabled={singleSelect}
                                onClick={(event) => {
                                    event.stopPropagation();
                                    toggleAll();
                                }}
                                title={allSelected ? t("select_none") : t("select_all")}
                                type="button"
                            >
                                {allSelected ? <CheckIcon size={10}/> : someSelected ? <Dash/> : null}
                            </SelectAll>
                        )}
                        <HeaderButton onClick={() => onSort("name")} type="button">
                            {t("name")}{markOf(view, "name")}
                        </HeaderButton>
                        <ResizeHandle
                            aria-label={t("resize_column")}
                            onDoubleClick={() => visible[0] && resetWidth(visible[0].id)}
                            onPointerDown={startNameResize}
                            role="separator"
                        />
                    </HeaderName>
                    {visible.map((column, index) => (
                        <HeaderCell key={column.id}>
                            <HeaderButton onClick={() => onSort(column.id)} type="button">
                                {t(column.label)}{markOf(view, column.id)}
                            </HeaderButton>
                            {index < visible.length - 1 && (
                                <ResizeHandle
                                    aria-label={t("resize_column")}
                                    onDoubleClick={() => resetWidth(column.id)}
                                    onPointerDown={(event) => startColumnResize(event, index)}
                                    role="separator"
                                />
                            )}
                        </HeaderCell>
                    ))}
                </Head>

                <Body
                    onClick={(event) => {
                        if (event.target === event.currentTarget) clearSelection();
                    }}
                    onContextMenu={(event) => openMenu(event)}
                    onDragOver={overListDrag}
                    onDragStart={startListDrag}
                    onDrop={dropOnList}
                    onScroll={(event) => {
                        const node = event.currentTarget;

                        if (head.current && head.current.scrollLeft !== node.scrollLeft)
                            head.current.scrollLeft = node.scrollLeft;

                        scrollNode.current = node;

                        // A scroll fires many times per frame, and every update re-renders the
                        // window; one measurement per frame is all the list needs.
                        if (scrollFrame.current !== 0) return;

                        scrollFrame.current = requestAnimationFrame(() => {
                            scrollFrame.current = 0;

                            const scrolled = scrollNode.current;
                            // A frame left over from a replaced node or listing must not overwrite
                            // the newly reset window with an old scroll offset.
                            if (!scrolled || scrolled !== body.current) return;

                            const path = listingPathRef.current;
                            setListWindow((window) => window.path === path
                                && window.top === scrolled.scrollTop
                                && window.height === scrolled.clientHeight
                                ? window
                                : {top: scrolled.scrollTop, height: scrolled.clientHeight, path});
                        });
                    }}
                    ref={body}
                >
                    {loadingRows
                        ? <PlaceholderRows template={template} columns={visible.length}/>
                        : (
                            <>
                                {windowStart > 0 && (
                                    <div style={{height: listDisplay ? listOffsetAt(windowStart) : windowStart * rowHeight}}/>
                                )}
                                {listDisplay
                                    ? Array.from({length: Math.max(0, windowEnd - windowStart)}, (_, offset) => {
                                        const index = windowStart + offset;
                                        const item = listDisplay.items[index];

                                        if (!item)
                                            return <PendingRow height={rowHeight} key={`pending:${index}`}/>;

                                        if (item.kind === "header") {
                                            return (
                                                <ListGroupHeaderRow
                                                    items={item.items}
                                                    key={item.key}
                                                    label={item.label}
                                                    onTogglePaths={singleSelect ? undefined : togglePaths}
                                                    selected={selected}
                                                    showCheckboxes={showCheckboxes}
                                                />
                                            );
                                        }

                                        return renderListRow(item.row);
                                    })
                                    : windowRows.map(renderListRow)}
                                {pendingRows > 0 && Array.from({length: pendingRows}, (_, index) => (
                                    <PendingRow height={rowHeight} key={`pending:${index}`}/>
                                ))}
                                {windowEnd < virtualListItems &&
                                    <div style={{height: listDisplay
                                        ? listOffsetAt(virtualListItems) - listOffsetAt(windowEnd)
                                        : (virtualRows - windowEnd) * rowHeight}}/>}
                            </>
                        )}

                    {!loading && !workerListingPending && listing && rows.length === 0 && (
                        error
                            ? (
                                <ErrorStage>
                                    <ErrorPrompt error={error} t={t}/>
                                </ErrorStage>
                            )
                            : (
                                <Center>
                                    <Muted>
                                        {searching && find.mode === "hide"
                                            ? t("no_entries_match_the_search")
                                            : t("this_folder_is_empty")}
                                    </Muted>
                                </Center>
                            )
                    )}
                </Body>

                {stripPresence.mounted && previews.length > 0 && (
                    <>
                        <Splitter
                            $open={stripPresence.expanded}
                            onDoubleClick={strip.reset}
                            onPointerDown={strip.onPointerDown}
                            onPointerMove={strip.onPointerMove}
                            onPointerUp={strip.onPointerUp}
                            title={t("drag_to_resize_double_click_to_reset")}
                        />
                        <Strip
                            $dragging={strip.dragging}
                            $open={stripPresence.expanded}
                            data-preview-strip=""
                            data-strip-dragging={strip.dragging ? "" : undefined}
                            data-strip-motion={stripPresence.animating ? "" : undefined}
                            onPointerEnter={() => {
                                stripHover.current = true;
                            }}
                            onPointerLeave={() => {
                                stripHover.current = false;
                            }}
                            onTransitionEnd={stripPresence.onTransitionEnd}
                            style={{height: stripPresence.expanded ? strip.height : 0}}
                        >
                            <StripHead>
                                {showCheckboxes && !singleSelect && previewPaths.length > 0 && (
                                    <SelectAll
                                        $checked={stripAll}
                                        $partial={stripSome}
                                        aria-label={stripAll ? t("select_none") : t("select_all")}
                                        disabled={singleSelect}
                                        onClick={(event) => {
                                            event.stopPropagation();

                                            if (!stripAll) {
                                                selectWholeFolder("previews");
                                                return;
                                            }

                                            pendingAll.current = null;
                                            togglePaths(previewPaths, false);
                                        }}
                                        title={stripAll ? t("select_none") : t("select_all")}
                                        type="button"
                                    >
                                        {stripAll ? <CheckIcon size={10}/> : stripSome ? <Dash/> : null}
                                    </SelectAll>
                                )}
                                {t("preview")}
                                <StripCount>
                                    {previewTotal > previewLimit
                                        ? `${shownPreviews.length} / ${previewTotal}`
                                        : previewTotal}
                                </StripCount>
                            </StripHead>
                            <GridBody
                                ref={stripPane}
                                onClick={(event) => {
                                    if (!(event.target instanceof Element) || !event.target.closest("[data-path]"))
                                        clearSelection();
                                }}
                                onContextMenu={(event) => openMenu(event)}
                                onScroll={(event) => {
                                    // The strip draws a page at a time; reaching its end draws the next one.
                                    const element = event.currentTarget;

                                    if (element.scrollLeft + element.clientWidth < element.scrollWidth - 480)
                                        return;

                                    setPreviewLimit((limit) => limit < previewTotal
                                        ? Math.min(previewTotal, limit + PreviewPage)
                                        : limit);
                                }}
                            >
                                <GridContent
                                    busyPaths={busyPaths}
                                    counts={listing?.counts}
                                    currentPath={searching ? find.currentPath : null}
                                    groups={previewGroups}
                                    gridSize={view.gridSize}
                                    onContextMenu={openMenu}
                                    onOpen={onOpen}
                                    onOpenFile={onOpenFile}
                                    onSelect={selectFromStrip}
                                    onToggle={toggleRow}
                                    onTogglePaths={singleSelect ? undefined : togglePaths}
                                    openOnSingleClick={openOnSingleClick}
                                    searching={searching}
                                    selected={selected}
                                    showCheckboxes={showCheckboxes}
                                    showTarget={showTarget}
                                    textTiles={false}
                                />
                            </GridBody>
                        </Strip>
                    </>
                )}

                {tagTarget && listing && (
                    <TagPicker
                        allTags={listing.allTags}
                        colors={listing.tagColors}
                        onChange={(tags, colors) => onSetTags?.(tagTarget.entry.name, tags, colors)}
                        onClose={() => setTagTarget(null)}
                        tags={listing.tags[tagTarget.entry.name] ?? []}
                        x={tagTarget.x}
                        y={tagTarget.y}
                    />
                )}

                {menu && (
                    <FileMenu
                        canPaste={canPaste}
                        directory={currentDirectory}
                        archiveCapabilities={listing?.archive}
                        platform={platform}
                        allowCompression
                        menu={menu}
                        onAddToTray={onAddToTray}
                        onAddFavorite={onAddFavorite}
                        onRemoveFavorite={onRemoveFavorite}
                        favoritePaths={favoritePaths}
                        onExtractArchive={onExtractArchive}
                        onExtractArchiveEntries={onExtractArchiveEntries}
                            onOpenAsArchive={onOpenAsArchive}
                            onAddToStartMenu={onAddToStartMenu}
                        onArchiveCreated={archiveCreated}
                        gitEntries={listing?.git?.entries}
                        gitRepository={Boolean(listing?.git)}
                        onGitChanged={refresh}
                        onGitCommit={setGitCommit}
                        onClose={closeMenu}
                        onCompressTo={(paths, name) => setCompressDialog({paths, name})}
                        onCopy={copy}
                        onCreateFile={(extension) => void createEntry(extension)}
                        onCreateFolder={(caseSensitive) => void createEntry(null, caseSensitive)}
                        onDelete={remove}
                        onOpen={onOpen}
                        onOpenExternally={onOpenExternally}
                        onOpenFile={onOpenFile}
                        onSelectEntry={onSelectEntry}
                        onPaste={paste}
                        onRefresh={refresh}
                        onRename={(path) => {
                            const target = rows.find((row) => row.entry.fullPath === path)?.entry;
                            if (target) rename(target);
                        }}
                        shortcuts={shortcuts}
                        target={menuTarget}
                        targets={menuTargets}
                    />
                )}
                {compressDialogElement}
                {gitCommitDialog}
                {confirmDialog}
            </Wrapper>
            {previewPane}
        </SplitPane>
    );
}

/** "↑"/"↓" beside the column that is sorted. */
function markOf(view: ResolvedView, column: string): string {
    if (view.sort !== column) return "";

    return view.sortDescending ? " ↓" : " ↑";
}

/** The direction an arrow key steps in. */
type NavDirection = "up" | "down" | "left" | "right";

/**
 * The tile one step away from a tile in the pressed direction, measured where the tiles sit on the
 * screen: a grid then moves by column and row instead of by the folder's sorted order, and the
 * preview strip is walked the same way. A tile only counts when the key points at it, so a step
 * sideways never leaves the row it started in.
 */
function stepTo(tiles: HTMLElement[], from: DOMRect, direction: NavDirection): HTMLElement | null {
    const vertical = direction === "up" || direction === "down";
    const sign = direction === "down" || direction === "right" ? 1 : -1;
    const middle = (box: DOMRect) => vertical
        ? {ahead: box.top + box.height / 2, apart: box.left + box.width / 2}
        : {ahead: box.left + box.width / 2, apart: box.top + box.height / 2};
    const start = middle(from);

    let best: HTMLElement | null = null;
    let bestScore = Infinity;

    for (const tile of tiles) {
        const {ahead, apart} = middle(tile.getBoundingClientRect());
        const forward = (ahead - start.ahead) * sign;

        if (forward <= 1) continue;

        // The nearest line first, then the nearest tile on it, so a step down keeps the column.
        const score = forward + Math.abs(apart - start.apart) * 4;

        if (score < bestScore) {
            bestScore = score;
            best = tile;
        }
    }

    return best;
}

/** The short badge a row shows while an operation is changing it. */
function busyLabel(t: Translate, kind: string): string {
    if (kind === "extract")
        return t("extracting_in_place");

    return kind === "move" ? t("moving") : t("deleting");
}

/** The tooltip that says why the row cannot be used, and what is really happening to it. */
function busyTitle(t: Translate, kind: string): string {
    if (kind === "move")
        return t("this_item_is_being_moved_and_cannot_be_used");

    if (kind === "extract")
        return t("this_archive_is_being_extracted_in_place_and_cannot_be_used");

    const what = kind === "recycle" ? t("moving_to_the_recycle_bin") : t("deleting_permanently");
    return `${t("this_item_is_being_deleted_and_cannot_be_used")} ${what}`;
}

/**
 * The card shown when a folder or archive cannot be opened. The first line of the host's message
 * is the translated sentence; anything after the first newline is the path or system detail shown
 * beneath it. The text stays selectable so a path can be copied out of the prompt.
 */
function ErrorPrompt({error, t}: { error: string; t: Translate }) {
    const [sentence, ...rest] = error.replace(/\r\n?/g, "\n").split("\n");
    const detail = rest.join("\n").trim();

    return (
        <ErrorCard role="alert">
            <ErrorTitle>{t("could_not_open_this_folder")}</ErrorTitle>
            <ErrorMessage>{sentence.trim()}</ErrorMessage>
            {detail.length > 0 && <ErrorDetail>{detail}</ErrorDetail>}
        </ErrorCard>
    );
}

/** A grid section, plus what the windowed grid needs to know about a partly mounted one. */
interface RowGroup extends EntryGroup<RowModel, string> {
    /** How many rows the whole section holds when the grid mounts only part of it. */
    total?: number;
    /** False for the section a window starts inside, whose header has scrolled off. */
    headerShown?: boolean;
}

/** What one list cell shows. */
function cellValue(column: string, entry: FileEntry, folderSizes: Record<string, number>,
                   counts: Record<string, number>, t: Translate): string {
    switch (column) {
        case "type":
            return typeLabel(entry.name, entry.isDirectory, entry.linkTarget, t);
        case "size":
            return sizeOf(entry, folderSizes);
        case "modified":
            return formatDate(entry.modified);
        case "created":
            return formatDate(entry.created);
        case "items":
            return entry.isDirectory ? counts[entry.name]?.toString() ?? "—" : "—";
        case "linkCount":
            return entry.linkCount > 1 ? String(entry.linkCount) : "—";
        case "linkStatus":
            if (entry.linkTarget != null) return entry.linkValid ? "ok" : t("broken");
            return entry.linkCount > 1 ? "ok" : "—";
        default:
            return "";
    }
}

/** True for any conflict, whose two letters mean one state rather than two changes. */
function gitConflict(code: string): boolean {
    return code === "UU" || code === "AA" || code === "DD" || code[0] === "U" || code[1] === "U";
}

/**
 * The sides a mark draws, one box each in `git status --short` order: the index first, then the
 * working tree. Keeping them apart is what makes a file that is both added and modified read as
 * two states instead of one odd word.
 */
function gitSides(code: string): { letter: string; index: boolean }[] {
    if (code === "??") return [{letter: "?", index: false}];
    if (code === "!!") return [{letter: "!", index: false}];
    if (gitConflict(code)) return [{letter: "U", index: false}];

    const sides: { letter: string; index: boolean }[] = [];

    if (code[0] !== ".") sides.push({letter: code[0], index: true});
    if (code[1] !== ".") sides.push({letter: code[1], index: false});

    return sides.length > 0 ? sides : [{letter: "M", index: false}];
}

/** The color group of one letter; the two sides of a code may not share it. */
function gitToneOf(letter: string, code: string): string {
    switch (letter) {
        case "?":
            return "untracked";
        case "!":
            return code === "!!" ? "ignored" : "conflict";
        case "U":
            return "conflict";
        case "D":
            return "deleted";
        case "A":
        case "C":
            return "added";
        case "R":
            return "renamed";
        default:
            return "modified";
    }
}

/** The one-word name of a single status letter. */
function gitLetterLabel(t: Translate, letter: string): string {
    switch (letter) {
        case "?":
            return t("git_untracked");
        case "!":
            return t("git_ignored");
        case "U":
            return t("git_conflict");
        case "D":
            return t("git_deleted");
        case "A":
        case "C":
            return t("git_added");
        case "R":
            return t("git_renamed");
        default:
            return t("git_modified");
    }
}

/** What a file's badge explains itself with: each side that changed, and which side it is. */
function gitTitle(t: Translate, code: string): string {
    if (code === "??") return t("git_untracked");
    if (code === "!!") return t("git_ignored");
    if (gitConflict(code)) return t("git_conflict");

    const parts: string[] = [];

    if (code[0] !== ".")
        parts.push(`${t("git_index")}: ${gitLetterLabel(t, code[0])}`);
    if (code[1] !== ".")
        parts.push(`${t("git_worktree")}: ${gitLetterLabel(t, code[1])}`);

    return parts.join("\n") || t("git_modified");
}

/** A folder carries the most serious status of anything below it, with the same letters. */
function gitFolderTitle(t: Translate, code: string): string {
    return `${t("git_changes_inside")}\n${gitTitle(t, code)}`;
}

/** The name with every match of the query marked, so a dimmed list still points at the hit. */
function Highlighted({name, ranges}: { name: string; ranges: [number, number][] | null }) {
    if (!ranges || ranges.length === 0) return <>{name}</>;

    const parts: ReactNode[] = [];
    let at = 0;

    for (const [start, end] of ranges) {
        if (start > at) parts.push(name.slice(at, start));
        parts.push(<Mark key={start}>{name.slice(start, end)}</Mark>);
        at = end;
    }

    if (at < name.length) parts.push(name.slice(at));

    return <>{parts}</>;
}

/**
 * One observer per margin for every icon and tile. Each node used to create its own, so a scroll page
 * mounted dozens of observers and dropped them again. A margin gets its own observer because icons
 * and pictures are preloaded by different distances.
 */
interface VisibilityWatch {
    observer: IntersectionObserver;
    callbacks: WeakMap<Element, (visible: boolean) => void>;
}

const visibilityObservers = new Map<string, VisibilityWatch>();

function observerFor(margin: string): VisibilityWatch {
    let watch = visibilityObservers.get(margin);

    if (!watch) {
        const callbacks = new WeakMap<Element, (visible: boolean) => void>();
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries)
                callbacks.get(entry.target)?.(entry.isIntersecting);
        }, {rootMargin: margin});

        watch = {observer, callbacks};
        visibilityObservers.set(margin, watch);
    }

    return watch;
}

/**
 * The section and line the grid should mount for a scroll offset, from the section offsets that were
 * built for it. Sections hold their rows in lines of `columns`, so the line is the offset divided by
 * one tile row.
 */
function gridPositionAt(layout: {
    items: { start: number; height: number; section: RowGroup }[];
    columns: number;
    header: number;
    tile: number;
    gap: number;
}, at: number): { section: number; line: number } {
    const {items} = layout;
    let low = 0;
    let high = items.length - 1;
    let index = 0;

    while (low <= high) {
        const middle = (low + high) >>> 1;

        if (items[middle].start <= at) {
            index = middle;
            low = middle + 1;
        } else {
            high = middle - 1;
        }
    }

    const item = items[index];
    const local = Math.max(0, at - item.start - layout.header);
    const lines = Math.max(1, Math.ceil(item.section.items.length / layout.columns));

    return {
        section: index,
        line: Math.min(lines - 1, Math.floor(local / (layout.tile + layout.gap)))
    };
}

function watchVisible(node: Element, onChange: (visible: boolean) => void, margin: string): () => void {
    const watch = observerFor(margin);

    watch.callbacks.set(node, onChange);
    watch.observer.observe(node);

    return () => {
        watch.callbacks.delete(node);
        watch.observer.unobserve(node);
    };
}

function whenVisible(node: Element, onVisible: () => void, margin: string): () => void {
    return watchVisible(node, (visible) => {
        if (visible) onVisible();
    }, margin);
}

/** The programs a delete is waiting on, named the way the dialog lists them. */
function programNames(programs?: RunningProgram[]): string {
    return [...new Set((programs ?? []).map((program) => program.name))].join(", ");
}

/** Folder sizes come from the folder's own index and appear once they have been measured. */
function sizeOf(entry: FileEntry, folderSizes: Record<string, number>): string {    if (!entry.isDirectory)
        return formatBytes(entry.size);

    const measured = folderSizes[entry.name];

    return measured === undefined ? "—" : formatBytes(measured);
}

/**
 * Icon precedence: an icon recorded in the folder's index, then the shell (or the folder's own
 * desktop.ini when that is enabled), then the built-in icon for the file type.
 */
function EntryIcon({entry, size = 18, preview = false}: { entry: FileEntry; size?: number; preview?: boolean }) {
    const t = useTranslation();
    const slot = useRef<HTMLSpanElement | null>(null);
    const [onScreen, setOnScreen] = useState(false);

    // A per-file handler can hold a shell thread for seconds, so only a row actually in the viewport
    // asks for one; ordinary files and small icons share an extension's answer and can be preloaded
    // just outside it. Preloading links and executables is what queued thousands of slow shell calls.
    const margin = size > 32 || perFileIcon(entry.fullPath) ? "0px" : "250px";

    // Only visible icons ask the shell; a cache with hundreds of folders must not do that up front.
    useEffect(() => {
        if (onScreen) return;

        const node = slot.current;
        if (!node) return;

        if (!("IntersectionObserver" in window)) {
            setOnScreen(true);
            return;
        }

        return whenVisible(node, () => setOnScreen(true), margin);
    }, [onScreen, margin]);

    const shellIcon = useIcon(onScreen ? entry.fullPath : null, entry.isDirectory, size > 32);
    const customFile = entry.iconSource?.startsWith("file:") ? entry.iconSource.slice(5) : null;
    const customImage = useIconFile(customFile);
    const previewable = preview && !entry.isDirectory && canPreview(entry.name);
    const thumbnail = useThumbnail(previewable && onScreen ? entry.fullPath : null,
        Math.min(256, Math.max(48, Math.ceil(size * 2))), entry.modified, onScreen ? 0 : 1);
    const [failed, setFailed] = useState<string | null>(null);
    const previewImage = previewable && thumbnail !== null && failed !== thumbnail ? thumbnail : null;

    return (
        <IconSlot $size={size} ref={slot}>
            {previewImage
                ? <PreviewImage alt="" decoding="async" onError={() => setFailed(previewImage)} src={previewImage}/>
                : entry.iconSource?.startsWith("icon:")
                    ? <BuiltinIcon name={entry.iconSource.slice(5)} size={size}/>
                    : customImage
                        ? <img alt="" height={size} src={customImage} width={size}/>
                        : shellIcon
                            ? <img alt="" height={size} src={shellIcon} width={size}/>
                            : entry.isDirectory
                                ? <FolderIcon size={size}/>
                                : <BuiltinIcon name={iconForName(entry.name)} size={size}/>}
            {entry.isEncrypted && (
                <EncryptedMark title={t("this_archive_is_encrypted_and_asks_for_a_password_when_opened")}>
                    <LockIcon size={Math.max(8, Math.round(size * 0.52))}/>
                </EncryptedMark>
            )}
        </IconSlot>
    );
}

/** Stand-in rows while the folder is read, so the columns keep their shape. */
function PlaceholderRows({template, columns}: { template: string; columns: number }) {
    const widths = [42, 58, 36, 64, 48, 54, 39, 61, 45, 50, 57, 43, 66, 47];

    return (
        <>
            {widths.map((width, index) => (
                <Skeleton key={index} style={{gridTemplateColumns: template}}>
                    <Name>
                        <Bone style={{flexShrink: 0, height: 18, width: 18}}/>
                        <Bone style={{width: `${width}%`}}/>
                    </Name>
                    {Array.from({length: columns}, (_, column) => (
                        <Bone key={column} style={{width: column % 2 === 0 ? 44 : 92}}/>
                    ))}
                </Skeleton>
            ))}
        </>
    );
}

/**
 * Stands in for a row of a page the folder has not sent yet, at the exact height the real row will
 * take; the spacer above and below it therefore keep the scrollbar where the drag put it.
 */
function PendingRow({height}: { height: number }) {
    return (
        <PendingRowBox style={{height}}>
            <Bone style={{flexShrink: 0, height: 18, width: 18}}/>
            <Bone style={{width: "34%"}}/>
        </PendingRowBox>
    );
}

/** Stand-in tiles for a grid that has no listing yet. */
function PlaceholderTiles({size}: { size: number }) {
    return (
        <>
            {[42, 58, 36, 64, 48, 54, 39, 61, 45, 50, 57, 43].map((width, index) => (
                <Tile $dim={false} $current={false} $image={false} $selected={false} key={index}>
                    <TileMedia>
                        <Bone style={{height: size, width: size}}/>
                    </TileMedia>
                    <TileCaption>
                        <Bone style={{height: 9, width: `${width}%`}}/>
                    </TileCaption>
                </Tile>
            ))}
        </>
    );
}

/** One rectangular grid tile: a content preview, or the entry's icon, with a caption underneath. */
const GridTile = memo(function GridTile({
                                            row,
                                            busy,
                                            current,
                                            dim,
                                            iconSize,
                                            itemCount,
                                            showTarget,
                                            innerRef,
                                            selected,
                                            showCheckboxes,
                                            openOnSingleClick,
                                            textTiles,
                                            renaming,
                                            onRenameChange,
                                            onRenameCommit,
                                            onRenameCancel,
                                            onSelect,
                                            onToggle,
                                            onContextMenu,
                                            onOpen,
                                            onOpenFile,
                                        }: {
    row: RowModel;
    /** What is being done to this entry, or null when it is free to use. */
    busy: string | null;
    current: boolean;
    dim: boolean;
    iconSize: number;
    itemCount?: number;
    showTarget: boolean;
    innerRef?: RefObject<HTMLDivElement | null>;
    selected: boolean;
    showCheckboxes: boolean;
    openOnSingleClick: boolean;
    /** The folder's grid shows plain text snippets when no image or video preview exists. */
    textTiles: boolean;
    renaming?: { value: string } | null;
    onRenameChange?: (value: string) => void;
    onRenameCommit?: () => void;
    onRenameCancel?: () => void;
    onSelect: (event: ReactMouseEvent, path: string) => void;
    onToggle: (path: string) => void;
    onContextMenu: (event: ReactMouseEvent, path: string) => void;
    onOpen: (path: string, newTab?: boolean) => void;
    onOpenFile?: (path: string, newTab?: boolean) => void;
}) {
    const t = useTranslation();
    const quick = useQuickAccess();
    const remote = isSshLocation(row.entry.fullPath);
    const previewable = !remote && !row.entry.isDirectory && canPreview(row.entry.name);
    const textCandidate = textTiles && !row.entry.isDirectory && !previewable
        && !busy && !renaming && isTextCandidate(row.entry.name);
    const observed = previewable || textCandidate;
    const tileRef = useRef<HTMLDivElement | null>(null);
    const [near, setNear] = useState(false);
    const [visible, setVisible] = useState(false);

    // The observer stays live in both directions: a tile scrolled out of the strip releases its
    // thumbnail request instead of holding the decoder behind the tiles now in view. The near
    // margin is watched for every tile, not just previewable ones, so the in-use badge only asks
    // about tiles around the viewport instead of every tile the grid window mounted.
    useEffect(() => {
        const node = tileRef.current;
        if (!node) return;

        if (!("IntersectionObserver" in window)) {
            setNear(true);
            setVisible(observed);
            return;
        }

        // Pictures are preloaded a screen ahead; a bigger margin asked for hundreds that were
        // already gone on a fast scroll.
        const stopNear = watchVisible(node, setNear, "300px");
        const stopVisible = observed ? watchVisible(node, setVisible, "0px") : null;

        if (!observed) setVisible(false);

        return () => {
            stopNear();
            stopVisible?.();
        };
    }, [observed]);

    // Visible tiles go ahead of the preload margin around them, and the hook keeps a preview
    // hidden until its pixels are ready, so the fallback icon fills the gap in the meantime.
    const preview = useThumbnail(previewable && near ? row.entry.fullPath : null, 192, row.entry.modified,
        visible ? 0 : 1);
    const snippet = useTextSnippet(textCandidate && near ? row.entry.fullPath : null, row.entry.modified,
        visible ? 0 : 1);
    const textLines = snippet ? snippetPreviewText(snippet) : "";
    const [failed, setFailed] = useState<string | null>(null);
    const [loaded, setLoaded] = useState<string | null>(null);

    // Once the tile leaves the preload margin its state is dropped, so coming back asks again
    // instead of keeping a stale failure for the rest of the session.
    useEffect(() => {
        if (near) return;

        setFailed(null);
        setLoaded(null);
    }, [near]);

    const source = previewable ? preview : null;
    const image = source !== null && failed !== source && loaded === source;
    const path = row.entry.fullPath;

    const open = (event: ReactMouseEvent) => {
        if (busy)
            return;

        if (row.entry.isDirectory) onOpen(path, wantsNewTab(event));
        else onOpenFile?.(path, wantsNewTab(event));
    };

    return (
        <Tile
            $busy={busy !== null}
            $current={current}
            $dim={dim}
            $image={image}
            $selected={selected}
            onClick={(event) => {
                onSelect(event, path);

                if (openOnSingleClick)
                    open(event);
            }}
            onContextMenu={(event) => onContextMenu(event, path)}
            onDoubleClick={(event) => {
                if (!openOnSingleClick)
                    open(event);
            }}
            ref={(node) => {
                tileRef.current = node;
                if (current && innerRef) innerRef.current = node;
            }}
            title={row.entry.name}
            data-directory={row.entry.isDirectory ? "true" : undefined}
            data-path={path}
            draggable={!renaming && !busy}
        >
            {showCheckboxes && (
                <TileCheck
                    $checked={selected}
                    onClick={(event) => {
                        event.stopPropagation();
                        onToggle(path);
                    }}
                    onDoubleClick={(event) => event.stopPropagation()}
                    title={selected ? t("deselect") : t("select")}
                    type="button"
                >
                    {selected && <CheckIcon size={10}/>}
                </TileCheck>
            )}
            <TileMedia>
                {source !== null && failed !== source && (
                    <TilePreview
                        $shown={image}
                        alt=""
                        decoding="async"
                        onError={() => setFailed(source)}
                        onLoad={() => setLoaded(source)}
                        src={source}
                    />
                )}
                {!image && textLines.length > 0 && (
                    <TileTextPage>{textLines}</TileTextPage>
                )}
                {!image && textLines.length === 0 && (
                    <TileIcon>
                        {row.place && quick.useIcons
                            ? <PlaceIcon place={row.place} size={iconSize}/>
                            : <EntryIcon entry={row.entry} size={iconSize}/>}
                    </TileIcon>
                )}
                {row.git && (
                    <GitStatusMark
                        code={row.git}
                        mark
                        title={row.entry.isDirectory ? gitFolderTitle(t, row.git) : gitTitle(t, row.git)}
                    />
                )}
                {row.repository && (
                    <RepositoryMark title={t("git_repository")}>
                        <GitBranchIcon size={9}/>
                    </RepositoryMark>
                )}
            </TileMedia>
            <Caption>
                {renaming
                    ? (
                        <RenameInput
                            onCancel={() => onRenameCancel?.()}
                            onChange={(value) => onRenameChange?.(value)}
                            onCommit={() => onRenameCommit?.()}
                            value={renaming.value}
                        />
                    )
                    : (
                        <TileName $broken={row.entry.linkValid === false}>
                            <Highlighted name={row.label} ranges={row.ranges}/>
                        </TileName>
                    )}
                {row.entry.isEncrypted && (
                    <Pill tone="amber" title={t("this_archive_is_encrypted_and_asks_for_a_password_when_opened")}>
                        <LockIcon size={9}/>
                        {t("encrypted")}
                    </Pill>
                )}
                {busy && (
                    <Pill gap={4} tone="danger" title={busyTitle(t, busy)}>
                        <BusySpin/>
                        {busyLabel(t, busy)}
                    </Pill>
                )}
                <InUseBadge enabled={near} path={path}/>
                {row.cut && (
                    <CutBadge tone="accent" title={t("this_item_is_cut_and_will_move_when_something_is_pasted")}>
                        <CutIcon size={9}/>
                        {t("cut")}
                    </CutBadge>
                )}
                <TileMeta>
                    {row.entry.isDirectory
                        ? (itemCount === undefined
                            ? typeLabel(row.entry.name, row.entry.isDirectory, row.entry.linkTarget, t)
                            : t("type_count_items", {type: typeLabel(row.entry.name, row.entry.isDirectory, row.entry.linkTarget, t), count: itemCount}))
                        : t("type_size", {type: typeLabel(row.entry.name, row.entry.isDirectory, row.entry.linkTarget, t), size: formatBytes(row.entry.size)})}
                </TileMeta>
                {showTarget && row.entry.linkTarget && (
                    <LinkBadge $block $broken={row.entry.linkValid === false} title={row.entry.linkTarget}>
                        <LinkIcon size={9}/>
                        <span>{row.entry.linkTarget}</span>
                    </LinkBadge>
                )}
            </Caption>
        </Tile>
    );
});

/** The sections of tiles, shared by the full grid and the preview panel under the list. */
function ListGroupHeaderRow({
                               label,
                               items,
                               selected,
                               showCheckboxes,
                               onTogglePaths,
                           }: {
    label: string;
    items: RowModel[];
    selected: Set<string>;
    showCheckboxes: boolean;
    onTogglePaths?: (paths: string[], select: boolean) => void;
}) {
    const t = useTranslation();
    const paths = items.map((row) => row.entry.fullPath);
    const all = paths.length > 0 && paths.every((path) => selected.has(path));
    const some = !all && paths.some((path) => selected.has(path));

    return (
        <ListGroupHeader>
            {showCheckboxes && onTogglePaths && paths.length > 0 && (
                <SelectAll
                    $checked={all}
                    $partial={some}
                    aria-label={all ? t("select_none") : t("select_all")}
                    onClick={(event) => {
                        event.stopPropagation();
                        onTogglePaths(paths, !all);
                    }}
                    title={all ? t("select_none") : t("select_all")}
                    type="button"
                >
                    {all ? <CheckIcon size={10}/> : some ? <Dash/> : null}
                </SelectAll>
            )}
            {t(label as LocalizationKey)}
            <GridCount>{paths.length}</GridCount>
            <GridRule/>
        </ListGroupHeader>
    );
}

function GridContent({
                         busyPaths,
                         groups,
                         gridSize,
                         counts,
                         showTarget,
                         searching,
                         currentPath,
                         innerRef,
                         selected,
                         showCheckboxes,
                         openOnSingleClick,
                         textTiles,
                         renaming,
                         onSelect,
                         onToggle,
                         onTogglePaths,
                         onContextMenu,
                         onOpen,
                         onOpenFile,
                         onRenameChange,
                         onRenameCommit,
                         onRenameCancel,
                     }: {
    busyPaths: BusyPaths;
    groups: RowGroup[];
    gridSize: number;
    counts?: Record<string, number>;
    showTarget: boolean;
    searching: boolean;
    currentPath: string | null;
    innerRef?: RefObject<HTMLDivElement | null>;
    selected: Set<string>;
    showCheckboxes: boolean;
    openOnSingleClick: boolean;
    textTiles: boolean;
    renaming?: { path: string; value: string } | null;
    onSelect: (event: ReactMouseEvent, path: string) => void;
    onToggle: (path: string) => void;
    /** Selects or clears a whole section; absent when only one row may be selected. */
    onTogglePaths?: (paths: string[], select: boolean) => void;
    onContextMenu: (event: ReactMouseEvent, path: string) => void;
    onOpen: (path: string, newTab?: boolean) => void;
    onOpenFile?: (path: string, newTab?: boolean) => void;
    onRenameChange?: (value: string) => void;
    onRenameCommit?: () => void;
    onRenameCancel?: () => void;
}) {
    const t = useTranslation();

    return (
        <>
            {groups.map((group) => {
                const groupPaths = group.items.map((row) => row.entry.fullPath);
                const groupChosen = groupPaths.filter((path) => selected.has(path)).length;
                const groupAll = groupPaths.length > 0 && groupChosen === groupPaths.length;
                const groupSome = groupChosen > 0 && !groupAll;
                // A section the window only partly mounted cannot select its missing rows.
                const partial = group.total !== undefined && group.items.length < group.total;

                return (
                <GridSection key={group.id}>
                    {group.headerShown !== false && (
                        <GridHeader>
                            {showCheckboxes && onTogglePaths && !partial && groupPaths.length > 0 && (
                                <SelectAll
                                    $checked={groupAll}
                                    $partial={groupSome}
                                    aria-label={groupAll ? t("select_none") : t("select_all")}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        onTogglePaths(groupPaths, !groupAll);
                                    }}
                                    title={groupAll ? t("select_none") : t("select_all")}
                                    type="button"
                                >
                                    {groupAll ? <CheckIcon size={10}/> : groupSome ? <Dash/> : null}
                                </SelectAll>
                            )}
                            {t(group.label as LocalizationKey)}
                            <GridCount>{group.total ?? group.items.length}</GridCount>
                            <GridRule/>
                        </GridHeader>
                    )}
                    <Tiles $size={gridSize}>
                        {group.items.map((row) => (
                            <GridTile
                                busy={busyKindOf(busyPaths, row.entry.fullPath)}
                                current={searching && row.entry.fullPath === currentPath}
                                dim={searching && row.ranges === null}
                                iconSize={gridIconSize(gridSize)}
                                innerRef={innerRef}
                                itemCount={counts?.[row.entry.name]}
                                key={row.key}
                                onContextMenu={onContextMenu}
                                onOpen={onOpen}
                                onOpenFile={onOpenFile}
                                onSelect={onSelect}
                                onToggle={onToggle}
                                openOnSingleClick={openOnSingleClick}
                                onRenameCancel={onRenameCancel}
                                onRenameChange={onRenameChange}
                                onRenameCommit={onRenameCommit}
                                renaming={renaming?.path === row.entry.fullPath ? renaming : null}
                                row={row}
                                selected={selected.has(row.entry.fullPath)}
                                showCheckboxes={showCheckboxes}
                                showTarget={showTarget}
                                textTiles={textTiles}
                            />
                        ))}
                    </Tiles>
                </GridSection>
                );
            })}
        </>
    );
}

/** Explorer-style inline name editor; the base name is selected, the extension is not. */
function RenameInput({
                         value, onChange, onCommit, onCancel,
                     }: {
    value: string;
    onChange: (value: string) => void;
    onCommit: () => void;
    onCancel: () => void;
}) {
    const input = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        const element = input.current;
        if (!element)
            return;

        element.focus();

        const dot = value.lastIndexOf(".");
        element.setSelectionRange(0, dot > 0 ? dot : value.length);
    }, []);

    return (
        <RenameBox
            onClick={(event) => event.stopPropagation()}
            onDoubleClick={(event) => event.stopPropagation()}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
                event.stopPropagation();

                if (event.key === "Enter") {
                    event.preventDefault();
                    onCommit();
                } else if (event.key === "Escape") {
                    event.preventDefault();
                    onCancel();
                }
            }}
            onBlur={onCommit}
            ref={input}
            value={value}
        />
    );
}

/**
 * One list row, memoized so selecting an entry repaints two rows instead of reconciling every row
 * of a folder with tens of thousands of entries. Props are primitives or references that only change
 * when the listing, the columns or the selection do.
 */
const ListRow = memo(function ListRow({
                                          row, busy, current, dim, selected, showCheckboxes, showTarget,
                                          openOnSingleClick, iconSize, listPreviews, height, template, visible,
                                          folderSizes, counts, tagColors, innerRef, renaming,
                                          onSelect, onToggle, onContextMenu, onOpen, onTagEdit,
                                          onRenameChange, onRenameCommit, onRenameCancel,
                                      }: {
    row: RowModel;
    /** What is being done to this entry, or null when it is free to use. */
    busy: string | null;
    current: boolean;
    dim: boolean;
    selected: boolean;
    showCheckboxes: boolean;
    showTarget: boolean;
    openOnSingleClick: boolean;
    iconSize: number;
    listPreviews: boolean;
    height: number;
    template: string;
    visible: typeof ViewColumns;
    /** The three parts of the listing a row reads; passing the whole listing broke the memo every
     * time a measured size arrived. */
    folderSizes: Record<string, number>;
    counts: Record<string, number>;
    tagColors: Record<string, string>;
    innerRef?: RefObject<HTMLDivElement | null>;
    renaming: { value: string } | null;
    onSelect: (event: ReactMouseEvent, path: string) => void;
    onToggle: (path: string) => void;
    onContextMenu: (event: ReactMouseEvent, path: string) => void;
    onOpen: (entry: FileEntry, event: ReactMouseEvent) => void;
    onTagEdit: (entry: FileEntry, x: number, y: number) => void;
    onRenameChange: (value: string) => void;
    onRenameCommit: () => void;
    onRenameCancel: () => void;
}) {
    const t = useTranslation();
    const quick = useQuickAccess();
    const path = row.entry.fullPath;
    const rowRef = useRef<HTMLDivElement | null>(null);
    const [near, setNear] = useState(false);

    // Only rows around the viewport ask the host about processes; the virtual window also mounts
    // a margin of rows beyond them, and those keep their badge hidden until they scroll close.
    useEffect(() => {
        const node = rowRef.current;
        if (!node) return;

        if (!("IntersectionObserver" in window)) {
            setNear(true);
            return;
        }

        return watchVisible(node, setNear, "300px");
    }, []);

    const attachRow = useCallback((node: HTMLDivElement | null) => {
        rowRef.current = node;
        if (current && innerRef) innerRef.current = node;
    }, [current, innerRef]);

    return (
        <Row
            $busy={busy !== null}
            $current={current}
            $dim={dim}
            $height={height}
            $hidden={row.entry.isHidden}
            $selected={selected}
            onClick={(event) => {
                onSelect(event, path);

                if (openOnSingleClick && !busy)
                    onOpen(row.entry, event);
            }}
            onContextMenu={(event) => onContextMenu(event, path)}
            onDoubleClick={(event) => {
                if (!openOnSingleClick && !busy)
                    onOpen(row.entry, event);
            }}
            ref={attachRow}
            style={{gridTemplateColumns: template}}
            data-directory={row.entry.isDirectory ? "true" : undefined}
            data-path={path}
            draggable={!renaming && !busy}
        >
            <Name>
                {showCheckboxes && (
                    <SelectionBox
                        $checked={selected}
                        onClick={(event) => {
                            event.stopPropagation();
                            onToggle(path);
                        }}
                        onDoubleClick={(event) => event.stopPropagation()}
                        title={selected ? t("deselect") : t("select")}
                        type="button"
                    >
                        {selected && <CheckIcon size={10}/>}
                    </SelectionBox>
                )}
                {row.place && quick.useIcons
                    ? <IconSlot><PlaceIcon place={row.place} size={iconSize}/></IconSlot>
                    : <EntryIcon entry={row.entry} preview={listPreviews} size={iconSize}/>}
                {renaming
                    ? (
                        <RenameInput
                            onCancel={onRenameCancel}
                            onChange={onRenameChange}
                            onCommit={onRenameCommit}
                            value={renaming.value}
                        />
                    )
                    : (
                        <NameText $broken={row.entry.linkValid === false} title={row.entry.name}>
                            <Highlighted name={row.label} ranges={row.ranges}/>
                        </NameText>
                    )}
                {row.entry.isEncrypted && (
                    <Pill tone="amber" title={t("this_archive_is_encrypted_and_asks_for_a_password_when_opened")}>
                        <LockIcon size={9}/>
                        {t("encrypted")}
                    </Pill>
                )}
                {busy && (
                    <Pill gap={4} tone="danger" title={busyTitle(t, busy)}>
                        <BusySpin/>
                        {busyLabel(t, busy)}
                    </Pill>
                )}
                <InUseBadge enabled={near} path={path}/>
                {row.git && (
                    <GitStatusMark
                        code={row.git}
                        title={row.entry.isDirectory ? gitFolderTitle(t, row.git) : gitTitle(t, row.git)}
                    />
                )}
                {row.repository && (
                    <Pill tone="violet" title={t("git_repository")}>
                        <GitBranchIcon size={9}/>
                        {t("git")}
                    </Pill>
                )}
                {row.cut && (
                    <CutBadge tone="accent" title={t("this_item_is_cut_and_will_move_when_something_is_pasted")}>
                        <CutIcon size={9}/>
                        {t("cut")}
                    </CutBadge>
                )}
                {showTarget && row.entry.linkTarget && (
                    <LinkBadge $broken={row.entry.linkValid === false} title={row.entry.linkTarget}>
                        <LinkIcon size={9}/>
                        <span>{row.entry.linkTarget}</span>
                    </LinkBadge>
                )}
            </Name>
            {visible.map((column) => (
                <Cell key={column.id}>
                    {column.id === "tags"
                        ? (
                            <TagsButton
                                onClick={(event) => {
                                    event.stopPropagation();
                                    onTagEdit(row.entry, event.clientX, event.clientY);
                                }}
                                title={t("edit_tags")}
                                type="button"
                            >
                                {row.tags.length > 0
                                    ? row.tags.map((tag, index) => {
                                        const color = tagColors?.[tag] ?? DefaultTagColor;

                                        return (
                                            <TagChip $color={color} $ink={inkFor(color)} key={`${tag}:${index}`}>
                                                {tag}
                                            </TagChip>
                                        );
                                    })
                                    : <TagEmpty>+</TagEmpty>}
                            </TagsButton>
                        )
                        : column.id === "linkStatus" && row.entry.linkValid === false
                            ? <Broken>{t("broken")}</Broken>
                            : column.id === "modified"
                                ? <Timestamp value={row.entry.modified}/>
                                : column.id === "created"
                                    ? <Timestamp value={row.entry.created}/>
                                    : cellValue(column.id, row.entry, folderSizes, counts, t)}
                </Cell>
            ))}
        </Row>
    );
});

const IconSlot = styled.span<{ $size?: number }>`
    position: relative;
    display: grid;
    place-items: center;
    width: ${({$size = 18}) => $size}px;
    height: ${({$size = 18}) => $size}px;
    flex-shrink: 0;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
    }
`;

const PreviewImage = styled.img`
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--radius-sm);
`;

/** Sits on the icon itself, so an encrypted archive is obvious even in a dense list. */
const EncryptedMark = styled.span`
    position: absolute;
    right: -4px;
    bottom: -4px;
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    border: 1px solid var(--bg-primary);
    border-radius: 50%;
    background: #fbbf24;
    color: #1f2937;

    svg {
        color: inherit;
        stroke-width: 2.4;
    }
`;

/** The Explorer-style selection box in front of a name. */
const HeaderName = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    position: relative;
`;

/** A header cell holds its button and the handle that drags the column's right edge. */
const HeaderCell = styled.div`
    display: flex;
    align-items: center;
    min-width: 0;
    position: relative;
`;

/** The drag handle sits over the gap between two columns, not inside either one. */
const ResizeHandle = styled.span`
    position: absolute;
    top: -10px;
    right: -13px;
    bottom: -10px;
    width: 10px;
    z-index: 2;
    cursor: col-resize;
    touch-action: none;

    &::after {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: 4px;
        width: 1px;
        background: transparent;
        transition: background 120ms ease;
    }

    &:hover::after,
    &:active::after {
        background: rgba(var(--accent-rgb), 0.75);
    }
`;

/** The same box, floated over the top-left corner of a grid tile. */
const TileCheck = styled(SelectionBox)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked}) => $checked ? "rgba(var(--accent-rgb), 0.9)" : "rgba(var(--bg-rgb), 0.6)"};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`;

/**
 * The name and the meta written over a tile. The tile already refuses selection, but the caption is
 * the part that carries the entry's own words, so it says so itself: a drag across the grid picks
 * tiles instead of painting the names blue, and a caption drawn on its own stays that way too.
 */
const Caption = styled(TileCaption)`
    user-select: none;
`;

const SplitPane = styled.div`
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
`;

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    flex: 1;
    font-family: var(--font-names), var(--font-cjk);
`;

const Head = styled.div`
    display: grid;
    gap: 16px;
    padding: 10px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 11px;
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        height: 0;
    }

    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`;

const HeaderButton = styled.button`
    display: flex;
    align-items: center;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;
    transition: color 120ms ease;

    &:hover {
        color: var(--text-primary);
    }
`;

const Body = styled.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    padding: 8px 10px 22px;
`;


/** Stands in for a run of rows the grid is not mounting, so the scrollbar still covers them. */
const GridSpacer = styled.div`
    flex: none;
`;


const Skeleton = styled.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 9px 12px;
`;

/** The row stand-in for a page that has not arrived; its height is set inline to the row height. */
const PendingRowBox = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
`;

const Bone = styled.span`
    display: block;
    height: 9px;
    border-radius: 4px;
    background: var(--border-color);
    animation: yafm-bone 1.25s ease-in-out infinite;

    @keyframes yafm-bone {
        0%, 100% {
            opacity: 0.3;
        }
        50% {
            opacity: 0.7;
        }
    }
`;

const ListGroupHeader = styled(GridHeader)`
    height: ${ListSectionHeaderHeight}px;
    margin: 0;
    padding: 0 12px;
    box-sizing: border-box;
    flex-shrink: 0;
`;

const Row = styled.div<{ $height: number; $hidden: boolean; $dim: boolean; $current: boolean; $selected: boolean; $busy: boolean }>`
    display: grid;
    gap: 16px;
    align-items: center;
    height: ${({$height}) => $height}px;
    padding: 9px 12px;
    border: 1px solid ${({$selected}) => $selected ? "rgba(var(--accent-rgb), 0.35)" : "transparent"};
    border-radius: var(--radius-md);
    background: ${({$current, $selected}) => $current
            ? "rgba(var(--accent-rgb), 0.14)"
            : $selected ? "rgba(var(--accent-rgb), 0.09)" : "transparent"};
    box-shadow: ${({$current}) => $current ? "inset 3px 0 0 var(--accent-primary)" : "none"};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$hidden, $dim, $busy}) => $busy ? 0.55 : $dim ? 0.3 : $hidden ? 0.55 : 1};
    cursor: default;
    user-select: none;
    overflow: hidden;
    transition: background 110ms ease, border-color 110ms ease, opacity 110ms ease, color 110ms ease, box-shadow 110ms ease;

    &:hover {
        background: var(--bg-card-hover);
        border-color: var(--border-color);
        color: var(--text-primary);
    }
`;

const Name = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`;

const NameText = styled.span<{ $broken?: boolean }>`
    flex-shrink: 1;
    overflow: hidden;
    min-width: 0;
    color: ${({$broken}) => $broken ? "#f87171" : "inherit"};
    text-decoration: ${({$broken}) => $broken ? "line-through" : "none"};
    text-overflow: ellipsis;
    white-space: nowrap;
`;

/** A row an operation is changing turns a small red ring while it works. */
function BusySpin() {
    return <Spinner duration={700} head="#f87171" size={7} track="rgba(248, 113, 113, 0.3)" width={1.5}/>;
}

/** The same fact on a tile, as a small branch mark over the folder icon. */
const RepositoryMark = styled.span`
    position: absolute;
    left: 5px;
    bottom: 5px;
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    border: 1px solid var(--bg-primary);
    border-radius: 50%;
    background: #a78bfa;
    color: #1f2937;
    pointer-events: none;

    svg {
        color: inherit;
        stroke-width: 2.4;
    }
`;

/** The color a git status is drawn in; one place so the list and the grid agree. */
function gitColor(tone: string): string {
    switch (tone) {
        case "untracked":
        case "added":
            return "#58c982";
        case "deleted":
            return "#f07171";
        case "renamed":
            return "#68a8f5";
        case "conflict":
            return "#f06bb0";
        case "ignored":
            return "#8b93a3";
        default:
            return "#e7b341";
    }
}

/** Mixes a status colour with the theme's text colour, so it reads on both palettes. */
function gitInk(tone: string): string {
    return `color-mix(in srgb, ${gitColor(tone)} 62%, var(--text-primary))`;
}

/** A translucent wash of a status colour, for the marks beside a name. */
function gitTint(tone: string, percent: number): string {
    return `color-mix(in srgb, ${gitColor(tone)} ${percent}%, transparent)`;
}

/** One status mark for a row or a tile; each changed side gets its own colour and box. */
function GitStatusMark({code, title, mark = false}: {code: string; title: string; mark?: boolean}) {
    const Badge = mark ? GitMark : GitBadge;

    return (
        <Marks $mark={mark} title={title}>
            {gitSides(code).map((side) => (
                <Badge $tone={gitToneOf(side.letter, code)} key={side.index ? "index" : "worktree"}>
                    {side.letter}
                </Badge>
            ))}
        </Marks>
    );
}

/** The boxes of one status, kept apart so a combined state never reads as one word. */
const Marks = styled.span<{ $mark?: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;

    ${({$mark}) => $mark && `
        position: absolute;
        top: 5px;
        right: 5px;
        pointer-events: none;
    `}
`;

/** One side of a git status: a single letter in its own box. */
const GitBadge = styled.span<{ $tone: string }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone}) => gitTint($tone, 40)};
    border-radius: 4px;
    background: ${({$tone}) => gitTint($tone, 12)};
    color: ${({$tone}) => gitInk($tone)};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 700;
    line-height: 1;
`;

/** The same side on a tile's picture, where the caption has no room for a pill. */
const GitMark = styled.span<{ $tone: string }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0 0 1px;
    border: 1px solid ${({$tone}) => gitTint($tone, 45)};
    border-radius: 4px;
    background: ${({$tone}) => gitTint($tone, 22)};
    backdrop-filter: blur(6px);
    color: ${({$tone}) => gitInk($tone)};
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
`;

/** A row the user cut, in the same pill the archive and repository hints use, a touch quieter. */
const CutBadge = styled(Pill)`
    opacity: 0.85;
`;

/** The inline rename editor; it sits exactly where the name was. */
const RenameBox = styled.input`
    flex: 1;
    min-width: 0;
    padding: 2px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: 4px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    /* The row around it refuses selection, and an editor the user cannot select in is broken; the
       field asks for its text back so a name can still be picked apart while it is being edited. */
    user-select: text;
    /* The border and the padding make the box six pixels taller than the line it edits. Pulling
       them back out of the flow keeps the text on the very line the name was on, instead of the
       grid sizing its row by the taller box and pushing the whole line down. */
    margin-block: -3px;
    outline: none;
`;

/** A symlink's destination, shown as a chip so it never reads as part of the name. */
const LinkBadge = styled.span<{ $block?: boolean; $broken?: boolean }>`
    display: inline-flex;
    flex: ${({$block}) => $block ? "0 0 auto" : "0 1 auto"};
    align-items: center;
    gap: 4px;
    overflow: hidden;
    min-width: 0;
    max-width: 100%;
    width: ${({$block}) => $block ? "100%" : "auto"};
    padding: 1px 7px;
    border: 1px solid ${({$broken}) => $broken ? "rgba(248, 113, 113, 0.45)" : "rgba(var(--accent-rgb), 0.35)"};
    border-radius: 999px;
    background: ${({$broken}) => $broken ? "rgba(248, 113, 113, 0.12)" : "rgba(var(--accent-rgb), 0.12)"};
    color: ${({$broken}) => $broken ? "#f87171" : "var(--accent-primary)"};
    font-family: var(--font-mono);
    font-size: ${({$block}) => $block ? "9px" : "10px"};
    white-space: nowrap;

    svg {
        flex-shrink: 0;
        opacity: 0.85;
    }

    span {
        overflow: hidden;
        min-width: 0;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;

const Cell = styled.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`;

/** The tags cell is a button so clicking it opens the picker; chips wrap horizontally. */
const TagsButton = styled.button`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 3px;
    width: 100%;
    max-height: 100%;
    overflow: hidden;
    padding: 2px 4px;
    border: 1px dashed transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    text-align: left;
    cursor: pointer;
    transition: border-color 120ms ease, background 120ms ease;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
    }
`;

const TagChip = styled.span<{ $color: string; $ink: string }>`
    max-width: 100%;
    padding: 2px 8px;
    overflow: hidden;
    border-radius: 999px;
    background: ${({$color}) => $color};
    color: ${({$ink}) => $ink};
    font-family: var(--font-sans);
    font-size: 11px;
    line-height: 1.5;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const TagEmpty = styled.span`
    color: var(--text-muted);
    font-size: 11px;
`;

const Broken = styled.span`
    color: #fca5a5;
`;

const Mark = styled.mark`
    border-radius: 2px;
    background: rgba(var(--accent-rgb), 0.5);
    color: var(--text-primary);
`;

const EmptyCell = styled.div`
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    padding: 48px 24px;
`;

const Center = styled.div`
    display: grid;
    place-items: center;
    flex: 1;
    padding: 48px 24px;
`;

const Muted = styled.p`
    font-size: 13px;
    color: var(--text-muted);
`;

/**
 * Centres the error card in the pane. The min-height fills the scroll body's content box when the
 * error is shown in place of the rows, and flex:1 fills the pane when no listing exists yet.
 */
const ErrorStage = styled.div`
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    min-height: 100%;
    padding: 24px;
`;

const ErrorCard = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    ${elevatedPanel}
    width: fit-content;
    max-width: min(560px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 18px 22px 20px;
    border-color: rgba(248, 113, 113, 0.28);
    text-align: center;
    cursor: text;
    user-select: text;
`;

const ErrorTitle = styled.p`
    margin: 0;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    color: #fca5a5;
`;

const ErrorMessage = styled.p`
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-primary);
    overflow-wrap: anywhere;
    word-break: break-word;
`;

const ErrorDetail = styled.p`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--text-muted);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: break-word;
`;

