import {afterAll, beforeAll, beforeEach, describe, expect, it, vi} from "vitest";

const pingHandlers = vi.hoisted(() => new Map<string, (data: {active?: boolean}) => void>());

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {
        available: true,
        send: vi.fn(),
        on: () => () => undefined,
    },
}));

vi.mock("../api/notifications", () => ({
    onPing: (type: string, handler: (data: {active?: boolean}) => void) => {
        pingHandlers.set(type, handler);
        return () => {
            pingHandlers.delete(type);
        };
    },
}));

import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {installActivity, isActive, resumeActivity, subscribeActivity} from "./activity";

interface FakeMedia {
    paused: boolean;
    ended: boolean;
    isConnected: boolean;
    pause: ReturnType<typeof vi.fn>;
    play: ReturnType<typeof vi.fn>;
}

describe("activity resume", () => {
    let inactive: boolean;
    let media: FakeMedia[];
    const listeners: Record<string, Array<() => void>> = {};

    beforeAll(() => {
        inactive = true;
        media = [];
        vi.stubGlobal("document", {
            hidden: false,
            documentElement: {
                classList: {
                    toggle: (name: string, force?: boolean) => {
                        if (name === "app-inactive")
                            inactive = force ?? !inactive;
                    },
                    contains: (name: string) => name === "app-inactive" && inactive,
                },
            },
            querySelectorAll: (selector: string) => selector === "video, audio" ? media : [],
            addEventListener: (type: string, listener: () => void) => {
                (listeners[`doc:${type}`] ??= []).push(listener);
            },
            hasFocus: () => true,
        });
        vi.stubGlobal("window", {
            addEventListener: (type: string, listener: () => void) => {
                (listeners[`win:${type}`] ??= []).push(listener);
            },
        });
        installActivity();
    });

    afterAll(() => vi.unstubAllGlobals());

    beforeEach(() => {
        resumeActivity();
        media = [];
        vi.mocked(Native.send).mockClear();
    });

    it("clears the inactive animation gate when the host resumes the page", () => {
        inactive = true;
        vi.mocked(Native.send).mockClear();

        resumeActivity();

        expect(inactive).toBe(false);
        expect(isActive()).toBe(true);
    });

    it("pauses and automatically resumes media and subscribers on activity pings", () => {
        const element: FakeMedia = {
            paused: false,
            ended: false,
            isConnected: true,
            pause: vi.fn(() => {
                element.paused = true;
            }),
            play: vi.fn(() => {
                element.paused = false;
                return Promise.resolve();
            }),
        };
        media.push(element);
        const seen: boolean[] = [];
        const unsubscribe = subscribeActivity((active) => seen.push(active));

        pingHandlers.get("app.activity")?.({active: false});
        expect(inactive).toBe(true);
        expect(isActive()).toBe(false);
        expect(element.pause).toHaveBeenCalledTimes(1);
        expect(element.paused).toBe(true);
        expect(seen).toEqual([false]);

        pingHandlers.get("app.activity")?.({active: true});
        expect(inactive).toBe(false);
        expect(isActive()).toBe(true);
        expect(element.play).toHaveBeenCalledTimes(1);
        expect(element.paused).toBe(false);
        expect(seen).toEqual([false, true]);

        unsubscribe();
    });

    it("reports ready again when focus wakes an inactive page", () => {
        inactive = true;
        vi.mocked(Native.send).mockClear();

        for (const listener of listeners["win:focus"] ?? [])
            listener();

        expect(inactive).toBe(false);
        expect(Native.send).toHaveBeenCalledWith({type: "app.ready"});
        expect(Native.send).toHaveBeenCalledWith({type: "app.focus", payload: {focused: true}});
    });
});
