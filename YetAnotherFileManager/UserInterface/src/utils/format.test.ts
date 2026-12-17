import {describe, expect, it} from "vitest";
import {archiveFile, isArchiveLocation, isArchivePath, isZipArchiveLocation} from "./format";

describe("archive paths", () => {
    it.each([
        "N:\\archive.7z.001",
        "N:\\archive.zipx",
        "N:\\archive.tbz2",
        "N:\\archive.lzma",
        "N:\\archive.zst",
        "N:\\archive.cab",
        "N:\\archive.iso",
        "N:\\archive.wim",
        "N:\\archive.arj",
        "N:\\archive.nsis",
        "N:\\archive.vhdx",
        "N:\\archive.fat",
        "N:\\archive.ext4",
        "N:\\archive.gpt",
        "N:\\archive.img",
        "N:\\archive.hfs",
        "N:\\archive.ntfs",
        "N:\\archive.apfs",
        "N:\\archive.swf",
        "N:\\archive.simg",
        "N:\\archive.vpk",
        "N:\\archive.pak",
        "N:\\archive.unity3d",
        "N:\\archive.unitypackage",
        "N:\\archive.hex",
        "N:\\archive.utoc",
        "N:\\archive.rpf",
        "N:\\archive.bsa",
        "N:\\archive.ba2",
        "N:\\archive.mpq",
        "N:\\archive.pck",
        "N:\\archive.rpa",
        "N:\\archive.asar",
        "N:\\archive.rgss3a",
        "N:\\archive.xp3",
        "N:\\archive.lz4",
        "N:\\archive.macho",
        "N:\\archive.ucas",
        "N:\\data.win",
    ])("recognizes %s as an archive", (path) => {
        expect(isArchivePath(path)).toBe(true);
        expect(isArchiveLocation(path)).toBe(true);
    });

    it("finds the archive a member of a split archive belongs to", () => {
        expect(archiveFile("N:\\owo.7z.001\\folder\\file.txt")).toBe("N:\\owo.7z.001");
    });

    it("keeps a split ZIP read-only", () => {
        expect(isZipArchiveLocation("N:\\parted.zip.001")).toBe(false);
    });
});
