import {beforeEach, describe, expect, it, vi} from "vitest";

const request = vi.fn();

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {available: true, request: (...args: unknown[]) => request(...args)},
    DataClient: class {
        constructor(_options?: unknown) {}
    },
}));

vi.mock("./icons", () => ({dataBase: async () => "http://yafm.test"}));

import {forgetListing, listDirectory, sharedListingKey, type DirectoryListing} from "./files";
import {fetchListing} from "./listing";
import {tabScrollKey} from "../ui/scrollMemory";

function listing(path: string, names: string[]): DirectoryListing {
    return {
        path,
        parent: path.slice(0, Math.max(0, path.lastIndexOf("\\"))),
        total: names.length,
        signature: 1,
        view: null,
        tags: {},
        tagColors: {},
        allTags: [],
        counts: {},
        folderSizes: {},
        entries: names.map((name) => ({
            name,
            fullPath: `${path}\\${name}`,
            isDirectory: false,
            size: 1,
            modified: 1,
            created: 1,
            isHidden: false,
            isSystem: false,
            iconSource: null,
            linkTarget: null,
            linkValid: null,
            linkCount: 0,
            isEncrypted: null,
        })) as DirectoryListing["entries"],
    };
}

function deferred<T>() {
    let resolve!: (value: T) => void;
    let reject!: (cause: unknown) => void;
    const promise = new Promise<T>((ok, fail) => {
        resolve = ok;
        reject = fail;
    });
    return {promise, resolve, reject};
}

/** A PLST block with no entries; enough to exercise the path the page carries. */
function emptyListingBlock(path: string): ArrayBuffer {
    const pool = new TextEncoder().encode(path);
    const buffer = new ArrayBuffer(32 + pool.byteLength);
    const view = new DataView(buffer);
    view.setUint32(0, 0x54534c50, true);
    view.setUint16(4, 1, true);
    view.setUint32(8, 0, true);
    view.setUint32(12, pool.byteLength, true);
    view.setUint32(16, pool.byteLength, true);
    view.setUint32(20, 0, true);
    view.setUint32(24, 0, true);
    new Uint8Array(buffer, 32).set(pool);
    return buffer;
}

function blockResponse(path: string) {
    const body = emptyListingBlock(path);
    return {
        ok: true,
        headers: {
            get: (name: string) => name.toLowerCase() === "x-listing-total" ? "0"
                : name.toLowerCase() === "etag" ? "\"00000001\"" : null,
        },
        arrayBuffer: async () => body,
    };
}

beforeEach(() => {
    request.mockReset();
    vi.restoreAllMocks();
});

describe("shared directory listings", () => {
    it("keeps archive and folder listings under different keys", () => {
        const archive = sharedListingKey("L:\\gta\\test\\models\\gta3.img", false, 0);
        const folder = sharedListingKey("L:\\gta\\test", false, 0);

        expect(archive).not.toBe(folder);
        expect(sharedListingKey("L:/gta/test/", true, 932, "pw")).not.toBe(archive);
    });

    it("rejects a listing answered for another path", async () => {
        const archive = "L:\\gta\\test\\models\\wrong.img";
        request.mockResolvedValue(listing("L:\\gta\\test", ["folder"]));

        await expect(listDirectory(archive)).rejects.toThrow("another folder");
    });

    it("does not reuse a landed archive listing after it is forgotten", async () => {
        const archive = "L:\\gta\\test\\models\\fresh.img";
        request
            .mockResolvedValueOnce(listing(archive, ["old"]))
            .mockResolvedValueOnce(listing(archive, ["new"]));

        const first = await listDirectory(archive);
        expect(first.entries[0].name).toBe("old");

        forgetListing(archive);

        const second = await listDirectory(archive);
        expect(second.entries[0].name).toBe("new");
        expect(request).toHaveBeenCalledTimes(2);
    });

    it("refresh starts a new read even while an older one is still in flight", async () => {
        const archive = "L:\\gta\\test\\models\\refresh.img";
        const slow = deferred<DirectoryListing>();
        const fresh = deferred<DirectoryListing>();

        request
            .mockReturnValueOnce(slow.promise)
            .mockReturnValueOnce(fresh.promise);

        const oldRead = listDirectory(archive);
        const newRead = listDirectory(archive, true, false, 0, undefined, "tab", true);

        expect(request).toHaveBeenCalledTimes(2);

        fresh.resolve(listing(archive, ["fresh"]));
        slow.resolve(listing(archive, ["stale"]));

        expect((await newRead).entries[0].name).toBe("fresh");
        expect((await oldRead).entries[0].name).toBe("stale");
    });

    it("retries a shared read that failed for a waiting caller", async () => {
        const archive = "L:\\gta\\test\\models\\retry.img";
        const first = deferred<DirectoryListing>();
        const retry = deferred<DirectoryListing>();

        request
            .mockReturnValueOnce(first.promise)
            .mockReturnValueOnce(retry.promise);

        const creator = listDirectory(archive);
        const waiter = listDirectory(archive);

        expect(request).toHaveBeenCalledTimes(1);

        first.reject(new Error("cancelled"));
        await expect(creator).rejects.toThrow("cancelled");

        await Promise.resolve();
        retry.resolve(listing(archive, ["retried"]));

        expect((await waiter).entries[0].name).toBe("retried");
        expect(request).toHaveBeenCalledTimes(2);
    });
});

describe("listing page path guard", () => {
    it("throws when the data plane answers for another folder", async () => {
        vi.stubGlobal("fetch", vi.fn(async () => blockResponse("L:\\gta\\test")));

        await expect(fetchListing("L:\\gta\\test\\models\\gta3.img")).rejects.toThrow("another folder");
    });

    it("accepts the page when its path matches", async () => {
        vi.stubGlobal("fetch", vi.fn(async () => blockResponse("L:/gta/test/models/gta3.img")));

        const page = await fetchListing("L:\\gta\\test\\models\\gta3.img");
        expect(page.path).toBe("L:/gta/test/models/gta3.img");
    });
});

describe("scroll memory keys", () => {
    it("separates the same tab at different locations", () => {
        expect(tabScrollKey("tab-1", "L:\\gta\\test"))
            .not.toBe(tabScrollKey("tab-1", "L:\\gta\\test\\models\\gta3.img"));
    });
});
