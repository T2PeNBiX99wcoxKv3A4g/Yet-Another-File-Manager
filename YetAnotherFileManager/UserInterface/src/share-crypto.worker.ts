/**
 * Runs the share page's pure-JS PBKDF2 off the main thread. The page is served over plain LAN HTTP,
 * where WebCrypto does not exist, so the derivation is expensive enough to freeze the UI.
 */

import {shareProof, type ShareProofRequest, type ShareProofResponse} from "./share-crypto";

// The project compiles every file with the DOM lib, so the worker's narrower surface is described
// locally instead of pulling a second global library that would clash with DOM declarations.
interface ShareWorkerScope {
    addEventListener(type: "message", listener: (event: MessageEvent<ShareProofRequest>) => void): void;
    postMessage(message: ShareProofResponse): void;
}

const scope = self as unknown as ShareWorkerScope;

scope.addEventListener("message", (event) => {
    const {id, password, salt, nonce, iterations} = event.data;

    try {
        const proof = shareProof(password, salt, nonce, iterations);
        scope.postMessage({id, proof});
    } catch (error) {
        scope.postMessage({id, error: error instanceof Error ? error.message : String(error)});
    }
});
