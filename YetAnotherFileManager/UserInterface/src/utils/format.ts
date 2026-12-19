import type {Translate} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {parseShareLocation, shareLocation} from "../shareLocation";
import {parseSshLocation, sshLocation} from "../sshLocation";

/**
 * Picks the singular or plural English key, so a sentence reads naturally in English instead of
 * carrying a "(s)" marker. Languages without plural forms translate both keys the same way.
 */
export function plural<TKey extends string>(t: Translate<TKey>, count: number, one: TKey, many: TKey,
                                            params: Record<string, string | number> = {}): string {
    return t(count === 1 ? one : many, {count, ...params});
}

/**
 * The sentence a failed request is reported with. A caught value is not always an Error — the
 * bridge can throw a string — so the fallback still says something instead of an empty banner.
 */
export function errorText(cause: unknown): string {
    return cause instanceof Error ? cause.message : String(cause);
}

/** Human-readable file size. An empty file is "0 B", an unknown size is "—". */
export function formatBytes(bytes: number): string {
    if (bytes < 0) return "—";
    if (bytes === 0) return "0 B";

    const units = ["B", "KB", "MB", "GB", "TB"];
    const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    const value = bytes / 1024 ** exponent;

    return `${value.toFixed(exponent === 0 ? 0 : 1)} ${units[exponent]}`;
}

let cachedLang: string | null = null;
let cachedLocale: string | undefined;

/** The language the interface is shown in, so dates match it rather than the machine's locale. */
export function appLocale(): string | undefined {
    const lang = document.documentElement.lang.trim();

    // Every formatted cell asked the document for its language; it only changes when the user
    // switches languages.
    if (lang !== cachedLang) {
        cachedLang = lang;
        cachedLocale = lang.length > 0 ? lang : undefined;
    }

    return cachedLocale;
}

export type TimeFormatMode = "system" | "12" | "24" | "custom";

/**
 * The format and pattern in use. They are not written down here: the window applies the host's
 * settings.defaults before it renders, and every later change comes from the settings page.
 */
let currentTimeFormat: TimeFormatMode | null = null;
let currentTimePattern = "";
let relativeTimes = true;
let relativeWindowMs = 60 * 60_000;

/** Applies the saved time settings to every formatter; called whenever the settings change. */
export function applyTimeFormat(format: string | null | undefined, pattern: string | null | undefined) {
    currentTimeFormat = normalizeTimeFormat(format);
    currentTimePattern = pattern?.trim() || "";
}

/** Applies the "x minutes ago" behaviour and how recent a time must be to use it. */
export function applyRelativeTime(enabled: boolean | null | undefined, windowMinutes: number | null | undefined) {
    relativeTimes = enabled ?? true;
    relativeWindowMs = Math.max(0, windowMinutes ?? 60) * 60_000;
}

/** Whether timestamps are currently shown as "3 minutes ago". */
export function usesRelativeTime(): boolean {
    return relativeTimes;
}

/**
 * A timestamp that is recent says how long ago it was, so a file written a second ago reads as
 * such instead of as a wall clock the user has to compare. Older times keep the configured format.
 */
export function formatTimestamp(unixMilliseconds: number, now: number = Date.now()): string {
    if (unixMilliseconds <= 0) return "—";

    const age = now - unixMilliseconds;
    if (!relativeTimes || age < 0 || age > relativeWindowMs)
        return formatDate(unixMilliseconds);

    const formatter = relativeFormatter(appLocale());

    if (age < 60_000) return formatter.format(-Math.round(age / 1000), "second");
    if (age < 3_600_000) return formatter.format(-Math.round(age / 60_000), "minute");

    return formatter.format(-Math.round(age / 3_600_000), "hour");
}

const relativeFormatters = new Map<string, Intl.RelativeTimeFormat>();

function relativeFormatter(locale: string | undefined): Intl.RelativeTimeFormat {
    const key = locale ?? "";
    const known = relativeFormatters.get(key);

    if (known) return known;

    const created = new Intl.RelativeTimeFormat(locale, {numeric: "always", style: "long"});
    relativeFormatters.set(key, created);

    return created;
}

export function normalizeTimeFormat(format: string | null | undefined): TimeFormatMode | null {
    return format === "system" || format === "12" || format === "24" || format === "custom" ? format : null;
}

