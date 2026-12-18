<div align="center">
  <img src="icon.svg" alt="" width="120">
  <h1>Yet Another File Manager</h1>
  <p><strong>把所有東西放進一個視窗的檔案管理員。</strong></p>
  <p>
    <a href="https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/">網站</a> ·
    <a href="https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/en-US/docs/Getting-Started/">文件</a>
  </p>
  <p>
    <a href="README.md">English</a> ·
    <a href="README.ja.md">日本語</a> ·
    <a href="README.zh-CN.md">简体中文</a>
  </p>
</div>

分頁、壓縮檔、標籤與相簿都在同一個視窗裡的桌面檔案管理員。

<div align="center">
  <a href="docs/main-window.png"><img src="docs/main-window.png" alt="主視窗" width="880"></a>
  <br>
  <em>主視窗，含詳細資料面板</em>
  <br><br>
  <a href="docs/overview.png"><img src="docs/overview.png" alt="概覽" width="880"></a>
  <br>
  <em>概覽</em>
  <br><br>
  <a href="docs/settings.png"><img src="docs/settings.png" alt="設定頁" width="880"></a>
  <br>
  <em>設定：配色預設集與區段清單</em>
</div>

## 其他軟體沒有的

- **分割檢視** — 多個資料夾以分頁開啟，兩個並排顯示；每個分頁有自己的歷史記錄。
- **概覽** — 由面板組成的首頁：快速存取、常用、最近、磁碟機、共享、收藏與任意資料夾，一到五欄。
- **標籤** — 只有一個全域目錄：在任何資料夾裡都能給檔案與資料夾加標籤，每個標籤一種顏色；改名或
  改色會一次套用到所有資料夾。
- **相簿** — 把指定資料夾裡的圖片依日期分組，雙擊即可原尺寸檢視。
- **壓縮檔** — 把 ZIP、7z、RAR、TAR 與 7-Zip 能讀的格式當成資料夾開啟，分割與加密的也一樣；建立
  ZIP、7z、TAR 時可指定 AES 與分割，ZIP 還可選擇壓縮方式。Unity 的 `.unitypackage` 會依每個資產的
  `pathname` 顯示原始專案樹（檔案連同其 `.meta`，資料夾顯示為資料夾），並隱藏套件中的 `preview.png`。
- **分享** — 把資料夾提供給已配對的裝置，或同一網路中的任何瀏覽器。
- **資源回收筒** — 還原、永久刪除，還能看到其他使用者的資源回收筒裡剩下的東西。
- **操作歷史** — 狀態中心列出這次工作階段做過的動作，任何一筆都能復原。
- **檔案托盤** — 用來暫放馬上要貼上的東西的架子：可以把任何資料夾裡選取的項目拖上去，它也會同步系統
  剪貼簿，其他應用程式裡複製的內容同樣會出現在這裡。
- **搜尋** — 區分大小寫、正規表示式，輸入時把其餘項目變淡或隱藏。
- **給指令碼用的選擇器** — 用 `yafm --pick-folder` / `--pick-file` 取代系統對話框。
- **圖片預覽** — 所有圖片縮圖與預覽都由 Rust `yafm-media` 後端解碼，並以靜態或動態 WebP 提供，
  包括 SVG/SVGZ、AVIF/HEIC 與動態 GIF/APNG/WebP。不使用系統圖片解碼器。影片畫面與 Web 檢視無法
  播放的格式則由 Rust 的 FFmpeg 後端 `yafm-video`（`libavformat`、`libavcodec`、`libswscale`、
  `libswresample`，可用時啟用硬體解碼）處理，轉碼為 WebM 後透過本機回環 HTTP 串流交給真正的
  `<video>` 元素播放。音訊直接在 Web 檢視播放。
- **模型預覽** — 3D 模型的縮圖由 Rust `yafm-model` 後端渲染為 PNG，在清單、格狀與預覽欄顯示
  （STL、OBJ+MTL、PLY、glTF/GLB/VRM、3MF、OFF、FBX、DAE、3DS、AMF）；詳細面板使用 Three.js
  互動檢視器，支援拖曳旋轉、滾輪／雙指縮放與雙擊重設，WebGL 或 loader 無法使用時退回靜態縮圖。
  Blender `.blend`（未壓縮、gzip 或 zstd）在格狀使用檔案內嵌的 `TEST` 預覽圖作為縮圖，並在
  詳細面板由 Rust 擷取網格轉換為 GLB，以 Three.js 檢視器互動檢視；沒有可用幾何資料的檔案退回
  靜態內嵌預覽。目前只顯示材質基礎色，不渲染圖片貼圖、修改器、骨架變形或播放動畫。
- **佔用徽章** — 被其他程式開啟的檔案、DLL/.so 與資料夾會在剪下、處理中徽章旁顯示正在使用的
  程式名稱，tooltip 列出 PID 與執行檔路徑。Windows 使用刪除權限鎖探測＋批次 Restart Manager
  查詢；Linux 每次只為可見批次掃描一次 `/proc` 的檔案描述符、映射檔案、工作目錄與鎖。資料夾只檢查
  執行中的程式映像與最多 32 個直接子項目的鎖定，不遞迴整棵樹。只檢查視窗附近的項目，並批次合併
  與短暫快取。
- **速度** — 每個資料夾的小型索引（或一個中央資料庫）、延遲載入的圖示，以及處理批次工作的 Rust
  輔助程式。

## 用了什麼

- **C# / .NET 11** — 檔案操作、Shell 整合、資源回收筒、圖示、SQLite 索引與托盤圖示。
- **React 19 + TypeScript**（ **Vite**、 **styled-components**） — 介面。只負責顯示，透過 JSON 訊息與
  C# 端溝通。
