import{C as e,W as t,Yt as n,Zt as r,_ as i,_n as a,an as ee,en as te,g as ne,h as re,j as ie,ln as o,mn as ae,on as s,ot as oe,p as c,pn as l,r as se,u as ce,vt as u,xt as le}from"./panel-CBwC6A6q.js";import{B as ue,F as d,Z as de,f as fe,i as pe,m as me,pt as f,r as he,v as ge,x as _e,y as p}from"./files-Mkosgoqt.js";import{Dt as m,F as ve,G as h,H as ye,L as be,W as g,at as xe,dt as _,gt as Se,kt as Ce,n as we,pt as v,st as y,ut as Te,zt as Ee}from"./scrollbars-jeUqtlMG.js";import{G as De,M as Oe,S as ke,c as Ae,f as b,j as je,l as x,o as Me,p as S,s as Ne,u as Pe,w as Fe,x as Ie}from"./main-BVb-WKHd.js";import{V as Le}from"./share-2foSersx.js";import{h as Re,l as ze,m as Be}from"./operations-CUxlLGSQ.js";import{a as Ve,s as He}from"./grouping-BoHKFE3o.js";import{l as Ue,s as We}from"./storage-rO_BvJNO.js";import{r as Ge,t as Ke}from"./dialog-BkyNY2eY.js";import{t as qe}from"./GalleryView-BuXtuwQw.js";import{t as Je}from"./OverviewView-iGoZcCZ4.js";var C=a(ae(),1),Ye=Ee();function Xe(e,t){let n=new Map(t.map(e=>[m(e.path),e]));return t.every(t=>e.some(e=>m(e.fullPath)===m(t.path)))?e.map(e=>{let t=n.get(m(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var w=s();function T({initial:n=``,mode:r=`folder`,multiple:a=!1,extensions:te,types:ae,typeIndex:s=0,inline:c=!1,places:l,fileView:se,showImages:ce,save:f=!1,initialName:h=``,defaultExtension:be=``,lastExtension:g=``,theme:xe,onCancel:_,onSelect:we}){let y=ee(),Te=ke(),Ee=Ve(`picker`),b=r===`file`,x=te??[],S=ae??[],Ke=be.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[T,mt]=(0,C.useState)(()=>{if(S.length===0)return x.length===0?`all`:`supported`;let e=e=>e.length===0?-1:S.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(s>=2&&s<=S.length)return s-1;let t=e(Ke);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(g.length>0?[g.startsWith(`.`)?g.toLowerCase():`.${g}`.toLowerCase()]:[]);return i>=0?i:s>=1&&s<=S.length?s-1:0}),ht=typeof T==`number`?S[T]??null:null,D=typeof T==`number`?ht?.extensions??[]:T===`supported`?x:[],gt=typeof T==`number`?T+1:0,O=(e,t=gt)=>we(e,t,D[0]??``),_t=e=>S.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),vt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},yt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:_t(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},bt=e=>{mt(e),H(t=>yt(t,typeof e==`number`?S[e]??null:null))},[k,A]=(0,C.useState)(n),[j,M]=(0,C.useState)(null),[xt,St]=(0,C.useState)(!0),[Ct,wt]=(0,C.useState)(null),[N,P]=(0,C.useState)(()=>new Set),[F,Tt]=(0,C.useState)(l??[]),[Et,Dt]=(0,C.useState)([]),[Ot,kt]=(0,C.useState)([]),[I,L]=(0,C.useState)([]),[R,z]=(0,C.useState)([]),[B,V]=(0,C.useState)(null),[At,H]=(0,C.useState)(()=>{let e=D[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:_t(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[U,jt]=(0,C.useState)(null),[W,Mt]=(0,C.useState)(`files`),[Nt,Pt]=(0,C.useState)(0),[G,K]=(0,C.useState)(We),[Ft,It]=(0,C.useState)(0),[Lt,Rt]=(0,C.useState)(0),[zt,Bt]=(0,C.useState)(0),[Vt,Ht]=(0,C.useState)(null),[Ut,Wt]=(0,C.useState)(null),[Gt,Kt]=(0,C.useState)(0),[q,qt]=(0,C.useState)(null),[Jt,Yt]=(0,C.useState)(()=>pe().imageStripHeight);(0,C.useEffect)(()=>{ue().then(qt,()=>qt(null))},[]),(0,C.useEffect)(()=>{l?Tt(l):ge().then(Tt,()=>Tt([]))},[l]),(0,C.useEffect)(()=>{me().then(Dt,()=>Dt([])),p().then(kt,()=>kt([]))},[]),(0,C.useEffect)(()=>{let e=!0;return St(!0),wt(null),P(new Set),f||H(b?``:v(k)),fe(k||void 0,!0).then(t=>{e&&(M(t),A(t.path),f||H(b?``:v(t.path)),St(!1))},t=>{e&&(wt(Se(t)),St(!1))}),()=>{e=!1}},[k,Nt,b]),(0,C.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),It(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),Rt(0)):_();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Xt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Y();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),It(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,C.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Xt()):(e.button===4||e.button===9)&&(e.preventDefault(),Y())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let J=e=>{let t=e.trim();t.length!==0&&m(t)!==m(k)&&(L(e=>[...e,k]),z([]),Mt(`files`),A(t))},Xt=()=>{let e=I.at(-1);e!==void 0&&(L(e=>e.slice(0,-1)),z(e=>[k,...e]),A(e))},Y=()=>{let e=R[0];e!==void 0&&(z(e=>e.slice(1)),L(e=>[...e,k]),A(e))},Zt=(e,t)=>{if(e===`back`){let e=I[t];if(e===void 0)return;L(I.slice(0,t)),z([...I.slice(t+1),k,...R]),A(e);return}let n=R[t];n!==void 0&&(L([...I,k,...R.slice(0,t)]),z(R.slice(t+1)),A(n))};(0,C.useEffect)(()=>{if(o.available)return De(`picker.navigation`,e=>{switch(e?.direction){case`back`:Xt();break;case`forward`:Y()}})});let X=j?.path??k,Qt=j?.parent??(k?Ce(k):null),$t=(0,C.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,C.useEffect)(()=>{o.available&&X&&o.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,C.useEffect)(()=>{if(o.available)return()=>o.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,C.useEffect)(()=>{if(!o.available||!X)return;let e=X;return De(`fs.measure`,t=>{typeof t?.path==`string`&&m(t.path)===m(e)&&de(e).then(({sizes:t,counts:n})=>{M(r=>r&&m(r.path)===m(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,C.useRef)(j);en.current=j;let tn=e=>{let t=en.current?.entries;return!t||!Xe(t,e)?!1:(M(t=>{let n=t?Xe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,C.useEffect)(()=>{if(o.available&&X)return De(`fs.changed`,e=>{typeof e?.path==`string`&&m(e.path)===m(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||fe(X,!0,!1,0,void 0,void 0,!0).then(e=>{M(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(j?.entries??[]).filter(e=>e.isDirectory||b&&(D.length===0||D.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=j?{...j,entries:nn}:null,an=G.open&&G.query.length>0,Z=(0,C.useMemo)(()=>an?nn.filter(e=>Ue(e.name,G)).map(e=>e.fullPath):[],[an,nn,G]);(0,C.useEffect)(()=>{Rt(0)},[G.query,G.matchCase,G.regex,j?.path]);let on=Z.length===0?-1:Math.min(Lt,Z.length-1),sn=(0,C.useMemo)(()=>({...G,currentPath:on>=0?Z[on]:null}),[G,on,Z]),Q=q?.defaultView??pe(),cn=se??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(ce??Q.showImages)&&cn.mode===`list`,un=!b||D.length===0,dn=N.size===1?[...N][0]:null,fn=dn!==null&&(j?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!f&&un&&(fn||N.size===0&&At.trim().length===0),$=At.trim(),mn=$.length>0?Qe($)?$:Ze(X,$):null,hn=()=>{if(xt||Ct)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Oe(y(`the_file_name_is_not_valid`));return}let t=D[0]??Ke[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Qe(e)?e+n:Ze(X,e+n);ze([r]).then(e=>{if(!e[0]?.exists){O([r]);return}let t=j?.entries.find(e=>m(e.fullPath)===m(r));jt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>O([r]));return}let e=a?[...N]:[...N].slice(0,1);e.length>0?O(e):mn!==null&&$!==v(X)?O([mn]):un&&X&&we([X])},gn=(0,C.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(Ce(e[0])!==X||j?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(f&&t)?H(v(e[0])):f||H(e.length===0&&!b?v(X):``)},[X,b,j,f]),_n=e=>{e.length!==0&&(f?H(v(e[0])):O(e))},vn=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):_e(e)},yn=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):f?H(v(e)):b&&O([e])},bn=e=>H(e),xn=async e=>{let t=Vt;if(Ht(null),!t||!X)return;let n=e===null?await Re(X):await Be(X,e);n.ok&&n.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&mt(`all`),Pt(e=>e+1),window.setTimeout(()=>{Wt(n.path),Kt(e=>e+1)},120))},Sn=()=>{K(e=>({...e,open:!0})),It(e=>e+1)},Cn=!f&&a&&N.size>1,wn=e=>{Rt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=t=>(0,w.jsxs)(ot,{children:[(0,w.jsxs)(st,{children:[(0,w.jsx)(ct,{children:y(b||f?`file_name`:`folder_3`)}),(0,w.jsx)(ut,{onChange:e=>t(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?y(`count_items_selected`,{count:N.size}):void 0,spellCheck:!1,value:At}),Cn&&(0,w.jsx)(lt,{children:y(`count_items_selected`,{count:N.size})}),b&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ct,{children:y(`files_of_type`)}),(0,w.jsx)(ve,{onChange:e=>bt(e===`all`||e===`supported`?e:Number(e)),options:S.length>0?[...S.map((e,t)=>({value:String(t),label:vt(e)})),{value:`all`,label:`${y(`all_files`)} (*.*)`}]:[...x.length>0?[{value:`supported`,label:`${y(`supported_files`)} (${x.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${y(`all_files`)} (*.*)`}],value:String(T)})]})]}),(0,w.jsxs)(dt,{children:[(0,w.jsx)(ft,{onClick:_,type:`button`,children:y(`cancel`)}),(0,w.jsxs)(pt,{disabled:xt||Ct!==null||(f?$.length===0:N.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,w.jsx)(e,{size:12}),f?y(`save_as`):Cn?y(`select_count_files`,{count:N.size}):y(pn?`select_this_folder`:`select_this_file`)]})]}),U!==null&&(0,w.jsx)(Pe,{conflicts:[{source:U.path,destination:U.path,name:v(U.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:U.size,targetModified:U.modified,targetCreated:U.created,samePath:!1,suggestedName:$e(U.path)}],defaultAction:q?.conflictDefaultAction??d().conflictDefaultAction,move:!1,onResolve:e=>{let t=U.path;jt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ze(X,e);ze([t]).then(e=>{if(!e[0]?.exists){O([t]);return}let n=j?.entries.find(e=>m(e.fullPath)===m(t));jt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>O([t]))}else O([t])}},remember:q?.conflictRememberChoice??d().conflictRememberChoice,subtitle:y(`an_entry_with_that_name_already_exists`),title:y(`overwrite`)}),B&&(0,w.jsx)(He,{items:B.direction===`back`?[...I].reverse().map((e,t)=>({label:Te(e),icon:(0,w.jsx)(Ie,{location:e}),tooltip:e,onSelect:()=>{V(null),Zt(`back`,I.length-1-t)}})):R.map((e,t)=>({label:Te(e),icon:(0,w.jsx)(Ie,{location:e}),tooltip:e,onSelect:()=>{V(null),Zt(`forward`,t)}})),onClose:()=>V(null),x:B.x,y:B.y})]}),En=(0,w.jsxs)(et,{$inline:c,role:`dialog`,"aria-modal":!c,children:[!c&&(0,w.jsxs)(tt,{children:[(0,w.jsxs)(nt,{children:[(0,w.jsx)(t,{size:16}),y(f?`save_as`:b?`choose_a_file`:`choose_a_folder`)]}),(0,w.jsx)(ye,{onClick:_,title:y(`cancel`),type:`button`,children:(0,w.jsx)(ie,{size:12})})]}),(0,w.jsxs)(rt,{children:[(0,w.jsx)(Me,{activeKind:W===`overview`?`home`:W===`gallery`?`gallery`:`files`,currentPath:X,drives:Et,hiddenPanels:[`share`],hiddenViews:b?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:F.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>J(e),onOpenView:e=>{e===`home`?(P(new Set),H(b?``:v(X)),Mt(`overview`)):e===`gallery`&&b&&(P(new Set),H(``),Mt(`gallery`))},places:F,recent:Ot,recentLimit:10}),(0,w.jsx)(it,{children:W===`overview`?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Je,{drives:Et,theme:xe,historyVersion:0,homePath:F.find(e=>e.kind===`home`)?.path??``,onOpen:e=>J(e),onPick:b?e=>O([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:F,readOnly:!0,recent:Ot,recentLimit:10,visibilityVersion:0}),Tn(H)]}):W===`gallery`?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(qe,{onPick:e=>O([e]),onSelectionChange:gn,showCheckboxes:q?.showCheckboxes??d().showCheckboxes,view:{...he(),columns:[]}}),Tn(H)]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(at,{children:[(0,w.jsx)(E,{disabled:I.length===0,onClick:Xt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`back`})},title:y(`back`),type:`button`,children:(0,w.jsx)(re,{})}),(0,w.jsx)(E,{disabled:R.length===0,onClick:Y,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`forward`})},title:y(`forward`),type:`button`,children:(0,w.jsx)(ne,{})}),(0,w.jsx)(E,{disabled:!Qt,onClick:()=>Qt&&J(Qt),title:y(`up_one_level`),type:`button`,children:(0,w.jsx)(i,{})}),(0,w.jsx)(Ne,{onNavigate:J,path:X}),(0,w.jsx)(E,{onClick:e=>Ht({x:e.clientX,y:e.clientY}),title:y(`new_folder_or_file`),type:`button`,children:(0,w.jsx)(u,{})}),(0,w.jsx)(E,{onClick:Sn,title:y(`search`),type:`button`,children:(0,w.jsx)(le,{})}),Ee.available&&(0,w.jsx)(E,{onClick:e=>Ee.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:(0,w.jsx)(oe,{})})]}),G.open&&(0,w.jsx)(Ae,{current:on,focusToken:Ft,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),Rt(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:Z.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,w.jsx)(Fe,{allowBackgroundMenu:!0,confirmDelete:q?.confirmDelete??d().confirmDelete,enableShortcuts:!0,error:Ct,find:sn,selectMatchesToken:zt,imageStripHeight:Jt,loading:xt,listing:rn,onImageStripHeight:Yt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Pt(e=>e+1),onSelectionChange:gn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:q?.openOnSingleClick??d().openOnSingleClick,refreshToken:Nt,pendingRename:Ut,pendingRenameToken:Gt,showCheckboxes:q?.showCheckboxes??d().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!a,view:cn}),Tn(bn)]})})]}),Vt&&(0,w.jsx)(je,{creationOnly:!0,directory:X,menu:{x:Vt.x,y:Vt.y,paths:[],background:!0},onClose:()=>Ht(null),onCreateFile:b?e=>void xn(e):void 0,onCreateFolder:()=>void xn(null),shortcuts:Le()})]});return c?En:(0,Ye.createPortal)((0,w.jsx)(Ge,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&_()},children:En}),document.body)}function Ze(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Qe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function $e(e){let t=v(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var et=l.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:se}
    ${({$inline:e})=>e?``:ce}
`,tt=l.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,nt=l.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,rt=l.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,it=l.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,at=l.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,E=l.button`
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: color 130ms ease, border-color 130ms ease, background 130ms ease, transform 130ms ease;

    &:hover:not(:disabled) {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        transform: translateY(-1px);
    }

    &:active:not(:disabled) {
        transform: translateY(0);
    }

    &:disabled {
        opacity: 0.32;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,ot=l.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,st=l.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ct=l.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,lt=l.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,ut=l(be)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,dt=l(Ke)`
    gap: 7px;
`,ft=l(g)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,pt=l(h)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border-color: transparent;
    background: var(--accent-gradient);
    color: #fff;
    font-size: 11px;

    &:hover:not(:disabled) {
        border-color: transparent;
        color: #fff;
        filter: brightness(1.08);
    }

    &:disabled {
        opacity: 0.4;
    }
`;function mt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ht({mode:e,save:t=!1,multiple:i,extensions:a,types:ne,typeIndex:re=0,initial:ae,initialName:s=``,defaultExtension:oe=``,lastExtension:l=``}){let se=ee(),ce=te(),[u,le]=(0,C.useState)(null),d=n(y(u?.themeMode)),[de,fe]=(0,C.useState)({}),[me,he]=(0,C.useState)(null),[ge,_e]=(0,C.useState)(null),[p,m]=(0,C.useState)(null),ve=(0,C.useRef)(0);(0,C.useEffect)(()=>{o.send({type:`app.ready`})},[]),(0,C.useEffect)(()=>(f(e=>new Promise(t=>{m({id:++ve.current,prompt:e,resolve:t})})),()=>f(null)),[]),(0,C.useEffect)(()=>{ue().then(le,()=>void 0)},[]),(0,C.useEffect)(()=>{xe(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,C.useEffect)(()=>{_(u?.timeFormat,u?.timeFormatPattern),Te(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let h=u?.defaultView??pe(),ye={mode:de.mode??h.mode,iconSize:de.iconSize??h.iconSize,gridSize:de.gridSize??h.gridSize,sort:`name`,sortDescending:!1,columns:me??h.columns??[`type`,`size`,`modified`]},be=e=>fe(t=>({...t,...e}));return(0,w.jsxs)(D,{children:[(0,w.jsxs)(gt,{children:[(0,w.jsx)(O,{children:(0,w.jsx)(c,{size:17})}),(0,w.jsx)(_t,{...ce,children:se(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,w.jsx)(we,{defaults:pe(),onChange:be,onColumns:he,onShowImages:_e,showImages:ge??h.showImages,view:ye}),(0,w.jsx)(vt,{children:(0,w.jsx)(yt,{onClick:()=>o.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:se(`cancel`),type:`button`,children:(0,w.jsx)(ie,{size:12})})})]}),(0,w.jsx)(bt,{children:(0,w.jsx)(T,{extensions:a,types:mt(ne),typeIndex:re,initial:ae,initialName:s,defaultExtension:oe,lastExtension:l,inline:!0,mode:e,multiple:i,onCancel:()=>o.send({type:`pick.cancel`}),onSelect:(e,t,n)=>o.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:ge??h.showImages,fileView:ye,theme:d})}),p&&(0,w.jsx)(S,{action:p.prompt.action,delaySeconds:p.prompt.delaySeconds,hits:p.prompt.hits,onCancel:()=>{p.resolve(!1),m(null)},onConfirm:()=>{p.resolve(!0),m(null)},permanent:p.prompt.permanent},p.id),(0,w.jsx)(b,{}),(0,w.jsx)(x,{}),(0,w.jsx)(r,{})]})}var D=l.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,gt=l.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,O=l.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,_t=l.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vt=l.div`
    display: flex;
    flex-shrink: 0;
`,yt=l.button`
    display: grid;
    place-items: center;
    width: 46px;
    height: 44px;
    border: 0;
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 100ms ease, color 100ms ease;

    &:hover {
        background: #e81123;
        color: #fff;
    }
`,bt=l.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ht as PickerWindow};