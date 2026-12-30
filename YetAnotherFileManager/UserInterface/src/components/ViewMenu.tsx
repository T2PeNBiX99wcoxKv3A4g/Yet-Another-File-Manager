import {type ReactNode, useEffect, useRef, useState} from "react";
import styled from "styled-components";
import {type DirectoryView, type ResolvedView} from "../api/files";
import {GlobalTag} from "./GlobalTag";
import {cardSurface} from "../ui/panel";
import {Range, rangeFill} from "../ui/inputs";
import {useDismissable} from "../ui/dismiss";
import {PanelBody, PanelClose, PanelHead, PanelSurface, PanelTitle, PanelTrigger} from "../ui/panelChrome";
import {LayoutPreview} from "../ui/layoutPreview";
import {ResetColumnWidthsEvent, ViewColumns} from "../ui/viewColumns";
import {AutoIcon, CrossIcon, EyeIcon, GridIcon, ListIcon, PanelIcon, RefreshIcon, SplitIcon} from "./Icons";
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
    /** Extra checkboxes a page needs in the panel, drawn with the same rows as the columns. */
    toggles?: { id: string; label: ReactNode; checked: boolean; onChange: (checked: boolean) => void }[];
    /** The heading over {@link toggles}, drawn like the columns one; without it the rows go bare. */
    togglesTitle?: LocalizationKey;
    /** Whether the mode switch offers Auto beside list and grid. */
    autoMode?: boolean;
    /** Whether list view draws its type sections; absent on pages that cannot group. */
    showListCategories?: boolean;
    onShowListCategories?: (value: boolean) => void;
    /** Whether grid view draws its type sections; absent on pages that cannot group. */
    showGridCategories?: boolean;
    onShowGridCategories?: (value: boolean) => void;
    /** The preview strip under the list; a page without one leaves it out. */
    showImages?: boolean;
    onShowImages?: (value: boolean) => void;
    /** File previews in list rows. */
    showListPreviews?: boolean;
    onShowListPreviews?: (value: boolean) => void;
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
    /**
     * What the reset buttons of the two sliders go back to. The window passes the defaults the
     * host configured; a page that has no settings to read falls back to the menu's own numbers.
     */
    defaults?: { iconSize: number; gridSize: number };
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
                             toggles,
                             togglesTitle,
                             autoMode = false,
                             showListCategories,
                             onShowListCategories,
                             showGridCategories,
                             onShowGridCategories,
                             showImages,
                             onShowImages,
                             showListPreviews,
                             onShowListPreviews,
                             global = true,
                             resetWidths = true,
                             listIconSize = true,
                             modeSwitch = true,
                             columnsPanel = true,
                             resetSizes,
                             defaults,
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

    useDismissable(root, () => setOpen(false), {enabled: open, escape: true});

    useEffect(() => {
        if (disabled) setOpen(false);
    }, [disabled]);

    const listed = columnList ?? FileColumns;
    const visible = columns ?? view?.columns ?? [];
    /** A page without a grid has no mode to switch and no sizes to drag. */
    const layout = view !== undefined && onChange !== undefined;

    // What a reset goes back to: the page's own numbers, the defaults the window passed, or the
    // menu's own pair — the last one for a page that has no settings to read, such as the share.
    const resetIconSize = resetSizes?.iconSize ?? defaults?.iconSize ?? 16;
    const resetGridSize = resetSizes?.gridSize ?? defaults?.gridSize ?? 120;

    const toggleColumn = (id: string) => {
        const wanted = new Set(visible);
        if (wanted.has(id)) wanted.delete(id);
        else wanted.add(id);

        // Keep the menu's order no matter which box was ticked last.
        onColumns?.(listed.map((column) => column.id).filter((column) => wanted.has(column)));
    };

    return (
        <Root ref={root}>
            <PanelTrigger
                $active={open}
                data-shortcut={shortcut || undefined}
                disabled={disabled}
                onClick={() => setOpen(!open)}
                title={t("view")}
                type="button"
            >
                {view?.mode === "auto"
                    ? <AutoIcon size={14}/>
                    : view?.mode === "grid" ? <GridIcon size={14}/> : <ListIcon size={14}/>}
            </PanelTrigger>

            {open && (
                <PanelSurface $maxHeight="calc(100vh - 60px)" $width="320px">
                    <PanelHead>
                        <PanelTitle><PanelIcon size={12}/>{t("view")}</PanelTitle>
                        <PanelClose onClick={() => setOpen(false)} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </PanelClose>
                    </PanelHead>

                    <PanelBody $gap="8px" $padding="10px 12px 12px">
                        {layout && (
                            <>
                                {modeSwitch && (
                                    <Segmented>
                                        {autoMode && (
                                            <Choice $on={view.mode === "auto"} onClick={() => onChange!({mode: "auto"})}
                                                    type="button">
                                                <LayoutPreview active={view.mode === "auto"} mode="auto"/>
                                                {t("auto")}
                                            </Choice>
                                        )}
                                        <Choice $on={view.mode === "list"} onClick={() => onChange!({mode: "list"})} type="button">
                                            <LayoutPreview active={view.mode === "list"} mode="list"/>
                                            {t("list")}
                                        </Choice>
                                        <Choice $on={view.mode === "grid"} onClick={() => onChange!({mode: "grid"})} type="button">
                                            <LayoutPreview active={view.mode === "grid"} mode="grid"/>
                                            {t("grid")}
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
                                                    $fill={rangeFill(view.iconSize, 16, 48)}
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
                                                $fill={rangeFill(view.gridSize, 100, 260)}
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

                        {toggles && toggles.length > 0 && (
                            <Group>
                                {togglesTitle && (
                                    <GroupHead>
                                        <GroupTitle><EyeIcon size={11}/>{t(togglesTitle)}</GroupTitle>
                                    </GroupHead>
                                )}
                                <Checks>
                                    {toggles.map((toggle) => (
                                        <Check key={toggle.id}>
                                            <input
                                                checked={toggle.checked}
                                                onChange={(event) => toggle.onChange(event.currentTarget.checked)}
                                                type="checkbox"
                                            />
                                            <span>{toggle.label}</span>
                                        </Check>
                                    ))}
                                </Checks>
                            </Group>
                        )}

                        {((showListCategories !== undefined && onShowListCategories !== undefined)
                            || (showGridCategories !== undefined && onShowGridCategories !== undefined)) && (
                            <Group>
                                <GroupHead>
                                    <GroupTitle><GridIcon size={11}/>{t("categories")}</GroupTitle>
                                    {global && <GlobalTag/>}
                                </GroupHead>
                                <Checks>
                                    {showListCategories !== undefined && onShowListCategories !== undefined && (
                                        <Check>
                                            <input
                                                checked={showListCategories}
                                                onChange={(event) => onShowListCategories(event.currentTarget.checked)}
                                                type="checkbox"
                                            />
                                            <span>{t("show_categories_in_list_view")}</span>
                                        </Check>
                                    )}
                                    {showGridCategories !== undefined && onShowGridCategories !== undefined && (
                                        <Check>
                                            <input
                                                checked={showGridCategories}
                                                onChange={(event) => onShowGridCategories(event.currentTarget.checked)}
                                                type="checkbox"
                                            />
                                            <span>{t("show_categories_in_grid_view")}</span>
                                        </Check>
                                    )}
                                </Checks>
                            </Group>
                        )}

                        {((showImages !== undefined && onShowImages !== undefined)
                            || (showListPreviews !== undefined && onShowListPreviews !== undefined)) && (
                            <Group>
                                <GroupHead>
                                    <GroupTitle><EyeIcon size={11}/>{t("preview_panel")}</GroupTitle>
                                    {global && <GlobalTag/>}
                                </GroupHead>
                                {showImages !== undefined && onShowImages !== undefined && (
                                    <Check>
                                        <input
                                            checked={showImages}
                                            onChange={(event) => onShowImages(event.currentTarget.checked)}
                                            type="checkbox"
                                        />
                                        <span>{t("preview_under_the_list")}</span>
                                    </Check>
                                )}
                                {showListPreviews !== undefined && onShowListPreviews !== undefined && (
                                    <Check>
                                        <input
                                            checked={showListPreviews}
                                            onChange={(event) => onShowListPreviews(event.currentTarget.checked)}
                                            type="checkbox"
                                        />
                                        <span>{t("show_previews_in_list_view")}</span>
                                    </Check>
                                )}
                            </Group>
                        )}
                    </PanelBody>
                </PanelSurface>
            )}
        </Root>
    );
}

const Root = styled.div`
    position: relative;
    display: flex;
    height: 100%;
`;

/** One block of related settings, drawn as the same card the share and history panels use. */
const Group = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${cardSurface}
`;

const Segmented = styled.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`;

/** One half of the switch: the layout itself over its name, so the choice is shown and still read. */
const Choice = styled.button<{ $on: boolean }>`
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex: 1;
    padding: 6px;
    border: 1px solid ${({$on}) => $on ? "rgba(var(--accent-rgb), 0.55)" : "transparent"};
    border-radius: var(--radius-sm);
    background: ${({$on}) => $on ? "rgba(var(--accent-rgb), 0.16)" : "transparent"};
    color: ${({$on}) => $on ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 11px;
    font-weight: ${({$on}) => $on ? 600 : 500};
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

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
