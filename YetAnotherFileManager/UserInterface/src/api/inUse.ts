import {useEffect, useState} from "react";
import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {isActive, subscribeActivity} from "../ui/activity";

/** One program holding a path open, as the host's process walk reported it. */
export interface InUseProcess {
    name: string;
    id: number;
    path: string;
}

/** One path the host reported as held open, with the programs holding it. */
export interface InUseEntry {
    path: string;
    directory: boolean;
    processes: InUseProcess[];
}

interface InUsePayload {
    entries?: InUseEntry[];
}

/** A listener is told the new answer; an empty list means the path is free again. */
export type InUseListener = (processes: InUseProcess[]) => void;

/** How long a batch waits for the rest of a screen's rows before it is sent. */
export const InUseDebounceMs = 200;

/** How long an answer stays fresh; subscribed paths are asked again once it runs out. */
export const InUseTtlMs = 3000;

/** Most paths one `fs.inuse` request carries; a bigger viewport is split into queued batches. */
export const InUseBatchSize = 64;

const CacheLimit = 2048;

interface CachedUse {
    processes: InUseProcess[];
    at: number;
}

/**
 * Paths are cache keys exactly as the listing spells them: Windows paths are case-insensitive on
 * disk, but the host echoes back the string it was given, and two spellings of one path are still
 * one file's different request strings. Keeping them apart avoids rewriting names the list shows.
 */
const cache = new Map<string, CachedUse>();

const listeners = new Map<string, Set<InUseListener>>();
const queued = new Set<string>();
const inFlightPaths = new Set<string>();

let generation = 0;
let inFlight = false;
let flushTimer: ReturnType<typeof setTimeout> | null = null;
let refreshTimer: ReturnType<typeof setTimeout> | null = null;

function cancelFlush() {
    if (flushTimer === null) return;

    clearTimeout(flushTimer);
    flushTimer = null;
}

function cancelRefresh() {
    if (refreshTimer === null) return;

    clearTimeout(refreshTimer);
    refreshTimer = null;
}

/** Drops pending work and makes any request already in flight stale. */
function stopWork() {
    generation += 1;
    inFlight = false;
    inFlightPaths.clear();
    queued.clear();
    cancelFlush();
    cancelRefresh();
}

function scheduleFlush() {
    if (flushTimer !== null || !Native.available || !isActive() || listeners.size === 0) return;

    flushTimer = setTimeout(() => {
        flushTimer = null;
        void flushInUse();
    }, InUseDebounceMs);
}

/** Keeps a periodic refresh alive while something is subscribed, waking at the earliest expiry. */
function ensureRefreshTimer() {
    if (refreshTimer !== null || !Native.available || !isActive() || listeners.size === 0) return;

    let delay = InUseTtlMs;
    const now = Date.now();

    for (const path of listeners.keys()) {
        const cached = cache.get(path);
        if (!cached) continue;

        const remaining = Math.max(0, InUseTtlMs - (now - cached.at));
        if (remaining < delay) delay = remaining;
    }

    refreshTimer = setTimeout(refreshSubscriptions, delay);
}

function refreshSubscriptions() {
    refreshTimer = null;
    if (!Native.available || !isActive() || listeners.size === 0) return;

    for (const path of listeners.keys())
        if (!inFlightPaths.has(path)) queued.add(path);

    scheduleFlush();
}

function sameProcesses(a: InUseProcess[], b: InUseProcess[]): boolean {
    return a.length === b.length && a.every((process, index) =>
        process.name === b[index].name && process.id === b[index].id && process.path === b[index].path);
}

function normalizeProcesses(value: unknown): InUseProcess[] {
    if (!Array.isArray(value)) return [];

    const processes: InUseProcess[] = [];

    for (const item of value) {
        if (!item || typeof item !== "object") continue;

        const {name, id, path} = item as Partial<InUseProcess>;
        if (typeof name !== "string" || name.length === 0 || typeof id !== "number" || !Number.isFinite(id))
            continue;

        processes.push({name, id, path: typeof path === "string" ? path : ""});
    }

    return processes;
}

function rememberInUse(path: string, processes: InUseProcess[], at: number) {
    cache.delete(path);
    cache.set(path, {processes, at});

    while (cache.size > CacheLimit) {
        const oldest = cache.keys().next().value;

        if (oldest === undefined) break;

        cache.delete(oldest);
    }
}

function notify(path: string, processes: InUseProcess[]) {
    const current = listeners.get(path);
    if (!current) return;

    for (const listener of [...current]) listener(processes);
}

