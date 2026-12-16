import {useEffect, useState} from "react";
import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {extractArchiveEntry} from "./files";
import {getArchivePassword} from "./archivePassword";
import {extensionOf, isArchiveLocation} from "../utils/format";

const iconCache = new Map<string, string | null>();
const fileCache = new Map<string, string | null>();

/**
 * A key whose last answer was "nothing" or a failed call, with the moment it may be asked again.
 * A shell handler that times out on a slow share is not a file without an icon; forgetting that at
 * once made every remount of a 5 000-row folder ask again, so it is kept for a short while and
 * tried once more after that.
 */
const iconMisses = new Map<string, number>();
const MissFor = 20_000;

const listeners = new Set<() => void>();

/** Icons are data URLs of a few kilobytes; a long session over a tree would keep them all. */
const CacheLimit = 4096;

let version = 0;

/** Stores an answer and drops the least recently used one once the cache outgrows its budget. */
function remember(cache: Map<string, string | null>, key: string, value: string | null) {
    cache.delete(key);
    cache.set(key, value);

    while (cache.size > CacheLimit) {
        const oldest = cache.keys().next().value;

        if (oldest === undefined) break;

        cache.delete(oldest);
    }
}

/**
 * The cached answer, marked as the most recently used one. A plain lookup leaves the order intact,
 * so a full folder used to evict the icons still on screen and ask the shell for them again.
 */
function cached(cache: Map<string, string | null>, key: string): string | null | undefined {
    const value = cache.get(key);

    if (value === undefined) return undefined;

    cache.delete(key);
    cache.set(key, value);
    return value;
}

/** Until when a key must not be asked again; zero once its window has passed. */
function missedUntil(key: string): number {
    const until = iconMisses.get(key) ?? 0;

    if (until > Date.now()) return until;

    iconMisses.delete(key);
    return 0;
}

/** Keeps the missed keys bounded the same way the icons are. */
function rememberMiss(key: string, ms = MissFor) {
    iconMisses.set(key, Date.now() + ms);

    while (iconMisses.size > CacheLimit) {
        const oldest = iconMisses.keys().next().value;

        if (oldest === undefined) break;

        iconMisses.delete(oldest);
    }
}

/** Icons depend on the settings, so a change has to invalidate every cached answer. */
export function clearIconCache() {
    iconCache.clear();
    fileCache.clear();
    iconMisses.clear();
    version += 1;
    listeners.forEach((notify) => notify());
}

/** True for a key inside the folder, or for the folder's own entry, but not for a longer sibling. */
function belongsTo(key: string, folder: string): boolean {
    const lower = key.toLowerCase();
    const needle = folder.toLowerCase().replace(/[\\/]+$/, "");

    return lower.includes(`:${needle}\\`) || lower.includes(`:${needle}/`) || lower.endsWith(`:${needle}`);
}

/**
 * Forgets only the icons that belong to one folder. A file appearing, disappearing or being
 * renamed there says nothing about any other folder, so the rest of the cache — and the work
 * behind every other visible row — is left alone.
 */
export function refreshIconCache(folder: string) {
    if (!folder) return;

    let dropped = false;

    // Deleting while walking a Map is safe. A matched prefix used to include a sibling whose name
    // merely started with the same letters (`C:\Foo` also dropped `C:\Foobar`), which threw away
    // icons that had not changed.
    const caches: { keys(): Iterable<string>; delete(key: string): boolean }[] = [iconCache, iconMisses];

    for (const cache of caches)
        for (const key of cache.keys()) {
            if (!belongsTo(key, folder)) continue;

            cache.delete(key);
            dropped = true;
        }

    if (!dropped) return;

    version += 1;
    listeners.forEach((notify) => notify());
}

function useIconVersion(): number {
    const [value, setValue] = useState(version);

    useEffect(() => {
        const notify = () => setValue(version);

        listeners.add(notify);
        return () => {
            listeners.delete(notify);
        };
    }, []);

    return value;
}

/** These carry their icon inside the file — or in the handler they register — so the path is the key. */
const perFileIcons = new Set([
    ".lnk", ".url", ".website", ".pif", ".scf", ".application", ".appref-ms",
    ".exe", ".com", ".scr", ".cpl", ".msi", ".msp", ".mst", ".ico",
    ".appx", ".appxbundle", ".msix", ".msixbundle", ".appinstaller",
    ".gadget", ".settingcontent-ms", ".library-ms", ".searchconnector-ms", ".wsc",
    ".contact", ".diagcpl", ".diagpkg", ".diagcab", ".theme", ".themepack",
]);

