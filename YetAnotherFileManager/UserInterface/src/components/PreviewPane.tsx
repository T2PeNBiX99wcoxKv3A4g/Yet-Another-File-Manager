import {type PointerEvent as ReactPointerEvent, useEffect, useMemo, useRef, useState, useSyncExternalStore} from "react";
import styled from "styled-components";
import {previewText, type TextPreview} from "../api/textPreview";
import {useArchiveEntryPath, useIcon, useMediaUrl, usePdfPreview, useThumbnail} from "../api/icons";
import {latestSettings, subscribeSettings} from "../api/settings";
import {readStoredNumber, writeStoredNumber} from "../storage";
import {isArchiveLocation} from "../utils/format";
import {isSshLocation} from "../sshLocation";
import {previewKindOf} from "../preview";
import {previewTextChunks} from "../utils/textPreview";
import {paneSurface} from "../ui/panel";
import {Range, rangeFill} from "../ui/inputs";
import {useVideoPreviewVolume} from "../ui/previewVolume";
import {useMediaElementFade} from "../ui/fadedMedia";
import {
    CenterControl,
    formatTime,
    MediaControlRow,
    MediaControls,
    MediaTimes,
    MediaVolumeControl,
    VideoStage,
} from "../ui/mediaControls";
import {AudioPlayer} from "./AudioPlayer";
import {NativeVideoStage} from "./NativeVideoStage";
import {ModelViewer} from "./ModelViewer";
import {FileIcon, FolderIcon, PlayIcon} from "./Icons";
import {BuiltinIcon, iconForName} from "../icons/fileTypes";
import {Timestamp} from "./Timestamp";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {clampSeekTarget, mediaDuration, videoToggleAction} from "../utils/mediaPlayback";

export interface PreviewInfo {
    name: string;
    /** The file used for the preview; for recycled entries this is the stored `$R` content. */
    path: string;
    isDirectory: boolean;
    size: number;
    modified: number;
    created?: number;
    fields: { label: string; value: string; time?: number }[];
}

interface PreviewPaneProps {
    info: PreviewInfo | null;
    width: number;
    onWidth: (width: number) => void;
    /** Persists the width once the drag ends, instead of on every pointer move. */
    onWidthCommit?: (width: number) => void;
    /** Open or closed; the width animates instead of the pane disappearing. */
    open?: boolean;
    /** The host platform; the native fallback player streams a transcode from the host's FFmpeg backend. */
    platform?: string;
    /** Play audio in video previews; off keeps previews muted until the user uses the volume control. */
    videoAudio: boolean;
    /** Start a video preview automatically; off means the user presses play. */
    videoAutoplay: boolean;
    /** A note such as "3 items selected". */
    selectionNote?: string;
    /** Text shown in the otherwise empty pane when nothing is selected. */
    emptyNote?: string;
}

const VideoExtensions = new Set([
    "mp4", "webm", "mkv", "mov", "m4v", "avi", "wmv", "ogv",
    "mpg", "mpeg", "3gp", "3g2", "ts", "m2ts", "mts", "flv", "asf", "vob",
    "rm", "rmvb", "f4v", "mxf", "nut", "dv", "m1v", "m2v", "mpv", "divx", "xvid",
]);
const AudioExtensions = new Set(["mp3", "m4a", "wav", "flac", "ogg", "oga", "aac"]);
/**
 * The pictures the details pane knows about. Every format is decoded by the backend into a WebP
 * thumbnail; formats it cannot read fall back to the file's icon.
 */
const ImageExtensions = new Set([
    "png", "jpg", "jpeg", "jfif", "jpe", "gif", "webp", "bmp", "avif", "ico", "svg", "svgz", "apng",
    "heic", "heif", "tif", "tiff", "psd", "psb", "tga", "dds", "hdr", "exr", "pcx", "dib", "jxl",
    "qoi", "pnm", "pbm", "pgm", "ppm", "pam", "ff", "cur",
]);

