import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {readCborBody} from "./cbor";
import type {VisitEntry} from "./files";

export type {VisitEntry} from "./files";
import {dataBase} from "./icons";

/** Every place opened in a tab, newest first; the host keeps the list in its database. */
export async function listVisits(): Promise<VisitEntry[]> {
    const base = await dataBase();

    if (base) {
        try {
            const response = await fetch(`${base}/visits`, {cache: "no-cache"});
            if (response.ok) return parseVisits(await readCborBody(response));
        } catch {
            // A host without the route falls back to the bridge below.
        }
    }

    if (!Native.available) return [];

    const data = await Native.request<{ entries: VisitEntry[] }>("fs.visits");
    return data.entries;
}

/** Forgets the visit history. */
export async function clearVisits(): Promise<void> {
    if (!Native.available) return;

    await Native.request("fs.visits.clear");
}

function parseVisits(value: unknown): VisitEntry[] {
    if (!Array.isArray(value)) return [];

    const entries: VisitEntry[] = [];

    for (const item of value) {
        if (!Array.isArray(item) || item.length < 4) continue;

        const [path, name, isDirectory, at] = item;

        if (typeof path !== "string" || typeof name !== "string"
            || typeof isDirectory !== "boolean" || typeof at !== "number")
            continue;

        entries.push({path, name, isDirectory, at});
    }

    return entries;
}