/** Folders are cached by path (custom icons differ per folder); files usually by extension. */
function cacheKey(path: string, isDirectory: boolean, large: boolean): string {
    const size = large ? "1" : "0";

    if (isDirectory) return `d:${size}:${path}`;

    return perFileIcon(path) ? `f:${size}:${path}` : `f:${size}:${extensionOf(path)}`;
}

/**
 * True when the icon lives in the file itself or in the handler it registers, so the shell has to
 * run a per-path handler. Those are the slow calls: a `.lnk` target on a dead share can hold a
 * handler for seconds, while every `.txt` shares one extension icon.
 */
export function perFileIcon(path: string): boolean {
    return perFileIcons.has(extensionOf(path));
}

/**
 * The icons being fetched by their cache key. A wall of pictures mounts hundreds of tiles that all
 * ask for the same extension's icon at once; sharing one request keeps that from becoming hundreds
 * of round trips through the native bridge.
 */
const iconLoads = new Map<string, Promise<string | null>>();

/** The icon the shell would show, as a data URL, or null while it loads or when unavailable. */
export function useIcon(path: string | null, isDirectory: boolean, large = false): string | null {
    const revision = useIconVersion();
    const id = path === null ? "" : cacheKey(path, isDirectory, large);
    const [icon, setIcon] = useState<string | null>(() => iconCache.get(id) ?? null);

    useEffect(() => {
        if (path === null) {
            setIcon(null);
            return;
        }

        if (!Native.available) return;

        const known = cached(iconCache, id);

        if (known !== undefined) {
            setIcon(known);
            return;
        }

        // A key that just failed or answered nothing waits out its window. Showing the built-in
        // glyph meanwhile is better than resending the same slow shell call on every remount.
        if (missedUntil(id) > 0) {
            setIcon(null);
            return;
        }

        let alive = true;

        // Sharing one request per key keeps a wall of tiles that all ask for `.exe` from becoming a
        // wall of round trips through the native bridge.
        let load = iconLoads.get(id);

        if (!load) {
            load = (async () => {
                const ask = () => Native.request<{ dataUrl: string | null }>("fs.icon",
                    {path, directory: isDirectory, large}).then((answer) => answer.dataUrl ?? null);

                let dataUrl: string | null = null;
                let failed = false;

                try {
                    dataUrl = await ask();
                } catch {
                    failed = true;
                }

                // The first ask can race the shell's own start-up, and a folder on a slow volume
                // may need a moment; one quick second try covers that. A call that failed or timed
                // out is not repeated here: the old three-attempt loop tripled every hanging
                // handler and is what kept the apartment threads busy long after the row was gone.
                if (!failed && dataUrl === null) {
                    await new Promise((resolve) => window.setTimeout(resolve, 600));
                    dataUrl = await ask().catch(() => null);
                }

                if (dataUrl) {
                    remember(iconCache, id, dataUrl);
                    iconMisses.delete(id);
                    return dataUrl;
                }

                rememberMiss(id);
                return null;
            })().finally(() => iconLoads.delete(id));

            iconLoads.set(id, load);
        }

        void load.then((dataUrl) => {
            if (alive) setIcon(dataUrl);
        });

        return () => {
            alive = false;
        };
    }, [id, path, isDirectory, large, revision]);

    return icon;
}

/** A physical path for previewing a file that lives inside an archive. */
export function useArchiveEntryPath(path: string | null): string | null {
    const [resolved, setResolved] = useState<string | null>(path);

    useEffect(() => {
        if (!path) {
            setResolved(null);
            return;
        }

        if (!isArchiveLocation(path)) {
            setResolved(path);
            return;
        }

        let alive = true;
        void extractArchiveEntry(path, 0, getArchivePassword(path)).then(
            (result) => {
                if (alive) setResolved(result.path ?? null);
            },
            () => {
                if (alive) setResolved(null);
            },
        );

        return () => {
            alive = false;
        };
    }, [path]);

    return resolved;
}

/** An image file the user picked as an icon, as a data URL. */
export function useIconFile(path: string | null): string | null {
    const revision = useIconVersion();
    const [data, setData] = useState<string | null>(() => path ? fileCache.get(path) ?? null : null);

    useEffect(() => {
        if (!path || !Native.available) {
            setData(null);
            return;
        }

        const known = cached(fileCache, path);

        if (known !== undefined) {
            setData(known);
            return;
        }

        if (missedUntil(`file:${path}`) > 0) {
            setData(null);
            return;
        }

        let alive = true;

        void Native.request<{ dataUrl: string | null }>("fs.iconFile", {path})
            .then((result) => {
                // A chosen icon that cannot be read right now is not a permanent "no icon": only a
                // real answer is kept, and a miss or a failure waits out the short retry window.
                if (result.dataUrl) remember(fileCache, path, result.dataUrl);
                else rememberMiss(`file:${path}`);

                if (alive) setData(result.dataUrl ?? null);
            }, () => {
                rememberMiss(`file:${path}`, 5_000);
                if (alive) setData(null);
            });

        return () => {
            alive = false;
        };
    }, [path, revision]);

    return data;
}

