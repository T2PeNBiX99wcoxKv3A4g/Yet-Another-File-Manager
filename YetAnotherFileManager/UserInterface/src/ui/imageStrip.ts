import {useEffect, useState} from "react";
import {useDragResize} from "./dragResize";

/** The height the picture strip starts at, and the one a double-click on the divider brings back. */
export const DefaultStripHeight = 190;
export const MinStripHeight = 120;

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
