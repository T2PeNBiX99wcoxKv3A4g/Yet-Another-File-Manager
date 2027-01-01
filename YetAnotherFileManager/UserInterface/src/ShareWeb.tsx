import {type FormEvent, useEffect, useMemo, useRef, useState} from "react";
import {createPortal} from "react-dom";
import styled, {createGlobalStyle} from "styled-components";
import {
    TranslationContext,
    type LocalizationKey,
    type ResolvedTheme,
    useTheme
} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {ResolvedView} from "./api/files";
import {SelectMenu} from "./components/SelectMenu";
import {ViewMenu} from "./components/ViewMenu";
import {
    Dash,
    GridBody,
    SelectAll,
    SelectionBox,
    Strip,
    StripCount,
    StripHead,
    Tile,
    TileCaption,
    TileIcon,
    TileMedia,
    TileMeta,
    TileName,
    Tiles,
    gridIconSize,
} from "./components/EntryTiles";
import {CheckIcon} from "./components/Icons";
import {DefaultStripHeight} from "./ui/imageStrip";
import {ViewColumns} from "./ui/viewColumns";
import {PrimaryButton} from "./ui/buttons";
import {DialogActions, DialogButton, DialogCard, DialogOverlay, DialogTitle} from "./ui/dialog";
import {WallpaperLayer} from "./ui/wallpaper";
import {builtInUrl, isBuiltInVideo} from "./backgrounds/concepts";
import {applyTheme} from "./theme";
import {errorText, formatBytes, ImageExtensions, isVideoPath} from "./utils/format";
import {deriveShareProof, disposeShareCrypto} from "./share-crypto-client";
import {
    detectShareLanguage,
    hasSavedShareLanguage,
    normalizeShareLanguage,
    rememberShareLanguage,
    shareStrings,
    shareTranslator,
    type ShareLanguage,
    ShareLanguages,
    type ShareStrings,
} from "./share-i18n";

interface ShareWebConfig {
    app: string;
    device: string;
    accent: string | null;
    secondary: string | null;
    version: string;
    language: string | null;
}

/**
 * The backdrop the desktop is showing, as the server is willing to describe it to a visitor. A
 * local file arrives as `file` with no path at all: only the machine that holds it knows where.
 */
interface ShareWebAppearance {
    kind: "builtin" | "url" | "file" | "none";
    /** The built-in id, which is what this page needs to draw that artwork itself. */
    source?: string | null;
    /** A picture on the network. */
    url?: string | null;
    blur: number;
    saturation: number;
    brightness: number;
}

/** What {@link WallpaperLayer} is handed once the appearance has been resolved for this browser. */
interface ShareWebWallpaper {
    url: string;
    video: boolean;
    blur: number;
    saturation: number;
    brightness: number;
}

interface ShareWebAccess {
    state: "allowed" | "pending" | "denied" | "password";
    device: string | null;
    expiresAt: number | null;
    retryAfter: number | null;
    hasPassword: boolean;
    salt: string | null;
    nonce: string | null;
    /** PBKDF2 rounds; 0 is a password stored before the stretching. */
    iterations: number;
    approvalMinutes: number;
    denialSeconds: number;
}

interface ShareWebShare {
    id: string;
    name: string;
}

interface ShareWebEntry {
    name: string;
    isDirectory: boolean;
    size: number;
    modified: number;
    created: number;
    path: string;
}

interface ShareWebListing {
    id: string;
    name: string;
    path: string;
    parent: string | null;
    entries: ShareWebEntry[];
}

const Page = createGlobalStyle`
    /*
     * The page is one fixed viewport, not a document: the header, the toolbar and the footnote stay
     * where they are and only the listing moves, so a deep folder never pushes the controls off a
     * phone's screen. The root below is the column that hands the list its share of the height.
     */
    html.share-web,
    html.share-web body,
    html.share-web #share-root {
        height: 100dvh;
        overflow: hidden;
    }

    html.share-web body {
        background: var(--bg-primary);
    }

    html.share-web {
        --panel-alpha: 0.92;
    }
`;

/** The browser-facing file server: one page that lists the web shares and lets visitors browse,
 *  download, upload and create text files, drawn with the same theme tokens as the desktop app. */
type SortColumn = "name" | "type" | "size" | "modified" | "created";

interface SortState {
    column: SortColumn;
    descending: boolean;
}

/** The visitor's list or grid, kept beside the sort and the visibility flags, in this browser. */
interface ShareView {
    mode: "list" | "grid";
    iconSize: number;
    gridSize: number;
    columns: string[];
    showImages: boolean;
}

/**
 * The four columns the share data can fill — a web listing carries a name, a size and two times and
 * nothing else. They are the app's own definitions, taken from the same table the view menu draws,
 * so the page cannot drift from the window it mirrors.
 */
const ShareColumns: { id: SortColumn; label: LocalizationKey; width: number }[] =
    ViewColumns.filter((column): column is { id: SortColumn; label: LocalizationKey; width: number } =>
        column.id === "type" || column.id === "size" || column.id === "modified" || column.id === "created");

const SortableColumns = ["name", "type", "size", "modified", "created"] as const;
const ShareNameCollator = new Intl.Collator(undefined, {numeric: true, sensitivity: "base"});
const ShareBaseCollator = new Intl.Collator(undefined, {sensitivity: "base"});

/**
 * The heading over the two file checks. The view menu translates the app's keys, and
 * {@link shareTranslator} answers them from this page's own four dictionaries — the app has no
 * word for this group because it is the share page that draws the checks.
 */
const DisplayTitle = "display" as LocalizationKey;

/** Where the desktop's own backdrop is served from; the address never carries the file's path. */
const WallpaperUrl = "/api/wallpaper";

/** A page that has never been shown a view starts where the app starts: a list, no strip. */
const DefaultView: ShareView = {
    columns: ShareColumns.map((column) => column.id),
    gridSize: 120,
    iconSize: 16,
    mode: "list",
    showImages: false,
};

function readFlag(key: string): boolean {
    try {
        return localStorage.getItem(key) === "1";
    } catch {
        return false;
    }
}

function writeFlag(key: string, value: boolean): void {
    try {
        localStorage.setItem(key, value ? "1" : "0");
    } catch {
        // The toggle still applies to this visit.
    }
}

/** The saved view, with every field a visitor's browser could have handed back untrusted. */
function readView(): ShareView {
    try {
        const saved = JSON.parse(localStorage.getItem("yafm.share.view") ?? "null") as Partial<ShareView> | null;
        if (!saved)
            return {...DefaultView};

        const known = ShareColumns.map((column) => column.id);

        return {
            columns: Array.isArray(saved.columns)
                ? known.filter((id) => saved.columns!.includes(id))
                : [...DefaultView.columns],
            gridSize: typeof saved.gridSize === "number" ? saved.gridSize : DefaultView.gridSize,
            iconSize: typeof saved.iconSize === "number" ? saved.iconSize : DefaultView.iconSize,
            mode: saved.mode === "grid" ? "grid" : "list",
            showImages: saved.showImages === true,
        };
    } catch {
        return {...DefaultView};
    }
}

function writeView(view: ShareView): void {
    try {
        localStorage.setItem("yafm.share.view", JSON.stringify(view));
    } catch {
        // The choice still applies for this visit.
    }
}

