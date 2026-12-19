import {type KeyboardEvent, type MouseEvent, type RefObject, useEffect, useMemo, useRef, useState} from "react";
import {type LocalizationKey, Native, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import styled from "styled-components";
import {
    type DirectoryListing,
    type Drive,
    type FileEntry,
    type FrequentEntry,
    listDirectory,
    listFrequent,
    openFile,
    type Place,
    type RecentEntry
} from "../api/files";
import {type AppSettings, type FavoriteEntry, getSettings, saveSettings} from "../api/settings";
import {onPing} from "../api/notifications";
import {getSharePeers, shareLocation, type SharePeerInfo} from "../api/share";
import type {TabKind} from "../tabs";
import {buildPanels, type Panel, PanelGlyph, type PanelKind, quickItems} from "../panels";
import {ClockIcon, GearIcon, ImageIcon, OverviewIcon, ServerIcon, TrashIcon} from "./Icons";
import {PathIcon} from "./PathIcon";
import {isLocalStorage, StorageGlyph, storageProviderLabel} from "./StorageGlyph";
import {PlaceIcon} from "./PlaceIcon";
import {quickPlace, useQuickAccess} from "../quick";
import {driveName, formatBytes, normalizePath, plural, samePath, usageInk, usageTone} from "../utils/format";
import {wantsNewTab} from "../shortcuts";
import {ContextMenu, type ContextMenuItem} from "./ContextMenu";
import {locationMenuItems, viewMenuItems} from "./EntryMenu";
import {withoutQuickPlace} from "./sidebarSettings";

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

interface PathMenuOptions {
    onOpen: () => void;
    onOpenInNewTab?: () => void;
    /** False for entries where pinning to Favorites is not meaningful, such as a drive. */
    favorite?: boolean;
    /** False for virtual locations such as a shared folder. */
    local?: boolean;
    remove?: {label: LocalizationKey; onSelect: () => void};
}

type PathMenuEvent = MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>;

type OpenPathMenu = (event: PathMenuEvent, path: string, isDirectory: boolean,
                      options: PathMenuOptions) => void;

const isContextMenuKey = (event: KeyboardEvent) =>
    event.key === "ContextMenu" || (event.shiftKey && event.key === "F10");

/** Mouse right-click and the ContextMenu key / Shift+F10 share the same menu builder. */
function menuTrigger(open: (event: PathMenuEvent) => void) {
    return {
        onContextMenu: (event: MouseEvent<HTMLElement>) => open(event),
        onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
            if (isContextMenuKey(event)) open(event);
        },
    };
}

