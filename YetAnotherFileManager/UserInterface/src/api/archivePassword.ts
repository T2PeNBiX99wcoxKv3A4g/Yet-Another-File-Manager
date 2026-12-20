import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {archiveFile, isArchiveLocation, normalizePath} from "../utils/format";

/** One password saved after it opened an archive; offered again in the password dialog. */
export interface SavedArchivePassword {
    password: string;
    added: number;
    lastUsed: number;
}

/** One archive whose password actually opened it, remembered for automatic decryption. */
export interface SavedArchiveAccess {
    path: string;
    password: string;
    autoDecrypt: boolean;
    lastUsed: number;
}

/** The archive password manager's encrypted contents, as the host reports them. */
export interface ArchivePasswordState {
    passwords: SavedArchivePassword[];
    archives: SavedArchiveAccess[];
}

const emptyState: ArchivePasswordState = {passwords: [], archives: []};
const passwords = new Map<string, string>();

function keyOf(path: string): string {
    return normalizePath(isArchiveLocation(path) ? archiveFile(path) : path);
}

function archivePathOf(path: string): string {
    return isArchiveLocation(path) ? archiveFile(path) : path;
}

/** The password remembered for an archive in this session, if one was entered or loaded. */
export function getArchivePassword(path: string): string | undefined {
    return passwords.get(keyOf(path));
}

export function setArchivePassword(path: string, password: string) {
    passwords.set(keyOf(path), password);
}

export function clearArchivePassword(path: string) {
    passwords.delete(keyOf(path));
}

/** Drops every password cached for this session, e.g. after turning automatic decryption off. */
export function clearArchivePasswordSession() {
    passwords.clear();
}

/** The saved passwords and remembered archives, newest first. */
export async function getArchivePasswordState(): Promise<ArchivePasswordState> {
    if (!Native.available) return emptyState;

    return await Native.request<ArchivePasswordState>("archive.password.state");
}

/**
 * Saves a password after it actually decrypted an archive. Only successful decryptions call this,
 * so a failed attempt never becomes a remembered archive or a suggested password.
 */
export async function rememberArchivePassword(path: string, password: string): Promise<ArchivePasswordState> {
    const archive = archivePathOf(path);
    setArchivePassword(archive, password);

    if (!Native.available) return emptyState;

    return await Native.request<ArchivePasswordState>("archive.password.remember", {
        path: archive,
        password,
    });
}

/** Turns automatic decryption on or off for one remembered archive. */
export async function setArchiveAutoDecrypt(path: string, autoDecrypt: boolean): Promise<ArchivePasswordState> {
    const archive = archivePathOf(path);
    if (!autoDecrypt) clearArchivePassword(archive);

    if (!Native.available) return emptyState;

    return await Native.request<ArchivePasswordState>("archive.password.auto", {
        path: archive,
        autoDecrypt,
    });
}

/** Forgets one remembered archive; its password stays in the saved password list. */
export async function forgetArchivePassword(path: string): Promise<ArchivePasswordState> {
    const archive = archivePathOf(path);
    clearArchivePassword(archive);

    if (!Native.available) return emptyState;

    return await Native.request<ArchivePasswordState>("archive.password.forget", {path: archive});
}

/** Removes one saved password and every remembered archive that used it. */
export async function removeSavedArchivePassword(password: string): Promise<ArchivePasswordState> {
    for (const [key, value] of [...passwords])
        if (value === password)
            passwords.delete(key);

    if (!Native.available) return emptyState;

    return await Native.request<ArchivePasswordState>("archive.password.remove", {password});
}

/** The engine phrases a refused archive differently per encryption method and interface language. */
export function isArchivePasswordError(message: string | null | undefined): boolean {
    // An unsupported or later-part refusal is not a password prompt: "unsupported format" and
    // "this is a later part of a multi-volume RAR; open its first part" are plain errors, even
    // when their detail mentions an encrypted container. The translated password sentences do not
    // carry the English words, so their terms are matched too.
    if (!message || /not supported|unsupported|不支援|不支持|サポートされていません/i.test(message))
        return false;

    return /password|encrypt|cryptographic|cannot determine compressed stream|密碼|密码|加密|暗号|パスワード|암호/i.test(message);
}
