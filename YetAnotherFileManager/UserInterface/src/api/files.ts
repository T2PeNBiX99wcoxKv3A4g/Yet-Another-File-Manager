import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {askProtected, type GuardedChange} from "./safety";
import {ArchiveFailure} from "./archiveStatus";
import {fetchListing, forgetListingPages} from "./listing";
import {type FolderOpenTrace, perfMarkFolderMeta, perfMarkFolderPage} from "./perf";
import {configDefaults} from "./settings";
import {decodeBlock} from "./data";
import {dataBase} from "./icons";
import {isArchiveLocation, normalizePath} from "../utils/format";

/** What the host can do with an archive, as the archive engine reports it. */
export interface ArchiveCapabilities {
    isArchive: boolean;
    format?: string | null;
    writable: boolean;
    supportsEncoding: boolean;
    supportsExtraction: boolean;
    supportsInPlace: boolean;
}

/** The capabilities the host answers for one requested path. */
export interface ArchiveCapabilityEntry extends ArchiveCapabilities {
    path: string;
}

/** The answer used when the host cannot decide: never an archive; no suffix guessing. */
export const NoArchiveCapabilities: Readonly<ArchiveCapabilities> = {
    isArchive: false,
    format: null,
    writable: false,
    supportsEncoding: false,
    supportsExtraction: false,
    supportsInPlace: false,
};

function normalizeArchiveCapabilities(entry: Partial<ArchiveCapabilities> | null | undefined): ArchiveCapabilities {
    return {
        isArchive: entry?.isArchive === true,
        format: typeof entry?.format === "string" ? entry.format : null,
        writable: entry?.writable === true,
        supportsEncoding: entry?.supportsEncoding === true,
        supportsExtraction: entry?.supportsExtraction === true,
        supportsInPlace: entry?.supportsInPlace === true,
    };
}

/** What the archive toolbar may offer for the listing on screen. */
export interface ArchiveToolbarState {
    archived: boolean;
    writable: boolean;
    encrypted: boolean;
    extractable: boolean;
    encodable: boolean;
    supportsInPlace: boolean;
    actionsVisible: boolean;
}

/** Reads the archive toolbar gates from the backend capabilities on a listing. */
export function archiveToolbarState(
    listing: Pick<DirectoryListing, "archive" | "archiveEncrypted"> | null | undefined,
): ArchiveToolbarState {
    const archive = listing?.archive;
    const archived = archive?.isArchive === true;
    const extractable = archived && archive?.supportsExtraction === true;
    const encodable = archived && archive?.supportsEncoding === true;
    const encrypted = archived && listing?.archiveEncrypted === true;

    return {
        archived,
        writable: archived && archive?.writable === true,
        encrypted,
        extractable,
        encodable,
        supportsInPlace: extractable && archive?.supportsInPlace === true,
        actionsVisible: extractable,
    };
}

/** What the host can do with the archives in this selection. */
export async function getArchiveCapabilities(
    paths: string[],
): Promise<Record<string, ArchiveCapabilities>> {
    const unique = [...new Set(paths.filter((path) => path.length > 0))];
    const fallback = (): Record<string, ArchiveCapabilities> =>
        Object.fromEntries(unique.map((path) => [path, {...NoArchiveCapabilities}]));

    if (unique.length === 0) return {};
    if (!Native.available) return fallback();

    const requested = new Map(unique.map((path) => [normalizePath(path), path]));

    try {
        const data = await Native.request<{ entries?: Array<Partial<ArchiveCapabilityEntry> & { path?: unknown }> }>(
            "fs.archive.capabilities", {paths: unique});
        const result = fallback();

        for (const entry of data.entries ?? []) {
            if (typeof entry?.path !== "string" || entry.path.length === 0) continue;

            const key = result[entry.path] !== undefined
                ? entry.path
                : requested.get(normalizePath(entry.path)) ?? entry.path;
            result[key] = normalizeArchiveCapabilities(entry);
        }

        return result;
    } catch {
        return fallback();
    }
}

/** The entry point for callers that hold a list of entries by path. */
export function archiveCapabilityOf(
    capabilities: Record<string, ArchiveCapabilities | undefined> | null | undefined,
    path: string,
): ArchiveCapabilities | undefined {
    if (!capabilities) return undefined;
    if (capabilities[path]) return capabilities[path];

    const key = normalizePath(path);
    for (const [candidate, value] of Object.entries(capabilities))
        if (value && normalizePath(candidate) === key) return value;

    return undefined;
}

export interface ArchiveMenuState {
    /** The menu's folder is the inside of an archive. */
    archiveView: boolean;
    /** The menu may change entries: always outside an archive, only for writable archives inside one. */
    writable: boolean;
    /** Selected files the backend says are extractable archives. */
    extractPaths: string[];
    /** Every extractable selection supports the in-place free-space mode. */
    supportsInPlace: boolean;
}

