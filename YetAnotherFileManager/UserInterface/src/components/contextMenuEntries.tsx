import type {ReactNode} from "react";
import type {LocalizationKey} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {ContextMenuItem} from "./ContextMenu";
import {
    ArchiveIcon,
    ArrowRightIcon,
    CaseSensitiveIcon,
    CopyIcon,
    ExecutableIcon,
    FolderIcon,
    GitBranchIcon,
    HeartIcon,
    ImageIcon,
    PackageIcon,
    PasteIcon,
    PlusIcon,
    ShareIcon,
    StarIcon,
    TerminalIcon,
} from "./Icons";

/**
 * Which target an entry is drawn for: a selection of files, the empty area of a folder, or both.
 * The settings page groups its checkboxes by this, so a user reads what they will see where.
 */
export type ContextMenuScope = "file" | "folder" | "both";

/** The ids the hidden list keeps; the menu tags its rows with them and the settings page toggles them. */
export type ContextMenuEntryId =
    | "new"
    | "open"
    | "open_in_new_tab"
    | "paste_into_folder"
    | "open_in_terminal"
    | "open_as_archive"
    | "git"
    | "extract_archive"
    | "add_to_start_menu"
    | "open_with_2"
    | "share"
    | "compress"
    | "create_link"
    | "create_shortcut"
    | "case_sensitive_names"
    | "copy_as_path"
    | "copy_image"
    | "add_to_file_tray"
    | "add_to_favorites"
    | "show_in_explorer"
    | "more_actions";

/** One right-click entry a user may hide, as the menu draws it. */
export interface ContextMenuEntry {
    id: ContextMenuEntryId;
    /** The translation key both the menu and the settings page draw for this entry. */
    label: LocalizationKey;
    /** The same entry carries another name where the shell has no Explorer to open. */
    labelWithoutExplorer?: LocalizationKey;
    /** Placed on this platform, the entry is never drawn at all. */
    windowsOnly?: boolean;
    /** A flyout hangs off the entry, which the preview marks the way the menu does. */
    submenu?: boolean;
    scope: ContextMenuScope;
    icon: ReactNode;
}

/**
 * Every entry of the file list's right-click menu that may be hidden, in the order the menu draws
 * them for a selection. The basic actions — copy, cut, paste, delete, rename and properties — are
 * missing on purpose: they sit in the icon strip above these rows, and a menu without them would
 * be a different menu rather than a shorter one.
 *
 * The folder-only entries live here too, because the same ids are what a folder's menu draws; the
 * settings page lists them under their own heading instead of mixing them into the selection rows.
 */
export const ContextMenuEntries: ContextMenuEntry[] = [
    {
        id: "new", label: "new", scope: "folder", submenu: true, icon: <PlusIcon size={14}/>,
    },
    {
        id: "open", label: "open", scope: "file", icon: <ArrowRightIcon size={14}/>,
    },
    {
        id: "open_in_new_tab", label: "open_in_new_tab", scope: "both", icon: <PlusIcon size={14}/>,
    },
    {
        id: "paste_into_folder", label: "paste_into_folder", scope: "file", icon: <PasteIcon size={14}/>,
    },
    {
        id: "open_in_terminal", label: "open_in_terminal", scope: "both", icon: <TerminalIcon size={14}/>,
    },
    {
        id: "open_as_archive", label: "open_as_archive", scope: "file", icon: <ArchiveIcon size={14}/>,
    },
    {
        // The submenu belongs to the folder's repository, so it is drawn in both menus.
        id: "git", label: "git", scope: "both", submenu: true, icon: <GitBranchIcon size={14}/>,
    },
    {
        id: "extract_archive", label: "extract_archive", scope: "file", submenu: true, icon: <ArchiveIcon size={14}/>,
    },
    {
        id: "add_to_start_menu",
        label: "add_to_start_menu",
        scope: "file",
        submenu: true,
        windowsOnly: true,
        icon: <StarIcon size={14}/>,
    },
    {
        id: "open_with_2",
        label: "open_with_2",
        scope: "file",
        submenu: true,
        windowsOnly: true,
        icon: <ExecutableIcon size={14}/>,
    },
    {
        id: "share", label: "share", scope: "file", windowsOnly: true, icon: <ShareIcon size={14}/>,
    },
    {
        id: "compress", label: "compress", scope: "file", submenu: true, icon: <ArchiveIcon size={14}/>,
    },
    {
        id: "create_link", label: "create_link", scope: "both", submenu: true, icon: <ShareIcon size={14}/>,
    },
    {
        id: "create_shortcut",
        label: "create_shortcut",
        scope: "file",
        windowsOnly: true,
        icon: <ShareIcon size={14}/>,
    },
    {
        id: "case_sensitive_names",
        label: "case_sensitive_names",
        scope: "both",
        windowsOnly: true,
        icon: <CaseSensitiveIcon size={14}/>,
    },
    {
        id: "copy_as_path", label: "copy_as_path", scope: "both", icon: <CopyIcon size={14}/>,
    },
    {
        id: "copy_image", label: "copy_image", scope: "file", icon: <ImageIcon size={14}/>,
    },
    {
        id: "add_to_file_tray", label: "add_to_file_tray", scope: "both", icon: <PackageIcon size={14}/>,
    },
    {
        id: "add_to_favorites", label: "add_to_favorites", scope: "both", icon: <HeartIcon size={14}/>,
    },
    {
        id: "show_in_explorer",
        label: "show_in_explorer",
        labelWithoutExplorer: "show_in_file_manager",
        scope: "both",
        icon: <FolderIcon size={14}/>,
    },
    {
        // The shell extension list comes from Explorer; no other host has one to offer.
        id: "more_actions",
        label: "more_actions",
        scope: "both",
        submenu: true,
        windowsOnly: true,
        icon: <ExecutableIcon size={14}/>,
    },
];

/** The order the settings page lists the groups in, with the heading each one carries. */
export const ContextMenuScopes: { id: ContextMenuScope; label: LocalizationKey }[] = [
    {id: "both", label: "general"},
    {id: "file", label: "items"},
    {id: "folder", label: "folder"},
];

/** A menu row that carries the id the settings page hides it by; a basic action carries none. */
export type ContextMenuRow = ContextMenuItem & { id?: ContextMenuEntryId };

/** The entries this host really draws, so the settings page never offers one it cannot show. */
export function contextMenuEntriesFor(windows: boolean): ContextMenuEntry[] {
    return ContextMenuEntries.filter((entry) => windows || !entry.windowsOnly);
}

/** The name to draw for an entry; hosts without Explorer call the shell entry differently. */
export function contextMenuLabel(entry: ContextMenuEntry, explorer: boolean): LocalizationKey {
    return !explorer && entry.labelWithoutExplorer ? entry.labelWithoutExplorer : entry.label;
}

/**
 * Drops the rows the user hid from the menu, and every flyout left without a child, so the menu
 * draws exactly what the settings page previews. A row without an id is a basic action and stays,
 * and a submenu is only ever lost together with the entry that opens it.
 */
export function withoutHiddenContextEntries(rows: ContextMenuRow[],
                                            hidden: ReadonlySet<string>): ContextMenuRow[] {
    return rows.flatMap((row) => {
        if (row.id && hidden.has(row.id))
            return [];

        if (!row.children?.length)
            return [row];

        const children = withoutHiddenContextEntries(row.children as ContextMenuRow[], hidden);

        return children.length > 0 ? [{...row, children}] : [];
    });
}
