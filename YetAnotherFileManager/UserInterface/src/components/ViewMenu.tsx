import {useEffect, useRef, useState} from "react";
import styled from "styled-components";
import type {DirectoryView, ResolvedView} from "../api/files";
import {defaultViewSettings} from "../api/files";
import {GlobalTag} from "./GlobalTag";
import {elevatedPanel} from "../ui/panel";
import {panelInStyle} from "../ui/motion";
import {ViewColumns, ResetColumnWidthsEvent} from "./FileList";
import {CrossIcon, EyeIcon, GridIcon, ListIcon, PanelIcon, RefreshIcon, SplitIcon} from "./Icons";
import {type LocalizationKey, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** One column the menu can tick; the label is a translation key like every other one. */
export interface ViewMenuColumn {
    id: string;
    label: LocalizationKey;
}

export interface ViewMenuProps {
    /** The list/grid layout of a folder; a page without one leaves it out, dropping those groups. */
    view?: ResolvedView;
    onChange?: (change: Partial<DirectoryView>) => void;
    /** The columns the page shows; a page with its own list passes it as {@link columnList}. */
    columns?: string[];
    /** The columns this page can show, in menu order; the file list's when absent. */
    columnList?: ViewMenuColumn[];
    onColumns?: (columns: string[]) => void;
    /** The preview strip under the list; a page without one leaves it out. */
    showImages?: boolean;
    onShowImages?: (value: boolean) => void;
    /** Off for a page that exists once, where no setting can reach other folders. */
    global?: boolean;
    /** Off where the columns keep fixed widths, so there is nothing to reset. */
    resetWidths?: boolean;
    /** Off for a page whose rows keep the shell's icon size, which cannot be dragged bigger. */
    listIconSize?: boolean;
    /** Off for a page that only draws a grid, where a list mode would have nothing to show. */
    modeSwitch?: boolean;
    /** Off for a page without columns of its own, such as the wall of pictures. */
    columnsPanel?: boolean;
    /** Where a size's reset goes; the app's own defaults unless a page was born with another. */
    resetSizes?: { iconSize?: number; gridSize?: number };
    disabled?: boolean;
    /** The window may drive the panel, so a shortcut can open it; the picker leaves it local. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** The key combinations the button advertises, already made readable. */
    shortcut?: string;
}

/** The file list's columns, the link target included: it is drawn inside the name cell. */
const FileColumns: ViewMenuColumn[] = [
    ...ViewColumns,
    {id: "linkTarget", label: "link_target_after_the_name"},
];

/** The capture-style view button that sits with the window controls, and the panel it opens. */
export function ViewMenu({
                             view,
                             onChange,
                             columns,
                             columnList,
                             onColumns,
                             showImages,
                             onShowImages,
                             global = true,
                             resetWidths = true,
                             listIconSize = true,
                             modeSwitch = true,
                             columnsPanel = true,
                             resetSizes,
                             disabled,
                             open: controlledOpen,
                             onOpenChange,
                             shortcut = "",
                         }: ViewMenuProps) {
    const t = useTranslation();
    const [localOpen, setLocalOpen] = useState(false);
    const open = controlledOpen ?? localOpen;
    const setOpen = onOpenChange ?? setLocalOpen;
    const root = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!open) return;
        const close = () => setOpen(false);

        const closeOnPointer = (event: PointerEvent) => {
            if (!root.current?.contains(event.target as Node)) setOpen(false);
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };

        window.addEventListener("pointerdown", closeOnPointer);
        window.addEventListener("blur", close);
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            window.removeEventListener("pointerdown", closeOnPointer);
            window.removeEventListener("blur", close);
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [open]);

    useEffect(() => {
        if (disabled) setOpen(false);
    }, [disabled]);

    const listed = columnList ?? FileColumns;
    const visible = columns ?? view?.columns ?? [];
    /** A page without a grid has no mode to switch and no sizes to drag. */
    const layout = view !== undefined && onChange !== undefined;

    // What a reset goes back to: the app's defaults, or the ones the page was born with.
    const defaults = defaultViewSettings();
    const resetIconSize = resetSizes?.iconSize ?? defaults.iconSize;
    const resetGridSize = resetSizes?.gridSize ?? defaults.gridSize;

    const toggleColumn = (id: string) => {
        const wanted = new Set(visible);
        if (wanted.has(id)) wanted.delete(id);
        else wanted.add(id);

        // Keep the menu's order no matter which box was ticked last.
        onColumns?.(listed.map((column) => column.id).filter((column) => wanted.has(column)));
    };

    return (
        <Root ref={root}>
            <Trigger
                $active={open}
                data-shortcut={shortcut || undefined}
                disabled={disabled}
                onClick={() => setOpen(!open)}
                title={t("view")}
                type="button"
            >
                {view?.mode === "grid" ? <GridIcon size={14}/> : <ListIcon size={14}/>}
            </Trigger>

            {open && (
                <Panel>
                    <Head>
                        <Title><PanelIcon size={12}/>{t("view")}</Title>
                        <Close onClick={() => setOpen(false)} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </Close>
                    </Head>

                    <Body>
                        {layout && (
                            <>
                                {modeSwitch && (
                                    <Segmented>
                                        <Choice $on={view.mode === "list"} onClick={() => onChange!({mode: "list"})} type="button">
                                            <ListIcon size={12}/> {t("list")}
                                        </Choice>
                                        <Choice $on={view.mode === "grid"} onClick={() => onChange!({mode: "grid"})} type="button">
                                            <GridIcon size={12}/> {t("grid")}
                                        </Choice>
                                    </Segmented>
                                )}

                                <Group>
                                    {listIconSize && (
                                        <Slider>
                                            <FieldLabel>
                                                <ListIcon size={11}/>{t("list_icon_size")}
                                                <SizeValue>{view.iconSize}px</SizeValue>
                                            </FieldLabel>
                                            <Track>
                                                <Range
                                                    $fill={trackFill(view.iconSize, 16, 48)}
                                                    aria-label={t("list_icon_size")}
                                                    max={48}
                                                    min={16}
                                                    onChange={(event) => onChange!({iconSize: Number(event.target.value)})}
                                                    step={2}
                                                    type="range"
                                                    value={view.iconSize}
                                                />
                                                <SizeReset
                                                    aria-label={t("reset")}
                                                    disabled={view.iconSize === resetIconSize}
                                                    onClick={() => onChange!({iconSize: resetIconSize})}
                                                    title={t("reset")}
                                                    type="button"
                                                >
                                                    <RefreshIcon size={11}/>
                                                </SizeReset>
                                            </Track>
                                        </Slider>
                                    )}
                                    <Slider>
                                        <FieldLabel>
                                            <GridIcon size={11}/>{t("grid_size")}
                                            <SizeValue>{view.gridSize}px</SizeValue>
                                        </FieldLabel>
                                        <Track>
                                            <Range
                                                $fill={trackFill(view.gridSize, 100, 260)}
                                                aria-label={t("grid_size")}
                                                max={260}
                                                min={100}
                                                onChange={(event) => onChange!({gridSize: Number(event.target.value)})}
                                                step={4}
                                                type="range"
                                                value={view.gridSize}
                                            />
                                            <SizeReset
                                                aria-label={t("reset")}
                                                disabled={view.gridSize === resetGridSize}
                                                onClick={() => onChange!({gridSize: resetGridSize})}
                                                title={t("reset")}
                                                type="button"
                                            >
                                                <RefreshIcon size={11}/>
                                            </SizeReset>
                                        </Track>
                                    </Slider>
                                </Group>
                            </>
                        )}

                        {columnsPanel && (
                            <Group>
                                <GroupHead>
                                    <GroupTitle><SplitIcon size={11}/>{t("columns")}</GroupTitle>
                                    {global && <GlobalTag/>}
                                    {resetWidths && (
                                        <ResetButton
                                            onClick={() => window.dispatchEvent(new Event(ResetColumnWidthsEvent))}
                                            title={t("reset_column_widths")}
                                            type="button"
                                        >
                                            {t("reset_widths")}
                                        </ResetButton>
                                    )}
                                </GroupHead>
                                <Checks>
                                    {listed.map((column) => (
                                        <Check key={column.id}>
                                            <input
                                                checked={visible.includes(column.id)}
                                                onChange={() => toggleColumn(column.id)}
                                                type="checkbox"
                                            />
                                            <span>{t(column.label)}</span>
                                        </Check>
                                    ))}
                                </Checks>
                            </Group>
                        )}

                        {showImages !== undefined && onShowImages !== undefined && (
                            <Group>
                                <GroupHead>
                                    <GroupTitle><EyeIcon size={11}/>{t("preview_panel")}</GroupTitle>
                                    {global && <GlobalTag/>}
                                </GroupHead>
                                <Check>
                                    <input
                                        checked={showImages}
                                        onChange={() => onShowImages(!showImages)}
                                        type="checkbox"
                                    />
                                    <span>{t("preview_under_the_list")}</span>
                                </Check>
                            </Group>
                        )}
                    </Body>
                </Panel>
            )}
        </Root>
    );
}

