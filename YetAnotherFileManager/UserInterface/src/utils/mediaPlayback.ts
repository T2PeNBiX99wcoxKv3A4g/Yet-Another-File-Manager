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

export type NativeMediaPacket =
    | {
        kind: "frame";
        epoch: number;
        ptsMs: number;
        width: number;
        height: number;
        offset: number;
        byteLength: number;
    }
    | {
        kind: "audio";
        epoch: number;
        ptsMs: number;
        byteLength: number;
        offset: number;
    };

/** Header layout: kind (1), epoch (8), ptsMs (8), then frame size or PCM byte count. */
export const NativeFrameHeaderBytes = 25;
export const NativeAudioHeaderBytes = 21;

/** Parses one binary frame/audio packet from the native media WebSocket. */
export function parseNativeMediaPacket(buffer: ArrayBuffer): NativeMediaPacket | null {
    if (buffer.byteLength < 3)
        return null;

    const view = new DataView(buffer);
    const kind = view.getUint8(0);

    if (kind === 1) {
        if (buffer.byteLength < NativeFrameHeaderBytes)
            return null;

        const width = view.getInt32(17, true);
        const height = view.getInt32(21, true);
        const byteLength = width * height * 4;
        if (width <= 0 || height <= 0 || buffer.byteLength < NativeFrameHeaderBytes + byteLength)
            return null;

        return {
            kind: "frame",
            epoch: Number(view.getBigInt64(1, true)),
            ptsMs: Number(view.getBigInt64(9, true)),
            width,
            height,
            offset: NativeFrameHeaderBytes,
            byteLength
        };
    }

    if (kind === 2) {
        if (buffer.byteLength < NativeAudioHeaderBytes)
            return null;

        const byteLength = view.getInt32(17, true);
        if (byteLength <= 0 || buffer.byteLength < NativeAudioHeaderBytes + byteLength)
            return null;

        return {
            kind: "audio",
            epoch: Number(view.getBigInt64(1, true)),
            ptsMs: Number(view.getBigInt64(9, true)),
            byteLength,
            offset: NativeAudioHeaderBytes
        };
    }

    return null;
}
