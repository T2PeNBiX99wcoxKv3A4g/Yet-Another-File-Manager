import {defaultViewSettings} from "../api/files";
import {readStoredJson, writeStoredJson} from "../storage";
import type {PanelSizes} from "./types";

/** Where every panel's sizes live, as one record, so a removed panel can forget its own entry. */
const PanelSizesKey = "yafm.overview.sizes";

/**
 * The tile height a panel starts with. The window's 148px is the right size for the folder that
 * owns the whole page; a block of a few columns reads better at 120px, and the panel's own slider
 * moves it from there.
 */
const PanelGridSize = 120;

/** What a panel that has never been sized draws with, derived from the window's own defaults. */
export function defaultPanelSizes(): PanelSizes {
    return {iconSize: defaultViewSettings().iconSize, gridSize: PanelGridSize};
}

/** Every panel's stored sizes, with the default filled in for anything a saved record is missing. */
export function readPanelSizes(): Record<string, PanelSizes> {
    const stored = readStoredJson<Record<string, Partial<PanelSizes>>>(PanelSizesKey);
    const fallback = defaultPanelSizes();
    const sizes: Record<string, PanelSizes> = {};

    for (const [id, value] of Object.entries(stored ?? {}))
        sizes[id] = {
            iconSize: sizeOr(value?.iconSize, fallback.iconSize),
            gridSize: sizeOr(value?.gridSize, fallback.gridSize),
        };

    return sizes;
}

export function writePanelSizes(sizes: Record<string, PanelSizes>) {
    writeStoredJson(PanelSizesKey, sizes);
}

/** A stored size, or the fallback for a value a hand-edited state file could have broken. */
function sizeOr(value: number | undefined, fallback: number): number {
    return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