/** Where the thumb sits on its track, so the filled part of the slider matches the value. */
const trackFill = (value: number, min: number, max: number) =>
    Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

const Root = styled.div`
    position: relative;
    display: flex;
    height: 100%;
`;

const Trigger = styled.button<{ $active: boolean }>`
    display: grid;
    place-items: center;
    width: 38px;
    height: 100%;
    border: 0;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.12)" : "transparent"};
    color: ${({$active}) => $active ? "var(--accent-primary)" : "var(--text-secondary)"};
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        background: transparent;
        opacity: 0.4;
        cursor: default;
    }
`;

const Panel = styled.div`
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    width: 320px;
    max-height: min(600px, calc(100vh - 60px));
    overflow: hidden;
    ${elevatedPanel}
    ${panelInStyle}
`;

const Head = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 12px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
    flex-shrink: 0;
`;

const Title = styled.span`
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

const Close = styled.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

const Body = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 12px 12px;
`;

/** One block of related settings, drawn as the same card the share and history panels use. */
const Group = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.34);
`;

const Segmented = styled.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`;

const Choice = styled.button<{ $on: boolean }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    flex: 1;
    padding: 5px 6px;
    border: 1px solid ${({$on}) => $on ? "rgba(var(--accent-rgb), 0.55)" : "transparent"};
    border-radius: var(--radius-sm);
    background: ${({$on}) => $on ? "rgba(var(--accent-rgb), 0.16)" : "transparent"};
    color: ${({$on}) => $on ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 11px;
    font-weight: ${({$on}) => $on ? 600 : 500};
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        color: ${({$on}) => $on ? "var(--accent-primary)" : "currentColor"};
    }

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;

const GroupHead = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`;

