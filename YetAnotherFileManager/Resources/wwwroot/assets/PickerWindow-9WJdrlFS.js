import{At as e,Cn as t,D as n,E as r,H as i,Nt as ee,O as a,On as o,P as te,Qt as s,Tn as c,Xt as ne,_ as l,_t as re,en as u,f as d,gn as ie,hn as ae,i as oe,r as f,t as se,tt as ce,u as p,w as le,yn as m}from"./buttons-BdGfPVuI.js";import{D as h,G as g,O as ue,Pt as _,S as de,X as fe,b as pe,c as me,j as he,lt as ge,s as v}from"./ConfirmDialog-CegsPeVp.js";import{_ as _e,a as ve,b as y,c as ye,d as b,f as x,g as be,h as xe,l as S,m as Se,p as Ce,s as we,u as Te}from"./main-Cn-19flO.js";import{H as C,I as Ee,S as w,T as De,V as Oe,b as T,d as E,g as ke,h as Ae,l as D,rt as je,y as Me,z as O}from"./scrollbars-BDwrgU_d.js";import{L as Ne}from"./share-CMMzQzui.js";import{b as Pe,i as Fe,m as Ie,y as Le}from"./dialogs-DLaw15eb.js";import{a as Re,s as ze}from"./grouping-CrBdUmtZ.js";import{l as Be,s as Ve}from"./storage-DLiW4MCN.js";import{r as He,t as k}from"./dialog-Btuf-pZ0.js";import{r as Ue,t as We}from"./SelectMenu-BooIfyW4.js";import{u as Ge}from"./ssh-DXJYXpUW.js";import{t as Ke}from"./FileList-DUlr-x-V.js";import{t as qe}from"./GalleryView-CbAP0oZq.js";import{t as Je}from"./OverviewView-BiIIe_Xo.js";import{t as A}from"./ViewMenu-DNUlFVBH.js";var j=o(c(),1),Ye=je();function Xe(e,t){let n=new Map(t.map(e=>[O(e.path),e]));return t.every(t=>e.some(e=>O(e.fullPath)===O(t.path)))?e.map(e=>{let t=n.get(O(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var M=ie();function Ze({initial:t=``,mode:o=`folder`,multiple:s=!1,extensions:c,types:ne,typeIndex:l=0,inline:u=!1,places:d,fileView:ie,showImages:oe,save:f=!1,initialName:p=``,defaultExtension:le=``,lastExtension:_=``,theme:ve,platform:y,onCancel:b,onSelect:xe}){let S=ae(),Se=_e(),Ce=Re(`picker`),C=o===`file`,T=c??[],E=ne??[],Ae=le.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,je]=(0,j.useState)(()=>{if(E.length===0)return T.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(l>=2&&l<=E.length)return l-1;let t=e(Ae);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:l>=1&&l<=E.length?l-1:0}),Me=typeof D==`number`?E[D]??null:null,k=typeof D==`number`?Me?.extensions??[]:D===`supported`?T:[],Ue=typeof D==`number`?D+1:0,A=(e,t=Ue)=>xe(e,t,k[0]??``),Ze=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),mt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},ht=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Ze(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},gt=e=>{je(e),G(t=>ht(t,typeof e==`number`?E[e]??null:null))},[P,F]=(0,j.useState)(t),[I,L]=(0,j.useState)(null),[_t,vt]=(0,j.useState)(!0),[yt,bt]=(0,j.useState)(null),[R,z]=(0,j.useState)(()=>new Set),[xt,St]=(0,j.useState)(d??[]),[Ct,wt]=(0,j.useState)([]),[Tt,Et]=(0,j.useState)([]),[B,V]=(0,j.useState)([]),[H,U]=(0,j.useState)([]),[Dt,W]=(0,j.useState)(null),[Ot,G]=(0,j.useState)(()=>{let e=k[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:Ze(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[K,kt]=(0,j.useState)(null),[At,jt]=(0,j.useState)(`files`),[Mt,Nt]=(0,j.useState)(0),[q,J]=(0,j.useState)(Ve),[Pt,Ft]=(0,j.useState)(0),[It,Lt]=(0,j.useState)(0),[Rt,zt]=(0,j.useState)(0),[Bt,Vt]=(0,j.useState)(null),[Ht,Ut]=(0,j.useState)(null),[Wt,Gt]=(0,j.useState)(0),[Y,Kt]=(0,j.useState)(null),[qt,Jt]=(0,j.useState)(()=>me().imageStripHeight);(0,j.useEffect)(()=>{fe().then(Kt,()=>Kt(null))},[]),(0,j.useEffect)(()=>{d?St(d):h().then(St,()=>St([]))},[d]),(0,j.useEffect)(()=>{de().then(wt,()=>wt([])),ue().then(Et,()=>Et([]))},[]),(0,j.useEffect)(()=>{let e=!0;return vt(!0),bt(null),z(new Set),f||G(C?``:w(P)),pe(P||void 0,!0).then(t=>{e&&(L(t),F(t.path),f||G(C?``:w(t.path)),vt(!1))},t=>{e&&(bt(De(t)),vt(!1))}),()=>{e=!1}},[P,Mt,C]),(0,j.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),J(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){q.open?(J(e=>({...e,open:!1,query:``})),Lt(0)):b();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),J(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||gn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,j.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let X=e=>{let t=e.trim();t.length!==0&&O(t)!==O(P)&&(V(e=>[...e,P]),U([]),jt(`files`),F(t))},Yt=()=>{let e=B.at(-1);e!==void 0&&(V(e=>e.slice(0,-1)),U(e=>[P,...e]),F(e))},Xt=()=>{let e=H[0];e!==void 0&&(U(e=>e.slice(1)),V(e=>[...e,P]),F(e))},Zt=(e,t)=>{if(e===`back`){let e=B[t];if(e===void 0)return;V(B.slice(0,t)),U([...B.slice(t+1),P,...H]),F(e);return}let n=H[t];n!==void 0&&(V([...B,P,...H.slice(0,t)]),U(H.slice(t+1)),F(n))};(0,j.useEffect)(()=>{if(m.available)return ke(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let Z=I?.path??P,Qt=I?.parent??(P?Oe(P):null),$t=(0,j.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,j.useEffect)(()=>{m.available&&Z&&m.send({type:`fs.watch`,payload:{paths:[Z],owner:$t}})},[Z,$t]),(0,j.useEffect)(()=>{if(m.available)return()=>m.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,j.useEffect)(()=>{if(!m.available||!Z)return;let e=Z;return ke(`fs.measure`,t=>{typeof t?.path==`string`&&O(t.path)===O(e)&&ge(e).then(({sizes:t,counts:n})=>{L(r=>r&&O(r.path)===O(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[Z]);let en=(0,j.useRef)(I);en.current=I;let tn=e=>{let t=en.current?.entries;return!t||!Xe(t,e)?!1:(L(t=>{let n=t?Xe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,j.useEffect)(()=>{if(m.available&&Z)return ke(`fs.changed`,e=>{typeof e?.path==`string`&&O(e.path)===O(Z)&&(e.entries&&e.entries.length>0&&tn(e.entries)||pe(Z,!0,!1,0,void 0,void 0,!0).then(e=>{L(e);let t=new Set(e.entries.map(e=>e.fullPath));z(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[Z]);let nn=(I?.entries??[]).filter(e=>e.isDirectory||C&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=I?{...I,entries:nn}:null,an=q.open&&q.query.length>0,Q=(0,j.useMemo)(()=>an?nn.filter(e=>Be(e.name,q)).map(e=>e.fullPath):[],[an,nn,q]);(0,j.useEffect)(()=>{Lt(0)},[q.query,q.matchCase,q.regex,I?.path]);let on=Q.length===0?-1:Math.min(It,Q.length-1),sn=(0,j.useMemo)(()=>({...q,currentPath:on>=0?Q[on]:null}),[q,on,Q]),cn=Y?.defaultView??me(),ln=ie??{mode:cn.mode,iconSize:cn.iconSize,gridSize:cn.gridSize,sort:`name`,sortDescending:!1,columns:cn.columns??[`type`,`size`,`modified`]},un=(oe??cn.showImages)&&ln.mode===`list`,dn=!C||k.length===0,fn=R.size===1?[...R][0]:null,pn=fn!==null&&(I?.entries.find(e=>e.fullPath===fn)?.isDirectory??!1),mn=!f&&dn&&(pn||R.size===0&&Ot.trim().length===0),$=Ot.trim(),hn=$.length>0?$e($)?$:Qe(Z,$):null,gn=()=>{if(_t||yt)return;if(f){let e=$;if(e.length===0)return;if(!Ee(e,y)){Fe(S(`the_file_name_is_not_valid`));return}let t=k[0]??Ae[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=$e(e)?e+n:Qe(Z,e+n);Ie([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=I?.entries.find(e=>O(e.fullPath)===O(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=s?[...R]:[...R].slice(0,1);e.length>0?A(e):hn!==null&&$!==w(Z)?A([hn]):dn&&Z&&xe([Z])},_n=(0,j.useCallback)(e=>{z(new Set(e));let t=e.length===1&&(Oe(e[0])!==Z||I?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&s&&e.length>1?G(e.map(e=>`"${w(e)}"`).join(`, `)):e.length===1&&!(f&&t)?G(w(e[0])):f||G(e.length===0&&!C?w(Z):``)},[Z,C,I,s,f]),vn=e=>{e.length!==0&&(f?G(w(e[0])):A(e))},yn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?X(e):he(e)},bn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?X(e):f?G(w(e)):C&&A([e])},xn=e=>G(e),Sn=async(e,t=!1)=>{let n=Bt;if(Vt(null),!n||!Z)return;let r=e===null?await Pe(Z,t):await Le(Z,e);r.ok&&r.path!==null&&(J(e=>({...e,open:!1,query:``})),e!==null&&je(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ut(r.path),Gt(e=>e+1)},120))},Cn=()=>{J(e=>({...e,open:!0})),Ft(e=>e+1)},wn=!f&&s&&R.size>1,Tn=e=>{Lt(t=>Q.length===0?0:(t+e+Q.length)%Q.length)},En=e=>(0,M.jsxs)(st,{children:[(0,M.jsxs)(ct,{children:[(0,M.jsx)(lt,{children:S(C||f?`file_name`:`folder_3`)}),(0,M.jsx)(ut,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),gn())},placeholder:wn?S(`count_items_selected`,{count:R.size}):void 0,readOnly:wn,spellCheck:!1,value:Ot}),C&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(lt,{children:S(`files_of_type`)}),(0,M.jsx)(We,{onChange:e=>gt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:mt(e)})),{value:`all`,label:`${S(`all_files`)} (*.*)`}]:[...T.length>0?[{value:`supported`,label:`${S(`supported_files`)} (${T.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${S(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,M.jsxs)(dt,{children:[(0,M.jsx)(ft,{onClick:b,type:`button`,children:S(`cancel`)}),(0,M.jsxs)(pt,{disabled:_t||yt!==null||(f?$.length===0:R.size===0&&$.length===0&&!dn),onClick:gn,type:`button`,children:[(0,M.jsx)(te,{size:12}),f?S(`save_as`):wn?S(`select_count_files`,{count:R.size}):S(mn?`select_this_folder`:`select_this_file`)]})]}),K!==null&&(0,M.jsx)(x,{conflicts:[{source:K.path,destination:K.path,name:w(K.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:K.size,targetModified:K.modified,targetCreated:K.created,samePath:!1,suggestedName:et(K.path)}],defaultAction:Y?.conflictDefaultAction??g().conflictDefaultAction,move:!1,onResolve:e=>{let t=K.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Qe(Z,e);Ie([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=I?.entries.find(e=>O(e.fullPath)===O(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:Y?.conflictRememberChoice??g().conflictRememberChoice,subtitle:S(`an_entry_with_that_name_already_exists`),title:S(`overwrite`)}),Dt&&(0,M.jsx)(ze,{items:Dt.direction===`back`?[...B].reverse().map((e,t)=>({label:Se(e),icon:(0,M.jsx)(be,{location:e}),tooltip:e,onSelect:()=>{W(null),Zt(`back`,B.length-1-t)}})):H.map((e,t)=>({label:Se(e),icon:(0,M.jsx)(be,{location:e}),tooltip:e,onSelect:()=>{W(null),Zt(`forward`,t)}})),onClose:()=>W(null),x:Dt.x,y:Dt.y})]}),Dn=(0,M.jsxs)(tt,{$inline:u,role:`dialog`,"aria-modal":!u,children:[!u&&(0,M.jsxs)(nt,{children:[(0,M.jsxs)(rt,{children:[(0,M.jsx)(ce,{size:16}),S(f?`save_as`:C?`choose_a_file`:`choose_a_folder`)]}),(0,M.jsx)(se,{onClick:b,title:S(`cancel`),type:`button`,children:(0,M.jsx)(i,{size:12})})]}),(0,M.jsxs)(it,{children:[(0,M.jsx)(we,{activeKind:At===`overview`?`home`:At===`gallery`?`gallery`:`files`,currentPath:Z,drives:Ct,hiddenPanels:[`share`,`ssh`],hiddenViews:C?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:xt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>X(e),onOpenView:e=>{e===`home`?(z(new Set),G(C?``:w(Z)),jt(`overview`)):e===`gallery`&&C&&(z(new Set),G(``),jt(`gallery`))},places:xt,recent:Tt,recentLimit:10}),(0,M.jsx)(at,{children:At===`overview`?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Je,{drives:Ct,theme:ve,historyVersion:0,homePath:xt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>X(e),onPick:C?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:_n,places:xt,platform:y,readOnly:!0,recent:Tt,recentLimit:10,visibilityVersion:0}),En(G)]}):At===`gallery`?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(qe,{onPick:e=>A([e]),onSelectionChange:_n,platform:y,showCheckboxes:Y?.showCheckboxes??g().showCheckboxes,view:{...v(),columns:[]}}),En(G)]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(ot,{children:[(0,M.jsx)(N,{disabled:B.length===0,onClick:Yt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();W({x:t.left,y:t.bottom+4,direction:`back`})},title:S(`back`),type:`button`,children:(0,M.jsx)(r,{})}),(0,M.jsx)(N,{disabled:H.length===0,onClick:Xt,onContextMenu:e=>{if(H.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();W({x:t.left,y:t.bottom+4,direction:`forward`})},title:S(`forward`),type:`button`,children:(0,M.jsx)(n,{})}),(0,M.jsx)(N,{disabled:!Qt,onClick:()=>Qt&&X(Qt),title:S(`up_one_level`),type:`button`,children:(0,M.jsx)(a,{})}),(0,M.jsx)(ye,{onNavigate:X,path:Z}),(0,M.jsx)(N,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:S(`new_folder_or_file`),type:`button`,children:(0,M.jsx)(e,{})}),(0,M.jsx)(N,{onClick:Cn,title:S(`search`),type:`button`,children:(0,M.jsx)(ee,{})}),Ce.available&&(0,M.jsx)(N,{onClick:e=>Ce.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,M.jsx)(re,{})})]}),q.open&&(0,M.jsx)(Te,{current:on,focusToken:Pt,matchCase:q.matchCase,mode:q.mode,onClose:()=>{J(e=>({...e,open:!1,query:``})),Lt(0)},onMatchCase:()=>J(e=>({...e,matchCase:!e.matchCase})),onMode:()=>J(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Tn(1),onPrevious:()=>Tn(-1),onQuery:e=>J(t=>({...t,query:e})),onRegex:()=>J(e=>({...e,regex:!e.regex})),query:q.query,regex:q.regex,total:Q.length,onSelectMatches:()=>zt(e=>e+1)}),(0,M.jsx)(Ke,{allowBackgroundMenu:!0,confirmDelete:Y?.confirmDelete??g().confirmDelete,enableShortcuts:!0,error:yt,find:sn,selectMatchesToken:Rt,imageStripHeight:qt,loading:_t,listing:rn,onImageStripHeight:Jt,onOpen:bn,onOpenExternally:yn,onOpenFile:bn,onSelectEntry:vn,onRefresh:()=>Nt(e=>e+1),onSelectionChange:_n,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:Y?.openOnSingleClick??g().openOnSingleClick,refreshToken:Mt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:Y?.showCheckboxes??g().showCheckboxes,showDetails:!1,showImages:un,singleSelect:!s,view:ln}),En(xn)]})})]}),Bt&&(0,M.jsx)(Ge,{creationOnly:!0,directory:Z,menu:{x:Bt.x,y:Bt.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:C?e=>void Sn(e):void 0,onCreateFolder:e=>void Sn(null,e),platform:y,shortcuts:Ne()})]});return u?Dn:(0,Ye.createPortal)((0,M.jsx)(He,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&b()},children:Dn}),document.body)}function Qe(e,t){let n=C(e);return e.endsWith(n)?e+t:e+n+t}function $e(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function et(e){let t=w(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var tt=t.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:p}
    ${({$inline:e})=>e?``:l}
`,nt=t.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,rt=t.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,it=t.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,at=t.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ot=t.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${d}
`,N=t.button`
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
`,st=t.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${p}
`,ct=t.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,lt=t.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ut=t(Ue)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,dt=t(k)`
    gap: 7px;
`,ft=t(f)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,pt=t(oe)`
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
`,mt=30,ht=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function gt(){let[e,t]=(0,j.useState)(null),n=Ae();return(0,j.useEffect)(()=>{if(!n||!m.available)return;let e=0,r=!1,i=!1,ee=0,a=()=>{i||r||(r=!0,m.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),ee=Math.max(1,e.picker.height),a=window.outerWidth/n,o=window.outerHeight/ee,te=window.outerWidth-window.innerWidth,s=window.outerHeight-window.innerHeight,c={left:(e.main.left-e.picker.left)*a,top:(e.main.top-e.picker.top)*o,width:e.main.width*a-te,height:e.main.height*o-s};t(e=>e&&ht(e,c)?e:c)}).catch(()=>{r=!1}))},o=t=>{e=requestAnimationFrame(o),t-ee<mt||(ee=t,a())};return a(),e=requestAnimationFrame(o),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function P(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function F({mode:e,save:t=!1,multiple:n,extensions:r,types:ee,typeIndex:a=0,initial:o,initialName:te=``,defaultExtension:c=``,lastExtension:l=``}){let re=ae(),d=u(),ie=S(),oe=gt(),[f,se]=(0,j.useState)(null),[ce,p]=(0,j.useState)(void 0),h=ne(E(f?.themeMode)),[g,ue]=(0,j.useState)({}),[de,pe]=(0,j.useState)(null),[he,ge]=(0,j.useState)(null),[v,_e]=(0,j.useState)(null),ye=(0,j.useRef)(0);(0,j.useEffect)(()=>{m.send({type:`app.ready`})},[]),(0,j.useEffect)(()=>(_(e=>new Promise(t=>{_e({id:++ye.current,prompt:e,resolve:t})})),()=>_(null)),[]),(0,j.useEffect)(()=>{fe().then(se,()=>void 0),y().then(e=>p(e.platform),()=>void 0)},[]),(0,j.useEffect)(()=>{D(f?.accentColor,f?.secondaryColor,h)},[f?.accentColor,f?.secondaryColor,h]),(0,j.useEffect)(()=>{ve(f?.fonts)},[f?.fonts]),(0,j.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!f?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[f?.backgroundSource]),(0,j.useEffect)(()=>{T(f?.timeFormat,f?.timeFormatPattern),Me(f?.relativeTime,f?.relativeTimeWindowMinutes)},[f?.timeFormat,f?.timeFormatPattern,f?.relativeTime,f?.relativeTimeWindowMinutes]);let x=f?.defaultView??me(),be={mode:g.mode??x.mode,iconSize:g.iconSize??x.iconSize,gridSize:g.gridSize??x.gridSize,sort:`name`,sortDescending:!1,columns:de??x.columns??[`type`,`size`,`modified`]},we=e=>ue(t=>({...t,...e}));return(0,M.jsxs)(I,{$rounded:ie,children:[(0,M.jsx)(xe,{bounds:oe,settings:f,theme:h}),(0,M.jsxs)(L,{children:[(0,M.jsx)(_t,{children:(0,M.jsx)(le,{size:20})}),(0,M.jsx)(vt,{...d,children:re(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,M.jsx)(A,{defaults:me(),onChange:we,onColumns:pe,onShowImages:ge,showImages:he??x.showImages,view:be}),(0,M.jsx)(yt,{children:(0,M.jsx)(bt,{onClick:()=>m.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:re(`cancel`),type:`button`,children:(0,M.jsx)(i,{size:12})})})]}),(0,M.jsx)(R,{children:(0,M.jsx)(Ze,{extensions:r,types:P(ee),typeIndex:a,initial:o,initialName:te,defaultExtension:c,lastExtension:l,inline:!0,mode:e,multiple:n,platform:ce,onCancel:()=>m.send({type:`pick.cancel`}),onSelect:(e,t,n)=>m.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:he??x.showImages,fileView:be,theme:h})}),v&&(0,M.jsx)(Se,{action:v.prompt.action,delaySeconds:v.prompt.delaySeconds,hits:v.prompt.hits,onCancel:()=>{v.resolve(!1),_e(null)},onConfirm:()=>{v.resolve(!0),_e(null)},permanent:v.prompt.permanent},v.id),(0,M.jsx)(Ce,{}),(0,M.jsx)(b,{}),(0,M.jsx)(s,{})]})}var I=t.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,L=t.header`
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
`,_t=t.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,vt=t.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yt=t.div`
    display: flex;
    flex-shrink: 0;
`,bt=t.button`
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
`,R=t.div`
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
`;export{F as PickerWindow};