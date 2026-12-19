import {
    type CSSProperties,
    type DragEvent,
    type MouseEvent,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";
import styled, {css} from "styled-components";
import {
    clearFrequent,
    clearRecent,
    type DirectoryListing,
    type Drive,
    type FileEntry,
    type FrequentEntry,
    listDirectory,
    listFrequent,
    listPlaces,
    openFile,
    type Place,
    type RecentEntry,
    renameDrive,
} from "../api/files";
import {type AppSettings, configDefaults, getSettings, saveSettings} from "../api/settings";
import {onPing} from "../api/notifications";
import {type PageFind, useTextSearch} from "../ui/textSearch";
import {cardSurface, toolbarSurface} from "../ui/panel";
import {MetaTag, Notice} from "../ui/atoms";
import {requestFile, requestFolder} from "../folder-picker";
import {useMediaUrl} from "../api/icons";
import {type LocalizationKey, Native, type ResolvedTheme, useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {
    Dash,
    GridBody,
    GridCount,
    gridIconSize,
    GridHeader,
    GridRule,
    GridSection,
    GridSelectAll,
    SelectAll,
    SelectionBox,
    Tile,
    TileCaption,
    TileIcon,
    TileMedia,
    TileMeta,
    TileName,
    Tiles,
} from "./EntryTiles";
import {
    ArrowUpIcon,
    CheckIcon,
    CrossIcon,
    DriveIcon,
    GlobeIcon,
    GridIcon,
    ListIcon,
    MenuIcon,
    PanelIcon,
    PencilIcon,
    PinIcon,
    PlusIcon,
    RefreshIcon,
    ServerIcon,
    SplitIcon,
    VideoIcon
} from "./Icons";
import {BuiltinBanners, builtInUrl, BuiltInVideos, isBuiltInVideo} from "../backgrounds/concepts";
import {setSelectionMenu, useSelectionMenuGroup} from "../ui/selectionMenu";
import {useDragResize} from "../ui/dragResize";
import {PathIcon} from "./PathIcon";
import {PlaceIcon} from "./PlaceIcon";
import {quickPlace, useQuickAccess} from "../quick";
import {copyPaths} from "../api/operations";
import {defaultShortcuts, wantsNewTab} from "../shortcuts";
import {type ArchiveExtractOptions, FileMenu, type FileMenuTarget} from "./FileMenu";
import {ContextMenu, type ContextMenuItem} from "./ContextMenu";
import {canOpenCardMenu, locationMenuItems} from "./EntryMenu";
import {baseName, driveLetter, driveName, formatBytes, isRemoteUrl, plural, samePath, usageInk, usageTone} from "../utils/format";
import {typeLabel} from "../utils/fileType";
import {groupEntries, GridRules} from "../ui/grouping";
import {Range, rangeFill} from "../ui/inputs";
import {PanelBody, PanelClose, PanelHead, PanelSurface, PanelTitle, PanelTrigger} from "../ui/panelChrome";
import {useDismissable} from "../ui/dismiss";
import {
    buildPanels,
    DefaultPanels,
    defaultPanelSizes,
    type Panel,
    PanelGlyph,
    type PanelKind,
    type PanelSizes,
    quickItems,
    readPanelSizes,
    type ViewMode,
    writePanelSizes,
} from "../panels";
import {IconPicker} from "./IconPicker";
import {getSharePeers, pairShareDevice, refreshSharePeers, shareLocation, type SharePeerInfo} from "../api/share";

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

const Ghost = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

/** The panel choices live in one menu, so another kind only ever needs one more option. */
const AddMenu = styled.div`
    position: relative;
    display: inline-flex;
`;

const PanelMenu = styled.div`
    position: absolute;
    z-index: 40;
    top: calc(100% + 6px);
    right: 0;
    display: flex;
    flex-direction: column;
    min-width: 150px;
    padding: 5px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-float);
`;

const PanelMenuItem = styled.button`
    padding: 6px 10px;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

const Panels = styled.div<{ $columns: number }>`
    display: grid;
    grid-template-columns: repeat(${({$columns}) => $columns}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`;

const Section = styled.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    animation: yafm-overview-in 460ms cubic-bezier(0.22, 1, 0.36, 1) both;

    @keyframes yafm-overview-in {
        from {
            opacity: 0;
            transform: translateY(7px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

const Head = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`;

const HeadStart = styled.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`;

const HeadEnd = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;
`;

const Title = styled.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`;

const TitleInput = styled.input`
    width: 100%;
    max-width: 190px;
    padding: 3px 6px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    outline: 0;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    font-weight: 600;

    &:focus {
        border-color: var(--border-color-focus);
    }
`;

const IconButton = styled.button<{ $active?: boolean }>`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid ${({$active}) => $active ? "var(--border-color-focus)" : "var(--border-color)"};
    border-radius: 5px;
    background: ${({$active}) => $active ? "rgba(var(--accent-secondary-rgb), 0.24)" : "var(--bg-input)"};
    color: ${({$active}) => $active ? "var(--text-primary)" : "var(--text-muted)"};
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }

    img {
        width: 14px;
        height: 14px;
        object-fit: contain;
    }
`;

/** Anchors the size card under its button, the way the view menu anchors its own panel. */
const SizeMenuRoot = styled.div`
    position: relative;
    display: inline-flex;
`;

/**
 * The panel head is a row of 22px squares, so the shared trigger takes that size instead of the
 * title bar's full height; its colours and hover are the ones the view menu's button already has.
 */
const SizeTrigger = styled(PanelTrigger)`
    width: 22px;
    height: 22px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
`;

/** One block of related settings, drawn as the same card the view menu puts its sliders in. */
const SizeGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${cardSurface}
`;

const SizeField = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

const SizeLabel = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

/** The number beside a slider, in the monospaced face the view menu shows it in. */
const SizeValue = styled.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`;

/** The track and the reset that puts it back where it started. */
const SizeTrack = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
`;

/**
 * The reset pill beside each slider. It is the view menu's own recipe, which is local to that
 * file; the two cards are meant to be the same card, so the shape is written out here rather than
 * invented a second way.
 */
const SizeReset = styled.button`
    padding: 3px 7px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    line-height: 0;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        display: block;
    }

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

const Places = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`;

const Card = styled.div<{ $plain: boolean; $selected?: boolean }>`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    overflow: hidden;
    padding: 11px 13px;
    border: 1px solid ${({$selected}) => $selected ? "rgba(var(--accent-rgb), 0.55)" : "var(--border-color)"};
    border-radius: var(--radius-md);
    background: ${({$selected}) => $selected ? "rgba(var(--accent-rgb), 0.12)" : "var(--bg-card)"};
    color: var(--text-primary);
    font: inherit;
    text-align: left;
    cursor: ${({$plain}) => $plain ? "default" : "pointer"};
    /* A card is one place, not a paragraph: dragging across the grid picks cards instead of
       painting their names and paths blue. */
    user-select: none;
    transition: background 130ms ease, border-color 130ms ease, transform 140ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 140ms ease;

    ${({$selected}) => $selected ? "box-shadow: 0 0 0 2px rgba(var(--accent-rgb), 0.16);" : ""}
    &:hover {
        border-color: ${({$plain}) => $plain ? "var(--border-color)" : "var(--border-color-hover)"};
        background: ${({$plain}) => $plain ? "var(--bg-card)" : "var(--bg-card-hover)"};
        box-shadow: ${({$plain}) => $plain ? "none" : "0 8px 20px rgba(0, 0, 0, 0.22)"};
        transform: ${({$plain}) => $plain ? "none" : "translateY(-1px)"};
    }
`;

const Glyph = styled.span`
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    border-radius: 8px;
    background: rgba(var(--accent-secondary-rgb), 0.16);
    color: var(--accent-primary);

    img {
        width: 18px;
        height: 18px;
        object-fit: contain;
    }
`;

const CardText = styled.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`;

/** The second line of a card or row: a path, a capacity hint or a modification time. */
const Meta = styled.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Rows = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`;

/** A row of a folder panel grows with its icon, the way a folder's list does. */
const Row = styled.button<{ $selected?: boolean; $height?: number }>`
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    overflow: hidden;
    min-height: ${({$height}) => $height ? `${$height}px` : "0"};
    padding: 7px 10px;
    border: 1px solid ${({$selected}) => $selected ? "rgba(var(--accent-rgb), 0.55)" : "transparent"};
    border-radius: var(--radius-sm);
    background: ${({$selected}) => $selected ? "rgba(var(--accent-rgb), 0.12)" : "transparent"};
    color: ${({$selected}) => $selected ? "var(--text-primary)" : "var(--text-secondary)"};
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The same rule as a card: a row is an entry of a list, so a drag over the panel selects
       entries and never the words written in them. */
    user-select: none;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }
`;

const RowText = styled.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`;

/** A fake directory entry at the end of Quick access; it only exists in edit mode. */
const AddFolder = styled.button<{ $row?: boolean }>`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: ${({$row}) => $row ? "7px 10px" : "11px 13px"};
    border: 1px dashed var(--border-color-hover);
    border-radius: ${({$row}) => $row ? "var(--radius-sm)" : "var(--radius-md)"};
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    text-align: left;
    cursor: pointer;
    /* The placeholder entry sits in the same list, so it follows the same rule. */
    user-select: none;

    strong {
        font-size: ${({$row}) => $row ? "12.5px" : "13px"};
        font-weight: ${({$row}) => $row ? 500 : 600};
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`;

/** A drive's usage fills the row from the left, behind every part of its content. */
const DriveFillClip = styled.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`;

const DriveFill = styled.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`;

const DriveContent = styled.span`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-width: 0;
    color: var(--text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);

    svg {
        color: inherit;
        opacity: 0.9;
    }
`;

/** The usage bar's old place at the end of the row now reads the percentage itself. */
const DrivePercent = styled.span<{ $ink: string }>`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink}) => $ink};
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: right;
    opacity: 0.85;
    transition: color 130ms ease;
