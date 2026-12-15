// Writes the disposable demo folder tree the README screenshots are captured from.
// Usage: node scripts/prepare-screenshot-fixture.mjs --root M:\yafm-demo
//
// Everything is generated locally with Node's standard library: text files, valid ZIP archives
// and small PNG pictures drawn pixel by pixel. No user folder is read and no package is installed.
// A new root receives the .yafm-screenshot marker; an existing root is only written when that
// marker is valid for the exact same root. Dangerous roots (drive roots, user profile, temp, the
// repository or anything containing it) are refused.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";

const MARKER_TOOL = "yafm-screenshot-workspace";
const MARKER_VERSION = 1;

const args = parseArgs(process.argv.slice(2));
const root = args.root;

if (!root) {
    console.error("Usage: node prepare-screenshot-fixture.mjs --root <directory>");
    process.exit(2);
}

const fullRoot = normalizePath(root);

try {
    assertSafeWorkspaceRoot(fullRoot);
} catch (error) {
    console.error(error.message);
    process.exit(2);
}

const markerPath = path.join(fullRoot, ".yafm-screenshot");
let rootExists = false;
try {
    const info = fs.lstatSync(fullRoot);
    rootExists = true;
    if (!info.isDirectory())
        throw new Error(`Refusing to use '${fullRoot}': it exists and is not a directory.`);
} catch (error) {
    if (error?.code !== "ENOENT") {
        console.error(error?.message ?? error);
        process.exit(1);
    }
}

if (rootExists) {
    if (!hasValidMarker(fullRoot, markerPath)) {
        console.error(`Refusing to write into '${fullRoot}': it exists without a valid exact .yafm-screenshot marker from this script. Pass a new -Root, or remove it yourself.`);
        process.exit(1);
    }
} else {
    fs.mkdirSync(fullRoot, {recursive: true});
    writeMarker(fullRoot, markerPath);
}

const fixedTime = new Date(2026, 10, 4, 19, 2, 0);

const projects = path.join(fullRoot, "Projects");
const photos = path.join(fullRoot, "Photos");
const documents = path.join(fullRoot, "Documents");
const archive = path.join(fullRoot, "Archive");

writeTree(projects, {
    "README.md": `# Northstar Studio\n\nA small desktop workspace for planning visual projects.\n\n## Scripts\n\n- \`build.ps1\` packages the current iteration\n- \`preview.png\` is the latest palette study\n`,
    "build.ps1": `param([switch]$Clean)\n\n$ErrorActionPreference = 'Stop'\n$output = Join-Path $PSScriptRoot 'dist'\n\nif ($Clean -and (Test-Path $output)) {\n    Remove-Item $output -Recurse -Force\n}\n\nWrite-Host 'Packing Northstar Studio...'\nNew-Item -ItemType Directory -Path $output -Force | Out-Null\nCopy-Item (Join-Path $PSScriptRoot 'preview.png') $output\nWrite-Host "Ready: $output"\n`,
    "notes.txt": `Northstar Studio - working notes\n\n- Keep the palette warm around the horizon\n- Export previews at 2x for the review deck\n- Archive the old mockups at the end of each sprint\n`,
    "package.json": `{\n  "name": "northstar-studio",\n  "version": "1.4.0",\n  "private": true,\n  "description": "Palette studies and visual planning workspace",\n  "scripts": {\n    "preview": "vite preview",\n    "build": "vite build"\n  }\n}\n`,
    "docs/architecture.md": `# Architecture\n\n- \`app/\` holds the editor shell\n- \`Photos/\` keeps exported reference images\n- \`Documents/\` keeps briefs and schedules\n`,
    "app/package.json": `{\n  "name": "northstar-app",\n  "version": "1.4.0",\n  "private": true\n}\n`,
    "app/src/main.ts": `type Palette = { name: string; accent: string; surface: string };\n\nconst palettes: Palette[] = [\n  { name: "Dawn", accent: "#8b5cf6", surface: "#12101f" },\n  { name: "Harbor", accent: "#38bdf8", surface: "#0b1620" },\n];\n\nexport function paletteFor(index: number): Palette {\n  return palettes[index % palettes.length];\n}\n`,
    "app/README.md": `# Editor shell\n\nRun the playground with \`npm run preview\` after installing the workspace dependencies.\n`,
});

