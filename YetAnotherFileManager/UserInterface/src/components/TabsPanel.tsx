import {useRef} from "react";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {TabGroupInfo, TabInfo} from "../tabs";
import {useDismissable} from "../ui/dismiss";
import {sectionLabel} from "../ui/atoms";
import {PanelBody, PanelClose, PanelHead, PanelSurface, PanelTitle, PanelTrigger} from "../ui/panelChrome";
import {plural} from "../utils/format";
import {
    ArchiveIcon,
    ClockIcon,
    CrossIcon,
    FolderIcon,
    GearIcon,
    HomeIcon,
    ImageIcon,
    PinIcon,
    TabsIcon,
    TrashIcon,
} from "./Icons";

/** A group that was saved and closed, as the panel lists it. */
export interface SavedGroupInfo {
    name: string;
    color: string;
    count: number;
}

interface TabsPanelProps {
    /** Every open tab, including the ones a collapsed group keeps out of the strip. */
    tabs: TabInfo[];
    groups: TabGroupInfo[];
    savedGroups: SavedGroupInfo[];
    /** Shows one tab, by its id. */
    onSelect: (id: string) => void;
    /** Brings back a closed group, by its place in {@link savedGroups}. */
    onRestoreGroup: (index: number) => void;
    /** Opens the history page; Ctrl opens it in a new tab. */
    onOpenHistory: (newTab: boolean) => void;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

/**
 * The list behind the title bar's tab button: every open tab in strip order, the groups that are
 * closed, and the way into the history page.
 */
export function TabsPanel({tabs, groups, savedGroups, onSelect, onRestoreGroup, onOpenHistory, open, onOpenChange}: TabsPanelProps) {
    const t = useTranslation();
    const root = useRef<HTMLDivElement | null>(null);
    const setOpen = onOpenChange;

    useDismissable(root, () => setOpen(false), {enabled: open});

    return (
        <Root ref={root}>
            <PanelTrigger
                $active={open}
                onClick={() => setOpen(!open)}
                title={t("all_tabs")}
                type="button"
            >
                <TabsIcon size={15}/>
            </PanelTrigger>

            {open && (
                <PanelSurface $maxHeight="min(70vh, 520px)" $width="390px">
                    <PanelHead>
                        <PanelTitle><TabsIcon size={12}/>{t("all_tabs")}</PanelTitle>
                        <PanelClose onClick={() => setOpen(false)} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </PanelClose>
                    </PanelHead>

                    <PanelBody>
                        <Section>{t("open_tabs")}</Section>
                        {tabs.map((tab) => {
                            const group = tab.groupId ? groups.find((item) => item.id === tab.groupId) : undefined;

                            return (
                                <Row
                                    key={tab.id}
                                    onClick={() => {
                                        setOpen(false);
                                        onSelect(tab.id);
                                    }}
                                    title={tab.path || tab.title}
                                    type="button"
                                >
                                    <Glyph><TabIcon tab={tab}/></Glyph>
                                    <Text>
                                        <Name>
                                            {tab.pinned && <PinGlyph><PinIcon size={9}/></PinGlyph>}
                                            {tab.title}
                                        </Name>
                                        <Meta>
                                            {group && <GroupTag><Dot $color={group.color}/>{group.name}</GroupTag>}
                                            <Path>{tab.path}</Path>
                                        </Meta>
                                    </Text>
                                </Row>
                            );
                        })}

                        <Section>{t("saved_groups")}</Section>
                        {savedGroups.length === 0
                            ? <Empty>{t("no_closed_groups")}</Empty>
                            : savedGroups.map((group, index) => (
                                <Row
                                    key={`${group.name}-${index}`}
                                    onClick={() => {
                                        setOpen(false);
                                        onRestoreGroup(index);
                                    }}
                                    title={`${group.name} (${group.count})`}
                                    type="button"
                                >
                                    <Glyph><Ring $color={group.color}/></Glyph>
                                    <Text>
                                        <Name>{group.name}</Name>
                                        <Path>{plural(t, group.count, "k_1_item", "count_items")}</Path>
                                    </Text>
                                </Row>
                            ))}
                    </PanelBody>

                    <Footer onClick={(event) => {
                        setOpen(false);
                        onOpenHistory(event.ctrlKey || event.metaKey);
                    }} title={t("history")} type="button">
                        <ClockIcon size={14}/>
                        {t("history")}
                    </Footer>
                </PanelSurface>
            )}
        </Root>
    );
}

/** A tab's glyph, matching the one the strip uses. */
function TabIcon({tab}: { tab: TabInfo }) {
    switch (tab.kind) {
        case "home":
            return <HomeIcon size={13}/>;
        case "settings":
            return <GearIcon size={13}/>;
        case "recycle":
            return <TrashIcon size={13}/>;
        case "gallery":
            return <ImageIcon size={13}/>;
        case "history":
            return <ClockIcon size={13}/>;
        default:
            return tab.archive ? <ArchiveIcon size={13}/> : <FolderIcon size={13}/>;
    }
}

const Root = styled.div`
    position: relative;
    display: flex;
`;

/** The groups' captions are a step smaller than a page heading, so they set their own size. */
const Section = styled.span`
    padding: 9px 12px 5px;
    ${sectionLabel}
    font-size: 9px;
`;

const Row = styled.button`
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 8px 12px;
    border: 0;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.12);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: background 120ms ease;

    &:last-child {
        border-bottom: 0;
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
    }
`;

const Glyph = styled.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--text-muted);
`;

const Text = styled.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`;

const Name = styled.span`
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const PinGlyph = styled.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    color: var(--accent-primary);
`;

const Path = styled.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

/** The path and, for a grouped tab, the group it belongs to on the same line. */
const Meta = styled.span`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`;

const GroupTag = styled.span`
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 10px;
    white-space: nowrap;
`;

const Dot = styled.span<{ $color: string }>`
    width: 7px;
    height: 7px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({$color}) => $color};
`;

const Ring = styled.span<{ $color: string }>`
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border: 1.5px solid ${({$color}) => $color};
    border-radius: 50%;
`;

const Empty = styled.p`
    padding: 12px 12px 16px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`;

const Footer = styled.button`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    border: 0;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.04);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`;
