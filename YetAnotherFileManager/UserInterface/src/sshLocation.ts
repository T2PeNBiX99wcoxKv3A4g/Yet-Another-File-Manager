/**
 * Virtual locations for direct SFTP connections. The host encodes every remote segment so names
 * with spaces, slashes or Unicode survive a round trip through tabs, history and settings.
 */

const SshScheme = "yafm://ssh/";

export function isSshLocation(value: string): boolean {
    return value.toLowerCase().startsWith(SshScheme);
}

export interface SshLocation {
    connectionId: string;
    /** Absolute remote path, always starting with "/". */
    path: string;
}

function decode(value: string): string | null {
    try {
        return decodeURIComponent(value);
    } catch {
        return null;
    }
}

export function parseSshLocation(value: string): SshLocation | null {
    if (!isSshLocation(value)) return null;

    const [connectionId, ...segments] = value.slice(SshScheme.length).split("/");
    if (!connectionId) return null;

    const decodedId = decode(connectionId);
    if (!decodedId) return null;

    const decoded: string[] = [];
    for (const segment of segments) {
        if (segment.length === 0) continue;
        const part = decode(segment);
        if (part === null) return null;
        decoded.push(part);
    }

    return {
        connectionId: decodedId,
        path: decoded.length > 0 ? `/${decoded.join("/")}` : "/",
    };
}

function escape(value: string): string {
    return encodeURIComponent(value).replace(/[!'()*]/g,
        (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`);
}

/** Builds a virtual location for one connection and an absolute remote path. */
export function sshLocation(connectionId: string, path = "/"): string {
    const clean = path.replace(/\\/g, "/").split("/").filter(Boolean).map(escape);
    const root = `${SshScheme}${escape(connectionId)}`;

    return clean.length > 0 ? `${root}/${clean.join("/")}` : root;
}

/** A saved connection's display name, falling back to its id when the profile is gone. */
export interface SshKnownConnection {
    id: string;
    name: string;
}

/**
 * The name a tab, history entry or menu shows for an SSH location: "Server" at the root, then
 * "Server - folder" with only the current folder's name rather than the whole remote path. The
 * separator is a dash, not a slash, so the title is not mistaken for a path. Null when the
 * location is not an SSH location.
 */
export function sshTitle(location: string, connections: readonly SshKnownConnection[]): string | null {
    const parsed = parseSshLocation(location);
    if (!parsed) return null;

    const name = connections.find((connection) => connection.id === parsed.connectionId)?.name
        || parsed.connectionId;
    const folder = parsed.path.split("/").filter(Boolean).at(-1);

    return folder ? `${name} - ${folder}` : name;
}
