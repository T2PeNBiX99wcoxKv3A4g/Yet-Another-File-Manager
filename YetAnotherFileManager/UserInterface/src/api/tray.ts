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

/** Pushes the main window's tray state and whether the tray window should be visible. */
export async function syncTrayWindow(visible: boolean, state: TrayState): Promise<void> {
    if (!Native.available)
        return;

    await Native.request("tray.sync", {visible, state});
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
