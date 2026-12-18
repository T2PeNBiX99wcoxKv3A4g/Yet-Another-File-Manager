<div align="center">
  <img src="icon.svg" alt="" width="120">
  <h1>Yet Another File Manager</h1>
  <p><strong>すべてを 1 つのウィンドウにまとめるファイルマネージャー。</strong></p>
  <p>
    <a href="https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/">ウェブサイト</a> ·
    <a href="https://t2penbix99wcoxkv3a4g.github.io/Yet-Another-File-Manager/en-US/docs/Getting-Started/">ドキュメント</a>
  </p>
  <p>
    <a href="README.md">English</a> ·
    <a href="README.zh-CN.md">简体中文</a> ·
    <a href="README.zh-TW.md">繁體中文</a>
  </p>
</div>

タブ、アーカイブ、タグ、ギャラリーを 1 つのウィンドウにまとめたデスクトップ向けファイルマネージャーです。

<div align="center">
  <a href="docs/main-window.png"><img src="docs/main-window.png" alt="メインウィンドウ" width="880"></a>
  <br>
  <em>メインウィンドウ（詳細パネル付き）</em>
  <br><br>
  <a href="docs/overview.png"><img src="docs/overview.png" alt="概要" width="880"></a>
  <br>
  <em>概要</em>
  <br><br>
  <a href="docs/settings.png"><img src="docs/settings.png" alt="設定ページ" width="880"></a>
  <br>
  <em>設定: カラープリセット、セクション一覧</em>
</div>

## ほかのソフトにないもの

- **分割表示** — 複数のフォルダーをタブで開き、2 つを並べて表示。タブごとに履歴を持ちます。
- **概要** — クイックアクセス、よく使う、最近、ドライブ、共有、お気に入り、任意のフォルダーを
  1〜5 列のパネルで。
- **タグ** — 全体で 1 つの一覧。どのフォルダーからでもファイルとフォルダーに付けられ、色はタグごとに
  1 つ。名前や色を変えると、すべてのフォルダーに一度に反映されます。
- **ギャラリー** — 指定したフォルダーの画像を日付ごとにまとめ、ダブルクリックで原寸表示。
- **アーカイブ** — ZIP、7z、RAR、TAR と 7-Zip が読める形式をフォルダーとして開けます。分割ボリュームや
  パスワード付きも同様。ZIP・7z・TAR の作成では AES と分割、ZIP では圧縮方式も選べます。Unity の
  `.unitypackage` は各アセットの `pathname` から元のプロジェクトツリーとして開き（ファイルは
  `.meta` も一緒、フォルダーはフォルダーとして表示）、パッケージの `preview.png` は表示しません。
- **共有** — ペアリングした端末のアプリへ、または同じネットワークのブラウザーへフォルダーを公開。
- **ごみ箱** — 元に戻す、完全に削除。ほかのユーザーのごみ箱に残っているものも見えます。
- **操作の履歴** — 状態センターにこのセッションの操作が並び、どれでも元に戻せます。
- **ファイルトレイ** — これから貼り付けるものを載せておく棚。どのフォルダーの選択でも載せられ、システムの
  クリップボードも反映されるので、ほかのアプリでコピーしたものもここに現れます。
- **検索** — 大文字小文字の区別と正規表現。入力に合わせて、ほかの項目を薄く表示するか隠します。
- **スクリプト用のピッカー** — シェルのダイアログの代わりに `yafm --pick-folder` / `--pick-file`。
- **画像プレビュー** — すべての画像サムネイルとプレビューは Rust の `yafm-media` バックエンドが
  デコードし、静止またはアニメーションの WebP として返します（SVG/SVGZ、AVIF/HEIC、アニメーション
  GIF/APNG/WebP を含む）。OS の画像デコーダーは使いません。動画フレームと Web ビューが再生できない
  形式は Rust の FFmpeg バックエンド `yafm-video`（`libavformat`、`libavcodec`、`libswscale`、
  `libswresample` と利用可能なハードウェアデコード）が処理し、ループバック HTTP で WebM に
  トランスコードして実際の `<video>` 要素で再生します。音声は Web ビューで直接再生します。
