import type {Translate} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {DirectoryListing, FileEntry} from "../api/files";
import {type QuickAccess, quickName} from "../quick";
import {typeLabel} from "../utils/fileType";
import type {ListingSnapshotData} from "./listingKeys";

/** The name search matches for one entry, the same label the list shows for a Quick access folder. */
export function listingLabel(entry: FileEntry, quick: QuickAccess): string {
    return entry.isDirectory ? quickName(quick, entry.fullPath, entry.name) : entry.name;
}

/**
 * Builds the compact snapshot the worker sorts and filters: labels plus the precomputed sort keys,
 * so the worker never touches FileEntry objects, folder maps, tags or translations.
 */
export function buildListingSnapshot(entries: FileEntry[], listing: DirectoryListing,
                                    quick: QuickAccess, t: Translate, includeTypes: boolean): ListingSnapshotData {
    const data: ListingSnapshotData = {
        labels: [],
        names: [],
        typeNames: [],
        directories: [],
        sizes: [],
        modifieds: [],
        createds: [],
        items: [],
        links: [],
        linkStatuses: [],
        tags: [],
    };

    appendListingSnapshot(data, entries, 0, entries.length, listing, quick, t, includeTypes);
    return data;
}

/** Appends one page to an existing snapshot without touching the rows already in it. */
export function appendListingSnapshot(data: ListingSnapshotData, entries: FileEntry[], from: number, to: number,
                                      listing: DirectoryListing, quick: QuickAccess, t: Translate,
                                      includeTypes: boolean): void {
    for (let index = from; index < to; index++) {
        const entry = entries[index];
        const directory = entry.isDirectory;

        data.labels.push(directory ? quickName(quick, entry.fullPath, entry.name) : entry.name);
        data.names.push(entry.name);
        data.typeNames.push(includeTypes ? typeLabel(entry.name, directory, entry.linkTarget, t) : "");
        data.directories.push(directory);
        data.sizes.push(directory ? listing.folderSizes[entry.name] ?? 0 : entry.size);
        data.modifieds.push(entry.modified);
        data.createds.push(entry.created);
        data.items.push(directory ? listing.counts[entry.name] ?? -1 : -1);
        data.links.push(entry.linkCount > 1 ? entry.linkCount : 0);
        data.linkStatuses.push(entry.linkTarget != null
            ? (entry.linkValid ? 0 : 1)
            : (entry.linkCount > 1 ? 2 : 3));
        data.tags.push((listing.tags[entry.name] ?? []).join(", "));
    }
}

/** The labels-only snapshot the window's quick search sends; it does not need the sort fields. */
export function buildListingLabels(entries: FileEntry[], quick: QuickAccess): string[] {
    const labels = new Array<string>(entries.length);

    for (let index = 0; index < entries.length; index++)
        labels[index] = listingLabel(entries[index], quick);

    return labels;
}

/** Appends one page of labels to an existing quick-search snapshot. */
export function appendListingLabels(labels: string[], entries: FileEntry[], from: number, to: number,
                                    quick: QuickAccess): void {
    for (let index = from; index < to; index++)
        labels.push(listingLabel(entries[index], quick));
}
