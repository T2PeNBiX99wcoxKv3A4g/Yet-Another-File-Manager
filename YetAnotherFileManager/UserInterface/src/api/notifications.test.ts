import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";

const request = vi.hoisted(() => vi.fn());
const subscribe = vi.hoisted(() => vi.fn());

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {
        available: true,
        request,
        on: subscribe,
    },
}));

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("ping wake drain", () => {
    let windowListeners: Record<string, Array<() => void>>;
    let documentListeners: Record<string, Array<() => void>>;
    let hidden: boolean;

    beforeEach(() => {
        vi.resetModules();
        request.mockReset();
        subscribe.mockReset();
        subscribe.mockReturnValue(() => undefined);
        windowListeners = {};
        documentListeners = {};
        hidden = false;

        vi.stubGlobal("window", {
            addEventListener: (type: string, listener: () => void) => {
                (windowListeners[type] ??= []).push(listener);
            },
        });
        vi.stubGlobal("document", {
            get hidden() {
                return hidden;
            },
            addEventListener: (type: string, listener: () => void) => {
                (documentListeners[type] ??= []).push(listener);
            },
        });
    });

    afterEach(() => vi.unstubAllGlobals());

    it("reads pings missed while covered when the window regains focus", async () => {
        request
            .mockResolvedValueOnce({version: 0, items: []})
            .mockResolvedValueOnce({
                version: 1,
                items: [{seq: 1, json: JSON.stringify({path: "C:\\folder"})}],
            });

        const {onPing} = await import("./notifications");
        const seen: unknown[] = [];
        const stop = onPing<{path?: string}>("fs.changed", (data) => seen.push(data));

        await flush();
        expect(request).toHaveBeenCalledTimes(1);
        expect(seen).toEqual([]);

        for (const listener of windowListeners.focus ?? []) listener();
        await flush();

        expect(request).toHaveBeenLastCalledWith("app.ping.pending", {type: "fs.changed", since: 0});
        expect(seen).toEqual([{path: "C:\\folder"}]);
        stop();
    });

    it("also catches up when the document becomes visible again", async () => {
        hidden = true;
        request
            .mockResolvedValueOnce({version: 0, items: []})
            .mockResolvedValueOnce({
                version: 1,
                items: [{seq: 1, json: JSON.stringify({path: "C:\\folder"})}],
            });

        const {onPing} = await import("./notifications");
        const seen: unknown[] = [];
        const stop = onPing<{path?: string}>("fs.changed", (data) => seen.push(data));

        await flush();
        hidden = false;

        for (const listener of documentListeners.visibilitychange ?? []) listener();
        await flush();

        expect(seen).toEqual([{path: "C:\\folder"}]);
        stop();
    });

    it("does not read while the document stays hidden", async () => {
        hidden = true;
        request.mockResolvedValue({version: 0, items: []});

        const {onPing} = await import("./notifications");
        const stop = onPing("fs.changed", () => undefined);

        await flush();
        expect(request).toHaveBeenCalledTimes(1);

        for (const listener of windowListeners.focus ?? []) listener();
        await flush();
        expect(request).toHaveBeenCalledTimes(1);
        stop();
    });
});
