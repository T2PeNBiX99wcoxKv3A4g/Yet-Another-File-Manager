import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "./globals.scss";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import {ShareWeb} from "./ShareWeb";
import {installScrollbars} from "./ui/scrollbars";

// The share page uses the same stylesheet, and that stylesheet leaves the native bar no width, so
// the overlay is the only bar this page has as well.
installScrollbars();

const rootElement = document.getElementById("share-root");

if (rootElement)
    createRoot(rootElement).render(
        <StrictMode>
            <ShareWeb/>
        </StrictMode>
    );
