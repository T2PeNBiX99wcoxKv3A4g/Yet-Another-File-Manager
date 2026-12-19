import {type ReactNode, useEffect, useLayoutEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled from "styled-components";
import {listNames, type Place} from "../api/files";
import {isShareLocation, parseShareLocation, shareLocation} from "../api/share";
import {isSshLocation, parseSshLocation, sshLocation} from "../sshLocation";
import {showProperties} from "../api/operations";
import {useQuickAccess} from "../quick";
import {useShareNames} from "../shareNames";
import {useSshNames} from "../sshNames";
import {
    ArrowRightIcon,
    CheckIcon,
    ChevronRightIcon,
    CopyIcon,
    CrossIcon,
    GearIcon,
    PlusIcon,
    ServerIcon,
    TerminalIcon
} from "./Icons";
import {PathIcon} from "./PathIcon";
import {PlaceIcon} from "./PlaceIcon";
import {ContextMenu} from "./ContextMenu";
import {elevatedPanel} from "../ui/panel";
import {EditorButton, InlineEditor} from "../ui/inputs";
import {pathSeparator, samePath} from "../utils/format";
import {copyText} from "../utils/clipboard";
import {isViewLocation} from "../views";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

interface PathBarProps {
    path: string;
    /** Shown instead of the path when the tab is on a built-in page, e.g. "overview". */
    label?: string;
    /** The built-in page's icon, shown beside its label. */
    icon?: ReactNode;
    /** A bump opens the editor, which is how Ctrl+L replaces the location. */
    focusToken?: number;
    onNavigate: (path: string, newTab?: boolean) => void;
    /** Opens the host's full directory menu; without it a small local menu is used. */
    onContextMenu?: (path: string, x: number, y: number) => void;
}

export interface Crumb {
    label: string;
    path: string;
    /** Set when this crumb was folded from a Quick access entry, so its icon follows. */
    place?: Place;
    /** An explicit icon, used by the built-in pages. */
    icon?: ReactNode;
}

/**
 * Breadcrumbs that turn into a text box when clicked. The separators are the same on every
 * platform and the text box always uses forward slashes, which every supported OS accepts.
 * A folder that has a Quick access name shows that name and its icon instead of its real ones.
 */
export function PathBar({path, label, icon, focusToken, onNavigate, onContextMenu}: PathBarProps) {
    const t = useTranslation();
    const quick = useQuickAccess();
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState("");
    const [suggestions, setSuggestions] = useState<{ name: string; path: string }[]>([]);
    const [activeSuggestion, setActiveSuggestion] = useState(0);
    const [anchor, setAnchor] = useState<{ left: number; top: number; width: number } | null>(null);
    const [crumbMenu, setCrumbMenu] = useState<{ x: number; y: number; path: string } | null>(null);
    const shareNames = useShareNames();
    const sshNames = useSshNames();
    const input = useRef<HTMLInputElement | null>(null);
    const wrap = useRef<HTMLDivElement | null>(null);
    const lastFocus = useRef(0);

    // A shared folder shows the device and share names instead of the ids in its location.
    const parsedShare = parseShareLocation(path);
    const namedShare = parsedShare
        ? shareNames[`${parsedShare.deviceId}/${parsedShare.shareId}`] ?? null
        : null;
    // An SSH folder shows its saved connection name instead of the connection id.
    const parsedSsh = parseSshLocation(path);
    const namedSsh = parsedSsh
        ? sshNames.find((connection) => connection.id === parsedSsh.connectionId)?.name ?? null
        : null;

    useEffect(() => {
        if (!editing) setDraft(editablePath(path));
    }, [path, editing]);

    useEffect(() => {
        if (!focusToken || focusToken === lastFocus.current) return;

        lastFocus.current = focusToken;
        setDraft(editablePath(path));
        setEditing(true);
    }, [focusToken, path]);

    useEffect(() => {
        if (editing) input.current?.select();
    }, [editing]);

    // Anything that takes the focus away (a click on the file list, another tab) abandons the edit.
    useEffect(() => {
        if (!editing) return;

        const cancel = () => setEditing(false);
        window.addEventListener("pointerdown", cancel);
        window.addEventListener("blur", cancel);
        return () => {
            window.removeEventListener("pointerdown", cancel);
            window.removeEventListener("blur", cancel);
        };
    }, [editing]);

    const start = () => {
        setDraft(editablePath(path));
        setEditing(true);
    };

    const commit = (event?: { ctrlKey?: boolean; metaKey?: boolean }) => {
        const target = draft.trim();
        const newTab = Boolean(event?.ctrlKey || event?.metaKey);
        setEditing(false);
        if (target.length > 0 && (target !== path || newTab)) onNavigate(target, newTab);
    };

    // Explorer's address bar suggests the names beside what is being typed. The host reads the
    // folder's names alone, after a short pause, so holding a key down does not ask the disk for
    // every character; a request the next keystroke supersedes is aborted so its answer can never
    // paint over the newer one.
    useEffect(() => {
        if (!editing) {
            setSuggestions([]);
            return;
        }

        const query = completionQuery(draft);
        if (!query) {
            setSuggestions([]);
            return;
        }

        const request = new AbortController();
        const timer = window.setTimeout(() => {
            void listNames(query.parent, request.signal).then(
                (names) => {
                    if (request.signal.aborted) return;

                    const prefix = query.prefix.toLowerCase();
                    // The host answers with the folder names already sorted, which is the order the
                    // suggestions read in.
                    const matches = names
                        .filter((name) => name.toLowerCase().startsWith(prefix))
                        .slice(0, 40)
                        .map((name) => ({name, path: `${query.parent}${name}`}));

                    setSuggestions(matches);
                    setActiveSuggestion(0);
                },
                () => {
                    if (!request.signal.aborted) setSuggestions([]);
                },
            );
        }, 120);

        return () => {
            request.abort();
            window.clearTimeout(timer);
        };
    }, [draft, editing]);

    const choose = (suggestion: { path: string }, newTab = false) => {
        setEditing(false);
        onNavigate(suggestion.path, newTab);
    };

    // The list lives in a portal, so it is positioned from the editor's rectangle instead of
    // inheriting the toolbar's stacking context (which the file list otherwise covers).
    useLayoutEffect(() => {
        if (!editing) {
            setAnchor(null);
            return;
        }

        const update = () => {
            const rect = wrap.current?.getBoundingClientRect();
            if (!rect)
                return;

            const width = Math.max(rect.width, 260);
            setAnchor({
                left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
                top: rect.bottom + 6,
                width,
            });
        };

        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [editing]);

    if (editing)
        return (
            <EditorWrap onPointerDown={(event) => event.stopPropagation()} ref={wrap}>
                <Editor>
                    <input
                        onChange={(event) => setDraft(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "ArrowDown" && suggestions.length > 0) {
                                event.preventDefault();
                                setActiveSuggestion((current) => (current + 1) % suggestions.length);
                                return;
                            }

                            if (event.key === "ArrowUp" && suggestions.length > 0) {
                                event.preventDefault();
                                setActiveSuggestion((current) => (current - 1 + suggestions.length) % suggestions.length);
                                return;
                            }

                            if (event.key === "Tab" && suggestions.length > 0) {
                                event.preventDefault();
                                const suggestion = suggestions[Math.min(activeSuggestion, suggestions.length - 1)];
                                setDraft(`${editablePath(suggestion.path)}/`);
                                return;
                            }

                            if (event.key === "Enter") {
                                if (suggestions.length > 0)
                                    choose(suggestions[Math.min(activeSuggestion, suggestions.length - 1)],
                                        event.ctrlKey || event.metaKey);
                                else
                                    commit(event);
                                return;
                            }

                            if (event.key === "Escape") {
                                if (suggestions.length > 0) setSuggestions([]);
                                else setEditing(false);
                            }
                        }}
                        ref={input}
                        spellCheck={false}
                        value={draft}
                    />
                    <EditorButton onClick={() => setEditing(false)} title={t("cancel")} type="button">
                        <CrossIcon size={12}/>
                    </EditorButton>
                    <EditorButton
                        $apply
                        onClick={commit}
                        onPointerDown={(event) => event.stopPropagation()}
                        title={t("open_this_path")}
                        type="button"
                    >
                        <CheckIcon size={14}/>
                    </EditorButton>
                </Editor>

                {suggestions.length > 0 && anchor && createPortal(
                    <Completions
                        onPointerDown={(event) => event.stopPropagation()}
                        style={{left: anchor.left, top: anchor.top, width: anchor.width}}
                    >
                        {suggestions.map((suggestion, index) => (
                            <Completion
                                $active={index === activeSuggestion}
                                key={suggestion.path}
                                onClick={(event) => choose(suggestion, event.ctrlKey || event.metaKey)}
                                onMouseEnter={() => setActiveSuggestion(index)}
                                type="button"
                            >
                                <PathIcon isDirectory name={suggestion.name} path={suggestion.path} size={14}/>
                                <CompletionName>{suggestion.name}</CompletionName>
                            </Completion>
                        ))}
                    </Completions>,
                    document.body,
                )}
            </EditorWrap>
        );

    const crumbs: Crumb[] = label
        ? [{label, path, icon}]
        : shareTrail(path, namedShare) ?? sshTrail(path, namedSsh) ?? crumbsFor(path, quick.places);

    return (
        <>
            <Trail onClick={start} title={t("click_to_type_a_path")}>
                {crumbs.map((crumb, index) => (
                    <Crumb key={crumb.path} $last={index === crumbs.length - 1}>
                        {index > 0 && <Chevron><ChevronRightIcon size={9}/></Chevron>}
                        <CrumbButton
                            onClick={(event) => {
                                event.stopPropagation();
                                const newTab = event.ctrlKey || event.metaKey;
                                if (newTab || crumb.path !== path) onNavigate(crumb.path, newTab);
                            }}
                            onContextMenu={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                // Local folder menus act on disk paths, so an SSH crumb keeps the
                                // small local menu and never hands the virtual path to the host.
                                if (onContextMenu && !isSshLocation(crumb.path))
                                    onContextMenu(crumb.path, event.clientX, event.clientY);
                                else setCrumbMenu({x: event.clientX, y: event.clientY, path: crumb.path});
                            }}
                            type="button"
                        >
                            {crumb.place
                                ? <CrumbGlyph><PlaceIcon place={crumb.place} size={13}/></CrumbGlyph>
                                : crumb.icon && <CrumbGlyph>{crumb.icon}</CrumbGlyph>}
                            {crumb.label}
                        </CrumbButton>
                    </Crumb>
                ))}
            </Trail>
            {crumbMenu && (
                <ContextMenu
                    items={[
                        {
                            label: t("open"),
                            icon: <ArrowRightIcon size={14}/>,
                            onSelect: () => onNavigate(crumbMenu.path),
                        },
                        {
                            label: t("open_in_new_tab"),
                            icon: <PlusIcon size={14}/>,
                            onSelect: () => onNavigate(crumbMenu.path, true),
                        },
                        {
                            label: t("copy_as_path"),
                            icon: <CopyIcon size={14}/>,
                            separatorBefore: true,
                            onSelect: () => void copyText(crumbMenu.path),
                        },
                        // A crumb is a folder, so "Open with" (a file-only action) does not apply;
                        // yafm:// pages and remote SSH folders are not local objects either, so
                        // Properties stays out.
                        ...(!isViewLocation(crumbMenu.path) && !isSshLocation(crumbMenu.path)
                            ? [{
                                label: t("properties"),
                                icon: <GearIcon size={14}/>,
                                onSelect: () => void showProperties([crumbMenu.path]),
                            }]
                            : []),
                    ]}
                    onClose={() => setCrumbMenu(null)}
                    x={crumbMenu.x}
                    y={crumbMenu.y}
                />
            )}
        </>
    );
}

