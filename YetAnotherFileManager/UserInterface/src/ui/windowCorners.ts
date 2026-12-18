import {useEffect, useState} from "react";
import {Native} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {getAppInfo} from "../api/system";

/**
 * Whether the interface has to paint the window's rounded corners right now. It reads the host's
 * rounded flag through the cached `app.info` helper instead of issuing another `app.info` request,
 * and follows `window.state` for the maximized state.
 */
export function useWindowCorners(): boolean {
    const [rounded, setRounded] = useState(false);
    const [maximized, setMaximized] = useState(false);

    useEffect(() => {
        if (!Native.available)
            return;

        let cancelled = false;

        void getAppInfo().then((info) => {
            if (!cancelled)
                setRounded(info.rounded === true);
        }, () => undefined);

        const unsubscribe = Native.on((message) => {
            const event = message as {type?: string; data?: {maximized?: unknown}};

            if (event.type !== "window.state")
                return;

            if (typeof event.data?.maximized === "boolean")
                setMaximized(event.data.maximized);
        });

        return () => {
            cancelled = true;
            unsubscribe();
        };
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("window-rounded", rounded);
    }, [rounded]);

    return rounded && !maximized;
}
