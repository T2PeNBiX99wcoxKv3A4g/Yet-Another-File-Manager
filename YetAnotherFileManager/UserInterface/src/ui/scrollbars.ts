/**
 * Paints the app's own scrollbar thumb over the content of a scroller, and fades it in and out.
 *
 * The native bar cannot do this. A scrollbar pseudo-element cannot be transitioned, and Chromium
 * does not even repaint one for a hover change, so the thumb the user sees is an overlay of this
 * module's own: one fixed element per axis, faded by a stylesheet transition. The native bar is
 * given no width at all (see `src/globals.scss`), so the overlay is the whole bar: it is painted
 * over the last pixels of the content instead of in a gutter of its own, which is what gives every
 * scroller back the strip a reserved bar used to take.
 */

import {cancelSmoothScroll, smoothScrollBy} from "./smoothScroll";

/** How long one scroll keeps the bar up after the last movement, in milliseconds. */
const HOLD = 700;

/** How close to the right or the bottom edge of a scroller the pointer counts as on its bar. */
const STRIP = 10;

/** How thick the overlay thumb is, in pixels. */
const THICK = 6;

/** How far the thumb's outer edge sits inside the scroller's edge, so a border stays visible. */
const INSET = 8;

/** Shortest a thumb may become, so a folder of ten thousand rows still leaves something to grab. */
const MIN_THUMB = 22;

/** Overflow values that give an element a scrollbar of its own. */
const SCROLLING = new Set(["auto", "scroll", "overlay"]);

/**
 * The `data-scrollbar` value of a scroller that hides its own bar on purpose.
 *
 * With no gutter left in the layout there is nothing to tell such an element from any other, so it
 * has to say so itself: the sidebar, the tab strip's scroller and the list's header all scroll
 * without ever showing a bar, and a thumb over their edge would be one they never asked for.
 */
const NO_BAR = "none";

declare global {
    interface Window {
        /**
         * Set once the controller is running. It lives on the window rather than in this module
         * because a hot reload re-evaluates the module while the page stays: a second set of
         * document listeners would then fight the first over the same class and the same thumbs.
         */
        yafmScrollbarsInstalled?: boolean;
    }
}

type Axis = "x" | "y";

/** What one frame of the overlay needs to know about a scroller. */
interface Metrics {
    rect: DOMRect;
    /** Whether the element scrolls on that axis, and so owns a bar there. */
    vertical: boolean;
    horizontal: boolean;
    /** The widths of the borders the client box sits inside. */
    borderTop: number;
    borderLeft: number;
}

/** Where one thumb sits on its bar, and the two distances that map pointer movement to scrolling. */
interface Bar {
    /** The thumb's first pixel along the bar, in viewport pixels. */
    start: number;
    /** How long the thumb is. */
    length: number;
    /** How far the thumb can travel: the track minus its own length. */
    travel: number;
    /** How far the content behind it can scroll. */
    range: number;
}

/** A rectangle in viewport pixels, which is what a fixed element is positioned against. */
interface Box {
    left: number;
    top: number;
    width: number;
    height: number;
}

/** Reads a length from the computed style, where `auto` and `none` parse to nothing. */
function px(value: string): number {
    return Number.parseFloat(value) || 0;
}

/**
 * Measures a scroller and decides which axes own a bar.
 *
 * A bar belongs to an element that can scroll on that axis and has not opted out of showing one.
 * The reserved gutter no longer proves anything, because there is none: `overflow` alone says
 * whether an axis can move, and the attribute says whether a bar is wanted over it.
 */
function measure(element: HTMLElement, known?: DOMRect): Metrics {
    const rect = known ?? element.getBoundingClientRect();
    const overflowY = element.scrollHeight > element.clientHeight + 1;
    const overflowX = element.scrollWidth > element.clientWidth + 1;

    // Most ancestors under the pointer do not overflow at all; skipping the computed style for
    // them keeps a pointer frame from recalculating style on every wrapper in the path.
    if (!overflowY && !overflowX)
        return {rect, vertical: false, horizontal: false, borderTop: 0, borderLeft: 0};

    const style = getComputedStyle(element);
    const barless = element.dataset.scrollbar === NO_BAR;

    // A pixel of slack on the content side: fractional layout rounds to whole client sizes, and an
    // element that cannot move by two pixels has nothing a bar could express.
    const vertical = !barless && SCROLLING.has(style.overflowY) && overflowY;
    const horizontal = !barless && SCROLLING.has(style.overflowX) && overflowX;

    return {
        rect,
        vertical,
        horizontal,
        borderTop: px(style.borderTopWidth),
        borderLeft: px(style.borderLeftWidth),
    };
}

