import {Log} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/**
 * Lightweight timing for the startup and folder-open paths. Everything is gated behind
 * `yafmPerf=1` in the page URL or `localStorage` (or the bootstrap `info.perf` flag), so a normal
 * run pays only a boolean check. Enable it together with the backend's `YAFM_PERF=1` environment
 * variable to line up frontend and backend timings; see `docs/performance.md`.
 */

export interface FolderOpenTrace {
    path: string;
    startedAt: number;
    metaAt: number;
    pageAt: number;
    paintedAt: number;
    total: number;
    rows: number;
    startup: boolean;
    logged: boolean;
}

interface StartupTiming {
    origin: number;
    bootstrapStartedAt: number;
    firstMetaLogged: boolean;
    firstPageLogged: boolean;
    firstPaintLogged: boolean;
}

const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now());

function detectEnabled(): boolean {
    if (typeof window === "undefined")
        return false;

    try {
        const flag = new URLSearchParams(window.location?.search ?? "").get("yafmPerf");
        if (flag === "1" || flag === "true")
            return true;
    } catch {
        // A non-standard location object simply has no query string to read.
    }

    try {
        if (typeof localStorage !== "undefined" && localStorage.getItem("yafmPerf") === "1")
            return true;
    } catch {
        // Storage may be unavailable in a sandboxed or private context.
    }

    return (window as {__yafmPerfEnabled?: boolean}).__yafmPerfEnabled === true;
}

let enabled = detectEnabled();
const marks = new Map<string, number>();
const records: Record<string, unknown>[] = [];
const startup: StartupTiming = {
    origin: now(),
    bootstrapStartedAt: 0,
    firstMetaLogged: false,
    firstPageLogged: false,
    firstPaintLogged: false,
};
const openTraces = new Map<string, FolderOpenTrace>();
const TraceLimit = 16;
const RecordLimit = 64;

function round(ms: number): number {
    return Math.round(ms * 10) / 10;
}

