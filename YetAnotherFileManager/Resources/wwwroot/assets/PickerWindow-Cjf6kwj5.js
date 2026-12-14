import{$t as e,D as t,F as n,J as r,St as ee,Tt as te,_ as ne,_n as i,b as re,in as ie,ln as ae,pn as a,r as oe,tn as o,u as s,un as c,ut as se,vn as l,x as ce,xn as u,y as le}from"./panel-AAnf0LTj.js";import{B as ue,F as d,Z as f,f as de,i as p,m as fe,pt as m,r as pe,v as me,x as he,y as h}from"./files-DQDWIqxV.js";import{$ as g,G as ge,Lt as _,Q as v,St as y,Tt as _e,U as ve,X as ye,Yt as be,bt as b,gt as xe,mt as x,r as Se,yt as Ce,zt as we}from"./scrollbars-BR8qbMB9.js";import{R as Te,T as Ee,_ as De,c as Oe,f as S,h as ke,l as C,m as Ae,o as je,p as w,s as Me,u as Ne,w as Pe}from"./main-DR4KsiZo.js";import{V as Fe}from"./share-Bgn7xc00.js";import{h as Ie,l as Le,m as Re}from"./operations-D5fQbEm_.js";import{a as ze,s as Be}from"./grouping-CC4UXlKC.js";import{l as Ve,s as He}from"./storage-CKM9shyT.js";import{r as Ue,t as We}from"./dialog-CwvQEDuv.js";import{t as Ge}from"./GalleryView-C8Jjk8EP.js";import{t as Ke}from"./OverviewView-DqLYEPbW.js";var T=u(l(),1),qe=be();function Je(e,t){let n=new Map(t.map(e=>[_(e.path),e]));return t.every(t=>e.some(e=>_(e.fullPath)===_(t.path)))?e.map(e=>{let t=n.get(_(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var E=c();function D({initial:e=``,mode:ne=`folder`,multiple:i=!1,extensions:ie,types:oe,typeIndex:o=0,inline:s=!1,places:c,fileView:l,showImages:u,save:m=!1,initialName:g=``,defaultExtension:ge=``,lastExtension:v=``,theme:be,onCancel:b,onSelect:xe}){let x=ae(),Se=ke(),Ce=ze(`picker`),S=ne===`file`,C=ie??[],w=oe??[],We=ge.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,dt]=(0,T.useState)(()=>{if(w.length===0)return C.length===0?`all`:`supported`;let e=e=>e.length===0?-1:w.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=w.length)return o-1;let t=e(We);if(t>=0)return t;let n=g.lastIndexOf(`.`),r=n>0?e([g.slice(n).toLowerCase()]):-1;if(r>=0)return r;let ee=e(v.length>0?[v.startsWith(`.`)?v.toLowerCase():`.${v}`.toLowerCase()]:[]);return ee>=0?ee:o>=1&&o<=w.length?o-1:0}),ft=typeof D==`number`?w[D]??null:null,k=typeof D==`number`?ft?.extensions??[]:D===`supported`?C:[],pt=typeof D==`number`?D+1:0,A=(e,t=pt)=>xe(e,t,k[0]??``),mt=e=>w.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ht=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},gt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:mt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},_t=e=>{dt(e),U(t=>gt(t,typeof e==`number`?w[e]??null:null))},[j,M]=(0,T.useState)(e),[N,vt]=(0,T.useState)(null),[yt,bt]=(0,T.useState)(!0),[xt,St]=(0,T.useState)(null),[P,F]=(0,T.useState)(()=>new Set),[I,Ct]=(0,T.useState)(c??[]),[wt,Tt]=(0,T.useState)([]),[Et,Dt]=(0,T.useState)([]),[L,R]=(0,T.useState)([]),[z,B]=(0,T.useState)([]),[V,H]=(0,T.useState)(null),[Ot,U]=(0,T.useState)(()=>{let e=k[0]??``,t=g.lastIndexOf(`.`);return e.length===0||t<=0?g:mt(g.slice(t).toLowerCase())?g.slice(0,t)+e:g}),[W,kt]=(0,T.useState)(null),[G,At]=(0,T.useState)(`files`),[jt,Mt]=(0,T.useState)(0),[K,q]=(0,T.useState)(He),[Nt,Pt]=(0,T.useState)(0),[Ft,It]=(0,T.useState)(0),[Lt,Rt]=(0,T.useState)(0),[zt,Bt]=(0,T.useState)(null),[Vt,Ht]=(0,T.useState)(null),[Ut,Wt]=(0,T.useState)(0),[J,Gt]=(0,T.useState)(null),[Kt,qt]=(0,T.useState)(()=>p().imageStripHeight);(0,T.useEffect)(()=>{ue().then(Gt,()=>Gt(null))},[]),(0,T.useEffect)(()=>{c?Ct(c):me().then(Ct,()=>Ct([]))},[c]),(0,T.useEffect)(()=>{fe().then(Tt,()=>Tt([])),h().then(Dt,()=>Dt([]))},[]),(0,T.useEffect)(()=>{let e=!0;return bt(!0),St(null),F(new Set),m||U(S?``:y(j)),de(j||void 0,!0).then(t=>{e&&(vt(t),M(t.path),m||U(S?``:y(t.path)),bt(!1))},t=>{e&&(St(_e(t)),bt(!1))}),()=>{e=!1}},[j,jt,S]),(0,T.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Pt(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),It(0)):b();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Jt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Yt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Pt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||mn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,T.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Jt()):(e.button===4||e.button===9)&&(e.preventDefault(),Yt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&_(t)!==_(j)&&(R(e=>[...e,j]),B([]),At(`files`),M(t))},Jt=()=>{let e=L.at(-1);e!==void 0&&(R(e=>e.slice(0,-1)),B(e=>[j,...e]),M(e))},Yt=()=>{let e=z[0];e!==void 0&&(B(e=>e.slice(1)),R(e=>[...e,j]),M(e))},Xt=(e,t)=>{if(e===`back`){let e=L[t];if(e===void 0)return;R(L.slice(0,t)),B([...L.slice(t+1),j,...z]),M(e);return}let n=z[t];n!==void 0&&(R([...L,j,...z.slice(0,t)]),B(z.slice(t+1)),M(n))};(0,T.useEffect)(()=>{if(a.available)return Te(`picker.navigation`,e=>{switch(e?.direction){case`back`:Jt();break;case`forward`:Yt()}})});let X=N?.path??j,Zt=N?.parent??(j?we(j):null),Qt=(0,T.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,T.useEffect)(()=>{a.available&&X&&a.send({type:`fs.watch`,payload:{paths:[X],owner:Qt}})},[X,Qt]),(0,T.useEffect)(()=>{if(a.available)return()=>a.send({type:`fs.watch`,payload:{paths:[],owner:Qt}})},[Qt]),(0,T.useEffect)(()=>{if(!a.available||!X)return;let e=X;return Te(`fs.measure`,t=>{typeof t?.path==`string`&&_(t.path)===_(e)&&f(e).then(({sizes:t,counts:n})=>{vt(r=>r&&_(r.path)===_(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let $t=(0,T.useRef)(N);$t.current=N;let en=e=>{let t=$t.current?.entries;return!t||!Je(t,e)?!1:(vt(t=>{let n=t?Je(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,T.useEffect)(()=>{if(a.available&&X)return Te(`fs.changed`,e=>{typeof e?.path==`string`&&_(e.path)===_(X)&&(e.entries&&e.entries.length>0&&en(e.entries)||de(X,!0,!1,0,void 0,void 0,!0).then(e=>{vt(e);let t=new Set(e.entries.map(e=>e.fullPath));F(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let tn=(N?.entries??[]).filter(e=>e.isDirectory||S&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),nn=N?{...N,entries:tn}:null,rn=K.open&&K.query.length>0,Z=(0,T.useMemo)(()=>rn?tn.filter(e=>Ve(e.name,K)).map(e=>e.fullPath):[],[rn,tn,K]);(0,T.useEffect)(()=>{It(0)},[K.query,K.matchCase,K.regex,N?.path]);let an=Z.length===0?-1:Math.min(Ft,Z.length-1),on=(0,T.useMemo)(()=>({...K,currentPath:an>=0?Z[an]:null}),[K,an,Z]),Q=J?.defaultView??p(),sn=l??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},cn=(u??Q.showImages)&&sn.mode===`list`,ln=!S||k.length===0,un=P.size===1?[...P][0]:null,dn=un!==null&&(N?.entries.find(e=>e.fullPath===un)?.isDirectory??!1),fn=!m&&ln&&(dn||P.size===0&&Ot.trim().length===0),$=Ot.trim(),pn=$.length>0?Xe($)?$:Ye(X,$):null,mn=()=>{if(yt||xt)return;if(m){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Ee(x(`the_file_name_is_not_valid`));return}let t=k[0]??We[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Xe(e)?e+n:Ye(X,e+n);Le([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=N?.entries.find(e=>_(e.fullPath)===_(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=i?[...P]:[...P].slice(0,1);e.length>0?A(e):pn!==null&&$!==y(X)?A([pn]):ln&&X&&xe([X])},hn=(0,T.useCallback)(e=>{F(new Set(e));let t=e.length===1&&(we(e[0])!==X||N?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!m&&i&&e.length>1?U(e.map(e=>`"${y(e)}"`).join(`, `)):e.length===1&&!(m&&t)?U(y(e[0])):m||U(e.length===0&&!S?y(X):``)},[X,S,N,i,m]),gn=e=>{e.length!==0&&(m?U(y(e[0])):A(e))},_n=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):he(e)},vn=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):m?U(y(e)):S&&A([e])},yn=e=>U(e),bn=async e=>{let t=zt;if(Bt(null),!t||!X)return;let n=e===null?await Ie(X):await Re(X,e);n.ok&&n.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&dt(`all`),Mt(e=>e+1),window.setTimeout(()=>{Ht(n.path),Wt(e=>e+1)},120))},xn=()=>{q(e=>({...e,open:!0})),Pt(e=>e+1)},Sn=!m&&i&&P.size>1,Cn=e=>{It(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},wn=e=>(0,E.jsxs)(it,{children:[(0,E.jsxs)(at,{children:[(0,E.jsx)(ot,{children:x(S||m?`file_name`:`folder_3`)}),(0,E.jsx)(st,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),mn())},placeholder:Sn?x(`count_items_selected`,{count:P.size}):void 0,readOnly:Sn,spellCheck:!1,value:Ot}),S&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(ot,{children:x(`files_of_type`)}),(0,E.jsx)(ve,{onChange:e=>_t(e===`all`||e===`supported`?e:Number(e)),options:w.length>0?[...w.map((e,t)=>({value:String(t),label:ht(e)})),{value:`all`,label:`${x(`all_files`)} (*.*)`}]:[...C.length>0?[{value:`supported`,label:`${x(`supported_files`)} (${C.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${x(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,E.jsxs)(ct,{children:[(0,E.jsx)(lt,{onClick:b,type:`button`,children:x(`cancel`)}),(0,E.jsxs)(ut,{disabled:yt||xt!==null||(m?$.length===0:P.size===0&&$.length===0&&!ln),onClick:mn,type:`button`,children:[(0,E.jsx)(t,{size:12}),m?x(`save_as`):Sn?x(`select_count_files`,{count:P.size}):x(fn?`select_this_folder`:`select_this_file`)]})]}),W!==null&&(0,E.jsx)(Ne,{conflicts:[{source:W.path,destination:W.path,name:y(W.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:W.size,targetModified:W.modified,targetCreated:W.created,samePath:!1,suggestedName:Ze(W.path)}],defaultAction:J?.conflictDefaultAction??d().conflictDefaultAction,move:!1,onResolve:e=>{let t=W.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ye(X,e);Le([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=N?.entries.find(e=>_(e.fullPath)===_(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:J?.conflictRememberChoice??d().conflictRememberChoice,subtitle:x(`an_entry_with_that_name_already_exists`),title:x(`overwrite`)}),V&&(0,E.jsx)(Be,{items:V.direction===`back`?[...L].reverse().map((e,t)=>({label:Se(e),icon:(0,E.jsx)(Ae,{location:e}),tooltip:e,onSelect:()=>{H(null),Xt(`back`,L.length-1-t)}})):z.map((e,t)=>({label:Se(e),icon:(0,E.jsx)(Ae,{location:e}),tooltip:e,onSelect:()=>{H(null),Xt(`forward`,t)}})),onClose:()=>H(null),x:V.x,y:V.y})]}),Tn=(0,E.jsxs)(Qe,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,E.jsxs)($e,{children:[(0,E.jsxs)(et,{children:[(0,E.jsx)(r,{size:16}),x(m?`save_as`:S?`choose_a_file`:`choose_a_folder`)]}),(0,E.jsx)(ye,{onClick:b,title:x(`cancel`),type:`button`,children:(0,E.jsx)(n,{size:12})})]}),(0,E.jsxs)(tt,{children:[(0,E.jsx)(je,{activeKind:G===`overview`?`home`:G===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:S?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:I.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(F(new Set),U(S?``:y(X)),At(`overview`)):e===`gallery`&&S&&(F(new Set),U(``),At(`gallery`))},places:I,recent:Et,recentLimit:10}),(0,E.jsx)(nt,{children:G===`overview`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ke,{drives:wt,theme:be,historyVersion:0,homePath:I.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:S?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:hn,places:I,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),wn(U)]}):G===`gallery`?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ge,{onPick:e=>A([e]),onSelectionChange:hn,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,view:{...pe(),columns:[]}}),wn(U)]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(rt,{children:[(0,E.jsx)(O,{disabled:L.length===0,onClick:Jt,onContextMenu:e=>{if(L.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`back`})},title:x(`back`),type:`button`,children:(0,E.jsx)(le,{})}),(0,E.jsx)(O,{disabled:z.length===0,onClick:Yt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`forward`})},title:x(`forward`),type:`button`,children:(0,E.jsx)(re,{})}),(0,E.jsx)(O,{disabled:!Zt,onClick:()=>Zt&&Y(Zt),title:x(`up_one_level`),type:`button`,children:(0,E.jsx)(ce,{})}),(0,E.jsx)(Me,{onNavigate:Y,path:X}),(0,E.jsx)(O,{onClick:e=>Bt({x:e.clientX,y:e.clientY}),title:x(`new_folder_or_file`),type:`button`,children:(0,E.jsx)(ee,{})}),(0,E.jsx)(O,{onClick:xn,title:x(`search`),type:`button`,children:(0,E.jsx)(te,{})}),Ce.available&&(0,E.jsx)(O,{onClick:e=>Ce.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:(0,E.jsx)(se,{})})]}),K.open&&(0,E.jsx)(Oe,{current:an,focusToken:Nt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),It(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Cn(1),onPrevious:()=>Cn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Rt(e=>e+1)}),(0,E.jsx)(De,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??d().confirmDelete,enableShortcuts:!0,error:xt,find:on,selectMatchesToken:Lt,imageStripHeight:Kt,loading:yt,listing:nn,onImageStripHeight:qt,onOpen:vn,onOpenExternally:_n,onOpenFile:vn,onSelectEntry:gn,onRefresh:()=>Mt(e=>e+1),onSelectionChange:hn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??d().openOnSingleClick,refreshToken:jt,pendingRename:Vt,pendingRenameToken:Ut,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,showDetails:!1,showImages:cn,singleSelect:!i,view:sn}),wn(yn)]})})]}),zt&&(0,E.jsx)(Pe,{creationOnly:!0,directory:X,menu:{x:zt.x,y:zt.y,paths:[],background:!0},onClose:()=>Bt(null),onCreateFile:S?e=>void bn(e):void 0,onCreateFolder:()=>void bn(null),shortcuts:Fe()})]});return s?Tn:(0,qe.createPortal)((0,E.jsx)(Ue,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&b()},children:Tn}),document.body)}function Ye(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Xe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ze(e){let t=y(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Qe=i.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:oe}
    ${({$inline:e})=>e?``:s}
`,$e=i.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,et=i.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,tt=i.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,nt=i.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,rt=i.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,O=i.button`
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
`,it=i.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,at=i.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ot=i.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,st=i(ge)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ct=i(We)`
    gap: 7px;
`,lt=i(v)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ut=i(g)`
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
`;function dt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ft({mode:t,save:r=!1,multiple:ee,extensions:te,types:i,typeIndex:re=0,initial:oe,initialName:s=``,defaultExtension:c=``,lastExtension:se=``}){let l=ae(),ce=ie(),[u,le]=(0,T.useState)(null),d=e(xe(u?.themeMode)),[f,de]=(0,T.useState)({}),[fe,pe]=(0,T.useState)(null),[me,he]=(0,T.useState)(null),[h,g]=(0,T.useState)(null),ge=(0,T.useRef)(0);(0,T.useEffect)(()=>{a.send({type:`app.ready`})},[]),(0,T.useEffect)(()=>(m(e=>new Promise(t=>{g({id:++ge.current,prompt:e,resolve:t})})),()=>m(null)),[]),(0,T.useEffect)(()=>{ue().then(le,()=>void 0)},[]),(0,T.useEffect)(()=>{x(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,T.useEffect)(()=>{b(u?.timeFormat,u?.timeFormatPattern),Ce(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let _=u?.defaultView??p(),v={mode:f.mode??_.mode,iconSize:f.iconSize??_.iconSize,gridSize:f.gridSize??_.gridSize,sort:`name`,sortDescending:!1,columns:fe??_.columns??[`type`,`size`,`modified`]},y=e=>de(t=>({...t,...e}));return(0,E.jsxs)(k,{children:[(0,E.jsxs)(pt,{children:[(0,E.jsx)(A,{children:(0,E.jsx)(ne,{size:17})}),(0,E.jsx)(mt,{...ce,children:l(r?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,E.jsx)(Se,{defaults:p(),onChange:y,onColumns:pe,onShowImages:he,showImages:me??_.showImages,view:v}),(0,E.jsx)(ht,{children:(0,E.jsx)(gt,{onClick:()=>a.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:l(`cancel`),type:`button`,children:(0,E.jsx)(n,{size:12})})})]}),(0,E.jsx)(_t,{children:(0,E.jsx)(D,{extensions:te,types:dt(i),typeIndex:re,initial:oe,initialName:s,defaultExtension:c,lastExtension:se,inline:!0,mode:t,multiple:ee,onCancel:()=>a.send({type:`pick.cancel`}),onSelect:(e,t,n)=>a.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:r,showImages:me??_.showImages,fileView:v,theme:d})}),h&&(0,E.jsx)(w,{action:h.prompt.action,delaySeconds:h.prompt.delaySeconds,hits:h.prompt.hits,onCancel:()=>{h.resolve(!1),g(null)},onConfirm:()=>{h.resolve(!0),g(null)},permanent:h.prompt.permanent},h.id),(0,E.jsx)(S,{}),(0,E.jsx)(C,{}),(0,E.jsx)(o,{})]})}var k=i.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,pt=i.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,A=i.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,mt=i.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ht=i.div`
    display: flex;
    flex-shrink: 0;
`,gt=i.button`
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
`,_t=i.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ft as PickerWindow};