import {
    Native,
    type AppInfo,
    type I18nPayload,
    type TrayStatus,
    type UpdateCheck,
} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {AppSettings} from "./settings";
import type {Drive, Place, RecentEntry} from "./files";
import type {StartupStatus} from "./system";
import {perfStartupBootstrapDone, perfStartupBootstrapStart} from "./perf";

/**
 * The initial state the host sends in one `app.bootstrap` reply. Every field keeps the shape of its
 * individual message and stays optional here: a host that failed to answer, or answered only part
 * of the payload, lets each consumer fall back to its existing single call.
 */
export interface AppBootstrapPayload {
    info?: AppInfo;
    settings?: AppSettings;
    defaults?: AppSettings;
    i18n?: I18nPayload;
    tray?: TrayStatus;
    startup?: StartupStatus;
    update?: UpdateCheck | null;
    places?: {places?: Place[]};
    drives?: {drives?: Drive[]};
    recent?: {entries?: RecentEntry[]};
}

const BootstrapTimeoutMs = 6_000;

let bootstrapTask: Promise<AppBootstrapPayload | null> | null = null;
let resolved: AppBootstrapPayload | null = null;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function normalize(raw: unknown): AppBootstrapPayload | null {
    if (!isRecord(raw))
        return null;

    const payload: AppBootstrapPayload = {};
    let recognized = false;

    if (isRecord(raw.info)) {
        payload.info = raw.info as unknown as AppInfo;
        recognized = true;
    }

    if (isRecord(raw.settings)) {
        payload.settings = raw.settings as unknown as AppSettings;
        recognized = true;
    }

    if (isRecord(raw.defaults)) {
        payload.defaults = raw.defaults as unknown as AppSettings;
        recognized = true;
    }

    if (isRecord(raw.i18n) && typeof raw.i18n.locale === "string" && isRecord(raw.i18n.strings)) {
        payload.i18n = raw.i18n as unknown as I18nPayload;
        recognized = true;
    }

    if (isRecord(raw.tray) && typeof raw.tray.available === "boolean") {
        payload.tray = raw.tray as unknown as TrayStatus;
        recognized = true;
    }

    if (isRecord(raw.startup) && typeof raw.startup.mode === "string") {
        payload.startup = raw.startup as unknown as StartupStatus;
        recognized = true;
    }

    if ("update" in raw) {
        payload.update = isRecord(raw.update) ? raw.update as unknown as UpdateCheck : null;
        recognized = true;
    }

    if (isRecord(raw.places) && Array.isArray(raw.places.places)) {
        payload.places = raw.places as AppBootstrapPayload["places"];
        recognized = true;
    }

    if (isRecord(raw.drives) && Array.isArray(raw.drives.drives)) {
        payload.drives = raw.drives as AppBootstrapPayload["drives"];
        recognized = true;
    }

    if (isRecord(raw.recent) && Array.isArray(raw.recent.entries)) {
        payload.recent = raw.recent as AppBootstrapPayload["recent"];
        recognized = true;
    }

    return recognized ? payload : null;
}

/** Asks for the startup state once, sharing the same request with every caller. */
export function loadBootstrap(): Promise<AppBootstrapPayload | null> {
    bootstrapTask ??= (async () => {
        perfStartupBootstrapStart();

        if (!Native.available) {
            resolved = null;
            perfStartupBootstrapDone(false);
            return null;
        }

        try {
            const data = normalize(await Native.request<unknown>("app.bootstrap", undefined, BootstrapTimeoutMs));
            resolved = data;
            perfStartupBootstrapDone(data !== null);
            return data;
        } catch {
            resolved = null;
            perfStartupBootstrapDone(false);
            return null;
        }
    })();

    return bootstrapTask;
}

/** The resolved bootstrap payload once {@link loadBootstrap} has settled, for synchronous state seeds. */
export function bootstrapped(): AppBootstrapPayload | null {
    return resolved;
}
