import {createContext, useContext} from "react";
import type {DragEvent, MouseEvent} from "react";
import type {Drive, Place, RecentEntry} from "../../api/files";
import type {AppSettings} from "../../api/settings";
import type {Panel, PanelSizes} from "../../panels/types";
import type {ContextMenuItem} from "../ContextMenu";

export interface IconEditorState {
    kind: "panel" | "place";
    id: string;
}

export interface PlaceRenameState {
    path: string;
    name: string;
}

export interface DriveRenameState {
    drive: Drive;
    label: string;
}

export interface PlaceDropHandlers {
    draggable: boolean;
    onDragOver: (event: DragEvent) => void;
    onDragStart: (event: DragEvent) => void;
    onDrop: (event: DragEvent) => void;
}

/** State and actions the overview panel chrome and bodies share. */
export interface OverviewPanelContextValue {
    places: Place[];
    drives: Drive[];
    recent: RecentEntry[];
    recentLimit: number;
    homePath: string;
    platform?: string;
    historyVersion: number;
    visibilityVersion: number;
    settings: AppSettings | null;
    editing: boolean;
    readOnly: boolean;
    selectCards: boolean;
    selectedPath: string | null;
    panelSizes: Record<string, PanelSizes>;
    iconEditor: IconEditorState | null;
    placeRename: PlaceRenameState | null;
    driveRename: DriveRenameState | null;
    pickCard: (path: string, isDirectory?: boolean) => boolean;
    openCardMenu: (event: MouseEvent<HTMLElement>, path: string, isDirectory: boolean,
                   extraItems?: ContextMenuItem[]) => void;
    save: (patch: Partial<AppSettings>) => Promise<void>;
    onOpen: (path: string, newTab?: boolean) => void;
    onSelectionChange?: (paths: string[]) => void;
    onPick?: (path: string) => void;
    onRecentCleared: () => void;
    onHistoryChanged?: () => void;
    onPlacesChanged: (places: Place[]) => void;
    setIconEditor: (value: IconEditorState | null) => void;
    isPlaceIconOpen: (path: string) => boolean;
    setPlaceIcon: (path: string, icon: string | null) => Promise<void>;
    setPlaceRename: (value: PlaceRenameState | null) => void;
    renamePlaceName: (path: string, name: string) => Promise<void>;
    setDriveRename: (value: DriveRenameState | null) => void;
    startDriveRename: (drive: Drive) => void;
    applyDriveRename: () => Promise<void>;
    addPlace: (panel: Panel) => Promise<void>;
    removePlace: (panel: Panel, path: string) => Promise<void>;
    placeDrop: (panel: Panel, target: string) => PlaceDropHandlers;
}

export const OverviewPanelContext = createContext<OverviewPanelContextValue | null>(null);

export function useOverviewPanel(): OverviewPanelContextValue {
    const value = useContext(OverviewPanelContext);

    if (!value)
        throw new Error("Overview panel components must be rendered inside OverviewView.");

    return value;
}
