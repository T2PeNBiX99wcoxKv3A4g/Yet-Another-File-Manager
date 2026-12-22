import {useEffect, useMemo, useRef, useState} from "react";
import styled from "styled-components";
import {PathIcon} from "./PathIcon";
import {CheckIcon, CrossIcon, PackageIcon} from "./Icons";
import {elevatedPanel} from "../ui/panel";
import {MetaTag} from "../ui/atoms";
import {popInStyle} from "../ui/motion";
import {parentPath, pathSeparator} from "../utils/format";
import {Native, useTranslation, useWindowDrag} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** One entry the tray holds; it can come from an in-app copy, a cut, or the system clipboard. */
export interface TrayItem {
    path: string;
    name: string;
    isDirectory: boolean;
}

interface FileTrayProps {
    /** Entries the user dragged into the tray; these are only handled inside the app. */
    items: TrayItem[];
    /** A mirror of the system clipboard; replaced whenever its contents change. */
    clipboardItems: TrayItem[];
    /** True when the clipboard entries were cut rather than copied. */
    clipboardMove: boolean;
    currentDirectory: string;
    onAdd: (paths: string[]) => void;
    onRemove: (paths: string[]) => void;
    onClear: () => void;
    onClose: () => void;
    /** Writes the selected tray entries to the system clipboard. */
    onCopyToClipboard: (paths: string[]) => void;
    onTransfer: (paths: string[], target: string, move: boolean) => void;
    /** Called when a path drag reaches the tray, so an auto-shown tray stays open for the drop. */
    onDragActive?: () => void;
}

const DragType = "application/x-yafm-paths";

/** Fired in the window that began a native drag once the operating system reports it finished. */
export const PathDragEndEvent = "yafm.path-drag-end";

/** The drag types the app can turn into paths: its own rows, files dragged in from elsewhere, and plain text paths. */
const PathDragTypes = [DragType, "text/uri-list", "text/plain", "files"];

/** Whether a drag carries paths the tray or a folder can accept. */
export function isPathDrag(transfer: DataTransfer | null): boolean {
    if (!transfer) return false;
    if ((transfer.files?.length ?? 0) > 0) return true;

    return transfer.types?.some((type) => PathDragTypes.includes(type.toLowerCase())) ?? false;
}

