import {wantsNewTab} from "../../../shortcuts";
import {samePath} from "../../../utils/format";
import {useSidebarPanel} from "../context";
import {SidebarDriveItem} from "../items";

/** Pinned drives panel: every volume and discovered location with its usage. */
export function DrivesSidebarPanel() {
    const {drives, currentPath, showFiles, onNavigate, openPathMenu} = useSidebarPanel();

    return (
        <>
            {drives.map((drive) => (
                <SidebarDriveItem
                    key={drive.name}
                    drive={drive}
                    active={showFiles && samePath(currentPath, drive.name)}
                    showUsage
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