/** Derives the archive context-menu gates from the folder's capabilities and the queried selection. */
export function archiveMenuState(
    archiveCapabilities: ArchiveCapabilities | null | undefined,
    targets: ReadonlyArray<{ path: string; isDirectory: boolean }>,
    capabilities: Record<string, ArchiveCapabilities | undefined>,
): ArchiveMenuState {
    const archiveView = archiveCapabilities?.isArchive === true;
    // Entries inside an archive are virtual paths the backend cannot probe as archive files;
    // extracting one directly would target the enclosing archive, so archive views never offer it.
    const extractPaths = archiveView ? [] : targets
        .filter((entry) => {
            if (entry.isDirectory) return false;
            const capability = archiveCapabilityOf(capabilities, entry.path);
            return capability?.isArchive === true && capability.supportsExtraction === true;
        })
        .map((entry) => entry.path);

    return {
        archiveView,
        writable: !archiveView || archiveCapabilities?.writable === true,
        extractPaths,
        supportsInPlace: extractPaths.length > 0
            && extractPaths.every((path) => archiveCapabilityOf(capabilities, path)?.supportsInPlace === true),
    };
}

export interface FileEntry {
    name: string;
    fullPath: string;
    isDirectory: boolean;
    size: number;
    modified: number;
    isHidden: boolean;
    isSystem: boolean;
    /** An icon recorded in the folder's own index: "icon:&lt;name&gt;" or "file:&lt;path&gt;". */
    iconSource: string | null;
    /** Creation time, in Unix milliseconds. */
    created: number;
    /** The destination of a symlink or junction, or null when the entry is not a link. */
    linkTarget: string | null;
    /** Whether that destination still exists; null when the entry is not a link. */
    linkValid: boolean | null;
    /** How many names point at the same file (hard links); 0 for a directory. */
    linkCount: number;
    /** True when an archive needs a password; null/omitted for ordinary entries. */
    isEncrypted?: boolean | null;
}

/** The numbers one row shows, as the host re-read them after a write to the entry itself. */
export interface EntryStat {
    path: string;
    /** A folder's size is measured in the background, so a stat never replaces it. */
    isDirectory: boolean;
    size: number;
    /** Last write, in Unix milliseconds. */
    modified: number;
    /** Creation time, in Unix milliseconds. */
    created: number;
    isHidden: boolean;
    isSystem: boolean;
}

/** How a view chooses its layout. "auto" resolves from the folder's contents. */
export type ViewMode = "auto" | "list" | "grid";

/** How a directory is shown. Stored with the directory, or as the app's default. */
export interface DirectoryView {
    mode: ViewMode;
    /** The icon size of the list rows. */
    iconSize: number;
    /** The height of a grid tile; its icon scales with it. */
    gridSize: number;
    sort: string;
    sortDescending: boolean;
}

/** The window-wide view a directory falls back to. Columns are always global. */
export interface ViewDefaults {
    mode: ViewMode;
    iconSize: number;
    gridSize: number;
    columns: string[] | null;
    /** Show the folder's previewable files (pictures, videos, documents) as tiles under the list. */
    showImages: boolean;
    /** How tall that panel is, which the divider above it changes. */
    imageStripHeight: number;
    sort: string;
    sortDescending: boolean;
    /** Whether list view draws the type sections. */
    showListCategories: boolean;
    /** Whether grid view draws the type sections. */
    showGridCategories: boolean;
    /** Whether list rows show thumbnails for previewable files. */
    listPreviews?: boolean;
}

/**
 * The view every folder starts with, as the host sent it in settings.defaults. There is no copy
 * of those values in the interface; changing ViewDefaults in the backend changes this answer.
 */
export function defaultViewSettings(): ViewDefaults {
    return configDefaults().defaultView!;
}

/** The directory part of that default, for a view that has no folder of its own yet. */
export function defaultDirectoryView(): DirectoryView {
    const view = defaultViewSettings();

    return {
        mode: view.mode,
        iconSize: view.iconSize,
        gridSize: view.gridSize,
        sort: view.sort,
        sortDescending: view.sortDescending,
    };
}

/** The effective view: the directory's own settings over the window-wide defaults. */
export interface ResolvedView extends DirectoryView {
    columns: string[];
    /** Whether the list draws type sections, when the page can group them. */
    showListCategories?: boolean;
    /** Whether the grid draws type sections, when the page can group them. */
    showGridCategories?: boolean;
}

export interface DirectoryListing extends DirectoryMeta {
    /** The entries of the pages loaded so far, in the folder's order. */
    entries: FileEntry[];
    /**
     * True when the entries already arrive in the view's order (the paged route sorts the whole
     * folder before it cuts pages). The grid can then append a page without sorting everything
     * again, which is what kept a 100 000 entry folder frozen while it was scrolling.
     */
    ordered?: boolean;
    /**
     * True when a shared folder answered that it still holds the listing the window already has, so
     * the reply carries no rows and nothing has to be repainted.
     */
    unchanged?: boolean;
}

/** The repository a folder is in, with the status of each of its direct children. */
export interface GitListing {
    /** The working tree's root, as git reports it. */
    root: string;
    /** The checked-out branch, or the short commit when HEAD is detached. */
    branch: string;
    detached: boolean;
    /** The branch this one tracks, or null when there is no upstream. */
    upstream?: string | null;
    ahead: number;
    behind: number;
    /** How many paths the whole repository has changed. */
    changed: number;
    /** Porcelain v2's two letters per child name: `??` untracked, `UU` conflicted, `M.` staged. */
    entries: Record<string, string>;
}

