import type {LocalizationKey} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {ViewMode} from "./types";

/**
 * The non-visual declaration of one panel kind. Components live in the registry; keeping this
 * metadata pure lets layout migration and tests run without loading the React tree.
 */
export interface PanelMetadata {
    /** i18n key for the panel's default title. */
    title: LocalizationKey;
    /** i18n key in the Add Panel menu; defaults to the title. */
    addLabel?: LocalizationKey;
    /** Position in the Add Panel menu, so the menu order follows its own arrangement. */
    addOrder?: number;
    /** Position in the default overview layout; undefined keeps a kind out of the default layout. */
    defaultOrder?: number;
    /** Platforms that may show and add this kind; undefined means every platform. */
    platforms?: readonly PanelPlatform[];
    /** Whether the kind can be added from the overview's Add Panel menu. */
    addable: boolean;
    /** Whether the panel is pinned to the sidebar by default. */
    defaultPinned: boolean;
    /** The body draws its own scroll frame instead of the shared Scroller. */
    selfFramed?: boolean;
    /** The panel head offers its own list icon and grid tile sizes. */
    resizable?: boolean;
    /** View mode a new panel of this kind starts with; list when omitted. */
    defaultView?: ViewMode;
}

export type PanelPlatform = "windows" | "linux" | "macos";

/** One entry per panel kind; its key is the kind stored in the layout. */
const metadata = {
    quick: {
        title: "quick_access",
        addOrder: 0,
        defaultOrder: 0,
        defaultView: "grid",
        addable: true,
        defaultPinned: true,
    },
    recent: {
        title: "recent",
        addOrder: 1,
        defaultOrder: 2,
        addable: true,
        defaultPinned: true,
    },
    frequent: {
        title: "frequent",
        addOrder: 2,
        defaultOrder: 1,
        addable: true,
        defaultPinned: true,
    },
    drives: {
        title: "drives",
        addLabel: "this_pc",
        addOrder: 3,
        defaultOrder: 3,
        addable: true,
        defaultPinned: true,
    },
    folder: {
        title: "folder_2",
        addOrder: 6,
        addable: true,
        defaultPinned: false,
        selfFramed: true,
        resizable: true,
    },
    share: {
        title: "shared",
        addOrder: 4,
        defaultOrder: 8,
        addable: true,
        defaultPinned: false,
    },
    favorites: {
        title: "favorites",
        addOrder: 5,
        defaultOrder: 9,
        addable: true,
        defaultPinned: false,
    },
    network: {
        title: "network",
        addOrder: 7,
        defaultOrder: 4,
        addable: true,
        defaultPinned: false,
    },
    cloud: {
        title: "cloud",
        addOrder: 8,
        defaultOrder: 5,
        addable: true,
        defaultPinned: false,
    },
    wsl: {
        title: "wsl",
        addOrder: 9,
        defaultOrder: 6,
        platforms: ["windows"],
        addable: true,
        defaultPinned: false,
    },
    ssh: {
        title: "ssh",
        addOrder: 10,
        defaultOrder: 7,
        addable: true,
        defaultPinned: false,
    },
} as const satisfies Record<string, PanelMetadata>;

/** Every panel kind the registry knows; derived from the metadata keys. */
export type PanelKind = keyof typeof metadata;

export const PanelCatalog = metadata as Record<PanelKind, PanelMetadata>;

/** The metadata for a panel kind, falling back to folder for anything unknown. */
export function getPanelMetadata(kind: string): PanelMetadata {
    return PanelCatalog[kind as PanelKind] ?? PanelCatalog.folder;
}

/** Panel kinds that can be stored in the layout, in catalog order. */
export const KnownPanels: PanelKind[] = Object.keys(metadata) as PanelKind[];

/** Panel kinds in the default overview layout, in their default order. */
export const DefaultPanels: PanelKind[] = KnownPanels
    .filter((kind) => PanelCatalog[kind].defaultOrder !== undefined)
    .sort((left, right) => (PanelCatalog[left].defaultOrder ?? 0) - (PanelCatalog[right].defaultOrder ?? 0));

/** The title key each panel kind falls back to when the user has not renamed it. */
export const DefaultTitles = Object.fromEntries(
    KnownPanels.map((kind): [PanelKind, LocalizationKey] => [kind, PanelCatalog[kind].title]),
) as Record<PanelKind, LocalizationKey>;

/** Panel kinds pinned to the sidebar out of the box, in default layout order. */
export const DefaultPinnedPanels: PanelKind[] = DefaultPanels
    .filter((kind) => PanelCatalog[kind].defaultPinned);

/** Panel kinds offered in the overview's Add Panel menu, in menu order. */
export const AddablePanelKinds: PanelKind[] = KnownPanels
    .filter((kind) => PanelCatalog[kind].addable)
    .sort((left, right) =>
        (PanelCatalog[left].addOrder ?? Number.MAX_SAFE_INTEGER)
        - (PanelCatalog[right].addOrder ?? Number.MAX_SAFE_INTEGER));

/** Whether a panel kind is allowed on the host platform; undefined keeps every kind for tests. */
export function panelAvailableOn(kind: PanelKind, platform?: string): boolean {
    const platforms = PanelCatalog[kind].platforms;
    if (!platforms || platform === undefined)
        return true;

    const wanted = platform.toLowerCase();
    return platforms.some((item) => item === wanted);
}

/** Panel kinds that exist on a platform, in catalog order. */
export function KnownPanelsFor(platform?: string): PanelKind[] {
    return KnownPanels.filter((kind) => panelAvailableOn(kind, platform));
}

/** Default overview layout for a platform, in its default order. */
export function DefaultPanelsFor(platform?: string): PanelKind[] {
    return DefaultPanels.filter((kind) => panelAvailableOn(kind, platform));
}

/** Panel kinds pinned to the sidebar out of the box on a platform. */
export function DefaultPinnedPanelsFor(platform?: string): PanelKind[] {
    return DefaultPinnedPanels.filter((kind) => panelAvailableOn(kind, platform));
}

/** Add Panel menu entries for a platform, in menu order. */
export function AddablePanelKindsFor(platform?: string): PanelKind[] {
    return AddablePanelKinds.filter((kind) => panelAvailableOn(kind, platform));
}
