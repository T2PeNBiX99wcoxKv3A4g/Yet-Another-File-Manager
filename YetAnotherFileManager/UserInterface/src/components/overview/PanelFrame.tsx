import {type LocalizationKey, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {Panel, PanelSizes, ViewMode} from "../../panels";
import {defaultPanelSizes} from "../../panels/sizes";
import {PanelGlyph} from "../../panels/glyph";
import {getPanelDefinition} from "../../panels/registry";
import {IconPicker} from "../IconPicker";
import {ArrowUpIcon, CrossIcon, GridIcon, ListIcon, PinIcon} from "../Icons";
import {PanelSizeMenu} from "./PanelSizeMenu";
import {useOverviewPanel} from "./context";
import {
    Head,
    HeadEnd,
    HeadStart,
    IconAnchor,
    IconButton,
    IconTrigger,
    Scroller,
    Section,
    Title,
    TitleInput,
} from "./styles";

interface PanelFrameProps {
    panel: Panel;
    index: number;
    count: number;
    onMove: (offset: number) => void;
    onRename: (value: string) => void;
    onSetView: (view: ViewMode) => void;
    onTogglePin: () => void;
    onRemove: () => void;
    onSetIcon: (icon: string | null) => void;
    onSetSize: (patch: Partial<PanelSizes>) => void;
}

/** One overview panel: shared header chrome then the body its kind registers. */
export function PanelFrame({
                              panel,
                              index,
                              count,
                              onMove,
                              onRename,
                              onSetView,
                              onTogglePin,
                              onRemove,
                              onSetIcon,
                              onSetSize,
                          }: PanelFrameProps) {
    const t = useTranslation();
    const {editing, panelSizes, iconEditor, setIconEditor} = useOverviewPanel();
    const definition = getPanelDefinition(panel.kind);
    const Body = definition.overviewBody;
    const Actions = definition.overviewActions;
    const sizes = panelSizes[panel.id] ?? defaultPanelSizes();
    const iconOpen = iconEditor?.kind === "panel" && iconEditor.id === panel.id;

    return (
        <Section>
            <Head>
                <HeadStart>
                    <IconAnchor>
                        {editing ? (
                            <IconTrigger
                                onClick={() => setIconEditor(iconOpen ? null : {
                                    kind: "panel",
                                    id: panel.id
                                })}
                                onPointerDown={(event) => event.stopPropagation()}
                                title={t("change_icon")}
                                type="button"
                            >
                                <PanelGlyph panel={panel} size={15}/>
                            </IconTrigger>
                        ) : (
                            <PanelGlyph panel={panel} size={15}/>
                        )}
                        {iconOpen && (
                            <IconPicker
                                onPick={(icon) => onSetIcon(icon)}
                                value={panel.icon}
                            />
                        )}
                    </IconAnchor>

                    {editing
                        ? (
                            <TitleInput
                                defaultValue={panel.title}
                                onBlur={(event) => onRename(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter") (event.target as HTMLInputElement).blur();
                                }}
                            />
                        )
                        : <Title>{t(panel.title as LocalizationKey)}</Title>}
                </HeadStart>

                <HeadEnd>
                    {!editing && Actions && <Actions panel={panel}/>}

                    {editing && (
                        <>
                            <IconButton
                                $active={panel.pinned}
                                onClick={onTogglePin}
                                title={panel.pinned ? t("unpin_from_the_sidebar") : t("pin_to_the_sidebar")}
                                type="button"
                            >
                                <PinIcon size={12}/>
                            </IconButton>
                            <IconButton
                                $active={panel.view === "list"}
                                onClick={() => onSetView("list")}
                                title={t("list")}
                                type="button"
                            >
                                <ListIcon size={13}/>
                            </IconButton>
                            <IconButton
                                $active={panel.view === "grid"}
                                onClick={() => onSetView("grid")}
                                title={t("grid")}
                                type="button"
                            >
                                <GridIcon size={13}/>
                            </IconButton>
                            {definition.resizable && (
                                <PanelSizeMenu
                                    gridSize={sizes.gridSize}
                                    iconSize={sizes.iconSize}
                                    onChange={onSetSize}
                                />
                            )}
                            <IconButton
                                disabled={index === 0}
                                onClick={() => onMove(-1)}
                                title={t("move_up")}
                                type="button"
                            >
                                <ArrowUpIcon size={12}/>
                            </IconButton>
                            <IconButton
                                disabled={index === count - 1}
                                onClick={() => onMove(1)}
                                title={t("move_down")}
                                type="button"
                            >
                                <ArrowUpIcon size={12}/>
                            </IconButton>
                            <IconButton
                                onClick={onRemove}
                                title={t("remove_panel")}
                                type="button"
                            >
                                <CrossIcon size={12}/>
                            </IconButton>
                        </>
                    )}
                </HeadEnd>
            </Head>

            {definition.selfFramed
                ? <Body panel={panel}/>
                : <Scroller><Body panel={panel}/></Scroller>}
        </Section>
    );
}
