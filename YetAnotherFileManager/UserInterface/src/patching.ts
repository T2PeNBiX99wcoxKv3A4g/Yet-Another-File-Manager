import type {EntryStat, FileEntry} from "./api/files";
import {normalizePath} from "./utils/format";

/**
 * The rows with the numbers the host just read, in the order they already have. Null when one of
 * them is not a row of this list — a new name, a rename, a delete — because then only a folder read
 * knows what the list looks like.
 */
export function patchEntries(rows: FileEntry[], stats: EntryStat[]): FileEntry[] | null {
    const byPath = new Map(stats.map((stat) => [normalizePath(stat.path), stat]));

    if (!stats.every((stat) => rows.some((row) => normalizePath(row.fullPath) === normalizePath(stat.path))))
        return null;

    return rows.map((row) => {
        const stat = byPath.get(normalizePath(row.fullPath));

        if (!stat)
            return row;

        // A folder's own size is measured in the background, so only its times and marks come from
        // the stat.
        const size = stat.isDirectory ? row.size : stat.size;

        if (size === row.size && row.modified === stat.modified && row.created === stat.created
            && row.isHidden === stat.isHidden && row.isSystem === stat.isSystem)
            return row;

        return {
            ...row,
            size,
            modified: stat.modified,
            created: stat.created,
            isHidden: stat.isHidden,
            isSystem: stat.isSystem,
        };
    });
}