`;

const DriveMeta = styled(Meta)`
    color: inherit;
    opacity: 0.8;
`;

/**
 * A folder panel scrolls the folder it shows, so it borrows the box the file browser's grid
 * scrolls: the section spacing and the sticky select-all row are measured against that box's
 * padding. The panel keeps its own frame around that box, because a panel on the overview reads as
 * a card like every other block there; the frame is what tells the panel apart from the page.
 */
const PanelScroll = styled(GridBody)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`;

/** The check the file browser floats over a tile, in the same corner and on the same glass. */
const PanelTileCheck = styled(SelectionBox)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked}) => $checked ? "rgba(var(--accent-rgb), 0.9)" : "rgba(var(--bg-rgb), 0.6)"};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`;

/**
 * The caption a panel tile carries. The shared tile already refuses selection, but the names and
 * the type line are the panel's own text, so the caption keeps the rule where it is written: a
 * drag over a folder panel picks entries and never paints their captions.
 */
const Caption = styled(TileCaption)`
    user-select: none;
`;

const Scroller = styled.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`;

/** Anchors an icon's picker to the icon itself, so the list opens right where it is used. */
const IconAnchor = styled.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`;

const IconTrigger = styled.button`
    display: inline-grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.22);
    }
`;


/** Removes a folder from one Quick access panel; only shown while the overview is being edited. */
const RemovePlaceButton = styled.button<{ $inline?: boolean }>`
    position: ${({$inline}) => $inline ? "static" : "absolute"};
    top: 5px;
    right: 5px;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: rgba(148, 163, 184, 0.18);
    color: var(--text-secondary);
    cursor: pointer;

    &:hover {
        background: rgba(239, 68, 68, 0.25);
        color: #fca5a5;
    }
`;

/** The rename action sits right after the drive name, not at the far end of the row. */
const RenameButton = styled.button`
    display: inline-grid;
    place-items: center;
    width: 16px;
    height: 16px;
    margin-left: 4px;
    padding: 0;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: var(--text-muted);
    opacity: 0.55;
    vertical-align: -3px;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-secondary-rgb), 0.28);
        color: #c7d2fe;
        opacity: 1;
    }
`;

/** The name turns into a text box with cancel and apply, the way the path bar does. */
const InlineEditorBox = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    max-width: 100%;
    padding: 1px 2px 1px 6px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);

    input {
        min-width: 4ch;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--text-primary);
        font: inherit;
        font-size: 12.5px;
        /* The row or card around this editor refuses selection; the field itself must not, or a
           name could not be selected while it is being corrected. */
        user-select: text;
    }
`;

const EditorButton = styled.button<{ $apply?: boolean }>`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: ${({$apply}) => $apply ? "rgba(34, 197, 94, 0.22)" : "rgba(148, 163, 184, 0.2)"};
        color: ${({$apply}) => $apply ? "#4ade80" : "var(--text-primary)"};
    }
`;

/** The warning above the cards keeps a line of air below it, so the page does not run into it. */
const DriveNotice = styled(Notice)`
    margin-bottom: 12px;
`;

const Empty = styled.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;

const ShareGroups = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const ManualPair = styled.div`
    display: flex;
    gap: 6px;
    align-items: center;
`;

const ManualInput = styled.input`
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

const ShareGroup = styled.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${cardSurface}
`;

const SharePeerHead = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`;

const SharePeerName = styled.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

/**
 * The peer's state sits at the far end of its head, so the tag keeps its own margin and font. The
 * shared tag has no accent tone, so the online colour stays here rather than being flattened to
 * the muted ink a quiet tag takes.
 */
const PeerState = styled(MetaTag)<{ $online: boolean }>`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online}) => $online ? "rgba(var(--accent-rgb), 0.14)" : "rgba(148, 163, 184, 0.12)"};
    color: ${({$online}) => $online ? "var(--accent-primary)" : "var(--text-muted)"};
