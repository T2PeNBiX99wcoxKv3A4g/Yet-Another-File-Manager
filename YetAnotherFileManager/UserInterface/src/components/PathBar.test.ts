import {describe, expect, it, vi} from "vitest";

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

import {breadcrumbs} from "./PathBar";

describe("path bar breadcrumbs", () => {
    it("starts a Linux path at the root crumb", () => {
        expect(breadcrumbs("/home/me/docs")).toEqual([
            {label: "/", path: "/"},
            {label: "home", path: "/home"},
            {label: "me", path: "/home/me"},
            {label: "docs", path: "/home/me/docs"},
        ]);
    });

    it("shows a crumb for the Linux root itself", () => {
        expect(breadcrumbs("/")).toEqual([{label: "/", path: "/"}]);
    });

    it("keeps a backslash inside a Linux folder name", () => {
        expect(breadcrumbs("/home/a\\b")).toEqual([
            {label: "/", path: "/"},
            {label: "home", path: "/home"},
            {label: "a\\b", path: "/home/a\\b"},
        ]);
    });

    it("keeps the Windows drive root intact", () => {
        expect(breadcrumbs("C:\\Users\\me")).toEqual([
            {label: "C:", path: "C:\\"},
            {label: "Users", path: "C:\\Users"},
            {label: "me", path: "C:\\Users\\me"},
        ]);
    });
});
