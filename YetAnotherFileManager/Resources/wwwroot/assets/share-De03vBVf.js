import{A as e,D as t,E as n,F as r,G as i,M as a,N as o,O as s,P as c,Rt as l,S as u,T as d,at as ee,ct as f,d as te,gt as ne,h as re,j as ie,k as ae,m as oe,n as se,t as p,vt as ce,w as le,x as ue}from"./scrollbars-jeUqtlMG.js";import{C as m,Yt as de,_n as fe,dn as pe,mn as me,nn as he,on as ge,pn as h,rn as _e}from"./panel-CBwC6A6q.js";var g=fe(me(),1),_=l(),v=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),y=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),b=(e,t)=>e>>>t|e<<32-t;function x(e,t,n,r){for(let e=0;e<16;e++)r[e]=t.getUint32(n+e*4);for(let e=16;e<64;e++){let t=b(r[e-15],7)^b(r[e-15],18)^r[e-15]>>>3,n=b(r[e-2],17)^b(r[e-2],19)^r[e-2]>>>10;r[e]=r[e-16]+t+r[e-7]+n>>>0}let[i,a,o,s,c,l,u,d]=e;for(let e=0;e<64;e++){let t=b(c,6)^b(c,11)^b(c,25),n=c&l^~c&u,ee=d+t+n+v[e]+r[e]>>>0,f=(b(i,2)^b(i,13)^b(i,22))+(i&a^i&o^a&o)>>>0;d=u,u=l,l=c,c=s+ee>>>0,s=o,o=a,a=i,i=ee+f>>>0}e[0]=e[0]+i>>>0,e[1]=e[1]+a>>>0,e[2]=e[2]+o>>>0,e[3]=e[3]+s>>>0,e[4]=e[4]+c>>>0,e[5]=e[5]+l>>>0,e[6]=e[6]+u>>>0,e[7]=e[7]+d>>>0}function S(e){let t=e.length*8,n=e.length+9+63>>6<<6,r=new Uint8Array(n);r.set(e),r[e.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Math.floor(t/4294967296)),i.setUint32(n-4,t>>>0);let a=new Uint32Array(y),o=new Uint32Array(64);for(let e=0;e<n;e+=64)x(a,i,e,o);let s=new Uint8Array(32),c=new DataView(s.buffer);for(let e=0;e<8;e++)c.setUint32(e*4,a[e]);return s}function ve(e,t){let n=new Uint8Array(64);n.set(e.length>64?S(e):e);let r=new Uint8Array(64+t.length);for(let e=0;e<64;e++)r[e]=n[e]^54;r.set(t,64);let i=new Uint8Array(96);for(let e=0;e<64;e++)i[e]=n[e]^92;return i.set(S(r),64),S(i)}function C(e){let t=new Uint8Array(64);t.set(e.length>64?S(e):e);let n=new Uint8Array(64),r=new Uint8Array(64);for(let e=0;e<64;e++)n[e]=t[e]^54,r[e]=t[e]^92;return e=>{let t=new Uint8Array(64+e.length);t.set(n),t.set(e,64);let i=S(t),a=new Uint8Array(96);return a.set(r),a.set(i,64),S(a)}}function w(e,t,n){let r=C(new TextEncoder().encode(e)),i=new Uint8Array(t.length+4);i.set(t),i[t.length+3]=1;let a=r(i),o=new Uint8Array(a);for(let e=1;e<n;e++){a=r(a);for(let e=0;e<o.length;e++)o[e]^=a[e]}return o}function T(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function E(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function ye(e,t,n,r){let i=T(t),a;if(r>0)a=w(e,i,r);else{let t=new TextEncoder().encode(e),n=new Uint8Array(i.length+t.length);n.set(i),n.set(t,i.length),a=S(n)}return E(ve(a,T(n)))}var be=[{id:`en`,label:`English`},{id:`ja`,label:`日本語`},{id:`zh-CN`,label:`简体中文`},{id:`zh-TW`,label:`繁體中文`}],D={sharedFolders:`Shared folders`,noShares:`No folders are shared over the web on this device.`,reading:`reading`,empty:`This folder is empty.`,upload:`Upload`,uploading:`Uploading…`,refresh:`Refresh`,up:`Up one folder`,name:`Name`,size:`Size`,modified:`Modified`,footnote:`Click a file to download it. Uploaded files are written into the folder you are viewing.`,showHidden:`Show hidden files`,showSystem:`Show system files`,language:`Language`,download:`Download`,error:`Something went wrong.`,checkingAccess:`Checking access…`,waitingForApproval:`Waiting for approval on the device that shares these folders.`,accessDenied:`This device is not allowed to open the share.`,retryIn:`Try again in {seconds} seconds.`,tryAgain:`Try again`,password:`Share password`,unlock:`Unlock`,wrongPassword:`That password did not match. Try again after the wait.`,accessTitle:`Web share access`,passwordNote:`Enter the share password to open these folders. This device is then remembered.`,view:`View`,close:`Close`,list:`List`,grid:`Grid`,listIconSize:`List icon size`,gridSize:`Grid size`,reset:`Reset`,columns:`Columns`,resetWidths:`Reset`,resetColumnWidths:`Reset column widths`,previewPanel:`Preview panel`,previewUnderTheList:`Show pictures under the list`,global:`Global`,alwaysAppliesToEveryFolder:`Always applies to every folder`,options:`Options`,preview:`Pictures`,folder:`Folder`,file:`File`,type:`Type`,select:`Select`,deselect:`Deselect`,selectAll:`Select all`,selectNone:`Clear selection`,selectedCount:`{count} selected`,downloadSelected:`Download selected ({count})`},O={en:D,ja:{sharedFolders:`共有フォルダー`,noShares:`この端末では Web で共有しているフォルダーがありません。`,reading:`読み込み中…`,empty:`このフォルダーは空です。`,upload:`アップロード`,uploading:`アップロード中…`,refresh:`更新`,up:`上の階層へ`,name:`名前`,size:`サイズ`,modified:`更新日時`,footnote:`ファイルをクリックするとダウンロードします。アップロードしたファイルは表示中のフォルダーに保存されます。`,showHidden:`隠しファイルを表示`,showSystem:`システムファイルを表示`,language:`言語`,download:`ダウンロード`,error:`問題が発生しました。`,checkingAccess:`アクセスを確認しています…`,waitingForApproval:`共有元のデバイスで承認を待っています。`,accessDenied:`このデバイスは共有を開くことを許可されていません。`,retryIn:`{seconds} 秒後にもう一度お試しください。`,tryAgain:`再試行`,password:`共有パスワード`,unlock:`ロック解除`,wrongPassword:`パスワードが一致しません。待ってからもう一度お試しください。`,accessTitle:`Web 共有アクセス`,passwordNote:`これらのフォルダーを開くには共有パスワードを入力してください。このデバイスは記憶されます。`,view:`表示`,close:`閉じる`,list:`リスト`,grid:`グリッド`,listIconSize:`リストのアイコンサイズ`,gridSize:`グリッドのサイズ`,reset:`リセット`,columns:`列`,resetWidths:`リセット`,resetColumnWidths:`列幅をリセット`,previewPanel:`プレビューパネル`,previewUnderTheList:`リストの下に画像を表示`,global:`全体`,alwaysAppliesToEveryFolder:`すべてのフォルダーに適用されます`,options:`オプション`,preview:`画像`,folder:`フォルダー`,file:`ファイル`,type:`種類`,select:`選択`,deselect:`選択を解除`,selectAll:`すべて選択`,selectNone:`選択を解除`,selectedCount:`{count} 件を選択中`,downloadSelected:`選択項目をダウンロード ({count})`},"zh-CN":{sharedFolders:`共享文件夹`,noShares:`此设备没有通过网页共享任何文件夹。`,reading:`读取中…`,empty:`此文件夹是空的。`,upload:`上传`,uploading:`上传中…`,refresh:`刷新`,up:`上一级`,name:`名称`,size:`大小`,modified:`修改时间`,footnote:`点击文件即可下载。上传的文件会写入当前浏览的文件夹。`,showHidden:`显示隐藏文件`,showSystem:`显示系统文件`,language:`语言`,download:`下载`,error:`发生错误。`,checkingAccess:`正在检查访问权限…`,waitingForApproval:`正在等待分享端设备批准。`,accessDenied:`此设备没有打开分享的权限。`,retryIn:`请在 {seconds} 秒后重试。`,tryAgain:`重试`,password:`分享密码`,unlock:`解锁`,wrongPassword:`密码不正确，请等待后再试。`,accessTitle:`Web 分享访问`,passwordNote:`输入分享密码即可打开这些文件夹，稍后会记住此设备。`,view:`视图`,close:`关闭`,list:`列表`,grid:`网格`,listIconSize:`列表图标大小`,gridSize:`网格大小`,reset:`重置`,columns:`列`,resetWidths:`重置`,resetColumnWidths:`重置列宽`,previewPanel:`预览面板`,previewUnderTheList:`在列表下方显示图片`,global:`全局`,alwaysAppliesToEveryFolder:`始终应用于所有文件夹`,options:`选项`,preview:`图片`,folder:`文件夹`,file:`文件`,type:`类型`,select:`选择`,deselect:`取消选择`,selectAll:`全选`,selectNone:`取消选择`,selectedCount:`已选取 {count} 项`,downloadSelected:`下载所选 ({count})`},"zh-TW":{sharedFolders:`共享資料夾`,noShares:`此裝置沒有透過網頁分享任何資料夾。`,reading:`讀取中…`,empty:`此資料夾是空的。`,upload:`上傳`,uploading:`上傳中…`,refresh:`重新整理`,up:`上一層`,name:`名稱`,size:`大小`,modified:`修改時間`,footnote:`點擊檔案即可下載。上傳的檔案會寫入目前瀏覽的資料夾。`,showHidden:`顯示隱藏檔案`,showSystem:`顯示系統檔案`,language:`語言`,download:`下載`,error:`發生錯誤。`,checkingAccess:`正在檢查存取權限…`,waitingForApproval:`正在等待分享端裝置核准。`,accessDenied:`此裝置沒有開啟分享的權限。`,retryIn:`請在 {seconds} 秒後重試。`,tryAgain:`重試`,password:`分享密碼`,unlock:`解鎖`,wrongPassword:`密碼不正確，請等待後再試。`,accessTitle:`Web 分享存取`,passwordNote:`輸入分享密碼即可開啟這些資料夾，之後會記住此裝置。`,view:`檢視`,close:`關閉`,list:`清單`,grid:`格狀`,listIconSize:`清單圖示大小`,gridSize:`格狀大小`,reset:`重設`,columns:`欄位`,resetWidths:`重設`,resetColumnWidths:`重設欄寬`,previewPanel:`預覽面板`,previewUnderTheList:`在清單下方顯示圖片`,global:`全域`,alwaysAppliesToEveryFolder:`一律套用到所有資料夾`,options:`選項`,preview:`圖片`,folder:`資料夾`,file:`檔案`,type:`類型`,select:`選取`,deselect:`取消選取`,selectAll:`全選`,selectNone:`取消選取`,selectedCount:`已選取 {count} 項`,downloadSelected:`下載選取 ({count})`}};function xe(){try{let e=localStorage.getItem(`yafm.share.language`);if(e&&e in O)return e}catch{}return Se(navigator.language)}function Se(e){let t=(e??``).toLowerCase();return t.startsWith(`ja`)?`ja`:t.startsWith(`zh`)?t.includes(`tw`)||t.includes(`hk`)||t.includes(`hant`)?`zh-TW`:`zh-CN`:`en`}function Ce(){try{return localStorage.getItem(`yafm.share.language`)!==null}catch{return!1}}function we(e){return O[e]??D}function Te(e){try{localStorage.setItem(`yafm.share.language`,e)}catch{}}function Ee(e){let t=we(e);return _e({always_applies_to_every_folder:t.alwaysAppliesToEveryFolder,close:t.close,columns:t.columns,global:t.global,grid:t.grid,grid_size:t.gridSize,list:t.list,list_icon_size:t.listIconSize,modified:t.modified,options:t.options,preview_panel:t.previewPanel,preview_under_the_list:t.previewUnderTheList,reset:t.reset,reset_column_widths:t.resetColumnWidths,reset_widths:t.resetWidths,size:t.size,type:t.type,view:t.view})}var k=ge(),De=pe`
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
`,A=te.filter(e=>e.id===`type`||e.id===`size`||e.id===`modified`),Oe=[`name`,`type`,`size`,`modified`],j={columns:A.map(e=>e.id),gridSize:120,iconSize:16,mode:`list`,showImages:!1};function ke(e){try{return localStorage.getItem(e)===`1`}catch{return!1}}function Ae(e,t){try{localStorage.setItem(e,t?`1`:`0`)}catch{}}function je(){try{let e=JSON.parse(localStorage.getItem(`yafm.share.view`)??`null`);if(!e)return{...j};let t=A.map(e=>e.id);return{columns:Array.isArray(e.columns)?t.filter(t=>e.columns.includes(t)):[...j.columns],gridSize:typeof e.gridSize==`number`?e.gridSize:j.gridSize,iconSize:typeof e.iconSize==`number`?e.iconSize:j.iconSize,mode:e.mode===`grid`?`grid`:`list`,showImages:e.showImages===!0}}catch{return{...j}}}function Me(e){try{localStorage.setItem(`yafm.share.view`,JSON.stringify(e))}catch{}}function Ne(){let[i,l]=(0,g.useState)(xe),f=we(i),te=(0,g.useMemo)(()=>Ee(i),[i]),[p,fe]=(0,g.useState)(null),pe=de(`system`),[me,ge]=(0,g.useState)([]),[h,_e]=(0,g.useState)(null),[_,v]=(0,g.useState)(null),[y,b]=(0,g.useState)(!0),[x,S]=(0,g.useState)(!1),[ve,C]=(0,g.useState)(null),[w,T]=(0,g.useState)(null),[E,D]=(0,g.useState)(``),[O,Ne]=(0,g.useState)(!1),[ze,F]=(0,g.useState)(!1),[I,Ke]=(0,g.useState)(0),L=(0,g.useRef)(!1),[R,qe]=(0,g.useState)(()=>ke(`yafm.share.hidden`)),[z,Zt]=(0,g.useState)(()=>ke(`yafm.share.system`)),[V,Qt]=(0,g.useState)(je),[H,U]=(0,g.useState)(()=>new Set),W=(0,g.useRef)(null),[G,$t]=(0,g.useState)(()=>{try{let e=JSON.parse(localStorage.getItem(`yafm.share.sort`)??`null`);if(e&&Oe.includes(e.column))return e}catch{}return{column:`name`,descending:!1}}),K=(0,g.useRef)(null);(0,g.useEffect)(()=>{document.documentElement.lang=i},[i]),(0,g.useEffect)(()=>{p&&ee(p.accent,p.secondary,pe)},[p,pe]);let en=async()=>{try{let e=await M(`/api/config`);fe(e),document.title=`${e.device} · ${e.app}`,!Ce()&&e.language&&l(Se(e.language))}catch{}try{let e=await M(`/api/shares`);ge(e.shares),_e(t=>t??e.shares[0]?.id??null),e.shares.length===0&&b(!1)}catch(e){b(!1),C(ne(e))}},q=async()=>{try{let e=await M(`/api/access/state`);return T(e),e}catch{return null}};(0,g.useEffect)(()=>{(async()=>{(await q())?.state===`allowed`?(L.current=!0,await en()):b(!1)})()},[]),(0,g.useEffect)(()=>{if(w){if(w.state===`pending`){let e=window.setInterval(()=>void q(),2e3);return()=>window.clearInterval(e)}if(w.state===`denied`){Ke(w.retryAfter??0);let e=window.setInterval(()=>Ke(e=>Math.max(0,e-1)),1e3);return()=>window.clearInterval(e)}w.state===`password`&&F(!1),w.state===`allowed`&&!L.current&&(L.current=!0,en())}},[w?.state,w?.retryAfter]);let tn=async e=>{if(e.preventDefault(),w?.salt&&w.nonce&&!O&&E.length!==0){Ne(!0),F(!1),await new Promise(e=>requestAnimationFrame(()=>e(null)));try{let e=new URLSearchParams({nonce:w.nonce,proof:ye(E,w.salt,w.nonce,w.iterations??0)}),t=await(await fetch(`/api/access/password`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:e})).json();D(``),T(t),t.state!==`allowed`&&F(!0)}catch{F(!0)}finally{Ne(!1)}}},J=async(e,t,n=R,r=z)=>{b(!0),C(null),U(new Set),W.current=null;try{let i=await M(`/api/browse/${encodeURIComponent(e)}?path=${encodeURIComponent(t)}&hidden=${+!!n}&system=${+!!r}`);v(i)}catch(e){C(ne(e)),v(null)}finally{b(!1)}};(0,g.useEffect)(()=>{h&&J(h,``)},[h]);let nn=e=>{_e(e),v(null)},rn=e=>{qe(e),Ae(`yafm.share.hidden`,e),h&&J(h,_?.path??``,e,z)},an=e=>{Zt(e),Ae(`yafm.share.system`,e),h&&J(h,_?.path??``,R,e)},on=e=>{let t=G.column===e?{column:e,descending:!G.descending}:{column:e,descending:!1};$t(t);try{localStorage.setItem(`yafm.share.sort`,JSON.stringify(t))}catch{}},sn=e=>{let t={...V,...e};Qt(t),Me(t)},Y=(0,g.useMemo)(()=>{let e=[..._?.entries??[]],t=G.descending?-1:1;return e.sort((e,n)=>e.isDirectory===n.isDirectory?(G.column===`name`?e.name.localeCompare(n.name,void 0,{numeric:!0,sensitivity:`base`}):G.column===`type`?P(e.name).localeCompare(P(n.name)):G.column===`size`?e.size-n.size:e.modified-n.modified)*t:e.isDirectory?-1:1)},[_,G]),X=(0,g.useMemo)(()=>Y.map(e=>e.path),[Y]),cn=(e,t)=>{let n=e.ctrlKey||e.metaKey;if(e.shiftKey&&W.current!==null){let e=X.indexOf(W.current),r=X.indexOf(t);if(e>=0&&r>=0){let t=n?new Set(H):new Set;for(let n=Math.min(e,r);n<=Math.max(e,r);n++)t.add(X[n]);U(t);return}}if(n){let e=new Set(H);e.delete(t)||e.add(t),W.current=t,U(e)}else W.current=t,U(new Set([t]))},ln=e=>{let t=new Set(H);t.delete(e)||t.add(e),U(t)},Z=(0,g.useMemo)(()=>Y.filter(e=>H.has(e.path)),[Y,H]),Q=Y.length>0&&Z.length===Y.length,un=()=>{W.current=null,U(Q?new Set:new Set(X))},dn=async e=>{if(h&&e&&e.length!==0){S(!0),C(null);try{let t=new FormData;for(let n of e)t.append(`files`,n);let n=await fetch(`/api/upload/${encodeURIComponent(h)}?path=${encodeURIComponent(_?.path??``)}`,{method:`POST`,body:t});if(!n.ok)throw Error(await Pe(n));await J(h,_?.path??``)}catch(e){C(ne(e))}finally{S(!1),K.current&&(K.current.value=``)}}},fn=()=>{if(!h||Z.length===0)return;let e=new URLSearchParams({path:_?.path??``});for(let t of Z)e.append(`name`,t.name);Fe(`/api/download/${encodeURIComponent(h)}?${e.toString()}`)},pn=e=>{h&&(e.isDirectory?J(h,e.path):Fe(N(h,e.path)))},mn=_?.path??``,$=mn.split(`/`).filter(Boolean),hn=(0,g.useMemo)(()=>A.filter(e=>V.columns.includes(e.id)),[V.columns]),gn=`minmax(160px, 1fr) ${hn.map(e=>`${e.width}px`).join(` `)}`.trim(),_n=Math.max(40,V.iconSize+20),vn=(0,g.useMemo)(()=>Y.filter(e=>!e.isDirectory&&Ie(e.name)),[Y]),yn=(0,g.useMemo)(()=>({columns:V.columns,gridSize:V.gridSize,iconSize:V.iconSize,mode:V.mode,sort:G.column,sortDescending:G.descending}),[V,G]),bn=e=>G.column===e?G.descending?` ↓`:` ↑`:``;if(w?.state!==`allowed`)return(0,k.jsxs)(st,{children:[(0,k.jsx)(De,{}),(0,k.jsx)(Qe,{children:(0,k.jsxs)($e,{children:[(0,k.jsx)(pt,{children:(0,k.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,k.jsxs)(et,{children:[(0,k.jsx)(He,{size:15}),f.accessTitle]}),!w&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(B,{children:f.checkingAccess}),(0,k.jsx)(at,{onClick:()=>void q(),children:f.tryAgain})]}),w?.state===`pending`&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(B,{children:f.waitingForApproval}),(0,k.jsx)(tt,{children:w.device??``})]}),w?.state===`denied`&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(B,{children:ze?f.wrongPassword:f.accessDenied}),(0,k.jsx)(B,{children:f.retryIn.replace(`{seconds}`,String(I))}),(0,k.jsx)(at,{disabled:I>0,onClick:()=>void q(),children:f.tryAgain})]}),w?.state===`password`&&(0,k.jsxs)(nt,{onSubmit:e=>void tn(e),children:[(0,k.jsx)(B,{children:f.passwordNote}),(0,k.jsx)(rt,{htmlFor:`share-password`,children:f.password}),(0,k.jsx)(it,{autoFocus:!0,id:`share-password`,onChange:e=>D(e.target.value),type:`password`,value:E}),(0,k.jsx)(at,{disabled:O||E.length===0,type:`submit`,children:O?f.checkingAccess:f.unlock}),ze&&(0,k.jsx)(ot,{children:f.wrongPassword})]})]})})]});let xn=y&&!_?(0,k.jsx)(Yt,{children:f.reading}):Y.length===0?(0,k.jsx)(Yt,{children:y?f.reading:f.empty}):null;return(0,k.jsx)(he.Provider,{value:te,children:(0,k.jsxs)(st,{children:[(0,k.jsx)(De,{}),(0,k.jsxs)(ct,{children:[(0,k.jsxs)(lt,{children:[(0,k.jsxs)(ft,{children:[(0,k.jsx)(pt,{children:(0,k.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,k.jsxs)(mt,{children:[(0,k.jsx)(`h1`,{children:p?.device??f.sharedFolders}),(0,k.jsxs)(`span`,{children:[p?.app??`Yet Another File Manager`,p?.version?` · v${p.version}`:``]})]})]}),(0,k.jsx)(ut,{children:(0,k.jsx)(dt,{children:(0,k.jsx)(r,{icon:(0,k.jsx)(Ue,{size:14}),onChange:e=>{let t=e;l(t),Te(t)},options:be.map(e=>({label:e.label,value:e.id})),tooltip:`${f.language}: ${be.find(e=>e.id===i)?.label??i}`,value:i})})})]}),(0,k.jsx)(ht,{children:me.map(e=>(0,k.jsxs)(gt,{$active:e.id===h,onClick:()=>nn(e.id),type:`button`,children:[(0,k.jsx)(Be,{size:13}),e.name]},e.id))})]}),(0,k.jsxs)(_t,{children:[ve&&(0,k.jsx)(vt,{children:ve}),me.length===0?(0,k.jsx)(Yt,{children:f.noShares}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(yt,{children:[(0,k.jsxs)(bt,{children:[(0,k.jsx)(Ct,{onClick:()=>h&&void J(h,``),type:`button`,children:_?.name??f.sharedFolders}),$.map((e,t)=>(0,k.jsxs)(xt,{children:[(0,k.jsx)(St,{children:`/`}),(0,k.jsx)(Ct,{$last:t===$.length-1,onClick:()=>h&&void J(h,$.slice(0,t+1).join(`/`)),type:`button`,children:e})]},`${e}-${t}`))]}),(0,k.jsxs)(wt,{children:[(0,k.jsxs)(Tt,{title:f.showHidden,children:[(0,k.jsx)(We,{size:13}),(0,k.jsx)(`input`,{checked:R,onChange:e=>rn(e.currentTarget.checked),type:`checkbox`}),f.showHidden]}),(0,k.jsxs)(Tt,{title:f.showSystem,children:[(0,k.jsx)(Ge,{size:13}),(0,k.jsx)(`input`,{checked:z,onChange:e=>an(e.currentTarget.checked),type:`checkbox`}),f.showSystem]}),mn.length>0&&(0,k.jsx)(Et,{onClick:()=>h&&void J(h,$.slice(0,-1).join(`/`)),title:f.up,type:`button`,children:(0,k.jsx)(Ze,{size:15})}),(0,k.jsx)(Et,{disabled:y,onClick:()=>h&&void J(h,mn),title:f.refresh,type:`button`,children:(0,k.jsx)(Je,{size:15})}),(0,k.jsx)(kt,{children:(0,k.jsx)(se,{columnList:A,columns:V.columns,defaults:{gridSize:j.gridSize,iconSize:j.iconSize},global:!1,onChange:sn,onColumns:e=>sn({columns:e}),onShowImages:e=>sn({showImages:e}),resetWidths:!1,showImages:V.showImages,view:yn})}),(0,k.jsxs)(Dt,{disabled:x||!_,onClick:()=>K.current?.click(),title:f.upload,type:`button`,children:[(0,k.jsx)(Ye,{size:14}),x?f.uploading:f.upload]}),(0,k.jsx)(`input`,{hidden:!0,multiple:!0,onChange:e=>void dn(e.currentTarget.files),ref:K,type:`file`}),Z.length>0&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Ot,{children:f.selectedCount.replace(`{count}`,String(Z.length))}),(0,k.jsxs)(At,{onClick:fn,type:`button`,children:[(0,k.jsx)(Xe,{size:14}),f.downloadSelected.replace(`{count}`,String(Z.length))]})]})]})]}),V.mode===`list`?(0,k.jsx)(jt,{children:xn??(0,k.jsx)(Mt,{children:(0,k.jsxs)(Nt,{children:[(0,k.jsxs)(Pt,{style:{gridTemplateColumns:gn},children:[(0,k.jsxs)(Ft,{children:[(0,k.jsx)(ue,{$checked:Q,$partial:Z.length>0&&!Q,"aria-label":Q?f.selectNone:f.selectAll,onClick:e=>{e.stopPropagation(),un()},title:Q?f.selectNone:f.selectAll,type:`button`,children:Q?(0,k.jsx)(m,{size:10}):Z.length>0?(0,k.jsx)(oe,{}):null}),(0,k.jsxs)(It,{onClick:()=>on(`name`),type:`button`,children:[f.name,bn(`name`)]})]}),hn.map(e=>(0,k.jsxs)(It,{onClick:()=>on(e.id),type:`button`,children:[Le(e.id,f),bn(e.id)]},e.id))]}),(0,k.jsx)(Lt,{children:Y.map(e=>(0,k.jsxs)(Rt,{$height:_n,$selected:H.has(e.path),onClick:t=>cn(t,e.path),style:{gridTemplateColumns:gn},children:[(0,k.jsxs)(zt,{children:[(0,k.jsx)(u,{$checked:H.has(e.path),"aria-label":H.has(e.path)?f.deselect:f.select,onClick:t=>{t.stopPropagation(),ln(e.path)},title:H.has(e.path)?f.deselect:f.select,type:`button`,children:H.has(e.path)&&(0,k.jsx)(m,{size:10})}),e.isDirectory?(0,k.jsxs)(Kt,{onClick:()=>h&&void J(h,e.path),type:`button`,children:[(0,k.jsx)(Be,{size:V.iconSize}),(0,k.jsx)(Jt,{children:e.name})]}):(0,k.jsxs)(qt,{download:e.name,href:N(h??``,e.path),onClick:e=>{(e.ctrlKey||e.metaKey||e.shiftKey)&&(e.preventDefault(),e.stopPropagation())},title:`${f.download} ${e.name}`,children:[(0,k.jsx)(Ve,{name:e.name,size:V.iconSize}),(0,k.jsx)(Jt,{children:e.name})]})]}),hn.map(t=>(0,k.jsx)(Bt,{children:Re(e,t.id,f,i)},t.id))]},e.path))})]})})}):(0,k.jsxs)(jt,{children:[(0,k.jsxs)(Vt,{children:[(0,k.jsx)(ue,{$checked:Q,$partial:Z.length>0&&!Q,"aria-label":Q?f.selectNone:f.selectAll,onClick:e=>{e.stopPropagation(),un()},title:Q?f.selectNone:f.selectAll,type:`button`,children:Q?(0,k.jsx)(m,{size:10}):Z.length>0?(0,k.jsx)(oe,{}):null}),(0,k.jsx)(Ht,{children:f.selectedCount.replace(`{count}`,String(Z.length))}),(0,k.jsx)(Ut,{children:Oe.map(e=>(0,k.jsxs)(Wt,{$active:G.column===e,onClick:()=>on(e),type:`button`,children:[Le(e,f),bn(e)]},e))})]}),xn??(0,k.jsx)(re,{children:(0,k.jsx)(o,{$size:V.gridSize,children:Y.map(n=>(0,k.jsxs)(t,{$dim:!1,$current:!1,$image:!1,$selected:H.has(n.path),onClick:e=>cn(e,n.path),onDoubleClick:()=>pn(n),title:n.name,children:[(0,k.jsx)(Gt,{$checked:H.has(n.path),"aria-label":H.has(n.path)?f.deselect:f.select,onClick:e=>{e.stopPropagation(),ln(n.path)},title:H.has(n.path)?f.deselect:f.select,type:`button`,children:H.has(n.path)&&(0,k.jsx)(m,{size:10})}),(0,k.jsx)(e,{children:(0,k.jsx)(ae,{children:n.isDirectory?(0,k.jsx)(Be,{size:c(V.gridSize)}):(0,k.jsx)(Ve,{name:n.name,size:c(V.gridSize)})})}),(0,k.jsxs)(s,{children:[(0,k.jsx)(a,{children:n.name}),(0,k.jsx)(ie,{children:n.isDirectory?f.folder:ce(n.size)})]})]},n.path))})})]}),V.showImages&&vn.length>0&&(0,k.jsxs)(le,{style:{height:190},children:[(0,k.jsxs)(n,{children:[f.preview,(0,k.jsx)(d,{children:vn.length})]}),(0,k.jsx)(re,{children:(0,k.jsx)(o,{$size:V.gridSize,children:vn.map(n=>(0,k.jsxs)(t,{$dim:!1,$current:!1,$image:!0,$selected:H.has(n.path),onClick:e=>{cn(e,n.path),e.ctrlKey||e.metaKey||e.shiftKey||Fe(N(h??``,n.path))},title:n.name,children:[(0,k.jsx)(e,{children:(0,k.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,src:N(h??``,n.path)})}),(0,k.jsxs)(s,{children:[(0,k.jsx)(a,{children:n.name}),(0,k.jsx)(ie,{children:ce(n.size)})]})]},n.path))})})]}),(0,k.jsx)(Xt,{children:f.footnote})]})]})]})})}async function M(e){let t=await fetch(e);if(!t.ok)throw Error(await Pe(t));return await t.json()}async function Pe(e){try{return(await e.json()).error??e.statusText}catch{return e.statusText}}function N(e,t){return`/file/${encodeURIComponent(e)}/${t.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`)}`}function Fe(e){let t=document.createElement(`a`);t.download=``,t.href=e,t.rel=`noopener`,document.body.append(t),t.click(),t.remove()}function P(e){let t=e.lastIndexOf(`.`);return t>0&&t<e.length-1?e.slice(t+1).toLowerCase():``}function Ie(e){return f.includes(`.${P(e)}`)}function Le(e,t){switch(e){case`type`:return t.type;case`size`:return t.size;case`modified`:return t.modified;default:return t.name}}function Re(e,t,n,r){return t===`size`?e.isDirectory?`—`:ce(e.size):t===`modified`?ze(e.modified,r):t===`type`?e.isDirectory?n.folder:P(e.name).toUpperCase()||n.file:``}function ze(e,t){if(!e)return`—`;let n=t===`zh-CN`?`zh-CN`:t===`zh-TW`?`zh-TW`:t;return new Intl.DateTimeFormat(n,{dateStyle:`medium`,timeStyle:`short`}).format(new Date(e))}function Be({size:e}){return(0,k.jsx)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:(0,k.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17z`})})}var F={png:`image`,jpg:`image`,jpeg:`image`,gif:`image`,webp:`image`,avif:`image`,bmp:`image`,svg:`image`,tif:`image`,tiff:`image`,ico:`image`,heic:`image`,mp4:`video`,mkv:`video`,webm:`video`,mov:`video`,avi:`video`,wmv:`video`,mp3:`audio`,flac:`audio`,wav:`audio`,ogg:`audio`,m4a:`audio`,aac:`audio`,opus:`audio`,zip:`archive`,"7z":`archive`,rar:`archive`,tar:`archive`,gz:`archive`,xz:`archive`,zst:`archive`,bz2:`archive`,iso:`archive`,txt:`text`,md:`text`,json:`text`,xml:`text`,yml:`text`,yaml:`text`,toml:`text`,ini:`text`,cfg:`text`,csv:`text`,log:`text`,html:`text`,css:`text`,js:`text`,ts:`text`,tsx:`text`,cs:`text`,py:`text`,rs:`text`,go:`text`,java:`text`,kt:`text`};function Ve({name:e,size:t}){let n=F[P(e)];return n===`image`?(0,k.jsx)(I,{size:t}):n===`video`?(0,k.jsx)(Ke,{size:t}):n===`audio`?(0,k.jsx)(L,{size:t}):n===`archive`?(0,k.jsx)(R,{size:t}):n===`text`?(0,k.jsx)(qe,{size:t}):(0,k.jsx)(z,{size:t})}function He({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`rect`,{height:`9`,rx:`2`,width:`14`,x:`5`,y:`11`}),(0,k.jsx)(`path`,{d:`M8 11V8a4 4 0 0 1 8 0v3`})]})}function Ue({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),(0,k.jsx)(`path`,{d:`M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17`})]})}function We({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`path`,{d:`M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2.6`})]})}function Ge({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),(0,k.jsx)(`path`,{d:`M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.6a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4Z`})]})}function I({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`18`,x:`3`,y:`4.5`}),(0,k.jsx)(`circle`,{cx:`8.5`,cy:`9.5`,r:`1.5`}),(0,k.jsx)(`path`,{d:`m4 17 4.5-4.5L12 16l3-3 5 4.5`})]})}function Ke({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`rect`,{height:`14`,rx:`2.5`,width:`18`,x:`3`,y:`5`}),(0,k.jsx)(`path`,{d:`m10 9.5 5 2.5-5 2.5z`})]})}function L({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`path`,{d:`M9 18V6l10-2v12`}),(0,k.jsx)(`circle`,{cx:`6.5`,cy:`18`,r:`2.5`}),(0,k.jsx)(`circle`,{cx:`16.5`,cy:`16`,r:`2.5`})]})}function R({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`16`,x:`4`,y:`4.5`}),(0,k.jsx)(`path`,{d:`M10 4.5v3M14 7.5v3M10 10.5v3M14 13.5v3`}),(0,k.jsx)(`path`,{d:`M9 19.5h6`})]})}function qe({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`path`,{d:`M6 4.5h12v15H6z`}),(0,k.jsx)(`path`,{d:`M9 9h6M9 12.5h6M9 16h4`})]})}function z({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`path`,{d:`M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6 3.5Z`}),(0,k.jsx)(`path`,{d:`M14 3.5V8h4`})]})}function Je({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 6.7`}),(0,k.jsx)(`path`,{d:`M20 4v7h-7`})]})}function Ye({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`path`,{d:`M12 16V4`}),(0,k.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,k.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function Xe({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`path`,{d:`M12 4v12`}),(0,k.jsx)(`path`,{d:`m7 11 5 5 5-5`}),(0,k.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function Ze({size:e}){return(0,k.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,k.jsx)(`path`,{d:`M12 19V5`}),(0,k.jsx)(`path`,{d:`m6 11 6-6 6 6`})]})}var Qe=h.div`
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 24px;
`,$e=h.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(400px, 100%);
    padding: 26px;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: rgba(var(--bg-rgb), 0.94);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
`,et=h.h1`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
`,B=h.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
`,tt=h.span`
    color: var(--text-secondary);
    font-size: 12px;
`,nt=h.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
`,rt=h.label`
    color: var(--text-muted);
    font-size: 12px;
`,it=h.input`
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
`,at=h.button`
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
`,ot=h.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
`,st=h.div`
    min-height: 100vh;
    padding: 28px clamp(16px, 4vw, 48px) 48px;
    background: radial-gradient(1100px 620px at 8% -12%, rgba(var(--accent-secondary-rgb), 0.14), transparent 62%),
    radial-gradient(900px 520px at 108% 16%, rgba(var(--accent-rgb), 0.10), transparent 58%),
    linear-gradient(180deg, var(--bg-primary), var(--bg-media));
`,ct=h.header`
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-width: 1180px;
    margin: 0 auto 22px;
`,lt=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
`,ut=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
`,dt=h.div`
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
`,ft=h.div`
    display: flex;
    align-items: center;
    gap: 14px;
`,pt=h.span`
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
`,mt=h.div`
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
`,ht=h.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
`,gt=h.button`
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
`,_t=h.main`
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 1180px;
    margin: 0 auto;
`,vt=h.div`
    padding: 12px 14px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-md);
    background: rgba(239, 68, 68, 0.12);
    color: #fecaca;
    font-size: 12.5px;
    overflow-wrap: anywhere;
`,yt=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
`,bt=h.div`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    flex-wrap: wrap;
`,xt=h.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
`,St=h.span`
    color: var(--text-muted);
    font-size: 12px;
`,Ct=h.button`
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
`,wt=h.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
`,Tt=h.label`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: rgba(var(--bg-rgb), 0.42);
    color: var(--text-muted);
    font-size: 11px;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-secondary);
    }

    input {
        width: 13px;
        height: 13px;
        accent-color: var(--accent-primary);
        cursor: pointer;
    }
