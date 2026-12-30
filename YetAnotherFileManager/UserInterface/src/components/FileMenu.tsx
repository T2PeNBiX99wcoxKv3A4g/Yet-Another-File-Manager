import {useEffect, useRef, useState, useSyncExternalStore} from "react";
import {
    cachedShellVerbs,
    type CompressOptions,
    compressPaths,
    copyImage,
    createLink,
    createShortcut,
    inspectPaths,
    invokeShellVerb,
    isCaseSensitive,
    type LinkKind,
    listOpenWith,
    listShellVerbs,
    openTerminal,
    openWith,
    openWithProgram,
    type OpenWithProgram,
    setCaseSensitive,
    type ShellVerb,
    sharePaths,
    showInExplorer,
    showProperties,
} from "../api/operations";
import {requestFile, requestFolder} from "../folder-picker";
import {showMessage} from "../api/dialogs";
import {changeGitIndex, fetchGit, type GitOperation, pullGit, pushGit} from "../api/git";
import {prettyShortcuts, type ShortcutMap} from "../shortcuts";
import {CreateFileTypes} from "../create-types";
import {
    type ArchiveCapabilities,
    archiveMenuState,
    getArchiveCapabilities,
} from "../api/files";
import {baseName, normalizePath, pathSeparator} from "../utils/format";
import {copyText} from "../utils/clipboard";
import {previewKindOf} from "../preview";
import {setLinkSource, useLinkSource} from "../ui/linkSource";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {ContextMenu, type ContextMenuItem} from "./ContextMenu";
import {
    type ContextMenuRow,
    withoutHiddenContextEntries,
} from "./contextMenuEntries";
import {latestSettings, subscribeSettings} from "../api/settings";
import {
    AppIcon,
    ArchiveIcon,
    ArrowRightIcon,
    CaseSensitiveIcon,
    CheckIcon,
    CopyIcon,
    CrossIcon,
    CutIcon,
    DocumentIcon,
    ExecutableIcon,
    FileIcon,
    FolderIcon,
    GearIcon,
    GitBranchIcon,
    GlobeIcon,
    HeartIcon,
    HeartMinusIcon,
    ImageIcon,
    PackageIcon,
    PasteIcon,
    PencilIcon,
    PinIcon,
    PlusIcon,
    ShareIcon,
    StarIcon,
    TerminalIcon,
    TrashIcon,
} from "./Icons";

/** What the menu points at: one entry, or the background of a folder. */
export interface FileMenuTarget {
    path: string;
    isDirectory: boolean;
}

export interface FileMenuState {
    x: number;
    y: number;
    paths: string[];
    background?: boolean;
}

/**
 * What one extraction run does besides writing the members where they go. The base says where they
 * go; the flags say what else happens, and one the caller leaves out follows the settings page.
 */
export interface ArchiveExtractOptions {
    /** Where the members land: beside the archive, in a folder named after it, or where it reads best. */
    base: "here" | "named" | "auto" | "choose";
    /** Remove the archive when the extraction is done. */
    deleteAfter?: boolean;
    /** Free the archive's space while extracting; it is given up, so the delete happens with it. */
    inPlace?: boolean;
    /** Also unpack the archives that came out of this one, one level deep. */
    nested?: boolean;
}

interface FileMenuProps {
    menu: FileMenuState | null;
    /** The folder the menu belongs to; used by the background entries. */
    directory: string;
    /** The archive capabilities of the folder being viewed, when it is inside an archive. */
    archiveCapabilities?: ArchiveCapabilities | null;
    /** The single entry the menu points at, when it is not a multi-selection. */
    target?: FileMenuTarget | null;
    /** Every entry of the selection, so archives can be told from folders in a multi-selection. */
    targets?: FileMenuTarget[];
    shortcuts: ShortcutMap;
    canPaste?: boolean;
    onClose: () => void;
    onOpen?: (path: string, newTab?: boolean) => void;
    onOpenFile?: (path: string) => void;
    /** A picker chooses through the menu; the entry ends the dialog with those paths. */
    onSelectEntry?: (paths: string[]) => void;
    /** A picker opens a file with the system's application instead of choosing it. */
    onOpenExternally?: (path: string) => void;
    onRename?: (path: string) => void;
    onDelete?: (paths: string[]) => void;
    onCopy?: (paths: string[], cut: boolean) => void;
    onPaste?: (directory: string) => void;
    onCreateFolder?: (caseSensitive?: boolean) => void;
    /** Creates a folder (null) or a file with this extension. */
    onCreateFile?: (extension: string | null) => void;
    /** The New button only needs the creation entries, not the folder background actions. */
    creationOnly?: boolean;
    /** The host platform; the Windows share sheet has no Linux equivalent. */
    platform?: string;
    onRefresh?: () => void;
    onAddToTray?: (paths: string[]) => void;
    /** Pins the selected files and folders to the overview's Favorites panel. */
    onAddFavorite?: (paths: string[]) => void;
    /** Removes the selected paths from Favorites when they are already pinned. */
    onRemoveFavorite?: (paths: string[]) => void;
    /** Normalized favorite paths, so the menu can offer the opposite action. */
    favoritePaths?: string[];
    /** Extracts the selected archives to the chosen place; "choose" asks the dialog for a folder first. */
    onExtractArchive?: (paths: string[], options: ArchiveExtractOptions) => void;
    /** Extracts selected entries from inside the open archive; "choose" asks for a folder first. */
    onExtractArchiveEntries?: (paths: string[], base: "here" | "choose") => void;
    onOpenAsArchive?: (path: string) => void;
    /** Windows only: writes a shortcut into the current user's or the all-users Start menu. */
    onAddToStartMenu?: (path: string, scope: "user" | "machine", pin: boolean) => void;
    allowCompression?: boolean;
    onCompressTo?: (paths: string[], name: string) => void;
    onArchiveCreated?: (path: string, rename: boolean) => void;
    /** The repository status of each entry in the folder, by name, so the git entries know what to offer. */
    gitEntries?: Record<string, string>;
    /** Whether the folder is inside a working tree, so the repository actions are offered even in a clean tree. */
    gitRepository?: boolean;
    /** Told after a path was staged or unstaged, so the listing reloads with the new statuses. */
    onGitChanged?: () => void;
    /** Asks for a commit message; a menu cannot keep a dialog open once it has closed. */
    onGitCommit?: (paths: string[]) => void;
    /** Surface-specific rows, such as removing an entry from Quick access, placed after the favorites row. */
    extraItems?: ContextMenuItem[];
}