/** Date and time in a compact table-friendly form, using the configured format. */
export function formatDate(unixMilliseconds: number): string {
    return formatDateWith(unixMilliseconds, currentTimeFormat, currentTimePattern);
}

/** Same as formatDate but with an explicit format, for the settings preview. */
export function formatDateWith(unixMilliseconds: number, format: string | null | undefined,
                               pattern: string | null | undefined): string {
    if (unixMilliseconds <= 0) return "—";

    const date = new Date(unixMilliseconds);
    const mode = normalizeTimeFormat(format);
    const locale = appLocale();

    if (mode === null)
        return defaultDateFormatter(locale).format(date);

    if (mode === "custom") {
        const chosen = pattern?.trim() || currentTimePattern;

        return chosen.length > 0 ? applyTimePattern(date, chosen) : defaultDateFormatter(locale).format(date);
    }

    return dateFormatter(locale, mode).format(date);
}

const defaultDateFormatters = new Map<string, Intl.DateTimeFormat>();
const dateFormatters = new Map<string, Intl.DateTimeFormat>();

/** `toLocaleString` builds a new formatter on every call, which a listing repaint multiplies by rows. */
function defaultDateFormatter(locale: string | undefined): Intl.DateTimeFormat {
    const key = locale ?? "";
    const known = defaultDateFormatters.get(key);

    if (known) return known;

    const created = new Intl.DateTimeFormat(locale);
    defaultDateFormatters.set(key, created);

    return created;
}

/**
 * Building a formatter with its options costs more than formatting a date, and a listing asks for
 * two of them per row on every repaint.
 */
function dateFormatter(locale: string | undefined, mode: TimeFormatMode): Intl.DateTimeFormat {
    const key = `${locale ?? ""}|${mode}`;
    const known = dateFormatters.get(key);

    if (known) return known;

    const options: Intl.DateTimeFormatOptions = {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
    };

    if (mode === "24") options.hourCycle = "h23";
    if (mode === "12") options.hour12 = true;

    const created = new Intl.DateTimeFormat(locale, options);
    dateFormatters.set(key, created);

    return created;
}

const clockFormatters = new Map<string, Intl.DateTimeFormat>();

/** Time only, for the history panel. */
export function formatClock(unixMilliseconds: number): string {
    if (unixMilliseconds <= 0) return "—";

    const date = new Date(unixMilliseconds);
    const locale = appLocale();

    if (currentTimeFormat === "custom")
        return currentTimePattern.length > 0
            ? applyTimePattern(date, currentTimePattern)
            : clockFormatter(locale, currentTimeFormat).format(date);

    return clockFormatter(locale, currentTimeFormat).format(date);
}

function clockFormatter(locale: string | undefined, mode: TimeFormatMode | null): Intl.DateTimeFormat {
    const key = `${locale ?? ""}|${mode ?? ""}`;
    const known = clockFormatters.get(key);

    if (known) return known;

    const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    };

    if (mode === "24") options.hourCycle = "h23";
    if (mode === "12") options.hour12 = true;

    const created = new Intl.DateTimeFormat(locale, options);
    clockFormatters.set(key, created);

    return created;
}

const TimeTokens = ["yyyy", "yy", "MM", "M", "dd", "d", "HH", "H", "hh", "h", "mm", "m", "ss", "s", "a"];

/** Replaces the documented tokens; every other character is copied as-is. */
function applyTimePattern(date: Date, pattern: string): string {
    let result = "";

    for (let index = 0; index < pattern.length;) {
        const token = TimeTokens.find((candidate) => pattern.startsWith(candidate, index));

        if (!token) {
            result += pattern[index];
            index++;
            continue;
        }

        result += timeTokenValue(date, token);
        index += token.length;
    }

    return result;
}

