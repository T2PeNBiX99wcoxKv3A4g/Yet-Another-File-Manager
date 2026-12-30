import {type MouseEvent as ReactMouseEvent, type RefObject, useCallback, useEffect, useMemo, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {
    deleteRecycleEntries,
    emptyRecycleBin,
    listRecycle,
    listRecycleAsAdmin,
    purgeRecycleOrphans,
    type RecycleEntry,
    type RecycleProgress,
    type RecycleViewMode,
    type ViewMode,
    recycleWatching,
    restoreRecycleEntries,
    showRecycleProperties,
} from "../api/files";
import {useIcon, useThumbnail} from "../api/icons";
import {showProperties} from "../api/operations";
import {showMessage} from "../api/dialogs";
import {canPreview} from "../preview";
import {
    Dash,
    GridBody,
    GridCount,
    gridIconSize,
    GridHeader,
    GridRule,
    GridSection,
    GridSelectAll,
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
    TileName,
    Tiles,
} from "./EntryTiles";
import {setSelectionMenu, useSelectionMenu} from "../ui/selectionMenu";
import {MetaTag, Pill, Spinner} from "../ui/atoms";
import {onPing} from "../api/notifications";
import {matchesName} from "../find";
import {type PageFind, useTextSearch} from "../ui/textSearch";
import {formatBytes, formatDate, errorText, plural, samePath} from "../utils/format";
import {copyText} from "../utils/clipboard";
import {type EntryGroup, groupEntries, GridRules, PreviewKindRules} from "../ui/grouping";
import {resolveViewLayout} from "../ui/viewMode";
import {purgeOrphanTargets, recycleEmptyTargets} from "../ui/recycleView";
import {GridSortControls, type GridSortOption} from "./GridSortControls";
import {useImageStrip, useStripPresence} from "../ui/imageStrip";
import {readStoredJson, writeStoredJson} from "../storage";
import {
    CheckIcon,
    CopyIcon,
    EyeIcon,
    FileIcon,
    FolderIcon,
    GearIcon,
    LockIcon,
    MenuIcon,
    TrashIcon,
    TrashXIcon,
} from "./Icons";
import {ToolbarButton, ToolbarSeparator} from "../ui/toolbar";
import RestoreSvg from "./icons/restore.svg?react";
import {SelectMenu} from "./SelectMenu";
import {ConfirmDialog} from "./ConfirmDialog";
import {ContextMenu, type ContextMenuItem} from "./ContextMenu";
import {type PreviewInfo} from "./PreviewPane";
import {type LocalizationKey, Native, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

type SortColumn = "name" | "original" | "deleted" | "size" | "type";

/** The columns the recycle bin can sort by, shown above the grid where no headers exist. */
const RecycleSortOptions: GridSortOption[] = [
    {id: "name", label: "name"},
    {id: "original", label: "original_location"},
    {id: "deleted", label: "date_deleted"},
    {id: "size", label: "size"},
    {id: "type", label: "type"},
];

type ListItem =
    | {kind: "header"; group: EntryGroup<RecycleEntry>}
    | {kind: "row"; entry: RecycleEntry};

/** Every row is this tall, so the windowed list can place the slice without measuring it. */
const RowHeight = 38;

/** Every category heading in a grouped list is this tall, for the same reason. */
const GroupHeaderHeight = 32;

/** Shared collators, so a comparison never allocates an options object again. */
const NameCollator = new Intl.Collator(undefined, {numeric: true, sensitivity: "base"});
const BaseCollator = new Intl.Collator(undefined, {sensitivity: "base"});

interface RecycleViewProps {
    /** Navigates to the folder that held the selected entry, when it still exists. */
    onOpenLocation: (path: string) => void;
    /** The columns drawn beside the name; the bin's own, kept by the window. */
    columns: string[];
    /** Auto, list or grid, and how tall a grid tile is; the folder list's own values, kept apart. */
    mode: ViewMode;
    gridSize: number;
    /** The glyph a list row draws; the rows grow with it, the way a folder's do. */
    iconSize: number;
    /** Draws the picture strip under the list. */
    showPreview: boolean;
    /** Shows preview thumbnails in list rows. */
    listPreviews?: boolean;
    /** The strip's height, and where a drag of the divider above it is remembered. */
    imageStripHeight: number;
    onImageStripHeight: (height: number) => void;
    /** The page search; matching rows stay and are highlighted. */
    find?: PageFind | null;
    /** Reports how many rows matched, for the find bar's counter. */
    onSearchMatches?: (count: number) => void;
    /** Bumped by the find bar's select-all button. */
    selectMatchesToken?: number;
    /** Called when a double click should reveal the details pane. */
    onShowDetails?: () => void;
    /** Reports the selection to the window-level details pane. */
    onPreviewChange?: (info: PreviewInfo | null, note?: string) => void;
    /** The host platform; the elevated all-profiles view only exists on Windows. */
    platform?: string;
    /** The window's toolbar, where this page mounts its own actions. */
    toolbarSlot?: HTMLElement | null;
    /** The window's footer, where this page reports what it holds. */
    onStatusChange?: (text: string) => void;
    /** Whether hidden entries are shown; follows the app's Show hidden files switch. */
    showHidden?: boolean;
    /** Whether dot-names count as hidden here (Linux, or the Windows setting). */
    dotfilesHidden?: boolean;
    /** Whether the list groups rows under category headings. */
    showListCategories?: boolean;
    /** Whether the grid groups tiles under category headings. */
    showGridCategories?: boolean;
}

/**
 * The recycle bin, in the same shape as the file browser: sortable columns, multi-selection, a
 * details strip and a context menu. Windows keeps the records under `$Recycle.Bin`; this view only
 * presents what the host read and asks it for restore/delete.
 */
export function RecycleView({
                                onOpenLocation,
                                find,
                                columns,
                                mode,
                                gridSize,
                                iconSize,
                                showPreview,
                                listPreviews = true,
                                imageStripHeight,
                                onImageStripHeight,
                                onSearchMatches,
                                selectMatchesToken,
                                onShowDetails,
                                onPreviewChange,
                                platform,
                                toolbarSlot,
                                onStatusChange,
                                showHidden = false,
                                dotfilesHidden = false,
                                showListCategories = false,
                                showGridCategories = true,
                            }: RecycleViewProps) {
    const t = useTranslation();
    const selectionMenu = useSelectionMenu("recycle");
    const isWindows = platform === "windows";
    const [entries, setEntries] = useState<RecycleEntry[]>([]);
    const [adminEntries, setAdminEntries] = useState<RecycleEntry[]>([]);
    const [adminLoaded, setAdminLoaded] = useState(false);
    const [adminNotice, setAdminNotice] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [view, setView] = useState<RecycleViewMode>("current");
    const [deletingIds, setDeletingIds] = useState<Set<string>>(() => new Set());
    const [progress, setProgress] = useState<RecycleProgress | null>(null);
    const [operation, setOperation] = useState<"empty" | "delete" | "purge" | null>(null);
    const activeOperation = useRef<"empty" | "delete" | "purge" | null>(null);
    const [selected, setSelected] = useState<Set<string>>(() => new Set());
    const [anchor, setAnchor] = useState<string | null>(null);
    const [sort, setSort] = useState<{ column: SortColumn; descending: boolean }>(() => {
        const saved = readStoredJson<{ column?: SortColumn; descending?: boolean }>("yafm.recycle.sort");

        if (saved?.column)
            return {column: saved.column, descending: saved.descending === true};

        return {column: "name", descending: false};
    });
    const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
    const [confirm, setConfirm] = useState<"delete" | "empty" | "purge" | null>(null);
    const [scrollTop, setScrollTop] = useState(0);
    const [viewHeight, setViewHeight] = useState(600);
    const viewRef = useRef(view);
    viewRef.current = view;
    const loadToken = useRef(0);
    const strip = useImageStrip(imageStripHeight, onImageStripHeight);
    const root = useRef<HTMLDivElement | null>(null);
    const bodyRef = useRef<HTMLDivElement | null>(null);

    /** The grid of the header and of every row: the name stays, the rest follows the menu. */
    const template = useMemo(() => [
        "24px",
        "minmax(0, 1.2fr)",
        ...(columns.includes("original") ? ["minmax(0, 1.6fr)"] : []),
        ...(columns.includes("deleted") ? ["150px"] : []),
        ...(columns.includes("size") ? ["90px"] : []),
        ...(columns.includes("type") ? ["80px"] : []),
        "58px",
    ].join(" "), [columns]);

    const reload = useCallback(async () => {
        const targetView = view;
        const token = ++loadToken.current;
        setLoading(true);
        setError(null);

        try {
            const next = await listRecycle(targetView);
            if (token === loadToken.current && viewRef.current === targetView)
                setEntries(next);
        } catch (cause) {
            if (token === loadToken.current && viewRef.current === targetView)
                setError(errorText(cause));
        } finally {
            if (token === loadToken.current && viewRef.current === targetView)
                setLoading(false);
        }
    }, [view]);

    /** Recycle bin changes come from the shell, not a watched folder, so poll quietly while open. */
    const refreshQuietly = useCallback(async () => {
        const targetView = view;

        try {
            const next = await listRecycle(targetView);
            if (viewRef.current === targetView)
                setEntries(next);
        } catch {
            // Keep the entries already on screen; the next poll tries again.
        }
    }, [view]);

    useEffect(() => {
        void reload();
    }, [reload]);

    // The shell changes the bin outside the app; the host watches it and pings this page.
    useEffect(() => {
        if (!Native.available) return;

        const off = Native.on((event) => {
            if ((event as { type?: string }).type === "recycle.changed")
                void refreshQuietly();
        });
        const focus = () => void refreshQuietly();

        window.addEventListener("focus", focus);
        return () => {
            off();
            window.removeEventListener("focus", focus);
        };
    }, [refreshQuietly]);

    // The host reports which entry is being deleted and how many files of it are gone.
    useEffect(() => onPing<RecycleProgress>("fs.recycle.progress", (data) => {
        if (activeOperation.current === null)
            return;

        setProgress({
            done: data.done ?? 0,
            total: data.total ?? 0,
            id: data.id ?? null,
            name: data.name ?? null,
            filesDone: data.filesDone ?? 0,
            filesTotal: data.filesTotal ?? 0,
        });
    }), []);

    // A host that cannot watch the bin falls back to a slow quiet poll; a watched one needs none.
    useEffect(() => {
        if (!Native.available) return;

        let alive = true;
        let timer: number | undefined;

        void recycleWatching().then((watching) => {
            if (!alive || watching) return;

            timer = window.setInterval(() => {
                if (!document.hidden) void refreshQuietly();
            }, 30_000);
        }).catch(() => undefined);

        return () => {
            alive = false;

            if (timer !== undefined)
                window.clearInterval(timer);
        };
    }, [refreshQuietly]);

    useEffect(() => {
        const element = bodyRef.current;
        if (!element) return;

        const measure = () => setViewHeight(element.clientHeight);
        measure();

        const observer = new ResizeObserver(measure);
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        setSelected(new Set());
        setAdminEntries([]);
        setAdminLoaded(false);
        setAdminNotice(null);
    }, [view]);

    // A new listing invalidates ids that no longer exist.
    useEffect(() => {
        setSelected((current) => {
            const known = new Set(entries.map((entry) => entry.id));
            const next = new Set([...current].filter((id) => known.has(id)));
            return next.size === current.size ? current : next;
        });
    }, [entries]);

    const allRows = useMemo(() => {
        const known = new Set(entries.map((entry) => entry.id));
        const merged = [
            ...entries,
            ...adminEntries.filter((entry) => !known.has(entry.id)).map((entry) => ({...entry, removable: false})),
        ];
        // The key of each row is computed once instead of on every comparison.
        const keys = new Map<RecycleEntry, string | number>();

        for (const entry of merged)
            keys.set(entry, sortKey(entry, sort.column));

        return merged.sort((left, right) => {
            const order = compareKeys(keys.get(left)!, keys.get(right)!, sort.column);
            return sort.descending ? -order : order;
        });
    }, [entries, adminEntries, sort]);

    /** Hidden rows stay out of the shown list; only the current-account Empty still reaches them. */
    const rows = useMemo(() => {
        if (showHidden)
            return allRows;

        return allRows.filter((entry) =>
            !entry.isHidden && !(dotfilesHidden && entry.name.startsWith(".")));
    }, [allRows, dotfilesHidden, showHidden]);

    /** Auto picks the grid for picture-heavy entries; explicit modes pass straight through. */
    const layout = resolveViewLayout(mode, rows);

    // Hiding a row also drops it from the selection, so actions never touch something unseen.
    useEffect(() => {
        setSelected((current) => {
            const known = new Set(rows.map((entry) => entry.id));
            const next = new Set([...current].filter((id) => known.has(id)));
            return next.size === current.size ? current : next;
        });
    }, [rows]);

    const visibleRows = useMemo(() => {
        if (!find?.open || find.query.trim().length === 0)
            return rows;

        return rows.filter((entry) =>
            matchesName(entry.name, find) || matchesName(entry.originalPath, find));
    }, [rows, find?.open, find?.query, find?.matchCase, find?.regex]);

    // The columns and the details pane stay visible, so the empty note lives inside the row area.
    const noRows = find?.open && find.query.trim().length > 0 ? visibleRows.length === 0 : rows.length === 0;

    /** Adds every id, or takes them all away when they were all selected: one box, two directions. */
    const toggleIds = useCallback((ids: string[]) => {
        setSelected((current) => {
            const next = new Set(current);
            const all = ids.length > 0 && ids.every((id) => current.has(id));

            for (const id of ids) {
                if (all) next.delete(id);
                else next.add(id);
            }

            return next;
        });
    }, []);

    /** Whether one section's box is full, partly full, or empty. */
    const boxOf = (ids: string[]) => {
        const count = ids.reduce((total, id) => total + (selected.has(id) ? 1 : 0), 0);

        return {checked: ids.length > 0 && count === ids.length, partial: count > 0 && count < ids.length};
    };

    /** What the strip can draw: files whose stored copy is still there and whose kind has a picture. */
    const hasPreviewable = useMemo(
        () => rows.some((entry) => !entry.isDirectory && entry.hasContent && canPreview(entry.name)),
        [rows],
    );
    const stripPresence = useStripPresence(showPreview && layout === "list" && hasPreviewable);
    const previewable = useMemo(
        () => showPreview || stripPresence.mounted
            ? rows.filter((entry) => !entry.isDirectory && entry.hasContent && canPreview(entry.name))
            : [],
        [rows, showPreview, stripPresence.mounted],
    );

    /** The grid's sections, and the strip's, each drawn with the folder list's own tiles. */
    const gridGroups = useMemo(() => groupEntries(rows, GridRules, (entry) => entry), [rows]);
    const stripGroups = useMemo(
        () => groupEntries(previewable, PreviewKindRules, (entry) => entry),
        [previewable],
    );
    const previewIds = useMemo(() => previewable.map((entry) => entry.id), [previewable]);
    const previewBox = boxOf(previewIds);

    const listRef = useRef<HTMLDivElement | null>(null);

    // The shared page search highlights matches and dims or hides rows without any.
    useTextSearch(listRef, find ?? null, "[data-search-block]", onSearchMatches ?? (() => undefined),
        [rows, layout, showListCategories]);

    // A new filter must not keep rows selected that are no longer visible.
    useEffect(() => {
        setSelected(new Set());
    }, [find?.open, find?.query, find?.matchCase, find?.regex]);

    // The find bar's check button takes every row the search left visible.
    useEffect(() => {
        if (!selectMatchesToken)
            return;

        setSelected(new Set(visibleRows.map((entry) => entry.id)));
    }, [selectMatchesToken]);

    const selectedEntries = useMemo(
        () => rows.filter((entry) => selected.has(entry.id)),
        [rows, selected]
    );
    const emptyTargets = useMemo(
        () => recycleEmptyTargets(view, rows, allRows),
        [allRows, rows, view]);
    const orphanTargets = useMemo(
        () => purgeOrphanTargets(view === "orphans" ? rows : []),
        [rows, view]);
    /** Restore is hidden in the orphan view and available for normal entries in the other two. */
    const removable = selectedEntries.filter((entry) =>
        view !== "orphans" && !entry.isOrphan && entry.hasContent
        && (view === "all" || entry.removable));
    const deletable = selectedEntries.filter((entry) =>
        view === "orphans"
            ? entry.isOrphan
            : !entry.isOrphan && (view === "all" || entry.removable));

    const select = (entry: RecycleEntry, event: ReactMouseEvent) => {
        const additive = event.ctrlKey || event.metaKey;

        setSelected((current) => {
            if (event.shiftKey && anchor) {
                const from = rows.findIndex((row) => row.id === anchor);
                const to = rows.findIndex((row) => row.id === entry.id);

                if (from >= 0 && to >= 0) {
                    const next = additive ? new Set(current) : new Set<string>();
                    const start = Math.min(from, to);
                    const end = Math.max(from, to);

                    for (let index = start; index <= end; index++)
                        next.add(rows[index].id);

                    return next;
                }
            }

            if (additive) {
                const next = new Set(current);
                if (!next.delete(entry.id)) next.add(entry.id);
                return next;
            }

            return new Set([entry.id]);
        });

        setAnchor(entry.id);
    };

    const selectAll = useCallback(() => setSelected(new Set(visibleRows.map((entry) => entry.id))), [visibleRows]);
    const allSelected = visibleRows.length > 0 && visibleRows.every((entry) => selected.has(entry.id));

    const restoreEntries = useCallback(async (ids: string[]) => {
        if (ids.length === 0) return;

        setBusy(true);
        setAdminNotice(null);
        try {
            const originals = allRows
                .filter((entry) => ids.includes(entry.id))
                .map((entry) => entry.originalPath);
            const result = await restoreRecycleEntries(ids);

            // A foreign-profile restore can land somewhere other than the original folder. Say
            // exactly where it went instead of leaving the item apparently missing.
            const moved = (result.restoredTo ?? [])
                .filter((path) => !originals.some((original) => samePath(original, path)));
            if (moved.length > 0)
                setAdminNotice(t("restored_to_a_different_location", {paths: moved.join("\n")}));

            if (!result.ok && !result.cancelled)
                await showMessage(plural(t, ids.length, "restored_done_of_1_item", "restored_done_of_total_items", {
                    done: result.done,
                    total: ids.length
                }));
            setSelected(new Set());
            if (result.ok)
                setAdminEntries((current) => current.filter((entry) => !ids.includes(entry.id)));
            else if (!result.cancelled && view !== "current")
            {
                setAdminEntries([]);
                setAdminLoaded(false);
            }
            await reload();
        } finally {
            setBusy(false);
        }
    }, [allRows, reload, t, view]);

    const restoreSelected = useCallback(async () => {
        await restoreEntries(removable.map((entry) => entry.id));
    }, [removable, restoreEntries]);

    const deleteSelected = useCallback(async () => {
        const ids = deletable.map((entry) => entry.id);
        setConfirm(null);
        if (ids.length === 0) return;

        activeOperation.current = "delete";
        setOperation("delete");
        setDeletingIds(new Set(ids));
        setProgress({done: 0, total: ids.length, id: null, name: null, filesDone: 0, filesTotal: 0});
        setBusy(true);
        try {
            const result = await deleteRecycleEntries(ids);
            if (!result.ok && !result.cancelled)
                await showMessage(plural(t, ids.length, "deleted_done_of_1_item", "deleted_done_of_total_items", {
                    done: result.done,
                    total: ids.length
                }));
            setSelected(new Set());
            if (result.ok)
                setAdminEntries((current) => current.filter((entry) => !ids.includes(entry.id)));
            else if (!result.cancelled && view !== "current")
            {
                setAdminEntries([]);
                setAdminLoaded(false);
            }
            await reload();
        } catch (cause) {
            await showMessage(errorText(cause));
        } finally {
            activeOperation.current = null;
            setDeletingIds(new Set());
            setProgress(null);
            setOperation(null);
            setBusy(false);
        }
    }, [deletable, reload, t, view]);

    const empty = async () => {
        setConfirm(null);

        const targets = emptyTargets.map((entry) => entry.id);
        if (targets.length === 0) return;

        activeOperation.current = "empty";
        setOperation("empty");
        setDeletingIds(new Set(targets));
        setProgress({done: 0, total: targets.length, id: null, name: null, filesDone: 0, filesTotal: 0});
        setBusy(true);

        try {
            if (view === "all") {
                // Only the rows currently listed are removed; the helper receives their ids
                // instead of discovering entries the window has not loaded.
                const result = await emptyRecycleBin(false, targets);
                const remaining = result.remaining ?? [];
                if (result.cancelled) {
                    setAdminNotice(t("cancelled"));
                } else if (!result.ok) {
                    const remainingIds = new Set(remaining.map((entry) => entry.id));
                    setAdminEntries((current) => current.filter((entry) => remainingIds.has(entry.id)));
                    setAdminLoaded((current) => current && adminEntries.some((entry) => remainingIds.has(entry.id)));
                    setAdminNotice(remaining.length > 0
                        ? `${t("some_items_could_not_be_deleted")}\n${remaining.map((entry) => entry.originalPath || entry.id).join("\n")}`
                        : t("some_items_could_not_be_deleted"));
                } else {
                    setAdminEntries([]);
                    setAdminLoaded(false);
                    setAdminNotice(null);
                }
            } else {
                const result = await emptyRecycleBin();
                const remaining = result.remaining ?? [];

                // What stayed behind is what the user came here to get rid of, so it is said out loud.
                if (!result.ok && result.failed)
                    await showMessage(plural(t, result.failed, "k_1_item_could_not_be_deleted",
                        "count_items_could_not_be_deleted", {count: result.failed}));

                if (remaining.length > 0) {
                    setAdminNotice(`${t("some_items_could_not_be_deleted")}\n${
                        remaining.map((entry) => entry.originalPath || entry.id).join("\n")}`);
                } else if (result.ok) {
                    setAdminNotice(null);
                }
            }

            setSelected(new Set());
            await reload();
        } catch (cause) {
            await showMessage(errorText(cause));
        } finally {
            activeOperation.current = null;
            setDeletingIds(new Set());
            setProgress(null);
            setOperation(null);
            setBusy(false);
        }
    };

    const loadAdmin = async () => {
        // The elevated all-profiles scan is a Windows helper; the button is hidden elsewhere.
        if (!isWindows || view === "current") return;
        const targetView = view;

        setBusy(true);
        setAdminNotice(null);

        try {
            const result = await listRecycleAsAdmin(targetView === "all" ? "all" : "orphans");
            if (viewRef.current !== targetView) return;

            if (result.cancelled) {
                setAdminNotice(t("elevation_was_declined_protected_items_were_not_read"));
                return;
            }

            if (result.failed) {
                setAdminNotice(t("the_elevated_helper_could_not_produce_a_report_try_again"));
                return;
            }

            setAdminEntries(result.entries);
            setAdminLoaded(true);
        } finally {
            setBusy(false);
        }
    };

    const purgeAll = async () => {
        setConfirm(null);
        if (!isWindows) return;

        // Only the leftover rows currently listed are removed; elevation handles those ids that
        // refuse the current token and never scans for profiles the window has not loaded.
        const targets = orphanTargets.map((entry) => entry.id);
        if (targets.length === 0) return;

        activeOperation.current = "purge";
        setOperation("purge");
        setDeletingIds(new Set(targets));
        setProgress({done: 0, total: targets.length, id: null, name: null, filesDone: 0, filesTotal: 0});
        setBusy(true);

        try {
            const result = await purgeRecycleOrphans(targets);
            const remaining = result.remaining ?? [];
            if (result.cancelled) {
                setAdminNotice(t("cancelled"));
            } else if (!result.ok) {
                const remainingIds = new Set(remaining.map((entry) => entry.id));
                setAdminEntries((current) => current.filter((entry) => remainingIds.has(entry.id)));
                setAdminLoaded((current) => current && adminEntries.some((entry) => remainingIds.has(entry.id)));
                setAdminNotice(remaining.length > 0
                    ? `${t("some_items_could_not_be_deleted")}\n${remaining.map((entry) => entry.originalPath || entry.id).join("\n")}`
                    : t("some_items_could_not_be_deleted"));
            } else {
                setAdminEntries([]);
                setAdminLoaded(false);
                setAdminNotice(null);
            }

            setSelected(new Set());
            await reload();
        } catch (cause) {
            setAdminNotice(errorText(cause));
        } finally {
            activeOperation.current = null;
            setDeletingIds(new Set());
            setProgress(null);
            setOperation(null);
            setBusy(false);
        }
    };

    const openOriginal = (entry: RecycleEntry) => {
        const cut = Math.max(entry.originalPath.lastIndexOf("\\"), entry.originalPath.lastIndexOf("/"));
        onOpenLocation(cut > 0 ? entry.originalPath.slice(0, cut) : entry.originalPath);
    };

    const copyPath = (entry: RecycleEntry) => {
        void copyText(entry.originalPath);
    };

    const openMenu = (event: ReactMouseEvent, entry?: RecycleEntry) => {
        event.preventDefault();

        if (entry && !selected.has(entry.id))
            setSelected(new Set([entry.id]));

        setMenu({x: event.clientX, y: event.clientY});
    };

    useEffect(() => {
        setSelectionMenu("recycle", selected.size > 0 ? (x, y) => setMenu({x, y}) : null);
        return () => setSelectionMenu("recycle", null);
    }, [selected]);

    // Keyboard handling only applies while this view is mounted. Text fields keep their keys.
    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement | null;
            if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable))
                return;

            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a") {
                event.preventDefault();
                selectAll();
            } else if (event.key === "delete") {
                event.preventDefault();
                if (deletable.length > 0) setConfirm("delete");
            } else if (event.key === "Enter" && removable.length > 0) {
                event.preventDefault();
                void restoreSelected();
            } else if (event.key === "Escape") {
                setSelected(new Set());
                setMenu(null);
            }
        };

        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [deletable.length, removable.length, restoreSelected, selectAll]);

    const menuItems: ContextMenuItem[] = [
        ...(view === "orphans" ? [] : [{
            label: t("restore"),
            icon: <RestoreSvg width={14} height={14}/>,
            disabled: removable.length === 0,
            onSelect: () => void restoreSelected(),
        }]),
        {
            label: t("delete_permanently"),
            icon: <TrashIcon size={14}/>,
            danger: true,
            disabled: deletable.length === 0,
            onSelect: () => setConfirm("delete"),
        },
        {
            label: t("properties"),
            icon: <GearIcon size={14}/>,
            // The shell sheet only exists on Windows. Elsewhere the app's own page opens the
            // stored content, so the entry stays useful instead of doing nothing.
            disabled: selectedEntries.length !== 1
                || (!isWindows && !selectedEntries[0]?.hasContent),
            separatorBefore: true,
            onSelect: () => {
                const [entry] = selectedEntries;
                if (!entry) return;

                if (isWindows) void showRecycleProperties(entry.id);
                else void showProperties([entry.contentPath]);
            },
        },
        {
            label: t("open_original_location"),
            icon: <FolderIcon size={14}/>,
            disabled: selectedEntries.length !== 1,
            onSelect: () => {
                const [entry] = selectedEntries;
                if (entry) openOriginal(entry);
            },
        },
        {
            label: t("copy_original_path"),
            icon: <CopyIcon size={14}/>,
            disabled: selectedEntries.length !== 1,
            onSelect: () => {
                const [entry] = selectedEntries;
                if (entry) copyPath(entry);
            },
        },
        {
            label: t("select_all"),
            separatorBefore: true,
            onSelect: selectAll,
        },
    ];

    const previewEntry = selectedEntries.length > 0 ? selectedEntries[0] : null;
    const previewInfo: PreviewInfo | null = previewEntry
        ? {
            name: previewEntry.name,
            path: previewEntry.contentPath || previewEntry.originalPath,
            isDirectory: previewEntry.isDirectory,
            size: previewEntry.size,
            modified: previewEntry.deleted,
            fields: [
                {label: t("type"), value: t(typeOf(previewEntry) as LocalizationKey)},
                {label: t("original_location"), value: previewEntry.originalPath || "—"},
                {label: t("date_deleted"), value: formatDate(previewEntry.deleted), time: previewEntry.deleted},
                {
                    label: t("size"),
                    value: previewEntry.isDirectory ? "—" : formatBytes(previewEntry.size),
                },
                ...(previewEntry.ownerName || previewEntry.owner
                    ? [{label: t("owner"), value: previewEntry.ownerName ?? previewEntry.owner ?? ""}]
                    : []),
                {
                    label: t("status"),
                    value: previewEntry.isOrphan
                        ? t((previewEntry.hasContent ? "record_missing" : "metadata_only") as LocalizationKey)
                        : previewEntry.hasContent ? t("restorable") : t("other_profile"),
                },
            ],
        }
        : null;

    const previewNote = selectedEntries.length > 1
        ? plural(t, selectedEntries.length, "k_1_item_selected", "count_items_selected")
        : undefined;
    const reportedPreview = useRef("");

    // The window owns the details pane; this page only says what it should show.
    useEffect(() => {
        const key = `${previewInfo?.path ?? ""}|${previewInfo?.modified ?? 0}|${previewNote ?? ""}`;
        if (reportedPreview.current === key)
            return;

        reportedPreview.current = key;
        onPreviewChange?.(previewInfo, previewNote);
    }, [previewInfo, previewNote, onPreviewChange]);

    const status = loading
        ? t("reading")
        : plural(t, rows.length, "k_1_item", "count_items")
        + (selected.size > 0 ? ` · ${t("count_selected", {count: selected.size})}` : "");

    useEffect(() => {
        onStatusChange?.(status);
    }, [status, onStatusChange]);

    /** A taller glyph makes a taller row, the same way a folder's list grows its rows. */
    const rowHeight = Math.max(RowHeight, iconSize + 20);

    // Only the rows near the viewport exist; a search needs every row in the DOM to highlight it.
    const searching = Boolean(find?.open && find.query.trim().length > 0);
    const windowed = !searching && rows.length > 80;
    const groupedList = layout === "list" && showListCategories;

    // A grouped list flattens its headings and rows into one run of fixed-height items so the
    // windowed list can still find the visible slice from the scroll offset alone.
    const listItems = useMemo<ListItem[]>(() => {
        if (!groupedList)
            return rows.map((entry) => ({kind: "row", entry}));

        const items: ListItem[] = [];

        for (const group of gridGroups) {
            items.push({kind: "header", group});

            for (const entry of group.items)
                items.push({kind: "row", entry});
        }

        return items;
    }, [groupedList, gridGroups, rows]);

    const listOffsets = useMemo(() => {
        if (!groupedList)
            return null;

        const offsets = new Array<number>(listItems.length + 1);
        offsets[0] = 0;

        for (let index = 0; index < listItems.length; index++)
            offsets[index + 1] = offsets[index]
                + (listItems[index].kind === "header" ? GroupHeaderHeight : rowHeight);

        return offsets;
    }, [groupedList, listItems, rowHeight]);

    const visibleCount = Math.max(1, Math.ceil(Math.max(viewHeight, rowHeight * 8) / rowHeight));
    let shownItems: ListItem[];
    let sliceOffset: number;
    let virtualHeight: number;

    if (groupedList && listOffsets) {
        virtualHeight = listOffsets[listItems.length];
        let start = 0;
        let end = listItems.length;

        if (windowed) {
            // First item whose lower edge is still below the scroll position.
            let low = 0;
            let high = listItems.length;

            while (low < high) {
                const middle = Math.floor((low + high) / 2);

                if (listOffsets[middle + 1] <= scrollTop) low = middle + 1;
                else high = middle;
            }

            start = Math.max(0, low - 4);
            end = start;

            while (end < listItems.length && listOffsets[end] < scrollTop + viewHeight + rowHeight * 4)
                end++;
        }

        shownItems = listItems.slice(start, end);
        sliceOffset = listOffsets[start];
    } else {
        const start = windowed
            ? Math.min(Math.max(0, Math.floor(scrollTop / rowHeight) - 4), Math.max(0, rows.length - visibleCount))
            : 0;
        const shownRows = windowed
            ? rows.slice(start, Math.min(rows.length, start + visibleCount + 8))
            : rows;

        virtualHeight = rows.length * rowHeight;
        shownItems = shownRows.map((entry) => ({kind: "row", entry}));
        sliceOffset = start * rowHeight;
    }

    const activeId = progress?.id ?? null;

    const renderRow = (entry: RecycleEntry) => {
        const deleting = deletingIds.has(entry.id);
        const active = deleting && activeId === entry.id;

        return (
            <Row
                $active={active}
                $busy={deleting}
                $checked={selected.has(entry.id)}
                $columns={template}
                $height={rowHeight}
                $orphan={entry.isOrphan}
                data-search-block="true"
                key={entry.id}
                onClick={(event) => select(entry, event)}
                onContextMenu={(event) => openMenu(event, entry)}
                onDoubleClick={() => {
                    // A double click only reveals the details pane; restoring
                    // stays on the Restore button now.
                    setSelected(new Set([entry.id]));
                    setAnchor(entry.id);
                    onShowDetails?.();
                }}
                title={[entry.originalPath || entry.contentPath, entry.owner].filter(Boolean).join(" · ")}
            >
                <SelectionBox
                    $checked={selected.has(entry.id)}
                    onClick={(event) => {
                        event.stopPropagation();
                        toggleIds([entry.id]);
                    }}
                    onDoubleClick={(event) => event.stopPropagation()}
                    title={selected.has(entry.id) ? t("deselect") : t("select")}
                    type="button"
                >
                    {selected.has(entry.id) && <CheckIcon size={10}/>}
                </SelectionBox>
                <NameCell>
                    <EntryIcon entry={entry} preview={listPreviews} size={iconSize}/>
                    <span>{entry.name}</span>
                    {deleting && <DeletingPill active={active}/>}
                    {entry.isOrphan && (
                        <MetaTag tone="amber">
                            {t((entry.hasContent ? "record_missing" : "metadata_only") as LocalizationKey)}
                        </MetaTag>
                    )}
                    {view === "all" && (entry.ownerName || entry.owner) && (
                        <MetaTag title={entry.owner ?? undefined}>{entry.ownerName ?? entry.owner}</MetaTag>
                    )}
                    {view !== "all" && entry.owner && (
                        <MetaTag title={entry.owner}>{entry.ownerName ?? t("other_profile")}</MetaTag>
                    )}
                </NameCell>
                {columns.includes("original") && <Origin>{entry.originalPath || "—"}</Origin>}
                {columns.includes("deleted") && <Deleted>{formatDate(entry.deleted)}</Deleted>}
                {columns.includes("size") && <Size>{entry.isDirectory ? "—" : formatBytes(entry.size)}</Size>}
                {columns.includes("type") && <Type>{t(typeOf(entry) as LocalizationKey)}</Type>}
                <RowActions>
                    {view !== "orphans" && !entry.isOrphan && entry.hasContent
                        && (view === "all" || entry.removable) && (
                        <RowButton
                            onClick={(event) => {
                                event.stopPropagation();
                                void restoreEntries([entry.id]);
                            }}
                            title={t("restore_to_its_original_folder")}
                            type="button"
                        >
                            <RestoreSvg/>
                        </RowButton>
                    )}
                    {(view === "orphans"
                        ? entry.isOrphan
                        : !entry.isOrphan && (view === "all" || entry.removable)) && (
                        <RowButton
                            $danger
                            onClick={(event) => {
                                event.stopPropagation();
                                setSelected(new Set([entry.id]));
                                setConfirm("delete");
                            }}
                            title={entry.isOrphan && !entry.hasContent
                                ? t("remove_the_leftover_record")
                                : t("delete_permanently")}
                            type="button"
                        >
                            <TrashIcon size={13}/>
                        </RowButton>
                    )}
                </RowActions>
            </Row>
        );
    };

    /** A category heading in the grouped list, drawn like the grid's own headings. */
    const renderGroupHeader = (group: EntryGroup<RecycleEntry>) => {
        const ids = group.items.map((entry) => entry.id);
        const box = boxOf(ids);

        return (
            <ListGroupHeader key={`group:${group.id}`}>
                <SelectAll
                    $checked={box.checked}
                    $partial={box.partial}
                    aria-label={box.checked ? t("select_none") : t("select_all")}
                    onClick={() => toggleIds(ids)}
                    title={box.checked ? t("select_none") : t("select_all")}
                    type="button"
                >
                    {box.checked ? <CheckIcon size={10}/> : box.partial ? <Dash/> : null}
                </SelectAll>
                {t(group.label)}
                <GridCount>{group.items.length}</GridCount>
                <GridRule/>
            </ListGroupHeader>
        );
    };

    /** The same entry in the grid or in the strip: one tile, drawn like the folder list's. */
    const renderTile = (entry: RecycleEntry) => {
        const deleting = deletingIds.has(entry.id);

        return (
            <RecycleTile
                active={deleting && activeId === entry.id}
                deleting={deleting}
                entry={entry}
                gridSize={gridSize}
                key={entry.id}
                onMenu={(event) => openMenu(event, entry)}
                onSelect={(event) => select(entry, event)}
                onShow={() => {
                    setSelected(new Set([entry.id]));
                    setAnchor(entry.id);
                    onShowDetails?.();
                }}
                selected={selected.has(entry.id)}
            />
        );
    };

    const fileProgress = Boolean(progress && progress.filesTotal && progress.filesTotal > 0);
    const percent = fileProgress
        ? Math.min(100, ((progress?.filesDone ?? 0) / (progress?.filesTotal ?? 1)) * 100)
        : progress && progress.total > 0 ? Math.min(100, (progress.done / progress.total) * 100) : 0;
    const indeterminate = !progress || (!fileProgress && progress.total === 0);

    return (
        <Page ref={root} onContextMenu={(event) => openMenu(event)}>
            {toolbarSlot && createPortal(
                <>
                    {selectionMenu.available && (
                        <ToolbarButton
                            onClick={(event) => selectionMenu.open(event.clientX, event.clientY)}
                            title={t("selection_menu")}
                            type="button"
                        >
                            <MenuIcon size={16}/>
                        </ToolbarButton>
                    )}

                    <ToolbarSeparator/>
                    <ViewPicker>
                        <SelectMenu
                            icon={<EyeIcon size={16}/>}
                            onChange={(value) => setView(value === "all" ? "all" : value === "orphans"
                                ? "orphans" : "current")}
                            options={[
                                {value: "current", label: t("recycle_view_current")},
                                {value: "all", label: t("recycle_view_all")},
                                {value: "orphans", label: t("recycle_view_orphans")},
                            ]}
                            tooltip={view === "current"
                                ? t("recycle_view_current")
                                : view === "all" ? t("recycle_view_all") : t("recycle_view_orphans")}
                            value={view}
                        />
                    </ViewPicker>

                    {isWindows && view !== "current" && (
                        <ToolbarButton
                            disabled={busy || adminLoaded}
                            onClick={() => void loadAdmin()}
                            title={adminLoaded
                                ? t("the_administrator_view_is_already_loaded")
                                : t("ask_for_administrator_rights_and_list_every_profile_s_leftovers")}
                            type="button"
                        >
                            <LockIcon size={16}/>
                        </ToolbarButton>
                    )}

                    {view !== "orphans" && (
                        <ToolbarButton
                            disabled={busy || removable.length === 0}
                            onClick={() => void restoreSelected()}
                            title={t("restore")}
                            type="button"
                        >
                            <RestoreSvg height={16} width={16}/>
                        </ToolbarButton>
                    )}

                    <DangerButton
                        disabled={busy || deletable.length === 0}
                        onClick={() => setConfirm("delete")}
                        title={t("delete")}
                        type="button"
                    >
                        <TrashIcon size={16}/>
                    </DangerButton>

                    {view === "orphans"
                        ? isWindows && (
                            <DangerButton
                                disabled={busy || orphanTargets.length === 0}
                                onClick={() => setConfirm("purge")}
                                title={t("delete_every_orphan")}
                                type="button"
                            >
                                <TrashXIcon size={16}/>
                            </DangerButton>
                        )
                        : (
                            <DangerButton
                                disabled={busy || emptyTargets.length === 0}
                                onClick={() => setConfirm("empty")}
                                title={t("empty")}
                                type="button"
                            >
                                <TrashXIcon size={16}/>
                            </DangerButton>
                        )}
                </>,
                toolbarSlot,
            )}

            {operation && (
                <ProgressStrip>
                    <Spinner duration={700} head="var(--accent-primary)" size={12}
                             track="rgba(var(--accent-rgb), 0.25)" width={1.5}/>
                    <ProgressBody>
                        <ProgressLabel>
                            <span>
                                {operation === "purge"
                                    ? t("purging_orphaned_recycle_bin_records")
                                    : operation === "delete"
                                        ? t("deleting_from_the_recycle_bin")
                                        : t("emptying_the_recycle_bin")}
                            </span>
                            {progress && (
                                <ProgressCount>
                                    {`${progress.done} / ${progress.total}`}
                                    {fileProgress ? ` · ${progress.filesDone ?? 0} / ${progress.filesTotal ?? 0}` : ""}
                                </ProgressCount>
                            )}
                            {progress?.name && <ProgressName>{progress.name}</ProgressName>}
                        </ProgressLabel>
                        <ProgressTrack>
                            <ProgressFill $indeterminate={indeterminate} $percent={percent}/>
                        </ProgressTrack>
                    </ProgressBody>
                </ProgressStrip>
            )}

            {adminNotice && <Notice>{adminNotice}</Notice>}
            {error && <Message>{error}</Message>}

            {!error && (
                <>
                    <SplitPane ref={listRef}>
                        {layout === "grid" ? (
                            <GridBody
                                onClick={(event) => {
                                    if (event.target === event.currentTarget)
                                        setSelected(new Set());
                                }}
                            >
                                {rows.length > 0 && (
                                    <GridSelectAll>
                                        <SelectAll
                                            $checked={allSelected}
                                            $partial={!allSelected && selected.size > 0}
                                            aria-label={allSelected ? t("select_none") : t("select_all")}
                                            onClick={(event) => {
                                                // The grid clears the selection on a click that misses a
                                                // tile; without this the select-all click is undone at once.
                                                event.stopPropagation();
                                                if (allSelected) setSelected(new Set());
                                                else selectAll();
                                            }}
                                            title={allSelected ? t("select_none") : t("select_all")}
                                            type="button"
                                        >
                                            {allSelected ? <CheckIcon size={10}/> : selected.size > 0 ? <Dash/> : null}
                                        </SelectAll>
                                        <span>{allSelected ? t("select_none") : t("select_all")}</span>
                                        <GridSortControls
                                            descending={sort.descending}
                                            onChange={(column) => toggleSort(column as SortColumn)}
                                            onToggle={() => toggleSort(sort.column)}
                                            options={RecycleSortOptions}
                                            sort={sort.column}
                                        />
                                    </GridSelectAll>
                                )}
                                {!loading && noRows && (
                                    <Message>
                                        {find?.open && find.query.trim().length > 0
                                            ? t("no_matching_items")
                                            : t("the_recycle_bin_is_empty")}
                                    </Message>
                                )}
                                {showGridCategories ? gridGroups.map((group) => {
                                    const ids = group.items.map((entry) => entry.id);
                                    const box = boxOf(ids);

                                    return (
                                        <GridSection key={group.id}>
                                            <GridHeader>
                                                <SelectAll
                                                    $checked={box.checked}
                                                    $partial={box.partial}
                                                    aria-label={box.checked ? t("select_none") : t("select_all")}
                                                    onClick={() => toggleIds(ids)}
                                                    title={box.checked ? t("select_none") : t("select_all")}
                                                    type="button"
                                                >
                                                    {box.checked ? <CheckIcon size={10}/> : box.partial ? <Dash/> : null}
                                                </SelectAll>
                                                {t(group.label)}
                                                <GridCount>{group.items.length}</GridCount>
                                                <GridRule/>
                                            </GridHeader>
                                            <Tiles $size={gridSize}>
                                                {group.items.map(renderTile)}
                                            </Tiles>
                                        </GridSection>
                                    );
                                }) : rows.length > 0 && (
                                    <Tiles $size={gridSize}>
                                        {rows.map(renderTile)}
                                    </Tiles>
                                )}
                            </GridBody>
                        ) : (
                        <Table>
                            <Head $columns={template}>
                                <SelectAll
                                    $checked={allSelected}
                                    $partial={!allSelected && selected.size > 0}
                                    onClick={() => allSelected ? setSelected(new Set()) : selectAll()}
                                    title={allSelected ? t("select_none") : t("select_all")}
                                    type="button"
                                >
                                    {allSelected ? <CheckIcon size={10}/> : selected.size > 0 && <Dash/>}
                                </SelectAll>
                                <SortButton onClick={() => toggleSort("name")} type="button">
                                    {t("name")}{mark(sort, "name")}
                                </SortButton>
                                {columns.includes("original") && (
                                    <SortButton onClick={() => toggleSort("original")} type="button">
                                        {t("original_location")}{mark(sort, "original")}
                                    </SortButton>
                                )}
                                {columns.includes("deleted") && (
                                    <SortButton onClick={() => toggleSort("deleted")} type="button">
                                        {t("date_deleted")}{mark(sort, "deleted")}
                                    </SortButton>
                                )}
                                {columns.includes("size") && (
                                    <SortButton onClick={() => toggleSort("size")} type="button">
                                        {t("size")}{mark(sort, "size")}
                                    </SortButton>
                                )}
                                {columns.includes("type") && (
                                    <SortButton onClick={() => toggleSort("type")} type="button">
                                        {t("type")}{mark(sort, "type")}
                                    </SortButton>
                                )}
                                <span/>
                            </Head>
                            <Body
                                onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
                                onClick={(event) => {
                                    if (event.target === event.currentTarget)
                                        setSelected(new Set());
                                }}
                                ref={bodyRef}
                            >
                                {!loading && noRows && (
                                    <Message>
                                        {find?.open && find.query.trim().length > 0
                                            ? t("no_matching_items")
                                            : t("the_recycle_bin_is_empty")}
                                    </Message>
                                )}
                                {windowed ? (
                                    <VirtualSpace
                                        onClick={(event) => {
                                            if (event.target === event.currentTarget)
                                                setSelected(new Set());
                                        }}
                                        style={{height: virtualHeight}}
                                    >
                                        <VirtualSlice style={{transform: `translateY(${sliceOffset}px)`}}>
                                            {shownItems.map((item) => item.kind === "header"
                                                ? renderGroupHeader(item.group)
                                                : renderRow(item.entry))}
                                        </VirtualSlice>
                                    </VirtualSpace>
                                ) : shownItems.map((item) => item.kind === "header"
                                    ? renderGroupHeader(item.group)
                                    : renderRow(item.entry))}
                            </Body>
                        </Table>
                        )}
                    </SplitPane>

                    {stripPresence.mounted && previewable.length > 0 && (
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
                                onTransitionEnd={stripPresence.onTransitionEnd}
                                style={{height: stripPresence.expanded ? strip.height : 0}}
                            >
                                <StripHead>
                                    {previewIds.length > 0 && (
                                        <SelectAll
                                            $checked={previewBox.checked}
                                            $partial={previewBox.partial}
                                            aria-label={previewBox.checked ? t("select_none") : t("select_all")}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                toggleIds(previewIds);
                                            }}
                                            title={previewBox.checked ? t("select_none") : t("select_all")}
                                            type="button"
                                        >
                                            {previewBox.checked
                                                ? <CheckIcon size={10}/>
                                                : previewBox.partial ? <Dash/> : null}
                                        </SelectAll>
                                    )}
                                    {t("preview")}
                                    <StripCount>{previewable.length}</StripCount>
                                </StripHead>
                                <GridBody>
                                    {stripGroups.map((group) => {
                                        const ids = group.items.map((entry) => entry.id);
                                        const box = boxOf(ids);

                                        return (
                                            <GridSection key={group.id}>
                                                <GridHeader>
                                                    <SelectAll
                                                        $checked={box.checked}
                                                        $partial={box.partial}
                                                        aria-label={box.checked ? t("select_none") : t("select_all")}
                                                        onClick={() => toggleIds(ids)}
                                                        title={box.checked ? t("select_none") : t("select_all")}
                                                        type="button"
                                                    >
                                                        {box.checked ? <CheckIcon size={10}/> : box.partial ? <Dash/> : null}
                                                    </SelectAll>
                                                    {t(group.label)}
                                                    <GridCount>{group.items.length}</GridCount>
                                                    <GridRule/>
                                                </GridHeader>
                                                <Tiles $size={gridSize}>
                                                    {group.items.map(renderTile)}
                                                </Tiles>
                                            </GridSection>
                                        );
                                    })}
                                </GridBody>
                            </Strip>
                        </>
                    )}
                </>
            )}

            {menu && <ContextMenu items={menuItems} onClose={() => setMenu(null)} x={menu.x} y={menu.y}/>}

            <ConfirmDialog
                confirmLabel={confirm === "empty"
                    ? t("empty_the_bin")
                    : confirm === "purge" ? t("delete_every_orphan") : t("delete")}
                danger
                message={confirm === "empty"
                    ? plural(t, emptyTargets.length, "permanently_delete_1_item_this_cannot_be_undone",
                        "permanently_delete_count_items_this_cannot_be_undone")
                    : confirm === "purge"
                        ? plural(t, orphanTargets.length, "permanently_delete_1_item_this_cannot_be_undone",
                            "permanently_delete_count_items_this_cannot_be_undone")
                        : plural(t, deletable.length, "permanently_delete_1_selected_item_this_cannot_be_undone", "permanently_delete_count_selected_items_this_cannot_be_undone")}
                onCancel={() => setConfirm(null)}
                onConfirm={() => {
                    if (confirm === "empty") void empty();
                    else if (confirm === "purge") void purgeAll();
                    else void deleteSelected();
                }}
                open={confirm !== null}
                title={confirm === "empty"
                    ? t("empty_the_recycle_bin")
                    : confirm === "purge" ? t("delete_every_orphan") : t("delete_permanently")}
            />
        </Page>
    );

    function toggleSort(column: SortColumn) {
        setSort((current) => {
            const next = current.column === column
                ? {column, descending: !current.descending}
                : {column, descending: column === "deleted"};

            writeStoredJson("yafm.recycle.sort", next);
            return next;
        });
    }
}

