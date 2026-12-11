import {
    type DragEvent as ReactDragEvent,
    type MouseEvent as ReactMouseEvent,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {useWindowControls, useWindowDrag, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {TabGroupInfo, TabInfo} from "../tabs";
import {menuInStyle} from "../ui/motion";
import {ClosedTabsPanel} from "./ClosedTabsPanel";
import {TabsPanel, type SavedGroupInfo} from "./TabsPanel";
import type {DirectoryView, ResolvedView} from "../api/files";
import {prettyShortcuts, type ShortcutMap} from "../shortcuts";
import {isPathDrag, readDraggedPaths} from "./FileTray";
import {PlaceIcon} from "./PlaceIcon";
import {StatusCenter} from "./StatusCenter";
import {HistoryPanel} from "./HistoryPanel";
import {SharePanel} from "./SharePanel";
import {CountBadge} from "./CountBadge";
import {ViewMenu} from "./ViewMenu";
import type {TaskInfo} from "../api/tasks";
import {isArchiveLocation, isZipArchiveLocation} from "../utils/format";
import {
    AppIcon,
    ArchiveIcon,
    FolderIcon,
    GearIcon,
    HomeIcon,
    PackageIcon,
    PanelIcon,
    PlusIcon,
    SplitIcon,
    TrashIcon,
} from "./Icons";
import ChevronLeftSmallSvg from "./icons/chevron-left-small.svg?react";
import ChevronRightSmallSvg from "./icons/chevron-right-small.svg?react";
import CloseSmallSvg from "./icons/close-small.svg?react";
import MinimizeSvg from "./icons/minimize.svg?react";
import MaximizeSvg from "./icons/maximize.svg?react";
import RestoreSmallSvg from "./icons/restore-small.svg?react";

interface TitleBarProps {
    tabs: TabInfo[];
    activeId: string;
    onSelect: (id: string) => void;
    onClose: (id: string) => void;
    onNewTab: () => void;
    /** Moves a tab; the group it lands in, or null to take it out of its group. */
    onReorder: (id: string, beforeId: string, after?: boolean, group?: string | null) => void;
    onTransferToTab: (paths: string[], target: string, move: boolean) => void;
    view: ResolvedView;
    onViewChange: (change: Partial<DirectoryView>) => void;
    onColumns: (columns: string[]) => void;
    showImages: boolean;
    onShowImages: (value: boolean) => void;
    tasks: TaskInfo[];
    onClearTasks: () => void;
    /** Stops one running operation from its status-center row. */
    onCancelTask: (id: string) => void;
    activityOpen: boolean;
    onActivityOpenChange: (open: boolean) => void;
    /** The title bar panel the window wants open, so a shortcut can reach it. */
    panel: TitleBarPanel | null;
    onPanelChange: (panel: TitleBarPanel | null) => void;
    trayCount: number;
    trayVisible: boolean;
    onToggleTray: () => void;
    split: boolean;
    canSplit: boolean;
    onToggleSplit: () => void;
    details: boolean;
    canDetails: boolean;
    onToggleDetails: () => void;
    shortcuts: ShortcutMap;
    /** The folder the active tab shows, so the share panel can add it. */
    currentFolder: string;
    /** The tabs closed in this window, oldest first, so the button can offer them again. */
    closedTabs: string[];
    /** Brings back one entry of {@link closedTabs}, by its place in that list. */
    onRestoreClosed: (index: number) => void;
    /** The groups the strip draws around their tabs. */
    groups?: TabGroupInfo[];
    /** Collapses or expands a group. */
    onToggleGroup?: (id: string) => void;
    /** Opens the tab context menu at a point. */
    onTabContextMenu?: (id: string, x: number, y: number) => void;
    /** Opens the group context menu at a point. */
    onGroupContextMenu?: (id: string, x: number, y: number) => void;
    /** The tabs picked out with Ctrl or Shift, drawn highlighted. */
    selectedTabs?: ReadonlySet<string>;
    /** A click on a tab, so the caller can read the Ctrl and Shift modifiers. */
    onTabSelect?: (id: string, event: ReactMouseEvent<HTMLButtonElement>) => void;
    /** Moves a whole group before a tab, when its chip is dragged. */
    onReorderGroup?: (groupId: string, beforeId: string, after?: boolean) => void;
    /** Moves one tab to the end of the strip, dropped past the last tab; there it leaves its group. */
    onReorderToEnd?: (id: string) => void;
    /** Moves a whole group to the end of the strip, dropped past the last tab. */
    onReorderGroupToEnd?: (groupId: string) => void;
    /** The groups that were saved and closed, for the tab list panel. */
    savedGroups?: SavedGroupInfo[];
    /** Brings back a saved group, by its place in {@link savedGroups}. */
    onRestoreSavedGroup?: (index: number) => void;
    /** Opens the history page from the tab list panel; Ctrl opens it in a new tab. */
    onOpenHistory?: (newTab: boolean) => void;
}

/** The dropdown panels of the title bar; one at a time is open. */
export type TitleBarPanel = "history" | "share" | "closedTabs" | "view" | "tabs";

export function TitleBar({
                             tabs,
                             activeId,
                             closedTabs,
                             onRestoreClosed,
                             onSelect,
                             onClose,
                             onNewTab,
                             onReorder,
                             onTransferToTab,
                             view,
                             onViewChange,
                             onColumns,
                             showImages,
                             onShowImages,
                             tasks,
                             onClearTasks,
                             onCancelTask,
                             activityOpen,
                             onActivityOpenChange,
                             panel,
                             onPanelChange,
                             trayCount,
                             trayVisible,
                             onToggleTray,
                             split,
                             canSplit,
                             onToggleSplit,
                             details,
                             canDetails,
                             onToggleDetails,
                             shortcuts,
                             currentFolder,
                             groups = [],
                             selectedTabs,
                             onToggleGroup,
                             onTabContextMenu,
                             onGroupContextMenu,
                             onTabSelect,
                             onReorderGroup,
                             onReorderToEnd,
                             onReorderGroupToEnd,
                             savedGroups = [],
                             onRestoreSavedGroup,
                             onOpenHistory,
                         }: TitleBarProps) {
    const t = useTranslation();
    const controls = useWindowControls();
    const drag = useWindowDrag();
    const [overflow, setOverflow] = useState({left: false, right: false});
    const [dragging, setDragging] = useState<string | null>(null);
    const [draggingGroup, setDraggingGroup] = useState<string | null>(null);
    /** The list a collapsed group shows while its chip is hovered. */
    const [groupPopup, setGroupPopup] = useState<{ id: string; left: number; top: number } | null>(null);
    const [dropTab, setDropTab] = useState<string | null>(null);
    /** Which side of the tab under the pointer a dragged tab or group will land on. */
    const [dropSide, setDropSide] = useState<"before" | "after">("before");
    /** The tab dragged inside a collapsed group's list, and where it will land in that list. */
    const [popupDrag, setPopupDrag] = useState<string | null>(null);
    const [popupDrop, setPopupDrop] = useState<{ id: string; after: boolean } | null>(null);
    const tabHover = useRef<{ id: string; timer: number } | null>(null);
    const scroller = useRef<HTMLDivElement | null>(null);
    const activeTab = useRef<HTMLButtonElement | null>(null);

    const measure = useCallback(() => {
        const element = scroller.current;
        if (!element) return;

        const left = element.scrollLeft > 1;
        const right = element.scrollLeft + element.clientWidth < element.scrollWidth - 1;
        setOverflow((current) => current.left === left && current.right === right ? current : {left, right});
    }, []);

    useEffect(() => {
        measure();

        const element = scroller.current;
        if (!element) return;

        const observer = new ResizeObserver(measure);
        observer.observe(element);
        return () => observer.disconnect();
    }, [measure, tabs.length]);

    useEffect(() => () => {
        if (tabHover.current) window.clearTimeout(tabHover.current.timer);
    }, []);

    // Keep the tab that was just activated inside the visible strip.
    useEffect(() => {
        activeTab.current?.scrollIntoView({behavior: "smooth", block: "nearest", inline: "nearest"});
    }, [activeId]);

    const scrollBy = (delta: number) => scroller.current?.scrollBy({left: delta, behavior: "smooth"});

    const cancelTabHover = () => {
        if (tabHover.current) window.clearTimeout(tabHover.current.timer);
        tabHover.current = null;
        setDropTab(null);
    };

    const popupTimer = useRef<number | undefined>(undefined);

    const hideGroupPopup = () => {
        window.clearTimeout(popupTimer.current);
        popupTimer.current = undefined;
        setGroupPopup(null);
    };

    /** Keeps the list open while the pointer travels from the chip into it, or reorders inside it. */
    const closeGroupPopupLater = () => {
        if (popupDrag) return;

        window.clearTimeout(popupTimer.current);
        popupTimer.current = window.setTimeout(() => setGroupPopup(null), 160);
    };

    const keepGroupPopup = () => {
        window.clearTimeout(popupTimer.current);
        popupTimer.current = undefined;
    };

    const showGroupPopup = (group: TabGroupInfo, element: HTMLElement) => {
        if (!group.collapsed) return;

        const rect = element.getBoundingClientRect();
        setGroupPopup({
            id: group.id,
            left: Math.max(8, Math.min(rect.left, window.innerWidth - 288)),
            top: rect.bottom + 5,
        });
    };

    useEffect(() => () => window.clearTimeout(popupTimer.current), []);

    // The list belongs to a collapsed group only; expanding it (or removing it) closes the list.
    useEffect(() => {
        if (groupPopup && !groups.find((group) => group.id === groupPopup.id)?.collapsed)
            setGroupPopup(null);
    }, [groups, groupPopup]);

    // A group is drawn as one block: its chip, then the tabs it holds. A collapsed group keeps the
    // tab in view, so picking a tab from its hover list shows that one tab instead of hiding it.
    const groupOf = (tab: TabInfo) => tab.groupId ? groups.find((item) => item.id === tab.groupId) : undefined;

    const blocks: Array<{ kind: "group"; group: TabGroupInfo; tabs: TabInfo[] } | { kind: "tab"; tab: TabInfo }> = [];
    const placed = new Map<string, { kind: "group"; group: TabGroupInfo; tabs: TabInfo[] }>();

    for (const tab of tabs) {
        const group = groupOf(tab);

        if (!group) {
            blocks.push({kind: "tab", tab});
            continue;
        }

        let block = placed.get(group.id);

        if (!block) {
            block = {kind: "group", group, tabs: []};
            placed.set(group.id, block);
            blocks.push(block);
        }

        if (!group.collapsed || tab.id === activeId) block.tabs.push(tab);
    }

    const renderTab = (tab: TabInfo) => (
        <Tab
            key={tab.id}
            $active={tab.id === activeId}
            $dragging={dragging === tab.id}
            $dropTarget={dropTab === tab.id}
            $dropAfter={dropSide === "after"}
            $pinned={Boolean(tab.pinned)}
            $selected={selectedTabs?.has(tab.id) ?? false}
            $split={Boolean(tab.split)}
            draggable
            onDragEnter={(event) => {
                if (!isPathDrag(event.dataTransfer) || !canDropOnTab(tab)) return;
                event.preventDefault();
                if (tabHover.current?.id === tab.id) return;
                cancelTabHover();
                setDropTab(tab.id);
                const timer = window.setTimeout(() => {
                    onSelect(tab.id);
                    tabHover.current = null;
                }, 500);
                tabHover.current = {id: tab.id, timer};
            }}
            onDragLeave={(event) => {
                const related = event.relatedTarget;
                if (related instanceof Node && event.currentTarget.contains(related)) return;
                if (tabHover.current?.id === tab.id || dropTab === tab.id) cancelTabHover();
            }}
            onDragEnd={() => {
                setDragging(null);
                cancelTabHover();
            }}
            onDragOver={(event) => {
                if (draggingGroup || dragging) {
                    if (tab.id !== dragging && tab.groupId !== draggingGroup) {
                        const rect = event.currentTarget.getBoundingClientRect();
                        const side = event.clientX > rect.left + rect.width / 2 ? "after" : "before";

                        if (dropTab !== tab.id || dropSide !== side) {
                            setDropTab(tab.id);
                            setDropSide(side);
                        }
                    }

                    event.preventDefault();
                    return;
                }

                if (isPathDrag(event.dataTransfer) && canDropOnTab(tab)) {
                    event.preventDefault();
                    event.dataTransfer.dropEffect = event.ctrlKey ? "copy" : "move";
                }
            }}
            onDragStart={() => setDragging(tab.id)}
            onDrop={(event) => {
                event.preventDefault();
                const rect = event.currentTarget.getBoundingClientRect();
                const after = event.clientX > rect.left + rect.width / 2;

                if (draggingGroup) {
                    onReorderGroup?.(draggingGroup, tab.id, after);
                    setDraggingGroup(null);
                } else if (dragging) {
                    onReorder(dragging, tab.id, after, tab.groupId ?? null);
                } else if (canDropOnTab(tab) && isPathDrag(event.dataTransfer)) {
                    const {paths, move} = readDraggedPaths(event);
                    if (paths.length > 0) {
                        onSelect(tab.id);
                        onTransferToTab(paths, tab.path, event.ctrlKey ? false : move);
                    }
                }
                setDragging(null);
                cancelTabHover();
            }}
            onClick={(event) => {
                if (onTabSelect) onTabSelect(tab.id, event);
                else onSelect(tab.id);
            }}
            onContextMenu={(event) => {
                event.preventDefault();
                onTabContextMenu?.(tab.id, event.clientX, event.clientY);
            }}
            ref={tab.id === activeId ? activeTab : undefined}
            title={tab.path || tab.title}
            type="button"
        >
            <TabGlyph tab={tab}/>
            {!tab.pinned && <TabName>{tab.title}</TabName>}
            {!tab.pinned && tab.partner && (
                <>
                    <TabDivider>|</TabDivider>
                    <FilesTabGlyph place={tab.partner.place}/>
                    <TabName>{tab.partner.title}</TabName>
                </>
            )}
            {!tab.pinned && (
                <TabClose
                    data-shortcut={prettyShortcuts(shortcuts.closeTab)}
                    onClick={(event) => {
                        event.stopPropagation();
                        onClose(tab.id);
                    }}
                    title={t("close_tab")}
                >
                    <CloseSmallSvg/>
                </TabClose>
            )}
        </Tab>
    );

    /**
     * Dropping on the empty run of the strip. A tab lands at the end outside every group, which is
     * the only way out of a group when no ungrouped tab is left to drop it on.
     */
    const endDrop = {
        onDragOver: (event: ReactDragEvent<HTMLDivElement>) => {
            if (dragging || draggingGroup) event.preventDefault();
        },
        onDrop: (event: ReactDragEvent<HTMLDivElement>) => {
            if (!dragging && !draggingGroup) return;

            event.preventDefault();

            if (draggingGroup) {
                onReorderGroupToEnd?.(draggingGroup);
                setDraggingGroup(null);
                return;
            }

            if (!dragging) return;

            onReorderToEnd?.(dragging);
            setDragging(null);
            cancelTabHover();
        },
    };

    return (
        <Bar>
            <Mark><AppIcon size={19}/></Mark>

            <Tabs>
                {overflow.left && (
                    <ScrollButton onClick={() => scrollBy(-180)} title={t("scroll_tabs_left")} type="button">
                        <ChevronLeftSmallSvg/>
                    </ScrollButton>
                )}

                <Scroller
                    onScroll={measure}
                    onWheel={(event) => {
                        const element = scroller.current;
                        if (!element || element.scrollWidth <= element.clientWidth) return;

                        element.scrollBy({left: event.deltaY || event.deltaX, behavior: "smooth"});
                    }}
                    ref={scroller}
                >
                    {blocks.map((entry) => {
                        if (entry.kind === "group")
                            return (
                                <GroupBlock $color={entry.group.color} key={`group-${entry.group.id}`}>
                                    <GroupChip
                                        $collapsed={entry.group.collapsed}
                                        draggable
                                        onClick={() => {
                                            hideGroupPopup();
                                            onToggleGroup?.(entry.group.id);
                                        }}
                                        onContextMenu={(event) => {
                                            event.preventDefault();
                                            event.stopPropagation();
                                            hideGroupPopup();
                                            onGroupContextMenu?.(entry.group.id, event.clientX, event.clientY);
                                        }}
                                        onDragEnd={() => setDraggingGroup(null)}
                                        onDragOver={(event) => {
                                            if ((draggingGroup && draggingGroup !== entry.group.id) || dragging)
                                                event.preventDefault();
                                        }}
                                        onDragStart={(event) => {
                                            setDraggingGroup(entry.group.id);
                                            event.dataTransfer.effectAllowed = "move";
                                        }}
                                        onDrop={(event) => {
                                            const members = tabs.filter((tab) => tab.groupId === entry.group.id);
                                            const rect = event.currentTarget.getBoundingClientRect();
                                            const after = event.clientX > rect.left + rect.width / 2;
                                            const anchor = after ? members[members.length - 1] : members[0];

                                            if (draggingGroup) {
                                                if (draggingGroup === entry.group.id) return;

                                                event.preventDefault();
                                                if (anchor) onReorderGroup?.(draggingGroup, anchor.id, after);
                                                setDraggingGroup(null);
                                                return;
                                            }

                                            if (!dragging || members.some((tab) => tab.id === dragging)) return;

                                            // A tab dropped on a chip joins that group, at its end or
                                            // its start; dropping one of its own tabs changes nothing.
                                            event.preventDefault();
                                            if (anchor)
                                                onReorder(dragging, anchor.id, after, entry.group.id);
                                            setDragging(null);
                                        }}
                                        onPointerEnter={(event) => showGroupPopup(entry.group, event.currentTarget)}
                                        onPointerLeave={closeGroupPopupLater}
                                        title={entry.group.collapsed ? t("expand_group") : t("collapse_group")}
                                        type="button"
                                    >
                                        <GroupDot style={{background: entry.group.color}}/>
                                        <GroupName>{entry.group.name}</GroupName>
                                        <GroupCount>{entry.group.count}</GroupCount>
                                        <GroupArrow $collapsed={entry.group.collapsed}>
                                            <ChevronRightSmallSvg/>
                                        </GroupArrow>
                                    </GroupChip>
                                    {entry.tabs.map(renderTab)}
                                </GroupBlock>
                            );

                        return renderTab(entry.tab);
                    })}
                </Scroller>
                {overflow.right && (
                    <ScrollButton onClick={() => scrollBy(180)} title={t("scroll_tabs_right")} type="button">
                        <ChevronRightSmallSvg/>
                    </ScrollButton>
                )}

                <NewTab
                    data-shortcut={prettyShortcuts(shortcuts.newTab)}
                    onClick={onNewTab}
                    title={t("new_tab")}
                    type="button"
                >
                    <PlusIcon size={13}/>
                </NewTab>

                <Tail {...endDrop} />
            </Tabs>

            {groupPopup && (() => {
                const group = groups.find((item) => item.id === groupPopup.id);
                const members = group ? tabs.filter((tab) => tab.groupId === group.id) : [];
                if (!group || members.length === 0) return null;

                return createPortal(
                    <GroupPopup
                        onPointerEnter={keepGroupPopup}
                        onPointerLeave={closeGroupPopupLater}
                        style={{left: groupPopup.left, top: groupPopup.top}}
                    >
                        {members.map((tab) => (
                            <GroupPopupItem
                                key={tab.id}
                                $drop={popupDrop?.id === tab.id ? (popupDrop.after ? "after" : "before") : null}
                                $dragging={popupDrag === tab.id}
                                draggable
                                onClick={() => {
                                    hideGroupPopup();
                                    // The group stays collapsed: the chosen tab becomes the page,
                                    // while the strip keeps showing only the chip.
                                    onSelect(tab.id);
                                }}
                                onDragEnd={() => {
                                    setPopupDrag(null);
                                    setPopupDrop(null);
                                }}
                                onDragOver={(event) => {
                                    if (!popupDrag || popupDrag === tab.id) return;

                                    event.preventDefault();
                                    const rect = event.currentTarget.getBoundingClientRect();
                                    const after = event.clientY > rect.top + rect.height / 2;

                                    if (popupDrop?.id !== tab.id || popupDrop.after !== after)
                                        setPopupDrop({id: tab.id, after});

                                    keepGroupPopup();
                                }}
                                onDragStart={(event) => {
                                    setPopupDrag(tab.id);
                                    event.dataTransfer.effectAllowed = "move";
                                    keepGroupPopup();
                                }}
                                onDrop={(event) => {
                                    if (!popupDrag || popupDrag === tab.id) return;

                                    event.preventDefault();
                                    const rect = event.currentTarget.getBoundingClientRect();

                                    // The list is the group's own order, so the tab stays in it.
                                    onReorder(popupDrag, tab.id,
                                        event.clientY > rect.top + rect.height / 2, group.id);
                                    setPopupDrag(null);
                                    setPopupDrop(null);
                                    keepGroupPopup();
                                }}
                                type="button"
                            >
                                <TabGlyph tab={tab}/>
                                <span>{tab.title}</span>
                            </GroupPopupItem>
                        ))}
                    </GroupPopup>,
                    document.body,
                );
            })()}

            <DragArea {...drag} {...endDrop}/>

            <Controls>
                <UtilityButton
                    $active={split}
                    data-shortcut={prettyShortcuts(shortcuts.splitView)}
                    disabled={!canSplit}
                    onClick={onToggleSplit}
                    title={split ? t("close_split_view") : t("split_view")}
                    type="button"
                >
                    <SplitIcon size={15}/>
                </UtilityButton>
                <UtilityButton
                    $active={details}
                    data-shortcut={prettyShortcuts(shortcuts.detailsPanel)}
                    disabled={!canDetails}
                    onClick={onToggleDetails}
                    title={details ? t("hide_details_panel") : t("show_details_panel")}
                    type="button"
                >
                    <PanelIcon size={15}/>
                </UtilityButton>
                <TrayButton
                    $active={trayVisible}
                    data-shortcut={prettyShortcuts(shortcuts.fileTray)}
                    onClick={onToggleTray}
                    title={trayVisible ? t("hide_file_tray") : t("show_file_tray")}
                    type="button"
                >
                    <PackageIcon size={14}/>
                    {trayCount > 0 && <CountBadge>{trayCount > 9 ? "9+" : trayCount}</CountBadge>}
                </TrayButton>
                <TabsPanel
                    tabs={tabs}
                    groups={groups}
                    savedGroups={savedGroups}
                    onSelect={(id) => onSelect(id)}
                    onRestoreGroup={(index) => onRestoreSavedGroup?.(index)}
                    onOpenHistory={(newTab) => onOpenHistory?.(newTab)}
                    open={panel === "tabs"}
                    onOpenChange={(open) => onPanelChange(open ? "tabs" : null)}
                />
                <ClosedTabsPanel
                    onRestore={onRestoreClosed}
                    tabs={closedTabs}
                    open={panel === "closedTabs"}
                    onOpenChange={(open) => onPanelChange(open ? "closedTabs" : null)}
                    shortcut={prettyShortcuts(shortcuts.closedTabsPanel)}
                />
                <HistoryPanel
                    open={panel === "history"}
                    onOpenChange={(open) => onPanelChange(open ? "history" : null)}
                    shortcut={prettyShortcuts(shortcuts.historyPanel)}
                />
                <SharePanel
                    currentFolder={currentFolder}
                    open={panel === "share"}
                    onOpenChange={(open) => onPanelChange(open ? "share" : null)}
                    shortcut={prettyShortcuts(shortcuts.sharePanel)}
                />
                <StatusCenter
                    tasks={tasks}
                    onClear={onClearTasks}
                    onCancel={onCancelTask}
                    open={activityOpen}
                    onOpenChange={onActivityOpenChange}
                    shortcut={prettyShortcuts(shortcuts.statusCenter)}
                />
                <ViewMenu
                    disabled={tabs.find((tab) => tab.id === activeId)?.kind !== "files"}
                    onChange={onViewChange}
                    onColumns={onColumns}
                    onShowImages={onShowImages}
                    showImages={showImages}
                    view={view}
                    open={panel === "view"}
                    onOpenChange={(open) => onPanelChange(open ? "view" : null)}
                    shortcut={prettyShortcuts(shortcuts.viewMenu)}
                />
                <ControlButton onClick={controls.minimize} title={t("minimize")} type="button">
                    <MinimizeSvg/>
                </ControlButton>
                <ControlButton
                    onClick={controls.toggleMaximize}
                    title={controls.maximized ? t("restore") : t("maximize")}
                    type="button"
                >
                    {controls.maximized
                        ? <RestoreSmallSvg/>
                        : <MaximizeSvg/>}
                </ControlButton>
                <CloseButton onClick={controls.close} title={t("close")} type="button">
                    <CloseSmallSvg/>
                </CloseButton>
            </Controls>
        </Bar>
    );
}

function canDropOnTab(tab: TabInfo): boolean {
    return tab.kind === "files" && (!isArchiveLocation(tab.path) || isZipArchiveLocation(tab.path));
}

function TabGlyph({tab}: { tab: TabInfo }) {
    switch (tab.kind) {
        case "home":
            return <HomeIcon size={13}/>;
        case "settings":
            return <GearIcon size={13}/>;
        case "recycle":
            return <TrashIcon size={13}/>;
        default:
            return tab.archive ? <ArchiveIcon size={13}/> : <FilesTabGlyph place={tab.place}/>;
    }
}

/** A files tab always uses the Quick access glyph, or the folder glyph — never a shell icon. */
function FilesTabGlyph({place}: { place?: TabInfo["place"] }) {
    return place ? <PlaceIcon place={place} size={13}/> : <FolderIcon size={13}/>;
}

const Bar = styled.header`
    position: relative;
    z-index: 2;
    display: flex;
    align-items: stretch;
    height: 44px;
    flex-shrink: 0;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    font-family: var(--font-title), var(--font-cjk);
    user-select: none;
    -webkit-user-select: none;

    html.has-wallpaper & {
        // The blur lives on a pseudo-element, not on the bar itself: an element with backdrop-filter
        // becomes a backdrop root, and every floating panel opened from this bar (share, status
        // centre, view, history) would then blur nothing but the bar's own paint.
        background: transparent;
        isolation: isolate;

        &::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background: rgba(var(--bg-rgb), 0.5);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            pointer-events: none;
        }
    }
`;

const Mark = styled.span`
    display: grid;
    place-items: center;
    align-self: center;
    width: 26px;
    height: 26px;
    margin-left: 12px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`;

const Tabs = styled.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    flex: 0 1 auto;
    margin-left: 10px;
    padding-top: 5px;
`;

const Scroller = styled.div`
    display: flex;
    align-items: flex-end;
    gap: 4px;
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
`;

/** A group's chip and its tabs, tied together by a line in the group's own colour. */
const GroupBlock = styled.div<{ $color: string }>`
    position: relative;
    display: flex;
    align-items: flex-end;
    gap: 4px;
    flex: 0 0 auto;

    &::after {
        content: "";
        position: absolute;
        z-index: 1;
        right: 2px;
        bottom: 0;
        left: 2px;
        height: 2px;
        border-radius: 1px;
        background: ${({$color}) => $color};
        pointer-events: none;
    }
`;

/** The name and colour of a tab group, drawn before the tabs it holds. */
const GroupChip = styled.button<{ $collapsed: boolean }>`
    display: flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    flex: 0 0 auto;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: ${({$collapsed}) => $collapsed ? "rgba(var(--accent-rgb), 0.10)" : "var(--bg-card)"};
    color: ${({$collapsed}) => $collapsed ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
    }
`;

const GroupDot = styled.span`
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
`;

const GroupName = styled.span`
    max-width: 92px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const GroupCount = styled.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`;

const GroupArrow = styled.span<{ $collapsed: boolean }>`
    display: grid;
    place-items: center;
    transform: rotate(${({$collapsed}) => $collapsed ? "0deg" : "90deg"});
    transition: transform 120ms ease;

    svg {
        width: 9px;
        height: 9px;
        stroke-width: 1.4;
    }
`;

/** The tabs of a collapsed group, listed under its chip while the pointer is on it. */
const GroupPopup = styled.div`
    position: fixed;
    z-index: 2600;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 200px;
    max-width: 300px;
    max-height: min(60vh, 420px);
    overflow-y: auto;
    padding: 6px;
    border: 1px solid var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-menu);
    ${menuInStyle}
`;

const GroupPopupItem = styled.button<{ $dragging: boolean; $drop: "before" | "after" | null }>`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-width: 0;
    padding: 5px 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    opacity: ${({$dragging}) => $dragging ? 0.45 : 1};
    ${({$drop}) => $drop === "before"
        ? "box-shadow: inset 0 2px 0 var(--accent-primary);"
        : $drop === "after"
            ? "box-shadow: inset 0 -2px 0 var(--accent-primary);"
            : ""}

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }

    span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

