import type {LocalizationKey} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {readStoredJson, readStoredNumber, writeStoredJson, writeStoredNumber} from "../storage";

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

/** The bin draws a list or a grid, the same two the folder list offers. */
export type RecycleViewMode = "list" | "grid";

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

/** The list or the grid, and how tall a grid tile is: the bin's own, like its columns. */
export function readRecycleMode(): RecycleViewMode {
    return readStoredJson<RecycleViewMode>(ModeKey) === "grid" ? "grid" : "list";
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
