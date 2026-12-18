/**
 * The site's configuration: a script, not a form. `defineSite` hands over what the build found on
 * disk, so anything that can be computed can be written down instead of repeated.
 *
 * The language list comes from `labels.mjs`; the first block is the default language.
 */
import {readFileSync} from "node:fs";
import {defineSite} from "@t2penbix99wcoxkv3a4g/pressroom";

// The release workflow writes the version here before the Pages build runs.
const version = readFileSync(new URL("../../../.version", import.meta.url), "utf8").trim();

export default defineSite(() => ({
    name: "Yet Another File Manager",
    tagline: "A file manager that keeps previews, a gallery, tags and a recycle bin in one window.",
    description: "Yet Another File Manager is a tabbed file manager with previews, a gallery and tags.",
    url: "https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/",
    icon: "./icon.svg",
    repository: "https://github.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager",
    version,
    defaultLanguage: "en-US",
    appearance: "system",
    search: true,
    // The file's last commit is the page's last update, and what the sitemap puts in `<lastmod>`.
    lastUpdated: true,
    credits: {url: "https://github.com/aleksey-hoffman/sigma-file-manager"},

    screenshots: {
        main: "https://raw.githubusercontent.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager/master/docs/main-window.png",
        popup: "https://raw.githubusercontent.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager/master/docs/overview.png",
        gallery: [
            {
                src: "https://raw.githubusercontent.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager/master/docs/settings.png",
                alt: "The settings",
            },
        ],
    },

    groups: [
        {id: "setup", docs: ["Getting-Started", "Files-and-Views"]},
        {
            id: "reference",
            docs: [
                "Overview-and-Gallery",
                "Search-Tags-Recycle",
                "Archives",
                "Sharing",
                "Settings-and-Shortcuts",
            ],
        },
        {id: "history", docs: ["Changelog"]},
    ],

    // The changelog is written by the release workflow, so the page reads the file the repository
    // already holds instead of a copy under `docs/`.
    sources: {
        Changelog: {file: "../../CHANGELOG.md", remote: "master/CHANGELOG.md"},
    },

    theme: {preset: "ocean"},
}));
