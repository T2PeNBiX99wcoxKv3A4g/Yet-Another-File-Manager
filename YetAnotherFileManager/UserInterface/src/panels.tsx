import type {ReactNode} from "react";
import type {AppSettings} from "./api/settings";
import {defaultViewSettings, type Place} from "./api/files";
import {useIconFile} from "./api/icons";
import {readStoredJson, writeStoredJson} from "./storage";
import {baseName, samePath} from "./utils/format";
import {
    AppIcon,
    ArchiveIcon,
    AudioIcon,
    BookIcon,
    BriefcaseIcon,
    CameraIcon,
    ClockIcon,
    CloudIcon,
    CodeIcon,
    ConfigIcon,
    DatabaseIcon,
    DesktopIcon,
    DocumentIcon,
    DocumentsIcon,
    DownloadsIcon,
    DriveIcon,
    ExecutableIcon,
    FileIcon,
    FolderIcon,
    FontIcon,
    GamepadIcon,
    GearIcon,
    GlobeIcon,
    HeartIcon,
    HomeIcon,
    ImageIcon,
    MusicIcon,
    OverviewIcon,
    PackageIcon,
    PdfIcon,
    PicturesIcon,
    PinIcon,
    PresentationIcon,
    ServerIcon,
    SpreadsheetIcon,
    StarIcon,
    TerminalIcon,
    TextIcon,
    TrashIcon,
    VideoIcon,
    VideosIcon,
} from "./components/Icons";

export type PanelKind =
    | "quick"
    | "recent"
    | "frequent"
    | "drives"
    | "folder"
    | "share"
    | "favorites"
    | "network"
    | "cloud"
    | "wsl";
export type ViewMode = "list" | "grid";

/** One block on the overview; several blocks of the same kind are allowed. */
export interface Panel {
    id: string;
    kind: PanelKind;
    path?: string;
    /** Folders of a manually added Quick access panel; the factory "quick" uses the global places. */
    places?: string[];
    title: string;
    view: ViewMode;
    icon?: string;
    pinned: boolean;
}

/**
 * The sizes one overview panel draws its own folder with. A panel is a glance at a folder rather
 * than the folder itself, so its list icons and tiles are set on the panel: the window-wide view
 * says how a folder opens, this says how a block on the overview shows it.
 */
export interface PanelSizes {
    iconSize: number;
    gridSize: number;
}

/** Where every panel's sizes live, as one record, so a removed panel can forget its own entry. */
const PanelSizesKey = "yafm.overview.sizes";

/**
 * The tile height a panel starts with. The window's 148px is the right size for the folder that
 * owns the whole page; a block of a few columns reads better at 120px, and the panel's own slider
 * moves it from there.
 */
const PanelGridSize = 120;

/** What a panel that has never been sized draws with, derived from the window's own defaults. */
export function defaultPanelSizes(): PanelSizes {
    return {iconSize: defaultViewSettings().iconSize, gridSize: PanelGridSize};
}

/** Every panel's stored sizes, with the default filled in for anything a saved record is missing. */
export function readPanelSizes(): Record<string, PanelSizes> {
    const stored = readStoredJson<Record<string, Partial<PanelSizes>>>(PanelSizesKey);
    const fallback = defaultPanelSizes();
    const sizes: Record<string, PanelSizes> = {};

    for (const [id, value] of Object.entries(stored ?? {}))
        sizes[id] = {
            iconSize: sizeOr(value?.iconSize, fallback.iconSize),
            gridSize: sizeOr(value?.gridSize, fallback.gridSize),
        };

    return sizes;
}

export function writePanelSizes(sizes: Record<string, PanelSizes>) {
    writeStoredJson(PanelSizesKey, sizes);
}

