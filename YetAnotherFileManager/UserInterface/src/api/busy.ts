import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {normalizePath, parentLocation} from "../utils/format";

/** One path an operation is changing, and what it is doing to it. */
export interface BusyPath {
    path: string;
    /** "delete", "recycle", "move" or "extract". */
    kind: string;
    since: number;
}

/** Normalized path to kind, so a row can look itself up. */
export type BusyPaths = Record<string, string>;

/** The paths the host is changing right now. */
export async function listBusyPaths(): Promise<BusyPaths> {
    if (!Native.available) return {};

    const data = await Native.request<{entries?: BusyPath[]}>("fs.busy");
    return toBusyPaths(data.entries ?? []);
}

/** Normalizes the host's list into the map a row looks itself up in. */
export function toBusyPaths(entries: BusyPath[]): BusyPaths {
    const busy: BusyPaths = {};

    for (const entry of entries)
        busy[normalizePath(entry.path)] = entry.kind;

    return busy;
}

/**
 * The kind that makes one path busy, or null when it is free. A folder being deleted marks
 * everything inside it too, so the answer walks up the normalised path.
 */
export function busyKindOf(busy: BusyPaths, path: string): string | null {
    let key = normalizePath(path);

    while (key.length > 0) {
        const kind = busy[key];
        if (kind) return kind;

        const parent = parentLocation(key);
        if (parent === null) return null;

        key = normalizePath(parent);
    }

    return null;
}
