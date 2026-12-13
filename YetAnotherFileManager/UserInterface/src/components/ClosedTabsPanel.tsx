import {useRef} from "react";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {useDismissable} from "../ui/dismiss";
import {PanelBody, PanelClose, PanelHead, PanelSurface, PanelTitle, PanelTrigger} from "../ui/panelChrome";
import {viewKind} from "../views";
import {ClosedTabsIcon, CrossIcon} from "./Icons";
import {LocationGlyph, useLocationName} from "./LocationGlyph";

interface ClosedTabsPanelProps {
    /** The locations closed in this window, oldest first. */
    tabs: string[];
    /** Brings back one entry, by its place in {@link tabs}. */
    onRestore: (index: number) => void;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** The key combinations the button advertises, already made readable. */
    shortcut?: string;
}

/**
 * The tabs closed in this window, drawn in the title bar beside the operation history. It uses the
 * same button and panel shape as that history, so the two read as one family.
 */
export function ClosedTabsPanel({tabs, onRestore, open, onOpenChange, shortcut = ""}: ClosedTabsPanelProps) {
    const t = useTranslation();
    const locationName = useLocationName();
    const root = useRef<HTMLDivElement | null>(null);
    const setOpen = onOpenChange;

    useDismissable(root, () => setOpen(false), {enabled: open});

    return (
        <Root ref={root}>
            <PanelTrigger
                $active={open}
                data-shortcut={shortcut || undefined}
                onClick={() => setOpen(!open)}
                title={t("recently_closed_tabs")}
                type="button"
            >
                <ClosedTabsIcon size={15}/>
            </PanelTrigger>

            {open && (
                <PanelSurface $maxHeight="440px" $width="390px">
                    <PanelHead>
                        <PanelTitle><ClosedTabsIcon size={12}/>{t("recently_closed_tabs")}</PanelTitle>
                        <PanelClose onClick={() => setOpen(false)} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </PanelClose>
                    </PanelHead>

                    {tabs.length === 0
                        ? <Empty>{t("no_recently_closed_tabs")}</Empty>
                        : (
                            <PanelBody>
                                {[...tabs].reverse().map((location, offset) => {
                                    const index = tabs.length - 1 - offset;
                                    const kind = viewKind(location);

                                    return (
                                        <Row
                                            key={`${index}-${location}`}
                                            onClick={() => {
                                                setOpen(false);
                                                onRestore(index);
                                            }}
                                            title={location}
                                            type="button"
                                        >
                                            <LocationGlyph location={location}/>
                                            <Text>
                                                <Name>
                                                    {locationName(location)}
                                                </Name>
                                                <Path>{kind ? locationName(location) : location}</Path>
                                            </Text>
                                        </Row>
                                    );
                                })}
                            </PanelBody>
                        )}
                </PanelSurface>
            )}
        </Root>
    );
}

const Root = styled.div`
    position: relative;
    display: flex;
`;

const Row = styled.button`
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 9px 12px;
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

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`;

const Text = styled.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`;

const Name = styled.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Path = styled.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Empty = styled.p`
    padding: 22px 14px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
`;
