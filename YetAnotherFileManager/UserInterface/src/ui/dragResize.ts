import {type PointerEvent as ReactPointerEvent, useRef} from "react";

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
    onPointerDown: (event: ReactPointerEvent<Element>) => void;
    onPointerMove: (event: ReactPointerEvent<Element>) => void;
    onPointerUp: (event: ReactPointerEvent<Element>) => void;
    onPointerCancel: (event: ReactPointerEvent<Element>) => void;
}

/**
 * One drag of a divider: the divider follows the pointer, clamped to its bounds, and reports the
 * value it stopped on. The value reached is kept in a ref as well, because a release can arrive
 * before React has re-rendered the last move, and what gets remembered has to be what the user saw.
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
    const drag = useRef<{ start: number; value: number; reached: number } | null>(null);

    const onPointerDown = (event: ReactPointerEvent<Element>) => {
        drag.current = {start: axis === "x" ? event.clientX : event.clientY, value, reached: value};
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: ReactPointerEvent<Element>) => {
        const active = drag.current;
        if (!active) return;

        const moved = (axis === "x" ? event.clientX : event.clientY) - active.start;
        const next = Math.min(max, Math.max(min, active.value + (inverted ? -moved : moved)));

        active.reached = next;
        onChange(next);
    };

    const release = (event: ReactPointerEvent<Element>, commit: boolean) => {
        const active = drag.current;
        if (!active) return;

        drag.current = null;
        event.currentTarget.releasePointerCapture(event.pointerId);

        // A press that never moved the divider is not a resize, so it is not worth remembering.
        if (commit && active.reached !== active.value) onCommit?.(active.reached);
    };

    return {
        onPointerDown,
        onPointerMove,
        onPointerUp: (event) => release(event, true),
        // A cancelled drag — the window lost the pointer — is dropped without remembering it.
        onPointerCancel: (event) => release(event, false),
    };
}
