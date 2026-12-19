import {
    type CSSProperties,
    type DragEvent,
    type MouseEvent,
    useEffect,
    useRef,
    useState
} from "react";
import styled, {css} from "styled-components";
import {
    type Drive,
    listPlaces,
    openFile,
    type Place,
    type RecentEntry,
    renameDrive,
} from "../api/files";
import {type AppSettings, configDefaults, getSettings, saveSettings} from "../api/settings";
import {type PageFind, useTextSearch} from "../ui/textSearch";
import {toolbarSurface} from "../ui/panel";
import {Notice} from "../ui/atoms";
import {requestFile, requestFolder} from "../folder-picker";
import {useMediaUrl} from "../api/icons";
import {Native, type ResolvedTheme, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {CheckIcon, CrossIcon, MenuIcon, PencilIcon, PlusIcon, RefreshIcon, VideoIcon} from "./Icons";
import {BuiltinBanners, builtInUrl, BuiltInVideos, isBuiltInVideo} from "../backgrounds/concepts";
import {setSelectionMenu, useSelectionMenuGroup} from "../ui/selectionMenu";
import {useDragResize} from "../ui/dragResize";
import {copyPaths} from "../api/operations";
import {defaultShortcuts} from "../shortcuts";
import {type ArchiveExtractOptions, FileMenu, type FileMenuTarget} from "./FileMenu";
import type {ContextMenuItem} from "./ContextMenu";
import {isRemoteUrl, plural, samePath} from "../utils/format";
import {isLocalStorage} from "./StorageGlyph";
import type {Panel, PanelSizes, ViewMode} from "../panels/types";
import {buildPanels} from "../panels/layout";
import {
    AddablePanelsFor,
    DefaultPanelsFor,
    KnownPanelsFor,
    panelAvailableOn,
    type PanelKind,
} from "../panels/registry";
import {defaultPanelSizes, readPanelSizes, writePanelSizes} from "../panels/sizes";
import {
    OverviewPanelContext,
    type OverviewPanelContextValue,
    type DriveRenameState,
    type IconEditorState,
    type PlaceRenameState,
} from "./overview/context";
import {PanelFrame} from "./overview/PanelFrame";
import {AddMenu, Ghost, IconButton, PanelMenu, PanelMenuItem, Panels} from "./overview/styles";

interface OverviewViewProps {
    places: Place[];
    drives: Drive[];
    recent: RecentEntry[];
    recentLimit: number;
    homePath: string;
    /** The host platform; the Windows share sheet has no Linux equivalent. */
    platform?: string;
    /** Bumped when the recent or frequent history is cleared, so those panels reload. */
    historyVersion: number;
    onOpen: (path: string, newTab?: boolean) => void;
    onPlacesChanged: (places: Place[]) => void;
    onRecentCleared: () => void;
    onLayoutChanged?: () => void;
    onHistoryChanged?: () => void;
    /** Called after a volume label was written, so the drive lists show the new name. */
    onDrivesChanged?: () => void;
    /** Bumped when the hidden-files override changes, so folder panels read again. */
    visibilityVersion?: number;
    /** Text to narrow the panels to; matching panels stay and are highlighted. */
    find?: PageFind | null;
    /** Reports how many panels matched, for the find bar's counter. */
    onSearchMatches?: (count: number) => void;
    /** The picker shows the overview as a browsing page, without the layout editor. */
    readOnly?: boolean;
    /** The picker chooses a card or a panel entry instead of opening it. */
    onPick?: (path: string) => void;
    /**
     * A card is selected for the footer instead of opened, which is what the picker wants in both
     * of its modes: one click selects, two clicks enter the folder.
     */
    selectCards?: boolean;
    /** Reports a selected entry from a folder panel, so the picker's footer can use it. */
    onSelectionChange?: (paths: string[]) => void;
    /** Adds an entry to the file tray, like the file browser's menu. */
    onAddToTray?: (paths: string[]) => void;
    /** Pins an entry to the Favorites panel from the overview's own context menu. */
    onAddFavorite?: (paths: string[]) => void;
    /** Removes an entry from Favorites when it is already pinned. */
    onRemoveFavorite?: (paths: string[]) => void;
    /** Normalized favorite paths, so the menu can pick Add or Remove. */
    favoritePaths?: string[];
    /** Extracts the archives selected in a folder panel. */
    onExtractArchive?: (paths: string[], options: ArchiveExtractOptions) => void;
    onOpenAsArchive?: (path: string) => void;
    onAddToStartMenu?: (path: string, scope: "user" | "machine", pin: boolean) => void;
    /** Bumped when the app reloaded settings, so the favorites (and layout) stay in step. */
    settingsVersion?: number;
    /** Which palette the artwork matches. */
    theme: ResolvedTheme;
}

function BannerThumb({source, poster, theme}: { source: string; poster?: string; theme: ResolvedTheme }) {
    const remote = isRemoteUrl(source);
    const extension = source.split(/[?#]/)[0].split(".").pop()?.toLowerCase() ?? "";
    const file = source.startsWith("builtin:") || remote ? null : source;
    const media = useMediaUrl(file, 0, extension ? `.${extension}` : "");
    const src = poster ?? builtInUrl(source, theme) ?? (remote ? source : media);
    const video = !poster && ["mp4", "webm", "mkv", "mov", "m4v", "ogv"].includes(extension);

    if (!src) return null;
    return video
        ? <video autoPlay loop muted playsInline src={src}/>
        : <img alt="" src={src}/>;
}

interface BannerFramingProps {
    source: string;
    video: boolean;
    height: number;
    offset: number;
    onCancel: () => void;
    onSave: (offset: number) => void;
}

/** Shows the whole image and a frame the user can slide to choose the banner's visible part. */
function BannerFraming({source, video, height, offset, onCancel, onSave}: BannerFramingProps) {
    const t = useTranslation();
    const media = useRef<HTMLImageElement | HTMLVideoElement | null>(null);
    const initialized = useRef(false);
    const [natural, setNatural] = useState<{ width: number; height: number } | null>(null);
    const [display, setDisplay] = useState<{ width: number; height: number } | null>(null);
    const [top, setTop] = useState(0);

    const measure = () => {
        const element = media.current;
        if (!element) return;

        const width = element instanceof HTMLVideoElement ? element.videoWidth : element.naturalWidth;
        const height = element instanceof HTMLVideoElement ? element.videoHeight : element.naturalHeight;
        const rect = element.getBoundingClientRect();

        // The bundled concepts are SVG data URLs and report a tiny intrinsic size; their real
        // design space is 1920x1080.
        if (source.startsWith("data:image/svg"))
            setNatural({width: 1920, height: 1080});
        else if (width > 0 && height > 0)
            setNatural({width, height});

        if (rect.width > 0 && rect.height > 0)
            setDisplay({width: rect.width, height: rect.height});
    };

    const frameHeight = display && natural
        ? Math.min(display.height, height * (display.width / natural.width))
        : 0;
    const maxTop = Math.max(0, (display?.height ?? 0) - frameHeight);

    useEffect(() => {
        if (!display || !natural || initialized.current) return;

        initialized.current = true;
        setTop(Math.min(maxTop, Math.max(0, offset * maxTop)));
    }, [display, natural, maxTop, offset]);

    useEffect(() => {
        const onResize = () => measure();
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    // Cached images and SVG data URLs can finish before the load handler is attached.
    useEffect(() => {
        const frame = window.requestAnimationFrame(measure);
        return () => window.cancelAnimationFrame(frame);
    }, [source, video]);

    const frameDrag = useDragResize({axis: "y", min: 0, max: maxTop, value: top, onChange: setTop});

    return (
        <FramingOverlay onPointerDown={(event) => {
            if (event.target === event.currentTarget) onCancel();
        }}>
            <FramingPanel>
                <FramingHead>
                    <span>{t("adjust_banner_framing")}</span>
                    <CloseButton onClick={onCancel} title={t("cancel")} type="button">
                        <CrossIcon size={12}/>
                    </CloseButton>
                </FramingHead>
                <FramingHint>{t("drag_the_frame_to_choose_the_visible_part")}</FramingHint>

                <FramingStage>
                    {video
                        ? <video
                            muted
                            onLoadedMetadata={(event) => {
                                measure();
                                event.currentTarget.currentTime = Math.min(0.1, event.currentTarget.duration || 0);
                            }}
                            playsInline
                            preload="metadata"
                            ref={(element) => {
                                media.current = element;
                            }}
                            src={source}
                        />
                        : <img
                            alt=""
                            draggable={false}
                            onLoad={measure}
                            ref={(element) => {
                                media.current = element;
                            }}
                            src={source}
                        />}
                    {frameHeight > 0 && (
                        <FramingWindow
                            onPointerCancel={frameDrag.onPointerCancel}
                            onPointerDown={frameDrag.onPointerDown}
                            onPointerMove={frameDrag.onPointerMove}
                            onPointerUp={frameDrag.onPointerUp}
                            style={{height: frameHeight, top}}
                        >
                            <FramingGrip/>
                        </FramingWindow>
                    )}
                </FramingStage>

                <FramingActions>
                    <Button onClick={onCancel} type="button">{t("cancel")}</Button>
                    <Button
                        $primary
                        onClick={() => onSave(maxTop > 0 ? top / maxTop : offset)}
                        type="button"
                    >
                        {t("save")}
                    </Button>
                </FramingActions>
            </FramingPanel>
        </FramingOverlay>
    );
}

/** How far the panels rise into the banner, so the fade has no visible seam. */
const BannerOverlap = 150;

/** Extra room above and below the artwork, so it can move without exposing an edge. */
const BannerSlack = 120;

/** How far below the frame the artwork keeps dissolving into the page. */
const BannerFade = 200;

const Page = styled.div<{ $flush?: boolean }>`
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    /* With a banner, the page starts at the window edge so the artwork also fills the gutter the
       floating sidebar rail leaves on the left; the extra padding keeps the panels where they are. */
    margin-left: ${({$flush}) => $flush ? "-68px" : "0"};
    padding: ${({$flush}) => $flush ? "0 26px 34px 94px" : "14px 26px 34px"};
`;

const Banner = styled.div`
    position: relative;
    margin: 0 -26px 0 -94px;
    /* The artwork continues past the frame and dissolves there, so nothing is clipped at the
       bottom edge and there is no line where the picture ends and the page begins. */
    overflow: visible;
    background: transparent;
`;

const BannerArt = styled.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(100% + ${BannerFade}px);
    overflow: hidden;
    pointer-events: none;
    /* Opaque for the whole frame, then a long fade over the extra strip. The stops use the frame
       height, not a percentage, so a tall banner never fades inside its own picture. */
    -webkit-mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${BannerFade}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(BannerFade * 0.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(BannerFade * 0.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(BannerFade * 0.18)}px),
    transparent 100%);
    mask-image: linear-gradient(to bottom,
    #000 0,
    #000 calc(100% - ${BannerFade}px),
    rgba(0, 0, 0, 0.88) calc(100% - ${Math.round(BannerFade * 0.72)}px),
    rgba(0, 0, 0, 0.56) calc(100% - ${Math.round(BannerFade * 0.44)}px),
    rgba(0, 0, 0, 0.24) calc(100% - ${Math.round(BannerFade * 0.18)}px),
    transparent 100%);

    img,
    video {
        position: absolute;
        top: 0;
        left: 50%;
        width: var(--banner-image-width, 100%);
        max-width: none;
        height: auto;
        display: block;
        transform-origin: center top;
        /* A slow upward drift plus a slight zoom keeps the picture moving even when the crop has
           no spare room; the zoom guarantees the edges are never exposed. */
        transform: translate(-50%, calc(-1 * (var(--banner-image-shift, 0px) + var(--banner-progress, 0) * var(--banner-travel, 0px)))) scale(calc(1 + var(--banner-progress, 0) * 0.05));
        will-change: transform;
    }
`;

const BannerHandle = styled.div`
    position: absolute;
    right: 0;
    bottom: var(--banner-overlap, ${BannerOverlap}px);
    left: 0;
    z-index: 5;
    display: grid;
    place-items: center;
    height: 14px;
    cursor: row-resize;
    background: transparent;

    /* A small centred grip; a full-width bar reads as a separator line. */

    &::before {
        content: "";
        width: 88px;
        height: 3px;
        border-radius: 999px;
        background: rgba(var(--accent-rgb), 0.35);
        transition: background 120ms ease;
    }

    &:hover::before {
        background: rgba(var(--accent-rgb), 0.7);
    }
`;

const Content = styled.div<{ $offset?: number }>`
    position: relative;
    z-index: 2;
    margin-top: ${({$offset}) => $offset ? `${$offset}px` : "0"};
`;

const BannerPanel = styled.section`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
    padding: 10px 12px 14px;
    /* A soft glass band: a bordered card here would draw a full-width line across the fading art. */
    background: linear-gradient(to bottom,
    rgba(var(--bg-rgb), 0) 0%,
    rgba(var(--bg-rgb), 0.38) 18%,
    rgba(var(--bg-rgb), 0.38) 82%,
    rgba(var(--bg-rgb), 0) 100%);
    backdrop-filter: blur(8px);
`;

const BannerPanelHead = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;

const BannerPanelTitle = styled.span`
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 600;
`;

const BannerChoices = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`;

const BannerUrlRow = styled.div`
    display: flex;
    gap: 6px;
    align-items: center;
`;

const BannerUrlInput = styled.input`
    flex: 1;
    min-width: 0;
    height: 28px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }

    &::placeholder {
        color: var(--text-muted);
    }
`;

const BannerUrlButton = styled.button`
    height: 28px;
    padding: 0 12px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: rgba(var(--accent-rgb), 0.12);
    color: var(--text-primary);
    font: inherit;
    font-size: 10.5px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.22);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`;

const BannerItem = styled.div`
    position: relative;
    width: 132px;
    height: 72px;
`;

const BannerChoice = styled.button<{ $active: boolean }>`
    width: 100%;
    height: 100%;
    padding: 0;
    overflow: hidden;
    border: 1px solid ${({$active}) => $active ? "var(--border-color-focus)" : "var(--border-color)"};
    border-radius: var(--radius-sm);
    background: var(--bg-secondary);
    box-shadow: ${({$active}) => $active ? "0 0 0 2px rgba(var(--accent-rgb), 0.25)" : "none"};
    cursor: pointer;

    img,
    video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
`;

/** The remove badge on a banner the user added; built-in banners do not get one. */
const BannerRemove = styled.button`
    position: absolute;
    top: 4px;
    right: 4px;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.24);
    border-radius: 50%;
    background: rgba(6, 8, 16, 0.78);
    color: #fff;
    cursor: pointer;

    &:hover {
        border-color: #e81123;
        background: #e81123;
    }
`;

const PlayBadge = styled.span`
    position: absolute;
    right: 5px;
    bottom: 4px;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(6, 8, 16, 0.66);
    color: #fff;
`;

const NoBanner = styled.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 10.5px;
`;

const FramingOverlay = styled.div`
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    backdrop-filter: blur(6px);
`;

const FramingPanel = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(960px, 94vw);
    max-height: 92vh;
    overflow-y: auto;
    padding: 16px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    box-shadow: var(--accent-glow);
`;

const FramingHead = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
`;

const FramingHint = styled.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 11px;
`;

const FramingStage = styled.div`
    position: relative;
    align-self: center;
    width: 100%;
    overflow: hidden;
    border-radius: var(--radius-sm);
    background: var(--bg-media);

    img,
    video {
        display: block;
        width: 100%;
        height: auto;
        user-select: none;
        pointer-events: none;
    }
`;

const FramingWindow = styled.div`
    position: absolute;
    right: 0;
    left: 0;
    border-top: 2px solid var(--accent-primary);
    border-bottom: 2px solid var(--accent-primary);
    box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.55);
    cursor: grab;
    touch-action: none;

    &:active {
        cursor: grabbing;
    }
`;

const FramingGrip = styled.span`
    position: absolute;
    top: 50%;
    left: 50%;
    width: 72px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    background: var(--accent-primary);
    box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
`;

const FramingActions = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`;

const Button = styled.button<{ $primary?: boolean }>`
    padding: 6px 12px;
    border: 1px solid ${({$primary}) => $primary ? "var(--border-color-focus)" : "var(--border-color)"};
    border-radius: var(--radius-sm);
    background: ${({$primary}) => $primary ? "rgba(var(--accent-rgb), 0.18)" : "transparent"};
    color: ${({$primary}) => $primary ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-focus);
        color: var(--text-primary);
    }
`;

const CloseButton = styled.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

const AddBanner = styled.button`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    width: 132px;
    height: 72px;
    border: 1px dashed var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-focus);
        color: var(--text-primary);
    }
`;
/**
 * Where the overview's own controls sit while the banner is on. The page toolbar floats over the
 * artwork as a card now, so these controls start below that band instead of underneath it: the
 * 8px of page above the card, the 52px card itself and the 8px of page under it.
 */
const OverlayToolbarTop = 68;

const Toolbar = styled.div<{ $overlay?: boolean }>`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    flex-wrap: wrap;

    ${({$overlay}) => $overlay
            ? css`
            position: absolute;
            z-index: 10;
            top: ${OverlayToolbarTop}px;
            right: 18px;
            padding: 4px;
            ${toolbarSurface}
        `
            : "padding-bottom: 14px;"}
`;

const Segmented = styled.div`
    display: flex;
    padding: 2px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`;

const Segment = styled.button<{ $active: boolean }>`
    width: 24px;
    padding: 2px 0;
    border: 0;
    border-radius: 4px;
    background: ${({$active}) => $active ? "rgba(var(--accent-secondary-rgb), 0.22)" : "transparent"};
    color: ${({$active}) => $active ? "var(--text-primary)" : "var(--text-muted)"};
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`;

/** The warning above the cards keeps a line of air below it, so the page does not run into it. */
const DriveNotice = styled(Notice)`
    margin-bottom: 12px;
`;
export function OverviewView({
                                 theme,
                                 places,
                                 drives,
                                 recent,
                                 recentLimit,
                                 homePath,
                                 historyVersion,
                                 onOpen,
                                 onPlacesChanged,
                                 onRecentCleared,
                                 onLayoutChanged,
                                 onHistoryChanged,
                                 onDrivesChanged,
                                 visibilityVersion = 0,
                                 find,
                                 onSearchMatches,
                                 readOnly = false,
                                 onPick,
                                 selectCards = false,
                                 onSelectionChange,
                                 onAddToTray,
                                 onAddFavorite,
                                 onRemoveFavorite,
                                 favoritePaths,
                                 onExtractArchive,
                             onOpenAsArchive,
                             onAddToStartMenu,
                                 settingsVersion = 0,
                                 platform,
                             }: OverviewViewProps) {
    const t = useTranslation();
    const [editing, setEditing] = useState(false);
    const [settings, setSettings] = useState<AppSettings | null>(null);
    const bannerPath = settings?.overviewBanner ?? null;
    const bannerBuiltin = bannerPath?.startsWith("builtin:") ?? false;
    const bannerRemote = bannerPath?.startsWith("url:")
        ? bannerPath.slice(4)
        : isRemoteUrl(bannerPath) ? bannerPath! : null;
    const bannerFile = bannerBuiltin || bannerRemote ? "" : bannerPath ?? "";
    const bannerExtension = bannerBuiltin
        ? ""
        : bannerRemote
            ? bannerRemote.split(/[?#]/)[0].split(".").pop()?.toLowerCase() ?? ""
            : bannerFile.split(/[?#]/)[0].split(".").pop()?.toLowerCase() ?? "";
    const bannerVideo = bannerBuiltin
        ? isBuiltInVideo(bannerPath!)
        : ["mp4", "webm", "mkv", "mov", "m4v", "ogv"].includes(bannerExtension);
    const bannerMedia = useMediaUrl(bannerFile.length > 0 ? bannerFile : null, 0,
        bannerExtension ? `.${bannerExtension}` : "");
    const bannerSource = bannerPath ? builtInUrl(bannerPath, theme) ?? bannerRemote ?? bannerMedia : null;
    const [bannerUrl, setBannerUrl] = useState("");
    const [iconEditor, setIconEditor] = useState<IconEditorState | null>(null);
    const [addOpen, setAddOpen] = useState(false);
    const [driveRename, setDriveRename] = useState<DriveRenameState | null>(null);
    const [placeRename, setPlaceRename] = useState<PlaceRenameState | null>(null);
    const [driveNotice, setDriveNotice] = useState<string | null>(null);
    const [selectedPath, setSelectedPath] = useState<string | null>(null);
    const [selectedTarget, setSelectedTarget] = useState<{ path: string; isDirectory: boolean } | null>(null);
    // A panel's sizes belong to the block on this page, not to the folder it happens to show, so
    // they are kept in the window's own state rather than in the settings the host stores.
    const [panelSizes, setPanelSizes] = useState<Record<string, PanelSizes>>(readPanelSizes);
    const selectionMenu = useSelectionMenuGroup("overview");
    const [menu, setMenu] = useState<{
        x: number; y: number; target: FileMenuTarget; extraItems?: ContextMenuItem[];
    } | null>(null);
    const [bannerDraft, setBannerDraft] = useState<number | null>(null);
    const pageRef = useRef<HTMLDivElement | null>(null);
    const bannerRef = useRef<HTMLDivElement | null>(null);
    const bannerImageRef = useRef<HTMLImageElement | null>(null);
    const bannerHeight = bannerDraft ?? settings?.overviewBannerHeight ?? configDefaults().overviewBannerHeight;
    const [bannerWidth, setBannerWidth] = useState(0);
    const [mediaSize, setMediaSize] = useState<{ width: number; height: number } | null>(null);
    const bannerOffset = Math.min(1, Math.max(0, settings?.overviewBannerOffset ?? configDefaults().overviewBannerOffset));
    // The artwork is rendered at the banner's width. When that leaves too little vertical room to
    // drift, it is widened (up to 2.6x) so there is always slack above and below the visible
    // window; the slow zoom covers the rare image that is still too short.
    const bannerWindow = bannerHeight + BannerFade;
    const naturalHeight = mediaSize && bannerWidth > 0
        ? mediaSize.height * (bannerWidth / mediaSize.width)
        : bannerWindow;
    const bannerScale = naturalHeight > 0 && naturalHeight < bannerWindow + BannerSlack * 2
        ? (bannerWindow + BannerSlack * 2) / naturalHeight
        : 1;
    const bannerImageWidth = Math.max(1, Math.round(bannerWidth * bannerScale));
    const bannerSpare = Math.max(0, naturalHeight * bannerScale - bannerWindow);
    const bannerTravel = Math.min(BannerSlack, bannerSpare / 2, Math.max(20, bannerHeight * 0.42));
    const bannerShift = bannerTravel + bannerOffset * Math.max(0, bannerSpare - bannerTravel * 2);
    // Panel titles sit just below the banner's bottom edge. The artwork already keeps fading
    // below the frame, so a small gap reads as part of the picture instead of a hard cut.
    const bannerOverlap = 0;
    const bannerPanelOffset = 100;
    const [framing, setFraming] = useState(false);

    /** In the picker, a card selects for the footer instead of opening a tab. */
    const pickCard = (path: string, isDirectory = false): boolean => {
        if (!selectCards)
            return false;

        setSelectedPath(path);
        setSelectedTarget({path, isDirectory});
        onSelectionChange?.([path]);
        return true;
    };

    const openCardMenu = (event: MouseEvent<HTMLElement>, path: string, isDirectory: boolean,
                          extraItems?: ContextMenuItem[]) => {
        event.preventDefault();
        event.stopPropagation();
        setSelectedPath(path);
        setSelectedTarget({path, isDirectory});
        setMenu({x: event.clientX, y: event.clientY, target: {path, isDirectory}, extraItems});
    };

    useEffect(() => {
        setSelectionMenu("overview", selectedTarget
            ? (x, y) => setMenu({x, y, target: selectedTarget})
            : null);
        return () => setSelectionMenu("overview", null);
    }, [selectedTarget]);

    const openMenuTarget = (path: string, newTab?: boolean) => onOpen(path, newTab);

    useEffect(() => {
        void getSettings().then(setSettings, () => setSettings(null));
    }, [settingsVersion]);

    // The panel sizes are the interface's own, so they are written as they change instead of being
    // saved with the layout: dragging a slider must not rewrite the settings the host keeps.
    useEffect(() => {
        writePanelSizes(panelSizes);
    }, [panelSizes]);

    // Scroll-linked banner motion. Updating a CSS variable avoids re-rendering the whole overview
    // for every wheel tick, while the banner and its media still move on the same frame as the page.
    useEffect(() => {
        const page = pageRef.current;
        if (!page) return;

        let frame = 0;
        const update = () => {
            frame = 0;
            // The motion follows the whole page: on a long overview it keeps drifting until the
            // user actually reaches the end, instead of stopping after one banner height.
            const range = Math.max(page.scrollHeight - page.clientHeight, 1);
            const progress = Math.min(Math.max(page.scrollTop / range, 0), 1);
            page.style.setProperty("--banner-progress", `${progress}`);
        };
        const onScroll = () => {
            if (frame === 0) frame = window.requestAnimationFrame(update);
        };

        page.addEventListener("scroll", onScroll, {passive: true});
        update();
        return () => {
            page.removeEventListener("scroll", onScroll);
            if (frame !== 0) window.cancelAnimationFrame(frame);
        };
    }, []);

    // A new banner has its own natural size; the old crop cannot be reused until it loads.
    useEffect(() => {
        if (bannerBuiltin && !bannerVideo) {
            // Bundled concepts are SVG data URLs; they report a tiny default intrinsic size and
            // their load event may already have fired before React attached the handler.
            setMediaSize({width: 1920, height: 1080});
            return;
        }

        setMediaSize(null);
        const image = bannerImageRef.current;
        if (image?.complete && image.naturalWidth > 0)
            setMediaSize({width: image.naturalWidth, height: image.naturalHeight});
    }, [bannerPath, bannerBuiltin, bannerVideo]);

    // The image is rendered at the banner's width, so its spare vertical room decides how far it
    // can move without exposing an edge.
    useEffect(() => {
        const element = bannerRef.current;
        if (!element) return;

        const update = () => setBannerWidth(element.clientWidth);
        update();

        const observer = new ResizeObserver(update);
        observer.observe(element);
        return () => observer.disconnect();
    }, [settings?.overviewBanner]);

    // Any click outside an open icon list closes it, the way a menu should.
    useEffect(() => {
        if (!iconEditor) return;

        const close = () => setIconEditor(null);
        const closeOnPointer = (event: PointerEvent) => {
            const target = event.target as Element | null;
            if (target?.closest("[data-icon-menu]")) return;
            setIconEditor(null);
        };

        window.addEventListener("pointerdown", closeOnPointer);
        window.addEventListener("blur", close);
        window.addEventListener("resize", close);
        document.addEventListener("scroll", close, true);
        return () => {
            window.removeEventListener("pointerdown", closeOnPointer);
            window.removeEventListener("blur", close);
            window.removeEventListener("resize", close);
            document.removeEventListener("scroll", close, true);
        };
    }, [iconEditor]);

    // The add-panel menu behaves the same way.
    useEffect(() => {
        if (!addOpen) return;

        const close = () => setAddOpen(false);
        window.addEventListener("pointerdown", close);
        window.addEventListener("blur", close);
        return () => {
            window.removeEventListener("pointerdown", close);
            window.removeEventListener("blur", close);
        };
    }, [addOpen]);

    const panels = buildPanels(settings, homePath, platform);
    const ids = panels.map((panel) => panel.id);
    const panelsRef = useRef<HTMLDivElement | null>(null);
    const isPlaceIconOpen = (path: string) => iconEditor?.kind === "place" && iconEditor.id === path;

    // The overview watches every folder it shows; the host unions this with the file tabs and the
    // sidebar, so leaving the page no longer replaces the folders they watch.
    useEffect(() => {
        if (!Native.available) return;

        const paths = panels
            .filter((panel) => panel.kind === "folder")
            .map((panel) => panel.path ?? homePath)
            .filter((path) => path.length > 0);

        Native.send({type: "fs.watch", payload: {paths, owner: "overview"}});

        return () => Native.send({type: "fs.watch", payload: {paths: [], owner: "overview"}});
    }, [panels.map((panel) => panel.path ?? panel.id).join("|"), homePath]);

    // The shared page search highlights matches and dims or hides panels without any.
    useTextSearch(panelsRef, find ?? null, "section", onSearchMatches ?? (() => undefined),
        [recent.length, places.length, drives.length, visibilityVersion]);

    const setPlaceIcon = async (path: string, icon: string | null) => {
        const icons = {...settings?.placeIcons};

        if (icon) icons[path] = icon;
        else delete icons[path];

        setIconEditor(null);
        await save({placeIcons: icons});
        onPlacesChanged(await listPlaces());
    };

    /** Renames a folder in any Quick access panel; the name is stored by path for the path bar too. */
    const renamePlaceName = async (path: string, name: string) => {
        const names = {...settings?.placeNames};
        const trimmed = name.trim();

        if (trimmed.length > 0) names[path] = trimmed;
        else delete names[path];

        setPlaceRename(null);
        await save({placeNames: names});
        onPlacesChanged(await listPlaces());
    };

    /** Starts a drive rename in place: the name itself becomes the editor. */
    const startDriveRename = (drive: Drive) => {
        if (!isLocalStorage(drive))
            return;

        setDriveNotice(null);
        setDriveRename({drive, label: drive.label || "Local Disk"});
    };

    /** Writes the label straight back to Windows; access denied means it needs elevation. */
    const applyDriveRename = async () => {
        if (!driveRename) return;

        const {drive, label} = driveRename;
        setDriveRename(null);

        const result = await renameDrive(drive.name, label.trim());

        if (result.ok) {
            setDriveNotice(null);
            onDrivesChanged?.();
            return;
        }

        setDriveNotice(result.needsAdmin
            ? "Windows needs administrator rights to rename a volume. Restart the app as administrator and try again."
            : result.error ?? "Windows refused the volume label.");
    };

    const columns = settings?.overviewColumns ?? configDefaults().overviewColumns;

    const save = async (patch: Partial<AppSettings>) => {
        if (!settings) return;

        // The panel list is the whole truth now: one delete removes a panel for good. Writing it on
        // every change also migrates ids that older versions only hid and records the catalog this
        // build knows, so a later upgrade can tell new default panels from ones the user deleted.
        const next = {
            ...settings,
            ...patch,
            overviewPanels: patch.overviewPanels ?? ids,
            overviewHidden: [],
            overviewPanelCatalog: [...KnownPanelsFor(platform)],
        };
        setSettings(await saveSettings(next));
        onLayoutChanged?.();
    };

    /** Puts every panel back the way the app ships them, contents included. */
    const restorePanels = async () => {
        // Layout settings alone would leave the panels looking restored while still holding the
        // user's own Quick access folders, renamed entries and favourites.
        await save({
            overviewPanels: [...DefaultPanelsFor(platform)],
            overviewTitles: null,
            overviewViews: null,
            overviewIcons: null,
            overviewPinned: null,
            panelPlaces: null,
            quickAccess: null,
            placeNames: null,
            placeIcons: null,
            favorites: [],
        });
        onPlacesChanged(await listPlaces());
        setEditing(false);
        // The panels start as the app ships them, so their own sizes go with the rest of the layout.
        setPanelSizes({});
    };

    const chooseBanner = async () => {
        const file = await requestFile([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif",
            ".mp4", ".webm", ".mkv", ".mov", ".m4v"]);
        if (!file) return;

        const banners = settings?.overviewBanners ?? [];
        await save({
            overviewBanner: file,
            overviewBanners: banners.includes(file) ? banners : [...banners, file]
        });
    };

    /** Adds a banner by URL; the list keeps the raw address so the thumbnail can reuse it. */
    const addBannerUrl = async () => {
        const url = bannerUrl.trim();
        if (!settings || !isRemoteUrl(url)) return;

        const banners = settings.overviewBanners ?? [];
        setBannerUrl("");
        await save({
            overviewBanner: `url:${url}`,
            overviewBanners: banners.includes(url) ? banners : [...banners, url],
        });
    };

    // An empty value records an explicit "No banner"; null or missing falls back to the default banner.
    const removeBanner = () => void save({overviewBanner: ""});

    /** Deletes one of the user's own banner files, clearing the banner when it was the active one. */
    const removeCustomBanner = (path: string) => void save({
        overviewBanners: (settings?.overviewBanners ?? []).filter((item) => item !== path),
        ...(settings?.overviewBanner === path || settings?.overviewBanner === `url:${path}`
            ? {overviewBanner: ""}
            : {}),
    });

    const bannerResize = useDragResize({
        axis: "y",
        min: 120,
        max: 900,
        value: bannerHeight,
        onChange: setBannerDraft,
        onCommit: (height) => void save({overviewBannerHeight: height}),
    });

    const move = (id: string, offset: number) => {
        const index = ids.indexOf(id);
        const target = index + offset;
        if (index < 0 || target < 0 || target >= ids.length) return;

        const next = [...ids];
        [next[index], next[target]] = [next[target], next[index]];
        void save({overviewPanels: next});
    };

    const rename = (id: string, value: string) => {
        const titles = {...settings?.overviewTitles};
        const trimmed = value.trim();

        if (trimmed.length > 0) titles[id] = trimmed;
        else delete titles[id];

        void save({overviewTitles: titles});
    };

    const setView = (id: string, view: ViewMode) =>
        void save({overviewViews: {...settings?.overviewViews, [id]: view}});

    const togglePin = (id: string) => {
        // No stored list yet: start from the panels' default pin state, not from nothing.
        const pinned = settings?.overviewPinned ?? panels.filter((panel) => panel.pinned).map((panel) => panel.id);

        void save({
            overviewPinned: panels.find((panel) => panel.id === id)?.pinned
                ? pinned.filter((item) => item !== id)
                : [...pinned, id]
        });
    };

    /** Writes one panel's own list and grid sizes; they are the block's, not the folder's. */
    const setPanelSize = (id: string, patch: Partial<PanelSizes>) =>
        setPanelSizes((current) => ({...current, [id]: {...(current[id] ?? defaultPanelSizes()), ...patch}}));

    /** Drops a panel's sizes with the rest of its record, so a new block of the same id starts clean. */
    const forgetPanelSize = (id: string) => {
        setPanelSizes((current) => {
            const next = {...current};
            delete next[id];
            return next;
        });
    };

    /** Deletes the panel outright; any kind can be added again from the toolbar. */
    const remove = (id: string) => {
        setIconEditor(null);

        // Deleting a panel forgets everything that belonged to it, so a new one starts clean.
        const without = <T, >(record: Record<string, T> | null | undefined) => {
            const next = {...record};
            delete next[id];
            return next;
        };
        const pinned = settings?.overviewPinned ?? panels.filter((panel) => panel.pinned).map((panel) => panel.id);

        void save({
            overviewPanels: ids.filter((item) => item !== id),
            overviewPinned: pinned.filter((item) => item !== id),
            overviewTitles: without(settings?.overviewTitles),
            overviewViews: without(settings?.overviewViews),
            overviewIcons: without(settings?.overviewIcons),
            panelPlaces: without(settings?.panelPlaces),
        });
        forgetPanelSize(id);
    };

    const setIcon = (id: string, icon: string | null) => {
        const icons = {...settings?.overviewIcons};

        if (icon) icons[id] = icon;
        else delete icons[id];

        setIconEditor(null);
        void save({overviewIcons: icons});
    };

    /** Adds another block of a kind; "quick", "quick:2", … so each block is independent. */
    const addBlock = async (kind: PanelKind) => {
        if (!settings || !panelAvailableOn(kind, platform)) return;

        if (kind === "folder") {
            // A new folder panel starts in the user's home folder rather than at an empty path, so
            // the picker opens somewhere familiar and the panel never lands on nothing.
            const folder = await requestFolder(homePath || undefined);
            if (!folder) return;

            const id = `folder:${folder}`;
            if (!ids.includes(id)) await save({overviewPanels: [...ids, id]});
            return;
        }

        // A hand-made Quick access always starts empty; "quick" is reserved for the factory panel.
        if (kind === "quick") {
            let suffix = 2;
            while (ids.includes(`quick:${suffix}`)) suffix += 1;
            await save({overviewPanels: [...ids, `quick:${suffix}`]});
            return;
        }

        // Gaps are allowed after deleting a numbered block, so the first unused id wins.
        let id: string = kind;
        for (let suffix = 2; ids.includes(id); suffix += 1)
            id = `${kind}:${suffix}`;

        await save({overviewPanels: [...ids, id]});
    };

    /** Pins one more folder to the chosen Quick access panel. */
    const addPlace = async (panel: Panel) => {
        const folder = await requestFolder();
        if (!folder) return;

        if (panel.id === "quick") {
            await save({quickAccess: [...new Set([...places.map((place) => place.path), folder])]});
            onPlacesChanged(await listPlaces());
            return;
        }

        const current = panel.places ?? [];
        if (current.some((path) => samePath(path, folder))) return;

        await save({panelPlaces: {...settings?.panelPlaces, [panel.id]: [...current, folder]}});
    };

    /** Takes one folder out of the chosen Quick access panel. */
    const removePlace = async (panel: Panel, path: string) => {
        setIconEditor(null);

        if (panel.id === "quick") {
            await save({quickAccess: places.filter((place) => !samePath(place.path, path)).map((place) => place.path)});
            onPlacesChanged(await listPlaces());
            return;
        }

        await save({
            panelPlaces: {
                ...settings?.panelPlaces,
                [panel.id]: (panel.places ?? []).filter((item) => !samePath(item, path))
            }
        });
    };

    /** Moves one folder in a Quick access panel; dragging is only armed while the overview is edited. */
    const reorderPlace = async (panel: Panel, from: string, to: string) => {
        if (samePath(from, to)) return;

        const paths = panel.id === "quick" ? places.map((place) => place.path) : panel.places ?? [];
        const fromIndex = paths.findIndex((path) => samePath(path, from));
        const toIndex = paths.findIndex((path) => samePath(path, to));

        if (fromIndex < 0 || toIndex < 0) return;

        const next = [...paths];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);

        if (panel.id === "quick") {
            await save({quickAccess: next});
            onPlacesChanged(await listPlaces());
            return;
        }

        await save({panelPlaces: {...settings?.panelPlaces, [panel.id]: next}});
    };

    /** The drag handlers every folder in a Quick access panel shares. */
    const placeDrop = (panel: Panel, target: string) => ({
        draggable: editing,
        onDragOver: (event: DragEvent) => {
            if (!editing) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
        },
        onDragStart: (event: DragEvent) => {
            if (!editing) return;
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", target);
        },
        onDrop: (event: DragEvent) => {
            if (!editing) return;
            event.preventDefault();
            void reorderPlace(panel, event.dataTransfer.getData("text/plain"), target);
        },
    });

    const panelContext: OverviewPanelContextValue = {
        places,
        drives,
        recent,
        recentLimit,
        homePath,
        platform,
        historyVersion,
        visibilityVersion,
        settings,
        editing,
        readOnly,
        selectCards,
        selectedPath,
        panelSizes,
        iconEditor,
        placeRename,
        driveRename,
        pickCard,
        openCardMenu,
        save,
        onOpen,
        onSelectionChange,
        onPick,
        onRecentCleared,
        onHistoryChanged,
        onPlacesChanged,
        setIconEditor,
        isPlaceIconOpen,
        setPlaceIcon,
        setPlaceRename,
        renamePlaceName,
        setDriveRename,
        startDriveRename,
        applyDriveRename,
        addPlace,
        removePlace,
        placeDrop,
    };

    return (
        <OverviewPanelContext.Provider value={panelContext}>
        <Page $flush={!!settings?.overviewBanner} ref={pageRef}>
            {!readOnly && (
                <Toolbar $overlay={!!settings?.overviewBanner}>
                    <Segmented role="group" title={t("columns")}>
                        {[1, 2, 3, 4, 5].map((count) => (
                            <Segment
                                key={count}
                                $active={columns === count}
                                onClick={() => void save({overviewColumns: count})}
                                title={plural(t, count, "k_1_column", "count_columns")}
                                type="button"
                            >
                                {count}
                            </Segment>
                        ))}
                    </Segmented>

                    {editing && (
                        <AddMenu>
                            <Ghost
                                onClick={() => setAddOpen((current) => !current)}
                                onPointerDown={(event) => event.stopPropagation()}
                                title={t("add_a_panel")}
                                type="button"
                            >
                                <PlusIcon size={12}/>
                                {t("add_panel")}
                            </Ghost>
                            {addOpen && (
                                <PanelMenu onPointerDown={(event) => event.stopPropagation()}>
                                    {AddablePanelsFor(platform).map((definition) => (
                                        <PanelMenuItem
                                            key={definition.kind}
                                            onClick={() => {
                                                setAddOpen(false);
                                                void addBlock(definition.kind);
                                            }}
                                            type="button"
                                        >
                                            {t(definition.addLabel ?? definition.title)}
                                        </PanelMenuItem>
                                    ))}
                                </PanelMenu>
                            )}
                        </AddMenu>
                    )}

                    {editing && (
                        <Ghost
                            onClick={() => void restorePanels()}
                            title={t("put_every_panel_back_the_way_the_app_ships_it")}
                            type="button"
                        >
                            <RefreshIcon size={12}/>
                            {t("restore_default_panels")}
                        </Ghost>
                    )}

                    {selectionMenu.available && (
                        <IconButton
                            onClick={(event) => selectionMenu.open(event.clientX, event.clientY)}
                            title={t("selection_menu")}
                            type="button"
                        >
                            <MenuIcon size={14}/>
                        </IconButton>
                    )}

                    <Ghost
                        onClick={() => {
                            setEditing((current) => !current);
                            setAddOpen(false);
                            setIconEditor(null);
                            setPlaceRename(null);
                            setDriveRename(null);
                        }}
                        title={editing ? t("done") : t("edit")}
                        type="button"
                    >
                        {editing ? <CheckIcon size={13}/> : <PencilIcon size={13}/>}
                        {editing ? t("done") : t("edit")}
                    </Ghost>
                </Toolbar>
            )}

            {driveNotice && <DriveNotice>{driveNotice}</DriveNotice>}

            {settings?.overviewBanner && (
                <Banner
                    ref={bannerRef}
                    style={{
                        height: `${bannerHeight}px`,
                        "--banner-image-width": `${bannerImageWidth}px`,
                        "--banner-image-shift": `${bannerShift}px`,
                        "--banner-travel": `${bannerTravel}px`,
                        "--banner-overlap": `${bannerOverlap}px`,
                    } as CSSProperties}
                >
                    <BannerArt>
                        {bannerVideo
                            ? <video
                                autoPlay
                                loop
                                muted
                                onLoadedMetadata={(event) => {
                                    if (event.currentTarget.videoWidth > 0 && event.currentTarget.videoHeight > 0)
                                        setMediaSize({
                                            width: event.currentTarget.videoWidth,
                                            height: event.currentTarget.videoHeight,
                                        });
                                }}
                                playsInline
                                src={bannerSource ?? undefined}
                            />
                            : <img
                                alt=""
                                onLoad={(event) => {
                                    const width = bannerBuiltin ? 1920 : event.currentTarget.naturalWidth || 1920;
                                    const height = bannerBuiltin ? 1080 : event.currentTarget.naturalHeight || 1080;
                                    setMediaSize({width, height});
                                }}
                                ref={bannerImageRef}
                                src={bannerSource ?? undefined}
                            />}
                    </BannerArt>
                    {editing && (
                        <BannerHandle
                            onDoubleClick={() => {
                                setBannerDraft(null);
                                void save({overviewBannerHeight: 220});
                            }}
                            onPointerCancel={bannerResize.onPointerCancel}
                            onPointerDown={bannerResize.onPointerDown}
                            onPointerMove={bannerResize.onPointerMove}
                            onPointerUp={bannerResize.onPointerUp}
                            title={t("drag_to_resize_double_click_to_reset")}
                        />
                    )}
                </Banner>
            )}

            <Content $offset={settings?.overviewBanner ? bannerPanelOffset : 0}>
                {editing && (
                    <BannerPanel>
                        <BannerPanelHead>
                            <BannerPanelTitle>{t("banners")}</BannerPanelTitle>
                            {settings?.overviewBanner && (
                                <Ghost onClick={() => setFraming(true)} title={t("adjust_framing")} type="button">
                                    <PencilIcon size={12}/>
                                    {t("adjust_framing")}
                                </Ghost>
                            )}
                        </BannerPanelHead>
                        <BannerChoices>
                            <BannerItem>
                                <BannerChoice
                                    $active={!settings?.overviewBanner}
                                    onClick={removeBanner}
                                    title={t("no_banner")}
                                    type="button"
                                >
                                    <NoBanner>
                                        <CrossIcon size={16}/>
                                        <span>{t("no_banner")}</span>
                                    </NoBanner>
                                </BannerChoice>
                            </BannerItem>

                            {BuiltinBanners.map((variant) => (
                                <BannerItem key={variant.id}>
                                    <BannerChoice
                                        $active={settings?.overviewBanner === variant.id}
                                        onClick={() => void save({overviewBanner: variant.id})}
                                        title={`${t(variant.concept)} · ${t(variant.preset)}`}
                                        type="button"
                                    >
                                        <BannerThumb source={variant.id} theme={theme}/>
                                    </BannerChoice>
                                </BannerItem>
                            ))}

                            {BuiltInVideos.map((video) => (
                                <BannerItem key={video.id}>
                                    <BannerChoice
                                        $active={settings?.overviewBanner === video.id}
                                        onClick={() => void save({overviewBanner: video.id})}
                                        title={t(video.name)}
                                        type="button"
                                    >
                                        <BannerThumb poster={video.poster} source={video.id} theme={theme}/>
                                        <PlayBadge><VideoIcon size={11}/></PlayBadge>
                                    </BannerChoice>
                                </BannerItem>
                            ))}

                            {(settings?.overviewBanners ?? []).map((path) => (
                                <BannerItem key={path}>
                                    <BannerChoice
                                        $active={settings?.overviewBanner === path
                                            || settings?.overviewBanner === `url:${path}`}
                                        onClick={() => void save({
                                            overviewBanner: isRemoteUrl(path) ? `url:${path}` : path
                                        })}
                                        title={path}
                                        type="button"
                                    >
                                        <BannerThumb source={path} theme={theme}/>
                                    </BannerChoice>
                                    <BannerRemove
                                        onClick={() => removeCustomBanner(path)}
                                        title={t("remove")}
                                        type="button"
                                    >
                                        <CrossIcon size={10}/>
                                    </BannerRemove>
                                </BannerItem>
                            ))}

                            <AddBanner onClick={() => void chooseBanner()} title={t("add_banner")} type="button">
                                <PlusIcon size={18}/>
                                <span>{t("add_banner")}</span>
                            </AddBanner>
                        </BannerChoices>
                        <BannerUrlRow>
                            <BannerUrlInput
                                onChange={(event) => setBannerUrl(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter") void addBannerUrl();
                                }}
                                placeholder="https://…"
                                value={bannerUrl}
                            />
                            <BannerUrlButton
                                disabled={!isRemoteUrl(bannerUrl)}
                                onClick={() => void addBannerUrl()}
                                type="button"
                            >
                                {t("add_url")}
                            </BannerUrlButton>
                        </BannerUrlRow>
                    </BannerPanel>
                )}

                <Panels ref={panelsRef} $columns={columns}>
                    {panels.map((panel) => (
                        <PanelFrame
                            key={panel.id}
                            count={ids.length}
                            index={ids.indexOf(panel.id)}
                            onMove={(offset) => move(panel.id, offset)}
                            onRemove={() => remove(panel.id)}
                            onRename={(value) => rename(panel.id, value)}
                            onSetIcon={(icon) => setIcon(panel.id, icon)}
                            onSetSize={(patch) => setPanelSize(panel.id, patch)}
                            onSetView={(view) => setView(panel.id, view)}
                            onTogglePin={() => togglePin(panel.id)}
                            panel={panel}
                        />
                    ))}
                </Panels>
            </Content>

            {framing && bannerSource && (
                <BannerFraming
                    height={bannerHeight}
                    offset={bannerOffset}
                    onCancel={() => setFraming(false)}
                    onSave={(value) => {
                        void save({overviewBannerOffset: value});
                        setFraming(false);
                    }}
                    source={bannerSource}
                    video={bannerVideo}
                />
            )}

            {menu && (
                <FileMenu
                    directory={homePath}
                    extraItems={menu.extraItems}
                    menu={{x: menu.x, y: menu.y, paths: [menu.target.path]}}
                    onClose={() => setMenu(null)}
                    onCopy={(paths, cut) => void copyPaths(paths, cut)}
                    onAddToTray={onAddToTray}
                    onAddFavorite={onAddFavorite}
                    onRemoveFavorite={onRemoveFavorite}
                    favoritePaths={favoritePaths}
                    onExtractArchive={onExtractArchive}
                            onOpenAsArchive={onOpenAsArchive}
                            onAddToStartMenu={onAddToStartMenu}
                    onOpen={openMenuTarget}
                    onOpenFile={(path) => onPick ? onPick(path) : void openFile(path)}
                    platform={platform}
                    shortcuts={defaultShortcuts()}
                    target={menu.target}
                />
            )}

        </Page>
        </OverviewPanelContext.Provider>
    );
}
