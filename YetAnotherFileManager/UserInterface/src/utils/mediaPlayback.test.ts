import {describe, expect, it} from "vitest";
import {
    clampSeekTarget,
    clampStreamStartMs,
    mediaDuration,
    mediaToggleAction,
    videoToggleAction
} from "./mediaPlayback";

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

    it("clamps transcode stream starts before the end of a known duration", () => {
        expect(clampStreamStartMs(1234.6, 10000)).toBe(1235);
        expect(clampStreamStartMs(-50, 10000)).toBe(0);
        expect(clampStreamStartMs(10000, 10000)).toBe(9900);
        expect(clampStreamStartMs(12000, 10000)).toBe(9900);
        expect(clampStreamStartMs(50, 0)).toBe(50);
        expect(clampStreamStartMs(Number.NaN, Number.NaN)).toBe(0);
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
});
