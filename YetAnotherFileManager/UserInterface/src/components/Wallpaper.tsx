import type {ResolvedTheme} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {useMediaUrl} from "../api/icons";
import {type AppSettings, configDefaults} from "../api/settings";
import {builtInUrl, isBuiltInVideo} from "../backgrounds/concepts";
import {WallpaperLayer, type WallpaperBounds} from "../ui/wallpaper";
import {isRemoteUrl, isVideoPath} from "../utils/format";

/** The wallpaper behind the whole window, including the title bar. */
export function Wallpaper({settings, theme, bounds = null}: {
    settings: AppSettings | null;
    theme: ResolvedTheme;
    bounds?: WallpaperBounds | null;
}) {
    const source = settings?.backgroundSource ?? null;
    const remote = source?.startsWith("url:") ? source.slice(4) : isRemoteUrl(source) ? source : null;
    const customPath = source?.startsWith("file:") ? source.slice(5) : null;
    const customUrl = useMediaUrl(customPath);
    const url = source?.startsWith("builtin:") ? builtInUrl(source, theme) : remote ?? customUrl;
    const video = remote !== null
        ? isVideoPath(remote.split(/[?#]/)[0])
        : customPath !== null ? isVideoPath(customPath) : source !== null && isBuiltInVideo(source);

    if (!source || !url)
        return null;

    const blur = settings?.backgroundBlur ?? configDefaults().backgroundBlur;
    const saturation = settings?.backgroundSaturation ?? configDefaults().backgroundSaturation;
    const brightness = settings?.backgroundBrightness ?? configDefaults().backgroundBrightness;

    return (
        <WallpaperLayer
            blur={blur}
            bounds={bounds}
            brightness={brightness}
            saturation={saturation}
            url={url}
            video={video}
        />
    );
}
