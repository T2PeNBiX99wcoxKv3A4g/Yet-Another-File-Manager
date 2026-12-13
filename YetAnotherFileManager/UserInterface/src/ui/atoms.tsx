import type {HTMLAttributes} from "react";
import styled, {css, keyframes} from "styled-components";

/**
 * The small decorations the interface repeats: the turning spinner, the usage bar, the rounded
 * badges, the uppercase section label and the amber notice. Each one was first written in the
 * component that needed it and copied from there, so the copies drifted in size, colour and
 * timing. This file is the single place they are defined.
 *
 * A site that uses one only names the few numbers its copy already had, so nothing here changes
 * how a screen looks. The colours are the tokens from `globals.scss`, plus the amber, red and
 * violet tints the interface has always used for its markers.
 *
 * Every atom is a plain function component over a styled element of its own. A site that places
 * one with `styled(UsageBar)` draws its own wrapper, and styled-components strips the transient
 * (`$`-prefixed) props before they reach a custom component. The props a site passes are
 * therefore plain, and only the element inside the atom keeps the `$` names, so nothing of them
 * ever reaches the DOM.
 */

/* ------------------------------------------------------------------- spinner */

/** The one rotation every turning mark in the interface runs. */
export const spin = keyframes`
    to {
        transform: rotate(360deg);
    }
`;

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
    /** The diameter of the ring, in pixels. */
    size: number;
    /** The thickness of the ring's border. */
    width: number;
    /** The colour of the track the ring turns on. */
    track: string;
    /** The colour of the turning quarter. */
    head: string;
    /** One full turn, in milliseconds. */
    duration: number;
}

const SpinnerRing = styled.span<{
    $size: number;
    $width: number;
    $track: string;
    $head: string;
    $duration: number;
}>`
    width: ${({$size}) => $size}px;
    height: ${({$size}) => $size}px;
    border: ${({$width}) => $width}px solid ${({$track}) => $track};
    border-top-color: ${({$head}) => $head};
    border-radius: 50%;
    animation: ${spin} ${({$duration}) => $duration}ms linear infinite;
`;

/**
 * A ring that turns while work is under way: a running task in the status center, a menu that is
 * still loading, a row an operation is changing. The ring is the same everywhere; a site only
 * says how big it is, how thick its border is, which colour the track and the turning quarter
 * take, and how fast it goes.
 */
export function Spinner({size, width, track, head, duration, className, ...rest}: SpinnerProps) {
    return (
        <SpinnerRing
            $duration={duration}
            $head={head}
            $size={size}
            $track={track}
            $width={width}
            className={className}
            {...rest}
        />
    );
}

/* ----------------------------------------------------------------- usage bar */

export interface UsageBarProps extends HTMLAttributes<HTMLSpanElement> {
    /** The fraction taken, from 0 to 1; the fill never runs past the end of its track. */
    ratio: number;
    /** The fill colour; `usageTone` picks it from how full the bar is. */
    tone: string;
    /** Track height in pixels, and the radius that rounds both ends of it. */
    height?: number;
    radius?: number;
    /** The unfilled track: the muted grey of a drive, or the input colour inside a dialog. */
    track?: string;
    /** Track width, for a bar that sits at the end of a row instead of filling it. */
    width?: string;
    /** How long a refreshed figure takes to slide to its new length; zero snaps to it. */
    duration?: number;
    /** A figure this small still has to be seen, so the fill keeps this many pixels. */
    floor?: number;
}

const UsageTrack = styled.span<{
    $height?: number;
    $radius?: number;
    $track?: string;
    $width?: string;
}>`
    display: block;
    width: ${({$width}) => $width ?? "100%"};
    height: ${({$height}) => $height ?? 3}px;
    border-radius: ${({$radius}) => $radius ?? 2}px;
    overflow: hidden;
    background: ${({$track}) => $track ?? "rgba(148, 163, 184, 0.18)"};
`;

const UsageFill = styled.span<{
    $ratio: number;
    $tone: string;
    $radius?: number;
    $duration?: number;
    $floor?: number;
}>`
    display: block;
    width: ${({$ratio, $floor}) => {
        const percent = Math.min(Math.max($ratio, 0), 1) * 100;

        return $floor ? `max(${percent}%, ${$floor}px)` : `${percent}%`;
    }};
    height: 100%;
    border-radius: ${({$radius}) => $radius ?? 2}px;
    background: ${({$tone}) => $tone};
    /* A refreshed figure slides to its new length instead of snapping, so the bar reads as the
       same bar getting longer or shorter rather than a different one being drawn. */
    transition: ${({$duration}) => $duration ? `width ${$duration}ms ease` : "none"};
`;

/**
 * How much of a total is taken, drawn as a thin bar: a drive in the sidebar, the same drive on the
 * overview page, a folder's size in the properties dialog and the memory gauge in the settings
 * page. The track and the fill are one element to the site, so no caller can draw the two halves
 * at different heights.
 */
export function UsageBar({ratio, tone, height, radius, track, width, duration, floor, className, ...rest}: UsageBarProps) {
    return (
        <UsageTrack
            $height={height}
            $radius={radius}
            $track={track}
            $width={width}
            className={className}
            {...rest}
        >
            <UsageFill $duration={duration} $floor={floor} $radius={radius} $ratio={ratio} $tone={tone}/>
        </UsageTrack>
    );
}

/* ---------------------------------------------------------------------- pills */

/** The colour families a filled marker is drawn in. */
export type PillTone = "accent" | "amber" | "danger" | "violet";

