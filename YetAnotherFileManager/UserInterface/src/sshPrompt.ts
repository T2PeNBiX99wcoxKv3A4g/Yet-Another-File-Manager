import type {Translate} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {showMessage} from "./api/dialogs";
import {connectSsh, type SshConnectInput, type SshConnectResult} from "./api/ssh";
import type {SshConnection} from "./api/settings";

/** What the SSH prompt dialog shows while waiting for a password or key passphrase. */
export interface SshSecretPrompt {
    kind: "password" | "passphrase";
    connectionLabel: string;
    /** A localized explanation of the previous failed attempt, when there was one. */
    error?: string;
}

/** What the SSH prompt dialog shows before trusting a server's presented host key. */
export interface SshHostKeyPrompt {
    connectionLabel: string;
    host: string;
    port: number;
    algorithm: string;
    fingerprint: string;
}

type SshSecretAsker = (prompt: SshSecretPrompt) => Promise<string | null>;
type SshHostKeyAsker = (prompt: SshHostKeyPrompt) => Promise<boolean>;

let secretAsker: SshSecretAsker | null = null;
let hostKeyAsker: SshHostKeyAsker | null = null;

/** The window installs the prompt dialog; callers only wait for its answer. */
export function setSshSecretAsker(value: SshSecretAsker | null): void {
    secretAsker = value;
}

export function setSshHostKeyAsker(value: SshHostKeyAsker | null): void {
    hostKeyAsker = value;
}

/** Asks for a connection password or key passphrase; null means the user cancelled. */
export function askSshSecret(prompt: SshSecretPrompt): Promise<string | null> {
    return secretAsker ? secretAsker(prompt) : Promise.resolve(null);
}

/** Asks the user to trust a previously unknown host key; false means cancelled or untrusted. */
export function askSshHostKey(prompt: SshHostKeyPrompt): Promise<boolean> {
    return hostKeyAsker ? hostKeyAsker(prompt) : Promise.resolve(false);
}

/** The username@host (plus non-default port) shown as the connection's secondary line. */
export function sshConnectionTarget(connection: SshConnection): string {
    const host = connection.host?.trim() ?? "";
    const user = connection.username?.trim() ?? "";
    const target = user ? `${user}@${host}` : host;
    const port = connection.port && connection.port !== 22 ? `:${connection.port}` : "";
    return `${target}${port}`;
}

/** The name a saved connection shows, falling back to its user@host target when unnamed. */
export function sshConnectionName(connection: SshConnection): string {
    const name = connection.name?.trim();
    return name || sshConnectionTarget(connection);
}

function connectionLabel(connection: SshConnection): string {
    const name = connection.name?.trim();
    const target = sshConnectionTarget(connection);
    return name ? `${name} (${target})` : target;
}

const FallbackMessages: Record<string, string> = {
    authentication_failed: "Authentication failed. Check the username and password and try again.",
    invalid_passphrase: "The passphrase did not unlock the private key. Try again.",
    host_key_changed_message: "The host key for {host}:{port} has changed.\nNew key ({algorithm}): {fingerprint}\nPreviously trusted: {expected}\nForget the saved host key from the connection menu before connecting again.",
    ssh_key_error: "The private key file could not be read: {error}",
    ssh_public_key_selected: "That is a public key (.pub). Choose the matching private key without the .pub extension; the public key belongs on the server in ~/.ssh/authorized_keys.",
    ssh_system_failed: "System SSH could not connect: {error}",
    ssh_connection_failed: "Could not connect to the SSH server: {error}",
    ssh_connection_not_found: "That SSH connection no longer exists.",
    ssh_unavailable: "SSH connections need the desktop app.",
    ssh_invalid_connection: "The SSH connection settings are not valid: {error}",
};

function interpolate(text: string, params?: Record<string, string | number>): string {
    if (!params)
        return text;

    return text.replace(/\{(\w+)\}/g, (match, name: string) =>
        params[name] === undefined ? match : String(params[name]));
}

const fallbackTranslate = ((key: string, params?: Record<string, string | number>) =>
    interpolate(FallbackMessages[key] ?? key, params)) as Translate;

/**
 * Connects one saved SSH profile, prompting for secrets and host-key trust as the host asks.
 * A password or passphrase already entered is kept when the retry is only for a newly presented
 * host key. Returns the virtual location to open, or null when cancelled or an error was shown.
 */