function htmlDragPaths(html: string): string[] {
    if (!html)
        return [];

    const paths: string[] = [];

    for (const match of html.matchAll(/href\s*=\s*(["'])(.*?)\1/gi)) {
        const path = uriToPath(decodeHtmlEntities(match[2]));
        if (path !== null && !paths.includes(path))
            paths.push(path);
    }

    return paths;
}

function decodeHtmlEntities(value: string): string {
    return value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity, code: string) => {
        const lower = code.toLowerCase();
        if (lower === "amp") return "&";
        if (lower === "lt") return "<";
        if (lower === "gt") return ">";
        if (lower === "quot") return "\"";
        if (lower === "apos") return "'";
        if (lower.startsWith("#x")) return String.fromCodePoint(Number.parseInt(lower.slice(2), 16));
        if (lower.startsWith("#")) return String.fromCodePoint(Number.parseInt(lower.slice(1), 10));
        return entity;
    });
}

/** Reads the paths another part of the app put on a drag, or the plain-text fallback. */
export function readDraggedPaths(event: { dataTransfer: DataTransfer | null }): { paths: string[]; move: boolean } {
    const transfer = event.dataTransfer;
    if (!transfer)
        return {paths: [], move: true};

    const custom = transfer.getData(DragType);

    if (custom) {
        try {
            const parsed = JSON.parse(custom) as { paths?: unknown; move?: unknown };
            if (Array.isArray(parsed.paths)) {
                return {
                    paths: parsed.paths.filter((path): path is string => typeof path === "string"),
                    move: parsed.move !== false,
                };
            }
        } catch {
            // A malformed drag is ignored; the drop just does nothing.
        }
    }

    // Dropping from another file manager: the URIs are absolute, unlike a plain-text drop.
    const uris = transfer.getData("text/uri-list");
    if (uris) {
        const paths = uris.split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line.length > 0 && !line.startsWith("#"))
            .map(uriToPath)
            .filter((path): path is string => path !== null);

        if (paths.length > 0)
            return {paths, move: true};
    }

    // WebKitGTK keeps only a link representation of a URI-list drag between its windows: the
    // list itself comes back empty and the file URIs sit in anchor hrefs of text/html.
    const links = htmlDragPaths(transfer.getData("text/html"));
    if (links.length > 0)
        return {paths: links, move: true};

    // Desktop files exposed as FileList items (some WebKit builds carry the real path there).
    const files = [...(transfer.files ?? [])];
    const filePaths = files
        .map((file) => (file as File & {path?: unknown}).path)
        .filter((path): path is string => typeof path === "string" && path.length > 0);

    if (filePaths.length > 0)
        return {paths: filePaths, move: true};

    const lines = transfer.getData("text/plain")
        .split(/\r?\n/)
        .map((path) => path.trim());

    return {
        paths: lines.filter((path) => /^[a-zA-Z]:[\\/]|^\\\\|^\//.test(path)),
        move: !lines.includes("#yafm:copy"),
    };
}

/** Windows paths arrive as "/C:/…" from the URI parser; Linux paths already start with "/". */
const UsesWindowsPaths = typeof navigator !== "undefined" && /windows/i.test(navigator.userAgent);

/** The local path behind a <c>file://</c> URI, or the path itself when it is already one. */
export function uriToPath(uri: string): string | null {
    if (!uri.toLowerCase().startsWith("file://")) {
        return /^[a-zA-Z]:[\\/]|^\\\\|^\//.test(uri) ? uri : null;
    }

    try {
        const url = new URL(uri);
        const path = decodeURIComponent(url.pathname);

        // Windows keeps the drive letter, but the URI path starts with a slash ("/C:/…").
        return UsesWindowsPaths ? path.replace(/^\/(?=[a-zA-Z]:)/, "") : path;
    } catch {
        return null;
    }
}

/**
 * A path as the URI a drag advertises: "C:\a b.txt" becomes "file:///C:/a%20b.txt" and
 * "/home/a b.txt" becomes "file:///home/a%20b.txt". A POSIX path already starts with "/", so the
 * four-slash prefix would have named an empty host.
 */
export function fileUri(path: string): string {
    const windows = pathSeparator(path) === "\\";
    const normalized = windows ? path.replace(/\\/g, "/") : path;
    const encoded = normalized.split("/")
        .map((part, index) => index === 0 && /^[a-zA-Z]:$/.test(part) ? part : encodeURIComponent(part))
        .join("/");

    if (/^[a-zA-Z]:/.test(normalized)) return `file:///${encoded}`;
    if (windows && normalized.startsWith("//")) return `file:${encoded}`;

    return `file:///${encoded.replace(/^\/+/, "")}`;
}

/** Puts the paths on a drag so the tray, the list and any future target can read them. */
export function writeDraggedPaths(event: { dataTransfer: DataTransfer }, paths: string[], move = true) {
    event.dataTransfer.setData(DragType, JSON.stringify({paths, move}));
    event.dataTransfer.setData("text/plain", paths.join("\r\n"));
    // The target decides whether it copies or moves; a single effect here would make the tray's
    // copy drop incompatible with a row dragged for a move and the browser would refuse it.
    event.dataTransfer.effectAllowed = "copyMove";

    // Desktop applications read a drag as a list of URIs; a browser only turns them into files when
    // the platform hands it real ones, but the list is what everything else expects to find.
    // Keep it last: WebKitGTK turns a drag carrying a URI list into a link drag on its other
    // windows and can drop the custom and plain-text payloads, which is why the reader below
    // also recovers file links from its HTML view of the drag.
    event.dataTransfer.setData("text/uri-list", paths.map(fileUri).join("\r\n"));
}

/**
 * Starts a path drag. Windows uses the native shell drag so files reach Explorer and other
 * desktop applications (HTML5 drag data cannot carry CF_HDROP); elsewhere the browser's own drag
 * already advertises the URI list those desktops expect.
 */
export function startPathDrag(
    event: {
        dataTransfer: DataTransfer;
        preventDefault: () => void;
        clientX?: number;
        clientY?: number;
    },
    paths: string[],
    move = true,
    source?: Element | null,
) {
    if (!UsesWindowsPaths) {
        writeDraggedPaths(event, paths, move);
        return;
    }

    // Still mark the event as a path drag so window-level observers (the tray auto-show guard)
    // treat it like the in-page drag it replaces.
    event.dataTransfer.setData(DragType, JSON.stringify({paths, move}));
    event.preventDefault();

    const rect = source?.getBoundingClientRect();
    const scale = Math.max(1, window.devicePixelRatio || 1);
    const dragImage = rect && rect.width > 0 && rect.height > 0
        ? {
            width: Math.max(1, Math.round(rect.width * scale)),
            height: Math.max(1, Math.round(rect.height * scale)),
            offsetX: Math.max(0, Math.round(((event.clientX ?? rect.left) - rect.left) * scale)),
            offsetY: Math.max(0, Math.round(((event.clientY ?? rect.top) - rect.top) * scale)),
        }
        : undefined;

    void Native.request("fs.drag.start", {paths: [...paths], move, dragImage}, 10 * 60_000)
        .catch(() => undefined)
        .finally(() => window.dispatchEvent(new Event(PathDragEndEvent)));
}

/**
 * A floating shelf of files and folders. It mirrors the clipboard, accepts drops from the list and
 * lets the user drag the items onto a folder to move them — the reason it exists is moving entries
 * that live in different folders into one target.
 */
export function FileTray({
                             items,
                             clipboardItems,
                             clipboardMove,
                             currentDirectory,
                             onAdd,
                             onRemove,
                             onClear,
                             onClose,
                             onCopyToClipboard,
                             onTransfer,
                             onDragActive,
                         }: FileTrayProps) {
    const t = useTranslation();
    const drag = useWindowDrag();
    const [selected, setSelected] = useState<Set<string>>(() => new Set());
    const dragActiveSent = useRef(false);
    const selectedItems = useMemo(
        () => items.filter((item) => selected.has(item.path)),
        [items, selected]
    );
    const selectedClipboard = useMemo(
        () => clipboardItems.filter((item) => selected.has(item.path)),
        [clipboardItems, selected]
    );
    const panelRef = useRef<HTMLDivElement | null>(null);

    // The tray window is one drop surface. Preventing the browser default on every drag keeps
    // WebKitGTK from navigating the tray page to a dropped file or text; the paths are parsed
    // here and forwarded to the main window, which owns the tray's state.
    useEffect(() => {
        const over = (event: globalThis.DragEvent) => {
            const transfer = event.dataTransfer;
            if (!transfer)
                return;

            event.preventDefault();
            transfer.dropEffect = isPathDrag(transfer) ? "copy" : "none";

            if (!dragActiveSent.current) {
                dragActiveSent.current = true;
                onDragActive?.();
            }
        };
        const resetDrag = () => {
            dragActiveSent.current = false;
        };
        const drop = (event: globalThis.DragEvent) => {
            resetDrag();
            const transfer = event.dataTransfer;
            if (!transfer)
                return;

            event.preventDefault();
            const {paths} = readDraggedPaths(event);
            if (paths.length > 0)
                onAdd(paths);
        };

        window.addEventListener("dragenter", over, true);
        window.addEventListener("dragover", over, true);
        window.addEventListener("drop", drop, true);
        window.addEventListener("dragend", resetDrag, true);
        return () => {
            window.removeEventListener("dragenter", over, true);
            window.removeEventListener("dragover", over, true);
            window.removeEventListener("drop", drop, true);
            window.removeEventListener("dragend", resetDrag, true);
        };
    }, [onAdd, onDragActive]);

    // Drop selected paths that the tray or the clipboard no longer lists.
    useEffect(() => {
        setSelected((current) => {
            const known = new Set([...items, ...clipboardItems].map((item) => item.path));
            const next = new Set([...current].filter((path) => known.has(path)));
            return next.size === current.size ? current : next;
        });
    }, [items, clipboardItems]);

    const allPaths = new Set([...items, ...clipboardItems].map((item) => item.path));
    const allSelected = allPaths.size > 0 && [...allPaths].every((path) => selected.has(path));
    const total = allPaths.size;

    const toggle = (path: string) => {
        setSelected((current) => {
            const next = new Set(current);
            if (!next.delete(path)) next.add(path);
            return next;
        });
    };

    const toggleAll = () => {
        setSelected(allSelected ? new Set() : allPaths);
    };

    const removeSelected = () => {
        const paths = selectedItems.map((item) => item.path);
        if (paths.length === 0) return;

        onRemove(paths);
        setSelected((current) => {
            const next = new Set(current);
            paths.forEach((path) => next.delete(path));
            return next;
        });
    };

    const copySelectedToClipboard = () => {
        const paths = selectedItems.map((item) => item.path);
        if (paths.length === 0) return;

        onCopyToClipboard(paths);
    };

    const moveHere = () => {
        // A path can be in the tray and in the clipboard section at once; move it once, and let the
        // tray copy win for the direction.
        const directions = new Map<string, boolean>();

        for (const item of selectedItems)
            directions.set(item.path, true);

        for (const item of selectedClipboard)
            if (!directions.has(item.path))
                directions.set(item.path, clipboardMove);

        const moving = [...directions].filter(([, move]) => move).map(([path]) => path);
        const copying = [...directions].filter(([, move]) => !move).map(([path]) => path);

        if (moving.length > 0)
            onTransfer(moving, currentDirectory, true);

        if (copying.length > 0)
            onTransfer(copying, currentDirectory, false);

        setSelected(new Set());
    };

    const row = (item: TrayItem, move: boolean) => {
        const checked = selected.has(item.path);

        return (
            <Item
                $checked={checked}
                draggable
                key={`${move ? "tray" : "clipboard"}:${item.path}`}
                onClick={() => toggle(item.path)}
                onDragStart={(event) => {
                    const paths = checked && selected.size > 0
                        ? [...new Set([...selectedItems, ...selectedClipboard].map((entry) => entry.path))]
                        : [item.path];

                    startPathDrag(event, paths, move, event.currentTarget);
                }}
                title={item.path}
            >
                <Check
                    $checked={checked}
                    onClick={(event) => {
                        event.stopPropagation();
                        toggle(item.path);
                    }}
                    type="button"
                >
                    {checked && <CheckIcon size={8}/>}
                </Check>
                <PathIcon isDirectory={item.isDirectory} name={item.name} path={item.path} size={16}/>
                <Names>
                    <Name>{item.name}</Name>
                    <Parent>{parentPath(item.path)}</Parent>
                </Names>
            </Item>
        );
    };

    return (
        <Panel data-tray="true" ref={panelRef}>
            <Head onMouseDown={drag.onMouseDown}>
                <Title>
                    <PackageIcon size={12}/>
                    {t("tray")}
                    <MetaTag filled padding="0 5px" tone="count">{total}</MetaTag>
                </Title>
                <HeadActions onMouseDown={(event) => event.stopPropagation()} onPointerDown={(event) => event.stopPropagation()}>
                    <SmallButton onClick={toggleAll} title={allSelected ? t("select_none") : t("select_all")}
                                 type="button">
                        {allSelected ? t("none") : t("all")}
                    </SmallButton>
                    <SmallButton onClick={onClear} title={t("remove_everything_from_the_tray")} type="button">
                        {t("clear")}
                    </SmallButton>
                    <IconButton onClick={onClose} title={t("hide_the_tray")} type="button">
                        <CrossIcon size={10}/>
                    </IconButton>
                </HeadActions>
            </Head>

            <List>
                <SectionHead>
                    {t("in_this_app")}
                    <MetaTag filled padding="0 5px" tone="count">{items.length}</MetaTag>
                </SectionHead>

                {items.length === 0 && <DropHint>{t("drag_files_or_folders_here")}</DropHint>}
                {items.map((item) => row(item, true))}

                {clipboardItems.length > 0 && (
                    <>
                        <SectionHead $clipboard>
                            {t("clipboard")}
                            <MetaTag filled padding="0 5px" tone="count">{clipboardItems.length}</MetaTag>
                            {clipboardMove && <CutTag>{t("cut")}</CutTag>}
                        </SectionHead>
                        {clipboardItems.map((item) => row(item, clipboardMove))}
                    </>
                )}
            </List>

            <Foot>
                <FootButton
                    $plain
                    disabled={selectedItems.length === 0}
                    onClick={copySelectedToClipboard}
                    title={t("write_the_selected_tray_entries_to_the_system_clipboard")}
                    type="button"
                >
                    {t("to_clipboard")}
                </FootButton>
                <FootButton
                    disabled={selected.size === 0 || !currentDirectory}
                    onClick={moveHere}
                    type="button"
                >
                    {t("move_here")}
                </FootButton>
                <FootButton
                    $danger
                    disabled={selectedItems.length === 0}
                    onClick={removeSelected}
                    type="button"
                >
                    {t("remove")}
                </FootButton>
            </Foot>
        </Panel>
    );
}

const Panel = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 300px;
    max-height: 380px;
    ${elevatedPanel}
    ${popInStyle}
    overflow: hidden;
    user-select: none;
    -webkit-user-select: none;
`;

const Head = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 10px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.05);
    cursor: grab;

    &:active {
        cursor: grabbing;
    }
`;

const Title = styled.span`
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--text-secondary);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
        content: "";
        width: 2px;
        height: 10px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

const HeadActions = styled.span`
    display: flex;
    align-items: center;
    gap: 3px;
`;

const SmallButton = styled.button`
    padding: 3px 7px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 9px;
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`;

const IconButton = styled.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`;

const List = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 46px;
    overflow-y: auto;
    padding: 4px;
`;

const DropHint = styled.p`
    margin: 0;
    padding: 14px 12px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`;

const SectionHead = styled.div<{ $clipboard?: boolean }>`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: ${({$clipboard}) => $clipboard ? "8px 6px 3px" : "3px 6px"};
    margin-top: ${({$clipboard}) => $clipboard ? "4px" : "0"};
    border-top: ${({$clipboard}) => $clipboard ? "1px solid var(--border-color)" : "0"};
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
`;

const CutTag = styled.span`
    padding: 0 5px;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.16);
    color: #fcd34d;
    font-family: var(--font-sans);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
