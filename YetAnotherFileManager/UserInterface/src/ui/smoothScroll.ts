/**
 * Eases a scroller's offset towards where a wheel asked it to go.
 *
 * `scroll-behavior: smooth` in `src/globals.scss` only reaches offsets written by script, by the
 * keyboard and by `scrollIntoView`: the engine applies a wheel notch itself, before any script is
 * asked, so the notch stays one hard jump and the setting looks like it does nothing. This module
 * takes the notch over. One capture-phase wheel listener on the window finds the innermost scroller
 * under the pointer that still has room in the wheel's direction, stops the engine's jump, and
 * eases that scroller towards the asked offset over the next frames.
 *
 * Three rules keep it out of the app's way:
 * - No scroller with room means no `preventDefault`, so a wheel at the end of a list chains into
 *   the page or the parent exactly as the engine would have done it.
 * - Any other movement of the same scroller — a drag of the overlay thumb, a key, a
 *   `scrollIntoView` — ends the glide, because the target it was following is not where the user
 *   is going any more.
 * - Every frame is written with `behavior: "instant"`, which beats the stylesheet's rule for that
 *   one call. The element keeps its own smooth behaviour for the keyboard and for `scrollIntoView`,
 *   and a read-back returns the offset this module just wrote instead of an engine animation
 *   halfway there. A frame that eased itself a second time would double the curve.
 *
 * The overlay thumb of `src/ui/scrollbars.ts` has no scroller above it, so its wheel is passed on
 * by hand; that goes through `smoothScrollBy` as well, and nothing else starts a glide. Keyboard
 * paging (`PageUp`/`PageDown`/`Home`/`End`) is not touched here and stays native.
 */

/** How long one wheel notch takes to reach its target, as an exponential approach time constant. */
const TAU_NOTCH = 110;

/**
 * The same for a trackpad, which is a different gesture: it reports small pixel deltas every frame,
 * so the offset only has to catch up with a movement that is already continuous. The notch constant
 * would trail the fingers by a tenth of a second, which reads as lag; a shorter one keeps the
 * content under the fingers without ever turning a delta into a jump.
 */
const TAU_TRACKPAD = 55;

/** A jump to an absolute offset: half the notch constant, so it only takes half as long. */
const TAU_JUMP = 55;

/** The largest pixel delta still read as a trackpad's fine-grained stream rather than a notch. */
const TRACKPAD_STEP = 24;

/** A line of text when the engine reports `line-height: normal`, which parses to no length. */
const FALLBACK_LINE = 16;

/** How far from its target a glide lands, in pixels. */
const SETTLED = 0.5;

/**
 * How far a scroller may differ from the offset this module wrote last before the move counts as
 * somebody else's. A write is not always stored exactly as asked (engines round to device pixels),
 * so only a real jump — a drag, a key, a `scrollIntoView` — passes this.
 */
const DRIFT = 2;

const REDUCED = "(prefers-reduced-motion: reduce)";

/** Overflow values that give an element a scrollbar of its own. */
const SCROLLING = new Set(["auto", "scroll", "overlay"]);

const AXES = ["x", "y"] as const;

type Axis = (typeof AXES)[number];

/** One axis of a glide. */
interface Leg {
    /** Where the axis is going, in the element's own scroll coordinates. */
    target: number;
    /** The offset this module wrote last, which is what a foreign move is measured against. */
    written: number;
    /** Whether this axis still has to move. */
    moving: boolean;
}

/** The offset a scroller is being eased through, and the frame that is doing it. */
interface Glide {
    /** The frame waiting to run, or zero while the glide is stopped. */
    frame: number;
    /** When the last frame ran, in `performance.now()` milliseconds. */
    at: number;
    /** The approach constant of the latest delta. */
    tau: number;
    x: Leg;
    y: Leg;
}

/**
 * Everything this module owns.
 *
 * It lives on the window rather than in this module because a hot reload re-evaluates the module
 * while the page stays: a fresh map would not know about the glide the old one is still running,
 * and a second glide on the same scroller would apply every notch twice.
 */
interface Controller {
    install(): void;
    by(element: HTMLElement, deltaX: number, deltaY: number, mode: number): void;
    to(element: HTMLElement, top: number): void;
    cancel(element?: HTMLElement): void;
}

