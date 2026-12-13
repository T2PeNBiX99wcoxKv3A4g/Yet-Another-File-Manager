import{A as e,C as t,E as n,P as r,S as i,g as ee,j as te,m as a,y as o}from"./dist-CYaT4qoF.js";import{C as ne,S as re,T as ie,W as ae,_t as s,c as oe,g as se,i as ce,s as le,tt as ue,v as de,z as c}from"./dialogs-CVt4BX27.js";import{E as l,O as u,R as d,f,h as fe,i as pe,l as p,o as m,u as me}from"./scrollbars-D6wAuWGF.js";import{C as he,Ct as ge,M as _e,c as h,ct as g,d as ve,f as ye,ft as _,h as v,l as be,m as xe,o as y,st as Se,u as Ce,w as we,zt as Te}from"./main-CzW5JPzd.js";import{h as Ee,l as De,m as Oe}from"./operations-CmlIKHmr.js";import{J as ke,K as Ae,k as je,o as Me}from"./dragResize-BBkjm4Ce.js";import{C as Ne,W as Pe,_ as Fe,g as Ie,h as Le,j as Re,ot as ze,p as Be,r as Ve,u as b,vt as He,xt as Ue}from"./panel-B7GEJYAG.js";import{a as We,c as x,r as Ge,s as S,t as Ke}from"./dialog-BAjBwiua.js";import{t as qe}from"./GalleryView-y7_qqRKL.js";import{t as Je}from"./OverviewView-uBHQa-za.js";var C=r(te(),1),Ye=d();function Xe(e,t){let n=new Map(t.map(e=>[l(e.path),e]));return t.every(t=>e.some(e=>l(e.fullPath)===l(t.path)))?e.map(e=>{let t=n.get(l(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var w=t();function T({initial:e=``,mode:t=`folder`,multiple:r=!1,extensions:ee,types:te,typeIndex:a=0,inline:o=!1,places:s,fileView:d,showImages:pe,save:p=!1,initialName:m=``,defaultExtension:me=``,lastExtension:g=``,theme:ve,onCancel:v,onSelect:xe}){let y=i(),Be=we(),Ve=Me(`picker`),b=t===`file`,x=ee??[],S=te??[],Ke=me.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[T,mt]=(0,C.useState)(()=>{if(S.length===0)return x.length===0?`all`:`supported`;let e=e=>e.length===0?-1:S.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(a>=2&&a<=S.length)return a-1;let t=e(Ke);if(t>=0)return t;let n=m.lastIndexOf(`.`),r=n>0?e([m.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(g.length>0?[g.startsWith(`.`)?g.toLowerCase():`.${g}`.toLowerCase()]:[]);return i>=0?i:a>=1&&a<=S.length?a-1:0}),ht=typeof T==`number`?S[T]??null:null,D=typeof T==`number`?ht?.extensions??[]:T===`supported`?x:[],gt=typeof T==`number`?T+1:0,O=(e,t=gt)=>xe(e,t,D[0]??``),_t=e=>S.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),vt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},yt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:_t(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},bt=e=>{mt(e),V(t=>yt(t,typeof e==`number`?S[e]??null:null))},[k,A]=(0,C.useState)(e),[j,M]=(0,C.useState)(null),[xt,St]=(0,C.useState)(!0),[Ct,wt]=(0,C.useState)(null),[N,P]=(0,C.useState)(()=>new Set),[Tt,Et]=(0,C.useState)(s??[]),[Dt,Ot]=(0,C.useState)([]),[kt,At]=(0,C.useState)([]),[F,I]=(0,C.useState)([]),[L,R]=(0,C.useState)([]),[z,B]=(0,C.useState)(null),[jt,V]=(0,C.useState)(()=>{let e=D[0]??``,t=m.lastIndexOf(`.`);return e.length===0||t<=0?m:_t(m.slice(t).toLowerCase())?m.slice(0,t)+e:m}),[H,Mt]=(0,C.useState)(null),[U,Nt]=(0,C.useState)(`files`),[Pt,Ft]=(0,C.useState)(0),[W,G]=(0,C.useState)(Ae),[It,Lt]=(0,C.useState)(0),[Rt,K]=(0,C.useState)(0),[zt,Bt]=(0,C.useState)(0),[q,Vt]=(0,C.useState)(null),[Ht,Ut]=(0,C.useState)(null),[Wt,Gt]=(0,C.useState)(0),[J,Kt]=(0,C.useState)(null),[qt,Jt]=(0,C.useState)(()=>oe().imageStripHeight);(0,C.useEffect)(()=>{ae().then(Kt,()=>Kt(null))},[]),(0,C.useEffect)(()=>{s?Et(s):re().then(Et,()=>Et([]))},[s]),(0,C.useEffect)(()=>{de().then(Ot,()=>Ot([])),ne().then(At,()=>At([]))},[]),(0,C.useEffect)(()=>{let e=!0;return St(!0),wt(null),P(new Set),p||V(b?``:f(k)),se(k||void 0,!0).then(t=>{e&&(M(t),A(t.path),p||V(b?``:f(t.path)),St(!1))},t=>{e&&(wt(fe(t)),St(!1))}),()=>{e=!1}},[k,Pt,b]),(0,C.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),G(e=>({...e,open:!0})),Lt(e=>e+1);return}if(e.key===`Escape`){W.open?(G(e=>({...e,open:!1,query:``})),K(0)):v();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),G(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Lt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,C.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&l(t)!==l(k)&&(I(e=>[...e,k]),R([]),Nt(`files`),A(t))},Yt=()=>{let e=F.at(-1);e!==void 0&&(I(e=>e.slice(0,-1)),R(e=>[k,...e]),A(e))},Xt=()=>{let e=L[0];e!==void 0&&(R(e=>e.slice(1)),I(e=>[...e,k]),A(e))},Zt=(e,t)=>{if(e===`back`){let e=F[t];if(e===void 0)return;I(F.slice(0,t)),R([...F.slice(t+1),k,...L]),A(e);return}let n=L[t];n!==void 0&&(I([...F,k,...L.slice(0,t)]),R(L.slice(t+1)),A(n))};(0,C.useEffect)(()=>{if(n.available)return Te(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=j?.path??k,Qt=j?.parent??(k?u(k):null),$t=(0,C.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,C.useEffect)(()=>{n.available&&X&&n.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,C.useEffect)(()=>{if(n.available)return()=>n.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,C.useEffect)(()=>{if(!n.available||!X)return;let e=X;return Te(`fs.measure`,t=>{typeof t?.path==`string`&&l(t.path)===l(e)&&ue(e).then(({sizes:t,counts:n})=>{M(r=>r&&l(r.path)===l(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,C.useRef)(j);en.current=j;let tn=e=>{let t=en.current?.entries;return!t||!Xe(t,e)?!1:(M(t=>{let n=t?Xe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,C.useEffect)(()=>{if(n.available&&X)return Te(`fs.changed`,e=>{typeof e?.path==`string`&&l(e.path)===l(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||se(X,!0,!1,0,void 0,void 0,!0).then(e=>{M(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(j?.entries??[]).filter(e=>e.isDirectory||b&&(D.length===0||D.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=j?{...j,entries:nn}:null,an=W.open&&W.query.length>0,Z=(0,C.useMemo)(()=>an?nn.filter(e=>ke(e.name,W)).map(e=>e.fullPath):[],[an,nn,W]);(0,C.useEffect)(()=>{K(0)},[W.query,W.matchCase,W.regex,j?.path]);let on=Z.length===0?-1:Math.min(Rt,Z.length-1),sn=(0,C.useMemo)(()=>({...W,currentPath:on>=0?Z[on]:null}),[W,on,Z]),Q=J?.defaultView??oe(),cn=d??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(pe??Q.showImages)&&cn.mode===`list`,un=!b||D.length===0,dn=N.size===1?[...N][0]:null,fn=dn!==null&&(j?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!p&&un&&(fn||N.size===0&&jt.trim().length===0),$=jt.trim(),mn=$.length>0?Qe($)?$:Ze(X,$):null,hn=()=>{if(xt||Ct)return;if(p){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){ce(y(`the_file_name_is_not_valid`));return}let t=D[0]??Ke[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Qe(e)?e+n:Ze(X,e+n);De([r]).then(e=>{if(!e[0]?.exists){O([r]);return}let t=j?.entries.find(e=>l(e.fullPath)===l(r));Mt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>O([r]));return}let e=r?[...N]:[...N].slice(0,1);e.length>0?O(e):mn!==null&&$!==f(X)?O([mn]):un&&X&&xe([X])},gn=(0,C.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(u(e[0])!==X||j?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(p&&t)?V(f(e[0])):p||V(e.length===0&&!b?f(X):``)},[X,b,j,p]),_n=e=>{e.length!==0&&(p?V(f(e[0])):O(e))},vn=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):ie(e)},yn=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):p?V(f(e)):b&&O([e])},bn=e=>V(e),xn=async e=>{let t=q;if(Vt(null),!t||!X)return;let n=e===null?await Ee(X):await Oe(X,e);n.ok&&n.path!==null&&(G(e=>({...e,open:!1,query:``})),e!==null&&mt(`all`),Ft(e=>e+1),window.setTimeout(()=>{Ut(n.path),Gt(e=>e+1)},120))},Sn=()=>{G(e=>({...e,open:!0})),Lt(e=>e+1)},Cn=!p&&r&&N.size>1,wn=e=>{K(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=e=>(0,w.jsxs)(ot,{children:[(0,w.jsxs)(st,{children:[(0,w.jsx)(ct,{children:y(b||p?`file_name`:`folder_3`)}),(0,w.jsx)(ut,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?y(`count_items_selected`,{count:N.size}):void 0,spellCheck:!1,value:jt}),Cn&&(0,w.jsx)(lt,{children:y(`count_items_selected`,{count:N.size})}),b&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ct,{children:y(`files_of_type`)}),(0,w.jsx)(Se,{onChange:e=>bt(e===`all`||e===`supported`?e:Number(e)),options:S.length>0?[...S.map((e,t)=>({value:String(t),label:vt(e)})),{value:`all`,label:`${y(`all_files`)} (*.*)`}]:[...x.length>0?[{value:`supported`,label:`${y(`supported_files`)} (${x.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${y(`all_files`)} (*.*)`}],value:String(T)})]})]}),(0,w.jsxs)(dt,{children:[(0,w.jsx)(ft,{onClick:v,type:`button`,children:y(`cancel`)}),(0,w.jsxs)(pt,{disabled:xt||Ct!==null||(p?$.length===0:N.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,w.jsx)(Ne,{size:12}),p?y(`save_as`):Cn?y(`select_count_files`,{count:N.size}):y(pn?`select_this_folder`:`select_this_file`)]})]}),H!==null&&(0,w.jsx)(ye,{conflicts:[{source:H.path,destination:H.path,name:f(H.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:H.size,targetModified:H.modified,targetCreated:H.created,samePath:!1,suggestedName:$e(H.path)}],defaultAction:J?.conflictDefaultAction??c().conflictDefaultAction,move:!1,onResolve:e=>{let t=H.path;Mt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ze(X,e);De([t]).then(e=>{if(!e[0]?.exists){O([t]);return}let n=j?.entries.find(e=>l(e.fullPath)===l(t));Mt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>O([t]))}else O([t])}},remember:J?.conflictRememberChoice??c().conflictRememberChoice,subtitle:y(`an_entry_with_that_name_already_exists`),title:y(`overwrite`)}),z&&(0,w.jsx)(je,{items:z.direction===`back`?[...F].reverse().map((e,t)=>({label:Be(e),icon:(0,w.jsx)(he,{location:e}),tooltip:e,onSelect:()=>{B(null),Zt(`back`,F.length-1-t)}})):L.map((e,t)=>({label:Be(e),icon:(0,w.jsx)(he,{location:e}),tooltip:e,onSelect:()=>{B(null),Zt(`forward`,t)}})),onClose:()=>B(null),x:z.x,y:z.y})]}),En=(0,w.jsxs)(et,{$inline:o,role:`dialog`,"aria-modal":!o,children:[!o&&(0,w.jsxs)(tt,{children:[(0,w.jsxs)(nt,{children:[(0,w.jsx)(Pe,{size:16}),y(p?`save_as`:b?`choose_a_file`:`choose_a_folder`)]}),(0,w.jsx)(We,{onClick:v,title:y(`cancel`),type:`button`,children:(0,w.jsx)(Re,{size:12})})]}),(0,w.jsxs)(rt,{children:[(0,w.jsx)(h,{activeKind:U===`overview`?`home`:U===`gallery`?`gallery`:`files`,currentPath:X,drives:Dt,hiddenPanels:[`share`],hiddenViews:b?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:Tt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(P(new Set),V(b?``:f(X)),Nt(`overview`)):e===`gallery`&&b&&(P(new Set),V(``),Nt(`gallery`))},places:Tt,recent:kt,recentLimit:10}),(0,w.jsx)(it,{children:U===`overview`?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Je,{drives:Dt,theme:ve,historyVersion:0,homePath:Tt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:b?e=>O([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:Tt,readOnly:!0,recent:kt,recentLimit:10,visibilityVersion:0}),Tn(V)]}):U===`gallery`?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(qe,{onPick:e=>O([e]),onSelectionChange:gn,showCheckboxes:J?.showCheckboxes??c().showCheckboxes,view:{...le(),columns:[]}}),Tn(V)]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(at,{children:[(0,w.jsx)(E,{disabled:F.length===0,onClick:Yt,onContextMenu:e=>{if(F.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();B({x:t.left,y:t.bottom+4,direction:`back`})},title:y(`back`),type:`button`,children:(0,w.jsx)(Le,{})}),(0,w.jsx)(E,{disabled:L.length===0,onClick:Xt,onContextMenu:e=>{if(L.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();B({x:t.left,y:t.bottom+4,direction:`forward`})},title:y(`forward`),type:`button`,children:(0,w.jsx)(Ie,{})}),(0,w.jsx)(E,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:y(`up_one_level`),type:`button`,children:(0,w.jsx)(Fe,{})}),(0,w.jsx)(be,{onNavigate:Y,path:X}),(0,w.jsx)(E,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:y(`new_folder_or_file`),type:`button`,children:(0,w.jsx)(He,{})}),(0,w.jsx)(E,{onClick:Sn,title:y(`search`),type:`button`,children:(0,w.jsx)(Ue,{})}),Ve.available&&(0,w.jsx)(E,{onClick:e=>Ve.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:(0,w.jsx)(ze,{})})]}),W.open&&(0,w.jsx)(Ce,{current:on,focusToken:It,matchCase:W.matchCase,mode:W.mode,onClose:()=>{G(e=>({...e,open:!1,query:``})),K(0)},onMatchCase:()=>G(e=>({...e,matchCase:!e.matchCase})),onMode:()=>G(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>G(t=>({...t,query:e})),onRegex:()=>G(e=>({...e,regex:!e.regex})),query:W.query,regex:W.regex,total:Z.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,w.jsx)(_e,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??c().confirmDelete,enableShortcuts:!0,error:Ct,find:sn,selectMatchesToken:zt,imageStripHeight:qt,loading:xt,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Ft(e=>e+1),onSelectionChange:gn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??c().openOnSingleClick,refreshToken:Pt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??c().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!r,view:cn}),Tn(bn)]})})]}),q&&(0,w.jsx)(_,{creationOnly:!0,directory:X,menu:{x:q.x,y:q.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:b?e=>void xn(e):void 0,onCreateFolder:()=>void xn(null),shortcuts:ge()})]});return o?En:(0,Ye.createPortal)((0,w.jsx)(Ge,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&v()},children:En}),document.body)}function Ze(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Qe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function $e(e){let t=f(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var et=e.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:Ve}
    ${({$inline:e})=>e?``:b}
`,tt=e.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,nt=e.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,rt=e.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,it=e.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,at=e.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,E=e.button`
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
`,ot=e.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,st=e.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ct=e.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,lt=e.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,ut=e(g)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,dt=e(Ke)`
    gap: 7px;
`,ft=e(S)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,pt=e(x)`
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
`;function mt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ht({mode:e,save:t=!1,multiple:r,extensions:te,types:ne,typeIndex:re=0,initial:ie,initialName:se=``,defaultExtension:ce=``,lastExtension:le=``}){let ue=i(),de=o(),[c,l]=(0,C.useState)(null),u=a(m(c?.themeMode)),[d,f]=(0,C.useState)({}),[fe,he]=(0,C.useState)(null),[ge,_e]=(0,C.useState)(null),[h,g]=(0,C.useState)(null),ye=(0,C.useRef)(0);(0,C.useEffect)(()=>{n.send({type:`app.ready`})},[]),(0,C.useEffect)(()=>(s(e=>new Promise(t=>{g({id:++ye.current,prompt:e,resolve:t})})),()=>s(null)),[]),(0,C.useEffect)(()=>{ae().then(l,()=>void 0)},[]),(0,C.useEffect)(()=>{pe(c?.accentColor,c?.secondaryColor,u)},[c?.accentColor,c?.secondaryColor,u]),(0,C.useEffect)(()=>{me(c?.timeFormat,c?.timeFormatPattern),p(c?.relativeTime,c?.relativeTimeWindowMinutes)},[c?.timeFormat,c?.timeFormatPattern,c?.relativeTime,c?.relativeTimeWindowMinutes]);let _=c?.defaultView??oe(),be={mode:d.mode??_.mode,iconSize:d.iconSize??_.iconSize,gridSize:d.gridSize??_.gridSize,sort:`name`,sortDescending:!1,columns:fe??_.columns??[`type`,`size`,`modified`]},Se=e=>f(t=>({...t,...e}));return(0,w.jsxs)(D,{children:[(0,w.jsxs)(gt,{children:[(0,w.jsx)(O,{children:(0,w.jsx)(Be,{size:17})}),(0,w.jsx)(_t,{...de,children:ue(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,w.jsx)(y,{onChange:Se,onColumns:he,onShowImages:_e,showImages:ge??_.showImages,view:be}),(0,w.jsx)(vt,{children:(0,w.jsx)(yt,{onClick:()=>n.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ue(`cancel`),type:`button`,children:(0,w.jsx)(Re,{size:12})})})]}),(0,w.jsx)(bt,{children:(0,w.jsx)(T,{extensions:te,types:mt(ne),typeIndex:re,initial:ie,initialName:se,defaultExtension:ce,lastExtension:le,inline:!0,mode:e,multiple:r,onCancel:()=>n.send({type:`pick.cancel`}),onSelect:(e,t,r)=>n.send({type:`pick.submit`,payload:{paths:e,type:t,extension:r}}),save:t,showImages:ge??_.showImages,fileView:be,theme:u})}),h&&(0,w.jsx)(v,{action:h.prompt.action,delaySeconds:h.prompt.delaySeconds,hits:h.prompt.hits,onCancel:()=>{h.resolve(!1),g(null)},onConfirm:()=>{h.resolve(!0),g(null)},permanent:h.prompt.permanent},h.id),(0,w.jsx)(xe,{}),(0,w.jsx)(ve,{}),(0,w.jsx)(ee,{})]})}var D=e.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,gt=e.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,O=e.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,_t=e.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vt=e.div`
    display: flex;
    flex-shrink: 0;
`,yt=e.button`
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
`,bt=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ht as PickerWindow};