writeTree(documents, {
    "roadmap.md": `# Product roadmap\n\n## Q4\n\n- Shared palettes across projects\n- Faster image previews\n- Tidy archive extraction flow\n\n## Next\n\n- Review notes beside images\n- Keyboard-first navigation\n`,
    "meeting-notes.txt": `Design review - 4 November\n\nPresent: Design, Engineering, Support\n\nDecisions\n- Ship the new overview banner with the default blue palette\n- Keep the details pane open on first launch\n- Use the same preview strip in files and gallery views\n\nFollow-ups\n- Final polish on the settings sections\n- Capture fresh README screenshots\n`,
    "brief.md": `# Project brief\n\nNorthstar Studio brings references, briefs and exported artwork into one place.\nThe first screen should feel calm: a clear folder list, a preview for the selected item\nand quick access to the folders the team opens every day.\n`,
    "budget.csv": `category,planned,actual\nDesign,4200,3980\nPhotography,1800,1750\nPrinting,950,910\nSoftware,600,600\n`,
});

writeTree(archive, {
    "archive-notes.txt": `Archive kept for the November handoff.\n\nContents are read-only snapshots; new work lives in Projects.\n`,
});

writeFile(path.join(projects, "preview.png"), encodePng(800, 500, bokehArtwork(800, 500)));
writeFile(path.join(photos, "dawn-ridge.png"), encodePng(800, 500, landscapeArtwork(800, 500, {
    skyTop: [24, 22, 72],
    skyBottom: [246, 148, 118],
    sun: {color: [255, 226, 166], x: 0.70, y: 0.40, radius: 0.065},
    horizon: 0.63,
    ridges: [
        {base: 0.47, amp: 0.075, freq: 2.3, phase: 0.6, amp2: 0.028, freq2: 5.1, phase2: 1.2, color: [88, 70, 142], color2: [112, 84, 160]},
        {base: 0.55, amp: 0.055, freq: 3.1, phase: 2.0, amp2: 0.020, freq2: 7.3, phase2: 0.4, color: [54, 45, 100], color2: [72, 57, 124]},
        {base: 0.59, amp: 0.030, freq: 4.4, phase: 4.1, amp2: 0.014, freq2: 9.2, phase2: 1.7, color: [30, 25, 65], color2: [42, 33, 82]},
    ],
    waterTop: [98, 74, 144],
    waterBottom: [30, 24, 72],
})));
writeFile(path.join(photos, "harbor-lights.png"), encodePng(800, 500, landscapeArtwork(800, 500, {
    skyTop: [7, 16, 44],
    skyBottom: [28, 112, 146],
    sun: {color: [255, 196, 110], x: 0.32, y: 0.36, radius: 0.052},
    horizon: 0.60,
    ridges: [
        {base: 0.50, amp: 0.060, freq: 2.8, phase: 1.4, amp2: 0.022, freq2: 6.2, phase2: 0.3, color: [22, 60, 92], color2: [30, 82, 114]},
        {base: 0.56, amp: 0.042, freq: 3.6, phase: 3.0, amp2: 0.016, freq2: 8.1, phase2: 1.1, color: [13, 34, 62], color2: [18, 46, 78]},
        {base: 0.59, amp: 0.025, freq: 5.2, phase: 0.2, amp2: 0.010, freq2: 11.0, phase2: 2.0, color: [8, 19, 40], color2: [10, 25, 50]},
    ],
    waterTop: [24, 88, 118],
    waterBottom: [7, 20, 48],
})));
writeFile(path.join(photos, "quiet-forest.png"), encodePng(800, 500, landscapeArtwork(800, 500, {
    skyTop: [17, 52, 64],
    skyBottom: [138, 202, 178],
    sun: {color: [255, 247, 214], x: 0.76, y: 0.26, radius: 0.045},
    horizon: 0.64,
    ridges: [
        {base: 0.46, amp: 0.065, freq: 2.1, phase: 2.2, amp2: 0.026, freq2: 5.8, phase2: 0.5, color: [48, 106, 104], color2: [62, 128, 120]},
        {base: 0.54, amp: 0.048, freq: 3.2, phase: 0.9, amp2: 0.018, freq2: 7.1, phase2: 1.8, color: [30, 76, 82], color2: [39, 92, 94]},
        {base: 0.60, amp: 0.028, freq: 4.6, phase: 3.7, amp2: 0.012, freq2: 9.6, phase2: 0.7, color: [17, 48, 58], color2: [22, 58, 68]},
    ],
    waterTop: [62, 124, 116],
    waterBottom: [20, 58, 64],
})));

