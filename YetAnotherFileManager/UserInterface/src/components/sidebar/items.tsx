import type {MouseEvent, ReactNode} from "react";
import type {Drive} from "../../api/files";
import {quickPlace, useQuickAccess} from "../../quick";
import {driveName, formatBytes, usageInk, usageTone} from "../../utils/format";
import {PathIcon} from "../PathIcon";
import {PlaceIcon} from "../PlaceIcon";
import {StorageGlyph, isLocalStorage, storageProviderLabel} from "../StorageGlyph";
import type {PathMenuEvent} from "./context";
import {menuTrigger} from "./menu";
import {
    DriveContent,
    DriveFill,
    DriveFillClip,
    DriveHead,
    DriveHint,
    DriveLabel,
    DriveName,
    DrivePercent,
    Item,
    Label,
} from "./styles";

/** Empty state shown inside a pinned panel's flyout. */
export function SidebarEmpty({children}: {children: ReactNode}) {
    return (
        <Item as="div" $active={false}>
            <Label>{children}</Label>
        </Item>
    );
}

/**
 * One path-backed rail entry: a folder opens its location, a file opens in its usual program, and
 * the quick-access name and icon win while the app draws its own glyphs.
 */
export function SidebarPathItem({
    path,
    name,
    isDirectory = false,
    active = false,
    trackActive = false,
    label,
    icon,
    title,
    onActivate,
    onPathMenu,
}: {
    path: string;
    name: string;
    isDirectory?: boolean;
    active?: boolean;
    /** Marks the active entry for the shortcut that focuses the current location. */
    trackActive?: boolean;
    /** Overrides the quick-access / fallback name. */
    label?: string;
    /** Overrides the quick-access / file-type glyph. */
    icon?: ReactNode;
    title?: string;
    onActivate: (event: MouseEvent<HTMLElement>) => void;
    onPathMenu: (event: PathMenuEvent) => void;
}) {
    const quick = useQuickAccess();
    const place = quickPlace(quick, path);
    const content = icon ?? (place && quick.useIcons
        ? <PlaceIcon place={place}/>
        : <PathIcon isDirectory={isDirectory} name={name} path={path} size={18}/>);

    return (
        <Item
            $active={active}
            data-sidebar-active={trackActive && active ? "true" : undefined}
            onClick={onActivate}
            {...menuTrigger(onPathMenu)}
            title={title ?? path}
            type="button"
        >
            {content}
            <Label>{label ?? (place?.name || name)}</Label>
        </Item>
    );
}

/** A drive or discovered storage location in the rail, with its usage fill when it is a local volume. */
export function SidebarDriveItem({
    drive,
    active,
    trackActive = false,
    showUsage = false,
    onActivate,
    onPathMenu,
}: {
    drive: Drive;
    active: boolean;
    trackActive?: boolean;
    showUsage?: boolean;
    onActivate: (event: MouseEvent<HTMLElement>) => void;
    onPathMenu: (event: PathMenuEvent) => void;
}) {
    const local = isLocalStorage(drive);
    const used = local && drive.totalSize > 0 ? 1 - drive.freeSpace / drive.totalSize : 0;
    const percent = Math.round(Math.min(Math.max(used, 0), 1) * 100);
    const tone = usageTone(used);
    const usage = showUsage && local;

    return (
        <Item
            $active={active}
            data-sidebar-active={trackActive && active ? "true" : undefined}
            onClick={onActivate}
            {...menuTrigger(onPathMenu)}
            title={drive.name}
            type="button"
        >
            {usage && (
                <DriveFillClip aria-hidden="true">
                    <DriveFill style={{width: `${percent}%`, background: tone}}/>
                </DriveFillClip>
            )}
            <DriveContent>
                <StorageGlyph drive={drive}/>
                <DriveLabel>
                    <DriveHead>
                        <DriveName>{driveName(drive)}</DriveName>
                        {usage && <DrivePercent $ink={usageInk(used)}>{percent}%</DrivePercent>}
                    </DriveHead>
                    <DriveHint>{usage
                        ? `${formatBytes(drive.freeSpace)} free`
                        : storageProviderLabel(drive)}</DriveHint>
                </DriveLabel>
            </DriveContent>
        </Item>
    );
}
