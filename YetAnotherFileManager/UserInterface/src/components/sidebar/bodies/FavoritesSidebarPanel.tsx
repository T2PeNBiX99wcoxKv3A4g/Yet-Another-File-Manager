import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {openFile} from "../../../api/files";
import {wantsNewTab} from "../../../shortcuts";
import {useSidebarPanel} from "../context";
import {SidebarEmpty, SidebarPathItem} from "../items";

/** Any file or folder the user pinned to Favorites, using the same icons as the overview. */
export function FavoritesSidebarPanel() {
    const t = useTranslation();
    const {settings, onNavigate, openPathMenu} = useSidebarPanel();
    const favorites = settings?.favorites ?? [];

    if (favorites.length === 0)
        return <SidebarEmpty>{t("no_favorites_yet")}</SidebarEmpty>;

    return (
        <>
            {favorites.map((entry) => (
                <SidebarPathItem
                    key={entry.path}
                    path={entry.path}
                    name={entry.name}
                    isDirectory={entry.isDirectory}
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
            ))}
        </>
    );
}
