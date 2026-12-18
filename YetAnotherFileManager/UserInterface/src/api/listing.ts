import type {FileEntry, GalleryEntry} from "./files";
import {dataBase} from "./icons";
import {readCborBody} from "./cbor";
import {baseName, normalizePath, pathSeparator, samePath} from "../utils/format";
import {type FolderOpenTrace, perfMarkFolderPage} from "./perf";

/**
 * One page of a folder listing, decoded from the binary block the local server sends.
 *
 * The block is columnar: every size, every timestamp and every name offset sits in its own array,
 * so the decoder wraps them in typed-array views instead of parsing an object per entry, and the
 * full path is rebuilt from the folder path the block carries once.
 */

/** "PLST" */
const Magic = 0x54534c50;
const Version = 1;
const HeaderSize = 32;

const None = 0xffff;

const DirectoryFlag = 1;
const HiddenFlag = 2;
const SystemFlag = 4;
const EncryptedFlag = 8;
const LinkValidFlag = 16;

export interface ListingPage {
    path: string;
    signature: number;
    total: number;
    entries: FileEntry[];
}

export interface ListingOptions {
    from?: number;
    count?: number;
    sort?: string;
    descending?: boolean;
    signal?: AbortSignal;
    /** Startup/folder-open timing hook; absent unless `yafmPerf=1` is enabled. */
    trace?: FolderOpenTrace;
}

interface CachedListingPage {
    etag: string;
    page: ListingPage;
    pathKey: string;
}

/** Decoded pages by their exact range, so a 304 can be answered without decoding the bytes again. */
const PageCache = new Map<string, CachedListingPage>();
const PageCacheLimit = 64;

function cachePathKey(path: string): string {
    return normalizePath(path);
}

function rememberPage(key: string, etag: string, page: ListingPage): void {
    PageCache.delete(key);
    PageCache.set(key, {etag, page, pathKey: cachePathKey(page.path)});

    while (PageCache.size > PageCacheLimit) {
        const oldest = PageCache.keys().next().value;

        if (oldest === undefined)
            break;

        PageCache.delete(oldest);
    }
}

/** Drops cached pages for a folder (and its descendants) after a listing is forgotten or changed. */
export function forgetListingPages(path: string): void {
    const target = cachePathKey(path);

    if (!target) {
        PageCache.clear();
        return;
    }

    const separator = target.startsWith("/") ? "/" : "\\";
    const prefix = target.endsWith(separator) ? target : `${target}${separator}`;

    for (const [key, cached] of PageCache)
        if (cached.pathKey === target || cached.pathKey.startsWith(prefix))
            PageCache.delete(key);
}

function parseHexTag(value: string | null): number | null {
    if (!value)
        return null;

    const parsed = Number.parseInt(value.replaceAll('"', ""), 16);
    return Number.isFinite(parsed) ? parsed : null;
}

/** Asks the local server for one page of a folder, newest layout first. */
export async function fetchListing(path: string, options: ListingOptions = {}): Promise<ListingPage> {
    const base = await dataBase();

    if (!base)
        throw new Error("The data server is not running.");

    const query = new URLSearchParams({
        path,
        from: String(options.from ?? 0),
        count: String(options.count ?? 400)
    });

    if (options.sort) query.set("sort", options.sort);
    if (options.descending) query.set("dir", "desc");

    const cacheKey = `${path}\u0000${options.sort ?? "name"}\u0000${options.descending ? 1 : 0}` +
        `\u0000${options.from ?? 0}\u0000${options.count ?? 400}`;
    const cached = PageCache.get(cacheKey);
    const response = await fetch(`${base}/list?${query}`, {
        cache: "no-cache",
        signal: options.signal,
        headers: cached?.etag ? {"If-None-Match": cached.etag} : undefined,
    });

    if (response.status === 304 && cached) {
        throwIfAborted(options.signal);
        perfMarkFolderPage(options.trace, cached.page.path, cached.page.entries.length, cached.page.total);
        return cached.page;
    }

    if (!response.ok)
        throw new Error(`The listing failed (${response.status}).`);

    const total = Number(response.headers.get("x-listing-total") ?? 0);
    // The new data plane tags each page separately and puts the folder signature in its own header;
    // fall back to the old ETag shape only when that header is absent.
    const signature = parseHexTag(response.headers.get("x-listing-signature"))
        ?? parseHexTag(response.headers.get("etag"))
        ?? 0;
    const page = await decodeListingAsync(await response.arrayBuffer(), total, signature, options.signal);

    // A page carries the folder it was cut from. Never hand a page from another path (an archive
    // or a folder the request raced with) back to a caller that asked for this one.
    if (page.path && isRootedPath(path) && !pathContainsParent(path) && !samePath(page.path, path))
        throw new Error("The listing answered for another folder.");

    const etag = response.headers.get("etag") ?? "";
    if (etag)
        rememberPage(cacheKey, etag, page);

    perfMarkFolderPage(options.trace, page.path, page.entries.length, page.total);
    return page;
}