/**
 * The one right-click menu the file list, the gallery and the overview share. It owns the shell
 * extension and "open with" lookups, so every surface shows the same actions in the same order.
 */
export function FileMenu({
                             menu,
                             directory,
                             archiveCapabilities,
                             target,
                             targets,
                             shortcuts,
                             canPaste = false,
                             onClose,
                             onOpen,
                             onOpenFile,
                             onSelectEntry,
                             onOpenExternally,
                             onRename,
                             onDelete,
                             onCopy,
                             onPaste,
                             onCreateFolder,
                             onCreateFile,
                             creationOnly = false,
                             onRefresh,
                             onAddToTray,
                             onAddFavorite,
                             onRemoveFavorite,
                             favoritePaths,
                             onExtractArchive,
                             onExtractArchiveEntries,
                             onOpenAsArchive,
                             onAddToStartMenu,
                             allowCompression = false,
                             platform,
                             onCompressTo,
                             onArchiveCreated,
                             gitEntries,
                             gitRepository,
                             onGitChanged,
                             onGitCommit,
                             extraItems,
                         }: FileMenuProps) {
    const t = useTranslation();
    const linkSource = useLinkSource();
    const archiveView = archiveCapabilities?.isArchive === true;
    // The settings page hides entries by id. The list comes from the settings the window already
    // holds, so a click there reaches the next menu without a reload.
    const hiddenContextEntries = new Set(
        useSyncExternalStore(subscribeSettings, latestSettings)?.contextMenuHidden ?? [],
    );
    // Junctions, the shell verb list and the "open with" chooser are Windows-only; the menus stay
    // on the actions the host can actually run.
    const windows = platform === "windows";
    const [shell, setShell] = useState<{ verbs: ShellVerb[]; covered: number; total: number; loading: boolean }>({
        verbs: [], covered: 0, total: 0, loading: false,
    });
    const [openWithApps, setOpenWithApps] = useState<{
        recommended: OpenWithProgram[];
        other: OpenWithProgram[];
        loading: boolean;
    }>({recommended: [], other: [], loading: false});
    const [caseState, setCaseState] = useState<boolean | null>(null);
    const [selectionCapabilities, setSelectionCapabilities] = useState<Record<string, ArchiveCapabilities>>({});
    const shellRequest = useRef(0);
    const openWithRequest = useRef(0);
    const selectionCapabilityRequest = useRef(0);

    const single = menu?.paths.length === 1;
    const shellPaths = menu?.background ? (directory ? [directory] : []) : menu?.paths ?? [];
    /** The folder the menu acts on when it was opened over empty space. */
    const casePath = menu?.background
        ? directory || null
        : single && target?.isDirectory ? target.path : null;
    const selectedTargets = menu && !menu.background
        ? targets ?? (target ? [target] : menu.paths.map((path) => ({path, isDirectory: false})))
        : [];
    const capabilityKey = [...new Set(selectedTargets
        .filter((entry) => !entry.isDirectory)
        .map((entry) => entry.path))].join("\u0000");

    // The backend decides what is an archive; the menu asks when it opens and updates when the
    // answer lands instead of guessing from file name suffixes.
    useEffect(() => {
        const token = ++selectionCapabilityRequest.current;
        setSelectionCapabilities({});

        if (!menu || capabilityKey.length === 0)
            return;

        let alive = true;
        void getArchiveCapabilities(capabilityKey.split("\u0000")).then(
            (result) => {
                if (alive && selectionCapabilityRequest.current === token)
                    setSelectionCapabilities(result);
            },
            () => {
                if (alive && selectionCapabilityRequest.current === token)
                    setSelectionCapabilities({});
            },
        );

        return () => {
            alive = false;
        };
    }, [menu, capabilityKey]);

    useEffect(() => {
        if (!menu) {
            setShell({verbs: [], covered: 0, total: 0, loading: false});
            setOpenWithApps({recommended: [], other: [], loading: false});
            return;
        }

        const shellToken = ++shellRequest.current;
        // A selection that was read a moment ago paints its verbs at once; the shell only answers
        // the first look at a selection. Everything here is Windows-only, so another host neither
        // asks the shell nor waits for its answer.
        const cached = windows && !archiveView ? cachedShellVerbs(shellPaths) : null;

        setShell(cached
            ? {...cached, loading: false}
            : {verbs: [], covered: 0, total: 0, loading: windows && shellPaths.length > 0 && !archiveView});

        if (!cached && windows && shellPaths.length > 0 && !archiveView) {
            void listShellVerbs(shellPaths).then(
                (result) => {
                    if (shellRequest.current === shellToken) setShell({...result, loading: false});
                },
                () => {
                    if (shellRequest.current === shellToken)
                        setShell({verbs: [], covered: 0, total: 0, loading: false});
                },
            );
        }

        const openWithToken = ++openWithRequest.current;

        if (!archiveView && single && target && !target.isDirectory && windows) {
            setOpenWithApps({recommended: [], other: [], loading: true});
            void listOpenWith(target.path).then(
                (result) => {
                    if (openWithRequest.current === openWithToken)
                        setOpenWithApps({...result, loading: false});
                },
                () => {
                    if (openWithRequest.current === openWithToken)
                        setOpenWithApps({recommended: [], other: [], loading: false});
                },
            );
        } else {
            setOpenWithApps({recommended: [], other: [], loading: false});
        }
    }, [menu, single, target?.path, target?.isDirectory, shellPaths.length, archiveView, windows]);

    // The case flag lives on the folder itself, so it is read when the menu opens. NTFS is the
    // only host with that flag, so another platform never asks and never draws the entry.
    useEffect(() => {
        if (!menu || archiveView || !windows || !casePath) {
            setCaseState(null);
            return;
        }

        let alive = true;
        void isCaseSensitive(casePath).then(
            (enabled) => {
                if (alive) setCaseState(enabled);
            },
            () => {
                if (alive) setCaseState(null);
            },
        );

        return () => {
            alive = false;
        };
    }, [menu, casePath, archiveView, windows]);

    if (!menu)
        return null;

    const items: ContextMenuRow[] = [];
    const quick: ContextMenuItem[] = [];

    /**
     * The rows the menu may draw. A picker and the New button draw their own menu rather than the
     * file list's: filtering there would leave a dialog without its way out, or a New button with
     * nothing left to create, so only the listing's menu follows the saved hidden entries.
     */
    const menuRows = () => creationOnly || onSelectEntry
        ? items
        : withoutHiddenContextEntries(items, hiddenContextEntries);

    const favoriteSet = new Set((favoritePaths ?? []).map(normalizePath));
    const favoriteTargets = menu.background ? (directory ? [directory] : []) : menu.paths;
    const allFavorites = favoriteTargets.length > 0
        && favoriteTargets.every((path) => favoriteSet.has(normalizePath(path)));

    // Extraction works on every backend-confirmed archive in the selection.
    const {writable, extractPaths, supportsInPlace} = archiveMenuState(
        archiveCapabilities, selectedTargets, selectionCapabilities);

    const selectedArchiveName = () => {
        if (!target) return "Archive";
        return archiveNameFor(target.path, target.isDirectory);
    };

    const archiveNameFor = (path: string, isDirectory: boolean) => {
        const name = baseName(path);
        if (isDirectory) return name || "Archive";
        const dot = name.lastIndexOf(".");
        return dot > 0 ? name.slice(0, dot) : name || "Archive";
    };

    const compressZip = async (paths: string[], name = selectedArchiveName()) => {
        const options: CompressOptions = {
            directory,
            name,
            format: "zip",
            level: 5,
        };
        const result = await compressPaths(paths, options);

        if (result.cancelled)
            return;

        if (result.ok && result.path) onArchiveCreated?.(result.path, true);
        else void showMessage(result.error ?? t("could_not_create_the_archive"));
    };

    const copyAsPath = (paths: string[]) => copyText(paths.join("\n"));

    const copyImageTarget = single && target && !target.isDirectory
        && previewKindOf(baseName(target.path)) === "image"
        ? target.path
        : null;

    const copyPicture = (path: string) => {
        void copyImage(path).then((copied) => {
            if (!copied) void showMessage(t("could_not_copy_the_image"));
        });
    };

    // The menu sits on one folder, so a path's status is its file name in the folder's git map.
    const gitByLower = new Map(Object.entries(gitEntries ?? {}).map(([name, code]) => [name.toLowerCase(), code]));
    const gitCodeOf = (path: string) => gitByLower.get(baseName(path).toLowerCase()) ?? null;

    const changeIndex = async (paths: string[], unstage: boolean) => {
        const result = await changeGitIndex(paths, unstage);

        if (!result.ok) {
            void showMessage(result.error ?? t("git_index_change_failed"));
            return;
        }

        onGitChanged?.();
    };

    /** Runs one repository action; a refusal is shown, and a success only reloads the listing. */
    const runRepository = async (action: Promise<GitOperation>) => {
        const result = await action;

        if (!result.ok) {
            void showMessage(result.message ?? t("git_operation_failed"));
            return;
        }

        onGitChanged?.();
    };

    /**
     * The Git submenu. The repository actions belong to the folder, so they are there in a clean
     * working tree too; only staging follows the entries that carry a status.
     */
    const gitItems = (paths: string[]): ContextMenuItem[] => {
        const staged: string[] = [];
        const unstaged: string[] = [];

        // The menu asks git for each path, so a mix of staged and unstaged files offers both actions.
        for (const path of paths) {
            const code = gitCodeOf(path);

            if (code === null || code === "!!")
                continue;

            if (code === "??" || code[1] !== ".")
                unstaged.push(path);

            if (code !== "??" && code[0] !== ".")
                staged.push(path);
        }

        const entries: ContextMenuItem[] = [
            {
                label: t("git_commit"), icon: <GitBranchIcon size={14}/>,
                onSelect: () => onGitCommit?.(paths),
            },
            {
                label: t("git_fetch"), icon: <GitBranchIcon size={14}/>, separatorBefore: true,
                onSelect: () => void runRepository(fetchGit(directory)),
            },
            {
                label: t("git_pull"), icon: <GitBranchIcon size={14}/>,
                onSelect: () => void runRepository(pullGit(directory)),
            },
            {
                label: t("git_push"), icon: <GitBranchIcon size={14}/>,
                onSelect: () => void runRepository(pushGit(directory)),
            },
        ];

        // The two index actions are one block under one rule, whichever of them is offered.
        if (unstaged.length > 0)
            entries.push({
                label: t("git_stage"), icon: <GitBranchIcon size={14}/>, separatorBefore: true,
                onSelect: () => void changeIndex(unstaged, false),
            });

        if (staged.length > 0)
            entries.push({
                label: t("git_unstage"), icon: <GitBranchIcon size={14}/>,
                separatorBefore: unstaged.length === 0,
                onSelect: () => void changeIndex(staged, true),
            });

        return entries;
    };

    const toggleCaseSensitivity = async () => {
        if (!casePath || caseState === null) return;

        const result = await setCaseSensitive(casePath, !caseState);

        if (!result.ok) {
            void showMessage(result.error ?? t("could_not_change_the_case_sensitivity"));
            return;
        }

        setCaseState(result.enabled);
        onRefresh?.();
    };

    /** Creates the link under a folder and adds (1)…(9) before the extension only on conflict. */
    const createLinkIn = async (kind: LinkKind, source: string, folder: string, name: string,
                                allowExisting = false) => {
        const root = folder.replace(/[\\/]+$/, "");
        // A link is written where the folder really is: the host's separator, not a Windows one.
        const separator = pathSeparator(folder);
        const linkPath = (linkName: string) => `${root}${separator}${linkName}`;
        let result = await createLink(kind, source, linkPath(name));

        if (!allowExisting && !result.ok && /exist/i.test(result.error ?? "")) {
            for (let attempt = 1; attempt <= 9; attempt++) {
                result = await createLink(kind, source, linkPath(numberedName(name, attempt)));
                if (result.ok || !/exist/i.test(result.error ?? ""))
                    break;
            }
        }

        if (!result.ok) {
            void showMessage(result.error ?? t("could_not_create_the_link"));
            return;
        }

        onRefresh?.();
    };

    /** Sends the link to a folder the user picks; the menu never guesses where it belongs. */
    const makeLink = async (kind: LinkKind) => {
        if (!target) return;

        const folder = await requestFolder(directory);
        if (!folder) return;

        await createLinkIn(kind, target.path, folder, baseName(target.path), kind.endsWith("-copy"));
    };

    /** Creates a link or copy for every remembered source, each beside its own destination name. */
    const makeSourceLink = async (kind: LinkKind) => {
        const sources = linkSource?.paths ?? [];

        for (const entry of sources) {
            const actual: LinkKind = kind === "symbolic-file" && entry.isDirectory
                ? "symbolic-folder"
                : kind === "symbolic-folder" && !entry.isDirectory ? "symbolic-file" : kind;

            if (actual === "hard" && entry.isDirectory)
                continue;

            const copyKind = actual === "smart-copy" || actual === "smart-mirror"
                || actual === "multi-version-smart-copy" || actual === "hard-copy"
                || actual === "symbolic-copy";
            if (copyKind && !entry.isDirectory)
                continue;

            const sourceParent = entry.path.replace(/[\\/][^\\/]+$/, "");
            const sameFolder = normalizePath(sourceParent) === normalizePath(directory);

            await createLinkIn(actual, entry.path, directory, baseName(entry.path),
                copyKind && !sameFolder);
        }
    };

    /** Writes one shortcut per selected entry, each beside the entry it points at. */
    const makeShortcuts = async (paths: string[]) => {
        let error: string | null = null;

        for (const path of paths)
            error ??= (await createShortcut(path)).error;

        if (error) void showMessage(error);
        else onRefresh?.();
    };

    /** Asks which file or folder the new shortcut should point at, then writes it in this folder. */
    const makeShortcutTo = async (kind: "file" | "folder") => {
        const target = kind === "file" ? await requestFile() : await requestFolder();
        if (!target) return;

        const result = await createShortcut(target, directory);
        if (!result.ok) void showMessage(result.error ?? t("could_not_create_the_shortcut"));
        else onRefresh?.();
    };

    const chooseLinkSource = async () => {
        const entries = await inspectPaths(menu?.paths ?? []);
        const paths = entries.filter((entry) => entry.exists)
            .map((entry) => ({path: entry.path, isDirectory: entry.isDirectory}));

        if (paths.length > 0)
            setLinkSource({paths});
    };

    /** Background entries that depend on the remembered link source. */
    const sourceLinkItems = (): ContextMenuItem[] => {
        const paths = linkSource?.paths ?? [];
        if (paths.length === 0)
            return [];

        const anyFile = paths.some((entry) => !entry.isDirectory);
        const anyDirectory = paths.some((entry) => entry.isDirectory);
        const clear: ContextMenuItem = {
            label: t("cancel_selected_link"), icon: <CrossIcon size={14}/>,
            onSelect: () => setLinkSource(null),
        };

        return [
            clear,
            ...(anyFile
                ? [{
                    label: t("hard_link"), icon: <FileIcon size={14}/>, separatorBefore: true,
                    onSelect: () => void makeSourceLink("hard"),
                }]
                : []),
            {
                label: t("symbolic_link"), icon: <FileIcon size={14}/>, separatorBefore: !anyFile,
                onSelect: () => void makeSourceLink("symbolic-file"),
            },
            ...(anyDirectory
                ? [
                    ...(windows
                        ? [{
                            label: t("directory_junction"), icon: <FolderIcon size={14}/>,
                            onSelect: () => void makeSourceLink("junction"),
                        }]
                        : []),
                    {
                        label: t("smart_copy"), icon: <CopyIcon size={14}/>, separatorBefore: true,
                        onSelect: () => void makeSourceLink("smart-copy"),
                    },
                    {
                        label: t("smart_mirror"), icon: <CopyIcon size={14}/>,
                        onSelect: () => void makeSourceLink("smart-mirror"),
                    },
                    {
                        label: t("multi_version_smart_copy"), icon: <CopyIcon size={14}/>,
                        onSelect: () => void makeSourceLink("multi-version-smart-copy"),
                    },
                    {
                        label: t("hardlink_copy"), icon: <CopyIcon size={14}/>, separatorBefore: true,
                        onSelect: () => void makeSourceLink("hard-copy"),
                    },
                    {
                        label: t("symbolic_link_copy"), icon: <CopyIcon size={14}/>,
                        onSelect: () => void makeSourceLink("symbolic-copy"),
                    },
                ]
                : []),
        ];
    };

    if (menu.background) {
        if (writable && onCreateFolder) {
            quick.push({
                label: t("new_folder"), icon: <PlusIcon size={16}/>,
                shortcut: prettyShortcuts(shortcuts.newFolder),
                onSelect: onCreateFolder,
            });
        }

        if (writable && (onCreateFile || onCreateFolder)) {
            const newItems: ContextMenuItem[] = [];

            if (onCreateFolder) {
                newItems.push({
                    label: t("folder"), icon: <FolderIcon size={14}/>,
                    onSelect: () => onCreateFolder(false),
                });
                if (!archiveView && windows)
                    newItems.push({
                        label: t("case_sensitive_folder"), icon: <CaseSensitiveIcon size={14}/>,
                        onSelect: () => onCreateFolder(true),
                    });
            }

            if (onCreateFile) {
                newItems.push(...CreateFileTypes.map((type, index) => ({
                    label: `${t(type.label)} (${type.extension})`,
                    icon: <FileIcon size={14}/>,
                    separatorBefore: index === 0,
                    onSelect: () => onCreateFile(type.extension),
                })));
            }

            // A .lnk needs a target, so these ask for one instead of creating a free name.
            if (!archiveView && windows) {
                newItems.push(
                    {
                        label: t("shortcut_to_a_file"), icon: <ShareIcon size={14}/>,
                        separatorBefore: true,
                        onSelect: () => void makeShortcutTo("file"),
                    },
                    {
                        label: t("shortcut_to_a_folder"), icon: <FolderIcon size={14}/>,
                        onSelect: () => void makeShortcutTo("folder"),
                    },
                );
            }

            items.push({
                id: "new",
                label: t("new"),
                icon: <PlusIcon size={14}/>,
                children: newItems,
                onSelect: () => undefined,
            });
        }

        if (!archiveView) {
            items.push({
                id: "create_link",
                label: t("create_link"),
                icon: <ShareIcon size={14}/>,
                disabled: !linkSource,
                children: sourceLinkItems(),
                onSelect: () => undefined,
            });
        }

        if (creationOnly)
            return <ContextMenu items={menuRows()} onClose={onClose} quick={quick} x={menu.x} y={menu.y}/>;

        // The empty area belongs to the folder the view shows, so it offers the same harmless
        // folder actions as right-clicking that folder in its parent. Delete and rename stay out:
        // they would move the view itself out from under the user.
        if (!archiveView && onOpen) {
            items.push({
                id: "open_in_new_tab",
                label: t("open_in_new_tab"), icon: <PlusIcon size={14}/>,
                onSelect: () => onOpen(directory, true),
            });
        }

        items.push({
            id: "copy_as_path",
            label: t("copy_as_path"), icon: <CopyIcon size={14}/>,
            onSelect: () => void copyAsPath([directory]),
        });

        if (onAddToTray) {
            items.push({
                id: "add_to_file_tray",
                label: t("add_to_file_tray"), icon: <PackageIcon size={14}/>,
                onSelect: () => onAddToTray([directory]),
            });
        }

        if (!archiveView && (allFavorites ? onRemoveFavorite : onAddFavorite)) {
            items.push({
                id: "add_to_favorites",
                label: allFavorites ? t("remove_from_favorites") : t("add_to_favorites"),
                icon: allFavorites ? <HeartMinusIcon size={14}/> : <HeartIcon size={14}/>,
                onSelect: () => allFavorites
                    ? onRemoveFavorite?.([directory])
                    : onAddFavorite?.([directory]),
            });
        }

        if (!archiveView && windows && caseState !== null) {
            items.push({
                id: "case_sensitive_names",
                label: t("case_sensitive_names"), icon: <CaseSensitiveIcon size={14}/>,
                checked: caseState,
                onSelect: () => void toggleCaseSensitivity(),
            });
        }

        // The empty area belongs to this folder, so its repository is reachable from here too; with
        // no selection, a commit takes whatever is staged.
        if (!archiveView && onGitChanged && gitRepository) {
            items.push({
                id: "git",
                label: t("git"), icon: <GitBranchIcon size={14}/>,
                separatorBefore: true,
                children: gitItems([]),
                onSelect: () => undefined,
            });
        }

        if (!archiveView && allowCompression) {
            items.push({
                id: "open_in_terminal",
                label: t("open_in_terminal"), icon: <TerminalIcon size={14}/>,
                onSelect: () => void openTerminal(directory),
            });
            items.push({
                id: "show_in_explorer",
                label: t(windows ? "show_in_explorer" : "show_in_file_manager"), icon: <FolderIcon size={14}/>, separatorBefore: true,
                onSelect: () => void showInExplorer(directory),
            });
        }

        if (writable && onPaste) {
            quick.push({
                label: t("paste"), icon: <PasteIcon size={16}/>, disabled: !canPaste,
                shortcut: prettyShortcuts(shortcuts.paste),
                onSelect: () => onPaste(directory),
            });
        }
        if (!archiveView)
            quick.push({
                label: t("properties"), icon: <GearIcon size={16}/>,
                shortcut: prettyShortcuts(shortcuts.properties),
                onSelect: () => void showProperties([directory]),
            });
    } else {
        // A picker puts its own answer first: the entry is chosen, and opening it is a separate
        // look at the file rather than the way out of the dialog.
        if (onSelectEntry) {
            items.push({
                label: t("choose"), icon: <CheckIcon size={14}/>, onSelect: () => {
                    if (!target) {
                        onSelectEntry([...menu.paths]);
                        return;
                    }

                    onSelectEntry(menu.paths.length > 1 ? [...menu.paths] : [target.path]);
                },
            });
        }

        if (onOpen) {
            items.push({
                id: "open",
                label: t("open"), icon: <ArrowRightIcon size={14}/>, onSelect: () => {
                    if (target?.isDirectory) onOpen(target.path);
                    else if (target) (onOpenExternally ?? onOpenFile)?.(target.path);
                },
            });
        }

        if (target?.isDirectory) {
            if (onOpen) {
                items.push({
                    id: "open_in_new_tab",
                    label: t("open_in_new_tab"), icon: <PlusIcon size={14}/>,
                    onSelect: () => onOpen(target.path, true),
                });
            }
            if (writable && onPaste) {
                items.push({
                    id: "paste_into_folder",
                    label: t("paste_into_folder"), icon: <PasteIcon size={14}/>, disabled: !canPaste,
                    onSelect: () => onPaste(target.path),
                });
            }
            if (!archiveView)
                items.push({
                    id: "open_in_terminal",
                    label: t("open_in_terminal"), icon: <TerminalIcon size={14}/>,
                    onSelect: () => void openTerminal(target.path),
                });
        }

        if (!archiveView && single && target && !target.isDirectory && onOpenAsArchive) {
            items.push({
                id: "open_as_archive",
                label: t("open_as_archive"),
                icon: <ArchiveIcon size={14}/>,
                onSelect: () => onOpenAsArchive(target.path),
            });
        }

        // A folder inside a working tree offers the repository actions even when nothing in it has a
        // status yet, which is how a user finds them before changing anything.
        if (!archiveView && onGitChanged && gitRepository) {
            items.push({
                id: "git",
                label: t("git"), icon: <GitBranchIcon size={14}/>,
                separatorBefore: true,
                children: gitItems(menu.paths),
                onSelect: () => undefined,
            });
        }

        if (!archiveView && extractPaths.length > 0 && onExtractArchive) {
            items.push({
                id: "extract_archive",
                label: t("extract_archive"),
                icon: <ArchiveIcon size={14}/>,
                separatorBefore: true,
                children: [
                    // The quick ones come first: the same place the plain entry uses, with one thing
                    // more done to the archive, so the usual choices need no dialog.
                    {
                        label: t("extract_here"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onExtractArchive(extractPaths, {base: "here"}),
                    },
                    ...(supportsInPlace ? [{
                        label: t("extract_here_and_free_the_archive_s_space"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onExtractArchive(extractPaths,
                            {base: "here", deleteAfter: true, inPlace: true}),
                    }] : []),
                    {
                        label: t("extract_here_and_unpack_the_inner_archives"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onExtractArchive(extractPaths, {base: "here", nested: true}),
                    },
                    ...(supportsInPlace ? [{
                        label: t("extract_here_free_the_space_and_unpack_the_inner_archives"),
                        icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onExtractArchive(extractPaths,
                            {base: "here", deleteAfter: true, inPlace: true, nested: true}),
                    }] : []),
                    {
                        label: t("extract_to_a_folder_named_after_the_archive"), icon: <ArchiveIcon size={14}/>,
                        separatorBefore: true,
                        onSelect: () => onExtractArchive(extractPaths, {base: "named"}),
                    },
                    {
                        label: t("auto_extract_to_the_current_folder"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onExtractArchive(extractPaths, {base: "auto"}),
                    },
                    {
                        label: t("extract_here_and_delete"), icon: <ArchiveIcon size={14}/>,
                        separatorBefore: true,
                        onSelect: () => onExtractArchive(extractPaths, {base: "here", deleteAfter: true}),
                    },
                    {
                        label: t("extract_to_a_folder_and_delete_archive"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onExtractArchive(extractPaths, {base: "named", deleteAfter: true}),
                    },
                    {
                        label: t("auto_extract_and_delete_archive"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onExtractArchive(extractPaths, {base: "auto", deleteAfter: true}),
                    },
                    {
                        label: t("extract_to"), icon: <FolderIcon size={14}/>, separatorBefore: true,
                        onSelect: () => onExtractArchive(extractPaths, {base: "choose"}),
                    },
                ],
                onSelect: () => undefined,
            });
        }

        if (archiveView && menu.paths.length > 0 && onExtractArchiveEntries) {
            items.push({
                id: "extract_archive",
                label: t("extract"),
                icon: <ArchiveIcon size={14}/>,
                separatorBefore: true,
                children: [
                    {
                        label: t("extract_here"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onExtractArchiveEntries(menu.paths, "here"),
                    },
                    {
                        label: t("extract_to"), icon: <FolderIcon size={14}/>,
                        onSelect: () => onExtractArchiveEntries(menu.paths, "choose"),
                    },
                ],
                onSelect: () => undefined,
            });
        }

        if (windows && !archiveView && single && target && onAddToStartMenu) {
            items.push({
                id: "add_to_start_menu",
                label: t("add_to_start_menu"),
                icon: <StarIcon size={14}/>,
                separatorBefore: true,
                children: [
                    {
                        label: t("add_to_user_start_menu"), icon: <StarIcon size={14}/>,
                        onSelect: () => onAddToStartMenu(target.path, "user", false),
                    },
                    {
                        label: t("pin_to_user_start_menu"), icon: <PinIcon size={14}/>,
                        onSelect: () => onAddToStartMenu(target.path, "user", true),
                    },
                    {
                        label: t("add_to_global_start_menu"), icon: <GlobeIcon size={14}/>, separatorBefore: true,
                        onSelect: () => onAddToStartMenu(target.path, "machine", false),
                    },
                    {
                        label: t("pin_to_global_start_menu"), icon: <PinIcon size={14}/>,
                        onSelect: () => onAddToStartMenu(target.path, "machine", true),
                    },
                ],
                onSelect: () => undefined,
            });
        }
        if (!archiveView && windows && single && target && !target.isDirectory) {
            const children: ContextMenuItem[] = [];

            if (openWithApps.loading) {
                children.push({label: t("loading_apps"), loading: true, disabled: true, onSelect: () => undefined});
            } else {
                for (const app of openWithApps.recommended) {
                    children.push({
                        label: app.name,
                        group: t("suggested_apps"),
                        icon: app.icon ? <img alt="" height={14} src={app.icon} width={14}/> :
                            <ExecutableIcon size={14}/>,
                        onSelect: () => void openWithProgram(target.path, app.path).then((opened) => {
                            if (!opened) void openWith(target.path);
                        }),
                    });
                }

                for (const app of openWithApps.other) {
                    children.push({
                        label: app.name,
                        group: t("other_apps"),
                        icon: app.icon ? <img alt="" height={14} src={app.icon} width={14}/> :
                            <ExecutableIcon size={14}/>,
                        onSelect: () => void openWithProgram(target.path, app.path).then((opened) => {
                            if (!opened) void openWith(target.path);
                        }),
                    });
                }
            }

            children.push({
                label: t("choose_another_app"),
                icon: <ExecutableIcon size={14}/>,
                separatorBefore: true,
                onSelect: () => void openWith(target.path),
            });

            items.push({
                id: "open_with_2",
                label: t("open_with_2"),
                icon: <ExecutableIcon size={14}/>,
                children,
                onSelect: () => void openWith(target.path),
            });
        }

        if (!archiveView && windows && menu.paths.length > 0) {
            items.push({
                id: "share",
                label: t("share"), icon: <ShareIcon size={14}/>, separatorBefore: true,
                onSelect: () => void sharePaths(menu.paths).then((result) => {
                    if (!result.ok) void showMessage(result.error ?? t("could_not_open_the_share_sheet"));
                }),
            });
        }

        if (!archiveView) {
            items.push({
                id: "compress",
                label: t("compress"), icon: <ArchiveIcon size={14}/>, separatorBefore: true,
                children: [
                    {
                        label: t("compress_to_zip"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => void compressZip(menu.paths),
                    },
                    {
                        label: t("compress_to"), icon: <ArchiveIcon size={14}/>,
                        onSelect: () => onCompressTo?.(menu.paths, selectedArchiveName()),
                    },
                ],
                onSelect: () => undefined,
            });
        }

        if (!archiveView && (menu?.paths.length ?? 0) > 0) {
            const links: ContextMenuItem[] = [
                {
                    label: t("select_link_source"), icon: <ShareIcon size={14}/>,
                    onSelect: () => void chooseLinkSource(),
                },
                ...(linkSource
                    ? [{
                        label: t("cancel_selected_link"), icon: <CrossIcon size={14}/>,
                        onSelect: () => setLinkSource(null),
                    }]
                    : []),
                ...(single && target
                    ? target.isDirectory
                        ? [
                            {
                                label: t("symbolic_link"), icon: <FolderIcon size={14}/>, separatorBefore: true,
                                onSelect: () => void makeLink("symbolic-folder"),
                            },
                            ...(windows
                                ? [{
                                    label: t("directory_junction"), icon: <FolderIcon size={14}/>,
                                    onSelect: () => void makeLink("junction"),
                                }]
                                : []),
                            {
                                label: t("smart_copy"), icon: <CopyIcon size={14}/>, separatorBefore: true,
                                onSelect: () => void makeLink("smart-copy"),
                            },
                            {
                                label: t("smart_mirror"), icon: <CopyIcon size={14}/>,
                                onSelect: () => void makeLink("smart-mirror"),
                            },
                            {
                                label: t("multi_version_smart_copy"), icon: <CopyIcon size={14}/>,
                                onSelect: () => void makeLink("multi-version-smart-copy"),
                            },
                            {
                                label: t("hardlink_copy"), icon: <CopyIcon size={14}/>, separatorBefore: true,
                                onSelect: () => void makeLink("hard-copy"),
                            },
                            {
                                label: t("symbolic_link_copy"), icon: <CopyIcon size={14}/>,
                                onSelect: () => void makeLink("symbolic-copy"),
                            },
                        ]
                        : [
                            {
                                label: t("symbolic_link"), icon: <FileIcon size={14}/>, separatorBefore: true,
                                onSelect: () => void makeLink("symbolic-file"),
                            },
                            {
                                label: t("hard_link"), icon: <FileIcon size={14}/>,
                                onSelect: () => void makeLink("hard"),
                            },
                        ]
                    : []),
            ];

            items.push({
                id: "create_link",
                label: t("create_link"), icon: <ShareIcon size={14}/>,
                children: links,
                onSelect: () => undefined,
            });
        }

        // The plain Explorer action: one .lnk per selected entry, in the folder that holds it. It
        // sits outside "Create link" because a shortcut is a file of its own, not a link to one.
        if (!archiveView && windows && menu.paths.length > 0) {
            items.push({
                id: "create_shortcut",
                label: t("create_shortcut"), icon: <ShareIcon size={14}/>,
                onSelect: () => void makeShortcuts(menu.paths),
            });
        }

        if (!archiveView && windows && target?.isDirectory && caseState !== null) {
            items.push({
                id: "case_sensitive_names",
                label: t("case_sensitive_names"), icon: <CaseSensitiveIcon size={14}/>,
                checked: caseState,
                onSelect: () => void toggleCaseSensitivity(),
            });
        }

        items.push({
            id: "copy_as_path",
            label: t("copy_as_path"), icon: <CopyIcon size={14}/>,
            onSelect: () => void copyAsPath(menu.paths),
        });

        if (copyImageTarget) {
            items.push({
                id: "copy_image",
                label: t("copy_image"),
                icon: <ImageIcon size={14}/>,
                onSelect: () => copyPicture(copyImageTarget),
            });
        }

        if (onAddToTray) {
            items.push({
                id: "add_to_file_tray",
                label: t("add_to_file_tray"), icon: <PackageIcon size={14}/>,
                onSelect: () => onAddToTray(menu.paths),
            });
        }

        if (!archiveView && (allFavorites ? onRemoveFavorite : onAddFavorite)) {
            items.push({
                id: "add_to_favorites",
                label: allFavorites ? t("remove_from_favorites") : t("add_to_favorites"),
                icon: allFavorites ? <HeartMinusIcon size={14}/> : <HeartIcon size={14}/>,
                onSelect: () => allFavorites
                    ? onRemoveFavorite?.(favoriteTargets)
                    : onAddFavorite?.(favoriteTargets),
            });
        }

        if (extraItems?.length)
            items.push(...extraItems);

        if (!archiveView)
            items.push({
                id: "show_in_explorer",
                label: t(windows ? "show_in_explorer" : "show_in_file_manager"), icon: <FolderIcon size={14}/>, separatorBefore: true,
                onSelect: () => void showInExplorer(favoriteTargets[0]),
            });

        if (onCopy) {
            if (writable)
                quick.push({
                    label: t("cut"), icon: <CutIcon size={16}/>, shortcut: prettyShortcuts(shortcuts.cut),
                    onSelect: () => onCopy(menu.paths, true),
                });

            quick.push({
                label: t("copy"), icon: <CopyIcon size={16}/>, shortcut: prettyShortcuts(shortcuts.copy),
                onSelect: () => onCopy(menu.paths, false),
            });
        }

        if (writable && single && target && onRename) {
            quick.push({
                label: t("rename"), icon: <PencilIcon size={16}/>, shortcut: prettyShortcuts(shortcuts.rename),
                onSelect: () => onRename(target.path),
            });
        }

        if (writable && onDelete) {
            quick.push({
                label: t("delete"), icon: <TrashIcon size={16}/>, danger: true,
                shortcut: prettyShortcuts(shortcuts.delete),
                onSelect: () => onDelete(menu.paths),
            });
        }

        if (!archiveView)
            quick.push({
                label: t("properties"), icon: <GearIcon size={16}/>,
                shortcut: prettyShortcuts(shortcuts.properties),
                onSelect: () => void showProperties(menu.paths),
            });
    }

    if (windows && shell.loading) {
        items.push({
            id: "more_actions",
            label: t("more_actions"),
            icon: <ExecutableIcon size={14}/>,
            loading: true,
            disabled: true,
            separatorBefore: true,
            onSelect: () => undefined,
        });
    } else if (windows && shell.verbs.length > 0) {
        type ShellNode = { items: ShellVerb[]; children: Map<string, ShellNode> };
        const root: ShellNode = {items: [], children: new Map()};

        for (const verb of shell.verbs) {
            let node = root;

            for (const label of verb.groupPath ?? []) {
                let child = node.children.get(label);

                if (!child) {
                    child = {items: [], children: new Map()};
                    node.children.set(label, child);
                }

                node = child;
            }

            node.items.push(verb);
        }

        /** The icon the shell gave the submenu itself, taken from any entry inside it. */
        const groupIcon = (node: ShellNode): string | null => {
            for (const verb of node.items)
                if (verb.groupIcon) return verb.groupIcon;

            for (const child of node.children.values()) {
                const icon = groupIcon(child);
                if (icon) return icon;
            }

            return null;
        };

        const toItems = (node: ShellNode): ContextMenuItem[] => [
            ...node.items.map((verb) => ({
                label: verb.label,
                icon: <MenuIcon source={verb.icon}/>,
                disabled: !verb.enabled,
                checked: verb.checked,
                onSelect: () => void invokeShellVerb(shellPaths, verb.verb, verb.offset),
            })),
            ...[...node.children.entries()].map(([label, child]) => ({
                label,
                icon: <MenuIcon source={groupIcon(child)}/>,
                children: toItems(child),
                onSelect: () => undefined,
            })),
        ];

        // A huge selection of one kind is read from its first paths; the label says how many of it
        // the menu describes, so a missing entry is not a mystery.
        const readFrom = shell.total > shell.covered ? ` (${shell.covered}/${shell.total})` : "";

        items.push({
            id: "more_actions",
            label: `${t("more_actions")}${readFrom}`,
            icon: <ExecutableIcon size={14}/>,
            separatorBefore: true,
            children: toItems(root),
            onSelect: () => undefined,
        });
    }

    return <ContextMenu items={menuRows()} onClose={onClose} quick={quick} x={menu.x} y={menu.y}/>;
}

function MenuIcon({source}: { source: string | null }) {
    if (!source) return null;
    if (source.startsWith("data:")) return <img alt="" height={14} src={source} width={14}/>;

    switch (source.startsWith("icon:") ? source.slice(5) : source) {
        case "open":
            return <ArrowRightIcon size={14}/>;
        case "document":
            return <DocumentIcon size={14}/>;
        case "cut":
            return <CutIcon size={14}/>;
        case "copy":
            return <CopyIcon size={14}/>;
        case "paste":
            return <PasteIcon size={14}/>;
        case "trash":
            return <TrashIcon size={14}/>;
        case "pencil":
            return <PencilIcon size={14}/>;
        case "gear":
            return <GearIcon size={14}/>;
        case "star":
            return <StarIcon size={14}/>;
        case "pin":
            return <PinIcon size={14}/>;
        case "executable":
            return <ExecutableIcon size={14}/>;
        case "share":
            return <ShareIcon size={14}/>;
        case "arrow":
            return <ArrowRightIcon size={14}/>;
        default:
            return <AppIcon size={14}/>;
    }
}

/** Inserts " (n)" before the extension, keeping the original name and suffix intact. */
function numberedName(name: string, index: number): string {
    const dot = name.lastIndexOf(".");
    return dot > 0 ? `${name.slice(0, dot)} (${index})${name.slice(dot)}` : `${name} (${index})`;
}
