/** Model loading stages: bytes travelling from the host, then the loader walking the file. */
export type ModelLoadStage = "download" | "parse";

/** What the preview shows while a model loads; `total` is zero when the host gives no length. */
export interface ModelLoadProgress {
    stage: ModelLoadStage;
    loaded: number;
    total: number;
}

/** The camera framing the worker fitted to the model, handed to the controls on the main thread. */
export interface ModelFit {
    position: [number, number, number];
    target: [number, number, number];
    near: number;
    far: number;
    fov: number;
    aspect: number;
    minDistance: number;
    maxDistance: number;
}

export type ModelViewerWorkerRequest =
    | {
        type: "init";
        canvas: OffscreenCanvas;
        base: string;
        path: string;
        isBlend: boolean;
        width: number;
        height: number;
        dpr: number;
    }
    | {type: "resize"; width: number; height: number; dpr: number}
    | {
        type: "camera";
        position: [number, number, number];
        quaternion: [number, number, number, number];
    };

export type ModelViewerWorkerReply =
    | {type: "progress"; progress: ModelLoadProgress}
    | {type: "fit"; fit: ModelFit}
    | {type: "ready"}
    | {type: "failed"}
    | {type: "unsupported"};

/** Whole percent while bytes arrive; null means the task is indeterminate (parsing or unknown length). */
export function modelLoadPercent(progress: ModelLoadProgress): number | null {
    if (progress.stage !== "download" || progress.total <= 0) return null;

    return Math.round(Math.min(Math.max(progress.loaded / progress.total, 0), 1) * 100);
}
