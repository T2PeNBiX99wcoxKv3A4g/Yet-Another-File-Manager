import {describe, expect, it} from "vitest";
import type {FileEntry, ResolvedView} from "./api/files";
import {compareEntries, placeOf, sortEntries} from "./sorting";
import {extensionOf} from "./utils/format";

function entry(name: string, overrides: Partial<FileEntry> = {}): FileEntry {
    return {
        name,
        fullPath: `C:\\folder\\${name}`,
        isDirectory: false,
        size: 0,
        modified: 0,
        created: 0,
        isHidden: false,
        isSystem: false,
        iconSource: null,
        linkTarget: null,
        linkValid: null,
        linkCount: 0,
        ...overrides,
    };
}

function view(sort: string, sortDescending = false): ResolvedView {
    return {
        mode: "list",
        iconSize: 20,
        gridSize: 148,
        sort,
        sortDescending,
        columns: [],
    };
}

const names = (entries: FileEntry[]) => entries.map((item) => item.name);

describe("compareEntries", () => {
    it("keeps folders before files in both directions", () => {
        const folder = entry("zeta", {isDirectory: true});
        const file = entry("alpha");

        expect(compareEntries(folder, file, "name", false)).toBeLessThan(0);
        expect(compareEntries(folder, file, "name", true)).toBeLessThan(0);
        expect(compareEntries(file, folder, "size", true)).toBeGreaterThan(0);
    });

    it("orders names without case and reads them as code units", () => {
        expect(compareEntries(entry("a"), entry("B"), "name", false)).toBeLessThan(0);
        expect(compareEntries(entry("B"), entry("a"), "name", false)).toBeGreaterThan(0);
        expect(compareEntries(entry("same"), entry("same"), "name", false)).toBe(0);
    });

    it("breaks a tie on a column by name, and turns both round when descending", () => {
        const left = entry("b", {size: 10});
        const right = entry("a", {size: 10});

        expect(compareEntries(left, right, "size", false)).toBeGreaterThan(0);
        expect(compareEntries(left, right, "size", true)).toBeLessThan(0);
    });

    it("orders a type sort by extension, folders first", () => {
        const folder = entry("z.txt", {isDirectory: true});
        const text = entry("b.txt");
        const image = entry("a.png");

        const sorted = sortEntries([folder, text, image], view("type"));

        expect(names(sorted)).toEqual(["z.txt", "a.png", "b.txt"]);
        expect(extensionOf("archive.tar.gz")).toBe(".gz");
        expect(extensionOf("no-extension")).toBe("");
    });

    it("sorts by a column the numbers would move", () => {
        const older = entry("older", {modified: 1, created: 2});
        const newer = entry("newer", {modified: 5, created: 1});

        expect(names(sortEntries([older, newer], view("modified")))).toEqual(["older", "newer"]);
        expect(names(sortEntries([older, newer], view("modified", true)))).toEqual(["newer", "older"]);
        expect(names(sortEntries([older, newer], view("created")))).toEqual(["newer", "older"]);
    });
});

describe("placeOf", () => {
    it("puts a row before the first one that comes after it", () => {
        const rows = sortEntries([
            entry("a", {size: 1}),
            entry("c", {size: 3}),
            entry("e", {size: 5}),
        ], view("size"));

        expect(placeOf(rows, entry("b", {size: 2}), view("size"))).toBe(1);
        expect(placeOf(rows, entry("d", {size: 4}), view("size"))).toBe(2);
        expect(placeOf(rows, entry("z", {size: 9}), view("size"))).toBe(3);
        expect(placeOf(rows, entry("0", {size: 0}), view("size"))).toBe(0);
    });

    it("keeps a folder ahead of every file", () => {
        const rows = [entry("a"), entry("b")];
        const folder = entry("zzz", {isDirectory: true});

        expect(placeOf(rows, folder, view("name"))).toBe(0);
    });
});
