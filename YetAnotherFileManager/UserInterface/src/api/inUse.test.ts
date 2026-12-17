import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";

const mocks = vi.hoisted(() => {
    let active = true;
    const activityListeners = new Set<(active: boolean) => void>();
    const request = vi.fn();
    const native = {available: true, request};

    return {
        request,
        native,
        isActive: () => active,
        subscribeActivity: (listener: (active: boolean) => void) => {
            activityListeners.add(listener);
            return () => {
                activityListeners.delete(listener);
            };
        },
        setActive: (next: boolean) => {
            if (active === next) return;

            active = next;
            for (const listener of [...activityListeners]) listener(active);
        },
    };
});

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({Native: mocks.native}));
vi.mock("../ui/activity", () => ({
    isActive: mocks.isActive,
    subscribeActivity: mocks.subscribeActivity,
}));

import {
    InUseBatchSize,
    InUseDebounceMs,
    InUseTtlMs,
    inUseSummary,
    peekInUse,
    resetInUse,
    subscribeInUse,
    type InUseProcess,
} from "./inUse";

const chrome = {name: "chrome", id: 101, path: "C:\\Program Files\\Google\\Chrome\\chrome.exe"};
const chromeAgain = {name: "chrome", id: 202, path: "C:\\Program Files\\Google\\Chrome\\chrome.exe"};
const notepad = {name: "notepad", id: 303, path: ""};

async function advance(ms: number): Promise<void> {
    await vi.advanceTimersByTimeAsync(ms);
}

