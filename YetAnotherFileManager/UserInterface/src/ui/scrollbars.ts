/**
 * Shows a scrollbar only while it is in use.
 *
 * This used to be a stylesheet rule, `*:hover::-webkit-scrollbar-thumb`, and it painted wrong in
 * the one engine that matters here: Chromium does not repaint a scrollbar pseudo-element for a
 * hover change on its own, so the thumb stayed on screen after the pointer had left, and hovering
 * the bar's own gutter revealed nothing. A class toggled from script is a style change on the
 * element itself, which the engine does repaint. `globals.scss` holds the rules that read it.
 */

/** The class the stylesheet paints the thumb for. */
const ACTIVE = "yafm-scroll-active";

/** How long one scroll keeps the bar up after the last movement, in milliseconds. */
const HOLD = 700;

/** Overflow values that give an element a scrollbar of its own. */
const SCROLLING = new Set(["auto", "scroll", "overlay"]);

declare global {
    interface Window {
        /**
         * Set once the controller is running. It lives on the window rather than in this module
         * because a hot reload re-evaluates the module while the page stays: a second set of
         * document listeners would then fight the first over the same class.
         */
        yafmScrollbarsInstalled?: boolean;
    }
}

/** Whether the element has more content than it can show, which is the only reason to want a bar. */
function overflows(element: Element): element is HTMLElement {
    // A pixel of slack: fractional layout heights round to a whole client size, and an element that
    // cannot move by two pixels has nothing a bar could express.
    return element instanceof HTMLElement
        && (element.scrollHeight > element.clientHeight + 1 || element.scrollWidth > element.clientWidth + 1);
}

/** Whether the element scrolls on purpose, rather than merely clipping its content. */
function scrolls(element: Element): element is HTMLElement {
    if (!overflows(element)) return false;

    const style = getComputedStyle(element);
    return SCROLLING.has(style.overflowY) || SCROLLING.has(style.overflowX);
}

/**
 * The scroller the pointer is really over: the nearest one upwards from the target. A list inside a
 * scrolling pane therefore reveals the list's bar and not both at once, which is what makes a
 * single thumb read as a hint instead of a pair of bars sliding out together.
 */
function nearestScroller(target: EventTarget | null): HTMLElement | null {
    const start = target instanceof Element
        ? target
        : target instanceof Node
            ? target.parentElement
            : null;

    for (let node: Element | null = start; node !== null; node = node.parentElement) {
        if (scrolls(node)) return node;
    }

    return null;
}

/**
 * Installs the pointer and scroll handling once per page. Calling it again, including from a
 * re-evaluated module after a hot reload, does nothing.
 */
export function installScrollbars() {
    if (window.yafmScrollbarsInstalled) return;

    window.yafmScrollbarsInstalled = true;

    /** The element that currently carries the class; at most one, ever. */
    let active: HTMLElement | null = null;
    /** The scroller the pointer is resting on, which owns the class for as long as it does. */
    let hovered: HTMLElement | null = null;
    let timer = 0;

    /** Paints the bar and drops it from whatever carried it before: two thumbs is noise. */
    const show = (element: HTMLElement) => {
        if (active === element) return;

        if (active !== null) active.classList.remove(ACTIVE);

        element.classList.add(ACTIVE);
        active = element;
    };

    /** Takes the class off, whether the pointer left or the scroll settled. */
    const release = (element: Element) => {
        if (hovered === element) hovered = null;

        // A pending countdown belongs to the class this release is removing, so it goes with it.
        if (active === element) {
            element.classList.remove(ACTIVE);
            active = null;
            window.clearTimeout(timer);
        }
    };

    /**
     * Shows the bar for a scroll and hides it again after the movement stops. A wheel or a key
     * scroll leaves the pointer where it was, so the countdown is the only thing that ends it.
     */
    const flash = (element: HTMLElement) => {
        // The pointer is resting on a different scroller: this one only moved because the wheel ran
        // past its end and chained into an outer element, and the bar the user is looking at is the
        // one under the pointer. Taking the class off it here would snatch a thumb out from under
        // the cursor mid-scroll.
        if (hovered !== null && hovered !== element) return;

        show(element);
        window.clearTimeout(timer);

        timer = window.setTimeout(() => {
            // The pointer has since settled on this scroller: hover owns the class from here, and
            // the bar stays until the pointer leaves.
            if (active === element && hovered !== element) release(element);
        }, HOLD);
    };

    const onPointerOver = (event: PointerEvent) => {
        const element = nearestScroller(event.target);

        if (element === null) {
            // Nothing scrolls under the pointer. Whatever is still painted was not under the pointer
            // to begin with, so it gets the countdown instead of staying up until some later event.
            hovered = null;
            if (active !== null) flash(active);
            return;
        }

        hovered = element;
        show(element);
    };

    const onPointerOut = (event: PointerEvent) => {
        if (!(event.target instanceof Element)) return;

        // pointerout is dispatched at the element the pointer left and then bubbles, so the scroller
        // that owns the class does not get an event with itself as the target. The ancestors that
        // were actually left are walked here instead.
        const into = event.relatedTarget instanceof Node ? event.relatedTarget : null;

        for (let node: Element | null = event.target; node !== null; node = node.parentElement) {
            // The pointer moved into this element or below it, so it has not left it at all; every
            // ancestor further up contains it as well.
            if (into !== null && node.contains(into)) break;

            release(node);
        }
    };

    const onScroll = (event: Event) => {
        // Scroll does not bubble, so the listener is installed in the capture phase and the target
        // is always the element that moved. Only a scroll container fires it, so the overflow
        // properties need no second look; the size check still skips an element that cannot move.
        if (!(event.target instanceof HTMLElement) || !overflows(event.target)) return;

        flash(event.target);
    };

    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("pointerout", onPointerOut, true);
    document.addEventListener("scroll", onScroll, true);
}
