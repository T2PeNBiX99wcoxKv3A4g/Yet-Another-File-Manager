import type {MouseEvent} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {Panel} from "../../../panels/types";
import {quickItems} from "../../../panels/helpers";
import {wantsNewTab} from "../../../shortcuts";
import {canOpenCardMenu} from "../../EntryMenu";
import {CrossIcon, PencilIcon, PlusIcon} from "../../Icons";
import {IconPicker} from "../../IconPicker";
import {PlaceIcon} from "../../PlaceIcon";
import {InlineEditor} from "../InlineEditor";
import {useOverviewPanel} from "../context";
import {
    AddFolder,
    Card,
    CardText,
    Empty,
    Glyph,
    IconAnchor,
    IconTrigger,
    Meta,
    Places,
    RemovePlaceButton,
    RenameButton,
    Row,
    RowText,
    Rows,
} from "../styles";

export function QuickPanel({panel}: {panel: Panel}) {
    const t = useTranslation();
    const {
        places,
        editing,
        settings,
        selectedPath,
        readOnly,
        pickCard,
        onOpen,
        openCardMenu,
        setIconEditor,
        isPlaceIconOpen,
        setPlaceIcon,
        placeRename,
        setPlaceRename,
        renamePlaceName,
        placeDrop,
        addPlace,
        removePlace,
    } = useOverviewPanel();
    const items = quickItems(panel, places, settings);

    const openPlaceMenu = (event: MouseEvent<HTMLElement>, path: string) =>
        openCardMenu(event, path, true, readOnly ? undefined : [{
            label: t("remove_from_quick_access"),
            icon: <CrossIcon size={14}/>,
            onSelect: () => void removePlace(panel, path),
        }]);

    if (!editing && items.length === 0)
        return <Empty>{t("no_folders_in_this_quick_access_panel_yet")}</Empty>;

    if (panel.view === "grid")
        return (
            <Places>
                {items.map((place) => (
                    <Card
                        key={place.path}
                        $plain={editing}
                        $selected={selectedPath === place.path}
                        {...placeDrop(panel, place.path)}
                        onClick={(event) => {
                            if (!editing && !pickCard(place.path, true))
                                onOpen(place.path, wantsNewTab(event));
                        }}
                        onDoubleClick={() => !editing && onOpen(place.path, false)}
                        onContextMenu={(event) => canOpenCardMenu({editing})
                            && openPlaceMenu(event, place.path)}
                        title={place.path}
                    >
                        {editing && (
                            <RemovePlaceButton
                                onClick={(event) => {
                                    event.stopPropagation();
                                    void removePlace(panel, place.path);
                                }}
                                title={t("remove_from_quick_access")}
                                type="button"
                            >
                                <CrossIcon size={11}/>
                            </RemovePlaceButton>
                        )}
                        <IconAnchor>
                            {editing ? (
                                <IconTrigger
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        setIconEditor(isPlaceIconOpen(place.path) ? null : {
                                            kind: "place",
                                            id: place.path
                                        });
                                    }}
                                    onPointerDown={(event) => event.stopPropagation()}
                                    title={t("change_icon")}
                                    type="button"
                                >
                                    <Glyph><PlaceIcon place={place}/></Glyph>
                                </IconTrigger>
                            ) : (
                                <Glyph><PlaceIcon place={place}/></Glyph>
                            )}
                            {isPlaceIconOpen(place.path) && (
                                <IconPicker
                                    onPick={(icon) => void setPlaceIcon(place.path, icon)}
                                    value={settings?.placeIcons?.[place.path] ?? place.icon}
                                />
                            )}
                        </IconAnchor>
                        <CardText>
                            {placeRename?.path === place.path ? (
                                <strong>
                                    <InlineEditor
                                        onCancel={() => setPlaceRename(null)}
                                        onChange={(name) => setPlaceRename({path: place.path, name})}
                                        onCommit={() => void renamePlaceName(place.path, placeRename?.name ?? "")}
                                        value={placeRename?.name ?? ""}
                                    />
                                </strong>
                            ) : (
                                <strong>
                                    {place.name}
                                    {editing && (
                                        <RenameButton
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                setIconEditor(null);
                                                setPlaceRename({path: place.path, name: place.name});
                                            }}
                                            title={t("rename_folder")}
                                            type="button"
                                        >
                                            <PencilIcon size={11}/>
                                        </RenameButton>
                                    )}
                                </strong>
                            )}
                            <Meta>{place.path}</Meta>
                        </CardText>
                    </Card>
                ))}

                {editing && (
                    <AddFolder onClick={() => void addPlace(panel)} title={t("pin_a_folder_here")}
                               type="button">
                        <Glyph><PlusIcon size={15}/></Glyph>
                        <CardText>
                            <strong>{t("add_folder")}</strong>
                            <Meta>{t("pin_a_directory_here")}</Meta>
                        </CardText>
                    </AddFolder>
                )}
            </Places>
        );

    return (
        <Rows>
            {items.map((place) => (
                <Row
                    key={place.path}
                    $selected={selectedPath === place.path}
                    {...placeDrop(panel, place.path)}
                    onClick={(event) => {
                        if (!editing && !pickCard(place.path, true))
                            onOpen(place.path, wantsNewTab(event));
                    }}
                    onDoubleClick={() => !editing && onOpen(place.path, false)}
                    onContextMenu={(event) => canOpenCardMenu({editing})
                        && openPlaceMenu(event, place.path)}
                    title={place.path}
                    type="button"
                >
                    <IconAnchor>
                        {editing ? (
                            <IconTrigger
                                onClick={(event) => {
                                    event.stopPropagation();
                                    setIconEditor(isPlaceIconOpen(place.path) ? null : {
                                        kind: "place",
                                        id: place.path
                                    });
                                }}
                                onPointerDown={(event) => event.stopPropagation()}
                                title={t("change_icon")}
                                type="button"
                            >
                                <PlaceIcon place={place} size={15}/>
                            </IconTrigger>
                        ) : (
                            <PlaceIcon place={place} size={15}/>
                        )}
                        {isPlaceIconOpen(place.path) && (
                            <IconPicker
                                onPick={(icon) => void setPlaceIcon(place.path, icon)}
                                value={settings?.placeIcons?.[place.path] ?? place.icon}
                            />
                        )}
                    </IconAnchor>
                    <RowText>
                        {placeRename?.path === place.path ? (
                            <strong>
                                <InlineEditor
                                    onCancel={() => setPlaceRename(null)}
                                    onChange={(name) => setPlaceRename({path: place.path, name})}
                                    onCommit={() => void renamePlaceName(place.path, placeRename?.name ?? "")}
                                    value={placeRename?.name ?? ""}
                                />
                            </strong>
                        ) : (
                            <strong>
                                {place.name}
                                {editing && (
                                    <RenameButton
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            setIconEditor(null);
                                            setPlaceRename({path: place.path, name: place.name});
                                        }}
                                        title={t("rename_folder")}
                                        type="button"
                                    >
                                        <PencilIcon size={11}/>
                                    </RenameButton>
                                )}
                            </strong>
                        )}
                        <Meta>{place.path}</Meta>
                    </RowText>
                    {editing && (
                        <RemovePlaceButton
                            $inline
                            onClick={(event) => {
                                event.stopPropagation();
                                void removePlace(panel, place.path);
                            }}
                            title={t("remove_from_quick_access")}
                            type="button"
                        >
                            <CrossIcon size={11}/>
                        </RemovePlaceButton>
                    )}
                </Row>
            ))}

            {editing && (
                <AddFolder $row onClick={() => void addPlace(panel)} title={t("pin_a_folder_here")}
                           type="button">
                    <PlusIcon size={15}/>
                    <RowText>
                        <strong>{t("add_folder")}</strong>
                        <Meta>{t("pin_a_directory_here")}</Meta>
                    </RowText>
                </AddFolder>
            )}
        </Rows>
    );
}
