import {beforeEach, describe, expect, it, vi} from "vitest";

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

import {isActive, resumeActivity} from "./activity";

describe("activity resume", () => {
    let inactive: boolean;

    beforeEach(() => {
        inactive = true;
        vi.stubGlobal("document", {
            documentElement: {
                classList: {
                    toggle: (name: string, force?: boolean) => {
                        if (name === "app-inactive")
                            inactive = force ?? !inactive;
                    },
                },
            },
        });
    });

    it("clears the inactive animation gate when the host resumes the page", () => {
        resumeActivity();

        expect(inactive).toBe(false);
        expect(isActive()).toBe(true);
    });
});