/**
 * Follows the native mapping: the thumb is as long a share of its track as the viewport is of the
 * content, and it sits the same share along that track as the content is scrolled.
 *
 * With no gutter the client box is the track, and the content may run underneath both thumbs, so
 * nothing shortens an axis for the other. The two can therefore meet in a corner, which only shows
 * at the very end of a scroller that moves in both directions.
 */
function barOf(element: HTMLElement, metrics: Metrics, axis: Axis): Bar {
    const vertical = axis === "y";
    const track = vertical ? element.clientHeight : element.clientWidth;
    const content = vertical ? element.scrollHeight : element.scrollWidth;
    const offset = vertical ? element.scrollTop : element.scrollLeft;

    const length = Math.min(track, Math.max(MIN_THUMB, track * track / content));
    const travel = Math.max(0, track - length);
    const range = Math.max(0, content - track);
    const ratio = range === 0 ? 0 : Math.min(1, Math.max(0, offset / range));
    const start = (vertical ? metrics.rect.top + metrics.borderTop : metrics.rect.left + metrics.borderLeft)
        + ratio * travel;

    return {start, length, travel, range};
}

/** Puts one thumb where it belongs; it is a fixed element, so the box is in viewport pixels. */
function place(thumb: HTMLDivElement, box: Box) {
    thumb.style.left = `${box.left}px`;
    thumb.style.top = `${box.top}px`;
    thumb.style.width = `${box.width}px`;
    thumb.style.height = `${box.height}px`;
}

/**
 * The scroll offset a press at `point` on the empty part of a track asks for.
 *
 * The thumb centres on the pointer, which is the proportion a drag of the thumb uses: the
 * thumb's length is taken out before the remainder is spread over its travel. A press past
 * either end of the track lands on that end, and an axis with nowhere to travel stays put.
 */
export function trackOffset(point: number, trackStart: number, bar: Bar): number {
    if (bar.travel <= 0) return 0;

    const ratio = Math.min(1, Math.max(0, (point - trackStart - bar.length / 2) / bar.travel));

    return ratio * bar.range;
}

/**
 * Paints or fades out one thumb through the attribute the stylesheet reads, so the fade runs in the
 * engine instead of being stepped here. Hiding also drops the thumb out of hit testing, which is
 * what keeps a bar nobody is looking at from taking a press meant for the content under it.
 */
function shown(thumb: HTMLDivElement, visible: boolean) {
    // The controller paints every frame, so the attribute is only written when it really changes.
    if (visible === (thumb.dataset.shown === "true")) return;

    if (visible) thumb.dataset.shown = "true";
    else delete thumb.dataset.shown;
}

/** One overlay thumb, out of the way until the controller paints it. */
function createThumb(axis: Axis): HTMLDivElement {
    const thumb = document.createElement("div");

    thumb.className = "yafm-scrollbar-thumb";
    thumb.dataset.axis = axis;
    // It is a picture of a bar rather than a control of its own, so nothing here belongs in the
    // access tree.
    thumb.setAttribute("aria-hidden", "true");
    (document.body ?? document.documentElement).append(thumb);

    return thumb;
}

/**
 * Installs the pointer, scroll and drag handling once per page. Calling it again, including from a
 * re-evaluated module after a hot reload, does nothing.
 */
