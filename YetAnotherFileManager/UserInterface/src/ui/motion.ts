import {css, keyframes} from "styled-components";

/**
 * Shared motion. Surfaces that float above the window pop, pages slide in, and side panels come
 * from the edge they live on. Keeping the curves in one place is what stops every component from
 * inventing its own timing; `globals.scss` collapses all of it when the OS asks for reduced motion.
 */

/** Menus, dialogs, the tray: a short drop with a little scale. */
export const popIn = keyframes`
    from {
        opacity: 0;
        transform: translateY(-6px) scale(0.98);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
`;

/** A menu that grows out of its trigger instead of dropping from above. */
export const menuIn = keyframes`
    from {
        opacity: 0;
        transform: translateY(-4px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
`;

/** A page replacing another one inside the same window. */
export const pageIn = keyframes`
    from {
        opacity: 0;
        transform: translateY(7px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`;

/** A panel that lives on the right edge. */
export const slideInRight = keyframes`
    from {
        opacity: 0;
        transform: translateX(14px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
`;

/** A bar that drops over the content, such as the find bar. */
export const slideDown = keyframes`
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`;

/** The title bar's floating panels, such as the status center and the history. */
export const panelIn = keyframes`
    from {
        opacity: 0;
        transform: translateY(-6px) scale(0.985);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
`;

/** Backdrops behind dialogs. */
export const fadeIn = keyframes`
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
`;

/** The divider between split panes, growing out of the middle without moving either pane. */
export const splitLineIn = keyframes`
    from {
        opacity: 0;
        transform: scaleY(0);
    }
    to {
        opacity: 1;
        transform: scaleY(1);
    }
`;

/** The divider's line folding away with the pane it separated. */
export const splitLineOut = keyframes`
    from {
        opacity: 1;
        transform: scaleY(1);
    }
    to {
        opacity: 0;
        transform: scaleY(0);
    }
`;

/**
 * One split toggle is one gesture: the arriving pane, the two halves growing into their ratio and
 * the divider's line all move over the same duration with the same curve. The closing state is
 * timed in script, so the number has to be readable from there too.
 */
export const splitMotionDuration = 200;
export const splitMotionEasing = "cubic-bezier(0.22, 1, 0.36, 1)";

export const splitLineOutStyle = css`animation: ${splitLineOut} ${splitMotionDuration}ms ${splitMotionEasing} forwards;`;

/**
 * The pane's own move in and out, written as a transition on the geometry it holds and on the way
 * it sits in that geometry. A transition reverses from wherever the pane is when the toggle is
 * pressed again, which an animation can only restart from its first frame.
 */
export const splitPaneStyle = css`transition:
    flex-grow ${splitMotionDuration}ms ${splitMotionEasing},
    opacity ${splitMotionDuration}ms ${splitMotionEasing},
    transform ${splitMotionDuration}ms ${splitMotionEasing};`;

/** The far end of that transition: the pane folded into the edge it belongs to. */
export const splitFoldedStyle = css`
    opacity: 0;
    transform: translateX(18px);
`;

/**
 * The OS setting, read when the toggle starts: a split that still waited for its closing timer
 * would keep the pane on screen after the stylesheet has already collapsed the move.
 */
export function reducedMotion(): boolean {
    return typeof window.matchMedia === "function"
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const popInStyle = css`animation: ${popIn} 150ms cubic-bezier(0.22, 1, 0.36, 1);`;
export const menuInStyle = css`animation: ${menuIn} 130ms cubic-bezier(0.22, 1, 0.36, 1);`;
export const pageInStyle = css`animation: ${pageIn} 180ms cubic-bezier(0.22, 1, 0.36, 1);`;
export const slideInRightStyle = css`animation: ${slideInRight} 190ms cubic-bezier(0.22, 1, 0.36, 1);`;
export const slideDownStyle = css`animation: ${slideDown} 150ms cubic-bezier(0.22, 1, 0.36, 1);`;
export const panelInStyle = css`animation: ${panelIn} 150ms cubic-bezier(0.22, 1, 0.36, 1);`;
export const fadeInStyle = css`animation: ${fadeIn} 140ms ease-out;`;
/** The split's line is part of the same toggle, so it borrows that duration rather than its own. */
export const splitLineInStyle = css`animation: ${splitLineIn} ${splitMotionDuration}ms ${splitMotionEasing};`;
