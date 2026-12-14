import {useEffect, useRef, useState} from "react";
import styled from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {Range, rangeFill} from "../ui/inputs";
import {
    CenterControl,
    FallbackNote,
    FallbackStage,
    formatTime,
    MediaControls,
    MediaStage,
    MediaTimes,
} from "../ui/mediaControls";
import {MusicIcon, PauseIcon, PlayIcon} from "./Icons";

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
                onCanPlay={(event) => {
                    if (!autoplay || autoStarted.current) return;

                    autoStarted.current = true;
                    void event.currentTarget.play().catch(() => undefined);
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

            <CenterControl
                $play={!playing}
                $visible={!playing || hover}
                aria-label={t(playing ? "pause" : "play")}
                onClick={(event) => {
                    event.stopPropagation();
                    toggle();
                }}
                title={t(playing ? "pause" : "play")}
                type="button"
            >
                {playing ? <PauseIcon size={24}/> : <PlayIcon size={28}/>}
            </CenterControl>

            <MediaControls $visible={hover} onClick={(event) => event.stopPropagation()}>
                <MediaTimes>
                    <span>{formatTime(position)}</span>
                    <span>{formatTime(duration)}</span>
                </MediaTimes>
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
