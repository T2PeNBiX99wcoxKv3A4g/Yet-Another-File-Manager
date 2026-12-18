# Performance instrumentation

The listing and startup paths log lightweight timings when explicitly enabled. Both switches are off
by default and cost only a branch when disabled.

## Backend

Start the app with the environment variable:

```powershell
$env:YAFM_PERF = "1"
```

Serilog then logs `listing.walk`, `listing.page` and `fs.list.meta` lines with timings, sizes and
paths, beside the existing window-created and interface-ready startup lines.

## Frontend

Enable the frontend timings by either:

- opening the app with `?yafmPerf=1` added to the page URL (for example the Vite dev URL
  `http://127.0.0.1:3100/?yafmPerf=1`), or
- running `localStorage.setItem("yafmPerf", "1")` in the WebView devtools and reloading, or
- setting `window.__yafmPerfEnabled = true` before the page script runs, or returning
  `perf: true` from the host's `app.info`/`app.bootstrap` payload (future backend support).

While enabled, concise lines go through the shared frontend log bridge:

- `perf.startup.bootstrap` — `app.bootstrap` round trip in ms.
- `perf.startup.listing.meta` — first listing metadata response, since page start and folder open.
- `perf.startup.listing.page` — first page fetched and decoded.
- `perf.startup.firstPaint` — first list rows committed and painted.
- `perf.folder.open` — one line per folder open with path, row count, total and
  `navToMetaMs`, `metaToPageMs`, `pageToPaintMs`, `totalMs`.

`window.__yafmPerf` is always exposed; when enabled it holds the recorded `marks`, `records` and
`folderTraces`, and can be toggled at runtime with `window.__yafmPerf.setEnabled(true)`.
