import {
    type TransitionEvent as ReactTransitionEvent,
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from "react";
import {useDragResize} from "./dragResize";
import {reducedMotion} from "./motion";

/** The height the picture strip starts at, and the one a double-click on the divider brings back. */
export const DefaultStripHeight = 190;
export const MinStripHeight = 120;

/** The strip's open and close move, shared with the divider that sits above it. */
export const StripMotionDuration = 180;
export const StripMotionEasing = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Keeps the strip mounted through its closing move so the card can shrink to nothing instead of
 * vanishing. It mounts collapsed and expands on the next frame for the opening move, and reverses
 * from wherever it is when the toggle is pressed again.
 */
export function useStripPresence(open: boolean) {
    const [mounted, setMounted] = useState(open);
    const [expanded, setExpanded] = useState(open);
    const [animating, setAnimating] = useState(false);
    const mountedRef = useRef(open);
    const openRef = useRef(open);
    const frameRef = useRef(0);
    const timerRef = useRef<number | undefined>(undefined);
    const finishRef = useRef<() => void>(() => undefined);
    openRef.current = open;

    const clearFallback = () => {
        if (timerRef.current !== undefined) {
            window.clearTimeout(timerRef.current);
            timerRef.current = undefined;
        }
    };
    const finish = () => {
        clearFallback();
        if (openRef.current) return;
        mountedRef.current = false;
        setMounted(false);
        setAnimating(false);
    };

    useLayoutEffect(() => {
        if (frameRef.current !== 0) {
            cancelAnimationFrame(frameRef.current);
            frameRef.current = 0;
        }
        clearFallback();

        if (open) {
            if (!mountedRef.current) {
                mountedRef.current = true;
                setMounted(true);
                setExpanded(false);
                if (reducedMotion()) {
                    setExpanded(true);
                    setAnimating(false);
                    return;
                }
                setAnimating(true);
                // Two frames let the collapsed card paint once before its height moves, so the
                // browser has a starting value to transition from instead of snapping open.
                frameRef.current = requestAnimationFrame(() => {
                    frameRef.current = requestAnimationFrame(() => {
                        frameRef.current = 0;
                        if (!openRef.current) return;
                        setExpanded(true);
                        timerRef.current = window.setTimeout(() => {
                            timerRef.current = undefined;
                            setAnimating(false);
                        }, StripMotionDuration + 100);
                    });
                });
                return;
            }

            setExpanded(true);
            if (reducedMotion()) {
                setAnimating(false);
                return;
            }
            setAnimating(true);
            timerRef.current = window.setTimeout(() => {
                timerRef.current = undefined;
                setAnimating(false);
            }, StripMotionDuration + 100);
            return;
        }

        setExpanded(false);
        if (!mountedRef.current) {
            setAnimating(false);
            return;
        }
        if (reducedMotion()) {
            mountedRef.current = false;
            setMounted(false);
            setAnimating(false);
            return;
        }
        setAnimating(true);
        finishRef.current = finish;
        // The strip's height transition ends the close; the timer is the fallback for a frame
        // that never reports it (hidden tab, cancelled transition).
        timerRef.current = window.setTimeout(finish, StripMotionDuration + 100);
    }, [open]);

    useEffect(() => () => {
        if (frameRef.current !== 0) cancelAnimationFrame(frameRef.current);
        if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    }, []);

    const onTransitionEnd = useCallback((event: ReactTransitionEvent) => {
        if (event.propertyName !== "height") return;

        if (openRef.current) {
            clearFallback();
            setAnimating(false);
            return;
        }
        finishRef.current();
    }, []);

    return {mounted, expanded, animating, onTransitionEnd};
}

/**
 * The picture strip under a list: how tall it is, the drag that changes it, and the double-click
 * that resets it. The folder list and the recycle bin draw the same strip, so they share the whole
 * piece — the bounds, the inverted drag (pulling the divider up makes the strip taller) and the
 * setting that remembers the result.
 */
export function useImageStrip(stored: number, onStored?: (height: number) => void) {
    const [height, setHeight] = useState(stored);

    // The height belongs to a shared setting, so a change made by another list reaches this one.
    useEffect(() => {
        setHeight(stored);
    }, [stored]);

    const drag = useDragResize({
        axis: "y",
        inverted: true,
        min: MinStripHeight,
        max: Math.max(MinStripHeight, Math.round(window.innerHeight * 0.7)),
        value: height,
        onChange: setHeight,
        onCommit: onStored,
    });

    const reset = () => {
        setHeight(DefaultStripHeight);
        onStored?.(DefaultStripHeight);
    };

    return {...drag, height, reset};
}
