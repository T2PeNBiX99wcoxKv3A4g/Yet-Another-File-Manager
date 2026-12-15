// Attaches to the running WebView2 through the DevTools protocol and captures the README pages
// directly from the page surface (Page.captureScreenshot), never from the desktop.
//
// Usage:
//   node capture-screenshots.mjs --port <cdp-port> --fixture <root> --out <staging-dir>
//        [--width 1400] [--height 900] [--timeout 60000]
//
// The app must have been started with YAFM_WEBVIEW_ARGS=--remote-debugging-port=<cdp-port> and
// with its startup folder set to <root>\Projects. The script seeds the recent/frequent history by
// opening the demo folders through the sidebar, captures the main window, then the overview and
// the settings page.

import fs from "node:fs";
import path from "node:path";

const options = parseArgs(process.argv.slice(2));
const port = Number(options.port);
const fixture = path.resolve(options.fixture ?? "");
const out = path.resolve(options.out ?? "");
const width = Number(options.width ?? 1400);
const height = Number(options.height ?? 900);
const timeout = Number(options.timeout ?? 60000);

if (!port || !options.fixture || !options.out) {
    console.error("Usage: node capture-screenshots.mjs --port <port> --fixture <root> --out <dir>");
    process.exit(2);
}

const projects = path.join(fixture, "Projects");
const photos = path.join(fixture, "Photos");
const documents = path.join(fixture, "Documents");
const archive = path.join(fixture, "Archive");

const folders = {
    Projects: {path: projects, marker: path.join(projects, "preview.png")},
    Photos: {path: photos, marker: path.join(photos, "dawn-ridge.png")},
    Documents: {path: documents, marker: path.join(documents, "roadmap.md")},
    Archive: {path: archive, marker: path.join(archive, "design-assets.zip")},
};

fs.mkdirSync(out, {recursive: true});

let client;
let nextId = 1;
const pending = new Map();
const eventHandlers = new Map();

try {
    const target = await waitForTarget(port, timeout);
    client = await connect(target.webSocketDebuggerUrl);
    await send("Page.enable");
    await send("Runtime.enable");
    await setViewport();

    // The startup folder is passed on the command line; wait until its rows replace the first tab.
    await waitForRow(folders.Projects.marker);
    await settle();

    // Visit the demo folders so Recent and Frequent show realistic entries and counts.
    const visits = [
        "Photos", "Documents", "Archive",
        "Photos", "Documents", "Archive",
        "Photos", "Documents", "Archive",
        "Projects", "Photos", "Projects", "Photos", "Projects",
        "Archive", "Documents", "Photos", "Projects",
    ];

    for (const name of visits) {
        await openFolderViaSidebar(folders[name].path);
        await waitForRow(folders[name].marker);
        await sleep(140);
    }

    // Main window: select preview.png so the details pane shows a picture and its metadata.
    const previewPath = folders.Projects.marker;
    await waitForRow(previewPath);
    await clickRow(previewPath);
    await waitForExpression(`(() => {
        const asides = [...document.querySelectorAll('aside')];
        return asides.some((pane) => pane.innerText.includes('preview.png') && pane.querySelector('img'));
    })()`, "details pane with preview.png");
    await waitForImages();
    await sleep(750);
    await capture("main-window.png");

    // Overview: use the sidebar button (its tooltip comes from the English strings in the profile).
    await openView("Overview");
    await waitForExpression(`document.body.innerText.includes('Quick access')
        && document.body.innerText.includes('Recent')
        && document.body.innerText.includes('Drives')`, "overview panels");
    await waitForImages();
    await settle();
    await capture("overview.png");

    // Settings: answer the OS-integration status queries in this page session only, so the
    // README shows the active state without touching the real registry or revealing its paths.
    await enableIntegrationMock();
    await openView("Settings");
    await waitForExpression(`(() => {
        const text = document.body.innerText;
        return !!document.querySelector('[data-section="application"]')
            && text.includes('Application')
            && (text.toLowerCase().match(/\\bactive\\b/g) ?? []).length >= 3
            && !text.includes('The registered path points to');
    })()`, "settings page with active integration statuses");
    await waitForImages();
    await settle();
    await capture("settings.png");

    console.log("Captured main-window.png, overview.png and settings.png");
} catch (error) {
    console.error(`Screenshot capture failed: ${error?.stack ?? error}`);
    process.exitCode = 1;
} finally {
    client?.close();
}

async function enableIntegrationMock() {
    const active = {registered: true, pathMatches: true, registeredPath: null};
    const responses = {
        "app.scheme": active,
        "app.defaultManager.status": active,
        "app.archive.status": active,
    };

    onEvent("Fetch.requestPaused", async (params) => {
        const cleanUrl = params.request.url.split("?")[0];
        const marker = "/rpc/";
        const type = decodeURIComponent(cleanUrl.slice(cleanUrl.lastIndexOf(marker) + marker.length));
        const data = responses[type];
        if (!data) {
            await send("Fetch.continueRequest", {requestId: params.requestId});
            return;
        }

        await send("Fetch.fulfillRequest", {
            requestId: params.requestId,
            responseCode: 200,
            responseHeaders: [{name: "Content-Type", value: "application/json"}],
            body: Buffer.from(JSON.stringify({ok: true, data})).toString("base64"),
        });
    });

    await send("Fetch.enable", {
        patterns: Object.keys(responses).map((type) => ({
            urlPattern: `*/rpc/${type}`,
            requestStage: "Request",
        })),
    });
}

