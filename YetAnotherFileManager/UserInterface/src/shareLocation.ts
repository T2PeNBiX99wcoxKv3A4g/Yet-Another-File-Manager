/**
 * The shape of a shared folder's location. Kept apart from the native bridge so the window can read
 * a name out of a location — and test that it does — without a running host.
 */

const ShareScheme = "yafm://share/";

/** Whether a tab location points into another device's shared folder. */
export function isShareLocation(value: string): boolean {
    return value.toLowerCase().startsWith(ShareScheme);
}

export interface ShareLocation {
    deviceId: string;
    shareId: string;
    path: string;
}

export function parseShareLocation(value: string): ShareLocation | null {
    if (!isShareLocation(value)) return null;

    const [deviceId, shareId, ...segments] = value.slice(ShareScheme.length).split("/");

    if (!deviceId || !shareId) return null;

    return {
        deviceId: decodeURIComponent(deviceId),
        shareId: decodeURIComponent(shareId),
        path: segments.map(decodeURIComponent).join("/"),
    };
}

/** Builds a tab location for a remote folder; every segment is encoded. */
export function shareLocation(deviceId: string, shareId: string, path = ""): string {
    const base = `${ShareScheme}${encodeURIComponent(deviceId)}/${encodeURIComponent(shareId)}`;
    const clean = path.split("/").filter(Boolean).map(encodeURIComponent).join("/");

    return clean.length > 0 ? `${base}/${clean}` : base;
}

/** What a shared folder is called on this device, as the device that offers it named it. */
export interface ShareName {
    device: string;
    share: string;
}

/** Keyed by `<device id>/<share id>`, the same pair a location carries. */
export type ShareNames = Record<string, ShareName>;

/**
 * The name to draw for a location: the share's own name, then the folder below it — "Downloads" for
 * the share itself and "Downloads/Kipfel" for a folder inside it. Null when the location is local,
 * so the caller keeps its own way of naming a folder.
 */
export function shareTitle(location: string, known: ShareNames): string | null {
    const parsed = parseShareLocation(location);
    if (!parsed) return null;

    // Until the catalogue arrives the id is all there is, which is also what the tab showed before.
    const root = known[`${parsed.deviceId}/${parsed.shareId}`]?.share ?? parsed.shareId;
    const below = parsed.path.split("/").filter(Boolean).join("/");

    return below.length > 0 ? `${root}/${below}` : root;
}
