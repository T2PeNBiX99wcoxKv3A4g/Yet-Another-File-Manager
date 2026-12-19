import {useEffect, useRef, useState} from "react";
import styled from "styled-components";
import {useTheme} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {getSettings, type AppSettings} from "./api/settings";
import {
    onTrayState,
    resizeTrayWindow,
    sendTrayAction,
    trayReady,
    type TrayAction,
    type TrayState,
} from "./api/tray";
import {applyFonts} from "./fonts";
import {applyTheme, normalizeThemeMode} from "./theme";
import {applyRelativeTime, applyTimeFormat} from "./utils/format";
import {FileTray} from "./components/FileTray";

const EmptyState: TrayState = {
    items: [],
    clipboardItems: [],
    clipboardMove: false,
    currentDirectory: "",
};

/**
 * The page of the floating file tray window. All state and operations stay in the main window;
 * this page only renders the panel and forwards interactions, so both windows always agree.
 */
export function TrayWindow() {
    const [settings, setSettings] = useState<AppSettings | null>(null);
    const [state, setState] = useState<TrayState>(EmptyState);
    const theme = useTheme(normalizeThemeMode(settings?.themeMode));
    const hostRef = useRef<HTMLDivElement | null>(null);
    const lastHeight = useRef(0);

    useEffect(() => {
        let alive = true;
        void getSettings().then(
            (value) => {
                if (alive)
                    setSettings(value);
            },
            () => undefined,
        );
        return () => {
            alive = false;
        };
    }, []);

    useEffect(() => {
        applyTheme(settings?.accentColor, settings?.secondaryColor, theme);
    }, [settings?.accentColor, settings?.secondaryColor, theme]);

    useEffect(() => {
        applyFonts(settings?.fonts);
    }, [settings?.fonts]);

    useEffect(() => {
        applyTimeFormat(settings?.timeFormat, settings?.timeFormatPattern);
        applyRelativeTime(settings?.relativeTime, settings?.relativeTimeWindowMinutes);
    }, [settings?.timeFormat, settings?.timeFormatPattern, settings?.relativeTime,
        settings?.relativeTimeWindowMinutes]);

    useEffect(() => {
        const off = onTrayState(setState);
        void trayReady().catch(() => undefined);
        return off;
    }, []);

    // The panel sizes to its rows; the native window follows so a short tray leaves no empty card.
    useEffect(() => {
        const panel = hostRef.current?.querySelector<HTMLElement>('[data-tray="true"]');
        if (!panel)
            return;

        let frame = 0;
        const send = () => {
            const height = Math.ceil(panel.getBoundingClientRect().height);
            if (height <= 0)
                return;

            // The target is the outer window size; a framed host can add a few pixels around the
            // page, and the panel has to fit the client area exactly.
            const outer = height + Math.max(0, window.outerHeight - window.innerHeight);
            if (Math.abs(outer - lastHeight.current) < 1)
                return;

            lastHeight.current = outer;
            void resizeTrayWindow(outer).catch(() => undefined);
        };
        const observer = new ResizeObserver(() => {
            if (frame !== 0)
                return;

            frame = requestAnimationFrame(() => {
                frame = 0;
                send();
            });
        });
        observer.observe(panel);
        send();
        return () => {
            observer.disconnect();
            if (frame !== 0)
                cancelAnimationFrame(frame);
        };
    }, []);

    const action = (next: TrayAction) => {
        void sendTrayAction(next).catch(() => undefined);
    };

    return (
        <Host ref={hostRef}>
            <FileTray
                clipboardItems={state.clipboardItems}
                clipboardMove={state.clipboardMove}
                currentDirectory={state.currentDirectory}
                items={state.items}
                onAdd={(paths) => action({type: "add", paths})}
                onClear={() => action({type: "clear"})}
                onClose={() => action({type: "close"})}
                onCopyToClipboard={(paths) => action({type: "copy", paths})}
                onDragActive={() => action({type: "drag-active"})}
                onRemove={(paths) => action({type: "remove", paths})}
                onTransfer={(paths, target, move) => action({type: "transfer", paths, target, move})}
            />
        </Host>
    );
}

const Host = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: center;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: transparent;
`;
