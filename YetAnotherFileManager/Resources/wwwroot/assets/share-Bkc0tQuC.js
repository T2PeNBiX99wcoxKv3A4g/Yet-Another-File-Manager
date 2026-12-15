import{O as e,V as t,b as n,i as r,r as i,s as a,t as o,u as s,v as c}from"./scrollbars-TS7cogIQ.js";import{$t as l,D as u,gn as d,mn as f,on as ee,sn as te,un as ne,vn as re,xn as ie}from"./panel-C2XFgkgh.js";import{n as ae,r as oe}from"./viewColumns-BrFq8i6A.js";import{t as se}from"./ViewMenu-BR76VZmk.js";import{C as ce,S as le,_ as ue,b as de,f as fe,g as pe,h as me,l as he,m as ge,n as _e,p as ve,r as ye,u as be,v as xe,y as Se}from"./dragResize-_pll8EAd.js";import"./imageStrip-gdBKzZBt.js";import{i as Ce}from"./buttons-CjnqyUoR.js";import{a as p,i as we}from"./concepts-CWJ2Eqdw.js";var m=ie(re(),1),h=t(),g=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]),_=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19]),v=(e,t)=>e>>>t|e<<32-t;function Te(e,t,n,r){for(let e=0;e<16;e++)r[e]=t.getUint32(n+e*4);for(let e=16;e<64;e++){let t=v(r[e-15],7)^v(r[e-15],18)^r[e-15]>>>3,n=v(r[e-2],17)^v(r[e-2],19)^r[e-2]>>>10;r[e]=r[e-16]+t+r[e-7]+n>>>0}let[i,a,o,s,c,l,u,d]=e;for(let e=0;e<64;e++){let t=v(c,6)^v(c,11)^v(c,25),n=c&l^~c&u,f=d+t+n+g[e]+r[e]>>>0,ee=(v(i,2)^v(i,13)^v(i,22))+(i&a^i&o^a&o)>>>0;d=u,u=l,l=c,c=s+f>>>0,s=o,o=a,a=i,i=f+ee>>>0}e[0]=e[0]+i>>>0,e[1]=e[1]+a>>>0,e[2]=e[2]+o>>>0,e[3]=e[3]+s>>>0,e[4]=e[4]+c>>>0,e[5]=e[5]+l>>>0,e[6]=e[6]+u>>>0,e[7]=e[7]+d>>>0}function y(e){let t=e.length*8,n=e.length+9+63>>6<<6,r=new Uint8Array(n);r.set(e),r[e.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Math.floor(t/4294967296)),i.setUint32(n-4,t>>>0);let a=new Uint32Array(_),o=new Uint32Array(64);for(let e=0;e<n;e+=64)Te(a,i,e,o);let s=new Uint8Array(32),c=new DataView(s.buffer);for(let e=0;e<8;e++)c.setUint32(e*4,a[e]);return s}function Ee(e,t){let n=new Uint8Array(64);n.set(e.length>64?y(e):e);let r=new Uint8Array(64+t.length);for(let e=0;e<64;e++)r[e]=n[e]^54;r.set(t,64);let i=new Uint8Array(96);for(let e=0;e<64;e++)i[e]=n[e]^92;return i.set(y(r),64),y(i)}function b(e){let t=new Uint8Array(64);t.set(e.length>64?y(e):e);let n=new Uint8Array(64),r=new Uint8Array(64);for(let e=0;e<64;e++)n[e]=t[e]^54,r[e]=t[e]^92;return e=>{let t=new Uint8Array(64+e.length);t.set(n),t.set(e,64);let i=y(t),a=new Uint8Array(96);return a.set(r),a.set(i,64),y(a)}}function x(e,t,n){let r=b(new TextEncoder().encode(e)),i=new Uint8Array(t.length+4);i.set(t),i[t.length+3]=1;let a=r(i),o=new Uint8Array(a);for(let e=1;e<n;e++){a=r(a);for(let e=0;e<o.length;e++)o[e]^=a[e]}return o}function S(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function C(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function w(e,t,n,r){let i=S(t),a;if(r>0)a=x(e,i,r);else{let t=new TextEncoder().encode(e),n=new Uint8Array(i.length+t.length);n.set(i),n.set(t,i.length),a=y(n)}return C(Ee(a,S(n)))}var De=12e4,T=null,E=!1,D=1,O=new Map;function k(e){let{password:t,salt:n,nonce:r,iterations:i}=e.request;try{e.resolve(w(t,n,r,i))}catch(t){e.reject(t instanceof Error?t:Error(String(t)))}}function A(e){let t=e.data;if(!t||typeof t.id!=`number`)return;let n=O.get(t.id);n&&(O.delete(t.id),clearTimeout(n.timer),`proof`in t&&typeof t.proof==`string`?n.resolve(t.proof):k(n))}function j(e){let t=T;if(T=null,e&&(E=!0),t){t.onmessage=null,t.onerror=null,t.onmessageerror=null;try{t.terminate()}catch{}}let n=[...O.values()];O.clear();for(let e of n)clearTimeout(e.timer),k(e)}function Oe(){if(T)return T;if(E||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/share-crypto.worker-CRLId1wG.js`,``+import.meta.url),{type:`module`});return e.onmessage=A,e.onerror=()=>j(!0),e.onmessageerror=()=>j(!0),T=e,e}catch{return E=!0,null}}function ke(e,t,n,r){let i=Oe();if(!i)try{return Promise.resolve(w(e,t,n,r))}catch(e){return Promise.reject(e instanceof Error?e:Error(String(e)))}let a={id:D++,password:e,salt:t,nonce:n,iterations:r};return new Promise((e,t)=>{let n=setTimeout(()=>{O.delete(a.id)&&(j(!1),k({reject:t,request:a,resolve:e,timer:n}))},De);O.set(a.id,{reject:t,request:a,resolve:e,timer:n});try{i.postMessage(a)}catch{j(!0)}})}function Ae(){j(!1)}var je=[{id:`en`,label:`English`},{id:`ja`,label:`日本語`},{id:`zh-CN`,label:`简体中文`},{id:`zh-TW`,label:`繁體中文`}],M={sharedFolders:`Shared folders`,noShares:`No folders are shared over the web on this device.`,reading:`reading`,empty:`This folder is empty.`,upload:`Upload`,uploading:`Uploading…`,refresh:`Refresh`,up:`Up one folder`,name:`Name`,size:`Size`,modified:`Modified`,created:`Created`,footnote:`Click a file to download it. Uploaded files are written into the folder you are viewing.`,display:`Display`,showHidden:`Show hidden files`,showSystem:`Show system files`,language:`Language`,download:`Download`,error:`Something went wrong.`,checkingAccess:`Checking access…`,waitingForApproval:`Waiting for approval on the device that shares these folders.`,accessDenied:`This device is not allowed to open the share.`,retryIn:`Try again in {seconds} seconds.`,tryAgain:`Try again`,password:`Share password`,unlock:`Unlock`,wrongPassword:`That password did not match. Try again after the wait.`,accessTitle:`Web share access`,passwordNote:`Enter the share password to open these folders. This device is then remembered.`,view:`View`,close:`Close`,list:`List`,grid:`Grid`,listIconSize:`List icon size`,gridSize:`Grid size`,reset:`Reset`,columns:`Columns`,resetWidths:`Reset`,resetColumnWidths:`Reset column widths`,previewPanel:`Preview panel`,previewUnderTheList:`Show pictures under the list`,global:`Global`,alwaysAppliesToEveryFolder:`Always applies to every folder`,options:`Options`,preview:`Pictures`,folder:`Folder`,file:`File`,type:`Type`,select:`Select`,deselect:`Deselect`,selectAll:`Select all`,selectNone:`Clear selection`,selectedCount:`{count} selected`,downloadSelected:`Download selected ({count})`},Me={en:M,ja:{sharedFolders:`共有フォルダー`,noShares:`この端末では Web で共有しているフォルダーがありません。`,reading:`読み込み中…`,empty:`このフォルダーは空です。`,upload:`アップロード`,uploading:`アップロード中…`,refresh:`更新`,up:`上の階層へ`,name:`名前`,size:`サイズ`,modified:`更新日時`,created:`作成日時`,footnote:`ファイルをクリックするとダウンロードします。アップロードしたファイルは表示中のフォルダーに保存されます。`,display:`表示`,showHidden:`隠しファイルを表示`,showSystem:`システムファイルを表示`,language:`言語`,download:`ダウンロード`,error:`問題が発生しました。`,checkingAccess:`アクセスを確認しています…`,waitingForApproval:`共有元のデバイスで承認を待っています。`,accessDenied:`このデバイスは共有を開くことを許可されていません。`,retryIn:`{seconds} 秒後にもう一度お試しください。`,tryAgain:`再試行`,password:`共有パスワード`,unlock:`ロック解除`,wrongPassword:`パスワードが一致しません。待ってからもう一度お試しください。`,accessTitle:`Web 共有アクセス`,passwordNote:`これらのフォルダーを開くには共有パスワードを入力してください。このデバイスは記憶されます。`,view:`表示`,close:`閉じる`,list:`リスト`,grid:`グリッド`,listIconSize:`リストのアイコンサイズ`,gridSize:`グリッドのサイズ`,reset:`リセット`,columns:`列`,resetWidths:`リセット`,resetColumnWidths:`列幅をリセット`,previewPanel:`プレビューパネル`,previewUnderTheList:`リストの下に画像を表示`,global:`全体`,alwaysAppliesToEveryFolder:`すべてのフォルダーに適用されます`,options:`オプション`,preview:`画像`,folder:`フォルダー`,file:`ファイル`,type:`種類`,select:`選択`,deselect:`選択を解除`,selectAll:`すべて選択`,selectNone:`選択を解除`,selectedCount:`{count} 件を選択中`,downloadSelected:`選択項目をダウンロード ({count})`},"zh-CN":{sharedFolders:`共享文件夹`,noShares:`此设备没有通过网页共享任何文件夹。`,reading:`读取中…`,empty:`此文件夹是空的。`,upload:`上传`,uploading:`上传中…`,refresh:`刷新`,up:`上一级`,name:`名称`,size:`大小`,modified:`修改时间`,created:`创建时间`,footnote:`点击文件即可下载。上传的文件会写入当前浏览的文件夹。`,display:`显示`,showHidden:`显示隐藏文件`,showSystem:`显示系统文件`,language:`语言`,download:`下载`,error:`发生错误。`,checkingAccess:`正在检查访问权限…`,waitingForApproval:`正在等待分享端设备批准。`,accessDenied:`此设备没有打开分享的权限。`,retryIn:`请在 {seconds} 秒后重试。`,tryAgain:`重试`,password:`分享密码`,unlock:`解锁`,wrongPassword:`密码不正确，请等待后再试。`,accessTitle:`Web 分享访问`,passwordNote:`输入分享密码即可打开这些文件夹，稍后会记住此设备。`,view:`视图`,close:`关闭`,list:`列表`,grid:`网格`,listIconSize:`列表图标大小`,gridSize:`网格大小`,reset:`重置`,columns:`列`,resetWidths:`重置`,resetColumnWidths:`重置列宽`,previewPanel:`预览面板`,previewUnderTheList:`在列表下方显示图片`,global:`全局`,alwaysAppliesToEveryFolder:`始终应用于所有文件夹`,options:`选项`,preview:`图片`,folder:`文件夹`,file:`文件`,type:`类型`,select:`选择`,deselect:`取消选择`,selectAll:`全选`,selectNone:`取消选择`,selectedCount:`已选取 {count} 项`,downloadSelected:`下载所选 ({count})`},"zh-TW":{sharedFolders:`共享資料夾`,noShares:`此裝置沒有透過網頁分享任何資料夾。`,reading:`讀取中…`,empty:`此資料夾是空的。`,upload:`上傳`,uploading:`上傳中…`,refresh:`重新整理`,up:`上一層`,name:`名稱`,size:`大小`,modified:`修改時間`,created:`建立時間`,footnote:`點擊檔案即可下載。上傳的檔案會寫入目前瀏覽的資料夾。`,display:`顯示`,showHidden:`顯示隱藏檔案`,showSystem:`顯示系統檔案`,language:`語言`,download:`下載`,error:`發生錯誤。`,checkingAccess:`正在檢查存取權限…`,waitingForApproval:`正在等待分享端裝置核准。`,accessDenied:`此裝置沒有開啟分享的權限。`,retryIn:`請在 {seconds} 秒後重試。`,tryAgain:`重試`,password:`分享密碼`,unlock:`解鎖`,wrongPassword:`密碼不正確，請等待後再試。`,accessTitle:`Web 分享存取`,passwordNote:`輸入分享密碼即可開啟這些資料夾，之後會記住此裝置。`,view:`檢視`,close:`關閉`,list:`清單`,grid:`格狀`,listIconSize:`清單圖示大小`,gridSize:`格狀大小`,reset:`重設`,columns:`欄位`,resetWidths:`重設`,resetColumnWidths:`重設欄寬`,previewPanel:`預覽面板`,previewUnderTheList:`在清單下方顯示圖片`,global:`全域`,alwaysAppliesToEveryFolder:`一律套用到所有資料夾`,options:`選項`,preview:`圖片`,folder:`資料夾`,file:`檔案`,type:`類型`,select:`選取`,deselect:`取消選取`,selectAll:`全選`,selectNone:`取消選取`,selectedCount:`已選取 {count} 項`,downloadSelected:`下載選取 ({count})`}};function Ne(){try{let e=localStorage.getItem(`yafm.share.language`);if(e&&e in Me)return e}catch{}return Pe(navigator.language)}function Pe(e){let t=(e??``).toLowerCase();return t.startsWith(`ja`)?`ja`:t.startsWith(`zh`)?t.includes(`tw`)||t.includes(`hk`)||t.includes(`hant`)?`zh-TW`:`zh-CN`:`en`}function Fe(){try{return localStorage.getItem(`yafm.share.language`)!==null}catch{return!1}}function Ie(e){return Me[e]??M}function Le(e){try{localStorage.setItem(`yafm.share.language`,e)}catch{}}function Re(e){let t=Ie(e);return te({always_applies_to_every_folder:t.alwaysAppliesToEveryFolder,close:t.close,columns:t.columns,created:t.created,display:t.display,global:t.global,grid:t.grid,grid_size:t.gridSize,list:t.list,list_icon_size:t.listIconSize,modified:t.modified,options:t.options,preview_panel:t.previewPanel,preview_under_the_list:t.previewUnderTheList,reset:t.reset,reset_column_widths:t.resetColumnWidths,reset_widths:t.resetWidths,size:t.size,type:t.type,view:t.view})}var N=ne(),ze=f`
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
`,P=ae.filter(e=>e.id===`type`||e.id===`size`||e.id===`modified`||e.id===`created`),Be=[`name`,`type`,`size`,`modified`,`created`],Ve=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),He=new Intl.Collator(void 0,{sensitivity:`base`}),Ue=`display`,F=`/api/wallpaper`,I={columns:P.map(e=>e.id),gridSize:120,iconSize:16,mode:`list`,showImages:!1};function We(e){try{return localStorage.getItem(e)===`1`}catch{return!1}}function Ge(e,t){try{localStorage.setItem(e,t?`1`:`0`)}catch{}}function Ke(){try{let e=JSON.parse(localStorage.getItem(`yafm.share.view`)??`null`);if(!e)return{...I};let t=P.map(e=>e.id);return{columns:Array.isArray(e.columns)?t.filter(t=>e.columns.includes(t)):[...I.columns],gridSize:typeof e.gridSize==`number`?e.gridSize:I.gridSize,iconSize:typeof e.iconSize==`number`?e.iconSize:I.iconSize,mode:e.mode===`grid`?`grid`:`list`,showImages:e.showImages===!0}}catch{return{...I}}}function qe(e){try{localStorage.setItem(`yafm.share.view`,JSON.stringify(e))}catch{}}function Je(){let[e,t]=(0,m.useState)(Ne),i=Ie(e),o=(0,m.useMemo)(()=>Re(e),[e]),[s,d]=(0,m.useState)(null),f=l(`system`),[te,ne]=(0,m.useState)(null),[re,ie]=(0,m.useState)(!1),[ae,Ce]=(0,m.useState)([]),[p,we]=(0,m.useState)(null),[h,g]=(0,m.useState)(null),[_,v]=(0,m.useState)(!0),[Te,y]=(0,m.useState)(!1),[Ee,b]=(0,m.useState)(null),[x,S]=(0,m.useState)(null),[C,w]=(0,m.useState)(``),[De,T]=(0,m.useState)(!1),[E,D]=(0,m.useState)(!1),[O,k]=(0,m.useState)(0),A=(0,m.useRef)(!1),[j,Oe]=(0,m.useState)(()=>We(`yafm.share.hidden`)),[M,Me]=(0,m.useState)(()=>We(`yafm.share.system`)),[F,Je]=(0,m.useState)(Ke),[B,V]=(0,m.useState)(()=>new Set),H=(0,m.useRef)(null),[W,lt]=(0,m.useState)(()=>{try{let e=JSON.parse(localStorage.getItem(`yafm.share.sort`)??`null`);if(e&&Be.includes(e.column))return e}catch{}return{column:`name`,descending:!1}}),G=(0,m.useRef)(null);(0,m.useEffect)(()=>()=>Ae(),[]),(0,m.useEffect)(()=>{document.documentElement.lang=e},[e]),(0,m.useEffect)(()=>{document.documentElement.dataset.theme=f},[f]),(0,m.useEffect)(()=>{s&&a(s.accent,s.secondary,f)},[s,f]);let ut=async()=>{let[e,n,r]=await Promise.allSettled([L(`/api/config`),L(`/api/appearance`),L(`/api/shares`)]);if(e.status===`fulfilled`){let n=e.value;d(n),document.title=`${n.device} · ${n.app}`,!Fe()&&n.language&&t(Pe(n.language))}if(n.status===`fulfilled`){let e=n.value;ne(e),e.kind===`file`&&ie(await Xe())}if(r.status===`fulfilled`){let e=r.value;Ce(e.shares),we(t=>t??e.shares[0]?.id??null),e.shares.length===0&&v(!1)}else v(!1),b(c(r.reason))},K=async()=>{try{let e=await L(`/api/access/state`);return S(e),e}catch{return null}};(0,m.useEffect)(()=>{(async()=>{(await K())?.state===`allowed`?(A.current=!0,await ut()):v(!1)})()},[]),(0,m.useEffect)(()=>{if(x){if(x.state===`pending`){let e=window.setInterval(()=>void K(),2e3);return()=>window.clearInterval(e)}if(x.state===`denied`){k(x.retryAfter??0);let e=window.setInterval(()=>k(e=>Math.max(0,e-1)),1e3);return()=>window.clearInterval(e)}x.state===`password`&&D(!1),x.state===`allowed`&&!A.current&&(A.current=!0,ut())}},[x?.state,x?.retryAfter]);let dt=async e=>{if(e.preventDefault(),x?.salt&&x.nonce&&!De&&C.length!==0){T(!0),D(!1),await new Promise(e=>requestAnimationFrame(()=>e(null)));try{let e=new URLSearchParams({nonce:x.nonce,proof:await ke(C,x.salt,x.nonce,x.iterations??0)}),t=await(await fetch(`/api/access/password`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:e})).json();w(``),S(t),t.state!==`allowed`&&D(!0)}catch{D(!0)}finally{T(!1)}}},J=async(e,t,n=j,r=M)=>{v(!0),b(null),V(new Set),H.current=null;try{let i=await L(`/api/browse/${encodeURIComponent(e)}?path=${encodeURIComponent(t)}&hidden=${+!!n}&system=${+!!r}`);g(i)}catch(e){b(c(e)),g(null)}finally{v(!1)}};(0,m.useEffect)(()=>{p&&J(p,``)},[p]);let sn=e=>{we(e),g(null)},cn=e=>{Oe(e),Ge(`yafm.share.hidden`,e),p&&J(p,h?.path??``,e,M)},un=e=>{Me(e),Ge(`yafm.share.system`,e),p&&J(p,h?.path??``,j,e)},Y=e=>{let t=W.column===e?{column:e,descending:!W.descending}:{column:e,descending:!1};lt(t);try{localStorage.setItem(`yafm.share.sort`,JSON.stringify(t))}catch{}},gn=e=>{let t={...F,...e};Je(t),qe(t)},X=(0,m.useMemo)(()=>{let e=[...h?.entries??[]],t=W.descending?-1:1;return e.sort((e,n)=>e.isDirectory===n.isDirectory?(W.column===`name`?Ve.compare(e.name,n.name):W.column===`type`?He.compare(z(e.name),z(n.name)):W.column===`size`?e.size-n.size:W.column===`modified`?e.modified-n.modified:e.created-n.created)*t:e.isDirectory?-1:1)},[h,W]),_n=(0,m.useMemo)(()=>X.map(e=>e.path),[X]),vn=(e,t)=>{let n=e.ctrlKey||e.metaKey;if(e.shiftKey&&H.current!==null){let e=_n.indexOf(H.current),r=_n.indexOf(t);if(e>=0&&r>=0){let t=n?new Set(B):new Set;for(let n=Math.min(e,r);n<=Math.max(e,r);n++)t.add(_n[n]);V(t);return}}if(n){let e=new Set(B);e.delete(t)||e.add(t),H.current=t,V(e)}else H.current=t,V(new Set([t]))},yn=e=>{let t=new Set(B);t.delete(e)||t.add(e),V(t)},Z=(0,m.useMemo)(()=>X.filter(e=>B.has(e.path)),[X,B]),Q=X.length>0&&Z.length===X.length,bn=()=>{H.current=null,V(Q?new Set:new Set(_n))},xn=async e=>{if(p&&e&&e.length!==0){y(!0),b(null);try{let t=new FormData;for(let n of e)t.append(`files`,n);let n=await fetch(`/api/upload/${encodeURIComponent(p)}?path=${encodeURIComponent(h?.path??``)}`,{method:`POST`,body:t});if(!n.ok)throw Error(await Ze(n));await J(p,h?.path??``)}catch(e){b(c(e))}finally{y(!1),G.current&&(G.current.value=``)}}},Sn=()=>{if(!p||Z.length===0)return;let e=new URLSearchParams({path:h?.path??``});for(let t of Z)e.append(`name`,t.name);$e(`/api/download/${encodeURIComponent(p)}?${e.toString()}`)},Cn=e=>{p&&(e.isDirectory?J(p,e.path):$e(R(p,e.path)))},wn=h?.path??``,Tn=wn.split(`/`).filter(Boolean),$=(0,m.useMemo)(()=>P.filter(e=>F.columns.includes(e.id)),[F.columns]),En=`minmax(160px, 1fr) ${$.map(e=>`${e.width}px`).join(` `)}`.trim(),Dn=204+$.reduce((e,t)=>e+t.width+16,0),On=Math.max(40,F.iconSize+20),kn=(0,m.useMemo)(()=>X.filter(e=>!e.isDirectory&&et(e.name)),[X]),An=(0,m.useMemo)(()=>({columns:F.columns,gridSize:F.gridSize,iconSize:F.iconSize,mode:F.mode,sort:W.column,sortDescending:W.descending}),[F,W]),jn=(0,m.useMemo)(()=>Ye(te,f,re),[te,f,re]);if(x?.state!==`allowed`)return(0,N.jsxs)(Tt,{children:[(0,N.jsx)(ze,{}),(0,N.jsx)(gt,{children:(0,N.jsxs)(_t,{children:[(0,N.jsx)(jt,{children:(0,N.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,N.jsxs)(vt,{children:[(0,N.jsx)(st,{size:15}),i.accessTitle]}),!x&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{children:i.checkingAccess}),(0,N.jsx)(Ct,{onClick:()=>void K(),children:i.tryAgain})]}),x?.state===`pending`&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{children:i.waitingForApproval}),(0,N.jsx)(yt,{children:x.device??``})]}),x?.state===`denied`&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{children:E?i.wrongPassword:i.accessDenied}),(0,N.jsx)(q,{children:i.retryIn.replace(`{seconds}`,String(O))}),(0,N.jsx)(Ct,{disabled:O>0,onClick:()=>void K(),children:i.tryAgain})]}),x?.state===`password`&&(0,N.jsxs)(bt,{onSubmit:e=>void dt(e),children:[(0,N.jsx)(q,{children:i.passwordNote}),(0,N.jsx)(xt,{htmlFor:`share-password`,children:i.password}),(0,N.jsx)(St,{autoFocus:!0,id:`share-password`,onChange:e=>w(e.target.value),type:`password`,value:C}),(0,N.jsx)(Ct,{disabled:De||C.length===0,type:`submit`,children:De?i.checkingAccess:i.unlock}),E&&(0,N.jsx)(wt,{children:i.wrongPassword})]})]})})]});let Mn=_&&!h?(0,N.jsx)(mn,{children:i.reading}):X.length===0?(0,N.jsx)(mn,{children:_?i.reading:i.empty}):null;return(0,N.jsx)(ee.Provider,{value:o,children:(0,N.jsxs)(Tt,{children:[(0,N.jsx)(ze,{}),jn&&(0,N.jsx)(r,{...jn}),(0,N.jsxs)(Et,{children:[(0,N.jsxs)(Dt,{children:[(0,N.jsxs)(At,{children:[(0,N.jsx)(jt,{children:(0,N.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,N.jsxs)(Mt,{children:[(0,N.jsx)(`h1`,{children:s?.device??i.sharedFolders}),(0,N.jsxs)(`span`,{children:[s?.app??`Yet Another File Manager`,s?.version?` · v${s.version}`:``]})]})]}),(0,N.jsx)(Ot,{children:(0,N.jsx)(kt,{children:(0,N.jsx)(oe,{icon:(0,N.jsx)(ct,{size:14}),onChange:e=>{let n=e;t(n),Le(n)},options:je.map(e=>({label:e.label,value:e.id})),tooltip:`${i.language}: ${je.find(t=>t.id===e)?.label??e}`,value:e})})})]}),(0,N.jsx)(Nt,{children:ae.map(e=>(0,N.jsxs)(Pt,{$active:e.id===p,onClick:()=>sn(e.id),type:`button`,children:[(0,N.jsx)(at,{size:13}),e.name]},e.id))})]}),(0,N.jsxs)(Ft,{children:[Ee&&(0,N.jsx)(It,{children:Ee}),ae.length===0?(0,N.jsx)(mn,{children:i.noShares}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(Lt,{children:[(0,N.jsxs)(Rt,{children:[(0,N.jsx)(Vt,{onClick:()=>p&&void J(p,``),type:`button`,children:h?.name??i.sharedFolders}),Tn.map((e,t)=>(0,N.jsxs)(zt,{children:[(0,N.jsx)(Bt,{children:`/`}),(0,N.jsx)(Vt,{$last:t===Tn.length-1,onClick:()=>p&&void J(p,Tn.slice(0,t+1).join(`/`)),type:`button`,children:e})]},`${e}-${t}`))]}),(0,N.jsxs)(Ht,{children:[wn.length>0&&(0,N.jsx)(Ut,{onClick:()=>p&&void J(p,Tn.slice(0,-1).join(`/`)),title:i.up,type:`button`,children:(0,N.jsx)(ht,{size:15})}),(0,N.jsx)(Ut,{disabled:_,onClick:()=>p&&void J(p,wn),title:i.refresh,type:`button`,children:(0,N.jsx)(ft,{size:15})}),(0,N.jsx)(Kt,{children:(0,N.jsx)(se,{columnList:P,columns:F.columns,defaults:{gridSize:I.gridSize,iconSize:I.iconSize},global:!1,onChange:gn,onColumns:e=>gn({columns:e}),onShowImages:e=>gn({showImages:e}),resetWidths:!1,showImages:F.showImages,toggles:[{id:`hidden`,label:i.showHidden,checked:j,onChange:cn},{id:`system`,label:i.showSystem,checked:M,onChange:un}],togglesTitle:Ue,view:An})}),(0,N.jsxs)(Wt,{disabled:Te||!h,onClick:()=>G.current?.click(),title:i.upload,type:`button`,children:[(0,N.jsx)(pt,{size:14}),Te?i.uploading:i.upload]}),(0,N.jsx)(`input`,{hidden:!0,multiple:!0,onChange:e=>void xn(e.currentTarget.files),ref:G,type:`file`}),Z.length>0&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Gt,{children:i.selectedCount.replace(`{count}`,String(Z.length))}),(0,N.jsxs)(qt,{onClick:Sn,type:`button`,children:[(0,N.jsx)(mt,{size:14}),i.downloadSelected.replace(`{count}`,String(Z.length))]})]})]})]}),F.mode===`list`?(0,N.jsxs)(Jt,{children:[(0,N.jsx)(on,{children:(0,N.jsx)(rt,{checked:Q,chosen:Z.length,onSelectAll:bn,onSort:Y,sort:W,strings:i})}),Mn??(0,N.jsx)(Yt,{children:(0,N.jsxs)(Xt,{$minWidth:Dn,children:[(0,N.jsxs)(Zt,{$template:En,children:[(0,N.jsxs)(Qt,{children:[(0,N.jsx)(he,{$checked:Q,$partial:Z.length>0&&!Q,"aria-label":Q?i.selectNone:i.selectAll,onClick:e=>{e.stopPropagation(),bn()},title:Q?i.selectNone:i.selectAll,type:`button`,children:Q?(0,N.jsx)(u,{size:10}):Z.length>0?(0,N.jsx)(_e,{}):null}),(0,N.jsxs)($t,{onClick:()=>Y(`name`),type:`button`,children:[i.name,nt(W,`name`)]})]}),$.map(e=>(0,N.jsxs)($t,{onClick:()=>Y(e.id),type:`button`,children:[tt(e.id,i),nt(W,e.id)]},e.id))]}),(0,N.jsx)(en,{children:X.map(t=>(0,N.jsxs)(tn,{$height:On,$selected:B.has(t.path),$template:En,onClick:e=>vn(e,t.path),children:[(0,N.jsxs)(nn,{children:[(0,N.jsx)(be,{$checked:B.has(t.path),"aria-label":B.has(t.path)?i.deselect:i.select,onClick:e=>{e.stopPropagation(),yn(t.path)},title:B.has(t.path)?i.deselect:i.select,type:`button`,children:B.has(t.path)&&(0,N.jsx)(u,{size:10})}),t.isDirectory?(0,N.jsxs)(dn,{onClick:()=>p&&void J(p,t.path),type:`button`,children:[(0,N.jsx)(at,{size:F.iconSize}),(0,N.jsx)(pn,{children:t.name})]}):(0,N.jsxs)(fn,{download:t.name,href:R(p??``,t.path),onClick:e=>{(e.ctrlKey||e.metaKey||e.shiftKey)&&(e.preventDefault(),e.stopPropagation())},title:`${i.download} ${t.name}`,children:[(0,N.jsx)(U,{name:t.name,size:F.iconSize}),(0,N.jsx)(pn,{children:t.name})]})]}),$.map(n=>(0,N.jsx)(rn,{children:it(t,n.id,i,e)},n.id))]},t.path))})]})})]}):(0,N.jsxs)(Jt,{children:[(0,N.jsx)(an,{children:(0,N.jsx)(rt,{checked:Q,chosen:Z.length,onSelectAll:bn,onSort:Y,sort:W,strings:i})}),Mn??(0,N.jsx)(ye,{children:(0,N.jsx)(le,{$size:F.gridSize,children:X.map(e=>(0,N.jsxs)(me,{$dim:!1,$current:!1,$image:!e.isDirectory&&et(e.name),$selected:B.has(e.path),onClick:t=>vn(t,e.path),onDoubleClick:()=>Cn(e),title:e.name,children:[(0,N.jsx)(ln,{$checked:B.has(e.path),"aria-label":B.has(e.path)?i.deselect:i.select,onClick:t=>{t.stopPropagation(),yn(e.path)},title:B.has(e.path)?i.deselect:i.select,type:`button`,children:B.has(e.path)&&(0,N.jsx)(u,{size:10})}),(0,N.jsx)(xe,{children:e.isDirectory||!et(e.name)?(0,N.jsx)(ue,{children:e.isDirectory?(0,N.jsx)(at,{size:ce(F.gridSize)}):(0,N.jsx)(U,{name:e.name,size:ce(F.gridSize)})}):(0,N.jsx)(ot,{name:e.name,size:ce(F.gridSize),src:Qe(p??``,e.path)})}),(0,N.jsxs)(pe,{children:[(0,N.jsx)(de,{children:e.name}),(0,N.jsx)(Se,{children:e.isDirectory?i.folder:n(e.size)})]})]},e.path))})})]}),F.mode===`list`&&F.showImages&&kn.length>0&&(0,N.jsxs)(fe,{style:{height:190},children:[(0,N.jsxs)(ge,{children:[i.preview,(0,N.jsx)(ve,{children:kn.length})]}),(0,N.jsx)(ye,{children:(0,N.jsx)(le,{$size:F.gridSize,children:kn.map(e=>(0,N.jsxs)(me,{$dim:!1,$current:!1,$image:!0,$selected:B.has(e.path),onClick:t=>{vn(t,e.path),t.ctrlKey||t.metaKey||t.shiftKey||$e(R(p??``,e.path))},title:e.name,children:[(0,N.jsx)(xe,{children:(0,N.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Qe(p??``,e.path)})}),(0,N.jsxs)(pe,{children:[(0,N.jsx)(de,{children:e.name}),(0,N.jsx)(Se,{children:n(e.size)})]})]},e.path))})})]}),(0,N.jsx)(hn,{children:i.footnote})]})]})]})})}function Ye(t,n,r){if(!t)return null;let i=t.kind===`builtin`?t.source?we(t.source,n):null:t.kind===`url`?t.url??null:t.kind===`file`?F:null;return i?{blur:t.blur,brightness:t.brightness,saturation:t.saturation,url:i,video:t.kind===`builtin`?!!t.source&&p(t.source):t.kind===`file`?r:e(i.split(/[?#]/)[0])}:null}async function Xe(){try{return((await fetch(F,{method:`HEAD`})).headers.get(`Content-Type`)??``).startsWith(`video/`)}catch{return!1}}async function L(e){let t=await fetch(e);if(!t.ok)throw Error(await Ze(t));return await t.json()}async function Ze(e){try{return(await e.json()).error??e.statusText}catch{return e.statusText}}function R(e,t){return`/file/${encodeURIComponent(e)}/${t.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`)}`}function Qe(e,t){return`${R(e,t)}?inline=1`}function $e(e){let t=document.createElement(`a`);t.download=``,t.href=e,t.rel=`noopener`,document.body.append(t),t.click(),t.remove()}function z(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function et(e){return s.includes(`.${z(e)}`)}function tt(e,t){switch(e){case`type`:return t.type;case`size`:return t.size;case`modified`:return t.modified;case`created`:return t.created;default:return t.name}}function nt(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function rt({checked:e,chosen:t,onSelectAll:n,onSort:r,sort:i,strings:a}){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(he,{$checked:e,$partial:t>0&&!e,"aria-label":e?a.selectNone:a.selectAll,onClick:e=>{e.stopPropagation(),n()},title:e?a.selectNone:a.selectAll,type:`button`,children:e?(0,N.jsx)(u,{size:10}):t>0?(0,N.jsx)(_e,{}):null}),(0,N.jsx)(J,{children:a.selectedCount.replace(`{count}`,String(t))}),(0,N.jsx)(sn,{children:Be.map(e=>(0,N.jsxs)(cn,{$active:i.column===e,onClick:()=>r(e),type:`button`,children:[tt(e,a),nt(i,e)]},e))})]})}function it(e,t,r,i){return t===`size`?e.isDirectory&&e.size<=0?`—`:n(e.size):t===`modified`?V(e.modified,i):t===`created`?V(e.created,i):t===`type`?e.isDirectory?r.folder:z(e.name).toUpperCase()||r.file:``}var B=new Map;function V(e,t){if(!e)return`—`;let n=t===`zh-CN`?`zh-CN`:t===`zh-TW`?`zh-TW`:t,r=B.get(n);return r||(r=new Intl.DateTimeFormat(n,{dateStyle:`medium`,timeStyle:`short`}),B.set(n,r)),r.format(new Date(e))}function at({size:e}){return(0,N.jsx)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:(0,N.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17z`})})}var H={png:`image`,jpg:`image`,jpeg:`image`,gif:`image`,webp:`image`,avif:`image`,bmp:`image`,svg:`image`,tif:`image`,tiff:`image`,ico:`image`,heic:`image`,mp4:`video`,mkv:`video`,webm:`video`,mov:`video`,avi:`video`,wmv:`video`,mp3:`audio`,flac:`audio`,wav:`audio`,ogg:`audio`,m4a:`audio`,aac:`audio`,opus:`audio`,zip:`archive`,"7z":`archive`,rar:`archive`,tar:`archive`,gz:`archive`,xz:`archive`,zst:`archive`,bz2:`archive`,iso:`archive`,txt:`text`,md:`text`,json:`text`,xml:`text`,yml:`text`,yaml:`text`,toml:`text`,ini:`text`,cfg:`text`,csv:`text`,log:`text`,html:`text`,css:`text`,js:`text`,ts:`text`,tsx:`text`,cs:`text`,py:`text`,rs:`text`,go:`text`,java:`text`,kt:`text`};function U({name:e,size:t}){let n=H[z(e)];return n===`image`?(0,N.jsx)(W,{size:t}):n===`video`?(0,N.jsx)(lt,{size:t}):n===`audio`?(0,N.jsx)(G,{size:t}):n===`archive`?(0,N.jsx)(ut,{size:t}):n===`text`?(0,N.jsx)(K,{size:t}):(0,N.jsx)(dt,{size:t})}function ot({name:e,size:t,src:n}){let[r,i]=(0,m.useState)(`loading`);return r===`failed`?(0,N.jsx)(ue,{children:(0,N.jsx)(U,{name:e,size:t})}):(0,N.jsxs)(N.Fragment,{children:[r===`loading`&&(0,N.jsx)(ue,{children:(0,N.jsx)(U,{name:e,size:t})}),(0,N.jsx)(un,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>i(`failed`),onLoad:()=>i(`painted`),src:n})]})}function st({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`rect`,{height:`9`,rx:`2`,width:`14`,x:`5`,y:`11`}),(0,N.jsx)(`path`,{d:`M8 11V8a4 4 0 0 1 8 0v3`})]})}function ct({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),(0,N.jsx)(`path`,{d:`M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17`})]})}function W({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`18`,x:`3`,y:`4.5`}),(0,N.jsx)(`circle`,{cx:`8.5`,cy:`9.5`,r:`1.5`}),(0,N.jsx)(`path`,{d:`m4 17 4.5-4.5L12 16l3-3 5 4.5`})]})}function lt({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`rect`,{height:`14`,rx:`2.5`,width:`18`,x:`3`,y:`5`}),(0,N.jsx)(`path`,{d:`m10 9.5 5 2.5-5 2.5z`})]})}function G({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`path`,{d:`M9 18V6l10-2v12`}),(0,N.jsx)(`circle`,{cx:`6.5`,cy:`18`,r:`2.5`}),(0,N.jsx)(`circle`,{cx:`16.5`,cy:`16`,r:`2.5`})]})}function ut({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`16`,x:`4`,y:`4.5`}),(0,N.jsx)(`path`,{d:`M10 4.5v3M14 7.5v3M10 10.5v3M14 13.5v3`}),(0,N.jsx)(`path`,{d:`M9 19.5h6`})]})}function K({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`path`,{d:`M6 4.5h12v15H6z`}),(0,N.jsx)(`path`,{d:`M9 9h6M9 12.5h6M9 16h4`})]})}function dt({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`path`,{d:`M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6 3.5Z`}),(0,N.jsx)(`path`,{d:`M14 3.5V8h4`})]})}function ft({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 6.7`}),(0,N.jsx)(`path`,{d:`M20 4v7h-7`})]})}function pt({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`path`,{d:`M12 16V4`}),(0,N.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,N.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function mt({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`path`,{d:`M12 4v12`}),(0,N.jsx)(`path`,{d:`m7 11 5 5 5-5`}),(0,N.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function ht({size:e}){return(0,N.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,N.jsx)(`path`,{d:`M12 19V5`}),(0,N.jsx)(`path`,{d:`m6 11 6-6 6 6`})]})}var gt=d.div`
    display: flex;
    align-items: center;
    justify-content: center;
    /* The gate fills the page's column instead of a screen of its own; a card taller than a phone
       scrolls inside this box, because the document itself no longer does. */
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 24px;
`,_t=d.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(400px, 100%);
    padding: 26px;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: rgba(var(--bg-rgb), 0.94);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
`,vt=d.h1`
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
`,yt=d.span`
    color: var(--text-secondary);
    font-size: 12px;
`,bt=d.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
`,xt=d.label`
    color: var(--text-muted);
    font-size: 12px;
`,St=d.input`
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
`,Ct=d.button`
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
`,wt=d.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
`,Tt=d.div`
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
`,Et=d.header`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    gap: 18px;
    width: 100%;
    max-width: 1180px;
    margin: 0 auto 22px;
`,Dt=d.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
`,Ot=d.div`
    display: flex;
    align-items: center;
    gap: 8px;
`,kt=d.div`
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
`,At=d.div`
    display: flex;
    align-items: center;
    gap: 14px;
`,jt=d.span`
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: 13px;
    background: rgba(var(--accent-rgb), 0.10);
    color: var(--accent-primary);
    box-shadow: 0 0 28px rgba(var(--accent-rgb), 0.14);

    img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
`,Mt=d.div`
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
`,Nt=d.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
`,Pt=d.button`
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
`,Ft=d.main`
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
`,It=d.div`
    padding: 12px 14px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-md);
    background: rgba(239, 68, 68, 0.12);
    color: #fecaca;
    font-size: 12.5px;
    overflow-wrap: anywhere;