function timeTokenValue(date: Date, token: string): string {
    const hours = date.getHours();
    const twelve = ((hours + 11) % 12) + 1;

    switch (token) {
        case "yyyy":
            return String(date.getFullYear());
        case "yy":
            return pad2(date.getFullYear() % 100);
        case "MM":
            return pad2(date.getMonth() + 1);
        case "M":
            return String(date.getMonth() + 1);
        case "dd":
            return pad2(date.getDate());
        case "d":
            return String(date.getDate());
        case "HH":
            return pad2(hours);
        case "H":
            return String(hours);
        case "hh":
            return pad2(twelve);
        case "h":
            return String(twelve);
        case "mm":
            return pad2(date.getMinutes());
        case "m":
            return String(date.getMinutes());
        case "ss":
            return pad2(date.getSeconds());
        case "s":
            return String(date.getSeconds());
        case "a":
            return dayPeriod(date);
        default:
            return "";
    }
}

function pad2(value: number): string {
    return String(value).padStart(2, "0");
}

const dayPeriodFormatters = new Map<string, Intl.DateTimeFormat>();

function dayPeriod(date: Date): string {
    const locale = appLocale();
    const key = locale ?? "";
    let formatter = dayPeriodFormatters.get(key);

    if (!formatter) {
        formatter = new Intl.DateTimeFormat(locale, {hour: "numeric", hour12: true});
        dayPeriodFormatters.set(key, formatter);
    }

    const part = formatter.formatToParts(date).find((piece) => piece.type === "dayPeriod")?.value;

    return part ?? (date.getHours() < 12 ? "AM" : "PM");
}

/**
 * A drive gets a warning colour once it is mostly full, so the bar says something before the
 * numbers do.
 */
export function usageTone(used: number): string {
    if (used >= 0.9) return "#ef4444";
    if (used >= 0.75) return "#f59e0b";

    return "var(--accent-gradient)";
}

/**
 * The softer text colour for a usage figure: a filled drive changes its percentage ink with the
 * same thresholds as its fill, while the ordinary case stays quiet enough to read over the bar.
 */
export function usageInk(used: number): string {
    if (used >= 0.9) return "var(--danger)";
    if (used >= 0.75) return "var(--warning)";

    return "var(--text-secondary)";
}

/** Whether the path is an absolute POSIX path, where a backslash is a legal name character. */
function isPosixPath(path: string): boolean {
    return path.startsWith("/") && !path.startsWith("//");
}

/** The separator the path itself uses, keeping forward slashes on POSIX paths. */
export function pathSeparator(path: string): "\\" | "/" {
    return isPosixPath(path) ? "/" : path.includes("\\") ? "\\" : "/";
}

/** Splits a path on its own separators; a POSIX filename may contain a backslash. */
function pathParts(path: string): string[] {
    return pathSeparator(path) === "/" ? path.split("/") : path.split(/[\\/]/);
}

/** The last path component, for titles and drive labels. */
export function baseName(path: string): string {
    const separator = pathSeparator(path);
    const trimmed = separator === "/" ? path.replace(/\/+$/, "") : path.replace(/[\\/]+$/, "");
    const parts = separator === "/" ? trimmed.split("/") : trimmed.split(/[\\/]/);

    return parts.at(-1) || path;
}

/** The folder that holds a path, without a trailing separator. */
export function parentPath(path: string): string {
    const separator = pathSeparator(path);
    const trimmed = separator === "/" ? path.replace(/\/+$/, "") : path.replace(/[\\/]+$/, "");
    const cut = separator === "/"
        ? trimmed.lastIndexOf("/")
        : Math.max(trimmed.lastIndexOf("\\"), trimmed.lastIndexOf("/"));

    if (cut > 0) return trimmed.slice(0, cut);

    // A Linux entry directly under the root belongs to "/", not to itself.
    return trimmed.startsWith("/") && trimmed.length > 1 ? "/" : trimmed;
}

/**
 * The folder above a location, or null when there is none. Unlike `parentPath` this answers where
 * the window would actually navigate: a share stays inside its own scheme, and the root of a drive
 * keeps its separator (`C:\` rather than `C:`), so the answer is always a location the window can
 * open instead of a bare letter.
 */