/** Everything about a folder except its entries, which arrive as paged binary blocks. */
export interface DirectoryMeta {
    path: string;
    parent: string | null;
    /** How many entries the folder has in total, across every page. */
    total: number;
    /** The folder's content signature, also reported by the data plane as `X-Listing-Signature`. */
    signature: number;
    /** This directory's own view settings, or null when it inherits the default. */
    view: DirectoryView | null;
    /** Custom tags recorded in this folder, by entry name. */
    tags: Record<string, string[]>;
    /** The color of each tag in this folder, by tag name. */
    tagColors: Record<string, string>;
    /** Every tag that exists in this folder, for the picker. */
    allTags: string[];
    /** Child counts of folders, by entry name. */
    counts: Record<string, number>;
    /** Folder sizes measured earlier and cached in the folder's index, by entry name. */
    folderSizes: Record<string, number>;
    /** True when this is a folder inside an archive that needs a password. */
    archiveEncrypted?: boolean | null;
    /** The archive capabilities of this folder, or null/absent outside an archive. */
    archive?: ArchiveCapabilities | null;
    /** The engine's status when the archive could not be listed; null on ordinary folders. */
    errorStatus?: string | null;
    /** The human-readable failure paired with {@link errorStatus}. */
    error?: string | null;
    /** True when the supplied password was needed to decrypt the archive's own index. */
    passwordVerified?: boolean | null;
    /** Direct child folders that are git repository roots, by name. */
    repositories?: string[] | null;
    /** The repository around this folder; absent outside one and while git is unavailable. */
    git?: GitListing | null;
}

/** How many entries one page of a listing carries. */
export const PageSize = 400;

/** The loopback HTTP base of the native video transcode stream, or null when it cannot be started. */
export async function liveVideoBase(): Promise<string | null> {
    try {
        const base = await dataBase();
        if (!base)
            return null;

        const response = await fetch(`${base}/live`, {cache: "no-store"});
        if (!response.ok)
            return null;

        const data = await response.json() as { url?: string };
        return typeof data.url === "string" && data.url.length > 0 ? data.url : null;
    } catch {
        return null;
    }
}

/** What the loopback media server reports about one video file before streaming it. */
export interface VideoInfo {
    durationMs: number;
    width: number;
    height: number;
    hasVideo: boolean;
    hasAudio: boolean;
    videoCodec: string | null;
    audioCodec: string | null;
}

function mediaBase(base: string): string {
    return base.replace(/\/+$/, "");
}

/** Reads the probe info of one video; null when the server cannot answer. */
export async function fetchVideoInfo(base: string, path: string): Promise<VideoInfo | null> {
    try {
        const response = await fetch(
            `${mediaBase(base)}/info?path=${encodeURIComponent(path)}`,
            {cache: "no-store"});
        return response.ok ? await response.json() as VideoInfo : null;
    } catch {
        return null;
    }
}

/** Builds the WebM transcode stream URL starting at startMs, scaled to fit width x height. */
export function videoStreamUrl(base: string, path: string, startMs = 0, width = 960, height = 540): string {
    const start = Number.isFinite(startMs) ? Math.max(0, Math.round(startMs)) : 0;
    const w = Number.isFinite(width) ? Math.max(1, Math.round(width)) : 960;
    const h = Number.isFinite(height) ? Math.max(1, Math.round(height)) : 540;
    return `${mediaBase(base)}/video?path=${encodeURIComponent(path)}&start=${start}&w=${w}&h=${h}`;
}

/** What Windows answered when a volume label was written. */
export interface DriveRenameResult {
    ok: boolean;
    /** True when Windows refused because the app is not running as administrator. */
    needsAdmin: boolean;
    error: string | null;
}

/** Renames a volume; Windows may ask for administrator rights. */
export async function renameDrive(root: string, label: string): Promise<DriveRenameResult> {
    if (!Native.available) return {ok: false, needsAdmin: false, error: "Volume labels need the desktop app."};

    return await Native.request<DriveRenameResult>("fs.drive.rename", {root, label});
}

/** Opens a file with whatever the system uses for it. */
export async function openFile(path: string): Promise<boolean> {
    if (!Native.available) return false;

    const data = await Native.request<{ ok: boolean }>("fs.open", {path});
    return data.ok;
}

/**
 * Whether the system currently routes this file's type to this app. Opening an archive inside the
 * app is only correct when that is the system default; other formats belong to their own handler.
 */
export async function isSystemDefaultOpener(path: string): Promise<boolean> {
    if (!Native.available) return false;

    try {
        const data = await Native.request<{ ok?: boolean }>("fs.assoc.default", {path});
        return data?.ok === true;
    } catch {
        return false;
    }
}

export interface Place {
    name: string;
    path: string;
    kind: string;
    /** A built-in icon name or "file:<path>", or null for the default folder glyph. */
    icon: string | null;
}

export interface Drive {
    name: string;
    label: string;
    format: string | null;
    totalSize: number;
    freeSpace: number;
    /** "volume" for a local disk, or "network", "cloud" or "wsl" for a discovered location. */
    kind?: string;
    /** The service behind a discovered location, for example "smb", "onedrive" or "wsl". */
    provider?: string | null;
}

export interface RecycleEntry {
    id: string;
    name: string;
    originalPath: string;
    size: number;
    deleted: number;
    isDirectory: boolean;
    /** The entry is incomplete: its content is gone, or its metadata record is. */
    isOrphan: boolean;
    /** True when the stored content exists; false for a metadata-only leftover. */
    hasContent: boolean;
    /** Set when the record belongs to another profile than the current user. */
    owner: string | null;
    /** False for another profile's record, which this account normally cannot delete. */
    removable: boolean;
    /** The stored `$R…` content that can be previewed, even though its original path is gone. */
    contentPath: string;
    /** The stored content carried the hidden attribute. */
    isHidden: boolean;
    /** Resolved account name shown on the all-accounts badge, or null on the bridge fallback. */
    ownerName?: string | null;
}

