<div align="center">
  <img src="icon.svg" alt="" width="120">
  <h1>Yet Another File Manager</h1>
  <p><strong>A file manager that keeps everything in one window.</strong></p>
  <p>
    <a href="https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/">Website</a> ·
    <a href="https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/en-US/docs/Getting-Started/">Documentation</a>
  </p>
  <p>
    <a href="README.ja.md">日本語</a> ·
    <a href="README.zh-CN.md">简体中文</a> ·
    <a href="README.zh-TW.md">繁體中文</a>
  </p>
</div>

A desktop file manager with tabs, archives, tags and a gallery in one window.

<div align="center">
  <a href="docs/main-window.png"><img src="docs/main-window.png" alt="The main window" width="880"></a>
  <br>
  <em>The main window, with the details panel</em>
  <br><br>
  <a href="docs/overview.png"><img src="docs/overview.png" alt="The overview" width="880"></a>
  <br>
  <em>The overview</em>
  <br><br>
  <a href="docs/settings.png"><img src="docs/settings.png" alt="The settings page" width="880"></a>
  <br>
  <em>Settings: colour presets and the section list</em>
</div>

## What it adds

- **Split view** — several folders as tabs, two of them side by side, each tab with its own history.
- **Overview** — a home page of panels: quick access, frequent, recent, drives, shared, favourites and
  any folder, in one to five columns.
- **Tags** — one global catalogue: tag files and folders from any folder, one colour per tag, and
  renaming or recolouring it changes every folder at once.
- **Gallery** — the folders you point it at, grouped by day, opened at full size on double click.
- **Archives** — open ZIP, 7z, RAR, TAR and the formats 7-Zip reads as folders, split volumes and
  passwords included; create ZIP, 7z or TAR, with AES and volumes, and a method of your choice for ZIP.
  Unity `.unitypackage` files open as the original project tree from each asset's `pathname` (files
  with their `.meta`, folder entries as folders), with the package `preview.png` hidden.
- **Sharing** — offer a folder to paired devices in this app, or to any browser on the network.
- **Recycle bin** — restore, delete for good, and see the leftovers of every profile, not just yours.
- **Undo history** — the status center lists what this session did, and any entry can be undone.
- **File tray** — a shelf for what you are about to paste: drop a selection from any folder onto it, and
  it mirrors the system clipboard, so what another app copied appears there too.
- **Search** — match case and regular expressions, dimming or hiding the rest as you type.
- **A picker for scripts** — `yafm --pick-folder` or `--pick-file` instead of a shell dialog.
- **Image previews** — all image thumbnails and previews are decoded by the Rust `yafm-media`
  backend and served as static or animated WebP, including SVG/SVGZ, AVIF/HEIC and animated
  GIF/APNG/WebP. No system image decoder is used. Video frames and formats the web view cannot
  play are handled by the Rust `yafm-video` FFmpeg backend (`libavformat`, `libavcodec`,
  `libswscale`, `libswresample`, with hardware decoding where available), which transcodes them to
  WebM streamed over loopback HTTP to a real `<video>` element. Audio plays directly in the web view.
- **Model previews** — 3D models get Rust `yafm-model` PNG thumbnails in the list, grid and preview
  strip (STL, OBJ+MTL, PLY, glTF/GLB/VRM, 3MF, OFF, FBX, DAE, 3DS and AMF), while the details pane
  opens an interactive Three.js viewer with drag rotation, wheel/pinch zoom and double-click reset;
  when WebGL or a loader is unavailable it falls back to the static thumbnail. Blender `.blend`
  files (uncompressed, gzip or zstd) use the embedded `TEST` preview image for grid thumbnails
  and open in the interactive Three.js viewer through mesh geometry extracted by Rust and
  converted to GLB; files without usable geometry fall back to the static embedded preview.
  Materials are shown with their base colours (image textures, modifiers, armature deformation
  and animation playback are not rendered yet).
- **In-use badges** — files, DLLs/.so libraries and folders held open by another program get a badge
  naming that program, next to the cut and busy marks, with PIDs and executable paths in the
  tooltip. Windows combines a delete-access lock probe with batched Restart Manager lookups; Linux
  scans `/proc` once per visible batch for file descriptors, mapped files, working directories and
  locks. Folders report running images and up to the first 32 immediate child locks so a huge tree
  is never walked just to draw a badge. Only paths near the viewport are checked, batched and
  cached briefly.
- **Fast** — a small index per folder (or one central database), lazy shell icons, and a Rust helper
  for the bulk work.

## What it is built with

- **C# on .NET 11** — the file system work, shell integration, trash, icons, the SQLite index and the
  tray icon.
- **React 19 + TypeScript**, bundled by **Vite** and styled with **styled-components** — the
  interface. It is presentation only and exchanges JSON messages with the C# side.
- **Photino.NET** — the desktop shell. The web view comes from the system: WebView2 on Windows,
  WebKitGTK on Linux.
