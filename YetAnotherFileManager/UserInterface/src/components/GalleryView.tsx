import {startTransition, useCallback, useEffect, useMemo, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {ToolbarButton, ToolbarSeparator} from "../ui/toolbar";
import {spin} from "../ui/atoms";
import {
    type DirectoryListing,
    type FileEntry,
    type GalleryEntry,
    openFile,
    type ResolvedView,
} from "../api/files";
import {fetchGalleryPage} from "../api/listing";
import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {ShortcutMap} from "../shortcuts";
import {appLocale, formatBytes, formatDate, plural} from "../utils/format";
import {MenuIcon, RefreshIcon} from "./Icons";
import {FileList} from "./FileList";
import type {ArchiveExtractMode} from "./FileMenu";
import {useSelectionMenu} from "../ui/selectionMenu";
import {type PreviewInfo} from "./PreviewPane";
import {type FindView, matchesName, NoFind} from "../find";
import type {PageFind} from "../ui/textSearch";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** How many pictures one request carries; the rest are prefetched before the bottom is reached. */
const PageSize = 300;

/** Start asking for more when the scrollbar is still this far from the end. */
const PrefetchDistance = 4000;

/** How many pages one trigger may pull; a huge burst would render too much at once. */
const PagesPerBurst = 3;

/** Empty space kept below the last tile while more pages exist; scrolling never hits a hard end. */
const MoreSpace = 600;

/** Pictures loaded in the background so the scrollbar can reach the whole wall; a bigger library
 *  keeps its pages on demand instead. */
const EagerLimit = 20_000;

interface GalleryViewProps {
    /** Open a picture with one click instead of two, following the file browser's setting. */
    openOnSingleClick?: boolean;
    /** The host platform; the Windows share sheet has no Linux equivalent. */
    platform?: string;
    /** Show the selection checkbox on each picture, following the file browser's setting. */
    showCheckboxes?: boolean;
    /** Ask before moving a picture to the recycle bin, following the file browser's setting. */
    confirmDelete?: boolean;
    /** The window's key bindings, so the gallery behaves like the file browser. */
    shortcuts?: ShortcutMap;
    /** The grid size and icon size of the file browser. */
    view: ResolvedView;
    /** The page search; matching pictures stay and are highlighted. */
    find?: PageFind | null;
    /** Reports how many loaded pictures matched, for the find bar's counter. */
    onSearchMatches?: (count: number) => void;
    /** Bumped by the find bar's select-all button. */
    selectMatchesToken?: number;
    /** The window's toolbar, where this page mounts its own actions. */
    toolbarSlot?: HTMLElement | null;
    /** The window's footer, where this page reports what it is showing. */
    onStatusChange?: (text: string) => void;
    /** The picker opens a picture as the chosen file instead of handing it to the system. */
    onPick?: (path: string) => void;
    /** Reports the checked pictures, so the picker's footer can follow the selection. */
    onSelectionChange?: (paths: string[]) => void;
    /** Adds the selected pictures to the file tray, like the file browser's menu. */
    onAddToTray?: (paths: string[]) => void;
    /** Pins the selected pictures to the overview's Favorites panel. */
    onAddFavorite?: (paths: string[]) => void;
    /** Removes the selected pictures from Favorites. */
    onRemoveFavorite?: (paths: string[]) => void;
    /** Normalized favorite paths, so the menu can pick Add or Remove. */
    favoritePaths?: string[];
    /** Extracts the archives selected in the gallery. */
    onExtractArchive?: (paths: string[], mode: ArchiveExtractMode) => void;
    onOpenAsArchive?: (path: string) => void;
    onAddToStartMenu?: (path: string, scope: "user" | "machine", pin: boolean) => void;
    /** Reports the selection to the window-level details pane. */
    onPreviewChange?: (info: PreviewInfo | null, note?: string) => void;
}

/**
 * A wall of thumbnails from the configured folders, newest first, grouped by day. Selection,
 * keyboard handling and the context menu are the file browser's own grid, not a copy of it.
 */
export function GalleryView({
                                openOnSingleClick = false,
                                showCheckboxes = true,
                                confirmDelete = false,
                                shortcuts,
                                view,
                                find,
                                selectMatchesToken,
                                onSearchMatches,
                                onPick,
                                onSelectionChange,
                                onAddToTray,
                                onAddFavorite,
                                onRemoveFavorite,
                                favoritePaths,
                                onExtractArchive,
                             onOpenAsArchive,
                             onAddToStartMenu,
                                onPreviewChange,
                                platform,
                                toolbarSlot,
                                onStatusChange,
                            }: GalleryViewProps) {
    const t = useTranslation();
    const selectionMenu = useSelectionMenu("gallery");
    const [entries, setEntries] = useState<GalleryEntry[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [selectedPaths, setSelectedPaths] = useState<string[]>([]);

    const entriesRef = useRef<GalleryEntry[]>([]);
    const totalRef = useRef(0);
    const loadingMore = useRef(false);
    const loadingRef = useRef(true);
    const generation = useRef(0);
    const sentinel = useRef<HTMLDivElement | null>(null);
    const scrollTick = useRef(0);

    const load = useCallback(async (refresh: boolean) => {
        const token = ++generation.current;

        setLoading(true);
        loadingRef.current = true;
        setError(null);

        try {
            const page = await fetchGalleryPage(0, PageSize, refresh);
            if (token !== generation.current)
                return;

            entriesRef.current = page.entries;
            totalRef.current = page.total;
            setEntries(page.entries);
            setTotal(page.total);
        } catch (cause) {
            if (token === generation.current)
                setError(cause instanceof Error ? cause.message : String(cause));
        } finally {
            if (token === generation.current) {
                loadingRef.current = false;
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        void load(false);
    }, [load]);

    // A refresh walks the disk behind the pictures already on screen; the host says when the list it
    // found is ready.
    useEffect(() => {
        if (!Native.available) return;

        // The host announces this with an empty notification, so it is read from the raw event
        // rather than the payload journal; the same shape `app.tasks.changed` uses.
        return Native.on((event) => {
            if ((event as { type?: string }).type === "app.gallery.changed")
                void load(false);
        });
    }, [load]);

    /**
     * Pulls a few pages at once. The grid calls this before the bottom is reached, so the wall keeps
     * filling while the user is still looking at pictures that are already there.
     */
    const loadMore = useCallback(async () => {
        if (loadingRef.current || loadingMore.current || entriesRef.current.length >= totalRef.current)
            return;

        const token = generation.current;
        loadingMore.current = true;

        try {
            let current = entriesRef.current;
            let currentTotal = totalRef.current;

            for (let page = 0; page < PagesPerBurst && current.length < currentTotal; page++) {
                const next = await fetchGalleryPage(current.length, PageSize, false);
                if (token !== generation.current)
                    return;

                if (next.entries.length === 0) {
                    currentTotal = current.length;
                    break;
                }

                current = [...current, ...next.entries];
                currentTotal = next.total;

                if (next.entries.length < PageSize)
                    break;
            }

            if (token !== generation.current)
                return;

            entriesRef.current = current;
            totalRef.current = currentTotal;

            // Appending is not urgent; a transition keeps the current scroll responsive.
            startTransition(() => {
                setEntries(current);
                setTotal(currentTotal);
            });
        } catch {
            // A failed page is not worth a banner; scrolling again asks once more.
        } finally {
            loadingMore.current = false;
        }
    }, []);

    /** Starts loading while the grid still has a few screens to go. */
    const onScroll = useCallback((element: HTMLDivElement) => {
        if (scrollTick.current)
            return;

        scrollTick.current = window.requestAnimationFrame(() => {
            scrollTick.current = 0;

            const remaining = element.scrollHeight - element.scrollTop - element.clientHeight;
            if (remaining < PrefetchDistance)
                void loadMore();
        });
    }, [loadMore]);

    // The observer covers the case where the whole first page fits on screen and no scroll event
    // ever happens. Its root is the grid the sentinel lives in, so it follows the real scrollbar.
    useEffect(() => {
        const target = sentinel.current;
        if (!target)
            return;

        const observer = new IntersectionObserver(
            (rows) => {
                if (rows.some((row) => row.isIntersecting))
                    void loadMore();
            },
            {root: target.parentElement, rootMargin: `${PrefetchDistance}px 0px`},
        );

        observer.observe(target);
        return () => observer.disconnect();
    }, [loadMore]);

    // Keep pulling the rest of the gallery in the background: the grid's scrollbar covers every
    // loaded picture, so a drag lands where it points only once the whole list is known. Pages are
    // appended in a transition, so the wall stays scrollable while they arrive. A library too big to
    // hold at once keeps its pages on demand.
    useEffect(() => {
        if (entries.length >= total || entries.length >= EagerLimit)
            return;

        const timer = window.setTimeout(() => void loadMore(), entries.length === 0 ? 0 : 180);
        return () => window.clearTimeout(timer);
    }, [entries.length, total, loadMore]);

    const listing = useMemo<DirectoryListing>(() => ({
        path: "",
        parent: null,
        // The gallery appends pages itself, so it owns the total.
        total: entries.length,
        signature: 0,
        entries: entries.map(asFileEntry),
        folderSizes: {},
        view: null,
        tags: {},
        tagColors: {},
        allTags: [],
        counts: {},
    }), [entries]);

    const galleryView = useMemo<ResolvedView>(() => ({
        ...view,
        mode: "grid",
        sort: "modified",
        sortDescending: true,
        columns: [],
    }), [view]);

    const open = useCallback((path: string) => {
        if (onPick) {
            onPick(path);
            return;
        }

        void openFile(path);
    }, [onPick]);

    /** Pictures arrive newest first, so one calendar day is one contiguous section. */
    const groupOf = useCallback((entry: FileEntry) => {
        const label = dayLabel(entry.modified);
        return {id: label, label};
    }, []);

    const refresh = () => {
        setBusy(true);
        void load(true).finally(() => setBusy(false));
    };

    const hasMore = entries.length < total;

    const matching = useMemo(() => {
        if (!find?.open || find.query.trim().length === 0)
            return [];

        return entries.filter((entry) => matchesName(entry.name, find) || matchesName(entry.path, find));
    }, [entries, find?.open, find?.query, find?.matchCase, find?.regex]);

    const findView = useMemo<FindView>(() => find?.open
        ? {
            query: find.query,
            matchCase: find.matchCase,
            regex: find.regex,
            mode: find.mode,
            currentPath: matching[Math.min(find.index, Math.max(0, matching.length - 1))]?.path ?? null,
        }
        : NoFind, [find?.open, find?.query, find?.matchCase, find?.regex, find?.mode, find?.index, matching]);

    useEffect(() => {
        onSearchMatches?.(matching.length);
    }, [matching.length, onSearchMatches]);

    const handleSelection = useCallback((paths: string[]) => {
        setSelectedPaths(paths);
        onSelectionChange?.(paths);
    }, [onSelectionChange]);

    const previewEntry = selectedPaths.length > 0
        ? entries.find((entry) => entry.path === selectedPaths[0]) ?? null
        : null;
    const previewExtension = previewEntry?.name.includes(".")
        ? previewEntry.name.slice(previewEntry.name.lastIndexOf(".") + 1).toUpperCase()
        : "—";
    const previewKind = previewEntry && /\.(mp4|webm|mkv|mov|m4v|avi|wmv|ogv)$/i.test(previewEntry.name)
        ? t("video_2")
        : t("picture");
    const previewLocation = previewEntry
        ? previewEntry.path.slice(0, Math.max(previewEntry.path.lastIndexOf("\\"), previewEntry.path.lastIndexOf("/")))
        : "";
    const previewInfo: PreviewInfo | null = previewEntry
        ? {
            name: previewEntry.name,
            path: previewEntry.path,
            isDirectory: false,
            size: previewEntry.size,
            modified: previewEntry.modified,
            fields: [
                {label: t("type"), value: previewKind},
                {label: t("extension"), value: previewExtension},
                {label: t("location"), value: previewLocation},
                {label: t("full_path"), value: previewEntry.path},
                {label: t("size"), value: formatBytes(previewEntry.size)},
                {label: t("modified"), value: formatDate(previewEntry.modified)},
                {label: t("created"), value: "—"},
            ],
        }
        : null;

    const previewNote = selectedPaths.length > 1
        ? plural(t, selectedPaths.length, "k_1_item_selected", "count_items_selected")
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

    const status = loading ? t("scanning") : t("shown_of_total_pictures", {
        shown: entries.length,
        total
    });

    useEffect(() => {
        onStatusChange?.(status);
    }, [status, onStatusChange]);

    return (
        <Page>
            {toolbarSlot && createPortal(
                <>
                    <ToolbarSeparator/>
                    <ToolbarButton onClick={refresh} title={t("scan_the_folders_again")} type="button">
                        <Spin $spinning={busy}><RefreshIcon size={16}/></Spin>
                    </ToolbarButton>
                    {selectionMenu.available && (
                        <ToolbarButton
                            onClick={(event) => selectionMenu.open(event.clientX, event.clientY)}
                            title={t("selection_menu")}
                            type="button"
                        >
                            <MenuIcon size={16}/>
                        </ToolbarButton>
                    )}
                </>,
                toolbarSlot,
            )}

            {error && <Message>{error}</Message>}
            {!error && !loading && total === 0 && <Message>{t("no_pictures_found")}</Message>}

            {!error && (loading || total > 0) && (
                <GalleryBody>
                    <GridPane>
                        <FileList
                        platform={platform}
                            confirmDelete={confirmDelete}
                            find={findView}
                            selectMatchesToken={selectMatchesToken}
                            listing={loading && entries.length === 0 ? null : listing}
                            loading={loading}
                            error={null}
                            view={galleryView}
                            showImages={false}
                            showDetails={false}
                            showCheckboxes={showCheckboxes}
                            openOnSingleClick={openOnSingleClick}
                            shortcuts={shortcuts}
                            onSelectionChange={handleSelection}
                            selectionMenuId="gallery"
                            onSort={() => undefined}
                            onOpen={open}
                            onOpenFile={open}
                            onRefresh={refresh}
                            onAddToTray={onAddToTray}
                            onAddFavorite={onAddFavorite}
                            onRemoveFavorite={onRemoveFavorite}
                            favoritePaths={favoritePaths}
                            onExtractArchive={onExtractArchive}
                            onOpenAsArchive={onOpenAsArchive}
                            onAddToStartMenu={onAddToStartMenu}
                            groupOf={groupOf}
                            onGridScroll={onScroll}
                            gridFooter={<Sentinel $space={hasMore ? MoreSpace : 1} ref={sentinel}/>}
                            allowBackgroundMenu={false}
                        />
                    </GridPane>
                </GalleryBody>
            )}
        </Page>
    );
}

/** The gallery's rows are ordinary files; only their paths span several folders. */
function asFileEntry(entry: GalleryEntry): FileEntry {
    return {
        name: entry.name,
        fullPath: entry.path,
        isDirectory: false,
        size: entry.size,
        modified: entry.modified,
        created: entry.modified,
        isHidden: false,
        isSystem: false,
        iconSource: null,
        linkTarget: null,
        linkValid: null,
        linkCount: 0,
    };
}

function dayLabel(unixMilliseconds: number): string {
    const date = new Date(unixMilliseconds);
    const today = new Date();
    const day = (value: Date) => new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime();
    const days = Math.round((day(today) - day(date)) / 86_400_000);

    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return date.toLocaleDateString(appLocale(), {weekday: "long"});

    return date.toLocaleDateString(appLocale(), {year: "numeric", month: "long", day: "numeric"});
}

const Page = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`;

const GalleryBody = styled.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;

const GridPane = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
`;

/** The refresh mark turns while the gallery is fetching the next page. */
const Spin = styled.span<{ $spinning: boolean }>`
    display: grid;
    place-items: center;
    animation-name: ${({$spinning}) => $spinning ? spin : "none"};
    animation-duration: 900ms;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
`;

const Sentinel = styled.div<{ $space: number }>`
    height: ${({$space}) => $space}px;
`;

const Message = styled.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;