/**
 * Large text previews are drawn in chunks so the browser only lays out the part near the
 * viewport. A single 256 KB YAML node used to block the UI thread for ~0.7 s when inserted.
 */
function PreviewText({text}: {text: string}) {
    const chunks = useMemo(() => previewTextChunks(text), [text]);

    return (
        <Pre>
            {chunks.map((chunk, index) => (
                <PreChunk $lines={chunk.lines} key={index}>{chunk.text}</PreChunk>
            ))}
        </Pre>
    );
}

/**
 * The right-side details pane shared by the file browser and the recycle bin. The media area shows
 * an image, a playable video/audio file, or the entry's icon; the splitter on its left resizes it.
 */
export function PreviewPane({
                                info,
                                width,
                                onWidth,
                                onWidthCommit,
                                open = true,
                                platform,
                                videoAudio,
                                videoAutoplay,
                                selectionNote,
                                emptyNote
                            }: PreviewPaneProps) {
    const t = useTranslation();
    const settings = useSyncExternalStore(subscribeSettings, latestSettings, latestSettings);
    // Audio previews have their own autoplay setting; before the settings arrive the default stays off.
    const audioAutoplay = settings?.previewAudioAutoplay ?? false;
    const [nativeMedia, setNativeMedia] = useState<string | null>(null);
    const [videoFailed, setVideoFailed] = useState(false);
    // The fallback streams a transcode from the host's FFmpeg backend, which runs on Windows and
    // Linux. An unknown platform a failed video stays a poster instead of opening a dead player.
    const nativeVideo = platform === "windows" || platform === "linux";
    const [playing, setPlaying] = useState(false);
    const [videoHover, setVideoHover] = useState(false);
    const [duration, setDuration] = useState(0);
    const [position, setPosition] = useState(0);
    const [textPreview, setTextPreview] = useState<{ path: string; preview: TextPreview } | null>(null);
    const [pdfFailed, setPdfFailed] = useState(false);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const panelRef = useRef<HTMLElement | null>(null);
    const drag = useRef<{ x: number; width: number; latest: number; applied: number; frame: number; moved: boolean } | null>(null);
    const mediaDrag = useRef<{ y: number; height: number; latest: number; applied: number; frame: number; moved: boolean } | null>(null);
    const onWidthRef = useRef(onWidth);
    onWidthRef.current = onWidth;
    const onWidthCommitRef = useRef(onWidthCommit);
    onWidthCommitRef.current = onWidthCommit;
    const [mediaHeight, setMediaHeight] = useState(() => {
        const saved = readStoredNumber("yafm.preview.media.height", 210);
        return Math.min(560, Math.max(80, saved));
    });

    useEffect(() => () => {
        if (drag.current?.frame) cancelAnimationFrame(drag.current.frame);
        if (mediaDrag.current?.frame) cancelAnimationFrame(mediaDrag.current.frame);
        drag.current = null;
        mediaDrag.current = null;
    }, []);

    // A collapsed pane asks for nothing: holding an arrow key through a folder used to request a
    // thumbnail, a media URL and a text preview for every entry it passed. An SSH file is a remote
    // virtual path the local preview endpoints cannot read, so it only shows its metadata and icon.
    const path = open ? info?.path ?? null : null;
    const localPath = path && !isSshLocation(path) ? path : null;
    const archivePath = useArchiveEntryPath(localPath);
    // A normal path is usable at once; the archive copy lags the selection by one render, which
    // used to start a video on the previous entry's URL.
    const previewPath = !localPath ? null : isArchiveLocation(localPath) ? archivePath : localPath;
    const extension = info ? extensionOf(info.name) : "";
    const video = !!info && !info.isDirectory && VideoExtensions.has(extension);
    const audio = !!info && !info.isDirectory && AudioExtensions.has(extension);
    const image = !!info && !info.isDirectory && ImageExtensions.has(extension);
    const model = !!info && !info.isDirectory && previewKindOf(info.name) === "model";
    const pdf = !!info && !info.isDirectory && extension === "pdf";
    // Plain text is decided by content, so an extensionless file or an unknown suffix still gets
    // a preview; media, models and PDFs keep their own preview first.
    const text = !!info && !info.isDirectory && !video && !audio && !image && !model && !pdf;
    const shownText = textPreview?.path === previewPath ? textPreview.preview : null;
    const hasText = shownText?.text != null;

    const poster = useThumbnail(video ? previewPath : null, 512, info?.modified ?? 0);
    // The pane is wide enough to want the largest thumbnail the backend holds, not the tile size.
    const imagePreview = useThumbnail(image ? previewPath : null, 1024, info?.modified ?? 0);
    const modelPoster = useThumbnail(model ? previewPath : null, 1024, info?.modified ?? 0);
    const media = useMediaUrl(video || audio ? previewPath : null, info?.modified ?? 0, extension);
    const pdfPreview = usePdfPreview(pdf ? previewPath : null, info?.modified ?? 0);
    // Use the same large/jumbo request the grid uses for its tiles, and scale it like gridIconSize:
    // the preview box is resizable, so the icon follows its height up to the grid's 160px cap.
    const icon = useIcon(!video && !audio && !image && !model && !pdf && !hasText ? previewPath : null,
        info?.isDirectory ?? false, true);
    const iconSize = Math.max(40, Math.min(mediaHeight - 56, 160));
    const {volume, changeVolume: changeVideoVolume, toggleMute: toggleVideoAudio} =
        useVideoPreviewVolume(videoAudio, videoAutoplay, media);
    const browserVideo = Boolean(video && media && !videoFailed && nativeMedia !== media);
    const videoFade = useMediaElementFade(videoRef, volume, media, browserVideo);

    useEffect(() => {
        setNativeMedia(null);
        setVideoFailed(false);
        setPlaying(false);
        setVideoHover(false);
        setDuration(0);
        setPosition(0);
    }, [media]);

    useEffect(() => {
        setNativeMedia(null);
        setVideoFailed(false);
        setPdfFailed(false);
    }, [path, videoAudio, platform]);

    useEffect(() => {
        if (!previewPath || !text) {
            setTextPreview(null);
            return;
        }

        let alive = true;
        setTextPreview(null);

        void previewText(previewPath).then((preview) => {
            if (alive) setTextPreview({path: previewPath, preview});
        }, () => {
            if (alive) {
                setTextPreview({
                    path: previewPath,
                    preview: {text: null, truncated: false, error: t("could_not_read_this_file"), binary: false},
                });
            }
        });

        return () => {
            alive = false;
        };
    }, [previewPath, text]);

    if (!info && !emptyNote)
        return null;

    const resetWidth = () => {
        onWidth(320);
        onWidthCommit?.(320);
    };

    const start = (event: ReactPointerEvent) => {
        // A narrow window can shrink the pane below its remembered width; dragging starts from
        // what is actually on screen, so the divider does not jump when the pointer moves.
        const actual = panelRef.current?.getBoundingClientRect().width ?? width;

        drag.current = {
            x: event.clientX,
            width: actual,
            latest: actual,
            applied: actual,
            frame: 0,
            moved: false,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const move = (event: ReactPointerEvent) => {
        const current = drag.current;
        if (!current)
            return;

        // No upper bound: a large monitor may need a panel wider than the old 560px limit.
        const next = Math.max(220, current.width + current.x - event.clientX);
        if (next === current.latest)
            return;

        current.latest = next;
        current.moved = true;

        if (current.frame === 0)
            current.frame = requestAnimationFrame(() => {
                current.frame = 0;
                if (current.applied === current.latest) return;

                current.applied = current.latest;
                onWidthRef.current(current.latest);
            });
    };

    const end = (event: ReactPointerEvent) => {
        const current = drag.current;
        drag.current = null;

        if (current) {
            if (current.frame !== 0) cancelAnimationFrame(current.frame);

            if (current.applied !== current.latest) {
                current.applied = current.latest;
                onWidthRef.current(current.latest);
            }

            if (current.moved) onWidthCommitRef.current?.(current.latest);
        }

        event.currentTarget.releasePointerCapture(event.pointerId);
    };

    const startMedia = (event: ReactPointerEvent) => {
        mediaDrag.current = {
            y: event.clientY,
            height: mediaHeight,
            latest: mediaHeight,
            applied: mediaHeight,
            frame: 0,
            moved: false,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const moveMedia = (event: ReactPointerEvent) => {
        const current = mediaDrag.current;
        if (!current)
            return;

        // No upper bound: a large monitor or a wide picture may want the whole pane.
        const next = Math.max(80, current.height + event.clientY - current.y);
        if (next === current.latest)
            return;

        current.latest = next;
        current.moved = true;

        if (current.frame === 0)
            current.frame = requestAnimationFrame(() => {
                current.frame = 0;
                if (current.applied === current.latest) return;

                current.applied = current.latest;
                setMediaHeight(current.latest);
            });
    };

    const endMedia = (event: ReactPointerEvent) => {
        const current = mediaDrag.current;
        mediaDrag.current = null;

        if (current) {
            if (current.frame !== 0) cancelAnimationFrame(current.frame);

            if (current.applied !== current.latest) {
                current.applied = current.latest;
                setMediaHeight(current.latest);
            }

            if (current.moved) writeStoredNumber("yafm.preview.media.height", current.latest);
        }

        event.currentTarget.releasePointerCapture(event.pointerId);
    };

    if (!info)
        return (
            <Root $open={open}>
                {open && (
                    <Splitter
                        onPointerDown={start}
                        onPointerMove={move}
                        onPointerUp={end}
                        onDoubleClick={resetWidth}
                        title={t("drag_to_resize_double_click_to_reset")}
                    />
                )}

                <Panel $open={open} ref={panelRef} style={{width: open ? width : 0}}>
                    <Empty>
                        <FolderIcon size={56}/>
                        <span>{emptyNote}</span>
                    </Empty>
                </Panel>
            </Root>
        );

    const toggleVideo = () => {
        const element = videoRef.current;
        if (!element)
            return;

        const action = videoFade.isPausing()
            ? "play"
            : videoToggleAction(element.ended, element.paused, element.currentTime, element.duration);
        if (action === "pause") {
            setPlaying(false);
            videoFade.pause(element);
            return;
        }

        if (action === "replay") {
            element.currentTime = 0;
            setPosition(0);
        }

        setPlaying(true);
        videoFade.play(element, () => {
            if (videoRef.current === element)
                setPlaying(false);
        });
    };

    return (
        <Root $open={open}>
            {open && (
                <Splitter
                    onPointerDown={start}
                    onPointerMove={move}
                    onPointerUp={end}
                    onDoubleClick={resetWidth}
                    title={t("drag_to_resize_double_click_to_reset")}
                />
            )}

            <Panel $open={open} ref={panelRef} style={{width: open ? width : 0}}>
                <Media style={{height: mediaHeight}}>
                    {video
                        ? media
                            ? videoFailed
                                ? poster
                                    ? <img alt="" src={poster}/>
                                    : <FileIcon size={64}/>
                                : nativeMedia === media
                                ? (
                                    <NativeVideoStage
                                        key={media}
                                        path={previewPath!}
                                        poster={poster}
                                        videoAudio={videoAudio}
                                        videoAutoplay={videoAutoplay}
                                    />
                                )
                                : (
                                    <VideoStage
                                        onPointerEnter={() => setVideoHover(true)}
                                        onPointerLeave={() => setVideoHover(false)}
                                    >
                                        <video
                                            autoPlay={videoAutoplay}
                                            controls={false}
                                            key={media}
                                            onClick={toggleVideo}
                                            onDurationChange={(event) => setDuration(mediaDuration(event.currentTarget.duration))}
                                            onEnded={(event) => {
                                                const element = event.currentTarget;
                                                videoFade.handleEnded(element);
                                                setPlaying(false);
                                                setPosition(mediaDuration(element.duration) || element.currentTime);
                                            }}
                                            onError={(event) => {
                                                // An aborted load belongs to the file that was just left.
                                                if (event.currentTarget.error?.code === 1)
                                                    return;
                                                videoFade.handleEnded(event.currentTarget);
                                                setPlaying(false);
                                                if (nativeVideo) setNativeMedia(media);
                                                else setVideoFailed(true);
                                            }}
                                            onLoadedMetadata={(event) => {
                                                setDuration(mediaDuration(event.currentTarget.duration));
                                                setPosition(event.currentTarget.currentTime);
                                            }}
                                            onPause={(event) => {
                                                videoFade.handlePause(event.currentTarget);
                                                setPlaying(false);
                                            }}
                                            onPlay={(event) => {
                                                videoFade.handlePlay(event.currentTarget);
                                                setPlaying(true);
                                            }}
                                            onSeeked={(event) => {
                                                setPosition(event.currentTarget.currentTime);
                                                setPlaying(!event.currentTarget.paused && !videoFade.isPausing());
                                            }}
                                            onTimeUpdate={(event) => {
                                                // While a seek is in flight the element reports the seek
                                                // target; ignore older update ticks until it settles.
                                                if (event.currentTarget.seeking)
                                                    return;
                                                setPosition(event.currentTarget.currentTime);
                                            }}
                                            playsInline
                                            poster={poster ?? undefined}
                                            preload="metadata"
                                            ref={videoRef}
                                            src={media}
                                        />

                                        <CenterControl
                                            $play
                                            $visible={!playing}
                                            onClick={toggleVideo}
                                            title={t("play")}
                                            type="button"
                                        >
                                            <PlayIcon size={28}/>
                                        </CenterControl>

                                        <MediaControls $visible={videoHover} onClick={(event) => event.stopPropagation()}>
                                            <MediaTimes>
                                                <span>{formatTime(position)}</span>
                                                <span>{formatTime(duration)}</span>
                                            </MediaTimes>
                                            <MediaControlRow>
                                                <Range
                                                    $fill={rangeFill(position, 0, duration || 0)}
                                                    aria-label={t("seek")}
                                                    max={duration || 0}
                                                    min={0}
                                                    onChange={(event) => {
                                                        const element = videoRef.current;
                                                        if (!element)
                                                            return;

                                                        const next = clampSeekTarget(
                                                            Number(event.target.value),
                                                            mediaDuration(element.duration)
                                                        );
                                                        element.currentTime = next;
                                                        setPosition(next);
                                                    }}
                                                    step={0.1}
                                                    type="range"
                                                    value={Math.min(position, duration || 0)}
                                                />
                                                <MediaVolumeControl
                                                    muteLabel={t("mute")}
                                                    onToggleMute={toggleVideoAudio}
                                                    onVolumeChange={changeVideoVolume}
                                                    unmuteLabel={t("unmute")}
                                                    volume={volume}
                                                    volumeLabel={t("volume")}
                                                />
                                            </MediaControlRow>
                                        </MediaControls>
                                    </VideoStage>
                                )
                            : poster
                                ? <img alt="" src={poster}/>
                                : <FileIcon size={64}/>
                        : audio
                            ? media
                                ? <AudioPlayer autoplay={audioAutoplay} src={media}/>
                                : <FileIcon size={64}/>
                            : model
                                ? previewPath
                                    ? (
                                        <ModelViewer
                                            key={previewPath}
                                            path={previewPath}
                                            poster={modelPoster}
                                            version={info.modified}
                                        />
                                    )
                                    : <BuiltinIcon name={iconForName(info.name)} size={iconSize}/>
                                : image && imagePreview
                                ? (
                                    <PictureStage>
                                        <img
                                            alt=""
                                            decoding="async"
                                            loading="lazy"
                                            src={imagePreview}
                                        />
                                    </PictureStage>
                                )
                                : pdf && pdfPreview && !pdfFailed
                                    ? (
                                        <img
                                            alt=""
                                            decoding="async"
                                            loading="lazy"
                                            onError={() => setPdfFailed(true)}
                                            src={pdfPreview}
                                        />
                                    )
                                    : pdf
                                        ? <FileIcon size={64}/>
                                        : text && shownText?.text != null
                                            ? (
                                                <TextBox>
                                                    <PreviewText text={shownText.text}/>
                                                    {shownText.truncated && (
                                                        <TextNote>{t("showing_the_first_256_kb")}</TextNote>
                                                    )}
                                                </TextBox>
                                            )
                                            : icon
                                                ? <img alt="" height={iconSize} src={icon} width={iconSize}/>
                                                : info.isDirectory
                                                    ? <FolderIcon size={iconSize}/>
                                                    : <BuiltinIcon name={iconForName(info.name)} size={iconSize}/>}
                </Media>

                <MediaSplitter
                    onDoubleClick={() => {
                        setMediaHeight(210);
                        writeStoredNumber("yafm.preview.media.height", 210);
                    }}
                    onPointerDown={startMedia}
                    onPointerMove={moveMedia}
                    onPointerUp={endMedia}
                    title={t("drag_to_resize_double_click_to_reset")}
                />

                <Body>
                    <Name title={info.path}>{info.name}</Name>
                    {selectionNote && <Selection>{selectionNote}</Selection>}

                    <Fields>
                        {info.fields.map((field) => (
                            <Field key={field.label}>
                                <FieldLabel>{field.label}</FieldLabel>
                                <FieldValue title={field.value}>
                                    {field.time !== undefined ? <Timestamp value={field.time}/> : field.value}
                                </FieldValue>
                            </Field>
                        ))}
                    </Fields>
                </Body>
            </Panel>
        </Root>
    );
}

/** "PNG" style extension, lower case, without the dot. */
function extensionOf(name: string): string {
    const dot = name.lastIndexOf(".");
    return dot > 0 && dot < name.length - 1 ? name.slice(dot + 1).toLowerCase() : "";
}

const Root = styled.div<{ $open: boolean }>`
    display: flex;
    flex-shrink: 1;
    align-self: stretch;
    /* A closed pane must not keep a slot of its own; only a divider divides what is left. */
    min-width: ${({$open}) => $open ? "220px" : "0"};
    min-height: 0;
    /* The panel animates its width, so its floor has to travel with it: easing both over the same
       curve is what keeps the list from snapping a moment before the card has moved. */
    transition: min-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`;

/**
 * The drag handle of the details pane. It keeps its width so the pointer has somewhere to grab, but
 * draws nothing until it is hovered: the seam between the list and the pane is what the eye should
 * read, not the handle.
 */
const Splitter = styled.div`
    width: 7px;
    flex-shrink: 0;
    cursor: col-resize;
    /* The accent bar only exists while the pointer is on the handle, so it fades instead of
       appearing at once; the seam should swell into a grab target, not blink. */
    transition: background 130ms ease;

    &:hover {
        background: linear-gradient(
            to right,
            transparent 2px,
            rgba(var(--accent-rgb), 0.35) 2px,
            rgba(var(--accent-rgb), 0.35) 5px,
            transparent 5px
        );
    }
`;

/**
 * The pane is a card floating on the page, the shape the toolbar above the list already has: the
 * top, right and bottom gaps let the page show around it, and the splitter on its left keeps that
 * side off the list for us. The surface's border is what keeps the card readable when the window
 * has nothing behind it, so it is dropped only while the pane is closed: a zero-width pane still
 * paints that border, which would leave a hairline at the window edge, and its gap would be a hole
 * in the page rather than air around a card.
 */
const Panel = styled.aside<{ $open: boolean }>`
    display: flex;
    flex-direction: column;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    ${paneSurface}
    /* Keep the vertical gap while closing so the card's top edge stays put; only the right gap
       follows the width collapse. */
    margin: 8px ${({$open}) => $open ? "8px" : "0"} 8px 0;
    border-width: ${({$open}) => $open ? "1px" : "0"};
    font-family: var(--font-details), var(--font-cjk);
    transition: width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        margin-right 180ms cubic-bezier(0.22, 1, 0.36, 1),
        border-width 180ms cubic-bezier(0.22, 1, 0.36, 1);
`;

/** The details pane's empty state, used by the recycle bin when nothing is selected. */
const Empty = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 24px;
    color: var(--text-muted);
    font-size: 12px;
    text-align: center;
    /* The empty state is a glyph and a sentence, not something to highlight. */
    user-select: none;

    svg {
        color: var(--text-muted);
        opacity: 0.45;
    }
`;

const Media = styled.div`
    position: relative;
    display: grid;
    place-items: center;
    height: 210px;
    flex-shrink: 0;
    overflow: hidden;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.34);
    /* Only text is worth selecting in this pane. A drag that started on the picture, on its poster
       or on a file icon used to paint the web view's image highlight over the whole box. */
    user-select: none;

    /* Only a direct picture is fitted to the box. A picture in the stage below is not one of these:
       that stage gives it the full pane width and lets it grow taller than the box instead. */
    > img,
    video {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        /* A picture is not something to drag out of the pane either; the list is where a drag
           starts. */
        -webkit-user-drag: none;
    }

    audio {
        width: calc(100% - 20px);
    }

    svg {
        color: var(--text-muted);
    }
`;

/**
 * The picture's own layer. The media area is a fixed-height box that is too short for a tall picture,
 * so this layer only ever scrolls down: the picture is drawn at the width of the pane, its height
 * follows its own aspect ratio, and the sideways axis is closed off entirely so a wide picture can
 * never slide out of view. The picture is centred by a block-axis auto margin, which resolves to zero
 * once the picture is taller than the box: a centred flex or grid child would instead overflow past
 * the scroll origin, where its top pixels can never be reached again.
 */
const PictureStage = styled.div`
    position: absolute;
    inset: 0;
    display: flex;
    overflow-x: hidden;
    overflow-y: auto;

    img {
        display: block;
        width: 100%;
        height: auto;
        margin-block: auto;
        -webkit-user-drag: none;
    }
`;

const MediaSplitter = styled.div`
    height: 7px;
    flex-shrink: 0;
    border-top: 1px solid var(--border-color);
    cursor: row-resize;
    transition: background 120ms ease;

    &:hover {
        background: rgba(var(--accent-rgb), 0.25);
    }
`;

const TextBox = styled.div`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: auto;
    padding: 10px 12px;
    background: rgba(var(--bg-rgb), 0.5);
    /* The text preview is the one part of the media area that is meant to be read and copied, so it
       takes selection back from the box around it. */
    user-select: text;
`;

const Pre = styled.pre`
    margin: 0;
    color: var(--text-secondary);
    font-family: var(--font-preview), var(--font-cjk);
    font-size: 10px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    user-select: text;
`;

/** One lazily laid out block of the text preview; 10px font at 1.5 line-height is 15px a line. */
const PreChunk = styled.span<{ $lines: number }>`
    display: block;
    content-visibility: auto;
    contain-intrinsic-size: auto ${({$lines}) => $lines * 15}px;
`;

const TextNote = styled.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-sans);
    font-size: 10px;
`;

const Body = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 18px;
    /* The name and the metadata rows are text a reader may want to keep, so they stay selectable
       even though the picture above them is not. */
    user-select: text;
`;

const Name = styled.h2`
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
`;

const Selection = styled.span`
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 10px;
`;

const Fields = styled.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 12px;
`;

const Field = styled.div`
    display: grid;
    grid-template-columns: 84px minmax(0, 1fr);
    gap: 8px;
    font-size: 11px;
`;

const FieldLabel = styled.span`
    color: var(--text-muted);
`;

const FieldValue = styled.span`
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
`;
