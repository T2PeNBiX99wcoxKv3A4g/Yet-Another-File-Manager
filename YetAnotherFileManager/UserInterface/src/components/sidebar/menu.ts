import type {KeyboardEvent, MouseEvent} from "react";
import type {PathMenuEvent} from "./context";

const isContextMenuKey = (event: KeyboardEvent) =>
    event.key === "ContextMenu" || (event.shiftKey && event.key === "F10");

/** Mouse right-click and the ContextMenu key / Shift+F10 share the same menu builder. */
export function menuTrigger(open: (event: PathMenuEvent) => void) {
    return {
        onContextMenu: (event: MouseEvent<HTMLElement>) => open(event),
        onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
            if (isContextMenuKey(event)) open(event);
        },
    };
}

/** A pointer menu opens at the cursor; a keyboard one opens at the focused entry. */
export function menuPoint(event: PathMenuEvent) {
    event.preventDefault();
    event.stopPropagation();

    if ("clientX" in event)
        return {x: event.clientX, y: event.clientY};

    const rect = event.currentTarget.getBoundingClientRect();
    return {x: rect.left + 8, y: rect.bottom};
}
