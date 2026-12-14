import {archiveFile, isArchiveLocation, normalizePath} from "../utils/format";

const passwords = new Map<string, string>();

function keyOf(path: string): string {
    return normalizePath(isArchiveLocation(path) ? archiveFile(path) : path);
}

/** The password remembered for an archive, if the user already entered one. */
export function getArchivePassword(path: string): string | undefined {
    return passwords.get(keyOf(path));
}

export function setArchivePassword(path: string, password: string) {
    passwords.set(keyOf(path), password);
}

export function clearArchivePassword(path: string) {
    passwords.delete(keyOf(path));
}

/** The engine phrases a refused archive differently per encryption method. */
export function isArchivePasswordError(message: string | null | undefined): boolean {
    // An unsupported or later-part refusal is not a password prompt: "unsupported format" and
    // "this is a later part of a multi-volume RAR; open its first part" are plain errors.
    return !!message && /password|encrypt|cryptographic|cannot determine compressed stream/i.test(message);
}
