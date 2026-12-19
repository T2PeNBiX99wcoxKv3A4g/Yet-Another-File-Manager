import {createContext, useContext} from "react";
import type {KeyboardEvent, MouseEvent} from "react";
import type {LocalizationKey} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {Drive, Place, RecentEntry} from "../../api/files";
import type {AppSettings} from "../../api/settings";
import type {Panel} from "../../panels/types";

export interface PathMenuOptions {
    onOpen: () => void;
    onOpenInNewTab?: () => void;
    /** False for entries where pinning to Favorites is not meaningful, such as a drive. */
    favorite?: boolean;
    /** False for virtual locations such as a shared folder. */
    local?: boolean;
    remove?: {label: LocalizationKey; onSelect: () => void};
}

export type PathMenuEvent = MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>;

export type OpenPathMenu = (event: PathMenuEvent, path: string, isDirectory: boolean,
                           options: PathMenuOptions) => void;

/** State and actions a pinned sidebar panel body shares with the rail around it. */
export interface SidebarPanelContextValue {
    places: Place[];
    drives: Drive[];
    recent: RecentEntry[];
    recentLimit: number;
    settings: AppSettings | null;
    homePath: string;
    currentPath: string;
    showFiles: boolean;
    historyVersion: number;
    onNavigate: (path: string, newTab?: boolean) => void;
    openPathMenu: OpenPathMenu;
    removeQuickPlace: (panel: Pick<Panel, "id" | "places">, path: string) => void;
    onSettingsChanged?: () => void;
}

export const SidebarPanelContext = createContext<SidebarPanelContextValue | null>(null);

export function useSidebarPanel(): SidebarPanelContextValue {
    const value = useContext(SidebarPanelContext);

    if (!value)
        throw new Error("Sidebar panel components must be rendered inside Sidebar.");

    return value;
}
