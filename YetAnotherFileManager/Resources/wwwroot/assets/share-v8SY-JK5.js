import{L as e,_ as t,h as n,i as r,t as i}from"./scrollbars-D6wAuWGF.js";import{A as a,C as o,O as s,P as c,j as l,m as u}from"./dist-CYaT4qoF.js";var d=c(l(),1),f=e(),p=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),m=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),h=(e,t)=>e>>>t|e<<32-t;function g(e,t,n,r){for(let e=0;e<16;e++)r[e]=t.getUint32(n+e*4);for(let e=16;e<64;e++){let t=h(r[e-15],7)^h(r[e-15],18)^r[e-15]>>>3,n=h(r[e-2],17)^h(r[e-2],19)^r[e-2]>>>10;r[e]=r[e-16]+t+r[e-7]+n>>>0}let[i,a,o,s,c,l,u,d]=e;for(let e=0;e<64;e++){let t=h(c,6)^h(c,11)^h(c,25),n=c&l^~c&u,f=d+t+n+p[e]+r[e]>>>0,m=(h(i,2)^h(i,13)^h(i,22))+(i&a^i&o^a&o)>>>0;d=u,u=l,l=c,c=s+f>>>0,s=o,o=a,a=i,i=f+m>>>0}e[0]=e[0]+i>>>0,e[1]=e[1]+a>>>0,e[2]=e[2]+o>>>0,e[3]=e[3]+s>>>0,e[4]=e[4]+c>>>0,e[5]=e[5]+l>>>0,e[6]=e[6]+u>>>0,e[7]=e[7]+d>>>0}function _(e){let t=e.length*8,n=e.length+9+63>>6<<6,r=new Uint8Array(n);r.set(e),r[e.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Math.floor(t/4294967296)),i.setUint32(n-4,t>>>0);let a=new Uint32Array(m),o=new Uint32Array(64);for(let e=0;e<n;e+=64)g(a,i,e,o);let s=new Uint8Array(32),c=new DataView(s.buffer);for(let e=0;e<8;e++)c.setUint32(e*4,a[e]);return s}function v(e,t){let n=new Uint8Array(64);n.set(e.length>64?_(e):e);let r=new Uint8Array(64+t.length);for(let e=0;e<64;e++)r[e]=n[e]^54;r.set(t,64);let i=new Uint8Array(96);for(let e=0;e<64;e++)i[e]=n[e]^92;return i.set(_(r),64),_(i)}function y(e){let t=new Uint8Array(64);t.set(e.length>64?_(e):e);let n=new Uint8Array(64),r=new Uint8Array(64);for(let e=0;e<64;e++)n[e]=t[e]^54,r[e]=t[e]^92;return e=>{let t=new Uint8Array(64+e.length);t.set(n),t.set(e,64);let i=_(t),a=new Uint8Array(96);return a.set(r),a.set(i,64),_(a)}}function b(e,t,n){let r=y(new TextEncoder().encode(e)),i=new Uint8Array(t.length+4);i.set(t),i[t.length+3]=1;let a=r(i),o=new Uint8Array(a);for(let e=1;e<n;e++){a=r(a);for(let e=0;e<o.length;e++)o[e]^=a[e]}return o}function x(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function S(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function ee(e,t,n,r){let i=x(t),a;if(r>0)a=b(e,i,r);else{let t=new TextEncoder().encode(e),n=new Uint8Array(i.length+t.length);n.set(i),n.set(t,i.length),a=_(n)}return S(v(a,x(n)))}var te=[{id:`en`,label:`English`},{id:`ja`,label:`日本語`},{id:`zh-CN`,label:`简体中文`},{id:`zh-TW`,label:`繁體中文`}],C={sharedFolders:`Shared folders`,noShares:`No folders are shared over the web on this device.`,reading:`reading`,empty:`This folder is empty.`,upload:`Upload`,uploading:`Uploading…`,refresh:`Refresh`,up:`Up one folder`,name:`Name`,size:`Size`,modified:`Modified`,footnote:`Click a file to download it. Uploaded files are written into the folder you are viewing.`,showHidden:`Show hidden files`,showSystem:`Show system files`,language:`Language`,download:`Download`,error:`Something went wrong.`,checkingAccess:`Checking access…`,waitingForApproval:`Waiting for approval on the device that shares these folders.`,accessDenied:`This device is not allowed to open the share.`,retryIn:`Try again in {seconds} seconds.`,tryAgain:`Try again`,password:`Share password`,unlock:`Unlock`,wrongPassword:`That password did not match. Try again after the wait.`,accessTitle:`Web share access`,passwordNote:`Enter the share password to open these folders. This device is then remembered.`},w={en:C,ja:{sharedFolders:`共有フォルダー`,noShares:`この端末では Web で共有しているフォルダーがありません。`,reading:`読み込み中…`,empty:`このフォルダーは空です。`,upload:`アップロード`,uploading:`アップロード中…`,refresh:`更新`,up:`上の階層へ`,name:`名前`,size:`サイズ`,modified:`更新日時`,footnote:`ファイルをクリックするとダウンロードします。アップロードしたファイルは表示中のフォルダーに保存されます。`,showHidden:`隠しファイルを表示`,showSystem:`システムファイルを表示`,language:`言語`,download:`ダウンロード`,error:`問題が発生しました。`,checkingAccess:`アクセスを確認しています…`,waitingForApproval:`共有元のデバイスで承認を待っています。`,accessDenied:`このデバイスは共有を開くことを許可されていません。`,retryIn:`{seconds} 秒後にもう一度お試しください。`,tryAgain:`再試行`,password:`共有パスワード`,unlock:`ロック解除`,wrongPassword:`パスワードが一致しません。待ってからもう一度お試しください。`,accessTitle:`Web 共有アクセス`,passwordNote:`これらのフォルダーを開くには共有パスワードを入力してください。このデバイスは記憶されます。`},"zh-CN":{sharedFolders:`共享文件夹`,noShares:`此设备没有通过网页共享任何文件夹。`,reading:`读取中…`,empty:`此文件夹是空的。`,upload:`上传`,uploading:`上传中…`,refresh:`刷新`,up:`上一级`,name:`名称`,size:`大小`,modified:`修改时间`,footnote:`点击文件即可下载。上传的文件会写入当前浏览的文件夹。`,showHidden:`显示隐藏文件`,showSystem:`显示系统文件`,language:`语言`,download:`下载`,error:`发生错误。`,checkingAccess:`正在检查访问权限…`,waitingForApproval:`正在等待分享端设备批准。`,accessDenied:`此设备没有打开分享的权限。`,retryIn:`请在 {seconds} 秒后重试。`,tryAgain:`重试`,password:`分享密码`,unlock:`解锁`,wrongPassword:`密码不正确，请等待后再试。`,accessTitle:`Web 分享访问`,passwordNote:`输入分享密码即可打开这些文件夹，稍后会记住此设备。`},"zh-TW":{sharedFolders:`共享資料夾`,noShares:`此裝置沒有透過網頁分享任何資料夾。`,reading:`讀取中…`,empty:`此資料夾是空的。`,upload:`上傳`,uploading:`上傳中…`,refresh:`重新整理`,up:`上一層`,name:`名稱`,size:`大小`,modified:`修改時間`,footnote:`點擊檔案即可下載。上傳的檔案會寫入目前瀏覽的資料夾。`,showHidden:`顯示隱藏檔案`,showSystem:`顯示系統檔案`,language:`語言`,download:`下載`,error:`發生錯誤。`,checkingAccess:`正在檢查存取權限…`,waitingForApproval:`正在等待分享端裝置核准。`,accessDenied:`此裝置沒有開啟分享的權限。`,retryIn:`請在 {seconds} 秒後重試。`,tryAgain:`重試`,password:`分享密碼`,unlock:`解鎖`,wrongPassword:`密碼不正確，請等待後再試。`,accessTitle:`Web 分享存取`,passwordNote:`輸入分享密碼即可開啟這些資料夾，之後會記住此裝置。`}};function ne(){try{let e=localStorage.getItem(`yafm.share.language`);if(e&&e in w)return e}catch{}return re(navigator.language)}function re(e){let t=(e??``).toLowerCase();return t.startsWith(`ja`)?`ja`:t.startsWith(`zh`)?t.includes(`tw`)||t.includes(`hk`)||t.includes(`hant`)?`zh-TW`:`zh-CN`:`en`}function ie(){try{return localStorage.getItem(`yafm.share.language`)!==null}catch{return!1}}function ae(e){return w[e]??C}function oe(e){try{localStorage.setItem(`yafm.share.language`,e)}catch{}}var T=o(),E=s`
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
`;function se(e){try{return localStorage.getItem(e)===`1`}catch{return!1}}function D(e,t){try{localStorage.setItem(e,t?`1`:`0`)}catch{}}function O(){let[e,i]=(0,d.useState)(ne),a=ae(e),[o,s]=(0,d.useState)(null),c=u(`system`),[l,f]=(0,d.useState)([]),[p,m]=(0,d.useState)(null),[h,g]=(0,d.useState)(null),[_,v]=(0,d.useState)(!0),[y,b]=(0,d.useState)(!1),[x,S]=(0,d.useState)(null),[C,w]=(0,d.useState)(null),[O,j]=(0,d.useState)(``),[M,N]=(0,d.useState)(!1),[P,F]=(0,d.useState)(!1),[I,L]=(0,d.useState)(0),W=(0,d.useRef)(!1),[G,nt]=(0,d.useState)(()=>se(`yafm.share.hidden`)),[K,rt]=(0,d.useState)(()=>se(`yafm.share.system`)),[q,it]=(0,d.useState)(()=>{try{let e=JSON.parse(localStorage.getItem(`yafm.share.sort`)??`null`);if(e&&[`name`,`size`,`modified`].includes(e.column))return e}catch{}return{column:`name`,descending:!1}}),J=(0,d.useRef)(null);(0,d.useEffect)(()=>{document.documentElement.lang=e},[e]),(0,d.useEffect)(()=>{o&&r(o.accent,o.secondary,c)},[o,c]);let at=async()=>{try{let e=await k(`/api/config`);s(e),document.title=`${e.device} · ${e.app}`,!ie()&&e.language&&i(re(e.language))}catch{}try{let e=await k(`/api/shares`);f(e.shares),m(t=>t??e.shares[0]?.id??null),e.shares.length===0&&v(!1)}catch(e){v(!1),S(n(e))}},Y=async()=>{try{let e=await k(`/api/access/state`);return w(e),e}catch{return null}};(0,d.useEffect)(()=>{(async()=>{(await Y())?.state===`allowed`?(W.current=!0,await at()):v(!1)})()},[]),(0,d.useEffect)(()=>{if(C){if(C.state===`pending`){let e=window.setInterval(()=>void Y(),2e3);return()=>window.clearInterval(e)}if(C.state===`denied`){L(C.retryAfter??0);let e=window.setInterval(()=>L(e=>Math.max(0,e-1)),1e3);return()=>window.clearInterval(e)}C.state===`password`&&F(!1),C.state===`allowed`&&!W.current&&(W.current=!0,at())}},[C?.state,C?.retryAfter]);let ot=async e=>{if(e.preventDefault(),C?.salt&&C.nonce&&!M&&O.length!==0){N(!0),F(!1),await new Promise(e=>requestAnimationFrame(()=>e(null)));try{let e=new URLSearchParams({nonce:C.nonce,proof:ee(O,C.salt,C.nonce,C.iterations??0)}),t=await(await fetch(`/api/access/password`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:e})).json();j(``),w(t),t.state!==`allowed`&&F(!0)}catch{F(!0)}finally{N(!1)}}},X=async(e,t,r=G,i=K)=>{v(!0),S(null);try{let n=await k(`/api/browse/${encodeURIComponent(e)}?path=${encodeURIComponent(t)}&hidden=${+!!r}&system=${+!!i}`);g(n)}catch(e){S(n(e)),g(null)}finally{v(!1)}};(0,d.useEffect)(()=>{p&&X(p,``)},[p]);let st=e=>{m(e),g(null)},ct=e=>{nt(e),D(`yafm.share.hidden`,e),p&&X(p,h?.path??``,e,K)},lt=e=>{rt(e),D(`yafm.share.system`,e),p&&X(p,h?.path??``,G,e)},Z=e=>{let t=q.column===e?{column:e,descending:!q.descending}:{column:e,descending:!1};it(t);try{localStorage.setItem(`yafm.share.sort`,JSON.stringify(t))}catch{}},ut=(0,d.useMemo)(()=>{let e=[...h?.entries??[]],t=q.descending?-1:1;return e.sort((e,n)=>e.isDirectory===n.isDirectory?(q.column===`name`?e.name.localeCompare(n.name,void 0,{numeric:!0,sensitivity:`base`}):q.column===`size`?e.size-n.size:e.modified-n.modified)*t:e.isDirectory?-1:1)},[h,q]),dt=async e=>{if(p&&e&&e.length!==0){b(!0),S(null);try{let t=new FormData;for(let n of e)t.append(`files`,n);let n=await fetch(`/api/upload/${encodeURIComponent(p)}?path=${encodeURIComponent(h?.path??``)}`,{method:`POST`,body:t});if(!n.ok)throw Error(await A(n));await X(p,h?.path??``)}catch(e){S(n(e))}finally{b(!1),J.current&&(J.current.value=``)}}},Q=h?.path??``,$=Q.split(`/`).filter(Boolean);return C?.state===`allowed`?(0,T.jsxs)(B,{children:[(0,T.jsx)(E,{}),(0,T.jsxs)(De,{children:[(0,T.jsxs)(Oe,{children:[(0,T.jsxs)(Me,{children:[(0,T.jsx)(Ne,{children:(0,T.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,T.jsxs)(Pe,{children:[(0,T.jsx)(`h1`,{children:o?.device??a.sharedFolders}),(0,T.jsxs)(`span`,{children:[o?.app??`Yet Another File Manager`,o?.version?` · v${o.version}`:``]})]})]}),(0,T.jsx)(ke,{children:(0,T.jsxs)(Ae,{title:a.language,children:[(0,T.jsx)(pe,{size:14}),(0,T.jsx)(je,{"aria-label":a.language,onChange:e=>{let t=e.target.value;i(t),oe(t)},title:a.language,value:e,children:te.map(e=>(0,T.jsx)(`option`,{value:e.id,children:e.label},e.id))})]})})]}),(0,T.jsx)(Fe,{children:l.map(e=>(0,T.jsxs)(Ie,{$active:e.id===p,onClick:()=>st(e.id),type:`button`,children:[(0,T.jsx)(ue,{size:13}),e.name]},e.id))})]}),(0,T.jsxs)(Le,{children:[x&&(0,T.jsx)(Re,{children:x}),l.length===0?(0,T.jsx)(U,{children:a.noShares}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(ze,{children:[(0,T.jsxs)(Be,{children:[(0,T.jsx)(Ue,{onClick:()=>p&&void X(p,``),type:`button`,children:h?.name??a.sharedFolders}),$.map((e,t)=>(0,T.jsxs)(Ve,{children:[(0,T.jsx)(He,{children:`/`}),(0,T.jsx)(Ue,{$last:t===$.length-1,onClick:()=>p&&void X(p,$.slice(0,t+1).join(`/`)),type:`button`,children:e})]},`${e}-${t}`))]}),(0,T.jsxs)(We,{children:[(0,T.jsxs)(Ge,{title:a.showHidden,children:[(0,T.jsx)(me,{size:13}),(0,T.jsx)(`input`,{checked:G,onChange:e=>ct(e.currentTarget.checked),type:`checkbox`}),a.showHidden]}),(0,T.jsxs)(Ge,{title:a.showSystem,children:[(0,T.jsx)(he,{size:13}),(0,T.jsx)(`input`,{checked:K,onChange:e=>lt(e.currentTarget.checked),type:`checkbox`}),a.showSystem]}),Q.length>0&&(0,T.jsx)(Ke,{onClick:()=>p&&void X(p,$.slice(0,-1).join(`/`)),title:a.up,type:`button`,children:(0,T.jsx)(ve,{size:15})}),(0,T.jsx)(Ke,{disabled:_,onClick:()=>p&&void X(p,Q),title:a.refresh,type:`button`,children:(0,T.jsx)(ge,{size:15})}),(0,T.jsxs)(qe,{disabled:y||!h,onClick:()=>J.current?.click(),title:a.upload,type:`button`,children:[(0,T.jsx)(_e,{size:14}),y?a.uploading:a.upload]}),(0,T.jsx)(`input`,{hidden:!0,multiple:!0,onChange:e=>void dt(e.currentTarget.files),ref:J,type:`file`})]})]}),(0,T.jsxs)(Je,{children:[(0,T.jsx)(Xe,{children:[`name`,`size`,`modified`].map(e=>(0,T.jsxs)(Ze,{$active:q.column===e,onClick:()=>Z(e),type:`button`,children:[e===`name`?a.name:e===`size`?a.size:a.modified,(0,T.jsx)(H,{children:q.column===e?q.descending?`▼`:`▲`:``})]},e))}),_&&!h?(0,T.jsx)(U,{children:a.reading}):ut.length>0?(0,T.jsxs)(Ye,{children:[(0,T.jsx)(`thead`,{children:(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`th`,{children:(0,T.jsxs)(V,{onClick:()=>Z(`name`),type:`button`,children:[a.name,(0,T.jsx)(H,{children:q.column===`name`?q.descending?`▼`:`▲`:``})]})}),(0,T.jsx)(`th`,{children:(0,T.jsxs)(V,{onClick:()=>Z(`size`),type:`button`,children:[a.size,(0,T.jsx)(H,{children:q.column===`size`?q.descending?`▼`:`▲`:``})]})}),(0,T.jsx)(`th`,{children:(0,T.jsxs)(V,{onClick:()=>Z(`modified`),type:`button`,children:[a.modified,(0,T.jsx)(H,{children:q.column===`modified`?q.descending?`▼`:`▲`:``})]})})]})}),(0,T.jsx)(`tbody`,{children:ut.map(n=>(0,T.jsxs)(`tr`,{children:[(0,T.jsx)(`td`,{children:n.isDirectory?(0,T.jsxs)(Qe,{onClick:()=>p&&void X(p,n.path),type:`button`,children:[(0,T.jsx)(ue,{size:16}),(0,T.jsx)(et,{children:n.name})]}):(0,T.jsxs)($e,{href:ce(p??``,n.path),title:`${a.download} ${n.name}`,children:[(0,T.jsx)(de,{name:n.name,size:16}),(0,T.jsx)(et,{children:n.name})]})}),(0,T.jsx)(`td`,{"data-label":a.size,children:n.isDirectory?`—`:t(n.size)}),(0,T.jsx)(`td`,{"data-label":a.modified,children:le(n.modified,e)})]},n.path))})]}):(0,T.jsx)(U,{children:_?a.reading:a.empty})]}),(0,T.jsx)(tt,{children:a.footnote})]})]})]}):(0,T.jsxs)(B,{children:[(0,T.jsx)(E,{}),(0,T.jsx)(ye,{children:(0,T.jsxs)(be,{children:[(0,T.jsx)(Ne,{children:(0,T.jsx)(`img`,{alt:``,src:`/app-icon`})}),(0,T.jsxs)(xe,{children:[(0,T.jsx)(fe,{size:15}),a.accessTitle]}),!C&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(R,{children:a.checkingAccess}),(0,T.jsx)(z,{onClick:()=>void Y(),children:a.tryAgain})]}),C?.state===`pending`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(R,{children:a.waitingForApproval}),(0,T.jsx)(Se,{children:C.device??``})]}),C?.state===`denied`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(R,{children:P?a.wrongPassword:a.accessDenied}),(0,T.jsx)(R,{children:a.retryIn.replace(`{seconds}`,String(I))}),(0,T.jsx)(z,{disabled:I>0,onClick:()=>void Y(),children:a.tryAgain})]}),C?.state===`password`&&(0,T.jsxs)(Ce,{onSubmit:e=>void ot(e),children:[(0,T.jsx)(R,{children:a.passwordNote}),(0,T.jsx)(we,{htmlFor:`share-password`,children:a.password}),(0,T.jsx)(Te,{autoFocus:!0,id:`share-password`,onChange:e=>j(e.target.value),type:`password`,value:O}),(0,T.jsx)(z,{disabled:M||O.length===0,type:`submit`,children:M?a.checkingAccess:a.unlock}),P&&(0,T.jsx)(Ee,{children:a.wrongPassword})]})]})})]})}async function k(e){let t=await fetch(e);if(!t.ok)throw Error(await A(t));return await t.json()}async function A(e){try{return(await e.json()).error??e.statusText}catch{return e.statusText}}function ce(e,t){return`/file/${encodeURIComponent(e)}/${t.split(`/`).filter(Boolean).map(encodeURIComponent).join(`/`)}`}function le(e,t){if(!e)return`—`;let n=t===`zh-CN`?`zh-CN`:t===`zh-TW`?`zh-TW`:t;return new Intl.DateTimeFormat(n,{dateStyle:`medium`,timeStyle:`short`}).format(new Date(e))}function ue({size:e}){return(0,T.jsx)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:(0,T.jsx)(`path`,{d:`M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17z`})})}var j={png:`image`,jpg:`image`,jpeg:`image`,gif:`image`,webp:`image`,avif:`image`,bmp:`image`,svg:`image`,tif:`image`,tiff:`image`,ico:`image`,heic:`image`,mp4:`video`,mkv:`video`,webm:`video`,mov:`video`,avi:`video`,wmv:`video`,mp3:`audio`,flac:`audio`,wav:`audio`,ogg:`audio`,m4a:`audio`,aac:`audio`,opus:`audio`,zip:`archive`,"7z":`archive`,rar:`archive`,tar:`archive`,gz:`archive`,xz:`archive`,zst:`archive`,bz2:`archive`,iso:`archive`,txt:`text`,md:`text`,json:`text`,xml:`text`,yml:`text`,yaml:`text`,toml:`text`,ini:`text`,cfg:`text`,csv:`text`,log:`text`,html:`text`,css:`text`,js:`text`,ts:`text`,tsx:`text`,cs:`text`,py:`text`,rs:`text`,go:`text`,java:`text`,kt:`text`};function de({name:e,size:t}){let n=j[e.includes(`.`)?e.split(`.`).pop().toLowerCase():``];return n===`image`?(0,T.jsx)(M,{size:t}):n===`video`?(0,T.jsx)(N,{size:t}):n===`audio`?(0,T.jsx)(P,{size:t}):n===`archive`?(0,T.jsx)(F,{size:t}):n===`text`?(0,T.jsx)(I,{size:t}):(0,T.jsx)(L,{size:t})}function fe({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`rect`,{height:`9`,rx:`2`,width:`14`,x:`5`,y:`11`}),(0,T.jsx)(`path`,{d:`M8 11V8a4 4 0 0 1 8 0v3`})]})}function pe({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),(0,T.jsx)(`path`,{d:`M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17`})]})}function me({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`path`,{d:`M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z`}),(0,T.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2.6`})]})}function he({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),(0,T.jsx)(`path`,{d:`M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.6a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4Z`})]})}function M({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`18`,x:`3`,y:`4.5`}),(0,T.jsx)(`circle`,{cx:`8.5`,cy:`9.5`,r:`1.5`}),(0,T.jsx)(`path`,{d:`m4 17 4.5-4.5L12 16l3-3 5 4.5`})]})}function N({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`rect`,{height:`14`,rx:`2.5`,width:`18`,x:`3`,y:`5`}),(0,T.jsx)(`path`,{d:`m10 9.5 5 2.5-5 2.5z`})]})}function P({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`path`,{d:`M9 18V6l10-2v12`}),(0,T.jsx)(`circle`,{cx:`6.5`,cy:`18`,r:`2.5`}),(0,T.jsx)(`circle`,{cx:`16.5`,cy:`16`,r:`2.5`})]})}function F({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`rect`,{height:`15`,rx:`2.5`,width:`16`,x:`4`,y:`4.5`}),(0,T.jsx)(`path`,{d:`M10 4.5v3M14 7.5v3M10 10.5v3M14 13.5v3`}),(0,T.jsx)(`path`,{d:`M9 19.5h6`})]})}function I({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`path`,{d:`M6 4.5h12v15H6z`}),(0,T.jsx)(`path`,{d:`M9 9h6M9 12.5h6M9 16h4`})]})}function L({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`path`,{d:`M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6 3.5Z`}),(0,T.jsx)(`path`,{d:`M14 3.5V8h4`})]})}function ge({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`path`,{d:`M20 11a8 8 0 1 0-2.3 6.7`}),(0,T.jsx)(`path`,{d:`M20 4v7h-7`})]})}function _e({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`path`,{d:`M12 16V4`}),(0,T.jsx)(`path`,{d:`m7 9 5-5 5 5`}),(0,T.jsx)(`path`,{d:`M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3`})]})}function ve({size:e}){return(0,T.jsxs)(`svg`,{fill:`none`,height:e,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`,viewBox:`0 0 24 24`,width:e,children:[(0,T.jsx)(`path`,{d:`M12 19V5`}),(0,T.jsx)(`path`,{d:`m6 11 6-6 6 6`})]})}var ye=a.div`
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 24px;
`,be=a.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(400px, 100%);
    padding: 26px;
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: rgba(var(--bg-rgb), 0.94);
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
`,xe=a.h1`
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
`,R=a.p`
    margin: 0;
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
`,Se=a.span`
    color: var(--text-secondary);
    font-size: 12px;