`,Et=h.button`
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: rgba(var(--bg-rgb), 0.45);
    color: var(--text-secondary);
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,Dt=h.button`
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
`,Ot=h.span`
    color: var(--text-secondary);
    font-size: 11.5px;
    white-space: nowrap;
`,kt=h.div`
    display: flex;
    height: 34px;
`,At=h(i)`
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 34px;
    padding: 0 14px;
    white-space: nowrap;
`,jt=h.section`
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.55);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(10px);
`,Mt=h.div`
    overflow-x: auto;
`,Nt=h.div`
    min-width: 460px;
`,Pt=h.div`
    display: grid;
    gap: 16px;
    align-items: center;
    padding: 10px 22px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`,Ft=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
`,It=h.button`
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
`,Lt=h.div`
    padding: 8px 10px 14px;
`,Rt=h.div`
    display: grid;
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
`,zt=h.div`
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
`,Bt=h.span`
    overflow: hidden;
    font-family: var(--font-sans);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vt=h.div`
    display: flex;
    align-items: center;
    gap: 9px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-bottom: 1px solid var(--border-color);
`,Ht=h.span`
    color: var(--text-muted);
    font-size: 11px;
`,Ut=h.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    flex-wrap: wrap;
`,Wt=h.button`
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
`,Gt=h(u)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,Kt=h.button`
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
`,qt=h.a`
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
`,Jt=h.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Yt=h.div`
    padding: 42px 20px;
    color: var(--text-muted);
    font-size: 13px;
    text-align: center;
`,Xt=h.p`
    margin: 2px 2px 0;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.55;
`;p();var Zt=document.getElementById(`share-root`);Zt&&(0,_.createRoot)(Zt).render((0,k.jsx)(g.StrictMode,{children:(0,k.jsx)(Ne,{})}));