import {beforeEach, describe, expect, it, vi} from "vitest";

const native = vi.hoisted(() => ({
    available: true,
    request: vi.fn(),
}));

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {
        get available() {
            return native.available;
        },
        request: (...args: unknown[]) => native.request(...args),
    },
    DataClient: class {},
}));

vi.mock("./icons", () => ({dataBase: async () => null}));

import {
    type ArchiveCapabilities,
    archiveMenuState,
    archiveToolbarState,
    getArchiveCapabilities,
    isSystemDefaultOpener,
    type DirectoryListing,
} from "./files";

const noArchive: ArchiveCapabilities = {
    isArchive: false,
    format: null,
    writable: false,
    supportsEncoding: false,
    supportsExtraction: false,
    supportsInPlace: false,
};

const extractableArchive: ArchiveCapabilities = {
    isArchive: true,
    format: "asar",
    writable: false,
    supportsEncoding: false,
    supportsExtraction: true,
    supportsInPlace: false,
};

function listingWith(archive: ArchiveCapabilities | null | undefined, encrypted = false):
    Pick<DirectoryListing, "archive" | "archiveEncrypted"> {
    return {archive, archiveEncrypted: encrypted};
}

describe("archive toolbar capabilities", () => {
    it("keeps archive actions off ordinary folders", () => {
        const state = archiveToolbarState(listingWith(null));

        expect(state.archived).toBe(false);
        expect(state.actionsVisible).toBe(false);
        expect(state.extractable).toBe(false);
        expect(state.encodable).toBe(false);
        expect(state.writable).toBe(false);
    });

    it("gates each archive action by its own backend capability", () => {
        const readOnly = archiveToolbarState(listingWith(extractableArchive, true));

        expect(readOnly.archived).toBe(true);
        expect(readOnly.actionsVisible).toBe(true);
        expect(readOnly.extractable).toBe(true);
        expect(readOnly.encodable).toBe(false);
        expect(readOnly.writable).toBe(false);
        expect(readOnly.supportsInPlace).toBe(false);
        expect(readOnly.encrypted).toBe(true);

        const writableZip = archiveToolbarState(listingWith({
            isArchive: true,
            format: "zip",
            writable: true,
            supportsEncoding: true,
            supportsExtraction: true,
            supportsInPlace: true,
        }));

        expect(writableZip.writable).toBe(true);
        expect(writableZip.encodable).toBe(true);
        expect(writableZip.supportsInPlace).toBe(true);
    });

    it("hides archive actions when the backend says extraction is unsupported", () => {
        const state = archiveToolbarState(listingWith({
            ...extractableArchive,
            supportsExtraction: false,
            supportsEncoding: true,
        }));

        expect(state.archived).toBe(true);
        expect(state.extractable).toBe(false);
        expect(state.actionsVisible).toBe(false);
    });

    it("requires an explicit extraction capability instead of treating a missing flag as enabled", () => {
        const state = archiveToolbarState(listingWith({
            isArchive: true,
            format: "7z",
            writable: false,
            supportsEncoding: false,
            supportsInPlace: false,
        } as ArchiveCapabilities));

        expect(state.archived).toBe(true);
        expect(state.extractable).toBe(false);
        expect(state.encodable).toBe(false);
        expect(state.actionsVisible).toBe(false);
    });
});

describe("archive context-menu capabilities", () => {
    it("uses backend answers instead of file extensions", () => {
        const state = archiveMenuState(null, [
            {path: "C:\\downloads\\pack.asar", isDirectory: false},
            {path: "C:\\downloads\\fake.zip", isDirectory: false},
            {path: "C:\\downloads\\folder.zip", isDirectory: true},
        ], {
            "C:\\downloads\\pack.asar": extractableArchive,
            "C:\\downloads\\fake.zip": noArchive,
        });

        expect(state.archiveView).toBe(false);
        expect(state.writable).toBe(true);
        expect(state.extractPaths).toEqual(["C:\\downloads\\pack.asar"]);
        expect(state.supportsInPlace).toBe(false);
    });

    it("requires every extracted selection to support in-place extraction", () => {
        const inPlace: ArchiveCapabilities = {
            ...extractableArchive,
            format: "zip",
            supportsInPlace: true,
        };

        const both = archiveMenuState(null, [
            {path: "C:\\a.zip", isDirectory: false},
            {path: "C:\\b.asar", isDirectory: false},
        ], {"C:\\a.zip": inPlace, "C:\\b.asar": extractableArchive});

        expect(both.extractPaths).toEqual(["C:\\a.zip", "C:\\b.asar"]);
        expect(both.supportsInPlace).toBe(false);

        const one = archiveMenuState(null, [{path: "C:\\a.zip", isDirectory: false}],
            {"C:\\a.zip": inPlace});

        expect(one.supportsInPlace).toBe(true);
    });

    it("treats a read-only archive view as non-writable but a writable ZIP as writable", () => {
        const readOnly = archiveMenuState(extractableArchive, [
            {path: "C:\\pack.asar\\entry.txt", isDirectory: false},
        ], {});

        expect(readOnly.archiveView).toBe(true);
        expect(readOnly.writable).toBe(false);
        expect(readOnly.extractPaths).toEqual([]);

        const writable = archiveMenuState({
            ...extractableArchive,
            writable: true,
        }, [{path: "C:\\edit.zip\\entry.txt", isDirectory: false}], {});

        expect(writable.archiveView).toBe(true);
        expect(writable.writable).toBe(true);
    });

    it("does not offer extraction for archive entries or nested archives inside an archive view", () => {
        const nestedArchive: ArchiveCapabilities = {
            ...extractableArchive,
            format: "7z",
        };
        const state = archiveMenuState(extractableArchive, [
            {path: "C:\\outer.zip\\notes.txt", isDirectory: false},
            {path: "C:\\outer.zip\\inner.7z", isDirectory: false},
            {path: "C:\\outer.zip\\folder", isDirectory: true},
        ], {"C:\\outer.zip\\inner.7z": nestedArchive});

        expect(state.archiveView).toBe(true);
        expect(state.extractPaths).toEqual([]);
        expect(state.supportsInPlace).toBe(false);
    });

    it("matches capability keys regardless of path case or separator spelling", () => {
        const zip: ArchiveCapabilities = {
            ...extractableArchive,
            format: "zip",
            supportsInPlace: true,
        };
        const state = archiveMenuState(null, [
            {path: "C:\\Downloads\\Pack.ZIP", isDirectory: false},
        ], {"c:/downloads/pack.zip": zip});

        expect(state.extractPaths).toEqual(["C:\\Downloads\\Pack.ZIP"]);
        expect(state.supportsInPlace).toBe(true);
    });
});

