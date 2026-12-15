import type {AppSettings} from "../api/settings";
import type {Panel} from "../panels";
import {samePath} from "../utils/format";

/**
 * Removes a folder from the Quick access panel that shows it, leaving every other setting alone.
 * The current settings are the source of truth, so two removals in a row never restore the first.
 */
export function withoutQuickPlace(settings: AppSettings, panel: Pick<Panel, "id" | "places">, path: string,
                                  fallbackPlaces: string[]): AppSettings {
    if (panel.id === "quick") {
        const current = settings.quickAccess ?? fallbackPlaces;
        const next = current.filter((item) => !samePath(item, path));
        return next.length === current.length ? settings : {...settings, quickAccess: next};
    }

    const current = settings.panelPlaces?.[panel.id] ?? panel.places ?? [];
    const next = current.filter((item) => !samePath(item, path));
    if (next.length === current.length) return settings;

    return {
        ...settings,
        panelPlaces: {
            ...settings.panelPlaces,
            [panel.id]: next,
        },
    };
}
