import {useEffect, useRef, useState} from "react";
import styled from "styled-components";
import type {LoadingManager, Material, Mesh, Object3D, Texture, WebGLRenderer} from "three";
import {dataBase} from "../api/icons";
import {
    fetchModelInfo,
    modelResourceRequestUrl,
    modelResourceUrl,
    modelUrl,
    type ModelInfo,
} from "../api/models";
import {baseName, extensionOf} from "../utils/format";
import {ModelIcon} from "./Icons";

type ThreeModule = typeof import("three");

export interface ModelViewerProps {
    path: string;
    /** High-resolution static thumbnail shown while the model loads or when WebGL fails. */
    poster: string | null;
    /** File modification time; a change reloads the model and its probe info. */
    version?: number;
    className?: string;
}

/** Frees every geometry, material and texture under one loaded model. */
function disposeObject(root: Object3D) {
    const materials = new Set<Material>();

    root.traverse((object) => {
        const mesh = object as Mesh;
        if (mesh.geometry) mesh.geometry.dispose();

        const material = mesh.material;
        if (Array.isArray(material)) material.forEach((entry) => materials.add(entry));
        else if (material) materials.add(material);
    });

    for (const material of materials) {
        for (const value of Object.values(material)) {
            const texture = value as Texture | null;
            if (texture && typeof texture === "object" && (texture as {isTexture?: boolean}).isTexture)
                texture.dispose();
        }
        material.dispose();
    }
}

function neutralMaterial(THREE: ThreeModule, vertexColors = false): Material {
    return new THREE.MeshStandardMaterial({
        color: vertexColors ? 0xffffff : 0xaab8c8,
        metalness: 0.22,
        roughness: 0.58,
        vertexColors,
        side: THREE.DoubleSide,
    });
}

/** Loads one model with the loader matching its extension; every loader is imported on demand. */
async function loadModelObject(THREE: ThreeModule, extension: string, manager: LoadingManager,
                               base: string, path: string, url: string): Promise<Object3D> {
    switch (extension) {
        case ".glb":
        case ".gltf":
        case ".vrm": {
            const {GLTFLoader} = await import("three/addons/loaders/GLTFLoader.js");
            const gltf = await new GLTFLoader(manager).loadAsync(url);
            return gltf.scene;
        }
        case ".obj": {
            const {OBJLoader} = await import("three/addons/loaders/OBJLoader.js");
            const loader = new OBJLoader(manager);
            const mtlName = `${baseName(path).replace(/\.[^.]+$/, "")}.mtl`;

            try {
                const {MTLLoader} = await import("three/addons/loaders/MTLLoader.js");
                const materials = await new MTLLoader(manager).loadAsync(modelResourceUrl(base, path, mtlName));
                materials.preload();
                loader.setMaterials(materials);
            } catch {
                // No material library beside the OBJ: keep OBJLoader's default material.
            }

            return await loader.loadAsync(url);
        }
        case ".stl": {
            const {STLLoader} = await import("three/addons/loaders/STLLoader.js");
            const geometry = await new STLLoader(manager).loadAsync(url);
            if (!geometry.attributes.normal) geometry.computeVertexNormals();
            return new THREE.Mesh(geometry, neutralMaterial(THREE));
        }
        case ".ply": {
            const {PLYLoader} = await import("three/addons/loaders/PLYLoader.js");
            const geometry = await new PLYLoader(manager).loadAsync(url);
            if (!geometry.attributes.normal) geometry.computeVertexNormals();
            return new THREE.Mesh(geometry, neutralMaterial(THREE, Boolean(geometry.attributes.color)));
        }
        case ".fbx": {
            const {FBXLoader} = await import("three/addons/loaders/FBXLoader.js");
            return await new FBXLoader(manager).loadAsync(url);
        }
        case ".dae": {
            const {ColladaLoader} = await import("three/addons/loaders/ColladaLoader.js");
            const collada = await new ColladaLoader(manager).loadAsync(url);
            if (!collada?.scene) throw new Error("The COLLADA file has no scene");
            return collada.scene;
        }
        case ".3ds": {
            const {TDSLoader} = await import("three/addons/loaders/TDSLoader.js");
            return await new TDSLoader(manager).loadAsync(url);
        }
        case ".3mf": {
            const {ThreeMFLoader} = await import("three/addons/loaders/3MFLoader.js");
            return await new ThreeMFLoader(manager).loadAsync(url);
        }
        case ".amf": {
            const {AMFLoader} = await import("three/addons/loaders/AMFLoader.js");
            return await new AMFLoader(manager).loadAsync(url);
        }
        case ".usdz": {
            const {USDLoader} = await import("three/addons/loaders/USDLoader.js");
            return await new USDLoader(manager).loadAsync(url);
        }
        default:
            throw new Error(`No 3D loader for ${extension || "this format"}`);
    }
}