export function installScrollbars() {
    if (window.yafmScrollbarsInstalled) return;

    window.yafmScrollbarsInstalled = true;

    const thumbs = {y: createThumb("y"), x: createThumb("x")};

    /** The scroller whose bars are up; at most one, ever. */
    let active: HTMLElement | null = null;
    /** The scroller the pointer is resting on, which owns the bar for as long as it does. */
    let hovered: HTMLElement | null = null;
    /** The last pointer position, waiting for the frame that looks at where it landed. */
    let pending: { x: number; y: number } | null = null;
    /** The frame that samples the pointer; pointermove fires far more often than layout changes. */
    let look = 0;
    /** The frame that keeps the thumb on its bar for as long as the bar is up. */
    let frame = 0;
    let timer = 0;
    let dragging = false;
    /** When the last interaction or paint happened, so an idle hover does not measure every frame. */
    let lastInteract = 0;
    let lastPaint = 0;

    /** Paints the thumbs over the edges of the active scroller, and puts away the axes it lacks. */
    const paint = () => {
        if (active === null) return;

        lastPaint = performance.now();

        const element = active;
        const metrics = measure(element);

        if (!metrics.vertical) {
            shown(thumbs.y, false);
        } else {
            const bar = barOf(element, metrics, "y");

            place(thumbs.y, {
                left: metrics.rect.right - INSET,
                top: bar.start,
                width: THICK,
                height: bar.length,
            });
            shown(thumbs.y, true);
        }

        if (!metrics.horizontal) {
            shown(thumbs.x, false);
        } else {
            const bar = barOf(element, metrics, "x");

            place(thumbs.x, {
                left: bar.start,
                top: metrics.rect.bottom - INSET,
                width: bar.length,
                height: THICK,
            });
            shown(thumbs.x, true);
        }
    };

    /**
     * Keeps the thumb on its bar while the bar is up. A scroller can grow under a still pointer —
     * a listing arriving, a section loading — and no scroll event fires for that, so the box is
     * measured every frame instead of only when the element scrolls.
     */
    const follow = () => {
        frame = 0;

        if (active === null) return;

        // A running scroll needs every frame; a bar merely hovering under a still pointer only has
        // to notice content that grew beneath it, which a few checks a second cover as well.
        const now = performance.now();
        if (now - lastInteract < HOLD || now - lastPaint >= 125) paint();

        frame = window.requestAnimationFrame(follow);
    };

    const startFollow = () => {
        if (frame === 0) frame = window.requestAnimationFrame(follow);
    };

    const stopFollow = () => {
        window.cancelAnimationFrame(frame);
        frame = 0;
    };

    /** Points the overlay at the element whose bar is up; it is painted from the frame that follows. */
    const show = (element: HTMLElement) => {
        const changed = active !== element;
        active = element;
        lastInteract = performance.now();

        if (changed) paint();
        startFollow();
    };

    /** Takes the thumbs off, whether the pointer left or the scroll settled. */
    const release = (element: Element) => {
        if (hovered === element) hovered = null;
        if (active !== element) return;

        // A pending countdown belongs to the bar this is taking down, so it goes with it.
        window.clearTimeout(timer);
        timer = 0;

        active = null;

        stopFollow();

        // The thumbs keep their last place and fade there: moving them first would read as a bar
        // sliding away from the edge instead of one going out.
        shown(thumbs.y, false);
        shown(thumbs.x, false);
    };

    /**
     * Shows the bar for a scroll and hides it again after the movement stops. A wheel, a key or
     * `scrollIntoView` leaves the pointer where it was, so the countdown is the only thing that
     * ends it.
     */
    const flash = (element: HTMLElement) => {
        // The pointer is resting on another scroller: this one only moved because the wheel ran past
        // its end and chained into it, and the bar being looked at is the one under the pointer.
        if (hovered !== null && hovered !== element) return;

        // A scroller that hides its own bar — the tab strip, the sidebar's menus — has nothing to
        // show, so it does not flash either.
        const metrics = measure(element);
        if (!metrics.vertical && !metrics.horizontal) return;

        show(element);
        window.clearTimeout(timer);

        timer = window.setTimeout(() => {
            timer = 0;

            // The pointer has settled on this scroller in the meantime: it owns the bar from here,
            // and the bar stays until the pointer leaves.
            if (hovered !== element) release(element);
        }, HOLD);
    };

    /** The scroller whose strip the point is on, if any: the nearest one up from what is under it. */
    const scrollerAt = (hit: Element, x: number, y: number): HTMLElement | null => {
        for (let node: Element | null = hit; node !== null; node = node.parentElement) {
            if (!(node instanceof HTMLElement)) continue;

            const rect = node.getBoundingClientRect();
            if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) continue;

            const metrics = measure(node, rect);

            if ((metrics.vertical && x >= rect.right - STRIP)
                || (metrics.horizontal && y >= rect.bottom - STRIP))
                return node;
        }

        return null;
    };

    /** Decides which scroller, if any, the pointer is on a bar of. Runs once per frame of movement. */
    const sample = () => {
        look = 0;

        const at = pending;
        pending = null;

        if (at === null || dragging) return;

        const hit = document.elementFromPoint(at.x, at.y);

        // The thumbs sit on the bar itself, so a move onto one of them is not a move off the bar;
        // testing the point again would land on the thumb and take the bar from under the pointer
        // that is about to drag it.
        if (hit === null || hit === thumbs.y || hit === thumbs.x) return;

        const element = scrollerAt(hit, at.x, at.y);
        if (element === hovered) return;

        const left = hovered;
        hovered = element;

        if (element !== null) {
            show(element);
            return;
        }

        // The pointer walked off a bar it was resting on, so the bar fades out with it. A scroller
        // that was only up because something scrolled it keeps its countdown instead: the pointer
        // was never on its bar, and a little jitter must not cut the hold short.
        if (left !== null) release(left);
    };

    /**
     * Turns a drag of a thumb into the scroll the native bar would have caused, by the same
     * proportion: the thumb crossing its whole track moves the content through its whole scrollable
     * distance. The element is taken off `scroll-behavior: smooth` while the pointer holds it,
     * because an eased offset cannot follow a drag.
     */
    const beginDrag = (event: PointerEvent, axis: Axis) => {
        if (active === null || event.button !== 0) return;

        const element = active;
        const metrics = measure(element);
        const bar = barOf(element, metrics, axis);

        // The whole content fits, or the bar is too short to be dragged anywhere.
        if (bar.travel <= 0) return;

        event.preventDefault();

        // A glide towards an earlier notch would fight the pointer for the same offset.
        cancelSmoothScroll(element);

        const thumb = axis === "y" ? thumbs.y : thumbs.x;
        const start = axis === "y" ? event.clientY : event.clientX;
        const origin = axis === "y" ? element.scrollTop : element.scrollLeft;
        const previous = element.style.scrollBehavior;

        element.style.scrollBehavior = "auto";
        thumb.dataset.dragging = "true";
        thumb.setPointerCapture(event.pointerId);
        dragging = true;
        lastInteract = performance.now();

        const move = (move: PointerEvent) => {
            const moved = (axis === "y" ? move.clientY : move.clientX) - start;
            const offset = origin + moved * bar.range / bar.travel;

            if (axis === "y") element.scrollTop = offset;
            else element.scrollLeft = offset;
        };

        const end = () => {
            dragging = false;
            element.style.scrollBehavior = previous;

            delete thumb.dataset.dragging;
            thumb.removeEventListener("pointermove", move);
            thumb.removeEventListener("pointerup", end);
            thumb.removeEventListener("pointercancel", end);
            thumb.removeEventListener("lostpointercapture", end);
        };

        thumb.addEventListener("pointermove", move);
        thumb.addEventListener("pointerup", end);
        thumb.addEventListener("pointercancel", end);
        // The capture is lost when the window does, and a drag that never ends would hold the
        // element off smooth scrolling for good.
        thumb.addEventListener("lostpointercapture", end);
    };

    /**
     * Takes a press on the empty part of a bar's track: it jumps the scroller so the thumb centres
     * on the press, then follows the pointer the way a drag of the thumb would.
     *
     * The thumb is its own target (`beginDrag`), and anything outside the strip or the track span
     * stays with the content. The strip has no element of its own, so the press is matched against
     * the active scroller's box instead of what the engine found under the pointer.
     */
    const pressTrack = (event: PointerEvent) => {
        if (active === null || dragging || event.button !== 0) return;

        const target = event.target;
        if (target instanceof Node && (thumbs.y.contains(target) || thumbs.x.contains(target))) return;

        const element = active;
        const metrics = measure(element);
        const rect = metrics.rect;
        const x = event.clientX;
        const y = event.clientY;

        if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) return;

        const trackY = rect.top + metrics.borderTop;
        const trackX = rect.left + metrics.borderLeft;
        const vertical = metrics.vertical && thumbs.y.dataset.shown === "true"
            && x >= rect.right - STRIP
            && y >= trackY && y <= trackY + element.clientHeight;
        const horizontal = metrics.horizontal && thumbs.x.dataset.shown === "true"
            && y >= rect.bottom - STRIP
            && x >= trackX && x <= trackX + element.clientWidth;

        if (!vertical && !horizontal) return;

        // Both bars can claim the corner where their strips cross; the nearer edge owns the
        // press, which is the bar the pointer is looking at.
        const axis: Axis = vertical && horizontal
            ? (rect.right - x <= rect.bottom - y ? "y" : "x")
            : vertical ? "y" : "x";
        const bar = barOf(element, metrics, axis);

        if (bar.travel <= 0) return;

        event.preventDefault();
        event.stopPropagation();

        // A running glide would fight the jump for the same offset, and smooth scrolling would
        // turn the jump into an animation that ends somewhere else while the pointer drags.
        cancelSmoothScroll(element);

        const stop = axis === "y" ? trackY : trackX;
        const previous = element.style.scrollBehavior;

        element.style.scrollBehavior = "auto";
        hovered = element;
        dragging = true;
        lastInteract = performance.now();

        const jump = (point: number) => {
            const offset = trackOffset(point, stop, bar);

            if (axis === "y") element.scrollTop = offset;
            else element.scrollLeft = offset;
        };

        jump(axis === "y" ? y : x);

        const capture = target instanceof Element ? target : null;

        if (capture !== null) capture.setPointerCapture(event.pointerId);

        const move = (moveEvent: PointerEvent) => {
            if (moveEvent.pointerId !== event.pointerId) return;

            lastInteract = performance.now();
            jump(axis === "y" ? moveEvent.clientY : moveEvent.clientX);
        };

        const end = (endEvent?: Event) => {
            if (endEvent instanceof PointerEvent && endEvent.pointerId !== event.pointerId) return;

            dragging = false;
            element.style.scrollBehavior = previous;

            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", end);
            window.removeEventListener("pointercancel", end);
            window.removeEventListener("blur", end);

            if (capture !== null) {
                capture.removeEventListener("lostpointercapture", end);

                if (capture.hasPointerCapture(event.pointerId))
                    capture.releasePointerCapture(event.pointerId);
            }
        };

        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", end);
        window.addEventListener("pointercancel", end);
        window.addEventListener("blur", end);

        if (capture !== null) capture.addEventListener("lostpointercapture", end);
    };

    /**
     * The thumb is an element of its own over the content, so a wheel over it has nowhere to go:
     * the browser looks for a scrollable ancestor and finds the window, which never scrolls in this
     * app. The notch is passed on by hand — through the same glide a wheel over the content uses, so
     * the bar and the content agree on where the scroll ends.
     */
    const step = (event: WheelEvent) => {
        if (active === null) return;

        event.preventDefault();

        smoothScrollBy(active, event.deltaX, event.deltaY, event.deltaMode);
    };

    const onPointerMove = (event: PointerEvent) => {
        if (dragging) return;

        pending = {x: event.clientX, y: event.clientY};

        if (look === 0) look = window.requestAnimationFrame(sample);
    };

    const onPointerOut = (event: PointerEvent) => {
        // A pointer that moves to another element is followed by the next pointermove; only the one
        // that leaves the window is done moving, and the bar it was on would otherwise stay up.
        if (event.relatedTarget !== null || dragging) return;

        pending = null;

        if (hovered !== null) release(hovered);
    };

    const onScroll = (event: Event) => {
        // Scroll does not bubble, so the listener is installed in the capture phase and the target
        // is always the element that moved. Only a scroll container fires it, so the overflow
        // properties need no second look there; the measurement inside does the rest.
        if (!(event.target instanceof HTMLElement)) return;

        flash(event.target);
    };

    const onBlur = () => {
        if (dragging) return;

        pending = null;

        if (hovered !== null) release(hovered);
    };

    thumbs.y.addEventListener("pointerdown", (event) => beginDrag(event, "y"));
    thumbs.x.addEventListener("pointerdown", (event) => beginDrag(event, "x"));
    // `passive: false` because the notch has to be taken over rather than also handled by the app.
    thumbs.y.addEventListener("wheel", step, {passive: false});
    thumbs.x.addEventListener("wheel", step, {passive: false});

    document.addEventListener("pointermove", onPointerMove, {capture: true, passive: true});
    document.addEventListener("pointerdown", pressTrack, {capture: true, passive: false});
    document.addEventListener("pointerout", onPointerOut, true);
    document.addEventListener("scroll", onScroll, true);
    window.addEventListener("blur", onBlur);
}