writeFile(path.join(archive, "design-assets.zip"), createZip([
    {name: "brand-guide.md", data: "Northstar Studio\n\nPrimary accent: #8b5cf6\nSecondary accent: #38bdf8\nSurface: #12101f\n"},
    {name: "palette.json", data: JSON.stringify({accent: "#8b5cf6", secondary: "#38bdf8", surface: "#12101f"}, null, 2) + "\n"},
    {name: "logo-notes.txt", data: "Keep the star mark clear of the edges by at least one mark width.\n"},
]));
writeFile(path.join(archive, "media-backup.zip"), createZip([
    {name: "captions.txt", data: "dawn-ridge.png - first light over the valley\nharbor-lights.png - evening across the water\nquiet-forest.png - morning mist in the pines\n"},
    {name: "manifest.json", data: JSON.stringify({files: ["dawn-ridge.png", "harbor-lights.png", "quiet-forest.png"], exported: "2026-11-04"}, null, 2) + "\n"},
]));

setTimes(fullRoot, new Set([fixedTime.getTime()]), fixedTime);
console.log(`Fixture ready: ${fullRoot}`);

function parseArgs(argv) {
    const parsed = {};
    for (let i = 0; i < argv.length; i++) {
        if (!argv[i].startsWith("--")) continue;
        const key = argv[i].slice(2);
        const value = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : "true";
        parsed[key] = value;
    }
    return parsed;
}

function normalizePath(value) {
    const resolved = path.resolve(value);
    const volumeRoot = path.parse(resolved).root;
    return resolved === volumeRoot ? resolved : resolved.replace(/[\\/]+$/, "");
}

function pathKey(value) {
    const normalized = normalizePath(value);
    return process.platform === "win32" ? normalized.toLowerCase() : normalized;
}

function samePath(left, right) {
    return pathKey(left) === pathKey(right);
}

/** True when ancestor is target itself or a parent directory of target. */
function isInsideOrEqual(ancestor, target) {
    const parent = pathKey(ancestor);
    const child = pathKey(target);
    if (parent === child) return true;
    const prefix = parent.endsWith(path.sep) ? parent : parent + path.sep;
    return child.startsWith(prefix);
}

function assertSafeWorkspaceRoot(directory) {
    const volumeRoot = path.parse(directory).root;
    if (!volumeRoot || samePath(directory, volumeRoot))
        throw new Error(`Refusing dangerous workspace root '${directory}': it is a drive or volume root.`);

    const repoRoot = path.resolve(import.meta.dirname, "..");
    const protectedRoots = [repoRoot, os.homedir(), process.env.USERPROFILE, process.env.HOME, os.tmpdir()]
        .filter((value) => typeof value === "string" && value.trim().length > 0);

    for (const protectedRoot of protectedRoots) {
        if (isInsideOrEqual(directory, protectedRoot))
            throw new Error(`Refusing dangerous workspace root '${directory}': it contains protected path '${protectedRoot}'.`);
        if (isInsideOrEqual(protectedRoot, directory))
            throw new Error(`Refusing dangerous workspace root '${directory}': it is inside protected path '${protectedRoot}'.`);
    }
}

function hasValidMarker(directory, file) {
    try {
        const info = fs.lstatSync(file);
        if (!info.isFile())
            return false;

        const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
            return false;
        if (Object.keys(parsed).sort().join(",") !== "root,tool,version")
            return false;
        if (parsed.tool !== MARKER_TOOL || parsed.version !== MARKER_VERSION || typeof parsed.root !== "string")
            return false;
        if (parsed.root.trim().length === 0)
            return false;

        return samePath(parsed.root, directory);
    } catch {
        return false;
    }
}

function writeMarker(directory, file) {
    const marker = {tool: MARKER_TOOL, version: MARKER_VERSION, root: directory};
    fs.writeFileSync(file, JSON.stringify(marker) + "\n", {encoding: "utf8", flag: "wx"});
}

