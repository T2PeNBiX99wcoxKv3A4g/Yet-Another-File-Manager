import {useEffect, useState, useSyncExternalStore} from "react";
import {readStoredNumber, writeStoredNumber} from "../storage";

/** One preview level shared by video and audio; 0 means muted. */
const VOLUME_KEY = "yafm.preview.volume";
/** Last audible level, so unmuting after silence restores the saved level instead of jumping to 1. */
const AUDIBLE_KEY = "yafm.preview.volume.audible";

export function clampVolume(value: number): number {
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
}

/** Applies one effective level to a media element so output and the controls can never disagree. */
export function applyMediaVolume(element: HTMLMediaElement, volume: number) {
    element.volume = volume;
    element.muted = volume <= 0;
}

let remembered: number | null = null;
let audible: number | null = null;
const listeners = new Set<() => void>();

/**
 * Reads the remembered level lazily: the host's stored state is loaded right before the first
 * component mounts, which is after this module has been evaluated.
 */
function readRemembered(): number {
    remembered ??= clampVolume(readStoredNumber(VOLUME_KEY, 1));
    return remembered;
}

/** The saved level an unmute restores; a muted saved level falls back to the last audible one. */
function readAudible(): number {
    if (audible === null) {
        const saved = readRemembered();
        const stored = saved > 0 ? saved : clampVolume(readStoredNumber(AUDIBLE_KEY, 1));
        audible = stored > 0 ? stored : 1;
    }
    return audible;
}

function writeRemembered(value: number) {
    const clamped = clampVolume(value);
    const changed = clamped !== readRemembered();

    if (clamped > 0 && clamped !== readAudible()) {
        audible = clamped;
        writeStoredNumber(AUDIBLE_KEY, clamped);
    }

    if (!changed)
        return;

    remembered = clamped;
    writeStoredNumber(VOLUME_KEY, clamped);
    for (const listener of listeners)
        listener();
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

function useRememberedVolume(): number {
    return useSyncExternalStore(subscribe, readRemembered, readRemembered);
}

export interface PreviewVolumeControls {
    /** The effective level shown by the slider; 0 draws the muted speaker. */
    volume: number;
    changeVolume: (volume: number) => void;
    toggleMute: () => void;
}

/** The shared controls for a preview that always uses the remembered level (audio). */
export function usePreviewVolume(): PreviewVolumeControls {
    const volume = useRememberedVolume();

    return {
        volume,
        changeVolume: (next) => writeRemembered(next),
        toggleMute: () => writeRemembered(volume > 0 ? 0 : readAudible()),
    };
}

interface VideoGate {
    key: unknown;
    videoAudio: boolean;
    activated: boolean;
    settingMuted: boolean;
}

/**
 * The video previews' level. Autoplaying videos start muted and only adopt the remembered level
 * after the user interacts with the app (like a social feed), because browsers block unmuted
 * autoplay and a preview should not surprise anyone with sound. `videoAudio` off keeps previews
 * muted even after interaction; the speaker and slider still unmute explicitly. Changing the file
 * resets the interaction gate, never the shared remembered level.
 */
export function useVideoPreviewVolume(
    videoAudio: boolean,
    autoplay: boolean,
    resetKey: unknown,
): PreviewVolumeControls {
    const remembered = useRememberedVolume();
    const [gate, setGate] = useState<VideoGate>(() => ({
        key: resetKey,
        videoAudio,
        activated: !autoplay,
        settingMuted: !videoAudio,
    }));

    let activated = gate.activated;
    let settingMuted = gate.settingMuted;

    // Adjust synchronously during render so a new file or a setting change is never audible for a frame.
    if (gate.key !== resetKey) {
        activated = !autoplay;
        settingMuted = !videoAudio;
        setGate({key: resetKey, videoAudio, activated, settingMuted});
    } else if (gate.videoAudio !== videoAudio) {
        settingMuted = !videoAudio;
        setGate({...gate, videoAudio, settingMuted});
    }

    const gated = autoplay && videoAudio && !activated;

    useEffect(() => {
        if (!gated)
            return;

        const wake = (event: Event) => {
            const target = event.target;
            // The volume control handles its own pointer and key events: auto-restoring here first
            // would make a speaker click on a muted preview mute it instead of restoring the level.
            if (target instanceof Element && target.closest("[data-media-volume]"))
                return;

            setGate((current) => current.activated
                ? current
                : {...current, activated: true});
        };

        window.addEventListener("pointerdown", wake, {passive: true});
        window.addEventListener("keydown", wake);
        return () => {
            window.removeEventListener("pointerdown", wake);
            window.removeEventListener("keydown", wake);
        };
    }, [gated]);

    const volume = gated || settingMuted ? 0 : remembered;

    const changeVolume = (next: number) => {
        writeRemembered(next);
        setGate((current) => ({...current, activated: true, settingMuted: false}));
    };

    return {
        volume,
        changeVolume,
        toggleMute: () => changeVolume(volume > 0 ? 0 : readAudible()),
    };
}
