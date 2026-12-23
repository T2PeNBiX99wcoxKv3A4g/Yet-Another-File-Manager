import {useSyncExternalStore} from "react";
import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {onPing} from "../api/notifications";

let hostActive = true;
let active = true;
let installed = false;
const listeners = new Set<(active: boolean) => void>();
const pausedMedia = new Set<HTMLMediaElement>();

function pauseMedia() {
    for (const element of document.querySelectorAll<HTMLMediaElement>("video, audio")) {
        if (!element.paused && !element.ended) {
            pausedMedia.add(element);
            element.pause();
        }
    }
}

function resumeMedia() {
    for (const element of pausedMedia) {
        if (element.isConnected)
            void element.play().catch(() => undefined);
    }

    pausedMedia.clear();
}

function apply(next: boolean) {
    document.documentElement.classList.toggle("app-inactive", !next);

    if (active === next) return;

    active = next;

    if (active) resumeMedia();
    else pauseMedia();

    for (const listener of [...listeners])
        listener(active);
}

function sync() {
    apply(hostActive);
}

/**
 * Pauses animations, media and background work when the host says the window is in the background.
 * The host decides focus so an open picker keeps the main window active; in a plain browser the
 * page's own visibility is the fallback.
 */
export function installActivity() {
    if (installed) return;

    installed = true;

    if (!Native.available) {
        const syncVisibility = () => {
            hostActive = !document.hidden;
            sync();
        };

        document.addEventListener("visibilitychange", syncVisibility);
        syncVisibility();
        return;
    }

    window.addEventListener("focus", () => {
        // Focus is visible evidence that the window is back, even if a stale inactive ping or a
        // lost resume message left the CSS loop gate and preview loading paused.
        resumeActivity();
        Native.send({type: "app.focus", payload: {focused: true}});
    });
    window.addEventListener("blur", () => {
        Native.send({type: "app.focus", payload: {focused: false}});
    });
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) resumeActivity();
    });
    window.addEventListener("pointerdown", () => resumeActivity(), true);
    window.addEventListener("pointerover", () => {
        if (document.documentElement.classList.contains("app-inactive"))
            resumeActivity();
    }, {passive: true});

    onPing<{ active?: boolean }>("app.activity", (data) => {
        hostActive = data?.active !== false;
        sync();
    });

    Native.send({type: "app.focus", payload: {focused: document.hasFocus()}});
    apply(true);
}

export function isActive(): boolean {
    return active;
}

/**
 * The host has resumed this page to show the window; clear a stale inactive mark at once rather
 * than waiting for the activity ping that follows the page-ready handshake.
 */
export function resumeActivity() {
    hostActive = true;
    apply(true);
}

export function subscribeActivity(listener: (active: boolean) => void): () => void {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
}

const getActivity = () => active;

export function useActivity(): boolean {
    return useSyncExternalStore(subscribeActivity, getActivity, getActivity);
}
