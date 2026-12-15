import {describe, expect, it} from "vitest";
import type {AppSettings} from "../api/settings";
import {withoutQuickPlace} from "./sidebarSettings";

const settings = (patch: Partial<AppSettings> = {}) => ({
    quickAccess: null,
    panelPlaces: null,
    ...patch,
}) as unknown as AppSettings;

describe("sidebar quick-access removal", () => {
    it("removes from the global quick access using the default places when needed", () => {
        const fallback = ["C:\\One", "C:\\Two", "C:\\Three"];
        const first = withoutQuickPlace(settings(), {id: "quick"}, "C:\\One", fallback);

        expect(first.quickAccess).toEqual(["C:\\Two", "C:\\Three"]);

        // A second removal starts from the first result, so the first folder does not come back.
        const second = withoutQuickPlace(first, {id: "quick"}, "c:/two", fallback);
        expect(second.quickAccess).toEqual(["C:\\Three"]);
    });

    it("removes from a custom quick access panel and keeps other panels intact", () => {
        const start = settings({
            panelPlaces: {
                "quick:2": ["C:\\A", "C:\\B"],
                "quick:3": ["D:\\Keep"],
            },
        });
        const next = withoutQuickPlace(start, {id: "quick:2", places: ["C:\\A", "C:\\B"]}, "C:\\A", []);

        expect(next.panelPlaces).toEqual({
            "quick:2": ["C:\\B"],
            "quick:3": ["D:\\Keep"],
        });
    });

    it("falls back to the panel's own places when no saved list exists yet", () => {
        const next = withoutQuickPlace(settings(), {id: "quick:4", places: ["C:\\A", "C:\\B"]}, "C:\\B", []);

        expect(next.panelPlaces).toEqual({"quick:4": ["C:\\A"]});
    });

    it("leaves the settings untouched when the folder is already gone", () => {
        const start = settings({quickAccess: ["C:\\Two"]});

        expect(withoutQuickPlace(start, {id: "quick"}, "C:\\One", [])).toBe(start);
    });
});
