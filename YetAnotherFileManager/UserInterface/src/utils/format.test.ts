import {describe, expect, it} from "vitest";
import {
    archiveFile,
    baseName,
    forgetArchive,
    forgetArchives,
    isArchiveLocation,
    isArchivePath,
    isForcedArchivePath,
    isValidFileName,
    isZipArchiveLocation,
    normalizePath,
    parentLocation,
    parentPath,
    pathSeparator,
    rememberArchive,
    samePath,
    usageInk,
    usageTone,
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

    it("keeps forced archive matching case-sensitive on Linux", () => {
        const archive = "/home/User/notes.bin";

        try {
            rememberArchive(archive);

            expect(isArchiveLocation(`${archive}/chapter/readme.txt`)).toBe(true);
            expect(archiveFile(`${archive}/chapter/readme.txt`)).toBe(archive);
            expect(isArchiveLocation("/home/user/notes.bin/chapter/readme.txt")).toBe(false);
            expect(isArchivePath("/home/user/notes.bin")).toBe(false);
        } finally {
            forgetArchive(archive);
            forgetArchive("/home/user/notes.bin");
        }
    });

    it("treats a POSIX backslash as part of a name, not a path separator", () => {
        expect(archiveFile("/home/me/foo\\bar.zip/member")).toBe("/home/me/foo\\bar.zip");
        expect(isArchiveLocation("/home/me/archive.zip\\readme")).toBe(false);
        expect(archiveFile("/home/me/archive.zip\\readme")).toBe("/home/me/archive.zip\\readme");
        expect(isArchiveLocation("/home/me/foo.zip/member")).toBe(true);
        expect(archiveFile("/home/me/foo.zip/member")).toBe("/home/me/foo.zip");
    });
});

describe("path helpers", () => {
    it("normalizes POSIX paths without folding case or changing separators", () => {
        expect(normalizePath("/home/User/Notes/")).toBe("/home/User/Notes");
        expect(normalizePath("/home//User/Notes")).toBe("/home/User/Notes");
        expect(normalizePath("/home/User/a\\b")).toBe("/home/User/a\\b");
        expect(normalizePath("/")).toBe("/");
        expect(normalizePath("/")).not.toBe(normalizePath(""));
        expect(samePath("/home/User/Notes/", "/home/User/Notes")).toBe(true);
        expect(samePath("/home/User", "/home/user")).toBe(false);
        expect(samePath("/home/a\\b", "/home/a/b")).toBe(false);
    });

    it("keeps Windows normalized paths backslash-based, folded and case-insensitive", () => {
        expect(normalizePath("C:/Users/Me/")).toBe("c:\\users\\me");
        expect(normalizePath("C:\\")).toBe("c:");
        expect(samePath("C:\\Users\\Me", "c:/users/me/")).toBe(true);
        expect(samePath("\\\\server\\share\\Folder", "//SERVER/SHARE/folder")).toBe(true);
    });

    it("uses the host path's own separator", () => {
        expect(pathSeparator("/home/me/a\\b")).toBe("/");
        expect(pathSeparator("C:\\Users")).toBe("\\");
        expect(pathSeparator("C:/Users")).toBe("/");
        expect(pathSeparator("\\\\server\\share")).toBe("\\");
    });

    it("splits, names and parents Linux paths including the root", () => {
        expect(baseName("/")).toBe("/");
        expect(baseName("/home/me/")).toBe("me");
        expect(baseName("/home/me/a\\b")).toBe("a\\b");
        expect(parentPath("/home")).toBe("/");
        expect(parentPath("/home/me/a\\b")).toBe("/home/me");
        expect(parentLocation("/home")).toBe("/");
        expect(parentLocation("/home/me/")).toBe("/home");
        expect(parentLocation("/home/me/a\\b")).toBe("/home/me");
        expect(parentLocation("/")).toBeNull();
        expect(parentLocation("C:\\foo")).toBe("C:\\");
    });

    it("uses POSIX or Windows file name rules for the host platform", () => {
        expect(isValidFileName("report: final?.txt", "linux")).toBe(true);
        expect(isValidFileName("a\\b.txt", "linux")).toBe(true);
        expect(isValidFileName("a/b.txt", "linux")).toBe(false);
        expect(isValidFileName(".", "linux")).toBe(false);
        expect(isValidFileName("..", "linux")).toBe(false);
        expect(isValidFileName("report: final?.txt", "windows")).toBe(false);
        expect(isValidFileName("report final.txt", "windows")).toBe(true);
    });
});

describe("usage colours", () => {
    it("marks the fill at the warning and danger thresholds", () => {
        expect(usageTone(0.2)).toBe("var(--accent-gradient)");
        expect(usageTone(0.75)).toBe("#f59e0b");
        expect(usageTone(0.9)).toBe("#ef4444");
    });

    it("keeps the percentage ink quiet until usage reaches a threshold", () => {
        expect(usageInk(0.2)).toBe("var(--text-secondary)");
        expect(usageInk(0.75)).toBe("var(--warning)");
        expect(usageInk(0.9)).toBe("var(--danger)");
    });
});
