import type {LocalizationKey} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {readStoredJson, readStoredNumber, writeStoredJson, writeStoredNumber} from "../storage";
import type {RecycleEntry, ViewMode} from "../api/files";

/**
 * The columns the recycle bin can show besides the name, which is always drawn. The bin is a single
 * page, so these are its own settings rather than the window-wide ones a folder shares.
 */
export const RecycleColumns: { id: string; label: LocalizationKey }[] = [
    {id: "original", label: "original_location"},
    {id: "deleted", label: "date_deleted"},
    {id: "size", label: "size"},
    {id: "type", label: "type"},
];

const ColumnsKey = "yafm.recycle.columns";
const PreviewKey = "yafm.recycle.preview";
const ModeKey = "yafm.recycle.mode";
const GridSizeKey = "yafm.recycle.gridSize";
const IconSizeKey = "yafm.recycle.iconSize";

/** The bin draws a list, a grid, or Auto, the same choices the folder list offers. */
export type RecycleViewMode = ViewMode;

/** The columns the user last left visible, in the menu's order; anything unknown is dropped. */
export function readRecycleColumns(): string[] {
    const stored = readStoredJson<string[]>(ColumnsKey);
    const all = RecycleColumns.map((column) => column.id);

    return Array.isArray(stored) ? all.filter((id) => stored.includes(id)) : all;
}

export function writeRecycleColumns(columns: string[]) {
    writeStoredJson(ColumnsKey, columns);
}

/** The picture strip under the recycle list; off leaves the details pane as the only preview. */
export function readRecyclePreview(): boolean {
    return readStoredJson<boolean>(PreviewKey) ?? true;
}

export function writeRecyclePreview(value: boolean) {
    writeStoredJson(PreviewKey, value);
}

/** Auto, the list, or the grid: the bin's own, like its columns. */
export function readRecycleMode(): RecycleViewMode {
    const stored = readStoredJson<RecycleViewMode>(ModeKey);
    return stored === "list" || stored === "grid" || stored === "auto" ? stored : "auto";
}

export function writeRecycleMode(mode: RecycleViewMode) {
    writeStoredJson(ModeKey, mode);
}

export function readRecycleGridSize(): number {
    return readStoredNumber(GridSizeKey, 148);
}

export function writeRecycleGridSize(size: number) {
    writeStoredNumber(GridSizeKey, size);
}

/** The glyph a list row draws; a taller icon makes the rows taller, as in a folder. */
export const RecycleIconSize = 18;

export function readRecycleIconSize(): number {
    return readStoredNumber(IconSizeKey, RecycleIconSize);
}

export function writeRecycleIconSize(size: number) {
    writeStoredNumber(IconSizeKey, size);
}

/**
 * The rows an Empty removes. All accounts empties only the rows currently listed, never entries
 * an elevated scan could find on its own; the orphan view uses the purge instead.
 */
export function recycleEmptyTargets(view: "current" | "all" | "orphans",
                                     rows: readonly RecycleEntry[], allRows: readonly RecycleEntry[] = rows) {
    if (view === "orphans")
        return [];
    if (view === "all")
        return rows.filter((entry) => !entry.isOrphan);

    return allRows.filter((entry) => !entry.isOrphan && entry.removable);
}

/** The leftover rows a purge removes: only those currently listed, never unseen elevated ones. */
export function purgeOrphanTargets(rows: readonly RecycleEntry[]) {
    return rows.filter((entry) => entry.isOrphan);
}
