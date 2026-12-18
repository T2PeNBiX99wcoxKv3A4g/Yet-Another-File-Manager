import type {LoadingManager, Material, Mesh, Object3D, Texture} from "three";
import {modelResourceUrl} from "../../api/modelUrls";
import {baseName} from "../../utils/format";

export type ThreeModule = typeof import("three");

export interface ModelLoadCallbacks {
    /** Bytes arriving from the host data route, with `event.total` zero when its length is unknown. */
    onProgress?: (event: ProgressEvent) => void;
    /** The whole file is on hand and the loader is about to start parsing it. */
    onParseStart?: () => void;
}

/** Frees every geometry, material and texture under one loaded model. */
export function disposeObject(root: Object3D) {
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

export function neutralMaterial(THREE: ThreeModule, vertexColors = false): Material {
    return new THREE.MeshStandardMaterial({
        color: vertexColors ? 0xffffff : 0xaab8c8,
        metalness: 0.22,
        roughness: 0.58,
        vertexColors,
        side: THREE.DoubleSide,
    });
}

/** Reports the moment a loader starts parsing instead of fetching, so the UI can leave its download bar. */
function trackParse<T extends object>(loader: T, onParseStart?: () => void): T {
    if (!onParseStart) return loader;

    const target = loader as unknown as {parse: (...args: unknown[]) => unknown};
    const original = target.parse;

    target.parse = function (this: unknown, ...args: unknown[]) {
        onParseStart();
        return original.apply(this, args);
    };

    return loader;
}

/** Loads one model with the loader matching its extension; every loader is imported on demand. */
export async function loadModelObject(THREE: ThreeModule, extension: string, manager: LoadingManager,
                                     base: string, path: string, url: string,
                                     callbacks: ModelLoadCallbacks = {}): Promise<Object3D> {
    const {onProgress, onParseStart} = callbacks;

    switch (extension) {
        case ".glb":
        case ".gltf":
        case ".vrm":
        case ".blend": {
            const {GLTFLoader} = await import("three/addons/loaders/GLTFLoader.js");
            const loader = trackParse(new GLTFLoader(manager), onParseStart);
            const gltf = await loader.loadAsync(url, onProgress);
            return gltf.scene;
        }
        case ".obj": {
            const {OBJLoader} = await import("three/addons/loaders/OBJLoader.js");
            const loader = trackParse(new OBJLoader(manager), onParseStart);
            const mtlName = `${baseName(path).replace(/\.[^.]+$/, "")}.mtl`;

            try {
                const {MTLLoader} = await import("three/addons/loaders/MTLLoader.js");
                const materials = await new MTLLoader(manager).loadAsync(modelResourceUrl(base, path, mtlName));
                materials.preload();
                loader.setMaterials(materials);
            } catch {
                // No material library beside the OBJ: keep OBJLoader's default material.
            }

            return await loader.loadAsync(url, onProgress);
        }
        case ".stl": {
            const {STLLoader} = await import("three/addons/loaders/STLLoader.js");
            const loader = trackParse(new STLLoader(manager), onParseStart);
            const geometry = await loader.loadAsync(url, onProgress);
            if (!geometry.attributes.normal) geometry.computeVertexNormals();
            return new THREE.Mesh(geometry, neutralMaterial(THREE));
        }
        case ".ply": {
            const {PLYLoader} = await import("three/addons/loaders/PLYLoader.js");
            const loader = trackParse(new PLYLoader(manager), onParseStart);
            const geometry = await loader.loadAsync(url, onProgress);
            if (!geometry.attributes.normal) geometry.computeVertexNormals();
            return new THREE.Mesh(geometry, neutralMaterial(THREE, Boolean(geometry.attributes.color)));
        }
        case ".fbx": {
            const {FBXLoader} = await import("three/addons/loaders/FBXLoader.js");
            const loader = trackParse(new FBXLoader(manager), onParseStart);
            return await loader.loadAsync(url, onProgress);
        }
        case ".dae": {
            const {ColladaLoader} = await import("three/addons/loaders/ColladaLoader.js");
            const loader = trackParse(new ColladaLoader(manager), onParseStart);
            const collada = await loader.loadAsync(url, onProgress);
            if (!collada?.scene) throw new Error("The COLLADA file has no scene");
            return collada.scene;
        }
        case ".3ds": {
            const {TDSLoader} = await import("three/addons/loaders/TDSLoader.js");
            const loader = trackParse(new TDSLoader(manager), onParseStart);
            return await loader.loadAsync(url, onProgress);
        }
        case ".3mf": {
            const {ThreeMFLoader} = await import("three/addons/loaders/3MFLoader.js");
            const loader = trackParse(new ThreeMFLoader(manager), onParseStart);
            return await loader.loadAsync(url, onProgress);
        }
        case ".amf": {
            const {AMFLoader} = await import("three/addons/loaders/AMFLoader.js");
            const loader = trackParse(new AMFLoader(manager), onParseStart);
            return await loader.loadAsync(url, onProgress);
        }
        case ".usdz": {
            const {USDLoader} = await import("three/addons/loaders/USDLoader.js");
            const loader = trackParse(new USDLoader(manager), onParseStart);
            return await loader.loadAsync(url, onProgress);
        }
        default:
            throw new Error(`No 3D loader for ${extension || "this format"}`);
    }
}
