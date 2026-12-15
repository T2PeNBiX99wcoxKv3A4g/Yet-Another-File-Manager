import type {ListingQuerySpec, ListingSnapshotPayload} from "./listingKeys";

/** Messages the main thread sends to the shared listing worker. */
export type ListingWorkerRequest =
    | {type: "snapshot"; client: number; generation: number; data: ListingSnapshotPayload}
    | {type: "append"; client: number; generation: number; data: ListingSnapshotPayload}
    | {type: "query"; client: number; generation: number; request: number; spec: ListingQuerySpec}
    | {type: "dispose"; client: number};

/** Replies from the worker: the newest query's indices and match flags, or a per-request error. */
export type ListingWorkerReply =
    | {
    type: "result";
    client: number;
    generation: number;
    request: number;
    order: Uint32Array;
    matched: Uint8Array;
}
    | {type: "error"; client: number; generation: number; request: number; message: string};