- **モデルプレビュー** — 3D モデルのサムネイルは Rust `yafm-model` が PNG で描画し、一覧・グリッド・
  プレビューストリップに表示します（STL、OBJ+MTL、PLY、glTF/GLB/VRM、3MF、OFF、FBX、DAE、3DS、AMF）。
  詳細パネルでは Three.js のビューアでドラッグ回転、ホイール／ピンチ拡大縮小、ダブルクリックで
  表示リセットができ、WebGL や loader が使えない場合は静的サムネイルに戻ります。Blender の
  `.blend`（非圧縮、gzip、zstd）はグリッドのサムネイルにファイル内の `TEST` プレビュー画像を
  使い、詳細パネルでは Rust が抽出したメッシュを GLB に変換して Three.js ビューアで操作できます。
  ジオメトリを利用できないファイルは静的プレビューに戻ります。マテリアルは基本色のみで、
  画像テクスチャ、モディファイア、アーマチュア変形、アニメーション再生はまだ描画しません。
- **使用中バッジ** — ほかのプログラムが開いているファイル、DLL/.so、フォルダーには、切り取りや
  処理中の印の隣にプログラム名のバッジを表示し、ツールチップに PID と実行ファイルを並べます。
  Windows は削除アクセスのロック探査と Restart Manager のまとめ照会、Linux は表示中のまとまりごとに
  `/proc` を一度走査して fd・マップ済みファイル・作業ディレクトリ・ロックを確認します。フォルダーは
  実行中のイメージと直下最大 32 項目のロックだけを見て、巨大なツリーをたどりません。照会は
  画面付近のパスだけをまとめ、短時間キャッシュします。
- **速さ** — フォルダーごとの小さなインデックス（または中央データベース）、遅延読み込みのアイコン、
  まとまった処理を受け持つ Rust ヘルパー。

## 使っているもの

- **C# / .NET 11** — ファイル操作、シェル連携、ごみ箱、アイコン、SQLite インデックス、トレイアイコン。
- **React 19 + TypeScript**（ **Vite**、 **styled-components**） — インターフェース。表示のみを担当し、
  C# 側と JSON メッセージでやり取りします。
- **Photino.NET** — デスクトップシェル。Web ビューは OS のものを使います（Windows は WebView2、
  Linux は WebKitGTK）。
- **Rust**（`Native/yafm-native`、`Native/yafm-media`、`Native/yafm-video`、`Native/yafm-model`） —
  `yafm-native` がギャラリーの走査、アーカイブ（ZIP/7z の作成とアーカイブ ABI）、ツリーの計測と
  削除を担当し、`yafm-media` がすべての画像デコードとサムネイルの静止・アニメーション WebP
  エンコードを担当し、`yafm-video` が動画の調査、ポスター画像の生成、WebM ストリームの
  トランスコードを担当し、`yafm-model` が 3D モデルの解析、ジオメトリ情報と PNG サムネイルを
  担当します。どれもビルドの一部で、cargo がないとビルドが止まり、ライブラリがないとアプリは
  起動しません。

## インストール

公開ビルドは .NET ランタイムを同梱しており、Windows ではスリムな FFmpeg 実行時 DLL も含みます。
Linux ではディストリビューションが提供するシステムライブラリを使い、Linux パッケージの依存関係に
宣言されているため、パッケージマネージャーが自動でインストールします。

| ファイル                                      | 対象                                                            |
|-----------------------------------------------|-----------------------------------------------------------------|
| `YetAnotherFileManager-<version>-win-x64.msi` | Windows（ユーザー単位、管理者権限不要）                         |
| `yafm-<version>-1.fcXX.x86_64.rpm`            | Fedora — `sudo dnf install ./yafm-<version>-*.rpm`              |
| `yafm_<version>_amd64.deb`                    | Debian / Ubuntu — `sudo apt install ./yafm_<version>_amd64.deb` |
| `yafm-<version>-1-x86_64.pkg.tar.zst`         | Arch — `sudo pacman -U yafm-<version>-1-x86_64.pkg.tar.zst`     |

