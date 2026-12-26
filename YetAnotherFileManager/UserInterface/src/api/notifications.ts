import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/**
 * The host announces a change with a ping that carries no data. The payload waits in the host's
 * journal; every listener asks for what came after its cursor, so a busy folder never pushes its
 * rows through the window's message channel and several components can follow one event type.
 */
interface PingItem {
    seq: number;
    json: string;
}

interface PingPage {
    version?: number;
    items?: PingItem[];
}

type Listener = (payload: unknown) => void;

const listeners = new Map<string, Set<Listener>>();
const cursors = new Map<string, number>();
const draining = new Set<string>();
const again = new Set<string>();
const subscriptions = new Map<string, () => void>();

/** Reads the queue once, so a burst of pings cannot run the same payload twice. */
async function drain(type: string): Promise<void> {
    if (!Native.available) return;

    if (draining.has(type)) {
        again.add(type);
        return;
    }

    draining.add(type);

    try {
        const since = cursors.get(type) ?? 0;
        const page = await Native.request<PingPage>("app.ping.pending", {type, since});

        // The only listener was removed while the request was in flight. Leave the cursor where
        // it was so a listener added next still receives these payloads from the host journal.
        if ((listeners.get(type)?.size ?? 0) === 0)
            return;

        cursors.set(type, page.version ?? since);

        for (const item of page.items ?? []) {
            let payload: unknown;

            try {
                payload = JSON.parse(item.json);
            } catch {
                continue;
            }

            for (const listener of [...(listeners.get(type) ?? [])]) {
                try {
                    listener(payload);
                } catch {
                    // One handler failing must not stop the others.
                }
            }
        }
    } catch {
        // The host may be restarting; the next ping retries from the same cursor.
    } finally {
        draining.delete(type);

        if (again.delete(type))
            void drain(type);
    }
}

/** Reads every subscribed queue again, so pings missed while the page was covered catch up. */
function drainAll(): void {
    for (const type of [...listeners.keys()])
        void drain(type);
}

let wakeInstalled = false;

/**
 * A window that regains focus or visibility reads the host journal again: while it was covered or
 * hidden the renderer may not have received the pings that announced changes in the meantime.
 */
function installWakeDrain(): void {
    if (wakeInstalled || typeof window === "undefined") return;

    wakeInstalled = true;

    const wake = () => {
        if (typeof document !== "undefined" && document.hidden) return;
        if (Native.available) drainAll();
    };

    window.addEventListener("focus", wake);
    if (typeof document !== "undefined")
        document.addEventListener("visibilitychange", wake);
}

/**
 * Follows one kind of ping. The returned function removes the listener; the payloads are pulled
 * from the host and handed to every listener of that type.
 */
export function onPing<T>(type: string, listener: (payload: T) => void): () => void {
    let set = listeners.get(type);

    if (!set) {
        set = new Set();
        listeners.set(type, set);
    }

    const entry: Listener = (payload) => listener(payload as T);
    set.add(entry);

    if (!subscriptions.has(type) && Native.available) {
        subscriptions.set(type, Native.on((event) => {
            if ((event as { type?: string }).type === type)
                void drain(type);
        }));
    }

    // Fetch whatever was queued before this listener existed.
    installWakeDrain();
    if (set.size === 1)
        void drain(type);

    return () => {
        set.delete(entry);

        if (set.size > 0)
            return;

        listeners.delete(type);
        subscriptions.get(type)?.();
        subscriptions.delete(type);
    };
}
