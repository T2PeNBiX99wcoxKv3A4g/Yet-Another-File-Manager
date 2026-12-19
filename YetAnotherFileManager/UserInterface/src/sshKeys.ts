import type {SshConnection, SshKey} from "./api/settings";

/** Helpers for the app's managed SSH key list (paths and display names, never key contents). */

/** A fresh id for a connection or managed key. */
export function newSshId(prefix: string): string {
    try {
        const uuid = (globalThis.crypto as {randomUUID?: () => string} | undefined)?.randomUUID?.();
        if (uuid)
            return uuid;
    } catch {
        // Fall through to the timestamp id below.
    }

    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** True for a public key file; the built-in client needs the private key beside it. */
export function isPublicKeyPath(path: string): boolean {
    return path.trim().toLowerCase().endsWith(".pub");
}

/** The display name taken from a key file path on either Windows or POSIX. */
export function sshKeyName(path: string): string {
    const clean = path.trim().replace(/[\\/]+$/, "");
    const parts = clean.split(/[\\/]/).filter(Boolean);
    return parts.at(-1) ?? clean;
}

/**
 * A canonical form for duplicate checks: Windows drive and UNC paths ignore case and slash kind,
 * while POSIX paths keep their case.
 */
export function sshKeyPathKey(path: string): string {
    const clean = path.trim().replace(/[\\/]+$/, "");
    const windows = /^[a-zA-Z]:[\\/]/.test(clean) || clean.startsWith("\\\\") || clean.startsWith("//");
    return windows ? clean.replace(/\//g, "\\").toLowerCase() : clean;
}

/**
 * When a managed key is removed, any connection using it keeps working through the same file as
 * a saved private key path instead of holding a dangling key id. Returns null when nothing used a
 * removed key.
 */
export function releaseRemovedKeys(connections: readonly SshConnection[],
                                    previous: readonly SshKey[],
                                    next: readonly SshKey[]): SshConnection[] | null {
    const kept = new Set(next.map((key) => key.id));
    const removed = new Map(previous.filter((key) => !kept.has(key.id)).map((key) => [key.id, key.path]));
    if (removed.size === 0)
        return null;

    let changed = false;
    const updated = connections.map((connection) => {
        if (!connection.keyId || !removed.has(connection.keyId))
            return connection;

        changed = true;
        return {...connection, keyId: null, keyPath: removed.get(connection.keyId) ?? connection.keyPath};
    });

    return changed ? updated : null;
}
