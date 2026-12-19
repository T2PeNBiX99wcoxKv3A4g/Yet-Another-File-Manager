import {type KeyboardEvent, type RefObject, useEffect, useMemo, useRef, useState} from "react";
import {type LocalizationKey, Native, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {type Drive, type Place, type RecentEntry} from "../api/files";
import {type AppSettings, getSettings, saveSettings} from "../api/settings";
import type {TabKind} from "../tabs";
import {buildPanels} from "../panels/layout";
import type {Panel} from "../panels";
import {getPanelDefinition, type PanelKind} from "../panels/registry";
import {PanelGlyph} from "../panels/glyph";
import {ClockIcon, GearIcon, ImageIcon, OverviewIcon, TrashIcon} from "./Icons";
import {wantsNewTab} from "../shortcuts";
import {normalizePath} from "../utils/format";
import {ContextMenu, type ContextMenuItem} from "./ContextMenu";
import {locationMenuItems, viewMenuItems} from "./EntryMenu";
import {withoutQuickPlace} from "./sidebarSettings";
import {SidebarPanelContext, type OpenPathMenu, type PathMenuEvent} from "./sidebar/context";
import {menuPoint, menuTrigger} from "./sidebar/menu";
import {Aside, Bottom, Glyph, Inner, Item, Label, List, Menu, Sub} from "./sidebar/styles";

interface SidebarProps {
    places: Place[];
    drives: Drive[];
    recent: RecentEntry[];
    recentLimit: number;
    currentPath: string;
    activeKind: TabKind;
    homePath?: string;
    /** Bumped whenever the overview layout changes, so pinned panels follow along. */
    version?: number;
    /** Bumped when the recent or frequent history is cleared. */
    historyVersion?: number;
    /** Built-in pages that have no meaning outside the app, such as the picker omitting Settings. */
    hiddenViews?: TabKind[];
    /** Pinned panels a window cannot show, such as the picker and remote shares. */
    hiddenPanels?: PanelKind[];
    /** The rail, so a shortcut can hand it the keyboard and the arrow keys walk its entries. */
    asideRef?: RefObject<HTMLElement | null>;
    /** The host platform; Windows names the Explorer entry differently. */
    platform?: string;
    /** Normalized favorite paths, so the menu offers Add or Remove. */
    favoritePaths?: string[];
    onAddFavorite?: (paths: string[]) => void;
    onRemoveFavorite?: (paths: string[]) => void;
    /** Called after a sidebar action saved settings, so the window reloads places and layout. */
    onSettingsChanged?: () => void;
    onNavigate: (path: string, newTab?: boolean) => void;
    onOpenView: (kind: Exclude<TabKind, "files">, newTab?: boolean) => void;
}

/**
 * A rail that folds to icons and expands under the pointer. Below the fixed pages it shows the
 * overview panels that were pinned there, each opening in place and pushing the rest down.
 */
export function Sidebar({
                            places,
                            drives,
                            recent,
                            recentLimit,
                            currentPath,
                            activeKind,
                            homePath = "",
                            version = 0,
                            historyVersion = 0,
                            hiddenViews = [],
                            hiddenPanels = [],
                            asideRef,
                            platform,
                            favoritePaths = [],
                            onAddFavorite,
                            onRemoveFavorite,
                            onSettingsChanged,
                            onNavigate,
                            onOpenView,
                        }: SidebarProps) {
    const [pinned, setPinned] = useState<Panel[]>([]);
    const [menu, setMenu] = useState<{ x: number; y: number; items: ContextMenuItem[] } | null>(null);
    const t = useTranslation();
    const [settings, setSettings] = useState<AppSettings | null>(null);
    const settingsRef = useRef<AppSettings | null>(null);
    const settingsRevision = useRef(0);
    const saveQueue = useRef<Promise<void>>(Promise.resolve());
    const favoriteSet = useMemo(() => new Set(favoritePaths.map(normalizePath)), [favoritePaths]);

    useEffect(() => {
        let active = true;
        const revision = settingsRevision.current;

        void getSettings().then((loaded) => {
            if (!active || settingsRevision.current !== revision) return;
            settingsRef.current = loaded;
            setSettings(loaded);
            setPinned(buildPanels(loaded, homePath, platform).filter((panel) => panel.pinned));
        }, () => {
            if (!active || settingsRevision.current !== revision) return;
            settingsRef.current = null;
            setSettings(null);
            setPinned([]);
        });

        return () => {
            active = false;
        };
    }, [version, homePath, platform]);

    // Pinned folder panels are always on screen, whether the active tab is a folder, the overview,
    // or settings. Report their folders separately so they keep refreshing behind every page.
    useEffect(() => {
        if (!Native.available) return;

        const paths = pinned
            .filter((panel) => panel.kind === "folder")
            .map((panel) => panel.path || homePath)
            .filter((path) => path.length > 0);

        Native.send({type: "fs.watch", payload: {paths, owner: "sidebar"}});

        return () => Native.send({type: "fs.watch", payload: {paths: [], owner: "sidebar"}});
    }, [pinned, homePath]);

    const showFiles = activeKind === "files";

    /** Opens a context menu at the pointer or at the focused entry for keyboard users. */
    const openMenu = (event: PathMenuEvent, items: ContextMenuItem[]) => {
        setMenu({...menuPoint(event), items});
    };

    const openViewMenu = (event: PathMenuEvent, kind: Exclude<TabKind, "files">) => {
        openMenu(event, viewMenuItems(
            t,
            () => onOpenView(kind, false),
            () => onOpenView(kind, true),
        ));
    };

    const openPathMenu: OpenPathMenu = (event, path, isDirectory, options) => {
        const active = favoriteSet.has(normalizePath(path));
        const canToggleFavorite = options.favorite !== false
            && (active ? Boolean(onRemoveFavorite) : Boolean(onAddFavorite));
        const favorite = canToggleFavorite ? {
            active,
            onSelect: () => active ? onRemoveFavorite?.([path]) : onAddFavorite?.([path]),
        } : undefined;

        openMenu(event, locationMenuItems(t, {
            path,
            isDirectory,
            local: options.local,
            platform,
            onOpen: options.onOpen,
            onOpenInNewTab: options.onOpenInNewTab,
            favorite,
            remove: options.remove,
        }));
    };

    /** Stores saved settings right away so the rail redraws before the window reloads. */
    const commitSettings = (next: AppSettings) => {
        settingsRevision.current += 1;
        settingsRef.current = next;
        setSettings(next);
        setPinned(buildPanels(next, homePath, platform).filter((panel) => panel.pinned));
    };

    /** Reads the host's settings again after a failed save instead of keeping a stale row. */
    const reloadSidebarSettings = async () => {
        try {
            commitSettings(await getSettings());
        } catch {
            // Keep the last known settings when the host cannot be reached.
        }
    };

    /** Takes a folder out of the panel that shows it; saves queue so rapid removals stack. */
    const removeQuickPlace = (panel: Pick<Panel, "id" | "places">, path: string) => {
        saveQueue.current = saveQueue.current.then(async () => {
            const current = settingsRef.current;
            if (!current) return;

            const next = withoutQuickPlace(current, panel, path, places.map((place) => place.path));
            if (next === current) return;

            try {
                commitSettings(await saveSettings(next));
            } catch {
                await reloadSidebarSettings();
                return;
            }

            onSettingsChanged?.();
        }).catch(() => undefined);
    };

    /** Arrow keys walk the rail; Enter or Space opens the focused entry. */
    const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
        if (event.key === "Enter" || event.key === " ") {
            // The focused button opens itself; the folder's own Enter action must not run too.
            event.stopPropagation();
            return;
        }

        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;

        const entries = [...event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled])")];
        if (entries.length === 0) return;

        const current = entries.indexOf(document.activeElement as HTMLElement);
        if (current < 0) return;

        event.preventDefault();
        event.stopPropagation();
        const next = event.key === "Home" ? 0
            : event.key === "End" ? entries.length - 1
                : event.key === "ArrowDown" ? Math.min(current + 1, entries.length - 1)
                    : Math.max(current - 1, 0);
        entries[next]?.focus();
    };

    const panelContext = {
        places,
        drives,
        recent,
        recentLimit,
        settings,
        homePath,
        currentPath,
        showFiles,
        historyVersion,
        onNavigate,
        openPathMenu,
        removeQuickPlace,
        onSettingsChanged,
    };

    return (
        <>
        <Aside ref={asideRef} data-scrollbar="none" onKeyDown={onKeyDown}>
            <List>
                {!hiddenViews.includes("home") && (
                    <Item $active={activeKind === "home"}
                          data-sidebar-active={activeKind === "home" ? "true" : undefined}
                          onClick={(event) => onOpenView("home", wantsNewTab(event))}
                          {...menuTrigger((event) => openViewMenu(event, "home"))}
                          title={t("overview")} type="button">
                        <OverviewIcon/>
                        <Label>{t("overview")}</Label>
                    </Item>
                )}
                {!hiddenViews.includes("recycle") && (
                    <Item $active={activeKind === "recycle"}
                          data-sidebar-active={activeKind === "recycle" ? "true" : undefined}
                          onClick={(event) => onOpenView("recycle", wantsNewTab(event))}
                          {...menuTrigger((event) => openViewMenu(event, "recycle"))}
                          title={t("recycle_bin")}
                          type="button">
                        <TrashIcon/>
                        <Label>{t("recycle_bin")}</Label>
                    </Item>
                )}
                {!hiddenViews.includes("gallery") && (
                    <Item $active={activeKind === "gallery"}
                          data-sidebar-active={activeKind === "gallery" ? "true" : undefined}
                          onClick={(event) => onOpenView("gallery", wantsNewTab(event))}
                          {...menuTrigger((event) => openViewMenu(event, "gallery"))}
                          title={t("gallery")}
                          type="button">
                        <ImageIcon/>
                        <Label>{t("gallery")}</Label>
                    </Item>
                )}
                {!hiddenViews.includes("history") && (
                    <Item $active={activeKind === "history"}
                          data-sidebar-active={activeKind === "history" ? "true" : undefined}
                          onClick={(event) => onOpenView("history", wantsNewTab(event))}
                          {...menuTrigger((event) => openViewMenu(event, "history"))}
                          title={t("history")}
                          type="button">
                        <ClockIcon/>
                        <Label>{t("history")}</Label>
                    </Item>
                )}
            </List>

            <SidebarPanelContext.Provider value={panelContext}>
                {pinned.filter((panel) => !hiddenPanels.includes(panel.kind)).map((panel) => {
                    const definition = getPanelDefinition(panel.kind);
                    const Body = definition.sidebarBody;

                    return (
                        <Menu key={panel.id}>
                            <Item as="div" $active={false}>
                                <Glyph><PanelGlyph panel={panel} size={16}/></Glyph>
                                <Label>{t(panel.title as LocalizationKey)}</Label>
                            </Item>
                            <Sub>
                                <Inner data-scrollbar="none">
                                    <Body panel={panel}/>
                                </Inner>
                            </Sub>
                        </Menu>
                    );
                })}
            </SidebarPanelContext.Provider>

            {!hiddenViews.includes("settings") && (
                <Bottom>
                    <Item $active={activeKind === "settings"}
                          data-sidebar-active={activeKind === "settings" ? "true" : undefined}
                          onClick={(event) => onOpenView("settings", wantsNewTab(event))}
                          {...menuTrigger((event) => openViewMenu(event, "settings"))}
                          title={t("settings")}
                          type="button">
                        <GearIcon/>
                        <Label>{t("settings")}</Label>
                    </Item>
                </Bottom>
            )}
        </Aside>
        {menu && <ContextMenu items={menu.items} onClose={() => setMenu(null)} x={menu.x} y={menu.y}/>}
        </>
    );
}
