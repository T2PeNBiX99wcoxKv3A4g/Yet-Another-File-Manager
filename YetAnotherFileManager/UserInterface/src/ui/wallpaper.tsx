import styled from "styled-components";

/** A rectangle the wallpaper has to cover, in the page's own coordinates. */
export interface WallpaperBounds {
    left: number;
    top: number;
    width: number;
    height: number;
}

/**
 * The cover picture or loop a page draws behind its own surfaces: the image, the filter the user
 * set and the veil that keeps text readable on a bright one. The window and the share page render
 * this one layer, so a backdrop can never end up looking like two different backdrops. When
 * `bounds` is given the cover fills that rectangle instead of the page, which lets a picker line
 * its copy up with the main window behind it.
 */
export function WallpaperLayer({url, video, blur, saturation, brightness, bounds = null}: {
    url: string;
    video: boolean;
    blur: number;
    saturation: number;
    brightness: number;
    bounds?: WallpaperBounds | null;
}) {
    const filter = `blur(${blur}px) saturate(${saturation}%) brightness(${brightness}%)`;

    return (
        <Layer $bounds={bounds} aria-hidden>
            {video
                ? <Video autoPlay loop muted playsInline src={url} style={{filter}}/>
                : <Image src={url} style={{filter}}/>}
            <Shade/>
        </Layer>
    );
}

const Layer = styled.div<{ $bounds: WallpaperBounds | null }>`
    position: absolute;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    ${({$bounds}) => $bounds
        ? `left: ${$bounds.left}px; top: ${$bounds.top}px; width: ${$bounds.width}px; height: ${$bounds.height}px;`
        : "inset: 0;"}
`;

const Image = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`;

const Video = styled.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`;

/** A dark veil keeps the interface readable on bright pictures. */
const Shade = styled.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`;
