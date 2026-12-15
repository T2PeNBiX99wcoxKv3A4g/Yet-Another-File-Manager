import {useEffect, useRef, useState, useSyncExternalStore} from "react";
import {readStoredNumber, writeStoredNumber} from "../storage";

/** One preview level shared by video and audio; 0 means muted. */
const VOLUME_KEY = "yafm.preview.volume";

export function clampVolume(value: number): number {
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
}

let remembered: number | null = null;
const listeners = new Set<() => void>();

/**
 * Reads the remembered level lazily: the host's stored state is loaded right before the first
 * component mounts, which is after this module has been evaluated.
 */
function readRemembered(): number {
    remembered ??= clampVolume(readStoredNumber(VOLUME_KEY, 1));
    return remembered;
}

function writeRemembered(value: number) {
    const clamped = clampVolume(value);
    if (clamped === readRemembered())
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
    const lastNonZero = useRef(volume > 0 ? volume : 1);

    useEffect(() => {
        if (volume > 0)
            lastNonZero.current = volume;
    }, [volume]);

    const changeVolume = (next: number) => {
        const clamped = clampVolume(next);
        if (clamped > 0)
            lastNonZero.current = clamped;
        writeRemembered(clamped);
    };

    const toggleMute = () => {
        changeVolume(volume > 0 ? 0 : lastNonZero.current > 0 ? lastNonZero.current : 1);
    };

    return {volume, changeVolume, toggleMute};
}

interface VideoGate {
    key: unknown;
    activated: boolean;
    settingMuted: boolean;
}

/**
 * The video previews' level. Autoplaying videos start muted and only adopt the remembered level
 * after the user interacts with the app (like a social feed), because browsers block unmuted
 * autoplay and a preview should not surprise anyone with sound. `videoAudio` off keeps previews
 * muted even after interaction; the speaker and slider still unmute explicitly. Changing the file
 * resets the interaction gate, never the remembered last non-zero level.
 */
export function useVideoPreviewVolume(
    videoAudio: boolean,
    autoplay: boolean,
    resetKey: unknown,
): PreviewVolumeControls {
    const remembered = useRememberedVolume();
    const lastNonZero = useRef(remembered > 0 ? remembered : 1);
    const [gate, setGate] = useState<VideoGate>(() => ({
        key: resetKey,
        activated: !autoplay,
        settingMuted: !videoAudio,
    }));

    let activated = gate.activated;
    let settingMuted = gate.settingMuted;

    // Adjust synchronously during render so a new autoplay file never commits one frame audible.
    if (gate.key !== resetKey) {
        activated = !autoplay;
        settingMuted = !videoAudio;
        setGate({key: resetKey, activated, settingMuted});
    }

    useEffect(() => {
        setGate((current) => current.settingMuted === !videoAudio
            ? current
            : {...current, settingMuted: !videoAudio});
    }, [videoAudio]);

    useEffect(() => {
        if (remembered > 0)
            lastNonZero.current = remembered;
    }, [remembered]);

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
        const clamped = clampVolume(next);
        if (clamped > 0)
            lastNonZero.current = clamped;
        setGate((current) => ({...current, activated: true, settingMuted: false}));
        writeRemembered(clamped);
    };

    const toggleMute = () => {
        changeVolume(volume > 0 ? 0 : lastNonZero.current > 0 ? lastNonZero.current : 1);
    };

    return {volume, changeVolume, toggleMute};
}
