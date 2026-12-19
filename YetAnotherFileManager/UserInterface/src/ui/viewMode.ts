import {previewKindOf} from "../preview";
import type {ViewMode} from "../api/files";

/** The fraction of files that have to be pictures or videos before Auto chooses the grid. */
export const AutoGridThreshold = 0.8;

export interface ViewModeSubject {
    name: string;
    isDirectory: boolean;
}

/** Whether a file name is a picture or video the grid can show visually. */
export function isMediaPreviewName(name: string): boolean {
    const kind = previewKindOf(name);
    return kind === "image" || kind === "video";
}

/**
 * Resolves an explicit list/grid layout, or picks the grid for Auto when at least 80% of a
 * folder's files are pictures or videos. Folders do not count as media, and an empty or
 * folder-only listing falls back to the list.
 */
export function resolveViewLayout(mode: ViewMode, entries?: readonly ViewModeSubject[] | null): "list" | "grid" {
    if (mode === "grid")
        return "grid";

    if (mode === "list")
        return "list";

    if (!entries || entries.length === 0)
        return "list";

    let files = 0;
    let media = 0;

    for (const entry of entries) {
        if (entry.isDirectory)
            continue;

        files += 1;
        if (isMediaPreviewName(entry.name))
            media += 1;
    }

    return files > 0 && media / files >= AutoGridThreshold ? "grid" : "list";
}
