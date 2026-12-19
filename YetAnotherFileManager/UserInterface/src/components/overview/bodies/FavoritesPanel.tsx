import type {MouseEvent} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {openFile} from "../../../api/files";
import {requestFile, requestFolder} from "../../../folder-picker";
import type {Panel} from "../../../panels/types";
import {quickPlace, useQuickAccess} from "../../../quick";
import {wantsNewTab} from "../../../shortcuts";
import {baseName, samePath} from "../../../utils/format";
import {canOpenCardMenu} from "../../EntryMenu";
import {CrossIcon, PlusIcon} from "../../Icons";
import {PathIcon} from "../../PathIcon";
import {PlaceIcon} from "../../PlaceIcon";
import {useOverviewPanel} from "../context";
import {
    AddFolder,
    Card,
    CardText,
    Empty,
    Glyph,
    Meta,
    Places,
    RemovePlaceButton,
    Row,
    RowText,
    Rows,
} from "../styles";

/** Favorites are any files or folders at any path; the panel only remembers them. */
export function FavoritesPanel({panel}: {panel: Panel}) {
    const t = useTranslation();
    const quick = useQuickAccess();
    const {settings, save, editing, selectedPath, pickCard, onOpen, openCardMenu} = useOverviewPanel();
    const favorites = settings?.favorites ?? [];

    const removeFavorite = async (path: string) => {
        await save({favorites: favorites.filter((entry) => entry.path !== path)});
    };

    const pin = async (path: string | null, isDirectory: boolean) => {
        if (!path || favorites.some((entry) => samePath(entry.path, path)))
            return;

        await save({favorites: [...favorites, {path, name: baseName(path) || path, isDirectory}]});
    };

    const openFavorite = (event: MouseEvent<HTMLElement>, path: string, isDirectory: boolean) => {
        if (editing || pickCard(path, isDirectory)) return;

        if (isDirectory) onOpen(path, wantsNewTab(event));
        else void openFile(path);
    };

    const addButtons = editing ? (
        <>
            <AddFolder
                $row={panel.view === "list"}
                onClick={() => void requestFile().then((path) => pin(path, false))}
                title={t("pin_any_file_here")}
                type="button"
            >
                {panel.view === "list"
                    ? <PlusIcon size={15}/>
                    : <Glyph><PlusIcon size={15}/></Glyph>}
                {panel.view === "list"
                    ? (
                        <RowText>
                            <strong>{t("add_file")}</strong>
                            <Meta>{t("pin_any_file_here")}</Meta>
                        </RowText>
                    )
                    : (
                        <CardText>
                            <strong>{t("add_file")}</strong>
                            <Meta>{t("pin_any_file_here")}</Meta>
                        </CardText>
                    )}
            </AddFolder>
            <AddFolder
                $row={panel.view === "list"}
                onClick={() => void requestFolder().then((path) => pin(path, true))}
                title={t("pin_any_folder_here")}
                type="button"
            >
                {panel.view === "list"
                    ? <PlusIcon size={15}/>
                    : <Glyph><PlusIcon size={15}/></Glyph>}
                {panel.view === "list"
                    ? (
                        <RowText>
                            <strong>{t("add_folder")}</strong>
                            <Meta>{t("pin_any_folder_here")}</Meta>
                        </RowText>
                    )
                    : (
                        <CardText>
                            <strong>{t("add_folder")}</strong>
                            <Meta>{t("pin_any_folder_here")}</Meta>
                        </CardText>
                    )}
            </AddFolder>
        </>
    ) : null;

    if (favorites.length === 0 && !editing)
        return <Empty>{t("no_favorites_yet_right_click_any_file_or_folder_and_add_it_here")}</Empty>;

    if (panel.view === "grid")
        return (
            <Places>
                {favorites.map((entry) => {
                    const place = quickPlace(quick, entry.path);

                    return (
                        <Card
                            key={entry.path}
                            $plain={editing}
                            $selected={selectedPath === entry.path}
                            onClick={(event) => openFavorite(event, entry.path, entry.isDirectory)}
                            onDoubleClick={() => !editing && onOpen(entry.path, false)}
                            onContextMenu={(event) => canOpenCardMenu({editing})
                                && openCardMenu(event, entry.path, entry.isDirectory)}
                            title={entry.path}
                        >
                            {editing && (
                                <RemovePlaceButton
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        void removeFavorite(entry.path);
                                    }}
                                    title={t("remove_from_favorites")}
                                    type="button"
                                >
                                    <CrossIcon size={11}/>
                                </RemovePlaceButton>
                            )}
                            <Glyph>
                                {place && quick.useIcons
                                    ? <PlaceIcon place={place} size={18}/>
                                    : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.path}
                                                size={18}/>}
                            </Glyph>
                            <CardText>
                                <strong>{place?.name || entry.name}</strong>
                                <Meta>{entry.path}</Meta>
                            </CardText>
                        </Card>
                    );
                })}

                {addButtons}
            </Places>
        );

    return (
        <Rows>
            {favorites.map((entry) => {
                const place = quickPlace(quick, entry.path);

                return (
                    <Row
                        key={entry.path}
                        $selected={selectedPath === entry.path}
                        onClick={(event) => openFavorite(event, entry.path, entry.isDirectory)}
                        onDoubleClick={() => !editing && onOpen(entry.path, false)}
                        onContextMenu={(event) => canOpenCardMenu({editing})
                            && openCardMenu(event, entry.path, entry.isDirectory)}
                        title={entry.path}
                        type="button"
                    >
                        {place && quick.useIcons
                            ? <PlaceIcon place={place} size={15}/>
                            : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.path}
                                        size={15}/>}
                        <RowText>
                            <strong>{place?.name || entry.name}</strong>
                            <Meta>{entry.path}</Meta>
                        </RowText>
                        {editing && (
                            <RemovePlaceButton
                                $inline
                                onClick={(event) => {
                                    event.stopPropagation();
                                    void removeFavorite(entry.path);
                                }}
                                title={t("remove_from_favorites")}
                                type="button"
                            >
                                <CrossIcon size={11}/>
                            </RemovePlaceButton>
                        )}
                    </Row>
                );
            })}

            {addButtons}
        </Rows>
    );
}