/**
 * The breadcrumbs of a shared folder: the device (with its icon), the share, then the folders
 * inside it. The ids stand in until the peer list arrives with the names.
 */
function shareTrail(path: string, names: { device: string; share: string } | null): Crumb[] | null {
    const parsed = parseShareLocation(path);
    if (!parsed)
        return null;

    const root = shareLocation(parsed.deviceId, parsed.shareId);
    const crumbs: Crumb[] = [
        {label: names?.device ?? parsed.deviceId, path: root, icon: <ServerIcon size={13}/>},
        {label: names?.share ?? parsed.shareId, path: root},
    ];

    let current = root;

    for (const segment of parsed.path.split("/").filter(Boolean)) {
        current = `${current}/${encodeURIComponent(segment)}`;
        crumbs.push({label: segment, path: current});
    }

    return crumbs;
}

/**
 * The breadcrumbs of an SSH folder: the saved connection, then the remote folders inside it.
 * The connection id stands in until the settings carry its name.
 */
function sshTrail(path: string, connectionName: string | null): Crumb[] | null {
    const parsed = parseSshLocation(path);
    if (!parsed)
        return null;

    const root = sshLocation(parsed.connectionId);
    const crumbs: Crumb[] = [
        {label: connectionName ?? parsed.connectionId, path: root, icon: <TerminalIcon size={13}/>},
    ];
    const segments = parsed.path.split("/").filter(Boolean);

    for (let index = 0; index < segments.length; index++) {
        const remote = `/${segments.slice(0, index + 1).join("/")}`;
        crumbs.push({label: segments[index], path: sshLocation(parsed.connectionId, remote)});
    }

    return crumbs;
}

