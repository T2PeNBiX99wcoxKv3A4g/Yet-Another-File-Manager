import type {Panel} from "../../../panels/types";
import {wantsNewTab} from "../../../shortcuts";
import {samePath} from "../../../utils/format";
import {useSidebarPanel} from "../context";
import {SidebarDriveItem} from "../items";

/** Pinned network/cloud/WSL panel: the discovered locations of the panel's own kind. */
export function StorageLocationsSidebarPanel({panel}: {panel: Panel}) {
    const {drives, currentPath, showFiles, onNavigate, openPathMenu} = useSidebarPanel();

    return (
        <>
            {drives.filter((drive) => drive.kind === panel.kind).map((drive) => (
                <SidebarDriveItem
                    key={drive.name}
                    drive={drive}
                    active={showFiles && samePath(currentPath, drive.name)}
                    trackActive
                    onActivate={(event) => onNavigate(drive.name, wantsNewTab(event))}
                    onPathMenu={(event) => openPathMenu(event, drive.name, true, {
                        favorite: false,
                        onOpen: () => onNavigate(drive.name, false),
                        onOpenInNewTab: () => onNavigate(drive.name, true),
                    })}
                />
            ))}
        </>
    );
}