const GroupTitle = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

/** Sits at the right end of the Columns title, so resetting is one click from where widths are set. */
const ResetButton = styled.button`
    margin-left: auto;
    padding: 2px 8px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    letter-spacing: 0;
    text-transform: none;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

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

/** The same pill with a glyph instead of a word, for the size sliders it sits beside. */
const SizeReset = styled(ResetButton)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`;

const Slider = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

/** The track and the reset that puts it back where it started. */
const Track = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
`;

const FieldLabel = styled.span`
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

const SizeValue = styled.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`;

/**
 * A range input drawn like the rest of the panel: a thin track that fills with the accent and a
 * round thumb, instead of the engine's own slider, which ignores the theme.
 */
const Range = styled.input<{ $fill: number }>`
    width: 100%;
    height: 14px;
    margin: 0;
    background: transparent;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;

    &::-webkit-slider-runnable-track {
        height: 4px;
        border-radius: 999px;
        background: linear-gradient(
            to right,
            var(--accent-primary) 0%,
            var(--accent-primary) ${({$fill}) => $fill}%,
            rgba(var(--accent-rgb), 0.26) ${({$fill}) => $fill}%,
            rgba(var(--accent-rgb), 0.26) 100%
        );
    }

    &::-webkit-slider-thumb {
        appearance: none;
        -webkit-appearance: none;
        width: 12px;
        height: 12px;
        margin-top: -4px;
        border: 0;
        border-radius: 50%;
        background: var(--accent-primary);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.18), 0 1px 3px rgba(2, 6, 23, 0.5);
        transition: box-shadow 130ms ease;
    }

    &:hover::-webkit-slider-thumb {
        box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.24), 0 1px 3px rgba(2, 6, 23, 0.5);
    }

    &:focus-visible {
        outline: none;

        &::-webkit-slider-thumb {
            box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.32);
        }
    }
`;

/** The column list reads faster in two columns; the long entries take a row of their own. */
const Checks = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`;

const Check = styled.label<{ $wide?: boolean }>`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    padding: 4px 5px;
    border-radius: var(--radius-sm);
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;
    ${({$wide}) => $wide ? "grid-column: 1 / -1;" : ""}

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    input {
        display: grid;
        flex-shrink: 0;
        place-items: center;
        width: 14px;
        height: 14px;
        margin: 0;
        border: 1px solid var(--border-color-hover);
        border-radius: 4px;
        background: rgba(var(--bg-rgb), 0.55);
        cursor: pointer;
        transition: background 120ms ease, border-color 120ms ease;
        appearance: none;
        -webkit-appearance: none;

        &::after {
            content: "";
            width: 7px;
            height: 4px;
            border-bottom: 1.7px solid var(--selection-ink, #fff);
            border-left: 1.7px solid var(--selection-ink, #fff);
            opacity: 0;
            transform: rotate(-45deg) translateY(-1px);
        }

        &:checked {
            border-color: var(--accent-primary);
            background: var(--accent-primary);

            &::after {
                opacity: 1;
            }
        }

        &:focus-visible {
            outline: 2px solid var(--border-color-focus);
            outline-offset: 1px;
        }
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`;
