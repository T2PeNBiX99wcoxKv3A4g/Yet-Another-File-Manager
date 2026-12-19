import {describe, expect, it, vi} from "vitest";
import type {RecycleEntry} from "../api/files";

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {available: false},
}));

import {purgeOrphanTargets, recycleEmptyTargets} from "./recycleView";

const entry = (id: string, overrides: Partial<RecycleEntry> = {}): RecycleEntry => ({
    id,
    name: id,
    originalPath: `C:\\${id}`,
    size: 0,
    deleted: 0,
    isDirectory: false,
    isOrphan: false,
    owner: null,
    removable: true,
    contentPath: "",
    hasContent: true,
    isHidden: false,
    ...overrides,
});

describe("recycle empty targets", () => {
    it("removes nothing from the orphan view", () => {
        expect(recycleEmptyTargets("orphans", [entry("leftover", {isOrphan: true})])).toEqual([]);
    });

    it("keeps all accounts to the rows currently listed", () => {
        const listed = [
            entry("own"),
            entry("other", {removable: false, owner: "S-1-5-21-other"}),
        ];
        const hidden = entry("hidden", {removable: false, owner: "S-1-5-21-other", isHidden: true});
        const orphan = entry("orphan", {isOrphan: true});

        expect(recycleEmptyTargets("all", listed, [...listed, hidden, orphan]).map((item) => item.id))
            .toEqual(["own", "other"]);
    });

    it("keeps the current account empty on removable entries including hidden ones", () => {
        const all = [
            entry("own"),
            entry("hidden", {isHidden: true}),
            entry("other", {removable: false, owner: "S-1-5-21-other"}),
            entry("orphan", {isOrphan: true}),
        ];

        expect(recycleEmptyTargets("current", all.slice(0, 3), all).map((item) => item.id))
            .toEqual(["own", "hidden"]);
    });

    it("purges only the leftover rows currently listed", () => {
        const listed = [
            entry("normal"),
            entry("orphan", {isOrphan: true}),
            entry("other-orphan", {isOrphan: true, removable: false, owner: "S-1-5-21-other"}),
        ];

        expect(purgeOrphanTargets(listed).map((item) => item.id)).toEqual(["orphan", "other-orphan"]);
    });
});