/** The path as the editor shows it: Windows forward slashes, while POSIX backslashes are name characters. */
function editablePath(path: string): string {
    return pathSeparator(path) === "\\" ? path.replace(/\\/g, "/") : path;
}

/** Splits a path into clickable ancestors, keeping the Windows drive or POSIX root intact. */
export function breadcrumbs(path: string): Crumb[] {
    const separator = pathSeparator(path);
    const parts = separator === "/"
        ? path.split("/").filter((part) => part.length > 0)
        : path.split(/[\\/]/).filter((part) => part.length > 0);
    const crumbs: Crumb[] = [];

    if (separator === "/") {
        const absolute = path.startsWith("/");
        if (absolute) crumbs.push({label: "/", path: "/"});

        let current = absolute ? "/" : "";
        for (const part of parts) {
            current = current === "/" ? `/${part}` : current.length === 0 ? part : `${current}/${part}`;
            crumbs.push({label: part, path: current});
        }

        return crumbs;
    }

    let current = "";
    parts.forEach((part, index) => {
        current = index === 0 ? `${part}\\` : `${current.replace(/\\$/, "")}\\${part}`;
        crumbs.push({label: part, path: current});
    });

    return crumbs;
}

/**
 * Breadcrumbs with the longest named folder folded into its Quick access name, so "documents"
 * replaces "C: / Users / me / Documents" — the full path only appears while editing.
 */
