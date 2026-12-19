import type {ComponentType} from "react";
import type {Panel, PanelKind} from "../../panels";
import {DrivesPanel} from "./bodies/DrivesPanel";
import {FavoritesPanel} from "./bodies/FavoritesPanel";
import {FolderPanel} from "./bodies/FolderPanel";
import {FrequentPanel} from "./bodies/FrequentPanel";
import {QuickPanel} from "./bodies/QuickPanel";
import {RecentPanel} from "./bodies/RecentPanel";
import {SharePanel} from "./bodies/SharePanel";
import {StorageLocationsPanel} from "./bodies/StorageLocationsPanel";
import {FrequentActions, FolderActions, RecentActions} from "./PanelActions";

export interface PanelDefinition {
    body: ComponentType<{panel: Panel}>;
    /** Extra head action rendered beside the title while the overview is not being edited. */
    actions?: ComponentType<{panel: Panel}>;
    /** The body draws its own scroll frame instead of the shared Scroller. */
    selfFramed?: boolean;
    /** The panel head offers its own list icon and grid tile sizes. */
    resizable?: boolean;
}

/** Every panel kind maps to its body and any extra chrome it adds. */
export const PanelRegistry: Record<PanelKind, PanelDefinition> = {
    quick: {body: QuickPanel},
    recent: {body: RecentPanel, actions: RecentActions},
    frequent: {body: FrequentPanel, actions: FrequentActions},
    drives: {body: DrivesPanel},
    share: {body: SharePanel},
    favorites: {body: FavoritesPanel},
    folder: {body: FolderPanel, actions: FolderActions, selfFramed: true, resizable: true},
    network: {body: StorageLocationsPanel},
    cloud: {body: StorageLocationsPanel},
    wsl: {body: StorageLocationsPanel},
};
