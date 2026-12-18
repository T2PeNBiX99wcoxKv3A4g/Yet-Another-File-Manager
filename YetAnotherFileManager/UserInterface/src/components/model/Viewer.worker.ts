/**
 * Loads, parses and renders a 3D model away from the window's UI thread. Three.js still does the
 * parsing and WebGL drawing; the canvas was transferred as an OffscreenCanvas so a large FBX no
 * longer holds up clicks, scrolling or the preview's own progress bar.
 */

import * as THREE from "three";
import {
    ImageBitmapLoader,
    ImageLoader,
    Texture,
    TextureLoader,
    type Material,
    type Mesh,
    type Object3D,
    type PerspectiveCamera,
    type Scene,
    type WebGLRenderer,
} from "three";
import {modelRequestUrl, modelResourceRequestUrl} from "../../api/modelUrls";
import {extensionOf} from "../../utils/format";
import {disposeObject, loadModelObject, neutralMaterial} from "./loaders";
import type {
    ModelFit,
    ModelLoadProgress,
    ModelViewerWorkerReply,
    ModelViewerWorkerRequest,
} from "./protocol";

interface ModelWorkerScope {
    addEventListener(type: "message", listener: (event: MessageEvent<ModelViewerWorkerRequest>) => void): void;
    postMessage(message: ModelViewerWorkerReply): void;
}

const scope = self as unknown as ModelWorkerScope;

/**
 * Workers have no `document`, so Three's ImageLoader (and therefore TextureLoader) cannot create an
 * `<img>`. Decode the bytes into an ImageBitmap instead; it is accepted by WebGLRenderer everywhere
 * an image is, and the work happens off the main thread too.
 */
function bitmapLoader(source: TextureLoader | ImageLoader): ImageBitmapLoader {
    const loader = new ImageBitmapLoader(source.manager);
    loader.setOptions({imageOrientation: "flipY", premultiplyAlpha: "none"});
    loader.setPriority(source.priority);
    loader.setCache(source.cache);
    loader.setCrossOrigin(source.crossOrigin);
    loader.setPath(source.path);
    loader.setRequestHeader(source.requestHeader);
    loader.setWithCredentials(source.withCredentials);
    return loader;
}

const textureLoaderPrototype = TextureLoader.prototype as unknown as {
    load(this: TextureLoader, url: string, onLoad?: (texture: Texture) => void,
          onProgress?: (event: ProgressEvent) => void,
          onError?: (error: unknown) => void): Texture;
};

textureLoaderPrototype.load = function (url, onLoad, onProgress, onError) {
    const texture = new THREE.Texture();
    const loader = bitmapLoader(this);

    loader.load(url, (image) => {
        texture.image = image;
        texture.needsUpdate = true;
        onLoad?.(texture);
    }, onProgress, onError);

    return texture;
};

const imageLoaderPrototype = ImageLoader.prototype as unknown as {
    load(this: ImageLoader, url: string, onLoad?: (image: ImageBitmap) => void,
          onProgress?: (event: ProgressEvent) => void,
          onError?: (error: unknown) => void): void;
};

imageLoaderPrototype.load = function (url, onLoad, onProgress, onError) {
    bitmapLoader(this).load(url, (image) => onLoad?.(image), onProgress, onError);
};

let renderer: WebGLRenderer | null = null;
let scene: Scene | null = null;
let camera: PerspectiveCamera | null = null;
let modelRoot: Object3D | null = null;
let viewWidth = 1;
let viewHeight = 1;
let viewDpr = 1;
let fitted = false;
let frame: ReturnType<typeof setTimeout> | null = null;
let loading = false;
let lastProgressPost = 0;
let lastLoaded = -1;

function postProgress(progress: ModelLoadProgress) {
    scope.postMessage({type: "progress", progress});
}

function reportDownload(event: ProgressEvent) {
    const loaded = Number(event.loaded) || 0;
    const total = Number(event.total) || 0;
    const now = Date.now();

    if (loaded !== total && (loaded === lastLoaded || now - lastProgressPost < 50))
        return;

    lastLoaded = loaded;
    lastProgressPost = now;
    postProgress({stage: "download", loaded, total});
}

function reportParse() {
    postProgress({stage: "parse", loaded: 0, total: 0});
}

function renderNow() {
    if (!fitted || !renderer || !scene || !camera || !modelRoot)
        return;

    renderer.render(scene, camera);
}

function scheduleRender() {
    if (frame !== null || !renderer || !scene || !camera || !modelRoot)
        return;

    frame = setTimeout(() => {
        frame = null;
        renderNow();
    }, 0);
}

