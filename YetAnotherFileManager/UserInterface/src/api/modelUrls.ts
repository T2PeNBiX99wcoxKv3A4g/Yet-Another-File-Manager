/** The data route base without a trailing slash, so joining a route never doubles the slash. */
export function modelBaseUrl(base: string): string {
    return base.replace(/\/+$/, "");
}

/** The loopback URL of one raw model file, or its converted GLB, for a given data route base. */
export function modelRequestUrl(base: string, path: string, format?: "glb"): string {
    return `${modelBaseUrl(base)}/model?path=${encodeURIComponent(path)}` +
        (format ? `&format=${format}` : "");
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
