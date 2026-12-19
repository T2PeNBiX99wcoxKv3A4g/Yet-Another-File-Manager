import type {AppSettings} from "../api/settings";
import {baseName} from "../utils/format";
import {
    DefaultPanelsFor,
    DefaultPinnedPanelsFor,
    getPanelMetadata,
    KnownPanels,
    panelAvailableOn,
    type PanelKind,
} from "./catalog";
import {isLegacyHome, kindOfPanel, panelIdSuffix} from "./helpers";
import type {Panel} from "./model";

/**
 * The panel kinds a build before the storage panels knew. A saved layout without a catalog comes
 * from such a build, so every kind outside this set is a default the upgrade must add.
 */
export const LegacyPanelCatalog: readonly string[] = [
    "quick",
    "recent",
    "frequent",
    "drives",
    "folder",
    "share",
    "favorites",
];

/** Normalizes a stored catalog to the kinds it names, mapping legacy "home" ids to folder. */
function catalogKinds(catalog: readonly string[] | null | undefined): Set<PanelKind> {
    const entries = catalog && catalog.length > 0 ? catalog : LegacyPanelCatalog;

    return new Set(entries.map((id) => kindOfPanel(id)));
}

/**
 * Adds default panel kinds the saved catalog did not know about to a stored layout. Earlier kinds
 * stay exactly as the user left them — including a panel they deleted — while new default kinds
 * slot into the default layout order relative to the entries that are already there.
 */
export function migratePanelIds(
    stored: readonly string[],
    catalog: readonly string[] | null | undefined,
    platform?: string,
): string[] {
    const defaults = DefaultPanelsFor(platform);
    const knownKinds = catalogKinds(catalog);
    const newDefaults = defaults.filter((kind) => !knownKinds.has(kind));
    if (newDefaults.length === 0)
        return [...stored];

    const result = [...stored];
    const presentKinds = new Set(result.map((id) => kindOfPanel(id)));
    const order = new Map<PanelKind, number>(defaults.map((kind, index) => [kind, index]));

    for (const kind of newDefaults) {
        if (presentKinds.has(kind))
            continue;

        const position = order.get(kind) ?? defaults.length;
        const index = result.findIndex((id) => {
            const existing = order.get(kindOfPanel(id));
            return existing !== undefined && existing > position;
        });
        result.splice(index < 0 ? result.length : index, 0, kind);
        presentKinds.add(kind);
    }

    return result;
}

/** True for an id the layout may store: a known kind, a numbered copy, a folder panel or legacy home. */
function isKnownPanelId(id: string): boolean {
    if (id.startsWith("folder:") || isLegacyHome(id)) return true;

    return KnownPanels.some((kind) => kind !== "folder" && (id === kind || id.startsWith(`${kind}:`)));
}

/** Every panel, in order, with its title, view, icon and pin state filled in. */
export function buildPanels(settings: AppSettings | null, homePath = "", platform?: string): Panel[] {
    const stored = settings?.overviewPanels;
    const hidden = settings?.overviewHidden ?? [];
    const source = stored == null
        ? DefaultPanelsFor(platform)
        : migratePanelIds(stored, settings?.overviewPanelCatalog, platform);
    // A stored list is the whole truth: deleting a default panel has to keep it deleted, while
    // panels the host platform cannot show never enter the model.
    const ids = [...new Set(source)].filter((id) => !hidden.includes(id) && isKnownPanelId(id)
        && panelAvailableOn(kindOfPanel(id), platform));
    const titles = settings?.overviewTitles ?? {};
    const views = settings?.overviewViews ?? {};
    const icons = settings?.overviewIcons ?? {};
    // Quick access, frequent folders, recent folders and the drives are in the sidebar by default.
    const pinned: string[] = settings?.overviewPinned ?? DefaultPinnedPanelsFor(platform);

    return ids.map((id) => {
        const kind = kindOfPanel(id);
        const metadata = getPanelMetadata(kind);

        return {
            id,
            kind,
            // A panel saved under the home kind keeps its place in the layout and points at the
            // user's home folder, which is exactly where that kind used to read.
            path: kind === "folder"
                ? isLegacyHome(id) ? homePath || undefined : id.slice("folder:".length)
                : undefined,
            places: kind === "quick" && id !== "quick" ? settings?.panelPlaces?.[id] ?? [] : undefined,
            title: titles[id] ?? defaultTitle(id, kind),
            view: views[id] === "grid" ? "grid" : views[id] === "list" ? "list"
                : (metadata.defaultView ?? "list"),
            icon: icons[id],
            pinned: pinned.includes(id),
        };
    });
}

/** The title a panel falls back to when the user has not renamed it. */
function defaultTitle(id: string, kind: PanelKind): string {
    if (isLegacyHome(id)) return "home";
    if (kind === "folder") return baseName(id.slice("folder:".length)) || id;

    return `${getPanelMetadata(kind).title}${panelIdSuffix(id)}`;
}