function compactCount(value: number): string {
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1)}M`;
    if (value >= 1_000) return `${(value / 1_000).toFixed(value >= 10_000 ? 0 : 1)}k`;
    return String(Math.round(value));
}

function compactDimension(value: number): string {
    const rounded = value >= 100 ? value.toFixed(0) : value >= 1 ? value.toFixed(3) : value.toPrecision(2);
    return rounded.replace(/\.?0+(?=$|e)/, "");
}

/** The short metadata tokens drawn over the viewer, most useful first. */
function infoFacts(info: ModelInfo): string[] {
    const facts: string[] = [];
    if (info.format) facts.push(info.format.toUpperCase());
    if (info.triangles > 0) facts.push(`${compactCount(info.triangles)} tris`);
    else if (info.vertices > 0) facts.push(`${compactCount(info.vertices)} verts`);
    if (info.meshes === 1) facts.push("1 mesh");
    else if (info.meshes > 1) facts.push(`${info.meshes} meshes`);
    if (info.materials > 0) facts.push(`${info.materials} mat${info.materials === 1 ? "" : "s"}`);
    if (info.width > 0 || info.height > 0 || info.depth > 0) {
        facts.push(`${compactDimension(info.width)} × ${compactDimension(info.height)} × ${compactDimension(info.depth)}`);
    }
    return facts;
}

/**
 * Interactive Three.js preview of a model file. Three.js and the format loaders are imported only
 * when a model is selected, so opening the app pays nothing for them. The poster stays visible
 * until the model is on screen and becomes the fallback when loading or WebGL fails.
 */
export function ModelViewer({path, poster, version = 0, className}: ModelViewerProps) {
    const staticOnly = extensionOf(path) === ".blend";
    const hostRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const resetRef = useRef<(() => void) | null>(null);
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);
    const [info, setInfo] = useState<ModelInfo | null>(null);

    useEffect(() => {
        let alive = true;
        setInfo(null);

        void fetchModelInfo(path).then((value) => {
            if (alive) setInfo(value);
        });

        return () => {
            alive = false;
        };
    }, [path, version]);

    useEffect(() => {
        let disposed = false;
        let cleaned = false;
        let disposeAll = () => {};

        setReady(false);
        setFailed(false);
        resetRef.current = null;
        if (staticOnly) return () => { disposed = true; };

        const fail = () => {
            if (disposed) return;
            resetRef.current = null;
            setReady(false);
            setFailed(true);
        };

        void (async () => {
            try {
                const base = await dataBase();
                const url = await modelUrl(path);
                if (disposed) return;

                const host = hostRef.current;
                const canvas = canvasRef.current;
                if (!host || !canvas) return;

                const THREE = await import("three");
                const {OrbitControls} = await import("three/addons/controls/OrbitControls.js");
                if (disposed) return;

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
                    if (disposed || cleaned) return;

                    const changed = controls.update();
                    renderer.render(scene, camera);

                    if (interacting || changed) schedule();
                };

                const schedule = () => {
                    if (disposed || cleaned || frame !== 0) return;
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
                    if (box.isEmpty()) throw new Error("The model has no visible geometry");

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

                    if (!fitted) return;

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
                    if (cleaned) return;
                    cleaned = true;

                    if (frame !== 0) cancelAnimationFrame(frame);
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

                const root = await loadModelObject(THREE, extensionOf(path), manager, base, path, url);
                if (disposed) {
                    disposeObject(root);
                    return;
                }

                const fallback = neutralMaterial(THREE);
                let fallbackUsed = false;
                root.traverse((object) => {
                    if (!(object as {isMesh?: boolean}).isMesh) return;

                    const mesh = object as Mesh;
                    if (mesh.material) {
                        if (!Array.isArray(mesh.material) || mesh.material.length > 0) return;
                    }

                    mesh.material = fallback;
                    fallbackUsed = true;
                });

                if (!fallbackUsed) fallback.dispose();

                scene.add(root);
                modelRoot = root;
                fitView(root);
                if (disposed) return;

                setReady(true);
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
    }, [path, version]);

    const facts = (ready || staticOnly) && info ? infoFacts(info) : [];

    return (
        <Root $static={staticOnly} className={className}
              onDoubleClick={() => resetRef.current?.()} ref={hostRef}>
            {!staticOnly && <canvas aria-label="3D model preview" ref={canvasRef}/>}
            {!ready && (
                poster
                    ? <Poster alt="" decoding="async" draggable={false} src={poster}/>
                    : (
                        <Placeholder $failed={failed}>
                            <ModelIcon size={56}/>
                        </Placeholder>
                    )
            )}
            {facts.length > 0 && (
                <Meta>
                    {facts.map((fact) => <span key={fact}>{fact}</span>)}
                </Meta>
            )}
        </Root>
    );
}

const Root = styled.div<{ $static?: boolean }>`
    position: absolute;
    inset: 0;
    overflow: hidden;
    cursor: ${({$static}) => $static ? "default" : "grab"};
    touch-action: none;
    background:
        radial-gradient(circle at 50% 42%, rgba(var(--accent-rgb), 0.14), transparent 62%),
        linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.4));

    &:active {
        cursor: ${({$static}) => $static ? "default" : "grabbing"};
    }

    canvas {
        display: block;
        width: 100%;
        height: 100%;
        outline: none;
        touch-action: none;
    }
`;

const Poster = styled.img`
    position: absolute;
    inset: 0;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    padding: 6px;
    object-fit: contain;
    pointer-events: none;
    user-select: none;
    -webkit-user-drag: none;
`;

const Placeholder = styled.div<{ $failed: boolean }>`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed}) => $failed ? 0.55 : 0.45};
    pointer-events: none;
`;

const Meta = styled.div`
    position: absolute;
    left: 8px;
    bottom: 8px;
    display: flex;
    flex-wrap: wrap;
    gap: 2px 8px;
    max-width: calc(100% - 16px);
    padding: 3px 7px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    background: rgba(var(--bg-rgb), 0.72);
    color: var(--text-secondary);
    font-family: var(--font-details), var(--font-cjk);
    font-size: 10px;
    line-height: 1.45;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
    user-select: none;
    backdrop-filter: blur(8px);
`;
