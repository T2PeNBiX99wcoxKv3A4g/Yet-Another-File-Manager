import {describe, expect, it} from "vitest";
import {resolveViewLayout} from "./viewMode";

const file = (name: string) => ({name, isDirectory: false});
const folder = (name: string) => ({name, isDirectory: true});

describe("view mode resolution", () => {
    it("honours explicit list and grid modes regardless of contents", () => {
        const images = Array.from({length: 10}, (_, index) => file(`photo${index}.png`));

        expect(resolveViewLayout("list", images)).toBe("list");
        expect(resolveViewLayout("grid", [file("notes.txt")])).toBe("grid");
    });

    it("uses the list for empty or folder-only folders", () => {
        expect(resolveViewLayout("auto", [])).toBe("list");
        expect(resolveViewLayout("auto", null)).toBe("list");
        expect(resolveViewLayout("auto", [folder("a"), folder("b")])).toBe("list");
    });

    it("uses the grid when at least 80% of files are pictures or videos", () => {
        expect(resolveViewLayout("auto", [
            file("a.png"), file("b.jpg"), file("c.webp"), file("d.mp4"), file("notes.txt"),
        ])).toBe("grid");

        expect(resolveViewLayout("auto", [
            file("a.png"), file("b.jpg"), file("c.webp"), file("notes.txt"),
        ])).toBe("list");
    });

    it("ignores folders when measuring the media share", () => {
        expect(resolveViewLayout("auto", [
            folder("album"), file("a.png"), file("b.jpg"), file("c.gif"), file("d.webp"),
        ])).toBe("grid");
    });
});
