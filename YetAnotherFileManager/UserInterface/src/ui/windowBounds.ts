import {useEffect, useState} from "react";
import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {useActivity} from "./activity";

/** A viewport's rectangle in desktop CSS pixels. */
export interface WindowRect {
    left: number;
    top: number;
    width: number;
    height: number;
}

/** A native window's outer rectangle, in the platform's pixels. */
interface NativeBounds {
    left: number;
    top: number;
    width: number;
    height: number;
}

interface BackdropPayload {
    main: NativeBounds;
    picker: NativeBounds;
}

/** How often the picker asks where the two windows sit, in milliseconds. */
const PollMs = 30;

const near = (first: WindowRect, second: WindowRect) =>
    Math.abs(first.left - second.left) < 0.5 && Math.abs(first.top - second.top) < 0.5 &&
    Math.abs(first.width - second.width) < 0.5 && Math.abs(first.height - second.height) < 0.5;

/**
 * The main window's viewport in this picker's coordinates, or null when there is no main window
 * (a standalone command-line picker). Polling the host keeps the wallpaper aligned as either
 * window moves or resizes, including when the window manager moves them without page events.
 */
export function useMainWindowBackdrop(): WindowRect | null {
    const [bounds, setBounds] = useState<WindowRect | null>(null);
    const active = useActivity();

    useEffect(() => {
        if (!active || !Native.available)
            return;

        let frame = 0;
        let busy = false;
        let gone = false;
        let last = 0;

        const poll = () => {
            if (gone || busy)
                return;

            busy = true;
            void Native.request<BackdropPayload | null>("window.backdrop")
                .then((payload) => {
                    busy = false;
                    if (gone)
                        return;

                    // A standalone picker has nothing behind it to line up with.
                    if (!payload) {
                        gone = true;
                        setBounds(null);
                        return;
                    }

                    const nativeWidth = Math.max(1, payload.picker.width);
                    const nativeHeight = Math.max(1, payload.picker.height);
                    const scaleX = window.outerWidth / nativeWidth;
                    const scaleY = window.outerHeight / nativeHeight;
                    const frameX = window.outerWidth - window.innerWidth;
                    const frameY = window.outerHeight - window.innerHeight;

                    const next: WindowRect = {
                        left: (payload.main.left - payload.picker.left) * scaleX,
                        top: (payload.main.top - payload.picker.top) * scaleY,
                        width: payload.main.width * scaleX - frameX,
                        height: payload.main.height * scaleY - frameY,
                    };

                    setBounds((current) => current && near(current, next) ? current : next);
                })
                .catch(() => {
                    busy = false;
                });
        };

        const tick = (now: number) => {
            frame = requestAnimationFrame(tick);

            if (now - last < PollMs)
                return;

            last = now;
            poll();
        };

        poll();
        frame = requestAnimationFrame(tick);

        return () => {
            gone = true;
            cancelAnimationFrame(frame);
        };
    }, [active]);

    return bounds;
}
