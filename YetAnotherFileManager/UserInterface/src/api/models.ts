import {dataBase} from "./icons";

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

/** The data route base without a trailing slash, so joining a route never doubles the slash. */
export function modelBaseUrl(base: string): string {
    return base.replace(/\/+$/, "");
}

/** The loopback URL of one raw model file, or its converted GLB, for a given data route base. */
export function modelRequestUrl(base: string, path: string, format?: "glb"): string {
    return `${modelBaseUrl(base)}/model?path=${encodeURIComponent(path)}` +
        (format ? `&format=${format}` : "");
}

/** The loopback URL of the raw model file for the app's data route base. */
export async function modelUrl(path: string, format?: "glb"): Promise<string> {
    return modelRequestUrl(await dataBase(), path, format);
}

/** The loopback URL converting a `.blend` file to binary glTF for the app's data route base. */
export async function modelGlbUrl(path: string): Promise<string> {
    return modelUrl(path, "glb");
}

/** A resource path relative to the model, with URL escapes decoded and separators normalized. */
export function modelResourcePath(relative: string): string {
    let value = relative;

    try {
        value = decodeURIComponent(relative);
    } catch {
        // Malformed escapes stay as written; the server can still report the missing resource.
    }

    const parts: string[] = [];

    for (const part of value.replace(/\\/g, "/").split("/")) {
        if (!part || part === ".") continue;
        if (part === "..") {
            parts.pop();
            continue;
        }
        parts.push(part);
    }

    return parts.join("/");
}

/** The loopback URL of a resource (texture, buffer, material) beside a model file. */
export function modelResourceUrl(base: string, modelPath: string, relative: string): string {
    return `${modelBaseUrl(base)}/model?path=${encodeURIComponent(modelPath)}&resource=${encodeURIComponent(modelResourcePath(relative))}`;
}

/** True for URLs a loader should fetch directly instead of asking the model route for them. */
export function isExternalModelResource(url: string): boolean {
    return /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(url);
}

/**
 * Rewrites a loader's resource request back to the model route. Loaders resolve relative paths
 * against the main model URL, which lives under the data route base; those resolved URLs are
 * mapped back to `resource=` requests, while data/blob/external URLs and the model route itself
 * are left alone.
 */
export function modelResourceRequestUrl(base: string, modelPath: string, requested: string): string {
    if (!requested || /^(?:data|blob):/i.test(requested)) return requested;

    const normalized = modelBaseUrl(base);
    const prefix = normalized ? `${normalized}/` : "";

    const fromRelative = (value: string): string | null => {
        if (value === "model" || value.startsWith("model?") || value.startsWith("model/")) return null;

        const rest = value.split(/[?#]/, 1)[0];
        if (!rest) return null;

        const resource = modelResourcePath(rest);
        return resource ? modelResourceUrl(base, modelPath, resource) : null;
    };

    if (/^[a-z][a-z0-9+.-]*:/i.test(requested) || requested.startsWith("//")) {
        if (prefix && requested.startsWith(prefix)) {
            const mapped = fromRelative(requested.slice(prefix.length));
            if (mapped) return mapped;
        }
        return requested;
    }

    if (requested.startsWith("/")) {
        if (prefix && requested.startsWith(prefix)) {
            const mapped = fromRelative(requested.slice(prefix.length));
            if (mapped) return mapped;
        }
        if (!normalized && !requested.startsWith("/model?") && !requested.startsWith("/data/"))
            return fromRelative(requested.slice(1)) ?? requested;
        return requested;
    }

    return modelResourceUrl(base, modelPath, requested);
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
