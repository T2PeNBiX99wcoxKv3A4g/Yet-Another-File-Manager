import type {SVGProps} from "react";

interface MediaIconProps extends SVGProps<SVGSVGElement> {
    size?: number;
}

/** The speaker glyph on a video preview's control strip while the sound is on. */
export function SpeakerIcon({size = 16, ...props}: MediaIconProps) {
    return (
        <svg aria-hidden fill="none" height={size} viewBox="0 0 24 24" width={size}
             stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" {...props}>
            <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/>
            <path d="M15.5 9a4.4 4.4 0 0 1 0 6"/>
            <path d="M18.2 6.5a7.8 7.8 0 0 1 0 11"/>
        </svg>
    );
}

/** The same speaker with a slash, shown when a video preview is muted. */
export function SpeakerMutedIcon({size = 16, ...props}: MediaIconProps) {
    return (
        <svg aria-hidden fill="none" height={size} viewBox="0 0 24 24" width={size}
             stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" {...props}>
            <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/>
            <path d="M16 9.5l4.5 5M20.5 9.5l-4.5 5"/>
        </svg>
    );
}
