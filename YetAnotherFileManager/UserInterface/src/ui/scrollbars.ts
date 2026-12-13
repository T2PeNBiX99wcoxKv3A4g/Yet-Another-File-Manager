/**
 * Shows a scrollbar only while the pointer is on the bar's own strip, and fades it in and out.
 *
 * The native bar cannot do this. A scrollbar pseudo-element cannot be transitioned, and Chromium
 * does not even repaint one for a hover change, so the thumb the user sees is an overlay of this
 * module's own: one fixed element per axis, painted over the gutter the native bar reserved, faded
 * by a stylesheet transition. The native gutter stays because it is what reserves the layout space,
 * and because covering it with an element of ours is what keeps a press off the invisible native
 * thumb, which would otherwise drag a bar nobody can see.
 */

/** The class the scroller that owns the bar carries. */
const ACTIVE = "yafm-scroll-active";

/** How long one scroll keeps the bar up after the last movement, in milliseconds. */
const HOLD = 700;

/** How close to the right or the bottom edge of a scroller the pointer counts as on its bar. */
const STRIP = 10;

/** Shortest a thumb may become, so a folder of ten thousand rows still leaves something to grab. */
const MIN_THUMB = 22;

/** Overflow values that give an element a scrollbar of its own. */
const SCROLLING = new Set(["auto", "scroll", "overlay"]);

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
    /** Width of the gutter the vertical bar reserves, zero when the element has no vertical bar. */
    vertical: number;
    /** Height of the gutter the horizontal bar reserves, zero when there is none. */
    horizontal: number;
    borderTop: number;
    borderRight: number;
    borderBottom: number;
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
 * Measures a scroller, including the gutters its own bars reserve.
 *
 * A gutter is the only proof that a bar belongs to the element. The sidebar, the tab strip and the
 * list's header all hide theirs on purpose, and a thumb drawn over the content edge there would be
 * a bar they never asked for.
 */
function measure(element: HTMLElement): Metrics {
    const style = getComputedStyle(element);
    const borderTop = px(style.borderTopWidth);
    const borderRight = px(style.borderRightWidth);
    const borderBottom = px(style.borderBottomWidth);
    const borderLeft = px(style.borderLeftWidth);

    // The border box counts the borders and any bar; the client box counts neither, so what is left
    // over is the gutter.
    const gutterX = element.offsetWidth - element.clientWidth - borderLeft - borderRight;
    const gutterY = element.offsetHeight - element.clientHeight - borderTop - borderBottom;

    // A pixel of slack on the content side, like the gutter test: fractional layout rounds to whole
    // client sizes, and an element that cannot move by two pixels has nothing a bar could express.
    const scrollsY = SCROLLING.has(style.overflowY)
        && gutterX > 1
        && element.scrollHeight > element.clientHeight + 1;
    const scrollsX = SCROLLING.has(style.overflowX)
        && gutterY > 1
        && element.scrollWidth > element.clientWidth + 1;

    return {
        rect: element.getBoundingClientRect(),
        vertical: scrollsY ? gutterX : 0,
        horizontal: scrollsX ? gutterY : 0,
        borderTop,
        borderRight,
        borderBottom,
        borderLeft,
    };
}

/**
 * Follows the native mapping: the thumb is as long a share of its track as the viewport is of the
 * content, and it sits the same share along that track as the content is scrolled.
 */
