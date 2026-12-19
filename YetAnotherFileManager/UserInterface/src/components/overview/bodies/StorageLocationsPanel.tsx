import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {Panel} from "../../../panels/types";
import {wantsNewTab} from "../../../shortcuts";
import {driveName} from "../../../utils/format";
import {StorageGlyph, storageProviderLabel} from "../../StorageGlyph";
import {useOverviewPanel} from "../context";
import {
    Card,
    CardText,
    DriveContent,
    DriveMeta,
    Empty,
    Glyph,
    Places,
    Row,
    RowText,
    Rows,
} from "../styles";

/** The stored storage kinds each new panel owns. */
type StoragePanelKind = "network" | "cloud" | "wsl";

/**
 * Network shares, cloud folders and WSL distributions: discovered storage roots listed as
 * entries of one kind, without the volume-only usage bar or rename action.
 */
export function StorageLocationsPanel({panel}: {panel: Panel}) {
    const t = useTranslation();
    const {drives, selectedPath, pickCard, onOpen, openCardMenu} = useOverviewPanel();
    const kind = panel.kind as StoragePanelKind;
    const entries = drives.filter((drive) => drive.kind === kind);

    if (entries.length === 0) {
        const emptyKey = kind === "network"
            ? "no_network_locations_are_available"
            : kind === "cloud"
                ? "no_cloud_locations_are_available"
                : "no_wsl_distributions_are_available";

        return <Empty>{t(emptyKey)}</Empty>;
    }

    if (panel.view === "grid")
        return (
            <Places>
                {entries.map((drive) => (
                    <Card
                        key={drive.name}
                        $plain={false}
                        $selected={selectedPath === drive.name}
                        onClick={(event) => {
                            if (!pickCard(drive.name, true))
                                onOpen(drive.name, wantsNewTab(event));
                        }}
                        onDoubleClick={() => onOpen(drive.name, false)}
                        onContextMenu={(event) => openCardMenu(event, drive.name, true)}
                        title={drive.name}
                    >
                        <DriveContent>
                            <Glyph><StorageGlyph drive={drive} size={18}/></Glyph>
                            <CardText>
                                <strong>{driveName(drive)}</strong>
                                <DriveMeta>{storageProviderLabel(drive)}</DriveMeta>
                            </CardText>
                        </DriveContent>
                    </Card>
                ))}
            </Places>
        );

    return (
        <Rows>
            {entries.map((drive) => (
                <Row
                    key={drive.name}
                    $selected={selectedPath === drive.name}
                    onClick={(event) => {
                        if (!pickCard(drive.name, true))
                            onOpen(drive.name, wantsNewTab(event));
                    }}
                    onDoubleClick={() => onOpen(drive.name, false)}
                    onContextMenu={(event) => openCardMenu(event, drive.name, true)}
                    title={drive.name}
                    type="button"
                >
                    <DriveContent>
                        <StorageGlyph drive={drive} size={18}/>
                        <RowText>
                            <strong>{driveName(drive)}</strong>
                            <DriveMeta>{storageProviderLabel(drive)}</DriveMeta>
                        </RowText>
                    </DriveContent>
                </Row>
            ))}
        </Rows>
    );
}
