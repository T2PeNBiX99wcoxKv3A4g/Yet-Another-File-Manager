// The notices generator reads a PackageReference version exactly as the csproj writes it, and this
// project writes ranges ("2.*", "11.*") so the newest matching package is restored. A range names
// no cached package, so every NuGet entry would drop out of the notices without a word. The
// versions the restore actually picked are recorded in obj/project.assets.json, so they are copied
// into a csproj of exact versions, which is what attributions.config.json points the generator at.

import {mkdir, readFile, writeFile} from "node:fs/promises";
import path from "node:path";

const uiRoot = process.cwd();
const appRoot = path.resolve(uiRoot, "..");
const projectPath = path.join(appRoot, "YetAnotherFileManager.csproj");
const assetsPath = path.join(appRoot, "obj", "project.assets.json");
const outputPath = path.join(appRoot, "obj", "attributions.csproj");

const project = await readFile(projectPath, "utf8");
const assets = JSON.parse(await readFile(assetsPath, "utf8"));

/** Every version the restore resolved, by package id in lower case. */
const resolved = new Map();

for (const target of Object.values(assets.targets ?? {})) {
    for (const key of Object.keys(target)) {
        const [id, version] = key.split("/");
        if (version && !resolved.has(id.toLowerCase())) resolved.set(id.toLowerCase(), version);
    }
}

const references = [];

for (const [, id, version] of project.matchAll(/<PackageReference\s+Include="([^"]+)"\s+Version="([^"]+)"/g)) {
    const exact = resolved.get(id.toLowerCase());

    if (!exact) {
        console.warn(`no restored version for ${id} ${version}, left out`);
        continue;
    }

    references.push(`    <PackageReference Include="${id}" Version="${exact}" />`);
}

await mkdir(path.dirname(outputPath), {recursive: true});
await writeFile(
    outputPath,
    `<!-- Written by scripts/resolve-package-versions.mjs; the notices read this, not the real csproj. -->\n` +
        `<Project>\n  <ItemGroup>\n${references.join("\n")}\n  </ItemGroup>\n</Project>\n`,
    "utf8",
);

console.log(`wrote ${path.relative(uiRoot, outputPath)} with ${references.length} resolved packages`);