let thumbnailBase: string | null = null;
let thumbnailBaseTask: Promise<string> | null = null;

export function dataBase(): Promise<string> {
    // On the app's own scheme the data routes are reachable from the same origin, so no address has
    // to be asked for — and an http address would be blocked as mixed content there anyway.
    if (typeof location !== "undefined" && location.protocol === "yafm:")
        return Promise.resolve(`${location.origin}/data`);

    if (thumbnailBase !== null) return Promise.resolve(thumbnailBase);
    if (!Native.available) return Promise.resolve("");

    thumbnailBaseTask ??= Native.request<{ base: string }>("app.thumbnails")
        .then((data) => {
            thumbnailBase = data.base ?? "";
            return thumbnailBase;
        }, () => {
            thumbnailBase = "";
            return "";
        });

    return thumbnailBaseTask;
}

/** Bump when the thumbnail encoding changes, so the web view drops the bitmaps it cached. */
const ThumbnailRevision = 3;

/**
 * How many thumbnail images the web view fetches at once. A wall of tiles mounts more than that,
 * and letting all of them hit the thumbnail server turned scrolling into a queue whose head was
 * already off screen.
 */
const ThumbnailLoads = 6;

/** Loaded thumbnails, so a remount shows the picture at once instead of fetching it again. */
const ThumbnailReadyLimit = 2048;
const thumbnailReady = new Map<string, true>();

interface ThumbnailJob {
    url: string;
    priority: number;
    image: HTMLImageElement | null;
    waiters: Set<() => void>;
    started: boolean;
    settled: boolean;
    cancel: number;
}

const thumbnailJobs = new Map<string, ThumbnailJob>();
const thumbnailQueue: ThumbnailJob[] = [];
import {isActive, subscribeActivity} from "../ui/activity";

let thumbnailActive = 0;

/** Wake queued thumbnail loads again once the window is back in front. */
subscribeActivity(() => {
    if (isActive()) pumpThumbnails();
});

/** Stores a loaded URL and drops the least recently used one past the budget. */
function rememberThumbnail(url: string) {
    thumbnailReady.delete(url);
    thumbnailReady.set(url, true);

    while (thumbnailReady.size > ThumbnailReadyLimit) {
        const oldest = thumbnailReady.keys().next().value;

        if (oldest === undefined) break;

        thumbnailReady.delete(oldest);
    }
}

/** Starts queued thumbnails while a load slot is free, visible ones before the preload margin. */
function pumpThumbnails() {
    if (!isActive())
        return;

    while (thumbnailActive < ThumbnailLoads && thumbnailQueue.length > 0) {
        let best = 0;

        for (let index = 1; index < thumbnailQueue.length; index++)
            if (thumbnailQueue[index].priority < thumbnailQueue[best].priority)
                best = index;

        startThumbnail(thumbnailQueue.splice(best, 1)[0]);
    }
}

function startThumbnail(job: ThumbnailJob) {
    const image = new Image();
    job.image = image;
    job.started = true;
    thumbnailActive += 1;

    const settle = (ok: boolean) => {
        if (job.settled) return;

        job.settled = true;
        job.image = null;
        thumbnailJobs.delete(job.url);
        thumbnailActive -= 1;
        pumpThumbnails();

        if (!ok) return;

        rememberThumbnail(job.url);
        for (const notify of job.waiters) notify();
    };

    image.decoding = "async";
    image.onload = () => {
        // Wait for the decode too, so the tile's <img> takes over a ready bitmap instead of an
        // empty box for a frame.
        if (typeof image.decode === "function")
            void image.decode().then(() => settle(true), () => settle(image.naturalWidth > 0));
        else
            settle(true);
    };
    image.onerror = () => settle(false);
    image.src = job.url;
}

/** Drops a job nobody is looking at, aborting a fetch in flight and freeing its slot. */
function cancelThumbnail(job: ThumbnailJob) {
    if (job.settled) return;

    job.settled = true;
    thumbnailJobs.delete(job.url);

    if (!job.started) {
        const at = thumbnailQueue.indexOf(job);
        if (at >= 0) thumbnailQueue.splice(at, 1);
        return;
    }

    const image = job.image;
    job.image = null;

    if (image) {
        image.onload = null;
        image.onerror = null;
        image.src = "";
    }

    thumbnailActive -= 1;
    pumpThumbnails();
}