async function capture(name) {
    await evaluate(`(() => {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        return true;
    })()`);
    await sleep(100);
    const {data} = await send("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
        captureBeyondViewport: false,
    });
    const bytes = Buffer.from(data, "base64");
    const pngWidth = bytes.readUInt32BE(16);
    const pngHeight = bytes.readUInt32BE(20);
    if (pngWidth !== width || pngHeight !== height) {
        throw new Error(`${name} is ${pngWidth}x${pngHeight}, expected ${width}x${height}`);
    }
    const file = path.join(out, name);
    fs.writeFileSync(file, bytes);
    console.log(`wrote ${name} (${pngWidth}x${pngHeight}, ${bytes.length} bytes)`);
}

async function setViewport() {
    await send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: false,
        screenWidth: width,
        screenHeight: height,
    });
    await waitForExpression(`window.innerWidth === ${width} && window.innerHeight === ${height}`,
        `${width}x${height} viewport`);
}

async function openFolderViaSidebar(folderPath) {
    const clicked = await evaluate(`(() => {
        const wanted = ${JSON.stringify(folderPath)}.toLowerCase();
        const button = [...document.querySelectorAll('aside button')]
            .find((item) => {
                const tooltip = (item.getAttribute('data-tooltip') ?? item.getAttribute('title') ?? '').toLowerCase();
                return tooltip === wanted;
            });
        if (!button) return false;
        button.click();
        return true;
    })()`);

    if (!clicked) {
        // The rail can show only icons; a keyboard shortcut is not available for folders, so type
        // the path into the location bar as the fallback.
        await navigateViaLocationBar(folderPath);
    }
}

async function navigateViaLocationBar(folderPath) {
    await sendShortcut({key: "l", code: "KeyL", vk: 76, modifiers: 2});
    await waitForExpression(`document.activeElement?.tagName === 'INPUT'`, "location input");
    await evaluate(`(() => {
        const input = document.activeElement;
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        setter.call(input, ${JSON.stringify(folderPath)});
        input.dispatchEvent(new Event('input', {bubbles: true}));
        input.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true}));
        return true;
    })()`);
    await sleep(250);
}

async function openView(title) {
    const titles = {Overview: "Overview", Settings: "Settings"};

    for (let attempt = 0; attempt < 5; attempt++) {
        const clicked = await evaluate(`(() => {
            const wanted = ${JSON.stringify(titles[title] ?? title)};
            const button = [...document.querySelectorAll('aside button')]
                .find((item) => item.getAttribute('data-tooltip') === wanted
                    || item.getAttribute('title') === wanted
                    || item.textContent?.trim() === wanted);
            if (!button) return false;
            button.click();
            return true;
        })()`);
        if (clicked) return;
        await sleep(200);
    }

    // Fallback to the default shortcuts if the rail labels are unavailable.
    if (title === "Overview")
        await sendShortcut({key: "o", code: "KeyO", vk: 79, modifiers: 10});
    else
        await sendShortcut({key: ",", code: "Comma", vk: 188, modifiers: 2});
}

async function sendShortcut({key, code, vk, modifiers}) {
    const down = {
        type: "rawKeyDown",
        modifiers,
        key: modifiers & 8 ? key.toUpperCase() : key,
        code,
        windowsVirtualKeyCode: vk,
        nativeVirtualKeyCode: vk,
    };
    await send("Input.dispatchKeyEvent", down);
    await send("Input.dispatchKeyEvent", {...down, type: "keyUp"});
}

async function clickRow(rowPath) {
    const point = await evaluate(`(() => {
        const wanted = ${JSON.stringify(rowPath)}.toLowerCase();
        const row = [...document.querySelectorAll('[data-path]')]
            .find((item) => (item.getAttribute('data-path') ?? '').toLowerCase() === wanted);
        if (!row) return null;
        row.scrollIntoView({block: 'nearest'});
        const rect = row.getBoundingClientRect();
        return {
            x: rect.left + Math.min(Math.max(rect.width * 0.3, 140), Math.max(140, rect.width - 40)),
            y: rect.top + rect.height / 2,
        };
    })()`);

    if (!point)
        throw new Error(`Could not find row ${rowPath}`);

    await send("Input.dispatchMouseEvent", {type: "mouseMoved", x: point.x, y: point.y});
    await send("Input.dispatchMouseEvent", {
        type: "mousePressed", x: point.x, y: point.y, button: "left", buttons: 1, clickCount: 1,
    });
    await send("Input.dispatchMouseEvent", {
        type: "mouseReleased", x: point.x, y: point.y, button: "left", buttons: 0, clickCount: 1,
    });
    await send("Input.dispatchMouseEvent", {type: "mouseMoved", x: Math.round(width / 2), y: height - 3});
}

