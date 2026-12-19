import type {AppSettings} from "../api/settings";
import {type Place} from "../api/files";
import {baseName, samePath} from "../utils/format";
import type {Panel} from "./types";
import type {PanelKind} from "./registry";

/**
 * The home kind an older build saved is a folder panel now, because a folder panel can already
 * point at any directory. Its ids still have to load, or a layout saved back then would lose the
 * panel; the layout itself is left alone, so the panel also keeps its title and place.
 */
const LegacyHomeKind = "home";

/** True for an id an older build saved as a home panel; it is a folder panel on the user's home now. */
export function isLegacyHome(id: string): boolean {
    return id.split(":")[0] === LegacyHomeKind;
}

/** The kind of a panel id: "quick", "quick:2", "folder:D:\x". */
export function kindOfPanel(id: string): PanelKind {
    if (id.startsWith("folder:") || isLegacyHome(id)) return "folder";

    return id.split(":")[0] as PanelKind;
}

/** "quick:2" → " 2", so the second block is told apart from the first. */
export function panelIdSuffix(id: string): string {
    const parts = id.split(":");
    return parts.length > 1 ? ` ${parts[1]}` : "";
}

/**
 * The folders one Quick access panel shows. The overview draws them as cards or rows and the
 * sidebar as rail entries, but which folders a panel holds is the same question in both, so the
 * answer lives here once. The factory "quick" panel uses the global places.
 */
export function quickItems(panel: Panel, places: Place[], settings: AppSettings | null): Place[] {
    if (panel.id === "quick")
        return places;

    return (panel.places ?? []).map((path) => {
        const known = places.find((place) => samePath(place.path, path));

        return {
            name: settings?.placeNames?.[path] ?? known?.name ?? (baseName(path) || path),
            path,
            kind: "folder",
            icon: known?.icon ?? settings?.placeIcons?.[path] ?? null,
        };
    });
}
