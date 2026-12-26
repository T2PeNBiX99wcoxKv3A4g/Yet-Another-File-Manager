import {describe, expect, it} from "vitest";
import {isTextCandidate, previewTextChunks, snippetPreviewText} from "./textPreview";

describe("grid text candidates", () => {
    it("accepts known text extensions, dotfiles and extensionless names", () => {
        expect(isTextCandidate("notes.txt")).toBe(true);
        expect(isTextCandidate("README.MD")).toBe(true);
        expect(isTextCandidate("Makefile")).toBe(true);
        expect(isTextCandidate(".gitignore")).toBe(true);
        expect(isTextCandidate("src/app.ts")).toBe(true);
    });

    it("keeps image, archive and other binary extensions out", () => {
        expect(isTextCandidate("photo.png")).toBe(false);
        expect(isTextCandidate("movie.mp4")).toBe(false);
        expect(isTextCandidate("archive.zip")).toBe(false);
        expect(isTextCandidate("document.pdf")).toBe(false);
        expect(isTextCandidate("unknown.custom")).toBe(false);
    });
});

describe("grid text snippets", () => {
    it("shows only the opening lines, skipping leading blank lines", () => {
        expect(snippetPreviewText("\n\nfirst\nsecond\nthird\nfourth", 3)).toBe("first\nsecond\nthird");
    });

    it("expands tabs, shortens long lines and drops trailing blank lines", () => {
        const long = "x".repeat(120);
        const snippet = snippetPreviewText(`\tindented\r\n${long}\r\n\r\n`, 6, 20);

        expect(snippet).toBe(`    indented\n${"x".repeat(20)}…`);
    });

    it("returns nothing for a blank file", () => {
        expect(snippetPreviewText(" \n\t\n", 6)).toBe("");
        expect(snippetPreviewText("", 6)).toBe("");
    });
});

describe("preview text chunks", () => {
    it("keeps every character and splits on newline boundaries", () => {
        const text = Array.from({length: 500}, (_, index) => `line ${index}`).join("\n");
        const chunks = previewTextChunks(text, 100);

        expect(chunks.length).toBeGreaterThan(1);
        expect(chunks.map((chunk) => chunk.text).join("")).toBe(text);
        expect(chunks.every((chunk) => chunk.text.length <= 100)).toBe(true);
        expect(chunks.every((chunk) => chunk.text.endsWith("\n") || chunk === chunks[chunks.length - 1])).toBe(true);
    });

    it("counts visual lines for newline-terminated and partial chunks", () => {
        expect(previewTextChunks("a\nb\nc", 100)).toEqual([{text: "a\nb\nc", lines: 3}]);
        expect(previewTextChunks("a\nb\n", 100)).toEqual([{text: "a\nb\n", lines: 2}]);
        expect(previewTextChunks("\n\n", 100)).toEqual([{text: "\n\n", lines: 2}]);
        expect(previewTextChunks("x".repeat(20), 7)).toEqual([
            {text: "x".repeat(7), lines: 1},
            {text: "x".repeat(7), lines: 1},
            {text: "x".repeat(6), lines: 1},
        ]);
        expect(previewTextChunks("")).toEqual([]);
    });
});
