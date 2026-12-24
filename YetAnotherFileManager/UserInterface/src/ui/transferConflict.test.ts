import {describe, expect, it} from "vitest";
import type {TransferConflict} from "../api/operations";
import {compareTransferConflict} from "./transferConflict";

function conflict(patch: Partial<TransferConflict> = {}): TransferConflict {
    return {
        source: "C:\\from\\Kipfel_Test.fbx",
        destination: "C:\\to\\Kipfel_Test.fbx",
        name: "Kipfel_Test.fbx",
        directory: false,
        sourceSize: 17_200_000,
        sourceModified: 1_000,
        sourceCreated: 500,
        targetSize: 17_200_000,
        targetModified: 1_000,
        targetCreated: 900,
        samePath: false,
        suggestedName: "Kipfel_Test (1).fbx",
        ...patch,
    };
}

describe("transfer conflict comparison", () => {
    it("calls same-size files with the same modified time identical despite a new creation time", () => {
        const result = compareTransferConflict(conflict());

        expect(result.identical).toBe(true);
        expect(result.sourceNewer).toBe(false);
        expect(result.targetNewer).toBe(false);
        expect(result.sourceCreatedNewer).toBe(false);
        expect(result.targetCreatedNewer).toBe(true);
    });

    it("marks the source newer when its modified time is later", () => {
        const result = compareTransferConflict(conflict({sourceModified: 2_000}));

        expect(result).toMatchObject({sourceNewer: true, targetNewer: false, identical: false});
    });

    it("marks the destination newer when its modified time is later", () => {
        const result = compareTransferConflict(conflict({targetModified: 2_000}));

        expect(result).toMatchObject({sourceNewer: false, targetNewer: true, identical: false});
    });

    it("does not call files identical when the modified time matches but the size differs", () => {
        const result = compareTransferConflict(conflict({targetSize: 17_100_000}));

        expect(result).toMatchObject({sourceNewer: false, targetNewer: false, identical: false});
    });

    it("never calls directories or the same path identical", () => {
        expect(compareTransferConflict(conflict({directory: true})).identical).toBe(false);
        expect(compareTransferConflict(conflict({samePath: true})).identical).toBe(false);
    });

    it("leaves a picker save prompt without a source file out of the time comparison", () => {
        const result = compareTransferConflict(conflict({
            sourceModified: 0,
            sourceCreated: 0,
            sourceSize: 0,
        }));

        expect(result).toEqual({
            sourceNewer: false,
            targetNewer: false,
            identical: false,
            sourceCreatedNewer: false,
            targetCreatedNewer: false,
        });
    });
});
