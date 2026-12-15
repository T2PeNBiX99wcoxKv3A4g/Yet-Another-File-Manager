import styled from "styled-components";
import {flushStoredState} from "../storage";
import {Range, rangeFill} from "./inputs";
import {SpeakerIcon, SpeakerMutedIcon} from "./mediaIcons";

/** Seconds as m:ss, or h:mm:ss once the media is longer than an hour. */
export function formatTime(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds < 0)
        return "0:00";

    const total = Math.floor(seconds);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const rest = total % 60;

    return hours > 0
        ? `${hours}:${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`
        : `${minutes}:${String(rest).padStart(2, "0")}`;
}

/** The layer a video or audio preview draws its stage in, filling the media box. */
export const MediaStage = styled.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    > audio {
        display: none;
    }
`;

/** The stage a video preview draws in; the picture fills the box and clicks toggle playback. */
export const VideoStage = styled(MediaStage)`
    video,
    canvas {
        width: 100%;
        height: 100%;
        cursor: pointer;
    }

    canvas {
        display: block;
        object-fit: contain;
    }
`;

/** The round play or pause button over the middle of a media stage. */
export const CenterControl = styled.button<{ $visible: boolean; $play?: boolean }>`
    position: absolute;
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 50%;
    /* A media control stays dark in both palettes: the picture behind it is either way. */
    background: rgba(8, 10, 18, 0.62);
    color: #fff;
    cursor: pointer;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    opacity: ${({$visible}) => $visible ? 1 : 0};
    transform: ${({$visible}) => $visible ? "scale(1)" : "scale(0.82)"};
    pointer-events: ${({$visible}) => $visible ? "auto" : "none"};
    transition: opacity 180ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
    background 140ms ease, border-color 140ms ease;

    svg {
        margin-left: ${({$play = true}) => $play ? "3px" : "0"};
        fill: currentColor;
        stroke: currentColor;
    }

    &:hover {
        border-color: var(--border-color-focus);
        background: rgba(var(--bg-rgb), 0.86);
        transform: scale(1.06);
    }
`;

/** The bottom strip of a media stage; it appears while the pointer is over the stage. */
export const MediaControls = styled.div<{ $visible: boolean }>`
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 24px 10px 8px;
    background: linear-gradient(to top, rgba(var(--bg-rgb), 0.92), rgba(var(--bg-rgb), 0));
    opacity: ${({$visible}) => $visible ? 1 : 0};
    transform: translateY(${({$visible}) => $visible ? "0" : "8px"});
    pointer-events: ${({$visible}) => $visible ? "auto" : "none"};
    transition: opacity 160ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
`;

/** The elapsed and total time under a media stage. */
export const MediaTimes = styled.div`
    display: flex;
    justify-content: space-between;
    color: #e2e8f0;
    font-family: var(--font-mono);
    font-size: 10px;
    font-variant-numeric: tabular-nums;
`;

/** The seek slider with a button beside it, kept on one baseline. */
export const MediaControlRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;

    > input[type="range"] {
        flex: 1;
        min-width: 0;
        width: auto;
    }
`;

/** A small icon button on a media control strip, such as the video speaker toggle. */
export const MediaIconButton = styled.button`
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: #e2e8f0;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease;

    &:hover {
        background: rgba(255, 255, 255, 0.14);
        color: #fff;
    }
`;

/** The speaker toggle and its compact slider, grouped after the seek bar. */
const MediaVolume = styled.div<{ "data-media-volume"?: string }>`
    display: flex;
    align-items: center;
    flex-shrink: 0;
    gap: 4px;

    > input[type="range"] {
        width: 54px;
        flex: none;
    }
`;

interface MediaVolumeControlProps {
    /** Effective level in 0..1 where 0 is muted and draws the slashed speaker. */
    volume: number;
    onVolumeChange: (volume: number) => void;
    onToggleMute: () => void;
    /** Translated labels passed in so this shared control stays i18n-agnostic. */
    volumeLabel: string;
    muteLabel: string;
    unmuteLabel: string;
}

/**
 * The speaker button and volume slider shared by the video and audio previews. It sits in the
 * seek row after the seek slider so both controls fit the narrow details pane and look the same.
 * There is no separate mute flag: volume 0 is mute, so the slider and icon always agree.
 */
export function MediaVolumeControl({
    volume,
    onVolumeChange,
    onToggleMute,
    volumeLabel,
    muteLabel,
    unmuteLabel
}: MediaVolumeControlProps) {
    const muted = volume <= 0;
    const toggleLabel = muted ? unmuteLabel : muteLabel;

    return (
        <MediaVolume
            data-media-volume=""
            onClick={flushStoredState}
            onKeyUp={flushStoredState}
            onPointerUp={flushStoredState}
        >
            <MediaIconButton
                aria-label={toggleLabel}
                onClick={onToggleMute}
                title={toggleLabel}
                type="button"
            >
                {muted ? <SpeakerMutedIcon size={15}/> : <SpeakerIcon size={15}/>}
            </MediaIconButton>
            <Range
                $fill={rangeFill(volume, 0, 1)}
                aria-label={volumeLabel}
                max={1}
                min={0}
                onChange={(event) => onVolumeChange(Number(event.target.value))}
                step={0.01}
                title={volumeLabel}
                type="range"
                value={Math.min(1, Math.max(0, volume))}
            />
        </MediaVolume>
    );
}

/** What a media box shows when the web view cannot decode the file: its poster or icon. */
export const FallbackStage = styled.div`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    overflow: hidden;

    img {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        -webkit-user-drag: none;
    }

    svg {
        color: var(--text-muted);
    }
`;

/** The quiet reason under a fallback stage, so a failed preview says why instead of going blank. */
export const FallbackNote = styled.span`
    position: absolute;
    bottom: 10px;
    left: 50%;
    max-width: calc(100% - 20px);
    padding: 3px 9px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: rgba(var(--bg-rgb), 0.86);
    color: var(--text-secondary);
    font-family: var(--font-sans);
    font-size: 10px;
    line-height: 1.4;
    text-align: center;
    transform: translateX(-50%);
`;