Windows 10/11 には WebView2 が入っています。コード署名はしていないため、初回に SmartScreen の警告が
出ることがあります。Linux では WebKitGTK 4.1、GTK 3、libnotify、ICU、OpenSSL、zlib、Kerberos、
fontconfig、FreeType と、FFmpeg 実行時ライブラリ（`ffmpeg`、各ディストリビューションの
`libavformat`・`libavcodec`・`libswscale`・`libswresample` パッケージ。Fedora では `ffmpeg-libs`
または `ffmpeg-free` 系ライブラリパッケージ）が必要です。Linux パッケージはこれらの依存関係を
宣言しているため、`apt`・`dnf`・`pacman` が自動でインストールします。手動でコピーしたバイナリを
動かす場合は、これらが入っている必要があります。クリップボードは Wayland では wl-clipboard、
X11 では xclip を使います。Fedora + KDE Plasma（Wayland）で動作確認しています。

タイル型ウィンドウマネージャーでは、Web 共有の承認ウィンドウを浮かせてください。アプリの上に
出す小さなダイアログで、タイルに収めるものではありません。GlazeWM の例:

```yaml
window_rules:
  - commands: ['ignore']
    match:
      - window_process: { equals: 'YetAnotherFileManager' }
        window_title: { regex: '^(Share access|共有アクセスの要求|分享访问请求|分享存取要求)$' }
```

スクリプトからはシェルのダイアログの代わりに同じピッカーを使えます。

```bash
yafm --pick-folder [--multiple] [--initial <path>] [--output <file>]
yafm --pick-file --filter "*.png;*.jpg" [--multiple] [--initial <path>] [--output <file>]
```

選んだパスは 1 行ずつ標準出力に出ます。キャンセル時は終了コード `1` です。

## ビルド

```bash
git clone https://github.com/T2PeNBiX99wcoxKv3A4g/Yet-Another-File-Manager.git
cd YetAnotherFileManager
dotnet build YetAnotherFileManager/YetAnotherFileManager.csproj   # パッケージの復元と cargo も実行されます
```

インターフェースは別の Vite プロジェクトです。先に .NET プロジェクトをビルドするか
`dotnet restore` を実行してください。`prebuild` は復元済みの `Photino.NET.Utils` NuGet パッケージに
含まれる CodeGen DLL を使います。

```bash
cd YetAnotherFileManager/UserInterface
npm install
npm run build     # Resources/wwwroot に出力（Release ビルドが配信）
npm run dev       # Debug ビルドはこちらに接続: http://127.0.0.1:3100
```

開発サーバーは `/data` を Debug ビルドが 3101 で起動するデータサーバーへ転送するため、ページと
データは同じ origin になります。3101 が埋まっている場合は、開発サーバーとアプリの両方に同じ
`YAFM_DEV_PORT` を設定してください。設定しない場合、アプリはポート名を添えて停止します。

Release ビルドはインターフェース用のローカルサーバーを起動しません。画面、ページの呼び出し、
データはアプリ自身が `yafm://` スキームで直接返します。ループバック HTTP ポートは、FFmpeg の
動画フォールバックがトランスコードを配信するときだけ開きます。

cargo は必須で、ないとビルドが止まります。Windows では FFmpeg のヘッダーとインポート
ライブラリを `FFmpeg.LGPL` NuGet パッケージから取得し、スリムな LGPL 実行時 DLL は
`YetAnotherFileManager/Native/ffmpeg/win-x64` にコミットしており `scripts/ffmpeg-slim/build.sh`
で再ビルドできます。Linux ビルドでは `pkg-config`、FFmpeg 開発ライブラリ（`libavformat`、
`libavcodec`、`libavutil`、`libswscale`、`libswresample`。Debian/Ubuntu では
`libavformat-dev libavcodec-dev libavutil-dev libswscale-dev libswresample-dev`）、bindgen 用の
`libclang` が必要です。ウェブサイトとドキュメントは `Site` にあります。

```bash
cd Site
npm install
npm run dev
```

## クレジット

- [Sigma File Manager](https://github.com/aleksey-hoffman/sigma-file-manager)（Aleksey Hoffman） —
  レイアウトと機能構成の初期の参考。

## ライセンス

MIT — [LICENSE](LICENSE) を参照。
