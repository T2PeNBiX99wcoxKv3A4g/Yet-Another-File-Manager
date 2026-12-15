import {useEffect, useRef, useState} from "react";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {Range, rangeFill} from "../ui/inputs";
import {usePreviewVolume} from "../ui/previewVolume";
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

    useEffect(() => {
        autoStarted.current = false;
        setPlaying(false);
        setHover(false);
        setDuration(0);
        setPosition(0);
        setFailed(false);
    }, [src]);

    useEffect(() => {
        const element = audioRef.current;
        if (!element)
            return;

        element.volume = volume;
        element.muted = volume <= 0;
    }, [volume, src]);

    const toggle = () => {
        const element = audioRef.current;
        if (!element) return;

        if (element.paused)
            void element.play().catch(() => undefined);
        else
            element.pause();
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
                muted={volume <= 0}
                onCanPlay={(event) => {
                    if (!autoplay || autoStarted.current) return;

                    autoStarted.current = true;
                    const element = event.currentTarget;
                    element.volume = volume;
                    element.muted = volume <= 0;
                    void element.play().catch(() => undefined);
                }}
                onDurationChange={(event) => setDuration(event.currentTarget.duration || 0)}
                onEnded={() => {
                    setPlaying(false);
                    setPosition(duration);
                }}
                onError={(event) => {
                    // An aborted load belongs to the file that was just left.
                    if (event.currentTarget.error?.code === 1)
                        return;
                    setFailed(true);
                }}
                onLoadedMetadata={(event) => {
                    event.currentTarget.volume = volume;
                    event.currentTarget.muted = volume <= 0;
                    setDuration(event.currentTarget.duration || 0);
                    setPosition(event.currentTarget.currentTime);
                }}
                onPause={() => setPlaying(false)}
                onPlay={() => setPlaying(true)}
                onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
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
                        $fill={rangeFill(position, 0, duration || 0)}
                        aria-label={t("seek")}
                        max={duration || 0}
                        min={0}
                        onChange={(event) => {
                            const element = audioRef.current;
                            if (!element) return;

                            const next = Number(event.target.value);
                            element.currentTime = next;
                            setPosition(next);
                        }}
                        step={0.1}
                        type="range"
                        value={Math.min(position, duration || 0)}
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