function sortKey(entry: RecycleEntry, column: SortColumn): string | number {
    switch (column) {
        case "name":
            return entry.name;
        case "original":
            return entry.originalPath;
        case "deleted":
            return entry.deleted;
        case "size":
            return entry.size;
        case "type":
            return typeOf(entry);
    }
}

function compareKeys(left: string | number, right: string | number, column: SortColumn): number {
    if (column === "deleted" || column === "size")
        return Number(left) - Number(right);

    return column === "type"
        ? BaseCollator.compare(String(left), String(right))
        : NameCollator.compare(String(left), String(right));
}

function mark(sort: { column: SortColumn; descending: boolean }, column: SortColumn): string {
    if (sort.column !== column) return "";
    return sort.descending ? " ↓" : " ↑";
}

function typeOf(entry: RecycleEntry): string {
    if (entry.isDirectory) return "folder";
    const dot = entry.name.lastIndexOf(".");
    return dot > 0 && dot < entry.name.length - 1 ? entry.name.slice(dot + 1).toUpperCase() : "file";
}

function EntryIcon({entry, size = 18, near = true, preview = false}: {
    entry: RecycleEntry;
    size?: number;
    near?: boolean;
    preview?: boolean;
}) {
    const icon = useIcon(near ? entry.originalPath : null, entry.isDirectory, size > 32);
    const previewable = preview && near && !entry.isDirectory && entry.hasContent && canPreview(entry.name);
    const thumbnail = useThumbnail(previewable ? entry.contentPath || entry.originalPath : null,
        Math.min(256, Math.max(48, Math.ceil(size * 2))), entry.deleted);
    const [failed, setFailed] = useState<string | null>(null);
    const image = thumbnail !== null && failed !== thumbnail ? thumbnail : null;

    return (
        <IconSlot $size={size}>
            {image
                ? <ListPreviewImage alt="" decoding="async" onError={() => setFailed(image)} src={image}/>
                : icon
                    ? <img alt="" height={size} src={icon} width={size}/>
                    : entry.isDirectory ? <FolderIcon size={size}/> : <FileIcon size={size}/>}
        </IconSlot>
    );
}

