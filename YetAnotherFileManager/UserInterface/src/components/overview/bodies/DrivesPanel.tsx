import type {MouseEvent} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {Panel} from "../../../panels/types";
import {wantsNewTab} from "../../../shortcuts";
import {
    driveLetter,
    driveName,
    formatBytes,
    usageInk,
    usageTone,
} from "../../../utils/format";
import {PencilIcon} from "../../Icons";
import {isLocalStorage, StorageGlyph, storageProviderLabel} from "../../StorageGlyph";
import {InlineEditor} from "../InlineEditor";
import {useOverviewPanel} from "../context";
import {
    Card,
    CardText,
    DriveContent,
    DriveFill,
    DriveFillClip,
    DriveMeta,
    DrivePercent,
    Empty,
    Glyph,
    Places,
    RenameButton,
    Row,
    RowText,
    Rows,
} from "../styles";

/** Drives are one kind: the same volumes, shown as cards or rows, with one empty state. */
export function DrivesPanel({panel}: {panel: Panel}) {
    const t = useTranslation();
    const {
        drives,
        editing,
        platform,
        selectedPath,
        pickCard,
        onOpen,
        openCardMenu,
        driveRename,
        setDriveRename,
        startDriveRename,
        applyDriveRename,
    } = useOverviewPanel();

    if (drives.length === 0)
        return <Empty>{t("no_drives_are_available")}</Empty>;

    const windows = platform === "windows";

    const items = drives.map((drive) => {
        const local = isLocalStorage(drive);
        const used = local && drive.totalSize > 0 ? 1 - drive.freeSpace / drive.totalSize : 0;
        const percent = Math.round(Math.min(Math.max(used, 0), 1) * 100);
        const tone = usageTone(used);
        const fill = local
            ? (
                <DriveFillClip aria-hidden="true">
                    <DriveFill style={{width: `${percent}%`, background: tone}}/>
                </DriveFillClip>
            )
            : null;
        const editingName = driveRename?.drive.name === drive.name;
        const name = editingName ? (
            <InlineEditor
                maxLength={32}
                onCancel={() => setDriveRename(null)}
                onChange={(label) => setDriveRename({drive, label})}
                onCommit={() => void applyDriveRename()}
                value={driveRename?.label ?? ""}
            />
        ) : (
            <>{driveName(drive)}</>
        );
        const rename = !editingName && editing && windows && local && (
            <RenameButton
                onClick={(event) => {
                    event.stopPropagation();
                    startDriveRename(drive);
                }}
                title={t("rename_volume")}
                type="button"
            >
                <PencilIcon size={11}/>
            </RenameButton>
        );
        const meta = local
            ? (
                <DriveMeta>{t("free_free_of_total", {
                    free: formatBytes(drive.freeSpace),
                    total: formatBytes(drive.totalSize)
                })}</DriveMeta>
            )
            : <DriveMeta>{storageProviderLabel(drive)}</DriveMeta>;

        return panel.view === "grid"
            ? (
                <Card
                    key={drive.name}
                    $plain={false}
                    $selected={selectedPath === drive.name}
                    onClick={(event) => {
                        if (editingName || !pickCard(drive.name, true)) {
                            if (!editingName) onOpen(drive.name, wantsNewTab(event));
                        }
                    }}
                    onDoubleClick={() => !editingName && onOpen(drive.name, false)}
                    onContextMenu={(event) => !editingName && openCardMenu(event, drive.name, true)}
                    title={drive.name}
                >
                    {fill}
                    <DriveContent>
                        <Glyph><StorageGlyph drive={drive} size={18}/></Glyph>
                        <CardText>
                            <strong>
                                {name}
                                {editingName && driveLetter(drive)}
                                {rename}
                            </strong>
                            {meta}
                        </CardText>
                        {local && <DrivePercent $ink={usageInk(used)}>{percent}%</DrivePercent>}
                    </DriveContent>
                </Card>
            )
            : (
                <Row
                    as={editingName ? "div" : "button"}
                    key={drive.name}
                    $selected={selectedPath === drive.name}
                    onClick={editingName ? undefined : (event: MouseEvent<HTMLElement>) => {
                        if (!pickCard(drive.name, true)) onOpen(drive.name, wantsNewTab(event));
                    }}
                    onDoubleClick={editingName ? undefined : () => onOpen(drive.name, false)}
                    onContextMenu={editingName ? undefined : (event: MouseEvent<HTMLElement>) => openCardMenu(event, drive.name, true)}
                    title={drive.name}
                    type={editingName ? undefined : "button"}
                >
                    {fill}
                    <DriveContent>
                        <StorageGlyph drive={drive} size={18}/>
                        <RowText>
                            <strong>
                                {name}
                                {editingName && driveLetter(drive)}
                                {rename}
                            </strong>
                            {meta}
                        </RowText>
                        {local && <DrivePercent $ink={usageInk(used)}>{percent}%</DrivePercent>}
                    </DriveContent>
                </Row>
            );
    });

    return panel.view === "grid" ? <Places>{items}</Places> : <Rows>{items}</Rows>;
}
