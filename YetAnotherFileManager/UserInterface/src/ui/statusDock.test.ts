import {describe, expect, it} from "vitest";
import {StatusDockBottom, StatusDockLiftGap, statusDockBottom} from "./statusDock";

const main = {left: 100, top: 0, right: 1920, bottom: 1080};

describe("status dock placement", () => {
    it("stays in the corner when no preview strip is under it", () => {
        const strip = {left: 100, top: 846, right: 1280, bottom: 1072};

        expect(statusDockBottom(main, 220, 30, [strip])).toBe(StatusDockBottom);
    });

    it("rises above a preview strip that spans under the card", () => {
        const strip = {left: 100, top: 846, right: 1910, bottom: 1072};

        expect(statusDockBottom(main, 220, 30, [strip]))
            .toBe(main.bottom - strip.top + StatusDockLiftGap);
    });

    it("keeps following the height of the strip", () => {
        const shortStrip = {left: 100, top: 900, right: 1910, bottom: 1072};
        const tallStrip = {left: 100, top: 700, right: 1910, bottom: 1072};

        expect(statusDockBottom(main, 220, 30, [shortStrip])).toBe(1080 - 900 + StatusDockLiftGap);
        expect(statusDockBottom(main, 220, 30, [tallStrip])).toBe(1080 - 700 + StatusDockLiftGap);
    });

    it("ignores a strip that ends before the card's left edge", () => {
        // A 320px details pane leaves the strip ending at 1600, clear of the 220px card at the right.
        const strip = {left: 680, top: 846, right: 1600, bottom: 1072};

        expect(statusDockBottom(main, 220, 30, [strip])).toBe(StatusDockBottom);
    });

    it("does not move when the preview strip is gone", () => {
        expect(statusDockBottom(main, 220, 30, [])).toBe(StatusDockBottom);
    });

    it("rises above the highest strip if more than one is covered", () => {
        const lower = {left: 100, top: 900, right: 1910, bottom: 1072};
        const higher = {left: 100, top: 700, right: 1910, bottom: 1072};

        expect(statusDockBottom(main, 220, 30, [lower, higher]))
            .toBe(1080 - 700 + StatusDockLiftGap);
    });
});

