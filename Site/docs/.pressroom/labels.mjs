/**
 * The text of the site, one block per language. The language list comes from these keys, in this
 * order, so adding a block is all it takes to add a language.
 */
export const labels = {
    "en-US": {
        language: "English",
        nav: {
            home: "Home",
            docs: "Documentation",
            version: "Version"
        },
        docs: {
            setup: "Getting started",
            reference: "Reference",
            history: "History"
        },
        titles: {Changelog: "Changelog"},
        footer: {
            message: "Released under the MIT License.",
            copyright: "Copyright © 2026-present yukiyosanako / ゆきよさなこ"
        },
        creditsBefore: "An early design reference for the layout and the feature set: ",
        creditsLink: "Sigma File Manager",
        creditsAfter: ".",
        theme: {
            outline: "On this page",
            returnToTop: "Return to top",
            previous: "Previous",
            next: "Next",
            lastUpdated: "Last updated",
            editLink: "Edit this page",
            feedback: "Found a mistake? Open an issue",
            search: "Search",
            searchPlaceholder: "Search the documentation",
            noResults: "No results",
            loading: "Loading…",
            appearance: "Appearance",
            language: "Language",
            menu: "Menu",
            skip: "Skip to content",
            copy: "Copy",
            copied: "Copied",
            notFound: "This page does not exist.",
            backHome: "Back to the start",
            navigateHint: "↑ ↓ to navigate · Enter to open · Esc to close"
        },
        home: {
            tagline: "A file manager that keeps everything in one window.",
            download: "Download",
            documentation: "Documentation",
            mainWindow: "The main window, with the details panel",
            mainWindowAlt: "The Yet Another File Manager main window",
            whatTitle: "What it does",
            whatText: "Yet Another File Manager browses folders in a list or a grid, previews pictures, video and documents beside them, and keeps tabs, a split view, a search, a gallery, per-folder tags and a recycle bin in the same window. It runs on Windows and Linux from the same code base.",
            popupTitle: "The overview",
            popupText: "A home page made of panels: Quick access, frequent folders, recent items, drives and any folder you pin, in one, two or three columns. Any panel opens as a tab.",
            popupCaption: "The overview, with its panels",
            popupAlt: "The overview, with its panels",
            featuresTitle: "Features",
            features: [
                {
                    name: "Tabs and split view",
                    text: "Open several folders at once and show two of them side by side. Tabs remember their own history and the view each folder had."
                },
                {
                    name: "List and grid",
                    text: "Sort by any column, pick the columns you want, and let each folder remember its own list or grid mode, icon size and tile height."
                },
                {
                    name: "Previews",
                    text: "Pictures, video, PDFs and text files appear beside the list or under it. The details panel shows size, dates, link targets and attributes."
                },
                {
                    name: "Overview",
                    text: "A home page made of panels: Quick access, frequent folders, recent items, drives and any folder you pin, in one, two or three columns."
                },
                {
                    name: "Search",
                    text: "A floating find bar that filters as you type, with match case, regular expressions, and a choice between dimming and hiding the rest."
                },
                {
                    name: "Tags",
                    text: "Give files and folders coloured tags, browse them in the catalogue, and rename or remove a tag everywhere at once."
                },
                {
                    name: "Gallery",
                    text: "Point it at the folders that hold pictures and it groups every image by day, with a full-size viewer one double click away."
                },
                {
                    name: "Recycle bin",
                    text: "Restore what you deleted, remove it for good, and see the leftover records whose files are already gone."
                },
                {
                    name: "Themes and languages",
                    text: "Pick the accent and secondary colours, save your own presets, and switch the interface language at any time."
                }
            ],
            installTitle: "Install",
            readme: "README",
            platforms: [
                {
                    name: "Windows",
                    note: "x64 installer (.msi)"
                },
                {
                    name: "Fedora",
                    note: "x86_64 (.rpm)"
                },
                {
                    name: "Debian / Ubuntu",
                    note: "amd64 (.deb)"
                },
                {
                    name: "Arch Linux",
                    note: "x86_64 (.pkg.tar.zst)"
                }
            ],
            installWindows: "The build is self-contained: the .NET runtime is bundled. Windows 11 includes the WebView2 runtime; Windows 10 needs it installed first, from [Microsoft Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/).",
            installLinux: "The build is self-contained: the .NET runtime is bundled. Linux needs WebKitGTK 4.1 and libnotify, which the packages pull in."
        }
    },

    "ja-JP": {
        language: "日本語",
        nav: {
            home: "ホーム",
            docs: "ドキュメント",
            version: "バージョン"
        },
        docs: {
            setup: "はじめに",
            reference: "リファレンス",
            history: "更新履歴"
        },
        titles: {Changelog: "変更履歴"},
        footer: {
            message: "MIT ライセンスで公開しています。",
            copyright: "Copyright © 2026-present yukiyosanako / ゆきよさなこ"
        },
        creditsBefore: "レイアウトと機能の参考: ",
        creditsLink: "Sigma File Manager",
        creditsAfter: "。",
        theme: {
            outline: "このページ",
            returnToTop: "トップへ戻る",
            previous: "前へ",
            next: "次へ",
            lastUpdated: "最終更新",
            editLink: "このページを編集",
            feedback: "間違いを見つけましたか？Issue を作成",
            search: "検索",
            searchPlaceholder: "ドキュメントを検索",
            noResults: "見つかりませんでした",
            loading: "読み込み中…",
            appearance: "外観",
            language: "言語",
            menu: "メニュー",
            skip: "本文へ移動",
            copy: "コピー",
            copied: "コピーしました",
            notFound: "このページは存在しません。",
            backHome: "最初に戻る",
            navigateHint: "↑ ↓ で移動 · Enter で開く · Esc で閉じる"
        },
        home: {
            tagline: "すべてを 1 つのウィンドウにまとめるファイルマネージャー。",
            download: "ダウンロード",
            documentation: "ドキュメント",
            mainWindow: "詳細パネルを開いたメインウィンドウ",
            mainWindowAlt: "Yet Another File Manager のメインウィンドウ",
            whatTitle: "できること",
            whatText: "Yet Another File Manager はフォルダーをリストまたはグリッドで表示し、画像・動画・ドキュメントをその横でプレビューします。タブ、分割表示、検索、ギャラリー、フォルダーごとのタグ、ごみ箱を同じウィンドウにまとめています。Windows と Linux で同じコードを使っています。",
            popupTitle: "概要",
            popupText: "パネルで作るホーム画面です。クイックアクセス、よく使うフォルダー、最近の項目、ドライブ、ピン留めしたフォルダーを 1〜3 列で並べられ、どのパネルもタブで開けます。",
            popupCaption: "パネルが並ぶ概要",
            popupAlt: "パネルが並ぶ概要",
            featuresTitle: "機能",
            features: [
                {
                    name: "タブと分割表示",
                    text: "複数のフォルダーを同時に開き、そのうち 2 つを並べて表示できます。タブはそれぞれの履歴を、フォルダーはそれぞれの表示方法を覚えます。"
                },
                {
                    name: "リストとグリッド",
                    text: "任意の列で並べ替え、表示する列を選べます。フォルダーごとにリスト／グリッド、アイコンサイズ、タイルの高さを記憶します。"
                },
                {
                    name: "プレビュー",
                    text: "画像、動画、PDF、テキストがリストの横または下に表示されます。詳細パネルにはサイズ、日時、リンク先、属性が出ます。"
                },
                {
                    name: "概要",
                    text: "パネルで作るホーム画面です。クイックアクセス、よく使うフォルダー、最近の項目、ドライブ、ピン留めしたフォルダーを 1〜3 列で並べられます。"
                },
                {
                    name: "検索",
                    text: "入力しながら絞り込むフローティング検索バー。大文字と小文字の区別、正規表現、残りを淡色表示にするか非表示にするかを選べます。"
                },
                {
                    name: "タグ",
                    text: "ファイルやフォルダーに色付きのタグを付け、カタログから一覧できます。名前の変更や削除はすべてのフォルダーに一度で反映されます。"
                },
                {
                    name: "ギャラリー",
                    text: "画像のあるフォルダーを指定すると、すべての画像を日付ごとにまとめます。ダブルクリックで原寸表示になります。"
                },
                {
                    name: "ごみ箱",
                    text: "削除した項目を復元したり完全に削除したり、本体がすでにない残存レコードを確認したりできます。"
                },
                {
                    name: "テーマと言語",
                    text: "アクセント色とセカンダリ色を選び、独自のプリセットを保存できます。表示言語はいつでも切り替えられます。"
                }
            ],
            installTitle: "インストール",
            readme: "README",
            platforms: [
                {
                    name: "Windows",
                    note: "x64 インストーラー (.msi)"
                },
                {
                    name: "Fedora",
                    note: "x86_64 (.rpm)"
                },
                {
                    name: "Debian / Ubuntu",
                    note: "amd64 (.deb)"
                },
                {
                    name: "Arch Linux",
                    note: "x86_64 (.pkg.tar.zst)"
                }
            ],
            installWindows: "ビルドは自己完結型で、.NET ランタイムを同梱しています。Windows 11 には WebView2 ランタイムが含まれています。Windows 10 では [Microsoft Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/) から先にインストールしてください。",
            installLinux: "ビルドは自己完結型で、.NET ランタイムを同梱しています。Linux では WebKitGTK 4.1 と libnotify が必要で、パッケージが自動的に導入します。"
        }
    },

    "zh-Hans": {
        language: "简体中文",
        nav: {
            home: "主页",
            docs: "文档",
            version: "版本"
        },
        docs: {
            setup: "开始使用",
            reference: "参考",
            history: "更新记录"
        },
        titles: {Changelog: "更新日志"},
        footer: {
            message: "以 MIT 授权发布。",
            copyright: "Copyright © 2026-present yukiyosanako / ゆきよさなこ"
        },
        creditsBefore: "布局与功能的早期参考：",
        creditsLink: "Sigma File Manager",
        creditsAfter: "。",
        theme: {
            outline: "本页内容",
            returnToTop: "返回顶部",
            previous: "上一页",
            next: "下一页",
            lastUpdated: "最后更新",
            editLink: "编辑本页",
            feedback: "发现错误？提交 issue",
            search: "搜索",
            searchPlaceholder: "搜索文档",
            noResults: "没有找到结果",
            loading: "加载中…",
            appearance: "主题",
            language: "语言",
            menu: "菜单",
            skip: "跳到正文",
            copy: "复制",
            copied: "已复制",
            notFound: "此页面不存在。",
            backHome: "返回首页",
            navigateHint: "↑ ↓ 选择 · Enter 打开 · Esc 关闭"
        },
        home: {
            tagline: "把一切集中在一个窗口里的文件管理器。",
            download: "下载",
            documentation: "说明文档",
            mainWindow: "打开详细信息面板的主窗口",
            mainWindowAlt: "Yet Another File Manager 的主窗口",
            whatTitle: "它能做什么",
            whatText: "Yet Another File Manager 以列表或网格浏览文件夹，在旁边预览图片、视频和文档，并把标签页、分屏视图、搜索、图库、每个文件夹的标签和回收站都放在同一个窗口里。Windows 与 Linux 共用同一份代码。",
            popupTitle: "概览",
            popupText: "由面板组成的首页：快速访问、常用文件夹、最近项目、驱动器，以及你钉选的任何文件夹，可排成一到三栏，点开即成标签页。",
            popupCaption: "由面板组成的概览",
            popupAlt: "由面板组成的概览",
            featuresTitle: "功能",
            features: [
                {
                    name: "标签页与分屏",
                    text: "同时打开多个文件夹，并把其中两个并排显示。每个标签页都有自己的历史记录，每个文件夹也会记住自己的视图方式。"
                },
                {
                    name: "列表与网格",
                    text: "可按任意列排序、自选要显示的列，并让每个文件夹各自记住列表或网格模式、图标大小和磁贴高度。"
                },
                {
                    name: "预览",
                    text: "图片、视频、PDF 和文本文件会显示在列表旁或列表下方。详细信息面板会列出大小、日期、链接目标和属性。"
                },
                {
                    name: "概览",
                    text: "由面板组成的主页：快速访问、常用文件夹、最近项目、驱动器，以及你固定的任何文件夹，可排成一到三列。"
                },
                {
                    name: "搜索",
                    text: "浮动搜索栏会随输入即时过滤，支持区分大小写、正则表达式，并可选择把其余项目变暗或直接隐藏。"
                },
                {
                    name: "标签",
                    text: "为文件和文件夹加上彩色标签，在目录中浏览，并一次重命名或移除所有文件夹里的同一个标签。"
                },
                {
                    name: "图库",
                    text: "指定存放图片的文件夹后，会按日期把每张图片分组，双击即可用原始尺寸查看。"
                },
                {
                    name: "回收站",
                    text: "还原删除的项目、永久删除，并查看文件本体已不存在的残留记录。"
                },
                {
                    name: "主题与语言",
                    text: "选择强调色和辅助色、保存自己的预设，并随时切换界面语言。"
                }
            ],
            installTitle: "安装",
            readme: "README",
            platforms: [
                {
                    name: "Windows",
                    note: "x64 安装程序 (.msi)"
                },
                {
                    name: "Fedora",
                    note: "x86_64 (.rpm)"
                },
                {
                    name: "Debian / Ubuntu",
                    note: "amd64 (.deb)"
                },
                {
                    name: "Arch Linux",
                    note: "x86_64 (.pkg.tar.zst)"
                }
            ],
            installWindows: "构建版本是自包含的：.NET 运行时已一并打包。Windows 11 已内置 WebView2 运行时；Windows 10 需要先安装，请从 [Microsoft Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/) 获取。",
            installLinux: "构建版本是自包含的：.NET 运行时已一并打包。Linux 需要 WebKitGTK 4.1 和 libnotify，安装包会自动带上。"
        }
    },

    "zh-Hant": {
        language: "繁體中文",
        nav: {
            home: "首頁",
            docs: "文件",
            version: "版本"
        },
        docs: {
            setup: "開始使用",
            reference: "參考",
            history: "更新紀錄"
        },
        titles: {Changelog: "更新紀錄"},
        footer: {
            message: "以 MIT 授權發布。",
            copyright: "Copyright © 2026-present yukiyosanako / ゆきよさなこ"
        },
        creditsBefore: "版面與功能的早期參考：",
        creditsLink: "Sigma File Manager",
        creditsAfter: "。",
        theme: {
            outline: "本頁內容",
            returnToTop: "回到頂部",
            previous: "上一頁",
            next: "下一頁",
            lastUpdated: "最後更新",
            editLink: "編輯本頁",
            feedback: "發現錯誤？提出 issue",
            search: "搜尋",
            searchPlaceholder: "搜尋文件",
            noResults: "沒有符合的結果",
            loading: "載入中…",
            appearance: "主題",
            language: "語言",
            menu: "選單",
            skip: "跳到內容",
            copy: "複製",
            copied: "已複製",
            notFound: "此頁面不存在。",
            backHome: "回到首頁",
            navigateHint: "↑ ↓ 選擇 · Enter 開啟 · Esc 關閉"
        },
        home: {
            tagline: "把一切集中在同一個視窗裡的檔案管理員。",
            download: "下載",
            documentation: "說明文件",
            mainWindow: "打開詳細資料面板的主視窗",
            mainWindowAlt: "Yet Another File Manager 的主視窗",
            whatTitle: "它能做什麼",
            whatText: "Yet Another File Manager 以清單或格狀瀏覽資料夾，在旁邊預覽圖片、影片與文件，並把分頁、分割檢視、搜尋、相簿、每個資料夾的標籤與資源回收筒都放在同一個視窗裡。Windows 與 Linux 共用同一份程式碼。",
            popupTitle: "概覽",
            popupText: "由面板組成的首頁：快速存取、常用資料夾、最近項目、磁碟機，以及你釘選的任何資料夾，可排成一到三欄，點開即成新分頁。",
            popupCaption: "由面板組成的概覽",
            popupAlt: "由面板組成的概覽",
            featuresTitle: "功能",
            features: [
                {
                    name: "分頁與分割檢視",
                    text: "同時開啟多個資料夾，並把其中兩個並排顯示。每個分頁都有自己的歷程記錄，每個資料夾也會記住自己的檢視方式。"
                },
                {
                    name: "清單與格狀",
                    text: "可依任一欄位排序、自選要顯示的欄位，並讓每個資料夾各自記住清單或格狀模式、圖示大小與磚塊高度。"
                },
                {
                    name: "預覽",
                    text: "圖片、影片、PDF 與文字檔會顯示在清單旁或清單下方。詳細資料面板會列出大小、日期、連結目標與屬性。"
                },
                {
                    name: "概覽",
                    text: "由面板組成的首頁：快速存取、常用資料夾、最近項目、磁碟機，以及你釘選的任何資料夾，可排成一到三欄。"
                },
                {
                    name: "搜尋",
                    text: "浮動搜尋列會隨輸入即時過濾，支援區分大小寫、規則運算式，並可選擇把其餘項目變暗或直接隱藏。"
                },
                {
                    name: "標籤",
                    text: "為檔案與資料夾加上彩色標籤，在目錄中瀏覽，並一次重新命名或移除所有資料夾裡的同一個標籤。"
                },
                {
                    name: "相簿",
                    text: "指定存放圖片的資料夾後，會依日期把每張圖片分組，按兩下即可用全尺寸檢視。"
                },
                {
                    name: "資源回收筒",
                    text: "還原刪除的項目、永久刪除，並查看檔案本體已不存在的殘留記錄。"
                },
                {
                    name: "主題與語言",
                    text: "選擇強調色與次要色、儲存自己的預設集，並隨時切換介面語言。"
                }
            ],
            installTitle: "安裝",
            readme: "README",
            platforms: [
                {
                    name: "Windows",
                    note: "x64 安裝程式 (.msi)"
                },
                {
                    name: "Fedora",
                    note: "x86_64 (.rpm)"
                },
                {
                    name: "Debian / Ubuntu",
                    note: "amd64 (.deb)"
                },
                {
                    name: "Arch Linux",
                    note: "x86_64 (.pkg.tar.zst)"
                }
            ],
            installWindows: "建置版本是自包含的：.NET 執行階段已一併打包。Windows 11 已內建 WebView2 執行階段；Windows 10 需要先安裝，請從 [Microsoft Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/) 取得。",
            installLinux: "建置版本是自包含的：.NET 執行階段已一併打包。Linux 需要 WebKitGTK 4.1 與 libnotify，套件會自動帶入。"
        }
    },
};