- **Rust** (`Native/yafm-native`, `Native/yafm-media`, `Native/yafm-video` and `Native/yafm-model`) —
  `yafm-native` covers the gallery scan, archives (ZIP/7z creation and the archive ABI), and
  measuring or deleting a tree; `yafm-media` owns all image decoding and encodes thumbnails as
  static or animated WebP; `yafm-video` probes videos, draws poster frames and streams WebM
  transcodes; `yafm-model` parses 3D models, probes their geometry and renders PNG thumbnails.
  All are part of the build: cargo compiles them, the build fails without them, and the app does
  not start without the library.

## Install

Published builds are self-contained: the .NET runtime is inside, and on Windows so are the slim
FFmpeg runtime DLLs. Linux uses the platform libraries provided by the distribution; the Linux
packages declare their dependencies, so the package manager installs them automatically.

| File                                          | For                                                             |
|-----------------------------------------------|-----------------------------------------------------------------|
| `YetAnotherFileManager-<version>-win-x64.msi` | Windows, per user, no administrator rights                      |
| `yafm-<version>-1.fcXX.x86_64.rpm`            | Fedora — `sudo dnf install ./yafm-<version>-*.rpm`              |
| `yafm_<version>_amd64.deb`                    | Debian / Ubuntu — `sudo apt install ./yafm_<version>_amd64.deb` |
| `yafm-<version>-1-x86_64.pkg.tar.zst`         | Arch — `sudo pacman -U yafm-<version>-1-x86_64.pkg.tar.zst`     |

Windows 10 and 11 already have WebView2; the build is not code-signed, so SmartScreen may warn once.
Linux needs WebKitGTK 4.1, GTK 3, libnotify, ICU, OpenSSL, zlib, Kerberos, fontconfig and FreeType,
plus the FFmpeg runtime libraries (`ffmpeg`, or the `libavformat`, `libavcodec`, `libswscale` and
`libswresample` packages; Fedora can use `ffmpeg-libs` or its `ffmpeg-free` library packages). The
Linux packages declare these dependencies, so `apt`, `dnf` or `pacman` installs them automatically;
a manually copied binary needs them present. The clipboard uses wl-clipboard on Wayland or xclip on
X11, and the build is tested on Fedora with KDE Plasma on Wayland.

A tiling window manager has to leave the web share approval window alone: it is a small dialog that
belongs on top of the app instead of in a tile. For GlazeWM:

```yaml
window_rules:
  - commands: ['ignore']
    match:
      - window_process: { equals: 'YetAnotherFileManager' }
        window_title: { regex: '^(Share access|共有アクセスの要求|分享访问请求|分享存取要求)$' }
```

Scripts can use the same picker instead of a shell dialog:

```bash
yafm --pick-folder [--multiple] [--initial <path>] [--output <file>]
yafm --pick-file --filter "*.png;*.jpg" [--multiple] [--initial <path>] [--output <file>]
```

The chosen paths go to standard output, one per line. Cancelling exits with `1`.

## Build

```bash
git clone https://github.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager.git
cd YetAnotherFileManager
dotnet build YetAnotherFileManager/YetAnotherFileManager.csproj   # restores packages and runs cargo as well
```

The interface is its own Vite project. Build the .NET project first (or run `dotnet restore`): its
`prebuild` step uses the CodeGen DLL from the restored `Photino.NET.Utils` NuGet package.

```bash
cd YetAnotherFileManager/UserInterface
npm install
npm run build     # writes Resources/wwwroot, which a Release build serves
npm run dev       # a Debug build talks to this: http://127.0.0.1:3100
```

The dev server forwards `/data` to the data server a Debug build starts on port 3101, so the page and
its data share one origin. Set `YAFM_DEV_PORT` for both the dev server and the app when that port is
already taken; the app stops with a message naming the port otherwise.

A Release build starts no local server for the interface: the interface, the page's calls and its
data are answered by the app itself over its own `yafm://` scheme. A loopback HTTP port opens only
when the FFmpeg video fallback streams a transcode.

Cargo is required; the build stops without it. On Windows the FFmpeg headers and import libraries
come from the `FFmpeg.LGPL` NuGet package, while the slim LGPL runtime DLLs are committed under
`YetAnotherFileManager/Native/ffmpeg/win-x64` and rebuilt with `scripts/ffmpeg-slim/build.sh`; Linux
builds need `pkg-config`, the FFmpeg development libraries (`libavformat`, `libavcodec`, `libavutil`,
`libswscale`, `libswresample`; on Debian/Ubuntu `libavformat-dev libavcodec-dev libavutil-dev
libswscale-dev libswresample-dev`) and `libclang` for bindgen. The website and its documentation live
in `Site`:

```bash
cd Site
npm install
npm run dev
```

## Credits

- [Sigma File Manager](https://github.com/aleksey-hoffman/sigma-file-manager) by Aleksey Hoffman —
  an early design reference for the layout and the feature set.

## License

MIT — see [LICENSE](LICENSE).
