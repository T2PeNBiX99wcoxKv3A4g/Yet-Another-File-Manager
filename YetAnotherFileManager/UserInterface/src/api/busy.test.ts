import {describe, expect, it, vi} from "vitest";

// The bridge package's entry point needs the running desktop app; these tests only exercise the
// pure path matching.
vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {available: false, request: async () => ({})},
}));

import {busyKindOf, toBusyPaths} from "./busy";

describe("busy paths", () => {
    it("marks a folder and everything below it", () => {
        const busy = toBusyPaths([{path: "C:\\Work\\Folder", kind: "recycle", since: 0}]);

        expect(busyKindOf(busy, "C:\\Work\\Folder")).toBe("recycle");
        expect(busyKindOf(busy, "C:\\Work\\Folder\\child.txt")).toBe("recycle");
        expect(busyKindOf(busy, "C:\\Work\\Folder\\deep\\file.txt")).toBe("recycle");
    });

    it("matches the other separator style and the other case", () => {
        const busy = toBusyPaths([{path: "C:/Work/Folder", kind: "delete", since: 0}]);

        expect(busyKindOf(busy, "c:\\work\\folder\\file.txt")).toBe("delete");
    });

    it("keeps an in-place extraction mark on the archive itself", () => {
        const busy = toBusyPaths([{path: "C:\\Work\\Archive.zip", kind: "extract", since: 0}]);

        expect(busyKindOf(busy, "C:\\Work\\Archive.zip")).toBe("extract");
        expect(busyKindOf(busy, "C:\\Work\\Archive.zip\\child")).toBe("extract");
        expect(busyKindOf(busy, "C:\\Work\\Other.zip")).toBeNull();
    });

    it("leaves a sibling and an unrelated path free", () => {
        const busy = toBusyPaths([{path: "C:\\Work\\Folder", kind: "move", since: 0}]);

        expect(busyKindOf(busy, "C:\\Work\\Folder2\\file.txt")).toBeNull();
        expect(busyKindOf(busy, "D:\\Work\\Folder\\file.txt")).toBeNull();
        expect(busyKindOf({}, "C:\\Work\\Folder")).toBeNull();
    });
});
