import {type RefObject, useEffect, useRef} from "react";

/**
 * What it means to click away from a floating panel. Every panel and popover in the interface
 * listened for the same events and decided the same way; the copies had drifted enough that a
 * panel drawn in a portal closed on a scroll and its neighbour did not, so the rule lives here.
 *
 * Only the ref, the close callback and the differences are passed in: a panel that sits under its
 * trigger needs nothing but the two, and a menu that is portalled to the body names the attribute
 * that marks it instead.
 */
export interface DismissOptions {
    /** Watches only while the panel is open, so a closed panel keeps no listeners on the window. */
    enabled?: boolean;
    /**
     * Selectors of elements that belong to the panel although they sit outside its ref, such as a
     * list drawn in a portal. The button that opened the panel is covered by the ref itself.
     */
    keep?: string[];
    /** Closes on Escape as well, for panels with nothing to confirm. */
    escape?: boolean;
    /** Closes when the page behind the panel moves, which would leave it pointing at nothing. */
    scroll?: boolean;
    /** Closes when the window changes size; a panel placed by its anchor cannot follow it. */
    resize?: boolean;
    /** Listens before the event reaches the element, for panels whose trigger swallows it. */
    capture?: boolean;
}

/**
 * Closes a floating panel when the pointer goes down outside it, and when the window loses focus.
 * Escape, scrolling and resizing are added on request, because a title-bar panel may stay open
 * while the page scrolls under it and a menu may not.
 */
export function useDismissable(
    ref: RefObject<HTMLElement | null> | null,
    onClose: () => void,
    {enabled = true, keep = [], escape = false, scroll = false, resize = false, capture = false}: DismissOptions = {},
) {
    // The callback is a new function on most renders, and re-registering the listeners each time
    // would drop whatever event arrives between the two passes; the latest one is kept here and
    // the listeners themselves stay where they are.
    const close = useRef(onClose);
    useEffect(() => {
        close.current = onClose;
    }, [onClose]);

    // A selector list is a new array on every call, and only a different list is worth re-running.
    const keepKey = keep.join(" ");

    useEffect(() => {
        if (!enabled) return;

        /** Whether the event happened somewhere the panel may keep open. */
        const outside = (target: EventTarget | null) => {
            if (!(target instanceof Node)) return false;

            if (ref?.current?.contains(target)) return false;

            const element = target instanceof Element ? target : target.parentElement;
            return !keepKey.split(" ").some((selector) => selector.length > 0 && element?.closest(selector));
        };

        const dismiss = () => close.current();
        const onPointer = (event: PointerEvent) => {
            if (outside(event.target)) dismiss();
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") dismiss();
        };
        // A panel whose own list scrolls is not being dismissed by the page moving under it.
        const onScroll = (event: Event) => {
            if (outside(event.target)) dismiss();
        };

        window.addEventListener("pointerdown", onPointer, capture);
        window.addEventListener("blur", dismiss);
        if (escape) window.addEventListener("keydown", onKey, capture);
        if (scroll) window.addEventListener("scroll", onScroll, true);
        if (resize) window.addEventListener("resize", dismiss);

        return () => {
            window.removeEventListener("pointerdown", onPointer, capture);
            window.removeEventListener("blur", dismiss);
            window.removeEventListener("keydown", onKey, capture);
            window.removeEventListener("scroll", onScroll, true);
            window.removeEventListener("resize", dismiss);
        };
    }, [enabled, keepKey, escape, scroll, resize, capture, ref]);
}
