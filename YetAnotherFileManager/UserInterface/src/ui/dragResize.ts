import {type PointerEvent as ReactPointerEvent, useEffect, useRef, useState} from "react";

/** What a drag changes: one value that the pointer pushes between a floor and a ceiling. */
export interface DragResizeOptions {
    /** The pointer axis the drag follows; movement on the other one is ignored. */
    axis: "x" | "y";
    /** True when moving the pointer backwards — up or left — makes the value larger. */
    inverted?: boolean;
    min: number;
    max: number;
    /** The value the drag starts from. */
    value: number;
    onChange: (value: number) => void;
    /** The value the drag ended on, for whoever remembers it; called once, on release. */
    onCommit?: (value: number) => void;
}

/** The pointer handlers a resizable divider puts on its own element. */
export interface DragResizeHandlers {
    /** True while a drag is active, so a value being pushed can skip its easing. */
    dragging: boolean;
    onPointerDown: (event: ReactPointerEvent<Element>) => void;
    onPointerMove: (event: ReactPointerEvent<Element>) => void;
    onPointerUp: (event: ReactPointerEvent<Element>) => void;
    onPointerCancel: (event: ReactPointerEvent<Element>) => void;
}

interface ActiveDrag {
    start: number;
    value: number;
    reached: number;
    applied: number;
    frame: number;
}

/**
 * One drag of a divider: the divider follows the pointer, clamped to its bounds, and reports the
 * value it stopped on. The value reached is kept in a ref as well, because a release can arrive
 * before React has re-rendered the last move, and what gets remembered has to be what the user saw.
 * Moves are coalesced to one change per animation frame so a high-rate pointer does not re-render
 * the window several times between paints.
 */
export function useDragResize({
                                 axis,
                                 inverted = false,
                                 min,
                                 max,
                                 value,
                                 onChange,
                                 onCommit,
                             }: DragResizeOptions): DragResizeHandlers {
    const drag = useRef<ActiveDrag | null>(null);
    const [dragging, setDragging] = useState(false);
    // The callbacks can change between renders while a drag is running; frame callbacks read the latest.
    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;
    const onCommitRef = useRef(onCommit);
    onCommitRef.current = onCommit;

    useEffect(() => () => {
        const active = drag.current;
        if (active && active.frame !== 0) cancelAnimationFrame(active.frame);
        drag.current = null;
    }, []);

    const apply = (active: ActiveDrag) => {
        active.frame = 0;
        if (active.applied === active.reached) return;

        active.applied = active.reached;
        onChangeRef.current(active.reached);
    };

    const onPointerDown = (event: ReactPointerEvent<Element>) => {
        const previous = drag.current;
        if (previous && previous.frame !== 0) cancelAnimationFrame(previous.frame);

        drag.current = {
            start: axis === "x" ? event.clientX : event.clientY,
            value,
            reached: value,
            applied: value,
            frame: 0,
        };
        setDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: ReactPointerEvent<Element>) => {
        const active = drag.current;
        if (!active) return;

        const moved = (axis === "x" ? event.clientX : event.clientY) - active.start;
        active.reached = Math.min(max, Math.max(min, active.value + (inverted ? -moved : moved)));

        if (active.frame === 0)
            active.frame = requestAnimationFrame(() => apply(active));
    };

    const release = (event: ReactPointerEvent<Element>, commit: boolean) => {
        const active = drag.current;
        if (!active) return;

        drag.current = null;
        setDragging(false);
        if (active.frame !== 0) {
            cancelAnimationFrame(active.frame);
            active.frame = 0;
        }

        // A cancelled drag still lands where the last move put it, it just is not remembered.
        if (active.applied !== active.reached) {
            active.applied = active.reached;
            onChangeRef.current(active.reached);
        }

        event.currentTarget.releasePointerCapture(event.pointerId);

        // A press that never moved the divider is not a resize, so it is not worth remembering.
        if (commit && active.reached !== active.value) onCommitRef.current?.(active.reached);
    };

    return {
        dragging,
        onPointerDown,
        onPointerMove,
        onPointerUp: (event) => release(event, true),
        // A cancelled drag — the window lost the pointer — is dropped without remembering it.
        onPointerCancel: (event) => release(event, false),
    };
}
