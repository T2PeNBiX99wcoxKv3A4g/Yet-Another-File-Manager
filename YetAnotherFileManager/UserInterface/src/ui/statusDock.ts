/** Where the status card sits at rest: the floating corner of the page. */
export const StatusDockRight = 12;
export const StatusDockBottom = 10;

/** Clearance left between the lifted status card and the top of the preview strip. */
export const StatusDockLiftGap = 8;

export interface DockRect {
    left: number;
    top: number;
    right: number;
    bottom: number;
}

/**
 * The status card's bottom offset. It stays in its usual corner unless that rectangle would cover
 * a preview strip; then it rises to sit just above the highest strip it would touch, and follows
 * the strip's height when the divider is dragged. A strip that stops at the details pane is clear
 * of the card, so opening that pane leaves the dock alone.
 */
export function statusDockBottom(
    main: DockRect,
    cardWidth: number,
    cardHeight: number,
    strips: readonly DockRect[],
): number {
    if (cardWidth <= 0 || cardHeight <= 0)
        return StatusDockBottom;

    const right = main.right - StatusDockRight;
    const restBottom = main.bottom - StatusDockBottom;
    const left = right - cardWidth;
    const top = restBottom - cardHeight;
    let bottom = StatusDockBottom;

    for (const strip of strips) {
        if (strip.right <= strip.left || strip.bottom <= strip.top)
            continue;

        const covers = left < strip.right && right > strip.left
            && top < strip.bottom && restBottom > strip.top;
        if (covers)
            bottom = Math.max(bottom, main.bottom - strip.top + StatusDockLiftGap);
    }

    return bottom;
}
