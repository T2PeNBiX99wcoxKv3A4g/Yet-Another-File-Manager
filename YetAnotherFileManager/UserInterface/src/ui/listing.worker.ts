/**
 * One shared worker for every large listing's filter and sort. It keeps only the compact field
 * arrays (never FileEntry objects) and answers each query with a transferred index array and match
 * flags; all key and match rules come from listingKeys so the worker and the synchronous fallback
 * cannot disagree.
 */

import {
    appendListingOrder,
    buildListingOrder,
    listingQueryKey,
    type ListingFieldArrays,
    type ListingOrder,
    type ListingQuerySpec,
} from "./listingKeys";
import type {ListingWorkerReply, ListingWorkerRequest} from "./listingProtocol";

// The project compiles every file with the DOM lib, so the worker's narrower surface is described
// locally instead of pulling a second global library that would clash with DOM declarations.
interface ListingWorkerScope {
    addEventListener(type: "message", listener: (event: MessageEvent<ListingWorkerRequest>) => void): void;
    postMessage(message: ListingWorkerReply, transfer?: Transferable[]): void;
}

interface ClientState {
    generation: number;
    labels: string[];
    fields?: ListingFieldArrays;
    lastSpecKey: string | null;
    lastOrder: Uint32Array | null;
    lastMatched: Uint8Array | null;
}

const scope = self as unknown as ListingWorkerScope;
const clients = new Map<number, ClientState>();

function appendFields(target: ListingFieldArrays, source: ListingFieldArrays): void {
    for (const value of source.names) target.names.push(value);
    for (const value of source.typeNames) target.typeNames.push(value);
    for (const value of source.directories) target.directories.push(value);
    for (const value of source.sizes) target.sizes.push(value);
    for (const value of source.modifieds) target.modifieds.push(value);
    for (const value of source.createds) target.createds.push(value);
    for (const value of source.items) target.items.push(value);
    for (const value of source.links) target.links.push(value);
    for (const value of source.linkStatuses) target.linkStatuses.push(value);
    for (const value of source.tags) target.tags.push(value);
}

function appendLabels(target: string[], source: string[]): void {
    for (const value of source) target.push(value);
}

function answerQuery(client: number, generation: number, request: number, spec: ListingQuerySpec,
                     state: ClientState): void {
    const key = listingQueryKey(spec);
    const previousOrder = state.lastOrder;
    const previousMatched = state.lastMatched;
    let result: ListingOrder;

    if (state.lastSpecKey === key && previousOrder !== null && previousMatched !== null
        && previousMatched.length <= state.labels.length) {
        result = appendListingOrder(state.labels, state.fields,
            {order: previousOrder, matched: previousMatched}, previousMatched.length, spec);
    } else {
        result = buildListingOrder(state.labels, state.fields, spec);
    }

    state.lastSpecKey = key;
    state.lastOrder = result.order;
    state.lastMatched = result.matched;

    // The reply owns its buffers because transferring detaches them from the worker's cache.
    const order = result.order.slice();
    const matched = result.matched.slice();

    scope.postMessage({
        type: "result",
        client,
        generation,
        request,
        order,
        matched,
    }, [order.buffer as ArrayBuffer, matched.buffer as ArrayBuffer]);
}

scope.addEventListener("message", (event) => {
    const message = event.data;

    try {
        switch (message.type) {
            case "dispose":
                clients.delete(message.client);
                break;

            case "snapshot":
                clients.set(message.client, {
                    generation: message.generation,
                    labels: message.data.labels,
                    fields: message.data.fields,
                    lastSpecKey: null,
                    lastOrder: null,
                    lastMatched: null,
                });
                break;

            case "append": {
                const state = clients.get(message.client);

                if (!state || state.generation !== message.generation)
                    break;

                appendLabels(state.labels, message.data.labels);
                if (state.fields && message.data.fields)
                    appendFields(state.fields, message.data.fields);
                break;
            }

            case "query": {
                const state = clients.get(message.client);

                if (!state || state.generation !== message.generation)
                    break;

                answerQuery(message.client, message.generation, message.request, message.spec, state);
                break;
            }
        }
    } catch (error) {
        if (message.type === "query") {
            scope.postMessage({
                type: "error",
                client: message.client,
                generation: message.generation,
                request: message.request,
                message: error instanceof Error ? error.message : String(error),
            });
        }
    }
});
