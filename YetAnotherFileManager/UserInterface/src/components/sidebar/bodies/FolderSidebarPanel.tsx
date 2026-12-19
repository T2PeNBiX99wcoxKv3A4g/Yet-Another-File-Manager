import {useEffect, useState} from "react";
import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {type DirectoryListing, type FileEntry, listDirectory, openFile} from "../../../api/files";
import {onPing} from "../../../api/notifications";
import type {Panel} from "../../../panels/types";
import {wantsNewTab} from "../../../shortcuts";
import {samePath} from "../../../utils/format";
import {useSidebarPanel} from "../context";
import {SidebarPathItem} from "../items";

/** A flyout shows a sample: long folders keep the files reachable instead of pushing them past a cap. */
const FolderListLimit = 10;
const FileListLimit = 40;

/**
 * The contents of a pinned folder panel, loaded when the section is on screen. Folders come first,
 * the way Explorer shows them, then the files inside the folder the panel points at.
 */
export function FolderSidebarPanel({panel}: {panel: Panel}) {
    const {homePath, onNavigate, openPathMenu} = useSidebarPanel();
    const path = panel.path || homePath;
    const [listing, setListing] = useState<DirectoryListing | null>(null);

    useEffect(() => {
        if (!path) return;

        setListing(null);
        listDirectory(path, false).then(setListing, () => setListing(null));
    }, [path]);

    // A pinned folder is one of the folders the overview watches, so it stays current too. The
    // change is the host's word that the folder is not what the window last read, so this asks the
    // disk again instead of reusing an answer that predates it.
    useEffect(() => {
        if (!path || !Native.available) return;

        return onPing<{ path?: string }>("fs.changed", (data) => {
            if (typeof data?.path !== "string") return;
            if (!samePath(data.path, path)) return;

            void listDirectory(path, false, false, 0, undefined, undefined, true)
                .then(setListing, () => undefined);
        });
    }, [path]);

    const entries = listing?.entries ?? [];
    const folders = entries.filter((entry) => entry.isDirectory).slice(0, FolderListLimit);
    const files = entries.filter((entry) => !entry.isDirectory).slice(0, FileListLimit);

    const item = (entry: FileEntry) => {
        const open = () => entry.isDirectory
            ? onNavigate(entry.fullPath, false)
            : void openFile(entry.fullPath);

        return (
            <SidebarPathItem
                key={entry.fullPath}
                path={entry.fullPath}
                name={entry.name}
                isDirectory={entry.isDirectory}
                onActivate={(event) => entry.isDirectory
                    ? onNavigate(entry.fullPath, wantsNewTab(event))
                    : void openFile(entry.fullPath)}
                onPathMenu={(event) => openPathMenu(event, entry.fullPath, entry.isDirectory, {
                    onOpen: open,
                    onOpenInNewTab: entry.isDirectory
                        ? () => onNavigate(entry.fullPath, true)
                        : undefined,
                })}
            />
        );
    };

    return (
        <>
            {folders.map(item)}
            {files.map(item)}
        </>
    );
}
