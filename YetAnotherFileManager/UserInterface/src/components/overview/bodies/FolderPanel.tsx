import {useEffect, useMemo, useRef, useState} from "react";
import type {MouseEvent} from "react";
import styled from "styled-components";
import {Native, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {
    type DirectoryListing,
    type FileEntry,
    listDirectory,
    openFile,
} from "../../../api/files";
import {onPing} from "../../../api/notifications";
import {configDefaults} from "../../../api/settings";
import {defaultPanelSizes} from "../../../panels/sizes";
import type {Panel} from "../../../panels/types";
import {quickPlace, useQuickAccess} from "../../../quick";
import {wantsNewTab} from "../../../shortcuts";
import {formatBytes, samePath} from "../../../utils/format";
import {typeLabel} from "../../../utils/fileType";
import {groupEntries, GridRules} from "../../../ui/grouping";
import {
    Dash,
    GridBody,
    GridCount,
    GridHeader,
    GridRule,
    GridSection,
    GridSelectAll,
    gridIconSize,
    SelectionBox,
    SelectAll,
    Tile,
    TileCaption,
    TileIcon,
    TileMedia,
    TileMeta,
    TileName,
    Tiles,
} from "../../EntryTiles";
import {CheckIcon} from "../../Icons";
import {PathIcon} from "../../PathIcon";
import {PlaceIcon} from "../../PlaceIcon";
import {sortEntries} from "../../../sorting";
import {GridSortControls, GridSortOptions} from "../../GridSortControls";
import {useOverviewPanel} from "../context";
import {Empty, Meta, Row, RowText, Rows} from "../styles";

/** A folder panel reads and draws its folder with its own view mode and sizes. */
export function FolderPanel({panel}: {panel: Panel}) {
    const {homePath, settings, panelSizes, visibilityVersion, openCardMenu, onOpen, onPick, onSelectionChange} =
        useOverviewPanel();
    const sizes = panelSizes[panel.id] ?? defaultPanelSizes();

    return (
        <FolderBody
            gridSize={sizes.gridSize}
            iconSize={sizes.iconSize}
            mode={panel.view}
            onContextMenu={openCardMenu}
            onOpen={onOpen}
            onPick={onPick}
            onSelectionChange={onSelectionChange}
            path={panel.path ?? homePath}
            showCheckboxes={settings?.showCheckboxes ?? configDefaults().showCheckboxes}
            visibilityVersion={visibilityVersion}
        />
    );
}

/**
 * A folder panel scrolls the folder it shows, so it borrows the box the file browser's grid
 * scrolls: the section spacing and the sticky select-all row are measured against that box's
 * padding. The panel keeps its own frame around that box, because a panel on the overview reads as
 * a card like every other block there; the frame is what tells the panel apart from the page.
 */
const PanelScroll = styled(GridBody)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`;

/** The check the file browser floats over a tile, in the same corner and on the same glass. */
const PanelTileCheck = styled(SelectionBox)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked}) => $checked ? "rgba(var(--accent-rgb), 0.9)" : "rgba(var(--bg-rgb), 0.6)"};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`;

/**
 * The caption a panel tile carries. The shared tile already refuses selection, but the names and
 * the type line are the panel's own text, so the caption keeps the rule where it is written: a
 * drag over a folder panel picks entries and never paints their captions.
 */
const Caption = styled(TileCaption)`
    user-select: none;
`;

/**
 * One folder rendered as a panel. Its entries are grouped into the same sections the file browser's
 * grid draws — folders, pictures, videos, everything else — in either view, so a folder reads the
 * same here as it does on its own page.
 *
 * The selection is kept here rather than in a `FileList`: the list holds its set to itself, so a
 * panel that reused it could neither group its rows nor keep a selection when the view is toggled,
 * and its select-all would only reach the rows of one section. The rules are the browser's all the
 * same — a click selects, a double click opens, Ctrl toggles and Shift takes a range — so the two
 * pages agree on what a selection means even though the state is the panel's own.
 */
function FolderBody({
                        path,
                        mode,
                        iconSize,
                        gridSize,
                        onOpen,
                        onContextMenu,
                        onPick,
                        onSelectionChange,
                        showCheckboxes,
                        visibilityVersion
                    }: {
    path: string;
    mode: "list" | "grid";
    /** The size of the glyph in a row; a taller icon makes a taller row, the way a folder's list does. */
    iconSize: number;
    /** The height of a grid tile; its icon scales with it, the way the file browser's grid does. */
    gridSize: number;
    onOpen: (path: string, newTab?: boolean) => void;
    onContextMenu?: (event: MouseEvent<HTMLElement>, path: string, isDirectory: boolean) => void;
    onPick?: (path: string) => void;
    onSelectionChange?: (paths: string[]) => void;
    showCheckboxes: boolean;
    visibilityVersion: number;
}) {
    const t = useTranslation();
    const [listing, setListing] = useState<DirectoryListing | null>(null);
    const [selected, setSelected] = useState<Set<string>>(() => new Set());
    const [sort, setSort] = useState("name");
    const [descending, setDescending] = useState(false);
    const anchor = useRef<string | null>(null);
    const quick = useQuickAccess();

    useEffect(() => {
        if (!path) return;

        // Sizes are measured once, when the overview is entered; refreshing never re-measures.
        setListing(null);
        listDirectory(path).then(setListing, () => setListing(null));
    }, [path, visibilityVersion]);

    // The folder is one of the ones the overview watches, so it keeps itself current. A change makes
    // the last answer old news, so this read asks the disk rather than reusing it.
    useEffect(() => {
        if (!Native.available) return;

        return onPing<{ path?: string }>("fs.changed", (data) => {
            if (typeof data?.path !== "string") return;
            if (!samePath(data.path, path)) return;

            void listDirectory(path, false, false, 0, undefined, undefined, true)
                .then(setListing, () => undefined);
        });
    }, [path]);

    // A selection belongs to the folder it was made in; another folder starts with nothing picked.
    useEffect(() => setSelected(new Set()), [path]);

    // The grid looks its sections up in the same engine the file browser groups with, so the two
    // pages cannot disagree about which section an entry belongs to. The panel's own sort runs
    // before grouping so every section follows the choice while keeping folders first.
    const groups = useMemo(
        () => listing
            ? groupEntries(sortEntries(listing.entries, {
                mode,
                iconSize,
                gridSize,
                sort,
                sortDescending: descending,
                columns: [],
            }), GridRules, (entry) => entry)
            : [],
        [listing, mode, iconSize, gridSize, sort, descending],
    );

    /** Every entry in the order the panel draws it, so a Shift range follows what is on screen. */
    const visualPaths = useMemo(
        () => groups.flatMap((group) => group.items.map((entry) => entry.fullPath)),
        [groups],
    );

    // The panel reports what is checked, the way the rest of its state reaches the page around it.
    useEffect(() => onSelectionChange?.([...selected]), [selected, onSelectionChange]);

    if (!listing)
        return <Empty>{t("reading")}</Empty>;

    const allSelected = visualPaths.length > 0 && selected.size >= visualPaths.length;
    const someSelected = selected.size > 0 && !allSelected;
    const rowHeight = Math.max(34, iconSize + 14);

    /** Explorer's plain, Ctrl and Shift rules, applied to one click the way the file browser does. */
    const select = (event: MouseEvent<HTMLElement>, entryPath: string) => {
        const additive = event.ctrlKey || event.metaKey;

        setSelected((current) => {
            if (event.shiftKey && anchor.current !== null) {
                const from = visualPaths.indexOf(anchor.current);
                const to = visualPaths.indexOf(entryPath);

                if (from >= 0 && to >= 0) {
                    const next = additive ? new Set(current) : new Set<string>();

                    for (let index = Math.min(from, to); index <= Math.max(from, to); index++)
                        next.add(visualPaths[index]);

                    return next;
                }
            }

            if (additive) {
                const next = new Set(current);

                if (!next.delete(entryPath)) next.add(entryPath);

                anchor.current = entryPath;
                return next;
            }

            anchor.current = entryPath;
            return new Set([entryPath]);
        });
    };

    /** The checkbox toggles one entry without disturbing the rest of the selection. */
    const toggle = (entryPath: string) => {
        anchor.current = entryPath;
        setSelected((current) => {
            const next = new Set(current);

            if (!next.delete(entryPath)) next.add(entryPath);

            return next;
        });
    };

    const togglePaths = (paths: string[], take: boolean) => {
        setSelected((current) => {
            const next = new Set(current);

            for (const item of paths) {
                if (take) next.add(item);
                else next.delete(item);
            }

            return next;
        });
    };

    const toggleAll = () => {
        if (allSelected) {
            setSelected(new Set());
            return;
        }

        anchor.current = visualPaths[0] ?? null;
        setSelected(new Set(visualPaths));
    };

    /** A folder opens though, a file goes to its application; a picker chooses the file instead. */
    const openEntry = (event: MouseEvent<HTMLElement>, entry: FileEntry) => {
        if (entry.isDirectory) onOpen(entry.fullPath, wantsNewTab(event));
        else if (onPick) onPick(entry.fullPath);
        else void openFile(entry.fullPath);
    };

    /** What the tile and the row say under the name, in the words the file browser uses. */
    const metaOf = (entry: FileEntry) => {
        const type = typeLabel(entry.name, entry.isDirectory, null, t);

        if (!entry.isDirectory)
            return t("type_size", {type, size: formatBytes(entry.size)});

        const count: number | undefined = listing.counts[entry.name];

        return count === undefined ? type : t("type_count_items", {type, count});
    };

    const tile = (entry: FileEntry) => {
        const place = quickPlace(quick, entry.fullPath);
        const checked = selected.has(entry.fullPath);

        return (
            <Tile
                $busy={false}
                $current={false}
                $dim={false}
                $image={false}
                $selected={checked}
                data-directory={entry.isDirectory ? "true" : undefined}
                data-path={entry.fullPath}
                key={entry.fullPath}
                onClick={(event) => select(event, entry.fullPath)}
                onContextMenu={(event) => onContextMenu?.(event, entry.fullPath, entry.isDirectory)}
                onDoubleClick={(event) => openEntry(event, entry)}
                title={entry.name}
            >
                {showCheckboxes && (
                    <PanelTileCheck
                        $checked={checked}
                        onClick={(event) => {
                            event.stopPropagation();
                            toggle(entry.fullPath);
                        }}
                        onDoubleClick={(event) => event.stopPropagation()}
                        title={checked ? t("deselect") : t("select")}
                        type="button"
                    >
                        {checked && <CheckIcon size={10}/>}
                    </PanelTileCheck>
                )}
                <TileMedia>
                    <TileIcon>
                        {place && quick.useIcons
                            ? <PlaceIcon place={place} size={gridIconSize(gridSize)}/>
                            : <PathIcon isDirectory={entry.isDirectory} name={entry.name}
                                        path={entry.fullPath} size={gridIconSize(gridSize)}/>}
                    </TileIcon>
                </TileMedia>
                <Caption>
                    <TileName>{place?.name || entry.name}</TileName>
                    <TileMeta>{metaOf(entry)}</TileMeta>
                </Caption>
            </Tile>
        );
    };

    const row = (entry: FileEntry) => {
        const place = quickPlace(quick, entry.fullPath);
        const checked = selected.has(entry.fullPath);

        return (
            <Row
                as="div"
                $height={rowHeight}
                $selected={checked}
                data-path={entry.fullPath}
                key={entry.fullPath}
                onClick={(event) => select(event, entry.fullPath)}
                onContextMenu={(event) => onContextMenu?.(event, entry.fullPath, entry.isDirectory)}
                onDoubleClick={(event) => openEntry(event, entry)}
                title={entry.name}
            >
                {showCheckboxes && (
                    <SelectionBox
                        $checked={checked}
                        onClick={(event) => {
                            event.stopPropagation();
                            toggle(entry.fullPath);
                        }}
                        onDoubleClick={(event) => event.stopPropagation()}
                        title={checked ? t("deselect") : t("select")}
                        type="button"
                    >
                        {checked && <CheckIcon size={10}/>}
                    </SelectionBox>
                )}
                {place && quick.useIcons
                    ? <PlaceIcon place={place} size={iconSize}/>
                    : <PathIcon isDirectory={entry.isDirectory} name={entry.name}
                                path={entry.fullPath} size={iconSize}/>}
                <RowText>
                    <strong>{place?.name || entry.name}</strong>
                    <Meta>{metaOf(entry)}</Meta>
                </RowText>
            </Row>
        );
    };

    return (
        <PanelScroll
            onClick={(event) => {
                // A click on the folder's own surface takes the selection, as it does in the browser.
                if (!(event.target instanceof Element) || !event.target.closest("[data-path]"))
                    setSelected(new Set());
            }}
        >
            {listing.entries.length === 0
                ? <Empty>{t("this_folder_is_empty")}</Empty>
                : (
                    <>
                        <GridSelectAll>
                            {showCheckboxes && (
                                <>
                                    <SelectAll
                                        $checked={allSelected}
                                        $partial={someSelected}
                                        aria-label={allSelected ? t("select_none") : t("select_all")}
                                        onClick={(event) => {
                                            // The scroll box clears the selection on a click that misses
                                            // an entry; without this the select-all click is undone at once.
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
                            <GridSortControls
                                descending={descending}
                                onChange={setSort}
                                onToggle={() => setDescending((value) => !value)}
                                options={GridSortOptions}
                                sort={sort}
                            />
                        </GridSelectAll>

                        {groups.map((group) => {
                            const paths = group.items.map((entry) => entry.fullPath);
                            const chosen = paths.filter((item) => selected.has(item)).length;
                            const every = paths.length > 0 && chosen === paths.length;

                            return (
                                <GridSection key={group.id}>
                                    <GridHeader>
                                        {showCheckboxes && (
                                            <SelectAll
                                                $checked={every}
                                                $partial={chosen > 0 && !every}
                                                aria-label={every ? t("select_none") : t("select_all")}
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    togglePaths(paths, !every);
                                                }}
                                                title={every ? t("select_none") : t("select_all")}
                                                type="button"
                                            >
                                                {every ? <CheckIcon size={10}/> : chosen > 0 ? <Dash/> : null}
                                            </SelectAll>
                                        )}
                                        {t(group.label)}
                                        <GridCount>{group.items.length}</GridCount>
                                        <GridRule/>
                                    </GridHeader>

                                    {mode === "grid"
                                        ? <Tiles $size={gridSize}>{group.items.map(tile)}</Tiles>
                                        : <Rows>{group.items.map(row)}</Rows>}
                                </GridSection>
                            );
                        })}
                    </>
                )}
        </PanelScroll>
    );
}
