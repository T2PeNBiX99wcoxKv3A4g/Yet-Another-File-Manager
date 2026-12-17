import {isActive, subscribeActivity} from "../ui/activity";
import {useEffect, useRef, useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {fetchVideoInfo, liveVideoBase, videoStreamUrl} from "../api/files";
import {Range, rangeFill} from "../ui/inputs";
import {useVideoPreviewVolume} from "../ui/previewVolume";
import {
    CenterControl,
    FallbackNote,
    FallbackStage,
    formatTime,
    MediaControlRow,
    MediaControls,
    MediaTimes,
    MediaVolumeControl,
    VideoStage,
} from "../ui/mediaControls";
import {FileIcon, PlayIcon} from "./Icons";
import {
    applyMediaVolume,
    clampSeekTarget,
    clampStreamStartMs,
    mediaDuration,
    videoToggleAction,
} from "../utils/mediaPlayback";

interface NativeVideoStageProps {
    /** Physical path of the file; archive entries are already extracted by the preview pane. */
    path: string;
    poster: string | null;
    /** Play audio in video previews; off keeps the preview muted until the user uses the volume control. */
    videoAudio: boolean;
    /** Start playing as soon as the file is open; off waits for the play button. */
    videoAutoplay: boolean;
}

interface StreamState {
    key: number;
    url: string;
    /** Absolute position in the source file where this transcode stream starts, in seconds. */
    offsetSeconds: number;
}

/** Preview transcode cap: large enough for the details pane, small enough for a quick FFmpeg start. */
const MaxStreamWidth = 960;
const MaxStreamHeight = 540;

/**
 * The fallback video player for formats the web view cannot decode directly: the host's FFmpeg
 * backend transcodes the file to WebM (VP8 + Opus) over a loopback HTTP stream, and a real
 * <video> element plays it with the same custom control strip as the direct player. Seeking
 * restarts the stream at the requested offset because the chunked response is not seekable.
 */
export function NativeVideoStage({path, poster, videoAudio, videoAutoplay}: NativeVideoStageProps) {
    const t = useTranslation();
    const [status, setStatus] = useState<"connecting" | "ready" | "error">("connecting");
    const [playing, setPlaying] = useState(false);
    const [hover, setHover] = useState(false);
    const [duration, setDuration] = useState(0);
    const [position, setPosition] = useState(0);
    const [scrub, setScrub] = useState<number | null>(null);
    const [stream, setStream] = useState<StreamState | null>(null);
    const {volume, changeVolume, toggleMute} = useVideoPreviewVolume(videoAudio, videoAutoplay, path);

    const stageRef = useRef<HTMLDivElement | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const scrubRef = useRef<number | null>(null);
    const baseRef = useRef<string | null>(null);
    const streamRef = useRef<StreamState | null>(stream);
    const durationRef = useRef(0);
    const autoplayRef = useRef(videoAutoplay);
    const statusRef = useRef(status);
    const failedRef = useRef(false);
    const endedRef = useRef(false);
    const wantPlayRef = useRef(false);
    const resumeOnActiveRef = useRef(false);
    const firstLoadRef = useRef(true);
    const streamSeqRef = useRef(0);

    streamRef.current = stream;
    autoplayRef.current = videoAutoplay;
    statusRef.current = status;

    const startPlay = (video: HTMLVideoElement) => {
        const key = streamRef.current?.key;
        setPlaying(true);
        const reject = () => {
            if (streamRef.current?.key !== key || videoRef.current !== video)
                return;
            wantPlayRef.current = false;
            setPlaying(false);
        };

        try {
            void video.play().catch(reject);
        } catch {
            reject();
        }
    };

    const fail = () => {
        if (failedRef.current)
            return;

        failedRef.current = true;
        wantPlayRef.current = false;
        resumeOnActiveRef.current = false;
        setPlaying(false);
        setStatus("error");
    };

    /** Opens a new stream at the absolute seconds offset, playing once its metadata loads if asked. */
    const startAt = (seconds: number, play: boolean) => {
        const base = baseRef.current;
        if (!base)
            return;

        const total = durationRef.current;
        const target = clampSeekTarget(seconds, total);
        if (total > 0 && target >= total) {
            endedRef.current = true;
            wantPlayRef.current = false;
            resumeOnActiveRef.current = false;
            videoRef.current?.pause();
            setPlaying(false);
            setPosition(total);
            return;
        }

        const startMs = clampStreamStartMs(target * 1000, total * 1000);
        scrubRef.current = null;
        setScrub(null);
        endedRef.current = false;
        resumeOnActiveRef.current = false;
        wantPlayRef.current = play;
        setPlaying(play);
        setPosition(target);
        setStream({
            key: ++streamSeqRef.current,
            url: videoStreamUrl(base, path, startMs, MaxStreamWidth, MaxStreamHeight),
            offsetSeconds: startMs / 1000,
        });
    };

    useEffect(() => {
        let alive = true;

        setStatus("connecting");
        setPlaying(false);
        setHover(false);
        setDuration(0);
        setPosition(0);
        setScrub(null);
        setStream(null);
        failedRef.current = false;
        scrubRef.current = null;
        endedRef.current = false;
        wantPlayRef.current = false;
        resumeOnActiveRef.current = false;
        firstLoadRef.current = true;
        baseRef.current = null;
        durationRef.current = 0;
        streamRef.current = null;

        void (async () => {
            const base = await liveVideoBase();
            if (!alive)
                return;

            if (!base) {
                fail();
                return;
            }

            const info = await fetchVideoInfo(base, path);
            if (!alive)
                return;

            if (!info) {
                fail();
                return;
            }

            baseRef.current = base;
            const total = mediaDuration(info.durationMs / 1000);
            durationRef.current = total;
            setDuration(total);
            setStream({
                key: ++streamSeqRef.current,
                url: videoStreamUrl(base, path, 0, MaxStreamWidth, MaxStreamHeight),
                offsetSeconds: 0,
            });
        })();

        return () => {
            alive = false;
        };
    }, [path]);

    /** Pauses in the background and resumes a preview that was playing when the window returns. */
    useEffect(() => subscribeActivity((nowActive) => {
        const video = videoRef.current;
        if (!video)
            return;

        if (!nowActive) {
            if (!video.paused) {
                resumeOnActiveRef.current = true;
                video.pause();
            }
            return;
        }

        if (!resumeOnActiveRef.current)
            return;

        resumeOnActiveRef.current = false;
        if (!endedRef.current && statusRef.current === "ready" && video.paused)
            startPlay(video);
    }), []);

    useEffect(() => {
        const video = videoRef.current;
        if (video)
            applyMediaVolume(video, volume);
    }, [volume, stream?.key]);

    const togglePlay = () => {
        if (status !== "ready")
            return;

        const video = videoRef.current;
        if (!video)
            return;

        const start = streamRef.current?.offsetSeconds ?? 0;
        const action = videoToggleAction(
            endedRef.current,
            video.paused,
            start + video.currentTime,
            durationRef.current
        );
        if (action === "replay") {
            startAt(0, true);
            return;
        }

        if (action === "pause") {
            wantPlayRef.current = false;
            resumeOnActiveRef.current = false;
            video.pause();
            setPlaying(false);
            return;
        }

        startPlay(video);
    };

    const handleLoadedMetadata = (video: HTMLVideoElement, current: StreamState) => {
        if (video !== videoRef.current || streamRef.current?.key !== current.key)
            return;

        if (durationRef.current <= 0) {
            const fallback = mediaDuration(video.duration);
            if (fallback > 0) {
                durationRef.current = fallback;
                setDuration(fallback);
            }
        }

        setStatus("ready");
        setPosition(current.offsetSeconds);

        const initial = firstLoadRef.current;
        firstLoadRef.current = false;
        const shouldPlay = (initial ? autoplayRef.current : wantPlayRef.current) && isActive();
        wantPlayRef.current = false;
        if (shouldPlay)
            startPlay(video);
    };

    const handleEnded = (video: HTMLVideoElement) => {
        if (video !== videoRef.current)
            return;

        endedRef.current = true;
        wantPlayRef.current = false;
        resumeOnActiveRef.current = false;
        setPlaying(false);
        setPosition(durationRef.current);
    };

    const previewSeek = (seconds: number) => {
        const target = clampSeekTarget(seconds, durationRef.current);
        scrubRef.current = target;
        setScrub(target);
    };

    // Dragging only moves the thumb; the stream restarts once on release instead of per pixel.
    const commitSeek = () => {
        const target = scrubRef.current;
        if (target === null)
            return;

        scrubRef.current = null;
        setScrub(null);
        startAt(target, (playing || wantPlayRef.current) && !endedRef.current);
    };

    const handleError = (video: HTMLVideoElement) => {
        if (video !== videoRef.current)
            return;
        // An aborted load belongs to the stream that was just replaced by a seek.
        if (video.error?.code === 1)
            return;
        fail();
    };

    if (status === "error")
        return (
            <FallbackStage>
                {poster ? <img alt="" src={poster}/> : <FileIcon size={64}/>}
                <FallbackNote>{t("cannot_play_this_format_here")}</FallbackNote>
            </FallbackStage>
        );

    return (
        <VideoStage
            onClick={togglePlay}
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => setHover(false)}
            ref={stageRef}
        >
            {status !== "ready" && (poster
                ? <FallbackStage><img alt="" src={poster}/></FallbackStage>
                : <FileIcon size={64}/>)}

            {stream && (
                <video
                    controls={false}
                    key={stream.key}
                    onDurationChange={(event) => {
                        if (durationRef.current > 0)
                            return;

                        const fallback = mediaDuration(event.currentTarget.duration);
                        if (fallback > 0) {
                            durationRef.current = fallback;
                            setDuration(fallback);
                        }
                    }}
                    onEnded={(event) => handleEnded(event.currentTarget)}
                    onError={(event) => handleError(event.currentTarget)}
                    onLoadedMetadata={(event) => handleLoadedMetadata(event.currentTarget, stream)}
                    onPause={(event) => {
                        if (event.currentTarget === videoRef.current && !endedRef.current)
                            setPlaying(false);
                    }}
                    onPlay={(event) => {
                        if (event.currentTarget === videoRef.current)
                            setPlaying(true);
                    }}
                    onTimeUpdate={(event) => {
                        const video = event.currentTarget;
                        if (video !== videoRef.current || endedRef.current)
                            return;

                        const total = durationRef.current;
                        const absolute = stream.offsetSeconds + video.currentTime;
                        setPosition(total > 0 ? Math.min(total, Math.max(0, absolute)) : Math.max(0, absolute));
                    }}
                    playsInline
                    poster={poster ?? undefined}
                    preload="auto"
                    ref={videoRef}
                    src={stream.url}
                />
            )}

            {status === "connecting" && <FallbackNote>{t("loading")}</FallbackNote>}

            {status === "ready" && (
                <>
                    <CenterControl
                        $play
                        $visible={!playing}
                        aria-label={t("play")}
                        onClick={(event) => {
                            event.stopPropagation();
                            togglePlay();
                        }}
                        title={t("play")}
                        type="button"
                    >
                        <PlayIcon size={28}/>
                    </CenterControl>

                    <MediaControls $visible={hover} onClick={(event) => event.stopPropagation()}>
                        <MediaTimes>
                            <span>{formatTime(position)}</span>
                            <span>{formatTime(duration)}</span>
                        </MediaTimes>
                        <MediaControlRow>
                            <Range
                                $fill={rangeFill(scrub ?? position, 0, duration || 0)}
                                aria-label={t("seek")}
                                max={duration || 0}
                                min={0}
                                onBlur={commitSeek}
                                onChange={(event) => previewSeek(Number(event.target.value))}
                                onKeyUp={(event) => {
                                    if (event.key.startsWith("Arrow") || event.key === "Home" || event.key === "End")
                                        commitSeek();
                                }}
                                onPointerCancel={commitSeek}
                                onPointerUp={commitSeek}
                                step={0.1}
                                type="range"
                                value={Math.min(scrub ?? position, duration || 0)}
                            />
                            <MediaVolumeControl
                                muteLabel={t("mute")}
                                onToggleMute={toggleMute}
                                onVolumeChange={changeVolume}
                                unmuteLabel={t("unmute")}
                                volume={volume}
                                volumeLabel={t("volume")}
                            />
                        </MediaControlRow>
                    </MediaControls>
                </>
            )}
        </VideoStage>
    );
}
