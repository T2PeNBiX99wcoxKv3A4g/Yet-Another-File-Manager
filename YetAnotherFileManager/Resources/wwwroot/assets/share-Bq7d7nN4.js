import{A as e,B as t,C as n,Dt as r,F as i,G as a,I as o,L as s,Lt as c,N as l,P as u,R as d,U as ee,V as te,W as ne,Xt as re,b as f,d as ie,gt as ae,i as oe,j as se,kt as ce,o as le,r as p,t as ue,tt as m,u as de,w as fe,yt as pe,z as me}from"./scrollbars-Xjvn2h10.js";import{D as he,Qt as ge,_n as _e,an as ve,bn as ye,gn as h,ln as be,mn as g,on as xe}from"./panel-BdA7hLwv.js";var _=ye(_e(),1),v=re(),Se=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ce=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),y=(e,t)=>e>>>t|e<<32-t;function we(e,t,n,r){for(let e=0;e<16;e++)r[e]=t.getUint32(n+e*4);for(let e=16;e<64;e++){let t=y(r[e-15],7)^y(r[e-15],18)^r[e-15]>>>3,n=y(r[e-2],17)^y(r[e-2],19)^r[e-2]>>>10;r[e]=r[e-16]+t+r[e-7]+n>>>0}let[i,a,o,s,c,l,u,d]=e;for(let e=0;e<64;e++){let t=y(c,6)^y(c,11)^y(c,25),n=c&l^~c&u,ee=d+t+n+Se[e]+r[e]>>>0,te=(y(i,2)^y(i,13)^y(i,22))+(i&a^i&o^a&o)>>>0;d=u,u=l,l=c,c=s+ee>>>0,s=o,o=a,a=i,i=ee+te>>>0}e[0]=e[0]+i>>>0,e[1]=e[1]+a>>>0,e[2]=e[2]+o>>>0,e[3]=e[3]+s>>>0,e[4]=e[4]+c>>>0,e[5]=e[5]+l>>>0,e[6]=e[6]+u>>>0,e[7]=e[7]+d>>>0}function b(e){let t=e.length*8,n=e.length+9+63>>6<<6,r=new Uint8Array(n);r.set(e),r[e.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Math.floor(t/4294967296)),i.setUint32(n-4,t>>>0);let a=new Uint32Array(Ce),o=new Uint32Array(64);for(let e=0;e<n;e+=64)we(a,i,e,o);let s=new Uint8Array(32),c=new DataView(s.buffer);for(let e=0;e<8;e++)c.setUint32(e*4,a[e]);return s}function Te(e,t){let n=new Uint8Array(64);n.set(e.length>64?b(e):e);let r=new Uint8Array(64+t.length);for(let e=0;e<64;e++)r[e]=n[e]^54;r.set(t,64);let i=new Uint8Array(96);for(let e=0;e<64;e++)i[e]=n[e]^92;return i.set(b(r),64),b(i)}function x(e){let t=new Uint8Array(64);t.set(e.length>64?b(e):e);let n=new Uint8Array(64),r=new Uint8Array(64);for(let e=0;e<64;e++)n[e]=t[e]^54,r[e]=t[e]^92;return e=>{let t=new Uint8Array(64+e.length);t.set(n),t.set(e,64);let i=b(t),a=new Uint8Array(96);return a.set(r),a.set(i,64),b(a)}}function S(e,t,n){let r=x(new TextEncoder().encode(e)),i=new Uint8Array(t.length+4);i.set(t),i[t.length+3]=1;let a=r(i),o=new Uint8Array(a);for(let e=1;e<n;e++){a=r(a);for(let e=0;e<o.length;e++)o[e]^=a[e]}return o}function C(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function w(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function T(e,t,n,r){let i=C(t),a;if(r>0)a=S(e,i,r);else{let t=new TextEncoder().encode(e),n=new Uint8Array(i.length+t.length);n.set(i),n.set(t,i.length),a=b(n)}return w(Te(a,C(n)))}var E=12e4,D=null,O=!1,k=1,A=new Map;function j(e){let{password:t,salt:n,nonce:r,iterations:i}=e.request;try{e.resolve(T(t,n,r,i))}catch(t){e.reject(t instanceof Error?t:Error(String(t)))}}function Ee(e){let t=e.data;if(!t||typeof t.id!=`number`)return;let n=A.get(t.id);n&&(A.delete(t.id),clearTimeout(n.timer),`proof`in t&&typeof t.proof==`string`?n.resolve(t.proof):j(n))}function M(e){let t=D;if(D=null,e&&(O=!0),t){t.onmessage=null,t.onerror=null,t.onmessageerror=null;try{t.terminate()}catch{}}let n=[...A.values()];A.clear();for(let e of n)clearTimeout(e.timer),j(e)}function De(){if(D)return D;if(O||typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/assets/share-crypto.worker-CX9QHe18.js`,``+import.meta.url),{type:`module`});return e.onmessage=Ee,e.onerror=()=>M(!0),e.onmessageerror=()=>M(!0),D=e,e}catch{return O=!0,null}}function Oe(e,t,n,r){let i=De();if(!i)try{return Promise.resolve(T(e,t,n,r))}catch(e){return Promise.reject(e instanceof Error?e:Error(String(e)))}let a={id:k++,password:e,salt:t,nonce:n,iterations:r};return new Promise((e,t)=>{let n=setTimeout(()=>{A.delete(a.id)&&(M(!1),j({reject:t,request:a,resolve:e,timer:n}))},E);A.set(a.id,{reject:t,request:a,resolve:e,timer:n});try{i.postMessage(a)}catch{M(!0)}})}function ke(){M(!1)}var Ae=[{id:`en`,label:`English`},{id:`ja`,label:`日本語`},{id:`zh-CN`,label:`简体中文`},{id:`zh-TW`,label:`繁體中文`}],N={sharedFolders:`Shared folders`,noShares:`No folders are shared over the web on this device.`,reading:`reading`,empty:`This folder is empty.`,upload:`Upload`,uploading:`Uploading…`,refresh:`Refresh`,up:`Up one folder`,name:`Name`,size:`Size`,modified:`Modified`,created:`Created`,footnote:`Click a file to download it. Uploaded files are written into the folder you are viewing.`,display:`Display`,showHidden:`Show hidden files`,showSystem:`Show system files`,language:`Language`,download:`Download`,error:`Something went wrong.`,checkingAccess:`Checking access…`,waitingForApproval:`Waiting for approval on the device that shares these folders.`,accessDenied:`This device is not allowed to open the share.`,retryIn:`Try again in {seconds} seconds.`,tryAgain:`Try again`,password:`Share password`,unlock:`Unlock`,wrongPassword:`That password did not match. Try again after the wait.`,accessTitle:`Web share access`,passwordNote:`Enter the share password to open these folders. This device is then remembered.`,view:`View`,close:`Close`,list:`List`,grid:`Grid`,listIconSize:`List icon size`,gridSize:`Grid size`,reset:`Reset`,columns:`Columns`,resetWidths:`Reset`,resetColumnWidths:`Reset column widths`,previewPanel:`Preview panel`,previewUnderTheList:`Show pictures under the list`,global:`Global`,alwaysAppliesToEveryFolder:`Always applies to every folder`,options:`Options`,preview:`Pictures`,folder:`Folder`,file:`File`,type:`Type`,select:`Select`,deselect:`Deselect`,selectAll:`Select all`,selectNone:`Clear selection`,selectedCount:`{count} selected`,downloadSelected:`Download selected ({count})`},je={en:N,ja:{sharedFolders:`共有フォルダー`,noShares:`この端末では Web で共有しているフォルダーがありません。`,reading:`読み込み中…`,empty:`このフォルダーは空です。`,upload:`アップロード`,uploading:`アップロード中…`,refresh:`更新`,up:`上の階層へ`,name:`名前`,size:`サイズ`,modified:`更新日時`,created:`作成日時`,footnote:`ファイルをクリックするとダウンロードします。アップロードしたファイルは表示中のフォルダーに保存されます。`,display:`表示`,showHidden:`隠しファイルを表示`,showSystem:`システムファイルを表示`,language:`言語`,download:`ダウンロード`,error:`問題が発生しました。`,checkingAccess:`アクセスを確認しています…`,waitingForApproval:`共有元のデバイスで承認を待っています。`,accessDenied:`このデバイスは共有を開くことを許可されていません。`,retryIn:`{seconds} 秒後にもう一度お試しください。`,tryAgain:`再試行`,password:`共有パスワード`,unlock:`ロック解除`,wrongPassword:`パスワードが一致しません。待ってからもう一度お試しください。`,accessTitle:`Web 共有アクセス`,passwordNote:`これらのフォルダーを開くには共有パスワードを入力してください。このデバイスは記憶されます。`,view:`表示`,close:`閉じる`,list:`リスト`,grid:`グリッド`,listIconSize:`リストのアイコンサイズ`,gridSize:`グリッドのサイズ`,reset:`リセット`,columns:`列`,resetWidths:`リセット`,resetColumnWidths:`列幅をリセット`,previewPanel:`プレビューパネル`,previewUnderTheList:`リストの下に画像を表示`,global:`全体`,alwaysAppliesToEveryFolder:`すべてのフォルダーに適用されます`,options:`オプション`,preview:`画像`,folder:`フォルダー`,file:`ファイル`,type:`種類`,select:`選択`,deselect:`選択を解除`,selectAll:`すべて選択`,selectNone:`選択を解除`,selectedCount:`{count} 件を選択中`,downloadSelected:`選択項目をダウンロード ({count})`},"zh-CN":{sharedFolders:`共享文件夹`,noShares:`此设备没有通过网页共享任何文件夹。`,reading:`读取中…`,empty:`此文件夹是空的。`,upload:`上传`,uploading:`上传中…`,refresh:`刷新`,up:`上一级`,name:`名称`,size:`大小`,modified:`修改时间`,created:`创建时间`,footnote:`点击文件即可下载。上传的文件会写入当前浏览的文件夹。`,display:`显示`,showHidden:`显示隐藏文件`,showSystem:`显示系统文件`,language:`语言`,download:`下载`,error:`发生错误。`,checkingAccess:`正在检查访问权限…`,waitingForApproval:`正在等待分享端设备批准。`,accessDenied:`此设备没有打开分享的权限。`,retryIn:`请在 {seconds} 秒后重试。`,tryAgain:`重试`,password:`分享密码`,unlock:`解锁`,wrongPassword:`密码不正确，请等待后再试。`,accessTitle:`Web 分享访问`,passwordNote:`输入分享密码即可打开这些文件夹，稍后会记住此设备。`,view:`视图`,close:`关闭`,list:`列表`,grid:`网格`,listIconSize:`列表图标大小`,gridSize:`网格大小`,reset:`重置`,columns:`列`,resetWidths:`重置`,resetColumnWidths:`重置列宽`,previewPanel:`预览面板`,previewUnderTheList:`在列表下方显示图片`,global:`全局`,alwaysAppliesToEveryFolder:`始终应用于所有文件夹`,options:`选项`,preview:`图片`,folder:`文件夹`,file:`文件`,type:`类型`,select:`选择`,deselect:`取消选择`,selectAll:`全选`,selectNone:`取消选择`,selectedCount:`已选取 {count} 项`,downloadSelected:`下载所选 ({count})`},"zh-TW":{sharedFolders:`共享資料夾`,noShares:`此裝置沒有透過網頁分享任何資料夾。`,reading:`讀取中…`,empty:`此資料夾是空的。`,upload:`上傳`,uploading:`上傳中…`,refresh:`重新整理`,up:`上一層`,name:`名稱`,size:`大小`,modified:`修改時間`,created:`建立時間`,footnote:`點擊檔案即可下載。上傳的檔案會寫入目前瀏覽的資料夾。`,display:`顯示`,showHidden:`顯示隱藏檔案`,showSystem:`顯示系統檔案`,language:`語言`,download:`下載`,error:`發生錯誤。`,checkingAccess:`正在檢查存取權限…`,waitingForApproval:`正在等待分享端裝置核准。`,accessDenied:`此裝置沒有開啟分享的權限。`,retryIn:`請在 {seconds} 秒後重試。`,tryAgain:`重試`,password:`分享密碼`,unlock:`解鎖`,wrongPassword:`密碼不正確，請等待後再試。`,accessTitle:`Web 分享存取`,passwordNote:`輸入分享密碼即可開啟這些資料夾，之後會記住此裝置。`,view:`檢視`,close:`關閉`,list:`清單`,grid:`格狀`,listIconSize:`清單圖示大小`,gridSize:`格狀大小`,reset:`重設`,columns:`欄位`,resetWidths:`重設`,resetColumnWidths:`重設欄寬`,previewPanel:`預覽面板`,previewUnderTheList:`在清單下方顯示圖片`,global:`全域`,alwaysAppliesToEveryFolder:`一律套用到所有資料夾`,options:`選項`,preview:`圖片`,folder:`資料夾`,file:`檔案`,type:`類型`,select:`選取`,deselect:`取消選取`,selectAll:`全選`,selectNone:`取消選取`,selectedCount:`已選取 {count} 項`,downloadSelected:`下載選取 ({count})`}};function Me(){try{let e=localStorage.getItem(`yafm.share.language`);if(e&&e in je)return e}catch{}return Ne(navigator.language)}function Ne(e){let t=(e??``).toLowerCase();return t.startsWith(`ja`)?`ja`:t.startsWith(`zh`)?t.includes(`tw`)||t.includes(`hk`)||t.includes(`hant`)?`zh-TW`:`zh-CN`:`en`}function Pe(){try{return localStorage.getItem(`yafm.share.language`)!==null}catch{return!1}}function Fe(e){return je[e]??N}function Ie(e){try{localStorage.setItem(`yafm.share.language`,e)}catch{}}function Le(e){let t=Fe(e);return xe({always_applies_to_every_folder:t.alwaysAppliesToEveryFolder,close:t.close,columns:t.columns,created:t.created,display:t.display,global:t.global,grid:t.grid,grid_size:t.gridSize,list:t.list,list_icon_size:t.listIconSize,modified:t.modified,options:t.options,preview_panel:t.previewPanel,preview_under_the_list:t.previewUnderTheList,reset:t.reset,reset_column_widths:t.resetColumnWidths,reset_widths:t.resetWidths,size:t.size,type:t.type,view:t.view})}var P=be(),Re=g`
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
`,F=f.filter(e=>e.id===`type`||e.id===`size`||e.id===`modified`||e.id===`created`),ze=[`name`,`type`,`size`,`modified`,`created`],Be=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),Ve=new Intl.Collator(void 0,{sensitivity:`base`}),He=`display`,I=`/api/wallpaper`,L={columns:F.map(e=>e.id),gridSize:120,iconSize:16,mode:`list`,showImages:!1};function Ue(e){try{return localStorage.getItem(e)===`1`}catch{return!1}}function We(e,t){try{localStorage.setItem(e,t?`1`:`0`)}catch{}}function Ge(){try{let e=JSON.parse(localStorage.getItem(`yafm.share.view`)??`null`);if(!e)return{...L};let t=F.map(e=>e.id);return{columns:Array.isArray(e.columns)?t.filter(t=>e.columns.includes(t)):[...L.columns],gridSize:typeof e.gridSize==`number`?e.gridSize:L.gridSize,iconSize:typeof e.iconSize==`number`?e.iconSize:L.iconSize,mode:e.mode===`grid`?`grid`:`list`,showImages:e.showImages===!0}}catch{return{...L}}}function Ke(e){try{localStorage.setItem(`yafm.share.view`,JSON.stringify(e))}catch{}}function qe(){let[c,re]=(0,_.useState)(Me),f=Fe(c),ie=(0,_.useMemo)(()=>Le(c),[c]),[p,ue]=(0,_.useState)(null),m=ge(`system`),[de,pe]=(0,_.useState)(null),[_e,ye]=(0,_.useState)(!1),[h,be]=(0,_.useState)([]),[g,xe]=(0,_.useState)(null),[v,Se]=(0,_.useState)(null),[Ce,y]=(0,_.useState)(!0),[we,b]=(0,_.useState)(!1),[Te,x]=(0,_.useState)(null),[S,C]=(0,_.useState)(null),[w,T]=(0,_.useState)(``),[E,D]=(0,_.useState)(!1),[O,k]=(0,_.useState)(!1),[A,j]=(0,_.useState)(0),Ee=(0,_.useRef)(!1),[M,De]=(0,_.useState)(()=>Ue(`yafm.share.hidden`)),[N,je]=(0,_.useState)(()=>Ue(`yafm.share.system`)),[I,qe]=(0,_.useState)(Ge),[V,H]=(0,_.useState)(()=>new Set),U=(0,_.useRef)(null),[W,lt]=(0,_.useState)(()=>{try{let e=JSON.parse(localStorage.getItem(`yafm.share.sort`)??`null`);if(e&&ze.includes(e.column))return e}catch{}return{column:`name`,descending:!1}}),G=(0,_.useRef)(null);(0,_.useEffect)(()=>()=>ke(),[]),(0,_.useEffect)(()=>{document.documentElement.lang=c},[c]),(0,_.useEffect)(()=>{document.documentElement.dataset.theme=m},[m]),(0,_.useEffect)(()=>{p&&ae(p.accent,p.secondary,m)},[p,m]);let ut=async()=>{let[e,t,n]=await Promise.allSettled([R(`/api/config`),R(`/api/appearance`),R(`/api/shares`)]);if(e.status===`fulfilled`){let t=e.value;ue(t),document.title=`${t.device} · ${t.app}`,!Pe()&&t.language&&re(Ne(t.language))}if(t.status===`fulfilled`){let e=t.value;pe(e),e.kind===`file`&&ye(await Ye())}if(n.status===`fulfilled`){let e=n.value;be(e.shares),xe(t=>t??e.shares[0]?.id??null),e.shares.length===0&&y(!1)}else y(!1),x(r(n.reason))},K=async()=>{try{let e=await R(`/api/access/state`);return C(e),e}catch{return null}};(0,_.useEffect)(()=>{(async()=>{(await K())?.state===`allowed`?(Ee.current=!0,await ut()):y(!1)})()},[]),(0,_.useEffect)(()=>{if(S){if(S.state===`pending`){let e=window.setInterval(()=>void K(),2e3);return()=>window.clearInterval(e)}if(S.state===`denied`){j(S.retryAfter??0);let e=window.setInterval(()=>j(e=>Math.max(0,e-1)),1e3);return()=>window.clearInterval(e)}S.state===`password`&&k(!1),S.state===`allowed`&&!Ee.current&&(Ee.current=!0,ut())}},[S?.state,S?.retryAfter]);let dt=async e=>{if(e.preventDefault(),S?.salt&&S.nonce&&!E&&w.length!==0){D(!0),k(!1),await new Promise(e=>requestAnimationFrame(()=>e(null)));try{let e=new URLSearchParams({nonce:S.nonce,proof:await Oe(w,S.salt,S.nonce,S.iterations??0)}),t=await(await fetch(`/api/access/password`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:e})).json();T(``),C(t),t.state!==`allowed`&&k(!0)}catch{k(!0)}finally{D(!1)}}},J=async(e,t,n=M,i=N)=>{y(!0),x(null),H(new Set),U.current=null;try{let r=await R(`/api/browse/${encodeURIComponent(e)}?path=${encodeURIComponent(t)}&hidden=${+!!n}&system=${+!!i}`);Se(r)}catch(e){x(r(e)),Se(null)}finally{y(!1)}};(0,_.useEffect)(()=>{g&&J(g,``)},[g]);let sn=e=>{xe(e),Se(null)},cn=e=>{De(e),We(`yafm.share.hidden`,e),g&&J(g,v?.path??``,e,N)},un=e=>{je(e),We(`yafm.share.system`,e),g&&J(g,v?.path??``,M,e)},Y=e=>{let t=W.column===e?{column:e,descending:!W.descending}:{column:e,descending:!1};lt(t);try{localStorage.setItem(`yafm.share.sort`,JSON.stringify(t))}catch{}},gn=e=>{let t={...I,...e};qe(t),Ke(t)},X=(0,_.useMemo)(()=>{let e=[...v?.entries??[]],t=W.descending?-1:1;return e.sort((e,n)=>e.isDirectory===n.isDirectory?(W.column===`name`?Be.compare(e.name,n.name):W.column===`type`?Ve.compare(B(e.name),B(n.name)):W.column===`size`?e.size-n.size:W.column===`modified`?e.modified-n.modified:e.created-n.created)*t:e.isDirectory?-1:1)},[v,W]),_n=(0,_.useMemo)(()=>X.map(e=>e.path),[X]),vn=(e,t)=>{let n=e.ctrlKey||e.metaKey;if(e.shiftKey&&U.current!==null){let e=_n.indexOf(U.current),r=_n.indexOf(t);if(e>=0&&r>=0){let t=n?new Set(V):new Set;for(let n=Math.min(e,r);n<=Math.max(e,r);n++)t.add(_n[n]);H(t);return}}if(n){let e=new Set(V);e.delete(t)||e.add(t),U.current=t,H(e)}else U.current=t,H(new Set([t]))},yn=e=>{let t=new Set(V);t.delete(e)||t.add(e),H(t)},Z=(0,_.useMemo)(()=>X.filter(e=>V.has(e.path)),[X,V]),Q=X.length>0&&Z.length===X.length,bn=()=>{U.current=null,H(Q?new Set:new Set(_n))},xn=async e=>{if(g&&e&&e.length!==0){b(!0),x(null);try{let t=new FormData;for(let n of e)t.append(`files`,n);let n=await fetch(`/api/upload/${encodeURIComponent(g)}?path=${encodeURIComponent(v?.path??``)}`,{method:`POST`,body:t});if(!n.ok)throw Error(await Xe(n));await J(g,v?.path??``)}catch(e){x(r(e))}finally{b(!1),G.current&&(G.current.value=``)}}},Sn=()=>{if(!g||Z.length===0)return;let e=new URLSearchParams({path:v?.path??``});for(let t of Z)e.append(`name`,t.name);Qe(`/api/download/${encodeURIComponent(g)}?${e.toString()}`)},Cn=e=>{g&&(e.isDirectory?J(g,e.path):Qe(z(g,e.path)))},wn=v?.path??``,Tn=wn.split(`/`).filter(Boolean),$=(0,_.useMemo)(()=>F.filter(e=>I.columns.includes(e.id)),[I.columns]),En=`minmax(160px, 1fr) ${$.map(e=>`${e.width}px`).join(` `)}`.trim(),Dn=204+$.reduce((e,t)=>e+t.width+16,0),On=Math.max(40,I.iconSize+20),kn=(0,_.useMemo)(()=>X.filter(e=>!e.isDirectory&&$e(e.name)),[X]),An=(0,_.useMemo)(()=>({columns:I.columns,gridSize:I.gridSize,iconSize:I.iconSize,mode:I.mode,sort:W.column,sortDescending:W.descending}),[I,W]),jn=(0,_.useMemo)(()=>Je(de,m,_e),[de,m,_e]);if(S?.state!==`allowed`)return(0,P.jsxs)(Tt,{children:[(0,P.jsx)(Re,{}),(0,P.jsx)(gt,{children:(0,P.jsxs)(_t,{children:[(0,P.jsx)(jt,{children:(0,P.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,P.jsxs)(vt,{children:[(0,P.jsx)(st,{size:15}),f.accessTitle]}),!S&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(q,{children:f.checkingAccess}),(0,P.jsx)(Ct,{onClick:()=>void K(),children:f.tryAgain})]}),S?.state===`pending`&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(q,{children:f.waitingForApproval}),(0,P.jsx)(yt,{children:S.device??``})]}),S?.state===`denied`&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(q,{children:O?f.wrongPassword:f.accessDenied}),(0,P.jsx)(q,{children:f.retryIn.replace(`{seconds}`,String(A))}),(0,P.jsx)(Ct,{disabled:A>0,onClick:()=>void K(),children:f.tryAgain})]}),S?.state===`password`&&(0,P.jsxs)(bt,{onSubmit:e=>void dt(e),children:[(0,P.jsx)(q,{children:f.passwordNote}),(0,P.jsx)(xt,{htmlFor:`share-password`,children:f.password}),(0,P.jsx)(St,{autoFocus:!0,id:`share-password`,onChange:e=>T(e.target.value),type:`password`,value:w}),(0,P.jsx)(Ct,{disabled:E||w.length===0,type:`submit`,children:E?f.checkingAccess:f.unlock}),O&&(0,P.jsx)(wt,{children:f.wrongPassword})]})]})})]});let Mn=Ce&&!v?(0,P.jsx)(mn,{children:f.reading}):X.length===0?(0,P.jsx)(mn,{children:Ce?f.reading:f.empty}):null;return(0,P.jsx)(ve.Provider,{value:ie,children:(0,P.jsxs)(Tt,{children:[(0,P.jsx)(Re,{}),jn&&(0,P.jsx)(le,{...jn}),(0,P.jsxs)(Et,{children:[(0,P.jsxs)(Dt,{children:[(0,P.jsxs)(At,{children:[(0,P.jsx)(jt,{children:(0,P.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,P.jsxs)(Mt,{children:[(0,P.jsx)(`h1`,{children:p?.device??f.sharedFolders}),(0,P.jsxs)(`span`,{children:[p?.app??`Yet Another File Manager`,p?.version?` · v${p.version}`:``]})]})]}),(0,P.jsx)(Ot,{children:(0,P.jsx)(kt,{children:(0,P.jsx)(a,{icon:(0,P.jsx)(ct,{size:14}),onChange:e=>{let t=e;re(t),Ie(t)},options:Ae.map(e=>({label:e.label,value:e.id})),tooltip:`${f.language}: ${Ae.find(e=>e.id===c)?.label??c}`,value:c})})})]}),(0,P.jsx)(Nt,{children:h.map(e=>(0,P.jsxs)(Pt,{$active:e.id===g,onClick:()=>sn(e.id),type:`button`,children:[(0,P.jsx)(it,{size:13}),e.name]},e.id))})]}),(0,P.jsxs)(Ft,{children:[Te&&(0,P.jsx)(It,{children:Te}),h.length===0?(0,P.jsx)(mn,{children:f.noShares}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(Lt,{children:[(0,P.jsxs)(Rt,{children:[(0,P.jsx)(Vt,{onClick:()=>g&&void J(g,``),type:`button`,children:v?.name??f.sharedFolders}),Tn.map((e,t)=>(0,P.jsxs)(zt,{children:[(0,P.jsx)(Bt,{children:`/`}),(0,P.jsx)(Vt,{$last:t===Tn.length-1,onClick:()=>g&&void J(g,Tn.slice(0,t+1).join(`/`)),type:`button`,children:e})]},`${e}-${t}`))]}),(0,P.jsxs)(Ht,{children:[wn.length>0&&(0,P.jsx)(Ut,{onClick:()=>g&&void J(g,Tn.slice(0,-1).join(`/`)),title:f.up,type:`button`,children:(0,P.jsx)(ht,{size:15})}),(0,P.jsx)(Ut,{disabled:Ce,onClick:()=>g&&void J(g,wn),title:f.refresh,type:`button`,children:(0,P.jsx)(ft,{size:15})}),(0,P.jsx)(Kt,{children:(0,P.jsx)(oe,{columnList:F,columns:I.columns,defaults:{gridSize:L.gridSize,iconSize:L.iconSize},global:!1,onChange:gn,onColumns:e=>gn({columns:e}),onShowImages:e=>gn({showImages:e}),resetWidths:!1,showImages:I.showImages,toggles:[{id:`hidden`,label:f.showHidden,checked:M,onChange:cn},{id:`system`,label:f.showSystem,checked:N,onChange:un}],togglesTitle:He,view:An})}),(0,P.jsxs)(Wt,{disabled:we||!v,onClick:()=>G.current?.click(),title:f.upload,type:`button`,children:[(0,P.jsx)(pt,{size:14}),we?f.uploading:f.upload]}),(0,P.jsx)(`input`,{hidden:!0,multiple:!0,onChange:e=>void xn(e.currentTarget.files),ref:G,type:`file`}),Z.length>0&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Gt,{children:f.selectedCount.replace(`{count}`,String(Z.length))}),(0,P.jsxs)(qt,{onClick:Sn,type:`button`,children:[(0,P.jsx)(mt,{size:14}),f.downloadSelected.replace(`{count}`,String(Z.length))]})]})]})]}),I.mode===`list`?(0,P.jsxs)(Jt,{children:[(0,P.jsx)(on,{children:(0,P.jsx)(nt,{checked:Q,chosen:Z.length,onSelectAll:bn,onSort:Y,sort:W,strings:f})}),Mn??(0,P.jsx)(Yt,{children:(0,P.jsxs)(Xt,{$minWidth:Dn,children:[(0,P.jsxs)(Zt,{$template:En,children:[(0,P.jsxs)(Qt,{children:[(0,P.jsx)(e,{$checked:Q,$partial:Z.length>0&&!Q,"aria-label":Q?f.selectNone:f.selectAll,onClick:e=>{e.stopPropagation(),bn()},title:Q?f.selectNone:f.selectAll,type:`button`,children:Q?(0,P.jsx)(he,{size:10}):Z.length>0?(0,P.jsx)(n,{}):null}),(0,P.jsxs)($t,{onClick:()=>Y(`name`),type:`button`,children:[f.name,tt(W,`name`)]})]}),$.map(e=>(0,P.jsxs)($t,{onClick:()=>Y(e.id),type:`button`,children:[et(e.id,f),tt(W,e.id)]},e.id))]}),(0,P.jsx)(en,{children:X.map(e=>(0,P.jsxs)(tn,{$height:On,$selected:V.has(e.path),$template:En,onClick:t=>vn(t,e.path),children:[(0,P.jsxs)(nn,{children:[(0,P.jsx)(se,{$checked:V.has(e.path),"aria-label":V.has(e.path)?f.deselect:f.select,onClick:t=>{t.stopPropagation(),yn(e.path)},title:V.has(e.path)?f.deselect:f.select,type:`button`,children:V.has(e.path)&&(0,P.jsx)(he,{size:10})}),e.isDirectory?(0,P.jsxs)(dn,{onClick:()=>g&&void J(g,e.path),type:`button`,children:[(0,P.jsx)(it,{size:I.iconSize}),(0,P.jsx)(pn,{children:e.name})]}):(0,P.jsxs)(fn,{download:e.name,href:z(g??``,e.path),onClick:e=>{(e.ctrlKey||e.metaKey||e.shiftKey)&&(e.preventDefault(),e.stopPropagation())},title:`${f.download} ${e.name}`,children:[(0,P.jsx)(at,{name:e.name,size:I.iconSize}),(0,P.jsx)(pn,{children:e.name})]})]}),$.map(t=>(0,P.jsx)(rn,{children:rt(e,t.id,f,c)},t.id))]},e.path))})]})})]}):(0,P.jsxs)(Jt,{children:[(0,P.jsx)(an,{children:(0,P.jsx)(nt,{checked:Q,chosen:Z.length,onSelectAll:bn,onSort:Y,sort:W,strings:f})}),Mn??(0,P.jsx)(fe,{children:(0,P.jsx)(ee,{$size:I.gridSize,children:X.map(e=>(0,P.jsxs)(o,{$dim:!1,$current:!1,$image:!e.isDirectory&&$e(e.name),$selected:V.has(e.path),onClick:t=>vn(t,e.path),onDoubleClick:()=>Cn(e),title:e.name,children:[(0,P.jsx)(ln,{$checked:V.has(e.path),"aria-label":V.has(e.path)?f.deselect:f.select,onClick:t=>{t.stopPropagation(),yn(e.path)},title:V.has(e.path)?f.deselect:f.select,type:`button`,children:V.has(e.path)&&(0,P.jsx)(he,{size:10})}),(0,P.jsx)(me,{children:e.isDirectory||!$e(e.name)?(0,P.jsx)(d,{children:e.isDirectory?(0,P.jsx)(it,{size:ne(I.gridSize)}):(0,P.jsx)(at,{name:e.name,size:ne(I.gridSize)})}):(0,P.jsx)(ot,{name:e.name,size:ne(I.gridSize),src:Ze(g??``,e.path)})}),(0,P.jsxs)(s,{children:[(0,P.jsx)(te,{children:e.name}),(0,P.jsx)(t,{children:e.isDirectory?f.folder:ce(e.size)})]})]},e.path))})})]}),I.mode===`list`&&I.showImages&&kn.length>0&&(0,P.jsxs)(l,{style:{height:190},children:[(0,P.jsxs)(i,{children:[f.preview,(0,P.jsx)(u,{children:kn.length})]}),(0,P.jsx)(fe,{children:(0,P.jsx)(ee,{$size:I.gridSize,children:kn.map(e=>(0,P.jsxs)(o,{$dim:!1,$current:!1,$image:!0,$selected:V.has(e.path),onClick:t=>{vn(t,e.path),t.ctrlKey||t.metaKey||t.shiftKey||Qe(z(g??``,e.path))},title:e.name,children:[(0,P.jsx)(me,{children:(0,P.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:Ze(g??``,e.path)})}),(0,P.jsxs)(s,{children:[(0,P.jsx)(te,{children:e.name}),(0,P.jsx)(t,{children:ce(e.size)})]})]},e.path))})})]}),(0,P.jsx)(hn,{children:f.footnote})]})]})]})})}function Je(e,t,n){if(!e)return null;let r=e.kind===`builtin`?e.source?de(e.source,t):null:e.kind===`url`?e.url??null:e.kind===`file`?I:null;return r?{blur:e.blur,brightness:e.brightness,saturation:e.saturation,url:r,video:e.kind===`builtin`?!!e.source&&ie(e.source):e.kind===`file`?n:c(r.split(/[?#]/)[0])}:null}async function Ye(){try{return((await fetch(I,{method:`HEAD`})).headers.get(`Content-Type`)??``).startsWith(`video/`)}catch{return!1}}async function R(e){let t=await fetch(e);if(!t.ok)throw Error(await Xe(t));return await t.json()}async function Xe(e){try{return(await e.json()).error??e.statusText}catch{return e.statusText}}function z(e,t){return`/file/${encodeURIComponent(e)}/${t.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`)}`}function Ze(e,t){return`${z(e,t)}?inline=1`}function Qe(e){let t=document.createElement(`a`);t.download=``,t.href=e,t.rel=`noopener`,document.body.append(t),t.click(),t.remove()}function B(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function $e(e){return pe.includes(`.${B(e)}`)}function et(e,t){switch(e){case`type`:return t.type;case`size`:return t.size;case`modified`:return t.modified;case`created`:return t.created;default:return t.name}}function tt(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function nt({checked:t,chosen:r,onSelectAll:i,onSort:a,sort:o,strings:s}){return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(e,{$checked:t,$partial:r>0&&!t,"aria-label":t?s.selectNone:s.selectAll,onClick:e=>{e.stopPropagation(),i()},title:t?s.selectNone:s.selectAll,type:`button`,children:t?(0,P.jsx)(he,{size:10}):r>0?(0,P.jsx)(n,{}):null}),(0,P.jsx)(J,{children:s.selectedCount.replace(`{count}`,String(r))}),(0,P.jsx)(sn,{children:ze.map(e=>(0,P.jsxs)(cn,{$active:o.column===e,onClick:()=>a(e),type:`button`,children:[et(e,s),tt(o,e)]},e))})]})}function rt(e,t,n,r){return t===`size`?e.isDirectory&&e.size<=0?`—`:ce(e.size):t===`modified`?H(e.modified,r):t===`created`?H(e.created,r):t===`type`?e.isDirectory?n.folder:B(e.name).toUpperCase()||n.file:``}var V=new Map;function H(e,t){if(!e)return`—`;let n=t===`zh-CN`?`zh-CN`:t===`zh-TW`?`zh-TW`:t,r=V.get(n);return r||(r=new Intl.DateTimeFormat(n,{dateStyle:`medium`,timeStyle:`short`}),V.set(n,r)),r.format(new Date(e))}function it({size:e}){return(0,P.jsx)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:(0,P.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17z`})})}var U={png:`image`,jpg:`image`,jpeg:`image`,gif:`image`,webp:`image`,avif:`image`,bmp:`image`,svg:`image`,tif:`image`,tiff:`image`,ico:`image`,heic:`image`,mp4:`video`,mkv:`video`,webm:`video`,mov:`video`,avi:`video`,wmv:`video`,mp3:`audio`,flac:`audio`,wav:`audio`,ogg:`audio`,m4a:`audio`,aac:`audio`,opus:`audio`,zip:`archive`,"7z":`archive`,rar:`archive`,tar:`archive`,gz:`archive`,xz:`archive`,zst:`archive`,bz2:`archive`,iso:`archive`,txt:`text`,md:`text`,json:`text`,xml:`text`,yml:`text`,yaml:`text`,toml:`text`,ini:`text`,cfg:`text`,csv:`text`,log:`text`,html:`text`,css:`text`,js:`text`,ts:`text`,tsx:`text`,cs:`text`,py:`text`,rs:`text`,go:`text`,java:`text`,kt:`text`};function at({name:e,size:t}){let n=U[B(e)];return n===`image`?(0,P.jsx)(W,{size:t}):n===`video`?(0,P.jsx)(lt,{size:t}):n===`audio`?(0,P.jsx)(G,{size:t}):n===`archive`?(0,P.jsx)(ut,{size:t}):n===`text`?(0,P.jsx)(K,{size:t}):(0,P.jsx)(dt,{size:t})}function ot({name:e,size:t,src:n}){let[r,i]=(0,_.useState)(`loading`);return r===`failed`?(0,P.jsx)(d,{children:(0,P.jsx)(at,{name:e,size:t})}):(0,P.jsxs)(P.Fragment,{children:[r===`loading`&&(0,P.jsx)(d,{children:(0,P.jsx)(at,{name:e,size:t})}),(0,P.jsx)(un,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>i(`failed`),onLoad:()=>i(`painted`),src:n})]})}function st({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`rect`,{height:`9`,rx:`2`,width:`14`,x:`5`,y:`11`}),(0,P.jsx)(`path`,{d:`M8 11V8a4 4 0 0 1 8 0v3`})]})}function ct({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),(0,P.jsx)(`path`,{d:`M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17`})]})}function W({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`18`,x:`3`,y:`4.5`}),(0,P.jsx)(`circle`,{cx:`8.5`,cy:`9.5`,r:`1.5`}),(0,P.jsx)(`path`,{d:`m4 17 4.5-4.5L12 16l3-3 5 4.5`})]})}function lt({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`rect`,{height:`14`,rx:`2.5`,width:`18`,x:`3`,y:`5`}),(0,P.jsx)(`path`,{d:`m10 9.5 5 2.5-5 2.5z`})]})}function G({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`path`,{d:`M9 18V6l10-2v12`}),(0,P.jsx)(`circle`,{cx:`6.5`,cy:`18`,r:`2.5`}),(0,P.jsx)(`circle`,{cx:`16.5`,cy:`16`,r:`2.5`})]})}function ut({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`16`,x:`4`,y:`4.5`}),(0,P.jsx)(`path`,{d:`M10 4.5v3M14 7.5v3M10 10.5v3M14 13.5v3`}),(0,P.jsx)(`path`,{d:`M9 19.5h6`})]})}function K({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`path`,{d:`M6 4.5h12v15H6z`}),(0,P.jsx)(`path`,{d:`M9 9h6M9 12.5h6M9 16h4`})]})}function dt({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`path`,{d:`M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6 3.5Z`}),(0,P.jsx)(`path`,{d:`M14 3.5V8h4`})]})}function ft({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 6.7`}),(0,P.jsx)(`path`,{d:`M20 4v7h-7`})]})}function pt({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`path`,{d:`M12 16V4`}),(0,P.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,P.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function mt({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`path`,{d:`M12 4v12`}),(0,P.jsx)(`path`,{d:`m7 11 5 5 5-5`}),(0,P.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function ht({size:e}){return(0,P.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,P.jsx)(`path`,{d:`M12 19V5`}),(0,P.jsx)(`path`,{d:`m6 11 6-6 6 6`})]})}var gt=h.div`
    display: flex;
    align-items: center;
    justify-content: center;
    /* The gate fills the page's column instead of a screen of its own; a card taller than a phone
       scrolls inside this box, because the document itself no longer does. */
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 24px;
`,_t=h.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(400px, 100%);
    padding: 26px;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: rgba(var(--bg-rgb), 0.94);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
`,vt=h.h1`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
`,q=h.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
`,yt=h.span`
    color: var(--text-secondary);
    font-size: 12px;
`,bt=h.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
`,xt=h.label`
    color: var(--text-muted);
    font-size: 12px;
`,St=h.input`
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
`,Ct=h.button`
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
`,wt=h.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
`,Tt=h.div`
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
`,Et=h.header`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    gap: 18px;
    width: 100%;
    max-width: 1180px;
    margin: 0 auto 22px;
`,Dt=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
`,Ot=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
`,kt=h.div`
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
`,At=h.div`
    display: flex;
    align-items: center;
    gap: 14px;
`,jt=h.span`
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
`,Mt=h.div`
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
`,Nt=h.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
`,Pt=h.button`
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
`,Ft=h.main`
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
`,It=h.div`
    padding: 12px 14px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-md);
    background: rgba(239, 68, 68, 0.12);
    color: #fecaca;
    font-size: 12.5px;
    overflow-wrap: anywhere;
