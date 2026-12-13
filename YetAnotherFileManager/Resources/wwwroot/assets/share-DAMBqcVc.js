import{B as e,Ct as t,F as n,H as r,I as i,Kt as a,L as o,M as s,N as c,Nt as l,O as u,P as d,Q as f,R as ee,S as te,Tt as ne,V as re,c as ie,ft as ae,ht as p,i as oe,j as se,k as ce,l as le,n as ue,t as m,v as de,x as fe,z as pe}from"./scrollbars-BVA_lirt.js";import{C as h,Yt as me,_n as he,dn as ge,mn as _e,nn as ve,on as ye,pn as g,rn as _}from"./panel-CBwC6A6q.js";var v=he(_e(),1),be=a(),y=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),b=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),x=(e,t)=>e>>>t|e<<32-t;function S(e,t,n,r){for(let e=0;e<16;e++)r[e]=t.getUint32(n+e*4);for(let e=16;e<64;e++){let t=x(r[e-15],7)^x(r[e-15],18)^r[e-15]>>>3,n=x(r[e-2],17)^x(r[e-2],19)^r[e-2]>>>10;r[e]=r[e-16]+t+r[e-7]+n>>>0}let[i,a,o,s,c,l,u,d]=e;for(let e=0;e<64;e++){let t=x(c,6)^x(c,11)^x(c,25),n=c&l^~c&u,f=d+t+n+y[e]+r[e]>>>0,ee=(x(i,2)^x(i,13)^x(i,22))+(i&a^i&o^a&o)>>>0;d=u,u=l,l=c,c=s+f>>>0,s=o,o=a,a=i,i=f+ee>>>0}e[0]=e[0]+i>>>0,e[1]=e[1]+a>>>0,e[2]=e[2]+o>>>0,e[3]=e[3]+s>>>0,e[4]=e[4]+c>>>0,e[5]=e[5]+l>>>0,e[6]=e[6]+u>>>0,e[7]=e[7]+d>>>0}function C(e){let t=e.length*8,n=e.length+9+63>>6<<6,r=new Uint8Array(n);r.set(e),r[e.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Math.floor(t/4294967296)),i.setUint32(n-4,t>>>0);let a=new Uint32Array(b),o=new Uint32Array(64);for(let e=0;e<n;e+=64)S(a,i,e,o);let s=new Uint8Array(32),c=new DataView(s.buffer);for(let e=0;e<8;e++)c.setUint32(e*4,a[e]);return s}function xe(e,t){let n=new Uint8Array(64);n.set(e.length>64?C(e):e);let r=new Uint8Array(64+t.length);for(let e=0;e<64;e++)r[e]=n[e]^54;r.set(t,64);let i=new Uint8Array(96);for(let e=0;e<64;e++)i[e]=n[e]^92;return i.set(C(r),64),C(i)}function Se(e){let t=new Uint8Array(64);t.set(e.length>64?C(e):e);let n=new Uint8Array(64),r=new Uint8Array(64);for(let e=0;e<64;e++)n[e]=t[e]^54,r[e]=t[e]^92;return e=>{let t=new Uint8Array(64+e.length);t.set(n),t.set(e,64);let i=C(t),a=new Uint8Array(96);return a.set(r),a.set(i,64),C(a)}}function w(e,t,n){let r=Se(new TextEncoder().encode(e)),i=new Uint8Array(t.length+4);i.set(t),i[t.length+3]=1;let a=r(i),o=new Uint8Array(a);for(let e=1;e<n;e++){a=r(a);for(let e=0;e<o.length;e++)o[e]^=a[e]}return o}function T(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function Ce(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function we(e,t,n,r){let i=T(t),a;if(r>0)a=w(e,i,r);else{let t=new TextEncoder().encode(e),n=new Uint8Array(i.length+t.length);n.set(i),n.set(t,i.length),a=C(n)}return Ce(xe(a,T(n)))}var Te=[{id:`en`,label:`English`},{id:`ja`,label:`日本語`},{id:`zh-CN`,label:`简体中文`},{id:`zh-TW`,label:`繁體中文`}],E={sharedFolders:`Shared folders`,noShares:`No folders are shared over the web on this device.`,reading:`reading`,empty:`This folder is empty.`,upload:`Upload`,uploading:`Uploading…`,refresh:`Refresh`,up:`Up one folder`,name:`Name`,size:`Size`,modified:`Modified`,created:`Created`,footnote:`Click a file to download it. Uploaded files are written into the folder you are viewing.`,showHidden:`Show hidden files`,showSystem:`Show system files`,language:`Language`,download:`Download`,error:`Something went wrong.`,checkingAccess:`Checking access…`,waitingForApproval:`Waiting for approval on the device that shares these folders.`,accessDenied:`This device is not allowed to open the share.`,retryIn:`Try again in {seconds} seconds.`,tryAgain:`Try again`,password:`Share password`,unlock:`Unlock`,wrongPassword:`That password did not match. Try again after the wait.`,accessTitle:`Web share access`,passwordNote:`Enter the share password to open these folders. This device is then remembered.`,view:`View`,close:`Close`,list:`List`,grid:`Grid`,listIconSize:`List icon size`,gridSize:`Grid size`,reset:`Reset`,columns:`Columns`,resetWidths:`Reset`,resetColumnWidths:`Reset column widths`,previewPanel:`Preview panel`,previewUnderTheList:`Show pictures under the list`,global:`Global`,alwaysAppliesToEveryFolder:`Always applies to every folder`,options:`Options`,preview:`Pictures`,folder:`Folder`,file:`File`,type:`Type`,select:`Select`,deselect:`Deselect`,selectAll:`Select all`,selectNone:`Clear selection`,selectedCount:`{count} selected`,downloadSelected:`Download selected ({count})`},D={en:E,ja:{sharedFolders:`共有フォルダー`,noShares:`この端末では Web で共有しているフォルダーがありません。`,reading:`読み込み中…`,empty:`このフォルダーは空です。`,upload:`アップロード`,uploading:`アップロード中…`,refresh:`更新`,up:`上の階層へ`,name:`名前`,size:`サイズ`,modified:`更新日時`,created:`作成日時`,footnote:`ファイルをクリックするとダウンロードします。アップロードしたファイルは表示中のフォルダーに保存されます。`,showHidden:`隠しファイルを表示`,showSystem:`システムファイルを表示`,language:`言語`,download:`ダウンロード`,error:`問題が発生しました。`,checkingAccess:`アクセスを確認しています…`,waitingForApproval:`共有元のデバイスで承認を待っています。`,accessDenied:`このデバイスは共有を開くことを許可されていません。`,retryIn:`{seconds} 秒後にもう一度お試しください。`,tryAgain:`再試行`,password:`共有パスワード`,unlock:`ロック解除`,wrongPassword:`パスワードが一致しません。待ってからもう一度お試しください。`,accessTitle:`Web 共有アクセス`,passwordNote:`これらのフォルダーを開くには共有パスワードを入力してください。このデバイスは記憶されます。`,view:`表示`,close:`閉じる`,list:`リスト`,grid:`グリッド`,listIconSize:`リストのアイコンサイズ`,gridSize:`グリッドのサイズ`,reset:`リセット`,columns:`列`,resetWidths:`リセット`,resetColumnWidths:`列幅をリセット`,previewPanel:`プレビューパネル`,previewUnderTheList:`リストの下に画像を表示`,global:`全体`,alwaysAppliesToEveryFolder:`すべてのフォルダーに適用されます`,options:`オプション`,preview:`画像`,folder:`フォルダー`,file:`ファイル`,type:`種類`,select:`選択`,deselect:`選択を解除`,selectAll:`すべて選択`,selectNone:`選択を解除`,selectedCount:`{count} 件を選択中`,downloadSelected:`選択項目をダウンロード ({count})`},"zh-CN":{sharedFolders:`共享文件夹`,noShares:`此设备没有通过网页共享任何文件夹。`,reading:`读取中…`,empty:`此文件夹是空的。`,upload:`上传`,uploading:`上传中…`,refresh:`刷新`,up:`上一级`,name:`名称`,size:`大小`,modified:`修改时间`,created:`创建时间`,footnote:`点击文件即可下载。上传的文件会写入当前浏览的文件夹。`,showHidden:`显示隐藏文件`,showSystem:`显示系统文件`,language:`语言`,download:`下载`,error:`发生错误。`,checkingAccess:`正在检查访问权限…`,waitingForApproval:`正在等待分享端设备批准。`,accessDenied:`此设备没有打开分享的权限。`,retryIn:`请在 {seconds} 秒后重试。`,tryAgain:`重试`,password:`分享密码`,unlock:`解锁`,wrongPassword:`密码不正确，请等待后再试。`,accessTitle:`Web 分享访问`,passwordNote:`输入分享密码即可打开这些文件夹，稍后会记住此设备。`,view:`视图`,close:`关闭`,list:`列表`,grid:`网格`,listIconSize:`列表图标大小`,gridSize:`网格大小`,reset:`重置`,columns:`列`,resetWidths:`重置`,resetColumnWidths:`重置列宽`,previewPanel:`预览面板`,previewUnderTheList:`在列表下方显示图片`,global:`全局`,alwaysAppliesToEveryFolder:`始终应用于所有文件夹`,options:`选项`,preview:`图片`,folder:`文件夹`,file:`文件`,type:`类型`,select:`选择`,deselect:`取消选择`,selectAll:`全选`,selectNone:`取消选择`,selectedCount:`已选取 {count} 项`,downloadSelected:`下载所选 ({count})`},"zh-TW":{sharedFolders:`共享資料夾`,noShares:`此裝置沒有透過網頁分享任何資料夾。`,reading:`讀取中…`,empty:`此資料夾是空的。`,upload:`上傳`,uploading:`上傳中…`,refresh:`重新整理`,up:`上一層`,name:`名稱`,size:`大小`,modified:`修改時間`,created:`建立時間`,footnote:`點擊檔案即可下載。上傳的檔案會寫入目前瀏覽的資料夾。`,showHidden:`顯示隱藏檔案`,showSystem:`顯示系統檔案`,language:`語言`,download:`下載`,error:`發生錯誤。`,checkingAccess:`正在檢查存取權限…`,waitingForApproval:`正在等待分享端裝置核准。`,accessDenied:`此裝置沒有開啟分享的權限。`,retryIn:`請在 {seconds} 秒後重試。`,tryAgain:`重試`,password:`分享密碼`,unlock:`解鎖`,wrongPassword:`密碼不正確，請等待後再試。`,accessTitle:`Web 分享存取`,passwordNote:`輸入分享密碼即可開啟這些資料夾，之後會記住此裝置。`,view:`檢視`,close:`關閉`,list:`清單`,grid:`格狀`,listIconSize:`清單圖示大小`,gridSize:`格狀大小`,reset:`重設`,columns:`欄位`,resetWidths:`重設`,resetColumnWidths:`重設欄寬`,previewPanel:`預覽面板`,previewUnderTheList:`在清單下方顯示圖片`,global:`全域`,alwaysAppliesToEveryFolder:`一律套用到所有資料夾`,options:`選項`,preview:`圖片`,folder:`資料夾`,file:`檔案`,type:`類型`,select:`選取`,deselect:`取消選取`,selectAll:`全選`,selectNone:`取消選取`,selectedCount:`已選取 {count} 項`,downloadSelected:`下載選取 ({count})`}};function Ee(){try{let e=localStorage.getItem(`yafm.share.language`);if(e&&e in D)return e}catch{}return De(navigator.language)}function De(e){let t=(e??``).toLowerCase();return t.startsWith(`ja`)?`ja`:t.startsWith(`zh`)?t.includes(`tw`)||t.includes(`hk`)||t.includes(`hant`)?`zh-TW`:`zh-CN`:`en`}function Oe(){try{return localStorage.getItem(`yafm.share.language`)!==null}catch{return!1}}function ke(e){return D[e]??E}function Ae(e){try{localStorage.setItem(`yafm.share.language`,e)}catch{}}function je(e){let t=ke(e);return _({always_applies_to_every_folder:t.alwaysAppliesToEveryFolder,close:t.close,columns:t.columns,created:t.created,global:t.global,grid:t.grid,grid_size:t.gridSize,list:t.list,list_icon_size:t.listIconSize,modified:t.modified,options:t.options,preview_panel:t.previewPanel,preview_under_the_list:t.previewUnderTheList,reset:t.reset,reset_column_widths:t.resetColumnWidths,reset_widths:t.resetWidths,size:t.size,type:t.type,view:t.view})}var O=ye(),Me=ge`
    html.share-web,
    html.share-web body,
    html.share-web #share-root {
        height: auto;
        min-height: 100%;
        overflow: auto;
    }

    html.share-web body {
        background: var(--bg-primary);
    }

    html.share-web {
        --panel-alpha: 0.92;
    }
`,k=de.filter(e=>e.id===`type`||e.id===`size`||e.id===`modified`||e.id===`created`),Ne=[`name`,`type`,`size`,`modified`,`created`],A=`/api/wallpaper`,j={columns:k.map(e=>e.id),gridSize:120,iconSize:16,mode:`list`,showImages:!1};function Pe(e){try{return localStorage.getItem(e)===`1`}catch{return!1}}function Fe(e,t){try{localStorage.setItem(e,t?`1`:`0`)}catch{}}function Ie(){try{let e=JSON.parse(localStorage.getItem(`yafm.share.view`)??`null`);if(!e)return{...j};let t=k.map(e=>e.id);return{columns:Array.isArray(e.columns)?t.filter(t=>e.columns.includes(t)):[...j.columns],gridSize:typeof e.gridSize==`number`?e.gridSize:j.gridSize,iconSize:typeof e.iconSize==`number`?e.iconSize:j.iconSize,mode:e.mode===`grid`?`grid`:`list`,showImages:e.showImages===!0}}catch{return{...j}}}function Le(e){try{localStorage.setItem(`yafm.share.view`,JSON.stringify(e))}catch{}}function Re(){let[a,l]=(0,v.useState)(Ee),f=ke(a),ie=(0,v.useMemo)(()=>je(a),[a]),[p,le]=(0,v.useState)(null),m=me(`system`),[de,he]=(0,v.useState)(null),[ge,_e]=(0,v.useState)(!1),[ye,g]=(0,v.useState)([]),[_,be]=(0,v.useState)(null),[y,b]=(0,v.useState)(null),[x,S]=(0,v.useState)(!0),[C,xe]=(0,v.useState)(!1),[Se,w]=(0,v.useState)(null),[T,Ce]=(0,v.useState)(null),[E,D]=(0,v.useState)(``),[A,Re]=(0,v.useState)(!1),[F,I]=(0,v.useState)(!1),[Ze,Qe]=(0,v.useState)(0),R=(0,v.useRef)(!1),[z,$e]=(0,v.useState)(()=>Pe(`yafm.share.hidden`)),[B,Zt]=(0,v.useState)(()=>Pe(`yafm.share.system`)),[H,rn]=(0,v.useState)(Ie),[U,W]=(0,v.useState)(()=>new Set),G=(0,v.useRef)(null),[K,an]=(0,v.useState)(()=>{try{let e=JSON.parse(localStorage.getItem(`yafm.share.sort`)??`null`);if(e&&Ne.includes(e.column))return e}catch{}return{column:`name`,descending:!1}}),q=(0,v.useRef)(null);(0,v.useEffect)(()=>{document.documentElement.lang=a},[a]),(0,v.useEffect)(()=>{document.documentElement.dataset.theme=m},[m]),(0,v.useEffect)(()=>{p&&ae(p.accent,p.secondary,m)},[p,m]);let on=async()=>{try{let e=await M(`/api/config`);le(e),document.title=`${e.device} · ${e.app}`,!Oe()&&e.language&&l(De(e.language))}catch{}try{let e=await M(`/api/appearance`);he(e),e.kind===`file`&&_e(await Be())}catch{}try{let e=await M(`/api/shares`);g(e.shares),be(t=>t??e.shares[0]?.id??null),e.shares.length===0&&S(!1)}catch(e){S(!1),w(t(e))}},J=async()=>{try{let e=await M(`/api/access/state`);return Ce(e),e}catch{return null}};(0,v.useEffect)(()=>{(async()=>{(await J())?.state===`allowed`?(R.current=!0,await on()):S(!1)})()},[]),(0,v.useEffect)(()=>{if(T){if(T.state===`pending`){let e=window.setInterval(()=>void J(),2e3);return()=>window.clearInterval(e)}if(T.state===`denied`){Qe(T.retryAfter??0);let e=window.setInterval(()=>Qe(e=>Math.max(0,e-1)),1e3);return()=>window.clearInterval(e)}T.state===`password`&&I(!1),T.state===`allowed`&&!R.current&&(R.current=!0,on())}},[T?.state,T?.retryAfter]);let sn=async e=>{if(e.preventDefault(),T?.salt&&T.nonce&&!A&&E.length!==0){Re(!0),I(!1),await new Promise(e=>requestAnimationFrame(()=>e(null)));try{let e=new URLSearchParams({nonce:T.nonce,proof:we(E,T.salt,T.nonce,T.iterations??0)}),t=await(await fetch(`/api/access/password`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:e})).json();D(``),Ce(t),t.state!==`allowed`&&I(!0)}catch{I(!0)}finally{Re(!1)}}},Y=async(e,n,r=z,i=B)=>{S(!0),w(null),W(new Set),G.current=null;try{let t=await M(`/api/browse/${encodeURIComponent(e)}?path=${encodeURIComponent(n)}&hidden=${+!!r}&system=${+!!i}`);b(t)}catch(e){w(t(e)),b(null)}finally{S(!1)}};(0,v.useEffect)(()=>{_&&Y(_,``)},[_]);let cn=e=>{be(e),b(null)},ln=e=>{$e(e),Fe(`yafm.share.hidden`,e),_&&Y(_,y?.path??``,e,B)},un=e=>{Zt(e),Fe(`yafm.share.system`,e),_&&Y(_,y?.path??``,z,e)},dn=e=>{let t=K.column===e?{column:e,descending:!K.descending}:{column:e,descending:!1};an(t);try{localStorage.setItem(`yafm.share.sort`,JSON.stringify(t))}catch{}},fn=e=>{let t={...H,...e};rn(t),Le(t)},X=(0,v.useMemo)(()=>{let e=[...y?.entries??[]],t=K.descending?-1:1;return e.sort((e,n)=>e.isDirectory===n.isDirectory?(K.column===`name`?e.name.localeCompare(n.name,void 0,{numeric:!0,sensitivity:`base`}):K.column===`type`?P(e.name).localeCompare(P(n.name)):K.column===`size`?e.size-n.size:K.column===`modified`?e.modified-n.modified:e.created-n.created)*t:e.isDirectory?-1:1)},[y,K]),Z=(0,v.useMemo)(()=>X.map(e=>e.path),[X]),pn=(e,t)=>{let n=e.ctrlKey||e.metaKey;if(e.shiftKey&&G.current!==null){let e=Z.indexOf(G.current),r=Z.indexOf(t);if(e>=0&&r>=0){let t=n?new Set(U):new Set;for(let n=Math.min(e,r);n<=Math.max(e,r);n++)t.add(Z[n]);W(t);return}}if(n){let e=new Set(U);e.delete(t)||e.add(t),G.current=t,W(e)}else G.current=t,W(new Set([t]))},mn=e=>{let t=new Set(U);t.delete(e)||t.add(e),W(t)},Q=(0,v.useMemo)(()=>X.filter(e=>U.has(e.path)),[X,U]),$=X.length>0&&Q.length===X.length,hn=()=>{G.current=null,W($?new Set:new Set(Z))},gn=async e=>{if(_&&e&&e.length!==0){xe(!0),w(null);try{let t=new FormData;for(let n of e)t.append(`files`,n);let n=await fetch(`/api/upload/${encodeURIComponent(_)}?path=${encodeURIComponent(y?.path??``)}`,{method:`POST`,body:t});if(!n.ok)throw Error(await Ve(n));await Y(_,y?.path??``)}catch(e){w(t(e))}finally{xe(!1),q.current&&(q.current.value=``)}}},_n=()=>{if(!_||Q.length===0)return;let e=new URLSearchParams({path:y?.path??``});for(let t of Q)e.append(`name`,t.name);Ue(`/api/download/${encodeURIComponent(_)}?${e.toString()}`)},vn=e=>{_&&(e.isDirectory?Y(_,e.path):Ue(N(_,e.path)))},yn=y?.path??``,bn=yn.split(`/`).filter(Boolean),xn=(0,v.useMemo)(()=>k.filter(e=>H.columns.includes(e.id)),[H.columns]),Sn=`minmax(160px, 1fr) ${xn.map(e=>`${e.width}px`).join(` `)}`.trim(),Cn=Math.max(40,H.iconSize+20),wn=(0,v.useMemo)(()=>X.filter(e=>!e.isDirectory&&We(e.name)),[X]),Tn=(0,v.useMemo)(()=>({columns:H.columns,gridSize:H.gridSize,iconSize:H.iconSize,mode:H.mode,sort:K.column,sortDescending:K.descending}),[H,K]),En=(0,v.useMemo)(()=>ze(de,m,ge),[de,m,ge]),Dn=e=>K.column===e?K.descending?` ↓`:` ↑`:``;if(T?.state!==`allowed`)return(0,O.jsxs)(pt,{children:[(0,O.jsx)(Me,{}),(0,O.jsx)(it,{children:(0,O.jsxs)(at,{children:[(0,O.jsx)(yt,{children:(0,O.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,O.jsxs)(ot,{children:[(0,O.jsx)(Ye,{size:15}),f.accessTitle]}),!T&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(V,{children:f.checkingAccess}),(0,O.jsx)(dt,{onClick:()=>void J(),children:f.tryAgain})]}),T?.state===`pending`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(V,{children:f.waitingForApproval}),(0,O.jsx)(st,{children:T.device??``})]}),T?.state===`denied`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(V,{children:F?f.wrongPassword:f.accessDenied}),(0,O.jsx)(V,{children:f.retryIn.replace(`{seconds}`,String(Ze))}),(0,O.jsx)(dt,{disabled:Ze>0,onClick:()=>void J(),children:f.tryAgain})]}),T?.state===`password`&&(0,O.jsxs)(ct,{onSubmit:e=>void sn(e),children:[(0,O.jsx)(V,{children:f.passwordNote}),(0,O.jsx)(lt,{htmlFor:`share-password`,children:f.password}),(0,O.jsx)(ut,{autoFocus:!0,id:`share-password`,onChange:e=>D(e.target.value),type:`password`,value:E}),(0,O.jsx)(dt,{disabled:A||E.length===0,type:`submit`,children:A?f.checkingAccess:f.unlock}),F&&(0,O.jsx)(ft,{children:f.wrongPassword})]})]})})]});let On=x&&!y?(0,O.jsx)(tn,{children:f.reading}):X.length===0?(0,O.jsx)(tn,{children:x?f.reading:f.empty}):null;return(0,O.jsx)(ve.Provider,{value:ie,children:(0,O.jsxs)(pt,{children:[(0,O.jsx)(Me,{}),En&&(0,O.jsx)(oe,{...En}),(0,O.jsxs)(mt,{children:[(0,O.jsxs)(ht,{children:[(0,O.jsxs)(vt,{children:[(0,O.jsx)(yt,{children:(0,O.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,O.jsxs)(bt,{children:[(0,O.jsx)(`h1`,{children:p?.device??f.sharedFolders}),(0,O.jsxs)(`span`,{children:[p?.app??`Yet Another File Manager`,p?.version?` · v${p.version}`:``]})]})]}),(0,O.jsx)(gt,{children:(0,O.jsx)(_t,{children:(0,O.jsx)(r,{icon:(0,O.jsx)(Xe,{size:14}),onChange:e=>{let t=e;l(t),Ae(t)},options:Te.map(e=>({label:e.label,value:e.id})),tooltip:`${f.language}: ${Te.find(e=>e.id===a)?.label??a}`,value:a})})})]}),(0,O.jsx)(xt,{children:ye.map(e=>(0,O.jsxs)(St,{$active:e.id===_,onClick:()=>cn(e.id),type:`button`,children:[(0,O.jsx)(qe,{size:13}),e.name]},e.id))})]}),(0,O.jsxs)(Ct,{children:[Se&&(0,O.jsx)(wt,{children:Se}),ye.length===0?(0,O.jsx)(tn,{children:f.noShares}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(Tt,{children:[(0,O.jsxs)(Et,{children:[(0,O.jsx)(kt,{onClick:()=>_&&void Y(_,``),type:`button`,children:y?.name??f.sharedFolders}),bn.map((e,t)=>(0,O.jsxs)(Dt,{children:[(0,O.jsx)(Ot,{children:`/`}),(0,O.jsx)(kt,{$last:t===bn.length-1,onClick:()=>_&&void Y(_,bn.slice(0,t+1).join(`/`)),type:`button`,children:e})]},`${e}-${t}`))]}),(0,O.jsxs)(At,{children:[yn.length>0&&(0,O.jsx)(jt,{onClick:()=>_&&void Y(_,bn.slice(0,-1).join(`/`)),title:f.up,type:`button`,children:(0,O.jsx)(rt,{size:15})}),(0,O.jsx)(jt,{disabled:x,onClick:()=>_&&void Y(_,yn),title:f.refresh,type:`button`,children:(0,O.jsx)(et,{size:15})}),(0,O.jsx)(Pt,{children:(0,O.jsx)(ue,{columnList:k,columns:H.columns,defaults:{gridSize:j.gridSize,iconSize:j.iconSize},global:!1,onChange:fn,onColumns:e=>fn({columns:e}),onShowImages:e=>fn({showImages:e}),resetWidths:!1,showImages:H.showImages,toggles:[{id:`hidden`,label:f.showHidden,checked:z,onChange:ln},{id:`system`,label:f.showSystem,checked:B,onChange:un}],view:Tn})}),(0,O.jsxs)(Mt,{disabled:C||!y,onClick:()=>q.current?.click(),title:f.upload,type:`button`,children:[(0,O.jsx)(tt,{size:14}),C?f.uploading:f.upload]}),(0,O.jsx)(`input`,{hidden:!0,multiple:!0,onChange:e=>void gn(e.currentTarget.files),ref:q,type:`file`}),Q.length>0&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Nt,{children:f.selectedCount.replace(`{count}`,String(Q.length))}),(0,O.jsxs)(Ft,{onClick:_n,type:`button`,children:[(0,O.jsx)(nt,{size:14}),f.downloadSelected.replace(`{count}`,String(Q.length))]})]})]})]}),H.mode===`list`?(0,O.jsx)(It,{children:On??(0,O.jsx)(Lt,{children:(0,O.jsxs)(Rt,{children:[(0,O.jsxs)(zt,{$template:Sn,children:[(0,O.jsxs)(Bt,{children:[(0,O.jsx)(u,{$checked:$,$partial:Q.length>0&&!$,"aria-label":$?f.selectNone:f.selectAll,onClick:e=>{e.stopPropagation(),hn()},title:$?f.selectNone:f.selectAll,type:`button`,children:$?(0,O.jsx)(h,{size:10}):Q.length>0?(0,O.jsx)(fe,{}):null}),(0,O.jsxs)(Vt,{onClick:()=>dn(`name`),type:`button`,children:[f.name,Dn(`name`)]})]}),xn.map(e=>(0,O.jsxs)(Vt,{onClick:()=>dn(e.id),type:`button`,children:[Ge(e.id,f),Dn(e.id)]},e.id))]}),(0,O.jsx)(Ht,{children:X.map(e=>(0,O.jsxs)(Ut,{$height:Cn,$selected:U.has(e.path),$template:Sn,onClick:t=>pn(t,e.path),children:[(0,O.jsxs)(Wt,{children:[(0,O.jsx)(ce,{$checked:U.has(e.path),"aria-label":U.has(e.path)?f.deselect:f.select,onClick:t=>{t.stopPropagation(),mn(e.path)},title:U.has(e.path)?f.deselect:f.select,type:`button`,children:U.has(e.path)&&(0,O.jsx)(h,{size:10})}),e.isDirectory?(0,O.jsxs)(Qt,{onClick:()=>_&&void Y(_,e.path),type:`button`,children:[(0,O.jsx)(qe,{size:H.iconSize}),(0,O.jsx)(en,{children:e.name})]}):(0,O.jsxs)($t,{download:e.name,href:N(_??``,e.path),onClick:e=>{(e.ctrlKey||e.metaKey||e.shiftKey)&&(e.preventDefault(),e.stopPropagation())},title:`${f.download} ${e.name}`,children:[(0,O.jsx)(L,{name:e.name,size:H.iconSize}),(0,O.jsx)(en,{children:e.name})]})]}),xn.map(t=>(0,O.jsx)(Gt,{children:Ke(e,t.id,f,a)},t.id))]},e.path))})]})})}):(0,O.jsxs)(It,{children:[(0,O.jsxs)(Kt,{children:[(0,O.jsx)(u,{$checked:$,$partial:Q.length>0&&!$,"aria-label":$?f.selectNone:f.selectAll,onClick:e=>{e.stopPropagation(),hn()},title:$?f.selectNone:f.selectAll,type:`button`,children:$?(0,O.jsx)(h,{size:10}):Q.length>0?(0,O.jsx)(fe,{}):null}),(0,O.jsx)(qt,{children:f.selectedCount.replace(`{count}`,String(Q.length))}),(0,O.jsx)(Jt,{children:Ne.map(e=>(0,O.jsxs)(Yt,{$active:K.column===e,onClick:()=>dn(e),type:`button`,children:[Ge(e,f),Dn(e)]},e))})]}),On??(0,O.jsx)(te,{children:(0,O.jsx)(e,{$size:H.gridSize,children:X.map(e=>(0,O.jsxs)(d,{$dim:!1,$current:!1,$image:!e.isDirectory&&We(e.name),$selected:U.has(e.path),onClick:t=>pn(t,e.path),onDoubleClick:()=>vn(e),title:e.name,children:[(0,O.jsx)(Xt,{$checked:U.has(e.path),"aria-label":U.has(e.path)?f.deselect:f.select,onClick:t=>{t.stopPropagation(),mn(e.path)},title:U.has(e.path)?f.deselect:f.select,type:`button`,children:U.has(e.path)&&(0,O.jsx)(h,{size:10})}),(0,O.jsx)(o,{children:e.isDirectory||!We(e.name)?(0,O.jsx)(i,{children:e.isDirectory?(0,O.jsx)(qe,{size:re(H.gridSize)}):(0,O.jsx)(L,{name:e.name,size:re(H.gridSize)})}):(0,O.jsx)(Je,{name:e.name,size:re(H.gridSize),src:He(_??``,e.path)})}),(0,O.jsxs)(n,{children:[(0,O.jsx)(pe,{children:e.name}),(0,O.jsx)(ee,{children:e.isDirectory?f.folder:ne(e.size)})]})]},e.path))})})]}),H.mode===`list`&&H.showImages&&wn.length>0&&(0,O.jsxs)(se,{style:{height:190},children:[(0,O.jsxs)(c,{children:[f.preview,(0,O.jsx)(s,{children:wn.length})]}),(0,O.jsx)(te,{children:(0,O.jsx)(e,{$size:H.gridSize,children:wn.map(e=>(0,O.jsxs)(d,{$dim:!1,$current:!1,$image:!0,$selected:U.has(e.path),onClick:t=>{pn(t,e.path),t.ctrlKey||t.metaKey||t.shiftKey||Ue(N(_??``,e.path))},title:e.name,children:[(0,O.jsx)(o,{children:(0,O.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:He(_??``,e.path)})}),(0,O.jsxs)(n,{children:[(0,O.jsx)(pe,{children:e.name}),(0,O.jsx)(ee,{children:ne(e.size)})]})]},e.path))})})]}),(0,O.jsx)(nn,{children:f.footnote})]})]})]})})}function ze(e,t,n){if(!e)return null;let r=e.kind===`builtin`?e.source?ie(e.source,t):null:e.kind===`url`?e.url??null:e.kind===`file`?A:null;return r?{blur:e.blur,brightness:e.brightness,saturation:e.saturation,url:r,video:e.kind===`builtin`?!!e.source&&le(e.source):e.kind===`file`?n:l(r.split(/[?#]/)[0])}:null}async function Be(){try{return((await fetch(A,{method:`HEAD`})).headers.get(`Content-Type`)??``).startsWith(`video/`)}catch{return!1}}async function M(e){let t=await fetch(e);if(!t.ok)throw Error(await Ve(t));return await t.json()}async function Ve(e){try{return(await e.json()).error??e.statusText}catch{return e.statusText}}function N(e,t){return`/file/${encodeURIComponent(e)}/${t.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`)}`}function He(e,t){return`${N(e,t)}?inline=1`}function Ue(e){let t=document.createElement(`a`);t.download=``,t.href=e,t.rel=`noopener`,document.body.append(t),t.click(),t.remove()}function P(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function We(e){return p.includes(`.${P(e)}`)}function Ge(e,t){switch(e){case`type`:return t.type;case`size`:return t.size;case`modified`:return t.modified;case`created`:return t.created;default:return t.name}}function Ke(e,t,n,r){return t===`size`?e.isDirectory?`—`:ne(e.size):t===`modified`?F(e.modified,r):t===`created`?F(e.created,r):t===`type`?e.isDirectory?n.folder:P(e.name).toUpperCase()||n.file:``}function F(e,t){if(!e)return`—`;let n=t===`zh-CN`?`zh-CN`:t===`zh-TW`?`zh-TW`:t;return new Intl.DateTimeFormat(n,{dateStyle:`medium`,timeStyle:`short`}).format(new Date(e))}function qe({size:e}){return(0,O.jsx)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:(0,O.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17z`})})}var I={png:`image`,jpg:`image`,jpeg:`image`,gif:`image`,webp:`image`,avif:`image`,bmp:`image`,svg:`image`,tif:`image`,tiff:`image`,ico:`image`,heic:`image`,mp4:`video`,mkv:`video`,webm:`video`,mov:`video`,avi:`video`,wmv:`video`,mp3:`audio`,flac:`audio`,wav:`audio`,ogg:`audio`,m4a:`audio`,aac:`audio`,opus:`audio`,zip:`archive`,"7z":`archive`,rar:`archive`,tar:`archive`,gz:`archive`,xz:`archive`,zst:`archive`,bz2:`archive`,iso:`archive`,txt:`text`,md:`text`,json:`text`,xml:`text`,yml:`text`,yaml:`text`,toml:`text`,ini:`text`,cfg:`text`,csv:`text`,log:`text`,html:`text`,css:`text`,js:`text`,ts:`text`,tsx:`text`,cs:`text`,py:`text`,rs:`text`,go:`text`,java:`text`,kt:`text`};function L({name:e,size:t}){let n=I[P(e)];return n===`image`?(0,O.jsx)(Ze,{size:t}):n===`video`?(0,O.jsx)(Qe,{size:t}):n===`audio`?(0,O.jsx)(R,{size:t}):n===`archive`?(0,O.jsx)(z,{size:t}):n===`text`?(0,O.jsx)($e,{size:t}):(0,O.jsx)(B,{size:t})}function Je({name:e,size:t,src:n}){let[r,a]=(0,v.useState)(`loading`);return r===`failed`?(0,O.jsx)(i,{children:(0,O.jsx)(L,{name:e,size:t})}):(0,O.jsxs)(O.Fragment,{children:[r===`loading`&&(0,O.jsx)(i,{children:(0,O.jsx)(L,{name:e,size:t})}),(0,O.jsx)(Zt,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>a(`failed`),onLoad:()=>a(`painted`),src:n})]})}function Ye({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`rect`,{height:`9`,rx:`2`,width:`14`,x:`5`,y:`11`}),(0,O.jsx)(`path`,{d:`M8 11V8a4 4 0 0 1 8 0v3`})]})}function Xe({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),(0,O.jsx)(`path`,{d:`M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17`})]})}function Ze({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`18`,x:`3`,y:`4.5`}),(0,O.jsx)(`circle`,{cx:`8.5`,cy:`9.5`,r:`1.5`}),(0,O.jsx)(`path`,{d:`m4 17 4.5-4.5L12 16l3-3 5 4.5`})]})}function Qe({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`rect`,{height:`14`,rx:`2.5`,width:`18`,x:`3`,y:`5`}),(0,O.jsx)(`path`,{d:`m10 9.5 5 2.5-5 2.5z`})]})}function R({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`path`,{d:`M9 18V6l10-2v12`}),(0,O.jsx)(`circle`,{cx:`6.5`,cy:`18`,r:`2.5`}),(0,O.jsx)(`circle`,{cx:`16.5`,cy:`16`,r:`2.5`})]})}function z({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`16`,x:`4`,y:`4.5`}),(0,O.jsx)(`path`,{d:`M10 4.5v3M14 7.5v3M10 10.5v3M14 13.5v3`}),(0,O.jsx)(`path`,{d:`M9 19.5h6`})]})}function $e({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`path`,{d:`M6 4.5h12v15H6z`}),(0,O.jsx)(`path`,{d:`M9 9h6M9 12.5h6M9 16h4`})]})}function B({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`path`,{d:`M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6 3.5Z`}),(0,O.jsx)(`path`,{d:`M14 3.5V8h4`})]})}function et({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 6.7`}),(0,O.jsx)(`path`,{d:`M20 4v7h-7`})]})}function tt({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`path`,{d:`M12 16V4`}),(0,O.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,O.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function nt({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`path`,{d:`M12 4v12`}),(0,O.jsx)(`path`,{d:`m7 11 5 5 5-5`}),(0,O.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function rt({size:e}){return(0,O.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,O.jsx)(`path`,{d:`M12 19V5`}),(0,O.jsx)(`path`,{d:`m6 11 6-6 6 6`})]})}var it=g.div`
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 24px;
`,at=g.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(400px, 100%);
    padding: 26px;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: rgba(var(--bg-rgb), 0.94);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
`,ot=g.h1`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
`,V=g.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
`,st=g.span`
    color: var(--text-secondary);
    font-size: 12px;
`,ct=g.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
`,lt=g.label`
    color: var(--text-muted);
    font-size: 12px;
`,ut=g.input`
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
`,dt=g.button`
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
`,ft=g.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
`,pt=g.div`
    /* The backdrop is the page's own zero layer, exactly as it is in the window. */
    position: relative;
    isolation: isolate;
    min-height: 100vh;
    padding: 28px clamp(16px, 4vw, 48px) 48px;
    background: radial-gradient(1100px 620px at 8% -12%, rgba(var(--accent-secondary-rgb), 0.14), transparent 62%),
    radial-gradient(900px 520px at 108% 16%, rgba(var(--accent-rgb), 0.10), transparent 58%),
    linear-gradient(180deg, var(--bg-primary), var(--bg-media));
`,mt=g.header`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-width: 1180px;
    margin: 0 auto 22px;
`,ht=g.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
`,gt=g.div`
    display: flex;
    align-items: center;
    gap: 8px;
`,_t=g.div`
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
`,vt=g.div`
    display: flex;
    align-items: center;
    gap: 14px;
`,yt=g.span`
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
`,bt=g.div`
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
`,xt=g.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
`,St=g.button`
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
`,Ct=g.main`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 1180px;
    margin: 0 auto;
`,wt=g.div`
    padding: 12px 14px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-md);
    background: rgba(239, 68, 68, 0.12);
    color: #fecaca;
    font-size: 12.5px;
    overflow-wrap: anywhere;
`,Tt=g.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
`,Et=g.div`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    flex-wrap: wrap;
`,Dt=g.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;

    @media (max-width: 720px) {
        min-width: 0;
        max-width: 100%;
    }
`,Ot=g.span`
    color: var(--text-muted);
    font-size: 12px;
`,kt=g.button`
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
`,At=g.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
`,jt=g.button`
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
`,Mt=g.button`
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
`,Nt=g.span`
    color: var(--text-secondary);
    font-size: 11.5px;
    white-space: nowrap;
`,Pt=g.div`
    display: flex;
    height: 34px;
`,Ft=g(f)`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    white-space: nowrap;
`,It=g.section`
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.55);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(10px);
`,Lt=g.div`
    overflow-x: auto;

    @media (max-width: 720px) {
        overflow-x: visible;
    }
`,Rt=g.div`
    min-width: 460px;

    @media (max-width: 720px) {
        min-width: 0;
    }
`,zt=g.div`
    display: grid;
    grid-template-columns: ${({$template:e})=>e};
    gap: 16px;
    align-items: center;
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
`,Bt=g.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,Vt=g.button`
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
`,Ht=g.div`
    padding: 8px 10px 14px;
`,Ut=g.div`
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
`,Wt=g.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;

    /* The whole first line, so the metadata below it starts a line of its own. */
    @media (max-width: 720px) {
        flex: 1 0 100%;
    }
`,Gt=g.span`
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
`,Kt=g.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-bottom: 1px solid var(--border-color);
`,qt=g.span`
    color: var(--text-muted);
    font-size: 11px;
`,Jt=g.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    flex-wrap: wrap;
`,Yt=g.button`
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
`,Xt=g(ce)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Zt=g.img`
    position: absolute;
    inset: 0;
`,Qt=g.button`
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
`,$t=g.a`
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
`,en=g.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tn=g.div`
    padding: 42px 20px;
    color: var(--text-muted);
    font-size: 13px;
    text-align: center;
`,nn=g.p`
    margin: 2px 2px 0;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.55;
`;m();var H=document.getElementById(`share-root`);H&&(0,be.createRoot)(H).render((0,O.jsx)(v.StrictMode,{children:(0,O.jsx)(Re,{})}));