const ScrollButton = styled.button`
    display: grid;
    place-items: center;
    width: 20px;
    height: 26px;
    flex-shrink: 0;
    margin-bottom: 2px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    svg {
        width: 10px;
        height: 10px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.4;
    }

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

const Tab = styled.button<{ $active: boolean; $dragging: boolean; $dropAfter: boolean; $pinned: boolean; $selected: boolean; $split: boolean; $dropTarget: boolean }>`
    display: flex;
    align-items: center;
    gap: 7px;
    width: ${({$pinned, $split}) => $pinned ? "40px" : $split ? "300px" : "176px"};
    height: 32px;
    flex: 0 0 auto;
    justify-content: ${({$pinned}) => $pinned ? "center" : "flex-start"};
    padding: ${({$pinned}) => $pinned ? "0" : "0 6px 0 10px"};
    border: 1px solid ${({$dropTarget, $active, $selected}) => $dropTarget
            ? "var(--accent-primary)"
            : $active ? "var(--border-color)" : $selected ? "rgba(var(--accent-rgb), 0.45)" : "transparent"};
    border-bottom: 0;
    border-radius: 9px 9px 0 0;
    background: ${({$active, $selected}) => $active
            ? "rgba(var(--accent-rgb), 0.10)"
            : $selected ? "rgba(var(--accent-rgb), 0.17)" : "transparent"};
    color: ${({$active}) => $active ? "var(--text-primary)" : "var(--text-muted)"};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    opacity: ${({$dragging}) => $dragging ? 0.45 : 1};
    box-shadow: ${({$dropTarget, $dropAfter, $active}) => $dropTarget
            ? `inset ${$dropAfter ? "-3px" : "3px"} 0 0 var(--accent-primary), 0 0 12px rgba(var(--accent-rgb), 0.22)`
            : $active ? "inset 0 -2px 0 var(--accent-primary)" : "none"};
    transition: background 120ms ease, color 120ms ease, opacity 120ms ease, box-shadow 120ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-muted)"};
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }

    &:hover > span:last-child {
        opacity: 1;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -2px;
    }