/** True once a tile came near the screen; a bin can hold thousands of pictures. */
function useNearScreen(node: RefObject<Element | null>) {
    const [near, setNear] = useState(false);

    useEffect(() => {
        const element = node.current;
        if (!element || near) return;

        if (!("IntersectionObserver" in window)) {
            setNear(true);
            return;
        }

        const observer = new IntersectionObserver((records) => {
            if (!records.some((record) => record.isIntersecting)) return;

            setNear(true);
            observer.disconnect();
        }, {rootMargin: "300px"});

        observer.observe(element);
        return () => observer.disconnect();
    }, [near]);

    return near;
}

/** The same danger pill the file list puts on a row that is being deleted. */
function DeletingPill({active}: {active: boolean}) {
    const t = useTranslation();

    return (
        <Pill gap={4} tone={active ? "accent" : "danger"} title={t("deleting_from_the_recycle_bin")}>
            <Spinner duration={700} head={active ? "var(--accent-primary)" : "#f87171"} size={7}
                     track={active ? "rgba(var(--accent-rgb), 0.3)" : "rgba(248, 113, 113, 0.3)"}
                     width={1.5}/>
            {t("deleting")}
        </Pill>
    );
}

/**
 * One entry in the bin's grid or in its strip, drawn with the folder list's own tile. The shell
 * reads the stored `$R` copy, so a deleted picture still shows what it looked like.
 */
