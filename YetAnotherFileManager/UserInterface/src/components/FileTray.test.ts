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

import {fileUri, isPathDrag, readDraggedPaths, uriToPath} from "./FileTray";

describe("drag path URIs", () => {
    it("encodes Linux paths with three slashes", () => {
        expect(fileUri("/home/me/a b#%.txt")).toBe("file:///home/me/a%20b%23%25.txt");
        expect(fileUri("/")).toBe("file:///");
        expect(fileUri("/home/用户/文件.txt")).toBe("file:///home/%E7%94%A8%E6%88%B7/%E6%96%87%E4%BB%B6.txt");
    });

    it("keeps Windows drive and UNC URIs", () => {
        expect(fileUri("C:\\a b.txt")).toBe("file:///C:/a%20b.txt");
        expect(fileUri("\\\\server\\share\\a b.txt")).toBe("file://server/share/a%20b.txt");
    });

    it("decodes Linux file URIs and rejects remote schemes", () => {
        expect(uriToPath("file:///home/me/a%20b%23%25.txt")).toBe("/home/me/a b#%.txt");
        expect(uriToPath("file:///home/%E7%94%A8%E6%88%B7/%E6%96%87%E4%BB%B6.txt")).toBe("/home/用户/文件.txt");
        expect(uriToPath("/home/me/a b.txt")).toBe("/home/me/a b.txt");
        expect(uriToPath("smb://server/share")).toBeNull();
    });

    it("reads a Linux URI list from another file manager", () => {
        const transfer = {
            types: ["text/uri-list"],
            getData: (type: string) => type === "text/uri-list"
                ? "# comment\r\nfile:///home/me/a%20b.txt\r\nfile:///home/me/c%23d.txt"
                : "",
        } as unknown as DataTransfer;

        expect(readDraggedPaths({dataTransfer: transfer})).toEqual({
            paths: ["/home/me/a b.txt", "/home/me/c#d.txt"],
            move: true,
        });
    });

    it("recovers Linux file links from the HTML view of a WebKitGTK drag", () => {
        const transfer = {
            types: ["text/uri-list", "text/html"],
            getData: (type: string) => type === "text/html"
                ? '<meta charset="utf-8"><a href="file:///tmp/a%20b.txt">file:///tmp/a%20b.txt</a><br><a href="file:///tmp/c&amp;d.txt">file:///tmp/c&amp;d.txt</a>'
                : "",
        } as unknown as DataTransfer;

        expect(readDraggedPaths({dataTransfer: transfer})).toEqual({
            paths: ["/tmp/a b.txt", "/tmp/c&d.txt"],
            move: true,
        });
    });

    it("accepts plain-text and OS file drags as path drags", () => {
        const plain = {
            types: ["text/plain"],
            files: [],
            getData: (type: string) => type === "text/plain" ? "/home/me/a.txt\r\n/home/me/b.txt" : "",
        } as unknown as DataTransfer;

        expect(isPathDrag(plain)).toBe(true);
        expect(readDraggedPaths({dataTransfer: plain})).toEqual({
            paths: ["/home/me/a.txt", "/home/me/b.txt"],
            move: true,
        });

        const copy = {
            types: ["text/plain"],
            files: [],
            getData: (type: string) => type === "text/plain"
                ? "C:\\a.txt\r\n#yafm:copy"
                : "",
        } as unknown as DataTransfer;

        expect(readDraggedPaths({dataTransfer: copy})).toEqual({
            paths: ["C:\\a.txt"],
            move: false,
        });

        const files = {
            types: ["Files"],
            files: [{path: "/home/me/from-os.txt"}],
            getData: () => "",
        } as unknown as DataTransfer;

        expect(isPathDrag(files)).toBe(true);
        expect(readDraggedPaths({dataTransfer: files})).toEqual({
            paths: ["/home/me/from-os.txt"],
            move: true,
        });
    });
});
