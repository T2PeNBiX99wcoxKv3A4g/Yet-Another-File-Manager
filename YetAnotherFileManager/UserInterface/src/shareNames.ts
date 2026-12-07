import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {useSyncExternalStore} from "react";
import {getSharePeers} from "./api/share";
import type {ShareNames} from "./shareLocation";

/**
 * The names the devices offering shared folders gave them, read once and then kept current from the
 * pairing notices. A location carries ids, so every place that draws a location asks here for the
 * name to show; the ids stay where they belong — in the path.
 */
let names: ShareNames = {};
let started = false;
const listeners = new Set<() => void>();

function publish(next: ShareNames) {
    names = next;

    for (const listener of listeners)
        listener();
}

async function load() {
    const peers = await getSharePeers();
    const next: ShareNames = {};

    for (const peer of peers)
        for (const share of peer.shares)
            next[`${peer.id}/${share.id}`] = {device: peer.name, share: share.name};

    publish(next);
}

/** Reads the catalogue once, then again whenever a pairing or a share changes. */
function start() {
    if (started) return;

    started = true;
    void load().catch(() => undefined);

    Native.on((event) => {
        if ((event as { type?: string }).type === "share.peers")
            void load().catch(() => undefined);
    });
}

function subscribe(listener: () => void) {
    start();
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
}

const snapshot = () => names;

/** The share names known right now; re-renders when a device publishes a different catalogue. */
export function useShareNames(): ShareNames {
    return useSyncExternalStore(subscribe, snapshot);
}