export type RecycleViewMode = "current" | "all" | "orphans";

export interface GalleryEntry {
    path: string;
    name: string;
    modified: number;
    size: number;
}

export interface GalleryPage {
    entries: GalleryEntry[];
    total: number;
}

export interface RecentEntry {
    path: string;
    name: string;
    isDirectory: boolean;
    at: number;
}

/** One place opened in a tab; the list is kept across launches. */
export interface VisitEntry {
    path: string;
    name: string;
    isDirectory: boolean;
    at: number;
}

export interface FrequentEntry {
    path: string;
    name: string;
    count: number;
    last: number;
    isDirectory: boolean;
}

export interface FileVisibility {
    showHidden: boolean;
    showSystem: boolean;
    /** True when this app shows hidden items differently from Explorer, which sets the choice. */
    overridden: boolean;
    /** True when dot-names count as hidden here (Linux, or the Windows setting). */
    dotfilesHidden: boolean;
}

/** The folder's metadata: the view, tags, cached sizes and how many entries there are. */
export async function listMeta(path?: string, sizes = true, includeLinks = false,
                                codePage = 0, password?: string, id?: string,
                                refresh = false): Promise<DirectoryMeta> {
    return await Native.request<DirectoryMeta>("fs.list.meta", {
        path: path ?? null,
        sizes,
        includeLinks,
        codePage,
        password,
        id: id ?? null,
        refresh
    });
}

/** One read of a folder: its metadata from the host, then the first page of entries. */
async function readDirectory(path: string | undefined, sizes: boolean, includeLinks: boolean,
                             codePage: number, password: string | undefined, id: string | undefined,
                             refresh: boolean, trace?: FolderOpenTrace): Promise<DirectoryListing> {
    // A folder inside an archive is still opened by the host: it is a virtual path the data plane
    // does not walk, and it may need a password that must not travel in a URL.
    if (path && isArchiveLocation(path)) {
        const listing = await Native.request<DirectoryListing>("fs.list", {
            path,
            sizes,
            includeLinks,
            codePage,
            password,
            id: id ?? null,
            refresh
        });

        if (listing.errorStatus)
            throw new ArchiveFailure(listing.error ?? "", listing.errorStatus);

        perfMarkFolderMeta(trace, listing.path, listing.total);
        perfMarkFolderPage(trace, listing.path, listing.entries.length, listing.total);
        return listing;
    }

    const meta = await listMeta(path, sizes, includeLinks, codePage, password, id, refresh);
    perfMarkFolderMeta(trace, meta.path, meta.total);

    const page = await fetchListing(meta.path, {
        count: PageSize,
        sort: meta.view?.sort ?? "name",
        descending: meta.view?.sortDescending ?? false,
        trace
    });

    return {...meta, entries: page.entries, ordered: true};
}

/**
 * A read every surface shares. A tab, the sidebar, the overview and the folder picker all ask for
 * the same folder within a few milliseconds of each other, and each of those used to walk the disk
 * on its own.
 */
interface SharedListing {
    /** The read itself; every caller gets this one answer. */
    promise: Promise<DirectoryListing>;
    /** When it landed, in Unix milliseconds. 0 while it is still running. */
    at: number;
    running: boolean;
}

/** What a folder answers right now, by everything that changes the rows. */
const SharedListings = new Map<string, SharedListing>();

/** How long a read that landed answers the next surface; anything later asks the disk again. */
const ListingReuse = 500;

/** Marks the reads that measured child folders. */
const MeasuredSuffix = "\u0000sizes";

/**
 * The key one read is shared under: everything that changes the rows, and nothing about how the
 * read is paced. Two spellings of one folder are one key, so the address bar and a tab that typed
 * the path differently still share the walk. Archive virtual paths use the same key as folders,
 * but their archive, code page and password are all part of it, so an archive page can never be
 * answered by its containing folder (or by another code page of the same archive).
 */
export function sharedListingKey(path: string | undefined, includeLinks: boolean, codePage: number,
                                 password?: string): string {
    return `${normalizePath(path ?? "")}\u0000${includeLinks ? 1 : 0}\u0000${codePage}\u0000${password ?? ""}`;
}

/**
 * Drops every answer for a path, landed or still in flight, so the next read walks the disk.
 * A read that was already running is detached rather than left where a later caller could pick it
 * up: its own callers keep their token and ignore its answer, while a refresh or a folder changed
 * on disk must never be answered with the walk that started before the change.
 */
export function forgetListing(path: string): void {
    const normalized = normalizePath(path);
    const exact = `${normalized}\u0000`;
    // A drive or POSIX root is stored without its trailing separator; adding one back would match every folder on it.
    const nested = /^[a-z]:$/.test(normalized) || normalized.length === 0 || normalized === "/"
        ? ""
        : `${normalized}${normalized.startsWith("/") ? "/" : "\\"}`;

    for (const key of SharedListings.keys())
        if (key.startsWith(exact) || (nested.length > 0 && key.startsWith(nested)))
            SharedListings.delete(key);

    forgetListingPages(path);
}

/**
 * Whether a listing answered for the requested path. Relative paths, `~` and `..` may resolve to
 * another spelling on the host, so only an absolute spelling is checked; archive virtual paths are
 * absolute and have to answer for themselves, not for the folder that contains the archive.
 */
