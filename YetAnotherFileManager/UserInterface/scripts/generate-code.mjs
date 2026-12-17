// Regenerates the TypeScript view of the translation keys with the shared code generator from the
// Photino.NET.Utils NuGet package. The npm package only carries the browser bridge; the generator
// lives under the package's tools directory, resolved through the NuGet global packages folder
// (which may be redirected away from ~/.nuget/packages).
//
// Run from the app's UserInterface directory (`npm run prebuild`). The desktop project's own
// targets write settings.generated.ts from the compiled model after CoreCompile.

import {spawnSync} from "node:child_process";
import {existsSync, readFileSync} from "node:fs";
import os from "node:os";
import path from "node:path";

const uiRoot = process.cwd();
const appRoot = path.resolve(uiRoot, "..");
const projectPath = path.join(appRoot, "YetAnotherFileManager.csproj");
const assetsPath = path.join(appRoot, "obj", "project.assets.json");

const project = readFileSync(projectPath, "utf8");
const reference = project.match(/<PackageReference\s+Include="Photino\.NET\.Utils"\s+Version="([^"]+)"/i);
if (!reference) {
    console.error(`Photino.NET.Utils is not referenced by ${projectPath}`);
    process.exit(1);
}

let version = reference[1];
let packageFolders = [];

if (existsSync(assetsPath)) {
    try {
        const assets = JSON.parse(readFileSync(assetsPath, "utf8"));

        for (const target of Object.values(assets.targets ?? {})) {
            for (const key of Object.keys(target)) {
                const [id, resolved] = key.split("/");
                if (id.toLowerCase() === "photino.net.utils" && resolved) version = resolved;
            }
        }

        packageFolders = Object.keys(assets.packageFolders ?? {});
    } catch {
        // A malformed or partial restore file falls back to NuGet's configured folder below.
    }
}

const candidates = [process.env.NUGET_PACKAGES, ...packageFolders].filter(Boolean);
const locals = spawnSync("dotnet", ["nuget", "locals", "global-packages", "--list", "--force-english-output"], {
    encoding: "utf8",
});
if (locals.status === 0) {
    const match = locals.stdout.match(/global-packages:\s*(.+)/);
    if (match) candidates.push(match[1].trim());
}
candidates.push(path.join(os.homedir(), ".nuget", "packages"));

const seen = new Set();
let binary = "";

for (const candidate of candidates) {
    const folder = path.resolve(candidate);
    if (seen.has(folder)) continue;
    seen.add(folder);

    const file = path.join(
        folder,
        "photino.net.utils",
        version,
        "tools",
        "net11.0",
        "any",
        "PhotinoNETUtils.CodeGen.dll",
    );
    if (existsSync(file)) {
        binary = file;
        break;
    }
}

if (!binary) {
    console.error(`Photino.NET.Utils ${version} CodeGen not found; run dotnet restore ${projectPath} first`);
    process.exit(1);
}

const result = spawnSync(
    "dotnet",
    [
        binary,
        "--i18n",
        path.join(appRoot, "Resources", "i18n", "en.jsonc"),
        "--i18n-out",
        path.join(uiRoot, "src", "api", "i18n.generated.ts"),
    ],
    {stdio: "inherit"},
);

process.exit(result.status ?? 1);
