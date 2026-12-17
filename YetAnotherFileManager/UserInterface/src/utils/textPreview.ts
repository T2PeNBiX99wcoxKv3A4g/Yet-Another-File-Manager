/**
 * The names whose content is worth probing for a grid text tile. An extensionless file or a dotfile
 * can be text just as easily as a `.txt`, while images, archives and other known binary formats stay
 * out so a wall of them never asks the backend for a snippet.
 */
const TextExtensions = new Set([
    "txt", "text", "log", "md", "markdown", "json", "jsonc", "xml", "yaml", "yml", "toml", "ini",
    "cfg", "conf", "csv", "tsv", "html", "htm", "css", "scss", "less", "js", "jsx", "mjs", "cjs",
    "ts", "tsx", "cs", "fs", "vb", "java", "kt", "kts", "py", "rb", "php", "rs", "go", "c", "h",
    "cpp", "cc", "cxx", "hpp", "hxx", "sh", "bash", "zsh", "fish", "ps1", "psm1", "bat", "cmd",
    "sql", "lua", "r", "pl", "swift", "dart", "gradle", "properties", "env", "gitignore",
    "editorconfig", "dockerfile", "makefile", "cmake", "srt", "vtt", "nfo", "tex", "bib", "rst",
    "adoc", "diff", "patch",
]);

/** Whether an entry name can be probed as plain text for a grid thumbnail. */
export function isTextCandidate(name: string): boolean {
    const dot = name.lastIndexOf(".");

    if (dot <= 0 || dot === name.length - 1)
        return true;

    return TextExtensions.has(name.slice(dot + 1).toLowerCase());
}

/**
 * The opening lines a grid tile can show. Leading blank lines are skipped, tabs become spaces,
 * overlong lines are shortened and the trailing blanks are dropped so an empty file renders as
 * nothing instead of an empty page card.
 */
export function snippetPreviewText(text: string, maxLines = 6, maxColumns = 96): string {
    const lines = text.replace(/\r\n?/g, "\n").split("\n");
    const shown: string[] = [];

    for (const raw of lines) {
        if (shown.length >= maxLines)
            break;

        const line = raw.replace(/\t/g, "    ").trimEnd();
        if (shown.length === 0 && line.trim().length === 0)
            continue;

        shown.push(line.length > maxColumns ? `${line.slice(0, maxColumns)}…` : line);
    }

    while (shown.length > 0 && shown[shown.length - 1].trim().length === 0)
        shown.pop();

    return shown.join("\n");
}