function fitView(root: Object3D): ModelFit {
    if (!camera)
        throw new Error("The model viewer has no camera");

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
    const width = Math.max(1, viewWidth);
    const height = Math.max(1, viewHeight);
    const aspect = width / height;
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const distance = (radius / Math.sin(halfFov)) * (aspect < 1 ? 1 / aspect : 1) * 1.18;

    camera.aspect = aspect;
    camera.near = Math.max(distance / 2000, radius * 0.0005, 0.0001);
    camera.far = distance + radius * 12;
    camera.updateProjectionMatrix();

    const home = new THREE.Vector3(1, 0.68, 1).normalize().multiplyScalar(distance);
    camera.position.copy(home);
    camera.lookAt(0, 0, 0);
    fitted = true;

    return {
        position: [home.x, home.y, home.z],
        target: [0, 0, 0],
        near: camera.near,
        far: camera.far,
        fov: camera.fov,
        aspect,
        minDistance: radius * 0.05,
        maxDistance: distance * 12,
    };
}

function resize(width: number, height: number, dpr: number) {
    viewWidth = Math.max(1, width);
    viewHeight = Math.max(1, height);
    viewDpr = Math.max(1, dpr || 1);

    if (!renderer)
        return;

    renderer.setPixelRatio(Math.min(viewDpr, 2));
    renderer.setSize(viewWidth, viewHeight, false);

    if (camera) {
        camera.aspect = viewWidth / viewHeight;
        camera.updateProjectionMatrix();
    }

    scheduleRender();
}

function applyCamera(position: [number, number, number], quaternion: [number, number, number, number]) {
    if (!camera || !fitted)
        return;

    camera.position.set(position[0], position[1], position[2]);
    camera.quaternion.set(quaternion[0], quaternion[1], quaternion[2], quaternion[3]);
    scheduleRender();
}

function missingWorkerApi(error: unknown): boolean {
    return typeof error === "object" && error !== null
        && "name" in error && (error as {name?: unknown}).name === "ReferenceError";
}

function disposeRenderer() {
    renderer?.dispose();
    renderer = null;
    scene = null;
    camera = null;
    modelRoot = null;
    fitted = false;
}

async function initialize(message: Extract<ModelViewerWorkerRequest, {type: "init"}>) {
    if (loading)
        return;

    loading = true;
    viewWidth = Math.max(1, message.width);
    viewHeight = Math.max(1, message.height);
    viewDpr = Math.max(1, message.dpr || 1);

    let webgl: WebGLRenderer;
    try {
        webgl = new THREE.WebGLRenderer({
            canvas: message.canvas,
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
        });
    } catch {
        scope.postMessage({type: "unsupported"});
        return;
    }

    renderer = webgl;

    try {
        renderer.setPixelRatio(Math.min(viewDpr, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.setClearColor(0x000000, 0);
        renderer.setSize(viewWidth, viewHeight, false);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(38, viewWidth / viewHeight, 0.01, 1000);

        const hemisphere = new THREE.HemisphereLight(0xffffff, 0x354052, 1.6);
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
        keyLight.position.set(4, 6, 5);
        const fillLight = new THREE.DirectionalLight(0xa9c6ff, 0.9);
        fillLight.position.set(-5, -2, -4);
        scene.add(hemisphere, keyLight, fillLight);

        message.canvas.addEventListener("webglcontextlost", (event: Event) => {
            event.preventDefault();
            scope.postMessage({type: "failed"});
        });

        const manager = new THREE.LoadingManager();
        manager.setURLModifier((requested) => modelResourceRequestUrl(message.base, message.path, requested));

        const url = modelRequestUrl(message.base, message.path, message.isBlend ? "glb" : undefined);
        postProgress({stage: "download", loaded: 0, total: 0});

        const root = await loadModelObject(
            THREE,
            extensionOf(message.path),
            manager,
            message.base,
            message.path,
            url,
            {onProgress: reportDownload, onParseStart: reportParse},
        );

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

        const fit = fitView(root);
        renderNow();

        scope.postMessage({type: "fit", fit});
        scope.postMessage({type: "ready"});
    } catch (error) {
        if (modelRoot) {
            scene?.remove(modelRoot);
            disposeObject(modelRoot);
        }

        disposeRenderer();

        // XML formats such as COLLADA, 3MF and AMF use DOMParser, which only the page thread has.
        // Report that the worker cannot run this loader so the main-thread stage can take over.
        scope.postMessage({type: missingWorkerApi(error) ? "unsupported" : "failed"});
    } finally {
        loading = false;
    }
}

scope.addEventListener("message", (event) => {
    const message = event.data;

    switch (message.type) {
        case "init":
            void initialize(message);
            break;
        case "resize":
            resize(message.width, message.height, message.dpr);
            break;
        case "camera":
            applyCamera(message.position, message.quaternion);
            break;
    }
});
