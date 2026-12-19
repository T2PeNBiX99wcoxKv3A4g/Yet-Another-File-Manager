import {quickItems} from "../../../panels/helpers";
import type {Panel} from "../../../panels/types";
import {wantsNewTab} from "../../../shortcuts";
import {samePath} from "../../../utils/format";
import {PlaceIcon} from "../../PlaceIcon";
import {useSidebarPanel} from "../context";
import {SidebarPathItem} from "../items";

/** Pinned Quick access panel: its folders shown as rail entries. */
export function QuickSidebarPanel({panel}: {panel: Panel}) {
    const {
        places,
        settings,
        currentPath,
        showFiles,
        onNavigate,
        openPathMenu,
        removeQuickPlace,
        onSettingsChanged,
    } = useSidebarPanel();

    return (
        <>
            {quickItems(panel, places, settings).map((place) => {
                const active = showFiles && samePath(currentPath, place.path);

                return (
                    <SidebarPathItem
                        key={place.path}
                        path={place.path}
                        name={place.name}
                        label={place.name}
                        icon={<PlaceIcon place={place}/>}
                        isDirectory
                        active={active}
                        trackActive
                        onActivate={(event) => onNavigate(place.path, wantsNewTab(event))}
                        onPathMenu={(event) => openPathMenu(event, place.path, true, {
                            onOpen: () => onNavigate(place.path, false),
                            onOpenInNewTab: () => onNavigate(place.path, true),
                            remove: onSettingsChanged
                                ? {
                                    label: "remove_from_quick_access",
                                    onSelect: () => removeQuickPlace(panel, place.path),
                                }
                                : undefined,
                        })}
                    />
                );
            })}
        </>
    );
}
