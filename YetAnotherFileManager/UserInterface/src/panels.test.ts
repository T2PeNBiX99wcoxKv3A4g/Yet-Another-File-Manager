import {describe, expect, it} from "vitest";
import type {AppSettings} from "./api/settings";
import {buildPanels, migratePanelIds} from "./panels/layout";
import {
    AddablePanelKindsFor,
    DefaultPanels,
    DefaultPanelsFor,
    KnownPanels,
    KnownPanelsFor,
    panelAvailableOn,
} from "./panels/catalog";

const settings = (patch: Partial<AppSettings> = {}) => ({
    overviewPanels: null,
    overviewPanelCatalog: null,
    overviewHidden: null,
    overviewTitles: null,
    overviewViews: null,
    overviewIcons: null,
    overviewPinned: null,
    panelPlaces: null,
    ...patch,
}) as unknown as AppSettings;

const LegacyLayout = ["quick", "frequent", "recent", "drives", "share", "favorites"];

describe("overview panel migration", () => {
    it("uses the new default layout when no layout is stored", () => {
        const panels = buildPanels(settings(), "");

        expect(DefaultPanels).toEqual([
            "quick",
            "frequent",
            "recent",
            "drives",
            "network",
            "cloud",
            "wsl",
            "ssh",
            "share",
            "favorites",
        ]);
        expect(panels.map((panel) => panel.kind)).toEqual(DefaultPanels);
        expect(panels.filter((panel) => panel.pinned).map((panel) => panel.kind))
            .toEqual(["quick", "frequent", "recent", "drives"]);
    });

    it("adds the new storage panels to a legacy layout without a catalog, in default order", () => {
        const migrated = migratePanelIds(LegacyLayout, null);

        expect(migrated).toEqual([
            "quick",
            "frequent",
            "recent",
            "drives",
            "network",
            "cloud",
            "wsl",
            "ssh",
            "share",
            "favorites",
        ]);
        expect(buildPanels(settings({overviewPanels: LegacyLayout}), "").map((panel) => panel.id))
            .toEqual(migrated);
    });

    it("does not re-add a kind the stored catalog knew but the user deleted", () => {
        const stored = ["quick", "frequent", "recent", "drives", "share", "favorites"];
        const catalog = [
            "quick",
            "frequent",
            "recent",
            "drives",
            "folder",
            "network",
            "cloud",
            "wsl",
            "ssh",
            "share",
            "favorites",
        ];

        expect(migratePanelIds(stored, catalog)).toEqual(stored);
        expect(buildPanels(settings({overviewPanels: stored, overviewPanelCatalog: catalog}), "")
            .map((panel) => panel.id)).toEqual(stored);
    });

    it("preserves custom order and folder panels while inserting new default kinds", () => {
        const stored = ["recent", "quick", "folder:D:\\Work", "drives", "share"];
        const migrated = migratePanelIds(stored, null);

        expect(migrated).toEqual([
            "recent",
            "quick",
            "folder:D:\\Work",
            "drives",
            "network",
            "cloud",
            "wsl",
            "ssh",
            "share",
        ]);

        const panels = buildPanels(settings({overviewPanels: stored}), "C:\\Users\\me");
        expect(panels.map((panel) => panel.id)).toEqual(migrated);
        expect(panels.find((panel) => panel.id === "folder:D:\\Work")).toMatchObject({
            kind: "folder",
            path: "D:\\Work",
            title: "Work",
        });
    });

    it("leaves an already migrated layout unchanged, including a custom order", () => {
        const stored = ["favorites", "network", "quick", "wsl", "cloud"];
        const catalog = [...KnownPanels];

        expect(migratePanelIds(stored, catalog)).toEqual(stored);
        expect(buildPanels(settings({overviewPanels: stored, overviewPanelCatalog: catalog}), "")
            .map((panel) => panel.id)).toEqual(stored);
    });

    it("adds only current default kinds and ignores unknown catalog entries", () => {
        const stored = ["quick", "share"];
        const catalog = [
            "quick",
            "frequent",
            "recent",
            "drives",
            "folder",
            "share",
            "favorites",
            "quantum",
        ];

        expect(migratePanelIds(stored, catalog)).toEqual([
            "quick",
            "network",
            "cloud",
            "wsl",
            "ssh",
            "share",
        ]);
    });

    it("does not add a kind that is already present in the stored layout", () => {
        expect(migratePanelIds(["quick", "network:2", "favorites"], null)).toEqual([
            "quick",
            "network:2",
            "cloud",
            "wsl",
            "ssh",
            "favorites",
        ]);
    });

    it("keeps WSL panels to Windows and removes them from other platforms", () => {
        expect(panelAvailableOn("wsl", "windows")).toBe(true);
        expect(panelAvailableOn("wsl", "linux")).toBe(false);
        expect(panelAvailableOn("wsl", "macos")).toBe(false);
        expect(AddablePanelKindsFor("windows")).toContain("wsl");
        expect(AddablePanelKindsFor("linux")).not.toContain("wsl");
        expect(DefaultPanelsFor("windows")).toContain("wsl");
        expect(DefaultPanelsFor("linux")).not.toContain("wsl");
        expect(KnownPanelsFor("linux")).not.toContain("wsl");
        expect(KnownPanelsFor("windows")).toContain("wsl");

        const stored = ["quick", "wsl", "ssh", "share"];
        const panels = buildPanels(settings({overviewPanels: stored, overviewPanelCatalog: [...KnownPanels]}), "", "linux");
        expect(panels.map((panel) => panel.id)).toEqual(["quick", "ssh", "share"]);

        const migrated = migratePanelIds(LegacyLayout, null, "linux");
        expect(migrated).toEqual([
            "quick",
            "frequent",
            "recent",
            "drives",
            "network",
            "cloud",
            "ssh",
            "share",
            "favorites",
        ]);
    });

    it("filters unknown ids and maps legacy home panels to the home folder", () => {
        const panels = buildPanels(settings({
            overviewPanels: ["home:me", "quantum", "folder:D:\\Work"],
            overviewPanelCatalog: [...KnownPanels, "quantum"],
        }), "C:\\Users\\me");

        expect(panels.map((panel) => panel.id)).toEqual(["home:me", "folder:D:\\Work"]);
        expect(panels[0]).toMatchObject({
            kind: "folder",
            path: "C:\\Users\\me",
            title: "home",
        });
    });
});