describe("archive capability RPC", () => {
    beforeEach(() => {
        native.available = true;
        native.request.mockReset();
    });

    it("returns the host's capabilities by requested path", async () => {
        native.request.mockResolvedValueOnce({
            entries: [
                {path: "C:\\a.asar", ...extractableArchive},
                {
                    path: "C:\\b.txt",
                    isArchive: false,
                    format: null,
                    writable: false,
                    supportsEncoding: false,
                    supportsExtraction: false,
                    supportsInPlace: false,
                },
            ],
        });

        const result = await getArchiveCapabilities(["C:\\a.asar", "C:\\b.txt", "C:\\missing"]);

        expect(native.request).toHaveBeenCalledWith("fs.archive.capabilities",
            {paths: ["C:\\a.asar", "C:\\b.txt", "C:\\missing"]});
        expect(result["C:\\a.asar"]).toEqual(extractableArchive);
        expect(result["C:\\b.txt"]?.isArchive).toBe(false);
        expect(result["C:\\missing"]).toEqual(noArchive);
    });

    it("treats errors and a missing host as non-archives without suffix guesses", async () => {
        native.request.mockRejectedValueOnce(new Error("host unavailable"));

        const failed = await getArchiveCapabilities(["C:\\looks-like.zip"]);
        expect(failed["C:\\looks-like.zip"]?.isArchive).toBe(false);
        expect(failed["C:\\looks-like.zip"]?.supportsExtraction).toBe(false);

        native.available = false;
        native.request.mockClear();

        const offline = await getArchiveCapabilities(["C:\\looks-like.zip"]);
        expect(offline["C:\\looks-like.zip"]?.isArchive).toBe(false);
        expect(native.request).not.toHaveBeenCalled();
    });

    it("skips the host for an empty selection", async () => {
        await expect(getArchiveCapabilities([])).resolves.toEqual({});
        expect(native.request).not.toHaveBeenCalled();
    });

    it("maps a host-normalized path back to the path the selection asked for", async () => {
        native.request.mockResolvedValueOnce({
            entries: [
                {
                    path: "c:/users/test/bundle.7z",
                    isArchive: true,
                    format: "7z",
                    writable: false,
                    supportsEncoding: false,
                    supportsExtraction: true,
                    supportsInPlace: false,
                },
            ],
        });

        const result = await getArchiveCapabilities(["C:\\Users\\Test\\bundle.7z"]);

        expect(result["C:\\Users\\Test\\bundle.7z"]?.format).toBe("7z");
        expect(result["C:\\Users\\Test\\bundle.7z"]?.supportsEncoding).toBe(false);
        expect(result["c:/users/test/bundle.7z"]).toBeUndefined();
    });
});

describe("system default opener lookup", () => {
    beforeEach(() => {
        native.available = true;
        native.request.mockReset();
    });

    it("asks the host whether the file type is routed to this app", async () => {
        native.request.mockResolvedValueOnce({ok: true});

        await expect(isSystemDefaultOpener("C:\\packages\\sample.unitypackage")).resolves.toBe(true);
        expect(native.request).toHaveBeenCalledWith("fs.assoc.default",
            {path: "C:\\packages\\sample.unitypackage"});
    });

    it("treats an unanswered lookup as another app's file", async () => {
        native.request.mockResolvedValueOnce({ok: false});
        await expect(isSystemDefaultOpener("C:\\packages\\sample.unitypackage")).resolves.toBe(false);

        native.request.mockRejectedValueOnce(new Error("host unavailable"));
        await expect(isSystemDefaultOpener("C:\\packages\\sample.unitypackage")).resolves.toBe(false);

        native.available = false;
        native.request.mockClear();
        await expect(isSystemDefaultOpener("C:\\packages\\sample.unitypackage")).resolves.toBe(false);
        expect(native.request).not.toHaveBeenCalled();
    });
});