/** Whether a location is absolute enough that its answer should resolve to the same spelling. */
function isRootedPath(path: string): boolean {
    return /^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(path);
}

/** A path with `..` may be resolved by the host to another canonical spelling. */
function pathContainsParent(path: string): boolean {
    return path.split(/[\\/]/).includes("..");
}

interface ListingLayout {
    count: number;
    absolute: boolean;
    size: Float64Array;
    modified: Float64Array;
    created: Float64Array;
    nameOffset: Uint32Array;
    nameLength: Uint16Array;
    iconIndex: Uint16Array;
    linkIndex: Uint16Array;
    flags: Uint8Array;
    linkCount: Uint8Array;
    links: Map<number, { offset: number; length: number }>;
    pool: Uint8Array;
    decoder: TextDecoder;
    path: string;
    separator: string;
    iconValues: string[];
}

function readListingLayout(buffer: ArrayBuffer): ListingLayout {
    const view = new DataView(buffer);

    if (buffer.byteLength < HeaderSize || view.getUint32(0, true) !== Magic)
        throw new Error("Not a listing block.");

    if (view.getUint16(4, true) !== Version)
        throw new Error("This build cannot read that listing version.");

    const count = view.getUint32(8, true);
    const poolBytes = view.getUint32(12, true);
    const pathBytes = view.getUint32(16, true);
    const iconCount = view.getUint32(20, true);
    const extraCount = view.getUint32(24, true);

    // A list that spans folders carries complete paths, and the window takes the file name from them.
    const absolute = (view.getUint16(6, true) & 1) !== 0;

    let at = HeaderSize;

    // A view over the same bytes: nothing is copied, and the columns stay 8-byte aligned because
    // the writer puts the three f64 columns first.
    const take = <T>(Type: new (buffer: ArrayBuffer, offset: number, length: number) => T, size: number): T => {
        const array = new Type(buffer, at, count);
        at += size * count;
        return array;
    };

    const size = take(Float64Array, 8);
    const modified = take(Float64Array, 8);
    const created = take(Float64Array, 8);
    const nameOffset = take(Uint32Array, 4);
    const nameLength = take(Uint16Array, 2);
    const iconIndex = take(Uint16Array, 2);
    const linkIndex = take(Uint16Array, 2);
    const flags = take(Uint8Array, 1);
    const linkCount = take(Uint8Array, 1);

    const icons: { offset: number; length: number }[] = [];
    for (let index = 0; index < iconCount; index++) {
        icons.push({offset: view.getUint32(at, true), length: view.getUint16(at + 4, true)});
        at += 6;
    }

    const links = new Map<number, { offset: number; length: number }>();
    for (let index = 0; index < extraCount; index++) {
        links.set(view.getUint32(at, true), {
            offset: view.getUint32(at + 4, true),
            length: view.getUint16(at + 8, true)
        });
        at += 10;
    }

    const pool = new Uint8Array(buffer, at, poolBytes);
    const decoder = new TextDecoder();
    const decode = (offset: number, length: number) => decoder.decode(pool.subarray(offset, offset + length));

    const path = decode(0, pathBytes);
    const separator = pathSeparator(path);
    const iconValues = icons.map((icon) => decode(icon.offset, icon.length));

    return {
        count,
        absolute,
        size,
        modified,
        created,
        nameOffset,
        nameLength,
        iconIndex,
        linkIndex,
        flags,
        linkCount,
        links,
        pool,
        decoder,
        path,
        separator,
        iconValues,
    };
}

function decodeEntryRange(layout: ListingLayout, entries: FileEntry[], from: number, to: number): void {
    const {
        absolute, size, modified, created, nameOffset, nameLength, iconIndex, linkIndex, flags,
        linkCount, links, decoder, pool, path, separator, iconValues,
    } = layout;

    for (let index = from; index < to; index++) {
        const entryFlags = flags[index];
        const stored = decoder.decode(pool.subarray(nameOffset[index], nameOffset[index] + nameLength[index]));
        const link = linkIndex[index] === None ? undefined : links.get(index);

        // In an absolute block the stored name is the whole path, and the label is its last segment.
        const fullPath = absolute
            ? stored
            : path.endsWith(separator) ? path + stored : path + separator + stored;

        const name = absolute ? baseName(stored) : stored;

        entries[index] = {
            name,
            fullPath,
            isDirectory: (entryFlags & DirectoryFlag) !== 0,
            size: size[index],
            modified: modified[index],
            isHidden: (entryFlags & HiddenFlag) !== 0,
            isSystem: (entryFlags & SystemFlag) !== 0,
            iconSource: iconIndex[index] === None ? null : iconValues[iconIndex[index]] ?? null,
            created: created[index],
            linkTarget: link ? decoder.decode(pool.subarray(link.offset, link.offset + link.length)) : null,
            linkValid: linkIndex[index] === None ? null : (entryFlags & LinkValidFlag) !== 0,
            linkCount: linkCount[index],
            isEncrypted: (entryFlags & EncryptedFlag) !== 0 ? true : null
        };
    }
}