function RecycleTile({entry, gridSize, selected, deleting, active, onSelect, onShow, onMenu}: {
    entry: RecycleEntry;
    gridSize: number;
    selected: boolean;
    deleting: boolean;
    active: boolean;
    onSelect: (event: ReactMouseEvent) => void;
    onShow: () => void;
    onMenu: (event: ReactMouseEvent) => void;
}) {
    const tile = useRef<HTMLDivElement | null>(null);
    const near = useNearScreen(tile);
    const [failed, setFailed] = useState(false);
    const source = !entry.isDirectory && entry.hasContent && near
        ? entry.contentPath || entry.originalPath
        : null;
    const preview = useThumbnail(source, 192, entry.deleted);
    const image = preview !== null && !failed;

    return (
        <Tile
            $busy={deleting && !active}
            $current={active}
            $dim={false}
            $image={image}
            $selected={selected}
            data-search-block="true"
            onClick={onSelect}
            onContextMenu={onMenu}
            onDoubleClick={onShow}
            ref={tile}
            title={entry.originalPath || entry.name}
        >
            <TileMedia>
                {image
                    ? (
                        <img
                            alt=""
                            decoding="async"
                            loading="lazy"
                            onError={() => setFailed(true)}
                            src={preview}
                        />
                    )
                    : (
                        <TileIcon>
                            <EntryIcon entry={entry} near={near} size={gridIconSize(gridSize)}/>
                        </TileIcon>
                    )}
            </TileMedia>
            <Caption>
                <TileName>{entry.name}</TileName>
                {deleting && <DeletingPill active={active}/>}
            </Caption>
        </Tile>
    );
}