/** A pointer menu opens at the cursor; a keyboard one opens at the focused entry. */
function menuPoint(event: PathMenuEvent) {
    event.preventDefault();
    event.stopPropagation();

    if ("clientX" in event)
        return {x: event.clientX, y: event.clientY};

    const rect = event.currentTarget.getBoundingClientRect();
    return {x: rect.left + 8, y: rect.bottom};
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
    const quick = useQuickAccess();
    const favoriteSet = useMemo(() => new Set(favoritePaths.map(normalizePath)), [favoritePaths]);

    useEffect(() => {
        let active = true;
        const revision = settingsRevision.current;

        void getSettings().then((loaded) => {
            if (!active || settingsRevision.current !== revision) return;
            settingsRef.current = loaded;
            setSettings(loaded);
            setPinned(buildPanels(loaded, homePath).filter((panel) => panel.pinned));
        }, () => {
            if (!active || settingsRevision.current !== revision) return;
            settingsRef.current = null;
            setSettings(null);
            setPinned([]);
        });

        return () => {
            active = false;
        };
    }, [version, homePath]);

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
        setPinned(buildPanels(next, homePath).filter((panel) => panel.pinned));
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
    const removeQuickPlace = (panel: Panel, path: string) => {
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

            {pinned.filter((panel) => !hiddenPanels.includes(panel.kind)).map((panel) => (
                <Menu key={panel.id}>
                    <Item as="div" $active={false}>
                        <Glyph><PanelGlyph panel={panel} size={16}/></Glyph>
                        <Label>{t(panel.title as LocalizationKey)}</Label>
                    </Item>
                    <Sub>
                        <Inner data-scrollbar="none">
                            {panel.kind === "quick" && quickItems(panel, places, settings).map((place) => (
                                <Item
                                    key={place.path}
                                    $active={showFiles && samePath(currentPath, place.path)}
                                    data-sidebar-active={showFiles && samePath(currentPath, place.path) ? "true" : undefined}
                                    onClick={(event) => onNavigate(place.path, wantsNewTab(event))}
                                    {...menuTrigger((event) => openPathMenu(event, place.path, true, {
                                        onOpen: () => onNavigate(place.path, false),
                                        onOpenInNewTab: () => onNavigate(place.path, true),
                                        remove: onSettingsChanged
                                            ? {
                                                label: "remove_from_quick_access",
                                                onSelect: () => removeQuickPlace(panel, place.path),
                                            }
                                            : undefined,
                                    }))}
                                    title={place.path}
                                    type="button"
                                >
                                    <PlaceIcon place={place}/>
                                    <Label>{place.name}</Label>
                                </Item>
                            ))}

                            {panel.kind === "recent" && recent.slice(0, recentLimit).map((entry) => {
                                const place = quickPlace(quick, entry.path);

                                return (
                                    <Item
                                        key={entry.path}
                                        $active={showFiles && samePath(currentPath, entry.path)}
                                        onClick={(event) => entry.isDirectory
                                            ? onNavigate(entry.path, wantsNewTab(event))
                                            : void openFile(entry.path)}
                                        {...menuTrigger((event) => openPathMenu(event, entry.path, entry.isDirectory, {
                                            onOpen: () => entry.isDirectory
                                                ? onNavigate(entry.path, false)
                                                : void openFile(entry.path),
                                            onOpenInNewTab: entry.isDirectory
                                                ? () => onNavigate(entry.path, true)
                                                : undefined,
                                        }))}
                                        title={entry.path}
                                        type="button"
                                    >
                                        {place && quick.useIcons
                                            ? <PlaceIcon place={place}/>
                                            : <PathIcon
                                                isDirectory={entry.isDirectory}
                                                name={entry.name}
                                                path={entry.path}
                                                size={18}
                                            />}
                                        <Label>{place?.name || entry.name}</Label>
                                    </Item>
                                );
                            })}

                            {panel.kind === "frequent" && (
                                <FrequentItems historyVersion={historyVersion} onNavigate={onNavigate}
                                               onPathMenu={openPathMenu}/>
                            )}

                            {panel.kind === "drives" && drives.map((drive) => {
                                const local = isLocalStorage(drive);
                                const used = local && drive.totalSize > 0 ? 1 - drive.freeSpace / drive.totalSize : 0;
                                const percent = Math.round(Math.min(Math.max(used, 0), 1) * 100);
                                const tone = usageTone(used);

                                return (
                                    <Item
                                        key={drive.name}
                                        $active={showFiles && samePath(currentPath, drive.name)}
                                        onClick={(event) => onNavigate(drive.name, wantsNewTab(event))}
                                        {...menuTrigger((event) => openPathMenu(event, drive.name, true, {
                                            favorite: false,
                                            onOpen: () => onNavigate(drive.name, false),
                                            onOpenInNewTab: () => onNavigate(drive.name, true),
                                        }))}
                                        title={drive.name}
                                        type="button"
                                    >
                                        {local && (
                                            <DriveFillClip aria-hidden="true">
                                                <DriveFill style={{width: `${percent}%`, background: tone}}/>
                                            </DriveFillClip>
                                        )}
                                        <DriveContent>
                                            <StorageGlyph drive={drive}/>
                                            <DriveLabel>
                                                <DriveHead>
                                                    <DriveName>{driveName(drive)}</DriveName>
                                                    {local && <DrivePercent $ink={usageInk(used)}>{percent}%</DrivePercent>}
                                                </DriveHead>
                                                <DriveHint>{local
                                                    ? `${formatBytes(drive.freeSpace)} free`
                                                    : storageProviderLabel(drive)}</DriveHint>
                                            </DriveLabel>
                                        </DriveContent>
                                    </Item>
                                );
                            })}

                            {storagePanelKinds.includes(panel.kind) && drives
                                .filter((drive) => drive.kind === panel.kind)
                                .map((drive) => (
                                    <Item
                                        key={drive.name}
                                        $active={showFiles && samePath(currentPath, drive.name)}
                                        data-sidebar-active={showFiles && samePath(currentPath, drive.name) ? "true" : undefined}
                                        onClick={(event) => onNavigate(drive.name, wantsNewTab(event))}
                                        {...menuTrigger((event) => openPathMenu(event, drive.name, true, {
                                            favorite: false,
                                            onOpen: () => onNavigate(drive.name, false),
                                            onOpenInNewTab: () => onNavigate(drive.name, true),
                                        }))}
                                        title={drive.name}
                                        type="button"
                                    >
                                        <DriveContent>
                                            <StorageGlyph drive={drive}/>
                                            <DriveLabel>
                                                <DriveHead>
                                                    <DriveName>{driveName(drive)}</DriveName>
                                                </DriveHead>
                                                <DriveHint>{storageProviderLabel(drive)}</DriveHint>
                                            </DriveLabel>
                                        </DriveContent>
                                    </Item>
                                ))}

                            {panel.kind === "favorites" && (
                                <FavoriteItems
                                    favorites={settings?.favorites ?? []}
                                    onNavigate={onNavigate}
                                    onPathMenu={openPathMenu}
                                />
                            )}

                            {panel.kind === "share" && <SharedItems onNavigate={onNavigate} onPathMenu={openPathMenu}/>}

                            {panel.kind === "folder" && (
                                <FolderItems
                                    onNavigate={onNavigate}
                                    onPathMenu={openPathMenu}
                                    path={panel.path || homePath}
                                />
                            )}
                        </Inner>
                    </Sub>
                </Menu>
            ))}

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

/** Overview panel kinds that show discovered storage drives of the matching kind. */
const storagePanelKinds: readonly string[] = ["network", "cloud", "wsl"];

/** A flyout shows a sample: long folders keep the files reachable instead of pushing them past a cap. */
const FolderListLimit = 10;
const FileListLimit = 40;

/** The folders opened most often, capped to a flyout-sized list. */
function FrequentItems({historyVersion = 0, onNavigate, onPathMenu}: {
    historyVersion?: number;
    onNavigate: (path: string, newTab?: boolean) => void;
    onPathMenu: OpenPathMenu;
}) {
    const t = useTranslation();
    const [entries, setEntries] = useState<FrequentEntry[] | null>(null);
    const quick = useQuickAccess();

    useEffect(() => {
        listFrequent().then(setEntries, () => setEntries([]));
    }, [historyVersion]);

    return (entries ?? []).slice(0, 15).map((entry) => {
        const place = quickPlace(quick, entry.path);

        return (
            <Item
                key={entry.path}
                $active={false}
                onClick={(event) => onNavigate(entry.path, wantsNewTab(event))}
                {...menuTrigger((event) => onPathMenu(event, entry.path, true, {
                    onOpen: () => onNavigate(entry.path, false),
                    onOpenInNewTab: () => onNavigate(entry.path, true),
                }))}
                title={plural(t, entry.count, "k_1_visit_path", "count_visits_path", {path: entry.path})}
                type="button"
            >
                {place && quick.useIcons
                    ? <PlaceIcon place={place}/>
                    : <PathIcon isDirectory name={entry.name} path={entry.path} size={18}/>}
                <Label>{place?.name || entry.name}</Label>
            </Item>
        );
    });
}

/**
 * The folders other paired devices offer. The rail mirrors the overview's Shared panel; the
 * overview keeps the pairing controls, and a share opens here like any folder.
 */
function SharedItems({onNavigate, onPathMenu}: {
    onNavigate: (path: string, newTab?: boolean) => void;
    onPathMenu: OpenPathMenu;
}) {
    const t = useTranslation();
    const [peers, setPeers] = useState<SharePeerInfo[] | null>(null);

    useEffect(() => {
        void getSharePeers().then(setPeers, () => setPeers([]));
    }, []);

    // The overview's panel refreshes from the same event, so the rail follows a pairing at once.
    useEffect(() => Native.on((evt) => {
        if ((evt as { type?: string }).type === "share.peers")
            void getSharePeers().then(setPeers, () => undefined);
    }), []);

    const items = (peers ?? []).flatMap((peer) => peer.paired
        ? peer.shares.map((share) => ({peer, share}))
        : []);

    if (items.length === 0) {
        return (
            <Item as="div" $active={false}>
                <Label>{t("nothing_is_shared_yet")}</Label>
            </Item>
        );
    }

    return (
        <>
            {items.map(({peer, share}) => (
                <Item
                    $active={false}
                    key={`${peer.id}:${share.id}`}
                    onClick={(event) => onNavigate(shareLocation(peer.id, share.id), wantsNewTab(event))}
                    {...menuTrigger((event) => onPathMenu(event, shareLocation(peer.id, share.id), true, {
                        local: false,
                        favorite: false,
                        onOpen: () => onNavigate(shareLocation(peer.id, share.id), false),
                        onOpenInNewTab: () => onNavigate(shareLocation(peer.id, share.id), true),
                    }))}
                    title={`${peer.name} · ${share.name}`}
                    type="button"
                >
                    <ServerIcon size={16}/>
                    <Label>{share.name}<Hint>{peer.name}</Hint></Label>
                </Item>
            ))}
        </>
    );
}

/** Any file or folder the user pinned to Favorites, using the same icons as the overview. */
function FavoriteItems({favorites, onNavigate, onPathMenu}: {
    favorites: FavoriteEntry[];
    onNavigate: (path: string, newTab?: boolean) => void;
    onPathMenu: OpenPathMenu;
}) {
    const t = useTranslation();
    const quick = useQuickAccess();

    if (favorites.length === 0) {
        return (
            <Item as="div" $active={false}>
                <Label>{t("no_favorites_yet")}</Label>
            </Item>
        );
    }

    return (
        <>
            {favorites.map((entry) => {
                const place = quickPlace(quick, entry.path);

                return (
                    <Item
                        $active={false}
                        key={entry.path}
                        onClick={(event) => entry.isDirectory
                            ? onNavigate(entry.path, wantsNewTab(event))
                            : void openFile(entry.path)}
                        {...menuTrigger((event) => onPathMenu(event, entry.path, entry.isDirectory, {
                            onOpen: () => entry.isDirectory
                                ? onNavigate(entry.path, false)
                                : void openFile(entry.path),
                            onOpenInNewTab: entry.isDirectory
                                ? () => onNavigate(entry.path, true)
                                : undefined,
                        }))}
                        title={entry.path}
                        type="button"
                    >
                        {place && quick.useIcons
                            ? <PlaceIcon place={place}/>
                            : <PathIcon
                                isDirectory={entry.isDirectory}
                                name={entry.name}
                                path={entry.path}
                                size={18}
                            />}
                        <Label>{place?.name || entry.name}</Label>
                    </Item>
                );
            })}
        </>
    );
}

/**
 * The contents of a pinned folder panel, loaded when the section is on screen. Folders come first,
 * the way Explorer shows them, then the files inside the folder the panel points at.
 */
function FolderItems({path, onNavigate, onPathMenu}: {
    path: string;
    onNavigate: (path: string, newTab?: boolean) => void;
    onPathMenu: OpenPathMenu;
}) {
    const [listing, setListing] = useState<DirectoryListing | null>(null);

    useEffect(() => {
        if (!path) return;

        setListing(null);
        listDirectory(path, false).then(setListing, () => setListing(null));
    }, [path]);

    // A pinned folder is one of the folders the overview watches, so it stays current too. The
    // change is the host's word that the folder is not what the window last read, so this asks the
    // disk again instead of reusing an answer that predates it.
    useEffect(() => {
        if (!path || !Native.available) return;

        return onPing<{ path?: string }>("fs.changed", (data) => {
            if (typeof data?.path !== "string") return;
            if (!samePath(data.path, path)) return;

            void listDirectory(path, false, false, 0, undefined, undefined, true)
                .then(setListing, () => undefined);
        });
    }, [path]);

    const entries = listing?.entries ?? [];
    const folders = entries.filter((entry) => entry.isDirectory).slice(0, FolderListLimit);
    const files = entries.filter((entry) => !entry.isDirectory).slice(0, FileListLimit);

    return (
        <>
            {folders.map((entry) => (
                <SidebarEntry entry={entry} key={entry.fullPath} onNavigate={onNavigate} onPathMenu={onPathMenu}/>
            ))}

            {files.map((entry) => (
                <SidebarEntry entry={entry} key={entry.fullPath} onNavigate={onNavigate} onPathMenu={onPathMenu}/>
            ))}
        </>
    );
}

/** One entry of a sidebar folder panel: folders navigate, files open in their usual program. */
function SidebarEntry({entry, onNavigate, onPathMenu}: {
    entry: FileEntry;
    onNavigate: (path: string, newTab?: boolean) => void;
    onPathMenu: OpenPathMenu;
}) {
    const quick = useQuickAccess();
    const place = quickPlace(quick, entry.fullPath);

    return (
        <Item
            $active={false}
            onClick={(event) => entry.isDirectory
                ? onNavigate(entry.fullPath, wantsNewTab(event))
                : void openFile(entry.fullPath)}
            {...menuTrigger((event) => onPathMenu(event, entry.fullPath, entry.isDirectory, {
                onOpen: () => entry.isDirectory
                    ? onNavigate(entry.fullPath, false)
                    : void openFile(entry.fullPath),
                onOpenInNewTab: entry.isDirectory
                    ? () => onNavigate(entry.fullPath, true)
                    : undefined,
            }))}
            title={entry.fullPath}
            type="button"
        >
            {place && quick.useIcons
                ? <PlaceIcon place={place}/>
                : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.fullPath} size={18}/>}
            <Label>{place?.name || entry.name}</Label>
        </Item>
    );
}

const Aside = styled.aside`
    position: absolute;
    z-index: 20;
    top: 8px;
    bottom: 8px;
    left: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 52px;
    padding: 10px 8px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: rgba(var(--bg-rgb), 0.78);
    backdrop-filter: blur(16px) saturate(115%);
    -webkit-backdrop-filter: blur(16px) saturate(115%);
    box-shadow: var(--shadow-float);
    transition: width 150ms ease, padding 150ms ease, box-shadow 150ms ease, background 150ms ease;

    html.has-wallpaper & {
        background: rgba(var(--bg-rgb), 0.52);
    }

    &::-webkit-scrollbar {
        display: none;
    }

    &:hover,
    &:focus-within {
        width: 228px;
        padding: 10px 10px;
        background: rgba(var(--bg-rgb), 0.90);
        box-shadow: var(--shadow-menu), 0 0 28px rgba(var(--accent-secondary-rgb), 0.06);
        overflow-y: auto;
        scrollbar-width: none;
    }

    &:not(:hover):not(:focus-within) ${() => Hint} {
        display: none;
    }

    &:hover ${() => Label},
    &:focus-within ${() => Label} {
        opacity: 1;
    }
`;

const List = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`;

const Bottom = styled(List)`
    margin-top: auto;
`;

const Menu = styled.div`
    display: flex;
    flex-direction: column;
`;

const Sub = styled.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Aside}:hover ${Menu}:hover > &,
    ${Aside}:focus-within ${Menu}:focus-within > & {
        grid-template-rows: 1fr;
    }
`;

const Inner = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-height: 0;
    max-height: 40vh;
    padding-left: 10px;
    overflow-y: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        width: 0;
    }
