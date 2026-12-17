/** Pure media playback helpers shared by the details-pane video players. */

export type VideoToggleAction = "play" | "pause" | "replay";

/** Finite positive duration in seconds, or 0 while the media has no usable duration. */
export function mediaDuration(value: number): number {
    return Number.isFinite(value) && value > 0 ? value : 0;
}

/** Clamps one preview volume into 0..1; unusable values fall back to full volume. */
export function clampVolume(value: number): number {
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
}

/** Applies one effective level to a media element so output and the controls can never disagree. */
export function applyMediaVolume(element: HTMLMediaElement, volume: number): void {
    element.volume = volume;
    element.muted = volume <= 0;
}

/** Clamps a seek target into the playable range; an unknown duration only clamps at zero. */
export function clampSeekTarget(seconds: number, duration: number): number {
    if (!Number.isFinite(seconds))
        return 0;

    const target = Math.max(0, seconds);
    const total = mediaDuration(duration);
    return total > 0 ? Math.min(target, total) : target;
}

/** A paused video this close to the end counts as ended and restarts on a play click. */
const EndToleranceSeconds = 0.05;

/** Decides what a click on an audio/video stage or its play button should do. */
export function mediaToggleAction(
    ended: boolean,
    paused: boolean,
    currentTime: number,
    duration: number
): VideoToggleAction {
    const total = mediaDuration(duration);
    if (ended || (paused && total > 0 && currentTime >= total - EndToleranceSeconds))
        return "replay";
    return paused ? "play" : "pause";
}

/** Video-specific name kept for existing callers. */
export function videoToggleAction(
    ended: boolean,
    paused: boolean,
    currentTime: number,
    duration: number
): VideoToggleAction {
    return mediaToggleAction(ended, paused, currentTime, duration);
}

/**
 * Clamps a transcode stream start in milliseconds: never negative, and a known duration keeps the
 * start just before the end so a seek near the end still yields frames.
 */
export function clampStreamStartMs(startMs: number, durationMs: number): number {
    const start = Number.isFinite(startMs) ? Math.max(0, Math.round(startMs)) : 0;
    const total = Number.isFinite(durationMs) && durationMs > 0 ? durationMs : 0;
    if (total > 0 && start >= total)
        return Math.max(0, Math.round(total) - 100);
    return start;
}
