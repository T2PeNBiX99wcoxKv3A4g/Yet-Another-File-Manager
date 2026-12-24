import type {TransferConflict} from "../api/operations";

export interface ConflictComparison {
    /** The source has the later modified time. */
    sourceNewer: boolean;
    /** The destination has the later modified time. */
    targetNewer: boolean;
    /**
     * Both files carry the same size and modified time, which is how a copy keeps both while
     * receiving a new creation time. Directories and the same-path warning are never called equal.
     */
    identical: boolean;
    sourceCreatedNewer: boolean;
    targetCreatedNewer: boolean;
}

/** Compares the two sides of a transfer conflict without letting creation time imply content. */
export function compareTransferConflict(conflict: TransferConflict): ConflictComparison {
    const bothModified = conflict.sourceModified > 0 && conflict.targetModified > 0;
    const bothCreated = conflict.sourceCreated > 0 && conflict.targetCreated > 0;
    const sameModified = bothModified && conflict.sourceModified === conflict.targetModified;
    const sourceNewer = bothModified && conflict.sourceModified > conflict.targetModified;
    const targetNewer = bothModified && conflict.targetModified > conflict.sourceModified;
    const identical = !conflict.samePath && !conflict.directory && sameModified
        && conflict.sourceSize === conflict.targetSize;

    return {
        sourceNewer,
        targetNewer,
        identical,
        sourceCreatedNewer: bothCreated && conflict.sourceCreated > conflict.targetCreated,
        targetCreatedNewer: bothCreated && conflict.targetCreated > conflict.sourceCreated,
    };
}
