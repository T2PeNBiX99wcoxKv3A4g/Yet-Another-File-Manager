// Converts interleaved s16le 48 kHz stereo PCM to two float channels off the main thread.
// Doing this here keeps the canvas painting and React work from queueing behind ~96k samples
// per second of audio conversion.

interface PcmRequest {
    id: number;
    buffer: ArrayBuffer;
}

interface PcmResponse {
    id: number;
    left: Float32Array;
    right: Float32Array;
}

interface WorkerScope {
    addEventListener(type: "message", listener: (event: MessageEvent<PcmRequest>) => void): void;
    postMessage(message: PcmResponse, transfer: Transferable[]): void;
}

const scope = self as unknown as WorkerScope;

scope.addEventListener("message", (event) => {
    const {id, buffer} = event.data;
    // Odd byte counts leave a trailing partial frame that is ignored, matching the main-thread path.
    const frames = Math.floor(buffer.byteLength / 4);
    const view = new DataView(buffer);
    const left = new Float32Array(frames);
    const right = new Float32Array(frames);

    for (let i = 0; i < frames; i++) {
        const at = i * 4;
        left[i] = view.getInt16(at, true) / 32768;
        right[i] = view.getInt16(at + 2, true) / 32768;
    }

    scope.postMessage({id, left, right}, [left.buffer as ArrayBuffer, right.buffer as ArrayBuffer]);
});