export function ShareWeb() {
    const [language, setLanguage] = useState<ShareLanguage>(detectShareLanguage);
    const t = shareStrings(language);
    // The app's own menus ask for the app's keys; the share table answers them.
    const translate = useMemo(() => shareTranslator(language), [language]);
    const [config, setConfig] = useState<ShareWebConfig | null>(null);
    // A visitor's browser decides, not the machine that serves the share.
    const theme = useTheme("system");
    // Kept apart from the gate on purpose: nothing is asked for or drawn until access is allowed.
    const [appearance, setAppearance] = useState<ShareWebAppearance | null>(null);
    /** Whether the desktop's own backdrop is a film; its path is never sent, so the type is asked. */
    const [backdropIsVideo, setBackdropIsVideo] = useState(false);
    const [shares, setShares] = useState<ShareWebShare[]>([]);
    const [active, setActive] = useState<string | null>(null);
    const [listing, setListing] = useState<ShareWebListing | null>(null);
    const [busy, setBusy] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [textOpen, setTextOpen] = useState(false);
    const [textName, setTextName] = useState("");
    const [textContent, setTextContent] = useState("");
    const [textBusy, setTextBusy] = useState(false);
    const [textError, setTextError] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [access, setAccess] = useState<ShareWebAccess | null>(null);
    const [password, setPassword] = useState("");
    const [passwordBusy, setPasswordBusy] = useState(false);
    const [passwordWrong, setPasswordWrong] = useState(false);
    const [retryIn, setRetryIn] = useState(0);
    const pageLoaded = useRef(false);
    const [showHidden, setShowHidden] = useState(() => readFlag("yafm.share.hidden"));
    const [showSystem, setShowSystem] = useState(() => readFlag("yafm.share.system"));
    const [view, setView] = useState<ShareView>(readView);
    const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
    /** The row a Shift click measures its range from, exactly as the app's list keeps it. */
    const anchor = useRef<string | null>(null);
    const [sort, setSort] = useState<SortState>(() => {
        try {
            const saved = JSON.parse(localStorage.getItem("yafm.share.sort") ?? "null") as SortState | null;
            if (saved && SortableColumns.includes(saved.column))
                return saved;
        } catch {
            // Fall through to the default A-Z order.
        }

        return {column: "name", descending: false};
    });
    const upload = useRef<HTMLInputElement | null>(null);
    const textArea = useRef<HTMLTextAreaElement | null>(null);

    useEffect(() => {
        if (!textOpen)
            return;

        const frame = requestAnimationFrame(() => textArea.current?.focus());
        return () => cancelAnimationFrame(frame);
    }, [textOpen]);

    useEffect(() => {
        if (!textOpen)
            return;

        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !textBusy) {
                setTextOpen(false);
                setTextError(null);
            }
        };

        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [textOpen, textBusy]);

    // The derivation worker belongs to this page; leaving it stops the worker.
    useEffect(() => () => disposeShareCrypto(), []);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    // The Shade has a light rendering, and it is picked by this attribute rather than by a prop.
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    useEffect(() => {
        if (config) applyTheme(config.accent, config.secondary, theme);
    }, [config, theme]);

    const loadPage = async () => {
        // The three answers are independent; asking them together keeps the first paint from waiting
        // through three round trips in a row.
        const [configResult, appearanceResult, sharesResult] = await Promise.allSettled([
            getJson<ShareWebConfig>("/api/config"),
            getJson<ShareWebAppearance>("/api/appearance"),
            getJson<{ shares: ShareWebShare[] }>("/api/shares"),
        ]);

        if (configResult.status === "fulfilled") {
            const next = configResult.value;
            setConfig(next);
            document.title = `${next.device} · ${next.app}`;

            // A visitor's own choice wins; otherwise follow the app's language setting.
            if (!hasSavedShareLanguage() && next.language)
                setLanguage(normalizeShareLanguage(next.language));
        }

        if (appearanceResult.status === "fulfilled") {
            const look = appearanceResult.value;
            setAppearance(look);
            if (look.kind === "file")
                setBackdropIsVideo(await wallpaperIsVideo());
        }

        if (sharesResult.status === "fulfilled") {
            const data = sharesResult.value;
            setShares(data.shares);
            setActive((current) => current ?? data.shares[0]?.id ?? null);
            if (data.shares.length === 0)
                setBusy(false);
        } else {
            setBusy(false);
            setError(errorText(sharesResult.reason));
        }
    };

    const loadAccess = async (): Promise<ShareWebAccess | null> => {
        try {
            const state = await getJson<ShareWebAccess>("/api/access/state");
            setAccess(state);
            return state;
        } catch {
            return null;
        }
    };

    useEffect(() => {
        void (async () => {
            const state = await loadAccess();
            if (state?.state !== "allowed") {
                setBusy(false);
                return;
            }

            pageLoaded.current = true;
            await loadPage();
        })();
    }, []);

    // A device waiting for the desktop polls; a refused one counts its wait down and lets the
    // visitor ask again once it is over.
    useEffect(() => {
        if (!access)
            return;

        if (access.state === "pending") {
            const timer = window.setInterval(() => void loadAccess(), 2000);
            return () => window.clearInterval(timer);
        }

        if (access.state === "denied") {
            setRetryIn(access.retryAfter ?? 0);
            const timer = window.setInterval(() => setRetryIn((value) => Math.max(0, value - 1)), 1000);
            return () => window.clearInterval(timer);
        }

        // A fresh challenge means the previous refusal is over; the next attempt starts clean.
        if (access.state === "password")
            setPasswordWrong(false);

        if (access.state === "allowed" && !pageLoaded.current) {
            pageLoaded.current = true;
            void loadPage();
        }
    }, [access?.state, access?.retryAfter]);

    const submitPassword = async (event: FormEvent) => {
        event.preventDefault();

        if (!access?.salt || !access.nonce || passwordBusy || password.length === 0)
            return;

        setPasswordBusy(true);
        setPasswordWrong(false);

        // Deriving the key is deliberately slow; let the button paint its busy label first.
        await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));

        try {
            const body = new URLSearchParams({
                nonce: access.nonce,
                proof: await deriveShareProof(password, access.salt, access.nonce, access.iterations ?? 0)
            });
            const response = await fetch("/api/access/password", {
                method: "POST",
                headers: {"Content-Type": "application/x-www-form-urlencoded"},
                body
            });
            const state = await response.json() as ShareWebAccess;
            setPassword("");
            setAccess(state);
            if (state.state !== "allowed")
                setPasswordWrong(true);
        } catch {
            setPasswordWrong(true);
        } finally {
            setPasswordBusy(false);
        }
    };

    const load = async (shareId: string, path: string, hidden = showHidden, system = showSystem) => {
        setBusy(true);
        setError(null);
        // A new folder is a new selection; nothing checked in the old one still exists here.
        setSelected(new Set());
        anchor.current = null;
        try {
            const data = await getJson<ShareWebListing>(
                `/api/browse/${encodeURIComponent(shareId)}?path=${encodeURIComponent(path)}`
                + `&hidden=${hidden ? 1 : 0}&system=${system ? 1 : 0}`);
            setListing(data);
        } catch (cause) {
            setError(errorText(cause));
            setListing(null);
        } finally {
            setBusy(false);
        }
    };

    useEffect(() => {
        if (active)
            void load(active, "");
    }, [active]);

    const openShare = (id: string) => {
        setActive(id);
        setListing(null);
    };

    const toggleHidden = (value: boolean) => {
        setShowHidden(value);
        writeFlag("yafm.share.hidden", value);
        if (active)
            void load(active, listing?.path ?? "", value, showSystem);
    };

    const toggleSystem = (value: boolean) => {
        setShowSystem(value);
        writeFlag("yafm.share.system", value);
        if (active)
            void load(active, listing?.path ?? "", showHidden, value);
    };

    const toggleSort = (column: SortColumn) => {
        const next: SortState = sort.column === column
            ? {column, descending: !sort.descending}
            : {column, descending: false};

        setSort(next);
        try {
            localStorage.setItem("yafm.share.sort", JSON.stringify(next));
        } catch {
            // Sorting still applies for this visit.
        }
    };

    /** Applies one change from the view menu and remembers it for the next visit. */
    const changeView = (change: Partial<ShareView>) => {
        const next = {...view, ...change};
        setView(next);
        writeView(next);
    };

    const entries = useMemo(() => {
        const list = [...(listing?.entries ?? [])];
        const direction = sort.descending ? -1 : 1;

        return list.sort((left, right) => {
            if (left.isDirectory !== right.isDirectory)
                return left.isDirectory ? -1 : 1;

            const result = sort.column === "name"
                ? ShareNameCollator.compare(left.name, right.name)
                : sort.column === "type"
                    ? ShareBaseCollator.compare(extensionOf(left.name), extensionOf(right.name))
                    : sort.column === "size"
                        ? left.size - right.size
                        : sort.column === "modified"
                            ? left.modified - right.modified
                            : left.created - right.created;

            return result * direction;
        });
    }, [listing, sort]);

    const paths = useMemo(() => entries.map((entry) => entry.path), [entries]);

    /** Explorer's plain, Ctrl and Shift rules, the same ones the window's list applies. */
    const selectEntry = (event: { ctrlKey: boolean; metaKey: boolean; shiftKey: boolean }, path: string) => {
        const additive = event.ctrlKey || event.metaKey;

        if (event.shiftKey && anchor.current !== null) {
            const from = paths.indexOf(anchor.current);
            const to = paths.indexOf(path);

            if (from >= 0 && to >= 0) {
                const next = additive ? new Set(selected) : new Set<string>();

                for (let index = Math.min(from, to); index <= Math.max(from, to); index++)
                    next.add(paths[index]);

                setSelected(next);
                return;
            }
        }

        if (additive) {
            const next = new Set(selected);

            if (!next.delete(path)) next.add(path);

            anchor.current = path;
            setSelected(next);
            return;
        }

        anchor.current = path;
        setSelected(new Set([path]));
    };

    /** The checkbox toggles one entry without disturbing the rest of the selection. */
    const toggleEntry = (path: string) => {
        const next = new Set(selected);

        if (!next.delete(path)) next.add(path);

        setSelected(next);
    };

    const chosen = useMemo(() => entries.filter((entry) => selected.has(entry.path)), [entries, selected]);
    const allSelected = entries.length > 0 && chosen.length === entries.length;

    const toggleAll = () => {
        anchor.current = null;
        setSelected(allSelected ? new Set() : new Set(paths));
    };

    const suggestedTextName = () => {
        const base = t.newTextFile;
        const taken = new Set(entries.map((entry) => entry.name.toLowerCase()));
        let candidate = `${base}.txt`;

        for (let index = 2; taken.has(candidate.toLowerCase()); index++)
            candidate = `${base} (${index}).txt`;

        return candidate;
    };

    const openTextDialog = () => {
        setTextName(suggestedTextName());
        setTextContent("");
        setTextError(null);
        setTextOpen(true);
    };

    const closeTextDialog = () => {
        if (textBusy)
            return;

        setTextOpen(false);
        setTextError(null);
    };

    const createTextFile = async (event: FormEvent) => {
        event.preventDefault();

        if (!active || !listing || textBusy)
            return;

        const name = textName.trim();
        if (!name) {
            setTextError(t.fileNameRequired);
            return;
        }

        setTextBusy(true);
        setTextError(null);

        try {
            const folder = listing.path;
            const response = await fetch(
                `/api/text/${encodeURIComponent(active)}?path=${encodeURIComponent(folder)}`,
                {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({name, content: textContent}),
                });

            if (!response.ok)
                throw new Error(await failure(response));

            setTextOpen(false);
            setTextContent("");
            setTextName("");
            await load(active, folder);
        } catch (cause) {
            setTextError(errorText(cause));
        } finally {
            setTextBusy(false);
        }
    };

    const uploadFiles = async (files: FileList | null) => {
        if (!active || !files || files.length === 0)
            return;

        setUploading(true);
        setError(null);
        try {
            const form = new FormData();
            for (const file of files)
                form.append("files", file);

            const response = await fetch(
                `/api/upload/${encodeURIComponent(active)}?path=${encodeURIComponent(listing?.path ?? "")}`,
                {method: "POST", body: form});

            if (!response.ok)
                throw new Error(await failure(response));

            await load(active, listing?.path ?? "");
        } catch (cause) {
            setError(errorText(cause));
        } finally {
            setUploading(false);
            if (upload.current)
                upload.current.value = "";
        }
    };

    /**
     * The selection as one archive. The folder goes in the query and every entry repeats `name`,
     * so the server can zip exactly what was ticked without this page knowing how to zip.
     */
    const downloadSelected = () => {
        if (!active || chosen.length === 0)
            return;

        const query = new URLSearchParams({path: listing?.path ?? ""});
        for (const entry of chosen)
            query.append("name", entry.name);

        startDownload(`/api/download/${encodeURIComponent(active)}?${query.toString()}`);
    };

    const openEntry = (entry: ShareWebEntry) => {
        if (!active)
            return;

        if (entry.isDirectory)
            void load(active, entry.path);
        else
            startDownload(fileUrl(active, entry.path));
    };

    const path = listing?.path ?? "";
    const crumbs = path.split("/").filter(Boolean);
    const visible = useMemo(
        () => ShareColumns.filter((column) => view.columns.includes(column.id)),
        [view.columns],
    );
    const template = `minmax(160px, 1fr) ${visible.map((column) => `${column.width}px`).join(" ")}`.trim();
    // What one row needs before the name gives up any room: the name's floor, every visible column
    // and the gaps between them, plus the 22px each side the head and the rows are inset by (the
    // head's padding, and the body's plus the row's). Laid out on this one width, the head and the
    // rows keep their columns aligned however far the list is scrolled sideways.
    const templateWidth = 44 + 160 + visible.reduce((width, column) => width + column.width + 16, 0);
    const rowHeight = Math.max(40, view.iconSize + 20);
    const previews = useMemo(
        () => entries.filter((entry) => !entry.isDirectory && isImage(entry.name)),
        [entries],
    );
    const resolvedView: ResolvedView = useMemo(() => ({
        columns: view.columns,
        gridSize: view.gridSize,
        iconSize: view.iconSize,
        mode: view.mode,
        sort: sort.column,
        sortDescending: sort.descending,
    }), [view, sort]);
    // Resolved here rather than in the server: the artwork has a light and a dark rendering, and
    // only this browser knows which palette it is showing.
    const wallpaper = useMemo(
        () => wallpaperOf(appearance, theme, backdropIsVideo),
        [appearance, theme, backdropIsVideo],
    );

    if (access?.state !== "allowed") {
        return (
            <Root>
                <Page/>
                <Gate>
                    <GateCard>
                        <Logo><img alt="" src="/app-icon"/></Logo>
                        <GateTitle><LockGlyph size={15}/>{t.accessTitle}</GateTitle>

                        {!access && (
                            <>
                                <GateNote>{t.checkingAccess}</GateNote>
                                <GateButton onClick={() => void loadAccess()}>{t.tryAgain}</GateButton>
                            </>
                        )}

                        {access?.state === "pending" && (
                            <>
                                <GateNote>{t.waitingForApproval}</GateNote>
                                <GateDevice>{access.device ?? ""}</GateDevice>
                            </>
                        )}

                        {access?.state === "denied" && (
                            <>
                                <GateNote>{passwordWrong ? t.wrongPassword : t.accessDenied}</GateNote>
                                <GateNote>{t.retryIn.replace("{seconds}", String(retryIn))}</GateNote>
                                <GateButton disabled={retryIn > 0} onClick={() => void loadAccess()}>
                                    {t.tryAgain}
                                </GateButton>
                            </>
                        )}

                        {access?.state === "password" && (
                            <GateForm onSubmit={(event) => void submitPassword(event)}>
                                <GateNote>{t.passwordNote}</GateNote>
                                <GateLabel htmlFor="share-password">{t.password}</GateLabel>
                                <GateInput
                                    autoFocus
                                    id="share-password"
                                    onChange={(event) => setPassword(event.target.value)}
                                    type="password"
                                    value={password}
                                />
                                <GateButton disabled={passwordBusy || password.length === 0} type="submit">
                                    {passwordBusy ? t.checkingAccess : t.unlock}
                                </GateButton>
                                {passwordWrong && <GateError>{t.wrongPassword}</GateError>}
                            </GateForm>
                        )}
                    </GateCard>
                </Gate>
            </Root>
        );
    }

    const body = busy && !listing
        ? <Empty>{t.reading}</Empty>
        : entries.length === 0
            ? <Empty>{busy ? t.reading : t.empty}</Empty>
            : null;

    return (
        <TranslationContext.Provider value={translate}>
            <Root>
                <Page/>
                {wallpaper && <WallpaperLayer {...wallpaper}/>}
                <Header>
                    <HeaderTop>
                        <Brand>
                            <Logo><img alt="" src="/app-icon"/></Logo>
                            <BrandText>
                                <h1>{config?.device ?? t.sharedFolders}</h1>
                                <span>{config?.app ?? "Yet Another File Manager"}{config?.version ? ` · v${config.version}` : ""}</span>
                            </BrandText>
                        </Brand>

                        <HeaderActions>
                            <LanguageBox>
                                <SelectMenu
                                    icon={<GlobeGlyph size={14}/>}
                                    onChange={(value) => {
                                        const next = value as ShareLanguage;
                                        setLanguage(next);
                                        rememberShareLanguage(next);
                                    }}
                                    options={ShareLanguages.map((item) => ({label: item.label, value: item.id}))}
                                    tooltip={`${t.language}: ${ShareLanguages.find((item) => item.id === language)?.label ?? language}`}
                                    value={language}
                                />
                            </LanguageBox>
                        </HeaderActions>
                    </HeaderTop>

                    <Tabs>
                        {shares.map((share) => (
                            <Tab
                                $active={share.id === active}
                                key={share.id}
                                onClick={() => openShare(share.id)}
                                type="button"
                            >
                                <FolderGlyph size={13}/>
                                {share.name}
                            </Tab>
                        ))}
                    </Tabs>
                </Header>

                <Main>
                    {error && <Notice>{error}</Notice>}

                    {shares.length === 0
                        ? <Empty>{t.noShares}</Empty>
                        : (
                            <>
                                <Toolbar>
                                    <Crumbs>
                                        <Crumb
                                            onClick={() => active && void load(active, "")}
                                            type="button"
                                        >
                                            {listing?.name ?? t.sharedFolders}
                                        </Crumb>
                                        {crumbs.map((part, index) => (
                                            <CrumbGroup key={`${part}-${index}`}>
                                                <Caret>/</Caret>
                                                <Crumb
                                                    $last={index === crumbs.length - 1}
                                                    onClick={() => active && void load(active, crumbs.slice(0, index + 1).join("/"))}
                                                    type="button"
                                                >
                                                    {part}
                                                </Crumb>
                                            </CrumbGroup>
                                        ))}
                                    </Crumbs>

                                    <Actions>
                                        {path.length > 0 && (
                                            <ToolButton
                                                onClick={() => active && void load(active, crumbs.slice(0, -1).join("/"))}
                                                title={t.up}
                                                type="button"
                                            >
                                                <ArrowUpGlyph size={15}/>
                                            </ToolButton>
                                        )}
                                        <ToolButton
                                            disabled={busy}
                                            onClick={() => active && void load(active, path)}
                                            title={t.refresh}
                                            type="button"
                                        >
                                            <RefreshGlyph size={15}/>
                                        </ToolButton>
                                        <ViewBox>
                                            <ViewMenu
                                                columnList={ShareColumns}
                                                columns={view.columns}
                                                defaults={{gridSize: DefaultView.gridSize, iconSize: DefaultView.iconSize}}
                                                global={false}
                                                onChange={(change) => changeView({
                                                    ...(change.mode
                                                        ? {mode: change.mode === "grid" ? "grid" as const : "list" as const}
                                                        : {}),
                                                    ...(change.gridSize !== undefined ? {gridSize: change.gridSize} : {}),
                                                    ...(change.iconSize !== undefined ? {iconSize: change.iconSize} : {}),
                                                })}
                                                onColumns={(columns) => changeView({columns})}
                                                onShowImages={(showImages) => changeView({showImages})}
                                                resetWidths={false}
                                                showImages={view.showImages}
                                                toggles={[
                                                    {
                                                        id: "hidden",
                                                        label: t.showHidden,
                                                        checked: showHidden,
                                                        onChange: toggleHidden,
                                                    },
                                                    {
                                                        id: "system",
                                                        label: t.showSystem,
                                                        checked: showSystem,
                                                        onChange: toggleSystem,
                                                    },
                                                ]}
                                                togglesTitle={DisplayTitle}
                                                view={resolvedView}
                                            />
                                        </ViewBox>
                                        <TextActionButton
                                            disabled={!listing || uploading || textBusy}
                                            onClick={openTextDialog}
                                            title={t.newTextFile}
                                            type="button"
                                        >
                                            <TextGlyph size={14}/>
                                            {t.newTextFile}
                                        </TextActionButton>
                                        <UploadButton
                                            disabled={uploading || !listing}
                                            onClick={() => upload.current?.click()}
                                            title={t.upload}
                                            type="button"
                                        >
                                            <UploadGlyph size={14}/>
                                            {uploading ? t.uploading : t.upload}
                                        </UploadButton>
                                        <input
                                            hidden
                                            multiple
                                            onChange={(event) => void uploadFiles(event.currentTarget.files)}
                                            ref={upload}
                                            type="file"
                                        />
                                        {chosen.length > 0 && (
                                            <>
                                                <SelectedCount>
                                                    {t.selectedCount.replace("{count}", String(chosen.length))}
                                                </SelectedCount>
                                                <DownloadButton onClick={downloadSelected} type="button">
                                                    <DownloadGlyph size={14}/>
                                                    {t.downloadSelected.replace("{count}", String(chosen.length))}
                                                </DownloadButton>
                                            </>
                                        )}
                                    </Actions>
                                </Toolbar>

                                {view.mode === "list"
                                    ? (
                                        <ListCard>
                                            <ListBar>
                                                <SelectionBar
                                                    checked={allSelected}
                                                    chosen={chosen.length}
                                                    onSelectAll={toggleAll}
                                                    onSort={toggleSort}
                                                    sort={sort}
                                                    strings={t}
                                                />
                                            </ListBar>

                                            {body ?? (
                                                <ListScroll>
                                                    <ListInner $minWidth={templateWidth}>
                                                        <ListHead $template={template}>
                                                            <NameHead>
                                                                <SelectAll
                                                                    $checked={allSelected}
                                                                    $partial={chosen.length > 0 && !allSelected}
                                                                    aria-label={allSelected ? t.selectNone : t.selectAll}
                                                                    onClick={(event) => {
                                                                        event.stopPropagation();
                                                                        toggleAll();
                                                                    }}
                                                                    title={allSelected ? t.selectNone : t.selectAll}
                                                                    type="button"
                                                                >
                                                                    {allSelected ? <CheckIcon size={10}/> : chosen.length > 0 ? <Dash/> : null}
                                                                </SelectAll>
                                                                <HeadButton onClick={() => toggleSort("name")} type="button">
                                                                    {t.name}{sortMark(sort, "name")}
                                                                </HeadButton>
                                                            </NameHead>
                                                            {visible.map((column) => (
                                                                <HeadButton key={column.id} onClick={() => toggleSort(column.id)} type="button">
                                                                    {columnLabel(column.id, t)}{sortMark(sort, column.id)}
                                                                </HeadButton>
                                                            ))}
                                                        </ListHead>

                                                        <ListBody>
                                                            {entries.map((entry) => (
                                                                <Row
                                                                    $height={rowHeight}
                                                                    $selected={selected.has(entry.path)}
                                                                    $template={template}
                                                                    key={entry.path}
                                                                    onClick={(event) => selectEntry(event, entry.path)}
                                                                >
                                                                    <NameCell>
                                                                        <SelectionBox
                                                                            $checked={selected.has(entry.path)}
                                                                            aria-label={selected.has(entry.path) ? t.deselect : t.select}
                                                                            onClick={(event) => {
                                                                                event.stopPropagation();
                                                                                toggleEntry(entry.path);
                                                                            }}
                                                                            title={selected.has(entry.path) ? t.deselect : t.select}
                                                                            type="button"
                                                                        >
                                                                            {selected.has(entry.path) && <CheckIcon size={10}/>}
                                                                        </SelectionBox>
                                                                        {entry.isDirectory
                                                                            ? (
                                                                                <NameButton
                                                                                    onClick={() => active && void load(active, entry.path)}
                                                                                    type="button"
                                                                                >
                                                                                    <FolderGlyph size={view.iconSize}/>
                                                                                    <NameText>{entry.name}</NameText>
                                                                                </NameButton>
                                                                            )
                                                                            : (
                                                                                <Download
                                                                                    download={entry.name}
                                                                                    href={fileUrl(active ?? "", entry.path)}
                                                                                    onClick={(event) => {
                                                                                        // Ctrl and Shift are selecting, not downloading; a plain
                                                                                        // click on a name was the download before this list existed.
                                                                                        if (event.ctrlKey || event.metaKey || event.shiftKey) {
                                                                                            event.preventDefault();
                                                                                            event.stopPropagation();
                                                                                        }
                                                                                    }}
                                                                                    title={`${t.download} ${entry.name}`}
                                                                                >
                                                                                    <EntryGlyph name={entry.name} size={view.iconSize}/>
                                                                                    <NameText>{entry.name}</NameText>
                                                                                </Download>
                                                                            )}
                                                                    </NameCell>
                                                                    {visible.map((column) => (
                                                                        <Cell key={column.id}>{cellText(entry, column.id, t, language)}</Cell>
                                                                    ))}
                                                                </Row>
                                                            ))}
                                                        </ListBody>
                                                    </ListInner>
                                                </ListScroll>
                                            )}
                                        </ListCard>
                                    )
                                    : (
                                        <ListCard>
                                            <GridBar>
                                                <SelectionBar
                                                    checked={allSelected}
                                                    chosen={chosen.length}
                                                    onSelectAll={toggleAll}
                                                    onSort={toggleSort}
                                                    sort={sort}
                                                    strings={t}
                                                />
                                            </GridBar>

                                            {body ?? (
                                                <GridBody>
                                                    <Tiles $size={view.gridSize}>
                                                        {entries.map((entry) => (
                                                            <Tile
                                                                $dim={false}
                                                                $current={false}
                                                                $image={!entry.isDirectory && isImage(entry.name)}
                                                                $selected={selected.has(entry.path)}
                                                                key={entry.path}
                                                                onClick={(event) => selectEntry(event, entry.path)}
                                                                onDoubleClick={() => openEntry(entry)}
                                                                title={entry.name}
                                                            >
                                                                <GridCheck
                                                                    $checked={selected.has(entry.path)}
                                                                    aria-label={selected.has(entry.path) ? t.deselect : t.select}
                                                                    onClick={(event) => {
                                                                        event.stopPropagation();
                                                                        toggleEntry(entry.path);
                                                                    }}
                                                                    title={selected.has(entry.path) ? t.deselect : t.select}
                                                                    type="button"
                                                                >
                                                                    {selected.has(entry.path) && <CheckIcon size={10}/>}
                                                                </GridCheck>
                                                                <TileMedia>
                                                                    {entry.isDirectory || !isImage(entry.name)
                                                                        ? (
                                                                            <TileIcon>
                                                                                {entry.isDirectory
                                                                                    ? <FolderGlyph size={gridIconSize(view.gridSize)}/>
                                                                                    : <EntryGlyph name={entry.name} size={gridIconSize(view.gridSize)}/>}
                                                                            </TileIcon>
                                                                        )
                                                                        : (
                                                                            <TilePicture
                                                                                name={entry.name}
                                                                                size={gridIconSize(view.gridSize)}
                                                                                src={previewUrl(active ?? "", entry.path)}
                                                                            />
                                                                        )}
                                                                </TileMedia>
                                                                <TileCaption>
                                                                    <TileName>{entry.name}</TileName>
                                                                    <TileMeta>{entry.isDirectory ? t.folder : formatBytes(entry.size)}</TileMeta>
                                                                </TileCaption>
                                                            </Tile>
                                                        ))}
                                                    </Tiles>
                                                </GridBody>
                                            )}
                                        </ListCard>
                                    )}

                                {view.mode === "list" && view.showImages && previews.length > 0 && (
                                    <Strip style={{height: DefaultStripHeight}}>
                                        <StripHead>
                                            {t.preview}
                                            <StripCount>{previews.length}</StripCount>
                                        </StripHead>
                                        <GridBody>
                                            <Tiles $size={view.gridSize}>
                                                {previews.map((entry) => (
                                                    <Tile
                                                        $dim={false}
                                                        $current={false}
                                                        $image
                                                        $selected={selected.has(entry.path)}
                                                        key={entry.path}
                                                        onClick={(event) => {
                                                            selectEntry(event, entry.path);

                                                            // A picture in the strip is still a file: one click downloads it.
                                                            if (!event.ctrlKey && !event.metaKey && !event.shiftKey)
                                                                startDownload(fileUrl(active ?? "", entry.path));
                                                        }}
                                                        title={entry.name}
                                                    >
                                                        <TileMedia>
                                                            <img alt="" decoding="async" loading="lazy" src={previewUrl(active ?? "", entry.path)}/>
                                                        </TileMedia>
                                                        <TileCaption>
                                                            <TileName>{entry.name}</TileName>
                                                            <TileMeta>{formatBytes(entry.size)}</TileMeta>
                                                        </TileCaption>
                                                    </Tile>
                                                ))}
                                            </Tiles>
                                        </GridBody>
                                    </Strip>
                                )}

                                <Footnote>{t.footnote}</Footnote>
                            </>
                        )}
                </Main>
                {textOpen && createPortal(
                    <DialogOverlay
                        $zIndex={3000}
                        onPointerDown={(event) => {
                            if (event.target === event.currentTarget)
                                closeTextDialog();
                        }}
                    >
                        <TextDialogCard>
                            <DialogTitle>{t.newTextFile}</DialogTitle>
                            <TextDialogForm onSubmit={(event) => void createTextFile(event)}>
                                <TextDialogLabel>
                                    {t.fileName}
                                    <TextDialogInput
                                        autoComplete="off"
                                        disabled={textBusy}
                                        onChange={(event) => setTextName(event.target.value)}
                                        spellCheck={false}
                                        value={textName}
                                    />
                                </TextDialogLabel>
                                <TextDialogHint>{t.textNameHint}</TextDialogHint>
                                <TextDialogLabel>
                                    {t.textContent}
                                    <TextDialogArea
                                        disabled={textBusy}
                                        onChange={(event) => setTextContent(event.target.value)}
                                        placeholder={t.textPlaceholder}
                                        ref={textArea}
                                        spellCheck={false}
                                        value={textContent}
                                    />
                                </TextDialogLabel>
                                {textError && <TextDialogError>{textError}</TextDialogError>}
                                <DialogActions>
                                    <DialogButton disabled={textBusy} onClick={closeTextDialog} type="button">
                                        {t.cancel}
                                    </DialogButton>
                                    <PrimaryButton disabled={textBusy} type="submit">
                                        {textBusy ? t.creating : t.create}
                                    </PrimaryButton>
                                </DialogActions>
                            </TextDialogForm>
                        </TextDialogCard>
                    </DialogOverlay>,
                    document.body,
                )}
            </Root>
        </TranslationContext.Provider>
    );
}