function listingAnswers(listingPath: string, requestedPath: string | undefined): boolean {
    if (!requestedPath || !/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(requestedPath)
        || requestedPath.split(/[\\/]/).includes(".."))
        return true;

    return normalizePath(listingPath) === normalizePath(requestedPath);
}

/** Keeps only the folders of the current burst; an answer that landed is useless after a moment. */
function sweepListings(now: number): void {
    for (const [key, shared] of SharedListings)
        if (!shared.running && now - shared.at > ListingReuse)
            SharedListings.delete(key);
}

/**
 * Lists one directory: its metadata from the host, then the first page of entries over the data
 * plane. Further pages come from {@link listPage} as the window scrolls.
 *
 * Callers asking for the same folder at the same time share one walk, and a caller that arrives
 * right after one landed gets that answer instead of a second walk. Only a refresh reads the disk
 * again: it shares what is still in flight, a landed answer no longer.
 */
export async function listDirectory(path?: string, sizes = true, includeLinks = false,
                                    codePage = 0, password?: string, id?: string,
                                    refresh = false, trace?: FolderOpenTrace): Promise<DirectoryListing> {
    const key = sharedListingKey(path, includeLinks, codePage, password);
    const measured = key + MeasuredSuffix;

    // A measured read carries the child sizes an unmeasured one lacks, so it answers both.
    const candidates = sizes ? [measured] : [measured, key];
    const target = sizes ? measured : key;

    for (let attempt = 0; attempt < 2; attempt++) {
        sweepListings(Date.now());

        let reused: SharedListing | null = null;

        // A refresh never answers from an older read, even one still in flight: it was started
        // before the change or the encoding switch that asked for this read.
        if (!refresh) {
            for (const candidate of candidates) {
                const shared = SharedListings.get(candidate);

                if (!shared)
                    continue;

                reused = shared;
                break;
            }
        }

        if (reused) {
            try {
                const listing = await reused.promise;

                if (listingAnswers(listing.path, path)) {
                    perfMarkFolderMeta(trace, listing.path, listing.total);
                    perfMarkFolderPage(trace, listing.path, listing.entries.length, listing.total);
                    return listing;
                }

                for (const candidate of candidates)
                    if (SharedListings.get(candidate) === reused)
                        SharedListings.delete(candidate);

                if (attempt === 0)
                    continue;

                throw new Error("The listing answered for another folder.");
            } catch (cause) {
                for (const candidate of candidates)
                    if (SharedListings.get(candidate) === reused)
                        SharedListings.delete(candidate);

                // A shared read can be cancelled when its first tab moved on, while this caller
                // is still waiting for the same folder. Ask again once on its own behalf instead
                // of handing that cancellation to the folder the user is now looking at.
                if (attempt === 0)
                    continue;

                throw cause;
            }
        }

        const entry: SharedListing = {
            promise: readDirectory(path, sizes, includeLinks, codePage, password, id, refresh, trace),
            at: 0,
            running: true,
        };

        SharedListings.set(target, entry);

        try {
            const listing = await entry.promise;

            if (!listingAnswers(listing.path, path)) {
                if (SharedListings.get(target) === entry)
                    SharedListings.delete(target);

                throw new Error("The listing answered for another folder.");
            }

            // This entry may have been forgotten while it was running; the waiters still get
            // their answer, but a newer read already owns the map slot.
            entry.running = false;
            entry.at = Date.now();
            return listing;
        } catch (cause) {
            // A failed read answers nobody twice; the next surface asks the disk itself.
            if (SharedListings.get(target) === entry)
                SharedListings.delete(target);

            throw cause;
        }
    }

    throw new Error("The folder could not be read.");
}

/**
 * The names directly inside a folder, for the address bar. The host answers the names alone, so
 * typing a path never pays for a walk, a folder index and a page of rows.
 */
export async function listNames(path: string, signal?: AbortSignal): Promise<string[]> {
    if (!Native.available) return [];

    // A superseded request is dropped here as well as at the caller, so a reply that arrives after
    // the user typed on cannot paint the old folder's names.
    if (signal?.aborted) throw new DOMException("The request was superseded.", "AbortError");

    const data = await Native.request<{ names: string[] }>("fs.list.names", {path});

    if (signal?.aborted) throw new DOMException("The request was superseded.", "AbortError");

    return data.names ?? [];
}

/** One more page of a folder, appended to what a listing already has. */
export async function listPage(path: string, from: number, sort: string, descending: boolean,
                               signal?: AbortSignal, count = PageSize): Promise<{ entries: FileEntry[]; total: number }> {
    const page = await fetchListing(path, {from, count, sort, descending, signal});
    return {entries: page.entries, total: page.total};
}

/** Marks a file for the "open as archive" action, whatever its extension says. */
export async function forceArchive(path: string): Promise<boolean> {
    if (!Native.available) return false;

    const data = await Native.request<{ ok: boolean }>("fs.archive.force", {path});
    return data.ok;
}

/**
 * Extracts an archive, or a folder inside one, into a folder on disk. The flags say what this one run
 * does beyond writing the members; leaving them out follows the settings page.
 */
