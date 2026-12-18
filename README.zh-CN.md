<div align="center">
  <img src="icon.svg" alt="" width="120">
  <h1>Yet Another File Manager</h1>
  <p><strong>把所有东西放进一个窗口的文件管理器。</strong></p>
  <p>
    <a href="https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/">网站</a> ·
    <a href="https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/en-US/docs/Getting-Started/">文档</a>
  </p>
  <p>
    <a href="README.md">English</a> ·
    <a href="README.ja.md">日本語</a> ·
    <a href="README.zh-TW.md">繁體中文</a>
  </p>
</div>

标签页、压缩包、标签和图库都在同一个窗口里的桌面文件管理器。

<div align="center">
  <a href="docs/main-window.png"><img src="docs/main-window.png" alt="主窗口" width="880"></a>
  <br>
  <em>主窗口，带详细信息面板</em>
  <br><br>
  <a href="docs/overview.png"><img src="docs/overview.png" alt="概览" width="880"></a>
  <br>
  <em>概览</em>
  <br><br>
  <a href="docs/settings.png"><img src="docs/settings.png" alt="设置页" width="880"></a>
  <br>
  <em>设置：颜色预设与分区列表</em>
</div>

## 其他软件没有的

- **分屏** — 多个文件夹以标签页打开，两个并排显示；每个标签页有自己的历史记录。
- **概览** — 由面板组成的主页：快速访问、常用、最近、驱动器、共享、收藏和任意文件夹，一到五列。
- **标签** — 只有一个全局目录：在任何文件夹里都能给文件和文件夹打标签，每个标签一种颜色；改名或
  改色会一次性作用到所有文件夹。
- **图库** — 把指定文件夹里的图片按日期分组，双击即可原尺寸查看。
- **压缩包** — 把 ZIP、7z、RAR、TAR 以及 7-Zip 能读的格式当作文件夹打开，分卷和加密的也一样；创建
  ZIP、7z、TAR 时可指定 AES 与分卷，ZIP 还可选择压缩方式。Unity 的 `.unitypackage` 会按每个资源的
  `pathname` 显示原始项目树（文件连同其 `.meta`，文件夹显示为文件夹），并隐藏包中的 `preview.png`。
- **共享** — 把文件夹提供给已配对的设备，或同一网络中的任何浏览器。
- **回收站** — 还原、永久删除，还能看到其他用户的回收站里剩下的东西。
- **操作历史** — 状态中心列出本次会话做过的操作，任意一条都能撤销。
- **文件托盘** — 用来暂存马上要粘贴的东西的架子：可以把任何文件夹里选中的项目拖上去，它也会同步系统
  剪贴板，其他应用里复制的内容同样会出现在这里。
- **搜索** — 区分大小写、正则表达式，输入时把其余项目变暗或隐藏。
- **给脚本用的选择器** — 用 `yafm --pick-folder` / `--pick-file` 代替系统对话框。
- **图片预览** — 所有图片缩略图和预览都由 Rust `yafm-media` 后端解码，并以静态或动态 WebP
  提供，包括 SVG/SVGZ、AVIF/HEIC 和动态 GIF/APNG/WebP。不使用系统图片解码器。视频帧和 Web 视图
  无法播放的格式由 Rust 的 FFmpeg 后端 `yafm-video`（`libavformat`、`libavcodec`、`libswscale`、
  `libswresample`，可用时启用硬件解码）处理，转码为 WebM 后通过本机回环 HTTP 流交给真正的
  `<video>` 元素播放。音频直接在 Web 视图中播放。
- **模型预览** — 3D 模型的缩略图由 Rust `yafm-model` 后端渲染为 PNG，在列表、网格和预览栏显示
  （STL、OBJ+MTL、PLY、glTF/GLB/VRM、3MF、OFF、FBX、DAE、3DS、AMF）；详细信息面板使用 Three.js
  交互查看器，支持拖动旋转、滚轮／双指缩放和双击重置，WebGL 或加载器不可用时退回静态缩略图。
  Blender `.blend`（未压缩、gzip 或 zstd）在网格中使用文件内嵌的 `TEST` 预览图作为缩略图，并在
  详细信息面板中由 Rust 抽出网格转换为 GLB，用 Three.js 视图交互查看；没有可用几何数据的文件
  退回静态内嵌预览。目前只显示材质基础色，不渲染图片贴图、修改器、骨骼变形或播放动画。
- **占用徽章** — 被其他程序打开的文件、DLL/.so 和文件夹会在剪切、处理中徽章旁显示正在使用的
  程序名称，tooltip 列出 PID 与可执行文件路径。Windows 使用删除权限锁探测＋批量 Restart Manager
  查询；Linux 每次只为可见批次扫描一次 `/proc` 的文件描述符、映射文件、工作目录和锁。文件夹只检查
  运行中的程序映像和最多 32 个直接子项目的锁定，不遍历整个目录树。只检查视口附近的路径，并进行
  批量合并和短暂缓存。
- **速度** — 每个文件夹的小型索引（或一个中央数据库）、延迟加载的图标，以及处理批量工作的 Rust 辅助程序。

## 用了什么

- **C# / .NET 11** — 文件操作、Shell 集成、回收站、图标、SQLite 索引和托盘图标。
- **React 19 + TypeScript**（ **Vite**、 **styled-components**） — 界面。只负责显示，通过 JSON 消息与
  C# 端通信。