- **Photino.NET** — 桌面外殼。Web 檢視來自系統：Windows 用 WebView2，Linux 用 WebKitGTK。
- **Rust**（`Native/yafm-native`、`Native/yafm-media`、`Native/yafm-video` 與 `Native/yafm-model`） —
  `yafm-native` 負責相簿掃描、壓縮檔（建立 ZIP/7z 與壓縮檔 ABI）、量測與刪除目錄樹；`yafm-media`
  負責所有圖片解碼，並將縮圖編碼為靜態或動態 WebP；`yafm-video` 負責探測影片、繪製封面畫格並
  串流輸出轉碼後的 WebM；`yafm-model` 負責解析 3D 模型、探測幾何資訊並渲染 PNG 縮圖。四者都是
  建置的一部分：沒有 cargo 建置會停止，缺少函式庫應用程式無法啟動。

## 安裝

發佈版本自帶 .NET 執行階段；Windows 套件內也包含精簡的 FFmpeg 執行階段 DLL。Linux 則使用發行版
提供的系統程式庫，Linux 套件已在相依欄位宣告，套件管理器會自動安裝。

| 檔案                                          | 適用                                                            |
|-----------------------------------------------|-----------------------------------------------------------------|
| `YetAnotherFileManager-<version>-win-x64.msi` | Windows（以使用者為單位，免管理員權限）                         |
| `yafm-<version>-1.fcXX.x86_64.rpm`            | Fedora — `sudo dnf install ./yafm-<version>-*.rpm`              |
| `yafm_<version>_amd64.deb`                    | Debian / Ubuntu — `sudo apt install ./yafm_<version>_amd64.deb` |
| `yafm-<version>-1-x86_64.pkg.tar.zst`         | Arch — `sudo pacman -U yafm-<version>-1-x86_64.pkg.tar.zst`     |

Windows 10/11 內建 WebView2；建置沒有程式碼簽章，第一次執行時 SmartScreen 可能提示一次。Linux 需要
WebKitGTK 4.1、GTK 3、libnotify、ICU、OpenSSL、zlib、Kerberos、fontconfig、FreeType，以及 FFmpeg
執行階段程式庫（`ffmpeg`，或各發行版的 `libavformat`、`libavcodec`、`libswscale`、`libswresample`
套件；Fedora 可用 `ffmpeg-libs` 或 `ffmpeg-free` 系列程式庫套件）。Linux 套件已宣告這些相依，
`apt`、`dnf` 或 `pacman` 會自動安裝；手動複製執行檔時則需自行確保安裝。剪貼簿在 Wayland 使用
wl-clipboard，在 X11 使用 xclip；目前測試於 Fedora + KDE Plasma（Wayland）。

使用平鋪式視窗管理員時，要讓 Web 分享的授權視窗浮動：它是一個小對話框，應該顯示在程式上方，
而不是被排進格子。以 GlazeWM 為例：

```yaml
window_rules:
  - commands: ['ignore']
    match:
      - window_process: { equals: 'YetAnotherFileManager' }
        window_title: { regex: '^(Share access|共有アクセスの要求|分享访问请求|分享存取要求)$' }
```

指令碼可以用同一個選擇器取代系統對話框：

```bash
yafm --pick-folder [--multiple] [--initial <path>] [--output <file>]
yafm --pick-file --filter "*.png;*.jpg" [--multiple] [--initial <path>] [--output <file>]
```

選取的路徑會逐行輸出到標準輸出；取消時結束碼為 `1`。

## 建置

```bash
git clone https://github.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager.git
cd YetAnotherFileManager
dotnet build YetAnotherFileManager/YetAnotherFileManager.csproj   # 同時還原套件並執行 cargo
```

介面是獨立的 Vite 專案。請先建置 .NET 專案（或執行 `dotnet restore`）：它的 `prebuild` 步驟會使用
已還原的 `Photino.NET.Utils` NuGet 套件裡的 CodeGen DLL。

```bash
cd YetAnotherFileManager/UserInterface
npm install
npm run build     # 輸出到 Resources/wwwroot，Release 建置會使用它
npm run dev       # Debug 建置連接這裡: http://127.0.0.1:3100
```

開發伺服器會把 `/data` 轉給 Debug 建置開在 3101 的資料伺服器，頁面與資料因此是同一個 origin。
3101 被占用時，開發伺服器與程式都設同一個 `YAFM_DEV_PORT` 即可；否則程式會帶著埠號停下。

Release 建置不會為介面啟動本機伺服器：介面、頁面的呼叫與資料都由程式自己透過 `yafm://` scheme
直接回應。只有 FFmpeg 影片後備串流輸出轉碼時才會開啟本機回環 HTTP 連接埠。

cargo 是必要的，缺少時建置會停止。Windows 上 FFmpeg 的標頭與匯入函式庫來自 `FFmpeg.LGPL`
NuGet 套件，精簡 LGPL 執行階段 DLL 則提交在 `YetAnotherFileManager/Native/ffmpeg/win-x64`，
可用 `scripts/ffmpeg-slim/build.sh` 重建；Linux 建置需要 `pkg-config`、FFmpeg 開發函式庫
（`libavformat`、`libavcodec`、`libavutil`、`libswscale`、`libswresample`；Debian/Ubuntu 為
`libavformat-dev libavcodec-dev libavutil-dev libswscale-dev libswresample-dev`），以及供 bindgen
使用的 `libclang`。網站與文件在 `Site`：

```bash
cd Site
npm install
npm run dev
```

## 致謝

- [Sigma File Manager](https://github.com/aleksey-hoffman/sigma-file-manager)（Aleksey Hoffman） —
  早期版面與功能組成的參考。

## 授權

MIT — 見 [LICENSE](LICENSE)。
