import {useRef, useState} from "react";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {cardSurface} from "../../ui/panel";
import {PanelBody, PanelClose, PanelHead, PanelSurface, PanelTitle, PanelTrigger} from "../../ui/panelChrome";
import {useDismissable} from "../../ui/dismiss";
import {Range, rangeFill} from "../../ui/inputs";
import {defaultPanelSizes} from "../../panels/sizes";
import type {PanelSizes} from "../../panels/types";
import {GridIcon, ListIcon, PanelIcon, RefreshIcon, SplitIcon, CrossIcon} from "../Icons";

/**
 * One folder panel's own sizes, in the card the view menu draws the window-wide ones in: the same
 * head, the same two sliders and the same reset beside each. A block on the overview can therefore
 * be smaller than the folder it shows without changing what that folder opens as.
 */
export function PanelSizeMenu({iconSize, gridSize, onChange}: {
    iconSize: number;
    gridSize: number;
    onChange: (patch: Partial<PanelSizes>) => void;
}) {
    const t = useTranslation();
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement | null>(null);
    const reset = defaultPanelSizes();

    useDismissable(root, () => setOpen(false), {enabled: open, escape: true});

    return (
        <SizeMenuRoot ref={root}>
            <SizeTrigger
                $active={open}
                onClick={() => setOpen((current) => !current)}
                title={t("view")}
                type="button"
            >
                <SplitIcon size={12}/>
            </SizeTrigger>

            {open && (
                <PanelSurface $maxHeight="min(320px, calc(100vh - 90px))" $width="252px">
                    <PanelHead>
                        <PanelTitle><PanelIcon size={12}/>{t("view")}</PanelTitle>
                        <PanelClose onClick={() => setOpen(false)} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </PanelClose>
                    </PanelHead>

                    <PanelBody $gap="8px" $padding="10px 12px 12px">
                        <SizeGroup>
                            <SizeField>
                                <SizeLabel>
                                    <ListIcon size={11}/>{t("list_icon_size")}
                                    <SizeValue>{iconSize}px</SizeValue>
                                </SizeLabel>
                                <SizeTrack>
                                    <Range
                                        $fill={rangeFill(iconSize, 16, 48)}
                                        aria-label={t("list_icon_size")}
                                        max={48}
                                        min={16}
                                        onChange={(event) => onChange({iconSize: Number(event.target.value)})}
                                        step={2}
                                        type="range"
                                        value={iconSize}
                                    />
                                    <SizeReset
                                        aria-label={t("reset")}
                                        disabled={iconSize === reset.iconSize}
                                        onClick={() => onChange({iconSize: reset.iconSize})}
                                        title={t("reset")}
                                        type="button"
                                    >
                                        <RefreshIcon size={11}/>
                                    </SizeReset>
                                </SizeTrack>
                            </SizeField>

                            <SizeField>
                                <SizeLabel>
                                    <GridIcon size={11}/>{t("grid_size")}
                                    <SizeValue>{gridSize}px</SizeValue>
                                </SizeLabel>
                                <SizeTrack>
                                    <Range
                                        $fill={rangeFill(gridSize, 100, 260)}
                                        aria-label={t("grid_size")}
                                        max={260}
                                        min={100}
                                        onChange={(event) => onChange({gridSize: Number(event.target.value)})}
                                        step={4}
                                        type="range"
                                        value={gridSize}
                                    />
                                    <SizeReset
                                        aria-label={t("reset")}
                                        disabled={gridSize === reset.gridSize}
                                        onClick={() => onChange({gridSize: reset.gridSize})}
                                        title={t("reset")}
                                        type="button"
                                    >
                                        <RefreshIcon size={11}/>
                                    </SizeReset>
                                </SizeTrack>
                            </SizeField>
                        </SizeGroup>
                    </PanelBody>
                </PanelSurface>
            )}
        </SizeMenuRoot>
    );
}

/** Anchors the size card under its button, the way the view menu anchors its own panel. */
const SizeMenuRoot = styled.div`
    position: relative;
    display: inline-flex;
`;

/**
 * The panel head is a row of 22px squares, so the shared trigger takes that size instead of the
 * title bar's full height; its colours and hover are the ones the view menu's button already has.
 */
const SizeTrigger = styled(PanelTrigger)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`;

/** One block of related settings, drawn as the same card the view menu puts its sliders in. */
const SizeGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${cardSurface}
`;

const SizeField = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

const SizeLabel = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

/** The number beside a slider, in the monospaced face the view menu shows it in. */
const SizeValue = styled.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`;

/** The track and the reset that puts it back where it started. */
const SizeTrack = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
`;

/**
 * The reset pill beside each slider. It is the view menu's own recipe, which is local to that
 * file; the two cards are meant to be the same card, so the shape is written out here rather than
 * invented a second way.
 */
const SizeReset = styled.button`
    padding: 3px 7px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    line-height: 0;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        display: block;
    }

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;