export function parentLocation(path: string): string | null {
    const ssh = parseSshLocation(path);

    if (ssh) {
        if (ssh.path === "/")
            return null;

        const parent = ssh.path.split("/").filter(Boolean).slice(0, -1).join("/");
        return sshLocation(ssh.connectionId, parent.length > 0 ? `/${parent}` : "/");
    }

    const share = parseShareLocation(path);

    if (share) {
        if (share.path.length === 0)
            return null;

        const parent = share.path.split("/").slice(0, -1).join("/");
        return shareLocation(share.deviceId, share.shareId, parent);
    }

    const separator = pathSeparator(path);
    const trimmed = separator === "/" ? path.replace(/\/+$/, "") : path.replace(/[\\/]+$/, "");
    if (trimmed.length === 0)
        return null;

    const cut = separator === "/"
        ? trimmed.lastIndexOf("/")
        : Math.max(trimmed.lastIndexOf("\\"), trimmed.lastIndexOf("/"));
    if (cut < 0)
        return null;

    // C:\foo -> C:\; \\server\share\folder -> \\server\share
    if (cut === 2 && trimmed[1] === ":")
        return `${trimmed.slice(0, 2)}\\`;

    // A Linux entry directly under the root is held by "/".
    if (cut === 0 && trimmed.startsWith("/"))
        return "/";

    return trimmed.slice(0, cut);
}

/**
 * The extension of a file name, dot included and lower-cased, or "" when it has none. A leading
 * dot marks a hidden file, not an extension, and the dot of a name that ends in one is not one
 * either — both would otherwise make `.gitignore` look like a GITIGNORE file.
 */
export function extensionOf(name: string): string {
    const dot = name.lastIndexOf(".");

    return dot > 0 && dot < name.length - 1 ? name.slice(dot).toLowerCase() : "";
}

/** The image files the pickers accept, whether the choice is a folder icon or a wallpaper. */
export const ImageExtensions = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".svg", ".ico", ".avif"];

const VideoExtensions = [".mp4", ".webm", ".mov", ".m4v", ".ogv", ".mkv", ".avi", ".wmv"];

/**
 * Whether a path or an address names a film rather than a picture. The extension is all a stored
 * backdrop carries, so the callers that can be handed a "?query" strip it first.
 */
export function isVideoPath(path: string): boolean {
    const lower = path.toLowerCase();

    return VideoExtensions.some((extension) => lower.endsWith(extension));
}

// Mirrors ArchiveFormats.Extensions, the containers the Rust engine can open. `.001` covers every
// split archive (`name.7z.001`, `name.zip.001`, ...), which the engine opens from its first part.
const archiveExtensions = [
    ".zip", ".zipx", ".jar", ".war", ".apk", ".xpi", ".ipa",
    ".7z", ".rar",
    ".tar", ".gz", ".tgz", ".bz2", ".tbz", ".tbz2", ".xz", ".txz", ".zst", ".tzst",
    ".arj", ".lzh", ".lha", ".cab", ".iso", ".wim", ".swm", ".esd", ".chm",
    ".udf", ".dmg", ".vhd", ".vhdx", ".vmdk", ".xar", ".z", ".lzma", ".lzma86", ".cpio",
    ".cramfs", ".rpm", ".deb", ".ar", ".nsis", ".squashfs", ".qcow2", ".vdi",
    ".fat", ".ext", ".ext2", ".ext3", ".ext4", ".gpt", ".mbr", ".apm", ".img",
    ".hfs", ".hfsx", ".ntfs", ".apfs",
    ".swf", ".pmd", ".ppmd", ".simg", ".ihex", ".hex", ".b64", ".lpimg", ".mslz", ".mub",
    ".vpk", ".pak", ".unity3d", ".assetbundle", ".unitybundle", ".unitypackage",
    ".utoc", ".rpf", ".bsa", ".ba2", ".mpq", ".pck", ".rpa", ".asar",
    ".rgssad", ".rgss2a", ".rgss3a", ".xp3", ".lz4",
    ".macho", ".ucas", ".win",
    ".001",
];

/**
 * Files the user chose "open as archive" for. They may not carry an archive extension, so the
 * path helpers below consult this map before falling back to the extension rules.
 */
const forcedArchives = new Map<string, string>();

export function rememberArchive(path: string) {
    const clean = path.replace(/[\\/]+$/, "");
    forcedArchives.set(normalizePath(clean), clean);
}

/** Forgets a one-time "open as archive" choice once no tab shows that archive any more. */
export function forgetArchive(path: string) {
    forcedArchives.delete(normalizePath(path));
}

export function forgetArchives(paths: Iterable<string>) {
    for (const path of paths)
        forgetArchive(path);
}

