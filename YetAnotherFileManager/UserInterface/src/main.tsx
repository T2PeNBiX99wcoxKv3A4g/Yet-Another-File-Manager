import {lazy, StrictMode, Suspense} from "react";
import {createRoot} from "react-dom/client";
import "./globals.scss";
// Self-hosted so the interface does not depend on whatever the OS happens to have installed.
// Latin subsets only — the CJK faces stay system fonts, they are far too large to bundle.
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import App from "./App";
import {LocalizationProvider, seedLocalization} from "./Localization";
import {systemPrefersDark} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {getPickerRequest} from "./api/picker";
import {loadBootstrap, type AppBootstrapPayload} from "./api/bootstrap";
import {getSettingDefaults, primeBootstrapSettings, primeSettingDefaults} from "./api/settings";
import {seedAppInfo, seedStartupStatus, seedTrayStatus} from "./api/system";
import {enablePerf} from "./api/perf";
import {applyShortcutDefaults} from "./shortcuts";
import {applyTimeFormat} from "./utils/format";
import {loadStoredState, flushStoredState} from "./storage";
import {installScrollbars} from "./ui/scrollbars";
import {installSmoothScroll} from "./ui/smoothScroll";
import {installActivity} from "./ui/activity";

// The palette is applied again once the settings arrive; this only keeps the first paint from
// flashing the other theme while that reply is still on its way.
document.documentElement.dataset.theme = systemPrefersDark() ? "dark" : "light";

// WebKit needs the prefixed property, and the effect is only worth using when the engine really
// has it: without it the floating panels keep an almost opaque background so text stays readable.
const supportsBackdrop = typeof CSS !== "undefined"
    && (CSS.supports("backdrop-filter", "blur(1px)")
        || CSS.supports("-webkit-backdrop-filter", "blur(1px)"));

document.documentElement.classList.toggle("backdrop-blur", supportsBackdrop);

// Scrollbars are a hint, not a rail: the thumb is an overlay that is only up while the pointer is on
// the bar's own strip or a moment after a scroll, so the page has to be told where that strip is.
// `src/ui/scrollbars.ts` owns the pointer, scroll and drag handling, and paints the overlay.
installScrollbars();

// Media elements and the shared animations pause while the host says the window is in the background.
installActivity();

// A wheel notch is applied by the engine before any script is asked, so the stylesheet's smooth
// rule never reached it and the setting looked like it did nothing. `src/ui/smoothScroll.ts` takes
// the notch over and eases the offset instead, for the same scrollers the overlay draws bars on.
installSmoothScroll();

// A resize is written 200 ms after it stops; a window that closes in between keeps the last value.
window.addEventListener("pagehide", flushStoredState);
// Load the stored panel sizes and preview volume before any module reads them during rendering.
loadStoredState();

const rootElement = document.getElementById("root");
const parameters = new URLSearchParams(window.location.search);
const pickMode = parameters.get("picker");
const trayMode = parameters.get("tray") === "1";
const trayBlur = trayMode && parameters.get("trayBlur") === "1";

if (trayMode) {
    document.documentElement.classList.add("tray-window");
    if (trayBlur)
        document.documentElement.classList.add("tray-blur");
}

// A picker is a separate window with its own pages; a normal launch must not carry it, nor the
// overview and gallery it pulls in.
const PickerWindow = pickMode === "folder" || pickMode === "file" || pickMode === "save"
    ? lazy(() => import("./PickerWindow").then((module) => ({default: module.PickerWindow})))
    : null;

// The file tray is a second window too, but it is a light panel, not another full browser.
const TrayWindow = trayMode
    ? lazy(() => import("./TrayWindow").then((module) => ({default: module.TrayWindow})))
    : null;

// The dialog's own parameters (its type list above all) are too big for a URL, so they come over
// the bridge while the rest of the startup work runs.
const pickRequest = PickerWindow === null
    ? Promise.resolve(null)
    : getPickerRequest().catch(() => null);

/** How long the first paint waits for bootstrap defaults before using the defaults request. */
const BootstrapDefaultsWaitMs = 300;

/** Sentinel for the first-paint wait losing to the defaults fallback. */
const BootstrapTimedOut = Symbol("bootstrap-timeout");

function seedBootstrap(payload: AppBootstrapPayload | null): AppBootstrapPayload | null {
    if (!payload)
        return null;

    try {
        if (payload.info && (payload.info as unknown as {perf?: unknown}).perf === true)
            enablePerf();
        if (payload.defaults)
            primeSettingDefaults(payload.defaults);
        if (payload.settings && payload.defaults)
            primeBootstrapSettings(payload.settings, payload.defaults);
        if (payload.info)
            seedAppInfo(payload.info);
        if (payload.i18n)
            seedLocalization(payload.i18n, payload.settings ? payload.settings.language : undefined);
        if (payload.tray)
            seedTrayStatus(payload.tray);
        if (payload.startup)
            seedStartupStatus(payload.startup);
        return payload;
    } catch {
        return null;
    }
}

function waitForBootstrap(): Promise<AppBootstrapPayload | null | typeof BootstrapTimedOut> {
    return new Promise((resolve) => {
        let settled = false;
        const finish = (outcome: AppBootstrapPayload | null | typeof BootstrapTimedOut) => {
            if (settled)
                return;

            settled = true;
            window.clearTimeout(timer);
            resolve(outcome);
        };
        const timer = window.setTimeout(() => finish(BootstrapTimedOut), BootstrapDefaultsWaitMs);

        // A picker window does not register the bootstrap service, so it skips the call entirely.
        if (PickerWindow === null)
            void loadBootstrap().then((payload) => finish(payload), () => finish(null));
        else
            finish(null);
    });
}

if (rootElement) {
    const start = (request: Awaited<typeof pickRequest>) => {
        createRoot(rootElement).render(
        <StrictMode>
            <LocalizationProvider>
                {TrayWindow !== null
                    ? (
                        <Suspense fallback={null}>
                            <TrayWindow/>
                        </Suspense>
                    )
                    : PickerWindow === null
                    ? <App/>
                    : (
                        <Suspense fallback={null}>
                            <PickerWindow
                                defaultExtension={request?.defaultExtension ?? ""}
                                extensions={request?.extensions ?? []}
                                types={request?.types ?? ""}
                                typeIndex={request?.typeIndex ?? 0}
                                initial={request?.initial ?? ""}
                                initialName={request?.initialName ?? ""}
                                lastExtension={request?.lastExtension ?? ""}
                                mode={pickMode === "folder" ? "folder" : "file"}
                                multiple={request?.multiple ?? false}
                                save={pickMode === "save"}
                            />
                        </Suspense>
                    )}
            </LocalizationProvider>
        </StrictMode>
        );
    };

    // The host owns every default. Apply the ones the modules need synchronously before the
    // first paint, so no component has to carry a copy of them. The whole bootstrap reply must not
    // hold the window: only the defaults it carries are waited for, briefly, before falling back.
    // If the fallback wins, a late bootstrap reply is dropped instead of seeding state over the
    // services the fallback already started.
    const defaults = waitForBootstrap().then((outcome) => {
        if (outcome === BootstrapTimedOut)
            return getSettingDefaults().catch(() => null);

        const payload = seedBootstrap(outcome);
        return payload?.defaults ?? getSettingDefaults().catch(() => null);
    });

    void Promise.all([defaults, pickRequest])
        .then(([defaults, request]) => {
            if (defaults !== null) {
                applyShortcutDefaults(defaults.shortcuts);
                applyTimeFormat(defaults.timeFormat, defaults.timeFormatPattern);
            }

            start(request);
        });
}
