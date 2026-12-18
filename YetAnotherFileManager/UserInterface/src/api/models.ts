import {dataBase} from "./icons";
import {modelBaseUrl, modelRequestUrl} from "./modelUrls";

export {
    isExternalModelResource,
    modelBaseUrl,
    modelRequestUrl,
    modelResourcePath,
    modelResourceRequestUrl,
    modelResourceUrl,
} from "./modelUrls";

/** What the backend's model probe reports about one file. */
export interface ModelInfo {
    format: string;
    meshes: number;
    vertices: number;
    triangles: number;
    materials: number;
    animations: number;
    width: number;
    height: number;
    depth: number;
}

/** The loopback URL of the raw model file for the app's data route base. */
export async function modelUrl(path: string, format?: "glb"): Promise<string> {
    return modelRequestUrl(await dataBase(), path, format);
}

/** The loopback URL converting a `.blend` file to binary glTF for the app's data route base. */
export async function modelGlbUrl(path: string): Promise<string> {
    return modelUrl(path, "glb");
}

function finiteCount(value: unknown): number {
    return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0;
}

/** Accepts the probe JSON when it has the expected shape, filling missing counts with zero. */
export function parseModelInfo(value: unknown): ModelInfo | null {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;

    const record = value as Record<string, unknown>;

    return {
        format: typeof record.format === "string" ? record.format : "",
        meshes: finiteCount(record.meshes),
        vertices: finiteCount(record.vertices),
        triangles: finiteCount(record.triangles),
        materials: finiteCount(record.materials),
        animations: finiteCount(record.animations),
        width: finiteCount(record.width),
        height: finiteCount(record.height),
        depth: finiteCount(record.depth),
    };
}

/** Reads the probe info of one model for a given data route base; null when unavailable. */
export async function fetchModelInfoAt(base: string, path: string): Promise<ModelInfo | null> {
    try {
        const response = await fetch(
            `${modelBaseUrl(base)}/modelinfo?path=${encodeURIComponent(path)}`,
            {cache: "no-store"});

        return response.ok ? parseModelInfo(await response.json()) : null;
    } catch {
        return null;
    }
}

/** Reads the probe info of one model; null when the server cannot answer. */
export async function fetchModelInfo(path: string): Promise<ModelInfo | null> {
    try {
        return await fetchModelInfoAt(await dataBase(), path);
    } catch {
        return null;
    }
}
