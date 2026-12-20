/** The archive engine's own status codes; message text is never inspected to pick a prompt. */
export type ArchiveErrorStatus =
    | "Unsupported"
    | "Damaged"
    | "PasswordRequired"
    | "WrongPassword"
    | "Io"
    | "Cancelled"
    | "Failed"
    | (string & {});

/** A failure that still carries the engine's structured status through the bridge. */
export class ArchiveFailure extends Error {
    constructor(message: string, public readonly status: ArchiveErrorStatus) {
        super(message);
        this.name = "ArchiveFailure";
    }
}

/** The engine status carried by a rejected archive request, or null for ordinary failures. */
export function archiveErrorStatus(cause: unknown): ArchiveErrorStatus | null {
    return cause instanceof ArchiveFailure ? cause.status : null;
}

/** Only missing/wrong passwords ask for one; unsupported formats and damaged files stay errors. */
export function archiveNeedsPassword(status: ArchiveErrorStatus | null | undefined): boolean {
    return status === "PasswordRequired" || status === "WrongPassword";
}

/** A wrong password is still an encryption answer, while the other statuses are different faults. */
export function archiveHasWrongPassword(status: ArchiveErrorStatus | null | undefined): boolean {
    return status === "WrongPassword";
}