const Page = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`;

/** Keeps the view dropdown beside the toolbar's plain buttons. */
const ViewPicker = styled.div`
    display: flex;
    align-items: center;
    height: 100%;
`;

/** A destructive action, tinted the way the old text buttons were. */
const DangerButton = styled(ToolbarButton)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`;

const Table = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`;

const Head = styled.div<{ $columns: string }>`
    display: grid;
    grid-template-columns: ${({$columns}) => $columns};
    gap: 14px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
`;

const SortButton = styled.button`
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
    }
`;

const Body = styled.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`;

/** Reserves the full scroll height while only the visible slice is in the DOM. */
const VirtualSpace = styled.div`
    position: relative;
`;

const VirtualSlice = styled.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`;

const Row = styled.div<{
    $orphan: boolean;
    $checked: boolean;
    $busy: boolean;
    $active: boolean;
    $columns: string;
    $height: number;
}>`
    display: grid;
    grid-template-columns: ${({$columns}) => $columns};
    gap: 14px;
    align-items: center;
    height: ${({$height}) => $height}px;
    padding: 8px 12px;
    border: 1px solid ${({$active, $checked}) => $active ? "rgba(var(--accent-rgb), 0.55)"
            : $checked ? "rgba(var(--accent-rgb), 0.38)" : "transparent"};
    border-radius: var(--radius-sm);
    background: ${({$active, $checked}) => $active ? "rgba(var(--accent-rgb), 0.14)"
            : $checked ? "rgba(var(--accent-rgb), 0.1)" : "transparent"};
    box-shadow: ${({$active}) => $active ? "inset 3px 0 0 var(--accent-primary)" : "none"};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$orphan, $busy, $active}) => $active ? 1 : $busy ? 0.55 : $orphan ? 0.72 : 1};
    cursor: default;
    user-select: none;
    box-sizing: border-box;
    transition: background 110ms ease, border-color 110ms ease, opacity 110ms ease, color 110ms ease, box-shadow 110ms ease;

    &:hover {
        border-color: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.55)" : "var(--border-color)"};
        background: ${({$active, $checked}) => $active ? "rgba(var(--accent-rgb), 0.14)"
                : $checked ? "rgba(var(--accent-rgb), 0.1)" : "var(--bg-card-hover)"};
        color: var(--text-primary);
        opacity: 1;
    }

    &:hover button {
        opacity: 1;
    }