`;

const TabName = styled.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const TabDivider = styled.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    opacity: 0.7;
`;

const TabClose = styled.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 4px;
    opacity: 0;

    svg {
        width: 8px;
        height: 8px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.3;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
        color: var(--text-primary);
    }
`;

/** The empty run after the last tab, so a tab or a group can be dropped at the very end. */
const Tail = styled.div`
    flex: 1;
    min-width: 12px;
    align-self: stretch;
`;

const NewTab = styled.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    margin-bottom: 2px;
    border: 1px solid transparent;
    border-radius: 8px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        border-color: var(--border-color);
        color: var(--text-primary);
    }
`;

const DragArea = styled.div`
    flex: 1;
    min-width: 28px;
`;

const Controls = styled.div`
    display: flex;
    flex-shrink: 0;
`;

const TrayButton = styled.button<{ $active: boolean }>`
    position: relative;
    display: grid;
    place-items: center;
    width: 34px;
    height: 100%;
    border: 0;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.12)" : "transparent"};
    color: var(--text-secondary);
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`;

const UtilityButton = styled.button<{ $active: boolean }>`
    display: grid;
    place-items: center;
    width: 34px;
    height: 100%;
    border: 0;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.12)" : "transparent"};
    color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-secondary)"};
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`;

const ControlButton = styled.button`
    display: grid;
    place-items: center;
    width: 46px;
    height: 100%;
    border: 0;
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 100ms ease, color 100ms ease;

    svg {
        width: 10px;
        height: 10px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.2;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -2px;
    }
`;

const CloseButton = styled(ControlButton)`
    &:hover {
        background: #e81123;
        color: #fff;
    }
`;