async function waitForRow(rowPath) {
    await waitForExpression(`(() => {
        const wanted = ${JSON.stringify(rowPath)}.toLowerCase();
        return [...document.querySelectorAll('[data-path]')]
            .some((item) => (item.getAttribute('data-path') ?? '').toLowerCase() === wanted);
    })()`, `row ${rowPath}`);
}

async function settle() {
    await evaluate(`document.fonts.ready.then(() => true)`);
    await waitForImages();
    await sleep(650);
}

async function waitForImages() {
    await evaluate(`Promise.race([
        Promise.all([...document.images]
            .filter((img) => {
                const rect = img.getBoundingClientRect();
                return rect.width > 0 && rect.height > 0;
            })
            .map((img) => img.complete && img.naturalWidth > 0
                ? true
                : new Promise((resolve) => {
                    img.addEventListener('load', resolve, {once: true});
                    img.addEventListener('error', resolve, {once: true});
                    setTimeout(resolve, 3000);
                }))).then(() => true),
        new Promise((resolve) => setTimeout(() => resolve(true), 4000)),
    ])`);
}

async function waitForExpression(expression, label) {
    const deadline = Date.now() + timeout;
    let lastError;
    while (Date.now() < deadline) {
        try {
            if (await evaluate(expression))
                return;
        } catch (error) {
            lastError = error;
        }
        await sleep(120);
    }
    const state = await evaluate(`(() => ({
        url: location.href,
        title: document.title,
        text: (document.body?.innerText ?? '').slice(0, 500),
    }))()`).catch(() => null);
    throw new Error(`Timed out waiting for ${label}${lastError ? ` (${lastError.message})` : ""}: ${JSON.stringify(state)}`);
}

async function evaluate(expression) {
    const result = await send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
        userGesture: true,
    });
    if (result.exceptionDetails) {
        const details = result.exceptionDetails.exception?.description
            ?? result.exceptionDetails.text
            ?? "evaluation failed";
        throw new Error(details);
    }
    return result.result?.value;
}

async function waitForTarget(debugPort, waitMs) {
    const deadline = Date.now() + waitMs;
    let lastError;
    while (Date.now() < deadline) {
        try {
            const response = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
            const targets = await response.json();
            const pages = targets.filter((item) => item.type === "page");
            const page = pages.find((item) => /^(yafm:\/\/|http:\/\/127\.0\.0\.1:3100\/)/i.test(item.url))
                ?? pages.find((item) => item.url && !item.url.startsWith("devtools://"))
                ?? pages[0];
            if (page?.webSocketDebuggerUrl)
                return page;
        } catch (error) {
            lastError = error;
        }
        await sleep(150);
    }
    throw new Error(`DevTools endpoint on port ${debugPort} did not expose a page: ${lastError?.message ?? "timeout"}`);
}

function connect(url) {
    return new Promise((resolve, reject) => {
        const socket = new WebSocket(url);
        socket.addEventListener("open", () => {
            socket.addEventListener("message", (event) => {
                const message = JSON.parse(typeof event.data === "string" ? event.data : event.data.toString());
                if (message.id === undefined) {
                    const handler = eventHandlers.get(message.method);
                    if (handler)
                        void handler(message.params).catch((error) =>
                            console.error(`CDP event ${message.method} failed: ${error?.message ?? error}`));
                    return;
                }
                const waiter = pending.get(message.id);
                if (!waiter) return;
                pending.delete(message.id);
                if (message.error)
                    waiter.reject(new Error(`${message.error.message ?? "CDP command failed"} (${message.error.code ?? ""})`));
                else
                    waiter.resolve(message.result);
            });
            socket.addEventListener("close", () => {
                for (const waiter of pending.values())
                    waiter.reject(new Error("DevTools connection closed"));
                pending.clear();
            });
            resolve(socket);
        }, {once: true});
        socket.addEventListener("error", () => reject(new Error(`Could not connect to ${url}`)), {once: true});
    });
}

function onEvent(method, handler) {
    eventHandlers.set(method, handler);
}

function send(method, params = {}) {
    const socket = client;
    if (!socket || socket.readyState !== WebSocket.OPEN)
        return Promise.reject(new Error(`DevTools socket is not open for ${method}`));
    const id = nextId++;
    return new Promise((resolve, reject) => {
        pending.set(id, {resolve, reject});
        socket.send(JSON.stringify({id, method, params}));
    });
}

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseArgs(argv) {
    const parsed = {};
    for (let i = 0; i < argv.length; i++) {
        if (!argv[i].startsWith("--")) continue;
        const key = argv[i].slice(2);
        const value = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : "true";
        parsed[key] = value;
    }
    return parsed;
}