const pillLook: Record<PillTone, { border: string; tint: string; ink: string }> = {
    accent: {border: "rgba(var(--accent-rgb), 0.4)", tint: "rgba(var(--accent-rgb), 0.14)", ink: "var(--accent-primary)"},
    amber: {border: "rgba(251, 191, 36, 0.5)", tint: "rgba(251, 191, 36, 0.15)", ink: "#fbbf24"},
    danger: {border: "rgba(248, 113, 113, 0.5)", tint: "rgba(248, 113, 113, 0.16)", ink: "#f87171"},
    violet: {border: "rgba(167, 139, 250, 0.5)", tint: "rgba(167, 139, 250, 0.15)", ink: "#a78bfa"}
};

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
    /** Which colour family the marker is drawn in. */
    tone: PillTone;
    /** The room between a mark and the word beside it, in pixels. */
    gap?: number;
}

const PillShape = styled.span<{ $tone: PillTone; $gap?: number }>`
    display: inline-flex;
    align-items: center;
    gap: ${({$gap}) => $gap ?? 3}px;
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$tone}) => pillLook[$tone].border};
    border-radius: 999px;
    background: ${({$tone}) => pillLook[$tone].tint};
    color: ${({$tone}) => pillLook[$tone].ink};
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
`;

/**
 * A filled marker on a row or a tile: an encrypted archive, a row an operation is changing, a
 * folder that is a repository root, a row the user cut. It is deliberately loud and small, so it
 * is read before the name beside it.
 */
export function Pill({tone, gap, className, ...rest}: PillProps) {
    return <PillShape $gap={gap} $tone={tone} className={className} {...rest}/>;
}

/** The colour families a quiet tag is drawn in, including the tray's own count. */
export type TagTone = "muted" | "amber" | "count";

const tagLook: Record<TagTone, { border: string; tint: string; ink: string }> = {
    muted: {border: "rgba(148, 163, 184, 0.4)", tint: "rgba(148, 163, 184, 0.12)", ink: "var(--text-muted)"},
    amber: {border: "rgba(251, 191, 36, 0.35)", tint: "rgba(251, 191, 36, 0.12)", ink: "#fcd34d"},
    count: {border: "rgba(var(--accent-rgb), 0.4)", tint: "rgba(var(--accent-rgb), 0.16)", ink: "var(--text-secondary)"}
};

export interface MetaTagProps extends HTMLAttributes<HTMLSpanElement> {
    /** The colour family of the tag; a quiet grey when it is left out. */
    tone?: TagTone;
    /** A tinted background instead of a border, for a count or a state that hugs its number. */
    filled?: boolean;
    /** The size of the tag's word, in pixels. */
    size?: number;
    /** The padding around that word. */
    padding?: string;
}

const MetaTagShape = styled.span<{
    $tone?: TagTone;
    $filled?: boolean;
    $size?: number;
    $padding?: string;
}>`
    flex-shrink: 0;
    padding: ${({$padding}) => $padding ?? "1px 6px"};
    border: ${({$filled, $tone}) => $filled ? "0" : `1px solid ${tagLook[$tone ?? "muted"].border}`};
    border-radius: 999px;
    background: ${({$filled, $tone}) => $filled ? tagLook[$tone ?? "muted"].tint : "transparent"};
    color: ${({$tone}) => tagLook[$tone ?? "muted"].ink};
    font-family: var(--font-mono);
    font-size: ${({$size}) => $size ?? 9}px;
    font-weight: 400;
    letter-spacing: 0.04em;
    /* A tag keeps its own case inside the uppercase headers it often sits in, so a word reads as
       a word and not as a shouted label. */
    text-transform: none;
    white-space: nowrap;
`;

/**
 * A quiet tag: the mark that a setting applies to every folder, the tag the recycle bin keeps on
 * a deleted entry, the number of items in the file tray. It says something without competing with
 * the name it sits beside, which is why it is smaller and never uppercase.
 */
export function MetaTag({tone, filled, size, padding, className, ...rest}: MetaTagProps) {
    return (
        <MetaTagShape
            $filled={filled}
            $padding={padding}
            $size={size}
            $tone={tone}
            className={className}
            {...rest}
        />
    );
}

/* -------------------------------------------------------------- section label */

/**
 * The small uppercase label above a group: a section of the settings page, the caption over a
 * grid of tiles, the title of a panel. The element it sits on differs — a heading in the grid, a
 * caption elsewhere — so the look is a fragment the site applies to its own element.
 */
export const sectionLabel = css`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`;

const SectionLabelText = styled.span`${sectionLabel}`;

/** The same label as a plain span, for the sites whose label is not a heading. */
export function SectionLabel({className, ...rest}: HTMLAttributes<HTMLSpanElement>) {
    return <SectionLabelText className={className} {...rest}/>;
}

/* --------------------------------------------------------------------- notice */

export interface NoticeProps extends HTMLAttributes<HTMLParagraphElement> {
    /** The room inside the banner; it follows the space the notice sits in. */
    padding?: string;
    /** The size of the notice's word, in pixels. */
    size?: number;
    /** The leading between its lines. */
    lineHeight?: number;
}

const NoticeBanner = styled.p<{ $padding?: string; $size?: number; $lineHeight?: number }>`
    padding: ${({$padding}) => $padding ?? "8px 10px"};
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: ${({$size}) => $size ?? 12}px;
    line-height: ${({$lineHeight}) => $lineHeight ?? "inherit"};
    color: #fcd34d;
`;

/**
 * A consequence the user should read before going on: an amber banner inside a page, not a quiet
 * footnote. The padding follows the room the notice sits in.
 */
export function Notice({padding, size, lineHeight, className, ...rest}: NoticeProps) {
    return <NoticeBanner $lineHeight={lineHeight} $padding={padding} $size={size} className={className} {...rest}/>;
}
