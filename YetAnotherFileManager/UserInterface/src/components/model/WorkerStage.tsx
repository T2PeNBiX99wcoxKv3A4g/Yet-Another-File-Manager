import {useEffect, useRef} from "react";
import type {PerspectiveCamera} from "three";
import type {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {dataBase} from "../../api/icons";
import type {ModelFit, ModelLoadProgress, ModelViewerWorkerReply} from "./protocol";
import type {ThreeModule} from "./loaders";

export interface StageProps {
    hostRef: {current: HTMLDivElement | null};
    resetRef: {current: (() => void) | null};
    path: string;
    version: number;
    isBlend: boolean;
    onProgress: (progress: ModelLoadProgress) => void;
    onReady: () => void;
    onFailed: () => void;
}

export interface WorkerStageProps extends StageProps {
    onUnsupported: () => void;
}

const Fill = {position: "absolute", inset: 0} as const;

/**
 * Runs the model viewer inside a dedicated worker with an OffscreenCanvas: the canvas is transferred
 * as soon as the worker starts, so loading and parsing (and WebGL drawing) never run on the window's
 * UI thread. OrbitControls stays here because it needs pointer events and the DOM, and only the
 * camera transform is forwarded to the worker.
 */
export function WorkerModelStage({
                                      hostRef,
                                      resetRef,
                                      path,
                                      version,
                                      isBlend,
                                      onProgress,
                                      onReady,
                                      onFailed,
                                      onUnsupported,
                                  }: WorkerStageProps) {
    const stageRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        let disposed = false;
        let cleaned = false;
        let worker: Worker | null = null;
        let canvas: HTMLCanvasElement | null = null;
        let resizeObserver: ResizeObserver | null = null;
        let controls: OrbitControls | null = null;
        let camera: PerspectiveCamera | null = null;
        let detachControls: (() => void) | null = null;
        let modules: {THREE: ThreeModule; OrbitControls: new (camera: PerspectiveCamera, element: HTMLElement) => OrbitControls} | null = null;
        let pendingFit: ModelFit | null = null;
        let attached = false;
        let receivedAny = false;
        let frame = 0;
        let interacting = false;
        let homePosition: [number, number, number] = [0, 0, 5];
        let targetPosition: [number, number, number] = [0, 0, 0];
        let resetCurrent: (() => void) | null = null;

        function destroy() {
            if (cleaned)
                return;

            cleaned = true;
            disposed = true;

            if (frame !== 0)
                cancelAnimationFrame(frame);
            frame = 0;

            resizeObserver?.disconnect();
            resizeObserver = null;

            if (detachControls) {
                detachControls();
                detachControls = null;
            }
            controls = null;
            camera = null;

            if (worker) {
                worker.onmessage = null;
                worker.onerror = null;
                worker.onmessageerror = null;
                worker.terminate();
                worker = null;
            }

            canvas?.remove();
            canvas = null;

            if (resetRef.current === resetCurrent)
                resetRef.current = null;
            resetCurrent = null;
        }

        function attachControls() {
            if (disposed || attached || !pendingFit || !modules || !canvas)
                return;

            attached = true;

            const fit = pendingFit;
            const {THREE, OrbitControls: Controls} = modules;
            const host = hostRef.current;
            const width = Math.max(1, host?.clientWidth ?? 1);
            const height = Math.max(1, host?.clientHeight ?? 1);

            const nextCamera = new THREE.PerspectiveCamera(fit.fov, width / height, fit.near, fit.far);
            nextCamera.position.fromArray(fit.position);
            nextCamera.lookAt(new THREE.Vector3().fromArray(fit.target));
            camera = nextCamera;

            const nextControls = new Controls(nextCamera, canvas);
            nextControls.enableDamping = true;
            nextControls.dampingFactor = 0.08;
            nextControls.enablePan = false;
            nextControls.rotateSpeed = 0.85;
            nextControls.zoomSpeed = 0.9;
            nextControls.touches.ONE = THREE.TOUCH.ROTATE;
            nextControls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE;
            nextControls.minDistance = fit.minDistance;
            nextControls.maxDistance = fit.maxDistance;
            nextControls.target.fromArray(fit.target);
            nextControls.update();
            controls = nextControls;
            homePosition = fit.position;
            targetPosition = fit.target;

            function postCamera() {
                if (!camera || disposed)
                    return;

                worker?.postMessage({
                    type: "camera",
                    position: [camera.position.x, camera.position.y, camera.position.z],
                    quaternion: [camera.quaternion.x, camera.quaternion.y, camera.quaternion.z, camera.quaternion.w],
                });
            }

            function schedule() {
                if (disposed || frame !== 0)
                    return;

                frame = requestAnimationFrame(tick);
            }

            function tick() {
                frame = 0;
                if (disposed || !controls)
                    return;

                const changed = controls.update();
                postCamera();
                if (interacting || changed)
                    schedule();
            }

            const onStart = () => {
                interacting = true;
                schedule();
            };

            const onEnd = () => {
                interacting = false;
                schedule();
            };

            nextControls.addEventListener("change", schedule);
            nextControls.addEventListener("start", onStart);
            nextControls.addEventListener("end", onEnd);
            detachControls = () => {
                nextControls.removeEventListener("change", schedule);
                nextControls.removeEventListener("start", onStart);
                nextControls.removeEventListener("end", onEnd);
                nextControls.dispose();
            };

            resetCurrent = () => {
                if (!camera || !controls)
                    return;

                camera.position.fromArray(homePosition);
                controls.target.fromArray(targetPosition);
                controls.update();
                schedule();
            };
            resetRef.current = resetCurrent;

            postCamera();
        }

        function handleMessage(event: MessageEvent<ModelViewerWorkerReply>) {
            if (disposed)
                return;

            receivedAny = true;
            const message = event.data;

            switch (message.type) {
                case "progress":
                    onProgress(message.progress);
                    break;
                case "fit":
                    pendingFit = message.fit;
                    attachControls();
                    break;
                case "ready":
                    onReady();
                    break;
                case "failed":
                    onFailed();
                    destroy();
                    break;
                case "unsupported":
                    onUnsupported();
                    destroy();
                    break;
            }
        }

        function handleFailure() {
            if (disposed)
                return;

            if (!receivedAny)
                onUnsupported();
            else
                onFailed();

            destroy();
        }

        void (async () => {
            try {
                const base = await dataBase();
                if (disposed)
                    return;

                const host = hostRef.current;
                const stage = stageRef.current;
                if (!host || !stage)
                    return;

                const element = document.createElement("canvas");
                element.setAttribute("aria-label", "3D model preview");
                stage.appendChild(element);
                canvas = element;

                if (typeof element.transferControlToOffscreen !== "function") {
                    onUnsupported();
                    destroy();
                    return;
                }

                const offscreen = element.transferControlToOffscreen();
                worker = new Worker(new URL("./Viewer.worker.ts", import.meta.url), {type: "module"});
                worker.onmessage = handleMessage;
                worker.onerror = handleFailure;
                worker.onmessageerror = handleFailure;
                worker.postMessage({
                    type: "init",
                    canvas: offscreen,
                    base,
                    path,
                    isBlend,
                    width: Math.max(1, host.clientWidth),
                    height: Math.max(1, host.clientHeight),
                    dpr: Math.min(window.devicePixelRatio || 1, 2),
                }, [offscreen]);

                resizeObserver = new ResizeObserver(() => {
                    if (disposed)
                        return;

                    const width = Math.max(1, host.clientWidth);
                    const height = Math.max(1, host.clientHeight);
                    worker?.postMessage({
                        type: "resize",
                        width,
                        height,
                        dpr: Math.min(window.devicePixelRatio || 1, 2),
                    });

                    if (camera) {
                        camera.aspect = width / height;
                        camera.updateProjectionMatrix();
                    }
                });
                resizeObserver.observe(host);

                const [THREE, controlsModule] = await Promise.all([
                    import("three"),
                    import("three/addons/controls/OrbitControls.js"),
                ]);
                if (disposed)
                    return;

                modules = {THREE, OrbitControls: controlsModule.OrbitControls};
                attachControls();
            } catch {
                handleFailure();
            }
        })();

        return destroy;
    }, [path, version, isBlend, hostRef, resetRef, onProgress, onReady, onFailed, onUnsupported]);

    return <div ref={stageRef} style={Fill}/>;
}
