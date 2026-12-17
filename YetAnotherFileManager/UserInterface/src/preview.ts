import {extensionOf} from "./utils/format";

/** The kinds a previewable file can belong to; the grid groups its tiles by these. */
export type PreviewKind = "image" | "video" | "model" | "document" | "audio" | "design";

/** The groups the interface draws, in the order it draws them. */
export const PreviewKindLabels: { kind: PreviewKind; label: string }[] = [
    {kind: "image", label: "images"},
    {kind: "video", label: "videos"},
    {kind: "model", label: "models"},
    {kind: "document", label: "documents"},
    {kind: "audio", label: "audio"},
    {kind: "design", label: "design_files"},
];

/**
 * The formats the app's thumbnail backend decodes into images, so a format it cannot read still
 * falls back to the file's icon.
 */
const KindExtensions: Record<PreviewKind, Set<string>> = {
    image: new Set([
        ".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp", ".avif", ".heic", ".heif",
        ".tif", ".tiff", ".svg", ".svgz", ".ico", ".cur",
        // Decoded by the backend's own image decoders.
        ".tga", ".dds", ".hdr", ".exr", ".pcx", ".dib", ".jxl", ".jpe", ".jfif", ".apng",
        ".qoi", ".pnm", ".pbm", ".pgm", ".ppm", ".pam", ".ff",
    ]),
    video: new Set([
        ".mp4", ".m4v", ".mov", ".wmv", ".avi", ".mkv", ".webm", ".mpg", ".mpeg",
        ".3gp", ".3g2", ".ts", ".m2ts", ".mts", ".flv", ".ogv", ".asf", ".vob", ".rm", ".rmvb",
        ".f4v", ".mxf", ".nut", ".dv", ".m1v", ".m2v", ".mpv", ".divx", ".xvid",
    ]),
    model: new Set([
        ".stl", ".obj", ".ply", ".gltf", ".glb", ".3mf", ".fbx", ".dae", ".3ds",
        ".off", ".amf", ".vrm", ".usdz", ".blend",
    ]),
    document: new Set([
        ".pdf", ".xps", ".oxps", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx",
        ".odt", ".ods", ".odp",
    ]),
    audio: new Set([".mp3", ".m4a", ".aac", ".flac", ".wav", ".ogg", ".oga", ".opus", ".wma"]),
    design: new Set([".psd", ".psb", ".ai", ".eps"]),
};

/** The kind of preview this file has, or null when the backend has none to show. */
export function previewKindOf(name: string): PreviewKind | null {
    const extension = extensionOf(name);

    for (const {kind} of PreviewKindLabels)
        if (KindExtensions[kind].has(extension)) return kind;

    return null;
}

/** Whether the backend can show this file's content as an icon-sized preview. */
export function canPreview(name: string): boolean {
    return previewKindOf(name) !== null;
}