/**
 * The backdrop this page draws: the same artwork the window is showing, or nothing when the desktop
 * has none. A source the page cannot resolve costs it the picture, not the listing.
 */
function wallpaperOf(appearance: ShareWebAppearance | null, theme: ResolvedTheme,
                     backdropIsVideo: boolean): ShareWebWallpaper | null {
    if (!appearance)
        return null;

    const url = appearance.kind === "builtin"
        ? appearance.source ? builtInUrl(appearance.source, theme) : null
        : appearance.kind === "url"
            ? appearance.url ?? null
            : appearance.kind === "file" ? WallpaperUrl : null;

    if (!url)
        return null;

    return {
        blur: appearance.blur,
        brightness: appearance.brightness,
        saturation: appearance.saturation,
        url,
        // A built-in loop is known by its id, a remote one by its extension, and the desktop's own
        // file by the type the server just announced.
        video: appearance.kind === "builtin"
            ? !!appearance.source && isBuiltInVideo(appearance.source)
            : appearance.kind === "file" ? backdropIsVideo : isVideoPath(url.split(/[?#]/)[0]),
    };
}

/**
 * Whether the desktop's own backdrop is a film. Its path never leaves that machine, so the type is
 * asked for instead of read from an extension this page is never given.
 */
async function wallpaperIsVideo(): Promise<boolean> {
    try {
        const response = await fetch(WallpaperUrl, {method: "HEAD"});

        return (response.headers.get("Content-Type") ?? "").startsWith("video/");
    } catch {
        return false;
    }
}

async function getJson<T>(url: string): Promise<T> {
    const response = await fetch(url);

    if (!response.ok)
        throw new Error(await failure(response));

    return await response.json() as T;
}

async function failure(response: Response): Promise<string> {
    try {
        const body = await response.json() as { error?: string };
        return body.error ?? response.statusText;
    } catch {
        return response.statusText;
    }
}

function fileUrl(shareId: string, path: string): string {
    return `/file/${encodeURIComponent(shareId)}/${path.split("/").filter(Boolean).map(encodeURIComponent).join("/")}`;
}

/**
 * The same file, asked for as something to look at rather than something to save. The download
 * route answers octet-stream with an attachment disposition, which Chrome sniffs back into a picture
 * and Firefox refuses to draw at all, so the preview strip says `inline=1` and gets the real type
 * with an inline disposition. A link stays on {@link fileUrl}: a click there is a save.
 */
function previewUrl(shareId: string, path: string): string {
    return `${fileUrl(shareId, path)}?inline=1`;
}

/** Hands a URL to the browser as a download without leaving the page. */
function startDownload(url: string): void {
    const link = document.createElement("a");
    link.download = "";
    link.href = url;
    link.rel = "noopener";
    document.body.append(link);
    link.click();
    link.remove();
}

/** The lower-case extension, or "" for a name without one. */
function extensionOf(name: string): string {
    const dot = name.lastIndexOf(".");

    return dot > 0 && dot < name.length - 1 ? name.slice(dot + 1).toLowerCase() : "";
}

function isImage(name: string): boolean {
    return ImageExtensions.includes(`.${extensionOf(name)}`);
}

/** The header over one column; the view menu asks for the same three through the translator. */
function columnLabel(id: string, strings: ShareStrings): string {
    switch (id) {
        case "type":
            return strings.type;
        case "size":
            return strings.size;
        case "modified":
            return strings.modified;
        case "created":
            return strings.created;
        default:
            return strings.name;
    }
}

/** "↑"/"↓" beside the column in force, the arrow the window's own header draws. */
function sortMark(sort: SortState, column: SortColumn): string {
    return sort.column === column ? (sort.descending ? " ↓" : " ↑") : "";
}

/**
 * The select-all check, the selected count and the sort chips. The grid draws its bar from them,
 * and a phone list borrows the very same bar: its header row — the wide list's only place for
 * those controls — is hidden at that width, so the markup lives here once instead of twice.
 */
function SelectionBar({checked, chosen, onSelectAll, onSort, sort, strings}: {
    checked: boolean;
    chosen: number;
    onSelectAll: () => void;
    onSort: (column: SortColumn) => void;
    sort: SortState;
    strings: ShareStrings;
}) {
    return (
        <>
            <SelectAll
                $checked={checked}
                $partial={chosen > 0 && !checked}
                aria-label={checked ? strings.selectNone : strings.selectAll}
                onClick={(event) => {
                    event.stopPropagation();
                    onSelectAll();
                }}
                title={checked ? strings.selectNone : strings.selectAll}
                type="button"
            >
                {checked ? <CheckIcon size={10}/> : chosen > 0 ? <Dash/> : null}
            </SelectAll>
            <BarCount>{strings.selectedCount.replace("{count}", String(chosen))}</BarCount>
            <SortChips>
                {SortableColumns.map((column) => (
                    <SortChip
                        $active={sort.column === column}
                        key={column}
                        onClick={() => onSort(column)}
                        type="button"
                    >
                        {columnLabel(column, strings)}{sortMark(sort, column)}
                    </SortChip>
                ))}
            </SortChips>
        </>
    );
}

/** What one column says about an entry; a web listing carries a type, a size and two times. */
function cellText(entry: ShareWebEntry, column: string, strings: ShareStrings, language: ShareLanguage): string {
    // A folder only has a number when the window's own cache already measured it; the page never
    // starts a walk, so an unmeasured folder stays at 0 and reads as "—" like an unknown date.
    if (column === "size")
        return entry.isDirectory && entry.size <= 0 ? "—" : formatBytes(entry.size);

    if (column === "modified")
        return formatDate(entry.modified, language);

    if (column === "created")
        return formatDate(entry.created, language);

    if (column === "type")
        return entry.isDirectory ? strings.folder : extensionOf(entry.name).toUpperCase() || strings.file;

    return "";
}

const shareDateFormatters = new Map<string, Intl.DateTimeFormat>();

/** The date in the page's own language, so an English page does not show a Chinese date. */
function formatDate(value: number, language: ShareLanguage): string {
    if (!value)
        return "—";

    const locale = language === "zh-CN" ? "zh-CN" : language === "zh-TW" ? "zh-TW" : language;
    let formatter = shareDateFormatters.get(locale);

    if (!formatter) {
        formatter = new Intl.DateTimeFormat(locale, {
            dateStyle: "medium",
            timeStyle: "short",
        });
        shareDateFormatters.set(locale, formatter);
    }

    return formatter.format(new Date(value));
}

function FolderGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5"
             viewBox="0 0 24 24" width={size}>
            <path
                d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17z"/>
        </svg>
    );
}

/** By extension, so a picture, a film, a song, an archive and a text file read apart at a glance. */
const GlyphByExtension: Record<string, "image" | "video" | "audio" | "archive" | "text"> = {
    png: "image", jpg: "image", jpeg: "image", gif: "image", webp: "image", avif: "image", bmp: "image",
    svg: "image", tif: "image", tiff: "image", ico: "image", cur: "image", heic: "image",
    mp4: "video", mkv: "video", webm: "video", mov: "video", avi: "video", wmv: "video",
    mp3: "audio", flac: "audio", wav: "audio", ogg: "audio", m4a: "audio", aac: "audio", opus: "audio",
    zip: "archive", "7z": "archive", rar: "archive", tar: "archive", gz: "archive", xz: "archive",
    zst: "archive", bz2: "archive", iso: "archive",
    txt: "text", md: "text", json: "text", xml: "text", yml: "text", yaml: "text", toml: "text",
    ini: "text", cfg: "text", csv: "text", log: "text", html: "text", css: "text", js: "text",
    ts: "text", tsx: "text", cs: "text", py: "text", rs: "text", go: "text", java: "text", kt: "text",
};

function EntryGlyph({name, size}: { name: string; size: number }) {
    const kind = GlyphByExtension[extensionOf(name)];

    if (kind === "image")
        return <ImageGlyph size={size}/>;

    if (kind === "video")
        return <VideoGlyph size={size}/>;

    if (kind === "audio")
        return <AudioGlyph size={size}/>;

    if (kind === "archive")
        return <ArchiveGlyph size={size}/>;

    if (kind === "text")
        return <TextGlyph size={size}/>;

    return <FileGlyph size={size}/>;
}

/**
 * One picture in a grid tile. The glyph the tile would otherwise draw stays underneath until the
 * browser has painted the file, and stays for good if it cannot, so a folder of photos reads as
 * photos and a slow or broken share still reads as files instead of broken-image marks.
 */
function TilePicture({name, size, src}: { name: string; size: number; src: string }) {
    const [state, setState] = useState<"loading" | "painted" | "failed">("loading");

    if (state === "failed")
        return <TileIcon><EntryGlyph name={name} size={size}/></TileIcon>;

    return (
        <>
            {state === "loading" && <TileIcon><EntryGlyph name={name} size={size}/></TileIcon>}
            <Thumbnail
                alt=""
                decoding="async"
                loading="lazy"
                onError={() => setState("failed")}
                onLoad={() => setState("painted")}
                src={src}
            />
        </>
    );
}

function LockGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeWidth="1.6"
             viewBox="0 0 24 24" width={size}>
            <rect height="9" rx="2" width="14" x="5" y="11"/>
            <path d="M8 11V8a4 4 0 0 1 8 0v3"/>
        </svg>
    );
}

function GlobeGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"
             width={size}>
            <circle cx="12" cy="12" r="8.5"/>
            <path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>
        </svg>
    );
}

function ImageGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5"
             viewBox="0 0 24 24" width={size}>
            <rect height="15" rx="2.5" width="18" x="3" y="4.5"/>
            <circle cx="8.5" cy="9.5" r="1.5"/>
            <path d="m4 17 4.5-4.5L12 16l3-3 5 4.5"/>
        </svg>
    );
}

function VideoGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5"
             viewBox="0 0 24 24" width={size}>
            <rect height="14" rx="2.5" width="18" x="3" y="5"/>
            <path d="m10 9.5 5 2.5-5 2.5z"/>
        </svg>
    );
}

function AudioGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeWidth="1.5"
             viewBox="0 0 24 24" width={size}>
            <path d="M9 18V6l10-2v12"/>
            <circle cx="6.5" cy="18" r="2.5"/>
            <circle cx="16.5" cy="16" r="2.5"/>
        </svg>
    );
}

function ArchiveGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5"
             viewBox="0 0 24 24" width={size}>
            <rect height="15" rx="2.5" width="16" x="4" y="4.5"/>
            <path d="M10 4.5v3M14 7.5v3M10 10.5v3M14 13.5v3"/>
            <path d="M9 19.5h6"/>
        </svg>
    );
}

function TextGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeWidth="1.5"
             viewBox="0 0 24 24" width={size}>
            <path d="M6 4.5h12v15H6z"/>
            <path d="M9 9h6M9 12.5h6M9 16h4"/>
        </svg>
    );
}

function FileGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5"
             viewBox="0 0 24 24" width={size}>
            <path d="M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6 3.5Z"/>
            <path d="M14 3.5V8h4"/>
        </svg>
    );
}

function RefreshGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" viewBox="0 0 24 24"
             width={size}>
            <path d="M20 11a8 8 0 1 0-2.3 6.7"/>
            <path d="M20 4v7h-7"/>
        </svg>
    );
}

function UploadGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
             strokeWidth="1.6" viewBox="0 0 24 24" width={size}>
            <path d="M12 16V4"/>
            <path d="m7 9 5-5 5 5"/>
            <path d="M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"/>
        </svg>
    );
}

function DownloadGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
             strokeWidth="1.6" viewBox="0 0 24 24" width={size}>
            <path d="M12 4v12"/>
            <path d="m7 11 5 5 5-5"/>
            <path d="M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"/>
        </svg>
    );
}

function ArrowUpGlyph({size}: { size: number }) {
    return (
        <svg fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
             strokeWidth="1.6" viewBox="0 0 24 24" width={size}>
            <path d="M12 19V5"/>
            <path d="m6 11 6-6 6 6"/>
        </svg>
    );
}