/**
 * Asks for one thumbnail URL and calls onReady once its pixels are decoded. Duplicate requests share
 * one load; the visible tiles have the lowest priority number and win the slots first.
 */
function subscribeThumbnail(url: string, priority: number, onReady: () => void): () => void {
    if (thumbnailReady.has(url)) {
        rememberThumbnail(url);
        return () => {};
    }

    let job = thumbnailJobs.get(url);

    if (!job) {
        job = {
            url,
            priority,
            image: null,
            waiters: new Set(),
            started: false,
            settled: false,
            cancel: 0,
        };
        thumbnailJobs.set(url, job);
        thumbnailQueue.push(job);
    } else if (priority < job.priority)
        job.priority = priority;

    if (job.cancel !== 0) {
        window.clearTimeout(job.cancel);
        job.cancel = 0;
    }

    job.waiters.add(onReady);
    pumpThumbnails();

    return () => {
        if (!job.waiters.delete(onReady) || job.waiters.size > 0 || job.settled) return;

        // Defer by a turn so StrictMode's replay of the effect does not abort a load it is about
        // to subscribe to again.
        job.cancel = window.setTimeout(() => {
            job.cancel = 0;
            if (job.waiters.size === 0) cancelThumbnail(job);
        }, 0);
    };
}

/** The loopback URL for one thumbnail request. */
function thumbnailUrl(base: string, path: string, size: number, version: number): string {
    // Vector and AVIF files are drawn by the web view itself: the shell's thumbnail provider paints
    // them onto an opaque canvas, so what should be transparent comes out black.
    const lower = path.toLowerCase();

    if (lower.endsWith(".svg") || lower.endsWith(".avif") || lower.endsWith(".apng")) {
        const extension = lower.slice(lower.lastIndexOf("."));
        return `${base}/media?path=${encodeURIComponent(path)}&v=${version}&ext=${encodeURIComponent(extension)}`;
    }

    return `${base}/thumb?path=${encodeURIComponent(path)}&size=${size}&v=${version}-${ThumbnailRevision}`;
}

/**
 * A loopback URL for the shell thumbnail, or null until its pixels are decoded. The hook keeps
 * only a few images in flight and drops a request when its tile scrolls away, so rows in view are
 * not stuck behind thumbnails for rows already gone; callers keep drawing their fallback icon while
 * this is null.
 *
 * Vector and AVIF pictures skip the shell: its thumbnail provider paints them onto an opaque
 * canvas, so a transparent drawing comes back on black. The web view draws those files itself,
 * transparency and all, and a vector stays sharp at any tile size. Everything else - including the
 * PSD, TGA, DDS, HDR and EXR formats the app decodes itself - comes from the thumbnail server.
 */
export function useThumbnail(path: string | null, size = 128, version = 0, priority = 0): string | null {
    const [base, setBase] = useState<string | null>(thumbnailBase);

    useEffect(() => {
        if (!path || base !== null) return;

        let alive = true;
        void dataBase().then((value) => {
            if (alive) setBase(value);
        });

        return () => {
            alive = false;
        };
    }, [path, base]);

    const url = !path || !base ? null : thumbnailUrl(base, path, size, version);
    const [ready, setReady] = useState<string | null>(null);

    useEffect(() => {
        if (!url) {
            setReady(null);
            return;
        }

        return subscribeThumbnail(url, priority, () => setReady(url));
    }, [url, priority]);

    if (!url) return null;

    return thumbnailReady.has(url) || ready === url ? url : null;
}

/**
 * A loopback URL for the original media file, for a video or audio element. The server supports
 * byte ranges, so seeking and progressive playback work without loading the whole file.
 */
export function useMediaUrl(path: string | null, version = 0, extension = ""): string | null {
    const [base, setBase] = useState<string | null>(thumbnailBase);

    useEffect(() => {
        if (!path || base !== null) return;

        let alive = true;
        void dataBase().then((value) => {
            if (alive) setBase(value);
        });

        return () => {
            alive = false;
        };
    }, [path, base]);

    if (!path || !base) return null;

    const ext = extension ? `&ext=${encodeURIComponent(extension)}` : "";
    return `${base}/media?path=${encodeURIComponent(path)}&v=${version}${ext}`;
}

/** A PNG rendered by the isolated PDF helper; the web view never receives the PDF itself. */
export function usePdfPreview(path: string | null, version = 0): string | null {
    const [base, setBase] = useState<string | null>(thumbnailBase);

    useEffect(() => {
        if (!path || base !== null) return;

        let alive = true;
        void dataBase().then((value) => {
            if (alive) setBase(value);
        });

        return () => {
            alive = false;
        };
    }, [path, base]);

    if (!path || !base) return null;

    return `${base}/pdf?path=${encodeURIComponent(path)}&v=${version}`;
}