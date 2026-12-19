import {useEffect, useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {type FrequentEntry, listFrequent} from "../../../api/files";
import type {Panel} from "../../../panels/types";
import {quickPlace, useQuickAccess} from "../../../quick";
import {wantsNewTab} from "../../../shortcuts";
import {plural} from "../../../utils/format";
import {PathIcon} from "../../PathIcon";
import {PlaceIcon} from "../../PlaceIcon";
import {useOverviewPanel} from "../context";
import {Card, CardText, Empty, Glyph, Meta, Places, Row, RowText, Rows} from "../styles";

/** The folders this user opens most often, ranked by how many visits the host counted. */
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
                            onClick={(event) => {
                                if (!pick(entry.path)) onOpen(entry.path, wantsNewTab(event));
                            }}
                            onDoubleClick={() => onOpen(entry.path, false)}
                            onContextMenu={(event) => openCardMenu(event, entry.path, true)}
                            title={entry.path}
                        >
                            <Glyph>
                                {place && quick.useIcons
                                    ? <PlaceIcon place={place} size={18}/>
                                    : <PathIcon isDirectory name={entry.name} path={entry.path} size={18}/>}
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
                        onClick={(event) => {
                            if (!pick(entry.path)) onOpen(entry.path, wantsNewTab(event));
                        }}
                        onDoubleClick={() => onOpen(entry.path, false)}
                        onContextMenu={(event) => openCardMenu(event, entry.path, true)}
                        title={entry.path}
                        type="button"
                    >
                        {place && quick.useIcons
                            ? <PlaceIcon place={place} size={15}/>
                            : <PathIcon isDirectory name={entry.name} path={entry.path} size={15}/>}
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
