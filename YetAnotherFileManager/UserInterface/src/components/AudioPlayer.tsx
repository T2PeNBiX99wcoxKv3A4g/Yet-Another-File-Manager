import {useEffect, useRef, useState} from "react";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {Range, rangeFill} from "../ui/inputs";
import {usePreviewVolume} from "../ui/previewVolume";
import {useMediaElementFade} from "../ui/fadedMedia";
import {
    CenterControl,
    FallbackNote,
    FallbackStage,
    formatTime,
    MediaControlRow,
    MediaControls,
    MediaStage,
    MediaTimes,
    MediaVolumeControl,
} from "../ui/mediaControls";
import {MusicIcon, PlayIcon} from "./Icons";
import {clampSeekTarget, mediaDuration, mediaToggleAction} from "../utils/mediaPlayback";

interface AudioPlayerProps {
    src: string;
    /** Start playing as soon as the file is ready; off stays paused until the play button is used. */
    autoplay: boolean;
}

/**
 * The audio preview's own player, drawn in the same dark stage and hover controls as a video.
 * A large note glyph behind the play button says the media is sound before anything is decoded.
 */
export function AudioPlayer({src, autoplay}: AudioPlayerProps) {
    const t = useTranslation();
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const autoStarted = useRef(false);
    const [playing, setPlaying] = useState(false);
    const [hover, setHover] = useState(false);
    const [duration, setDuration] = useState(0);
    const [position, setPosition] = useState(0);
    const [failed, setFailed] = useState(false);
    const {volume, changeVolume, toggleMute} = usePreviewVolume();
    const fade = useMediaElementFade(audioRef, volume, src, !failed);

    useEffect(() => {
        autoStarted.current = false;
        setPlaying(false);
        setHover(false);
        setDuration(0);
        setPosition(0);
        setFailed(false);
    }, [src]);

    const toggle = () => {
        const element = audioRef.current;
        if (!element) return;

        const action = fade.isPausing()
            ? "play"
            : mediaToggleAction(element.ended, element.paused, element.currentTime, element.duration);
        if (action === "pause") {
            setPlaying(false);
            fade.pause(element);
            return;
        }

        if (action === "replay") {
            element.currentTime = 0;
            setPosition(0);
        }

        setPlaying(true);
        fade.play(element, () => {
            if (audioRef.current === element)
                setPlaying(false);
        });
    };

    if (failed)
        return (
            <FallbackStage>
                <AudioGlyph aria-hidden><MusicIcon size={76}/></AudioGlyph>
                <FallbackNote>{t("cannot_play_this_format_here")}</FallbackNote>
            </FallbackStage>
        );

    return (
        <AudioStage
            onClick={toggle}
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => setHover(false)}
        >
            <audio
                autoPlay={autoplay}
                key={src}
                onCanPlay={(event) => {
                    if (!autoplay || autoStarted.current) return;

                    autoStarted.current = true;
                    const element = event.currentTarget;
                    setPlaying(true);
                    fade.play(element, () => {
                        if (audioRef.current === element)
                            setPlaying(false);
                    });
                }}
                onDurationChange={(event) => setDuration(mediaDuration(event.currentTarget.duration))}
                onEnded={(event) => {
                    const element = event.currentTarget;
                    fade.handleEnded(element);
                    setPlaying(false);
                    setPosition(mediaDuration(element.duration) || element.currentTime);
                }}
                onError={(event) => {
                    // An aborted load belongs to the file that was just left.
                    if (event.currentTarget.error?.code === 1)
                        return;
                    setPlaying(false);
                    setFailed(true);
                }}
                onLoadedMetadata={(event) => {
                    setDuration(mediaDuration(event.currentTarget.duration));
                    setPosition(event.currentTarget.currentTime);
                }}
                onPause={(event) => {
                    fade.handlePause(event.currentTarget);
                    setPlaying(false);
                }}
                onPlay={(event) => {
                    fade.handlePlay(event.currentTarget);
                    setPlaying(true);
                }}
                onSeeked={(event) => {
                    setPosition(event.currentTarget.currentTime);
                    setPlaying(!event.currentTarget.paused && !fade.isPausing());
                }}
                onTimeUpdate={(event) => {
                    // While a seek is in flight the element reports the seek target; ignore older
                    // update ticks until it settles.
                    if (event.currentTarget.seeking)
                        return;
                    setPosition(event.currentTarget.currentTime);
                }}
                preload="metadata"
                ref={audioRef}
                src={src}
            />

            <AudioGlyph aria-hidden><MusicIcon size={76}/></AudioGlyph>

            {!playing && (
                <CenterControl
                    $play
                    $visible
                    aria-label={t("play")}
                    onClick={(event) => {
                        event.stopPropagation();
                        toggle();
                    }}
                    title={t("play")}
                    type="button"
                >
                    <PlayIcon size={28}/>
                </CenterControl>
            )}

            <MediaControls $visible={hover} onClick={(event) => event.stopPropagation()}>
                <MediaTimes>
                    <span>{formatTime(position)}</span>
                    <span>{formatTime(duration)}</span>
                </MediaTimes>
                <MediaControlRow>
                    <Range
                        $fill={rangeFill(position, 0, duration)}
                        aria-label={t("seek")}
                        max={duration}
                        min={0}
                        onChange={(event) => {
                            const element = audioRef.current;
                            if (!element) return;

                            const next = clampSeekTarget(
                                Number(event.target.value),
                                mediaDuration(element.duration)
                            );
                            element.currentTime = next;
                            setPosition(next);
                        }}
                        step={0.1}
                        type="range"
                        value={Math.min(position, duration)}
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
        </AudioStage>
    );
}

const AudioStage = styled(MediaStage)`
    cursor: pointer;
`;

/** The oversized note glyph behind the controls; it only marks the stage as sound. */
const AudioGlyph = styled.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: 0.34;
    pointer-events: none;

    svg {
        color: inherit;
    }
`;
