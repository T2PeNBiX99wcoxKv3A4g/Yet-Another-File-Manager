import {describe, expect, it} from "vitest";
import type {EntryStat, FileEntry} from "./api/files";
import {patchEntries} from "./patching";

function row(name: string, overrides: Partial<FileEntry> = {}): FileEntry {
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

function stat(name: string, overrides: Partial<EntryStat> = {}): EntryStat {
    return {
        path: `C:\\folder\\${name}`,
        isDirectory: false,
        size: 0,
        modified: 0,
        created: 0,
        isHidden: false,
        isSystem: false,
        ...overrides,
    };
}

describe("patchEntries", () => {
    it("replaces the numbers of the row that changed and leaves the order alone", () => {
        const rows = [row("a", {size: 10}), row("b", {size: 20})];
        const patched = patchEntries(rows, [stat("b", {size: 99, modified: 5})]);

        expect(patched).not.toBeNull();
        expect(patched!.map((entry) => entry.name)).toEqual(["a", "b"]);
        expect(patched![1].size).toBe(99);
        expect(patched![1].modified).toBe(5);
        expect(patched![0]).toBe(rows[0]);
    });

    it("does not replace a folder's measured size with the stat's zero", () => {
        const rows = [row("folder", {isDirectory: true, size: 4096, modified: 1})];
        const patched = patchEntries(rows, [stat("folder", {isDirectory: true, size: 0, modified: 7})]);

        expect(patched![0].size).toBe(4096);
        expect(patched![0].modified).toBe(7);
    });

    it("answers null when a row is missing, so the folder is read again", () => {
        expect(patchEntries([row("a")], [stat("gone")])).toBeNull();
    });

    it("matches a path whatever its case or separators", () => {
        const rows = [row("a", {fullPath: "C:/folder/a"})];
        const patched = patchEntries(rows, [stat("a", {path: "c:\\FOLDER\\A", size: 3})]);

        expect(patched![0].size).toBe(3);
    });

    it("keeps every row when nothing actually moved", () => {
        const rows = [row("a", {size: 1, modified: 2, created: 3})];
        const patched = patchEntries(rows, [stat("a", {size: 1, modified: 2, created: 3})]);

        expect(patched![0]).toBe(rows[0]);
    });
});
