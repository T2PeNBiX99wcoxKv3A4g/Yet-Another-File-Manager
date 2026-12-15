import {type FindMode, type FindQuery, matchesName} from "../find";

/**
 * The compact sort/filter projection of a listing, held as parallel arrays by entry index so the
 * window and the worker use the same key rules without cloning the entire FileEntry list.
 */
export interface ListingFieldArrays {
    names: string[];
    typeNames: string[];
    directories: boolean[];
    sizes: number[];
    modifieds: number[];
    createds: number[];
    items: number[];
    links: number[];
    linkStatuses: number[];
    tags: string[];
}

/** One full snapshot: the searchable labels, plus the fields the sort columns read. */
export interface ListingSnapshotData extends ListingFieldArrays {
    labels: string[];
}

/** The snapshot on the wire; the quick search only needs labels and leaves the fields out. */
export interface ListingSnapshotPayload {
    labels: string[];
    fields?: ListingFieldArrays;
}

/** The ordered indices and the match set (one flag per snapshot entry). */
export interface ListingOrder {
    order: Uint32Array;
    matched: Uint8Array;
}

/** Everything one query needs besides the snapshot. */
export interface ListingQuerySpec {
    /** True while the find bar has a non-empty query (the list's `searching` flag). */
    searching: boolean;
    /** The deferred query flags; a non-searching caller still passes a valid query object. */
    query: FindQuery;
    mode: FindMode;
    sort: string;
    descending: boolean;
    /** True when the host already sorted the listing (modified/created route sort). */
    ordered: boolean;
    /** Only match flags are wanted, not the view order; the window's quick search uses this. */
    matchOnly?: boolean;
}

/** One collator for every listing: `localeCompare` with options allocates per comparison. */
export const NameCollator = new Intl.Collator(undefined, {numeric: true, sensitivity: "base"});

/** The single definition of the name-matching predicate for listings, fallback and worker included. */
export function matchesListingLabel(label: string, query: FindQuery): boolean {
    return matchesName(label, query);
}

/** Whether the host already put this listing in the view's order, so the window must not re-sort. */
export function isRouteSorted(ordered: boolean | undefined, sort: string): boolean {
    return Boolean(ordered) && (sort === "modified" || sort === "created");
}

/** The value one sort column reads for an entry, matching the old FileList sortValue rules. */
export function sortKeyAt(fields: ListingFieldArrays, index: number, sort: string): string | number {
    switch (sort) {
        case "type":
            return fields.typeNames[index];
        case "size":
            return fields.sizes[index];
        case "modified":
            return fields.modifieds[index];
        case "created":
            return fields.createds[index];
        case "items":
            return fields.items[index];
        case "linkCount":
            return fields.links[index];
        case "linkStatus":
            return fields.linkStatuses[index];
        case "tags":
            return fields.tags[index];
        default:
            return fields.names[index];
    }
}

/** Folders first in both directions, then the column; locale-aware unless both sides are numbers. */
export function compareSortKeys(leftDirectory: boolean, leftKey: string | number,
                               rightDirectory: boolean, rightKey: string | number,
                               descending: boolean): number {
    if (leftDirectory !== rightDirectory)
        return leftDirectory ? -1 : 1;

    const order = typeof leftKey === "number" && typeof rightKey === "number"
        ? leftKey - rightKey
        : NameCollator.compare(String(leftKey), String(rightKey));

    return descending ? -order : order;
}

/** A stable cache key for the query/sort flags so equal work can be reused on append. */
export function listingQueryKey(spec: ListingQuerySpec): string {
    return JSON.stringify([
        spec.searching,
        spec.query.query,
        spec.query.matchCase,
        spec.query.regex,
        spec.mode,
        spec.sort,
        spec.descending,
        spec.ordered,
        Boolean(spec.matchOnly),
    ]);
}

/** The field arrays without the labels, referencing the same arrays instead of copying them. */
export function listingFieldsOf(data: ListingSnapshotData): ListingFieldArrays {
    return {
        names: data.names,
        typeNames: data.typeNames,
        directories: data.directories,
        sizes: data.sizes,
        modifieds: data.modifieds,
        createds: data.createds,
        items: data.items,
        links: data.links,
        linkStatuses: data.linkStatuses,
        tags: data.tags,
    };
}

/** The full snapshot in the transfer shape the worker protocol uses. */
export function snapshotPayloadOf(data: ListingSnapshotData): ListingSnapshotPayload {
    return {labels: data.labels, fields: listingFieldsOf(data)};
}