function writeTree(directory, files) {
    fs.mkdirSync(directory, {recursive: true});
    for (const [relative, content] of Object.entries(files)) {
        const target = path.join(directory, ...relative.split("/"));
        fs.mkdirSync(path.dirname(target), {recursive: true});
        fs.writeFileSync(target, content, "utf8");
    }
}

function writeFile(target, bytes) {
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, bytes);
}

/** Applies one timestamp to the generated tree so the listing looks stable in screenshots. */
function setTimes(directory, seen, date) {
    for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
        const target = path.join(directory, entry.name);
        if (entry.isDirectory())
            setTimes(target, seen, date);
        fs.utimesSync(target, date, date);
    }
}

// ---- PNG encoder --------------------------------------------------------------------------

function encodePng(width, height, shade) {
    const stride = width * 4 + 1;
    const raw = Buffer.alloc(stride * height);
    for (let y = 0; y < height; y++) {
        let offset = y * stride;
        raw[offset++] = 0;
        for (let x = 0; x < width; x++) {
            const [r, g, b, a = 255] = shade(x, y);
            raw[offset++] = clampByte(r);
            raw[offset++] = clampByte(g);
            raw[offset++] = clampByte(b);
            raw[offset++] = clampByte(a);
        }
    }

    const header = Buffer.alloc(13);
    header.writeUInt32BE(width, 0);
    header.writeUInt32BE(height, 4);
    header[8] = 8;
    header[9] = 6;
    return Buffer.concat([
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
        pngChunk("IHDR", header),
        pngChunk("IDAT", zlib.deflateSync(raw, {level: 9})),
        pngChunk("IEND", Buffer.alloc(0)),
    ]);
}

function pngChunk(type, data) {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length, 0);
    const payload = Buffer.concat([Buffer.from(type, "ascii"), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(payload), 0);
    return Buffer.concat([length, payload, crc]);
}

