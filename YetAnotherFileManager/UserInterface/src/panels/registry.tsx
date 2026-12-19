import type {ComponentType} from "react";
import {
    ClockIcon,
    CloudIcon,
    DriveIcon,
    FolderIcon,
    GlobeIcon,
    HeartIcon,
    ServerIcon,
    StarIcon,
    TerminalIcon,
} from "../components/Icons";
import {DrivesPanel} from "../components/overview/bodies/DrivesPanel";
import {FavoritesPanel} from "../components/overview/bodies/FavoritesPanel";
import {FolderPanel} from "../components/overview/bodies/FolderPanel";
import {FrequentPanel} from "../components/overview/bodies/FrequentPanel";
import {QuickPanel} from "../components/overview/bodies/QuickPanel";
import {RecentPanel} from "../components/overview/bodies/RecentPanel";
import {SharePanel} from "../components/overview/bodies/SharePanel";
import {StorageLocationsPanel} from "../components/overview/bodies/StorageLocationsPanel";
import {SshPanel} from "../components/overview/bodies/SshPanel";
import {FrequentActions, FolderActions, RecentActions, SshActions} from "../components/overview/PanelActions";
import {DrivesSidebarPanel} from "../components/sidebar/bodies/DrivesSidebarPanel";
import {FavoritesSidebarPanel} from "../components/sidebar/bodies/FavoritesSidebarPanel";
import {FolderSidebarPanel} from "../components/sidebar/bodies/FolderSidebarPanel";
import {FrequentSidebarPanel} from "../components/sidebar/bodies/FrequentSidebarPanel";
import {QuickSidebarPanel} from "../components/sidebar/bodies/QuickSidebarPanel";
import {RecentSidebarPanel} from "../components/sidebar/bodies/RecentSidebarPanel";
import {ShareSidebarPanel} from "../components/sidebar/bodies/ShareSidebarPanel";
import {StorageLocationsSidebarPanel} from "../components/sidebar/bodies/StorageLocationsSidebarPanel";
import {SshSidebarPanel} from "../components/sidebar/bodies/SshSidebarPanel";
import {
    AddablePanelKinds,
    AddablePanelKindsFor,
    DefaultPanels,
    DefaultPanelsFor,
    DefaultPinnedPanels,
    DefaultPinnedPanelsFor,
    DefaultTitles,
    KnownPanels,
    KnownPanelsFor,
    PanelCatalog,
    panelAvailableOn,
    type PanelKind,
    type PanelMetadata,
} from "./catalog";
import type {Panel} from "./types";

export {
    AddablePanelKinds,
    AddablePanelKindsFor,
    DefaultPanels,
    DefaultPanelsFor,
    DefaultPinnedPanels,
    DefaultPinnedPanelsFor,
    DefaultTitles,
    KnownPanels,
    KnownPanelsFor,
    PanelCatalog,
    panelAvailableOn,
    type PanelKind,
    type PanelMetadata,
};

interface PanelComponents {
    icon: ComponentType<{size?: number}>;
    overviewBody: ComponentType<{panel: Panel}>;
    overviewActions?: ComponentType<{panel: Panel}>;
    sidebarBody: ComponentType<{panel: Panel}>;
}

const Components: Record<PanelKind, PanelComponents> = {
    quick: {
        icon: FolderIcon,
        overviewBody: QuickPanel,
        sidebarBody: QuickSidebarPanel,
    },
    recent: {
        icon: ClockIcon,
        overviewBody: RecentPanel,
        overviewActions: RecentActions,
        sidebarBody: RecentSidebarPanel,
    },
    frequent: {
        icon: StarIcon,
        overviewBody: FrequentPanel,
        overviewActions: FrequentActions,
        sidebarBody: FrequentSidebarPanel,
    },
    drives: {
        icon: DriveIcon,
        overviewBody: DrivesPanel,
        sidebarBody: DrivesSidebarPanel,
    },
    folder: {
        icon: FolderIcon,
        overviewBody: FolderPanel,
        overviewActions: FolderActions,
        sidebarBody: FolderSidebarPanel,
    },
    share: {
        icon: ServerIcon,
        overviewBody: SharePanel,
        sidebarBody: ShareSidebarPanel,
    },
    favorites: {
        icon: HeartIcon,
        overviewBody: FavoritesPanel,
        sidebarBody: FavoritesSidebarPanel,
    },
    network: {
        icon: GlobeIcon,
        overviewBody: StorageLocationsPanel,
        sidebarBody: StorageLocationsSidebarPanel,
    },
    cloud: {
        icon: CloudIcon,
        overviewBody: StorageLocationsPanel,
        sidebarBody: StorageLocationsSidebarPanel,
    },
    wsl: {
        icon: TerminalIcon,
        overviewBody: StorageLocationsPanel,
        sidebarBody: StorageLocationsSidebarPanel,
    },
    ssh: {
        icon: TerminalIcon,
        overviewBody: SshPanel,
        overviewActions: SshActions,
        sidebarBody: SshSidebarPanel,
    },
};

/** One complete panel definition: catalog metadata plus its overview and sidebar components. */
export interface PanelDefinition extends PanelMetadata {
    kind: PanelKind;
    icon: ComponentType<{size?: number}>;
    overviewBody: ComponentType<{panel: Panel}>;
    overviewActions?: ComponentType<{panel: Panel}>;
    sidebarBody: ComponentType<{panel: Panel}>;
}

export const PanelRegistry: Record<PanelKind, PanelDefinition> = Object.fromEntries(
    KnownPanels.map((kind): [PanelKind, PanelDefinition] => [
        kind,
        {kind, ...PanelCatalog[kind], ...Components[kind]},
    ]),
) as Record<PanelKind, PanelDefinition>;

/** The definition for a panel kind, falling back to folder for anything unknown. */
export function getPanelDefinition(kind: string): PanelDefinition {
    return PanelRegistry[kind as PanelKind] ?? PanelRegistry.folder;
}

/** Panel definitions offered in the overview's Add Panel menu. */
export const AddablePanels: PanelDefinition[] = AddablePanelKinds.map((kind) => PanelRegistry[kind]);

/** Add Panel menu entries allowed on one platform. */
export function AddablePanelsFor(platform?: string): PanelDefinition[] {
    return AddablePanelKindsFor(platform).map((kind) => PanelRegistry[kind]);
}
