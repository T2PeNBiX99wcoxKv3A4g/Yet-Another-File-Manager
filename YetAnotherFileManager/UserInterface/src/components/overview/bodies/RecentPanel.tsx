import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {openFile} from "../../../api/files";
import type {Panel} from "../../../panels/types";
import {quickPlace, useQuickAccess} from "../../../quick";
import {wantsNewTab} from "../../../shortcuts";
import {PathIcon} from "../../PathIcon";
import {PlaceIcon} from "../../PlaceIcon";
import {useOverviewPanel} from "../context";
import {Card, CardText, Empty, Glyph, Meta, Places, Row, RowText, Rows} from "../styles";

export function RecentPanel({panel}: {panel: Panel}) {
    const t = useTranslation();
    const quick = useQuickAccess();
    const {recent, recentLimit, selectedPath, pickCard, onOpen, openCardMenu} = useOverviewPanel();

    if (recent.length === 0)
        return <Empty>{t("files_and_folders_you_open_show_up_here")}</Empty>;

    const entries = recent.slice(0, recentLimit);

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
                                if (pickCard(entry.path, entry.isDirectory)) return;
                                if (entry.isDirectory) onOpen(entry.path, wantsNewTab(event));
                                else void openFile(entry.path);
                            }}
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
                                <Meta>{entry.path}</Meta>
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
                            if (pickCard(entry.path, entry.isDirectory)) return;
                            if (entry.isDirectory) onOpen(entry.path, wantsNewTab(event));
                            else void openFile(entry.path);
                        }}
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
                            <Meta>{entry.path}</Meta>
                        </RowText>
                    </Row>
                );
            })}
        </Rows>
    );
}
