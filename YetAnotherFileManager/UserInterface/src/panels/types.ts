export type ViewMode = "list" | "grid";

/**
 * One block on the overview; several blocks of the same kind are allowed. The kind is a generic so
 * the registry can type panel bodies without depending on the registry's own key union.
 */
export interface Panel<Kind extends string = string> {
    id: string;
    kind: Kind;
    path?: string;
    /** Folders of a manually added Quick access panel; the factory "quick" uses the global places. */
    places?: string[];
    title: string;
    view: ViewMode;
    icon?: string;
    pinned: boolean;
}

/**
 * The sizes one overview panel draws its own folder with. A panel is a glance at a folder rather
 * than the folder itself, so its list icons and tiles are set on the panel: the window-wide view
 * says how a folder opens, this says how a block on the overview shows it.
 */
export interface PanelSizes {
    iconSize: number;
    gridSize: number;
}
