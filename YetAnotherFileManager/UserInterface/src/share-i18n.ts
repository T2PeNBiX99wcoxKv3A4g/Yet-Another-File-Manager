import {createTranslator, type Translate} from "@t2penbix99wcoxkv3a4g/photino-net-utils";

export type ShareLanguage = "en" | "ja" | "zh-CN" | "zh-TW";

export const ShareLanguages: { id: ShareLanguage; label: string }[] = [
    {id: "en", label: "English"},
    {id: "ja", label: "日本語"},
    {id: "zh-CN", label: "简体中文"},
    {id: "zh-TW", label: "繁體中文"},
];

export interface ShareStrings {
    sharedFolders: string;
    noShares: string;
    reading: string;
    empty: string;
    upload: string;
    uploading: string;
    newTextFile: string;
    fileName: string;
    textContent: string;
    textPlaceholder: string;
    textNameHint: string;
    fileNameRequired: string;
    cancel: string;
    create: string;
    creating: string;
    refresh: string;
    up: string;
    name: string;
    size: string;
    modified: string;
    created: string;
    footnote: string;
    /** The heading over the two file-visibility checks, the group the app calls Display. */
    display: string;
    showHidden: string;
    showSystem: string;
    language: string;
    download: string;
    error: string;
    checkingAccess: string;
    waitingForApproval: string;
    accessDenied: string;
    retryIn: string;
    tryAgain: string;
    password: string;
    unlock: string;
    wrongPassword: string;
    accessTitle: string;
    passwordNote: string;
    /** The view menu is the app's own component, so it asks for the app's keys; these answer them. */
    view: string;
    close: string;
    list: string;
    grid: string;
    listIconSize: string;
    gridSize: string;
    reset: string;
    columns: string;
    resetWidths: string;
    resetColumnWidths: string;
    previewPanel: string;
    previewUnderTheList: string;
    global: string;
    alwaysAppliesToEveryFolder: string;
    options: string;
    preview: string;
    folder: string;
    file: string;
    type: string;
    select: string;
    deselect: string;
    selectAll: string;
    selectNone: string;
    selectedCount: string;
    downloadSelected: string;
}

const English: ShareStrings = {
    sharedFolders: "Shared folders",
    noShares: "No folders are shared over the web on this device.",
    reading: "reading",
    empty: "This folder is empty.",
    upload: "Upload",
    uploading: "Uploading…",
    newTextFile: "New text file",
    fileName: "File name",
    textContent: "Text",
    textPlaceholder: "Paste or type text here…",
    textNameHint: "A .txt extension is added when the file name has none.",
    fileNameRequired: "Enter a file name.",
    cancel: "Cancel",
    create: "Create",
    creating: "Creating…",
    refresh: "Refresh",
    up: "Up one folder",
    name: "Name",
    size: "Size",
    modified: "Modified",
    created: "Created",
    footnote: "Click a file to download it. Uploaded files and new text files are written into the folder you are viewing.",
    display: "Display",
    showHidden: "Show hidden files",
    showSystem: "Show system files",
    language: "Language",
    download: "Download",
    error: "Something went wrong.",
    checkingAccess: "Checking access…",
    waitingForApproval: "Waiting for approval on the device that shares these folders.",
    accessDenied: "This device is not allowed to open the share.",
    retryIn: "Try again in {seconds} seconds.",
    tryAgain: "Try again",
    password: "Share password",
    unlock: "Unlock",
    wrongPassword: "That password did not match. Try again after the wait.",
    accessTitle: "Web share access",
    passwordNote: "Enter the share password to open these folders. This device is then remembered.",
    view: "View",
    close: "Close",
    list: "List",
    grid: "Grid",
    listIconSize: "List icon size",
    gridSize: "Grid size",
    reset: "Reset",
    columns: "Columns",
    resetWidths: "Reset",
    resetColumnWidths: "Reset column widths",
    previewPanel: "Preview panel",
    previewUnderTheList: "Show pictures under the list",
    global: "Global",
    alwaysAppliesToEveryFolder: "Always applies to every folder",
    options: "Options",
    preview: "Pictures",
    folder: "Folder",
    file: "File",
    type: "Type",
    select: "Select",
    deselect: "Deselect",
    selectAll: "Select all",
    selectNone: "Clear selection",
    selectedCount: "{count} selected",
    downloadSelected: "Download selected ({count})",
};