const Gate = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    /* The gate fills the page's column instead of a screen of its own; a card taller than a phone
       scrolls inside this box, because the document itself no longer does. */
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 24px;
`;

const GateCard = styled.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(400px, 100%);
    padding: 26px;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: rgba(var(--bg-rgb), 0.94);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
`;

const GateTitle = styled.h1`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
`;

const GateNote = styled.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
`;

const GateDevice = styled.span`
    color: var(--text-secondary);
    font-size: 12px;
`;

const GateForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
`;

const GateLabel = styled.label`
    color: var(--text-muted);
    font-size: 12px;
`;

const GateInput = styled.input`
    width: 100%;
    height: 34px;
    padding: 0 10px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;

    &:focus {
        border-color: var(--border-color-focus);
        outline: 0;
    }
`;

const GateButton = styled.button`
    height: 34px;
    padding: 0 16px;
    border: 0;
    border-radius: 8px;
    background: var(--accent-gradient);
    color: #fff;
    font: inherit;
    font-size: 13px;
    cursor: pointer;

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;

const GateError = styled.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
`;

const Root = styled.div`
    /* The backdrop is the page's own zero layer, exactly as it is in the window. */
    position: relative;
    isolation: isolate;
    /* One screen tall and never scrolled: the column inside decides what gets the room. */
    display: flex;
    flex-direction: column;
    height: 100dvh;
    overflow: hidden;
    padding: 28px clamp(16px, 4vw, 48px) 16px;
    background: radial-gradient(1100px 620px at 8% -12%, rgba(var(--accent-secondary-rgb), 0.14), transparent 62%),
    radial-gradient(900px 520px at 108% 16%, rgba(var(--accent-rgb), 0.10), transparent 58%),
    linear-gradient(180deg, var(--bg-primary), var(--bg-media));
`;