- **Photino.NET** — 桌面外壳。Web 视图来自系统：Windows 用 WebView2，Linux 用 WebKitGTK。
- **Rust**（`Native/yafm-native`、`Native/yafm-media`、`Native/yafm-video` 和 `Native/yafm-model`） —
  `yafm-native` 负责图库扫描、压缩包（创建 ZIP/7z 与压缩包 ABI）、测量和删除目录树；`yafm-media`
  负责所有图片解码，并将缩略图编码为静态或动态 WebP；`yafm-video` 负责探测视频、绘制封面帧并流式
  输出转码后的 WebM；`yafm-model` 负责解析 3D 模型、探测几何信息并渲染 PNG 缩略图。它们都是
  构建的一部分：没有 cargo 构建会停止，缺少库应用无法启动。

## 安装

发布版本自带 .NET 运行时；Windows 包内还包含精简的 FFmpeg 运行时 DLL。Linux 使用发行版提供的系统库，
Linux 包已经在依赖中声明，包管理器会自动安装它们。

| 文件                                          | 适用                                                            |
|-----------------------------------------------|-----------------------------------------------------------------|
| `YetAnotherFileManager-<version>-win-x64.msi` | Windows（按用户安装，无需管理员权限）                           |
| `yafm-<version>-1.fcXX.x86_64.rpm`            | Fedora — `sudo dnf install ./yafm-<version>-*.rpm`              |
| `yafm_<version>_amd64.deb`                    | Debian / Ubuntu — `sudo apt install ./yafm_<version>_amd64.deb` |
| `yafm-<version>-1-x86_64.pkg.tar.zst`         | Arch — `sudo pacman -U yafm-<version>-1-x86_64.pkg.tar.zst`     |

Windows 10/11 自带 WebView2；构建没有代码签名，首次运行时 SmartScreen 可能提示一次。Linux 需要
WebKitGTK 4.1、GTK 3、libnotify、ICU、OpenSSL、zlib、Kerberos、fontconfig、FreeType，以及 FFmpeg
运行时库（`ffmpeg`，或各发行版的 `libavformat`、`libavcodec`、`libswscale`、`libswresample` 包；
Fedora 可以使用 `ffmpeg-libs` 或 `ffmpeg-free` 系列库包）。Linux 包已声明这些依赖，`apt`、`dnf`
或 `pacman` 会自动安装；手动复制的二进制文件则需要确保这些库已安装。剪贴板在 Wayland 使用
wl-clipboard，在 X11 使用 xclip；目前在 Fedora + KDE Plasma（Wayland）上测试。

使用平铺式窗口管理器时，要让 Web 分享的授权窗口浮动：它是一个小对话框，应该显示在程序上方，
而不是被排进格子。以 GlazeWM 为例：

```yaml
window_rules:
  - commands: ['ignore']
    match:
      - window_process: { equals: 'YetAnotherFileManager' }
        window_title: { regex: '^(Share access|共有アクセスの要求|分享访问请求|分享存取要求)$' }
```

脚本可以用同一个选择器代替系统对话框：

```bash
yafm --pick-folder [--multiple] [--initial <path>] [--output <file>]
yafm --pick-file --filter "*.png;*.jpg" [--multiple] [--initial <path>] [--output <file>]
```

选中的路径会逐行输出到标准输出；取消时退出码为 `1`。

## 构建

```bash
git clone https://github.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager.git
cd YetAnotherFileManager
dotnet build YetAnotherFileManager/YetAnotherFileManager.csproj   # 同时还会还原包并运行 cargo
```

界面是单独的 Vite 项目。请先构建 .NET 项目（或运行 `dotnet restore`）：它的 `prebuild` 步骤会使用
已还原的 `Photino.NET.Utils` NuGet 包中的 CodeGen DLL。

```bash
cd YetAnotherFileManager/UserInterface
npm install
npm run build     # 输出到 Resources/wwwroot，Release 构建会使用它
npm run dev       # Debug 构建连接这里: http://127.0.0.1:3100
```

开发服务器会把 `/data` 转发给 Debug 构建开在 3101 的数据服务器，页面与数据因此是同一个 origin。
3101 被占用时，开发服务器与程序都设置同一个 `YAFM_DEV_PORT` 即可；否则程序会带着端口号停下。

Release 构建不会为界面启动本地服务器：界面、页面的调用与数据都由程序自己通过 `yafm://` scheme
直接响应。只有 FFmpeg 视频后备流式输出转码时才会打开本机回环 HTTP 端口。

cargo 是必需的，缺少时构建会停止。Windows 上 FFmpeg 的头文件和导入库来自 `FFmpeg.LGPL`
NuGet 包，精简的 LGPL 运行时 DLL 提交在 `YetAnotherFileManager/Native/ffmpeg/win-x64`，可用
`scripts/ffmpeg-slim/build.sh` 重新构建；Linux 构建需要 `pkg-config`、FFmpeg 开发库
（`libavformat`、`libavcodec`、`libavutil`、`libswscale`、`libswresample`；Debian/Ubuntu 为
`libavformat-dev libavcodec-dev libavutil-dev libswscale-dev libswresample-dev`），以及供 bindgen
使用的 `libclang`。网站与文档在 `Site`：

```bash
cd Site
npm install
npm run dev
```

## 致谢

- [Sigma File Manager](https://github.com/aleksey-hoffman/sigma-file-manager)（Aleksey Hoffman） —
  早期布局与功能组成的参考。

## 许可

MIT — 见 [LICENSE](LICENSE)。
