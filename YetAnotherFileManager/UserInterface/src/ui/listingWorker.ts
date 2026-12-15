/**
 * The main-thread side of the shared listing worker. One module worker serves every client (the
 * focused file list and the window's quick search); a constructor refusal or runtime error marks the
 * worker failed and notifies the clients so they stay on the synchronous path.
 */

import type {ListingQuerySpec, ListingSnapshotPayload} from "./listingKeys";
import type {ListingWorkerReply, ListingWorkerRequest} from "./listingProtocol";

/** Below this many entries the synchronous path is already instant; above it the worker takes over. */
export const ListingWorkerThreshold = 8_000;

export interface ListingWorkerResult {
    generation: number;
    request: number;
    order: Uint32Array;
    matched: Uint8Array;
}

export interface ListingWorkerClient {
    snapshot(generation: number, data: ListingSnapshotPayload): void;

    append(generation: number, data: ListingSnapshotPayload): void;

    query(generation: number, request: number, spec: ListingQuerySpec): void;

    dispose(): void;
}

interface ClientHandler {
    onReply: (result: ListingWorkerResult) => void;
    onFailed: () => void;
}

let worker: Worker | null = null;
let workerFailed = false;
let nextClient = 1;
const handlers = new Map<number, ClientHandler>();

/** True while a worker may still be created or is alive; false after any fatal worker error. */
export function listingWorkerSupported(): boolean {
    return !workerFailed && typeof Worker !== "undefined";
}

function failWorker(): void {
    workerFailed = true;
    const current = worker;
    worker = null;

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

    const waiting = [...handlers.values()];
    handlers.clear();

    for (const handler of waiting)
        handler.onFailed();
}

function ensureWorker(): Worker | null {
    if (worker)
        return worker;
    if (workerFailed || typeof Worker === "undefined")
        return null;

    try {
        // Vite sees this literal form and bundles the worker as its own module chunk.
        const created = new Worker(new URL("./listing.worker.ts", import.meta.url), {type: "module"});

        created.onmessage = (event: MessageEvent<ListingWorkerReply>) => {
            const message = event.data;
            if (!message || typeof message.client !== "number")
                return;

            const handler = handlers.get(message.client);
            if (!handler)
                return;

            if (message.type === "result") {
                handler.onReply({
                    generation: message.generation,
                    request: message.request,
                    order: message.order,
                    matched: message.matched,
                });
            } else if (message.type === "error") {
                handlers.delete(message.client);
                handler.onFailed();
            }
        };
        created.onerror = () => failWorker();
        created.onmessageerror = () => failWorker();
        worker = created;
        return created;
    } catch {
        // A custom scheme or older engine can refuse module workers; every caller stays synchronous.
        workerFailed = true;
        return null;
    }
}

/** Registers one client with the shared worker, or null when no worker can be used. */
export function createListingWorkerClient(onReply: (result: ListingWorkerResult) => void,
                                           onFailed: () => void): ListingWorkerClient | null {
    const active = ensureWorker();
    if (!active)
        return null;

    const id = nextClient++;
    handlers.set(id, {onReply, onFailed});
    let alive = true;

    const post = (message: ListingWorkerRequest) => {
        if (!alive)
            return;

        try {
            worker?.postMessage(message);
        } catch {
            failWorker();
        }
    };

    return {
        snapshot: (generation, data) => post({type: "snapshot", client: id, generation, data}),
        append: (generation, data) => post({type: "append", client: id, generation, data}),
        query: (generation, request, spec) => post({type: "query", client: id, generation, request, spec}),
        dispose: () => {
            if (!alive)
                return;

            alive = false;
            handlers.delete(id);

            if (worker) {
                const message: ListingWorkerRequest = {type: "dispose", client: id};

                try {
                    worker.postMessage(message);
                } catch {
                    // The worker is already gone; nothing else to release.
                }
            }
        },
    };
}