function pathKey(path: string): string {
    return path.replace(/\//g, "\\").toLowerCase();
}

function mark(name: string): number {
    const at = now();
    marks.set(name, at);

    if (typeof performance !== "undefined" && typeof performance.mark === "function")
        performance.mark(`yafm.${name}`);

    return at;
}

function record(kind: string, context: Record<string, unknown>): void {
    records.push({kind, at: round(now() - startup.origin), ...context});

    while (records.length > RecordLimit)
        records.shift();

    Log.info(`perf.${kind}`, context);
}

function rememberTrace(trace: FolderOpenTrace): void {
    if (trace.path)
        openTraces.set(pathKey(trace.path), trace);

    while (openTraces.size > TraceLimit) {
        const oldest = openTraces.keys().next().value;

        if (oldest === undefined)
            break;

        openTraces.delete(oldest);
    }
}

export interface YafmPerf {
    readonly enabled: boolean;
    readonly marks: ReadonlyMap<string, number>;
    readonly records: readonly Record<string, unknown>[];
    readonly folderTraces: ReadonlyMap<string, FolderOpenTrace>;

    setEnabled(value: boolean): void;

    mark(name: string): void;

    measure(name: string, start: string, end?: string): number;
}

export const perf: YafmPerf = {
    get enabled() {
        return enabled;
    },
    get marks() {
        return marks;
    },
    get records() {
        return records;
    },
    get folderTraces() {
        return openTraces;
    },
    setEnabled(value) {
        enabled = value;
    },
    mark(name) {
        if (enabled)
            mark(name);
    },
    measure(name, start, end) {
        if (!enabled)
            return 0;

        const from = marks.get(start);
        const to = end ? marks.get(end) : now();

        if (from === undefined || to === undefined)
            return 0;

        if (typeof performance !== "undefined" && typeof performance.measure === "function") {
            try {
                if (end && marks.has(end))
                    performance.measure(`yafm.${name}`, `yafm.${start}`, `yafm.${end}`);
                else
                    performance.measure(`yafm.${name}`, `yafm.${start}`);
            } catch {
                // Older engines may reject a measure over marks they did not record.
            }
        }

        return round(to - from);
    },
};

if (typeof window !== "undefined")
    (window as unknown as {__yafmPerf?: YafmPerf}).__yafmPerf = perf;

export function isPerfEnabled(): boolean {
    return enabled;
}

export function enablePerf(): void {
    enabled = true;
}

export function perfStartupBootstrapStart(): void {
    if (!enabled)
        return;

    startup.bootstrapStartedAt = mark("startup.bootstrap.start");
}

export function perfStartupBootstrapDone(ok: boolean): void {
    if (!enabled)
        return;

    const at = mark("startup.bootstrap.done");
    const from = startup.bootstrapStartedAt || startup.origin;
    record("startup.bootstrap", {ms: round(at - from), ok});
}

export function perfBeginFolderOpen(path: string): FolderOpenTrace | undefined {
    if (!enabled)
        return undefined;

    const startedAt = now();
    const trace: FolderOpenTrace = {
        path,
        startedAt,
        metaAt: 0,
        pageAt: 0,
        paintedAt: 0,
        total: 0,
        rows: 0,
        startup: startedAt - startup.origin < 10_000,
        logged: false,
    };

    rememberTrace(trace);
    return trace;
}

export function perfMarkFolderMeta(trace: FolderOpenTrace | undefined, path: string, total: number): void {
    if (!enabled || !trace)
        return;

    if (path && trace.path !== path) {
        trace.path = path;
        rememberTrace(trace);
    } else if (path) {
        rememberTrace(trace);
    }

    if (total > 0 || trace.total === 0)
        trace.total = total;

    if (trace.metaAt)
        return;

    trace.metaAt = now();
    mark("folder.meta");

    if (trace.startup && !startup.firstMetaLogged) {
        startup.firstMetaLogged = true;
        record("startup.listing.meta", {
            path: trace.path || path,
            total: trace.total,
            sinceStartMs: round(trace.metaAt - startup.origin),
            fromOpenMs: round(trace.metaAt - trace.startedAt),
        });
    }
}

export function perfMarkFolderPage(trace: FolderOpenTrace | undefined, path: string, rows: number,
                                   total: number): void {
    if (!enabled || !trace)
        return;

    if (path && trace.path !== path) {
        trace.path = path;
        rememberTrace(trace);
    } else if (path) {
        rememberTrace(trace);
    }

    if (trace.pageAt) {
        trace.total = total;
        return;
    }

    trace.pageAt = now();
    trace.rows = rows;
    trace.total = total;
    mark("folder.page");

    if (trace.startup && !startup.firstPageLogged) {
        startup.firstPageLogged = true;
        record("startup.listing.page", {
            path: trace.path || path,
            rows,
            total,
            sinceStartMs: round(trace.pageAt - startup.origin),
            metaToPageMs: round(trace.pageAt - (trace.metaAt || trace.startedAt)),
        });
    }
}

/** Called once the list has committed and painted rows for the newest open folder trace. */
export function perfFolderPainted(path: string, rows: number, total?: number): void {
    if (!enabled)
        return;

    const key = pathKey(path);
    const trace = openTraces.get(key);

    if (!trace || trace.logged || !trace.metaAt || !trace.pageAt)
        return;

    const at = mark("folder.paint");
    trace.paintedAt = at;
    trace.rows = rows;
    if (total !== undefined)
        trace.total = total;
    trace.logged = true;

    record("folder.open", {
        path: trace.path || path,
        rows: trace.rows,
        total: trace.total,
        navToMetaMs: round(trace.metaAt - trace.startedAt),
        metaToPageMs: round(trace.pageAt - trace.metaAt),
        pageToPaintMs: round(at - trace.pageAt),
        totalMs: round(at - trace.startedAt),
    });

    if (trace.startup && !startup.firstPaintLogged) {
        startup.firstPaintLogged = true;
        record("startup.firstPaint", {
            path: trace.path || path,
            rows: trace.rows,
            total: trace.total,
            sinceStartMs: round(at - startup.origin),
            pageToPaintMs: round(at - trace.pageAt),
        });
    }

    openTraces.delete(key);
}