function forcedArchiveOf(path: string): string | null {
    const normalized = normalizePath(path);

    for (const [key, original] of forcedArchives) {
        const descendant = key.length > 1 && !/^[a-z]:$/i.test(key)
            && normalized.startsWith(`${key}${pathSeparator(key) === "/" ? "/" : "\\"}`);

        if (normalized === key || descendant)
            return original;
    }

    return null;
}

export function isForcedArchivePath(path: string): boolean {
    return forcedArchives.has(normalizePath(path));
}

/** Whether the path itself names an archive file, such as `C:\show.zip`. */
export function isArchivePath(path: string): boolean {
    if (isForcedArchivePath(path)) return true;

    const trimmed = path.replace(/[\\/]+$/, "").toLowerCase();
    return archiveExtensions.some((extension) => trimmed.endsWith(extension));
}

/** Whether any part of the path is an archive, such as `C:\show.zip\text`. */
export function isArchiveLocation(path: string): boolean {
    if (forcedArchiveOf(path)) return true;

    return pathParts(path).some((part) =>
        archiveExtensions.some((extension) => part.toLowerCase().endsWith(extension)));
}

/** The archive file a virtual path points into, such as `C:\show.zip`. */
export function archiveFile(path: string): string {
    const forced = forcedArchiveOf(path);
    if (forced) return forced;

    const parts = pathParts(path);
    const index = parts.findIndex((part) =>
        archiveExtensions.some((extension) => part.toLowerCase().endsWith(extension)));

    // Keep the host's separator: joining a Linux path with a backslash makes a file name that
    // does not exist, and the archive then cannot be read back.
    return index < 0 ? path : parts.slice(0, index + 1).join(pathSeparator(path));
}

/** ZIP archives can be edited through a temporary working copy and atomically rebuilt. */
export function isZipArchiveLocation(path: string): boolean {
    return archiveFile(path).toLowerCase().endsWith(".zip");
}

/** A path with one separator style, no trailing separator and folded case on Windows, for map lookups. */
export function normalizePath(path: string): string {
    // POSIX paths keep forward slashes and case: Linux has case-sensitive filesystems, and a
    // backslash is an ordinary file name character there. The root "/" must stay distinct from "".
    if (isPosixPath(path)) {
        const value = path.replace(/\/+/g, "/");

        return value.length > 1 ? value.replace(/\/+$/, "") || "/" : value;
    }

    // Most Windows paths already use single backslashes, so the regex only runs when needed.
    let value = path.includes("/") || path.includes("\\\\")
        ? path.replace(/[\\/]+/g, "\\")
        : path;

    if (value.endsWith("\\"))
        value = value.slice(0, -1);

    return value.toLowerCase();
}

/** Whether two paths name the same place, ignoring separator spelling and a trailing slash (and case on Windows). */
export function samePath(left: string, right: string): boolean {
    return normalizePath(left) === normalizePath(right);
}

/** " (C:)" — the letter Windows uses, or nothing for a volume mounted at a path. */
export function driveLetter(drive: { name: string }): string {
    const root = drive.name.replace(/[\\/]+$/, "");

    return /^[a-z]:$/i.test(root) ? ` (${root.toUpperCase()})` : "";
}

/** "Local Disk (C:)" — the label the user gave, plus the letter Windows uses. */
export function driveName(drive: { name: string; label: string }): string {
    const letter = driveLetter(drive);

    // Linux volumes have no drive letter; their mount point is the name the user recognizes.
    return letter ? `${drive.label || "Local Disk"}${letter}` : drive.label || drive.name;
}

/** Whether a file dialog may save under this name on the host. */
export function isValidFileName(name: string, platform?: string): boolean {
    if (name.length === 0 || name === "." || name === "..") return false;

    // Only "/" and NUL are invalid on POSIX; the Windows character set does not apply there.
    return platform === "linux" || platform === "macos"
        ? !/[\0/]/.test(name)
        : !/[<>:"/\\|?*\u0000-\u001F]/.test(name);
}

/** An http(s) address; used for wallpapers and banners loaded from the network. */
export function isRemoteUrl(value: string | null | undefined): boolean {
    return !!value && /^https?:\/\//i.test(value);
}