/** The block itself, for a caller that already has the bytes. */
export function decodeListing(buffer: ArrayBuffer, total: number, signature: number): ListingPage {
    const layout = readListingLayout(buffer);
    const entries = new Array<FileEntry>(layout.count);

    decodeEntryRange(layout, entries, 0, layout.count);

    return {path: layout.path, signature, total, entries};
}

function throwIfAborted(signal?: AbortSignal): void {
    if (signal?.aborted)
        throw new DOMException("The request was superseded.", "AbortError");
}

async function yieldToMain(): Promise<void> {
    const scheduler = (globalThis as {scheduler?: {yield?: () => Promise<void>}}).scheduler;

    if (scheduler?.yield) {
        await scheduler.yield();
        return;
    }

    await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

/**
 * Async decode for pages arriving over the data plane: yields between chunks so a bulk page of
 * thousands of rows never holds the frame, while marking the page done only after every row exists.
 * A superseded request stops between chunks instead of decoding rows nobody shows.
 */
export async function decodeListingAsync(buffer: ArrayBuffer, total: number, signature: number,
                                        signal?: AbortSignal): Promise<ListingPage> {
    throwIfAborted(signal);
    const layout = readListingLayout(buffer);
    const entries = new Array<FileEntry>(layout.count);
    const Chunk = 512;

    if (layout.count <= Chunk) {
        decodeEntryRange(layout, entries, 0, layout.count);
        throwIfAborted(signal);
        return {path: layout.path, signature, total, entries};
    }

    for (let from = 0; from < layout.count; from += Chunk) {
        throwIfAborted(signal);
        const to = Math.min(from + Chunk, layout.count);
        decodeEntryRange(layout, entries, from, to);

        if (to < layout.count)
            await yieldToMain();
    }

    throwIfAborted(signal);
    return {path: layout.path, signature, total, entries};
}

/**
 * One page of the gallery: a scan across folders, so its block carries complete paths and is
 * decoded the same way as a folder listing.
 */
export async function fetchGalleryPage(offset: number, count: number, refresh = false,
                                       signal?: AbortSignal): Promise<{ entries: GalleryEntry[]; total: number }> {
    const base = await dataBase();

    if (!base)
        throw new Error("The data server is not running.");

    const query = new URLSearchParams({offset: String(offset), count: String(count)});
    if (refresh) query.set("refresh", "1");

    const response = await fetch(`${base}/gallery?${query}`, {cache: "no-cache", signal});

    if (!response.ok)
        throw new Error(`The gallery failed (${response.status}).`);

    const total = Number(response.headers.get("x-listing-total") ?? 0);
    const page = await decodeListingAsync(await response.arrayBuffer(), total, 0, signal);

    return {
        entries: page.entries.map((entry) => ({
            path: entry.fullPath,
            name: entry.name,
            modified: entry.modified,
            size: entry.size
        })),
        total
    };
}

/**
 * The sizes and counts a `fs.measure` ping announced for a folder. The message itself only carries
 * the path; the numbers come from the data plane, so a burst of measurements never travels through
 * the window's message channel.
 */
export async function fetchMeasurements(path: string): Promise<{
    sizes: Record<string, number>;
    counts: Record<string, number>;
}> {
    const base = await dataBase();

    if (!base)
        return {sizes: {}, counts: {}};

    const response = await fetch(`${base}/measure?path=${encodeURIComponent(path)}`, {cache: "no-cache"});

    if (!response.ok)
        throw new Error(`The measurement failed (${response.status}).`);

    const data = await readCborBody(response) as { sizes?: Record<string, number>; counts?: Record<string, number> };

    return {sizes: data.sizes ?? {}, counts: data.counts ?? {}};
}

/** The lock answers an `fs.archive.encrypted` ping announced for a folder. */
export async function fetchEncrypted(path: string): Promise<Record<string, boolean>> {
    const base = await dataBase();

    if (!base)
        return {};

    const response = await fetch(`${base}/encrypted?path=${encodeURIComponent(path)}`, {cache: "no-cache"});

    if (!response.ok)
        throw new Error(`The encryption check failed (${response.status}).`);

    const data = await readCborBody(response) as { encrypted?: Record<string, boolean> };

    return data.encrypted ?? {};
}