function crumbsFor(path: string, quick: Record<string, Place>): Crumb[] {
    const crumbs = breadcrumbs(path);

    let deepest = -1;
    let match: Place | null = null;

    for (const place of Object.values(quick)) {
        if (place.name.trim().length === 0) continue;

        const index = crumbs.findIndex((crumb) => samePath(crumb.path, place.path));

        if (index > deepest) {
            deepest = index;
            match = place;
        }
    }

    if (match && deepest >= 0)
        crumbs.splice(0, deepest + 1, {label: match.name, path: crumbs[deepest].path, place: match});

    return crumbs;
}

/**
 * Splits the text being typed into the folder to list and the part still being completed. Text
 * without a separator is not a path yet, so it gets no suggestions.
 */
function completionQuery(value: string): { parent: string; prefix: string } | null {
    if (isViewLocation(value) || isShareLocation(value) || isSshLocation(value)) return null;

    const cut = pathSeparator(value) === "/"
        ? value.lastIndexOf("/")
        : Math.max(value.lastIndexOf("/"), value.lastIndexOf("\\"));
    if (cut < 0) return null;

    return {parent: value.slice(0, cut + 1), prefix: value.slice(cut + 1)};
}

const Trail = styled.div`
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: text;
    font-family: var(--font-path), var(--font-cjk);
    transition: border-color 130ms ease, background 130ms ease, box-shadow 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        background: var(--bg-input);
        box-shadow: inset 0 0 0 1px rgba(var(--accent-secondary-rgb), 0.08);
    }
`;

const Crumb = styled.span<{ $last: boolean }>`
    display: flex;
    align-items: center;
    min-width: 0;
    color: ${({$last}) => $last ? "var(--text-primary)" : "var(--text-secondary)"};
`;

const CrumbGlyph = styled.span`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    margin-right: 5px;
    color: var(--text-muted);

    img {
        display: block;
    }
`;

const Chevron = styled.span`
    display: grid;
    place-items: center;
    margin: 0 6px;
    color: var(--text-muted);
    opacity: 0.9;

    svg {
        fill: currentColor;
        stroke: none;
    }
`;

const CrumbButton = styled.button`
    display: inline-flex;
    align-items: center;
    padding: 4px 8px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: -1px;
    }
`;

const EditorWrap = styled.div`
    position: relative;
    display: flex;
    flex: 1;
    min-width: 0;
`;

const Completions = styled.div`
    position: fixed;
    z-index: 2600;
    max-height: 280px;
    padding: 4px;
    overflow-y: auto;
    ${elevatedPanel}
    animation: yafm-path-in 130ms cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: top left;

    @keyframes yafm-path-in {
        from {
            opacity: 0;
            transform: translateY(-4px) scale(0.99);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
`;

const Completion = styled.button<{ $active: boolean }>`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 8px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.14)" : "transparent"};
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
    transition: background 100ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.14);
    }
`;

const CompletionName = styled.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

/**
 * The path bar's editor is the shared in-place editor at the height of the toolbar row, with the
 * path typed in the monospace face every path in the interface is drawn in.
 */
const Editor = styled(InlineEditor)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 4px 0 10px;
    border-radius: var(--radius-md);
    gap: 4px;

    input {
        flex: 1;
        min-width: 0;
        font-family: var(--font-mono);
        font-size: 12px;
    }
`;