`,Lt=d.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
    flex-wrap: wrap;
`,Rt=d.div`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    flex-wrap: wrap;
`,zt=d.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;

    @media (max-width: 720px) {
        min-width: 0;
        max-width: 100%;
    }
`,Bt=d.span`
    color: var(--text-muted);
    font-size: 12px;
`,Vt=d.button`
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
`,Ht=d.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
`,Ut=d.button`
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
`,Wt=d.button`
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
`,Gt=d.span`
    color: var(--text-secondary);
    font-size: 11.5px;
    white-space: nowrap;
`,Kt=d.div`
    display: flex;
    height: 34px;
`,qt=d(Ce)`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    white-space: nowrap;
`,Jt=d.section`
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
`,Yt=d.div`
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
`,Xt=d.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    min-width: ${({$minWidth:e})=>e}px;

    @media (max-width: 720px) {
        min-width: 0;
    }
`,Zt=d.div`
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
`,Qt=d.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,$t=d.button`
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
`,en=d.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 14px;
`,tn=d.div`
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
`,nn=d.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;

    /* The whole first line, so the metadata below it starts a line of its own. */
    @media (max-width: 720px) {
        flex: 1 0 100%;
    }
`,rn=d.span`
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
`,an=d.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-bottom: 1px solid var(--border-color);
`,on=d(an)`
    display: none;

    @media (max-width: 720px) {
        display: flex;
        flex-shrink: 0;
    }
`,J=d.span`
    color: var(--text-muted);
    font-size: 11px;
`,sn=d.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    flex-wrap: wrap;
`,cn=d.button`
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
`,ln=d(be)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,un=d.img`
    position: absolute;
    inset: 0;
`,dn=d.button`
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
`,fn=d.a`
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
`,pn=d.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mn=d.div`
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
`,hn=d.p`
    flex-shrink: 0;
    margin: 2px 2px 0;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.55;
`;o(),i();var Y=document.getElementById(`share-root`);Y&&(0,h.createRoot)(Y).render((0,N.jsx)(m.StrictMode,{children:(0,N.jsx)(Je,{})}));