declare global {
    interface Window {
        yafmSmoothScroll?: Controller;
    }
}

const read = (element: HTMLElement, axis: Axis) => axis === "y" ? element.scrollTop : element.scrollLeft;

/**
 * Writes one axis, at once. `behavior: "instant"` wins over the stylesheet's `scroll-behavior:
 * smooth` for this one call, so the glide is the only easing on the offset and the next frame reads
 * back what this one wrote. The other axis is left where it is, which is what the option means when
 * it is not given.
 */
function write(element: HTMLElement, axis: Axis, offset: number) {
    if (axis === "y") element.scrollTo({top: offset, behavior: "instant"});
    else element.scrollTo({left: offset, behavior: "instant"});
}

/** How far a scroller can still move on that axis. */
const rangeOf = (element: HTMLElement, axis: Axis) => Math.max(0, axis === "y"
    ? element.scrollHeight - element.clientHeight
    : element.scrollWidth - element.clientWidth);

/**
 * Whether the wheel can move this element on that axis: it owns a scrollbar there, it really
 * overflows, and it still has room in the direction the wheel is turning. The one pixel of slack is
 * the same one the overlay uses, because fractional layout rounds to whole client sizes.
 */
function movable(element: HTMLElement, style: CSSStyleDeclaration, axis: Axis, delta: number): boolean {
    if (delta === 0) return false;

    const vertical = axis === "y";
    if (!SCROLLING.has(vertical ? style.overflowY : style.overflowX)) return false;

    const size = vertical ? element.clientHeight : element.clientWidth;
    const content = vertical ? element.scrollHeight : element.scrollWidth;
    if (content <= size + 1) return false;

    return delta > 0 ? read(element, axis) < content - size - 1 : read(element, axis) > 1;
}

/**
 * The innermost ancestor of `hit` that can take (part of) this wheel, with the amounts it can
 * actually use. An element with room on one axis only takes that axis, so a diagonal wheel does not
 * push content sideways on a scroller that has nowhere to put it.
 */
function scrollerFor(hit: Element | null, deltaX: number, deltaY: number) {
    for (let node = hit; node !== null; node = node.parentElement) {
        if (!(node instanceof HTMLElement)) continue;

        // The cheap test first: most ancestors of a wheel have nothing to scroll at all, and a
        // computed style per one of them, per wheel event, is the expensive way to learn that.
        if (node.scrollHeight <= node.clientHeight + 1 && node.scrollWidth <= node.clientWidth + 1)
            continue;

        const style = getComputedStyle(node);
        const y = movable(node, style, "y", deltaY);
        const x = movable(node, style, "x", deltaX);

        if (x || y) return {element: node, deltaX: x ? deltaX : 0, deltaY: y ? deltaY : 0};
    }

    return null;
}

/** The delta in pixels, from whichever unit the engine reported it in. */
function toPixels(element: HTMLElement, deltaX: number, deltaY: number, mode: number) {
    if (mode === WheelEvent.DOM_DELTA_LINE) {
        const line = Number.parseFloat(getComputedStyle(element).lineHeight) || FALLBACK_LINE;

        return {x: deltaX * line, y: deltaY * line};
    }

    if (mode === WheelEvent.DOM_DELTA_PAGE)
        return {x: deltaX * element.clientWidth, y: deltaY * element.clientHeight};

    return {x: deltaX, y: deltaY};
}