`;

/** A category heading in the grouped list: the grid's heading, pinned to a fixed height. */
const ListGroupHeader = styled(GridHeader)`
    flex: 0 0 ${GroupHeaderHeight}px;
    height: ${GroupHeaderHeight}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`;

const Cell = styled.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const NameCell = styled(Cell)`
    display: flex;
    align-items: center;
    gap: 9px;
`;

/**
 * The name written over a bin tile. Tiles are dragged across while the user picks a run of them, so
 * the caption refuses selection on its own instead of leaning on the tile around it: the pointer
 * selects entries and never paints their names blue.
 */
const Caption = styled(TileCaption)`
    user-select: none;
`;

const ListPreviewImage = styled.img`
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--radius-sm);
`;

const IconSlot = styled.span<{ $size?: number }>`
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

const Origin = styled(Cell)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`;

const Deleted = styled(Cell)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`;

const Size = styled(Cell)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`;

const Type = styled(Cell)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`;

const RowActions = styled.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`;

const RowButton = styled.button<{ $danger?: boolean }>`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    opacity: 0;
    transition: opacity 120ms ease, background 120ms ease;

    svg {
        width: 13px;
        height: 13px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.7;
    }

    &:hover {
        background: ${({$danger}) => $danger ? "rgba(248, 113, 113, 0.2)" : "rgba(148, 163, 184, 0.2)"};
        color: ${({$danger}) => $danger ? "#fca5a5" : "var(--text-primary)"};
    }
`;

const SplitPane = styled.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;

const Notice = styled.p`
    max-height: 140px;
    margin: 0;
    padding: 8px 22px;
    overflow: auto;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
    white-space: pre-wrap;
    word-break: break-all;
    user-select: text;
`;

const ProgressStrip = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`;

const ProgressBody = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`;

const ProgressLabel = styled.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`;

const ProgressCount = styled.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`;

const ProgressName = styled.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const ProgressTrack = styled.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`;

const ProgressFill = styled.span<{ $percent: number; $indeterminate: boolean }>`
    display: block;
    width: ${({$indeterminate, $percent}) => $indeterminate ? "35%" : `${$percent}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate}) => $indeterminate ? 0.55 : 1};
    transition: width 120ms linear;
`;

const Message = styled.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;

