import {describe, expect, it, vi} from "vitest";

vi.mock("./smoothScroll", () => ({
    cancelSmoothScroll: () => undefined,
    smoothScrollBy: () => undefined,
}));

import {trackOffset} from "./scrollbars";

const bar = (length: number, travel: number, range: number) => ({start: 0, length, travel, range});

describe("scrollbar track clicks", () => {
    it("centres the thumb on a press halfway along the track", () => {
        // Track is 400px: a 100px thumb plus 300px of travel, with 1200px of content to scroll.
        expect(trackOffset(240, 40, bar(100, 300, 1200))).toBe(600);
    });

    it("includes a border or inset in the track's starting offset", () => {
        expect(trackOffset(250, 100, bar(100, 300, 1200))).toBe(400);
    });

    it("clamps a press past either end to that end", () => {
        const thumb = bar(100, 300, 1200);

        expect(trackOffset(-50, 40, thumb)).toBe(0);
        expect(trackOffset(800, 40, thumb)).toBe(1200);
    });

    it("has nowhere to jump on the axis when the thumb cannot travel", () => {
        expect(trackOffset(240, 40, bar(100, 0, 1200))).toBe(0);
    });
});