function crc32(buffer) {
    let crc = 0xffffffff;
    for (const byte of buffer) {
        crc ^= byte;
        for (let bit = 0; bit < 8; bit++)
            crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
    return (crc ^ 0xffffffff) >>> 0;
}

// ---- Artwork ------------------------------------------------------------------------------

function bokehArtwork(width, height) {
    const random = mulberry32(0x4e4f5254);
    const blobs = Array.from({length: 44}, () => ({
        x: random() * width,
        y: random() * height,
        radius: (0.035 + random() * 0.105) * width,
        strength: 0.08 + random() * 0.23,
        tint: random() > 0.45 ? [208, 224, 255] : [236, 204, 255],
    }));

    return (x, y) => {
        const tx = x / (width - 1);
        const ty = y / (height - 1);
        const t = smooth(tx * 0.4 + ty * 0.6);
        let r = lerp(52, 136, t);
        let g = lerp(46, 92, t);
        let b = lerp(188, 244, t);
        const glow = Math.exp(-((tx - 0.78) ** 2 * 5 + (ty - 0.22) ** 2 * 6)) * 0.25;
        r += 120 * glow;
        g += 80 * glow;
        b += 40 * glow;

        for (const blob of blobs) {
            const distance = Math.hypot(x - blob.x, y - blob.y);
            if (distance >= blob.radius) continue;
            const edge = smooth((blob.radius - distance) / (blob.radius * 0.35));
            const alpha = blob.strength * edge * (0.35 + 0.65 * (1 - distance / blob.radius));
            r = lerp(r, blob.tint[0], alpha);
            g = lerp(g, blob.tint[1], alpha);
            b = lerp(b, blob.tint[2], alpha);
        }

        const vignette = 1 - 0.16 * Math.hypot(tx - 0.5, ty - 0.5);
        return [r * vignette, g * vignette, b * vignette, 255];
    };
}

function landscapeArtwork(width, height, palette) {
    return (x, y) => {
        const tx = x / (width - 1);
        const ty = y / (height - 1);

        if (ty >= palette.horizon) {
            const t = (ty - palette.horizon) / (1 - palette.horizon);
            let color = mix(palette.waterTop, palette.waterBottom, t);
            const reflection = Math.max(0, 1 - Math.abs(tx - palette.sun.x) / 0.16);
            if (reflection > 0)
                color = add(color, scale(palette.sun.color, 0.24 * reflection * (1 - t * 0.7)));
            const ripple = 0.96 + 0.04 * Math.sin(ty * 190 + Math.sin(tx * 28 + ty * 45) * 2.2);
            return [...scale(color, ripple), 255];
        }

        const skyT = ty / palette.horizon;
        let color = mix(palette.skyTop, palette.skyBottom, smooth(skyT));
        const dx = (tx - palette.sun.x) * width;
        const dy = (ty - palette.sun.y) * height;
        const distance = Math.hypot(dx, dy);
        const radius = palette.sun.radius * width;

        if (distance < radius * 3.0) {
            const glow = Math.max(0, 1 - distance / (radius * 3.0));
            color = add(color, scale(palette.sun.color, 0.38 * glow * glow));
        }
        if (distance < radius)
            color = mix(color, palette.sun.color, smooth((radius - distance) / (radius * 0.35)));

        for (const ridge of palette.ridges) {
            const line = ridge.base
                + ridge.amp * Math.sin(tx * Math.PI * ridge.freq + ridge.phase)
                + ridge.amp2 * Math.sin(tx * Math.PI * ridge.freq2 + ridge.phase2);
            if (ty <= line) continue;
            const depth = smooth((ty - line) / 0.18);
            color = mix(ridge.color, ridge.color2 ?? ridge.color, depth);
        }

        return [...color, 255];
    };
}

function mix(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function add(a, b) {
    return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function scale(a, factor) {
    return [a[0] * factor, a[1] * factor, a[2] * factor];
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function smooth(t) {
    const value = Math.max(0, Math.min(1, t));
    return value * value * (3 - 2 * value);
}

function clampByte(value) {
    return Math.max(0, Math.min(255, Math.round(value)));
}

function mulberry32(seed) {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let value = state;
        value = Math.imul(value ^ (value >>> 15), value | 1);
        value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
}

// ---- ZIP writer (stored entries) ----------------------------------------------------------

function createZip(entries) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
        const name = Buffer.from(entry.name, "utf8");
        const data = Buffer.from(entry.data, "utf8");
        const checksum = crc32(data);

        const local = Buffer.alloc(30);
        local.writeUInt32LE(0x04034b50, 0);
        local.writeUInt16LE(20, 4);
        local.writeUInt16LE(0, 6);
        local.writeUInt16LE(0, 8);
        local.writeUInt16LE(0x9c21, 10);
        local.writeUInt16LE(0x5a8a, 12);
        local.writeUInt32LE(checksum, 14);
        local.writeUInt32LE(data.length, 18);
        local.writeUInt32LE(data.length, 22);
        local.writeUInt16LE(name.length, 26);
        local.writeUInt16LE(0, 28);
        localParts.push(local, name, data);

        const central = Buffer.alloc(46);
        central.writeUInt32LE(0x02014b50, 0);
        central.writeUInt16LE(20, 4);
        central.writeUInt16LE(20, 6);
        central.writeUInt16LE(0, 8);
        central.writeUInt16LE(0, 10);
        central.writeUInt16LE(0x9c21, 12);
        central.writeUInt16LE(0x5a8a, 14);
        central.writeUInt32LE(checksum, 16);
        central.writeUInt32LE(data.length, 20);
        central.writeUInt32LE(data.length, 24);
        central.writeUInt16LE(name.length, 28);
        central.writeUInt16LE(0, 30);
        central.writeUInt16LE(0, 32);
        central.writeUInt16LE(0, 34);
        central.writeUInt16LE(0, 36);
        central.writeUInt32LE(0, 38);
        central.writeUInt32LE(offset, 42);
        centralParts.push(central, name);

        offset += local.length + name.length + data.length;
    }

    const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
    const end = Buffer.alloc(22);
    end.writeUInt32LE(0x06054b50, 0);
    end.writeUInt16LE(0, 4);
    end.writeUInt16LE(0, 6);
    end.writeUInt16LE(entries.length, 8);
    end.writeUInt16LE(entries.length, 10);
    end.writeUInt32LE(centralSize, 12);
    end.writeUInt32LE(offset, 16);
    end.writeUInt16LE(0, 20);
    return Buffer.concat([...localParts, ...centralParts, end]);
}
