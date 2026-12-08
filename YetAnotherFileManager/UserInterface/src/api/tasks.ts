import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

/** One operation the status center shows. */
export interface TaskInfo {
    id: string;
    kind: string;
    label: string;
    /** "running", "cancelling", "done" or "failed". */
    state: string;
    total: number;
    done: number;
    bytesTotal: number;
    bytesDone: number;
    error: string | null;
    startedAt: number;
    finishedAt: number;
    /** True when the operation can be stopped from its row. */
    cancellable: boolean;
}

/** What the status center currently knows, newest first. */
export async function listTasks(): Promise<TaskInfo[]> {
    if (!Native.available) return [];

    const data = await Native.request<{ tasks: TaskInfo[] }>("app.tasks");
    return data.tasks;
}

/** Drops everything that already finished; running tasks stay. */
export async function clearTasks(): Promise<void> {
    if (!Native.available) return;

    await Native.request("app.tasks.clear");
}

/** Asks one running operation to stop; the row finishes when the work notices. */
export async function cancelTask(id: string): Promise<boolean> {
    if (!Native.available) return false;

    const data = await Native.request<{ok: boolean}>("app.tasks.cancel", {id});
    return data.ok;
}

/**
 * A row for work the window is waiting on, such as a conflict dialog. It has no total, so the
 * status center draws the moving bar that says "waiting for you".
 */
export async function startWaitingTask(kind: string, label: string): Promise<string | null> {
    if (!Native.available) return null;

    const data = await Native.request<{ id: string }>("app.tasks.start", {kind, label});
    return data.id ?? null;
}

/** Closes a waiting row; a failure keeps the message in the status center. */
export async function finishWaitingTask(id: string | null, error: string | null = null): Promise<void> {
    if (!Native.available || !id) return;

    await Native.request("app.tasks.finish", {id, failed: error !== null, error});
}
