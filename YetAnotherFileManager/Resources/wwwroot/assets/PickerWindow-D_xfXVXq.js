import{$t as e,D as t,E as n,En as r,F as i,O as a,Pt as o,U as s,Zt as c,_ as ee,_n as l,bn as u,f as d,gn as te,i as f,jt as ne,kn as p,nt as re,r as ie,t as m,tn as ae,u as h,vt as oe,w as g,wn as _}from"./buttons-Dfz650f-.js";import{C as se,D as ce,Ft as le,K as v,M as ue,O as de,V as y,Z as fe,c as pe,s as me,ut as he,x as ge,y as _e}from"./ConfirmDialog-DwLZAU7x.js";import{_ as ve,a as b,b as ye,c as be,d as xe,f as Se,g as x,h as S,l as Ce,m as we,p as C,s as Te,u as Ee}from"./main-DVWtc7CB.js";import{H as w,I as De,S as T,T as Oe,V as ke,b as E,d as Ae,g as je,h as D,l as Me,rt as Ne,y as O,z as k}from"./scrollbars-C8Mm-Bs4.js";import{L as Pe}from"./share-JKi9rqYX.js";import{b as Fe,i as Ie,m as Le,y as Re}from"./dialogs-C8cvds0C.js";import{a as ze,s as Be}from"./grouping-Bl9rekKp.js";import{l as Ve,s as He}from"./storage-Dw2S0k7E.js";import{r as Ue,t as We}from"./dialog-DbCYEBfP.js";import{n as A}from"./inputs-CT2x_gAu.js";import{u as Ge}from"./ssh-CzXygTXR.js";import{t as Ke}from"./FileList-CYmfH_a6.js";import{t as qe}from"./GalleryView-Gqzl79bp.js";import{t as Je}from"./OverviewView-BWXwiBJ4.js";import{t as Ye}from"./SelectMenu-Cp3865hu.js";import{t as Xe}from"./viewMode-Duz4pYZG.js";import{t as Ze}from"./ViewMenu-CTPtKYI1.js";var j=p(r(),1),Qe=Ne();function $e(e,t){let n=new Map(t.map(e=>[k(e.path),e]));return t.every(t=>e.some(e=>k(e.fullPath)===k(t.path)))?e.map(e=>{let t=n.get(k(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var M=l();function et({initial:e=``,mode:r=`folder`,multiple:c=!1,extensions:ee,types:l,typeIndex:d=0,inline:f=!1,places:p,fileView:ie,showImages:ae,visibilityVersion:h=0,save:g=!1,initialName:_=``,defaultExtension:le=``,lastExtension:y=``,theme:_e,platform:b,onCancel:ye,onSelect:xe}){let S=te(),Ce=ve(),we=ze(`picker`),C=r===`file`,w=ee??[],E=l??[],Ae=le.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,Me]=(0,j.useState)(()=>{if(E.length===0)return w.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(d>=2&&d<=E.length)return d-1;let t=e(Ae);if(t>=0)return t;let n=_.lastIndexOf(`.`),r=n>0?e([_.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(y.length>0?[y.startsWith(`.`)?y.toLowerCase():`.${y}`.toLowerCase()]:[]);return i>=0?i:d>=1&&d<=E.length?d-1:0}),Ne=typeof D==`number`?E[D]??null:null,O=typeof D==`number`?Ne?.extensions??[]:D===`supported`?w:[],We=typeof D==`number`?D+1:0,A=(e,t=We)=>xe(e,t,O[0]??``),Ze=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),et=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Ze(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{Me(e),W(t=>_t(t,typeof e==`number`?E[e]??null:null))},[P,F]=(0,j.useState)(e),[I,yt]=(0,j.useState)(null),[bt,xt]=(0,j.useState)(!0),[St,Ct]=(0,j.useState)(null),[L,R]=(0,j.useState)(()=>new Set),[wt,Tt]=(0,j.useState)(p??[]),[Et,Dt]=(0,j.useState)([]),[Ot,kt]=(0,j.useState)([]),[z,B]=(0,j.useState)([]),[V,H]=(0,j.useState)([]),[At,U]=(0,j.useState)(null),[jt,W]=(0,j.useState)(()=>{let e=O[0]??``,t=_.lastIndexOf(`.`);return e.length===0||t<=0?_:Ze(_.slice(t).toLowerCase())?_.slice(0,t)+e:_}),[G,Mt]=(0,j.useState)(null),[Nt,Pt]=(0,j.useState)(`files`),[Ft,It]=(0,j.useState)(0),[K,q]=(0,j.useState)(He),[Lt,Rt]=(0,j.useState)(0),[zt,Bt]=(0,j.useState)(0),[Vt,Ht]=(0,j.useState)(0),[Ut,Wt]=(0,j.useState)(null),[Gt,Kt]=(0,j.useState)(null),[qt,Jt]=(0,j.useState)(0),[J,Yt]=(0,j.useState)(null),[Xt,Zt]=(0,j.useState)(()=>pe().imageStripHeight);(0,j.useEffect)(()=>{fe().then(Yt,()=>Yt(null))},[]),(0,j.useEffect)(()=>{p?Tt(p):ce().then(Tt,()=>Tt([]))},[p]),(0,j.useEffect)(()=>{se().then(Dt,()=>Dt([])),de().then(kt,()=>kt([]))},[]),(0,j.useEffect)(()=>{let e=!0;return xt(!0),Ct(null),R(new Set),g||W(C?``:T(P)),ge(P||void 0,!0).then(t=>{e&&(yt(t),F(t.path),g||W(C?``:T(t.path)),xt(!1))},t=>{e&&(Ct(Oe(t)),xt(!1))}),()=>{e=!1}},[P,Ft,C,h]),(0,j.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Rt(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Bt(0)):ye();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Qt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),$t();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Rt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||vn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,j.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Qt()):(e.button===4||e.button===9)&&(e.preventDefault(),$t())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&k(t)!==k(P)&&(B(e=>[...e,P]),H([]),Pt(`files`),F(t))},Qt=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[P,...e]),F(e))},$t=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,P]),F(e))},en=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),P,...V]),F(e);return}let n=V[t];n!==void 0&&(B([...z,P,...V.slice(0,t)]),H(V.slice(t+1)),F(n))};(0,j.useEffect)(()=>{if(u.available)return je(`picker.navigation`,e=>{switch(e?.direction){case`back`:Qt();break;case`forward`:$t()}})});let X=I?.path??P,tn=I?.parent??(P?ke(P):null),nn=(0,j.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,j.useEffect)(()=>{u.available&&X&&u.send({type:`fs.watch`,payload:{paths:[X],owner:nn}})},[X,nn]),(0,j.useEffect)(()=>{if(u.available)return()=>u.send({type:`fs.watch`,payload:{paths:[],owner:nn}})},[nn]),(0,j.useEffect)(()=>{if(!u.available||!X)return;let e=X;return je(`fs.measure`,t=>{typeof t?.path==`string`&&k(t.path)===k(e)&&he(e).then(({sizes:t,counts:n})=>{yt(r=>r&&k(r.path)===k(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let rn=(0,j.useRef)(I);rn.current=I;let an=e=>{let t=rn.current?.entries;return!t||!$e(t,e)?!1:(yt(t=>{let n=t?$e(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,j.useEffect)(()=>{if(u.available&&X)return je(`fs.changed`,e=>{typeof e?.path==`string`&&k(e.path)===k(X)&&(e.entries&&e.entries.length>0&&an(e.entries)||ge(X,!0,!1,0,void 0,void 0,!0).then(e=>{yt(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let on=(I?.entries??[]).filter(e=>e.isDirectory||C&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),sn=I?{...I,entries:on}:null,cn=K.open&&K.query.length>0,Z=(0,j.useMemo)(()=>cn?on.filter(e=>Ve(e.name,K)).map(e=>e.fullPath):[],[cn,on,K]);(0,j.useEffect)(()=>{Bt(0)},[K.query,K.matchCase,K.regex,I?.path]);let ln=Z.length===0?-1:Math.min(zt,Z.length-1),un=(0,j.useMemo)(()=>({...K,currentPath:ln>=0?Z[ln]:null}),[K,ln,Z]),Q=J?.defaultView??pe(),dn=ie??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},fn=(ae??Q.showImages)&&Xe(dn.mode,I?.entries)===`list`,pn=!C||O.length===0,mn=L.size===1?[...L][0]:null,hn=mn!==null&&(I?.entries.find(e=>e.fullPath===mn)?.isDirectory??!1),gn=!g&&pn&&(hn||L.size===0&&jt.trim().length===0),$=jt.trim(),_n=$.length>0?nt($)?$:tt(X,$):null,vn=()=>{if(bt||St)return;if(g){let e=$;if(e.length===0)return;if(!De(e,b)){Ie(S(`the_file_name_is_not_valid`));return}let t=O[0]??Ae[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=nt(e)?e+n:tt(X,e+n);Le([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=I?.entries.find(e=>k(e.fullPath)===k(r));Mt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=c?[...L]:[...L].slice(0,1);e.length>0?A(e):_n!==null&&$!==T(X)?A([_n]):pn&&X&&xe([X])},yn=(0,j.useCallback)(e=>{R(new Set(e));let t=e.length===1&&(ke(e[0])!==X||I?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!g&&c&&e.length>1?W(e.map(e=>`"${T(e)}"`).join(`, `)):e.length===1&&!(g&&t)?W(T(e[0])):g||W(e.length===0&&!C?T(X):``)},[X,C,I,c,g]),bn=e=>{e.length!==0&&(g?W(T(e[0])):A(e))},xn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):ue(e)},Sn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):g?W(T(e)):C&&A([e])},Cn=e=>W(e),wn=async(e,t=!1)=>{let n=Ut;if(Wt(null),!n||!X)return;let r=e===null?await Fe(X,t):await Re(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&Me(`all`),It(e=>e+1),window.setTimeout(()=>{Kt(r.path),Jt(e=>e+1)},120))},Tn=()=>{q(e=>({...e,open:!0})),Rt(e=>e+1)},En=!g&&c&&L.size>1,Dn=e=>{Bt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},On=e=>(0,M.jsxs)(ut,{children:[(0,M.jsxs)(dt,{children:[(0,M.jsx)(ft,{children:S(C||g?`file_name`:`folder_3`)}),(0,M.jsx)(pt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),vn())},placeholder:En?S(`count_items_selected`,{count:L.size}):void 0,readOnly:En,spellCheck:!1,value:jt}),C&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(ft,{children:S(`files_of_type`)}),(0,M.jsx)(Ye,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:et(e)})),{value:`all`,label:`${S(`all_files`)} (*.*)`}]:[...w.length>0?[{value:`supported`,label:`${S(`supported_files`)} (${w.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${S(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,M.jsxs)(mt,{children:[(0,M.jsx)(ht,{onClick:ye,type:`button`,children:S(`cancel`)}),(0,M.jsxs)(gt,{disabled:bt||St!==null||(g?$.length===0:L.size===0&&$.length===0&&!pn),onClick:vn,type:`button`,children:[(0,M.jsx)(i,{size:12}),g?S(`save_as`):En?S(`select_count_files`,{count:L.size}):S(gn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,M.jsx)(Se,{conflicts:[{source:G.path,destination:G.path,name:T(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:rt(G.path)}],defaultAction:J?.conflictDefaultAction??v().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;Mt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=tt(X,e);Le([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=I?.entries.find(e=>k(e.fullPath)===k(t));Mt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:J?.conflictRememberChoice??v().conflictRememberChoice,subtitle:S(`an_entry_with_that_name_already_exists`),title:S(`overwrite`)}),At&&(0,M.jsx)(Be,{items:At.direction===`back`?[...z].reverse().map((e,t)=>({label:Ce(e),icon:(0,M.jsx)(x,{location:e}),tooltip:e,onSelect:()=>{U(null),en(`back`,z.length-1-t)}})):V.map((e,t)=>({label:Ce(e),icon:(0,M.jsx)(x,{location:e}),tooltip:e,onSelect:()=>{U(null),en(`forward`,t)}})),onClose:()=>U(null),x:At.x,y:At.y})]}),kn=(0,M.jsxs)(it,{$inline:f,role:`dialog`,"aria-modal":!f,children:[!f&&(0,M.jsxs)(at,{children:[(0,M.jsxs)(ot,{children:[(0,M.jsx)(re,{size:16}),S(g?`save_as`:C?`choose_a_file`:`choose_a_folder`)]}),(0,M.jsx)(m,{onClick:ye,title:S(`cancel`),type:`button`,children:(0,M.jsx)(s,{size:12})})]}),(0,M.jsxs)(st,{children:[(0,M.jsx)(Te,{activeKind:Nt===`overview`?`home`:Nt===`gallery`?`gallery`:`files`,currentPath:X,drives:Et,hiddenPanels:[`share`,`ssh`],hiddenViews:C?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:wt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(C?``:T(X)),Pt(`overview`)):e===`gallery`&&C&&(R(new Set),W(``),Pt(`gallery`))},places:wt,recent:Ot,recentLimit:10}),(0,M.jsx)(ct,{children:Nt===`overview`?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Je,{drives:Et,theme:_e,historyVersion:0,homePath:wt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:C?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:yn,places:wt,platform:b,readOnly:!0,recent:Ot,recentLimit:10,visibilityVersion:h}),On(W)]}):Nt===`gallery`?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(qe,{onPick:e=>A([e]),onSelectionChange:yn,platform:b,showCheckboxes:J?.showCheckboxes??v().showCheckboxes,visibilityVersion:h,view:{...me(),columns:[]}}),On(W)]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(lt,{children:[(0,M.jsx)(N,{disabled:z.length===0,onClick:Qt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:S(`back`),type:`button`,children:(0,M.jsx)(n,{})}),(0,M.jsx)(N,{disabled:V.length===0,onClick:$t,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:S(`forward`),type:`button`,children:(0,M.jsx)(t,{})}),(0,M.jsx)(N,{disabled:!tn,onClick:()=>tn&&Y(tn),title:S(`up_one_level`),type:`button`,children:(0,M.jsx)(a,{})}),(0,M.jsx)(be,{onNavigate:Y,path:X}),(0,M.jsx)(N,{onClick:e=>Wt({x:e.clientX,y:e.clientY}),title:S(`new_folder_or_file`),type:`button`,children:(0,M.jsx)(ne,{})}),(0,M.jsx)(N,{onClick:Tn,title:S(`search`),type:`button`,children:(0,M.jsx)(o,{})}),we.available&&(0,M.jsx)(N,{onClick:e=>we.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,M.jsx)(oe,{})})]}),K.open&&(0,M.jsx)(Ee,{current:ln,focusToken:Lt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Bt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Dn(1),onPrevious:()=>Dn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Ht(e=>e+1)}),(0,M.jsx)(Ke,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??v().confirmDelete,enableShortcuts:!0,error:St,find:un,selectMatchesToken:Vt,imageStripHeight:Xt,loading:bt,listing:sn,onImageStripHeight:Zt,onOpen:Sn,onOpenExternally:xn,onOpenFile:Sn,onSelectEntry:bn,onRefresh:()=>It(e=>e+1),onSelectionChange:yn,platform:b,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??v().openOnSingleClick,refreshToken:Ft,pendingRename:Gt,pendingRenameToken:qt,showCheckboxes:J?.showCheckboxes??v().showCheckboxes,showDetails:!1,showImages:fn,singleSelect:!c,view:dn}),On(Cn)]})})]}),Ut&&(0,M.jsx)(Ge,{creationOnly:!0,directory:X,menu:{x:Ut.x,y:Ut.y,paths:[],background:!0},onClose:()=>Wt(null),onCreateFile:C?e=>void wn(e):void 0,onCreateFolder:e=>void wn(null,e),platform:b,shortcuts:Pe()})]});return f?kn:(0,Qe.createPortal)((0,M.jsx)(Ue,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&ye()},children:kn}),document.body)}function tt(e,t){let n=w(e);return e.endsWith(n)?e+t:e+n+t}function nt(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function rt(e){let t=T(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var it=_.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:h}
    ${({$inline:e})=>e?``:ee}
`,at=_.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,ot=_.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,st=_.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ct=_.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,lt=_.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${d}
`,N=_.button`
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
`,ut=_.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${h}
`,dt=_.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ft=_.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,pt=_(A)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,mt=_(We)`
    gap: 7px;
`,ht=_(ie)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,gt=_(f)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border-color: transparent;
    background: var(--accent-gradient);
    color: var(--selection-ink, #fff);
    font-size: 11px;

    &:hover:not(:disabled) {
        border-color: transparent;
        color: var(--selection-ink, #fff);
        filter: brightness(1.08);
    }

    &:disabled {
        opacity: 0.4;
    }
`,_t=30,vt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function P(){let[e,t]=(0,j.useState)(null),n=D();return(0,j.useEffect)(()=>{if(!n||!u.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,u.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,c=window.outerWidth-window.innerWidth,ee=window.outerHeight-window.innerHeight,l={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-c,height:e.main.height*s-ee};t(e=>e&&vt(e,l)?e:l)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<_t||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function F(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function I({mode:t,save:n=!1,multiple:r,extensions:i,types:a,typeIndex:o=0,initial:ee,initialName:l=``,defaultExtension:d=``,lastExtension:f=``}){let ne=te(),p=ae(),re=Ce(),ie=P(),[m,h]=(0,j.useState)(null),[oe,_]=(0,j.useState)(void 0),[se,ce]=(0,j.useState)(null),[v,ue]=(0,j.useState)(0),de=c(Ae(m?.themeMode)),[me,he]=(0,j.useState)({}),[ge,ve]=(0,j.useState)(null),[be,Se]=(0,j.useState)(null),[x,Te]=(0,j.useState)(null),Ee=(0,j.useRef)(0);(0,j.useEffect)(()=>{u.send({type:`app.ready`})},[]),(0,j.useEffect)(()=>(le(e=>new Promise(t=>{Te({id:++Ee.current,prompt:e,resolve:t})})),()=>le(null)),[]),(0,j.useEffect)(()=>{fe().then(h,()=>void 0),ye().then(e=>_(e.platform),()=>void 0),_e().then(ce,()=>ce(null))},[]),(0,j.useEffect)(()=>{Me(m?.accentColor,m?.secondaryColor,de)},[m?.accentColor,m?.secondaryColor,de]),(0,j.useEffect)(()=>{b(m?.fonts)},[m?.fonts]),(0,j.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!m?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[m?.backgroundSource]),(0,j.useEffect)(()=>{E(m?.timeFormat,m?.timeFormatPattern),O(m?.relativeTime,m?.relativeTimeWindowMinutes)},[m?.timeFormat,m?.timeFormatPattern,m?.relativeTime,m?.relativeTimeWindowMinutes]);let w=m?.defaultView??pe(),De={mode:me.mode??w.mode,iconSize:me.iconSize??w.iconSize,gridSize:me.gridSize??w.gridSize,sort:`name`,sortDescending:!1,columns:ge??w.columns??[`type`,`size`,`modified`],showListCategories:w.showListCategories??!1,showGridCategories:w.showGridCategories??!0},T=e=>he(t=>({...t,...e})),Oe=se?.showHidden??m?.showHidden??!1,ke=e=>{y(e).then(e=>{ce(e),h(t=>t&&{...t,showHidden:e.showHidden}),ue(e=>e+1)},()=>void 0)};return(0,M.jsxs)(yt,{$rounded:re,children:[(0,M.jsx)(S,{bounds:ie,settings:m,theme:de}),(0,M.jsxs)(bt,{children:[(0,M.jsx)(xt,{children:(0,M.jsx)(g,{size:20})}),(0,M.jsx)(St,{...p,children:ne(n?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,M.jsx)(Ze,{autoMode:!0,defaults:pe(),onChange:T,onColumns:ve,onShowImages:Se,showImages:be??w.showImages,toggles:[{id:`hidden`,label:ne(`show_hidden_files`),checked:Oe,onChange:ke}],togglesTitle:`display`,view:De}),(0,M.jsx)(Ct,{children:(0,M.jsx)(L,{onClick:()=>u.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ne(`cancel`),type:`button`,children:(0,M.jsx)(s,{size:12})})})]}),(0,M.jsx)(R,{children:(0,M.jsx)(et,{extensions:i,types:F(a),typeIndex:o,initial:ee,initialName:l,defaultExtension:d,lastExtension:f,inline:!0,mode:t,multiple:r,platform:oe,onCancel:()=>u.send({type:`pick.cancel`}),onSelect:(e,t,n)=>u.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:n,showImages:be??w.showImages,fileView:De,visibilityVersion:v,theme:de})}),x&&(0,M.jsx)(we,{action:x.prompt.action,delaySeconds:x.prompt.delaySeconds,hits:x.prompt.hits,onCancel:()=>{x.resolve(!1),Te(null)},onConfirm:()=>{x.resolve(!0),Te(null)},permanent:x.prompt.permanent},x.id),(0,M.jsx)(C,{}),(0,M.jsx)(xe,{}),(0,M.jsx)(e,{})]})}var yt=_.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,bt=_.header`
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    font-family: var(--font-title), var(--font-cjk);
    user-select: none;
    -webkit-user-select: none;

    html.has-wallpaper & {
        background: transparent;
        isolation: isolate;

        &::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background: rgba(var(--bg-rgb), 0.5);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            pointer-events: none;
        }
    }
`,xt=_.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,St=_.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ct=_.div`
    display: flex;
    flex-shrink: 0;
`,L=_.button`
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
`,R=_.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex: 1;
    min-height: 0;
    background: radial-gradient(1200px 650px at 12% -10%, rgba(var(--accent-secondary-rgb), 0.12), transparent 60%),
    radial-gradient(900px 520px at 110% 18%, rgba(var(--accent-rgb), 0.09), transparent 55%),
    linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-media) 100%);

    html.has-wallpaper & {
        background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.3));
    }

    html.has-wallpaper[data-theme="light"] & {
        background: transparent;
    }
`;export{I as PickerWindow};