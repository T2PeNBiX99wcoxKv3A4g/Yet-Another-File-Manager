import type {LocalizationKey, Translate} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {ContextMenuItem} from "./ContextMenu";
import {
    ArrowRightIcon,
    CopyIcon,
    CrossIcon,
    FolderIcon,
    GearIcon,
    HeartIcon,
    HeartMinusIcon,
    ImageIcon,
    PlusIcon,
    TerminalIcon,
} from "./Icons";
import {copyText} from "../utils/clipboard";
import {baseName} from "../utils/format";
import {previewKindOf} from "../preview";
import {copyImage, openTerminal, showInExplorer, showProperties} from "../api/operations";
import {showMessage} from "../api/dialogs";

export interface CardMenuState {
    /** The overview is in layout edit mode, so cards expose their edit controls instead. */
    editing?: boolean;
    /** An inline name editor owns the card and its keyboard and pointer events. */
    renaming?: boolean;
}

/** Overview cards only open a context menu when neither layout editing nor inline renaming owns them. */
export function canOpenCardMenu({editing = false, renaming = false}: CardMenuState = {}): boolean {
    return !editing && !renaming;
}

/** The pair of actions every built-in page offers: open it here, or open another tab of it. */
export function viewMenuItems(t: Translate, open: () => void, openInNewTab: () => void): ContextMenuItem[] {
    return [
        {label: t("open"), icon: <ArrowRightIcon size={14}/>, onSelect: open},
        {label: t("open_in_new_tab"), icon: <PlusIcon size={14}/>, onSelect: openInNewTab},
    ];
}

export interface LocationMenuOptions {
    path: string;
    isDirectory: boolean;
    /** False for a virtual location such as a shared folder, where shell actions do not apply. */
    local?: boolean;
    /** The host platform; Windows names the Explorer entry differently. */
    platform?: string;
    onOpen: () => void;
    /** Folders open in another tab; files have no in-app tab to open in. */
    onOpenInNewTab?: () => void;
    /** Toggles the path in Favorites, when the surface has favorites actions. */
    favorite?: { active: boolean; onSelect: () => void };
    /** Removes the entry from the list that shows it, such as Quick access. */
    remove?: { label: LocalizationKey; onSelect: () => void };
}

/**
 * Right-click actions for a folder or file shown outside the file list, such as a sidebar place or
 * an overview card. The menu only carries actions that make sense for the target: a shared folder
 * has no local path to copy or inspect, and a file has no folder tab to open in.
 */
export function locationMenuItems(t: Translate, options: LocationMenuOptions): ContextMenuItem[] {
    const local = options.local ?? true;
    const items: ContextMenuItem[] = [
        {label: t("open"), icon: <ArrowRightIcon size={14}/>, onSelect: options.onOpen},
    ];

    if (options.onOpenInNewTab)
        items.push({label: t("open_in_new_tab"), icon: <PlusIcon size={14}/>, onSelect: options.onOpenInNewTab});

    if (local) {
        items.push({
            label: t("copy_as_path"), icon: <CopyIcon size={14}/>, separatorBefore: true,
            onSelect: () => void copyText(options.path),
        });

        if (!options.isDirectory && previewKindOf(baseName(options.path)) === "image")
            items.push({
                label: t("copy_image"), icon: <ImageIcon size={14}/>,
                onSelect: () => void copyImage(options.path).then((copied) => {
                    if (!copied) void showMessage(t("could_not_copy_the_image"));
                }),
            });

        if (options.isDirectory)
            items.push({
                label: t("open_in_terminal"), icon: <TerminalIcon size={14}/>,
                onSelect: () => void openTerminal(options.path),
            });

        if (options.favorite)
            items.push({
                label: t(options.favorite.active ? "remove_from_favorites" : "add_to_favorites"),
                icon: options.favorite.active ? <HeartMinusIcon size={14}/> : <HeartIcon size={14}/>,
                onSelect: options.favorite.onSelect,
            });
    }

    if (options.remove)
        items.push({label: t(options.remove.label), icon: <CrossIcon size={14}/>, onSelect: options.remove.onSelect});

    if (local) {
        items.push(
            {
                label: t(options.platform === "windows" ? "show_in_explorer" : "show_in_file_manager"),
                icon: <FolderIcon size={14}/>,
                separatorBefore: true,
                onSelect: () => void showInExplorer(options.path),
            },
            {
                label: t("properties"), icon: <GearIcon size={14}/>,
                onSelect: () => void showProperties([options.path]),
            },
        );
    }

    return items;
}