const Japanese: ShareStrings = {
    sharedFolders: "共有フォルダー",
    noShares: "この端末では Web で共有しているフォルダーがありません。",
    reading: "読み込み中…",
    empty: "このフォルダーは空です。",
    upload: "アップロード",
    uploading: "アップロード中…",
    newTextFile: "新しいテキスト ファイル",
    fileName: "ファイル名",
    textContent: "テキスト",
    textPlaceholder: "ここにテキストを貼り付けるか入力してください…",
    textNameHint: "ファイル名に拡張子がない場合は .txt が付きます。",
    fileNameRequired: "ファイル名を入力してください。",
    cancel: "キャンセル",
    create: "作成",
    creating: "作成中…",
    refresh: "更新",
    up: "上の階層へ",
    name: "名前",
    size: "サイズ",
    modified: "更新日時",
    created: "作成日時",
    footnote: "ファイルをクリックするとダウンロードします。アップロードしたファイルと新しいテキスト ファイルは表示中のフォルダーに保存されます。",
    display: "表示",
    showHidden: "隠しファイルを表示",
    showSystem: "システムファイルを表示",
    language: "言語",
    download: "ダウンロード",
    error: "問題が発生しました。",
    checkingAccess: "アクセスを確認しています…",
    waitingForApproval: "共有元のデバイスで承認を待っています。",
    accessDenied: "このデバイスは共有を開くことを許可されていません。",
    retryIn: "{seconds} 秒後にもう一度お試しください。",
    tryAgain: "再試行",
    password: "共有パスワード",
    unlock: "ロック解除",
    wrongPassword: "パスワードが一致しません。待ってからもう一度お試しください。",
    accessTitle: "Web 共有アクセス",
    passwordNote: "これらのフォルダーを開くには共有パスワードを入力してください。このデバイスは記憶されます。",
    view: "表示",
    close: "閉じる",
    list: "リスト",
    grid: "グリッド",
    listIconSize: "リストのアイコンサイズ",
    gridSize: "グリッドのサイズ",
    reset: "リセット",
    columns: "列",
    resetWidths: "リセット",
    resetColumnWidths: "列幅をリセット",
    previewPanel: "プレビューパネル",
    previewUnderTheList: "リストの下に画像を表示",
    global: "全体",
    alwaysAppliesToEveryFolder: "すべてのフォルダーに適用されます",
    options: "オプション",
    preview: "画像",
    folder: "フォルダー",
    file: "ファイル",
    type: "種類",
    select: "選択",
    deselect: "選択を解除",
    selectAll: "すべて選択",
    selectNone: "選択を解除",
    selectedCount: "{count} 件を選択中",
    downloadSelected: "選択項目をダウンロード ({count})",
};

const SimplifiedChinese: ShareStrings = {
    sharedFolders: "共享文件夹",
    noShares: "此设备没有通过网页共享任何文件夹。",
    reading: "读取中…",
    empty: "此文件夹是空的。",
    upload: "上传",
    uploading: "上传中…",
    newTextFile: "新建文本文件",
    fileName: "文件名",
    textContent: "文本内容",
    textPlaceholder: "在此粘贴或输入文字…",
    textNameHint: "文件名没有扩展名时会自动加上 .txt。",
    fileNameRequired: "请输入文件名。",
    cancel: "取消",
    create: "创建",
    creating: "创建中…",
    refresh: "刷新",
    up: "上一级",
    name: "名称",
    size: "大小",
    modified: "修改时间",
    created: "创建时间",
    footnote: "点击文件即可下载。上传的文件和新建的文本文件会写入当前浏览的文件夹。",
    display: "显示",
    showHidden: "显示隐藏文件",
    showSystem: "显示系统文件",
    language: "语言",
    download: "下载",
    error: "发生错误。",
    checkingAccess: "正在检查访问权限…",
    waitingForApproval: "正在等待分享端设备批准。",
    accessDenied: "此设备没有打开分享的权限。",
    retryIn: "请在 {seconds} 秒后重试。",
    tryAgain: "重试",
    password: "分享密码",
    unlock: "解锁",
    wrongPassword: "密码不正确，请等待后再试。",
    accessTitle: "Web 分享访问",
    passwordNote: "输入分享密码即可打开这些文件夹，稍后会记住此设备。",
    view: "视图",
    close: "关闭",
    list: "列表",
    grid: "网格",
    listIconSize: "列表图标大小",
    gridSize: "网格大小",
    reset: "重置",
    columns: "列",
    resetWidths: "重置",
    resetColumnWidths: "重置列宽",
    previewPanel: "预览面板",
    previewUnderTheList: "在列表下方显示图片",
    global: "全局",
    alwaysAppliesToEveryFolder: "始终应用于所有文件夹",
    options: "选项",
    preview: "图片",
    folder: "文件夹",
    file: "文件",
    type: "类型",
    select: "选择",
    deselect: "取消选择",
    selectAll: "全选",
    selectNone: "取消选择",
    selectedCount: "已选取 {count} 项",
    downloadSelected: "下载所选 ({count})",
};