export async function extractArchive(path: string, target: string, codePage = 0,
                                     password?: string,
                                     deleteAfter = false,
                                     flags?: { inPlace?: boolean; nested?: boolean }): Promise<{
    ok: boolean;
    error: string | null;
    cancelled?: boolean;
    /** Inner archives the nested pass left alone, one line each. */
    nestedSkipped?: string[] | null;
    /** How many files the extraction wrote; 0 means every file it held was already there. */
    written: number;
    /** The engine's status when it failed (PasswordRequired, WrongPassword, Unsupported, ...). */
    errorStatus: string | null;
    /** How many inner archives the nested pass extracted. */
    nestedExtracted?: number;
}> {
    type Reply = GuardedChange & {
        ok: boolean;
        error: string | null;
        nestedSkipped?: string[] | null;
        nestedExtracted?: number;
        written?: number;
        errorStatus?: string | null;
    };

    // Extracting writes into the target, so a protected folder asks first.
    let result = await Native.request<Reply>(
        "fs.archive.extract", {path, target, codePage, password, deleteAfter, ...flags});

    for (let attempt = 0; attempt < 2 && result.required; attempt++) {
        if (!result.token || !result.protected?.length)
            break;

        const allowed = await askProtected({
            hits: result.protected,
            delaySeconds: result.delaySeconds ?? 5,
            action: "write",
        });

        if (!allowed)
            return {ok: false, error: null, cancelled: true, written: 0, errorStatus: null};

        result = await Native.request<Reply>(
            "fs.archive.extract",
            {path, target, codePage, password, deleteAfter, ...flags, confirm: result.token});
    }

    return {
        ok: result.ok,
        error: result.error,
        cancelled: result.cancelled === true,
        nestedSkipped: result.nestedSkipped ?? [],
        nestedExtracted: result.nestedExtracted ?? 0,
        written: result.written ?? 0,
        errorStatus: result.errorStatus ?? null,
    };
}

/** Extracts selected entries from inside an archive into a folder on disk. */
export async function extractArchiveEntries(paths: string[], target: string, codePage = 0,
                                            password?: string): Promise<{
    ok: boolean;
    error: string | null;
    cancelled?: boolean;
    written: number;
    errorStatus: string | null;
}> {
    type Reply = GuardedChange & {
        ok: boolean;
        error: string | null;
        cancelled?: boolean;
        written?: number;
        errorStatus?: string | null;
    };

    // Extracting writes into the target, so a protected folder asks first.
    let result = await Native.request<Reply>(
        "fs.archive.extractEntries", {paths, target, codePage, password});

    for (let attempt = 0; attempt < 2 && result.required; attempt++) {
        if (!result.token || !result.protected?.length)
            break;

        const allowed = await askProtected({
            hits: result.protected,
            delaySeconds: result.delaySeconds ?? 5,
            action: "write",
        });

        if (!allowed)
            return {ok: false, error: null, cancelled: true, written: 0, errorStatus: null};

        result = await Native.request<Reply>(
            "fs.archive.extractEntries",
            {paths, target, codePage, password, confirm: result.token});
    }

    return {
        ok: result.ok,
        error: result.error,
        cancelled: result.cancelled === true,
        written: result.written ?? 0,
        errorStatus: result.errorStatus ?? null,
    };
}

/** Extracts one archive entry to a temporary file and returns its physical path for the shell. */
export async function extractArchiveEntry(path: string, codePage = 0,
                                          password?: string): Promise<{
    path: string | null;
    error: string | null;
    errorStatus: string | null;
}> {
    const data = await Native.request<{path: string | null; error: string | null; errorStatus?: string | null}>(
        "fs.archive.extractEntry", {path, codePage, password});
    return {
        path: data.path,
        error: data.error,
        errorStatus: data.errorStatus ?? null,
    };
}

/** Rebuilds the staged working copy over the original ZIP archive. */
export async function applyArchiveChanges(path: string, codePage = 0, password?: string): Promise<{
    ok: boolean;
    changed: boolean;
    error: string | null;
}> {
    return await Native.request<{ ok: boolean; changed: boolean; error: string | null }>(
        "fs.archive.apply", {path, codePage, password});
}

/** Deletes the temporary copies an archive left behind; called when its last tab closes. */
export async function releaseArchives(paths: string[]): Promise<void> {
    if (!Native.available || paths.length === 0) return;

    await Native.request("fs.archive.release", {paths});
}

/** The first part of a text file, or why it cannot be shown as text. */
export interface TextPreview {
    text: string | null;
    truncated: boolean;
    error: string | null;
}

/** Reads a text file for the details pane; the host refuses binary data. */
export async function previewText(path: string): Promise<TextPreview> {
    if (!Native.available) return {text: null, truncated: false, error: "Text previews need the desktop app."};

    return await Native.request<TextPreview>("fs.preview.text", {path});
}

/** Remembers how one directory is shown. */
export async function saveDirectoryView(directory: string, view: DirectoryView): Promise<boolean> {
    if (!Native.available) return false;

    const data = await Native.request<{ ok: boolean }>("fs.view.set", {directory, view});
    return data.ok;
}

/** Stores the tags of one entry in its folder's own index, plus the color of each tag. */
export async function saveTags(
    directory: string,
    name: string,
    tags: string[],
    colors?: Record<string, string>,
): Promise<boolean> {
    if (!Native.available) return false;

    const data = await Native.request<{ ok: boolean }>("fs.tags.set", {
        directory,
        name,
        tags,
        colors: colors ?? null,
    });

    return data.ok;
}

/**
 * The listing saved the last time this folder was opened, so the window can paint it before the
 * disk is walked again. `listing` is null when the folder was never cached.
 */
