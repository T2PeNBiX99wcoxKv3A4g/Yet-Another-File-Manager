import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** One entry mirrored to the file tray window. */
export interface TrayItemState {
    path: string;
    name: string;
    isDirectory: boolean;
}

/** The tray content the main window mirrors to its own floating window. */
export interface TrayState {
    items: TrayItemState[];
    clipboardItems: TrayItemState[];
    clipboardMove: boolean;
    currentDirectory: string;
}

/** An action the tray window asks the main window to carry out. */
export interface TrayAction {
    type: "add" | "remove" | "clear" | "close" | "copy" | "transfer" | "drag-active";
    paths?: string[];
    target?: string;
    move?: boolean;
}

let syncQueued: {visible: boolean; state: TrayState} | null = null;
let syncRunning = false;
let syncTask: Promise<void> = Promise.resolve();

/**
 * Pushes the main window's tray state and whether the tray window should be visible. Only the
 * newest request is kept and requests run one at a time, so an older visible=true request can
 * never arrive after a newer visible=false and bring a closed tray window back.
 */
export function syncTrayWindow(visible: boolean, state: TrayState): Promise<void> {
    if (!Native.available)
        return Promise.resolve();

    syncQueued = {visible, state};
    if (syncRunning)
        return syncTask;

    syncRunning = true;
    syncTask = (async () => {
        try {
            while (syncQueued) {
                const next = syncQueued;
                syncQueued = null;

                try {
                    await Native.request("tray.sync", next);
                } catch {
                    // The next state change sends the latest state again.
                }
            }
        } finally {
            syncRunning = false;
        }
    })();
    return syncTask;
}

/** Waits until the state the main window last sent has been applied by the host. */
export function traySyncIdle(): Promise<void> {
    return syncTask;
}

/** Whether the host's tray window is really shown, or null when the host cannot answer. */
export async function getTrayVisible(): Promise<boolean | null> {
    if (!Native.available)
        return null;

    try {
        const data = await Native.request<{ok?: boolean}>("tray.visible");
        return typeof data?.ok === "boolean" ? data.ok : null;
    } catch {
        return null;
    }
}

/** Tells the host the tray page is mounted and listening, so it can push the current state. */
export async function trayReady(): Promise<void> {
    if (!Native.available)
        return;

    await Native.request("tray.ready");
}

/** Follows state pushes from the host. */
export function onTrayState(listener: (state: TrayState) => void): () => void {
    if (!Native.available)
        return () => undefined;

    return Native.on((message) => {
        const event = message as {type?: string; data?: unknown};
        if (event.type !== "tray.state" || event.data === null || typeof event.data !== "object")
            return;

        listener(event.data as TrayState);
    });
}

/** Sends a tray interaction back to the main window that owns the state and operations. */
export async function sendTrayAction(action: TrayAction): Promise<void> {
    if (!Native.available)
        return;

    await Native.request("tray.action", action);
}

/** Asks the host window to match the height of the rendered tray panel. */
export async function resizeTrayWindow(height: number): Promise<void> {
    if (!Native.available)
        return;

    await Native.request("tray.resize", {height});
}
