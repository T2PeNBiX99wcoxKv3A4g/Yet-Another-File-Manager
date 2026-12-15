/**
 * The main-thread side of the share page's key derivation. A module worker runs the pure-JS PBKDF2
 * off the UI thread when the browser allows one; a refusal, crash or timeout quietly finishes on
 * the same synchronous path so the password gate always answers.
 */

import {
    shareProof,
    type ShareProofRequest,
    type ShareProofResponse,
} from "./share-crypto";

/** A derivation can legitimately take a while on a slow phone; this only catches a stuck worker. */
const ShareProofTimeoutMs = 120_000;

interface PendingProof {
    request: ShareProofRequest;
    resolve: (proof: string) => void;
    reject: (error: Error) => void;
    timer: ReturnType<typeof setTimeout>;
}

let worker: Worker | null = null;
let workerFailed = false;
let nextId = 1;
const pending = new Map<number, PendingProof>();

function finishSync(entry: PendingProof): void {
    const {password, salt, nonce, iterations} = entry.request;

    try {
        entry.resolve(shareProof(password, salt, nonce, iterations));
    } catch (error) {
        entry.reject(error instanceof Error ? error : new Error(String(error)));
    }
}

function handleMessage(event: MessageEvent<ShareProofResponse>): void {
    const message = event.data;
    if (!message || typeof message.id !== "number")
        return;

    const entry = pending.get(message.id);
    if (!entry)
        return;

    pending.delete(message.id);
    clearTimeout(entry.timer);

    if ("proof" in message && typeof message.proof === "string") {
        entry.resolve(message.proof);
        return;
    }

    // An error reply and a malformed one both finish on the proven synchronous path.
    finishSync(entry);
}

function failWorker(permanent: boolean): void {
    const current = worker;
    worker = null;
    if (permanent)
        workerFailed = true;

    if (current) {
        current.onmessage = null;
        current.onerror = null;
        current.onmessageerror = null;
        try {
            current.terminate();
        } catch {
            // The browser may already have torn the worker down.
        }
    }

    const waiting = [...pending.values()];
    pending.clear();
    for (const entry of waiting) {
        clearTimeout(entry.timer);
        finishSync(entry);
    }
}

function ensureWorker(): Worker | null {
    if (worker)
        return worker;
    if (workerFailed || typeof Worker === "undefined")
        return null;

    try {
        // Vite sees this literal form and bundles the worker as its own module chunk.
        const created = new Worker(new URL("./share-crypto.worker.ts", import.meta.url), {type: "module"});
        created.onmessage = handleMessage;
        created.onerror = () => failWorker(true);
        created.onmessageerror = () => failWorker(true);
        worker = created;
        return created;
    } catch {
        // A custom scheme or older browser can refuse module workers; the page still works in JS.
        workerFailed = true;
        return null;
    }
}

/**
 * Derives the password proof without blocking the page when a worker is available. The synchronous
 * `shareProof` result is the contract: worker proof bytes and encoding are the very same function.
 */
export function deriveShareProof(password: string, salt: string, nonce: string,
                                 iterations: number): Promise<string> {
    const active = ensureWorker();
    if (!active) {
        try {
            return Promise.resolve(shareProof(password, salt, nonce, iterations));
        } catch (error) {
            return Promise.reject(error instanceof Error ? error : new Error(String(error)));
        }
    }

    const request: ShareProofRequest = {id: nextId++, password, salt, nonce, iterations};

    return new Promise<string>((resolve, reject) => {
        const timer = setTimeout(() => {
            if (!pending.delete(request.id))
                return;

            // A worker that missed its deadline is stuck on old work; start fresh next time.
            failWorker(false);
            finishSync({reject, request, resolve, timer});
        }, ShareProofTimeoutMs);

        pending.set(request.id, {reject, request, resolve, timer});

        try {
            active.postMessage(request);
        } catch {
            // A worker that cannot take the message is gone; this request falls back synchronously.
            failWorker(true);
        }
    });
}

/** Drops the page's worker on unmount; anyone still waiting finishes on the synchronous path. */
export function disposeShareCrypto(): void {
    failWorker(false);
}
