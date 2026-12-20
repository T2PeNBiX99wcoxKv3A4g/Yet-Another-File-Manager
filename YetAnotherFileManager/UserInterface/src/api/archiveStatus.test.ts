import {describe, expect, it} from "vitest";
import {ArchiveFailure, archiveErrorStatus, archiveHasWrongPassword, archiveNeedsPassword} from "./archiveStatus";

describe("archive status handling", () => {
    it("prompts for a password only for password-related engine statuses", () => {
        expect(archiveNeedsPassword("PasswordRequired")).toBe(true);
        expect(archiveNeedsPassword("WrongPassword")).toBe(true);
        expect(archiveNeedsPassword("Unsupported")).toBe(false);
        expect(archiveNeedsPassword("Damaged")).toBe(false);
        expect(archiveNeedsPassword("Io")).toBe(false);
        expect(archiveNeedsPassword("Failed")).toBe(false);
        expect(archiveNeedsPassword(null)).toBe(false);
    });

    it("distinguishes a wrong password from a missing one", () => {
        expect(archiveHasWrongPassword("WrongPassword")).toBe(true);
        expect(archiveHasWrongPassword("PasswordRequired")).toBe(false);
        expect(archiveHasWrongPassword("Unsupported")).toBe(false);
    });

    it("reads the status from an archive failure instead of its message", () => {
        const failure = new ArchiveFailure("translated message without any English keywords", "PasswordRequired");
        expect(archiveErrorStatus(failure)).toBe("PasswordRequired");
        expect(archiveErrorStatus(new Error("password"))).toBeNull();
    });
});
