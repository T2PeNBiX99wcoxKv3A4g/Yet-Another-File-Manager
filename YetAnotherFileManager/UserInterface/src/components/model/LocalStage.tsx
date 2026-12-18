import {useEffect, useRef} from "react";
import type {Material, Mesh, Object3D, WebGLRenderer} from "three";
import {dataBase} from "../../api/icons";
import {modelRequestUrl, modelResourceRequestUrl} from "../../api/modelUrls";
import {extensionOf} from "../../utils/format";
import {disposeObject, loadModelObject, neutralMaterial} from "./loaders";
import type {StageProps} from "./WorkerStage";

const Fill = {position: "absolute", inset: 0} as const;

/**
 * The main-thread model renderer used when module workers or OffscreenCanvas cannot run (for
 * example an older WebKit build). It keeps the previous rendering path intact while the worker
 * stage handles every engine that supports it.
 */
export function LocalModelStage({
                                   hostRef,
                                   resetRef,
                                   path,
                                   version,
                                   isBlend,
                                   onProgress,
                                   onReady,
                                   onFailed,
                               }: StageProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        let disposed = false;
        let cleaned = false;
        let disposeAll = () => {};

        onProgress({stage: "download", loaded: 0, total: 0});

        const fail = () => {
            if (disposed)
                return;

            resetRef.current = null;
            onFailed();
        };

        void (async () => {
            try {
                const base = await dataBase();
                const url = modelRequestUrl(base, path, isBlend ? "glb" : undefined);
                if (disposed)
                    return;

                const host = hostRef.current;
                const canvas = canvasRef.current;
                if (!host || !canvas)
                    return;

                const THREE = await import("three");
                const {OrbitControls} = await import("three/addons/controls/OrbitControls.js");
                if (disposed)
                    return;

                let renderer: WebGLRenderer;
                try {
                    renderer = new THREE.WebGLRenderer({
                        canvas,
                        antialias: true,
                        alpha: true,
                        powerPreference: "high-performance",
                    });
                } catch {
                    fail();
                    return;
                }

                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                renderer.outputColorSpace = THREE.SRGBColorSpace;
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.05;
                renderer.setClearColor(0x000000, 0);
                renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight), false);

                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 1000);

                const hemisphere = new THREE.HemisphereLight(0xffffff, 0x354052, 1.6);
                const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
                keyLight.position.set(4, 6, 5);
                const fillLight = new THREE.DirectionalLight(0xa9c6ff, 0.9);
                fillLight.position.set(-5, -2, -4);
                scene.add(hemisphere, keyLight, fillLight);

                const controls = new OrbitControls(camera, canvas);
                controls.enableDamping = true;
                controls.dampingFactor = 0.08;
                controls.enablePan = false;
                controls.rotateSpeed = 0.85;
                controls.zoomSpeed = 0.9;
                controls.touches.ONE = THREE.TOUCH.ROTATE;
                controls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE;

                let modelRoot: Object3D | null = null;
                let resizeObserver: ResizeObserver | null = null;
                let frame = 0;
                let interacting = false;
                let fitted = false;
                const homePosition = new THREE.Vector3(0, 0, 5);

                const draw = () => {
                    frame = 0;
                    if (disposed || cleaned)
                        return;

                    const changed = controls.update();
                    renderer.render(scene, camera);

                    if (interacting || changed)
                        schedule();
                };

                const schedule = () => {
                    if (disposed || cleaned || frame !== 0)
                        return;
                    frame = requestAnimationFrame(draw);
                };

                const onStart = () => {
                    interacting = true;
                    schedule();
                };

                const onEnd = () => {
                    interacting = false;
                    schedule();
                };

                const resetView = () => {
                    camera.position.copy(homePosition);
                    controls.target.set(0, 0, 0);
                    controls.update();
                    schedule();
                };

                const fitView = (root: Object3D) => {
                    const box = new THREE.Box3().setFromObject(root);
                    if (box.isEmpty())
                        throw new Error("The model has no visible geometry");

                    const size = box.getSize(new THREE.Vector3());
                    const center = box.getCenter(new THREE.Vector3());
                    root.position.sub(center);

                    const radius = Math.max(
                        size.length() / 2,
                        Math.max(size.x, size.y, size.z) * 0.5,
                        1e-4,
                    );
                    const width = Math.max(1, host.clientWidth);
                    const height = Math.max(1, host.clientHeight);
                    const aspect = width / height;
                    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
                    const distance = (radius / Math.sin(halfFov)) * (aspect < 1 ? 1 / aspect : 1) * 1.18;

                    camera.aspect = aspect;
                    camera.near = Math.max(distance / 2000, radius * 0.0005, 0.0001);
                    camera.far = distance + radius * 12;
                    camera.updateProjectionMatrix();

                    homePosition.set(1, 0.68, 1).normalize().multiplyScalar(distance);
                    camera.position.copy(homePosition);
                    camera.lookAt(0, 0, 0);
                    controls.target.set(0, 0, 0);
                    controls.minDistance = radius * 0.05;
                    controls.maxDistance = distance * 12;
                    controls.update();
                    fitted = true;
                    schedule();
                };

                const resize = () => {
                    const width = Math.max(1, host.clientWidth);
                    const height = Math.max(1, host.clientHeight);
                    renderer.setSize(width, height, false);

                    if (!fitted)
                        return;

                    camera.aspect = width / height;
                    camera.updateProjectionMatrix();
                    schedule();
                };

                const onContextLost = (event: Event) => {
                    event.preventDefault();
                    fail();
                    disposeAll();
                };

                disposeAll = () => {
                    if (cleaned)
                        return;
                    cleaned = true;

                    if (frame !== 0)
                        cancelAnimationFrame(frame);
                    frame = 0;
                    resizeObserver?.disconnect();
                    resizeObserver = null;
                    canvas.removeEventListener("webglcontextlost", onContextLost);
                    controls.removeEventListener("change", schedule);
                    controls.removeEventListener("start", onStart);
                    controls.removeEventListener("end", onEnd);
                    controls.dispose();

                    if (modelRoot) {
                        scene.remove(modelRoot);
                        disposeObject(modelRoot);
                        modelRoot = null;
                    }

                    renderer.dispose();
                };

                resizeObserver = new ResizeObserver(resize);
                resizeObserver.observe(host);
                canvas.addEventListener("webglcontextlost", onContextLost);
                controls.addEventListener("change", schedule);
                controls.addEventListener("start", onStart);
                controls.addEventListener("end", onEnd);
                resetRef.current = resetView;

                const manager = new THREE.LoadingManager();
                manager.setURLModifier((requested) => modelResourceRequestUrl(base, path, requested));

                const root = await loadModelObject(
                    THREE,
                    extensionOf(path),
                    manager,
                    base,
                    path,
                    url,
                    {
                        onProgress: (event) => onProgress({
                            stage: "download",
                            loaded: Number(event.loaded) || 0,
                            total: Number(event.total) || 0,
                        }),
                        onParseStart: () => onProgress({stage: "parse", loaded: 0, total: 0}),
                    },
                );
                if (disposed) {
                    disposeObject(root);
                    return;
                }

                const fallback = neutralMaterial(THREE);
                let fallbackUsed = false;
                root.traverse((object) => {
                    if (!(object as {isMesh?: boolean}).isMesh)
                        return;

                    const mesh = object as Mesh;
                    if (mesh.material) {
                        if (!Array.isArray(mesh.material) || mesh.material.length > 0)
                            return;
                    }

                    mesh.material = fallback as Material;
                    fallbackUsed = true;
                });

                if (!fallbackUsed)
                    fallback.dispose();

                scene.add(root);
                modelRoot = root;
                fitView(root);
                if (disposed)
                    return;

                onReady();
                schedule();
            } catch {
                disposeAll();
                fail();
            }
        })();

        return () => {
            disposed = true;
            resetRef.current = null;
            disposeAll();
        };
    }, [path, version, isBlend, hostRef, resetRef, onProgress, onReady, onFailed]);

    return (
        <div style={Fill}>
            <canvas aria-label="3D model preview" ref={canvasRef}/>
        </div>
    );
}