`;

const Item = styled.button<{ $active: boolean }>`
    position: relative;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 7px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.12)" : "transparent"};
    color: ${({$active}) => $active ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease, transform 130ms ease;

    &::before {
        content: "";
        position: absolute;
        z-index: 2;
        left: -1px;
        top: 50%;
        width: 2px;
        height: 0;
        border-radius: 2px;
        background: var(--accent-primary);
        transform: translateY(-50%);
        transition: height 160ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    ${({$active}) => $active && "&::before { height: 56%; }"}
    svg {
        flex-shrink: 0;
        color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-muted)"};
        transition: color 130ms ease, transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
        transform: scale(${({$active}) => $active ? 1.08 : 1});
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        border-color: var(--border-color);
        color: var(--text-primary);

        svg {
            transform: scale(1.08);
        }
    }

    &:active {
        transform: scale(0.99);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;

const Glyph = styled.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;

    img {
        width: 16px;
        height: 16px;
        object-fit: contain;
    }
`;

const Label = styled.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Hint = styled.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;

/** A drive's usage fills the sidebar item from the left, behind its content. */
const DriveFillClip = styled.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`;

const DriveFill = styled.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`;

const DriveContent = styled.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`;

const DriveLabel = styled(Label)`
    flex: 1;
`;

const DriveHead = styled.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`;

const DriveName = styled.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const DrivePercent = styled.span<{ $ink: string }>`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink}) => $ink};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`;

const DriveHint = styled(Hint)`
    color: inherit;
    opacity: 0.78;
`;
