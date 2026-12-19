import {openFile} from "../../../api/files";
import {wantsNewTab} from "../../../shortcuts";
import {samePath} from "../../../utils/format";
import {useSidebarPanel} from "../context";
import {SidebarPathItem} from "../items";

/** Pinned Recent panel: the window's recent files and folders as rail entries. */
export function RecentSidebarPanel() {
    const {recent, recentLimit, currentPath, showFiles, onNavigate, openPathMenu} = useSidebarPanel();

    return (
        <>
            {recent.slice(0, recentLimit).map((entry) => {
                const active = showFiles && samePath(currentPath, entry.path);

                return (
                    <SidebarPathItem
                        key={entry.path}
                        path={entry.path}
                        name={entry.name}
                        isDirectory={entry.isDirectory}
                        active={active}
                        onActivate={(event) => entry.isDirectory
                            ? onNavigate(entry.path, wantsNewTab(event))
                            : void openFile(entry.path)}
                        onPathMenu={(event) => openPathMenu(event, entry.path, entry.isDirectory, {
                            onOpen: () => entry.isDirectory
                                ? onNavigate(entry.path, false)
                                : void openFile(entry.path),
                            onOpenInNewTab: entry.isDirectory
                                ? () => onNavigate(entry.path, true)
                                : undefined,
                        })}
                    />
                );
            })}
        </>
    );
}
