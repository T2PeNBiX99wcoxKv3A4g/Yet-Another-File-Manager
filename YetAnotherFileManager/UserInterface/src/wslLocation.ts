/**
 * Pure WSL UNC path helpers, kept out of the native API module so tests and layout code can use
 * them without loading Photino.NET.Utils.
 */

/**
 * Reads the distribution from a Windows WSL UNC path (`\\wsl.localhost\Distro\...` or
 * `\\wsl$\Distro\...`). Null means the path is not a WSL share; an empty string is the server
 * root without a distribution.
 */
export function wslDistroOf(path: string): string | null {
    if (!path)
        return null;

    const value = path.trim().replace(/\//g, "\\");
    if (!value.startsWith("\\\\"))
        return null;

    const rest = value.slice(2);
    const slash = rest.indexOf("\\");
    const server = (slash < 0 ? rest : rest.slice(0, slash)).toLowerCase();
    if (server !== "wsl.localhost" && server !== "wsl$")
        return null;

    if (slash < 0)
        return "";

    const after = rest.slice(slash + 1);
    const next = after.indexOf("\\");
    return (next < 0 ? after : after.slice(0, next)).trim();
}

export function isWslLocation(path: string): boolean {
    return wslDistroOf(path) !== null;
}

/**
 * Whether a path can be opened on this machine: normal paths are always available, while a WSL
 * path needs a matching registered distribution. Calling into the WSL redirector when WSL is not
 * installed makes Windows offer to install it, so the app never touches such a path.
 */
export function isWslLocationAvailable(path: string, distros: readonly string[]): boolean {
    const distro = wslDistroOf(path);
    if (distro === null)
        return true;

    const names = distros.map((name) => name.trim()).filter((name) => name.length > 0);
    if (distro.length === 0)
        return names.length > 0;

    const wanted = distro.toLowerCase();
    return names.some((name) => name.toLowerCase() === wanted);
}
