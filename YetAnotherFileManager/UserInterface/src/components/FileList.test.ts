import {describe, expect, it, vi} from "vitest";

// FileList pulls in the desktop bridge; these tests only exercise its pure window/key helpers.
vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {available: false, request: async () => ({}), send: () => undefined},
    DataClient: class {},
    useTranslation: () => (key: string) => key,
    createTranslator: () => (key: string) => key,
    loadSettingsDefaults: () => ({}),
    decodeDataBlock: () => ({}),
    systemPrefersDark: () => false,
    useTheme: () => ({}),
    useWindowCorners: () => undefined,
    useWindowDrag: () => undefined,
    useWindowControls: () => undefined,
    ResizeHandles: () => null,
    LocalizationProvider: ({children}: { children?: unknown }) => children,
}));

import {clampListScrollTop, listingRowKey, listWindowSlice, offsetListWindowSlice} from "./FileList";

/** Whether the spacers, mounted rows and placeholders add up to every virtual row slot. */
function coversEverySlot(top: number, height: number, rowHeight: number, virtualRows: number,
                         loaded: number, padding: number): boolean {
    const slice = listWindowSlice(top, height, rowHeight, virtualRows, loaded, padding);
    const rendered = slice.loadedEnd - Math.min(slice.start, loaded);
    const covered = slice.start + rendered + slice.pending + (virtualRows - slice.end);
    return covered === virtualRows;
}

describe("file list row identity", () => {
    it("keeps duplicate archive member paths distinct by source index", () => {
        const path = "C:\\archive\\gta3.img\\airstuff2.txd";
        const keys = [0, 1, 2, 3].map((index) => listingRowKey(path, index));

        expect(new Set(keys).size).toBe(4);
        expect(listingRowKey(path, 0)).toBe(listingRowKey(path, 0));
        expect(listingRowKey(path, 0)).not.toBe(listingRowKey("C:\\other\\airstuff2.txd", 0));
    });
});

describe("file list virtual window", () => {
    it("mounts a window around a long scroll offset", () => {
        const slice = listWindowSlice(50_000, 640, 60, 6_043, 6_043, 30);

        expect(slice.top).toBe(50_000);
        expect(slice.start).toBeGreaterThan(0);
        expect(slice.end).toBeLessThanOrEqual(6_043);
        expect(slice.loadedEnd).toBeGreaterThan(slice.start);
        expect(coversEverySlot(50_000, 640, 60, 6_043, 6_043, 30)).toBe(true);
    });

    it("clamps a stale archive offset when the listing shrinks to a small folder", () => {
        const height = 640;
        const rowHeight = 60;
        const padding = 30;
        const staleTop = 200_000;
        const maxTop = Math.max(0, 33 * rowHeight + padding - height);
        const slice = listWindowSlice(staleTop, height, rowHeight, 33, 33, padding);
        const rendered = slice.loadedEnd - Math.min(slice.start, 33);

        expect(slice.top).toBe(maxTop);
        expect(slice.start).toBeLessThan(33);
        expect(slice.end).toBe(33);
        expect(rendered).toBeGreaterThan(0);
        expect(coversEverySlot(staleTop, height, rowHeight, 33, 33, padding)).toBe(true);
    });

    it("never leaves an empty viewport at a valid offset for any listing size", () => {
        for (const rows of [1, 2, 33, 6_043]) {
            for (const height of [0, 120, 640, 1_440]) {
                const maxTop = Math.max(0, rows * 60 + 30 - Math.max(1, height));
                const slice = listWindowSlice(maxTop, height, 60, rows, rows, 30);

                expect(slice.end).toBeGreaterThan(slice.start);
                expect(slice.loadedEnd).toBeGreaterThan(slice.start);
                expect(coversEverySlot(maxTop, height, 60, rows, rows, 30)).toBe(true);
            }
        }
    });

    it("fills skipped pages with placeholders while loaded rows lag behind", () => {
        const slice = listWindowSlice(6_043 * 60 - 640, 640, 60, 6_043, 400, 30);

        expect(slice.start).toBeGreaterThanOrEqual(400);
        expect(slice.loadedEnd).toBe(400);
        expect(slice.pending).toBe(slice.end - slice.start);
        expect(slice.pending).toBeGreaterThan(0);
        expect(coversEverySlot(6_043 * 60 - 640, 640, 60, 6_043, 400, 30)).toBe(true);
    });

    it("keeps an empty listing empty and clamps bad offsets to zero", () => {
        const empty = listWindowSlice(9_999, 640, 60, 0, 0, 30);

        expect(empty).toEqual({top: 0, start: 0, end: 0, loadedEnd: 0, pending: 0});
        expect(clampListScrollTop(-50, 640, 60, 33, 30)).toBe(0);
        expect(clampListScrollTop(Number.NaN, 640, 60, 33, 30)).toBe(0);
        expect(clampListScrollTop(200_000, 640, 60, 33, 30)).toBe(33 * 60 + 30 - 640);
    });

    it("slices mixed-height grouped list sections from their offsets", () => {
        // Three category headers (32px) with rows of 60px between them.
        const offsets = [0, 32, 92, 152, 184, 244, 304];
        const loadedHeight = 336;
        const slice = offsetListWindowSlice(170, 120, offsets, loadedHeight, offsets.length, 60, 30);

        expect(slice.start).toBeLessThanOrEqual(3);
        expect(slice.end).toBeGreaterThan(3);
        expect(slice.end).toBeLessThanOrEqual(offsets.length);
        expect(slice.top).toBe(170);

        const clamped = offsetListWindowSlice(99_999, 120, offsets, loadedHeight, offsets.length, 60, 30);
        expect(clamped.top).toBe(loadedHeight + 30 - 120);
        expect(clamped.start).toBeLessThan(clamped.end);
    });
});