`,Ce=a.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 4px;
`,we=a.label`
    color: var(--text-muted);
    font-size: 12px;
`,Te=a.input`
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
`,z=a.button`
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
`,Ee=a.p`
    margin: 0;
    color: var(--danger);
    font-size: 12px;
`,B=a.div`
    min-height: 100vh;
    padding: 28px clamp(16px, 4vw, 48px) 48px;
    background: radial-gradient(1100px 620px at 8% -12%, rgba(var(--accent-secondary-rgb), 0.14), transparent 62%),
    radial-gradient(900px 520px at 108% 16%, rgba(var(--accent-rgb), 0.10), transparent 58%),
    linear-gradient(180deg, var(--bg-primary), var(--bg-media));
`,De=a.header`
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-width: 1180px;
    margin: 0 auto 22px;
`,Oe=a.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-wrap: wrap;
`,ke=a.div`
    display: flex;
    align-items: center;
    gap: 8px;
`,Ae=a.label`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding-left: 9px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: rgba(var(--bg-rgb), 0.5);
    color: var(--text-muted);

    &:hover,
    &:focus-within {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    select {
        height: auto;
        padding: 0 9px 0 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        color: inherit;
        font-size: 12px;
        cursor: pointer;

        &:focus {
            outline: none;
        }
    }
`,je=a.select`
    height: 32px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: 9px;
    background: rgba(var(--bg-rgb), 0.5);
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover,
    &:focus {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
        outline: none;
    }
`,Me=a.div`
    display: flex;
    align-items: center;
    gap: 14px;
`,Ne=a.span`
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
`,Pe=a.div`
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
`,Fe=a.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
`,Ie=a.button`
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
`,Le=a.main`
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 1180px;
    margin: 0 auto;
`,Re=a.div`
    padding: 12px 14px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-md);
    background: rgba(239, 68, 68, 0.12);
    color: #fecaca;
    font-size: 12.5px;
    overflow-wrap: anywhere;
`,ze=a.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
`,Be=a.div`
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    flex-wrap: wrap;
`,Ve=a.span`
    display: inline-flex;
    align-items: center;
    gap: 4px;
`,He=a.span`
    color: var(--text-muted);
    font-size: 12px;
`,Ue=a.button`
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
`,We=a.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
`,Ge=a.label`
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
`,Ke=a.button`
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
`,qe=a.button`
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
`,Je=a.section`
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: rgba(var(--bg-rgb), 0.55);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(10px);
`,Ye=a.table`
    width: 100%;
    border-collapse: collapse;

    th {
        padding: 11px 16px;
        border-bottom: 1px solid var(--border-color);
        color: var(--text-muted);
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-align: left;
        text-transform: uppercase;
    }

    td {
        padding: 10px 16px;
        border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.10);
        color: var(--text-secondary);
        font-size: 12.5px;
        vertical-align: middle;
    }

    tr:last-child td {
        border-bottom: 0;
    }

    tr:hover td {
        background: rgba(var(--accent-rgb), 0.05);
    }

    td:nth-child(2),
    td:nth-child(3) {
        width: 1%;
        color: var(--text-muted);
        font-family: var(--font-mono);
        font-size: 10px;
        white-space: nowrap;
    }

    @media (max-width: 680px) {
        thead {
            display: none;
        }

        table,
        tbody {
            display: block;
            width: 100%;
        }

        /* A row becomes a line: the name on its own, then what the table header used to say. */
        tr {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            gap: 3px 16px;
            width: auto;
            padding: 10px 14px;
            border-top: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.10);
        }

        tr:first-child {
            border-top: 0;
        }

        tr:hover td {
            background: transparent;
        }

        td {
            display: block;
            padding: 0;
            border: 0;
        }

        td:first-child {
            flex: 1 1 100%;
            min-width: 0;
        }

        td:nth-child(2),
        td:nth-child(3) {
            display: inline-block;
            flex: 0 0 auto;
            width: auto;
            white-space: nowrap;
        }

        td:nth-child(2)::before,
        td:nth-child(3)::before {
            content: attr(data-label) " ";
            color: var(--text-muted);
            font-family: var(--font-sans, inherit);
        }
    }
`,Xe=a.div`
    display: none;
    gap: 8px;
    padding: 10px 12px;
    border-bottom: 1px solid rgba(var(--border-rgb, 148, 163, 184), 0.10);

    @media (max-width: 680px) {
        display: flex;
        flex-wrap: wrap;
    }
`,Ze=a.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 12px;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11.5px;
    cursor: pointer;
`,V=a.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
    }
`,H=a.span`
    color: var(--accent-primary);
    font-size: 8px;
`,Qe=a.button`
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
`,$e=a.a`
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
`,et=a.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,U=a.div`
    padding: 42px 20px;
    color: var(--text-muted);
    font-size: 13px;
    text-align: center;
`,tt=a.p`
    margin: 2px 2px 0;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.55;
`;i();var W=document.getElementById(`share-root`);W&&(0,f.createRoot)(W).render((0,T.jsx)(d.StrictMode,{children:(0,T.jsx)(O,{})}));