describe("in-use batch client", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 0, 1));
        resetInUse();
        mocks.request.mockReset();
        mocks.native.available = true;
        mocks.setActive(true);
    });

    afterEach(() => {
        resetInUse();
        vi.useRealTimers();
    });

    it("batches and dedupes visible subscriptions into capped requests", async () => {
        const paths = Array.from({length: 100}, (_, index) => `/folder/file-${index}.txt`);
        const stops = paths.map((path) => subscribeInUse(path, () => undefined));
        stops.push(subscribeInUse(paths[0], () => undefined));

        const requested: string[] = [];
        mocks.request.mockImplementation(async (_method: string, payload: { paths: string[] }) => {
            requested.push(...payload.paths);
            return {
                entries: payload.paths.map((path) => ({
                    path,
                    directory: false,
                    processes: [chrome],
                })),
            };
        });

        await advance(InUseDebounceMs);

        expect(mocks.request).toHaveBeenCalledTimes(2);
        expect(mocks.request.mock.calls[0]).toEqual([
            "fs.inuse",
            {paths: paths.slice(0, InUseBatchSize)},
        ]);
        expect(mocks.request.mock.calls[1]?.[1]).toEqual({
            paths: paths.slice(InUseBatchSize),
        });
        expect(requested).toEqual(paths);
        expect(new Set(requested).size).toBe(100);
        expect(peekInUse(paths[0])).toEqual([chrome]);

        for (const stop of stops) stop();
    });

    it("keys requests, responses and cache entries by the exact path string", async () => {
        const stops = [
            subscribeInUse("/Folder/File.TXT", () => undefined),
            subscribeInUse("/folder/file.txt", () => undefined),
        ];

        mocks.request.mockResolvedValue({
            entries: [{path: "/Folder/File.TXT", directory: false, processes: [chrome]}],
        });

        await advance(InUseDebounceMs);

        expect(mocks.request.mock.calls[0]?.[1]).toEqual({
            paths: ["/Folder/File.TXT", "/folder/file.txt"],
        });
        expect(peekInUse("/Folder/File.TXT")).toEqual([chrome]);
        expect(peekInUse("/folder/file.txt")).toEqual([]);

        for (const stop of stops) stop();
    });

    it("refreshes subscriptions after the TTL and clears marks the host omitted", async () => {
        mocks.request
            .mockResolvedValueOnce({
                entries: [{path: "/a.txt", directory: false, processes: [notepad]}],
            })
            .mockResolvedValueOnce({entries: []});

        const updates: InUseProcess[][] = [];
        const stop = subscribeInUse("/a.txt", (processes) => updates.push(processes));

        await advance(InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(1);
        expect(updates).toEqual([[notepad]]);
        expect(peekInUse("/a.txt")).toEqual([notepad]);

        await advance(InUseTtlMs + InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(2);
        expect(updates).toEqual([[notepad], []]);
        expect(peekInUse("/a.txt")).toEqual([]);

        await advance(InUseTtlMs + InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(3);
        expect(mocks.request.mock.calls[2]?.[1]).toEqual({paths: ["/a.txt"]});
        expect(updates).toEqual([[notepad], []]);

        stop();
    });

    it("serves a fresh cached answer on remount and stops polling without subscribers", async () => {
        mocks.request.mockResolvedValue({
            entries: [{path: "/a.txt", directory: false, processes: [chrome]}],
        });

        const first = subscribeInUse("/a.txt", () => undefined);
        await advance(InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(1);

        first();
        await advance(InUseTtlMs * 3);
        expect(mocks.request).toHaveBeenCalledTimes(1);
        expect(peekInUse("/a.txt")).toEqual([chrome]);
    });

    it("shows the cached answer at once and refreshes it when the TTL runs out", async () => {
        mocks.request.mockResolvedValue({
            entries: [{path: "/a.txt", directory: false, processes: [chrome]}],
        });

        const first = subscribeInUse("/a.txt", () => undefined);
        await advance(InUseDebounceMs);
        first();

        await advance(1000);

        const second = subscribeInUse("/a.txt", () => undefined);
        await advance(InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(1);
        expect(peekInUse("/a.txt")).toEqual([chrome]);

        await advance(InUseTtlMs + InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(2);

        second();
        await advance(InUseTtlMs * 2);
        expect(mocks.request).toHaveBeenCalledTimes(2);
    });

    it("ignores a stale reply after the last subscriber unmounts", async () => {
        let resolveRequest: ((payload: unknown) => void) | undefined;
        mocks.request.mockImplementation(() => new Promise((resolve) => {
            resolveRequest = resolve;
        }));

        const updates: InUseProcess[][] = [];
        const stop = subscribeInUse("/a.txt", (processes) => updates.push(processes));

        await advance(InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(1);

        stop();
        resolveRequest?.({entries: [{path: "/a.txt", directory: false, processes: [chrome]}]});
        await vi.advanceTimersByTimeAsync(0);

        expect(updates).toEqual([]);
        expect(peekInUse("/a.txt")).toBeNull();

        await advance(InUseTtlMs * 2);
        expect(mocks.request).toHaveBeenCalledTimes(1);
    });

    it("never asks the host while the native bridge is unavailable", async () => {
        mocks.native.available = false;

        const updates: InUseProcess[][] = [];
        const stop = subscribeInUse("/a.txt", (processes) => updates.push(processes));

        await advance(InUseDebounceMs * 4 + InUseTtlMs);

        expect(mocks.request).not.toHaveBeenCalled();
        expect(updates).toEqual([]);
        expect(peekInUse("/a.txt")).toBeNull();

        stop();
    });

    it("pauses while inactive, clears pending work and refreshes on return", async () => {
        mocks.request.mockResolvedValue({
            entries: [{path: "/a.txt", directory: false, processes: [chrome]}],
        });

        const updates: InUseProcess[][] = [];
        const stop = subscribeInUse("/a.txt", (processes) => updates.push(processes));

        mocks.setActive(false);
        await advance(InUseDebounceMs * 2);
        expect(mocks.request).not.toHaveBeenCalled();

        mocks.setActive(true);
        await advance(InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(1);
        expect(updates).toEqual([[chrome]]);

        mocks.setActive(false);
        await advance(InUseTtlMs * 3);
        expect(mocks.request).toHaveBeenCalledTimes(1);

        stop();
    });

    it("silently clears an old mark when the request fails or the endpoint is missing", async () => {
        mocks.request
            .mockResolvedValueOnce({
                entries: [{path: "/a.txt", directory: false, processes: [chrome]}],
            })
            .mockRejectedValueOnce(new Error("unknown method fs.inuse"));

        const updates: InUseProcess[][] = [];
        const stop = subscribeInUse("/a.txt", (processes) => updates.push(processes));

        await advance(InUseDebounceMs);
        expect(updates).toEqual([[chrome]]);

        await advance(InUseTtlMs + InUseDebounceMs);
        expect(mocks.request).toHaveBeenCalledTimes(2);
        expect(updates).toEqual([[chrome], []]);
        expect(peekInUse("/a.txt")).toEqual([]);

        stop();
    });
});

describe("in use summary", () => {
    it("names the primary program and counts the other programs", () => {
        expect(inUseSummary([chrome])).toEqual({
            label: "chrome",
            title: `chrome (PID 101)\n${chrome.path}`,
        });
        expect(inUseSummary([chrome, chromeAgain, notepad]).label).toBe("chrome +1");
        expect(inUseSummary([chrome, chromeAgain, notepad]).title).toBe([
            "chrome (PID 101)",
            chrome.path,
            "chrome (PID 202)",
            chrome.path,
            "notepad (PID 303)",
        ].join("\n"));
    });

    it("dedupes repeated processes, accepts a pid localizer and handles an empty list", () => {
        expect(inUseSummary([chrome, chrome, {...chrome, id: 202}], (id) => `PID ${id}`).title).toBe(
            `chrome (PID 101)\n${chrome.path}\nchrome (PID 202)\n${chrome.path}`);
        expect(inUseSummary([chrome, chromeAgain]).label).toBe("chrome");
        expect(inUseSummary([])).toEqual({label: "", title: ""});
    });
});