async function flushInUse() {
    flushTimer = null;
    if (!Native.available || !isActive() || listeners.size === 0) {
        queued.clear();
        return;
    }

    if (inFlight) return;

    const batch: string[] = [];

    for (const path of [...queued]) {
        queued.delete(path);
        if (!listeners.has(path)) continue;

        batch.push(path);
        if (batch.length >= InUseBatchSize) break;
    }

    if (batch.length === 0) {
        if (queued.size > 0) scheduleFlush();
        ensureRefreshTimer();
        return;
    }

    const token = generation;
    const wanted = new Set(batch);
    inFlight = true;
    for (const path of batch) inFlightPaths.add(path);

    let payload: InUsePayload | null = null;

    try {
        payload = await Native.request<InUsePayload>("fs.inuse", {paths: batch});
    } catch {
        // A missing or failed endpoint simply means no marks, never an error banner or log spam.
        payload = null;
    }

    // The window went away or the last subscriber left while this was on the wire.
    if (token !== generation) return;

    inFlight = false;
    inFlightPaths.clear();

    const now = Date.now();
    const returned = new Map<string, InUseProcess[]>();
    const entries = Array.isArray(payload?.entries) ? payload.entries : [];

    for (const entry of entries) {
        if (!entry || typeof entry.path !== "string" || !wanted.has(entry.path)) continue;

        returned.set(entry.path, normalizeProcesses(entry.processes));
    }

    for (const path of batch) {
        const processes = returned.get(path) ?? [];
        const previous = cache.get(path);

        // A path the host no longer lists was closed; its old mark must not stick around.
        rememberInUse(path, processes, now);

        if (!previous || !sameProcesses(previous.processes, processes))
            notify(path, processes);
    }

    if (queued.size > 0) {
        cancelFlush();
        void flushInUse();
    } else {
        ensureRefreshTimer();
    }
}

subscribeActivity((active) => {
    if (!active) {
        stopWork();
        return;
    }

    if (!Native.available || listeners.size === 0) return;

    // Whatever was visible while the window was away is asked for again on return.
    for (const path of listeners.keys())
        if (!inFlightPaths.has(path)) queued.add(path);

    scheduleFlush();
});

/** Subscribes one path to the shared batch; the listener only fires when the answer changes. */
export function subscribeInUse(path: string, listener: InUseListener): () => void {
    let current = listeners.get(path);

    if (!current) {
        current = new Set();
        listeners.set(path, current);
    }

    current.add(listener);

    if (Native.available && isActive()) {
        const cached = cache.get(path);

        if (!cached || Date.now() - cached.at >= InUseTtlMs) {
            if (!inFlightPaths.has(path)) queued.add(path);
            scheduleFlush();
        } else {
            ensureRefreshTimer();
        }
    }

    let stopped = false;

    return () => {
        if (stopped) return;

        stopped = true;

        const set = listeners.get(path);
        if (!set) return;

        set.delete(listener);
        if (set.size > 0) return;

        listeners.delete(path);
        queued.delete(path);

        if (listeners.size === 0) {
            stopWork();
            return;
        }

        if (queued.size === 0) cancelFlush();
    };
}

/** The last answer for a path without asking again, or null when none has arrived. */
export function peekInUse(path: string): InUseProcess[] | null {
    if (!Native.available) return null;

    return cache.get(path)?.processes ?? null;
}

/**
 * The processes holding one path open, or null when none do. Only callers that are mounted near
 * the viewport should enable it; a null path or disabled hook leaves no subscription behind.
 */
export function useInUse(path: string | null, enabled = true): InUseProcess[] | null {
    const activePath = enabled ? path : null;
    const [state, setState] = useState<{ path: string; processes: InUseProcess[] } | null>(() => {
        if (!activePath) return null;

        const cached = peekInUse(activePath);
        return cached && cached.length > 0 ? {path: activePath, processes: cached} : null;
    });

    useEffect(() => {
        if (!activePath) {
            setState(null);
            return;
        }

        const cached = peekInUse(activePath);
        setState(cached && cached.length > 0 ? {path: activePath, processes: cached} : null);

        return subscribeInUse(activePath, (processes) => {
            setState(processes.length > 0 ? {path: activePath, processes} : null);
        });
    }, [activePath]);

    if (!activePath || state?.path !== activePath || state.processes.length === 0) return null;

    return state.processes;
}

export interface InUseSummary {
    /** Primary process name, plus `+N` when other programs also hold the path. */
    label: string;
    /** One line per process with its PID, and the executable path below it when known. */
    title: string;
}

/**
 * Compacts the list for a badge and spells every holder out for its tooltip. Repeat entries for
 * one process are dropped; several PIDs of the same program stay separate lines but count as one
 * program in the badge label.
 */
export function inUseSummary(processes: InUseProcess[], formatPid: (id: number) => string = (id) => `PID ${id}`): InUseSummary {
    const seen = new Set<string>();
    const unique: InUseProcess[] = [];
    const names = new Set<string>();

    for (const process of processes) {
        if (!process.name) continue;

        const key = `${process.name}\u0000${process.id}\u0000${process.path}`;
        if (seen.has(key)) continue;

        seen.add(key);
        unique.push(process);
        names.add(process.name);
    }

    const [primary = "", ...rest] = [...names];
    const label = rest.length > 0 ? `${primary} +${rest.length}` : primary;
    const title = unique.map((process) => {
        const line = `${process.name} (${formatPid(process.id)})`;
        return process.path ? `${line}\n${process.path}` : line;
    }).join("\n");

    return {label, title};
}

/** Drops every cached answer and subscription; tests call it between cases. */
export function resetInUse() {
    stopWork();
    cache.clear();
    listeners.clear();
}
