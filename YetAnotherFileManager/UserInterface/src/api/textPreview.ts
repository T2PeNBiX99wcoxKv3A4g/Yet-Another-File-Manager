import {useEffect, useState} from "react";
import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {isActive, subscribeActivity} from "../ui/activity";

/** The first part of a text file, or why it cannot be shown as text. */
export interface TextPreview {
    text: string | null;
    truncated: boolean;
    error: string | null;
    binary?: boolean;
}

/** Reads a text file for the details pane; the host refuses binary data. */
export async function previewText(path: string): Promise<TextPreview> {
    if (!Native.available)
        return {text: null, truncated: false, error: "Text previews need the desktop app.", binary: false};

    return await Native.request<TextPreview>("fs.preview.text", {path});
}

/** Reads only the opening bytes of a text file for a grid tile. */
export async function previewTextSnippet(path: string): Promise<TextPreview> {
    if (!Native.available)
        return {text: null, truncated: false, error: "Text previews need the desktop app.", binary: false};

    return await Native.request<TextPreview>("fs.preview.textSnippet", {path});
}

/**
 * Grid snippets are small, so only a few reads run at once and visible tiles win the slots. A tile
 * that scrolls out before its read starts leaves the queue; a read already in flight still fills the
 * cache so scrolling back does not ask again.
 */
const SnippetLoads = 4;
const SnippetCacheLimit = 1024;
const snippetCache = new Map<string, string | null>();

interface SnippetJob {
    key: string;
    path: string;
    priority: number;
    waiters: Set<(text: string | null) => void>;
    started: boolean;
    settled: boolean;
    cancel: number;
}

const snippetJobs = new Map<string, SnippetJob>();
const snippetQueue: SnippetJob[] = [];
let snippetActive = 0;

subscribeActivity(() => {
    if (isActive()) pumpSnippets();
});

function snippetKey(path: string, version: number): string {
    return `${version}\u0000${path}`;
}

function readSnippet(key: string): string | null | undefined {
    if (!snippetCache.has(key))
        return undefined;

    const value = snippetCache.get(key) ?? null;
    snippetCache.delete(key);
    snippetCache.set(key, value);
    return value;
}

function rememberSnippet(key: string, text: string | null) {
    snippetCache.delete(key);
    snippetCache.set(key, text);

    while (snippetCache.size > SnippetCacheLimit) {
        const oldest = snippetCache.keys().next().value;

        if (oldest === undefined)
            break;

        snippetCache.delete(oldest);
    }
}

function snippetResult(result: TextPreview): { cache: boolean; text: string | null } {
    if (result.error != null)
        return {cache: false, text: null};

    return typeof result.text === "string" && result.text.length > 0
        ? {cache: true, text: result.text}
        : {cache: true, text: null};
}

function pumpSnippets() {
    if (!isActive())
        return;

    while (snippetActive < SnippetLoads && snippetQueue.length > 0) {
        let best = 0;

        for (let index = 1; index < snippetQueue.length; index++)
            if (snippetQueue[index].priority < snippetQueue[best].priority)
                best = index;

        startSnippet(snippetQueue.splice(best, 1)[0]);
    }
}

function startSnippet(job: SnippetJob) {
    job.started = true;
    snippetActive += 1;

    void previewTextSnippet(job.path).then((result) => {
        const value = snippetResult(result);

        if (value.cache)
            rememberSnippet(job.key, value.text);

        settleSnippet(job, value.text);
    }, () => settleSnippet(job, null));
}

function settleSnippet(job: SnippetJob, text: string | null) {
    if (job.settled)
        return;

    job.settled = true;
    if (snippetJobs.get(job.key) === job)
        snippetJobs.delete(job.key);

    snippetActive -= 1;
    pumpSnippets();

    for (const notify of job.waiters)
        notify(text);
}

function cancelSnippet(job: SnippetJob) {
    if (job.settled || job.started)
        return;

    job.settled = true;
    snippetJobs.delete(job.key);

    const at = snippetQueue.indexOf(job);
    if (at >= 0)
        snippetQueue.splice(at, 1);
}

function subscribeSnippet(key: string, path: string, priority: number,
                          onReady: (text: string | null) => void): () => void {
    const cached = readSnippet(key);
    if (cached !== undefined) {
        onReady(cached);
        return () => {};
    }

    let job = snippetJobs.get(key);

    if (!job) {
        job = {
            key,
            path,
            priority,
            waiters: new Set(),
            started: false,
            settled: false,
            cancel: 0,
        };
        snippetJobs.set(key, job);
        snippetQueue.push(job);
    } else if (priority < job.priority)
        job.priority = priority;

    if (job.cancel !== 0) {
        window.clearTimeout(job.cancel);
        job.cancel = 0;
    }

    job.waiters.add(onReady);
    pumpSnippets();

    return () => {
        if (!job.waiters.delete(onReady) || job.waiters.size > 0 || job.settled)
            return;

        // Defer by a turn so StrictMode's replay of the effect does not cancel the read it is about
        // to subscribe to again.
        job.cancel = window.setTimeout(() => {
            job.cancel = 0;
            if (job.waiters.size === 0)
                cancelSnippet(job);
        }, 0);
    };
}

/**
 * The opening text of a file for a grid tile, or null while it loads or when the file is binary.
 * The cache and shared jobs mean two tiles for the same path read it once.
 */
export function useTextSnippet(path: string | null, version = 0, priority = 0): string | null {
    const key = path ? snippetKey(path, version) : null;
    const [ready, setReady] = useState<{ key: string; text: string | null } | null>(null);

    useEffect(() => {
        if (!key || !path) {
            setReady(null);
            return;
        }

        const cached = readSnippet(key);
        if (cached !== undefined) {
            setReady({key, text: cached});
            return;
        }

        setReady(null);
        return subscribeSnippet(key, path, priority, (text) => setReady({key, text}));
    }, [key, path, priority]);

    if (!key)
        return null;

    if (ready?.key === key)
        return ready.text;

    const cached = readSnippet(key);
    return cached === undefined ? null : cached;
}
