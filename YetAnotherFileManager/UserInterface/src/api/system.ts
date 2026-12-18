import {type AppInfo, Native, type TrayStatus} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {onPing} from "./notifications";

// The build, tray and update clients come from the shared bridge; the messages this app adds
// itself (memory, the yafm:// registration and the startup modes) stay here.
export {
    cancelUpdateDownload,
    checkForUpdates as checkUpdate,
    getUpdateStatus,
    installUpdate,
    onUpdateChangelog,
    onUpdateProgress,
    openLogsFolder,
    openReleasesPage as openReleasePage,
    openUrl,
    startUpdateDownload,
    type TrayStatus,
    type UpdateAck,
    type UpdateCheck,
    type UpdatePhase,
    type UpdateProgress,
} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

export type {AppInfo};

/** How long the footer waits for the host's build answer before asking again. */
const AppInfoTimeoutMs = 4_000;

let cachedAppInfo: AppInfo | null = null;
let appInfoRequest: Promise<AppInfo> | null = null;

/** Seeds the shared `app.info` cache from an `app.bootstrap` reply. */
export function seedAppInfo(info: AppInfo): void {
    if (info.platform === "web")
        return;

    cachedAppInfo = info;
    appInfoRequest = Promise.resolve(info);
}

/**
 * Reads the version, platform and debug flag from the desktop host. Without a host the shared
 * browser stub is returned; with one, the answer is shared so the footer, rounded corners and
 * picker never issue duplicate `app.info` requests. A short deadline lets callers retry a request
 * that was lost while the window was still starting instead of leaving the footer stuck.
 */
export async function getAppInfo(): Promise<AppInfo> {
    if (!Native.available)
        return {version: "dev", platform: "web", logDirectory: "", rounded: false, debug: false};

    if (cachedAppInfo)
        return cachedAppInfo;

    appInfoRequest ??= Native.request<AppInfo>("app.info", undefined, AppInfoTimeoutMs)
        .then((info) => {
            // A browser stub is not a desktop answer; keep retrying through the next caller.
            if (info.platform !== "web") {
                cachedAppInfo = info;
                return info;
            }

            appInfoRequest = null;
            return info;
        }, (error) => {
            appInfoRequest = null;
            throw error;
        });

    return await appInfoRequest;
}

export interface MemoryUsage {
    /** Bytes the managed heap holds right now. */
    managed: number;
    /** Bytes this process has committed, including native allocations. */
    private: number;
    /** Bytes currently resident in RAM, which is what the task manager shows. */
    workingSet: number;
    /** Bytes of RAM the runtime believes it can use, for the percentage. */
    available: number;
}

const EmptyMemory: MemoryUsage = {managed: 0, private: 0, workingSet: 0, available: 0};

/** What the application process uses, in bytes. The webview keeps its own numbers. */
export async function getMemory(): Promise<MemoryUsage> {
    if (!Native.available) return EmptyMemory;

    return await Native.request<MemoryUsage>("app.memory");
}

/** Collects and hands memory back to the system, then reports what is left. */
export async function trimMemory(): Promise<MemoryUsage> {
    if (!Native.available) return EmptyMemory;

    return await Native.request<MemoryUsage>("app.memory.trim");
}

/** Freezes the page for a moment so the webview gives back renderer memory. Windows only. */
export async function releaseWebViewMemory(): Promise<boolean> {
    if (!Native.available) return false;

    const data = await Native.request<{ ok: boolean }>("app.memory.webview");
    return data.ok === true;
}

/** Opens the folder the app writes its crash dumps to, beside the logs. */
export async function openCrashDumpsFolder(): Promise<void> {
    if (!Native.available) return;

    await Native.request("app.openCrashDumps");
}

/**
 * The clipboard's text, or an empty string when it holds none. The interface's own paste menu reads
 * it here rather than through the web view, which refuses a clipboard read without a permission the
 * app never asks for.
 */
export async function readClipboard(): Promise<string> {
    if (!Native.available)
        return await navigator.clipboard.readText().catch(() => "");

    const data = await Native.request<{ text: string | null }>("clipboard.read").catch(() => null);

    return data?.text ?? "";
}

/** Whether the shell opens yafm:// links with this copy, and where the entry points. */
export interface SchemeStatus {
    registered: boolean;
    pathMatches: boolean;
    registeredPath: string | null;
}

export const EmptyScheme: SchemeStatus = {registered: false, pathMatches: false, registeredPath: null};

/** Reads the current user's yafm:// registration without changing it. */
export async function getScheme(): Promise<SchemeStatus> {
    if (!Native.available) return EmptyScheme;

    return await Native.request<SchemeStatus>("app.scheme");
}

/** Registers or unregisters yafm:// for the current user, and answers with what is stored. */
export async function setScheme(enabled: boolean): Promise<SchemeStatus> {
    if (!Native.available) return EmptyScheme;

    return await Native.request<SchemeStatus>("app.scheme.set", {enabled});
}

/**
 * How the app is registered to start with the user's session. This app offers more than the
 * shared startup client (a logon task and a systemd unit as well as the Startup shortcut), so the
 * mode travels with the answer.
 */
export interface StartupStatus {
    supported: boolean;
    mode: "none" | "shortcut" | "task";
    active: boolean;
    error: string | null;
}

const EmptyStartup: StartupStatus = {supported: false, mode: "none", active: false, error: null};

let cachedStartup: StartupStatus | null = null;
let cachedTray: TrayStatus | null = null;

/** Seeds the startup and tray answers from an `app.bootstrap` reply. */
export function seedStartupStatus(status: StartupStatus): void {
    cachedStartup = status;
}

export function seedTrayStatus(status: TrayStatus): void {
    cachedTray = status;
}

/** Reads the startup entry without changing anything. */
export async function getStartup(): Promise<StartupStatus> {
    if (!Native.available) return EmptyStartup;

    if (cachedStartup) {
        const value = cachedStartup;
        cachedStartup = null;
        return value;
    }

    return await Native.request<StartupStatus>("app.startup");
}

/** Whether the host has a notification-area tray icon right now. */
export async function getTrayStatus(): Promise<TrayStatus> {
    if (!Native.available) return {available: false};

    if (cachedTray) {
        const value = cachedTray;
        cachedTray = null;
        return value;
    }

    return await Native.request<TrayStatus>("app.tray");
}

/** Creates or removes the chosen startup mechanism and returns what the host really has. */
export async function setStartup(mode: "none" | "shortcut" | "task"): Promise<StartupStatus> {
    if (!Native.available) return EmptyStartup;

    return await Native.request<StartupStatus>("app.startup.set", {mode});
}

/** Follows the tray's state when it becomes known after a late tray start or fails to start. */
export function onTrayChanged(listener: (status: TrayStatus) => void): () => void {
    return onPing<TrayStatus>("app.tray.changed", listener);
}