function createController(): Controller {
    const glides = new Map<HTMLElement, Glide>();

    /** Whether the window listener is up; it is down while the user asked for reduced motion. */
    let attached = false;
    let watching = false;
    let query: MediaQueryList | null = null;

    const stop = (element: HTMLElement, glide: Glide) => {
        window.cancelAnimationFrame(glide.frame);
        glide.frame = 0;

        glides.delete(element);
    };

    const cancelAll = () => {
        for (const [element, glide] of glides)
            stop(element, glide);
    };

    /** Moves one axis closer to where it is going; answers whether it still has to move. */
    const advance = (element: HTMLElement, glide: Glide, axis: Axis, ease: number): boolean => {
        const leg = axis === "y" ? glide.y : glide.x;
        if (!leg.moving) return false;

        const current = read(element, axis);

        // Something else moved the scroller — a drag, a key, a `scrollIntoView` — so the target this
        // leg was following is not where the user is going any more.
        if (Math.abs(current - leg.written) > DRIFT) {
            leg.target = current;
            leg.written = current;
            leg.moving = false;
            return false;
        }

        leg.target = Math.min(Math.max(leg.target, 0), rangeOf(element, axis));

        const left = leg.target - current;

        if (Math.abs(left) < SETTLED) {
            write(element, axis, leg.target);
            leg.written = read(element, axis);
            leg.moving = false;
            return false;
        }

        write(element, axis, current + left * ease);
        leg.written = read(element, axis);

        return true;
    };

    /** Runs one frame, and waits for the next one while an axis still has to move. */
    const step = (element: HTMLElement, glide: Glide, now: number) => {
        glide.frame = 0;

        // The scroller was unmounted, or went away with the page it belonged to.
        if (!element.isConnected) {
            stop(element, glide);
            return;
        }

        // An exponential approach is right for any length of frame: a long one simply makes a bigger
        // step towards the same target. Only a zero-length one has to be kept away from the divisor.
        const dt = Math.max(1, now - glide.at);
        glide.at = now;

        const ease = 1 - Math.exp(-dt / glide.tau);

        let moving = false;
        for (const axis of AXES)
            moving = advance(element, glide, axis, ease) || moving;

        // A finished glide needs nothing put back: the stylesheet's rule was never touched.
        if (moving) glide.frame = window.requestAnimationFrame((next) => step(element, glide, next));
        else stop(element, glide);
    };

    /** Starts a glide for a scroller that has none, from the offset it really sits at. */
    const begin = (element: HTMLElement): Glide => {
        const glide: Glide = {
            frame: 0,
            at: performance.now(),
            tau: TAU_NOTCH,
            x: {target: element.scrollLeft, written: element.scrollLeft, moving: false},
            y: {target: element.scrollTop, written: element.scrollTop, moving: false},
        };

        glides.set(element, glide);

        return glide;
    };

    /**
     * Adds an amount to one axis, starting the leg from the offset the scroller is really at when it
     * was not moving, and keeping the target inside the scrollable range so a run of notches cannot
     * stock up movement the element has nowhere to put.
     */
    const add = (element: HTMLElement, glide: Glide, axis: Axis, delta: number) => {
        if (delta === 0) return;

        const leg = axis === "y" ? glide.y : glide.x;

        if (!leg.moving) {
            leg.moving = true;
            leg.target = read(element, axis);
            leg.written = leg.target;
        }

        leg.target = Math.min(Math.max(leg.target + delta, 0), rangeOf(element, axis));
    };

    const by = (element: HTMLElement, deltaX: number, deltaY: number, mode: number) => {
        const pixels = toPixels(element, deltaX, deltaY, mode);

        if (pixels.x === 0 && pixels.y === 0) return;

        // A wheel over the overlay thumb does not come through the listener, so the preference is
        // honoured here as well: it lands at once, as the stylesheet's own rule asks.
        if (query?.matches === true) {
            if (pixels.x !== 0) write(element, "x", read(element, "x") + pixels.x);
            if (pixels.y !== 0) write(element, "y", read(element, "y") + pixels.y);

            return;
        }

        const glide = glides.get(element) ?? begin(element);
        const largest = Math.max(Math.abs(pixels.x), Math.abs(pixels.y));

        // Anything counted in lines or pages is a notch by definition: only a pixel delta small
        // enough for a finger's frame-by-frame stream gets the shorter constant.
        glide.tau = mode === WheelEvent.DOM_DELTA_PIXEL && largest <= TRACKPAD_STEP
            ? TAU_TRACKPAD
            : TAU_NOTCH;

        add(element, glide, "x", pixels.x);
        add(element, glide, "y", pixels.y);

        if (glide.frame !== 0) return;

        glide.at = performance.now();
        glide.frame = window.requestAnimationFrame((now) => step(element, glide, now));
    };

    /**
     * Eases a scroller to an absolute offset. Jumps such as a search hit retarget any running glide,
     * and use the shorter trackpad constant so they stay smooth without taking half a second.
     */
    const to = (element: HTMLElement, top: number) => {
        const target = Math.min(Math.max(top, 0), rangeOf(element, "y"));

        if (query?.matches === true) {
            const running = glides.get(element);
            if (running) stop(element, running);
            write(element, "y", target);

            return;
        }

        const glide = glides.get(element) ?? begin(element);
        glide.tau = TAU_JUMP;

        const leg = glide.y;
        leg.moving = true;
        leg.target = target;
        leg.written = read(element, "y");

        if (glide.frame !== 0) return;

        glide.at = performance.now();
        glide.frame = window.requestAnimationFrame((now) => step(element, glide, now));
    };

    const cancel = (element?: HTMLElement) => {
        if (element === undefined) {
            cancelAll();
            return;
        }

        const glide = glides.get(element);
        if (glide) stop(element, glide);
    };

    /**
     * Takes over a wheel that a scroller can answer. A wheel no scroller under it can answer is left
     * alone, so the engine chains it to the page or the parent on its own.
     */
    const onWheel = (event: WheelEvent) => {
        // Ctrl is a zoom gesture (a trackpad pinch arrives as one), and an already handled wheel
        // belongs to whoever handled it, the overlay thumb above all.
        if (event.ctrlKey || event.defaultPrevented) return;

        const target = scrollerFor(event.target instanceof Element ? event.target : null,
                                   event.deltaX, event.deltaY);

        if (target === null) return;

        event.preventDefault();

        by(target.element, target.deltaX, target.deltaY, event.deltaMode);
    };

    const attach = () => {
        if (attached) return;

        // Passive by default on the window, and this listener has to stop the engine's own jump.
        window.addEventListener("wheel", onWheel, {capture: true, passive: false});
        attached = true;
    };

    const detach = () => {
        if (!attached) return;

        window.removeEventListener("wheel", onWheel, true);
        attached = false;

        // A glide started before the setting changed would keep moving without the wheel that fed
        // it, so it ends with the listener.
        cancelAll();
    };

    const sync = () => {
        if (query?.matches === true) detach();
        else attach();
    };

    const install = () => {
        if (!watching) {
            watching = true;

            query = window.matchMedia(REDUCED);

            // The setting can be changed while the page is open, so it is followed both ways
            // instead of being read once at startup.
            query.addEventListener("change", sync);
        }

        sync();
    };

    return {install, by, to, cancel};
}

