import {useEffect, useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {type FrequentEntry, listFrequent, openFile} from "../../../api/files";
import type {Panel} from "../../../panels/types";
import {quickPlace, useQuickAccess} from "../../../quick";
import {wantsNewTab} from "../../../shortcuts";
import {plural} from "../../../utils/format";
import {PathIcon} from "../../PathIcon";
import {PlaceIcon} from "../../PlaceIcon";
import {useOverviewPanel} from "../context";
import {Card, CardText, Empty, Glyph, Meta, Places, Row, RowText, Rows} from "../styles";

/** The files and folders this user opens most often, ranked by how many visits the host counted. */
export function FrequentPanel({panel}: {panel: Panel}) {
    const t = useTranslation();
    const quick = useQuickAccess();
    const {historyVersion, selectCards, onOpen, onSelectionChange, openCardMenu} = useOverviewPanel();
    const [entries, setEntries] = useState<FrequentEntry[] | null>(null);
    const [selectedPath, setSelectedPath] = useState<string | null>(null);

    const pick = (path: string): boolean => {
        if (!selectCards)
            return false;

        setSelectedPath(path);
        onSelectionChange?.([path]);
        return true;
    };

    useEffect(() => {
        listFrequent().then(setEntries, () => setEntries([]));
    }, [historyVersion]);

    if (!entries)
        return <Empty>{t("reading")}</Empty>;

    if (entries.length === 0)
        return <Empty>{t("folders_you_open_often_show_up_here")}</Empty>;

    const subtitle = (entry: FrequentEntry) =>
        plural(t, entry.count, "k_1_visit_path", "count_visits_path", {path: entry.path});

    const activate = (entry: FrequentEntry, newTab: boolean) => {
        if (pick(entry.path)) return;
        if (entry.isDirectory) onOpen(entry.path, newTab);
        else void openFile(entry.path);
    };

    if (panel.view === "grid")
        return (
            <Places>
                {entries.map((entry) => {
                    const place = quickPlace(quick, entry.path);

                    return (
                        <Card
                            key={entry.path}
                            $plain={false}
                            $selected={selectedPath === entry.path}
                            onClick={(event) => activate(entry, wantsNewTab(event))}
                            onDoubleClick={() => {
                                if (entry.isDirectory) onOpen(entry.path, false);
                                else void openFile(entry.path);
                            }}
                            onContextMenu={(event) => openCardMenu(event, entry.path, entry.isDirectory)}
                            title={entry.path}
                        >
                            <Glyph>
                                {place && quick.useIcons
                                    ? <PlaceIcon place={place} size={18}/>
                                    : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.path}
                                                size={18}/>}
                            </Glyph>
                            <CardText>
                                <strong>{place?.name || entry.name}</strong>
                                <Meta>{subtitle(entry)}</Meta>
                            </CardText>
                        </Card>
                    );
                })}
            </Places>
        );

    return (
        <Rows>
            {entries.map((entry) => {
                const place = quickPlace(quick, entry.path);

                return (
                    <Row
                        key={entry.path}
                        $selected={selectedPath === entry.path}
                        onClick={(event) => activate(entry, wantsNewTab(event))}
                        onDoubleClick={() => {
                            if (entry.isDirectory) onOpen(entry.path, false);
                            else void openFile(entry.path);
                        }}
                        onContextMenu={(event) => openCardMenu(event, entry.path, entry.isDirectory)}
                        title={entry.path}
                        type="button"
                    >
                        {place && quick.useIcons
                            ? <PlaceIcon place={place} size={15}/>
                            : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.path}
                                        size={15}/>}
                        <RowText>
                            <strong>{place?.name || entry.name}</strong>
                            <Meta>{subtitle(entry)}</Meta>
                        </RowText>
                    </Row>
                );
            })}
        </Rows>
    );
}
