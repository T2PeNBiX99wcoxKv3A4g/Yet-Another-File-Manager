import {resolve} from "node:path";
import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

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
            "/data": "http://127.0.0.1:3101",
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
});
