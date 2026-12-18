import {resolve} from "node:path";
import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// The app's debug build and this dev server have to agree on where the data routes are forwarded.
// 3101 unless YAFM_DEV_PORT says otherwise, which is the escape hatch when something else holds it.
const dataPort = process.env.YAFM_DEV_PORT ?? "3101";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), svgr()],
    server: {
        host: "127.0.0.1",
        port: 3100,
        strictPort: true,
        // A debug window asks this server for its lists, pictures and media, and the server forwards
        // them to the local data server the app started. The page and its data then share one origin:
        // no CORS, no absolute URL, and the same relative prefix works in a release build.
        proxy: {
            "/data": `http://127.0.0.1:${dataPort}`,
        },
    },
    build: {
        outDir: "build",
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: resolve("index.html"),
                share: resolve("share.html"),
            },
        },
    },
    // The model viewer worker imports its format loaders on demand, which needs module workers.
    worker: {
        format: "es",
    },
});