`;

const PairButton = styled.button`
    padding: 3px 10px;
    border: 1px solid var(--border-color-focus);
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.12);
    color: var(--text-primary);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(var(--accent-rgb), 0.22);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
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
    const quick = useQuickAccess();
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
    const [iconEditor, setIconEditor] = useState<{ kind: "panel" | "place"; id: string } | null>(null);
    const [addOpen, setAddOpen] = useState(false);
    const [driveRename, setDriveRename] = useState<{ drive: Drive; label: string } | null>(null);
    const [placeRename, setPlaceRename] = useState<{ path: string; name: string } | null>(null);
    const [driveNotice, setDriveNotice] = useState<string | null>(null);
    const [sharePeers, setSharePeers] = useState<SharePeerInfo[]>([]);
    const [shareBusy, setShareBusy] = useState<string | null>(null);
    const [manualAddress, setManualAddress] = useState("");
    const [selectedPath, setSelectedPath] = useState<string | null>(null);
    const [selectedTarget, setSelectedTarget] = useState<{ path: string; isDirectory: boolean } | null>(null);
    // A panel's sizes belong to the block on this page, not to the folder it happens to show, so
    // they are kept in the window's own state rather than in the settings the host stores.
    const [panelSizes, setPanelSizes] = useState<Record<string, PanelSizes>>(readPanelSizes);
    const selectionMenu = useSelectionMenuGroup("overview");
    const [menu, setMenu] = useState<{
        x: number; y: number; target: FileMenuTarget; extraItems?: ContextMenuItem[];
    } | null>(null);
    const [shareMenu, setShareMenu] = useState<{ x: number; y: number; location: string } | null>(null);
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

    // Sharing devices are pushed by the host whenever discovery or a catalogue changes.
    useEffect(() => {
        if (!Native.available) return;

        void refreshSharePeers().then(setSharePeers, () => undefined);

        return Native.on((evt) => {
            if ((evt as { type?: string }).type === "share.peers")
                void getSharePeers().then(setSharePeers, () => undefined);
        });
    }, []);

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

    const panels = buildPanels(settings, homePath);
    const ids = panels.map((panel) => panel.id);
    const panelsRef = useRef<HTMLDivElement | null>(null);
    const isPanelIconOpen = (id: string) => iconEditor?.kind === "panel" && iconEditor.id === id;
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

    const windows = platform === "windows";
    const columns = settings?.overviewColumns ?? configDefaults().overviewColumns;

    const save = async (patch: Partial<AppSettings>) => {
        if (!settings) return;

        // The panel list is the whole truth now: one delete removes a panel for good. Writing it on
        // every change also migrates ids that older versions only hid.
        const next = {...settings, ...patch, overviewPanels: patch.overviewPanels ?? ids, overviewHidden: []};
        setSettings(await saveSettings(next));
        onLayoutChanged?.();
    };

    /** Puts every panel back the way the app ships them, contents included. */
    const restorePanels = async () => {
        // Layout settings alone would leave the panels looking restored while still holding the
        // user's own Quick access folders, renamed entries and favourites.
        await save({
            overviewPanels: [...DefaultPanels],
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
        if (!settings) return;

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

    /** Recent is one kind: the same entries, shown as cards or rows, with one empty state. */
    const renderRecent = (panel: Panel) => {
        if (recent.length === 0)
            return <Empty>{t("files_and_folders_you_open_show_up_here")}</Empty>;

        const entries = recent.slice(0, recentLimit);

        return panel.view === "grid"
            ? (
                <Places>
                    {entries.map((entry) => {
                        const place = quickPlace(quick, entry.path);

                        return (
                            <Card
                                key={entry.path}
                                $plain={false}
                                $selected={selectedPath === entry.path}
                                onClick={(event) => {
                                    if (pickCard(entry.path, entry.isDirectory)) return;
                                    if (entry.isDirectory) onOpen(entry.path, wantsNewTab(event));
                                    else void openFile(entry.path);
                                }}
                                onDoubleClick={() => onOpen(entry.path, false)}
                                onContextMenu={(event) => openCardMenu(event, entry.path, entry.isDirectory)}
                                title={entry.path}
                            >
                                <Glyph>
                                    {place && quick.useIcons
                                        ? <PlaceIcon place={place} size={18}/>
                                        : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.path}
                                                    size={18}/>}
                                </Glyph>
                                <CardText>
                                    <strong>{place?.name || entry.name}</strong>
                                    <Meta>{entry.path}</Meta>
                                </CardText>
                            </Card>
                        );
                    })}
                </Places>
            )
            : (
                <Rows>
                    {entries.map((entry) => {
                        const place = quickPlace(quick, entry.path);

                        return (
                            <Row
                                key={entry.path}
                                $selected={selectedPath === entry.path}
                                onClick={(event) => {
                                    if (pickCard(entry.path, entry.isDirectory)) return;
                                    if (entry.isDirectory) onOpen(entry.path, wantsNewTab(event));
                                    else void openFile(entry.path);
                                }}
                                onDoubleClick={() => onOpen(entry.path, false)}
                                onContextMenu={(event) => openCardMenu(event, entry.path, entry.isDirectory)}
                                title={entry.path}
                                type="button"
                            >
                                {place && quick.useIcons
                                    ? <PlaceIcon place={place} size={15}/>
                                    : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.path}
                                                size={15}/>}
                                <RowText>
                                    <strong>{place?.name || entry.name}</strong>
                                    <Meta>{entry.path}</Meta>
                                </RowText>
                            </Row>
                        );
                    })}
                </Rows>
            );
    };

    /** Favorites are any files or folders at any path; the panel only remembers them. */
    const renderFavorites = (panel: Panel) => {
        const favorites = settings?.favorites ?? [];

        const removeFavorite = async (path: string) => {
            await save({favorites: favorites.filter((entry) => entry.path !== path)});
        };

        const pin = async (path: string | null, isDirectory: boolean) => {
            if (!path || favorites.some((entry) => samePath(entry.path, path)))
                return;

            await save({favorites: [...favorites, {path, name: baseName(path) || path, isDirectory}]});
        };

        const openFavorite = (event: MouseEvent<HTMLElement>, path: string, isDirectory: boolean) => {
            if (editing || pickCard(path, isDirectory)) return;

            if (isDirectory) onOpen(path, wantsNewTab(event));
            else void openFile(path);
        };

        const addButtons = editing ? (
            <>
                <AddFolder
                    $row={panel.view === "list"}
                    onClick={() => void requestFile().then((path) => pin(path, false))}
                    title={t("pin_any_file_here")}
                    type="button"
                >
                    {panel.view === "list"
                        ? <PlusIcon size={15}/>
                        : <Glyph><PlusIcon size={15}/></Glyph>}
                    {panel.view === "list"
                        ? (
                            <RowText>
                                <strong>{t("add_file")}</strong>
                                <Meta>{t("pin_any_file_here")}</Meta>
                            </RowText>
                        )
                        : (
                            <CardText>
                                <strong>{t("add_file")}</strong>
                                <Meta>{t("pin_any_file_here")}</Meta>
                            </CardText>
                        )}
                </AddFolder>
                <AddFolder
                    $row={panel.view === "list"}
                    onClick={() => void requestFolder().then((path) => pin(path, true))}
                    title={t("pin_any_folder_here")}
                    type="button"
                >
                    {panel.view === "list"
                        ? <PlusIcon size={15}/>
                        : <Glyph><PlusIcon size={15}/></Glyph>}
                    {panel.view === "list"
                        ? (
                            <RowText>
                                <strong>{t("add_folder")}</strong>
                                <Meta>{t("pin_any_folder_here")}</Meta>
                            </RowText>
                        )
                        : (
                            <CardText>
                                <strong>{t("add_folder")}</strong>
                                <Meta>{t("pin_any_folder_here")}</Meta>
                            </CardText>
                        )}
                </AddFolder>
            </>
        ) : null;

        if (favorites.length === 0 && !editing)
            return <Empty>{t("no_favorites_yet_right_click_any_file_or_folder_and_add_it_here")}</Empty>;

        if (panel.view === "grid")
            return (
                <Places>
                    {favorites.map((entry) => {
                        const place = quickPlace(quick, entry.path);

                        return (
                            <Card
                                key={entry.path}
                                $plain={editing}
                                $selected={selectedPath === entry.path}
                                onClick={(event) => openFavorite(event, entry.path, entry.isDirectory)}
                                onDoubleClick={() => !editing && onOpen(entry.path, false)}
                                onContextMenu={(event) => canOpenCardMenu({editing})
                                    && openCardMenu(event, entry.path, entry.isDirectory)}
                                title={entry.path}
                            >
                                {editing && (
                                    <RemovePlaceButton
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            void removeFavorite(entry.path);
                                        }}
                                        title={t("remove_from_favorites")}
                                        type="button"
                                    >
                                        <CrossIcon size={11}/>
                                    </RemovePlaceButton>
                                )}
                                <Glyph>
                                    {place && quick.useIcons
                                        ? <PlaceIcon place={place} size={18}/>
                                        : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.path}
                                                    size={18}/>}
                                </Glyph>
                                <CardText>
                                    <strong>{place?.name || entry.name}</strong>
                                    <Meta>{entry.path}</Meta>
                                </CardText>
                            </Card>
                        );
                    })}

                    {addButtons}
                </Places>
            );

        return (
            <Rows>
                {favorites.map((entry) => {
                    const place = quickPlace(quick, entry.path);

                    return (
                        <Row
                            key={entry.path}
                            $selected={selectedPath === entry.path}
                            onClick={(event) => openFavorite(event, entry.path, entry.isDirectory)}
                            onDoubleClick={() => !editing && onOpen(entry.path, false)}
                            onContextMenu={(event) => canOpenCardMenu({editing})
                                && openCardMenu(event, entry.path, entry.isDirectory)}
                            title={entry.path}
                            type="button"
                        >
                            {place && quick.useIcons
                                ? <PlaceIcon place={place} size={15}/>
                                : <PathIcon isDirectory={entry.isDirectory} name={entry.name} path={entry.path}
                                            size={15}/>}
                            <RowText>
                                <strong>{place?.name || entry.name}</strong>
                                <Meta>{entry.path}</Meta>
                            </RowText>
                            {editing && (
                                <RemovePlaceButton
                                    $inline
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        void removeFavorite(entry.path);
                                    }}
                                    title={t("remove_from_favorites")}
                                    type="button"
                                >
                                    <CrossIcon size={11}/>
                                </RemovePlaceButton>
                            )}
                        </Row>
                    );
                })}

                {addButtons}
            </Rows>
        );
    };

    /** A Quick access folder offers the usual file menu with removing it from this panel attached. */
    const openPlaceMenu = (event: MouseEvent<HTMLElement>, panel: Panel, path: string) =>
        openCardMenu(event, path, true, readOnly ? undefined : [{
            label: t("remove_from_quick_access"),
            icon: <CrossIcon size={14}/>,
            onSelect: () => void removePlace(panel, path),
        }]);

    /** Drives are one kind: the same volumes, shown as cards or rows, with one empty state. */
    const renderDrives = (panel: Panel) => {
        if (drives.length === 0)
            return <Empty>{t("no_drives_are_available")}</Empty>;

        const items = drives.map((drive) => {
            const used = drive.totalSize > 0 ? 1 - drive.freeSpace / drive.totalSize : 0;
            const percent = Math.round(Math.min(Math.max(used, 0), 1) * 100);
            const tone = usageTone(used);
            const fill = (
                <DriveFillClip aria-hidden="true">
                    <DriveFill style={{width: `${percent}%`, background: tone}}/>
                </DriveFillClip>
            );
            const editingName = driveRename?.drive.name === drive.name;
            const name = editingName ? (
                <InlineEditor
                    maxLength={32}
                    onCancel={() => setDriveRename(null)}
                    onChange={(label) => setDriveRename({...driveRename, label})}
                    onCommit={() => void applyDriveRename()}
                    value={driveRename?.label ?? ""}
                />
            ) : (
                <>{driveName(drive)}</>
            );
            const rename = !editingName && editing && windows && (
                <RenameButton
                    onClick={(event) => {
                        event.stopPropagation();
                        startDriveRename(drive);
                    }}
                    title={t("rename_volume")}
                    type="button"
                >
                    <PencilIcon size={11}/>
                </RenameButton>
            );
            const meta = <DriveMeta>{t("free_free_of_total", {
                free: formatBytes(drive.freeSpace),
                total: formatBytes(drive.totalSize)
            })}</DriveMeta>;

            return panel.view === "grid"
                ? (
                    <Card
                        key={drive.name}
                        $plain={false}
                        $selected={selectedPath === drive.name}
                        onClick={(event) => {
                            if (editingName || !pickCard(drive.name, true)) {
                                if (!editingName) onOpen(drive.name, wantsNewTab(event));
                            }
                        }}
                        onDoubleClick={() => !editingName && onOpen(drive.name, false)}
                        onContextMenu={(event) => !editingName && openCardMenu(event, drive.name, true)}
                        title={drive.name}
                    >
                        {fill}
                        <DriveContent>
                            <Glyph><DriveIcon size={18}/></Glyph>
                            <CardText>
                                <strong>
                                    {name}
                                    {editingName && driveLetter(drive)}
                                    {rename}
                                </strong>
                                {meta}
                            </CardText>
                            <DrivePercent $ink={usageInk(used)}>{percent}%</DrivePercent>
                        </DriveContent>
                    </Card>
                )
                : (
                    <Row
                        as={editingName ? "div" : "button"}
                        key={drive.name}
                        $selected={selectedPath === drive.name}
                        onClick={editingName ? undefined : (event: MouseEvent<HTMLElement>) => {
                            if (!pickCard(drive.name, true)) onOpen(drive.name, wantsNewTab(event));
                        }}
                        onDoubleClick={editingName ? undefined : () => onOpen(drive.name, false)}
                        onContextMenu={editingName ? undefined : (event: MouseEvent<HTMLElement>) => openCardMenu(event, drive.name, true)}
                        title={drive.name}
                        type={editingName ? undefined : "button"}
                    >
                        {fill}
                        <DriveContent>
                            <DriveIcon size={18}/>
                            <RowText>
                                <strong>
                                    {name}
                                    {editingName && driveLetter(drive)}
                                    {rename}
                                </strong>
                                {meta}
                            </RowText>
                            <DrivePercent $ink={usageInk(used)}>{percent}%</DrivePercent>
                        </DriveContent>
                    </Row>
                );
        });

        return panel.view === "grid" ? <Places>{items}</Places> : <Rows>{items}</Rows>;
    };

    /** Devices found on the network; a paired one lists the folders it offers the app. */
    const renderShare = () => {
        const pair = async (peer: SharePeerInfo) => {
            setShareBusy(peer.id);
            try {
                await pairShareDevice(peer.host, peer.port);
            } finally {
                setShareBusy(null);
            }
        };

        /** Direct pairing covers networks where broadcast discovery is blocked. */
        const pairManual = async () => {
            const value = manualAddress.trim();
            const cut = value.lastIndexOf(":");

            if (cut <= 0)
                return;

            const host = value.slice(0, cut).replace(/^\[|\]$/g, "");
            const port = Number(value.slice(cut + 1));

            if (!Number.isFinite(port) || port <= 0 || port > 65535)
                return;

            setShareBusy("manual");
            try {
                await pairShareDevice(host, port);
            } finally {
                setShareBusy(null);
            }
        };

        return (
            <ShareGroups>
                <ManualPair>
                    <ManualInput
                        onChange={(event) => setManualAddress(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") void pairManual();
                        }}
                        placeholder={t("address_e_g_192_168_1_20_45701")}
                        value={manualAddress}
                    />
                    <PairButton
                        disabled={shareBusy !== null || !manualAddress.includes(":")}
                        onClick={() => void pairManual()}
                        type="button"
                    >
                        {shareBusy === "manual" ? t("pairing") : t("pair_by_address")}
                    </PairButton>
                </ManualPair>

                {sharePeers.length === 0 && (
                    <Empty>{t("no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar")}</Empty>
                )}

                {sharePeers.map((peer) => (
                    <ShareGroup key={peer.id}>
                        <SharePeerHead>
                            <ServerIcon size={14}/>
                            <SharePeerName title={peer.host}>{peer.name}</SharePeerName>
                            <PeerState $online={peer.online} filled padding="1px 7px" size={9.5}>
                                {peer.paired
                                    ? (peer.online ? t("paired") : t("offline"))
                                    : t("not_paired")}
                            </PeerState>
                            {!peer.paired && peer.online && (
                                <PairButton
                                    disabled={shareBusy === peer.id}
                                    onClick={() => void pair(peer)}
                                    type="button"
                                >
                                    {shareBusy === peer.id ? t("pairing") : t("pair")}
                                </PairButton>
                            )}
                        </SharePeerHead>

                        {peer.paired && peer.shares.length === 0 && (
                            <Meta>{t("no_folders_are_shared_with_the_app_on_this_device")}</Meta>
                        )}

                        {peer.shares.map((share) => (
                            <Row
                                key={share.id}
                                onClick={(event) => onOpen(shareLocation(peer.id, share.id), wantsNewTab(event))}
                                onContextMenu={(event) => {
                                    event.preventDefault();
                                    event.stopPropagation();
                                    setShareMenu({
                                        x: event.clientX,
                                        y: event.clientY,
                                        location: shareLocation(peer.id, share.id),
                                    });
                                }}
                                title={`${peer.name} · ${share.name}`}
                                type="button"
                            >
                                <ServerIcon size={14}/>
                                <RowText>
                                    <strong>{share.name}</strong>
                                    <Meta>{peer.name}</Meta>
                                </RowText>
                                <GlobeIcon size={12}/>
                            </Row>
                        ))}
                    </ShareGroup>
                ))}
            </ShareGroups>
        );
    };

    const body = (panel: Panel) => {
        switch (panel.kind) {
            case "share":
                return renderShare();

            case "favorites":
                return renderFavorites(panel);

            case "quick": {
                const items = quickItems(panel, places, settings);

                if (!editing && items.length === 0)
                    return <Empty>{t("no_folders_in_this_quick_access_panel_yet")}</Empty>;

                return panel.view === "grid"
                    ? (
                        <Places>
                            {items.map((place) => (
                                <Card
                                    key={place.path}
                                    $plain={editing}
                                    $selected={selectedPath === place.path}
                                    {...placeDrop(panel, place.path)}
                                    onClick={(event) => {
                                        if (!editing && !pickCard(place.path, true))
                                            onOpen(place.path, wantsNewTab(event));
                                    }}
                                    onDoubleClick={() => !editing && onOpen(place.path, false)}
                                    onContextMenu={(event) => canOpenCardMenu({editing})
                                        && openPlaceMenu(event, panel, place.path)}
                                    title={place.path}
                                >
                                    {editing && (
                                        <RemovePlaceButton
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                void removePlace(panel, place.path);
                                            }}
                                            title={t("remove_from_quick_access")}
                                            type="button"
                                        >
                                            <CrossIcon size={11}/>
                                        </RemovePlaceButton>
                                    )}
                                    <IconAnchor>
                                        {editing ? (
                                            <IconTrigger
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    setIconEditor(isPlaceIconOpen(place.path) ? null : {
                                                        kind: "place",
                                                        id: place.path
                                                    });
                                                }}
                                                onPointerDown={(event) => event.stopPropagation()}
                                                title={t("change_icon")}
                                                type="button"
                                            >
                                                <Glyph><PlaceIcon place={place}/></Glyph>
                                            </IconTrigger>
                                        ) : (
                                            <Glyph><PlaceIcon place={place}/></Glyph>
                                        )}
                                        {isPlaceIconOpen(place.path) && (
                                            <IconPicker
                                                onPick={(icon) => void setPlaceIcon(place.path, icon)}
                                                value={settings?.placeIcons?.[place.path] ?? place.icon}
                                            />
                                        )}
                                    </IconAnchor>
                                    <CardText>
                                        {placeRename?.path === place.path ? (
                                            <strong>
                                                <InlineEditor
                                                    onCancel={() => setPlaceRename(null)}
                                                    onChange={(name) => setPlaceRename({path: place.path, name})}
                                                    onCommit={() => void renamePlaceName(place.path, placeRename?.name ?? "")}
                                                    value={placeRename?.name ?? ""}
                                                />
                                            </strong>
                                        ) : (
                                            <strong>
                                                {place.name}
                                                {editing && (
                                                    <RenameButton
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            setIconEditor(null);
                                                            setPlaceRename({path: place.path, name: place.name});
                                                        }}
                                                        title={t("rename_folder")}
                                                        type="button"
                                                    >
                                                        <PencilIcon size={11}/>
                                                    </RenameButton>
                                                )}
                                            </strong>
                                        )}
                                        <Meta>{place.path}</Meta>
                                    </CardText>
                                </Card>
                            ))}

                            {editing && (
                                <AddFolder onClick={() => void addPlace(panel)} title={t("pin_a_folder_here")}
                                           type="button">
                                    <Glyph><PlusIcon size={15}/></Glyph>
                                    <CardText>
                                        <strong>{t("add_folder")}</strong>
                                        <Meta>{t("pin_a_directory_here")}</Meta>
                                    </CardText>
                                </AddFolder>
                            )}
                        </Places>
                    )
                    : (
                        <Rows>
                            {items.map((place) => (
                                <Row
                                    key={place.path}
                                    $selected={selectedPath === place.path}
                                    {...placeDrop(panel, place.path)}
                                    onClick={(event) => {
                                        if (!editing && !pickCard(place.path, true))
                                            onOpen(place.path, wantsNewTab(event));
                                    }}
                                    onDoubleClick={() => !editing && onOpen(place.path, false)}
                                    onContextMenu={(event) => canOpenCardMenu({editing})
                                        && openPlaceMenu(event, panel, place.path)}
                                    title={place.path}
                                    type="button"
                                >
                                    <IconAnchor>
                                        {editing ? (
                                            <IconTrigger
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    setIconEditor(isPlaceIconOpen(place.path) ? null : {
                                                        kind: "place",
                                                        id: place.path
                                                    });
                                                }}
                                                onPointerDown={(event) => event.stopPropagation()}
                                                title={t("change_icon")}
                                                type="button"
                                            >
                                                <PlaceIcon place={place} size={15}/>
                                            </IconTrigger>
                                        ) : (
                                            <PlaceIcon place={place} size={15}/>
                                        )}
                                        {isPlaceIconOpen(place.path) && (
                                            <IconPicker
                                                onPick={(icon) => void setPlaceIcon(place.path, icon)}
                                                value={settings?.placeIcons?.[place.path] ?? place.icon}
                                            />
                                        )}
                                    </IconAnchor>
                                    <RowText>
                                        {placeRename?.path === place.path ? (
                                            <strong>
                                                <InlineEditor
                                                    onCancel={() => setPlaceRename(null)}
                                                    onChange={(name) => setPlaceRename({path: place.path, name})}
                                                    onCommit={() => void renamePlaceName(place.path, placeRename?.name ?? "")}
                                                    value={placeRename?.name ?? ""}
                                                />
                                            </strong>
                                        ) : (
                                            <strong>
                                                {place.name}
                                                {editing && (
                                                    <RenameButton
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            setIconEditor(null);
                                                            setPlaceRename({path: place.path, name: place.name});
                                                        }}
                                                        title={t("rename_folder")}
                                                        type="button"
                                                    >
                                                        <PencilIcon size={11}/>
                                                    </RenameButton>
                                                )}
                                            </strong>
                                        )}
                                        <Meta>{place.path}</Meta>
                                    </RowText>
                                    {editing && (
                                        <RemovePlaceButton
                                            $inline
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                void removePlace(panel, place.path);
                                            }}
                                            title={t("remove_from_quick_access")}
                                            type="button"
                                        >
                                            <CrossIcon size={11}/>
                                        </RemovePlaceButton>
                                    )}
                                </Row>
                            ))}

                            {editing && (
                                <AddFolder $row onClick={() => void addPlace(panel)} title={t("pin_a_folder_here")}
                                           type="button">
                                    <PlusIcon size={15}/>
                                    <RowText>
                                        <strong>{t("add_folder")}</strong>
                                        <Meta>{t("pin_a_directory_here")}</Meta>
                                    </RowText>
                                </AddFolder>
                            )}
                        </Rows>
                    );
            }

            case "frequent":
                return <FrequentBody mode={panel.view} onContextMenu={openCardMenu} onOpen={onOpen}
                                     onSelectionChange={onSelectionChange} selectCards={selectCards}
                                     version={historyVersion}/>;

            case "recent":
                return renderRecent(panel);

            case "drives":
                return renderDrives(panel);

            default: {
                const sizes = panelSizes[panel.id] ?? defaultPanelSizes();

                return (
                    <FolderBody
                        gridSize={sizes.gridSize}
                        iconSize={sizes.iconSize}
                        mode={panel.view}
                        onContextMenu={openCardMenu}
                        onOpen={onOpen}
                        onPick={onPick}
                        onSelectionChange={onSelectionChange}
                        path={panel.path ?? homePath}
                        showCheckboxes={settings?.showCheckboxes ?? configDefaults().showCheckboxes}
                        visibilityVersion={visibilityVersion}
                    />
                );
            }
        }
    };

    return (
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
                                    {(["quick", "recent", "frequent", "drives", "share", "favorites", "folder"] as PanelKind[]).map((kind) => (
                                        <PanelMenuItem
                                            key={kind}
                                            onClick={() => {
                                                setAddOpen(false);
                                                void addBlock(kind);
                                            }}
                                            type="button"
                                        >
                                            {kind === "quick" ? t("quick_access")
                                                : kind === "recent" ? t("recent")
                                                    : kind === "frequent" ? t("frequent")
                                                        : kind === "drives" ? t("this_pc")
                                                            : kind === "share" ? t("shared")
                                                                : kind === "favorites" ? t("favorites") : t("folder_2")}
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
                    {panels
                        .map((panel) => {
                            const index = ids.indexOf(panel.id);
                            const sizes = panelSizes[panel.id] ?? defaultPanelSizes();

                            return (
                                <Section key={panel.id}>
                                    <Head>
                                        <HeadStart>
                                            <IconAnchor>
                                                {editing ? (
                                                    <IconTrigger
                                                        onClick={() => setIconEditor(isPanelIconOpen(panel.id) ? null : {
                                                            kind: "panel",
                                                            id: panel.id
                                                        })}
                                                        onPointerDown={(event) => event.stopPropagation()}
                                                        title={t("change_icon")}
                                                        type="button"
                                                    >
                                                        <PanelGlyph panel={panel} size={15}/>
                                                    </IconTrigger>
                                                ) : (
                                                    <PanelGlyph panel={panel} size={15}/>
                                                )}
                                                {isPanelIconOpen(panel.id) && (
                                                    <IconPicker
                                                        onPick={(icon) => setIcon(panel.id, icon)}
                                                        value={panel.icon}
                                                    />
                                                )}
                                            </IconAnchor>

                                            {editing
                                                ? (
                                                    <TitleInput
                                                        defaultValue={panel.title}
                                                        onBlur={(event) => rename(panel.id, event.target.value)}
                                                        onKeyDown={(event) => {
                                                            if (event.key === "Enter") (event.target as HTMLInputElement).blur();
                                                        }}
                                                    />
                                                )
                                                : <Title>{t(panel.title as LocalizationKey)}</Title>}
                                        </HeadStart>

                                        <HeadEnd>
                                            {!editing && panel.kind === "recent" && (
                                                <Ghost onClick={() => void clearRecent().then(onRecentCleared)}
                                                       title={t("clear")} type="button">
                                                    {t("clear")}
                                                </Ghost>
                                            )}

                                            {!editing && panel.kind === "frequent" && (
                                                <Ghost
                                                    onClick={() => void clearFrequent().then(() => onHistoryChanged?.())}
                                                    title={t("clear_the_frequent_list")}
                                                    type="button"
                                                >
                                                    {t("clear")}
                                                </Ghost>
                                            )}

                                            {!editing && panel.kind === "folder" && (
                                                <Ghost onClick={() => onOpen(panel.path ?? homePath)}
                                                       title={t("open_folder")} type="button">
                                                    {t("open")}
                                                </Ghost>
                                            )}

                                            {editing && (
                                                <>
                                                    <IconButton
                                                        $active={panel.pinned}
                                                        onClick={() => togglePin(panel.id)}
                                                        title={panel.pinned ? t("unpin_from_the_sidebar") : t("pin_to_the_sidebar")}
                                                        type="button"
                                                    >
                                                        <PinIcon size={12}/>
                                                    </IconButton>
                                                    <IconButton
                                                        $active={panel.view === "list"}
                                                        onClick={() => setView(panel.id, "list")}
                                                        title={t("list")}
                                                        type="button"
                                                    >
                                                        <ListIcon size={13}/>
                                                    </IconButton>
                                                    <IconButton
                                                        $active={panel.view === "grid"}
                                                        onClick={() => setView(panel.id, "grid")}
                                                        title={t("grid")}
                                                        type="button"
                                                    >
                                                        <GridIcon size={13}/>
                                                    </IconButton>
                                                    {/* Only a folder panel draws tiles and list rows of its own, so only it has sizes to set. */}
                                                    {panel.kind === "folder" && (
                                                        <PanelSizeMenu
                                                            gridSize={sizes.gridSize}
                                                            iconSize={sizes.iconSize}
                                                            onChange={(patch) => setPanelSize(panel.id, patch)}
                                                        />
                                                    )}
                                                    <IconButton
                                                        disabled={index === 0}
                                                        onClick={() => move(panel.id, -1)}
                                                        title={t("move_up")}
                                                        type="button"
                                                    >
                                                        <ArrowUpIcon size={12}/>
                                                    </IconButton>
                                                    <IconButton
                                                        disabled={index === ids.length - 1}
                                                        onClick={() => move(panel.id, 1)}
                                                        title={t("move_down")}
                                                        type="button"
                                                    >
                                                        <ArrowUpIcon size={12}/>
                                                    </IconButton>
                                                    <IconButton
                                                        onClick={() => remove(panel.id)}
                                                        title={t("remove_panel")}
                                                        type="button"
                                                    >
                                                        <CrossIcon size={12}/>
                                                    </IconButton>
                                                </>
                                            )}
                                        </HeadEnd>
                                    </Head>

                                    {panel.kind === "folder"
                                        ? body(panel)
                                        : <Scroller>{body(panel)}</Scroller>}
                                </Section>
                            );
                        })}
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

            {shareMenu && (
                <ContextMenu
                    items={locationMenuItems(t, {
                        path: shareMenu.location,
                        isDirectory: true,
                        local: false,
                        platform,
                        onOpen: () => onOpen(shareMenu.location, false),
                        onOpenInNewTab: () => onOpen(shareMenu.location, true),
                    })}
                    onClose={() => setShareMenu(null)}
                    x={shareMenu.x}
                    y={shareMenu.y}
                />
            )}
        </Page>
    );
}

/** A name turns into a text box with cancel and apply, the way the path bar does. */
function InlineEditor({value, onChange, onCommit, onCancel, maxLength = 120}: {
    value: string;
    onChange: (value: string) => void;
    onCommit: () => void;
    onCancel: () => void;
    maxLength?: number;
}) {
    const t = useTranslation();

    return (
        <InlineEditorBox onClick={(event) => event.stopPropagation()}
                         onPointerDown={(event) => event.stopPropagation()}>
            <input
                autoFocus
                maxLength={maxLength}
                onChange={(event) => onChange(event.target.value)}
                onFocus={(event) => event.currentTarget.select()}
                onKeyDown={(event) => {
                    if (event.key === "Enter") onCommit();
                    if (event.key === "Escape") onCancel();
                }}
                spellCheck={false}
                style={{width: `${Math.max(value.length + 1, 8)}ch`}}
                value={value}
            />
            <EditorButton onClick={onCancel} title={t("cancel")} type="button">
                <CrossIcon size={11}/>
            </EditorButton>
            <EditorButton $apply onClick={onCommit} title={t("rename_volume")} type="button">
                <CheckIcon size={12}/>
            </EditorButton>
        </InlineEditorBox>
    );
}

/** The folders this user opens most often, ranked by how many visits the host counted. */
function FrequentBody({mode, onOpen, onContextMenu, onSelectionChange, selectCards = false, version}: {
    mode: ViewMode;
    onOpen: (path: string, newTab?: boolean) => void;
    onContextMenu?: (event: MouseEvent<HTMLElement>, path: string, isDirectory: boolean) => void;
    onSelectionChange?: (paths: string[]) => void;
    /** One click selects, two clicks enter, which is what the picker asks for. */
    selectCards?: boolean;
    version: number;
}) {
    const t = useTranslation();
    const [entries, setEntries] = useState<FrequentEntry[] | null>(null);
    const [selectedPath, setSelectedPath] = useState<string | null>(null);
    const quick = useQuickAccess();

    const pick = (path: string): boolean => {
        if (!selectCards)
            return false;

        setSelectedPath(path);
        onSelectionChange?.([path]);
        return true;
    };

    useEffect(() => {
        listFrequent().then(setEntries, () => setEntries([]));
    }, [version]);

    if (!entries)
        return <Empty>{t("reading")}</Empty>;

    if (entries.length === 0)
        return <Empty>{t("folders_you_open_often_show_up_here")}</Empty>;

    const subtitle = (entry: FrequentEntry) =>
        plural(t, entry.count, "k_1_visit_path", "count_visits_path", {path: entry.path});

    if (mode === "grid")
        return (
            <Places>
                {entries.map((entry) => {
                    const place = quickPlace(quick, entry.path);

                    return (
                        <Card
                            key={entry.path}
                            $plain={false}
                            $selected={selectedPath === entry.path}
                            onClick={(event) => {
                                if (!pick(entry.path)) onOpen(entry.path, wantsNewTab(event));
                            }}
                            onDoubleClick={() => onOpen(entry.path, false)}
                            onContextMenu={(event) => onContextMenu?.(event, entry.path, true)}
                            title={entry.path}
                        >
                            <Glyph>
                                {place && quick.useIcons
                                    ? <PlaceIcon place={place} size={18}/>
                                    : <PathIcon isDirectory name={entry.name} path={entry.path} size={18}/>}
                            </Glyph>
                            <CardText>
                                <strong>{place?.name || entry.name}</strong>
                                <Meta>{subtitle(entry)}</Meta>
                            </CardText>
                        </Card>
                    );
                })}
            </Places>
        );

    return (
        <Rows>
            {entries.map((entry) => {
                const place = quickPlace(quick, entry.path);

                return (
                    <Row
                        key={entry.path}
                        $selected={selectedPath === entry.path}
                        onClick={(event) => {
                            if (!pick(entry.path)) onOpen(entry.path, wantsNewTab(event));
                        }}
                        onDoubleClick={() => onOpen(entry.path, false)}
                        onContextMenu={(event) => onContextMenu?.(event, entry.path, true)}
                        title={entry.path}
                        type="button"
                    >
                        {place && quick.useIcons
                            ? <PlaceIcon place={place} size={15}/>
                            : <PathIcon isDirectory name={entry.name} path={entry.path} size={15}/>}
                        <RowText>
                            <strong>{place?.name || entry.name}</strong>
                            <Meta>{subtitle(entry)}</Meta>
                        </RowText>
                    </Row>
                );
            })}
        </Rows>
    );
}

/**
 * One folder panel's own sizes, in the card the view menu draws the window-wide ones in: the same
 * head, the same two sliders and the same reset beside each. A block on the overview can therefore
 * be smaller than the folder it shows without changing what that folder opens as.
 */
function PanelSizeMenu({iconSize, gridSize, onChange}: {
    iconSize: number;
    gridSize: number;
    onChange: (patch: Partial<PanelSizes>) => void;
}) {
    const t = useTranslation();
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement | null>(null);
    const reset = defaultPanelSizes();

    useDismissable(root, () => setOpen(false), {enabled: open, escape: true});

    return (
        <SizeMenuRoot ref={root}>
            <SizeTrigger
                $active={open}
                onClick={() => setOpen((current) => !current)}
                title={t("view")}
                type="button"
            >
                <SplitIcon size={12}/>
            </SizeTrigger>

            {open && (
                <PanelSurface $maxHeight="min(320px, calc(100vh - 90px))" $width="252px">
                    <PanelHead>
                        <PanelTitle><PanelIcon size={12}/>{t("view")}</PanelTitle>
                        <PanelClose onClick={() => setOpen(false)} title={t("close")} type="button">
                            <CrossIcon size={10}/>
                        </PanelClose>
                    </PanelHead>

                    <PanelBody $gap="8px" $padding="10px 12px 12px">
                        <SizeGroup>
                            <SizeField>
                                <SizeLabel>
                                    <ListIcon size={11}/>{t("list_icon_size")}
                                    <SizeValue>{iconSize}px</SizeValue>
                                </SizeLabel>
                                <SizeTrack>
                                    <Range
                                        $fill={rangeFill(iconSize, 16, 48)}
                                        aria-label={t("list_icon_size")}
                                        max={48}
                                        min={16}
                                        onChange={(event) => onChange({iconSize: Number(event.target.value)})}
                                        step={2}
                                        type="range"
                                        value={iconSize}
                                    />
                                    <SizeReset
                                        aria-label={t("reset")}
                                        disabled={iconSize === reset.iconSize}
                                        onClick={() => onChange({iconSize: reset.iconSize})}
                                        title={t("reset")}
                                        type="button"
                                    >
                                        <RefreshIcon size={11}/>
                                    </SizeReset>
                                </SizeTrack>
                            </SizeField>

                            <SizeField>
                                <SizeLabel>
                                    <GridIcon size={11}/>{t("grid_size")}
                                    <SizeValue>{gridSize}px</SizeValue>
                                </SizeLabel>
                                <SizeTrack>
                                    <Range
                                        $fill={rangeFill(gridSize, 100, 260)}
                                        aria-label={t("grid_size")}
                                        max={260}
                                        min={100}
                                        onChange={(event) => onChange({gridSize: Number(event.target.value)})}
                                        step={4}
                                        type="range"
                                        value={gridSize}
                                    />
                                    <SizeReset
                                        aria-label={t("reset")}
                                        disabled={gridSize === reset.gridSize}
                                        onClick={() => onChange({gridSize: reset.gridSize})}
                                        title={t("reset")}
                                        type="button"
                                    >
                                        <RefreshIcon size={11}/>
                                    </SizeReset>
                                </SizeTrack>
                            </SizeField>
                        </SizeGroup>
                    </PanelBody>
                </PanelSurface>
            )}
        </SizeMenuRoot>
    );
}

/**
 * One folder rendered as a panel. Its entries are grouped into the same sections the file browser's
 * grid draws — folders, pictures, videos, everything else — in either view, so a folder reads the
 * same here as it does on its own page.
 *
 * The selection is kept here rather than in a `FileList`: the list holds its set to itself, so a
 * panel that reused it could neither group its rows nor keep a selection when the view is toggled,
 * and its select-all would only reach the rows of one section. The rules are the browser's all the
 * same — a click selects, a double click opens, Ctrl toggles and Shift takes a range — so the two
 * pages agree on what a selection means even though the state is the panel's own.
 */
function FolderBody({
                        path,
                        mode,
                        iconSize,
                        gridSize,
                        onOpen,
                        onContextMenu,
                        onPick,
                        onSelectionChange,
                        showCheckboxes,
                        visibilityVersion
                    }: {
    path: string;
    mode: ViewMode;
    /** The size of the glyph in a row; a taller icon makes a taller row, the way a folder's list does. */
    iconSize: number;
    /** The height of a grid tile; its icon scales with it, the way the file browser's grid does. */
    gridSize: number;
    onOpen: (path: string, newTab?: boolean) => void;
    onContextMenu?: (event: MouseEvent<HTMLElement>, path: string, isDirectory: boolean) => void;
    onPick?: (path: string) => void;
    onSelectionChange?: (paths: string[]) => void;
    showCheckboxes: boolean;
    visibilityVersion: number;
}) {
    const t = useTranslation();
    const [listing, setListing] = useState<DirectoryListing | null>(null);
    const [selected, setSelected] = useState<Set<string>>(() => new Set());
    const anchor = useRef<string | null>(null);
    const quick = useQuickAccess();

    useEffect(() => {
        if (!path) return;

        // Sizes are measured once, when the overview is entered; refreshing never re-measures.
        setListing(null);
        listDirectory(path).then(setListing, () => setListing(null));
    }, [path, visibilityVersion]);

    // The folder is one of the ones the overview watches, so it keeps itself current. A change makes
    // the last answer old news, so this read asks the disk rather than reusing it.
    useEffect(() => {
        if (!Native.available) return;

        return onPing<{ path?: string }>("fs.changed", (data) => {
            if (typeof data?.path !== "string") return;
            if (!samePath(data.path, path)) return;

            void listDirectory(path, false, false, 0, undefined, undefined, true)
                .then(setListing, () => undefined);
        });
    }, [path]);

    // A selection belongs to the folder it was made in; another folder starts with nothing picked.
    useEffect(() => setSelected(new Set()), [path]);

    // The grid looks its sections up in the same engine the file browser groups with, so the two
    // pages cannot disagree about which section an entry belongs to.
    const groups = useMemo(
        () => listing ? groupEntries(listing.entries, GridRules, (entry) => entry) : [],
        [listing],
    );

    /** Every entry in the order the panel draws it, so a Shift range follows what is on screen. */
    const visualPaths = useMemo(
        () => groups.flatMap((group) => group.items.map((entry) => entry.fullPath)),
        [groups],
    );

    // The panel reports what is checked, the way the rest of its state reaches the page around it.
    useEffect(() => onSelectionChange?.([...selected]), [selected, onSelectionChange]);

    if (!listing)
        return <Empty>{t("reading")}</Empty>;

    const allSelected = visualPaths.length > 0 && selected.size >= visualPaths.length;
    const someSelected = selected.size > 0 && !allSelected;
    const rowHeight = Math.max(34, iconSize + 14);

    /** Explorer's plain, Ctrl and Shift rules, applied to one click the way the file browser does. */
    const select = (event: MouseEvent<HTMLElement>, entryPath: string) => {
        const additive = event.ctrlKey || event.metaKey;

        setSelected((current) => {
            if (event.shiftKey && anchor.current !== null) {
                const from = visualPaths.indexOf(anchor.current);
                const to = visualPaths.indexOf(entryPath);

                if (from >= 0 && to >= 0) {
                    const next = additive ? new Set(current) : new Set<string>();

                    for (let index = Math.min(from, to); index <= Math.max(from, to); index++)
                        next.add(visualPaths[index]);

                    return next;
                }
            }

            if (additive) {
                const next = new Set(current);

                if (!next.delete(entryPath)) next.add(entryPath);

                anchor.current = entryPath;
                return next;
            }

            anchor.current = entryPath;
            return new Set([entryPath]);
        });
    };

    /** The checkbox toggles one entry without disturbing the rest of the selection. */
    const toggle = (entryPath: string) => {
        anchor.current = entryPath;
        setSelected((current) => {
            const next = new Set(current);

            if (!next.delete(entryPath)) next.add(entryPath);

            return next;
        });
    };

    const togglePaths = (paths: string[], take: boolean) => {
        setSelected((current) => {
            const next = new Set(current);

            for (const item of paths) {
                if (take) next.add(item);
                else next.delete(item);
            }

            return next;
        });
    };

    const toggleAll = () => {
        if (allSelected) {
            setSelected(new Set());
            return;
        }

        anchor.current = visualPaths[0] ?? null;
        setSelected(new Set(visualPaths));
    };

    /** A folder opens though, a file goes to its application; a picker chooses the file instead. */
    const openEntry = (event: MouseEvent<HTMLElement>, entry: FileEntry) => {
        if (entry.isDirectory) onOpen(entry.fullPath, wantsNewTab(event));
        else if (onPick) onPick(entry.fullPath);
        else void openFile(entry.fullPath);
    };

    /** What the tile and the row say under the name, in the words the file browser uses. */
    const metaOf = (entry: FileEntry) => {
        const type = typeLabel(entry.name, entry.isDirectory, null, t);

        if (!entry.isDirectory)
            return t("type_size", {type, size: formatBytes(entry.size)});

        const count: number | undefined = listing.counts[entry.name];

        return count === undefined ? type : t("type_count_items", {type, count});
    };

    const tile = (entry: FileEntry) => {
        const place = quickPlace(quick, entry.fullPath);
        const checked = selected.has(entry.fullPath);

        return (
            <Tile
                $busy={false}
                $current={false}
                $dim={false}
                $image={false}
                $selected={checked}
                data-directory={entry.isDirectory ? "true" : undefined}
                data-path={entry.fullPath}
                key={entry.fullPath}
                onClick={(event) => select(event, entry.fullPath)}
                onContextMenu={(event) => onContextMenu?.(event, entry.fullPath, entry.isDirectory)}
                onDoubleClick={(event) => openEntry(event, entry)}
                title={entry.name}
            >
                {showCheckboxes && (
                    <PanelTileCheck
                        $checked={checked}
                        onClick={(event) => {
                            event.stopPropagation();
                            toggle(entry.fullPath);
                        }}
                        onDoubleClick={(event) => event.stopPropagation()}
                        title={checked ? t("deselect") : t("select")}
                        type="button"
                    >
                        {checked && <CheckIcon size={10}/>}
                    </PanelTileCheck>
                )}
                <TileMedia>
                    <TileIcon>
                        {place && quick.useIcons
                            ? <PlaceIcon place={place} size={gridIconSize(gridSize)}/>
                            : <PathIcon isDirectory={entry.isDirectory} name={entry.name}
                                        path={entry.fullPath} size={gridIconSize(gridSize)}/>}
                    </TileIcon>
                </TileMedia>
                <Caption>
                    <TileName>{place?.name || entry.name}</TileName>
                    <TileMeta>{metaOf(entry)}</TileMeta>
                </Caption>
            </Tile>
        );
    };

    const row = (entry: FileEntry) => {
        const place = quickPlace(quick, entry.fullPath);
        const checked = selected.has(entry.fullPath);

        return (
            <Row
                as="div"
                $height={rowHeight}
                $selected={checked}
                data-path={entry.fullPath}
                key={entry.fullPath}
                onClick={(event) => select(event, entry.fullPath)}
                onContextMenu={(event) => onContextMenu?.(event, entry.fullPath, entry.isDirectory)}
                onDoubleClick={(event) => openEntry(event, entry)}
                title={entry.name}
            >
                {showCheckboxes && (
                    <SelectionBox
                        $checked={checked}
                        onClick={(event) => {
                            event.stopPropagation();
                            toggle(entry.fullPath);
                        }}
                        onDoubleClick={(event) => event.stopPropagation()}
                        title={checked ? t("deselect") : t("select")}
                        type="button"
                    >
                        {checked && <CheckIcon size={10}/>}
                    </SelectionBox>
                )}
                {place && quick.useIcons
                    ? <PlaceIcon place={place} size={iconSize}/>
                    : <PathIcon isDirectory={entry.isDirectory} name={entry.name}
                                path={entry.fullPath} size={iconSize}/>}
                <RowText>
                    <strong>{place?.name || entry.name}</strong>
                    <Meta>{metaOf(entry)}</Meta>
                </RowText>
            </Row>
        );
    };

    return (
        <PanelScroll
            onClick={(event) => {
                // A click on the folder's own surface takes the selection, as it does in the browser.
                if (!(event.target instanceof Element) || !event.target.closest("[data-path]"))
                    setSelected(new Set());
            }}
        >
            {listing.entries.length === 0
                ? <Empty>{t("this_folder_is_empty")}</Empty>
                : (
                    <>
                        {showCheckboxes && (
                            <GridSelectAll>
                                <SelectAll
                                    $checked={allSelected}
                                    $partial={someSelected}
                                    aria-label={allSelected ? t("select_none") : t("select_all")}
                                    onClick={(event) => {
                                        // The scroll box clears the selection on a click that misses
                                        // an entry; without this the select-all click is undone at once.
                                        event.stopPropagation();
                                        toggleAll();
                                    }}
                                    title={allSelected ? t("select_none") : t("select_all")}
                                    type="button"
                                >
                                    {allSelected ? <CheckIcon size={10}/> : someSelected ? <Dash/> : null}
                                </SelectAll>
                                <span>{allSelected ? t("select_none") : t("select_all")}</span>
                            </GridSelectAll>
                        )}

                        {groups.map((group) => {
                            const paths = group.items.map((entry) => entry.fullPath);
                            const chosen = paths.filter((item) => selected.has(item)).length;
                            const every = paths.length > 0 && chosen === paths.length;

                            return (
                                <GridSection key={group.id}>
                                    <GridHeader>
                                        {showCheckboxes && (
                                            <SelectAll
                                                $checked={every}
                                                $partial={chosen > 0 && !every}
                                                aria-label={every ? t("select_none") : t("select_all")}
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    togglePaths(paths, !every);
                                                }}
                                                title={every ? t("select_none") : t("select_all")}
                                                type="button"
                                            >
                                                {every ? <CheckIcon size={10}/> : chosen > 0 ? <Dash/> : null}
                                            </SelectAll>
                                        )}
                                        {t(group.label)}
                                        <GridCount>{group.items.length}</GridCount>
                                        <GridRule/>
                                    </GridHeader>

                                    {mode === "grid"
                                        ? <Tiles $size={gridSize}>{group.items.map(tile)}</Tiles>
                                        : <Rows>{group.items.map(row)}</Rows>}
                                </GridSection>
                            );
                        })}
                    </>
                )}
        </PanelScroll>
    );
}