export async function listDirectoryCached(path?: string, includeLinks = false): Promise<{
    cached: boolean;
    listing: DirectoryListing | null
}> {
    if (!Native.available) return {cached: false, listing: null};

    return await Native.request<{ cached: boolean; listing: DirectoryListing | null }>(
        "fs.list.cached", {path: path ?? null, includeLinks});
}

/** The shortcuts shown above the drive list. */
export async function listPlaces(): Promise<Place[]> {
    const data = await Native.request<{ places: Place[] }>("fs.places");
    return data.places;
}

/** The ready volumes, with their capacity. */
export async function listDrives(): Promise<Drive[]> {
    const data = await Native.request<{ drives: Drive[] }>("fs.drives");
    return data.drives;
}

const RecycleCache = new Map<string, { etag: string; entries: RecycleEntry[] }>();

/** One recycle-bin view, newest first: current account, every account, or orphan leftovers. */
export async function listRecycle(mode: RecycleViewMode = "current"): Promise<RecycleEntry[]> {
    const key = mode;
    const cached = RecycleCache.get(key);
    const base = await dataBase();

    if (base) {
        try {
            const response = await fetch(`${base}/recycle?mode=${encodeURIComponent(mode)}`, {
                cache: "no-cache",
                headers: cached?.etag ? {"If-None-Match": cached.etag} : undefined,
            });

            // The host answers 304 while the bin's version is unchanged; reusing the array keeps
            // React from re-rendering a page the ping did not actually change.
            if (response.status === 304 && cached)
                return cached.entries;

            if (response.ok) {
                const page = decodeBlock(await response.arrayBuffer());
                const entries = page.rows.map((row) => ({
                    id: String(row.id),
                    name: String(row.name),
                    originalPath: String(row.originalPath),
                    size: Number(row.size),
                    deleted: Number(row.deleted),
                    isDirectory: Number(row.isDirectory) !== 0,
                    isOrphan: Number(row.isOrphan) !== 0,
                    hasContent: Number(row.hasContent) !== 0,
                    owner: typeof row.owner === "string" && row.owner.length > 0 ? row.owner : null,
                    ownerName: typeof row.ownerName === "string" && row.ownerName.length > 0 ? row.ownerName : null,
                    removable: Number(row.removable) !== 0,
                    contentPath: String(row.contentPath),
                    isHidden: Number(row.isHidden) !== 0,
                }));

                RecycleCache.set(key, {etag: response.headers.get("etag") ?? "", entries});
                return entries;
            }
        } catch {
            // The bridge below still answers when the data plane is not reachable.
        }
    }

    const data = await Native.request<{ entries: RecycleEntry[] }>("fs.recycle", {
        includeOrphans: mode === "orphans",
        mode,
    });
    return data.entries;
}

/** Whether the host can announce changes to the bin; when it cannot, the page polls slowly. */
export async function recycleWatching(): Promise<boolean> {
    if (!Native.available) return false;

    const data = await Native.request<{ watching: boolean }>("fs.recycle.watch");
    return data.watching === true;
}

/** Puts one entry back where it came from. */
export async function restoreRecycleEntry(id: string): Promise<boolean> {
    const data = await Native.request<{ ok: boolean }>("fs.recycle.restore", {id});
    return data.ok;
}

/** Sends the confirm token back after the dialog's countdown, for a recycle-bin delete. */
async function confirmRecycle<T extends GuardedChange>(
    type: string,
    payload: Record<string, unknown>,
    initial: T,
): Promise<T> {
    let result = initial;

    for (let attempt = 0; attempt < 2 && result.required; attempt++) {
        if (!result.token || !result.protected?.length)
            break;

        const allowed = await askProtected({
            hits: result.protected,
            delaySeconds: result.delaySeconds ?? 5,
            action: "delete",
            permanent: true,
        });

        if (!allowed)
            return {...result, ok: false, cancelled: true};

        result = await Native.request<T>(type, {...payload, confirm: result.token});
    }

    return result;
}

/**
 * Permanently removes every removable listed entry, including this user's leftovers when orphans
 * are shown. When `ids` is given, only those listed entries are removed and elevation is asked
 * only for their own ids.
 */
export async function emptyRecycleBin(includeOrphans = false, ids?: string[]):
    Promise<GuardedChange & { remaining?: RecycleEntry[] | null }> {
    const payload = ids ? {ids} : {includeOrphans};
    const result = await Native.request<GuardedChange & { remaining?: RecycleEntry[] | null }>(
        "fs.recycle.empty", payload);
    return await confirmRecycle("fs.recycle.empty", payload, result);
}

/** Permanently removes one entry. */
export async function deleteRecycleEntry(id: string): Promise<void> {
    const result = await Native.request<GuardedChange>("fs.recycle.delete", {id});
    await confirmRecycle("fs.recycle.delete", {id}, result);
}

/** Restores several entries at once; `done` is how many actually went back. */
export async function restoreRecycleEntries(ids: string[]): Promise<{
    ok: boolean;
    done: number;
    cancelled?: boolean;
    restoredTo?: string[];
}> {
    if (!Native.available || ids.length === 0) return {ok: false, done: 0};

    return await Native.request<{
        ok: boolean;
        done: number;
        cancelled?: boolean;
        restoredTo?: string[];
    }>("fs.recycle.restoreMany", {ids});
}

