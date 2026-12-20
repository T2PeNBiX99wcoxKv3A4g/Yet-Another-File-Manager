import {describe, expect, it, vi} from "vitest";

vi.mock("@t2penbix99wcoxkv3a4g/photino-net-utils", () => ({
    Native: {available: false, request: async () => ({})},
}));

import {
    entryOpenProvesArchivePassword,
    extractionProvesArchivePassword,
    listingProvesArchivePassword,
} from "./archivePassword";

describe("archive password proof", () => {
    it("remembers a listing password only when the index itself was decrypted", () => {
        expect(listingProvesArchivePassword({passwordVerified: true})).toBe(true);
        expect(listingProvesArchivePassword({passwordVerified: false})).toBe(false);
        expect(listingProvesArchivePassword({passwordVerified: null})).toBe(false);
        expect(listingProvesArchivePassword({})).toBe(false);
        expect(listingProvesArchivePassword(null)).toBe(false);
    });

    it("remembers an extraction password only when files were actually written", () => {
        expect(extractionProvesArchivePassword(true, 1)).toBe(true);
        expect(extractionProvesArchivePassword(true, 0)).toBe(false);
        expect(extractionProvesArchivePassword(false, 3)).toBe(false);
        expect(extractionProvesArchivePassword(false, 0)).toBe(false);
    });

    it("remembers an opened entry password only when a file was produced", () => {
        expect(entryOpenProvesArchivePassword("C:\\temp\\entry.txt")).toBe(true);
        expect(entryOpenProvesArchivePassword("")).toBe(false);
        expect(entryOpenProvesArchivePassword(null)).toBe(false);
        expect(entryOpenProvesArchivePassword(undefined)).toBe(false);
    });
});