/** The one controller of this page, created on first use and kept across a hot reload. */
function shared(): Controller {
    let controller = window.yafmSmoothScroll;

    if (!controller) {
        controller = createController();
        window.yafmSmoothScroll = controller;
    }

    return controller;
}

import {subscribeActivity} from "./activity";

/**
 * Installs the wheel handling once per page; calling it again does nothing. With
 * `prefers-reduced-motion: reduce` the listener is not added at all, and it is removed again if the
 * setting changes while the page is open.
 */
export function installSmoothScroll() {
    shared().install();

    subscribeActivity(() => shared().cancel());
}

/**
 * Eases `element` towards the offset this delta asks for. The one entry point for wheel movement:
 * the window listener of this module and the overlay thumb of `src/ui/scrollbars.ts` both come
 * through here, so no notch is ever applied twice. `mode` is the event's `deltaMode`, in pixels when
 * nothing says otherwise.
 */
export function smoothScrollBy(element: HTMLElement, deltaX: number, deltaY: number,
                              mode: number = WheelEvent.DOM_DELTA_PIXEL) {
    shared().by(element, deltaX, deltaY, mode);
}

/**
 * Eases `element` to an absolute scroll offset, without waiting for the stylesheet's slower native
 * smooth scroll. Used by jumps to a result or a row; wheel movement goes through `smoothScrollBy`.
 */
export function smoothScrollTo(element: HTMLElement, top: number) {
    shared().to(element, top);
}

/** Ends the glide of one scroller, or of every scroller when no element is named: a drag of the
 * overlay thumb, or any other movement that the glide would otherwise fight, calls this.
 */
export function cancelSmoothScroll(element?: HTMLElement) {
    shared().cancel(element);
}