/** Permanently deletes several entries at once. */
export async function deleteRecycleEntries(ids: string[]): Promise<{ ok: boolean; done: number; cancelled?: boolean }> {
    if (!Native.available || ids.length === 0) return {ok: false, done: 0};

    const result = await Native.request<GuardedChange & { done?: number }>("fs.recycle.deleteMany", {ids});
    const confirmed = await confirmRecycle("fs.recycle.deleteMany", {ids}, result);

    return {ok: confirmed.ok, done: confirmed.done ?? 0, cancelled: confirmed.cancelled};
}

/** Shows the shell properties of one stored entry. */
export async function showRecycleProperties(id: string): Promise<void> {
    if (!Native.available || !id) return;

    await Native.request("fs.recycle.properties", {id});
}

/**
 * Asks the elevated helper for one recycle-bin view's files, including the ones only an
 * administrator can reach. Windows shows a UAC prompt; when it is declined the answer is marked
 * cancelled and nothing is returned.
 */
export async function listRecycleAsAdmin(mode: "all" | "orphans" = "orphans"):
    Promise<{ entries: RecycleEntry[]; cancelled: boolean; failed: boolean }> {
    if (!Native.available) return {entries: [], cancelled: true, failed: false};

    const data = await Native.request<{ entries: RecycleEntry[]; cancelled: boolean; failed: boolean }>(
        "fs.recycle.admin.list", {mode});

    return {entries: data.entries ?? [], cancelled: data.cancelled, failed: data.failed};
}

/** Permanently deletes the listed leftover records, elevating only for their own ids. */
export async function purgeRecycleOrphans(ids: string[]):
    Promise<GuardedChange & { remaining?: RecycleEntry[] | null }> {
    const payload = {ids, orphanPurge: true};
    const result = await Native.request<GuardedChange & { remaining?: RecycleEntry[] | null }>(
        "fs.recycle.empty", payload);
    return await confirmRecycle("fs.recycle.empty", payload, result);
}

/** One progress event of a recycle-bin empty or batch delete. */
export interface RecycleProgress {
    done: number;
    total: number;
    id?: string | null;
    name?: string | null;
    filesDone?: number;
    filesTotal?: number;
}

/** One slice of the gallery, newest first, plus how many pictures there are in total. */
export async function listGallery(offset = 0, count = 150, refresh = false): Promise<GalleryPage> {
    if (!Native.available) return {entries: [], total: 0};

    return await Native.request<GalleryPage>("fs.gallery", {offset, count, refresh});
}

/** The items opened most recently, newest first; a short list keeps room for folders and files. */
export async function listRecent(): Promise<RecentEntry[]> {
    if (!Native.available) return [];

    const data = await Native.request<{ entries: RecentEntry[] }>("fs.recent");
    return data.entries;
}

/** The files and folders opened most often, ranked by frequency decayed since the last visit. */
export async function listFrequent(): Promise<FrequentEntry[]> {
    if (!Native.available) return [];

    const data = await Native.request<{ entries: FrequentEntry[] }>("fs.frequent");
    return data.entries;
}

/** Records one real folder navigation in recent, frequent and visit history. */
export async function recordVisit(path: string): Promise<void> {
    if (!Native.available) return;

    await Native.request("fs.history.record", {path});
}

/** Forgets the recent list. */
export async function clearRecent(): Promise<void> {
    await Native.request("fs.recent.clear");
}

/** Forgets the frequent list. */
export async function clearFrequent(): Promise<void> {
    await Native.request("fs.frequent.clear");
}

/** Renames one pinned folder; an empty name goes back to the folder's own name. */
export async function renamePlace(path: string, name: string | null): Promise<Place[]> {
    const data = await Native.request<{ places: Place[] }>("app.places.rename", {path, name});
    return data.places;
}

/** Pins the given folders to Quick access, in order, and returns the resulting list. */
export async function setPlaces(paths: string[]): Promise<Place[]> {
    const data = await Native.request<{ places: Place[] }>("app.places.set", {paths});
    return data.places;
}

/** The shell's hidden-item options, so the interface can explain what the listing shows. */
export async function getVisibility(): Promise<FileVisibility> {
    return await Native.request<FileVisibility>("fs.visibility");
}

/** Flips ordinary hidden files for this session, leaving protected system files alone. */
export async function toggleHiddenFiles(): Promise<FileVisibility> {
    return await Native.request<FileVisibility>("fs.hidden.toggle");
}

/** Chooses whether hidden items are shown here; null goes back to following Explorer. */
export async function setHiddenFiles(show: boolean | null): Promise<FileVisibility> {
    return await Native.request<FileVisibility>("fs.hidden.set", {show});
}

/** The work the app is doing besides the folder on screen, newest state first. */
export interface BackgroundTasks {
    /** Every folder the walk holds: both queues and the ones being walked. */
    indexing: string[];
    /** Folders whose archives are being checked for a password. */
    encryption: string[];
    /** Children of the folder on screen, which the walk serves first. */
    focused: string[];
    /** Folders queued behind the one on screen. */
    backlog: string[];
    /** Folders a worker is walking right now. */
    running: string[];
    /** The burst that just finished, kept for a moment so it is not missed. */
    recent: string[];
}

export async function listBackgroundTasks(): Promise<BackgroundTasks> {
    if (!Native.available) return {indexing: [], encryption: [], focused: [], backlog: [], running: [], recent: []};
    return await Native.request<BackgroundTasks>("app.background.tasks");
}
