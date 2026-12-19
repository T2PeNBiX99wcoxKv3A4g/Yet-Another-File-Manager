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
