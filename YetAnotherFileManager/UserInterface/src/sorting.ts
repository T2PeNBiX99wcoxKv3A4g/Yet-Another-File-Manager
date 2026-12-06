import type {FileEntry, ResolvedView} from "./api/files";

/** The extension a "type" sort orders by, worked out the way the host does it. */
export function extensionOf(entry: FileEntry): string {
    const dot = entry.name.lastIndexOf(".");

    return dot < 0 ? "" : entry.name.slice(dot);
}

/** Case-folded code-unit order, which is the order the host sorts names and extensions in. */
export function compareNames(left: string, right: string): number {
    const first = left.toLowerCase();
    const second = right.toLowerCase();

    return first < second ? -1 : first > second ? 1 : 0;
}

/**
 * The order the host puts a folder's rows in: folders first in both directions, then the column, then
 * the name. Mirroring it is what lets a row whose size or time moved take its new place without the
 * whole folder being read again.
 */
export function compareEntries(left: FileEntry, right: FileEntry, sort: string, descending: boolean): number {
    if (left.isDirectory !== right.isDirectory)
        return left.isDirectory ? -1 : 1;

    let result = sort === "size" ? left.size - right.size
        : sort === "modified" ? left.modified - right.modified
            : sort === "created" ? left.created - right.created
                : sort === "type" ? compareNames(extensionOf(left), extensionOf(right))
                    : compareNames(left.name, right.name);

    if (result === 0 && sort !== "name")
        result = compareNames(left.name, right.name);

    return descending ? -result : result;
}

/** Where a row belongs in a list the host would have sorted: before the first row that comes after it. */
export function placeOf(entries: FileEntry[], entry: FileEntry, view: ResolvedView): number {
    let low = 0;
    let high = entries.length;

    while (low < high) {
        const middle = (low + high) >> 1;

        if (compareEntries(entries[middle], entry, view.sort, view.sortDescending) < 0)
            low = middle + 1;
        else
            high = middle;
    }

    return low;
}

/** Sorts a whole list the way the host would, for a page that arrived after a row moved. */
export function sortEntries(entries: FileEntry[], view: ResolvedView): FileEntry[] {
    return [...entries].sort((left, right) => compareEntries(left, right, view.sort, view.sortDescending));
}
