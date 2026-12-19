import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {shareTitle} from "../shareLocation";
import {useShareNames} from "../shareNames";
import {isSshLocation, sshTitle} from "../sshLocation";
import {useSshNames} from "../sshNames";
import {viewTitles} from "../tabs";
import {viewKind} from "../views";
import {baseName, isArchiveLocation} from "../utils/format";
import {ArchiveIcon, FolderIcon, GearIcon, HomeIcon, TerminalIcon, TrashIcon} from "./Icons";

/**
 * The glyph a tab or a history entry shows for a location: the page's own icon, an archive, or a
 * folder. Shared by the tab strip, the closed tabs panel and the back/forward menus.
 */
export function LocationGlyph({location, size = 13}: { location: string; size?: number }) {
    switch (viewKind(location)) {
        case "home":
            return <HomeIcon size={size}/>;
        case "settings":
            return <GearIcon size={size}/>;
        case "recycle":
            return <TrashIcon size={size}/>;
        case "gallery":
            return <FolderIcon size={size}/>;
        default:
            if (isSshLocation(location))
                return <TerminalIcon size={size}/>;

            return isArchiveLocation(location) ? <ArchiveIcon size={size}/> : <FolderIcon size={size}/>;
    }
}

/** The folder's own name, without the rest of the path. */
export function folderName(location: string): string {
    return baseName(location);
}

/** The name a menu shows for a location: a page's title, a share's or connection's name, or the folder's name. */
export function useLocationName(): (location: string) => string {
    const t = useTranslation();
    const shares = useShareNames();
    const sshConnections = useSshNames();

    return (location: string): string => {
        const kind = viewKind(location);
        if (kind) return t(viewTitles[kind]);

        return shareTitle(location, shares)
            ?? sshTitle(location, sshConnections)
            ?? folderName(location);
    };
}