/** An appended page cut out of the main-thread snapshot for the worker's append message. */
export function sliceListingSnapshot(data: ListingSnapshotData, from: number, to: number): ListingSnapshotPayload {
    return {
        labels: data.labels.slice(from, to),
        fields: {
            names: data.names.slice(from, to),
            typeNames: data.typeNames.slice(from, to),
            directories: data.directories.slice(from, to),
            sizes: data.sizes.slice(from, to),
            modifieds: data.modifieds.slice(from, to),
            createds: data.createds.slice(from, to),
            items: data.items.slice(from, to),
            links: data.links.slice(from, to),
            linkStatuses: data.linkStatuses.slice(from, to),
            tags: data.tags.slice(from, to),
        },
    };
}

/**
 * Filters and orders a whole snapshot. The worker calls this for a new query or sort, and the
 * synchronous path calls the very same function below the worker threshold or after a failure.
 */
export function buildListingOrder(labels: string[], fields: ListingFieldArrays | undefined,
                                  spec: ListingQuerySpec): ListingOrder {
    const length = labels.length;
    const matched = new Uint8Array(length);

    if (spec.searching) {
        for (let index = 0; index < length; index++)
            matched[index] = matchesListingLabel(labels[index], spec.query) ? 1 : 0;
    }

    if (spec.matchOnly)
        return {order: new Uint32Array(0), matched};

    if (!fields)
        throw new Error("listing sort fields are missing");

    const hide = spec.searching && spec.mode === "hide";
    const directories = fields.directories;
    const indices: number[] = [];

    if (isRouteSorted(spec.ordered, spec.sort)) {
        for (let index = 0; index < length; index++)
            if (!hide || matched[index] === 1) indices.push(index);
    } else {
        const keys: (string | number)[] = new Array(length);

        for (let index = 0; index < length; index++) {
            if (hide && matched[index] === 0) continue;

            indices.push(index);
            keys[index] = sortKeyAt(fields, index, spec.sort);
        }

        indices.sort((left, right) =>
            compareSortKeys(directories[left], keys[left], directories[right], keys[right], spec.descending));
    }

    return {order: Uint32Array.from(indices), matched};
}

/**
 * Folds a newly appended page into an existing order: the old rows stay sorted, the new page is
 * sorted on its own and merged with the old rows winning ties, which is exactly what insertSorted
 * did on the main thread (and what a stable sort of the concatenation produces).
 */
export function appendListingOrder(labels: string[], fields: ListingFieldArrays | undefined,
                                   previous: ListingOrder, from: number,
                                   spec: ListingQuerySpec): ListingOrder {
    const length = labels.length;
    const matched = new Uint8Array(length);
    const copied = Math.min(from, previous.matched.length);

    matched.set(previous.matched.subarray(0, copied));

    if (spec.searching) {
        for (let index = from; index < length; index++)
            matched[index] = matchesListingLabel(labels[index], spec.query) ? 1 : 0;
    }

    if (spec.matchOnly)
        return {order: new Uint32Array(0), matched};

    if (!fields)
        throw new Error("listing sort fields are missing");

    const hide = spec.searching && spec.mode === "hide";
    const added: number[] = [];

    for (let index = from; index < length; index++)
        if (!hide || matched[index] === 1) added.push(index);

    if (added.length === 0)
        return {order: previous.order, matched};

    if (isRouteSorted(spec.ordered, spec.sort)) {
        const order = new Uint32Array(previous.order.length + added.length);

        order.set(previous.order, 0);
        for (let index = 0; index < added.length; index++)
            order[previous.order.length + index] = added[index];

        return {order, matched};
    }

    const directories = fields.directories;
    const keys: (string | number)[] = new Array(length);

    for (let index = 0; index < previous.order.length; index++) {
        const at = previous.order[index];
        keys[at] = sortKeyAt(fields, at, spec.sort);
    }

    for (const at of added)
        keys[at] = sortKeyAt(fields, at, spec.sort);

    added.sort((left, right) =>
        compareSortKeys(directories[left], keys[left], directories[right], keys[right], spec.descending));

    const merged = new Uint32Array(previous.order.length + added.length);
    let left = 0;
    let right = 0;
    let at = 0;

    while (left < previous.order.length && right < added.length) {
        const leftIndex = previous.order[left];
        const rightIndex = added[right];

        if (compareSortKeys(directories[leftIndex], keys[leftIndex],
            directories[rightIndex], keys[rightIndex], spec.descending) <= 0) {
            merged[at++] = leftIndex;
            left++;
        } else {
            merged[at++] = rightIndex;
            right++;
        }
    }

    while (left < previous.order.length) merged[at++] = previous.order[left++];
    while (right < added.length) merged[at++] = added[right++];

    return {order: merged, matched};
}