const Header = styled.header`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    gap: 18px;
    width: 100%;
    max-width: 1180px;
    margin: 0 auto 22px;
`;

const HeaderTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
`;

const HeaderActions = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;

/** The globe and the language dropdown, kept in one quiet chip like the header's other actions. */
const LanguageBox = styled.div`
    display: inline-flex;
    align-items: center;
    height: 34px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.45);
    color: var(--text-muted);
    transition: border-color 130ms ease, color 130ms ease;

    &:hover,
    &:focus-within {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;

const Brand = styled.div`
    display: flex;
    align-items: center;
    gap: 14px;
`;

const Logo = styled.span`
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    flex-shrink: 0;

    img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
`;

const BrandText = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;

    h1 {
        margin: 0;
        color: var(--text-primary);
        font-size: clamp(18px, 2.4vw, 24px);
        font-weight: 650;
        letter-spacing: -0.01em;
    }

    span {
        color: var(--text-muted);
        font-size: 12px;
    }
`;

const Tabs = styled.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
`;

const Tab = styled.button<{ $active: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 16px;
    border: 1px solid ${({$active}) => $active ? "var(--border-color-focus)" : "var(--border-color)"};
    border-radius: 999px;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.16)" : "rgba(var(--bg-rgb), 0.4)"};
    color: ${({$active}) => $active ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 12.5px;
    cursor: pointer;
    transition: border-color 140ms ease, background 140ms ease, color 140ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    svg {
        flex-shrink: 0;
        opacity: 0.8;
    }
`;

const Main = styled.main`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    /* Everything under the header: the card takes what the strip and the footnote leave, and the
       listing — not the page — is what scrolls when the folder is long. */
    flex: 1;
    min-height: 0;
    gap: 12px;
    width: 100%;
    max-width: 1180px;
    margin: 0 auto;
`;

const Notice = styled.div`
    padding: 12px 14px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-md);
    background: rgba(239, 68, 68, 0.12);
    color: #fecaca;
    font-size: 12.5px;
    overflow-wrap: anywhere;
`;

const Toolbar = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
    flex-wrap: wrap;
`;

const Crumbs = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    flex-wrap: wrap;
`;

const CrumbGroup = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;

    @media (max-width: 720px) {
        min-width: 0;
        max-width: 100%;
    }
`;

const Caret = styled.span`
    color: var(--text-muted);
    font-size: 12px;
`;

const Crumb = styled.button<{ $last?: boolean }>`
    padding: 4px 7px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: ${({$last}) => $last ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 12.5px;
    font-weight: ${({$last}) => $last ? 600 : 400};
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    /* A phone has no room for a deep path: the strip wraps, and one long name is cut short
       instead of pushing the actions off the screen. */
    @media (max-width: 720px) {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;

const Actions = styled.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
`;

/**
 * The toolbar's bare icon button. It is the view menu's trigger squared to 34px: no fill and no
 * frame at rest, the accent tint and a quiet border only while the pointer is on it, so the row
 * reads as one strip of controls instead of a line of framed boxes.
 */
const ToolButton = styled.button`
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;

const TextActionButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 12px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;

const TextDialogCard = styled(DialogCard)`
    display: flex;
    flex-direction: column;
    width: min(560px, 100%);
    max-height: calc(100dvh - 32px);
    overflow-y: auto;
`;

const TextDialogForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const TextDialogLabel = styled.label`
    display: flex;
    flex-direction: column;
    gap: 5px;
    color: var(--text-muted);
    font-size: 12px;
`;

const TextDialogInput = styled.input`
    width: 100%;
    height: 36px;
    padding: 0 10px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`;

const TextDialogArea = styled.textarea`
    width: 100%;
    min-height: 190px;
    max-height: 45dvh;
    padding: 10px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    line-height: 1.5;
    outline: 0;
    resize: vertical;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`;

const TextDialogHint = styled.span`
    margin-top: -4px;
    color: var(--text-muted);
    font-size: 11px;
`;

const TextDialogError = styled.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
    overflow-wrap: anywhere;
`;

const UploadButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    border: 0;
    border-radius: 9px;
    background: var(--accent-primary);
    color: #fff;
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover:not(:disabled) {
        filter: brightness(1.08);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`;

const SelectedCount = styled.span`
    color: var(--text-secondary);
    font-size: 11.5px;
    white-space: nowrap;
`;

/**
 * The view menu's button fills the row it is born in, which in the window is the title bar. The
 * toolbar gives it a row of its own height, so the button lands beside the other 34px controls.
 */
const ViewBox = styled.div`
    display: flex;
    height: 34px;
`;

/** The selection's archive: the app's primary answer, sized with the toolbar's other buttons. */
const DownloadButton = styled(PrimaryButton)`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    white-space: nowrap;
`;

const ListCard = styled.section`
    /* The card owns the height under the toolbar and hands the rows the room the head leaves. */
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.55);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(10px);
`;

/**
 * The only scroller of the list: the head keeps its row and the rows move under it. Sideways is for
 * a window too narrow for the chosen columns, and the head travels with them because both sit in
 * this one track.
 */
const ListScroll = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    overflow-x: auto;
    overflow-y: hidden;

    /* A phone has no sideways room, so the rows stack instead and this box stops scrolling. */
    @media (max-width: 720px) {
        overflow: visible;
    }
`;

/**
 * The head and the rows, never narrower than the columns they draw: at that width the two are laid
 * out on the same track and stay aligned while the list scrolls sideways.
 */
const ListInner = styled.div<{ $minWidth: number }>`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    min-width: ${({$minWidth}) => $minWidth}px;

    @media (max-width: 720px) {
        min-width: 0;
    }
`;

/** The window's own header row: the same padding, letters and muted ink the file list uses. */
const ListHead = styled.div<{ $template: string }>`
    display: grid;
    grid-template-columns: ${({$template}) => $template};
    gap: 16px;
    align-items: center;
    flex-shrink: 0;
    padding: 10px 22px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    /* A phone drops the header: each row carries its column order as metadata under the name. */
    @media (max-width: 720px) {
        display: none;
    }
`;

const NameHead = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`;

const HeadButton = styled.button`
    display: flex;
    align-items: center;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;
    transition: color 120ms ease;

    &:hover {
        color: var(--text-primary);
    }
`;

/** The rows: the one box a wheel or a finger moves, with the head pinned above it. */
const ListBody = styled.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 14px;
`;

/** One row at the window's metrics: the height, the padding and the accent tint of a chosen entry. */
const Row = styled.div<{ $height: number; $selected: boolean; $template: string }>`
    display: grid;
    grid-template-columns: ${({$template}) => $template};
    gap: 16px;
    align-items: center;
    height: ${({$height}) => $height}px;
    padding: 9px 12px;
    border: 1px solid ${({$selected}) => $selected ? "rgba(var(--accent-rgb), 0.35)" : "transparent"};
    border-radius: var(--radius-md);
    background: ${({$selected}) => $selected ? "rgba(var(--accent-rgb), 0.09)" : "transparent"};
    color: var(--text-secondary);
    font-size: 13px;
    cursor: default;
    user-select: none;
    overflow: hidden;
    transition: background 110ms ease, border-color 110ms ease, color 110ms ease;

    &:hover {
        background: var(--bg-card-hover);
        border-color: var(--border-color);
        color: var(--text-primary);
    }

    /* On a phone the row is two lines: the name, then the chosen values as inline metadata. It
       keeps the padding, the hover and the selected tint, and grows as tall as those two lines. */
    @media (max-width: 720px) {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 7px;
        height: auto;
        overflow: visible;
    }
`;

const NameCell = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;

    /* The whole first line, so the metadata below it starts a line of its own. */
    @media (max-width: 720px) {
        flex: 1 0 100%;
    }
`;

const Cell = styled.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;

    /* At this width the values are one wrapping line, so no cell is clipped on its own and the
       separator is drawn here instead of being a text node the layout would wrap by itself. */
    @media (max-width: 720px) {
        flex: 0 0 auto;
        overflow: visible;
        text-overflow: clip;

        & + &::before {
            content: "·";
            margin-right: 5px;
        }
    }
`;

/** The grid's own bar: the select-all check and the sort, where the list keeps its header row. */
const GridBar = styled.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-bottom: 1px solid var(--border-color);
`;

/**
 * The same bar for the list, which only needs it on a phone: there the header row — the only place
 * the wide list keeps select-all and the sortable columns — is hidden, so the grid's bar takes over.
 * Above that width the header row is there and this one stays out of the way.
 */
const ListBar = styled(GridBar)`
    display: none;

    @media (max-width: 720px) {
        display: flex;
        flex-shrink: 0;
    }
`;

const BarCount = styled.span`
    color: var(--text-muted);
    font-size: 11px;
`;

const SortChips = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    flex-wrap: wrap;
`;

/** A chip of the toolbar's kind: quiet until it is the sort in force. */
const SortChip = styled.button<{ $active: boolean }>`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border: 1px solid ${({$active}) => $active ? "var(--border-color-focus)" : "var(--border-color)"};
    border-radius: 999px;
    background: ${({$active}) => $active ? "rgba(var(--accent-rgb), 0.16)" : "transparent"};
    color: ${({$active}) => $active ? "var(--text-primary)" : "var(--text-muted)"};
    font: inherit;
    font-size: 11px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`;

/** The row's check, lifted onto the tile's picture the way the window floats it. */
const GridCheck = styled(SelectionBox)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked}) => $checked ? "rgba(var(--accent-rgb), 0.9)" : "rgba(var(--bg-rgb), 0.6)"};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`;

/**
 * The picture itself, laid over the glyph so the tile never jumps as it loads. The size and the
 * crop come from the media box it sits in, the same rule the window's grid relies on.
 */
const Thumbnail = styled.img`
    position: absolute;
    inset: 0;
`;

const NameButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 9px;
    max-width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--text-primary);
    font: inherit;
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover span {
        text-decoration: underline;
    }
`;

const Download = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 9px;
    max-width: 100%;
    color: var(--text-primary);
    font-size: 12.5px;
    text-decoration: none;

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }

    &:hover span {
        text-decoration: underline;
    }
`;

const NameText = styled.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Empty = styled.div`
    /* A reading or empty folder fills the card's height, so the message sits in the middle of it
       rather than in a band at the top. */
    display: grid;
    flex: 1;
    min-height: 0;
    place-items: center;
    padding: 42px 20px;
    color: var(--text-muted);
    font-size: 13px;
    text-align: center;
`;

const Footnote = styled.p`
    flex-shrink: 0;
    margin: 2px 2px 0;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.55;
`;