`,Lt=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
    flex-wrap: wrap;
`,Rt=h.div`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    flex-wrap: wrap;
`,zt=h.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;

    @media (max-width: 720px) {
        min-width: 0;
        max-width: 100%;
    }
`,Bt=h.span`
    color: var(--text-muted);
    font-size: 12px;
`,Vt=h.button`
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
`,Ht=h.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
`,Ut=h.button`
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
`,Wt=h.button`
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
`,Gt=h.span`
    color: var(--text-secondary);
    font-size: 11.5px;
    white-space: nowrap;
`,Kt=h.div`
    display: flex;
    height: 34px;
`,qt=h(m)`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    white-space: nowrap;
`,Jt=h.section`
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
`,Yt=h.div`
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
`,Xt=h.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    min-width: ${({$minWidth:e})=>e}px;

    @media (max-width: 720px) {
        min-width: 0;
    }
`,Zt=h.div`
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
`,Qt=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,$t=h.button`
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
`,en=h.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 14px;
`,tn=h.div`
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
`,nn=h.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;

    /* The whole first line, so the metadata below it starts a line of its own. */
    @media (max-width: 720px) {
        flex: 1 0 100%;
    }
`,rn=h.span`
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
`,an=h.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-bottom: 1px solid var(--border-color);
`,on=h(an)`
    display: none;

    @media (max-width: 720px) {
        display: flex;
        flex-shrink: 0;
    }
`,J=h.span`
    color: var(--text-muted);
    font-size: 11px;
`,sn=h.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    flex-wrap: wrap;
`,cn=h.button`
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
`,ln=h(se)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,un=h.img`
    position: absolute;
    inset: 0;
`,dn=h.button`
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
`,fn=h.a`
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
`,pn=h.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mn=h.div`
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
`,hn=h.p`
    flex-shrink: 0;
    margin: 2px 2px 0;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.55;
`;ue(),p();var Y=document.getElementById(`share-root`);Y&&(0,v.createRoot)(Y).render((0,P.jsx)(_.StrictMode,{children:(0,P.jsx)(qe,{})}));