function barOf(element: HTMLElement, metrics: Metrics, axis: Axis): Bar {
    const vertical = axis === "y";
    // The other axis' gutter shortens this track, which keeps the two thumbs from meeting in the
    // corner the native bar leaves free.
    const track = vertical
        ? metrics.rect.height - metrics.borderTop - metrics.borderBottom - metrics.horizontal
        : metrics.rect.width - metrics.borderLeft - metrics.borderRight - metrics.vertical;
    // The visible size, which already excludes the bar on the other axis, against the whole content.
    const size = vertical ? element.clientHeight : element.clientWidth;
    const content = vertical ? element.scrollHeight : element.scrollWidth;
    const offset = vertical ? element.scrollTop : element.scrollLeft;

    const length = Math.min(track, Math.max(MIN_THUMB, track * size / content));
    const travel = Math.max(0, track - length);
    const range = Math.max(0, content - size);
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
 * Paints or fades out one thumb through the attribute the stylesheet reads, so the fade runs in the
 * engine instead of being stepped here. Hiding also drops the thumb out of hit testing, which is
 * what lets a press through to whatever is underneath a bar nobody is looking at.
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

    /** The scroller that owns the class and the thumbs; at most one, ever. */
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

    /** Paints the thumbs over the gutters of the active scroller, and puts away the axes it lacks. */
    const paint = () => {
        if (active === null) return;

        const element = active;
        const metrics = measure(element);

        if (metrics.vertical === 0) {
            shown(thumbs.y, false);
        } else {
            const bar = barOf(element, metrics, "y");

            place(thumbs.y, {
                left: metrics.rect.right - metrics.borderRight - metrics.vertical,
                top: bar.start,
                width: metrics.vertical,
                height: bar.length,
            });
            shown(thumbs.y, true);
        }

        if (metrics.horizontal === 0) {
            shown(thumbs.x, false);
        } else {
            const bar = barOf(element, metrics, "x");

            place(thumbs.x, {
                left: bar.start,
                top: metrics.rect.bottom - metrics.borderBottom - metrics.horizontal,
                width: bar.length,
                height: metrics.horizontal,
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

        paint();
        frame = window.requestAnimationFrame(follow);
    };

    const startFollow = () => {
        if (frame === 0) frame = window.requestAnimationFrame(follow);
    };

    const stopFollow = () => {
        window.cancelAnimationFrame(frame);
        frame = 0;
    };

    /** Puts the class and the thumbs on the element, and takes them off whatever carried them. */
    const show = (element: HTMLElement) => {
        if (active !== element) {
            if (active !== null) active.classList.remove(ACTIVE);

            element.classList.add(ACTIVE);
            active = element;
        }

        paint();
        startFollow();
    };

    /** Takes the class and the thumbs off, whether the pointer left or the scroll settled. */
    const release = (element: Element) => {
        if (hovered === element) hovered = null;
        if (active !== element) return;

        // A pending countdown belongs to the bar this is taking down, so it goes with it.
        window.clearTimeout(timer);
        timer = 0;

        element.classList.remove(ACTIVE);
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

        // A bar hidden on purpose — the tab strip, the sidebar's menus — has nothing to show, so it
        // does not flash either.
        const metrics = measure(element);
        if (metrics.vertical === 0 && metrics.horizontal === 0) return;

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

            const metrics = measure(node);
            const {rect} = metrics;

            if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) continue;

            if ((metrics.vertical > 0 && x >= rect.right - STRIP)
                || (metrics.horizontal > 0 && y >= rect.bottom - STRIP))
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

        const thumb = axis === "y" ? thumbs.y : thumbs.x;
        const start = axis === "y" ? event.clientY : event.clientX;
        const origin = axis === "y" ? element.scrollTop : element.scrollLeft;
        const previous = element.style.scrollBehavior;

        element.style.scrollBehavior = "auto";
        thumb.dataset.dragging = "true";
        thumb.setPointerCapture(event.pointerId);
        dragging = true;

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
     * The thumb covers the native bar, so a wheel over it has nowhere to go: the browser looks for
     * a scrollable ancestor and finds the window, which never scrolls in this app. The notch is
     * passed on by hand, and lands at once, because the user has already made the movement.
     */
    const step = (event: WheelEvent) => {
        if (active === null) return;

        event.preventDefault();

        // A wheel that counts lines or pages reports its distance in those units.
        const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE
            ? 16
            : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? active.clientHeight : 1;

        const element = active;
        const previous = element.style.scrollBehavior;

        element.style.scrollBehavior = "auto";
        element.scrollTop += event.deltaY * scale;
        element.scrollLeft += event.deltaX * scale;
        element.style.scrollBehavior = previous;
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
    document.addEventListener("pointerout", onPointerOut, true);
    document.addEventListener("scroll", onScroll, true);
    window.addEventListener("blur", onBlur);
}
