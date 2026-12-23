import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {
        available: true,
        send: vi.fn(),
        on: () => () => undefined,
    },
}));

vi.mock("../api/notifications", () => ({
    onPing: () => () => undefined,
}));

import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {installActivity, isActive, resumeActivity} from "./activity";

describe("activity resume", () => {
    let inactive: boolean;
    let listeners: Record<string, Array<() => void>>;

    beforeEach(() => {
        inactive = true;
        listeners = {};
        vi.mocked(Native.send).mockClear();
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
    });

    afterEach(() => vi.unstubAllGlobals());

    it("clears the inactive animation gate when the host resumes the page", () => {
        resumeActivity();

        expect(inactive).toBe(false);
        expect(isActive()).toBe(true);
    });

    it("reports ready again when focus wakes an inactive page", () => {
        installActivity();
        inactive = true;
        vi.mocked(Native.send).mockClear();

        for (const listener of listeners["win:focus"] ?? [])
            listener();

        expect(inactive).toBe(false);
        expect(Native.send).toHaveBeenCalledWith({type: "app.ready"});
        expect(Native.send).toHaveBeenCalledWith({type: "app.focus", payload: {focused: true}});
    });
});
