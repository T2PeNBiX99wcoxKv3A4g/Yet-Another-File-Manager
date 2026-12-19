import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import type {DirectoryListing} from "./files";
import {openFile} from "./files";
import {parseSshLocation} from "../sshLocation";

export interface SshConnectionStatus {
    id: string;
    connected: boolean;
    workingDirectory: string | null;
}

export interface SshConnectResult {
    ok: boolean;
    connectionId?: string | null;
    location?: string | null;
    error?: string | null;
    errorCode?: string | null;
    hostKeyAlgorithm?: string | null;
    hostKeyFingerprint?: string | null;
    expectedHostKeyFingerprint?: string | null;
}

export interface SshConnectInput {
    password?: string;
    passphrase?: string;
    trustHostKey?: boolean;
    hostKeyFingerprint?: string;
}

export async function getSshStatus(): Promise<SshConnectionStatus[]> {
    if (!Native.available) return [];

    const data = await Native.request<{connections?: SshConnectionStatus[]}>("ssh.status");
    return data.connections ?? [];
}

export async function connectSsh(connectionId: string, input: SshConnectInput = {}): Promise<SshConnectResult> {
    if (!Native.available)
        return {ok: false, errorCode: "unavailable", error: "SSH needs the desktop app."};

    return await Native.request<SshConnectResult>("ssh.connect", {
        connectionId,
        password: input.password ?? null,
        passphrase: input.passphrase ?? null,
        trustHostKey: input.trustHostKey ?? false,
        hostKeyFingerprint: input.hostKeyFingerprint ?? null,
    });
}

export async function disconnectSsh(connectionId: string): Promise<SshConnectionStatus[]> {
    if (!Native.available) return [];

    const data = await Native.request<{connections?: SshConnectionStatus[]}>("ssh.disconnect", {connectionId});
    return data.connections ?? [];
}

export async function forgetSshHostKey(connectionId: string): Promise<SshConnectionStatus[]> {
    if (!Native.available) return [];

    const data = await Native.request<{connections?: SshConnectionStatus[]}>("ssh.hostkey.forget", {connectionId});
    return data.connections ?? [];
}

interface BrowsePayload {
    ok: boolean;
    location?: string | null;
    parent?: string | null;
    entries?: DirectoryListing["entries"];
    signature?: number;
    unchanged?: boolean;
    error?: string | null;
}

/** Lists one remote folder in the same shape the local file view consumes. */
export async function listSshDirectory(location: string, since = 0): Promise<DirectoryListing> {
    const parsed = parseSshLocation(location);
    if (!parsed || !Native.available)
        throw new Error("This SSH folder is only available in the desktop app.");

    const data = await Native.request<BrowsePayload>("ssh.browse", {
        connectionId: parsed.connectionId,
        path: parsed.path,
        since,
    });

    if (!data.ok)
        throw new Error(data.error ?? "The SSH folder could not be read.");

    const entries = data.entries ?? [];

    return {
        path: data.location ?? location,
        parent: data.parent || null,
        total: entries.length,
        signature: data.signature ?? 0,
        unchanged: data.unchanged ?? false,
        entries,
        folderSizes: {},
        view: null,
        tags: {},
        tagColors: {},
        allTags: [],
        counts: {},
    };
}

/** Copies a remote file to the app's temp cache and returns the local copy. */
export async function downloadSshFile(location: string): Promise<string> {
    const parsed = parseSshLocation(location);
    if (!parsed || !Native.available)
        throw new Error("This SSH file is only available in the desktop app.");

    const data = await Native.request<{ok: boolean; localPath?: string | null; error?: string | null}>(
        "ssh.download", {connectionId: parsed.connectionId, path: parsed.path});

    if (!data.ok || !data.localPath)
        throw new Error(data.error ?? "The file could not be downloaded.");

    return data.localPath;
}

/** Downloads a remote file and opens the local copy with the system's default application. */
export async function openSshFile(location: string): Promise<void> {
    await openFile(await downloadSshFile(location));
}
