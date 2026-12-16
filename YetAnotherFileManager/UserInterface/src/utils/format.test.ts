import {describe, expect, it} from "vitest";
import {archiveFile, isArchiveLocation, isArchivePath, isZipArchiveLocation} from "./format";

describe("split archives", () => {
    it("recognizes the first part of a split archive as an archive", () => {
        expect(isArchivePath("N:\\owo.7z.001")).toBe(true);
        expect(isArchiveLocation("N:\\owo.7z.001")).toBe(true);
    });

    it("finds the archive a member of a split archive belongs to", () => {
        expect(archiveFile("N:\\owo.7z.001\\folder\\file.txt")).toBe("N:\\owo.7z.001");
    });

    it("keeps a split ZIP read-only", () => {
        expect(isZipArchiveLocation("N:\\parted.zip.001")).toBe(false);
    });
});
