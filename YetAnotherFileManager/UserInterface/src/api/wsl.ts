import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

export {isWslLocation, isWslLocationAvailable, wslDistroOf} from "../wslLocation";

/** The WSL distributions registered for this user; empty off Windows or when WSL is absent. */
export async function getWslDistros(): Promise<string[]> {
    if (!Native.available)
        return [];

    const data = await Native.request<{distros?: string[]}>("fs.wsl.distros");
    return data.distros ?? [];
}