/** A stored size, or the fallback for a value a hand-edited state file could have broken. */
function sizeOr(value: number | undefined, fallback: number): number {
    return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export const DefaultPanels = ["quick", "frequent", "recent", "drives", "share", "favorites"];

/** Panel kinds that can be stored in the layout. */
export const KnownPanels = [...DefaultPanels, "network", "cloud", "wsl"];

/**
 * The home kind an older build saved is a folder panel now, because a folder panel can already
 * point at any directory. Its ids still have to load, or a layout saved back then would lose the
 * panel; the layout itself is left alone, so the panel also keeps its title and place.
 */
const LegacyHomeKind = "home";

export const DefaultTitles: Record<string, string> = {
    quick: "quick_access",
    recent: "recent",
    frequent: "frequent",
    drives: "drives",
    share: "shared",
    favorites: "favorites",
    network: "network",
    cloud: "cloud",
    wsl: "wsl",
};

/** Built-in icons a panel or a Quick access folder can be given. */
export const PanelIcons: Record<string, (size: number) => ReactNode> = {
    folder: (size) => <FolderIcon size={size}/>,
    home: (size) => <HomeIcon size={size}/>,
    desktop: (size) => <DesktopIcon size={size}/>,
    documents: (size) => <DocumentsIcon size={size}/>,
    downloads: (size) => <DownloadsIcon size={size}/>,
    pictures: (size) => <PicturesIcon size={size}/>,
    music: (size) => <MusicIcon size={size}/>,
    videos: (size) => <VideosIcon size={size}/>,
    drive: (size) => <DriveIcon size={size}/>,
    image: (size) => <ImageIcon size={size}/>,
    video: (size) => <VideoIcon size={size}/>,
    audio: (size) => <AudioIcon size={size}/>,
    text: (size) => <TextIcon size={size}/>,
    code: (size) => <CodeIcon size={size}/>,
    clock: (size) => <ClockIcon size={size}/>,
    star: (size) => <StarIcon size={size}/>,
    file: (size) => <FileIcon size={size}/>,
    archive: (size) => <ArchiveIcon size={size}/>,
    pdf: (size) => <PdfIcon size={size}/>,
    executable: (size) => <ExecutableIcon size={size}/>,
    font: (size) => <FontIcon size={size}/>,
    database: (size) => <DatabaseIcon size={size}/>,
    config: (size) => <ConfigIcon size={size}/>,
    spreadsheet: (size) => <SpreadsheetIcon size={size}/>,
    presentation: (size) => <PresentationIcon size={size}/>,
    document: (size) => <DocumentIcon size={size}/>,
    app: (size) => <AppIcon size={size}/>,
    gear: (size) => <GearIcon size={size}/>,
    pin: (size) => <PinIcon size={size}/>,
    trash: (size) => <TrashIcon size={size}/>,
    overview: (size) => <OverviewIcon size={size}/>,
    book: (size) => <BookIcon size={size}/>,
    briefcase: (size) => <BriefcaseIcon size={size}/>,
    cloud: (size) => <CloudIcon size={size}/>,
    gamepad: (size) => <GamepadIcon size={size}/>,
    camera: (size) => <CameraIcon size={size}/>,
    terminal: (size) => <TerminalIcon size={size}/>,
    server: (size) => <ServerIcon size={size}/>,
    package: (size) => <PackageIcon size={size}/>,
    globe: (size) => <GlobeIcon size={size}/>,
    heart: (size) => <HeartIcon size={size}/>,
    share: (size) => <ServerIcon size={size}/>,
    favorites: (size) => <HeartIcon size={size}/>,
    network: (size) => <GlobeIcon size={size}/>,
    wsl: (size) => <TerminalIcon size={size}/>,
};

/** True for an id an older build saved as a home panel; it is a folder panel on the user's home now. */
function isLegacyHome(id: string): boolean {
    return id.split(":")[0] === LegacyHomeKind;
}

/** The kind of a panel id: "quick", "quick:2", "folder:D:\x". */
export function kindOfPanel(id: string): PanelKind {
    if (id.startsWith("folder:") || isLegacyHome(id)) return "folder";

    return id.split(":")[0] as PanelKind;
}

/** Every panel, in order, with its title, view, icon and pin state filled in. */
export function buildPanels(settings: AppSettings | null, homePath = ""): Panel[] {
    const stored = settings?.overviewPanels;
    const hidden = settings?.overviewHidden ?? [];
    const source = stored ?? DefaultPanels;
    // A stored list is the whole truth: deleting a default panel has to keep it deleted.
    const ids = [...new Set(source)].filter((id) => !hidden.includes(id)
        && (id.startsWith("folder:") || isLegacyHome(id)
            || KnownPanels.some((base) => id === base || id.startsWith(`${base}:`))));
    const titles = settings?.overviewTitles ?? {};
    const views = settings?.overviewViews ?? {};
    const icons = settings?.overviewIcons ?? {};
    // Quick access, frequent folders, recent folders and the drives are in the sidebar by default.
    const pinned = settings?.overviewPinned ?? ["quick", "frequent", "recent", "drives"];

    return ids.map((id) => {
        const kind = kindOfPanel(id);

        return {
            id,
            kind,
            // A panel saved under the home kind keeps its place in the layout and points at the
            // user's home folder, which is exactly where that kind used to read.
            path: kind === "folder"
                ? isLegacyHome(id) ? homePath || undefined : id.slice("folder:".length)
                : undefined,
            places: kind === "quick" && id !== "quick" ? settings?.panelPlaces?.[id] ?? [] : undefined,
            title: titles[id] ?? defaultTitle(id, kind),
            view: views[id] === "grid" ? "grid" : views[id] === "list" ? "list" : (kind === "quick" ? "grid" : "list"),
            icon: icons[id],
            pinned: pinned.includes(id),
        };
    });
}

/** The title a panel falls back to when the user has not renamed it. */
function defaultTitle(id: string, kind: PanelKind): string {
    if (isLegacyHome(id)) return "home";
    if (kind === "folder") return baseName(id.slice("folder:".length)) || id;

    return `${DefaultTitles[kind] ?? kind}${suffix(id)}`;
}

/** "quick:2" → " 2", so the second block is told apart from the first. */
function suffix(id: string): string {
    const parts = id.split(":");
    return parts.length > 1 ? ` ${parts[1]}` : "";
}

/**
 * The folders one Quick access panel shows. The overview draws them as cards or rows and the
 * sidebar as rail entries, but which folders a panel holds is the same question in both, so the
 * answer lives here once. The factory "quick" panel uses the global places.
 */
export function quickItems(panel: Panel, places: Place[], settings: AppSettings | null): Place[] {
    if (panel.id === "quick")
        return places;

    return (panel.places ?? []).map((path) => {
        const known = places.find((place) => samePath(place.path, path));

        return {
            name: settings?.placeNames?.[path] ?? known?.name ?? (baseName(path) || path),
            path,
            kind: "folder",
            icon: known?.icon ?? settings?.placeIcons?.[path] ?? null,
        };
    });
}

/** A panel's icon, which the sidebar shows too. */
export function PanelGlyph({panel, size = 16}: { panel: Pick<Panel, "icon" | "kind">; size?: number }) {
    const custom = panel.icon?.startsWith("file:") ? panel.icon.slice(5) : null;
    const image = useIconFile(custom);

    if (image) return <img alt="" src={image} style={{width: size, height: size, objectFit: "contain"}}/>;

    const builtin = panel.icon ? PanelIcons[panel.icon] : undefined;
    if (builtin) return <>{builtin(size)}</>;

    switch (panel.kind) {
        case "quick":
            return <FolderIcon size={size}/>;
        case "recent":
            return <ClockIcon size={size}/>;
        case "frequent":
            return <StarIcon size={size}/>;
        case "drives":
            return <DriveIcon size={size}/>;
        case "share":
            return <ServerIcon size={size}/>;
        case "favorites":
            return <HeartIcon size={size}/>;
        case "network":
            return <GlobeIcon size={size}/>;
        case "cloud":
            return <CloudIcon size={size}/>;
        case "wsl":
            return <TerminalIcon size={size}/>;
        default:
            return <FolderIcon size={size}/>;
    }
}
