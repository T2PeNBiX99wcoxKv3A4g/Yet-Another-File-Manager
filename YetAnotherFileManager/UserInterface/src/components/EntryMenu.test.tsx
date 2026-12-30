import {describe, expect, it, vi} from "vitest";
import type {Translate} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {canOpenCardMenu, locationMenuItems, viewMenuItems} from "./EntryMenu";

// The menu labels are what these tests check; the host calls stay out of the node test run.
vi.mock("../api/operations", () => ({
    copyImage: vi.fn(),
    openTerminal: vi.fn(),
    showInExplorer: vi.fn(),
    showProperties: vi.fn(),
}));
vi.mock("../api/dialogs", () => ({showMessage: vi.fn()}));

const t = ((key: string) => key) as unknown as Translate;
const labels = (items: { label: string }[]) => items.map((item) => item.label);

describe("entry context menus", () => {
    it("keeps overview card menus closed while editing or renaming", () => {
        expect(canOpenCardMenu()).toBe(true);
        expect(canOpenCardMenu({editing: false, renaming: false})).toBe(true);
        expect(canOpenCardMenu({editing: true})).toBe(false);
        expect(canOpenCardMenu({renaming: true})).toBe(false);
    });

    it("offers a page only Open and Open in new tab", () => {
        const open = vi.fn();
        const openInNewTab = vi.fn();
        const items = viewMenuItems(t, open, openInNewTab);

        expect(labels(items)).toEqual(["open", "open_in_new_tab"]);
        items[0]?.onSelect();
        items[1]?.onSelect();
        expect(open).toHaveBeenCalledOnce();
        expect(openInNewTab).toHaveBeenCalledOnce();
    });

    it("keeps shell actions off a virtual shared folder", () => {
        const items = locationMenuItems(t, {
            path: "yafm://share/device/share",
            isDirectory: true,
            local: false,
            favorite: {active: false, onSelect: () => undefined},
            onOpen: () => undefined,
            onOpenInNewTab: () => undefined,
        });

        expect(labels(items)).toEqual(["open", "open_in_new_tab"]);
    });

    it("gives a local folder the folder actions and the surface-specific rows", () => {
        const items = locationMenuItems(t, {
            path: "C:\\folder",
            isDirectory: true,
            platform: "windows",
            favorite: {active: false, onSelect: () => undefined},
            remove: {label: "remove_from_quick_access", onSelect: () => undefined},
            onOpen: () => undefined,
            onOpenInNewTab: () => undefined,
        });

        expect(labels(items)).toEqual([
            "open",
            "open_in_new_tab",
            "copy_as_path",
            "open_in_terminal",
            "add_to_favorites",
            "remove_from_quick_access",
            "show_in_explorer",
            "properties",
        ]);
    });

    it("leaves favorites out of a drive menu", () => {
        const items = locationMenuItems(t, {
            path: "C:\\",
            isDirectory: true,
            platform: "windows",
            onOpen: () => undefined,
            onOpenInNewTab: () => undefined,
        });

        expect(labels(items)).toEqual([
            "open",
            "open_in_new_tab",
            "copy_as_path",
            "open_in_terminal",
            "show_in_explorer",
            "properties",
        ]);
    });

    it("leaves out new tab and terminal for a local file", () => {
        const items = locationMenuItems(t, {
            path: "C:\\folder\\note.txt",
            isDirectory: false,
            favorite: {active: true, onSelect: () => undefined},
            onOpen: () => undefined,
        });

        expect(labels(items)).toEqual([
            "open",
            "copy_as_path",
            "remove_from_favorites",
            "show_in_file_manager",
            "properties",
        ]);
    });

    it("offers copying the pixels of an image file", () => {
        const items = locationMenuItems(t, {
            path: "C:\\folder\\photo.png",
            isDirectory: false,
            onOpen: () => undefined,
        });

        expect(labels(items)).toEqual([
            "open",
            "copy_as_path",
            "copy_image",
            "show_in_file_manager",
            "properties",
        ]);
    });
});