`;

const Item = styled.div<{ $checked: boolean }>`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    padding: 5px 6px;
    border: 1px solid ${({$checked}) => $checked ? "rgba(var(--accent-rgb), 0.4)" : "transparent"};
    border-radius: var(--radius-sm);
    background: ${({$checked}) => $checked ? "rgba(var(--accent-rgb), 0.1)" : "transparent"};
    cursor: grab;
    transition: background 120ms ease, border-color 120ms ease, transform 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.07);
        transform: translateX(1px);
    }

    &:active {
        cursor: grabbing;
    }
`;

const Check = styled.button<{ $checked: boolean }>`
    display: grid;
    place-items: center;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$checked}) => $checked ? "var(--border-color-focus)" : "var(--border-color-hover)"};
    border-radius: 4px;
    background: ${({$checked}) => $checked ? "var(--accent-primary)" : "transparent"};
    color: #fff;
    cursor: pointer;
    transition: border-color 120ms ease, background 120ms ease;
`;

const Names = styled.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
`;

const Name = styled.span`
    overflow: hidden;
    color: var(--text-primary);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Parent = styled.span`
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 8px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Foot = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 7px 9px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.35);
`;

const FootButton = styled.button<{ $danger?: boolean; $plain?: boolean }>`
    flex: 1 1 30%;
    min-width: 78px;
    padding: 5px 6px;
    border: 1px solid ${({$danger, $plain}) => $danger
            ? "rgba(248, 113, 113, 0.35)"
            : $plain ? "var(--border-color)" : "transparent"};
    border-radius: var(--radius-sm);
    background: ${({$danger, $plain}) => $danger || $plain ? "transparent" : "var(--accent-gradient)"};
    color: ${({$danger, $plain}) => $danger ? "#fca5a5" : $plain ? "var(--text-secondary)" : "#fff"};
    font: inherit;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease, filter 130ms ease;

    &:hover:not(:disabled) {
        border-color: ${({$danger, $plain}) => $danger
                ? "rgba(248, 113, 113, 0.6)"
                : $plain ? "var(--border-color-hover)" : "transparent"};
        background: ${({$danger, $plain}) => $danger
                ? "rgba(248, 113, 113, 0.14)"
                : $plain ? "rgba(var(--accent-rgb), 0.10)" : "var(--accent-gradient)"};
        color: ${({$danger, $plain}) => $danger ? "#fecaca" : $plain ? "var(--text-primary)" : "#fff"};
        filter: ${({$danger, $plain}) => $danger || $plain ? "none" : "brightness(1.08)"};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;
