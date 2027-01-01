import{A as e,B as t,C as n,Ci as r,Ei as i,Er as a,F as o,Fi as s,G as c,I as l,Ii as u,L as d,Li as f,N as ee,Ni as p,P as te,R as ne,S as re,Si as ie,V as ae,W as oe,Y as se,at as ce,c as m,i as le,it as ue,j as de,ji as et,kr as tt,l as nt,lr as rt,n as it,nt as at,oi as ot,ot as st,qt as ct,rt as lt,t as ut,ut as dt,v as en,vr as tn,x as h,z as nn,zi as rn,zr as g}from"./scrollbars-D52j5MTj.js";var _=rn(f(),1),an=u(),on=s(),v=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]),y=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19]),b=(e,t)=>e>>>t|e<<32-t;function sn(e,t,n,r){for(let e=0;e<16;e++)r[e]=t.getUint32(n+e*4);for(let e=16;e<64;e++){let t=b(r[e-15],7)^b(r[e-15],18)^r[e-15]>>>3,n=b(r[e-2],17)^b(r[e-2],19)^r[e-2]>>>10;r[e]=r[e-16]+t+r[e-7]+n>>>0}let[i,a,o,s,c,l,u,d]=e;for(let e=0;e<64;e++){let t=b(c,6)^b(c,11)^b(c,25),n=c&l^~c&u,f=d+t+n+v[e]+r[e]>>>0,ee=(b(i,2)^b(i,13)^b(i,22))+(i&a^i&o^a&o)>>>0;d=u,u=l,l=c,c=s+f>>>0,s=o,o=a,a=i,i=f+ee>>>0}e[0]=e[0]+i>>>0,e[1]=e[1]+a>>>0,e[2]=e[2]+o>>>0,e[3]=e[3]+s>>>0,e[4]=e[4]+c>>>0,e[5]=e[5]+l>>>0,e[6]=e[6]+u>>>0,e[7]=e[7]+d>>>0}function x(e){let t=e.length*8,n=e.length+9+63>>6<<6,r=new Uint8Array(n);r.set(e),r[e.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Math.floor(t/4294967296)),i.setUint32(n-4,t>>>0);let a=new Uint32Array(y),o=new Uint32Array(64);for(let e=0;e<n;e+=64)sn(a,i,e,o);let s=new Uint8Array(32),c=new DataView(s.buffer);for(let e=0;e<8;e++)c.setUint32(e*4,a[e]);return s}function S(e,t){let n=new Uint8Array(64);n.set(e.length>64?x(e):e);let r=new Uint8Array(64+t.length);for(let e=0;e<64;e++)r[e]=n[e]^54;r.set(t,64);let i=new Uint8Array(96);for(let e=0;e<64;e++)i[e]=n[e]^92;return i.set(x(r),64),x(i)}function cn(e){let t=new Uint8Array(64);t.set(e.length>64?x(e):e);let n=new Uint8Array(64),r=new Uint8Array(64);for(let e=0;e<64;e++)n[e]=t[e]^54,r[e]=t[e]^92;return e=>{let t=new Uint8Array(64+e.length);t.set(n),t.set(e,64);let i=x(t),a=new Uint8Array(96);return a.set(r),a.set(i,64),x(a)}}function C(e,t,n){let r=cn(new TextEncoder().encode(e)),i=new Uint8Array(t.length+4);i.set(t),i[t.length+3]=1;let a=r(i),o=new Uint8Array(a);for(let e=1;e<n;e++){a=r(a);for(let e=0;e<o.length;e++)o[e]^=a[e]}return o}function w(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function T(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function E(e,t,n,r){let i=w(t),a;if(r>0)a=C(e,i,r);else{let t=new TextEncoder().encode(e),n=new Uint8Array(i.length+t.length);n.set(i),n.set(t,i.length),a=x(n)}return T(S(a,w(n)))}var ln=12e4,D=null,O=!1,un=1,k=new Map;function A(e){let{password:t,salt:n,nonce:r,iterations:i}=e.request;try{e.resolve(E(t,n,r,i))}catch(t){e.reject(t instanceof Error?t:Error(String(t)))}}function dn(e){let t=e.data;if(!t||typeof t.id!=`number`)return;let n=k.get(t.id);n&&(k.delete(t.id),clearTimeout(n.timer),`proof`in t&&typeof t.proof==`string`?n.resolve(t.proof):A(n))}function j(e){let t=D;if(D=null,e&&(O=!0),t){t.onmessage=null,t.onerror=null,t.onmessageerror=null;try{t.terminate()}catch{}}let n=[...k.values()];k.clear();for(let e of n)clearTimeout(e.timer),A(e)}function M(){if(D)return D;if(O||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/share-crypto.worker-C7FtTnFK.js`,``+import.meta.url),{type:`module`});return e.onmessage=dn,e.onerror=()=>j(!0),e.onmessageerror=()=>j(!0),D=e,e}catch{return O=!0,null}}function er(e,t,n,r){let i=M();if(!i)try{return Promise.resolve(E(e,t,n,r))}catch(e){return Promise.reject(e instanceof Error?e:Error(String(e)))}let a={id:un++,password:e,salt:t,nonce:n,iterations:r};return new Promise((e,t)=>{let n=setTimeout(()=>{k.delete(a.id)&&(j(!1),A({reject:t,request:a,resolve:e,timer:n}))},ln);k.set(a.id,{reject:t,request:a,resolve:e,timer:n});try{i.postMessage(a)}catch{j(!0)}})}var tr=[{id:`en`,label:`English`},{id:`ja`,label:`日本語`},{id:`zh-CN`,label:`简体中文`},{id:`zh-TW`,label:`繁體中文`}],N={sharedFolders:`Shared folders`,noShares:`No folders are shared over the web on this device.`,reading:`reading`,empty:`This folder is empty.`,upload:`Upload`,uploading:`Uploading…`,newTextFile:`New text file`,fileName:`File name`,textContent:`Text`,textPlaceholder:`Paste or type text here…`,textNameHint:`A .txt extension is added when the file name has none.`,fileNameRequired:`Enter a file name.`,cancel:`Cancel`,create:`Create`,creating:`Creating…`,refresh:`Refresh`,up:`Up one folder`,name:`Name`,size:`Size`,modified:`Modified`,created:`Created`,footnote:`Click a file to download it. Uploaded files and new text files are written into the folder you are viewing.`,display:`Display`,showHidden:`Show hidden files`,showSystem:`Show system files`,language:`Language`,download:`Download`,error:`Something went wrong.`,checkingAccess:`Checking access…`,waitingForApproval:`Waiting for approval on the device that shares these folders.`,accessDenied:`This device is not allowed to open the share.`,retryIn:`Try again in {seconds} seconds.`,tryAgain:`Try again`,password:`Share password`,unlock:`Unlock`,wrongPassword:`That password did not match. Try again after the wait.`,accessTitle:`Web share access`,passwordNote:`Enter the share password to open these folders. This device is then remembered.`,view:`View`,close:`Close`,list:`List`,grid:`Grid`,listIconSize:`List icon size`,gridSize:`Grid size`,reset:`Reset`,columns:`Columns`,resetWidths:`Reset`,resetColumnWidths:`Reset column widths`,previewPanel:`Preview panel`,previewUnderTheList:`Show pictures under the list`,global:`Global`,alwaysAppliesToEveryFolder:`Always applies to every folder`,options:`Options`,preview:`Pictures`,folder:`Folder`,file:`File`,type:`Type`,select:`Select`,deselect:`Deselect`,selectAll:`Select all`,selectNone:`Clear selection`,selectedCount:`{count} selected`,downloadSelected:`Download selected ({count})`},P={en:N,ja:{sharedFolders:`共有フォルダー`,noShares:`この端末では Web で共有しているフォルダーがありません。`,reading:`読み込み中…`,empty:`このフォルダーは空です。`,upload:`アップロード`,uploading:`アップロード中…`,newTextFile:`新しいテキスト ファイル`,fileName:`ファイル名`,textContent:`テキスト`,textPlaceholder:`ここにテキストを貼り付けるか入力してください…`,textNameHint:`ファイル名に拡張子がない場合は .txt が付きます。`,fileNameRequired:`ファイル名を入力してください。`,cancel:`キャンセル`,create:`作成`,creating:`作成中…`,refresh:`更新`,up:`上の階層へ`,name:`名前`,size:`サイズ`,modified:`更新日時`,created:`作成日時`,footnote:`ファイルをクリックするとダウンロードします。アップロードしたファイルと新しいテキスト ファイルは表示中のフォルダーに保存されます。`,display:`表示`,showHidden:`隠しファイルを表示`,showSystem:`システムファイルを表示`,language:`言語`,download:`ダウンロード`,error:`問題が発生しました。`,checkingAccess:`アクセスを確認しています…`,waitingForApproval:`共有元のデバイスで承認を待っています。`,accessDenied:`このデバイスは共有を開くことを許可されていません。`,retryIn:`{seconds} 秒後にもう一度お試しください。`,tryAgain:`再試行`,password:`共有パスワード`,unlock:`ロック解除`,wrongPassword:`パスワードが一致しません。待ってからもう一度お試しください。`,accessTitle:`Web 共有アクセス`,passwordNote:`これらのフォルダーを開くには共有パスワードを入力してください。このデバイスは記憶されます。`,view:`表示`,close:`閉じる`,list:`リスト`,grid:`グリッド`,listIconSize:`リストのアイコンサイズ`,gridSize:`グリッドのサイズ`,reset:`リセット`,columns:`列`,resetWidths:`リセット`,resetColumnWidths:`列幅をリセット`,previewPanel:`プレビューパネル`,previewUnderTheList:`リストの下に画像を表示`,global:`全体`,alwaysAppliesToEveryFolder:`すべてのフォルダーに適用されます`,options:`オプション`,preview:`画像`,folder:`フォルダー`,file:`ファイル`,type:`種類`,select:`選択`,deselect:`選択を解除`,selectAll:`すべて選択`,selectNone:`選択を解除`,selectedCount:`{count} 件を選択中`,downloadSelected:`選択項目をダウンロード ({count})`},"zh-CN":{sharedFolders:`共享文件夹`,noShares:`此设备没有通过网页共享任何文件夹。`,reading:`读取中…`,empty:`此文件夹是空的。`,upload:`上传`,uploading:`上传中…`,newTextFile:`新建文本文件`,fileName:`文件名`,textContent:`文本内容`,textPlaceholder:`在此粘贴或输入文字…`,textNameHint:`文件名没有扩展名时会自动加上 .txt。`,fileNameRequired:`请输入文件名。`,cancel:`取消`,create:`创建`,creating:`创建中…`,refresh:`刷新`,up:`上一级`,name:`名称`,size:`大小`,modified:`修改时间`,created:`创建时间`,footnote:`点击文件即可下载。上传的文件和新建的文本文件会写入当前浏览的文件夹。`,display:`显示`,showHidden:`显示隐藏文件`,showSystem:`显示系统文件`,language:`语言`,download:`下载`,error:`发生错误。`,checkingAccess:`正在检查访问权限…`,waitingForApproval:`正在等待分享端设备批准。`,accessDenied:`此设备没有打开分享的权限。`,retryIn:`请在 {seconds} 秒后重试。`,tryAgain:`重试`,password:`分享密码`,unlock:`解锁`,wrongPassword:`密码不正确，请等待后再试。`,accessTitle:`Web 分享访问`,passwordNote:`输入分享密码即可打开这些文件夹，稍后会记住此设备。`,view:`视图`,close:`关闭`,list:`列表`,grid:`网格`,listIconSize:`列表图标大小`,gridSize:`网格大小`,reset:`重置`,columns:`列`,resetWidths:`重置`,resetColumnWidths:`重置列宽`,previewPanel:`预览面板`,previewUnderTheList:`在列表下方显示图片`,global:`全局`,alwaysAppliesToEveryFolder:`始终应用于所有文件夹`,options:`选项`,preview:`图片`,folder:`文件夹`,file:`文件`,type:`类型`,select:`选择`,deselect:`取消选择`,selectAll:`全选`,selectNone:`取消选择`,selectedCount:`已选取 {count} 项`,downloadSelected:`下载所选 ({count})`},"zh-TW":{sharedFolders:`共享資料夾`,noShares:`此裝置沒有透過網頁分享任何資料夾。`,reading:`讀取中…`,empty:`此資料夾是空的。`,upload:`上傳`,uploading:`上傳中…`,newTextFile:`新增文字檔案`,fileName:`檔案名稱`,textContent:`文字內容`,textPlaceholder:`在此貼上或輸入文字…`,textNameHint:`檔案名稱沒有副檔名時會自動加上 .txt。`,fileNameRequired:`請輸入檔案名稱。`,cancel:`取消`,create:`建立`,creating:`建立中…`,refresh:`重新整理`,up:`上一層`,name:`名稱`,size:`大小`,modified:`修改時間`,created:`建立時間`,footnote:`點擊檔案即可下載。上傳的檔案和新增的文字檔案會寫入目前瀏覽的資料夾。`,display:`顯示`,showHidden:`顯示隱藏檔案`,showSystem:`顯示系統檔案`,language:`語言`,download:`下載`,error:`發生錯誤。`,checkingAccess:`正在檢查存取權限…`,waitingForApproval:`正在等待分享端裝置核准。`,accessDenied:`此裝置沒有開啟分享的權限。`,retryIn:`請在 {seconds} 秒後重試。`,tryAgain:`重試`,password:`分享密碼`,unlock:`解鎖`,wrongPassword:`密碼不正確，請等待後再試。`,accessTitle:`Web 分享存取`,passwordNote:`輸入分享密碼即可開啟這些資料夾，之後會記住此裝置。`,view:`檢視`,close:`關閉`,list:`清單`,grid:`格狀`,listIconSize:`清單圖示大小`,gridSize:`格狀大小`,reset:`重設`,columns:`欄位`,resetWidths:`重設`,resetColumnWidths:`重設欄寬`,previewPanel:`預覽面板`,previewUnderTheList:`在清單下方顯示圖片`,global:`全域`,alwaysAppliesToEveryFolder:`一律套用到所有資料夾`,options:`選項`,preview:`圖片`,folder:`資料夾`,file:`檔案`,type:`類型`,select:`選取`,deselect:`取消選取`,selectAll:`全選`,selectNone:`取消選取`,selectedCount:`已選取 {count} 項`,downloadSelected:`下載選取 ({count})`}};function nr(){try{let e=localStorage.getItem(`yafm.share.language`);if(e&&e in P)return e}catch{}return rr(navigator.language)}function rr(e){let t=(e??``).toLowerCase();return t.startsWith(`ja`)?`ja`:t.startsWith(`zh`)?t.includes(`tw`)||t.includes(`hk`)||t.includes(`hant`)?`zh-TW`:`zh-CN`:`en`}function ir(e){return P[e]??N}function ar(e){let t=ir(e);return r({always_applies_to_every_folder:t.alwaysAppliesToEveryFolder,close:t.close,columns:t.columns,created:t.created,display:t.display,global:t.global,grid:t.grid,grid_size:t.gridSize,list:t.list,list_icon_size:t.listIconSize,modified:t.modified,options:t.options,preview_panel:t.previewPanel,preview_under_the_list:t.previewUnderTheList,reset:t.reset,reset_column_widths:t.resetColumnWidths,reset_widths:t.resetWidths,size:t.size,type:t.type,view:t.view})}var F=i(),or=et`
    /*
     * The page is one fixed viewport, not a document: the header, the toolbar and the footnote stay
     * where they are and only the listing moves, so a deep folder never pushes the controls off a
     * phone's screen. The root below is the column that hands the list its share of the height.
     */
    html.share-web,
    html.share-web body,
    html.share-web #share-root {
        height: 100dvh;
        overflow: hidden;
    }

    html.share-web body {
        background: var(--bg-primary);
    }

    html.share-web {
        --panel-alpha: 0.92;
    }
`,I=h.filter(e=>e.id===`type`||e.id===`size`||e.id===`modified`||e.id===`created`),sr=[`name`,`type`,`size`,`modified`,`created`],cr=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),lr=new Intl.Collator(void 0,{sensitivity:`base`}),ur=`display`,L=`/api/wallpaper`,R={columns:I.map(e=>e.id),gridSize:120,iconSize:16,mode:`list`,showImages:!1};function dr(e){try{return localStorage.getItem(e)===`1`}catch{return!1}}function ei(e,t){try{localStorage.setItem(e,t?`1`:`0`)}catch{}}function ti(){try{let e=JSON.parse(localStorage.getItem(`yafm.share.view`)??`null`);if(!e)return{...R};let t=I.map(e=>e.id);return{columns:Array.isArray(e.columns)?t.filter(t=>e.columns.includes(t)):[...R.columns],gridSize:typeof e.gridSize==`number`?e.gridSize:R.gridSize,iconSize:typeof e.iconSize==`number`?e.iconSize:R.iconSize,mode:e.mode===`grid`?`grid`:`list`,showImages:e.showImages===!0}}catch{return{...R}}}function ni(e,t,n){if(!e)return null;let r=e.kind===`builtin`?e.source?m(e.source,t):null:e.kind===`url`?e.url??null:e.kind===`file`?L:null;return r?{blur:e.blur,brightness:e.brightness,saturation:e.saturation,url:r,video:e.kind===`builtin`?!!e.source&&nt(e.source):e.kind===`file`?n:g(r.split(/[?#]/)[0])}:null}async function ri(){try{return((await fetch(L,{method:`HEAD`})).headers.get(`Content-Type`)??``).startsWith(`video/`)}catch{return!1}}async function z(e){let t=await fetch(e);if(!t.ok)throw Error(await ii(t));return await t.json()}async function ii(e){try{return(await e.json()).error??e.statusText}catch{return e.statusText}}function B(e,t){return`/file/${encodeURIComponent(e)}/${t.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`)}`}function ai(e,t){return`${B(e,t)}?inline=1`}function oi(e){let t=document.createElement(`a`);t.download=``,t.href=e,t.rel=`noopener`,document.body.append(t),t.click(),t.remove()}function V(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function si(e){return tn.includes(`.${V(e)}`)}function ci(e,t){switch(e){case`type`:return t.type;case`size`:return t.size;case`modified`:return t.modified;case`created`:return t.created;default:return t.name}}function li(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function ui({checked:t,chosen:n,onSelectAll:r,onSort:i,sort:a,strings:o}){return F.jsxs(F.Fragment,{children:[F.jsx(e,{$checked:t,$partial:n>0&&!t,"aria-label":t?o.selectNone:o.selectAll,onClick:e=>{e.stopPropagation(),r()},title:t?o.selectNone:o.selectAll,type:`button`,children:t?F.jsx(ct,{size:10}):n>0?F.jsx(re,{}):null}),F.jsx(uu,{children:o.selectedCount.replace(`{count}`,String(n))}),F.jsx(W,{children:sr.map(e=>F.jsxs(du,{$active:a.column===e,onClick:()=>i(e),type:`button`,children:[ci(e,o),li(a,e)]},e))})]})}function di(e,t,n,r){return t===`size`?e.isDirectory&&e.size<=0?`—`:tt(e.size):t===`modified`?H(e.modified,r):t===`created`?H(e.created,r):t===`type`?e.isDirectory?n.folder:V(e.name).toUpperCase()||n.file:``}var ea=new Map;function H(e,t){if(!e)return`—`;let n=t===`zh-CN`?`zh-CN`:t===`zh-TW`?`zh-TW`:t,r=ea.get(n);return r||(r=new Intl.DateTimeFormat(n,{dateStyle:`medium`,timeStyle:`short`}),ea.set(n,r)),r.format(new Date(e))}function ta({size:e}){return F.jsx(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:F.jsx(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17z`})})}var na={png:`image`,jpg:`image`,jpeg:`image`,gif:`image`,webp:`image`,avif:`image`,bmp:`image`,svg:`image`,tif:`image`,tiff:`image`,ico:`image`,cur:`image`,heic:`image`,mp4:`video`,mkv:`video`,webm:`video`,mov:`video`,avi:`video`,wmv:`video`,mp3:`audio`,flac:`audio`,wav:`audio`,ogg:`audio`,m4a:`audio`,aac:`audio`,opus:`audio`,zip:`archive`,"7z":`archive`,rar:`archive`,tar:`archive`,gz:`archive`,xz:`archive`,zst:`archive`,bz2:`archive`,iso:`archive`,txt:`text`,md:`text`,json:`text`,xml:`text`,yml:`text`,yaml:`text`,toml:`text`,ini:`text`,cfg:`text`,csv:`text`,log:`text`,html:`text`,css:`text`,js:`text`,ts:`text`,tsx:`text`,cs:`text`,py:`text`,rs:`text`,go:`text`,java:`text`,kt:`text`};function ra({name:e,size:t}){let n=na[V(e)];return n===`image`?F.jsx(sa,{size:t}):n===`video`?F.jsx(ca,{size:t}):n===`audio`?F.jsx(la,{size:t}):n===`archive`?F.jsx(ua,{size:t}):n===`text`?F.jsx(da,{size:t}):F.jsx(eo,{size:t})}function ia({name:e,size:t,src:n}){let[r,i]=_.useState(`loading`);return r===`failed`?F.jsx(ne,{children:F.jsx(ra,{name:e,size:t})}):F.jsxs(F.Fragment,{children:[r===`loading`&&F.jsx(ne,{children:F.jsx(ra,{name:e,size:t})}),F.jsx(G,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>i(`failed`),onLoad:()=>i(`painted`),src:n})]})}function aa({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`rect`,{height:`9`,rx:`2`,width:`14`,x:`5`,y:`11`}),F.jsx(`path`,{d:`M8 11V8a4 4 0 0 1 8 0v3`})]})}function oa({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),F.jsx(`path`,{d:`M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17`})]})}function sa({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`rect`,{height:`15`,rx:`2.5`,width:`18`,x:`3`,y:`4.5`}),F.jsx(`circle`,{cx:`8.5`,cy:`9.5`,r:`1.5`}),F.jsx(`path`,{d:`m4 17 4.5-4.5L12 16l3-3 5 4.5`})]})}function ca({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`rect`,{height:`14`,rx:`2.5`,width:`18`,x:`3`,y:`5`}),F.jsx(`path`,{d:`m10 9.5 5 2.5-5 2.5z`})]})}function la({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`path`,{d:`M9 18V6l10-2v12`}),F.jsx(`circle`,{cx:`6.5`,cy:`18`,r:`2.5`}),F.jsx(`circle`,{cx:`16.5`,cy:`16`,r:`2.5`})]})}function ua({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`rect`,{height:`15`,rx:`2.5`,width:`16`,x:`4`,y:`4.5`}),F.jsx(`path`,{d:`M10 4.5v3M14 7.5v3M10 10.5v3M14 13.5v3`}),F.jsx(`path`,{d:`M9 19.5h6`})]})}function da({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`path`,{d:`M6 4.5h12v15H6z`}),F.jsx(`path`,{d:`M9 9h6M9 12.5h6M9 16h4`})]})}function eo({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`path`,{d:`M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6 3.5Z`}),F.jsx(`path`,{d:`M14 3.5V8h4`})]})}function to({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`path`,{d:`M20 11a8 8 0 1 0-2.3 6.7`}),F.jsx(`path`,{d:`M20 4v7h-7`})]})}function no({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`path`,{d:`M12 16V4`}),F.jsx(`path`,{d:`m7 9 5-5 5 5`}),F.jsx(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function ro({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`path`,{d:`M12 4v12`}),F.jsx(`path`,{d:`m7 11 5 5 5-5`}),F.jsx(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function io({size:e}){return F.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[F.jsx(`path`,{d:`M12 19V5`}),F.jsx(`path`,{d:`m6 11 6-6 6 6`})]})}var ao=p.div`
    display: flex;
    align-items: center;
    justify-content: center;
    /* The gate fills the page's column instead of a screen of its own; a card taller than a phone
       scrolls inside this box, because the document itself no longer does. */
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 24px;
`,oo=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(400px, 100%);
    padding: 26px;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: rgba(var(--bg-rgb), 0.94);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
`,so=p.h1`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
`,U=p.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
`,co=p.span`
    color: var(--text-secondary);
    font-size: 12px;
`,lo=p.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
`,uo=p.label`
    color: var(--text-muted);
    font-size: 12px;
`,es=p.input`
    width: 100%;
    height: 34px;
    padding: 0 10px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;

    &:focus {
        border-color: var(--border-color-focus);
        outline: 0;
    }
`,ts=p.button`
    height: 34px;
    padding: 0 16px;
    border: 0;
    border-radius: 8px;
    background: var(--accent-gradient);
    color: #fff;
    font: inherit;
    font-size: 13px;
    cursor: pointer;

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,ns=p.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
`,rs=p.div`
    /* The backdrop is the page's own zero layer, exactly as it is in the window. */
    position: relative;
    isolation: isolate;
    /* One screen tall and never scrolled: the column inside decides what gets the room. */
    display: flex;
    flex-direction: column;
    height: 100dvh;
    overflow: hidden;
    padding: 28px clamp(16px, 4vw, 48px) 16px;
    background: radial-gradient(1100px 620px at 8% -12%, rgba(var(--accent-secondary-rgb), 0.14), transparent 62%),
    radial-gradient(900px 520px at 108% 16%, rgba(var(--accent-rgb), 0.10), transparent 58%),
    linear-gradient(180deg, var(--bg-primary), var(--bg-media));
`,is=p.header`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    gap: 18px;
    width: 100%;
    max-width: 1180px;
    margin: 0 auto 22px;
`,as=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
`,os=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
`,ss=p.div`
    display: inline-flex;
    align-items: center;
    height: 34px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.45);
    color: var(--text-muted);
    transition: border-color 130ms ease, color 130ms ease;

    &:hover,
    &:focus-within {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,cs=p.div`
    display: flex;
    align-items: center;
    gap: 14px;
`,ls=p.span`
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    flex-shrink: 0;

    img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
`,us=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;

    h1 {
        margin: 0;
        color: var(--text-primary);
        font-size: clamp(18px, 2.4vw, 24px);
        font-weight: 650;
        letter-spacing: -0.01em;
    }

    span {
        color: var(--text-muted);
        font-size: 12px;
    }
`,ds=p.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
`,ec=p.button`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 8px 16px;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`rgba(var(--bg-rgb), 0.4)`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12.5px;
    cursor: pointer;
    transition: border-color 140ms ease, background 140ms ease, color 140ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    svg {
        flex-shrink: 0;
        opacity: 0.8;
    }
`,tc=p.main`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    /* Everything under the header: the card takes what the strip and the footnote leave, and the
       listing — not the page — is what scrolls when the folder is long. */
    flex: 1;
    min-height: 0;
    gap: 12px;
    width: 100%;
    max-width: 1180px;
    margin: 0 auto;
`,nc=p.div`
    padding: 12px 14px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-md);
    background: rgba(239, 68, 68, 0.12);
    color: #fecaca;
    font-size: 12.5px;
    overflow-wrap: anywhere;
`,rc=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
    flex-wrap: wrap;
`,ic=p.div`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    flex-wrap: wrap;
`,ac=p.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;

    @media (max-width: 720px) {
        min-width: 0;
        max-width: 100%;
    }
`,oc=p.span`
    color: var(--text-muted);
    font-size: 12px;
`,sc=p.button`
    padding: 4px 7px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: ${({$last:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12.5px;
    font-weight: ${({$last:e})=>e?600:400};
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    /* A phone has no room for a deep path: the strip wraps, and one long name is cut short
       instead of pushing the actions off the screen. */
    @media (max-width: 720px) {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,cc=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
`,lc=p.button`
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,uc=p.button`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 12px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,dc=p(ue)`
    display: flex;
    flex-direction: column;
    width: min(560px, 100%);
    max-height: calc(100dvh - 32px);
    overflow-y: auto;
`,el=p.form`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,tl=p.label`
    display: flex;
    flex-direction: column;
    gap: 5px;
    color: var(--text-muted);
    font-size: 12px;
`,nl=p.input`
    width: 100%;
    height: 36px;
    padding: 0 10px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,rl=p.textarea`
    width: 100%;
    min-height: 190px;
    max-height: 45dvh;
    padding: 10px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    line-height: 1.5;
    outline: 0;
    resize: vertical;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,il=p.span`
    margin-top: -4px;
    color: var(--text-muted);
    font-size: 11px;
`,al=p.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
    overflow-wrap: anywhere;
`,ol=p.button`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    border: 0;
    border-radius: 9px;
    background: var(--accent-primary);
    color: #fff;
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover:not(:disabled) {
        filter: brightness(1.08);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,sl=p.span`
    color: var(--text-secondary);
    font-size: 11.5px;
    white-space: nowrap;
`,cl=p.div`
    display: flex;
    height: 34px;
`,ll=p(dt)`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    white-space: nowrap;
`,ul=p.section`
    /* The card owns the height under the toolbar and hands the rows the room the head leaves. */
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.55);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(10px);
`,dl=p.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    overflow-x: auto;
    overflow-y: hidden;

    /* A phone has no sideways room, so the rows stack instead and this box stops scrolling. */
    @media (max-width: 720px) {
        overflow: visible;
    }
`,eu=p.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    min-width: ${({$minWidth:e})=>e}px;

    @media (max-width: 720px) {
        min-width: 0;
    }
`,tu=p.div`
    display: grid;
    grid-template-columns: ${({$template:e})=>e};
    gap: 16px;
    align-items: center;
    flex-shrink: 0;
    padding: 10px 22px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    /* A phone drops the header: each row carries its column order as metadata under the name. */
    @media (max-width: 720px) {
        display: none;
    }
`,nu=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,ru=p.button`
    display: flex;
    align-items: center;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;
    transition: color 120ms ease;

    &:hover {
        color: var(--text-primary);
    }
`,iu=p.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 14px;
`,au=p.div`
    display: grid;
    grid-template-columns: ${({$template:e})=>e};
    gap: 16px;
    align-items: center;
    height: ${({$height:e})=>e}px;
    padding: 9px 12px;
    border: 1px solid ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.35)`:`transparent`};
    border-radius: var(--radius-md);
    background: ${({$selected:e})=>e?`rgba(var(--accent-rgb), 0.09)`:`transparent`};
    color: var(--text-secondary);
    font-size: 13px;
    cursor: default;
    user-select: none;
    overflow: hidden;
    transition: background 110ms ease, border-color 110ms ease, color 110ms ease;

    &:hover {
        background: var(--bg-card-hover);
        border-color: var(--border-color);
        color: var(--text-primary);
    }

    /* On a phone the row is two lines: the name, then the chosen values as inline metadata. It
       keeps the padding, the hover and the selected tint, and grows as tall as those two lines. */
    @media (max-width: 720px) {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 7px;
        height: auto;
        overflow: visible;
    }
`,ou=p.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;

    /* The whole first line, so the metadata below it starts a line of its own. */
    @media (max-width: 720px) {
        flex: 1 0 100%;
    }
`,su=p.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;

    /* At this width the values are one wrapping line, so no cell is clipped on its own and the
       separator is drawn here instead of being a text node the layout would wrap by itself. */
    @media (max-width: 720px) {
        flex: 0 0 auto;
        overflow: visible;
        text-overflow: clip;

        & + &::before {
            content: "·";
            margin-right: 5px;
        }
    }
`,cu=p.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-bottom: 1px solid var(--border-color);
`,lu=p(cu)`
    display: none;

    @media (max-width: 720px) {
        display: flex;
        flex-shrink: 0;
    }
`,uu=p.span`
    color: var(--text-muted);
    font-size: 11px;
`,W=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    flex-wrap: wrap;
`,du=p.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 11px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,ed=p(de)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,G=p.img`
    position: absolute;
    inset: 0;
`,td=p.button`
    display: inline-flex;
    align-items: center;
    gap: 9px;
    max-width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--text-primary);
    font: inherit;
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }

    &:hover span {
        text-decoration: underline;
    }
`,nd=p.a`
    display: inline-flex;
    align-items: center;
    gap: 9px;
    max-width: 100%;
    color: var(--text-primary);
    font-size: 12.5px;
    text-decoration: none;

    svg {
        flex-shrink: 0;
        color: var(--text-muted);
    }

    &:hover span {
        text-decoration: underline;
    }
`,rd=p.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,id=p.div`
    /* A reading or empty folder fills the card's height, so the message sits in the middle of it
       rather than in a band at the top. */
    display: grid;
    flex: 1;
    min-height: 0;
    place-items: center;
    padding: 42px 20px;
    color: var(--text-muted);
    font-size: 13px;
    text-align: center;
`,ad=p.p`
    flex-shrink: 0;
    margin: 2px 2px 0;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.55;
`;ut(),en();var K=document.getElementById(`share-root`);K&&on.createRoot(K).render(F.jsx(_.StrictMode,{children:F.jsx(function(){let[r,i]=_.useState(nr),s=ir(r),u=_.useMemo(()=>ar(r),[r]),[f,p]=_.useState(null),m=ot(`system`),[ue,et]=_.useState(null),[nt,ut]=_.useState(!1),[en,tn]=_.useState([]),[h,rn]=_.useState(null),[g,on]=_.useState(null),[v,y]=_.useState(!0),[b,sn]=_.useState(!1),[x,S]=_.useState(!1),[cn,C]=_.useState(``),[w,T]=_.useState(``),[E,ln]=_.useState(!1),[D,O]=_.useState(null),[un,k]=_.useState(null),[A,dn]=_.useState(null),[M,N]=_.useState(``),[P,L]=_.useState(!1),[ea,H]=_.useState(!1),[na,sa]=_.useState(0),ca=_.useRef(!1),[la,ua]=_.useState(()=>dr(`yafm.share.hidden`)),[eo,uu]=_.useState(()=>dr(`yafm.share.system`)),[W,du]=_.useState(ti),[G,K]=_.useState(()=>new Set),q=_.useRef(null),[J,od]=_.useState(()=>{try{let e=JSON.parse(localStorage.getItem(`yafm.share.sort`)??`null`);if(e&&sr.includes(e.column))return e}catch{}return{column:`name`,descending:!1}}),sd=_.useRef(null),cd=_.useRef(null);_.useEffect(()=>{if(!x)return;let e=requestAnimationFrame(()=>cd.current?.focus());return()=>cancelAnimationFrame(e)},[x]),_.useEffect(()=>{if(!x)return;let e=e=>{e.key===`Escape`&&!E&&(S(!1),O(null))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[x,E]),_.useEffect(()=>()=>(j(!1),void 0),[]),_.useEffect(()=>{document.documentElement.lang=r},[r]),_.useEffect(()=>{document.documentElement.dataset.theme=m},[m]),_.useEffect(()=>{f&&rt(f.accent,f.secondary,m)},[f,m]);let ld=async()=>{let[e,t,n]=await Promise.allSettled([z(`/api/config`),z(`/api/appearance`),z(`/api/shares`)]);if(e.status===`fulfilled`){let t=e.value;p(t),document.title=`${t.device} · ${t.app}`,!function(){try{return localStorage.getItem(`yafm.share.language`)!==null}catch{return!1}}()&&t.language&&i(rr(t.language))}if(t.status===`fulfilled`){let e=t.value;et(e),e.kind===`file`&&ut(await ri())}if(n.status===`fulfilled`){let e=n.value;tn(e.shares),rn(t=>t??e.shares[0]?.id??null),e.shares.length===0&&y(!1)}else y(!1),k(a(n.reason))},Y=async()=>{try{let e=await z(`/api/access/state`);return dn(e),e}catch{return null}};_.useEffect(()=>{(async()=>{(await Y())?.state===`allowed`?(ca.current=!0,await ld()):y(!1)})()},[]),_.useEffect(()=>{if(A){if(A.state===`pending`){let e=window.setInterval(()=>void Y(),2e3);return()=>window.clearInterval(e)}if(A.state===`denied`){sa(A.retryAfter??0);let e=window.setInterval(()=>sa(e=>Math.max(0,e-1)),1e3);return()=>window.clearInterval(e)}A.state===`password`&&H(!1),A.state===`allowed`&&!ca.current&&(ca.current=!0,ld())}},[A?.state,A?.retryAfter]);let ud=async e=>{if(e.preventDefault(),A?.salt&&A.nonce&&!P&&M.length!==0){L(!0),H(!1),await new Promise(e=>requestAnimationFrame(()=>e(null)));try{let e=new URLSearchParams({nonce:A.nonce,proof:await er(M,A.salt,A.nonce,A.iterations??0)}),t=await(await fetch(`/api/access/password`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:e})).json();N(``),dn(t),t.state!==`allowed`&&H(!0)}catch{H(!0)}finally{L(!1)}}},X=async(e,t,n=la,r=eo)=>{y(!0),k(null),K(new Set),q.current=null;try{let i=await z(`/api/browse/${encodeURIComponent(e)}?path=${encodeURIComponent(t)}&hidden=${+!!n}&system=${+!!r}`);on(i)}catch(e){k(a(e)),on(null)}finally{y(!1)}};_.useEffect(()=>{h&&X(h,``)},[h]);let dd=e=>{rn(e),on(null)},ef=e=>{ua(e),ei(`yafm.share.hidden`,e),h&&X(h,g?.path??``,e,eo)},tf=e=>{uu(e),ei(`yafm.share.system`,e),h&&X(h,g?.path??``,la,e)},nf=e=>{let t=J.column===e?{column:e,descending:!J.descending}:{column:e,descending:!1};od(t);try{localStorage.setItem(`yafm.share.sort`,JSON.stringify(t))}catch{}},rf=e=>{let t={...W,...e};du(t),function(e){try{localStorage.setItem(`yafm.share.view`,JSON.stringify(e))}catch{}}(t)},Z=_.useMemo(()=>{let e=[...g?.entries??[]],t=J.descending?-1:1;return e.sort((e,n)=>e.isDirectory===n.isDirectory?(J.column===`name`?cr.compare(e.name,n.name):J.column===`type`?lr.compare(V(e.name),V(n.name)):J.column===`size`?e.size-n.size:J.column===`modified`?e.modified-n.modified:e.created-n.created)*t:e.isDirectory?-1:1)},[g,J]),af=_.useMemo(()=>Z.map(e=>e.path),[Z]),of=(e,t)=>{let n=e.ctrlKey||e.metaKey;if(e.shiftKey&&q.current!==null){let e=af.indexOf(q.current),r=af.indexOf(t);if(e>=0&&r>=0){let t=n?new Set(G):new Set;for(let n=Math.min(e,r);n<=Math.max(e,r);n++)t.add(af[n]);K(t);return}}if(n){let e=new Set(G);e.delete(t)||e.add(t),q.current=t,K(e)}else q.current=t,K(new Set([t]))},sf=e=>{let t=new Set(G);t.delete(e)||t.add(e),K(t)},Q=_.useMemo(()=>Z.filter(e=>G.has(e.path)),[Z,G]),$=Z.length>0&&Q.length===Z.length,cf=()=>{q.current=null,K($?new Set:new Set(af))},lf=()=>{let e=s.newTextFile,t=new Set(Z.map(e=>e.name.toLowerCase())),n=`${e}.txt`;for(let r=2;t.has(n.toLowerCase());r++)n=`${e} (${r}).txt`;return n},uf=()=>{C(lf()),T(``),O(null),S(!0)},df=()=>{E||(S(!1),O(null))},ep=async e=>{if(e.preventDefault(),!h||!g||E)return;let t=cn.trim();if(!t)O(s.fileNameRequired);else{ln(!0),O(null);try{let e=g.path,n=await fetch(`/api/text/${encodeURIComponent(h)}?path=${encodeURIComponent(e)}`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({name:t,content:w})});if(!n.ok)throw Error(await ii(n));S(!1),T(``),C(``),await X(h,e)}catch(e){O(a(e))}finally{ln(!1)}}},tp=async e=>{if(h&&e&&e.length!==0){sn(!0),k(null);try{let t=new FormData;for(let n of e)t.append(`files`,n);let n=await fetch(`/api/upload/${encodeURIComponent(h)}?path=${encodeURIComponent(g?.path??``)}`,{method:`POST`,body:t});if(!n.ok)throw Error(await ii(n));await X(h,g?.path??``)}catch(e){k(a(e))}finally{sn(!1),sd.current&&(sd.current.value=``)}}},np=()=>{if(!h||Q.length===0)return;let e=new URLSearchParams({path:g?.path??``});for(let t of Q)e.append(`name`,t.name);oi(`/api/download/${encodeURIComponent(h)}?${e.toString()}`)},rp=e=>{h&&(e.isDirectory?X(h,e.path):oi(B(h,e.path)))},ip=g?.path??``,ap=ip.split(`/`).filter(Boolean),op=_.useMemo(()=>I.filter(e=>W.columns.includes(e.id)),[W.columns]),sp=`minmax(160px, 1fr) ${op.map(e=>`${e.width}px`).join(` `)}`.trim(),cp=204+op.reduce((e,t)=>e+t.width+16,0),lp=Math.max(40,W.iconSize+20),up=_.useMemo(()=>Z.filter(e=>!e.isDirectory&&si(e.name)),[Z]),dp=_.useMemo(()=>({columns:W.columns,gridSize:W.gridSize,iconSize:W.iconSize,mode:W.mode,sort:J.column,sortDescending:J.descending}),[W,J]),em=_.useMemo(()=>ni(ue,m,nt),[ue,m,nt]);if(A?.state!==`allowed`)return F.jsxs(rs,{children:[F.jsx(or,{}),F.jsx(ao,{children:F.jsxs(oo,{children:[F.jsx(ls,{children:F.jsx(`img`,{alt:``,src:`/app-icon`})}),F.jsxs(so,{children:[F.jsx(aa,{size:15}),s.accessTitle]}),!A&&F.jsxs(F.Fragment,{children:[F.jsx(U,{children:s.checkingAccess}),F.jsx(ts,{onClick:()=>void Y(),children:s.tryAgain})]}),A?.state===`pending`&&F.jsxs(F.Fragment,{children:[F.jsx(U,{children:s.waitingForApproval}),F.jsx(co,{children:A.device??``})]}),A?.state===`denied`&&F.jsxs(F.Fragment,{children:[F.jsx(U,{children:ea?s.wrongPassword:s.accessDenied}),F.jsx(U,{children:s.retryIn.replace(`{seconds}`,String(na))}),F.jsx(ts,{disabled:na>0,onClick:()=>void Y(),children:s.tryAgain})]}),A?.state===`password`&&F.jsxs(lo,{onSubmit:e=>void ud(e),children:[F.jsx(U,{children:s.passwordNote}),F.jsx(uo,{htmlFor:`share-password`,children:s.password}),F.jsx(es,{autoFocus:!0,id:`share-password`,onChange:e=>N(e.target.value),type:`password`,value:M}),F.jsx(ts,{disabled:P||M.length===0,type:`submit`,children:P?s.checkingAccess:s.unlock}),ea&&F.jsx(ns,{children:s.wrongPassword})]})]})})]});let tm=v&&!g?F.jsx(id,{children:s.reading}):Z.length===0?F.jsx(id,{children:v?s.reading:s.empty}):null;return F.jsx(ie.Provider,{value:u,children:F.jsxs(rs,{children:[F.jsx(or,{}),em&&F.jsx(le,{...em}),F.jsxs(is,{children:[F.jsxs(as,{children:[F.jsxs(cs,{children:[F.jsx(ls,{children:F.jsx(`img`,{alt:``,src:`/app-icon`})}),F.jsxs(us,{children:[F.jsx(`h1`,{children:f?.device??s.sharedFolders}),F.jsxs(`span`,{children:[f?.app??`Yet Another File Manager`,f?.version?` · v${f.version}`:``]})]})]}),F.jsx(os,{children:F.jsx(ss,{children:F.jsx(se,{icon:F.jsx(oa,{size:14}),onChange:e=>{let t=e;i(t),function(e){try{localStorage.setItem(`yafm.share.language`,e)}catch{}}(t)},options:tr.map(e=>({label:e.label,value:e.id})),tooltip:`${s.language}: ${tr.find(e=>e.id===r)?.label??r}`,value:r})})})]}),F.jsx(ds,{children:en.map(e=>F.jsxs(ec,{$active:e.id===h,onClick:()=>dd(e.id),type:`button`,children:[F.jsx(ta,{size:13}),e.name]},e.id))})]}),F.jsxs(tc,{children:[un&&F.jsx(nc,{children:un}),en.length===0?F.jsx(id,{children:s.noShares}):F.jsxs(F.Fragment,{children:[F.jsxs(rc,{children:[F.jsxs(ic,{children:[F.jsx(sc,{onClick:()=>h&&void X(h,``),type:`button`,children:g?.name??s.sharedFolders}),ap.map((e,t)=>F.jsxs(ac,{children:[F.jsx(oc,{children:`/`}),F.jsx(sc,{$last:t===ap.length-1,onClick:()=>h&&void X(h,ap.slice(0,t+1).join(`/`)),type:`button`,children:e})]},`${e}-${t}`))]}),F.jsxs(cc,{children:[ip.length>0&&F.jsx(lc,{onClick:()=>h&&void X(h,ap.slice(0,-1).join(`/`)),title:s.up,type:`button`,children:F.jsx(io,{size:15})}),F.jsx(lc,{disabled:v,onClick:()=>h&&void X(h,ip),title:s.refresh,type:`button`,children:F.jsx(to,{size:15})}),F.jsx(cl,{children:F.jsx(it,{columnList:I,columns:W.columns,defaults:{gridSize:R.gridSize,iconSize:R.iconSize},global:!1,onChange:e=>rf({...e.mode?{mode:e.mode===`grid`?`grid`:`list`}:{},...e.gridSize===void 0?{}:{gridSize:e.gridSize},...e.iconSize===void 0?{}:{iconSize:e.iconSize}}),onColumns:e=>rf({columns:e}),onShowImages:e=>rf({showImages:e}),resetWidths:!1,showImages:W.showImages,toggles:[{id:`hidden`,label:s.showHidden,checked:la,onChange:ef},{id:`system`,label:s.showSystem,checked:eo,onChange:tf}],togglesTitle:ur,view:dp})}),F.jsxs(uc,{disabled:!g||b||E,onClick:uf,title:s.newTextFile,type:`button`,children:[F.jsx(da,{size:14}),s.newTextFile]}),F.jsxs(ol,{disabled:b||!g,onClick:()=>sd.current?.click(),title:s.upload,type:`button`,children:[F.jsx(no,{size:14}),b?s.uploading:s.upload]}),F.jsx(`input`,{hidden:!0,multiple:!0,onChange:e=>void tp(e.currentTarget.files),ref:sd,type:`file`}),Q.length>0&&F.jsxs(F.Fragment,{children:[F.jsx(sl,{children:s.selectedCount.replace(`{count}`,String(Q.length))}),F.jsxs(ll,{onClick:np,type:`button`,children:[F.jsx(ro,{size:14}),s.downloadSelected.replace(`{count}`,String(Q.length))]})]})]})]}),W.mode===`list`?F.jsxs(ul,{children:[F.jsx(lu,{children:F.jsx(ui,{checked:$,chosen:Q.length,onSelectAll:cf,onSort:nf,sort:J,strings:s})}),tm??F.jsx(dl,{children:F.jsxs(eu,{$minWidth:cp,children:[F.jsxs(tu,{$template:sp,children:[F.jsxs(nu,{children:[F.jsx(e,{$checked:$,$partial:Q.length>0&&!$,"aria-label":$?s.selectNone:s.selectAll,onClick:e=>{e.stopPropagation(),cf()},title:$?s.selectNone:s.selectAll,type:`button`,children:$?F.jsx(ct,{size:10}):Q.length>0?F.jsx(re,{}):null}),F.jsxs(ru,{onClick:()=>nf(`name`),type:`button`,children:[s.name,li(J,`name`)]})]}),op.map(e=>F.jsxs(ru,{onClick:()=>nf(e.id),type:`button`,children:[ci(e.id,s),li(J,e.id)]},e.id))]}),F.jsx(iu,{children:Z.map(e=>F.jsxs(au,{$height:lp,$selected:G.has(e.path),$template:sp,onClick:t=>of(t,e.path),children:[F.jsxs(ou,{children:[F.jsx(de,{$checked:G.has(e.path),"aria-label":G.has(e.path)?s.deselect:s.select,onClick:t=>{t.stopPropagation(),sf(e.path)},title:G.has(e.path)?s.deselect:s.select,type:`button`,children:G.has(e.path)&&F.jsx(ct,{size:10})}),e.isDirectory?F.jsxs(td,{onClick:()=>h&&void X(h,e.path),type:`button`,children:[F.jsx(ta,{size:W.iconSize}),F.jsx(rd,{children:e.name})]}):F.jsxs(nd,{download:e.name,href:B(h??``,e.path),onClick:e=>{(e.ctrlKey||e.metaKey||e.shiftKey)&&(e.preventDefault(),e.stopPropagation())},title:`${s.download} ${e.name}`,children:[F.jsx(ra,{name:e.name,size:W.iconSize}),F.jsx(rd,{children:e.name})]})]}),op.map(t=>F.jsx(su,{children:di(e,t.id,s,r)},t.id))]},e.path))})]})})]}):F.jsxs(ul,{children:[F.jsx(cu,{children:F.jsx(ui,{checked:$,chosen:Q.length,onSelectAll:cf,onSort:nf,sort:J,strings:s})}),tm??F.jsx(n,{children:F.jsx(oe,{$size:W.gridSize,children:Z.map(e=>F.jsxs(l,{$dim:!1,$current:!1,$image:!e.isDirectory&&si(e.name),$selected:G.has(e.path),onClick:t=>of(t,e.path),onDoubleClick:()=>rp(e),title:e.name,children:[F.jsx(ed,{$checked:G.has(e.path),"aria-label":G.has(e.path)?s.deselect:s.select,onClick:t=>{t.stopPropagation(),sf(e.path)},title:G.has(e.path)?s.deselect:s.select,type:`button`,children:G.has(e.path)&&F.jsx(ct,{size:10})}),F.jsx(nn,{children:e.isDirectory||!si(e.name)?F.jsx(ne,{children:e.isDirectory?F.jsx(ta,{size:c(W.gridSize)}):F.jsx(ra,{name:e.name,size:c(W.gridSize)})}):F.jsx(ia,{name:e.name,size:c(W.gridSize),src:ai(h??``,e.path)})}),F.jsxs(d,{children:[F.jsx(ae,{children:e.name}),F.jsx(t,{children:e.isDirectory?s.folder:tt(e.size)})]})]},e.path))})})]}),W.mode===`list`&&W.showImages&&up.length>0&&F.jsxs(ee,{style:{height:190},children:[F.jsxs(o,{children:[s.preview,F.jsx(te,{children:up.length})]}),F.jsx(n,{children:F.jsx(oe,{$size:W.gridSize,children:up.map(e=>F.jsxs(l,{$dim:!1,$current:!1,$image:!0,$selected:G.has(e.path),onClick:t=>{of(t,e.path),t.ctrlKey||t.metaKey||t.shiftKey||oi(B(h??``,e.path))},title:e.name,children:[F.jsx(nn,{children:F.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ai(h??``,e.path)})}),F.jsxs(d,{children:[F.jsx(ae,{children:e.name}),F.jsx(t,{children:tt(e.size)})]})]},e.path))})})]}),F.jsx(ad,{children:s.footnote})]})]}),x&&an.createPortal(F.jsx(ce,{$zIndex:3e3,onPointerDown:e=>{e.target===e.currentTarget&&df()},children:F.jsxs(dc,{children:[F.jsx(st,{children:s.newTextFile}),F.jsxs(el,{onSubmit:e=>void ep(e),children:[F.jsxs(tl,{children:[s.fileName,F.jsx(nl,{autoComplete:`off`,disabled:E,onChange:e=>C(e.target.value),spellCheck:!1,value:cn})]}),F.jsx(il,{children:s.textNameHint}),F.jsxs(tl,{children:[s.textContent,F.jsx(rl,{disabled:E,onChange:e=>T(e.target.value),placeholder:s.textPlaceholder,ref:cd,spellCheck:!1,value:w})]}),D&&F.jsx(al,{children:D}),F.jsxs(at,{children:[F.jsx(lt,{disabled:E,onClick:df,type:`button`,children:s.cancel}),F.jsx(dt,{disabled:E,type:`submit`,children:E?s.creating:s.create})]})]})]})}),document.body)]})})},{})}));