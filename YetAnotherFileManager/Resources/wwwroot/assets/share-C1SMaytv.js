import{A as e,Ai as t,B as n,C as r,Ei as i,F as a,G as o,I as s,L as c,Mi as l,N as u,Oi as d,P as ee,Pi as f,Pr as te,R as ne,S as re,Ut as ie,V as ae,W as oe,Y as se,_i as ce,ar as le,at as p,b as ue,c as de,i as et,j as tt,l as nt,n as rt,pr as it,t as at,ti as ot,v as st,vi as m,wr as ct,xi as lt,xr as ut,z as dt}from"./scrollbars-C0UqbDr_.js";var h=f(l(),1),g=t(),en=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]),tn=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19]),_=(e,t)=>e>>>t|e<<32-t;function nn(e,t,n,r){for(let e=0;e<16;e++)r[e]=t.getUint32(n+e*4);for(let e=16;e<64;e++){let t=_(r[e-15],7)^_(r[e-15],18)^r[e-15]>>>3,n=_(r[e-2],17)^_(r[e-2],19)^r[e-2]>>>10;r[e]=r[e-16]+t+r[e-7]+n>>>0}let[i,a,o,s,c,l,u,d]=e;for(let e=0;e<64;e++){let t=_(c,6)^_(c,11)^_(c,25),n=c&l^~c&u,ee=d+t+n+en[e]+r[e]>>>0,f=(_(i,2)^_(i,13)^_(i,22))+(i&a^i&o^a&o)>>>0;d=u,u=l,l=c,c=s+ee>>>0,s=o,o=a,a=i,i=ee+f>>>0}e[0]=e[0]+i>>>0,e[1]=e[1]+a>>>0,e[2]=e[2]+o>>>0,e[3]=e[3]+s>>>0,e[4]=e[4]+c>>>0,e[5]=e[5]+l>>>0,e[6]=e[6]+u>>>0,e[7]=e[7]+d>>>0}function v(e){let t=e.length*8,n=e.length+9+63>>6<<6,r=new Uint8Array(n);r.set(e),r[e.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Math.floor(t/4294967296)),i.setUint32(n-4,t>>>0);let a=new Uint32Array(tn),o=new Uint32Array(64);for(let e=0;e<n;e+=64)nn(a,i,e,o);let s=new Uint8Array(32),c=new DataView(s.buffer);for(let e=0;e<8;e++)c.setUint32(e*4,a[e]);return s}function rn(e,t){let n=new Uint8Array(64);n.set(e.length>64?v(e):e);let r=new Uint8Array(64+t.length);for(let e=0;e<64;e++)r[e]=n[e]^54;r.set(t,64);let i=new Uint8Array(96);for(let e=0;e<64;e++)i[e]=n[e]^92;return i.set(v(r),64),v(i)}function y(e){let t=new Uint8Array(64);t.set(e.length>64?v(e):e);let n=new Uint8Array(64),r=new Uint8Array(64);for(let e=0;e<64;e++)n[e]=t[e]^54,r[e]=t[e]^92;return e=>{let t=new Uint8Array(64+e.length);t.set(n),t.set(e,64);let i=v(t),a=new Uint8Array(96);return a.set(r),a.set(i,64),v(a)}}function b(e,t,n){let r=y(new TextEncoder().encode(e)),i=new Uint8Array(t.length+4);i.set(t),i[t.length+3]=1;let a=r(i),o=new Uint8Array(a);for(let e=1;e<n;e++){a=r(a);for(let e=0;e<o.length;e++)o[e]^=a[e]}return o}function x(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function S(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function C(e,t,n,r){let i=x(t),a;if(r>0)a=b(e,i,r);else{let t=new TextEncoder().encode(e),n=new Uint8Array(i.length+t.length);n.set(i),n.set(t,i.length),a=v(n)}return S(rn(a,x(n)))}var w=12e4,T=null,E=!1,D=1,O=new Map;function k(e){let{password:t,salt:n,nonce:r,iterations:i}=e.request;try{e.resolve(C(t,n,r,i))}catch(t){e.reject(t instanceof Error?t:Error(String(t)))}}function A(e){let t=e.data;if(!t||typeof t.id!=`number`)return;let n=O.get(t.id);n&&(O.delete(t.id),clearTimeout(n.timer),`proof`in t&&typeof t.proof==`string`?n.resolve(t.proof):k(n))}function j(e){let t=T;if(T=null,e&&(E=!0),t){t.onmessage=null,t.onerror=null,t.onmessageerror=null;try{t.terminate()}catch{}}let n=[...O.values()];O.clear();for(let e of n)clearTimeout(e.timer),k(e)}function M(){if(T)return T;if(E||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/share-crypto.worker-C7FtTnFK.js`,``+import.meta.url),{type:`module`});return e.onmessage=A,e.onerror=()=>j(!0),e.onmessageerror=()=>j(!0),T=e,e}catch{return E=!0,null}}function an(e,t,n,r){let i=M();if(!i)try{return Promise.resolve(C(e,t,n,r))}catch(e){return Promise.reject(e instanceof Error?e:Error(String(e)))}let a={id:D++,password:e,salt:t,nonce:n,iterations:r};return new Promise((e,t)=>{let n=setTimeout(()=>{O.delete(a.id)&&(j(!1),k({reject:t,request:a,resolve:e,timer:n}))},w);O.set(a.id,{reject:t,request:a,resolve:e,timer:n});try{i.postMessage(a)}catch{j(!0)}})}var on=[{id:`en`,label:`English`},{id:`ja`,label:`日本語`},{id:`zh-CN`,label:`简体中文`},{id:`zh-TW`,label:`繁體中文`}],sn={sharedFolders:`Shared folders`,noShares:`No folders are shared over the web on this device.`,reading:`reading`,empty:`This folder is empty.`,upload:`Upload`,uploading:`Uploading…`,refresh:`Refresh`,up:`Up one folder`,name:`Name`,size:`Size`,modified:`Modified`,created:`Created`,footnote:`Click a file to download it. Uploaded files are written into the folder you are viewing.`,display:`Display`,showHidden:`Show hidden files`,showSystem:`Show system files`,language:`Language`,download:`Download`,error:`Something went wrong.`,checkingAccess:`Checking access…`,waitingForApproval:`Waiting for approval on the device that shares these folders.`,accessDenied:`This device is not allowed to open the share.`,retryIn:`Try again in {seconds} seconds.`,tryAgain:`Try again`,password:`Share password`,unlock:`Unlock`,wrongPassword:`That password did not match. Try again after the wait.`,accessTitle:`Web share access`,passwordNote:`Enter the share password to open these folders. This device is then remembered.`,view:`View`,close:`Close`,list:`List`,grid:`Grid`,listIconSize:`List icon size`,gridSize:`Grid size`,reset:`Reset`,columns:`Columns`,resetWidths:`Reset`,resetColumnWidths:`Reset column widths`,previewPanel:`Preview panel`,previewUnderTheList:`Show pictures under the list`,global:`Global`,alwaysAppliesToEveryFolder:`Always applies to every folder`,options:`Options`,preview:`Pictures`,folder:`Folder`,file:`File`,type:`Type`,select:`Select`,deselect:`Deselect`,selectAll:`Select all`,selectNone:`Clear selection`,selectedCount:`{count} selected`,downloadSelected:`Download selected ({count})`},N={en:sn,ja:{sharedFolders:`共有フォルダー`,noShares:`この端末では Web で共有しているフォルダーがありません。`,reading:`読み込み中…`,empty:`このフォルダーは空です。`,upload:`アップロード`,uploading:`アップロード中…`,refresh:`更新`,up:`上の階層へ`,name:`名前`,size:`サイズ`,modified:`更新日時`,created:`作成日時`,footnote:`ファイルをクリックするとダウンロードします。アップロードしたファイルは表示中のフォルダーに保存されます。`,display:`表示`,showHidden:`隠しファイルを表示`,showSystem:`システムファイルを表示`,language:`言語`,download:`ダウンロード`,error:`問題が発生しました。`,checkingAccess:`アクセスを確認しています…`,waitingForApproval:`共有元のデバイスで承認を待っています。`,accessDenied:`このデバイスは共有を開くことを許可されていません。`,retryIn:`{seconds} 秒後にもう一度お試しください。`,tryAgain:`再試行`,password:`共有パスワード`,unlock:`ロック解除`,wrongPassword:`パスワードが一致しません。待ってからもう一度お試しください。`,accessTitle:`Web 共有アクセス`,passwordNote:`これらのフォルダーを開くには共有パスワードを入力してください。このデバイスは記憶されます。`,view:`表示`,close:`閉じる`,list:`リスト`,grid:`グリッド`,listIconSize:`リストのアイコンサイズ`,gridSize:`グリッドのサイズ`,reset:`リセット`,columns:`列`,resetWidths:`リセット`,resetColumnWidths:`列幅をリセット`,previewPanel:`プレビューパネル`,previewUnderTheList:`リストの下に画像を表示`,global:`全体`,alwaysAppliesToEveryFolder:`すべてのフォルダーに適用されます`,options:`オプション`,preview:`画像`,folder:`フォルダー`,file:`ファイル`,type:`種類`,select:`選択`,deselect:`選択を解除`,selectAll:`すべて選択`,selectNone:`選択を解除`,selectedCount:`{count} 件を選択中`,downloadSelected:`選択項目をダウンロード ({count})`},"zh-CN":{sharedFolders:`共享文件夹`,noShares:`此设备没有通过网页共享任何文件夹。`,reading:`读取中…`,empty:`此文件夹是空的。`,upload:`上传`,uploading:`上传中…`,refresh:`刷新`,up:`上一级`,name:`名称`,size:`大小`,modified:`修改时间`,created:`创建时间`,footnote:`点击文件即可下载。上传的文件会写入当前浏览的文件夹。`,display:`显示`,showHidden:`显示隐藏文件`,showSystem:`显示系统文件`,language:`语言`,download:`下载`,error:`发生错误。`,checkingAccess:`正在检查访问权限…`,waitingForApproval:`正在等待分享端设备批准。`,accessDenied:`此设备没有打开分享的权限。`,retryIn:`请在 {seconds} 秒后重试。`,tryAgain:`重试`,password:`分享密码`,unlock:`解锁`,wrongPassword:`密码不正确，请等待后再试。`,accessTitle:`Web 分享访问`,passwordNote:`输入分享密码即可打开这些文件夹，稍后会记住此设备。`,view:`视图`,close:`关闭`,list:`列表`,grid:`网格`,listIconSize:`列表图标大小`,gridSize:`网格大小`,reset:`重置`,columns:`列`,resetWidths:`重置`,resetColumnWidths:`重置列宽`,previewPanel:`预览面板`,previewUnderTheList:`在列表下方显示图片`,global:`全局`,alwaysAppliesToEveryFolder:`始终应用于所有文件夹`,options:`选项`,preview:`图片`,folder:`文件夹`,file:`文件`,type:`类型`,select:`选择`,deselect:`取消选择`,selectAll:`全选`,selectNone:`取消选择`,selectedCount:`已选取 {count} 项`,downloadSelected:`下载所选 ({count})`},"zh-TW":{sharedFolders:`共享資料夾`,noShares:`此裝置沒有透過網頁分享任何資料夾。`,reading:`讀取中…`,empty:`此資料夾是空的。`,upload:`上傳`,uploading:`上傳中…`,refresh:`重新整理`,up:`上一層`,name:`名稱`,size:`大小`,modified:`修改時間`,created:`建立時間`,footnote:`點擊檔案即可下載。上傳的檔案會寫入目前瀏覽的資料夾。`,display:`顯示`,showHidden:`顯示隱藏檔案`,showSystem:`顯示系統檔案`,language:`語言`,download:`下載`,error:`發生錯誤。`,checkingAccess:`正在檢查存取權限…`,waitingForApproval:`正在等待分享端裝置核准。`,accessDenied:`此裝置沒有開啟分享的權限。`,retryIn:`請在 {seconds} 秒後重試。`,tryAgain:`重試`,password:`分享密碼`,unlock:`解鎖`,wrongPassword:`密碼不正確，請等待後再試。`,accessTitle:`Web 分享存取`,passwordNote:`輸入分享密碼即可開啟這些資料夾，之後會記住此裝置。`,view:`檢視`,close:`關閉`,list:`清單`,grid:`格狀`,listIconSize:`清單圖示大小`,gridSize:`格狀大小`,reset:`重設`,columns:`欄位`,resetWidths:`重設`,resetColumnWidths:`重設欄寬`,previewPanel:`預覽面板`,previewUnderTheList:`在清單下方顯示圖片`,global:`全域`,alwaysAppliesToEveryFolder:`一律套用到所有資料夾`,options:`選項`,preview:`圖片`,folder:`資料夾`,file:`檔案`,type:`類型`,select:`選取`,deselect:`取消選取`,selectAll:`全選`,selectNone:`取消選取`,selectedCount:`已選取 {count} 項`,downloadSelected:`下載選取 ({count})`}};function cn(){try{let e=localStorage.getItem(`yafm.share.language`);if(e&&e in N)return e}catch{}return ln(navigator.language)}function ln(e){let t=(e??``).toLowerCase();return t.startsWith(`ja`)?`ja`:t.startsWith(`zh`)?t.includes(`tw`)||t.includes(`hk`)||t.includes(`hant`)?`zh-TW`:`zh-CN`:`en`}function un(e){return N[e]??sn}function dn(e){let t=un(e);return m({always_applies_to_every_folder:t.alwaysAppliesToEveryFolder,close:t.close,columns:t.columns,created:t.created,display:t.display,global:t.global,grid:t.grid,grid_size:t.gridSize,list:t.list,list_icon_size:t.listIconSize,modified:t.modified,options:t.options,preview_panel:t.previewPanel,preview_under_the_list:t.previewUnderTheList,reset:t.reset,reset_column_widths:t.resetColumnWidths,reset_widths:t.resetWidths,size:t.size,type:t.type,view:t.view})}var P=lt(),er=i`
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
`,F=st.filter(e=>e.id===`type`||e.id===`size`||e.id===`modified`||e.id===`created`),tr=[`name`,`type`,`size`,`modified`,`created`],nr=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),rr=new Intl.Collator(void 0,{sensitivity:`base`}),ir=`display`,ar=`/api/wallpaper`,I={columns:F.map(e=>e.id),gridSize:120,iconSize:16,mode:`list`,showImages:!1};function or(e){try{return localStorage.getItem(e)===`1`}catch{return!1}}function sr(e,t){try{localStorage.setItem(e,t?`1`:`0`)}catch{}}function cr(){try{let e=JSON.parse(localStorage.getItem(`yafm.share.view`)??`null`);if(!e)return{...I};let t=F.map(e=>e.id);return{columns:Array.isArray(e.columns)?t.filter(t=>e.columns.includes(t)):[...I.columns],gridSize:typeof e.gridSize==`number`?e.gridSize:I.gridSize,iconSize:typeof e.iconSize==`number`?e.iconSize:I.iconSize,mode:e.mode===`grid`?`grid`:`list`,showImages:e.showImages===!0}}catch{return{...I}}}function lr(e,t,n){if(!e)return null;let r=e.kind===`builtin`?e.source?de(e.source,t):null:e.kind===`url`?e.url??null:e.kind===`file`?ar:null;return r?{blur:e.blur,brightness:e.brightness,saturation:e.saturation,url:r,video:e.kind===`builtin`?!!e.source&&nt(e.source):e.kind===`file`?n:te(r.split(/[?#]/)[0])}:null}async function ur(){try{return((await fetch(ar,{method:`HEAD`})).headers.get(`Content-Type`)??``).startsWith(`video/`)}catch{return!1}}async function L(e){let t=await fetch(e);if(!t.ok)throw Error(await dr(t));return await t.json()}async function dr(e){try{return(await e.json()).error??e.statusText}catch{return e.statusText}}function R(e,t){return`/file/${encodeURIComponent(e)}/${t.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`)}`}function ei(e,t){return`${R(e,t)}?inline=1`}function ti(e){let t=document.createElement(`a`);t.download=``,t.href=e,t.rel=`noopener`,document.body.append(t),t.click(),t.remove()}function z(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function ni(e){return it.includes(`.${z(e)}`)}function ri(e,t){switch(e){case`type`:return t.type;case`size`:return t.size;case`modified`:return t.modified;case`created`:return t.created;default:return t.name}}function ii(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function ai({checked:t,chosen:n,onSelectAll:r,onSort:i,sort:a,strings:o}){return P.jsxs(P.Fragment,{children:[P.jsx(e,{$checked:t,$partial:n>0&&!t,"aria-label":t?o.selectNone:o.selectAll,onClick:e=>{e.stopPropagation(),r()},title:t?o.selectNone:o.selectAll,type:`button`,children:t?P.jsx(ie,{size:10}):n>0?P.jsx(re,{}):null}),P.jsx(J,{children:o.selectedCount.replace(`{count}`,String(n))}),P.jsx(rl,{children:tr.map(e=>P.jsxs(Y,{$active:a.column===e,onClick:()=>i(e),type:`button`,children:[ri(e,o),ii(a,e)]},e))})]})}function oi(e,t,n,r){return t===`size`?e.isDirectory&&e.size<=0?`—`:ct(e.size):t===`modified`?si(e.modified,r):t===`created`?si(e.created,r):t===`type`?e.isDirectory?n.folder:z(e.name).toUpperCase()||n.file:``}var B=new Map;function si(e,t){if(!e)return`—`;let n=t===`zh-CN`?`zh-CN`:t===`zh-TW`?`zh-TW`:t,r=B.get(n);return r||(r=new Intl.DateTimeFormat(n,{dateStyle:`medium`,timeStyle:`short`}),B.set(n,r)),r.format(new Date(e))}function ci({size:e}){return P.jsx(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:P.jsx(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17z`})})}var V={png:`image`,jpg:`image`,jpeg:`image`,gif:`image`,webp:`image`,avif:`image`,bmp:`image`,svg:`image`,tif:`image`,tiff:`image`,ico:`image`,cur:`image`,heic:`image`,mp4:`video`,mkv:`video`,webm:`video`,mov:`video`,avi:`video`,wmv:`video`,mp3:`audio`,flac:`audio`,wav:`audio`,ogg:`audio`,m4a:`audio`,aac:`audio`,opus:`audio`,zip:`archive`,"7z":`archive`,rar:`archive`,tar:`archive`,gz:`archive`,xz:`archive`,zst:`archive`,bz2:`archive`,iso:`archive`,txt:`text`,md:`text`,json:`text`,xml:`text`,yml:`text`,yaml:`text`,toml:`text`,ini:`text`,cfg:`text`,csv:`text`,log:`text`,html:`text`,css:`text`,js:`text`,ts:`text`,tsx:`text`,cs:`text`,py:`text`,rs:`text`,go:`text`,java:`text`,kt:`text`};function H({name:e,size:t}){let n=V[z(e)];return n===`image`?P.jsx(U,{size:t}):n===`video`?P.jsx(W,{size:t}):n===`audio`?P.jsx(G,{size:t}):n===`archive`?P.jsx(ea,{size:t}):n===`text`?P.jsx(K,{size:t}):P.jsx(ta,{size:t})}function li({name:e,size:t,src:n}){let[r,i]=h.useState(`loading`);return r===`failed`?P.jsx(ne,{children:P.jsx(H,{name:e,size:t})}):P.jsxs(P.Fragment,{children:[r===`loading`&&P.jsx(ne,{children:P.jsx(H,{name:e,size:t})}),P.jsx(al,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>i(`failed`),onLoad:()=>i(`painted`),src:n})]})}function ui({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`rect`,{height:`9`,rx:`2`,width:`14`,x:`5`,y:`11`}),P.jsx(`path`,{d:`M8 11V8a4 4 0 0 1 8 0v3`})]})}function di({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),P.jsx(`path`,{d:`M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17`})]})}function U({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`rect`,{height:`15`,rx:`2.5`,width:`18`,x:`3`,y:`4.5`}),P.jsx(`circle`,{cx:`8.5`,cy:`9.5`,r:`1.5`}),P.jsx(`path`,{d:`m4 17 4.5-4.5L12 16l3-3 5 4.5`})]})}function W({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`rect`,{height:`14`,rx:`2.5`,width:`18`,x:`3`,y:`5`}),P.jsx(`path`,{d:`m10 9.5 5 2.5-5 2.5z`})]})}function G({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`path`,{d:`M9 18V6l10-2v12`}),P.jsx(`circle`,{cx:`6.5`,cy:`18`,r:`2.5`}),P.jsx(`circle`,{cx:`16.5`,cy:`16`,r:`2.5`})]})}function ea({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`rect`,{height:`15`,rx:`2.5`,width:`16`,x:`4`,y:`4.5`}),P.jsx(`path`,{d:`M10 4.5v3M14 7.5v3M10 10.5v3M14 13.5v3`}),P.jsx(`path`,{d:`M9 19.5h6`})]})}function K({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`path`,{d:`M6 4.5h12v15H6z`}),P.jsx(`path`,{d:`M9 9h6M9 12.5h6M9 16h4`})]})}function ta({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`path`,{d:`M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6 3.5Z`}),P.jsx(`path`,{d:`M14 3.5V8h4`})]})}function na({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`path`,{d:`M20 11a8 8 0 1 0-2.3 6.7`}),P.jsx(`path`,{d:`M20 4v7h-7`})]})}function ra({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`path`,{d:`M12 16V4`}),P.jsx(`path`,{d:`m7 9 5-5 5 5`}),P.jsx(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function ia({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`path`,{d:`M12 4v12`}),P.jsx(`path`,{d:`m7 11 5 5 5-5`}),P.jsx(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function aa({size:e}){return P.jsxs(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[P.jsx(`path`,{d:`M12 19V5`}),P.jsx(`path`,{d:`m6 11 6-6 6 6`})]})}var oa=d.div`
    display: flex;
    align-items: center;
    justify-content: center;
    /* The gate fills the page's column instead of a screen of its own; a card taller than a phone
       scrolls inside this box, because the document itself no longer does. */
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 24px;
`,sa=d.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(400px, 100%);
    padding: 26px;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: rgba(var(--bg-rgb), 0.94);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
`,ca=d.h1`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
`,q=d.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
`,la=d.span`
    color: var(--text-secondary);
    font-size: 12px;
`,ua=d.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
`,da=d.label`
    color: var(--text-muted);
    font-size: 12px;
`,eo=d.input`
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
`,to=d.button`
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
`,no=d.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
`,ro=d.div`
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
`,io=d.header`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    gap: 18px;
    width: 100%;
    max-width: 1180px;
    margin: 0 auto 22px;
`,ao=d.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
`,oo=d.div`
    display: flex;
    align-items: center;
    gap: 8px;
`,so=d.div`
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
`,co=d.div`
    display: flex;
    align-items: center;
    gap: 14px;
`,lo=d.span`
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
`,uo=d.div`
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
`,es=d.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
`,ts=d.button`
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
`,ns=d.main`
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
`,rs=d.div`
    padding: 12px 14px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-md);
    background: rgba(239, 68, 68, 0.12);
    color: #fecaca;
    font-size: 12.5px;
    overflow-wrap: anywhere;
`,is=d.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
    flex-wrap: wrap;
`,as=d.div`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    flex-wrap: wrap;
`,os=d.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;

    @media (max-width: 720px) {
        min-width: 0;
        max-width: 100%;
    }
`,ss=d.span`
    color: var(--text-muted);
    font-size: 12px;
`,cs=d.button`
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
`,ls=d.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
`,us=d.button`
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
`,ds=d.button`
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
`,ec=d.span`
    color: var(--text-secondary);
    font-size: 11.5px;
    white-space: nowrap;
`,tc=d.div`
    display: flex;
    height: 34px;
`,nc=d(p)`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    white-space: nowrap;
`,rc=d.section`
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
`,ic=d.div`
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
`,ac=d.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    min-width: ${({$minWidth:e})=>e}px;

    @media (max-width: 720px) {
        min-width: 0;
    }
`,oc=d.div`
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
`,sc=d.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,cc=d.button`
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
`,lc=d.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 14px;
`,uc=d.div`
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
`,dc=d.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;

    /* The whole first line, so the metadata below it starts a line of its own. */
    @media (max-width: 720px) {
        flex: 1 0 100%;
    }
`,el=d.span`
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
`,tl=d.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-bottom: 1px solid var(--border-color);
`,nl=d(tl)`
    display: none;

    @media (max-width: 720px) {
        display: flex;
        flex-shrink: 0;
    }
`,J=d.span`
    color: var(--text-muted);
    font-size: 11px;
`,rl=d.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    flex-wrap: wrap;
`,Y=d.button`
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
`,il=d(tt)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,al=d.img`
    position: absolute;
    inset: 0;
`,ol=d.button`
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
`,sl=d.a`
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
`,cl=d.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ll=d.div`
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
`,ul=d.p`
    flex-shrink: 0;
    margin: 2px 2px 0;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.55;
`;at(),ue();var dl=document.getElementById(`share-root`);dl&&g.createRoot(dl).render(P.jsx(h.StrictMode,{children:P.jsx(function(){let[t,i]=h.useState(cn),l=un(t),d=h.useMemo(()=>dn(t),[t]),[f,te]=h.useState(null),p=ot(`system`),[ue,de]=h.useState(null),[nt,it]=h.useState(!1),[at,st]=h.useState([]),[m,lt]=h.useState(null),[g,en]=h.useState(null),[tn,_]=h.useState(!0),[nn,v]=h.useState(!1),[rn,y]=h.useState(null),[b,x]=h.useState(null),[S,C]=h.useState(``),[w,T]=h.useState(!1),[E,D]=h.useState(!1),[O,k]=h.useState(0),A=h.useRef(!1),[M,sn]=h.useState(()=>or(`yafm.share.hidden`)),[N,ar]=h.useState(()=>or(`yafm.share.system`)),[B,si]=h.useState(cr),[V,U]=h.useState(()=>new Set),W=h.useRef(null),[G,ea]=h.useState(()=>{try{let e=JSON.parse(localStorage.getItem(`yafm.share.sort`)??`null`);if(e&&tr.includes(e.column))return e}catch{}return{column:`name`,descending:!1}}),K=h.useRef(null);h.useEffect(()=>()=>(j(!1),void 0),[]),h.useEffect(()=>{document.documentElement.lang=t},[t]),h.useEffect(()=>{document.documentElement.dataset.theme=p},[p]),h.useEffect(()=>{f&&le(f.accent,f.secondary,p)},[f,p]);let ta=async()=>{let[e,t,n]=await Promise.allSettled([L(`/api/config`),L(`/api/appearance`),L(`/api/shares`)]);if(e.status===`fulfilled`){let t=e.value;te(t),document.title=`${t.device} · ${t.app}`,!function(){try{return localStorage.getItem(`yafm.share.language`)!==null}catch{return!1}}()&&t.language&&i(ln(t.language))}if(t.status===`fulfilled`){let e=t.value;de(e),e.kind===`file`&&it(await ur())}if(n.status===`fulfilled`){let e=n.value;st(e.shares),lt(t=>t??e.shares[0]?.id??null),e.shares.length===0&&_(!1)}else _(!1),y(ut(n.reason))},J=async()=>{try{let e=await L(`/api/access/state`);return x(e),e}catch{return null}};h.useEffect(()=>{(async()=>{(await J())?.state===`allowed`?(A.current=!0,await ta()):_(!1)})()},[]),h.useEffect(()=>{if(b){if(b.state===`pending`){let e=window.setInterval(()=>void J(),2e3);return()=>window.clearInterval(e)}if(b.state===`denied`){k(b.retryAfter??0);let e=window.setInterval(()=>k(e=>Math.max(0,e-1)),1e3);return()=>window.clearInterval(e)}b.state===`password`&&D(!1),b.state===`allowed`&&!A.current&&(A.current=!0,ta())}},[b?.state,b?.retryAfter]);let rl=async e=>{if(e.preventDefault(),b?.salt&&b.nonce&&!w&&S.length!==0){T(!0),D(!1),await new Promise(e=>requestAnimationFrame(()=>e(null)));try{let e=new URLSearchParams({nonce:b.nonce,proof:await an(S,b.salt,b.nonce,b.iterations??0)}),t=await(await fetch(`/api/access/password`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:e})).json();C(``),x(t),t.state!==`allowed`&&D(!0)}catch{D(!0)}finally{T(!1)}}},Y=async(e,t,n=M,r=N)=>{_(!0),y(null),U(new Set),W.current=null;try{let i=await L(`/api/browse/${encodeURIComponent(e)}?path=${encodeURIComponent(t)}&hidden=${+!!n}&system=${+!!r}`);en(i)}catch(e){y(ut(e)),en(null)}finally{_(!1)}};h.useEffect(()=>{m&&Y(m,``)},[m]);let al=e=>{lt(e),en(null)},dl=e=>{sn(e),sr(`yafm.share.hidden`,e),m&&Y(m,g?.path??``,e,N)},eu=e=>{ar(e),sr(`yafm.share.system`,e),m&&Y(m,g?.path??``,M,e)},X=e=>{let t=G.column===e?{column:e,descending:!G.descending}:{column:e,descending:!1};ea(t);try{localStorage.setItem(`yafm.share.sort`,JSON.stringify(t))}catch{}},tu=e=>{let t={...B,...e};si(t),function(e){try{localStorage.setItem(`yafm.share.view`,JSON.stringify(e))}catch{}}(t)},Z=h.useMemo(()=>{let e=[...g?.entries??[]],t=G.descending?-1:1;return e.sort((e,n)=>e.isDirectory===n.isDirectory?(G.column===`name`?nr.compare(e.name,n.name):G.column===`type`?rr.compare(z(e.name),z(n.name)):G.column===`size`?e.size-n.size:G.column===`modified`?e.modified-n.modified:e.created-n.created)*t:e.isDirectory?-1:1)},[g,G]),nu=h.useMemo(()=>Z.map(e=>e.path),[Z]),ru=(e,t)=>{let n=e.ctrlKey||e.metaKey;if(e.shiftKey&&W.current!==null){let e=nu.indexOf(W.current),r=nu.indexOf(t);if(e>=0&&r>=0){let t=n?new Set(V):new Set;for(let n=Math.min(e,r);n<=Math.max(e,r);n++)t.add(nu[n]);U(t);return}}if(n){let e=new Set(V);e.delete(t)||e.add(t),W.current=t,U(e)}else W.current=t,U(new Set([t]))},iu=e=>{let t=new Set(V);t.delete(e)||t.add(e),U(t)},Q=h.useMemo(()=>Z.filter(e=>V.has(e.path)),[Z,V]),$=Z.length>0&&Q.length===Z.length,au=()=>{W.current=null,U($?new Set:new Set(nu))},ou=async e=>{if(m&&e&&e.length!==0){v(!0),y(null);try{let t=new FormData;for(let n of e)t.append(`files`,n);let n=await fetch(`/api/upload/${encodeURIComponent(m)}?path=${encodeURIComponent(g?.path??``)}`,{method:`POST`,body:t});if(!n.ok)throw Error(await dr(n));await Y(m,g?.path??``)}catch(e){y(ut(e))}finally{v(!1),K.current&&(K.current.value=``)}}},su=()=>{if(!m||Q.length===0)return;let e=new URLSearchParams({path:g?.path??``});for(let t of Q)e.append(`name`,t.name);ti(`/api/download/${encodeURIComponent(m)}?${e.toString()}`)},cu=e=>{m&&(e.isDirectory?Y(m,e.path):ti(R(m,e.path)))},lu=g?.path??``,uu=lu.split(`/`).filter(Boolean),du=h.useMemo(()=>F.filter(e=>B.columns.includes(e.id)),[B.columns]),ed=`minmax(160px, 1fr) ${du.map(e=>`${e.width}px`).join(` `)}`.trim(),td=204+du.reduce((e,t)=>e+t.width+16,0),nd=Math.max(40,B.iconSize+20),rd=h.useMemo(()=>Z.filter(e=>!e.isDirectory&&ni(e.name)),[Z]),id=h.useMemo(()=>({columns:B.columns,gridSize:B.gridSize,iconSize:B.iconSize,mode:B.mode,sort:G.column,sortDescending:G.descending}),[B,G]),ad=h.useMemo(()=>lr(ue,p,nt),[ue,p,nt]);if(b?.state!==`allowed`)return P.jsxs(ro,{children:[P.jsx(er,{}),P.jsx(oa,{children:P.jsxs(sa,{children:[P.jsx(lo,{children:P.jsx(`img`,{alt:``,src:`/app-icon`})}),P.jsxs(ca,{children:[P.jsx(ui,{size:15}),l.accessTitle]}),!b&&P.jsxs(P.Fragment,{children:[P.jsx(q,{children:l.checkingAccess}),P.jsx(to,{onClick:()=>void J(),children:l.tryAgain})]}),b?.state===`pending`&&P.jsxs(P.Fragment,{children:[P.jsx(q,{children:l.waitingForApproval}),P.jsx(la,{children:b.device??``})]}),b?.state===`denied`&&P.jsxs(P.Fragment,{children:[P.jsx(q,{children:E?l.wrongPassword:l.accessDenied}),P.jsx(q,{children:l.retryIn.replace(`{seconds}`,String(O))}),P.jsx(to,{disabled:O>0,onClick:()=>void J(),children:l.tryAgain})]}),b?.state===`password`&&P.jsxs(ua,{onSubmit:e=>void rl(e),children:[P.jsx(q,{children:l.passwordNote}),P.jsx(da,{htmlFor:`share-password`,children:l.password}),P.jsx(eo,{autoFocus:!0,id:`share-password`,onChange:e=>C(e.target.value),type:`password`,value:S}),P.jsx(to,{disabled:w||S.length===0,type:`submit`,children:w?l.checkingAccess:l.unlock}),E&&P.jsx(no,{children:l.wrongPassword})]})]})})]});let od=tn&&!g?P.jsx(ll,{children:l.reading}):Z.length===0?P.jsx(ll,{children:tn?l.reading:l.empty}):null;return P.jsx(ce.Provider,{value:d,children:P.jsxs(ro,{children:[P.jsx(er,{}),ad&&P.jsx(et,{...ad}),P.jsxs(io,{children:[P.jsxs(ao,{children:[P.jsxs(co,{children:[P.jsx(lo,{children:P.jsx(`img`,{alt:``,src:`/app-icon`})}),P.jsxs(uo,{children:[P.jsx(`h1`,{children:f?.device??l.sharedFolders}),P.jsxs(`span`,{children:[f?.app??`Yet Another File Manager`,f?.version?` · v${f.version}`:``]})]})]}),P.jsx(oo,{children:P.jsx(so,{children:P.jsx(se,{icon:P.jsx(di,{size:14}),onChange:e=>{let t=e;i(t),function(e){try{localStorage.setItem(`yafm.share.language`,e)}catch{}}(t)},options:on.map(e=>({label:e.label,value:e.id})),tooltip:`${l.language}: ${on.find(e=>e.id===t)?.label??t}`,value:t})})})]}),P.jsx(es,{children:at.map(e=>P.jsxs(ts,{$active:e.id===m,onClick:()=>al(e.id),type:`button`,children:[P.jsx(ci,{size:13}),e.name]},e.id))})]}),P.jsxs(ns,{children:[rn&&P.jsx(rs,{children:rn}),at.length===0?P.jsx(ll,{children:l.noShares}):P.jsxs(P.Fragment,{children:[P.jsxs(is,{children:[P.jsxs(as,{children:[P.jsx(cs,{onClick:()=>m&&void Y(m,``),type:`button`,children:g?.name??l.sharedFolders}),uu.map((e,t)=>P.jsxs(os,{children:[P.jsx(ss,{children:`/`}),P.jsx(cs,{$last:t===uu.length-1,onClick:()=>m&&void Y(m,uu.slice(0,t+1).join(`/`)),type:`button`,children:e})]},`${e}-${t}`))]}),P.jsxs(ls,{children:[lu.length>0&&P.jsx(us,{onClick:()=>m&&void Y(m,uu.slice(0,-1).join(`/`)),title:l.up,type:`button`,children:P.jsx(aa,{size:15})}),P.jsx(us,{disabled:tn,onClick:()=>m&&void Y(m,lu),title:l.refresh,type:`button`,children:P.jsx(na,{size:15})}),P.jsx(tc,{children:P.jsx(rt,{columnList:F,columns:B.columns,defaults:{gridSize:I.gridSize,iconSize:I.iconSize},global:!1,onChange:e=>tu({...e.mode?{mode:e.mode===`grid`?`grid`:`list`}:{},...e.gridSize===void 0?{}:{gridSize:e.gridSize},...e.iconSize===void 0?{}:{iconSize:e.iconSize}}),onColumns:e=>tu({columns:e}),onShowImages:e=>tu({showImages:e}),resetWidths:!1,showImages:B.showImages,toggles:[{id:`hidden`,label:l.showHidden,checked:M,onChange:dl},{id:`system`,label:l.showSystem,checked:N,onChange:eu}],togglesTitle:ir,view:id})}),P.jsxs(ds,{disabled:nn||!g,onClick:()=>K.current?.click(),title:l.upload,type:`button`,children:[P.jsx(ra,{size:14}),nn?l.uploading:l.upload]}),P.jsx(`input`,{hidden:!0,multiple:!0,onChange:e=>void ou(e.currentTarget.files),ref:K,type:`file`}),Q.length>0&&P.jsxs(P.Fragment,{children:[P.jsx(ec,{children:l.selectedCount.replace(`{count}`,String(Q.length))}),P.jsxs(nc,{onClick:su,type:`button`,children:[P.jsx(ia,{size:14}),l.downloadSelected.replace(`{count}`,String(Q.length))]})]})]})]}),B.mode===`list`?P.jsxs(rc,{children:[P.jsx(nl,{children:P.jsx(ai,{checked:$,chosen:Q.length,onSelectAll:au,onSort:X,sort:G,strings:l})}),od??P.jsx(ic,{children:P.jsxs(ac,{$minWidth:td,children:[P.jsxs(oc,{$template:ed,children:[P.jsxs(sc,{children:[P.jsx(e,{$checked:$,$partial:Q.length>0&&!$,"aria-label":$?l.selectNone:l.selectAll,onClick:e=>{e.stopPropagation(),au()},title:$?l.selectNone:l.selectAll,type:`button`,children:$?P.jsx(ie,{size:10}):Q.length>0?P.jsx(re,{}):null}),P.jsxs(cc,{onClick:()=>X(`name`),type:`button`,children:[l.name,ii(G,`name`)]})]}),du.map(e=>P.jsxs(cc,{onClick:()=>X(e.id),type:`button`,children:[ri(e.id,l),ii(G,e.id)]},e.id))]}),P.jsx(lc,{children:Z.map(e=>P.jsxs(uc,{$height:nd,$selected:V.has(e.path),$template:ed,onClick:t=>ru(t,e.path),children:[P.jsxs(dc,{children:[P.jsx(tt,{$checked:V.has(e.path),"aria-label":V.has(e.path)?l.deselect:l.select,onClick:t=>{t.stopPropagation(),iu(e.path)},title:V.has(e.path)?l.deselect:l.select,type:`button`,children:V.has(e.path)&&P.jsx(ie,{size:10})}),e.isDirectory?P.jsxs(ol,{onClick:()=>m&&void Y(m,e.path),type:`button`,children:[P.jsx(ci,{size:B.iconSize}),P.jsx(cl,{children:e.name})]}):P.jsxs(sl,{download:e.name,href:R(m??``,e.path),onClick:e=>{(e.ctrlKey||e.metaKey||e.shiftKey)&&(e.preventDefault(),e.stopPropagation())},title:`${l.download} ${e.name}`,children:[P.jsx(H,{name:e.name,size:B.iconSize}),P.jsx(cl,{children:e.name})]})]}),du.map(n=>P.jsx(el,{children:oi(e,n.id,l,t)},n.id))]},e.path))})]})})]}):P.jsxs(rc,{children:[P.jsx(tl,{children:P.jsx(ai,{checked:$,chosen:Q.length,onSelectAll:au,onSort:X,sort:G,strings:l})}),od??P.jsx(r,{children:P.jsx(oe,{$size:B.gridSize,children:Z.map(e=>P.jsxs(s,{$dim:!1,$current:!1,$image:!e.isDirectory&&ni(e.name),$selected:V.has(e.path),onClick:t=>ru(t,e.path),onDoubleClick:()=>cu(e),title:e.name,children:[P.jsx(il,{$checked:V.has(e.path),"aria-label":V.has(e.path)?l.deselect:l.select,onClick:t=>{t.stopPropagation(),iu(e.path)},title:V.has(e.path)?l.deselect:l.select,type:`button`,children:V.has(e.path)&&P.jsx(ie,{size:10})}),P.jsx(dt,{children:e.isDirectory||!ni(e.name)?P.jsx(ne,{children:e.isDirectory?P.jsx(ci,{size:o(B.gridSize)}):P.jsx(H,{name:e.name,size:o(B.gridSize)})}):P.jsx(li,{name:e.name,size:o(B.gridSize),src:ei(m??``,e.path)})}),P.jsxs(c,{children:[P.jsx(ae,{children:e.name}),P.jsx(n,{children:e.isDirectory?l.folder:ct(e.size)})]})]},e.path))})})]}),B.mode===`list`&&B.showImages&&rd.length>0&&P.jsxs(u,{style:{height:190},children:[P.jsxs(a,{children:[l.preview,P.jsx(ee,{children:rd.length})]}),P.jsx(r,{children:P.jsx(oe,{$size:B.gridSize,children:rd.map(e=>P.jsxs(s,{$dim:!1,$current:!1,$image:!0,$selected:V.has(e.path),onClick:t=>{ru(t,e.path),t.ctrlKey||t.metaKey||t.shiftKey||ti(R(m??``,e.path))},title:e.name,children:[P.jsx(dt,{children:P.jsx(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:ei(m??``,e.path)})}),P.jsxs(c,{children:[P.jsx(ae,{children:e.name}),P.jsx(n,{children:ct(e.size)})]})]},e.path))})})]}),P.jsx(ul,{children:l.footnote})]})]})]})})},{})}));