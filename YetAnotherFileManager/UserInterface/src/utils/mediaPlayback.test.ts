import {describe, expect, it} from "vitest";
import {
    clampSeekTarget,
    mediaDuration,
    mediaToggleAction,
    parseNativeMediaPacket,
    videoToggleAction
} from "./mediaPlayback";

function packet(bytes: number): ArrayBuffer {
    const buffer = new ArrayBuffer(bytes);
    new Uint8Array(buffer).fill(0xff);
    return buffer;
}

describe("media playback helpers", () => {
    it("normalizes unusable durations to zero", () => {
        expect(mediaDuration(12.5)).toBe(12.5);
        expect(mediaDuration(Number.NaN)).toBe(0);
        expect(mediaDuration(Number.POSITIVE_INFINITY)).toBe(0);
        expect(mediaDuration(-1)).toBe(0);
    });

    it("clamps seek targets to the media range", () => {
        expect(clampSeekTarget(5, 10)).toBe(5);
        expect(clampSeekTarget(-2, 10)).toBe(0);
        expect(clampSeekTarget(15, 10)).toBe(10);
        expect(clampSeekTarget(4, 0)).toBe(4);
        expect(clampSeekTarget(Number.NaN, 10)).toBe(0);
    });

    it("replays from the end and pauses or resumes mid-playback", () => {
        expect(videoToggleAction(true, true, 10, 10)).toBe("replay");
        expect(videoToggleAction(true, false, 10, 10)).toBe("replay");
        expect(videoToggleAction(false, true, 9.98, 10)).toBe("replay");
        expect(videoToggleAction(false, true, 4, 10)).toBe("play");
        expect(videoToggleAction(false, false, 4, 10)).toBe("pause");
        expect(videoToggleAction(false, true, 4, Number.NaN)).toBe("play");
    });

    it("uses the same toggle decisions for audio previews", () => {
        expect(mediaToggleAction(true, true, 10, 10)).toBe("replay");
        expect(mediaToggleAction(false, true, 9.98, 10)).toBe("replay");
        expect(mediaToggleAction(false, true, 3, 10)).toBe("play");
        expect(mediaToggleAction(false, false, 3, 10)).toBe("pause");
    });

    it("parses frame and audio packets with their seek epoch", () => {
        const frame = packet(25 + 2 * 2 * 4);
        const frameView = new DataView(frame);
        frameView.setUint8(0, 1);
        frameView.setBigInt64(1, 7n, true);
        frameView.setBigInt64(9, 1234n, true);
        frameView.setInt32(17, 2, true);
        frameView.setInt32(21, 2, true);

        expect(parseNativeMediaPacket(frame)).toEqual({
            kind: "frame",
            epoch: 7,
            ptsMs: 1234,
            width: 2,
            height: 2,
            offset: 25,
            byteLength: 16
        });

        const audio = packet(21 + 8);
        const audioView = new DataView(audio);
        audioView.setUint8(0, 2);
        audioView.setBigInt64(1, 8n, true);
        audioView.setBigInt64(9, 5678n, true);
        audioView.setInt32(17, 8, true);

        expect(parseNativeMediaPacket(audio)).toEqual({
            kind: "audio",
            epoch: 8,
            ptsMs: 5678,
            byteLength: 8,
            offset: 21
        });
    });

    it("rejects truncated or unknown packets", () => {
        expect(parseNativeMediaPacket(packet(2))).toBeNull();
        expect(parseNativeMediaPacket(packet(17))).toBeNull();
        expect(parseNativeMediaPacket(packet(3))).toBeNull();

        const audio = packet(21);
        const view = new DataView(audio);
        view.setUint8(0, 2);
        view.setInt32(17, 8, true);
        expect(parseNativeMediaPacket(audio)).toBeNull();
    });
});
