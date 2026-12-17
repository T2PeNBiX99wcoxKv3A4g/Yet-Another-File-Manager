import {describe, expect, it} from "vitest";
import {
    archiveFile,
    forgetArchive,
    forgetArchives,
    isArchiveLocation,
    isArchivePath,
    isForcedArchivePath,
    isZipArchiveLocation,
    rememberArchive,
} from "./format";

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

    it("treats a remembered non-archive file and its children as archive-like until forgotten", () => {
        const archive = "C:\\media\\movie.bin";
        const child = "C:\\media\\movie.bin\\folder\\note.txt";

        try {
            rememberArchive(archive);

            expect(isArchivePath(archive)).toBe(true);
            expect(isArchiveLocation(archive)).toBe(true);
            expect(isArchiveLocation(child)).toBe(true);
            expect(archiveFile(child)).toBe(archive);
            expect(isForcedArchivePath(archive)).toBe(true);
            expect(isForcedArchivePath("C:/media/movie.bin")).toBe(true);

            forgetArchive("C:/media/movie.bin");

            expect(isArchivePath(archive)).toBe(false);
            expect(isArchiveLocation(archive)).toBe(false);
            expect(isArchiveLocation(child)).toBe(false);
            expect(isForcedArchivePath(archive)).toBe(false);
            expect(archiveFile(child)).toBe(child);
        } finally {
            forgetArchive(archive);
        }
    });

    it("remembers and forgets a Linux archive path", () => {
        const archive = "/home/user/notes.bin";
        const child = "/home/user/notes.bin/chapter/readme.txt";

        try {
            rememberArchive(archive);

            expect(isArchivePath(archive)).toBe(true);
            expect(isArchiveLocation(child)).toBe(true);
            expect(archiveFile(child)).toBe(archive);
            expect(isForcedArchivePath(archive)).toBe(true);

            forgetArchives([archive]);

            expect(isArchivePath(archive)).toBe(false);
            expect(isArchiveLocation(child)).toBe(false);
            expect(isForcedArchivePath(archive)).toBe(false);
            expect(archiveFile(child)).toBe(child);
        } finally {
            forgetArchive(archive);
        }
    });

    it("forgets one forced archive without affecting another", () => {
        const first = "N:\\first.bin";
        const second = "N:\\second.bin";

        try {
            rememberArchive(first);
            rememberArchive(second);

            forgetArchive(first);

            expect(isArchivePath(first)).toBe(false);
            expect(isArchivePath(second)).toBe(true);
            expect(isArchiveLocation(`${second}\\inner.txt`)).toBe(true);
        } finally {
            forgetArchives([first, second]);
        }
    });

    it("keeps built-in archive extensions recognized after a forced mark is forgotten", () => {
        const archive = "N:\\show.zip";

        expect(isArchivePath("N:\\plain.bin")).toBe(false);

        try {
            rememberArchive(archive);
            forgetArchive(archive);
        } finally {
            forgetArchive(archive);
        }

        expect(isArchivePath(archive)).toBe(true);
        expect(isArchiveLocation(`${archive}\\chapter\\readme.txt`)).toBe(true);
        expect(archiveFile(`${archive}\\chapter\\readme.txt`)).toBe(archive);
    });
});