const TraditionalChinese: ShareStrings = {
    sharedFolders: "共享資料夾",
    noShares: "此裝置沒有透過網頁分享任何資料夾。",
    reading: "讀取中…",
    empty: "此資料夾是空的。",
    upload: "上傳",
    uploading: "上傳中…",
    newTextFile: "新增文字檔案",
    fileName: "檔案名稱",
    textContent: "文字內容",
    textPlaceholder: "在此貼上或輸入文字…",
    textNameHint: "檔案名稱沒有副檔名時會自動加上 .txt。",
    fileNameRequired: "請輸入檔案名稱。",
    cancel: "取消",
    create: "建立",
    creating: "建立中…",
    refresh: "重新整理",
    up: "上一層",
    name: "名稱",
    size: "大小",
    modified: "修改時間",
    created: "建立時間",
    footnote: "點擊檔案即可下載。上傳的檔案和新增的文字檔案會寫入目前瀏覽的資料夾。",
    display: "顯示",
    showHidden: "顯示隱藏檔案",
    showSystem: "顯示系統檔案",
    language: "語言",
    download: "下載",
    error: "發生錯誤。",
    checkingAccess: "正在檢查存取權限…",
    waitingForApproval: "正在等待分享端裝置核准。",
    accessDenied: "此裝置沒有開啟分享的權限。",
    retryIn: "請在 {seconds} 秒後重試。",
    tryAgain: "重試",
    password: "分享密碼",
    unlock: "解鎖",
    wrongPassword: "密碼不正確，請等待後再試。",
    accessTitle: "Web 分享存取",
    passwordNote: "輸入分享密碼即可開啟這些資料夾，之後會記住此裝置。",
    view: "檢視",
    close: "關閉",
    list: "清單",
    grid: "格狀",
    listIconSize: "清單圖示大小",
    gridSize: "格狀大小",
    reset: "重設",
    columns: "欄位",
    resetWidths: "重設",
    resetColumnWidths: "重設欄寬",
    previewPanel: "預覽面板",
    previewUnderTheList: "在清單下方顯示圖片",
    global: "全域",
    alwaysAppliesToEveryFolder: "一律套用到所有資料夾",
    options: "選項",
    preview: "圖片",
    folder: "資料夾",
    file: "檔案",
    type: "類型",
    select: "選取",
    deselect: "取消選取",
    selectAll: "全選",
    selectNone: "取消選取",
    selectedCount: "已選取 {count} 項",
    downloadSelected: "下載選取 ({count})",
};

const Dictionaries: Record<ShareLanguage, ShareStrings> = {
    en: English,
    ja: Japanese,
    "zh-CN": SimplifiedChinese,
    "zh-TW": TraditionalChinese,
};

/** The browser's saved choice, then its own language, then English. */
export function detectShareLanguage(): ShareLanguage {
    try {
        const saved = localStorage.getItem("yafm.share.language");
        if (saved && saved in Dictionaries)
            return saved as ShareLanguage;
    } catch {
        // Private browsing can refuse storage; the system language still works.
    }

    return normalizeShareLanguage(navigator.language);
}

/** Maps a locale code to one of the four bundles the app ships. */
export function normalizeShareLanguage(value: string | null | undefined): ShareLanguage {
    const language = (value ?? "").toLowerCase();

    if (language.startsWith("ja"))
        return "ja";

    if (language.startsWith("zh"))
        return language.includes("tw") || language.includes("hk") || language.includes("hant")
            ? "zh-TW"
            : "zh-CN";

    return "en";
}

/** Whether the visitor already picked a language; a saved choice beats the app's setting. */
export function hasSavedShareLanguage(): boolean {
    try {
        return localStorage.getItem("yafm.share.language") !== null;
    } catch {
        return false;
    }
}

export function shareStrings(language: ShareLanguage): ShareStrings {
    return Dictionaries[language] ?? English;
}

export function rememberShareLanguage(language: ShareLanguage): void {
    try {
        localStorage.setItem("yafm.share.language", language);
    } catch {
        // The picker still works for this visit even when storage is unavailable.
    }
}

/**
 * The view menu and some of the controls are the app's own components, so they ask for the app's
 * keys through {@link TranslationContext}. The share page has no backend string table and must not
 * reach one: this is the single place where the app's vocabulary is answered from the page's own
 * four dictionaries, so a raw key never shows up in a visitor's menu.
 */
export function shareTranslator(language: ShareLanguage): Translate<string> {
    const strings = shareStrings(language);

    return createTranslator<string>({
        always_applies_to_every_folder: strings.alwaysAppliesToEveryFolder,
        close: strings.close,
        columns: strings.columns,
        created: strings.created,
        display: strings.display,
        global: strings.global,
        grid: strings.grid,
        grid_size: strings.gridSize,
        list: strings.list,
        list_icon_size: strings.listIconSize,
        modified: strings.modified,
        options: strings.options,
        preview_panel: strings.previewPanel,
        preview_under_the_list: strings.previewUnderTheList,
        reset: strings.reset,
        reset_column_widths: strings.resetColumnWidths,
        reset_widths: strings.resetWidths,
        size: strings.size,
        type: strings.type,
        view: strings.view,
    });
}