export async function connectSavedSsh(connection: SshConnection,
                                       translate: Translate = fallbackTranslate): Promise<string | null> {
    const t = translate;
    const label = connectionLabel(connection);
    const usesKey = connection.auth === "key";

    // System OpenSSH handles its own authentication through ~/.ssh/config, ssh-agent and saved
    // keys. It runs with BatchMode so a prompt can never block a background pipe; this branch
    // therefore reports the failure instead of asking for a password or passphrase.
    if (connection.client === "system") {
        try {
            const result = await connectSsh(connection.id, {});
            if (result.ok)
                return result.location ?? null;

            await showMessage(t("ssh_system_failed", {
                error: result.error?.trim() || result.errorCode || "unknown error",
            }));
        } catch (error) {
            await showMessage(t("ssh_system_failed", {
                error: error instanceof Error ? error.message : String(error),
            }));
        }
        return null;
    }

    let password: string | undefined;
    let passphrase: string | undefined;
    let passwordError: string | undefined;
    let passphraseError: string | undefined;
    let trustHostKey = false;
    let hostKeyFingerprint: string | undefined;

    for (;;) {
        const input: SshConnectInput = {};
        if (usesKey) {
            if (passphrase !== undefined)
                input.passphrase = passphrase;
        } else if (password !== undefined) {
            input.password = password;
        }

        if (trustHostKey && hostKeyFingerprint) {
            input.trustHostKey = true;
            input.hostKeyFingerprint = hostKeyFingerprint;
        }

        let result: SshConnectResult;
        try {
            result = await connectSsh(connection.id, input);
        } catch (error) {
            await showMessage(t("ssh_connection_failed", {
                error: error instanceof Error ? error.message : String(error),
            }));
            return null;
        }

        if (result.ok)
            return result.location ?? null;

        const code = result.errorCode ?? "";
        switch (code) {
            case "password_required": {
                const value = await askSshSecret({kind: "password", connectionLabel: label, error: passwordError});
                if (value === null)
                    return null;
                password = value;
                passwordError = undefined;
                break;
            }
            case "auth_failed": {
                if (usesKey) {
                    await showMessage(t("authentication_failed"));
                    return null;
                }
                password = undefined;
                passwordError = t("authentication_failed");
                const value = await askSshSecret({kind: "password", connectionLabel: label, error: passwordError});
                if (value === null)
                    return null;
                password = value;
                passwordError = undefined;
                break;
            }
            case "passphrase_required": {
                const value = await askSshSecret({kind: "passphrase", connectionLabel: label, error: passphraseError});
                if (value === null)
                    return null;
                passphrase = value;
                passphraseError = undefined;
                break;
            }
            case "invalid_passphrase": {
                passphrase = undefined;
                passphraseError = t("invalid_passphrase");
                const value = await askSshSecret({kind: "passphrase", connectionLabel: label, error: passphraseError});
                if (value === null)
                    return null;
                passphrase = value;
                passphraseError = undefined;
                break;
            }
            case "host_key_unknown": {
                const algorithm = result.hostKeyAlgorithm ?? "";
                const fingerprint = result.hostKeyFingerprint ?? "";
                const trust = await askSshHostKey({
                    connectionLabel: label,
                    host: connection.host,
                    port: connection.port,
                    algorithm,
                    fingerprint,
                });
                if (!trust)
                    return null;
                trustHostKey = true;
                hostKeyFingerprint = fingerprint;
                break;
            }
            case "host_key_changed": {
                await showMessage(t("host_key_changed_message", {
                    host: connection.host,
                    port: connection.port,
                    algorithm: result.hostKeyAlgorithm ?? "",
                    fingerprint: result.hostKeyFingerprint ?? "",
                    expected: result.expectedHostKeyFingerprint ?? "",
                }));
                return null;
            }
            case "key_error": {
                await showMessage(t("ssh_key_error", {error: result.error?.trim() || code}));
                return null;
            }
            case "public_key_selected": {
                await showMessage(t("ssh_public_key_selected"));
                return null;
            }
            case "connection_failed": {
                await showMessage(t("ssh_connection_failed", {error: result.error?.trim() || code}));
                return null;
            }
            case "not_found": {
                await showMessage(t("ssh_connection_not_found"));
                return null;
            }
            case "unavailable": {
                await showMessage(t("ssh_unavailable"));
                return null;
            }
            case "invalid": {
                await showMessage(t("ssh_invalid_connection", {error: result.error?.trim() || code}));
                return null;
            }
            default: {
                await showMessage(result.error?.trim() || t("ssh_connection_failed", {error: code}));
                return null;
            }
        }
    }
}
